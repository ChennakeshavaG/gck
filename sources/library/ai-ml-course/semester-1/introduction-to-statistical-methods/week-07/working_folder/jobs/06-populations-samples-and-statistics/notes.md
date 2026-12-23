# Facts for "Populations, samples and statistics"

Fragments on purpose: facts only, no wording to reuse. Means and SDs to 2 decimals.

## Links (full addresses, use each once or more)
- population, biased sample: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/
- random, systematic, stratified and cluster sampling taught in full, sampling noise and sampling bias: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/05-sampling-and-imbalanced-data/
- parameter as a number a model learns: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- mean, and that deviations from the mean add to 0: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/
- variance and SD: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/
- why $n - 1$, degrees of freedom, unbiased estimator: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-dividing-by-n-minus-1-and-two-coefficients/
- counting combinations: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/09-counting-permutations-and-combinations/
- random variable: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/
- binomial, $n$ and $p$: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/
- Poisson, $\lambda$: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/01-the-poisson-distribution/
- normal, $\mu$ and $\sigma^2$: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/
- what comes after this post, the pattern of all sample means: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/

## What problem this solves. Figure `who`
- a company, 100 employees, the wage of each. lowest 590, highest 3240. mean of all 100: 2162.24
- suppose only about ten wages can be seen. what can they say about the mean of all 100?
- 12 of the wages: 3000, 2486, 820, 1678, 2070, 2638, 2490, 1865, 1000, 2090, 596, 3200. total 23933, mean $\frac{23933}{12} = 1994.42$. misses by 167.82
- **population**: every case of interest (link). here all 100 wages. what counts as the population depends on the question. size $N$
- **sample**: a part of the population, here a set of wages, not one row. size $n$. even one value is a sample, though it says little
- **census**: collecting data from the whole population. **sample survey**: collecting it from a sample
- `who`: 100 dots, the 12 of sample 1 filled. mean of all 100 above, mean of the 12 below

### Why a sample
- cost: money, people, material
- time: a census can take longer than the answer stays useful
- population not reachable whole: endless (every part a machine will ever make), or measuring destroys the thing (life of a bulb)
- for the same resources, a sample allows more questions, or more care per case
- using a sample to estimate or test something about a population: **inferential statistics**
- works only if the sample is **representative**: about the same properties as the population, for the question asked

## Parameter and statistic
- **parameter**: a number that describes the population. fixed. usually unknown
- **statistic**: a number computed from the sample values alone, no unknown needed. known once the sample is in hand. changes from sample to sample
- one statistic, two statistics: a different sense from statistics, the subject

| | parameter | statistic |
| --- | --- | --- |
| mean | $\mu$ | $\bar x$ |
| variance | $\sigma^2$ | $s^2$ |
| proportion | $P$ | $\hat p$ |
| correlation | $\rho$ | $r$ |

- habit for remembering: population and parameter both begin with p, sample and statistic with s
- mostly Greek letters for the population. exception: $P$. some books write $p$ for the population proportion
- $P$ here is a proportion, not "probability of". but linked: pick one member at random, chance of having the property = $P$
- proportion: share with some property. example, people holding a PhD: too many people to check, so take a sample and compute its share
- worked, wages above 2500: 39 of the 100, $P = \frac{39}{100} = 0.39$. sample 1: 3000, 2638, 3200, so $\hat p = \frac{3}{12} = 0.25$
- correlation: how closely two columns move together along a line. named only, later post, no link
- a distribution's own constants are parameters too: binomial $n$ and $p$ (link), Poisson $\lambda$ (link), normal $\mu$ and $\sigma^2$ (link)
- in machine learning a parameter is a number the model learns, a weight (link). related: both are the unknown constants of a model, estimated from data

## Estimator and estimate
- **estimator**: a statistic used to estimate a parameter. the rule, before any data: "add the sample values, divide by $n$". the sample mean is an estimator of $\mu$, $s^2$ of $\sigma^2$, $\hat p$ of $P$
- **estimate**: the number the rule gives for one sample. 1994.42
- like a function and its return value: one function, a different value for each input
- question for the reader: sample 2 gives 2830.18. a new estimator or a new estimate? -> new estimate, same estimator

## The first sample in full: mean and SD
- $\bar x = \frac{23933}{12} = 1994.42$
- subtract 1994.42 from each value, square, add: $(3000 - 1994.42)^2 = 1011197.8$, $(2486 - 1994.42)^2 = 241654.2$, ..., $(3200 - 1994.42)^2 = 1453431.2$. total $SS = 7821490.92$
- question for the reader: divide by 12 or by 11?
- 11, because this is a sample and distances are from its own mean:

$$
s^2 = \frac{SS}{n - 1} = \frac{7821490.92}{11}
$$

- $s^2 = 711044.63$, $s = \sqrt{711044.63} = 843.23$
- whole population: distances from $\mu$, divide by $N$. $\sigma = 728.59$ for the 100 wages (dividing by 99 would give 732.26)
- **degrees of freedom** reminder (link): values still free to choose once a condition holds. here: mean fixed at $\frac{23933}{12}$, so the total is 23933. eleven values can be anything; eleven of these add to 20733, so the last must be $23933 - 20733 = 3200$. $12 - 1 = 11$
- dividing by $n - 1$: on average over many samples $s^2$ hits $\sigma^2$, for independent draws. called **unbiased** (link). about the variance, not the mean. $s$ itself is slightly low on average
- the same by computer:

```python
from statistics import mean, stdev

sample = [3000, 2486, 820, 1678,
          2070, 2638, 2490, 1865,
          1000, 2090, 596, 3200]
print(round(mean(sample), 2))   # 1994.42
print(round(stdev(sample), 2))  # 843.23
```

- `stdev` divides by $n - 1$, `pstdev` by $n$

## Ten samples, ten means. Figure `ten`
- the same company, ten samples in all, sizes 8 to 12. sizes need not be equal
- question for the reader, before the table: how close to 2162.24 will the ten means be?

| sample (size) | mean | SD |
| --- | --- | --- |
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

- population for comparison: mean 2162.24, SD 728.59
- `ten`: the ten means on one axis, line at 2162.24. seven below, three above. sample 8 misses by about 5, sample 10 by 873.09
- lowest 1338.00, highest 3035.33. no two equal, none exactly 2162.24
- SDs differ as well, 117.40 to 988.57. so do the shares above 2500: from 0 in sample 4 to 1 in sample 10
- sample 10: 3019, 3240, 3200, 3050, 3000, 3015, 2900, 2896, 2998. all nine near the top of the pay scale. smallest SD of the ten and the largest miss. a small SD inside a sample does not show that its mean is right
- in real work: one sample, no line at 2162.24 to compare with
- these ten: an example list, not proof of a fair random draw. two of them are wider off than chance usually gives: random samples of 9 reached a mean of 3035.33 in none of 400,000 computer runs, and 1338.00 or lower in about 7 of 10,000. the point they show, a different mean each time, holds for random samples too

## The sample mean is a random variable. Figure `sizes`
- which members get picked is chance, so the value of the sample mean is chance: a random variable (link). same for $s^2$ and $\hat p$
- letters: $\bar X$ the sample mean before the sample is drawn, a random variable. $\bar x$ its value for one sample, a plain number. $\mu$ is not random: fixed, only unknown
- **sampling variation**: a statistic changes from one random sample to the next. nobody made a mistake; it happens in perfectly fair samples
- **sampling error**: for one sample, estimate minus parameter. sample 1: $1994.42 - 2162.24 = -167.82$. usually cannot be computed, since the parameter is unknown
- number of different samples of 10 from 100 people: about 17 trillion ($1.73 \times 10^{13}$, combinations, link)
- question for the reader, before `sizes`: samples of 40 in place of 10. what happens to the spread of the means?
- `sizes`: random samples drawn by computer from the 100 wages, each wage put back before the next draw. 30 samples of 10, 30 samples of 40. dots grouped into narrow columns
- samples of 10: means from about 1494 to 2638. samples of 40: about 1930 to 2355
- over 100,000 random samples of each size:

| size | middle 95% of means | within 100 of $\mu$ |
| --- | --- | --- |
| 10 | about 1690 to 2590 | 33% |
| 40 | about 1930 to 2380 | 61% |

- larger random samples: less sampling variation. high and low values cancel more completely. one large sample can still miss by more than one small sample
- which values the mean can take and how often, and how fast the spread falls: next post in this subject, first of week 8 (link)

### How large should a sample be?
- no single right size. 2 or 3 values: too unsteady to rely on
- a very large sample: mean and SD come close to the population's, yes, if picked fairly. cost then near a census, so little gained
- the size is worked out from how large an error is acceptable, and how sure one wants to be. later post, no link

## What can go wrong. Figure `targets`
- a model of any measured result:

$$
\text{observed} = \text{truth} + \text{bias} + \text{random error}
$$

- truth: the parameter. **bias**: a push in the same direction every time. **random error**: different each time, as often up as down on average
- `targets`: each dot = the estimate from one sample. cross = truth. four cases: with and without bias, small and large random error
- question for the reader, before the figure: which of the two can a larger sample repair?
- larger sample, picked the same way: smaller random error. bias stays
- bias comes from: a list that leaves people out, asking only those easy to reach, people who refuse to answer, a badly worded question, a scale set wrong
- wages: asking only people in the head office. 1000 answers in place of 10 give a steadier wrong answer
- first ten names on a list: not a random sample, unless the list order has nothing to do with wages
- danger: bias, small random error. estimates agree with each other, look trustworthy, all wrong
- repair for bias: a better way of picking or measuring
- three uses of the word bias: here a push in the result. a biased estimator: a rule wrong on average, such as dividing by $n$ for the variance. in a neural network: the number added to a weighted sum, unrelated

## Picking the sample. Figure `pick`
- two families, and what separates them: is each unit's chance of being picked known?

### Probability sampling
- every unit has a known chance above 0 of being picked. chance decides, not a person. about the chance of being picked, not about the shape of the values
- **sampling frame**: the list of all units to pick from. someone missing from the list can never be picked
- reminders (link, all taught there):
  - **simple random**: every unit the same chance, and every set of $n$ units equally likely. at each draw $\frac1N$ with replacement. works for any population. when the population has very different groups, a small group may be missed by chance
  - **systematic**: units in a list, random start, then a fixed step
  - **stratified**: split into groups alike inside (strata), random sample inside each
  - **cluster**: pick whole groups at random, keep everyone in them
- **multistage**: pick at random in steps, smaller units each time. example, bank with 50 branches of 200 customers each: 5 branches at random, then 20 customers at random in each. sample of 100. chance for each customer: $\frac{5}{50} \times \frac{20}{200} = \frac{1}{100}$. difference from cluster: a sample inside each chosen group, not everyone. useful when no full list exists: only the lists of chosen branches are needed

### Systematic, with numbers
- $N = 900$, $n = 100$. step (sampling interval) $k = \frac{N}{n} = \frac{900}{100} = 9$
- random start from 1 to 9, say 5. then add 9 each time: 5, 14, 23, 32, ..., 896
- last one: $5 + 99 \times 9 = 896$. 99 steps, because the first unit needs none. inside 900
- only the start is random. each unit's chance is $\frac19$. only 9 different samples possible
- fails when the list repeats with the same step
- `pick`, upper part: rows of 9, picks in one column

### Stratified in proportion, with numbers
- strata 2000, 6000, 1000. total 9000. sample of 1500
- share $\frac{1500}{9000} = \frac16$, same for each stratum
- $\frac{2000}{6} = 333.3$, $\frac{6000}{6} = 1000$, $\frac{1000}{6} = 166.7$. rounded 333, 1000, 167. check: adds to 1500
- `pick`, lower part: bars, a sixth filled
- use when groups differ from each other and are alike inside: then less sampling variation than a simple random sample of the same size
- needs the stratum of every unit known beforehand
- joining the strata into one estimate: average weighted by stratum size. made-up stratum means 10, 20, 40:

$$
\frac{2000(10) + 6000(20) + 1000(40)}{9000} = 20
$$

- plain average of 10, 20, 40 is 23.33: wrong, counts the small stratum as much as the large one

### Non-probability sampling
- some units' chances unknown, possibly 0. a person's choice or ease of reach decides

| method | who gets in |
| --- | --- |
| judgement (purposive) | those an expert picks as typical |
| convenience | those easiest to reach |
| quota | fixed numbers per group, not picked at random |
| snowball | people brought in by earlier participants |

- quota looks like stratified. difference: inside each group, stratified picks at random, quota takes whoever comes
- snowball: for hidden groups with no list, such as users of an illegal drug
- why the likely size of the error cannot be worked out: the formulas for sampling error use each unit's known chance. without it, no way from the sample alone to tell how far off, or in which direction
- still useful: a first look, trying out a questionnaire, when no frame exists. weak ground for statements about the whole population

## Figures, in order
- `who`: population of 100 wages, sample 1, their two means
- `ten`: ten sample means against the population mean
- `sizes`: 30 means from samples of 10, 30 from samples of 40
- `targets`: bias and random error, four cases
- `pick`: systematic and stratified picks with the numbers

## Symbols
- $N$: "capital n", size of the population
- $n$: "n", size of the sample
- $\mu$: "mu", population mean
- $\sigma$, $\sigma^2$: "sigma", "sigma squared", population SD and variance
- $P$: "capital p", population proportion
- $\rho$: "rho", population correlation
- $\bar X$: "X bar", the sample mean as a random variable
- $\bar x$: "x bar", its value for one sample
- $s$, $s^2$: "s", "s squared", sample SD and variance
- $\hat p$: "p hat", sample proportion
- $r$: "r", sample correlation
- $k$: "k", step in systematic sampling

## To remember
- parameter: population, fixed, usually unknown. statistic: sample, known, changes
- estimator: the rule. estimate: its value for one sample
- the sample mean is a random variable. its change from sample to sample: sampling variation. smaller for larger random samples
- larger sample: less random error, same bias
- probability sampling: each unit's chance known, so the likely size of the sampling error can be worked out. otherwise it cannot
- sample variance: divide by $n - 1$, the degrees of freedom

## Test yourself
1. parameter or statistic: (a) mean age of all 5000 students of a college (b) mean age of 60 of them (c) share of defects in 200 tested parts (d) $\lambda$ of a Poisson distribution -> (a) parameter (b) statistic (c) statistic (d) parameter
2. a random sample of four wages: 1000, 1500, 2500, 3000. estimates of $\mu$ and $\sigma$? which rule did each use? -> $\bar x = 2000$. deviations -1000, -500, 500, 1000, $SS = 2500000$, $s^2 = \frac{2500000}{3} \approx 833333$, $s \approx 912.87$. estimators: the sample mean, the sample SD with $n - 1$
3. $N = 1200$, $n = 80$, systematic, start 7. step, first four, last? -> $k = 15$. 7, 22, 37, 52. last $7 + 79 \times 15 = 1192$
4. strata 500, 1500, 3000. sample 200, in proportion -> share $\frac{200}{5000} = 0.04$. 20, 60, 120
5. a news site asks its readers to vote, 200,000 answer. a rival asks 1000 people picked at random from the voters' list, nearly all answer. which to trust for all voters? which part of the error does the first one's size shrink? -> the second. first: convenience sample, only random error shrinks, bias stays
6. name the method: (a) interviewer stops the first 50 men and 50 women in a mall (b) 50 men and 50 women drawn at random from the lists of men and of women (c) 10 schools at random, then 30 pupils at random in each -> (a) quota (b) stratified (c) multistage
7. from an earlier post: a sample of six values, mean 10, five of them add to 48. the sixth? degrees of freedom of the deviations? -> $60 - 48 = 12$. 5
8. draw from memory: the target for bias with small random error, and for no bias with large random error. what does a larger sample change in each? -> tight group away from the cross, wide group around the cross. both groups get tighter, the first stays off the cross
