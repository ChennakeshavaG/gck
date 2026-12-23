---
title: "Gradient descent for one neuron, derived with the chain rule"
date: 2026-11-15
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "The chain rule applied step by step to a linear neuron's loss, arriving at the gradient descent update rules for weight and bias."
---

The [previous post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/) set up a neuron for regression: one input $x_i$, one weight, one bias, and a prediction $\hat{y} = wx + b$. The sum is given out unchanged, with no [activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) bending it. The error of a point shows up as a vertical gap between the prediction and the target.

The question now is: which $w$ and $b$ bring the predictions close to the targets? [Gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) answers by changing $w$ and $b$ a little at a time, in the direction that lowers the error. The size and direction of each change come from a derivative of the loss. This post finds that derivative one small step at a time, then uses it to build the update rule. The same steps through more layers are how deep networks are trained.

## The rule we are heading for

The [perceptron post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/) gave a rule for adjusting a weight after one example:

$$
\begin{aligned}
w_{\text{new}} &= w_{\text{old}}
  + \eta \, e_i \, x_i \\
b_{\text{new}} &= b_{\text{old}}
  + \eta \, e_i
\end{aligned}
$$

Here $e_i = y_i - \hat{y}_i$ is the error on example $i$ (target minus prediction), $x_i$ is the input of example $i$ (one feature only, so $i$ counts examples; the perceptron post used $x_i$ for input number $i$, a different meaning; with many features the notation becomes $x_j^{(i)}$, feature $j$ of example $i$, as in the [previous post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/)), and $\eta$ (eta) is the **learning rate**, a small positive number chosen before training. The bias line has no $x_i$ because [the bias is a weight on an input that is always 1](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/#the-bias-as-one-more-weight) ([drawn in the previous post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/#fig-neuron)).

When the input is positive and the prediction is too low, the error is positive and the weight goes up. When the input is positive and the prediction is too high, the error is negative and the weight goes down.

That rule was given without deriving it from a loss. Here we start from a loss, find the change that lowers it fastest, and arrive at a formula of the same shape. This is possible because the neuron is linear: its output is $wx + b$, with no step function after it, so a derivative exists everywhere. The perceptron post [reached this gradient in two lines](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/#where-the-input-belongs), using a loss without a half. Here we take every link of the chain by itself, with the half included.

## Three quantities, computed in order

The neuron computes three things for each training example, one after the other:

$$
\begin{aligned}
\hat{y}_i &= w x_i + b \\
e_i &= y_i - \hat{y}_i \\
L_i &= \tfrac{1}{2}\, e_i^2
\end{aligned}
$$

$\hat{y}_i$ is the prediction. $y_i$ is the target, from the data. $e_i$ is the error. $L_i$ is the **loss** for one example: a single number for how wrong the neuron was on that row.

The loss depends on the weight only through the error. It is a function of $e_i$ alone.

Why squared? First, errors of $-2$ and $+2$ are equally bad, and both square to 4. Opposite signs cannot cancel when you add losses together. Second, when the loss is plotted against the weight, the squared error traces a smooth bowl: one lowest point and a slope everywhere (provided $x_i \neq 0$; when $x_i = 0$ the weight has no effect and the loss is flat). That bowl is drawn in a [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/).

Why the half? It cancels the 2 that the square brings down when you differentiate, as you will see in step 1. It is a convenience; the lowest point stays where it was.

Over $N$ examples, the average loss is the [cost](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/):

$$
J = \frac{1}{2N}
  \sum_{i=1}^{N} e_i^2
$$

The [matrix form](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/) of this sum comes in a later post.

Everything below works with one example at a time. The index $i$ could be dropped, but keeping it is a reminder that each quantity belongs to one row.

## Why the derivative needs a chain

We need $\partial L_i / \partial w$: how fast the loss changes when the weight changes, all else held still (a [partial derivative](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/)).

Before reading on, ask yourself: why not differentiate $L_i$ by $w$ directly?

The answer is that there is no $w$ written in $L_i = \frac{1}{2} e_i^2$. That expression holds only $e_i$. Expanding one level, $e_i = y_i - \hat{y}_i$ holds $y_i$ and $\hat{y}_i$, still no $w$. Only $\hat{y}_i = w x_i + b$ holds $w$. So the slope has to be passed back link by link: loss to error, error to prediction, prediction to weight.

```figure
chain
Four boxes from w to L. Solid arrows run down, the forward pass. Dashed arrows run up, the backward pass, each marked with the local derivative it multiplies by. Only the prediction box holds w.
```

The [chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/) says: the slope through a chain equals the product of the slopes of its links, provided every link has a slope.

A **local derivative** is the slope of one link: the output of one box against its own input, with the rest of the chain ignored. There are three for the weight:

$$
\frac{\partial L_i}{\partial w}
= \frac{\partial L_i}{\partial e_i}
\cdot \frac{\partial e_i}{\partial \hat{y}_i}
\cdot \frac{\partial \hat{y}_i}{\partial w}
$$

A memory aid: $\partial e_i$ and $\partial \hat{y}_i$ appear both above and below, as though they cancel, leaving $\partial L_i / \partial w$. These are not ordinary fractions, so this is not a proof, but it is a good check that the chain is joined correctly.

If it helps to think in code, the loss is a call around a call around a call:

```java
loss(error(predict(w, x, b), y))
```

There is one factor per call, outermost first.

This is the backward pass ([backpropagation](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/)) of the smallest possible network. Hidden layers add more links per layer. The same chain through hidden layers is covered in a [later post on backpropagation](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/), and worked by hand on a larger network in [another](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/).

## Step 1: the loss against the error

The derivative of $e^2$ is $2e$:

$$
\begin{aligned}
\frac{\partial L_i}{\partial e_i}
&= \frac{\partial}{\partial e_i}
  \left(\tfrac{1}{2}\, e_i^2\right) \\
&= \tfrac{1}{2} \cdot 2\, e_i
  = e_i
\end{aligned}
$$

The 2 and the half cancel. That is exactly why the half is there.

The result is the error itself. A large error gives a steep loss.

## Step 2: the error against the prediction

Before the formula, think about what this derivative should be. The prediction goes up by 1, the target stays fixed. What happens to the error?

```figure
minus-one
Error against prediction, target fixed at 5. A straight line from (0, 5) to (5, 0), with a small step showing plus 1 across and minus 1 down.
```

Replace $e_i$ by its definition and differentiate each term by $\hat{y}_i$:

$$
\begin{aligned}
\frac{\partial e_i}{\partial \hat{y}_i}
&= \frac{\partial\,(y_i - \hat{y}_i)}
         {\partial \hat{y}_i} \\
&= 0 - 1 = -1
\end{aligned}
$$

The $y_i$ term gives 0 because $y_i$ is a number from the data. It does not move when the prediction moves. A partial derivative holds every other variable fixed, so $y_i$ is a constant here. The $-\hat{y}_i$ term gives $-1$ by the usual power rule.

In plain words: prediction up by 1, error down by 1. The line in the figure reaches zero error where the prediction equals the target.

## Step 3: the prediction against the weight and the bias

Differentiating $\hat{y}_i = w x_i + b$ by $w$: the term $w x_i$ gives $x_i$, and the bias is a constant here, so it gives 0. By $b$: the term $w x_i$ gives 0, and $b$ gives 1.

$$
\frac{\partial \hat{y}_i}{\partial w}
  = x_i, \qquad
\frac{\partial \hat{y}_i}{\partial b}
  = 1
$$

When the weight changes, the prediction moves by that change times the input. When the bias changes, the prediction moves by exactly that change, because the bias's input is always 1.

## The product

The chain for the bias is the same, only the last link differs ($1$ instead of $x_i$). Multiplying the three local derivatives together:

$$
\begin{aligned}
\frac{\partial L_i}{\partial w}
  &= e_i \cdot (-1) \cdot x_i \\
  &= -(y_i - \hat{y}_i)\, x_i \\[6pt]
\frac{\partial L_i}{\partial b}
  &= e_i \cdot (-1) \cdot 1 \\
  &= -(y_i - \hat{y}_i)
\end{aligned}
$$

These two slopes together form the **gradient** of the loss for one example. The minus sign in both comes from step 2.

Reading the sign when the prediction is too low: $e_i > 0$. The slope for $b$ is negative, so raising $b$ lowers the loss. The slope for $w$ is also negative when $x_i > 0$, so raising $w$ lowers the loss. When $x_i < 0$ the slope for $w$ is positive, and $w$ must go down instead.

## Worked example

Take $x = 2$, $y = 5$, starting at $w = 1$, $b = 0$.

**Forward pass.** $\hat{y} = 1 \times 2 + 0 = 2$. The error is $e = 5 - 2 = 3$. The loss is $L = \frac{1}{2} \times 3^2 = 4.5$.

**Backward pass,** multiplying as we go back through the chain:

- Slope of $L$ with respect to itself: 1.
- Times $e = 3$: gives 3 at the error node.
- Times $-1$: gives $-3$ at the prediction.
- Times $x = 2$: $\partial L / \partial w = -6$.
- Times 1: $\partial L / \partial b = -3$.

```figure
pass
The forward pass with values on each node, and the backward pass with the slope of L on each node. Each slope is the one on its right times the local derivative on the arrow.
```

### Check by nudging

A slope of $-6$ means: raise $w$ a little, and the loss falls by about 6 times that amount.

Raise $w$ from 1 to 1.01. Then $\hat{y} = 2.02$, $e = 2.98$, and $L = \frac{1}{2} \times 2.98^2 = 4.4402$. The fall is $4.5 - 4.4402 = 0.0598$. The slope predicted $6 \times 0.01 = 0.06$. Close, but not exact, because the loss is a curve: the slope $-6$ holds exactly only at $w = 1$. This loss drawn as a curve, with that slope as a tangent line, appears in a [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/).

## The update rule

The slopes are known. What now? Turn them into a change of the parameters.

Training starts from a random (or zero) weight and bias, almost certainly a bad fit. The only way to a better fit is to change them. The gradient says which way is downhill. [Gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) takes each parameter one small step against its slope:

$$
\begin{aligned}
w_{\text{new}} &= w_{\text{old}}
  - \eta\,\frac{\partial L_i}{\partial w}\\
b_{\text{new}} &= b_{\text{old}}
  - \eta\,\frac{\partial L_i}{\partial b}
\end{aligned}
$$

The learning rate $\eta$ scales the step. It is the same number written $\alpha$ in the [Machine Learning posts](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) and in [week 1](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/). How to choose it, and what goes wrong when it is too small or too large, is covered in a [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/).

The minus sign means "downhill." A negative slope means the loss falls as the parameter rises, so the parameter is raised. A positive slope means the loss rises as the parameter rises, so the parameter is lowered.

Now put the slopes in. Two minus signs make a plus:

$$
\begin{aligned}
w_{\text{new}}
  &= w_{\text{old}} - \eta\,\big(
    -(y_i - \hat{y}_i)\,x_i\big)\\
  &= w_{\text{old}} + \eta\,
    (y_i - \hat{y}_i)\,x_i \\[6pt]
b_{\text{new}}
  &= b_{\text{old}} - \eta\,\big(
    -(y_i - \hat{y}_i)\big)\\
  &= b_{\text{old}} + \eta\,
    (y_i - \hat{y}_i)
\end{aligned}
$$

The weight moves by the learning rate times the error times its own input. The bias moves by the learning rate times the error. This is the same shape as the perceptron's rule, now derived from the loss of a linear neuron.

The perceptron's own rule [cannot come from the squared error this way](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/#why-the-perceptron-rule-is-not-gradient-descent): its output passes through a step function, whose slope is 0 everywhere except at the jump, where no slope exists. Wherever the slope exists, the chain rule product is 0, so no weight would ever move. (This is also discussed in a [later comparison](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/).)

**Continuing the example** with $\eta = 0.1$:

$$
\begin{aligned}
w &= 1 + 0.1 \times 3 \times 2
  = 1.6 \\
b &= 0 + 0.1 \times 3 = 0.3
\end{aligned}
$$

Check: the new prediction is $1.6 \times 2 + 0.3 = 3.5$, the new error is $1.5$, and the new loss is $\frac{1}{2} \times 1.5^2 = 1.125$, down from 4.5. This step in full appears in a [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/).

Both slopes are computed from the old $w$ and $b$, then both parameters are updated together. One step is not the end: predict again, measure again, step again, and stop when the error is below a chosen threshold or no longer falls. The loss falls at a step only when $\eta$ is [small enough](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/).

The whole procedure is the gradient descent algorithm. The two formulas are its **update rules**: how each parameter is updated.

## The same rule with the error the other way round

It is also common to write $e = \hat{y} - y$, prediction minus target. The [Machine Learning posts](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/12-gradient-descent-derived-in-full/) and many books use that convention, as do [week 1's loss](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/) and [week 2's](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/#where-the-input-belongs). This week uses target minus prediction. The update is the same either way:

| | $e = y - \hat{y}$ | $e = \hat{y} - y$ |
| --- | --- | --- |
| Step 1 | $e$ | $e$ |
| Step 2 | $-1$ | $+1$ |
| Step 3 | $x$ | $x$ |
| Gradient | $-e\,x$ | $e\,x$ |
| Added to $w$ | $+\eta\,e\,x$ | $-\eta\,e\,x$ |

Written in full: the gradient is $-(y - \hat{y})\,x$ one way and $(\hat{y} - y)\,x$ the other, the same number. The update is $w + \eta(y - \hat{y})\,x$ one way and $w - \eta(\hat{y} - y)\,x$ the other, the same step.

With the numbers from the worked example: $e = 3$ one way, $-3$ the other. The loss is 4.5 in both cases. The gradient is $-3 \times 2 = -6$ one way and $(-3) \times 2 = -6$ the other. The new $w$ is 1.6 in both.

The reason is simple: a number and its negative have the same square, so the same loss, so the same gradient and the same update. Only the place of the minus moves. With target minus prediction, the minus appears in step 2 and the update ends with a plus. With prediction minus target, there is no minus in step 2, and the minus of the update rule stays.

## What an update does to the line

With one input, the neuron is a straight line: slope $w$, intercept $b$ ([shown with sliders](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/01-from-brain-cell-to-artificial-neuron/#fig-fans)).

```figure
move
Left, changing w tilts the line about the point where it meets the vertical axis. Right, changing b lifts the line without tilting it. The highlighted line is the same in both.
```

Each pair $(w, b)$ is one candidate line. Its errors are the vertical gaps between the data points and the line (one gap is drawn in the [previous post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/#fig-fit)). The best line is the one with the smallest average loss. Gradient descent goes from candidate to candidate, a small tilt and lift each time.

```figure
steps
Four panels showing six data points and the line at the start, after 1 update, after 3, and after 1,000, with a learning rate of 0.02. J is the average loss over the six points.
```

| Updates | $w$, $b$ | $J$ |
| --- | --- | --- |
| 0 | 0, 0 | 9.92 |
| 1 | 0.34, 0.08 | 4.64 |
| 3 | 0.74, 0.18 | 1.06 |
| 1,000 | 0.91, 0.97 | 0.03 |

Each update here uses all six points: six slopes for $w$ are averaged, six for $b$ are averaged, then one step is taken. (As one matrix product: [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/).)

The first update tilts the flat line up: every point lies above it, so every error is positive, and points with large $x$ give large slopes for $w$. Early updates mostly tilt. The bias catches up slowly.

After 1,000 updates the line is $\hat{y} = 0.91x + 0.97$. The best line for these points is $\hat{y} = 0.909x + 0.987$, very close. The cost $J$ does not reach 0 because the six points do not lie on exactly one line.

The same walk drawn on a [contour map of the cost](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) is a useful picture to compare.

## Beyond this neuron

None of these steps depended on there being one input, or on the particular numbers used. What was needed: a loss with a slope, and a prediction with a slope for each weight. So the derivation holds for linear regression in general, and for any neuron trained this way.

With more features, $\partial \hat{y} / \partial w_j = x_j$ for each feature $j$, and each weight moves by $\eta \, e \, x_j$: its own input times the shared error. All weights updated at once in [matrix form](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/) is a later post.

A different loss changes step 1. An [activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) adds one more link to the chain, with its own slope as a factor. The chain rule stays.

Hidden layers make a longer chain, with more links per layer. When a weight reaches the loss along several paths, it gets the sum of the slopes over those paths. Running that computation backward is backpropagation, covered for [deeper chains](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/) and [worked by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/) in later posts.

The same result, with sums over all rows and the letter $\theta$ for parameters, is derived in the Machine Learning posts on [the gradient and the full algorithm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/) and [gradient descent derived in full](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/12-gradient-descent-derived-in-full/).

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $x_i$, $y_i$ | "x i", "y i": input and target of example $i$ |
| $\hat{y}_i$ | "y hat i": the prediction for example $i$ |
| $w$, $b$ | "w", "b": the weight, the bias |
| $e_i$ | "e i": the error, target minus prediction |
| $L_i$ | "L i": the loss of one example, half the squared error |
| $J$ | "J": the cost, the average loss over $N$ examples |
| $\partial L / \partial w$ | "partial L by partial w": how fast the loss changes when only $w$ changes |
| $\eta$ | "eta": the learning rate |
| $w \leftarrow \dots$ | "w becomes": new value computed from the old one |

## What to remember

- $\hat{y} = wx + b$, $e = y - \hat{y}$, $L = \frac{1}{2}e^2$. No $w$ in the loss, so its slope goes through a chain.
- Three local derivatives: $\partial L / \partial e = e$, $\partial e / \partial \hat{y} = -1$, $\partial \hat{y} / \partial w = x$ and $\partial \hat{y} / \partial b = 1$.
- Product: $\partial L / \partial w = -(y - \hat{y})\,x$ and $\partial L / \partial b = -(y - \hat{y})$.
- Step against the slope: $w \leftarrow w + \eta(y - \hat{y})\,x$ and $b \leftarrow b + \eta(y - \hat{y})$.
- Error as $\hat{y} - y$: the minus sign moves from step 2 to the update rule. The update is the same.

## Test yourself

1. $w = 2$, $b = -1$, one example with $x = 3$, $y = 4$. Work out $\hat{y}$, $e$, $L$, $\partial L / \partial w$, $\partial L / \partial b$. Take one step with $\eta = 0.1$. What is the new prediction?

2. In the worked example ($x = 2$, $y = 5$, $w = 1$, $b = 0$), use $\partial L / \partial b$ to predict the change in loss when $b$ goes from 0 to 0.01. Then compute the actual new loss and compare.

3. A colleague writes $e = \hat{y} - y$ and gets $+1$ in step 2. Is that a mistake? What is their update rule for $w$?

4. Week 1's loss is $E = (\hat{y} - y)^2$, with no half. Redo the derivation for one linear neuron: find $\partial E / \partial w$, write the update rule, and compare.

5. One example has $x = 0$. The error is not zero. Which of $w$ and $b$ does the update change, and why?

6. Draw from memory the chain from $w$ to $L$, with the local derivative beside each link. For $x = 2$, $y = 5$, $w = 1$, $b = 0$: write the value and the slope of $L$ on each node.

> **Answers.**
>
> 1. $\hat{y} = 2 \times 3 - 1 = 5$. $e = 4 - 5 = -1$. $L = 0.5$. $\partial L / \partial w = -e\,x = 3$. $\partial L / \partial b = -e = 1$. The prediction is too high, both slopes are positive (input is positive), so both parameters go down. $w = 2 - 0.1 \times 3 = 1.7$, $b = -1 - 0.1 \times 1 = -1.1$. New prediction: $1.7 \times 3 - 1.1 = 4.0$, exactly the target, new loss 0. The exact hit is a coincidence of these numbers. With a small enough rate, a step usually only brings the prediction closer.
>
> 2. The slope is $-3$, so the predicted fall is about $3 \times 0.01 = 0.03$. With $b = 0.01$: $\hat{y} = 2.01$, $e = 2.99$, $L = 4.47005$, a fall of 0.02995.
>
> 3. No mistake. The loss is the same. Step 1 gives $\hat{y} - y$, the product is $(\hat{y} - y)\,x$, the same number as $-(y - \hat{y})\,x$. Update: $w \leftarrow w - \eta(\hat{y} - y)\,x$, the same step.
>
> 4. Steps 1 and 2 together: $\partial E / \partial \hat{y} = 2(\hat{y} - y)$. Step 3 is still $x$. So $\partial E / \partial w = 2(\hat{y} - y)\,x$. Update: $w \leftarrow w - 2\eta(\hat{y} - y)\,x$. Same direction, twice as long. Dropping the half is the same as doubling the learning rate. That is why [week 2's step](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/#one-step-both-ways) on the same example, with no half and $\eta = 0.05$, also gave $w = 1.6$, $b = 0.3$.
>
> 5. Only $b$ changes. The weight's change is $\eta \, e \, x = 0$: input 0, so the weight had no effect on the prediction. The bias's change is $\eta \, e$, which has no $x$.
>
> 6. $w \to \hat{y} \to e \to L$, with $b$ also feeding into $\hat{y}$. Local derivatives: $x$ on the link from $w$ (1 on the link from $b$), $-1$, $e$. Values: $w = 1$, $b = 0$, $\hat{y} = 2$, $e = 3$, $L = 4.5$. Slopes of $L$: 1 at $L$, 3 at $e$, $-3$ at $\hat{y}$, $-6$ at $w$, $-3$ at $b$.

## Figures

```html figure=chain
<svg viewBox="0 0 300 214" role="img" aria-label="A chain of four boxes from top to bottom: w; y-hat = wx + b; e = y minus y-hat; L = one half e squared. Solid arrows point down between the boxes, the forward pass. Dashed arrows point up, the backward pass, each marked with the local derivative it multiplies by: from L to e, times e; from e to y-hat, times minus 1; from y-hat to w, times x. Beside the boxes: y-hat holds w; e holds y-hat but no w; L holds e but no w.">
  <style>.chain-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .chain-tip { fill: var(--accent); } .chain-d { fill: var(--accent); }</style>
  <defs><marker id="chain-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="chain-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="chain-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="chain-w" x="20.5" y="10.5" width="88" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="27.5" text-anchor="middle">w</text>
  <rect class="fig-box" id="chain-yhat" x="20.5" y="66.5" width="88" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="83.5" text-anchor="middle">ŷ = wx + b</text>
  <rect class="fig-box" id="chain-e" x="20.5" y="122.5" width="88" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="139.5" text-anchor="middle">e = y − ŷ</text>
  <rect class="fig-box" id="chain-l" x="20.5" y="178.5" width="88" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="195.5" text-anchor="middle">L = ½e²</text>
  <path class="fig-line" d="M48 36.5 V66.5" marker-end="url(#chain-arrow)" data-to="chain-yhat"/>
  <path class="fig-line" d="M48 92.5 V122.5" marker-end="url(#chain-arrow)" data-to="chain-e"/>
  <path class="fig-line" d="M48 148.5 V178.5" marker-end="url(#chain-arrow)" data-to="chain-l"/>
  <path class="chain-back" d="M82 66.5 V36.5" marker-end="url(#chain-head)" data-to="chain-w"/>
  <path class="chain-back" d="M82 122.5 V92.5" marker-end="url(#chain-head)" data-to="chain-yhat"/>
  <path class="chain-back" d="M82 178.5 V148.5" marker-end="url(#chain-head)" data-to="chain-e"/>
  <text class="fig-note" x="124" y="28">the weight</text>
  <text class="fig-text chain-d" x="124" y="56">× x</text>
  <text class="fig-text" x="124" y="84">holds w</text>
  <text class="fig-text chain-d" x="124" y="112">× (−1)</text>
  <text class="fig-note" x="124" y="140">holds ŷ, no w</text>
  <text class="fig-text chain-d" x="124" y="168">× e</text>
  <text class="fig-note" x="124" y="196">holds e, no w</text>
</svg>
```

```html figure=pass
<svg viewBox="0 0 300 230" role="img" aria-label="Two panels of the same chain: w and b feed y-hat, which gives e, which gives L. Panel 1, forward: w = 1, b = 0, with x = 2 on the link, give y-hat = 2; with y = 5, e = 3; and L = one half e squared = 4.5. Panel 2, backward, with dashed arrows pointing left: the slope of L is 1 at L, times 3 gives 3 at e, times minus 1 gives minus 3 at y-hat, times 2 gives minus 6 at w, and times 1 gives minus 3 at b.">
  <style>.pass-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .pass-g { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .pass-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .pass-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .pass-tip { fill: var(--accent); }</style>
  <defs><marker id="pass-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="pass-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="16">1  forward: the values</text>
  <path class="pass-wire" d="M49.4 48 L102.6 64 M49.4 88 L102.6 72 M130 68 H182 M210 68 H262"/>
  <text class="fig-note" x="76" y="40" text-anchor="middle">x = 2</text>
  <text class="fig-note" x="156" y="60" text-anchor="middle">y = 5</text>
  <text class="fig-note" x="236" y="60" text-anchor="middle">½e²</text>
  <circle class="pass-node" cx="36" cy="44" r="14"/>
  <text class="fig-text" x="36" y="48" text-anchor="middle">1</text>
  <circle class="pass-node" cx="36" cy="92" r="14"/>
  <text class="fig-text" x="36" y="96" text-anchor="middle">0</text>
  <circle class="pass-node" cx="116" cy="68" r="14"/>
  <text class="fig-text" x="116" y="72" text-anchor="middle">2</text>
  <circle class="pass-node" cx="196" cy="68" r="14"/>
  <text class="fig-text" x="196" y="72" text-anchor="middle">3</text>
  <circle class="pass-node" cx="276" cy="68" r="14"/>
  <text class="fig-text" x="276" y="72" text-anchor="middle">4.5</text>
  <text class="fig-note" x="16" y="48" text-anchor="end">w</text>
  <text class="fig-note" x="16" y="96" text-anchor="end">b</text>
  <text class="fig-note" x="116" y="98" text-anchor="middle">ŷ</text>
  <text class="fig-note" x="196" y="98" text-anchor="middle">e</text>
  <text class="fig-note" x="276" y="98" text-anchor="middle">L</text>
  <path class="fig-line" d="M8 114 H292"/>
  <text class="fig-note" x="8" y="134">2  backward: slope of L</text>
  <path class="pass-back" d="M262 186 H210" marker-end="url(#pass-head)"/>
  <path class="pass-back" d="M182 186 H130" marker-end="url(#pass-head)"/>
  <path class="pass-back" d="M102.6 182 L49.4 166" marker-end="url(#pass-head)"/>
  <path class="pass-back" d="M102.6 190 L49.4 206" marker-end="url(#pass-head)"/>
  <text class="fig-text" x="236" y="178" text-anchor="middle">× 3</text>
  <text class="fig-text" x="156" y="178" text-anchor="middle">× (−1)</text>
  <text class="fig-text" x="76" y="160" text-anchor="middle">× 2</text>
  <text class="fig-text" x="76" y="222" text-anchor="middle">× 1</text>
  <circle class="pass-g" cx="36" cy="162" r="14"/>
  <text class="fig-text" x="36" y="166" text-anchor="middle">−6</text>
  <circle class="pass-g" cx="36" cy="210" r="14"/>
  <text class="fig-text" x="36" y="214" text-anchor="middle">−3</text>
  <circle class="pass-g" cx="116" cy="186" r="14"/>
  <text class="fig-text" x="116" y="190" text-anchor="middle">−3</text>
  <circle class="pass-g" cx="196" cy="186" r="14"/>
  <text class="fig-text" x="196" y="190" text-anchor="middle">3</text>
  <circle class="pass-g" cx="276" cy="186" r="14"/>
  <text class="fig-text" x="276" y="190" text-anchor="middle">1</text>
  <text class="fig-note" x="16" y="166" text-anchor="end">w</text>
  <text class="fig-note" x="16" y="214" text-anchor="end">b</text>
  <text class="fig-note" x="116" y="216" text-anchor="middle">ŷ</text>
  <text class="fig-note" x="196" y="216" text-anchor="middle">e</text>
  <text class="fig-note" x="276" y="216" text-anchor="middle">L</text>
</svg>
```

```html figure=minus-one
<svg viewBox="0 0 300 210" role="img" aria-label="The error e plotted against the prediction y-hat, with the target y held at 5. The points lie on a straight line, e = 5 minus y-hat, falling from e = 5 at y-hat = 0 to e = 0 at y-hat = 5. At y-hat = 2 the error is 3. A small step drawn on the line shows y-hat rising by 1 and e falling by 1: the slope is minus 1.">
  <style>.minus-one-line { fill: none; stroke: var(--accent); stroke-width: 1.5; } .minus-one-guide { fill: none; stroke: var(--muted); stroke-dasharray: 2 3; } .minus-one-dot { fill: var(--accent); } .minus-one-step { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M40 170 H208 M40 170 V14"/>
  <path class="minus-one-guide" d="M100 80 V170 M100 80 H40"/>
  <path class="minus-one-line" d="M40 20 L190 170"/>
  <path class="minus-one-step" d="M100 80 H130 V110"/>
  <circle class="minus-one-dot" cx="100" cy="80" r="3.5"/>
  <text class="fig-text" x="115" y="73" text-anchor="middle">+1</text>
  <text class="fig-text" x="136" y="99">−1</text>
  <text class="fig-text" x="67" y="24">e = 5 − ŷ</text>
  <text class="fig-note" x="292" y="40" text-anchor="end">y = 5, fixed</text>
  <text class="fig-note" x="100" y="186" text-anchor="middle">2</text>
  <text class="fig-note" x="190" y="186" text-anchor="middle">5</text>
  <text class="fig-note" x="32" y="84" text-anchor="end">3</text>
  <text class="fig-note" x="32" y="24" text-anchor="end">5</text>
  <text class="fig-note" x="214" y="174">ŷ</text>
  <text class="fig-note" x="46" y="20">e</text>
  <text class="fig-note" x="145" y="202" text-anchor="middle">prediction ŷ</text>
</svg>
```

```html figure=move
<svg viewBox="0 0 300 168" role="img" aria-label="Two panels of straight lines on the same axes. Left, change w: three lines start from the same point b = 1 on the vertical axis and fan out with weights 0, 0.5 and 1, so changing the weight tilts the line. Right, change b: three parallel lines with weight 0.5 and biases 0, 1 and 2, so changing the bias lifts the line. The line with w = 0.5 and b = 1 is highlighted in both.">
  <style>.move-mid { fill: none; stroke: var(--accent); stroke-width: 1.5; } .move-alt { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 5 3; } .move-b { fill: var(--surface); stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">change w: tilts</text>
  <path class="fig-line" d="M28 140 H144 M28 140 V24"/>
  <path class="move-alt" d="M28 112 L140 112"/>
  <path class="move-mid" d="M28 112 L140 56"/>
  <path class="move-alt" d="M28 112 L112 28"/>
  <text class="fig-note" x="84" y="158" text-anchor="middle">b stays 1</text>
  <circle class="move-b" cx="28" cy="112" r="3"/>
  <text class="fig-note" x="22" y="116" text-anchor="end">b</text>
  <text class="fig-text" x="156" y="16">change b: lifts</text>
  <path class="fig-line" d="M176 140 H292 M176 140 V24"/>
  <path class="move-alt" d="M176 140 L288 84"/>
  <path class="move-mid" d="M176 112 L288 56"/>
  <path class="move-alt" d="M176 84 L288 28"/>
  <text class="fig-note" x="232" y="158" text-anchor="middle">w stays 0.5</text>
</svg>
```

```html figure=steps
<svg viewBox="0 0 300 264" role="img" aria-label="Four small panels of the same six points, each with the line of the current weight and bias. Start: w = 0, b = 0, a flat line along the bottom, J = 9.92. After 1 update: w = 0.34, b = 0.08, the line has tilted up, J = 4.64. After 3 updates: w = 0.74, b = 0.18, J = 1.06. After 1,000 updates: w = 0.91, b = 0.97, the line runs through the points, J = 0.03.">
  <style>.steps-line { fill: none; stroke: var(--accent); stroke-width: 1.5; } .steps-dot { fill: var(--fg); }</style>
  <text class="fig-text" x="8" y="18">start</text>
  <text class="fig-note" x="144" y="18" text-anchor="end">J 9.92</text>
  <text class="fig-note" x="8" y="34">w 0.00, b 0.00</text>
  <path class="fig-line" d="M16 124 H142 M16 124 V41"/>
  <path class="steps-line" d="M16 124 L135 124"/>
  <g data-count="6"><circle data-item class="steps-dot" cx="33" cy="103.3" r="2.5"/><circle data-item class="steps-dot" cx="50" cy="88.3" r="2.5"/><circle data-item class="steps-dot" cx="67" cy="84.9" r="2.5"/><circle data-item class="steps-dot" cx="84" cy="67.7" r="2.5"/><circle data-item class="steps-dot" cx="101" cy="64.2" r="2.5"/><circle data-item class="steps-dot" cx="118" cy="48.1" r="2.5"/></g>
  <text class="fig-text" x="156" y="18">1 update</text>
  <text class="fig-note" x="292" y="18" text-anchor="end">J 4.64</text>
  <text class="fig-note" x="156" y="34">w 0.34, b 0.08</text>
  <path class="fig-line" d="M164 124 H290 M164 124 V41"/>
  <path class="steps-line" d="M164 123 L283 95.3"/>
  <g data-count="6"><circle data-item class="steps-dot" cx="181" cy="103.3" r="2.5"/><circle data-item class="steps-dot" cx="198" cy="88.3" r="2.5"/><circle data-item class="steps-dot" cx="215" cy="84.9" r="2.5"/><circle data-item class="steps-dot" cx="232" cy="67.7" r="2.5"/><circle data-item class="steps-dot" cx="249" cy="64.2" r="2.5"/><circle data-item class="steps-dot" cx="266" cy="48.1" r="2.5"/></g>
  <text class="fig-text" x="8" y="146">3 updates</text>
  <text class="fig-note" x="144" y="146" text-anchor="end">J 1.06</text>
  <text class="fig-note" x="8" y="162">w 0.74, b 0.18</text>
  <path class="fig-line" d="M16 252 H142 M16 252 V169"/>
  <path class="steps-line" d="M16 249.9 L135 190.5"/>
  <g data-count="6"><circle data-item class="steps-dot" cx="33" cy="231.3" r="2.5"/><circle data-item class="steps-dot" cx="50" cy="216.3" r="2.5"/><circle data-item class="steps-dot" cx="67" cy="212.9" r="2.5"/><circle data-item class="steps-dot" cx="84" cy="195.7" r="2.5"/><circle data-item class="steps-dot" cx="101" cy="192.2" r="2.5"/><circle data-item class="steps-dot" cx="118" cy="176.1" r="2.5"/></g>
  <text class="fig-text" x="156" y="146">1,000 updates</text>
  <text class="fig-note" x="292" y="146" text-anchor="end">J 0.03</text>
  <text class="fig-note" x="156" y="162">w 0.91, b 0.97</text>
  <path class="fig-line" d="M164 252 H290 M164 252 V169"/>
  <path class="steps-line" d="M164 240.9 L283 167.4"/>
  <g data-count="6"><circle data-item class="steps-dot" cx="181" cy="231.3" r="2.5"/><circle data-item class="steps-dot" cx="198" cy="216.3" r="2.5"/><circle data-item class="steps-dot" cx="215" cy="212.9" r="2.5"/><circle data-item class="steps-dot" cx="232" cy="195.7" r="2.5"/><circle data-item class="steps-dot" cx="249" cy="192.2" r="2.5"/><circle data-item class="steps-dot" cx="266" cy="176.1" r="2.5"/></g>
</svg>
```
