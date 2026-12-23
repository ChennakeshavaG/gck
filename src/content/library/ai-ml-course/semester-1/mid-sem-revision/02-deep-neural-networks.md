---
title: "Deep Neural Networks: mid-sem revision"
date: 2026-12-23
description: "Block-by-block revision for the Deep Neural Networks mid-semester exam, with practice questions, worked answers and common mistakes for every topic."
---

The Deep Neural Networks mid-semester exam is on 27 December 2026, one day after the exam on the 26th. It covers everything up to and including convolutional neural networks.

The counts in this page come from seven past mid-sem papers: the 2022 makeup, the 2023 regular and makeup, the 2024 regular and makeup, the December 2025 regular and the January 2026 makeup. The two newest papers were closed book, two hours, 100 marks, with five questions of 20 marks: one each on the perceptron, linear regression, logistic regression, softmax regression and a deep network. The five older papers had 30 marks and leaned more on derivations and drawing networks by hand.

The style changed in December 2025. In each question of the two newest papers: a small calculation by hand, an explanation, a "which model would you deploy" case or a table of results to read, and NumPy code. Code questions carried 25 of 100 marks in December 2025 and 36 of 100 in January 2026. Scoring a model and choosing one carried 21 and 20 of 100. Together those two kinds made up about half of each paper. Whether this year's paper keeps that style is not known.

A full practice paper in that newest shape is on its own page: [Deep Neural Networks: practice paper for the mid-sem](/library/ai-ml-course/semester-1/mid-sem-revision/06-deep-neural-networks-practice-paper/).

## How the topics are rated

Every question part of the seven papers was given a topic, and all papers were scaled to 100 marks. In the table, "Of 7" is how many of the seven papers asked the topic, and "New" is its average marks out of 100 in the two newest papers. Topics are ordered by that average, because those papers show the present style; ties, and topics absent from both, are ordered by the average over all seven papers, where the four newest count double. A code question counts half for "Code questions" and half for the model it trains, so nothing is counted twice; that is why code shows 15.3 here though the code parts carry 30.5 on average.

Parts on topics that come after this exam's end point are left out, so the averages of older papers are not a full 100.

| Topic | Of 7 | New |
| --- | --- | --- |
| [Scoring and choosing a model](#scoring-and-choosing-a-model) | 2 | 20.5 |
| [Code questions](#code-questions) | 2 | 15.3 |
| [Softmax and its loss](#softmax-and-its-loss) | 5 | 9.8 |
| [Logistic regression step](#logistic-regression-step) | 2 | 8.3 |
| [Perceptron learning rule](#perceptron-learning-rule) | 5 | 7.8 |
| [Linear regression step](#linear-regression-step) | 2 | 7.8 |
| [Separability and XOR](#separability-and-xor) | 5 | 6.5 |
| [Designing a network](#designing-a-network) | 5 | 5.5 |
| [Learning rate and loss surface](#learning-rate-and-loss-surface) | 6 | 4.5 |
| [Counting parameters](#counting-parameters) | 5 | 3.5 |
| [Forward pass](#forward-pass) | 3 | 3.0 |
| [Backpropagation](#backpropagation) | 4 | 2.8 |
| [Activation functions](#activation-functions) | 4 | 2.5 |
| [Overfitting and data handling](#overfitting-and-data-handling) | 4 | 1.5 |
| [Perceptron output and weights](#perceptron-output-and-weights) | 3 | 1.0 |
| [Networks built by hand](#networks-built-by-hand) | 5 | 0 |
| [Computational graphs](#computational-graphs) | 4 | 0 |
| [Cross-entropy derivatives](#cross-entropy-derivatives) | 2 | 0 |
| [What deep learning is](#what-deep-learning-is) | 1 | 0 |
| [Convolution and pooling](#convolution-and-pooling) | 0 | 0 |
| [Layer sizes in a CNN](#layer-sizes-in-a-cnn) | 0 | 0 |
| [CNN building blocks](#cnn-building-blocks) | 0 | 0 |

Networks built by hand and computational graphs were large in the older papers, taking up to a third of a paper, and are absent from both newest papers.

CNNs are inside this exam's syllabus. None of the seven mid-sem papers asked them, and all seven end-sem papers on hand did, mostly output sizes and parameter counts. So the 0 in the table is no reason to skip them.

## An order to study in

Each block fits one sitting; each uses the ones before it. In every block: read the facts, do the question on paper, then open the answer.

- 23 December: Block 1 (perceptron) and Block 2 (linear regression)
- 24 December: Block 3 (logistic and softmax) and Block 4 (scoring)
- 25 December: Block 5 (deep network) and Block 6 (code). If the exam of the 26th needs this day, keep only Block 5
- 26 December, after the other exam: Block 7 (CNN), then Block 6 again, and questions 1 to 3 of the practice paper
- 27 December, before the exam: questions 4 and 5 of the practice paper, and the lines to know by heart
- Block 8 (older questions): one topic at a time, wherever an hour is free

If only two sittings are possible: Block 4 and Block 6, which cover the two topics with the most marks in the newest papers; they need the steps of Blocks 1 to 3.

## Block 1: the perceptron

### Perceptron output and weights

Asked in 3 of 7 papers: weights for a NOR gate from its truth table (2023 regular, 5 of 30), two perceptrons for two given points (2024 makeup, 2 of 30), which feature matters most (December 2025, 2 of 100).

Know by heart. A perceptron computes a weighted sum $z$ of its inputs, where $w_0$ is the bias (the term with no input), $w_1$ and $w_2$ are the weights, and $x_1$, $x_2$ are the inputs:

$$
z = w_0 + w_1 x_1 + w_2 x_2
$$

The output is 1 when $z \ge 0$, else 0. The [decision boundary](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/) is the line $z = 0$. The feature with the largest weight in size pulls hardest when features are on similar scales; the sign says which way. The bias is not a feature.

To find weights from a truth table, write one inequality per row. Where the target is 1, write $z \ge 0$. Where the target is 0, write $z < 0$. Then pick numbers that satisfy all the inequalities at once.

**Practice question.** (a) A perceptron has $w_0 = -3$, $w_1 = 2$, $w_2 = 1$. What is its output for the input $(1, 0)$ and for $(1, 2)$? Where does its boundary cross each axis? (b) Find weights for "x1 is on and x2 is off": the output is 1 only when $x_1 = 1$, $x_2 = 0$.

> **Answers.** (a) For $(1, 0)$: $z = -3 + 2 = -1$, so the output is 0. For $(1, 2)$: $z = -3 + 2 + 2 = 1$, so the output is 1. The boundary is $2x_1 + x_2 = 3$: it crosses the $x_1$ axis at 1.5 and the $x_2$ axis at 3.
>
> (b) Write the four inequalities:
>
> - $(0,0)$: $w_0 < 0$
> - $(0,1)$: $w_0 + w_2 < 0$
> - $(1,0)$: $w_0 + w_1 \ge 0$
> - $(1,1)$: $w_0 + w_1 + w_2 < 0$
>
> From the third and fourth, $w_2$ must be negative. One choice is $w_0 = -0.5$, $w_1 = 1$, $w_2 = -1$, giving $z = -0.5, -1.5, 0.5, -0.5$ in that order: outputs 0, 0, 1, 0. Many other choices work.

**The mistake that costs marks.** Giving weights without checking every row of the truth table. Naming the bias as the most important feature.

**Read again.** [The perceptron draws a line](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/), [logic gates and learning](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/), [from a brain cell to a neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/01-from-brain-cell-to-artificial-neuron/).

### Perceptron learning rule

Asked in 5 of 7 papers. Older papers: one epoch (one pass over all rows) on a 4-row table (2 to 5 of 30). December 2025: one step on one example (6 of 100), which was already right with $z = 0$, so no update. January 2026: why OR settles sooner than AND (3 of 100); the key's reason is that three of OR's four rows are positive, so the early updates mostly push the same way. Code was asked in both newest papers.

Know by heart. For each row, compute $z$ and the prediction $\hat{y}$ (the model's output). If the prediction is wrong, update every weight:

$$
w_j \leftarrow w_j + \eta(y - \hat{y})x_j
$$

where $y$ is the target (the correct answer), $\eta$ is the learning rate (how big a step to take), and $x_0 = 1$ for the bias $w_0$. If the prediction is right, change nothing. Carry the new weights to the next row. Training is finished only after a whole epoch with no change at all.

When outputs are $+1$ and $-1$ instead of 1 and 0, the same rule applies, but a wrong row changes the weights by twice as much.

**Practice question.** OR gate, rows in the order $(0,0)$, $(0,1)$, $(1,0)$, $(1,1)$ with targets 0, 1, 1, 1. Start with $w_0 = 0.5$, $w_1 = -1$, $w_2 = 0$, $\eta = 0.5$. Output 1 when $z \ge 0$. (a) Run one epoch. (b) Is training finished?

> **Answers.** (a)
>
> | Row | $z$, output | Weights after |
> | --- | --- | --- |
> | (0,0) | 0.5, 1, wrong | (0, -1, 0) |
> | (0,1) | 0, 1, right | (0, -1, 0) |
> | (1,0) | -1, 0, wrong | (0.5, -0.5, 0) |
> | (1,1) | 0, 1, right | (0.5, -0.5, 0) |
>
> Row 1: the error is $0 - 1 = -1$, so only the bias changes, by $-0.5$, since both inputs are 0. Row 3: the error is $1 - 0 = 1$, the bias and $w_1$ go up by 0.5, and $w_2$ stays because its input is 0.
>
> (b) No, for two reasons: two rows changed the weights in this epoch, and with the final weights row $(0,0)$ gives $z = 0.5$, output 1, still wrong. OR is linearly separable, so the rule does finish: continued by computer, the last change comes in epoch 6 and the weights end at $(-0.5, 0.5, 0.5)$, with epoch 7 clean.

**The mistake that costs marks.** Updating a row that is already right. Reading $z = 0$ as class 0 when the paper says output 1 when $z \ge 0$. Forgetting the bias.

**Read again.** [How a perceptron learns](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/), [the perceptron rule against gradient descent](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/).

### Separability and XOR

Asked in 5 of 7, including all four of the newest: why one perceptron fails, true or false (1 of 30); accuracy stuck at 75% (December 2025, 4 of 100); XOR points and why XOR stays at 50% (January 2026, 9 of 100).

Know by heart. A data set is [linearly separable](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) when one straight line (or a flat boundary in more dimensions) puts the classes on opposite sides. If it is, the perceptron learning rule finds such a line in a finite number of updates. If it is not, the rule never settles, for any learning rate.

XOR's classes sit on opposite corners of the square, so no single line can separate them. A [hidden layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/) with a non-linear activation gives the points new positions, where one line can be enough.

**Practice question.** XNOR outputs 1 when its two inputs are equal. (a) Show with inequalities that no perceptron computes it. (b) A perceptron on XNOR stays at 75% or below however long it trains. What does that say about the data and the model? (c) Give a network with two hidden perceptrons that computes it.

> **Answers.** (a) The four rows require: $w_0 \ge 0$, $w_0 + w_1 + w_2 \ge 0$, $w_0 + w_1 < 0$, $w_0 + w_2 < 0$. Adding the first two gives $2w_0 + w_1 + w_2 \ge 0$. Adding the last two gives $2w_0 + w_1 + w_2 < 0$. Both cannot hold at the same time, so no weights exist.
>
> (b) The classes are not linearly separable. One line gets at most 3 of the 4 rows right. More epochs or another learning rate cannot help. The remedy is a hidden layer or new features. On a real data set, a score that has stopped rising is a sign of this, with noise in the labels as another possible cause.
>
> (c) Let $h_1$ be AND: $x_1 + x_2 - 1.5$. Let $h_2$ be NOR: $-x_1 - x_2 + 0.5$. The output neuron computes $h_1 + h_2 - 0.5$, each through the step function.
>
> | Row | $h_1$, $h_2$ | Output |
> | --- | --- | --- |
> | (0,0) | 0, 1 | 1 |
> | (0,1) | 0, 0 | 0 |
> | (1,0) | 0, 0 | 0 |
> | (1,1) | 1, 0 | 1 |

**The mistake that costs marks.** Writing "train longer" or "lower the learning rate" as the fix. Adding a hidden layer and leaving out that its activation must be non-linear.

**Read again.** [XOR and the limit of one line](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/), [hidden layers bend the boundary](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/).

## Block 2: linear regression

### Linear regression step

Asked in 2 of 7, the two newest: one batch step on two houses (December 2025, 6 of 100), predict a salary and judge it (3 of 100). Code was asked in both.

Know by heart, for $N$ rows with a 1 prepended to each input vector. Predictions:

$$
\hat{y} = Xw
$$

where $X$ is the matrix of inputs (one row per example, $d$ columns of features plus the leading 1), $w$ is the weight vector, and $\hat{y}$ is the vector of predictions. The cost with the half:

$$
J = \frac{1}{2N}\sum(\hat{y} - y)^2
$$

The [gradient](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/) $\nabla J$ ("nabla J", the list of slopes of the cost, one per weight):

$$
\nabla J = \frac{1}{N}X^T(\hat{y} - y)
$$

The update subtracts the gradient scaled by $\eta$:

$$
w \leftarrow w - \eta \nabla J
$$

Write which cost is used. Without the half, $J$ and the gradient both double.

**Practice question.** Two rows: $x = 2$, $y = 7$ and $x = 4$, $y = 11$. Weights $w_0 = 2$, $w_1 = 1$, learning rate $\eta = 0.1$. (a) Predictions. (b) Cost with the half. (c) Gradient. (d) New weights. (e) The cost after the step. (f) What changes if the cost is the plain mean squared error?

> **Answers.** (a) $2 + 2 = 4$ and $2 + 4 = 6$.
>
> (b) Errors $\hat{y} - y$ are $-3$ and $-5$.
>
> $$
> J = \frac{9 + 25}{4} = 8.5
> $$
>
> (c) Bias slope: $(-3 - 5)/2 = -4$. Weight slope: $(-3 \cdot 2 + (-5) \cdot 4)/2 = -13$.
>
> (d) $w_0 = 2 - 0.1 \cdot (-4) = 2.4$, $w_1 = 1 - 0.1 \cdot (-13) = 2.3$.
>
> (e) Predictions $7.0$ and $11.6$, errors $0$ and $0.6$, $J = 0.36/4 = 0.09$, down from 8.5.
>
> (f) Cost 17, gradient $(-8, -26)$, new weights $2.8$ and $3.6$.

**The mistake that costs marks.** Averaging the bias slope and forgetting to multiply by $x$ in the weight's slope. Mixing the half cost with the gradient of the full one.

**Read again.** [One neuron for regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/), [the chain rule derivation](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/), [the matrix form](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/), [one step on three patients](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/01-one-gradient-descent-step-on-three-patients/), [how a model learns from its error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/).

### Learning rate and loss surface

Asked in 6 of 7, the most papers of any topic. January 2026: update with a small and a large rate and compare (6 of 100). December 2025: raw or scaled feature (3 of 100). In older papers: the best and largest rate from the curvature (5 of 30), steps on a one-variable function (4 of 30), batch against stochastic against mini-batch (1 of 30).

Know by heart. Too small a [learning rate](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/) crawls. Too large a rate overshoots and can diverge. For a one-variable bowl with constant second derivative $c$ (its curvature): $\eta = 1/c$ lands on the bottom in one step, below $2/c$ it converges, above $2/c$ it diverges.

Scaling. Features on very different scales (or a large feature beside the bias) make a long narrow bowl, so the path zigzags and the rate must be tiny. Scaled features make the bowl rounder and take fewer epochs.

Batch, stochastic and mini-batch. Batch uses all $N$ rows per update: smooth but slow on large data. Stochastic uses one row per update: fast and noisy. [Mini-batch](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/) uses $B$ rows, in between, and is the usual choice. Shuffle before cutting batches, or a batch may hold one class.

A learning rate schedule starts larger and lowers the rate as training goes on (for example halve every 50 epochs), so late steps do not overshoot.

**Practice question.** (a) Weights $(10, 3, 2)$, gradient $(4, -20, 50)$: update with $\eta = 0.01$ and with $\eta = 1$, and compare. (b) $J(w) = 2(w - 3)^2$ starting from $w = 0$: two steps with $\eta = 0.1$ and two with $\eta = 0.6$. (c) The largest rate that converges, and the best one. (d) One model is trained on area in square feet (400 to 2,000), another on the same area standardized. Which needs fewer epochs, and why?

> **Answers.** (a) $\eta = 0.01$: changes are $-0.04, +0.2, -0.5$, giving $(9.96, 3.2, 1.5)$. $\eta = 1$: changes are $-4, +20, -50$, giving $(6, 23, -48)$. A hundred times larger rate moves a hundred times further; steps that size can jump over the lowest point and make the loss rise.
>
> (b) The slope is $4(w - 3)$.
>
> $\eta = 0.1$: $w$ goes $0 \to 1.2 \to 1.92$, cost goes $18, 6.48, 2.33$.
>
> $\eta = 0.6$: $w$ goes $0 \to 7.2 \to -2.88$, cost goes $18, 35.28, 69.15$: it diverges.
>
> (c) The second derivative is 4. Converges below $2/4 = 0.5$. Best rate is $1/4 = 0.25$, which lands on 3 in one step: $0 - 0.25 \cdot (-12) = 3$.
>
> (d) The standardized one. Its bowl is close to round, so one rate suits both directions and the path goes almost straight to the bottom. On raw area the weight's direction is far steeper than the bias's, the rate must be kept small for it, and the bias then crawls.

**The mistake that costs marks.** Listing the new weights where the question asks for the changes (one official key did this). Forgetting that subtracting a negative slope raises the weight.

**Read again.** [The loss bowl and the learning rate](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/), [batch, stochastic and mini-batch](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/), [practical tips](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/).

## Block 3: logistic regression and softmax

### Logistic regression step

Asked in 2 of 7, both newest: one full step (December 2025, 6 of 100); class for two points and at two thresholds (January 2026, 4 of 100). Code was asked in both.

Know by heart. First compute the logit $z$ (the weighted sum before the activation):

$$
z = w_0 + w_1 x_1 + \dots
$$

Then apply the [sigmoid](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) to get $\hat{y}$, the predicted probability:

$$
\hat{y} = \sigma(z) = \frac{1}{1 + e^{-z}}
$$

The predicted class is 1 when $\hat{y}$ reaches the threshold (0.5 unless told otherwise, which is the same as $z \ge 0$). The loss of one row is the [binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/): $-\ln \hat{y}$ when $y = 1$, $-\ln(1 - \hat{y})$ when $y = 0$. The gradient in each weight is $(\hat{y} - y)x_j$, with input 1 for the bias.

Useful values: $\sigma(0) = 0.5$, $\sigma(1) = 0.731$, $\sigma(2) = 0.881$, and $\sigma(-z) = 1 - \sigma(z)$.

**Practice question.** Weights $(-1, 0.8, 0.5)$ (bias first), input $(2, 1)$, true class 0, $\eta = 0.2$. (a) $z$ and $\hat{y}$. (b) The class at threshold 0.5 and at 0.8. (c) The loss. (d) Gradient and new weights. (e) $\hat{y}$ after the step.

> **Answers.** (a) $z = -1 + 1.6 + 0.5 = 1.1$. $\hat{y} = 1/(1 + e^{-1.1}) = 0.750$.
>
> (b) At threshold 0.5: class 1, which is wrong. At threshold 0.8: class 0.
>
> (c) Since $y = 0$:
>
> $$
> -\ln(1 - 0.750) = 1.387
> $$
>
> (d) The error is $0.750 - 0 = 0.750$. The gradient (from the unrounded 0.75026) is $(0.750, 1.501, 0.750)$. New weights: $(-1.150, 0.500, 0.350)$.
>
> (e) $z = -1.150 + 1.000 + 0.350$ $= 0.200$, $\hat{y} = 0.550$. It moved towards 0, though at threshold 0.5 it still says class 1.

**The mistake that costs marks.** Using $y - \hat{y}$ and still subtracting. Rounding $\hat{y}$ too early. Dropping the bias from the gradient.

One thing to know: the January 2026 paper printed a probability (0.62) that its own weights do not give (they give 0.731). When a question's numbers clash like that, use the value the question states and note the difference in a line.

**Read again.** [The sigmoid and logistic regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/), [from regression to classification](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/02-from-regression-to-classification/), [stochastic gradient descent by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/).

### Softmax and its loss

Asked in 5 of 7: probabilities, loss and predicted class from logits in the 2024 makeup (3 of 30), December 2025 (6 of 100), January 2026 (8 of 100); what softmax is for and whether a two-class task can use it (2024 regular, 2 of 30). Code was asked in both newest.

Know by heart. [Softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) turns each logit $z_k$ (the raw score for class $k$) into a probability:

$$
\hat{y}_k = \frac{e^{z_k}}{\sum_j e^{z_j}}
$$

The loss is [categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/):

$$
L = -\ln \hat{y}_t
$$

where $t$ is the true class. The predicted class is the one with the largest logit. The slope of the loss in each logit is $\hat{y}_k - y_k$, where $y$ is the one-hot target. A blind guess over $K$ classes (the number of classes) has loss $\ln K$.

For two classes, softmax with two outputs works and equals a sigmoid on the difference of the logits, so one sigmoid output is enough.

**Practice question.** Logits $(1.2, 0.3, 2.0)$ for classes 0, 1, 2; the true class is 0. (a) Exponentials, sum and probabilities. (b) Predicted class; right or wrong? (c) The loss, and what its size says. (d) The slope of the loss in each logit.

> **Answers.** (a) $e^{1.2} = 3.320$, $e^{0.3} = 1.350$, $e^{2.0} = 7.389$. Sum: 12.059. Probabilities: $0.275, 0.112, 0.613$, which add to 1.
>
> (b) Class 2, wrong.
>
> (c) $-\ln 0.275 = 1.290$ (from the unrounded probability). A blind guess over three classes gives $\ln 3 = 1.099$, so on this row the model does worse than guessing: it puts most of its trust in a wrong class.
>
> (d) $(0.275 - 1, 0.112, 0.613)$ $= (-0.725, 0.112, 0.613)$. They add to 0. A step against them raises the logit of class 0 and lowers the other two.

**The mistake that costs marks.** Taking the loss of the predicted class instead of the true one. Counting classes from 1 when the paper counts from 0. Using log base 10.

**Read again.** [Softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/), [categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/), [from two classes to many](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/), [one mini-batch step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/).

## Block 4: scoring

### Scoring and choosing a model

This topic is first in the table: 21 and 20 of 100 marks in the two newest papers, 0 in the five older ones.

Kinds asked: which of two models to deploy, given recall, costs or how easily the model is explained (four cases, 3 or 6 marks each); accuracy on unbalanced data and what a lazy model scores (3); precision and recall of one class from a table of 3 or 4 classes (3 and 4); what a mix-up between two classes means (3 and 2); what moving the threshold does to false positives and false negatives (3 and 2); is this RMSE acceptable (3).

Know by heart, two classes. TP is the positives found, FN is the positives missed, FP is the false alarms, TN is the negatives left alone.

- Accuracy: $(TP + TN) / N$
- Precision: $TP / (TP + FP)$
- Recall: $TP / (TP + FN)$
- F1: $2TP / (2TP + FP + FN)$

Know by heart, [several classes](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/), with true classes in rows and predicted in columns: TP is the diagonal cell, FN is the rest of the row, FP is the rest of the column. Accuracy is the diagonal total over the grand total.

Threshold down: FP goes up or stays, FN goes down or stays, so recall never falls. Threshold up: the reverse.

RMSE is the square root of [MSE](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/), in the units of the target. Judge it against the size of the target.

A deploy answer in four lines: which mistake costs more; the numbers of each model for that mistake; the choice; one drawback and how to live with it.

**Practice question.** A factory camera checks 400 parts, 20 of them faulty (faulty = positive). Model A: TP 15, FN 5, FP 38, TN 342.

(a) Accuracy, precision, recall. What does a model that calls every part good score, and what does that show?

(b) Model B is the same model with a lower threshold: TP 18, FN 2, FP 90, TN 290. A missed fault costs 600 rupees, checking a flagged part costs 20. Which model should be used?

(c) Three-class confusion matrix (rows are true classes, columns are predicted):

| True | A | B | C |
| --- | --- | --- | --- |
| A | 90 | 6 | 4 |
| B | 12 | 160 | 28 |
| C | 3 | 22 | 75 |

Accuracy, and precision and recall of class C.

(d) Which confusion stands out, and does the accuracy hide anything?

(e) A rent model has MSE 2,250,000 on rents near 20,000 rupees a month. What is the RMSE, and is it acceptable?

> **Answers.** (a) Accuracy: $357/400 = 89.25\%$. Precision: $15/53 = 28.3\%$. Recall: $15/20 = 75\%$. Calling every part good is right for 380 of 400, scoring 95%, and finds no fault at all. So accuracy says little when one class is rare.
>
> (b) Cost of A: $5 \times 600 + 53 \times 20$ $= 3{,}000 + 1{,}060 = 4{,}060$ rupees. Cost of B: $2 \times 600 + 108 \times 20$ $= 1{,}200 + 2{,}160 = 3{,}360$ rupees. Use B, at these costs. Its accuracy is lower, $308/400 = 77\%$, and it flags 108 parts instead of 53, so someone must have time to check them. Every flagged part is checked, right or wrong, so the count is $TP + FP$.
>
> (c) Accuracy:
>
> $$
> \frac{90 + 160 + 75}{400} = 81.25\%
> $$
>
> Class C: TP is 75, FN is $3 + 22 = 25$, FP is $4 + 28 = 32$. Precision: $75/107 = 70.1\%$. Recall: $75/100 = 75\%$.
>
> (d) B and C are mixed up in both directions, 28 and 22, so the features do not separate them well; look for features or more examples that tell them apart. Recall is 90%, 80% and 75% for A, B and C: one accuracy of 81.25% hides that spread.
>
> (e) $\sqrt{2{,}250{,}000} = 1{,}500$ rupees, about 7.5% of a typical rent. Fine for a first estimate, not for fixing a contract price: say what the prediction is used for.

**The mistake that costs marks.** Swapping row and column. Choosing the higher accuracy when the rare class is the one that matters. Counting only FP in the review cost when every flagged case is reviewed.

The same kind of choice works in the other direction: when a wrong alarm hurts more (blocking an honest customer's card), precision counts more. The January 2026 paper also had a public website where a small gain in RMSE lost to a model that can be explained.

**Read again.** [Judging a classifier](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/), [scoring a multi-class model](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/), [scoring a regression network](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/).

## Block 5: the deep network

### Activation functions

Asked in 4 of 7: why ReLU inside and sigmoid or softmax at the output (1 of 30 each time), why ReLU trains faster than tanh in a deep network (2024 regular, 2 of 30), ReLU and sigmoid of three values and which keeps information about negative inputs (January 2026, 5 of 100).

Know by heart. Sigmoid: output 0 to 1, slope $\sigma(1 - \sigma)$, at most 0.25. Tanh: output $-1$ to 1, slope $1 - \tanh^2 z$, at most 1. [ReLU](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/): $\max(0, z)$, slope 1 for $z > 0$, 0 for $z < 0$ (taken as 0 at $z = 0$).

Vanishing gradient. Going back through the layers, every layer multiplies the slope by a weight and an activation slope. Many factors below 1 leave the first layers almost no gradient. Fixes: ReLU or leaky ReLU, careful starting weights, residual connections.

Dying ReLU. If $z$ is below 0 for every row, both the output and the gradient stay 0, so the neuron's own weights stop learning. Leaky ReLU keeps a small slope for negative $z$.

**Practice question.** $z = (-1, 0, 2)$. (a) ReLU and sigmoid of each. (b) The sigmoid's slope at each. (c) Which of the two still tells $z = -1$ from $z = -3$? (d) A signal passes back through four sigmoid layers. What is the most their activation slopes alone leave of it, and what does ReLU do instead?

> **Answers.** (a) ReLU: $(0, 0, 2)$. Sigmoid: $(0.269, 0.5, 0.881)$.
>
> (b) $0.269 \times 0.731 = 0.197$; $0.25$; $0.881 \times 0.119 = 0.105$.
>
> (c) The sigmoid: it gives 0.269 for $z = -1$ and 0.047 for $z = -3$, so they are different. ReLU gives 0 for both.
>
> ReLU is still the usual choice inside a network, because of (d): $0.25^4 = 0.0039$, under half a percent of the signal survives. ReLU's slope is exactly 1 for every active neuron, so only the weights change the signal as it passes back.

**The mistake that costs marks.** Saying ReLU avoids vanishing gradients because it is fast to compute. The reason is the slope of 1; being cheap is a second advantage.

**Read again.** [Choosing activation functions](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/), [how gradients shrink with depth](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/).

### Forward pass

Asked in 3 of 7: 2022 makeup (5 of 30), 2024 makeup (3 of 30), December 2025 (6 of 100, two ReLU neurons then a sigmoid, with the loss).

Know by heart. Each layer: compute the [weighted sums](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/01-a-2-3-2-network-forward-pass-and-loss/) plus biases, then apply the activation. At the output: the output activation, then the loss. Write every $z$ and every activation: each earns marks.

How a weight matrix is laid out. In the posts, the matrix of layer $l$, $W^{[l]}$, has one row per neuron the weights go into and one column per value they come from: $W^{[l]}_{kj}$ goes into neuron $k$ from value $j$. With the layer's inputs as a column $h$:

$$
z = Wh + b
$$

For a batch with one row per example, the same layer is $Z = HW^T + b$, with $b$ added to every row. The NumPy code in the papers writes `np.dot(X, W1) + b1`, so its `W1` is the transpose of the posts' matrix: one column per neuron.

The December 2025 question did not say which layout its matrix had, and the two readings give different answers. State yours.

**Practice question.** Two inputs, two ReLU neurons, one sigmoid output. $x = (1, 0.5)$, true label 1. $W^{[1]}$ has one row per hidden neuron: rows $(0.6, -0.4)$ and $(0.8, 1.0)$. Hidden biases $b^{[1]} = (0.1, -0.5)$. Output weights $W^{[2]} = (1.0, -0.5)$, output bias $b^{[2]} = 0.2$. (a) Hidden $z$ and activations. (b) Output. (c) Binary cross-entropy. (d) What comes out if $W^{[1]}$ is read with one column per neuron?

> **Answers.** (a) $z_1 = 0.6 - 0.2 + 0.1 = 0.5$; $z_2 = 0.8 + 0.5 - 0.5 = 0.8$. ReLU keeps both.
>
> (b) $z = 1.0 \times 0.5 - 0.5 \times 0.8 + 0.2$ $= 0.3$; $\hat{y} = \sigma(0.3) = 0.574$.
>
> (c) $-\ln 0.574 = 0.554$.
>
> (d) With one column per neuron, the matrix is transposed: $z_1 = 0.6 + 0.4 + 0.1 = 1.1$; $z_2 = -0.4 + 0.5 - 0.5 = -0.4$, which ReLU turns into 0. Output: $z = 1.1 + 0.2 = 1.3$, $\hat{y} = 0.786$, loss $0.241$.

**The mistake that costs marks.** Forgetting to set a negative $z$ to 0 before the next layer. Leaving out a bias. No word on the matrix layout.

**Read again.** [A 2-3-2 network forward](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/01-a-2-3-2-network-forward-pass-and-loss/), [a network with two hidden layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/), [what a hidden layer adds](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/01-what-a-hidden-layer-adds/).

### Backpropagation

Asked in 4 of 7: update chosen weights by hand in the 2022 and 2024 makeups (1.5 and 2 of 30); in the two newest only through code (5 and 6 of 100).

Know by heart, three rules. (1) The output error $\delta = \hat{y} - y$ for sigmoid with binary cross-entropy, softmax with categorical cross-entropy, and no activation with half the squared error. (2) The [hidden error](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/) equals the errors of the neurons it feeds, each times its connecting weight, added, times this neuron's own activation slope. (3) The gradient of a weight equals the error of the neuron it goes into times the value it carries; the gradient of a bias is the error alone. For the weight into neuron $k$ from value $h_j$ that is $\delta_k h_j$.

All gradients use the old weights. Update everything at the end.

**Practice question.** Using the network from the forward-pass question ($x = (1, 0.5)$, activations $0.5$ and $0.8$, $\hat{y} = 0.574$, label 1). (a) Output error and the gradients of the two output weights and the output bias. (b) The two hidden errors. (c) The gradients of the first neuron's weights $(0.6, -0.4)$ and their values after a step with $\eta = 0.5$. (d) Another network: a ReLU neuron that is on feeds two outputs through weights 0.5 and 2, and the output errors are $-0.4$ and $0.3$. The gradient of a weight into this neuron that carries the input 3?

> **Answers.** (a) $\delta = 0.574 - 1 = -0.426$ (0.42556 unrounded). Output weight gradients: $-0.426 \times 0.5 = -0.213$ and $-0.426 \times 0.8 = -0.340$. Bias gradient: $-0.426$.
>
> (b) Neuron 1: $-0.426 \times 1.0 \times 1 = -0.426$ (the 1 is ReLU's slope, since $z_1 > 0$). Neuron 2: $-0.426 \times (-0.5) \times 1 = 0.213$.
>
> (c) Gradients: $-0.426 \times 1 = -0.426$ and $-0.426 \times 0.5 = -0.213$. New values: $0.6 - 0.5 \times (-0.426) = 0.813$ and $-0.4 - 0.5 \times (-0.213) = -0.294$. Updating all nine parameters this way brings the loss from 0.554 to 0.239.
>
> (d) The carried error from both paths: $-0.4 \times 0.5 + 0.3 \times 2 = 0.4$. The ReLU slope is 1, so the hidden error is 0.4. The gradient is $0.4 \times 3 = 1.2$: both paths are added.

**The mistake that costs marks.** Following only one path when a neuron feeds two outputs. Using the new output weights for the hidden error. Forgetting that a ReLU neuron with $z < 0$ passes back 0.

**Read again.** [Backpropagation by three rules](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/), [backpropagation through the 2-3-2 network](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/), [one neuron trained by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/02-one-neuron-trained-by-hand/).

### Counting parameters

Asked in 5 of 7: count for given layers (1 to 2 of 30, twice "without biases"; December 2025, 2 of 100); the largest hidden layer within a budget (January 2026, 5 of 100).

Know by heart. A fully connected layer with $n_{in}$ inputs and $n_{out}$ neurons has:

$$
n_{out}(n_{in} + 1) \text{ parameters}
$$

That is $n_{in}$ weights per neuron plus one bias per neuron. Dropout and activations add none.

Parameters against rows. A rule of thumb in the posts is at most one parameter per 5 rows. Many working networks break it, with regularization to hold overfitting back.

**Practice question.** (a) A network shaped 12-8-4-3, with and without biases. (b) 100 inputs, one hidden layer of $n$ neurons, 4 classes, at most 5,000 parameters with biases: the largest $n$ and its exact count. (c) There are 2,000 rows. Is that $n$ reasonable?

> **Answers.** (a) With biases:
>
> $$
> \begin{aligned}
> &8 \times 13 + 4 \times 9 \\
> &\quad + 3 \times 5 \\
> &= 104 + 36 + 15 = 155
> \end{aligned}
> $$
>
> Without biases: $96 + 32 + 12 = 140$. The difference is the $8 + 4 + 3 = 15$ biases.
>
> (b) $101n + 4(n + 1)$ $= 105n + 4 \le 5000$, so $n \le 47.58$, giving $n = 47$: 4,939 parameters. With $n = 48$ the count is 5,044, over the limit.
>
> (c) About 2.5 parameters per row, so the risk of overfitting is real. Start smaller, or use dropout, early stopping or more data. The rule of one parameter per 5 rows would allow 400, giving $n = 3$ (319 parameters).

**The mistake that costs marks.** A bias for each input instead of each neuron. Including biases when the paper says none. Rounding $n$ up.

**Read again.** [The 2-3-2-1 network and its parameters](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/), [depth, width and design](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/).

### Designing a network

Asked in 5 of 7, in all four of the newest: read a Keras model (1 to 2 of 30); choose loss and output activation (1 of 30); design from the numbers of features, classes and rows (December 2025, 4 of 100); small or large network on a device (3 and 4 of 100, both keys chose the small one).

Know by heart. For a number (regression): 1 output, no activation, MSE. For two classes: 1 output, sigmoid, binary cross-entropy. For $K$ classes with one per row: $K$ outputs, softmax, categorical cross-entropy. For several labels at once: one sigmoid per label.

One-hot labels take categorical cross-entropy. Whole-number labels take the sparse version: same loss, other label format.

Hidden layers: ReLU, one to three layers, narrowing. Training: [mini-batches](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/) of 32 to 256. Starting weights random and small, never all equal: equal neurons stay equal.

For a device answer: check each network against the limit first; a network over the limit is out whatever its accuracy; then weigh the gain in accuracy.

**Practice question.** (a) 40 features, 3 classes, 12,000 rows. Give layers, activations, loss, training method and parameter count. (b) A Keras model ends in `Dense(1, activation='sigmoid')` with `loss='binary_crossentropy'`, and the task has 5 classes with labels 0 to 4. What must change? (c) A door camera must answer within 20 ms. Network A: 12 ms, 91%. Network B: 35 ms, 94%. Which one, and when would the other be right?

> **Answers.** (a) One good answer: 40, 32, 16, 3. ReLU in both hidden layers, softmax at the output. Categorical cross-entropy, because each row has exactly one of three classes. Mini-batches of 64, a good estimate of the gradient at low cost per step.
>
> $$
> \begin{aligned}
> &32 \times 41 + 16 \times 33 \\
> &\quad + 3 \times 17 \\
> &= 1312 + 528 + 51 \\
> &= 1{,}891
> \end{aligned}
> $$
>
> About 6 rows per parameter.
>
> (b) Change to `Dense(5, activation='softmax')` and `sparse_categorical_crossentropy`, since labels are whole numbers. Or use one-hot labels with `categorical_crossentropy`.
>
> (c) A. Network B misses the 20 ms limit, so its 3 extra points of accuracy do not count here. On a server with no such limit, or after making B smaller, B is the better choice.

**The mistake that costs marks.** Softmax with one output. A design with no reasons: each choice earned its mark with its reason.

**Read again.** [Depth, width and designing a network](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/), [three models side by side, and in code](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/), [what a hidden layer adds](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/01-what-a-hidden-layer-adds/).

### Overfitting and data handling

Asked in 4 of 7, mostly 1-mark parts: name the problem and a remedy, dropout, early stopping, shuffling, augmentation. December 2025: 5 or 50 features with 500 rows (3 of 100).

Know by heart. Training good, [validation](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/) much worse: overfitting. Remedies: more data, fewer features, a smaller model, dropout, weight decay, early stopping. Both poor: underfitting, so try a larger model, longer training, or better features.

Dropout switches off random neurons during training only and has no parameters. Never put it on the output. Early stopping with patience 7 means: stop when the watched loss has not improved for 7 epochs.

Shuffle the training rows. Order in the test set does not change its accuracy. Augment only training data.

**Practice question.** (a) Training and validation loss of three runs: 0.05 and 0.90; 0.80 and 0.82; 0.20 and 0.25, on the same task. Name the state of each. (b) 600 rows: 6 chosen features or 120 word counts, both 80% on the training rows. Which is more likely to hold up on new rows? (c) A model has high loss on its own 20 training rows. Is more data the fix?

> **Answers.** (a) Overfitting; underfitting; the best of the three, with a small gap and low loss.
>
> (b) The 6 features: 100 rows per feature against 5, so less room to fit noise, and six weights can be read and explained. It is a judgement; a validation set decides.
>
> (c) Not by itself. Failing on 20 rows it has seen means the model is too simple or poorly trained. More data helps when training is good and validation is poor. One 2024 key says "more data" here; give the reasoning with the answer.

**The mistake that costs marks.** Calling a high training loss overfitting.

**Read again.** [Learning that generalises](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/), [training in practice](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/).

## Block 6: code

### Code questions

In December 2025, code carried 25 of 100 marks: five programs of about 20 to 30 lines, one per model, five blanks each, one mark a blank; only the missing expression is written. In January 2026, code carried 36 of 100: five programs with 3 logical errors each, 8, 8, 8, 6 and 6 marks; name the line, say what is wrong, correct it, then say what training would do if it stayed.

Writing a whole function from an empty page was not asked in those two papers. Practising it covers both other kinds, so one is included below.

Know by heart:

| Step | NumPy |
| --- | --- |
| weighted sums | `np.dot(X, w)` |
| sigmoid | `1 / (1 + np.exp(-z))` |
| ReLU | `np.maximum(0, Z)` |
| gradient | `np.dot(X.T, p - y) / N` |
| update | `w = w - lr * grad` |
| softmax sum | `np.sum(E, axis=1, keepdims=True)` |
| class | `np.argmax(P, axis=1)` |

Four checks for any program. First, the sign: error $\hat{y} - y$ goes with minus, error $y - \hat{y}$ goes with plus; see which one the program defines. Second, the shapes: a gradient has the shape of its weights. Third, the axis: rows are examples, so sums over classes use `axis=1`. Fourth, the comparison: `>=` where the paper says $z \ge 0$, and a probability compared with 0.5, not $z$.

In the code below: `lr` is the learning rate $\eta$, `D` is the number of columns of X (the ones included), `p` is the predicted probability.

All code below was run.

**Perceptron: fill five blanks.** What should replace each blank? The last lines train it on NAND.

```python
import numpy as np

def train(X, y, lr=1.0, epochs=10):
    # X: (N, d+1), first column is 1
    # y: (N,), labels 0 or 1
    N, D = X.shape
    w = ______________          # Blank 1
    for epoch in range(epochs):
        for i in range(N):
            z = np.dot(X[i], w)
            y_pred = ______________    # Blank 2
            error = ______________     # Blank 3
            w = w + ______________     # Blank 4
    return w

X = np.array([[1, 0, 0], [1, 0, 1],
              [1, 1, 0], [1, 1, 1]])
y = np.array([1, 1, 1, 0])      # NAND
w = train(X, y)
acc = ______________            # Blank 5
```

> **Answers.** Blank 1: `np.zeros(D)`, one weight per column. Blank 2: `1 if z >= 0 else 0`. Blank 3: `y[i] - y_pred`, this way round because the next line adds. Blank 4: `lr * error * X[i]`, which is zero for a right row. Blank 5: `np.mean((np.dot(X, w) >= 0) == y)`. Run: weights $(2, -2, -1)$, accuracy 1.0.

**Linear regression: find three errors.** The program runs without a message and learns the wrong thing. Find three logical errors, correct them, and say what each does.

```python
import numpy as np

def cost(y, y_pred):
    return np.mean(y_pred - y) ** 2 / 2

def step(X, y, w, lr):
    # X: (N, d+1), first column is 1
    y_pred = np.dot(X, w)
    error = y_pred - y
    grad = np.dot(X.T, error) / X.shape[1]
    return w + lr * grad

def train(X, y, lr=0.1, epochs=500):
    w = np.zeros(X.shape[1])
    for epoch in range(epochs):
        w = step(X, y, w, lr)
    return w
```

> **Answers.** In `cost`: the square stands outside the mean. Correct: `np.mean((y_pred - y) ** 2) / 2`. As written, positive and negative errors cancel: errors $1$, $0$ and $-1$ give cost 0 (the right value is $1/3$), so a poor model looks perfect. Training itself is not touched, since `step` does not use the cost.
>
> In `step`: `X.shape[1]` is the number of columns; the average is over rows. Correct: `len(y)`, or `X.shape[0]`. As written the gradient has the right direction and the wrong size, as if the learning rate had been changed.
>
> In `step`: `w + lr * grad` climbs; the error is `y_pred - y`, so it must subtract. Correct: `w - lr * grad`. This one is fatal: on the rows $x = 1, 2, 3$ with $y = 3, 5, 7$ the true cost goes 13.8, 46.4, 155.8, 522.9 in three steps. Corrected, the program reaches $w = (1.00, 2.00)$, the line the rows lie on.

**Logistic regression: find three errors.** Same task.

```python
import numpy as np

def sigmoid(z):
    return 1 / (1 + np.exp(z))

def bce(y, p):
    p = np.clip(p, 1e-12, 1 - 1e-12)
    return -np.mean(y * np.log(p)
                    + (1 - y) * np.log(p))

def step(X, y, w, lr):
    p = sigmoid(np.dot(X, w))
    grad = np.dot(X.T, p - y) / len(y)
    return w - lr * grad

def predict(X, w):
    z = np.dot(X, w)
    return (z >= 0.5).astype(int)
```

> **Answers.** `sigmoid` lacks the minus: correct is `1 / (1 + np.exp(-z))`. As written it falls as $z$ rises: $z = 2$ gives 0.119 instead of 0.881. The gradient then points the wrong way and training pushes the weights away from the answer.
>
> `bce`: the second term needs `np.log(1 - p)`. As written the two terms add to $-\log p$ for every row, whatever the label, so the printed loss rewards calling everything class 1.
>
> `predict` compares $z$ with 0.5; compare the probability instead: `(sigmoid(z) >= 0.5)`, or equivalently `z >= 0`. As written a row with $z = 0.2$ has probability 0.55 and is called class 0; the cut really sits at probability 0.622.
>
> The gradient line is right: `p - y` with a minus in the update.

**Softmax regression: fill five blanks.**

```python
import numpy as np

def softmax(Z):
    # Z: (N, K), one row per example
    Z = Z - np.max(Z, axis=1, keepdims=True)
    E = np.exp(Z)
    return ______________       # Blank 1

def cce(Y, P):
    # Y, P: (N, K), Y is one-hot
    logs = Y * np.log(P + 1e-12)
    return ______________       # Blank 2

def train(X, Y, lr=0.5, epochs=300):
    N, D = X.shape
    K = Y.shape[1]
    W = ______________          # Blank 3
    for epoch in range(epochs):
        P = softmax(np.dot(X, W))
        grad = ______________   # Blank 4
        W = W - lr * grad
    return W

def predict(X, W):
    Z = np.dot(X, W)
    return ______________       # Blank 5
```

> **Answers.** Blank 1: `E / np.sum(E, axis=1, keepdims=True)`. Each row is divided by its own sum; `keepdims` keeps the sums as a column so the division lines up.
>
> Blank 2: `-np.mean(np.sum(logs, axis=1))`. Sum over classes, mean over rows, minus sign.
>
> Blank 3: `np.zeros((D, K))`. A row per input, a column per class (small random numbers are right too).
>
> Blank 4: `np.dot(X.T, P - Y) / N`.
>
> Blank 5: `np.argmax(Z, axis=1)`. Softmax keeps the order, so the logits are enough.
>
> A check to know: with zero weights and $K = 3$ the first loss is $\ln 3 = 1.099$.

**Two-layer network: write the functions.** Write `forward` and `backward` for one hidden ReLU layer of $m$ neurons and one sigmoid output with binary cross-entropy. X is (N, d), Y is (N, 1), W1 is (d, m), W2 is (m, 1). Return all four gradients. Hint: write the shape beside each line first.

> **Answers.**
>
> ```python
> import numpy as np
>
> def forward(X, W1, b1, W2, b2):
>     Z1 = np.dot(X, W1) + b1        # (N, m)
>     A1 = np.maximum(0, Z1)         # (N, m)
>     Z2 = np.dot(A1, W2) + b2       # (N, 1)
>     A2 = 1 / (1 + np.exp(-Z2))     # (N, 1)
>     return Z1, A1, A2
>
> def backward(X, Y, Z1, A1, A2, W2):
>     N = X.shape[0]
>     dZ2 = A2 - Y                   # (N, 1)
>     dW2 = np.dot(A1.T, dZ2) / N    # (m, 1)
>     db2 = np.mean(dZ2, axis=0)     # (1,)
>     dA1 = np.dot(dZ2, W2.T)        # (N, m)
>     dZ1 = dA1 * (Z1 > 0)           # (N, m)
>     dW1 = np.dot(X.T, dZ1) / N     # (d, m)
>     db1 = np.mean(dZ1, axis=0)     # (m,)
>     return dW1, db1, dW2, db2
> ```
>
> The shapes decide most lines: `dW1` must be (d, m), and only `X.T` times `dZ1` gives that. `Z1 > 0` is ReLU's slope. Divide by N once per gradient, not in `dZ2` as well. Checked against slopes measured by nudging each parameter: they agree to 9 decimals. With the numbers of the backpropagation question it gives the same $-0.426$ and $0.213$. (There $W^{[1]}$ had one row per neuron, as in the posts; here `W1` has one column per neuron, as in the papers' code, so it is the transpose.)

**The mistake that costs marks.** Writing whole programs when only the expression is asked. Naming a fourth "error" that is a matter of style.

**Read again.** [The three models in code](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/), [the perceptron in code](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/), [the matrix form in NumPy](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/), [backpropagation for a batch](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/).

## Block 7: convolutional networks

CNNs are in the syllabus, in none of the 7 mid-sem papers, and in all 7 end-sem papers. The question types below come from the end-sem papers.

### Convolution and pooling

End-sem papers: convolve a small matrix with a small filter (2 of 40), max against average pooling (1 of 40).

Know by heart. Slide the kernel over the input. At each position, multiply cell by cell, add, then add the bias. There is no flipping in deep learning. Apply ReLU on each value. [Max pooling](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/) keeps the largest of each window, average pooling the mean. Pooling has no weights.

A kernel learns like any weight: the gradient of one kernel cell equals the sum over all positions of (slope arriving at that output) times (input value that cell multiplied there). The gradient of the bias equals the sum of the arriving slopes.

**Practice question.** An image, 4 by 4, rows $(1,2,0,1)$, $(0,1,3,2)$, $(2,1,0,1)$, $(1,0,2,3)$. Kernel 2 by 2, rows $(1, 0)$ and $(0, -1)$, bias 0, stride 1, no padding. (a) The feature map. (b) After ReLU, then 2 by 2 max pooling with stride 1, and average pooling. (c) Separate small case: only the top left 3 by 3 of the image is used, giving a 2 by 2 map, and the slopes of the loss arriving at that map are, by rows, $(0.5, 0)$ and $(-1, 0)$. Find the gradient of each kernel cell and of the bias, and the kernel after a step with $\eta = 0.1$.

> **Answers.** (a) Each output is the top-left cell of the patch minus the bottom-right cell. First: $1 \times 1 + 0 + 0 + (-1) \times 1 = 0$. Feature map rows: $(0,-1,-2)$, $(-1,1,2)$, $(2,-1,-3)$.
>
> (b) ReLU rows: $(0,0,0)$, $(0,1,2)$, $(2,0,0)$. Max pooling rows: $(1,2)$, $(2,2)$. Average pooling rows: $(0.25,0.75)$, $(0.75,0.75)$.
>
> (c) The nonzero slopes sit at the top-left output (its patch has rows $(1,2)$, $(0,1)$) and the bottom-left output (its patch has rows $(0,1)$, $(2,1)$).
>
> Top-left cell of the kernel:
>
> $$
> 0.5 \times 1 + (-1) \times 0 = 0.5
> $$
>
> Top-right: $0.5 \times 2 + (-1) \times 1 = 0$. Bottom-left: $0.5 \times 0 + (-1) \times 2 = -2$. Bottom-right: $0.5 \times 1 + (-1) \times 1 = -0.5$. Bias: $0.5 + (-1) = -0.5$.
>
> New kernel rows: $(0.95, 0)$, $(0.2, -0.95)$, new bias $0.05$.

**The mistake that costs marks.** An output as large as the input when there is no padding. Giving pooling weights. Updating each position's copy separately when the kernel is shared.

**Read again.** [Convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/), [convolution, ReLU and pooling](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/), [across channels](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/), [how a CNN learns its kernels](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/07-how-a-cnn-learns-its-kernels/), [why images need a different network](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/).

### Layer sizes in a CNN

This is the most asked CNN material in the end-sem papers: output size after each layer (3 to 4 of 40), a full table of sizes, weights and biases (8 of 30), parameters of a layer, the flattened size, missing kernel sizes to fill, an extra input channel, receptive field.

Know by heart. Output side, where $n$ is the input side, $k$ is the kernel size, $p$ is the padding and $s$ is the stride:

$$
\left\lfloor \frac{n + 2p - k}{s}
\right\rfloor + 1
$$

The same formula applies to pooling. Output depth equals the number of filters; pooling keeps the depth. Parameters of a convolutional layer, where $C_{in}$ is the input channels and $C_{out}$ is the number of filters:

$$
(k \cdot k \cdot C_{in} + 1) \cdot C_{out}
$$

A fully connected layer: $n_{out}(n_{in} + 1)$. Pooling, ReLU and flatten: 0 parameters.

Same padding at stride 1: $p = (k - 1)/2$ for odd $k$.

[Receptive field](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/) is the patch of the input one output value depends on. Start with field 1 and jump 1. Each layer: the field grows by $(k - 1)$ times the jump so far, then the jump is multiplied by the stride. Pooling counts as a layer.

[Dilation](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/05-dilated-convolution/) rate $r$: the kernel spans $k + (k - 1)(r - 1)$; use that in the size formula. No extra weights.

**Practice question.** Input 64 by 64 by 3. Conv1: 8 filters 5 by 5, stride 1, padding 2. Max pool 2 by 2, stride 2. Conv2: 16 filters 3 by 3, stride 2, no padding. Max pool 2 by 2, stride 2. Flatten. Fully connected 32. Fully connected 4. (a) Every output shape and parameter count. (b) The receptive field of one value after the last pooling. (c) A fourth input channel is added. Which counts change? (d) Conv2 is replaced by a 3 by 3 kernel with dilation rate 2 at stride 1, no padding. Its output side and its parameters?

> **Answers.** (a)
>
> | Layer | Output | Params |
> | --- | --- | --- |
> | Conv1 | 64,64,8 | 608 |
> | Pool | 32,32,8 | 0 |
> | Conv2 | 15,15,16 | 1,168 |
> | Pool | 7,7,16 | 0 |
> | Flatten | 784 | 0 |
> | FC 32 | 32 | 25,120 |
> | FC 4 | 4 | 132 |
>
> Conv1 side: $(64 + 4 - 5)/1 + 1 = 64$. Parameters: $(75 + 1) \times 8 = 608$. Conv2 side: $(32 - 3)/2 = 14.5$, round down to 14, plus 1 is 15. Parameters: $(9 \times 8 + 1) \times 16 = 1{,}168$. Second pool: $(15 - 2)/2 = 6.5$, down to 6, plus 1 is 7. Flatten: $7 \times 7 \times 16 = 784$. FC: $32 \times 785 = 25{,}120$; $4 \times 33 = 132$. Total 27,028; the first fully connected layer holds 93% of it.
>
> (b)
>
> | Layer | Field | Jump after |
> | --- | --- | --- |
> | Conv1 | 5 | 1 |
> | Pool | 6 | 2 |
> | Conv2 | 10 | 4 |
> | Pool | 14 | 8 |
>
> Conv2: $6 + 2 \times 2 = 10$. Last pool: $10 + 1 \times 4 = 14$. One value sees a 14 by 14 patch.
>
> (c) Only Conv1 changes: $(5 \times 5 \times 4 + 1) \times 8 = 808$, 200 more. All later layers read Conv1's 8 maps, whose shape is unchanged.
>
> (d) Span: $3 + 2 \times 1 = 5$. Side: $32 - 5 + 1 = 28$. Parameters still 1,168 (the fully connected layer after it would change, since the flattened size changes).

**The mistake that costs marks.** Leaving out the input channels, or using the image's 3 in a later layer. Rounding up. A bias per input at the first fully connected layer.

**Read again.** [Stride, padding and output size](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/), [counting parameters in a CNN](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/), [the receptive field](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/), [dilated convolution](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/05-dilated-convolution/).

### CNN building blocks

End-sem papers: parameters of a Network in Network block, a convolution followed by two 1 by 1 convolutions (5 and 6 of 30); transfer learning or training from scratch, with the count of the new last layers (5 of 120); why a CNN suits images (1 of 40); stride against pooling.

Know by heart. The pipeline: (convolution, ReLU, pooling) repeated, flatten, fully connected, softmax. Why it suits images: small local patches, shared weights, the same pattern found anywhere.

A [1 by 1 convolution](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/) mixes channels at each pixel, keeps height and width, and has $(C_{in} + 1) \cdot C_{out}$ parameters. Placed before a 5 by 5, it makes that layer cheap by reducing the channel count first.

Inception: 1 by 1, 3 by 3, 5 by 5 and pooling side by side, their maps stacked by depth.

A [residual block](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/) computes $y = F(x) + x$. Its slope is $1 + F'(x)$, so the gradient has a path that is not multiplied down.

[Transfer learning](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/): keep pre-trained layers, replace the last layer. Small and similar data: train only the new head. Large and similar: fine-tune all with a small rate. Small and different: fine-tune the later layers. Large and different: train every layer.

Stride or pooling: both shrink the map. A strided convolution learns how and has weights; pooling has none.

**Practice question.** (a) A 32 by 32 by 64 input goes to 32 filters of 5 by 5 (padding 2). Parameters? (b) A 1 by 1 convolution with 16 filters is put in front. Total now, and the saving? (c) A block on a grayscale image: 96 filters of 5 by 5, then two 1 by 1 convolutions with 96 filters each. Parameters? (d) 900 photos of 6 kinds of leaf, and a network pre-trained on everyday photos whose last hidden layer has 512 values. What do you train, and how many parameters is that?

> **Answers.** (a) $(25 \times 64 + 1) \times 32 = 51{,}232$.
>
> (b) The 1 by 1 layer: $65 \times 16 = 1{,}040$. The 5 by 5 layer now reads 16 channels: $(25 \times 16 + 1) \times 32 = 12{,}832$. Total $13{,}872$, about 3.7 times fewer. The output is still 32 by 32 by 32.
>
> (c) The 5 by 5 layer on 1 channel: $(25 + 1) \times 96 = 2{,}496$. Each 1 by 1 layer: $97 \times 96 = 9{,}312$. Total: $2{,}496 + 18{,}624 = 21{,}120$. The image size is not needed.
>
> (d) Few images, and photos like the ones it was trained on: freeze the pre-trained layers, put a softmax layer with 6 outputs on top and train only that. Parameters: $6 \times 513 = 3{,}078$. Add augmentation; if the score stalls, unfreeze the last layers with a small rate.

**The mistake that costs marks.** Writing $1 \times 1 + 1$ parameters for a 1 by 1 filter, forgetting that it spans all input channels.

**Read again.** [How a CNN is built](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/), [1 by 1 convolution and Inception](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/), [residual connections and famous CNNs](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/), [transfer learning](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/).

## Block 8: older questions

These topics were common in the papers of 30 marks, and absent from both of the two newest.

### Networks built by hand

Asked in 5 of 7: XOR or XNOR of $n$ inputs, how many perceptrons and how deep (4 papers, 2 to 5 of 30); a truth table with 4 inputs (5 of 30); a rectangle in the plane (6 of 30).

Know by heart, [truth table method](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/06-building-a-network-by-hand/). Use one hidden neuron per row whose output is 1. For that row, give weight $+1$ to each input that is 1, weight $-1$ to each input that is 0, and set the bias to $0.5$ minus the number of ones. The output neuron computes OR: all weights 1, bias $-0.5$.

For a [region with straight sides](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/06-building-a-network-by-hand/) (convex, meaning without a dent): one hidden neuron per side, outputting 1 on the inside; the output neuron computes AND: all weights 1, bias $0.5$ minus the number of sides. A shape with a dent is cut into convex pieces, one AND per piece, joined by an OR in one more layer.

For a single AND or OR of inputs that are 0 or 1: weight 1 for a plain input, $-1$ for one with NOT. The bias of an AND is $0.5$ minus the number of plain inputs. The bias of an OR is the number of inputs with NOT, minus $0.5$.

[XOR](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) of $n$ inputs with one hidden layer needs $2^{n-1}$ hidden neurons and 1 output. Built from 2-input XORs of 3 perceptrons each: $3(n - 1)$ perceptrons in $2\lceil \log_2 n \rceil$ layers. When $n$ is not a power of 2, this count lets an input skip a layer. XNOR has the same counts.

Two official keys disagree for $n = 6$ with one hidden layer: 32 and 64. One neuron per row with output 1 gives $2^5 = 32$. Name the construction beside the number: other constructions, with fewer neurons, also exist, and a 2024 key counts 5 perceptrons for 3 inputs where the blocks above need 6.

**Practice question.** (a) A network that outputs 1 inside the triangle $x_1 \ge 0$, $x_2 \ge 0$, $x_1 + x_2 \le 4$. Test $(1, 1)$ and $(3, 2)$. (b) The output is 1 only for ABC = 010, 101 and 110. Give the hidden neuron for 101 and the size of the network. (c) XOR of 5 inputs: perceptrons with one hidden layer and as a tree of 2-input XORs.

> **Answers.** (a) Hidden neurons: $h_1 = \text{step}(x_1)$, $h_2 = \text{step}(x_2)$, $h_3 = \text{step}(4 - x_1 - x_2)$. Output: $\text{step}(h_1 + h_2 + h_3 - 2.5)$.
>
> $(1, 1)$: $h = (1, 1, 1)$, sum $0.5$, output 1. $(3, 2)$: $4 - 5 = -1$, $h = (1, 1, 0)$, sum $-0.5$, output 0.
>
> (b) The neuron for 101: $\text{step}(A - B + C - 1.5)$. Row 101 gives $0.5$, every other row gives $-0.5$ or less. Three hidden neurons and an OR: width 3, two layers of perceptrons.
>
> (c) One hidden layer: $2^4 = 16$ hidden and 1 output, 17. Tree: $3 \times 4 = 12$ perceptrons in $2 \times 3 = 6$ layers (an input that waits a level is passed on unchanged and not counted).

**The mistake that costs marks.** The wrong side of a line: test one point inside the region for each side.

**Read again.** [Building a small network by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/06-building-a-network-by-hand/), [hidden layers bend the boundary](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/), [XOR](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/).

### Computational graphs

Asked in 4 of 7, all in the 30-mark papers: a polynomial (3), relu(ax + by + c) (5), the sigmoid (5), the squared length of Wx (6).

Know by heart. One operation per node. Values flow forward. At each node, multiply the slope arriving from the right by the node's own local slope. Where a variable is used twice, add the paths. A sum node passes the slope on. A product node passes it times the other input. Square: times $2 \times$ the value. $e^u$: times its own output. $1/r$: times $-1/r^2$.

For $f = \lVert Wx \rVert^2$ with $q = Wx$: $\nabla_q f = 2q$, $\nabla_W f = 2q\,x^T$, $\nabla_x f = W^T(2q)$.

**Practice question.** (a) $f = (x + y)(xz)$ at $x = 2$, $y = 1$, $z = -1$: values on the graph and all three slopes. (b) $f = \lVert Wx \rVert^2$ with rows of $W$ equal to $(1, 2)$ and $(0, -1)$, and $x = (1, -1)$: $q$, $f$, and the slopes for $q$, $W$ and $x$.

> **Answers.** (a) Let $p = x + y = 3$, $q = xz = -2$, $f = pq = -6$.
>
> $\partial f/\partial p = q = -2$. $\partial f/\partial q = p = 3$. Slope in $y$: $-2$. Slope in $z$: $3 \times x = 6$. Slope in $x$ has two paths: $-2 \times 1 + 3 \times z = -2 - 3 = -5$.
>
> Check: $f = x^2 z + xyz$, slope in $x$ is $2xz + yz = -4 - 1 = -5$.
>
> (b) $q = (-1, 1)$, $f = 1 + 1 = 2$, $2q = (-2, 2)$.
>
> $\nabla_W f$ has rows $(-2, 2)$ and $(2, -2)$.
>
> $\nabla_x f = (-2, -6)$.

**The mistake that costs marks.** Forgetting one path for a shared variable. In $1/r$, putting the output where $r$ belongs (one official key did this).

A check for the sigmoid graph: the final slope must equal $f(1 - f)$.

**Read again.** [The chain rule on one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/), [one neuron trained by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/02-one-neuron-trained-by-hand/).

### Cross-entropy derivatives

Asked in 2 of 7, 5 of 30 each: derive $\partial L / \partial z$ for binary (2023 regular) and categorical cross-entropy (2023 makeup). End-sem papers also ask why cross-entropy and not MSE for a classifier.

Know by heart. Both end in prediction minus target. For binary cross-entropy:

$$
\begin{aligned}
\frac{\partial L}{\partial \hat{y}}
&= \frac{\hat{y} - y}
{\hat{y}(1 - \hat{y})}
\end{aligned}
$$

and $\partial \hat{y}/\partial z = \hat{y}(1 - \hat{y})$, which cancel. For [categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/), the softmax slopes are $\hat{y}_k(1 - \hat{y}_k)$ in its own logit and $-\hat{y}_j \hat{y}_k$ in another.

**Practice question.** (a) Derive $\partial L/\partial z_k = \hat{y}_k - y_k$ for softmax with $L = -\sum_j y_j \ln \hat{y}_j$. (b) A sigmoid neuron has $z = -2$ and label 1. The slope of the loss in $z$ for binary cross-entropy and for half the squared error? What does the difference mean for training?

> **Answers.** (a) $\partial L / \partial \hat{y}_j = -y_j/\hat{y}_j$. Add over all classes $j$, because $z_k$ moves every probability:
>
> $$
> \begin{aligned}
> \frac{\partial L}{\partial z_k}
> &= -y_k(1 - \hat{y}_k) \\
> &\quad + \sum_{j \ne k} y_j \hat{y}_k \\
> &= -y_k + \hat{y}_k \sum_{j} y_j \\
> &= \hat{y}_k - y_k
> \end{aligned}
> $$
>
> The last step uses the fact that a one-hot label adds to 1.
>
> (b) $\hat{y} = \sigma(-2) = 0.119$.
>
> Cross-entropy slope: $0.119 - 1 = -0.881$.
>
> Squared error slope:
>
> $$
> \begin{aligned}
> &-0.881 \times 0.119 \\
> &\quad \times 0.881 = -0.092
> \end{aligned}
> $$
>
> The neuron is confidently wrong, and squared error gives a slope about ten times smaller, because the sigmoid is flat there. Cross-entropy cancels that factor and learns fast from bad mistakes.

**The mistake that costs marks.** Stopping at $-y_k(1 - \hat{y}_k)$, which leaves out the other classes (the 2023 makeup key stops there).

**Read again.** [Binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/), [categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/), [the derivatives to remember](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/).

### What deep learning is

Asked in 1 of 7: why deep learning for long audio or text (2024 makeup, 1 of 30).

Know by heart. A [deep network](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/) has several layers and learns its features from raw data, simple ones first, then combinations. It suits large sets of unstructured data (images, sound, text). On small tables, simpler models are often as good, cheaper and easier to explain.

**Practice question.** For each, deep network or a simpler model, with one reason: (a) 800 rows of loan data with 10 columns; (b) 50,000 labelled audio clips.

> **Answers.** (a) A simpler model such as logistic regression or a tree: few rows, columns already meaningful, easy to explain.
>
> (b) A deep network: raw sound has no ready columns, the layers learn features from short patterns up to words, and there is enough data.

**Read again.** [What deep learning is](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/), [a tour of the networks](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/), [data, features and labels](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/), [why deep learning](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/).

---

When the blocks are done, sit the [practice paper](/library/ai-ml-course/semester-1/mid-sem-revision/06-deep-neural-networks-practice-paper/) with a clock.
