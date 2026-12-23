# Facts for "Why a sample divides by n - 1, and two coefficients"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- why the variance of a sample is divided by one less than its count, seen in two ways. then the coefficient of variation and the coefficient of skewness, two numbers built from the standard deviation

## Links (full addresses, use each once or more)
- the post before: deviations, sum of squares, variance, standard deviation, groups 1 and 2 worked in full: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/
- equal mean, median and mode do not prove symmetry; the two groups of nine values: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/06-why-the-centre-is-not-enough/
- mean, deviations from the mean add to 0: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/
- types of data: ratio scale, true zero, interval scale: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/
- mode, 13 days of server failures: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/
- right skew, left skew, tail, sample skewness from cubed deviations, empirical relation, exam marks, the seven values with three zeros: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/
- z-score standardization, divides by $N$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- population and sample; biased sample: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/

## Reminders from the post before (one line each, with its link)
- deviation: value minus mean. **sum of squares**, $SS$: squared deviations added up. variance: $SS$ divided by a count. standard deviation: square root of the variance, in the units of the data
- group 1: 2, 8, 5, 3, 7, 8, 5, 2, 5. mean 5, $SS = 44$, $s^2 = 44/8 = 5.5$, $s \approx 2.345$
- group 2: 1, 15, 5, 5, 6, 3, 5, 2, 3. mean 5, $SS = 134$, $s^2 = 134/8 = 16.75$, $s \approx 4.093$

## What problem this solves
- nine values, yet the sum of squares was divided by 8. why not 9?
- programs do not agree on the divisor by default: the same nine values give 2.345 in one function, 2.211 in another
- then two uses of the standard deviation: spread compared with the size of the mean, and a number for skew

## Population or sample. Figure `div`
- whole population: divide $SS$ by $N$. sample used to judge a population: divide by $n - 1$:

$$
\begin{aligned}
\sigma^2 &= \frac{\sum (X - \mu)^2}{N} \\
s^2 &= \frac{\sum (X - \bar{x})^2}{n - 1}
\end{aligned}
$$

- $\mu$ population mean, $\bar{x}$ sample mean
- a sample here: a set of values, not one row
- the question decides. every order a shop took last month: population, if the question is about last month. 50 of those orders picked at random: sample
- `div`: group 1's $SS = 44$ both ways. $44/9 \approx 4.89$, root 2.211. $44/8 = 5.5$, root 2.345. only the divisor differs
- covariance, how two columns vary together: also $n - 1$ for a sample

## Why n - 1: the sample falls short. Figure `draws`
- goal of inferential statistics: judge a population from a sample
- sample's variance computed the population's way, divided by $n$: too small on average
- population small enough to list: 2, 4, 9. mean 5, variance $26/3 \approx 8.67$
- `draws`: all nine ways to draw two values, the first put back before the second. so 2, 2 is possible. independent draws from a large population behave this way
  - $SS$ of the nine pairs: 0, 2, 24.5, 2, 0, 12.5, 24.5, 12.5, 0. total 78
  - divided by $n - 1 = 1$, average $78/9 \approx 8.67$, exactly the population variance. divided by $n = 2$, average 4.33, half of it
- reason for the shortfall: deviations measured from the sample's own mean $\bar{x}$. sum of squared distances from $\bar{x}$ is smaller than from any other point, so smaller than from $\mu$ unless the two happen to be equal
- repair: $n - 1$ in place of $n$ multiplies the result by $n/(n - 1)$, here 2. exact on average when the values are drawn independently from the same population
- **unbiased**: a way of estimating whose results, averaged over all possible samples, equal the population value. $SS/(n-1)$ is unbiased for $\sigma^2$ under independent draws. $SS/n$ is **biased**
- this bias belongs to the way of estimating. a biased sample is another thing: rows that do not represent the population (link)
- average only. one sample can spread more: pair 2, 9 has $s^2 = 24.5/1 = 24.5$, far above 8.67
- a sample's range is never wider than its population's, usually narrower: only 2 of the 9 pairs hold both 2 and 9
- deeper: only $s^2$ is unbiased. its root $s$ comes out too small on average, usually more so for small samples. nine pairs: $s$ averages 2.20, $\sigma \approx 2.94$

## Why n - 1: degrees of freedom. Figure `free`
- second way to see the same $n - 1$: count how many values are still free
- **degrees of freedom**, df: how many values can be chosen freely once a condition must hold
- question for the reader, before the figure: three numbers must add to 100. how many can you choose freely?
- `free`: three rows of boxes, the last box of each row dashed: fixed by the total
  - $a + b = 80$. choose $a = 55$, then $b = 80 - 55 = 25$. one free: $2 - 1 = 1$
  - $a + b + c = 100$. choose 45 and 35, then $c = 100 - 80 = 20$. two free: $3 - 1 = 2$
  - nine deviations of group 1, must add to 0. eight known, $-3, 3, 0, -2, 2, 3, 0, -3$, add to 0, so the ninth is 0. eight free: $9 - 1 = 8$
- which value is the fixed one: does not matter. any one follows from the others
- a known mean is a condition of this kind: ten values, mean 25, total must be $10 \times 25 = 250$. nine free, the tenth is 250 minus their sum. df $10 - 1 = 9$
- each independent condition of this kind (a fixed sum) takes away one degree of freedom
- sample variance: deviations from the sample's own mean always add to 0. one condition. so $n$ deviations hold only $n - 1$ free pieces of information about spread, and $SS$ is divided by $n - 1$
- $n - 1$ is called the degrees of freedom of the sample variance
- if the population mean $\mu$ is known and deviations of the sample are taken from it: they need not add to 0, no condition, all $n$ free, divide by $n$. pairs above, squared distances from $\mu = 5$ divided by 2: average again 8.67
- the count says what the divisor is. the nine pairs show that this divisor is right on average
- a sample of one value: $n - 1 = 0$, no free deviation, $0/0$, sample variance not defined. one value says nothing about spread

## Three quick checks (answers in a closed aside, before the last sections)
1. sample of four scores, $SS = 24$. variance 6, 7, 8 or 12? -> 8. $n - 1 = 3$, $24/3 = 8$. dividing by 4 gives 6, right only if the four are the whole population
2. true or false: a sample systematically has less variability than a population -> true, on average: computed as for a population, its variance falls short on average, which $n - 1$ corrects. one particular sample can spread more
3. true or false: the standard deviation is the distance from the mean to the farthest point -> false. uses every value's deviation. group 2: farthest value 10 from the mean, $s = 4.093$

## The two divisors in code, and in z-scores
- 200 values or 200 million: a program does the arithmetic, same formulas. what to watch: the divisor, defaults differ

```python
import statistics as st
import numpy as np

g1 = [2, 8, 5, 3, 7,
      8, 5, 2, 5]
st.stdev(g1)       # 2.345...
st.pstdev(g1)      # 2.211...
np.std(g1)         # 2.211...
np.std(g1, ddof=1) # 2.345...
```

- first and last divide by $n - 1$, middle two by $N$
- NumPy: divides by $N$ unless told otherwise. `ddof`, "delta degrees of freedom": divisor is $n$ minus `ddof`
- pandas `Series.std()`: $n - 1$ by default
- variance functions, same rule: `statistics.variance` $n - 1$, `statistics.pvariance` $N$, `np.var` $N$, `Series.var()` $n - 1$
- **z-score**: how many standard deviations a value lies from the mean (link: feature scaling). in that post the standard deviation divides by $N$
- group 1, the 8: with $s$, $3/2.345 \approx 1.28$. with $N$, $3/2.211 \approx 1.36$
- group 2, the 15: with $s$, $10/4.093 \approx 2.44$. with $N$, $\sqrt{134/9} \approx 3.859$, $10/3.859 \approx 2.59$
- dividing by $N$: smaller standard deviation, so z-scores slightly further from 0. the gap shrinks as the count grows: the two standard deviations differ by the factor $\sqrt{n/(n-1)}$, about 1.061 for 9 values, about 1.0025 for 200

## Coefficient of variation
- problem: is a standard deviation of 5 large? depends on the mean. around a mean of 10, large. around 1,000, small. and standard deviations in different units cannot be compared
- **coefficient of variation**, CV: standard deviation divided by the mean, usually as a percentage. $s$ and $\bar{x}$ for a sample, $\sigma$ and $\mu$ for a population:

$$
\text{CV} = \frac{s}{\bar{x}} \times 100\%
$$

- no unit: the units of $s$ and $\bar{x}$ cancel
- the two groups, taken as ratio data:

$$
\begin{aligned}
\text{group 1:}\quad 2.345 / 5 &\approx 46.9\% \\
\text{group 2:}\quad 4.093 / 5 &\approx 81.9\%
\end{aligned}
$$

- means equal here, so CV gives the same order as $s$. it earns its place when means or units differ
- different means, response times of two services: A mean 50 ms, $s = 10$ ms, CV 20 percent. B mean 500 ms, $s = 50$ ms, CV 10 percent. B spreads more in ms, A more for its size. question for the reader, before the answer: which one varies more?
- different units: heights 165, 170, 162, 158, 155 cm. mean 162, $SS = 9 + 64 + 0 + 16 + 49 = 138$, $s = \sqrt{138/4} \approx 5.87$ cm. CV about 3.6 percent. same heights in metres: $s \approx 0.0587$, mean 1.62, CV still about 3.6 percent
- conditions:
  - ratio scale, zero means none (link: types of data). Celsius fails: 10, 20, 30 °C, mean 20, $s = 10$, CV 50 percent. same temperatures 50, 68, 86 °F, mean 68, $s = 18$, CV about 26.5 percent. same days, two answers. reason: conversion adds 32, moves the mean, leaves deviations only rescaled
  - mean not 0: division by 0. mean close to 0: CV huge and unstable
  - meant for data with a positive mean

## Coefficient of skewness
- skew: one long tail, named after the side of the tail (link). mean usually pulled towards the tail, away from the mode. the gap between them, measured in standard deviations, gives a number for skew:

$$
S_k = \frac{\text{mean} - \text{mode}}{\text{SD}}
$$

- $S_k$, "S k", **coefficient of skewness**. SD: standard deviation, $s$ for a sample. also called Pearson's coefficient of skewness
- signs, for data with one peak:

| $S_k$ | Reading |
| --- | --- |
| positive | tail to the right |
| zero | mean and mode agree |
| negative | tail to the left |

- why divide: no unit, so columns can be compared, as with CV
- worked, 13 days of server failures (link: mode): 0, 1, 2, 2, 3, 3, 3, 3, 3, 4, 6, 7, 26
  - question for the reader, before the answer: sign?
  - mean $63/13 \approx 4.846$, mode 3
  - $SS \approx 525.69$, divided by 12 about 43.81, $s \approx 6.619$

$$
\begin{aligned}
S_k &= \frac{4.846 - 3}{6.619} \\
&= \frac{1.846}{6.619} \approx 0.279
\end{aligned}
$$

  - positive: right-skewed, as the 26 far out on the right suggests
- negative case, easy exam paper of 30 students (link: skewed): mean 68, mode 80, $s \approx 22.19$: $-12/22.19 \approx -0.54$. tail of low marks on the left
- second form, for when the mode is unclear. empirical relation, mode about 3 median minus 2 mean (link), put in place of the mode. mean minus mode becomes 3 (mean minus median):

$$
S_k = \frac{3\,(\text{mean} - \text{median})}{\text{SD}}
$$

  - the relation is a rule of thumb for data with one peak, at most moderately skewed. so the two forms agree only as far as it holds. say which form was used
  - server failures: median 3, $3 \times 1.846 / 6.619 \approx 0.837$, against 0.279. three times as large, since median and mode are both 3. same sign
  - easy paper: median 75, $3 \times (-7)/22.19 \approx -0.95$, against $-0.54$. same sign
- limits:
  - first form needs a single mode
  - zero does not prove symmetry. group 2: mean, median, mode 5, both forms 0, yet the 15 has no partner on the left (link: why the centre is not enough). it sees only the measures of the centre. sample skewness, from cubed deviations (link: skewed), looks at every value, and is positive for group 2
  - separate clusters: 0, 0, 0, 85, 87, 88, 89 (link: skewed). mean 49.86, mode 0, median 85, $s \approx 46.65$. first form about $+1.07$, second about $-2.26$. opposite signs. draw such data instead

## Symbols
- $X$: a value. $\sum$, "sum of": add over all values
- $\mu$, "mu": population mean. $\bar{x}$, "x bar": sample mean
- $N$, $n$: number of values in the population, in the sample
- $SS$: sum of squares, squared deviations added up
- $\sigma^2$, $\sigma$, "sigma squared", "sigma": population variance, standard deviation
- $s^2$, $s$: sample variance, standard deviation
- df: degrees of freedom
- CV: coefficient of variation
- $S_k$: coefficient of skewness

## To remember
- population: $N$. sample: $n - 1$, since deviations from its own mean are too small on average, and only $n - 1$ of them are free
- $SS/(n-1)$: right on average for independent draws. one sample can still be far off
- a program's default divisor: check it. NumPy $N$, `statistics.stdev` and pandas $n - 1$
- CV: standard deviation over mean, no unit. ratio scale, mean not 0
- $S_k$: mean minus mode, over the standard deviation. positive, tail right. negative, tail left. zero does not prove symmetry
- CV of group 1: 46.9 percent. of group 2: 81.9 percent

## Test yourself
1. $N$ or $n - 1$? (a) response times of every request a service handled yesterday, to report yesterday's spread. (b) 50 requests picked at random from a month, to judge the month -> (a) $N$, all of that day's requests, the population. (b) $n - 1$, a sample used to judge the month
2. population of two values, 1 and 3. list all four ways to draw two values, the first put back. average of $SS/(n-1)$? of $SS/n$? compare with the population variance -> mean 2, $\sigma^2 = (1 + 1)/2 = 1$. pairs 1,1 and 1,3 and 3,1 and 3,3: $SS$ 0, 2, 2, 0, total 4. divided by 1, average $4/4 = 1$, equal to $\sigma^2$. divided by 2, average 0.5, half of it
3. six numbers have mean 7. five are 4, 6, 7, 9, 10. the sixth? degrees of freedom? -> total $6 \times 7 = 42$, five add to 36, sixth 6. df 5
4. `np.std` gives 2.0 for a column of five values, a sample from a larger population. sample standard deviation? -> `np.std` divides by $N = 5$, so $SS = 5 \times 2^2 = 20$. $s = \sqrt{20/4} = \sqrt{5} \approx 2.24$. same as `ddof=1`
5. ratio data. (a) sample 4, 6, 9, 10, 11, mean 8, $s \approx 2.92$: CV? (b) group 1, CV 46.9 percent: CV after doubling every value? after adding 10 to every value instead? -> (a) $2.915/8 \approx 36.4$ percent. (b) doubled: $s$ and mean both double, CV unchanged at 46.9 percent. 10 added: $s$ unchanged, mean 15, CV falls to $2.345/15 \approx 15.6$ percent
6. a column: mean 40, mode 46, standard deviation 12, one peak. $S_k$, and side of the tail? -> $-6/12 = -0.5$, tail to the left

## Figures, where they help
- `div`: population or sample. `draws`: why the sample falls short. `free`: degrees of freedom
