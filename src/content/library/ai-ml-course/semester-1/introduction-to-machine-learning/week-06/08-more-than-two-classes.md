---
title: "More than two classes: one-vs-all and one-vs-one"
date: 2026-12-05
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Two ways to turn a yes-or-no classifier into one that handles three or more classes, plus softmax and how to score the result."
---

Logistic regression gives one output $h$, the [probability that the row belongs to class 1](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/). That is enough when the answer is yes or no. Many real problems have more than two classes: a rating (good, better, best), a shape (triangle, square, cross). Each row belongs to exactly one of $K$ classes, with $K > 2$. This is [multi-class classification](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/).

Some models handle many classes as they are. A [decision tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) gives the class at the leaf a row reaches, and a leaf can hold any of the classes. [Nearest neighbours](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) take a vote among the neighbours, and the vote works for any number of classes. Logistic regression is not like that. It was built for two classes, so it needs a trick. The idea is to keep the two-class model, use it several times, and combine the answers. There are two ways to do this: **one-vs-rest** and **one-vs-one**. A third way, softmax, builds one joint model instead. The first two work for any two-class classifier, not only logistic regression.

## One-vs-rest

**One-vs-all** (OvA) and **one-vs-rest** (OvR) are two names for the same thing. The rest of this post says one-vs-rest.

The rule is: train one model for each class. That model treats its own class as positive and all other classes together as negative. With three classes (triangle, square, cross), you get three models:

| Model | positive | negative |
|-------|----------|----------|
| $h_1$ | triangle | square, cross |
| $h_2$ | square | triangle, cross |
| $h_3$ | cross | triangle, square |

Here $h_k(x)$ is model $k$'s estimate of the probability that $x$ is in class $k$. Every model trains on all the rows. Only the labels change: 1 for its own class, 0 for everything else. Each model is [trained as usual](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/01-gradient-descent-for-logistic-regression/) with [cross entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/) and gradient descent, and each has its own parameters.

```figure
rest
Fifteen rows in three classes, then the same rows split three ways: each model fills in its own class and draws a boundary against the other two. The cross here is a class, like the triangle and the square.
```

To classify a new row, put it through all $K$ models and take the class whose model gave the largest output:

$$
\begin{aligned}
&\text{predicted class} = \\
&\text{the } k \text{ with the} \\
&\text{largest } h_k(x)
\end{aligned}
$$

Suppose a new row gets 0.2 from the triangle model, 0.7 from the square model, and 0.1 from the cross model. Which class does it get?

Square, because 0.7 is the largest. Notice that no threshold of 0.5 is used here. Consider outputs 0.2, 0.4, 0.3: every model says "not mine" (all below 0.5), yet we still pick square because 0.4 is the largest. Or outputs 0.6, 0.8, 0.1: two models say "mine," but square still wins because 0.8 beats 0.6.

The outputs come from separate models, so they need not add to 1. The outputs 0.45, 0.30, 0.60 add to 1.35. (The earlier 0.2, 0.7, 0.1 added to 1.0 only by chance.) The prediction is the third class, since 0.60 is the largest. If you want to report these outputs as probabilities, divide each by their sum: $0.60 / 1.35 = 0.444$. The ranking stays the same, so the prediction does not change.

One cost of this approach: when classes are of similar size, the negatives outnumber the positives in every model. With $K$ equal classes, each model has 1 positive for every $K - 1$ negatives. At $K = 10$, that is 1 to 9. This is the class [imbalance problem, with its remedies](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/06-choosing-a-measure-and-handling-imbalance/).

## One-vs-one

**One-vs-one** (OvO) trains one model for each pair of classes. Each model sees only the rows of its two classes; rows of all other classes are left out entirely. Which of the two classes is called positive is a free choice, but it must be written down. In the table below, each row is one model, and each class is positive once:

| positive | negative | left out |
|----------|----------|----------|
| triangle | square | cross |
| cross | triangle | square |
| square | cross | triangle |

```figure
duel
The same fifteen rows, one pair per panel. The class that model never sees is faded out, and a dashed line separates the two it does see.
```

To predict, each model votes for one of its two classes. If its output is at least 0.5, it votes for the positive class. If the output is below 0.5, it votes for the other one. The class with the most votes wins. (Some books use a second rule, the largest output. The two can disagree, as an example near the end shows.)

Here is a worked example with one new row:

| Model | output | vote |
|-------|--------|------|
| triangle or square | 0.2 | square |
| cross or triangle | 0.6 | cross |
| square or cross | 0.3 | cross |

The first model outputs 0.2 for triangle, which means it gives $1 - 0.2 = 0.8$ to square. Since 0.2 is below 0.5, it votes for square. The second model outputs 0.6 for cross, so it votes cross. The third outputs 0.3 for square, below 0.5, so it votes for cross.

Votes: triangle 0, square 1, cross 2. The prediction is cross.

```figure
vote
The three outputs, the votes for each class, and the totals. Cross wins with two votes.
```

Now suppose the row really is a cross. The triangle-or-square model never saw a cross during training. Is its vote a problem?

It has to vote for a class that is wrong, since neither triangle nor square is right. But that does no harm, as long as the two models that do know about crosses both get it right. Cross then gets 2 votes, and no other class can have more than 1. In general, if all $K - 1$ models that include the true class vote correctly, the true class gets $K - 1$ votes. Every other class lost to it in their head-to-head match, so each of those classes has at most $K - 2$ votes. The true class wins. As a sanity check: the votes always add up to the number of models.

A tie is possible. With three classes the votes can be 1, 1, 1. The tie is broken by adding up the outputs for each class, which is worked through in the examples near the end.

## How many models

With $K$ classes, one-vs-rest needs $K$ models. One-vs-one needs $K(K-1)/2$: each of $K$ classes meets $K - 1$ others, but every pair is counted twice, so you halve the product.

| Classes | one-vs-rest | one-vs-one |
|---------|-------------|------------|
| 3 | 3 | 3 |
| 4 | 4 | 6 |
| 5 | 5 | 10 |
| 8 | 8 | 28 |
| 10 | 10 | 45 |

With only 2 classes, one ordinary model is enough.

```figure
count
One-vs-rest rises in a straight line, while one-vs-one curves upward sharply as the number of classes grows.
```

The number of models is only part of the story. Each model also differs in how much data it trains on. Take 4 classes with 100 rows each:

| | one-vs-rest | one-vs-one |
|---|-------------|------------|
| models | 4 | 6 |
| rows each | 400 | 200 |
| positive, negative | 100, 300 | 100, 100 |

One-vs-one has more models, but each one is smaller and naturally balanced when the two classes are of equal size. A pair of unequal classes stays unequal, though.

One-vs-rest is usually preferred: with more than three classes it has fewer models to train, store and run, and it gives one output for each class. One-vs-one makes sense when training time grows much faster than the number of rows (as it does with some support vector machines), or when a pair of classes is easier to separate than one class against all the rest.

## One joint model: softmax

The one-vs-rest models are trained apart. No model knows the others' outputs. **Softmax** regression (also called multinomial logistic regression) takes a different approach: it computes one weighted sum $z_k$ for each class, then turns all $K$ sums together into $K$ probabilities that always add to 1. The formula divides $e^{z_k}$ by the sum of $e^{z_j}$ over all classes. Everything is [trained together with one cost](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/). The class with the largest probability is chosen. A full treatment of [softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) and [multi-class output](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/) is covered separately.

In current scikit-learn, `LogisticRegression` with its default settings (the `lbfgs` solver) uses softmax automatically for three or more classes. If you want the other two strategies instead, wrap your model in `OneVsRestClassifier` or `OneVsOneClassifier`. Before version 0.22 the default was one-vs-rest, and older books still say so. The `liblinear` solver handles two classes only, so for more than two it has to be wrapped in `OneVsRestClassifier`. Version 1.10 marks this solver as deprecated: it is due to be removed.

## One score for all classes: macro and micro

Each class can be treated as the positive one in turn, giving a [precision, a recall and an F1 for each class](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/). How do you join them into one number?

The **macro average** is the plain mean of the per-class values. Every class counts the same, large or small. The **micro average** adds the TP, FP and FN of all classes first, then does one division. Every row counts the same, so large classes lead.

Here are 100 rows with three classes A, B and C. Actual classes are in the rows, predicted classes in the columns:

| | A | B | C | total |
|---|--------|--------|--------|-------|
| **is A** | 76 | 3 | 1 | 80 |
| **is B** | 4 | 10 | 1 | 15 |
| **is C** | 3 | 1 | 1 | 5 |
| **total** | 83 | 14 | 3 | 100 |

Overall, 87 of 100 are right. The model looks fine at first glance. But class C has only 5 rows, and the model gets just 1 of them right. Which average of the recalls will show the trouble with C? In the table, P is precision and R is recall.

| | P | R | F1 |
|---|---|---|---|
| A | 0.916 | 0.950 | 0.933 |
| B | 0.714 | 0.667 | 0.690 |
| C | 0.333 | 0.200 | 0.250 |
| macro | 0.654 | 0.606 | 0.624 |
| micro | 0.870 | 0.870 | 0.870 |

The precisions divide by the column totals: 76/83, 10/14 and 1/3. The recalls divide by the row totals: 76/80, 10/15 and 1/5. The F1 values computed from the counts: A gives 152/163, B gives 20/29, C gives 2/8.

Here is how the micro numbers work. The total true positives are $76 + 10 + 1 = 87$. The total false positives are $7 + 4 + 2 = 13$. The total false negatives are $4 + 5 + 4 = 13$. So micro precision is $87 / (87 + 13) = 0.87$.

Notice that FP and FN are equal. That is because each mistake is an FP for the class that was predicted and an FN for the class that was actually correct. This holds only when each row has exactly one true class and gets exactly one predicted class, and all classes are counted. Then micro precision equals micro recall equals micro F1 equals accuracy.

The macro recall of 0.606 reveals the trouble: class C is dragging it down. The micro recall of 0.87 hides it completely. When rare classes matter, use macro. When every row matters the same, use micro, which is just the accuracy here.

One subtlety: macro F1 is the mean of the per-class F1 values, which is how scikit-learn computes it. It is not the F1 of macro precision and macro recall (that would give 0.629 here).

A third kind, the weighted average, weights each class by its size. It is covered in full, along with [top-K accuracy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/).

<details class="answers">
<summary>Worked example: classes of similar size</summary>

The [fruit table from the post on measures](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/) has 130 pieces in three classes (predicted in rows, actual in columns). Its precisions are 31/44 = 0.705, 27/45 = 0.600, 26/41 = 0.634, giving macro precision 0.646. The recalls are 31/42 = 0.738, 27/48 = 0.5625, 26/40 = 0.650, giving macro recall 0.650. Micro precision and recall are both 84/130 = 0.646. The classes there are of similar size, which is why the macro and micro averages nearly agree.

</details>

For ROC curves with several classes: draw one [ROC curve](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/07-the-roc-curve-and-auc/) for each class against the rest, using that class's probability. That gives $K$ curves and $K$ areas. Their plain mean is the macro AUC.

## In code

The Iris data set has 150 real flowers, 4 measurements and 3 kinds with 50 of each. The code below trains all three strategies and compares them.

```python
from sklearn.datasets import load_iris
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import f1_score, roc_auc_score
from sklearn.model_selection import train_test_split
from sklearn.multiclass import (
    OneVsOneClassifier, OneVsRestClassifier)

X, y = load_iris(return_X_y=True)  # 3 classes
X_tr, X_te, y_tr, y_te = train_test_split(
    X, y, test_size=0.4, stratify=y,
    random_state=0)

base = LogisticRegression(max_iter=1000)
rest = OneVsRestClassifier(base).fit(X_tr, y_tr)
pairs = OneVsOneClassifier(base).fit(X_tr, y_tr)
joint = base.fit(X_tr, y_tr)  # softmax

print(len(rest.estimators_))   # 3 models
print(len(pairs.estimators_))  # 3 models

for model in (rest, pairs, joint):
    pred = model.predict(X_te)
    print(
        round(model.score(X_te, y_te), 3),
        round(f1_score(
            y_te, pred, average="macro"), 3),
        round(f1_score(
            y_te, pred, average="micro"), 3))
# one-vs-rest  0.933 0.933 0.933
# one-vs-one   0.983 0.983 0.983
# softmax      0.983 0.983 0.983

# one ROC curve for each class, areas averaged
p = joint.predict_proba(X_te)
print(round(roc_auc_score(
    y_te, p, multi_class="ovr"), 3))  # 1.0
```

The three printed columns are accuracy, macro F1 and micro F1. One-vs-rest gets 4 of 60 wrong. The other two get 1 of 60 wrong. This is one split of a small data set, so it is weak evidence about which strategy is better in general.

Macro F1 and micro F1 agree to three decimal places here because the three classes have equal size and few mistakes. Micro F1 is the accuracy, always, in this setting.

The `multi_class="ovr"` argument in `roc_auc_score` needs probabilities that add to 1 in each row. The area of 1.0 despite one wrong label is not a contradiction: the AUC judges the ranking of rows within each class's own probability column, not whether the final label is correct.

## Logistic regression on one page

| Part | In short |
|------|----------|
| Model | weighted sum, then [sigmoid](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/) |
| Output | $h$, probability of class 1 |
| Boundary | [straight in the features](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/) |
| Cost | [cross entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/) |
| Training | [gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/01-gradient-descent-for-logistic-regression/) |
| Coefficient | [odds times](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/02-reading-and-regularizing-logistic-regression/) $e^{\theta_j}$ |
| Penalty | [small `C`, strong penalty](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/02-reading-and-regularizing-logistic-regression/) |
| Checking | [validation or folds](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/04-validation-and-cross-validation/) |
| Measures | [precision, recall, F1](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/) |
| Threshold | [cost of mistakes](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/06-choosing-a-measure-and-handling-imbalance/) or [ROC curve](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/07-the-roc-curve-and-auc/) |
| Many classes | this post |

Compared with linear regression, logistic regression starts from the same weighted sum and aims to keep the error small. The difference: its output stays between 0 and 1, and its cost is cross entropy, not squared error.

## More worked examples

<details class="answers">
<summary>Worked example: from the parameters to the class</summary>

Two features. The input $x = (1, 2, 3)$ includes $x_0 = 1$ as the bias term. Three one-vs-rest models have these parameters:

- triangle: $(1, -0.6, -0.4)$
- square: $(-1.15, 0.25, 0.5)$
- cross: $(0.1, -1, -0.1)$

Which class does the row get? Each model computes its weighted sum $z$, then its output $h$:

| Class | $z$ | $h$ |
|-------|-----|-----|
| triangle | $-1.4$ | 0.198 |
| square | $0.85$ | 0.701 |
| cross | $-2.2$ | 0.100 |

Take the triangle model:

$$
\begin{aligned}
z &= 1 \cdot 1 - 0.6 \cdot 2 - 0.4 \cdot 3 \\
&= 1 - 1.2 - 1.2 = -1.4
\end{aligned}
$$

Passing that through the [sigmoid](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/) gives $h = 0.198$. The same calculation for square gives $-1.15 + 0.5 + 1.5 = 0.85$, so $h = 0.701$. For cross, $0.1 - 2 - 0.3 = -2.2$, so $h = 0.100$.

The largest $h$ is 0.701, so the prediction is square. A shortcut: because the sigmoid always rises, the largest $z$ always gives the largest $h$. Comparing the $z$ values is enough.

With $n$ features, each model needs $n + 1$ parameters (one per feature plus the bias). Here, 3 models with 3 parameters each means 9 parameters in total.

</details>

<details class="answers">
<summary>Worked example: four classes, six votes</summary>

Classes A, B, C, D. The six one-vs-one models produce these winners: A beats B, C beats A, A beats D, C beats B, B beats D, C beats D. Votes: A 2, B 1, C 3, D 0. The sum is 6, which equals the number of models. Class C wins.

</details>

<details class="answers">
<summary>Worked example: an output of exactly 0.5</summary>

Triangle or square: 0.2. Cross or triangle: 0.5. Square or cross: 0.3. The rule is that $h \ge 0.5$ counts as the positive class, so the second model's vote goes to cross (its positive class). Votes: triangle 0, square 1, cross 2. The prediction is cross.

</details>

<details class="answers">
<summary>Worked example: breaking a tie</summary>

Triangle or square: 0.6, so triangle wins. Cross or triangle: 0.9, so cross wins. Square or cross: 0.7, so square wins. One vote each: a tie.

Break it by adding each class's outputs across its models, using $1 - h$ for the class that was negative in that model:

| Class | outputs | sum |
|-------|---------|-----|
| triangle | 0.6 + 0.1 | 0.7 |
| square | 0.4 + 0.7 | 1.1 |
| cross | 0.9 + 0.3 | 1.2 |

For triangle: it got 0.6 in the first model (positive) and $1 - 0.9 = 0.1$ in the second model (negative), for a total of 0.7. Cross has the highest sum at 1.2, so the prediction is cross.

The output sums are only used to break ties. Scikit-learn also breaks ties by adding scores, but it adds each model's own confidence score (for logistic regression, the log odds), so in a close case it can pick a different class.

</details>

<details class="answers">
<summary>Deeper: two rules for one-vs-one that can disagree</summary>

Triangle or square: 0.55, so triangle. Cross or triangle: 0.3, so triangle. Square or cross: 0.95, so square. Votes: triangle 2, square 1, cross 0. Triangle wins.

That is the vote rule. Some books use a different rule for one-vs-one: take the positive class of the model with the largest output. Here the largest output is 0.95, for square, so that rule gives square. The two rules disagree on this row. In the worked example earlier (0.2, 0.6, 0.3) they agree: the largest output is 0.6, for cross, and cross also has the most votes.

The vote is the usual rule, and the one scikit-learn uses. The 0.95 only says the row looks more like a square than a cross. Outputs from different pair models answer different questions, so they are hard to compare with each other. When you work a problem by hand, say which rule you are using.

</details>

<details class="answers">
<summary>Deeper: a class in the middle</summary>

One feature. Class 1 sits near $x = 1$ to 3, class 2 near 4.5 to 6.5, class 3 near 8 to 10, with five rows each, evenly spaced. The one-vs-rest model for class 2 has positives in the middle and negatives on both sides. A single straight boundary cannot separate them. The negatives are placed evenly on the two sides, so the fitted model ends up with a slope of 0, outputting 0.333 (5 positives in 15 rows) for every row. With scikit-learn's default penalty, the three models (one column for each class) give:

| $x$ | 1 | 2 | 3 |
|-----|---------|---------|---------|
| 1.5 | 0.96 | 0.33 | 0.00 |
| 5.5 | 0.08 | 0.33 | 0.08 |
| 9.5 | 0.00 | 0.33 | 0.96 |

The largest output is still correct for all fifteen rows, because the other two models fall below 0.333 on the five rows in the middle. But this is not guaranteed in general. One-vs-one has no such trouble here: each pair can be separated by a single cut. Softmax also gets all fifteen right.

</details>

## Slips to avoid

- **One-vs-rest:** applying a 0.5 threshold to each model. Take the largest instead.
- **One-vs-rest:** expecting the outputs to add to 1. They come from separate models.
- **One-vs-one:** training a pair on all the rows. Use only the rows of the two classes.
- **One-vs-one:** forgetting that an output below 0.5 is a vote for the other class.
- Writing $K(K-1)$ without the half.
- Reporting micro average beside accuracy as if it adds information: it is the same number when each row gets exactly one class.
- Reporting macro average alone: look at the per-class values too.

## Symbols

| Symbol | How to say it, and what it means |
|--------|----------------------------------|
| $K$ | "capital K": the number of classes. Some books write $n$, which here is the number of features |
| $k$ | "k": one class |
| $h_k(x)$ | "h k of x": output of the one-vs-rest model for class $k$ |
| $z_k$ | "z k": weighted sum for class $k$ |
| $\frac{K(K-1)}{2}$ | "K times K minus 1, over 2": the number of pairs |

## What to remember

- One-vs-rest: $K$ models, all rows, pick the largest output.
- One-vs-one: $K(K-1)/2$ models, two classes each, most votes wins. Some books take the largest output instead.
- Softmax: one model, probabilities add to 1.
- Macro average: mean over classes, reveals a weak rare class. Micro average: pooled counts, equals accuracy when each row has one true class and gets one predicted class.

## Test yourself

1. You have 8 classes. How many models does each strategy need?
2. One-vs-rest outputs 0.45, 0.30, 0.60. Which class? Is anything wrong with their sum?
3. 5 classes, 200 rows each. How many rows does one model train on, and how many are positive and negative, for each strategy?
4. Triangle or square: 0.7. Cross or triangle: 0.4. Square or cross: 0.8. Which class?
5. Actual in rows: is A (8, 1, 1), is B (2, 6, 2), is C (0, 3, 7). What are the macro recall and the micro recall? Why are they equal?
6. A class has 5 rows out of 1,000, and its recall is 0. Which average shows it?
7. From [the post on measures](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/05-the-measures-of-a-classifier/): for one class of three, which rows count as negatives?
8. Draw from memory three groups of points (triangle, square, cross) and the split for each one-vs-rest model.

> **Answers.**
> 1. One-vs-rest: 8. One-vs-one: $8 \times 7 / 2 = 28$.
> 2. Third class (0.60 is the largest). The sum is 1.35, and nothing is wrong: separate models need not add to 1.
> 3. One-vs-rest: 1,000 rows, 200 positive, 800 negative. One-vs-one: 400 rows, 200 positive, 200 negative.
> 4. Votes: triangle (0.7 is positive), triangle (0.4 < 0.5, so the negative class wins, which is triangle), square. Triangle gets 2 votes and wins.
> 5. Recalls: 8/10 = 0.8, 6/10 = 0.6, 7/10 = 0.7. Macro recall: 0.7. Micro recall: 21/30 = 0.7. They are equal because all three classes have the same size (10 rows each).
> 6. Macro, because it gives every class equal weight regardless of size.
> 7. All rows of the other two classes together.
> 8. Three drawings, each with one class filled in and the other two as the negative side.

## Figures

```html figure=rest
<svg viewBox="0 0 300 290" role="img" aria-label="Four panels. First, fifteen rows in three classes: triangle, square and cross. Then the same rows three times. Each time one class is filled in and a dashed line separates it from the other two.">
  <style>.rest-bar { fill: var(--accent); } .rest-hot { fill: none; stroke: var(--accent); stroke-width: 2.5; } .rest-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .rest-pt { fill: var(--muted); } .rest-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; } .rest-faded { opacity: 0.3; }</style>
  <text class="fig-note" x="8.0" y="15.0">three classes</text>
  <rect class="fig-box" x="8.0" y="24.0" width="136.0" height="112.0"/>
  <path class="rest-soft" d="M24.3 61.6 L29.8 71.6 H18.8 Z"/>
  <path class="rest-soft" d="M37.9 34.7 L43.4 44.7 H32.4 Z"/>
  <path class="rest-soft" d="M48.8 54.8 L54.3 64.8 H43.3 Z"/>
  <path class="rest-soft" d="M27.0 41.4 L32.5 51.4 H21.5 Z"/>
  <path class="rest-soft" d="M57.0 36.9 L62.5 46.9 H51.5 Z"/>
  <rect class="rest-soft" x="98.7" y="32.9" width="9.0" height="9.0"/>
  <rect class="rest-soft" x="123.2" y="41.9" width="9.0" height="9.0"/>
  <rect class="rest-soft" x="106.9" y="55.3" width="9.0" height="9.0"/>
  <rect class="rest-soft" x="125.9" y="62.1" width="9.0" height="9.0"/>
  <rect class="rest-soft" x="90.5" y="48.6" width="9.0" height="9.0"/>
  <path class="rest-soft" d="M52.5 106.9 L61.5 115.9 M52.5 115.9 L61.5 106.9"/>
  <path class="rest-soft" d="M74.2 118.1 L83.2 127.1 M74.2 127.1 L83.2 118.1"/>
  <path class="rest-soft" d="M87.8 102.4 L96.8 111.4 M87.8 111.4 L96.8 102.4"/>
  <path class="rest-soft" d="M66.1 93.4 L75.1 102.4 M66.1 102.4 L75.1 93.4"/>
  <path class="rest-soft" d="M96.0 118.1 L105.0 127.1 M96.0 127.1 L105.0 118.1"/>
  <text class="fig-text" x="156.0" y="15.0">triangle or rest</text>
  <rect class="fig-box" x="156.0" y="24.0" width="136.0" height="112.0"/>
  <path class="rest-bar" d="M172.3 61.6 L177.8 71.6 H166.8 Z"/>
  <path class="rest-bar" d="M185.9 34.7 L191.4 44.7 H180.4 Z"/>
  <path class="rest-bar" d="M196.8 54.8 L202.3 64.8 H191.3 Z"/>
  <path class="rest-bar" d="M175.0 41.4 L180.5 51.4 H169.5 Z"/>
  <path class="rest-bar" d="M205.0 36.9 L210.5 46.9 H199.5 Z"/>
  <rect class="rest-soft" x="246.7" y="32.9" width="9.0" height="9.0"/>
  <rect class="rest-soft" x="271.2" y="41.9" width="9.0" height="9.0"/>
  <rect class="rest-soft" x="254.9" y="55.3" width="9.0" height="9.0"/>
  <rect class="rest-soft" x="273.9" y="62.1" width="9.0" height="9.0"/>
  <rect class="rest-soft" x="238.5" y="48.6" width="9.0" height="9.0"/>
  <path class="rest-soft" d="M200.5 106.9 L209.5 115.9 M200.5 115.9 L209.5 106.9"/>
  <path class="rest-soft" d="M222.2 118.1 L231.2 127.1 M222.2 127.1 L231.2 118.1"/>
  <path class="rest-soft" d="M235.8 102.4 L244.8 111.4 M235.8 111.4 L244.8 102.4"/>
  <path class="rest-soft" d="M214.1 93.4 L223.1 102.4 M214.1 102.4 L223.1 93.4"/>
  <path class="rest-soft" d="M244.0 118.1 L253.0 127.1 M244.0 127.1 L253.0 118.1"/>
  <path class="rest-cut" d="M165.0 136.0 L238.4 24.0"/>
  <text class="fig-text" x="8.0" y="161.0">square or rest</text>
  <rect class="fig-box" x="8.0" y="170.0" width="136.0" height="112.0"/>
  <path class="rest-soft" d="M24.3 207.6 L29.8 217.6 H18.8 Z"/>
  <path class="rest-soft" d="M37.9 180.7 L43.4 190.7 H32.4 Z"/>
  <path class="rest-soft" d="M48.8 200.8 L54.3 210.8 H43.3 Z"/>
  <path class="rest-soft" d="M27.0 187.4 L32.5 197.4 H21.5 Z"/>
  <path class="rest-soft" d="M57.0 182.9 L62.5 192.9 H51.5 Z"/>
  <rect class="rest-bar" x="98.7" y="178.9" width="9.0" height="9.0"/>
  <rect class="rest-bar" x="123.2" y="187.9" width="9.0" height="9.0"/>
  <rect class="rest-bar" x="106.9" y="201.3" width="9.0" height="9.0"/>
  <rect class="rest-bar" x="125.9" y="208.1" width="9.0" height="9.0"/>
  <rect class="rest-bar" x="90.5" y="194.6" width="9.0" height="9.0"/>
  <path class="rest-soft" d="M52.5 252.9 L61.5 261.9 M52.5 261.9 L61.5 252.9"/>
  <path class="rest-soft" d="M74.2 264.1 L83.2 273.1 M74.2 273.1 L83.2 264.1"/>
  <path class="rest-soft" d="M87.8 248.4 L96.8 257.4 M87.8 257.4 L96.8 248.4"/>
  <path class="rest-soft" d="M66.1 239.4 L75.1 248.4 M66.1 248.4 L75.1 239.4"/>
  <path class="rest-soft" d="M96.0 264.1 L105.0 273.1 M96.0 273.1 L105.0 264.1"/>
  <path class="rest-cut" d="M135.6 282.0 L61.4 170.0"/>
  <text class="fig-text" x="156.0" y="161.0">cross or rest</text>
  <rect class="fig-box" x="156.0" y="170.0" width="136.0" height="112.0"/>
  <path class="rest-soft" d="M172.3 207.6 L177.8 217.6 H166.8 Z"/>
  <path class="rest-soft" d="M185.9 180.7 L191.4 190.7 H180.4 Z"/>
  <path class="rest-soft" d="M196.8 200.8 L202.3 210.8 H191.3 Z"/>
  <path class="rest-soft" d="M175.0 187.4 L180.5 197.4 H169.5 Z"/>
  <path class="rest-soft" d="M205.0 182.9 L210.5 192.9 H199.5 Z"/>
  <rect class="rest-soft" x="246.7" y="178.9" width="9.0" height="9.0"/>
  <rect class="rest-soft" x="271.2" y="187.9" width="9.0" height="9.0"/>
  <rect class="rest-soft" x="254.9" y="201.3" width="9.0" height="9.0"/>
  <rect class="rest-soft" x="273.9" y="208.1" width="9.0" height="9.0"/>
  <rect class="rest-soft" x="238.5" y="194.6" width="9.0" height="9.0"/>
  <path class="rest-hot" d="M200.5 252.9 L209.5 261.9 M200.5 261.9 L209.5 252.9"/>
  <path class="rest-hot" d="M222.2 264.1 L231.2 273.1 M222.2 273.1 L231.2 264.1"/>
  <path class="rest-hot" d="M235.8 248.4 L244.8 257.4 M235.8 257.4 L244.8 248.4"/>
  <path class="rest-hot" d="M214.1 239.4 L223.1 248.4 M214.1 248.4 L223.1 239.4"/>
  <path class="rest-hot" d="M244.0 264.1 L253.0 273.1 M244.0 273.1 L253.0 264.1"/>
  <path class="rest-cut" d="M156.0 229.8 L292.0 230.6"/>
</svg>
```

```html figure=duel
<svg viewBox="0 0 300 144" role="img" aria-label="Three panels, one for each pair of classes. Triangle or square, with the crosses faded. Cross or triangle, with the squares faded. Square or cross, with the triangles faded. A dashed line separates the two classes of each pair.">
  <style>.duel-bar { fill: var(--accent); } .duel-hot { fill: none; stroke: var(--accent); stroke-width: 2.5; } .duel-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .duel-pt { fill: var(--muted); } .duel-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; } .duel-faded { opacity: 0.3; }</style>
  <text class="fig-text" x="8.0" y="14.0">triangle</text>
  <text class="fig-note" x="8.0" y="30.0">or square</text>
  <rect class="fig-box" x="8.0" y="40.0" width="90.0" height="92.0"/>
  <path class="duel-bar" d="M18.8 70.0 L24.3 80.0 H13.3 Z"/>
  <path class="duel-bar" d="M27.8 47.9 L33.3 57.9 H22.3 Z"/>
  <path class="duel-bar" d="M35.0 64.4 L40.5 74.4 H29.5 Z"/>
  <path class="duel-bar" d="M20.6 53.4 L26.1 63.4 H15.1 Z"/>
  <path class="duel-bar" d="M40.4 49.7 L45.9 59.7 H34.9 Z"/>
  <rect class="duel-soft" x="66.5" y="46.5" width="9.0" height="9.0"/>
  <rect class="duel-soft" x="82.7" y="53.9" width="9.0" height="9.0"/>
  <rect class="duel-soft" x="71.9" y="64.9" width="9.0" height="9.0"/>
  <rect class="duel-soft" x="84.5" y="70.5" width="9.0" height="9.0"/>
  <rect class="duel-soft" x="61.1" y="59.4" width="9.0" height="9.0"/>
  <g class="duel-faded">
  <path class="duel-soft" d="M35.9 107.3 L44.9 116.3 M35.9 116.3 L44.9 107.3"/>
  <path class="duel-soft" d="M50.3 116.5 L59.3 125.5 M50.3 125.5 L59.3 116.5"/>
  <path class="duel-soft" d="M59.3 103.6 L68.3 112.6 M59.3 112.6 L68.3 103.6"/>
  <path class="duel-soft" d="M44.9 96.2 L53.9 105.2 M44.9 105.2 L53.9 96.2"/>
  <path class="duel-soft" d="M64.7 116.5 L73.7 125.5 M64.7 125.5 L73.7 116.5"/>
  </g>
  <path class="duel-cut" d="M47.1 132.0 L54.6 40.0"/>
  <text class="fig-text" x="105.0" y="14.0">cross</text>
  <text class="fig-note" x="105.0" y="30.0">or triangle</text>
  <rect class="fig-box" x="105.0" y="40.0" width="90.0" height="92.0"/>
  <path class="duel-soft" d="M115.8 70.0 L121.3 80.0 H110.3 Z"/>
  <path class="duel-soft" d="M124.8 47.9 L130.3 57.9 H119.3 Z"/>
  <path class="duel-soft" d="M132.0 64.4 L137.5 74.4 H126.5 Z"/>
  <path class="duel-soft" d="M117.6 53.4 L123.1 63.4 H112.1 Z"/>
  <path class="duel-soft" d="M137.4 49.7 L142.9 59.7 H131.9 Z"/>
  <g class="duel-faded">
  <rect class="duel-soft" x="163.5" y="46.5" width="9.0" height="9.0"/>
  <rect class="duel-soft" x="179.7" y="53.9" width="9.0" height="9.0"/>
  <rect class="duel-soft" x="168.9" y="64.9" width="9.0" height="9.0"/>
  <rect class="duel-soft" x="181.5" y="70.5" width="9.0" height="9.0"/>
  <rect class="duel-soft" x="158.1" y="59.4" width="9.0" height="9.0"/>
  </g>
  <path class="duel-hot" d="M132.9 107.3 L141.9 116.3 M132.9 116.3 L141.9 107.3"/>
  <path class="duel-hot" d="M147.3 116.5 L156.3 125.5 M147.3 125.5 L156.3 116.5"/>
  <path class="duel-hot" d="M156.3 103.6 L165.3 112.6 M156.3 112.6 L165.3 103.6"/>
  <path class="duel-hot" d="M141.9 96.2 L150.9 105.2 M141.9 105.2 L150.9 96.2"/>
  <path class="duel-hot" d="M161.7 116.5 L170.7 125.5 M161.7 125.5 L170.7 116.5"/>
  <path class="duel-cut" d="M105.0 104.4 L195.0 54.8"/>
  <text class="fig-text" x="202.0" y="14.0">square</text>
  <text class="fig-note" x="202.0" y="30.0">or cross</text>
  <rect class="fig-box" x="202.0" y="40.0" width="90.0" height="92.0"/>
  <g class="duel-faded">
  <path class="duel-soft" d="M212.8 70.0 L218.3 80.0 H207.3 Z"/>
  <path class="duel-soft" d="M221.8 47.9 L227.3 57.9 H216.3 Z"/>
  <path class="duel-soft" d="M229.0 64.4 L234.5 74.4 H223.5 Z"/>
  <path class="duel-soft" d="M214.6 53.4 L220.1 63.4 H209.1 Z"/>
  <path class="duel-soft" d="M234.4 49.7 L239.9 59.7 H228.9 Z"/>
  </g>
  <rect class="duel-bar" x="260.5" y="46.5" width="9.0" height="9.0"/>
  <rect class="duel-bar" x="276.7" y="53.9" width="9.0" height="9.0"/>
  <rect class="duel-bar" x="265.9" y="64.9" width="9.0" height="9.0"/>
  <rect class="duel-bar" x="278.5" y="70.5" width="9.0" height="9.0"/>
  <rect class="duel-bar" x="255.1" y="59.4" width="9.0" height="9.0"/>
  <path class="duel-soft" d="M229.9 107.3 L238.9 116.3 M229.9 116.3 L238.9 107.3"/>
  <path class="duel-soft" d="M244.3 116.5 L253.3 125.5 M244.3 125.5 L253.3 116.5"/>
  <path class="duel-soft" d="M253.3 103.6 L262.3 112.6 M253.3 112.6 L262.3 103.6"/>
  <path class="duel-soft" d="M238.9 96.2 L247.9 105.2 M238.9 105.2 L247.9 96.2"/>
  <path class="duel-soft" d="M258.7 116.5 L267.7 125.5 M258.7 125.5 L267.7 116.5"/>
  <path class="duel-cut" d="M202.0 57.1 L292.0 104.1"/>
</svg>
```

```html figure=vote
<svg viewBox="0 0 300 210" role="img" aria-label="Three pair models vote on one new row. Triangle or square: 0.2, a vote for square. Cross or triangle: 0.6, a vote for cross. Square or cross: 0.3, a vote for cross. Totals: triangle 0, square 1, cross 2.">
  <style>.vote-bar { fill: var(--accent); } .vote-hot { fill: none; stroke: var(--accent); stroke-width: 2.5; } .vote-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .vote-pt { fill: var(--muted); } .vote-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; } .vote-faded { opacity: 0.3; }</style>
  <text class="fig-note" x="8.0" y="16.0">model</text>
  <text class="fig-note" x="136.0" y="16.0">output</text>
  <text class="fig-note" x="210.0" y="16.0">vote</text>
  <text class="fig-note" x="8.0" y="42.0">triangle or square</text>
  <text class="fig-note" x="142.0" y="42.0">0.2</text>
  <rect class="vote-soft" x="211.5" y="33.5" width="9.0" height="9.0"/>
  <text class="fig-note" x="230.0" y="42.0">square</text>
  <text class="fig-note" x="8.0" y="70.0">cross or triangle</text>
  <text class="fig-note" x="142.0" y="70.0">0.6</text>
  <path class="vote-hot" d="M211.5 61.5 L220.5 70.5 M211.5 70.5 L220.5 61.5"/>
  <text class="fig-text" x="230.0" y="70.0">cross</text>
  <text class="fig-note" x="8.0" y="98.0">square or cross</text>
  <text class="fig-note" x="142.0" y="98.0">0.3</text>
  <path class="vote-hot" d="M211.5 89.5 L220.5 98.5 M211.5 98.5 L220.5 89.5"/>
  <text class="fig-text" x="230.0" y="98.0">cross</text>
  <path class="vote-soft" d="M8 114 H292"/>
  <text class="fig-note" x="8.0" y="136.0">votes</text>
  <path class="vote-soft" d="M16.0 145.0 L21.5 155.0 H10.5 Z"/>
  <text class="fig-note" x="30.0" y="154.0">triangle</text>
  <text class="fig-note" x="108.0" y="154.0">0</text>
  <rect class="vote-soft" x="11.5" y="167.5" width="9.0" height="9.0"/>
  <text class="fig-note" x="30.0" y="176.0">square</text>
  <rect class="vote-pt" x="100.0" y="166.0" width="60.0" height="12.0"/>
  <text class="fig-note" x="168.0" y="176.0">1</text>
  <path class="vote-hot" d="M11.5 189.5 L20.5 198.5 M11.5 198.5 L20.5 189.5"/>
  <text class="fig-text" x="30.0" y="198.0">cross</text>
  <rect class="vote-bar" x="100.0" y="188.0" width="120.0" height="12.0"/>
  <text class="fig-text" x="228.0" y="198.0">2</text>
</svg>
```

```html figure=count
<svg viewBox="0 0 300 264" role="img" aria-label="Number of models against number of classes, 3 to 10. Both start at 3. One-vs-rest rises in a straight line to 10. One-vs-one bends upward to 45.">
  <style>.count-bar { fill: var(--accent); } .count-hot { fill: none; stroke: var(--accent); stroke-width: 2.5; } .count-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .count-pt { fill: var(--muted); } .count-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; } .count-faded { opacity: 0.3; }</style>
  <rect class="fig-box" x="38.0" y="27.0" width="224.0" height="195.0"/>
  <text class="fig-note" x="38.0" y="240.0" text-anchor="middle">3</text>
  <text class="fig-note" x="70.0" y="240.0" text-anchor="middle">4</text>
  <text class="fig-note" x="134.0" y="240.0" text-anchor="middle">6</text>
  <text class="fig-note" x="198.0" y="240.0" text-anchor="middle">8</text>
  <text class="fig-note" x="262.0" y="240.0" text-anchor="middle">10</text>
  <text class="fig-note" x="32.0" y="223.0" text-anchor="end">0</text>
  <text class="fig-note" x="32.0" y="187.0" text-anchor="end">10</text>
  <text class="fig-note" x="32.0" y="148.0" text-anchor="end">20</text>
  <text class="fig-note" x="32.0" y="109.0" text-anchor="end">30</text>
  <text class="fig-note" x="32.0" y="70.0" text-anchor="end">40</text>
  <text class="fig-note" x="32.0" y="31.0" text-anchor="end">50</text>
  <text class="fig-note" x="150.0" y="257.0" text-anchor="middle">classes</text>
  <text class="fig-note" x="38.0" y="15.0">models</text>
  <path class="count-soft" d="M38.0 210.3 L70.0 206.4 L102.0 202.5 L134.0 198.6 L166.0 194.7 L198.0 190.8 L230.0 186.9 L262.0 183.0"/>
  <circle class="count-pt" cx="38.0" cy="210.3" r="3.5"/>
  <circle class="count-pt" cx="70.0" cy="206.4" r="3.5"/>
  <circle class="count-pt" cx="102.0" cy="202.5" r="3.5"/>
  <circle class="count-pt" cx="134.0" cy="198.6" r="3.5"/>
  <circle class="count-pt" cx="166.0" cy="194.7" r="3.5"/>
  <circle class="count-pt" cx="198.0" cy="190.8" r="3.5"/>
  <circle class="count-pt" cx="230.0" cy="186.9" r="3.5"/>
  <circle class="count-pt" cx="262.0" cy="183.0" r="3.5"/>
  <path class="count-hot" d="M38.0 210.3 L70.0 198.6 L102.0 183.0 L134.0 163.5 L166.0 140.1 L198.0 112.8 L230.0 81.6 L262.0 46.5"/>
  <circle class="count-bar" cx="38.0" cy="210.3" r="3.5"/>
  <circle class="count-bar" cx="70.0" cy="198.6" r="3.5"/>
  <circle class="count-bar" cx="102.0" cy="183.0" r="3.5"/>
  <circle class="count-bar" cx="134.0" cy="163.5" r="3.5"/>
  <circle class="count-bar" cx="166.0" cy="140.1" r="3.5"/>
  <circle class="count-bar" cx="198.0" cy="112.8" r="3.5"/>
  <circle class="count-bar" cx="230.0" cy="81.6" r="3.5"/>
  <circle class="count-bar" cx="262.0" cy="46.5" r="3.5"/>
  <text class="fig-text" x="186.0" y="104.9" text-anchor="end">one-vs-one</text>
  <text class="fig-note" x="198.0" y="210.8" text-anchor="middle">one-vs-rest</text>
</svg>
```
