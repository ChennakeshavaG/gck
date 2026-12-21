---
title: "[Draft] Binary cross-entropy: the loss for one neuron that says yes or no"
date: 2026-11-22
description: "Why a neuron that says yes or no is trained with binary cross-entropy, where each part of the formula comes from, and why its slope is prediction minus label, times the input."
---

The logistic regression neuron of [The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) turns a weighted sum $z$ into $\hat{y} = \sigma(z)$, a number between 0 and 1 read as the chance that the example belongs to class 1. With random weights those chances are wrong, so training needs a loss: one number that says how wrong they are, which gradient descent can make smaller. For a neuron that answers yes or no, that loss is the binary cross-entropy.

## One loss for each kind of problem

Each kind of problem in this subject has its own loss:

| Problem | What the model outputs | Loss |
| --- | --- | --- |
| Regression | a number | mean squared error (MSE) |
| Binary classification | the chance of class 1 | binary cross-entropy (BCE) |
| Multi-class classification | a chance for each class | categorical cross-entropy |

Linear regression used the mean squared error, the average of the squared gaps between predictions and true values ([The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/)). Binary cross-entropy was first shown in [How a model learns from its error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/), with a two-row example and its curve. Categorical cross-entropy is the same loss with a small change for more than two classes ([Categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/)).

## Two terms, one for each class

For one example $i$, the **binary cross-entropy** loss is

$$
\ell^{(i)} = -\left[\, y^{(i)} \log \hat{y}^{(i)} + (1 - y^{(i)}) \log (1 - \hat{y}^{(i)}) \,\right]
$$

The superscript $(i)$ numbers the example, as in week 3; a subscript is kept for a feature, as in $x_j^{(i)}$. Here $y^{(i)}$ is the true label of the example, 1 for the positive class and 0 for the negative class. It is always exactly 0 or 1. $\hat{y}^{(i)}$ is what the model predicts: the chance it gives to class 1, a number between 0 and 1 and not a class. $\log$ is the natural logarithm. The bracket matters: the minus sign in front applies to both terms.

The model gives one number, but it describes both classes: if $\hat{y}$ is the chance of class 1, then $1 - \hat{y}$ is the chance of class 0, because the two must add to 1.

```figure
split
A model that gives a student a 0.8 chance of passing gives a 0.2 chance of a re-sit. At 0.95 the re-sit chance shrinks to 0.05. The output ŷ fills one part of the bar and 1 − ŷ the rest.
```

The true label is a pair in the same way, $y$ for class 1 and $1 - y$ for class 0, and the formula matches each with the log of its own class's predicted chance. A model 80% sure of a pass has $\hat{y} = 0.8$; whether the student really passes is $y$, which is 1 or 0 and becomes known only from the data.

Because $y$ is 0 or 1, one of the two terms is always multiplied by 0.

```figure
switch
Put in the true label and one term vanishes. For a positive example only −log ŷ is left; for a negative example only −log(1 − ŷ).
```

The formula is two losses in one line, and the label picks which one applies:

- if $y = 1$, the loss is $-\log \hat{y}$, which is large when $\hat{y}$ is far from 1;
- if $y = 0$, the loss is $-\log(1 - \hat{y})$, which is large when $\hat{y}$ is far from 0.

In code it is an `if` written as arithmetic: `y == 1 ? -log(yHat) : -log(1 - yHat)`. Writing it with multiplications instead of a branch gives one formula that can be summed over many examples and differentiated.

The five examples at the end of [The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/#fig-labels) show which term each one uses. The first three are classified correctly by the 0.5 rule. The fourth is a positive example predicted negative, and the fifth a negative example predicted positive.

| Example | $y$ | $\hat{y}$ | Predicted class | Term that counts | Loss |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | 0.599 | 1, right | $-\log 0.599$ | 0.512 |
| 2 | 0 | 0.401 | 0, right | $-\log 0.599$ | 0.512 |
| 3 | 1 | 0.599 | 1, right | $-\log 0.599$ | 0.512 |
| 4 | 1 | 0.198 | 0, wrong | $-\log 0.198$ | 1.619 |
| 5 | 0 | 0.646 | 1, wrong | $-\log 0.354$ | 1.038 |

The two wrong examples cost about 3 times and 2 times as much as a right one. The right ones still cost something, because the model was barely sure of them: only $\hat{y} = 1$ for a positive example gives a loss of exactly 0. The mean over the five, the binary cross-entropy of this small data set, is 0.839.

## How the log punishes a wrong answer

The log of a number between 0 and 1 is negative, $\log 1 = 0$, and the log falls without limit as the number nears 0 (the reminder in [How a model learns from its error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/)). That is why the formula has a minus sign: it makes every loss positive or zero, so that lower means better, as for every loss. So $-\log \hat{y}$ is 0 for a perfect answer and grows without limit as the answer gets worse.

```figure
ladder
The loss for one positive example as the predicted chance falls. Nearly right costs 0.105. A coin toss costs 0.693. Confidently wrong, at 0.01, costs 4.605, and lower predictions cost more still.
```

The bars grow slowly at first and then fast. Dropping $\hat{y}$ from 0.9 to 0.6 adds 0.41 to the loss; dropping it from 0.1 to 0.01 adds 2.30. Each time the predicted chance is divided by 10, the loss grows by the same amount, $\log 10 = 2.303$, and there is no ceiling. So a model that is sure of the wrong answer is punished far more than one that is unsure.

Drawn as curves against $\hat{y}$, the two cases are mirror images: $-\log \hat{y}$ for $y = 1$ falls to 0 at $\hat{y} = 1$, and $-\log(1 - \hat{y})$ for $y = 0$ rises without limit as $\hat{y}$ nears 1 ([the figure in How a model learns from its error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/#fig-bce)). They cross at $\hat{y} = 0.5$, where both losses are $\log 2 = 0.693$. The loss is sometimes said to grow exponentially; it does rise without limit, but slowly, like a logarithm.

## Building the formula from two penalties

The formula does not need to be memorised. It can be built in five steps from the idea of a penalty for each class.

```figure
build
Five steps from two penalties to the full cost. Each step adds the highlighted part: the labels that switch a penalty on, the sum, one minus sign outside a bracket, and the average over the examples.
```

1. A wrong answer about class 1 is penalised by $-\log \hat{y}$, and a wrong answer about class 0 by $-\log(1 - \hat{y})$.
2. Each penalty should count only for examples of its own class, so it is multiplied by that class's true value: $y$ or $1 - y$.
3. Both kinds of mistake add to the loss, so the two products are added.
4. Both terms carry a minus sign, so it is taken outside a bracket.
5. One example gives $\ell^{(i)}$. Over a data set of $N$ examples the losses are averaged.

The average is the cost $J$ that training makes small:

$$
J(w) = -\frac{1}{N} \sum_{i=1}^{N} \left[\, y^{(i)} \log \hat{y}^{(i)} + (1 - y^{(i)}) \log (1 - \hat{y}^{(i)}) \,\right]
$$

$J(w)$ is written as a function of the weights $w$ because the weights are what training can change: every $\hat{y}^{(i)} = \sigma(w^T x^{(i)})$ depends on them, and the labels $y^{(i)}$ are fixed by the data. The goal of training is

$$
w^* = \arg\min_{w} J(w)
$$

**Argmin** means "the argument that gives the minimum": the value of $w$ at which $J$ is lowest, not the lowest value of $J$ itself. $\min_w J(w)$ is a loss, a number such as 0.17; $\arg\min_w J(w)$ is a set of weights. The difference is the one between `Collections.min(list)`, which returns the smallest element, and the index of that element. The star on $w^*$ marks the best weights.

## Why not squared error

Squared error can be computed on chances as easily as on prices, and these chances are continuous values between 0 and 1. What rules squared error out is the sigmoid the chances come from. With a sigmoid output, squared error goes wrong in two ways. Its slope almost vanishes when the model is confidently wrong, and as a function of the weights it is not a single bowl (the next section).

The slope that matters is the slope of the loss with respect to $z$, the weighted sum, because every weight's slope is that number times the weight's input ([The gradient, and why the update is so simple](#the-gradient-and-why-the-update-is-so-simple), below). For squared error, $L = (\hat{y} - y)^2 / 2$, the chain rule gives

$$
\frac{\partial L}{\partial z} = (\hat{y} - y) \cdot \hat{y}(1 - \hat{y})
$$

Here $\hat{y} - y$ is the slope of the loss with respect to $\hat{y}$, and $\hat{y}(1 - \hat{y})$ is the slope of the sigmoid, derived in [The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/). For binary cross-entropy the same slope is just $\hat{y} - y$, as that section shows. For a positive example, $y = 1$:

| $\hat{y}$ | Squared error, slope with respect to $z$ | BCE, slope with respect to $z$ | BCE is stronger by |
| --- | --- | --- | --- |
| 0.01 (confidently wrong) | $-0.0098$ | $-0.99$ | 101 times |
| 0.1 | $-0.081$ | $-0.9$ | 11 times |
| 0.5 | $-0.125$ | $-0.5$ | 4 times |
| 0.9 (nearly right) | $-0.009$ | $-0.1$ | 11 times |

The first row is the problem. When the model gives a positive example only a 1% chance, squared error gives almost no slope, because the sigmoid is nearly flat out there and its slope $\hat{y}(1 - \hat{y})$ multiplies everything. Gradient descent then moves the weights by almost nothing, at the moment the model most needs correcting. Binary cross-entropy gives its largest slope there. [How a model learns from its error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/) gave a second sign of the same problem: with labels of 0 and 1, a squared error can never pass 1, so even a completely wrong answer costs little.

## One bowl in the weights

```figure
bowl
The cost for four students who studied 1 to 4 hours, as one weight changes, with the bias held at −5. Binary cross-entropy makes one bowl with its lowest point near 2.1. Squared error on the same data has flat stretches at both ends, where its slope is almost zero.
```

The students are the four of [Batch, stochastic and mini-batch, and SGD worked by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/): the first two failed and the last two passed. Changing only the weight on hours gives a slice through the cost. The BCE slice is lowest at a weight of about 2.13, where the cost is 0.174. The squared-error slice dips near the same place, but it stays at about 0.25 all the way from the left edge to a weight of about 0, and a start there gives gradient descent almost no slope to follow.

Gradient descent works well on a loss shaped like one bowl: start anywhere, keep stepping downhill, and the steps reach the bottom ([The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/)). A function shaped like that is convex: any low point it has is the lowest, and there are no smaller dips where training could stop (defined in [The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/); see also [The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/)). A curve that is flat and then bends down, like the squared-error slice, is not convex. It is tempting to think that the two curves of the loss against $\hat{y}$ add up to a bowl. They are never added for one example, since the label switches one of them off, and they are not what needs to be a bowl. What needs to be a bowl is the cost $J$ as a function of the weights, because the weights are what gradient descent moves.

Write each case of the loss in terms of $z$. Since $\hat{y} = 1/(1 + e^{-z})$,

$$
\begin{aligned}
-\log \hat{y} &= \log(1 + e^{-z}) \\
-\log(1 - \hat{y}) &= \log(1 + e^{z})
\end{aligned}
$$

The first line is the loss of a positive example, since $-\log(1/a) = \log a$. The second is for a negative example: $1 - \hat{y} = e^{-z}/(1 + e^{-z})$, and dividing top and bottom by $e^{-z}$ gives $1/(1 + e^{z})$. Now differentiate each with respect to $z$:

$$
\begin{aligned}
\frac{d}{dz} \log(1 + e^{-z}) &= \frac{-e^{-z}}{1 + e^{-z}} \\
&= -(1 - \hat{y}) = \hat{y} - 1 \\
\frac{d}{dz} \log(1 + e^{z}) &= \frac{e^{z}}{1 + e^{z}} = \hat{y} \\
\frac{d}{dz}\, \hat{y} &= \hat{y}(1 - \hat{y})
\end{aligned}
$$

The derivative of $\log(1 + u)$ is the derivative of $u$ divided by $1 + u$. The first fraction is $1 - \hat{y}$ with a minus sign, since $1 - \hat{y} = e^{-z}/(1 + e^{-z})$; the second is $\hat{y}$ after dividing top and bottom by $e^{z}$. The two slopes, $\hat{y} - 1$ and $\hat{y}$, differ by a constant, so differentiating again gives the same result for both: the sigmoid's slope $\hat{y}(1 - \hat{y})$, the last line, which is positive for every $z$. A function whose second derivative is never negative curves upward everywhere, so both cases are convex in $z$. Two facts finish the argument. $z = w^T x$ is a straight-line function of the weights, and a convex function of a straight-line function is still convex. A sum of convex functions is convex. So $J(w)$, the average over all the examples, is convex in the weights.

Convex means there is no false bottom, but on data that can be split perfectly, such as these four students, the bottom lies at infinity once the bias can change too; [Batch, stochastic and mini-batch, and SGD worked by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/#checking-progress-after-two-steps) shows the weights growing without end and why training is stopped early.

> **Where the formula comes from.** Binary cross-entropy comes from maximum likelihood. The model gives each example a chance of having the label it really has: $\hat{y}$ if $y = 1$ and $1 - \hat{y}$ if $y = 0$. Both cases fit in one expression, $\hat{y}^{y}(1 - \hat{y})^{1 - y}$, since a power of 0 is 1. This is the Bernoulli distribution, a variable with the values 0 and 1 ([Discrete probability distributions, and the expected value](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/)). Treating the examples as independent, the chance of the whole data set is the product, called the **likelihood** of the weights:
>
> $$
> \mathcal{L}(w) = \prod_{i=1}^{N} \left(\hat{y}^{(i)}\right)^{y^{(i)}} \left(1 - \hat{y}^{(i)}\right)^{1 - y^{(i)}}
> $$
>
> **Maximum likelihood** picks the weights that make the data most likely. A product of many small numbers is awkward, so take the log: the product becomes a sum:
>
> $$
> \sum_i \left[\, y^{(i)} \log \hat{y}^{(i)} + (1 - y^{(i)}) \log(1 - \hat{y}^{(i)}) \,\right]
> $$
>
> The log rises whenever its input rises, so the best weights do not change. Flipping the sign turns "make it largest" into "make it smallest", and dividing by $N$ makes it an average. The result is $J(w)$. For the four students with all weights at 0, every $\hat{y}$ is 0.5, the likelihood is $0.5^4 = 0.0625$, and $J = -\log(0.0625)/4 = 0.693$.

## The gradient, and why the update is so simple

Training uses the same update rule as before: move each weight a small step against the slope of the cost.

$$
w \leftarrow w - \eta \, \frac{\partial J}{\partial w}
$$

Here $\eta$ is the learning rate and $\partial J / \partial w$ is the **gradient**, the slope of the cost with respect to each weight. The slope for one example comes from the chain rule, as it did for a linear neuron in [Gradient descent for one neuron, derived with the chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/). The weight $w_j$ reaches the loss through two steps: $z = w^T x$, then $\hat{y} = \sigma(z)$. So three local slopes are multiplied.

```figure
chain
The forward pass runs down: the weights give z, z gives ŷ, ŷ gives the loss. The backward pass runs up the dashed arrows, multiplying by each local slope. The numbers are the first step of the four-student example in Batch, stochastic and mini-batch, and SGD worked by hand: a failed student, x = [1, 1], with all weights at 0.
```

The three local slopes are:

$$
\begin{aligned}
\frac{\partial \ell}{\partial \hat{y}} &= \frac{\hat{y} - y}{\hat{y}(1 - \hat{y})} \\
\frac{\partial \hat{y}}{\partial z} &= \hat{y}(1 - \hat{y}) \\
\frac{\partial z}{\partial w_j} &= x_j
\end{aligned}
$$

The first comes from the loss: the derivative of $\log \hat{y}$ is $1/\hat{y}$, and the derivative of $\log(1 - \hat{y})$ is $-1/(1 - \hat{y})$. Putting the two fractions over the common bottom $\hat{y}(1 - \hat{y})$:

$$
\begin{aligned}
\frac{\partial \ell}{\partial \hat{y}} &= -\frac{y}{\hat{y}} + \frac{1 - y}{1 - \hat{y}} \\
&= \frac{-y(1 - \hat{y}) + (1 - y)\hat{y}}{\hat{y}(1 - \hat{y})} \\
&= \frac{\hat{y} - y}{\hat{y}(1 - \hat{y})}
\end{aligned}
$$

On the top, the two $y\hat{y}$ terms cancel and leave $\hat{y} - y$. The second is the sigmoid's slope. The third holds because $z = w_0 x_0 + w_1 x_1 + \dots$, and only one term contains $w_j$; for the bias $w_0$, $x_0 = 1$.

Multiplying the three, $\hat{y}(1 - \hat{y})$ appears once on the bottom and once on top, and cancels:

$$
\begin{aligned}
\frac{\partial \ell}{\partial w_j} &= \frac{\hat{y} - y}{\hat{y}(1 - \hat{y})} \cdot \hat{y}(1 - \hat{y}) \cdot x_j \\
&= (\hat{y} - y)\, x_j
\end{aligned}
$$

This is the result that makes binary cross-entropy and the sigmoid a natural pair. The sigmoid's slope, which shrank squared error's slope in the table above, is cancelled exactly by the loss. What is left is the error, prediction minus label, times the input. In the figure: $\hat{y} = 0.5$ and $y = 0$, so the three slopes are 2, 0.25 and 1, and their product is $0.5 = (0.5 - 0) \times 1$. With $x = [1, 1]$ both weights get the slope 0.5, the first step worked in [Batch, stochastic and mini-batch, and SGD worked by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/).

Over $N$ examples the cost is an average, so its slope is the average of the examples' slopes:

$$
\frac{\partial J}{\partial w_j} = \frac{1}{N} \sum_{i=1}^{N} (\hat{y}^{(i)} - y^{(i)})\, x_j^{(i)}
$$

where $x_j^{(i)}$ is feature $j$ of example $i$. This is the same form as the gradient of the squared-error cost for linear regression in [One step of gradient descent on three patients](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/01-one-gradient-descent-step-on-three-patients/). Only the meaning of $\hat{y}$ has changed: there it was $w^T x$, here it is $\sigma(w^T x)$. So the training loop of week 3 carries over to classification with one extra line, the sigmoid. [Batch, stochastic and mini-batch, and SGD worked by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/) uses this gradient one example at a time, which is stochastic gradient descent.

## What to remember

- For one example, the loss is

  $$
  \ell = -\left[\, y \log \hat{y} + (1 - y)\log(1 - \hat{y}) \,\right]
  $$

  where $y$ is the true label (0 or 1) and $\hat{y}$ the predicted chance of class 1. The label switches one term off: the loss is $-\log \hat{y}$ for $y = 1$ and $-\log(1 - \hat{y})$ for $y = 0$.
- The loss is 0 only for a perfect answer and grows without limit for a confident wrong one. The minus sign makes it positive.
- The cost is the average over the examples, $J(w)$, and training looks for $w^* = \arg\min_w J(w)$, the weights at which it is lowest.
- With a sigmoid output, squared error gives almost no slope when the model is confidently wrong and is not one bowl. Binary cross-entropy is convex in the weights.
- It comes from maximum likelihood: the log of the chance the model gives to the true labels, with the sign flipped and averaged.
- Its gradient is $(\hat{y} - y)\,x_j$ for each weight, because the sigmoid's slope cancels. It has the same form as the gradient for linear regression.

## Test yourself

1. A model gives $\hat{y} = 0.7$ to two examples, one with $y = 1$ and one with $y = 0$. Work out the loss of each and the binary cross-entropy of the pair.
2. A positive example gets $\hat{y} = 0.2$. Work out its loss and its slope with respect to $z$ under binary cross-entropy and under $(\hat{y} - y)^2 / 2$. Which loss pushes the weights harder?
3. Write the binary cross-entropy from memory by building it from two penalties, saying what each step adds.
4. In the bowl figure, the BCE cost is 0.877 at a weight of 1, 0.181 at 2 and 0.365 at 3. Among these three weights, what is $\min J$ and what is $\arg\min J$?
5. In the four-student example of [Batch, stochastic and mini-batch, and SGD worked by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/), after the first step the weights are $w = [-0.25, -0.25]$. Take the student who studied 4 hours and passed, $x = [1, 4]$, $y = 1$. Work out $z$, $\hat{y}$, the gradient, and the new weights with $\eta = 0.5$.
6. From week 3: the gradient of $(y - \hat{y})^2 / 2$ for a linear neuron is $-(y - \hat{y})\,x$. Show that it is the same expression as the BCE gradient, and say what differs between the two neurons.

> **Answers.**
>
> 1. For $y = 1$: $-\log 0.7 = 0.357$. For $y = 0$: $-\log(1 - 0.7)$, which is $-\log 0.3 = 1.204$. The binary cross-entropy is their mean, $(0.357 + 1.204)/2 = 0.780$.
> 2. BCE: loss $-\log 0.2 = 1.609$, slope $\hat{y} - y = -0.8$. Squared error: loss $0.8^2 / 2 = 0.32$, slope $(\hat{y} - y)\,\hat{y}(1 - \hat{y})$, which is $-0.8 \times 0.2 \times 0.8 = -0.128$. BCE pushes about 6 times harder.
> 3. Penalties $-\log \hat{y}$ and $-\log(1 - \hat{y})$; times $y$ and $1 - y$; added; minus sign outside. That gives
>
>    $$
>    -\left[\, y \log \hat{y} + (1 - y)\log(1 - \hat{y}) \,\right]
>    $$
>
>    Averaged over $N$ examples, it gives $J$.
>
> 4. $\min J = 0.181$, the lowest cost. $\arg\min J = 2$, the weight that gives it.
> 5. The weighted sum is $z = -0.25 + (-0.25)(4)$, which is $-1.25$, and $\hat{y} = \sigma(-1.25) = 0.223$. The error is $0.2227 - 1 = -0.7773$. The gradient and the new weights are
>
>    $$
>    \begin{aligned}
>    \nabla J &= -0.7773 \times [1, 4] = [-0.777, -3.109] \\
>    w &= [-0.25, -0.25] - 0.5 \times [-0.777, -3.109] \\
>    &= [0.139, 1.305]
>    \end{aligned}
>    $$
>
> 6. $-(y - \hat{y})\,x = (\hat{y} - y)\,x$, the same expression. What differs is $\hat{y}$: for the linear neuron it is $w^T x$ and the loss is squared error; for logistic regression it is $\sigma(w^T x)$ and the loss is binary cross-entropy. The sigmoid's slope cancels against the loss, which is why the result looks the same.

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
  <text class="fig-note" x="20" y="48">loss = −[</text>
  <text class="fig-text switch-live" x="86" y="48">1 · log ŷ</text>
  <text class="fig-note" x="155" y="48">+</text>
  <text class="fig-note" x="169" y="48">0 · log(1 − ŷ)</text>
  <text class="fig-note" x="270" y="48">]</text>
  <text class="fig-text switch-live" x="86" y="66">= −log ŷ</text>
  <text class="fig-note" x="169" y="66">drops out</text>
  <rect class="fig-box" x="8.5" y="92.5" width="283" height="72" rx="4"/>
  <text class="fig-text" x="20" y="112">true label y = 0</text>
  <text class="fig-note" x="20" y="132">loss = −[</text>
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
<svg viewBox="0 0 300 272" role="img" aria-label="Two panels sharing one horizontal axis, the weight on hours from minus 2 to 7, with the bias held at minus 5. Top, binary cross-entropy: a single bowl, about 6 at weight minus 2, lowest at weight 2.13 with cost 0.174, rising to about 2.8 at weight 7. Bottom, squared error on its own vertical scale from 0 to 0.25: flat at 0.25 from minus 2 to about 0, a dip to 0.018 near weight 2.07, then rising and levelling off towards 0.25.">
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
  <text class="fig-text" x="8" y="152">squared error: flat at the ends</text>
  <path class="fig-line" d="M44.5 160 V234.5 H284"/>
  <text class="fig-note" x="38" y="168" text-anchor="end">0.25</text>
  <text class="fig-note" x="38" y="238" text-anchor="end">0</text>
  <path class="fig-line" d="M41 164 H44.5"/>
  <path class="bowl-mse" d="M44.0 164.0 L46.7 164.0 L49.3 164.0 L52.0 164.0 L54.7 164.0 L57.3 164.0 L60.0 164.0 L62.7 164.0 L65.3 164.0 L68.0 164.0 L70.7 164.0 L73.3 164.0 L76.0 164.1 L78.7 164.1 L81.3 164.1 L84.0 164.2 L86.7 164.2 L89.3 164.3 L92.0 164.5 L94.7 164.7 L97.3 164.9 L100.0 165.3 L102.7 165.9 L105.3 166.6 L108.0 167.7 L110.7 169.2 L113.3 171.3 L116.0 174.2 L118.7 177.9 L121.3 182.5 L124.0 188.1 L126.7 194.3 L129.3 200.7 L132.0 206.9 L134.7 212.6 L137.3 217.4 L140.0 221.3 L142.7 224.4 L145.3 226.6 L148.0 228.0 L150.7 228.8 L153.3 228.9 L156.0 228.5 L158.7 227.6 L161.3 226.4 L164.0 224.8 L166.7 223.1 L169.3 221.1 L172.0 219.0 L174.7 216.9 L177.3 214.8 L180.0 212.7 L182.7 210.8 L185.3 208.9 L188.0 207.2 L190.7 205.7 L193.3 204.3 L196.0 203.0 L198.7 201.8 L201.3 200.7 L204.0 199.7 L206.7 198.8 L209.3 197.9 L212.0 197.0 L214.7 196.1 L217.3 195.3 L220.0 194.4 L222.7 193.5 L225.3 192.6 L228.0 191.7 L230.7 190.7 L233.3 189.7 L236.0 188.7 L238.7 187.7 L241.3 186.7 L244.0 185.6 L246.7 184.6 L249.3 183.5 L252.0 182.4 L254.7 181.4 L257.3 180.4 L260.0 179.4 L262.7 178.4 L265.3 177.4 L268.0 176.5 L270.7 175.6 L273.3 174.8 L276.0 174.0 L278.7 173.2 L281.3 172.5 L284.0 171.9"/>
  <text class="fig-note" x="52" y="182">flat</text>
  <text class="fig-note" x="284" y="216" text-anchor="end">levels off</text>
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
