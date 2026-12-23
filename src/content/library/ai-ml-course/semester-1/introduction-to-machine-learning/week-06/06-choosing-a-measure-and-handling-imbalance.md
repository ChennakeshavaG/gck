---
title: "Choosing the measure, the threshold and what to do about rare classes"
date: 2026-12-05
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "How to pick the right measure for a classifier, set the threshold from costs, and handle classes that rarely appear."
---

You have two models and two sets of numbers. One is better on precision, the other on recall. Which one goes into production?

The [previous post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/) laid out the four counts (TP, FP, FN, TN) and every measure built from them. This post is about which measure to use, and why. The answer depends on what each mistake costs, how rare the positive class is, and where the threshold sits.

A quick reminder of the layout: actual class in rows, predicted in columns, positive class first. An FN is a miss (actually positive, called negative). An FP is a false alarm (actually negative, called positive).

## Which mistake costs more?

Think about two settings before you see the figure.

**Infection screening.** The positive class is "ill." A false negative means an ill person is told they are healthy and goes on to infect others. A false positive means a healthy person is kept apart for a few days. Which cell hurts most?

**Spam filter.** The positive class is "spam." A false negative means one spam mail lands in the inbox, and the user deletes it by hand. A false positive means a real mail ends up in the spam folder, perhaps never read. Which cell hurts most?

```figure
uses
Two confusion matrices with the costly cell outlined. Infection: missing an ill person. Spam: hiding a real mail.
```

For the infection screen the miss is worse, so keep FN low: watch **recall** (the fraction of actual positives the model finds; reminder from the [measures post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/)). For the spam filter the false alarm is worse, so keep FP low: watch **precision** (the fraction of positive calls that are correct).

Here is a table for common situations:

| Situation | Costly mistake | Watch |
|---|---|---|
| infection, cancer | miss | recall |
| fraud, cheap check | miss | recall |
| spam filter | false alarm | precision |
| accusing cheating | false alarm | precision |
| both matter equally | both | F1 |
| classes and costs equal | same | accuracy |
| threshold not yet chosen | not known | [AUC](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/07-the-roc-curve-and-auc/) |

A word of caution: recall alone is never enough. A model that calls everything positive gets recall 1, and its calls tell you nothing. So the goal is recall first, with precision still acceptable. The same goes the other way: a model that calls only the single surest row positive can get precision 1 while missing almost everyone.

When you push one measure, the other usually gives. Tune for recall and more rows are called positive, so precision usually falls. Tune for precision and fewer rows are called positive, so recall falls or stays.

## Two models, two uses

Suppose you are given only two rates for each model. The false positive rate (FPR) is the fraction of actual negatives called positive. The false negative rate (FNR) is the fraction of actual positives called negative.

| | FPR | FNR |
|---|---|---|
| Model 1 | 41% | 3% |
| Model 2 | 5% | 25% |

Which model would you choose for infection screening? Which for spam?

Turn the rates into counts to see the difference clearly. For screening, take 10,000 people with 1% ill (100 ill, 9,900 healthy):

| | Missed (FN) | False alarms (FP) |
|---|---|---|
| Model 1 | 3 | 4,059 |
| Model 2 | 25 | 495 |

For mail, take 1,000 messages with 400 spam (600 real):

| | Spam let in (FN) | Real mail lost (FP) |
|---|---|---|
| Model 1 | 12 | 246 |
| Model 2 | 100 | 30 |

The choice: Model 1 for screening, Model 2 for spam.

For screening, Model 1 has 22 fewer misses but 3,564 more false alarms. The ratio is $3564 / 22 = 162$: Model 1 is better only if one miss is worse than 162 false alarms. When a cheap second test can clear each alarm, that trade is easy to accept.

For spam, Model 1 catches 88 more spam mails but loses 216 more real ones. That is worse even if both mistakes cost the same.

## Writing down a choice and defending it

Whatever the problem, there are five steps:

1. Name the positive class.
2. Say what an FN is and what an FP is, in the words of the story.
3. Say which costs more, and why. If no costs are given, state the assumption.
4. Name the measure that counts that mistake, give its value for each model, and choose.
5. Say what that measure does not show, with the number: the price of your choice.

Here is a model answer for the spam problem above. "Spam is the positive class. A false positive is a real mail hidden in the spam folder; a false negative is a spam mail left in the inbox. The lost mail does more harm, so I compare precision: 0.909 for Model 2, 0.612 for Model 1. I choose Model 2. Precision does not show the spam that gets through: recall is 0.75, so 100 of the 400 spam mails reach the inbox." (Working: precision for Model 2 is $300/330 = 0.909$. Precision for Model 1 is $388/634 = 0.612$.)

There is a shortcut before you even think about costs: if one model has no more FN and no more FP than the other on the same rows, and fewer of at least one, it wins whatever the costs are.

A common slip is naming a measure without a word on which mistake is costly.

### Worked example: three tests for a rare disease

10,000 people, 150 of them ill. The positive class is "ill."

| | A | B | C |
|---|---|---|---|
| TP | 135 | 105 | 144 |
| FN | 15 | 45 | 6 |
| FP | 265 | 35 | 816 |
| TN | 9,585 | 9,815 | 9,034 |

The measures from those counts:

| | A | B | C |
|---|---|---|---|
| precision | .338 | .750 | .150 |
| recall | .90 | .70 | .96 |
| F1 | .491 | .724 | .259 |
| specificity | .973 | .996 | .917 |

Working for A: precision is $135/400 = .338$, recall is $135/150 = .90$, F1 is $270/550 = .491$, specificity is $9585/9850 = .973$.

F1 picks B. But B sends home 45 of 150 ill people.

To put a price on each miss, let one miss be as bad as $r$ false alarms. The total cost is then $r \times FN + FP$:

| $r$ | A | B | C |
|---|---|---|---|
| 5 | 340 | 260 | 846 |
| 50 | 1,015 | 2,285 | 1,116 |
| 100 | 1,765 | 4,535 | 1,416 |

At $r = 5$, B wins. At $r = 50$, A wins. At $r = 100$, C wins. Every model wins somewhere.

The switch points tell you exactly where: B beats A until $230 / 30 = 7.7$ (A has 30 fewer misses but 230 more alarms). A beats C until $551 / 9 = 61.2$ (C has 9 fewer misses but 551 more alarms).

So "B, because it is balanced" is a full answer only if you assume misses and alarms are not far apart in cost. For a serious disease with a cheap, safe second test, A or C is the better choice.

### Worked example: 94.5% against 88%

5,000 job applications, 300 deserve an interview (6%). Positive class: deserves an interview. Model A has accuracy 94.5%, Model B 88%. Which is better?

First, compare with the [majority-class baseline](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) of always saying "no": it gets 4,700 of 5,000 right, which is 94%. Model A is barely above that. Model B is below it.

Accuracy cannot decide here. You need the confusion matrix, then precision, recall, and F1 of the rare class:

| | A | B |
|---|---|---|
| TP, FN | 45, 255 | 240, 60 |
| FP, TN | 20, 4,680 | 540, 4,160 |
| precision | .692 | .308 |
| recall | .15 | .80 |
| F1 | .247 | .444 |

Model A finds 45 of 300 good applicants. Model B finds 240. If a person reads every application the model picks, B is far more useful. If each pick is costly, A may still be right because about seven of every ten picks are good.

The lesson: from accuracy alone, B could just as easily have been poor. The matrix had to be seen.

## F-beta: F1 with a lean

F1 counts precision and recall equally. **F-beta** ($F_\beta$) lets one count more:

$$
F_\beta = \frac{
  (1+\beta^2)\,P\,R
}{
  \beta^2 P + R
}
$$

The same formula from raw counts:

$$
\frac{
  (1+\beta^2)\,TP
}{
  \begin{aligned}
  &(1+\beta^2)\,TP \\
  &+ \beta^2 FN + FP
  \end{aligned}
}
$$

$\beta$ is above 0. When $\beta = 1$ you get F1. When $\beta = 2$, you get **F2**, which leans toward recall. When $\beta = 0.5$, you get **F0.5**, which leans toward precision.

The reason is in the denominator of the count formula: each FN counts $\beta^2$ times one FP. For F2 that factor is 4, so a miss hurts four times as much as a false alarm. For F0.5 it is a quarter, so a false alarm hurts four times as much as a miss.

Applied to the mail counts from earlier (1,000 mails, 400 spam, 600 real):

| | Model 1 | Model 2 |
|---|---|---|
| TP, FN, FP | 388, 12, 246 | 300, 100, 30 |
| precision | .612 | .909 |
| recall | .97 | .75 |
| F1 | .750 | .822 |
| F2 | .868 | .777 |
| F0.5 | .661 | .872 |

Working for F2 of Model 1: $(1 + 4) \times 388 = 1940$ in the numerator, and $1940 + 48 + 246 = 2234$ in the denominator, giving $1940/2234 = 0.868$. Working for F0.5 of Model 2: $(1 + 0.25) \times 300 = 375$ in the numerator, and $375 + 25 + 30 = 430$ in the denominator, giving $375/430 = 0.872$.

F2 picks Model 1. F0.5 picks Model 2. For spam, where a false alarm (lost real mail) is the worse mistake, F0.5 is the right choice.

For infection screening, F2 fits better than F0.5 because a miss is the worse mistake. But its lean is fixed at 4. On the three disease tests above, F2 gives .675, .709, .462, still picking B. When real costs are known, use the costs directly.

## The threshold is a setting

The **threshold** $t$ is the probability at or above which a row is called positive. The default of 0.5 is just that, a default. You can [move it without training again](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/).

Take [model A and its ten customers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/). The positive probabilities are .93, .81, .66, .54, .47, .42 and the negative probabilities are .58, .36, .21, .08.

Before you look at the figure: raise the threshold to 0.6. What happens to precision? To recall?

```figure
cuts
Ten rows at four thresholds. Triangles are positives, squares are negatives. The tinted region is called positive. Outlined shapes are mistakes.
```

| $t$ | TP, FN | FP, TN | spec. |
|---|---|---|---|
| .6 | 3, 3 | 0, 4 | 1 |
| .5 | 4, 2 | 1, 3 | .75 |
| .42 | 6, 0 | 1, 3 | .75 |
| .35 | 6, 0 | 2, 2 | .50 |

Here "spec." is specificity. The other measures at the same thresholds:

| $t$ | recall | prec. | F1 |
|---|---|---|---|
| .6 | .50 | 1 | .667 |
| .5 | .667 | .80 | .727 |
| .42 | 1 | .857 | .923 |
| .35 | 1 | .75 | .857 |

Do precision, recall (sensitivity) and specificity change with the threshold? Yes, all three are computed from counts of the model's calls, and the calls can change with the threshold. One calculation shows it: specificity is 3/4 at threshold 0.42 and 2/4 at 0.35. A move that passes no row changes nothing.

Lower the threshold: recall rises or stays, specificity falls or stays, precision usually falls but can rise (it does between 0.5 and 0.42). Raise the threshold: the reverse. Precision usually rises.

For a rare serious illness, lowering the threshold pushes recall up, usually at the expense of precision. That is usually acceptable when a miss is very costly and an alarm only leads to a second test.

The best F1 here is at 0.42, not at 0.5. With only ten rows the landscape is coarse, but the point stands: 0.5 is not special. To see precision and recall trade places as the threshold moves, try the slider in [judging a classifier](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/).

## A threshold from costs

Here is a story. 2,000 card payments, 100 of them frauds. At threshold 0.5 the model finds 60 frauds and flags 20 good payments. That gives TP 60, FN 40, FP 20, TN 1,880. A missed fraud costs 9,000 rupees. A false alarm costs 1,000 rupees (a call to the customer).

Total cost of the mistakes:

$$
\begin{aligned}
&40 \times 9000 + 20 \times 1000 \\
&= 380{,}000
\end{aligned}
$$

That is 380,000 rupees. The misses account for 360,000 of it, which is 95%.

Misses carry nearly all the cost, so the advice is to lower the threshold. That will produce more alarms but fewer misses.

How far? Is lower always better?

| $t$ | FN | FP | cost |
|---|---|---|---|
| .5 | 40 | 20 | 380 |
| .2 | 16 | 76 | 220 |
| .1 | 10 | 110 | 200 |
| .02 | 5 | 255 | 300 |

The cost is in thousand rupees. The measures at the same thresholds:

| $t$ | recall | prec. | F1 |
|---|---|---|---|
| .5 | .60 | .750 | .667 |
| .2 | .84 | .525 | .646 |
| .1 | .90 | .450 | .600 |
| .02 | .95 | .271 | .422 |

```figure
cost
Total cost at four thresholds in thousand rupees. Filled bars are misses, outlined bars are false alarms.
```

Of these four thresholds, 0.1 has the lowest cost. At 0.02 the false alarms alone cost 255,000 rupees, pushing the total back up. Notice that F1 is best at 0.5 and cost is best at 0.1. F1 does not know the costs.

### Where the best threshold comes from

Consider one payment with probability of fraud $p$. Right calls cost nothing. Flagging it costs $(1 - p)\,C_{FP}$ in expectation (there is a cost only if it is not really fraud). Letting it pass costs $p\,C_{FN}$ (there is a cost only if it really is fraud).

Flag when the first is smaller:

$$
p > \frac{C_{FP}}{C_{FP} + C_{FN}}
$$

Here that is $1000 / 10000 = 0.1$, matching what the table found. With equal costs the threshold is 0.5, which is the [usual decision-theory rule](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/03-classification-and-decision-theory/).

This formula works under three conditions: the model's probabilities can be trusted (of the rows it gives a probability near 0.1, about 1 in 10 is really positive), right calls cost nothing, and costs are the same for every row.

If you are not sure the probabilities are trustworthy, try many thresholds on [validation rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) and take the cheapest. Always choose the threshold on validation rows, never on the test rows: the test score would then be too good as a rule. Test once at the end.

A deeper variant: if every flagged payment costs 1,000 rupees even when it really is fraud (because the call still happens), you flag when $p\,C_{FN} > C_{FP}$, so $p > 1000/9000 = 0.111$. For costs with more than two classes, see [scoring a multi-class model](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/).

### In code

```python
import numpy as np
from sklearn.datasets import make_classification
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split

# 10,000 made-up payments, about 5% fraud
X, y = make_classification(
    n_samples=10000, weights=[0.95],
    flip_y=0.01, random_state=0)

# 60% train, 20% validation, 20% test
X1, X_test, y1, y_test = train_test_split(
    X, y, test_size=0.2,
    stratify=y, random_state=0)
X_train, X_val, y_train, y_val = train_test_split(
    X1, y1, test_size=0.25,
    stratify=y1, random_state=0)

def cost(y, yes):
    fn = np.sum((y == 1) & ~yes)
    fp = np.sum((y == 0) & yes)
    return int(9000 * fn + 1000 * fp)

model = LogisticRegression(max_iter=1000)
model.fit(X_train, y_train)

# choose the threshold on the validation rows
p_val = model.predict_proba(X_val)[:, 1]
cuts = np.arange(0.01, 0.91, 0.01)
best = min(cuts,
    key=lambda t: cost(y_val, p_val >= t))
print(round(float(best), 2))  # 0.11

# score once on the test rows
p = model.predict_proba(X_test)[:, 1]
print(cost(y_test, p >= 0.5))   # 818000
print(cost(y_test, p >= best))  # 556000
```

The search finds threshold 0.11, close to the formula's 0.1. The `stratify=y` argument keeps the same class shares in each part, a [stratified split](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/).

## The same model, more negatives

Three classifiers, each with fixed recall and FPR:

| | recall | FPR |
|---|---|---|
| T1 | 0.50 | 0.01 |
| T2 | 0.99 | 0.10 |
| T3 | 0.99 | 0.01 |

Each time there are 100 positives. The number of negatives changes: 100, then 1,000, then 10,000. This unequal sizing is called **class skew**.

Before you look at the numbers: does precision stay the same as the negatives grow?

Take T2 as a worked example. TP is $0.99 \times 100 = 99$ every time. FP is $0.10$ of the negatives: 10, then 100, then 1,000. Precision: $99/109$, $99/199$, $99/1099$.

```figure
skew
Each bar is all rows called positive. Filled part is really positive, outlined part is false alarms.
```

Precision, for each number of negatives (neg.):

| neg. | T1 | T2 | T3 |
|---|---|---|---|
| 100 | .980 | .908 | .990 |
| 1,000 | .833 | .497 | .908 |
| 10,000 | .333 | .090 | .497 |

F1, for the same sizes:

| neg. | T1 | T2 | T3 |
|---|---|---|---|
| 100 | .662 | .947 | .990 |
| 1,000 | .625 | .662 | .947 |
| 10,000 | .400 | .165 | .662 |

Recall and FPR do not change because each one looks inside a single actual class. Precision falls because it mixes the two classes, and false alarms come from a growing crowd of negatives.

T3 is best at every size. Against T1 it has the same FPR but higher recall. Against T2 it has the same recall but lower FPR. No cost information is needed to prefer it.

Choosing between T1 and T2 is harder. By F1, T2 wins at 100 and 1,000 negatives, T1 at 10,000. By cost at 10,000 negatives: T1 misses 49 more, T2 raises 900 more alarms, so T2 is cheaper whenever a miss is worse than $900/49 = 18.4$ alarms.

Accuracy at 10,000 negatives: T1 .985, T2 .901, T3 .990. Always saying "no" also scores .990. The most accurate model tells you almost nothing here.

The lesson: precision and F1 from two test sets with different class shares cannot be compared directly. The test rows must keep the real mix, or the precision you see is not the precision you will meet in use.

A deeper look: when FPR is above 0, the ratio of true positives to false positives is

$$
\frac{TP}{FP} = \frac{\text{recall}}{\text{FPR}}
  \times \frac{\text{positives}}{\text{negatives}}
$$

The first fraction belongs to the classifier and stays the same at every size: 50 for T1, 9.9 for T2, 99 for T3. The second belongs to the data. For T1 at 10,000 negatives: $50 \times 100/10000 = 0.5$, meaning one real call for every two false ones, giving precision 1/3.

## The best model depends on the measure

On a made-up fraud dataset with 3,000 payments and 163 frauds (5.4%), here are mean scores over 5 folds (folds: covered in the post on [validation and cross-validation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/04-validation-and-cross-validation/)):

| Model | prec. | recall |
|---|---|---|
| logistic | .953 | .503 |
| balanced | .252 | **.792** |
| tree | .741 | .306 |
| neighbours | **1.000** | .141 |
| forest | .971 | .356 |
| always no | none | 0 |

| Model | acc. | F1 |
|---|---|---|
| logistic | **.972** | **.653** |
| balanced | .860 | .381 |
| tree | .956 | .425 |
| neighbours | .953 | .247 |
| forest | .964 | .517 |
| always no | .946 | 0 |

AUC (covered in the next post, on [the ROC curve and AUC](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/07-the-roc-curve-and-auc/)): logistic .860, balanced .873, tree .830, neighbours .867, forest .918 (best). Always "no" gets .5.

"Neighbours" is nearest neighbours with 15 voters. "Forest" is many [trees](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/06-using-and-judging-a-decision-tree/) voting, a later topic. "Balanced" is logistic regression with class weights, explained in the next section.

```figure
winners
A line from 0 to 1 for each measure. Thin marks are models, thick mark is the best, named.
```

Four different winners for five measures. So choose the measure first, from the cost of each mistake, and then compare models. The other way round, a measure can be found to suit almost any model.

Notice neighbours: precision 1.000 with recall .141. It raised no false alarm on this data, but it misses 86% of the frauds.

## Rare classes: what to do

First, in every project: count the classes. Before training, before any score. If you skip this step, a 94% accuracy can look impressive when [always saying "no"](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) would score the same.

Then, in any combination:

1. **Another measure.** Use recall, precision, or F1 of the rare class instead of accuracy. Compare accuracy with always "no."
2. **Stratified split.** Both parts keep the class shares, so the test rows hold enough of the rare class. The split does not stop [training from drifting to the common class](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/); the next steps are for that.
3. **Change the training rows.** Fewer common rows, more rare ones, or [SMOTE](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/). Training rows only, after the split. SMOTE is in the package `imbalanced-learn`, not in scikit-learn.
4. **Class weights.** Described below.
5. **Move the threshold.** Described above. Needs no new training.
6. **Another algorithm.** Trees, support vector machines (later topics). They may do better, but there is no guarantee. Trees also [lean to the common class](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/06-using-and-judging-a-decision-tree/).

More real rows of the rare class help most, where they can be had.

### Class weights

A **class weight** is a number that multiplies the cost of each row of a class during training. The rare class gets the larger weight.

The weighted cost function is:

$$
J = \frac{1}{m}
  \sum_{i=1}^{m} w_i \times \text{cost}_i
$$

Here $\text{cost}_i$ is the [cross-entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/) loss of row $i$, $m$ is the number of rows, and $w_i$ is the weight of row $i$'s class. Some programs divide by the sum of the weights instead of $m$.

The usual choice is called "balanced":

$$
w_c = \frac{m}{K\,m_c}
$$

$K$ is the number of classes and $m_c$ is the number of rows in class $c$.

Take 1,000 rows: 950 good, 50 fraud. The weight for good is $1000/(2 \times 950) = 0.526$. The weight for fraud is $1000/(2 \times 50) = 10$. Check the totals: $950 \times 0.526 \approx 500$ and $50 \times 10 = 500$. Each class pulls equally. One fraud row counts the same as 19 good rows.

This is like repeating each fraud 19 times in the cost sum, without actually creating extra rows. The risk is the same as with [resampling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/): the model can lean too hard on a few rare rows.

In scikit-learn: `LogisticRegression(class_weight="balanced")`. For custom weights: `class_weight={0: 1, 1: 9}`.

The effect on the fraud table above is striking: recall goes from .503 to .792, but precision drops from .953 to .252. Three of four alarms are false. That is fine for fraud detection if a check is cheap, but not for a spam filter.

There is a price beyond precision. The probabilities that come out of a weighted model are too high for the rare class and no longer reflect the real share. On the test rows of the code above: 5.4% are fraud, but the mean predicted probability is 5.7% without weights and 32.3% with. So do not apply the cost formula for the threshold on top of class weights. Resampling has the same effect on the probabilities. A threshold found by trying many on validation rows is still safe, because it does not need the probabilities to be right.

**Weights or threshold?** If the probabilities can be trusted, use the threshold alone: it is simpler. For logistic regression the two often give similar results. On the same test rows from the code: threshold 0.11 costs 556,000, balanced weights at threshold 0.5 cost 589,000, and no weights at 0.5 cost 818,000.

## More worked examples

### When does precision matter more, when recall?

**Precision matters more:** police act on a face match. The positive class is "is the suspect." An FP means an innocent person is stopped. An FN means the suspect passes one camera. The false alarm does the greater harm.

**Recall matters more:** a smoke detector. The positive class is "fire." An FP means a needless walk outside. An FN means people are asleep in a burning building. The miss does the greater harm.

### A measure for the negative class

Take a dataset with 2,000 rows: TP 360, FN 140, FP 240, TN 1,260 (from the [measures post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/)).

The negative class has its own precision, recall and F1. Precision of the negative class: $1260/1400 = .90$. Recall of the negative class: $1260/1500 = .84$. F1: $2520/2900 = .869$.

Which tells the most? F1 of the negative class, when both its mistakes matter. Recall of the negative class alone (which equals specificity) says nothing about positives that were wrongly called negative.

### Claims: right or wrong

**"Lowering the threshold for a rare illness raises recall and may lower precision."** Right. Recall may also stay if the move passes no row.

**"A model with higher accuracy finds more frauds."** Wrong. Always "no" has high accuracy and finds no frauds at all.

**"Precision depends only on the model."** Wrong. It also depends on the class shares, as the skew example showed.

**"Class weights also belong on the test rows."** Wrong for judging a model. Test rows keep the real mix.

## Slips to avoid

- A measure named without saying which mistake is costly.
- Accuracy quoted without the share of the common class.
- FN cost multiplied by FP count, or the reverse (multiply FN count by FN cost, FP count by FP cost, then add).
- Threshold chosen on test rows.
- [Resampling before the split](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/).
- Recall quoted alone, without mentioning precision.

## Symbols

| Symbol | Meaning |
|---|---|
| $P$, $R$ | "precision", "recall" |
| $F_\beta$ | "F beta": precision and recall in one number, a miss counted $\beta^2$ times a false alarm |
| $t$ | "t": threshold |
| $p$ | "p": probability that a row is positive |
| $C_{FN}$, $C_{FP}$ | "cost of a false negative", "cost of a false positive" |
| $r$ | "r": how many false alarms are as bad as one miss |
| $w_c$ | "w c": weight of class $c$ |
| $m$, $m_c$, $K$ | rows, rows in class $c$, number of classes |

## What to remember

- Ask which mistake costs more. Miss: watch recall. False alarm: watch precision. Both: F1.
- Costs known: count FN and FP, multiply by their costs, add. The smallest total wins.
- Threshold is a setting: $C_{FP}/(C_{FP} + C_{FN})$ when the probabilities can be trusted and right calls cost nothing. Otherwise search for it. Chosen on validation rows.
- Positives rarer, same recall and FPR: precision falls.
- Rare class: count first, then use another measure, a stratified split, more rows, weights, or a lower threshold.

## Test yourself

1. M1: TP 720, FN 80, FP 180, TN 1,020. M2: TP 640, FN 160, FP 60, TN 1,140. Find accuracy, precision, recall and F1 for each. Which for a cancer check, which for a spam filter?

2. 1,000 machines: TP 30, FN 20, FP 40, TN 910. A missed failure costs 6,000, a needless check costs 400. Total cost? Advice? Best threshold if the probabilities can be trusted?

3. Model A on the [ten customers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/) at threshold 0.6, then at 0.35: what is the specificity each time?

4. A classifier has recall 0.80 and FPR 0.05. What is its precision with 100 positives and 100 negatives? With 100 positives and 2,000 negatives?

5. What are the balanced weights for 1,800 common and 200 rare rows?

6. A model has 99% accuracy on a test set where 1% is positive. Which two things should you ask?

7. From an [earlier post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/): rare rows are copied, then the data is split. What goes wrong?

8. Draw from memory the two confusion matrices for infection screening and spam filtering, and outline the costly cell in each.

> **Answers.**
>
> 1. M1: accuracy .87, precision .80, recall .90, F1 .847. M2: accuracy .89, precision .914, recall .80, F1 .853. Cancer check: M1 (80 fewer missed cases). Spam filter: M2 (120 fewer false alarms). F1 and accuracy are almost level and do not decide.
>
> 2. The misses cost $20 \times 6000 = 120{,}000$ and the false alarms $40 \times 400 = 16{,}000$, so the total is 136,000. Misses are 88% of the cost: lower the threshold. Best threshold: $400/6400 = 0.0625$.
>
> 3. At 0.6: $4/4 = 1$. At 0.35: $2/4 = 0.5$.
>
> 4. With 100 negatives: TP 80, FP 5, precision $80/85 = .941$. With 2,000 negatives: TP 80, FP 100, precision $80/180 = .444$.
>
> 5. Total rows 2,000, two classes. Common: $2000/(2 \times 1800) = 0.556$. Rare: $2000/(2 \times 200) = 5$.
>
> 6. What does always "no" score? (99%, the same.) And what is the recall of the rare class, together with its precision?
>
> 7. Copies of the same row end up in both parts, so the model is tested on rows it trained on and the score is too good. Split first, then resample.
>
> 8. Infection: FN (top right) is outlined, an ill person called healthy. Spam: FP (bottom left) is outlined, real mail called spam.

## Figures

```html figure=skew
<svg viewBox="0 0 300 300" role="img" aria-label="Precision of three classifiers as the negatives grow from 100 to 1,000 to 10,000, with 100 positives. T1: 0.98, 0.83, 0.33. T2: 0.91, 0.50, 0.09. T3: 0.99, 0.91, 0.50.">
  <style>.skew-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .skew-bar { fill: var(--accent); } .skew-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .skew-pt { fill: var(--muted); } .skew-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="8.0" y="14.0">negatives</text>
  <text class="fig-note" x="292.0" y="14.0" text-anchor="end">precision</text>
  <text class="fig-text" x="8.0" y="36.0">T1</text>
  <text class="fig-note" x="30.0" y="36.0">recall 0.50, FPR 0.01</text>
  <text class="fig-note" x="56.0" y="55.0" text-anchor="end">100</text>
  <rect class="skew-bar" x="66.0" y="44.0" width="176.5" height="14.0"/>
  <rect class="skew-soft" x="242.5" y="44.8" width="2.8" height="12.5"/>
  <text class="fig-text" x="292.0" y="55.0" text-anchor="end">0.98</text>
  <text class="fig-note" x="56.0" y="75.0" text-anchor="end">1,000</text>
  <rect class="skew-bar" x="66.0" y="64.0" width="150.0" height="14.0"/>
  <rect class="skew-soft" x="216.0" y="64.8" width="29.2" height="12.5"/>
  <text class="fig-text" x="292.0" y="75.0" text-anchor="end">0.83</text>
  <text class="fig-note" x="56.0" y="95.0" text-anchor="end">10,000</text>
  <rect class="skew-bar" x="66.0" y="84.0" width="60.0" height="14.0"/>
  <rect class="skew-soft" x="126.0" y="84.8" width="119.3" height="12.5"/>
  <text class="fig-text" x="292.0" y="95.0" text-anchor="end">0.33</text>
  <text class="fig-text" x="8.0" y="128.0">T2</text>
  <text class="fig-note" x="30.0" y="128.0">recall 0.99, FPR 0.10</text>
  <text class="fig-note" x="56.0" y="147.0" text-anchor="end">100</text>
  <rect class="skew-bar" x="66.0" y="136.0" width="163.5" height="14.0"/>
  <rect class="skew-soft" x="229.5" y="136.8" width="15.8" height="12.5"/>
  <text class="fig-text" x="292.0" y="147.0" text-anchor="end">0.91</text>
  <text class="fig-note" x="56.0" y="167.0" text-anchor="end">1,000</text>
  <rect class="skew-bar" x="66.0" y="156.0" width="89.5" height="14.0"/>
  <rect class="skew-soft" x="155.5" y="156.8" width="89.7" height="12.5"/>
  <text class="fig-text" x="292.0" y="167.0" text-anchor="end">0.50</text>
  <text class="fig-note" x="56.0" y="187.0" text-anchor="end">10,000</text>
  <rect class="skew-bar" x="66.0" y="176.0" width="16.2" height="14.0"/>
  <rect class="skew-soft" x="82.2" y="176.8" width="163.0" height="12.5"/>
  <text class="fig-text" x="292.0" y="187.0" text-anchor="end">0.09</text>
  <text class="fig-text" x="8.0" y="220.0">T3</text>
  <text class="fig-note" x="30.0" y="220.0">recall 0.99, FPR 0.01</text>
  <text class="fig-note" x="56.0" y="239.0" text-anchor="end">100</text>
  <rect class="skew-bar" x="66.0" y="228.0" width="178.2" height="14.0"/>
  <rect class="skew-soft" x="244.2" y="228.8" width="1.1" height="12.5"/>
  <text class="fig-text" x="292.0" y="239.0" text-anchor="end">0.99</text>
  <text class="fig-note" x="56.0" y="259.0" text-anchor="end">1,000</text>
  <rect class="skew-bar" x="66.0" y="248.0" width="163.5" height="14.0"/>
  <rect class="skew-soft" x="229.5" y="248.8" width="15.8" height="12.5"/>
  <text class="fig-text" x="292.0" y="259.0" text-anchor="end">0.91</text>
  <text class="fig-note" x="56.0" y="279.0" text-anchor="end">10,000</text>
  <rect class="skew-bar" x="66.0" y="268.0" width="89.5" height="14.0"/>
  <rect class="skew-soft" x="155.5" y="268.8" width="89.7" height="12.5"/>
  <text class="fig-text" x="292.0" y="279.0" text-anchor="end">0.50</text>
</svg>
```

```html figure=uses
<svg viewBox="0 0 300 264" role="img" aria-label="Two tables of outcomes. Screening for an infection: the costly cell is ill people called healthy, who infect others. Spam filter: the costly cell is real mail called spam, which is lost.">
  <style>.uses-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .uses-bar { fill: var(--accent); } .uses-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .uses-pt { fill: var(--muted); } .uses-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="8.0" y="16.0">infection</text>
  <text class="fig-note" x="120.0" y="34.0" text-anchor="middle">called ill</text>
  <text class="fig-note" x="236.0" y="34.0" text-anchor="middle">called healthy</text>
  <text class="fig-note" x="8.0" y="64.0">ill</text>
  <rect class="fig-box" x="62.0" y="40.0" width="116.0" height="40.0"/>
  <text class="fig-note" x="120.0" y="64.0" text-anchor="middle">TP</text>
  <rect class="uses-hot" x="180.0" y="42.0" width="112.0" height="36.0"/>
  <text class="fig-text" x="236.0" y="57.0" text-anchor="middle">FN</text>
  <text class="fig-text" x="236.0" y="72.0" text-anchor="middle">infects others</text>
  <text class="fig-note" x="8.0" y="104.0">healthy</text>
  <rect class="fig-box" x="62.0" y="80.0" width="116.0" height="40.0"/>
  <text class="fig-note" x="120.0" y="97.0" text-anchor="middle">FP</text>
  <text class="fig-note" x="120.0" y="112.0" text-anchor="middle">kept apart</text>
  <rect class="fig-box" x="178.0" y="80.0" width="116.0" height="40.0"/>
  <text class="fig-note" x="236.0" y="104.0" text-anchor="middle">TN</text>
  <text class="fig-text" x="8.0" y="152.0">spam filter</text>
  <text class="fig-note" x="120.0" y="170.0" text-anchor="middle">called spam</text>
  <text class="fig-note" x="236.0" y="170.0" text-anchor="middle">called real</text>
  <text class="fig-note" x="8.0" y="200.0">spam</text>
  <rect class="fig-box" x="62.0" y="176.0" width="116.0" height="40.0"/>
  <text class="fig-note" x="120.0" y="200.0" text-anchor="middle">TP</text>
  <rect class="fig-box" x="178.0" y="176.0" width="116.0" height="40.0"/>
  <text class="fig-note" x="236.0" y="193.0" text-anchor="middle">FN</text>
  <text class="fig-note" x="236.0" y="208.0" text-anchor="middle">one to delete</text>
  <text class="fig-note" x="8.0" y="240.0">real</text>
  <rect class="uses-hot" x="64.0" y="218.0" width="112.0" height="36.0"/>
  <text class="fig-text" x="120.0" y="233.0" text-anchor="middle">FP</text>
  <text class="fig-text" x="120.0" y="248.0" text-anchor="middle">real mail lost</text>
  <rect class="fig-box" x="178.0" y="216.0" width="116.0" height="40.0"/>
  <text class="fig-note" x="236.0" y="240.0" text-anchor="middle">TN</text>
</svg>
```

```html figure=cuts
<svg viewBox="0 0 300 330" role="img" aria-label="Model A and its ten rows with four thresholds. At 0.6: precision 1, recall 0.50. At 0.5: 0.80 and 0.67. At 0.42: 0.86 and 1. At 0.35: 0.75 and 1.">
  <style>.cuts-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .cuts-bar { fill: var(--accent); } .cuts-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .cuts-pt { fill: var(--muted); } .cuts-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="8.0" y="16.0">threshold 0.6</text>
  <text class="fig-note" x="292.0" y="16.0" text-anchor="end">precision 1.00  recall 0.50</text>
  <rect class="fig-box" x="176.0" y="24.0" width="108.0" height="46.0"/>
  <path class="cuts-cut" d="M176.0 24 V70"/>
  <path class="fig-line" d="M20 47 H280"/>
  <path class="cuts-pt" d="M230.6 30.1 L236.6 40.9 H224.6 Z"/>
  <rect class="cuts-pt" x="108.6" y="53.0" width="10.0" height="10.0"/>
  <path class="cuts-hot" d="M142.2 30.1 L148.2 40.9 H136.2 Z"/>
  <path class="cuts-pt" d="M261.8 30.1 L267.8 40.9 H255.8 Z"/>
  <rect class="cuts-pt" x="165.8" y="53.0" width="10.0" height="10.0"/>
  <path class="cuts-pt" d="M191.6 30.1 L197.6 40.9 H185.6 Z"/>
  <rect class="cuts-pt" x="35.8" y="53.0" width="10.0" height="10.0"/>
  <path class="cuts-hot" d="M129.2 30.1 L135.2 40.9 H123.2 Z"/>
  <rect class="cuts-pt" x="69.6" y="53.0" width="10.0" height="10.0"/>
  <path class="cuts-hot" d="M160.4 30.1 L166.4 40.9 H154.4 Z"/>
  <text class="fig-text" x="8.0" y="93.0">threshold 0.5</text>
  <text class="fig-note" x="292.0" y="93.0" text-anchor="end">precision 0.80  recall 0.67</text>
  <rect class="fig-box" x="150.0" y="101.0" width="134.0" height="46.0"/>
  <path class="cuts-cut" d="M150.0 101 V147"/>
  <path class="fig-line" d="M20 124 H280"/>
  <path class="cuts-pt" d="M230.6 107.1 L236.6 117.9 H224.6 Z"/>
  <rect class="cuts-pt" x="108.6" y="130.0" width="10.0" height="10.0"/>
  <path class="cuts-hot" d="M142.2 107.1 L148.2 117.9 H136.2 Z"/>
  <path class="cuts-pt" d="M261.8 107.1 L267.8 117.9 H255.8 Z"/>
  <rect class="cuts-hot" x="165.8" y="130.0" width="10.0" height="10.0"/>
  <path class="cuts-pt" d="M191.6 107.1 L197.6 117.9 H185.6 Z"/>
  <rect class="cuts-pt" x="35.8" y="130.0" width="10.0" height="10.0"/>
  <path class="cuts-hot" d="M129.2 107.1 L135.2 117.9 H123.2 Z"/>
  <rect class="cuts-pt" x="69.6" y="130.0" width="10.0" height="10.0"/>
  <path class="cuts-pt" d="M160.4 107.1 L166.4 117.9 H154.4 Z"/>
  <text class="fig-text" x="8.0" y="170.0">threshold 0.42</text>
  <text class="fig-note" x="292.0" y="170.0" text-anchor="end">precision 0.86  recall 1.00</text>
  <rect class="fig-box" x="129.2" y="178.0" width="154.8" height="46.0"/>
  <path class="cuts-cut" d="M129.2 178 V224"/>
  <path class="fig-line" d="M20 201 H280"/>
  <path class="cuts-pt" d="M230.6 184.1 L236.6 194.9 H224.6 Z"/>
  <rect class="cuts-pt" x="108.6" y="207.0" width="10.0" height="10.0"/>
  <path class="cuts-pt" d="M142.2 184.1 L148.2 194.9 H136.2 Z"/>
  <path class="cuts-pt" d="M261.8 184.1 L267.8 194.9 H255.8 Z"/>
  <rect class="cuts-hot" x="165.8" y="207.0" width="10.0" height="10.0"/>
  <path class="cuts-pt" d="M191.6 184.1 L197.6 194.9 H185.6 Z"/>
  <rect class="cuts-pt" x="35.8" y="207.0" width="10.0" height="10.0"/>
  <path class="cuts-pt" d="M129.2 184.1 L135.2 194.9 H123.2 Z"/>
  <rect class="cuts-pt" x="69.6" y="207.0" width="10.0" height="10.0"/>
  <path class="cuts-pt" d="M160.4 184.1 L166.4 194.9 H154.4 Z"/>
  <text class="fig-text" x="8.0" y="247.0">threshold 0.35</text>
  <text class="fig-note" x="292.0" y="247.0" text-anchor="end">precision 0.75  recall 1.00</text>
  <rect class="fig-box" x="111.0" y="255.0" width="173.0" height="46.0"/>
  <path class="cuts-cut" d="M111.0 255 V301"/>
  <path class="fig-line" d="M20 278 H280"/>
  <path class="cuts-pt" d="M230.6 261.1 L236.6 271.9 H224.6 Z"/>
  <rect class="cuts-hot" x="108.6" y="284.0" width="10.0" height="10.0"/>
  <path class="cuts-pt" d="M142.2 261.1 L148.2 271.9 H136.2 Z"/>
  <path class="cuts-pt" d="M261.8 261.1 L267.8 271.9 H255.8 Z"/>
  <rect class="cuts-hot" x="165.8" y="284.0" width="10.0" height="10.0"/>
  <path class="cuts-pt" d="M191.6 261.1 L197.6 271.9 H185.6 Z"/>
  <rect class="cuts-pt" x="35.8" y="284.0" width="10.0" height="10.0"/>
  <path class="cuts-pt" d="M129.2 261.1 L135.2 271.9 H123.2 Z"/>
  <rect class="cuts-pt" x="69.6" y="284.0" width="10.0" height="10.0"/>
  <path class="cuts-pt" d="M160.4 261.1 L166.4 271.9 H154.4 Z"/>
  <text class="fig-note" x="20.0" y="324.0" text-anchor="middle">0</text>
  <text class="fig-note" x="150.0" y="324.0" text-anchor="middle">0.5</text>
  <text class="fig-note" x="280.0" y="324.0" text-anchor="middle">1</text>
</svg>
```

```html figure=cost
<svg viewBox="0 0 300 212" role="img" aria-label="Total cost of the mistakes at four thresholds, in thousand rupees. 0.5: misses 360, false alarms 20, total 380. 0.2: 144, 76, 220. 0.1: 90, 110, 200, the lowest. 0.02: 45, 255, 300.">
  <style>.cost-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .cost-bar { fill: var(--accent); } .cost-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .cost-pt { fill: var(--muted); } .cost-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="8.0" y="14.0">threshold</text>
  <text class="fig-note" x="292.0" y="14.0" text-anchor="end">thousand rupees</text>
  <text class="fig-text" x="8.0" y="41.0">0.5</text>
  <rect class="cost-bar" x="50.0" y="26.0" width="180.0" height="20.0" data-value="360" data-dim="w"/>
  <rect class="cost-soft" x="230.8" y="26.8" width="8.5" height="18.5"/>
  <text class="fig-text" x="292.0" y="41.0" text-anchor="end">380</text>
  <text class="fig-note" x="57.0" y="60.0">misses 360, false alarms 20</text>
  <text class="fig-text" x="8.0" y="87.0">0.2</text>
  <rect class="cost-bar" x="50.0" y="72.0" width="72.0" height="20.0" data-value="144" data-dim="w"/>
  <rect class="cost-soft" x="122.8" y="72.8" width="36.5" height="18.5"/>
  <text class="fig-text" x="292.0" y="87.0" text-anchor="end">220</text>
  <text class="fig-note" x="57.0" y="106.0">misses 144, false alarms 76</text>
  <text class="fig-text" x="8.0" y="133.0">0.1</text>
  <rect class="cost-bar" x="50.0" y="118.0" width="45.0" height="20.0" data-value="90" data-dim="w"/>
  <rect class="cost-soft" x="95.8" y="118.8" width="53.5" height="18.5"/>
  <text class="fig-text" x="292.0" y="133.0" text-anchor="end">200</text>
  <text class="fig-note" x="57.0" y="152.0">misses 90, false alarms 110</text>
  <text class="fig-text" x="158.0" y="133.0">lowest</text>
  <text class="fig-text" x="8.0" y="179.0">0.02</text>
  <rect class="cost-bar" x="50.0" y="164.0" width="22.5" height="20.0" data-value="45" data-dim="w"/>
  <rect class="cost-soft" x="73.2" y="164.8" width="126.0" height="18.5"/>
  <text class="fig-text" x="292.0" y="179.0" text-anchor="end">300</text>
  <text class="fig-note" x="57.0" y="198.0">misses 45, false alarms 255</text>
  <path class="fig-line" d="M50 22 V206"/>
</svg>
```

```html figure=winners
<svg viewBox="0 0 300 262" role="img" aria-label="Five models on five measures. Best accuracy: logistic, 0.972. Best precision: neighbours, 1.000. Best recall: balanced logistic, 0.792. Best F1: logistic, 0.653. Best AUC: forest, 0.918.">
  <style>.winners-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .winners-bar { fill: var(--accent); } .winners-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .winners-pt { fill: var(--muted); } .winners-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="8.0" y="14.0">accuracy</text>
  <text class="fig-text" x="292.0" y="14.0" text-anchor="end">logistic 0.972</text>
  <path class="fig-line" d="M20 32 H280"/>
  <rect class="winners-pt" x="242.6" y="26.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="267.6" y="26.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="266.8" y="26.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="269.6" y="26.0" width="2.0" height="12.0"/>
  <rect class="winners-bar" x="269.7" y="22.0" width="6.0" height="20.0"/>
  <text class="fig-text" x="8.0" y="62.0">precision</text>
  <text class="fig-text" x="292.0" y="62.0" text-anchor="end">neighbours 1.000</text>
  <path class="fig-line" d="M20 80 H280"/>
  <rect class="winners-pt" x="266.8" y="74.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="84.5" y="74.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="211.7" y="74.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="271.5" y="74.0" width="2.0" height="12.0"/>
  <rect class="winners-bar" x="277.0" y="70.0" width="6.0" height="20.0"/>
  <text class="fig-text" x="8.0" y="110.0">recall</text>
  <text class="fig-text" x="292.0" y="110.0" text-anchor="end">balanced logistic 0.792</text>
  <path class="fig-line" d="M20 128 H280"/>
  <rect class="winners-pt" x="149.8" y="122.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="98.6" y="122.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="55.7" y="122.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="111.6" y="122.0" width="2.0" height="12.0"/>
  <rect class="winners-bar" x="222.9" y="118.0" width="6.0" height="20.0"/>
  <text class="fig-text" x="8.0" y="158.0">F1</text>
  <text class="fig-text" x="292.0" y="158.0" text-anchor="end">logistic 0.653</text>
  <path class="fig-line" d="M20 176 H280"/>
  <rect class="winners-pt" x="118.1" y="170.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="129.5" y="170.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="83.2" y="170.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="153.4" y="170.0" width="2.0" height="12.0"/>
  <rect class="winners-bar" x="186.8" y="166.0" width="6.0" height="20.0"/>
  <text class="fig-text" x="8.0" y="206.0">AUC</text>
  <text class="fig-text" x="292.0" y="206.0" text-anchor="end">forest 0.918</text>
  <path class="fig-line" d="M20 224 H280"/>
  <rect class="winners-pt" x="242.6" y="218.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="246.0" y="218.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="234.8" y="218.0" width="2.0" height="12.0"/>
  <rect class="winners-pt" x="244.4" y="218.0" width="2.0" height="12.0"/>
  <rect class="winners-bar" x="255.7" y="214.0" width="6.0" height="20.0"/>
  <text class="fig-note" x="20.0" y="256.0" text-anchor="middle">0</text>
  <text class="fig-note" x="150.0" y="256.0" text-anchor="middle">0.5</text>
  <text class="fig-note" x="280.0" y="256.0" text-anchor="middle">1</text>
</svg>
```
