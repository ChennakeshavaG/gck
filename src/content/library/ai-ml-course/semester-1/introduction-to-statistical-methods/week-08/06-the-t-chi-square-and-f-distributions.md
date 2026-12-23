---
title: "The t, chi-square and F distributions"
date: 2026-12-19
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Three distributions for inference when the population standard deviation is unknown, or when variances themselves are the question."
---

## The problem: you don't know sigma

The [previous post on confidence intervals](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/05-confidence-intervals-and-sample-size/) built an interval for the population mean $\mu$ using a known population standard deviation $\sigma$. In practice you seldom know $\sigma$. You have one sample, its mean $\bar x$, and its [sample standard deviation $s$](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-dividing-by-n-minus-1-and-two-coefficients/) (computed with divisor $n - 1$).

Putting $s$ in place of $\sigma$ introduces a second source of error. The sample mean $\bar x$ misses $\mu$ by some amount, and $s$ misses $\sigma$ by some amount. How badly $s$ can miss depends on how many values it was worked out from: [the $s$ of a sample changes from sample to sample](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/06-populations-samples-and-statistics/), and with only 5 values it can be far off, while with 100 values it stays close to $\sigma$.

Before reading on, consider this: you draw 5 values from a [normal population](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/) and compute $\bar x \pm 1.96\frac{s}{\sqrt{n}}$. Does this interval still catch $\mu$ for 95% of samples?

It does not. It catches $\mu$ for only about 88% of samples. With $n = 16$ the rate rises to 93%, and with $n = 100$ to 94.7%, but it never reaches 95%. The interval is too short, and the shortfall is worst for small $n$. The fix is to use a larger number in place of 1.96, one that depends on $n$. That number comes from the t distribution.

## The t distribution

Recall that when you know $\sigma$, the [z score of a sample mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/03-probabilities-for-a-sample-mean/) is

$$
Z = \frac{\bar X - \mu}{\sigma / \sqrt{n}}
$$

and this is exactly a [standard normal](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/) when the population is normal. Replace $\sigma$ with $s$:

$$
t = \frac{\bar x - \mu}{s / \sqrt{n}}
$$

Over all samples of size $n$ from a normal population, this quantity follows the **t distribution** with $n - 1$ **degrees of freedom** (df). It is also called Student's t, because "Student" was the pen name its author published under.

[Degrees of freedom](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-dividing-by-n-minus-1-and-two-coefficients/) is the number of values free to vary. The sample SD $s$ uses deviations from $\bar x$, and those deviations add to zero, so only $n - 1$ of them are free. This is the same $n - 1$ that appears as the divisor in $s^2$.

The conditions are: a random sample, independent draws, and a **normal population**. When those hold, the t distribution is exact for every $n$. If the population is only roughly normal with no far-out values, t is still a good approximation. For small $n$ and a clearly skewed population, do not use it. When $n \ge 30$ and the population is not very lopsided, it works well as an approximation, for the same reason the [central limit theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/02-the-central-limit-theorem/) makes the sampling distribution of $\bar X$ approximately normal.

### Shape

There is one t curve for each value of df, in place of the single $Z$ curve. Each t curve is bell-shaped and symmetric round zero, like $Z$, but it is lower in the middle and has **heavier tails**: large values of $t$ are more common than large values of $Z$. The reason is that a sample whose $s$ happens to be too small makes the fraction $t$ large.

For which df is the t curve furthest from $Z$: 2 or 30?

```figure
heavier
The t curve for 2, 5 and 30 degrees of freedom over a dashed standard normal, with the right tail area beyond 2 shown for each. The two curves nearly overlap at 30 degrees of freedom.
```

The area beyond 2 tells the story: for df 2 it is 9.2%, for df 5 it is 5.1%, for df 30 it is 2.7%, and for $Z$ it is 2.3%. So df 2 is furthest from $Z$. As df grows, the t curve gets closer and closer to $Z$, because $s$ gets closer to $\sigma$.

## Reading a t table

The t table has a different layout from the [z table](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/). In the z table, $z$ sits on the edges and the area to the left is inside the table. In the t table, df and tail area sit on the edges, and the **value of t is inside**.

Each row is a value of df $= n - 1$ (not $n$). Each column is an area in **one** tail, to the right. The symbol $t_{\alpha/2}$ means the value with area $\frac{\alpha}{2}$ to its right, the same idea as [$z_{\alpha/2}$](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/05-confidence-intervals-and-sample-size/). For a 95% interval, $\alpha = 0.05$, so you look in column 0.025.

```figure
lookup
Part of a t table with rows for selected degrees of freedom and columns for one-tail areas. Row 15 and column 0.025 meet at 2.131.
```

For example, with $n = 16$ and a 95% [confidence level](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/05-confidence-intervals-and-sample-size/): row 15, column 0.025 gives 2.131.

The last row of the table, often printed with an infinity sign, gives the familiar $z$ values: 1.645, 1.960, 2.576. Reading down the 95% column you can see the values falling towards 1.960: 2.776 for df 4, 2.306 for 8, 2.131 for 15, 2.042 for 30, and finally 1.960.

Because the t distribution is symmetric, $-2.131$ has area 0.025 to its left.

A few things to watch for:

- **Row slip.** Use row $n - 1$, not row $n$.
- **Column slip.** For a 95% interval the column is 0.025, not 0.05. Using column 0.05 gives the value for a 90% interval instead.
- **Two-tailed tables.** Some tables print the area of both tails together. In such a table, 0.05 is the column for 95%. Check the last row: if 1.960 is there, you have the 95% column.
- **df not in the table.** Use the next smaller df. The value is slightly larger, making the interval slightly wider, so it is on the safe side.
- **Limited columns.** The table holds only a few areas, so a probability is often read as "between" two columns rather than as an exact number.

## The confidence interval with t

The pattern is the same as before: estimate $\pm$ (table value $\times$ [standard error](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/) of the estimate). Only two things change: $s$ in place of $\sigma$, and $t$ in place of $z$.

$$
\bar x \pm t_{\alpha/2}\,\frac{s}{\sqrt{n}}
$$

The degrees of freedom are $n - 1$. The conditions are the same as for $t$ itself (random sample, independent draws, normal population). If the sample is 5% or more of the population and drawn without replacement, multiply the standard error by the [finite population correction factor](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/03-probabilities-for-a-sample-mean/).

The meaning of the [confidence level](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/05-confidence-intervals-and-sample-size/) is unchanged: it is the share of samples whose interval catches $\mu$. But now the width of the interval also changes from sample to sample, because $s$ does.

### Worked example: three confidence levels

Suppose the resting pulse of 16 adults picked at random has a mean of 72 beats per minute and a sample standard deviation of 8. We want to estimate the population mean at 90%, 95%, and 99% confidence. Resting pulse is taken as normally distributed.

Since $\sigma$ is unknown and $n = 16 < 30$, we use $t$. The degrees of freedom are $16 - 1 = 15$. The standard error is $\frac{8}{\sqrt{16}} = 2$.

From the t table with df 15:

- 90%: $t = 1.753$, [margin of error](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/05-confidence-intervals-and-sample-size/) $= 1.753 \times 2 = 3.506$
- 95%: $t = 2.131$, margin $= 2.131 \times 2 = 4.262$
- 99%: $t = 2.947$, margin $= 2.947 \times 2 = 5.894$

| Level | Margin | Interval |
| --- | --- | --- |
| 90% | 3.51 | 68.49 to 75.51 |
| 95% | 4.26 | 67.74 to 76.26 |
| 99% | 5.89 | 66.11 to 77.89 |

In words for 95%: we are 95% confident that the mean resting pulse of the population is between 67.74 and 76.26 beats per minute.

A higher confidence level gives a wider interval. It catches $\mu$ for more samples, but says less precisely where $\mu$ is.

One common slip: dividing $s$ by $\sqrt{n}$ when $s$ has already been divided. Here 8 is the standard deviation of single values, and 2 is the standard error. Do not divide 2 again.

Would the intervals be longer or shorter if we used $z$ values instead of $t$?

```figure
both
Confidence intervals at 90, 95 and 99 percent computed with t (solid) and with z (dashed). The t intervals are wider each time.
```

The $z$-based margins are 3.29, 3.92, and 5.15, all shorter than the $t$-based margins. And they are too short: with $z$, the "95%" interval catches $\mu$ for only about 93% of samples of 16. The t distribution corrects for the extra uncertainty in $s$.

### Worked example: a probability for a sample mean

A machine fills packets to a mean weight of 500 g when set correctly, and weights are normally distributed. The population SD is not known. Nine packets give a mean of 503 g and $s = 4.5$ g. If the machine is set correctly, how likely is a $t$ value this large or larger?

Standard error: $\frac{4.5}{\sqrt{9}} = 1.5$.

$$
t = \frac{503 - 500}{1.5} = 2.0
$$

Degrees of freedom: 8. In row 8 of the t table, 1.860 has area 0.05 to its right, and 2.306 has area 0.025. Since 2.0 falls between them, the probability is between 0.025 and 0.05. By computer the exact answer is 0.040.

The z table would give 0.0228 for a value of 2.0, which is too small. It makes the result look rarer than it is, because it ignores the extra uncertainty in $s$.

How to use such a probability to judge a claim about the machine is the subject of [hypothesis tests](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/07-hypothesis-testing-with-the-z-test/), the next post.

## When to use z and when to use t

| What is known | Use |
| --- | --- |
| $\sigma$ known, normal or $n \ge 30$ | $z$ |
| Only $s$, normal, any $n$ | $t$, df $n - 1$ |
| Only $s$, $n \ge 30$, not very lopsided | $t$, or $z$ as approximation |
| $n < 30$, clearly not normal | Neither: get a larger sample |

The deciding question is: is the standard deviation given for the **population**, or worked out from the **sample**? It is not only the size of $n$. A small sample with $\sigma$ known and a normal population still calls for $z$.

At $n = 30$ the gap is modest: $t$ gives 2.045 (df 29) against 1.96, making the interval about 4% wider. At $n = 100$: $t$ gives 1.984. In practice, software uses $t$ for every $n$ when $\sigma$ is unknown.

## The chi-square distribution

The t distribution handles a mean when $\sigma$ is unknown. The chi-square distribution answers a different question: how far can a sample **variance** $s^2$ stray from $\sigma^2$ by chance alone?

Start with $k$ independent [standard normal](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/) variables $Z_1, \dots, Z_k$. Square each one and add them up:

$$
\chi^2 = Z_1^2 + Z_2^2
  + \dots + Z_k^2
$$

The result follows the **chi-square distribution** ($\chi^2$, pronounced "kye square") with $k$ degrees of freedom: one for each square in the sum. The $Z$ values must be independent.

### Shape

Because $\chi^2$ is a sum of squares, it is never negative. The distribution is [right-skewed](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/). Its mean is $k$ and its variance is $2k$. As $k$ grows the curve moves further right, gets wider, and becomes less skewed.

A single square $Z^2$ exceeds 3.84 exactly when $Z$ is beyond $\pm 1.96$, since $1.96^2 \approx 3.84$. That event has probability 0.05.

```figure
squares
Chi-square curves for 1, 3, 6 and 9 degrees of freedom. The top 5 percent of each is shaded from its boundary value, and a ring marks the mean. The curves are scaled to about the same height, and the one for 1 degree of freedom is cut off near 0, where it rises without end.
```

### Chi-square for a variance

For a random sample of $n$ independent draws from a **normal population**:

$$
\chi^2 = \frac{(n-1)\,s^2}{\sigma^2}
$$

This follows a chi-square distribution with $n - 1$ degrees of freedom, for the same reason as in the t distribution: the deviations from $\bar x$ add to zero, so only $n - 1$ of them are free. The numerator $(n-1)s^2$ is $SS$, the sum of squared deviations.

An important difference from the t case: the assumption of a normal population matters here even for large $n$. The [central limit theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/02-the-central-limit-theorem/) does not come to the rescue.

### Reading a chi-square table

The layout is similar to the t table: row is df, column is area to the **right**, and the value is inside. But because the chi-square distribution is not symmetric, you cannot get the left-side values by adding a minus sign. The table needs separate columns for each tail.

| df | 0.05 | 0.025 |
| --- | --- | --- |
| 1 | 3.84 | 5.02 |
| 3 | 7.81 | 9.35 |
| 6 | 12.59 | 14.45 |
| 9 | 16.92 | 19.02 |

### Worked example: is a machine's variance too large?

A machine cuts rods. According to its data sheet the lengths are normal with $\sigma = 5$ mm, so $\sigma^2 = 25$. A sample of 10 rods gives $s^2 = 50$, which is twice the promised value. Can chance alone explain this?

$$
\chi^2 = \frac{9 \times 50}{25} = 18
$$

Degrees of freedom: 9. The expected value of $\chi^2$ under these degrees of freedom is 9 (the mean), so 18 is well above what we would expect. In row 9, 18 falls between 16.92 (area 0.05) and 19.02 (area 0.025), so the probability of a value this large or larger is between 0.025 and 0.05 if $\sigma$ really is 5. By computer: 0.035. Rare, but not impossible.

Watch for two slips: using $s$ where the formula needs $s^2$, and using $n = 10$ in the numerator where it should be $n - 1 = 9$.

Chi-square has another use later in the course: comparing observed counts in a table with the counts expected under some model. The chi-square distribution is an approximation there.

## The F distribution

The chi-square distribution compares one sample variance with a claimed population variance. The F distribution answers a question about two: given two samples with two variances, do the populations differ in spread, or is the difference just chance?

Take two **independent** random samples of sizes $n_1$ and $n_2$ from two **normal** populations:

$$
F = \frac{s_1^2 / \sigma_1^2}
  {s_2^2 / \sigma_2^2}
$$

This follows the **F distribution** with two sets of degrees of freedom: $n_1 - 1$ for the top (numerator) and $n_2 - 1$ for the bottom (denominator). The distribution is named after Ronald Fisher.

If the two population variances are **equal**, they cancel:

$$
F = \frac{s_1^2}{s_2^2}
$$

This simpler form holds only under that assumption of equal population variances. It is not merely because the $\sigma$ values are unknown.

$F$ is a ratio, so it is never negative. The distribution is right-skewed. When the two population variances are equal, values cluster near 1. A value far above 1 is hard to explain by chance. As with chi-square, the assumption of normal populations matters much, even for large samples.

### Reading an F table

The F table uses one page for each tail area. On the page for 0.05: each column is the df of the **top** (numerator), and each row is the df of the **bottom** (denominator).

| Bottom df | Top 10 | Top 15 |
| --- | --- | --- |
| 10 | 2.98 | 2.85 |
| 15 | 2.54 | 2.40 |

The order matters: (10, 15) gives 2.54, while (15, 10) gives 2.85.

Because tables hold only the upper tail, the usual habit is to place the larger variance on top so that $F \ge 1$. The degrees of freedom move with it. This is safe when the choice is made before seeing the data; the closed note below says what changes otherwise.

### Worked example: comparing two machines

Two machines fill bottles, and amounts are normally distributed. Before measuring, the older machine is suspected of varying more, so its variance goes on top. The older machine: 11 bottles, variance 25. The newer machine: 16 bottles, variance 9. (Both values are in ml squared.)

$$
F = \frac{25}{9} \approx 2.78
$$

Degrees of freedom: 10 (top) and 15 (bottom). On the 0.05 page, row 15, column 10 gives 2.54. Since $2.78 > 2.54$, a ratio this large has probability below 0.05 if the two populations vary equally. By computer: 0.036.

```figure
ratio
The F curve for 10 and 15 degrees of freedom, with the top 5 percent shaded from 2.54 and the observed ratio 2.78 marked just beyond it.
```

A slip to watch for: swapping row and column gives 2.85, and 2.78 would appear to be ordinary. Also, 25 and 9 are already variances. If you are given standard deviations instead, square them first.

<details class="answers">
<summary>Deeper: choosing the larger variance after seeing the data</summary>

If you chose the larger variance for the top **after** seeing the data, then either machine could have ended up on top. With equal population variances, a ratio beyond the 0.05 value then turns up for 10% of pairs of samples instead of 5%. So the probability is doubled: here about 0.073 instead of 0.036. For a 5% threshold in that case, use the table page for 0.025 instead of 0.05. That page gives 3.06 for df 10 and 15, and 2.78 is below it, so by that threshold the result is not unusual.

</details>

The F distribution has another important use later in the course: comparing the means of several groups at once, called analysis of variance.

<details class="answers">
<summary>Deeper: how the three distributions are related</summary>

The chi-square distribution is a sum of $k$ squares of independent standard normals. The t distribution can be built from a standard normal and a chi-square:

$$
t = \frac{Z}{\sqrt{\chi^2 / k}}
$$

where $Z$ and $\chi^2$ are independent, and $k$ is the degrees of freedom of $\chi^2$. The F distribution is the ratio of two independent chi-squares, each divided by its own degrees of freedom.

It follows that $t^2$ with $k$ degrees of freedom is $F$ with 1 and $k$ degrees of freedom. For example, $2.131^2 \approx 4.54$, which is the 5% value of $F$ with 1 and 15.

Why can $t$ be used without knowing $\sigma$? Take $k = n - 1$. The $Z$ on top is $\frac{\bar X - \mu}{\sigma / \sqrt{n}}$, standard normal for a normal population. The denominator involves $\frac{(n-1)s^2}{\sigma^2}$ divided by $n - 1$, which simplifies to $\frac{s^2}{\sigma^2}$, so its square root is $\frac{s}{\sigma}$. Dividing $Z$ by $\frac{s}{\sigma}$ causes $\sigma$ to cancel, leaving $\frac{\bar X - \mu}{s / \sqrt{n}}$. For a normal population, $\bar X$ and $s^2$ are independent, which is what makes this work.

</details>

## Choosing the right distribution

| Question | Use | df |
| --- | --- | --- |
| A mean, $\sigma$ known | $Z$ | None |
| A mean, only $s$ | $t$ | $n - 1$ |
| One variance | $\chi^2$ | $n - 1$ |
| Two variances | $F$ | $n_1 - 1$, $n_2 - 1$ |

All four require a random sample. A normal population is required, except that for a mean with large $n$ (at least [30](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/02-the-central-limit-theorem/)) and a population that is not very lopsided, the approximation is good enough without it.

## With Python

```python
from math import sqrt
from scipy.stats import t, chi2, f

# isf(area, df): the value with this area to its right
print(round(t.isf(0.025, 15), 3))        # 2.131
print(round(chi2.isf(0.05, 9), 2))       # 16.92
print(round(f.isf(0.05, 10, 15), 2))     # 2.54

# sf(value, df): the area to the right of a value
print(round(t.sf(2.0, 8), 3))            # 0.04
print(round(chi2.sf(18, 9), 3))          # 0.035
print(round(f.sf(25 / 9, 10, 15), 3))    # 0.036

# the 95% interval for the resting pulse
low, high = t.interval(0.95, 15, loc=72, scale=8 / sqrt(16))
print(round(low, 2), round(high, 2))     # 67.74 76.26
```

`isf` goes from an area to a value, which is exactly what the printed tables do. `sf` goes from a value to an area. Both are in the SciPy library.

## More worked examples

### Bounced-cheque fee

The fee for a bounced cheque at 23 banks picked at random has a mean of \$23 and $s$ of \$4.602. Fees are taken as normal. Find the 95% confidence interval.

> **Answers.** Since $\sigma$ is unknown and $n = 23 < 30$, use $t$. Degrees of freedom: 22. From the table, $t_{0.025}$ with df 22 is 2.074.
>
> Standard error: $\frac{4.602}{\sqrt{23}} \approx 0.960$.
>
> Margin of error: $2.074 \times 0.960 \approx 1.99$.
>
> The 95% interval is \$21.01 to \$24.99.
>
> With $z = 1.96$ the margin would be $1.96 \times 0.960 = 1.88$, which is too short.

### Walking cadence

The walking cadence (steps per second) of 20 healthy men walking in a straight line is measured. The data:

```text
0.95  0.85  0.92  0.95  0.93
0.86  1.00  0.92  0.85  0.81
0.78  0.93  0.93  1.05  0.93
1.06  1.06  0.96  0.81  0.96
```

Find the 95% confidence interval for the mean, with cadence taken as normal.

> **Answers.** Sum: 18.51. Mean: $\bar x = 0.9255$.
>
> Sum of squared deviations: $SS \approx 0.1245$.
>
> $$
> s = \sqrt{0.1245 / 19}
>   \approx 0.0809
> $$
>
> Degrees of freedom: 19. From the table, $t_{0.025}$ with df 19 is 2.093.
>
> Standard error: $\frac{0.0809}{\sqrt{20}} \approx 0.0181$.
>
> Margin: $2.093 \times 0.0181 \approx 0.0379$.
>
> The 95% interval is 0.888 to 0.963.
>
> Keep $\bar x$ unrounded at 0.9255. Using 0.93 instead would shift the whole interval up by 0.0045.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $s$, $s^2$ | "s", "s squared": sample SD and sample variance |
| $\sigma$ | "sigma": population SD |
| $t$ | "t": sample mean minus $\mu$, in standard errors computed with $s$ |
| $t_{\alpha/2}$ | "t sub alpha over 2": the value with area $\alpha/2$ to its right, for the df in use |
| df | "d f": degrees of freedom |
| $\chi^2$ | "kye square": a sum of squares of independent standard normals |
| $k$ | "k": number of squares, the df of a chi-square |
| $F$ | "F": ratio of two sample variances (same letter as $F(z)$, the left area in the z table, but a different thing) |
| $s_1^2$, $s_2^2$ | "s one squared", "s two squared": variances of the first and second sample |
| $n_1$, $n_2$ | "n one", "n two": sizes of the two samples |

## What to remember

- Only $s$ known: $\bar x \pm t_{\alpha/2}\frac{s}{\sqrt{n}}$, df $n - 1$, population normal.
- The t distribution has heavier tails than $Z$, so it gives wider intervals. The difference nearly vanishes from about df 30 on.
- t table: row $n - 1$, column is one-tail area (0.025 for 95%).
- Chi-square: one variance. F: two variances, top df listed first.
- Chi-square and F need normal populations, whatever $n$.

## Test yourself

1. Nine values from a normal population give a mean of 40 and $s = 6$. Find the 95% confidence interval.
2. Same numbers, but 6 is the known population $\sigma$. What changes?
3. Which distribution fits? (a) Mean of 12 values, normal population, $\sigma$ from years of records. (b) Mean of 12 values, normal population, SD from the 12 values. (c) Is a machine's variance still 4? (d) Which of two machines varies more?
4. Find the error: "$n = 16$, 95%: row 16, column 0.05."
5. Seven values from a normal population, claimed $\sigma = 2$, $s^2 = 9$. Find $\chi^2$, df, and what the table says.
6. Variance 12 from 16 values on top, variance 5 from 11 values on the bottom, both populations normal, the top one chosen in advance. Find $F$, df, and compare with the 5% table value.
7. From an earlier post: why does $s^2$ divide by $n - 1$?
8. Sketch from memory: $Z$ and a t curve with few df on one axis.

> **Answers.**
> 1. df 8, $t_{0.025} = 2.306$. Standard error $= 6/\sqrt{9} = 2$. Margin $= 2.306 \times 2 = 4.61$. Interval: 35.39 to 44.61.
> 2. Use $z = 1.96$ instead of $t$. Margin $= 1.96 \times 2 = 3.92$. Interval: 36.08 to 43.92. It is shorter because there is one fewer unknown.
> 3. (a) $z$. (b) $t$, df 11. (c) Chi-square. (d) $F$.
> 4. Two errors: the row should be $16 - 1 = 15$, and the column for 95% should be 0.025, not 0.05. The correct value is 2.131.
> 5. $\chi^2 = \frac{6 \times 9}{4} = 13.5$, df 6. In row 6, 13.5 falls between 12.59 (area 0.05) and 14.45 (area 0.025), so the probability is between 0.025 and 0.05.
> 6. $F = 12/5 = 2.4$, df 15 (top) and 10 (bottom). The 5% table value is 2.85. Since 2.4 < 2.85, chance alone gives such a ratio more than 5% of the time.
> 7. The deviations are taken from the sample's own mean and add to zero, so only $n - 1$ of them are free to vary.
> 8. Both curves are symmetric round 0. The t curve is lower in the middle and higher in the tails.

## Figures

```html figure=heavier
<svg viewBox="0 0 300 308" role="img" aria-label="The t curve for 2, 5 and 30 degrees of freedom, each over a dashed standard normal curve, with the right tail enlarged. The area beyond 2 is 9.2 percent for 2 degrees of freedom, 5.1 percent for 5, 2.7 percent for 30, and 2.3 percent for Z.">
  <style>.heavier-t { fill: none; stroke: var(--accent); stroke-width: 2; } .heavier-z { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; } .heavier-in { fill: var(--accent); fill-opacity: 0.35; }</style>
  <text class="fig-note" x="76" y="14" text-anchor="middle">whole curve</text>
  <text class="fig-note" x="224" y="14" text-anchor="middle">right tail, enlarged</text>
  <path class="heavier-z" d="M12 88L13 88L14 88L15 88L16 88L17 87.9L18 87.9L19 87.9L20 87.9L21 87.8L22 87.8L23 87.8L24 87.7L25 87.7L26 87.6L27 87.5L28 87.4L29 87.3L30 87.1L31 86.9L32 86.7L33 86.5L34 86.2L35 85.9L36 85.5L37 85.1L38 84.7L39 84.1L40 83.5L41 82.9L42 82.1L43 81.3L44 80.4L45 79.4L46 78.3L47 77.2L48 75.9L49 74.5L50 73L51 71.5L52 69.8L53 68.1L54 66.2L55 64.3L56 62.4L57 60.3L58 58.3L59 56.2L60 54L61 51.9L62 49.8L63 47.7L64 45.7L65 43.8L66 41.9L67 40.2L68 38.6L69 37.1L70 35.8L71 34.7L72 33.7L73 33L74 32.4L75 32.1L76 32L77 32.1L78 32.4L79 33L80 33.7L81 34.7L82 35.8L83 37.1L84 38.6L85 40.2L86 41.9L87 43.8L88 45.7L89 47.7L90 49.8L91 51.9L92 54L93 56.2L94 58.3L95 60.3L96 62.4L97 64.3L98 66.2L99 68.1L100 69.8L101 71.5L102 73L103 74.5L104 75.9L105 77.2L106 78.3L107 79.4L108 80.4L109 81.3L110 82.1L111 82.9L112 83.5L113 84.1L114 84.7L115 85.1L116 85.5L117 85.9L118 86.2L119 86.5L120 86.7L121 86.9L122 87.1L123 87.3L124 87.4L125 87.5L126 87.6L127 87.7L128 87.7L129 87.8L130 87.8L131 87.8L132 87.9L133 87.9L134 87.9L135 87.9L136 88L137 88L138 88L139 88L140 88"/>
  <path class="heavier-t" d="M12 86.2L13 86.1L14 86L15 85.9L16 85.8L17 85.7L18 85.6L19 85.5L20 85.4L21 85.3L22 85.1L23 85L24 84.8L25 84.7L26 84.5L27 84.3L28 84.2L29 83.9L30 83.7L31 83.5L32 83.3L33 83L34 82.7L35 82.4L36 82.1L37 81.7L38 81.4L39 81L40 80.5L41 80.1L42 79.6L43 79L44 78.4L45 77.8L46 77.2L47 76.4L48 75.7L49 74.8L50 74L51 73L52 72L53 70.9L54 69.7L55 68.5L56 67.1L57 65.7L58 64.2L59 62.6L60 61L61 59.3L62 57.5L63 55.6L64 53.8L65 51.9L66 50L67 48.2L68 46.4L69 44.7L70 43.2L71 41.8L72 40.6L73 39.7L74 38.9L75 38.5L76 38.4L77 38.5L78 38.9L79 39.7L80 40.6L81 41.8L82 43.2L83 44.7L84 46.4L85 48.2L86 50L87 51.9L88 53.8L89 55.6L90 57.5L91 59.3L92 61L93 62.6L94 64.2L95 65.7L96 67.1L97 68.5L98 69.7L99 70.9L100 72L101 73L102 74L103 74.8L104 75.7L105 76.4L106 77.2L107 77.8L108 78.4L109 79L110 79.6L111 80.1L112 80.5L113 81L114 81.4L115 81.7L116 82.1L117 82.4L118 82.7L119 83L120 83.3L121 83.5L122 83.7L123 83.9L124 84.2L125 84.3L126 84.5L127 84.7L128 84.8L129 85L130 85.1L131 85.3L132 85.4L133 85.5L134 85.6L135 85.7L136 85.8L137 85.9L138 86L139 86.1L140 86.2"/>
  <line class="fig-line" x1="8" y1="88" x2="144" y2="88"/>
  <path class="heavier-in" d="M177.5 88 L177.5 49.8L178.5 51L179.5 52.2L180.5 53.3L181.5 54.4L182.5 55.4L183.5 56.4L184.5 57.4L185.5 58.3L186.5 59.2L187.5 60.1L188.6 61L189.6 61.8L190.6 62.5L191.6 63.3L192.6 64L193.6 64.7L194.6 65.4L195.6 66L196.6 66.6L197.6 67.2L198.6 67.8L199.6 68.4L200.6 68.9L201.6 69.5L202.6 70L203.6 70.5L204.6 70.9L205.6 71.4L206.6 71.8L207.6 72.3L208.6 72.7L209.6 73.1L210.7 73.5L211.7 73.8L212.7 74.2L213.7 74.5L214.7 74.9L215.7 75.2L216.7 75.5L217.7 75.8L218.7 76.1L219.7 76.4L220.7 76.7L221.7 77L222.7 77.2L223.7 77.5L224.7 77.7L225.7 78L226.7 78.2L227.7 78.4L228.7 78.7L229.7 78.9L230.7 79.1L231.8 79.3L232.8 79.5L233.8 79.7L234.8 79.8L235.8 80L236.8 80.2L237.8 80.4L238.8 80.5L239.8 80.7L240.8 80.8L241.8 81L242.8 81.1L243.8 81.3L244.8 81.4L245.8 81.6L246.8 81.7L247.8 81.8L248.8 81.9L249.8 82.1L250.8 82.2L251.8 82.3L252.8 82.4L253.9 82.5L254.9 82.6L255.9 82.7L256.9 82.8L257.9 82.9L258.9 83L259.9 83.1L260.9 83.2L261.9 83.3L262.9 83.4L263.9 83.5L264.9 83.6L265.9 83.6L266.9 83.7L267.9 83.8L268.9 83.9L269.9 84L270.9 84L271.9 84.1L272.9 84.2L273.9 84.2L274.9 84.3L276 84.4L277 84.4L278 84.5L279 84.5L280 84.6L281 84.7L282 84.7L283 84.8L284 84.8L285 84.9L286 84.9 L286 88 Z"/>
  <path class="heavier-z" d="M175.9 54.5L177 56.6L178 58.6L179 60.4L180 62.2L181 63.9L182 65.5L183 67L184 68.4L185 69.8L186 71.1L187 72.3L188 73.4L189 74.5L190 75.5L191 76.4L192 77.3L193 78.1L194 78.9L195 79.6L196 80.3L197 80.9L198 81.5L199 82L200 82.5L201 83L202 83.4L203 83.8L204 84.2L205 84.5L206 84.8L207 85.1L208 85.4L209 85.6L210 85.8L211 86L212 86.2L213 86.4L214 86.6L215 86.7L216 86.8L217 86.9L218 87.1L219 87.1L220 87.2L221 87.3L222 87.4L223 87.4L224 87.5L225 87.6L226 87.6L227 87.7L228 87.7L229 87.7L230 87.8L231 87.8L232 87.8L233 87.8L234 87.8L235 87.9L236 87.9L237 87.9L238 87.9L239 87.9L240 87.9L241 87.9L242 87.9L243 88L244 88L245 88L246 88L247 88L248 88L249 88L250 88L251 88L252 88L253 88L254 88L255 88L256 88L257 88L258 88L259 88L260 88L261 88L262 88L263 88L264 88L265 88L266 88L267 88L268 88L269 88L270 88L271 88L272 88L273 88L274 88L275 88L276 88L277 88L278 88L279 88L280 88L281 88L282 88L283 88L284 88L285 88L286 88"/>
  <path class="heavier-t" d="M175.9 47.8L177 49.1L178 50.3L179 51.5L180 52.7L181 53.8L182 54.8L183 55.9L184 56.9L185 57.8L186 58.7L187 59.6L188 60.5L189 61.3L190 62.1L191 62.8L192 63.6L193 64.3L194 65L195 65.6L196 66.3L197 66.9L198 67.5L199 68L200 68.6L201 69.1L202 69.6L203 70.1L204 70.6L205 71.1L206 71.5L207 72L208 72.4L209 72.8L210 73.2L211 73.6L212 73.9L213 74.3L214 74.6L215 75L216 75.3L217 75.6L218 75.9L219 76.2L220 76.5L221 76.8L222 77L223 77.3L224 77.6L225 77.8L226 78L227 78.3L228 78.5L229 78.7L230 78.9L231 79.1L232 79.3L233 79.5L234 79.7L235 79.9L236 80.1L237 80.2L238 80.4L239 80.6L240 80.7L241 80.9L242 81L243 81.2L244 81.3L245 81.5L246 81.6L247 81.7L248 81.8L249 82L250 82.1L251 82.2L252 82.3L253 82.4L254 82.5L255 82.6L256 82.8L257 82.9L258 83L259 83L260 83.1L261 83.2L262 83.3L263 83.4L264 83.5L265 83.6L266 83.7L267 83.7L268 83.8L269 83.9L270 84L271 84L272 84.1L273 84.2L274 84.2L275 84.3L276 84.4L277 84.4L278 84.5L279 84.6L280 84.6L281 84.7L282 84.7L283 84.8L284 84.8L285 84.9L286 84.9"/>
  <line class="fig-line" x1="162" y1="88" x2="290" y2="88"/>
  <text class="fig-text" x="8" y="36">df 2</text>
  <text class="fig-text" x="290" y="54" text-anchor="end">9.2% beyond 2</text>
  <line class="fig-line" x1="177.5" y1="88" x2="177.5" y2="92"/>
  <text class="fig-note" x="177.5" y="104" text-anchor="middle">2</text>
  <line class="fig-line" x1="239.5" y1="88" x2="239.5" y2="92"/>
  <text class="fig-note" x="239.5" y="104" text-anchor="middle">4</text>
  <line class="fig-line" x1="76" y1="88" x2="76" y2="92"/>
  <text class="fig-note" x="76" y="104" text-anchor="middle">0</text>
  <path class="heavier-z" d="M12 176L13 176L14 176L15 176L16 176L17 175.9L18 175.9L19 175.9L20 175.9L21 175.8L22 175.8L23 175.8L24 175.7L25 175.7L26 175.6L27 175.5L28 175.4L29 175.3L30 175.1L31 174.9L32 174.7L33 174.5L34 174.2L35 173.9L36 173.5L37 173.1L38 172.7L39 172.1L40 171.5L41 170.9L42 170.1L43 169.3L44 168.4L45 167.4L46 166.3L47 165.2L48 163.9L49 162.5L50 161L51 159.5L52 157.8L53 156.1L54 154.2L55 152.3L56 150.4L57 148.3L58 146.3L59 144.2L60 142L61 139.9L62 137.8L63 135.7L64 133.7L65 131.8L66 129.9L67 128.2L68 126.6L69 125.1L70 123.8L71 122.7L72 121.7L73 121L74 120.4L75 120.1L76 120L77 120.1L78 120.4L79 121L80 121.7L81 122.7L82 123.8L83 125.1L84 126.6L85 128.2L86 129.9L87 131.8L88 133.7L89 135.7L90 137.8L91 139.9L92 142L93 144.2L94 146.3L95 148.3L96 150.4L97 152.3L98 154.2L99 156.1L100 157.8L101 159.5L102 161L103 162.5L104 163.9L105 165.2L106 166.3L107 167.4L108 168.4L109 169.3L110 170.1L111 170.9L112 171.5L113 172.1L114 172.7L115 173.1L116 173.5L117 173.9L118 174.2L119 174.5L120 174.7L121 174.9L122 175.1L123 175.3L124 175.4L125 175.5L126 175.6L127 175.7L128 175.7L129 175.8L130 175.8L131 175.8L132 175.9L133 175.9L134 175.9L135 175.9L136 176L137 176L138 176L139 176L140 176"/>
  <path class="heavier-t" d="M12 175.3L13 175.2L14 175.2L15 175.1L16 175L17 175L18 174.9L19 174.8L20 174.7L21 174.6L22 174.5L23 174.4L24 174.2L25 174.1L26 173.9L27 173.8L28 173.6L29 173.4L30 173.1L31 172.9L32 172.6L33 172.4L34 172L35 171.7L36 171.3L37 170.9L38 170.5L39 170L40 169.5L41 168.9L42 168.3L43 167.6L44 166.9L45 166.1L46 165.2L47 164.3L48 163.3L49 162.2L50 161.1L51 159.8L52 158.5L53 157.1L54 155.6L55 154.1L56 152.4L57 150.7L58 148.9L59 147.1L60 145.2L61 143.2L62 141.2L63 139.3L64 137.3L65 135.4L66 133.5L67 131.7L68 130L69 128.4L70 127L71 125.7L72 124.7L73 123.8L74 123.2L75 122.8L76 122.7L77 122.8L78 123.2L79 123.8L80 124.7L81 125.7L82 127L83 128.4L84 130L85 131.7L86 133.5L87 135.4L88 137.3L89 139.3L90 141.2L91 143.2L92 145.2L93 147.1L94 148.9L95 150.7L96 152.4L97 154.1L98 155.6L99 157.1L100 158.5L101 159.8L102 161.1L103 162.2L104 163.3L105 164.3L106 165.2L107 166.1L108 166.9L109 167.6L110 168.3L111 168.9L112 169.5L113 170L114 170.5L115 170.9L116 171.3L117 171.7L118 172L119 172.4L120 172.6L121 172.9L122 173.1L123 173.4L124 173.6L125 173.8L126 173.9L127 174.1L128 174.2L129 174.4L130 174.5L131 174.6L132 174.7L133 174.8L134 174.9L135 175L136 175L137 175.1L138 175.2L139 175.2L140 175.3"/>
  <line class="fig-line" x1="8" y1="176" x2="144" y2="176"/>
  <path class="heavier-in" d="M177.5 176 L177.5 139.5L178.5 141L179.5 142.5L180.5 143.9L181.5 145.3L182.5 146.6L183.5 147.8L184.5 149L185.5 150.2L186.5 151.3L187.5 152.3L188.6 153.3L189.6 154.3L190.6 155.2L191.6 156.1L192.6 156.9L193.6 157.7L194.6 158.5L195.6 159.3L196.6 160L197.6 160.6L198.6 161.3L199.6 161.9L200.6 162.5L201.6 163L202.6 163.6L203.6 164.1L204.6 164.6L205.6 165.1L206.6 165.5L207.6 165.9L208.6 166.3L209.6 166.7L210.7 167.1L211.7 167.5L212.7 167.8L213.7 168.1L214.7 168.5L215.7 168.8L216.7 169.1L217.7 169.3L218.7 169.6L219.7 169.8L220.7 170.1L221.7 170.3L222.7 170.5L223.7 170.8L224.7 171L225.7 171.1L226.7 171.3L227.7 171.5L228.7 171.7L229.7 171.8L230.7 172L231.8 172.2L232.8 172.3L233.8 172.4L234.8 172.6L235.8 172.7L236.8 172.8L237.8 172.9L238.8 173L239.8 173.2L240.8 173.3L241.8 173.4L242.8 173.5L243.8 173.5L244.8 173.6L245.8 173.7L246.8 173.8L247.8 173.9L248.8 173.9L249.8 174L250.8 174.1L251.8 174.2L252.8 174.2L253.9 174.3L254.9 174.3L255.9 174.4L256.9 174.4L257.9 174.5L258.9 174.6L259.9 174.6L260.9 174.6L261.9 174.7L262.9 174.7L263.9 174.8L264.9 174.8L265.9 174.9L266.9 174.9L267.9 174.9L268.9 175L269.9 175L270.9 175L271.9 175.1L272.9 175.1L273.9 175.1L274.9 175.1L276 175.2L277 175.2L278 175.2L279 175.2L280 175.3L281 175.3L282 175.3L283 175.3L284 175.4L285 175.4L286 175.4 L286 176 Z"/>
  <path class="heavier-z" d="M175.9 142.5L177 144.6L178 146.6L179 148.4L180 150.2L181 151.9L182 153.5L183 155L184 156.4L185 157.8L186 159.1L187 160.3L188 161.4L189 162.5L190 163.5L191 164.4L192 165.3L193 166.1L194 166.9L195 167.6L196 168.3L197 168.9L198 169.5L199 170L200 170.5L201 171L202 171.4L203 171.8L204 172.2L205 172.5L206 172.8L207 173.1L208 173.4L209 173.6L210 173.8L211 174L212 174.2L213 174.4L214 174.6L215 174.7L216 174.8L217 174.9L218 175.1L219 175.1L220 175.2L221 175.3L222 175.4L223 175.4L224 175.5L225 175.6L226 175.6L227 175.7L228 175.7L229 175.7L230 175.8L231 175.8L232 175.8L233 175.8L234 175.8L235 175.9L236 175.9L237 175.9L238 175.9L239 175.9L240 175.9L241 175.9L242 175.9L243 176L244 176L245 176L246 176L247 176L248 176L249 176L250 176L251 176L252 176L253 176L254 176L255 176L256 176L257 176L258 176L259 176L260 176L261 176L262 176L263 176L264 176L265 176L266 176L267 176L268 176L269 176L270 176L271 176L272 176L273 176L274 176L275 176L276 176L277 176L278 176L279 176L280 176L281 176L282 176L283 176L284 176L285 176L286 176"/>
  <path class="heavier-t" d="M175.9 136.9L177 138.6L178 140.2L179 141.7L180 143.1L181 144.5L182 145.8L183 147.1L184 148.3L185 149.5L186 150.6L187 151.7L188 152.7L189 153.7L190 154.7L191 155.6L192 156.4L193 157.3L194 158L195 158.8L196 159.5L197 160.2L198 160.9L199 161.5L200 162.1L201 162.7L202 163.2L203 163.8L204 164.3L205 164.7L206 165.2L207 165.7L208 166.1L209 166.5L210 166.9L211 167.2L212 167.6L213 167.9L214 168.2L215 168.6L216 168.9L217 169.1L218 169.4L219 169.7L220 169.9L221 170.1L222 170.4L223 170.6L224 170.8L225 171L226 171.2L227 171.4L228 171.6L229 171.7L230 171.9L231 172L232 172.2L233 172.3L234 172.5L235 172.6L236 172.7L237 172.8L238 173L239 173.1L240 173.2L241 173.3L242 173.4L243 173.5L244 173.6L245 173.6L246 173.7L247 173.8L248 173.9L249 174L250 174L251 174.1L252 174.2L253 174.2L254 174.3L255 174.3L256 174.4L257 174.5L258 174.5L259 174.6L260 174.6L261 174.7L262 174.7L263 174.7L264 174.8L265 174.8L266 174.9L267 174.9L268 174.9L269 175L270 175L271 175L272 175.1L273 175.1L274 175.1L275 175.1L276 175.2L277 175.2L278 175.2L279 175.2L280 175.3L281 175.3L282 175.3L283 175.3L284 175.4L285 175.4L286 175.4"/>
  <line class="fig-line" x1="162" y1="176" x2="290" y2="176"/>
  <text class="fig-text" x="8" y="124">df 5</text>
  <text class="fig-text" x="290" y="142" text-anchor="end">5.1% beyond 2</text>
  <line class="fig-line" x1="177.5" y1="176" x2="177.5" y2="180"/>
  <text class="fig-note" x="177.5" y="192" text-anchor="middle">2</text>
  <line class="fig-line" x1="239.5" y1="176" x2="239.5" y2="180"/>
  <text class="fig-note" x="239.5" y="192" text-anchor="middle">4</text>
  <line class="fig-line" x1="76" y1="176" x2="76" y2="180"/>
  <text class="fig-note" x="76" y="192" text-anchor="middle">0</text>
  <path class="heavier-z" d="M12 264L13 264L14 264L15 264L16 264L17 263.9L18 263.9L19 263.9L20 263.9L21 263.8L22 263.8L23 263.8L24 263.7L25 263.7L26 263.6L27 263.5L28 263.4L29 263.3L30 263.1L31 262.9L32 262.7L33 262.5L34 262.2L35 261.9L36 261.5L37 261.1L38 260.7L39 260.1L40 259.5L41 258.9L42 258.1L43 257.3L44 256.4L45 255.4L46 254.3L47 253.2L48 251.9L49 250.5L50 249L51 247.5L52 245.8L53 244.1L54 242.2L55 240.3L56 238.4L57 236.3L58 234.3L59 232.2L60 230L61 227.9L62 225.8L63 223.7L64 221.7L65 219.8L66 217.9L67 216.2L68 214.6L69 213.1L70 211.8L71 210.7L72 209.7L73 209L74 208.4L75 208.1L76 208L77 208.1L78 208.4L79 209L80 209.7L81 210.7L82 211.8L83 213.1L84 214.6L85 216.2L86 217.9L87 219.8L88 221.7L89 223.7L90 225.8L91 227.9L92 230L93 232.2L94 234.3L95 236.3L96 238.4L97 240.3L98 242.2L99 244.1L100 245.8L101 247.5L102 249L103 250.5L104 251.9L105 253.2L106 254.3L107 255.4L108 256.4L109 257.3L110 258.1L111 258.9L112 259.5L113 260.1L114 260.7L115 261.1L116 261.5L117 261.9L118 262.2L119 262.5L120 262.7L121 262.9L122 263.1L123 263.3L124 263.4L125 263.5L126 263.6L127 263.7L128 263.7L129 263.8L130 263.8L131 263.8L132 263.9L133 263.9L134 263.9L135 263.9L136 264L137 264L138 264L139 264L140 264"/>
  <path class="heavier-t" d="M12 263.9L13 263.9L14 263.9L15 263.9L16 263.9L17 263.8L18 263.8L19 263.8L20 263.7L21 263.7L22 263.6L23 263.6L24 263.5L25 263.4L26 263.3L27 263.2L28 263L29 262.9L30 262.7L31 262.5L32 262.3L33 262L34 261.7L35 261.4L36 261L37 260.6L38 260.2L39 259.6L40 259L41 258.4L42 257.7L43 256.9L44 256L45 255.1L46 254L47 252.9L48 251.7L49 250.4L50 249L51 247.5L52 245.9L53 244.2L54 242.5L55 240.6L56 238.7L57 236.8L58 234.7L59 232.7L60 230.6L61 228.5L62 226.4L63 224.4L64 222.4L65 220.4L66 218.6L67 216.8L68 215.2L69 213.7L70 212.3L71 211.2L72 210.2L73 209.5L74 208.9L75 208.6L76 208.5L77 208.6L78 208.9L79 209.5L80 210.2L81 211.2L82 212.3L83 213.7L84 215.2L85 216.8L86 218.6L87 220.4L88 222.4L89 224.4L90 226.4L91 228.5L92 230.6L93 232.7L94 234.7L95 236.8L96 238.7L97 240.6L98 242.5L99 244.2L100 245.9L101 247.5L102 249L103 250.4L104 251.7L105 252.9L106 254L107 255.1L108 256L109 256.9L110 257.7L111 258.4L112 259L113 259.6L114 260.2L115 260.6L116 261L117 261.4L118 261.7L119 262L120 262.3L121 262.5L122 262.7L123 262.9L124 263L125 263.2L126 263.3L127 263.4L128 263.5L129 263.6L130 263.6L131 263.7L132 263.7L133 263.8L134 263.8L135 263.8L136 263.9L137 263.9L138 263.9L139 263.9L140 263.9"/>
  <line class="fig-line" x1="8" y1="264" x2="144" y2="264"/>
  <path class="heavier-in" d="M177.5 264 L177.5 232.1L178.5 233.9L179.5 235.7L180.5 237.4L181.5 238.9L182.5 240.5L183.5 241.9L184.5 243.3L185.5 244.5L186.5 245.8L187.5 246.9L188.6 248L189.6 249.1L190.6 250L191.6 251L192.6 251.8L193.6 252.6L194.6 253.4L195.6 254.1L196.6 254.8L197.6 255.4L198.6 256L199.6 256.6L200.6 257.1L201.6 257.6L202.6 258.1L203.6 258.5L204.6 258.9L205.6 259.3L206.6 259.6L207.6 259.9L208.6 260.2L209.6 260.5L210.7 260.8L211.7 261L212.7 261.2L213.7 261.5L214.7 261.7L215.7 261.8L216.7 262L217.7 262.2L218.7 262.3L219.7 262.4L220.7 262.6L221.7 262.7L222.7 262.8L223.7 262.9L224.7 263L225.7 263L226.7 263.1L227.7 263.2L228.7 263.3L229.7 263.3L230.7 263.4L231.8 263.4L232.8 263.5L233.8 263.5L234.8 263.6L235.8 263.6L236.8 263.6L237.8 263.7L238.8 263.7L239.8 263.7L240.8 263.7L241.8 263.8L242.8 263.8L243.8 263.8L244.8 263.8L245.8 263.8L246.8 263.8L247.8 263.9L248.8 263.9L249.8 263.9L250.8 263.9L251.8 263.9L252.8 263.9L253.9 263.9L254.9 263.9L255.9 263.9L256.9 263.9L257.9 263.9L258.9 263.9L259.9 264L260.9 264L261.9 264L262.9 264L263.9 264L264.9 264L265.9 264L266.9 264L267.9 264L268.9 264L269.9 264L270.9 264L271.9 264L272.9 264L273.9 264L274.9 264L276 264L277 264L278 264L279 264L280 264L281 264L282 264L283 264L284 264L285 264L286 264 L286 264 Z"/>
  <path class="heavier-z" d="M175.9 230.5L177 232.6L178 234.6L179 236.4L180 238.2L181 239.9L182 241.5L183 243L184 244.4L185 245.8L186 247.1L187 248.3L188 249.4L189 250.5L190 251.5L191 252.4L192 253.3L193 254.1L194 254.9L195 255.6L196 256.3L197 256.9L198 257.5L199 258L200 258.5L201 259L202 259.4L203 259.8L204 260.2L205 260.5L206 260.8L207 261.1L208 261.4L209 261.6L210 261.8L211 262L212 262.2L213 262.4L214 262.6L215 262.7L216 262.8L217 262.9L218 263.1L219 263.1L220 263.2L221 263.3L222 263.4L223 263.4L224 263.5L225 263.6L226 263.6L227 263.7L228 263.7L229 263.7L230 263.8L231 263.8L232 263.8L233 263.8L234 263.8L235 263.9L236 263.9L237 263.9L238 263.9L239 263.9L240 263.9L241 263.9L242 263.9L243 264L244 264L245 264L246 264L247 264L248 264L249 264L250 264L251 264L252 264L253 264L254 264L255 264L256 264L257 264L258 264L259 264L260 264L261 264L262 264L263 264L264 264L265 264L266 264L267 264L268 264L269 264L270 264L271 264L272 264L273 264L274 264L275 264L276 264L277 264L278 264L279 264L280 264L281 264L282 264L283 264L284 264L285 264L286 264"/>
  <path class="heavier-t" d="M175.9 229.1L177 231L178 232.9L179 234.7L180 236.4L181 238.1L182 239.6L183 241.1L184 242.5L185 243.8L186 245.1L187 246.3L188 247.4L189 248.4L190 249.5L191 250.4L192 251.3L193 252.1L194 252.9L195 253.7L196 254.4L197 255L198 255.7L199 256.2L200 256.8L201 257.3L202 257.8L203 258.2L204 258.6L205 259L206 259.4L207 259.7L208 260L209 260.3L210 260.6L211 260.9L212 261.1L213 261.3L214 261.5L215 261.7L216 261.9L217 262L218 262.2L219 262.3L220 262.5L221 262.6L222 262.7L223 262.8L224 262.9L225 263L226 263.1L227 263.1L228 263.2L229 263.3L230 263.3L231 263.4L232 263.4L233 263.5L234 263.5L235 263.6L236 263.6L237 263.6L238 263.7L239 263.7L240 263.7L241 263.7L242 263.8L243 263.8L244 263.8L245 263.8L246 263.8L247 263.8L248 263.9L249 263.9L250 263.9L251 263.9L252 263.9L253 263.9L254 263.9L255 263.9L256 263.9L257 263.9L258 263.9L259 263.9L260 264L261 264L262 264L263 264L264 264L265 264L266 264L267 264L268 264L269 264L270 264L271 264L272 264L273 264L274 264L275 264L276 264L277 264L278 264L279 264L280 264L281 264L282 264L283 264L284 264L285 264L286 264"/>
  <line class="fig-line" x1="162" y1="264" x2="290" y2="264"/>
  <text class="fig-text" x="8" y="212">df 30</text>
  <text class="fig-text" x="290" y="230" text-anchor="end">2.7% beyond 2</text>
  <line class="fig-line" x1="177.5" y1="264" x2="177.5" y2="268"/>
  <text class="fig-note" x="177.5" y="280" text-anchor="middle">2</text>
  <line class="fig-line" x1="239.5" y1="264" x2="239.5" y2="268"/>
  <text class="fig-note" x="239.5" y="280" text-anchor="middle">4</text>
  <line class="fig-line" x1="76" y1="264" x2="76" y2="268"/>
  <text class="fig-note" x="76" y="280" text-anchor="middle">0</text>
  <text class="fig-note" x="150" y="300" text-anchor="middle">dashed: Z, with 2.3% beyond 2</text>
</svg>
```

```html figure=lookup
<svg viewBox="0 0 300 226" role="img" aria-label="Part of a t table. Rows are degrees of freedom 4, 8, 15, 19, 22, 30 and Z. Columns are the area in one tail, 0.05, 0.025 and 0.005, for levels of 90, 95 and 99 percent. Row 15 and column 0.025 meet at 2.131.">
  <style>.lookup-band { fill: var(--accent); fill-opacity: 0.07; } .lookup-cell { fill: none; stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-note" x="182" y="14" text-anchor="middle">area in one tail</text>
  <text class="fig-note" x="8" y="54">df</text>
  <rect class="lookup-band" x="151" y="22" width="62" height="198"/>
  <rect class="lookup-band" x="4" y="108" width="288" height="22"/>
  <rect class="lookup-cell" x="151" y="108" width="62" height="22"/>
  <text class="fig-text" x="112" y="36" text-anchor="middle">0.05</text>
  <text class="fig-note" x="112" y="54" text-anchor="middle">90%</text>
  <text class="fig-text" x="182" y="36" text-anchor="middle">0.025</text>
  <text class="fig-note" x="182" y="54" text-anchor="middle">95%</text>
  <text class="fig-text" x="252" y="36" text-anchor="middle">0.005</text>
  <text class="fig-note" x="252" y="54" text-anchor="middle">99%</text>
  <line class="fig-line" x1="4" y1="60" x2="292" y2="60"/>
  <text class="fig-note" x="8" y="79">4</text>
  <text class="fig-note" x="112" y="79" text-anchor="middle">2.132</text>
  <text class="fig-note" x="182" y="79" text-anchor="middle">2.776</text>
  <text class="fig-note" x="252" y="79" text-anchor="middle">4.604</text>
  <text class="fig-note" x="8" y="101">8</text>
  <text class="fig-note" x="112" y="101" text-anchor="middle">1.860</text>
  <text class="fig-note" x="182" y="101" text-anchor="middle">2.306</text>
  <text class="fig-note" x="252" y="101" text-anchor="middle">3.355</text>
  <text class="fig-text" x="8" y="123">15</text>
  <text class="fig-note" x="112" y="123" text-anchor="middle">1.753</text>
  <text class="fig-text" x="182" y="123" text-anchor="middle">2.131</text>
  <text class="fig-note" x="252" y="123" text-anchor="middle">2.947</text>
  <text class="fig-note" x="8" y="145">19</text>
  <text class="fig-note" x="112" y="145" text-anchor="middle">1.729</text>
  <text class="fig-note" x="182" y="145" text-anchor="middle">2.093</text>
  <text class="fig-note" x="252" y="145" text-anchor="middle">2.861</text>
  <text class="fig-note" x="8" y="167">22</text>
  <text class="fig-note" x="112" y="167" text-anchor="middle">1.717</text>
  <text class="fig-note" x="182" y="167" text-anchor="middle">2.074</text>
  <text class="fig-note" x="252" y="167" text-anchor="middle">2.819</text>
  <text class="fig-note" x="8" y="189">30</text>
  <text class="fig-note" x="112" y="189" text-anchor="middle">1.697</text>
  <text class="fig-note" x="182" y="189" text-anchor="middle">2.042</text>
  <text class="fig-note" x="252" y="189" text-anchor="middle">2.750</text>
  <text class="fig-note" x="8" y="211">Z</text>
  <text class="fig-note" x="112" y="211" text-anchor="middle">1.645</text>
  <text class="fig-note" x="182" y="211" text-anchor="middle">1.960</text>
  <text class="fig-note" x="252" y="211" text-anchor="middle">2.576</text>
</svg>
```

```html figure=both
<svg viewBox="0 0 300 306" role="img" aria-label="Intervals round a sample mean of 72, from t with 15 degrees of freedom and from z. Margins with t: 3.51, 4.26 and 5.89 at 90, 95 and 99 percent. Margins with z: 3.29, 3.92 and 5.15, shorter each time.">
  <style>.both-mid { stroke: var(--line); } .both-t { fill: none; stroke: var(--accent); stroke-width: 2; } .both-z { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; } .both-dot { fill: var(--accent); stroke: var(--fg); }</style>
  <line class="both-mid" x1="150" y1="20" x2="150" y2="258"/>
  <text class="fig-note" x="150" y="12" text-anchor="middle">sample mean 72</text>
  <text class="fig-text" x="8" y="36">90%</text>
  <path class="both-t" d="M79.9 47 V57 M79.9 52 H220.1 M220.1 47 V57"/>
  <circle class="both-dot" cx="150" cy="52" r="4"/>
  <path class="both-z" d="M84.2 65 V75 M84.2 70 H215.8 M215.8 65 V75"/>
  <text class="fig-text" x="292" y="36" text-anchor="end">t: ± 3.51</text>
  <text class="fig-note" x="292" y="88" text-anchor="end">z: ± 3.29</text>
  <text class="fig-text" x="8" y="116">95%</text>
  <path class="both-t" d="M64.8 127 V137 M64.8 132 H235.2 M235.2 127 V137"/>
  <circle class="both-dot" cx="150" cy="132" r="4"/>
  <path class="both-z" d="M71.6 145 V155 M71.6 150 H228.4 M228.4 145 V155"/>
  <text class="fig-text" x="292" y="116" text-anchor="end">t: ± 4.26</text>
  <text class="fig-note" x="292" y="168" text-anchor="end">z: ± 3.92</text>
  <text class="fig-text" x="8" y="196">99%</text>
  <path class="both-t" d="M32.1 207 V217 M32.1 212 H267.9 M267.9 207 V217"/>
  <circle class="both-dot" cx="150" cy="212" r="4"/>
  <path class="both-z" d="M47 225 V235 M47 230 H253 M253 225 V235"/>
  <text class="fig-text" x="292" y="196" text-anchor="end">t: ± 5.89</text>
  <text class="fig-note" x="292" y="248" text-anchor="end">z: ± 5.15</text>
  <line class="fig-line" x1="12" y1="266" x2="288" y2="266"/>
  <line class="fig-line" x1="30" y1="266" x2="30" y2="270"/>
  <text class="fig-note" x="30" y="282" text-anchor="middle">66</text>
  <line class="fig-line" x1="90" y1="266" x2="90" y2="270"/>
  <text class="fig-note" x="90" y="282" text-anchor="middle">69</text>
  <line class="fig-line" x1="150" y1="266" x2="150" y2="270"/>
  <text class="fig-note" x="150" y="282" text-anchor="middle">72</text>
  <line class="fig-line" x1="210" y1="266" x2="210" y2="270"/>
  <text class="fig-note" x="210" y="282" text-anchor="middle">75</text>
  <line class="fig-line" x1="270" y1="266" x2="270" y2="270"/>
  <text class="fig-note" x="270" y="282" text-anchor="middle">78</text>
  <text class="fig-note" x="150" y="298" text-anchor="middle">beats per minute</text>
</svg>
```

```html figure=squares
<svg viewBox="0 0 300 302" role="img" aria-label="Chi-square curves for 1, 3, 6 and 9 degrees of freedom on one axis from 0. All lean left with a tail to the right, and they move right as k grows. The top 5 percent starts at 3.84, 7.81, 12.59 and 16.92.">
  <style>.squares-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .squares-in { fill: var(--accent); fill-opacity: 0.6; } .squares-cut { stroke: var(--fg); stroke-width: 1.5; } .squares-mean { fill: var(--bg); stroke: var(--fg); stroke-width: 2; }</style>
  <path class="squares-in" d="M56.3 62 L56.3 59.7L57.3 59.8L58.3 60L59.3 60.1L60.3 60.2L61.3 60.3L62.3 60.4L63.3 60.5L64.3 60.5L65.3 60.6L66.3 60.7L67.3 60.8L68.3 60.8L69.3 60.9L70.3 61L71.3 61L72.3 61.1L73.3 61.1L74.3 61.2L75.3 61.2L76.3 61.2L77.3 61.3L78.3 61.3L79.3 61.4L80.3 61.4L81.3 61.4L82.3 61.5L83.3 61.5L84.3 61.5L85.3 61.5L86.4 61.6L87.4 61.6L88.4 61.6L89.4 61.6L90.4 61.6L91.4 61.7L92.4 61.7L93.4 61.7L94.4 61.7L95.4 61.7L96.4 61.7L97.4 61.7L98.4 61.8L99.4 61.8L100.4 61.8L101.4 61.8L102.4 61.8L103.4 61.8L104.4 61.8L105.4 61.8L106.4 61.8L107.4 61.8L108.4 61.9L109.4 61.9L110.4 61.9L111.4 61.9L112.4 61.9L113.4 61.9L114.4 61.9L115.4 61.9L116.4 61.9L117.5 61.9L118.5 61.9L119.5 61.9L120.5 61.9L121.5 61.9L122.5 61.9L123.5 61.9L124.5 61.9L125.5 61.9L126.5 61.9L127.5 61.9L128.5 61.9L129.5 62L130.5 62L131.5 62L132.5 62L133.5 62L134.5 62L135.5 62L136.5 62L137.5 62L138.5 62L139.5 62L140.5 62L141.5 62L142.5 62L143.5 62L144.5 62L145.5 62L146.5 62L147.5 62L148.6 62L149.6 62L150.6 62L151.6 62L152.6 62L153.6 62L154.6 62L155.6 62L156.6 62L157.6 62L158.6 62L159.6 62L160.6 62L161.6 62L162.6 62L163.6 62L164.6 62L165.6 62L166.6 62L167.6 62L168.6 62L169.6 62L170.6 62L171.6 62L172.6 62L173.6 62L174.6 62L175.6 62L176.6 62L177.6 62L178.6 62L179.7 62L180.7 62L181.7 62L182.7 62L183.7 62L184.7 62L185.7 62L186.7 62L187.7 62L188.7 62L189.7 62L190.7 62L191.7 62L192.7 62L193.7 62L194.7 62L195.7 62L196.7 62L197.7 62L198.7 62L199.7 62L200.7 62L201.7 62L202.7 62L203.7 62L204.7 62L205.7 62L206.7 62L207.7 62L208.7 62L209.7 62L210.7 62L211.8 62L212.8 62L213.8 62L214.8 62L215.8 62L216.8 62L217.8 62L218.8 62L219.8 62L220.8 62L221.8 62L222.8 62L223.8 62L224.8 62L225.8 62L226.8 62L227.8 62L228.8 62L229.8 62L230.8 62L231.8 62L232.8 62L233.8 62L234.8 62L235.8 62L236.8 62L237.8 62L238.8 62L239.8 62L240.8 62L241.8 62L242.9 62L243.9 62L244.9 62L245.9 62L246.9 62L247.9 62L248.9 62L249.9 62L250.9 62L251.9 62L252.9 62L253.9 62L254.9 62L255.9 62L256.9 62L257.9 62L258.9 62L259.9 62L260.9 62L261.9 62L262.9 62L263.9 62L264.9 62L265.9 62L266.9 62L267.9 62L268.9 62L269.9 62L270.9 62L271.9 62L272.9 62L274 62L275 62L276 62L277 62L278 62L279 62L280 62L281 62L282 62L283 62L284 62L285 62L286 62L287 62L288 62L289 62 L289 62 Z"/>
  <path class="squares-curve" d="M17.5 16L18.5 23.2L19.5 28.4L20.5 32.5L21.5 35.7L22.5 38.4L23.5 40.7L24.5 42.6L25.5 44.3L26.5 45.8L27.5 47.1L28.5 48.3L29.5 49.3L30.5 50.2L31.5 51.1L32.5 51.9L33.5 52.6L34.6 53.2L35.6 53.8L36.6 54.3L37.6 54.8L38.6 55.3L39.6 55.7L40.6 56.1L41.6 56.5L42.6 56.8L43.6 57.1L44.6 57.4L45.6 57.7L46.6 58L47.6 58.2L48.6 58.4L49.6 58.6L50.6 58.8L51.6 59L52.6 59.2L53.6 59.3L54.6 59.5L55.6 59.6L56.6 59.8L57.6 59.9L58.6 60L59.6 60.1L60.6 60.2L61.6 60.3L62.6 60.4L63.6 60.5L64.6 60.6L65.6 60.6L66.6 60.7L67.6 60.8L68.6 60.9L69.6 60.9L70.6 61L71.6 61L72.6 61.1L73.6 61.1L74.6 61.2L75.6 61.2L76.6 61.3L77.6 61.3L78.6 61.3L79.6 61.4L80.6 61.4L81.6 61.4L82.6 61.5L83.6 61.5L84.6 61.5L85.6 61.5L86.6 61.6L87.6 61.6L88.6 61.6L89.6 61.6L90.6 61.6L91.7 61.7L92.7 61.7L93.7 61.7L94.7 61.7L95.7 61.7L96.7 61.7L97.7 61.8L98.7 61.8L99.7 61.8L100.7 61.8L101.7 61.8L102.7 61.8L103.7 61.8L104.7 61.8L105.7 61.8L106.7 61.8L107.7 61.9L108.7 61.9L109.7 61.9L110.7 61.9L111.7 61.9L112.7 61.9L113.7 61.9L114.7 61.9L115.7 61.9L116.7 61.9L117.7 61.9L118.7 61.9L119.7 61.9L120.7 61.9L121.7 61.9L122.7 61.9L123.7 61.9L124.7 61.9L125.7 61.9L126.7 61.9L127.7 61.9L128.7 61.9L129.7 62L130.7 62L131.7 62L132.7 62L133.7 62L134.7 62L135.7 62L136.7 62L137.7 62L138.7 62L139.7 62L140.7 62L141.7 62L142.7 62L143.7 62L144.7 62L145.7 62L146.7 62L147.8 62L148.8 62L149.8 62L150.8 62L151.8 62L152.8 62L153.8 62L154.8 62L155.8 62L156.8 62L157.8 62L158.8 62L159.8 62L160.8 62L161.8 62L162.8 62L163.8 62L164.8 62L165.8 62L166.8 62L167.8 62L168.8 62L169.8 62L170.8 62L171.8 62L172.8 62L173.8 62L174.8 62L175.8 62L176.8 62L177.8 62L178.8 62L179.8 62L180.8 62L181.8 62L182.8 62L183.8 62L184.8 62L185.8 62L186.8 62L187.8 62L188.8 62L189.8 62L190.8 62L191.8 62L192.8 62L193.8 62L194.8 62L195.8 62L196.8 62L197.8 62L198.8 62L199.8 62L200.8 62L201.8 62L202.8 62L203.8 62L204.9 62L205.9 62L206.9 62L207.9 62L208.9 62L209.9 62L210.9 62L211.9 62L212.9 62L213.9 62L214.9 62L215.9 62L216.9 62L217.9 62L218.9 62L219.9 62L220.9 62L221.9 62L222.9 62L223.9 62L224.9 62L225.9 62L226.9 62L227.9 62L228.9 62L229.9 62L230.9 62L231.9 62L232.9 62L233.9 62L234.9 62L235.9 62L236.9 62L237.9 62L238.9 62L239.9 62L240.9 62L241.9 62L242.9 62L243.9 62L244.9 62L245.9 62L246.9 62L247.9 62L248.9 62L249.9 62L250.9 62L251.9 62L252.9 62L253.9 62L254.9 62L255.9 62L256.9 62L257.9 62L258.9 62L259.9 62L261 62L262 62L263 62L264 62L265 62L266 62L267 62L268 62L269 62L270 62L271 62L272 62L273 62L274 62L275 62L276 62L277 62L278 62L279 62L280 62L281 62L282 62L283 62L284 62L285 62L286 62L287 62L288 62L289 62"/>
  <line class="fig-line" x1="14" y1="62" x2="289" y2="62"/>
  <line class="squares-cut" x1="56.3" y1="48" x2="56.3" y2="66"/>
  <text class="fig-text" x="289" y="24" text-anchor="end">k = 1</text>
  <text class="fig-text" x="56.3" y="78" text-anchor="middle">3.84</text>
  <text class="fig-note" x="62.3" y="44">5%</text>
  <text class="fig-note" x="14" y="78" text-anchor="middle">0</text>
  <circle class="squares-mean" cx="25" cy="62" r="4"/>
  <path class="squares-in" d="M100 128 L100 123.7L101 123.9L102 124.1L103 124.2L104 124.4L105 124.5L106 124.6L107 124.8L108 124.9L109 125L110 125.1L111 125.3L112 125.4L113 125.5L114 125.6L115 125.7L116 125.8L117 125.8L118 125.9L119 126L120 126.1L121 126.2L122 126.2L123 126.3L124 126.4L125 126.4L126 126.5L127 126.6L128 126.6L129 126.7L130 126.7L131 126.8L132 126.8L133 126.9L134 126.9L135 127L136 127L137 127.1L138 127.1L139 127.1L140 127.2L141 127.2L142 127.2L143 127.3L144 127.3L145 127.3L146 127.3L147 127.4L148 127.4L149 127.4L150 127.4L151 127.5L152 127.5L153 127.5L154 127.5L155 127.6L156 127.6L157 127.6L158 127.6L159 127.6L160 127.6L161 127.7L162 127.7L163 127.7L164 127.7L165 127.7L166 127.7L167 127.7L168 127.7L169 127.8L170 127.8L171 127.8L172 127.8L173 127.8L174 127.8L175 127.8L176 127.8L177 127.8L178 127.8L179 127.8L180 127.8L181 127.9L182 127.9L183 127.9L184 127.9L185 127.9L186 127.9L187 127.9L188 127.9L189 127.9L190 127.9L191 127.9L192 127.9L193 127.9L194 127.9L195 127.9L196 127.9L197 127.9L198 127.9L199 127.9L200 127.9L201 127.9L202 127.9L203 127.9L204 127.9L205 127.9L206 127.9L207 128L208 128L209 128L210 128L211 128L212 128L213 128L214 128L215 128L216 128L217 128L218 128L219 128L220 128L221 128L222 128L223 128L224 128L225 128L226 128L227 128L228 128L229 128L230 128L231 128L232 128L233 128L234 128L235 128L236 128L237 128L238 128L239 128L240 128L241 128L242 128L243 128L244 128L245 128L246 128L247 128L248 128L249 128L250 128L251 128L252 128L253 128L254 128L255 128L256 128L257 128L258 128L259 128L260 128L261 128L262 128L263 128L264 128L265 128L266 128L267 128L268 128L269 128L270 128L271 128L272 128L273 128L274 128L275 128L276 128L277 128L278 128L279 128L280 128L281 128L282 128L283 128L284 128L285 128L286 128L287 128L288 128L289 128 L289 128 Z"/>
  <path class="squares-curve" d="M14 128L15 106.1L16 98.5L17 93.4L18 89.9L19 87.3L20 85.4L21 84L22 83L23 82.4L24 82.1L25 82L26 82.1L27 82.3L28 82.7L29 83.2L30 83.8L31 84.5L32 85.2L33 86L34 86.8L35 87.7L36 88.5L37 89.4L38 90.4L39 91.3L40 92.2L41 93.2L42 94.1L43 95L44 96L45 96.9L46 97.8L47 98.7L48 99.6L49 100.4L50 101.3L51 102.1L52 102.9L53 103.7L54 104.5L55 105.3L56 106L57 106.8L58 107.5L59 108.2L60 108.8L61 109.5L62 110.1L63 110.7L64 111.3L65 111.9L66 112.5L67 113L68 113.6L69 114.1L70 114.6L71 115.1L72 115.5L73 116L74 116.4L75 116.8L76 117.2L77 117.6L78 118L79 118.4L80 118.8L81 119.1L82 119.4L83 119.7L84 120.1L85 120.4L86 120.6L87 120.9L88 121.2L89 121.5L90 121.7L91 121.9L92 122.2L93 122.4L94 122.6L95 122.8L96 123L97 123.2L98 123.4L99 123.6L100 123.7L101 123.9L102 124.1L103 124.2L104 124.4L105 124.5L106 124.7L107 124.8L108 124.9L109 125L110 125.1L111 125.3L112 125.4L113 125.5L114 125.6L115 125.7L116 125.8L117 125.9L118 125.9L119 126L120 126.1L121 126.2L122 126.2L123 126.3L124 126.4L125 126.4L126 126.5L127 126.6L128 126.6L129 126.7L130 126.7L131 126.8L132 126.8L133 126.9L134 126.9L135 127L136 127L137 127.1L138 127.1L139 127.1L140 127.2L141 127.2L142 127.2L143 127.3L144 127.3L145 127.3L146 127.3L147 127.4L148 127.4L149 127.4L150 127.4L151 127.5L152 127.5L153 127.5L154 127.5L155 127.6L156 127.6L157 127.6L158 127.6L159 127.6L160 127.6L161 127.7L162 127.7L163 127.7L164 127.7L165 127.7L166 127.7L167 127.7L168 127.7L169 127.8L170 127.8L171 127.8L172 127.8L173 127.8L174 127.8L175 127.8L176 127.8L177 127.8L178 127.8L179 127.8L180 127.8L181 127.9L182 127.9L183 127.9L184 127.9L185 127.9L186 127.9L187 127.9L188 127.9L189 127.9L190 127.9L191 127.9L192 127.9L193 127.9L194 127.9L195 127.9L196 127.9L197 127.9L198 127.9L199 127.9L200 127.9L201 127.9L202 127.9L203 127.9L204 127.9L205 127.9L206 127.9L207 128L208 128L209 128L210 128L211 128L212 128L213 128L214 128L215 128L216 128L217 128L218 128L219 128L220 128L221 128L222 128L223 128L224 128L225 128L226 128L227 128L228 128L229 128L230 128L231 128L232 128L233 128L234 128L235 128L236 128L237 128L238 128L239 128L240 128L241 128L242 128L243 128L244 128L245 128L246 128L247 128L248 128L249 128L250 128L251 128L252 128L253 128L254 128L255 128L256 128L257 128L258 128L259 128L260 128L261 128L262 128L263 128L264 128L265 128L266 128L267 128L268 128L269 128L270 128L271 128L272 128L273 128L274 128L275 128L276 128L277 128L278 128L279 128L280 128L281 128L282 128L283 128L284 128L285 128L286 128L287 128L288 128L289 128"/>
  <line class="fig-line" x1="14" y1="128" x2="289" y2="128"/>
  <line class="squares-cut" x1="100" y1="114" x2="100" y2="132"/>
  <text class="fig-text" x="289" y="90" text-anchor="end">k = 3</text>
  <text class="fig-text" x="100" y="144" text-anchor="middle">7.81</text>
  <text class="fig-note" x="106" y="110">5%</text>
  <text class="fig-note" x="14" y="144" text-anchor="middle">0</text>
  <circle class="squares-mean" cx="47" cy="128" r="4"/>
  <path class="squares-in" d="M152.5 194 L152.5 187.8L153.5 188L154.5 188.2L155.5 188.3L156.5 188.5L157.5 188.7L158.5 188.9L159.5 189L160.5 189.2L161.5 189.3L162.5 189.5L163.5 189.6L164.6 189.8L165.6 189.9L166.6 190L167.6 190.1L168.6 190.3L169.6 190.4L170.6 190.5L171.6 190.6L172.6 190.7L173.6 190.8L174.6 190.9L175.6 191L176.6 191.1L177.6 191.2L178.6 191.3L179.6 191.4L180.6 191.5L181.6 191.6L182.6 191.7L183.6 191.7L184.6 191.8L185.6 191.9L186.6 192L187.6 192L188.6 192.1L189.6 192.2L190.6 192.2L191.6 192.3L192.7 192.3L193.7 192.4L194.7 192.4L195.7 192.5L196.7 192.5L197.7 192.6L198.7 192.6L199.7 192.7L200.7 192.7L201.7 192.8L202.7 192.8L203.7 192.9L204.7 192.9L205.7 192.9L206.7 193L207.7 193L208.7 193L209.7 193.1L210.7 193.1L211.7 193.1L212.7 193.2L213.7 193.2L214.7 193.2L215.7 193.3L216.7 193.3L217.7 193.3L218.7 193.3L219.8 193.4L220.8 193.4L221.8 193.4L222.8 193.4L223.8 193.4L224.8 193.5L225.8 193.5L226.8 193.5L227.8 193.5L228.8 193.5L229.8 193.6L230.8 193.6L231.8 193.6L232.8 193.6L233.8 193.6L234.8 193.6L235.8 193.6L236.8 193.7L237.8 193.7L238.8 193.7L239.8 193.7L240.8 193.7L241.8 193.7L242.8 193.7L243.8 193.7L244.8 193.7L245.8 193.7L246.8 193.8L247.9 193.8L248.9 193.8L249.9 193.8L250.9 193.8L251.9 193.8L252.9 193.8L253.9 193.8L254.9 193.8L255.9 193.8L256.9 193.8L257.9 193.8L258.9 193.8L259.9 193.9L260.9 193.9L261.9 193.9L262.9 193.9L263.9 193.9L264.9 193.9L265.9 193.9L266.9 193.9L267.9 193.9L268.9 193.9L269.9 193.9L270.9 193.9L271.9 193.9L272.9 193.9L273.9 193.9L274.9 193.9L276 193.9L277 193.9L278 193.9L279 193.9L280 193.9L281 193.9L282 193.9L283 193.9L284 193.9L285 193.9L286 193.9L287 193.9L288 193.9L289 194 L289 194 Z"/>
  <path class="squares-curve" d="M14 194L15 193.8L16 193.4L17 192.6L18 191.7L19 190.5L20 189.2L21 187.7L22 186.2L23 184.6L24 182.9L25 181.1L26 179.3L27 177.6L28 175.8L29 174L30 172.3L31 170.6L32 168.9L33 167.3L34 165.7L35 164.2L36 162.7L37 161.4L38 160L39 158.8L40 157.6L41 156.5L42 155.5L43 154.5L44 153.6L45 152.8L46 152L47 151.3L48 150.7L49 150.2L50 149.7L51 149.3L52 148.9L53 148.6L54 148.4L55 148.2L56 148.1L57 148L58 148L59 148L60 148.1L61 148.2L62 148.4L63 148.5L64 148.8L65 149L66 149.3L67 149.7L68 150L69 150.4L70 150.8L71 151.2L72 151.7L73 152.2L74 152.7L75 153.2L76 153.7L77 154.2L78 154.8L79 155.4L80 155.9L81 156.5L82 157.1L83 157.7L84 158.3L85 158.9L86 159.5L87 160.1L88 160.7L89 161.3L90 162L91 162.6L92 163.2L93 163.8L94 164.4L95 165L96 165.6L97 166.2L98 166.8L99 167.4L100 168L101 168.5L102 169.1L103 169.7L104 170.2L105 170.8L106 171.3L107 171.8L108 172.4L109 172.9L110 173.4L111 173.9L112 174.4L113 174.9L114 175.4L115 175.8L116 176.3L117 176.7L118 177.2L119 177.6L120 178.1L121 178.5L122 178.9L123 179.3L124 179.7L125 180.1L126 180.5L127 180.8L128 181.2L129 181.5L130 181.9L131 182.2L132 182.5L133 182.9L134 183.2L135 183.5L136 183.8L137 184.1L138 184.4L139 184.7L140 184.9L141 185.2L142 185.4L143 185.7L144 185.9L145 186.2L146 186.4L147 186.6L148 186.9L149 187.1L150 187.3L151 187.5L152 187.7L153 187.9L154 188.1L155 188.3L156 188.4L157 188.6L158 188.8L159 188.9L160 189.1L161 189.2L162 189.4L163 189.5L164 189.7L165 189.8L166 189.9L167 190.1L168 190.2L169 190.3L170 190.4L171 190.6L172 190.7L173 190.8L174 190.9L175 191L176 191.1L177 191.2L178 191.3L179 191.4L180 191.4L181 191.5L182 191.6L183 191.7L184 191.8L185 191.8L186 191.9L187 192L188 192L189 192.1L190 192.2L191 192.2L192 192.3L193 192.4L194 192.4L195 192.5L196 192.5L197 192.6L198 192.6L199 192.7L200 192.7L201 192.8L202 192.8L203 192.8L204 192.9L205 192.9L206 193L207 193L208 193L209 193.1L210 193.1L211 193.1L212 193.2L213 193.2L214 193.2L215 193.2L216 193.3L217 193.3L218 193.3L219 193.3L220 193.4L221 193.4L222 193.4L223 193.4L224 193.4L225 193.5L226 193.5L227 193.5L228 193.5L229 193.5L230 193.6L231 193.6L232 193.6L233 193.6L234 193.6L235 193.6L236 193.6L237 193.7L238 193.7L239 193.7L240 193.7L241 193.7L242 193.7L243 193.7L244 193.7L245 193.7L246 193.8L247 193.8L248 193.8L249 193.8L250 193.8L251 193.8L252 193.8L253 193.8L254 193.8L255 193.8L256 193.8L257 193.8L258 193.8L259 193.8L260 193.9L261 193.9L262 193.9L263 193.9L264 193.9L265 193.9L266 193.9L267 193.9L268 193.9L269 193.9L270 193.9L271 193.9L272 193.9L273 193.9L274 193.9L275 193.9L276 193.9L277 193.9L278 193.9L279 193.9L280 193.9L281 193.9L282 193.9L283 193.9L284 193.9L285 193.9L286 193.9L287 193.9L288 193.9L289 194"/>
  <line class="fig-line" x1="14" y1="194" x2="289" y2="194"/>
  <line class="squares-cut" x1="152.5" y1="180" x2="152.5" y2="198"/>
  <text class="fig-text" x="289" y="156" text-anchor="end">k = 6</text>
  <text class="fig-text" x="152.5" y="210" text-anchor="middle">12.59</text>
  <text class="fig-note" x="158.5" y="176">5%</text>
  <text class="fig-note" x="14" y="210" text-anchor="middle">0</text>
  <circle class="squares-mean" cx="80" cy="194" r="4"/>
  <path class="squares-in" d="M200.1 260 L200.1 252.9L201.1 253.1L202.1 253.3L203.1 253.5L204.1 253.6L205.2 253.8L206.2 254L207.2 254.1L208.2 254.3L209.2 254.5L210.2 254.6L211.2 254.8L212.2 254.9L213.2 255L214.3 255.2L215.3 255.3L216.3 255.5L217.3 255.6L218.3 255.7L219.3 255.8L220.3 255.9L221.3 256.1L222.3 256.2L223.3 256.3L224.4 256.4L225.4 256.5L226.4 256.6L227.4 256.7L228.4 256.8L229.4 256.9L230.4 257L231.4 257.1L232.4 257.1L233.4 257.2L234.5 257.3L235.5 257.4L236.5 257.5L237.5 257.5L238.5 257.6L239.5 257.7L240.5 257.8L241.5 257.8L242.5 257.9L243.5 258L244.6 258L245.6 258.1L246.6 258.1L247.6 258.2L248.6 258.2L249.6 258.3L250.6 258.3L251.6 258.4L252.6 258.4L253.6 258.5L254.7 258.5L255.7 258.6L256.7 258.6L257.7 258.7L258.7 258.7L259.7 258.8L260.7 258.8L261.7 258.8L262.7 258.9L263.7 258.9L264.8 258.9L265.8 259L266.8 259L267.8 259L268.8 259.1L269.8 259.1L270.8 259.1L271.8 259.1L272.8 259.2L273.8 259.2L274.9 259.2L275.9 259.3L276.9 259.3L277.9 259.3L278.9 259.3L279.9 259.3L280.9 259.4L281.9 259.4L282.9 259.4L283.9 259.4L285 259.4L286 259.5L287 259.5L288 259.5L289 259.5 L289 260 Z"/>
  <path class="squares-curve" d="M14 260L15 260L16 260L17 260L18 260L19 259.9L20 259.8L21 259.7L22 259.6L23 259.4L24 259.2L25 259L26 258.7L27 258.3L28 257.9L29 257.5L30 257L31 256.4L32 255.8L33 255.2L34 254.5L35 253.8L36 253L37 252.2L38 251.3L39 250.5L40 249.5L41 248.6L42 247.6L43 246.6L44 245.6L45 244.6L46 243.5L47 242.5L48 241.4L49 240.3L50 239.3L51 238.2L52 237.1L53 236.1L54 235L55 234L56 232.9L57 231.9L58 230.9L59 229.9L60 229L61 228L62 227.1L63 226.2L64 225.4L65 224.5L66 223.7L67 223L68 222.2L69 221.5L70 220.8L71 220.2L72 219.5L73 218.9L74 218.4L75 217.9L76 217.4L77 216.9L78 216.5L79 216.1L80 215.8L81 215.5L82 215.2L83 214.9L84 214.7L85 214.5L86 214.4L87 214.2L88 214.1L89 214.1L90 214L91 214L92 214L93 214.1L94 214.1L95 214.2L96 214.3L97 214.5L98 214.6L99 214.8L100 215L101 215.2L102 215.5L103 215.7L104 216L105 216.3L106 216.6L107 217L108 217.3L109 217.7L110 218L111 218.4L112 218.8L113 219.2L114 219.6L115 220.1L116 220.5L117 220.9L118 221.4L119 221.9L120 222.3L121 222.8L122 223.3L123 223.7L124 224.2L125 224.7L126 225.2L127 225.7L128 226.2L129 226.7L130 227.2L131 227.7L132 228.2L133 228.7L134 229.2L135 229.7L136 230.2L137 230.7L138 231.2L139 231.7L140 232.2L141 232.7L142 233.2L143 233.7L144 234.1L145 234.6L146 235.1L147 235.6L148 236L149 236.5L150 236.9L151 237.4L152 237.8L153 238.3L154 238.7L155 239.2L156 239.6L157 240L158 240.4L159 240.8L160 241.2L161 241.6L162 242L163 242.4L164 242.8L165 243.2L166 243.6L167 243.9L168 244.3L169 244.6L170 245L171 245.3L172 245.7L173 246L174 246.3L175 246.6L176 247L177 247.3L178 247.6L179 247.9L180 248.2L181 248.4L182 248.7L183 249L184 249.3L185 249.5L186 249.8L187 250L188 250.3L189 250.5L190 250.8L191 251L192 251.2L193 251.5L194 251.7L195 251.9L196 252.1L197 252.3L198 252.5L199 252.7L200 252.9L201 253.1L202 253.3L203 253.4L204 253.6L205 253.8L206 254L207 254.1L208 254.3L209 254.4L210 254.6L211 254.7L212 254.9L213 255L214 255.2L215 255.3L216 255.4L217 255.5L218 255.7L219 255.8L220 255.9L221 256L222 256.1L223 256.2L224 256.3L225 256.5L226 256.6L227 256.7L228 256.7L229 256.8L230 256.9L231 257L232 257.1L233 257.2L234 257.3L235 257.4L236 257.4L237 257.5L238 257.6L239 257.7L240 257.7L241 257.8L242 257.9L243 257.9L244 258L245 258L246 258.1L247 258.2L248 258.2L249 258.3L250 258.3L251 258.4L252 258.4L253 258.5L254 258.5L255 258.6L256 258.6L257 258.6L258 258.7L259 258.7L260 258.8L261 258.8L262 258.8L263 258.9L264 258.9L265 258.9L266 259L267 259L268 259L269 259.1L270 259.1L271 259.1L272 259.2L273 259.2L274 259.2L275 259.2L276 259.3L277 259.3L278 259.3L279 259.3L280 259.3L281 259.4L282 259.4L283 259.4L284 259.4L285 259.4L286 259.5L287 259.5L288 259.5L289 259.5"/>
  <line class="fig-line" x1="14" y1="260" x2="289" y2="260"/>
  <line class="squares-cut" x1="200.1" y1="246" x2="200.1" y2="264"/>
  <text class="fig-text" x="289" y="222" text-anchor="end">k = 9</text>
  <text class="fig-text" x="200.1" y="276" text-anchor="middle">16.92</text>
  <text class="fig-note" x="206.1" y="242">5%</text>
  <text class="fig-note" x="14" y="276" text-anchor="middle">0</text>
  <circle class="squares-mean" cx="113" cy="260" r="4"/>
  <text class="fig-note" x="150" y="294" text-anchor="middle">ring: the mean, k</text>
</svg>
```

```html figure=ratio
<svg viewBox="0 0 300 200" role="img" aria-label="The F curve for 10 and 15 degrees of freedom, from 0 with a long right tail and most of its area near 1. The top 5 percent starts at 2.54. The ratio 2.78 lies just beyond it.">
  <style>.ratio-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .ratio-in { fill: var(--accent); fill-opacity: 0.6; } .ratio-cut { stroke: var(--fg); stroke-width: 1.5; } .ratio-dot { fill: var(--bg); stroke: var(--fg); stroke-width: 2; }</style>
  <path class="ratio-in" d="M168.6 130 L168.6 121.4L169.6 121.6L170.6 121.8L171.6 122L172.6 122.2L173.6 122.4L174.6 122.6L175.6 122.8L176.6 122.9L177.7 123.1L178.7 123.3L179.7 123.4L180.7 123.6L181.7 123.8L182.7 123.9L183.7 124.1L184.7 124.2L185.7 124.3L186.7 124.5L187.7 124.6L188.7 124.7L189.7 124.9L190.7 125L191.7 125.1L192.7 125.2L193.7 125.4L194.7 125.5L195.7 125.6L196.7 125.7L197.7 125.8L198.7 125.9L199.7 126L200.7 126.1L201.7 126.2L202.7 126.3L203.7 126.3L204.7 126.4L205.7 126.5L206.7 126.6L207.7 126.7L208.8 126.8L209.8 126.8L210.8 126.9L211.8 127L212.8 127L213.8 127.1L214.8 127.2L215.8 127.2L216.8 127.3L217.8 127.4L218.8 127.4L219.8 127.5L220.8 127.5L221.8 127.6L222.8 127.7L223.8 127.7L224.8 127.8L225.8 127.8L226.8 127.9L227.8 127.9L228.8 128L229.8 128L230.8 128L231.8 128.1L232.8 128.1L233.8 128.2L234.8 128.2L235.8 128.2L236.8 128.3L237.8 128.3L238.8 128.4L239.9 128.4L240.9 128.4L241.9 128.5L242.9 128.5L243.9 128.5L244.9 128.6L245.9 128.6L246.9 128.6L247.9 128.7L248.9 128.7L249.9 128.7L250.9 128.7L251.9 128.8L252.9 128.8L253.9 128.8L254.9 128.8L255.9 128.9L256.9 128.9L257.9 128.9L258.9 128.9L259.9 129L260.9 129L261.9 129L262.9 129L263.9 129L264.9 129.1L265.9 129.1L266.9 129.1L267.9 129.1L268.9 129.1L269.9 129.2L271 129.2L272 129.2L273 129.2L274 129.2L275 129.2L276 129.3L277 129.3L278 129.3L279 129.3L280 129.3L281 129.3L282 129.3L283 129.4L284 129.4L285 129.4L286 129.4 L286 130 Z"/>
  <path class="ratio-curve" d="M16 130L17 130L18 130L19 129.8L20 129.4L21 128.8L22 127.8L23 126.4L24 124.6L25 122.3L26 119.7L27 116.6L28 113.3L29 109.6L30 105.7L31 101.6L32 97.3L33 93L34 88.6L35 84.2L36 79.8L37 75.5L38 71.3L39 67.3L40 63.4L41 59.7L42 56.2L43 52.9L44 49.8L45 46.9L46 44.3L47 41.9L48 39.8L49 37.9L50 36.2L51 34.7L52 33.5L53 32.4L54 31.6L55 30.9L56 30.4L57 30.1L58 30L59 30L60 30.2L61 30.5L62 30.9L63 31.5L64 32.1L65 32.9L66 33.7L67 34.7L68 35.7L69 36.8L70 37.9L71 39.1L72 40.4L73 41.7L74 43L75 44.3L76 45.7L77 47.2L78 48.6L79 50L80 51.5L81 53L82 54.4L83 55.9L84 57.4L85 58.9L86 60.3L87 61.8L88 63.2L89 64.7L90 66.1L91 67.5L92 68.9L93 70.3L94 71.6L95 73L96 74.3L97 75.6L98 76.9L99 78.1L100 79.4L101 80.6L102 81.8L103 82.9L104 84.1L105 85.2L106 86.3L107 87.4L108 88.5L109 89.5L110 90.5L111 91.5L112 92.5L113 93.4L114 94.3L115 95.3L116 96.1L117 97L118 97.8L119 98.7L120 99.5L121 100.3L122 101L123 101.8L124 102.5L125 103.2L126 103.9L127 104.6L128 105.2L129 105.9L130 106.5L131 107.1L132 107.7L133 108.3L134 108.8L135 109.4L136 109.9L137 110.4L138 110.9L139 111.4L140 111.9L141 112.4L142 112.8L143 113.3L144 113.7L145 114.1L146 114.5L147 114.9L148 115.3L149 115.7L150 116.1L151 116.4L152 116.8L153 117.1L154 117.4L155 117.7L156 118.1L157 118.4L158 118.7L159 118.9L160 119.2L161 119.5L162 119.8L163 120L164 120.3L165 120.5L166 120.8L167 121L168 121.2L169 121.4L170 121.6L171 121.9L172 122.1L173 122.3L174 122.4L175 122.6L176 122.8L177 123L178 123.2L179 123.3L180 123.5L181 123.7L182 123.8L183 124L184 124.1L185 124.3L186 124.4L187 124.5L188 124.7L189 124.8L190 124.9L191 125L192 125.2L193 125.3L194 125.4L195 125.5L196 125.6L197 125.7L198 125.8L199 125.9L200 126L201 126.1L202 126.2L203 126.3L204 126.4L205 126.5L206 126.5L207 126.6L208 126.7L209 126.8L210 126.8L211 126.9L212 127L213 127.1L214 127.1L215 127.2L216 127.3L217 127.3L218 127.4L219 127.4L220 127.5L221 127.6L222 127.6L223 127.7L224 127.7L225 127.8L226 127.8L227 127.9L228 127.9L229 128L230 128L231 128L232 128.1L233 128.1L234 128.2L235 128.2L236 128.3L237 128.3L238 128.3L239 128.4L240 128.4L241 128.4L242 128.5L243 128.5L244 128.5L245 128.6L246 128.6L247 128.6L248 128.7L249 128.7L250 128.7L251 128.7L252 128.8L253 128.8L254 128.8L255 128.8L256 128.9L257 128.9L258 128.9L259 128.9L260 129L261 129L262 129L263 129L264 129L265 129.1L266 129.1L267 129.1L268 129.1L269 129.1L270 129.2L271 129.2L272 129.2L273 129.2L274 129.2L275 129.2L276 129.3L277 129.3L278 129.3L279 129.3L280 129.3L281 129.3L282 129.3L283 129.4L284 129.4L285 129.4L286 129.4"/>
  <line class="fig-line" x1="12" y1="130" x2="288" y2="130"/>
  <line class="ratio-cut" x1="168.6" y1="100" x2="168.6" y2="134"/>
  <line class="fig-line" x1="16" y1="130" x2="16" y2="134"/>
  <text class="fig-note" x="16" y="146" text-anchor="middle">0</text>
  <line class="fig-line" x1="76" y1="130" x2="76" y2="134"/>
  <text class="fig-note" x="76" y="146" text-anchor="middle">1</text>
  <line class="fig-line" x1="136" y1="130" x2="136" y2="134"/>
  <text class="fig-note" x="136" y="146" text-anchor="middle">2</text>
  <line class="fig-line" x1="196" y1="130" x2="196" y2="134"/>
  <text class="fig-note" x="196" y="146" text-anchor="middle">3</text>
  <line class="fig-line" x1="256" y1="130" x2="256" y2="134"/>
  <text class="fig-note" x="256" y="146" text-anchor="middle">4</text>
  <text class="fig-text" x="166.6" y="94" text-anchor="middle">2.54</text>
  <text class="fig-note" x="226" y="110" text-anchor="middle">5% beyond</text>
  <line class="fig-line" x1="76" y1="150" x2="76" y2="160"/>
  <text class="fig-note" x="8" y="172">equal variances: near 1</text>
  <circle class="ratio-dot" cx="182.7" cy="130" r="4"/>
  <line class="fig-line" x1="182.7" y1="135" x2="182.7" y2="178"/>
  <text class="fig-text" x="182.7" y="192" text-anchor="middle">ours: 2.78</text>
  <text class="fig-text" x="288" y="14" text-anchor="end">10 and 15 df</text>
</svg>
```
