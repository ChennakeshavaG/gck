---
title: "The confusion matrix and every measure from it"
date: 2026-12-05
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Four counts from a two-class classifier, and every rate you can build from them."
---

A classifier made some right calls and some wrong ones. Which single number describes how well it did?

For regression, the answer is straightforward: the error is the distance between the predicted number and the true number, and [measures like MAE, MSE and RMSE](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/) capture that distance in different ways. But a class has no distance. A predicted label is either right or wrong, and there is no "close."

Worse, there are two ways to be wrong, and the consequences can be very different. A [fraud detector that flags a legitimate purchase](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) is annoying. A fraud detector that lets a stolen card through is expensive. One number cannot show both kinds of mistake.

The measures in this post work for every classifier: logistic regression, decision tree, nearest neighbours, neural network. They need only two things per row: the actual class and the predicted class. They should be counted on [test rows that the model did not see during training](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/). On training rows the numbers come out too good, as a rule. How those rows are set aside is the subject of the post on [validation and cross-validation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/04-validation-and-cross-validation/).

## The positive class

Before counting anything, you pick the **positive class**: the class being looked for, often the rare one. You must state this choice, because precision, recall, F1 and several other measures depend on it. "Positive" does not mean good. A faulty machine part is positive. An illness is positive. A fraud is positive.

## Four counts from twelve parts

Suppose a factory produces 12 machine parts. Four are faulty and eight are good. A model inspects each part and calls it faulty or good. The positive class is "faulty."

Here is what really happened and what the model said:

| Part | really | model |
| --- | --- | --- |
| 1 | F | F |
| 2 | G | G |
| 3 | G | F |
| 4 | F | F |
| 5 | G | G |
| 6 | G | F |
| 7 | F | G |
| 8 | G | G |
| 9 | G | G |
| 10 | F | F |
| 11 | G | F |
| 12 | G | G |

F means faulty, G means good.

Before reading on: how many of the four faulty parts did the model find? And how many good parts did it wrongly call faulty?

Go through the parts one at a time and put each into one of four groups:

- **True positive (TP)**: really faulty, called faulty. The model was right about a positive. Parts 1, 4, 10. Count: 3.
- **False negative (FN)**: really faulty, called good. A miss. Part 7. Count: 1.
- **False positive (FP)**: really good, called faulty. A false alarm. Parts 3, 6, 11. Count: 3.
- **True negative (TN)**: really good, called good. The model was right about a negative. Parts 2, 5, 8, 9, 12. Count: 5.

The second word in each name is what the model said. The first word is whether that call was right. So FN means "falsely called negative" and FP means "falsely called positive."

As a check, $3 + 1 + 3 + 5 = 12$. Every part lands in exactly one cell.

## The confusion matrix

The [confusion matrix](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) (a table we first saw with 2,500 reviews) arranges these four counts with the actual class in the rows and the predicted class in the columns, positive first:

| | said faulty | said good | total |
| --- | --- | --- | --- |
| **faulty** | TP 3 | FN 1 | 4 |
| **good** | FP 3 | TN 5 | 8 |
| **total** | 6 | 6 | 12 |

The row totals tell you what is really there: 4 faulty, 8 good. The column totals tell you what the model said: 6 called faulty, 6 called good. The diagonal (TP and TN) holds the right calls. The other two cells hold the mistakes.

```figure
matrix
Twelve parts sorted into the four cells of a confusion matrix. Triangles are faulty parts, squares are good ones. The outlined ones are mistakes.
```

This is the same layout used in the [deep neural networks posts](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/). Some books put predicted in the rows instead. Scikit-learn keeps actual in the rows but lists class 0 first, so TN is in the top left. Always read the labels before reading the numbers.

## The measures

Most of these measures take a group of rows and ask what share of it falls in certain cells. Know which group, and you know the formula.

```figure
cells
Which cells of the matrix each measure uses, in the same layout as the table above. The filled cells are the top of the fraction. The filled and outlined cells together are the bottom. A small dot marks a cell that is not used.
```

**Accuracy** asks: of all rows, what share was called right?

$$
\text{accuracy} = \frac{TP + TN}{\text{all}}
$$

**Error rate** asks the opposite: of all rows, what share was called wrong?

$$
\text{error rate} = \frac{FP + FN}{\text{all}}
$$

**Precision** asks: of the rows the model called positive, what share really is positive? The denominator is the predicted-positive column.

$$
\text{precision} = \frac{TP}{TP + FP}
$$

**Recall** asks: of the rows that really are positive, what share did the model find? The denominator is the actual-positive row. Recall is a measure we [first met with 2,500 reviews](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/).

$$
\text{recall} = \frac{TP}{TP + FN}
$$

A memory aid: ==precision==, ==predicted== (both start with P). ==Recall==, ==real== (both start with R). Why does recall stay in the row? Because it starts from the rows that really are positive and asks how many of them the model found. Precision starts from the calls the model made and asks how many of those calls were right.

**Specificity** asks: of the rows that really are negative, what share was left alone? It is [the same quantity used in medical testing](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/), where sensitivity and specificity describe a test as conditional probabilities.

$$
\text{specificity} = \frac{TN}{TN + FP}
$$

**False positive rate (FPR)** asks: of the really negative rows, what share was wrongly called positive?

$$
\text{FPR} = \frac{FP}{TN + FP}
$$

**False negative rate (FNR)** asks: of the really positive rows, what share was missed?

$$
\text{FNR} = \frac{FN}{TP + FN}
$$

**Balanced accuracy** is the mean of recall and specificity. It treats each class equally, regardless of size.

**F1** asks: are precision and recall both high? It combines the two into one number, and has its own section below.

Recall has other names: **sensitivity** and **true positive rate (TPR)**. Specificity is also called the **true negative rate (TNR)**. Precision is sometimes called the positive predictive value.

Some of these measures come in pairs that add to 1, because they split the same group into right and wrong:

- Error rate $= 1 -$ accuracy (all rows).
- FPR $= 1 -$ specificity (actual negatives).
- FNR $= 1 -$ recall (actual positives).

### Worked example: 12 parts

| Measure | Working | Value |
| --- | --- | --- |
| accuracy | 8/12 | 0.667 |
| error rate | 4/12 | 0.333 |
| precision | 3/6 | 0.5 |
| recall | 3/4 | 0.75 |
| specificity | 5/8 | 0.625 |
| FPR | 3/8 | 0.375 |
| FNR | 1/4 | 0.25 |
| F1 | 6/10 | 0.6 |
| balanced acc. | 1.375/2 | 0.6875 |

In words: 3 of the 4 faulty parts were found. But of the 6 parts set aside as faulty, 3 were actually good.

### When a denominator is zero

A measure whose denominator is zero has no value. Precision is undefined when nothing is called positive (0/0). Recall is undefined when the data holds no positive rows. Specificity is undefined when it holds no negative rows. Code often reports 0 for these cases, with a warning. That 0 is a convention, not a measurement.

## Accuracy can mislead

Consider 1,000 cars, 10 of them vintage. The positive class is "vintage."

Model 1 calls every car ordinary. Model 2 finds all 10 vintage cars but also flags 500 ordinary ones as vintage.

Model 1 is 99% accurate. Model 2 is 50% accurate. Which one found more vintage cars?

```figure
cars
Two models on 1,000 cars. Model 1 finds none of the 10 vintage cars. Model 2 finds all 10 but calls 510 cars vintage. A filled triangle is a vintage car found, an outlined one is missed.
```

| | model 1 | model 2 |
| --- | --- | --- |
| accuracy | 0.99 | 0.50 |
| recall | 0 | 1 |
| precision | no value | 0.020 |
| specificity | 1 | 0.495 |
| balanced acc. | 0.5 | 0.747 |

Model 1 learned nothing about vintage cars. Its accuracy is high only because 990 of the 1,000 cars are ordinary: it matches the [majority-class baseline](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) that always predicts the most common class. Model 2 finds all ten vintage cars, but 500 of its 510 "vintage" calls are false. Neither model is good.

The same thing happens with fraud: 20 frauds in 1,000 payments, model always says "no fraud." Accuracy is 0.98, recall is 0, balanced accuracy is 0.5.

A model that gives every row the same class always has a balanced accuracy of exactly 0.5, as long as both classes are present. Its recall and specificity are 0 and 1 (or 1 and 0, depending on which class it always predicts).

Accuracy misleads when one class is much more common than the other, or when the two kinds of mistake have very different costs. When the classes are about equal in size and the mistakes are about equal in cost, accuracy is a reasonable measure.

The deeper reason: accuracy is a weighted average of recall and specificity, with the class shares as weights. So it always lies between the two, pulled nearest to the measure of the common class. Balanced accuracy uses weights of one half each, giving both classes equal say.

## F1: combining precision and recall

[Precision](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) and recall each tell half the story. F1 puts them into a single number using the [harmonic mean](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/):

$$
\begin{aligned}
F_1 &= \frac{2PR}{P + R} \\[6pt]
    &= \frac{2\,TP}{2\,TP + FP + FN}
\end{aligned}
$$

Here $P$ is precision and $R$ is recall. The derivation from the $P, R$ form to the count form is [worked out in detail here](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/).

Why not a plain average? Suppose precision is 1 and recall is 0.02. The plain mean is 0.51, which looks middling. But the F1 is $0.04/1.02 = 0.039$. The harmonic mean punishes the low value much harder. F1 lies between the two values, never above their plain mean, and (when both are above 0) never as much as twice the smaller one. It is high only when both precision and recall are high.

For the 12 parts: $2(0.5)(0.75)/1.25 = 0.6$, the same as $6/10$ from the count form.

Notice that TN does not appear in F1, nor in precision or recall. False alarms still lower F1, but the number of negative rows rightly left alone has no effect on it.

The $P, R$ form of F1 needs $P + R$ to be above 0. When TP is 0 but there is at least one FP or FN, the count form gives 0 directly. The count form is also safer to use by hand, because it avoids carrying rounded values from one step to the next.

## A full case: cancer screening

Here is a larger, more realistic example. 10,000 patients are screened. The positive class is "has cancer."

| | said ill | said well | total |
| --- | --- | --- | --- |
| **ill** | 90 | 210 | 300 |
| **well** | 140 | 9,560 | 9,700 |
| **total** | 230 | 9,770 | 10,000 |

$$
\begin{aligned}
\text{accuracy}
  &= \frac{90 + 9560}{10000} \\
  &= 0.965 \\[6pt]
\text{error rate}
  &= \frac{140 + 210}{10000} \\
  &= 0.035 \\[6pt]
\text{precision}
  &= \frac{90}{230} = 0.391 \\[6pt]
\text{recall}
  &= \frac{90}{300} = 0.300 \\[6pt]
\text{specificity}
  &= \frac{9560}{9700} = 0.986 \\[6pt]
F_1 &= \frac{180}{180 + 140 + 210} \\
  &= 0.340
\end{aligned}
$$

The remaining rates: FPR = 0.014, FNR = 0.70, balanced accuracy = 0.643.

```figure
cancer
Ten thousand patients, one mark for every ten. Triangles are ill, squares are healthy. Filled triangles are found, outlined are missed. Large squares are false alarms, small ones are left alone.
```

The model is 96.5% accurate. Is that better than telling every patient they are healthy? No: that would be right for 9,700 of 10,000, which is 97%.

### What each value says

**Recall 0.300.** Of 300 ill patients, only 90 were found. 210 were sent home. This is the serious failure here.

**Precision 0.391.** A patient called ill actually has cancer in about 39 of 100 cases. That may be acceptable for ordering a second test, but it is too low for starting treatment.

**Specificity 0.986.** Of 100 healthy patients, about 99 are left in peace.

**Accuracy 0.965.** This is mostly the healthy patients, who make up 97% of the rows.

**F1 0.340.** This tells you that at least one of precision and recall is low. It does not tell you which.

**FPR vs. the false alarm share.** FPR is 140/9,700 = 1.4%. But the share of alarms that are false is 140/230 = 60.9% (which equals $1 -$ precision). The same 140 false alarms, divided by two different groups: the actual negatives for FPR, and the predicted positives for the false alarm share. There is no contradiction. These two numbers are often mixed up.

A good sentence always names the group: "of the patients who really are ill, 30% were found." Saying "recall is 0.3" does not mean that 30% of the model's calls are right.

How much each kind of mistake should count is the subject of [the later post on choosing a measure](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/06-choosing-a-measure-and-handling-imbalance/).

## The other class as the positive one

Each class can take the role of positive. When you swap the positive class, TP and TN change places, and FP and FN change places.

For the negative class, using the original matrix labels:

- Precision $= TN/(TN + FN)$: the "called negative" column.
- Recall $= TN/(TN + FP)$: the actual-negative row. This is the same number as specificity.
- F1 $= 2\,TN/(2\,TN + FN + FP)$.

Accuracy, error rate, and balanced accuracy stay the same no matter which class is called positive. Precision, recall, and F1 change.

A usual slip: only the numerator is swapped but the denominator is left as it was.

### Water samples

200 water samples. TP = 45, FN = 0, FP = 135, TN = 20. The positive class is "contaminated."

| | contam. | clean |
| --- | --- | --- |
| precision | 45/180 = 0.25 | 20/20 = 1 |
| recall | 45/45 = 1 | 20/155 = 0.129 |
| F1 | 90/225 = 0.4 | 40/175 = 0.229 |

Accuracy is 65/200 = 0.325.

What to notice here:

- No contaminated sample is missed (recall for "contaminated" is 1).
- Three of every four warnings are false (precision for "contaminated" is 0.25).
- Saying "clean" is always right in this test, but the model only says it for 20 of 155 actually clean samples.
- 180 of 200 samples are called contaminated. That is close to a model that always says "contaminated," which would have recall 1 and precision of 45/200 = 0.225.

So recall of 1 alone proves little. Calling everything positive gives you perfect recall for free.

## From probabilities to a matrix

A model like [logistic regression predicts class 1 when $h \ge 0.5$](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/), where $h$ is the model's probability of the positive class. That threshold of 0.5 turns probabilities into a yes-or-no call, and the calls produce a confusion matrix.

Ten customers. The positive class (+) is "left the shop within a year." Two models, A and B, each give a probability.

| Row | class | A | B |
| --- | --- | --- | --- |
| 1 | + | .81 | .62 |
| 2 | - | .36 | .15 |
| 3 | + | .47 | .12 |
| 4 | + | .93 | .44 |
| 5 | - | .58 | .53 |
| 6 | + | .66 | .77 |
| 7 | - | .08 | .27 |
| 8 | + | .42 | .31 |
| 9 | - | .21 | .69 |
| 10 | + | .54 | .50 |

For each row, if the probability is at or above 0.5, the model calls it +. Then compare with the actual class. No sorting is needed.

Row 10 of model B gives exactly 0.50. That counts as + by the rule $h \ge 0.5$. Some references use "above 0.5" instead. The rule used should be stated.

Model A calls + on rows 1, 4, 5, 6, 10. Model B calls + on rows 1, 5, 6, 9, 10.

A useful check: TP + FN = 6 and FP + TN = 4 for both models, because the class totals come from the data, not from the model.

| | A | B |
| --- | --- | --- |
| TP, FN | 4, 2 | 3, 3 |
| FP, TN | 1, 3 | 2, 2 |
| accuracy | 0.70 | 0.50 |
| precision | 4/5 = 0.80 | 3/5 = 0.60 |
| recall | 4/6 = 0.667 | 3/6 = 0.50 |
| specificity | 3/4 = 0.75 | 2/4 = 0.50 |
| F1 | 8/11 = 0.727 | 6/11 = 0.545 |

Model A is better on all five measures. But with only ten rows, one more positive row found or missed changes recall by 1/6, so this is weak evidence.

```figure
cut
Ten rows placed by their probability, with a cut line at 0.5. Triangles are positive, squares are negative. The tinted side is called positive. Outlined shapes are mistakes.
```

A different threshold can give a different matrix and different measures. Two other thresholds for model A are worked near the end. More on this is in [the precision-recall tradeoff](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/) and in the later posts on [choosing a measure](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/06-choosing-a-measure-and-handling-imbalance/) and on [the ROC curve](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/07-the-roc-curve-and-auc/).

## From a story to a matrix

Often the numbers come as a paragraph, not a table. Here is an example.

"2,500 mails. 400 are spam. A filter moves 380 to the spam folder. 320 of these are really spam." The positive class is spam.

First, decide what each number is. 400 is a row total (really spam). 380 is a column total (called spam). 320 is TP.

Then fill in the rest:

- FN $= 400 - 320 = 80$ (spam that stayed in the inbox).
- FP $= 380 - 320 = 60$ (legitimate mail sent to spam).
- TN $= 2500 - 320 - 80 - 60 = 2040$.

The measures: accuracy = 2360/2500 = 0.944, precision = 320/380 = 0.842, recall = 320/400 = 0.80, specificity = 2040/2100 = 0.971, F1 = 640/780 = 0.821.

Here is a guide for turning words into cells:

- "Of those who have it, found": TP.
- "Wrongly flagged": FP.
- "Missed": FN.
- "Flagged in all": TP + FP.
- "Have it": TP + FN.

A common slip: taking 380 as FP (it is TP + FP), or 400 as TP (it is TP + FN).

## In code

Here are the ten customers from the probability example, scored with model A.

```python
from sklearn.metrics import (
    confusion_matrix, precision_score,
    recall_score, f1_score)

y = [1, 0, 1, 1, 0, 1, 0, 1, 0, 1]
p = [.81, .36, .47, .93, .58,
     .66, .08, .42, .21, .54]
pred = [int(v >= 0.5) for v in p]

# labels=[1, 0] puts the positive class first
print(confusion_matrix(y, pred, labels=[1, 0]))
# [[4 2]
#  [1 3]]
print(precision_score(y, pred))  # 0.8
print(recall_score(y, pred))     # 0.667 (rounded)
print(f1_score(y, pred))         # 0.727 (rounded)

# the same measure for the other class
print(recall_score(y, pred, pos_label=0))  # 0.75
```

Without the `labels` argument, scikit-learn lists class 0 first: `[[3 1], [2 4]]`.

The actual classes go first, predictions second. If you swap them, precision and recall change places.

## More worked questions

These use the same measures, asked in other ways.

### One matrix, both classes

2,000 rows. TP = 360, FN = 140, FP = 240, TN = 1,260.

For the positive class: precision = 360/600 = 0.60, recall = 360/500 = 0.72, F1 = 720/1100 = 0.655.

For the negative class: precision = 1260/1400 = 0.90, recall = 1260/1500 = 0.84, F1 = 2520/2900 = 0.869.

The same model scores 0.655 and 0.869 depending on which class you measure. Always state which class a measure is for.

### Other thresholds on the same ten rows

Take model A and its ten customers again. At a threshold of 0.42, rows 3 and 8 are also called +, since 0.47 and 0.42 are at or above it. At 0.35, row 2 is called + as well.

| threshold | .5 | .42 | .35 |
| --- | --- | --- | --- |
| TP, FN | 4, 2 | 6, 0 | 6, 0 |
| FP, TN | 1, 3 | 1, 3 | 2, 2 |
| precision | .80 | .857 | .75 |
| recall | .667 | 1 | 1 |
| specificity | .75 | .75 | .50 |

Lowering the threshold can only keep recall the same or raise it, because no row called + is lost. Precision can move either way: here it rises to 6/7, then falls to 6/8.

### Finding a missing cell from given rates

Each rate pins down one cell once you know that rate's group total. Start with the rate whose group total is already given.

**Case 1.** 500 patients, 80 ill, recall 0.85, precision 0.68.

Recall uses the actual-positive row, and 80 (the number of ill patients) is its total. So start there.

- TP $= 0.85 \times 80 = 68$. FN $= 80 - 68 = 12$.
- Precision gives the predicted-positive column total: $68 / 0.68 = 100$. So FP $= 100 - 68 = 32$.
- TN $= 500 - 68 - 12 - 32 = 388$.
- Accuracy = 456/500 = 0.912. Specificity = 388/420 = 0.924. F1 = 136/180 = 0.756.

**Case 2.** 2,000 people, 10% ill, sensitivity 0.90, specificity 0.95. What is the precision?

200 ill, 1,800 healthy. TP $= 0.90 \times 200 = 180$, FN = 20. TN $= 0.95 \times 1800 = 1710$, FP = 90.

Precision = 180/270 = 0.667. F1 = 360/470 = 0.766.

Notice that precision needed the share of ill people too. Sensitivity and specificity alone do not fix it, because they do not tell you how many positives and negatives there are.

**Case 3.** F1 = 0.6, precision = 0.5. What is the recall?

Rearrange the F1 formula:

$$
R = \frac{F_1 P}{2P - F_1}
  = \frac{0.3}{0.4} = 0.75
$$

This is the 12 parts again. The formula needs $2P > F_1$, which always holds when both $P$ and $R$ are above 0.

When rates are given rounded, the counts may not come out as whole numbers. Take the nearest whole number.

### Several models side by side

1,000 rows, 100 positive, 900 negative.

| | X | Y | Z |
| --- | --- | --- | --- |
| TP | 80 | 60 | 95 |
| FN | 20 | 40 | 5 |
| FP | 60 | 15 | 240 |
| TN | 840 | 885 | 660 |
| precision | .571 | .800 | .284 |
| recall | .80 | .60 | .95 |
| F1 | .667 | .686 | .437 |
| specificity | .933 | .983 | .733 |

For model X, the working: 80/140, 80/100, 160/240, 840/900.

Y is best on precision, F1, and specificity. Z is best on recall. X wins on none, though it is close to Y on F1. There is no single winner across every measure. Which model to prefer depends on what each kind of mistake costs, a topic for [the later post on choosing a measure](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/06-choosing-a-measure-and-handling-imbalance/).

### Three or more classes

With [three or more classes](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/), the matrix grows. Here is a 3-class example with fruit A, B, and C, 130 pieces in all. In this table, the rows are the **predicted** class and the columns are the **actual** class (the opposite of the layout used earlier, so read the labels carefully).

| | is A | is B | is C | total |
| --- | --- | --- | --- | --- |
| **said A** | 31 | 9 | 4 | 44 |
| **said B** | 8 | 27 | 10 | 45 |
| **said C** | 3 | 12 | 26 | 41 |
| **total** | 42 | 48 | 40 | 130 |

To find precision and recall for class B, treat B as positive and A and C together as negative.

First check which side holds the actual class. Here it is the columns. So precision runs along the row (the calls the model made for B), and recall runs down the column (the samples that really are B).

- Precision $= 27/45 = 0.60$.
- Recall $= 27/48 = 0.5625$.
- F1 $= 54/93 = 0.581$.

If you misread the layout and swap rows and columns, precision and recall trade places. The F1 stays the same (because it is symmetric in $P$ and $R$), so it does not reveal the slip.

The other counts for class B: FP = 18, FN = 21, TN = 64.

Overall accuracy is the diagonal sum over the total: $84/130 = 0.646$.

## Slips to avoid

- **Positive class not stated.** Every measure except accuracy, error rate and balanced accuracy depends on the choice.
- **Precision and recall swapped.** Check the denominator: calls made (precision) or real cases (recall).
- **FPR confused with $1 -$ precision or $1 -$ recall.** FPR $= 1 -$ specificity, and nothing else.
- **A total read as a cell.** "400 are spam" is TP + FN, not TP.
- **TP used where TN belongs** when computing measures for the negative class.
- **The four counts not adding up to all rows.** Always check the sum.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $TP$, $FN$, $FP$, $TN$ | "true positive," "false negative," "false positive," "true negative": the four counts |
| $P$, $R$ | "precision," "recall" |
| $F_1$ | "F one": harmonic mean of precision and recall |
| $h$ | "h": the model's probability of the positive class |
| TPR, FNR | "true positive rate" (recall), "false negative rate" |
| TNR, FPR | "true negative rate" (specificity), "false positive rate" |

## What to remember

- State the positive class, fill four cells, check that they add up. Then every measure is a division.
- Precision looks down the predicted-positive column. Recall looks along the actual-positive row. Specificity looks along the actual-negative row.
- Accuracy hides the rare class. Balanced accuracy does not.
- F1 is high only when precision and recall are both high.
- For the other class: swap TP with TN and FP with FN.

## Test yourself

1. TP 40, FN 10, FP 20, TN 130. Find accuracy, precision, recall, specificity, and F1.

2. Using the same matrix, compute precision and recall for the negative class.

3. 800 X-rays, 60 show a fracture. The model finds 51 of them and wrongly flags 37 healthy ones. Write the matrix and find accuracy, precision, recall, and F1.

4. 200 rows, TP 45, FP 15, accuracy 0.88. Find FN, TN, and recall.

5. A fraud model has precision 0.95 and recall 0.10. What does that mean for the bank? What are the plain mean and F1?

6. A filter finds every spam mail. Is that enough to call it good?

7. From an [earlier week](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/): a model's score is counted on its training rows. What is wrong with that?

8. Draw from memory the confusion matrix with its four names. Box the group for precision and the group for recall.

> **Answers.**
>
> 1. All = 200. Accuracy = 170/200 = 0.85. Precision = 40/60 = 0.667. Recall = 40/50 = 0.80. Specificity = 130/150 = 0.867. F1 = 80/110 = 0.727.
>
> 2. Negative-class precision = 130/140 = 0.929. Negative-class recall = 130/150 = 0.867 (same as specificity).
>
> 3. TP 51, FN 9, FP 37, TN 703. Accuracy = 754/800 = 0.943. Precision = 51/88 = 0.580. Recall = 51/60 = 0.85. F1 = 102/148 = 0.689.
>
> 4. Accuracy 0.88 on 200 rows means 176 right. TP + TN = 176, so TN = 176 - 45 = 131. FN = 200 - 45 - 15 - 131 = 9. Recall = 45/54 = 0.833.
>
> 5. Alarms are almost always right (precision 0.95), but 9 of 10 frauds go through (recall 0.10). Plain mean = 0.525. F1 = 0.19/1.05 = 0.181, where 0.19 is $2(0.95)(0.10)$ and 1.05 is $0.95 + 0.10$.
>
> 6. No. Calling every mail spam also finds every spam mail (recall = 1). You need precision or specificity to know the filter is not doing that.
>
> 7. The model has seen those rows during training. The scores are likely too good. Use rows that were kept aside for testing.
>
> 8. Rows: actual positive, actual negative. Columns: predicted positive, predicted negative. Top left TP, top right FN, bottom left FP, bottom right TN. Precision boxes the predicted-positive column (TP and FP). Recall boxes the actual-positive row (TP and FN).

## Figures

```html figure=matrix
<svg viewBox="0 0 300 214" role="img" aria-label="A two by two table for 12 parts. Rows: really faulty, really good. Columns: called faulty, called good. TP 3 found, FN 1 missed, FP 3 false alarms, TN 5 left alone.">
  <style>.matrix-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .matrix-bar { fill: var(--accent); } .matrix-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .matrix-pt { fill: var(--muted); } .matrix-fg { fill: var(--fg); } .matrix-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="180.0" y="14.0" text-anchor="middle">the model says</text>
  <text class="fig-text" x="124.0" y="32.0" text-anchor="middle">faulty</text>
  <text class="fig-text" x="236.0" y="32.0" text-anchor="middle">good</text>
  <text class="fig-note" x="8.0" y="36.0">really</text>
  <text class="fig-text" x="8.0" y="87.0">faulty</text>
  <text class="fig-text" x="8.0" y="169.0">good</text>
  <rect class="matrix-soft" x="68.0" y="42.0" width="112.0" height="82.0"/>
  <text class="fig-text" x="124.0" y="62.0" text-anchor="middle">TP 3</text>
  <text class="fig-note" x="124.0" y="78.0" text-anchor="middle">found</text>
  <path class="matrix-pt" d="M106.0 96.0 L112.0 106.8 H100.0 Z"/>
  <path class="matrix-pt" d="M124.0 96.0 L130.0 106.8 H118.0 Z"/>
  <path class="matrix-pt" d="M142.0 96.0 L148.0 106.8 H136.0 Z"/>
  <rect class="matrix-soft" x="180.0" y="42.0" width="112.0" height="82.0"/>
  <text class="fig-text" x="236.0" y="62.0" text-anchor="middle">FN 1</text>
  <text class="fig-note" x="236.0" y="78.0" text-anchor="middle">missed</text>
  <path class="matrix-hot" d="M236.0 96.0 L242.0 106.8 H230.0 Z"/>
  <rect class="matrix-soft" x="68.0" y="124.0" width="112.0" height="82.0"/>
  <text class="fig-text" x="124.0" y="144.0" text-anchor="middle">FP 3</text>
  <text class="fig-note" x="124.0" y="160.0" text-anchor="middle">false alarm</text>
  <rect class="matrix-hot" x="101.0" y="179.0" width="10.0" height="10.0"/>
  <rect class="matrix-hot" x="119.0" y="179.0" width="10.0" height="10.0"/>
  <rect class="matrix-hot" x="137.0" y="179.0" width="10.0" height="10.0"/>
  <rect class="matrix-soft" x="180.0" y="124.0" width="112.0" height="82.0"/>
  <text class="fig-text" x="236.0" y="144.0" text-anchor="middle">TN 5</text>
  <text class="fig-note" x="236.0" y="160.0" text-anchor="middle">left alone</text>
  <rect class="matrix-pt" x="195.0" y="179.0" width="10.0" height="10.0"/>
  <rect class="matrix-pt" x="213.0" y="179.0" width="10.0" height="10.0"/>
  <rect class="matrix-pt" x="231.0" y="179.0" width="10.0" height="10.0"/>
  <rect class="matrix-pt" x="249.0" y="179.0" width="10.0" height="10.0"/>
  <rect class="matrix-pt" x="267.0" y="179.0" width="10.0" height="10.0"/>
</svg>
```

```html figure=cells
<svg viewBox="0 0 300 256" role="img" aria-label="Which cells each measure uses. Accuracy: TP and TN over all four. Precision: TP over the TP and FP column. Recall: TP over the TP and FN row. Specificity: TN over the FP and TN row. False positive rate: FP over the same row. False negative rate: FN over the TP and FN row. F1: TP counted twice, with FP and FN, never TN.">
  <style>.cells-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .cells-bar { fill: var(--accent); } .cells-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .cells-pt { fill: var(--muted); } .cells-fg { fill: var(--fg); } .cells-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <rect class="cells-soft" x="8.0" y="8.0" width="26.0" height="22.0"/>
  <text class="fig-text" x="21.0" y="23.0" text-anchor="middle">TP</text>
  <rect class="cells-soft" x="37.0" y="8.0" width="26.0" height="22.0"/>
  <text class="fig-text" x="50.0" y="23.0" text-anchor="middle">FN</text>
  <rect class="cells-soft" x="8.0" y="33.0" width="26.0" height="22.0"/>
  <text class="fig-text" x="21.0" y="48.0" text-anchor="middle">FP</text>
  <rect class="cells-soft" x="37.0" y="33.0" width="26.0" height="22.0"/>
  <text class="fig-text" x="50.0" y="48.0" text-anchor="middle">TN</text>
  <text class="fig-text" x="71.0" y="35.0">layout</text>
  <rect class="cells-bar" x="154.0" y="8.0" width="26.0" height="22.0"/>
  <rect class="cells-hot" x="184.0" y="9.0" width="24.0" height="20.0"/>
  <rect class="cells-hot" x="155.0" y="34.0" width="24.0" height="20.0"/>
  <rect class="cells-bar" x="183.0" y="33.0" width="26.0" height="22.0"/>
  <text class="fig-text" x="217.0" y="35.0">accuracy</text>
  <rect class="cells-bar" x="8.0" y="72.0" width="26.0" height="22.0"/>
  <circle class="cells-pt" cx="50.0" cy="83.0" r="1.5"/>
  <rect class="cells-hot" x="9.0" y="98.0" width="24.0" height="20.0"/>
  <circle class="cells-pt" cx="50.0" cy="108.0" r="1.5"/>
  <text class="fig-text" x="71.0" y="99.0">precision</text>
  <rect class="cells-bar" x="154.0" y="72.0" width="26.0" height="22.0"/>
  <rect class="cells-hot" x="184.0" y="73.0" width="24.0" height="20.0"/>
  <circle class="cells-pt" cx="167.0" cy="108.0" r="1.5"/>
  <circle class="cells-pt" cx="196.0" cy="108.0" r="1.5"/>
  <text class="fig-text" x="217.0" y="99.0">recall</text>
  <circle class="cells-pt" cx="21.0" cy="147.0" r="1.5"/>
  <circle class="cells-pt" cx="50.0" cy="147.0" r="1.5"/>
  <rect class="cells-hot" x="9.0" y="162.0" width="24.0" height="20.0"/>
  <rect class="cells-bar" x="37.0" y="161.0" width="26.0" height="22.0"/>
  <text class="fig-text" x="71.0" y="163.0">specificity</text>
  <circle class="cells-pt" cx="167.0" cy="147.0" r="1.5"/>
  <circle class="cells-pt" cx="196.0" cy="147.0" r="1.5"/>
  <rect class="cells-bar" x="154.0" y="161.0" width="26.0" height="22.0"/>
  <rect class="cells-hot" x="184.0" y="162.0" width="24.0" height="20.0"/>
  <text class="fig-text" x="217.0" y="163.0">FPR</text>
  <rect class="cells-hot" x="9.0" y="201.0" width="24.0" height="20.0"/>
  <rect class="cells-bar" x="37.0" y="200.0" width="26.0" height="22.0"/>
  <circle class="cells-pt" cx="21.0" cy="236.0" r="1.5"/>
  <circle class="cells-pt" cx="50.0" cy="236.0" r="1.5"/>
  <text class="fig-text" x="71.0" y="227.0">FNR</text>
  <rect class="cells-bar" x="154.0" y="200.0" width="26.0" height="22.0"/>
  <rect class="cells-hot" x="184.0" y="201.0" width="24.0" height="20.0"/>
  <rect class="cells-hot" x="155.0" y="226.0" width="24.0" height="20.0"/>
  <circle class="cells-pt" cx="196.0" cy="236.0" r="1.5"/>
  <text class="fig-text" x="217.0" y="218.0">F1</text>
  <text class="fig-note" x="217.0" y="235.0">TP twice</text>
</svg>
```

```html figure=cars
<svg viewBox="0 0 300 272" role="img" aria-label="Two models on 1,000 cars, 10 of them vintage. Model 1 is right on 990 and finds none of the 10. Model 2 is right on 500, finds all 10, but calls 510 cars vintage.">
  <style>.cars-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .cars-bar { fill: var(--accent); } .cars-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .cars-pt { fill: var(--muted); } .cars-fg { fill: var(--fg); } .cars-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="8.0" y="16.0">model 1: 99% right</text>
  <rect class="cars-pt" x="8.0" y="24.0" width="281.2" height="16.0" data-value="990" data-dim="w"/>
  <rect class="cars-bar" x="289.2" y="24.0" width="2.8" height="16.0" data-value="10" data-dim="w"/>
  <text class="fig-note" x="8.0" y="55.0">right 990</text>
  <text class="fig-note" x="292.0" y="55.0" text-anchor="end">wrong 10</text>
  <text class="fig-note" x="8.0" y="81.0">vintage found: 0 of 10</text>
  <path class="cars-hot" d="M186.0 73.0 L190.0 80.2 H182.0 Z"/>
  <path class="cars-hot" d="M197.2 73.0 L201.2 80.2 H193.2 Z"/>
  <path class="cars-hot" d="M208.4 73.0 L212.4 80.2 H204.4 Z"/>
  <path class="cars-hot" d="M219.6 73.0 L223.6 80.2 H215.6 Z"/>
  <path class="cars-hot" d="M230.8 73.0 L234.8 80.2 H226.8 Z"/>
  <path class="cars-hot" d="M242.0 73.0 L246.0 80.2 H238.0 Z"/>
  <path class="cars-hot" d="M253.2 73.0 L257.2 80.2 H249.2 Z"/>
  <path class="cars-hot" d="M264.4 73.0 L268.4 80.2 H260.4 Z"/>
  <path class="cars-hot" d="M275.6 73.0 L279.6 80.2 H271.6 Z"/>
  <path class="cars-hot" d="M286.8 73.0 L290.8 80.2 H282.8 Z"/>
  <text class="fig-note" x="8.0" y="105.0">called vintage: 0</text>
  <path class="fig-line" d="M8 126 H292"/>
  <text class="fig-text" x="8.0" y="158.0">model 2: 50% right</text>
  <rect class="cars-pt" x="8.0" y="166.0" width="142.0" height="16.0" data-value="500" data-dim="w"/>
  <rect class="cars-bar" x="150.0" y="166.0" width="142.0" height="16.0" data-value="500" data-dim="w"/>
  <text class="fig-note" x="8.0" y="197.0">right 500</text>
  <text class="fig-note" x="292.0" y="197.0" text-anchor="end">wrong 500</text>
  <text class="fig-note" x="8.0" y="223.0">vintage found: 10 of 10</text>
  <path class="cars-bar" d="M186.0 215.0 L190.0 222.2 H182.0 Z"/>
  <path class="cars-bar" d="M197.2 215.0 L201.2 222.2 H193.2 Z"/>
  <path class="cars-bar" d="M208.4 215.0 L212.4 222.2 H204.4 Z"/>
  <path class="cars-bar" d="M219.6 215.0 L223.6 222.2 H215.6 Z"/>
  <path class="cars-bar" d="M230.8 215.0 L234.8 222.2 H226.8 Z"/>
  <path class="cars-bar" d="M242.0 215.0 L246.0 222.2 H238.0 Z"/>
  <path class="cars-bar" d="M253.2 215.0 L257.2 222.2 H249.2 Z"/>
  <path class="cars-bar" d="M264.4 215.0 L268.4 222.2 H260.4 Z"/>
  <path class="cars-bar" d="M275.6 215.0 L279.6 222.2 H271.6 Z"/>
  <path class="cars-bar" d="M286.8 215.0 L290.8 222.2 H282.8 Z"/>
  <text class="fig-note" x="8.0" y="247.0">called vintage: 510, only 10 are</text>
  <rect class="cars-bar" x="8.0" y="255.0" width="2.8" height="10.0" data-value="10" data-dim="w"/>
  <rect class="cars-pt" x="10.8" y="255.0" width="142.0" height="10.0" data-value="500" data-dim="w"/>
</svg>
```

```html figure=cancer
<svg viewBox="0 0 300 276" role="img" aria-label="10,000 patients, one mark for every 10. Of 300 ill, 90 are found and 210 missed. Of 9,700 healthy, 140 are false alarms and 9,560 are left alone.">
  <style>.cancer-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .cancer-bar { fill: var(--accent); } .cancer-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .cancer-pt { fill: var(--muted); } .cancer-fg { fill: var(--fg); } .cancer-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="8.0" y="18.0">300 ill: 90 found, 210 missed</text>
  <path class="cancer-bar" d="M11.5 29.4 L14.1 34.1 H8.9 ZM18.6 29.4 L21.2 34.1 H16.0 ZM25.7 29.4 L28.3 34.1 H23.1 ZM32.8 29.4 L35.4 34.1 H30.2 ZM39.9 29.4 L42.5 34.1 H37.3 ZM47.0 29.4 L49.6 34.1 H44.4 ZM54.1 29.4 L56.7 34.1 H51.5 ZM61.2 29.4 L63.8 34.1 H58.6 ZM68.3 29.4 L70.9 34.1 H65.7 Z"/>
  <path class="cancer-hot" d="M75.4 29.4 L78.0 34.1 H72.8 ZM82.5 29.4 L85.1 34.1 H79.9 ZM89.6 29.4 L92.2 34.1 H87.0 ZM96.7 29.4 L99.3 34.1 H94.1 ZM103.8 29.4 L106.4 34.1 H101.2 ZM110.9 29.4 L113.5 34.1 H108.3 ZM118.0 29.4 L120.6 34.1 H115.4 ZM125.1 29.4 L127.7 34.1 H122.5 ZM132.2 29.4 L134.8 34.1 H129.6 ZM139.3 29.4 L141.9 34.1 H136.7 ZM146.4 29.4 L149.0 34.1 H143.8 ZM153.5 29.4 L156.1 34.1 H150.9 ZM160.6 29.4 L163.2 34.1 H158.0 ZM167.7 29.4 L170.3 34.1 H165.1 ZM174.8 29.4 L177.4 34.1 H172.2 ZM181.9 29.4 L184.5 34.1 H179.3 ZM189.0 29.4 L191.6 34.1 H186.4 ZM196.1 29.4 L198.7 34.1 H193.5 ZM203.2 29.4 L205.8 34.1 H200.6 ZM210.3 29.4 L212.9 34.1 H207.7 ZM217.4 29.4 L220.0 34.1 H214.8 Z" style="stroke-width: 1"/>
  <path class="cancer-fg" d="M9.0 69.5 h5.0 v5.0 h-5.0 ZM16.1 69.5 h5.0 v5.0 h-5.0 ZM23.2 69.5 h5.0 v5.0 h-5.0 ZM30.3 69.5 h5.0 v5.0 h-5.0 ZM37.4 69.5 h5.0 v5.0 h-5.0 ZM44.5 69.5 h5.0 v5.0 h-5.0 ZM51.6 69.5 h5.0 v5.0 h-5.0 ZM58.7 69.5 h5.0 v5.0 h-5.0 ZM65.8 69.5 h5.0 v5.0 h-5.0 ZM72.9 69.5 h5.0 v5.0 h-5.0 ZM80.0 69.5 h5.0 v5.0 h-5.0 ZM87.1 69.5 h5.0 v5.0 h-5.0 ZM94.2 69.5 h5.0 v5.0 h-5.0 ZM101.3 69.5 h5.0 v5.0 h-5.0 Z"/>
  <path class="cancer-pt" d="M109.9 71.0 h2.0 v2.0 h-2.0 ZM117.0 71.0 h2.0 v2.0 h-2.0 ZM124.1 71.0 h2.0 v2.0 h-2.0 ZM131.2 71.0 h2.0 v2.0 h-2.0 ZM138.3 71.0 h2.0 v2.0 h-2.0 ZM145.4 71.0 h2.0 v2.0 h-2.0 ZM152.5 71.0 h2.0 v2.0 h-2.0 ZM159.6 71.0 h2.0 v2.0 h-2.0 ZM166.7 71.0 h2.0 v2.0 h-2.0 ZM173.8 71.0 h2.0 v2.0 h-2.0 ZM180.9 71.0 h2.0 v2.0 h-2.0 ZM188.0 71.0 h2.0 v2.0 h-2.0 ZM195.1 71.0 h2.0 v2.0 h-2.0 ZM202.2 71.0 h2.0 v2.0 h-2.0 ZM209.3 71.0 h2.0 v2.0 h-2.0 ZM216.4 71.0 h2.0 v2.0 h-2.0 ZM223.5 71.0 h2.0 v2.0 h-2.0 ZM230.6 71.0 h2.0 v2.0 h-2.0 ZM237.7 71.0 h2.0 v2.0 h-2.0 ZM244.8 71.0 h2.0 v2.0 h-2.0 ZM251.9 71.0 h2.0 v2.0 h-2.0 ZM259.0 71.0 h2.0 v2.0 h-2.0 ZM266.1 71.0 h2.0 v2.0 h-2.0 ZM273.2 71.0 h2.0 v2.0 h-2.0 ZM280.3 71.0 h2.0 v2.0 h-2.0 ZM287.4 71.0 h2.0 v2.0 h-2.0 ZM10.5 78.1 h2.0 v2.0 h-2.0 ZM17.6 78.1 h2.0 v2.0 h-2.0 ZM24.7 78.1 h2.0 v2.0 h-2.0 ZM31.8 78.1 h2.0 v2.0 h-2.0 ZM38.9 78.1 h2.0 v2.0 h-2.0 ZM46.0 78.1 h2.0 v2.0 h-2.0 ZM53.1 78.1 h2.0 v2.0 h-2.0 ZM60.2 78.1 h2.0 v2.0 h-2.0 ZM67.3 78.1 h2.0 v2.0 h-2.0 ZM74.4 78.1 h2.0 v2.0 h-2.0 ZM81.5 78.1 h2.0 v2.0 h-2.0 ZM88.6 78.1 h2.0 v2.0 h-2.0 ZM95.7 78.1 h2.0 v2.0 h-2.0 ZM102.8 78.1 h2.0 v2.0 h-2.0 ZM109.9 78.1 h2.0 v2.0 h-2.0 ZM117.0 78.1 h2.0 v2.0 h-2.0 ZM124.1 78.1 h2.0 v2.0 h-2.0 ZM131.2 78.1 h2.0 v2.0 h-2.0 ZM138.3 78.1 h2.0 v2.0 h-2.0 ZM145.4 78.1 h2.0 v2.0 h-2.0 ZM152.5 78.1 h2.0 v2.0 h-2.0 ZM159.6 78.1 h2.0 v2.0 h-2.0 ZM166.7 78.1 h2.0 v2.0 h-2.0 ZM173.8 78.1 h2.0 v2.0 h-2.0 ZM180.9 78.1 h2.0 v2.0 h-2.0 ZM188.0 78.1 h2.0 v2.0 h-2.0 ZM195.1 78.1 h2.0 v2.0 h-2.0 ZM202.2 78.1 h2.0 v2.0 h-2.0 ZM209.3 78.1 h2.0 v2.0 h-2.0 ZM216.4 78.1 h2.0 v2.0 h-2.0 ZM223.5 78.1 h2.0 v2.0 h-2.0 ZM230.6 78.1 h2.0 v2.0 h-2.0 ZM237.7 78.1 h2.0 v2.0 h-2.0 ZM244.8 78.1 h2.0 v2.0 h-2.0 ZM251.9 78.1 h2.0 v2.0 h-2.0 ZM259.0 78.1 h2.0 v2.0 h-2.0 ZM266.1 78.1 h2.0 v2.0 h-2.0 ZM273.2 78.1 h2.0 v2.0 h-2.0 ZM280.3 78.1 h2.0 v2.0 h-2.0 ZM287.4 78.1 h2.0 v2.0 h-2.0 ZM10.5 85.2 h2.0 v2.0 h-2.0 ZM17.6 85.2 h2.0 v2.0 h-2.0 ZM24.7 85.2 h2.0 v2.0 h-2.0 ZM31.8 85.2 h2.0 v2.0 h-2.0 ZM38.9 85.2 h2.0 v2.0 h-2.0 ZM46.0 85.2 h2.0 v2.0 h-2.0 ZM53.1 85.2 h2.0 v2.0 h-2.0 ZM60.2 85.2 h2.0 v2.0 h-2.0 ZM67.3 85.2 h2.0 v2.0 h-2.0 ZM74.4 85.2 h2.0 v2.0 h-2.0 ZM81.5 85.2 h2.0 v2.0 h-2.0 ZM88.6 85.2 h2.0 v2.0 h-2.0 ZM95.7 85.2 h2.0 v2.0 h-2.0 ZM102.8 85.2 h2.0 v2.0 h-2.0 ZM109.9 85.2 h2.0 v2.0 h-2.0 ZM117.0 85.2 h2.0 v2.0 h-2.0 ZM124.1 85.2 h2.0 v2.0 h-2.0 ZM131.2 85.2 h2.0 v2.0 h-2.0 ZM138.3 85.2 h2.0 v2.0 h-2.0 ZM145.4 85.2 h2.0 v2.0 h-2.0 ZM152.5 85.2 h2.0 v2.0 h-2.0 ZM159.6 85.2 h2.0 v2.0 h-2.0 ZM166.7 85.2 h2.0 v2.0 h-2.0 ZM173.8 85.2 h2.0 v2.0 h-2.0 ZM180.9 85.2 h2.0 v2.0 h-2.0 ZM188.0 85.2 h2.0 v2.0 h-2.0 ZM195.1 85.2 h2.0 v2.0 h-2.0 ZM202.2 85.2 h2.0 v2.0 h-2.0 ZM209.3 85.2 h2.0 v2.0 h-2.0 ZM216.4 85.2 h2.0 v2.0 h-2.0 ZM223.5 85.2 h2.0 v2.0 h-2.0 ZM230.6 85.2 h2.0 v2.0 h-2.0 ZM237.7 85.2 h2.0 v2.0 h-2.0 ZM244.8 85.2 h2.0 v2.0 h-2.0 ZM251.9 85.2 h2.0 v2.0 h-2.0 ZM259.0 85.2 h2.0 v2.0 h-2.0 ZM266.1 85.2 h2.0 v2.0 h-2.0 ZM273.2 85.2 h2.0 v2.0 h-2.0 ZM280.3 85.2 h2.0 v2.0 h-2.0 ZM287.4 85.2 h2.0 v2.0 h-2.0 ZM10.5 92.3 h2.0 v2.0 h-2.0 ZM17.6 92.3 h2.0 v2.0 h-2.0 ZM24.7 92.3 h2.0 v2.0 h-2.0 ZM31.8 92.3 h2.0 v2.0 h-2.0 ZM38.9 92.3 h2.0 v2.0 h-2.0 ZM46.0 92.3 h2.0 v2.0 h-2.0 ZM53.1 92.3 h2.0 v2.0 h-2.0 ZM60.2 92.3 h2.0 v2.0 h-2.0 ZM67.3 92.3 h2.0 v2.0 h-2.0 ZM74.4 92.3 h2.0 v2.0 h-2.0 ZM81.5 92.3 h2.0 v2.0 h-2.0 ZM88.6 92.3 h2.0 v2.0 h-2.0 ZM95.7 92.3 h2.0 v2.0 h-2.0 ZM102.8 92.3 h2.0 v2.0 h-2.0 ZM109.9 92.3 h2.0 v2.0 h-2.0 ZM117.0 92.3 h2.0 v2.0 h-2.0 ZM124.1 92.3 h2.0 v2.0 h-2.0 ZM131.2 92.3 h2.0 v2.0 h-2.0 ZM138.3 92.3 h2.0 v2.0 h-2.0 ZM145.4 92.3 h2.0 v2.0 h-2.0 ZM152.5 92.3 h2.0 v2.0 h-2.0 ZM159.6 92.3 h2.0 v2.0 h-2.0 ZM166.7 92.3 h2.0 v2.0 h-2.0 ZM173.8 92.3 h2.0 v2.0 h-2.0 ZM180.9 92.3 h2.0 v2.0 h-2.0 ZM188.0 92.3 h2.0 v2.0 h-2.0 ZM195.1 92.3 h2.0 v2.0 h-2.0 ZM202.2 92.3 h2.0 v2.0 h-2.0 ZM209.3 92.3 h2.0 v2.0 h-2.0 ZM216.4 92.3 h2.0 v2.0 h-2.0 ZM223.5 92.3 h2.0 v2.0 h-2.0 ZM230.6 92.3 h2.0 v2.0 h-2.0 ZM237.7 92.3 h2.0 v2.0 h-2.0 ZM244.8 92.3 h2.0 v2.0 h-2.0 ZM251.9 92.3 h2.0 v2.0 h-2.0 ZM259.0 92.3 h2.0 v2.0 h-2.0 ZM266.1 92.3 h2.0 v2.0 h-2.0 ZM273.2 92.3 h2.0 v2.0 h-2.0 ZM280.3 92.3 h2.0 v2.0 h-2.0 ZM287.4 92.3 h2.0 v2.0 h-2.0 ZM10.5 99.4 h2.0 v2.0 h-2.0 ZM17.6 99.4 h2.0 v2.0 h-2.0 ZM24.7 99.4 h2.0 v2.0 h-2.0 ZM31.8 99.4 h2.0 v2.0 h-2.0 ZM38.9 99.4 h2.0 v2.0 h-2.0 ZM46.0 99.4 h2.0 v2.0 h-2.0 ZM53.1 99.4 h2.0 v2.0 h-2.0 ZM60.2 99.4 h2.0 v2.0 h-2.0 ZM67.3 99.4 h2.0 v2.0 h-2.0 ZM74.4 99.4 h2.0 v2.0 h-2.0 ZM81.5 99.4 h2.0 v2.0 h-2.0 ZM88.6 99.4 h2.0 v2.0 h-2.0 ZM95.7 99.4 h2.0 v2.0 h-2.0 ZM102.8 99.4 h2.0 v2.0 h-2.0 ZM109.9 99.4 h2.0 v2.0 h-2.0 ZM117.0 99.4 h2.0 v2.0 h-2.0 ZM124.1 99.4 h2.0 v2.0 h-2.0 ZM131.2 99.4 h2.0 v2.0 h-2.0 ZM138.3 99.4 h2.0 v2.0 h-2.0 ZM145.4 99.4 h2.0 v2.0 h-2.0 ZM152.5 99.4 h2.0 v2.0 h-2.0 ZM159.6 99.4 h2.0 v2.0 h-2.0 ZM166.7 99.4 h2.0 v2.0 h-2.0 ZM173.8 99.4 h2.0 v2.0 h-2.0 ZM180.9 99.4 h2.0 v2.0 h-2.0 ZM188.0 99.4 h2.0 v2.0 h-2.0 ZM195.1 99.4 h2.0 v2.0 h-2.0 ZM202.2 99.4 h2.0 v2.0 h-2.0 ZM209.3 99.4 h2.0 v2.0 h-2.0 ZM216.4 99.4 h2.0 v2.0 h-2.0 ZM223.5 99.4 h2.0 v2.0 h-2.0 ZM230.6 99.4 h2.0 v2.0 h-2.0 ZM237.7 99.4 h2.0 v2.0 h-2.0 ZM244.8 99.4 h2.0 v2.0 h-2.0 ZM251.9 99.4 h2.0 v2.0 h-2.0 ZM259.0 99.4 h2.0 v2.0 h-2.0 ZM266.1 99.4 h2.0 v2.0 h-2.0 ZM273.2 99.4 h2.0 v2.0 h-2.0 ZM280.3 99.4 h2.0 v2.0 h-2.0 ZM287.4 99.4 h2.0 v2.0 h-2.0 ZM10.5 106.5 h2.0 v2.0 h-2.0 ZM17.6 106.5 h2.0 v2.0 h-2.0 ZM24.7 106.5 h2.0 v2.0 h-2.0 ZM31.8 106.5 h2.0 v2.0 h-2.0 ZM38.9 106.5 h2.0 v2.0 h-2.0 ZM46.0 106.5 h2.0 v2.0 h-2.0 ZM53.1 106.5 h2.0 v2.0 h-2.0 ZM60.2 106.5 h2.0 v2.0 h-2.0 ZM67.3 106.5 h2.0 v2.0 h-2.0 ZM74.4 106.5 h2.0 v2.0 h-2.0 ZM81.5 106.5 h2.0 v2.0 h-2.0 ZM88.6 106.5 h2.0 v2.0 h-2.0 ZM95.7 106.5 h2.0 v2.0 h-2.0 ZM102.8 106.5 h2.0 v2.0 h-2.0 ZM109.9 106.5 h2.0 v2.0 h-2.0 ZM117.0 106.5 h2.0 v2.0 h-2.0 ZM124.1 106.5 h2.0 v2.0 h-2.0 ZM131.2 106.5 h2.0 v2.0 h-2.0 ZM138.3 106.5 h2.0 v2.0 h-2.0 ZM145.4 106.5 h2.0 v2.0 h-2.0 ZM152.5 106.5 h2.0 v2.0 h-2.0 ZM159.6 106.5 h2.0 v2.0 h-2.0 ZM166.7 106.5 h2.0 v2.0 h-2.0 ZM173.8 106.5 h2.0 v2.0 h-2.0 ZM180.9 106.5 h2.0 v2.0 h-2.0 ZM188.0 106.5 h2.0 v2.0 h-2.0 ZM195.1 106.5 h2.0 v2.0 h-2.0 ZM202.2 106.5 h2.0 v2.0 h-2.0 ZM209.3 106.5 h2.0 v2.0 h-2.0 ZM216.4 106.5 h2.0 v2.0 h-2.0 ZM223.5 106.5 h2.0 v2.0 h-2.0 ZM230.6 106.5 h2.0 v2.0 h-2.0 ZM237.7 106.5 h2.0 v2.0 h-2.0 ZM244.8 106.5 h2.0 v2.0 h-2.0 ZM251.9 106.5 h2.0 v2.0 h-2.0 ZM259.0 106.5 h2.0 v2.0 h-2.0 ZM266.1 106.5 h2.0 v2.0 h-2.0 ZM273.2 106.5 h2.0 v2.0 h-2.0 ZM280.3 106.5 h2.0 v2.0 h-2.0 ZM287.4 106.5 h2.0 v2.0 h-2.0 ZM10.5 113.6 h2.0 v2.0 h-2.0 ZM17.6 113.6 h2.0 v2.0 h-2.0 ZM24.7 113.6 h2.0 v2.0 h-2.0 ZM31.8 113.6 h2.0 v2.0 h-2.0 ZM38.9 113.6 h2.0 v2.0 h-2.0 ZM46.0 113.6 h2.0 v2.0 h-2.0 ZM53.1 113.6 h2.0 v2.0 h-2.0 ZM60.2 113.6 h2.0 v2.0 h-2.0 ZM67.3 113.6 h2.0 v2.0 h-2.0 ZM74.4 113.6 h2.0 v2.0 h-2.0 ZM81.5 113.6 h2.0 v2.0 h-2.0 ZM88.6 113.6 h2.0 v2.0 h-2.0 ZM95.7 113.6 h2.0 v2.0 h-2.0 ZM102.8 113.6 h2.0 v2.0 h-2.0 ZM109.9 113.6 h2.0 v2.0 h-2.0 ZM117.0 113.6 h2.0 v2.0 h-2.0 ZM124.1 113.6 h2.0 v2.0 h-2.0 ZM131.2 113.6 h2.0 v2.0 h-2.0 ZM138.3 113.6 h2.0 v2.0 h-2.0 ZM145.4 113.6 h2.0 v2.0 h-2.0 ZM152.5 113.6 h2.0 v2.0 h-2.0 ZM159.6 113.6 h2.0 v2.0 h-2.0 ZM166.7 113.6 h2.0 v2.0 h-2.0 ZM173.8 113.6 h2.0 v2.0 h-2.0 ZM180.9 113.6 h2.0 v2.0 h-2.0 ZM188.0 113.6 h2.0 v2.0 h-2.0 ZM195.1 113.6 h2.0 v2.0 h-2.0 ZM202.2 113.6 h2.0 v2.0 h-2.0 ZM209.3 113.6 h2.0 v2.0 h-2.0 ZM216.4 113.6 h2.0 v2.0 h-2.0 ZM223.5 113.6 h2.0 v2.0 h-2.0 ZM230.6 113.6 h2.0 v2.0 h-2.0 ZM237.7 113.6 h2.0 v2.0 h-2.0 ZM244.8 113.6 h2.0 v2.0 h-2.0 ZM251.9 113.6 h2.0 v2.0 h-2.0 ZM259.0 113.6 h2.0 v2.0 h-2.0 ZM266.1 113.6 h2.0 v2.0 h-2.0 ZM273.2 113.6 h2.0 v2.0 h-2.0 ZM280.3 113.6 h2.0 v2.0 h-2.0 ZM287.4 113.6 h2.0 v2.0 h-2.0 ZM10.5 120.7 h2.0 v2.0 h-2.0 ZM17.6 120.7 h2.0 v2.0 h-2.0 ZM24.7 120.7 h2.0 v2.0 h-2.0 ZM31.8 120.7 h2.0 v2.0 h-2.0 ZM38.9 120.7 h2.0 v2.0 h-2.0 ZM46.0 120.7 h2.0 v2.0 h-2.0 ZM53.1 120.7 h2.0 v2.0 h-2.0 ZM60.2 120.7 h2.0 v2.0 h-2.0 ZM67.3 120.7 h2.0 v2.0 h-2.0 ZM74.4 120.7 h2.0 v2.0 h-2.0 ZM81.5 120.7 h2.0 v2.0 h-2.0 ZM88.6 120.7 h2.0 v2.0 h-2.0 ZM95.7 120.7 h2.0 v2.0 h-2.0 ZM102.8 120.7 h2.0 v2.0 h-2.0 ZM109.9 120.7 h2.0 v2.0 h-2.0 ZM117.0 120.7 h2.0 v2.0 h-2.0 ZM124.1 120.7 h2.0 v2.0 h-2.0 ZM131.2 120.7 h2.0 v2.0 h-2.0 ZM138.3 120.7 h2.0 v2.0 h-2.0 ZM145.4 120.7 h2.0 v2.0 h-2.0 ZM152.5 120.7 h2.0 v2.0 h-2.0 ZM159.6 120.7 h2.0 v2.0 h-2.0 ZM166.7 120.7 h2.0 v2.0 h-2.0 ZM173.8 120.7 h2.0 v2.0 h-2.0 ZM180.9 120.7 h2.0 v2.0 h-2.0 ZM188.0 120.7 h2.0 v2.0 h-2.0 ZM195.1 120.7 h2.0 v2.0 h-2.0 ZM202.2 120.7 h2.0 v2.0 h-2.0 ZM209.3 120.7 h2.0 v2.0 h-2.0 ZM216.4 120.7 h2.0 v2.0 h-2.0 ZM223.5 120.7 h2.0 v2.0 h-2.0 ZM230.6 120.7 h2.0 v2.0 h-2.0 ZM237.7 120.7 h2.0 v2.0 h-2.0 ZM244.8 120.7 h2.0 v2.0 h-2.0 ZM251.9 120.7 h2.0 v2.0 h-2.0 ZM259.0 120.7 h2.0 v2.0 h-2.0 ZM266.1 120.7 h2.0 v2.0 h-2.0 ZM273.2 120.7 h2.0 v2.0 h-2.0 ZM280.3 120.7 h2.0 v2.0 h-2.0 ZM287.4 120.7 h2.0 v2.0 h-2.0 ZM10.5 127.8 h2.0 v2.0 h-2.0 ZM17.6 127.8 h2.0 v2.0 h-2.0 ZM24.7 127.8 h2.0 v2.0 h-2.0 ZM31.8 127.8 h2.0 v2.0 h-2.0 ZM38.9 127.8 h2.0 v2.0 h-2.0 ZM46.0 127.8 h2.0 v2.0 h-2.0 ZM53.1 127.8 h2.0 v2.0 h-2.0 ZM60.2 127.8 h2.0 v2.0 h-2.0 ZM67.3 127.8 h2.0 v2.0 h-2.0 ZM74.4 127.8 h2.0 v2.0 h-2.0 ZM81.5 127.8 h2.0 v2.0 h-2.0 ZM88.6 127.8 h2.0 v2.0 h-2.0 ZM95.7 127.8 h2.0 v2.0 h-2.0 ZM102.8 127.8 h2.0 v2.0 h-2.0 ZM109.9 127.8 h2.0 v2.0 h-2.0 ZM117.0 127.8 h2.0 v2.0 h-2.0 ZM124.1 127.8 h2.0 v2.0 h-2.0 ZM131.2 127.8 h2.0 v2.0 h-2.0 ZM138.3 127.8 h2.0 v2.0 h-2.0 ZM145.4 127.8 h2.0 v2.0 h-2.0 ZM152.5 127.8 h2.0 v2.0 h-2.0 ZM159.6 127.8 h2.0 v2.0 h-2.0 ZM166.7 127.8 h2.0 v2.0 h-2.0 ZM173.8 127.8 h2.0 v2.0 h-2.0 ZM180.9 127.8 h2.0 v2.0 h-2.0 ZM188.0 127.8 h2.0 v2.0 h-2.0 ZM195.1 127.8 h2.0 v2.0 h-2.0 ZM202.2 127.8 h2.0 v2.0 h-2.0 ZM209.3 127.8 h2.0 v2.0 h-2.0 ZM216.4 127.8 h2.0 v2.0 h-2.0 ZM223.5 127.8 h2.0 v2.0 h-2.0 ZM230.6 127.8 h2.0 v2.0 h-2.0 ZM237.7 127.8 h2.0 v2.0 h-2.0 ZM244.8 127.8 h2.0 v2.0 h-2.0 ZM251.9 127.8 h2.0 v2.0 h-2.0 ZM259.0 127.8 h2.0 v2.0 h-2.0 ZM266.1 127.8 h2.0 v2.0 h-2.0 ZM273.2 127.8 h2.0 v2.0 h-2.0 ZM280.3 127.8 h2.0 v2.0 h-2.0 ZM287.4 127.8 h2.0 v2.0 h-2.0 ZM10.5 134.9 h2.0 v2.0 h-2.0 ZM17.6 134.9 h2.0 v2.0 h-2.0 ZM24.7 134.9 h2.0 v2.0 h-2.0 ZM31.8 134.9 h2.0 v2.0 h-2.0 ZM38.9 134.9 h2.0 v2.0 h-2.0 ZM46.0 134.9 h2.0 v2.0 h-2.0 ZM53.1 134.9 h2.0 v2.0 h-2.0 ZM60.2 134.9 h2.0 v2.0 h-2.0 ZM67.3 134.9 h2.0 v2.0 h-2.0 ZM74.4 134.9 h2.0 v2.0 h-2.0 ZM81.5 134.9 h2.0 v2.0 h-2.0 ZM88.6 134.9 h2.0 v2.0 h-2.0 ZM95.7 134.9 h2.0 v2.0 h-2.0 ZM102.8 134.9 h2.0 v2.0 h-2.0 ZM109.9 134.9 h2.0 v2.0 h-2.0 ZM117.0 134.9 h2.0 v2.0 h-2.0 ZM124.1 134.9 h2.0 v2.0 h-2.0 ZM131.2 134.9 h2.0 v2.0 h-2.0 ZM138.3 134.9 h2.0 v2.0 h-2.0 ZM145.4 134.9 h2.0 v2.0 h-2.0 ZM152.5 134.9 h2.0 v2.0 h-2.0 ZM159.6 134.9 h2.0 v2.0 h-2.0 ZM166.7 134.9 h2.0 v2.0 h-2.0 ZM173.8 134.9 h2.0 v2.0 h-2.0 ZM180.9 134.9 h2.0 v2.0 h-2.0 ZM188.0 134.9 h2.0 v2.0 h-2.0 ZM195.1 134.9 h2.0 v2.0 h-2.0 ZM202.2 134.9 h2.0 v2.0 h-2.0 ZM209.3 134.9 h2.0 v2.0 h-2.0 ZM216.4 134.9 h2.0 v2.0 h-2.0 ZM223.5 134.9 h2.0 v2.0 h-2.0 ZM230.6 134.9 h2.0 v2.0 h-2.0 ZM237.7 134.9 h2.0 v2.0 h-2.0 ZM244.8 134.9 h2.0 v2.0 h-2.0 ZM251.9 134.9 h2.0 v2.0 h-2.0 ZM259.0 134.9 h2.0 v2.0 h-2.0 ZM266.1 134.9 h2.0 v2.0 h-2.0 ZM273.2 134.9 h2.0 v2.0 h-2.0 ZM280.3 134.9 h2.0 v2.0 h-2.0 ZM287.4 134.9 h2.0 v2.0 h-2.0 ZM10.5 142.0 h2.0 v2.0 h-2.0 ZM17.6 142.0 h2.0 v2.0 h-2.0 ZM24.7 142.0 h2.0 v2.0 h-2.0 ZM31.8 142.0 h2.0 v2.0 h-2.0 ZM38.9 142.0 h2.0 v2.0 h-2.0 ZM46.0 142.0 h2.0 v2.0 h-2.0 ZM53.1 142.0 h2.0 v2.0 h-2.0 ZM60.2 142.0 h2.0 v2.0 h-2.0 ZM67.3 142.0 h2.0 v2.0 h-2.0 ZM74.4 142.0 h2.0 v2.0 h-2.0 ZM81.5 142.0 h2.0 v2.0 h-2.0 ZM88.6 142.0 h2.0 v2.0 h-2.0 ZM95.7 142.0 h2.0 v2.0 h-2.0 ZM102.8 142.0 h2.0 v2.0 h-2.0 ZM109.9 142.0 h2.0 v2.0 h-2.0 ZM117.0 142.0 h2.0 v2.0 h-2.0 ZM124.1 142.0 h2.0 v2.0 h-2.0 ZM131.2 142.0 h2.0 v2.0 h-2.0 ZM138.3 142.0 h2.0 v2.0 h-2.0 ZM145.4 142.0 h2.0 v2.0 h-2.0 ZM152.5 142.0 h2.0 v2.0 h-2.0 ZM159.6 142.0 h2.0 v2.0 h-2.0 ZM166.7 142.0 h2.0 v2.0 h-2.0 ZM173.8 142.0 h2.0 v2.0 h-2.0 ZM180.9 142.0 h2.0 v2.0 h-2.0 ZM188.0 142.0 h2.0 v2.0 h-2.0 ZM195.1 142.0 h2.0 v2.0 h-2.0 ZM202.2 142.0 h2.0 v2.0 h-2.0 ZM209.3 142.0 h2.0 v2.0 h-2.0 ZM216.4 142.0 h2.0 v2.0 h-2.0 ZM223.5 142.0 h2.0 v2.0 h-2.0 ZM230.6 142.0 h2.0 v2.0 h-2.0 ZM237.7 142.0 h2.0 v2.0 h-2.0 ZM244.8 142.0 h2.0 v2.0 h-2.0 ZM251.9 142.0 h2.0 v2.0 h-2.0 ZM259.0 142.0 h2.0 v2.0 h-2.0 ZM266.1 142.0 h2.0 v2.0 h-2.0 ZM273.2 142.0 h2.0 v2.0 h-2.0 ZM280.3 142.0 h2.0 v2.0 h-2.0 ZM287.4 142.0 h2.0 v2.0 h-2.0 ZM10.5 149.1 h2.0 v2.0 h-2.0 ZM17.6 149.1 h2.0 v2.0 h-2.0 ZM24.7 149.1 h2.0 v2.0 h-2.0 ZM31.8 149.1 h2.0 v2.0 h-2.0 ZM38.9 149.1 h2.0 v2.0 h-2.0 ZM46.0 149.1 h2.0 v2.0 h-2.0 ZM53.1 149.1 h2.0 v2.0 h-2.0 ZM60.2 149.1 h2.0 v2.0 h-2.0 ZM67.3 149.1 h2.0 v2.0 h-2.0 ZM74.4 149.1 h2.0 v2.0 h-2.0 ZM81.5 149.1 h2.0 v2.0 h-2.0 ZM88.6 149.1 h2.0 v2.0 h-2.0 ZM95.7 149.1 h2.0 v2.0 h-2.0 ZM102.8 149.1 h2.0 v2.0 h-2.0 ZM109.9 149.1 h2.0 v2.0 h-2.0 ZM117.0 149.1 h2.0 v2.0 h-2.0 ZM124.1 149.1 h2.0 v2.0 h-2.0 ZM131.2 149.1 h2.0 v2.0 h-2.0 ZM138.3 149.1 h2.0 v2.0 h-2.0 ZM145.4 149.1 h2.0 v2.0 h-2.0 ZM152.5 149.1 h2.0 v2.0 h-2.0 ZM159.6 149.1 h2.0 v2.0 h-2.0 ZM166.7 149.1 h2.0 v2.0 h-2.0 ZM173.8 149.1 h2.0 v2.0 h-2.0 ZM180.9 149.1 h2.0 v2.0 h-2.0 ZM188.0 149.1 h2.0 v2.0 h-2.0 ZM195.1 149.1 h2.0 v2.0 h-2.0 ZM202.2 149.1 h2.0 v2.0 h-2.0 ZM209.3 149.1 h2.0 v2.0 h-2.0 ZM216.4 149.1 h2.0 v2.0 h-2.0 ZM223.5 149.1 h2.0 v2.0 h-2.0 ZM230.6 149.1 h2.0 v2.0 h-2.0 ZM237.7 149.1 h2.0 v2.0 h-2.0 ZM244.8 149.1 h2.0 v2.0 h-2.0 ZM251.9 149.1 h2.0 v2.0 h-2.0 ZM259.0 149.1 h2.0 v2.0 h-2.0 ZM266.1 149.1 h2.0 v2.0 h-2.0 ZM273.2 149.1 h2.0 v2.0 h-2.0 ZM280.3 149.1 h2.0 v2.0 h-2.0 ZM287.4 149.1 h2.0 v2.0 h-2.0 ZM10.5 156.2 h2.0 v2.0 h-2.0 ZM17.6 156.2 h2.0 v2.0 h-2.0 ZM24.7 156.2 h2.0 v2.0 h-2.0 ZM31.8 156.2 h2.0 v2.0 h-2.0 ZM38.9 156.2 h2.0 v2.0 h-2.0 ZM46.0 156.2 h2.0 v2.0 h-2.0 ZM53.1 156.2 h2.0 v2.0 h-2.0 ZM60.2 156.2 h2.0 v2.0 h-2.0 ZM67.3 156.2 h2.0 v2.0 h-2.0 ZM74.4 156.2 h2.0 v2.0 h-2.0 ZM81.5 156.2 h2.0 v2.0 h-2.0 ZM88.6 156.2 h2.0 v2.0 h-2.0 ZM95.7 156.2 h2.0 v2.0 h-2.0 ZM102.8 156.2 h2.0 v2.0 h-2.0 ZM109.9 156.2 h2.0 v2.0 h-2.0 ZM117.0 156.2 h2.0 v2.0 h-2.0 ZM124.1 156.2 h2.0 v2.0 h-2.0 ZM131.2 156.2 h2.0 v2.0 h-2.0 ZM138.3 156.2 h2.0 v2.0 h-2.0 ZM145.4 156.2 h2.0 v2.0 h-2.0 ZM152.5 156.2 h2.0 v2.0 h-2.0 ZM159.6 156.2 h2.0 v2.0 h-2.0 ZM166.7 156.2 h2.0 v2.0 h-2.0 ZM173.8 156.2 h2.0 v2.0 h-2.0 ZM180.9 156.2 h2.0 v2.0 h-2.0 ZM188.0 156.2 h2.0 v2.0 h-2.0 ZM195.1 156.2 h2.0 v2.0 h-2.0 ZM202.2 156.2 h2.0 v2.0 h-2.0 ZM209.3 156.2 h2.0 v2.0 h-2.0 ZM216.4 156.2 h2.0 v2.0 h-2.0 ZM223.5 156.2 h2.0 v2.0 h-2.0 ZM230.6 156.2 h2.0 v2.0 h-2.0 ZM237.7 156.2 h2.0 v2.0 h-2.0 ZM244.8 156.2 h2.0 v2.0 h-2.0 ZM251.9 156.2 h2.0 v2.0 h-2.0 ZM259.0 156.2 h2.0 v2.0 h-2.0 ZM266.1 156.2 h2.0 v2.0 h-2.0 ZM273.2 156.2 h2.0 v2.0 h-2.0 ZM280.3 156.2 h2.0 v2.0 h-2.0 ZM287.4 156.2 h2.0 v2.0 h-2.0 ZM10.5 163.3 h2.0 v2.0 h-2.0 ZM17.6 163.3 h2.0 v2.0 h-2.0 ZM24.7 163.3 h2.0 v2.0 h-2.0 ZM31.8 163.3 h2.0 v2.0 h-2.0 ZM38.9 163.3 h2.0 v2.0 h-2.0 ZM46.0 163.3 h2.0 v2.0 h-2.0 ZM53.1 163.3 h2.0 v2.0 h-2.0 ZM60.2 163.3 h2.0 v2.0 h-2.0 ZM67.3 163.3 h2.0 v2.0 h-2.0 ZM74.4 163.3 h2.0 v2.0 h-2.0 ZM81.5 163.3 h2.0 v2.0 h-2.0 ZM88.6 163.3 h2.0 v2.0 h-2.0 ZM95.7 163.3 h2.0 v2.0 h-2.0 ZM102.8 163.3 h2.0 v2.0 h-2.0 ZM109.9 163.3 h2.0 v2.0 h-2.0 ZM117.0 163.3 h2.0 v2.0 h-2.0 ZM124.1 163.3 h2.0 v2.0 h-2.0 ZM131.2 163.3 h2.0 v2.0 h-2.0 ZM138.3 163.3 h2.0 v2.0 h-2.0 ZM145.4 163.3 h2.0 v2.0 h-2.0 ZM152.5 163.3 h2.0 v2.0 h-2.0 ZM159.6 163.3 h2.0 v2.0 h-2.0 ZM166.7 163.3 h2.0 v2.0 h-2.0 ZM173.8 163.3 h2.0 v2.0 h-2.0 ZM180.9 163.3 h2.0 v2.0 h-2.0 ZM188.0 163.3 h2.0 v2.0 h-2.0 ZM195.1 163.3 h2.0 v2.0 h-2.0 ZM202.2 163.3 h2.0 v2.0 h-2.0 ZM209.3 163.3 h2.0 v2.0 h-2.0 ZM216.4 163.3 h2.0 v2.0 h-2.0 ZM223.5 163.3 h2.0 v2.0 h-2.0 ZM230.6 163.3 h2.0 v2.0 h-2.0 ZM237.7 163.3 h2.0 v2.0 h-2.0 ZM244.8 163.3 h2.0 v2.0 h-2.0 ZM251.9 163.3 h2.0 v2.0 h-2.0 ZM259.0 163.3 h2.0 v2.0 h-2.0 ZM266.1 163.3 h2.0 v2.0 h-2.0 ZM273.2 163.3 h2.0 v2.0 h-2.0 ZM280.3 163.3 h2.0 v2.0 h-2.0 ZM287.4 163.3 h2.0 v2.0 h-2.0 ZM10.5 170.4 h2.0 v2.0 h-2.0 ZM17.6 170.4 h2.0 v2.0 h-2.0 ZM24.7 170.4 h2.0 v2.0 h-2.0 ZM31.8 170.4 h2.0 v2.0 h-2.0 ZM38.9 170.4 h2.0 v2.0 h-2.0 ZM46.0 170.4 h2.0 v2.0 h-2.0 ZM53.1 170.4 h2.0 v2.0 h-2.0 ZM60.2 170.4 h2.0 v2.0 h-2.0 ZM67.3 170.4 h2.0 v2.0 h-2.0 ZM74.4 170.4 h2.0 v2.0 h-2.0 ZM81.5 170.4 h2.0 v2.0 h-2.0 ZM88.6 170.4 h2.0 v2.0 h-2.0 ZM95.7 170.4 h2.0 v2.0 h-2.0 ZM102.8 170.4 h2.0 v2.0 h-2.0 ZM109.9 170.4 h2.0 v2.0 h-2.0 ZM117.0 170.4 h2.0 v2.0 h-2.0 ZM124.1 170.4 h2.0 v2.0 h-2.0 ZM131.2 170.4 h2.0 v2.0 h-2.0 ZM138.3 170.4 h2.0 v2.0 h-2.0 ZM145.4 170.4 h2.0 v2.0 h-2.0 ZM152.5 170.4 h2.0 v2.0 h-2.0 ZM159.6 170.4 h2.0 v2.0 h-2.0 ZM166.7 170.4 h2.0 v2.0 h-2.0 ZM173.8 170.4 h2.0 v2.0 h-2.0 ZM180.9 170.4 h2.0 v2.0 h-2.0 ZM188.0 170.4 h2.0 v2.0 h-2.0 ZM195.1 170.4 h2.0 v2.0 h-2.0 ZM202.2 170.4 h2.0 v2.0 h-2.0 ZM209.3 170.4 h2.0 v2.0 h-2.0 ZM216.4 170.4 h2.0 v2.0 h-2.0 ZM223.5 170.4 h2.0 v2.0 h-2.0 ZM230.6 170.4 h2.0 v2.0 h-2.0 ZM237.7 170.4 h2.0 v2.0 h-2.0 ZM244.8 170.4 h2.0 v2.0 h-2.0 ZM251.9 170.4 h2.0 v2.0 h-2.0 ZM259.0 170.4 h2.0 v2.0 h-2.0 ZM266.1 170.4 h2.0 v2.0 h-2.0 ZM273.2 170.4 h2.0 v2.0 h-2.0 ZM280.3 170.4 h2.0 v2.0 h-2.0 ZM287.4 170.4 h2.0 v2.0 h-2.0 ZM10.5 177.5 h2.0 v2.0 h-2.0 ZM17.6 177.5 h2.0 v2.0 h-2.0 ZM24.7 177.5 h2.0 v2.0 h-2.0 ZM31.8 177.5 h2.0 v2.0 h-2.0 ZM38.9 177.5 h2.0 v2.0 h-2.0 ZM46.0 177.5 h2.0 v2.0 h-2.0 ZM53.1 177.5 h2.0 v2.0 h-2.0 ZM60.2 177.5 h2.0 v2.0 h-2.0 ZM67.3 177.5 h2.0 v2.0 h-2.0 ZM74.4 177.5 h2.0 v2.0 h-2.0 ZM81.5 177.5 h2.0 v2.0 h-2.0 ZM88.6 177.5 h2.0 v2.0 h-2.0 ZM95.7 177.5 h2.0 v2.0 h-2.0 ZM102.8 177.5 h2.0 v2.0 h-2.0 ZM109.9 177.5 h2.0 v2.0 h-2.0 ZM117.0 177.5 h2.0 v2.0 h-2.0 ZM124.1 177.5 h2.0 v2.0 h-2.0 ZM131.2 177.5 h2.0 v2.0 h-2.0 ZM138.3 177.5 h2.0 v2.0 h-2.0 ZM145.4 177.5 h2.0 v2.0 h-2.0 ZM152.5 177.5 h2.0 v2.0 h-2.0 ZM159.6 177.5 h2.0 v2.0 h-2.0 ZM166.7 177.5 h2.0 v2.0 h-2.0 ZM173.8 177.5 h2.0 v2.0 h-2.0 ZM180.9 177.5 h2.0 v2.0 h-2.0 ZM188.0 177.5 h2.0 v2.0 h-2.0 ZM195.1 177.5 h2.0 v2.0 h-2.0 ZM202.2 177.5 h2.0 v2.0 h-2.0 ZM209.3 177.5 h2.0 v2.0 h-2.0 ZM216.4 177.5 h2.0 v2.0 h-2.0 ZM223.5 177.5 h2.0 v2.0 h-2.0 ZM230.6 177.5 h2.0 v2.0 h-2.0 ZM237.7 177.5 h2.0 v2.0 h-2.0 ZM244.8 177.5 h2.0 v2.0 h-2.0 ZM251.9 177.5 h2.0 v2.0 h-2.0 ZM259.0 177.5 h2.0 v2.0 h-2.0 ZM266.1 177.5 h2.0 v2.0 h-2.0 ZM273.2 177.5 h2.0 v2.0 h-2.0 ZM280.3 177.5 h2.0 v2.0 h-2.0 ZM287.4 177.5 h2.0 v2.0 h-2.0 ZM10.5 184.6 h2.0 v2.0 h-2.0 ZM17.6 184.6 h2.0 v2.0 h-2.0 ZM24.7 184.6 h2.0 v2.0 h-2.0 ZM31.8 184.6 h2.0 v2.0 h-2.0 ZM38.9 184.6 h2.0 v2.0 h-2.0 ZM46.0 184.6 h2.0 v2.0 h-2.0 ZM53.1 184.6 h2.0 v2.0 h-2.0 ZM60.2 184.6 h2.0 v2.0 h-2.0 ZM67.3 184.6 h2.0 v2.0 h-2.0 ZM74.4 184.6 h2.0 v2.0 h-2.0 ZM81.5 184.6 h2.0 v2.0 h-2.0 ZM88.6 184.6 h2.0 v2.0 h-2.0 ZM95.7 184.6 h2.0 v2.0 h-2.0 ZM102.8 184.6 h2.0 v2.0 h-2.0 ZM109.9 184.6 h2.0 v2.0 h-2.0 ZM117.0 184.6 h2.0 v2.0 h-2.0 ZM124.1 184.6 h2.0 v2.0 h-2.0 ZM131.2 184.6 h2.0 v2.0 h-2.0 ZM138.3 184.6 h2.0 v2.0 h-2.0 ZM145.4 184.6 h2.0 v2.0 h-2.0 ZM152.5 184.6 h2.0 v2.0 h-2.0 ZM159.6 184.6 h2.0 v2.0 h-2.0 ZM166.7 184.6 h2.0 v2.0 h-2.0 ZM173.8 184.6 h2.0 v2.0 h-2.0 ZM180.9 184.6 h2.0 v2.0 h-2.0 ZM188.0 184.6 h2.0 v2.0 h-2.0 ZM195.1 184.6 h2.0 v2.0 h-2.0 ZM202.2 184.6 h2.0 v2.0 h-2.0 ZM209.3 184.6 h2.0 v2.0 h-2.0 ZM216.4 184.6 h2.0 v2.0 h-2.0 ZM223.5 184.6 h2.0 v2.0 h-2.0 ZM230.6 184.6 h2.0 v2.0 h-2.0 ZM237.7 184.6 h2.0 v2.0 h-2.0 ZM244.8 184.6 h2.0 v2.0 h-2.0 ZM251.9 184.6 h2.0 v2.0 h-2.0 ZM259.0 184.6 h2.0 v2.0 h-2.0 ZM266.1 184.6 h2.0 v2.0 h-2.0 ZM273.2 184.6 h2.0 v2.0 h-2.0 ZM280.3 184.6 h2.0 v2.0 h-2.0 ZM287.4 184.6 h2.0 v2.0 h-2.0 ZM10.5 191.7 h2.0 v2.0 h-2.0 ZM17.6 191.7 h2.0 v2.0 h-2.0 ZM24.7 191.7 h2.0 v2.0 h-2.0 ZM31.8 191.7 h2.0 v2.0 h-2.0 ZM38.9 191.7 h2.0 v2.0 h-2.0 ZM46.0 191.7 h2.0 v2.0 h-2.0 ZM53.1 191.7 h2.0 v2.0 h-2.0 ZM60.2 191.7 h2.0 v2.0 h-2.0 ZM67.3 191.7 h2.0 v2.0 h-2.0 ZM74.4 191.7 h2.0 v2.0 h-2.0 ZM81.5 191.7 h2.0 v2.0 h-2.0 ZM88.6 191.7 h2.0 v2.0 h-2.0 ZM95.7 191.7 h2.0 v2.0 h-2.0 ZM102.8 191.7 h2.0 v2.0 h-2.0 ZM109.9 191.7 h2.0 v2.0 h-2.0 ZM117.0 191.7 h2.0 v2.0 h-2.0 ZM124.1 191.7 h2.0 v2.0 h-2.0 ZM131.2 191.7 h2.0 v2.0 h-2.0 ZM138.3 191.7 h2.0 v2.0 h-2.0 ZM145.4 191.7 h2.0 v2.0 h-2.0 ZM152.5 191.7 h2.0 v2.0 h-2.0 ZM159.6 191.7 h2.0 v2.0 h-2.0 ZM166.7 191.7 h2.0 v2.0 h-2.0 ZM173.8 191.7 h2.0 v2.0 h-2.0 ZM180.9 191.7 h2.0 v2.0 h-2.0 ZM188.0 191.7 h2.0 v2.0 h-2.0 ZM195.1 191.7 h2.0 v2.0 h-2.0 ZM202.2 191.7 h2.0 v2.0 h-2.0 ZM209.3 191.7 h2.0 v2.0 h-2.0 ZM216.4 191.7 h2.0 v2.0 h-2.0 ZM223.5 191.7 h2.0 v2.0 h-2.0 ZM230.6 191.7 h2.0 v2.0 h-2.0 ZM237.7 191.7 h2.0 v2.0 h-2.0 ZM244.8 191.7 h2.0 v2.0 h-2.0 ZM251.9 191.7 h2.0 v2.0 h-2.0 ZM259.0 191.7 h2.0 v2.0 h-2.0 ZM266.1 191.7 h2.0 v2.0 h-2.0 ZM273.2 191.7 h2.0 v2.0 h-2.0 ZM280.3 191.7 h2.0 v2.0 h-2.0 ZM287.4 191.7 h2.0 v2.0 h-2.0 ZM10.5 198.8 h2.0 v2.0 h-2.0 ZM17.6 198.8 h2.0 v2.0 h-2.0 ZM24.7 198.8 h2.0 v2.0 h-2.0 ZM31.8 198.8 h2.0 v2.0 h-2.0 ZM38.9 198.8 h2.0 v2.0 h-2.0 ZM46.0 198.8 h2.0 v2.0 h-2.0 ZM53.1 198.8 h2.0 v2.0 h-2.0 ZM60.2 198.8 h2.0 v2.0 h-2.0 ZM67.3 198.8 h2.0 v2.0 h-2.0 ZM74.4 198.8 h2.0 v2.0 h-2.0 ZM81.5 198.8 h2.0 v2.0 h-2.0 ZM88.6 198.8 h2.0 v2.0 h-2.0 ZM95.7 198.8 h2.0 v2.0 h-2.0 ZM102.8 198.8 h2.0 v2.0 h-2.0 ZM109.9 198.8 h2.0 v2.0 h-2.0 ZM117.0 198.8 h2.0 v2.0 h-2.0 ZM124.1 198.8 h2.0 v2.0 h-2.0 ZM131.2 198.8 h2.0 v2.0 h-2.0 ZM138.3 198.8 h2.0 v2.0 h-2.0 ZM145.4 198.8 h2.0 v2.0 h-2.0 ZM152.5 198.8 h2.0 v2.0 h-2.0 ZM159.6 198.8 h2.0 v2.0 h-2.0 ZM166.7 198.8 h2.0 v2.0 h-2.0 ZM173.8 198.8 h2.0 v2.0 h-2.0 ZM180.9 198.8 h2.0 v2.0 h-2.0 ZM188.0 198.8 h2.0 v2.0 h-2.0 ZM195.1 198.8 h2.0 v2.0 h-2.0 ZM202.2 198.8 h2.0 v2.0 h-2.0 ZM209.3 198.8 h2.0 v2.0 h-2.0 ZM216.4 198.8 h2.0 v2.0 h-2.0 ZM223.5 198.8 h2.0 v2.0 h-2.0 ZM230.6 198.8 h2.0 v2.0 h-2.0 ZM237.7 198.8 h2.0 v2.0 h-2.0 ZM244.8 198.8 h2.0 v2.0 h-2.0 ZM251.9 198.8 h2.0 v2.0 h-2.0 ZM259.0 198.8 h2.0 v2.0 h-2.0 ZM266.1 198.8 h2.0 v2.0 h-2.0 ZM273.2 198.8 h2.0 v2.0 h-2.0 ZM280.3 198.8 h2.0 v2.0 h-2.0 ZM287.4 198.8 h2.0 v2.0 h-2.0 ZM10.5 205.9 h2.0 v2.0 h-2.0 ZM17.6 205.9 h2.0 v2.0 h-2.0 ZM24.7 205.9 h2.0 v2.0 h-2.0 ZM31.8 205.9 h2.0 v2.0 h-2.0 ZM38.9 205.9 h2.0 v2.0 h-2.0 ZM46.0 205.9 h2.0 v2.0 h-2.0 ZM53.1 205.9 h2.0 v2.0 h-2.0 ZM60.2 205.9 h2.0 v2.0 h-2.0 ZM67.3 205.9 h2.0 v2.0 h-2.0 ZM74.4 205.9 h2.0 v2.0 h-2.0 ZM81.5 205.9 h2.0 v2.0 h-2.0 ZM88.6 205.9 h2.0 v2.0 h-2.0 ZM95.7 205.9 h2.0 v2.0 h-2.0 ZM102.8 205.9 h2.0 v2.0 h-2.0 ZM109.9 205.9 h2.0 v2.0 h-2.0 ZM117.0 205.9 h2.0 v2.0 h-2.0 ZM124.1 205.9 h2.0 v2.0 h-2.0 ZM131.2 205.9 h2.0 v2.0 h-2.0 ZM138.3 205.9 h2.0 v2.0 h-2.0 ZM145.4 205.9 h2.0 v2.0 h-2.0 ZM152.5 205.9 h2.0 v2.0 h-2.0 ZM159.6 205.9 h2.0 v2.0 h-2.0 ZM166.7 205.9 h2.0 v2.0 h-2.0 ZM173.8 205.9 h2.0 v2.0 h-2.0 ZM180.9 205.9 h2.0 v2.0 h-2.0 ZM188.0 205.9 h2.0 v2.0 h-2.0 ZM195.1 205.9 h2.0 v2.0 h-2.0 ZM202.2 205.9 h2.0 v2.0 h-2.0 ZM209.3 205.9 h2.0 v2.0 h-2.0 ZM216.4 205.9 h2.0 v2.0 h-2.0 ZM223.5 205.9 h2.0 v2.0 h-2.0 ZM230.6 205.9 h2.0 v2.0 h-2.0 ZM237.7 205.9 h2.0 v2.0 h-2.0 ZM244.8 205.9 h2.0 v2.0 h-2.0 ZM251.9 205.9 h2.0 v2.0 h-2.0 ZM259.0 205.9 h2.0 v2.0 h-2.0 ZM266.1 205.9 h2.0 v2.0 h-2.0 ZM273.2 205.9 h2.0 v2.0 h-2.0 ZM280.3 205.9 h2.0 v2.0 h-2.0 ZM287.4 205.9 h2.0 v2.0 h-2.0 ZM10.5 213.0 h2.0 v2.0 h-2.0 ZM17.6 213.0 h2.0 v2.0 h-2.0 ZM24.7 213.0 h2.0 v2.0 h-2.0 ZM31.8 213.0 h2.0 v2.0 h-2.0 ZM38.9 213.0 h2.0 v2.0 h-2.0 ZM46.0 213.0 h2.0 v2.0 h-2.0 ZM53.1 213.0 h2.0 v2.0 h-2.0 ZM60.2 213.0 h2.0 v2.0 h-2.0 ZM67.3 213.0 h2.0 v2.0 h-2.0 ZM74.4 213.0 h2.0 v2.0 h-2.0 ZM81.5 213.0 h2.0 v2.0 h-2.0 ZM88.6 213.0 h2.0 v2.0 h-2.0 ZM95.7 213.0 h2.0 v2.0 h-2.0 ZM102.8 213.0 h2.0 v2.0 h-2.0 ZM109.9 213.0 h2.0 v2.0 h-2.0 ZM117.0 213.0 h2.0 v2.0 h-2.0 ZM124.1 213.0 h2.0 v2.0 h-2.0 ZM131.2 213.0 h2.0 v2.0 h-2.0 ZM138.3 213.0 h2.0 v2.0 h-2.0 ZM145.4 213.0 h2.0 v2.0 h-2.0 ZM152.5 213.0 h2.0 v2.0 h-2.0 ZM159.6 213.0 h2.0 v2.0 h-2.0 ZM166.7 213.0 h2.0 v2.0 h-2.0 ZM173.8 213.0 h2.0 v2.0 h-2.0 ZM180.9 213.0 h2.0 v2.0 h-2.0 ZM188.0 213.0 h2.0 v2.0 h-2.0 ZM195.1 213.0 h2.0 v2.0 h-2.0 ZM202.2 213.0 h2.0 v2.0 h-2.0 ZM209.3 213.0 h2.0 v2.0 h-2.0 ZM216.4 213.0 h2.0 v2.0 h-2.0 ZM223.5 213.0 h2.0 v2.0 h-2.0 ZM230.6 213.0 h2.0 v2.0 h-2.0 ZM237.7 213.0 h2.0 v2.0 h-2.0 ZM244.8 213.0 h2.0 v2.0 h-2.0 ZM251.9 213.0 h2.0 v2.0 h-2.0 ZM259.0 213.0 h2.0 v2.0 h-2.0 ZM266.1 213.0 h2.0 v2.0 h-2.0 ZM273.2 213.0 h2.0 v2.0 h-2.0 ZM280.3 213.0 h2.0 v2.0 h-2.0 ZM287.4 213.0 h2.0 v2.0 h-2.0 ZM10.5 220.1 h2.0 v2.0 h-2.0 ZM17.6 220.1 h2.0 v2.0 h-2.0 ZM24.7 220.1 h2.0 v2.0 h-2.0 ZM31.8 220.1 h2.0 v2.0 h-2.0 ZM38.9 220.1 h2.0 v2.0 h-2.0 ZM46.0 220.1 h2.0 v2.0 h-2.0 ZM53.1 220.1 h2.0 v2.0 h-2.0 ZM60.2 220.1 h2.0 v2.0 h-2.0 ZM67.3 220.1 h2.0 v2.0 h-2.0 ZM74.4 220.1 h2.0 v2.0 h-2.0 ZM81.5 220.1 h2.0 v2.0 h-2.0 ZM88.6 220.1 h2.0 v2.0 h-2.0 ZM95.7 220.1 h2.0 v2.0 h-2.0 ZM102.8 220.1 h2.0 v2.0 h-2.0 ZM109.9 220.1 h2.0 v2.0 h-2.0 ZM117.0 220.1 h2.0 v2.0 h-2.0 ZM124.1 220.1 h2.0 v2.0 h-2.0 ZM131.2 220.1 h2.0 v2.0 h-2.0 ZM138.3 220.1 h2.0 v2.0 h-2.0 ZM145.4 220.1 h2.0 v2.0 h-2.0 ZM152.5 220.1 h2.0 v2.0 h-2.0 ZM159.6 220.1 h2.0 v2.0 h-2.0 ZM166.7 220.1 h2.0 v2.0 h-2.0 ZM173.8 220.1 h2.0 v2.0 h-2.0 ZM180.9 220.1 h2.0 v2.0 h-2.0 ZM188.0 220.1 h2.0 v2.0 h-2.0 ZM195.1 220.1 h2.0 v2.0 h-2.0 ZM202.2 220.1 h2.0 v2.0 h-2.0 ZM209.3 220.1 h2.0 v2.0 h-2.0 ZM216.4 220.1 h2.0 v2.0 h-2.0 ZM223.5 220.1 h2.0 v2.0 h-2.0 ZM230.6 220.1 h2.0 v2.0 h-2.0 ZM237.7 220.1 h2.0 v2.0 h-2.0 ZM244.8 220.1 h2.0 v2.0 h-2.0 ZM251.9 220.1 h2.0 v2.0 h-2.0 ZM259.0 220.1 h2.0 v2.0 h-2.0 ZM266.1 220.1 h2.0 v2.0 h-2.0 ZM273.2 220.1 h2.0 v2.0 h-2.0 ZM280.3 220.1 h2.0 v2.0 h-2.0 ZM287.4 220.1 h2.0 v2.0 h-2.0 ZM10.5 227.2 h2.0 v2.0 h-2.0 ZM17.6 227.2 h2.0 v2.0 h-2.0 ZM24.7 227.2 h2.0 v2.0 h-2.0 ZM31.8 227.2 h2.0 v2.0 h-2.0 ZM38.9 227.2 h2.0 v2.0 h-2.0 ZM46.0 227.2 h2.0 v2.0 h-2.0 ZM53.1 227.2 h2.0 v2.0 h-2.0 ZM60.2 227.2 h2.0 v2.0 h-2.0 ZM67.3 227.2 h2.0 v2.0 h-2.0 ZM74.4 227.2 h2.0 v2.0 h-2.0 ZM81.5 227.2 h2.0 v2.0 h-2.0 ZM88.6 227.2 h2.0 v2.0 h-2.0 ZM95.7 227.2 h2.0 v2.0 h-2.0 ZM102.8 227.2 h2.0 v2.0 h-2.0 ZM109.9 227.2 h2.0 v2.0 h-2.0 ZM117.0 227.2 h2.0 v2.0 h-2.0 ZM124.1 227.2 h2.0 v2.0 h-2.0 ZM131.2 227.2 h2.0 v2.0 h-2.0 ZM138.3 227.2 h2.0 v2.0 h-2.0 ZM145.4 227.2 h2.0 v2.0 h-2.0 ZM152.5 227.2 h2.0 v2.0 h-2.0 ZM159.6 227.2 h2.0 v2.0 h-2.0 ZM166.7 227.2 h2.0 v2.0 h-2.0 ZM173.8 227.2 h2.0 v2.0 h-2.0 ZM180.9 227.2 h2.0 v2.0 h-2.0 ZM188.0 227.2 h2.0 v2.0 h-2.0 ZM195.1 227.2 h2.0 v2.0 h-2.0 ZM202.2 227.2 h2.0 v2.0 h-2.0 ZM209.3 227.2 h2.0 v2.0 h-2.0 ZM216.4 227.2 h2.0 v2.0 h-2.0 ZM223.5 227.2 h2.0 v2.0 h-2.0 ZM230.6 227.2 h2.0 v2.0 h-2.0 ZM237.7 227.2 h2.0 v2.0 h-2.0 ZM244.8 227.2 h2.0 v2.0 h-2.0 ZM251.9 227.2 h2.0 v2.0 h-2.0 ZM259.0 227.2 h2.0 v2.0 h-2.0 ZM266.1 227.2 h2.0 v2.0 h-2.0 ZM273.2 227.2 h2.0 v2.0 h-2.0 ZM280.3 227.2 h2.0 v2.0 h-2.0 ZM287.4 227.2 h2.0 v2.0 h-2.0 ZM10.5 234.3 h2.0 v2.0 h-2.0 ZM17.6 234.3 h2.0 v2.0 h-2.0 ZM24.7 234.3 h2.0 v2.0 h-2.0 ZM31.8 234.3 h2.0 v2.0 h-2.0 ZM38.9 234.3 h2.0 v2.0 h-2.0 ZM46.0 234.3 h2.0 v2.0 h-2.0 ZM53.1 234.3 h2.0 v2.0 h-2.0 ZM60.2 234.3 h2.0 v2.0 h-2.0 ZM67.3 234.3 h2.0 v2.0 h-2.0 ZM74.4 234.3 h2.0 v2.0 h-2.0 ZM81.5 234.3 h2.0 v2.0 h-2.0 ZM88.6 234.3 h2.0 v2.0 h-2.0 ZM95.7 234.3 h2.0 v2.0 h-2.0 ZM102.8 234.3 h2.0 v2.0 h-2.0 ZM109.9 234.3 h2.0 v2.0 h-2.0 ZM117.0 234.3 h2.0 v2.0 h-2.0 ZM124.1 234.3 h2.0 v2.0 h-2.0 ZM131.2 234.3 h2.0 v2.0 h-2.0 ZM138.3 234.3 h2.0 v2.0 h-2.0 ZM145.4 234.3 h2.0 v2.0 h-2.0 ZM152.5 234.3 h2.0 v2.0 h-2.0 ZM159.6 234.3 h2.0 v2.0 h-2.0 ZM166.7 234.3 h2.0 v2.0 h-2.0 ZM173.8 234.3 h2.0 v2.0 h-2.0 ZM180.9 234.3 h2.0 v2.0 h-2.0 ZM188.0 234.3 h2.0 v2.0 h-2.0 ZM195.1 234.3 h2.0 v2.0 h-2.0 ZM202.2 234.3 h2.0 v2.0 h-2.0 ZM209.3 234.3 h2.0 v2.0 h-2.0 ZM216.4 234.3 h2.0 v2.0 h-2.0 ZM223.5 234.3 h2.0 v2.0 h-2.0 ZM230.6 234.3 h2.0 v2.0 h-2.0 ZM237.7 234.3 h2.0 v2.0 h-2.0 ZM244.8 234.3 h2.0 v2.0 h-2.0 ZM251.9 234.3 h2.0 v2.0 h-2.0 ZM259.0 234.3 h2.0 v2.0 h-2.0 ZM266.1 234.3 h2.0 v2.0 h-2.0 ZM273.2 234.3 h2.0 v2.0 h-2.0 ZM280.3 234.3 h2.0 v2.0 h-2.0 ZM287.4 234.3 h2.0 v2.0 h-2.0 ZM10.5 241.4 h2.0 v2.0 h-2.0 ZM17.6 241.4 h2.0 v2.0 h-2.0 ZM24.7 241.4 h2.0 v2.0 h-2.0 ZM31.8 241.4 h2.0 v2.0 h-2.0 ZM38.9 241.4 h2.0 v2.0 h-2.0 ZM46.0 241.4 h2.0 v2.0 h-2.0 ZM53.1 241.4 h2.0 v2.0 h-2.0 ZM60.2 241.4 h2.0 v2.0 h-2.0 ZM67.3 241.4 h2.0 v2.0 h-2.0 ZM74.4 241.4 h2.0 v2.0 h-2.0 Z"/>
  <text class="fig-text" x="8.0" y="60.0">9,700 healthy: 140 false alarms</text>
  <text class="fig-note" x="8.0" y="266.0">one mark is 10 patients</text>
</svg>
```

```html figure=cut
<svg viewBox="0 0 300 286" role="img" aria-label="Ten rows placed by probability, with a cut at 0.5. Model A: TP 4, FN 2, FP 1, TN 3. Model B: TP 3, one of them exactly on 0.5, FN 3, FP 2, TN 2.">
  <style>.cut-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .cut-bar { fill: var(--accent); } .cut-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .cut-pt { fill: var(--muted); } .cut-fg { fill: var(--fg); } .cut-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="82.0" y="14.0" text-anchor="middle">called -</text>
  <text class="fig-note" x="218.0" y="14.0" text-anchor="middle">called +</text>
  <rect class="fig-box" x="150.0" y="22.0" width="134.0" height="104.0"/>
  <path class="cut-cut" d="M150 22 V126"/>
  <text class="fig-text" x="8.0" y="34.0">model A</text>
  <text class="fig-text" x="140.0" y="34.0" text-anchor="end">FN 2</text>
  <text class="fig-text" x="276.0" y="34.0" text-anchor="end">TP 4</text>
  <text class="fig-text" x="140.0" y="120.0" text-anchor="end">TN 3</text>
  <text class="fig-text" x="276.0" y="120.0" text-anchor="end">FP 1</text>
  <path class="fig-line" d="M20 74 H280"/>
  <path class="cut-pt" d="M230.6 50.0 L236.6 60.8 H224.6 Z"/>
  <rect class="cut-pt" x="108.6" y="87.0" width="10.0" height="10.0"/>
  <path class="cut-hot" d="M142.2 50.0 L148.2 60.8 H136.2 Z"/>
  <path class="cut-pt" d="M261.8 50.0 L267.8 60.8 H255.8 Z"/>
  <rect class="cut-hot" x="165.8" y="87.0" width="10.0" height="10.0"/>
  <path class="cut-pt" d="M191.6 50.0 L197.6 60.8 H185.6 Z"/>
  <rect class="cut-pt" x="35.8" y="87.0" width="10.0" height="10.0"/>
  <path class="cut-hot" d="M129.2 50.0 L135.2 60.8 H123.2 Z"/>
  <rect class="cut-pt" x="69.6" y="87.0" width="10.0" height="10.0"/>
  <path class="cut-pt" d="M160.4 50.0 L166.4 60.8 H154.4 Z"/>
  <text class="fig-note" x="20.0" y="140.0" text-anchor="middle">0</text>
  <text class="fig-note" x="150.0" y="140.0" text-anchor="middle">0.5</text>
  <text class="fig-note" x="280.0" y="140.0" text-anchor="middle">1</text>
  <rect class="fig-box" x="150.0" y="160.0" width="134.0" height="104.0"/>
  <path class="cut-cut" d="M150 160 V264"/>
  <text class="fig-text" x="8.0" y="172.0">model B</text>
  <text class="fig-text" x="140.0" y="172.0" text-anchor="end">FN 3</text>
  <text class="fig-text" x="276.0" y="172.0" text-anchor="end">TP 3</text>
  <text class="fig-text" x="140.0" y="258.0" text-anchor="end">TN 2</text>
  <text class="fig-text" x="276.0" y="258.0" text-anchor="end">FP 2</text>
  <path class="fig-line" d="M20 212 H280"/>
  <path class="cut-pt" d="M181.2 188.0 L187.2 198.8 H175.2 Z"/>
  <rect class="cut-pt" x="54.0" y="225.0" width="10.0" height="10.0"/>
  <path class="cut-hot" d="M51.2 188.0 L57.2 198.8 H45.2 Z"/>
  <path class="cut-hot" d="M134.4 188.0 L140.4 198.8 H128.4 Z"/>
  <rect class="cut-hot" x="152.8" y="225.0" width="10.0" height="10.0"/>
  <path class="cut-pt" d="M220.2 188.0 L226.2 198.8 H214.2 Z"/>
  <rect class="cut-pt" x="85.2" y="225.0" width="10.0" height="10.0"/>
  <path class="cut-hot" d="M100.6 188.0 L106.6 198.8 H94.6 Z"/>
  <rect class="cut-hot" x="194.4" y="225.0" width="10.0" height="10.0"/>
  <path class="cut-pt" d="M150.0 188.0 L156.0 198.8 H144.0 Z"/>
  <text class="fig-note" x="20.0" y="278.0" text-anchor="middle">0</text>
  <text class="fig-note" x="150.0" y="278.0" text-anchor="middle">0.5</text>
  <text class="fig-note" x="280.0" y="278.0" text-anchor="middle">1</text>
</svg>
```
