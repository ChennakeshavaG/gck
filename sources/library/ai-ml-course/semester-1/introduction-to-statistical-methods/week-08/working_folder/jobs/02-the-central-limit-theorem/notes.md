# Facts for "The central limit theorem"

Fragments on purpose: facts only, no wording to reuse. Numbers to 2 decimals unless marked otherwise.

## Links (full addresses, use each once or more)
- sampling distribution, standard error, the two rules $\mu_{\bar x} = \mu$ and $\sigma_{\bar x} = \frac{\sigma}{\sqrt n}$, why they hold, all 64 means of eight numbers: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/
- the normal distribution, the notation $N(\mu, \sigma^2)$, heights: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/
- uniform and exponential densities, uniform variance $\frac{(b-a)^2}{12}$, exponential mean and SD: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/
- binomial distribution, $np$, $np(1-p)$: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/
- skewed and symmetric shapes: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/
- variance rules for sums and multiples: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/

## What problem this solves
- from the post before (link): sample mean $\bar X$ is a random variable. centre $\mu$, spread $\frac{\sigma}{\sqrt n}$, for independent draws. true for any shape of population
- centre and spread do not give chances. how likely is a mean more than 2 minutes too high? needs the **shape** of the distribution too
- eight numbers with no clear shape gave 64 means with one peak, at $n = 2$ (link). does the shape get closer to the normal curve as $n$ grows? does it matter what the population looks like?

## A flat population. Figure `narrow`
- population: every value from 10 to 30 equally likely. uniform distribution (link). $\mu = 20$, $\sigma = \frac{20}{\sqrt{12}} \approx 5.77$
- question for the reader, before `narrow`: one value is as likely near 10 as near 20. is a mean of five values as likely near 10 as near 20?
- `narrow`: top row, grey = population (same as $n = 1$, the mean of one value is the value). rows below = distribution of the mean of $n$ values, same axis. line with end ticks = one standard error each side of 20. curves drawn to the same height, so only width and shape compare. true curves get taller as they get narrower, area always 1

| $n$ | standard error $\frac{5.77}{\sqrt n}$ |
| --- | --- |
| 1 | 5.77 |
| 2 | 4.08 |
| 5 | 2.58 |
| 10 | 1.83 |
| 20 | 1.29 |
| 30 | 1.05 |

- two changes together: narrower (known from the post before) and bell-shaped (new)
- $n = 2$: a triangle, sharp corner at the top, not normal. $n = 5$: already very close to a bell
- why the middle fills up: a mean near the end needs **all** the draws near that end. chance of a mean above 28: $n = 1$: 1 in 10. $n = 2$: 1 in 50. $n = 5$: about 1 in 3840. a mean near 20 can come about in many ways, high draws making up for low ones

## Other shapes. Figure `shapes`
- `shapes`: rows = population: long tail on the right (exponential, link), flat (uniform), U-shaped, normal. columns = $n$ = 1, 2, 5, 30. grey = population, coloured = distribution of the mean, dashed = normal curve with the same mean and SD. each small picture stretched to its own width, so the narrowing is not shown here, only the shape
- question for the reader, before `shapes`: U-shaped population, most values near the two ends, few in the middle. where do means of two values pile up?
- U-shaped, $n = 2$: three bumps. low with low, high with high, and low with high in the middle, the tallest. $n = 5$: bumps still visible. $n = 30$: on the dashed curve
- long tail: $n = 2$ leans to the left with a tail to the right, $n = 5$ still leaning, $n = 30$ close to the dashed curve, a slight lean left
- flat: $n = 2$ triangle, $n = 5$ close
- normal: on the dashed curve at every $n$
- populations that look nothing alike, one shape of the mean at $n = 30$

## The theorem
- **central limit theorem** (CLT). conditions: $n$ values drawn at random, independently, from one population with mean $\mu$ and finite SD $\sigma$
- result: for large $n$, the distribution of $\bar X$ is close to normal, mean $\mu$, variance $\frac{\sigma^2}{n}$, **whatever the shape of the population**. gets closer as $n$ grows

$$
\bar X \approx N\left(\mu, \frac{\sigma^2}{n}\right)
$$

- $\approx$ here: "is approximately distributed as". second number = variance. SD is the standard error $\frac{\sigma}{\sqrt n}$
- two parts, different status: mean $\mu$ and SD $\frac{\sigma}{\sqrt n}$ exact for every $n$. only the normal **shape** is approximate and needs large $n$
- statement without proof here
- independence: drawing with replacement, or from a population much larger than the sample (common rule of thumb: sample under 5% of it)
- finite SD: true for any population with a smallest and a largest value, and for the uniform, exponential, binomial, Poisson and normal
- deeper: a population without a finite SD exists. the Cauchy distribution: no mean, no SD. the mean of $n$ Cauchy values has the same spread as one value, for every $n$. never becomes normal
- deeper: the sum $X_1 + \dots + X_n = n\bar X$ is then also close to normal, mean $n\mu$, variance $n\sigma^2$. reason why quantities made of many small independent effects, such as height, look normal

## How large is large
- rule of thumb: $n \ge 30$. from experience with many populations, not from a proof. no sudden change between 29 and 30
- symmetric population without far-out values: often fewer do. flat: $n = 5$ already close
- very lopsided population: 30 not enough. example: a machine, 2% of parts faulty, each part recorded as 1 (faulty) or 0 (good). $\mu = 0.02$. sample of 30: chance of no faulty part at all $0.98^{30} \approx 0.55$. over half of all samples have mean exactly 0. not a bell
- no need to draw the sampling distribution in each problem and see whether it is bell-shaped. people did that by experiment, and the rule comes from there. in practice: look at $n$, or at the shape of the population. one sample gives only one mean, so the picture of all means cannot be drawn anyway

## A normal population
- population itself normal, independent draws: $\bar X$ **exactly** normal, for every $n$, even 2

$$
\bar X \sim N\left(\mu, \frac{\sigma^2}{n}\right)
$$

- $\sim$, not $\approx$. reason: a sum of independent normal variables is normal, and dividing by $n$ keeps it normal
- the two cases side by side:
  - waiting times at a help desk, long tail to the right, $\mu = 10$ minutes, $\sigma = 10$ minutes. $n = 40$: $\ge 30$, so $\bar X$ close to $N(10, 2.5)$, since $\frac{100}{40} = 2.5$. standard error $\sqrt{2.5} \approx 1.58$. $n = 8$: mean still 10, standard error $\frac{10}{\sqrt8} \approx 3.54$, shape not normal
  - heights of adults, taken as normal, $\mu = 170$ cm, $\sigma = 7$ cm. $n = 4$: $\bar X$ is $N(170, 12.25)$, since $\frac{49}{4} = 12.25$. standard error 3.5. small $n$ is fine
- made-up numbers in both

## What the theorem does not say. Figure `waits`
- it is about $n$, the size of **each** sample. not the number of samples. in the example with 64 means (link): $n = 2$, not 64. taking 1000 samples of size 2 only shows the shape for $n = 2$ more clearly, it does not make it normal
- the **data** do not become normal. their **mean** does
- question for the reader, before `waits`: 1000 waiting times collected instead of 30. does their histogram look like a bell?
- `waits`: made by a computer. top, 1000 single waits from an exponential distribution with mean 10 minutes: long tail, highest near 0. two of the 1000 lie beyond 60 and are not drawn. bottom, 1000 means, each of 30 waits: narrow bell near 10. same axis, same vertical scale, bars 1 minute wide. ring = mean
- more single waits: a smoother picture of the same long tail
- the code behind `waits`:

```python
import random
from statistics import mean, stdev

random.seed(1)

def wait():
    return random.expovariate(1 / 10)   # mean 10, SD 10

singles = [wait() for _ in range(1000)]
means = [mean(wait() for _ in range(30))
         for _ in range(1000)]

print(round(mean(singles), 2), round(stdev(singles), 2))  # 10.41 10.02
print(round(mean(means), 2), round(stdev(means), 2))      # 10.02 1.85
```

- theory: SD of the means $\frac{10}{\sqrt{30}} \approx 1.83$. measured 1.85. another seed gives slightly different numbers
- `expovariate(1 / 10)`: takes the rate, one over the mean
- it does not say that one sample mean is right. a single mean can still miss $\mu$. it says how the misses are spread

## Which distribution does the mean follow?
### Worked question, binomial population
- given: population follows a binomial distribution (link). sample of 45 values, mean 10, SD 2. does the sample mean also follow a binomial distribution? same with 25 values. and a normal population with a sample of 9?
- 45 values, answer: no, not binomial. a binomial variable counts successes, so only whole numbers. a mean of 45 whole numbers can be $\frac{451}{45} \approx 10.02$, between whole numbers
- what it does follow: $45 \ge 30$, so close to normal. centre near 10, standard error about $\frac{2}{\sqrt{45}} \approx 0.30$. "near" and "about": 10 and 2 come from the sample and stand in for the unknown $\mu$ and $\sigma$
- 25 values, answer: again not binomial, same reason. $25 < 30$, so the rule of thumb does not give normal. claim close to normal only if the population is fairly symmetric. then standard error about $\frac{2}{\sqrt{25}} = 0.4$
- deeper: here the numbers suggest it is fairly symmetric. binomial with $m$ trials: variance over mean $= 1 - p$. $\frac{4}{10} = 0.4$, so $p \approx 0.6$, near 0.5, and $m \approx \frac{10}{0.6} \approx 17$. an estimate from one sample, not a proof
- normal population, 9 values, answer: exactly normal, for any $n$. mean $\mu$, SD $\frac{\sigma}{\sqrt9} = \frac{\sigma}{3}$

### A second way to answer, from the numbers
- sometimes given as the solution: take the sample size as the number of trials and test whether mean 10 and SD 2 fit one binomial distribution
- 45: $p = \frac{10}{45} = \frac29$. SD would be $\sqrt{45 \times \frac29 \times \frac79} \approx 2.79$, not 2. does not fit
- 25: $p = \frac{10}{25} = \frac25$. SD would be $\sqrt{25 \times \frac25 \times \frac35} \approx 2.45$, not 2. does not fit
- same conclusion, not binomial. weaker reason: number of values in the sample and number of trials in a binomial are two different things, both often written $n$. first reason works for any numbers
- deeper: independent draws, all from a binomial with $m$ trials and the same $p$: the **sum** of the $n$ values is binomial, $nm$ trials. the mean is that sum divided by $n$, so no longer a count

## Choosing. Figure `choose`
- `choose`: three questions in order. population normal? yes: exactly normal. no: $n$ at least 30? yes: close to normal. no: population roughly symmetric? yes: roughly normal. no: shape not known. "no" includes "do not know"
- "shape not known": take a larger sample, or do not use normal chances

| population | $n$ | shape of $\bar X$ | normal chances ($z$) |
| --- | --- | --- | --- |
| normal | any | exactly normal | yes |
| not normal, or unknown | 30 or more | close to normal, unless very lopsided | yes |
| roughly symmetric, no far-out values | below 30 | roughly normal | with care |
| clearly skewed, or unknown | below 30 | not known | no |

- table and figure: for $\sigma$ known, independent draws
- $\sigma$ unknown: the sample SD $s$ takes its place. $n \ge 30$: still close. small $n$ with a normal population: another curve, the t distribution, in a later post (name only, no link)
- centre $\mu$ and standard error $\frac{\sigma}{\sqrt n}$ hold in every row
- working out chances for a sample mean: the next post (name only, no link): probabilities for a sample mean

## Where it is used
- machine learning: accuracy on a test set is a mean of 0s and 1s, one for each row. rows independent, test set large, accuracy not very near 0 or 1: accuracy from test set to test set close to normal. lets a plus or minus be put on it

## Figures, in order
- `narrow`: means from a flat population, $n$ = 1 to 30, one axis, with standard errors
- `shapes`: four populations against $n$ = 1, 2, 5, 30, with the normal curve dashed
- `waits`: 1000 single waits beside 1000 means of 30 waits
- `choose`: three yes or no questions to the shape of $\bar X$

## Symbols
- $n$: "n", size of each sample
- $\mu$: "mu", population mean
- $\sigma$: "sigma", population SD
- $\bar X$: "X bar", the sample mean as a random variable
- $\bar x$: "x bar", its value for one sample
- $\frac{\sigma}{\sqrt n}$: "sigma over root n", the standard error of the mean, also $\sigma_{\bar x}$
- $N(\mu, \frac{\sigma^2}{n})$: "normal with mean mu and variance sigma squared over n"
- $\sim$: "is distributed as"
- $\approx$, before a distribution: "is approximately distributed as"

## To remember
- independent draws, finite SD, large $n$: $\bar X$ close to $N(\mu, \frac{\sigma^2}{n})$, whatever the population's shape
- rule of thumb $n \ge 30$. very lopsided: more. symmetric: often fewer
- normal population: exactly normal, any $n$
- $n$ = size of each sample, not the number of samples
- the means become normal, the data do not
- centre and standard error need no large $n$. only the shape does

## Test yourself
1. incomes in a city, long tail to the right, mean 40, SD 24 (thousands). samples of 64, drawn independently. shape, mean and SD of the sample mean -> close to normal ($64 \ge 30$), mean 40, SD $\frac{24}{8} = 3$. so about $N(40, 9)$
2. same city, samples of 9. what is still known, what is not -> mean 40, SD $\frac{24}{3} = 8$. shape not known, $9 < 30$ and population skewed
3. find the error: "we asked 5000 people for their income, so by the central limit theorem the incomes are normally distributed" -> incomes keep their long tail. the theorem is about the mean of the 5000
4. find the error: "samples of size 3, but 500 of them, so $n$ is large" -> $n = 3$, size of each sample. 500 samples only show the $n = 3$ shape more clearly
5. bolt lengths normal, mean 50 mm, SD 0.6 mm. mean of 4 bolts: which distribution -> exactly normal, any $n$. mean 50, SD $\frac{0.6}{2} = 0.3$, so $N(50, 0.09)$
6. population of counts, binomial. 36 values, mean taken. binomial, normal or neither -> not binomial, the mean falls between whole numbers. close to normal, $36 \ge 30$, unless the counts are very lopsided
7. from the post before: flat population, $n = 5$, standard error 2.58. which $n$ halves it -> $4 \times 5 = 20$. 1.29
8. draw from memory: a population with a long right tail, and below it, on the same axis, the distribution of the mean of 30 values -> narrow bell centred at the population mean, not at the population's peak
