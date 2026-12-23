---
title: "Reading a logistic regression, and keeping its weights small"
date: 2026-12-05
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "What a trained logistic regression tells you about one candidate and each feature, and why a penalty on the weights matters."
---

After training a logistic regression you have a list of numbers $\theta$. Two questions follow. What does the model say about one candidate, and about each feature? And what stops those numbers from growing without limit during training?

## Scoring one candidate

Suppose we are predicting job offers. There are two features: $x_1$ is the candidate's CGPA, and $x_2$ is their IQ score divided by 15 (so an IQ of 90 becomes 6). Class 1 means "offered". As in the post before ([gradient descent for logistic regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/01-gradient-descent-for-logistic-regression/)), $m$ is the number of rows, $n$ the number of features, the dummy feature $x_0 = 1$ is always present, and $\theta$ is listed with $\theta_0$ first. The entries $\theta_1, \dots, \theta_n$ are the coefficients, also called the weights. $\theta_0$ is the constant, or intercept.

The model's output is $h = g(\theta^T x)$, the probability of class 1, where the [sigmoid](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/) $g(z) = 1/(1 + e^{-z})$ squashes any number into the range 0 to 1.

Take the weights $\theta = (0.4, 0.3, -0.45)$ as given, and score a candidate with CGPA 5 and IQ 6.

$$
\begin{aligned}
z &= 0.4 + 0.3 \times 5 \\
  &\quad - 0.45 \times 6 \\
  &= 0.4 + 1.5 - 2.7 \\
  &= -0.8
\end{aligned}
$$

$$
h = \frac{1}{1 + e^{0.8}} = 0.310
$$

Because $h$ is below 0.5, the model assigns class 0: no offer. You can tell from the sign of $z$ alone, since the sigmoid crosses 0.5 at $z = 0$.

A common slip is losing the minus sign inside the sigmoid. If you compute $g(0.8)$ instead of $g(-0.8)$, you get 0.690, the opposite answer.

```figure
total
The three parts of z laid end to end, and h on a track from 0 to 1.
```

The constant adds 0.4, CGPA 5 contributes 1.5, and IQ 6 pulls the sum down by 2.7, landing at $z = -0.8$. On the track below, $h = 0.310$ sits to the left of 0.5, on the side of class 0.

What CGPA would change the answer, keeping IQ at 6? The [boundary](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/) is where $z = 0$:

$$
0.3\, x_1 = 2.3, \quad x_1 = 7.67
$$

A word of caution: these weights are just an example. On the [six training rows of the post before](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/01-gradient-descent-for-logistic-regression/), they get only four right (rows 1 and 4, both offered, come out below 0.5).

### Another threshold: a spam filter

The 0.5 threshold is a default, not a law. Consider a spam filter with one feature, the length of the subject line. The constant is $-1.2$ and the coefficient is 0.03. Class 1 means spam. You want to call a message spam only when $h \ge 0.7$, because a false alarm (a real message in the spam folder) costs more than letting one through. Is a subject of length 50 spam?

$$
\begin{aligned}
z &= -1.2 + 0.03 \times 50 \\
  &= 0.3 \\
h &= 0.574
\end{aligned}
$$

Below 0.7: not spam. With the usual 0.5 cut, the same model on the same message would say spam. Same $h$, different answer, because the cut changed.

At what length does $h$ reach 0.7? From the [earlier post on odds and log odds](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/), $z$ is the log odds, so we need $z = \ln(0.7 / 0.3) = 0.847$. Then length $= (0.847 + 1.2) / 0.03 = 68.2$. For the 0.5 cut, $z = 0$ gives length 40.

A higher cut is worth it when a false positive costs more than a miss. The choice of [threshold](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/) is separate from the model.

## What a coefficient means

Recall that the [odds](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/) are $h / (1 - h) = e^z$, and the log odds equal $z$.

When $x_j$ increases by one unit and all other features stay the same, $z$ goes up by $\theta_j$, and the odds are [multiplied by $e^{\theta_j}$](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/).

For CGPA: $e^{0.3} = 1.350$. The odds of an offer go up by 35%.

For IQ: $e^{-0.45} = 0.638$. The odds go down by about 36%. A factor below 1 is a fall. A common slip is to say "odds increase by a factor of 0.638"; a factor under 1 means they decrease.

The negative weight on IQ is a property of these example numbers, not a claim about real job offers.

Before looking at the figure below, try this question: if CGPA goes from 5 to 6 and the odds rise by 35%, does the probability $h$ also go up by 35%?

```figure
factor
Odds of three candidates as bars, with a dashed line at the first candidate's odds.
```

Check: $0.449 \times 1.350 = 0.607$. And $0.449 \times 0.638 = 0.287$ (0.286 from the rounded numbers).

The answer is no. The probability rose by 0.068, from 0.310 to 0.378, about 22% of its old value. The 35% belongs to the odds, not to the probability.

For a jump of several units, the factors multiply. Three more CGPA points: $e^{0.9} = 2.46$, not three times 35%.

The factor $e^{\theta_j}$ is the same wherever the candidate starts. The change in $h$ is not. The quantity $e^{\theta_j}$ is called the odds ratio: the odds after, divided by the odds before.

How to read it in one line: "with IQ unchanged, one more CGPA point multiplies the odds of an offer by 1.35."

This is about what the model says. It is not proof that CGPA causes offers.

### Is a bigger coefficient a more important feature?

Only when the features share one scale.

If IQ were on its raw scale (100, not 6.7), the coefficient would be $-0.45 / 15 = -0.03$ and the factor per raw IQ point would be 0.970. It is the same model with the same predictions, but the coefficient is 15 times smaller.

So [scale the features](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) first. If these two weights came from scaled features, you could compare their sizes without the sign, 0.45 against 0.3. Even then, strongly correlated features share their weight, so a size can mislead.

### Does a large positive coefficient guarantee class 1?

Suppose the features are Age, CGPA, IQ, and Height, and a student says: "the weight $\theta_2$ on CGPA is large and positive, so high-CGPA candidates are always selected." Is that right?

No, and the answer takes three steps.

First, the full log odds are a sum:

$$
\begin{aligned}
\ln\frac{h}{1 - h}
  &= \theta_0 + \theta_1 x_1 \\
  &\quad + \theta_2 x_2 \\
  &\quad + \theta_3 x_3 + \theta_4 x_4
\end{aligned}
$$

Second, a large $\theta_2$ means that more CGPA raises this sum, other features unchanged.

Third, class 1 needs the whole sum to be at least 0. A low constant, or other features contributing negative parts, can keep the sum below 0, so $h < 0.5$.

A small case with the model above: CGPA 9, IQ 8.

$$
\begin{aligned}
z &= 0.4 + 2.7 - 3.6 \\
  &= -0.5
\end{aligned}
$$

$h = 0.378$, no offer.

## Why the weights grow

Take four rows with one feature: $x = -2, -1$ in class 0, and $x = 1, 2$ in class 1. With the constant fixed at 0 (it stays there by symmetry), the model is $h = g(\theta x)$. The line $x = 0$ separates the classes perfectly for any positive $\theta$.

| $\theta$ | $h$ at $x = 1$ | $J$ |
| --- | --- | --- |
| 1 | 0.731 | 0.2201 |
| 2 | 0.881 | 0.0725 |
| 4 | 0.982 | 0.0092 |
| 8 | 0.9997 | 0.0002 |

The cost $J$ is the [cross entropy](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/), averaged over the four rows. Every row is classified correctly at all four weights. Doubling the weight keeps the same boundary but makes the model more sure of each answer, which lowers the cost. While every row is on its right side, it is always cheaper to be surer.

So there is no lowest cost at any finite weight. $J$ falls towards 0 and never arrives.

Here is what gradient descent does, starting from $\theta = 0$ with learning rate $\alpha = 1$ and mean slopes:

| Steps | $\theta$ | $J$ |
| --- | --- | --- |
| 10 | 2.10 | 0.065 |
| 100 | 4.02 | 0.0091 |
| 1,000 | 6.23 | 0.00098 |
| 10,000 | 8.52 | 0.0001 |

The weight keeps climbing, slower and slower, with no end.

In general, with any number of features: whenever some boundary has every training row strictly on its right side, multiplying all of $\theta$ (constant included) by a number above 1 lowers the cost. The word for this situation is **linearly separable** rows.

When classes overlap, a row on the wrong side that the model is sure about costs a great deal, so growth stops at a finite weight. Nearly separable rows also stop, but the final weight can still be very large. And with many features and few rows, the data become separable more easily, even if some of the features are pure noise.

### What is wrong with large weights?

A [steep sigmoid](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/06-the-sigmoid-and-the-log-odds/) is almost certain right beside the boundary. At $x = 0.1$: with $\theta = 1$ the model gives 0.525, with $\theta = 100$ it gives almost 1. A tiny change in a row then flips a sure "no" into a sure "yes".

A model with such weights follows the training rows closely, noise included, and does worse on new rows: this is [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/). Whether a weight counts as "large" depends on the units of the feature.

## Add a penalty

The idea is the same as [ridge](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/) and [lasso](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/) regression: add a charge for the size of the weights to the cost. Let $\mathrm{CE}(\theta)$ be the cross entropy.

$$
\begin{aligned}
\text{L2: } & \mathrm{CE}(\theta)
  + \frac{\lambda}{2}\sum_{j=1}^{n}\theta_j^2 \\
\text{L1: } & \mathrm{CE}(\theta)
  + \lambda\sum_{j=1}^{n}|\theta_j|
\end{aligned}
$$

Only the data-fitting part changed: cross entropy in place of squared error. The penalties are exactly as before. The sum starts at $j = 1$: [the constant $\theta_0$ is not penalised](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/). $\lambda \ge 0$.

L2 (ridge) makes the weights smaller as a group, but in general none of them reaches exactly 0. L1 (lasso), when $\lambda$ is large enough, sets some to exactly 0, so those features drop out of the model.

The gradient descent step with L2 looks like this. Let $s_j$ be the mean slope of the cross entropy for weight $\theta_j$, from the [post before](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/01-gradient-descent-for-logistic-regression/):

$$
\begin{aligned}
s_j &= \frac{1}{m}\sum_{i=1}^{m}
  (h^{(i)} - y^{(i)})\,x_j^{(i)}
\end{aligned}
$$

$$
\begin{aligned}
\theta_0 &\leftarrow \theta_0 - \alpha\, s_0 \\
\theta_j &\leftarrow \theta_j(1 - \alpha\lambda)
  - \alpha\, s_j
\end{aligned}
$$

The second line is for $j \ge 1$, and all updates use the old values of $\theta$. The [factor $(1 - \alpha\lambda)$](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/) shrinks each weight towards 0 before the data-driven step is applied, as long as $\alpha\lambda$ is between 0 and 1.

For L1, the step is

$$
\begin{aligned}
\theta_j &\leftarrow \theta_j - \alpha\, s_j \\
  &\quad - \alpha\lambda\,\mathrm{sign}(\theta_j)
\end{aligned}
$$

where the [sign function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/) gives $+1$, $-1$, or $0$.

Now being surer costs something. Growth stops where the gain in fit equals the charge.

### The same four rows with a penalty

```figure
grow
Weight against steps, with steps on a scale where each mark is ten times the last.
```

| $\lambda$, L2 | $\theta$ | $h$ at $x = 1$ |
| --- | --- | --- |
| 0 | no end | towards 1 |
| 0.025 | 2.28 | 0.907 |
| 0.25 | 1.01 | 0.732 |
| 2.5 | 0.24 | 0.560 |

With no penalty, the weight is still rising after 10,000 steps. With $\lambda = 0.025$ and $\lambda = 0.25$, it levels off after about 100 steps or fewer.

The row for $\lambda = 2.5$ is not in the figure. At $\alpha = 1$, the factor would be $1 - 2.5 = -1.5$, and the weight jumps from side to side, further each time. That value was found with $\alpha = 0.1$ instead.

With L1 on the same rows: $\lambda = 0.025$ gives $\theta = 3.04$, $\lambda = 0.25$ gives 1.01, and from $\lambda = 0.75$ upwards $\theta$ is exactly 0. The threshold 0.75 equals the size of the slope of the cross entropy at $\theta = 0$ (the rule from the [lasso post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/)).

As $\lambda$ grows in the L2 form, the sum of squared weights at the lowest cost never rises, so the model has less room to overfit. Too large, and all weights are near 0, so $h$ is nearly the same constant for every row: underfitting.

At $\lambda = 2.5$, the classes are still right at the 0.5 cut, but the model is unsure of everything.

$\lambda$ is a [hyperparameter](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/), chosen by the score on [validation rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/). A more careful form is covered in the later post of this week on [validation and cross-validation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/04-validation-and-cross-validation/).

### Three ways to write the penalty

Different sources write the L2 penalty differently, so the factor in the step changes. Look at what stands in front of $\sum\theta_j^2$ in the question. Each row below is for a mean cost, with $1/m$ in front of the cross entropy. The first row is the form used in this post.

| In front | Factor |
| --- | --- |
| $\lambda/2$ | $1 - \alpha\lambda$ |
| $\lambda/(2m)$ | $1 - \alpha\lambda/m$ |
| $\lambda$ | $1 - 2\alpha\lambda$ |

To the slope $s_j$ these add $\lambda\theta_j$, $\lambda\theta_j/m$ and $2\lambda\theta_j$, in that order.

Some questions put one $1/m$ in front of everything, penalty included:

$$
\frac{1}{m}\left[\text{total loss} + \frac{\lambda}{2}\sum_{j=1}^{n}\theta_j^2\right]
$$

Multiply it out and it is the second row. If a question gives the update rule and no cost, read the factor from the rule. If it gives neither, state which form you use, then compute.

All three express the same idea. A different $\lambda$ reaches the same model.

### In scikit-learn: C

```python
from sklearn.linear_model import LogisticRegression

model = LogisticRegression(C=1.0)
```

$C$ is the inverse of the penalty strength. A small $C$ means a strong penalty. A large $C$ means a weak one. This is a different name from the `alpha` of `Ridge` and `Lasso`, and it runs in the opposite direction.

Against the L2 form used here: $\lambda = 1/(C\,m)$. This was checked on the four rows: $C = 10, 1, 0.1$ gave $\theta$ of 2.28, 1.01, and 0.24.

The L2 penalty is on by default, with $C = 1$: the default `LogisticRegression` is not a plain logistic regression without regularisation.

So [scale the features](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) first, as for ridge: all weights share one charge.

## Worked example: the NOT gate with a penalty

In the [post before](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/01-gradient-descent-for-logistic-regression/), the NOT gate starts from weights $w = (0, 1)$ with learning rate $\eta = 1$, and has summed slopes 0.231 and 0.731. Now add L2 with $\lambda = 1$. (Here $w$ is $\theta$ and $\eta$ is $\alpha$.)

The form is: total [loss](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/07-the-boundary-and-the-cost-of-logistic-regression/) $+ \frac{\lambda}{2}w_1^2$. The constant is not penalised, so the slope for $w_1$ gains $\lambda w_1 = 1$.

$$
\begin{aligned}
w_0 &= 0 - 0.231 = -0.231 \\
w_1 &= 1 - (0.731 + 1 \times 1) \\
    &= -0.731
\end{aligned}
$$

Without the penalty, $w_1$ was 0.269.

Here $\eta\lambda = 1$, so the factor is $1 - 1 = 0$: the old weight is wiped out in one step. That happens to be lucky, since NOT needs a negative $w_1$.

The new outputs: $h = 0.442$ for input 0 (wanted 1), and $h = 0.276$ for input 1 (wanted 0). The total loss without the penalty part is 1.139, down from 2.006.

If the penalty is $\frac{\lambda}{2m}w_1^2$ instead, with $m = 2$ rows, it adds only $\lambda w_1/m = 0.5$ to the slope:

$$
\begin{aligned}
w_1 &= 1 - (0.731 + 0.5) \\
    &= -0.231
\end{aligned}
$$

So it matters which form you state.

## House prices: diagnosing a model

A classifier predicts whether a house price is above or below the median, with 1,000 rows and 15 features.

| Score | Training, validation |
| --- | --- |
| accuracy | 0.94, 0.70 |
| log loss | 0.15, 0.55 |

Two of the weights are 85 and $-72$. A small change in the training rows moves them a lot.

The issue is [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/), or high variance. The evidence: a gap of 0.24 in accuracy, 0.40 in log loss, and huge unstable weights.

Why it happens: the rows are nearly separable, with several features and noise. The cross entropy keeps falling as the weights grow, and nothing charges for size.

Remedies, with reasons:

- An L2 or L1 penalty, so that growth costs something.
- **[Early stopping](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/)**: stop training where the validation loss starts to rise while the training loss still falls. When training starts from small weights they grow with the steps, so fewer steps means smaller weights.
- More rows: harder to separate by accident.
- Fewer features: less room for noise.

What would not help here: a smaller $\lambda$ (that weakens the penalty), or more features (more room for noise).

### Noise columns and far rows

Consider a data set where the label is whether a house sale is high (1) or low (0), from area and age. A linear regression predicts the price itself, and that price is then compared with the cut between low and high. A [decision tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) is a chain of yes-or-no questions on features.

Data set A: two columns of random noise added. All three models typically do better in training and worse on new rows.

Data set B: far rows added, with area ten times the usual, labels still correct.

| Model | A: noise | B: far |
| --- | --- | --- |
| Linear | affected | strongly |
| Logistic | affected | less |
| Tree, unpruned | strongly | partly |

For noise columns: linear and logistic regression give the noise columns small weights that fit accidents. A penalty reduces this. An unpruned tree keeps splitting, and deep down, with few rows left, a noise column often looks like the best split.

For far rows: a linear regression squares the error, so [a far row pulls the whole line](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/05-a-line-as-a-classifier/). A logistic regression on a far row that is deep on the model's right side has $h$ near 1 or 0, so its cost and slope are almost 0. The condition matters: a far row on the wrong side pulls hard. A tree asks only "above or below this value", so order counts but the size of the gap does not. It may still spend a split on the few far rows.

## The whole exercise: two steps with a strong penalty

Here are the six job rows from the [post before](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/01-gradient-descent-for-logistic-regression/):

| Row | $x_1$, $x_2$ | $y$ |
| --- | --- | --- |
| 1 | 5.5, 6.7 | 1 |
| 2 | 5, 7 | 0 |
| 3 | 8, 6 | 1 |
| 4 | 9, 7 | 1 |
| 5 | 6, 8 | 0 |
| 6 | 7.5, 7.3 | 0 |

Settings: $\alpha = 0.8$, $\theta = (-0.1, 0.2, -0.5)$, $\lambda = 10$, L2 with the $\lambda/2$ form.

The update rules give $\alpha\lambda = 8$, so the factor is $1 - 8 = -7$:

$$
\begin{aligned}
\theta_0 &\leftarrow \theta_0 - 0.8\, s_0 \\
\theta_1 &\leftarrow -7\,\theta_1 - 0.8\, s_1 \\
\theta_2 &\leftarrow -7\,\theta_2 - 0.8\, s_2
\end{aligned}
$$

Before doing any arithmetic, notice the warning sign: a factor outside the range 0 to 1. When the factor's size is above 1, the shrinking part itself makes the weights grow. What do you think a factor of $-7$ will do?

### Step 1

| Row | $z$ | $h$, error |
| --- | --- | --- |
| 1 | $-2.35$ | 0.087, $-0.913$ |
| 2 | $-2.6$ | 0.069, 0.069 |
| 3 | $-1.5$ | 0.182, $-0.818$ |
| 4 | $-1.8$ | 0.142, $-0.858$ |
| 5 | $-2.9$ | 0.052, 0.052 |
| 6 | $-2.25$ | 0.095, 0.095 |

The sums of the unrounded errors times each feature are $-2.372$, $-17.911$, $-15.432$. The means: $-0.395$, $-2.985$, $-2.572$.

$$
\begin{aligned}
\theta_0 &= -0.1 + 0.316 \\
        &= 0.216 \\
\theta_1 &= -1.4 + 2.388 \\
        &= 0.988 \\
\theta_2 &= 3.5 + 2.058 \\
        &= 5.558
\end{aligned}
$$

### Step 2

With those weights, $z$ for each row is 42.9, 44.1, 41.5, 48.0, 50.6, 48.2. Every $h$ is 1 to many decimal places.

The errors are 0 for rows 1, 3, 4 (class 1 with $h = 1$) and 1 for rows 2, 5, 6 (class 0 with $h = 1$). The sums: 3, $5 + 6 + 7.5 = 18.5$, $7 + 8 + 7.3 = 22.3$. The means: 0.5, 3.083, 3.717. The factor $-7$ multiplies the unrounded weights from step 1.

$$
\begin{aligned}
\theta_0 &= 0.216 - 0.4 \\
        &= -0.184 \\
\theta_1 &= -6.917 - 2.467 \\
        &= -9.384 \\
\theta_2 &= -38.903 - 2.973 \\
        &= -41.876
\end{aligned}
$$

### The cost

A shortcut for a row that is surely wrong: when $y = 0$ and $z$ is large, the cost per row is $-\ln(1 - h) \approx z$. When $y = 1$ and $z$ is very negative, the cost is approximately $-z$. A calculator that rounds $h$ to 1 would try to compute $\ln 0$.

After step 1: $(44.06 + 50.61 + 48.20) / 6 = 23.81$. After step 2: rows 1, 3, 4 are wrong, with $z$ values $-332.4$, $-326.5$, $-377.8$: total $1036.7 / 6 = 172.8$.

The penalty part is $5(\theta_1^2 + \theta_2^2)$. At the start: $5 \times 0.29 = 1.45$.

| After step | cross entropy | with penalty |
| --- | --- | --- |
| 0 | 1.054 | 2.504 |
| 1 | 23.81 | 183.1 |
| 2 | 172.8 | 9,381 |

The cost explodes. The steps are far too large.

```figure
boom
Cost with penalty on a scale where each mark is ten times the last, for two learning rates.
```

With learning rate 0.8, the cost rockets upward. With the same $\lambda = 10$ but rate 0.01 (giving factor $1 - 0.1 = 0.9$), the cost falls: 2.50, 1.97, 1.60. One change, the rate, makes the difference.

### What may be read off the result?

The CGPA weight is $-9.384$ after step 2, so $e^{-9.384} = 0.00008$: one more CGPA point would almost wipe out the odds. The arithmetic is right, but the conclusion is worthless, because training has not settled. After step 1 the sign was plus.

The candidate with CGPA 9 and IQ 5:

$$
\begin{aligned}
z &= -0.184 - 84.455 \\
  &\quad - 209.382 \\
  &= -294.0
\end{aligned}
$$

$h$ is about 0: "no offer", with full certainty, from weights that mean nothing. All six rows were also called 0 after step 2, and all six were called 1 after step 1.

The lesson: read coefficients only after the cost has stopped falling.

### Repair

Smaller $\alpha$, [scaled features](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/), smaller $\lambda$. With $\alpha = 0.01$ and $\lambda = 0.1$, the cost with penalty goes 1.068, 0.918, 0.801.

### Is the penalty to blame?

Partly. With no penalty and the same $\alpha = 0.8$: $\theta$ becomes $(0.216, 2.588, 1.558)$, then $(-0.184, 0.122, -1.416)$. The cross entropy goes 1.054, 13.88, 4.285. It jumps too, but less wildly. The candidate gets $z = -6.17$, $h = 0.002$.

With the form $\lambda/(2m)$ and $m = 6$: factor $1 - 8/6 = -0.333$, giving $\theta = (0.216, 2.322, 2.224)$, then $(-0.184, -3.241, -3.715)$. Cross entropy 15.5, then 24.4. Same lesson.

<details class="answers">
<summary>Deeper: the same exercise, one row at a time</summary>

[Stochastic gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/) uses one row per step, with no mean. Take rows 1 through 4 in order (stochastic descent may pick them in any order), no penalty, $\alpha = 0.8$.

The first step uses only row 1: its error is $-0.913$, so $\theta_0 = -0.1 + 0.730 = 0.630$.

| Row used | $\theta$ after | CE, all rows |
| --- | --- | --- |
| 1 | (0.630, 4.217, 4.393) | 29.6 |
| 2 | ($-$0.170, 0.217, $-$1.207) | 3.23 |
| 3 | (0.628, 6.595, 3.577) | 33.9 |
| 4 | unchanged | 33.9 |

Row 4: $h$ is 1 to many decimals, the label is 1, the error is 0, so nothing moves.

The weights jump after every row. The candidate after row 4: $z = 77.9$, $h$ about 1, "yes", where the batch steps said "no". Another sign that nothing has settled.

With the penalty and factor $-7$ at each step: weights reach the thousands after four rows ($\theta_1 = -1138$, $\theta_2 = -3187$).

</details>

## Short questions

**L2 logistic regression overfits. "Decreasing $\lambda$ reduces overfitting": true or false?**

False. A smaller $\lambda$ means a weaker charge, allowing larger weights and more overfitting. Raise $\lambda$.

**Punish large coefficients without setting them to 0: which penalty?**

L2 (ridge). The charge fades as the weight nears 0.

**Choose features by the penalty: which?**

L1 ([lasso](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/)). The steady push means weak features end at exactly 0.

**Parameters or hyperparameters?**

$\theta_0, \dots, \theta_n$ are parameters, learned from the rows. The learning rate $\alpha$, the penalty strength $\lambda$, the number of steps, and the threshold are [hyperparameters](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/), set by a person or by a search on [validation rows](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/).

## Slips to avoid

- Reading $e^{\theta_j}$ as a change in the probability. It is a change in the odds.
- Calling a factor below 1 an increase.
- Comparing coefficient sizes when features are on different scales.
- Penalising $\theta_0$.
- Getting $\lambda$ the wrong way round, or reading $C$ as if it were $\lambda$.
- Reading coefficients before training has settled.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $z$ | "z": the weighted sum $\theta^T x$, the log odds |
| $h$ | "h": the output $g(z)$, probability of class 1 |
| $e^{\theta_j}$ | "e to the theta j": what the odds are multiplied by for one unit more of $x_j$ |
| $\lambda$ | "lambda": strength of the penalty |
| $C$ | "C": scikit-learn's inverse of the strength |
| $\alpha$, $\eta$ | "alpha", "eta": learning rate |
| $s_j$ | "s j": mean slope of the cross entropy for $\theta_j$ |
| $m$, $n$ | number of rows, number of features |

## What to remember

- One candidate: compute $z$, then $h$, then apply the cut. The sign of the whole sum decides the class.
- One unit more of $x_j$, others unchanged: the odds are multiplied by $e^{\theta_j}$. The probability changes by an amount that depends on the starting point.
- Separable rows, no penalty: the cross entropy falls for ever as weights grow. The result is an overconfident model.
- A penalty stops it. L2 shrinks weights, L1 can also set some to exactly 0. Larger $\lambda$ means smaller weights. $C$ runs the other way.
- The step with L2 multiplies each weight by $(1 - \alpha\lambda)$, then applies the usual update. If that factor is outside the range 0 to 1, lower $\alpha$.

## Test yourself

1. $\theta = (-3, 0.5, -0.2)$, row $(4, 2)$. What are $z$, $h$, the odds, and the class at a 0.5 cut? Then $x_1$ goes up by one: what are the new odds and $h$?

2. "The coefficient on years of experience is 0.7: each year adds 70% to the chance of an offer." Find two mistakes.

3. Two rows: $x = 1, y = 1$ and $x = 3, y = 0$. $\theta = (0, 0.5)$, $\alpha = 0.5$, $\lambda = 0.4$, mean slopes, L2 with the $\lambda/2$ form. What is $\theta$ after one step?

4. Training accuracy 1.00, validation accuracy 0.72, and weights are still growing after 10,000 steps. What is happening? Give two repairs.

5. `LogisticRegression(C=100)` overfits. Should you raise or lower $C$?

6. $\alpha = 0.5$, $\lambda = 6$. What is the factor? What will the weights do? What is the largest $\alpha$ that keeps the factor from going below 0?

7. Draw from memory: weight against steps for separable rows, with no penalty and with two penalty strengths.

> **Answers.**
>
> 1. $z = -3 + 2 - 0.4 = -1.4$. $h = 0.198$. Odds $= 0.247$. Class 0. The factor is $e^{0.5} = 1.649$, so the new odds are $0.247 \times 1.649 = 0.407$. New $h = 0.289$.
>
> 2. First, it is about the odds, not the probability ("chance"). Second, $e^{0.7} = 2.01$: the odds roughly double, they do not go up by 70%.
>
> 3. $h$ values: 0.622 and 0.818. Errors: $-0.378$ and 0.818. Means: 0.220 and 1.038. $\theta_0 = 0 - 0.5 \times 0.220 = -0.110$. The factor is $1 - 0.5 \times 0.4 = 0.8$, so $\theta_1 = 0.5 \times 0.8 - 0.519$, which is $-0.119$.
>
> 4. The training rows are separable, so weights grow without end. Overfitting. Repairs: add a penalty (L2 or L1), or use early stopping, or add more rows.
>
> 5. Lower $C$. $C$ is the inverse of the penalty strength, so lowering it strengthens the penalty.
>
> 6. Factor $= 1 - 0.5 \times 6 = 1 - 3 = -2$. The sign flips each step and the size doubles from the shrink part alone: the weights will blow up. Largest $\alpha$ for a factor of at least 0: $1 - \alpha \times 6 = 0$ gives $\alpha = 1/6$.
>
> 7. One curve rising for ever, ever more slowly. Two curves that level off, with the larger $\lambda$ levelling off lower.

## Figures

```html figure=total
<svg viewBox="0 0 300 262" role="img" aria-label="Bars laid end to end: the constant adds 0.4, CGPA 5 adds 1.5, IQ 6 takes away 2.7, and the sum z is -0.8. Below, a track from 0 to 1: h is 0.310, left of 0.5, on the side of answer 0.">
  <style>.total-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .total-bar { fill: var(--accent); } .total-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .total-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .total-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .total-pt { fill: var(--muted); }</style>
  <path class="total-old" d="M180 24 V172"/>
  <text class="fig-note" x="180.0" y="16.0" text-anchor="middle">0</text>
  <text class="fig-note" x="8.0" y="47.0">constant</text>
  <rect class="total-ring" x="180.0" y="34.0" width="18.4" height="18.0"/>
  <text class="fig-note" x="204.4" y="47.0">0.4</text>
  <path class="total-soft" d="M198.4 52 V70"/>
  <text class="fig-note" x="8.0" y="83.0">CGPA 5</text>
  <rect class="total-ring" x="198.4" y="70.0" width="69.0" height="18.0"/>
  <text class="fig-note" x="273.4" y="83.0">1.5</text>
  <path class="total-soft" d="M267.4 88 V106"/>
  <text class="fig-note" x="8.0" y="119.0">IQ 6</text>
  <rect class="total-pt" x="143.2" y="106.0" width="124.2" height="18.0"/>
  <text class="fig-note" x="137.2" y="119.0" text-anchor="end">-2.7</text>
  <path class="total-soft" d="M143.2 124 V142"/>
  <text class="fig-text" x="8.0" y="155.0">sum z</text>
  <rect class="total-bar" x="143.2" y="142.0" width="36.8" height="18.0"/>
  <text class="fig-text" x="186.0" y="155.0">-0.8</text>
  <path class="total-soft" d="M84 214 H280"/>
  <path class="total-soft" d="M84 209 V219"/>
  <text class="fig-note" x="84.0" y="234.0" text-anchor="middle">0</text>
  <path class="total-soft" d="M182.0 209 V219"/>
  <text class="fig-note" x="182.0" y="234.0" text-anchor="middle">0.5</text>
  <path class="total-soft" d="M280 209 V219"/>
  <text class="fig-note" x="280.0" y="234.0" text-anchor="middle">1</text>
  <text class="fig-text" x="8.0" y="218.0">h</text>
  <circle class="total-bar" cx="144.8" cy="214.0" r="5"/>
  <text class="fig-text" x="144.8" y="203.0" text-anchor="middle">0.310</text>
  <text class="fig-note" x="133.0" y="252.0" text-anchor="middle">answer 0</text>
  <text class="fig-note" x="231.0" y="252.0" text-anchor="middle">answer 1</text>
</svg>
```

```html figure=factor
<svg viewBox="0 0 300 162" role="img" aria-label="Bars for the odds of three candidates. CGPA 5 and IQ 6: odds 0.449, h 0.310. One more CGPA point: odds times 1.350, 0.607, h 0.378. One more unit of IQ instead: odds times 0.638, 0.287, h 0.223.">
  <style>.factor-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .factor-bar { fill: var(--accent); } .factor-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .factor-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .factor-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .factor-pt { fill: var(--muted); }</style>
  <text class="fig-note" x="100.0" y="16.0">odds</text>
  <text class="fig-note" x="292.0" y="16.0" text-anchor="end">h</text>
  <text class="fig-text" x="8.0" y="41.0">CGPA 5, IQ 6</text>
  <rect class="factor-pt" x="100" y="26" width="80.9" height="22" data-value="0.4493" data-dim="w"/>
  <text class="fig-text" x="186.9" y="41.0">0.449</text>
  <text class="fig-note" x="292.0" y="41.0" text-anchor="end">0.310</text>
  <text class="fig-note" x="8.0" y="75.0">CGPA 6, IQ 6</text>
  <rect class="factor-bar" x="100" y="60" width="109.2" height="22" data-value="0.6065" data-dim="w"/>
  <text class="fig-text" x="215.2" y="75.0">0.607</text>
  <text class="fig-note" x="292.0" y="75.0" text-anchor="end">0.378</text>
  <text class="fig-note" x="100.0" y="98.0">times 1.350</text>
  <text class="fig-note" x="8.0" y="129.0">CGPA 5, IQ 7</text>
  <rect class="factor-bar" x="100" y="114" width="51.6" height="22" data-value="0.2865" data-dim="w"/>
  <text class="fig-text" x="186.9" y="129.0">0.287</text>
  <text class="fig-note" x="292.0" y="129.0" text-anchor="end">0.223</text>
  <text class="fig-note" x="100.0" y="152.0">times 0.638</text>
  <path class="factor-old" d="M180.9 50 V132"/>
</svg>
```

```html figure=grow
<svg viewBox="0 0 300 225" role="img" aria-label="The weight against the number of steps, steps on a scale where each mark is ten times the last. With no penalty it is 2.10, 4.02, 6.23 and 8.52 after 10, 100, 1,000 and 10,000 steps and still rising. With lambda 0.025 it levels off at 2.28, with lambda 0.25 at 1.01.">
  <style>.grow-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .grow-bar { fill: var(--accent); } .grow-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .grow-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .grow-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .grow-pt { fill: var(--muted); }</style>
  <path class="fig-line" d="M34.5 20 V180.5 H254"/>
  <path class="grow-soft" d="M34.0 166.7 L50.3 163.9 L59.8 162.9 L66.5 162.4 L71.7 162.3 L76.0 162.2 L79.6 162.1 L82.8 162.1 L88.0 162.1 L92.3 162.1 L97.5 162.1 L101.8 162.1 L106.5 162.1 L110.4 162.1 L115.3 162.1 L119.3 162.1 L123.8 162.1 L128.4 162.1 L133.0 162.1 L137.6 162.1 L142.0 162.1 L146.5 162.1 L151.0 162.1 L155.5 162.1 L160.0 162.1 L164.5 162.1 L169.0 162.1 L173.5 162.1 L178.0 162.1 L182.5 162.1 L187.0 162.1 L191.5 162.1 L196.0 162.1 L200.5 162.1 L205.0 162.1 L209.5 162.1 L214.0 162.1 L218.5 162.1 L223.0 162.1 L227.5 162.1 L232.0 162.1 L236.5 162.1 L241.0 162.1 L245.5 162.1 L250.0 162.1"/>
  <text class="fig-note" x="256.0" y="166.1">1.01</text>
  <path class="grow-old" d="M34.0 166.7 L50.3 160.9 L59.8 157.3 L66.5 154.6 L71.7 152.6 L76.0 150.9 L79.6 149.5 L82.8 148.4 L88.0 146.5 L92.3 145.2 L97.5 143.6 L101.8 142.5 L106.5 141.6 L110.4 140.9 L115.3 140.3 L119.3 140.0 L123.8 139.7 L128.4 139.6 L133.0 139.5 L137.6 139.5 L142.0 139.5 L146.5 139.5 L151.0 139.5 L155.5 139.5 L160.0 139.5 L164.5 139.5 L169.0 139.5 L173.5 139.5 L178.0 139.5 L182.5 139.5 L187.0 139.5 L191.5 139.5 L196.0 139.5 L200.5 139.5 L205.0 139.5 L209.5 139.5 L214.0 139.5 L218.5 139.5 L223.0 139.5 L227.5 139.5 L232.0 139.5 L236.5 139.5 L241.0 139.5 L245.5 139.5 L250.0 139.5"/>
  <text class="fig-note" x="256.0" y="143.5">2.28</text>
  <path class="grow-hot" d="M34.0 166.7 L50.3 160.6 L59.8 156.5 L66.5 153.5 L71.7 151.0 L76.0 148.9 L79.6 147.0 L82.8 145.4 L88.0 142.6 L92.3 140.2 L97.5 137.3 L101.8 134.8 L106.5 131.9 L110.4 129.5 L115.3 126.5 L119.3 123.9 L123.8 120.9 L128.4 117.9 L133.0 114.8 L137.6 111.6 L142.0 108.6 L146.5 105.4 L151.0 102.2 L155.5 99.0 L160.0 95.8 L164.5 92.5 L169.0 89.2 L173.5 85.9 L178.0 82.6 L182.5 79.3 L187.0 75.9 L191.5 72.6 L196.0 69.2 L200.5 65.8 L205.0 62.5 L209.5 59.1 L214.0 55.7 L218.5 52.3 L223.0 48.9 L227.5 45.5 L232.0 42.1 L236.5 38.8 L241.0 35.3 L245.5 31.9 L250.0 28.5"/>
  <circle class="grow-bar" cx="88.0" cy="142.6" r="3.5"/>
  <text class="fig-text" x="83.0" y="134.6" text-anchor="end">2.10</text>
  <circle class="grow-bar" cx="142.0" cy="108.6" r="3.5"/>
  <text class="fig-text" x="137.0" y="100.6" text-anchor="end">4.02</text>
  <circle class="grow-bar" cx="196.0" cy="69.2" r="3.5"/>
  <text class="fig-text" x="191.0" y="61.2" text-anchor="end">6.23</text>
  <circle class="grow-bar" cx="250.0" cy="28.5" r="3.5"/>
  <text class="fig-text" x="245.0" y="20.5" text-anchor="end">8.52</text>
  <text class="fig-note" x="175.7" y="125.7" text-anchor="middle">lambda 0.025</text>
  <text class="fig-note" x="175.7" y="177.1" text-anchor="middle">lambda 0.25</text>
  <text class="fig-text" x="203.9" y="91.1">no penalty</text>
  <text class="fig-note" x="27.0" y="184.0" text-anchor="end">0</text>
  <text class="fig-note" x="27.0" y="148.4" text-anchor="end">2</text>
  <text class="fig-note" x="27.0" y="112.9" text-anchor="end">4</text>
  <text class="fig-note" x="27.0" y="77.3" text-anchor="end">6</text>
  <text class="fig-note" x="27.0" y="41.8" text-anchor="end">8</text>
  <text class="fig-note" x="34.0" y="197.0" text-anchor="middle">1</text>
  <text class="fig-note" x="88.0" y="197.0" text-anchor="middle">10</text>
  <text class="fig-note" x="142.0" y="197.0" text-anchor="middle">100</text>
  <text class="fig-note" x="196.0" y="197.0" text-anchor="middle">1,000</text>
  <text class="fig-note" x="250.0" y="197.0" text-anchor="middle">10,000</text>
  <text class="fig-note" x="142.0" y="215.0" text-anchor="middle">steps taken</text>
  <text class="fig-note" x="42.0" y="16.0">weight</text>
</svg>
```

```html figure=boom
<svg viewBox="0 0 300 249" role="img" aria-label="Cost with penalty after 0, 1 and 2 steps, on a scale where each mark is ten times the one below. With rate 0.8 it goes 2.50, 183, 9,381. With rate 0.01 it goes 2.50, 1.97, 1.60.">
  <style>.boom-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .boom-bar { fill: var(--accent); } .boom-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .boom-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .boom-ring { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .boom-pt { fill: var(--muted); }</style>
  <path class="fig-line" d="M52 204.0 H56"/>
  <text class="fig-note" x="49.0" y="208.0" text-anchor="end">1</text>
  <path class="fig-line" d="M52 161.5 H56"/>
  <text class="fig-note" x="49.0" y="165.5" text-anchor="end">10</text>
  <path class="fig-line" d="M52 119.0 H56"/>
  <text class="fig-note" x="49.0" y="123.0" text-anchor="end">100</text>
  <path class="fig-line" d="M52 76.5 H56"/>
  <text class="fig-note" x="49.0" y="80.5" text-anchor="end">1,000</text>
  <path class="fig-line" d="M52 34.0 H56"/>
  <text class="fig-note" x="49.0" y="38.0" text-anchor="end">10,000</text>
  <path class="fig-line" d="M56 34 V204 H250"/>
  <path class="boom-old" d="M70.0 187.1 L153.0 191.5 L236.0 195.3"/>
  <path class="boom-hot" d="M70.0 187.1 L153.0 107.8 L236.0 35.2"/>
  <circle class="boom-ring" cx="153.0" cy="191.5" r="4"/>
  <circle class="boom-ring" cx="236.0" cy="195.3" r="4"/>
  <circle class="boom-bar" cx="70.0" cy="187.1" r="4"/>
  <circle class="boom-bar" cx="153.0" cy="107.8" r="4"/>
  <circle class="boom-bar" cx="236.0" cy="35.2" r="4"/>
  <text class="fig-text" x="80.0" y="202.1" text-anchor="middle">2.50</text>
  <text class="fig-text" x="145.0" y="101.8" text-anchor="end">183</text>
  <text class="fig-text" x="227.0" y="35.2" text-anchor="end">9,381</text>
  <text class="fig-note" x="153.0" y="181.5" text-anchor="middle">1.97</text>
  <text class="fig-note" x="236.0" y="185.3" text-anchor="middle">1.60</text>
  <text class="fig-text" x="204.5" y="97.0">rate 0.8</text>
  <text class="fig-note" x="194.5" y="164.5" text-anchor="middle">rate 0.01</text>
  <text class="fig-note" x="70.0" y="221.0" text-anchor="middle">0</text>
  <text class="fig-note" x="153.0" y="221.0" text-anchor="middle">1</text>
  <text class="fig-note" x="236.0" y="221.0" text-anchor="middle">2</text>
  <text class="fig-note" x="146.0" y="239.0" text-anchor="middle">steps taken</text>
  <text class="fig-note" x="8.0" y="14.0">cost with penalty</text>
</svg>
```
