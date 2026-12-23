# Facts for "The t, chi-square and F distributions"

Fragments on purpose: facts only, no wording to reuse. Keep the main path short: for each curve, what it is for, its degrees of freedom, how to read its table, one worked example. What is marked "deeper" goes in a closed block (`<details class="answers">` with a `<summary>Deeper: ...</summary>`).

## Links (full addresses, use each once or more)
- confidence interval, confidence level, margin of error, $\alpha$, $z_{\alpha/2}$, interval with $\sigma$ known: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/05-confidence-intervals-and-sample-size/
- standard error, sampling distribution: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/
- central limit theorem, $n \ge 30$: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/02-the-central-limit-theorem/
- z score of a mean, finite population correction factor: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/03-probabilities-for-a-sample-mean/
- sample SD $s$, divisor $n - 1$, degrees of freedom (first explained): /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-dividing-by-n-minus-1-and-two-coefficients/
- a sample's $s$ changes from sample to sample: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/06-populations-samples-and-statistics/
- standard normal $Z$, z table (left areas): /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/
- the normal distribution: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/
- right skewed: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/
- name only, no link: hypothesis tests (the next post)

## What problem this solves
- post before: interval for $\mu$ with $\sigma$ known. in practice $\sigma$ seldom known: only one sample, its mean $\bar x$ and its SD $s$
- $s$ in place of $\sigma$: a second source of error. $\bar x$ misses $\mu$, and $s$ misses $\sigma$. $s$ from 5 values: can be far off. from 100 values: close
- question for the reader, before the number: 5 values from a normal population, $\bar x \pm 1.96\frac{s}{\sqrt n}$. still catches $\mu$ for 95% of samples?
- no: for about 88% of samples (0.878). with $n = 16$: 93%. with $n = 100$: 94.7%. interval too short, worst for small $n$
- repair: a larger number in place of 1.96, one that depends on $n$. comes from the t distribution

## The t distribution. Figure `heavier`
- z score of a mean, reminder: $Z = \frac{\bar X - \mu}{\sigma/\sqrt n}$, exactly standard normal for a normal population
- with $s$ in place of $\sigma$:

$$
t = \frac{\bar x - \mu}{s/\sqrt n}
$$

- over all samples of size $n$: follows the **t distribution** with $n - 1$ **degrees of freedom**. also "Student's t": "Student" was the pen name its author published under
- conditions: random sample, independent draws, **normal population**. exact for every $n$ then
- population only roughly normal, no far-out values: t still a good approximation. small $n$ and clearly skewed: do not use. $n \ge 30$, not very lopsided: fine as an approximation (central limit theorem)
- degrees of freedom (df), one-line reminder with link: number of values free to vary. $s$ uses deviations from $\bar x$, which add to 0, so $n - 1$. same $n - 1$ as under $s^2$
- one curve for each df, in place of the single $Z$ curve
- shape: bell, symmetric round 0 like $Z$. lower in the middle, **heavier tails**: large values more common. reason: a sample with an $s$ that happens to be too small makes $t$ large
- question for the reader, before `heavier`: for which df is the t curve furthest from $Z$: 2 or 30?
- area beyond 2: df 2: 9.2%, df 5: 5.1%, df 30: 2.7%, $Z$: 2.3%
- df grows: t curve gets closer and closer to $Z$. reason: $s$ gets closer to $\sigma$
- `heavier`: left, whole t curve over dashed $Z$. right, the tail from 2 on, drawn taller, area under t shaded. in the last row the two curves nearly cover each other

## Reading a t table. Figure `lookup`
- different layout from the z table. z table: $z$ on the edges, left area inside. t table: df and tail area on the edges, **value of t inside**
- row: df $= n - 1$, not $n$. column: area in **one** tail, to the right
- $t_{\alpha/2}$: the value with area $\frac\alpha2$ to its right, as $z_{\alpha/2}$. interval at 95%: $\alpha = 0.05$, column 0.025
- example: $n = 16$, 95%: row 15, column 0.025: 2.131
- `lookup`: part of the table. under each tail area, the level of the interval it belongs to. row 15 and column 0.025 marked, box round 2.131
- last row, $Z$ (often printed with an infinity sign): 1.645, 1.960, 2.576, the $z$ values of the post before. down a column the values fall towards it. 95% column: 2.776 for df 4, 2.306 for 8, 2.131 for 15, 2.042 for 30, 1.960
- slip: row $n$ in place of $n - 1$. slip: column 0.05 for a 95% interval, which gives the 90% value
- some tables print the area of both tails together ("two-tailed"): then 0.05 is the column for 95%. check the last row: 1.960 there means the 95% column
- negative side: symmetric, so $-2.131$ has 0.025 to its left
- df not in the table: take the next smaller df. value slightly larger, interval slightly wider, so on the safe side
- table holds few areas, so a chance is read as "between two columns"

## The interval with t
- same pattern: estimate $\pm$ value times standard error of the estimate. only two changes: $s$ for $\sigma$, $t$ for $z$

$$
\bar x \pm t_{\alpha/2}\,\frac{s}{\sqrt n}
$$

- $n - 1$ degrees of freedom. conditions as for $t$ above. sample 5% or more of the population, without replacement: correction factor on the standard error (link)
- meaning of the level unchanged: share of samples whose interval catches $\mu$. now the length also changes from sample to sample, because $s$ does

### Worked example: three levels. Figure `both`
- resting pulse of 16 adults picked at random. mean 72 beats a minute, SD worked out from the sample 8. estimate the population mean at (a) 90% (b) 95% (c) 99% (d) effect of the level. resting pulse taken as normal
- $\sigma$ unknown, $n = 16 < 30$: t. df $= 16 - 1 = 15$. answer must say that the population is taken as normal
- standard error $\frac{8}{\sqrt{16}} = 2$

| level | $t$, df 15 | margin | interval |
| --- | --- | --- | --- |
| 90% | 1.753 | 3.51 | 68.49 to 75.51 |
| 95% | 2.131 | 4.26 | 67.74 to 76.26 |
| 99% | 2.947 | 5.89 | 66.11 to 77.89 |

- (for the page: at most three narrow columns, so give the $t$ values and margins in working lines, and level, margin, interval in the table)
- each margin: $1.753 \times 2 = 3.506$, $2.131 \times 2 = 4.262$, $2.947 \times 2 = 5.894$
- in words for (b): 95% confident that the mean resting pulse of the population is between 67.74 and 76.26 beats a minute
- (d) higher level, wider interval: catches $\mu$ for more samples, says less precisely where it is
- question for the reader, before `both`: with $z$ values, would the intervals be longer or shorter?
- `both`: solid = t, dashed = z, at each level. margins with $z$: 3.29, 3.92, 5.15. shorter each time, and too short: with $z$ the "95%" interval catches $\mu$ for only 93% of samples of 16
- slip: $\frac{s}{\sqrt n}$ with $s$ already divided: 8 is the SD of single values, 2 the standard error

### Worked example: a chance for a sample mean
- a machine fills packets, mean weight 500 g when set right, weights normal. $\sigma$ not known. 9 packets: mean 503 g, $s = 4.5$ g. if the machine is set right, how likely is a $t$ this large or larger?
- standard error $\frac{4.5}{\sqrt 9} = 1.5$. $t = \frac{503 - 500}{1.5} = 2.0$. df 8
- row 8: 1.860 has 0.05 to its right, 2.306 has 0.025. 2.0 lies between, so the chance is between 0.025 and 0.05. by computer 0.040
- z table would say 0.0228: too small, result looks rarer than it is
- how to use such a chance to judge a claim: hypothesis tests, next post (name only)

## z or t?

| known | use |
| --- | --- |
| $\sigma$ known, population normal or $n \ge 30$ | $z$ |
| only $s$, population normal, any $n$ | $t$, df $n - 1$ |
| only $s$, $n \ge 30$, not very lopsided | $t$, or $z$ as an approximation |
| $n < 30$, population clearly not normal | neither: larger sample |

- deciding question: is the SD given for the **population**, or worked out from the **sample**? not only the size of $n$. small $n$ with $\sigma$ known and a normal population: still $z$
- $n = 30$: 2.045 (df 29) against 1.96, about 4% wider. $n = 100$: 1.984. software uses t for every $n$ when $\sigma$ is unknown

## The chi-square distribution. Figure `squares`
- question it answers: how far can a sample **variance** $s^2$ stray from $\sigma^2$ by chance?
- $\chi^2$, "kye square". definition: $Z_1, \dots, Z_k$ **independent** standard normals:

$$
\chi^2 = Z_1^2 + Z_2^2 + \dots + Z_k^2
$$

- **chi-square distribution** with $k$ degrees of freedom: one for each square added. independence needed
- squares, so never negative. right skewed (link). larger $k$: further right, wider, less skewed
- mean $k$, variance $2k$
- one square: $Z^2 > 3.84$ exactly when $Z$ is beyond 1.96 on either side, since $1.96^2 \approx 3.84$. so chance 0.05
- `squares`: $k$ = 1, 3, 6, 9 on one axis, curves drawn to about the same height. darker part: top 5%, starts at 3.84, 7.81, 12.59, 16.92. ring: mean. curve for $k = 1$ goes up without end near 0, cut off in the drawing
- use for one variance. random sample, independent draws, **normal population**:

$$
\chi^2 = \frac{(n - 1)s^2}{\sigma^2}
$$

- $n - 1$ degrees of freedom, same reason as for $t$: deviations from $\bar x$ add to 0
- the numerator $(n - 1)s^2$ is $SS$, the sum of squared deviations
- normal population matters here for large $n$ too: no help from the central limit theorem
- table: row df, column area to the **right**, value inside. not symmetric: left side cannot be had by a minus sign

| df | 0.05 | 0.025 |
| --- | --- | --- |
| 1 | 3.84 | 5.02 |
| 3 | 7.81 | 9.35 |
| 6 | 12.59 | 14.45 |
| 9 | 16.92 | 19.02 |

- worked example: a machine cuts rods, lengths normal, $\sigma = 5$ mm by its data sheet. 10 rods: $s^2 = 50$, twice the promised 25. can chance alone do that?
- $\chi^2 = \frac{9 \times 50}{25} = 18$, df 9. expected about 9, the mean. row 9: 18 between 16.92 and 19.02, so chance of a value this large or larger between 0.025 and 0.05, if $\sigma$ really is 5. by computer 0.035. rare, not impossible
- slip: $s$ in place of $s^2$. slip: 10 in place of 9
- other use, later in the course: comparing counts in a table with the counts expected (name only). chi-square is an approximation there

<!-- deeper -->
- deeper: how the curves are related. chi-square: sum of $k$ squares of independent $Z$. t: $t = \frac{Z}{\sqrt{\chi^2/k}}$, with $Z$ and $\chi^2$ independent, $k$ the df of $\chi^2$. F: ratio of two independent chi-squares, each divided by its df. so t squared with $k$ df is F with 1 and $k$ df: $2.131^2 \approx 4.54$, the 5% value of F with 1 and 15
- deeper, same block: why the sample gives this t: numerator $\frac{\bar X - \mu}{\sigma/\sqrt n}$ is $Z$, and $\frac{(n-1)s^2}{\sigma^2}$ over $n - 1$ is $\frac{s^2}{\sigma^2}$. divide $Z$ by $\frac{s}{\sigma}$: $\sigma$ cancels, $\frac{\bar X - \mu}{s/\sqrt n}$ is left. reason t can be used without knowing $\sigma$. for a normal population $\bar X$ and $s^2$ are independent

## The F distribution. Figure `ratio`
- question it answers: two samples, two variances. do the populations differ in spread, or is it chance?
- two **independent** random samples from **normal** populations, sizes $n_1$, $n_2$:

$$
F = \frac{s_1^2/\sigma_1^2}{s_2^2/\sigma_2^2}
$$

- **F distribution**, two degrees of freedom: $n_1 - 1$ for the top, $n_2 - 1$ for the bottom. named after Ronald Fisher
- if the two population variances are **equal**, they cancel:

$$
F = \frac{s_1^2}{s_2^2}
$$

- this short form holds only under that assumption. not merely because the $\sigma$s are unknown
- a ratio, not a difference. never negative. right skewed. equal variances: values near 1. far above 1: hard to explain by chance
- normal populations matter much, for large samples too
- table: one page for each tail area. on the page for 0.05: column = df of the **top**, row = df of the **bottom**

| bottom df | top 10 | top 15 |
| --- | --- | --- |
| 10 | 2.98 | 2.85 |
| 15 | 2.54 | 2.40 |

- order matters: (10, 15) gives 2.54, (15, 10) gives 2.85
- worked example: two machines fill bottles, amounts normal. before measuring, the older machine is suspected of varying more, so it goes on top. older: 11 bottles, variance 25. newer: 16 bottles, variance 9 (ml squared)
- $F = \frac{25}{9} \approx 2.78$. df 10 and 15. table 2.54. $2.78 > 2.54$: if the two populations vary equally, a ratio this large has chance below 0.05. by computer 0.036
- slip: row and column swapped gives 2.85, and 2.78 looks ordinary
- 25 and 9 are variances already. given SDs: square first
- `ratio`: F curve for 10 and 15, top 5% darker from 2.54, ring at 2.78
- tables hold only the upper tail, so usual habit: larger variance on top, $F \ge 1$
- deeper: larger on top chosen **after** seeing the data: either machine could have been the larger, so the chance doubles: here about 0.073 in place of 0.036. for a 5% limit use the page for 0.025: 3.06 for 10 and 15, and 2.78 is below it
- later use: comparing the means of several groups at once, called analysis of variance (name only)

## One table to keep

| question | statistic | df |
| --- | --- | --- |
| a mean, $\sigma$ known | $Z$ | none |
| a mean, only $s$ | $t$ | $n - 1$ |
| one variance | $\chi^2$ | $n - 1$ |
| two variances | $F$ | $n_1 - 1$, $n_2 - 1$ |

- all: random sample. normal population, except that a mean with large $n$ gets by without

## With Python
```python
from math import sqrt
from scipy.stats import t, chi2, f

# isf(area, df): the value with this area to its right
print(round(t.isf(0.025, 15), 3))        # 2.131
print(round(chi2.isf(0.05, 9), 2))       # 16.92
print(round(f.isf(0.05, 10, 15), 2))     # 2.54

# sf(value, df): the area to the right of a value
print(round(t.sf(2.0, 8), 3))            # 0.04
print(round(chi2.sf(18, 9), 3))          # 0.035
print(round(f.sf(25 / 9, 10, 15), 3))    # 0.036

# the 95% interval for the resting pulse
low, high = t.interval(0.95, 15, loc=72, scale=8 / sqrt(16))
print(round(low, 2), round(high, 2))     # 67.74 76.26
```

- `isf`: from an area to a value, the job of these tables. `sf`: from a value to an area. SciPy library

## More worked questions, answers closed until tapped
1. fee for a bounced cheque at 23 banks picked at random: mean \$23, $s$ = \$4.602, fees taken as normal. 95% interval -> $\sigma$ unknown, $23 < 30$: t. df 22, 2.074. standard error $\frac{4.602}{\sqrt{23}} \approx 0.960$. margin $\approx 1.99$. \$21.01 to \$24.99. with 1.96: margin 1.88, too short
2. steps a second (cadence) of 20 healthy men walking in a straight line, raw data. 95% interval for the mean, cadence taken as normal
   - data: 0.95, 0.85, 0.92, 0.95, 0.93, 0.86, 1.00, 0.92, 0.85, 0.81, 0.78, 0.93, 0.93, 1.05, 0.93, 1.06, 1.06, 0.96, 0.81, 0.96
   - sum 18.51, $\bar x = 0.9255$. $SS \approx 0.1245$. $s = \sqrt{0.1245/19} \approx 0.0809$. df 19, 2.093. standard error $\approx 0.0181$. margin $\approx 0.0379$. 0.888 to 0.963
   - keep $\bar x$ unrounded: with 0.93 the whole interval shifts up by 0.0045

## Figures, in order
- `heavier`: t for df 2, 5, 30 over $Z$, tail enlarged
- `lookup`: part of the t table, row 15 and column 0.025
- `both`: t and z intervals for the pulse example
- `squares`: chi-square for 1, 3, 6, 9
- `ratio`: F for 10 and 15

## Symbols
- $s$, $s^2$: "s", "s squared", sample SD and sample variance
- $\sigma$: "sigma", population SD
- $t$: "t", sample mean less $\mu$, in standard errors worked out with $s$
- $t_{\alpha/2}$: "t sub alpha over 2", value with area $\frac\alpha2$ to its right, for the df in use
- df: "d f", degrees of freedom
- $\chi^2$: "kye square", a sum of squares of independent standard normals
- $k$: "k", number of squares, df of chi-square
- $F$: "F", ratio of two sample variances. same letter as $F(z)$, the left area in the z table: another thing
- $s_1^2$, $s_2^2$: "s one squared", "s two squared", variances of the first and the second sample
- $n_1$, $n_2$: "n one", "n two", sizes of the two samples

## To remember
- only $s$ known: $\bar x \pm t_{\alpha/2}\frac{s}{\sqrt n}$, df $n - 1$, population normal
- t: heavier tails than $Z$, so wider intervals. nearly the same from about 30 on
- t table: row $n - 1$, column one tail: 0.025 for 95%
- chi-square: one variance. F: two variances, top df first
- chi-square and F need normal populations, whatever $n$

## Test yourself
1. 9 values from a normal population, mean 40, $s = 6$. 95% interval -> df 8, 2.306. standard error 2, margin 4.61. 35.39 to 44.61
2. same numbers, but 6 is the known $\sigma$. what changes -> $z = 1.96$, margin 3.92, 36.08 to 43.92. shorter: one unknown less
3. which fits: $z$, $t$, chi-square or F? (a) mean of 12 values, normal, $\sigma$ from years of records (b) mean of 12 values, normal, SD from the 12 (c) is the variance of a machine still 4? (d) which of two machines varies more? -> (a) z (b) t, df 11 (c) chi-square (d) F
4. find the error: "$n = 16$, 95%: row 16, column 0.05" -> row 15, column 0.025: 2.131
5. 7 values from a normal population, claimed $\sigma = 2$, $s^2 = 9$. $\chi^2$, df, and what the table says -> $\frac{6 \times 9}{4} = 13.5$, df 6. between 12.59 and 14.45: chance between 0.025 and 0.05
6. variance 12 from 16 values on top, 5 from 11 values below, both populations normal, top one chosen in advance. F, df, compare with the 5% value -> 2.4, df 15 and 10, table 2.85. below it: chance alone gives such a ratio more than 5% of the time
7. from an earlier post: why does $s^2$ divide by $n - 1$ -> deviations are taken from the sample's own mean and add to 0, so only $n - 1$ are free
8. draw from memory: $Z$ and a t curve with few df on one axis -> both symmetric round 0, t lower in the middle and higher in the tails
