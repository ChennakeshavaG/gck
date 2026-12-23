---
title: "Probabilities for a sample mean, and the finite population correction"
date: 2026-12-19
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Using the z table to find probabilities for a sample mean, and adjusting the standard error when the sample is a large part of the population."
---

We know three things from the last few posts. The [sampling distribution of the mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/) has centre $\mu_{\bar x} = \mu$ and spread $\sigma_{\bar x} = \sigma / \sqrt{n}$. The [central limit theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/02-the-central-limit-theorem/) says its shape is close to normal when $n$ is large enough. And the [z table](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/) turns any [normal distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/) into areas, which are probabilities.

This post puts the three together, so that given a population mean and SD, you can answer questions like "what is the chance that a random sample of 36 has a mean in this range?" The steps are those for [any normal distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/04-normal-probabilities-worked/), with the standard error in place of $\sigma$.

## The z score of a sample mean

Recall that a [$z$ score](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/) measures how far a value sits from its mean, in units of its SD. For a single observation $x$ drawn from a population with mean $\mu$ and SD $\sigma$:

$$
z = \frac{x - \mu}{\sigma}
$$

The pattern is always the same: the value, minus its mean, divided by its SD. For the sample mean $\bar X$, the mean is $\mu$ and the SD is the [standard error](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/) $\sigma / \sqrt{n}$, so the $z$ score becomes:

$$
Z = \frac{\bar X - \mu}{\sigma/\sqrt n}
$$

For one particular sample with mean $\bar x$, the same formula gives a number: $z = (\bar x - \mu) / (\sigma / \sqrt{n})$. That number tells you how many standard errors the sample mean is from $\mu$.

Here $\mu$ and $\sigma$ are the population values, and they must be known.

### When the z table may be used

The z table gives [left areas $F(z)$](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/) under the standard normal curve, so you need $\bar X$ to be at least approximately normal. The conditions are:

- The sample is random.
- Draws are [independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/) (or close to it: the sample is under 5% of the population). A larger share needs a correction, which comes later in this post.
- Either $n \ge 30$ (a rule of thumb, as long as the population is not very lopsided) or the population itself is normal (then any $n$ works).

### Order of work

1. Is this about one value or a mean? One value: divide by $\sigma$. Mean of $n$ values: divide by $\sigma / \sqrt{n}$.
2. May the normal curve be used? Check $n \ge 30$, or that the population is normal.
3. Is the population size $N$ given, and is the sample 5% of it or more? If so, a correction factor is needed (covered later in this post).
4. Compute the standard error.
5. Find $z$ for each end of the range.
6. Sketch the curve, then read the table.

## Worked example: vehicle ages

Vehicles registered in a country have a mean age of 96 months and a SD of 16 months. These describe all registered vehicles, so they are population values. A random sample of 36 vehicles is selected. What is the probability that the mean age of the 36 is between 90 and 100 months?

We do not know the shape of vehicle ages. But $36 \ge 30$, so by the central limit theorem the distribution of $\bar X$ is close to normal. The population is finite but huge, and 36 is far below 5% of it, so no correction is needed.

The [standard error](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/) is:

$$
\frac{16}{\sqrt{36}}
  = \frac{16}{6}
  \approx 2.667
$$

Now convert each end of the range to a $z$ score:

$$
\begin{aligned}
z_1 &= \frac{90 - 96}{16/6}
     = -2.25 \\
z_2 &= \frac{100 - 96}{16/6}
     = 1.5
\end{aligned}
$$

To find the area [between two values](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/), take the left area of the larger $z$ minus the left area of the smaller. For [negative $z$](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/), use the right side:

$$
\begin{aligned}
F(-2.25) &= 1 - F(2.25) \\
  &= 1 - 0.9878 \\
  &= 0.0122
\end{aligned}
$$

So the area between the two is:

$$
\begin{aligned}
&P(90 < \bar X < 100) \\
  &= F(1.5) - F(-2.25) \\
  &= 0.9332 - 0.0122 \\
  &= 0.9210
\end{aligned}
$$

About 92 samples in 100 have a mean in this range.

```figure
axis
Mean ages of 36 vehicles, with months above and z values below, area between 90 and 100 shaded.
```

### What about one vehicle?

Before looking at the next figure, try to answer this: what is the chance that **one** vehicle's age is between 90 and 100 months? Larger or smaller than 0.92?

This question is only possible with a further assumption: that individual ages are normally distributed. The central limit theorem says the mean of many draws is roughly normal; it says nothing about single values.

If ages are normal, the $z$ scores for a single vehicle use $\sigma = 16$ instead of $2.667$: $z = -0.375$ and $0.25$. The probability is about 0.25 (a computer gives 0.245).

The same range, 90 to 100, catches about 1 in 4 single vehicles but 9 in 10 sample means. That is what a smaller standard error looks like in practice: averages vary less than individual values, so they cluster more tightly around $\mu$.

```figure
vehicles
One vehicle against the mean of 36 vehicles, same axis, same range shaded in both curves.
```

A common slip: using $\sigma = 16$ when the question is about a mean. That gives you the answer to the single-vehicle question, not the one that was asked.

### With Python

```python
from math import sqrt
from statistics import NormalDist

mean_age = NormalDist(96, 16 / sqrt(36))
print(round(mean_age.cdf(100) - mean_age.cdf(90), 4))  # 0.921

one = NormalDist(96, 16)
print(round(one.cdf(100) - one.cdf(90), 4))            # 0.2449
```

`NormalDist` takes the mean and the SD, not the variance. For a sample mean, pass the standard error as the second argument. Python prints `0.921` because it drops the trailing zero of 0.9210.

## Two more to try

Before reading each solution, try it yourself.

### Tire store (a right tail)

Customers at a tire store spend \$85 on average, SD \$9. A random sample of 40 customers is drawn. What is the chance that their average spending is \$87 or more?

Since $40 \ge 30$, the normal approximation applies. The standard error is $9 / \sqrt{40} \approx 1.423$, and $z = 2 / 1.423 \approx 1.41$. The right tail is:

$$
\begin{aligned}
P(\bar X \ge 87)
  &= 1 - F(1.41) \\
  &= 1 - 0.9207 \\
  &= 0.0793
\end{aligned}
$$

Because the normal curve is continuous, "or more" and "more than" give the same number.

About 8 samples in 100 would have an average this high. An average only \$2 above \$85 is already fairly unusual for 40 customers.

### Shoppers (both ends below the mean)

A store has 448 shoppers in an hour on average, SD 21. Forty-nine hours are picked at random. What is the chance that the mean count over those 49 hours is between 441 and 446?

Here one "value" is one hour's shopper count, so $n = 49$ hours (not 448 shoppers). Since $49 \ge 30$, the normal approximation applies. The standard error is $21 / \sqrt{49} = 3$.

$$
\begin{aligned}
z_1 &= \frac{441 - 448}{3}
     \approx -2.33 \\
z_2 &= \frac{446 - 448}{3}
     \approx -0.67
\end{aligned}
$$

Both $z$ values are [negative](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/), so fold them onto the right side of the table:

$$
\begin{aligned}
&P(-2.33 < Z < -0.67) \\
  &= F(2.33) - F(0.67) \\
  &= 0.9901 - 0.7486 \\
  &= 0.2415
\end{aligned}
$$

(A computer that does not round $z$ to two decimals first gives 0.2427.)

## From a probability back to a mean

Sometimes the question is turned around: instead of "what is the chance of a mean this large?", it asks "below which value do 85% of the sample means lie?"

A bank teller spends a mean of 3.10 minutes with each customer, SD 0.40 minute. A random sample of 16 customers is drawn.

Since $16 < 30$, the normal curve may only be used if the times themselves are roughly normal. We take that as given here. The standard error is $0.40 / \sqrt{16} = 0.1$.

**(a)** What is the chance that the sample mean is at least 3 minutes?

$$
\begin{aligned}
z &= \frac{3 - 3.10}{0.1} = -1 \\
P(Z \ge -1) &= F(1) = 0.8413
\end{aligned}
$$

**(b)** 85% of sample means lie below which time?

The area is known and the [$z$ is wanted](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/). The left area is 0.85. The table shows 0.8485 at $z = 1.03$ and 0.8508 at $z = 1.04$. The nearest is 1.04.

For a single value, $x = \mu + z\sigma$. For a mean, the SD is replaced by the standard error:

$$
\bar x = \mu + z\,\frac{\sigma}{\sqrt n}
$$

Plugging in: $3.10 + 1.04 \times 0.1 = 3.204$ minutes.

A quick check: 0.85 is above 0.5, so the answer should be above $\mu = 3.10$. It is.

**(c)** The same question, with 64 customers instead of 16.

The standard error drops to $0.40 / \sqrt{64} = 0.05$. The answer is $3.10 + 1.04 \times 0.05 = 3.152$ minutes. (With $64 \ge 30$, the assumption that times are normal is no longer needed.)

Notice: four times the sample, half the distance from 3.10 (0.104 down to 0.052). The $z$ score stays at 1.04 because the area has not changed. Only the standard error shrank.

## When the sample is a good part of the population

The formula $\sigma / \sqrt{n}$ assumes [independent draws](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/). In practice, people are usually drawn [without replacement](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/): nobody is asked twice. Each draw changes what is left, so the draws are not fully independent.

When the population is huge, the change is too small to notice. When the population is small, it matters.

Think about this: a company has 350 employees, and all 350 are surveyed. How far can the sample mean be from the population mean? Not at all. The sample mean **is** the population mean, so the standard error is 0. But $\sigma / \sqrt{350}$ is not 0. That formula cannot be right here.

### The finite population correction factor

Let $N$ be the size of the population and $n$ the size of the sample. The correction factor is:

$$
\sqrt{\frac{N - n}{N - 1}}
$$

Multiply it by the ordinary standard error to get the standard error for a simple random sample drawn without replacement (where every group of $n$ is equally likely):

$$
\sigma_{\bar x}
  = \frac{\sigma}{\sqrt n}
    \sqrt{\frac{N - n}{N - 1}}
$$

This is exact (not a rule of thumb) when $\sigma$ is calculated with divisor $N$. The centre of the sampling distribution stays at $\mu$.

The $z$ score with this correction becomes:

$$
z = \frac{\bar x - \mu}
  {\dfrac{\sigma}{\sqrt n}
   \sqrt{\dfrac{N - n}{N - 1}}}
$$

### Why the factor is never above 1

Without replacement, no member of the population can be drawn twice. A sample cannot consist of the same extreme member again and again, so there is less variability in $\bar X$ than independent draws would produce. The factor is never above 1, so the corrected standard error is never larger than $\sigma / \sqrt{n}$.

Two boundary cases confirm this:

- $n = 1$: the factor is $\sqrt{(N-1)/(N-1)} = 1$. One draw, nothing to correct.
- $n = N$: the factor is $\sqrt{0/(N-1)} = 0$. The whole population is seen, no uncertainty left.

### Checking against a known case

In the earlier post on the [sampling distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/), we listed every sample of two drawn without replacement from the population 2, 4, 6. The variance of the sample means was $\frac{2}{3}$.

By the formula: $\sigma^2 / n = 4/3$. The correction factor squared (since we are comparing variances, not SDs) is $(3 - 2)/(3 - 1) = 1/2$. The product is $4/3 \times 1/2 = 2/3$. It matches.

### How big a difference does it make?

| $N$ | $n$ | $n/N$ | factor |
| --- | --- | --- | --- |
| 100 | 30 | 30% | 0.841 |
| 350 | 45 | 12.9% | 0.935 |
| 1000 | 30 | 3% | 0.985 |
| 10000 | 30 | 0.3% | 0.999 |

With the same $n = 30$, a larger $N$ pushes the factor toward 1, and the plain formula comes back.

The rule of thumb: if $n/N < 0.05$, leave the factor out. At 5% the factor is about 0.975, shrinking the standard error by only 2.5%. Keeping it is never wrong for draws without replacement, but below 5% the difference is negligible.

For draws **with** replacement, every draw is independent regardless of $N$, so the factor does not apply.

```figure
factor
The correction factor against the share of the population drawn, with two examples marked. The curve is drawn for a population of 350 and looks almost the same for any larger one.
```

<details class="answers">
<summary>Deeper: why the size of a large population hardly matters</summary>

For large $N$, $\sqrt{(N - n)/(N - 1)} \approx \sqrt{1 - n/N}$. The factor depends almost entirely on the share $n/N$, not on $N$ alone. This has a practical consequence: with a small share, the standard error depends on $n$ and hardly on $N$. A sample of 1000 people tells you nearly as much about a country of 10 million as about one of 100 million.

</details>

## Worked example: 350 employees

A company has 350 hourly employees with a mean age of 37.6 years and a SD of 8.3 years. A random sample of 45 is drawn. What is the chance that their mean age is below 40?

The shape of ages is not known, but $45 \ge 30$, so $\bar X$ is close to normal. The sampling fraction is $45/350 \approx 12.9\%$, above 5%, and nobody is picked twice, so the correction factor is needed.

$$
\begin{aligned}
\frac{8.3}{\sqrt{45}}
  &\approx 1.237 \\
\sqrt{\frac{350 - 45}{350 - 1}}
  &= \sqrt{\frac{305}{349}} \\
  &\approx 0.935 \\
\sigma_{\bar x}
  &\approx 1.237 \times 0.935 \\
  &\approx 1.157 \\
z &= \frac{40 - 37.6}{1.157}
   \approx 2.07
\end{aligned}
$$

$P(\bar X < 40) = F(2.07) = 0.9808$. That comes straight from the table: row 2.0, column .07.

Without the factor, the standard error would be 1.237, giving $z = 2.4/1.237 \approx 1.94$ and $F(1.94) = 0.9738$. The chance of a mean of 40 or more would be 0.0262 instead of 0.0192. The correction makes a real difference when the sample is this large a share of the population.

Common slips here: forgetting the square root over $305/349$ (the correction is a root, not a plain fraction), or swapping $N$ and $n$, which puts a negative number under the root.

## When z is far beyond the table

The z table typically ends near $z = 3.9$, where the left area is already 0.99995. Some printed tables stop near 3.5. What happens when $z$ lands far outside that range?

Suppose the time customers spend in a supermarket has a mean of 40 minutes and a SD of 5. A sample of 50 customers is drawn. What is the probability that the sample mean is between 35 and 45 minutes?

The standard error is $5 / \sqrt{50} \approx 0.707$.

$$
z = \pm\frac{5}{0.707} \approx \pm 7.07
$$

$P(-7.07 < Z < 7.07) \approx 1$.

This is not a mistake. The range 35 to 45 is only 1 SD from the mean for a single customer, but it reaches 7 standard errors to each side for a mean of 50. The curve looks flat on the axis long before $z$ reaches 7.

```figure
beyond
The z values of plus and minus 7.07 far outside the reach of the z table, which ends near 3.9.
```

When $z$ is beyond the table and positive, the left area is about 1 and the right area is about 0. When it is beyond the table and negative, the left area is about 0 and the right area is about 1.

Write "about 1", not "1": you are never exactly certain. And check the standard error first, because a forgotten $\sqrt{n}$ in the denominator also makes $z$ too large.

## More worked questions

Each question is stated first. Try it, then open the answer.

**1.** The heights of men have a mean of 70 inches and a SD of 3. A random sample of 49 is drawn. What is the chance that the sample mean is between 69 and 71?

> **Answers.** The standard error is $3/7 \approx 0.4286$. Both ends are 1 inch from the mean, so $z = \pm 2.33$. Using the [$2F(c) - 1$ shortcut](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/) for a symmetric range: $2 \times 0.9901 - 1 = 0.9802$.

**2.** Samples of 45 are drawn from a population with mean 25 and SD 4. What is the chance that the sample mean is (a) between 20 and 30, (b) above 28, (c) below 28?

> **Answers.** The standard error is $4/\sqrt{45} \approx 0.596$. (a) $z \approx \pm 8.39$, far beyond the table: about 1. (b) $z \approx 5.03$, far beyond the table on the right: about 0. (c) The complement of (b): about 1.

**3.** Hospital waiting time has a mean of 15 minutes and a SD of 2. A sample of 35 patients is drawn. What is the chance that the mean wait is between 12 and 17?

> **Answers.** The standard error is $2/\sqrt{35} \approx 0.338$. $z \approx -8.87$ and $5.92$. Both are far beyond the table: about $1 - 0 = 1$.

**4.** Test scores are roughly normal, mean 75, SD 10. Twenty-five students are sampled at random. What is the chance that their average is above 78?

> **Answers.** $25 < 30$, but this is allowed because the scores are roughly normal. The standard error is $10/5 = 2$. $z = (78 - 75)/2 = 1.5$. $P(\bar X > 78) = 1 - 0.9332 = 0.0668$.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $\bar X$ | "X bar", the sample mean as a random variable |
| $\bar x$ | "x bar", the value of the sample mean for one sample |
| $\mu$ | "mu", the population mean |
| $\sigma$ | "sigma", the population SD |
| $n$ | "n", size of the sample |
| $N$ | "capital N", size of the population |
| $\sigma_{\bar x}$ | "sigma sub x bar", the standard error of the mean |
| $z$ | number of standard errors from $\mu$ |
| $F(z)$ | "capital F of z", area to the left of $z$ under the standard normal curve |
| $\frac{n}{N}$ | "n over N", the share of the population in the sample |

## What to remember

- For a mean, divide by $\sigma / \sqrt{n}$. For a single value, divide by $\sigma$.
- The normal curve may be used when $n \ge 30$ and the population is not very lopsided, or when the population is normal.
- Going backwards: $\bar x = \mu + z \cdot \sigma / \sqrt{n}$.
- Sampling without replacement and $n/N \ge 0.05$: multiply the standard error by $\sqrt{(N - n)/(N - 1)}$.
- $z$ beyond the table: the probability is about 1 or about 0.

## Test yourself

Table values you will need: $F(0.25) = 0.5987$, $F(1.28) = 0.8997$, $F(1.5) = 0.9332$, $F(1.6) = 0.9452$, $F(1.74) = 0.9591$, $F(2) = 0.9772$.

**1.** Packets have a mean weight of 500 g and a SD of 40 g, and weights are normal. (a) What is the probability that one packet weighs between 490 and 510 g? (b) What is the probability that the mean of 64 packets is between 490 and 510 g?

**2.** The 64 packets in question 1 come from a batch of only 400, with no packet drawn twice. What is the chance that their mean is below 508 g, with and without the correction factor?

**3.** Calls to a support line last 120 seconds on average, SD 15. A sample of 36 calls is drawn. 90% of sample means lie below how many seconds?

**4.** Is the correction factor needed? (a) 40 students from a university of 2000. (b) 40 students from a school of 200. (c) 40 throws of a die.

**5.** Find the error: "Population mean 60, SD 12, very lopsided, $n = 9$. Standard error $12/3 = 4$, so $P(\bar X > 66) = 1 - F(1.5) = 0.0668$."

**6.** From an earlier post: the standard error in question 1(b) is 5. How large a sample would halve it?

**7.** Draw from memory: single values and means of 36 on one axis, with the same range shaded in both curves.

> **Answers.**
>
> **1.** (a) $z = \pm 0.25$. $2 \times 0.5987 - 1 = 0.1974$.
> (b) Standard error $40/\sqrt{64} = 5$. $z = \pm 2$. $2 \times 0.9772 - 1 = 0.9544$.
>
> **2.** $64/400 = 16\%$, above 5%, so the factor is needed. Factor: $\sqrt{336/399} \approx 0.918$. Corrected standard error: $5 \times 0.918 \approx 4.588$. $z = (508 - 500)/4.588 \approx 1.74$. $F(1.74) = 0.9591$. Without the factor: $z = 8/5 = 1.6$, $F(1.6) = 0.9452$.
>
> **3.** Standard error $15/\sqrt{36} = 2.5$. Left area 0.90, $z = 1.28$. $\bar x = 120 + 1.28 \times 2.5 = 123.2$ seconds.
>
> **4.** (a) $40/2000 = 2\%$, below 5%: leave it out. (b) $40/200 = 20\%$, above 5%: needed. (c) There is no finite population; each throw is independent. Not needed.
>
> **5.** The standard error is correct. But the shape is "very lopsided", $n = 9 < 30$, and the population is not stated to be normal. The normal curve and the z table may not be used.
>
> **6.** Halving the standard error means multiplying $n$ by 4: $4 \times 64 = 256$.
>
> **7.** A wide, low curve (single values) and a narrow, tall curve (means of 36), both centred at the same point. For a range around the centre, the narrow curve has a much larger shaded share.

## Figures

```html figure=vehicles
<svg viewBox="0 0 300 228" role="img" aria-label="Two curves on one axis in months, both centred at 96. Ages of single vehicles are spread wide; about 0.25 of the area lies between 90 and 100. Means of 36 vehicles form a tall narrow curve; 0.9210 of its area lies between 90 and 100.">
  <style>.vehicles-pop { fill: var(--muted); fill-opacity: 0.2; stroke: var(--muted); } .vehicles-mean { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); } .vehicles-in { fill: var(--accent); fill-opacity: 0.6; stroke: var(--fg); }</style>
  <path class="vehicles-pop" d="M18 44 L18 43.8L19 43.8L20 43.8L21 43.8L22 43.7L23 43.7L24 43.7L25 43.7L26 43.7L27 43.6L28 43.6L29 43.6L30 43.6L31 43.5L32 43.5L33 43.5L34 43.4L35 43.4L36 43.4L37 43.3L38 43.3L39 43.3L40 43.2L41 43.2L42 43.1L43 43.1L44 43L45 43L46 42.9L47 42.8L48 42.8L49 42.7L50 42.6L51 42.6L52 42.5L53 42.4L54 42.3L55 42.3L56 42.2L57 42.1L58 42L59 41.9L60 41.8L61 41.7L62 41.6L63 41.5L64 41.3L65 41.2L66 41.1L67 41L68 40.8L69 40.7L70 40.6L71 40.4L72 40.3L73 40.1L74 40L75 39.8L76 39.6L77 39.5L78 39.3L79 39.1L80 38.9L81 38.7L82 38.5L83 38.4L84 38.2L85 38L86 37.8L87 37.5L88 37.3L89 37.1L90 36.9L91 36.7L92 36.4L93 36.2L94 36L95 35.8L96 35.5L97 35.3L98 35L99 34.8L100 34.6L101 34.3L102 34.1L103 33.8L104 33.6L105 33.3L106 33.1L107 32.8L108 32.6L109 32.3L110 32.1L111 31.8L112 31.6L113 31.4L114 31.1L115 30.9L116 30.6L117 30.4L118 30.2L119 30L120 29.7L121 29.5L122 29.3L123 29.1L124 28.9L125 28.7L126 28.5L127 28.3L128 28.1L129 27.9L130 27.8L131 27.6L132 27.4L133 27.3L134 27.2L135 27L136 26.9L137 26.8L138 26.7L139 26.6L140 26.5L141 26.4L142 26.3L143 26.2L144 26.2L145 26.1L146 26.1L147 26L148 26L149 26L150 26L151 26L152 26L153 26L154 26.1L155 26.1L156 26.2L157 26.2L158 26.3L159 26.4L160 26.5L161 26.6L162 26.7L163 26.8L164 26.9L165 27L166 27.2L167 27.3L168 27.4L169 27.6L170 27.8L171 27.9L172 28.1L173 28.3L174 28.5L175 28.7L176 28.9L177 29.1L178 29.3L179 29.5L180 29.7L181 30L182 30.2L183 30.4L184 30.6L185 30.9L186 31.1L187 31.4L188 31.6L189 31.8L190 32.1L191 32.3L192 32.6L193 32.8L194 33.1L195 33.3L196 33.6L197 33.8L198 34.1L199 34.3L200 34.6L201 34.8L202 35L203 35.3L204 35.5L205 35.8L206 36L207 36.2L208 36.4L209 36.7L210 36.9L211 37.1L212 37.3L213 37.5L214 37.8L215 38L216 38.2L217 38.4L218 38.5L219 38.7L220 38.9L221 39.1L222 39.3L223 39.5L224 39.6L225 39.8L226 40L227 40.1L228 40.3L229 40.4L230 40.6L231 40.7L232 40.8L233 41L234 41.1L235 41.2L236 41.3L237 41.5L238 41.6L239 41.7L240 41.8L241 41.9L242 42L243 42.1L244 42.2L245 42.3L246 42.3L247 42.4L248 42.5L249 42.6L250 42.6L251 42.7L252 42.8L253 42.8L254 42.9L255 43L256 43L257 43.1L258 43.1L259 43.2L260 43.2L261 43.3L262 43.3L263 43.3L264 43.4L265 43.4L266 43.4L267 43.5L268 43.5L269 43.5L270 43.6L271 43.6L272 43.6L273 43.6L274 43.7L275 43.7L276 43.7L277 43.7L278 43.7L279 43.8L280 43.8L281 43.8L282 43.8 L282 44 Z"/>
  <path class="vehicles-in" d="M133.5 44 L133.5 27.2L134.5 27.1L135.5 26.9L136.6 26.8L137.6 26.7L138.6 26.6L139.6 26.5L140.6 26.4L141.6 26.3L142.7 26.2L143.7 26.2L144.7 26.1L145.7 26.1L146.7 26L147.8 26L148.8 26L149.8 26L150.8 26L151.8 26L152.9 26L153.9 26.1L154.9 26.1L155.9 26.2L156.9 26.2L157.9 26.3L159 26.4L160 26.5L161 26.6 L161 44 Z"/>
  <line class="fig-line" x1="12" y1="44" x2="288" y2="44"/>
  <line class="fig-line" x1="18" y1="44" x2="18" y2="48"/>
  <text class="fig-note" x="18" y="60" text-anchor="middle">48</text>
  <line class="fig-line" x1="84" y1="44" x2="84" y2="48"/>
  <text class="fig-note" x="84" y="60" text-anchor="middle">72</text>
  <line class="fig-line" x1="150" y1="44" x2="150" y2="48"/>
  <text class="fig-note" x="150" y="60" text-anchor="middle">96</text>
  <line class="fig-line" x1="216" y1="44" x2="216" y2="48"/>
  <text class="fig-note" x="216" y="60" text-anchor="middle">120</text>
  <line class="fig-line" x1="282" y1="44" x2="282" y2="48"/>
  <text class="fig-note" x="282" y="60" text-anchor="middle">144</text>
  <text class="fig-note" x="8" y="20">one vehicle</text>
  <text class="fig-text" x="292" y="20" text-anchor="end">about 0.25</text>
  <path class="vehicles-mean" d="M120.7 186 L120.7 186L121.7 185.9L122.7 185.9L123.7 185.8L124.7 185.7L125.7 185.5L126.7 185.3L127.7 184.9L128.8 184.4L129.8 183.6L130.8 182.5L131.8 181L132.8 179.1L133.8 176.5L134.8 173.3L135.8 169.3L136.9 164.4L137.9 158.6L138.9 151.8L139.9 144.3L140.9 136L141.9 127.2L142.9 118.2L143.9 109.3L144.9 100.9L146 93.2L147 86.9L148 82L149 79L150 78L151 79L152 82L153 86.9L154 93.2L155.1 100.9L156.1 109.3L157.1 118.2L158.1 127.2L159.1 136L160.1 144.3L161.1 151.8L162.1 158.6L163.1 164.4L164.2 169.3L165.2 173.3L166.2 176.5L167.2 179.1L168.2 181L169.2 182.5L170.2 183.6L171.2 184.4L172.3 184.9L173.3 185.3L174.3 185.5L175.3 185.7L176.3 185.8L177.3 185.9L178.3 185.9L179.3 186 L179.3 186 Z"/>
  <path class="vehicles-in" d="M133.5 186 L133.5 177.4L134.5 174.4L135.5 170.6L136.6 165.9L137.6 160.3L138.6 153.8L139.6 146.4L140.6 138.3L141.6 129.5L142.7 120.5L143.7 111.5L144.7 102.8L145.7 94.9L146.7 88.2L147.8 82.9L148.8 79.5L149.8 78L150.8 78.7L151.8 81.3L152.9 85.9L153.9 92L154.9 99.5L155.9 107.9L156.9 116.9L157.9 125.9L159 134.8L160 143.2L161 150.9 L161 186 Z"/>
  <line class="fig-line" x1="12" y1="186" x2="288" y2="186"/>
  <line class="fig-line" x1="18" y1="186" x2="18" y2="190"/>
  <text class="fig-note" x="18" y="202" text-anchor="middle">48</text>
  <line class="fig-line" x1="84" y1="186" x2="84" y2="190"/>
  <text class="fig-note" x="84" y="202" text-anchor="middle">72</text>
  <line class="fig-line" x1="150" y1="186" x2="150" y2="190"/>
  <text class="fig-note" x="150" y="202" text-anchor="middle">96</text>
  <line class="fig-line" x1="216" y1="186" x2="216" y2="190"/>
  <text class="fig-note" x="216" y="202" text-anchor="middle">120</text>
  <line class="fig-line" x1="282" y1="186" x2="282" y2="190"/>
  <text class="fig-note" x="282" y="202" text-anchor="middle">144</text>
  <text class="fig-text" x="8" y="112">mean of 36</text>
  <text class="fig-text" x="292" y="112" text-anchor="end">0.9210</text>
  <text class="fig-note" x="150" y="220" text-anchor="middle">age in months</text>
</svg>
```

```html figure=axis
<svg viewBox="0 0 300 200" role="img" aria-label="One normal curve above two axes. Mean ages 88, 90, 96, 100 and 104 months line up with z values -3, -2.25, 0, 1.5 and 3. The area between 90 and 100 months, 0.9210, is shaded.">
  <style>.axis-in { fill: var(--accent); fill-opacity: 0.35; } .axis-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .axis-cut { stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="axis-in" d="M60 112 L60 104.4L61 103.9L62 103.5L63 103L64 102.5L65 102L66 101.4L67 100.8L68 100.3L69 99.6L70 99L71 98.3L72 97.7L73 96.9L74 96.2L75 95.4L76 94.7L77 93.8L78 93L79 92.1L80 91.2L81 90.3L82 89.4L83 88.4L84 87.4L85 86.4L86 85.3L87 84.2L88 83.1L89 82L90 80.8L91 79.7L92 78.4L93 77.2L94 76L95 74.7L96 73.4L97 72.1L98 70.8L99 69.4L100 68L101 66.7L102 65.3L103 63.9L104 62.4L105 61L106 59.6L107 58.1L108 56.7L109 55.2L110 53.8L111 52.3L112 50.9L113 49.4L114 48L115 46.5L116 45.1L117 43.7L118 42.3L119 40.9L120 39.5L121 38.2L122 36.9L123 35.6L124 34.3L125 33L126 31.8L127 30.6L128 29.5L129 28.4L130 27.3L131 26.2L132 25.2L133 24.3L134 23.4L135 22.5L136 21.7L137 20.9L138 20.2L139 19.6L140 19L141 18.4L142 17.9L143 17.5L144 17.1L145 16.7L146 16.5L147 16.3L148 16.1L149 16L150 16L151 16L152 16.1L153 16.3L154 16.5L155 16.7L156 17.1L157 17.5L158 17.9L159 18.4L160 19L161 19.6L162 20.2L163 20.9L164 21.7L165 22.5L166 23.4L167 24.3L168 25.2L169 26.2L170 27.3L171 28.4L172 29.5L173 30.6L174 31.8L175 33L176 34.3L177 35.6L178 36.9L179 38.2L180 39.5L181 40.9L182 42.3L183 43.7L184 45.1L185 46.5L186 48L187 49.4L188 50.9L189 52.3L190 53.8L191 55.2L192 56.7L193 58.1L194 59.6L195 61L196 62.4L197 63.9L198 65.3L199 66.7L200 68L201 69.4L202 70.8L203 72.1L204 73.4L205 74.7L206 76L207 77.2L208 78.4L209 79.7L210 80.8 L210 112 Z"/>
  <path class="axis-curve" d="M14 111.7L15 111.7L16 111.6L17 111.6L18 111.6L19 111.5L20 111.5L21 111.5L22 111.4L23 111.4L24 111.3L25 111.3L26 111.2L27 111.2L28 111.1L29 111L30 110.9L31 110.9L32 110.8L33 110.7L34 110.6L35 110.5L36 110.3L37 110.2L38 110.1L39 110L40 109.8L41 109.7L42 109.5L43 109.3L44 109.1L45 108.9L46 108.7L47 108.5L48 108.3L49 108L50 107.8L51 107.5L52 107.2L53 106.9L54 106.6L55 106.3L56 105.9L57 105.6L58 105.2L59 104.8L60 104.4L61 103.9L62 103.5L63 103L64 102.5L65 102L66 101.4L67 100.8L68 100.3L69 99.6L70 99L71 98.3L72 97.7L73 96.9L74 96.2L75 95.4L76 94.7L77 93.8L78 93L79 92.1L80 91.2L81 90.3L82 89.4L83 88.4L84 87.4L85 86.4L86 85.3L87 84.2L88 83.1L89 82L90 80.8L91 79.7L92 78.4L93 77.2L94 76L95 74.7L96 73.4L97 72.1L98 70.8L99 69.4L100 68L101 66.7L102 65.3L103 63.9L104 62.4L105 61L106 59.6L107 58.1L108 56.7L109 55.2L110 53.8L111 52.3L112 50.9L113 49.4L114 48L115 46.5L116 45.1L117 43.7L118 42.3L119 40.9L120 39.5L121 38.2L122 36.9L123 35.6L124 34.3L125 33L126 31.8L127 30.6L128 29.5L129 28.4L130 27.3L131 26.2L132 25.2L133 24.3L134 23.4L135 22.5L136 21.7L137 20.9L138 20.2L139 19.6L140 19L141 18.4L142 17.9L143 17.5L144 17.1L145 16.7L146 16.5L147 16.3L148 16.1L149 16L150 16L151 16L152 16.1L153 16.3L154 16.5L155 16.7L156 17.1L157 17.5L158 17.9L159 18.4L160 19L161 19.6L162 20.2L163 20.9L164 21.7L165 22.5L166 23.4L167 24.3L168 25.2L169 26.2L170 27.3L171 28.4L172 29.5L173 30.6L174 31.8L175 33L176 34.3L177 35.6L178 36.9L179 38.2L180 39.5L181 40.9L182 42.3L183 43.7L184 45.1L185 46.5L186 48L187 49.4L188 50.9L189 52.3L190 53.8L191 55.2L192 56.7L193 58.1L194 59.6L195 61L196 62.4L197 63.9L198 65.3L199 66.7L200 68L201 69.4L202 70.8L203 72.1L204 73.4L205 74.7L206 76L207 77.2L208 78.4L209 79.7L210 80.8L211 82L212 83.1L213 84.2L214 85.3L215 86.4L216 87.4L217 88.4L218 89.4L219 90.3L220 91.2L221 92.1L222 93L223 93.8L224 94.7L225 95.4L226 96.2L227 96.9L228 97.7L229 98.3L230 99L231 99.6L232 100.3L233 100.8L234 101.4L235 102L236 102.5L237 103L238 103.5L239 103.9L240 104.4L241 104.8L242 105.2L243 105.6L244 105.9L245 106.3L246 106.6L247 106.9L248 107.2L249 107.5L250 107.8L251 108L252 108.3L253 108.5L254 108.7L255 108.9L256 109.1L257 109.3L258 109.5L259 109.7L260 109.8L261 110L262 110.1L263 110.2L264 110.3L265 110.5L266 110.6L267 110.7L268 110.8L269 110.9L270 110.9L271 111L272 111.1L273 111.2L274 111.2L275 111.3L276 111.3L277 111.4L278 111.4L279 111.5L280 111.5L281 111.5L282 111.6L283 111.6L284 111.6L285 111.7L286 111.7"/>
  <line class="axis-cut" x1="60" y1="104.4" x2="60" y2="112"/>
  <line class="fig-line" stroke-dasharray="3 3" x1="60" y1="132" x2="60" y2="160"/>
  <line class="axis-cut" x1="210" y1="80.8" x2="210" y2="112"/>
  <line class="fig-line" stroke-dasharray="3 3" x1="210" y1="132" x2="210" y2="160"/>
  <line class="fig-line" x1="12" y1="112" x2="288" y2="112"/>
  <line class="fig-line" x1="12" y1="160" x2="288" y2="160"/>
  <line class="fig-line" x1="30" y1="112" x2="30" y2="116"/>
  <text class="fig-note" x="30" y="128" text-anchor="middle">88</text>
  <line class="fig-line" x1="30" y1="160" x2="30" y2="164"/>
  <text class="fig-note" x="30" y="176" text-anchor="middle">−3</text>
  <line class="fig-line" x1="60" y1="112" x2="60" y2="116"/>
  <text class="fig-text" x="60" y="128" text-anchor="middle">90</text>
  <line class="fig-line" x1="60" y1="160" x2="60" y2="164"/>
  <text class="fig-text" x="60" y="176" text-anchor="middle">−2.25</text>
  <line class="fig-line" x1="150" y1="112" x2="150" y2="116"/>
  <text class="fig-note" x="150" y="128" text-anchor="middle">96</text>
  <line class="fig-line" x1="150" y1="160" x2="150" y2="164"/>
  <text class="fig-note" x="150" y="176" text-anchor="middle">0</text>
  <line class="fig-line" x1="210" y1="112" x2="210" y2="116"/>
  <text class="fig-text" x="210" y="128" text-anchor="middle">100</text>
  <line class="fig-line" x1="210" y1="160" x2="210" y2="164"/>
  <text class="fig-text" x="210" y="176" text-anchor="middle">1.5</text>
  <line class="fig-line" x1="270" y1="112" x2="270" y2="116"/>
  <text class="fig-note" x="270" y="128" text-anchor="middle">104</text>
  <line class="fig-line" x1="270" y1="160" x2="270" y2="164"/>
  <text class="fig-note" x="270" y="176" text-anchor="middle">3</text>
  <text class="fig-note" x="150" y="146" text-anchor="middle">mean age, months</text>
  <text class="fig-note" x="150" y="192" text-anchor="middle">standard errors from 96, z</text>
  <text class="fig-text" x="150" y="84" text-anchor="middle">0.9210</text>
</svg>
```

```html figure=factor
<svg viewBox="0 0 300 230" role="img" aria-label="The correction factor against the share of the population in the sample. It starts at 1, is 0.935 for 45 of 350 and 0.841 for 30 of 100, and falls to 0 when the whole population is drawn. The strip below 5% is marked: leave the factor out.">
  <style>.factor-skip { fill: var(--muted); fill-opacity: 0.3; } .factor-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .factor-dot { fill: var(--accent); stroke: var(--fg); }</style>
  <rect class="factor-skip" x="44" y="40" width="12" height="150"/>
  <line class="fig-line" stroke-dasharray="3 3" x1="44" y1="40" x2="284" y2="40"/>
  <line class="fig-line" x1="116" y1="63.9" x2="116" y2="92"/>
  <line class="fig-line" x1="74.9" y1="32" x2="74.9" y2="49.8"/>
  <path class="factor-curve" d="M44.7 40L48.8 41.3L52.9 42.6L57 43.9L61.1 45.2L65.3 46.6L69.4 47.9L73.5 49.3L77.6 50.7L81.7 52.1L85.8 53.5L89.9 54.9L94.1 56.4L98.2 57.8L102.3 59.3L106.4 60.8L110.5 62.3L114.6 63.8L118.7 65.4L122.9 66.9L127 68.5L131.1 70.1L135.2 71.7L139.3 73.4L143.4 75L147.5 76.7L151.7 78.5L155.8 80.2L159.9 82L164 83.8L168.1 85.6L172.2 87.5L176.3 89.4L180.5 91.3L184.6 93.3L188.7 95.3L192.8 97.4L196.9 99.5L201 101.7L205.1 103.9L209.3 106.2L213.4 108.5L217.5 110.9L221.6 113.4L225.7 116L229.8 118.6L233.9 121.4L238.1 124.3L242.2 127.3L246.3 130.5L250.4 133.8L254.5 137.3L258.6 141.2L262.7 145.3L266.9 149.9L271 155L275.1 161L277.1 164.6L277.8 165.9L278.5 167.3L279.2 168.8L279.9 170.3L280.6 172L281.3 173.9L281.9 176.1L282.6 178.6L283.3 182L284 190"/>
  <line class="fig-line" x1="44" y1="190" x2="284" y2="190"/>
  <line class="fig-line" x1="44" y1="190" x2="44" y2="36"/>
  <line class="fig-line" x1="40" y1="190" x2="44" y2="190"/>
  <text class="fig-note" x="36" y="189" text-anchor="end">0</text>
  <line class="fig-line" x1="40" y1="115" x2="44" y2="115"/>
  <text class="fig-note" x="36" y="119" text-anchor="end">0.5</text>
  <line class="fig-line" x1="40" y1="40" x2="44" y2="40"/>
  <text class="fig-note" x="36" y="44" text-anchor="end">1</text>
  <line class="fig-line" x1="44" y1="190" x2="44" y2="194"/>
  <text class="fig-note" x="44" y="206" text-anchor="middle">0</text>
  <line class="fig-line" x1="104" y1="190" x2="104" y2="194"/>
  <text class="fig-note" x="104" y="206" text-anchor="middle">25%</text>
  <line class="fig-line" x1="164" y1="190" x2="164" y2="194"/>
  <text class="fig-note" x="164" y="206" text-anchor="middle">50%</text>
  <line class="fig-line" x1="224" y1="190" x2="224" y2="194"/>
  <text class="fig-note" x="224" y="206" text-anchor="middle">75%</text>
  <line class="fig-line" x1="284" y1="190" x2="284" y2="194"/>
  <text class="fig-note" x="276" y="206" text-anchor="middle">100%</text>
  <circle class="factor-dot" cx="74.9" cy="49.8" r="4"/>
  <circle class="factor-dot" cx="116" cy="63.9" r="4"/>
  <text class="fig-text" x="78.9" y="33">45 of 350: 0.935</text>
  <text class="fig-text" x="116" y="105" text-anchor="middle">30 of 100: 0.841</text>
  <text class="fig-note" x="62" y="146">below 5%:</text>
  <text class="fig-note" x="62" y="160">leave it out</text>
  <text class="fig-note" x="8" y="12">correction factor</text>
  <text class="fig-note" x="164" y="222" text-anchor="middle">share of the population, n/N</text>
</svg>
```

```html figure=beyond
<svg viewBox="0 0 300 172" role="img" aria-label="A standard normal curve on an axis with -7.07, 0 and 7.07 marked, which are 35, 40 and 45 minutes. The curve is flat on the axis long before 7.07. A line below shows the reach of the z table, about -3.9 to 3.9.">
  <style>.beyond-in { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); stroke-width: 1.5; } .beyond-cut { stroke: var(--fg); stroke-width: 1.5; } .beyond-span { fill: none; stroke: var(--fg); }</style>
  <path class="beyond-in" d="M29.8 100 L29.8 100L30.8 100L31.8 100L32.8 100L33.8 100L34.8 100L35.8 100L36.8 100L37.8 100L38.8 100L39.8 100L40.8 100L41.8 100L42.8 100L43.8 100L44.8 100L45.8 100L46.8 100L47.8 100L48.8 100L49.8 100L50.8 100L51.8 100L52.8 100L53.8 100L54.8 100L55.8 100L56.8 100L57.8 100L58.8 100L59.8 100L60.8 100L61.8 100L62.8 100L63.9 100L64.9 100L65.9 100L66.9 100L67.9 100L68.9 100L69.9 100L70.9 100L71.9 100L72.9 100L73.9 100L74.9 100L75.9 100L76.9 100L77.9 100L78.9 100L79.9 100L80.9 100L81.9 100L82.9 100L83.9 100L84.9 100L85.9 99.9L86.9 99.9L87.9 99.9L88.9 99.9L89.9 99.9L90.9 99.8L91.9 99.8L92.9 99.7L93.9 99.7L94.9 99.6L95.9 99.5L96.9 99.4L97.9 99.3L98.9 99.2L99.9 99L100.9 98.8L101.9 98.6L102.9 98.4L103.9 98.1L104.9 97.7L105.9 97.4L106.9 96.9L107.9 96.4L108.9 95.9L109.9 95.3L110.9 94.6L111.9 93.8L112.9 92.9L113.9 92L114.9 90.9L115.9 89.8L116.9 88.5L117.9 87.2L118.9 85.7L119.9 84.1L120.9 82.4L122 80.5L123 78.6L124 76.5L125 74.3L126 72L127 69.7L128 67.2L129 64.7L130 62L131 59.4L132 56.7L133 54L134 51.3L135 48.6L136 45.9L137 43.3L138 40.8L139 38.4L140 36.1L141 34L142 32L143 30.2L144 28.6L145 27.2L146 26.1L147 25.2L148 24.5L149 24.1L150 24L151 24.1L152 24.5L153 25.2L154 26.1L155 27.2L156 28.6L157 30.2L158 32L159 34L160 36.1L161 38.4L162 40.8L163 43.3L164 45.9L165 48.6L166 51.3L167 54L168 56.7L169 59.4L170 62L171 64.7L172 67.2L173 69.7L174 72L175 74.3L176 76.5L177 78.6L178 80.5L179.1 82.4L180.1 84.1L181.1 85.7L182.1 87.2L183.1 88.5L184.1 89.8L185.1 90.9L186.1 92L187.1 92.9L188.1 93.8L189.1 94.6L190.1 95.3L191.1 95.9L192.1 96.4L193.1 96.9L194.1 97.4L195.1 97.7L196.1 98.1L197.1 98.4L198.1 98.6L199.1 98.8L200.1 99L201.1 99.2L202.1 99.3L203.1 99.4L204.1 99.5L205.1 99.6L206.1 99.7L207.1 99.7L208.1 99.8L209.1 99.8L210.1 99.9L211.1 99.9L212.1 99.9L213.1 99.9L214.1 99.9L215.1 100L216.1 100L217.1 100L218.1 100L219.1 100L220.1 100L221.1 100L222.1 100L223.1 100L224.1 100L225.1 100L226.1 100L227.1 100L228.1 100L229.1 100L230.1 100L231.1 100L232.1 100L233.1 100L234.1 100L235.1 100L236.1 100L237.2 100L238.2 100L239.2 100L240.2 100L241.2 100L242.2 100L243.2 100L244.2 100L245.2 100L246.2 100L247.2 100L248.2 100L249.2 100L250.2 100L251.2 100L252.2 100L253.2 100L254.2 100L255.2 100L256.2 100L257.2 100L258.2 100L259.2 100L260.2 100L261.2 100L262.2 100L263.2 100L264.2 100L265.2 100L266.2 100L267.2 100L268.2 100L269.2 100L270.2 100 L270.2 100 Z"/>
  <line class="fig-line" x1="12" y1="100" x2="288" y2="100"/>
  <line class="beyond-cut" x1="29.8" y1="76" x2="29.8" y2="100"/>
  <line class="beyond-cut" x1="270.2" y1="76" x2="270.2" y2="100"/>
  <line class="fig-line" x1="29.8" y1="100" x2="29.8" y2="104"/>
  <text class="fig-text" x="29.8" y="116" text-anchor="middle">−7.07</text>
  <text class="fig-note" x="29.8" y="130" text-anchor="middle">35 min</text>
  <line class="fig-line" x1="150" y1="100" x2="150" y2="104"/>
  <text class="fig-note" x="150" y="116" text-anchor="middle">0</text>
  <text class="fig-note" x="150" y="130" text-anchor="middle">40 min</text>
  <line class="fig-line" x1="270.2" y1="100" x2="270.2" y2="104"/>
  <text class="fig-text" x="270.2" y="116" text-anchor="middle">7.07</text>
  <text class="fig-note" x="270.2" y="130" text-anchor="middle">45 min</text>
  <path class="beyond-span" d="M83.7 144 V152 M83.7 148 H216.3 M216.3 144 V152"/>
  <text class="fig-note" x="150" y="166" text-anchor="middle">the table ends near 3.9 each way</text>
</svg>
```
