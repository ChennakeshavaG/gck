---
title: "[Draft] Scoring a multi-class model: per-class metrics, averages and top-K"
date: 2026-11-29
description: "With more than two classes, each class is scored on its own against all the others, and the per-class scores are averaged, either equally or by class size. Top-K accuracy asks whether the true class is among the model's few best guesses."
---

A multi-class model gives each example one of $K$ classes ([From two classes to many: the multi-class model](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/)). It is judged with the same counts as a two-class model: true and false positives and negatives, and from them accuracy, precision, recall and F1 ([Judging a classifier: the confusion matrix, precision, recall and F1](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/)). With $K$ classes there is no single positive class, so each class in turn is scored as the positive class against all the others, and the $K$ scores are averaged into one number. A last score, top-K accuracy, suits problems with many classes.

## From one table to one number

```figure
overview
The steps from a model's answers to one score. The table counts every class; folding it gives one two-class table per class; each of those gives its own precision, recall and F1; an average joins them.
```

The sections below take these steps in order on one example: a model with three classes, tested on 150 examples, 50 from each class. The counts are on test rows, examples the model did not train on, as for any score ([Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)).

## The K by K confusion matrix

```figure
matrix
Rows are the actual class, columns the predicted class. The shaded diagonal holds the 127 correct answers. Each row adds up to 50, the examples of that class; each column adds up to how often the model gave that class.
```

A confusion matrix for $K$ classes has $K$ rows and $K$ columns. The entry in row $i$ and column $j$ counts the examples of class $i$ that the model called class $j$. Row 1 says that of the 50 examples of class 1, the model called 45 class 1, 3 class 2 and 2 class 3. The layout is the one week 4 used, actual class in the rows; some books and libraries swap it, so read the labels first.

The diagonal holds the correct answers, and every cell off it is one kind of mistake. Two classes had two kinds of mistake, the false positive and the false negative. Three classes have six, one for each ordered pair of different classes, and the matrix says which pair the model mixes up. The largest mistake here is 7 examples of class 2 called class 3.

Accuracy is the share of correct answers, as before:

$$
\text{Accuracy} = \frac{1}{N} \sum_{i=1}^{N} \mathbf{1}\left[\hat{k}^{(i)} = y^{(i)}\right] = \frac{45 + 38 + 44}{150} = \frac{127}{150} = 0.847
$$

Here $N$ is the number of examples, $y^{(i)}$ is the true class of example $i$, and $\hat{k}^{(i)}$ is the class the model predicts for it, the class with the highest probability, which argmax picks ([Softmax: turning K scores into probabilities](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/)). The **indicator** $\mathbf{1}[\cdot]$ is 1 when the statement inside the brackets is true and 0 when it is false, so the sum counts the correct answers, which are the diagonal.

Accuracy has the weakness it had with two classes: it adds every mistake into one number, and it cannot say which class pays for them. Class 2 has only 38 of its 50 examples right, and 0.847 does not show that.

## One class against the rest

**One-vs-all**, also called one-vs-rest, scores one class at a time as if the problem had two classes: that class is the positive class, and every other class together is the negative class. Folding the $3 \times 3$ matrix this way gives the $2 \times 2$ matrix of week 4 once for each class.

```figure
fold
The same matrix folded three ways. For each class its row and its column are tinted and cross at its true positives; the two-class table on the right is read from them.
```

For class $k$ the four counts are read from the matrix like this:

1. $TP_k$, the true positives, is the diagonal cell $(k, k)$: examples of class $k$ called class $k$.
2. $FN_k$, the false negatives, is the rest of row $k$: examples of class $k$ called something else.
3. $FP_k$, the false positives, is the rest of column $k$: examples of other classes called class $k$.
4. $TN_k$, the true negatives, is everything else, $N - TP_k - FN_k - FP_k$: examples that are not class $k$ and were not called class $k$.

The last rule has one case that looks odd at first. An example of class 2 called class 3 is a mistake, yet for class 1 it is a true negative: it is not class 1, and the model did not call it class 1. In each folded table the four counts add up to 150, because every example lands in exactly one cell.

## Precision, recall and F1 for each class

Before looking at the next figure, find two numbers in the matrix above: the true positives of class 1, and its false positives, the examples the model wrongly called class 1.

```figure
readings
For class 1, precision reads down column 1 and recall reads along row 1. Both have the 45 true positives on top; they differ in the total underneath.
```

The formulas are the two-class ones with a subscript $k$ for the class:

$$
\text{Precision}_k = \frac{TP_k}{TP_k + FP_k}
\qquad
\text{Recall}_k = \frac{TP_k}{TP_k + FN_k}
\qquad
F1_k = \frac{2 \cdot \text{Precision}_k \cdot \text{Recall}_k}{\text{Precision}_k + \text{Recall}_k}
$$

**Per-class precision**, for class $k$, is the share of the examples the model called class $k$ that really are class $k$, so its bottom is a column sum. **Per-class recall**, for class $k$, is the share of the examples of class $k$ that the model found, so its bottom is a row sum. F1, the harmonic mean of the two, stays near the smaller one ([F1: one number for two](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/#f1-one-number-for-two) shows why).

For class 1 the true positives are 45. The false positives are the rest of column 1, $5 + 2 = 7$: five examples of class 2 and two of class 3 that the model called class 1. So precision is $45/52 = 0.865$. The false negatives are the rest of row 1, $3 + 2 = 5$, so recall is $45/50 = 0.90$. Week 4's form of F1 works straight from the counts:

$$
F1_1 = \frac{2 \cdot 45}{2 \cdot 45 + 7 + 5} = \frac{90}{102} = 0.882
$$

An easy slip is to take the rest of row 1 as the false positives, which gives the recall and calls it precision. The check is to ask what the bottom of the fraction counts: for precision it must be every time the model said "class 1", which is column 1. A memory aid: precision goes with predicted, the column, and recall goes with real, the row.

The same steps for all three classes give this table:

| Class | TP | FP | FN | Precision | Recall | F1 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 45 | 7 | 5 | 0.865 | 0.900 | 0.882 |
| 2 | 38 | 7 | 12 | 0.844 | 0.760 | 0.800 |
| 3 | 44 | 9 | 6 | 0.830 | 0.880 | 0.854 |

The table shows what accuracy hid. Class 2 has the lowest recall: the model missed 12 of its 50 examples, 7 of them called class 3. Class 3 has the lowest precision: of the 53 examples called class 3, 9 belong elsewhere, and 7 of those are class 2. Both weak numbers come from the same cell: the model's main fault is mixing up class 2 with class 3.

## The macro average

Three precisions are hard to compare with another model's three, so they are joined into one number. The **macro average** is the plain mean of the per-class scores:

$$
\text{Precision}_{\text{macro}} = \frac{1}{K} \sum_{k=1}^{K} \text{Precision}_k
$$

Here $K$ is the number of classes and $\text{Precision}_k$ the precision of class $k$. Every class counts the same, however many examples it has. Recall and F1 are averaged the same way:

| | Precision | Recall | F1 |
| --- | --- | --- | --- |
| Macro average | 0.847 | 0.847 | 0.846 |

These are the numbers scikit-learn, the usual Python library for these scores, reports as `average="macro"`: macro F1 is the mean of the per-class F1 values.

Macro recall equals the accuracy, 0.847, and that follows from the equal class sizes. When every class has $n$ examples, $\text{Recall}_k = TP_k / n$, so the mean of the recalls is $\sum_k TP_k / (Kn)$, the correct answers over all examples. Macro precision matches only by chance, since its bottoms are the column sums 52, 45 and 53: unrounded it is 0.846673 against an accuracy of 0.846667.

## A model that cannot tell the classes apart

Take a model that gives every class the probability $1/3$ for every example, as happens when all its logits, the class scores before softmax, are equal, for example when every weight is still zero. The scores only count what the model did, so if they look wrong the fix is in the model and its training (the weights, the learning rate, the number of epochs), never in the formulas.

With three equal probabilities there is no largest one, and NumPy's `argmax` returns the first of them, so the model calls every example class 1.

```figure
tie
Every example is called class 1, so column 1 holds all 150.
```

Class 1 gets a recall of $50/50 = 1$, a perfect score that means nothing. Its precision, $50/150 = 0.333$, shows the problem. Classes 2 and 3 get a recall of 0, and their precision is $0/0$: the model never called them, so there is no share to compute. A library has to pick a value, and scikit-learn uses 0 and prints a warning. Then macro precision is $(0.333 + 0 + 0)/3 = 0.111$, macro recall is $0.333$ and accuracy is $0.333$, no better than a guess.

The loss gives the same verdict. Every example gives its true class the probability 1/3, so its loss is $-\log(1/3) = \log 3 = 1.099$, with $\log$ the natural log, the loss of a blind guess ([Categorical cross-entropy: the loss for K classes](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/#a-landmark-the-loss-of-a-blind-guess)).

## The weighted average and class imbalance

The **weighted average** multiplies each class's score by that class's share of the examples, then adds:

$$
\text{Precision}_{\text{weighted}} = \sum_{k=1}^{K} w_k \, \text{Precision}_k,
\qquad
w_k = \frac{N_k}{N}
$$

Here $N_k$ is the number of examples of class $k$, its row sum, and $N$ is the number of all examples, so the weights add up to 1. When every class has the same size, each $w_k = 1/K$ and the weighted average is the macro average: in the example above both are 0.847. The two differ under **class imbalance**, when some classes have many more examples than others ([When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/)).

Take 80 test photos of animals: 10 cats, 40 dogs and 30 tigers. The weights are $10/80 = 0.125$, $40/80 = 0.5$ and $30/80 = 0.375$. A made-up confusion matrix for a model on these photos:

| Actual \ predicted | cat | dog | tiger | sum |
| --- | --- | --- | --- | --- |
| cat | 6 | 3 | 1 | 10 |
| dog | 2 | 36 | 2 | 40 |
| tiger | 2 | 4 | 24 | 30 |
| sum | 10 | 43 | 27 | 80 |

Reading down the columns, the precisions are $6/10 = 0.600$ for cats, $36/43 = 0.837$ for dogs and $24/27 = 0.889$ for tigers. Accuracy is $(6 + 36 + 24)/80 = 0.825$. Before looking at the figure, guess which average comes out higher, the macro or the weighted, and why.

```figure
averages
Each bar stands at one class's precision, and its height is the weight that class gets. Each average, the ring, is the balance point of its bars.
```

$$
\begin{aligned}
\text{Precision}_{\text{macro}} &= \tfrac{1}{3}(0.600 + 0.837 + 0.889) = 0.775 \\
\text{Precision}_{\text{weighted}} &= 0.125 \times 0.600 + 0.5 \times 0.837 + 0.375 \times 0.889 \\
&= 0.075 + 0.419 + 0.333 = 0.827
\end{aligned}
$$

The cats are the rarest class and the worst. The macro average gives them a third of the say, which pulls it down to 0.775; the weighted average gives them an eighth, so it stays near the dogs and tigers at 0.827 and the weak class almost disappears.

Which average to use depends on what the number is for:

- **Macro** when every class matters equally, whatever its size. The rare class is often the one that matters most, such as fraud among payments or a disease among scans, and the macro average shows when the model does badly on it.
- **Weighted** when the number should follow the mix of examples the model will meet. Each example then counts once, so the score says how the model does on a typical example.

Either way, a single average leaves out detail, and the per-class table is worth keeping beside it.

Weighted recall always equals accuracy, because each of its terms is one class's correct answers over all examples:

$$
w_k \cdot \text{Recall}_k = \frac{N_k}{N} \cdot \frac{TP_k}{N_k} = \frac{TP_k}{N}
$$

For the animals it is 0.825, the accuracy, so weighted recall tells nothing that accuracy does not. Weighted precision (0.827 here) differs from it.

## Top-K accuracy

**Top-K accuracy** counts a prediction as correct when the true class is among the $K$ classes the model gave the highest probabilities. The $K$ in its name is a small number chosen for the score, such as 2 or 5, not the number of classes.

$$
\text{Top-}K\text{ accuracy} = \frac{1}{N} \sum_{i=1}^{N} \mathbf{1}\left[ y^{(i)} \in \text{Top-}K\big(\hat{y}^{(i)}\big) \right]
$$

Here $\hat{y}^{(i)}$ is the vector of probabilities that softmax gives for example $i$, $\text{Top-}K(\hat{y}^{(i)})$ is the set of the $K$ classes with the largest of them, and $\in$ means "is one of". Top-1 accuracy is ordinary accuracy. When $K$ equals the number of classes, every true class is in the set, and top-K accuracy is always 1.

The worked inference in [Using the trained model, and learning that generalises](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/) gave a new example the probabilities 0.187 for class 1, 0.687 for class 2 and 0.126 for class 3. Suppose its true class is class 1.

```figure
topk
The same three probabilities, ranked, with the top 1, 2 and 3 classes filled. The true class is class 1, so this example is a miss for top-1 and a hit for top-2 and top-3.
```

Over a whole test set, top-2 accuracy is the share of examples whose true class is one of their two highest bars.

Listing more than one class also shows how sure the model is. Take a second example whose logits are 0.50, 0.58 and 0.52. Their exponentials $e^z$ are about 1.649, 1.786 and 1.682, which add up to 5.117, so the probabilities are 0.322, 0.349 and 0.329.

```figure
close
Two examples, both with class 2 on top. In the first the model leans clearly to class 2. In the second class 2 leads by about 0.02, and the top-1 answer alone hides that the model can barely choose.
```

Top-1 gives class 2 for both, yet the second example is close to a three-way tie, which is worth knowing before acting on the answer. This is why the probabilities, the model's confidence, are reported along with the predicted class.

Top-K accuracy matters most when there are many classes. ImageNet, a collection of photos labelled with 1,000 classes, has many classes that look alike, such as more than a hundred breeds of dog, and many photos that show more than one object. A model whose second guess is right and a model that ranks the right class 500th are both wrong under top-1. Top-5 accuracy tells them apart, and it is the score the ImageNet challenge reported.

## What to remember

- A $K \times K$ confusion matrix counts, in row $i$ and column $j$, the examples of class $i$ called class $j$. The diagonal is the correct answers; accuracy is the diagonal over all examples.
- One-vs-all scores each class as the positive class against all the others. For class $k$: TP is the diagonal cell, FN the rest of row $k$, FP the rest of column $k$, and TN everything else.
- Precision reads down a column (predicted), recall along a row (real).
- The macro average is the plain mean of the per-class scores: every class counts the same. The weighted average weights each class by $N_k/N$, its share of the examples.
- Use macro when every class matters, including rare ones; use weighted to follow the mix of examples. Weighted recall always equals accuracy.
- A model that gives every class the same probability calls every example the first class, scores no better than a guess, and has loss $\log K$.
- Top-K accuracy counts a hit when the true class is among the K most probable classes. It suits problems with many classes, such as top-5 on ImageNet.

## Test yourself

1. A three-class model is tested on 40 examples. Rows are actual, columns predicted: class A (8, 1, 1), class B (2, 15, 3), class C (0, 2, 8). Fold the matrix around class B and give its TP, FN, FP and TN. Then work out precision and recall for all three classes, the accuracy, macro precision and weighted precision.
2. A model with three classes gives these probabilities, with the true class after each: (0.6, 0.3, 0.1), true class 1; (0.2, 0.5, 0.3), true class 3; (0.1, 0.2, 0.7), true class 1; (0.45, 0.40, 0.15), true class 2. Work out top-1, top-2 and top-3 accuracy.
3. Say whether the macro or the weighted average fits, and why: (a) a model that sorts hospital scans into healthy, common disease and rare disease, where missing the rare disease is the worst outcome; (b) a model that tags support tickets by topic, judged by how many tickets a day it tags correctly.
4. On one test set a model has macro recall 0.90 and weighted recall 0.80. What is its accuracy? Do its large classes or its small classes have the better recall?
5. Treat the ten points of week 4 as a two-class matrix: actual class 1 (4 called 1, 1 called 0), actual class 0 (2 called 1, 3 called 0). Work out precision and recall for class 1 and for class 0, then macro precision.
6. An untrained model with ten classes gives every class the probability 0.1. The test set has 100 examples of each class. Which class does it predict, and what are its accuracy, the recall and precision of class 1, its macro precision (taking 0/0 as 0) and its loss per example?

> **Answers.**
>
> 1. For class B: TP = 15, FN = 2 + 3 = 5 (the rest of row B), FP = 1 + 2 = 3 (the rest of column B), TN = $40 - 15 - 5 - 3 = 17$. Precision: A $8/10 = 0.800$, B $15/18 = 0.833$, C $8/12 = 0.667$. Recall: A $8/10 = 0.800$, B $15/20 = 0.750$, C $8/10 = 0.800$. Accuracy $31/40 = 0.775$. Macro precision is the mean of 0.800, 0.833 and 0.667, which is 0.767. The weights are 0.25, 0.5 and 0.25, so weighted precision is $0.25 \times 0.800$ plus $0.5 \times 0.833$ plus $0.25 \times 0.667$, which is 0.783.
> 2. The ranked classes are (1, 2, 3), (2, 3, 1), (3, 2, 1) and (1, 2, 3). Top-1: only the first example is a hit, so $1/4 = 0.25$. Top-2: the first, second and fourth are hits, $3/4 = 0.75$. Top-3: all four, $1.0$, as always when K equals the number of classes.
> 3. (a) Macro. The rare disease has few scans, so in a weighted average its poor scores would barely count; the macro average gives it a third of the say. (b) Weighted. Every ticket counts once, and the score should follow the mix of tickets that arrive.
> 4. Accuracy is 0.80, because weighted recall always equals accuracy. The macro average gives the small classes more say than the weighted average does, and it comes out higher, so the small classes have the better recall.
> 5. Class 1: precision $4/(4 + 2) = 0.667$, recall $4/5 = 0.8$, as in week 4. Class 0: TP = 3, FP = 1 (class 1 called 0) and FN = 2, so precision is $3/4 = 0.75$ and recall $3/5 = 0.6$. Macro precision $(0.667 + 0.75)/2 = 0.708$. Two-class scoring is one-vs-all with $K = 2$; week 4 reported only the positive class.
> 6. All ten probabilities are equal, so argmax takes the first and the model calls all 1,000 examples class 1. Accuracy is $100/1000 = 0.1$. Class 1 has recall $100/100 = 1$ and precision $100/1000 = 0.1$. The other nine classes have precision 0, so macro precision is $0.1/10 = 0.01$. The loss of each example is $-\log 0.1 = \log 10 = 2.303$, the loss of a blind guess with ten classes.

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
