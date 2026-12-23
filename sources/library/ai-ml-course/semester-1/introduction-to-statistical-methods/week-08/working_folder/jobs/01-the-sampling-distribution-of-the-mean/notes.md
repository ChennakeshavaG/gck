# Facts for "The sampling distribution of the mean"

Fragments on purpose: facts only, no wording to reuse. Numbers to 2 decimals unless marked otherwise.

## Links (full addresses, use each once or more)
- population, sample, parameter, statistic, estimator, sampling variation, the ten samples of wages: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/06-populations-samples-and-statistics/
- the normal distribution, bell curve: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/
- rules for $E$ and $V$ of sums and multiples; average of two dice has half the variance: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/
- random variable: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/
- probability distribution, expected value: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/
- with and without replacement: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/
- variance and SD of a data set, dividing by the count: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/
- dividing by $n - 1$ for a sample: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-dividing-by-n-minus-1-and-two-coefficients/

## What problem this solves
- reminder, wages (link): 100 employees, population mean 2162. ten random samples of 8 to 12 people. ten different means, from 1338.00 to 3035.33
- so the sample mean is a random variable (link): value depends on which sample chance picks. name for this: sampling variation (link)
- in practice: one sample, one mean. how far from the population mean could it be? needs the pattern of all the means that could have come up
- 100 employees: far too many samples to list. so a population small enough to take **every** sample
- $\bar X$: the sample mean as a random variable, before the sample is drawn. $\bar x$: its value for one sample

## Three numbers, every sample of two. Figure `pairs`
- population: 2, 4, 6. the whole population, not a sample. $N = 3$. mean $\mu = 4$
- sample size $n = 2$, with replacement (link): first number put back before the second draw. so 2 and 2 can happen, and the draws are independent
- order counts: (2, 4) and (4, 2) are two samples. $3 \times 3 = 9$ pairs, equally likely, $\frac19$ each
- question for the reader, before `pairs`: the three population values are equally common. will the nine means be spread as evenly?
- means: 2, 3, 3, 4, 4, 4, 5, 5, 6
- `pairs`: table, first number down the side, second along the top, mean in the cell. below, on one axis, population dots and the nine means. ring = mean of the row of dots, 4 in both
- mean 2 needs both draws low, one pair only. mean 4 comes from three pairs: (2, 6), (4, 4), (6, 2). a high draw and a low draw cancel
- as a probability distribution (link):

| $\bar x$ | pairs | chance |
| --- | --- | --- |
| 2 | 1 | $\frac19$ |
| 3 | 2 | $\frac29$ |
| 4 | 3 | $\frac39$ |
| 5 | 2 | $\frac29$ |
| 6 | 1 | $\frac19$ |

- mean of the nine means: $\frac{36}{9} = 4$, same as $\mu$
- population variance: $\frac{(2-4)^2 + (4-4)^2 + (6-4)^2}{3} = \frac83 \approx 2.67$
- variance of the means: squared distances from 4: 4, 1, 1, 0, 0, 0, 1, 1, 4, total 12. $\frac{12}{9} = \frac43 \approx 1.33$
- exactly half of $\frac83$. half because $n = 2$ (reason further down)
- divide by the count (3, 9), not by one less: whole population, and all possible samples, nothing left out

## Eight numbers, every sample of two. Figures `means`, `piles`
- population: 54, 55, 59, 63, 64, 68, 69, 70. $N = 8$. sum 502, $\mu = 62.75$. $\sigma^2 \approx 33.94$, $\sigma \approx 5.83$ (divide by 8)
- $n = 2$, with replacement. 8 choices, then 8 again: 64 ordered pairs
- `means`: all 64 means. row = first number, column = second. (54, 54) gives 54, (54, 55) gives 54.5, (54, 59) gives 56.5, (68, 54) gives 61. same value on both sides of the diagonal, since (55, 54) and (54, 55) have the same mean
- to see the shape: group into intervals 2.5 wide, starting at 53.75

| interval | population | means |
| --- | --- | --- |
| 53.75 to 56.25 | 2 | 4 |
| 56.25 to 58.75 | 0 | 6 |
| 58.75 to 61.25 | 1 | 11 |
| 61.25 to 63.75 | 1 | 17 |
| 63.75 to 66.25 | 1 | 11 |
| 66.25 to 68.75 | 1 | 9 |
| 68.75 to 71.25 | 2 | 6 |

- in `means`: darker = the interval holds more means. outlined = the 17 means from 61.25 to 63.75, along the diagonal from bottom left to top right, low with high
- choosing intervals: no fixed rule. equal widths that together cover the smallest, 54, to the largest, 70. edges at .25 and .75, where no mean can fall (all are whole or end in .5), so no value sits on an edge. other widths: same general picture. 4 wide from 52.75: 6, 11, 26, 15, 6. very narrow bars look ragged
- question for the reader, before `piles`: population has 2 at each end and a gap. what shape for the 64 means?
- `piles`: same intervals and same axis, bar height = share of the group. population: flat, with a gap, no clear shape. means: one peak in the middle, falling on both sides. a little like the bell of the normal distribution (link), already at $n = 2$. ring = mean, line = one SD each side
- not exactly normal: only 25 different values, and the counts are not symmetric (11 and 11, but 6 and 9, 4 and 6). whether it gets closer to normal as $n$ grows: the next post, the central limit theorem (name only, no link)
- mean of the 64 means: 62.75. same as $\mu$, exactly
- SD of the 64 means: 4.12 $= \frac{5.83}{\sqrt2}$. variance 16.97, half of 33.94
- within 4 of 62.75: 43 of 64 means, about 67%. in the population 3 of 8 numbers (59, 63, 64), about 38%
- the same by computer:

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

- `pstdev`: SD dividing by the count. `product(..., repeat=n)`: every ordered sample with replacement
- change `n` to 3: $8^3 = 512$ samples, mean still 62.75, SD $3.36 = \frac{5.83}{\sqrt3}$

## The names
- **sampling distribution** of a statistic: the probability distribution of that statistic over all possible samples of one fixed size, drawn in one fixed way from one population
- any statistic has one: sample variance, sample proportion. here the mean
- depends on three things: the population, the sample size $n$, how the sample is drawn
- three distributions easy to mix up:

| which | made of |
| --- | --- |
| population | every single value |
| one sample | the $n$ values drawn |
| sampling distribution | one mean from each possible sample |

- **standard error** (SE): the SD of a sampling distribution. here, SD of the sample means
- $\mu_{\bar x}$: mean of all the sample means. $\sigma_{\bar x}$: SD of all the sample means, the standard error of the mean
- the two rules:

$$
\mu_{\bar x} = \mu, \quad \sigma_{\bar x} = \frac{\sigma}{\sqrt n}
$$

- first rule: any random sample where each member of the population is equally likely at each draw. with or without replacement
- second rule: needs independent draws, and a finite $\sigma$. with replacement, or from a population much larger than the sample (a common rule of thumb: sample under 5% of it)
- without replacement from a small population: SE is smaller than $\frac{\sigma}{\sqrt n}$, correction in a later post (no link). check, 2, 4, 6 without replacement: means 3, 3, 4, 4, 5, 5. mean still 4, variance $\frac23$, not $\frac43$
- both rules: any shape of population, any $n$, even 2. neither says the means are normal
- $\mu_{\bar x} = \mu$ is about the mean of **all** the sample means. any one sample mean can miss: (54, 54) gives 54, against 62.75
- in both examples: 4 and 4, 62.75 and 62.75. the two means are equal; only the spreads differ

## Why the rules hold
- $X_1, \dots, X_n$: the draws. each has the population's distribution, so mean $\mu$ and variance $\sigma^2$
- $\bar X = \frac1n(X_1 + \dots + X_n)$
- mean: $E$ of a sum is the sum of the $E$s, always; constant comes out (link)

$$
E(\bar X) = \frac1n \times n\mu = \mu
$$

- variance: independent draws, so variances add; constant comes out squared (link)

$$
\begin{aligned}
V(\bar X) &= \frac{1}{n^2} \times n\sigma^2 \\
&= \frac{\sigma^2}{n}
\end{aligned}
$$

- square root: $\frac{\sigma}{\sqrt n}$
- $n = 2$: variance halved, as in both examples
- in words: high draws and low draws partly cancel in an average. all $n$ draws high together is rare
- slip: dividing $\sigma$ by $n$. it is the variance that is divided by $n$

## How the standard error falls. Figure `root`
- question for the reader, before `root`: to halve the standard error, how much larger a sample? twice?
- four times: $\frac{\sigma}{\sqrt{4n}} = \frac12 \times \frac{\sigma}{\sqrt n}$
- `root`: $\sigma = 5.83$, SE against $n$, draws with replacement

| $n$ | SE |
| --- | --- |
| 1 | 5.83 |
| 4 | 2.91 |
| 16 | 1.46 |
| 36 | 0.97 |
| 64 | 0.73 |

- $n = 1$: the mean of one value is the value itself. SE = $\sigma$, sampling distribution = population
- 1 to 4, 4 to 16, 16 to 64: halved each time. steep at first, then nearly flat: each extra member helps less
- to divide SE by 10: 100 times the sample

## SD or standard error
- SD $\sigma$: how far single values lie from the mean. one person
- standard error $\frac{\sigma}{\sqrt n}$: how far means of $n$ values lie from the mean. one average
- made-up example: heights of adults, $\mu = 170$ cm, $\sigma = 7$ cm. a typical single adult: about 7 cm away from 170. mean of 49 random adults: $\frac{7}{\sqrt{49}} = 1$ cm away, typically
- larger $n$: SE shrinks. $\sigma$ stays: people do not become more alike when more are measured
- the SD of the values inside one sample, $s$ (link, $n - 1$), estimates $\sigma$. not the SE
- $\sigma$ usually unknown in practice: $\frac{s}{\sqrt n}$ used as an estimate of the SE
- question about one value: use $\sigma$. question about an average of $n$ values: use $\frac{\sigma}{\sqrt n}$
- the size of each sample is $n$. taking more samples does not shrink the SE, it only shows the same distribution more clearly
- machine learning: average loss on a mini-batch or a test set of $n$ rows is a sample mean. with rows drawn independently, 4 times the rows halves its SE

## Figures, in order
- `pairs`: nine pairs from 2, 4, 6, and their means as dots
- `means`: the 64 means, shaded by interval
- `piles`: population and means as histograms, one axis
- `root`: standard error against sample size

## Symbols
- $N$: "capital n", number of values in the population
- $n$: "n", size of each sample
- $\mu$: "mu", population mean
- $\sigma$: "sigma", population SD
- $\bar X$: "X bar", the sample mean as a random variable
- $\bar x$: "x bar", its value for one sample
- $\mu_{\bar x}$: "mu sub x bar", mean of all the sample means
- $\sigma_{\bar x}$: "sigma sub x bar", SD of all the sample means, the standard error

## To remember
- sample mean: a random variable. its distribution over all samples of one size: the sampling distribution
- centre: $\mu$. spread: $\frac{\sigma}{\sqrt n}$, the standard error, for independent draws
- means pile up in the middle even when the population does not
- half the standard error: four times the sample
- one value: SD. one average: SE

## Test yourself
1. population 1, 3, 8. all samples of size 2 with replacement. list the means, their mean and variance -> 1, 2, 2, 3, 4.5, 4.5, 5.5, 5.5, 8. mean 4 = $\mu$. $\sigma^2 = \frac{26}{3} \approx 8.67$, variance of the means $\frac{13}{3} \approx 4.33$, half
2. $\sigma = 12$. SE for $n = 9$, and for $n = 36$ -> 4, 2. four times the sample, half the SE
3. $\sigma = 20$. smallest $n$ with SE at most 2.5 -> $\sqrt n \ge 8$, $n = 64$
4. SD or SE: (a) how much one delivery time differs from the average (b) how far the average of 50 delivery times may be from the true average -> (a) SD (b) SE
5. find the error: "$\sigma = 10$, $n = 25$, so the SE is $10/25 = 0.4$" -> variance is divided by $n$: $\frac{100}{25} = 4$. SE $\sqrt4 = 2$
6. from an earlier post: why do variances add for the two draws, and when would they not? -> draws independent, because of replacement. without replacement from a small population they are dependent, and the rule fails
7. draw from memory: the dots for 2, 4, 6 and for the nine means, one axis. mark the mean of each -> 1, 2, 3, 2, 1 dots at 2, 3, 4, 5, 6. both means at 4
