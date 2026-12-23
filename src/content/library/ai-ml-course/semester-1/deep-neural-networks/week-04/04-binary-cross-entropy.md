---
title: "Binary cross-entropy: the loss for one neuron that says yes or no"
date: 2026-11-22
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Where binary cross-entropy comes from, why it beats squared error for a sigmoid neuron, and the gradient that makes training simple."
---

A [logistic regression neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) computes a weighted sum $z$, then passes it through a sigmoid to get $\hat{y} = \sigma(z)$, a number between 0 and 1 read as the chance of class 1. With random weights those chances are wrong. Training needs a loss: one number for how wrong the chances are, which gradient descent can make smaller. For a neuron that answers yes or no, that loss is **binary cross-entropy** (BCE).

## One loss for each kind of problem

Different problems call for different losses.

| Problem, and the model's output | Usual loss |
| --- | --- |
| Regression: a number | mean squared error |
| Binary classification: the chance of class 1 | binary cross-entropy |
| Multi-class classification: a chance for each class | categorical cross-entropy |

[Mean squared error](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) (MSE) averages the squared gaps between prediction and true value. We [first met BCE in week 1](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/) with two rows, its two curves, and facts about logs. This post is about where each part comes from. [Categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/) extends the same idea to more than two classes (week 5).

## Two classes, one number

The model outputs one number, $\hat{y}$. Where is the chance of class 0? There are only two classes, and the chances add to 1, so the chance of class 0 is $1 - \hat{y}$.

```figure
split
Two bars showing how one number gives both class chances.
```

If the model says there is an 80 percent chance of passing, the chance of a re-sit is 0.2. At 95 percent, the re-sit chance falls to 0.05. One number carries all the information.

The true label works the same way. $y$ is 1 for class 1, and $1 - y$ is 1 for class 0. Each class has a true value and a predicted chance: $y$ paired with $\hat{y}$ for class 1, and $1 - y$ paired with $1 - \hat{y}$ for class 0.

Before we look at the formula, a question. A model is 80 percent sure a student passes. Which number is $y$ and which is $\hat{y}$? The predicted chance is $\hat{y} = 0.8$. The true label $y$ is whether the student really passes, 1 or 0, known only from the data.

## The loss of one example

The loss for one example $i$ is:

$$
\begin{aligned}
&\ell^{(i)} = \\
&\;-\big[\, y^{(i)} \log \hat{y}^{(i)} \\
&\quad + (1 - y^{(i)}) \log (1 - \hat{y}^{(i)}) \,\big]
\end{aligned}
$$

The superscript [$(i)$ is the number of the example](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/), not a power. A subscript is kept for a feature: $x_j^{(i)}$ means feature $j$ of example $i$.

Here $y^{(i)}$ is the true label: 1 for the positive class, 0 for the negative class, and always exactly one of the two. $\hat{y}^{(i)}$ is the chance the model gives to class 1, strictly between 0 and 1 for a sigmoid output, so both logarithms exist. It is a chance, not a class. $\log$ means the natural logarithm throughout this post. The bracket matters: the minus in front applies to both terms.

Each term is a true value times the log of its own class's predicted chance. $y$ multiplies the log for class 1, and $1 - y$ multiplies the log for class 0.

Since $y$ is always 0 or 1, one of the two terms is always multiplied by zero.

```figure
switch
The label switches one term off. When y is 1 only the first term survives. When y is 0 only the second survives.
```

What remains in each case:

- $y = 1$: only $-\log \hat{y}$. Large when $\hat{y}$ is far from 1.
- $y = 0$: only $-\log(1 - \hat{y})$. Large when $\hat{y}$ is far from 0.

Two losses in one line, and the label picks which one applies. If you are used to Java, you can read it as an `if` written as arithmetic: `y == 1 ? -log(yHat) : -log(1 - yHat)`. The reason for multiplying instead of branching is that one formula can be summed over many examples and differentiated.

## How the log punishes a wrong answer

The natural log of a number between 0 and 1 is negative, and $\log 1 = 0$ ([a reminder from week 1](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/)). As the input approaches 0 the log falls without limit. The minus sign in front flips this: every loss is positive or zero, and lower is better, as for every loss.

For a positive example, $-\log \hat{y}$ is 0 for a perfect answer and grows without limit as $\hat{y}$ nears 0.

```figure
ladder
Bars of the loss for a positive example at five predicted chances, from nearly right to confidently wrong.
```

At $\hat{y} = 0.9$ the loss is only 0.105, nearly right. At $\hat{y} = 0.6$ it is 0.511, and at $\hat{y} = 0.5$ (a coin toss) it is 0.693. Drop to $\hat{y} = 0.1$ and the loss jumps to 2.303. At $\hat{y} = 0.01$, confidently wrong, it reaches 4.605.

From 0.9 down to 0.6 the loss rises by 0.41. From 0.1 down to 0.01 it rises by 2.30. Each time $\hat{y}$ is divided by 10 the loss grows by the same amount, $\log 10 = 2.303$. There is no ceiling. A model that is sure of the wrong answer is punished far more than one that is merely unsure. The growth is logarithmic, not exponential, though it has no upper bound.

The two cases are mirror images (the [curves drawn in week 1](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/#fig-bce)). $-\log \hat{y}$ falls to 0 at $\hat{y} = 1$. $-\log(1 - \hat{y})$ starts at 0 at $\hat{y} = 0$ and rises without limit near 1. They cross at $\hat{y} = 0.5$, where both equal $\log 2 = 0.693$.

## Five examples

Here are the five examples from the [sigmoid post](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/#fig-labels), classified right or wrong by the 0.5 rule (class 1 when $\hat{y}$ is 0.5 or more):

| Ex. | $y$ | $\hat{y}$ | Loss |
| --- | --- | --- | --- |
| 1 | 1 | 0.599 | 0.512, right |
| 2 | 0 | 0.401 | 0.512, right |
| 3 | 1 | 0.599 | 0.512, right |
| 4 | 1 | 0.198 | 1.619, wrong |
| 5 | 0 | 0.646 | 1.038, wrong |

For example 1, $y = 1$, so the loss is $-\log 0.599 = 0.512$. For example 2, $y = 0$, so the log is of $1 - 0.401 = 0.599$, giving the same 0.512. For example 5, a negative predicted as class 1, $1 - 0.646 = 0.354$, and $-\log 0.354 = 1.038$. For example 4, a positive predicted as class 0, $-\log 0.198 = 1.619$. These losses are computed from the rounded predictions shown in the table; the unrounded ones give 0.513, 1.620 and 1.037.

The wrong ones cost about 3 times (example 4) and 2 times (example 5) as much as a right one. The right ones still cost something: the model was barely sure. A loss of exactly 0 happens only at $\hat{y} = 1$ for a positive or $\hat{y} = 0$ for a negative, and a sigmoid gets close to these but never reaches them.

The mean over all five is the BCE of this small data set: 0.839.

## Building the formula from two penalties

There is no need to memorise the formula. Five steps, one per box of the figure, with the new part highlighted from step 2 on:

```figure
build
Five boxes building the binary cross-entropy formula one step at a time.
```

1. A penalty for each class: $-\log \hat{y}$ for class 1, $-\log(1 - \hat{y})$ for class 0.
2. Each penalty applies only to examples of its own class: multiply by that class's true value, $y$ or $1 - y$.
3. Both kinds of mistake add to the loss: add the two products.
4. Both terms carry a minus sign: take it outside a bracket. One example's loss $\ell^{(i)}$ is now complete.
5. A data set of $N$ examples: average the losses.

The average is the cost $J$, the number that training makes small:

$$
\begin{aligned}
&J(w) = -\frac{1}{N} \sum_{i=1}^{N} \\
&\;\big[\, y^{(i)} \log \hat{y}^{(i)} \\
&\quad + (1 - y^{(i)}) \log (1 - \hat{y}^{(i)}) \,\big]
\end{aligned}
$$

This is a function of the weights $w$, because every $\hat{y}^{(i)} = \sigma(w^T x^{(i)})$ depends on them. The labels and inputs are fixed by the data. Here $x$ starts with a 1 and $w$ starts with the bias $w_0$.

The goal of training is to find the weights that make $J$ as low as possible:

$$
w^* = \arg\min_{w} J(w)
$$

**Argmin** means the argument that gives the minimum: the $w$ at which $J$ is lowest, not the lowest $J$ itself. $\min_w J(w)$ is a loss, a number such as 0.17. $\arg\min_w J(w)$ is a set of weights. In Java, `Collections.min(list)` returns the smallest element; argmin would return the index of that element. The star on $w^*$ marks the best weights.

## Why not squared error?

Squared error served linear regression. Why not use it here? It can be computed, since the chances are continuous values between 0 and 1. The trouble is the sigmoid they come from.

There are two faults. First, the slope is almost zero when the model is confidently wrong. Second, the cost is not shaped like one bowl in the weights.

The slope that matters is the slope of the loss against $z$. Every weight's slope is that number times the weight's input (derived further down in this post). With squared error $L = \frac{1}{2}(\hat{y} - y)^2$, the [chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) gives:

$$
\frac{\partial L}{\partial z} = (\hat{y} - y) \cdot \hat{y}(1 - \hat{y})
$$

The first factor, $\hat{y} - y$, is the slope of $L$ against $\hat{y}$. The second, $\hat{y}(1 - \hat{y})$, is the [slope of the sigmoid](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/). With BCE the same slope turns out to be $\hat{y} - y$ alone. Here are the two slopes against $z$ for a positive example ($y = 1$), from confidently wrong at 0.01 to nearly right at 0.9. In brackets is how many times stronger the BCE slope is:

| $\hat{y}$ | Sq. error | BCE |
| --- | --- | --- |
| 0.01 | $-0.0098$ | $-0.99$ (101 times) |
| 0.1 | $-0.081$ | $-0.9$ (11 times) |
| 0.5 | $-0.125$ | $-0.5$ (4 times) |
| 0.9 | $-0.009$ | $-0.1$ (11 times) |

The first row is the problem. The model gives a 1 percent chance to a true positive, the prediction is completely wrong, and yet squared error gives almost no slope. The sigmoid is nearly flat out there, and its slope multiplies everything. The weights then hardly move, just when the model most needs correcting. The BCE slope is largest in size there, close to $-1$.

A second sign of trouble ([week 1](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/)): labels are 0 and 1, so $(\hat{y} - y)^2$ never passes 1. A completely wrong answer costs little.

## One bowl in the weights

Consider four students who studied 1, 2, 3, and 4 hours. The first two failed, the last two passed. (The [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/) works them by hand.)

```figure
bowl
Cost against the weight on hours, with the bias held at minus 5. Binary cross-entropy makes one bowl. Squared error is flat on the left, dips, and is still rising at the right edge.
```

The figure shows a slice through the cost, with the bias held at $-5$ and only the weight on hours changing.

The BCE slice is one bowl. It has its lowest point at a weight of about 2.13, where the cost is 0.174. The squared-error slice (using the half, averaged over the four students) has a lowest point near the same place, at about 2.07. But from the left edge ($-2$) to a weight of about 0 the squared-error cost stays flat, at about 0.25. On the right side it climbs and is still rising at the edge of the picture. It levels off towards 0.25 again mostly beyond that edge. Start on that flat left part and gradient descent has almost no slope to follow.

Gradient descent works well on [one bowl](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/): with a small enough learning rate, steps downhill from any start head for the bottom. A function shaped like one bowl is [**convex**](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/): any low point is the lowest of all, with no smaller dips to get stuck in. The squared-error slice, flat then bending down, is not convex.

It is tempting to think that the two curves of the loss against $\hat{y}$ add up to the bowl we need. But they are never added for one example, because the label switches one off. What has to be a bowl is $J$ as a function of the weights, because gradient descent moves the weights.

> **Deeper.** Why BCE is convex in the weights. Write each case of the loss in terms of $z$, using $\hat{y} = 1/(1 + e^{-z})$:
>
> $$
> \begin{aligned}
> -\log \hat{y} &= \log(1 + e^{-z}) \\
> -\log(1 - \hat{y}) &= \log(1 + e^{z})
> \end{aligned}
> $$
>
> The first follows from $-\log(1/a) = \log a$. For the second, $1 - \hat{y} = e^{-z}/(1 + e^{-z})$; dividing top and bottom by $e^{-z}$ gives $1/(1 + e^{z})$.
>
> The slopes against $z$ use the fact that the derivative of $\log(1 + u)$ is the derivative of $u$ divided by $1 + u$:
>
> $$
> \begin{aligned}
> \frac{d}{dz} \log(1 + e^{-z})
> &= \frac{-e^{-z}}{1 + e^{-z}} \\
> &= -(1 - \hat{y}) \\
> &= \hat{y} - 1 \\
> \frac{d}{dz} \log(1 + e^{z})
> &= \frac{e^{z}}{1 + e^{z}} \\
> &= \hat{y}
> \end{aligned}
> $$
>
> The last step of the second: dividing top and bottom by $e^{z}$. Both results are $\hat{y} - y$, with $y = 1$ and $y = 0$ respectively. These are the BCE slopes used in the table above.
>
> $\hat{y} - 1$ and $\hat{y}$ differ by a constant, so the second derivative is the same for both: the slope of the sigmoid, $\hat{y}(1 - \hat{y})$, which is positive for every $z$. A second derivative that is never negative means the function curves upward everywhere, which means it is convex. So both cases are convex in $z$.
>
> Since $z = w^T x$ is a straight-line function of the weights, and a convex function of a straight-line function is convex, both cases are convex in the weights. A sum of convex functions is convex, and dividing by $N$ keeps it so. Therefore $J(w)$ is convex in the weights, for any data.

> **Deeper.** Convex does not promise a lowest point at finite weights. Data that a straight boundary splits perfectly, such as these four students with the bias free too, lets the cost keep falling towards 0 as training makes the weights grow, never reaching a bottom. In the slice above the bias is fixed at $-5$, so the slice does have a bottom. The [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/) shows the weights growing, and stopping the training early.

## Where the formula comes from

> **Deeper.** The source is **maximum likelihood**. The chance the model gives to an example's true label is $\hat{y}$ if $y = 1$, or $1 - \hat{y}$ if $y = 0$. Both can be written in one expression, since a power of 0 gives 1:
>
> $$
> \hat{y}^{y}(1 - \hat{y})^{1 - y}
> $$
>
> This is the [Bernoulli distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/), the distribution of a variable with values 0 and 1.
>
> If the examples are independent of each other, the chance of all the labels is the product over the examples. This product is the **likelihood** of the weights:
>
> $$
> \begin{aligned}
> &\mathcal{L}(w) = \\
> &\prod_{i=1}^{N} \left(\hat{y}^{(i)}\right)^{y^{(i)}} \left(1 - \hat{y}^{(i)}\right)^{1 - y^{(i)}}
> \end{aligned}
> $$
>
> Here $\prod$ means multiply over all $i$, as $\sum$ means add. Maximum likelihood asks for the weights that make the observed labels most likely.
>
> A product of many small numbers is awkward. Taking the log turns it into a sum:
>
> $$
> \begin{aligned}
> &\log \mathcal{L}(w) = \sum_{i=1}^{N} \\
> &\;\big[\, y^{(i)} \log \hat{y}^{(i)} \\
> &\quad + (1 - y^{(i)}) \log(1 - \hat{y}^{(i)}) \,\big]
> \end{aligned}
> $$
>
> The log rises whenever its input rises, so the best weights stay the same. Flipping the sign turns the largest into the smallest. Dividing by $N$ makes it an average. The result is $J(w)$.
>
> As a check: four students, all weights 0, so every $\hat{y} = 0.5$. The likelihood is $0.5^4 = 0.0625$, and $J = -\log(0.0625)/4 = 0.693$.

## The gradient, and why the update is so simple

Training uses the same [update rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) as before:

$$
w \leftarrow w - \eta \, \frac{\partial J}{\partial w}
$$

Here $\eta$ is the learning rate, a positive number, and $\partial J / \partial w$ is the **gradient**: one slope of the cost for each weight.

The slope for one example follows the [chain rule as for the linear neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/), with one more link. Weight $w_j$ reaches the loss through $z = w^T x$, then $\hat{y} = \sigma(z)$. Three local slopes are multiplied:

$$
\begin{aligned}
\frac{\partial \ell}{\partial \hat{y}} &= \frac{\hat{y} - y}{\hat{y}(1 - \hat{y})} \\
\frac{\partial \hat{y}}{\partial z} &= \hat{y}(1 - \hat{y}) \\
\frac{\partial z}{\partial w_j} &= x_j
\end{aligned}
$$

The first comes from differentiating the loss. The derivative of $\log \hat{y}$ is $1/\hat{y}$, and the derivative of $\log(1 - \hat{y})$ is $-1/(1 - \hat{y})$. Putting them over a common denominator:

$$
\begin{aligned}
\frac{\partial \ell}{\partial \hat{y}}
&= -\frac{y}{\hat{y}} + \frac{1 - y}{1 - \hat{y}} \\
&= \frac{-y(1 - \hat{y}) + (1 - y)\hat{y}}{\hat{y}(1 - \hat{y})} \\
&= \frac{\hat{y} - y}{\hat{y}(1 - \hat{y})}
\end{aligned}
$$

In the numerator the two $y\hat{y}$ terms cancel, leaving $\hat{y} - y$.

The second slope is the [derivative of the sigmoid](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/).

The third comes from $z = w_0 x_0 + w_1 x_1 + \cdots + w_d x_d$: only one term contains $w_j$, and its derivative is $x_j$. For the bias $w_0$, the input $x_0 = 1$.

Multiply the three together. The factor $\hat{y}(1 - \hat{y})$ appears once below (from the loss) and once above (from the sigmoid), and they cancel:

$$
\begin{aligned}
\frac{\partial \ell}{\partial w_j}
&= \frac{\hat{y} - y}{\hat{y}(1 - \hat{y})}
  \cdot \hat{y}(1 - \hat{y})
  \cdot x_j \\
&= (\hat{y} - y)\, x_j
\end{aligned}
$$

This is why the sigmoid and BCE are paired: the sigmoid's slope, which shrank the squared-error gradient in the table above, is cancelled exactly by the loss. What remains is the error, prediction minus label, times the input.

```figure
chain
The chain rule for one example, with numbers from a failed student.
```

The figure shows the forward pass (solid arrows going down) and backward pass (dashed arrows going up), each dashed arrow labelled with its local slope. The numbers are for a failed student: $x = [1, 1]$ (the 1 for the bias, 1 hour studied), $y = 0$, both weights 0. So $z = 0$, $\hat{y} = 0.5$, and the loss is 0.693. The three local slopes are $0.5 / 0.25 = 2$, then 0.25, then 1. Their product is $0.5 = (0.5 - 0) \times 1$. Both inputs are 1, so both weights get the slope 0.5. This is the [first step of the next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/).

The cost is the average over $N$ examples, so its slope is the average of their slopes:

$$
\frac{\partial J}{\partial w_j} = \frac{1}{N}
  \sum_{i=1}^{N}
  (\hat{y}^{(i)} - y^{(i)})\, x_j^{(i)}
$$

Here $x_j^{(i)}$ is feature $j$ of example $i$.

This has the [same form as the gradient for linear regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/01-one-gradient-descent-step-on-three-patients/) with squared error (using the half in front). Only $\hat{y}$ differs: there it was $w^T x$, here it is $\sigma(w^T x)$. So the training loop from [week 3](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) carries over with one extra line, the sigmoid.

The [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/) applies this gradient one example at a time: stochastic gradient descent.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $y$ | "y": the true label, 0 or 1 |
| $\hat{y}$ | "y hat": the predicted chance of class 1 |
| $\log$ | "log": the natural logarithm here |
| $\ell^{(i)}$ | "l of example i": the loss of example $i$ |
| $J(w)$ | "J of w": the cost, the average loss over the $N$ examples |
| $\arg\min_w$ | "arg min over w": the weights at which the cost is lowest |
| $w^*$ | "w star": those best weights |
| $\mathcal{L}(w)$ | "L of w": the likelihood of the weights |
| $\prod$ | "product": multiply over all examples |
| $\eta$ | "eta": the learning rate |
| $\partial J / \partial w$ | "partial J by partial w": the gradient, one slope per weight |
| $x_j^{(i)}$ | "x j of example i": feature $j$ of example $i$ |
| $N$, $d$ | number of examples, number of features |

## What to remember

- One example, $y$ the label (0 or 1), $\hat{y}$ the predicted chance of class 1:

$$
\begin{aligned}
\ell = -\big[\, & y \log \hat{y} \\
& + (1 - y)\log(1 - \hat{y}) \,\big]
\end{aligned}
$$

- The label switches one term off. $y = 1$: $-\log \hat{y}$. $y = 0$: $-\log(1 - \hat{y})$.
- Zero only for a perfect answer, no limit for a confident wrong one. The minus makes it positive.
- Cost $J(w)$ = average over the examples. Training looks for $w^* = \arg\min_w J(w)$.
- Sigmoid with squared error: almost no slope when confidently wrong, not one bowl. BCE: convex in the weights.
- Comes from maximum likelihood: log of the chance given to the true labels, sign flipped, averaged.
- Gradient for one example: $(\hat{y} - y)\,x_j$ per weight, because the sigmoid's slope cancels. Same form as linear regression.

## Test yourself

1. $\hat{y} = 0.7$ for two examples, one with $y = 1$ and one with $y = 0$. What is the loss of each, and the BCE of the pair?

2. Positive example, $\hat{y} = 0.2$. What is the loss and the slope against $z$ under BCE and under $\frac{1}{2}(\hat{y} - y)^2$? Which pushes the weights harder?

3. Write BCE from memory, building it from two penalties. Say what each step adds.

4. In the cost-against-weight figure, BCE cost is 0.877 at weight 1, 0.181 at weight 2, and 0.365 at weight 3. Among these three weights: what is $\min J$? What is $\arg\min J$?

5. Four students, after the first step $w = [-0.25, -0.25]$. Take the student with 4 hours who passed: $x = [1, 4]$, $y = 1$, $\eta = 0.5$. Find $z$, $\hat{y}$, the gradient, and the new weights.

6. In week 3, the gradient of $\frac{1}{2}(y - \hat{y})^2$ for a linear neuron is $-(y - \hat{y})\,x$. Show it is the same expression as the BCE gradient. What differs between the two neurons?

> **Answers.**
>
> 1. $-\log 0.7 = 0.357$. $-\log 0.3 = 1.204$. Mean: $(0.357 + 1.204)/2 = 0.780$.
>
> 2. BCE: loss $-\log 0.2 = 1.609$, slope $0.2 - 1 = -0.8$. Squared error: loss $0.8^2/2 = 0.32$, slope $-0.8 \times 0.2 \times 0.8 = -0.128$. BCE pushes about 6 times harder.
>
> 3. Penalties $-\log \hat{y}$ and $-\log(1 - \hat{y})$. Times $y$ and $1 - y$. Added. Minus outside a bracket. Averaged over $N$: $J$.
>
> 4. $\min J = 0.181$, the lowest cost. $\arg\min J = 2$, the weight that gives it.
>
> 5. $z = -0.25 - 0.25 \times 4 = -1.25$. $\hat{y} = \sigma(-1.25) = 0.2227$. Error: $0.2227 - 1 = -0.7773$. Then:
>
> $$
> \begin{aligned}
> &\text{gradient} \\
> &= -0.7773 \times [1, 4] \\
> &= [-0.777, -3.109] \\
> &\text{new } w \\
> &= [-0.25, -0.25] \\
> &\quad - 0.5 \times [-0.777, -3.109] \\
> &= [0.139, 1.305]
> \end{aligned}
> $$
>
> 6. $-(y - \hat{y})\,x = (\hat{y} - y)\,x$, the same expression. What differs: $\hat{y}$ is $w^T x$ with squared error, $\sigma(w^T x)$ with BCE. The sigmoid's slope cancels against the loss, so the result looks the same.

## Figures

```html figure=split
<svg viewBox="0 0 300 108" role="img" aria-label="Two bars, each of length 1. The first: pass, y-hat = 0.8, fills 0.8 of the bar, highlighted; the rest, re-sit, 1 minus y-hat = 0.2. The second: pass, y-hat = 0.95; re-sit, 0.05.">
  <style>.split-one { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .split-zero { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; }</style>
  <rect class="split-one" x="24.5" y="10.5" width="190.5" height="24" data-value="0.8" data-dim="w"/>
  <rect class="split-zero" x="216.5" y="10.5" width="46.5" height="24" data-value="0.2" data-dim="w"/>
  <text class="fig-text" x="32" y="26.5">pass: ŷ = 0.8</text>
  <text class="fig-note" x="264" y="50" text-anchor="end">re-sit: 1 − ŷ = 0.2</text>
  <rect class="split-one" x="24.5" y="62.5" width="226.5" height="24" data-value="0.95" data-dim="w"/>
  <rect class="split-zero" x="252.5" y="62.5" width="10.5" height="24" data-value="0.05" data-dim="w"/>
  <text class="fig-text" x="32" y="78.5">pass: ŷ = 0.95</text>
  <text class="fig-note" x="264" y="102" text-anchor="end">re-sit: 1 − ŷ = 0.05</text>
</svg>
```

```html figure=switch
<svg viewBox="0 0 300 174" role="img" aria-label="Two panels. True label y = 1: loss = minus bracket 1 times log y-hat plus 0 times log of 1 minus y-hat; the second term drops out, leaving minus log y-hat. True label y = 0: loss = minus bracket 0 times log y-hat plus 1 times log of 1 minus y-hat; the first term drops out, leaving minus log of 1 minus y-hat.">
  <style>.switch-live { fill: var(--accent); }</style>
  <rect class="fig-box" x="8.5" y="8.5" width="283" height="72" rx="4"/>
  <text class="fig-text" x="20" y="28">true label y = 1</text>
  <text class="fig-note" x="17" y="48">loss = −[</text>
  <text class="fig-text switch-live" x="86" y="48">1 · log ŷ</text>
  <text class="fig-note" x="155" y="48">+</text>
  <text class="fig-note" x="169" y="48">0 · log(1 − ŷ)</text>
  <text class="fig-note" x="270" y="48">]</text>
  <text class="fig-text switch-live" x="86" y="66">= −log ŷ</text>
  <text class="fig-note" x="169" y="66">drops out</text>
  <rect class="fig-box" x="8.5" y="92.5" width="283" height="72" rx="4"/>
  <text class="fig-text" x="20" y="112">true label y = 0</text>
  <text class="fig-note" x="17" y="132">loss = −[</text>
  <text class="fig-note" x="86" y="132">0 · log ŷ</text>
  <text class="fig-note" x="155" y="132">+</text>
  <text class="fig-text switch-live" x="169" y="132">1 · log(1 − ŷ)</text>
  <text class="fig-note" x="270" y="132">]</text>
  <text class="fig-note" x="86" y="150">drops out</text>
  <text class="fig-text switch-live" x="169" y="150">= −log(1 − ŷ)</text>
</svg>
```

```html figure=ladder
<svg viewBox="0 0 300 152" role="img" aria-label="Bars of the loss for one example whose true label is 1, on a linear scale from 0. y-hat 0.9 gives 0.105, nearly right. y-hat 0.6 gives 0.511. y-hat 0.5 gives 0.693. y-hat 0.1 gives 2.303. y-hat 0.01 gives 4.605, highlighted, the longest bar.">
  <style>.ladder-bar { fill: var(--muted); fill-opacity: 0.55; } .ladder-hot { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">loss when the true label is 1</text>
  <path class="fig-line" d="M64.5 22 V146"/>
  <text class="fig-note" x="8" y="36">ŷ = 0.9</text>
  <rect class="ladder-bar" x="64.5" y="26" width="4.1" height="13" data-value="0.105" data-dim="w"/>
  <text class="fig-text" x="74.6" y="36">0.105</text>
  <text class="fig-note" x="116" y="36">nearly right</text>
  <text class="fig-note" x="8" y="62">ŷ = 0.6</text>
  <rect class="ladder-bar" x="64.5" y="52" width="20" height="13" data-value="0.511" data-dim="w"/>
  <text class="fig-note" x="90.5" y="62">0.511</text>
  <text class="fig-note" x="8" y="88">ŷ = 0.5</text>
  <rect class="ladder-bar" x="64.5" y="78" width="27.1" height="13" data-value="0.693" data-dim="w"/>
  <text class="fig-note" x="97.6" y="88">0.693</text>
  <text class="fig-note" x="8" y="114">ŷ = 0.1</text>
  <rect class="ladder-bar" x="64.5" y="104" width="90" height="13" data-value="2.303" data-dim="w"/>
  <text class="fig-note" x="160.5" y="114">2.303</text>
  <text class="fig-note" x="8" y="140">ŷ = 0.01</text>
  <rect class="ladder-hot" x="64.5" y="130" width="180" height="13" data-value="4.605" data-dim="w"/>
  <text class="fig-text" x="250.5" y="140">4.605</text>
</svg>
```

```html figure=build
<svg viewBox="0 0 300 300" role="img" aria-label="Five boxes from top to bottom, joined by arrows. 1, a penalty for each class: minus log y-hat and minus log of 1 minus y-hat. 2, times its class's true label: minus y log y-hat and minus 1 minus y times log of 1 minus y-hat. 3, add the two. 4, one minus sign outside the bracket: minus bracket y log y-hat plus 1 minus y log 1 minus y-hat. 5, average over the N examples: J = minus 1 over N times the sum over i of the bracket.">
  <style>.build-new { fill: var(--accent); }</style>
  <defs><marker id="build-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="build-1" x="8.5" y="8.5" width="283" height="44" rx="4"/>
  <text class="fig-note" x="20" y="26">1. a penalty for each class</text>
  <text class="fig-text" x="20" y="44">−log ŷ   and   −log(1 − ŷ)</text>
  <rect class="fig-box" id="build-2" x="8.5" y="68.5" width="283" height="44" rx="4"/>
  <text class="fig-note" x="20" y="86">2. times its class's true label</text>
  <text class="fig-text" x="20" y="104">−<tspan class="build-new">y</tspan> log ŷ   and   −<tspan class="build-new">(1 − y)</tspan> log(1 − ŷ)</text>
  <rect class="fig-box" id="build-3" x="8.5" y="128.5" width="283" height="44" rx="4"/>
  <text class="fig-note" x="20" y="146">3. add the two</text>
  <text class="fig-text" x="20" y="164">−y log ŷ <tspan class="build-new">+ (</tspan>−(1 − y) log(1 − ŷ)<tspan class="build-new">)</tspan></text>
  <rect class="fig-box" id="build-4" x="8.5" y="188.5" width="283" height="44" rx="4"/>
  <text class="fig-note" x="20" y="206">4. minus sign outside a bracket</text>
  <text class="fig-text" x="20" y="224"><tspan class="build-new">−[</tspan>y log ŷ + (1 − y) log(1 − ŷ)<tspan class="build-new">]</tspan></text>
  <rect class="fig-box" id="build-5" x="8.5" y="248.5" width="283" height="44" rx="4"/>
  <text class="fig-note" x="20" y="266">5. average over the N examples</text>
  <text class="fig-text" x="20" y="284"><tspan class="build-new">J = </tspan>−<tspan class="build-new">(1/N) sum over i of </tspan>[...]</text>
  <path class="fig-line" d="M150 52.5 V68.5" marker-end="url(#build-arrow)" data-to="build-2"/>
  <path class="fig-line" d="M150 112.5 V128.5" marker-end="url(#build-arrow)" data-to="build-3"/>
  <path class="fig-line" d="M150 172.5 V188.5" marker-end="url(#build-arrow)" data-to="build-4"/>
  <path class="fig-line" d="M150 232.5 V248.5" marker-end="url(#build-arrow)" data-to="build-5"/>
</svg>
```

```html figure=bowl
<svg viewBox="0 0 300 272" role="img" aria-label="Two panels sharing one horizontal axis, the weight on hours from minus 2 to 7, with the bias held at minus 5. Top, binary cross-entropy: a single bowl, about 6 at weight minus 2, lowest at weight 2.13 with cost 0.174, rising to about 2.8 at weight 7. Bottom, squared error on its own vertical scale from 0 to 0.25: flat at 0.25 from minus 2 to about 0, a dip to 0.018 near weight 2.07, then rising to 0.222 at weight 7, where it is still rising.">
  <style>.bowl-bce { fill: none; stroke: var(--accent); stroke-width: 2; } .bowl-mse { fill: none; stroke: var(--muted); stroke-width: 1.5; } .bowl-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="14">binary cross-entropy: one bowl</text>
  <path class="fig-line" d="M44.5 20 V124.5 H284"/>
  <text class="fig-note" x="38" y="35.7" text-anchor="end">6</text>
  <text class="fig-note" x="38" y="128" text-anchor="end">0</text>
  <path class="fig-line" d="M41 31.7 H44.5"/>
  <path class="bowl-bce" d="M44.0 31.7 L46.7 34.4 L49.3 37.1 L52.0 39.8 L54.7 42.5 L57.3 45.1 L60.0 47.8 L62.7 50.5 L65.3 53.2 L68.0 55.9 L70.7 58.6 L73.3 61.3 L76.0 64.0 L78.7 66.7 L81.3 69.4 L84.0 72.0 L86.7 74.7 L89.3 77.4 L92.0 80.1 L94.7 82.8 L97.3 85.4 L100.0 88.1 L102.7 90.7 L105.3 93.4 L108.0 96.0 L110.7 98.6 L113.3 101.1 L116.0 103.6 L118.7 106.0 L121.3 108.3 L124.0 110.5 L126.7 112.5 L129.3 114.3 L132.0 115.9 L134.7 117.3 L137.3 118.4 L140.0 119.4 L142.7 120.1 L145.3 120.6 L148.0 121.0 L150.7 121.2 L153.3 121.3 L156.0 121.3 L158.7 121.2 L161.3 121.0 L164.0 120.7 L166.7 120.4 L169.3 119.9 L172.0 119.5 L174.7 119.0 L177.3 118.4 L180.0 117.8 L182.7 117.1 L185.3 116.5 L188.0 115.8 L190.7 115.0 L193.3 114.3 L196.0 113.5 L198.7 112.7 L201.3 111.9 L204.0 111.1 L206.7 110.2 L209.3 109.4 L212.0 108.5 L214.7 107.6 L217.3 106.7 L220.0 105.8 L222.7 104.9 L225.3 104.0 L228.0 103.0 L230.7 102.1 L233.3 101.1 L236.0 100.1 L238.7 99.2 L241.3 98.2 L244.0 97.2 L246.7 96.2 L249.3 95.1 L252.0 94.1 L254.7 93.1 L257.3 92.0 L260.0 91.0 L262.7 89.9 L265.3 88.8 L268.0 87.8 L270.7 86.7 L273.3 85.6 L276.0 84.5 L278.7 83.4 L281.3 82.3 L284.0 81.2"/>
  <path class="fig-line" d="M154 74 V116"/>
  <circle class="bowl-ring" cx="154.1" cy="121.3" r="4"/>
  <text class="fig-note" x="154" y="70" text-anchor="middle">lowest point</text>
  <text class="fig-text" x="8" y="152">squared error: flat on the left</text>
  <path class="fig-line" d="M44.5 160 V234.5 H284"/>
  <text class="fig-note" x="38" y="168" text-anchor="end">0.25</text>
  <text class="fig-note" x="38" y="234" text-anchor="end">0</text>
  <path class="fig-line" d="M41 164 H44.5"/>
  <path class="bowl-mse" d="M44.0 164.0 L46.7 164.0 L49.3 164.0 L52.0 164.0 L54.7 164.0 L57.3 164.0 L60.0 164.0 L62.7 164.0 L65.3 164.0 L68.0 164.0 L70.7 164.0 L73.3 164.0 L76.0 164.1 L78.7 164.1 L81.3 164.1 L84.0 164.2 L86.7 164.2 L89.3 164.3 L92.0 164.5 L94.7 164.7 L97.3 164.9 L100.0 165.3 L102.7 165.9 L105.3 166.6 L108.0 167.7 L110.7 169.2 L113.3 171.3 L116.0 174.2 L118.7 177.9 L121.3 182.5 L124.0 188.1 L126.7 194.3 L129.3 200.7 L132.0 206.9 L134.7 212.6 L137.3 217.4 L140.0 221.3 L142.7 224.4 L145.3 226.6 L148.0 228.0 L150.7 228.8 L153.3 228.9 L156.0 228.5 L158.7 227.6 L161.3 226.4 L164.0 224.8 L166.7 223.1 L169.3 221.1 L172.0 219.0 L174.7 216.9 L177.3 214.8 L180.0 212.7 L182.7 210.8 L185.3 208.9 L188.0 207.2 L190.7 205.7 L193.3 204.3 L196.0 203.0 L198.7 201.8 L201.3 200.7 L204.0 199.7 L206.7 198.8 L209.3 197.9 L212.0 197.0 L214.7 196.1 L217.3 195.3 L220.0 194.4 L222.7 193.5 L225.3 192.6 L228.0 191.7 L230.7 190.7 L233.3 189.7 L236.0 188.7 L238.7 187.7 L241.3 186.7 L244.0 185.6 L246.7 184.6 L249.3 183.5 L252.0 182.4 L254.7 181.4 L257.3 180.4 L260.0 179.4 L262.7 178.4 L265.3 177.4 L268.0 176.5 L270.7 175.6 L273.3 174.8 L276.0 174.0 L278.7 173.2 L281.3 172.5 L284.0 171.9"/>
  <text class="fig-note" x="52" y="182">flat</text>
  <text class="fig-note" x="284" y="216" text-anchor="end">still rising</text>
  <path class="fig-line" d="M44.5 234.5 V238 M97.3 234.5 V238 M150.7 234.5 V238 M204 234.5 V238 M257.3 234.5 V238 M97.3 124.5 V128 M150.7 124.5 V128 M204 124.5 V128 M257.3 124.5 V128"/>
  <text class="fig-note" x="44" y="250" text-anchor="middle">−2</text>
  <text class="fig-note" x="97.3" y="250" text-anchor="middle">0</text>
  <text class="fig-note" x="150.7" y="250" text-anchor="middle">2</text>
  <text class="fig-note" x="204" y="250" text-anchor="middle">4</text>
  <text class="fig-note" x="257.3" y="250" text-anchor="middle">6</text>
  <text class="fig-note" x="164" y="266" text-anchor="middle">weight on hours, bias held at −5</text>
</svg>
```

```html figure=chain
<svg viewBox="0 0 300 288" role="img" aria-label="A chain of four boxes from top to bottom: weights w; z = w dot x; y-hat = sigmoid of z; the loss. Solid arrows point down, the forward pass, with the values w = 0, 0 and x = 1, 1, z = 0, y-hat = 0.5, loss 0.693 for y = 0. Dashed arrows point up, the backward pass, each marked with its local slope: from the loss to y-hat, times y-hat minus y over y-hat times 1 minus y-hat, here 2; from y-hat to z, times y-hat times 1 minus y-hat, here 0.25; from z to w, times x, here 1, since x = 1, 1. At the bottom, highlighted: the product, the slope for w, y-hat minus y times x, here 0.5.">
  <style>.chain-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .chain-tip { fill: var(--accent); } .chain-d { fill: var(--accent); } .chain-sum { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); }</style>
  <defs><marker id="chain-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="chain-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="chain-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="chain-w" x="8.5" y="8.5" width="104" height="26" rx="4"/>
  <text class="fig-note" x="60.5" y="25.5" text-anchor="middle">weights w</text>
  <rect class="fig-box" id="chain-z" x="8.5" y="70.5" width="104" height="26" rx="4"/>
  <text class="fig-note" x="60.5" y="87.5" text-anchor="middle">z = w · x</text>
  <rect class="fig-box" id="chain-yhat" x="8.5" y="132.5" width="104" height="26" rx="4"/>
  <text class="fig-note" x="60.5" y="149.5" text-anchor="middle">ŷ = sigmoid(z)</text>
  <rect class="fig-box" id="chain-l" x="8.5" y="194.5" width="104" height="26" rx="4"/>
  <text class="fig-note" x="60.5" y="211.5" text-anchor="middle">loss</text>
  <path class="fig-line" d="M36 34.5 V70.5" marker-end="url(#chain-arrow)" data-to="chain-z"/>
  <path class="fig-line" d="M36 96.5 V132.5" marker-end="url(#chain-arrow)" data-to="chain-yhat"/>
  <path class="fig-line" d="M36 158.5 V194.5" marker-end="url(#chain-arrow)" data-to="chain-l"/>
  <path class="chain-back" d="M84 70.5 V34.5" marker-end="url(#chain-head)" data-to="chain-w"/>
  <path class="chain-back" d="M84 132.5 V96.5" marker-end="url(#chain-head)" data-to="chain-z"/>
  <path class="chain-back" d="M84 194.5 V158.5" marker-end="url(#chain-head)" data-to="chain-yhat"/>
  <text class="fig-note" x="124" y="25.5">w = [0, 0], x = [1, 1]</text>
  <text class="fig-text chain-d" x="124" y="48">× x</text>
  <text class="fig-note" x="124" y="87.5">z = 0</text>
  <text class="fig-text chain-d" x="124" y="110">× ŷ(1 − ŷ)</text>
  <text class="fig-note" x="124" y="124">here 0.25</text>
  <text class="fig-note" x="124" y="149.5">ŷ = 0.5</text>
  <text class="fig-text chain-d" x="124" y="172">× (ŷ − y) / ŷ(1 − ŷ)</text>
  <text class="fig-note" x="124" y="186">here 0.5 / 0.25 = 2</text>
  <text class="fig-note" x="124" y="211.5">loss = 0.693, y = 0</text>
  <rect class="chain-sum" x="8.5" y="248.5" width="283" height="30" rx="4"/>
  <text class="fig-text" x="20" y="268">product: (ŷ − y) x = 0.5</text>
</svg>
```
