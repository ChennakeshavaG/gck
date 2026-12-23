# Facts for "The sampling distribution of a proportion"

Fragments on purpose: facts only, no wording to reuse. Table values to 4 decimals, $z$ rounded to 2 decimals before the table. A computer without rounding can differ in the fourth decimal.

## Links (full addresses, use each once or more)
- sampling distribution, standard error, $\mu_{\bar x} = \mu$, $\sigma_{\bar x} = \frac{\sigma}{\sqrt n}$, four times the sample halves it: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/
- the central limit theorem, how large is large, the rule $n \ge 30$, very lopsided populations: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/02-the-central-limit-theorem/
- Bernoulli (one trial, mean $p$, variance $pq$), binomial (mean $np$, SD $\sqrt{npq}$), its four conditions: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/
- $z$, the z table, left area $F(z)$, right side, negative $z$, between two values: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/
- proportion, a share between 0 and 1: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/
- a constant factor comes out of an SD: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/
- z score of a sample mean, finite population correction factor, the 5% rule: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/03-probabilities-for-a-sample-mean/
- normal approximation to the binomial, continuity correction for a count: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/05-the-normal-approximation-to-the-binomial/
- name only, no link: populations, samples and statistics (a post of the week before); confidence intervals (the post after)

## What problem this solves
- a new drug cures 60% of patients. 120 patients picked at random. chance that at least half of these 120 are cured?
- each patient gives yes or no, not a number to average. what comes out of the sample is a share, not a mean
- same question as for a mean: how far can the share in one sample be from the share in the population?

## Two proportions
- population of $N$ members, $m$ of them have the characteristic (graduate, union member, cured). **population proportion**:

$$
P = \frac{m}{N}
$$

- also a probability: chance that one member picked at random has the characteristic
- example: $N$ = all people of a country, $m$ = the graduates among them. nobody can ask everyone, so $P$ is usually unknown
- sample of $n$ members, $x$ of them have it. **sample proportion**:

$$
\hat p = \frac{x}{n}
$$

- $\hat p$ said "p hat". 100 factory workers in a sample, 30 in a union: $\hat p = \frac{30}{100} = 0.30$. sample proportion, since the 100 are a sample
- $P$: fixed number of the population, a parameter. $\hat p$: changes from sample to sample, a statistic
- "proportion": share between 0 and 1 (link). 60% goes into the formulas as 0.6
- $Q = 1 - P$: share of the population without the characteristic. $1 - P$, never $P - 1$, which would be negative
- letters: capital $P$ alone = population proportion. $P(\dots)$ with a bracket = "probability of". same number as the small $p$ of the Bernoulli and binomial posts, $Q$ = the small $q$. some books write small $p$ for the sample proportion

## A proportion is a mean of 0s and 1s
- write 1 for a member who has the characteristic, 0 for one who has not
- five patients: 1, 0, 1, 1, 0. sum 3 = number cured. mean $\frac35 = 0.6$ = share cured
- so $\hat p$ is a sample mean $\bar x$ of 0s and 1s, and everything known about sample means applies
- population of 0s and 1s: mean $P$, variance $PQ$, SD $\sqrt{PQ}$ (Bernoulli, link)
- put $\mu = P$ and $\sigma = \sqrt{PQ}$ into the two rules for a mean (link):

$$
\mu_{\hat p} = P, \quad
\sigma_{\hat p} = \frac{\sqrt{PQ}}{\sqrt n} = \sqrt{\frac{PQ}{n}}
$$

- $\sigma_{\hat p}$: **standard error of the proportion**
- conditions: random sample. standard error also needs independent draws, or a sample under 5% of the population. both rules then hold for every $n$
- no separate $\sigma$ to be given in the question: $P$ alone fixes the spread
- $PQ$ largest at $P = 0.5$ (0.25), so for a given $n$ the standard error is at most $\frac{0.5}{\sqrt n}$. $n = 100$: 0.05 at $P = 0.5$, 0.046 at 0.3, 0.03 at 0.1, 0.014 at 0.02

### Sample from a small population
- drawn without replacement and $\frac nN \ge 0.05$: same correction factor as for a mean (link)

$$
\sigma_{\hat p} = \sqrt{\frac{N - n}{N - 1}}\sqrt{\frac{PQ}{n}}
$$

- population size not given, or huge: leave it out

## When the shape is close to normal. Figure `dots`
- central limit theorem (link) for a mean, so also for $\hat p$. independent draws, large $n$: $\hat p$ close to normal, mean $P$, SD $\sqrt{\frac{PQ}{n}}$
- how large: rule of thumb for a proportion

$$
nP \ge 15 \quad \text{and} \quad nQ \ge 15
$$

- $nP$ = expected number in the sample with the characteristic, $nQ$ = expected number without. both must be large enough
- why not $n \ge 30$: 0s and 1s with $P$ near 0 or 1 are very lopsided. $n = 100$, $P = 0.02$: $nP = 2$, and 13 samples in 100 have $\hat p = 0$ exactly ($0.98^{100} \approx 0.133$). not a bell, though $100 \ge 30$

| $P$ | $n$ must be at least |
| --- | --- |
| 0.5 | 30 |
| 0.3 | 50 |
| 0.1 | 150 |
| 0.02 | 750 |

- 15 is a rule of thumb. other books use 5 or 10. same rule as for the binomial count (link)
- z score, same pattern: value, less its mean, divided by its SD

$$
Z = \frac{\hat p - P}{\sqrt{PQ/n}}
$$

- under the root: the **population** values $P$ and $Q$, never $\hat p$. for a mean it was also the population's $\sigma$, not the SD of the sample
- question for the reader, before `dots`: true share 0.6, samples of 120. how many of 200 samples would have less than half cured?
- `dots`: made by a computer. 200 samples of 120 patients, true share 0.60. one dot = one **sample**, not one patient. pile around 0.60, lowest 0.47, highest 0.72. 2 of the 200 below 0.50, 198 at 0.50 or more. dashed line just left of 0.50, so that the dots at 0.50 count as "0.50 or more"
- mean of the 200 shares 0.602, SD 0.043. formula: $\sqrt{\frac{0.6 \times 0.4}{120}} \approx 0.0447$

## Which number is which?
- clue: whom is the number about?

| words in the question | about | letter |
| --- | --- | --- |
| "60% of patients are cured by the drug" | all patients | $P$ |
| "the true share is .4", "it is claimed that" | everyone | $P$ |
| "in a sample of 120, 50% or more" | the 120 only | $\hat p$ |
| "30 of the 100 workers asked" | the 100 only | $\hat p$ |

- the sample one stands beside a sample size. usually the probability is asked about it
- the population one is stated as true, or claimed for all

## Worked example: a cure rate of 60%. Figure `mirror`
- 60% of patients are cured by a new drug. random sample of 120. chance that 50% or more of them are cured?
- 60% is about all patients: $P = 0.6$, $Q = 0.4$. $n = 120$. wanted: $P(\hat p \ge 0.5)$
- shape: $nP = 72$, $nQ = 48$. both 15 or more
- no population size given, patients very many: no correction factor

$$
\begin{aligned}
\sigma_{\hat p} &= \sqrt{\frac{0.6 \times 0.4}{120}} \\
&= \sqrt{0.002} \approx 0.0447 \\
z &= \frac{0.5 - 0.6}{0.0447} \approx -2.24
\end{aligned}
$$

- area to the right of $-2.24$ = area to the left of $2.24$, mirror image. table: row 2.2, column .04
- $P(\hat p \ge 0.5) = P(Z \ge -2.24) = F(2.24) = 0.9875$
- longer way, same number: $1 - F(-2.24) = 1 - 0.0125$
- about 99 samples in 100. agrees with `dots`: 198 of 200
- `mirror`: upper bell, all to the right of $-2.24$ shaded. lower bell, all to the left of 2.24. each 0.9875. $z = -2.24$ is a share of 0.50, $z = 0$ a share of 0.60
- slip: $0.5 \times 0.5$ under the root. gives $z = -2.19$ and 0.9857. wrong, because 0.5 is the sample's share. here close to the right answer, so easy to miss. right: $0.6 \times 0.4$
- check of the sign: 0.5 is below 0.6, so $z$ negative, and "0.5 or more" holds the centre, so the answer must be above 0.5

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

- 0.9873, table 0.9875: the table route rounds $z$ from $-2.236$ to $-2.24$

## The same question as a count. Figure `same`
- "50% or more of 120" = "60 or more cured". number cured $x$: binomial, 120 trials, chance 0.6 (independent patients) (link)
- $\hat p = \frac xn$: the count divided by a fixed number. mean and SD divided by the same number (link)

| | count $x$ | share $\hat p$ |
| --- | --- | --- |
| centre | $nP = 72$ | $P = 0.6$ |
| SD | $\sqrt{nPQ} \approx 5.37$ | $\sqrt{\frac{PQ}{n}} \approx 0.0447$ |
| edge | 60 | 0.5 |
| $z$ | $\frac{60 - 72}{5.37} \approx -2.24$ | $\frac{0.5 - 0.6}{0.0447} \approx -2.24$ |

- same $z$ always: top and bottom both divided by $n$
- so: normal approximation to the binomial (link) and normal shape of $\hat p$ are one result, in two units. same condition too
- `same`: one set of bars, two axes. 60 patients over 0.50, 72 over 0.60. one SD = 5.37 patients = 0.0447 in share
- slip: mixing units. 60 with 0.0447, or 0.5 with 5.37
- in units of count the SD grows with $n$ ($\sqrt{nPQ}$), in units of share it falls ($\sqrt{\frac{PQ}{n}}$). 400 patients: 9.80 patients, 0.0245

### The continuity correction, and when to use it
- count moves in whole steps, normal curve is smooth. for a count: "60 or more" starts at 59.5 (continuity correction, link)
- $\hat p$ moves in steps of $\frac1n$. the same half step is $\frac{1}{2n}$: from $0.5$ to $0.5 - \frac{1}{240} \approx 0.4958$
- cure example with it: $z = \frac{59.5 - 72}{5.37} \approx -2.33$, 0.9901. without: 0.9875. exact binomial: 0.9895
- convention used in this post, and common in textbooks:
  - question about a **count** ("at least 60 patients"): use the correction
  - question about a **share** ("50% or more"): leave it out
- reason it can be left out: half step $\frac{1}{2n}$ shrinks faster than the standard error as $n$ grows. shift of $z$ is $\frac{0.5}{\sqrt{nPQ}}$: 0.09 for 120 patients, smaller for more
- leaving it out is a simplification. with it the answer is usually nearer the exact one: cure example 0.0020 off without, 0.0006 off with. gap larger for small $n$ and an edge near the centre. if a question asks for it, use it for a share too, with $\frac{1}{2n}$
- with the correction "50% or more" and "more than 50%" differ. without it they get the same number, since a smooth curve has no area at a single point

## Worked example: election night. Figure `election`
- two candidates. exit poll of $n$ voters at random. rule of a TV channel: forecast a win for candidate A when 55% or more of the sample voted for A
- true share $P$ of all voters decides who wins: above 0.5, A wins
- 100 voters. chance of the forecast "A wins" for three possible true shares. each: $nP$ and $nQ$ 15 or more. each $z = \frac{0.55 - P}{\sqrt{PQ/n}}$, right side

| true $P$ | SE | $z$ | forecast a win |
| --- | --- | --- | --- |
| .501 | 0.0500 | 0.98 | 0.1635 |
| .60 | 0.0490 | $-1.02$ | 0.8461 |
| .49 | 0.0500 | 1.20 | 0.1151 |

- one row in full, $P = .49$: $\sqrt{\frac{0.49 \times 0.51}{100}} \approx 0.0500$, $z = \frac{0.55 - 0.49}{0.0500} = 1.20$, $1 - F(1.20) = 1 - 0.8849 = 0.1151$
- standard error worked out again for each $P$, since $P$ is under the root
- two wrong calls:
  - A loses ($P = .49$), a win is forecast: 0.1151
  - A wins ($P = .60$), no win is forecast: $1 - 0.8461 = 0.1539$
- question for the reader, before the next table: 400 voters in place of 100. what happens to the standard error, and to the three chances?

| true $P$ | SE | $z$ | forecast a win |
| --- | --- | --- | --- |
| .501 | 0.0250 | 1.96 | 0.0250 |
| .60 | 0.0245 | $-2.04$ | 0.9793 |
| .49 | 0.0250 | 2.40 | 0.0082 |

- four times the sample: standard error halved, $z$ doubled
- the two wrong calls above (for $P = .49$ and $P = .60$) much rarer: 0.1151 to 0.0082, and 0.1539 to 0.0207
- but $P = .501$: A really wins, by a hair. the event "the channel forecasts a win for A" ($\hat p \ge 0.55$), which would be the right call, falls from 0.1635 to 0.0250. so the event "no win is forecast", though A wins, rises from 0.8365 to 0.9750. reason: .501 lies below the line at .55. a larger sample puts $\hat p$ nearer to $P$, so more surely below .55. the larger sample shows more clearly which side of .55 the true share is on, not which side of .50
- line at .55 in place of .50: a cautious rule. few false forecasts of a win, at the price of missing narrow wins
- `election`: true shares 0.49 (grey) and 0.60 (blue). line at 0.55. dark parts = wrong calls: grey past the line, blue short of the line. top $n = 100$, bottom $n = 400$, same axis and same vertical scale

## Between two values
- true share of voters for a proposal $P = .4$. sample of 200. chance that the sample proportion is between .40 and .45?
- $nP = 80$, $nQ = 120$. both 15 or more

$$
\begin{aligned}
\sigma_{\hat p} &= \sqrt{\frac{0.4 \times 0.6}{200}} \approx 0.0346 \\
z_1 &= \frac{0.40 - 0.40}{0.0346} = 0 \\
z_2 &= \frac{0.45 - 0.40}{0.0346} \approx 1.44
\end{aligned}
$$

- $F(1.44) - F(0) = 0.9251 - 0.5 = 0.4251$
- lower end is the centre itself, so $z = 0$ and left area exactly 0.5

## Order of work
1. about a share or about a mean of measurements? share: this post
2. which number is $P$ (everyone), which is $\hat p$ (the sample)
3. $nP$ and $nQ$ both 15 or more?
4. population size given, and sample 5% of it or more? correction factor
5. standard error with $P$ and $Q$
6. $z$, sketch, table

## Where it is used
- machine learning: accuracy on a test set = share of rows classified correctly = sample proportion. $P$ = accuracy over all rows the model could meet. needs independent test rows
- $P$ usually unknown. then $\hat p$ has to stand in for it under the root: with confidence intervals (post after, name only). in this post $P$ is always given or supposed

## Figures, in order
- `dots`: 200 samples of 120 patients, share cured in each
- `mirror`: area right of $-2.24$ and its mirror image, left of 2.24
- `same`: one set of bars above a count axis and a share axis
- `election`: true shares 0.49 and 0.60 against the 0.55 line, 100 and 400 voters

## Symbols
- $N$: "capital N", size of the population
- $m$: "m", number in the population with the characteristic
- $n$: "n", size of the sample
- $x$: "x", number in the sample with the characteristic
- $P$: "capital P", population proportion, $\frac mN$
- $Q$: "capital Q", $1 - P$
- $\hat p$: "p hat", sample proportion, $\frac xn$
- $\mu_{\hat p}$: "mu sub p hat", mean of all the sample proportions
- $\sigma_{\hat p}$: "sigma sub p hat", standard error of the proportion
- $F(z)$: "capital F of z", area to the left of $z$ under the standard normal curve

## To remember
- a proportion is a mean of 0s and 1s
- centre $P$, standard error $\sqrt{\frac{PQ}{n}}$, population values under the root
- close to normal when $nP$ and $nQ$ are both 15 or more. $n \ge 30$ alone is not enough
- count or share: same $z$. continuity correction for a count, usually left out for a share
- four times the sample halves the standard error

## Test yourself
Table values needed: $F(1.25) = 0.8944$, $F(1.33) = 0.9082$, $F(1.37) = 0.9147$, $F(1.5) = 0.9332$, $F(2) = 0.9772$.
1. $P$ or $\hat p$? (a) "10% of all parcels are returned" (b) "of 400 parcels checked, 13% were returned" (c) "the maker claims that 95% of its bulbs last a year" -> (a) $P$ (b) $\hat p$ (c) $P$, claimed for all bulbs
2. 10% of all parcels are returned. 400 parcels at random. chance that between 8% and 13% of them are returned? -> $nP = 40$, $nQ = 360$. SE $\sqrt{\frac{0.09}{400}} = 0.015$. $z = -1.33$ and $2$. $0.9772 - (1 - 0.9082) = 0.8854$
3. a classifier is right on 90% of all rows. test set of 400 independent rows. chance that the measured accuracy is 87% or less? -> $nP = 360$, $nQ = 40$. SE 0.015. $z = -2$. $1 - 0.9772 = 0.0228$
4. find the error: "$P = .36$, $n = 100$, chance of $\hat p$ below .42: SE $= \sqrt{\frac{0.42 \times 0.58}{100}}$" -> population values belong under the root. $\sqrt{\frac{0.36 \times 0.64}{100}} = 0.048$. $z = 1.25$, 0.8944
5. 5% of parts are faulty, $n = 100$. may the normal curve be used for the share of faulty parts? smallest $n$ for which it may? -> $nP = 5$, no, though $n \ge 30$. $0.05n \ge 15$ needs $n$ of 300 or more, so 300
6. a club has 500 members, 40% want new opening hours. 100 are asked, nobody twice. chance that 46% or more of them want it? -> $\frac{100}{500} = 20\%$, factor needed: $\sqrt{\frac{400}{499}} \approx 0.895$. SE $0.0490 \times 0.895 \approx 0.0439$. $z \approx 1.37$. $1 - 0.9147 = 0.0853$
7. cure example as a count, 60 or more of 120: mean, SD and $z$, without and with the continuity correction -> 72, 5.37. without: $-2.24$, as for the share. with: $\frac{59.5 - 72}{5.37} \approx -2.33$
8. from an earlier post: SE of a proportion is 0.04 with $n = 150$. which $n$ gives 0.02 -> $4 \times 150 = 600$
9. draw from memory: the bell for the share cured, with 0.60 and 0.50 marked and the wanted area shaded, and beside it the mirror image with 2.24 -> as in `mirror`
