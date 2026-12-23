---
title: "The sampling distribution of a proportion"
date: 2026-12-19
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "How the share in a sample behaves when you repeat the sample, and how to find probabilities for it."
---

A new drug cures 60% of patients. You pick 120 patients at random. What is the chance that at least half of those 120 are cured?

Each patient gives a yes or a no, not a number you can average. What comes out of the sample is a share, not a mean. But the question is the same one we asked for a [sampling distribution of a mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/): how far can the result of one sample land from the true value?

## Two proportions

A [proportion](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/) is a share between 0 and 1. When we say "60% are cured," we write 0.6 in the formulas.

A population has $N$ members, and $m$ of them have the characteristic we care about (graduated, in a union, cured). The **population proportion** is

$$
P = \frac{m}{N}
$$

This is also a probability: the chance that one member picked at random has the characteristic. For example, $N$ is everyone in a country and $m$ is the graduates among them. Nobody can ask everyone, so $P$ is usually unknown.

Now take a sample of $n$ members, and $x$ of them have the characteristic. The **sample proportion** is

$$
\hat p = \frac{x}{n}
$$

$\hat p$ is said "p hat." If 100 factory workers are in a sample and 30 of them are in a union, then $\hat p = \frac{30}{100} = 0.30$. That is a sample proportion, because the 100 are a sample.

$P$ is a fixed number of the population, a parameter. $\hat p$ changes from sample to sample, a statistic (the distinction was covered in [populations, samples and statistics](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/06-populations-samples-and-statistics/)). And $Q = 1 - P$ is the share of the population without the characteristic. It is always $1 - P$, never $P - 1$, which would be negative.

A note on letters: capital $P$ alone is the population proportion. $P(\dots)$ with a bracket means "probability of." The number $P$ is the same as the small $p$ in the [Bernoulli and binomial](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/) posts, and $Q$ is the small $q$ there. Some books write small $p$ for the sample proportion.

## Which number is which?

The clue is: whom is the number about?

| Words in the question | About | Letter |
| --- | --- | --- |
| "60% are cured by the drug" | all patients | $P$ |
| "the true share is .4" | everyone | $P$ |
| "in a sample of 120, 50% or more" | the 120 only | $\hat p$ |
| "30 of the 100 workers asked" | the 100 only | $\hat p$ |

The population proportion is stated as true, or claimed for all. The sample proportion stands beside a sample size, and usually the probability is asked about it.

## A proportion is a mean of 0s and 1s

Write 1 for a member who has the characteristic and 0 for one who does not. Five patients: 1, 0, 1, 1, 0. Their sum is 3, the number cured. Their mean is $\frac{3}{5} = 0.6$, the share cured. So $\hat p$ is a sample mean $\bar x$ of 0s and 1s, and everything we know about sample means applies to it.

One draw from a population of 0s and 1s follows a [Bernoulli distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/): mean $P$, variance $PQ$, standard deviation $\sqrt{PQ}$.

We already know two rules for the [sampling distribution of a mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/): $\mu_{\bar x} = \mu$ and $\sigma_{\bar x} = \frac{\sigma}{\sqrt{n}}$. Put $\mu = P$ and $\sigma = \sqrt{PQ}$ into them:

$$
\mu_{\hat p} = P, \quad
\sigma_{\hat p} = \sqrt{\frac{PQ}{n}}
$$

$\sigma_{\hat p}$ is the **standard error of the proportion**. It tells you how much $\hat p$ varies from one random sample to the next.

These rules need a random sample. The standard error also needs independent draws, or a sample that is under 5% of the population (the [5% rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/03-probabilities-for-a-sample-mean/)). When those conditions hold, both rules are true for every $n$.

Notice that no separate $\sigma$ has to be given in the question: $P$ alone fixes the spread. The product $PQ$ is largest when $P = 0.5$ (where $PQ = 0.25$), so for a given $n$ the standard error is at most $\frac{0.5}{\sqrt{n}}$. With $n = 100$: the standard error is 0.05 at $P = 0.5$, 0.046 at $P = 0.3$, 0.03 at $P = 0.1$, and 0.014 at $P = 0.02$.

### Sampling from a small population

When the sample is drawn without replacement and $\frac{n}{N} \ge 0.05$, multiply by the same [finite population correction factor](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/03-probabilities-for-a-sample-mean/) used for a mean:

$$
\sigma_{\hat p}
= \sqrt{\frac{N - n}{N - 1}}
  \sqrt{\frac{PQ}{n}}
$$

If the population size is not given, or is huge compared to the sample, leave the correction factor out.

## When the shape is close to normal

The [central limit theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/02-the-central-limit-theorem/) says that the sampling distribution of a mean is close to normal for large $n$ with independent draws. Since $\hat p$ is a mean of 0s and 1s, the same result holds: $\hat p$ is approximately normal with mean $P$ and standard deviation $\sqrt{\frac{PQ}{n}}$.

But how large must $n$ be? The familiar rule [$n \ge 30$](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/02-the-central-limit-theorem/) is not enough here. A population of 0s and 1s with $P$ near 0 or 1 is [very lopsided](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/02-the-central-limit-theorem/). Take $n = 100$ and $P = 0.02$: then $nP = 2$, and about 13 samples in 100 have $\hat p = 0$ exactly ($0.98^{100} \approx 0.133$). That is not a bell, even though $100 \ge 30$.

The rule of thumb for a proportion is:

$$
nP \ge 15 \quad \text{and} \quad nQ \ge 15
$$

$nP$ is the expected number in the sample with the characteristic, and $nQ$ is the expected number without. Both must be large enough for the normal curve to fit well. The table below shows what this means in practice.

| $P$ | $n$ must be at least |
| --- | --- |
| 0.5 | 30 |
| 0.3 | 50 |
| 0.1 | 150 |
| 0.02 | 750 |

The threshold of 15 is a rule of thumb. Other books use 5 or 10. It is the same condition as for the [normal approximation to a binomial count](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/05-the-normal-approximation-to-the-binomial/).

When the normal shape holds, we find probabilities through a [$z$ score](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/), following the same pattern: value, less its mean, divided by its standard deviation.

$$
Z = \frac{\hat p - P}{\sqrt{PQ/n}}
$$

Under the root are the **population** values $P$ and $Q$, never $\hat p$. For a sample mean the standard error also used the population's $\sigma$, not the standard deviation of the sample.

Before you look at the next figure, try to answer this: if the true share is 0.6 and you draw 200 samples of 120 patients each, how many of those 200 samples would you expect to have less than half cured?

```figure
dots
Two hundred samples of 120 patients, with one dot for each sample placed at the share cured. They pile up around 0.60 and range from about 0.47 to 0.72. Only 2 of the 200 fall below 0.50.
```

The figure was made by a computer: 200 samples of 120 patients, true share 0.60. Each dot is one sample, not one patient. The dots pile around 0.60, with the lowest at 0.47 and the highest at 0.72. Only 2 of the 200 fall below 0.50; the other 198 are at 0.50 or more. The dashed line sits just left of 0.50 so that dots landing exactly at 0.50 count as "0.50 or more."

The mean of the 200 sample shares is 0.602, and their standard deviation is 0.043. The formula gives $\sqrt{\frac{0.6 \times 0.4}{120}} \approx 0.0447$, close to what the simulation found.

## Worked example: a cure rate of 60%

60% of patients are cured by a new drug. A random sample of 120 is drawn. What is the chance that 50% or more of them are cured?

60% is about all patients, so $P = 0.6$ and $Q = 0.4$. The sample size is $n = 120$. We want $P(\hat p \ge 0.5)$.

**Check the shape.** $nP = 72$ and $nQ = 48$. Both are 15 or more, so the normal approximation is safe.

**Population size.** None is given, and the number of patients is very large, so no correction factor is needed.

**Standard error and $z$.**

$$
\begin{aligned}
\sigma_{\hat p}
  &= \sqrt{\frac{0.6 \times 0.4}{120}} \\
  &= \sqrt{0.002} \approx 0.0447 \\
z &= \frac{0.5 - 0.6}{0.0447}
    \approx -2.24
\end{aligned}
$$

We need the area to the right of $-2.24$. By symmetry of the standard normal curve, the [area to the right of a negative $z$](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/) equals the area to the left of the corresponding positive $z$. So we look up $F(2.24)$ in the [z table](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/) at row 2.2, column .04.

$$
\begin{aligned}
P(\hat p \ge 0.5)
  &= P(Z \ge -2.24) \\
  &= F(2.24) = 0.9875
\end{aligned}
$$

The longer way gives the same number: $1 - F(-2.24)$, which is $1 - 0.0125 = 0.9875$.

```figure
mirror
Two standard normal curves. The upper one has everything to the right of negative 2.24 shaded, showing an area of 0.9875. The lower one has everything to the left of positive 2.24 shaded, also 0.9875. One is the mirror image of the other. On the z axis, negative 2.24 corresponds to a share of 0.50 and z equals 0 corresponds to a share of 0.60.
```

About 99 samples in 100 would have at least half cured. That agrees with the simulation, where 198 of 200 samples landed at 0.50 or above.

**A common slip.** Using $0.5 \times 0.5$ under the root instead of $0.6 \times 0.4$. That gives $z = -2.19$ and an answer of 0.9857. It is wrong, because 0.5 is the sample's share, and population values belong under the root. Here the wrong answer is close to the right one, which makes the mistake easy to miss.

**Check the sign.** 0.5 is below 0.6, so $z$ is negative. And "0.5 or more" includes the centre of the distribution, so the answer must be above 0.5. Both checks pass.

### With Python

```python
from math import sqrt
from statistics import NormalDist

P, n = 0.6, 120
se = sqrt(P * (1 - P) / n)
share = NormalDist(P, se)

print(round(se, 4))                  # 0.0447
print(round(1 - share.cdf(0.5), 4))  # 0.9873
```

Python gives 0.9873; the table gave 0.9875. The small difference is because the table route rounds $z$ from $-2.236$ to $-2.24$.

## The same question as a count

"50% or more of 120" is the same as "60 or more cured." The number cured, $x$, follows a [binomial distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/) with 120 trials and success probability 0.6, assuming independent patients (one of the four conditions of the binomial).

Since $\hat p = \frac{x}{n}$, the sample proportion is the count divided by a fixed number. [A constant factor comes out of a standard deviation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/), so both the mean and SD are simply divided by $n$.

| | Count $x$ | Share $\hat p$ |
| --- | --- | --- |
| Centre | $nP = 72$ | $P = 0.6$ |
| SD | 5.37 | 0.0447 |
| Edge | 60 | 0.5 |
| $z$ | $-2.24$ | $-2.24$ |

The count column uses $z = \frac{60 - 72}{5.37} \approx -2.24$. The share column uses $z = \frac{0.5 - 0.6}{0.0447} \approx -2.24$. The $z$ score is the same because the top and bottom of the fraction are both divided by $n$.

This means the [normal approximation to the binomial](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/05-the-normal-approximation-to-the-binomial/) and the normal shape of $\hat p$ are one result, expressed in two different units. The condition ($nP \ge 15$ and $nQ \ge 15$) is the same too.

```figure
same
One set of bars with two axes underneath. On the count axis, 60 patients lines up with 0.50 on the share axis, and 72 patients lines up with 0.60. One standard deviation equals 5.37 patients, or 0.0447 as a share.
```

In units of count, the standard deviation grows with $n$ (it is $\sqrt{nPQ}$). In units of share, it falls (it is $\sqrt{\frac{PQ}{n}}$). With 400 patients instead of 120, the SD would be 9.80 patients but only 0.0245 as a share.

**A common slip.** Mixing units: using 60 with 0.0447, or 0.5 with 5.37.

### The continuity correction, and when to use it

A count moves in whole steps, but the normal curve is smooth. When working with a count, "60 or more" should start at 59.5 (the [continuity correction](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/05-the-normal-approximation-to-the-binomial/)). Since $\hat p$ moves in steps of $\frac{1}{n}$, the same half step expressed as a share is $\frac{1}{2n}$: from 0.5 to $0.5 - \frac{1}{240} \approx 0.4958$.

For the cure example, with the correction: $z = \frac{59.5 - 72}{5.37} \approx -2.33$, giving 0.9901. Without: 0.9875. The exact binomial answer is 0.9895. With the correction the error is 0.0006; without it, 0.0020.

The convention used in this post, and common in textbooks, is:

- Question about a **count** ("at least 60 patients"): use the correction.
- Question about a **share** ("50% or more"): leave it out.

The reason it can be left out for a share is that the half step $\frac{1}{2n}$ shrinks faster than the standard error as $n$ grows. The shift in $z$ is $\frac{0.5}{\sqrt{nPQ}}$: only 0.09 for 120 patients, and smaller for more. Leaving it out is a simplification. With it, the answer is usually nearer the exact one, and the gap between the two answers is larger for small $n$ or when the edge value is near the centre. If a question asks for the correction on a share, use it, with $\frac{1}{2n}$.

One more thing: with the correction, "50% or more" and "more than 50%" give different numbers whenever exactly 50% is possible, as it is with 60 out of 120. Without it they give the same number, since a smooth curve has no area at a single point.

## Worked example: election night

Two candidates are running. A TV channel takes an exit poll of $n$ voters at random. The channel's rule: forecast a win for candidate A when 55% or more of the sample voted for A.

The true share $P$ of all voters for A decides who actually wins: above 0.5, A wins. The question is how often the forecast gets it right for different values of $P$.

**With 100 voters.** For each true share below, we check that $nP$ and $nQ$ are both 15 or more, compute the standard error, find $z = \frac{0.55 - P}{\sqrt{PQ/n}}$, and look up the [right-side area](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/). The standard errors are 0.0500 for .501, 0.0490 for .60 and 0.0500 for .49.

| True $P$ | $z$ | Forecast a win |
| --- | --- | --- |
| .501 | 0.98 | 0.1635 |
| .60 | $-1.02$ | 0.8461 |
| .49 | 1.20 | 0.1151 |

One row in full, for $P = .49$: $\sqrt{\frac{0.49 \times 0.51}{100}} \approx 0.0500$, then $z = \frac{0.55 - 0.49}{0.0500} = 1.20$, and $1 - F(1.20) = 1 - 0.8849 = 0.1151$. Notice that the standard error is worked out again for each value of $P$, because $P$ sits under the root.

Two kinds of wrong call stand out:

- A actually loses ($P = .49$), but a win is forecast: probability 0.1151.
- A actually wins ($P = .60$), but no win is forecast: probability $1 - 0.8461 = 0.1539$.

Before looking at the next table, think about this: what happens to the standard error, and to those three probabilities, if the channel polls 400 voters instead of 100?

| True $P$ | $z$ | Forecast a win |
| --- | --- | --- |
| .501 | 1.96 | 0.0250 |
| .60 | $-2.04$ | 0.9793 |
| .49 | 2.40 | 0.0082 |

[Four times the sample halves the standard error](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/) (now 0.0250, 0.0245 and 0.0250), which doubles $z$. The two wrong calls from before become much rarer: 0.1151 drops to 0.0082, and 0.1539 drops to 0.0207.

But look at $P = .501$. A really does win, by a hair. The event "the channel forecasts a win" ($\hat p \ge 0.55$), which would be the right call, falls from 0.1635 to 0.0250. So the event "no win is forecast," even though A wins, rises from 0.8365 to 0.9750. The reason: .501 lies below the forecast line at .55. A larger sample puts $\hat p$ nearer to $P$, so more surely below .55. The larger sample shows more clearly which side of .55 the true share is on, not which side of .50.

The line at .55 instead of .50 is a cautious rule. It makes false forecasts of a win rarer than a line at .50 would, at the price of missing narrow wins.

```figure
election
Four curves, two on top and two on the bottom. Each pair shows the sampling distribution for true share 0.49 in grey and true share 0.60 in blue, with a vertical line at the forecast threshold 0.55. The strongly shaded parts are wrong calls: grey past the line means a loss was called a win, and blue short of the line means a win was missed. With n equals 100 on top, the wrong-call areas are large. With n equals 400 on the bottom, the curves are narrower and the wrong-call areas are much smaller.
```

## Between two values

The true share of voters for a proposal is $P = .4$. A sample of 200 is drawn. What is the chance that the sample proportion falls [between .40 and .45](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/)?

$nP = 80$ and $nQ = 120$. Both are 15 or more.

$$
\begin{aligned}
\sigma_{\hat p}
  &= \sqrt{\frac{0.4 \times 0.6}{200}}
     \approx 0.0346 \\
z_1 &= \frac{0.40 - 0.40}{0.0346} = 0 \\
z_2 &= \frac{0.45 - 0.40}{0.0346}
     \approx 1.44
\end{aligned}
$$

$$
\begin{aligned}
F(1.44) - F(0)
  &= 0.9251 - 0.5 \\
  &= 0.4251
\end{aligned}
$$

The lower end is the centre itself, so $z = 0$ and the left area is exactly 0.5.

## Order of work

When you face a problem like these:

1. Is it about a share, or about a mean of measurements? If a share: this post.
2. Which number is $P$ (everyone) and which is $\hat p$ (the sample)?
3. Are $nP$ and $nQ$ both 15 or more?
4. Is a population size given, and is the sample 5% of it or more? If yes, use the correction factor.
5. Compute the standard error with $P$ and $Q$.
6. Find $z$, sketch the curve, and read the table.

## Where it is used

In machine learning, accuracy on a test set is the share of rows classified correctly. That is a sample proportion. The population proportion $P$ is the accuracy over all rows the model could ever meet. The standard error above needs test rows that are independent of each other. They must also be rows the model did not see in training, or the measured accuracy tends to come out too high.

$P$ is usually unknown. When it is, $\hat p$ has to stand in for it under the root. That happens with [confidence intervals](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/05-confidence-intervals-and-sample-size/) (the next post in this series). In this post, $P$ is always given or supposed.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $N$ | "capital N", size of the population |
| $m$ | "m", number in the population with the characteristic |
| $n$ | "n", size of the sample |
| $x$ | "x", number in the sample with the characteristic |
| $P$ | "capital P", population proportion, $\frac{m}{N}$ |
| $Q$ | "capital Q", $1 - P$ |
| $\hat p$ | "p hat", sample proportion, $\frac{x}{n}$ |
| $\mu_{\hat p}$ | "mu sub p hat", mean of all sample proportions |
| $\sigma_{\hat p}$ | "sigma sub p hat", standard error of the proportion |
| $F(z)$ | "capital F of z", area to the left of $z$ under the standard normal curve |

## What to remember

- A proportion is a mean of 0s and 1s.
- Centre $P$, standard error $\sqrt{\frac{PQ}{n}}$. Population values go under the root.
- Close to normal when $nP$ and $nQ$ are both 15 or more. $n \ge 30$ alone is not enough.
- Count or share: same $z$. Continuity correction for a count, usually left out for a share.
- Four times the sample halves the standard error.

## Test yourself

Table values needed: $F(1.25) = 0.8944$, $F(1.33) = 0.9082$, $F(1.37) = 0.9147$, $F(2) = 0.9772$.

1. $P$ or $\hat p$? (a) "10% of all parcels are returned." (b) "Of 400 parcels checked, 13% were returned." (c) "The maker claims that 95% of its bulbs last a year."

2. 10% of all parcels are returned. 400 parcels are picked at random. What is the chance that between 8% and 13% of them are returned?

3. A classifier is right on 90% of all rows. A test set of 400 independent rows is drawn. What is the chance that the measured accuracy is 87% or less?

4. Find the error: "$P = .36$, $n = 100$. Chance of $\hat p$ below .42: SE $= \sqrt{\frac{0.42 \times 0.58}{100}}$."

5. 5% of parts are faulty, $n = 100$. May the normal curve be used for the share of faulty parts? What is the smallest $n$ for which it may?

6. A club has 500 members, 40% want new opening hours. 100 are asked, nobody twice. What is the chance that 46% or more of them want it?

7. Work the cure example as a count: 60 or more cured out of 120. Find the mean, standard deviation, and $z$, without and with the continuity correction.

8. From an earlier post: the standard error of a proportion is 0.04 with $n = 150$. Which $n$ gives a standard error of 0.02?

9. Draw from memory: the bell for the share cured, with 0.60 and 0.50 marked and the wanted area shaded, and beside it the mirror image with 2.24.

> **Answers.**
>
> 1. (a) $P$. (b) $\hat p$. (c) $P$, claimed for all bulbs.
>
> 2. $nP = 40$, $nQ = 360$. SE $= \sqrt{\frac{0.1 \times 0.9}{400}} = \sqrt{\frac{0.09}{400}} = 0.015$. $z_1 = \frac{0.08 - 0.10}{0.015} = -1.33$, $z_2 = \frac{0.13 - 0.10}{0.015} = 2$. The area:
>
> $$
> \begin{aligned}
> &F(2) - F(-1.33) \\
> &= 0.9772 - (1 - 0.9082) \\
> &= 0.9772 - 0.0918 \\
> &= 0.8854
> \end{aligned}
> $$
>
> 3. $nP = 360$, $nQ = 40$. SE $= 0.015$. $z = \frac{0.87 - 0.90}{0.015} = -2$. $F(-2)$ is $1 - 0.9772 = 0.0228$.
>
> 4. Population values belong under the root, not the sample value 0.42. Correct SE $= \sqrt{\frac{0.36 \times 0.64}{100}} = 0.048$. $z = \frac{0.42 - 0.36}{0.048} = 1.25$. $F(1.25) = 0.8944$.
>
> 5. $nP = 100 \times 0.05 = 5$, which is below 15. No, though $n \ge 30$. We need $0.05n \ge 15$, so $n \ge 300$. The smallest $n$ is 300.
>
> 6. $\frac{100}{500} = 20\%$, which is above 5%, so the correction factor is needed. $\sqrt{\frac{500 - 100}{500 - 1}} = \sqrt{\frac{400}{499}} \approx 0.895$. SE without correction: $\sqrt{\frac{0.4 \times 0.6}{100}} = 0.0490$. SE with correction: $0.0490 \times 0.895 \approx 0.0439$. $z = \frac{0.46 - 0.40}{0.0439} \approx 1.37$. The area to the right is $1 - 0.9147 = 0.0853$.
>
> 7. Mean $= nP = 72$. SD $= \sqrt{nPQ} = \sqrt{28.8} \approx 5.37$. Without correction: $z = \frac{60 - 72}{5.37} \approx -2.24$, the same as for the share. With correction: $z = \frac{59.5 - 72}{5.37} \approx -2.33$.
>
> 8. Halving the standard error needs four times the sample: $4 \times 150 = 600$.
>
> 9. As in the mirror-image figure above.

## Figures

```html figure=dots
<svg viewBox="0 0 300 214" role="img" aria-label="200 dots, one for each sample of 120 patients, placed at the share cured. They pile up around 0.60, from 0.47 to 0.72. 198 lie at 0.50 or more and 2 below.">
  <style>.dots-in { fill: var(--accent); } .dots-out { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .dots-cut { stroke: var(--fg); stroke-width: 1.5; }</style>
  <line class="dots-cut" stroke-dasharray="4 3" x1="58.3" y1="24" x2="58.3" y2="172"/>
  <circle class="dots-out" cx="32.7" cy="167" r="3"/>
  <circle class="dots-out" cx="40" cy="167" r="3"/>
  <circle class="dots-in" cx="62" cy="167" r="3"/>
  <circle class="dots-in" cx="69.3" cy="167" r="3"/>
  <circle class="dots-in" cx="69.3" cy="160" r="3"/>
  <circle class="dots-in" cx="76.7" cy="167" r="3"/>
  <circle class="dots-in" cx="76.7" cy="160" r="3"/>
  <circle class="dots-in" cx="76.7" cy="153" r="3"/>
  <circle class="dots-in" cx="76.7" cy="146" r="3"/>
  <circle class="dots-in" cx="84" cy="167" r="3"/>
  <circle class="dots-in" cx="84" cy="160" r="3"/>
  <circle class="dots-in" cx="84" cy="153" r="3"/>
  <circle class="dots-in" cx="84" cy="146" r="3"/>
  <circle class="dots-in" cx="91.3" cy="167" r="3"/>
  <circle class="dots-in" cx="91.3" cy="160" r="3"/>
  <circle class="dots-in" cx="91.3" cy="153" r="3"/>
  <circle class="dots-in" cx="91.3" cy="146" r="3"/>
  <circle class="dots-in" cx="98.7" cy="167" r="3"/>
  <circle class="dots-in" cx="98.7" cy="160" r="3"/>
  <circle class="dots-in" cx="98.7" cy="153" r="3"/>
  <circle class="dots-in" cx="98.7" cy="146" r="3"/>
  <circle class="dots-in" cx="98.7" cy="139" r="3"/>
  <circle class="dots-in" cx="98.7" cy="132" r="3"/>
  <circle class="dots-in" cx="106" cy="167" r="3"/>
  <circle class="dots-in" cx="106" cy="160" r="3"/>
  <circle class="dots-in" cx="106" cy="153" r="3"/>
  <circle class="dots-in" cx="106" cy="146" r="3"/>
  <circle class="dots-in" cx="106" cy="139" r="3"/>
  <circle class="dots-in" cx="113.3" cy="167" r="3"/>
  <circle class="dots-in" cx="113.3" cy="160" r="3"/>
  <circle class="dots-in" cx="113.3" cy="153" r="3"/>
  <circle class="dots-in" cx="113.3" cy="146" r="3"/>
  <circle class="dots-in" cx="113.3" cy="139" r="3"/>
  <circle class="dots-in" cx="113.3" cy="132" r="3"/>
  <circle class="dots-in" cx="113.3" cy="125" r="3"/>
  <circle class="dots-in" cx="120.7" cy="167" r="3"/>
  <circle class="dots-in" cx="120.7" cy="160" r="3"/>
  <circle class="dots-in" cx="120.7" cy="153" r="3"/>
  <circle class="dots-in" cx="120.7" cy="146" r="3"/>
  <circle class="dots-in" cx="120.7" cy="139" r="3"/>
  <circle class="dots-in" cx="120.7" cy="132" r="3"/>
  <circle class="dots-in" cx="128" cy="167" r="3"/>
  <circle class="dots-in" cx="128" cy="160" r="3"/>
  <circle class="dots-in" cx="128" cy="153" r="3"/>
  <circle class="dots-in" cx="128" cy="146" r="3"/>
  <circle class="dots-in" cx="128" cy="139" r="3"/>
  <circle class="dots-in" cx="128" cy="132" r="3"/>
  <circle class="dots-in" cx="128" cy="125" r="3"/>
  <circle class="dots-in" cx="128" cy="118" r="3"/>
  <circle class="dots-in" cx="128" cy="111" r="3"/>
  <circle class="dots-in" cx="128" cy="104" r="3"/>
  <circle class="dots-in" cx="128" cy="97" r="3"/>
  <circle class="dots-in" cx="135.3" cy="167" r="3"/>
  <circle class="dots-in" cx="135.3" cy="160" r="3"/>
  <circle class="dots-in" cx="135.3" cy="153" r="3"/>
  <circle class="dots-in" cx="135.3" cy="146" r="3"/>
  <circle class="dots-in" cx="135.3" cy="139" r="3"/>
  <circle class="dots-in" cx="135.3" cy="132" r="3"/>
  <circle class="dots-in" cx="135.3" cy="125" r="3"/>
  <circle class="dots-in" cx="135.3" cy="118" r="3"/>
  <circle class="dots-in" cx="135.3" cy="111" r="3"/>
  <circle class="dots-in" cx="135.3" cy="104" r="3"/>
  <circle class="dots-in" cx="135.3" cy="97" r="3"/>
  <circle class="dots-in" cx="135.3" cy="90" r="3"/>
  <circle class="dots-in" cx="135.3" cy="83" r="3"/>
  <circle class="dots-in" cx="135.3" cy="76" r="3"/>
  <circle class="dots-in" cx="142.7" cy="167" r="3"/>
  <circle class="dots-in" cx="142.7" cy="160" r="3"/>
  <circle class="dots-in" cx="142.7" cy="153" r="3"/>
  <circle class="dots-in" cx="142.7" cy="146" r="3"/>
  <circle class="dots-in" cx="142.7" cy="139" r="3"/>
  <circle class="dots-in" cx="142.7" cy="132" r="3"/>
  <circle class="dots-in" cx="142.7" cy="125" r="3"/>
  <circle class="dots-in" cx="142.7" cy="118" r="3"/>
  <circle class="dots-in" cx="142.7" cy="111" r="3"/>
  <circle class="dots-in" cx="142.7" cy="104" r="3"/>
  <circle class="dots-in" cx="142.7" cy="97" r="3"/>
  <circle class="dots-in" cx="142.7" cy="90" r="3"/>
  <circle class="dots-in" cx="142.7" cy="83" r="3"/>
  <circle class="dots-in" cx="142.7" cy="76" r="3"/>
  <circle class="dots-in" cx="142.7" cy="69" r="3"/>
  <circle class="dots-in" cx="142.7" cy="62" r="3"/>
  <circle class="dots-in" cx="142.7" cy="55" r="3"/>
  <circle class="dots-in" cx="150" cy="167" r="3"/>
  <circle class="dots-in" cx="150" cy="160" r="3"/>
  <circle class="dots-in" cx="150" cy="153" r="3"/>
  <circle class="dots-in" cx="150" cy="146" r="3"/>
  <circle class="dots-in" cx="150" cy="139" r="3"/>
  <circle class="dots-in" cx="150" cy="132" r="3"/>
  <circle class="dots-in" cx="150" cy="125" r="3"/>
  <circle class="dots-in" cx="150" cy="118" r="3"/>
  <circle class="dots-in" cx="150" cy="111" r="3"/>
  <circle class="dots-in" cx="150" cy="104" r="3"/>
  <circle class="dots-in" cx="150" cy="97" r="3"/>
  <circle class="dots-in" cx="150" cy="90" r="3"/>
  <circle class="dots-in" cx="150" cy="83" r="3"/>
  <circle class="dots-in" cx="150" cy="76" r="3"/>
  <circle class="dots-in" cx="150" cy="69" r="3"/>
  <circle class="dots-in" cx="157.3" cy="167" r="3"/>
  <circle class="dots-in" cx="157.3" cy="160" r="3"/>
  <circle class="dots-in" cx="157.3" cy="153" r="3"/>
  <circle class="dots-in" cx="157.3" cy="146" r="3"/>
  <circle class="dots-in" cx="157.3" cy="139" r="3"/>
  <circle class="dots-in" cx="157.3" cy="132" r="3"/>
  <circle class="dots-in" cx="157.3" cy="125" r="3"/>
  <circle class="dots-in" cx="157.3" cy="118" r="3"/>
  <circle class="dots-in" cx="157.3" cy="111" r="3"/>
  <circle class="dots-in" cx="157.3" cy="104" r="3"/>
  <circle class="dots-in" cx="157.3" cy="97" r="3"/>
  <circle class="dots-in" cx="157.3" cy="90" r="3"/>
  <circle class="dots-in" cx="157.3" cy="83" r="3"/>
  <circle class="dots-in" cx="157.3" cy="76" r="3"/>
  <circle class="dots-in" cx="157.3" cy="69" r="3"/>
  <circle class="dots-in" cx="157.3" cy="62" r="3"/>
  <circle class="dots-in" cx="157.3" cy="55" r="3"/>
  <circle class="dots-in" cx="157.3" cy="48" r="3"/>
  <circle class="dots-in" cx="157.3" cy="41" r="3"/>
  <circle class="dots-in" cx="157.3" cy="34" r="3"/>
  <circle class="dots-in" cx="164.7" cy="167" r="3"/>
  <circle class="dots-in" cx="164.7" cy="160" r="3"/>
  <circle class="dots-in" cx="164.7" cy="153" r="3"/>
  <circle class="dots-in" cx="164.7" cy="146" r="3"/>
  <circle class="dots-in" cx="164.7" cy="139" r="3"/>
  <circle class="dots-in" cx="164.7" cy="132" r="3"/>
  <circle class="dots-in" cx="164.7" cy="125" r="3"/>
  <circle class="dots-in" cx="164.7" cy="118" r="3"/>
  <circle class="dots-in" cx="164.7" cy="111" r="3"/>
  <circle class="dots-in" cx="164.7" cy="104" r="3"/>
  <circle class="dots-in" cx="164.7" cy="97" r="3"/>
  <circle class="dots-in" cx="164.7" cy="90" r="3"/>
  <circle class="dots-in" cx="164.7" cy="83" r="3"/>
  <circle class="dots-in" cx="164.7" cy="76" r="3"/>
  <circle class="dots-in" cx="164.7" cy="69" r="3"/>
  <circle class="dots-in" cx="172" cy="167" r="3"/>
  <circle class="dots-in" cx="172" cy="160" r="3"/>
  <circle class="dots-in" cx="172" cy="153" r="3"/>
  <circle class="dots-in" cx="172" cy="146" r="3"/>
  <circle class="dots-in" cx="172" cy="139" r="3"/>
  <circle class="dots-in" cx="172" cy="132" r="3"/>
  <circle class="dots-in" cx="172" cy="125" r="3"/>
  <circle class="dots-in" cx="172" cy="118" r="3"/>
  <circle class="dots-in" cx="172" cy="111" r="3"/>
  <circle class="dots-in" cx="172" cy="104" r="3"/>
  <circle class="dots-in" cx="172" cy="97" r="3"/>
  <circle class="dots-in" cx="179.3" cy="167" r="3"/>
  <circle class="dots-in" cx="179.3" cy="160" r="3"/>
  <circle class="dots-in" cx="179.3" cy="153" r="3"/>
  <circle class="dots-in" cx="179.3" cy="146" r="3"/>
  <circle class="dots-in" cx="179.3" cy="139" r="3"/>
  <circle class="dots-in" cx="179.3" cy="132" r="3"/>
  <circle class="dots-in" cx="179.3" cy="125" r="3"/>
  <circle class="dots-in" cx="179.3" cy="118" r="3"/>
  <circle class="dots-in" cx="179.3" cy="111" r="3"/>
  <circle class="dots-in" cx="179.3" cy="104" r="3"/>
  <circle class="dots-in" cx="179.3" cy="97" r="3"/>
  <circle class="dots-in" cx="179.3" cy="90" r="3"/>
  <circle class="dots-in" cx="179.3" cy="83" r="3"/>
  <circle class="dots-in" cx="179.3" cy="76" r="3"/>
  <circle class="dots-in" cx="186.7" cy="167" r="3"/>
  <circle class="dots-in" cx="186.7" cy="160" r="3"/>
  <circle class="dots-in" cx="186.7" cy="153" r="3"/>
  <circle class="dots-in" cx="186.7" cy="146" r="3"/>
  <circle class="dots-in" cx="186.7" cy="139" r="3"/>
  <circle class="dots-in" cx="186.7" cy="132" r="3"/>
  <circle class="dots-in" cx="186.7" cy="125" r="3"/>
  <circle class="dots-in" cx="186.7" cy="118" r="3"/>
  <circle class="dots-in" cx="186.7" cy="111" r="3"/>
  <circle class="dots-in" cx="186.7" cy="104" r="3"/>
  <circle class="dots-in" cx="186.7" cy="97" r="3"/>
  <circle class="dots-in" cx="186.7" cy="90" r="3"/>
  <circle class="dots-in" cx="186.7" cy="83" r="3"/>
  <circle class="dots-in" cx="186.7" cy="76" r="3"/>
  <circle class="dots-in" cx="194" cy="167" r="3"/>
  <circle class="dots-in" cx="194" cy="160" r="3"/>
  <circle class="dots-in" cx="194" cy="153" r="3"/>
  <circle class="dots-in" cx="194" cy="146" r="3"/>
  <circle class="dots-in" cx="194" cy="139" r="3"/>
  <circle class="dots-in" cx="194" cy="132" r="3"/>
  <circle class="dots-in" cx="194" cy="125" r="3"/>
  <circle class="dots-in" cx="194" cy="118" r="3"/>
  <circle class="dots-in" cx="201.3" cy="167" r="3"/>
  <circle class="dots-in" cx="201.3" cy="160" r="3"/>
  <circle class="dots-in" cx="201.3" cy="153" r="3"/>
  <circle class="dots-in" cx="201.3" cy="146" r="3"/>
  <circle class="dots-in" cx="208.7" cy="167" r="3"/>
  <circle class="dots-in" cx="208.7" cy="160" r="3"/>
  <circle class="dots-in" cx="208.7" cy="153" r="3"/>
  <circle class="dots-in" cx="208.7" cy="146" r="3"/>
  <circle class="dots-in" cx="208.7" cy="139" r="3"/>
  <circle class="dots-in" cx="208.7" cy="132" r="3"/>
  <circle class="dots-in" cx="208.7" cy="125" r="3"/>
  <circle class="dots-in" cx="216" cy="167" r="3"/>
  <circle class="dots-in" cx="216" cy="160" r="3"/>
  <circle class="dots-in" cx="216" cy="153" r="3"/>
  <circle class="dots-in" cx="216" cy="146" r="3"/>
  <circle class="dots-in" cx="216" cy="139" r="3"/>
  <circle class="dots-in" cx="223.3" cy="167" r="3"/>
  <circle class="dots-in" cx="230.7" cy="167" r="3"/>
  <circle class="dots-in" cx="238" cy="167" r="3"/>
  <circle class="dots-in" cx="252.7" cy="167" r="3"/>
  <line class="fig-line" x1="12" y1="172" x2="288" y2="172"/>
  <line class="fig-line" x1="18" y1="172" x2="18" y2="176"/>
  <text class="fig-note" x="18" y="188" text-anchor="middle">0.45</text>
  <line class="fig-line" x1="62" y1="172" x2="62" y2="176"/>
  <text class="fig-text" x="62" y="188" text-anchor="middle">0.50</text>
  <line class="fig-line" x1="106" y1="172" x2="106" y2="176"/>
  <text class="fig-note" x="106" y="188" text-anchor="middle">0.55</text>
  <line class="fig-line" x1="150" y1="172" x2="150" y2="176"/>
  <text class="fig-text" x="150" y="188" text-anchor="middle">0.60</text>
  <line class="fig-line" x1="194" y1="172" x2="194" y2="176"/>
  <text class="fig-note" x="194" y="188" text-anchor="middle">0.65</text>
  <line class="fig-line" x1="238" y1="172" x2="238" y2="176"/>
  <text class="fig-note" x="238" y="188" text-anchor="middle">0.70</text>
  <line class="fig-line" x1="282" y1="172" x2="282" y2="176"/>
  <text class="fig-note" x="282" y="188" text-anchor="middle">0.75</text>
  <text class="fig-note" x="150" y="205" text-anchor="middle">share cured in the sample</text>
  <text class="fig-text" x="65" y="34">198 at 0.50</text>
  <text class="fig-text" x="65" y="49">or more</text>
  <text class="fig-note" x="52" y="152" text-anchor="end">2 below</text>
</svg>
```

```html figure=same
<svg viewBox="0 0 300 204" role="img" aria-label="One set of bars above two axes. The number cured out of 120 runs from 54 to 90, the share cured from 0.45 to 0.75. 60 patients line up with 0.50 and 72 with 0.60. One standard deviation is 5.37 patients, or a share of 0.0447.">
  <style>.same-bar { fill: var(--accent); fill-opacity: 0.6; } .same-span { fill: none; stroke: var(--fg); }</style>
  <rect class="same-bar" x="14.9" y="115.6" width="6.1" height="0.4"/>
  <rect class="same-bar" x="22.3" y="115.3" width="6.1" height="0.7"/>
  <rect class="same-bar" x="29.6" y="114.8" width="6.1" height="1.2"/>
  <rect class="same-bar" x="36.9" y="113.9" width="6.1" height="2.1"/>
  <rect class="same-bar" x="44.3" y="112.6" width="6.1" height="3.4"/>
  <rect class="same-bar" x="51.6" y="110.7" width="6.1" height="5.3"/>
  <rect class="same-bar" x="58.9" y="107.9" width="6.1" height="8.1"/>
  <rect class="same-bar" x="66.3" y="104" width="6.1" height="12"/>
  <rect class="same-bar" x="73.6" y="98.9" width="6.1" height="17.1"/>
  <rect class="same-bar" x="80.9" y="92.4" width="6.1" height="23.6"/>
  <rect class="same-bar" x="88.3" y="84.4" width="6.1" height="31.6"/>
  <rect class="same-bar" x="95.6" y="75.2" width="6.1" height="40.8"/>
  <rect class="same-bar" x="102.9" y="65" width="6.1" height="51"/>
  <rect class="same-bar" x="110.3" y="54.4" width="6.1" height="61.6"/>
  <rect class="same-bar" x="117.6" y="43.9" width="6.1" height="72.1"/>
  <rect class="same-bar" x="124.9" y="34.5" width="6.1" height="81.5"/>
  <rect class="same-bar" x="132.3" y="27" width="6.1" height="89"/>
  <rect class="same-bar" x="139.6" y="22" width="6.1" height="94"/>
  <rect class="same-bar" x="146.9" y="20" width="6.1" height="96"/>
  <rect class="same-bar" x="154.3" y="21.3" width="6.1" height="94.7"/>
  <rect class="same-bar" x="161.6" y="25.8" width="6.1" height="90.2"/>
  <rect class="same-bar" x="168.9" y="33" width="6.1" height="83"/>
  <rect class="same-bar" x="176.3" y="42.3" width="6.1" height="73.7"/>
  <rect class="same-bar" x="183.6" y="52.8" width="6.1" height="63.2"/>
  <rect class="same-bar" x="190.9" y="63.8" width="6.1" height="52.2"/>
  <rect class="same-bar" x="198.3" y="74.3" width="6.1" height="41.7"/>
  <rect class="same-bar" x="205.6" y="84" width="6.1" height="32"/>
  <rect class="same-bar" x="212.9" y="92.3" width="6.1" height="23.7"/>
  <rect class="same-bar" x="220.3" y="99.1" width="6.1" height="16.9"/>
  <rect class="same-bar" x="227.6" y="104.4" width="6.1" height="11.6"/>
  <rect class="same-bar" x="234.9" y="108.3" width="6.1" height="7.7"/>
  <rect class="same-bar" x="242.3" y="111.1" width="6.1" height="4.9"/>
  <rect class="same-bar" x="249.6" y="113" width="6.1" height="3"/>
  <rect class="same-bar" x="256.9" y="114.3" width="6.1" height="1.7"/>
  <rect class="same-bar" x="264.3" y="115" width="6.1" height="1"/>
  <rect class="same-bar" x="271.6" y="115.5" width="6.1" height="0.5"/>
  <rect class="same-bar" x="278.9" y="115.7" width="6.1" height="0.3"/>
  <line class="fig-line" x1="12" y1="116" x2="288" y2="116"/>
  <line class="fig-line" x1="12" y1="166" x2="288" y2="166"/>
  <line class="fig-line" x1="18" y1="116" x2="18" y2="120"/>
  <text class="fig-note" x="18" y="132" text-anchor="middle">54</text>
  <line class="fig-line" x1="18" y1="166" x2="18" y2="170"/>
  <text class="fig-note" x="18" y="182" text-anchor="middle">0.45</text>
  <line class="fig-line" stroke-dasharray="3 3" x1="62" y1="136" x2="62" y2="166"/>
  <line class="fig-line" x1="62" y1="116" x2="62" y2="120"/>
  <text class="fig-text" x="62" y="132" text-anchor="middle">60</text>
  <line class="fig-line" x1="62" y1="166" x2="62" y2="170"/>
  <text class="fig-text" x="62" y="182" text-anchor="middle">0.50</text>
  <line class="fig-line" x1="106" y1="116" x2="106" y2="120"/>
  <text class="fig-note" x="106" y="132" text-anchor="middle">66</text>
  <line class="fig-line" x1="106" y1="166" x2="106" y2="170"/>
  <text class="fig-note" x="106" y="182" text-anchor="middle">0.55</text>
  <line class="fig-line" stroke-dasharray="3 3" x1="150" y1="136" x2="150" y2="166"/>
  <line class="fig-line" x1="150" y1="116" x2="150" y2="120"/>
  <text class="fig-text" x="150" y="132" text-anchor="middle">72</text>
  <line class="fig-line" x1="150" y1="166" x2="150" y2="170"/>
  <text class="fig-text" x="150" y="182" text-anchor="middle">0.60</text>
  <line class="fig-line" x1="194" y1="116" x2="194" y2="120"/>
  <text class="fig-note" x="194" y="132" text-anchor="middle">78</text>
  <line class="fig-line" x1="194" y1="166" x2="194" y2="170"/>
  <text class="fig-note" x="194" y="182" text-anchor="middle">0.65</text>
  <line class="fig-line" x1="238" y1="116" x2="238" y2="120"/>
  <text class="fig-note" x="238" y="132" text-anchor="middle">84</text>
  <line class="fig-line" x1="238" y1="166" x2="238" y2="170"/>
  <text class="fig-note" x="238" y="182" text-anchor="middle">0.70</text>
  <line class="fig-line" x1="282" y1="116" x2="282" y2="120"/>
  <text class="fig-note" x="282" y="132" text-anchor="middle">90</text>
  <line class="fig-line" x1="282" y1="166" x2="282" y2="170"/>
  <text class="fig-note" x="282" y="182" text-anchor="middle">0.75</text>
  <text class="fig-note" x="214" y="150" text-anchor="middle">patients cured, x</text>
  <text class="fig-note" x="150" y="198" text-anchor="middle">share cured, x / 120</text>
  <path class="same-span" d="M150 10 V18 M150 14 H189.4 M189.4 10 V18"/>
  <text class="fig-note" x="195.4" y="14">one SD:</text>
  <text class="fig-text" x="195.4" y="29">5.37 patients</text>
  <text class="fig-text" x="195.4" y="44">0.0447 share</text>
</svg>
```

```html figure=mirror
<svg viewBox="0 0 300 250" role="img" aria-label="Two standard normal curves. In the upper one everything to the right of -2.24, a share of 0.50, is shaded. In the lower one everything to the left of 2.24 is shaded. Each shaded area is 0.9875; one is the mirror image of the other.">
  <style>.mirror-in { fill: var(--accent); fill-opacity: 0.35; } .mirror-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .mirror-cut { stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="mirror-in" d="M60.4 92 L60.4 86.1L61.4 85.8L62.4 85.5L63.4 85.1L64.4 84.7L65.4 84.3L66.4 83.9L67.4 83.5L68.4 83L69.4 82.5L70.4 82L71.4 81.5L72.4 81L73.4 80.5L74.4 79.9L75.4 79.3L76.4 78.7L77.4 78.1L78.4 77.5L79.5 76.8L80.5 76.1L81.5 75.4L82.5 74.7L83.5 74L84.5 73.2L85.5 72.4L86.5 71.6L87.5 70.8L88.5 69.9L89.5 69.1L90.5 68.2L91.5 67.3L92.5 66.4L93.5 65.5L94.5 64.5L95.5 63.5L96.5 62.6L97.5 61.6L98.5 60.6L99.5 59.5L100.5 58.5L101.5 57.5L102.5 56.4L103.5 55.4L104.5 54.3L105.5 53.2L106.5 52.1L107.5 51L108.5 49.9L109.5 48.8L110.5 47.7L111.5 46.7L112.5 45.6L113.5 44.5L114.5 43.4L115.5 42.3L116.5 41.2L117.6 40.2L118.6 39.1L119.6 38.1L120.6 37.1L121.6 36.1L122.6 35.1L123.6 34.1L124.6 33.2L125.6 32.2L126.6 31.3L127.6 30.5L128.6 29.6L129.6 28.8L130.6 28L131.6 27.2L132.6 26.5L133.6 25.8L134.6 25.1L135.6 24.5L136.6 23.9L137.6 23.4L138.6 22.9L139.6 22.4L140.6 22L141.6 21.6L142.6 21.2L143.6 20.9L144.6 20.6L145.6 20.4L146.6 20.3L147.6 20.1L148.6 20L149.6 20L150.6 20L151.6 20.1L152.6 20.2L153.6 20.3L154.7 20.5L155.7 20.7L156.7 21L157.7 21.3L158.7 21.7L159.7 22.1L160.7 22.5L161.7 23L162.7 23.5L163.7 24.1L164.7 24.7L165.7 25.3L166.7 26L167.7 26.7L168.7 27.4L169.7 28.2L170.7 29L171.7 29.8L172.7 30.7L173.7 31.6L174.7 32.5L175.7 33.4L176.7 34.4L177.7 35.4L178.7 36.4L179.7 37.4L180.7 38.4L181.7 39.4L182.7 40.5L183.7 41.5L184.7 42.6L185.7 43.7L186.7 44.8L187.7 45.9L188.7 47L189.7 48.1L190.7 49.1L191.7 50.2L192.8 51.3L193.8 52.4L194.8 53.5L195.8 54.6L196.8 55.6L197.8 56.7L198.8 57.8L199.8 58.8L200.8 59.8L201.8 60.8L202.8 61.9L203.8 62.8L204.8 63.8L205.8 64.8L206.8 65.7L207.8 66.6L208.8 67.6L209.8 68.4L210.8 69.3L211.8 70.2L212.8 71L213.8 71.8L214.8 72.6L215.8 73.4L216.8 74.2L217.8 74.9L218.8 75.6L219.8 76.3L220.8 77L221.8 77.6L222.8 78.3L223.8 78.9L224.8 79.5L225.8 80.1L226.8 80.6L227.8 81.2L228.8 81.7L229.9 82.2L230.9 82.7L231.9 83.1L232.9 83.6L233.9 84L234.9 84.4L235.9 84.8L236.9 85.2L237.9 85.6L238.9 85.9L239.9 86.2L240.9 86.5L241.9 86.9L242.9 87.1L243.9 87.4L244.9 87.7L245.9 87.9L246.9 88.2L247.9 88.4L248.9 88.6L249.9 88.8L250.9 89L251.9 89.2L252.9 89.4L253.9 89.5L254.9 89.7L255.9 89.8L256.9 90L257.9 90.1L258.9 90.2L259.9 90.4L260.9 90.5L261.9 90.6L262.9 90.7L263.9 90.8L264.9 90.8L265.9 90.9L266.9 91L268 91.1L269 91.1L270 91.2L271 91.3L272 91.3L273 91.4L274 91.4L275 91.5L276 91.5L277 91.5L278 91.6L279 91.6L280 91.6L281 91.7L282 91.7L283 91.7L284 91.7L285 91.8L286 91.8 L286 92 Z"/>
  <path class="mirror-curve" d="M14 91.8L15 91.8L16 91.7L17 91.7L18 91.7L19 91.7L20 91.6L21 91.6L22 91.6L23 91.5L24 91.5L25 91.5L26 91.4L27 91.4L28 91.3L29 91.3L30 91.2L31 91.1L32 91.1L33 91L34 90.9L35 90.8L36 90.8L37 90.7L38 90.6L39 90.5L40 90.4L41 90.2L42 90.1L43 90L44 89.9L45 89.7L46 89.5L47 89.4L48 89.2L49 89L50 88.8L51 88.6L52 88.4L53 88.2L54 88L55 87.7L56 87.4L57 87.2L58 86.9L59 86.6L60 86.3L61 85.9L62 85.6L63 85.2L64 84.9L65 84.5L66 84.1L67 83.6L68 83.2L69 82.7L70 82.3L71 81.8L72 81.2L73 80.7L74 80.2L75 79.6L76 79L77 78.4L78 77.8L79 77.1L80 76.4L81 75.7L82 75L83 74.3L84 73.5L85 72.8L86 72L87 71.2L88 70.3L89 69.5L90 68.6L91 67.7L92 66.8L93 65.9L94 65L95 64L96 63.1L97 62.1L98 61.1L99 60.1L100 59L101 58L102 57L103 55.9L104 54.8L105 53.8L106 52.7L107 51.6L108 50.5L109 49.4L110 48.3L111 47.2L112 46.1L113 45.1L114 44L115 42.9L116 41.8L117 40.8L118 39.7L119 38.7L120 37.7L121 36.6L122 35.6L123 34.7L124 33.7L125 32.8L126 31.9L127 31L128 30.1L129 29.3L130 28.5L131 27.7L132 26.9L133 26.2L134 25.5L135 24.9L136 24.3L137 23.7L138 23.2L139 22.7L140 22.2L141 21.8L142 21.4L143 21.1L144 20.8L145 20.6L146 20.4L147 20.2L148 20.1L149 20L150 20L151 20L152 20.1L153 20.2L154 20.4L155 20.6L156 20.8L157 21.1L158 21.4L159 21.8L160 22.2L161 22.7L162 23.2L163 23.7L164 24.3L165 24.9L166 25.5L167 26.2L168 26.9L169 27.7L170 28.5L171 29.3L172 30.1L173 31L174 31.9L175 32.8L176 33.7L177 34.7L178 35.6L179 36.6L180 37.7L181 38.7L182 39.7L183 40.8L184 41.8L185 42.9L186 44L187 45.1L188 46.1L189 47.2L190 48.3L191 49.4L192 50.5L193 51.6L194 52.7L195 53.8L196 54.8L197 55.9L198 57L199 58L200 59L201 60.1L202 61.1L203 62.1L204 63.1L205 64L206 65L207 65.9L208 66.8L209 67.7L210 68.6L211 69.5L212 70.3L213 71.2L214 72L215 72.8L216 73.5L217 74.3L218 75L219 75.7L220 76.4L221 77.1L222 77.8L223 78.4L224 79L225 79.6L226 80.2L227 80.7L228 81.2L229 81.8L230 82.3L231 82.7L232 83.2L233 83.6L234 84.1L235 84.5L236 84.9L237 85.2L238 85.6L239 85.9L240 86.3L241 86.6L242 86.9L243 87.2L244 87.4L245 87.7L246 88L247 88.2L248 88.4L249 88.6L250 88.8L251 89L252 89.2L253 89.4L254 89.5L255 89.7L256 89.9L257 90L258 90.1L259 90.2L260 90.4L261 90.5L262 90.6L263 90.7L264 90.8L265 90.8L266 90.9L267 91L268 91.1L269 91.1L270 91.2L271 91.3L272 91.3L273 91.4L274 91.4L275 91.5L276 91.5L277 91.5L278 91.6L279 91.6L280 91.6L281 91.7L282 91.7L283 91.7L284 91.7L285 91.8L286 91.8"/>
  <line class="mirror-cut" x1="60.4" y1="66" x2="60.4" y2="92"/>
  <line class="fig-line" x1="12" y1="92" x2="288" y2="92"/>
  <text class="fig-text" x="150" y="66" text-anchor="middle">0.9875</text>
  <line class="fig-line" x1="60.4" y1="92" x2="60.4" y2="96"/>
  <text class="fig-text" x="60.4" y="108" text-anchor="middle">−2.24</text>
  <line class="fig-line" x1="150" y1="92" x2="150" y2="96"/>
  <text class="fig-note" x="150" y="108" text-anchor="middle">0</text>
  <path class="mirror-in" d="M14 224 L14 223.8L15 223.8L16 223.7L17 223.7L18 223.7L19 223.7L20 223.6L21 223.6L22 223.6L23 223.5L24 223.5L25 223.5L26 223.4L27 223.4L28 223.3L29 223.3L30 223.2L31 223.1L32 223.1L33.1 223L34.1 222.9L35.1 222.8L36.1 222.8L37.1 222.7L38.1 222.6L39.1 222.5L40.1 222.4L41.1 222.2L42.1 222.1L43.1 222L44.1 221.8L45.1 221.7L46.1 221.5L47.1 221.4L48.1 221.2L49.1 221L50.1 220.8L51.1 220.6L52.1 220.4L53.1 220.2L54.1 219.9L55.1 219.7L56.1 219.4L57.1 219.1L58.1 218.9L59.1 218.5L60.1 218.2L61.1 217.9L62.1 217.6L63.1 217.2L64.1 216.8L65.1 216.4L66.1 216L67.1 215.6L68.1 215.1L69.1 214.7L70.1 214.2L71.2 213.7L72.2 213.2L73.2 212.6L74.2 212.1L75.2 211.5L76.2 210.9L77.2 210.3L78.2 209.6L79.2 209L80.2 208.3L81.2 207.6L82.2 206.9L83.2 206.2L84.2 205.4L85.2 204.6L86.2 203.8L87.2 203L88.2 202.2L89.2 201.3L90.2 200.4L91.2 199.6L92.2 198.6L93.2 197.7L94.2 196.8L95.2 195.8L96.2 194.8L97.2 193.9L98.2 192.8L99.2 191.8L100.2 190.8L101.2 189.8L102.2 188.7L103.2 187.6L104.2 186.6L105.2 185.5L106.2 184.4L107.2 183.3L108.3 182.2L109.3 181.1L110.3 180.1L111.3 179L112.3 177.9L113.3 176.8L114.3 175.7L115.3 174.6L116.3 173.5L117.3 172.5L118.3 171.4L119.3 170.4L120.3 169.4L121.3 168.4L122.3 167.4L123.3 166.4L124.3 165.4L125.3 164.5L126.3 163.6L127.3 162.7L128.3 161.8L129.3 161L130.3 160.2L131.3 159.4L132.3 158.7L133.3 158L134.3 157.3L135.3 156.7L136.3 156.1L137.3 155.5L138.3 155L139.3 154.5L140.3 154.1L141.3 153.7L142.3 153.3L143.3 153L144.3 152.7L145.3 152.5L146.4 152.3L147.4 152.2L148.4 152.1L149.4 152L150.4 152L151.4 152L152.4 152.1L153.4 152.3L154.4 152.4L155.4 152.6L156.4 152.9L157.4 153.2L158.4 153.6L159.4 154L160.4 154.4L161.4 154.9L162.4 155.4L163.4 155.9L164.4 156.5L165.4 157.1L166.4 157.8L167.4 158.5L168.4 159.2L169.4 160L170.4 160.8L171.4 161.6L172.4 162.5L173.4 163.3L174.4 164.2L175.4 165.2L176.4 166.1L177.4 167.1L178.4 168.1L179.4 169.1L180.4 170.1L181.4 171.1L182.4 172.2L183.5 173.2L184.5 174.3L185.5 175.4L186.5 176.5L187.5 177.6L188.5 178.7L189.5 179.7L190.5 180.8L191.5 181.9L192.5 183L193.5 184.1L194.5 185.2L195.5 186.3L196.5 187.4L197.5 188.4L198.5 189.5L199.5 190.5L200.5 191.5L201.5 192.6L202.5 193.6L203.5 194.6L204.5 195.5L205.5 196.5L206.5 197.5L207.5 198.4L208.5 199.3L209.5 200.2L210.5 201.1L211.5 201.9L212.5 202.8L213.5 203.6L214.5 204.4L215.5 205.2L216.5 206L217.5 206.7L218.5 207.4L219.5 208.1L220.5 208.8L221.6 209.5L222.6 210.1L223.6 210.7L224.6 211.3L225.6 211.9L226.6 212.5L227.6 213L228.6 213.5L229.6 214L230.6 214.5L231.6 215L232.6 215.5L233.6 215.9L234.6 216.3L235.6 216.7L236.6 217.1L237.6 217.5L238.6 217.8L239.6 218.1 L239.6 224 Z"/>
  <path class="mirror-curve" d="M14 223.8L15 223.8L16 223.7L17 223.7L18 223.7L19 223.7L20 223.6L21 223.6L22 223.6L23 223.5L24 223.5L25 223.5L26 223.4L27 223.4L28 223.3L29 223.3L30 223.2L31 223.1L32 223.1L33 223L34 222.9L35 222.8L36 222.8L37 222.7L38 222.6L39 222.5L40 222.4L41 222.2L42 222.1L43 222L44 221.9L45 221.7L46 221.5L47 221.4L48 221.2L49 221L50 220.8L51 220.6L52 220.4L53 220.2L54 220L55 219.7L56 219.4L57 219.2L58 218.9L59 218.6L60 218.3L61 217.9L62 217.6L63 217.2L64 216.9L65 216.5L66 216.1L67 215.6L68 215.2L69 214.7L70 214.3L71 213.8L72 213.2L73 212.7L74 212.2L75 211.6L76 211L77 210.4L78 209.8L79 209.1L80 208.4L81 207.7L82 207L83 206.3L84 205.5L85 204.8L86 204L87 203.2L88 202.3L89 201.5L90 200.6L91 199.7L92 198.8L93 197.9L94 197L95 196L96 195.1L97 194.1L98 193.1L99 192.1L100 191L101 190L102 189L103 187.9L104 186.8L105 185.8L106 184.7L107 183.6L108 182.5L109 181.4L110 180.3L111 179.2L112 178.1L113 177.1L114 176L115 174.9L116 173.8L117 172.8L118 171.7L119 170.7L120 169.7L121 168.6L122 167.6L123 166.7L124 165.7L125 164.8L126 163.9L127 163L128 162.1L129 161.3L130 160.5L131 159.7L132 158.9L133 158.2L134 157.5L135 156.9L136 156.3L137 155.7L138 155.2L139 154.7L140 154.2L141 153.8L142 153.4L143 153.1L144 152.8L145 152.6L146 152.4L147 152.2L148 152.1L149 152L150 152L151 152L152 152.1L153 152.2L154 152.4L155 152.6L156 152.8L157 153.1L158 153.4L159 153.8L160 154.2L161 154.7L162 155.2L163 155.7L164 156.3L165 156.9L166 157.5L167 158.2L168 158.9L169 159.7L170 160.5L171 161.3L172 162.1L173 163L174 163.9L175 164.8L176 165.7L177 166.7L178 167.6L179 168.6L180 169.7L181 170.7L182 171.7L183 172.8L184 173.8L185 174.9L186 176L187 177.1L188 178.1L189 179.2L190 180.3L191 181.4L192 182.5L193 183.6L194 184.7L195 185.8L196 186.8L197 187.9L198 189L199 190L200 191L201 192.1L202 193.1L203 194.1L204 195.1L205 196L206 197L207 197.9L208 198.8L209 199.7L210 200.6L211 201.5L212 202.3L213 203.2L214 204L215 204.8L216 205.5L217 206.3L218 207L219 207.7L220 208.4L221 209.1L222 209.8L223 210.4L224 211L225 211.6L226 212.2L227 212.7L228 213.2L229 213.8L230 214.3L231 214.7L232 215.2L233 215.6L234 216.1L235 216.5L236 216.9L237 217.2L238 217.6L239 217.9L240 218.3L241 218.6L242 218.9L243 219.2L244 219.4L245 219.7L246 220L247 220.2L248 220.4L249 220.6L250 220.8L251 221L252 221.2L253 221.4L254 221.5L255 221.7L256 221.9L257 222L258 222.1L259 222.2L260 222.4L261 222.5L262 222.6L263 222.7L264 222.8L265 222.8L266 222.9L267 223L268 223.1L269 223.1L270 223.2L271 223.3L272 223.3L273 223.4L274 223.4L275 223.5L276 223.5L277 223.5L278 223.6L279 223.6L280 223.6L281 223.7L282 223.7L283 223.7L284 223.7L285 223.8L286 223.8"/>
  <line class="mirror-cut" x1="239.6" y1="198" x2="239.6" y2="224"/>
  <line class="fig-line" x1="12" y1="224" x2="288" y2="224"/>
  <text class="fig-text" x="150" y="198" text-anchor="middle">0.9875</text>
  <line class="fig-line" x1="239.6" y1="224" x2="239.6" y2="228"/>
  <text class="fig-text" x="239.6" y="240" text-anchor="middle">2.24</text>
  <line class="fig-line" x1="150" y1="224" x2="150" y2="228"/>
  <text class="fig-note" x="150" y="240" text-anchor="middle">0</text>
  <text class="fig-note" x="60.4" y="122" text-anchor="middle">share 0.50</text>
  <text class="fig-note" x="150" y="122" text-anchor="middle">share 0.60</text>
  <text class="fig-note" x="292" y="20" text-anchor="end">right of −2.24</text>
  <text class="fig-note" x="8" y="152">left of 2.24</text>
</svg>
```

```html figure=election
<svg viewBox="0 0 300 350" role="img" aria-label="Sample shares for true shares 0.49 and 0.60, with a line at 0.55. With 100 voters the two curves are wide and both spill over the line, by 0.1151 and 0.1539. With 400 voters they are narrow and spill over by only 0.0082 and 0.0207.">
  <style>.election-lose { fill: var(--muted); fill-opacity: 0.15; stroke: var(--muted); } .election-win { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); } .election-lose-bad { fill: var(--muted); fill-opacity: 0.8; stroke: var(--fg); } .election-win-bad { fill: var(--accent); fill-opacity: 0.7; stroke: var(--fg); } .election-cut { stroke: var(--fg); stroke-width: 2; }</style>
  <path class="election-lose" d="M14 128 L14 126.1L15 126L16 125.8L17 125.7L18 125.5L19 125.3L20 125.2L21 125L22 124.7L23 124.5L24 124.3L25 124L26 123.8L27 123.5L28 123.2L29 122.9L30 122.6L31 122.3L32 121.9L33 121.5L34 121.2L35 120.8L36 120.4L37 119.9L38 119.5L39 119L40 118.5L41 118L42 117.5L43 116.9L44 116.4L45 115.8L46 115.2L47 114.6L48 113.9L49 113.3L50 112.6L51 111.9L52 111.2L53 110.4L54 109.7L55 108.9L56 108.1L57 107.3L58 106.5L59 105.7L60 104.9L61 104L62 103.1L63 102.2L64 101.4L65 100.5L66 99.5L67 98.6L68 97.7L69 96.8L70 95.9L71 94.9L72 94L73 93.1L74 92.1L75 91.2L76 90.3L77 89.4L78 88.5L79.1 87.6L80.1 86.7L81.1 85.9L82.1 85L83.1 84.2L84.1 83.4L85.1 82.6L86.1 81.8L87.1 81.1L88.1 80.3L89.1 79.6L90.1 79L91.1 78.3L92.1 77.7L93.1 77.2L94.1 76.6L95.1 76.1L96.1 75.6L97.1 75.2L98.1 74.8L99.1 74.5L100.1 74.2L101.1 73.9L102.1 73.7L103.1 73.5L104.1 73.3L105.1 73.2L106.1 73.1L107.1 73.1L108.1 73.1L109.1 73.2L110.1 73.3L111.1 73.5L112.1 73.7L113.1 73.9L114.1 74.2L115.1 74.5L116.1 74.8L117.1 75.2L118.1 75.7L119.1 76.1L120.1 76.6L121.1 77.2L122.1 77.8L123.1 78.4L124.1 79L125.1 79.7L126.1 80.4L127.1 81.1L128.1 81.8L129.1 82.6L130.1 83.4L131.1 84.2L132.1 85L133.1 85.9L134.1 86.8L135.1 87.6L136.1 88.5L137.1 89.4L138.1 90.3L139.1 91.2L140.1 92.2L141.1 93.1L142.1 94L143.1 95L144.1 95.9L145.1 96.8L146.1 97.7L147.1 98.7L148.1 99.6L149.1 100.5L150.1 101.4L151.1 102.3L152.1 103.2L153.1 104L154.1 104.9L155.1 105.7L156.1 106.6L157.1 107.4L158.1 108.2L159.1 109L160.1 109.7L161.1 110.5L162.1 111.2L163.1 111.9L164.1 112.6L165.1 113.3L166.1 113.9L167.1 114.6L168.1 115.2L169.1 115.8L170.1 116.4L171.1 117L172.1 117.5L173.1 118L174.1 118.5L175.1 119L176.1 119.5L177.1 119.9L178.1 120.4L179.1 120.8L180.1 121.2L181.1 121.6L182.1 121.9L183.1 122.3L184.1 122.6L185.1 122.9L186.1 123.2L187.1 123.5L188.1 123.8L189.1 124L190.1 124.3L191.1 124.5L192.1 124.8L193.1 125L194.1 125.2L195.1 125.3L196.1 125.5L197.1 125.7L198.1 125.9L199.1 126L200.1 126.1L201.1 126.3L202.1 126.4L203.1 126.5L204.1 126.6L205.1 126.7L206.1 126.8L207.1 126.9L208.1 127L209.2 127.1L210.2 127.1L211.2 127.2L212.2 127.3L213.2 127.3L214.2 127.4L215.2 127.4L216.2 127.5L217.2 127.5L218.2 127.6L219.2 127.6L220.2 127.6L221.2 127.7L222.2 127.7L223.2 127.7L224.2 127.7L225.2 127.8L226.2 127.8L227.2 127.8L228.2 127.8L229.2 127.8L230.2 127.9L231.2 127.9L232.2 127.9L233.2 127.9L234.2 127.9L235.2 127.9L236.2 127.9L237.2 127.9L238.2 127.9L239.2 127.9L240.2 127.9L241.2 128L242.2 128L243.2 128L244.2 128L245.2 128L246.2 128L247.2 128L248.2 128L249.2 128L250.2 128 L250.2 128 Z"/>
  <path class="election-lose-bad" d="M150 128 L150 101.3L151 102.2L152 103.1L153 103.9L154 104.8L155 105.6L156 106.5L157 107.3L158 108.1L159 108.9L160 109.7L161 110.4L162 111.1L163 111.9L164 112.6L165 113.2L166 113.9L167 114.5L168 115.2L169 115.8L170 116.3L171 116.9L172 117.5L173 118L174 118.5L175 119L176 119.4L177 119.9L178.1 120.3L179.1 120.8L180.1 121.2L181.1 121.5L182.1 121.9L183.1 122.3L184.1 122.6L185.1 122.9L186.1 123.2L187.1 123.5L188.1 123.8L189.1 124L190.1 124.3L191.1 124.5L192.1 124.7L193.1 124.9L194.1 125.1L195.1 125.3L196.1 125.5L197.1 125.7L198.1 125.8L199.1 126L200.1 126.1L201.1 126.3L202.1 126.4L203.1 126.5L204.1 126.6L205.1 126.7L206.1 126.8L207.1 126.9L208.1 127L209.1 127.1L210.1 127.1L211.1 127.2L212.1 127.3L213.1 127.3L214.1 127.4L215.1 127.4L216.1 127.5L217.1 127.5L218.1 127.6L219.1 127.6L220.1 127.6L221.1 127.7L222.1 127.7L223.1 127.7L224.1 127.7L225.1 127.8L226.1 127.8L227.1 127.8L228.1 127.8L229.1 127.8L230.1 127.9L231.1 127.9L232.1 127.9L233.2 127.9L234.2 127.9L235.2 127.9L236.2 127.9L237.2 127.9L238.2 127.9L239.2 127.9L240.2 127.9L241.2 128L242.2 128L243.2 128L244.2 128L245.2 128L246.2 128L247.2 128L248.2 128L249.2 128L250.2 128 L250.2 128 Z"/>
  <path class="election-win" d="M45.5 128 L45.5 128L46.5 128L47.5 128L48.5 128L49.5 128L50.5 128L51.5 128L52.5 128L53.5 128L54.5 127.9L55.5 127.9L56.5 127.9L57.5 127.9L58.5 127.9L59.6 127.9L60.6 127.9L61.6 127.9L62.6 127.9L63.6 127.9L64.6 127.9L65.6 127.8L66.6 127.8L67.6 127.8L68.6 127.8L69.6 127.8L70.6 127.7L71.6 127.7L72.6 127.7L73.6 127.7L74.6 127.6L75.6 127.6L76.6 127.6L77.6 127.5L78.6 127.5L79.6 127.4L80.6 127.4L81.6 127.3L82.6 127.3L83.6 127.2L84.6 127.1L85.6 127.1L86.6 127L87.6 126.9L88.6 126.8L89.6 126.7L90.6 126.6L91.6 126.5L92.6 126.4L93.6 126.2L94.6 126.1L95.6 125.9L96.6 125.8L97.6 125.6L98.6 125.4L99.6 125.3L100.6 125.1L101.6 124.9L102.6 124.6L103.6 124.4L104.6 124.2L105.6 123.9L106.6 123.6L107.6 123.3L108.6 123L109.7 122.7L110.7 122.4L111.7 122L112.7 121.6L113.7 121.2L114.7 120.8L115.7 120.4L116.7 120L117.7 119.5L118.7 119L119.7 118.5L120.7 118L121.7 117.5L122.7 116.9L123.7 116.3L124.7 115.7L125.7 115.1L126.7 114.5L127.7 113.8L128.7 113.1L129.7 112.4L130.7 111.7L131.7 111L132.7 110.2L133.7 109.4L134.7 108.6L135.7 107.8L136.7 107L137.7 106.1L138.7 105.3L139.7 104.4L140.7 103.5L141.7 102.6L142.7 101.7L143.7 100.7L144.7 99.8L145.7 98.8L146.7 97.9L147.7 96.9L148.7 96L149.7 95L150.7 94L151.7 93.1L152.7 92.1L153.7 91.1L154.7 90.2L155.7 89.2L156.7 88.3L157.7 87.3L158.7 86.4L159.8 85.5L160.8 84.6L161.8 83.7L162.8 82.9L163.8 82L164.8 81.2L165.8 80.4L166.8 79.7L167.8 78.9L168.8 78.2L169.8 77.5L170.8 76.9L171.8 76.3L172.8 75.7L173.8 75.2L174.8 74.7L175.8 74.2L176.8 73.8L177.8 73.4L178.8 73.1L179.8 72.8L180.8 72.6L181.8 72.4L182.8 72.2L183.8 72.1L184.8 72L185.8 72L186.8 72L187.8 72.1L188.8 72.2L189.8 72.4L190.8 72.6L191.8 72.8L192.8 73.1L193.8 73.4L194.8 73.8L195.8 74.2L196.8 74.7L197.8 75.2L198.8 75.7L199.8 76.3L200.8 76.9L201.8 77.6L202.8 78.2L203.8 78.9L204.8 79.7L205.8 80.4L206.8 81.2L207.8 82.1L208.8 82.9L209.8 83.7L210.9 84.6L211.9 85.5L212.9 86.4L213.9 87.3L214.9 88.3L215.9 89.2L216.9 90.2L217.9 91.1L218.9 92.1L219.9 93.1L220.9 94L221.9 95L222.9 96L223.9 97L224.9 97.9L225.9 98.9L226.9 99.8L227.9 100.8L228.9 101.7L229.9 102.6L230.9 103.5L231.9 104.4L232.9 105.3L233.9 106.1L234.9 107L235.9 107.8L236.9 108.6L237.9 109.4L238.9 110.2L239.9 111L240.9 111.7L241.9 112.4L242.9 113.1L243.9 113.8L244.9 114.5L245.9 115.1L246.9 115.7L247.9 116.3L248.9 116.9L249.9 117.5L250.9 118L251.9 118.5L252.9 119L253.9 119.5L254.9 120L255.9 120.4L256.9 120.9L257.9 121.3L258.9 121.6L259.9 122L261 122.4L262 122.7L263 123L264 123.3L265 123.6L266 123.9L267 124.2L268 124.4L269 124.6L270 124.9L271 125.1L272 125.3L273 125.5L274 125.6L275 125.8L276 126L277 126.1L278 126.2L279 126.4L280 126.5L281 126.6L282 126.7L283 126.8L284 126.9L285 127L286 127.1 L286 128 Z"/>
  <path class="election-win-bad" d="M45.5 128 L45.5 128L46.5 128L47.5 128L48.5 128L49.5 128L50.5 128L51.6 128L52.6 128L53.6 128L54.6 127.9L55.6 127.9L56.6 127.9L57.6 127.9L58.6 127.9L59.6 127.9L60.6 127.9L61.6 127.9L62.6 127.9L63.6 127.9L64.6 127.9L65.6 127.8L66.6 127.8L67.6 127.8L68.6 127.8L69.6 127.8L70.6 127.7L71.6 127.7L72.6 127.7L73.7 127.7L74.7 127.6L75.7 127.6L76.7 127.6L77.7 127.5L78.7 127.5L79.7 127.4L80.7 127.4L81.7 127.3L82.7 127.3L83.7 127.2L84.7 127.1L85.7 127L86.7 127L87.7 126.9L88.7 126.8L89.7 126.7L90.7 126.6L91.7 126.5L92.7 126.3L93.7 126.2L94.7 126.1L95.8 125.9L96.8 125.8L97.8 125.6L98.8 125.4L99.8 125.2L100.8 125L101.8 124.8L102.8 124.6L103.8 124.4L104.8 124.1L105.8 123.8L106.8 123.6L107.8 123.3L108.8 123L109.8 122.6L110.8 122.3L111.8 121.9L112.8 121.6L113.8 121.2L114.8 120.8L115.8 120.3L116.8 119.9L117.9 119.4L118.9 118.9L119.9 118.4L120.9 117.9L121.9 117.4L122.9 116.8L123.9 116.2L124.9 115.6L125.9 115L126.9 114.3L127.9 113.7L128.9 113L129.9 112.3L130.9 111.5L131.9 110.8L132.9 110L133.9 109.2L134.9 108.4L135.9 107.6L136.9 106.8L137.9 105.9L138.9 105.1L140 104.2L141 103.3L142 102.4L143 101.4L144 100.5L145 99.6L146 98.6L147 97.6L148 96.7L149 95.7L150 94.7 L150 128 Z"/>
  <line class="fig-line" x1="12" y1="128" x2="288" y2="128"/>
  <line class="election-cut" x1="150" y1="62" x2="150" y2="128"/>
  <line class="fig-line" x1="42.6" y1="128" x2="42.6" y2="132"/>
  <text class="fig-note" x="42.6" y="144" text-anchor="middle">0.40</text>
  <line class="fig-line" x1="107.1" y1="128" x2="107.1" y2="132"/>
  <text class="fig-note" x="107.1" y="144" text-anchor="middle">0.49</text>
  <line class="fig-line" x1="185.8" y1="128" x2="185.8" y2="132"/>
  <text class="fig-note" x="185.8" y="144" text-anchor="middle">0.60</text>
  <line class="fig-line" x1="257.4" y1="128" x2="257.4" y2="132"/>
  <text class="fig-note" x="257.4" y="144" text-anchor="middle">0.70</text>
  <text class="fig-text" x="150" y="144" text-anchor="middle">0.55</text>
  <path class="election-lose" d="M35.5 310 L35.5 310L36.5 310L37.5 309.9L38.5 309.9L39.5 309.9L40.5 309.9L41.5 309.9L42.5 309.8L43.5 309.8L44.5 309.8L45.5 309.7L46.5 309.6L47.5 309.6L48.5 309.5L49.5 309.4L50.5 309.3L51.5 309.1L52.5 308.9L53.5 308.8L54.5 308.5L55.5 308.3L56.5 308L57.5 307.6L58.5 307.2L59.5 306.8L60.5 306.3L61.5 305.7L62.5 305L63.5 304.3L64.5 303.5L65.5 302.6L66.5 301.6L67.5 300.4L68.5 299.2L69.5 297.8L70.5 296.4L71.5 294.7L72.5 293L73.5 291L74.5 289L75.5 286.8L76.5 284.4L77.5 281.9L78.5 279.2L79.5 276.4L80.5 273.4L81.5 270.3L82.5 267.1L83.5 263.7L84.5 260.3L85.5 256.8L86.5 253.1L87.5 249.5L88.5 245.8L89.5 242L90.5 238.3L91.5 234.6L92.5 231L93.5 227.5L94.5 224L95.5 220.8L96.5 217.6L97.5 214.7L98.5 212L99.5 209.5L100.5 207.3L101.5 205.3L102.5 203.7L103.5 202.3L104.6 201.3L105.6 200.6L106.6 200.3L107.6 200.3L108.6 200.6L109.6 201.3L110.6 202.3L111.6 203.7L112.6 205.3L113.6 207.3L114.6 209.5L115.6 212L116.6 214.7L117.6 217.6L118.6 220.8L119.6 224L120.6 227.5L121.6 231L122.6 234.6L123.6 238.3L124.6 242L125.6 245.8L126.6 249.5L127.6 253.1L128.6 256.8L129.6 260.3L130.6 263.7L131.6 267.1L132.6 270.3L133.6 273.4L134.6 276.4L135.6 279.2L136.6 281.9L137.6 284.4L138.6 286.8L139.6 289L140.6 291L141.6 293L142.6 294.7L143.6 296.4L144.6 297.8L145.6 299.2L146.6 300.4L147.6 301.6L148.6 302.6L149.6 303.5L150.6 304.3L151.6 305L152.6 305.7L153.6 306.3L154.6 306.8L155.6 307.2L156.6 307.6L157.6 308L158.6 308.3L159.6 308.5L160.6 308.8L161.6 308.9L162.6 309.1L163.6 309.3L164.6 309.4L165.6 309.5L166.6 309.6L167.6 309.6L168.6 309.7L169.6 309.8L170.6 309.8L171.6 309.8L172.6 309.9L173.6 309.9L174.6 309.9L175.6 309.9L176.6 309.9L177.6 310L178.6 310 L178.6 310 Z"/>
  <path class="election-lose-bad" d="M150 310 L150 303.8L151 304.6L152 305.4L153.1 306L154.1 306.5L155.1 307L156.1 307.5L157.2 307.8L158.2 308.1L159.2 308.4L160.2 308.7L161.2 308.9L162.3 309.1L163.3 309.2L164.3 309.3L165.3 309.5L166.4 309.5L167.4 309.6L168.4 309.7L169.4 309.7L170.4 309.8L171.5 309.8L172.5 309.9L173.5 309.9L174.5 309.9L175.6 309.9L176.6 309.9L177.6 310L178.6 310 L178.6 310 Z"/>
  <path class="election-win" d="M115.7 310 L115.7 310L116.7 310L117.7 309.9L118.7 309.9L119.7 309.9L120.7 309.9L121.7 309.9L122.7 309.8L123.7 309.8L124.7 309.7L125.7 309.7L126.7 309.6L127.7 309.5L128.7 309.4L129.7 309.3L130.7 309.2L131.7 309L132.7 308.9L133.7 308.6L134.7 308.4L135.7 308.1L136.7 307.8L137.7 307.4L138.7 307L139.7 306.5L140.7 305.9L141.7 305.3L142.7 304.5L143.7 303.7L144.7 302.8L145.7 301.8L146.7 300.7L147.7 299.4L148.7 298L149.7 296.5L150.7 294.8L151.7 293L152.7 291.1L153.7 289L154.7 286.7L155.7 284.2L156.7 281.6L157.7 278.9L158.7 275.9L159.7 272.9L160.7 269.6L161.7 266.3L162.7 262.8L163.7 259.2L164.7 255.5L165.8 251.7L166.8 247.9L167.8 244L168.8 240.1L169.8 236.3L170.8 232.4L171.8 228.7L172.8 225L173.8 221.5L174.8 218.1L175.8 214.9L176.8 211.9L177.8 209.1L178.8 206.6L179.8 204.4L180.8 202.5L181.8 200.9L182.8 199.6L183.8 198.7L184.8 198.2L185.8 198L186.8 198.2L187.8 198.7L188.8 199.6L189.8 200.9L190.8 202.5L191.8 204.4L192.8 206.6L193.8 209.1L194.8 211.9L195.8 214.9L196.8 218.1L197.8 221.5L198.8 225L199.8 228.7L200.8 232.4L201.8 236.3L202.8 240.1L203.8 244L204.8 247.9L205.8 251.7L206.8 255.5L207.8 259.2L208.8 262.8L209.8 266.3L210.8 269.6L211.8 272.9L212.8 275.9L213.8 278.9L214.8 281.6L215.8 284.2L216.8 286.7L217.9 289L218.9 291.1L219.9 293L220.9 294.8L221.9 296.5L222.9 298L223.9 299.4L224.9 300.7L225.9 301.8L226.9 302.8L227.9 303.7L228.9 304.5L229.9 305.3L230.9 305.9L231.9 306.5L232.9 307L233.9 307.4L234.9 307.8L235.9 308.1L236.9 308.4L237.9 308.6L238.9 308.9L239.9 309L240.9 309.2L241.9 309.3L242.9 309.4L243.9 309.5L244.9 309.6L245.9 309.7L246.9 309.7L247.9 309.8L248.9 309.8L249.9 309.9L250.9 309.9L251.9 309.9L252.9 309.9L253.9 309.9L254.9 310L255.9 310 L255.9 310 Z"/>
  <path class="election-win-bad" d="M115.7 310 L115.7 310L116.7 310L117.7 309.9L118.7 309.9L119.7 309.9L120.7 309.9L121.7 309.9L122.7 309.8L123.7 309.8L124.7 309.7L125.8 309.7L126.8 309.6L127.8 309.5L128.8 309.4L129.8 309.3L130.8 309.2L131.8 309L132.8 308.8L133.8 308.6L134.8 308.4L135.9 308.1L136.9 307.7L137.9 307.3L138.9 306.9L139.9 306.4L140.9 305.8L141.9 305.1L142.9 304.4L143.9 303.5L144.9 302.6L146 301.5L147 300.3L148 299.1L149 297.6L150 296.1 L150 310 Z"/>
  <line class="fig-line" x1="12" y1="310" x2="288" y2="310"/>
  <line class="election-cut" x1="150" y1="192" x2="150" y2="310"/>
  <line class="fig-line" x1="42.6" y1="310" x2="42.6" y2="314"/>
  <text class="fig-note" x="42.6" y="326" text-anchor="middle">0.40</text>
  <line class="fig-line" x1="107.1" y1="310" x2="107.1" y2="314"/>
  <text class="fig-note" x="107.1" y="326" text-anchor="middle">0.49</text>
  <line class="fig-line" x1="185.8" y1="310" x2="185.8" y2="314"/>
  <text class="fig-note" x="185.8" y="326" text-anchor="middle">0.60</text>
  <line class="fig-line" x1="257.4" y1="310" x2="257.4" y2="314"/>
  <text class="fig-note" x="257.4" y="326" text-anchor="middle">0.70</text>
  <text class="fig-text" x="150" y="326" text-anchor="middle">0.55</text>
  <text class="fig-text" x="150" y="34" text-anchor="middle">n = 100</text>
  <text class="fig-note" x="8" y="50">win missed 0.1539</text>
  <text class="fig-note" x="292" y="50" text-anchor="end">loss called 0.1151</text>
  <text class="fig-text" x="150" y="168" text-anchor="middle">n = 400</text>
  <text class="fig-note" x="8" y="184">win missed 0.0207</text>
  <text class="fig-note" x="292" y="184" text-anchor="end">loss called 0.0082</text>
  <text class="fig-note" x="150" y="12" text-anchor="middle">forecast a win from 0.55 on</text>
  <text class="fig-note" x="150" y="342" text-anchor="middle">share in the sample</text>
</svg>
```
