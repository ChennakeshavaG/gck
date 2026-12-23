# Facts for "Range, variance and standard deviation: measuring spread"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- spread of a data set: range, variance, standard deviation. worked by hand on two groups of nine values with the same mean

## Links (full addresses, use each once or more)
- the two groups of nine values, all three measures 5, what a measure of spread is, equal measures do not prove symmetry: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/06-why-the-centre-is-not-enough/
- mean, deviations from the mean add to 0: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/
- types of data, measured (continuous) values: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/
- why a sample divides by n - 1; also the coefficient of variation and the coefficient of skewness; the next post: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-dividing-by-n-minus-1-and-two-coefficients/
- quartile deviation, the post after the next: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/03-quartiles-and-the-five-point-summary/
- z-score standardization: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/
- 3 sigma rule, bell-shaped data, 68 percent: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/
- cost function of linear regression, average of squared errors: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/
- population and sample: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/03-when-the-data-is-wrong/
- Euclidean distance; sum of squared errors (SSE) in k-means clustering: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/
- length (norm) of a vector: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/

## What problem this solves
- group 1: 2, 8, 5, 3, 7, 8, 5, 2, 5. group 2: 1, 15, 5, 5, 6, 3, 5, 2, 3. mean, median, mode 5 in both (link)
- group 1: no value more than 3 from 5. group 2: the 15 is 10 above it
- **measure of variability**, also dispersion, spread: how spread out the values are (link)
- two uses: describes the distribution. says how well the centre represents it: a mean of 5 represents group 1 well, group 2 less well
- machine learning uses spread constantly (links): z-score standardization divides by the standard deviation. 3 sigma rule flags values more than three standard deviations from the mean. cost function of linear regression averages squared errors as the variance averages squared deviations
- measures of spread:
  - range: largest minus smallest
  - variance: average squared distance from the mean
  - standard deviation: square root of the variance
  - quartile deviation: half the distance between first and third quartile (link)
- here: range, variance, standard deviation. quartile deviation in a later post (link)
- next post (link): why a sample divides by one less than its count, and two numbers built from the standard deviation, one for spread compared with the mean, one for skew

## Range. Figure `range`

$$
\text{range} = X_{\max} - X_{\min}
$$

- $X_{\max}$ largest value, $X_{\min}$ smallest
- scores 7, 2, 7, 6, 5, 6, 2: $7 - 2 = 5$
- `range`: those seven with a bar for the range, 5. below, a 25 added, range 23
- quick. rests on two values only. those between can move without changing it. one unusual value can change it a lot: 25 added, 5 becomes 23
- so a poor summary of spread, but a useful check: range much larger than expected, often a first sign of a wrong value, such as a reading typed with an extra digit
- group 1: $8 - 2 = 6$. group 2: $15 - 1 = 14$, much of it from the single 15 (without it, 1 to 6, range 5)
- deeper: a second form in some books, for continuous (measured) data (link: types of data)
  - a measurement recorded as a whole number stands for an interval. recorded 7: from 6.5 to 7.5, half a unit either side. ends: the **real limits**
  - range from the upper real limit of the largest to the lower real limit of the smallest. seven scores: $7.5 - 1.5 = 6$
  - used here: the simple form, largest minus smallest

## Deviations. Figure `dev`
- aim: a measure that uses every value. start: each value's distance from the mean
- scores 1, 5, 7, 8, 9, taken as a whole population. total 30, $\mu = 30/5 = 6$
- question for the reader, before the figure: how far is each score from 6, with sign? what do the five add to?
- `dev`: five lines from score to mean. $-5, -1, +1, +2, +3$, sum 0
- **deviation score**, also deviation from the mean:

$$
\text{deviation score} = X - \mu
$$

- $X$ a value. $\mu$, "mu", mean of a whole population. negative: value below the mean
- deviations of any data set from its own mean add to 0, the mean is the balance point (link: mean). so their average is 0 for every data set, tells group 1 from group 2 not at all
- two ways past the signs:
  - drop the sign, average the sizes: **mean absolute deviation**. sizes 5, 1, 1, 2, 3 add to 12, $12/5 = 2.4$
  - square each deviation: no term negative. variance and standard deviation do this. squares easier in algebra. same reason in the cost function (link)

## Variance and standard deviation. Figure `sq`
- `sq`: each deviation as a square with the deviation as side. areas 25, 1, 1, 4, 9. total 40
- large deviations count far more: 5 becomes 25, 1 stays 1
- **sum of squares**, $SS$: squared deviations added up. same kind of sum as SSE in k-means (link), for one column, the mean in place of the cluster centres
- **variance**: $SS$ averaged over the values. population symbol $\sigma^2$, "sigma squared":

$$
\sigma^2 = \frac{SS}{N} = \frac{\sum (X - \mu)^2}{N}
$$

- $\sum$ adds over all values. $N$ how many values
- five scores: $\sigma^2 = 40/5 = 8$
- also called mean squared deviation, MSD
- unit: squared. marks give 8 marks squared, cannot be laid on the same axis as the marks
- **standard deviation**: square root of the variance. back in the units of the data. also called root mean square deviation, RMSD:

$$
\sigma = \sqrt{\sigma^2} = \sqrt{8} \approx 2.83
$$

- what it answers: how far, typically, the values lie from their mean. distances 5, 1, 1, 2, 3, answer 2.83 marks: a kind of average in which large distances count for more. not the plain average, 2.4. not the largest distance, 5
- small: values close to the mean. large: widely scattered
- why the root: the units, and only that. variance and standard deviation carry the same information, each gives the other. a deviation of 4 becomes 16 when squared, the root undoes this scale
- deeper, link to distance: square, add, root is how Euclidean distance, straight-line distance, is computed (link)
  - five scores as one point $(1, 5, 7, 8, 9)$, the mean as the point $(6, 6, 6, 6, 6)$. distance $\sqrt{40}$, the length of the vector of deviations (link: norms). divided by $\sqrt{5}$, for five values, gives the standard deviation:

$$
\begin{aligned}
\sigma &= \frac{\sqrt{\sum (X - \mu)^2}}{\sqrt{N}} \\
&= \frac{\sqrt{40}}{\sqrt{5}} \approx 2.83
\end{aligned}
$$

## Group 1 in full. Figure `g1`
- **population**: every case of interest. **sample**: the part of it that was measured (link)
- group 1 treated as a sample from a larger population: divide by $n - 1 = 8$, one less than the count, not 9. reason in the next post (link)
- symbols for a sample: $\bar{x}$, "x bar", mean. $n$ count. $s^2$ variance. $s$ standard deviation

$$
\begin{aligned}
SS &= \sum (X - \bar{x})^2 \\
s^2 &= \frac{SS}{n - 1} \\
s &= \sqrt{\frac{SS}{n - 1}}
\end{aligned}
$$

- question for the reader, before the figure: try the five steps
- `g1`, five steps:
  1. mean: $45/9 = 5$. over all $n$ values. only the variance divides by $n - 1$
  2. minus the mean: $-3, 3, 0, -2, 2, 3, 0, -3, 0$. sum 0, a check
  3. squared: 9, 9, 0, 4, 4, 9, 0, 9, 0. $SS = 44$
  4. divide: $s^2 = 44/8 = 5.5$
  5. root: $s = \sqrt{5.5} \approx 2.345$
- order of the last two steps matters. divide first, then root. right, then wrong:

$$
\begin{aligned}
\sqrt{44 / 8} &= \sqrt{5.5} \approx 2.345 \\
\sqrt{44} / 8 &\approx 0.829
\end{aligned}
$$

- 0.829 cannot be a typical distance: six of the nine values lie 2 or 3 from the mean

## Group 2 in full. Figures `g2`, `bands`
- same mean, same count, same five steps
- question for the reader, before the figure: how much of the sum of squares comes from the single 15?
- `g2`: deviations $-4, 10, 0, 0, 1, -2, 0, -3, -2$. squares 16, 100, 0, 0, 1, 4, 0, 9, 4. $SS = 134$. $s^2 = 134/8 = 16.75$. $s \approx 4.093$. the 15 marked: 100 of 134, about three quarters
- `bands`: both groups as dot plots, line one standard deviation either side of the mean. group 1 about 2.7 to 7.3, group 2 about 0.9 to 9.1, its 15 far outside
- standard deviations: 4.093 less than twice 2.345. ranges: 14 more than twice 6
- why the 15 weighs so much: $10^2 = 100$, at most $4^2 = 16$ for any other value of the group

## Moving the far value. Demo `far`
- `far`: eight values of group 2 fixed, the ninth, the 15, on a slider from 0 to 25. shows range, variance, $s$, mean, and the far value's share of $SS$
- question for the reader, before the demo: as it moves out, which grows fastest: range, variance, standard deviation?
- answer, after the demo: from 15 to 25, range 14 to 24 and standard deviation 4.09 to 7.27, each up by about three quarters. variance 16.75 to 52.86, more than triple. the variance is in squared units, and the far value adds the square of its distance

## Mean and standard deviation together
- two numbers: centre, and typical distance from it. group 1: 5 and 2.345. group 2: 5 and 4.093
- place a value by how many standard deviations it lies from the mean. 8 in group 1: $(8 - 5)/2.345 \approx 1.28$ above. 15 in group 2: $(15 - 5)/4.093 \approx 2.44$ above
- so the 15 is further out for its group than the 8 is for its own, even after allowing for group 2's larger spread
- bell-shaped data only: mean 80 marks, standard deviation 8, about 68 percent between 72 and 88 (link: finding outliers)
- still open: why 8 and not 9 in the divisor. next post (link)

## Symbols
- $X$: a value. $X_{\max}$, $X_{\min}$, "X max", "X min": largest, smallest value
- $\sum$, "sum of": add over all values
- $\mu$, "mu": population mean. $\bar{x}$, "x bar": sample mean
- $N$, $n$: number of values in the population, in the sample
- $SS$: sum of squares, squared deviations added up
- $\sigma^2$, $\sigma$, "sigma squared", "sigma": population variance, standard deviation
- $s^2$, $s$: sample variance, standard deviation

## To remember
- range: two values only, one unusual value can change it a lot
- deviations from the mean add to 0. squared and added: $SS$. averaged: variance. root: standard deviation, in the units of the data
- variance and standard deviation: same information. divide first, then root
- whole population: divide $SS$ by $N$. sample used to judge a population: by $n - 1$, reason in the next post (link)
- group 1: range 6, $s = 2.345$. group 2: range 14, $s = 4.093$, 100 of its $SS$ of 134 from the single 15

## Test yourself
1. sample 4, 6, 9, 10, 11: range, $SS$, variance, standard deviation? -> range $11 - 4 = 7$. total 40, mean 8. deviations $-4, -2, 1, 2, 3$, squares 16, 4, 1, 4, 9, $SS = 34$. variance $34/4 = 8.5$. $s = \sqrt{8.5} \approx 2.92$
2. find the error: "A sample of five values has $SS = 20$, so $s = \sqrt{20}/4 \approx 1.12$." -> root taken before dividing. $\sqrt{20/4} = \sqrt{5} \approx 2.24$
3. scores 2, 4, 6, 12, the whole population: deviations, mean absolute deviation, variance, standard deviation? which of the two typical distances is larger, and why? -> total 24, $\mu = 6$. deviations $-4, -2, 0, 6$, sum 0. sizes add to 12, mean absolute deviation $12/4 = 3$. $SS = 16 + 4 + 0 + 36 = 56$. $\sigma^2 = 56/4 = 14$. $\sigma = \sqrt{14} \approx 3.74$. standard deviation larger: squaring lets the 6 count for more
4. every value of group 1 doubled: range, variance, standard deviation? and if 10 is added to every value instead? -> doubled: range 12, variance $4 \times 5.5 = 22$, standard deviation $\sqrt{22} \approx 4.69$, twice 2.345. 10 added: mean 15, deviations as before, so range, variance, standard deviation unchanged
5. nine values, mean 5, range 6, standard deviation larger than 2.345: build one -> 2, 2, 2, 2, 5, 8, 8, 8, 8. total 45. range 6. eight values 3 from the mean, $SS = 8 \times 9 = 72$, variance $72/8 = 9$, standard deviation 3
6. sketch group 2 from memory as a dot plot, with its mean and a line one standard deviation either side. which value lies outside? -> eight dots from 1 to 6, three stacked at 5, one at 15. line from about 0.9 to about 9.1. the 15 outside

## Figures and demo, where they help
- `range`: with the range. `dev`: deviations. `sq`: variance. `g1`, `g2`: the two worked groups. `bands`: after both. demo `far`: after `bands`
