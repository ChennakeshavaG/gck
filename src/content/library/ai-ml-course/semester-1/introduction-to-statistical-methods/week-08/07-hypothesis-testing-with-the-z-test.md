---
title: "Hypothesis testing: the z test for a mean and a proportion"
date: 2026-12-19
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Setting up null and alternative hypotheses, computing the z statistic and the p value, and understanding the two kinds of error."
---

A machine fills packets that should average 500 g. The population standard deviation $\sigma = 18$ g is known from past quality records. You draw a random sample of 81 packets from a large lot and find a mean of 496 g. Is the machine underfilling?

There are two explanations. The machine is fine and this sample came out low by chance, or the true mean really is below 500. In the [confidence interval post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/05-confidence-intervals-and-sample-size/) we asked which values of $\mu$ fit the sample. Here the question is different: one value is claimed beforehand, and we ask whether the sample speaks against it.

Before any calculation, think about this: 4 g below 500, and single packets vary by 18 g. Is that ordinary or rare for a mean of 81?

Start with tools you already know. Suppose the machine is right and $\mu = 500$. How rare is a sample mean of 496 or less? Since $81 \ge 30$, the [central limit theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/02-the-central-limit-theorem/) tells us the sample mean is close to normal. The [standard error](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/) is $\frac{18}{\sqrt{81}} = 2$ g. Converting to a [z score](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/03-probabilities-for-a-sample-mean/):

$$
z = \frac{496 - 500}{2} = -2
$$

The [left area](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/) $F(-2) = 0.0228$.

```figure
packets
How rare a mean of 496 grams is if the machine is right.
```

About 23 such samples in 1000 would appear from a machine that is working correctly. That is rare. But rare enough? That needs a line drawn beforehand, before looking at the data. The idea behind every hypothesis test is: assume the claim, work out how unusual the sample would be under that claim, and give up the claim if the sample is too unusual.

## The two hypotheses

The **null hypothesis** $H_0$ (said "H nought" or "H zero") is the statement taken as true for the calculation. It always holds the equals sign. For the packets: $H_0\!: \mu = 500$.

The **alternative hypothesis** $H_1$ (said "H one"; some books write $H_a$) is what the evidence would have to show. For the packets: $H_1\!: \mu < 500$.

Both are about a [parameter](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/06-populations-samples-and-statistics/) of the population, $\mu$ or $P$, never about $\bar x$ or $\hat p$. The sample mean is known (it is 496); there is nothing to test about it. Writing $H_0\!: \bar x = 500$ is a common slip.

We write $\mu_0$ ("mu nought") for the claimed number, here 500. The equals sign goes in $H_0$ because one exact value of $\mu$ fixes the centre of the bell we compute from. A claim like $\mu < 500$ gives no single bell to work with.

Often the claim itself is $H_0$. When somebody wants to show something new (a new method is faster, a new drug works better), that goes in $H_1$, and "no change" goes in $H_0$. A claim like "at least 35" gives $H_0\!: \mu \ge 35$ and $H_1\!: \mu < 35$. The calculation is done at the edge, 35, the value of $H_0$ hardest to tell from $H_1$. If the true mean is above 35, a false rejection is even rarer. Many books write $H_0\!: \mu = 35$; the calculation is the same.

### One side or both

The wording of the question tells you where to reject.

| Words in the question | $H_1$ | Reject on |
| --- | --- | --- |
| less, under, reduced | $\mu < \mu_0$ | the left |
| more, over, improved | $\mu > \mu_0$ | the right |
| different, changed | $\mu \ne \mu_0$ | both sides |

The first two give a **one-sided** (or one-tailed) test. The third gives a **two-sided** (two-tailed) test. Think of $H_1$ as pointing at the tail. If the question says "test the claim that the mean is 50" and gives no direction, use a two-sided test.

Always choose $H_1$ **before** looking at the data. If you look first and then pick the side the sample fell on, a critical value that is meant to let through 5% of false alarms on that side will actually let through 10%, because the other side had the same chance of being picked.

```figure
tails
Where the alternative hypothesis puts the rejection region, at the 5 percent level.
```

## Significance level and critical value

The **significance level** [$\alpha$](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/05-confidence-intervals-and-sample-size/) is the chance, fixed in advance, of rejecting $H_0$ when it is true. The usual choices are 5% and 1%. Use 1% when a false alarm is costly; the price is that more real faults go undetected.

This is the same letter $\alpha$ as in the interval post. There, $\alpha$ is both tails together. In a one-sided test all of $\alpha$ goes into one tail. In a two-sided test $\frac\alpha2$ goes into each tail.

The **critical value** is the $z$ where rejection starts. The **rejection region** is everything beyond it.

| $\alpha$ | One-sided | Two-sided |
| --- | --- | --- |
| 5% | 1.645 | 1.96 |
| 1% | 2.326 | 2.576 |

For a left-sided test, put a minus sign in front. For a two-sided test, use both signs. The value 2.326 is 2.33 in two-decimal form, as in the [interval post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/05-confidence-intervals-and-sample-size/).

A common slip is using 1.96 for a one-sided test at 5%. The value 1.96 has 2.5% beyond it, not 5%.

The **test statistic** is the number computed from the sample and compared with the critical value. For a mean when $\sigma$ is known:

$$
z = \frac{\bar x - \mu_0}{\sigma / \sqrt{n}}
$$

The numerator is how far the sample mean is from the claim. The denominator is the [standard error](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/). So $z$ measures that distance in standard errors.

The conditions for this test are: a random sample, independent draws (or a sample under [5% of the population](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/03-probabilities-for-a-sample-mean/)), $\sigma$ known, and the population normal or $n \ge 30$ with a population that is not very lopsided. If all hold and $\mu = \mu_0$, then $z$ follows a standard normal distribution (exactly for a normal population, closely otherwise). A **z test** is any test whose statistic is standard normal, exactly or closely, when $H_0$ is true.

### The packets, finished

$H_0\!: \mu = 500$, $H_1\!: \mu < 500$, $\alpha = 0.05$. This is left-sided, so the critical value is $-1.645$. We found $z = -2$. Since $-2 < -1.645$, it falls in the rejection region: reject $H_0$.

In words: at the 5% level, the sample is evidence that the machine underfills.

At 1% the critical value is $-2.326$. Now $-2$ is not beyond it: do not reject. Same data, stricter line. So always state the level with the conclusion. The phrase "statistically significant at 5%" means only that $H_0$ was rejected at the 5% level.

## The p value

The **p value** is the probability, if $H_0$ is true, of a test statistic at least as extreme as the one found. "Extreme" means in the direction of $H_1$.

For the packets the p value is $P(Z \le -2) = 0.0228$, the area already found.

The rule: reject when the p value is below $\alpha$. Here $0.0228 < 0.05$, so reject. But $0.0228 > 0.01$, so do not reject at 1%. The same conclusions as before.

A question before the figure: $z$ fell beyond the critical value. Can the p value possibly be above $\alpha$?

```figure
pvalue
Area beyond the critical value compared with area beyond the observed z.
```

The answer is no. The critical value and the p value **always give the same decision**, for the same $H_1$ and $\alpha$. The critical value cuts off an area of exactly $\alpha$. If $z$ is further out than the critical value, the area beyond $z$ must be smaller than $\alpha$. One method compares positions on the axis; the other compares areas. They agree.

The p value says more, though: it shows how close to the line the result was. Both 0.049 and 0.0001 reject at 5%, but they are very different amounts of evidence.

| $H_1$ | p value |
| --- | --- |
| $\mu < \mu_0$ | $F(z)$ |
| $\mu > \mu_0$ | $1 - F(z)$ |
| $\mu \ne \mu_0$ | $2(1 - F(\lvert z \rvert))$ |

Here $F(z)$ is the left area from the [z table](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/).

In a two-sided test the p value is doubled, because a $z$ equally far out on the other side would count as well. For the packets with $H_1\!: \mu \ne 500$: $2 \times 0.0228 = 0.0456$. A computer, which does not round along the way, gives 0.0455. Small differences like this come from the four decimals of the table. The p values in this post are worked out from the table.

A common slip is forgetting to double for a two-sided question, or doubling and then comparing with $\frac\alpha2$ instead of $\alpha$.

A sign check is worth doing. If $H_1\!: \mu > 500$ and $z = -2$, the p value is $1 - F(-2) = 0.9772$. A large $z$ on the wrong side of the claim never rejects in a one-sided test.

### What a p value is not

It is **not** the probability that $H_0$ is true. The p value is computed by supposing $H_0$ is true; it cannot also be the probability of that supposition. Finding the probability that a statement is true after seeing the evidence would require a [prior probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/) for $H_0$, which the test does not have.

It is not the size of the effect either (more on that below).

A note on letters: p value is neither $P$ (the population proportion) nor $\hat p$ (the [sample proportion](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/04-the-sampling-distribution-of-a-proportion/)).

## Five steps

Every z test follows the same pattern.

1. Write $H_0$ with the equals sign and $H_1$ with the direction. They are about $\mu$ or $P$.
2. Choose $\alpha$ and check the conditions.
3. Compute the test statistic.
4. Find the critical value, or the p value (or both).
5. State the decision, then write a sentence in the words of the question, with the level.

## Two ways to be wrong

| | $H_0$ true | $H_0$ false |
| --- | --- | --- |
| Reject | Type I, $\alpha$ | Correct |
| Do not reject | Correct | Type II, $\beta$ |

A **type I error** means $H_0$ is true but you reject it. A good machine gets stopped. The chance is $\alpha$, because exactly $\alpha$ of the bell under $H_0$ lies in the rejection region. You chose that number.

A **type II error** means $H_0$ is false but you do not reject it. A bad machine keeps running. The chance is $\beta$ ("beta"), and it is not a single number: it depends on how far from $\mu_0$ the true value is.

If you have worked with classifiers, these are the same as [false positive and false negative](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/), where "positive" means "reject."

One test can commit at most one of these errors. Which one is possible depends on the truth, which nobody sees.

For the packets (one-sided, 5%), convert the critical value back to grams:

$$
500 - 1.645 \times 2 = 496.71
$$

We reject when the sample mean of 81 falls below 496.71 g.

Suppose the true mean is 495 g. How often would the test miss that? Think about it before looking at the figure.

The test misses it when $\bar x \ge 496.71$. With the true mean at 495, the bell is centred at 495, not 500:

$$
\begin{aligned}
z &= \frac{496.71 - 495}{2}
  = 0.855 \\
\beta &= P(Z \ge 0.855) \\
  &\approx 0.196
\end{aligned}
$$

The value 0.196 comes from a computer. Using the z table with 0.86 gives 0.1949. About 1 in 5 samples miss a machine that is 5 g too low.

```figure
errors
Type I and type II areas on either side of one cut.
```

A common slip is writing $\beta = 1 - \alpha$. That is wrong: the two areas belong to different bells.

### How the error changes

| Changed | Cut, grams | $\beta$ |
| --- | --- | --- |
| Nothing (true mean 495) | 496.71 | 0.196 |
| True mean 498 | 496.71 | 0.741 |
| $\alpha = 1\%$, true mean 495 | 495.35 | 0.431 |
| $n = 162$, true mean 495 | 497.67 | 0.029 |

Every row uses $\alpha = 5\%$ and $n = 81$ unless it says otherwise.

A small fault (498 instead of 500) is missed about 3 times in 4. Making $\alpha$ smaller while keeping $n$ the same pushes $\beta$ larger: fewer false alarms, more misses. Doubling the sample to 162, keeping $\alpha = 5\%$, cuts the standard error to about 1.414 g. The bells become narrower and $\beta$ drops sharply. More data is the way to reduce $\beta$ without raising $\alpha$.

**Power** is $1 - \beta$: the chance to catch a false $H_0$. For a true mean of 495 g, the power is $1 - 0.196 = 0.804$.

### How many rejections are false alarms?

Imagine 1000 machines, 900 of which are correctly set at 500 g and 100 of which are low at 495 g, each tested at 5%. False alarms: $0.05 \times 900 = 45$. Caught: $0.804 \times 100 \approx 80$. The total rejected is 125, of which 45 were fine: 36%. So 5% is the share of good machines called bad, not the share of rejections that are wrong.

## What "do not reject" means

"Do not reject" (also "fail to reject") means the sample is not unusual enough, at this level, to give up $H_0$. It does **not** mean $H_0$ is proved, or that $H_0$ is probably true.

The first reason is type II error. If the true mean is 498, three samples in four will not reject 500, even though 500 is false.

The second reason is that many different claims survive the same data. In the [phone bills](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/05-confidence-intervals-and-sample-size/) example ($\bar x = 510$, standard error 4.989), the claims $\mu_0 = 505$, 510 and 515 all survive a two-sided test at 5%. They cannot all be the true mean.

So do not write "we accept $H_0$" or "the claim is proved." Say "the sample agrees with the claim" or "not enough evidence against it." The analogy is a court verdict of "not guilty": guilt was not shown, but innocence was not shown either.

Rejecting is not proof either. At the 5% level, a true $H_0$ is still rejected in 5% of samples. "Reject" is evidence against, not certainty.

### Significant is not the same as large

Suppose 8100 packets (not 81) give a mean of 499.6 g, with the same $\sigma = 18$. The standard error is now 0.2 g. Then $z = \frac{499.6 - 500}{0.2} = -2$, the same p value of 0.0228, and $H_0$ is rejected at 5% just as before. But the actual shortfall is only 0.4 g in 500.

With a very large $n$, tiny differences become statistically significant. Always look at the size of the difference itself, or build a [confidence interval](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/05-confidence-intervals-and-sample-size/) for $\mu$.

## More tests of a mean

### Fuel use

A maker claims a new car averages at least 35 miles per gallon. A random sample of 49 cars gives a mean of 34.2. The population $\sigma = 2.8$ is known. Test at the 5% level.

The doubt is about "less": $H_0\!: \mu \ge 35$ (worked at 35), $H_1\!: \mu < 35$. Left-sided, critical value $-1.645$.

Since $49 \ge 30$, the [normal approximation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/02-the-central-limit-theorem/) applies. The standard error is $\frac{2.8}{7} = 0.4$.

$$
z = \frac{34.2 - 35}{0.4} = -2.00
$$

$-2.00 < -1.645$, and the p value is 0.0228: reject. At the 5% level there is evidence that the average is below 35 miles per gallon.

### A diagnosis tool

A company claims its tool shortens a diagnosis by 20 minutes on average. A random sample of 36 patients gives a mean saving of 18.2 minutes. $\sigma = 7.5$ minutes is known. At the 5% level, does the sample speak against the claim?

The worry is that the tool saves less than claimed. $H_0\!: \mu = 20$, $H_1\!: \mu < 20$. Critical value $-1.645$.

The sample mean 18.2 is below 20. Is the claim refuted?

Since $36 \ge 30$, the standard error is $\frac{7.5}{6} = 1.25$.

$$
z = \frac{18.2 - 20}{1.25} = -1.44
$$

$-1.44$ is not below $-1.645$. The p value is $F(-1.44) = 0.0749$, which is above 0.05: do not reject. At the 5% level there is not enough evidence that the average saving is below 20 minutes.

This does not show that the saving is 20 minutes. The only possible error here is type II (a tool weaker than claimed goes into use). Type I is not possible, because $H_0$ was not rejected. Before relying on the tool, a larger sample would give a smaller $\beta$.

## A test for a proportion

Sometimes the claim is about a population share $P$ rather than a mean. Write $P_0$ for the claimed proportion and $Q_0 = 1 - P_0$. The [sample proportion](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/04-the-sampling-distribution-of-a-proportion/) is $\hat p = \frac{x}{n}$.

$$
z = \frac{\hat p - P_0}
  {\sqrt{P_0 Q_0 / n}}
$$

Notice that the denominator uses the **claimed** values $P_0$ and $Q_0$. The whole calculation supposes $H_0$ is true, so $P = P_0$ is known and determines the spread. This is different from the [confidence interval](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/05-confidence-intervals-and-sample-size/), which puts $\hat p$ under the root because no claimed value exists there.

The conditions are: a random sample, independent draws (or a sample under [5% of the population](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/03-probabilities-for-a-sample-mean/)), and $nP_0 \ge 15$ and $nQ_0 \ge 15$ (the [rule of 15](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/04-the-sampling-distribution-of-a-proportion/)). No separate $\sigma$ is needed: $P_0$ fixes the spread. The same five steps and the same critical values apply.

### A claimed cure rate

A maker claims a medicine cures 75% of patients. In a random sample of 500 patients, 380 are cured. Test the claim at 1%.

No direction is given, so this is two-sided. $H_0\!: P = 0.75$, $H_1\!: P \ne 0.75$. The critical values are $\pm 2.576$.

Check the conditions: $nP_0 = 375$ and $nQ_0 = 125$, both well above 15. The sample proportion is $\hat p = \frac{380}{500} = 0.76$.

$$
\begin{aligned}
\text{SE} &= \sqrt{\frac{0.75 \times 0.25}
  {500}} \\
  &\approx 0.01936 \\
z &= \frac{0.76 - 0.75}{0.01936}
  \approx 0.52
\end{aligned}
$$

Since 0.52 is between $-2.576$ and 2.576: do not reject. The p value is $2(1 - 0.6985) = 0.603$, far above 0.01.

In words: at 1%, the sample agrees with the claim of 75%. That does not prove it.

Two common slips: using 0.76 and 0.24 under the root instead of the claimed values, or putting counts (380 and 120) in place of proportions.

### Two proportions

When the claim is that two populations have the same proportion, you need two independent random samples. Sample 1 has $x_1$ successes out of $n_1$; sample 2 has $x_2$ out of $n_2$. The hypotheses are $H_0\!: P_1 = P_2$ and (for a two-sided test) $H_1\!: P_1 \ne P_2$.

Under $H_0$ both samples come from one common proportion. The best estimate uses all the data, as a **pooled proportion**:

$$
\hat p = \frac{x_1 + x_2}
  {n_1 + n_2},\quad
\hat q = 1 - \hat p
$$

$$
\begin{aligned}
\text{SE} &= \sqrt{\hat p\hat q
  \left(\tfrac{1}{n_1}
  + \tfrac{1}{n_2}\right)} \\
z &= \frac{\hat p_1 - \hat p_2}
  {\text{SE}}
\end{aligned}
$$

Here $\hat p$ with no subscript is the pooled proportion. $\hat p_1$ and $\hat p_2$ are the proportions from the two samples. The two fractions added under the root reflect the fact that variances of independent quantities add, which applies to a difference as well as a sum.

The conditions are: $n_1\hat p$, $n_1\hat q$, $n_2\hat p$ and $n_2\hat q$ must all be at least 15.

**Example.** In city A, 180 of 300 people are vaccinated. In city B, 135 of 250 are. Is there a difference at 5%?

$\hat p_1 = 0.60$, $\hat p_2 = 0.54$. The pooled proportion is $\frac{315}{550} \approx 0.5727$, and $\hat q \approx 0.4273$. The smallest of the four condition counts is about 107, well above 15.

SE $\approx 0.0424$. Then $z = \frac{0.06}{0.0424} \approx 1.42$. Since $1.42 < 1.96$: do not reject.

The p value is $2(1 - 0.9222) = 0.1556$. In words: the two samples are 6 percentage points apart, but at the 5% level there is no significant difference between the cities. If the population proportions are equal, chance gives a gap this large (in either direction) about 16 times in 100.

A slip to avoid: averaging 0.60 and 0.54 to get the pooled proportion. That gives 0.57. A plain average is correct only when both samples are the same size, or when the two proportions happen to be equal. The pooled proportion weights by sample size.

## A test and an interval agree

Recall the [phone bills](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/05-confidence-intervals-and-sample-size/) example: $\bar x = 510$, standard error 4.989, and the 95% confidence interval is 500.22 to 519.78.

Suppose you run a two-sided test at 5% of the claim $\mu_0 = 505$. Can the interval tell you the answer without a fresh calculation?

| Claim $\mu_0$ | $z$ | Decision |
| --- | --- | --- |
| 495 | 3.01 | Reject |
| 500 | 2.004 | Reject |
| 505 | 1.00 | Do not reject |

The claim 495 lies outside the interval. The claim 500 lies just outside, by 0.22. The claim 505 lies inside.

```figure
agree
Two claims against one interval.
```

The rule: a two-sided z test of a mean at level $\alpha$ rejects $\mu_0$ exactly when $\mu_0$ lies outside the $1 - \alpha$ confidence interval from the same sample. The reason is that both ask the same question: are $\bar x$ and $\mu_0$ more than [$z_{\alpha/2}$](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/05-confidence-intervals-and-sample-size/) standard errors apart?

So the confidence interval is the set of all claims the sample would not reject. The match has to be exact: 5% with 95%, 1% with 99%, and two-sided only. A one-sided test at 5% does not match the 95% interval.

For a proportion, the test and interval nearly always agree but not exactly, because the test uses $P_0$ under the root while the interval uses $\hat p$. For example: 29 of 200, $\hat p = 0.145$, claim 0.1. The test gives $z = 2.12$ and rejects at 5%. The interval runs from 0.096 to 0.194 and contains 0.1. For a question about a specific claim, use the test.

## When sigma is not known

If you have only the sample standard deviation $s$ and the population is normal, the five steps stay the same but the statistic follows a [t distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/06-the-t-chi-square-and-f-distributions/) with $n - 1$ [degrees of freedom](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/06-the-t-chi-square-and-f-distributions/), and the critical value comes from the t table.

$$
t = \frac{\bar x - \mu_0}
  {s / \sqrt{n}}
$$

**Example.** An instrument measures a standard sample of 10.0 mg/L. Ten readings give a mean of 10.2 and $s = 0.3$, and the readings are taken as normal. Is it off, at 5%?

This is two-sided. $H_0\!: \mu = 10$, $H_1\!: \mu \ne 10$. The standard error is $\frac{0.3}{\sqrt{10}} \approx 0.0949$. Then $t \approx 2.108$. With 9 degrees of freedom the [t table](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/06-the-t-chi-square-and-f-distributions/) gives a critical value of 2.262: do not reject.

If you had used 1.96 (the z critical value), the decision would have been "reject." That is the wrong table for a small sample when only $s$ is available.

When $n \ge 30$, using $z$ with $s$ in place of $\sigma$ is a common approximation. Tests based on the [chi-square distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/06-the-t-chi-square-and-f-distributions/) (for one variance) and the [F distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/06-the-t-chi-square-and-f-distributions/) (for two variances) follow the same five steps; they come later in the course.

## With Python

```python
import random
from math import sqrt
from statistics import NormalDist

Z = NormalDist()                     # mean 0, SD 1
se = 18 / sqrt(81)                   # 2.0

# the packets, left-tailed
z = (496 - 500) / se
print(z, round(Z.cdf(z), 4))         # -2.0 0.0228

# the cure rate, two-tailed
P0, n = 0.75, 500
z = (380 / n - P0) / sqrt(P0 * (1 - P0) / n)
p_value = 2 * (1 - Z.cdf(abs(z)))
print(round(z, 3), round(p_value, 3))    # 0.516 0.606

# how often is the machine called faulty?
random.seed(1)
def rejects(true_mean):
    x_bar = random.gauss(true_mean, se)
    return (x_bar - 500) / se < -1.645
for true_mean in (500, 498, 495):
    count = sum(rejects(true_mean) for _ in range(10000))
    print(true_mean, count)
```

The p value of the cure rate prints as 0.606, where the table gave 0.603, because the code does not round $z$ to 0.52.

The loop prints: 500 509, then 498 2619, then 495 8001. Out of 10000 samples each: when the true mean is 500, 5.1% are rejected, close to $\alpha$, and all of them are type I errors. When the true mean is 498, 26% are caught and 74% are missed. When the true mean is 495, 80% are caught and 20% are missed. This fits the $\beta$ values of 0.741 and 0.196 from the table above.

The call `random.gauss(true_mean, se)` draws the mean of 81 packets directly, not 81 individual packets.

## More worked questions

1. In district A, 110 of 200 voters approve of the mayor. In district B, 120 of 250 do. The two samples are random and independent. Do the districts differ, at 5%?

2. Lamps are said to last 1000 hours on average, with $\sigma = 40$. After a change of supplier, 64 lamps picked at random last 1012 hours on average. Has the mean changed, at 5% and at 1%?

3. A supplier says 10% of its parts are faulty. In a random sample of 200 parts, 30 are. Is the share more than claimed, at 1%?

> **Answers.**
>
> 1. $H_0\!: P_1 = P_2$, $H_1\!: P_1 \ne P_2$. The sample proportions are 0.55 and 0.48. Pooled: $\frac{230}{450} \approx 0.5111$. SE $\approx 0.0474$, so $z = \frac{0.07}{0.0474} \approx 1.48$. That is below 1.96: do not reject. The p value is 0.14. At 5% there is no significant difference between the districts.
>
> 2. "Changed" gives no direction, so the test is two-sided: $H_0\!: \mu = 1000$, $H_1\!: \mu \ne 1000$. The standard error is $\frac{40}{\sqrt{64}} = 5$ and $z = \frac{12}{5} = 2.4$. The p value is $2 \times 0.0082 = 0.0164$. At 5%, $2.4 > 1.96$: reject, there is evidence that the mean has changed. At 1%, $2.4 < 2.576$: do not reject.
>
> 3. "More" points to the right: $H_0\!: P = 0.1$, $H_1\!: P > 0.1$. The conditions hold: $nP_0 = 20$ and $nQ_0 = 180$. $\hat p = 0.15$, SE $= \sqrt{\frac{0.1 \times 0.9}{200}} \approx 0.0212$, and $z \approx 2.36$. The critical value is 2.326: reject, narrowly. The p value is 0.0091. At 1% there is evidence that the share of faulty parts is above 10%.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $H_0$ | "H nought", the null hypothesis |
| $H_1$ | "H one", the alternative hypothesis |
| $\mu_0$, $P_0$ | "mu nought", "P nought", the claimed mean and the claimed proportion |
| $Q_0$ | "Q nought", $1 - P_0$ |
| $\bar x$, $\hat p$ | "x bar", "p hat", mean and proportion of the sample |
| $z$ | "z", distance from the claim in standard errors |
| $\alpha$ | "alpha", significance level, chance of a type I error |
| $\beta$ | "beta", chance of a type II error for one stated true value |
| $F(z)$ | "F of z", left area in the z table |
| SE | "standard error" |

## What to remember

- Hypotheses are about $\mu$ or $P$. The equals sign goes in $H_0$. The direction comes from the question, chosen before looking at the data.
- $z$ = sample value minus claimed value, over the standard error. For a proportion, use $P_0 Q_0$ under the root.
- Critical values: 1.645 one-sided, 1.96 two-sided at 5%. 2.326 and 2.576 at 1%.
- p value below $\alpha$: reject. Same decision as the critical value method.
- Type I: a true $H_0$ rejected, chance $\alpha$. Type II: a false $H_0$ not rejected, chance $\beta$.
- "Do not reject" is not "proved."
- A two-sided test of a mean at 5% rejects exactly the values outside the 95% confidence interval.

## Test yourself

1. The mean waiting time is said to be 12 minutes, $\sigma = 5$. After a change, 100 random visits average 10.9 minutes. Is it shorter, at 5%? Write all five steps.

2. Same data as question 1, but the question is "has it changed?", at 1%.

3. Find the errors: "$H_0\!: \bar x = 12$. We do not reject, so the mean is 12."

4. A p value of 0.03. Right or wrong: "the probability that $H_0$ is true is 3%"?

5. 225 of 400 people prefer the new layout. Is this different from half, at 5%?

6. Which test, z or t? (a) 12 values, normal population, $\sigma$ from years of records. (b) 12 values, normal population, SD from the 12 values.

7. A fire alarm, with $H_0$: no fire. Name the type I and type II error. What happens to type II if the alarm is made less sensitive?

8. From the interval post: a 95% interval is 76.08 to 83.92 for a mean. Two-sided test at 5% of $\mu_0 = 85$, and of $\mu_0 = 80$?

9. Draw from memory: two bells, one cut, shade type I and type II.

> **Answers.**
>
> 1. $H_0\!: \mu = 12$, $H_1\!: \mu < 12$. $\alpha = 0.05$, $100 \ge 30$. Standard error $\frac{5}{\sqrt{100}} = 0.5$. $z = \frac{10.9 - 12}{0.5} = -2.2$. Critical value $-1.645$; $-2.2 < -1.645$. p value $F(-2.2) = 0.0139$. Reject. At the 5% level there is evidence that the wait is shorter.
>
> 2. Two-sided. $H_1\!: \mu \ne 12$. p value $2 \times 0.0139 = 0.0278$, which is above 0.01. $\lvert z \rvert = 2.2 < 2.576$: do not reject.
>
> 3. $H_0$ should be about $\mu$, not $\bar x$. And not rejecting does not prove the mean is 12.
>
> 4. Wrong. If $H_0$ is true, a result at least this extreme has a 3% chance of occurring. That is not the same as $H_0$ having a 3% chance of being true.
>
> 5. $H_0\!: P = 0.5$, $H_1\!: P \ne 0.5$. $nP_0 = 200$, $nQ_0 = 200$, both above 15. $\hat p = \frac{225}{400} = 0.5625$. SE $= \sqrt{\frac{0.5 \times 0.5}{400}} = 0.025$. $z = \frac{0.5625 - 0.5}{0.025} = 2.5$. $2.5 > 1.96$: reject. The table gives $F(2.5) = 0.9938$, so the p value is $2 \times 0.0062 = 0.0124$. At 5%, the preference is significantly different from half.
>
> 6. (a) z test: $\sigma$ is known. (b) t test with 11 degrees of freedom: only the sample SD is available.
>
> 7. Type I: alarm without fire. Type II: fire without alarm. If the alarm is made less sensitive, type I errors become less likely (fewer false alarms) but type II errors become more likely (more fires go undetected).
>
> 8. 85 is outside the interval: reject at 5%. 80 is inside: do not reject.
>
> 9. The bell centred at $\mu_0$ (under $H_0$): shade the tail beyond the cut. That is type I. The other bell (the true $\mu$): shade the part on the "do not reject" side of the cut. That is type II.

## Figures

```html figure=packets
<svg viewBox="0 0 300 200" role="img" aria-label="The normal curve of the mean weight of 81 packets if the machine is right, centred at 500 grams with a standard error of 2. The area at 496 or less, z at most -2, is shaded: 0.0228.">
  <style>.packets-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .packets-in { fill: var(--accent); fill-opacity: 0.6; } .packets-dot { fill: var(--bg); stroke: var(--fg); stroke-width: 2; }</style>
  <path class="packets-in" d="M14 112 L14 112L15 112L16 112L17 112L18 112L19 111.9L20 111.9L21 111.9L22 111.9L23 111.9L24 111.9L25 111.9L26 111.9L27 111.9L28 111.9L29 111.8L30 111.8L31 111.8L32 111.8L33 111.8L34 111.7L35 111.7L36 111.7L37 111.6L38 111.6L39 111.6L40 111.5L41 111.5L42 111.4L43 111.4L44 111.3L45 111.3L46 111.2L47 111.1L48 111L49 110.9L50 110.8L51 110.7L52 110.6L53 110.5L54 110.4L55 110.2L56 110.1L57 109.9L58 109.7L59 109.6L60 109.4L61 109.1L62 108.9L63 108.7L64 108.4L65 108.1L66 107.8L67 107.5L68 107.2L69 106.8L70 106.5L71 106.1L72 105.7L73 105.2L74 104.8L75 104.3L76 103.8L77 103.2L78 102.7L79 102.1L80 101.4L81 100.8L82 100.1 L82 112 Z"/>
  <path class="packets-curve" d="M14 112L15 112L16 112L17 112L18 112L19 111.9L20 111.9L21 111.9L22 111.9L23 111.9L24 111.9L25 111.9L26 111.9L27 111.9L28 111.9L29 111.8L30 111.8L31 111.8L32 111.8L33 111.8L34 111.7L35 111.7L36 111.7L37 111.6L38 111.6L39 111.6L40 111.5L41 111.5L42 111.4L43 111.4L44 111.3L45 111.3L46 111.2L47 111.1L48 111L49 110.9L50 110.8L51 110.7L52 110.6L53 110.5L54 110.4L55 110.2L56 110.1L57 109.9L58 109.7L59 109.6L60 109.4L61 109.1L62 108.9L63 108.7L64 108.4L65 108.1L66 107.8L67 107.5L68 107.2L69 106.8L70 106.5L71 106.1L72 105.7L73 105.2L74 104.8L75 104.3L76 103.8L77 103.2L78 102.7L79 102.1L80 101.4L81 100.8L82 100.1L83 99.4L84 98.6L85 97.8L86 97L87 96.2L88 95.3L89 94.4L90 93.5L91 92.5L92 91.5L93 90.4L94 89.3L95 88.2L96 87.1L97 85.9L98 84.7L99 83.4L100 82.2L101 80.8L102 79.5L103 78.2L104 76.8L105 75.3L106 73.9L107 72.4L108 71L109 69.5L110 68L111 66.4L112 64.9L113 63.3L114 61.8L115 60.2L116 58.6L117 57.1L118 55.5L119 53.9L120 52.4L121 50.8L122 49.3L123 47.8L124 46.3L125 44.8L126 43.4L127 42L128 40.6L129 39.3L130 38L131 36.7L132 35.5L133 34.3L134 33.2L135 32.2L136 31.2L137 30.2L138 29.3L139 28.5L140 27.7L141 27L142 26.4L143 25.8L144 25.4L145 24.9L146 24.6L147 24.3L148 24.2L149 24L150 24L151 24L152 24.2L153 24.3L154 24.6L155 24.9L156 25.4L157 25.8L158 26.4L159 27L160 27.7L161 28.5L162 29.3L163 30.2L164 31.2L165 32.2L166 33.2L167 34.3L168 35.5L169 36.7L170 38L171 39.3L172 40.6L173 42L174 43.4L175 44.8L176 46.3L177 47.8L178 49.3L179 50.8L180 52.4L181 53.9L182 55.5L183 57.1L184 58.6L185 60.2L186 61.8L187 63.3L188 64.9L189 66.4L190 68L191 69.5L192 71L193 72.4L194 73.9L195 75.3L196 76.8L197 78.2L198 79.5L199 80.8L200 82.2L201 83.4L202 84.7L203 85.9L204 87.1L205 88.2L206 89.3L207 90.4L208 91.5L209 92.5L210 93.5L211 94.4L212 95.3L213 96.2L214 97L215 97.8L216 98.6L217 99.4L218 100.1L219 100.8L220 101.4L221 102.1L222 102.7L223 103.2L224 103.8L225 104.3L226 104.8L227 105.2L228 105.7L229 106.1L230 106.5L231 106.8L232 107.2L233 107.5L234 107.8L235 108.1L236 108.4L237 108.7L238 108.9L239 109.1L240 109.4L241 109.6L242 109.7L243 109.9L244 110.1L245 110.2L246 110.4L247 110.5L248 110.6L249 110.7L250 110.8L251 110.9L252 111L253 111.1L254 111.2L255 111.3L256 111.3L257 111.4L258 111.4L259 111.5L260 111.5L261 111.6L262 111.6L263 111.6L264 111.7L265 111.7L266 111.7L267 111.8L268 111.8L269 111.8L270 111.8L271 111.8L272 111.9L273 111.9L274 111.9L275 111.9L276 111.9L277 111.9L278 111.9L279 111.9L280 111.9L281 111.9L282 112L283 112L284 112L285 112L286 112"/>
  <line class="fig-line" x1="10" y1="112" x2="290" y2="112"/>
  <line class="fig-line" x1="48" y1="112" x2="48" y2="116"/>
  <text class="fig-note" x="48" y="128" text-anchor="middle">494</text>
  <line class="fig-line" x1="82" y1="112" x2="82" y2="116"/>
  <text class="fig-text" x="82" y="128" text-anchor="middle">496</text>
  <line class="fig-line" x1="116" y1="112" x2="116" y2="116"/>
  <text class="fig-note" x="116" y="128" text-anchor="middle">498</text>
  <line class="fig-line" x1="150" y1="112" x2="150" y2="116"/>
  <text class="fig-text" x="150" y="128" text-anchor="middle">500</text>
  <line class="fig-line" x1="184" y1="112" x2="184" y2="116"/>
  <text class="fig-note" x="184" y="128" text-anchor="middle">502</text>
  <line class="fig-line" x1="218" y1="112" x2="218" y2="116"/>
  <text class="fig-note" x="218" y="128" text-anchor="middle">504</text>
  <line class="fig-line" x1="252" y1="112" x2="252" y2="116"/>
  <text class="fig-note" x="252" y="128" text-anchor="middle">506</text>
  <text class="fig-note" x="150" y="142" text-anchor="middle">mean weight of 81 packets, grams</text>
  <line class="fig-line" x1="70.1" y1="107" x2="52" y2="70"/>
  <text class="fig-text" x="8" y="48">496 or less</text>
  <text class="fig-text" x="8" y="63">area 0.0228</text>
  <circle class="packets-dot" cx="82" cy="112" r="4"/>
  <line class="fig-line" x1="48" y1="160" x2="48" y2="164"/>
  <text class="fig-note" x="48" y="176" text-anchor="middle">−3</text>
  <line class="fig-line" x1="82" y1="160" x2="82" y2="164"/>
  <text class="fig-text" x="82" y="176" text-anchor="middle">−2</text>
  <line class="fig-line" x1="116" y1="160" x2="116" y2="164"/>
  <text class="fig-note" x="116" y="176" text-anchor="middle">−1</text>
  <line class="fig-line" x1="150" y1="160" x2="150" y2="164"/>
  <text class="fig-note" x="150" y="176" text-anchor="middle">0</text>
  <line class="fig-line" x1="184" y1="160" x2="184" y2="164"/>
  <text class="fig-note" x="184" y="176" text-anchor="middle">1</text>
  <line class="fig-line" x1="218" y1="160" x2="218" y2="164"/>
  <text class="fig-note" x="218" y="176" text-anchor="middle">2</text>
  <line class="fig-line" x1="252" y1="160" x2="252" y2="164"/>
  <text class="fig-note" x="252" y="176" text-anchor="middle">3</text>
  <line class="fig-line" x1="10" y1="160" x2="290" y2="160"/>
  <text class="fig-note" x="150" y="192" text-anchor="middle">z</text>
</svg>
```

```html figure=tails
<svg viewBox="0 0 300 318" role="img" aria-label="Three standard normal curves with the rejection region shaded at the 5 percent level. H1 less than: 5 percent on the left, below -1.645. H1 greater than: 5 percent on the right, above 1.645. H1 not equal: 2.5 percent on each side, beyond -1.96 and 1.96.">
  <style>.tails-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .tails-in { fill: var(--accent); fill-opacity: 0.6; } .tails-cut { stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">H1: less than</text>
  <path class="tails-in" d="M17 80 L17 79.9L18 79.9L19 79.9L20 79.8L21 79.8L22 79.8L23 79.8L24 79.8L25.1 79.8L26.1 79.7L27.1 79.7L28.1 79.7L29.1 79.7L30.1 79.6L31.1 79.6L32.1 79.6L33.1 79.5L34.1 79.5L35.1 79.4L36.1 79.4L37.1 79.3L38.1 79.3L39.2 79.2L40.2 79.2L41.2 79.1L42.2 79L43.2 79L44.2 78.9L45.2 78.8L46.2 78.7L47.2 78.6L48.2 78.5L49.2 78.4L50.2 78.3L51.2 78.2L52.2 78L53.3 77.9L54.3 77.7L55.3 77.6L56.3 77.4L57.3 77.2L58.3 77.1L59.3 76.9L60.3 76.7L61.3 76.5L62.3 76.2L63.3 76L64.3 75.7L65.3 75.5L66.3 75.2L67.4 74.9L68.4 74.6L69.4 74.3L70.4 74L71.4 73.6L72.4 73.3L73.4 72.9L74.4 72.5L75.4 72.1L76.4 71.7L77.4 71.3L78.4 70.8L79.4 70.4L80.4 69.9L81.5 69.4L82.5 68.9L83.5 68.3L84.5 67.8L85.5 67.2L86.5 66.6L87.5 66 L87.5 80 Z"/>
  <line class="tails-cut" x1="87.5" y1="54" x2="87.5" y2="84"/>
  <text class="fig-text" x="87.5" y="96" text-anchor="middle">−1.645</text>
  <text class="fig-text" x="45.5" y="66" text-anchor="middle">5%</text>
  <text class="fig-note" x="43.6" y="51" text-anchor="middle">reject</text>
  <path class="tails-curve" d="M17 79.9L18 79.9L19 79.9L20 79.8L21 79.8L22 79.8L23 79.8L24 79.8L25 79.8L26 79.7L27 79.7L28 79.7L29 79.7L30 79.6L31 79.6L32 79.6L33 79.5L34 79.5L35 79.4L36 79.4L37 79.4L38 79.3L39 79.2L40 79.2L41 79.1L42 79L43 79L44 78.9L45 78.8L46 78.7L47 78.6L48 78.5L49 78.4L50 78.3L51 78.2L52 78.1L53 77.9L54 77.8L55 77.6L56 77.5L57 77.3L58 77.1L59 76.9L60 76.7L61 76.5L62 76.3L63 76.1L64 75.8L65 75.6L66 75.3L67 75L68 74.7L69 74.4L70 74.1L71 73.8L72 73.4L73 73.1L74 72.7L75 72.3L76 71.9L77 71.5L78 71L79 70.6L80 70.1L81 69.6L82 69.1L83 68.6L84 68.1L85 67.5L86 66.9L87 66.3L88 65.7L89 65.1L90 64.5L91 63.8L92 63.2L93 62.5L94 61.8L95 61.1L96 60.3L97 59.6L98 58.8L99 58.1L100 57.3L101 56.5L102 55.7L103 54.9L104 54L105 53.2L106 52.4L107 51.5L108 50.7L109 49.8L110 49L111 48.1L112 47.2L113 46.4L114 45.5L115 44.7L116 43.8L117 43L118 42.1L119 41.3L120 40.5L121 39.6L122 38.8L123 38L124 37.3L125 36.5L126 35.8L127 35L128 34.3L129 33.6L130 33L131 32.3L132 31.7L133 31.1L134 30.6L135 30L136 29.5L137 29.1L138 28.6L139 28.2L140 27.8L141 27.5L142 27.2L143 26.9L144 26.7L145 26.5L146 26.3L147 26.2L148 26.1L149 26L150 26L151 26L152 26.1L153 26.2L154 26.3L155 26.5L156 26.7L157 26.9L158 27.2L159 27.5L160 27.8L161 28.2L162 28.6L163 29.1L164 29.5L165 30L166 30.6L167 31.1L168 31.7L169 32.3L170 33L171 33.6L172 34.3L173 35L174 35.8L175 36.5L176 37.3L177 38L178 38.8L179 39.6L180 40.5L181 41.3L182 42.1L183 43L184 43.8L185 44.7L186 45.5L187 46.4L188 47.2L189 48.1L190 49L191 49.8L192 50.7L193 51.5L194 52.4L195 53.2L196 54L197 54.9L198 55.7L199 56.5L200 57.3L201 58.1L202 58.8L203 59.6L204 60.3L205 61.1L206 61.8L207 62.5L208 63.2L209 63.8L210 64.5L211 65.1L212 65.7L213 66.3L214 66.9L215 67.5L216 68.1L217 68.6L218 69.1L219 69.6L220 70.1L221 70.6L222 71L223 71.5L224 71.9L225 72.3L226 72.7L227 73.1L228 73.4L229 73.8L230 74.1L231 74.4L232 74.7L233 75L234 75.3L235 75.6L236 75.8L237 76.1L238 76.3L239 76.5L240 76.7L241 76.9L242 77.1L243 77.3L244 77.5L245 77.6L246 77.8L247 77.9L248 78.1L249 78.2L250 78.3L251 78.4L252 78.5L253 78.6L254 78.7L255 78.8L256 78.9L257 79L258 79L259 79.1L260 79.2L261 79.2L262 79.3L263 79.4L264 79.4L265 79.4L266 79.5L267 79.5L268 79.6L269 79.6L270 79.6L271 79.7L272 79.7L273 79.7L274 79.7L275 79.8L276 79.8L277 79.8L278 79.8L279 79.8L280 79.8L281 79.9L282 79.9L283 79.9"/>
  <line class="fig-line" x1="12" y1="80" x2="288" y2="80"/>
  <line class="fig-line" x1="150" y1="80" x2="150" y2="84"/>
  <text class="fig-note" x="150" y="96" text-anchor="middle">0</text>
  <text class="fig-text" x="8" y="124">H1: greater than</text>
  <path class="tails-in" d="M212.5 188 L212.5 174L213.5 174.6L214.5 175.2L215.5 175.8L216.5 176.3L217.5 176.9L218.5 177.4L219.6 177.9L220.6 178.4L221.6 178.8L222.6 179.3L223.6 179.7L224.6 180.1L225.6 180.5L226.6 180.9L227.6 181.3L228.6 181.6L229.6 182L230.6 182.3L231.6 182.6L232.6 182.9L233.7 183.2L234.7 183.5L235.7 183.7L236.7 184L237.7 184.2L238.7 184.5L239.7 184.7L240.7 184.9L241.7 185.1L242.7 185.2L243.7 185.4L244.7 185.6L245.7 185.7L246.7 185.9L247.8 186L248.8 186.2L249.8 186.3L250.8 186.4L251.8 186.5L252.8 186.6L253.8 186.7L254.8 186.8L255.8 186.9L256.8 187L257.8 187L258.8 187.1L259.8 187.2L260.8 187.2L261.9 187.3L262.9 187.3L263.9 187.4L264.9 187.4L265.9 187.5L266.9 187.5L267.9 187.6L268.9 187.6L269.9 187.6L270.9 187.7L271.9 187.7L272.9 187.7L273.9 187.7L274.9 187.8L276 187.8L277 187.8L278 187.8L279 187.8L280 187.8L281 187.9L282 187.9L283 187.9 L283 188 Z"/>
  <line class="tails-cut" x1="212.5" y1="162" x2="212.5" y2="192"/>
  <text class="fig-text" x="212.5" y="204" text-anchor="middle">1.645</text>
  <text class="fig-text" x="254.5" y="174" text-anchor="middle">5%</text>
  <text class="fig-note" x="256.4" y="159" text-anchor="middle">reject</text>
  <path class="tails-curve" d="M17 187.9L18 187.9L19 187.9L20 187.8L21 187.8L22 187.8L23 187.8L24 187.8L25 187.8L26 187.7L27 187.7L28 187.7L29 187.7L30 187.6L31 187.6L32 187.6L33 187.5L34 187.5L35 187.4L36 187.4L37 187.4L38 187.3L39 187.2L40 187.2L41 187.1L42 187L43 187L44 186.9L45 186.8L46 186.7L47 186.6L48 186.5L49 186.4L50 186.3L51 186.2L52 186.1L53 185.9L54 185.8L55 185.6L56 185.5L57 185.3L58 185.1L59 184.9L60 184.7L61 184.5L62 184.3L63 184.1L64 183.8L65 183.6L66 183.3L67 183L68 182.7L69 182.4L70 182.1L71 181.8L72 181.4L73 181.1L74 180.7L75 180.3L76 179.9L77 179.5L78 179L79 178.6L80 178.1L81 177.6L82 177.1L83 176.6L84 176.1L85 175.5L86 174.9L87 174.3L88 173.7L89 173.1L90 172.5L91 171.8L92 171.2L93 170.5L94 169.8L95 169.1L96 168.3L97 167.6L98 166.8L99 166.1L100 165.3L101 164.5L102 163.7L103 162.9L104 162L105 161.2L106 160.4L107 159.5L108 158.7L109 157.8L110 157L111 156.1L112 155.2L113 154.4L114 153.5L115 152.7L116 151.8L117 151L118 150.1L119 149.3L120 148.5L121 147.6L122 146.8L123 146L124 145.3L125 144.5L126 143.8L127 143L128 142.3L129 141.6L130 141L131 140.3L132 139.7L133 139.1L134 138.6L135 138L136 137.5L137 137.1L138 136.6L139 136.2L140 135.8L141 135.5L142 135.2L143 134.9L144 134.7L145 134.5L146 134.3L147 134.2L148 134.1L149 134L150 134L151 134L152 134.1L153 134.2L154 134.3L155 134.5L156 134.7L157 134.9L158 135.2L159 135.5L160 135.8L161 136.2L162 136.6L163 137.1L164 137.5L165 138L166 138.6L167 139.1L168 139.7L169 140.3L170 141L171 141.6L172 142.3L173 143L174 143.8L175 144.5L176 145.3L177 146L178 146.8L179 147.6L180 148.5L181 149.3L182 150.1L183 151L184 151.8L185 152.7L186 153.5L187 154.4L188 155.2L189 156.1L190 157L191 157.8L192 158.7L193 159.5L194 160.4L195 161.2L196 162L197 162.9L198 163.7L199 164.5L200 165.3L201 166.1L202 166.8L203 167.6L204 168.3L205 169.1L206 169.8L207 170.5L208 171.2L209 171.8L210 172.5L211 173.1L212 173.7L213 174.3L214 174.9L215 175.5L216 176.1L217 176.6L218 177.1L219 177.6L220 178.1L221 178.6L222 179L223 179.5L224 179.9L225 180.3L226 180.7L227 181.1L228 181.4L229 181.8L230 182.1L231 182.4L232 182.7L233 183L234 183.3L235 183.6L236 183.8L237 184.1L238 184.3L239 184.5L240 184.7L241 184.9L242 185.1L243 185.3L244 185.5L245 185.6L246 185.8L247 185.9L248 186.1L249 186.2L250 186.3L251 186.4L252 186.5L253 186.6L254 186.7L255 186.8L256 186.9L257 187L258 187L259 187.1L260 187.2L261 187.2L262 187.3L263 187.4L264 187.4L265 187.4L266 187.5L267 187.5L268 187.6L269 187.6L270 187.6L271 187.7L272 187.7L273 187.7L274 187.7L275 187.8L276 187.8L277 187.8L278 187.8L279 187.8L280 187.8L281 187.9L282 187.9L283 187.9"/>
  <line class="fig-line" x1="12" y1="188" x2="288" y2="188"/>
  <line class="fig-line" x1="150" y1="188" x2="150" y2="192"/>
  <text class="fig-note" x="150" y="204" text-anchor="middle">0</text>
  <text class="fig-text" x="8" y="232">H1: not equal</text>
  <path class="tails-in" d="M17 296 L17 295.9L18 295.9L19 295.9L20 295.8L21 295.8L22 295.8L23.1 295.8L24.1 295.8L25.1 295.8L26.1 295.7L27.1 295.7L28.1 295.7L29.1 295.7L30.1 295.6L31.1 295.6L32.1 295.6L33.1 295.5L34.2 295.5L35.2 295.4L36.2 295.4L37.2 295.3L38.2 295.3L39.2 295.2L40.2 295.2L41.2 295.1L42.2 295L43.2 295L44.2 294.9L45.3 294.8L46.3 294.7L47.3 294.6L48.3 294.5L49.3 294.4L50.3 294.3L51.3 294.1L52.3 294L53.3 293.9L54.3 293.7L55.3 293.6L56.4 293.4L57.4 293.2L58.4 293.1L59.4 292.9L60.4 292.7L61.4 292.4L62.4 292.2L63.4 292L64.4 291.7L65.4 291.5L66.4 291.2L67.4 290.9L68.5 290.6L69.5 290.3L70.5 290L71.5 289.6L72.5 289.3L73.5 288.9L74.5 288.5L75.5 288.1 L75.5 296 Z"/>
  <line class="tails-cut" x1="75.5" y1="270" x2="75.5" y2="300"/>
  <text class="fig-text" x="75.5" y="312" text-anchor="middle">−1.96</text>
  <text class="fig-text" x="45.5" y="282" text-anchor="middle">2.5%</text>
  <text class="fig-note" x="43.6" y="267" text-anchor="middle">reject</text>
  <path class="tails-in" d="M224.5 296 L224.5 288.1L225.5 288.5L226.5 288.9L227.5 289.3L228.5 289.6L229.5 290L230.5 290.3L231.5 290.6L232.6 290.9L233.6 291.2L234.6 291.5L235.6 291.7L236.6 292L237.6 292.2L238.6 292.4L239.6 292.7L240.6 292.9L241.6 293.1L242.6 293.2L243.6 293.4L244.7 293.6L245.7 293.7L246.7 293.9L247.7 294L248.7 294.1L249.7 294.3L250.7 294.4L251.7 294.5L252.7 294.6L253.7 294.7L254.7 294.8L255.8 294.9L256.8 295L257.8 295L258.8 295.1L259.8 295.2L260.8 295.2L261.8 295.3L262.8 295.3L263.8 295.4L264.8 295.4L265.8 295.5L266.9 295.5L267.9 295.6L268.9 295.6L269.9 295.6L270.9 295.7L271.9 295.7L272.9 295.7L273.9 295.7L274.9 295.8L275.9 295.8L276.9 295.8L278 295.8L279 295.8L280 295.8L281 295.9L282 295.9L283 295.9 L283 296 Z"/>
  <line class="tails-cut" x1="224.5" y1="270" x2="224.5" y2="300"/>
  <text class="fig-text" x="224.5" y="312" text-anchor="middle">1.96</text>
  <text class="fig-text" x="254.5" y="282" text-anchor="middle">2.5%</text>
  <text class="fig-note" x="256.4" y="267" text-anchor="middle">reject</text>
  <path class="tails-curve" d="M17 295.9L18 295.9L19 295.9L20 295.8L21 295.8L22 295.8L23 295.8L24 295.8L25 295.8L26 295.7L27 295.7L28 295.7L29 295.7L30 295.6L31 295.6L32 295.6L33 295.5L34 295.5L35 295.4L36 295.4L37 295.4L38 295.3L39 295.2L40 295.2L41 295.1L42 295L43 295L44 294.9L45 294.8L46 294.7L47 294.6L48 294.5L49 294.4L50 294.3L51 294.2L52 294.1L53 293.9L54 293.8L55 293.6L56 293.5L57 293.3L58 293.1L59 292.9L60 292.7L61 292.5L62 292.3L63 292.1L64 291.8L65 291.6L66 291.3L67 291L68 290.7L69 290.4L70 290.1L71 289.8L72 289.4L73 289.1L74 288.7L75 288.3L76 287.9L77 287.5L78 287L79 286.6L80 286.1L81 285.6L82 285.1L83 284.6L84 284.1L85 283.5L86 282.9L87 282.3L88 281.7L89 281.1L90 280.5L91 279.8L92 279.2L93 278.5L94 277.8L95 277.1L96 276.3L97 275.6L98 274.8L99 274.1L100 273.3L101 272.5L102 271.7L103 270.9L104 270L105 269.2L106 268.4L107 267.5L108 266.7L109 265.8L110 265L111 264.1L112 263.2L113 262.4L114 261.5L115 260.7L116 259.8L117 259L118 258.1L119 257.3L120 256.5L121 255.6L122 254.8L123 254L124 253.3L125 252.5L126 251.8L127 251L128 250.3L129 249.6L130 249L131 248.3L132 247.7L133 247.1L134 246.6L135 246L136 245.5L137 245.1L138 244.6L139 244.2L140 243.8L141 243.5L142 243.2L143 242.9L144 242.7L145 242.5L146 242.3L147 242.2L148 242.1L149 242L150 242L151 242L152 242.1L153 242.2L154 242.3L155 242.5L156 242.7L157 242.9L158 243.2L159 243.5L160 243.8L161 244.2L162 244.6L163 245.1L164 245.5L165 246L166 246.6L167 247.1L168 247.7L169 248.3L170 249L171 249.6L172 250.3L173 251L174 251.8L175 252.5L176 253.3L177 254L178 254.8L179 255.6L180 256.5L181 257.3L182 258.1L183 259L184 259.8L185 260.7L186 261.5L187 262.4L188 263.2L189 264.1L190 265L191 265.8L192 266.7L193 267.5L194 268.4L195 269.2L196 270L197 270.9L198 271.7L199 272.5L200 273.3L201 274.1L202 274.8L203 275.6L204 276.3L205 277.1L206 277.8L207 278.5L208 279.2L209 279.8L210 280.5L211 281.1L212 281.7L213 282.3L214 282.9L215 283.5L216 284.1L217 284.6L218 285.1L219 285.6L220 286.1L221 286.6L222 287L223 287.5L224 287.9L225 288.3L226 288.7L227 289.1L228 289.4L229 289.8L230 290.1L231 290.4L232 290.7L233 291L234 291.3L235 291.6L236 291.8L237 292.1L238 292.3L239 292.5L240 292.7L241 292.9L242 293.1L243 293.3L244 293.5L245 293.6L246 293.8L247 293.9L248 294.1L249 294.2L250 294.3L251 294.4L252 294.5L253 294.6L254 294.7L255 294.8L256 294.9L257 295L258 295L259 295.1L260 295.2L261 295.2L262 295.3L263 295.4L264 295.4L265 295.4L266 295.5L267 295.5L268 295.6L269 295.6L270 295.6L271 295.7L272 295.7L273 295.7L274 295.7L275 295.8L276 295.8L277 295.8L278 295.8L279 295.8L280 295.8L281 295.9L282 295.9L283 295.9"/>
  <line class="fig-line" x1="12" y1="296" x2="288" y2="296"/>
  <line class="fig-line" x1="150" y1="296" x2="150" y2="300"/>
  <text class="fig-note" x="150" y="312" text-anchor="middle">0</text>
</svg>
```

```html figure=pvalue
<svg viewBox="0 0 300 256" role="img" aria-label="The left tail of the standard normal curve, drawn twice on the same scale. Above, the area 0.05 to the left of the critical value -1.645. Below, the smaller area 0.0228 to the left of the observed z, -2.">
  <style>.pvalue-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .pvalue-level { fill: var(--accent); fill-opacity: 0.25; } .pvalue-p { fill: var(--accent); fill-opacity: 0.8; } .pvalue-cut { stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="pvalue-level" d="M20 100 L20 99.5L21 99.5L22 99.4L23 99.4L24 99.4L25 99.4L26 99.4L27 99.4L28 99.3L29 99.3L30 99.3L31 99.3L32 99.2L33 99.2L34 99.2L35 99.2L36 99.1L37.1 99.1L38.1 99.1L39.1 99L40.1 99L41.1 99L42.1 99L43.1 98.9L44.1 98.9L45.1 98.9L46.1 98.8L47.1 98.8L48.1 98.7L49.1 98.7L50.1 98.7L51.1 98.6L52.1 98.6L53.1 98.5L54.1 98.5L55.1 98.5L56.1 98.4L57.1 98.4L58.1 98.3L59.1 98.3L60.1 98.2L61.1 98.2L62.1 98.1L63.1 98L64.1 98L65.1 97.9L66.1 97.9L67.1 97.8L68.1 97.7L69.2 97.7L70.2 97.6L71.2 97.5L72.2 97.5L73.2 97.4L74.2 97.3L75.2 97.3L76.2 97.2L77.2 97.1L78.2 97L79.2 96.9L80.2 96.9L81.2 96.8L82.2 96.7L83.2 96.6L84.2 96.5L85.2 96.4L86.2 96.3L87.2 96.2L88.2 96.1L89.2 96L90.2 95.9L91.2 95.8L92.2 95.7L93.2 95.6L94.2 95.5L95.2 95.3L96.2 95.2L97.2 95.1L98.2 95L99.2 94.8L100.2 94.7L101.3 94.6L102.3 94.4L103.3 94.3L104.3 94.2L105.3 94L106.3 93.9L107.3 93.7L108.3 93.6L109.3 93.4L110.3 93.2L111.3 93.1L112.3 92.9L113.3 92.7L114.3 92.6L115.3 92.4L116.3 92.2L117.3 92L118.3 91.8L119.3 91.6L120.3 91.4L121.3 91.2L122.3 91L123.3 90.8L124.3 90.6L125.3 90.4L126.3 90.2L127.3 90L128.3 89.7L129.3 89.5L130.3 89.3L131.3 89L132.3 88.8L133.4 88.5L134.4 88.3L135.4 88L136.4 87.8L137.4 87.5L138.4 87.3L139.4 87L140.4 86.7L141.4 86.4L142.4 86.1L143.4 85.8L144.4 85.5L145.4 85.2L146.4 84.9L147.4 84.6L148.4 84.3L149.4 84L150.4 83.7L151.4 83.3L152.4 83L153.4 82.7L154.4 82.3L155.4 82L156.4 81.6L157.4 81.3L158.4 80.9L159.4 80.5L160.4 80.2L161.4 79.8L162.4 79.4L163.4 79L164.4 78.6L165.5 78.2L166.5 77.8L167.5 77.4L168.5 77L169.5 76.5L170.5 76.1L171.5 75.7L172.5 75.2L173.5 74.8L174.5 74.4L175.5 73.9L176.5 73.4L177.5 73L178.5 72.5L179.5 72L180.5 71.5L181.5 71.1L182.5 70.6L183.5 70.1L184.5 69.6L185.5 69.1 L185.5 100 Z"/>
  <path class="pvalue-curve" d="M20 99.5L21 99.5L22 99.4L23 99.4L24 99.4L25 99.4L26 99.4L27 99.3L28 99.3L29 99.3L30.1 99.3L31.1 99.3L32.1 99.2L33.1 99.2L34.1 99.2L35.1 99.2L36.1 99.1L37.1 99.1L38.1 99.1L39.1 99L40.1 99L41.1 99L42.1 99L43.1 98.9L44.1 98.9L45.1 98.9L46.1 98.8L47.1 98.8L48.1 98.7L49.1 98.7L50.2 98.7L51.2 98.6L52.2 98.6L53.2 98.5L54.2 98.5L55.2 98.4L56.2 98.4L57.2 98.4L58.2 98.3L59.2 98.3L60.2 98.2L61.2 98.2L62.2 98.1L63.2 98L64.2 98L65.2 97.9L66.2 97.9L67.2 97.8L68.2 97.7L69.3 97.7L70.3 97.6L71.3 97.5L72.3 97.5L73.3 97.4L74.3 97.3L75.3 97.3L76.3 97.2L77.3 97.1L78.3 97L79.3 96.9L80.3 96.8L81.3 96.8L82.3 96.7L83.3 96.6L84.3 96.5L85.3 96.4L86.3 96.3L87.3 96.2L88.4 96.1L89.4 96L90.4 95.9L91.4 95.8L92.4 95.7L93.4 95.6L94.4 95.4L95.4 95.3L96.4 95.2L97.4 95.1L98.4 94.9L99.4 94.8L100.4 94.7L101.4 94.6L102.4 94.4L103.4 94.3L104.4 94.1L105.4 94L106.4 93.8L107.4 93.7L108.5 93.5L109.5 93.4L110.5 93.2L111.5 93L112.5 92.9L113.5 92.7L114.5 92.5L115.5 92.3L116.5 92.2L117.5 92L118.5 91.8L119.5 91.6L120.5 91.4L121.5 91.2L122.5 91L123.5 90.8L124.5 90.6L125.5 90.4L126.5 90.1L127.6 89.9L128.6 89.7L129.6 89.5L130.6 89.2L131.6 89L132.6 88.7L133.6 88.5L134.6 88.2L135.6 88L136.6 87.7L137.6 87.5L138.6 87.2L139.6 86.9L140.6 86.6L141.6 86.3L142.6 86.1L143.6 85.8L144.6 85.5L145.6 85.2L146.6 84.9L147.7 84.5L148.7 84.2L149.7 83.9L150.7 83.6L151.7 83.3L152.7 82.9L153.7 82.6L154.7 82.2L155.7 81.9L156.7 81.5L157.7 81.2L158.7 80.8L159.7 80.4L160.7 80L161.7 79.7L162.7 79.3L163.7 78.9L164.7 78.5L165.7 78.1L166.8 77.7L167.8 77.3L168.8 76.8L169.8 76.4L170.8 76L171.8 75.5L172.8 75.1L173.8 74.7L174.8 74.2L175.8 73.8L176.8 73.3L177.8 72.8L178.8 72.4L179.8 71.9L180.8 71.4L181.8 70.9L182.8 70.4L183.8 69.9L184.8 69.4L185.9 68.9L186.9 68.4L187.9 67.9L188.9 67.3L189.9 66.8L190.9 66.3L191.9 65.7L192.9 65.2L193.9 64.6L194.9 64.1L195.9 63.5L196.9 62.9L197.9 62.4L198.9 61.8L199.9 61.2L200.9 60.6L201.9 60L202.9 59.4L203.9 58.8L204.9 58.2L206 57.6L207 57L208 56.4L209 55.7L210 55.1L211 54.5L212 53.8L213 53.2L214 52.5L215 51.9"/>
  <line class="fig-line" x1="12" y1="100" x2="250" y2="100"/>
  <line class="pvalue-cut" x1="185.5" y1="69.1" x2="185.5" y2="104"/>
  <text class="fig-text" x="185.5" y="116" text-anchor="middle">−1.645</text>
  <text class="fig-text" x="12" y="38">level: area 0.05</text>
  <text class="fig-note" x="185.5" y="130" text-anchor="middle">critical value</text>
  <line class="fig-line" x1="50" y1="100" x2="50" y2="104"/>
  <text class="fig-note" x="50" y="116" text-anchor="middle">−3</text>
  <path class="pvalue-p" d="M20 218 L20 217.5L21 217.5L22 217.4L23 217.4L24 217.4L25 217.4L26 217.4L27.1 217.3L28.1 217.3L29.1 217.3L30.1 217.3L31.1 217.3L32.1 217.2L33.1 217.2L34.1 217.2L35.1 217.2L36.1 217.1L37.1 217.1L38.1 217.1L39.1 217L40.2 217L41.2 217L42.2 217L43.2 216.9L44.2 216.9L45.2 216.9L46.2 216.8L47.2 216.8L48.2 216.7L49.2 216.7L50.2 216.7L51.2 216.6L52.2 216.6L53.3 216.5L54.3 216.5L55.3 216.4L56.3 216.4L57.3 216.3L58.3 216.3L59.3 216.3L60.3 216.2L61.3 216.1L62.3 216.1L63.3 216L64.3 216L65.3 215.9L66.4 215.9L67.4 215.8L68.4 215.7L69.4 215.7L70.4 215.6L71.4 215.5L72.4 215.5L73.4 215.4L74.4 215.3L75.4 215.2L76.4 215.2L77.4 215.1L78.4 215L79.5 214.9L80.5 214.8L81.5 214.7L82.5 214.7L83.5 214.6L84.5 214.5L85.5 214.4L86.5 214.3L87.5 214.2L88.5 214.1L89.5 214L90.5 213.9L91.6 213.8L92.6 213.6L93.6 213.5L94.6 213.4L95.6 213.3L96.6 213.2L97.6 213L98.6 212.9L99.6 212.8L100.6 212.7L101.6 212.5L102.6 212.4L103.6 212.2L104.7 212.1L105.7 212L106.7 211.8L107.7 211.6L108.7 211.5L109.7 211.3L110.7 211.2L111.7 211L112.7 210.8L113.7 210.7L114.7 210.5L115.7 210.3L116.7 210.1L117.8 209.9L118.8 209.7L119.8 209.5L120.8 209.3L121.8 209.1L122.8 208.9L123.8 208.7L124.8 208.5L125.8 208.3L126.8 208.1L127.8 207.9L128.8 207.6L129.8 207.4L130.9 207.2L131.9 206.9L132.9 206.7L133.9 206.4L134.9 206.2L135.9 205.9L136.9 205.6L137.9 205.4L138.9 205.1L139.9 204.8L140.9 204.5L141.9 204.3L142.9 204L144 203.7L145 203.4L146 203.1L147 202.8L148 202.4L149 202.1L150 201.8 L150 218 Z"/>
  <path class="pvalue-curve" d="M20 217.5L21 217.5L22 217.4L23 217.4L24 217.4L25 217.4L26 217.4L27 217.3L28 217.3L29 217.3L30.1 217.3L31.1 217.3L32.1 217.2L33.1 217.2L34.1 217.2L35.1 217.2L36.1 217.1L37.1 217.1L38.1 217.1L39.1 217L40.1 217L41.1 217L42.1 217L43.1 216.9L44.1 216.9L45.1 216.9L46.1 216.8L47.1 216.8L48.1 216.7L49.1 216.7L50.2 216.7L51.2 216.6L52.2 216.6L53.2 216.5L54.2 216.5L55.2 216.4L56.2 216.4L57.2 216.4L58.2 216.3L59.2 216.3L60.2 216.2L61.2 216.2L62.2 216.1L63.2 216L64.2 216L65.2 215.9L66.2 215.9L67.2 215.8L68.2 215.7L69.3 215.7L70.3 215.6L71.3 215.5L72.3 215.5L73.3 215.4L74.3 215.3L75.3 215.3L76.3 215.2L77.3 215.1L78.3 215L79.3 214.9L80.3 214.8L81.3 214.8L82.3 214.7L83.3 214.6L84.3 214.5L85.3 214.4L86.3 214.3L87.3 214.2L88.4 214.1L89.4 214L90.4 213.9L91.4 213.8L92.4 213.7L93.4 213.6L94.4 213.4L95.4 213.3L96.4 213.2L97.4 213.1L98.4 212.9L99.4 212.8L100.4 212.7L101.4 212.6L102.4 212.4L103.4 212.3L104.4 212.1L105.4 212L106.4 211.8L107.4 211.7L108.5 211.5L109.5 211.4L110.5 211.2L111.5 211L112.5 210.9L113.5 210.7L114.5 210.5L115.5 210.3L116.5 210.2L117.5 210L118.5 209.8L119.5 209.6L120.5 209.4L121.5 209.2L122.5 209L123.5 208.8L124.5 208.6L125.5 208.4L126.5 208.1L127.6 207.9L128.6 207.7L129.6 207.5L130.6 207.2L131.6 207L132.6 206.7L133.6 206.5L134.6 206.2L135.6 206L136.6 205.7L137.6 205.5L138.6 205.2L139.6 204.9L140.6 204.6L141.6 204.3L142.6 204.1L143.6 203.8L144.6 203.5L145.6 203.2L146.6 202.9L147.7 202.5L148.7 202.2L149.7 201.9L150.7 201.6L151.7 201.3L152.7 200.9L153.7 200.6L154.7 200.2L155.7 199.9L156.7 199.5L157.7 199.2L158.7 198.8L159.7 198.4L160.7 198L161.7 197.7L162.7 197.3L163.7 196.9L164.7 196.5L165.7 196.1L166.8 195.7L167.8 195.3L168.8 194.8L169.8 194.4L170.8 194L171.8 193.5L172.8 193.1L173.8 192.7L174.8 192.2L175.8 191.8L176.8 191.3L177.8 190.8L178.8 190.4L179.8 189.9L180.8 189.4L181.8 188.9L182.8 188.4L183.8 187.9L184.8 187.4L185.9 186.9L186.9 186.4L187.9 185.9L188.9 185.3L189.9 184.8L190.9 184.3L191.9 183.7L192.9 183.2L193.9 182.6L194.9 182.1L195.9 181.5L196.9 180.9L197.9 180.4L198.9 179.8L199.9 179.2L200.9 178.6L201.9 178L202.9 177.4L203.9 176.8L204.9 176.2L206 175.6L207 175L208 174.4L209 173.7L210 173.1L211 172.5L212 171.8L213 171.2L214 170.5L215 169.9"/>
  <line class="fig-line" x1="12" y1="218" x2="250" y2="218"/>
  <line class="pvalue-cut" x1="150" y1="201.8" x2="150" y2="222"/>
  <text class="fig-text" x="150" y="234" text-anchor="middle">−2</text>
  <text class="fig-text" x="12" y="156">p value: area 0.0228</text>
  <text class="fig-note" x="150" y="248" text-anchor="middle">our z</text>
  <line class="fig-line" x1="50" y1="218" x2="50" y2="222"/>
  <text class="fig-note" x="50" y="234" text-anchor="middle">−3</text>
</svg>
```

```html figure=errors
<svg viewBox="0 0 300 272" role="img" aria-label="Two normal curves of the sample mean with one cut at 496.71 grams. Above, the true mean is 500: the part below the cut, 0.05, is a type I error. Below, the true mean is 495: the part above the cut, 0.196, is a type II error.">
  <style>.errors-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .errors-one { fill: var(--accent); fill-opacity: 0.8; } .errors-two { fill: var(--accent); fill-opacity: 0.3; } .errors-cut { stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; }</style>
  <text class="fig-note" x="127.8" y="14" text-anchor="end">reject</text>
  <text class="fig-note" x="147.8" y="14">do not reject</text>
  <path class="errors-one" d="M80.2 112 L80.2 111.8L81.3 111.8L82.3 111.8L83.3 111.8L84.3 111.8L85.3 111.7L86.3 111.7L87.3 111.7L88.3 111.6L89.3 111.6L90.3 111.5L91.3 111.5L92.4 111.4L93.4 111.4L94.4 111.3L95.4 111.2L96.4 111.1L97.4 111.1L98.4 111L99.4 110.9L100.4 110.8L101.4 110.6L102.4 110.5L103.5 110.4L104.5 110.2L105.5 110L106.5 109.9L107.5 109.7L108.5 109.5L109.5 109.3L110.5 109L111.5 108.8L112.5 108.5L113.5 108.2L114.6 107.9L115.6 107.6L116.6 107.2L117.6 106.8L118.6 106.4L119.6 106L120.6 105.6L121.6 105.1L122.6 104.6L123.6 104.1L124.6 103.5L125.7 102.9L126.7 102.3L127.7 101.7L128.7 101L129.7 100.3L130.7 99.5L131.7 98.8L132.7 97.9L133.7 97.1L134.7 96.2L135.7 95.3L136.8 94.4L137.8 93.4 L137.8 112 Z"/>
  <path class="errors-curve" d="M80.2 111.8L81.3 111.8L82.3 111.8L83.3 111.8L84.3 111.8L85.3 111.7L86.3 111.7L87.3 111.7L88.3 111.6L89.3 111.6L90.3 111.5L91.3 111.5L92.3 111.4L93.3 111.4L94.3 111.3L95.3 111.2L96.3 111.2L97.3 111.1L98.3 111L99.3 110.9L100.3 110.8L101.3 110.7L102.3 110.5L103.3 110.4L104.3 110.2L105.3 110.1L106.3 109.9L107.3 109.7L108.3 109.5L109.3 109.3L110.3 109.1L111.3 108.8L112.3 108.6L113.3 108.3L114.3 108L115.3 107.6L116.3 107.3L117.3 106.9L118.3 106.5L119.3 106.1L120.3 105.7L121.4 105.2L122.4 104.7L123.4 104.2L124.4 103.7L125.4 103.1L126.4 102.5L127.4 101.9L128.4 101.2L129.4 100.5L130.4 99.8L131.4 99L132.4 98.2L133.4 97.4L134.4 96.5L135.4 95.6L136.4 94.7L137.4 93.7L138.4 92.8L139.4 91.7L140.4 90.7L141.4 89.6L142.4 88.5L143.4 87.3L144.4 86.1L145.4 84.9L146.4 83.7L147.4 82.4L148.4 81.1L149.4 79.8L150.4 78.5L151.4 77.1L152.4 75.8L153.4 74.4L154.4 73L155.4 71.6L156.4 70.2L157.4 68.8L158.4 67.4L159.4 65.9L160.4 64.5L161.5 63.1L162.5 61.8L163.5 60.4L164.5 59L165.5 57.7L166.5 56.4L167.5 55.1L168.5 53.9L169.5 52.7L170.5 51.5L171.5 50.4L172.5 49.3L173.5 48.2L174.5 47.2L175.5 46.3L176.5 45.4L177.5 44.6L178.5 43.8L179.5 43.1L180.5 42.5L181.5 41.9L182.5 41.4L183.5 41L184.5 40.7L185.5 40.4L186.5 40.2L187.5 40.1L188.5 40L189.5 40L190.5 40.1L191.5 40.3L192.5 40.5L193.5 40.9L194.5 41.2L195.5 41.7L196.5 42.2L197.5 42.8L198.5 43.5L199.5 44.2L200.5 45L201.6 45.9L202.6 46.8L203.6 47.8L204.6 48.8L205.6 49.8L206.6 51L207.6 52.1L208.6 53.3L209.6 54.5L210.6 55.8L211.6 57.1L212.6 58.4L213.6 59.8L214.6 61.1L215.6 62.5L216.6 63.9L217.6 65.3L218.6 66.7L219.6 68.1L220.6 69.5L221.6 70.9L222.6 72.3L223.6 73.7L224.6 75.1L225.6 76.5L226.6 77.8L227.6 79.2L228.6 80.5L229.6 81.8L230.6 83.1L231.6 84.3L232.6 85.6L233.6 86.8L234.6 87.9L235.6 89.1L236.6 90.2L237.6 91.2L238.6 92.3L239.6 93.3L240.6 94.3L241.7 95.2L242.7 96.1L243.7 97L244.7 97.8L245.7 98.6L246.7 99.4L247.7 100.2L248.7 100.9L249.7 101.6L250.7 102.2L251.7 102.8L252.7 103.4L253.7 104L254.7 104.5L255.7 105L256.7 105.5L257.7 105.9L258.7 106.4L259.7 106.8L260.7 107.1L261.7 107.5L262.7 107.8L263.7 108.1L264.7 108.4L265.7 108.7L266.7 109L267.7 109.2L268.7 109.4L269.7 109.6L270.7 109.8L271.7 110L272.7 110.2L273.7 110.3L274.7 110.5L275.7 110.6L276.7 110.7L277.7 110.8L278.7 110.9L279.7 111L280.7 111.1L281.8 111.2"/>
  <line class="fig-line" x1="12" y1="112" x2="288" y2="112"/>
  <line class="fig-line" x1="188.8" y1="112" x2="188.8" y2="116"/>
  <text class="fig-note" x="188.8" y="128" text-anchor="middle">500</text>
  <line class="fig-line" x1="111.2" y1="112" x2="111.2" y2="116"/>
  <text class="fig-note" x="111.2" y="128" text-anchor="middle">495</text>
  <path class="errors-two" d="M137.8 230 L137.8 180L138.8 181.5L139.8 182.9L140.8 184.3L141.8 185.7L142.8 187.1L143.8 188.6L144.8 190L145.9 191.4L146.9 192.8L147.9 194.2L148.9 195.6L149.9 196.9L150.9 198.2L151.9 199.6L152.9 200.9L154 202.1L155 203.4L156 204.6L157 205.8L158 206.9L159 208L160 209.1L161 210.2L162.1 211.2L163.1 212.2L164.1 213.1L165.1 214.1L166.1 215L167.1 215.8L168.1 216.6L169.1 217.4L170.2 218.2L171.2 218.9L172.2 219.6L173.2 220.2L174.2 220.8L175.2 221.4L176.2 222L177.2 222.5L178.2 223L179.3 223.5L180.3 224L181.3 224.4L182.3 224.8L183.3 225.2L184.3 225.5L185.3 225.9L186.3 226.2L187.4 226.5L188.4 226.7L189.4 227L190.4 227.2L191.4 227.5L192.4 227.7L193.4 227.9L194.4 228L195.5 228.2L196.5 228.4L197.5 228.5L198.5 228.6L199.5 228.7L200.5 228.9L201.5 229L202.5 229.1L203.6 229.1L204.6 229.2L205.6 229.3L206.6 229.4L207.6 229.4L208.6 229.5L209.6 229.5L210.6 229.6L211.7 229.6L212.7 229.7L213.7 229.7L214.7 229.7L215.7 229.8L216.7 229.8L217.7 229.8L218.7 229.8L219.8 229.8 L219.8 230 Z"/>
  <path class="errors-curve" d="M18.2 229.2L19.3 229.1L20.3 229L21.3 228.9L22.3 228.8L23.3 228.7L24.3 228.6L25.3 228.5L26.3 228.3L27.3 228.2L28.3 228L29.3 227.8L30.3 227.6L31.3 227.4L32.3 227.2L33.3 227L34.3 226.7L35.3 226.4L36.3 226.1L37.3 225.8L38.3 225.5L39.3 225.1L40.3 224.8L41.3 224.4L42.3 223.9L43.3 223.5L44.3 223L45.3 222.5L46.3 222L47.3 221.4L48.3 220.8L49.3 220.2L50.3 219.6L51.3 218.9L52.3 218.2L53.3 217.4L54.3 216.6L55.3 215.8L56.3 215L57.3 214.1L58.3 213.2L59.4 212.3L60.4 211.3L61.4 210.3L62.4 209.2L63.4 208.2L64.4 207.1L65.4 205.9L66.4 204.8L67.4 203.6L68.4 202.3L69.4 201.1L70.4 199.8L71.4 198.5L72.4 197.2L73.4 195.8L74.4 194.5L75.4 193.1L76.4 191.7L77.4 190.3L78.4 188.9L79.4 187.5L80.4 186.1L81.4 184.7L82.4 183.3L83.4 181.9L84.4 180.5L85.4 179.1L86.4 177.8L87.4 176.4L88.4 175.1L89.4 173.8L90.4 172.5L91.4 171.3L92.4 170.1L93.4 169L94.4 167.8L95.4 166.8L96.4 165.8L97.4 164.8L98.4 163.9L99.5 163L100.5 162.2L101.5 161.5L102.5 160.8L103.5 160.2L104.5 159.7L105.5 159.2L106.5 158.9L107.5 158.5L108.5 158.3L109.5 158.1L110.5 158L111.5 158L112.5 158.1L113.5 158.2L114.5 158.4L115.5 158.7L116.5 159L117.5 159.4L118.5 159.9L119.5 160.5L120.5 161.1L121.5 161.8L122.5 162.6L123.5 163.4L124.5 164.3L125.5 165.2L126.5 166.2L127.5 167.3L128.5 168.4L129.5 169.5L130.5 170.7L131.5 171.9L132.5 173.1L133.5 174.4L134.5 175.7L135.5 177L136.5 178.4L137.5 179.8L138.5 181.1L139.6 182.5L140.6 183.9L141.6 185.4L142.6 186.8L143.6 188.2L144.6 189.6L145.6 191L146.6 192.4L147.6 193.8L148.6 195.1L149.6 196.5L150.6 197.8L151.6 199.1L152.6 200.4L153.6 201.7L154.6 202.9L155.6 204.1L156.6 205.3L157.6 206.5L158.6 207.6L159.6 208.7L160.6 209.7L161.6 210.8L162.6 211.7L163.6 212.7L164.6 213.6L165.6 214.5L166.6 215.4L167.6 216.2L168.6 217L169.6 217.8L170.6 218.5L171.6 219.2L172.6 219.9L173.6 220.5L174.6 221.1L175.6 221.7L176.6 222.2L177.6 222.7L178.6 223.2L179.7 223.7L180.7 224.1L181.7 224.5L182.7 224.9L183.7 225.3L184.7 225.6L185.7 226L186.7 226.3L187.7 226.6L188.7 226.8L189.7 227.1L190.7 227.3L191.7 227.5L192.7 227.7L193.7 227.9L194.7 228.1L195.7 228.2L196.7 228.4L197.7 228.5L198.7 228.7L199.7 228.8L200.7 228.9L201.7 229L202.7 229.1L203.7 229.2L204.7 229.2L205.7 229.3L206.7 229.4L207.7 229.4L208.7 229.5L209.7 229.5L210.7 229.6L211.7 229.6L212.7 229.7L213.7 229.7L214.7 229.7L215.7 229.8L216.7 229.8L217.7 229.8L218.7 229.8L219.8 229.8"/>
  <line class="fig-line" x1="12" y1="230" x2="288" y2="230"/>
  <line class="fig-line" x1="188.8" y1="230" x2="188.8" y2="234"/>
  <text class="fig-note" x="188.8" y="246" text-anchor="middle">500</text>
  <line class="fig-line" x1="111.2" y1="230" x2="111.2" y2="234"/>
  <text class="fig-note" x="111.2" y="246" text-anchor="middle">495</text>
  <line class="errors-cut" x1="137.8" y1="20" x2="137.8" y2="250"/>
  <text class="fig-text" x="137.8" y="264" text-anchor="middle">496.71 grams</text>
  <text class="fig-text" x="8" y="56">true mean 500</text>
  <text class="fig-text" x="8" y="82">type I: 0.05</text>
  <line class="fig-line" x1="66" y1="88" x2="125.2" y2="107"/>
  <text class="fig-text" x="292" y="174" text-anchor="end">true mean 495</text>
  <text class="fig-text" x="292" y="200" text-anchor="end">type II: 0.196</text>
  <line class="fig-line" x1="222" y1="206" x2="151.6" y2="220"/>
</svg>
```

```html figure=agree
<svg viewBox="0 0 300 130" role="img" aria-label="The 95 percent interval from 500.22 to 519.78 minutes around the sample mean 510. The claim 495 lies outside it and is rejected at 5 percent, two-sided. The claim 505 lies inside it and is not rejected.">
  <style>.agree-in { fill: var(--accent); fill-opacity: 0.25; } .agree-mid { fill: var(--accent); } .agree-claim { fill: var(--bg); stroke: var(--fg); stroke-width: 2; }</style>
  <rect class="agree-in" x="83.9" y="48" width="166.3" height="22"/>
  <text class="fig-text" x="167" y="40" text-anchor="middle">95% interval</text>
  <text class="fig-note" x="83.9" y="40" text-anchor="middle">500.22</text>
  <text class="fig-note" x="250.1" y="40" text-anchor="middle">519.78</text>
  <line class="fig-line" x1="12" y1="70" x2="288" y2="70"/>
  <circle class="agree-mid" cx="167" cy="59" r="4"/>
  <line class="fig-line" x1="39.5" y1="70" x2="39.5" y2="92"/>
  <circle class="agree-claim" cx="39.5" cy="70" r="4"/>
  <text class="fig-note" x="39.5" y="106" text-anchor="middle">claim 495</text>
  <text class="fig-text" x="39.5" y="121" text-anchor="middle">reject</text>
  <line class="fig-line" x1="124.5" y1="70" x2="124.5" y2="92"/>
  <circle class="agree-claim" cx="124.5" cy="70" r="4"/>
  <text class="fig-note" x="124.5" y="106" text-anchor="middle">claim 505</text>
  <text class="fig-text" x="124.5" y="121" text-anchor="middle">do not reject</text>
</svg>
```
