---
title: "Populations, samples and statistics"
date: 2026-12-12
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "What a sample can say about the whole, and what it cannot."
---

A company has 100 employees. You know every wage, from a low of 590 to a high of 3240. The [mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/) of all 100 is 2162.24.

Now suppose you can see only about ten of those wages. What can they tell you about the mean of all 100?

Take 12 of them: 3000, 2486, 820, 1678, 2070, 2638, 2490, 1865, 1000, 2090, 596, 3200. Their total is 23,933, so their mean is $\frac{23933}{12} = 1994.42$. That misses the true mean by 167.82.

```figure
who
Population of 100 wages with the 12 wages of sample 1 filled in, and each group's mean.
```

## Population, sample, census

A **population** is every case of interest. Here it is all 100 wages. What counts as the population depends on the question: if you care about one department, the population is that department. The size of the population is written $N$. The idea of a population, and the trouble a [biased sample](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/) causes, came up in an earlier post.

A **sample** is a part of the population. Here it is a set of wages, not a single row. Its size is $n$. Even one value is a sample, though it says little.

Collecting data from the whole population is a **census**. Collecting it from a sample is a **sample survey**.

## Why work with a sample

There are several reasons not to measure every member of the population.

- **Cost.** A census takes money, people and material.
- **Time.** A census can take longer than the answer stays useful.
- **The population may not be reachable whole.** It might be endless (every part a machine will ever make), or measuring might destroy the thing (testing the life of a light bulb).
- **Better use of resources.** For the same budget, a sample allows more questions, or more care per case.

Using a sample to estimate or test something about a population is called **inferential statistics**. It works only when the sample is **representative**: it has about the same properties as the population, for the question being asked.

## Parameters and statistics

A **parameter** is a number that describes the population. It is fixed and usually unknown. A **statistic** is a number computed from the sample values alone, with no unknowns needed. It is known once the sample is in hand, and it changes from sample to sample.

A quick way to remember which is which: population and parameter both start with p, sample and statistic both start with s.

| Parameter | Statistic |
|---|---|
| Population mean $\mu$ | Sample mean $\bar x$ |
| Population variance $\sigma^2$ | Sample variance $s^2$ |
| Population proportion $P$ | Sample proportion $\hat p$ |
| Population correlation $\rho$ | Sample correlation $r$ |

Population quantities mostly use Greek letters. One exception is $P$ for the population proportion. Some books write $p$ instead; here $P$ is a proportion, not "probability of", though the two are linked: pick one member at random, and the chance of having the property equals $P$.

A note on the word "statistic": one statistic, two statistics. That is a different sense from statistics, the subject.

A **proportion** is the share of the population or sample that has some property. For example, to find the share of people holding a PhD, there may be too many people to check every one, so you take a sample and compute the sample's share.

For the wages, 39 of the 100 are above 2500, so $P = \frac{39}{100} = 0.39$. In sample 1 three wages are above 2500 (3000, 2638, 3200), so $\hat p = \frac{3}{12} = 0.25$.

**Correlation** measures how closely two columns move together along a line. It will get its own post later.

A distribution's own constants are parameters too: $n$ and $p$ for the [binomial](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/), $\lambda$ for the [Poisson](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/01-the-poisson-distribution/), and $\mu$ and $\sigma^2$ for the [normal](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/). In machine learning, a [parameter is a number the model learns](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/), such as a weight. The two senses are related: both are the unknown constants of a model, estimated from data.

## Estimators and estimates

An **estimator** is a statistic used to estimate a parameter. It is the rule, stated before any data arrives: "add the sample values, divide by $n$." The sample mean is an estimator of $\mu$, $s^2$ is an estimator of $\sigma^2$, and $\hat p$ is an estimator of $P$.

An **estimate** is the number the rule gives for one particular sample. For sample 1, the estimate of $\mu$ is 1994.42.

Think of it like a function and its return value: one function, a different value for each input.

Suppose sample 2 gives a mean of 2830.18. Is that a new estimator, or a new estimate? It is a new estimate. The estimator, "add the values, divide by $n$," has not changed.

## Computing the sample mean and SD

The 12 wages of sample 1 add to 23,933, so

$$
\bar x = \frac{23933}{12} = 1994.42
$$

To find the sample [variance and standard deviation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/), subtract the mean from each value, square the result, and add all the squares. Those squared differences are called the sum of squares, $SS$. The first and second terms, for example, are $(3000 - 1994.42)^2 = 1011191.1$ and $(2486 - 1994.42)^2 = 241650.9$. The last is $(3200 - 1994.42)^2 = 1453423.1$. All twelve add to $SS = 7821490.92$.

Should you divide $SS$ by 12 or by 11?

By 11, because this is a sample and the [deviations](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/) are measured from the sample's own mean, not from $\mu$:

$$
s^2 = \frac{SS}{n - 1}
   = \frac{7821490.92}{11}
$$

That gives $s^2 = 711044.63$ and $s = \sqrt{711044.63} = 843.23$.

For the whole population, [distances are measured from $\mu$ and divided by $N$](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/). For the 100 wages, $\sigma = 728.59$. (Dividing by 99 instead would give 732.26.)

Why $n - 1$? Recall [degrees of freedom](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-dividing-by-n-minus-1-and-two-coefficients/): once the mean is fixed at $\frac{23933}{12}$, the total of the twelve values must be 23,933. Eleven values can be anything. If those eleven add to 20,733, the twelfth must be $23933 - 20733 = 3200$. So there are $12 - 1 = 11$ degrees of freedom.

Dividing by $n - 1$ makes $s^2$ [unbiased](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-dividing-by-n-minus-1-and-two-coefficients/): on average over many random samples, with independent draws, $s^2$ equals $\sigma^2$. This is about the variance, not the standard deviation. $s$ itself is slightly low on average.

The same calculation by computer:

```python
from statistics import mean, stdev

sample = [3000, 2486, 820, 1678,
          2070, 2638, 2490, 1865,
          1000, 2090, 596, 3200]
print(round(mean(sample), 2))   # 1994.42
print(round(stdev(sample), 2))  # 843.23
```

Python's `stdev` divides by $n - 1$. Its companion `pstdev` divides by $n$, for when you have the whole population.

## Ten samples, ten means

Imagine drawing ten samples from the same company, with sizes ranging from 8 to 12. The sizes need not be equal. Before looking at the results, ask yourself: how close to 2162.24 will these ten means be?

| Sample (size) | Mean | SD |
|---|---|---|
| 1 (12) | 1994.42 | 843.23 |
| 2 (11) | 2830.18 | 349.94 |
| 3 (10) | 1866.70 | 988.57 |
| 4 (9) | 1338.00 | 704.36 |
| 5 (10) | 1953.80 | 920.44 |
| 6 (8) | 2447.63 | 590.64 |
| 7 (10) | 1974.40 | 638.05 |
| 8 (11) | 2157.27 | 715.10 |
| 9 (9) | 2032.33 | 891.53 |
| 10 (9) | 3035.33 | 117.40 |

For comparison, the population has mean 2162.24 and SD 728.59.

```figure
ten
Ten sample means on one axis with a line at the population mean 2162.24.
```

Seven of the ten means fall below the population mean, three above. The lowest is 1338.00, the highest 3035.33, and no two are equal. Sample 8 misses by only about 5; sample 10 misses by 873.09. None lands exactly on 2162.24.

The standard deviations vary as well, from 117.40 to 988.57. So do the sample proportions above 2500: from 0 in sample 4 to 1 in sample 10.

Look at sample 10 more closely. Its nine wages are 3019, 3240, 3200, 3050, 3000, 3015, 2900, 2896, 2998, all near the top of the pay scale. It has the smallest SD of the ten and the largest miss. A small SD inside a sample does not show that its mean is close to the truth.

In real work you have one sample and no line at 2162.24 to compare with.

These ten are an example list, not proof of a fair random draw. Two of them are wider off than chance usually gives: in 400,000 computer runs, random samples of 9 (each wage put back before the next draw) never reached a mean of 3035.33, and only about 7 in 10,000 runs produced a mean of 1338.00 or lower. The point they show, that each sample gives a different mean, holds for random samples too.

## The sample mean is a random variable

Which members get picked is a matter of chance, so the value of the sample mean is also a matter of chance: it is a [random variable](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/). The same is true of $s^2$ and $\hat p$.

There is a letter convention to keep track. $\bar X$ is the sample mean before the sample is drawn: a random variable. $\bar x$ is the value that one particular sample gives: a plain number. $\mu$ is not random; it is fixed, only unknown.

**Sampling variation** is the fact that a statistic changes from one random sample to the next. Nobody made a mistake; it happens in perfectly fair samples. An earlier post called it [sampling noise](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/).

**Sampling error** is the difference between the estimate and the parameter for one sample. For sample 1 that is $1994.42 - 2162.24 = -167.82$. It usually cannot be computed, because the parameter is unknown.

The number of different samples of 10 that can be drawn from 100 people is about 17 trillion ($1.73 \times 10^{13}$), computed with [combinations](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/09-counting-permutations-and-combinations/).

## Larger samples, less spread

What if you drew samples of 40 instead of 10? Before looking at the picture, consider: what would happen to the spread of the means?

```figure
sizes
Thirty sample means from samples of 10 and thirty from samples of 40, drawn at random with replacement.
```

The figure shows random samples drawn by computer from the 100 wages, putting each wage back before the next draw. For samples of 10, the means range from about 1494 to 2638. For samples of 40, they range from about 1930 to 2355, packed much more tightly around the population mean.

The next table comes from 100,000 random samples of each size. It gives the range that holds the middle 95% of the means, and the share of the means that fall within 100 of $\mu$.

| Size | Middle 95% | Within 100 |
|---|---|---|
| 10 | 1690 to 2590 | 33% |
| 40 | 1930 to 2380 | 61% |

Larger random samples produce less sampling variation. High and low values cancel more completely. That said, one large sample can still miss by more than one small sample. It is the pattern over many samples that tightens.

Which values the sample mean can take, and how fast the spread falls with $n$, is the subject of the [next post in this series](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/).

### How large should a sample be?

There is no single right size. Two or three values are too unsteady to rely on. A very large sample brings its mean and SD close to the population's, yes, if picked fairly, but then its cost is near a census, so little is gained. The right size is worked out from how large an error is acceptable and how sure you want to be. That calculation belongs to [a later post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/05-confidence-intervals-and-sample-size/).

## What can go wrong

Any measured result can be split into three parts:

$$
\begin{aligned}
\text{observed} &= \text{truth} \\
  &\quad + \text{bias} \\
  &\quad + \text{random error}
\end{aligned}
$$

The truth is the parameter. **Bias** is a push in the same direction every time. **Random error** is different each time, as often too high as too low on average.

Before looking at the figure below, ask yourself: if you could make the sample larger while keeping the same method of picking, which of the two, bias or random error, would shrink?

```figure
targets
Four targets showing what happens with and without bias, and with small and large random error.
```

A larger sample, picked the same way, reduces random error. Bias stays. The dots in each target pull closer together, but if they were off-centre, they stay off-centre.

Bias comes from the way the sample is picked or the way the measurement is made: a list that leaves people out, asking only those easy to reach, people who refuse to answer, a badly worded question, a scale set wrong. For the wages example, asking only people in the head office would introduce bias if pay there differs from pay elsewhere. Asking 40 of them in place of 10 gives a steadier wrong answer.

Taking the first ten names on a list is not a random sample, unless the list order has nothing to do with wages.

The most dangerous case is bias with small random error. The estimates agree with each other, look trustworthy, and are all wrong. The repair for bias is a better way of picking or measuring, not a larger sample.

The word "bias" has three different uses. Here it means a systematic push in the result. A biased estimator is a rule that is wrong on average, such as dividing by $n$ for the variance. In a neural network, a bias is the number added to a weighted sum, which has nothing to do with the other two.

## Picking the sample

Sampling methods fall into two families, separated by one question: is each unit's chance of being picked known?

### Probability sampling

In probability sampling, every unit has a known chance above zero of being picked. Chance decides, not a person. "Probability" here is about the chance of being picked, not about the shape of the values.

The **sampling frame** is the list of all units to pick from. Anyone missing from the list can never be picked, no matter how fair the draw.

Four probability methods were [covered in an earlier post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/):

- **Simple random.** Every unit has the same chance, and every set of $n$ units is equally likely. At each draw the chance is $\frac{1}{N}$ with replacement. It works for any population, but when the population has very different groups, a small group may be missed by chance.
- **Systematic.** Units are in a list. Pick a random start, then take every $k$-th unit.
- **Stratified.** Split the population into groups that are alike inside (strata), then draw a random sample inside each stratum.
- **Cluster.** Pick whole groups at random and keep everyone in the chosen groups.

A fifth method, **multistage sampling**, picks units at random in steps, using smaller units each time. For example, a bank has 50 branches of 200 customers each. First pick 5 branches at random, then pick 20 customers at random in each chosen branch. That gives a sample of 100. Each customer's chance of being picked is $\frac{5}{50} \times \frac{20}{200} = \frac{1}{100}$. The difference from cluster sampling: in multistage you take a sample inside each chosen group, not everyone. Multistage is useful when no full list of the population exists, because only the lists of the chosen branches are needed.

### Systematic sampling, worked

Take $N = 900$ and $n = 100$. The sampling interval is

$$
k = \frac{N}{n}
  = \frac{900}{100} = 9
$$

Pick a random start from 1 to 9. Say you get 5. Then add 9 each time: 5, 14, 23, 32, and so on up to 896. The last unit is $5 + 99 \times 9 = 896$. That is 99 steps, because the first unit needs none. It is inside 900, so the sample fits.

Only the starting point is random. Each unit's chance of being picked is $\frac{1}{9}$, and there are only 9 possible samples. Systematic sampling fails when the list repeats with the same step as $k$.

```figure
pick
Systematic and stratified sampling with numbers: rows of 9 showing the picked column, and three strata bars with a sixth of each filled.
```

### Stratified sampling in proportion, worked

Suppose a population of 9000 is split into three strata of size 2000, 6000 and 1000. You need a total sample of 1500. The sampling fraction is $\frac{1500}{9000} = \frac{1}{6}$, applied to each stratum: $\frac{2000}{6} = 333.3$, $\frac{6000}{6} = 1000$, $\frac{1000}{6} = 166.7$. Rounded, that is 333, 1000 and 167, which adds to 1500.

Stratified sampling is useful when groups differ from each other but are alike inside: it then produces less [sampling variation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/) than a simple random sample of the same size. It requires knowing each unit's stratum beforehand.

To combine stratum results into one estimate, you take the average weighted by stratum size. With made-up stratum means of 10, 20 and 40, first multiply each mean by the size of its stratum and add, then divide by the size of the population:

$$
\begin{aligned}
2000 \times 10 &= 20000 \\
6000 \times 20 &= 120000 \\
1000 \times 40 &= 40000 \\
\text{total} &= 180000 \\
\frac{180000}{9000} &= 20
\end{aligned}
$$

The plain average of 10, 20 and 40 is 23.33, which is wrong because it counts the small stratum as much as the large one.

### Non-probability sampling

In non-probability sampling, some units' chances of being picked are unknown, and may be zero. A person's choice or ease of access decides who gets in.

| Method | Who gets in |
|---|---|
| Judgement (purposive) | Those an expert picks as typical |
| Convenience | Those easiest to reach |
| Quota | Fixed numbers per group, not picked at random |
| Snowball | People brought in by others |

Quota sampling looks like stratified sampling, but the difference matters. Inside each group, stratified sampling picks at random; quota sampling takes whoever comes.

Snowball sampling is for hidden groups that have no list, such as users of an illegal drug. Each participant brings in others.

The key drawback of non-probability methods is that the likely size of the error cannot be worked out. The formulas for sampling error use each unit's known chance of being picked. Without that, there is no way from the sample alone to tell how far off the estimate is, or in which direction.

Non-probability samples are still useful: for a first look, for trying out a questionnaire, or when no sampling frame exists. They are weak ground for statements about the whole population.

## Symbols

| Symbol | How to say it and what it means |
|---|---|
| $N$ | "capital N", size of the population |
| $n$ | "n", size of the sample |
| $\mu$ | "mu", population mean |
| $\sigma$, $\sigma^2$ | "sigma", "sigma squared", population SD and variance |
| $P$ | "capital P", population proportion |
| $\rho$ | "rho", population correlation |
| $\bar X$ | "X bar", the sample mean as a random variable |
| $\bar x$ | "x bar", its value for one sample |
| $s$, $s^2$ | "s", "s squared", sample SD and variance |
| $\hat p$ | "p hat", sample proportion |
| $r$ | "r", sample correlation |
| $k$ | "k", step in systematic sampling |

## What to remember

- A parameter describes the population: fixed, usually unknown. A statistic is computed from the sample: known, and it changes from sample to sample.
- An estimator is the rule. An estimate is the value the rule gives for one sample.
- The sample mean is a random variable. Its change from sample to sample is sampling variation. That variation is smaller for larger random samples.
- A larger sample reduces random error but does not reduce bias.
- In probability sampling, each unit's chance of being picked is known, so the likely size of the sampling error can be worked out. In non-probability sampling it cannot.
- The sample variance divides by $n - 1$, the degrees of freedom.

## Test yourself

1. Parameter or statistic? (a) Mean age of all 5000 students at a college. (b) Mean age of 60 of them. (c) Share of defects in 200 tested parts. (d) $\lambda$ of a Poisson distribution.

2. A random sample of four wages: 1000, 1500, 2500, 3000. What are the estimates of $\mu$ and $\sigma$? Which estimator did each use?

3. $N = 1200$, $n = 80$, systematic sampling, random start 7. What is $k$? What are the first four picks and the last?

4. Strata of size 500, 1500, 3000. Sample of 200, allocated in proportion. How many from each?

5. A news site asks its readers to vote; 200,000 answer. A rival asks 1000 people picked at random from the voters' list; nearly all answer. Which would you trust for all voters, and which part of the error does the first one's large size shrink?

6. Name the method: (a) An interviewer stops the first 50 men and 50 women in a shopping mall. (b) 50 men and 50 women drawn at random from the lists of men and of women. (c) 10 schools at random, then 30 pupils at random in each.

7. From an earlier post: a sample of six values has mean 10, and five of them add to 48. What is the sixth? How many degrees of freedom do the deviations have?

8. Draw from memory: the target for bias with small random error, and the target for no bias with large random error. What does a larger sample change in each case?

> **Answers.**
>
> 1. (a) Parameter. (b) Statistic. (c) Statistic. (d) Parameter.
>
> 2. $\bar x = \frac{8000}{4} = 2000$. Deviations: $-1000, -500, 500, 1000$. $SS = 2500000$. $s^2 = \frac{2500000}{3} \approx 833333$. $s \approx 912.87$. Estimators: the sample mean for $\mu$, the sample SD with $n - 1$ for $\sigma$.
>
> 3. $k = \frac{1200}{80} = 15$. First four: 7, 22, 37, 52. Last: $7 + 79 \times 15 = 1192$.
>
> 4. Total population is 5000. Share: $\frac{200}{5000} = 0.04$. From each stratum: 20, 60, 120.
>
> 5. Trust the second survey. The first is a convenience sample: its large size shrinks only the random error, while the bias stays.
>
> 6. (a) Quota. (b) Stratified. (c) Multistage.
>
> 7. The total of all six must be $6 \times 10 = 60$. The sixth value is $60 - 48 = 12$. Degrees of freedom: 5.
>
> 8. Bias with small random error: a tight group away from the cross. No bias with large random error: a wide group centred on the cross. A larger sample makes both groups tighter, but the first group stays off the cross.

## Figures

```html figure=who
<svg viewBox="0 0 300 224" role="img" aria-label="100 dots for the wages of 100 employees, 12 of them filled. An arrow leads down to a box with those 12: sample 1. The population mean 2162.24 is a parameter. The sample mean 1994.42 is a statistic.">
  <style>.who-pop { fill: none; stroke: var(--muted); } .who-in { fill: var(--accent); }</style>
  <defs><marker id="who-tip" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="8" markerHeight="8" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 Z"/></marker></defs>
  <text class="fig-text" x="8" y="16">population: 100 wages</text>
  <rect class="fig-box" x="8" y="24" width="284" height="84" rx="4"/>
  <g data-count="100">
    <circle class="who-pop" cx="22" cy="36" r="3" data-item=""/>
    <circle class="who-pop" cx="35.47" cy="36" r="3" data-item=""/>
    <circle class="who-in" cx="48.94" cy="36" r="4.5" data-item=""/>
    <circle class="who-pop" cx="62.41" cy="36" r="3" data-item=""/>
    <circle class="who-in" cx="75.88" cy="36" r="4.5" data-item=""/>
    <circle class="who-pop" cx="89.35" cy="36" r="3" data-item=""/>
    <circle class="who-in" cx="102.82" cy="36" r="4.5" data-item=""/>
    <circle class="who-pop" cx="116.29" cy="36" r="3" data-item=""/>
    <circle class="who-pop" cx="129.76" cy="36" r="3" data-item=""/>
    <circle class="who-in" cx="143.23" cy="36" r="4.5" data-item=""/>
    <circle class="who-pop" cx="156.7" cy="36" r="3" data-item=""/>
    <circle class="who-pop" cx="170.17" cy="36" r="3" data-item=""/>
    <circle class="who-pop" cx="183.64" cy="36" r="3" data-item=""/>
    <circle class="who-pop" cx="197.11" cy="36" r="3" data-item=""/>
    <circle class="who-pop" cx="210.58" cy="36" r="3" data-item=""/>
    <circle class="who-pop" cx="224.05" cy="36" r="3" data-item=""/>
    <circle class="who-pop" cx="237.52" cy="36" r="3" data-item=""/>
    <circle class="who-pop" cx="250.99" cy="36" r="3" data-item=""/>
    <circle class="who-pop" cx="264.46" cy="36" r="3" data-item=""/>
    <circle class="who-in" cx="277.93" cy="36" r="4.5" data-item=""/>
    <circle class="who-pop" cx="22" cy="51" r="3" data-item=""/>
    <circle class="who-pop" cx="35.47" cy="51" r="3" data-item=""/>
    <circle class="who-pop" cx="48.94" cy="51" r="3" data-item=""/>
    <circle class="who-pop" cx="62.41" cy="51" r="3" data-item=""/>
    <circle class="who-pop" cx="75.88" cy="51" r="3" data-item=""/>
    <circle class="who-in" cx="89.35" cy="51" r="4.5" data-item=""/>
    <circle class="who-pop" cx="102.82" cy="51" r="3" data-item=""/>
    <circle class="who-in" cx="116.29" cy="51" r="4.5" data-item=""/>
    <circle class="who-pop" cx="129.76" cy="51" r="3" data-item=""/>
    <circle class="who-pop" cx="143.23" cy="51" r="3" data-item=""/>
    <circle class="who-pop" cx="156.7" cy="51" r="3" data-item=""/>
    <circle class="who-pop" cx="170.17" cy="51" r="3" data-item=""/>
    <circle class="who-pop" cx="183.64" cy="51" r="3" data-item=""/>
    <circle class="who-in" cx="197.11" cy="51" r="4.5" data-item=""/>
    <circle class="who-pop" cx="210.58" cy="51" r="3" data-item=""/>
    <circle class="who-pop" cx="224.05" cy="51" r="3" data-item=""/>
    <circle class="who-pop" cx="237.52" cy="51" r="3" data-item=""/>
    <circle class="who-pop" cx="250.99" cy="51" r="3" data-item=""/>
    <circle class="who-pop" cx="264.46" cy="51" r="3" data-item=""/>
    <circle class="who-pop" cx="277.93" cy="51" r="3" data-item=""/>
    <circle class="who-pop" cx="22" cy="66" r="3" data-item=""/>
    <circle class="who-pop" cx="35.47" cy="66" r="3" data-item=""/>
    <circle class="who-pop" cx="48.94" cy="66" r="3" data-item=""/>
    <circle class="who-pop" cx="62.41" cy="66" r="3" data-item=""/>
    <circle class="who-pop" cx="75.88" cy="66" r="3" data-item=""/>
    <circle class="who-pop" cx="89.35" cy="66" r="3" data-item=""/>
    <circle class="who-pop" cx="102.82" cy="66" r="3" data-item=""/>
    <circle class="who-pop" cx="116.29" cy="66" r="3" data-item=""/>
    <circle class="who-pop" cx="129.76" cy="66" r="3" data-item=""/>
    <circle class="who-pop" cx="143.23" cy="66" r="3" data-item=""/>
    <circle class="who-pop" cx="156.7" cy="66" r="3" data-item=""/>
    <circle class="who-pop" cx="170.17" cy="66" r="3" data-item=""/>
    <circle class="who-pop" cx="183.64" cy="66" r="3" data-item=""/>
    <circle class="who-pop" cx="197.11" cy="66" r="3" data-item=""/>
    <circle class="who-in" cx="210.58" cy="66" r="4.5" data-item=""/>
    <circle class="who-pop" cx="224.05" cy="66" r="3" data-item=""/>
    <circle class="who-pop" cx="237.52" cy="66" r="3" data-item=""/>
    <circle class="who-pop" cx="250.99" cy="66" r="3" data-item=""/>
    <circle class="who-pop" cx="264.46" cy="66" r="3" data-item=""/>
    <circle class="who-pop" cx="277.93" cy="66" r="3" data-item=""/>
    <circle class="who-pop" cx="22" cy="81" r="3" data-item=""/>
    <circle class="who-pop" cx="35.47" cy="81" r="3" data-item=""/>
    <circle class="who-pop" cx="48.94" cy="81" r="3" data-item=""/>
    <circle class="who-in" cx="62.41" cy="81" r="4.5" data-item=""/>
    <circle class="who-pop" cx="75.88" cy="81" r="3" data-item=""/>
    <circle class="who-pop" cx="89.35" cy="81" r="3" data-item=""/>
    <circle class="who-pop" cx="102.82" cy="81" r="3" data-item=""/>
    <circle class="who-pop" cx="116.29" cy="81" r="3" data-item=""/>
    <circle class="who-pop" cx="129.76" cy="81" r="3" data-item=""/>
    <circle class="who-pop" cx="143.23" cy="81" r="3" data-item=""/>
    <circle class="who-pop" cx="156.7" cy="81" r="3" data-item=""/>
    <circle class="who-pop" cx="170.17" cy="81" r="3" data-item=""/>
    <circle class="who-pop" cx="183.64" cy="81" r="3" data-item=""/>
    <circle class="who-pop" cx="197.11" cy="81" r="3" data-item=""/>
    <circle class="who-pop" cx="210.58" cy="81" r="3" data-item=""/>
    <circle class="who-pop" cx="224.05" cy="81" r="3" data-item=""/>
    <circle class="who-in" cx="237.52" cy="81" r="4.5" data-item=""/>
    <circle class="who-pop" cx="250.99" cy="81" r="3" data-item=""/>
    <circle class="who-pop" cx="264.46" cy="81" r="3" data-item=""/>
    <circle class="who-pop" cx="277.93" cy="81" r="3" data-item=""/>
    <circle class="who-pop" cx="22" cy="96" r="3" data-item=""/>
    <circle class="who-pop" cx="35.47" cy="96" r="3" data-item=""/>
    <circle class="who-pop" cx="48.94" cy="96" r="3" data-item=""/>
    <circle class="who-pop" cx="62.41" cy="96" r="3" data-item=""/>
    <circle class="who-pop" cx="75.88" cy="96" r="3" data-item=""/>
    <circle class="who-pop" cx="89.35" cy="96" r="3" data-item=""/>
    <circle class="who-pop" cx="102.82" cy="96" r="3" data-item=""/>
    <circle class="who-pop" cx="116.29" cy="96" r="3" data-item=""/>
    <circle class="who-pop" cx="129.76" cy="96" r="3" data-item=""/>
    <circle class="who-pop" cx="143.23" cy="96" r="3" data-item=""/>
    <circle class="who-pop" cx="156.7" cy="96" r="3" data-item=""/>
    <circle class="who-pop" cx="170.17" cy="96" r="3" data-item=""/>
    <circle class="who-pop" cx="183.64" cy="96" r="3" data-item=""/>
    <circle class="who-pop" cx="197.11" cy="96" r="3" data-item=""/>
    <circle class="who-pop" cx="210.58" cy="96" r="3" data-item=""/>
    <circle class="who-pop" cx="224.05" cy="96" r="3" data-item=""/>
    <circle class="who-pop" cx="237.52" cy="96" r="3" data-item=""/>
    <circle class="who-pop" cx="250.99" cy="96" r="3" data-item=""/>
    <circle class="who-in" cx="264.46" cy="96" r="4.5" data-item=""/>
    <circle class="who-pop" cx="277.93" cy="96" r="3" data-item=""/>
  </g>
  <text class="fig-note" x="8" y="126">mean 2162.24: a parameter</text>
  <line class="fig-line" x1="100" y1="136" x2="100" y2="166" marker-end="url(#who-tip)"/>
  <text class="fig-note" x="112" y="155">pick 12 of them</text>
  <rect class="fig-box fig-focus" x="8" y="168" width="184" height="28" rx="4"/>
  <g data-count="12">
    <circle class="who-in" cx="22.5" cy="182" r="4.5" data-item=""/>
    <circle class="who-in" cx="36.5" cy="182" r="4.5" data-item=""/>
    <circle class="who-in" cx="50.5" cy="182" r="4.5" data-item=""/>
    <circle class="who-in" cx="64.5" cy="182" r="4.5" data-item=""/>
    <circle class="who-in" cx="78.5" cy="182" r="4.5" data-item=""/>
    <circle class="who-in" cx="92.5" cy="182" r="4.5" data-item=""/>
    <circle class="who-in" cx="106.5" cy="182" r="4.5" data-item=""/>
    <circle class="who-in" cx="120.5" cy="182" r="4.5" data-item=""/>
    <circle class="who-in" cx="134.5" cy="182" r="4.5" data-item=""/>
    <circle class="who-in" cx="148.5" cy="182" r="4.5" data-item=""/>
    <circle class="who-in" cx="162.5" cy="182" r="4.5" data-item=""/>
    <circle class="who-in" cx="176.5" cy="182" r="4.5" data-item=""/>
  </g>
  <text class="fig-text" x="200" y="186">sample 1</text>
  <text class="fig-note" x="8" y="214">mean 1994.42: a statistic</text>
</svg>
```

```html figure=pick
<svg viewBox="0 0 300 258" role="img" aria-label="Top: units 1 to 36 in rows of 9. Units 5, 14, 23 and 32 are filled, one under the other, and the list goes on up to 896 of 900. Bottom: three strata as bars, a sixth of each filled: 333 of 2000, 1000 of 6000, 167 of 1000.">
  <style>.pick-on { fill: var(--accent); } .fig-text.pick-num { fill: var(--bg); } .pick-bar { fill: none; stroke: var(--muted); }</style>
  <text class="fig-text" x="8" y="16">systematic: every 9th unit</text>
  <text class="fig-note" x="22" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="53" y="40" text-anchor="middle">2</text>
  <text class="fig-note" x="84" y="40" text-anchor="middle">3</text>
  <text class="fig-note" x="115" y="40" text-anchor="middle">4</text>
  <rect class="pick-on" x="133" y="26" width="26" height="20" rx="3"/>
  <text class="fig-text pick-num" x="146" y="40" text-anchor="middle">5</text>
  <text class="fig-note" x="177" y="40" text-anchor="middle">6</text>
  <text class="fig-note" x="208" y="40" text-anchor="middle">7</text>
  <text class="fig-note" x="239" y="40" text-anchor="middle">8</text>
  <text class="fig-note" x="270" y="40" text-anchor="middle">9</text>
  <text class="fig-note" x="22" y="64" text-anchor="middle">10</text>
  <text class="fig-note" x="53" y="64" text-anchor="middle">11</text>
  <text class="fig-note" x="84" y="64" text-anchor="middle">12</text>
  <text class="fig-note" x="115" y="64" text-anchor="middle">13</text>
  <rect class="pick-on" x="133" y="50" width="26" height="20" rx="3"/>
  <text class="fig-text pick-num" x="146" y="64" text-anchor="middle">14</text>
  <text class="fig-note" x="177" y="64" text-anchor="middle">15</text>
  <text class="fig-note" x="208" y="64" text-anchor="middle">16</text>
  <text class="fig-note" x="239" y="64" text-anchor="middle">17</text>
  <text class="fig-note" x="270" y="64" text-anchor="middle">18</text>
  <text class="fig-note" x="22" y="88" text-anchor="middle">19</text>
  <text class="fig-note" x="53" y="88" text-anchor="middle">20</text>
  <text class="fig-note" x="84" y="88" text-anchor="middle">21</text>
  <text class="fig-note" x="115" y="88" text-anchor="middle">22</text>
  <rect class="pick-on" x="133" y="74" width="26" height="20" rx="3"/>
  <text class="fig-text pick-num" x="146" y="88" text-anchor="middle">23</text>
  <text class="fig-note" x="177" y="88" text-anchor="middle">24</text>
  <text class="fig-note" x="208" y="88" text-anchor="middle">25</text>
  <text class="fig-note" x="239" y="88" text-anchor="middle">26</text>
  <text class="fig-note" x="270" y="88" text-anchor="middle">27</text>
  <text class="fig-note" x="22" y="112" text-anchor="middle">28</text>
  <text class="fig-note" x="53" y="112" text-anchor="middle">29</text>
  <text class="fig-note" x="84" y="112" text-anchor="middle">30</text>
  <text class="fig-note" x="115" y="112" text-anchor="middle">31</text>
  <rect class="pick-on" x="133" y="98" width="26" height="20" rx="3"/>
  <text class="fig-text pick-num" x="146" y="112" text-anchor="middle">32</text>
  <text class="fig-note" x="177" y="112" text-anchor="middle">33</text>
  <text class="fig-note" x="208" y="112" text-anchor="middle">34</text>
  <text class="fig-note" x="239" y="112" text-anchor="middle">35</text>
  <text class="fig-note" x="270" y="112" text-anchor="middle">36</text>
  <text class="fig-note" x="8" y="134">and so on, up to 896 of 900</text>
  <text class="fig-text" x="8" y="166">stratified: a sixth of each</text>
  <rect class="pick-bar" x="8" y="176" width="62" height="16"/>
  <rect class="pick-on" x="8" y="176" width="10.33" height="16"/>
  <text class="fig-note" x="78" y="188">333 of 2000</text>
  <rect class="pick-bar" x="8" y="202" width="186" height="16"/>
  <rect class="pick-on" x="8" y="202" width="31" height="16"/>
  <text class="fig-note" x="202" y="214">1000 of 6000</text>
  <rect class="pick-bar" x="8" y="228" width="31" height="16"/>
  <rect class="pick-on" x="8" y="228" width="5.17" height="16"/>
  <text class="fig-note" x="47" y="240">167 of 1000</text>
</svg>
```

```html figure=targets
<svg viewBox="0 0 300 300" role="img" aria-label="Four targets with the truth as a cross at the centre and eight dots for the estimates of eight samples. No bias, small random error: a tight group on the cross. No bias, large random error: a wide group around the cross. Bias, small random error: a tight group up and to the right of the cross. Bias, large random error: a wide group, also centred up and to the right.">
  <style>.targets-dot { fill: var(--accent); } .targets-truth { stroke: var(--fg); stroke-width: 2; }</style>
  <text class="fig-text" x="76" y="16" text-anchor="middle">no bias</text>
  <text class="fig-note" x="76" y="140" text-anchor="middle">small random error</text>
  <circle class="fig-line" cx="76" cy="76" r="48"/>
  <circle class="fig-line" cx="76" cy="76" r="32"/>
  <circle class="fig-line" cx="76" cy="76" r="16"/>
  <circle class="targets-dot" cx="73.95" cy="78.34" r="3"/>
  <circle class="targets-dot" cx="80.15" cy="77.96" r="3"/>
  <circle class="targets-dot" cx="84.6" cy="68.89" r="3"/>
  <circle class="targets-dot" cx="74.14" cy="70.15" r="3"/>
  <circle class="targets-dot" cx="68.18" cy="73.8" r="3"/>
  <circle class="targets-dot" cx="77.22" cy="90.72" r="3"/>
  <circle class="targets-dot" cx="79.7" cy="63.92" r="3"/>
  <circle class="targets-dot" cx="70.06" cy="84.23" r="3"/>
  <line class="targets-truth" x1="71" y1="76" x2="81" y2="76"/>
  <line class="targets-truth" x1="76" y1="71" x2="76" y2="81"/>
  <text class="fig-text" x="224" y="16" text-anchor="middle">no bias</text>
  <text class="fig-note" x="224" y="140" text-anchor="middle">large random error</text>
  <circle class="fig-line" cx="224" cy="76" r="48"/>
  <circle class="fig-line" cx="224" cy="76" r="32"/>
  <circle class="fig-line" cx="224" cy="76" r="16"/>
  <circle class="targets-dot" cx="214.92" cy="52.6" r="3"/>
  <circle class="targets-dot" cx="225.6" cy="85.8" r="3"/>
  <circle class="targets-dot" cx="195.9" cy="73.21" r="3"/>
  <circle class="targets-dot" cx="206.88" cy="91.16" r="3"/>
  <circle class="targets-dot" cx="256.11" cy="75.62" r="3"/>
  <circle class="targets-dot" cx="203.23" cy="86.64" r="3"/>
  <circle class="targets-dot" cx="241.29" cy="77.5" r="3"/>
  <circle class="targets-dot" cx="248.07" cy="65.47" r="3"/>
  <line class="targets-truth" x1="219" y1="76" x2="229" y2="76"/>
  <line class="targets-truth" x1="224" y1="71" x2="224" y2="81"/>
  <text class="fig-text" x="76" y="166" text-anchor="middle">bias</text>
  <text class="fig-note" x="76" y="290" text-anchor="middle">small random error</text>
  <circle class="fig-line" cx="76" cy="226" r="48"/>
  <circle class="fig-line" cx="76" cy="226" r="32"/>
  <circle class="fig-line" cx="76" cy="226" r="16"/>
  <circle class="targets-dot" cx="88.51" cy="205.24" r="3"/>
  <circle class="targets-dot" cx="98.9" cy="210.69" r="3"/>
  <circle class="targets-dot" cx="96.54" cy="203.7" r="3"/>
  <circle class="targets-dot" cx="105.15" cy="208.44" r="3"/>
  <circle class="targets-dot" cx="94.1" cy="214.12" r="3"/>
  <circle class="targets-dot" cx="88.58" cy="214.75" r="3"/>
  <circle class="targets-dot" cx="96.66" cy="195.99" r="3"/>
  <circle class="targets-dot" cx="107.56" cy="203.06" r="3"/>
  <line class="targets-truth" x1="71" y1="226" x2="81" y2="226"/>
  <line class="targets-truth" x1="76" y1="221" x2="76" y2="231"/>
  <text class="fig-text" x="224" y="166" text-anchor="middle">bias</text>
  <text class="fig-note" x="224" y="290" text-anchor="middle">large random error</text>
  <circle class="fig-line" cx="224" cy="226" r="48"/>
  <circle class="fig-line" cx="224" cy="226" r="32"/>
  <circle class="fig-line" cx="224" cy="226" r="16"/>
  <circle class="targets-dot" cx="221.29" cy="191.11" r="3"/>
  <circle class="targets-dot" cx="241.11" cy="223.33" r="3"/>
  <circle class="targets-dot" cx="235.45" cy="215.83" r="3"/>
  <circle class="targets-dot" cx="242.96" cy="214.7" r="3"/>
  <circle class="targets-dot" cx="254.05" cy="215.54" r="3"/>
  <circle class="targets-dot" cx="247.49" cy="196.89" r="3"/>
  <circle class="targets-dot" cx="261.84" cy="210.62" r="3"/>
  <circle class="targets-dot" cx="239.8" cy="203.99" r="3"/>
  <line class="targets-truth" x1="219" y1="226" x2="229" y2="226"/>
  <line class="targets-truth" x1="224" y1="221" x2="224" y2="231"/>
</svg>
```

```html figure=ten
<svg viewBox="0 0 300 122" role="img" aria-label="Ten sample means as dots on one axis, with a line at the population mean 2162.24. Seven dots lie below the line, from 1338.00, and three above it, up to 3035.33. Sample 8, at 2157.27, almost touches the line.">
  <style>.ten-dot { fill: var(--accent); } .ten-mu { stroke: var(--fg); stroke-width: 2; }</style>
  <text class="fig-text" x="144.29" y="16" text-anchor="middle">population mean 2162.24</text>
  <line class="ten-mu" x1="144.29" y1="22" x2="144.29" y2="96"/>
  <circle class="ten-dot" cx="19.74" cy="88" r="4.5"/>
  <circle class="ten-dot" cx="99.63" cy="88" r="4.5"/>
  <circle class="ten-dot" cx="112.8" cy="88" r="4.5"/>
  <circle class="ten-dot" cx="115.91" cy="77" r="4.5"/>
  <circle class="ten-dot" cx="118.93" cy="66" r="4.5"/>
  <circle class="ten-dot" cx="124.66" cy="88" r="4.5"/>
  <circle class="ten-dot" cx="143.54" cy="88" r="4.5"/>
  <circle class="ten-dot" cx="187.42" cy="88" r="4.5"/>
  <circle class="ten-dot" cx="245.23" cy="88" r="4.5"/>
  <circle class="ten-dot" cx="276.23" cy="88" r="4.5"/>
  <text class="fig-note" x="8" y="72">sample 4</text>
  <text class="fig-note" x="292" y="72" text-anchor="end">sample 10</text>
  <line class="fig-line" x1="8" y1="96" x2="292" y2="96"/>
  <line class="fig-line" x1="44.22" y1="96" x2="44.22" y2="101"/>
  <text class="fig-note" x="44.22" y="114" text-anchor="middle">1500</text>
  <line class="fig-line" x1="119.78" y1="96" x2="119.78" y2="101"/>
  <text class="fig-note" x="119.78" y="114" text-anchor="middle">2000</text>
  <line class="fig-line" x1="195.33" y1="96" x2="195.33" y2="101"/>
  <text class="fig-note" x="195.33" y="114" text-anchor="middle">2500</text>
  <line class="fig-line" x1="270.89" y1="96" x2="270.89" y2="101"/>
  <text class="fig-note" x="270.89" y="114" text-anchor="middle">3000</text>
</svg>
```

```html figure=sizes
<svg viewBox="0 0 300 252" role="img" aria-label="Two rows of 30 sample means on one axis. Samples of 10: means from about 1494 to 2638. Samples of 40: means from about 1930 to 2355, packed closer to the population mean.">
  <style>.sizes-dot { fill: var(--accent); } .sizes-mu { stroke: var(--fg); stroke-width: 2; }</style>
  <text class="fig-text" x="144.29" y="16" text-anchor="middle">population mean</text>
  <line class="sizes-mu" x1="144.29" y1="22" x2="144.29" y2="126"/>
  <text class="fig-text" x="8" y="64">samples of 10</text>
  <g data-count="30">
    <circle class="sizes-dot" cx="162.29" cy="121" r="4" data-item=""/>
    <circle class="sizes-dot" cx="171.29" cy="121" r="4" data-item=""/>
    <circle class="sizes-dot" cx="126.29" cy="121" r="4" data-item=""/>
    <circle class="sizes-dot" cx="126.29" cy="112" r="4" data-item=""/>
    <circle class="sizes-dot" cx="171.29" cy="112" r="4" data-item=""/>
    <circle class="sizes-dot" cx="189.29" cy="121" r="4" data-item=""/>
    <circle class="sizes-dot" cx="99.29" cy="121" r="4" data-item=""/>
    <circle class="sizes-dot" cx="162.29" cy="112" r="4" data-item=""/>
    <circle class="sizes-dot" cx="144.29" cy="121" r="4" data-item=""/>
    <circle class="sizes-dot" cx="117.29" cy="121" r="4" data-item=""/>
    <circle class="sizes-dot" cx="126.29" cy="103" r="4" data-item=""/>
    <circle class="sizes-dot" cx="135.29" cy="121" r="4" data-item=""/>
    <circle class="sizes-dot" cx="117.29" cy="112" r="4" data-item=""/>
    <circle class="sizes-dot" cx="216.29" cy="121" r="4" data-item=""/>
    <circle class="sizes-dot" cx="180.29" cy="121" r="4" data-item=""/>
    <circle class="sizes-dot" cx="144.29" cy="112" r="4" data-item=""/>
    <circle class="sizes-dot" cx="171.29" cy="103" r="4" data-item=""/>
    <circle class="sizes-dot" cx="171.29" cy="94" r="4" data-item=""/>
    <circle class="sizes-dot" cx="135.29" cy="112" r="4" data-item=""/>
    <circle class="sizes-dot" cx="135.29" cy="103" r="4" data-item=""/>
    <circle class="sizes-dot" cx="117.29" cy="103" r="4" data-item=""/>
    <circle class="sizes-dot" cx="135.29" cy="94" r="4" data-item=""/>
    <circle class="sizes-dot" cx="126.29" cy="94" r="4" data-item=""/>
    <circle class="sizes-dot" cx="126.29" cy="85" r="4" data-item=""/>
    <circle class="sizes-dot" cx="189.29" cy="112" r="4" data-item=""/>
    <circle class="sizes-dot" cx="126.29" cy="76" r="4" data-item=""/>
    <circle class="sizes-dot" cx="171.29" cy="85" r="4" data-item=""/>
    <circle class="sizes-dot" cx="207.29" cy="121" r="4" data-item=""/>
    <circle class="sizes-dot" cx="45.29" cy="121" r="4" data-item=""/>
    <circle class="sizes-dot" cx="171.29" cy="76" r="4" data-item=""/>
  </g>
  <line class="fig-line" x1="8" y1="126" x2="292" y2="126"/>
  <line class="fig-line" x1="44.22" y1="126" x2="44.22" y2="131"/>
  <text class="fig-note" x="44.22" y="144" text-anchor="middle">1500</text>
  <line class="fig-line" x1="119.78" y1="126" x2="119.78" y2="131"/>
  <text class="fig-note" x="119.78" y="144" text-anchor="middle">2000</text>
  <line class="fig-line" x1="195.33" y1="126" x2="195.33" y2="131"/>
  <text class="fig-note" x="195.33" y="144" text-anchor="middle">2500</text>
  <line class="fig-line" x1="270.89" y1="126" x2="270.89" y2="131"/>
  <text class="fig-note" x="270.89" y="144" text-anchor="middle">3000</text>
  <line class="sizes-mu" x1="144.29" y1="148" x2="144.29" y2="226"/>
  <text class="fig-text" x="8" y="164">samples of 40</text>
  <g data-count="30">
    <circle class="sizes-dot" cx="153.29" cy="221" r="4" data-item=""/>
    <circle class="sizes-dot" cx="144.29" cy="221" r="4" data-item=""/>
    <circle class="sizes-dot" cx="153.29" cy="212" r="4" data-item=""/>
    <circle class="sizes-dot" cx="162.29" cy="221" r="4" data-item=""/>
    <circle class="sizes-dot" cx="171.29" cy="221" r="4" data-item=""/>
    <circle class="sizes-dot" cx="117.29" cy="221" r="4" data-item=""/>
    <circle class="sizes-dot" cx="135.29" cy="221" r="4" data-item=""/>
    <circle class="sizes-dot" cx="135.29" cy="212" r="4" data-item=""/>
    <circle class="sizes-dot" cx="153.29" cy="203" r="4" data-item=""/>
    <circle class="sizes-dot" cx="153.29" cy="194" r="4" data-item=""/>
    <circle class="sizes-dot" cx="135.29" cy="203" r="4" data-item=""/>
    <circle class="sizes-dot" cx="135.29" cy="194" r="4" data-item=""/>
    <circle class="sizes-dot" cx="171.29" cy="212" r="4" data-item=""/>
    <circle class="sizes-dot" cx="153.29" cy="185" r="4" data-item=""/>
    <circle class="sizes-dot" cx="126.29" cy="221" r="4" data-item=""/>
    <circle class="sizes-dot" cx="162.29" cy="212" r="4" data-item=""/>
    <circle class="sizes-dot" cx="135.29" cy="185" r="4" data-item=""/>
    <circle class="sizes-dot" cx="144.29" cy="212" r="4" data-item=""/>
    <circle class="sizes-dot" cx="117.29" cy="212" r="4" data-item=""/>
    <circle class="sizes-dot" cx="108.29" cy="221" r="4" data-item=""/>
    <circle class="sizes-dot" cx="117.29" cy="203" r="4" data-item=""/>
    <circle class="sizes-dot" cx="171.29" cy="203" r="4" data-item=""/>
    <circle class="sizes-dot" cx="153.29" cy="176" r="4" data-item=""/>
    <circle class="sizes-dot" cx="144.29" cy="203" r="4" data-item=""/>
    <circle class="sizes-dot" cx="144.29" cy="194" r="4" data-item=""/>
    <circle class="sizes-dot" cx="108.29" cy="212" r="4" data-item=""/>
    <circle class="sizes-dot" cx="135.29" cy="176" r="4" data-item=""/>
    <circle class="sizes-dot" cx="162.29" cy="203" r="4" data-item=""/>
    <circle class="sizes-dot" cx="117.29" cy="194" r="4" data-item=""/>
    <circle class="sizes-dot" cx="126.29" cy="212" r="4" data-item=""/>
  </g>
  <line class="fig-line" x1="8" y1="226" x2="292" y2="226"/>
  <line class="fig-line" x1="44.22" y1="226" x2="44.22" y2="231"/>
  <text class="fig-note" x="44.22" y="244" text-anchor="middle">1500</text>
  <line class="fig-line" x1="119.78" y1="226" x2="119.78" y2="231"/>
  <text class="fig-note" x="119.78" y="244" text-anchor="middle">2000</text>
  <line class="fig-line" x1="195.33" y1="226" x2="195.33" y2="231"/>
  <text class="fig-note" x="195.33" y="244" text-anchor="middle">2500</text>
  <line class="fig-line" x1="270.89" y1="226" x2="270.89" y2="231"/>
  <text class="fig-note" x="270.89" y="244" text-anchor="middle">3000</text>
</svg>
```
