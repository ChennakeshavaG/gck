---
title: "[Draft] Judging a model, and the machine learning workflow"
date: 2026-10-31
description: "A model is judged by how often it is right and by whether a person can see why, and accuracy alone can make a model that learned nothing look good. Building a model is a loop of steps, with the data split three ways so that the final score can be trusted."
---

A trained model has to be judged before anyone relies on it. Two things are asked of it first: how often its answers are right, and whether a person can see why it gave them. The two tend to work against each other, and the first, measured as accuracy, can make a model that has learned nothing look good. Judging is also one step of the machine learning workflow, the series of steps that runs from deciding whether to use machine learning at all to scoring the finished model on data it has never seen. To make that last score trustworthy, the data is split into three parts before training starts.

## Accuracy against interpretability

No one kind of model is best for every problem. Most of the effort in choosing one goes into deciding what you want to learn from the data, because that question decides which models are worth trying. Once it is settled, two qualities of a model are weighed against each other.

Accuracy is the share of a model's predictions that are correct, as [When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) defines it. For example, 80 correct predictions out of 100 is an accuracy of 80 percent. It is the performance measure P used for the handwriting and spam examples in [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), and the word is also used loosely to mean how well a model performs.

**Interpretability** is how easily a person can see why a model gave a particular answer. Methods differ widely in this:

- Linear regression fits a straight line through the data points, as in [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/). It is fully readable: the predicted price of a car changes by the same fixed amount for each extra unit of mileage, and that amount is one number you can look at.
- A small decision tree is readable too: you follow its yes or no questions from the top down to the answer.
- A random forest is hundreds of decision trees, each built from a different random sample of the data, whose answers are combined by a vote. Each tree can be read, but the forest as a whole cannot be followed by hand.
- A deep neural network, a model built from many layers of simple connected units, holds millions of numbers. It gives an answer, and no reason that a person can follow.

On hard problems, the methods that are easiest to interpret tend to be the least accurate, and the most accurate tend to be the hardest to interpret. A common chart places the main methods by these two qualities.

```figure
tradeoff
Methods placed by accuracy and interpretability. The positions are a rough opinion; no experiment measured them.
```

The methods run from the top left to the bottom right. Nothing sits in the top right corner, high on both. The random forest comes closest: highly accurate, and in the middle for interpretability. Where a method that is high on both exists for a problem, it is the one to choose; otherwise one quality is traded for the other.

Two warnings go with the chart. The positions are a general impression, and neither axis has units. And on any one data set the order can change: on a small, simple table, a straight line can do as well as a deep network. Nearest neighbours, which answers by a vote of the stored rows closest to a new one, is explained in [Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/). Linear regression, decision trees and random forests come in later weeks; neural networks belong to a later subject.

A model whose reasons cannot be seen is called a **black box**: you see what goes in and what comes out, and nothing of how one leads to the other. Deep neural networks are the usual example. A high score from a black box is harder to trust, for two reasons.

The first is that a model can be right for the wrong reason. In a 2016 experiment, an image classifier was trained to tell wolves from husky dogs, and an explanation method then showed what it relied on: the snow in the background. In its training photos the wolves stood on snow and the huskies did not. The researchers had chosen the photos that way on purpose, to see whether people would spot the flaw once the model's reasons were shown. A test set (rows held back from training, used only to score the model) taken from the same kind of photos would give such a model a good score too, so with a black box nothing would show the flaw until it met a husky in the snow.

The second is that in many jobs the reason is part of the answer. A system that refuses a loan or blocks a sign-in as suspicious will be asked why, by the customer or by an auditor. There, a slightly less accurate model whose answers can be explained is often the better choice.

So choosing a model means weighing how much its answers must be explained against how well it performs. Where nobody will ask why, as in suggesting the next song to play, the more accurate model usually wins.

## When accuracy misleads

Accuracy can make a model that has learned nothing look good. Data in which one class of the label is far more common than another has class imbalance, and [When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) shows the trap it sets with 9,900 positive and 100 negative reviews. Here it is again with 50 animals, 45 cats and 5 dogs, and a model that calls every one of them a cat. The model is right about all 45 cats and wrong about all 5 dogs, so its accuracy is $45 / 50 = 0.9$, or 90 percent. It has a high score and has not found a single dog.

Written as code, the model is one line:

```java
// Scores 90 percent on 45 cats and 5 dogs.
static String predict(double[] features) {
  return "cat"; // the features are never read
}
```

Such a model predicts nothing about any animal: it gives the same answer whatever it is shown. A rule that always gives the most common class is called a **majority-class baseline**, and it scores exactly that class's share of the rows. On this data the baseline already scores 90 percent, so a real model has to do well above 90 percent before its accuracy alone shows that it has learned anything.

The gap grows as the rare class gets rarer. If one card payment in 50,000 is fraud, a model that never says "fraud" is right about 49,999 payments in 50,000. That is 99.998 percent accuracy, and it catches no fraud at all.

Counting the answers for each class shows the problem. A confusion matrix, as in [When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/), counts for each actual class how many rows the model put in each class. For the model that always says cat:

| Actual class | Model says cat | Model says dog |
| --- | --- | --- |
| Cat | 45 | 0 |
| Dog | 5 | 0 |

The whole "Model says dog" column is empty: the model never gives the rare class. Its recall for dogs, the share of the dogs that it labels correctly, is $0 / 5 = 0$. Compare it with a model that calls 49 animals cats and one animal a dog, and is right about that dog:

| | Always says cat | 49 cats and one dog |
| --- | --- | --- |
| Cats labelled correctly | 45 of 45 | 45 of 45 |
| Dogs labelled correctly | 0 of 5 | 1 of 5 |
| Accuracy | 90 percent | 92 percent |
| Recall for dogs | 0 | 0.2 |

The second model at least finds a dog, yet its accuracy rises only from 90 to 92 percent. Its recall for dogs, 0.2, shows that it still misses four dogs in five.

Recall looks only at the real dogs. A second measure, **precision** for dogs, is the share of the animals called dogs that really are dogs, so it falls when cats are wrongly called dogs: false positives, in the words of [Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/). Later weeks teach both properly, together with the **F1 score**, which combines them into one number.

Recall, precision or the F1 score could take the place of accuracy on the horizontal axis of the chart above.

## The workflow

Building a model follows a series of steps called the machine learning workflow. In outline it has four stages: data, training, a model, and predictions. In practice it has seven steps, and the last one sends you back to an earlier one.

```figure
workflow
The workflow. When the results are not good enough, step 7 usually sends you back to step 5 to train again, and sometimes back to step 3 to fix the data.
```

1. Decide whether machine learning should be used on the problem at all. There are three checks: there must be a pattern to find; the problem must not be solvable analytically, meaning with a known formula or with rules that can be written down; and there must be data that shows the pattern. Whether an access token has expired, for example, is a comparison of two timestamps, and nobody should train a model for it. [Where machine learning is used](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/02-where-machine-learning-is-used/) covers when machine learning is the right choice.
2. Gather and organize the data: past records, logs, surveys, wherever the examples are.
3. Preprocess, clean and visualize. Real data has gaps, typing errors and odd values. This step fixes what can be fixed and puts the data in the form the model expects. It also means looking at the data before trusting it, which is exploratory data analysis, explained in [When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/).
4. Choose a model: which kind (a straight line, a decision tree, nearest neighbours), how its mistakes will be counted, and what keeps it simple. The kind is chosen by weighing the interpretability needed against the performance seen, as in the chart above. The number that counts the mistakes is called the **loss**: one number for how wrong the model is on a set of rows, where smaller is better. Training makes it small on the training rows. An extra penalty that keeps the model simple is called **regularization**. Later weeks teach both.
5. Optimization, which is the training itself: the search for the values of the model's parameters that make the loss as small as possible. A parameter is a number the model learns in training, such as the slope of a line; [Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) introduces them.
6. Hyperparameter search. A **hyperparameter** is a setting chosen before training, which training does not change, such as the number of neighbours in k-nearest neighbours. This step trains the model with several settings and keeps the best.
7. Analyse the performance and the mistakes: score the model, and look at which rows it gets wrong and why.

Steps 2 and 3 make the data ready for a model, and they usually take most of the time, as [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) says.

The workflow is a loop. If the results are good enough, the model goes on to be used on new data. If not, you go back: to step 5 when the training or the settings need more work, or to step 3 when the mistakes point at the data itself, such as wrongly typed labels or a kind of example that is missing. It works like debugging: run, look at what went wrong, change one thing, and run again.

The same loop is often drawn for a whole project, with a step before and a step after. Before step 1 comes understanding the domain: what the data means, what is already known about it, and what the goal is. After step 7 comes deployment, putting the model to use, and later retraining it as new data arrives, which [Batch, mini-batch and online learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/) describes. When the goal or the data changes, the loop starts again from the top.

## Data, training and testing

Every machine learning problem has three parts:

1. Data representation: the data in a form a learning method can take, usually a table of features with a label, as in [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/).
2. Parameter optimization, which is training: finding the parameter values that fit the training data.
3. Model evaluation and selection, which is testing: scoring models on data they were not trained on, and choosing between them.

### Parameters and hyperparameters

Three examples of hyperparameters, each fixed before training starts:

- the number of neighbours $k$ in k-nearest neighbours;
- the number of clusters $K$, which many clustering methods are given before they start, as [Choosing a clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/) shows;
- the depth of a decision tree: the greatest number of questions it may ask in a row.

Training, also called parameter optimization, runs once for one fixed setting of the hyperparameters. Hyperparameter search runs training many times, once per setting, and compares the results. So hyperparameter search is an outer loop, with a whole training run inside each turn of it.

It is like choosing the size of a thread pool. Nobody can work out the best size from first principles, so you run the same load test with 8, 16 and 32 threads and keep the fastest. Each load test is one training run, and the comparison between them is the hyperparameter search.

### Training, validation and test sets

Comparing settings needs scores, and the scores must come from rows the model was not trained on. So before any training the labelled rows are shuffled and split into three sets:

- The **training set** is what the model learns from: its parameters, or for k-nearest neighbours the stored rows.
- The **validation set** is used to compare settings, or different kinds of model. Each candidate is trained on the training set and scored on the validation set, and the best is kept.
- The **test set** is held back until every choice has been made. The chosen model is scored on it once, and that score is the one reported.

```figure
split
A common split: 60 percent of the rows to train on, 20 to compare settings, and 20 kept back for one final score.
```

Doing well on data never seen in training is called **generalization**. The test score estimates how well the chosen model generalizes.

Here is the search for $k$ in k-nearest neighbours, with 1,000 labelled rows split 600, 200 and 200. The numbers are made up, but the pattern is typical:

| $k$ | Training accuracy | Validation accuracy |
| --- | --- | --- |
| 1 | 100% | 84% |
| 3 | 95% | 88% |
| 5 | 93% | 91% |
| 7 | 92% | 89% |

The validation column picks $k = 5$. The model with $k = 5$ is then scored once on the 200 test rows, at 89 percent say, and 89 percent is the figure to report.

The training column would have picked $k = 1$, the worst of the four on new rows. With $k = 1$ every training row is its own nearest neighbour, so the model gets each one right by looking it up. A model that scores far better on its training rows than on rows it has not seen has overfitted: it has learned details of its own training data that do not carry over to new rows. [Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) shows overfitting as a boundary that bends round every training point.

The test score of 89 percent is a little below the best validation score of 91 percent, and that is normal. Four settings were tried on the same 200 validation rows, and the best of four scores is partly luck: the setting that won did especially well on those particular rows. The test rows played no part in the choice, so their score carries no such luck.

The same reasoning is why the test set is used only once. If settings are changed again and again until the test score looks good, the test set has become part of the choosing, and its score overstates how the model will do on new data. The test set plays the part of tests that the code was not written from. Once code has been changed over and over until one particular suite passes, that suite no longer shows how the code behaves on other inputs.

## A worked case: car price from mileage

The steps can be followed through a very small job: predicting the price of a car from its mileage. The price is a number, so this is regression, a kind of supervised learning ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)).

| Step | For the car prices |
| --- | --- |
| Define the objective | Predict a car's price from its mileage |
| Gather the data | A survey, or records of past purchases |
| Preprocess | Keep the two columns needed, mileage as the feature $x$ and price as the label $y$, and split the rows into a training set and a test set |
| Explore | Plot price against mileage and look at the plot |
| Choose the form of the model | Linear regression: a straight line through the points |
| Decide how performance is scored | One number for how far the line's predictions are from the true prices: the loss of step 4 |
| Optimize | Find the line that makes that number as small as possible |
| Evaluate on the test set | Score the line on cars it has never seen, to see how well it generalizes |

Plain linear regression has no hyperparameters to tune, so this job needs no validation set.

The data has four cars. The units are not given.

| Car | Mileage ($x$) | Price ($y$) |
| --- | --- | --- |
| A | 9.8 | 10.48 |
| B | 9.12 | 1.75 |
| C | 9.5 | 6.95 |
| D | 10 | 2.51 |

Four rows are far too few to learn from, and too few to split into a training set and a test set. A real data set would hold hundreds of cars, and a real price model would use more features, such as the car's age, make and condition. The table only shows the shape of the data: one feature and one label.

The model that comes out of this job is an equation, and it is the simplest case of training that ends in one:

$$
\hat{y} = w x + b
$$

- $x$ is the mileage of a car.
- $\hat{y}$ is the price the model predicts for it. The hat marks a prediction, to tell it apart from the true price $y$.
- $w$ is the slope of the line: how much the predicted price changes for each extra unit of mileage.
- $b$ is where the line crosses the price axis, called the intercept: the predicted price at $x = 0$.

Training chooses $w$ and $b$ so that the line passes as close as possible to the training points. These two numbers are the model's parameters, and once they are known the model is complete: predicting a price is one multiplication and one addition. Linear regression is the first method that later weeks teach in full, including how "as close as possible" is measured and how $w$ and $b$ are found.

## Tools

These methods are rarely written from scratch, because open source libraries provide them. scikit-learn, in Python, has the classic methods: classification, regression, clustering, preprocessing, dimensionality reduction (turning many features into fewer, as [Choosing a clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/) describes), and tools for choosing between models. PyTorch, started at Meta (then Facebook), and TensorFlow, from Google, are Python libraries for neural networks. Weka is a Java program that runs the classic methods from menus, and it can also be called from Java code. It is quick for trying a method, but its menus do the steps for you, so the Python libraries are the better place to practise: there each step of the workflow is code you write and can read.

## What to remember

- Accuracy is the share of predictions that are correct. Interpretability is how easily a person can see why a model gave an answer. On hard problems the two tend to trade against each other, and the chart that shows this is an opinion.
- A black box can be right for the wrong reason, and it cannot explain an answer to someone who asks why.
- When one class is rare, accuracy misleads: a model that calls all 50 animals cats scores 90 percent on 45 cats and 5 dogs, and finds no dog. Compare any accuracy with the majority-class baseline, and count the answers for each class in a confusion matrix.
- Recall for dogs is the share of the dogs labelled correctly. Precision for dogs is the share of the animals called dogs that really are dogs. The F1 score combines the two; later weeks teach all three.
- The workflow: decide whether to use machine learning, gather the data, clean it and look at it, choose the model, train it (optimization), search the hyperparameters, and analyse the mistakes. Then go back to step 5 or step 3, or put the model to use.
- Parameters are learned in training. Hyperparameters are set before it, and searching them means training many times.
- The training set fits the parameters, the validation set compares settings, and the test set gives one final score. A test set that has been used for choosing no longer measures generalization.
- Every machine learning problem has three parts: data, training and testing.

## Test yourself

1. A test set has 200 emails, of which 20 are spam. A filter marks every email as not spam. What is its accuracy, and how many spam emails does it catch?
2. A model scores 95 percent accuracy on a test set in which 95 percent of the rows belong to class A. What should you look at before calling it good?
3. Which of these are parameters and which are hyperparameters: the slope $w$ of a regression line, the number of neighbours $k$, the number of clusters $K$ given to a clustering method, and the intercept $b$?
4. You try ten values of $k$, keep the one with the best test score, and report that score. What is wrong, and what should you do instead?
5. In step 7, most of the model's mistakes are on rows whose labels were typed wrongly. Which step do you go back to?
6. A bank must be able to tell customers why a loan was refused. A small decision tree scores 88 percent and a deep neural network 91 percent. Which would you choose, and why?

> **Answers.**
>
> 1. It is right about the 180 genuine emails, so its accuracy is $180 / 200 = 0.9$, or 90 percent. It catches none of the 20 spam emails.
> 2. The answers on the other class: the confusion matrix, or the recall for class B. Always answering A would also score 95 percent, so the score alone says nothing.
> 3. $w$ and $b$ are parameters: training learns them. $k$ and $K$ are hyperparameters: they are chosen before training.
> 4. The test set has been used to choose, so the reported score is the best of ten tries on those rows and overstates how the model will do on new data. Choose $k$ on a validation set, then score the chosen model once on the test set.
> 5. Step 3, to fix the data. Training again on wrong labels would learn the same mistakes.
> 6. Usually the decision tree. The bank has to give a reason for each refusal, and a tree's reason can be read off its questions. Three points of accuracy do not make up for answers that cannot be explained.

## Figures

```html figure=tradeoff
<svg viewBox="0 0 360 230" role="img" aria-label="A chart with accuracy rising from left to right and interpretability rising from bottom to top, split into four quarters by dashed lines. Linear regression sits at the top left, a decision tree a little lower and further right, nearest neighbours just below the middle, a random forest just above the middle on the right, and a deep neural network at the bottom right. The top right corner, high on both, is empty.">
  <style>
    .tradeoff-point { fill: var(--accent); }
    .tradeoff-dash { stroke-dasharray: 3 4; }
  </style>
  <defs>
    <marker id="tradeoff-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <path class="fig-line" d="M24 206 V14" marker-end="url(#tradeoff-arrow)"/>
  <path class="fig-line" d="M24 206 H350" marker-end="url(#tradeoff-arrow)"/>
  <path class="fig-line tradeoff-dash" d="M187 24 V206 M24 110 H344"/>
  <text class="fig-note" x="32" y="16">interpretability</text>
  <text class="fig-note" x="350" y="224" text-anchor="end">accuracy</text>
  <text class="fig-note" x="344" y="36" text-anchor="end">nothing is high on both</text>
  <circle class="tradeoff-point" cx="48" cy="44" r="4"/>
  <text class="fig-text" x="58" y="48">linear regression</text>
  <circle class="tradeoff-point" cx="145" cy="74" r="4"/>
  <text class="fig-text" x="137" y="78" text-anchor="end">decision tree</text>
  <circle class="tradeoff-point" cx="300" cy="98" r="4"/>
  <text class="fig-text" x="292" y="102" text-anchor="end">random forest</text>
  <circle class="tradeoff-point" cx="165" cy="130" r="4"/>
  <text class="fig-text" x="157" y="134" text-anchor="end">nearest neighbours</text>
  <circle class="tradeoff-point" cx="334" cy="188" r="4"/>
  <text class="fig-text" x="326" y="192" text-anchor="end">deep neural network</text>
</svg>
```

```html figure=workflow
<svg viewBox="0 0 360 320" role="img" aria-label="Seven steps in a column: decide whether to use machine learning; gather and organize data; preprocess, clean and visualize; choose the model; optimization, which is the training; hyperparameter search; analyse results and mistakes. From step 7 an arrow marked good enough leads down to using the model on new data. A solid arrow marked train again leads from step 7 back to step 5, and a dashed arrow marked fix the data leads from step 7 back to step 3.">
  <style>
    .workflow-dash { stroke-dasharray: 4 3; }
  </style>
  <defs>
    <marker id="workflow-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <rect class="fig-box" x="10" y="8" width="230" height="28" rx="4"/>
  <text class="fig-text" x="20" y="26">1 Use machine learning at all?</text>
  <rect class="fig-box" x="10" y="46" width="230" height="28" rx="4"/>
  <text class="fig-text" x="20" y="64">2 Gather and organize data</text>
  <rect class="fig-box" x="10" y="84" width="230" height="28" rx="4"/>
  <text class="fig-text" x="20" y="102">3 Preprocess, clean, visualize</text>
  <rect class="fig-box" x="10" y="122" width="230" height="28" rx="4"/>
  <text class="fig-text" x="20" y="140">4 Choose the model</text>
  <rect class="fig-box fig-focus" x="10" y="160" width="230" height="28" rx="4"/>
  <text class="fig-text" x="20" y="178">5 Optimization (the training)</text>
  <rect class="fig-box" x="10" y="198" width="230" height="28" rx="4"/>
  <text class="fig-text" x="20" y="216">6 Hyperparameter search</text>
  <rect class="fig-box" x="10" y="236" width="230" height="28" rx="4"/>
  <text class="fig-text" x="20" y="254">7 Analyse results and mistakes</text>
  <rect class="fig-box" x="10" y="284" width="230" height="28" rx="4"/>
  <text class="fig-text" x="20" y="302">Use the model on new data</text>
  <path class="fig-line" d="M125 36 V44" marker-end="url(#workflow-arrow)"/>
  <path class="fig-line" d="M125 74 V82" marker-end="url(#workflow-arrow)"/>
  <path class="fig-line" d="M125 112 V120" marker-end="url(#workflow-arrow)"/>
  <path class="fig-line" d="M125 150 V158" marker-end="url(#workflow-arrow)"/>
  <path class="fig-line" d="M125 188 V196" marker-end="url(#workflow-arrow)"/>
  <path class="fig-line" d="M125 226 V234" marker-end="url(#workflow-arrow)"/>
  <path class="fig-line" d="M125 264 V282" marker-end="url(#workflow-arrow)"/>
  <text class="fig-note" x="133" y="277">good enough</text>
  <path class="fig-line fig-focus" d="M240 246 H258 V174 H243" marker-end="url(#workflow-arrow)"/>
  <path class="fig-line workflow-dash" d="M240 256 H340 V98 H243" marker-end="url(#workflow-arrow)"/>
  <text class="fig-note" x="262" y="186">train again</text>
  <text class="fig-note" x="256" y="92">fix the data</text>
</svg>
```

```html figure=split
<svg viewBox="0 0 360 112" role="img" aria-label="A bar standing for all the labelled rows, cut into three parts: 60 percent training, which fits the parameters; 20 percent validation, which compares settings; and 20 percent test, which gives one final score.">
  <text class="fig-note" x="10" y="16">all the labelled rows, shuffled</text>
  <rect class="fig-box" x="10" y="26" width="204" height="28"/>
  <rect class="fig-box" x="214" y="26" width="68" height="28"/>
  <rect class="fig-box fig-focus" x="282" y="26" width="68" height="28"/>
  <text class="fig-text" x="112" y="44" text-anchor="middle">60%</text>
  <text class="fig-text" x="248" y="44" text-anchor="middle">20%</text>
  <text class="fig-text" x="316" y="44" text-anchor="middle">20%</text>
  <text class="fig-text" x="112" y="74" text-anchor="middle">training</text>
  <text class="fig-text" x="248" y="74" text-anchor="middle">validation</text>
  <text class="fig-text" x="316" y="74" text-anchor="middle">test</text>
  <text class="fig-note" x="112" y="90" text-anchor="middle">fits the parameters</text>
  <text class="fig-note" x="248" y="90" text-anchor="middle">compares</text>
  <text class="fig-note" x="248" y="104" text-anchor="middle">settings</text>
  <text class="fig-note" x="316" y="90" text-anchor="middle">one final</text>
  <text class="fig-note" x="316" y="104" text-anchor="middle">score</text>
</svg>
```
