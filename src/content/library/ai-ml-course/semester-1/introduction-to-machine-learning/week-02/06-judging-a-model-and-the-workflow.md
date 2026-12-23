---
title: "Judging a model, and the machine learning workflow"
date: 2026-10-31
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Accuracy, interpretability, the majority-class baseline, and the seven steps from raw data to a score you can trust."
---

Before anyone relies on a trained model, two questions come up. How often are its answers right? And can a person see why it gave them? The two often pull against each other, and accuracy alone can make a model that learned nothing look good.

This post covers step 7 of the machine learning workflow: judging the model. It also covers the whole workflow, from deciding whether to use machine learning at all, through splitting the data three ways before training, to a final score on data the model has never seen.

## Accuracy and interpretability

No one kind of model is best for every problem. Most of the effort in choosing comes down to deciding what to learn from the data, and that question decides which models are worth trying.

Two properties matter when comparing models:

**Accuracy** is the share of predictions that are correct. If 80 of 100 predictions are right, the accuracy is 80 percent. This is the [performance measure P](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) from the handwriting and spam examples. The word is also used loosely to mean how well a model performs.

**Interpretability** is how easily a person can see why a model gave a particular answer.

Some models are easy to read. Others are not. The figure below lines up four kinds, from the easiest to the hardest.

```figure
readable
Four kinds of model, from easiest to read at the top to hardest at the bottom. The accent marks the part a person can read. In the forest, the arrow carries the trees' answers to the vote.
```

- **Linear regression, one feature.** Predict the price of a car from its mileage. Each extra unit of mileage changes the predicted price by the same amount, the slope $w$. One number to read.
- **[Decision tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/).** Follow its questions from the top to the answer. One path to read.
- **Random forest.** Often hundreds of trees, each built from a different random sample of the data. The answers are combined by a vote (or by an average, when the answer is a number). One tree can be read, but the whole forest cannot be followed by hand: too many trees.
- **Deep neural network.** Many layers of simple connected units, often millions of numbers. No reason a person can follow.

Where would a method that is both accurate and easy to read sit on a chart of these two properties?

```figure
tradeoff
Accuracy to the right, interpretability upward. The dashed box at top right marks the region that is high on both, rarely reached. The random forest comes closest to it.
```

The chart is an opinion: no experiment measured the positions, and there are no units on either axis. [Nearest neighbours](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) is placed below the random forest, although its vote can be shown to a person.

On hard problems, the easiest methods to interpret tend to be the least accurate, and the most accurate tend to be the hardest to interpret. That is a tendency, not a law. On one data set the order can change: on a small, simple table, a straight line can do as well as a deep network.

Where a method high on both exists for the problem, choose it. Otherwise, give up some of one for the other. Recall, precision or the F1 score, all three later in this post, could replace accuracy on the horizontal axis.

## Black boxes

A **black box** is a model whose reasons cannot be seen. What goes in and what comes out are visible, but nothing of how one leads to the other. The usual example is a deep neural network.

A high score from a black box is harder to trust, for two reasons.

### Right for the wrong reason

In a 2016 experiment, an image classifier was trained to tell wolves from husky dogs. The researchers chose the training photos on purpose, to see whether people would spot a flaw once shown the model's reasons. Every training wolf stood on snow. No training husky did.

What did the model learn?

```figure
wolves
Training photos, test photos of the same kind, and a husky on snow, which the model calls a wolf.
```

It learned the snow. An explanation method, which shows the part of a photo the model relied on, pointed at the snow, not at the animal. A test set built from the same kind of photos scores such a model well. With a black box, nothing shows the flaw until a husky in the snow comes along.

### The reason is part of the answer

In many jobs the reason matters. A refused loan, a sign-in [blocked as suspicious](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/): a customer or auditor will ask why. A slightly less accurate model whose answers can be explained is often the better choice there.

When nobody will ask why, such as when picking the next song to play, the more accurate model usually wins.

## When accuracy misleads

[Class imbalance](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) means one class is far more common than another. We saw it with 9,900 positive and 100 negative reviews.

Here is a smaller example. Fifty animals: 45 cats, 5 dogs. What is the accuracy of a model that calls every animal a cat?

```figure
catsdogs
Fifty animals scored two ways: always calling cat, and finding one dog. Triangles are cats, squares are dogs, filled squares are dogs the model missed.
```

The "always cat" model is right on all 45 cats. That gives $45/50 = 0.90$, or 90 percent. Dogs found: 0 of 5. A second model calls one animal a dog, rightly: $46/50 = 0.92$, 92 percent. Dogs found: 1 of 5. Finding a dog adds only two points of accuracy.

The **majority-class baseline** is a rule that always gives the most common class. It never looks at the features. Its accuracy equals that class's share of the rows scored. Here the baseline is 90 percent, so a real model has to do well above 90 before accuracy alone shows it learned anything. With two classes, the rarer the rare class, the higher the baseline.

| Data | Baseline | Rare cases found |
|---|---|---|
| 45 cats, 5 dogs | 90% | none of the 5 |
| 9,900 pos., 100 neg. | 99% | none of the 100 |
| 1 fraud in 50,000 | 99.998% | no fraud |

Counts for each class show what accuracy hides, as the [confusion matrix](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) did. [Recall](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) for dogs is the share of dogs found: 0 of 5 for the first model, then 1 of 5 for the second.

**Precision** for dogs is the share of the animals called dogs that really are dogs. The second model called one animal a dog and was right: 1 of 1. Precision falls when cats are wrongly called dogs ([false positives](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/)). The "always cat" model calls nothing a dog, so precision for dogs has no value: 0 of 0.

The **F1 score** combines precision and recall into one number. It is covered [in full elsewhere](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/).

## The machine learning workflow

The **machine learning workflow** is the series of steps in building a model. In outline it has four stages: data, training, a model, predictions. In practice there are seven steps, and the last can send you back.

```figure
workflow
Seven steps in a column. From step 7, arrows lead back to step 5 or step 3, or forward to using the model.
```

**Step 1. Should machine learning be used at all?** Three checks:

- There is a pattern to find.
- The problem cannot be solved analytically: no known formula, no rules that can be written down.
- There is data that shows the pattern.

A counterexample: has an access token expired? That is a comparison of two timestamps, nothing to train. [More on when machine learning is the right choice.](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/)

**Step 2. Gather the data.**

**Step 3. Clean, visualize.** Fix gaps, typing errors, odd values. Put the data in the form the model expects ([preprocessing in full](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/02-data-pre-processing-the-whole-picture/)). Look at it before trusting it: [exploratory data analysis](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/). Drop a column that is different on nearly every row, such as a name or an ID: it cannot help on a new row.

Steps 2 and 3 usually take most of the time.

**Step 4. Choose a model.** Three choices:

- The kind of model: [interpretability](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) needed, weighed against performance seen.
- How its mistakes are counted: the **loss**, one number for how wrong the model is on a set of rows, smaller is better.
- What keeps it simple: **[regularization](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/)**, an extra penalty added to the loss that keeps the model from growing too complex.

**Step 5. Optimization.** This is the training itself. Search for the [parameter](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) values that make the loss on the training rows as small as possible. A parameter is a number the model learns, such as the slope of a line.

**Step 6. Hyperparameter search.** A **[hyperparameter](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/)** is a setting chosen before training, which training does not change, such as the number of neighbours in k-nearest neighbours. Train the model with several settings, keep the best.

**Step 7. Analyse.** Score the model. Look at which rows it gets wrong, and why.

If the model is good enough, it leaves the loop and is used. If not:

- Back to step 5: training or settings need more work.
- Back to step 3: mistakes point at the data, such as wrongly typed labels, or a kind of example that is missing.

This is like debugging: run, see what went wrong, change one thing, run again.

A whole project is wider. Before step 1, understand the domain: what the data means, what is already known, what the goal is. After step 7 comes deployment: put the model to use, [retrain it as new data arrives](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/). If the goal or the data changes, start again from the top.

## Data, training, testing

Every machine learning problem has three parts:

1. **Data representation.** Data in a form a learning method can take, usually a table of features with a label (the label applies to [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) only).
2. **Parameter optimization (training).** Finding the parameter values that fit the training data.
3. **Model evaluation and selection (testing).** Scoring models on data they were not trained on, and choosing between them.

Training finds the parameters. Hyperparameters are fixed before it starts. Three examples of hyperparameters: the number of neighbours $k$ in k-nearest neighbours, the number of clusters $K$ that [many clustering methods are given before they start](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/), and the depth of a decision tree (the greatest number of questions it may ask in a row).

Training and hyperparameter search are different steps. Training runs once for one setting. The search runs training once per setting and compares the results: an outer loop, with a whole training run inside each turn. Think of choosing a thread pool size: run the same load test with 8, 16, 32 threads, and keep the fastest. Each load test is one training run.

Scores that compare settings must come from rows the model was not trained on. So before any training, the labelled rows are shuffled and split into three sets.

The **training set** is what the model learns from: its parameters, or for k-nearest neighbours the stored rows. The **validation set** compares settings, or different kinds of model, each trained on the training set. The best is kept. The **[test set](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/)** is held back until every choice is made. It scores the chosen model once, and that score is the one reported.

```figure
split
Labelled rows split into training, validation and test sets. The dashed loop trains and scores for each setting. The test set is used once at the end.
```

One common split is 60/20/20. Others are used too, such as 70/15/15.

**Generalization** means doing well on data never seen in training. The test score estimates it, as long as the test rows are like the rows the model will meet.

## A search for k, in numbers

Take 1,000 labelled rows, split 600/200/200. The numbers below are made up, but they follow a typical pattern.

To pick $k$, should you trust the scores on the training rows or on the validation rows?

| $k$ | Training | Validation |
|---|---|---|
| 1 | 100% | 84% |
| 3 | 95% | 88% |
| 5 | 93% | 91% |
| 7 | 92% | 89% |

```figure
search
Training and validation accuracy for four values of k. Each line runs from validation at its left end to training at its right end. The best validation score, 91, picks k = 5.
```

The training scores would have picked k = 1, the worst of the four on the validation rows. Why does k = 1 get 100? Every training row is its own nearest neighbour, so it is looked up (as long as no two identical rows carry different labels).

That is [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/): far better on training rows than on rows not seen. The model has learned details of its training data that do not carry over. The widest gap here is at k = 1, 16 points.

The best validation score, 91, picks k = 5. Then k = 5 is scored once on the 200 test rows: 89 percent. That is the score to report. It is a little below the best validation score. That is normal: the best of four scores on the same 200 rows is partly luck, and the test rows played no part in the choice.

The test set is used once. If you change settings until the test score looks good, the test set has become part of the choosing, and its score tends to overstate how the model will do on new data. The software analogy: code changed over and over until one test suite passes. That suite no longer shows how the code behaves on other inputs.

## The same loop in code

The code below splits, fits, and scores on real data. It runs as written once scikit-learn is installed; the data comes with the library, no download needed.

The iris data has 150 flowers from three species (setosa, versicolor, virginica), 50 of each. Four features measure the length and width of two parts of the flower (sepal and petal, in cm). The label is the species. This is classification with three classes.

`X` holds the features, `y` the labels. `train_test_split` shuffles the rows and cuts them in two. It is called twice: 30 test rows first, then 30 validation rows from the remaining 120, leaving 90 to train on (60/20/20 percent). `stratify=y` keeps each class's share the same in both parts, as nearly as whole rows allow ([stratified split](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/)): here 10 flowers of each species in the test rows. That matters most when a class has few rows. `random_state=4` fixes the shuffle, so that a second run gives the same split; without it the scores can change from run to run.

`fit` is training. `score` is accuracy. Every scikit-learn classifier has both, so another method can be swapped in by changing the lines that import and create the model. Its settings would then be other ones: `n_neighbors` belongs to k-nearest neighbours.

```python
from sklearn.datasets import load_iris
from sklearn.metrics import confusion_matrix
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier

X, y = load_iris(return_X_y=True)

# hold back 30 test rows, then 30 validation rows
X_rest, X_test, y_rest, y_test = train_test_split(
    X, y, test_size=30, stratify=y, random_state=4)
X_train, X_val, y_train, y_val = train_test_split(
    X_rest, y_rest, test_size=30, stratify=y_rest,
    random_state=4)

best_score, best_model = 0, None
for k in [1, 3, 5, 7, 9]:
    model = KNeighborsClassifier(n_neighbors=k)
    model.fit(X_train, y_train)
    train = model.score(X_train, y_train)
    val = model.score(X_val, y_val)
    print(f"k={k} train {train:.3f} val {val:.3f}")
    if val > best_score:
        best_score, best_model = val, model

# every choice is made: use the test rows, once
print("kept k =", best_model.n_neighbors)
print(f"test {best_model.score(X_test, y_test):.3f}")
pred = best_model.predict(X_test)
print(confusion_matrix(y_test, pred))
```

What it prints (scikit-learn 1.9.1):

```text
k=1 train 1.000 val 0.933
k=3 train 0.989 val 0.933
k=5 train 0.989 val 0.933
k=7 train 0.989 val 0.967
k=9 train 0.989 val 0.933
kept k = 7
test 0.933
[[10  0  0]
 [ 0  8  2]
 [ 0  0 10]]
```

A few things to notice:

- The baseline for three classes of equal size is always giving one class, which scores $1/3$, about 33 percent. All the scores are far above it.
- k = 1 scores 1.000 on the training rows, for the same reason as before: each row is its own nearest neighbour.
- k = 7 has the best validation score: $29/30 \approx 0.967$. The other four score $28/30 \approx 0.933$. The difference is one flower, so this is thin evidence for 7. One row out of 30 is worth about 3.3 points; larger validation sets separate settings better.
- The test score is $28/30 \approx 0.933$, a little below the best validation score. That is the one to report.
- Another `random_state` gives another split, other scores, and can pick another k.

The confusion matrix has three classes. Rows are the true species, columns the predicted species, both in the order setosa, versicolor, virginica. The diagonal holds the right answers: $10 + 8 + 10 = 28$. Off the diagonal: two versicolor called virginica.

- Recall for versicolor (along its row): $8/10 = 0.8$.
- Precision for virginica (down its column): $10/12 \approx 0.83$.

Both mistakes fall on the same pair of classes. The 93 percent does not show that.

## A worked case: car price from mileage

A very small job through the steps: predict the price of a car from its mileage. Mileage here means fuel economy in kilometres per litre ([as in the used-car table](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)), so a higher mileage can mean a higher price. Price is a number, so this is [regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), a kind of supervised learning.

| Step | For the car prices |
|---|---|
| Objective | Predict price from mileage |
| Data | A survey, or past purchases |
| Preprocess | Mileage as $x$, price as $y$; split into training and test sets |
| Explore | Plot price against mileage |
| Model | A straight line: [linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/) |
| Scoring | How far predictions are from true prices: the [loss](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) |
| Optimize | Find the line with the smallest loss |
| Evaluate | Score on unseen cars: generalization |

Plain linear regression has no hyperparameters to tune. With one kind of model and nothing to choose, no validation set is needed.

Four cars, no units given:

| Car | Mileage $x$ | Price $y$ |
|---|---|---|
| A | 9.8 | 10.48 |
| B | 9.12 | 1.75 |
| C | 9.5 | 6.95 |
| D | 10 | 2.51 |

Four rows is far too few to learn from, or to split. A real data set would have hundreds of cars and more features, such as age, make, and condition. The table shows only the shape of the data: one feature, one label.

The model that comes out is an equation:

$$
\hat{y} = w x + b
$$

Here $x$ is the mileage, $\hat{y}$ is the predicted price (the hat tells a prediction from the true price $y$), $w$ is the slope (the change in predicted price for one more unit of mileage), and $b$ is the intercept (the predicted price at $x = 0$).

```figure
line
The parts of the equation on a made-up line through made-up cars, not the four in the table. For one car, the dot is the true price, the ring on the line is the predicted price, and the gap between them is that car's error.
```

Training chooses $w$ and $b$ to bring the line as close as possible to the training points. The loss turns all the training cars' errors into one number. Two parameters hold the whole model; a prediction is one multiplication and one addition. How "close" is measured and how $w$ and $b$ are found are covered in [the setup](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/) and [the cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/).

## Tools

Methods are rarely written from scratch. Open-source libraries have them.

| Library | What it has |
|---|---|
| scikit-learn (Python) | Classification, regression, clustering, preprocessing, dimensionality reduction (many features turned into fewer), tools for choosing between models |
| PyTorch (Python) | Neural networks (started at Meta, then Facebook) |
| TensorFlow (Python) | Neural networks (from Google) |
| Weka (Java) | Classic methods, run from menus or called from Java code |

Weka is quick for trying a method, but its menus do the steps for you. In the Python libraries each step of the workflow is code you write and can read, which is better for practice.

## Symbols

| Symbol | How to say it and what it means |
|---|---|
| $x$ | "x": the feature, mileage |
| $y$ | "y": the true price, the label |
| $\hat{y}$ | "y hat": the predicted price |
| $w$ | "w": the slope |
| $b$ | "b": the intercept |
| $k$ | "k": how many nearest neighbours vote |
| $K$ | "capital K": the number of clusters |

In the code, `X` is the table of features and `y` is the column of labels.

## What to remember

- Accuracy is the share of predictions that are correct. Interpretability is how easily a person can see why. On hard problems they tend to trade against each other. The chart is an opinion.
- A black box can be right for the wrong reason, and cannot say why it answered.
- Compare any accuracy with the majority-class baseline. Count the answers for each class.
- The workflow loops from step 7 back to step 5 or step 3 until the results are good enough.
- Parameters are learned in training. Hyperparameters are set before it. The validation set picks the settings; the test set scores the final model once.

## Test yourself

1. A test set has 200 emails, 20 of which are spam. A filter marks every email as not spam. What is its accuracy? How much spam does it catch?

2. A model scores 95 percent on a test set where 95 percent of the rows are class A. What should you look at before calling it good?

3. Parameter or hyperparameter? The slope $w$ of a regression line; the number of neighbours $k$; the number of clusters $K$ given to a clustering method; the intercept $b$.

4. Ten values of $k$ are tried, the one with the best test score is kept, and that score is reported. What is wrong, and what should be done instead?

5. Draw the seven steps from memory, with the arrows that lead back. Then: in step 7 most mistakes are on rows whose labels were typed wrongly. Back to which step?

6. A bank must tell customers why a loan was refused. A small decision tree scores 88 percent, a deep neural network 91 percent. Which would you choose, and why?

7. In the code's confusion matrix, what is the recall for virginica, and the precision for versicolor?

> **Answers.**
>
> 1. Right on the 180 genuine emails: $180/200 = 0.9$, 90 percent. None of the 20 spam caught.
>
> 2. The answers on the other class: the confusion matrix, or recall for class B. Always answering A also scores 95 percent, so the score alone does not show that the model learned anything.
>
> 3. $w$ and $b$ are parameters: training learns them. $k$ and $K$ are hyperparameters: chosen before training.
>
> 4. The test set was used to choose. The score is the best of ten tries on those rows and tends to overstate how the model will do on new data. Choose $k$ on a validation set, then score the chosen model once on the test set.
>
> 5. Seven steps in order. Arrows from step 7 back to step 5 (train again) and step 3 (fix the data), and on to using the model when good enough. Here, go back to step 3: training again on wrong labels would learn the same mistakes.
>
> 6. Usually the tree. A reason is needed for each refusal, and it can be read off the tree's questions. Three points of accuracy do not make up for answers that cannot be explained.
>
> 7. Recall for virginica: $10/10 = 1$, all ten found. Precision for versicolor: $8/8 = 1$, all eight called versicolor really are versicolor.

## Figures

```html figure=readable
<svg viewBox="0 0 300 296" role="img" aria-label="Four kinds of model, from easiest to read to hardest. Linear regression: a straight line through a few points, with its slope w marked; one slope to read. Decision tree: a few boxes joined top to bottom, with one path from the top box to an answer marked; follow its questions to the answer. Random forest: twelve small trees feeding one vote; hundreds of trees and a vote. Deep neural network: four layers of four small rings, every ring joined to every ring in the next layer; layers of units, millions of numbers.">
  <style>.readable-on { fill: var(--accent); fill-opacity: 0.15; stroke: var(--accent); } .readable-w { fill: var(--accent); } .readable-dot { fill: var(--muted); } .readable-unit { fill: var(--bg); stroke: var(--muted); } .readable-node { fill: var(--surface); stroke: var(--muted); }</style>
  <defs><marker id="readable-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="140" y="30">linear regression</text>
  <text class="fig-note" x="140" y="46">one slope to read</text>
  <text class="fig-text" x="140" y="102">decision tree</text>
  <text class="fig-note" x="140" y="118">follow its questions</text>
  <text class="fig-note" x="140" y="132">to the answer</text>
  <text class="fig-text" x="140" y="174">random forest</text>
  <text class="fig-note" x="140" y="190">hundreds of trees</text>
  <text class="fig-note" x="140" y="204">and a vote</text>
  <text class="fig-text" x="140" y="246">deep neural network</text>
  <text class="fig-note" x="140" y="262">layers of units,</text>
  <text class="fig-note" x="140" y="276">millions of numbers</text>
  <path class="fig-line" d="M12 12 V64 H124"/>
  <path class="fig-line" d="M16 55.97 L122 23.5"/>
  <circle class="readable-dot" cx="26" cy="52" r="2.5"/>
  <circle class="readable-dot" cx="50" cy="48" r="2.5"/>
  <circle class="readable-dot" cx="80" cy="34" r="2.5"/>
  <circle class="readable-dot" cx="110" cy="28" r="2.5"/>
  <path class="fig-line fig-focus" d="M60 42.49 H92 V32.69"/>
  <text class="fig-text readable-w" x="97" y="41.59">w</text>
  <path class="fig-line" d="M68 94 L36 104"/>
  <path class="fig-line fig-focus" d="M68 94 L100 104"/>
  <path class="fig-line fig-focus" d="M100 116 L84 126"/>
  <path class="fig-line" d="M100 116 L116 126"/>
  <rect class="readable-on" x="56" y="82" width="24" height="12"/>
  <rect class="readable-node" x="24" y="104" width="24" height="12"/>
  <rect class="readable-on" x="88" y="104" width="24" height="12"/>
  <rect class="readable-on" x="72" y="126" width="24" height="12"/>
  <rect class="readable-node" x="104" y="126" width="24" height="12"/>
  <path class="fig-line" d="M21 159 L16 163 M21 159 L26 163"/>
  <rect class="readable-node" x="17" y="154" width="8" height="5"/>
  <rect class="readable-node" x="13" y="163" width="6" height="4"/>
  <rect class="readable-node" x="23" y="163" width="6" height="4"/>
  <path class="fig-line" d="M41 159 L36 163 M41 159 L46 163"/>
  <rect class="readable-node" x="37" y="154" width="8" height="5"/>
  <rect class="readable-node" x="33" y="163" width="6" height="4"/>
  <rect class="readable-node" x="43" y="163" width="6" height="4"/>
  <path class="fig-line" d="M61 159 L56 163 M61 159 L66 163"/>
  <rect class="readable-node" x="57" y="154" width="8" height="5"/>
  <rect class="readable-node" x="53" y="163" width="6" height="4"/>
  <rect class="readable-node" x="63" y="163" width="6" height="4"/>
  <path class="fig-line" d="M81 159 L76 163 M81 159 L86 163"/>
  <rect class="readable-node" x="77" y="154" width="8" height="5"/>
  <rect class="readable-node" x="73" y="163" width="6" height="4"/>
  <rect class="readable-node" x="83" y="163" width="6" height="4"/>
  <path class="fig-line" d="M101 159 L96 163 M101 159 L106 163"/>
  <rect class="readable-node" x="97" y="154" width="8" height="5"/>
  <rect class="readable-node" x="93" y="163" width="6" height="4"/>
  <rect class="readable-node" x="103" y="163" width="6" height="4"/>
  <path class="fig-line" d="M121 159 L116 163 M121 159 L126 163"/>
  <rect class="readable-node" x="117" y="154" width="8" height="5"/>
  <rect class="readable-node" x="113" y="163" width="6" height="4"/>
  <rect class="readable-node" x="123" y="163" width="6" height="4"/>
  <path class="fig-line" d="M21 175 L16 179 M21 175 L26 179"/>
  <rect class="readable-node" x="17" y="170" width="8" height="5"/>
  <rect class="readable-node" x="13" y="179" width="6" height="4"/>
  <rect class="readable-node" x="23" y="179" width="6" height="4"/>
  <path class="fig-line" d="M41 175 L36 179 M41 175 L46 179"/>
  <rect class="readable-node" x="37" y="170" width="8" height="5"/>
  <rect class="readable-node" x="33" y="179" width="6" height="4"/>
  <rect class="readable-node" x="43" y="179" width="6" height="4"/>
  <path class="fig-line" d="M61 175 L56 179 M61 175 L66 179"/>
  <rect class="readable-node" x="57" y="170" width="8" height="5"/>
  <rect class="readable-node" x="53" y="179" width="6" height="4"/>
  <rect class="readable-node" x="63" y="179" width="6" height="4"/>
  <path class="fig-line" d="M81 175 L76 179 M81 175 L86 179"/>
  <rect class="readable-node" x="77" y="170" width="8" height="5"/>
  <rect class="readable-node" x="73" y="179" width="6" height="4"/>
  <rect class="readable-node" x="83" y="179" width="6" height="4"/>
  <path class="fig-line" d="M101 175 L96 179 M101 175 L106 179"/>
  <rect class="readable-node" x="97" y="170" width="8" height="5"/>
  <rect class="readable-node" x="93" y="179" width="6" height="4"/>
  <rect class="readable-node" x="103" y="179" width="6" height="4"/>
  <path class="fig-line" d="M121 175 L116 179 M121 175 L126 179"/>
  <rect class="readable-node" x="117" y="170" width="8" height="5"/>
  <rect class="readable-node" x="113" y="179" width="6" height="4"/>
  <rect class="readable-node" x="123" y="179" width="6" height="4"/>
  <path class="fig-line" d="M12 185 V188 H129 V185"/>
  <path class="fig-line" d="M70 188 V196" marker-end="url(#readable-arrow)" data-to="readable-vote"/>
  <rect class="readable-node" id="readable-vote" x="46" y="196" width="48" height="16"/>
  <text class="fig-note" x="70" y="208" text-anchor="middle">vote</text>
  <path class="fig-line" d="M16 233 L50 233 M16 233 L50 247 M16 233 L50 261 M16 233 L50 275 M16 247 L50 233 M16 247 L50 247 M16 247 L50 261 M16 247 L50 275 M16 261 L50 233 M16 261 L50 247 M16 261 L50 261 M16 261 L50 275 M16 275 L50 233 M16 275 L50 247 M16 275 L50 261 M16 275 L50 275 M50 233 L84 233 M50 233 L84 247 M50 233 L84 261 M50 233 L84 275 M50 247 L84 233 M50 247 L84 247 M50 247 L84 261 M50 247 L84 275 M50 261 L84 233 M50 261 L84 247 M50 261 L84 261 M50 261 L84 275 M50 275 L84 233 M50 275 L84 247 M50 275 L84 261 M50 275 L84 275 M84 233 L118 233 M84 233 L118 247 M84 233 L118 261 M84 233 L118 275 M84 247 L118 233 M84 247 L118 247 M84 247 L118 261 M84 247 L118 275 M84 261 L118 233 M84 261 L118 247 M84 261 L118 261 M84 261 L118 275 M84 275 L118 233 M84 275 L118 247 M84 275 L118 261 M84 275 L118 275"/>
  <circle class="readable-unit" cx="16" cy="233" r="3.5"/>
  <circle class="readable-unit" cx="16" cy="247" r="3.5"/>
  <circle class="readable-unit" cx="16" cy="261" r="3.5"/>
  <circle class="readable-unit" cx="16" cy="275" r="3.5"/>
  <circle class="readable-unit" cx="50" cy="233" r="3.5"/>
  <circle class="readable-unit" cx="50" cy="247" r="3.5"/>
  <circle class="readable-unit" cx="50" cy="261" r="3.5"/>
  <circle class="readable-unit" cx="50" cy="275" r="3.5"/>
  <circle class="readable-unit" cx="84" cy="233" r="3.5"/>
  <circle class="readable-unit" cx="84" cy="247" r="3.5"/>
  <circle class="readable-unit" cx="84" cy="261" r="3.5"/>
  <circle class="readable-unit" cx="84" cy="275" r="3.5"/>
  <circle class="readable-unit" cx="118" cy="233" r="3.5"/>
  <circle class="readable-unit" cx="118" cy="247" r="3.5"/>
  <circle class="readable-unit" cx="118" cy="261" r="3.5"/>
  <circle class="readable-unit" cx="118" cy="275" r="3.5"/>
</svg>
```

```html figure=tradeoff
<svg viewBox="0 0 300 222" role="img" aria-label="A chart with accuracy rising from left to right and interpretability rising from bottom to top. Linear regression sits at the top left, a decision tree a little lower and further right, nearest neighbours just below the middle, a random forest on the right just above the middle, and a deep neural network at the bottom right. A dashed box marks the top right corner, high on both, and says methods are rarely there.">
  <style>.tradeoff-point { fill: var(--accent); } .tradeoff-corner { fill: none; stroke: var(--accent); stroke-dasharray: 4 3; }</style>
  <defs><marker id="tradeoff-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M24 200 V14" marker-end="url(#tradeoff-arrow)"/>
  <path class="fig-line" d="M24 200 H292" marker-end="url(#tradeoff-arrow)"/>
  <text class="fig-note" x="32" y="16">interpretability</text>
  <text class="fig-note" x="292" y="216" text-anchor="end">accuracy</text>
  <rect class="tradeoff-corner" x="180" y="22" width="108" height="44" rx="4"/>
  <text class="fig-text" x="190" y="40">rarely high</text>
  <text class="fig-text" x="190" y="54">on both</text>
  <circle class="tradeoff-point" cx="43.7" cy="43.1" r="4"/>
  <circle class="tradeoff-point" cx="123.5" cy="72.1" r="4"/>
  <circle class="tradeoff-point" cx="250.9" cy="95.4" r="4"/>
  <circle class="tradeoff-point" cx="139.9" cy="126.4" r="4"/>
  <circle class="tradeoff-point" cx="278.8" cy="182.6" r="4"/>
  <text class="fig-note" x="51.7" y="42.1">linear</text>
  <text class="fig-note" x="51.7" y="55.1">regression</text>
  <text class="fig-note" x="115.5" y="76.1" text-anchor="end">decision tree</text>
  <text class="fig-note" x="242.9" y="99.4" text-anchor="end">random forest</text>
  <text class="fig-note" x="131.9" y="124.4" text-anchor="end">nearest</text>
  <text class="fig-note" x="131.9" y="137.4" text-anchor="end">neighbours</text>
  <text class="fig-note" x="270.8" y="186.6" text-anchor="end">deep neural network</text>
</svg>
```

```html figure=wolves
<svg viewBox="0 0 300 172" role="img" aria-label="Photos drawn as frames, each naming the animal and the ground it stands on. Training photos: a wolf on snow and a husky with no snow; every wolf stands on snow. Test photos of the same kind: a wolf on snow and a husky with no snow, both answered right. A husky on snow, with the snow marked: the model says wolf, which is wrong.">
  <style>.wolves-frame { fill: none; stroke: var(--muted); } .wolves-on { fill: var(--accent); fill-opacity: 0.15; stroke: var(--accent); } .wolves-wrong { fill: var(--accent); }</style>
  <rect class="wolves-frame" x="8" y="8" width="64" height="44"/>
  <rect class="fig-box" x="8" y="36" width="64" height="16"/>
  <text class="fig-text" x="40" y="26" text-anchor="middle">wolf</text>
  <text class="fig-note" x="40" y="48" text-anchor="middle">snow</text>
  <rect class="wolves-frame" x="80" y="8" width="64" height="44"/>
  <rect class="fig-box" x="80" y="36" width="64" height="16"/>
  <text class="fig-text" x="112" y="26" text-anchor="middle">husky</text>
  <text class="fig-note" x="112" y="48" text-anchor="middle">no snow</text>
  <rect class="wolves-frame" x="8" y="64" width="64" height="44"/>
  <rect class="fig-box" x="8" y="92" width="64" height="16"/>
  <text class="fig-text" x="40" y="82" text-anchor="middle">wolf</text>
  <text class="fig-note" x="40" y="104" text-anchor="middle">snow</text>
  <rect class="wolves-frame" x="80" y="64" width="64" height="44"/>
  <rect class="fig-box" x="80" y="92" width="64" height="16"/>
  <text class="fig-text" x="112" y="82" text-anchor="middle">husky</text>
  <text class="fig-note" x="112" y="104" text-anchor="middle">no snow</text>
  <rect class="wolves-frame" x="80" y="120" width="64" height="44"/>
  <rect class="wolves-on" x="80" y="148" width="64" height="16"/>
  <text class="fig-text" x="112" y="138" text-anchor="middle">husky</text>
  <text class="fig-text" x="112" y="160" text-anchor="middle">snow</text>
  <text class="fig-note" x="160" y="34">training photos</text>
  <text class="fig-text" x="160" y="90">test: both right</text>
  <text class="fig-text wolves-wrong" x="160" y="146">says wolf: wrong</text>
</svg>
```

```html figure=catsdogs
<svg viewBox="0 0 300 194" role="img" aria-label="Two panels with the same 50 animals, 45 cats drawn as triangles and 5 dogs as squares. Always cat calls every animal a cat: right on 45 cats, misses all 5 dogs; accuracy 45 out of 50, 90 percent; dogs found 0 of 5. Finds one dog calls one animal a dog, rightly: right on 45 cats and 1 dog, misses 4 dogs; accuracy 46 out of 50, 92 percent; dogs found 1 of 5.">
  <style>.catsdogs-ok { fill: none; stroke: var(--muted); } .catsdogs-miss { fill: var(--accent); stroke: var(--accent); } .catsdogs-bad { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="14">"always cat"</text>
  <text class="fig-note" x="97.2" y="14">calls every animal a cat</text>
  <g data-count="45">
    <polygon class="catsdogs-ok" points="12,26 8,34 16,34" data-item/>
    <polygon class="catsdogs-ok" points="23.2,26 19.2,34 27.2,34" data-item/>
    <polygon class="catsdogs-ok" points="34.4,26 30.4,34 38.4,34" data-item/>
    <polygon class="catsdogs-ok" points="45.6,26 41.6,34 49.6,34" data-item/>
    <polygon class="catsdogs-ok" points="56.8,26 52.8,34 60.8,34" data-item/>
    <polygon class="catsdogs-ok" points="68,26 64,34 72,34" data-item/>
    <polygon class="catsdogs-ok" points="79.2,26 75.2,34 83.2,34" data-item/>
    <polygon class="catsdogs-ok" points="90.4,26 86.4,34 94.4,34" data-item/>
    <polygon class="catsdogs-ok" points="101.6,26 97.6,34 105.6,34" data-item/>
    <polygon class="catsdogs-ok" points="112.8,26 108.8,34 116.8,34" data-item/>
    <polygon class="catsdogs-ok" points="124,26 120,34 128,34" data-item/>
    <polygon class="catsdogs-ok" points="135.2,26 131.2,34 139.2,34" data-item/>
    <polygon class="catsdogs-ok" points="146.4,26 142.4,34 150.4,34" data-item/>
    <polygon class="catsdogs-ok" points="157.6,26 153.6,34 161.6,34" data-item/>
    <polygon class="catsdogs-ok" points="168.8,26 164.8,34 172.8,34" data-item/>
    <polygon class="catsdogs-ok" points="180,26 176,34 184,34" data-item/>
    <polygon class="catsdogs-ok" points="191.2,26 187.2,34 195.2,34" data-item/>
    <polygon class="catsdogs-ok" points="202.4,26 198.4,34 206.4,34" data-item/>
    <polygon class="catsdogs-ok" points="213.6,26 209.6,34 217.6,34" data-item/>
    <polygon class="catsdogs-ok" points="224.8,26 220.8,34 228.8,34" data-item/>
    <polygon class="catsdogs-ok" points="236,26 232,34 240,34" data-item/>
    <polygon class="catsdogs-ok" points="247.2,26 243.2,34 251.2,34" data-item/>
    <polygon class="catsdogs-ok" points="258.4,26 254.4,34 262.4,34" data-item/>
    <polygon class="catsdogs-ok" points="269.6,26 265.6,34 273.6,34" data-item/>
    <polygon class="catsdogs-ok" points="280.8,26 276.8,34 284.8,34" data-item/>
    <polygon class="catsdogs-ok" points="12,40 8,48 16,48" data-item/>
    <polygon class="catsdogs-ok" points="23.2,40 19.2,48 27.2,48" data-item/>
    <polygon class="catsdogs-ok" points="34.4,40 30.4,48 38.4,48" data-item/>
    <polygon class="catsdogs-ok" points="45.6,40 41.6,48 49.6,48" data-item/>
    <polygon class="catsdogs-ok" points="56.8,40 52.8,48 60.8,48" data-item/>
    <polygon class="catsdogs-ok" points="68,40 64,48 72,48" data-item/>
    <polygon class="catsdogs-ok" points="79.2,40 75.2,48 83.2,48" data-item/>
    <polygon class="catsdogs-ok" points="90.4,40 86.4,48 94.4,48" data-item/>
    <polygon class="catsdogs-ok" points="101.6,40 97.6,48 105.6,48" data-item/>
    <polygon class="catsdogs-ok" points="112.8,40 108.8,48 116.8,48" data-item/>
    <polygon class="catsdogs-ok" points="124,40 120,48 128,48" data-item/>
    <polygon class="catsdogs-ok" points="135.2,40 131.2,48 139.2,48" data-item/>
    <polygon class="catsdogs-ok" points="146.4,40 142.4,48 150.4,48" data-item/>
    <polygon class="catsdogs-ok" points="157.6,40 153.6,48 161.6,48" data-item/>
    <polygon class="catsdogs-ok" points="168.8,40 164.8,48 172.8,48" data-item/>
    <polygon class="catsdogs-ok" points="180,40 176,48 184,48" data-item/>
    <polygon class="catsdogs-ok" points="191.2,40 187.2,48 195.2,48" data-item/>
    <polygon class="catsdogs-ok" points="202.4,40 198.4,48 206.4,48" data-item/>
    <polygon class="catsdogs-ok" points="213.6,40 209.6,48 217.6,48" data-item/>
    <polygon class="catsdogs-ok" points="224.8,40 220.8,48 228.8,48" data-item/>
  </g>
  <g data-count="5">
    <rect class="catsdogs-miss" x="232.5" y="40.5" width="7" height="7" data-item/>
    <rect class="catsdogs-miss" x="243.7" y="40.5" width="7" height="7" data-item/>
    <rect class="catsdogs-miss" x="254.9" y="40.5" width="7" height="7" data-item/>
    <rect class="catsdogs-miss" x="266.1" y="40.5" width="7" height="7" data-item/>
    <rect class="catsdogs-miss" x="277.3" y="40.5" width="7" height="7" data-item/>
  </g>
  <path class="fig-line fig-focus" d="M232 52 V55 H284.8 V52"/>
  <text class="fig-note" x="8" y="68">right: 45 cats</text>
  <text class="fig-text catsdogs-bad" x="284.8" y="68" text-anchor="end">missed: 5 dogs</text>
  <text class="fig-text" x="8" y="86">accuracy 45 / 50 = 90%</text>
  <text class="fig-note" x="284.8" y="86" text-anchor="end">dogs found: 0 of 5</text>
  <text class="fig-text" x="8" y="114">finds one dog</text>
  <text class="fig-note" x="103.8" y="114">calls 1 animal a dog</text>
  <g data-count="45">
    <polygon class="catsdogs-ok" points="12,126 8,134 16,134" data-item/>
    <polygon class="catsdogs-ok" points="23.2,126 19.2,134 27.2,134" data-item/>
    <polygon class="catsdogs-ok" points="34.4,126 30.4,134 38.4,134" data-item/>
    <polygon class="catsdogs-ok" points="45.6,126 41.6,134 49.6,134" data-item/>
    <polygon class="catsdogs-ok" points="56.8,126 52.8,134 60.8,134" data-item/>
    <polygon class="catsdogs-ok" points="68,126 64,134 72,134" data-item/>
    <polygon class="catsdogs-ok" points="79.2,126 75.2,134 83.2,134" data-item/>
    <polygon class="catsdogs-ok" points="90.4,126 86.4,134 94.4,134" data-item/>
    <polygon class="catsdogs-ok" points="101.6,126 97.6,134 105.6,134" data-item/>
    <polygon class="catsdogs-ok" points="112.8,126 108.8,134 116.8,134" data-item/>
    <polygon class="catsdogs-ok" points="124,126 120,134 128,134" data-item/>
    <polygon class="catsdogs-ok" points="135.2,126 131.2,134 139.2,134" data-item/>
    <polygon class="catsdogs-ok" points="146.4,126 142.4,134 150.4,134" data-item/>
    <polygon class="catsdogs-ok" points="157.6,126 153.6,134 161.6,134" data-item/>
    <polygon class="catsdogs-ok" points="168.8,126 164.8,134 172.8,134" data-item/>
    <polygon class="catsdogs-ok" points="180,126 176,134 184,134" data-item/>
    <polygon class="catsdogs-ok" points="191.2,126 187.2,134 195.2,134" data-item/>
    <polygon class="catsdogs-ok" points="202.4,126 198.4,134 206.4,134" data-item/>
    <polygon class="catsdogs-ok" points="213.6,126 209.6,134 217.6,134" data-item/>
    <polygon class="catsdogs-ok" points="224.8,126 220.8,134 228.8,134" data-item/>
    <polygon class="catsdogs-ok" points="236,126 232,134 240,134" data-item/>
    <polygon class="catsdogs-ok" points="247.2,126 243.2,134 251.2,134" data-item/>
    <polygon class="catsdogs-ok" points="258.4,126 254.4,134 262.4,134" data-item/>
    <polygon class="catsdogs-ok" points="269.6,126 265.6,134 273.6,134" data-item/>
    <polygon class="catsdogs-ok" points="280.8,126 276.8,134 284.8,134" data-item/>
    <polygon class="catsdogs-ok" points="12,140 8,148 16,148" data-item/>
    <polygon class="catsdogs-ok" points="23.2,140 19.2,148 27.2,148" data-item/>
    <polygon class="catsdogs-ok" points="34.4,140 30.4,148 38.4,148" data-item/>
    <polygon class="catsdogs-ok" points="45.6,140 41.6,148 49.6,148" data-item/>
    <polygon class="catsdogs-ok" points="56.8,140 52.8,148 60.8,148" data-item/>
    <polygon class="catsdogs-ok" points="68,140 64,148 72,148" data-item/>
    <polygon class="catsdogs-ok" points="79.2,140 75.2,148 83.2,148" data-item/>
    <polygon class="catsdogs-ok" points="90.4,140 86.4,148 94.4,148" data-item/>
    <polygon class="catsdogs-ok" points="101.6,140 97.6,148 105.6,148" data-item/>
    <polygon class="catsdogs-ok" points="112.8,140 108.8,148 116.8,148" data-item/>
    <polygon class="catsdogs-ok" points="124,140 120,148 128,148" data-item/>
    <polygon class="catsdogs-ok" points="135.2,140 131.2,148 139.2,148" data-item/>
    <polygon class="catsdogs-ok" points="146.4,140 142.4,148 150.4,148" data-item/>
    <polygon class="catsdogs-ok" points="157.6,140 153.6,148 161.6,148" data-item/>
    <polygon class="catsdogs-ok" points="168.8,140 164.8,148 172.8,148" data-item/>
    <polygon class="catsdogs-ok" points="180,140 176,148 184,148" data-item/>
    <polygon class="catsdogs-ok" points="191.2,140 187.2,148 195.2,148" data-item/>
    <polygon class="catsdogs-ok" points="202.4,140 198.4,148 206.4,148" data-item/>
    <polygon class="catsdogs-ok" points="213.6,140 209.6,148 217.6,148" data-item/>
    <polygon class="catsdogs-ok" points="224.8,140 220.8,148 228.8,148" data-item/>
  </g>
  <g data-count="5">
    <rect class="catsdogs-ok" x="232.5" y="140.5" width="7" height="7" data-item/>
    <rect class="catsdogs-miss" x="243.7" y="140.5" width="7" height="7" data-item/>
    <rect class="catsdogs-miss" x="254.9" y="140.5" width="7" height="7" data-item/>
    <rect class="catsdogs-miss" x="266.1" y="140.5" width="7" height="7" data-item/>
    <rect class="catsdogs-miss" x="277.3" y="140.5" width="7" height="7" data-item/>
  </g>
  <path class="fig-line fig-focus" d="M243.2 152 V155 H284.8 V152"/>
  <text class="fig-note" x="8" y="168">right: 45 cats, 1 dog</text>
  <text class="fig-text catsdogs-bad" x="284.8" y="168" text-anchor="end">missed: 4 dogs</text>
  <text class="fig-text" x="8" y="186">accuracy 46 / 50 = 92%</text>
  <text class="fig-note" x="284.8" y="186" text-anchor="end">dogs found: 1 of 5</text>
  <path class="fig-line" d="M8 96 H292"/>
</svg>
```

```html figure=workflow
<svg viewBox="0 0 300 274" role="img" aria-label="Seven steps in a column: 1 should machine learning be used; 2 gather the data; 3 preprocess, clean and visualize; 4 choose a model; 5 optimization, which is the training; 6 hyperparameter search; 7 analyse the results and mistakes. From step 7 an arrow marked good enough leads down to a dashed box, then use the model, outside the seven steps. An arrow marked train again leads from step 7 back to step 5, and an arrow marked fix the data leads from step 7 back to step 3.">
  <style>.workflow-head { fill: var(--accent); } .workflow-after { stroke-dasharray: 4 3; }</style>
  <defs>
    <marker id="workflow-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker>
    <marker id="workflow-back" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="workflow-head" d="M0 0 L8 4 L0 8 z"/></marker>
  </defs>
  <rect class="fig-box" id="workflow-s1" x="8" y="8" width="140" height="22" rx="4"/>
  <text class="fig-note" x="16" y="23">1 machine learning?</text>
  <rect class="fig-box" id="workflow-s2" x="8" y="40" width="140" height="22" rx="4"/>
  <text class="fig-note" x="16" y="55">2 gather the data</text>
  <rect class="fig-box fig-focus" id="workflow-s3" x="8" y="72" width="140" height="22" rx="4"/>
  <text class="fig-note" x="16" y="87">3 clean, visualize</text>
  <rect class="fig-box" id="workflow-s4" x="8" y="104" width="140" height="22" rx="4"/>
  <text class="fig-note" x="16" y="119">4 choose a model</text>
  <rect class="fig-box fig-focus" id="workflow-s5" x="8" y="136" width="140" height="22" rx="4"/>
  <text class="fig-note" x="16" y="151">5 optimization</text>
  <rect class="fig-box" id="workflow-s6" x="8" y="168" width="140" height="22" rx="4"/>
  <text class="fig-note" x="16" y="183">6 hyperparameters</text>
  <rect class="fig-box" id="workflow-s7" x="8" y="200" width="140" height="22" rx="4"/>
  <text class="fig-note" x="16" y="215">7 analyse mistakes</text>
  <rect class="fig-line workflow-after" id="workflow-use" x="8" y="244" width="140" height="22" rx="4"/>
  <text class="fig-note" x="16" y="259">then: use the model</text>
  <path class="fig-line" d="M78 30 V40" marker-end="url(#workflow-arrow)" data-to="workflow-s2"/>
  <path class="fig-line" d="M78 62 V72" marker-end="url(#workflow-arrow)" data-to="workflow-s3"/>
  <path class="fig-line" d="M78 94 V104" marker-end="url(#workflow-arrow)" data-to="workflow-s4"/>
  <path class="fig-line" d="M78 126 V136" marker-end="url(#workflow-arrow)" data-to="workflow-s5"/>
  <path class="fig-line" d="M78 158 V168" marker-end="url(#workflow-arrow)" data-to="workflow-s6"/>
  <path class="fig-line" d="M78 190 V200" marker-end="url(#workflow-arrow)" data-to="workflow-s7"/>
  <path class="fig-line" d="M78 222 V244" marker-end="url(#workflow-arrow)" data-to="workflow-use"/>
  <text class="fig-note" x="86" y="237">good enough</text>
  <path class="fig-line fig-focus" d="M148 208 H244 V147 H148" marker-end="url(#workflow-back)" data-to="workflow-s5"/>
  <path class="fig-line fig-focus" d="M148 216 H284 V83 H148" marker-end="url(#workflow-back)" data-to="workflow-s3"/>
  <text class="fig-text" x="160" y="141">train again</text>
  <text class="fig-text" x="160" y="77">fix the data</text>
</svg>
```

```html figure=split
<svg viewBox="0 0 300 212" role="img" aria-label="A bar for the labelled rows, cut into training 60 percent, validation 20 percent and test 20 percent. Inside a dashed box marked for each setting, such as k: the training set feeds a training run, which leads to a score on the validation set. After the loop, keep the best setting, then score it once on the test set, and report that score.">
  <style>.split-dash { stroke-dasharray: 4 3; } .split-head { fill: var(--accent); }</style>
  <defs>
    <marker id="split-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker>
    <marker id="split-on" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="split-head" d="M0 0 L8 4 L0 8 z"/></marker>
  </defs>
  <rect class="fig-box" x="8" y="22" width="170.4" height="24" data-value="60" data-dim="w"/>
  <text class="fig-text" x="93.2" y="16" text-anchor="middle">training</text>
  <text class="fig-note" x="93.2" y="38" text-anchor="middle">60%</text>
  <rect class="fig-box" x="178.4" y="22" width="56.8" height="24" data-value="20" data-dim="w"/>
  <text class="fig-text" x="206.8" y="16" text-anchor="middle">validation</text>
  <text class="fig-note" x="206.8" y="38" text-anchor="middle">20%</text>
  <rect class="fig-box fig-focus" x="235.2" y="22" width="56.8" height="24" data-value="20" data-dim="w"/>
  <text class="fig-text" x="263.6" y="16" text-anchor="middle">test</text>
  <text class="fig-note" x="263.6" y="38" text-anchor="middle">20%</text>
  <path class="fig-line" d="M178.4 22 V46 M235.2 22 V46"/>
  <rect class="fig-line split-dash" x="8" y="66" width="232" height="82" rx="4"/>
  <text class="fig-note" x="16" y="140">for each setting, such as k</text>
  <rect class="fig-box" id="split-train" x="20" y="86" width="110" height="24" rx="4"/>
  <text class="fig-note" x="75" y="102" text-anchor="middle">training run</text>
  <rect class="fig-box" id="split-score" x="164" y="86" width="68" height="24" rx="4"/>
  <text class="fig-note" x="198" y="102" text-anchor="middle">score</text>
  <path class="fig-line" d="M75 46 V86" marker-end="url(#split-arrow)" data-to="split-train"/>
  <path class="fig-line" d="M206.8 46 V86" marker-end="url(#split-arrow)" data-to="split-score"/>
  <path class="fig-line" d="M130 98 H164" marker-end="url(#split-arrow)" data-to="split-score"/>
  <rect class="fig-box" id="split-best" x="24" y="164" width="104" height="24" rx="4"/>
  <text class="fig-note" x="76" y="180" text-anchor="middle">keep the best</text>
  <path class="fig-line" d="M76 148 V164" marker-end="url(#split-arrow)" data-to="split-best"/>
  <rect class="fig-box fig-focus" id="split-once" x="212" y="164" width="80" height="24" rx="4"/>
  <text class="fig-text" x="252" y="180" text-anchor="middle">score once</text>
  <path class="fig-line fig-focus" d="M263.6 46 V164" marker-end="url(#split-on)" data-to="split-once"/>
  <path class="fig-line" d="M128 176 H212" marker-end="url(#split-arrow)" data-to="split-once"/>
  <text class="fig-note" x="292" y="204" text-anchor="end">report this score</text>
</svg>
```

```html figure=search
<svg viewBox="0 0 300 190" role="img" aria-label="Training and validation accuracy for four values of k, on one axis from 80 to 100 percent; each line runs from validation at its left end to training at its right end. k = 1: validation 84, training 100, the widest gap, marked overfitted. k = 3: 88 and 95. k = 5: 91 and 93; 91 is the best validation score, and k = 5 is kept. k = 7: 89 and 92. Below, k = 5 scored once on the test rows: 89.">
  <style>.search-on { fill: var(--accent); } .search-ring { fill: none; stroke: var(--accent); }</style>
  <path class="fig-line" d="M56 28 H266 M56 24 V32 M161 24 V32 M266 24 V32"/>
  <text class="fig-note" x="56" y="16" text-anchor="middle">80%</text>
  <text class="fig-note" x="161" y="16" text-anchor="middle">90%</text>
  <text class="fig-note" x="266" y="16" text-anchor="middle">100%</text>
  <text class="fig-note" x="8" y="48">left end: validation</text>
  <text class="fig-note" x="292" y="48" text-anchor="end">right end: training</text>
  <text class="fig-note" x="8" y="88">k = 1</text>
  <path class="fig-line" d="M98 84 H266 M98 80 V88 M266 80 V88"/>
  <text class="fig-text" x="93" y="88" text-anchor="end">84</text>
  <text class="fig-text" x="271" y="88">100</text>
  <text class="fig-note" x="182" y="76" text-anchor="middle">widest gap: overfitted</text>
  <text class="fig-note" x="8" y="110">k = 3</text>
  <path class="fig-line" d="M140 106 H213.5 M140 102 V110 M213.5 102 V110"/>
  <text class="fig-text" x="135" y="110" text-anchor="end">88</text>
  <text class="fig-text" x="218.5" y="110">95</text>
  <text class="fig-text search-on" x="8" y="132">k = 5</text>
  <path class="fig-line" d="M171.5 128 H192.5 M171.5 124 V132 M192.5 124 V132"/>
  <text class="fig-text search-on" x="166.5" y="132" text-anchor="end">91</text>
  <text class="fig-text" x="197.5" y="132">93</text>
  <rect class="search-ring" x="150.3" y="120" width="19.2" height="16" rx="3"/>
  <text class="fig-text search-on" x="220.7" y="132">kept</text>
  <text class="fig-note" x="8" y="154">k = 7</text>
  <path class="fig-line" d="M150.5 150 H182 M150.5 146 V154 M182 146 V154"/>
  <text class="fig-text" x="145.5" y="154" text-anchor="end">89</text>
  <text class="fig-text" x="187" y="154">92</text>
  <text class="fig-text" x="8" y="180">test rows</text>
  <path class="fig-line fig-focus" d="M150.5 171 V181"/>
  <text class="fig-text search-on" x="145.5" y="180" text-anchor="end">89</text>
  <text class="fig-note" x="156.5" y="180">k = 5, once</text>
</svg>
```

```html figure=line
<svg viewBox="0 0 300 194" role="img" aria-label="Axes with price going up and mileage x going right, and a made-up straight line. The line crosses the price axis at b, where x = 0. A step of 1 more unit of mileage along the line raises the price by w. Dots are the true prices of made-up cars. For one car the dot is its true price y, the ring on the line straight below it is its predicted price y-hat, and the line with end ticks between them is marked error.">
  <style>.line-dot { fill: var(--muted); } .line-on { fill: var(--accent); } .line-ring { fill: var(--bg); stroke: var(--accent); } .line-key { fill: var(--fg); }</style>
  <defs><marker id="line-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M36 168 V12" marker-end="url(#line-arrow)"/>
  <path class="fig-line" d="M36 168 H290" marker-end="url(#line-arrow)"/>
  <text class="fig-note" x="44" y="16">price</text>
  <text class="fig-note" x="290" y="186" text-anchor="end">mileage x</text>
  <text class="fig-note" x="36" y="186" text-anchor="middle">x = 0</text>
  <path class="fig-line" d="M36 140 L280 44"/>
  <path class="fig-line" d="M32 140 H36"/>
  <text class="fig-text line-on" x="28" y="144" text-anchor="end">b</text>
  <path class="fig-line fig-focus" d="M120 106.95 H170 V87.28"/>
  <text class="fig-note" x="145" y="120.95" text-anchor="middle">1 more unit</text>
  <text class="fig-text line-on" x="176" y="101.11">w</text>
  <circle class="line-dot" cx="70" cy="134" r="3"/>
  <circle class="line-dot" cx="100" cy="104" r="3"/>
  <circle class="line-dot" cx="200" cy="68" r="3"/>
  <circle class="line-dot" cx="270" cy="40" r="3"/>
  <path class="fig-line fig-focus" d="M240 80 V59.74 M236 80 H244 M236 59.74 H244"/>
  <circle class="line-key" cx="240" cy="80" r="3"/>
  <circle class="line-ring" cx="240" cy="59.74" r="3.5"/>
  <text class="fig-text" x="248" y="94">true y</text>
  <text class="fig-text" x="232" y="49.74" text-anchor="end">predicted ŷ</text>
  <text class="fig-note" x="248" y="73.87">error</text>
</svg>
```
