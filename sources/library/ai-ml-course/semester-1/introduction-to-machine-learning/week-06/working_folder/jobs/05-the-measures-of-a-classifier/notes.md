# Facts for "The confusion matrix and every measure from it"

Fragments on purpose: facts only, no wording to reuse. All numbers exact. Data sets here are made up, unless a line says otherwise.

## Links (full addresses, use each once or more)
- confusion matrix and recall, first met, 2,500 reviews: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/
- false positive and false negative in fraud checks and spam filters: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/
- test rows, majority-class baseline, precision first met: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- measures for regression (MAE, MSE, RMSE, $R^2$): /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/
- predict class 1 when $h \ge 0.5$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/
- same matrix and scores on ten points, the harmonic mean, F1 from counts derived, precision against recall as the threshold moves: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/
- three or more classes in full, averages over classes: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/
- sensitivity and specificity of a medical test, as conditional probabilities: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/

Name without a link, posts of this week still to come: validation and cross-validation (how the rows for scoring are set aside); choosing a measure, the threshold and rare classes; the ROC curve.

## What problem this solves
- a classifier made some right calls and some wrong ones. which number describes it?
- regression: error = distance from the true number (link). a class has no distance: right or wrong
- two ways to be wrong, with different consequences. one number cannot show both
- the measures here: for every classifier, logistic regression, tree, nearest neighbours. they need only the actual class and the predicted class of each row
- counted on test rows, not seen in training (link). on training rows the numbers come out too good as a rule

## Four counts. Figure `matrix`
- **positive class**: the class being looked for, often the rare one. a choice, to be stated first. "positive" does not mean good: a faulty part, an illness, a fraud
- 12 machine parts from a factory. positive: faulty. a model inspects each

| Part | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| really | F | G | G | F | G | G | F | G | G | F | G | G |
| model | F | G | F | F | G | F | G | G | G | F | F | G |

- F faulty, G good. (wide for a phone: may be split into parts 1 to 6 and 7 to 12)
- question to the reader before the figure: how many of the four faulty parts were found? how many good ones wrongly called faulty?
- go row by row, one tally mark per part:
  - **true positive, TP**: really positive, called positive. parts 1, 4, 10: 3
  - **false negative, FN**: really positive, called negative. a miss. part 7: 1
  - **false positive, FP**: really negative, called positive. a false alarm. parts 3, 6, 11: 3
  - **true negative, TN**: really negative, called negative. parts 2, 5, 8, 9, 12: 5
- second word: what the model said. first word: whether that was right. FN = falsely called negative, FP = falsely called positive
- check: $3 + 1 + 3 + 5 = 12$, every part in exactly one cell
- **confusion matrix**: table of these counts. here: actual class in rows, predicted class in columns, positive first. with totals:

| | called faulty | called good | total |
| --- | --- | --- | --- |
| **really faulty** | TP 3 | FN 1 | 4 |
| **really good** | FP 3 | TN 5 | 8 |
| **total** | 6 | 6 | 12 |

- row totals: what is really there. column totals: what the model said
- diagonal TP, TN: right. the other two: mistakes
- `matrix`: the 12 parts in their cells. triangles faulty, squares good. outlined: mistakes
- same layout as in the deep neural networks posts. other books put predicted in rows; scikit-learn keeps actual in rows but lists class 0 first, so TN is top left. read the labels first

## The measures. Figure `cells`
- each measure: one count over a group of rows. know the group, know the formula
- `cells`: for each measure, filled = top of the fraction, filled and outlined together = bottom, a small dot = not used. first small table gives the layout

| Measure | Formula | Question |
| --- | --- | --- |
| accuracy | $\frac{TP+TN}{\text{all}}$ | of all rows, share called right |
| error rate | $\frac{FP+FN}{\text{all}}$ | of all rows, share called wrong |
| precision | $\frac{TP}{TP+FP}$ | of the rows called positive, share really positive |
| recall | $\frac{TP}{TP+FN}$ | of the really positive rows, share found |
| specificity | $\frac{TN}{TN+FP}$ | of the really negative rows, share left alone |
| false positive rate, FPR | $\frac{FP}{TN+FP}$ | of the really negative rows, share wrongly called positive |
| false negative rate, FNR | $\frac{FN}{TP+FN}$ | of the really positive rows, share missed |
| F1 | $\frac{2\,TP}{2\,TP+FP+FN}$ | are precision and recall both high? |
| balanced accuracy | mean of recall and specificity | how well on each class, both counted equally |

- other names: recall = **sensitivity** = **true positive rate, TPR**. specificity = **true negative rate, TNR**. precision = positive predictive value
- pairs adding to 1, same row or same total: error rate $= 1 -$ accuracy. FPR $= 1 -$ specificity. FNR $= 1 -$ recall
- precision: predicted-positive column. recall: actual-positive row. memory aid: precision, predicted. recall, real
- why does recall stay in the row? starts from those who are really positive, asks how many were found. precision starts from the calls made, asks how many were right
- 12 parts:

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
| balanced accuracy | (0.75 + 0.625)/2 | 0.6875 |

- in words: 3 of 4 faulty parts found. but of 6 parts set aside as faulty, 3 were good
- a bottom of 0: no value. precision when nothing is called positive (0/0). recall when the rows hold no positive. specificity when they hold no negative. code often reports 0 for these, with a warning: a 0 there is a convention, no measurement

## Accuracy can mislead. Figure `cars`
- 1,000 cars, 10 of them vintage. positive: vintage
- model 1 calls every car ordinary: TP 0, FN 10, FP 0, TN 990
- model 2: TP 10, FN 0, FP 500, TN 490
- question to the reader before the figure: model 1 is 99% accurate, model 2 is 50% accurate. which one found more vintage cars?

| | model 1 | model 2 |
| --- | --- | --- |
| accuracy | 0.99 | 0.50 |
| recall | 0 | 1 |
| precision | no value, 0/0 | 10/510 = 0.020 |
| specificity | 1 | 490/990 = 0.495 |
| balanced accuracy | 0.5 | 0.747 |

- `cars`: bar of all 1,000 calls, right and wrong. ten triangles: filled found, outlined missed. for model 2 a bar of the 510 cars called vintage
- model 1 learned nothing about vintage cars. accuracy high because 990 of 1,000 are ordinary: the majority-class baseline (link)
- model 2 finds all ten, but 500 of its 510 calls are false. neither is good
- same with frauds: 20 in 1,000 payments, model always says no. accuracy 0.98, recall 0, balanced accuracy 0.5
- a model giving every row the same class: balanced accuracy always 0.5, whatever the class shares (both classes present). recall and specificity are then 0 and 1, or 1 and 0
- condition: accuracy misleads when one class is much more common, or when the two mistakes have very different costs. classes of about equal size and mistakes of about equal cost: accuracy is fine
- deeper: accuracy = recall and specificity averaged with the class shares as weights. so it lies between them, nearest the measure of the common class. balanced accuracy uses weights of one half each

## F1
- precision and recall in one number: the **harmonic mean**

$$
F_1 = \frac{2PR}{P + R} = \frac{2\,TP}{2\,TP + FP + FN}
$$

- $P$ precision, $R$ recall. derivation of the count form: link
- $PR/(P+R)$ form needs $P + R$ above 0. TP = 0 with some mistake: count form gives 0
- why no plain mean? precision 1, recall 0.02: plain mean 0.51, looks middling. F1 $= 0.04/1.02 = 0.039$
- F1 lies between the two, never above their plain mean, never as much as twice the smaller (both above 0). high only when both are high
- 12 parts: $2(0.5)(0.75)/1.25 = 0.6$. same as 6/10
- TN is not in F1, nor in precision or recall
- count form safer by hand: no rounded values carried on

## A full case: cancer. Figure `cancer`
- 10,000 patients. positive: has cancer

| | called ill | called healthy | total |
| --- | --- | --- | --- |
| **ill** | 90 | 210 | 300 |
| **healthy** | 140 | 9,560 | 9,700 |
| **total** | 230 | 9,770 | 10,000 |

$$
\begin{aligned}
\text{accuracy} &= \frac{90 + 9560}{10000} = 0.965 \\
\text{error rate} &= \frac{140 + 210}{10000} = 0.035 \\
\text{precision} &= \frac{90}{230} = 0.391 \\
\text{recall} &= \frac{90}{300} = 0.300 \\
\text{specificity} &= \frac{9560}{9700} = 0.986 \\
F_1 &= \frac{180}{180 + 140 + 210} = 0.340
\end{aligned}
$$

- FPR 0.014, FNR 0.70, balanced accuracy 0.643
- `cancer`: one mark for 10 patients. triangles ill: filled found, outlined missed. squares healthy: large false alarms, small left alone
- question to the reader: 96.5% accurate. better than telling everyone they are healthy? no: that is right for 9,700 of 10,000, 97%

### What each value says about the case
- recall 0.300: of 300 ill patients 90 found, 210 sent home. the serious one here
- precision 0.391: a patient called ill has cancer in about 39 of 100 cases. fine for ordering a second test, too low for starting treatment
- specificity 0.986: of 100 healthy patients about 99 left in peace
- accuracy 0.965: mostly the healthy patients, 97% of the rows
- F1 0.340: at least one of precision and recall is low. does not say which
- FPR 140/9,700 = 1.4%, but share of the alarms that are false 140/230 = 60.9% (= 1 - precision). same 140, different groups. no contradiction. often mixed up
- a good sentence names the group: "of the patients who ...". recall 0.3 does not mean that 30% of the calls are right
- how much each mistake should count: the later post on choosing a measure

## The other class as the positive one
- each class can take the role of positive. TP and TN change places, FP and FN change places
- for the negative class:
  - precision $= TN/(TN + FN)$: the "called negative" column
  - recall $= TN/(TN + FP)$: the actual-negative row. same number as specificity
  - F1 $= 2\,TN/(2\,TN + FN + FP)$
- accuracy, error rate and balanced accuracy stay the same. precision, recall, F1 change
- usual slip: only the top changed, bottom left as it was

### Water samples, both classes
- 200 samples. TP 45, FN 0, FP 135, TN 20. positive: contaminated

| | contaminated | clean |
| --- | --- | --- |
| precision | 45/180 = 0.25 | 20/20 = 1 |
| recall | 45/45 = 1 | 20/155 = 0.129 |
| F1 | 90/225 = 0.4 | 40/175 = 0.229 |

- accuracy 65/200 = 0.325
- what to observe:
  - no contaminated sample missed
  - 3 of 4 warnings false
  - "clean" always right in this test, but said for only 20 of 155 clean samples
  - 180 of 200 called contaminated: close to a model that always says so (recall 1, precision 45/200 = 0.225)
- so recall 1 alone proves little. calling everything positive gives it for nothing

### A second matrix, negative class
- 2,000 rows. TP 360, FN 140, FP 240, TN 1,260
- negative class: precision 1260/1400 = 0.90, recall 1260/1500 = 0.84, F1 2520/2900 = 0.869
- positive class: precision 360/600 = 0.60, recall 360/500 = 0.72, F1 720/1100 = 0.655
- same model, 0.869 and 0.655: always say which class a measure is for

## From probabilities to a matrix. Figure `cut`
- ten customers. +: left the shop within a year. two models give a probability of +. threshold 0.5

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

- each row: probability at or above 0.5, called +. then compare with the class. no sorting needed
- row 10 of model B: exactly 0.50. counts as +, by the rule $h \ge 0.5$ (link). some use "above 0.5": state the rule used
- A: called + in rows 1, 4, 5, 6, 10. B: rows 1, 5, 6, 9, 10
- check for both: TP + FN = 6 and FP + TN = 4. class totals do not depend on the model

| | A | B |
| --- | --- | --- |
| TP, FN | 4, 2 | 3, 3 |
| FP, TN | 1, 3 | 2, 2 |
| accuracy | 0.70 | 0.50 |
| precision | 4/5 = 0.80 | 3/5 = 0.60 |
| recall | 4/6 = 0.667 | 3/6 = 0.50 |
| specificity | 3/4 = 0.75 | 2/4 = 0.50 |
| F1 | 8/11 = 0.727 | 6/11 = 0.545 |

- A better on all five. only ten rows: one row more or less moves recall by 1/6, so weak evidence
- `cut`: rows placed by probability. triangles + above the line, squares - below. tinted side: called +. outlined: mistakes
- another threshold gives another matrix, other measures. later posts of the week

## From a story to a matrix
- 2,500 mails. 400 are spam. filter moves 380 to the spam folder, 320 of these really are spam. positive: spam
- first decide what each number is: 400 = row total (really spam). 380 = column total (called spam). 320 = TP
- FN $= 400 - 320 = 80$. FP $= 380 - 320 = 60$. TN $= 2500 - 320 - 80 - 60 = 2040$
- accuracy 2360/2500 = 0.944. precision 320/380 = 0.842. recall 320/400 = 0.80. specificity 2040/2100 = 0.971. F1 640/780 = 0.821
- words to cells: "of those who have it, found": TP. "wrongly flagged": FP. "missed": FN. "flagged in all": TP + FP. "have it": TP + FN
- usual slip: 380 taken as FP, or 400 as TP

## A missing cell from given rates
- each rate fixes one cell once its group's total is known. start with the rate whose total is given
- case 1: 500 patients, 80 ill, recall 0.85, precision 0.68. matrix?
  - TP $= 0.85 \times 80 = 68$, FN $= 12$
  - called ill $= 68/0.68 = 100$, FP $= 32$
  - TN $= 500 - 68 - 12 - 32 = 388$
  - then accuracy 456/500 = 0.912, specificity 388/420 = 0.924, F1 136/180 = 0.756
- case 2: 2,000 people, 10% ill, sensitivity 0.90, specificity 0.95. precision?
  - 200 ill, 1,800 healthy. TP 180, FN 20. TN $= 0.95 \times 1800 = 1710$, FP 90
  - precision 180/270 = 0.667. F1 360/470 = 0.766
  - precision needs the share of ill people too: sensitivity and specificity alone do not fix it
- case 3: F1 0.6, precision 0.5. recall? turn the F1 formula round:

$$
R = \frac{F_1 P}{2P - F_1} = \frac{0.3}{0.4} = 0.75
$$

  - the 12 parts again. needs $2P$ above $F_1$, always so when $P$ and $R$ are above 0
- rates given rounded: counts come out near a whole number, take the nearest whole

## Several models side by side
- 1,000 rows, 100 positive, 900 negative

| | X | Y | Z |
| --- | --- | --- | --- |
| TP, FN | 80, 20 | 60, 40 | 95, 5 |
| FP, TN | 60, 840 | 15, 885 | 240, 660 |
| precision | 0.571 | 0.800 | 0.284 |
| recall | 0.80 | 0.60 | 0.95 |
| F1 | 0.667 | 0.686 | 0.437 |
| specificity | 0.933 | 0.983 | 0.733 |

- X worked: 80/140, 80/100, 160/240, 840/900
- Y best on precision, F1, specificity. Z best on recall. X on none, close to Y on F1
- no winner on every measure. which to use depends on what each mistake costs: later post

## Three classes, and a table with predicted in the rows
- fruit A, B, C. rows here: **predicted**. columns: actual. 130 pieces

| | actual A | actual B | actual C | total |
| --- | --- | --- | --- | --- |
| **called A** | 31 | 9 | 4 | 44 |
| **called B** | 8 | 27 | 10 | 45 |
| **called C** | 3 | 12 | 26 | 41 |
| **total** | 42 | 48 | 40 | 130 |

- precision and recall of class B: B is positive, A and C together negative
- first check which side holds the actual class. here columns, so precision runs along the row, recall down the column
- precision $= 27/45 = 0.60$. recall $= 27/48 = 0.5625$. F1 $= 54/93 = 0.581$
- layout misread: the two values swap. F1 stays the same, so it does not reveal the slip
- FP 18, FN 21, TN 64
- accuracy: diagonal over all, $84/130 = 0.646$
- more: link to the several-classes post

## In code
- the ten rows, model A. output run and checked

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

- without `labels`: [[3 1], [2 4]], class 0 first
- actual classes go first, predictions second. swapped: precision and recall change places

## Slips to avoid
- positive class not stated
- precision and recall swapped. check the bottom: calls made, or real cases
- FPR $= 1 -$ specificity, not $1 -$ precision and not $1 -$ recall
- a total read as a cell
- TP used where TN belongs, for the negative class
- the four counts not adding up to all rows

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $TP$, $FN$, $FP$, $TN$ | "true positive", "false negative", "false positive", "true negative": the four counts |
| $P$, $R$ | "precision", "recall" |
| $F_1$ | "F one": harmonic mean of precision and recall |
| $h$ | "h": the model's probability of the positive class |
| TPR, FPR | "true positive rate", "false positive rate" |

## To remember
- state the positive class, fill four cells, check the sum. then every measure is a division
- precision: predicted-positive column. recall: actual-positive row. specificity: actual-negative row
- accuracy hides the rare class
- F1 high only when precision and recall both are
- for the other class: swap TP with TN and FP with FN

## Test yourself
1. TP 40, FN 10, FP 20, TN 130. accuracy, precision, recall, specificity, F1? -> 170/200 = 0.85, 40/60 = 0.667, 40/50 = 0.80, 130/150 = 0.867, 80/110 = 0.727
2. same matrix, negative class: precision, recall? -> 130/140 = 0.929, 130/150 = 0.867
3. 800 X-rays, 60 show a fracture. the model finds 51 of them and wrongly flags 37 healthy ones. matrix, accuracy, precision, recall, F1? -> TP 51, FN 9, FP 37, TN 703. 754/800 = 0.943, 51/88 = 0.580, 51/60 = 0.85, 102/148 = 0.689
4. 200 rows, TP 45, FP 15, accuracy 0.88. FN, TN, recall? -> right 176, TN 131, FN $= 200 - 45 - 15 - 131 = 9$, recall 45/54 = 0.833
5. a fraud model: precision 0.95, recall 0.10. what does it mean for the bank? plain mean, F1? -> alarms almost always right, but 9 of 10 frauds go through. plain mean 0.525, F1 0.181
6. a filter finds every spam mail. enough to call it good? -> no. calling every mail spam does that too. need precision or specificity
7. from an earlier week: a model's score is counted on its training rows. what is wrong? -> it has seen them. likely too good. use rows kept aside
8. draw from memory the matrix with its four names, box the group for precision and the group for recall
