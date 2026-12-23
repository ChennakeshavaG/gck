---
title: "The sigmoid, the odds and the log odds"
date: 2026-11-28
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "How logistic regression turns a weighted sum into a probability, and what the coefficients really mean."
---

## The problem: a sum that can be anything

In [linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/), the hypothesis $h_\theta(x) = \theta^T x$ computes a weighted sum. That sum, $\theta_0 + \theta_1 x_1 + \dots + \theta_n x_n$, can land anywhere from minus infinity to plus infinity. For regression that is fine: the target, such as a salary, is itself a number, and the sum is the prediction.

For [classification](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/03-classification-and-decision-theory/) the target is a class, not a number. We want a probability between 0 and 1, so we can say how confident the model is before [making a decision at a cut](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/03-classification-and-decision-theory/). When a [straight line was used as a classifier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/05-a-line-as-a-classifier/), it gave outputs like 1.17 and $-0.17$, neither of which is a probability.

Two questions follow. How do we turn the weighted sum into a probability? And once we do, what does the weighted sum mean?

## The sigmoid function

The idea is to keep the weighted sum and add one step after it. Call the sum $z = \theta^T x$. The **sigmoid function**, also called the **logistic function**, squashes any number into the range between 0 and 1:

$$
g(z) = \frac{1}{1 + e^{-z}}
$$

Here $e \approx 2.718$ is the base of the natural logarithm. There is an equivalent form that is sometimes easier to work with:

$$
g(z) = \frac{e^z}{1 + e^z}
$$

You get the second by multiplying the top and bottom of the first by $e^z$, using the fact that $e^{-z} \cdot e^z = 1$.

You have [seen this function before as a basis function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/). It also appears as [the activation inside a single neuron, where its slope is worked out](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/).

```figure
squash
The weighted sum z (dashed) can leave the 0 to 1 band on both sides. The sigmoid of the same z (solid) stays inside it. At z = 2, the sum gives 2 while the sigmoid gives 0.881.
```

**Logistic regression** wraps the sigmoid around the weighted sum:

$$
h_\theta(x) = g(\theta^T x)
  = \frac{1}{1 + e^{-\theta^T x}}
$$

Despite the word "regression" in its name, logistic regression is a [classifier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/). The name has two parts: "regression" because the weighted sum of linear regression is still inside, and "logistic" for the function wrapped around it.

## Walking through the values

To see how the sigmoid behaves, work through a table of inputs.

| $z$ | $e^{-z}$ | $g(z)$ |
| --- | --- | --- |
| -4 | 54.598 | 0.018 |
| -2 | 7.389 | 0.119 |
| -1 | 2.718 | 0.269 |
| 0 | 1 | 0.5 |
| 1 | 0.368 | 0.731 |
| 2 | 0.135 | 0.881 |
| 4 | 0.018 | 0.982 |

Take $z = 1$ by hand: $e^{-1} = 0.368$, so $g(1) = 1 / (1 + 0.368)$, which is $1/1.368 = 0.731$.

```figure
sigmoid
The sigmoid curve, with marked values at z = -4, -2, -1, 0, 1, 2, 4. It crosses 0.5 at z = 0 and approaches but never reaches 0 or 1.
```

A few things to notice:

- When $z$ is large and positive, $e^{-z}$ is near 0, so $g(z)$ is near 1. When $z$ is large and negative, $e^{-z}$ is huge, so $g(z)$ is near 0.
- The output never reaches exactly 0 or 1 for any finite $z$, because $e^{-z}$ is always positive and finite.
- The function always rises: a larger $z$ gives a larger $g(z)$. The order of the rows is preserved.
- Equal steps in $z$ do not produce equal steps in $g$. Going from $z = 0$ to $z = 1$ adds 0.231 to the output, but going from $z = 3$ to $z = 4$ adds only 0.029 (from 0.953 to 0.982). The curve flattens out at both ends.

There is a useful **mirror rule**: $g(-z) = 1 - g(z)$. Check it in the table: $g(-2) = 0.119$ and $1 - g(2) = 1 - 0.881 = 0.119$. The algebra confirms it:

$$
\begin{aligned}
1 - \frac{1}{1+e^{-z}}
  &= \frac{e^{-z}}{1+e^{-z}} \\
  &= \frac{1}{e^z + 1}
\end{aligned}
$$

which is $g(-z)$.

## Reading the output as a probability

The output of logistic regression is interpreted as the probability of class 1, given the features $x$ and parameters $\theta$:

$$
h_\theta(x) = P(y = 1 \mid x;\, \theta)
$$

The [bar](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/) means "given": the probability that $y$ is 1, given $x$. The semicolon before $\theta$ means $\theta$ is a fixed setting of the model, not something we condition on in the probability sense.

Since there are only two classes, the probability of class 0 is the complement:

$$
P(y = 0 \mid x;\, \theta) = 1 - h_\theta(x)
$$

An output of 0.7 means: of many candidates with these features, about 70 in 100 belong to class 1, assuming the model is correct. That last condition matters. Landing between 0 and 1 is not enough to make the number a true probability. A badly trained model also gives numbers between 0 and 1. What makes them meaningful is a model that suits the data and is trained well. Training is the subject of the next post.

### A worked example

Take one feature, CGPA ($x$), with the target "job offered" and coefficients $\theta_0 = -14$, $\theta_1 = 2$. These are the numbers that came from [two bell curves of equal spread, one for each class](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/04-generative-and-discriminative-models/), with both classes equally common. The weighted sum is $z = -14 + 2x$.

| CGPA | $z$ | $h$ |
| --- | --- | --- |
| 6 | -2 | 0.119 |
| 7 | 0 | 0.5 |
| 8 | 2 | 0.881 |
| 9 | 4 | 0.982 |

A CGPA of 7 gives $z = 0$ and therefore $h = 0.5$: the model is undecided. A CGPA of 8 pushes $z$ to 2 and $h$ to 0.881, a strong lean toward "offered". By CGPA 9 the model is at 0.982.

### Is all this done to bring the range down to 0 to 1?

The sigmoid alone does that. The odds and log odds that follow serve a different purpose: they explain what the weighted sum $\theta^T x$ actually means.

## Odds

The **odds** of an event are the probability that it happens divided by the probability that it does not:

$$
\text{odds} = \frac{p}{1 - p}
$$

This is defined whenever $p$ is below 1.

If $p = 0.8$, the odds are $0.8 / 0.2 = 4$, said "4 to 1": for every refusal there are four offers, among candidates like this one. To go back the other way, $p = \text{odds} / (1 + \text{odds})$, so $4 / 5 = 0.8$.

Odds of 1 mean both outcomes are equally likely. Above 1, the event is more likely; below 1, it is less likely. The scale runs from 0 upward with no upper bound.

Notice the lopsidedness. All of "less likely" is squeezed between 0 and 1, while all of "more likely" stretches from 1 to infinity. A probability of 0.8 gives odds of 4, but its mirror, 0.2, gives odds of only 0.25. The two are not placed symmetrically.

## Log odds

The **log odds**, also called the **logit**, fix that lopsidedness by taking the natural logarithm of the odds:

$$
\text{log odds} = \ln \frac{p}{1 - p}
$$

The natural logarithm $\ln$ undoes raising $e$ to a power: $\ln(e^a) = a$, and $\ln 1 = 0$. The log odds are defined for $p$ strictly between 0 and 1.

| $p$ | odds | log odds |
| --- | --- | --- |
| 0.1 | 0.111 | -2.197 |
| 0.2 | 0.25 | -1.386 |
| 0.5 | 1 | 0 |
| 0.7 | 2.333 | 0.847 |
| 0.8 | 4 | 1.386 |
| 0.9 | 9 | 2.197 |
| 0.99 | 99 | 4.595 |

The log odds run from minus infinity to plus infinity, the same range as $\theta^T x$. That is not a coincidence.

Look at the symmetry: $p = 0.2$ and $p = 0.8$ give log odds of $-1.386$ and $1.386$, equal in size and opposite in sign. The reason is that the odds of "no event" are $1/\text{odds}$, and $\ln(1/a) = -\ln a$. What was lopsided on the odds scale is symmetric on the log-odds scale.

```figure
scales
Three number lines showing the same five probabilities on three scales. On the odds line, 0.2 and 0.8 land unevenly around 1. On the log-odds line, they land at equal distances from 0.
```

A note on naming: $p/(1-p)$ is the odds. Some books and slides call it "odds ratio", but an **odds ratio** properly compares two different odds, one divided by the other. We will see one shortly.

## The log odds are the weighted sum

Here is the key connection. If the sigmoid turns $z$ into a probability $p = g(z)$, what happens when you compute the odds of that probability?

Try it yourself before reading on: substitute $p = g(z)$ into $p/(1-p)$ and simplify.

We know $p = \dfrac{1}{1+e^{-z}}$ and, from the mirror rule, $1 - p = \dfrac{e^{-z}}{1+e^{-z}}$. The odds are:

$$
\begin{aligned}
\frac{p}{1-p}
  &= \frac{1/(1+e^{-z})}
          {e^{-z}/(1+e^{-z})} \\
  &= \frac{1}{e^{-z}} = e^z
\end{aligned}
$$

The factor $1 + e^{-z}$ appears in both the numerator and denominator, so it cancels, leaving $e^z$.

Now take the natural log of both sides. Both sides are positive (the odds are always positive, and $e^z$ is always positive), so this is allowed.

$$
\begin{aligned}
\ln \frac{p}{1-p} &= z \\
  &= \theta_0 + \theta_1 x_1 \\
  &\quad + \dots + \theta_n x_n
\end{aligned}
$$

Check it with $z = 2$: $p = 0.881$, so the odds are $0.881 / 0.119 = 7.40$. And $e^2 = 7.389$ (the small difference comes from rounding $p$). The log: $\ln 7.389 = 2 = z$.

This is the central result. The weighted sum $\theta^T x$ is the log odds of class 1. Logistic regression is linear in the log odds, not in the probability. The probability follows the S-curve.

So the sigmoid converts log odds to a probability, and the logit converts a probability to log odds. Each undoes the other.

This is also an assumption of the model: that the true log odds are a weighted sum of the features. That need not hold for real data.

### Why was the log taken?

The logarithm undoes the exponential, recovering $z$ from $e^z$: that is, $\ln(e^z) = z$. We are allowed to take the log of both sides because both sides are positive, and applying the same operation to both sides of an equation preserves it. The log always rises, so the order of the values is kept, though the spacing changes. The natural log fits because the sigmoid uses base $e$. Another base would give the same result times a constant.

## What a coefficient says

Because $\theta^T x$ is the log odds, each coefficient $\theta_j$ has a clean interpretation: increasing $x_j$ by one unit, while all other features stay unchanged, adds $\theta_j$ to the log odds. On the odds scale, that means the odds are multiplied by $e^{\theta_j}$:

$$
\frac{\text{odds after}}
     {\text{odds before}}
  = \frac{e^{z + \theta_j}}{e^{z}}
  = e^{\theta_j}
$$

This ratio of two odds is an odds ratio. When $\theta_j > 0$ the factor is above 1, so the odds rise. When $\theta_j = 0$ the factor is 1 and the feature has no effect. When $\theta_j < 0$ the factor is below 1 and the odds fall.

The intercept $\theta_0$ is the log odds when every feature is 0.

One condition: the other features must be able to stay unchanged. If both $x$ and $x^2$ are features, moving one alone is not possible.

### Checking against the CGPA table

Go back to the CGPA example with $\theta_1 = 2$, so the multiplicative factor is $e^2 = 7.389$.

| CGPA | $z$ | $h$ | odds |
| --- | --- | --- | --- |
| 6 | -2 | 0.119 | 0.135 |
| 7 | 0 | 0.5 | 1 |
| 8 | 2 | 0.881 | 7.389 |
| 9 | 4 | 0.982 | 54.598 |

From CGPA 7 to 8 the odds go from 1 to 7.389: multiplied by 7.389. From CGPA 8 to 9 the odds go from 7.389 to 54.598: again multiplied by 7.389. The factor is the same each time.

But the probability does not rise by a fixed amount. From 7 to 8 it goes from 0.5 to 0.881, a jump of 0.381. From 8 to 9 it goes from 0.881 to 0.982, a jump of only 0.101. This is the S-curve at work: the probability flattens as it nears 1.

More examples with two features and actual numbers come in [week 6](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/02-reading-and-regularizing-logistic-regression/).

### Worked question

How do the coefficients relate to the log odds of the target? Answer in five lines.

> **Answers.**
> 1. $p = P(y = 1 \mid x) = 1/(1 + e^{-z})$ with $z = \theta^T x$
> 2. $1 - p = e^{-z}/(1 + e^{-z})$, so the odds are $p/(1-p) = e^z$
> 3. $\ln \frac{p}{1-p} = z$, and $z = \theta_0 + \theta_1 x_1 + \dots + \theta_n x_n$
> 4. So $\theta_j$ is the change in the log odds for one unit more of $x_j$, others unchanged
> 5. So the odds are multiplied by $e^{\theta_j}$

## The weight sets the steepness

To build intuition for what a weight does to the sigmoid, consider the simplest case: one feature, no constant term, so the model is $g(wx) = 1/(1 + e^{-wx})$.

Before looking at the figure, try to sketch $g(wx)$ for $w = 1$, $w = 10$ and $w = 100$ on the same axes, with $x$ running from $-0.6$ to $0.6$. What do larger weights do to the shape?

| $w$ | at $x = 0.1$ | at $x = 0.5$ |
| --- | --- | --- |
| 1 | 0.525 | 0.622 |
| 10 | 0.731 | 0.993 |
| 100 | 1.000 | 1.000 |

The entries marked 1.000 are not exactly 1: at $x = 0.1$ with $w = 100$, $g(10) = 0.99995$. The sigmoid never actually reaches 1.

All three curves pass through 0.5 at $x = 0$, because $w \times 0 = 0$ regardless of $w$, and $g(0) = 0.5$.

```figure
weights
Three sigmoid curves for w = 1, 10 and 100. With w = 1 the curve is almost a gentle straight line. With w = 10 it is a clear S. With w = 100 it is nearly a step function. All three cross 0.5 at x = 0, and their values at x = 0.1 are marked.
```

The slope at the middle ($x = 0$) is $w/4$: that gives 0.25, 2.5 and 25 for the three weights.

A larger weight makes the model surer, sooner. A row only 0.1 away from the boundary gets a probability of 0.525 with $w = 1$ but nearly 1 with $w = 100$. However, the classes at the 0.5 cut are the same for all three (for any $w > 0$): only the confidence changes, not the boundary.

A negative weight ($w < 0$) flips the curve so it falls instead of rising. A weight of zero ($w = 0$) makes the curve flat at 0.5: the feature has no effect.

Whether a weight counts as "large" depends on the units of the feature. Measuring CGPA out of 10 or out of 100 changes the weight tenfold for the same model.

Why do large weights tend to go with overfitting? The model becomes almost certain even for rows right beside the boundary, where in reality the classes are mixed. It follows the training rows too closely and is confidently wrong on some new ones. A penalty on the weights keeps them small; that comes in [week 6](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-06/02-reading-and-regularizing-logistic-regression/).

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $z$ | "z": the weighted sum $\theta^T x$, the log odds of class 1 |
| $g(z)$ | "g of z": the sigmoid of $z$ |
| $h_\theta(x)$ | "h theta of x": the output of the model, here $g(\theta^T x)$ |
| $P(y{=}1 \mid x;\theta)$ | "the probability that y is 1, given x, with parameters theta" |
| $p$ | "p": short for that probability |
| $\ln$ | "natural log": undoes $e$ to a power |
| $e^{\theta_j}$ | "e to the theta j": what the odds are multiplied by for one unit more of $x_j$ |

## What to remember

- Logistic regression: weighted sum, then the sigmoid. Output strictly between 0 and 1, read as $P(y = 1 \mid x)$.
- Odds $= p/(1-p)$. Log odds $= \ln$ of that.
- Log odds $= \theta^T x$: linear in the log odds, not in the probability.
- One unit more of $x_j$, others unchanged: log odds plus $\theta_j$, odds times $e^{\theta_j}$.
- Larger weights, positive or negative: steeper S, surer model.
- Next: where the answer changes from 0 to 1 (the boundary), and what training makes small (the cost of logistic regression).

## Test yourself

1. If $p = 0.75$, what are the odds and the log odds?

2. If the log odds are 0, what is $p$? And if $z = 0.3$, what is $p$?

3. With $z = -14 + 2x$ and CGPA 6.5: what are $z$, $h$ and the odds? Then at CGPA 7.5: by what factor did the odds change?

4. "A coefficient of 0.7 means one unit more raises the probability by 0.7." What is wrong with this statement?

5. A model gives $h = 0.881$ for a certain row. What does it give for a row whose $z$ has the opposite sign?

6. Which would you use, linear regression or logistic regression, for: (a) next month's salary, (b) whether a loan is repaid? What does $\theta^T x$ mean in each case?

7. Draw from memory $g(wx)$ for $w = 1$, 10 and 100 on one pair of axes. Mark the point all three share.

> **Answers.**
> 1. Odds $= 0.75/0.25 = 3$. Log odds $= \ln 3 = 1.099$.
> 2. Log odds 0 means odds 1, so $p = 0.5$. For $z = 0.3$: $e^{-0.3} = 0.741$, so $p = 1/(1 + 0.741) = 0.574$.
> 3. At CGPA 6.5: $z = -14 + 13 = -1$, $h = 0.269$, odds $= 0.269/0.731 = 0.368$. At CGPA 7.5: $z = 1$, $h = 0.731$, odds $= e^1 = 2.718$. Factor: $2.718 / 0.368 = 7.39 = e^2$.
> 4. It raises the log odds by 0.7, not the probability, with other features unchanged. The odds are multiplied by $e^{0.7} = 2.014$, roughly doubling. The change in probability depends on where the row starts. From $p = 0.5$: odds go from 1 to 2.014, so $p = 2.014/3.014 = 0.668$.
> 5. By the mirror rule, $1 - 0.881 = 0.119$.
> 6. Salary: linear regression, and $\theta^T x$ is the predicted salary. Loan repayment: logistic regression, and $\theta^T x$ is the log odds of repayment.
> 7. The $w = 1$ curve is gentle, almost a straight line; $w = 10$ is a clear S; $w = 100$ is nearly a step. All three share the point $x = 0$, $g = 0.5$.

## Figures

```html figure=squash
<svg viewBox="0 0 300 232" role="img" aria-label="For z from -4 to 4, the sum z itself is a straight line that runs from below 0 to above 1. The sigmoid of z stays inside the band between 0 and 1. At z = 2 the line is at 2 and the sigmoid at 0.881.">
  <style>.squash-pt { fill: var(--muted); } .squash-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .squash-side { fill: var(--accent); fill-opacity: 0.1; } .squash-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .squash-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .squash-strong { fill: none; stroke: var(--fg); stroke-width: 1.5; } .squash-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 2; } .squash-dot { fill: var(--accent); }</style>
  <rect class="squash-side" x="40" y="84.0" width="240" height="30"/>
  <path class="fig-line" d="M40 114.0 H280 M40 84.0 H280 M40.5 20 V208"/>
  <path class="squash-old" d="M70.0 204.0 L250.0 24.0"/>
  <path class="squash-hot" d="M40.0 113.5 L43.0 113.4 L46.0 113.3 L49.0 113.3 L52.0 113.2 L55.0 113.1 L58.0 113.0 L61.0 112.9 L64.0 112.8 L67.0 112.7 L70.0 112.6 L73.0 112.4 L76.0 112.3 L79.0 112.1 L82.0 111.9 L85.0 111.7 L88.0 111.5 L91.0 111.3 L94.0 111.0 L97.0 110.7 L100.0 110.4 L103.0 110.1 L106.0 109.7 L109.0 109.4 L112.0 109.0 L115.0 108.5 L118.0 108.1 L121.0 107.6 L124.0 107.1 L127.0 106.5 L130.0 105.9 L133.0 105.3 L136.0 104.7 L139.0 104.0 L142.0 103.4 L145.0 102.7 L148.0 102.0 L151.0 101.2 L154.0 100.5 L157.0 99.7 L160.0 99.0 L163.0 98.3 L166.0 97.5 L169.0 96.8 L172.0 96.0 L175.0 95.3 L178.0 94.6 L181.0 94.0 L184.0 93.3 L187.0 92.7 L190.0 92.1 L193.0 91.5 L196.0 90.9 L199.0 90.4 L202.0 89.9 L205.0 89.5 L208.0 89.0 L211.0 88.6 L214.0 88.3 L217.0 87.9 L220.0 87.6 L223.0 87.3 L226.0 87.0 L229.0 86.7 L232.0 86.5 L235.0 86.3 L238.0 86.1 L241.0 85.9 L244.0 85.7 L247.0 85.6 L250.0 85.4 L253.0 85.3 L256.0 85.2 L259.0 85.1 L262.0 85.0 L265.0 84.9 L268.0 84.8 L271.0 84.7 L274.0 84.7 L277.0 84.6 L280.0 84.5"/>
  <circle class="squash-pt" cx="220.0" cy="54.0" r="3.5"/>
  <circle class="squash-dot" cx="220.0" cy="87.6" r="3.5"/>
  <text class="fig-note" x="211.0" y="51.0" text-anchor="end">2</text>
  <text class="fig-text" x="220.0" y="104.0" text-anchor="middle">0.881</text>
  <text class="fig-note" x="236.0" y="28.0" text-anchor="end">the sum z</text>
  <text class="fig-text" x="48.0" y="76.0">sigmoid of z</text>
  <text class="fig-note" x="31.0" y="208.0" text-anchor="end">-3</text>
  <text class="fig-note" x="31.0" y="178.0" text-anchor="end">-2</text>
  <text class="fig-note" x="31.0" y="148.0" text-anchor="end">-1</text>
  <text class="fig-note" x="31.0" y="118.0" text-anchor="end">0</text>
  <text class="fig-note" x="31.0" y="88.0" text-anchor="end">1</text>
  <text class="fig-note" x="31.0" y="58.0" text-anchor="end">2</text>
  <text class="fig-note" x="31.0" y="28.0" text-anchor="end">3</text>
  <text class="fig-note" x="40.0" y="224.0" text-anchor="middle">-4</text>
  <text class="fig-note" x="100.0" y="224.0" text-anchor="middle">-2</text>
  <text class="fig-note" x="160.0" y="224.0" text-anchor="middle">0</text>
  <text class="fig-note" x="220.0" y="224.0" text-anchor="middle">2</text>
  <text class="fig-note" x="280.0" y="224.0" text-anchor="middle">4</text>
  <text class="fig-note" x="250.0" y="224.0" text-anchor="middle">z</text>
</svg>
```

```html figure=sigmoid
<svg viewBox="0 0 300 186" role="img" aria-label="The sigmoid g(z), an S-shaped curve rising from near 0 to near 1. Marked points: 0.018 at z = -4, 0.119 at -2, 0.269 at -1, 0.5 at 0, 0.731 at 1, 0.881 at 2, 0.982 at 4.">
  <style>.sigmoid-pt { fill: var(--muted); } .sigmoid-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .sigmoid-side { fill: var(--accent); fill-opacity: 0.1; } .sigmoid-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .sigmoid-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .sigmoid-strong { fill: none; stroke: var(--fg); stroke-width: 1.5; } .sigmoid-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 2; } .sigmoid-dot { fill: var(--accent); }</style>
  <path class="fig-line" d="M40 160.0 H280 M40 40.0 H280 M40.5 32 V160"/>
  <path class="sigmoid-old" d="M40 100.0 H160 V160"/>
  <path class="sigmoid-hot" d="M40.0 159.2 L42.4 159.1 L44.8 159.0 L47.2 158.9 L49.6 158.8 L52.0 158.7 L54.4 158.5 L56.8 158.4 L59.2 158.2 L61.6 158.0 L64.0 157.8 L66.4 157.6 L68.8 157.4 L71.2 157.1 L73.6 156.8 L76.0 156.5 L78.4 156.1 L80.8 155.7 L83.2 155.3 L85.6 154.8 L88.0 154.3 L90.4 153.7 L92.8 153.1 L95.2 152.4 L97.6 151.7 L100.0 150.9 L102.4 150.0 L104.8 149.1 L107.2 148.0 L109.6 146.9 L112.0 145.7 L114.4 144.4 L116.8 143.0 L119.2 141.5 L121.6 139.8 L124.0 138.1 L126.4 136.3 L128.8 134.3 L131.2 132.2 L133.6 130.0 L136.0 127.7 L138.4 125.3 L140.8 122.8 L143.2 120.2 L145.6 117.5 L148.0 114.7 L150.4 111.8 L152.8 108.9 L155.2 106.0 L157.6 103.0 L160.0 100.0 L162.4 97.0 L164.8 94.0 L167.2 91.1 L169.6 88.2 L172.0 85.3 L174.4 82.5 L176.8 79.8 L179.2 77.2 L181.6 74.7 L184.0 72.3 L186.4 70.0 L188.8 67.8 L191.2 65.7 L193.6 63.7 L196.0 61.9 L198.4 60.2 L200.8 58.5 L203.2 57.0 L205.6 55.6 L208.0 54.3 L210.4 53.1 L212.8 52.0 L215.2 50.9 L217.6 50.0 L220.0 49.1 L222.4 48.3 L224.8 47.6 L227.2 46.9 L229.6 46.3 L232.0 45.7 L234.4 45.2 L236.8 44.7 L239.2 44.3 L241.6 43.9 L244.0 43.5 L246.4 43.2 L248.8 42.9 L251.2 42.6 L253.6 42.4 L256.0 42.2 L258.4 42.0 L260.8 41.8 L263.2 41.6 L265.6 41.5 L268.0 41.3 L270.4 41.2 L272.8 41.1 L275.2 41.0 L277.6 40.9 L280.0 40.8"/>
  <circle class="sigmoid-dot" cx="64.0" cy="157.8" r="3.5"/>
  <circle class="sigmoid-dot" cx="112.0" cy="145.7" r="3.5"/>
  <circle class="sigmoid-dot" cx="136.0" cy="127.7" r="3.5"/>
  <circle class="sigmoid-dot" cx="184.0" cy="72.3" r="3.5"/>
  <circle class="sigmoid-dot" cx="208.0" cy="54.3" r="3.5"/>
  <circle class="sigmoid-dot" cx="256.0" cy="42.2" r="3.5"/>
  <circle class="sigmoid-ring" cx="160.0" cy="100.0" r="3.5"/>
  <text class="fig-note" x="58.0" y="150.8" text-anchor="middle">0.018</text>
  <text class="fig-note" x="105.0" y="134.7" text-anchor="end">0.119</text>
  <text class="fig-note" x="129.0" y="117.7" text-anchor="end">0.269</text>
  <text class="fig-note" x="191.0" y="90.3">0.731</text>
  <text class="fig-note" x="215.0" y="73.3">0.881</text>
  <text class="fig-note" x="262.0" y="57.2" text-anchor="middle">0.982</text>
  <text class="fig-text" x="169.0" y="105.0">0.5 at z = 0</text>
  <text class="fig-note" x="31.0" y="164.0" text-anchor="end">0</text>
  <text class="fig-note" x="31.0" y="104.0" text-anchor="end">0.5</text>
  <text class="fig-note" x="31.0" y="44.0" text-anchor="end">1</text>
  <text class="fig-note" x="64.0" y="178.0" text-anchor="middle">-4</text>
  <text class="fig-note" x="112.0" y="178.0" text-anchor="middle">-2</text>
  <text class="fig-note" x="136.0" y="178.0" text-anchor="middle">-1</text>
  <text class="fig-note" x="160.0" y="178.0" text-anchor="middle">0</text>
  <text class="fig-note" x="184.0" y="178.0" text-anchor="middle">1</text>
  <text class="fig-note" x="208.0" y="178.0" text-anchor="middle">2</text>
  <text class="fig-note" x="256.0" y="178.0" text-anchor="middle">4</text>
  <text class="fig-note" x="232.0" y="178.0" text-anchor="middle">z</text>
  <text class="fig-note" x="40.0" y="20.0" text-anchor="middle">g(z)</text>
</svg>
```

```html figure=scales
<svg viewBox="0 0 300 256" role="img" aria-label="Three number lines, one under the other, with the same five chances joined. Probability 0.1, 0.2, 0.5, 0.8, 0.9 become odds 0.11, 0.25, 1, 4, 9, crowded at the left, and log odds -2.20, -1.39, 0, 1.39, 2.20, evenly placed around 0.">
  <style>.scales-pt { fill: var(--muted); } .scales-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .scales-side { fill: var(--accent); fill-opacity: 0.1; } .scales-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .scales-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .scales-strong { fill: none; stroke: var(--fg); stroke-width: 1.5; } .scales-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 2; } .scales-dot { fill: var(--accent); }</style>
  <path class="scales-soft" d="M48 44 H272 M48 39 v10 M272 39 v10 M48 128 H288 M48 123 v10 M12 212 H288"/>
  <path class="scales-old" d="M70.4 44 L50.6 128 L61.1 212"/>
  <path class="scales-old" d="M160.0 44 L71.0 128 L160.0 212"/>
  <path class="scales-old" d="M249.6 44 L255.0 128 L258.9 212"/>
  <path class="scales-hot" d="M92.8 44 L53.8 128 L97.6 212"/>
  <path class="scales-hot" d="M227.2 44 L140.0 128 L222.4 212"/>
  <circle class="scales-pt" cx="70.4" cy="44.0" r="3.5"/>
  <circle class="scales-pt" cx="50.6" cy="128.0" r="3.5"/>
  <circle class="scales-pt" cx="61.1" cy="212.0" r="3.5"/>
  <text class="fig-note" x="65.4" y="34.0" text-anchor="middle">0.1</text>
  <text class="fig-note" x="56.1" y="230.0" text-anchor="middle">-2.20</text>
  <circle class="scales-pt" cx="160.0" cy="44.0" r="3.5"/>
  <circle class="scales-pt" cx="71.0" cy="128.0" r="3.5"/>
  <circle class="scales-pt" cx="160.0" cy="212.0" r="3.5"/>
  <text class="fig-note" x="160.0" y="34.0" text-anchor="middle">0.5</text>
  <text class="fig-note" x="160.0" y="230.0" text-anchor="middle">0</text>
  <circle class="scales-pt" cx="249.6" cy="44.0" r="3.5"/>
  <circle class="scales-pt" cx="255.0" cy="128.0" r="3.5"/>
  <circle class="scales-pt" cx="258.9" cy="212.0" r="3.5"/>
  <text class="fig-note" x="254.6" y="34.0" text-anchor="middle">0.9</text>
  <text class="fig-note" x="263.9" y="230.0" text-anchor="middle">2.20</text>
  <circle class="scales-dot" cx="92.8" cy="44.0" r="3.5"/>
  <circle class="scales-dot" cx="53.8" cy="128.0" r="3.5"/>
  <circle class="scales-dot" cx="97.6" cy="212.0" r="3.5"/>
  <text class="fig-text" x="92.8" y="34.0" text-anchor="middle">0.2</text>
  <text class="fig-text" x="97.6" y="230.0" text-anchor="middle">-1.39</text>
  <circle class="scales-dot" cx="227.2" cy="44.0" r="3.5"/>
  <circle class="scales-dot" cx="140.0" cy="128.0" r="3.5"/>
  <circle class="scales-dot" cx="222.4" cy="212.0" r="3.5"/>
  <text class="fig-text" x="227.2" y="34.0" text-anchor="middle">0.8</text>
  <text class="fig-text" x="222.4" y="230.0" text-anchor="middle">1.39</text>
  <text class="fig-text" x="40.0" y="122.0" text-anchor="end">0.25</text>
  <text class="fig-note" x="40.0" y="143.0" text-anchor="end">0.11</text>
  <text class="fig-note" x="69.0" y="119.0" text-anchor="middle">1</text>
  <text class="fig-text" x="136.0" y="144.0" text-anchor="end">4</text>
  <text class="fig-note" x="248.0" y="144.0" text-anchor="end">9</text>
  <text class="fig-text" x="150.0" y="14.0" text-anchor="middle">probability p</text>
  <text class="fig-text" x="160.0" y="120.0">odds</text>
  <text class="fig-text" x="160.0" y="248.0" text-anchor="middle">log odds</text>
  <text class="fig-note" x="43.0" y="34.0" text-anchor="middle">0</text>
  <text class="fig-note" x="277.0" y="34.0" text-anchor="middle">1</text>
</svg>
```

```html figure=weights
<svg viewBox="0 0 300 188" role="img" aria-label="Three curves g(wx) for x from -0.6 to 0.6, all passing 0.5 at x = 0. With w = 1 the curve is almost a straight, gentle line; with w = 10 an S; with w = 100 nearly a step. At x = 0.1 they give 0.525, 0.731 and 1.000.">
  <style>.weights-pt { fill: var(--muted); } .weights-hot { fill: none; stroke: var(--accent); stroke-width: 2; } .weights-side { fill: var(--accent); fill-opacity: 0.1; } .weights-old { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .weights-soft { fill: none; stroke: var(--muted); stroke-width: 1.5; } .weights-strong { fill: none; stroke: var(--fg); stroke-width: 1.5; } .weights-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 2; } .weights-dot { fill: var(--accent); }</style>
  <path class="fig-line" d="M44 160 H284 M44 40 H284 M44.5 32 V160 M184.0 40 V165"/>
  <path class="weights-old" d="M44.0 117.5 L56.0 115.8 L68.0 114.1 L80.0 112.4 L92.0 110.7 L104.0 108.9 L116.0 107.2 L128.0 105.4 L140.0 103.6 L152.0 101.8 L164.0 100.0 L176.0 98.2 L188.0 96.4 L200.0 94.6 L212.0 92.8 L224.0 91.1 L236.0 89.3 L248.0 87.6 L260.0 85.9 L272.0 84.2 L284.0 82.5"/>
  <path class="weights-strong" d="M44.0 159.7 L47.0 159.7 L50.0 159.6 L53.0 159.5 L56.0 159.5 L59.0 159.4 L62.0 159.3 L65.0 159.2 L68.0 159.0 L71.0 158.9 L74.0 158.7 L77.0 158.5 L80.0 158.2 L83.0 157.9 L86.0 157.6 L89.0 157.2 L92.0 156.8 L95.0 156.3 L98.0 155.7 L101.0 155.1 L104.0 154.3 L107.0 153.4 L110.0 152.4 L113.0 151.3 L116.0 150.0 L119.0 148.6 L122.0 146.9 L125.0 145.1 L128.0 143.0 L131.0 140.7 L134.0 138.1 L137.0 135.3 L140.0 132.2 L143.0 128.9 L146.0 125.3 L149.0 121.5 L152.0 117.5 L155.0 113.3 L158.0 108.9 L161.0 104.5 L164.0 100.0 L167.0 95.5 L170.0 91.1 L173.0 86.7 L176.0 82.5 L179.0 78.5 L182.0 74.7 L185.0 71.1 L188.0 67.8 L191.0 64.7 L194.0 61.9 L197.0 59.3 L200.0 57.0 L203.0 54.9 L206.0 53.1 L209.0 51.4 L212.0 50.0 L215.0 48.7 L218.0 47.6 L221.0 46.6 L224.0 45.7 L227.0 44.9 L230.0 44.3 L233.0 43.7 L236.0 43.2 L239.0 42.8 L242.0 42.4 L245.0 42.1 L248.0 41.8 L251.0 41.5 L254.0 41.3 L257.0 41.1 L260.0 41.0 L263.0 40.8 L266.0 40.7 L269.0 40.6 L272.0 40.5 L275.0 40.5 L278.0 40.4 L281.0 40.3 L284.0 40.3"/>
  <path class="weights-hot" d="M44.0 160.0 L45.0 160.0 L46.0 160.0 L47.0 160.0 L48.0 160.0 L49.0 160.0 L50.0 160.0 L51.0 160.0 L52.0 160.0 L53.0 160.0 L54.0 160.0 L55.0 160.0 L56.0 160.0 L57.0 160.0 L58.0 160.0 L59.0 160.0 L60.0 160.0 L61.0 160.0 L62.0 160.0 L63.0 160.0 L64.0 160.0 L65.0 160.0 L66.0 160.0 L67.0 160.0 L68.0 160.0 L69.0 160.0 L70.0 160.0 L71.0 160.0 L72.0 160.0 L73.0 160.0 L74.0 160.0 L75.0 160.0 L76.0 160.0 L77.0 160.0 L78.0 160.0 L79.0 160.0 L80.0 160.0 L81.0 160.0 L82.0 160.0 L83.0 160.0 L84.0 160.0 L85.0 160.0 L86.0 160.0 L87.0 160.0 L88.0 160.0 L89.0 160.0 L90.0 160.0 L91.0 160.0 L92.0 160.0 L93.0 160.0 L94.0 160.0 L95.0 160.0 L96.0 160.0 L97.0 160.0 L98.0 160.0 L99.0 160.0 L100.0 160.0 L101.0 160.0 L102.0 160.0 L103.0 160.0 L104.0 160.0 L105.0 160.0 L106.0 160.0 L107.0 160.0 L108.0 160.0 L109.0 160.0 L110.0 160.0 L111.0 160.0 L112.0 160.0 L113.0 160.0 L114.0 160.0 L115.0 160.0 L116.0 160.0 L117.0 160.0 L118.0 160.0 L119.0 160.0 L120.0 160.0 L121.0 160.0 L122.0 160.0 L123.0 160.0 L124.0 160.0 L125.0 160.0 L126.0 160.0 L127.0 160.0 L128.0 160.0 L129.0 160.0 L130.0 160.0 L131.0 160.0 L132.0 160.0 L133.0 160.0 L134.0 160.0 L135.0 160.0 L136.0 160.0 L137.0 160.0 L138.0 160.0 L139.0 160.0 L140.0 160.0 L141.0 160.0 L142.0 160.0 L143.0 160.0 L144.0 160.0 L145.0 160.0 L146.0 160.0 L147.0 160.0 L148.0 160.0 L149.0 159.9 L150.0 159.9 L151.0 159.8 L152.0 159.7 L153.0 159.5 L154.0 159.2 L155.0 158.7 L156.0 157.8 L157.0 156.5 L158.0 154.3 L159.0 150.9 L160.0 145.7 L161.0 138.1 L162.0 127.7 L163.0 114.7 L164.0 100.0 L165.0 85.3 L166.0 72.3 L167.0 61.9 L168.0 54.3 L169.0 49.1 L170.0 45.7 L171.0 43.5 L172.0 42.2 L173.0 41.3 L174.0 40.8 L175.0 40.5 L176.0 40.3 L177.0 40.2 L178.0 40.1 L179.0 40.1 L180.0 40.0 L181.0 40.0 L182.0 40.0 L183.0 40.0 L184.0 40.0 L185.0 40.0 L186.0 40.0 L187.0 40.0 L188.0 40.0 L189.0 40.0 L190.0 40.0 L191.0 40.0 L192.0 40.0 L193.0 40.0 L194.0 40.0 L195.0 40.0 L196.0 40.0 L197.0 40.0 L198.0 40.0 L199.0 40.0 L200.0 40.0 L201.0 40.0 L202.0 40.0 L203.0 40.0 L204.0 40.0 L205.0 40.0 L206.0 40.0 L207.0 40.0 L208.0 40.0 L209.0 40.0 L210.0 40.0 L211.0 40.0 L212.0 40.0 L213.0 40.0 L214.0 40.0 L215.0 40.0 L216.0 40.0 L217.0 40.0 L218.0 40.0 L219.0 40.0 L220.0 40.0 L221.0 40.0 L222.0 40.0 L223.0 40.0 L224.0 40.0 L225.0 40.0 L226.0 40.0 L227.0 40.0 L228.0 40.0 L229.0 40.0 L230.0 40.0 L231.0 40.0 L232.0 40.0 L233.0 40.0 L234.0 40.0 L235.0 40.0 L236.0 40.0 L237.0 40.0 L238.0 40.0 L239.0 40.0 L240.0 40.0 L241.0 40.0 L242.0 40.0 L243.0 40.0 L244.0 40.0 L245.0 40.0 L246.0 40.0 L247.0 40.0 L248.0 40.0 L249.0 40.0 L250.0 40.0 L251.0 40.0 L252.0 40.0 L253.0 40.0 L254.0 40.0 L255.0 40.0 L256.0 40.0 L257.0 40.0 L258.0 40.0 L259.0 40.0 L260.0 40.0 L261.0 40.0 L262.0 40.0 L263.0 40.0 L264.0 40.0 L265.0 40.0 L266.0 40.0 L267.0 40.0 L268.0 40.0 L269.0 40.0 L270.0 40.0 L271.0 40.0 L272.0 40.0 L273.0 40.0 L274.0 40.0 L275.0 40.0 L276.0 40.0 L277.0 40.0 L278.0 40.0 L279.0 40.0 L280.0 40.0 L281.0 40.0 L282.0 40.0 L283.0 40.0 L284.0 40.0"/>
  <circle class="weights-ring" cx="184.0" cy="97.0" r="3.5"/>
  <circle class="weights-ring" cx="184.0" cy="72.3" r="3.5"/>
  <circle class="weights-ring" cx="184.0" cy="40.0" r="3.5"/>
  <text class="fig-text" x="186.0" y="30.0">w = 100: 1.000</text>
  <text class="fig-text" x="194.0" y="76.3">w = 10: 0.731</text>
  <text class="fig-note" x="194.0" y="109.6">w = 1: 0.525</text>
  <text class="fig-note" x="35.0" y="164.0" text-anchor="end">0</text>
  <text class="fig-note" x="35.0" y="104.0" text-anchor="end">0.5</text>
  <text class="fig-note" x="35.0" y="44.0" text-anchor="end">1</text>
  <text class="fig-note" x="64.0" y="180.0" text-anchor="middle">-0.5</text>
  <text class="fig-note" x="164.0" y="180.0" text-anchor="middle">0</text>
  <text class="fig-note" x="184.0" y="180.0" text-anchor="middle">0.1</text>
  <text class="fig-note" x="264.0" y="180.0" text-anchor="middle">0.5</text>
  <text class="fig-note" x="224.0" y="180.0" text-anchor="middle">x</text>
  <text class="fig-note" x="44.0" y="20.0" text-anchor="middle">g(wx)</text>
</svg>
```
