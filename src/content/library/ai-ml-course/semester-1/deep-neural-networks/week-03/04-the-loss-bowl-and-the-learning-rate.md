---
title: "The loss bowl, the learning rate, and one step by hand"
date: 2026-11-15
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Why the loss is half the squared error, what the learning rate does, and a gradient descent step worked through with every number."
---

The [chain rule post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) ended with the update rule for one weight of a neuron:

$$
w_{\text{new}} = w_{\text{old}}
  - \eta \, \frac{\partial L}{\partial w}
$$

$\partial L / \partial w$ is the slope of the loss as $w$ changes, with everything else held fixed. $\eta$ (eta) is the learning rate, a positive number. The bias $b$ follows the same rule, using $\partial L / \partial b$ in place of $\partial L / \partial w$.

The model is $\hat{y} = wx + b$. The error is $e = y - \hat{y}$, target minus prediction, and the loss of one example is $L = \frac{1}{2}e^2$.

Two questions are still open: why this loss, and what the learning rate actually does. Both come down to the shape the loss makes when you plot it against the weights. After that, one full step worked by hand, with every number checked.

## Why the loss is half the squared error

A loss function needs two things:

1. It must have a slope at every point, so that gradient descent can follow the slope downhill. The formal word is **differentiable**.
2. An error below the target must count as badly as one above. A prediction that is too low by 0.3 is as bad as one that is too high by 0.3.

Squaring removes the sign. Take three predictions against targets 1, 2, 3:

| $y$ | $\hat{y}$ | $e$ | $e^2$ |
| --- | --- | --- | --- |
| 1 | 1.2 | $-0.2$ | 0.04 |
| 2 | 1.9 | 0.1 | 0.01 |
| 3 | 2.8 | 0.2 | 0.04 |

The plain errors add to 0.1. That hides three misses of 0.1 to 0.2, because the negative error partly cancels the positive ones. With more rows, opposite signs can cancel to nearly zero for a line that fits badly.

The squared errors add to 0.09. Every miss adds, none cancels. Half the mean gives the cost $J$ of these three predictions: $0.09 / 6 = 0.015$. (The cost is the average loss over all rows.)

Squaring also makes large errors count much more than small ones: an error of 0.2 costs four times as much as 0.1 ($0.04$ against $0.01$).

```figure
errors
Bars for the three plain errors (top) and their squares (bottom). The squared bars are drawn at five times the scale of the plain errors, so the small values are visible.
```

### Why not the absolute error?

The absolute error $\lvert e \rvert$ also removes the sign. For the three rows above it adds to 0.5. But it fails the other requirement.

At $e = 0$, the absolute error has a corner: its slope jumps from $-1$ on the left to $+1$ on the right, and there is no slope at that point. That is exactly the point training aims for.

Everywhere else its slope is $-1$ or $+1$, a fixed size. It tells you which direction to go, but not how close the bottom is. Steps taken at a fixed learning rate do not shrink as the error shrinks.

The slope of $\frac{1}{2}e^2$ is $e$: large when the error is large, falling smoothly to zero with it. Steps naturally get smaller near the bottom without any change to the learning rate.

```figure
corner
Two loss curves side by side. Left, the absolute error: a V with a sharp corner at zero, where the slope jumps. Right, half the squared error: a smooth U whose slope shrinks to zero at the bottom.
```

The absolute error is still used at times. When it is, the program picks a value (such as 0) for the undefined slope at the corner. The fixed step size remains a problem, so the learning rate usually has to be lowered during training.

There is also a reason from statistics. If the noise in the targets is normal (Gaussian), independent, and the same spread for every row, then the weights that minimise the squared error are the weights that make the observed data most probable. This is called **maximum likelihood**. The squared error is the maximum likelihood loss under Gaussian noise.

### Why the half

Convenience. The derivative of $e^2$ is $2e$, and the half cancels the 2, so $\partial L / \partial e = e$. The [chain-rule post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) showed the two slopes that follow from it, $-e\,x$ and $-e$, and the update rule that falls out.

Halving a loss does not move its lowest point, so the best weights stay the same.

For more on the difference between squares and absolute values, see the [cost function post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/).

## The loss is a bowl

Take one example: $x = 2$, target $y = 5$. Hold the bias at 0 for now. The model is $\hat{y} = wx$, so the loss depends on $w$ alone:

$$
\begin{aligned}
L(w) &= \tfrac{1}{2}(5 - 2w)^2 \\
      &= 2\,(w - 2.5)^2
\end{aligned}
$$

The second line comes from factoring: $5 - 2w = -2(w - 2.5)$. Squaring gives $4(w - 2.5)^2$, and half of that is $2(w - 2.5)^2$.

Each value of $w$ is a different line through the origin, and each line gives a different loss. Plot all those losses against $w$ and you get a curve, a parabola, U-shaped. This is the **loss bowl**.

| $w$ | $\hat{y}$ | $e$ | $L$ |
| --- | --- | --- | --- |
| 1 | 2 | 3 | 4.5 |
| 2.5 | 5 | 0 | 0 |
| 3.5 | 7 | $-2$ | 2 |

```figure
bowl
Top: the point (2, 5) and three lines through the origin, with slopes w = 1, 2.5, and 3.5. The w = 1 line passes 3 below the point; w = 2.5 passes through it; w = 3.5 passes 2 above. Bottom: the same three as dots on the loss curve, with w = 2.5 at the bottom.
```

When there are many examples, each one adds a valley of its own. As long as the inputs $x$ are not all the same value, the valleys add up to a single bowl over $w$ and $b$. (If all inputs are the same, you get a flat-bottomed valley instead: many equally good pairs of $w$ and $b$.)

The cost $J$ of a linear neuron with squared error is **convex**: there are no smaller dips where training could get stuck. When the inputs differ, there is one bowl with a single lowest point. With two weights the curve becomes a surface, the **error surface** (the same bowl seen as [rings on a contour map](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/)). With more weights it cannot be drawn, but it behaves the same way.

This is a property of a linear neuron. A network with hidden layers and activation functions that bend is in general not one bowl.

### Is the bottom really the minimum?

At the bottom of a bowl the slope is zero. For a convex function with a single lowest point, slope zero means you are at the minimum. There are two ways to get there:

- **Closed form:** write the slope as a formula, set it to zero, solve. This gives the [best weights in one calculation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/).
- **Gradient descent:** never solves that equation. It measures the slope where it stands, steps downhill, and repeats until the slope is close to zero.

Networks are trained the second way because, with hidden layers and bending activations, there is in general no formula for the lowest point.

## The minus sign points downhill from either side

The slope of this bowl is $dL/dw = 4(w - 2.5) = 4w - 10$.

Standing to the left of the bottom, at $w = 1$: the slope is $-6$. Subtracting $\eta$ times a negative number adds to $w$, so the step goes right, towards the bottom. With $\eta = 0.1$:

$$
1 - 0.1 \times (-6) = 1.6
$$

Standing to the right, at $w = 4$: the slope is $+6$. Subtracting a positive number lowers $w$, so the step goes left, again towards the bottom:

$$
4 - 0.1 \times 6 = 3.4
$$

```figure
minus
Both steps on one bowl. At w = 1 the tangent slopes down (slope minus 6) and the step moves w up to 1.6. At w = 4 the tangent slopes up (slope plus 6) and the step moves w down to 3.4. Both arrows point towards the bottom.
```

Starting weights cannot send training the wrong way. On a bowl, with a small enough learning rate, every starting point leads to the same bottom. The starting weights decide only how many steps it takes.

The [gradient descent post in the Machine Learning subject](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) shows the same update rule in its own notation, with a demo that has a learning rate track and a step button.

## The learning rate sets the size of each step

The step is $\eta$ times the slope. The slope gives the direction and a rough size; $\eta$ scales it.

What happens on this bowl if the step is very large?

```figure
rates
Four panels of the same bowl, one per learning rate, all starting at w = 1. Rate 0.02 crawls. Rate 0.1 arrives near the bottom. Rate 0.45 zigzags across the bottom but still falls. Rate 0.55 diverges, each step landing higher than the last.
```

- **Too small (0.02):** heads the right way, but covers little ground each time. After 5 steps the loss has only fallen from 4.5 to 1.96.
- **About right (0.1):** $w$ goes 1, 1.6, 1.96, 2.18, 2.31, 2.38. The steps shrink by themselves as the slope flattens near the bottom, even though the rate stays the same. Loss reaches 0.03 after 5 steps.
- **Large (0.45):** each step jumps past the bottom and lands on the other side, a little lower than before. The loss still falls, along a zigzag: 0.48 after 5 steps.
- **Too large (0.55):** each jump lands higher than it started. $w$ goes 1, then 4.3, then 0.34, with losses 4.5, 6.48, 9.33. Training **diverges**: the weights run off without limit.

### Where the boundary is

The slope of this bowl is $4(w - 2.5)$, which is four times the distance from the bottom. (The 4 is $x^2$, with $x = 2$.) Each step moves $w$ by $4\eta$ times that distance, so the distance is multiplied by $1 - 4\eta$ on every step.

Training converges when that factor is between $-1$ and 1: that is, when $0 < \eta < 0.5$. Above 0.5 it diverges. Exactly at 0.5 the factor is $-1$, so $w$ jumps between 1 and 4 forever and the loss stays at 4.5.

When the factor is positive ($\eta < 0.25$), $w$ stays on the side it started. At $\eta = 0.25$ the factor is 0, and one step lands at the bottom. When the factor is negative ($\eta > 0.25$), $w$ crosses the bottom each time. Below 0.5 that is the zigzag that closes in on the bottom; above 0.5 the jumps grow.

A steeper bowl has a smaller limit. No single learning rate suits every problem. For a derivation of the [largest rate that converges for any bowl](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/12-gradient-descent-derived-in-full/), see that post.

The guarantee, with all its conditions: the loss is convex, differentiable, with a lowest point, and the learning rate is small enough for how steep the bowl is. Then gradient descent gets as close to the lowest point as wanted. Too large a rate, and a bowl guarantees nothing.

### Why have a learning rate at all?

The raw slope has no reason to be the right step size. Leaving $\eta$ out of the update rule is the same as setting $\eta = 1$. The scale of the data then decides the step. On the worked example below, $\eta = 1$ sends the prediction from 2 to 17 and the loss from 4.5 to 72.

### How the rate is chosen

The best rate is not known in advance. Try several, each in its own full training run from the same starting weights. Record the loss after every **epoch** (one pass through all the training rows, introduced in the [perceptron learning post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/)) and compare the curves. Another view plots the loss reached after a fixed number of epochs against the rate.

A common first set is 0.001, 0.01, 0.1, 1.0, each ten times the one before. The figure tries all four on three examples, $(2, 5)$, $(3, 6)$ and $(2, 4)$, the same three that are worked by hand further down. Every run starts at $w = 1$, $b = 0$.

```figure
curves
Cost against epochs 0 to 20 for four learning rates, all starting at 3.67, with both w and b trained on three rows. Rate 1.0 shoots off the chart. Rate 0.1 falls fastest. Rate 0.01 falls steadily but slowly. Rate 0.001 has barely moved by epoch 20.
```

After one epoch the cost is 113 at rate 1.0 and 0.51 at rate 0.1. At epoch 20 it is 0.34 at rate 0.01, and still 2.83 at rate 0.001.

Two rules for reading curves like these:

1. The loss rises, or becomes NaN ("not a number", what a computer gives when numbers overflow): lower the rate.
2. The loss falls too slowly: raise it.

Here, 0.1 is the keeper.

**Grid search** means trying every value on a fixed list and keeping the best. When there are several settings to choose, you try every combination. Some training runs lower the rate as they go, following a **learning rate schedule** (covered in a [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/)).

### Is the learning rate learned?

No. The learning rate is a **hyperparameter**: a setting chosen before training, not learned from the data. (More on the distinction between [hyperparameters and parameters](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/).) The weights and bias are **parameters**, adjusted by training.

To experiment with rates yourself, there is a demo in the [Machine Learning gradient descent post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) (with a learning rate track and a step button), and another in a [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/) that trains one neuron on car data with a rate you set.

## One step by hand

Back to the point from the bowl section, but now training the bias as well: $x = 2$, $y = 5$, starting weights $w = 1$, $b = 0$ (as if picked at random), and $\eta = 0.1$.

The slopes come from the [chain rule post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/): $\partial L / \partial w = -e\,x$ and $\partial L / \partial b = -e$.

Will the new prediction be above 5 or below it?

**Step 1, predict:**

$$
\begin{aligned}
\hat{y} &= 1 \times 2 + 0 = 2 \\
e &= 5 - 2 = 3
\end{aligned}
$$

**Step 2, loss:**

$$
L = \tfrac{1}{2} \times 3^2 = 4.5
$$

**Step 3, slopes:**

$$
\begin{aligned}
\frac{\partial L}{\partial w}
  &= -3 \times 2 = -6 \\
\frac{\partial L}{\partial b}
  &= -3
\end{aligned}
$$

**Step 4, update:**

$$
\begin{aligned}
w &= 1 - 0.1 \times (-6) = 1.6 \\
b &= 0 - 0.1 \times (-3) = 0.3
\end{aligned}
$$

**Step 5, check with the new weights:**

$$
\begin{aligned}
\hat{y} &= 1.6 \times 2 + 0.3 = 3.5 \\
e &= 5 - 3.5 = 1.5 \\
L &= \tfrac{1}{2} \times 1.5^2 = 1.125
\end{aligned}
$$

```figure
step
The five stages of the step as boxes joined by arrows: predict, loss, slopes, update, then the check with the new weights.
```

The $-6$ for $\partial L / \partial w$ is the slope of the bowl at $w = 1$, the same number we saw when the bias was held at zero.

Both slopes are negative, so both parameters increase. The prediction goes from 2 to 3.5, still below 5. The loss falls from 4.5 to 1.125, a drop of 75 percent. The error halved (3 to 1.5), and because the loss is half the square of the error, a quarter of the original loss remains.

```figure
line
The line before (dashed) and after the step. The weight tilted it steeper and the bias lifted it. The gap to the point shrank from 3 to 1.5.
```

Training both $w$ and $b$ together does better than $w$ alone at this rate. With $b$ held at zero, $w = 1.6$ gives $\hat{y} = 3.2$ and $L = \frac{1}{2} \times 1.8^2 = 1.62$, against 1.125 when both move.

With one example, one update reads every training row once, so this step is also epoch 1.

The [week 2 post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/) took the same step without the half in the loss. That doubles the slopes, so it used $\eta = 0.05$ to get the same new $w$ and $b$.

## The same step with other learning rates

When both $w$ and $b$ are updated, they both feed into the new prediction. Substituting the update formulas into $\hat{y}_{\text{new}}$:

$$
\begin{aligned}
\hat{y}_{\text{new}}
  &= w_{\text{new}}\,x + b_{\text{new}} \\
  &= (w + \eta\,e\,x)\,x \\
  &\quad + (b + \eta\,e) \\
  &= \hat{y} + \eta\,e\,(x^2 + 1)
\end{aligned}
$$

The second line has plus signs because $-\eta \times (-e\,x) = +\eta\,e\,x$, and the same for $b$. The last line collects $wx + b$, the old prediction.

The new error follows:

$$
\begin{aligned}
e_{\text{new}}
  &= y - \hat{y}_{\text{new}} \\
  &= e\,(1 - \eta\,(x^2 + 1))
\end{aligned}
$$

With $x = 2$, every step multiplies the error by $1 - 5\eta$.

| $\eta$ | $e$ after | $\hat{y}$ after | $L$ after |
| --- | --- | --- | --- |
| 0.01 | 2.85 | 2.15 | 4.06 |
| 0.1 | 1.5 | 3.5 | 1.125 |
| 0.2 | 0 | 5 | 0 |
| 0.5 | $-4.5$ | 9.5 | 10.125 |
| 1 | $-12$ | 17 | 72 |

At $\eta = 0.2$ the factor is zero, and one step lands exactly on the target. At 0.5 the prediction overshoots to 9.5 and the loss more than doubles. At 1.0, the "no learning rate" case, the factor is $-4$: the error goes from 3 to $-12$, the prediction from 2 to 17, and the loss from 4.5 to 72, sixteen times the start (factor squared).

The same test as for the bowl: the factor must be between $-1$ and 1, so the loss falls for $0 < \eta < 0.4$. The limit is 0.4 here and 0.5 when only $w$ moved, even though the data point is the same. Training the bias as well changes the prediction more each step, so the safe range is narrower.

One example can be fitted exactly, so a rate can reach loss zero in one step. With many examples, there is usually no line that passes through all of them.

## More than one row: where 1/N comes from

Several examples, each with its own error. Still $w = 1$, $b = 0$:

| $(x, y)$ | $\hat{y}$ | $e$ | $e^2$ |
| --- | --- | --- | --- |
| $(2, 5)$ | 2 | 3 | 9 |
| $(3, 6)$ | 3 | 3 | 9 |
| $(2, 4)$ | 2 | 2 | 4 |

The first two rows have squared errors adding to 18. Half from the loss definition, half from averaging over two rows: $18 / (2 \times 2) = 4.5$. All three: squared errors add to 22, and $22 / (2 \times 3) = 3.667$.

For any number of rows:

$$
J = \frac{1}{2N}
  \sum_{i=1}^{N}
  \left( y_i - \hat{y}_i \right)^2
$$

$N$ is the number of rows. $y_i$ and $\hat{y}_i$ are the target and prediction of row $i$. $J$ is the average of the per-row losses $L_i = \frac{1}{2}e_i^2$.

Why divide by $N$: the cost and its slope stay about the same size whether you have 3 rows or 3,000 rows of the same kind. Without dividing, the slope grows with the number of rows, and a learning rate that suited a small data set is far too large for a big one.

### One step on all three rows

Keep $\eta = 0.1$. The slope of $J$ is the average of the per-row slopes. Each row contributes $e_i x_i$ for the weight slope: 6, 9, and 4.

$$
\begin{aligned}
\frac{\partial J}{\partial w}
  &= -\tfrac{1}{3}(6 + 9 + 4) \\
  &= -6.333
\end{aligned}
$$

$$
\begin{aligned}
\frac{\partial J}{\partial b}
  &= -\tfrac{1}{3}(3 + 3 + 2) \\
  &= -2.667
\end{aligned}
$$

$$
\begin{aligned}
w &= 1 - 0.1 \times (-6.333) \\
  &= 1.633 \\
b &= 0 - 0.1 \times (-2.667) \\
  &= 0.267
\end{aligned}
$$

New predictions: 3.533, 5.167, 3.533. New errors: 1.467, 0.833, 0.467. Cost falls from 3.667 to 0.511. This is epoch 1 of the 0.1 curve in the cost-against-epochs figure above.

One update that reads every row is **batch gradient descent**. The same step for any number of rows and features can be written as one matrix product: see the [matrix form post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/).

For a larger worked problem with three patients and two features each, see the [Machine Learning version](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/05-one-step-by-hand/) and the [same problem revisited in week 4](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/01-one-gradient-descent-step-on-three-patients/) of this subject.

## When to stop

Are the weights after one step the final model? No. One step only shows that the loss fell. Training repeats the step, each time from the new weights, until the predictions are as close to the targets as they will get.

For the single example: until $y - \hat{y} \approx 0$. For the three rows, the cost cannot reach zero, because no straight line passes through all three points (two of them have $x = 2$ and different targets). The best line is $\hat{y} = 1.5x + 1.5$, with a cost of 0.083. Training stops when the cost is close to that.

"Close" can take much longer than the cost-against-epochs figure suggests. At rate 0.1, the cost is 0.104 after 20 epochs. Getting within 0.001 of 0.083 takes about 450 more epochs. The reason is that the bowl is long and shallow in one direction, the [stretched contour rings](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/) from the matrix form post. Feature scaling makes the rings rounder, which helps; that is covered in a [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/).

In practice a stopping rule decides what "close" means: a small gradient, a small change in the loss from one epoch to the next, a limit on the number of epochs, or a rising loss on held-back validation data. Each of these is explained in that [same later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/#when-to-stop).

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $w$, $b$ | "w", "b": the weight, the bias |
| $y$, $\hat{y}$ | "y", "y hat": the target, the prediction |
| $e$ | "e": the error, target minus prediction |
| $\lvert e \rvert$ | "absolute value of e": its size without the sign |
| $L$ | "L": the loss of one example, half the squared error |
| $J$ | "J": the cost, the average loss over all rows |
| $N$ | "capital N": the number of rows |
| $\partial L / \partial w$ | "partial L by partial w": slope of the loss as only $w$ changes |
| $dL/dw$ | "d L by d w": the same slope when $w$ is the only variable |
| $\eta$ | "eta": the learning rate |

## What to remember

- Loss $\frac{1}{2}e^2$: squaring removes the sign and gives a slope everywhere. The half cancels the 2 in the derivative.
- Absolute error: corner at zero, no slope there, slope of size 1 everywhere else, so steps do not shrink near the bottom.
- Linear neuron, squared error: convex. Inputs that differ: one bowl, one lowest point. The minus sign in the update rule moves the weights towards it from either side.
- The learning rate scales every step. Too small crawls, large zigzags, too large diverges. The limit depends on how steep the bowl is.
- The learning rate is a hyperparameter. Try several, plot the loss against epochs, keep the one that falls fastest without rising.
- One step, $x = 2$, $y = 5$, $w = 1$, $b = 0$, $\eta = 0.1$: $w = 1.6$, $b = 0.3$, loss from 4.5 to 1.125.
- $N$ rows: $J = \frac{1}{2N}\sum e_i^2$. Its slope is the average of the per-row slopes.

## Test yourself

1. Three errors: 0.5, $-0.5$, 1. What are the plain sum, the sum of absolute values, and half the mean squared error? What does the plain sum get wrong?

2. Why must the loss be differentiable for gradient descent, and what does the bowl shape add?

3. One example: $x = 1$, $y = 4$, start $w = 1$, $b = 1$, $\eta = 0.1$. Work one step: prediction, error, loss, both slopes, new $w$ and $b$, new loss. Then use $e_{\text{new}} = e\,(1 - \eta\,(x^2 + 1))$: which rates lower the loss?

4. Three training runs on the same data. Loss at the start and after each epoch. A: 3.67, 3.62, 3.57, 3.53. B: 3.67, 113, 3584. C: 3.67, 0.51, 0.15, 0.11. The rates are 0.001, 0.1, and 1.0. Match each run to its rate, and say what to change for the two that are not right.

5. $\partial L / \partial w = -e\,x$. Which of the three local derivatives in the chain rule gives the minus sign? Why is $y$ treated as a constant there?

6. If $\eta$ is left out of the update rule entirely, which rate is that? Work one step on $x = 2$, $y = 5$, $w = 1$, $b = 0$.

7. From memory, draw the loss bowl against $w$. Start to the right of the bottom, draw the tangent there, give the sign of its slope, then show the step for a small rate and for one that is too large.

> **Answers.**
>
> 1. Plain sum: $0.5 + (-0.5) + 1 = 1$. Sum of absolute values: $0.5 + 0.5 + 1 = 2$. Squares: $0.25 + 0.25 + 1 = 1.5$; half the mean: $1.5 / 6 = 0.25$. The plain sum lets 0.5 and $-0.5$ cancel, so only the third error is left and two misses are ignored.
>
> 2. Steps follow the slope, so a slope is needed at every point the weights can reach. The bowl shape (convex, one lowest point) means there are no smaller dips; slope zero happens only at the bottom; and steps lead there from any start, if the rate is small enough.
>
> 3. $\hat{y} = 1 \times 1 + 1 = 2$. $e = 4 - 2 = 2$. $L = \frac{1}{2} \times 4 = 2$. Slopes: $\partial L / \partial w = -2 \times 1 = -2$, $\partial L / \partial b = -2$. New weights: $w = 1 - 0.1 \times (-2) = 1.2$, $b = 1 - 0.1 \times (-2) = 1.2$. New $\hat{y} = 1.2 + 1.2 = 2.4$, $e = 1.6$, $L = \frac{1}{2} \times 1.6^2 = 1.28$. Check: $2 \times (1 - 0.1 \times 2) = 1.6$, matches. Factor is $1 - 2\eta$, between $-1$ and 1 for $0 < \eta < 1$. Those rates lower the loss. At $\eta = 0.5$ the factor is zero and one step lands exactly on the target.
>
> 4. A is rate 0.001: falls very slowly, raise it. B is rate 1.0: loss rises sharply, lower it. C is rate 0.1: falls fast and levels off, keep it.
>
> 5. The middle derivative, $\partial e / \partial \hat{y} = -1$, since $e = y - \hat{y}$. $y$ is a number from the data, fixed for that example. A partial derivative holds everything else fixed, so $y$ differentiates to zero. (See the [chain rule post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/).)
>
> 6. Leaving $\eta$ out is the same as $\eta = 1$. The error factor is $1 - 5 = -4$: error goes from 3 to $-12$. $w = 1 + 3 \times 2 = 7$, $b = 0 + 3 = 3$. Prediction jumps from 2 to 17, far past 5. Loss goes from 4.5 to 72.
>
> 7. The tangent rises to the right, so its slope is positive. The update subtracts a positive number, moving $w$ left. Small rate: a short step, stays on the right arm, closer to the bottom. Too large: the step carries $w$ over the bottom, onto the left arm, higher than it started.

## Figures

```html figure=errors
<svg viewBox="0 0 300 232" role="img" aria-label="Two rows of bars for the three errors. Top, the errors themselves: minus 0.2 to the left of zero, 0.1 and 0.2 to the right. Their plain sum is 0.1, because the minus cancels part of the rest. Bottom, the squared errors, drawn at five times the scale: 0.04, 0.01 and 0.04, all to the right of zero. Their sum is 0.09, and half their mean is 0.015.">
  <style>.errors-bar { fill: var(--muted); fill-opacity: 0.35; } .errors-sq { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); }</style>
  <text class="fig-text" x="8" y="14">error, y − ŷ</text>
  <path class="fig-line" d="M160 22 L160 86"/>
  <text class="fig-note" x="8" y="40">row 1</text>
  <rect class="errors-bar" x="100" y="30" width="60" height="12"/>
  <text class="fig-note" x="96" y="40" text-anchor="end">−0.2</text>
  <text class="fig-note" x="8" y="60">row 2</text>
  <rect class="errors-bar" x="160" y="50" width="30" height="12"/>
  <text class="fig-note" x="194" y="60">0.1</text>
  <text class="fig-note" x="8" y="80">row 3</text>
  <rect class="errors-bar" x="160" y="70" width="60" height="12"/>
  <text class="fig-note" x="224" y="80">0.2</text>
  <text class="fig-note" x="8" y="106">sum: 0.1, the signs cancel</text>
  <text class="fig-text" x="8" y="136">squared, e² (bars 5 times longer)</text>
  <path class="fig-line" d="M160 144 L160 208"/>
  <text class="fig-note" x="8" y="162">row 1</text>
  <rect class="errors-sq" x="160" y="152" width="60" height="12"/>
  <text class="fig-note" x="224" y="162">0.04</text>
  <text class="fig-note" x="8" y="182">row 2</text>
  <rect class="errors-sq" x="160" y="172" width="15" height="12"/>
  <text class="fig-note" x="179" y="182">0.01</text>
  <text class="fig-note" x="8" y="202">row 3</text>
  <rect class="errors-sq" x="160" y="192" width="60" height="12"/>
  <text class="fig-note" x="224" y="202">0.04</text>
  <text class="fig-note" x="8" y="222">sum: 0.09; half the mean: 0.015</text>
</svg>
```

```html figure=corner
<svg viewBox="0 0 300 150" role="img" aria-label="Two curves side by side over the error e from minus 1.8 to 1.8. Left, the absolute error: a V with a sharp corner at zero, where its slope jumps from minus 1 to plus 1. Right, half the squared error: a smooth U whose slope is e, shrinking to 0 at the bottom.">
  <style>.corner-pt { fill: var(--accent); } .corner-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <g transform="translate(0 -26)">
    <path class="fig-line" d="M12 120 L136 120"/>
    <path class="fig-line" d="M23 66 L26 69 L29 72 L32 75 L35 78 L38 81 L41 84 L44 87 L47 90 L50 93 L53 96 L56 99 L59 102 L62 105 L65 108 L68 111 L71 114 L74 117 L77 120 L80 117 L83 114 L86 111 L89 108 L92 105 L95 102 L98 99 L101 96 L104 93 L107 90 L110 87 L113 84 L116 81 L119 78 L122 75 L125 72 L128 69 L131 66"/>
    <text class="fig-note" x="77" y="134" text-anchor="middle">0</text>
    <text class="fig-note" x="140" y="124">e</text>
    <path class="fig-line" d="M158 120 L282 120"/>
    <path class="fig-line fig-focus" d="M169 71.4 L172 76.7 L175 81.6 L178 86.2 L181 90.6 L184 94.7 L187 98.4 L190 101.8 L193 105 L196 107.8 L199 110.4 L202 112.7 L205 114.6 L208 116.2 L211 117.6 L214 118.7 L217 119.4 L220 119.8 L223 120 L226 119.8 L229 119.4 L232 118.7 L235 117.6 L238 116.2 L241 114.6 L244 112.7 L247 110.4 L250 107.8 L253 105 L256 101.8 L259 98.4 L262 94.7 L265 90.6 L268 86.2 L271 81.6 L274 76.7 L277 71.4"/>
    <text class="fig-note" x="223" y="134" text-anchor="middle">0</text>
    <text class="fig-note" x="286" y="124">e</text>
    <text class="fig-text" x="77" y="40" text-anchor="middle">absolute, |e|</text>
    <text class="fig-text" x="223" y="40" text-anchor="middle">half square, ½e²</text>
    <circle class="corner-ring" cx="77" cy="120" r="3.5"/>
    <circle class="corner-pt" cx="223" cy="120" r="3.5"/>
    <text class="fig-note" x="77" y="154" text-anchor="middle">slope jumps</text>
    <text class="fig-note" x="77" y="168" text-anchor="middle">from −1 to +1</text>
    <text class="fig-note" x="223" y="154" text-anchor="middle">slope shrinks</text>
    <text class="fig-note" x="223" y="168" text-anchor="middle">to 0 at bottom</text>
  </g>
</svg>
```

```html figure=bowl
<svg viewBox="0 0 300 292" role="img" aria-label="Top: the point x = 2, y = 5 and three lines through the origin with slopes w = 1, 2.5 and 3.5. The line w = 1, highlighted, passes 3 below the point; w = 2.5 passes through it; w = 3.5 passes 2 above it. Bottom: the loss L against w, a U-shaped bowl. The three lines are three points on it: w = 1 at L = 4.5, highlighted, w = 2.5 at the bottom, L = 0, and w = 3.5 at L = 2.">
  <style>.bowl-pt { fill: var(--fg); } .bowl-hi { fill: var(--accent); } .bowl-err { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M36 124 L228 124"/>
  <path class="fig-line" d="M36 124 L36 18"/>
  <path class="fig-line fig-focus" d="M36 124 L228 94"/>
  <path class="fig-line" d="M36 124 L228 49"/>
  <path class="fig-line" d="M36 124 L218.9 24"/>
  <path class="bowl-err" d="M164 74 L164 104"/>
  <path class="bowl-err" d="M161 104 L167 104"/>
  <path class="fig-line" d="M164 74 L164 54"/>
  <path class="fig-line" d="M161 54 L167 54"/>
  <circle class="bowl-pt" cx="164" cy="74" r="3.5"/>
  <text class="fig-text" x="169" y="97">3</text>
  <text class="fig-note" x="169" y="63">−2</text>
  <text class="fig-text" x="232" y="98">w = 1</text>
  <text class="fig-note" x="232" y="53">w = 2.5</text>
  <text class="fig-note" x="222.9" y="28">w = 3.5</text>
  <text class="fig-note" x="164" y="138" text-anchor="middle">2</text>
  <text class="fig-note" x="30" y="78" text-anchor="end">5</text>
  <path class="fig-line" d="M164 124 L164 128"/>
  <path class="fig-line" d="M32 74 L36 74"/>
  <text class="fig-note" x="236" y="128">x</text>
  <text class="fig-note" x="42" y="24">y</text>
  <text class="fig-note" x="8" y="170">loss L</text>
  <path class="fig-line" d="M36 270 L276 270"/>
  <path class="fig-line" d="M36 270 L36 176"/>
  <path class="fig-line" d="M54.2 180.1 L57.6 185.9 L61 191.6 L64.3 197 L67.7 202.3 L71 207.3 L74.4 212.2 L77.8 216.9 L81.1 221.3 L84.5 225.6 L87.8 229.7 L91.2 233.6 L94.6 237.2 L97.9 240.7 L101.3 244 L104.6 247.1 L108 250 L111.4 252.7 L114.7 255.2 L118.1 257.5 L121.4 259.6 L124.8 261.6 L128.2 263.3 L131.5 264.8 L134.9 266.1 L138.2 267.3 L141.6 268.2 L145 268.9 L148.3 269.5 L151.7 269.8 L155 270 L158.4 269.9 L161.8 269.7 L165.1 269.3 L168.5 268.6 L171.8 267.8 L175.2 266.8 L178.6 265.6 L181.9 264.2 L185.3 262.6 L188.6 260.8 L192 258.8 L195.4 256.6 L198.7 254.2 L202.1 251.6 L205.4 248.8 L208.8 245.8 L212.2 242.6 L215.5 239.2 L218.9 235.7 L222.2 231.9 L225.6 228 L229 223.8 L232.3 219.4 L235.7 214.9 L239 210.1 L242.4 205.2 L245.8 200.1 L249.1 194.7 L252.5 189.2 L255.8 183.5"/>
  <circle class="bowl-hi" cx="84" cy="225" r="3.5"/>
  <path class="fig-line" d="M84 270 L84 274"/>
  <circle class="bowl-pt" cx="156" cy="270" r="3.5"/>
  <path class="fig-line" d="M156 270 L156 274"/>
  <circle class="bowl-pt" cx="204" cy="250" r="3.5"/>
  <path class="fig-line" d="M204 270 L204 274"/>
  <text class="fig-text" x="92" y="228">L = 4.5</text>
  <text class="fig-note" x="156" y="262" text-anchor="middle">L = 0</text>
  <text class="fig-note" x="196" y="248" text-anchor="end">L = 2</text>
  <text class="fig-note" x="84" y="284" text-anchor="middle">1</text>
  <text class="fig-note" x="156" y="284" text-anchor="middle">2.5</text>
  <text class="fig-note" x="204" y="284" text-anchor="middle">3.5</text>
  <text class="fig-note" x="282" y="274">w</text>
</svg>
```

```html figure=minus
<svg viewBox="0 0 300 176" role="img" aria-label="The loss L against w for the point x = 2, y = 5, with the bias held at 0: a bowl with its bottom at w = 2.5. At w = 1 the tangent slopes down, slope minus 6, and the step takes w up to 1.6. At w = 4 the tangent slopes up, slope plus 6, and the step takes w down to 3.4. Both steps move towards the bottom.">
  <defs><marker id="minus-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="minus-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <style>.minus-head { fill: var(--accent); } .minus-dot { fill: var(--fg); } .minus-low { fill: var(--bg); stroke: var(--muted); }</style>
  <g transform="translate(0 -58)">
    <path class="fig-line" d="M36 170 L276 170"/>
    <path class="fig-line" d="M36 170 L36 78"/>
    <path class="fig-line" d="M54.2 80.1 L57.6 86 L61 91.6 L64.3 97 L67.7 102.3 L71 107.3 L74.4 112.2 L77.8 116.9 L81.1 121.3 L84.5 125.6 L87.8 129.7 L91.2 133.6 L94.6 137.2 L97.9 140.7 L101.3 144 L104.6 147.1 L108 150 L111.4 152.7 L114.7 155.2 L118.1 157.5 L121.4 159.6 L124.8 161.6 L128.2 163.3 L131.5 164.8 L134.9 166.1 L138.2 167.3 L141.6 168.2 L145 168.9 L148.3 169.5 L151.7 169.8 L155 170 L158.4 169.9 L161.8 169.7 L165.1 169.3 L168.5 168.6 L171.8 167.8 L175.2 166.8 L178.6 165.6 L181.9 164.2 L185.3 162.6 L188.6 160.8 L192 158.8 L195.4 156.6 L198.7 154.2 L202.1 151.6 L205.4 148.8 L208.8 145.8 L212.2 142.6 L215.5 139.2 L218.9 135.7 L222.2 131.9 L225.6 128 L229 123.8 L232.3 119.4 L235.7 114.9 L239 110.1 L242.4 105.2 L245.8 100.1 L249.1 94.7 L252.5 89.2 L255.8 83.5"/>
    <path class="fig-line" d="M67.2 104 L100.8 146"/>
    <circle class="minus-dot" cx="84" cy="125" r="3.5"/>
    <path class="fig-line" d="M211.2 146 L244.8 104"/>
    <circle class="minus-dot" cx="228" cy="125" r="3.5"/>
    <path class="fig-line fig-focus" d="M84 160 L112.8 160" marker-end="url(#minus-arrow)"/>
    <path class="fig-line fig-focus" d="M228 160 L199.2 160" marker-end="url(#minus-arrow)"/>
    <circle class="minus-low" cx="156" cy="170" r="3.5"/>
    <text class="fig-note" x="156" y="150" text-anchor="middle">L = 0</text>
    <text class="fig-note" x="40" y="152">slope −6</text>
    <text class="fig-note" x="220" y="152">slope +6</text>
    <text class="fig-text" x="98" y="186" text-anchor="middle">w goes up</text>
    <text class="fig-text" x="214" y="186" text-anchor="middle">w goes down</text>
    <text class="fig-note" x="282" y="174">w</text>
    <text class="fig-note" x="8" y="72">loss L</text>
    <text class="fig-note" x="8" y="210">left:</text>
    <text class="fig-text" x="56" y="210">1 − 0.1 × (−6) = 1.6</text>
    <text class="fig-note" x="8" y="228">right:</text>
    <text class="fig-text" x="56" y="228">4 − 0.1 × (+6) = 3.4</text>
  </g>
</svg>
```

```html figure=rates
<svg viewBox="0 0 300 446" role="img" aria-label="Four panels of the same bowl, one per learning rate, the loss L against w for one point with the bias held at 0, each starting at w = 1. Rate 0.02 crawls: five small steps reach only w = 1.51, L = 1.96. Rate 0.1 arrives: five steps reach w = 2.38, L = 0.03, near the bottom at 2.5. Rate 0.45 zigzags: each step jumps across the bottom and lands a little lower, L = 0.48 after five. Rate 0.55 diverges: the first step jumps to w = 4.3, where L = 6.48, higher than the start, and the second jumps back to w = 0.34, where L = 9.33, higher again.">
  <defs><marker id="rates-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="rates-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <style>.rates-head { fill: var(--accent); } .rates-end { fill: var(--accent); } .rates-start { fill: var(--bg); stroke: var(--fg); }</style>
  <text class="fig-text" x="8" y="14">0.02: crawls</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">5 steps: L = 1.96</text>
  <path class="fig-line" d="M36 86 L276 86"/>
  <path class="fig-line" d="M36 86 L36 20"/>
  <path class="fig-line" d="M84 86 L84 90"/>
  <path class="fig-line" d="M156 86 L156 90"/>
  <path class="fig-line" d="M54.2 29.4 L57.6 33 L61 36.6 L64.3 40 L67.7 43.3 L71 46.5 L74.4 49.6 L77.8 52.5 L81.1 55.3 L84.5 58 L87.8 60.6 L91.2 63 L94.6 65.4 L97.9 67.6 L101.3 69.6 L104.6 71.6 L108 73.4 L111.4 75.1 L114.7 76.7 L118.1 78.1 L121.4 79.5 L124.8 80.7 L128.2 81.8 L131.5 82.7 L134.9 83.6 L138.2 84.3 L141.6 84.9 L145 85.3 L148.3 85.7 L151.7 85.9 L155 86 L158.4 86 L161.8 85.8 L165.1 85.5 L168.5 85.1 L171.8 84.6 L175.2 84 L178.6 83.2 L181.9 82.3 L185.3 81.3 L188.6 80.2 L192 78.9 L195.4 77.5 L198.7 76 L202.1 74.4 L205.4 72.6 L208.8 70.8 L212.2 68.8 L215.5 66.6 L218.9 64.4 L222.2 62 L225.6 59.5 L229 56.9 L232.3 54.1 L235.7 51.3 L239 48.3 L242.4 45.2 L245.8 41.9 L249.1 38.6 L252.5 35.1 L255.8 31.5"/>
  <path class="fig-line fig-focus" d="M84 57.7 L89.8 62 L95.1 65.7 L99.9 68.8 L104.4 71.5 L108.5 73.7"/>
  <path class="fig-line" d="M87.3 59.5 L92.3 64.5"/>
  <path class="fig-line" d="M87.3 64.5 L92.3 59.5"/>
  <path class="fig-line" d="M92.6 63.2 L97.6 68.2"/>
  <path class="fig-line" d="M92.6 68.2 L97.6 63.2"/>
  <path class="fig-line" d="M97.4 66.3 L102.4 71.3"/>
  <path class="fig-line" d="M97.4 71.3 L102.4 66.3"/>
  <path class="fig-line" d="M101.9 69 L106.9 74"/>
  <path class="fig-line" d="M101.9 74 L106.9 69"/>
  <circle class="rates-end" cx="108.5" cy="73.7" r="3.5"/>
  <circle class="rates-start" cx="84" cy="57.7" r="3.5"/>
  <text class="fig-text" x="8" y="122">0.1: arrives</text>
  <text class="fig-note" x="292" y="122" text-anchor="end">5 steps: L = 0.03</text>
  <path class="fig-line" d="M36 194 L276 194"/>
  <path class="fig-line" d="M36 194 L36 128"/>
  <path class="fig-line" d="M84 194 L84 198"/>
  <path class="fig-line" d="M156 194 L156 198"/>
  <path class="fig-line" d="M54.2 137.4 L57.6 141 L61 144.6 L64.3 148 L67.7 151.3 L71 154.5 L74.4 157.6 L77.8 160.5 L81.1 163.3 L84.5 166 L87.8 168.6 L91.2 171 L94.6 173.4 L97.9 175.6 L101.3 177.6 L104.6 179.6 L108 181.4 L111.4 183.1 L114.7 184.7 L118.1 186.1 L121.4 187.5 L124.8 188.7 L128.2 189.8 L131.5 190.7 L134.9 191.6 L138.2 192.3 L141.6 192.9 L145 193.3 L148.3 193.7 L151.7 193.9 L155 194 L158.4 194 L161.8 193.8 L165.1 193.5 L168.5 193.1 L171.8 192.6 L175.2 192 L178.6 191.2 L181.9 190.3 L185.3 189.3 L188.6 188.2 L192 186.9 L195.4 185.5 L198.7 184 L202.1 182.4 L205.4 180.6 L208.8 178.8 L212.2 176.8 L215.5 174.6 L218.9 172.4 L222.2 170 L225.6 167.5 L229 164.9 L232.3 162.1 L235.7 159.3 L239 156.3 L242.4 153.2 L245.8 149.9 L249.1 146.6 L252.5 143.1 L255.8 139.5"/>
  <path class="fig-line fig-focus" d="M84 165.7 L112.8 183.8 L130.1 190.3 L140.4 192.7 L146.7 193.5 L150.4 193.8"/>
  <path class="fig-line" d="M110.3 181.3 L115.3 186.3"/>
  <path class="fig-line" d="M110.3 186.3 L115.3 181.3"/>
  <path class="fig-line" d="M127.6 187.8 L132.6 192.8"/>
  <path class="fig-line" d="M127.6 192.8 L132.6 187.8"/>
  <path class="fig-line" d="M137.9 190.2 L142.9 195.2"/>
  <path class="fig-line" d="M137.9 195.2 L142.9 190.2"/>
  <path class="fig-line" d="M144.2 191 L149.2 196"/>
  <path class="fig-line" d="M144.2 196 L149.2 191"/>
  <circle class="rates-end" cx="150.4" cy="193.8" r="3.5"/>
  <circle class="rates-start" cx="84" cy="165.7" r="3.5"/>
  <text class="fig-text" x="8" y="230">0.45: zigzags</text>
  <text class="fig-note" x="292" y="230" text-anchor="end">5 steps: L = 0.48</text>
  <path class="fig-line" d="M36 302 L276 302"/>
  <path class="fig-line" d="M36 302 L36 236"/>
  <path class="fig-line" d="M84 302 L84 306"/>
  <path class="fig-line" d="M156 302 L156 306"/>
  <path class="fig-line" d="M54.2 245.4 L57.6 249 L61 252.6 L64.3 256 L67.7 259.3 L71 262.5 L74.4 265.6 L77.8 268.5 L81.1 271.3 L84.5 274 L87.8 276.6 L91.2 279 L94.6 281.4 L97.9 283.6 L101.3 285.6 L104.6 287.6 L108 289.4 L111.4 291.1 L114.7 292.7 L118.1 294.1 L121.4 295.5 L124.8 296.7 L128.2 297.8 L131.5 298.7 L134.9 299.6 L138.2 300.3 L141.6 300.9 L145 301.3 L148.3 301.7 L151.7 301.9 L155 302 L158.4 302 L161.8 301.8 L165.1 301.5 L168.5 301.1 L171.8 300.6 L175.2 300 L178.6 299.2 L181.9 298.3 L185.3 297.3 L188.6 296.2 L192 294.9 L195.4 293.5 L198.7 292 L202.1 290.4 L205.4 288.6 L208.8 286.8 L212.2 284.8 L215.5 282.6 L218.9 280.4 L222.2 278 L225.6 275.5 L229 272.9 L232.3 270.1 L235.7 267.3 L239 264.3 L242.4 261.2 L245.8 257.9 L249.1 254.6 L252.5 251.1 L255.8 247.5"/>
  <path class="fig-line fig-focus" d="M84 273.6 L213.6 283.9 L109.9 290.4 L192.9 294.6 L126.5 297.2 L179.6 299"/>
  <path class="fig-line" d="M211.1 281.4 L216.1 286.4"/>
  <path class="fig-line" d="M211.1 286.4 L216.1 281.4"/>
  <path class="fig-line" d="M107.4 287.9 L112.4 292.9"/>
  <path class="fig-line" d="M107.4 292.9 L112.4 287.9"/>
  <path class="fig-line" d="M190.4 292.1 L195.4 297.1"/>
  <path class="fig-line" d="M190.4 297.1 L195.4 292.1"/>
  <path class="fig-line" d="M124 294.7 L129 299.7"/>
  <path class="fig-line" d="M124 299.7 L129 294.7"/>
  <circle class="rates-end" cx="179.6" cy="299" r="3.5"/>
  <circle class="rates-start" cx="84" cy="273.6" r="3.5"/>
  <text class="fig-text" x="8" y="338">0.55: diverges</text>
  <text class="fig-note" x="292" y="338" text-anchor="end">2 steps: L = 9.33</text>
  <path class="fig-line" d="M36 410 L276 410"/>
  <path class="fig-line" d="M36 410 L36 344"/>
  <path class="fig-line" d="M84 410 L84 414"/>
  <path class="fig-line" d="M156 410 L156 414"/>
  <path class="fig-line" d="M54.2 353.4 L57.6 357 L61 360.6 L64.3 364 L67.7 367.3 L71 370.5 L74.4 373.6 L77.8 376.5 L81.1 379.3 L84.5 382 L87.8 384.6 L91.2 387 L94.6 389.4 L97.9 391.6 L101.3 393.6 L104.6 395.6 L108 397.4 L111.4 399.1 L114.7 400.7 L118.1 402.1 L121.4 403.5 L124.8 404.7 L128.2 405.8 L131.5 406.7 L134.9 407.6 L138.2 408.3 L141.6 408.9 L145 409.3 L148.3 409.7 L151.7 409.9 L155 410 L158.4 410 L161.8 409.8 L165.1 409.5 L168.5 409.1 L171.8 408.6 L175.2 408 L178.6 407.2 L181.9 406.3 L185.3 405.3 L188.6 404.2 L192 402.9 L195.4 401.5 L198.7 400 L202.1 398.4 L205.4 396.6 L208.8 394.8 L212.2 392.8 L215.5 390.6 L218.9 388.4 L222.2 386 L225.6 383.5 L229 380.9 L232.3 378.1 L235.7 375.3 L239 372.3 L242.4 369.2 L245.8 365.9 L249.1 362.6 L252.5 359.1 L255.8 355.5"/>
  <path class="fig-line fig-focus" d="M84 381.6 L242.4 369.2"/>
  <path class="fig-line" d="M239.9 366.7 L244.9 371.7"/>
  <path class="fig-line" d="M239.9 371.7 L244.9 366.7"/>
  <path class="fig-line fig-focus" d="M242.4 369.2 L52.3 351.2" marker-end="url(#rates-arrow)"/>
  <circle class="rates-start" cx="84" cy="381.6" r="3.5"/>
  <text class="fig-note" x="84" y="422" text-anchor="middle">1</text>
  <text class="fig-note" x="156" y="422" text-anchor="middle">2.5</text>
  <text class="fig-note" x="282" y="412">w</text>
  <text class="fig-note" x="8" y="436">loss L on each vertical axis</text>
</svg>
```

```html figure=curves
<svg viewBox="0 0 300 222" role="img" aria-label="The cost J of the three rows against epochs 0 to 20, for four learning rates, all starting at J = 3.67. Rate 1.0 shoots off the top: J is 113 after one epoch. Rate 0.1, highlighted, falls to 0.51 after one epoch and is near 0.1 from the third, then creeps slowly towards 0.083. Rate 0.01 falls steadily to 0.34 at epoch 20. Rate 0.001 has only reached 2.83 at epoch 20.">
  <defs><marker id="curves-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="curves-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <style>.curves-head { fill: var(--muted); }</style>
  <path class="fig-line" d="M36 180 L244 180"/>
  <path class="fig-line" d="M36 180 L36 36"/>
  <path class="fig-line" d="M32 180 L36 180"/>
  <text class="fig-note" x="29" y="184" text-anchor="end">0</text>
  <path class="fig-line" d="M32 110 L36 110"/>
  <text class="fig-note" x="29" y="114" text-anchor="end">2</text>
  <path class="fig-line" d="M32 40 L36 40"/>
  <text class="fig-note" x="29" y="44" text-anchor="end">4</text>
  <path class="fig-line" d="M40 180 L40 184"/>
  <text class="fig-note" x="40" y="196" text-anchor="middle">0</text>
  <path class="fig-line" d="M140 180 L140 184"/>
  <text class="fig-note" x="140" y="196" text-anchor="middle">10</text>
  <path class="fig-line" d="M240 180 L240 184"/>
  <text class="fig-note" x="240" y="196" text-anchor="middle">20</text>
  <text class="fig-note" x="140" y="212" text-anchor="middle">epochs</text>
  <text class="fig-note" x="8" y="16">cost J</text>
  <path class="fig-line" d="M40 51.7 L50 53.3 L60 54.9 L70 56.5 L80 58.1 L90 59.7 L100 61.2 L110 62.8 L120 64.3 L130 65.7 L140 67.2 L150 68.6 L160 70.1 L170 71.5 L180 72.8 L190 74.2 L200 75.6 L210 76.9 L220 78.2 L230 79.5 L240 80.8"/>
  <path class="fig-line" d="M40 51.7 L50 67.6 L60 81.6 L70 93.7 L80 104.3 L90 113.5 L100 121.6 L110 128.6 L120 134.7 L130 140 L140 144.7 L150 148.7 L160 152.3 L170 155.3 L180 158 L190 160.4 L200 162.4 L210 164.2 L220 165.7 L230 167.1 L240 168.3"/>
  <path class="fig-line fig-focus" d="M40 51.7 L50 162.1 L60 174.7 L70 176.1 L80 176.2 L90 176.3 L100 176.3 L110 176.3 L120 176.3 L130 176.3 L140 176.3 L150 176.3 L160 176.3 L170 176.3 L180 176.3 L190 176.3 L200 176.3 L210 176.3 L220 176.3 L230 176.3 L240 176.4"/>
  <path class="fig-line" d="M40 51.7 L43 30" marker-end="url(#curves-arrow)"/>
  <text class="fig-note" x="48" y="32">1.0: 113 after one epoch</text>
  <text class="fig-text" x="246" y="180">0.1</text>
  <text class="fig-note" x="246" y="166.3">0.01</text>
  <text class="fig-note" x="246" y="84.8">0.001</text>
</svg>
```

```html figure=step
<svg viewBox="0 0 300 277" role="img" aria-label="Five boxes from top to bottom, joined by arrows. 1, predict: y-hat = 1 times 2 plus 0 = 2, and the error e = 5 minus 2 = 3. 2, loss: L = half of 3 squared = 4.5. 3, slopes: dL/dw = minus 3 times 2 = minus 6, and dL/db = minus 3. 4, update: w = 1 minus 0.1 times minus 6 = 1.6, and b = 0 minus 0.1 times minus 3 = 0.3. 5, check, highlighted: y-hat = 1.6 times 2 plus 0.3 = 3.5, and L = half of 1.5 squared = 1.125.">
  <defs><marker id="step-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <style>.step-last { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); }</style>
  <rect class="fig-box" id="step-b1" x="8.5" y="8.5" width="283" height="44" rx="4"/>
  <text class="fig-note" x="18" y="28">1 predict</text>
  <text class="fig-note" x="104" y="28">ŷ = 1 × 2 + 0 = 2</text>
  <text class="fig-note" x="104" y="44">e = 5 − 2 = 3</text>
  <path class="fig-line" d="M150 52.5 V66.5" marker-end="url(#step-arrow)" data-to="step-b2"/>
  <rect class="fig-box" id="step-b2" x="8.5" y="66.5" width="283" height="28" rx="4"/>
  <text class="fig-note" x="18" y="86">2 loss</text>
  <text class="fig-note" x="104" y="86">L = ½ × 3² = 4.5</text>
  <path class="fig-line" d="M150 94.5 V108.5" marker-end="url(#step-arrow)" data-to="step-b3"/>
  <rect class="fig-box" id="step-b3" x="8.5" y="108.5" width="283" height="44" rx="4"/>
  <text class="fig-note" x="18" y="128">3 slopes</text>
  <text class="fig-note" x="104" y="128">dL/dw = −3 × 2 = −6</text>
  <text class="fig-note" x="104" y="144">dL/db = −3</text>
  <path class="fig-line" d="M150 152.5 V166.5" marker-end="url(#step-arrow)" data-to="step-b4"/>
  <rect class="fig-box" id="step-b4" x="8.5" y="166.5" width="283" height="44" rx="4"/>
  <text class="fig-note" x="18" y="186">4 update</text>
  <text class="fig-text" x="104" y="186">w = 1 − 0.1 × (−6) = 1.6</text>
  <text class="fig-text" x="104" y="202">b = 0 − 0.1 × (−3) = 0.3</text>
  <path class="fig-line" d="M150 210.5 V224.5" marker-end="url(#step-arrow)" data-to="step-b5"/>
  <rect class="step-last" id="step-b5" x="8.5" y="224.5" width="283" height="44" rx="4"/>
  <text class="fig-text" x="18" y="244">5 check</text>
  <text class="fig-text" x="104" y="244">ŷ = 1.6 × 2 + 0.3 = 3.5</text>
  <text class="fig-text" x="104" y="260">L = ½ × 1.5² = 1.125</text>
</svg>
```

```html figure=line
<svg viewBox="0 0 300 184" role="img" aria-label="The point x = 2, y = 5 with two lines. Before the step, the dashed line y-hat = x passes 3 below the point. After the step, the highlighted line y-hat = 1.6x + 0.3 passes 1.5 below it. The line has tilted up and lifted, halving the error.">
  <style>.line-pt { fill: var(--fg); } .line-before { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .line-err { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M36 160 L232 160"/>
  <path class="fig-line" d="M36 160 L36 30"/>
  <path class="line-before" d="M36 160 L228 100"/>
  <path class="fig-line fig-focus" d="M36 154 L228 58"/>
  <path class="fig-line" d="M158 60 L158 120"/>
  <path class="fig-line" d="M155 60 L161 60"/>
  <path class="fig-line" d="M155 120 L161 120"/>
  <path class="line-err" d="M170 60 L170 90"/>
  <path class="line-err" d="M167 60 L173 60"/>
  <path class="line-err" d="M167 90 L173 90"/>
  <circle class="line-pt" cx="164" cy="60" r="3.5"/>
  <text class="fig-note" x="152" y="88" text-anchor="end">3</text>
  <text class="fig-text" x="176" y="72">1.5</text>
  <text class="fig-text" x="40" y="40">after: ŷ = 1.6x + 0.3</text>
  <text class="fig-note" x="228" y="140" text-anchor="end">before: ŷ = x</text>
  <text class="fig-note" x="176" y="54">(2, 5)</text>
  <text class="fig-note" x="164" y="174" text-anchor="middle">2</text>
  <path class="fig-line" d="M164 160 L164 164"/>
  <text class="fig-note" x="30" y="64" text-anchor="end">5</text>
  <path class="fig-line" d="M32 60 L36 60"/>
  <text class="fig-note" x="236" y="164">x</text>
</svg>
```
