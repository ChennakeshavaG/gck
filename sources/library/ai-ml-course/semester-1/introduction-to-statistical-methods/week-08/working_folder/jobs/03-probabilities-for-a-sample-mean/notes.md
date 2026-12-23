# Facts for "Probabilities for a sample mean, and the finite population correction"

Fragments on purpose: facts only, no wording to reuse. Table values to 4 decimals, $z$ rounded to 2 decimals before the table. A computer without rounding can differ in the third decimal.

## Links (full addresses, use each once or more)
- sampling distribution, standard error, $\mu_{\bar x} = \mu$, $\sigma_{\bar x} = \frac{\sigma}{\sqrt n}$, SD or standard error, samples of two from 2, 4, 6: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/
- $z$, the z table, left area $F(z)$, negative $z$, between two values, from an area back to $z$, $2F(c) - 1$: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/
- the normal distribution: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/
- independent draws, with and without replacement: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/
- name only, no link: the central limit theorem (the post before), working with any normal distribution (a post of the week before)

## What problem this solves
- vehicles registered in a country: mean age 96 months (8 years), SD 16 months. 36 picked at random. chance that the **mean** age of the 36 is between 90 and 100 months?
- known already: centre and spread of the sample mean (link). shape close to normal for large $n$ (post before, name only). z table gives areas (link). this post puts the three together

## The z score of a sample mean
- single value: $z = \frac{x - \mu}{\sigma}$ (link)
- general pattern: value, less its mean, divided by its SD. for $\bar X$: mean $\mu$, SD = the standard error

$$
Z = \frac{\bar X - \mu}{\sigma/\sqrt n}
$$

- for one sample: $z = \frac{\bar x - \mu}{\sigma/\sqrt n}$. number of **standard errors** from $\mu$
- $\mu$ and $\sigma$: of the population, known
- conditions for using the z table: random sample, independent draws (or sample under 5% of the population), and either $n \ge 30$ (rule of thumb, population not very lopsided) or a normal population (then any $n$)
- order of work:
  1. one value or a mean? one value: $\sigma$. mean of $n$ values: $\frac{\sigma}{\sqrt n}$
  2. may the normal curve be used? $n \ge 30$, or population normal
  3. population size $N$ given, and sample 5% of it or more? correction factor, later in the post
  4. standard error
  5. $z$ for each end
  6. sketch, then table

## Worked example: vehicle ages. Figures `axis` and `vehicles`
- given: $\mu = 96$, $\sigma = 16$, $n = 36$. 96 and 16 describe all registered vehicles, so population values
- wanted: $P(90 < \bar X < 100)$
- shape of the ages not known. $36 \ge 30$, so $\bar X$ close to normal
- population finite but huge, 36 far below 5% of it: no correction
- standard error $\frac{16}{\sqrt{36}} = \frac{16}{6} \approx 2.667$

$$
\begin{aligned}
z_1 &= \frac{90 - 96}{16/6} = -2.25 \\
z_2 &= \frac{100 - 96}{16/6} = 1.5
\end{aligned}
$$

- between two values: left area of the larger less left area of the smaller. negative $z$: $F(-2.25) = 1 - F(2.25) = 1 - 0.9878 = 0.0122$

$$
\begin{aligned}
P(90 < \bar X < 100) &= F(1.5) - F(-2.25) \\
&= 0.9332 - 0.0122 \\
&= 0.9210
\end{aligned}
$$

- about 92 samples in 100 have a mean in this range
- `axis`: one bell, mean age in months above, $z$ below. 90 over $-2.25$, 100 over 1.5. shaded 0.9210

### One vehicle instead
- question for the reader, before `vehicles`: chance that **one** vehicle is between 90 and 100 months old. larger or smaller than 0.92?
- only possible with a further assumption: ages themselves normal. the theorem says nothing about single values
- divide by 16, not by 2.667: $z = -0.375$ and $0.25$. about 0.25 (computer 0.245)
- `vehicles`: same axis, same vertical scale, 90 to 100 shaded in both. top: single vehicles, wide and low. bottom: means of 36, tall and narrow
- same range, 1 in 4 against 9 in 10. averages vary less than single values
- slip: $\sigma = 16$ used for the mean gives the answer to the single-vehicle question

### With Python

```python
from math import sqrt
from statistics import NormalDist

mean_age = NormalDist(96, 16 / sqrt(36))
print(round(mean_age.cdf(100) - mean_age.cdf(90), 4))  # 0.921

one = NormalDist(96, 16)
print(round(one.cdf(100) - one.cdf(90), 4))            # 0.2449
```

- `NormalDist` takes the mean and the SD, not the variance. for a mean: the standard error goes in
- `0.921`: Python drops the last zero of 0.9210

## Two more, for the reader to try first
### Tire store, a right tail
- customers spend \$85 on average, SD \$9. random sample of 40. chance that their average is \$87 or more?
- $40 \ge 30$. standard error $\frac{9}{\sqrt{40}} \approx 1.423$. $z = \frac{2}{1.423} \approx 1.41$
- right side: $P(\bar X \ge 87) = 1 - F(1.41) = 1 - 0.9207 = 0.0793$
- "or more" and "more than": same number, normal curve is continuous
- meaning: about 8 samples in 100. an average only \$2 above \$85 is already fairly unusual for 40 customers

### Shoppers, both ends below the mean
- a store has 448 shoppers in an hour on average, SD 21. 49 hours picked at random. chance that the mean of the 49 hours is between 441 and 446?
- $49 \ge 30$. standard error $\frac{21}{\sqrt{49}} = 3$. here one "value" is one hour's count, so $n = 49$ hours, not 448 shoppers
- $z_1 = \frac{-7}{3} \approx -2.33$. $z_2 = \frac{-2}{3} \approx -0.67$
- both negative: fold onto the right side

$$
\begin{aligned}
P(-2.33 < Z < -0.67) &= F(2.33) - F(0.67) \\
&= 0.9901 - 0.7486 \\
&= 0.2415
\end{aligned}
$$

- (computer without rounding $z$: 0.2427)

## From a chance back to a mean
- bank teller: time with a customer has mean 3.10 minutes, SD 0.40 minute. random sample of 16 customers
- $16 < 30$: normal curve only if the times themselves are roughly normal. taken as given here
- standard error $\frac{0.40}{\sqrt{16}} = 0.1$
- (a) chance that the sample mean is at least 3 minutes: $z = \frac{3 - 3.10}{0.1} = -1$. $P(Z \ge -1) = F(1) = 0.8413$
- (b) 85% of sample means lie below which time?
  - area known, $z$ wanted (link). left area 0.85. table: 0.8485 at 1.03, 0.8508 at 1.04. nearest 1.04
  - back to minutes. single value: $x = \mu + z\sigma$. mean:

$$
\bar x = \mu + z\,\frac{\sigma}{\sqrt n}
$$

  - $3.10 + 1.04 \times 0.1 = 3.204$ minutes
- (c) same with 64 customers: standard error $\frac{0.40}{\sqrt{64}} = 0.05$. $3.10 + 1.04 \times 0.05 = 3.152$ minutes. $64 \ge 30$, so no need for normal times
- four times the sample, half the distance from 3.10: 0.104 to 0.052. $z$ stays 1.04
- check: 0.85 is above 0.5, so the answer must be above 3.10

## When the sample is a good part of the population. Figure `factor`
- $\frac{\sigma}{\sqrt n}$ needs independent draws. people are usually drawn **without** replacement: nobody is asked twice. each draw changes what is left (link)
- huge population: change too small to notice. small population: matters
- question for the reader: 350 employees, all 350 asked. how far can the sample mean be from the population mean? answer: not at all, standard error 0. $\frac{\sigma}{\sqrt{350}}$ is not 0, so that formula cannot be right here
- $N$ = size of the population, $n$ = size of the sample
- **finite population correction factor**:

$$
\sqrt{\frac{N - n}{N - 1}}
$$

- standard error for a simple random sample without replacement (every group of $n$ equally likely):

$$
\sigma_{\bar x} = \frac{\sigma}{\sqrt n}\sqrt{\frac{N - n}{N - 1}}
$$

- exact, not a rule of thumb, for $\sigma$ worked out with divisor $N$. centre stays $\mu$
- z score with it:

$$
z = \frac{\bar x - \mu}{\dfrac{\sigma}{\sqrt n}\sqrt{\dfrac{N - n}{N - 1}}}
$$

- never above 1, so the standard error never grows. reason: without replacement no value is taken twice, so a sample cannot consist of one extreme value again and again
- $n = 1$: factor 1, one draw, nothing to correct. $n = N$: factor 0, whole population seen
- check on a small case: population 2, 4, 6, samples of 2 without replacement (link): variance of the means $\frac23$. by the rule: $\frac{\sigma^2}{n} = \frac43$, times $\frac{3 - 2}{3 - 1} = \frac12$, gives $\frac23$. variance: factor without the root

| $N$ | $n$ | share $\frac nN$ | factor |
| --- | --- | --- | --- |
| 100 | 30 | 30% | 0.841 |
| 350 | 45 | 12.9% | 0.935 |
| 1000 | 30 | 3% | 0.985 |
| 10000 | 30 | 0.3% | 0.999 |

- same $n = 30$, larger $N$: factor goes to 1, and the plain formula comes back
- rule of thumb: $\frac nN < 0.05$, leave it out. at 5% the factor is about 0.975, standard error only 2.5% smaller. keeping it is never wrong for draws without replacement
- draws **with** replacement: independent, no factor, whatever $N$
- `factor`: factor against share drawn. two dots, 45 of 350 and 30 of 100. grey strip: below 5%. curve drawn for $N = 350$, looks the same for any large $N$
- deeper: the factor depends almost only on the share. for large $N$, $\sqrt{\frac{N - n}{N - 1}} \approx \sqrt{1 - \frac nN}$. with a small share, the standard error depends on $n$ and hardly on $N$: 1000 people tell nearly as much about a country of 10 million as about one of 100 million

## Worked example: 350 employees
- 350 hourly employees, mean age 37.6 years, SD 8.3 years. random sample of 45. chance that their mean age is below 40?
- shape not known, $45 \ge 30$: close to normal
- $\frac{45}{350} \approx 12.9\%$, above 5%, nobody picked twice: factor needed

$$
\begin{aligned}
\frac{8.3}{\sqrt{45}} &\approx 1.237 \\
\sqrt{\frac{350 - 45}{350 - 1}} &= \sqrt{\frac{305}{349}} \approx 0.935 \\
\sigma_{\bar x} &\approx 1.237 \times 0.935 \approx 1.157 \\
z &= \frac{40 - 37.6}{1.157} \approx 2.07
\end{aligned}
$$

- $P(\bar X < 40) = F(2.07) = 0.9808$. straight from the table, row 2.0, column .07
- without the factor: $z = \frac{2.4}{1.237} \approx 1.94$, 0.9738. chance of a mean of 40 or more: 0.0192 with, 0.0262 without
- slips: root forgotten over $\frac{305}{349}$. $N$ and $n$ swapped, giving a negative number under the root

## When z is far beyond the table. Figure `beyond`
- table ends near $z = 3.9$ (some printed ones near 3.5). left area there already 0.99995
- supermarket: time inside has mean 40 minutes, SD 5. sample of 50. chance that the mean is between 35 and 45?
- standard error $\frac{5}{\sqrt{50}} \approx 0.707$. $z = \pm\frac{5}{0.707} \approx \pm 7.07$
- $P(-7.07 < Z < 7.07) \approx 1$
- not a mistake: 35 and 45 are only 1 SD from 40 for a single customer, but 7 standard errors for a mean of 50
- `beyond`: $\pm 7.07$ marked on the axis, reach of the table under it. curve lies on the axis long before 7
- large positive $z$: left area about 1, right area about 0. large negative $z$: left area about 0, right area about 1
- write "about 1", not "1": never exactly certain. and check the standard error first, since a forgotten root also makes $z$ too large

## More worked questions, answers closed until tapped
Each: question first, answer in a closed block.
1. heights of men: mean 70 inches, SD 3. random sample of 49. chance that the sample mean is between 69 and 71? -> standard error $\frac37 \approx 0.4286$. $z = \pm 2.33$. $2 \times 0.9901 - 1 = 0.9802$
2. samples of 45 from a population with mean 25, SD 4. chance that the sample mean is (a) between 20 and 30 (b) above 28 (c) below 28 -> standard error $\frac{4}{\sqrt{45}} \approx 0.596$. (a) $z \approx \pm 8.39$, about 1. (b) $z \approx 5.03$, about 0. (c) about 1
3. hospital waiting time: mean 15 minutes, SD 2. sample of 35 patients. chance that the mean wait is between 12 and 17? -> standard error $\frac{2}{\sqrt{35}} \approx 0.338$. $z \approx -8.87$ and $5.92$. about $1 - 0 = 1$
4. test scores, roughly normal, mean 75, SD 10. 25 students at random. chance that their average is above 78? -> $25 < 30$, allowed because the scores are roughly normal. standard error $\frac{10}{5} = 2$. $z = 1.5$. $1 - 0.9332 = 0.0668$

## Figures, in order
- `axis`: mean ages of 36 vehicles, months and $z$ on two axes, 90 to 100 shaded
- `vehicles`: one vehicle against the mean of 36, same axis, 90 to 100 shaded in both
- `factor`: correction factor against the share of the population drawn
- `beyond`: $z = \pm 7.07$ far outside the reach of the table

## Symbols
- $\bar X$: "X bar", the sample mean as a random variable
- $\bar x$: "x bar", its value for one sample
- $\mu$, $\sigma$: "mu", "sigma", population mean and SD
- $n$: "n", size of the sample
- $N$: "capital N", size of the population
- $\sigma_{\bar x}$: "sigma sub x bar", the standard error of the mean
- $z$: number of standard errors from $\mu$
- $F(z)$: "capital F of z", area to the left of $z$ under the standard normal curve
- $\frac nN$: "n over N", share of the population in the sample

## To remember
- a mean: divide by $\frac{\sigma}{\sqrt n}$. a single value: divide by $\sigma$
- normal curve allowed: $n \ge 30$, or normal population
- backwards: $\bar x = \mu + z\frac{\sigma}{\sqrt n}$
- without replacement and $\frac nN \ge 0.05$: multiply the standard error by $\sqrt{\frac{N - n}{N - 1}}$
- $z$ beyond the table: about 1 or about 0

## Test yourself
Table values needed: $F(0.25) = 0.5987$, $F(1.5) = 0.9332$, $F(1.6) = 0.9452$, $F(1.74) = 0.9591$, $F(2) = 0.9772$, $F(1.28) = 0.8997$.
1. packets: mean 500 g, SD 40 g, weights normal. (a) one packet between 490 and 510? (b) mean of 64 packets between 490 and 510? -> (a) $z = \pm 0.25$, $2 \times 0.5987 - 1 = 0.1974$. (b) standard error 5, $z = \pm 2$, $2 \times 0.9772 - 1 = 0.9544$
2. the 64 packets come from a batch of only 400, no packet twice. chance that their mean is below 508 g, with and without the factor -> $\frac{64}{400} = 16\%$, factor $\sqrt{\frac{336}{399}} \approx 0.918$, standard error 4.588, $z \approx 1.74$, 0.9591. without: $z = 1.6$, 0.9452
3. calls: mean 120 seconds, SD 15, sample of 36. 90% of sample means lie below? -> standard error 2.5, $z = 1.28$, $120 + 1.28 \times 2.5 = 123.2$ seconds
4. factor needed or not? (a) 40 of 2000 students (b) 40 of 200 students (c) 40 throws of a die -> (a) 2%, leave out. (b) 20%, needed. (c) no finite population, throws independent, not needed
5. find the error: "mean 60, SD 12, very lopsided, $n = 9$. standard error 4, so $P(\bar X > 66) = 1 - F(1.5) = 0.0668$" -> standard error right. shape not known: $9 < 30$ and not normal, so the table may not be used
6. from an earlier post: how large a sample to halve the standard error 5 of question 1 -> $4 \times 64 = 256$
7. draw from memory: single values and means of 36 on one axis, and the same range shaded in both -> wide low curve and narrow tall one, same centre, larger shaded share under the narrow one, for a range around the centre
