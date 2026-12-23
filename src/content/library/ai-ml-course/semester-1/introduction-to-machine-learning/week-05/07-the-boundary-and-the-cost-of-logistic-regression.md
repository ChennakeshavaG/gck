---
title: "The boundary and the cost of logistic regression"
date: 2026-11-28
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Where logistic regression draws its boundary, why squared error fails, and how cross entropy fixes it."
---

The model is ready. The [previous post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/) built the sigmoid function $g(z) = 1/(1 + e^{-z})$ and showed that the output $h_\theta(x) = g(\theta^T x)$ can be read as $P(y = 1 \mid x)$, the probability that the row belongs to class 1. Two questions are still open. Where does the predicted answer change from 0 to 1? And how are good values of $\theta$ found: what does training make small?

This post answers both. The first part traces the decision boundary, the line (or curve) where the model switches its prediction. The second part shows why the squared-error cost from [linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) breaks when a sigmoid is involved, and replaces it with cross entropy.

One note on letters before we start. This post uses $m$ for the number of rows and $n$ for the number of features. The [regularization](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/) and earlier regression posts use $n$ for rows and $d$ for features. As always, $x_0 = 1$ for every row, so the weighted sum is $\theta^T x = \theta_0 + \theta_1 x_1 + \dots + \theta_n x_n$, and $\theta$ is given as a list starting from $\theta_0$.

## The decision boundary

The prediction rule is simple: predict class 1 when $h_\theta(x) \ge 0.5$, and class 0 otherwise. A row that lands exactly on 0.5 is counted as class 1 by convention.

We know from the [sigmoid post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/) that $g(0) = 0.5$ and that $g$ always rises. So $g(z) \ge 0.5$ exactly when $z \ge 0$, which means the prediction rule becomes: predict 1 when $\theta^T x \ge 0$. The sigmoid is not needed for the class itself, only for the probability.

The **decision boundary** is the set of points $x$ where $\theta^T x = 0$. On it, the output is exactly 0.5.

### A worked example: the straight boundary

Take $\theta = (-3, 1, 1)$. The model is $h_\theta(x) = g(-3 + x_1 + x_2)$, and it predicts class 1 when $-3 + x_1 + x_2 \ge 0$, that is, when $x_1 + x_2 \ge 3$.

Before looking at the numbers, try this: which class do (1, 1), (1, 2), and (2, 2) get?

| Point | $z$ | $h$ |
|---|---|---|
| (1, 1) | -1 | 0.269 |
| (1, 2) | 0 | 0.5 |
| (2, 2) | 1 | 0.731 |

The point (1, 1) has $z = -1$, so it falls short of 0 and gets class 0. The point (1, 2) sits right on the boundary with $z = 0$ and $h = 0.5$, so it gets class 1 by the convention. The point (2, 2) has $z = 1$, well past 0, so it gets class 1 with probability 0.731.

To draw the boundary line, set $x_1 + x_2 = 3$ and find two points: $x_1 = 0$ gives $x_2 = 3$, and $x_2 = 0$ gives $x_1 = 3$. Join (0, 3) and (3, 0). These weights are made up for illustration, not fitted to the [six candidates](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/03-classification-and-decision-theory/).

```figure
straight
The boundary x1 + x2 = 3 with the three test points. The region above the line, where the model predicts 1, is tinted.
```

The sigmoid is a curve, but the boundary is straight. Along any line where $\theta^T x$ is constant, the value of $h$ is the same. With one feature, the boundary is a single point. With two features, it is a line. With three, a plane. With more, a hyperplane. The condition is that at least one of $\theta_1, \dots, \theta_n$ is not zero. If all of them are zero, only $\theta_0$ remains and the model gives the same answer for every row.

What happens if you multiply all of $\theta$, including $\theta_0$, by a positive number? The boundary does not move, because the equation $\theta^T x = 0$ is unchanged. But the [sigmoid becomes steeper](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/), so the probabilities are more extreme. With $\theta = (-6, 2, 2)$, the point (2, 2) has $z = 2$ and $h = 0.881$ instead of 0.731.

A single neuron with a sigmoid activation has [exactly this boundary](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/).

### Another threshold

The rule above uses 0.5 as the threshold, but sometimes you want a different one. If the threshold is $t$, strictly between 0 and 1, then predict 1 when $h \ge t$. The [log odds](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/) rise with $h$, so the order is kept, and the condition becomes:

$$
\theta^T x \ge \ln \frac{t}{1 - t}
$$

The boundary is now where $\theta^T x$ equals the log odds of $t$: a line parallel to the first one. When $t = 0.5$, the right side is $\ln 1 = 0$ and you get the original rule.

Suppose you raise the threshold to $t = 0.7$. Then $\ln(0.7/0.3) = 0.847$, so the condition becomes $x_1 + x_2 \ge 3.847$. The point (2, 2) has $x_1 + x_2 = 4$, which still clears 3.847, so it stays in class 1. But (1, 2) has $x_1 + x_2 = 3$, which now falls short, so it becomes class 0.

Lower the threshold to $t = 0.3$: $\ln(0.3/0.7) = -0.847$, so $x_1 + x_2 \ge 2.153$. The boundary shifts the other way, and rows can move from class 0 to class 1, never the other way.

A higher threshold means fewer rows are called class 1, or the same number if none lies between the two lines. The weights $\theta$ are untouched. Choosing the right threshold is covered in [week 6](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/06-choosing-a-measure-and-handling-imbalance/).

## Curved boundaries from squared features

A straight line can only do so much. To bend the boundary, add features computed from the original ones, such as $x_1^2$ and $x_2^2$. This is the same idea as [polynomial regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/), where squared terms were added but the model stayed linear in $\theta$. The model becomes:

$$
\begin{aligned}
h_\theta(x) &= g(z) \\
z &= \theta_0 + \theta_1 x_1 + \theta_2 x_2 \\
  &\quad + \theta_3 x_1^2 + \theta_4 x_2^2
\end{aligned}
$$

Take $\theta = (-1, 0, 0, 1, 1)$. The linear terms vanish, and the model predicts 1 when $-1 + x_1^2 + x_2^2 \ge 0$, which is $x_1^2 + x_2^2 \ge 1$.

The boundary is a circle of radius 1 around the origin. Points outside or on the circle get class 1; points inside get class 0. The features here can be negative: think of them as scaled and centred at zero.

| Point | $z$ | $h$ |
|---|---|---|
| (0, 0) | -1 | 0.269 |
| (1, 0) | 0 | 0.5 |
| (1, 1) | 1 | 0.731 |

```figure
ring
The circular boundary with the three test points. The region outside the circle is tinted.
```

Adding further terms like $x_1^2 x_2$, $x_1^2 x_2^2$, or $x_1^3 x_2$ can produce boundaries of irregular shape. Yet the model is still linear in $\theta$: each $\theta_j$ multiplies a number that is known once you know the row. The circle comes from a boundary that is straight in the space of $(x_1, x_2, x_1^2, x_2^2)$, but curved when drawn over just $(x_1, x_2)$.

### When it does not suit

If the true boundary is complicated and nobody knows which terms to add, plain $x_1, x_2$ give only a straight line. Adding many features or high powers brings its own danger: when you have far more features than rows, there are usually many boundaries that split the training rows perfectly, and most of them predict new rows badly. That is [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/).

What helps against overfitting is a penalty on the weights, such as [ridge](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/) or [lasso](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/). When the boundary itself is too complicated, use a different kind of model, such as a decision tree or a neural network.

Is that why ridge and lasso were used, because of many features? They are used against overfitting in general; many features, or high powers of a feature, are common causes of it.

## Training: six steps, one of them changed

The training procedure looks like [gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) for linear regression, with one step swapped out. The training set has $m$ rows $(x^{(i)}, y^{(i)})$, where each $y^{(i)}$ is 0 or 1. The superscript $(i)$ is a row number, not a power.

| Step | Linear | Logistic |
|---|---|---|
| 1. Start with some $\theta$ | same | same |
| 2. Set $\alpha$, $\lambda$ | same | same |
| 3. Predict | $\theta^T x$ | $g(\theta^T x)$ |
| 4. Measure the cost | squared error | cross entropy |
| 5. Find the slopes | of that cost | of that cost |
| 6. Update $\theta$ | same rule | same rule |

Repeat steps 3 through 6 until the cost stops falling. Here $\alpha$ is the [learning rate](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/), the size of each step, and $\lambda$ is the strength of a penalty if one is used.

Step 3 wraps the weighted sum in the [sigmoid](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/). The new choice is step 4: the rest of this post. Steps 5 and 6 with actual numbers come in [week 6](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/01-gradient-descent-for-logistic-regression/).

## Why not squared error?

Squared error [worked for linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) because its cost function is **convex**: it has the shape of a single bowl, where the straight segment between any two points on the graph lies on or above the curve. That means there are [no false valleys](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/) to trap gradient descent.

In linear regression, $h$ was just $\theta^T x$. Now $h$ is a sigmoid of $\theta^T x$, and the bowl is lost.

Consider one row: $x = 1$, $y = 1$, a single parameter $\theta$, no constant. The model gives $h = g(\theta)$ and the squared-error cost is $J(\theta) = \frac{1}{2}(g(\theta) - 1)^2$.

| $\theta$ | $h$ | $J$ |
|---|---|---|
| -6 | 0.0025 | 0.498 |
| -3 | 0.0474 | 0.454 |
| 0 | 0.5 | 0.125 |

**Not convex.** The value $-3$ is halfway between $-6$ and $0$. If the curve were convex, the cost at $-3$ would be at or below the average of the two ends: $(0.498 + 0.125)/2$, about 0.311. But the curve at $-3$ is 0.454, which is above 0.311. A bowl never allows that.

**Flat where it should be steep.** At $\theta = -6$ the true class is 1 and the model says 0.0025. The slope there is only $-0.0025$. A gradient descent step is $\alpha$ times the slope, so $\theta$ barely moves. The slope of the squared error contains the [sigmoid's slope](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/) $h(1 - h)$ as a factor:

$$
\begin{aligned}
& (h - 1)\,h(1 - h) \\
&= -0.9975 \times 0.0025 \\
& \quad \times\; 0.9975 \\
&= -0.0025
\end{aligned}
$$

When $h$ is near 0 or 1, the product $h(1 - h)$ is tiny, and the slope nearly vanishes.

Cross entropy on the same row has a slope of $-0.998$ at $\theta = -6$, about 400 times as large. It is flat only where the model is already right (large positive $\theta$), which is exactly what you want.

There is also a ceiling problem: the squared error of one row (before the factor of one half) can never exceed 1, no matter how sure and how wrong the model is.

```figure
shapes
Both costs for the same row (x = 1, y = 1) plotted against theta. Top: squared error, with a dashed segment showing it is not convex. Bottom: cross entropy, with no flat region on the wrong side. The two vertical scales differ, so compare the written slopes, not the drawn steepness.
```

<details class="answers">
<summary>Deeper: two rows, and two ways down</summary>

One row cannot create a false valley, but two rows can. Take the rows $x = 10, y = 1$ and $x = 1, y = 0$, with a single parameter $\theta$ and no constant, and use half the mean squared error as the cost.

The lowest cost is 0.079 at $\theta = 0.195$. There is a hump at $\theta = -0.467$ with a height of 0.282. To the left of the hump the cost sinks toward 0.25 as $\theta$ goes to minus infinity.

Start gradient descent at $\theta = -2$ with small steps: it walks left, away from the best value, forever. Cross entropy on the same two rows has [one bowl](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/), lowest at $\theta = 0.281$. The same start reaches it, with small enough steps.

</details>

## The cost of one row

What we want from a cost function: a sure, right answer should cost about 0, and a sure, wrong answer should cost a lot.

Before seeing the formula, try to guess: if $y = 1$ and $h$ drops from 0.9 to 0.1, how many times more expensive does the row become?

The cost of a single row is:

$$
\text{cost} = \begin{cases}
-\ln h & \text{if } y = 1 \\
-\ln(1 - h) & \text{if } y = 0
\end{cases}
$$

Here $h$ is short for $h_\theta(x)$ of that row, and $\ln$ is the natural logarithm (sometimes written $\log$). Each case takes minus the log of the probability assigned to the class that really happened.

Why the log? Because $\ln 1 = 0$, so there is no charge when the model puts full trust in the right class. And as the probability goes to 0, the log falls without limit, so the cost grows without bound.

Why the minus? The log of a number between 0 and 1 is negative: $\ln 0.3 = -1.204$, $\ln 0.1 = -2.303$. A cost must grow when the answer gets worse, so the minus sign flips it.

The answer to the question above: at $h = 0.9$ the cost is 0.105, and at $h = 0.1$ it is 2.303. That is about 22 times as much.

| $h$ | cost, $y = 1$ | cost, $y = 0$ |
|---|---|---|
| 0.99 | 0.010 | 4.605 |
| 0.9 | 0.105 | 2.303 |
| 0.7 | 0.357 | 1.204 |
| 0.5 | 0.693 | 0.693 |
| 0.3 | 1.204 | 0.357 |
| 0.1 | 2.303 | 0.105 |
| 0.01 | 4.605 | 0.010 |

If you read the second column upside down, you get the third: the same rule applies for the other class, with $1 - h$ in place of $h$.

Notice that even a correct but unsure prediction still costs something: at $h = 0.7$ with $y = 1$, the cost is 0.357. And when $h$ is near 0 with $y = 1$, the cost climbs without limit.

```figure
penalty
Both cost curves over h. The solid curve is for y = 1, the dashed curve for y = 0. They cross at h = 0.5, where both equal 0.693.
```

One more property worth noting. A row that is far from the boundary, on the correct side, gives its true class a probability near 1, so its cost is near 0 and so is its slope. So it hardly pulls the boundary. This is different from a [least-squares line](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/05-a-line-as-a-classifier/), where a far row on the right side still tugs the line toward it. A far row with the wrong label, on the other hand, costs a lot and does pull.

## One formula: cross entropy

Since $y$ is always 0 or 1, it can serve as a switch between the two cases:

$$
\begin{aligned}
-\big[\, & y \ln h \\
& + (1 - y) \ln(1 - h) \,\big]
\end{aligned}
$$

When $y = 1$, the factor $1 - y = 0$ kills the second term, leaving $-\ln h$. When $y = 0$, the factor $y = 0$ kills the first term, leaving $-\ln(1 - h)$.

The average over all $m$ rows is the **cross entropy**, also called **log loss** or **binary cross-entropy**:

$$
\begin{aligned}
J(\theta) = -\frac{1}{m}
  \sum_{i=1}^{m} \big[\,
  & y^{(i)} \ln h^{(i)} \\
  & + (1 - y^{(i)}) \\
  & \quad \ln(1 - h^{(i)}) \,\big]
\end{aligned}
$$

Here $h^{(i)} = h_\theta(x^{(i)})$, the model's output for row $i$. The minus sign and the $1/m$ apply to the whole sum, not just one term.

This is a function of $\theta$: the rows are fixed, and $h^{(i)}$ changes as $\theta$ changes. It is [convex](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) in $\theta$ for any set of rows, so there are no false valleys. The [proof of convexity and the connection to maximum likelihood](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/) (the $\theta$ that makes the observed labels most probable) appear in the neural-network notes.

One subtlety: convexity does not promise a lowest point at a finite $\theta$. For any finite $\theta$, every $h$ is strictly between 0 and 1, so every row costs something and $J$ is strictly above 0. When a boundary splits the classes perfectly, with every row strictly on its own side, multiplying $\theta$ by larger and larger numbers brings the cost as close to 0 as you like, but never to 0. That is discussed in [week 6](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/02-reading-and-regularizing-logistic-regression/).

A note on conventions: this course divides by $m$ to get the mean. Some questions ask for the total loss, without the $1/m$. Read which one is asked. Either way, the best $\theta$ is the same.

Training finds the $\theta$ that makes $J(\theta)$ smallest, by [gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/). Afterwards, for a new row: compute $h = g(\theta^T x)$, then apply the threshold.

### On the six candidates

The [six candidates](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/03-classification-and-decision-theory/) each received a probability of getting a job offer. Those probabilities were given directly, not computed from some $\theta$ here. In the table, rows 1 to 6 are in order, and $p$ is the probability given to the class that really happened: $h$ when $y = 1$, and $1 - h$ when $y = 0$. The cost is $-\ln p$.

| $y$ | $h$ | $p$ | cost |
|---|---|---|---|
| 1 | 0.80 | 0.80 | 0.223 |
| 0 | 0.40 | 0.60 | 0.511 |
| 1 | 0.75 | 0.75 | 0.288 |
| 1 | 0.95 | 0.95 | 0.051 |
| 0 | 0.35 | 0.65 | 0.431 |
| 0 | 0.40 | 0.60 | 0.511 |

Watch the $y = 0$ rows carefully. The cost is $-\ln(1 - h)$, not $-\ln h$. The common slip is to take $\ln 0.40$ for row 2 instead of $\ln 0.60$.

The sum is 2.015, so $J = 2.015 / 6 = 0.336$.

```figure
sixrows
The cost of each candidate as a bar. Triangles mark the rows where y = 1 (job offered) and squares mark y = 0. Rows 2 and 6 cost the most. The dashed line marks the mean, 0.336.
```

All six are correct at the 0.5 threshold, yet $J$ is not zero: cross entropy measures how sure the model is as well as which side it picks.

A useful yardstick: predicting 0.5 for every row gives $J = \ln 2 = 0.693$ on any two-class data. The value 0.336 is better than that.

What if one prediction is confidently wrong? Change row 5 from $h = 0.35$ to $h = 0.99$. The cost of that row jumps to 4.605, and $J$ rises from 0.336 to 1.031. One sure mistake is expensive.

## Worked questions

### A NOT gate: what is the loss?

A NOT gate maps input 0 to output 1 and input 1 to output 0. The model is $h = g(w_0 + w_1 x)$, with $w_0 = 0$ and $w_1 = 1$. (Here $w$ is just $\theta$ by another letter.)

Row 1: $x = 0$, $y = 1$. The weighted sum is $z = 0$, so $h = 0.5$, and the cost is $-\ln 0.5 = 0.693$.

Row 2: $x = 1$, $y = 0$. The weighted sum is $z = 1$, so $h = 0.731$, and $1 - h = 0.269$. The cost is $-\ln 0.269 = 1.313$.

The total loss is $0.693 + 1.313 = 2.006$. The mean is 1.003.

That is above the 0.693 yardstick, which means these weights are worse than predicting 0.5 for both rows. The reason: $w_1$ has the wrong sign. A higher input should mean a lower chance of class 1, but $w_1 = 1$ pushes the other way. A step of training lowers $w_1$, which is the right direction; the details come in [week 6](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/01-gradient-descent-for-logistic-regression/).

### An AND gate: which values of the constant work?

The model is $h = g(w_0 + 7.5x + 7.5y)$, where $x$ and $y$ are both inputs. The label is 1 only for the input (1, 1). We need class 1 when $h \ge 0.5$, which means the weighted sum must be $\ge 0$.

| Input | Sum | Needed |
|---|---|---|
| (0, 0) | $w_0$ | below 0 |
| (0, 1) or (1, 0) | $w_0 + 7.5$ | below 0 |
| (1, 1) | $w_0 + 15$ | 0 or more |

The first condition says $w_0 < 0$, the second says $w_0 < -7.5$ (which already implies the first), and the third says $w_0 \ge -15$. So the answer is $-15 \le w_0 < -7.5$.

At the ends: when $w_0 = -15$, the input (1, 1) gives $z = 0$ and $h = 0.5$, which counts as class 1 by the convention. When $w_0 = -7.5$, the input (0, 1) gives $z = 0$ and $h = 0.5$, which would wrongly be class 1, so $-7.5$ is excluded.

A quick check with $w_0 = -10$: $g(-10) \approx 0$, $g(-2.5) = 0.076$, $g(5) = 0.993$. All four inputs get the right class.

### Training reports a cost of 0. What must be true?

Suppose logistic regression with parameters $\theta_0, \theta_1$ reports $J(\theta_0, \theta_1) = 0$. For each statement, decide true or false. Take the 0 as exact for (a) to (c); (d) asks whether it can be.

**(a)** New rows will be predicted without error. **False.** $J$ looks at the training rows only. A perfect fit on training data can be a sign of [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/).

**(b)** $h_\theta(x^{(i)}) = y^{(i)}$ for every training row. **True.** Every row's cost is 0 or more, so for the mean to be 0, each row's cost must be exactly 0. A row costs 0 only when $h$ equals $y$.

**(c)** $\theta_0$ and $\theta_1$ must both be 0. **False.** If both are 0, then every $h = 0.5$ and $J = 0.693$.

**(d)** $J$ cannot actually be 0. **True for every finite $\theta$.** The sigmoid is then never exactly 0 or exactly 1, so every row costs more than 0, and so does the mean. $J$ comes as close to 0 as you like only when a [boundary splits the classes](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/05-a-line-as-a-classifier/) perfectly, because the weights can then grow without limit while $J$ keeps falling. A computer may then print 0 by rounding.

The answer a marker expects for (d) is "false", because the question itself says that $J = 0$ was reached: write that, and add the reason above.

## Symbols

| Symbol | How to say it, and what it means |
|---|---|
| $h_\theta(x)$, $h$ | "h theta of x": the output, $g(\theta^T x)$, read as the probability of class 1 |
| $\theta^T x$, $z$ | "theta transpose x", "z": the weighted sum. 0 on the boundary |
| $t$ | "t": the threshold on $h$, 0.5 unless said otherwise |
| $m$, $n$ | number of rows, number of features |
| $x^{(i)}$, $y^{(i)}$ | "x i", "y i": features and label of row $i$ |
| $h^{(i)}$ | "h i": the output for row $i$ |
| $J(\theta)$ | "J of theta": the cost, here the mean cross entropy |
| $\ln$ | "natural log": undoes $e$ to a power |
| $\alpha$, $\lambda$ | "alpha": learning rate. "lambda": strength of a penalty |

## What to remember

- Predict 1 when $\theta^T x \ge 0$. The boundary $\theta^T x = 0$ is straight in the features given. Squared features bend it. Another threshold gives a parallel boundary at $\theta^T x = \ln\frac{t}{1-t}$.
- Squared error on a sigmoid is not convex and is flat when the model is surely wrong.
- One row costs $-\ln h$ when $y = 1$ and $-\ln(1 - h)$ when $y = 0$.
- Cross entropy is the mean of these costs, convex in $\theta$. Predicting 0.5 for every row scores 0.693. $J$ is strictly above 0 for every finite $\theta$.
- Next: the slopes of this cost and gradient descent by hand.

## Test yourself

1. $\theta = (-4, 1, 2)$. What is the boundary equation? What class and $h$ does the model give to (1, 1) and (2, 2)?

2. Same model, but now the threshold is 0.9. What is the new boundary? What class does (2, 2) get?

3. Write $\theta$ for a circle of radius 2 around the origin, predicting 1 outside, with features $1, x_1, x_2, x_1^2, x_2^2$.

4. Three rows: $y = 1, h = 0.9$; then $y = 0, h = 0.2$; then $y = 1, h = 0.3$. What is each row's cost, the total, and $J$? Which row is classified wrong at the 0.5 threshold?

5. Give two reasons not to use squared error with a sigmoid.

6. Predicting a salary, or predicting whether a loan is repaid: which cost function for each?

7. Draw from memory both single-row cost curves over $h$, and mark where they cross.

> **Answers.**
> 1. The boundary is $x_1 + 2x_2 = 4$. For (1, 1): $z = -4 + 1 + 2 = -1$, $h = 0.269$, class 0. For (2, 2): $z = -4 + 2 + 4 = 2$, $h = 0.881$, class 1.
> 2. $\ln(0.9/0.1) = \ln 9 = 2.197$, so the boundary is $x_1 + 2x_2 = 6.197$. The point (2, 2) gives $x_1 + 2x_2 = 6$, which is below 6.197: class 0.
> 3. $\theta = (-4, 0, 0, 1, 1)$, or any positive multiple of it. The boundary is $x_1^2 + x_2^2 = 4$.
> 4. Costs: $-\ln 0.9 = 0.105$, $-\ln 0.8 = 0.223$, $-\ln 0.3 = 1.204$. Total: 1.532. $J = 1.532 / 3 = 0.511$. The third row has $h = 0.3 < 0.5$ with $y = 1$, so it is wrong.
> 5. It is not convex, so gradient descent can get stuck in false valleys. And the slope is nearly zero when the model is confident and wrong, so the weights barely update.
> 6. Salary is a number: squared error. Loan repaid is yes or no: cross entropy.
> 7. The curve $-\ln h$ starts very high near $h = 0$ and falls to 0 at $h = 1$. The curve $-\ln(1 - h)$ starts at 0 when $h = 0$ and rises without limit near $h = 1$. They cross at $h = 0.5$, where both equal $\ln 2 = 0.693$.

## Figures

```html figure=straight
<svg viewBox="0 0 300 262" role="img" aria-label="A plane with x1 across and x2 up, from 0 to 4. The straight boundary x1 + x2 = 3 runs from (0, 3) to (3, 0); the side above it is tinted and labelled predict 1. The point (1, 1) has h = 0.269, (1, 2) lies on the line with h = 0.5, and (2, 2) has h = 0.731.">
  <style>.straight-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .straight-side { fill: var(--accent); fill-opacity: 0.07; } .straight-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .straight-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .straight-new { fill: var(--bg); stroke: var(--fg); stroke-width: 2; } .straight-pt { fill: var(--muted); } .straight-dot { fill: var(--accent); }</style>
  <path class="straight-side" d="M48.0 80.0 L213.0 236.0 H268.0 V28.0 H48.0 Z"/>
  <path class="straight-soft" d="M48.0 28.0 V236.0 H268.0"/>
  <path class="straight-hot" d="M48.0 80.0 L213.0 236.0"/>
  <circle class="straight-new" cx="103.0" cy="184.0" r="4"/>
  <circle class="straight-new" cx="103.0" cy="132.0" r="4"/>
  <circle class="straight-new" cx="158.0" cy="132.0" r="4"/>
  <text class="fig-text" x="103.0" y="202.0" text-anchor="middle">h = 0.269</text>
  <text class="fig-text" x="109.0" y="118.0">h = 0.5</text>
  <text class="fig-text" x="168.0" y="136.0">h = 0.731</text>
  <text class="fig-note" x="178.2" y="197.0">x1 + x2 = 3</text>
  <text class="fig-note" x="213.0" y="64.4" text-anchor="middle">predict 1</text>
  <text class="fig-note" x="56.0" y="225.6">predict 0</text>
  <text class="fig-note" x="48.0" y="254.0" text-anchor="middle">0</text>
  <text class="fig-note" x="103.0" y="254.0" text-anchor="middle">1</text>
  <text class="fig-note" x="158.0" y="254.0" text-anchor="middle">2</text>
  <text class="fig-note" x="213.0" y="254.0" text-anchor="middle">3</text>
  <text class="fig-note" x="268.0" y="254.0" text-anchor="middle">4</text>
  <text class="fig-note" x="39.0" y="188.0" text-anchor="end">1</text>
  <text class="fig-note" x="39.0" y="136.0" text-anchor="end">2</text>
  <text class="fig-note" x="39.0" y="84.0" text-anchor="end">3</text>
  <text class="fig-note" x="39.0" y="32.0" text-anchor="end">4</text>
  <text class="fig-note" x="240.5" y="254.0" text-anchor="middle">x1</text>
  <text class="fig-note" x="39.0" y="58.0" text-anchor="end">x2</text>
</svg>
```

```html figure=ring
<svg viewBox="0 0 300 258" role="img" aria-label="A plane with x1 across and x2 up, from -2 to 2. The boundary is a circle of radius 1 around the origin; everything outside it is tinted and labelled predict 1, the inside is predict 0. The origin has h = 0.269, (1, 0) lies on the circle with h = 0.5, and (1, 1) has h = 0.731.">
  <style>.ring-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .ring-side { fill: var(--accent); fill-opacity: 0.07; } .ring-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .ring-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .ring-new { fill: var(--bg); stroke: var(--fg); stroke-width: 2; } .ring-pt { fill: var(--muted); } .ring-dot { fill: var(--accent); }</style>
  <path class="ring-side" fill-rule="evenodd" d="M50.0 16.0 H266.0 V232.0 H50.0 Z M104.0 124.0 a54 54 0 1 0 108 0 a54 54 0 1 0 -108 0 Z"/>
  <path class="ring-soft" d="M50.0 16.0 V232.0 H266.0"/>
  <circle class="ring-hot" cx="158.0" cy="124.0" r="54"/>
  <circle class="ring-new" cx="158.0" cy="124.0" r="4"/>
  <circle class="ring-new" cx="212.0" cy="70.0" r="4"/>
  <circle class="ring-new" cx="212.0" cy="124.0" r="4"/>
  <text class="fig-text" x="158.0" y="142.0" text-anchor="middle">h = 0.269</text>
  <text class="fig-text" x="212.0" y="58.0" text-anchor="middle">h = 0.731</text>
  <text class="fig-text" x="221.0" y="128.0">h = 0.5</text>
  <text class="fig-note" x="158.0" y="97.0" text-anchor="middle">predict 0</text>
  <text class="fig-note" x="58.0" y="37.6">predict 1</text>
  <text class="fig-note" x="50.0" y="250.0" text-anchor="middle">-2</text>
  <text class="fig-note" x="104.0" y="250.0" text-anchor="middle">-1</text>
  <text class="fig-note" x="158.0" y="250.0" text-anchor="middle">0</text>
  <text class="fig-note" x="212.0" y="250.0" text-anchor="middle">1</text>
  <text class="fig-note" x="266.0" y="250.0" text-anchor="middle">2</text>
  <text class="fig-note" x="42.0" y="182.0" text-anchor="end">-1</text>
  <text class="fig-note" x="42.0" y="128.0" text-anchor="end">0</text>
  <text class="fig-note" x="42.0" y="74.0" text-anchor="end">1</text>
  <text class="fig-note" x="42.0" y="20.0" text-anchor="end">2</text>
  <text class="fig-note" x="239.0" y="250.0" text-anchor="middle">x1</text>
  <text class="fig-note" x="42.0" y="47.0" text-anchor="end">x2</text>
</svg>
```

```html figure=shapes
<svg viewBox="0 0 300 332" role="img" aria-label="Two cost curves for the same row, x = 1 and y = 1, against theta from -8 to 8. Top: squared error is flat near 0.5 on the left, then drops, then is flat near 0. Its value at -3, 0.454, lies above the dashed segment from -6 to 0. Bottom: cross entropy falls steadily from 8, with slope -0.998 at -6, and flattens only near 0.">
  <style>.shapes-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .shapes-side { fill: var(--accent); fill-opacity: 0.07; } .shapes-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .shapes-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .shapes-new { fill: var(--bg); stroke: var(--fg); stroke-width: 2; } .shapes-pt { fill: var(--muted); } .shapes-dot { fill: var(--accent); }</style>
  <path class="fig-line" d="M48 140.0 H280 M48.5 40.0 V140.0 M48 290.0 H280 M48.5 190.0 V290.0"/>
  <path class="shapes-old" d="M77.0 40.5 L164.0 115.0"/>
  <path class="shapes-soft" d="M48.0 40.1 L50.9 40.1 L53.8 40.1 L56.7 40.1 L59.6 40.1 L62.5 40.2 L65.4 40.2 L68.3 40.3 L71.2 40.3 L74.1 40.4 L77.0 40.5 L79.9 40.6 L82.8 40.7 L85.7 40.9 L88.6 41.1 L91.5 41.3 L94.4 41.6 L97.3 42.0 L100.2 42.4 L103.1 42.9 L106.0 43.6 L108.9 44.3 L111.8 45.2 L114.7 46.4 L117.6 47.7 L120.5 49.3 L123.4 51.1 L126.3 53.3 L129.2 55.9 L132.1 59.0 L135.0 62.4 L137.9 66.4 L140.8 70.8 L143.7 75.7 L146.6 80.9 L149.5 86.6 L152.4 92.4 L155.3 98.3 L158.2 104.2 L161.1 109.8 L164.0 115.0 L166.9 119.7 L169.8 123.9 L172.7 127.4 L175.6 130.4 L178.5 132.8 L181.4 134.6 L184.3 136.1 L187.2 137.2 L190.1 138.0 L193.0 138.6 L195.9 139.0 L198.8 139.3 L201.7 139.5 L204.6 139.7 L207.5 139.8 L210.4 139.8 L213.3 139.9 L216.2 139.9 L219.1 140.0 L222.0 140.0 L224.9 140.0 L227.8 140.0 L230.7 140.0 L233.6 140.0 L236.5 140.0 L239.4 140.0 L242.3 140.0 L245.2 140.0 L248.1 140.0 L251.0 140.0 L253.9 140.0 L256.8 140.0 L259.7 140.0 L262.6 140.0 L265.5 140.0 L268.4 140.0 L271.3 140.0 L274.2 140.0 L277.1 140.0 L280.0 140.0"/>
  <path class="shapes-hot" d="M48.0 190.0 L50.9 192.5 L53.8 195.0 L56.7 197.5 L59.6 200.0 L62.5 202.5 L65.4 205.0 L68.3 207.5 L71.2 210.0 L74.1 212.5 L77.0 215.0 L79.9 217.5 L82.8 220.0 L85.7 222.4 L88.6 224.9 L91.5 227.4 L94.4 229.9 L97.3 232.4 L100.2 234.8 L103.1 237.3 L106.0 239.8 L108.9 242.2 L111.8 244.7 L114.7 247.1 L117.6 249.5 L120.5 251.9 L123.4 254.3 L126.3 256.6 L129.2 258.9 L132.1 261.2 L135.0 263.4 L137.9 265.6 L140.8 267.7 L143.7 269.7 L146.6 271.7 L149.5 273.6 L152.4 275.4 L155.3 277.0 L158.2 278.6 L161.1 280.0 L164.0 281.3 L166.9 282.5 L169.8 283.6 L172.7 284.5 L175.6 285.4 L178.5 286.1 L181.4 286.7 L184.3 287.2 L187.2 287.7 L190.1 288.1 L193.0 288.4 L195.9 288.7 L198.8 288.9 L201.7 289.1 L204.6 289.3 L207.5 289.4 L210.4 289.5 L213.3 289.6 L216.2 289.7 L219.1 289.7 L222.0 289.8 L224.9 289.8 L227.8 289.8 L230.7 289.9 L233.6 289.9 L236.5 289.9 L239.4 289.9 L242.3 289.9 L245.2 290.0 L248.1 290.0 L251.0 290.0 L253.9 290.0 L256.8 290.0 L259.7 290.0 L262.6 290.0 L265.5 290.0 L268.4 290.0 L271.3 290.0 L274.2 290.0 L277.1 290.0 L280.0 290.0"/>
  <circle class="shapes-pt" cx="77.0" cy="40.5" r="3.5"/>
  <circle class="shapes-pt" cx="120.5" cy="49.3" r="3.5"/>
  <circle class="shapes-pt" cx="164.0" cy="115.0" r="3.5"/>
  <circle class="shapes-dot" cx="77.0" cy="215.0" r="3.5"/>
  <text class="fig-text" x="69.0" y="30.0">slope -0.0025</text>
  <text class="fig-note" x="129.5" y="51.3">0.454</text>
  <text class="fig-note" x="172.0" y="111.0">0.125</text>
  <text class="fig-text" x="87.0" y="213.0">slope -0.998</text>
  <text class="fig-note" x="280.0" y="64.0" text-anchor="end">squared error</text>
  <text class="fig-text" x="280.0" y="240.0" text-anchor="end">cross entropy</text>
  <text class="fig-note" x="39.0" y="144.0" text-anchor="end">0</text>
  <text class="fig-note" x="39.0" y="44.0" text-anchor="end">0.5</text>
  <text class="fig-note" x="39.0" y="294.0" text-anchor="end">0</text>
  <text class="fig-note" x="39.0" y="244.0" text-anchor="end">4</text>
  <text class="fig-note" x="39.0" y="194.0" text-anchor="end">8</text>
  <text class="fig-note" x="77.0" y="308.0" text-anchor="middle">-6</text>
  <text class="fig-note" x="120.5" y="308.0" text-anchor="middle">-3</text>
  <text class="fig-note" x="164.0" y="308.0" text-anchor="middle">0</text>
  <text class="fig-note" x="207.5" y="308.0" text-anchor="middle">3</text>
  <text class="fig-note" x="251.0" y="308.0" text-anchor="middle">6</text>
  <text class="fig-note" x="185.8" y="324.0" text-anchor="middle">theta</text>
  <text class="fig-note" x="77.0" y="158.0" text-anchor="middle">-6</text>
  <text class="fig-note" x="120.5" y="158.0" text-anchor="middle">-3</text>
  <text class="fig-note" x="164.0" y="158.0" text-anchor="middle">0</text>
  <text class="fig-note" x="207.5" y="158.0" text-anchor="middle">3</text>
  <text class="fig-note" x="251.0" y="158.0" text-anchor="middle">6</text>
</svg>
```

```html figure=penalty
<svg viewBox="0 0 300 204" role="img" aria-label="Cost of one row against h from 0 to 1. For y = 1 the solid curve falls from very high near h = 0 through 4.605 at 0.01, 2.303 at 0.1, 1.204 at 0.3 and 0.693 at 0.5 to 0 at h = 1. For y = 0 the dashed curve is its mirror image. They cross at h = 0.5.">
  <style>.penalty-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .penalty-side { fill: var(--accent); fill-opacity: 0.07; } .penalty-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .penalty-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .penalty-new { fill: var(--bg); stroke: var(--fg); stroke-width: 2; } .penalty-pt { fill: var(--muted); } .penalty-dot { fill: var(--accent); }</style>
  <path class="fig-line" d="M48 178.0 H284 M48.5 18.0 V178.0"/>
  <path class="penalty-old" d="M48.0 178.0 L49.5 177.8 L50.9 177.6 L52.4 177.4 L53.9 177.2 L55.3 177.0 L56.8 176.8 L58.2 176.6 L59.7 176.4 L61.2 176.2 L62.6 176.0 L64.1 175.7 L65.6 175.5 L67.0 175.3 L68.5 175.1 L70.0 174.9 L71.4 174.7 L72.9 174.4 L74.4 174.2 L75.8 174.0 L77.3 173.8 L78.7 173.5 L80.2 173.3 L81.7 173.1 L83.1 172.8 L84.6 172.6 L86.1 172.4 L87.5 172.1 L89.0 171.9 L90.5 171.7 L91.9 171.4 L93.4 171.2 L94.8 170.9 L96.3 170.7 L97.8 170.4 L99.2 170.2 L100.7 169.9 L102.2 169.7 L103.6 169.4 L105.1 169.1 L106.6 168.9 L108.0 168.6 L109.5 168.3 L110.9 168.1 L112.4 167.8 L113.9 167.5 L115.3 167.2 L116.8 167.0 L118.3 166.7 L119.7 166.4 L121.2 166.1 L122.7 165.8 L124.1 165.5 L125.6 165.2 L127.1 164.9 L128.5 164.6 L130.0 164.3 L131.4 164.0 L132.9 163.7 L134.4 163.4 L135.8 163.1 L137.3 162.8 L138.8 162.5 L140.2 162.1 L141.7 161.8 L143.2 161.5 L144.6 161.1 L146.1 160.8 L147.5 160.5 L149.0 160.1 L150.5 159.8 L151.9 159.4 L153.4 159.1 L154.9 158.7 L156.3 158.3 L157.8 158.0 L159.3 157.6 L160.7 157.2 L162.2 156.8 L163.7 156.5 L165.1 156.1 L166.6 155.7 L168.0 155.3 L169.5 154.9 L171.0 154.4 L172.4 154.0 L173.9 153.6 L175.4 153.2 L176.8 152.7 L178.3 152.3 L179.8 151.9 L181.2 151.4 L182.7 150.9 L184.1 150.5 L185.6 150.0 L187.1 149.5 L188.5 149.0 L190.0 148.5 L191.5 148.0 L192.9 147.5 L194.4 147.0 L195.9 146.5 L197.3 145.9 L198.8 145.4 L200.2 144.8 L201.7 144.3 L203.2 143.7 L204.6 143.1 L206.1 142.5 L207.6 141.9 L209.0 141.3 L210.5 140.7 L212.0 140.0 L213.4 139.4 L214.9 138.7 L216.4 138.0 L217.8 137.3 L219.3 136.6 L220.7 135.9 L222.2 135.1 L223.7 134.4 L225.1 133.6 L226.6 132.8 L228.1 131.9 L229.5 131.1 L231.0 130.2 L232.5 129.3 L233.9 128.4 L235.4 127.4 L236.8 126.5 L238.3 125.5 L239.8 124.4 L241.2 123.3 L242.7 122.2 L244.2 121.1 L245.6 119.9 L247.1 118.6 L248.6 117.3 L250.0 116.0 L251.5 114.6 L253.0 113.1 L254.4 111.5 L255.9 109.9 L257.3 108.2 L258.8 106.4 L260.3 104.5 L261.7 102.5 L263.2 100.3 L264.7 97.9 L266.1 95.4 L267.6 92.7 L269.1 89.7 L270.5 86.4 L272.0 82.7 L273.4 78.6 L274.9 73.8 L276.4 68.2 L277.8 61.3 L279.3 52.7 L280.8 40.7 L282.2 21.4"/>
  <path class="penalty-hot" d="M49.8 21.4 L51.2 40.7 L52.7 52.7 L54.2 61.3 L55.6 68.2 L57.1 73.8 L58.6 78.6 L60.0 82.7 L61.5 86.4 L62.9 89.7 L64.4 92.7 L65.9 95.4 L67.3 97.9 L68.8 100.3 L70.3 102.5 L71.7 104.5 L73.2 106.4 L74.7 108.2 L76.1 109.9 L77.6 111.5 L79.0 113.1 L80.5 114.6 L82.0 116.0 L83.4 117.3 L84.9 118.6 L86.4 119.9 L87.8 121.1 L89.3 122.2 L90.8 123.3 L92.2 124.4 L93.7 125.5 L95.2 126.5 L96.6 127.4 L98.1 128.4 L99.5 129.3 L101.0 130.2 L102.5 131.1 L103.9 131.9 L105.4 132.8 L106.9 133.6 L108.3 134.4 L109.8 135.1 L111.3 135.9 L112.7 136.6 L114.2 137.3 L115.6 138.0 L117.1 138.7 L118.6 139.4 L120.0 140.0 L121.5 140.7 L123.0 141.3 L124.4 141.9 L125.9 142.5 L127.4 143.1 L128.8 143.7 L130.3 144.3 L131.8 144.8 L133.2 145.4 L134.7 145.9 L136.1 146.5 L137.6 147.0 L139.1 147.5 L140.5 148.0 L142.0 148.5 L143.5 149.0 L144.9 149.5 L146.4 150.0 L147.9 150.5 L149.3 150.9 L150.8 151.4 L152.2 151.9 L153.7 152.3 L155.2 152.7 L156.6 153.2 L158.1 153.6 L159.6 154.0 L161.0 154.4 L162.5 154.9 L164.0 155.3 L165.4 155.7 L166.9 156.1 L168.3 156.5 L169.8 156.8 L171.3 157.2 L172.7 157.6 L174.2 158.0 L175.7 158.3 L177.1 158.7 L178.6 159.1 L180.1 159.4 L181.5 159.8 L183.0 160.1 L184.5 160.5 L185.9 160.8 L187.4 161.1 L188.8 161.5 L190.3 161.8 L191.8 162.1 L193.2 162.5 L194.7 162.8 L196.2 163.1 L197.6 163.4 L199.1 163.7 L200.6 164.0 L202.0 164.3 L203.5 164.6 L204.9 164.9 L206.4 165.2 L207.9 165.5 L209.3 165.8 L210.8 166.1 L212.3 166.4 L213.7 166.7 L215.2 167.0 L216.7 167.2 L218.1 167.5 L219.6 167.8 L221.1 168.1 L222.5 168.3 L224.0 168.6 L225.4 168.9 L226.9 169.1 L228.4 169.4 L229.8 169.7 L231.3 169.9 L232.8 170.2 L234.2 170.4 L235.7 170.7 L237.2 170.9 L238.6 171.2 L240.1 171.4 L241.5 171.7 L243.0 171.9 L244.5 172.1 L245.9 172.4 L247.4 172.6 L248.9 172.8 L250.3 173.1 L251.8 173.3 L253.3 173.5 L254.7 173.8 L256.2 174.0 L257.6 174.2 L259.1 174.4 L260.6 174.7 L262.0 174.9 L263.5 175.1 L265.0 175.3 L266.4 175.5 L267.9 175.7 L269.4 176.0 L270.8 176.2 L272.3 176.4 L273.8 176.6 L275.2 176.8 L276.7 177.0 L278.1 177.2 L279.6 177.4 L281.1 177.6 L282.5 177.8 L284.0 178.0"/>
  <circle class="penalty-dot" cx="50.4" cy="30.6" r="3.5"/>
  <circle class="penalty-dot" cx="71.6" cy="104.3" r="3.5"/>
  <circle class="penalty-dot" cx="118.8" cy="139.5" r="3.5"/>
  <circle class="penalty-dot" cx="166.0" cy="155.8" r="3.5"/>
  <circle class="penalty-dot" cx="213.2" cy="166.6" r="3.5"/>
  <circle class="penalty-dot" cx="260.4" cy="174.6" r="3.5"/>
  <circle class="penalty-dot" cx="281.6" cy="177.7" r="3.5"/>
  <text class="fig-note" x="58.4" y="34.6">4.605</text>
  <text class="fig-note" x="79.6" y="105.3">2.303</text>
  <text class="fig-note" x="124.8" y="134.5">1.204</text>
  <text class="fig-note" x="166.0" y="171.8" text-anchor="middle">0.693</text>
  <text class="fig-text" x="68.5" y="67.6">y = 1: -ln h</text>
  <text class="fig-note" x="267.5" y="46.8" text-anchor="end">y = 0: -ln(1 - h)</text>
  <text class="fig-note" x="39.0" y="182.0" text-anchor="end">0</text>
  <text class="fig-note" x="39.0" y="150.0" text-anchor="end">1</text>
  <text class="fig-note" x="39.0" y="118.0" text-anchor="end">2</text>
  <text class="fig-note" x="39.0" y="86.0" text-anchor="end">3</text>
  <text class="fig-note" x="39.0" y="54.0" text-anchor="end">4</text>
  <text class="fig-note" x="39.0" y="22.0" text-anchor="end">5</text>
  <text class="fig-note" x="48.0" y="196.0" text-anchor="middle">0</text>
  <text class="fig-note" x="166.0" y="196.0" text-anchor="middle">0.5</text>
  <text class="fig-note" x="284.0" y="196.0" text-anchor="middle">1</text>
  <text class="fig-note" x="225.0" y="196.0" text-anchor="middle">h</text>
</svg>
```

```html figure=sixrows
<svg viewBox="0 0 300 208" role="img" aria-label="The costs of the six candidates as bars. Row 1, y = 1, h = 0.80, cost 0.223. Row 2, y = 0, h = 0.40, cost 0.511. Row 3, y = 1, h = 0.75, cost 0.288. Row 4, y = 1, h = 0.95, cost 0.051. Row 5, y = 0, h = 0.35, cost 0.431. Row 6, y = 0, h = 0.40, cost 0.511. An upright line marks the mean, 0.336.">
  <style>.sixrows-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .sixrows-side { fill: var(--accent); fill-opacity: 0.07; } .sixrows-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .sixrows-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .sixrows-new { fill: var(--bg); stroke: var(--fg); stroke-width: 2; } .sixrows-pt { fill: var(--muted); } .sixrows-dot { fill: var(--accent); } .sixrows-line { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="20.0" y="16.0" text-anchor="middle">y</text>
  <text class="fig-note" x="56.0" y="16.0" text-anchor="middle">h</text>
  <text class="fig-note" x="284.0" y="16.0" text-anchor="end">cost</text>
  <path class="sixrows-pt" d="M20 32 L26.5 43 H13.5 Z"/>
  <text class="fig-note" x="56.0" y="42.0" text-anchor="middle">0.80</text>
  <rect class="sixrows-pt" x="80" y="31" width="73.6" height="14" data-value="0.223" data-dim="w"/>
  <text class="fig-note" x="292.0" y="42.0" text-anchor="end">0.223</text>
  <rect class="sixrows-pt" x="14.5" y="58.5" width="11" height="11"/>
  <text class="fig-note" x="56.0" y="68.0" text-anchor="middle">0.40</text>
  <rect class="sixrows-dot" x="80" y="57" width="168.6" height="14" data-value="0.511" data-dim="w"/>
  <text class="fig-text" x="292.0" y="68.0" text-anchor="end">0.511</text>
  <path class="sixrows-pt" d="M20 84 L26.5 95 H13.5 Z"/>
  <text class="fig-note" x="56.0" y="94.0" text-anchor="middle">0.75</text>
  <rect class="sixrows-pt" x="80" y="83" width="94.9" height="14" data-value="0.288" data-dim="w"/>
  <text class="fig-note" x="292.0" y="94.0" text-anchor="end">0.288</text>
  <path class="sixrows-pt" d="M20 110 L26.5 121 H13.5 Z"/>
  <text class="fig-note" x="56.0" y="120.0" text-anchor="middle">0.95</text>
  <rect class="sixrows-pt" x="80" y="109" width="16.9" height="14" data-value="0.051" data-dim="w"/>
  <text class="fig-note" x="292.0" y="120.0" text-anchor="end">0.051</text>
  <rect class="sixrows-pt" x="14.5" y="136.5" width="11" height="11"/>
  <text class="fig-note" x="56.0" y="146.0" text-anchor="middle">0.35</text>
  <rect class="sixrows-pt" x="80" y="135" width="142.2" height="14" data-value="0.431" data-dim="w"/>
  <text class="fig-note" x="292.0" y="146.0" text-anchor="end">0.431</text>
  <rect class="sixrows-pt" x="14.5" y="162.5" width="11" height="11"/>
  <text class="fig-note" x="56.0" y="172.0" text-anchor="middle">0.40</text>
  <rect class="sixrows-dot" x="80" y="161" width="168.6" height="14" data-value="0.511" data-dim="w"/>
  <text class="fig-text" x="292.0" y="172.0" text-anchor="end">0.511</text>
  <path class="sixrows-line" d="M190.8 24 V184"/>
  <text class="fig-text" x="190.8" y="200.0" text-anchor="middle">mean 0.336</text>
</svg>
```
