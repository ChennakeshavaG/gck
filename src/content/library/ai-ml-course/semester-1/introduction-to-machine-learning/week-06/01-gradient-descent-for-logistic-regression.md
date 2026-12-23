---
title: "Gradient descent for logistic regression"
date: 2026-12-05
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "The update rule for logistic regression, where it comes from, and a full step worked by hand."
---

The model is ready: $h = g(\theta^T x)$, where $g$ is the [sigmoid](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/) that turns a number into a probability. The cost is chosen: [cross-entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/) $J(\theta)$, the mean over all rows. What is still open is which way to move each parameter $\theta_j$, and how far, to lower $J$. All of it can be done with a calculator.

## Letters

There are $m$ rows and $n$ features. Every row has $x_0 = 1$ added, so that the constant $\theta_0$ also has something to multiply, and the parameter vector $\theta$ is listed with $\theta_0$ first. (The linear regression posts in weeks 3 and 4 used $n$ for the number of rows; here $n$ is the number of features.)

$x_j^{(i)}$ is feature $j$ of row $i$. The superscript $(i)$ is a row number, not a power. The model's output for row $i$ is $h^{(i)} = g(\theta^T x^{(i)})$, and the error of that row is $h^{(i)} - y^{(i)}$: the prediction minus the label. The sign matters: a positive error means the model predicted too high.

## The update rule

[Gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) moves each parameter in the direction that lowers the cost, by a step whose size is the learning rate $\alpha$ times the slope of $J$ along that parameter. For logistic regression the rule is:

$$
\theta_j \leftarrow \theta_j
  - \frac{\alpha}{m}
  \sum_{i=1}^{m}
  (h^{(i)} - y^{(i)})\, x_j^{(i)}
$$

The part after $\alpha$ is the slope of $J$ with respect to $\theta_j$: a mean, over all $m$ rows, of the error times the feature. For $\theta_0$ the feature is always 1, so the slope is simply the mean error, which is the mean of $h$ minus the share of rows with $y = 1$.

All parameters are [updated from the same old values](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/): the errors are computed once, before any parameter changes. Every row is used in every step, which makes this [batch gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/).

### Side by side with linear regression

| | Linear | Logistic |
| --- | --- | --- |
| $h$ | $\theta^T x$ | $g(\theta^T x)$ |
| cost | squared error | cross entropy |
| slope | mean of $(h-y)x_j$ | the same |
| closed form | yes | no |

The rule looks the same on paper. The difference is hidden inside $h$. For linear regression the cost has a half in front:

$$
\frac{1}{2m}\sum(h - y)^2
$$

and there is a [closed-form solution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/): $\theta = (X^T X)^{-1} X^T y$, valid when $X^T X$ can be inverted. Setting the slope to zero gives linear equations in $\theta$, which can be solved directly. For logistic regression, setting the slope to zero gives an equation where $\theta$ sits inside the sigmoid, so it is not linear and there is no general formula. The parameters must be found by repeated steps.

The cross-entropy cost is convex, meaning there are no false valleys. With a small enough learning rate, each step lowers $J$, and the steps go on until the slope is close to zero. (Some data has no lowest point to reach: see the caution further down.)

### As a matrix product

Let $X$ be the matrix with one row per example and a first column of ones. The product $X\theta$ gives $\theta^T x$ for all rows at once, and all slopes at once are:

$$
\frac{1}{m} X^T (h - y)
$$

so the update in one line is:

$$
\theta \leftarrow \theta
  - \frac{\alpha}{m}
  X^T (h - y)
$$

Here $h$ and $y$ are columns of $m$ numbers, with $h = g(X\theta)$ where $g$ is applied to each entry. $X$ is $m \times (n+1)$, and $X^T(h - y)$ has $n + 1$ numbers, one per parameter.

## Where the rule comes from

For a single row, with the natural log, the cost is:

$$
J = -[\,y \ln h
  + (1 - y)\ln(1 - h)\,]
$$

where $h = g(z)$ and $z = \theta^T x$. A change to $\theta_j$ changes $z$, which changes $h$, which changes $J$. The [chain rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/04-the-chain-rule/) says: multiply the three slopes along that chain.

```figure
chain
The chain from weight j to cost J, with the three slopes. The two h(1 - h) in dashed frames cancel. In the figure, weight j is theta j.
```

**Slope 1: cost with respect to h.** The derivative of $\ln h$ is $1/h$. The derivative of $\ln(1 - h)$ is $-1/(1 - h)$. Putting them together:

$$
\begin{aligned}
\frac{dJ}{dh}
  &= -\frac{y}{h}
     + \frac{1 - y}{1 - h}
\end{aligned}
$$

To combine into one fraction, use a common denominator of $h(1 - h)$. The numerator becomes $-y(1 - h) + (1 - y)h$, which expands to $-y + yh + h - yh = h - y$. So:

$$
\frac{dJ}{dh}
  = \frac{h - y}{h(1 - h)}
$$

**Slope 2: the sigmoid.** Using the [quotient rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) on $g(z) = 1/(1 + e^{-z})$: the top is 1, with derivative 0, and the bottom is $1 + e^{-z}$, with derivative $-e^{-z}$. So:

$$
\begin{aligned}
g'(z)
  &= \frac{e^{-z}}{(1 + e^{-z})^2}
\end{aligned}
$$

To simplify, add and subtract 1 in the numerator, then split into two fractions:

$$
\begin{aligned}
&\frac{1 + e^{-z}}{(1 + e^{-z})^2}
  - \frac{1}{(1 + e^{-z})^2} \\
&= g(z) - g(z)^2 \\
&= g(z)\,(1 - g(z))
\end{aligned}
$$

Since $h = g(z)$, this means $dh/dz = h(1 - h)$. The [slope of the sigmoid](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) is largest at $z = 0$, where it is 0.25, and falls off on both sides: 0.105 at $z = 2$, 0.018 at $z = 4$. (The same result appears in the [backpropagation post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/04-backpropagation-through-a-sigmoid-layer/).)

Note that $g(1 - g)$ is the slope of the sigmoid, one link in the chain. It is not the slope of the cost.

**Slope 3: z with respect to the weight.** Since $z = \theta^T x$, only the term $\theta_j x_j$ contains $\theta_j$, so $\partial z / \partial \theta_j = x_j$.

**The product.** Multiplying the three slopes:

$$
\begin{aligned}
&\frac{h - y}{h(1 - h)}
  \cdot h(1 - h)
  \cdot x_j \\
&= (h - y)\,x_j
\end{aligned}
$$

The two factors of $h(1 - h)$ cancel. This is allowed because $0 < h < 1$ for any finite $z$, so $h(1 - h)$ is never zero.

The cost $J$ over all $m$ rows is a mean, so its slope is the mean of the individual row slopes. That gives the update rule shown earlier.

The cancellation has a practical benefit. When a row is surely wrong (say $h$ near 0 when $y = 1$), the error $h - y$ is close to $-1$, giving a full push toward the correct answer. With squared error the factor $h(1 - h)$ would survive in the gradient, and near $h = 0$ that factor is close to zero, so the [push would be tiny](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/).

The derivation is worth following once. For working problems by hand, only the final rule is needed. (The [same gradient for a single neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/) and a proof that the cost is convex appear in the deep neural networks notes.)

## One step by hand

A data set of job offers has two features: $x_1$ is CGPA and $x_2$ is IQ score divided by 15 (so 100 becomes 6.7). The label $y = 1$ means the candidate was offered the job. There are $m = 6$ rows.

| Row | $x_1$, $x_2$ | $y$ |
| --- | --- | --- |
| 1 | 5.5, 6.7 | 1 |
| 2 | 5, 7 | 0 |
| 3 | 8, 6 | 1 |
| 4 | 9, 7 | 1 |
| 5 | 6, 8 | 0 |
| 6 | 7.5, 7.3 | 0 |

Start with $\alpha = 0.3$, $\theta = (0.5, 0.5, 0.5)$, and no penalty.

The work always goes in four moves, in this order:

1. Compute $z$ and $h$ for every row.
2. Compute the error $h - y$ for every row.
3. For each $j$: multiply the error by $x_j$, summed over the rows.
4. Divide by $m$, multiply by $\alpha$, subtract from the old value.

Then compute the cost with the new parameters to see whether the step helped. (Compare the similar [step by hand for linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/05-one-step-by-hand/).)

**Move 1.** For row 1:

$$
\begin{aligned}
z &= 0.5 + 0.5 \times 5.5 \\
  &\quad + 0.5 \times 6.7 \\
  &= 6.6
\end{aligned}
$$

$$
h = 1/(1 + e^{-6.6}) = 0.9986
$$

The full table:

| Row | $z$ | $h$ |
| --- | --- | --- |
| 1 | 6.6 | 0.9986 |
| 2 | 6.5 | 0.9985 |
| 3 | 7.5 | 0.9994 |
| 4 | 8.5 | 0.9998 |
| 5 | 7.5 | 0.9994 |
| 6 | 7.9 | 0.9996 |

Every $h$ is near 1. Before looking at the figure, ask yourself: which rows will push the weights, and in which direction?

Rows 2, 5 and 6 have label 0 but $h$ near 1, so their errors are close to $+1$. Those errors dominate the sums. Since the slopes are positive, all three weights will go down. Rows 1, 3 and 4 have label 1 and $h$ near 1, so their errors are nearly zero and barely matter.

**Moves 2 through 4.** The figure below shows the errors, the products with $x_1$ and $x_2$, and the sums that become the new weights. The tinted rows are the ones with label 0, which dominate. Products use unrounded errors, so the last digit can differ from a product of the printed values.

```figure
sums
Errors, products and column sums for one gradient descent step on the job-offer data.
```

The column sums are 2.9955, 18.4727 and 22.2685. Dividing by 6 gives mean slopes of 0.4992, 3.0788 and 3.7114. Multiplied by $\alpha = 0.3$: 0.1498, 0.9236 and 1.1134. Subtracted from the old weights:

$$
\begin{aligned}
\theta_0 &= 0.5 - 0.1498 = 0.350 \\
\theta_1 &= 0.5 - 0.9236 = -0.424 \\
\theta_2 &= 0.5 - 1.1134 = -0.613
\end{aligned}
$$

Rounded to one decimal place that is 0.4, $-$0.4, $-$0.6. Keep three or four places while working.

Notice that $\theta_1$ and $\theta_2$ move much further than $\theta_0$. The same errors are multiplied by feature values near 7 instead of by 1.

The new weights come entirely from the column sums in the table: nothing else goes into them.

## Did the step help?

The cost falls from 3.651 to 3.429. It dropped, but only a little. Both values are far above 0.693, the [cost of saying 0.5 for every row](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/).

Before the step, every $h$ was near 1, so all six rows were called 1. Three of those were right. After the step, $z$ ranges from $-$7.76 to $-$6.06, every $h$ is below 0.003, and all six rows are called 0. Again three are right, but now rows 1, 3 and 4 are surely wrong.

```figure
sides
The decision boundary before and after the first step, with triangles for y = 1 and squares for y = 0. The tinted side is called 1. All six rows go from being called 1 to being called 0.
```

The boundary before is $x_1 + x_2 = -1$, far from the data points and labelling everything as 1. After the step the boundary is $0.350 - 0.424 x_1 - 0.613 x_2 = 0$, still far from the points, but now the side called 1 has flipped over.

### The next steps

From the new weights, compute new $h$, new errors, new sums, new weights. It is the same calculation repeated, a loop in code.

Step 2 gives $\theta = (0.500, 0.699, 0.369)$ with $J = 3.777$, which is higher than at the start. Step 3 gives $\theta = (0.350, -0.225, -0.745)$ with $J = 3.116$. The model jumps from side to side: all called 1, all called 0, all called 1. A rate of 0.3 is too large for features near 7.

```figure
zigzag
Cost J over ten steps at rate 0.3 (jumping) and rate 0.05 (falling smoothly).
```

With rate 0.3 the cost bounces up and down between about 2.3 and 4.1. With rate 0.05 the same starting point gives 3.651, 2.480, 1.379, 0.715, then slowly down to 0.628 at step 10. Same rows, same start, one change of rate.

If $J$ is rising from one step to the next, lower the rate first.

Keep a table of iteration, $J$, and other scores such as accuracy. Stop when $J$ has stopped falling (the change drops below a small limit) or after a set number of iterations. Keep the weights with the lowest $J$ and good other scores, best judged on rows not used for training.

One caution: when a straight boundary can split the classes perfectly, $J$ has no lowest point at finite weights and keeps falling toward 0. That is true of these six rows (for example, the line $x_1 - 4x_2 = -21.5$ separates them). A limit on the number of steps or a penalty on the weights is needed. That is the topic of the next post, along with reading the coefficients and why weights can grow without bound.

### Why scaling matters

After the first drop, rate 0.05 creeps: $J = 0.470$ after 100 steps.

Features that are far from zero or on different scales stretch the cost surface into a narrow valley. The rate is limited by the steep direction, and progress is slow along the flat one. [Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/) makes the surface rounder, so one rate suits all directions better.

Using [z-scores](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) for both features, the same starting model, and a rate of 1: $J = 0.077$ after 100 steps. With the raw features, even 0.3 jumps around. So: scale first, then choose the rate.

### The same step in NumPy

```python
import numpy as np

X = np.array([[1, 5.5, 6.7], [1, 5, 7], [1, 8, 6],
              [1, 9, 7], [1, 6, 8], [1, 7.5, 7.3]])
y = np.array([1, 0, 1, 1, 0, 0])
theta = np.array([0.5, 0.5, 0.5])
alpha = 0.3

def sigmoid(z):
    return 1 / (1 + np.exp(-z))

def cost(theta):
    h = sigmoid(X @ theta)
    return -np.mean(y * np.log(h) + (1 - y) * np.log(1 - h))

for step in range(1, 4):
    error = sigmoid(X @ theta) - y       # one error per row
    slope = X.T @ error / len(y)         # one slope per parameter
    theta = theta - alpha * slope        # all at once
    print(step, theta.round(3), cost(theta).round(3))
```

This prints:

```text
1 [ 0.35  -0.424 -0.613] 3.429
2 [0.5   0.699 0.369] 3.777
3 [ 0.35  -0.225 -0.745] 3.116
```

The `@` operator is the matrix product, and `X.T` is the transpose.

## Mean or sum

The rule above uses the mean, with $1/m$. Some questions give the sum instead:

$$
w_j \leftarrow w_j
  - \eta \sum_i
  (h^{(i)} - y^{(i)})\, x_j^{(i)}
$$

You may also see it written with the signs turned:

$$
w_j \leftarrow w_j
  + \eta \sum_i
  (y^{(i)} - h^{(i)})\, x_j^{(i)}
$$

Both are the same thing. The letter $\eta$ ("eta") is another name for the learning rate, and $w$ is another name for $\theta$. At the same rate, the sum moves the weights in the same direction as the mean, but the step is $m$ times as long. Read which form is asked, and write down which one you are using. The gate examples below use the sum and the total loss.

## Two gates, one step each

### NOT gate

A NOT gate has one input: input 0 gives output 1, and input 1 gives output 0. The model is $h = g(w_0 + w_1 x)$, starting from $w_0 = 0$, $w_1 = 1$, $\eta = 1$. The [total loss from these starting weights](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/) was worked out in the previous post: 2.006.

| $x$, $y$ | $h$ | error |
| --- | --- | --- |
| 0, 1 | 0.5 | $-$0.5 |
| 1, 0 | 0.731 | 0.731 |

The sums of the errors times each feature: for $w_0$, $-0.5 + 0.731 = 0.231$. For $w_1$, $-0.5 \times 0 + 0.731 \times 1 = 0.731$.

New weights: $w_0 = 0 - 0.231 = -0.231$, $w_1 = 1 - 0.731 = 0.269$.

The new outputs are $h = 0.442$ for input 0 and $h = 0.509$ for input 1. The total loss is $-\ln 0.442 - \ln(1 - 0.509)$, which is $0.815 + 0.712 = 1.528$ (from the unrounded $h$), down from 2.006.

Yet both inputs are now on the wrong side of 0.5. A lower loss does not promise more correct answers after each step. The weight $w_1$ is on its way down to a negative value, and after 4 steps both outputs are correct: $w = (0.137, -0.975)$, with $h = 0.534$ and $h = 0.302$.

### OR gate

An OR gate outputs 1 unless both inputs are 0. The model is $h = g(w_0 + w_1 x_1 + w_2 x_2)$, with all weights starting at 0 and $\eta = 1$. Every $z = 0$, every $h = 0.5$, and the total loss is $4 \ln 2 = 2.773$.

| $x_1$, $x_2$ | $y$ | error |
| --- | --- | --- |
| 0, 0 | 0 | 0.5 |
| 0, 1 | 1 | $-$0.5 |
| 1, 0 | 1 | $-$0.5 |
| 1, 1 | 1 | $-$0.5 |

The sums: for $w_0$, $0.5 - 0.5 - 0.5 - 0.5 = -1$. For $w_1$, only rows $(1, 0)$ and $(1, 1)$ contribute, giving $-1$. For $w_2$, only rows $(0, 1)$ and $(1, 1)$ contribute, giving $-1$. The new weights are all $0 - (-1) = 1$.

New outputs: $h = 0.731$ for $(0,0)$, $h = 0.881$ for $(0,1)$, $h = 0.881$ for $(1,0)$, $h = 0.953$ for $(1,1)$. The per-row costs are 1.313, 0.127, 0.127 and 0.049, totalling 1.616.

The $(0, 0)$ input went the wrong way: three rows of class 1 outvote it on $w_0$. Later steps bring $w_0$ below zero, and all four outputs are correct after 5 steps.

Starting from all zeros is fine here: there is a single unit and a convex cost.

```figure
gates
Outputs before (ring) and after (filled dot) one step for the NOT gate and the OR gate. The wanted answer is marked at the end of each track: a triangle at 1, a square at 0.
```

The (1, 0) input of the OR gate moves exactly as (0, 1), so only one of the two is shown.

(The same step done [one row at a time, stochastic style](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/), appears in the deep neural networks notes.)

## A full question: will the team qualify?

Five cricket teams, three features, label: qualified for the next round. The task: fill the missing value, scale runs and wickets, take one step of gradient descent, find the cost after it, and predict for team D.

| Team, $y$ | batsmen | runs, wickets |
| --- | --- | --- |
| A, 1 | 7 | 820, 40 |
| B, 0 | 5 | 840, 44 |
| C, 1 | missing | 860, 48 |
| D, 1 | 8 | 880, 52 |
| E, 0 | 4 | 900, 56 |

### Fill the gap

Team C's batsmen count is missing. The mean of the other four values (7, 5, 8, 4) is $24/4 = 6$. The median is also 6 (midway between 5 and 7). Either works: the numbers have no outlier, and the mode is useless because every value differs. ([Filling a missing value](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/).)

### Scale runs and wickets

The [z-score](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) of a value is (value minus mean) divided by the standard deviation. Only runs and wickets are scaled here; batsmen stay as they are.

Runs: the mean is 860. The deviations are $-$40, $-$20, 0, 20, 40. The variance is $4000/5 = 800$, giving a standard deviation of 28.28. Wickets: the mean is 48. The deviations are $-$8, $-$4, 0, 4, 8. The variance is $160/5 = 32$, giving a standard deviation of 5.66.

The standard deviation here divides by the number of rows, 5. Dividing by 4 gives different z-scores; say which you are using.

Both columns become $-$1.41, $-$0.71, 0, 0.71, 1.41. They are identical because both rise in even steps.

### One step

Take $\theta = (0.1, 0.1, 0.1, 0.2)$ and $\alpha = 0.1$, with mean slopes. The parameter order is: constant, batsmen, runs, wickets.

Call the shared z-score $s$. Since runs and wickets have the same z-scores, $z$ is 0.1, plus 0.1 times batsmen, plus $0.3s$ (because $0.1s + 0.2s = 0.3s$). For team A:

$$
\begin{aligned}
z &= 0.1 + 0.7 \\
  &\quad + 0.3 \times (-1.41) \\
  &= 0.377
\end{aligned}
$$

| Team | $z$ | $h$, error |
| --- | --- | --- |
| A | 0.377 | 0.593, $-$0.407 |
| B | 0.387 | 0.596, 0.596 |
| C | 0.700 | 0.668, $-$0.332 |
| D | 1.113 | 0.753, $-$0.247 |
| E | 0.923 | 0.716, 0.716 |

The products of error times feature, from the rounded errors:

| Team | times batsmen | times $s$ |
| --- | --- | --- |
| A | $-$2.849 | 0.574 |
| B | 2.980 | $-$0.423 |
| C | $-$1.992 | 0 |
| D | $-$1.976 | $-$0.175 |
| E | 2.864 | 1.010 |
| Sum | $-$0.973 | 0.985 |

The sum of errors is 0.326. The mean slopes (dividing sums by 5) are 0.065, $-$0.195, 0.197, 0.197. Multiply by $\alpha = 0.1$ and subtract:

$$
\begin{aligned}
\theta_0 &= 0.1 - 0.0065 = 0.0935 \\
\theta_1 &= 0.1 + 0.0195 = 0.1195 \\
\theta_2 &= 0.1 - 0.0197 = 0.0803 \\
\theta_3 &= 0.2 - 0.0197 = 0.1803
\end{aligned}
$$

The slope for batsmen is negative, so that weight goes up.

### Cost after the step

Compute the cost with the new $\theta$, not the old (a common slip). The new outputs are $h = 0.637, 0.624, 0.692, 0.775, 0.719$. The per-row costs are 0.451, 0.978, 0.368, 0.255, 1.269. The mean is $J = 3.321/5 = 0.664$. Before the step it was 0.674. It fell a little. (Both costs use the z-scores rounded to two decimals, as above. With full z-scores they are 0.675 and 0.665.)

### Team D

With the new parameters:

$$
\begin{aligned}
z &= 0.0935 + 0.1195 \times 8 \\
  &\quad + 0.0803 \times 0.71 \\
  &\quad + 0.1803 \times 0.71 \\
  &= 1.235
\end{aligned}
$$

This gives $h = 0.775$: by this model, about a 77% chance to qualify. Since it is above 0.5, the prediction is yes. But all five teams are above 0.5, including B and E which should be 0. One step does not make a trained model.

Whether you use rounded or unrounded z-scores, the last digit moves slightly (with full z-scores $\theta = (0.0935, 0.1196, 0.0802, 0.1802)$). Both are fine.

## Slips to avoid

- Writing the error the wrong way round (label minus prediction) while keeping the minus sign in the update rule: every step then goes uphill.
- Updating $\theta_1$ using errors that already include the new $\theta_0$.
- Using the sum where the question asks for the mean, or the other way round.
- Using $\log_{10}$ instead of $\ln$.
- Forgetting that $x_0 = 1$: the slope for $\theta_0$ is the plain mean of the errors.
- Computing the cost after the step with the old parameters instead of the new ones.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $h^{(i)}$ | "h i": output for row $i$, $g(\theta^T x^{(i)})$ |
| $h^{(i)} - y^{(i)}$ | "h i minus y i": the error of row $i$ |
| $x_j^{(i)}$ | "x j i": feature $j$ of row $i$. $x_0^{(i)} = 1$ |
| $\theta_j$, $w_j$ | "theta j", "w j": a parameter |
| $\alpha$, $\eta$ | "alpha", "eta": the learning rate |
| $m$ | number of rows |
| $g'(z)$ | "g prime of z": slope of the sigmoid |
| $\frac{\partial J}{\partial \theta_j}$ | "partial J by theta j": slope of the cost along $\theta_j$, others held still |
| $X^T$ | "X transpose": rows and columns swapped |

## What to remember

- The slope for $\theta_j$ is the mean of (prediction minus label) times $x_j$. It has the same form as linear regression, with the sigmoid inside $h$.
- $h(1 - h)$ cancels between the cost and the sigmoid in the chain rule.
- Four moves: compute $h$, compute errors, compute sums, update. Then evaluate the cost with the new values.
- No closed form. The cost is convex, so there are no false valleys.
- If $J$ jumps up and down, the rate is too large. Scale the features first.

## Test yourself

1. Second step on the six job-offer rows, for $\theta_0$ only: the errors now sum to $-$2.992. What is the new $\theta_0$?

2. Two rows, one feature: $x = 2, y = 0$ and $x = -1, y = 1$. Start from $\theta = (0, 0)$, $\alpha = 0.4$, mean slopes. What are the new $\theta$ values, and $J$ before and after?

3. AND gate (output 1 only when both inputs are 1), all weights 0, $\eta = 1$, summed slopes. What are the new weights?

4. The update rule looks the same for linear and logistic regression. What differs, and why does only one have a closed-form solution?

5. $J$ over five steps: 3.4, 3.8, 3.1, 3.9, 2.8. What is wrong, and name two repairs.

6. Draw from memory the chain from $\theta_j$ to $J$ with its three slopes, and mark what cancels.

> **Answers.**
>
> 1. Mean error: $-2.992/6 = -0.4987$. Times $\alpha$: $-0.4987 \times 0.3 = -0.1496$. New value: $0.350 - (-0.1496) = 0.500$.
>
> 2. Both $h = 0.5$, so errors are 0.5 and $-$0.5. Slope for $\theta_0$: $(0.5 - 0.5)/2 = 0$. For $\theta_1$ the products are $0.5 \times 2 = 1$ and $-0.5 \times (-1) = 0.5$, so the slope is $(1 + 0.5)/2 = 0.75$. New $\theta = (0, -0.3)$. New $z$ values: $-0.6$ and $0.3$. New $h$: 0.354 and 0.574. $J$ before: $0.693$. $J$ after: $(0.437 + 0.554)/2 = 0.496$.
>
> 3. Rows as $(x_1, x_2, y)$ are $(0,0,0)$, $(0,1,1)$, $(1,0,1)$, $(1,1,1)$. All $h = 0.5$. Errors: 0.5, 0.5, 0.5, $-$0.5. Sums: for $w_0$, $0.5 + 0.5 + 0.5 - 0.5 = 1$. For $w_1$, rows with $x_1 = 1$: $0.5 - 0.5 = 0$. For $w_2$, rows with $x_2 = 1$: $0.5 - 0.5 = 0$. New weights: $(-1, 0, 0)$.
>
> 4. In linear regression $h = \theta^T x$; in logistic regression $h = g(\theta^T x)$. With the sigmoid inside, setting the slope to zero does not give a linear equation in $\theta$, so there is no closed-form solution.
>
> 5. The cost is jumping up and down instead of falling steadily: the learning rate is too large and the steps jump across the valley. Two repairs: lower the rate, and scale the features.
>
> 6. The chain is $\theta_j \to z \to h \to J$. Slopes: $x_j$, then $h(1 - h)$, then $(h - y)/(h(1 - h))$. The two factors of $h(1 - h)$ cancel, leaving $(h - y) \cdot x_j$.

## Figures

```html figure=chain
<svg viewBox="0 0 300 288" role="img" aria-label="Four boxes from top to bottom: weight j, z, h, cost J, joined by arrows. The slopes on the arrows are xj, then h(1 - h), then (h - y) divided by h(1 - h). The two h(1 - h), in dashed frames, cancel, and the product is (h - y) times xj.">
  <style>.chain-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .chain-side { fill: var(--accent); fill-opacity: 0.07; } .chain-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .chain-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .chain-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .chain-pt { fill: var(--muted); } .chain-dot { fill: var(--accent); }</style>
  <rect class="chain-soft" id="chain-b0" x="16" y="10" width="76" height="30" rx="4"/>
  <text class="fig-note" x="54.0" y="29.0" text-anchor="middle">weight j</text>
  <path class="chain-soft" d="M54.0 42 V73"/>
  <path class="chain-pt" data-to="chain-b1" d="M54.0 80 l-4 -8 h8 Z"/>
  <rect class="chain-soft" id="chain-b1" x="16" y="80" width="76" height="30" rx="4"/>
  <text class="fig-note" x="54.0" y="99.0" text-anchor="middle">z</text>
  <path class="chain-soft" d="M54.0 112 V143"/>
  <path class="chain-pt" data-to="chain-b2" d="M54.0 150 l-4 -8 h8 Z"/>
  <rect class="chain-soft" id="chain-b2" x="16" y="150" width="76" height="30" rx="4"/>
  <text class="fig-note" x="54.0" y="169.0" text-anchor="middle">h</text>
  <path class="chain-soft" d="M54.0 182 V213"/>
  <path class="chain-pt" data-to="chain-b3" d="M54.0 220 l-4 -8 h8 Z"/>
  <rect class="chain-hot" id="chain-b3" x="16" y="220" width="76" height="30" rx="4"/>
  <text class="fig-note" x="54.0" y="239.0" text-anchor="middle">cost J</text>
  <text class="fig-note" x="112.0" y="64.0">slope</text>
  <text class="fig-text" x="156.0" y="64.0">xj</text>
  <text class="fig-note" x="112.0" y="134.0">slope</text>
  <rect class="chain-old" x="156.0" y="120.0" width="64.8" height="20" rx="4"/>
  <text class="fig-text" x="188.4" y="134.0" text-anchor="middle">h(1 - h)</text>
  <text class="fig-note" x="112.0" y="204.0">slope</text>
  <text class="fig-text" x="190.0" y="193.0" text-anchor="middle">h - y</text>
  <path class="chain-soft" d="M156 200.0 H226"/>
  <rect class="chain-old" x="158.5" y="204.0" width="64.8" height="20" rx="4"/>
  <text class="fig-text" x="190.9" y="218.0" text-anchor="middle">h(1 - h)</text>
  <text class="fig-note" x="16.0" y="276.0">multiplied:</text>
  <text class="fig-text" x="112.0" y="276.0">(h - y) times xj</text>
</svg>
```

```html figure=sums
<svg viewBox="0 0 300 264" role="img" aria-label="A drawn table of one step. For each of six rows: h, the error, the error times x1 and the error times x2. Rows 2, 5 and 6 have errors near 1, the others near 0. The sums are 2.9955, 18.4727 and 22.2685; divided by 6, times 0.3 and subtracted from 0.5 they give the new weights 0.350, -0.424 and -0.613.">
  <style>.sums-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .sums-side { fill: var(--accent); fill-opacity: 0.07; } .sums-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .sums-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .sums-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .sums-pt { fill: var(--muted); } .sums-dot { fill: var(--accent); }</style>
  <rect class="sums-side" x="4" y="46" width="292" height="20"/>
  <rect class="sums-side" x="4" y="106" width="292" height="20"/>
  <rect class="sums-side" x="4" y="126" width="292" height="20"/>
  <text class="fig-note" x="10.0" y="20.0">row</text>
  <text class="fig-note" x="92.0" y="20.0" text-anchor="end">h</text>
  <text class="fig-note" x="152.0" y="20.0" text-anchor="end">error</text>
  <text class="fig-note" x="222.0" y="20.0" text-anchor="end">times x1</text>
  <text class="fig-note" x="292.0" y="20.0" text-anchor="end">times x2</text>
  <path class="fig-line" d="M4 27.5 H296"/>
  <text class="fig-note" x="10.0" y="40.0">1</text>
  <text class="fig-note" x="92.0" y="40.0" text-anchor="end">0.9986</text>
  <text class="fig-note" x="152.0" y="40.0" text-anchor="end">-0.0014</text>
  <text class="fig-note" x="222.0" y="40.0" text-anchor="end">-0.0075</text>
  <text class="fig-note" x="292.0" y="40.0" text-anchor="end">-0.0091</text>
  <text class="fig-text" x="10.0" y="60.0">2</text>
  <text class="fig-text" x="92.0" y="60.0" text-anchor="end">0.9985</text>
  <text class="fig-text" x="152.0" y="60.0" text-anchor="end">0.9985</text>
  <text class="fig-text" x="222.0" y="60.0" text-anchor="end">4.9925</text>
  <text class="fig-text" x="292.0" y="60.0" text-anchor="end">6.9895</text>
  <text class="fig-note" x="10.0" y="80.0">3</text>
  <text class="fig-note" x="92.0" y="80.0" text-anchor="end">0.9994</text>
  <text class="fig-note" x="152.0" y="80.0" text-anchor="end">-0.0006</text>
  <text class="fig-note" x="222.0" y="80.0" text-anchor="end">-0.0044</text>
  <text class="fig-note" x="292.0" y="80.0" text-anchor="end">-0.0033</text>
  <text class="fig-note" x="10.0" y="100.0">4</text>
  <text class="fig-note" x="92.0" y="100.0" text-anchor="end">0.9998</text>
  <text class="fig-note" x="152.0" y="100.0" text-anchor="end">-0.0002</text>
  <text class="fig-note" x="222.0" y="100.0" text-anchor="end">-0.0018</text>
  <text class="fig-note" x="292.0" y="100.0" text-anchor="end">-0.0014</text>
  <text class="fig-text" x="10.0" y="120.0">5</text>
  <text class="fig-text" x="92.0" y="120.0" text-anchor="end">0.9994</text>
  <text class="fig-text" x="152.0" y="120.0" text-anchor="end">0.9994</text>
  <text class="fig-text" x="222.0" y="120.0" text-anchor="end">5.9967</text>
  <text class="fig-text" x="292.0" y="120.0" text-anchor="end">7.9956</text>
  <text class="fig-text" x="10.0" y="140.0">6</text>
  <text class="fig-text" x="92.0" y="140.0" text-anchor="end">0.9996</text>
  <text class="fig-text" x="152.0" y="140.0" text-anchor="end">0.9996</text>
  <text class="fig-text" x="222.0" y="140.0" text-anchor="end">7.4972</text>
  <text class="fig-text" x="292.0" y="140.0" text-anchor="end">7.2973</text>
  <path class="fig-line" d="M4 153.5 H296"/>
  <text class="fig-note" x="10.0" y="168.0">sum</text>
  <text class="fig-note" x="152.0" y="168.0" text-anchor="end">2.9955</text>
  <text class="fig-note" x="222.0" y="168.0" text-anchor="end">18.4727</text>
  <text class="fig-note" x="292.0" y="168.0" text-anchor="end">22.2685</text>
  <text class="fig-note" x="10.0" y="188.0">divided by 6</text>
  <text class="fig-note" x="152.0" y="188.0" text-anchor="end">0.4992</text>
  <text class="fig-note" x="222.0" y="188.0" text-anchor="end">3.0788</text>
  <text class="fig-note" x="292.0" y="188.0" text-anchor="end">3.7114</text>
  <text class="fig-note" x="10.0" y="208.0">times 0.3</text>
  <text class="fig-note" x="152.0" y="208.0" text-anchor="end">0.1498</text>
  <text class="fig-note" x="222.0" y="208.0" text-anchor="end">0.9236</text>
  <text class="fig-note" x="292.0" y="208.0" text-anchor="end">1.1134</text>
  <text class="fig-note" x="10.0" y="228.0">old weight</text>
  <text class="fig-note" x="152.0" y="228.0" text-anchor="end">0.5</text>
  <text class="fig-note" x="222.0" y="228.0" text-anchor="end">0.5</text>
  <text class="fig-note" x="292.0" y="228.0" text-anchor="end">0.5</text>
  <path class="fig-line" d="M4 235.5 H296"/>
  <text class="fig-text" x="10.0" y="252.0">new weight</text>
  <text class="fig-text" x="152.0" y="252.0" text-anchor="end">0.350</text>
  <text class="fig-text" x="222.0" y="252.0" text-anchor="end">-0.424</text>
  <text class="fig-text" x="292.0" y="252.0" text-anchor="end">-0.613</text>
</svg>
```

```html figure=zigzag
<svg viewBox="0 0 300 240" role="img" aria-label="The cost J over ten steps from the same start, 3.65. With rate 0.3 it goes 3.43, 3.78, 3.12, 3.89, 2.81, 3.99, 2.53, 4.06, 2.27, 4.08, up and down. With rate 0.05 it falls to 0.71 in three steps and then slowly to 0.63.">
  <style>.zigzag-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .zigzag-side { fill: var(--accent); fill-opacity: 0.07; } .zigzag-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .zigzag-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .zigzag-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .zigzag-pt { fill: var(--muted); } .zigzag-dot { fill: var(--accent); }</style>
  <path class="fig-line" d="M36.5 16 V196.5 H290"/>
  <path class="zigzag-old" d="M44.0 50.0 L68.0 96.8 L92.0 140.9 L116.0 167.4 L140.0 169.4 L164.0 169.7 L188.0 170.0 L212.0 170.2 L236.0 170.4 L260.0 170.7 L284.0 170.9"/>
  <path class="zigzag-hot" d="M44.0 50.0 L68.0 58.8 L92.0 44.9 L116.0 71.4 L140.0 40.3 L164.0 83.4 L188.0 36.3 L212.0 94.8 L236.0 33.5 L260.0 105.0 L284.0 32.6"/>
  <circle class="zigzag-ring" cx="68.0" cy="96.8" r="3"/>
  <circle class="zigzag-ring" cx="92.0" cy="140.9" r="3"/>
  <circle class="zigzag-ring" cx="116.0" cy="167.4" r="3"/>
  <circle class="zigzag-ring" cx="140.0" cy="169.4" r="3"/>
  <circle class="zigzag-ring" cx="164.0" cy="169.7" r="3"/>
  <circle class="zigzag-ring" cx="188.0" cy="170.0" r="3"/>
  <circle class="zigzag-ring" cx="212.0" cy="170.2" r="3"/>
  <circle class="zigzag-ring" cx="236.0" cy="170.4" r="3"/>
  <circle class="zigzag-ring" cx="260.0" cy="170.7" r="3"/>
  <circle class="zigzag-ring" cx="284.0" cy="170.9" r="3"/>
  <circle class="zigzag-dot" cx="44.0" cy="50.0" r="3.5"/>
  <circle class="zigzag-dot" cx="68.0" cy="58.8" r="3.5"/>
  <circle class="zigzag-dot" cx="92.0" cy="44.9" r="3.5"/>
  <circle class="zigzag-dot" cx="116.0" cy="71.4" r="3.5"/>
  <circle class="zigzag-dot" cx="140.0" cy="40.3" r="3.5"/>
  <circle class="zigzag-dot" cx="164.0" cy="83.4" r="3.5"/>
  <circle class="zigzag-dot" cx="188.0" cy="36.3" r="3.5"/>
  <circle class="zigzag-dot" cx="212.0" cy="94.8" r="3.5"/>
  <circle class="zigzag-dot" cx="236.0" cy="33.5" r="3.5"/>
  <circle class="zigzag-dot" cx="260.0" cy="105.0" r="3.5"/>
  <circle class="zigzag-dot" cx="284.0" cy="32.6" r="3.5"/>
  <text class="fig-text" x="254.0" y="128.0" text-anchor="end">rate 0.3</text>
  <text class="fig-note" x="188.0" y="187.0" text-anchor="middle">rate 0.05</text>
  <text class="fig-note" x="28.0" y="200.0" text-anchor="end">0</text>
  <text class="fig-note" x="28.0" y="160.0" text-anchor="end">1</text>
  <text class="fig-note" x="28.0" y="120.0" text-anchor="end">2</text>
  <text class="fig-note" x="28.0" y="80.0" text-anchor="end">3</text>
  <text class="fig-note" x="28.0" y="40.0" text-anchor="end">4</text>
  <text class="fig-note" x="44.0" y="213.0" text-anchor="middle">0</text>
  <text class="fig-note" x="92.0" y="213.0" text-anchor="middle">2</text>
  <text class="fig-note" x="140.0" y="213.0" text-anchor="middle">4</text>
  <text class="fig-note" x="188.0" y="213.0" text-anchor="middle">6</text>
  <text class="fig-note" x="236.0" y="213.0" text-anchor="middle">8</text>
  <text class="fig-note" x="284.0" y="213.0" text-anchor="middle">10</text>
  <text class="fig-note" x="160.0" y="230.0" text-anchor="middle">steps taken</text>
  <text class="fig-note" x="44.0" y="12.0">J</text>
</svg>
```

```html figure=sides
<svg viewBox="0 0 300 352" role="img" aria-label="Two planes, x1 across and x2 up, each with the same three triangles and three squares near the top right. Before the step the boundary is near the bottom left corner and the side with all six points is predict 1. After the step the boundary is still near that corner, but predict 1 is now the small corner side, and all six points are on the predict 0 side.">
  <style>.sides-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .sides-side { fill: var(--accent); fill-opacity: 0.07; } .sides-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .sides-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .sides-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .sides-pt { fill: var(--muted); } .sides-dot { fill: var(--accent); }</style>
  <path class="sides-side" d="M40.0 120.0 L100.0 152.0 H280.0 V24.0 H40.0 Z"/>
  <path class="sides-soft" d="M40.0 24.0 V152.0 H280.0"/>
  <path class="sides-hot" d="M40.0 120.0 L100.0 152.0"/>
  <path class="sides-pt" d="M190.0 54.7 L194.5 62.8 H185.5 Z"/>
  <rect class="sides-pt" x="176.3" y="52.3" width="7.4" height="7.4"/>
  <path class="sides-pt" d="M240.0 62.2 L244.5 70.3 H235.5 Z"/>
  <path class="sides-pt" d="M260.0 51.5 L264.5 59.6 H255.5 Z"/>
  <rect class="sides-pt" x="196.3" y="41.6" width="7.4" height="7.4"/>
  <rect class="sides-pt" x="226.3" y="49.1" width="7.4" height="7.4"/>
  <text class="fig-text" x="40.0" y="15.0">before</text>
  <text class="fig-note" x="280.0" y="15.0" text-anchor="end">every row called 1</text>
  <text class="fig-note" x="120.0" y="98.7">predict 1</text>
  <text class="fig-note" x="80.0" y="167.0" text-anchor="middle">0</text>
  <text class="fig-note" x="33.0" y="134.7" text-anchor="end">0</text>
  <text class="fig-note" x="180.0" y="167.0" text-anchor="middle">5</text>
  <text class="fig-note" x="33.0" y="81.3" text-anchor="end">5</text>
  <text class="fig-note" x="280.0" y="167.0" text-anchor="middle">10</text>
  <text class="fig-note" x="33.0" y="28.0" text-anchor="end">10</text>
  <text class="fig-note" x="230.0" y="167.0" text-anchor="middle">x1</text>
  <text class="fig-note" x="33.0" y="54.7" text-anchor="end">x2</text>
  <path class="sides-side" d="M40.0 285.8 L154.5 328.0 H40.0 Z"/>
  <path class="sides-soft" d="M40.0 200.0 V328.0 H280.0"/>
  <path class="sides-hot" d="M40.0 285.8 L154.5 328.0"/>
  <path class="sides-pt" d="M190.0 230.7 L194.5 238.8 H185.5 Z"/>
  <rect class="sides-pt" x="176.3" y="228.3" width="7.4" height="7.4"/>
  <path class="sides-pt" d="M240.0 238.2 L244.5 246.3 H235.5 Z"/>
  <path class="sides-pt" d="M260.0 227.5 L264.5 235.6 H255.5 Z"/>
  <rect class="sides-pt" x="196.3" y="217.6" width="7.4" height="7.4"/>
  <rect class="sides-pt" x="226.3" y="225.1" width="7.4" height="7.4"/>
  <text class="fig-text" x="40.0" y="191.0">after</text>
  <text class="fig-note" x="280.0" y="191.0" text-anchor="end">every row called 0</text>
  <text class="fig-note" x="48.0" y="324.8">predict 1</text>
  <text class="fig-note" x="160.0" y="290.7">predict 0</text>
  <text class="fig-note" x="80.0" y="343.0" text-anchor="middle">0</text>
  <text class="fig-note" x="33.0" y="310.7" text-anchor="end">0</text>
  <text class="fig-note" x="180.0" y="343.0" text-anchor="middle">5</text>
  <text class="fig-note" x="33.0" y="257.3" text-anchor="end">5</text>
  <text class="fig-note" x="280.0" y="343.0" text-anchor="middle">10</text>
  <text class="fig-note" x="33.0" y="204.0" text-anchor="end">10</text>
  <text class="fig-note" x="230.0" y="343.0" text-anchor="middle">x1</text>
  <text class="fig-note" x="33.0" y="230.7" text-anchor="end">x2</text>
</svg>
```

```html figure=gates
<svg viewBox="0 0 300 258" role="img" aria-label="Tracks from 0 to 1 showing h before and after one step, with the wanted label at the end of each track. NOT gate: input 0 goes from 0.5 to 0.442, wanted 1; input 1 from 0.731 to 0.509, wanted 0. OR gate: inputs 0, 0 go from 0.5 to 0.731, wanted 0; 0, 1 from 0.5 to 0.881, wanted 1; 1, 1 from 0.5 to 0.953, wanted 1.">
  <style>.gates-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .gates-side { fill: var(--accent); fill-opacity: 0.07; } .gates-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .gates-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .gates-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .gates-pt { fill: var(--muted); } .gates-dot { fill: var(--accent); }</style>
  <text class="fig-text" x="10.0" y="20.0">NOT gate</text>
  <path class="gates-old" d="M180.0 28 V96"/>
  <text class="fig-note" x="180.0" y="20.0" text-anchor="middle">0.5</text>
  <text class="fig-note" x="84.0" y="20.0" text-anchor="middle">0</text>
  <text class="fig-note" x="276.0" y="20.0" text-anchor="middle">1</text>
  <text class="fig-note" x="10.0" y="54.0">0</text>
  <path class="fig-line" d="M84 50.5 H276"/>
  <path class="gates-hot" d="M180.0 50 H169.0"/>
  <path class="gates-pt" d="M276.0 45.5 L280.5 53.6 H271.5 Z"/>
  <circle class="gates-ring" cx="180.0" cy="50" r="4"/>
  <circle class="gates-dot" cx="169.0" cy="50" r="4"/>
  <text class="fig-text" x="149.0" y="41.0" text-anchor="middle">0.442</text>
  <text class="fig-note" x="10.0" y="90.0">1</text>
  <path class="fig-line" d="M84 86.5 H276"/>
  <path class="gates-hot" d="M224.4 86 H181.8"/>
  <rect class="gates-pt" x="80.3" y="82.3" width="7.4" height="7.4"/>
  <circle class="gates-ring" cx="224.4" cy="86" r="4"/>
  <circle class="gates-dot" cx="181.8" cy="86" r="4"/>
  <text class="fig-text" x="203.8" y="77.0" text-anchor="middle">0.509</text>
  <text class="fig-text" x="10.0" y="136.0">OR gate</text>
  <path class="gates-old" d="M180.0 144 V248"/>
  <text class="fig-note" x="180.0" y="136.0" text-anchor="middle">0.5</text>
  <text class="fig-note" x="84.0" y="136.0" text-anchor="middle">0</text>
  <text class="fig-note" x="276.0" y="136.0" text-anchor="middle">1</text>
  <text class="fig-note" x="10.0" y="170.0">0, 0</text>
  <path class="fig-line" d="M84 166.5 H276"/>
  <path class="gates-hot" d="M180.0 166 H224.4"/>
  <rect class="gates-pt" x="80.3" y="162.3" width="7.4" height="7.4"/>
  <circle class="gates-ring" cx="180.0" cy="166" r="4"/>
  <circle class="gates-dot" cx="224.4" cy="166" r="4"/>
  <text class="fig-text" x="224.4" y="157.0" text-anchor="middle">0.731</text>
  <text class="fig-note" x="10.0" y="206.0">0, 1</text>
  <path class="fig-line" d="M84 202.5 H276"/>
  <path class="gates-hot" d="M180.0 202 H253.1"/>
  <path class="gates-pt" d="M276.0 197.5 L280.5 205.6 H271.5 Z"/>
  <circle class="gates-ring" cx="180.0" cy="202" r="4"/>
  <circle class="gates-dot" cx="253.1" cy="202" r="4"/>
  <text class="fig-text" x="253.1" y="193.0" text-anchor="middle">0.881</text>
  <text class="fig-note" x="10.0" y="242.0">1, 1</text>
  <path class="fig-line" d="M84 238.5 H276"/>
  <path class="gates-hot" d="M180.0 238 H266.9"/>
  <path class="gates-pt" d="M276.0 233.5 L280.5 241.6 H271.5 Z"/>
  <circle class="gates-ring" cx="180.0" cy="238" r="4"/>
  <circle class="gates-dot" cx="266.9" cy="238" r="4"/>
  <text class="fig-text" x="266.9" y="229.0" text-anchor="middle">0.953</text>
</svg>
```
