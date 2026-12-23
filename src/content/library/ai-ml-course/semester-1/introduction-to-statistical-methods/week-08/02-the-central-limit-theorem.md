---
title: "The central limit theorem"
date: 2026-12-19
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Why the sample mean turns normal as n grows, no matter the population's shape."
---

## The missing piece

The [previous post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/) established that the sample mean $\bar X$ is a random variable with centre $\mu_{\bar x} = \mu$ and spread $\sigma_{\bar x} = \frac{\sigma}{\sqrt n}$, for independent draws from any population. Those two rules pin down where the distribution sits and how wide it is.

But centre and spread do not give chances. Suppose customers wait an average of 10 minutes at a help desk, and you sample 40 of them. How likely is a sample mean more than 2 minutes too high? To answer that, you need the **shape** of the distribution of $\bar X$ as well.

In that earlier post, [all 64 possible means](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/) of eight numbers taken two at a time formed a distribution with a single peak, even though the original eight numbers had no clear shape. Does the shape get closer to the [normal curve](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/) as $n$ grows? And does it matter what the population looks like?

## Starting flat

Take a population where every value from 10 to 30 is equally likely: a [uniform distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/). Its mean is $\mu = 20$. Its standard deviation, using the [uniform variance formula](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/) $(b - a)^2 / 12$, is

$$
\sigma = \frac{20}{\sqrt{12}} \approx 5.77
$$

A single value drawn from this population is as likely to land near 10 as near 20. But what about the mean of five values? Before you look at the figure below, think about it: is a sample mean of five values as likely near 10 as near 20?

```figure
narrow
Means from a flat population for sample sizes 1 to 30, all on one axis. The top row, in grey, is the population itself: the mean of one value is just that value. A line with end ticks marks one standard error on each side of 20. The curves are drawn to the same height so only width and shape can be compared.
```

Two things change as $n$ grows. First, the distribution narrows. That part is familiar from the [standard error](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/) $\sigma / \sqrt{n}$. Here are the numbers:

| $n$ | SE |
| --- | --- |
| 1 | 5.77 |
| 2 | 4.08 |
| 5 | 2.58 |
| 10 | 1.83 |
| 20 | 1.29 |
| 30 | 1.05 |

Second, and this is new, the shape becomes a bell. At $n = 2$ it is a triangle, with a sharp corner at the top, clearly not normal. At $n = 5$ it is already very close to a bell curve. The true densities get taller as they get narrower (the area under each curve is always 1), but the figure draws them to the same height so the shape is easier to compare.

Why does the middle fill up? A mean near the edge, say above 28, needs **all** of the draws to land near that edge. With one value, the chance of being above 28 is 1 in 10. With two values, both must be above 26 (if one is lower, even a 30 cannot lift the mean above 28), and the chance drops to 1 in 50. With five values, it falls to about 1 in 3840. A mean near 20, on the other hand, can come about in many ways: high draws make up for low ones, and there are many such combinations. So values pile up in the middle.

## Does the population matter?

Now consider four populations that look nothing alike: one with a [long tail on the right (exponential)](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/), one flat (uniform), one U-shaped (most values near the two ends, few in the middle), and one [normal](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/).

Before the next figure, think about the U-shaped population. Most values cluster near the two ends. If you take the mean of just two values, where do those means pile up?

```figure
shapes
Four populations (long right tail, flat, U-shaped, normal) against sample sizes 1, 2, 5 and 30. Each small picture is stretched to its own width, so only the shape is shown, not the narrowing. A dashed curve shows the normal distribution with the same mean and standard deviation.
```

Walk through each row.

**Long tail on the right.** At $n = 2$ the distribution leans to the left with a tail to the right, echoing the population. At $n = 5$ it is still leaning. By $n = 30$ it is close to the dashed normal curve, with only a slight lean left.

**Flat.** At $n = 2$, a triangle. By $n = 5$, already close to the bell.

**U-shaped.** At $n = 2$, three bumps appear: low with low on the left, high with high on the right, and low with high in the middle, which is the tallest bump because there are the most ways to get it. At $n = 5$ the bumps are still visible. By $n = 30$ the distribution sits on the dashed curve.

**Normal.** It matches the dashed curve at every $n$, even at $n = 1$.

The pattern is clear. Populations that look nothing alike produce one shape of the mean by $n = 30$.

## The central limit theorem

The pattern has a name: the **central limit theorem**, or CLT.

**Conditions.** You draw $n$ values at random, independently, from a single population that has mean $\mu$ and finite standard deviation $\sigma$.

**Result.** For large $n$, the distribution of $\bar X$ is close to normal with mean $\mu$ and variance $\sigma^2 / n$, **whatever the shape of the population**. The approximation gets closer as $n$ grows.

$$
\bar X \approx N\!\left(
  \mu,\;\frac{\sigma^2}{n}
\right)
$$

In this notation, recalled from the [normal distribution post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/), $N(\mu, \sigma^2/n)$ means "normal with mean $\mu$ and variance $\sigma^2/n$." The second number inside the parentheses is the variance, not the standard deviation. The standard deviation of $\bar X$ is the [standard error](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/) $\sigma / \sqrt{n}$. The symbol $\approx$ here reads "is approximately distributed as."

The statement is given without proof, but it helps to notice that it has two parts with different status. The mean $\mu$ and the standard error $\sigma / \sqrt{n}$ are [exact for every $n$](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/). Only the normal **shape** is approximate, and only the shape needs large $n$.

### Independence

The draws must be independent. This holds when you draw with replacement, and very nearly holds when the population is much larger than the sample. A common rule of thumb: the sample should be under 5% of the population.

### Finite standard deviation

The population must have a finite standard deviation. This is true for any population with a smallest and a largest value, and for the [uniform, exponential](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/), [binomial](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/), Poisson, and [normal](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/) distributions.

<details class="answers">
<summary>Deeper: a population with no standard deviation</summary>

A population without a finite standard deviation does exist. The Cauchy distribution has no mean and no standard deviation. The mean of $n$ independent Cauchy values has the same spread as a single value, for every $n$. It never becomes normal.

</details>

### The sum, too

Because $X_1 + \dots + X_n = n\bar X$, the sum of $n$ independent draws is also close to normal for large $n$, with mean $n\mu$ and variance $n\sigma^2$. This is one reason why quantities built from many small independent effects, such as height, tend to follow a [normal distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/).

## How large is large?

The rule of thumb is $n \ge 30$. It comes from experience with many populations, not from a proof. There is no sudden change between 29 and 30.

For a [symmetric](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/) population without far-out values, fewer often suffice. The flat population above was already close at $n = 5$.

For a very [lopsided population](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/), 30 may not be enough. Consider a machine where 2% of parts are faulty. Each part is recorded as 1 (faulty) or 0 (good), so $\mu = 0.02$. In a sample of 30, the chance that no part is faulty is $0.98^{30} \approx 0.55$. Over half of all samples have a mean of exactly 0. That is not a bell.

You do not need to draw the sampling distribution for each problem and check whether it looks bell-shaped. People have done that by experiment, and the rule of thumb comes from there. In practice, look at $n$ and at the shape of the population. One sample gives only one mean, so the picture of all possible means cannot be drawn anyway.

## When the population is normal

If the population itself is [normal](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/) and the draws are independent, $\bar X$ is **exactly** normal for every $n$, even $n = 2$:

$$
\bar X \sim N\!\left(
  \mu,\;\frac{\sigma^2}{n}
\right)
$$

The symbol is $\sim$ ("is distributed as"), not $\approx$. The reason: a sum of independent normal variables is normal, and dividing by a constant $n$ keeps it normal.

Here are two populations side by side (numbers are made up).

**Waiting times at a help desk.** The distribution has a long tail to the right, $\mu = 10$ minutes, $\sigma = 10$ minutes. With $n = 40$: since $40 \ge 30$, $\bar X$ is close to $N(10, 2.5)$, because $100/40 = 2.5$. The standard error is $\sqrt{2.5} \approx 1.58$. With $n = 8$: the mean is still 10 and the standard error is $10/\sqrt{8} \approx 3.54$, but the shape is not normal because $8 < 30$ and the population is [skewed](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/).

**Heights of adults.** Taken as normal, $\mu = 170$ cm, $\sigma = 7$ cm. With $n = 4$: $\bar X$ is exactly $N(170, 12.25)$, because $49/4 = 12.25$. The standard error is 3.5 cm. The small $n$ is fine because the population is normal.

## What the theorem does not say

### It is about $n$, not the number of samples

The theorem is about $n$, the size of **each** sample. It is not about the number of samples. In the [example with 64 means](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/) from the previous post, $n$ was 2, not 64. Taking 1000 samples of size 2 would only show the shape for $n = 2$ more clearly. It would not make it normal.

### The data do not become normal

The theorem says the **mean** becomes approximately normal. The data themselves keep their original shape.

Suppose you collect 1000 waiting times instead of 30. Does their histogram look like a bell?

```figure
waits
Top: a histogram of 1000 single waits from an exponential distribution with mean 10 minutes, highest near 0, with a long tail; two of the 1000 lie beyond 60 and are not drawn. Bottom: a histogram of 1000 means, each the average of 30 waits, forming a narrow bell near 10. Both use the same axis and vertical scale, with bars 1 minute wide. A ring marks the mean.
```

The top histogram shows 1000 single waits drawn from an [exponential distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/) with mean 10 minutes. The shape is a long tail, highest near 0, with two values beyond 60 not drawn. More data would only make this long tail smoother, not turn it into a bell.

The bottom histogram shows 1000 sample means, each computed from 30 waits. It is a narrow bell centred near 10.

Here is the code that produced them:

```python
import random
from statistics import mean, stdev

random.seed(1)

def wait():
    return random.expovariate(1 / 10)   # mean 10, SD 10

singles = [wait() for _ in range(1000)]
means = [mean(wait() for _ in range(30))
         for _ in range(1000)]

print(round(mean(singles), 2), round(stdev(singles), 2))  # 10.41 10.02
print(round(mean(means), 2), round(stdev(means), 2))      # 10.02 1.85
```

The function `expovariate(1 / 10)` takes the rate (one over the mean) and returns one [exponential](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/) wait. The measured standard deviation of the 1000 means is 1.85. Theory predicts $10/\sqrt{30} \approx 1.83$, close to the measured value. Another seed would give slightly different numbers.

### It does not say one sample mean is right

A single mean can still miss $\mu$. The theorem tells you how those misses are spread.

## Which distribution does the mean follow?

### A worked question: binomial population

A population follows a [binomial distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/). A sample of 45 values has mean 10 and standard deviation 2. Does the sample mean also follow a binomial distribution? What about 25 values? And what about 9 values from a normal population?

**45 values.** The mean is not binomial. A [binomial](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/) variable counts successes, so it takes only whole numbers. But a mean of 45 whole numbers can be something like $451/45 \approx 10.02$, which falls between whole numbers.

What it does follow: since $45 \ge 30$, the mean is close to normal. The centre is near 10, and the standard error is about $2/\sqrt{45} \approx 0.30$. The words "near" and "about" matter here: 10 and 2 come from the sample and stand in for the unknown $\mu$ and $\sigma$.

**25 values.** Again not binomial, for the same reason. But $25 < 30$, so the rule of thumb does not apply. You can claim the mean is close to normal only if the population is fairly [symmetric](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/). If so, the standard error is about $2/\sqrt{25} = 0.4$.

<details class="answers">
<summary>Deeper: is this population symmetric?</summary>

Here the numbers suggest the population is fairly symmetric. For a binomial with $m$ trials, the [variance](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/) divided by the mean equals $1 - p$. So $4/10 = 0.4$, giving $p \approx 0.6$, which is near 0.5, and $m \approx 10/0.6 \approx 17$. This is an estimate from one sample, not a proof.

</details>

**9 values from a normal population.** The mean is exactly normal, for any $n$. Its mean is $\mu$, and its standard deviation is $\sigma / \sqrt{9} = \sigma / 3$.

### A second way to answer, from the numbers

Sometimes the solution is approached differently: treat the sample size as the number of trials in a single binomial and check whether the mean and standard deviation fit.

For 45: $p = 10/45 = 2/9$. The standard deviation of a [binomial](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/) with $n = 45$ and $p = 2/9$ would be

$$
\sqrt{45 \times \tfrac{2}{9}
  \times \tfrac{7}{9}}
\approx 2.79
$$

That is not 2, so it does not fit.

For 25: $p = 10/25 = 2/5$. The SD would be

$$
\sqrt{25 \times \tfrac{2}{5}
  \times \tfrac{3}{5}}
\approx 2.45
$$

That is not 2 either. Same conclusion: not binomial.

This approach gives the same answer, but for a weaker reason: the number of values in a sample and the number of trials in a binomial are two different things, both often written $n$. The first argument (the mean falls between whole numbers) works regardless of the numbers.

<details class="answers">
<summary>Deeper: what the sum follows</summary>

If you draw $n$ values independently from a binomial with $m$ trials and the same $p$, the **sum** of the $n$ values is [binomial](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/) with $nm$ trials. The mean is that sum divided by $n$, so it is no longer a count.

</details>

## Choosing the right answer

When a problem asks for the shape of $\bar X$, walk through three questions.

```figure
choose
Three yes-or-no questions in order. Is the population normal? If yes, the mean is exactly normal. If no, is n at least 30? If yes, close to normal. If no, is the population roughly symmetric? If yes, roughly normal. If no, the shape is not known. Answer "no" also when you do not know.
```

The table below summarizes the same logic. It assumes $\sigma$ is known and the draws are independent.

| Population and $n$ | Shape of $\bar X$ | $z$? |
| --- | --- | --- |
| normal, any $n$ | exactly normal | yes |
| not normal or unknown, $n \ge 30$ | close to normal, unless very lopsided | usually yes |
| roughly symmetric, no far-out values, $n < 30$ | roughly normal | with care |
| skewed or unknown, $n < 30$ | not known | no |

The last column says whether you can work out chances for $\bar X$ from the normal curve, with a [$z$ score](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/). How to do that is the subject of the next post, on [probabilities for a sample mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/03-probabilities-for-a-sample-mean/).

In every row, the centre is $\mu$ and the [standard error](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/) is $\sigma / \sqrt{n}$. Those hold for any $n$.

When $\sigma$ is unknown, the sample standard deviation $s$ takes its place. For $n \ge 30$ the approximation still works well. For small $n$ with a normal population, another curve called the [t distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/06-the-t-chi-square-and-f-distributions/) is used instead.

If the shape is not known, or the population is very [lopsided](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/): take a larger sample, or do not use normal probabilities.

## Where it is used in machine learning

Accuracy on a test set is a mean of 0s and 1s, one for each row: 1 if the prediction is correct, 0 otherwise. If the rows are independent, the test set is large, and the accuracy is not very near 0 or 1, then by the CLT, the accuracy from test set to test set is close to normal. That lets you put a plus-or-minus on a reported accuracy, turning a single number into a range.

## Symbols

| Symbol | How to read it |
| --- | --- |
| $n$ | "n", size of each sample |
| $\mu$ | "mu", population mean |
| $\sigma$ | "sigma", population SD |
| $\bar X$ | "X bar", sample mean as a random variable |
| $\bar x$ | "x bar", value for one sample |
| $\frac{\sigma}{\sqrt n}$ | "sigma over root n", standard error of the mean (also $\sigma_{\bar x}$) |
| $N(\mu, \frac{\sigma^2}{n})$ | "normal with mean mu and variance sigma squared over n" |
| $\sim$ | "is distributed as" |
| $\approx$ | before a distribution: "is approximately distributed as" |

## What to remember

- Independent draws, finite SD, large $n$: $\bar X$ is close to $N(\mu, \sigma^2/n)$, whatever the population's shape.
- Rule of thumb: $n \ge 30$. Very lopsided populations need more. Symmetric ones often need fewer.
- Normal population: exactly normal, any $n$.
- $n$ is the size of each sample, not the number of samples.
- The means become normal. The data do not.
- Centre and standard error need no large $n$. Only the shape does.

## Test yourself

1. Incomes in a city have a long tail to the right, mean 40 (thousands), SD 24. Samples of 64 are drawn independently. What is the shape, mean, and SD of the sample mean?

2. Same city, samples of 9. What is still known, and what is not?

3. Find the error: "We asked 5000 people for their income, so by the central limit theorem the incomes are normally distributed."

4. Find the error: "Samples of size 3, but 500 of them, so $n$ is large."

5. Bolt lengths are normal, mean 50 mm, SD 0.6 mm. What distribution does the mean of 4 bolts follow?

6. A population of counts follows a binomial distribution. 36 values are drawn and their mean is taken. Is the mean binomial, normal, or neither?

7. From the previous post: flat population, $n = 5$, standard error 2.58. Which $n$ halves the standard error?

8. Draw from memory: a population with a long right tail, and below it, on the same axis, the distribution of the mean of 30 values.

> **Answers.**
>
> 1. Close to normal ($64 \ge 30$), mean 40, SD $24/8 = 3$. So about $N(40, 9)$.
> 2. Mean 40, SD $24/3 = 8$. Shape not known: $9 < 30$ and the population is skewed.
> 3. The incomes keep their long tail. The theorem is about the **mean** of the 5000, not the 5000 values themselves.
> 4. $n = 3$, the size of each sample. 500 samples only show the $n = 3$ shape more clearly.
> 5. Exactly normal, any $n$. Mean 50, SD $0.6/2 = 0.3$. So $N(50, 0.09)$.
> 6. Not binomial: the mean can fall between whole numbers. Close to normal since $36 \ge 30$, unless the counts are very lopsided.
> 7. Halving the standard error means multiplying $n$ by 4: $4 \times 5 = 20$. Standard error $5.77/\sqrt{20} \approx 1.29$.
> 8. A long-tailed shape on top. Below it, on the same axis, a narrow bell centred at the population mean (not at the population's peak).

## Figures

```html figure=shapes
<svg viewBox="0 0 300 322" role="img" aria-label="A grid of shapes. Rows: a population with a long right tail, a flat one, a U-shaped one and a normal one. Columns: samples of 1, 2, 5 and 30 values. By n = 30 every row is close to the dashed normal curve; the normal row fits it at every n.">
  <style>.shapes-pop { fill: var(--muted); fill-opacity: 0.4; stroke: var(--muted); } .shapes-mean { fill: var(--accent); fill-opacity: 0.45; stroke: var(--accent); } .shapes-bell { fill: none; stroke: var(--fg); stroke-dasharray: 3 2; }</style>
  <text class="fig-note" x="37.5" y="12" text-anchor="middle">n = 1</text>
  <text class="fig-note" x="112.5" y="12" text-anchor="middle">n = 2</text>
  <text class="fig-note" x="187.5" y="12" text-anchor="middle">n = 5</text>
  <text class="fig-text" x="262.5" y="12" text-anchor="middle">n = 30</text>
  <text class="fig-note" x="8" y="30">long tail on the right</text>
  <path class="shapes-pop" d="M8 78 L8 78 L9 78 L10 78 L11 78 L12 78 L13 78 L14 78 L15 78 L16 78 L17 78 L18 78 L19 78 L20 78 L21 78 L22 78 L23 78 L24 78 L25 78 L26 78 L27 78 L28 78 L28.2 78 L28.4 38 L29 40.6 L30 44.4 L31 47.9 L32 51 L33 53.8 L34 56.2 L35 58.5 L36 60.5 L37 62.3 L38 63.9 L39 65.4 L40 66.7 L41 67.8 L42 68.9 L43 69.8 L44 70.6 L45 71.4 L46 72.1 L47 72.7 L48 73.2 L49 73.7 L50 74.2 L51 74.6 L52 74.9 L53 75.2 L54 75.5 L55 75.8 L56 76 L57 76.2 L58 76.4 L59 76.6 L60 76.7 L61 76.8 L62 77 L63 77.1 L64 77.2 L65 77.2 L66 77.3 L67 77.4 L67 78 Z"/>
  <line class="fig-line" x1="8" y1="78" x2="67" y2="78"/>
  <path class="shapes-mean" d="M83 78 L83 78 L84 78 L85 78 L86 78 L87 78 L88 78 L89 78 L90 78 L91 78 L92 78 L93 78 L94 78 L95 78 L96 78 L97 78 L98 78 L99 78 L100 69.3 L101 56.7 L102 47.9 L103 42 L104 38.4 L105 36.5 L106 36 L107 36.5 L108 37.6 L109 39.3 L110 41.3 L111 43.6 L112 45.9 L113 48.3 L114 50.6 L115 52.9 L116 55.1 L117 57.2 L118 59.1 L119 60.9 L120 62.6 L121 64.1 L122 65.6 L123 66.9 L124 68 L125 69.1 L126 70.1 L127 70.9 L128 71.7 L129 72.4 L130 73.1 L131 73.6 L132 74.1 L133 74.6 L134 75 L135 75.3 L136 75.6 L137 75.9 L138 76.2 L139 76.4 L140 76.6 L141 76.8 L142 76.9 L142 78 Z"/>
  <path class="shapes-bell" d="M83 77.8 L84.5 77.7 L86 77.5 L87.5 77.2 L89.1 76.7 L90.6 76.1 L92.1 75.2 L93.6 74.1 L95.1 72.6 L96.6 70.7 L98.1 68.4 L99.6 65.8 L101.2 62.9 L102.7 59.8 L104.2 56.6 L105.7 53.5 L107.2 50.7 L108.7 48.4 L110.2 46.7 L111.7 45.9 L113.3 45.9 L114.8 46.7 L116.3 48.4 L117.8 50.7 L119.3 53.5 L120.8 56.6 L122.3 59.8 L123.8 62.9 L125.4 65.8 L126.9 68.4 L128.4 70.7 L129.9 72.6 L131.4 74.1 L132.9 75.2 L134.4 76.1 L135.9 76.7 L137.5 77.2 L139 77.5 L140.5 77.7 L142 77.8"/>
  <line class="fig-line" x1="83" y1="78" x2="142" y2="78"/>
  <path class="shapes-mean" d="M158 78 L158 78 L159 78 L160 78 L161 78 L162 78 L163 78 L164 78 L165 78 L166 78 L167 78 L168 78 L169 77.7 L170 76.8 L171 75.2 L172 72.8 L173 69.7 L174 66.1 L175 62.2 L176 58.3 L177 54.6 L178 51.2 L179 48.3 L180 46 L181 44.3 L182 43.3 L183 42.8 L184 42.8 L185 43.4 L186 44.3 L187 45.6 L188 47.1 L189 48.8 L190 50.7 L191 52.6 L192 54.6 L193 56.5 L194 58.4 L195 60.2 L196 62 L197 63.6 L198 65.1 L199 66.5 L200 67.8 L201 69 L202 70.1 L203 71 L204 71.9 L205 72.7 L206 73.4 L207 74 L208 74.5 L209 75 L210 75.4 L211 75.8 L212 76.1 L213 76.4 L214 76.6 L215 76.8 L216 77 L217 77.1 L217 78 Z"/>
  <path class="shapes-bell" d="M158 77.8 L159.5 77.7 L161 77.5 L162.5 77.2 L164.1 76.7 L165.6 76.1 L167.1 75.2 L168.6 74.1 L170.1 72.6 L171.6 70.7 L173.1 68.4 L174.6 65.8 L176.2 62.9 L177.7 59.8 L179.2 56.6 L180.7 53.5 L182.2 50.7 L183.7 48.4 L185.2 46.7 L186.7 45.9 L188.3 45.9 L189.8 46.7 L191.3 48.4 L192.8 50.7 L194.3 53.5 L195.8 56.6 L197.3 59.8 L198.8 62.9 L200.4 65.8 L201.9 68.4 L203.4 70.7 L204.9 72.6 L206.4 74.1 L207.9 75.2 L209.4 76.1 L210.9 76.7 L212.5 77.2 L214 77.5 L215.5 77.7 L217 77.8"/>
  <line class="fig-line" x1="158" y1="78" x2="217" y2="78"/>
  <path class="shapes-mean" d="M233 78 L233 78 L234 78 L235 78 L236 77.9 L237 77.8 L238 77.7 L239 77.5 L240 77.2 L241 76.8 L242 76.3 L243 75.5 L244 74.6 L245 73.4 L246 72 L247 70.3 L248 68.3 L249 66.2 L250 63.9 L251 61.4 L252 58.9 L253 56.5 L254 54.1 L255 51.9 L256 49.9 L257 48.3 L258 46.9 L259 46 L260 45.5 L261 45.3 L262 45.6 L263 46.2 L264 47.2 L265 48.5 L266 50 L267 51.6 L268 53.5 L269 55.4 L270 57.3 L271 59.2 L272 61.1 L273 63 L274 64.7 L275 66.3 L276 67.8 L277 69.2 L278 70.4 L279 71.5 L280 72.5 L281 73.4 L282 74.1 L283 74.8 L284 75.3 L285 75.8 L286 76.2 L287 76.5 L288 76.8 L289 77 L290 77.2 L291 77.4 L292 77.5 L292 78 Z"/>
  <path class="shapes-bell" d="M233 77.8 L234.5 77.7 L236 77.5 L237.5 77.2 L239.1 76.7 L240.6 76.1 L242.1 75.2 L243.6 74.1 L245.1 72.6 L246.6 70.7 L248.1 68.4 L249.6 65.8 L251.2 62.9 L252.7 59.8 L254.2 56.6 L255.7 53.5 L257.2 50.7 L258.7 48.4 L260.2 46.7 L261.7 45.9 L263.3 45.9 L264.8 46.7 L266.3 48.4 L267.8 50.7 L269.3 53.5 L270.8 56.6 L272.3 59.8 L273.8 62.9 L275.4 65.8 L276.9 68.4 L278.4 70.7 L279.9 72.6 L281.4 74.1 L282.9 75.2 L284.4 76.1 L285.9 76.7 L287.5 77.2 L289 77.5 L290.5 77.7 L292 77.8"/>
  <line class="fig-line" x1="233" y1="78" x2="292" y2="78"/>
  <text class="fig-note" x="8" y="108">flat</text>
  <path class="shapes-pop" d="M8 156 L8 156 L9 156 L10 156 L11 156 L12 156 L13 156 L14 156 L15 156 L16 156 L17 156 L18 156 L19 156 L20 156 L21 156 L21.4 156 L21.6 132 L22 132 L23 132 L24 132 L25 132 L26 132 L27 132 L28 132 L29 132 L30 132 L31 132 L32 132 L33 132 L34 132 L35 132 L36 132 L37 132 L38 132 L39 132 L40 132 L41 132 L42 132 L43 132 L44 132 L45 132 L46 132 L47 132 L48 132 L49 132 L50 132 L51 132 L52 132 L53 132 L53.4 132 L53.6 156 L54 156 L55 156 L56 156 L57 156 L58 156 L59 156 L60 156 L61 156 L62 156 L63 156 L64 156 L65 156 L66 156 L67 156 L67 156 Z"/>
  <line class="fig-line" x1="8" y1="156" x2="67" y2="156"/>
  <path class="shapes-mean" d="M83 156 L83 156 L84 156 L85 156 L86 156 L87 156 L88 156 L89 156 L90 155.8 L91 154 L92 152.1 L93 150.3 L94 148.4 L95 146.5 L96 144.7 L97 142.8 L98 141 L99 139.1 L100 137.2 L101 135.4 L102 133.5 L103 131.7 L104 129.8 L105 127.9 L106 126.1 L107 124.2 L108 122.4 L109 120.5 L110 118.6 L111 116.8 L112 114.9 L113 114.9 L114 116.8 L115 118.6 L116 120.5 L117 122.4 L118 124.2 L119 126.1 L120 127.9 L121 129.8 L122 131.7 L123 133.5 L124 135.4 L125 137.2 L126 139.1 L127 141 L128 142.8 L129 144.7 L130 146.5 L131 148.4 L132 150.3 L133 152.1 L134 154 L135 155.8 L136 156 L137 156 L138 156 L139 156 L140 156 L141 156 L142 156 L142 156 Z"/>
  <path class="shapes-bell" d="M83 155.8 L84.5 155.6 L86 155.3 L87.5 154.9 L89.1 154.4 L90.6 153.6 L92.1 152.5 L93.6 151 L95.1 149.1 L96.6 146.7 L98.1 143.8 L99.6 140.5 L101.2 136.8 L102.7 132.8 L104.2 128.7 L105.7 124.8 L107.2 121.2 L108.7 118.3 L110.2 116.2 L111.7 115.1 L113.3 115.1 L114.8 116.2 L116.3 118.3 L117.8 121.2 L119.3 124.8 L120.8 128.7 L122.3 132.8 L123.8 136.8 L125.4 140.5 L126.9 143.8 L128.4 146.7 L129.9 149.1 L131.4 151 L132.9 152.5 L134.4 153.6 L135.9 154.4 L137.5 154.9 L139 155.3 L140.5 155.6 L142 155.8"/>
  <line class="fig-line" x1="83" y1="156" x2="142" y2="156"/>
  <path class="shapes-mean" d="M158 156 L158 155.9 L159 155.8 L160 155.7 L161 155.5 L162 155.3 L163 155 L164 154.5 L165 154 L166 153.3 L167 152.4 L168 151.4 L169 150.2 L170 148.8 L171 147.1 L172 145.3 L173 143.3 L174 141.1 L175 138.8 L176 136.4 L177 133.9 L178 131.4 L179 128.8 L180 126.4 L181 124.1 L182 122 L183 120.2 L184 118.7 L185 117.5 L186 116.7 L187 116.3 L188 116.3 L189 116.7 L190 117.5 L191 118.7 L192 120.2 L193 122 L194 124.1 L195 126.4 L196 128.8 L197 131.4 L198 133.9 L199 136.4 L200 138.8 L201 141.1 L202 143.3 L203 145.3 L204 147.1 L205 148.8 L206 150.2 L207 151.4 L208 152.4 L209 153.3 L210 154 L211 154.5 L212 155 L213 155.3 L214 155.5 L215 155.7 L216 155.8 L217 155.9 L217 156 Z"/>
  <path class="shapes-bell" d="M158 155.8 L159.5 155.6 L161 155.3 L162.5 154.9 L164.1 154.4 L165.6 153.6 L167.1 152.5 L168.6 151 L170.1 149.1 L171.6 146.7 L173.1 143.8 L174.6 140.5 L176.2 136.8 L177.7 132.8 L179.2 128.7 L180.7 124.8 L182.2 121.2 L183.7 118.3 L185.2 116.2 L186.7 115.1 L188.3 115.1 L189.8 116.2 L191.3 118.3 L192.8 121.2 L194.3 124.8 L195.8 128.7 L197.3 132.8 L198.8 136.8 L200.4 140.5 L201.9 143.8 L203.4 146.7 L204.9 149.1 L206.4 151 L207.9 152.5 L209.4 153.6 L210.9 154.4 L212.5 154.9 L214 155.3 L215.5 155.6 L217 155.8"/>
  <line class="fig-line" x1="158" y1="156" x2="217" y2="156"/>
  <path class="shapes-mean" d="M233 156 L233 155.8 L234 155.7 L235 155.5 L236 155.4 L237 155.1 L238 154.8 L239 154.4 L240 153.9 L241 153.3 L242 152.5 L243 151.6 L244 150.5 L245 149.2 L246 147.6 L247 145.9 L248 144 L249 141.8 L250 139.5 L251 137 L252 134.4 L253 131.8 L254 129.1 L255 126.5 L256 124 L257 121.7 L258 119.7 L259 117.9 L260 116.6 L261 115.7 L262 115.2 L263 115.2 L264 115.7 L265 116.6 L266 117.9 L267 119.7 L268 121.7 L269 124 L270 126.5 L271 129.1 L272 131.8 L273 134.4 L274 137 L275 139.5 L276 141.8 L277 144 L278 145.9 L279 147.6 L280 149.2 L281 150.5 L282 151.6 L283 152.5 L284 153.3 L285 153.9 L286 154.4 L287 154.8 L288 155.1 L289 155.4 L290 155.5 L291 155.7 L292 155.8 L292 156 Z"/>
  <path class="shapes-bell" d="M233 155.8 L234.5 155.6 L236 155.3 L237.5 154.9 L239.1 154.4 L240.6 153.6 L242.1 152.5 L243.6 151 L245.1 149.1 L246.6 146.7 L248.1 143.8 L249.6 140.5 L251.2 136.8 L252.7 132.8 L254.2 128.7 L255.7 124.8 L257.2 121.2 L258.7 118.3 L260.2 116.2 L261.7 115.1 L263.3 115.1 L264.8 116.2 L266.3 118.3 L267.8 121.2 L269.3 124.8 L270.8 128.7 L272.3 132.8 L273.8 136.8 L275.4 140.5 L276.9 143.8 L278.4 146.7 L279.9 149.1 L281.4 151 L282.9 152.5 L284.4 153.6 L285.9 154.4 L287.5 154.9 L289 155.3 L290.5 155.6 L292 155.8"/>
  <line class="fig-line" x1="233" y1="156" x2="292" y2="156"/>
  <text class="fig-note" x="8" y="186">U-shaped</text>
  <path class="shapes-pop" d="M8 234 L8 234 L9 234 L10 234 L11 234 L12 234 L13 234 L14 234 L15 234 L16 234 L17 234 L18 234 L19 234 L20 234 L21 234 L22 234 L23 234 L24 234 L25 234 L25.5 234 L25.7 194 L26 196 L27 202.3 L28 208.1 L29 213.2 L30 217.8 L31 221.9 L32 225.3 L33 228.2 L34 230.5 L35 232.2 L36 233.4 L37 233.9 L38 233.9 L39 233.4 L40 232.2 L41 230.5 L42 228.2 L43 225.3 L44 221.9 L45 217.8 L46 213.2 L47 208.1 L48 202.3 L49 196 L49.3 194 L49.5 234 L50 234 L51 234 L52 234 L53 234 L54 234 L55 234 L56 234 L57 234 L58 234 L59 234 L60 234 L61 234 L62 234 L63 234 L64 234 L65 234 L66 234 L67 234 L67 234 Z"/>
  <line class="fig-line" x1="8" y1="234" x2="67" y2="234"/>
  <path class="shapes-mean" d="M83 234 L83 234 L84 234 L85 234 L86 234 L87 234 L88 234 L89 234 L90 234 L91 234 L92 234 L93 234 L94 234 L95 234 L96 230.2 L97 222.1 L98 218.3 L99 217.5 L100 218.8 L101 221.4 L102 224.6 L103 227.7 L104 230.3 L105 231.9 L106 232.3 L107 231.1 L108 228.3 L109 223.6 L110 217 L111 208.5 L112 198 L113 198 L114 208.5 L115 217 L116 223.6 L117 228.3 L118 231.1 L119 232.3 L120 231.9 L121 230.3 L122 227.7 L123 224.6 L124 221.4 L125 218.8 L126 217.5 L127 218.3 L128 222.1 L129 230.2 L130 234 L131 234 L132 234 L133 234 L134 234 L135 234 L136 234 L137 234 L138 234 L139 234 L140 234 L141 234 L142 234 L142 234 Z"/>
  <path class="shapes-bell" d="M83 233.9 L84.5 233.8 L86 233.7 L87.5 233.6 L89.1 233.3 L90.6 233 L92.1 232.5 L93.6 231.9 L95.1 231.1 L96.6 230.1 L98.1 229 L99.6 227.6 L101.2 226 L102.7 224.4 L104.2 222.7 L105.7 221.1 L107.2 219.6 L108.7 218.4 L110.2 217.5 L111.7 217.1 L113.3 217.1 L114.8 217.5 L116.3 218.4 L117.8 219.6 L119.3 221.1 L120.8 222.7 L122.3 224.4 L123.8 226 L125.4 227.6 L126.9 229 L128.4 230.1 L129.9 231.1 L131.4 231.9 L132.9 232.5 L134.4 233 L135.9 233.3 L137.5 233.6 L139 233.7 L140.5 233.8 L142 233.9"/>
  <line class="fig-line" x1="83" y1="234" x2="142" y2="234"/>
  <path class="shapes-mean" d="M158 234 L158 234 L159 234 L160 234 L161 234 L162 234 L163 233.8 L164 233.3 L165 232.6 L166 232.1 L167 231.9 L168 232 L169 232.4 L170 232.5 L171 232 L172 230.3 L173 227.4 L174 224.7 L175 223.4 L176 223.9 L177 225.6 L178 227.3 L179 227.6 L180 225.6 L181 221.3 L182 216.1 L183 212.7 L184 213.2 L185 216.8 L186 221.2 L187 224.1 L188 224.1 L189 221.2 L190 216.8 L191 213.2 L192 212.7 L193 216.1 L194 221.3 L195 225.6 L196 227.6 L197 227.3 L198 225.6 L199 223.9 L200 223.4 L201 224.7 L202 227.4 L203 230.3 L204 232 L205 232.5 L206 232.4 L207 232 L208 231.9 L209 232.1 L210 232.6 L211 233.3 L212 233.8 L213 234 L214 234 L215 234 L216 234 L217 234 L217 234 Z"/>
  <path class="shapes-bell" d="M158 233.9 L159.5 233.8 L161 233.7 L162.5 233.6 L164.1 233.3 L165.6 233 L167.1 232.5 L168.6 231.9 L170.1 231.1 L171.6 230.1 L173.1 229 L174.6 227.6 L176.2 226 L177.7 224.4 L179.2 222.7 L180.7 221.1 L182.2 219.6 L183.7 218.4 L185.2 217.5 L186.7 217.1 L188.3 217.1 L189.8 217.5 L191.3 218.4 L192.8 219.6 L194.3 221.1 L195.8 222.7 L197.3 224.4 L198.8 226 L200.4 227.6 L201.9 229 L203.4 230.1 L204.9 231.1 L206.4 231.9 L207.9 232.5 L209.4 233 L210.9 233.3 L212.5 233.6 L214 233.7 L215.5 233.8 L217 233.9"/>
  <line class="fig-line" x1="158" y1="234" x2="217" y2="234"/>
  <path class="shapes-mean" d="M233 234 L233 233.9 L234 233.9 L235 233.8 L236 233.7 L237 233.6 L238 233.5 L239 233.4 L240 233.1 L241 232.9 L242 232.6 L243 232.2 L244 231.7 L245 231.2 L246 230.5 L247 229.8 L248 229 L249 228.1 L250 227.1 L251 226.1 L252 225 L253 224 L254 222.9 L255 221.8 L256 220.8 L257 219.8 L258 219 L259 218.3 L260 217.7 L261 217.4 L262 217.2 L263 217.2 L264 217.4 L265 217.7 L266 218.3 L267 219 L268 219.8 L269 220.8 L270 221.8 L271 222.9 L272 224 L273 225 L274 226.1 L275 227.1 L276 228.1 L277 229 L278 229.8 L279 230.5 L280 231.2 L281 231.7 L282 232.2 L283 232.6 L284 232.9 L285 233.1 L286 233.4 L287 233.5 L288 233.6 L289 233.7 L290 233.8 L291 233.9 L292 233.9 L292 234 Z"/>
  <path class="shapes-bell" d="M233 233.9 L234.5 233.8 L236 233.7 L237.5 233.6 L239.1 233.3 L240.6 233 L242.1 232.5 L243.6 231.9 L245.1 231.1 L246.6 230.1 L248.1 229 L249.6 227.6 L251.2 226 L252.7 224.4 L254.2 222.7 L255.7 221.1 L257.2 219.6 L258.7 218.4 L260.2 217.5 L261.7 217.1 L263.3 217.1 L264.8 217.5 L266.3 218.4 L267.8 219.6 L269.3 221.1 L270.8 222.7 L272.3 224.4 L273.8 226 L275.4 227.6 L276.9 229 L278.4 230.1 L279.9 231.1 L281.4 231.9 L282.9 232.5 L284.4 233 L285.9 233.3 L287.5 233.6 L289 233.7 L290.5 233.8 L292 233.9"/>
  <line class="fig-line" x1="233" y1="234" x2="292" y2="234"/>
  <text class="fig-note" x="8" y="264">normal</text>
  <path class="shapes-pop" d="M8 312 L8 311.7 L9 311.6 L10 311.5 L11 311.3 L12 311.1 L13 310.8 L14 310.4 L15 309.9 L16 309.2 L17 308.5 L18 307.5 L19 306.4 L20 305.1 L21 303.5 L22 301.8 L23 299.8 L24 297.6 L25 295.2 L26 292.7 L27 290 L28 287.3 L29 284.5 L30 281.8 L31 279.2 L32 276.8 L33 274.7 L34 272.9 L35 271.5 L36 270.5 L37 270 L38 270 L39 270.5 L40 271.5 L41 272.9 L42 274.7 L43 276.8 L44 279.2 L45 281.8 L46 284.5 L47 287.3 L48 290 L49 292.7 L50 295.2 L51 297.6 L52 299.8 L53 301.8 L54 303.5 L55 305.1 L56 306.4 L57 307.5 L58 308.5 L59 309.2 L60 309.9 L61 310.4 L62 310.8 L63 311.1 L64 311.3 L65 311.5 L66 311.6 L67 311.7 L67 312 Z"/>
  <line class="fig-line" x1="8" y1="312" x2="67" y2="312"/>
  <path class="shapes-mean" d="M83 312 L83 311.7 L84 311.6 L85 311.5 L86 311.3 L87 311.1 L88 310.8 L89 310.4 L90 309.9 L91 309.2 L92 308.5 L93 307.5 L94 306.4 L95 305.1 L96 303.5 L97 301.8 L98 299.8 L99 297.6 L100 295.3 L101 292.7 L102 290 L103 287.3 L104 284.5 L105 281.8 L106 279.2 L107 276.8 L108 274.7 L109 272.9 L110 271.5 L111 270.6 L112 270.1 L113 270.1 L114 270.6 L115 271.5 L116 272.9 L117 274.7 L118 276.8 L119 279.2 L120 281.8 L121 284.5 L122 287.3 L123 290 L124 292.7 L125 295.3 L126 297.6 L127 299.8 L128 301.8 L129 303.5 L130 305.1 L131 306.4 L132 307.5 L133 308.5 L134 309.2 L135 309.9 L136 310.4 L137 310.8 L138 311.1 L139 311.3 L140 311.5 L141 311.6 L142 311.7 L142 312 Z"/>
  <path class="shapes-bell" d="M83 311.7 L84.5 311.6 L86 311.3 L87.5 310.9 L89.1 310.3 L90.6 309.5 L92.1 308.4 L93.6 306.9 L95.1 304.9 L96.6 302.5 L98.1 299.5 L99.6 296.1 L101.2 292.3 L102.7 288.2 L104.2 284.1 L105.7 280 L107.2 276.4 L108.7 273.4 L110.2 271.3 L111.7 270.1 L113.3 270.1 L114.8 271.3 L116.3 273.4 L117.8 276.4 L119.3 280 L120.8 284.1 L122.3 288.2 L123.8 292.3 L125.4 296.1 L126.9 299.5 L128.4 302.5 L129.9 304.9 L131.4 306.9 L132.9 308.4 L134.4 309.5 L135.9 310.3 L137.5 310.9 L139 311.3 L140.5 311.6 L142 311.7"/>
  <line class="fig-line" x1="83" y1="312" x2="142" y2="312"/>
  <path class="shapes-mean" d="M158 312 L158 311.7 L159 311.6 L160 311.5 L161 311.3 L162 311.1 L163 310.8 L164 310.4 L165 309.9 L166 309.2 L167 308.5 L168 307.5 L169 306.4 L170 305.1 L171 303.5 L172 301.8 L173 299.8 L174 297.6 L175 295.3 L176 292.7 L177 290 L178 287.3 L179 284.5 L180 281.8 L181 279.2 L182 276.8 L183 274.7 L184 272.9 L185 271.5 L186 270.6 L187 270.1 L188 270.1 L189 270.6 L190 271.5 L191 272.9 L192 274.7 L193 276.8 L194 279.2 L195 281.8 L196 284.5 L197 287.3 L198 290 L199 292.7 L200 295.3 L201 297.6 L202 299.8 L203 301.8 L204 303.5 L205 305.1 L206 306.4 L207 307.5 L208 308.5 L209 309.2 L210 309.9 L211 310.4 L212 310.8 L213 311.1 L214 311.3 L215 311.5 L216 311.6 L217 311.7 L217 312 Z"/>
  <path class="shapes-bell" d="M158 311.7 L159.5 311.6 L161 311.3 L162.5 310.9 L164.1 310.3 L165.6 309.5 L167.1 308.4 L168.6 306.9 L170.1 304.9 L171.6 302.5 L173.1 299.5 L174.6 296.1 L176.2 292.3 L177.7 288.2 L179.2 284.1 L180.7 280 L182.2 276.4 L183.7 273.4 L185.2 271.3 L186.7 270.1 L188.3 270.1 L189.8 271.3 L191.3 273.4 L192.8 276.4 L194.3 280 L195.8 284.1 L197.3 288.2 L198.8 292.3 L200.4 296.1 L201.9 299.5 L203.4 302.5 L204.9 304.9 L206.4 306.9 L207.9 308.4 L209.4 309.5 L210.9 310.3 L212.5 310.9 L214 311.3 L215.5 311.6 L217 311.7"/>
  <line class="fig-line" x1="158" y1="312" x2="217" y2="312"/>
  <path class="shapes-mean" d="M233 312 L233 311.7 L234 311.6 L235 311.5 L236 311.3 L237 311.1 L238 310.8 L239 310.4 L240 309.9 L241 309.2 L242 308.5 L243 307.5 L244 306.4 L245 305.1 L246 303.5 L247 301.8 L248 299.8 L249 297.6 L250 295.3 L251 292.7 L252 290 L253 287.3 L254 284.5 L255 281.8 L256 279.2 L257 276.8 L258 274.7 L259 272.9 L260 271.5 L261 270.6 L262 270.1 L263 270.1 L264 270.6 L265 271.5 L266 272.9 L267 274.7 L268 276.8 L269 279.2 L270 281.8 L271 284.5 L272 287.3 L273 290 L274 292.7 L275 295.3 L276 297.6 L277 299.8 L278 301.8 L279 303.5 L280 305.1 L281 306.4 L282 307.5 L283 308.5 L284 309.2 L285 309.9 L286 310.4 L287 310.8 L288 311.1 L289 311.3 L290 311.5 L291 311.6 L292 311.7 L292 312 Z"/>
  <path class="shapes-bell" d="M233 311.7 L234.5 311.6 L236 311.3 L237.5 310.9 L239.1 310.3 L240.6 309.5 L242.1 308.4 L243.6 306.9 L245.1 304.9 L246.6 302.5 L248.1 299.5 L249.6 296.1 L251.2 292.3 L252.7 288.2 L254.2 284.1 L255.7 280 L257.2 276.4 L258.7 273.4 L260.2 271.3 L261.7 270.1 L263.3 270.1 L264.8 271.3 L266.3 273.4 L267.8 276.4 L269.3 280 L270.8 284.1 L272.3 288.2 L273.8 292.3 L275.4 296.1 L276.9 299.5 L278.4 302.5 L279.9 304.9 L281.4 306.9 L282.9 308.4 L284.4 309.5 L285.9 310.3 L287.5 310.9 L289 311.3 L290.5 311.6 L292 311.7"/>
  <line class="fig-line" x1="233" y1="312" x2="292" y2="312"/>
</svg>
```

```html figure=narrow
<svg viewBox="0 0 300 318" role="img" aria-label="The population is flat from 10 to 30. Below it, the means of samples of 2, 5, 10, 20 and 30 values, on one axis: a triangle, then bells that get narrower around 20. The standard error falls from 4.08 to 1.05.">
  <style>.narrow-pop { fill: var(--muted); fill-opacity: 0.4; stroke: var(--muted); } .narrow-mean { fill: var(--accent); fill-opacity: 0.45; stroke: var(--accent); } .narrow-se { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="12">sample size</text>
  <text class="fig-note" x="292" y="12" text-anchor="end">standard error</text>
  <rect class="narrow-pop" x="62" y="40" width="176" height="14"/>
  <line class="fig-line" x1="56" y1="54" x2="244" y2="54"/>
  <path class="narrow-se" d="M99.2 60 H200.8 M99.2 57 V63 M200.8 57 V63"/>
  <text class="fig-note" x="8" y="50">n = 1</text>
  <text class="fig-note" x="292" y="50" text-anchor="end">5.77</text>
  <path class="narrow-mean" d="M62 100 L64.6 99.1 L67.1 98.2 L69.7 97.4 L72.2 96.5 L74.8 95.6 L77.3 94.7 L79.9 93.8 L82.4 92.9 L85 92.1 L87.5 91.2 L90.1 90.3 L92.6 89.4 L95.2 88.5 L97.7 87.6 L100.3 86.8 L102.8 85.9 L105.4 85 L107.9 84.1 L110.5 83.2 L113 82.4 L115.6 81.5 L118.1 80.6 L120.7 79.7 L123.2 78.8 L125.8 77.9 L128.3 77.1 L130.9 76.2 L133.4 75.3 L136 74.4 L138.5 73.5 L141.1 72.6 L143.6 71.8 L146.2 70.9 L148.7 70 L151.3 70 L153.8 70.9 L156.4 71.8 L158.9 72.6 L161.5 73.5 L164 74.4 L166.6 75.3 L169.1 76.2 L171.7 77.1 L174.2 77.9 L176.8 78.8 L179.3 79.7 L181.9 80.6 L184.4 81.5 L187 82.4 L189.5 83.2 L192.1 84.1 L194.6 85 L197.2 85.9 L199.7 86.8 L202.3 87.6 L204.8 88.5 L207.4 89.4 L209.9 90.3 L212.5 91.2 L215 92.1 L217.6 92.9 L220.1 93.8 L222.7 94.7 L225.2 95.6 L227.8 96.5 L230.3 97.4 L232.9 98.2 L235.4 99.1 L238 100 Z"/>
  <line class="fig-line" x1="56" y1="100" x2="244" y2="100"/>
  <path class="narrow-se" d="M114.1 106 H185.9 M114.1 103 V109 M185.9 103 V109"/>
  <text class="fig-text" x="8" y="96">n = 2</text>
  <text class="fig-text" x="292" y="96" text-anchor="end">4.08</text>
  <path class="narrow-mean" d="M62 146 L64.6 146 L67.1 146 L69.7 146 L72.2 146 L74.8 146 L77.3 145.9 L79.9 145.9 L82.4 145.8 L85 145.6 L87.5 145.4 L90.1 145.2 L92.6 144.8 L95.2 144.4 L97.7 143.8 L100.3 143.1 L102.8 142.2 L105.4 141.2 L107.9 140 L110.5 138.7 L113 137.2 L115.6 135.6 L118.1 133.8 L120.7 131.9 L123.2 130 L125.8 128 L128.3 126.1 L130.9 124.1 L133.4 122.3 L136 120.6 L138.5 119.2 L141.1 117.9 L143.6 117 L146.2 116.3 L148.7 116 L151.3 116 L153.8 116.3 L156.4 117 L158.9 117.9 L161.5 119.2 L164 120.6 L166.6 122.3 L169.1 124.1 L171.7 126.1 L174.2 128 L176.8 130 L179.3 131.9 L181.9 133.8 L184.4 135.6 L187 137.2 L189.5 138.7 L192.1 140 L194.6 141.2 L197.2 142.2 L199.7 143.1 L202.3 143.8 L204.8 144.4 L207.4 144.8 L209.9 145.2 L212.5 145.4 L215 145.6 L217.6 145.8 L220.1 145.9 L222.7 145.9 L225.2 146 L227.8 146 L230.3 146 L232.9 146 L235.4 146 L238 146 Z"/>
  <line class="fig-line" x1="56" y1="146" x2="244" y2="146"/>
  <path class="narrow-se" d="M127.3 152 H172.7 M127.3 149 V155 M172.7 149 V155"/>
  <text class="fig-note" x="8" y="142">n = 5</text>
  <text class="fig-note" x="292" y="142" text-anchor="end">2.58</text>
  <path class="narrow-mean" d="M82.5 192 L84.5 192 L86.4 192 L88.4 192 L90.3 192 L92.3 192 L94.3 192 L96.2 191.9 L98.2 191.9 L100.1 191.8 L102.1 191.7 L104 191.6 L106 191.3 L107.9 191.1 L109.9 190.7 L111.9 190.2 L113.8 189.6 L115.8 188.8 L117.7 187.8 L119.7 186.7 L121.6 185.4 L123.6 183.8 L125.6 182.1 L127.5 180.3 L129.5 178.2 L131.4 176.1 L133.4 173.9 L135.3 171.8 L137.3 169.7 L139.2 167.7 L141.2 165.9 L143.2 164.4 L145.1 163.2 L147.1 162.4 L149 162 L151 162 L152.9 162.4 L154.9 163.2 L156.8 164.4 L158.8 165.9 L160.8 167.7 L162.7 169.7 L164.7 171.8 L166.6 173.9 L168.6 176.1 L170.5 178.2 L172.5 180.3 L174.4 182.1 L176.4 183.8 L178.4 185.4 L180.3 186.7 L182.3 187.8 L184.2 188.8 L186.2 189.6 L188.1 190.2 L190.1 190.7 L192.1 191.1 L194 191.3 L196 191.6 L197.9 191.7 L199.9 191.8 L201.8 191.9 L203.8 191.9 L205.7 192 L207.7 192 L209.7 192 L211.6 192 L213.6 192 L215.5 192 L217.5 192 Z"/>
  <line class="fig-line" x1="56" y1="192" x2="244" y2="192"/>
  <path class="narrow-se" d="M133.9 198 H166.1 M133.9 195 V201 M166.1 195 V201"/>
  <text class="fig-note" x="8" y="188">n = 10</text>
  <text class="fig-note" x="292" y="188" text-anchor="end">1.83</text>
  <path class="narrow-mean" d="M102.3 238 L103.7 238 L105.1 238 L106.4 238 L107.8 238 L109.2 238 L110.6 237.9 L112 237.9 L113.3 237.9 L114.7 237.8 L116.1 237.7 L117.5 237.5 L118.9 237.3 L120.3 237 L121.6 236.7 L123 236.2 L124.4 235.6 L125.8 234.8 L127.2 233.9 L128.6 232.8 L129.9 231.5 L131.3 230 L132.7 228.4 L134.1 226.5 L135.5 224.5 L136.9 222.4 L138.2 220.2 L139.6 218 L141 215.8 L142.4 213.8 L143.8 212 L145.2 210.5 L146.5 209.3 L147.9 208.4 L149.3 208 L150.7 208 L152.1 208.4 L153.5 209.3 L154.8 210.5 L156.2 212 L157.6 213.8 L159 215.8 L160.4 218 L161.8 220.2 L163.1 222.4 L164.5 224.5 L165.9 226.5 L167.3 228.4 L168.7 230 L170.1 231.5 L171.4 232.8 L172.8 233.9 L174.2 234.8 L175.6 235.6 L177 236.2 L178.4 236.7 L179.7 237 L181.1 237.3 L182.5 237.5 L183.9 237.7 L185.3 237.8 L186.7 237.9 L188 237.9 L189.4 237.9 L190.8 238 L192.2 238 L193.6 238 L194.9 238 L196.3 238 L197.7 238 Z"/>
  <line class="fig-line" x1="56" y1="238" x2="244" y2="238"/>
  <path class="narrow-se" d="M138.6 244 H161.4 M138.6 241 V247 M161.4 241 V247"/>
  <text class="fig-note" x="8" y="234">n = 20</text>
  <text class="fig-note" x="292" y="234" text-anchor="end">1.29</text>
  <path class="narrow-mean" d="M111 284 L112.2 284 L113.3 284 L114.4 284 L115.6 284 L116.7 284 L117.8 283.9 L118.9 283.9 L120.1 283.8 L121.2 283.8 L122.3 283.7 L123.5 283.5 L124.6 283.3 L125.7 283 L126.9 282.7 L128 282.2 L129.1 281.6 L130.2 280.9 L131.4 279.9 L132.5 278.9 L133.6 277.6 L134.8 276.1 L135.9 274.4 L137 272.6 L138.1 270.6 L139.3 268.4 L140.4 266.2 L141.5 264 L142.7 261.9 L143.8 259.9 L144.9 258.1 L146 256.5 L147.2 255.3 L148.3 254.4 L149.4 254 L150.6 254 L151.7 254.4 L152.8 255.3 L154 256.5 L155.1 258.1 L156.2 259.9 L157.3 261.9 L158.5 264 L159.6 266.2 L160.7 268.4 L161.9 270.6 L163 272.6 L164.1 274.4 L165.2 276.1 L166.4 277.6 L167.5 278.9 L168.6 279.9 L169.8 280.9 L170.9 281.6 L172 282.2 L173.1 282.7 L174.3 283 L175.4 283.3 L176.5 283.5 L177.7 283.7 L178.8 283.8 L179.9 283.8 L181.1 283.9 L182.2 283.9 L183.3 284 L184.4 284 L185.6 284 L186.7 284 L187.8 284 L189 284 Z"/>
  <line class="fig-line" x1="56" y1="284" x2="244" y2="284"/>
  <path class="narrow-se" d="M140.7 290 H159.3 M140.7 287 V293 M159.3 287 V293"/>
  <text class="fig-text" x="8" y="280">n = 30</text>
  <text class="fig-text" x="292" y="280" text-anchor="end">1.05</text>
  <text class="fig-note" x="62" y="312" text-anchor="middle">10</text>
  <text class="fig-note" x="106" y="312" text-anchor="middle">15</text>
  <text class="fig-note" x="150" y="312" text-anchor="middle">20</text>
  <text class="fig-note" x="194" y="312" text-anchor="middle">25</text>
  <text class="fig-note" x="238" y="312" text-anchor="middle">30</text>
</svg>
```

```html figure=waits
<svg viewBox="0 0 300 248" role="img" aria-label="Two histograms on one axis in minutes. 1000 single waits: highest near 0, with a long tail past 50. 1000 means of 30 waits: a narrow bell between 5 and 18. Both have a mean near 10.">
  <style>.waits-pop { fill: var(--muted); fill-opacity: 0.4; stroke: var(--muted); } .waits-mean { fill: var(--accent); fill-opacity: 0.55; stroke: var(--accent); } .waits-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 2; }</style>
  <path class="waits-pop" d="M16 76 V34.6 H20.4 V76 M20.4 76 V40.1 H24.8 V76 M24.8 76 V43.7 H29.2 V76 M29.2 76 V43.3 H33.6 V76 M33.6 76 V49.2 H38 V76 M38 76 V48.7 H42.4 V76 M42.4 76 V54.6 H46.8 V76 M46.8 76 V48.3 H51.2 V76 M51.2 76 V57.8 H55.6 V76 M55.6 76 V60.1 H60 V76 M60 76 V61.9 H64.4 V76 M64.4 76 V63.3 H68.8 V76 M68.8 76 V60.5 H73.2 V76 M73.2 76 V62.8 H77.6 V76 M77.6 76 V68.3 H82 V76 M82 76 V64.2 H86.4 V76 M86.4 76 V66.5 H90.8 V76 M90.8 76 V69.2 H95.2 V76 M95.2 76 V66 H99.6 V76 M99.6 76 V67.4 H104 V76 M104 76 V71.5 H108.4 V76 M108.4 76 V68.7 H112.8 V76 M112.8 76 V70.1 H117.2 V76 M117.2 76 V71 H121.6 V76 M121.6 76 V71 H126 V76 M126 76 V72.4 H130.4 V76 M130.4 76 V74.6 H134.8 V76 M134.8 76 V73.7 H139.2 V76 M139.2 76 V74.2 H143.6 V76 M143.6 76 V74.2 H148 V76 M148 76 V74.2 H152.4 V76 M152.4 76 V75.1 H156.8 V76 M156.8 76 V74.2 H161.2 V76 M161.2 76 V73.7 H165.6 V76 M165.6 76 V73.3 H170 V76 M170 76 V73.7 H174.4 V76 M174.4 76 V74.2 H178.8 V76 M178.8 76 V74.6 H183.2 V76 M183.2 76 V75.1 H187.6 V76 M187.6 76 V75.1 H192 V76 M192 76 V74.2 H196.4 V76 M196.4 76 V75.1 H200.8 V76 M200.8 76 V75.5 H205.2 V76 M205.2 76 V74.6 H209.6 V76 M209.6 76 V75.1 H214 V76 M214 76 V75.5 H218.4 V76 M227.2 76 V74.6 H231.6 V76 M240.4 76 V75.5 H244.8 V76 M244.8 76 V75.5 H249.2 V76 M253.6 76 V75.5 H258 V76"/>
  <line class="fig-line" x1="12" y1="76" x2="288" y2="76"/>
  <text class="fig-note" x="118" y="26">1000 single waits</text>
  <line class="fig-line" x1="16" y1="76" x2="16" y2="80"/>
  <text class="fig-note" x="16" y="92" text-anchor="middle">0</text>
  <line class="fig-line" x1="60" y1="76" x2="60" y2="80"/>
  <text class="fig-note" x="60" y="92" text-anchor="middle">10</text>
  <line class="fig-line" x1="104" y1="76" x2="104" y2="80"/>
  <text class="fig-note" x="104" y="92" text-anchor="middle">20</text>
  <line class="fig-line" x1="148" y1="76" x2="148" y2="80"/>
  <text class="fig-note" x="148" y="92" text-anchor="middle">30</text>
  <line class="fig-line" x1="192" y1="76" x2="192" y2="80"/>
  <text class="fig-note" x="192" y="92" text-anchor="middle">40</text>
  <line class="fig-line" x1="236" y1="76" x2="236" y2="80"/>
  <text class="fig-note" x="236" y="92" text-anchor="middle">50</text>
  <line class="fig-line" x1="280" y1="76" x2="280" y2="80"/>
  <text class="fig-note" x="280" y="92" text-anchor="middle">60</text>
  <circle class="waits-ring" cx="61.8" cy="76" r="4"/>
  <path class="waits-mean" d="M38 206 V204.6 H42.4 V206 M42.4 206 V190.5 H46.8 V206 M46.8 206 V164.6 H51.2 V206 M51.2 206 V126.5 H55.6 V206 M55.6 206 V110.1 H60 V206 M60 206 V111 H64.4 V206 M64.4 206 V146.9 H68.8 V206 M68.8 206 V171.9 H73.2 V206 M73.2 206 V183.7 H77.6 V206 M77.6 206 V198.7 H82 V206 M82 206 V203.7 H86.4 V206 M86.4 206 V205.5 H90.8 V206 M90.8 206 V205.5 H95.2 V206"/>
  <line class="fig-line" x1="12" y1="206" x2="288" y2="206"/>
  <text class="fig-text" x="118" y="156">1000 means of 30 waits</text>
  <line class="fig-line" x1="16" y1="206" x2="16" y2="210"/>
  <text class="fig-note" x="16" y="222" text-anchor="middle">0</text>
  <line class="fig-line" x1="60" y1="206" x2="60" y2="210"/>
  <text class="fig-note" x="60" y="222" text-anchor="middle">10</text>
  <line class="fig-line" x1="104" y1="206" x2="104" y2="210"/>
  <text class="fig-note" x="104" y="222" text-anchor="middle">20</text>
  <line class="fig-line" x1="148" y1="206" x2="148" y2="210"/>
  <text class="fig-note" x="148" y="222" text-anchor="middle">30</text>
  <line class="fig-line" x1="192" y1="206" x2="192" y2="210"/>
  <text class="fig-note" x="192" y="222" text-anchor="middle">40</text>
  <line class="fig-line" x1="236" y1="206" x2="236" y2="210"/>
  <text class="fig-note" x="236" y="222" text-anchor="middle">50</text>
  <line class="fig-line" x1="280" y1="206" x2="280" y2="210"/>
  <text class="fig-note" x="280" y="222" text-anchor="middle">60</text>
  <circle class="waits-ring" cx="60.1" cy="206" r="4"/>
  <text class="fig-note" x="148" y="240" text-anchor="middle">minutes</text>
</svg>
```

```html figure=choose
<svg viewBox="0 0 300 288" role="img" aria-label="Three questions in order. Is the population normal? Yes: the mean is exactly normal for any n. No: is n at least 30? Yes: close to normal. No: is the population fairly symmetric? Yes: roughly normal. No: the shape is not known.">
  <style>.choose-yes { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); }</style>
  <defs><marker id="choose-tip" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 Z"/></marker></defs>
  <rect class="fig-box" x="8" y="8" width="130" height="44" rx="4"/>
  <rect class="choose-yes" x="184" y="8" width="108" height="44" rx="4"/>
  <text class="fig-note" x="73" y="34" text-anchor="middle">Population normal?</text>
  <text class="fig-text" x="238" y="34" text-anchor="middle">exactly normal</text>
  <line class="fig-line" x1="138" y1="30" x2="184" y2="30" marker-end="url(#choose-tip)"/>
  <text class="fig-note" x="159" y="24" text-anchor="middle">yes</text>
  <line class="fig-line" x1="73" y1="52" x2="73" y2="84" marker-end="url(#choose-tip)"/>
  <text class="fig-note" x="82" y="71">no</text>
  <rect class="fig-box" x="8" y="84" width="130" height="44" rx="4"/>
  <rect class="choose-yes" x="184" y="84" width="108" height="44" rx="4"/>
  <text class="fig-note" x="73" y="110" text-anchor="middle">n at least 30?</text>
  <text class="fig-text" x="238" y="110" text-anchor="middle">close to normal</text>
  <line class="fig-line" x1="138" y1="106" x2="184" y2="106" marker-end="url(#choose-tip)"/>
  <text class="fig-note" x="159" y="100" text-anchor="middle">yes</text>
  <line class="fig-line" x1="73" y1="128" x2="73" y2="160" marker-end="url(#choose-tip)"/>
  <text class="fig-note" x="82" y="147">no</text>
  <rect class="fig-box" x="8" y="160" width="130" height="44" rx="4"/>
  <rect class="choose-yes" x="184" y="160" width="108" height="44" rx="4"/>
  <text class="fig-note" x="73" y="179" text-anchor="middle">Population roughly</text>
  <text class="fig-note" x="73" y="193" text-anchor="middle">symmetric?</text>
  <text class="fig-text" x="238" y="186" text-anchor="middle">roughly normal</text>
  <line class="fig-line" x1="138" y1="182" x2="184" y2="182" marker-end="url(#choose-tip)"/>
  <text class="fig-note" x="159" y="176" text-anchor="middle">yes</text>
  <line class="fig-line" x1="73" y1="204" x2="73" y2="236" marker-end="url(#choose-tip)"/>
  <text class="fig-note" x="82" y="223">no</text>
  <rect class="fig-box" x="8" y="236" width="130" height="44" rx="4"/>
  <text class="fig-text" x="73" y="262" text-anchor="middle">shape not known</text>
</svg>
```
