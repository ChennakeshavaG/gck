---
title: "The sampling distribution of the mean"
date: 2026-12-19
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Why every sample gives a different mean, how the means spread out, and why four times the sample only halves the uncertainty."
---

In an [earlier post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/06-populations-samples-and-statistics/), we looked at a small company with 100 employees and a [population](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/06-populations-samples-and-statistics/) mean wage of about 2162. We drew ten [samples](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/06-populations-samples-and-statistics/) of 8 to 12 people each, and the ten sample means ranged from 1338.00 to 3035.33. No two were the same, and none hit 2162 exactly.

The sample mean depends on which members chance picks, so it is a [random variable](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/). The fact that it changes from one sample to the next is called [sampling variation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/06-populations-samples-and-statistics/).

In practice you draw one sample and get one mean. How far from the population mean could it be? To answer that, you need the pattern of all the means that could have come up: how they spread and where they concentrate. With 100 employees the number of possible samples is enormous, so we will start with populations small enough to list every sample.

Before we get to the examples, two symbols. $\bar X$ is the sample mean treated as a random variable, before any sample is drawn. $\bar x$ is the number you actually get for one particular sample.

## Every sample from three numbers

Take a population of three values: 2, 4, 6. That is the entire population, not a sample, so $N = 3$ and the population mean is $\mu = 4$.

We will draw samples of size $n = 2$, [with replacement](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/): the first number is put back before the second draw. That means 2 and 2 can happen, and the two draws are independent. Order counts, so (2, 4) and (4, 2) are two different samples. There are $3 \times 3 = 9$ ordered pairs, each equally likely with probability $\frac19$.

The three population values are equally common. Will the nine sample means be spread just as evenly? Think about it before looking at the figure below.

```figure
pairs
All nine pairs from the population 2, 4, 6, with their means shown as dots on one axis.
```

They are not evenly spread (the ring marks the mean of each row of dots, 4 in both). A mean of 2 requires both draws to come up low, so only the pair (2, 2) gives it. But a mean of 4 comes from three different pairs: (2, 6), (4, 4), and (6, 2). Whenever one draw is high and the other is low, they cancel out and the mean lands in the middle. That piling-up in the centre is the key pattern.

Written out as a [probability distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/):

| $\bar x$ | pairs | chance |
| --- | --- | --- |
| 2 | 1 | $\frac19$ |
| 3 | 2 | $\frac29$ |
| 4 | 3 | $\frac39$ |
| 5 | 2 | $\frac29$ |
| 6 | 1 | $\frac19$ |

Now for the summary numbers. The mean of the nine sample means is $\frac{36}{9} = 4$, the same as the population mean $\mu$.

The population [variance](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/) is computed by [dividing by the count](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/), not by one less, because these three values are the whole population with nothing left out:

$$
\begin{aligned}
\sigma^2 &= \tfrac13\big((2-4)^2 + (4-4)^2 \\
&\qquad + (6-4)^2\big) \\
&= \frac{8}{3} \approx 2.67
\end{aligned}
$$

The variance of the nine means works the same way: all nine are the complete set of possible sample means, so we divide by 9. The squared distances from 4 are 4, 1, 1, 0, 0, 0, 1, 1, 4, totalling 12.

$$
\frac{12}{9} = \frac{4}{3} \approx 1.33
$$

That is exactly half of $\frac{8}{3}$. The variance was cut in half because the sample size is $n = 2$. We will see why shortly.

## A larger population

Now take eight numbers: 54, 55, 59, 63, 64, 68, 69, 70. The population size is $N = 8$, the sum is 502, and $\mu = 62.75$. The population variance is $\sigma^2 \approx 33.94$ and the population SD is $\sigma \approx 5.83$, dividing by 8 because these eight values are the whole population.

Again draw $n = 2$ with replacement. There are 8 choices for the first draw and 8 for the second, giving $8 \times 8 = 64$ ordered pairs.

```figure
means
All 64 sample means in an 8 by 8 table, shaded by how many means share each interval.
```

Each cell holds the mean of one pair: the row gives the first number and the column gives the second. A darker cell means that more of the 64 means share its interval. The pair (54, 54) gives 54, the pair (54, 55) gives 54.5, and the pair (68, 54) gives 61. The table is symmetric about the diagonal: (55, 54) and (54, 55) have the same mean.

To see the shape of these 64 means, group them into intervals 2.5 wide, starting at 53.75. There is no fixed rule for choosing intervals: take equal widths that together cover everything from the smallest value, 54, to the largest, 70. Here the edges fall at .25 and .75, where no mean can land (all means are whole numbers or end in .5), so no value sits on a boundary. Other interval widths give the same general picture: for example, intervals 4 wide starting at 52.75 give counts of 6, 11, 26, 15, 6. Very narrow intervals look ragged.

| interval | population | means |
| --- | --- | --- |
| 53.75 to 56.25 | 2 | 4 |
| 56.25 to 58.75 | 0 | 6 |
| 58.75 to 61.25 | 1 | 11 |
| 61.25 to 63.75 | 1 | 17 |
| 63.75 to 66.25 | 1 | 11 |
| 66.25 to 68.75 | 1 | 9 |
| 68.75 to 71.25 | 2 | 6 |

The 17 means in the 61.25 to 63.75 interval are the outlined cells in the figure. They run along the diagonal from bottom left to top right, where a low first draw meets a high second draw and vice versa.

The population has two values at each end and a gap after the first two. What shape would you expect from the 64 means?

```figure
piles
Histograms of the population and the sample means on the same axis.
```

In both histograms the height of a bar is the share of the group in that interval, the ring marks the mean, and the line reaches one SD to each side. The population histogram is flat, with a gap and no clear shape. The histogram of the means has a single peak in the middle and falls off on both sides. It already looks a little like the bell of the [normal distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/), and this is only $n = 2$. Whether it gets closer to normal as $n$ grows is the subject of the next post, on [the central limit theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/02-the-central-limit-theorem/).

The distribution is not exactly normal: there are only 25 distinct mean values, and the counts are not symmetric (11 and 11 on either side of the peak, but then 6 and 9, and 4 and 6 at the ends).

The mean of all 64 sample means is 62.75, exactly the same as $\mu$. The SD of the 64 means is 4.12, and that equals $\frac{5.83}{\sqrt{2}}$. The variance of the means is 16.97, which is half of 33.94. Once again, with $n = 2$, the variance is halved.

One way to see what this tighter spread means: 43 of the 64 sample means fall within 4 of 62.75, about 67%. In the population itself, only 3 of the 8 values (59, 63, 64) are within 4 of the mean, about 38%. Averages cluster more than individual values do.

Here is the same calculation by computer:

```python
from itertools import product
from statistics import mean, pstdev

population = [54, 55, 59, 63, 64, 68, 69, 70]
n = 2
means = [mean(s) for s in product(population, repeat=n)]

print(len(means))                          # 64
print(mean(population), mean(means))       # 62.75 62.75
print(round(pstdev(population), 2))        # 5.83
print(round(pstdev(means), 2))             # 4.12
print(round(pstdev(population) / n**0.5, 2))  # 4.12
```

The function `pstdev` computes the SD by dividing by the count, and `product(..., repeat=n)` generates every ordered sample with replacement. Change `n` to 3 and there are $8^3 = 512$ samples. The mean is still 62.75, and the SD of the means becomes $3.36 = \frac{5.83}{\sqrt{3}}$.

## The sampling distribution and standard error

The **sampling distribution** of a [statistic](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/06-populations-samples-and-statistics/) is the [probability distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/) of that statistic over all possible samples of one fixed size, drawn in one fixed way from one population. Any statistic has one: the sample variance, the sample proportion, and so on. Here we are looking at the mean.

The sampling distribution depends on three things: the population, the sample size $n$, and how the sample is drawn (with or without replacement, for instance).

Three distributions are easy to mix up:

| which | made of |
| --- | --- |
| population | every single value |
| one sample | the $n$ values drawn |
| sampling distribution | one mean per possible sample |

The **standard error** (SE) is the SD of a sampling distribution. For the sample mean, it is the SD of all the possible sample means.

Write $\mu_{\bar x}$ for the mean of all the sample means, and $\sigma_{\bar x}$ for their SD (the standard error of the mean). The two rules that emerged from our examples hold in general:

$$
\mu_{\bar x} = \mu, \quad
\sigma_{\bar x} = \frac{\sigma}{\sqrt n}
$$

The first rule holds for any random sample where each member of the population is equally likely at each draw, whether the sampling is with or without replacement.

The second rule needs independent draws and a finite $\sigma$. Sampling with replacement gives independent draws. Sampling without replacement from a population much larger than the sample comes very close, so the rule is used there too (a common rule of thumb: the sample should be under 5% of the population).

Without replacement from a small population, the standard error is smaller than $\frac{\sigma}{\sqrt n}$; a correction factor for that case is covered in [a later post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/03-probabilities-for-a-sample-mean/). You can check with our first example: draw from 2, 4, 6 without replacement, and the possible samples of two are (2, 4), (2, 6), (4, 2), (4, 6), (6, 2), (6, 4), giving means 3, 4, 3, 5, 4, 5. The mean of those is still 4, but the variance is $\frac{2}{3}$, not $\frac{4}{3}$.

Under these conditions, both rules hold for any shape of population and any sample size, even $n = 2$. Neither rule says anything about the means being normally distributed.

One thing to be careful about: $\mu_{\bar x} = \mu$ is about the mean of **all** the sample means. Any single sample mean can miss badly. The pair (54, 54) gives a mean of 54, far from 62.75.

In both of our examples, the mean of the sample means matched the population mean exactly: 4 and 4, 62.75 and 62.75. The two means are equal; it is the spreads that differ.

## Why the rules hold

Call the draws $X_1, \dots, X_n$. Each has the population's distribution, so each has mean $\mu$ and variance $\sigma^2$. The sample mean is:

$$
\bar X = \frac{1}{n}(X_1 + \dots + X_n)
$$

For the [expected value](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/): the expected value of a sum is always the sum of the expected values, and [a constant factor comes out](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/). So:

$$
E(\bar X) = \frac{1}{n} \times n\mu = \mu
$$

For the variance: when the draws are independent, [variances add, and a constant factor comes out squared](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/). So:

$$
\begin{aligned}
V(\bar X) &= \frac{1}{n^2}
  \times n\sigma^2 \\
&= \frac{\sigma^2}{n}
\end{aligned}
$$

Take the square root and you get $\frac{\sigma}{\sqrt n}$.

When $n = 2$, the variance is halved, exactly as we saw in both examples. In that earlier post, the [average of two dice](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/) had half the variance of a single die, for the same reason.

In plain terms: high draws and low draws partly cancel in an average. For all $n$ draws to come up high together is rare, so extreme means are unlikely.

A common slip is dividing $\sigma$ by $n$ instead of by $\sqrt n$. It is the variance that is divided by $n$. The SD, being the square root of the variance, is divided by $\sqrt n$.

## How the standard error falls

To halve the standard error, how much larger a sample do you need? Twice as large?

```figure
root
The standard error plotted against sample size.
```

Four times as large. Replacing $n$ with $4n$:

$$
\frac{\sigma}{\sqrt{4n}}
= \frac{1}{2} \times \frac{\sigma}{\sqrt n}
$$

Using $\sigma = 5.83$ as a concrete case:

| $n$ | SE |
| --- | --- |
| 1 | 5.83 |
| 4 | 2.91 |
| 16 | 1.46 |
| 36 | 0.97 |
| 64 | 0.73 |

When $n = 1$, the mean of a single value is just the value itself, so the SE equals $\sigma$ and the sampling distribution is the population.

From 1 to 4, from 4 to 16, and from 16 to 64: each jump multiplies the sample size by 4 and cuts the SE in half. The curve is steep at first and then nearly flat. Each additional member helps less than the one before. To divide the SE by 10, you need 100 times the sample.

## SD or standard error?

The SD $\sigma$ measures how far single values lie from the mean. It describes one person, one measurement, one data point.

The standard error $\frac{\sigma}{\sqrt n}$ measures how far the mean of $n$ values lies from the population mean. It describes one average.

A concrete example: suppose the heights of adults have $\mu = 170$ cm and $\sigma = 7$ cm. A single randomly chosen adult is typically about 7 cm away from 170. But the mean height of 49 random adults has an SE of $\frac{7}{\sqrt{49}} = 1$ cm. A sample mean is much more precise than a single measurement.

As $n$ grows, the SE shrinks, but $\sigma$ stays the same. People do not become more alike when you measure more of them.

The SD of the values inside one sample, usually called $s$ (computed by [dividing by $n - 1$](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-dividing-by-n-minus-1-and-two-coefficients/)), is an [estimator](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/06-populations-samples-and-statistics/) of $\sigma$. It is not the standard error. In practice, $\sigma$ is usually unknown, so $\frac{s}{\sqrt n}$ is used as an estimate of the SE.

The rule of thumb: if the question is about one value, use $\sigma$. If the question is about an average of $n$ values, use $\frac{\sigma}{\sqrt n}$.

One more thing to watch: the size of each sample is $n$. Taking more samples of the same size does not shrink the SE. It only shows the same sampling distribution more clearly.

This matters directly in machine learning. The average loss on a mini-batch or a test set of $n$ rows is a sample mean. When the rows are drawn independently, four times the rows halves the SE of that average.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $N$ | "capital N", number of values in the population |
| $n$ | "n", size of each sample |
| $\mu$ | "mu", population mean |
| $\sigma$ | "sigma", population SD |
| $\bar X$ | "X bar", the sample mean as a random variable |
| $\bar x$ | "x bar", its value for one sample |
| $\mu_{\bar x}$ | "mu sub x bar", mean of all the sample means |
| $\sigma_{\bar x}$ | "sigma sub x bar", SD of all the sample means (the standard error) |

## What to remember

- The sample mean is a random variable. Its distribution over all samples of one size is the sampling distribution.
- Centre: $\mu$. Spread: $\frac{\sigma}{\sqrt n}$, the standard error, for independent draws.
- In both examples the means pile up in the middle, even though the population does not.
- To halve the standard error, you need four times the sample.
- Question about one value: use SD. Question about one average: use SE.

## Test yourself

1. Population: 1, 3, 8. List all sample means for $n = 2$ with replacement. Find their mean and their variance.

2. $\sigma = 12$. What is the SE for $n = 9$? For $n = 36$?

3. $\sigma = 20$. What is the smallest $n$ that gives an SE of at most 2.5?

4. SD or SE? (a) How much one delivery time differs from the average. (b) How far the average of 50 delivery times may be from the true average.

5. Find the error: "$\sigma = 10$, $n = 25$, so the SE is $10/25 = 0.4$."

6. From an earlier post: why do variances add for the two draws, and when would they not?

7. Draw from memory: the dots for the population 2, 4, 6 and for the nine sample means, on one axis. Mark the mean of each group.

> **Answers.**
>
> 1. The nine means are: 1, 2, 4.5, 2, 3, 5.5, 4.5, 5.5, 8. The mean is 4, which equals $\mu$. The population variance is $\sigma^2 = \frac{26}{3} \approx 8.67$. The variance of the means is $\frac{13}{3} \approx 4.33$, exactly half.
>
> 2. For $n = 9$: $\frac{12}{\sqrt{9}} = 4$. For $n = 36$: $\frac{12}{\sqrt{36}} = 2$. Four times the sample, half the SE.
>
> 3. $\frac{20}{\sqrt n} \le 2.5$ gives $\sqrt n \ge 8$, so $n \ge 64$. The smallest is $n = 64$.
>
> 4. (a) SD. (b) SE.
>
> 5. The variance is divided by $n$, not the SD: $\frac{100}{25} = 4$. The SE is $\sqrt{4} = 2$.
>
> 6. The draws are independent, because of replacement. Without replacement from a small population, the draws are dependent, and the rule that variances add fails.
>
> 7. The population has one dot each at 2, 4, 6. The means have 1 dot at 2, 2 dots at 3, 3 dots at 4, 2 dots at 5, 1 dot at 6. Both groups balance at 4.

## Figures

```html figure=pairs
<svg viewBox="0 0 300 278" role="img" aria-label="A 3 by 3 table of the means of all pairs from 2, 4, 6. Below, on one axis, the three numbers and the nine means: one mean of 2, two of 3, three of 4, two of 5, one of 6. Both balance at 4.">
  <style>.pairs-cell { fill: var(--surface); stroke: var(--muted); } .pairs-mid { fill: var(--accent); fill-opacity: 0.35; } .pairs-pop { fill: var(--muted); } .pairs-dot { fill: var(--accent); } .pairs-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 2; }</style>
  <text class="fig-note" x="182" y="16" text-anchor="middle">second number</text>
  <text class="fig-note" x="8" y="86">first number</text>
  <text class="fig-note" x="138" y="36" text-anchor="middle">2</text>
  <text class="fig-note" x="102" y="62" text-anchor="middle">2</text>
  <rect class="pairs-cell" x="116" y="44" width="44" height="28"/>
  <text class="fig-text" x="138" y="62" text-anchor="middle">2</text>
  <rect class="pairs-cell" x="160" y="44" width="44" height="28"/>
  <text class="fig-text" x="182" y="62" text-anchor="middle">3</text>
  <rect class="pairs-cell pairs-mid" x="204" y="44" width="44" height="28"/>
  <text class="fig-text" x="226" y="62" text-anchor="middle">4</text>
  <text class="fig-note" x="182" y="36" text-anchor="middle">4</text>
  <text class="fig-note" x="102" y="90" text-anchor="middle">4</text>
  <rect class="pairs-cell" x="116" y="72" width="44" height="28"/>
  <text class="fig-text" x="138" y="90" text-anchor="middle">3</text>
  <rect class="pairs-cell pairs-mid" x="160" y="72" width="44" height="28"/>
  <text class="fig-text" x="182" y="90" text-anchor="middle">4</text>
  <rect class="pairs-cell" x="204" y="72" width="44" height="28"/>
  <text class="fig-text" x="226" y="90" text-anchor="middle">5</text>
  <text class="fig-note" x="226" y="36" text-anchor="middle">6</text>
  <text class="fig-note" x="102" y="118" text-anchor="middle">6</text>
  <rect class="pairs-cell pairs-mid" x="116" y="100" width="44" height="28"/>
  <text class="fig-text" x="138" y="118" text-anchor="middle">4</text>
  <rect class="pairs-cell" x="160" y="100" width="44" height="28"/>
  <text class="fig-text" x="182" y="118" text-anchor="middle">5</text>
  <rect class="pairs-cell" x="204" y="100" width="44" height="28"/>
  <text class="fig-text" x="226" y="118" text-anchor="middle">6</text>
  <text class="fig-note" x="8" y="154">population: 3 numbers</text>
  <circle class="pairs-pop" cx="40" cy="172" r="5"/>
  <circle class="pairs-pop" cx="150" cy="172" r="5"/>
  <circle class="pairs-pop" cx="260" cy="172" r="5"/>
  <line class="fig-line" x1="24" y1="180" x2="276" y2="180"/>
  <text class="fig-text" x="8" y="204">means: 9 samples</text>
  <circle class="pairs-dot" cx="40" cy="240" r="5"/>
  <circle class="pairs-dot" cx="95" cy="240" r="5"/>
  <circle class="pairs-dot" cx="95" cy="227" r="5"/>
  <circle class="pairs-dot" cx="150" cy="240" r="5"/>
  <circle class="pairs-dot" cx="150" cy="227" r="5"/>
  <circle class="pairs-dot" cx="150" cy="214" r="5"/>
  <circle class="pairs-dot" cx="205" cy="240" r="5"/>
  <circle class="pairs-dot" cx="205" cy="227" r="5"/>
  <circle class="pairs-dot" cx="260" cy="240" r="5"/>
  <line class="fig-line" x1="24" y1="248" x2="276" y2="248"/>
  <circle class="pairs-ring" cx="150" cy="180" r="5"/>
  <circle class="pairs-ring" cx="150" cy="248" r="5"/>
  <text class="fig-note" x="40" y="268" text-anchor="middle">2</text>
  <text class="fig-note" x="95" y="268" text-anchor="middle">3</text>
  <text class="fig-note" x="150" y="268" text-anchor="middle">4</text>
  <text class="fig-note" x="205" y="268" text-anchor="middle">5</text>
  <text class="fig-note" x="260" y="268" text-anchor="middle">6</text>
</svg>
```

```html figure=means
<svg viewBox="0 0 300 238" role="img" aria-label="An 8 by 8 table of the means of all 64 pairs from 54, 55, 59, 63, 64, 68, 69, 70. The shade shows how many means share the interval. The 17 means from 61.25 to 63.75 are darkest and outlined, along the diagonal from bottom left to top right.">
  <style>.means-cell { fill: var(--accent); stroke: var(--line); } .means-mid { fill: none; stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-note" x="166" y="14" text-anchor="middle">second number</text>
  <text class="fig-note" x="8" y="14">first</text>
  <text class="fig-note" x="39" y="32" text-anchor="middle">54</text>
  <text class="fig-note" x="11" y="54" text-anchor="middle">54</text>
  <text class="fig-note" x="73" y="32" text-anchor="middle">55</text>
  <text class="fig-note" x="11" y="78" text-anchor="middle">55</text>
  <text class="fig-note" x="107" y="32" text-anchor="middle">59</text>
  <text class="fig-note" x="11" y="102" text-anchor="middle">59</text>
  <text class="fig-note" x="141" y="32" text-anchor="middle">63</text>
  <text class="fig-note" x="11" y="126" text-anchor="middle">63</text>
  <text class="fig-note" x="175" y="32" text-anchor="middle">64</text>
  <text class="fig-note" x="11" y="150" text-anchor="middle">64</text>
  <text class="fig-note" x="209" y="32" text-anchor="middle">68</text>
  <text class="fig-note" x="11" y="174" text-anchor="middle">68</text>
  <text class="fig-note" x="243" y="32" text-anchor="middle">69</text>
  <text class="fig-note" x="11" y="198" text-anchor="middle">69</text>
  <text class="fig-note" x="277" y="32" text-anchor="middle">70</text>
  <text class="fig-note" x="11" y="222" text-anchor="middle">70</text>
  <rect class="means-cell" x="22" y="38" width="34" height="24" fill-opacity="0.08"/>
  <text class="fig-text" x="39" y="54" text-anchor="middle">54</text>
  <rect class="means-cell" x="56" y="38" width="34" height="24" fill-opacity="0.08"/>
  <text class="fig-text" x="73" y="54" text-anchor="middle">54.5</text>
  <rect class="means-cell" x="90" y="38" width="34" height="24" fill-opacity="0.13"/>
  <text class="fig-text" x="107" y="54" text-anchor="middle">56.5</text>
  <rect class="means-cell" x="124" y="38" width="34" height="24" fill-opacity="0.13"/>
  <text class="fig-text" x="141" y="54" text-anchor="middle">58.5</text>
  <rect class="means-cell" x="158" y="38" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="175" y="54" text-anchor="middle">59</text>
  <rect class="means-cell" x="192" y="38" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="209" y="54" text-anchor="middle">61</text>
  <rect class="means-cell" x="226" y="38" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="243" y="54" text-anchor="middle">61.5</text>
  <rect class="means-cell" x="260" y="38" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="277" y="54" text-anchor="middle">62</text>
  <rect class="means-cell" x="22" y="62" width="34" height="24" fill-opacity="0.08"/>
  <text class="fig-text" x="39" y="78" text-anchor="middle">54.5</text>
  <rect class="means-cell" x="56" y="62" width="34" height="24" fill-opacity="0.08"/>
  <text class="fig-text" x="73" y="78" text-anchor="middle">55</text>
  <rect class="means-cell" x="90" y="62" width="34" height="24" fill-opacity="0.13"/>
  <text class="fig-text" x="107" y="78" text-anchor="middle">57</text>
  <rect class="means-cell" x="124" y="62" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="141" y="78" text-anchor="middle">59</text>
  <rect class="means-cell" x="158" y="62" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="175" y="78" text-anchor="middle">59.5</text>
  <rect class="means-cell" x="192" y="62" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="209" y="78" text-anchor="middle">61.5</text>
  <rect class="means-cell" x="226" y="62" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="243" y="78" text-anchor="middle">62</text>
  <rect class="means-cell" x="260" y="62" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="277" y="78" text-anchor="middle">62.5</text>
  <rect class="means-cell" x="22" y="86" width="34" height="24" fill-opacity="0.13"/>
  <text class="fig-text" x="39" y="102" text-anchor="middle">56.5</text>
  <rect class="means-cell" x="56" y="86" width="34" height="24" fill-opacity="0.13"/>
  <text class="fig-text" x="73" y="102" text-anchor="middle">57</text>
  <rect class="means-cell" x="90" y="86" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="107" y="102" text-anchor="middle">59</text>
  <rect class="means-cell" x="124" y="86" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="141" y="102" text-anchor="middle">61</text>
  <rect class="means-cell" x="158" y="86" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="175" y="102" text-anchor="middle">61.5</text>
  <rect class="means-cell" x="192" y="86" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="209" y="102" text-anchor="middle">63.5</text>
  <rect class="means-cell" x="226" y="86" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="243" y="102" text-anchor="middle">64</text>
  <rect class="means-cell" x="260" y="86" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="277" y="102" text-anchor="middle">64.5</text>
  <rect class="means-cell" x="22" y="110" width="34" height="24" fill-opacity="0.13"/>
  <text class="fig-text" x="39" y="126" text-anchor="middle">58.5</text>
  <rect class="means-cell" x="56" y="110" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="73" y="126" text-anchor="middle">59</text>
  <rect class="means-cell" x="90" y="110" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="107" y="126" text-anchor="middle">61</text>
  <rect class="means-cell" x="124" y="110" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="141" y="126" text-anchor="middle">63</text>
  <rect class="means-cell" x="158" y="110" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="175" y="126" text-anchor="middle">63.5</text>
  <rect class="means-cell" x="192" y="110" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="209" y="126" text-anchor="middle">65.5</text>
  <rect class="means-cell" x="226" y="110" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="243" y="126" text-anchor="middle">66</text>
  <rect class="means-cell" x="260" y="110" width="34" height="24" fill-opacity="0.19"/>
  <text class="fig-text" x="277" y="126" text-anchor="middle">66.5</text>
  <rect class="means-cell" x="22" y="134" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="39" y="150" text-anchor="middle">59</text>
  <rect class="means-cell" x="56" y="134" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="73" y="150" text-anchor="middle">59.5</text>
  <rect class="means-cell" x="90" y="134" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="107" y="150" text-anchor="middle">61.5</text>
  <rect class="means-cell" x="124" y="134" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="141" y="150" text-anchor="middle">63.5</text>
  <rect class="means-cell" x="158" y="134" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="175" y="150" text-anchor="middle">64</text>
  <rect class="means-cell" x="192" y="134" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="209" y="150" text-anchor="middle">66</text>
  <rect class="means-cell" x="226" y="134" width="34" height="24" fill-opacity="0.19"/>
  <text class="fig-text" x="243" y="150" text-anchor="middle">66.5</text>
  <rect class="means-cell" x="260" y="134" width="34" height="24" fill-opacity="0.19"/>
  <text class="fig-text" x="277" y="150" text-anchor="middle">67</text>
  <rect class="means-cell" x="22" y="158" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="39" y="174" text-anchor="middle">61</text>
  <rect class="means-cell" x="56" y="158" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="73" y="174" text-anchor="middle">61.5</text>
  <rect class="means-cell" x="90" y="158" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="107" y="174" text-anchor="middle">63.5</text>
  <rect class="means-cell" x="124" y="158" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="141" y="174" text-anchor="middle">65.5</text>
  <rect class="means-cell" x="158" y="158" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="175" y="174" text-anchor="middle">66</text>
  <rect class="means-cell" x="192" y="158" width="34" height="24" fill-opacity="0.19"/>
  <text class="fig-text" x="209" y="174" text-anchor="middle">68</text>
  <rect class="means-cell" x="226" y="158" width="34" height="24" fill-opacity="0.19"/>
  <text class="fig-text" x="243" y="174" text-anchor="middle">68.5</text>
  <rect class="means-cell" x="260" y="158" width="34" height="24" fill-opacity="0.13"/>
  <text class="fig-text" x="277" y="174" text-anchor="middle">69</text>
  <rect class="means-cell" x="22" y="182" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="39" y="198" text-anchor="middle">61.5</text>
  <rect class="means-cell" x="56" y="182" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="73" y="198" text-anchor="middle">62</text>
  <rect class="means-cell" x="90" y="182" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="107" y="198" text-anchor="middle">64</text>
  <rect class="means-cell" x="124" y="182" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="141" y="198" text-anchor="middle">66</text>
  <rect class="means-cell" x="158" y="182" width="34" height="24" fill-opacity="0.19"/>
  <text class="fig-text" x="175" y="198" text-anchor="middle">66.5</text>
  <rect class="means-cell" x="192" y="182" width="34" height="24" fill-opacity="0.19"/>
  <text class="fig-text" x="209" y="198" text-anchor="middle">68.5</text>
  <rect class="means-cell" x="226" y="182" width="34" height="24" fill-opacity="0.13"/>
  <text class="fig-text" x="243" y="198" text-anchor="middle">69</text>
  <rect class="means-cell" x="260" y="182" width="34" height="24" fill-opacity="0.13"/>
  <text class="fig-text" x="277" y="198" text-anchor="middle">69.5</text>
  <rect class="means-cell" x="22" y="206" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="39" y="222" text-anchor="middle">62</text>
  <rect class="means-cell" x="56" y="206" width="34" height="24" fill-opacity="0.36"/>
  <text class="fig-text" x="73" y="222" text-anchor="middle">62.5</text>
  <rect class="means-cell" x="90" y="206" width="34" height="24" fill-opacity="0.23"/>
  <text class="fig-text" x="107" y="222" text-anchor="middle">64.5</text>
  <rect class="means-cell" x="124" y="206" width="34" height="24" fill-opacity="0.19"/>
  <text class="fig-text" x="141" y="222" text-anchor="middle">66.5</text>
  <rect class="means-cell" x="158" y="206" width="34" height="24" fill-opacity="0.19"/>
  <text class="fig-text" x="175" y="222" text-anchor="middle">67</text>
  <rect class="means-cell" x="192" y="206" width="34" height="24" fill-opacity="0.13"/>
  <text class="fig-text" x="209" y="222" text-anchor="middle">69</text>
  <rect class="means-cell" x="226" y="206" width="34" height="24" fill-opacity="0.13"/>
  <text class="fig-text" x="243" y="222" text-anchor="middle">69.5</text>
  <rect class="means-cell" x="260" y="206" width="34" height="24" fill-opacity="0.13"/>
  <text class="fig-text" x="277" y="222" text-anchor="middle">70</text>
  <rect class="means-mid" x="226" y="38" width="34" height="24"/>
  <rect class="means-mid" x="260" y="38" width="34" height="24"/>
  <rect class="means-mid" x="192" y="62" width="34" height="24"/>
  <rect class="means-mid" x="226" y="62" width="34" height="24"/>
  <rect class="means-mid" x="260" y="62" width="34" height="24"/>
  <rect class="means-mid" x="158" y="86" width="34" height="24"/>
  <rect class="means-mid" x="192" y="86" width="34" height="24"/>
  <rect class="means-mid" x="124" y="110" width="34" height="24"/>
  <rect class="means-mid" x="158" y="110" width="34" height="24"/>
  <rect class="means-mid" x="90" y="134" width="34" height="24"/>
  <rect class="means-mid" x="124" y="134" width="34" height="24"/>
  <rect class="means-mid" x="56" y="158" width="34" height="24"/>
  <rect class="means-mid" x="90" y="158" width="34" height="24"/>
  <rect class="means-mid" x="22" y="182" width="34" height="24"/>
  <rect class="means-mid" x="56" y="182" width="34" height="24"/>
  <rect class="means-mid" x="22" y="206" width="34" height="24"/>
  <rect class="means-mid" x="56" y="206" width="34" height="24"/>
</svg>
```

```html figure=piles
<svg viewBox="0 0 300 352" role="img" aria-label="Two histograms on one axis. The population of 8 has counts 2, 0, 1, 1, 1, 1, 2, flat with a gap. The 64 means have counts 4, 6, 11, 17, 11, 9, 6, with one peak in the middle. Both have mean 62.75; the SDs are 5.83 and 4.12.">
  <style>.piles-pop { fill: var(--muted); fill-opacity: 0.4; stroke: var(--muted); } .piles-bar { fill: var(--accent); fill-opacity: 0.55; stroke: var(--accent); } .piles-sd { fill: none; stroke: var(--fg); stroke-width: 2; } .piles-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 2; }</style>
  <text class="fig-note" x="8" y="12">population: 8 numbers</text>
  <rect class="piles-pop" x="17.0" y="41.0" width="36.29" height="75.0"/>
  <text class="fig-note" x="35.14" y="36" text-anchor="middle">2</text>
  <text class="fig-note" x="73.43" y="111" text-anchor="middle">0</text>
  <rect class="piles-pop" x="93.57" y="78.5" width="36.29" height="37.5"/>
  <text class="fig-note" x="111.71" y="73.5" text-anchor="middle">1</text>
  <rect class="piles-pop" x="131.86" y="78.5" width="36.29" height="37.5"/>
  <text class="fig-note" x="150" y="73.5" text-anchor="middle">1</text>
  <rect class="piles-pop" x="170.14" y="78.5" width="36.29" height="37.5"/>
  <text class="fig-note" x="188.28" y="73.5" text-anchor="middle">1</text>
  <rect class="piles-pop" x="208.43" y="78.5" width="36.29" height="37.5"/>
  <text class="fig-note" x="226.57" y="73.5" text-anchor="middle">1</text>
  <rect class="piles-pop" x="246.71" y="41.0" width="36.29" height="75.0"/>
  <text class="fig-note" x="264.85" y="36" text-anchor="middle">2</text>
  <line class="fig-line" x1="12" y1="116" x2="288" y2="116"/>
  <line class="fig-line" x1="35.14" y1="116" x2="35.14" y2="120"/>
  <text class="fig-note" x="35.14" y="132" text-anchor="middle">55</text>
  <line class="fig-line" x1="111.71" y1="116" x2="111.71" y2="120"/>
  <text class="fig-note" x="111.71" y="132" text-anchor="middle">60</text>
  <line class="fig-line" x1="188.29" y1="116" x2="188.29" y2="120"/>
  <text class="fig-note" x="188.29" y="132" text-anchor="middle">65</text>
  <line class="fig-line" x1="264.86" y1="116" x2="264.86" y2="120"/>
  <text class="fig-note" x="264.86" y="132" text-anchor="middle">70</text>
  <path class="piles-sd" d="M64.61 146 H243.04 M64.61 141 V151 M243.04 141 V151"/>
  <circle class="piles-ring" cx="153.83" cy="146" r="4"/>
  <text class="fig-note" x="153.83" y="166" text-anchor="middle">SD 5.83 each side</text>
  <text class="fig-text" x="8" y="188">means: 64 samples of 2</text>
  <rect class="piles-bar" x="17.0" y="273.25" width="36.29" height="18.75"/>
  <text class="fig-text" x="35.14" y="268.25" text-anchor="middle">4</text>
  <rect class="piles-bar" x="55.29" y="263.88" width="36.29" height="28.12"/>
  <text class="fig-text" x="73.43" y="258.88" text-anchor="middle">6</text>
  <rect class="piles-bar" x="93.57" y="240.44" width="36.29" height="51.56"/>
  <text class="fig-text" x="111.71" y="235.44" text-anchor="middle">11</text>
  <rect class="piles-bar" x="131.86" y="212.31" width="36.29" height="79.69"/>
  <text class="fig-text" x="150" y="207.31" text-anchor="middle">17</text>
  <rect class="piles-bar" x="170.14" y="240.44" width="36.29" height="51.56"/>
  <text class="fig-text" x="188.28" y="235.44" text-anchor="middle">11</text>
  <rect class="piles-bar" x="208.43" y="249.81" width="36.29" height="42.19"/>
  <text class="fig-text" x="226.57" y="244.81" text-anchor="middle">9</text>
  <rect class="piles-bar" x="246.71" y="263.88" width="36.29" height="28.12"/>
  <text class="fig-text" x="264.85" y="258.88" text-anchor="middle">6</text>
  <line class="fig-line" x1="12" y1="292" x2="288" y2="292"/>
  <line class="fig-line" x1="35.14" y1="292" x2="35.14" y2="296"/>
  <text class="fig-note" x="35.14" y="308" text-anchor="middle">55</text>
  <line class="fig-line" x1="111.71" y1="292" x2="111.71" y2="296"/>
  <text class="fig-note" x="111.71" y="308" text-anchor="middle">60</text>
  <line class="fig-line" x1="188.29" y1="292" x2="188.29" y2="296"/>
  <text class="fig-note" x="188.29" y="308" text-anchor="middle">65</text>
  <line class="fig-line" x1="264.86" y1="292" x2="264.86" y2="296"/>
  <text class="fig-note" x="264.86" y="308" text-anchor="middle">70</text>
  <path class="piles-sd" d="M90.74 322 H216.91 M90.74 317 V327 M216.91 317 V327"/>
  <circle class="piles-ring" cx="153.83" cy="322" r="4"/>
  <text class="fig-note" x="153.83" y="342" text-anchor="middle">SD 4.12 each side</text>
</svg>
```

```html figure=root
<svg viewBox="0 0 300 218" role="img" aria-label="The standard error falls as the sample size grows, fast at first and then slowly: 5.83 at n = 1, 2.91 at 4, 1.46 at 16, 0.97 at 36.">
  <style>.root-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .root-dot { fill: var(--accent); }</style>
  <text class="fig-note" x="8" y="14">standard error</text>
  <text class="fig-note" x="18" y="180" text-anchor="middle">0</text>
  <text class="fig-note" x="18" y="132" text-anchor="middle">2</text>
  <text class="fig-note" x="18" y="84" text-anchor="middle">4</text>
  <text class="fig-note" x="18" y="36" text-anchor="middle">6</text>
  <line class="fig-line" x1="32" y1="176" x2="288" y2="176"/>
  <line class="fig-line" x1="32" y1="27.2" x2="32" y2="176"/>
  <path class="root-curve" d="M39.0 36.19 L40.75 50.95 L42.5 61.84 L44.25 70.31 L46.0 77.14 L47.75 82.79 L49.5 87.57 L51.25 91.69 L53.0 95.28 L54.75 98.45 L56.5 101.27 L58.25 103.8 L60.0 106.09 L61.75 108.18 L63.5 110.09 L65.25 111.85 L67.0 113.47 L68.75 114.98 L70.5 116.38 L72.25 117.69 L74.0 118.92 L75.75 120.07 L77.5 121.16 L79.25 122.19 L81.0 123.16 L82.75 124.07 L84.5 124.95 L86.25 125.78 L88 126.57 L95 129.4 L102 131.79 L109 133.84 L116 135.64 L123 137.22 L130 138.63 L137 139.9 L144 141.05 L151 142.09 L158 143.05 L165 143.92 L172 144.74 L179 145.49 L186 146.19 L193 146.85 L200 147.46 L207 148.04 L214 148.58 L221 149.09 L228 149.58 L235 150.04 L242 150.47 L249 150.89 L256 151.28 L263 151.66 L270 152.02 L277 152.37 L284 152.7"/>
  <circle class="root-dot" cx="39" cy="36.19" r="4.5"/>
  <text class="fig-text" x="49" y="40.19">5.83</text>
  <line class="fig-line" x1="39" y1="176" x2="39" y2="180"/>
  <text class="fig-note" x="39" y="193" text-anchor="middle">1</text>
  <circle class="root-dot" cx="60" cy="106.09" r="4.5"/>
  <text class="fig-text" x="70" y="102.09">2.91</text>
  <line class="fig-line" x1="60" y1="176" x2="60" y2="180"/>
  <text class="fig-note" x="60" y="193" text-anchor="middle">4</text>
  <circle class="root-dot" cx="144" cy="141.05" r="4.5"/>
  <text class="fig-text" x="144" y="130.05" text-anchor="middle">1.46</text>
  <line class="fig-line" x1="144" y1="176" x2="144" y2="180"/>
  <text class="fig-note" x="144" y="193" text-anchor="middle">16</text>
  <circle class="root-dot" cx="284" cy="152.7" r="4.5"/>
  <text class="fig-text" x="282" y="141.7" text-anchor="middle">0.97</text>
  <line class="fig-line" x1="284" y1="176" x2="284" y2="180"/>
  <text class="fig-note" x="284" y="193" text-anchor="middle">36</text>
  <text class="fig-note" x="160" y="210" text-anchor="middle">sample size n</text>
</svg>
```
