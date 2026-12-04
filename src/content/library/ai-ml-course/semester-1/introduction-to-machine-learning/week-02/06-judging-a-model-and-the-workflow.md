---
title: "[Draft] Judging a model, and the machine learning workflow"
date: 2026-10-31
description: "A model is judged by how often it is right and by whether a person can see why, and accuracy alone can make a model that learned nothing look good. Building a model is a loop of steps, with the data split three ways so that the final score can be trusted."
---

Before anyone relies on a trained model, two things are asked of it: how often its answers are right, and whether a person can see why it gave them. The two tend to work against each other, and the first, accuracy, can make a model that has learned nothing look good. Judging is also step 7 of the machine learning workflow, which runs from deciding whether to use machine learning at all to a final score on data the model has never seen. Splitting the data three ways before training is what makes that score trustworthy.

## Accuracy against interpretability

No one kind of model is best for every problem. Most of the effort in choosing one goes into deciding what you want to learn from the data, because that question decides which models are worth trying. Two qualities are then weighed against each other.

**Accuracy** is the share of a model's predictions that are correct: 80 right out of 100 is 80 percent. It was the performance measure P of week 1's handwriting and spam examples, and the word is also used loosely for how well a model performs. **Interpretability** is how easily a person can see why a model gave a particular answer.

```figure
readable
Four kinds of model, from easiest to read to hardest. The parts a person can read are in the accent: one slope, and one path of questions from the top box to an answer. In the forest, the arrow carries the trees' answers to the vote.
```

In linear regression the predicted price of a car changes by the same amount, the slope $w$, for each extra unit of mileage. A random forest builds each of its hundreds of trees from a different random sample of the data and combines their answers by a vote; with so many trees, the forest as a whole cannot be followed by hand. A deep neural network, a model built from many layers of simple connected units, gives no reason that a person can follow.

Before reading the chart below, guess where a method that is both accurate and easy to read would sit.

```figure
tradeoff
Methods placed by accuracy and interpretability, as on the lecture's chart, which is marked unscientific and opinionated: no experiment measured the positions. They run from the top left to the bottom right, and the random forest comes closest to the corner that is high on both. The chart puts nearest neighbours below the forest, although its vote can be shown to a person.
```

On hard problems the methods easiest to interpret tend to be the least accurate, and the most accurate the hardest to interpret. Where a method high on both exists for a problem, it is the one to choose; otherwise one quality is traded for the other. Neither axis has units, and on any one data set the order can change: on a small, simple table, a straight line can do as well as a deep network.

Nearest neighbours, which answers by a vote of the stored rows closest to a new one, is in [Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/); the other methods come in later weeks, and neural networks in a later subject.

### Black boxes

A model whose reasons cannot be seen is called a **black box**: you see what goes in and what comes out, and nothing of how one leads to the other. Deep neural networks are the usual example. A high score from a black box is harder to trust, for two reasons.

The first is that a model can be right for the wrong reason. In a 2016 experiment, an image classifier was trained to tell wolves from husky dogs. Guess what it learned before reading the last row.

```figure
wolves
In the training photos every wolf stands on snow, so the snow alone tells the two apart. Test photos of the same kind are all answered right, and a husky on snow is called a wolf.
```

An explanation method, which shows the part of a photo that a model relied on, found the snow; the researchers had chosen the photos that way on purpose, to see whether people would spot the flaw once the model's reasons were shown. A test set (rows held back from training, used only to score the model) of the same kind of photos scores such a model well, so with a black box nothing shows the flaw until it meets a husky in the snow.

The second reason is that in many jobs the reason is part of the answer. A system that refuses a loan, or blocks a sign-in as suspicious, will be asked why, by the customer or by an auditor, and there a slightly less accurate model whose answers can be explained is often the better choice. Where nobody will ask why, as in suggesting the next song to play, the more accurate model usually wins.

## When accuracy misleads

Class imbalance, one class of the label far more common than another, sets a trap that [When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) shows with 9,900 positive and 100 negative reviews. Here it is with 45 cats and 5 dogs. Work out the accuracy of a model that calls every animal a cat before reading the figure.

```figure
catsdogs
The same 50 animals twice: triangles are cats and squares are dogs, and a filled square is a dog the model missed. "Always cat" scores 90 percent and finds no dog. Finding one dog adds two points.
```

A rule that always gives the most common class is called a **majority-class baseline**. It never looks at an animal's features, and it scores exactly that class's share of the rows, here 90 percent, so a real model has to do well above 90 percent before its accuracy alone shows that it learned anything. The rarer the rare class, the higher the baseline:

| Data | Baseline | Rare cases found |
| --- | --- | --- |
| 45 cats, 5 dogs | 90% | none of the 5 dogs |
| 9,900 positive, 100 negative reviews | 99% | none of the 100 negative |
| 1 card payment in 50,000 is fraud | 99.998% | no fraud |

Counting the answers for each class shows what accuracy hides, as the confusion matrix did in week 1. The share of the dogs found, 0 of 5 and then 1 of 5, is the recall for dogs. **Precision** for dogs is the share of the animals called dogs that really are dogs: 1 of 1 for the second model. It falls when cats are wrongly called dogs, which are false positives. Later weeks teach precision properly, with the **F1 score**, which combines precision and recall into one number. Any of the three could replace accuracy on the horizontal axis of the chart above.

## The workflow

Building a model follows a series of steps called the machine learning workflow. In outline it has four stages: data, training, a model, and predictions. In practice it has seven steps, and the last one sends you back to an earlier one.

```figure
workflow
The seven steps; each arrow leads to what comes next. The workflow ends with step 7's score. If the results are good enough, the model then goes on to be used; if not, you usually go back to step 5 to train again, and sometimes to step 3 to fix the data.
```

Step 1 decides whether to use machine learning at all, with three checks: there is a pattern to find; the problem cannot be solved analytically, meaning with a known formula or with rules that can be written down; and there is data that shows the pattern. Whether an access token has expired is a comparison of two timestamps, so nobody should train a model for it. [Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) has more on when machine learning is the right choice.

Step 2 gathers the data. Step 3 cleans it, fixing the gaps, typing errors and odd values that real data has and putting it in the form the model expects, and looks at it before trusting it, which is exploratory data analysis. These two steps usually take most of the time.

Step 4 chooses three things: the kind of model, weighing the interpretability needed against the performance seen; how its mistakes are counted; and what keeps it simple. The **loss** counts the mistakes: one number for how wrong the model is on a set of rows, where smaller is better. **Regularization** is an extra penalty that keeps the model simple. Later weeks teach both.

Step 5, optimization, is the training itself: the search for the parameter values that make the loss as small as possible on the training rows. A parameter is a number the model learns, such as the slope of a line. Step 6 searches the **hyperparameters**, settings chosen before training that training does not change, such as the number of neighbours in k-nearest neighbours: it trains the model with several settings and keeps the best. Step 7 scores the model, and looks at which rows it gets wrong and why.

When the results are good enough, the model leaves the loop and is put to use. Otherwise you go back to step 5 when the training or the settings need more work, and to step 3 when the mistakes point at the data, such as wrongly typed labels or a kind of example that is missing. It works like debugging: run, look at what went wrong, change one thing, and run again. For a whole project, understanding the domain (what the data means, what is already known, what the goal is) comes before step 1, and deployment comes after step 7: putting the model to use, and retraining it as new data arrives ([Batch, mini-batch and online learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/)). When the goal or the data changes, the loop starts again from the top.

## Data, training and testing

Every machine learning problem has three parts:

1. Data representation: the data in a form a learning method can take, usually a table of features with a label.
2. Parameter optimization, which is training: finding the parameter values that fit the training data.
3. Model evaluation and selection, which is testing: scoring models on data they were not trained on, and choosing between them.

Training finds the parameters, and the hyperparameters are fixed before it starts. Three examples: the number of neighbours $k$ in k-nearest neighbours; the number of clusters $K$, which many clustering methods are given before they start ([Choosing a clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/)); and the depth of a decision tree, the greatest number of questions it may ask in a row.

Training runs once for one setting of the hyperparameters. Hyperparameter search runs training once per setting and compares the results, so it is an outer loop with a whole training run inside each turn. It is like choosing the size of a thread pool by running the same load test with 8, 16 and 32 threads and keeping the fastest: each load test is one training run.

The scores that compare settings must come from rows the model was not trained on, so before any training the labelled rows are shuffled and split into three sets.

```figure
split
One common split, and when each set is used. Other splits are used too, such as 70, 15 and 15. Inside the loop, each setting gets a whole training run on the training set and a score on the validation set. The test set waits until every choice has been made, and scores the chosen model once.
```

- The **training set** is what the model learns from: its parameters, or for k-nearest neighbours the stored rows.
- The **validation set** compares settings, or different kinds of model, each trained on the training set; the best is kept.
- The **test set** is held back until every choice has been made, then scores the chosen model once. That score is the one reported.

Doing well on data never seen in training is called **generalization**, and the test score estimates it.

### A worked search for k

Here is the search for $k$, with 1,000 labelled rows split 600, 200 and 200; the numbers are made up, but the pattern is typical. Before looking, decide which scores you would trust to pick $k$: those on the training rows, or those on the validation rows.

```figure
search
Each line runs from one setting's validation accuracy, at its left end, to its training accuracy, at its right end. The best validation score picks k = 5, and the model with k = 5 is then scored once on the 200 test rows.
```

The training scores would have picked $k = 1$, the worst of the four on new rows. With $k = 1$ every training row is its own nearest neighbour, so the model gets each one right by looking it up. A model that scores far better on its training rows than on rows it has not seen has **overfitted**: it has learned details of its own training data that do not carry over to new rows. The previous post shows overfitting as a boundary that bends round stray training samples.

The test score, 89 percent, is the one to report. It is a little below the best validation score of 91, and that is normal: the best of four scores on the same 200 validation rows is partly luck, and the test rows played no part in the choice. For the same reason the test set is used only once. If settings are changed until the test score looks good, the test set has become part of the choosing, and its score overstates how the model will do on new data. A test suite works the same way: once code has been changed over and over until it passes one suite, that suite no longer shows how the code behaves on other inputs.

## A worked case: car price from mileage

The steps can be followed through a very small job: predicting the price of a car from its mileage. Mileage here is fuel economy in kilometres per litre, as in [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), so a higher mileage can mean a higher price. The price is a number, so this is regression, a kind of supervised learning.

| Step | For the car prices |
| --- | --- |
| Objective | Predict price from mileage |
| Data | A survey, or past purchases |
| Preprocess | Mileage as the feature $x$, price as the label $y$; split into training and test sets |
| Explore | Plot price against mileage |
| Form of the model | A straight line: linear regression |
| Scoring | How far predictions are from true prices: the loss |
| Optimize | Find the line with the smallest loss |
| Evaluate | Score it on unseen cars: generalization |

Plain linear regression has no hyperparameters to tune, so this job needs no validation set. The data has four cars, with no units given.

| Car | Mileage ($x$) | Price ($y$) |
| --- | --- | --- |
| A | 9.8 | 10.48 |
| B | 9.12 | 1.75 |
| C | 9.5 | 6.95 |
| D | 10 | 2.51 |

Four rows are far too few to learn from, or to split; a real data set would hold hundreds of cars, and more features, such as age, make and condition. The table shows only the shape of the data: one feature and one label.

The model that comes out of this job is an equation, the simplest case of training that ends in one:

$$
\hat{y} = w x + b
$$

```figure
line
The parts of the equation, on a made-up line through made-up cars, not the four in the table. Each extra unit of mileage changes the predicted price by w, and b is the predicted price at x = 0. For one car, the dot is its true price y and the ring is the price the line predicts, ŷ; the gap between them is that car's error.
```

Here $x$ is the mileage and $\hat{y}$ the predicted price; the hat tells a prediction apart from the true price $y$. $w$ is the slope, and $b$ is called the intercept. Training chooses them to bring the line as close as possible to the training points, and the loss turns all the training cars' errors into one number. These two parameters are the whole model: a prediction is one multiplication and one addition. Later weeks teach linear regression in full, including how "as close as possible" is measured and how $w$ and $b$ are found.

## Tools

These methods are rarely written from scratch, because open source libraries provide them.

| Library | Language | What it has |
| --- | --- | --- |
| scikit-learn | Python | The classic methods: classification, regression, clustering, preprocessing, dimensionality reduction (turning many features into fewer), and tools for choosing between models |
| PyTorch | Python | Neural networks; started at Meta (then Facebook) |
| TensorFlow | Python | Neural networks; from Google |
| Weka | Java | The classic methods, run from menus, or called from Java code |

Weka is quick for trying a method, but its menus do the steps for you; in the Python libraries each step of the workflow is code you write and can read, so they are the better place to practise.

## What to remember

- Accuracy is the share of predictions that are correct; interpretability is how easily a person can see why a model answered as it did. On hard problems they tend to trade against each other, and the chart is an opinion.
- A black box can be right for the wrong reason, and cannot say why it answered.
- Compare any accuracy with the majority-class baseline, and count the answers for each class.
- The workflow loops from step 7 back to step 5 or step 3 until the results are good enough.
- Parameters are learned in training; hyperparameters are set before it. The validation set picks the settings, and the test set scores the final model once.

## Test yourself

1. A test set has 200 emails, of which 20 are spam. A filter marks every email as not spam. What is its accuracy, and how many spam emails does it catch?
2. A model scores 95 percent accuracy on a test set in which 95 percent of the rows belong to class A. What should you look at before calling it good?
3. Which of these are parameters and which are hyperparameters: the slope $w$ of a regression line, the number of neighbours $k$, the number of clusters $K$ given to a clustering method, and the intercept $b$?
4. You try ten values of $k$, keep the one with the best test score, and report that score. What is wrong, and what should you do instead?
5. Draw the seven steps of the workflow from memory, with the arrows that lead back. Then: in step 7, most of the model's mistakes are on rows whose labels were typed wrongly. Which step do you go back to?
6. A bank must be able to tell customers why a loan was refused. A small decision tree scores 88 percent and a deep neural network 91 percent. Which would you choose, and why?

> **Answers.**
>
> 1. It is right about the 180 genuine emails, so its accuracy is $180 / 200 = 0.9$, or 90 percent. It catches none of the 20 spam emails.
> 2. The answers on the other class: the confusion matrix, or the recall for class B. Always answering A would also score 95 percent, so the score alone says nothing.
> 3. $w$ and $b$ are parameters: training learns them. $k$ and $K$ are hyperparameters: they are chosen before training.
> 4. The test set has been used to choose, so the reported score is the best of ten tries on those rows and overstates how the model will do on new data. Choose $k$ on a validation set, then score the chosen model once on the test set.
> 5. Seven steps in order, with arrows from step 7 back to step 5 (train again) and to step 3 (fix the data), and on to using the model when the results are good enough. Go back to step 3: training again on wrong labels would learn the same mistakes.
> 6. Usually the decision tree. The bank has to give a reason for each refusal, and a tree's reason can be read off its questions. Three points of accuracy do not make up for answers that cannot be explained.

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
