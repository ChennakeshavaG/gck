---
title: "Confidence intervals and sample size"
date: 2026-12-19
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "From a single sample mean to a range for the population mean with a stated level of confidence, and how many observations that range needs."
---

A phone company wants to know how many minutes a month its residential users call, on average. Surveying every user is too expensive, so it picks 85 bills at random. The mean of those 85 bills is 510 minutes.

That 510 is one sample's answer. Another 85 bills would give another mean. The mean of all users is almost surely not exactly 510. How far off could it be?

The number 510 is a **point estimate**: a single number from a sample, used in place of an unknown population value. The sample mean $\bar x$ estimates the population mean $\mu$. The sample SD $s$ ([divisor $n - 1$](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-dividing-by-n-minus-1-and-two-coefficients/)) estimates $\sigma$. The sample proportion $\hat p$ estimates the population proportion $P$. A point estimate is only as good as the sample is representative, and it says nothing about its own error.

An **interval estimate** does better: it gives a range from the sample, together with a stated level of confidence. That is what this post builds.

In earlier posts, $\mu$ was known and the question was what chance a sample mean $\bar x$ had of landing in some region. Here the direction is the other way round: $\bar x$ is known and $\mu$ is what we want.

## Turning the question round

From the post on the [sampling distribution of the mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/), we know that (under conditions listed below) the sampling distribution of $\bar X$ is [normal](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/) or close to it, centred at $\mu$, with a standard deviation equal to the [standard error](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/) $\frac{\sigma}{\sqrt n}$.

The middle 95% of a normal curve runs from $-1.96$ to $1.96$ standard deviations ([z table](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/)). So 95% of all sample means lie within 1.96 standard errors of $\mu$.

Now think about it from the sample's side. If $\bar x$ is within 1.96 standard errors of $\mu$, how far is $\mu$ from $\bar x$?

```figure
reach
Why an interval of 1.96 standard errors each way catches the population mean for 95 percent of samples. SE is the standard error. The curve shows all sample means, and below it are two samples, one that catches the population mean and one that misses.
```

The same distance, seen from the other end. Go 1.96 standard errors each way from $\bar x$: that interval reaches $\mu$ exactly when $\bar x$ was within 1.96 standard errors of $\mu$. And that happens for 95% of samples. In the figure, the filled dot is a sample mean inside the shaded part, and its interval reaches $\mu$. The hollow dot is outside, and its interval, though equally long, stops short.

In symbols, each line below is the same statement rewritten:

$$
\begin{aligned}
-1.96 &\le \frac{\bar X - \mu}
  {\sigma/\sqrt n} \le 1.96
\end{aligned}
$$

$$
\begin{aligned}
-1.96\tfrac{\sigma}{\sqrt n}
  &\le \bar X - \mu
  \le 1.96\tfrac{\sigma}{\sqrt n}
\end{aligned}
$$

$$
\begin{aligned}
\bar X - 1.96\tfrac{\sigma}{\sqrt n}
  &\le \mu \\
  &\le \bar X + 1.96\tfrac{\sigma}{\sqrt n}
\end{aligned}
$$

From the first line to the second: multiply every part by the standard error $\frac{\sigma}{\sqrt n}$. It is positive, so the inequality signs keep their direction. From the second to the third: subtract $\bar X$ from every part, then change all signs, which reverses the inequalities. The result is that $\mu$ sits between $\bar X$ minus 1.96 standard errors and $\bar X$ plus 1.96 standard errors.

## The formula

The **confidence interval** for $\mu$ when $\sigma$ is known is:

$$
\bar x \pm z_{\alpha/2}\,
  \frac{\sigma}{\sqrt n}
$$

The part after $\pm$ is the **margin of error**. The interval runs from $\bar x$ minus the margin to $\bar x$ plus the margin, so its full length is two margins.

This is a pattern that comes back for every estimate: estimate $\pm$ $z$ times the standard error of the estimate.

The formula needs all of these conditions to hold:

- The sample is random, with independent draws. If the sample is 5% or more of the population and nobody is picked twice, draws are not independent enough and a correction factor is needed (covered below).
- $\sigma$ is known, for example from earlier studies.
- The population is normal (then any $n$ works and the confidence level is exact), or $n \ge 30$ as a rule of thumb, the population is not very lopsided, and the level is approximate. The reason is that the [central limit theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/02-the-central-limit-theorem/) makes $\bar X$ approximately normal for large $n$.

When $\sigma$ is not known and you have only the [sample SD $s$](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-dividing-by-n-minus-1-and-two-coefficients/), the common shortcut for $n \ge 30$ is to put $s$ in place of $\sigma$. That is an approximation. For small $n$ with a normal population, $z$ gives an interval that is too short, because it leaves out the extra uncertainty in $s$. The fix is the [t distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/06-the-t-chi-square-and-f-distributions/), the subject of the next post.

One more thing the margin of error does not cover: bias. If the sample was not truly random, if respondents gave wrong answers, or if the instrument was faulty, no amount of data corrects those problems.

## The confidence level and alpha

The **confidence level** is the share of samples whose interval catches $\mu$. In the example above it is 95%, but 90%, 98% and 99% are also common.

$\alpha$ ("alpha") is the rest: $1$ minus the confidence level. At 95%, $\alpha = 0.05$. It is the share of samples whose interval misses $\mu$.

Because the normal curve is symmetric, that miss is split equally between the two tails: each tail holds $\frac{\alpha}{2}$.

```figure
tails
The middle 1 minus alpha of the standard normal curve, with alpha over 2 in each tail, cut at plus and minus 1.96 for a 95 percent level.
```

$z_{\alpha/2}$ is the $z$ value with area $\frac{\alpha}{2}$ to its right. The [z table](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/) gives left areas, so you look up $1 - \frac{\alpha}{2}$ inside the table. For 95%: $\alpha = 0.05$, each tail is 0.025, the left area is 0.975, and $z = 1.96$.

A common slip: looking up 0.95 for a 95% interval. That gives 1.645, which is actually the $z$ value for a 90% level.

| Level | $\frac{\alpha}{2}$ | $z_{\alpha/2}$ |
| --- | --- | --- |
| 90% | 0.05 | 1.645 |
| 95% | 0.025 | 1.96 |
| 98% | 0.01 | 2.33 |
| 99% | 0.005 | 2.576 |

At 99%, some tables and books round $z$ to 2.58, or 2.575. The last digits of the final answer can differ depending on which you use.

## Worked example: phone bills

Given: $n = 85$, $\bar x = 510$ minutes, $\sigma = 46$ minutes (from earlier studies). Find a 95% confidence interval for the mean of all users.

First check the conditions. The sample is random. $\sigma$ is known. $85 \ge 30$, so the times need not be normal, as long as they are not very lopsided. The number of residential users is far more than $20 \times 85$, so no correction factor is needed.

$$
\begin{aligned}
\text{SE}
  &= \frac{46}{\sqrt{85}}
  \approx 4.989 \\
\text{margin}
  &= 1.96 \times 4.989
  \approx 9.78 \\
\text{from} &\quad
  510 - 9.78 = 500.22 \\
\text{to} &\quad
  510 + 9.78 = 519.78
\end{aligned}
$$

We are 95% confident that the mean of all residential users is between 500.22 and 519.78 minutes a month.

A common slip here: using $\sigma = 46$ directly in the margin instead of the standard error 4.989. That gives a margin of about 90 minutes, which is a range for single users (and only if calls are normally distributed), not for the mean.

## What "95% confident" means

The population mean $\mu$ is one fixed number. It does not move. What changes from sample to sample is $\bar x$, and with it the interval. The 95% belongs to the **method**: over many random samples, about 95% of the intervals built this way contain $\mu$. About 5% miss.

Suppose we choose a population ourselves, so that its true mean is known. A computer draws 20 independent samples from it and builds 20 intervals at 95%. How many of those 20 would you expect to miss?

```figure
twenty
Twenty samples from a population with mean 500 and known SD 50. Each sample has 100 values and a margin of 9.8. The dashed line is the true mean. Nineteen intervals cross it. One, drawn thick with a hollow dot, misses.
```

About 1 in 20, on average. Not exactly one in every set of 20, because each interval catches or misses independently. The chance that none of the 20 misses is about 0.36, the chance of exactly one miss is about 0.38, and the chance of two or more misses is about 0.26.

In practice you draw one sample and build one interval. There is no dashed line to tell you whether your interval is one of the misses.

There is a subtle shift that matters. Before the sample is drawn, there is a 0.95 chance that the interval to come will contain $\mu$. That is a correct probability statement. But after the interval is on paper (500.22 to 519.78), both ends are fixed and $\mu$ is fixed. The interval either contains $\mu$ or it does not. Nothing random is left, so it is not correct to say "$\mu$ is inside with probability 0.95."

The safe wording is: "95% confident that $\mu$ is between 500.22 and 519.78." That is shorthand for: made by a method that catches $\mu$ for 95% of samples.

A likeness: 95% of a batch of keys open a certain door. Pick one key. It opens the door or it does not, but you would feel 95% confident it works.

| Said about 500.22 to 519.78 | Right? |
| --- | --- |
| Made by a method that catches $\mu$ in 95% of samples | Yes |
| $\mu$ is inside with probability 0.95 | No |
| 95% of users call this long | No |

The second column in the table: "No, nothing random is left" for the probability claim. "No, the interval is about the mean, not about single users" for the third row. A fourth common mistake is "95% of new sample means fall inside 500.22 to 519.78." That is wrong because new sample means gather around $\mu$, not around 510.

<details class="answers">
<summary>Deeper: an interval that does give a probability</summary>

Another school of statistics, called Bayesian, treats $\mu$ itself as random with a prior distribution (what is believed about $\mu$ before the data), and can then state a probability for $\mu$ after seeing the data. Its interval has a different name, the credible interval.

</details>

### Seeing it in Python

```python
import random
from math import sqrt
from statistics import NormalDist, mean

random.seed(7)
mu, sigma, n = 500, 50, 100          # we choose the truth
z = NormalDist().inv_cdf(0.975)      # 1.96
margin = z * sigma / sqrt(n)         # 9.8

def catches():
    x_bar = mean(random.gauss(mu, sigma)
                 for _ in range(n))
    return x_bar - margin <= mu <= x_bar + margin

print(round(z, 2), round(margin, 1))            # 1.96 9.8
print(sum(catches() for _ in range(20)))        # 19
print(sum(catches() for _ in range(10000)))     # 9526
```

The first 20 samples are the ones shown in the figure above. Then 10,000 more: 9,526 catch $\mu$, which is 95.3%. A different seed would give slightly different counts.

## Wider or narrower

Using the same 85 phone bills, what happens if you ask for 99% confidence instead of 95%? Will the interval be longer or shorter?

```figure
levels
Three intervals at 90, 95 and 99 percent for the phone bills, all centred at the sample mean 510.
```

The standard error is still 4.989. Here are the three levels side by side:

| Level | Margin | Interval |
| --- | --- | --- |
| 90% | 8.21 | 501.79 to 518.21 |
| 95% | 9.78 | 500.22 to 519.78 |
| 99% | 12.85 | 497.15 to 522.85 |

Higher confidence means a wider interval. To catch $\mu$ for a larger share of samples, the interval must reach further. The price is a less precise statement. At 100% the interval would have no ends at all, which is useless.

The margin is $z_{\alpha/2}\frac{\sigma}{\sqrt n}$. Holding the other parts fixed:

- Raise the confidence level: $z_{\alpha/2}$ grows, interval wider.
- Larger $\sigma$: more spread in the population, interval wider.
- Larger $n$: interval narrower, but only by the square root. [Four times the sample halves the standard error](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/), so it halves the margin too. For the phone bills, $n = 340$ would give a 95% margin of about 4.89 instead of 9.78.
- Moving $\bar x$ shifts the interval left or right but does not change its length.

## When the sample is 5% of the population or more

A company has 800 engineers. 50 are chosen at random, with nobody picked twice. Their mean age is 34.3 years, and $\sigma = 8$ years is known from earlier records. Find a 98% confidence interval for the mean age of all 800.

The sample is large enough: $50 \ge 30$. But $\frac{50}{800} = 6.25\%$, which is above 5%. The draws are not independent enough, and the [finite population correction factor](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/03-probabilities-for-a-sample-mean/) must multiply the standard error.

$$
\begin{aligned}
\frac{8}{\sqrt{50}}
  &\approx 1.131 \\
\sqrt{\frac{800 - 50}{800 - 1}}
  &= \sqrt{\frac{750}{799}} \\
  &\approx 0.969
\end{aligned}
$$

$$
\begin{aligned}
\text{SE}
  &\approx 1.131 \times 0.969
  \approx 1.096 \\
\text{margin}
  &\approx 2.33 \times 1.096
  \approx 2.55
\end{aligned}
$$

The interval is $34.3 \pm 2.55$: 31.75 to 36.85 years. Without the correction factor the margin would be 2.64 and the interval 31.66 to 36.94, a little too wide.

## How large a sample?

Sometimes the question runs the other way: you choose the margin of error first, before any sample is drawn, and want to know the smallest $n$ that achieves it.

Let $e$ be the largest margin of error you will accept. (This is a length, not the number 2.718.) Set the margin formula equal to $e$ and solve for $n$:

$$
\begin{aligned}
z_{\alpha/2}\,\frac{\sigma}{\sqrt n}
  &= e \\
\sqrt n
  &= \frac{z_{\alpha/2}\,\sigma}{e} \\
n &= \left(
  \frac{z_{\alpha/2}\,\sigma}{e}
  \right)^2
\end{aligned}
$$

**Always round up**, even from 208.1 to 209. Any $n$ smaller than the formula gives a margin larger than $e$. A value that is already a whole number stays as it is.

Notice that $\bar x$ does not appear: the margin does not depend on the sample mean. You do need $\sigma$ before the sample is drawn, so it comes from an earlier study or from the SD of a small trial sample. That makes the answer an estimate too.

The same conditions apply as for the interval: random sample, population normal or the resulting $n \ge 30$, and the sample under 5% of the population. For a small population, the correction factor means fewer observations are enough.

### Worked example: the canteen

In a trial, 49 workers stayed in the canteen for 45 minutes on average, with an SD of 14 minutes. How many workers must be sampled for a margin of error of 2.5 minutes or less, at 99% confidence?

The SD of 14 from the 49 workers stands in for $\sigma$. From the table, $z = 2.576$ for 99%, and $e = 2.5$. The mean of 45 and the trial size of 49 are not used in the formula.

$$
\begin{aligned}
n &= \left(
  \frac{2.576 \times 14}{2.5}
  \right)^2 \\
&\approx 14.426^2
  \approx 208.1
\end{aligned}
$$

Round up: 209 workers in all. As a check: $n = 208$ gives a margin of 2.5006, just above 2.5, while $n = 209$ gives 2.4946, just below.

Common slips: rounding down to 208, forgetting the square (writing 15 instead of 209), or using $z = 2.33$, which belongs to 98%.

### Worked example: medical expenses

A large company wants to estimate the mean yearly family medical expenses of its employees. From an earlier study, the SD is about \$400. At 95% confidence, how large a sample is needed for the sample mean to be correct to within (a) \$50 and (b) \$25?

Part (a):

$$
\begin{aligned}
n &= \left(
  \frac{1.96 \times 400}{50}
  \right)^2 \\
&= 15.68^2
  \approx 245.9
\end{aligned}
$$

So 246 families.

Before working part (b), consider: the margin has been cut in half. Does that mean twice the sample?

Part (b):

$$
\begin{aligned}
n &= \left(
  \frac{1.96 \times 400}{25}
  \right)^2 \\
&= 31.36^2
  \approx 983.4
\end{aligned}
$$

So 984 families. Half the margin requires four times the sample, not twice, because $e$ is squared in the denominator.

```figure
size
Sample size against margin of error for a standard deviation of 400 dollars at 95 percent confidence. Precision gets expensive on the left side of the curve.
```

A note on wording: "correct to within \$50" and "margin of error of at most \$50" both mean $e = 50$. The margin is the distance from the centre to one end, not the full length of the interval (which is $2e$).

## A confidence interval for a proportion

Sometimes the unknown is a share of a population rather than an average. The population proportion is $P$, and the sample proportion is $\hat p = \frac{x}{n}$, with $\hat q = 1 - \hat p$. Recall from the post on [the sampling distribution of a proportion](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/04-the-sampling-distribution-of-a-proportion/) that the standard error of $\hat p$ is $\sqrt{PQ/n}$, where $Q = 1 - P$. A proportion is a [mean of 1s and 0s](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/), so the same pattern (estimate $\pm$ $z$ times standard error) works.

There is one wrinkle: the standard error contains $P$, which is the very thing we want. The practical fix is to substitute $\hat p$ in its place:

$$
\hat p \pm z_{\alpha/2}
  \sqrt{\frac{\hat p\,\hat q}{n}}
$$

The conditions: a random sample, $n\hat p \ge 15$ and $n\hat q \ge 15$ (the [rule of 15](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/04-the-sampling-distribution-of-a-proportion/)), and the sample under 5% of the population. The confidence level is approximate.

**Example.** In a poll, 630 of 1,200 voters say they would vote for a certain candidate. Find a 95% confidence interval for $P$.

$\hat p = \frac{630}{1200} = 0.525$ and $\hat q = 0.475$. Both counts (630 and 570) are far above 15.

$$
\begin{aligned}
\text{SE}
  &= \sqrt{\frac{0.525 \times 0.475}
  {1200}} \\
  &\approx 0.01442
\end{aligned}
$$

$$
\begin{aligned}
\text{margin}
  &= 1.96 \times 0.01442 \\
  &\approx 0.0283
\end{aligned}
$$

The interval is 0.497 to 0.553, or between 49.7% and 55.3% of all voters. The interval contains values below 0.5: the sample shows a majority, but at 95% confidence a population majority is not settled.

<details class="answers">
<summary>Deeper: sample size for a proportion</summary>

The formula is $n = \frac{z_{\alpha/2}^2\,\hat p\hat q}{e^2}$, with $\hat p$ from an earlier study. If nothing is known, use $\hat p = 0.5$, the value that makes $\hat p\hat q$ as large as possible, so $n$ is surely enough. For a margin of 0.03 at 95%:

$$
\begin{aligned}
n &= \frac{1.96^2 \times 0.25}
  {0.03^2}
  \approx 1067.1
\end{aligned}
$$

So 1,068 people. This is one reason many opinion polls ask about 1,000 people.

</details>

## The difference of two means

When you have two populations and two **independent** random samples, both large ($n_1, n_2 \ge 30$), the confidence interval for $\mu_1 - \mu_2$ is:

$$
\begin{aligned}
(\bar x_1 - \bar x_2)
  &\pm z_{\alpha/2} \\
  &\times \sqrt{
  \frac{s_1^2}{n_1}
  + \frac{s_2^2}{n_2}}
\end{aligned}
$$

The variances of independent quantities add, even for a difference, so it is a plus sign under the root. Here $s_1$ and $s_2$ stand in for $\sigma_1$ and $\sigma_2$, which is fine for large samples. The same pattern holds: estimate $\pm$ $z$ times its standard error. If the interval contains 0, then no difference at all is among the values that fit the data at that level.

## A checklist

When you sit down with a problem, work through these steps:

1. Is this about a mean or a proportion? Is it asking for an interval, or for a sample size?
2. Is $\sigma$ known? If only $s$ is available and $n$ is small, $z$ is not the right tool.
3. Is $n \ge 30$, or is the population normal? For a proportion, are both counts ($n\hat p$ and $n\hat q$) 15 or more?
4. Is the population size $N$ given, and is $\frac{n}{N} \ge 0.05$? If so, apply the correction factor.
5. Find $z_{\alpha/2}$ from the confidence level.
6. Compute the standard error, the margin, and the two ends. Or compute $n$ and round up.
7. Write the answer in a sentence, with the unit.

## Practice problems

**1.** A random sample of 44 companies trading with India has a mean of 10.455 years of trading. $\sigma = 7.7$ years. Find a 90% confidence interval.

> **Answers.** $44 \ge 30$, so the population need not be normal, as long as it is not very lopsided. Standard error: $\frac{7.7}{\sqrt{44}} \approx 1.161$. Margin: $1.645 \times 1.161 \approx 1.910$. Interval: 8.545 to 12.365 years.

**2.** A random sample of 49 restaurant customers, $\sigma = 5$ dollars. (a) What is the margin of error at 95%? (b) If the sample mean is \$24.80, what is the interval?

> **Answers.** (a) Standard error: $\frac{5}{7} \approx 0.714$. Margin: $1.96 \times 0.714 \approx 1.40$. Part (a) needs no mean. (b) \$23.40 to \$26.20.

**3.** Eleven circuits have a mean resistance of 2.00 ohms. $\sigma = 0.35$ ohms from past testing. Find a 99% confidence interval.

> **Answers.** $11 < 30$, so this is only valid if resistance values are normally distributed. With $\sigma$ known, we use $z$ even though $n$ is small. Standard error: $\frac{0.35}{\sqrt{11}} \approx 0.1055$. Margin: $2.576 \times 0.1055 \approx 0.272$. Interval: 1.728 to 2.272 ohms.

**4.** Bulbs are said to last 1,000 hours on average, with SD 50 hours. 40 tested at random last 990 hours on average. Find a 99% confidence interval for the mean life.

> **Answers.** The centre is the **sample** mean, 990. The stated 1,000 is not used to build the interval. $40 \ge 30$. Standard error: $\frac{50}{\sqrt{40}} \approx 7.906$. Margin: $2.576 \times 7.906 \approx 20.37$. Interval: 969.63 to 1,010.37 hours. Since 1,000 lies inside the interval, the sample does not speak against the claim, but it does not prove it either.

**5.** 64 values, mean 250, $\sigma = 24$ known. Find the interval at 90%, 95% and 99%. What is the effect of the level?

> **Answers.** Standard error: $\frac{24}{8} = 3$. At 90%: margin 4.94, interval 245.07 to 254.94. At 95%: margin 5.88, interval 244.12 to 255.88. At 99%: margin 7.73, interval 242.27 to 257.73. Higher level, wider interval: more sure to catch $\mu$, less precise about where it is. The same question with a small sample and an SD worked out from the data (say 20 values) would need the t distribution instead of $z$.

**6.** $\sigma = 15$, margin at most 2.5, 99% confidence. What sample size is needed?

> **Answers.** $n = \left(\frac{2.576 \times 15}{2.5}\right)^2 = 15.456^2 \approx 238.9$, so 239.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $\mu$, $\sigma$ | "mu", "sigma": population mean and SD |
| $\bar x$ | "x bar": mean of the one sample drawn, centre of the interval |
| $s$ | "s": SD of the sample |
| $n$ | "n": size of the sample |
| $N$ | "capital N": size of the population |
| $\alpha$ | "alpha": 1 minus the confidence level, both tails together |
| $z_{\alpha/2}$ | "z sub alpha over 2": the z value with area alpha/2 to its right |
| $\pm$ | "plus or minus": the two ends of the interval |
| $e$ | "e": the largest margin of error allowed |
| $P$, $Q$ | "capital P", "capital Q": population proportion and 1 minus P |
| $\hat p$, $\hat q$ | "p hat", "q hat": sample proportion and 1 minus p hat |

## What to remember

- Estimate $\pm$ $z$ times standard error. For a mean: $\bar x \pm z_{\alpha/2}\frac{\sigma}{\sqrt n}$.
- Conditions: random sample, $\sigma$ known, $n \ge 30$ or the population is normal.
- The four $z$ values: 1.645, 1.96, 2.33, 2.576 for 90%, 95%, 98%, 99%.
- "95% confident" means 95% of samples produce an interval that catches $\mu$. It describes the method, not one finished interval.
- Higher confidence level means a wider interval. Four times the sample gives half the margin.
- Sample size: $n = \left(\frac{z\sigma}{e}\right)^2$, always rounded up.

## Test yourself

1. 36 values, mean 80, $\sigma = 12$ known. Find the 95% confidence interval.
2. $\sigma = 20$, margin at most 4, 95% confidence. What sample size?
3. Find the error: "The 95% interval is 76.08 to 83.92, so 95% of the values in the population lie there."
4. What is wrong with "$\mu$ is in 76.08 to 83.92 with probability 0.95"? What may be said instead?
5. Which of these situations fits a $z$ interval? (a) 12 values, normal population, $\sigma$ known. (b) 12 values, normal population, only $s$. (c) 12 values, very lopsided population, $\sigma$ known.
6. 240 of 400 people say yes. Find a 95% confidence interval for $P$.
7. From an earlier post: a sample 9 times as large. What happens to the standard error and the margin?
8. Draw from memory: a line for $\mu$ and ten intervals, one of which misses.

> **Answers.**
> 1. Standard error $\frac{12}{6} = 2$. Margin $1.96 \times 2 = 3.92$. Interval: 76.08 to 83.92.
> 2. $n = \left(\frac{1.96 \times 20}{4}\right)^2 = 9.8^2 = 96.04$, so 97, not 96.
> 3. The interval is about the population mean, not about individual values. Single values spread with $\sigma = 12$, far wider than this interval.
> 4. Both ends and $\mu$ are fixed numbers. Nothing random is left. What may be said: the method catches $\mu$ for 95% of samples.
> 5. (a) Yes: $\sigma$ known and population normal, so any $n$ works. (b) No: only $s$ and $n$ is small, so the [t distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/06-the-t-chi-square-and-f-distributions/) is needed. (c) No: the population is very lopsided and $n = 12$ is too small for $\bar X$ to be close to normal. A larger sample is needed.
> 6. $\hat p = 0.6$, $\hat q = 0.4$. Counts: 240 and 160, both above 15. Standard error: $\sqrt{\frac{0.6 \times 0.4}{400}} \approx 0.0245$. Margin: $1.96 \times 0.0245 \approx 0.048$. Interval: 0.552 to 0.648.
> 7. Both are divided by 3, since $\sqrt{9} = 3$.
> 8. All intervals are equally long (when $\sigma$ is known). Their centres are scattered around the line for $\mu$. One interval lies wholly to one side of the line.

## Figures

```html figure=reach
<svg viewBox="0 0 300 236" role="img" aria-label="A normal curve of sample means centred at mu, with the middle 95 percent shaded, 1.96 standard errors each way. Below it, a sample mean inside the shaded part has an interval that reaches mu. A sample mean outside it has an interval of the same length that stops short of mu.">
  <style>.reach-in { fill: var(--accent); fill-opacity: 0.3; } .reach-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .reach-mu { stroke: var(--fg); stroke-dasharray: 4 3; } .reach-hit { fill: none; stroke: var(--accent); stroke-width: 2; } .reach-hitdot { fill: var(--accent); stroke: var(--fg); } .reach-miss { fill: none; stroke: var(--fg); stroke-width: 2; stroke-dasharray: 5 3; } .reach-missdot { fill: var(--bg); stroke: var(--fg); stroke-width: 2; }</style>
  <path class="reach-in" d="M91.2 100 L91.2 88.9L92.2 88.1L93.2 87.3L94.2 86.5L95.2 85.7L96.2 84.8L97.2 83.8L98.2 82.8L99.2 81.8L100.2 80.8L101.3 79.7L102.3 78.6L103.3 77.4L104.3 76.2L105.3 75L106.3 73.7L107.3 72.4L108.3 71.1L109.3 69.7L110.3 68.3L111.3 66.9L112.3 65.5L113.3 64L114.3 62.5L115.3 61L116.3 59.5L117.3 58L118.3 56.5L119.3 54.9L120.3 53.4L121.4 51.8L122.4 50.3L123.4 48.8L124.4 47.2L125.4 45.7L126.4 44.3L127.4 42.8L128.4 41.4L129.4 40L130.4 38.6L131.4 37.3L132.4 36L133.4 34.8L134.4 33.6L135.4 32.5L136.4 31.4L137.4 30.4L138.4 29.4L139.4 28.6L140.5 27.8L141.5 27L142.5 26.4L143.5 25.8L144.5 25.3L145.5 24.9L146.5 24.5L147.5 24.3L148.5 24.1L149.5 24L150.5 24L151.5 24.1L152.5 24.3L153.5 24.5L154.5 24.9L155.5 25.3L156.5 25.8L157.5 26.4L158.5 27L159.5 27.8L160.6 28.6L161.6 29.4L162.6 30.4L163.6 31.4L164.6 32.5L165.6 33.6L166.6 34.8L167.6 36L168.6 37.3L169.6 38.6L170.6 40L171.6 41.4L172.6 42.8L173.6 44.3L174.6 45.7L175.6 47.2L176.6 48.8L177.6 50.3L178.6 51.8L179.7 53.4L180.7 54.9L181.7 56.5L182.7 58L183.7 59.5L184.7 61L185.7 62.5L186.7 64L187.7 65.5L188.7 66.9L189.7 68.3L190.7 69.7L191.7 71.1L192.7 72.4L193.7 73.7L194.7 75L195.7 76.2L196.7 77.4L197.7 78.6L198.7 79.7L199.8 80.8L200.8 81.8L201.8 82.8L202.8 83.8L203.8 84.8L204.8 85.7L205.8 86.5L206.8 87.3L207.8 88.1L208.8 88.9 L208.8 100 Z"/>
  <path class="reach-curve" d="M42 99.9L43 99.9L44 99.9L45 99.8L46 99.8L47 99.8L48 99.8L49 99.7L50 99.7L51 99.7L52 99.6L53 99.6L54 99.5L55 99.5L56 99.4L57 99.4L58 99.3L59 99.2L60 99.2L61 99.1L62 99L63 98.9L64 98.8L65 98.6L66 98.5L67 98.3L68 98.2L69 98L70 97.8L71 97.6L72 97.4L73 97.2L74 96.9L75 96.7L76 96.4L77 96.1L78 95.7L79 95.4L80 95L81 94.6L82 94.2L83 93.7L84 93.2L85 92.7L86 92.2L87 91.6L88 91L89 90.4L90 89.7L91 89L92 88.3L93 87.5L94 86.7L95 85.8L96 85L97 84L98 83.1L99 82.1L100 81L101 80L102 78.9L103 77.7L104 76.5L105 75.3L106 74.1L107 72.8L108 71.5L109 70.1L110 68.8L111 67.4L112 65.9L113 64.5L114 63L115 61.5L116 60L117 58.5L118 57L119 55.4L120 53.9L121 52.4L122 50.8L123 49.3L124 47.8L125 46.3L126 44.8L127 43.4L128 41.9L129 40.5L130 39.1L131 37.8L132 36.5L133 35.3L134 34.1L135 32.9L136 31.8L137 30.8L138 29.8L139 28.9L140 28.1L141 27.3L142 26.7L143 26L144 25.5L145 25L146 24.7L147 24.4L148 24.2L149 24L150 24L151 24L152 24.2L153 24.4L154 24.7L155 25L156 25.5L157 26L158 26.7L159 27.3L160 28.1L161 28.9L162 29.8L163 30.8L164 31.8L165 32.9L166 34.1L167 35.3L168 36.5L169 37.8L170 39.1L171 40.5L172 41.9L173 43.4L174 44.8L175 46.3L176 47.8L177 49.3L178 50.8L179 52.4L180 53.9L181 55.4L182 57L183 58.5L184 60L185 61.5L186 63L187 64.5L188 65.9L189 67.4L190 68.8L191 70.1L192 71.5L193 72.8L194 74.1L195 75.3L196 76.5L197 77.7L198 78.9L199 80L200 81L201 82.1L202 83.1L203 84L204 85L205 85.8L206 86.7L207 87.5L208 88.3L209 89L210 89.7L211 90.4L212 91L213 91.6L214 92.2L215 92.7L216 93.2L217 93.7L218 94.2L219 94.6L220 95L221 95.4L222 95.7L223 96.1L224 96.4L225 96.7L226 96.9L227 97.2L228 97.4L229 97.6L230 97.8L231 98L232 98.2L233 98.3L234 98.5L235 98.6L236 98.8L237 98.9L238 99L239 99.1L240 99.2L241 99.2L242 99.3L243 99.4L244 99.4L245 99.5L246 99.5L247 99.6L248 99.6L249 99.7L250 99.7L251 99.7L252 99.8L253 99.8L254 99.8L255 99.8L256 99.9L257 99.9L258 99.9"/>
  <line class="reach-mu" x1="150" y1="100" x2="150" y2="214"/>
  <line class="fig-line" x1="12" y1="100" x2="288" y2="100"/>
  <text class="fig-text" x="150" y="70" text-anchor="middle">95%</text>
  <text class="fig-note" x="91.2" y="116" text-anchor="middle">1.96 SE below</text>
  <text class="fig-note" x="208.8" y="116" text-anchor="middle">1.96 SE above</text>
  <line class="fig-line" x1="91.2" y1="100" x2="91.2" y2="104"/>
  <line class="fig-line" x1="208.8" y1="100" x2="208.8" y2="104"/>
  <path class="reach-hit" d="M124.2 142 V150 M124.2 146 H241.8 M241.8 142 V150"/>
  <circle class="reach-hitdot" cx="183" cy="146" r="4"/>
  <text class="fig-text" x="195" y="166" text-anchor="middle">catches it</text>
  <path class="reach-miss" d="M19.2 190 V198 M19.2 194 H136.8 M136.8 190 V198"/>
  <circle class="reach-missdot" cx="78" cy="194" r="4"/>
  <text class="fig-text" x="82" y="214" text-anchor="middle">misses it</text>
  <text class="fig-text" x="150" y="228" text-anchor="middle">population mean</text>
</svg>
```

```html figure=tails
<svg viewBox="0 0 300 168" role="img" aria-label="A standard normal curve cut at -1.96 and 1.96. The middle part is 1 minus alpha, 0.95. Each of the two tails is alpha over 2, 0.025.">
  <style>.tails-mid { fill: var(--accent); fill-opacity: 0.15; } .tails-out { fill: var(--accent); fill-opacity: 0.8; } .tails-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .tails-cut { stroke: var(--fg); stroke-width: 1.5; } .tails-span { fill: none; stroke: var(--fg); }</style>
  <path class="tails-mid" d="M71.6 112 L71.6 98.5L72.6 97.8L73.6 97.1L74.6 96.4L75.6 95.7L76.6 94.9L77.6 94.1L78.6 93.3L79.6 92.4L80.6 91.5L81.7 90.6L82.7 89.7L83.7 88.7L84.7 87.8L85.7 86.8L86.7 85.7L87.7 84.7L88.7 83.6L89.7 82.5L90.7 81.3L91.7 80.2L92.7 79L93.7 77.8L94.7 76.6L95.7 75.4L96.7 74.1L97.7 72.8L98.7 71.5L99.7 70.2L100.7 68.9L101.8 67.5L102.8 66.2L103.8 64.8L104.8 63.5L105.8 62.1L106.8 60.7L107.8 59.3L108.8 57.9L109.8 56.5L110.8 55.1L111.8 53.7L112.8 52.3L113.8 50.9L114.8 49.5L115.8 48.1L116.8 46.8L117.8 45.4L118.8 44.1L119.8 42.8L120.9 41.5L121.9 40.2L122.9 38.9L123.9 37.7L124.9 36.5L125.9 35.3L126.9 34.2L127.9 33L128.9 32L129.9 30.9L130.9 29.9L131.9 28.9L132.9 28L133.9 27.1L134.9 26.3L135.9 25.5L136.9 24.8L137.9 24.1L138.9 23.4L139.9 22.9L141 22.3L142 21.8L143 21.4L144 21L145 20.7L146 20.5L147 20.3L148 20.1L149 20L150 20L151 20L152 20.1L153 20.3L154 20.5L155 20.7L156 21L157 21.4L158 21.8L159 22.3L160.1 22.9L161.1 23.4L162.1 24.1L163.1 24.8L164.1 25.5L165.1 26.3L166.1 27.1L167.1 28L168.1 28.9L169.1 29.9L170.1 30.9L171.1 32L172.1 33L173.1 34.2L174.1 35.3L175.1 36.5L176.1 37.7L177.1 38.9L178.1 40.2L179.1 41.5L180.2 42.8L181.2 44.1L182.2 45.4L183.2 46.8L184.2 48.1L185.2 49.5L186.2 50.9L187.2 52.3L188.2 53.7L189.2 55.1L190.2 56.5L191.2 57.9L192.2 59.3L193.2 60.7L194.2 62.1L195.2 63.5L196.2 64.8L197.2 66.2L198.2 67.5L199.3 68.9L200.3 70.2L201.3 71.5L202.3 72.8L203.3 74.1L204.3 75.4L205.3 76.6L206.3 77.8L207.3 79L208.3 80.2L209.3 81.3L210.3 82.5L211.3 83.6L212.3 84.7L213.3 85.7L214.3 86.8L215.3 87.8L216.3 88.7L217.3 89.7L218.3 90.6L219.4 91.5L220.4 92.4L221.4 93.3L222.4 94.1L223.4 94.9L224.4 95.7L225.4 96.4L226.4 97.1L227.4 97.8L228.4 98.5 L228.4 112 Z"/>
  <path class="tails-out" d="M14 112 L14 111.7L15 111.7L16 111.7L17 111.6L18 111.6L19.1 111.6L20.1 111.5L21.1 111.5L22.1 111.4L23.1 111.4L24.1 111.4L25.1 111.3L26.1 111.2L27.1 111.2L28.1 111.1L29.2 111L30.2 111L31.2 110.9L32.2 110.8L33.2 110.7L34.2 110.6L35.2 110.5L36.2 110.4L37.2 110.3L38.3 110.1L39.3 110L40.3 109.9L41.3 109.7L42.3 109.5L43.3 109.4L44.3 109.2L45.3 109L46.3 108.8L47.3 108.6L48.4 108.4L49.4 108.1L50.4 107.9L51.4 107.6L52.4 107.3L53.4 107L54.4 106.7L55.4 106.4L56.4 106L57.5 105.7L58.5 105.3L59.5 104.9L60.5 104.5L61.5 104L62.5 103.6L63.5 103.1L64.5 102.6L65.5 102.1L66.5 101.6L67.6 101L68.6 100.4L69.6 99.8L70.6 99.2L71.6 98.5 L71.6 112 Z"/>
  <path class="tails-out" d="M228.4 112 L228.4 98.5L229.4 99.2L230.4 99.8L231.4 100.4L232.4 101L233.5 101.6L234.5 102.1L235.5 102.6L236.5 103.1L237.5 103.6L238.5 104L239.5 104.5L240.5 104.9L241.5 105.3L242.5 105.7L243.6 106L244.6 106.4L245.6 106.7L246.6 107L247.6 107.3L248.6 107.6L249.6 107.9L250.6 108.1L251.6 108.4L252.7 108.6L253.7 108.8L254.7 109L255.7 109.2L256.7 109.4L257.7 109.5L258.7 109.7L259.7 109.9L260.7 110L261.7 110.1L262.8 110.3L263.8 110.4L264.8 110.5L265.8 110.6L266.8 110.7L267.8 110.8L268.8 110.9L269.8 111L270.8 111L271.9 111.1L272.9 111.2L273.9 111.2L274.9 111.3L275.9 111.4L276.9 111.4L277.9 111.4L278.9 111.5L279.9 111.5L280.9 111.6L282 111.6L283 111.6L284 111.7L285 111.7L286 111.7 L286 112 Z"/>
  <path class="tails-curve" d="M14 111.7L15 111.7L16 111.7L17 111.6L18 111.6L19 111.6L20 111.5L21 111.5L22 111.5L23 111.4L24 111.4L25 111.3L26 111.2L27 111.2L28 111.1L29 111.1L30 111L31 110.9L32 110.8L33 110.7L34 110.6L35 110.5L36 110.4L37 110.3L38 110.2L39 110L40 109.9L41 109.8L42 109.6L43 109.4L44 109.3L45 109.1L46 108.9L47 108.7L48 108.4L49 108.2L50 108L51 107.7L52 107.4L53 107.1L54 106.8L55 106.5L56 106.2L57 105.8L58 105.5L59 105.1L60 104.7L61 104.3L62 103.8L63 103.4L64 102.9L65 102.4L66 101.9L67 101.3L68 100.7L69 100.2L70 99.5L71 98.9L72 98.3L73 97.6L74 96.9L75 96.1L76 95.4L77 94.6L78 93.8L79 93L80 92.1L81 91.2L82 90.3L83 89.4L84 88.4L85 87.4L86 86.4L87 85.4L88 84.3L89 83.2L90 82.1L91 81L92 79.8L93 78.7L94 77.5L95 76.3L96 75L97 73.8L98 72.5L99 71.2L100 69.9L101 68.6L102 67.2L103 65.9L104 64.5L105 63.1L106 61.8L107 60.4L108 59L109 57.6L110 56.2L111 54.8L112 53.4L113 52L114 50.6L115 49.3L116 47.9L117 46.5L118 45.2L119 43.9L120 42.6L121 41.3L122 40L123 38.7L124 37.5L125 36.3L126 35.2L127 34L128 32.9L129 31.8L130 30.8L131 29.8L132 28.9L133 27.9L134 27.1L135 26.2L136 25.5L137 24.7L138 24L139 23.4L140 22.8L141 22.3L142 21.8L143 21.4L144 21L145 20.7L146 20.5L147 20.3L148 20.1L149 20L150 20L151 20L152 20.1L153 20.3L154 20.5L155 20.7L156 21L157 21.4L158 21.8L159 22.3L160 22.8L161 23.4L162 24L163 24.7L164 25.5L165 26.2L166 27.1L167 27.9L168 28.9L169 29.8L170 30.8L171 31.8L172 32.9L173 34L174 35.2L175 36.3L176 37.5L177 38.7L178 40L179 41.3L180 42.6L181 43.9L182 45.2L183 46.5L184 47.9L185 49.3L186 50.6L187 52L188 53.4L189 54.8L190 56.2L191 57.6L192 59L193 60.4L194 61.8L195 63.1L196 64.5L197 65.9L198 67.2L199 68.6L200 69.9L201 71.2L202 72.5L203 73.8L204 75L205 76.3L206 77.5L207 78.7L208 79.8L209 81L210 82.1L211 83.2L212 84.3L213 85.4L214 86.4L215 87.4L216 88.4L217 89.4L218 90.3L219 91.2L220 92.1L221 93L222 93.8L223 94.6L224 95.4L225 96.1L226 96.9L227 97.6L228 98.3L229 98.9L230 99.5L231 100.2L232 100.7L233 101.3L234 101.9L235 102.4L236 102.9L237 103.4L238 103.8L239 104.3L240 104.7L241 105.1L242 105.5L243 105.8L244 106.2L245 106.5L246 106.8L247 107.1L248 107.4L249 107.7L250 108L251 108.2L252 108.4L253 108.7L254 108.9L255 109.1L256 109.3L257 109.4L258 109.6L259 109.8L260 109.9L261 110L262 110.2L263 110.3L264 110.4L265 110.5L266 110.6L267 110.7L268 110.8L269 110.9L270 111L271 111.1L272 111.1L273 111.2L274 111.2L275 111.3L276 111.4L277 111.4L278 111.5L279 111.5L280 111.5L281 111.6L282 111.6L283 111.6L284 111.7L285 111.7L286 111.7"/>
  <line class="fig-line" x1="12" y1="112" x2="288" y2="112"/>
  <text class="fig-text" x="150" y="74" text-anchor="middle">1 − alpha</text>
  <text class="fig-text" x="150" y="90" text-anchor="middle">0.95</text>
  <line class="tails-cut" x1="71.6" y1="98.5" x2="71.6" y2="112"/>
  <line class="fig-line" x1="71.6" y1="112" x2="71.6" y2="116"/>
  <text class="fig-text" x="71.6" y="128" text-anchor="middle">−1.96</text>
  <line class="fig-line" x1="60" y1="109" x2="38" y2="80"/>
  <text class="fig-text" x="38" y="60" text-anchor="middle">alpha/2</text>
  <text class="fig-note" x="38" y="74" text-anchor="middle">0.025</text>
  <line class="tails-cut" x1="228.4" y1="98.5" x2="228.4" y2="112"/>
  <line class="fig-line" x1="228.4" y1="112" x2="228.4" y2="116"/>
  <text class="fig-text" x="228.4" y="128" text-anchor="middle">1.96</text>
  <line class="fig-line" x1="240" y1="109" x2="262" y2="80"/>
  <text class="fig-text" x="262" y="60" text-anchor="middle">alpha/2</text>
  <text class="fig-note" x="262" y="74" text-anchor="middle">0.025</text>
  <line class="fig-line" x1="150" y1="112" x2="150" y2="116"/>
  <text class="fig-note" x="150" y="128" text-anchor="middle">0</text>
  <path class="tails-span" d="M71.6 138 V146 M71.6 142 H228.4 M228.4 138 V146"/>
  <text class="fig-note" x="150" y="160" text-anchor="middle">middle 95% of the curve</text>
</svg>
```

```html figure=twenty
<svg viewBox="0 0 300 281" role="img" aria-label="Twenty intervals of equal length, one from each of twenty samples, stacked above an axis from 480 to 520. Nineteen cross the line at the population mean, 500. One lies wholly to one side of it.">
  <style>.twenty-mu { stroke: var(--fg); stroke-dasharray: 4 3; } .twenty-hit { fill: none; stroke: var(--muted); stroke-width: 1.5; } .twenty-hitdot { fill: var(--muted); } .twenty-miss { fill: none; stroke: var(--accent); stroke-width: 3; } .twenty-missdot { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <line class="twenty-mu" x1="150" y1="22" x2="150" y2="253"/>
  <path class="twenty-hit" d="M86.5 31 V37 M86.5 34 H184.5 M184.5 31 V37"/>
  <circle class="twenty-hitdot" cx="135.5" cy="34" r="2.5"/>
  <path class="twenty-hit" d="M121.2 42 V48 M121.2 45 H219.2 M219.2 42 V48"/>
  <circle class="twenty-hitdot" cx="170.2" cy="45" r="2.5"/>
  <path class="twenty-hit" d="M98.3 53 V59 M98.3 56 H196.3 M196.3 53 V59"/>
  <circle class="twenty-hitdot" cx="147.3" cy="56" r="2.5"/>
  <path class="twenty-hit" d="M116 64 V70 M116 67 H214 M214 64 V70"/>
  <circle class="twenty-hitdot" cx="165" cy="67" r="2.5"/>
  <path class="twenty-hit" d="M95 75 V81 M95 78 H193 M193 75 V81"/>
  <circle class="twenty-hitdot" cx="144" cy="78" r="2.5"/>
  <path class="twenty-hit" d="M127.1 86 V92 M127.1 89 H225.1 M225.1 86 V92"/>
  <circle class="twenty-hitdot" cx="176.1" cy="89" r="2.5"/>
  <path class="twenty-hit" d="M103.1 97 V103 M103.1 100 H201.1 M201.1 97 V103"/>
  <circle class="twenty-hitdot" cx="152.1" cy="100" r="2.5"/>
  <path class="twenty-hit" d="M133.2 108 V114 M133.2 111 H231.2 M231.2 108 V114"/>
  <circle class="twenty-hitdot" cx="182.2" cy="111" r="2.5"/>
  <path class="twenty-hit" d="M114.3 119 V125 M114.3 122 H212.3 M212.3 119 V125"/>
  <circle class="twenty-hitdot" cx="163.3" cy="122" r="2.5"/>
  <path class="twenty-hit" d="M83 130 V136 M83 133 H181 M181 130 V136"/>
  <circle class="twenty-hitdot" cx="132" cy="133" r="2.5"/>
  <path class="twenty-hit" d="M97.6 141 V147 M97.6 144 H195.6 M195.6 141 V147"/>
  <circle class="twenty-hitdot" cx="146.6" cy="144" r="2.5"/>
  <path class="twenty-hit" d="M105.7 152 V158 M105.7 155 H203.7 M203.7 152 V158"/>
  <circle class="twenty-hitdot" cx="154.7" cy="155" r="2.5"/>
  <path class="twenty-hit" d="M113.4 163 V169 M113.4 166 H211.4 M211.4 163 V169"/>
  <circle class="twenty-hitdot" cx="162.4" cy="166" r="2.5"/>
  <path class="twenty-hit" d="M103.3 174 V180 M103.3 177 H201.3 M201.3 174 V180"/>
  <circle class="twenty-hitdot" cx="152.3" cy="177" r="2.5"/>
  <path class="twenty-hit" d="M116.7 185 V191 M116.7 188 H214.7 M214.7 185 V191"/>
  <circle class="twenty-hitdot" cx="165.7" cy="188" r="2.5"/>
  <path class="twenty-miss" d="M38.9 196 V202 M38.9 199 H136.9 M136.9 196 V202"/>
  <circle class="twenty-missdot" cx="87.9" cy="199" r="3.5"/>
  <text class="fig-text" x="292" y="203" text-anchor="end">this one misses</text>
  <path class="twenty-hit" d="M103.4 207 V213 M103.4 210 H201.4 M201.4 207 V213"/>
  <circle class="twenty-hitdot" cx="152.4" cy="210" r="2.5"/>
  <path class="twenty-hit" d="M89.5 218 V224 M89.5 221 H187.5 M187.5 218 V224"/>
  <circle class="twenty-hitdot" cx="138.5" cy="221" r="2.5"/>
  <path class="twenty-hit" d="M144.9 229 V235 M144.9 232 H242.9 M242.9 229 V235"/>
  <circle class="twenty-hitdot" cx="193.9" cy="232" r="2.5"/>
  <path class="twenty-hit" d="M112.9 240 V246 M112.9 243 H210.9 M210.9 240 V246"/>
  <circle class="twenty-hitdot" cx="161.9" cy="243" r="2.5"/>
  <line class="fig-line" x1="12" y1="257" x2="288" y2="257"/>
  <line class="fig-line" x1="50" y1="257" x2="50" y2="261"/>
  <text class="fig-note" x="50" y="273" text-anchor="middle">480</text>
  <line class="fig-line" x1="100" y1="257" x2="100" y2="261"/>
  <text class="fig-note" x="100" y="273" text-anchor="middle">490</text>
  <line class="fig-line" x1="150" y1="257" x2="150" y2="261"/>
  <text class="fig-note" x="150" y="273" text-anchor="middle">500</text>
  <line class="fig-line" x1="200" y1="257" x2="200" y2="261"/>
  <text class="fig-note" x="200" y="273" text-anchor="middle">510</text>
  <line class="fig-line" x1="250" y1="257" x2="250" y2="261"/>
  <text class="fig-note" x="250" y="273" text-anchor="middle">520</text>
  <text class="fig-text" x="150" y="14" text-anchor="middle">true mean 500</text>
</svg>
```

```html figure=levels
<svg viewBox="0 0 300 198" role="img" aria-label="Three intervals round the same sample mean, 510 minutes. At 90 percent: 501.8 to 518.2. At 95 percent: 500.2 to 519.8. At 99 percent: 497.1 to 522.9.">
  <style>.levels-mid { stroke: var(--line); } .levels-bar { fill: none; stroke: var(--accent); stroke-width: 2; } .levels-dot { fill: var(--accent); stroke: var(--fg); }</style>
  <line class="levels-mid" x1="150" y1="20" x2="150" y2="150"/>
  <path class="levels-bar" d="M76.1 35 V45 M76.1 40 H223.9 M223.9 35 V45"/>
  <circle class="levels-dot" cx="150" cy="40" r="4"/>
  <text class="fig-text" x="8" y="28">90%</text>
  <text class="fig-note" x="76.1" y="58" text-anchor="middle">501.8</text>
  <text class="fig-note" x="223.9" y="58" text-anchor="middle">518.2</text>
  <text class="fig-text" x="292" y="28" text-anchor="end">± 8.21</text>
  <path class="levels-bar" d="M62 79 V89 M62 84 H238 M238 79 V89"/>
  <circle class="levels-dot" cx="150" cy="84" r="4"/>
  <text class="fig-text" x="8" y="72">95%</text>
  <text class="fig-note" x="62" y="102" text-anchor="middle">500.2</text>
  <text class="fig-note" x="238" y="102" text-anchor="middle">519.8</text>
  <text class="fig-text" x="292" y="72" text-anchor="end">± 9.78</text>
  <path class="levels-bar" d="M34.3 123 V133 M34.3 128 H265.7 M265.7 123 V133"/>
  <circle class="levels-dot" cx="150" cy="128" r="4"/>
  <text class="fig-text" x="8" y="116">99%</text>
  <text class="fig-note" x="34.3" y="146" text-anchor="middle">497.1</text>
  <text class="fig-note" x="265.7" y="146" text-anchor="middle">522.9</text>
  <text class="fig-text" x="292" y="116" text-anchor="end">± 12.85</text>
  <text class="fig-note" x="150" y="12" text-anchor="middle">sample mean 510</text>
  <line class="fig-line" x1="12" y1="158" x2="288" y2="158"/>
  <line class="fig-line" x1="60" y1="158" x2="60" y2="162"/>
  <text class="fig-note" x="60" y="174" text-anchor="middle">500</text>
  <line class="fig-line" x1="105" y1="158" x2="105" y2="162"/>
  <text class="fig-note" x="105" y="174" text-anchor="middle">505</text>
  <line class="fig-line" x1="150" y1="158" x2="150" y2="162"/>
  <text class="fig-note" x="150" y="174" text-anchor="middle">510</text>
  <line class="fig-line" x1="195" y1="158" x2="195" y2="162"/>
  <text class="fig-note" x="195" y="174" text-anchor="middle">515</text>
  <line class="fig-line" x1="240" y1="158" x2="240" y2="162"/>
  <text class="fig-note" x="240" y="174" text-anchor="middle">520</text>
  <text class="fig-note" x="150" y="190" text-anchor="middle">minutes per month</text>
</svg>
```

```html figure=size
<svg viewBox="0 0 300 230" role="img" aria-label="The sample size needed against the margin of error, for a standard deviation of 400 dollars at 95 percent. A margin of 100 dollars needs 62, 50 dollars needs 246, 25 dollars needs 984.">
  <style>.size-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .size-dot { fill: var(--accent); stroke: var(--fg); }</style>
  <path class="size-curve" d="M102.8 36.4L104 42.5L105.2 48.2L106.4 53.6L107.6 58.7L108.8 63.5L110 68.1L111.2 72.4L112.4 76.5L113.6 80.4L114.8 84.1L116 87.6L117.2 90.9L118.4 94.1L119.6 97.1L120.8 100L122 102.7L123.2 105.3L124.4 107.8L125.6 110.2L126.8 112.5L128 114.7L129.2 116.8L130.4 118.9L131.6 120.8L132.8 122.7L134 124.4L135.2 126.2L136.4 127.8L137.6 129.4L138.8 130.9L140 132.4L141.2 133.8L142.4 135.2L143.6 136.5L144.8 137.7L146 139L147.2 140.1L148.4 141.3L149.6 142.4L150.8 143.4L152 144.5L153.2 145.5L154.4 146.4L155.6 147.4L156.8 148.3L158 149.1L159.2 150L160.4 150.8L161.6 151.6L162.8 152.4L164 153.1L165.2 153.8L166.4 154.6L167.6 155.2L168.8 155.9L170 156.5L171.2 157.2L172.4 157.8L173.6 158.4L174.8 159L176 159.5L177.2 160.1L178.4 160.6L179.6 161.1L180.8 161.6L182 162.1L183.2 162.6L184.4 163.1L185.6 163.5L186.8 164L188 164.4L189.2 164.8L190.4 165.2L191.6 165.6L192.8 166L194 166.4L195.2 166.8L196.4 167.1L197.6 167.5L198.8 167.8L200 168.2L201.2 168.5L202.4 168.8L203.6 169.2L204.8 169.5L206 169.8L207.2 170.1L208.4 170.4L209.6 170.6L210.8 170.9L212 171.2L213.2 171.4L214.4 171.7L215.6 172L216.8 172.2L218 172.5L219.2 172.7L220.4 172.9L221.6 173.2L222.8 173.4L224 173.6L225.2 173.8L226.4 174L227.6 174.2L228.8 174.4L230 174.6L231.2 174.8L232.4 175L233.6 175.2L234.8 175.4L236 175.6L237.2 175.8L238.4 175.9L239.6 176.1L240.8 176.3L242 176.5L243.2 176.6L244.4 176.8L245.6 176.9L246.8 177.1L248 177.2L249.2 177.4L250.4 177.5L251.6 177.7L252.8 177.8L254 178L255.2 178.1L256.4 178.2L257.6 178.4L258.8 178.5L260 178.6L261.2 178.7L262.4 178.9L263.6 179L264.8 179.1L266 179.2L267.2 179.3L268.4 179.5L269.6 179.6L270.8 179.7L272 179.8L273.2 179.9L274.4 180L275.6 180.1L276.8 180.2L278 180.3L279.2 180.4L280.4 180.5L281.6 180.6L282.8 180.7L284 180.8"/>
  <line class="fig-line" x1="44" y1="190" x2="286" y2="190"/>
  <line class="fig-line" x1="44" y1="190" x2="44" y2="32"/>
  <line class="fig-line" x1="40" y1="190" x2="44" y2="190"/>
  <text class="fig-note" x="36" y="194" text-anchor="end">0</text>
  <line class="fig-line" x1="40" y1="152.5" x2="44" y2="152.5"/>
  <text class="fig-note" x="36" y="156.5" text-anchor="end">250</text>
  <line class="fig-line" x1="40" y1="115" x2="44" y2="115"/>
  <text class="fig-note" x="36" y="119" text-anchor="end">500</text>
  <line class="fig-line" x1="40" y1="77.5" x2="44" y2="77.5"/>
  <text class="fig-note" x="36" y="81.5" text-anchor="end">750</text>
  <line class="fig-line" x1="40" y1="40" x2="44" y2="40"/>
  <text class="fig-note" x="36" y="44" text-anchor="end">1000</text>
  <line class="fig-line" x1="104" y1="190" x2="104" y2="194"/>
  <text class="fig-note" x="104" y="206" text-anchor="middle">$25</text>
  <line class="fig-line" x1="164" y1="190" x2="164" y2="194"/>
  <text class="fig-note" x="164" y="206" text-anchor="middle">$50</text>
  <line class="fig-line" x1="224" y1="190" x2="224" y2="194"/>
  <text class="fig-note" x="224" y="206" text-anchor="middle">$75</text>
  <line class="fig-line" x1="284" y1="190" x2="284" y2="194"/>
  <text class="fig-note" x="282" y="206" text-anchor="middle">$100</text>
  <circle class="size-dot" cx="104" cy="42.4" r="4"/>
  <text class="fig-text" x="114" y="46.4">n = 984</text>
  <circle class="size-dot" cx="164" cy="153.1" r="4"/>
  <text class="fig-text" x="174" y="147.1">n = 246</text>
  <circle class="size-dot" cx="284" cy="180.7" r="4"/>
  <text class="fig-text" x="284" y="168.7" text-anchor="end">n = 62</text>
  <text class="fig-note" x="8" y="14">sample size n</text>
  <text class="fig-note" x="164" y="222" text-anchor="middle">margin of error e</text>
</svg>
```
