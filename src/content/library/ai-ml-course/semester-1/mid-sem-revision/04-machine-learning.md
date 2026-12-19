---
title: "Machine Learning: what the mid-sem asks"
date: 2026-12-19
description: "The Machine Learning topics that past mid-sem papers ask most often, with where to learn each one and a practice question with a worked answer."
---

The Machine Learning mid-sem is on 3 January 2027. It covers lecture sessions 1 to 8, and anything taught in those sessions can be asked. The topics below are ranked by how often they came up in 8 past mid-sem papers, from 2022-23 to January 2026. A topic's count is the number of papers that asked it: "asked in 6 of 8" means six of the eight papers had at least one question part on it.

Some answer keys in circulation have errors. One key, for example, gives an information gain of 0.833 where the data in the question gives 0.5. Work every answer yourself and check the arithmetic before trusting a key.

## The usual paper

The test is closed book, lasts 2 hours and counts for 30% of the course. Recent papers have 5 or 6 questions for about 30 marks. The course's sample paper sets one question each on the introduction, the machine learning workflow (preparing data, training and testing), linear regression, linear classification, evaluation measures and decision trees, at 4 to 8 marks each. Most long questions mix a calculation with short explanations: work out a number, then say what it means or what you would change.

## Must practise

Seven topics were asked in 6 or more of the 8 papers.

### Decision trees: entropy and information gain

Asked in 8 of 8 papers, usually 4 to 8 marks.

The entropy of a set of rows measures how mixed its classes are: $H = -\sum_i p_i \log_2 p_i$, where $p_i$ is the share of rows in class $i$. A set with one class has entropy 0; a set split evenly between two classes has entropy 1. The information gain of an attribute is the entropy of a set minus the weighted average entropy of the subsets that the attribute splits it into. ID3, the method taught for building a tree, puts the attribute with the largest gain at the root and repeats the same choice inside each branch.

The usual questions:

- From a table of 8 to 15 rows: the entropy of the class, the gain of two or three attributes, and the attribute at the root.
- From class counts only, with no table: the entropy of a node and of its two children after a split, the gain, and whether the split is worth making.
- One branch of a tree: its entropy, whether it is pure (one class only), which attribute to split it on next, and the class of a new row by majority vote.
- Entropy on its own: the bits needed for a number of equally likely classes, or the entropy of an even against a skewed distribution.
- Short answers: why information gain favours attributes with many distinct values (the gain ratio, which divides the gain by the entropy of the split itself, corrects this), and why a tree must not be judged on its training data.

Where to learn it: Not in the Library yet (later in sessions 1 to 8).

**Practice.** A bike-share company records whether each hired bike came back late.

| Weather | Day | Rider | Late |
| --- | --- | --- | --- |
| Sunny | Weekend | Casual | Yes |
| Rainy | Weekday | Member | No |
| Sunny | Weekday | Casual | No |
| Cloudy | Weekday | Member | No |
| Sunny | Weekend | Casual | Yes |
| Sunny | Weekday | Member | No |
| Rainy | Weekend | Casual | Yes |
| Cloudy | Weekday | Casual | Yes |
| Rainy | Weekday | Member | No |
| Cloudy | Weekday | Member | No |

1. Find the entropy of Late, to 3 decimals.
2. Find the information gain of Weather, Day and Rider. Which attribute does ID3 put at the root?
3. Find the entropy of the Casual branch. Is it pure? Which of Weather and Day should split it next?
4. Classify a new ride: Rainy, Weekday, Member.
5. Suppose the table also had a Ride column that numbers the rows 1 to 10. A split on Ride would leave one row in every subset, so its gain would be the largest possible. Why is Ride still a bad attribute?

> **Answers.**
>
> 1. 4 rides are late and 6 are not: $H$ is $-0.4 \log_2 0.4$ minus $0.6 \log_2 0.6$, which is $0.971$.
> 2. The subsets: Weather gives Sunny (2 late of 4, $H = 1$), Rainy and Cloudy (1 late of 3 each, $H = 0.918$). Day gives Weekend (3 of 3, $H = 0$) and Weekday (1 of 7, $H = 0.592$). Rider gives Casual (4 of 5, $H = 0.722$) and Member (0 of 5, $H = 0$).
>
> $$
> \begin{aligned}
> G(\text{Weather}) &= 0.971 - [0.4(1) + 0.6(0.918)] = 0.020 \\
> G(\text{Day}) &= 0.971 - [0.3(0) + 0.7(0.592)] = 0.557 \\
> G(\text{Rider}) &= 0.971 - [0.5(0.722) + 0.5(0)] = 0.610
> \end{aligned}
> $$
>
> Rider has the largest gain, so it goes at the root.
>
> 3. The Casual branch has 4 late rides of 5, so $H = 0.722$ and it is not pure. Inside it, Day gives Weekend (3 of 3) and Weekday (1 of 2, $H = 1$): $G = 0.722 - 0.4(1) = 0.322$. Weather gives Sunny (2 of 3, $H = 0.918$) and one row each of Rainy and Cloudy: $G$ is $0.722 - 0.6(0.918)$, or $0.171$. Split on Day next.
> 4. The Member branch is pure: all 5 member rides were on time. The new ride is predicted not late.
> 5. Each value of Ride occurs once, so a split on it only memorises the training rows and cannot classify a new ride. This is the bias of information gain towards attributes with many values.

### Regularization: ridge, lasso and lambda

Asked in 7 of 8 papers, usually 1 to 4 marks.

Regularization adds a penalty for large weights to the cost function, so the model follows its training rows less closely. The strength of the penalty is $\lambda$ (lambda), chosen before training.

The usual questions:

- Which penalty shrinks weights without making them zero (ridge) and which sets some to zero and so selects features (lasso).
- Write the cost function of each.
- Whether to raise or lower $\lambda$ for a model that underfits or overfits, often as a true or false statement.
- Less often, the ridge update for gradient descent and one step by hand.

Where to learn it: [Regularization, and ridge regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/), [Lasso, elastic net, and choosing a penalty](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/), [The L1 and L2 norms, in depth](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/10-l1-and-l2-norms-in-depth/) and [Ridge and Lasso in practice](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04-webinar/05-ridge-and-lasso-in-practice/).

**Practice.**

1. Write the cost function of ridge regression and of lasso regression for a linear model with $d$ features.
2. A model has $\theta_0 = 1$, $\theta_1 = 3$ and $\theta_2 = -2$, and the squared-error part of its cost is 2.0. With $\lambda = 0.5$, find the ridge cost, using the penalty $\frac{\lambda}{2}\sum_{j \ge 1} \theta_j^2$, and the lasso cost, using $\lambda \sum_{j \ge 1} |\theta_j|$.
3. With $\lambda = 0.01$ a model has a training error of 0.03 and a validation error of 0.41. Should $\lambda$ go up or down?
4. True or false: with a very large $\lambda$, a ridge model predicts close to the mean of $y$ for every row.
5. A dataset has 40 features, and only about 6 of them are thought to affect the target. Ridge or lasso?

> **Answers.**
>
> 1. With $h_\theta(x^{(i)})$ the prediction for row $i$ of $n$:
>
> $$
> \begin{aligned}
> J_{\text{ridge}} &= \frac{1}{2n}\sum_{i=1}^{n}\left(h_\theta(x^{(i)}) - y^{(i)}\right)^2 + \frac{\lambda}{2}\sum_{j=1}^{d}\theta_j^2 \\
> J_{\text{lasso}} &= \frac{1}{2n}\sum_{i=1}^{n}\left(h_\theta(x^{(i)}) - y^{(i)}\right)^2 + \lambda\sum_{j=1}^{d}|\theta_j|
> \end{aligned}
> $$
>
> Both sums start at $j = 1$: the intercept $\theta_0$ is not penalised.
>
> 2. Ridge: $2.0 + 0.25(9 + 4) = 5.25$. Lasso: $2.0 + 0.5(3 + 2) = 4.5$. $\theta_0$ is left out of both penalties.
> 3. The large gap between the two errors means the model overfits. Raise $\lambda$.
> 4. True. Every weight is pushed towards 0, which leaves only $\theta_0$, and the best constant prediction is the mean of $y$.
> 5. Lasso. It can set the weights of the unhelpful features to exactly 0; ridge only makes them small.

### Logistic regression

Asked in 7 of 8 papers, usually 1 to 6 marks.

Logistic regression gives the probability of class 1 as $p = \sigma(\theta^T x)$, where $\sigma(z) = 1/(1 + e^{-z})$ is the sigmoid function, which squeezes any number into the range 0 to 1. The log loss for one row with true class $y$ is $-[y \ln p + (1 - y)\ln(1 - p)]$, with natural logarithms.

The usual questions:

- The sigmoid, and how a larger weight makes it steeper.
- The link between the weights and the log-odds: $\ln \frac{p}{1-p} = \theta^T x$.
- The predicted probability for one row, and the log loss for given weights.
- Whether one large weight decides the class on its own (it does not), and why weights grow very large without a penalty.
- One gradient descent update of the weights by hand.

Where to learn it: Not in the Library yet (later in sessions 1 to 8).

**Practice.** A model predicts whether a student passes a quiz from $x_1$, the hours of study, and $x_2$, the practice tests taken. Its weights are $\theta_0 = -3$, $\theta_1 = 0.5$ and $\theta_2 = 1$. It predicts a pass when the probability is 0.5 or more.

1. Find the probability of a pass for a student with 6 hours and 1 practice test, and the predicted class.
2. Find this student's log-odds and odds. By what factor do the odds change with each extra hour of study?
3. The student failed ($y = 0$). Find the log loss for this row.
4. Do one step of gradient descent on this row alone, with learning rate $\alpha = 0.1$. Find the new weights and the new probability.
5. $\theta_2$ is the largest weight. Is a student who took one practice test always predicted to pass?

> **Answers.**
>
> 1. $z = -3 + 0.5(6) + 1(1) = 1$, so $p = 1/(1 + e^{-1}) = 0.731$. Predicted: pass.
> 2. The log-odds is $z = 1$. The odds are $e^1 = 2.718$ (the same as $0.731 / 0.269$). Each extra hour adds 0.5 to the log-odds, so it multiplies the odds by $e^{0.5} = 1.649$.
> 3. $-\ln(1 - 0.731)$ is $-\ln 0.269$, or $1.313$.
> 4. The gradient for weight $j$ is $(p - y)\,x_j = 0.731\,x_j$, with $x_0 = 1$:
>
> $$
> \begin{aligned}
> \theta_0 &= -3 - 0.1(0.731)(1) = -3.0731 \\
> \theta_1 &= 0.5 - 0.1(0.731)(6) = 0.0614 \\
> \theta_2 &= 1 - 0.1(0.731)(1) = 0.9269
> \end{aligned}
> $$
>
> Now $z$ is $-3.0731$ plus $0.0614(6)$ plus $0.9269$, which is $-1.778$, and $p = 0.145$. The log loss falls from 1.313 to 0.156.
>
> 5. No. The class depends on the whole of $z$. With 2 hours and 1 test, $z = -3 + 1 + 1 = -1$ and $p = 0.269$: predicted fail.

### Classification metrics

Asked in 7 of 8 papers, usually about 5 marks.

A confusion matrix counts true positives (TP), false positives (FP), false negatives (FN) and true negatives (TN). Precision is $\text{TP}/(\text{TP} + \text{FP})$, the share of rows predicted positive that are positive. Recall is $\text{TP}/(\text{TP} + \text{FN})$, the share of positive rows that the model finds. F1 is the harmonic mean of the two, $2PR/(P + R)$ for precision $P$ and recall $R$, and specificity is $\text{TN}/(\text{TN} + \text{FP})$.

The usual questions:

- Build a 2x2 confusion matrix from a short story, or from predicted probabilities and a threshold of 0.5.
- Find precision, recall, F1, and sometimes specificity or accuracy, often for both classes.
- Say which metric suits the case, and when precision matters more than recall or the reverse.
- Explain why accuracy misleads when one class is rare.
- Say what moving the threshold does, or find the total cost of the errors.

Where to learn it: in part in [When the training data is wrong](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) (the confusion matrix, recall and class imbalance) and [Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) (precision, recall and F1). A full treatment is not in the Library yet (later in sessions 1 to 8).

**Practice.** A factory's model checks 200 parts for faults. 25 of the parts are faulty. The model flags 30 parts, and 20 of the flagged parts are faulty.

1. Build the confusion matrix, with "faulty" as the positive class.
2. Find the accuracy, precision, recall, F1 and specificity.
3. What accuracy would a model get that never flags anything? What does that say about accuracy here?
4. A missed faulty part costs 400 rupees and a needless check of a good part costs 40 rupees. Find the total cost of the errors. Should the threshold go up or down?

> **Answers.**
>
> 1. TP = 20, FP = $30 - 20 = 10$, FN = $25 - 20 = 5$, TN = $200 - 35 = 165$.
> 2. Accuracy $= 185/200 = 0.925$. Precision $= 20/30 = 0.667$. Recall $= 20/25 = 0.800$. F1 is $2(0.667)(0.800)$ divided by $0.667 + 0.800$, which is $0.727$. Specificity $= 165/175 = 0.943$.
> 3. $175/200 = 0.875$, with a recall of 0. A model that finds no faulty part still scores high, so accuracy says little when faults are rare. Recall and precision say more.
> 4. $5 \times 400 + 10 \times 40 = 2{,}400$ rupees. A miss costs ten times a needless check, so lower the threshold: more parts are flagged, recall rises and precision falls.

### Gradient descent

Asked in 7 of 8 papers, usually 2 to 8 marks.

Gradient descent lowers the cost step by step: each step moves every parameter against its slope, $\theta_j := \theta_j - \alpha \, \partial J / \partial \theta_j$, where $\alpha$ is the learning rate.

The usual questions:

- What to do when the cost rises each iteration (lower $\alpha$), and what a learning rate that is too small or too large does.
- True or false statements about feature scaling (putting all features on similar ranges) and gradient descent: scaling means fewer iterations, it does not guarantee the global minimum, and the linear regression cost has no local minima other than the global one.
- One update by hand for linear or logistic regression, sometimes with a ridge penalty, and the cost before and after.
- Gradient descent or the closed form (the one-formula solution, $\theta = (X^T X)^{-1} X^T y$) for a very large dataset.

Where to learn it: [Gradient descent: walking down the cost curve](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/), [The gradient, worked out, and the full algorithm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/), [One step of gradient descent, by hand](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/05-one-step-by-hand/) and [Closed form or gradient descent, and three ways to descend](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/).

**Practice.** Fit $h_\theta(x) = \theta_0 + \theta_1 x$ to three rows, $(x, y) = (1, 2)$, $(2, 2)$ and $(3, 5)$, with the cost $J = \frac{1}{2n}\sum_i (h_\theta(x^{(i)}) - y^{(i)})^2$. Start at $\theta_0 = \theta_1 = 0$ with $\alpha = 0.1$.

1. Find $J$ at the start.
2. Do one step of batch gradient descent (each step uses all three rows). Find the new $\theta_0$ and $\theta_1$.
3. Find $J$ after the step.
4. On another run, $J$ rises after every iteration. What would you change?
5. A dataset has 50 million rows and 20,000 features. Closed form or gradient descent?

> **Answers.**
>
> 1. All predictions are 0, so the errors are $-2$, $-2$ and $-5$: $J = (4 + 4 + 25)/6 = 5.5$.
> 2. The mean error is $-9/3 = -3$, and the mean of error times $x$ is $(-2 - 4 - 15)/3 = -7$:
>
> $$
> \begin{aligned}
> \theta_0 &= 0 - 0.1(-3) = 0.3 \\
> \theta_1 &= 0 - 0.1(-7) = 0.7
> \end{aligned}
> $$
>
> 3. The predictions are 1.0, 1.7 and 2.4, so the errors are $-1$, $-0.3$ and $-2.6$: $J$ is $(1 + 0.09 + 6.76)/6$, or $1.308$.
> 4. Lower the learning rate $\alpha$. Each step overshoots the lowest point and lands higher up the other side.
> 5. Gradient descent. The closed form inverts $X^T X$, a matrix of about 20,000 by 20,000, which takes far too long; a gradient descent step costs time in proportion to the size of the data.

### Bias, variance, overfitting and underfitting

Asked in 6 of 8 papers, usually 2 to 9 marks.

A model with high bias is too simple and underfits: it does badly on the training data and on new data. A model with high variance fits the training data too closely and overfits: it does well on the training data and badly on new data.

The usual questions:

- Given training and validation errors, accuracies or learning curves (error plotted against the number of training rows): is the bias or the variance high, and why?
- What to do about it: more data, a simpler or richer model, regularization, early stopping (ending training when the validation error starts to rise).
- How noisy features or outliers affect linear regression, logistic regression and a decision tree.

Where to learn it: [Fitting too little and too much: bias, variance and overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/).

**Practice.** Three models are trained for the same task.

| Model | Training error | Validation error |
| --- | --- | --- |
| A | 0.31 | 0.33 |
| B | 0.02 | 0.27 |
| C | 0.07 | 0.09 |

1. For each model, say whether the bias and the variance are high or low.
2. Give two fixes for A and two for B.
3. Would doubling the training data help A? Would it help B?

> **Answers.**
>
> 1. A: high bias, low variance. Both errors are high and close together, so it underfits. B: low bias, high variance. The training error is low and the validation error much higher, so it overfits. C: both low; this is the model to keep.
> 2. A: add features or use a more complex model (a higher polynomial degree, for example), or lower $\lambda$ if the model is regularized. B: add regularization or raise $\lambda$, use a simpler model or fewer features, stop training earlier, or collect more data.
> 3. It would help B, since more rows make it harder to fit noise, so the gap shrinks. It would hardly help A: a model that is too simple stays too simple, and both errors stay high.

### Linear regression: least squares and the closed form

Asked in 6 of 8 papers, usually 2 to 8 marks.

Least squares picks the parameters with the smallest sum of squared errors. For a linear model the answer has a closed form, $\theta = (X^T X)^{-1} X^T y$, where $X$ holds one row per example with a first column of ones for the intercept.

The usual questions:

- The sizes of $X$, $y$ and $\theta$ in the closed form.
- Fit a model by setting the derivative of the squared error to zero, sometimes after a change such as taking logs or using basis functions.
- Write the model and its squared-error cost for a few given points.
- What a coefficient means, and what changes when the unit of a feature changes.

Where to learn it: [Linear regression: the line, the hypothesis and its parameters](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/), [The closed form solution: the best line from one formula](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/), [The closed form solution, derived in full](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/11-the-closed-form-derived-in-full/) and [When a line does not fit: polynomial regression and basis functions](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/).

**Practice.**

1. A dataset has 120 rows and 6 features, and the model has an intercept. Give the sizes of $X$, $y$, $\theta$ and $X^T X$.
2. Fit $y = \theta x$, a line through the origin, to the points $(1, 1)$, $(2, 3)$ and $(3, 7)$ by setting the derivative of the squared error to zero.
3. Find the sum of squared errors of the fitted line.
4. If $x$ were recorded in a unit ten times larger, so that every $x$ is divided by 10, what would $\theta$ be? Would the predictions change?

> **Answers.**
>
> 1. $X$ is $120 \times 7$ (the column of ones plus 6 features), $y$ is $120 \times 1$, $\theta$ is $7 \times 1$ and $X^T X$ is $7 \times 7$.
> 2. With $E(\theta) = \sum_i (y_i - \theta x_i)^2$:
>
> $$
> \begin{aligned}
> \frac{dE}{d\theta} &= -2\sum_i x_i (y_i - \theta x_i) = 0 \\
> \theta &= \frac{\sum_i x_i y_i}{\sum_i x_i^2} = \frac{1 + 6 + 21}{1 + 4 + 9} = \frac{28}{14} = 2
> \end{aligned}
> $$
>
> 3. The line predicts 2, 4 and 6, so the errors are $-1$, $-1$ and $1$, and the sum of squares is 3.
> 4. $\theta = 20$. The predictions stay the same: each $x$ is ten times smaller and $\theta$ ten times larger.

## Likely

Two topics were asked in 4 of the 8 papers.

### Types of learning, and the definition of learning

Asked in 4 of 8 papers, usually 2 to 5 marks.

Tom Mitchell's definition says a program learns when its performance at a task T, measured by a performance measure P, improves with experience E. Supervised learning learns from examples with known answers; unsupervised learning finds structure in data without answers; reinforcement learning learns from rewards for its actions.

The usual questions:

- Name T, P and E for a described system.
- Say whether a task is classification or regression, and give a performance measure.
- Label short scenarios as supervised, unsupervised or reinforcement learning, or explain a system that moved from one kind to another.

Where to learn it: [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) and [Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/).

**Practice.**

1. A phone keyboard learns to suggest the next word from what its user types. Name T, P and E.
2. Name the kind of learning in each case. (a) Songs are grouped into playlists by listening patterns, with no labels. (b) Tomorrow's electricity demand in megawatts is predicted from past demand and the weather. (c) A robot vacuum learns a route from a reward for the floor area it cleans. (d) Support tickets are sorted into billing, technical or other, learning from past tickets that staff labelled.
3. Is case (b) classification or regression? Give two performance measures for it.

> **Answers.**
>
> 1. T: suggest the next word. P: the share of suggestions the user accepts. E: the text the user has typed before.
> 2. (a) Unsupervised (clustering). (b) Supervised. (c) Reinforcement learning. (d) Supervised (classification).
> 3. Regression, since the output is a number. Mean absolute error and root mean squared error.

### Data quality and pre-processing

Asked in 4 of 8 papers, usually 1 to 5 marks.

The usual questions:

- A small table of records is given: name 5 or 6 problems in it and a fix for each (missing values, duplicates, mixed date formats, mixed units, outliers, inconsistent codes, redundant columns).
- How to fill one missing value, and why that choice suits the column.

Where to learn it: [Data quality, noise and outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/), [Cleaning data, and missing values](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/) and [Finding outliers: the IQR and the 3 sigma rule](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/).

**Practice.** A gym keeps these member records. Find five problems and give a fix for each.

| ID | Joined | Age | Plan |
| --- | --- | --- | --- |
| 101 | 2025-03-14 | 34 | Monthly |
| 102 | 14/03/2025 | | monthly |
| 103 | 2025-04-02 | 290 | Annual |
| 101 | 2025-03-14 | 34 | Monthly |
| 104 | 2025-05-20 | 41 | M |

> **Answers.**
>
> 1. Member 101 appears twice: drop the duplicate row.
> 2. Member 102 has no age: fill it with the median of the valid ages, or ask the gym.
> 3. Dates are written two ways: convert all of them to one format, such as 2025-03-14.
> 4. An age of 290 is impossible: check the source (it may be 29), or treat it as missing.
> 5. Plan is written as Monthly, monthly and M: map all of them to one set of labels.

## kNN: in scope, never asked so far

The k-nearest neighbours method (kNN) classifies a new point by a vote among the $k$ training points closest to it. It is taught in session 7, with locally weighted regression and radial basis functions, so it is inside the mid-sem syllabus. None of the 8 past mid-sem papers asked it, but it appears in most end-sem papers. Work one example by hand before the exam: classify a point with $k = 3$ and $k = 5$, and try a distance-weighted vote. The plain vote is in [Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/), which has a practice question.

## Occasional

These were asked in 1 to 3 of the 8 papers. Read them once, and practise them if time is left.

| Topic | Papers | The usual question |
| --- | --- | --- |
| Feature scaling | 3 of 8 | Why scaling speeds up gradient descent; z-score normalisation (subtract the mean, divide by the standard deviation) of two columns by hand |
| Fair evaluation: splits, leakage and cross-validation | 3 of 8 | A stratified split (every part keeps the same share of each class) when positives are rare; why the test set stays untouched; a leave-one-out error by hand (train on all rows but one, test on that one, for each row in turn) |
| Generative and discriminative classifiers | 1 of 8 | Explain the difference (a generative model learns how each class produces its data; a discriminative one learns only the boundary between classes), for 2 marks |
| A linear boundary from the two class means | 1 of 8 | Find the boundary between two classes, for 5 marks |
| R-squared when choosing a regression model | 1 of 8 | What it tells you (the share of the variation in $y$ that the model explains), as part of a longer question |

## A practice order

1. Decision trees: work the practice question above, then one split from class counts only and one entropy question on its own (4 equally likely classes need 2 bits).
2. Classification metrics: three confusion matrices, one of them built from probabilities and a threshold, and one with a cost for each kind of error.
3. Logistic regression: the log-odds, the effect of a weight on the sigmoid's steepness, and one update by hand with the log loss before and after.
4. Gradient descent: one step by hand for linear regression, then the same step with a ridge penalty, with the cost before and after each.
5. Regularization and bias-variance: write each short answer in four or five lines, with the reason.
6. Linear regression: the sizes in the closed form, and one fit by setting the derivative to zero.
7. Quick marks: one data quality table and one types-of-learning question.
8. kNN: one classification by hand with $k = 3$ and $k = 5$.
9. If time is left: z-score normalisation by hand, and when to use a stratified split.
10. In the last few days, sit two past papers in 2 hours each, and check every answer by working it out, not from the key.
