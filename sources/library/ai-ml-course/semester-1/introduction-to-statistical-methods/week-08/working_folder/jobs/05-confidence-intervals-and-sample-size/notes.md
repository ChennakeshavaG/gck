# Facts for "Confidence intervals and sample size"

Fragments on purpose: facts only, no wording to reuse. $z$ values as in the z table post: 1.645, 1.96, 2.33, 2.576.

## Links (full addresses, use each once or more)
- sampling distribution, standard error, $\frac{\sigma}{\sqrt n}$, $\bar X$ and $\bar x$, four times the sample halves the standard error: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/
- z table, left area $F(z)$, from a middle area back to $z$, the list of values met again and again: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/
- the normal distribution: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/
- sample SD $s$, divisor $n - 1$: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-dividing-by-n-minus-1-and-two-coefficients/
- a yes or no value as 1 or 0 (Bernoulli): /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/
- the central limit theorem, $n \ge 30$, which shape the sample mean has: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/02-the-central-limit-theorem/
- probabilities for a sample mean, finite population correction factor: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/03-probabilities-for-a-sample-mean/
- the sampling distribution of a proportion, its standard error $\sqrt{PQ/n}$, the rule of 15: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/04-the-sampling-distribution-of-a-proportion/
- name only, no link: the t distribution (the next post)

## What problem this solves
- phone company: how many minutes a month does a residential user call, on average? 85 bills picked at random. their mean: 510 minutes
- 510 is one sample's answer. another 85 bills: another mean. mean of **all** users almost surely not exactly 510. how far off could it be?
- **point estimate**: one number from a sample, used for an unknown population value. $\bar x$ for $\mu$, $s$ for $\sigma$, $\hat p$ for $P$. only as good as the sample is representative. says nothing about its own error
- **interval estimate**: a range from the sample, with a stated level of confidence
- posts before: $\mu$ known, chance for $\bar x$ wanted. here: $\bar x$ known, $\mu$ wanted

## Turning the question round. Figure `reach`
- known already, conditions below: $\bar X$ normal or close to it (link), centre $\mu$, SD = standard error $\frac{\sigma}{\sqrt n}$ (link)
- middle 95% of a normal curve: $-1.96$ to 1.96 (link). so 95% of all sample means lie within 1.96 standard errors of $\mu$
- question for the reader, before `reach`: if $\bar x$ is within 1.96 standard errors of $\mu$, how far is $\mu$ from $\bar x$?
- same distance seen from the other end. go 1.96 standard errors each way from $\bar x$: reaches $\mu$ exactly when $\bar x$ was within 1.96 standard errors of $\mu$. happens for 95% of samples
- in symbols, each line the same statement:

$$
\begin{aligned}
-1.96 &\le \frac{\bar X - \mu}{\sigma/\sqrt n} \le 1.96 \\
-1.96\tfrac{\sigma}{\sqrt n} &\le \bar X - \mu \le 1.96\tfrac{\sigma}{\sqrt n} \\
\bar X - 1.96\tfrac{\sigma}{\sqrt n} &\le \mu \le \bar X + 1.96\tfrac{\sigma}{\sqrt n}
\end{aligned}
$$

- line 1 to 2: multiply by the standard error, positive, signs keep their direction. line 2 to 3: take away $\bar X$, change all signs, so the inequalities turn round
- `reach`: bell = all sample means, centre = population mean, shaded = middle 95%. below, two samples. filled dot: mean inside the shaded part, its interval reaches the population mean. hollow dot, dashed: mean outside, interval of the same length stops short. both intervals equally long. SE on the drawing = standard error

## The formula
- **confidence interval** for $\mu$, $\sigma$ known:

$$
\bar x \pm z_{\alpha/2}\,\frac{\sigma}{\sqrt n}
$$

- part after $\pm$: **margin of error**. interval from $\bar x$ less the margin to $\bar x$ plus the margin. whole length: two margins
- pattern met again: estimate $\pm$ $z$ times standard error of the estimate
- conditions, all of them:
  - random sample, independent draws (or sample under 5% of the population; otherwise correction factor, below)
  - $\sigma$ known, for example from earlier studies
  - population normal (any $n$, level exact), or $n \ge 30$ (rule of thumb, population not very lopsided, level approximate)
- $\sigma$ not known, only $s$ from the sample (link): for $n \ge 30$ often $s$ in place of $\sigma$, an approximation. small $n$, normal population: $z$ too small, interval too short. needs the t distribution, next post (name only)
- margin of error covers chance in the draw only. biased sample, wrong answers, faulty instrument: not covered, however large $n$

## The confidence level and alpha. Figure `tails`
- **confidence level**: share of samples whose interval catches $\mu$. 95%, also 90%, 98%, 99%
- $\alpha$, "alpha": the rest, $1 - $ level. 95%: $\alpha = 0.05$. share of samples whose interval misses
- $\alpha$ = **both** tails together. each tail $\frac\alpha2$
- $z_{\alpha/2}$: the $z$ with area $\frac\alpha2$ to its **right**. left area $1 - \frac\alpha2$: look this up inside the table
- 95%: $\alpha = 0.05$, each tail 0.025, left area 0.975, $z = 1.96$
- slip: look up 0.95 for a 95% interval: 1.645, the value for 90%

| level | $\frac\alpha2$ | $z_{\alpha/2}$ |
| --- | --- | --- |
| 90% | 0.05 | 1.645 |
| 95% | 0.025 | 1.96 |
| 98% | 0.01 | 2.33 |
| 99% | 0.005 | 2.576 |

- 99%: some tables and books round to 2.58, or 2.575. third digit of the answer can differ
- `tails`: bell in $z$, middle part $1 - \alpha$ = 0.95, two darker tails 0.025 each, cuts at $\pm 1.96$

## Worked example: phone bills
- given: $n = 85$, $\bar x = 510$ minutes, $\sigma = 46$ minutes from earlier studies. 95% interval for the mean of all users
- check: random sample, $\sigma$ known, $85 \ge 30$ (shape of the calls not known, not needed), users far more than 20 times 85: no correction

$$
\begin{aligned}
\text{standard error} &= \frac{46}{\sqrt{85}} \approx 4.989 \\
\text{margin} &= 1.96 \times 4.989 \approx 9.78 \\
\text{from} &\quad 510 - 9.78 = 500.22 \\
\text{to} &\quad 510 + 9.78 = 519.78
\end{aligned}
$$

- answer in words: 95% confident that the mean of all users is between 500.22 and 519.78 minutes a month
- slip: 46 used in place of 4.989. margin about 90 minutes: a range for single users, and only if calls are normal

## What "95% confident" means. Figure `twenty`
- $\mu$: one fixed number, unknown. does not move. $\bar x$ changes from sample to sample, so the **interval** moves
- 95% belongs to the **method**: over many random samples, about 95% of the intervals made this way contain $\mu$, about 5% miss
- question for the reader, before `twenty`: 20 samples, 20 intervals at 95%. how many would miss?
- `twenty`: made by a computer, population with mean 500, SD 50, known because we chose it. 20 samples of 100, margin 9.8 each. dashed line = true mean. 19 catch it, one misses, thick with a hollow dot
- about 1 in 20 on average. not exactly one in every set of 20: chance of none 0.36, of exactly one 0.38, of two or more 0.26
- in practice: one sample, one interval, no dashed line. no way to see whether it is one of the misses

- before the sample is drawn: chance 0.95 that the interval to come contains $\mu$. right to say
- after, with 500.22 to 519.78 on paper: both ends fixed, $\mu$ fixed. contains it or does not. no chance left, only not known to us. so not "$\mu$ is inside with probability 0.95"
- safe words: "95% confident that $\mu$ is between 500.22 and 519.78", short for: made by a method that catches $\mu$ for 95% of samples
- likeness: 95% of a batch of keys open a door. key in the hand: opens it or does not

| said about 500.22 to 519.78 | right? |
| --- | --- |
| made by a method that catches $\mu$ in 95% of samples | yes |
| $\mu$ is inside with probability 0.95 | no, nothing random is left |
| 95% of users call this long | no, it is about the mean, not about single users |
| 95% of new sample means fall inside | no, they gather round $\mu$, not round 510 |

- deeper: another school of statistics, Bayesian, treats $\mu$ itself as random with a prior, and can then state a probability for $\mu$ after seeing the data. its interval has another name, credible interval

### With Python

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

- first 20 samples: the ones in `twenty`. then 10000 more: 9526 catch, 95.3%. another seed: slightly different counts

## Wider or narrower. Figure `levels`
- question for the reader, before `levels`: same 85 bills, 99% in place of 95%. longer or shorter interval?
- phone bills, standard error 4.989:

| level | margin | interval |
| --- | --- | --- |
| 90% | 8.21 | 501.79 to 518.21 |
| 95% | 9.78 | 500.22 to 519.78 |
| 99% | 12.85 | 497.15 to 522.85 |

- higher confidence: wider. to catch $\mu$ for more samples, reach further. price: less precise statement
- 100%: would need an interval without ends. useless
- `levels`: three intervals round 510, same axis, ends to one decimal
- what changes the margin $z_{\alpha/2}\frac{\sigma}{\sqrt n}$, the others kept the same:
  - level up: wider
  - $\sigma$ up: wider
  - $n$ up: narrower, by the root. four times the sample, half the margin: 340 bills, 4.89 in place of 9.78
- $\bar x$ moves the interval, does not change its length

## When the sample is 5% of the population or more
- company with 800 engineers. 50 at random, nobody twice. mean age 34.3 years, $\sigma = 8$ years from earlier records. 98% interval for the mean age of all 800
- $50 \ge 30$. $\frac{50}{800} = 6.25\%$, above 5%: finite population correction factor (link) multiplies the standard error

$$
\begin{aligned}
\frac{8}{\sqrt{50}} &\approx 1.131 \\
\sqrt{\frac{800 - 50}{800 - 1}} &= \sqrt{\frac{750}{799}} \approx 0.969 \\
\text{standard error} &\approx 1.131 \times 0.969 \approx 1.096 \\
\text{margin} &\approx 2.33 \times 1.096 \approx 2.55
\end{aligned}
$$

- $34.3 \pm 2.55$: 31.75 to 36.85 years. without the factor: margin 2.64, 31.66 to 36.94, a little too wide

## How large a sample?
- now the other order: margin chosen first, sample not yet drawn. smallest $n$ wanted
- $e$: the largest margin of error allowed. a length here, not the number 2.718
- set margin equal to $e$, solve for $n$:

$$
\begin{aligned}
z_{\alpha/2}\,\frac{\sigma}{\sqrt n} &= e \\
\sqrt n &= \frac{z_{\alpha/2}\,\sigma}{e} \\
n &= \left(\frac{z_{\alpha/2}\,\sigma}{e}\right)^2
\end{aligned}
$$

- **always round up**, also from 208.1. $n$ smaller than the formula: margin larger than $e$. a value that is already whole: keep it
- $\bar x$ not needed: margin does not depend on it
- $\sigma$ needed before the sample: earlier study, or SD of a small trial sample. then the answer is an estimate too
- conditions as for the interval: random sample, population normal or resulting $n \ge 30$, and $n$ under 5% of the population. small population: fewer are enough, because of the correction factor

### Worked example: the canteen
- 49 workers stayed 45 minutes on average, SD 14 minutes. how many are needed for a margin of 2.5 minutes or less, at 99%?
- 14 from the 49 workers stands in for $\sigma$. $z = 2.576$, $e = 2.5$. the 45 and the 49 are not used

$$
\begin{aligned}
n &= \left(\frac{2.576 \times 14}{2.5}\right)^2 \\
&\approx 14.426^2 \approx 208.1
\end{aligned}
$$

- 209 workers in all. check: $n = 208$ gives 2.5006, just above 2.5. $n = 209$ gives 2.4946
- slips: rounding to 208. forgetting the square. $z = 2.33$, which belongs to 98%

### Worked example: medical expenses. Figure `size`
- yearly family medical expenses of a large company's employees. SD about \$400 from an earlier study. 95%. sample mean correct to within (a) \$50 (b) \$25
- (a) $\left(\frac{1.96 \times 400}{50}\right)^2 = 15.68^2 \approx 245.9$, so 246
- question for the reader, before (b) and `size`: half the margin. twice the sample?
- (b) $\left(\frac{1.96 \times 400}{25}\right)^2 = 31.36^2 \approx 983.4$, so 984
- half the margin, four times the sample. $e$ is squared under the line
- "correct to within \$50", "margin of error of at most \$50": the same $e$. not the whole length of the interval, which is $2e$
- `size`: $n$ against $e$ for this case. \$100: 62. \$50: 246. \$25: 984. steep on the left: precision gets expensive

## A confidence interval for a proportion
- share of people in place of an average. population proportion $P$, sample proportion $\hat p = \frac xn$, $\hat q = 1 - \hat p$ (earlier post, link). a proportion is a mean of 1s and 0s (link), so the same pattern works
- standard error of $\hat p$: $\sqrt{\frac{PQ}{n}}$, $Q = 1 - P$. but $P$ is what is wanted. $\hat p$ goes in its place:

$$
\hat p \pm z_{\alpha/2}\sqrt{\frac{\hat p\hat q}{n}}
$$

- conditions: random sample, $n\hat p > 15$ and $n\hat q > 15$ (rule of thumb), sample under 5% of the population. level approximate
- example: 630 of 1200 voters asked would vote for a candidate. 95%
- $\hat p = \frac{630}{1200} = 0.525$, $\hat q = 0.475$. 630 and 570, both far above 15
- standard error $\sqrt{\frac{0.525 \times 0.475}{1200}} \approx 0.0144$. margin $1.96 \times 0.0144 \approx 0.0283$ (standard error kept unrounded)
- 0.497 to 0.553. between 49.7% and 55.3% of all voters
- interval contains values below 0.5: sample majority, but at this level a population majority is not settled
- deeper: sample size for a proportion, $n = \frac{z_{\alpha/2}^2\,\hat p\hat q}{e^2}$, with $\hat p$ from an earlier study. nothing known: use 0.5, the value that makes $\hat p\hat q$ largest, so $n$ is surely enough. margin 0.03 at 95%: $\frac{1.96^2 \times 0.25}{0.03^2} \approx 1067.1$, so 1068. reason why many opinion polls ask about 1000 people

## The difference of two means
- one short paragraph. two populations, two **independent** random samples, both large ($n_1, n_2 \ge 30$). wanted: $\mu_1 - \mu_2$

$$
(\bar x_1 - \bar x_2) \pm z_{\alpha/2}\sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}}
$$

- variances of independent quantities add, also for a difference, so a plus under the root. $s_1$, $s_2$ stand in for $\sigma_1$, $\sigma_2$, fine for large samples
- same pattern: estimate $\pm$ $z$ times its standard error. interval contains 0: no difference is among the values that fit the data at that level

## More worked questions, answers closed until tapped
Each: question first, answer in a closed block.
1. companies trading with India: random sample of 44, mean 10.455 years of trading. $\sigma = 7.7$ years. 90% interval -> $44 \ge 30$. standard error $\frac{7.7}{\sqrt{44}} \approx 1.161$. margin $1.645 \times 1.161 \approx 1.910$. 8.545 to 12.365 years
2. dinner at a restaurant: 49 customers, $\sigma = 5$ dollars. (a) margin of error at 95% (b) sample mean \$24.80, interval -> (a) standard error $\frac57 \approx 0.714$, margin 1.40. (a) needs no mean. (b) \$23.40 to \$26.20
3. 11 circuits, mean resistance 2.00 ohms. $\sigma = 0.35$ ohms from past testing. 99% interval -> $11 < 30$: allowed only if resistances are normal, say so in the answer. $\sigma$ known, so $z$, although $n$ is small. standard error $\frac{0.35}{\sqrt{11}} \approx 0.1055$. margin $2.576 \times 0.1055 \approx 0.272$. 1.728 to 2.272 ohms
4. bulbs said to last 1000 hours on average, SD 50 hours. 40 at random last 990 hours on average. 99% interval for the mean life -> centre is the **sample** mean 990. the stated 1000 is not used. $40 \ge 30$. standard error $\frac{50}{\sqrt{40}} \approx 7.906$. margin $2.576 \times 7.906 \approx 20.37$. 969.63 to 1010.37 hours. 1000 lies inside: the sample does not speak against the claim, and does not prove it
5. 64 values, mean 250, $\sigma = 24$ known. intervals at 90%, 95%, 99%, and the effect of the level -> standard error $\frac{24}{8} = 3$. 90%: margin 4.94, 245.07 to 254.94. 95%: 5.88, 244.12 to 255.88. 99%: 7.73, 242.27 to 257.73. higher level, wider interval: more sure to catch $\mu$, less precise about where it is. the same question with a small sample and an SD worked out from it, for example 20 values: t in place of $z$, next post (name only)
6. SD 15, margin at most 2.5, 99%. sample size -> $\left(\frac{2.576 \times 15}{2.5}\right)^2 = 15.456^2 \approx 238.9$, so 239

## Order of work
1. mean or proportion? interval, or sample size?
2. $\sigma$ known? if only $s$ and small $n$: not $z$
3. $n \ge 30$, or population normal? for a proportion: both counts above 15
4. $N$ given, and $\frac nN \ge 0.05$? correction factor
5. $z_{\alpha/2}$ from the level
6. standard error, margin, two ends. or $n$, rounded up
7. a sentence with the unit

## Figures, in order
- `reach`: why an interval of 1.96 standard errors catches the population mean for 95% of samples
- `tails`: $1 - \alpha$ in the middle, $\frac\alpha2$ in each tail
- `twenty`: 20 samples, 20 intervals, one misses
- `levels`: 90%, 95%, 99% for the phone bills
- `size`: sample size against margin of error

## Symbols
- $\mu$, $\sigma$: "mu", "sigma", population mean and SD
- $\bar x$: "x bar", mean of the one sample drawn, centre of the interval
- $s$: "s", SD of the sample
- $n$: "n", size of the sample
- $N$: "capital N", size of the population
- $\alpha$: "alpha", 1 less the confidence level, both tails together
- $z_{\alpha/2}$: "z sub alpha over 2", the $z$ with area $\frac\alpha2$ to its right
- $\pm$: "plus or minus", the two ends
- $e$: "e", the largest margin of error allowed
- $P$, $Q$: "capital P", "capital Q", population proportion and $1 - P$
- $\hat p$, $\hat q$: "p hat", "q hat", sample proportion and $1 - \hat p$

## To remember
- estimate $\pm$ $z$ times standard error. mean: $\bar x \pm z_{\alpha/2}\frac{\sigma}{\sqrt n}$
- random sample, $\sigma$ known, $n \ge 30$ or normal population
- 1.645, 1.96, 2.33, 2.576 for 90%, 95%, 98%, 99%
- 95%: share of samples whose interval catches $\mu$. about the method, not about one finished interval
- higher level: wider. four times the sample: half as wide
- $n = \left(\frac{z\sigma}{e}\right)^2$, rounded up

## Test yourself
1. 36 values, mean 80, $\sigma = 12$ known. 95% interval -> standard error 2, margin 3.92, 76.08 to 83.92
2. $\sigma = 20$, margin at most 4, 95%. sample size -> $9.8^2 = 96.04$, so 97, not 96
3. find the error: "95% interval 76.08 to 83.92, so 95% of the values in the population lie there" -> interval is about the mean. single values spread with $\sigma = 12$, far wider
4. what is wrong with "$\mu$ is in 76.08 to 83.92 with probability 0.95", and what may be said -> both ends and $\mu$ fixed, nothing random left. the method catches $\mu$ for 95% of samples
5. which fits: $z$ interval, or not? (a) 12 values, normal population, $\sigma$ known (b) 12 values, normal population, only $s$ (c) 12 values, very lopsided population, $\sigma$ known -> (a) yes, any $n$. (b) no, t, next post. (c) no, $\bar X$ not close to normal: larger sample
6. 240 of 400 people say yes. 95% interval for $P$ -> $\hat p = 0.6$, counts 240 and 160. standard error 0.0245, margin 0.048, 0.552 to 0.648
7. from an earlier post: sample 9 times as large. what happens to the standard error, and to the margin -> both a third, since $\sqrt9 = 3$
8. draw from memory: a line for $\mu$ and ten intervals, one of which misses -> all equally long when $\sigma$ is known, centres scattered round the line, one wholly to one side
