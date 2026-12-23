---
title: "Scoring a multi-class model: per-class metrics, averages and top-K"
date: 2026-11-29
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "How to read a K-by-K confusion matrix, extract precision, recall and F1 for each class, combine them with macro and weighted averages, and measure top-K accuracy."
---

With two classes there is one positive class, four counts (TP, FN, FP, TN) and four scores built from them: [accuracy, precision, recall and F1](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/). With $K$ classes there is no single positive class. Instead, each class takes a turn as the positive class while all the others together serve as the negative class. That gives $K$ precisions, $K$ recalls and $K$ F1 scores. An average joins each set into one number. One more score, top-K accuracy, is most useful when there are many classes.

All counts in this post are on [test rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/), rows the model was not trained on.

The road from the raw counts to a single number has four steps.

```figure
overview
Four steps: a K-by-K confusion matrix, fold per class into K two-class tables, per-class precision, recall and F1, then an average.
```

A [multi-class model with K classes](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/) outputs $K$ probabilities for every example. The confusion matrix counts all classes at once. We fold that matrix into $K$ small two-class tables, read precision, recall and F1 from each one, then take the macro or weighted average to get a single number. The running example through most of this post uses 3 classes and 150 test examples, 50 of each class. The numbers in this post's examples are made up.

## The K-by-K confusion matrix

A confusion matrix for $K$ classes has $K$ rows and $K$ columns. The entry in row $i$, column $j$ is the number of examples whose true class is $i$ and whose predicted class is $j$. Here the rows are the actual class and the columns the predicted class, the same layout as [the two-class post](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/). Some books and libraries swap them, so read the labels first.

```figure
matrix
The three-by-three confusion matrix with row and column sums, and the diagonal shaded.
```

$$
\begin{bmatrix}
45 & 3 & 2 \\
5 & 38 & 7 \\
2 & 4 & 44
\end{bmatrix}
$$

Row 1 says: of the 50 examples of class 1, 45 were called class 1, 3 were called class 2 and 2 were called class 3. Each row sums to its class size (50, 50, 50). Each column sums to how often the model gave that label (52, 45, 53). The diagonal holds the correct answers: 45, 38, 44. Every cell off the diagonal is one kind of mistake.

With 2 classes there are 2 kinds of mistake (FP and FN). With 3 classes there are 6, one for each ordered pair of different classes. In general there are $K(K-1)$. The largest mistake cell here is 7: seven examples of class 2 were called class 3.

Accuracy is the share of correct answers:

$$
\frac{45 + 38 + 44}{150}
= \frac{127}{150} = 0.847
$$

As a formula:

$$
\text{Accuracy} = \frac{1}{N}
\sum_{i=1}^{N}
\mathbf{1}\!\left[
\hat{k}^{(i)} = y^{(i)}
\right]
$$

$N$ is the number of examples. $y^{(i)}$ is the true class of example $i$. $\hat{k}^{(i)}$ is the predicted class, the one with the highest probability, picked by [argmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/). The **indicator** $\mathbf{1}[\cdot]$ is 1 when the statement in the brackets is true and 0 when it is false, so the sum counts correct answers, the diagonal.

The weakness is the same as with two classes: all mistakes are compressed into one number, with no sign of which class pays. Class 2 has only 38 of its 50 right, and 0.847 does not show it. A high accuracy does not promise that every class does well.

## One class against the rest

**One-vs-all** (also called **one-vs-rest**) means scoring one class at a time as if there were only two classes. That class is treated as positive and all others together as negative. We fold the $3 \times 3$ matrix into one $2 \times 2$ table per class.

For class $k$ the four counts are:

1. $TP_k$: the diagonal cell $(k, k)$. Class $k$ and called class $k$.
2. $FN_k$: the rest of row $k$. Class $k$ but called something else.
3. $FP_k$: the rest of column $k$. Some other class but called class $k$.
4. $TN_k$: everything else, $N - TP_k - FN_k - FP_k$. Not class $k$ and not called class $k$.

This may feel odd at first. An example of class 2 that the model called class 3 is a mistake, but it is a true negative for class 1: it is not class 1 and was not called class 1. All four counts add to $N$ for every class, because each example lands in exactly one cell.

```figure
fold
The confusion matrix folded three ways, once per class, each giving a two-by-two table.
```

The three two-class tables are:

- **Class 1:** TP 45, FN 5, FP 7, TN 93.
- **Class 2:** TP 38, FN 12, FP 7, TN 93.
- **Class 3:** TP 44, FN 6, FP 9, TN 91.

A useful check: the FPs of all classes add to $7 + 7 + 9 = 23$, and the FNs add to $5 + 12 + 6 = 23$. Both equal the $150 - 127 = 23$ mistakes, because each mistake is one class's FN and another class's FP.

## Precision, recall and F1 for each class

Before looking at the figure below, try this: in the matrix, find the TP of class 1 and its FP (the examples wrongly called class 1).

```figure
readings
Column 1 outlined for precision, row 1 outlined for recall, meeting at the 45.
```

The formulas are the same as the [two-class versions](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/) with a subscript $k$:

$$
\text{Precision}_k =
\frac{TP_k}{TP_k + FP_k}
$$

$$
\text{Recall}_k =
\frac{TP_k}{TP_k + FN_k}
$$

$$
F1_k =
\frac{2\,TP_k}
{2\,TP_k + FP_k + FN_k}
$$

**Per-class precision**: of the examples the model called class $k$, the share that really are class $k$. The bottom of the fraction is the column sum. **Per-class recall**: of the examples that truly are class $k$, the share the model found. The bottom is the row sum. F1 is the harmonic mean of the two, $2PR/(P+R)$; the count form above is the same thing, and it [stays near the smaller](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/#f1-one-number-for-two) of precision and recall.

Working out class 1: TP is 45. FP is the rest of column 1, $5 + 2 = 7$ (five of class 2, two of class 3). Precision is $45/52 = 0.865$. FN is the rest of row 1, $3 + 2 = 5$. Recall is $45/50 = 0.90$. F1:

$$
\begin{aligned}
F1_1 &= \frac{90}{90 + 7 + 5} \\
&= \frac{90}{102} = 0.882
\end{aligned}
$$

An easy slip: taking the rest of row 1 as FP instead of FN. That gives the recall and calls it precision. Check by asking what the bottom counts. For precision, it counts every time the model said "class 1", which is column 1.

A memory aid: **p**recision, **p**redicted, column. **R**ecall, **r**eal, row. (This holds when actual classes are in the rows; a swapped layout swaps them.)

The same steps for classes 1, 2 and 3, one column each, with P for precision and R for recall:

| | 1 | 2 | 3 |
| --- | --- | --- | --- |
| TP | 45 | 38 | 44 |
| FP | 7 | 7 | 9 |
| FN | 5 | 12 | 6 |
| P | 0.865 | 0.844 | 0.830 |
| R | 0.900 | 0.760 | 0.880 |
| F1 | 0.882 | 0.800 | 0.854 |

Now we see what accuracy hid. Class 2 has the lowest recall: 12 of its 50 examples were missed, and 7 of those were called class 3. Class 3 has the lowest precision: 9 of the 53 examples called class 3 belong elsewhere, and 7 of those are really class 2. Both weak numbers come mostly from the same cell in the matrix.

## What a confusion between two classes means

Looking at the pair of cells $(i, j)$ and $(j, i)$ together tells you something about how the model handles those two classes. In the running example, classes 2 and 3 account for $7 + 4 = 11$ of the 23 mistakes.

When both cells are large, the model cannot separate the two classes well. Usual reasons: the classes look alike in the features the model sees, the features do not capture what tells them apart, or the labels between them are unclear or wrong. When only one of the two is large, the model leans one way. A common reason is that the favoured class is far more common in training.

A second example makes this concrete. Suppose 450 film reviews (made-up numbers) are classified into four classes in this order: 1 poor, 2 fair, 3 good, 4 excellent. Rows are actual, columns predicted:

$$
\begin{bmatrix}
60 & 8 & 2 & 0 \\
10 & 90 & 30 & 5 \\
2 & 25 & 110 & 13 \\
0 & 3 & 12 & 80
\end{bmatrix}
$$

Row sums are 70, 135, 150, 95. The diagonal is $60 + 90 + 110 + 80 = 340$, so accuracy is $340/450 = 0.756$.

For class 2 (fair): TP is 90. FP is the rest of column 2, $8 + 25 + 3 = 36$. FN is the rest of row 2, $10 + 30 + 5 = 45$. Precision is $90/126 = 0.714$. Recall is $90/135 = 0.667$.

The pair fair and good accounts for $30 + 25 = 55$ of the 110 mistakes, exactly half. The class sizes differ, so compare shares of the row rather than raw counts: $30/135 = 0.22$ of fair reviews were called good, while $25/150 = 0.17$ of good reviews were called fair. The reading is straightforward: neighbouring ratings use similar words. And poor called excellent, or excellent called poor? Both are 0. Most mistakes are one step off.

How serious this is depends on what the classes are used for. For an average star rating, being one step off changes little. But suppose a shop contacts every buyer whose review the model puts below "good". Then the 30 unhappy buyers whose "fair" reviews were called good are never contacted.

What may help: features or examples that tell the two confused classes apart, more labelled examples of those two, checking their labels for errors, or merging the two classes if the use case allows it.

## The macro average

Three precisions are hard to compare with another model's three. We need one number. The **macro average** is a plain mean of the per-class scores. Every class counts the same, whatever its size.

$$
\begin{aligned}
&\text{Precision}_{\text{macro}} \\
&\quad = \frac{1}{K} \sum_{k=1}^{K} \text{Precision}_k
\end{aligned}
$$

Recall and F1 work the same way. For the running example: macro precision 0.847, macro recall 0.847, macro F1 0.846.

In scikit-learn, the usual Python library for these scores, this is `average="macro"`. Its macro F1 is the mean of the per-class F1 values, not the F1 of macro precision and macro recall.

You might notice that macro recall equals accuracy here. That is not a coincidence: it happens whenever the classes have equal sizes. Each class has $n$ examples, so $\text{Recall}_k = TP_k / n$, and the mean of the recalls is the sum of the $TP_k$ divided by $Kn$, which is correct answers over all examples. Macro precision agrees to three decimal places only by chance: the column sums are 52, 45 and 53 (not all 50), and the unrounded macro precision is 0.846673 against accuracy 0.846667.

## A model that cannot tell the classes apart

What happens when every class gets probability $1/3$ for every example? This occurs when all logits (the class scores before [softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/)) are equal, for instance when all weights and biases are zero.

There is no largest probability. NumPy's `argmax` returns the first of equal values, so every example is called class 1.

```figure
tie
The confusion matrix when every example is called class 1.
```

Class 1 has recall $50/50 = 1$, perfect and meaningless. Its precision is $50/150 = 0.333$, which reveals the problem. Classes 2 and 3 have recall 0. Their precision is $0/0$, undefined: the model never called them. Scikit-learn by default uses 0 for undefined precision and prints a warning.

With 0 for those: macro precision is $(0.333 + 0 + 0)/3 = 0.111$. Macro recall is 0.333. Accuracy is 0.333, what guessing gives with three equal classes.

The loss per example confirms the picture. The true class has probability $1/3$, so the loss is $-\log(1/3) = \log 3 = 1.099$ (natural log), exactly [the loss of a blind guess](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/#a-landmark-the-loss-of-a-blind-guess).

Scores only count what the model did. When scores look this bad, and the counting is right, the fix is in the model and its training: weights, learning rate, epochs. Not in the formulas.

## The weighted average and class imbalance

The **weighted average** multiplies each class's score by that class's share of the examples, then adds the results:

$$
\begin{aligned}
&\text{Precision}_{\text{weighted}} \\
&\quad = \sum_{k=1}^{K} w_k \, \text{Precision}_k
\end{aligned}
$$

$$
w_k = \frac{N_k}{N}
$$

$N_k$ is the number of examples of class $k$ (its row sum). The weights add to 1. When all classes are the same size, $w_k = 1/K$ and the weighted average equals the macro average. In the running example both give 0.847.

They can differ under [class imbalance](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/), where some classes are far more common than others. Consider 80 test photos: 10 cats, 40 dogs, 30 tigers. The weights are $10/80 = 0.125$, $40/80 = 0.5$ and $30/80 = 0.375$. The confusion matrix, rows actual, columns predicted, in the order cat, dog, tiger:

$$
\begin{bmatrix}
6 & 3 & 1 \\
2 & 36 & 2 \\
2 & 4 & 24
\end{bmatrix}
$$

Column sums are 10, 43, 27. Precisions: cat $6/10 = 0.600$, dog $36/43 = 0.837$, tiger $24/27 = 0.889$. Accuracy is $(6 + 36 + 24)/80 = 0.825$.

Before looking at the figure, consider: which average will be higher, macro or weighted, and why?

```figure
averages
Macro and weighted averages as balance points on a precision axis, with bars sized by class weight.
```

$$
\begin{aligned}
\text{macro} &= \tfrac{1}{3}(0.600 \\
&\quad + 0.837 + 0.889) \\
&= 0.775
\end{aligned}
$$

$$
\begin{aligned}
\text{weighted} &= 0.125 \times 0.600 \\
&\quad + 0.5 \times 0.837 \\
&\quad + 0.375 \times 0.889 \\
&= 0.075 + 0.419 \\
&\quad + 0.333 \\
&= 0.827
\end{aligned}
$$

Cats are the rarest class and the worst. Macro gives them a third of the say, pulling the average down to 0.775. Weighted gives them only an eighth, so the average sits at 0.827, and the weak class is nearly invisible.

Which to use depends on what matters:

- **Macro:** every class matters equally whatever its size. The rare class is often the important one (fraud among payments, a disease among scans).
- **Weighted:** classes should count as often as they turn up, and the test set has the same mix as real use.

Keep the per-class table beside either one. An average hides detail.

One identity is worth knowing. Weighted recall always equals accuracy:

$$
w_k \cdot \text{Recall}_k
= \frac{N_k}{N} \cdot \frac{TP_k}{N_k}
= \frac{TP_k}{N}
$$

Summing over the classes gives the diagonal over all examples. For the animals: 0.825. So weighted recall adds nothing that accuracy did not already say. Weighted precision (0.827 here) is a different number.

## Choosing between two models

The model with the higher accuracy is not always the one to use. The steps are: decide which mistake costs more, pick the score that watches it, count both kinds of mistake for each model, choose, and name the drawback.

Consider 1,000 chest scans, with made-up numbers: 800 healthy, 150 pneumonia, 50 tuberculosis (TB). Two models are tested on the same scans. Rows are actual, columns predicted, in the order healthy, pneumonia, TB:

$$
A = \begin{bmatrix}
780 & 15 & 5 \\
28 & 120 & 2 \\
22 & 8 & 20
\end{bmatrix}
$$

$$
B = \begin{bmatrix}
690 & 60 & 50 \\
12 & 130 & 8 \\
4 & 6 & 40
\end{bmatrix}
$$

| | Model A | Model B |
| --- | --- | --- |
| accuracy | 0.920 | 0.860 |
| TB recall | 0.40 | 0.80 |
| TB precision | 0.741 | 0.408 |
| macro recall | 0.725 | 0.843 |

For TB, recall is $20/50$ for A and $40/50$ for B, and precision is $20/27$ for A and $40/98$ for B.

Calling every scan healthy would give accuracy 0.80 but TB recall 0. Accuracy mostly measures the 800 healthy scans.

Model A misses 30 of the 50 TB cases. Model B misses 10. A missed TB case means an untreated patient who can infect others. A false alarm means a further test. So B is the better choice, even though its accuracy is lower by 0.06.

The drawback of B: 58 false TB alarms (50 healthy, 8 pneumonia) against 7 for A. That means more follow-up tests and more worried patients. Each TB alarm should be confirmed by a doctor or a second test, not acted on alone.

The **false positive rate** of a class is $FP/(FP + TN)$: of the examples that are not the class, the share wrongly called it. For TB, 950 scans are not TB. Model A: $7/950$, about 0.7%. Model B: $58/950$, about 6.1%. This has a different bottom from precision: precision divides by the number of alarms. A low false positive rate and a low precision can go together when the class is rare: B's 6.1% of 950 is 58 false alarms, more than its 40 true ones.

Putting invented costs on it: missed TB costs 100 units, a false alarm costs 5 units.

- A: $30 \times 100 + 7 \times 5 = 3035$.
- B: $10 \times 100 + 58 \times 5 = 1290$.

B costs less. B has 20 fewer misses and 51 more false alarms, so B stays cheaper as long as one miss costs more than $51/20 = 2.55$ false alarms. If every alarm is checked (true ones too), the 5 is paid on all 27 or all 98: 3135 against 1490. Same choice. Be clear about which count the cost applies to.

When a [false alarm is the costlier mistake](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/#which-mistake-costs-more) (accusations, spam filtering), the same steps lead to precision instead of recall. And one model at [two thresholds](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/#why-precision-and-recall-pull-against-each-other) is also a choice between two models: a lower threshold pushes FP up and FN down, raising recall; a higher threshold does the reverse. (A count can also stay the same.)

A shortcut for two classes: if only accuracy, recall and class sizes are given, the counts can still be found. Suppose 4,000 payments, 200 fraud, accuracy 0.95, fraud recall 0.70. Mistakes: $0.05 \times 4000 = 200$. Missed fraud: $0.30 \times 200 = 60$. The rest are false alarms: $200 - 60 = 140$. This works for two classes only. With more classes, some mistakes are between the other classes.

Other things that can decide: if a decision must be explained to a customer, doctor or regulator, a simpler model that can show its reasons may be worth a small loss in score. Time and memory on the device the model runs on also matter.

## Top-K accuracy

Recall that a [multi-class model](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/) outputs $K$ probabilities through [softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/). **Top-K accuracy** counts an example as correct when the true class is among the $K$ classes with the highest probabilities. Here $K$ is a small number chosen for the score (2 or 5, for example), not the number of classes.

$$
\frac{1}{N} \sum_{i=1}^{N}
\mathbf{1}\!\left[
y^{(i)} \in
T_K\!\big(\hat{y}^{(i)}\big)
\right]
$$

$\hat{y}^{(i)}$ is the vector of softmax probabilities for example $i$. $T_K(\hat{y}^{(i)})$ is the set of the $K$ classes with the largest probabilities. The symbol $\in$ means "is one of." Top-1 accuracy is ordinary accuracy. When $K$ equals the number of classes, top-K accuracy is always 1. Top-K accuracy never falls as $K$ grows.

Take [the worked new input](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/) with probabilities 0.187, 0.687 and 0.126 for classes 1, 2 and 3. Suppose the true class is 1.

```figure
topk
The three probabilities ranked, with top-1, top-2 and top-3 regions filled in.
```

Top-1 picks only class 2 (the highest probability): a miss, because the true class is 1. Top-2 picks classes 2 and 1: a hit, the true class is in the set. Top-3 picks all three: also a hit. Over a test set, top-2 accuracy is the share of examples whose true class is one of their two highest probabilities.

The probabilities also show how sure the model is. Consider a second example with logits 0.50, 0.58 and 0.52. The exponentials are about 1.649, 1.786 and 1.682, summing to 5.117, giving probabilities 0.322, 0.349 and 0.329.

```figure
close
A clear prediction and a close prediction side by side.
```

The top-1 answer is class 2 for both examples. But the first leans clearly toward class 2, while the second leads by about 0.02, nearly a three-way tie. That is worth knowing before acting on the prediction. Report the probabilities alongside the class.

Top-K accuracy matters most with many classes. In the ImageNet challenge, photos were classified into 1,000 classes, many of them alike (more than a hundred breeds of dog), and many photos contained more than one object. Having the right class ranked second and having it ranked 500th are both wrong under top-1, but top-5 tells them apart. Top-5 was the challenge's usual headline score.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $K$ | "capital K": number of classes; in "top-K", the number of guesses allowed |
| $N$, $N_k$ | "capital N", "N k": all examples, examples of class $k$ |
| $y^{(i)}$ | "y i": true class of example $i$ |
| $\hat{y}^{(i)}$ | "y hat i": its $K$ probabilities |
| $\hat{k}^{(i)}$ | "k hat i": its predicted class |
| $\mathbf{1}[\cdot]$ | "indicator": 1 if true, 0 if false |
| $TP_k$, $FP_k$, $FN_k$, $TN_k$ | "T P k" and so on: the four counts with class $k$ as positive |
| $w_k$ | "w k": share of the examples in class $k$ |
| $T_K$ | "T K": set of the $K$ most probable classes |
| $\in$ | "is in": is one of |

## What to remember

- $K \times K$ matrix: row $i$, column $j$ = class $i$ called class $j$. Diagonal = correct. Accuracy = diagonal over all.
- One-vs-all for class $k$: TP is the diagonal cell, FN the rest of the row, FP the rest of the column, TN everything else (when actual classes are in the rows).
- Precision reads down a column, recall along a row.
- Two large cells $(i, j)$ and $(j, i)$: the model cannot tell classes $i$ and $j$ apart well.
- Macro: plain mean, classes count the same. Weighted: by $N_k/N$. Weighted recall always equals accuracy.
- Choosing a model: which mistake costs more, then count it. Name the drawback.
- Same probability for every class: scores of a guess, loss $\log K$.
- Top-K accuracy: a hit when the true class is among the $K$ most probable. Suits many classes.

Next: [the three models of the module side by side, and in code](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/).

## Test yourself

1. Three classes, 40 examples. Rows actual, columns predicted: A (8, 1, 1), B (2, 15, 3), C (0, 2, 8). Fold around class B: give TP, FN, FP and TN. Then find precision and recall for all three classes, accuracy, macro precision and weighted precision.
2. Four examples with their probability vectors and true classes: (0.6, 0.3, 0.1), true class 1; (0.2, 0.5, 0.3), true class 3; (0.1, 0.2, 0.7), true class 1; (0.45, 0.40, 0.15), true class 2. What are the top-1, top-2 and top-3 accuracies?
3. Macro or weighted, and why? (a) Medical scans classified as healthy, common disease, or rare disease; missing the rare disease is the worst outcome. (b) Support tickets tagged by topic, judged by how many tickets per day are tagged correctly.
4. On one test set, macro recall is 0.90 and weighted recall is 0.80. What is the accuracy? Do the large classes or the small classes have the better recall on the whole?
5. The [ten data points from the two-class post](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/) as a two-class confusion matrix: actual 1: 4 called 1, 1 called 0. Actual 0: 2 called 1, 3 called 0. Find precision and recall for each class and the macro precision.
6. Ten classes, every class has probability 0.1 for every example, and the test set has 100 examples of each class. What is the predicted class (NumPy argmax)? Give accuracy, recall and precision of class 1, macro precision (treating 0/0 as 0), and the loss per example.
7. 5,000 payments, 250 fraud. Model P: accuracy 0.96, fraud recall 0.60. Model Q: accuracy 0.95, fraud recall 0.80. Missed fraud costs 200, a false alarm costs 20. Find the number of mistakes of each kind for each model, the total cost, the better choice, and one drawback of that choice.

> **Answers.**
>
> 1. Class B: TP 15, FN $2 + 3 = 5$, FP $1 + 2 = 3$, TN $40 - 15 - 5 - 3 = 17$. Precision: A $8/10 = 0.800$, B $15/18 = 0.833$, C $8/12 = 0.667$. Recall: A $8/10 = 0.800$, B $15/20 = 0.750$, C $8/10 = 0.800$. Accuracy $31/40 = 0.775$. Macro precision is the mean of 0.800, 0.833 and 0.667, which is 0.767. Weights: $10/40 = 0.25$, $20/40 = 0.5$, $10/40 = 0.25$. Weighted precision $0.200 + 0.417 + 0.167 = 0.783$ (from unrounded values).
> 2. Rankings by probability: (1, 2, 3), (2, 3, 1), (3, 2, 1), (1, 2, 3). Top-1 hits: only the first example, $1/4 = 0.25$. Top-2 hits: first, second and fourth, $3/4 = 0.75$. Top-3 hits: all four, $4/4 = 1.0$ ($K$ equals the number of classes).
> 3. (a) Macro: the rare disease has few scans and barely counts in a weighted average, but macro gives it a third of the say. (b) Weighted: topics should count as often as they arrive, so a topic that generates many tickets counts more.
> 4. Accuracy is 0.80. Weighted recall always equals accuracy. Macro gives small classes more say and is higher (0.90), so on the whole the small classes have the better recall.
> 5. Class 1: precision $4/6 = 0.667$, recall $4/5 = 0.8$. Class 0: TP 3, FP 1 (one of class 1 called 0), FN 2. Precision $3/4 = 0.75$, recall $3/5 = 0.6$. Macro precision $(0.667 + 0.75)/2 = 0.708$. Two-class scoring is one-vs-all with $K = 2$; that post reported only the positive class.
> 6. Argmax returns the first of equal values, so every example is called class 1. Accuracy $100/1000 = 0.1$. Class 1: recall $100/100 = 1$, precision $100/1000 = 0.1$. All other classes: precision 0/0, treated as 0. Macro precision $0.1/10 = 0.01$. Loss per example: $\log 10 = 2.303$.
> 7. Model P: mistakes $0.04 \times 5000 = 200$. Missed fraud $0.40 \times 250 = 100$. False alarms $200 - 100 = 100$. Cost $100 \times 200 + 100 \times 20 = 22{,}000$. Model Q: mistakes $0.05 \times 5000 = 250$. Missed fraud $0.20 \times 250 = 50$. False alarms $250 - 50 = 200$. Cost $50 \times 200 + 200 \times 20 = 14{,}000$. Q costs less, even though its accuracy is lower. Drawback: twice the false alarms (100 more honest customers stopped).

## Figures

```html figure=overview
<svg viewBox="0 0 300 184" role="img" aria-label="Four boxes from top to bottom joined by arrows: a K by K confusion matrix that counts all classes; fold per class, giving K two-class tables; per-class scores, precision, recall and F1 for each class; and, highlighted, an average, macro or weighted, giving one number.">
  <defs><marker id="overview-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="overview-b0" x="8.5" y="8.5" width="140" height="28" rx="6"/>
  <text class="fig-text" x="78.5" y="26.5" text-anchor="middle">K by K matrix</text>
  <text class="fig-note" x="160" y="26.5">counts all classes</text>
  <path class="fig-line" d="M78.5 36.5 V54.5" marker-end="url(#overview-arrow)" data-to="overview-b1"/>
  <rect class="fig-box" id="overview-b1" x="8.5" y="54.5" width="140" height="28" rx="6"/>
  <text class="fig-text" x="78.5" y="72.5" text-anchor="middle">fold per class</text>
  <text class="fig-note" x="160" y="72.5">K two-class tables</text>
  <path class="fig-line" d="M78.5 82.5 V100.5" marker-end="url(#overview-arrow)" data-to="overview-b2"/>
  <rect class="fig-box" id="overview-b2" x="8.5" y="100.5" width="140" height="28" rx="6"/>
  <text class="fig-text" x="78.5" y="118.5" text-anchor="middle">per-class scores</text>
  <text class="fig-note" x="160" y="118.5">P, R and F1 each</text>
  <path class="fig-line" d="M78.5 128.5 V146.5" marker-end="url(#overview-arrow)" data-to="overview-b3"/>
  <rect class="fig-box fig-focus" id="overview-b3" x="8.5" y="146.5" width="140" height="28" rx="6"/>
  <text class="fig-text" x="78.5" y="164.5" text-anchor="middle">average</text>
  <text class="fig-note" x="160" y="164.5">macro or weighted</text>
</svg>
```

```html figure=matrix
<svg viewBox="0 0 300 200" role="img" aria-label="A three by three confusion matrix. Rows are the actual class, columns the predicted class. Row 1: 45, 3, 2. Row 2: 5, 38, 7. Row 3: 2, 4, 44. Each row sums to 50. The columns sum to 52, 45 and 53, and all cells to 150. The diagonal, 45, 38 and 44, is shaded: 127 correct answers.">
  <style>.matrix-ok { fill: var(--accent); fill-opacity: 0.18; }</style>
  <text class="fig-note" x="154" y="14" text-anchor="middle">predicted class</text>
  <text class="fig-note" x="8" y="34">actual</text>
  <text class="fig-note" x="102" y="34" text-anchor="middle">1</text>
  <text class="fig-note" x="154" y="34" text-anchor="middle">2</text>
  <text class="fig-note" x="206" y="34" text-anchor="middle">3</text>
  <text class="fig-note" x="258" y="34" text-anchor="middle">sum</text>
  <rect class="matrix-ok" x="76" y="42" width="52" height="32"/>
  <rect class="matrix-ok" x="128" y="74" width="52" height="32"/>
  <rect class="matrix-ok" x="180" y="106" width="52" height="32"/>
  <rect class="fig-line" x="76.5" y="42.5" width="156" height="96"/>
  <path class="fig-line" d="M128.5 42 V138 M180.5 42 V138 M76 74.5 H232 M76 106.5 H232"/>
  <text class="fig-note" x="8" y="62">class 1</text>
  <text class="fig-text" x="102" y="62" text-anchor="middle">45</text>
  <text class="fig-note" x="154" y="62" text-anchor="middle">3</text>
  <text class="fig-note" x="206" y="62" text-anchor="middle">2</text>
  <text class="fig-note" x="258" y="62" text-anchor="middle">50</text>
  <text class="fig-note" x="8" y="94">class 2</text>
  <text class="fig-note" x="102" y="94" text-anchor="middle">5</text>
  <text class="fig-text" x="154" y="94" text-anchor="middle">38</text>
  <text class="fig-note" x="206" y="94" text-anchor="middle">7</text>
  <text class="fig-note" x="258" y="94" text-anchor="middle">50</text>
  <text class="fig-note" x="8" y="126">class 3</text>
  <text class="fig-note" x="102" y="126" text-anchor="middle">2</text>
  <text class="fig-note" x="154" y="126" text-anchor="middle">4</text>
  <text class="fig-text" x="206" y="126" text-anchor="middle">44</text>
  <text class="fig-note" x="258" y="126" text-anchor="middle">50</text>
  <text class="fig-note" x="8" y="158">sum</text>
  <text class="fig-note" x="102" y="158" text-anchor="middle">52</text>
  <text class="fig-note" x="154" y="158" text-anchor="middle">45</text>
  <text class="fig-note" x="206" y="158" text-anchor="middle">53</text>
  <text class="fig-note" x="258" y="158" text-anchor="middle">150</text>
  <text class="fig-text" x="8" y="192">shaded: correct, 127 of 150</text>
</svg>
```

```html figure=fold
<svg viewBox="0 0 300 292" role="img" aria-label="The three by three matrix drawn three times, once for each class, each folded into a two by two table of that class against the rest. Class 1: TP 45, FN 5, FP 7, TN 93. Class 2: TP 38, FN 12, FP 7, TN 93. Class 3: TP 44, FN 6, FP 9, TN 91. In each small matrix the class's row and column are tinted and the cell where they cross, its true positives, is darker.">
  <style>.fold-band { fill: var(--accent); fill-opacity: 0.12; } .fold-tp { fill: var(--accent); fill-opacity: 0.35; }</style>
  <defs><marker id="fold-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="14">class 1</text>
  <rect class="fold-tp" x="16" y="24" width="24" height="20"/>
  <rect class="fold-band" x="40" y="24" width="24" height="20"/>
  <rect class="fold-band" x="64" y="24" width="24" height="20"/>
  <rect class="fold-band" x="16" y="44" width="24" height="20"/>
  <rect class="fold-band" x="16" y="64" width="24" height="20"/>
  <rect class="fig-line" x="16.5" y="24.5" width="72" height="60"/>
  <path class="fig-line" d="M40.5 24 V84 M64.5 24 V84 M16 44.5 H88 M16 64.5 H88"/>
  <text class="fig-text" x="28" y="38" text-anchor="middle">45</text>
  <text class="fig-text" x="52" y="38" text-anchor="middle">3</text>
  <text class="fig-text" x="76" y="38" text-anchor="middle">2</text>
  <text class="fig-text" x="28" y="58" text-anchor="middle">5</text>
  <text class="fig-note" x="52" y="58" text-anchor="middle">38</text>
  <text class="fig-note" x="76" y="58" text-anchor="middle">7</text>
  <text class="fig-text" x="28" y="78" text-anchor="middle">2</text>
  <text class="fig-note" x="52" y="78" text-anchor="middle">4</text>
  <text class="fig-note" x="76" y="78" text-anchor="middle">44</text>
  <path class="fig-line" d="M96 54.5 H160" marker-end="url(#fold-arrow)"/>
  <rect class="fold-tp" x="166" y="30" width="60" height="26"/>
  <rect class="fold-band" x="226" y="30" width="60" height="26"/>
  <rect class="fold-band" x="166" y="56" width="60" height="26"/>
  <rect class="fig-line" x="166.5" y="30.5" width="120" height="52"/>
  <path class="fig-line" d="M226.5 30 V82 M166 56.5 H286"/>
  <text class="fig-text" x="196" y="47" text-anchor="middle">TP 45</text>
  <text class="fig-text" x="256" y="47" text-anchor="middle">FN 5</text>
  <text class="fig-text" x="196" y="73" text-anchor="middle">FP 7</text>
  <text class="fig-note" x="256" y="73" text-anchor="middle">TN 93</text>
  <text class="fig-text" x="8" y="114">class 2</text>
  <rect class="fold-band" x="40" y="124" width="24" height="20"/>
  <rect class="fold-band" x="16" y="144" width="24" height="20"/>
  <rect class="fold-tp" x="40" y="144" width="24" height="20"/>
  <rect class="fold-band" x="64" y="144" width="24" height="20"/>
  <rect class="fold-band" x="40" y="164" width="24" height="20"/>
  <rect class="fig-line" x="16.5" y="124.5" width="72" height="60"/>
  <path class="fig-line" d="M40.5 124 V184 M64.5 124 V184 M16 144.5 H88 M16 164.5 H88"/>
  <text class="fig-note" x="28" y="138" text-anchor="middle">45</text>
  <text class="fig-text" x="52" y="138" text-anchor="middle">3</text>
  <text class="fig-note" x="76" y="138" text-anchor="middle">2</text>
  <text class="fig-text" x="28" y="158" text-anchor="middle">5</text>
  <text class="fig-text" x="52" y="158" text-anchor="middle">38</text>
  <text class="fig-text" x="76" y="158" text-anchor="middle">7</text>
  <text class="fig-note" x="28" y="178" text-anchor="middle">2</text>
  <text class="fig-text" x="52" y="178" text-anchor="middle">4</text>
  <text class="fig-note" x="76" y="178" text-anchor="middle">44</text>
  <path class="fig-line" d="M96 154.5 H160" marker-end="url(#fold-arrow)"/>
  <rect class="fold-tp" x="166" y="130" width="60" height="26"/>
  <rect class="fold-band" x="226" y="130" width="60" height="26"/>
  <rect class="fold-band" x="166" y="156" width="60" height="26"/>
  <rect class="fig-line" x="166.5" y="130.5" width="120" height="52"/>
  <path class="fig-line" d="M226.5 130 V182 M166 156.5 H286"/>
  <text class="fig-text" x="196" y="147" text-anchor="middle">TP 38</text>
  <text class="fig-text" x="256" y="147" text-anchor="middle">FN 12</text>
  <text class="fig-text" x="196" y="173" text-anchor="middle">FP 7</text>
  <text class="fig-note" x="256" y="173" text-anchor="middle">TN 93</text>
  <text class="fig-text" x="8" y="214">class 3</text>
  <rect class="fold-band" x="64" y="224" width="24" height="20"/>
  <rect class="fold-band" x="64" y="244" width="24" height="20"/>
  <rect class="fold-band" x="16" y="264" width="24" height="20"/>
  <rect class="fold-band" x="40" y="264" width="24" height="20"/>
  <rect class="fold-tp" x="64" y="264" width="24" height="20"/>
  <rect class="fig-line" x="16.5" y="224.5" width="72" height="60"/>
  <path class="fig-line" d="M40.5 224 V284 M64.5 224 V284 M16 244.5 H88 M16 264.5 H88"/>
  <text class="fig-note" x="28" y="238" text-anchor="middle">45</text>
  <text class="fig-note" x="52" y="238" text-anchor="middle">3</text>
  <text class="fig-text" x="76" y="238" text-anchor="middle">2</text>
  <text class="fig-note" x="28" y="258" text-anchor="middle">5</text>
  <text class="fig-note" x="52" y="258" text-anchor="middle">38</text>
  <text class="fig-text" x="76" y="258" text-anchor="middle">7</text>
  <text class="fig-text" x="28" y="278" text-anchor="middle">2</text>
  <text class="fig-text" x="52" y="278" text-anchor="middle">4</text>
  <text class="fig-text" x="76" y="278" text-anchor="middle">44</text>
  <path class="fig-line" d="M96 254.5 H160" marker-end="url(#fold-arrow)"/>
  <rect class="fold-tp" x="166" y="230" width="60" height="26"/>
  <rect class="fold-band" x="226" y="230" width="60" height="26"/>
  <rect class="fold-band" x="166" y="256" width="60" height="26"/>
  <rect class="fig-line" x="166.5" y="230.5" width="120" height="52"/>
  <path class="fig-line" d="M226.5 230 V282 M166 256.5 H286"/>
  <text class="fig-text" x="196" y="247" text-anchor="middle">TP 44</text>
  <text class="fig-text" x="256" y="247" text-anchor="middle">FN 6</text>
  <text class="fig-text" x="196" y="273" text-anchor="middle">FP 9</text>
  <text class="fig-note" x="256" y="273" text-anchor="middle">TN 91</text>
</svg>
```

```html figure=readings
<svg viewBox="0 0 300 184" role="img" aria-label="The three by three confusion matrix with column 1 and row 1 outlined. Down column 1: 45, 5 and 2, so precision for class 1 is 45 over 52, 0.865. Along row 1: 45, 3 and 2, so recall for class 1 is 45 over 50, 0.90. The cell 45, where they cross, is shaded.">
  <style>.readings-tp { fill: var(--accent); fill-opacity: 0.35; } .readings-band { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="116" y="14" text-anchor="middle">predicted</text>
  <text class="fig-note" x="76" y="32" text-anchor="middle">1</text>
  <text class="fig-note" x="116" y="32" text-anchor="middle">2</text>
  <text class="fig-note" x="156" y="32" text-anchor="middle">3</text>
  <text class="fig-note" x="8" y="32">actual</text>
  <rect class="readings-tp" x="56" y="40" width="40" height="28"/>
  <rect class="fig-line" x="56.5" y="40.5" width="120" height="84"/>
  <path class="fig-line" d="M96.5 40 V124 M136.5 40 V124 M56 68.5 H176 M56 96.5 H176"/>
  <text class="fig-note" x="44" y="58" text-anchor="end">1</text>
  <text class="fig-text" x="76" y="58" text-anchor="middle">45</text>
  <text class="fig-text" x="116" y="58" text-anchor="middle">3</text>
  <text class="fig-text" x="156" y="58" text-anchor="middle">2</text>
  <text class="fig-note" x="44" y="86" text-anchor="end">2</text>
  <text class="fig-text" x="76" y="86" text-anchor="middle">5</text>
  <text class="fig-note" x="116" y="86" text-anchor="middle">38</text>
  <text class="fig-note" x="156" y="86" text-anchor="middle">7</text>
  <text class="fig-note" x="44" y="114" text-anchor="end">3</text>
  <text class="fig-text" x="76" y="114" text-anchor="middle">2</text>
  <text class="fig-note" x="116" y="114" text-anchor="middle">4</text>
  <text class="fig-note" x="156" y="114" text-anchor="middle">44</text>
  <rect class="readings-band" x="53.5" y="37.5" width="45" height="89" rx="3"/>
  <rect class="readings-band" x="53.5" y="37.5" width="125" height="33" rx="3"/>
  <text class="fig-text" x="188" y="52">recall</text>
  <text class="fig-text" x="188" y="66">45 / 50 = 0.90</text>
  <text class="fig-note" x="188" y="80">along row 1</text>
  <text class="fig-text" x="56" y="148">precision</text>
  <text class="fig-text" x="56" y="162">45 / 52 = 0.865</text>
  <text class="fig-note" x="56" y="176">down column 1</text>
</svg>
```

```html figure=tie
<svg viewBox="0 0 300 168" role="img" aria-label="The confusion matrix of a model that gives every class 1/3. Column 1 holds 50, 50 and 50; columns 2 and 3 are all 0. Recall is 1 for class 1 and 0 for classes 2 and 3. Precision is 50 over 150, 0.333, for class 1, and 0 over 0, undefined, for classes 2 and 3.">
  <style>.tie-col { fill: var(--accent); fill-opacity: 0.18; }</style>
  <text class="fig-note" x="142" y="14" text-anchor="middle">predicted</text>
  <text class="fig-note" x="98" y="32" text-anchor="middle">1</text>
  <text class="fig-note" x="142" y="32" text-anchor="middle">2</text>
  <text class="fig-note" x="186" y="32" text-anchor="middle">3</text>
  <text class="fig-note" x="8" y="32">actual</text>
  <text class="fig-note" x="246" y="32" text-anchor="middle">recall</text>
  <rect class="tie-col" x="76" y="40" width="44" height="78"/>
  <rect class="fig-line" x="76.5" y="40.5" width="132" height="78"/>
  <path class="fig-line" d="M120.5 40 V118 M164.5 40 V118 M76 66.5 H208 M76 92.5 H208"/>
  <text class="fig-note" x="8" y="57">class 1</text>
  <text class="fig-text" x="98" y="57" text-anchor="middle">50</text>
  <text class="fig-note" x="142" y="57" text-anchor="middle">0</text>
  <text class="fig-note" x="186" y="57" text-anchor="middle">0</text>
  <text class="fig-text" x="246" y="57" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="83">class 2</text>
  <text class="fig-text" x="98" y="83" text-anchor="middle">50</text>
  <text class="fig-note" x="142" y="83" text-anchor="middle">0</text>
  <text class="fig-note" x="186" y="83" text-anchor="middle">0</text>
  <text class="fig-text" x="246" y="83" text-anchor="middle">0</text>
  <text class="fig-note" x="8" y="109">class 3</text>
  <text class="fig-text" x="98" y="109" text-anchor="middle">50</text>
  <text class="fig-note" x="142" y="109" text-anchor="middle">0</text>
  <text class="fig-note" x="186" y="109" text-anchor="middle">0</text>
  <text class="fig-text" x="246" y="109" text-anchor="middle">0</text>
  <text class="fig-note" x="8" y="140">precision</text>
  <text class="fig-text" x="98" y="140" text-anchor="middle">0.333</text>
  <text class="fig-text" x="142" y="140" text-anchor="middle">0/0</text>
  <text class="fig-text" x="186" y="140" text-anchor="middle">0/0</text>
  <text class="fig-note" x="8" y="160">every example called class 1</text>
</svg>
```

```html figure=averages
<svg viewBox="0 0 300 258" role="img" aria-label="Two panels on the same precision axis from 0.5 to 1. Bars stand at the precision of each class: cat 0.600, dog 0.837, tiger 0.889. Top, macro: the three bars are the same height, and the average, a ring, sits at 0.775. Bottom, weighted: the bar heights follow the class sizes, 10 cats, 40 dogs and 30 tigers, and the average sits at 0.827, pulled toward dog and tiger.">
  <style>.averages-bar { fill: var(--muted); } .averages-ring { fill: var(--surface); stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-text" x="8" y="14">macro: each class counts 1/3</text>
  <rect class="averages-bar" x="60.0" y="60.0" width="8" height="40.0" data-value="40.0" data-dim="h"/>
  <text class="fig-note" x="64" y="52" text-anchor="middle">cat 0.600</text>
  <rect class="averages-bar" x="173.9" y="60.0" width="8" height="40.0" data-value="40.0" data-dim="h"/>
  <text class="fig-note" x="171.9" y="52" text-anchor="end">dog 0.837</text>
  <rect class="averages-bar" x="198.7" y="60.0" width="8" height="40.0" data-value="40.0" data-dim="h"/>
  <text class="fig-note" x="208.7" y="52" text-anchor="start">tiger 0.889</text>
  <path class="fig-line" d="M16 100.5 H256"/>
  <path class="fig-line" d="M16 100 V104 M256 100 V104"/>
  <text class="fig-note" x="16" y="118" text-anchor="middle">0.5</text>
  <text class="fig-note" x="256" y="118" text-anchor="middle">1</text>
  <circle class="averages-ring" cx="148.2" cy="100" r="4.5"/>
  <text class="fig-text" x="148.2" y="118" text-anchor="middle">macro 0.775</text>
  <text class="fig-text" x="8" y="144">weighted: by class size</text>
  <rect class="averages-bar" x="60.0" y="215.0" width="8" height="15.0" data-value="15.0" data-dim="h"/>
  <text class="fig-note" x="64" y="207" text-anchor="middle">10 cats</text>
  <rect class="averages-bar" x="173.9" y="170.0" width="8" height="60.0" data-value="60.0" data-dim="h"/>
  <text class="fig-note" x="171.9" y="162" text-anchor="end">40 dogs</text>
  <rect class="averages-bar" x="198.7" y="185.0" width="8" height="45.0" data-value="45.0" data-dim="h"/>
  <text class="fig-note" x="208.7" y="177" text-anchor="start">30 tigers</text>
  <path class="fig-line" d="M16 230.5 H256"/>
  <path class="fig-line" d="M16 230 V234 M256 230 V234"/>
  <text class="fig-note" x="16" y="248" text-anchor="middle">0.5</text>
  <text class="fig-note" x="256" y="248" text-anchor="middle">1</text>
  <circle class="averages-ring" cx="172.9" cy="230" r="4.5"/>
  <text class="fig-text" x="172.9" y="248" text-anchor="middle">weighted 0.827</text>
</svg>
```

```html figure=topk
<svg viewBox="0 0 300 186" role="img" aria-label="Three copies of the same ranked probabilities: class 2 0.687, class 1 0.187, class 3 0.126. Class 1, the true class, is marked true in each. Top-1 fills only class 2: if the true class is class 1, a miss. Top-2 fills class 2 and class 1: a hit. Top-3 fills all three: a hit.">
  <style>.topk-in { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); stroke-width: 1.5; } .topk-out { fill: none; stroke: var(--muted); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="30">top-1</text>
  <text class="fig-note" x="80" y="17" text-anchor="middle">class</text>
  <text class="fig-text" x="292" y="30" text-anchor="end">miss</text>
  <text class="fig-text" x="80" y="30" text-anchor="middle">2</text>
  <rect class="topk-in" x="104.5" y="21.5" width="94.68" height="9" data-value="0.687" data-dim="w"/>
  <text class="fig-note" x="206.2" y="30">0.687</text>
  <text class="fig-note" x="80" y="46" text-anchor="middle">1</text>
  <text class="fig-note" x="70" y="46" text-anchor="end">true</text>
  <rect class="topk-out" x="104.5" y="37.5" width="24.68" height="9" data-value="0.187" data-dim="w"/>
  <text class="fig-note" x="136.2" y="46">0.187</text>
  <text class="fig-note" x="80" y="62" text-anchor="middle">3</text>
  <rect class="topk-out" x="104.5" y="53.5" width="16.14" height="9" data-value="0.126" data-dim="w"/>
  <text class="fig-note" x="127.6" y="62">0.126</text>
  <text class="fig-text" x="8" y="88">top-2</text>
  <text class="fig-text" x="292" y="88" text-anchor="end">hit</text>
  <text class="fig-text" x="80" y="88" text-anchor="middle">2</text>
  <rect class="topk-in" x="104.5" y="79.5" width="94.68" height="9" data-value="0.687" data-dim="w"/>
  <text class="fig-note" x="206.2" y="88">0.687</text>
  <text class="fig-text" x="80" y="104" text-anchor="middle">1</text>
  <text class="fig-note" x="70" y="104" text-anchor="end">true</text>
  <rect class="topk-in" x="104.5" y="95.5" width="24.68" height="9" data-value="0.187" data-dim="w"/>
  <text class="fig-note" x="136.2" y="104">0.187</text>
  <text class="fig-note" x="80" y="120" text-anchor="middle">3</text>
  <rect class="topk-out" x="104.5" y="111.5" width="16.14" height="9" data-value="0.126" data-dim="w"/>
  <text class="fig-note" x="127.6" y="120">0.126</text>
  <text class="fig-text" x="8" y="146">top-3</text>
  <text class="fig-text" x="292" y="146" text-anchor="end">hit</text>
  <text class="fig-text" x="80" y="146" text-anchor="middle">2</text>
  <rect class="topk-in" x="104.5" y="137.5" width="94.68" height="9" data-value="0.687" data-dim="w"/>
  <text class="fig-note" x="206.2" y="146">0.687</text>
  <text class="fig-text" x="80" y="162" text-anchor="middle">1</text>
  <text class="fig-note" x="70" y="162" text-anchor="end">true</text>
  <rect class="topk-in" x="104.5" y="153.5" width="24.68" height="9" data-value="0.187" data-dim="w"/>
  <text class="fig-note" x="136.2" y="162">0.187</text>
  <text class="fig-text" x="80" y="178" text-anchor="middle">3</text>
  <rect class="topk-in" x="104.5" y="169.5" width="16.14" height="9" data-value="0.126" data-dim="w"/>
  <text class="fig-note" x="127.6" y="178">0.126</text>
</svg>
```

```html figure=close
<svg viewBox="0 0 300 148" role="img" aria-label="Two examples, the classes in the same order. Clear, from logits 1.2, 2.5 and 0.8: class 1 0.187, class 2 0.687, class 3 0.126. Close, from logits 0.50, 0.58 and 0.52: class 1 0.322, class 2 0.349, class 3 0.329. Class 2 is the top-1 answer in both, filled.">
  <style>.close-in { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); stroke-width: 1.5; } .close-out { fill: none; stroke: var(--muted); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="20">clear: logits 1.2, 2.5, 0.8</text>
  <text class="fig-note" x="8" y="38">class 1</text>
  <rect class="close-out" x="60.5" y="29.5" width="35.90" height="9" data-value="0.187" data-dim="w"/>
  <text class="fig-note" x="103.4" y="38">0.187</text>
  <text class="fig-text" x="8" y="54">class 2</text>
  <rect class="close-in" x="60.5" y="45.5" width="135.90" height="9" data-value="0.687" data-dim="w"/>
  <text class="fig-note" x="203.4" y="54">0.687</text>
  <text class="fig-note" x="8" y="70">class 3</text>
  <rect class="close-out" x="60.5" y="61.5" width="23.70" height="9" data-value="0.126" data-dim="w"/>
  <text class="fig-note" x="91.2" y="70">0.126</text>
  <text class="fig-text" x="8" y="92">close: logits 0.50, 0.58, 0.52</text>
  <text class="fig-note" x="8" y="110">class 1</text>
  <rect class="close-out" x="60.5" y="101.5" width="62.90" height="9" data-value="0.322" data-dim="w"/>
  <text class="fig-note" x="130.4" y="110">0.322</text>
  <text class="fig-text" x="8" y="126">class 2</text>
  <rect class="close-in" x="60.5" y="117.5" width="68.30" height="9" data-value="0.349" data-dim="w"/>
  <text class="fig-note" x="135.8" y="126">0.349</text>
  <text class="fig-note" x="8" y="142">class 3</text>
  <rect class="close-out" x="60.5" y="133.5" width="64.30" height="9" data-value="0.329" data-dim="w"/>
  <text class="fig-note" x="131.8" y="142">0.329</text>
</svg>
```
