# Slides 1 to 71: ISM Session 7, Sampling Distribution and Estimation

Typed out from `slides-annotated.pdf` (71 pages, one slide per page), the lecturer's own deck with
the handwriting from class on it. Each page was looked at as a picture, alongside the embedded
text.

Notes on this copy:

- No page repeats a page in the `slides.md` of weeks 1 to 6. The normal table on slide 42 is a
  second z-table, to five decimals; the one in week 6 (slides 58 and 59) has four.
- 9 pages are blank slides filled by hand: 30 to 33, 35 to 39 (titled "handwritten" below). They
  derive the mean and variance of the sample mean, and list the standard errors.
- `Ink:` is handwriting on a typed slide. `Checked:` is a recomputation, not on the slide.
- $F(z)$ is $P(Z \le z)$. $S(\bar{X})$ in the handwriting is the standard deviation of $\bar{X}$.
- "Example-4" is used twice (slides 46 and 51), and four examples have no number (slides 48, 60, 61,
  62).
- Headers and footers are left out.

## Mistakes found on the slides

| Slide | What it says | What it should be |
| --- | --- | --- |
| 16 | the wage 827 | 820, going by samples 1 and 5 and by the total on slide 19 |
| 17 | the last wage of sample 2 is 3280 | 3240: it is in the population, and it gives the mean on slide 19 |
| 24 | one pair (59, 54); one mean 59 | (69, 54); the mean of (68, 54) is 61 |
| 38 | $q_2 = 1 - p$ | $q_2 = 1 - p_2$ |
| 51 | $\sqrt{0.5 \times 0.5/120}$; ink calls p the sample proportion | $\sqrt{0.6 \times 0.4/120}$; p is the population proportion |
| 55 | $\alpha$ is the area at one tail end | $\alpha$ is both tails together, $\alpha/2$ is each one |
| 61 | upper limit $\bar{x} - z \ldots$ | $\bar{x} + z \ldots$ |

## Slide 1: Introduction to Statistical Methods

Title slide, "ISM Team". Picture: a drawing of a clock tower and the BITS Pilani crest.

## Slide 2: Contact Session 7, Sampling Distribution

From the course plan:

| Session | Topics | Books |
| --- | --- | --- |
| CS - 7 | Sampling: random sampling and Stratified sampling, Sampling distribution: Central Limit theorem, Estimation: Interval Estimation, Confidence level | T1 & T2 |
| HW | Problems on Interval estimation | T1 & T2 |

(A third row, "Lab", is cut off.)

Ink: a picture of the whole idea. A red blob "Population" with "True value" inside it. A green arrow
goes from it to a smaller blob "Sample", labelled "Estimate (Approximate)". A purple arrow goes back
from the sample to the population: "Generalization". Note: "If sample are selected as
'representative' of population a close approximation possible."

## Slide 3: Agenda

- Random Sampling
- Sampling Distribution and Central Limit Theorem,
- Point Estimation
- Interval Estimation
- Confidence Interval

## Slide 4: Population and Sample

- **POPULATION** (Big data or Huge or Massive data). A population is the aggregate of facts (Data).
  It is the set of all elements of interest for a specific Aim and Objectives. The process of
  conducting a survey to collect data for the entire population is called a census.
- **SAMPLE** (Small data). A sample is a subset of the population. The process of conducting a survey
  to collect data for a sample is called a sample survey.

## Slide 5: Basic Terminology

- Statistics uses data from a **sample** to make **estimates** and
- Testing of hypotheses about the characteristics of a population in the point of view of minimising
  the resources (Money, Manpower, Material and Time: **3MT**).
- This process of Statistics is called **Inferential statistics**.

## Slide 6: Parameter and Statistic (parameter)

**Parameter:**

- It is population constants, whose values generally unknown
- The various statistical characteristics or constants of a population are: Population Mean ($\mu$),
  Population Variance ($\sigma^2$), Population Proportion (P), Population Correlation Coefficient
  ($\rho$) etc.
- Example: Binomial distribution (n, p); Poisson distribution ($\lambda$); Normal distribution
  ($\mu, \sigma^2$)

## Slide 7: Parameter and Statistic (statistic)

- **Statistic:** A function of sample observations
- Example: Sample mean ($\bar{x}$), Sample variance ($S^2$), Sample proportion (P) etc.
- A **Statistic** also called an **Estimator** is used to estimate its corresponding **Parameter**.
  The numerical value is called estimate
- A statistic computed for different random samples forms a random variable and its distribution is
  called **Sampling distribution**.

Ink: $X = (x_1, x_2, \ldots, x_n)$, $\bar{X} = \frac{\sum x}{n}$.

## Slide 8: Sampling

- Sampling is a process of selecting samples from a well-defined **target** populations. A target
  population is a population characteristic in which the Analyst is interested. For instance, the
  coping problem of all adolescents with elders.
- If the representative samples are selected from the well-defined target population which are also
  consistent and accurate, then the estimates obtained from such samples help in better
  generalization of the unknown parameters. This process is known as Inferential Statistics which
  forms a good scientific decision-making tool.

## Slide 9: Reasons for Sampling

Most often the population under study may be either unknown or infinite. Collecting data from such
population is not feasible. Further, even if the population is countably finite, the resources
required to collect data may be huge. Hence, by selecting representative samples from the target
population, not only the resources can be minimized but also a close estimation of parameters can be
made.

## Slide 10: Continued (advantages)

Collecting data from samples instead of population offers several Advantages:

1. The sample can save money.
2. The sample can save time.
3. For given resources, the sample can broaden the scope of the study.

## Slide 11: Methods of Selection of Sample (two families)

The data obtained from the samples are the observable data:

**Observed data = Truth + Bias + Random error**

Picture: a tree. "Sample design" splits into:

- **Probability sampling**: Procedure that assures all the units in the population have some
  **probabilities known in advance** of being chosen in a sample
- **Non-probability sampling**: Procedures in which units in the sample are collected with no specific
  probability structure

## Slide 12: Methods for Selection of Sample (the list)

| Probability sampling | Non-Probability sampling |
| --- | --- |
| Simple Random Sampling | Purposive / Judgement Sampling |
| Systematic Random Sampling | Convenience Sampling |
| Multistage Random Sampling | Quota Sampling |
| Stratified Random Sampling | Snowball Sampling |

## Slide 13: Methods of Selection of Sample (simple and systematic)

The requirement for **simple random sampling** is

- Homogeneous and finite target population
- Samples are selected unit by unit with equal probability

The requirement for **systematic random sampling** is

- Sampling frame (Listing of sampling units from finite population)
- All units must be arranged in a systematic order (The order may be w.r.t alphabets, date of births,
  Adhaar numbers, telephone numbers.. etc)
- Only the first unit is selected at random for the sample
- Remaining units are selected at a regular interval of k ($k = N/n$)

Ink: "Sampling interval $k = \frac{N}{n}$". Example: if $N = 900$, $n = 100$, then
$k = \frac{900}{100} = 9$. Pick a start from 1 to 9 (circled), say 5 (circled); the sample is units
5, 14, 23, 32, ...

Checked: right. The 100th unit is $5 + 99 \times 9 = 896$, inside 900.

## Slide 14: Stratified Random Sampling

The requirement for Stratified random sampling is

- Heterogeneous target population
- Divide the heterogeneous target population into different stratum by ensuring homogeneity within
  each stratum
- Use simple random sampling within each stratum to select samples proportional to population size
- For example, if there are three stratum with respective population sizes 2000, 6000, and 1000. The
  sample size is 1500, then with probability proportional to population size (PPPS) the respective
  samples are 333, 1000 and 167. (eg., $2000 \times 1500/9000 = 333$)
- Obtain the estimates from each stratum and compute an estimate by weighted average.

Checked: right (333.3, 1000, 166.7; they add to 1500).

## Slide 15: Sampling Error

- which occurs when the sample is not a representative of the population.
- Improper sampling techniques used for selecting the samples.
- Sampling error is proportionate to sampling variation.

## Slide 16: Sampling Variation (a population of 100 wages)

Population of Wages of employees of an organization:

| | | | | | | | | | |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1861 | 2495 | 1000 | 2497 | 1865 | 791 | 2090 | 2637 | 1327 | 1678 |
| 1680 | 2858 | 795 | 2495 | 2496 | 2501 | 1160 | 1480 | 1860 | 2490 |
| 2090 | 2840 | 2490 | 2640 | 659 | 827 | 2646 | 2638 | 2643 | 868 |
| 1327 | 1866 | 1861 | 2486 | 2865 | 3011 | 2494 | 1489 | 1865 | 2855 |
| 2840 | 2499 | 2093 | 2660 | 1165 | 2600 | 2085 | 2640 | 2998 | 1861 |
| 2956 | 2495 | 2865 | 1865 | 3000 | 3019 | 1670 | 2858 | 2642 | 1680 |
| 3038 | 3000 | 1313 | 596 | 656 | 3240 | 590 | 2501 | 2485 | 3015 |
| 2092 | 1679 | 3024 | 2497 | 2825 | 2630 | 2070 | 2900 | 1861 | 2636 |
| 2495 | 2637 | 2497 | 1159 | 2640 | 3050 | 870 | 2896 | 2500 | 2638 |
| 926 | 2860 | 1481 | 875 | 2482 | 1860 | 2086 | 934 | 3200 | 2490 |

Ink: 590 and 3200 circled.

Checked: 590 is the lowest wage, but 3240 (same row as 590) is the highest, not 3200. The mean of
this table is 2162.31; slide 19 has 2162.24. The gap is 7 in the total, so 827 is most likely 820,
the value used in samples 1 and 5.

## Slide 17: Selecting Samples of Different Sizes

- Sample 1: 3000, 2486, 820, 1678, 2070, 2638, 2490, 1865, 1000, 2090, 596, 3200
- Sample 2: 2840, 2858, 3000, 2490, 2998, 3050, 2070, 2896, 3200, 2490, 3280
- Sample 3: 2858, 3240, 2497, 2865, 656, 2093, 934, 1861, 868, 795
- Sample 4: 2086, 1000, 2497, 596, 656, 875, 2085, 934, 1313
- Sample 5: 820, 1313, 3000, 2640, 596, 2640, 2600, 2495, 934, 2500

Checked: 3280 in sample 2 is not in the population. With 3240 the mean and SD come out as slide 19
has them.

## Slide 18: Continued (samples 6 to 10)

- Sample 6: 2840, 2499, 1327, 1861, 2495, 3024, 3038, 2497
- Sample 7: 2858, 2490, 868, 1670, 1480, 2643, 1480, 1680, 2085, 2490
- Sample 8: 2495, 2858, 1861, 2092, 2499, 3000, 2660, 1000, 1679, 926, 2660
- Sample 9: 795, 791, 3200, 2085, 2638, 2497, 2486, 1159, 2640
- Sample 10: 3019, 3240, 3200, 3050, 3000, 3015, 2900, 2896, 2998

## Slide 19: Calculation of Mean and Variance

| Sample No. | Sample size | Mean | SD | Variance |
| --- | --- | --- | --- | --- |
| 1 | 12 | 1994.42 | 843.23 | 711036.83 |
| 2 | 11 | 2830.18 | 349.94 | 122458.00 |
| 3 | 10 | 1866.70 | 988.57 | 977270.64 |
| 4 | 9 | 1338.00 | 704.36 | 496123.01 |
| 5 | 10 | 1953.80 | 920.44 | 847209.79 |
| 6 | 8 | 2447.63 | 590.64 | 348855.61 |
| 7 | 10 | 1974.40 | 638.05 | 407107.80 |
| 8 | 11 | 2157.27 | 715.1 | 511368.01 |
| 9 | 9 | 2032.33 | 891.53 | 794825.74 |
| 10 | 9 | 3035.33 | 117.4 | 13782.76 |
| **Overall** | **100** | **2162.24** | **732.26** | **536204.71** |

Ink: $\bar{x}_1$ and $s_1^2$ beside row 1, $\bar{x}_{10}$ and "$s_2^2$" (meant for $s_{10}^2$) beside
row 10. The means 2830.18, 1338.00 and 3035.33 circled in red, the overall mean 2162.24 in green: the
sample means land well above and well below the population mean.

Checked: all means and SDs are right (SDs divide by $n - 1$), with 3240 in sample 2. The variances are
the rounded SDs squared.

## Slide 20: Sampling Variation

- The term **"sampling variation"** refers to the fact that the sampling estimates vary from one
  sample to another forming a random variable.
- **Sampling variability** will **decrease** as the **sample size increases.**
- The samples must be randomly chosen. The size of the samples should be optimum (neither too small
  nor too large). The required optimum sample size are computed based on some statistical procedures
  like proportion, SD etc.

## Slide 21: Sampling Distribution Definition

- The probability distribution of a **statistic** (sample estimate) is called **sampling
  distribution**.
- The sampling distribution of a statistic depends on the distribution of the population, the size of
  the sample, and the method of sample selection

## Slide 22: Sampling Distribution of Mean $\bar{x}$

- The sample mean is one of the more common statistic used in the inferential statistics.
- The **distribution** of the values of the sample mean ($\bar{x}$) in repeated **samples** is called
  the **sampling distribution of $\bar{x}$**
- One way to examine the distribution possibilities is to take a population with a particular
  distribution, randomly select samples of a given size, compute the sample means, and attempt to
  determine how the means are distributed.

## Slide 23: Example (a population of 8 numbers)

- Suppose a small finite population consists of only $N = 8$ numbers: 54, 55, 59, 63, 64, 68, 69, 70
- Using an Excel-produced histogram, we can see the shape of the distribution of this population of
  data.
- Suppose we take all possible samples of size $n = 2$ from this population with replacement.

Picture: the histogram of the population.

| Values | 52.5 to 57.5 | 57.5 to 62.5 | 62.5 to 67.5 | 67.5 to 72.5 |
| --- | --- | --- | --- | --- |
| Frequency | 2 | 1 | 2 | 3 |

## Slide 24: Sample of Size 2 (all 64 samples and their means)

Left: the 64 pairs, from (54,54) to (70,70). Right: their means. Laid out here with the first number
of the pair down the side and the second along the top:

| | 54 | 55 | 59 | 63 | 64 | 68 | 69 | 70 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 54 | 54 | 54.5 | 56.5 | 58.5 | 59 | 61 | 61.5 | 62 |
| 55 | 54.5 | 55 | 57 | 59 | 59.5 | 61.5 | 62 | 62.5 |
| 59 | 56.5 | 57 | 59 | 61 | 61.5 | 63.5 | 64 | 64.5 |
| 63 | 58.5 | 59 | 61 | 63 | 63.5 | 65.5 | 66 | 66.5 |
| 64 | 59 | 59.5 | 61.5 | 63.5 | 64 | 66 | 66.5 | 67 |
| 68 | 59 [check: 61] | 61.5 | 63.5 | 65.5 | 66 | 68 | 68.5 | 69 |
| 69 | 61.5 | 62 | 64 | 66 | 66.5 | 68.5 | 69 | 69.5 |
| 70 | 62 | 62.5 | 64.5 | 66.5 | 67 | 69 | 69.5 | 70 |

Checked: every mean is right except the marked one. In the list of pairs, the first of the 69s is
printed (59,54) and should be (69,54).

## Slide 25: Sampling Distribution (histogram of the 64 means)

Again, using an Excel-produced histogram, we can see the shape of the distribution of these sample
means.

| Sample means | 53.75 to 56.25 | to 58.75 | to 61.25 | to 63.75 | to 66.25 | to 68.75 | to 71.25 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Frequency | 4 | 6 | 11 | 17 | 11 | 9 | 6 |

Checked: the bar heights were read off the picture and agree with a count from slide 24. (Not on the
slide: the population has mean 62.75 and SD 5.83. The 64 means also have mean 62.75, and SD
$5.83/\sqrt{2} = 4.12$.)

## Slide 26: Conclusion

- Observe that the shape of the histogram for sample means is quite unlike the shape of the histogram
  for the population.
- The sample means appear to "pile up" toward the middle of the distribution and "tail off" toward the
  extremes.
- As sample sizes become much larger, the sample mean distributions begin to approach a **Normal
  distribution** and the variation among the means decreases.

## Slide 27: Sampling Distribution Analysis

Sample Means from 90 Samples Ranging in Size from $n = 2$ to $n = 30$ from a Uniformly Distributed
Population with $a = 10$ and $b = 30$.

Picture: five histograms of 90 sample means each, for n = 2, 5, 10, 20, 30. All centre near 20. The
range of the axis shrinks as n grows: about 10 to 30 for n = 2, 10.75 to 28.25 for n = 5, 15 to 27 for
n = 10, 15 to 25 for n = 20, 16 to 24 for n = 30. The tallest bar grows from about 22 to about 50.

## Slide 28: Shapes of the Distributions of Sample Means

Picture: a grid. Rows are four population shapes, columns are the population and the distribution of
the sample mean for n = 2, 5 and 30.

| Population | n = 2 | n = 5 | n = 30 |
| --- | --- | --- | --- |
| Exponential (falling curve) | skewed hump | nearly a bell, slight skew | narrow bell |
| Uniform (flat) | triangle | bell | narrow bell |
| U-shaped | three bumps | bumps, highest in the middle | narrow bell |
| Normal | narrower normal | narrower still | narrow bell |

Ink: "Message: Irrespective of shape of the distn. as n → > 30 → Normal distn".

## Slide 29: Central Limit Theorem

- If samples of size n are drawn randomly from a population that has a mean of $\mu$ and a standard
  deviation of $\sigma$, the sample means, $\bar{x}$, are approximately normally distributed for
  sufficiently large sample sizes ($n \ge 30$) regardless of the shape of the population distribution.
- If the population is normally distributed, the sample means are normally distributed for any size
  sample.
- From mathematical expectation: $\mu_{\bar{x}} = \mu$ and
  $\sigma_{\bar{x}} = \frac{\sigma}{\sqrt{n}}$

## Slide 30: handwritten, the set-up

$X_1, X_2, \ldots, X_n$ are n random samples from a population with mean $\mu$ and variance
$\sigma^2$, where X's are independent and identically distributed (i.e. $E(X_i) = \mu$ and
$V(X_i) = \sigma^2$ for all $i = 1, 2, \ldots, n$).

Checked: these are the n observations of one sample, not n samples.

## Slide 31: handwritten, mean of the sample mean

$$\bar{X} = \frac{X_1 + X_2 + \cdots + X_n}{n}$$

$$E(\bar{X}) = \frac{1}{n} E[X_1 + X_2 + \cdots + X_n] = \frac{1}{n}[E(X_1) + E(X_2) + \cdots + E(X_n)]$$

But $E(X_i) = \mu$ for all $i = 1, 2, \ldots, n$, so

$$E(\bar{X}) = \frac{1}{n}[\mu + \mu + \cdots + \mu] = \frac{1}{n} \times n\mu, \qquad \boxed{E(\bar{X}) = \mu}$$

## Slide 32: handwritten, variance of the sample mean

$$V(\bar{X}) = V\left(\frac{1}{n}(X_1 + X_2 + \cdots + X_n)\right)$$

We know that $V(a) = 0$, but $V(aX) = a^2 V(X)$ (underlined), so

$$V(\bar{X}) = \frac{1}{n^2}[V(X_1) + V(X_2) + \cdots + V(X_n)]$$

Checked: right. Splitting the variance of the sum this way needs the X's to be independent.

## Slide 33: handwritten, variance finished

But $V(X_i) = \sigma^2$ for all $i = 1, 2, \ldots, n$, so

$$V(\bar{X}) = \frac{1}{n^2}[\sigma^2 + \sigma^2 + \cdots + \sigma^2] \;(n \text{ terms}) = \frac{1}{n^2} \times n\sigma^2$$

$$V(\bar{X}) = \frac{\sigma^2}{n} \quad \text{and} \quad S(\bar{X}) = \frac{\sigma}{\sqrt{n}}$$

## Slide 34: Z score for sample means

- The central limit theorem states that sample means are normally distributed regardless of the shape
  of the population for large samples and for any sample size with normally distributed populations.
- Thus, **sample means** can be **analyzed** by using **z scores**
- The formula to determine z scores for individual values from a normal distribution:
  $Z = \frac{X - \mu}{\sigma}$
- If sample means are normally distributed, the z score formula applied to sample means would be
  $Z = \frac{\bar{X} - \mu_{\bar{X}}}{\sigma_{\bar{X}}}$
- The standard deviation of the statistic of interest is $\sigma_{\bar{X}}$, sometimes referred to as
  the **standard error of the mean.**

## Slide 35: handwritten, summary

$X_1, X_2, \ldots, X_n$ are n iid rvs following Normal distn with mean '$\mu$' & Variance
'$\sigma^2$', then

$$E(\bar{X}) = \mu \quad \& \quad V(\bar{X}) = \frac{\sigma^2}{n} \quad \text{or} \quad S(\bar{X}) = \frac{\sigma}{\sqrt{n}}$$

## Slide 36: handwritten, Z-score for $\bar{X}$

$$Z = \frac{\bar{X} - E(\bar{X})}{\sqrt{V(\bar{X})}} = \frac{\bar{X} - \mu}{\left(\frac{\sigma}{\sqrt{n}}\right)} \sim N(0, 1)$$

$\left(\frac{\sigma}{\sqrt{n}}\right)$ is called Standard Error of Mean.

## Slide 37: handwritten, difference between SD and SE

- SD: Measure of spread of data on raw scores
- SE: Measure of spread of sample estimates like sample mean ($\bar{x}$) $= \frac{\sigma}{\sqrt{n}}$

## Slide 38: handwritten, other standard errors

$$SE(\text{proportion}) = \sqrt{\frac{pq}{n}}$$

$$SE(\bar{x}_1 - \bar{x}_2) = \sqrt{\frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2}}$$

$$SE(p_1 - p_2) = \sqrt{\frac{p_1 q_1}{n_1} + \frac{p_2 q_2}{n_2}}$$

where $q_1 = 1 - p_1$ & $q_2 = 1 - p$

Checked: right; the last subscript is missing ($q_2 = 1 - p_2$).

## Slide 39: handwritten, known or unknown variance

The SE of mean (or difference between means) are based on KNOWN POPULATION VARIANCE "$\sigma^2$". If
unknown, $\sigma^2$ to be replaced by '$S^2$' → Sample variance.

## Slide 40: Example-1 (age of vehicles)

The average age of a vehicle registered in the United States is 8 years, or 96 months. Assume the
standard deviation is 16 months. If a random sample of 36 vehicles is selected, find the probability
that the **mean** of their age is between 90 and 100 months.

Given: $\mu = 96$ months, & $\sigma = 16$, $n = 36 > 30 \to$ CLT

$$z = \frac{x - \mu}{\sigma}, \qquad z = \frac{\bar{x} - \mu_{\bar{x}}}{\sigma_{\bar{x}}} = \frac{\bar{x} - \mu}{\sigma/\sqrt{n}}$$

$$z = \frac{90 - 96}{16/\sqrt{36}} = -2.25, \qquad z = \frac{100 - 96}{16/\sqrt{36}} = 1.50$$

$$P(90 < \bar{x} < 100) = P(-2.25 < z < 1.5) = 0.9332 - 0.0122 = 0.9210$$

Picture: a bell centred at 96, shaded from 90 to 100.

Ink: an arrow from the formula: "(Earlier only $\sigma$ but now $\frac{\sigma}{\sqrt{n}}$ in
Z-score)".

Checked: right.

## Slide 41: Example-2 (tire store)

Suppose the mean expenditure per customer at a tire store is \$85.00, with a standard deviation of
\$9.00. If a random sample of 40 customers is taken, what is the probability that the sample average
expenditure per customer for this sample will be \$87.00 or more?

Because the sample size is greater than 30, the central limit theorem can be used, and the sample
means are normally distributed. $\mu = \$85$, $\sigma = \$9$.

$$z = \frac{\bar{x} - \mu}{\frac{\sigma}{\sqrt{n}}} = \frac{\$87.00 - \$85.00}{\frac{\$9.00}{\sqrt{40}}} = \frac{\$2.00}{\$1.42} = 1.41$$

(the last digit of 1.41 is cut off on the slide)

Picture: a bell with \$85.00 (z = 0) and \$87.00 (z = 1.41) marked, .4207 between them and .0793 to the
right, which is the answer: $P(\bar{x} \ge 87) = 0.0793$.

Checked: right.

## Slide 42: standard normal table, five decimals

"STANDARD NORMAL DISTRIBUTION: Table Values Represent AREA to the LEFT of the Z score." Only z from 0.0
to 2.4 is shown.

| z | .00 | .01 | .02 | .03 | .04 | .05 | .06 | .07 | .08 | .09 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 0.0 | .50000 | .50399 | .50798 | .51197 | .51595 | .51994 | .52392 | .52790 | .53188 | .53586 |
| 0.1 | .53983 | .54380 | .54776 | .55172 | .55567 | .55962 | .56356 | .56749 | .57142 | .57535 |
| 0.2 | .57926 | .58317 | .58706 | .59095 | .59483 | .59871 | .60257 | .60642 | .61026 | .61409 |
| 0.3 | .61791 | .62172 | .62552 | .62930 | .63307 | .63683 | .64058 | .64431 | .64803 | .65173 |
| 0.4 | .65542 | .65910 | .66276 | .66640 | .67003 | .67364 | .67724 | .68082 | .68439 | .68793 |
| 0.5 | .69146 | .69497 | .69847 | .70194 | .70540 | .70884 | .71226 | .71566 | .71904 | .72240 |
| 0.6 | .72575 | .72907 | .73237 | .73565 | .73891 | .74215 | .74537 | .74857 | .75175 | .75490 |
| 0.7 | .75804 | .76115 | .76424 | .76730 | .77035 | .77337 | .77637 | .77935 | .78230 | .78524 |
| 0.8 | .78814 | .79103 | .79389 | .79673 | .79955 | .80234 | .80511 | .80785 | .81057 | .81327 |
| 0.9 | .81594 | .81859 | .82121 | .82381 | .82639 | .82894 | .83147 | .83398 | .83646 | .83891 |
| 1.0 | .84134 | .84375 | .84614 | .84849 | .85083 | .85314 | .85543 | .85769 | .85993 | .86214 |
| 1.1 | .86433 | .86650 | .86864 | .87076 | .87286 | .87493 | .87698 | .87900 | .88100 | .88298 |
| 1.2 | .88493 | .88686 | .88877 | .89065 | .89251 | .89435 | .89617 | .89796 | .89973 | .90147 |
| 1.3 | .90320 | .90490 | .90658 | .90824 | .90988 | .91149 | .91309 | .91466 | .91621 | .91774 |
| 1.4 | .91924 | .92073 | .92220 | .92364 | .92507 | .92647 | .92785 | .92922 | .93056 | .93189 |
| 1.5 | .93319 | .93448 | .93574 | .93699 | .93822 | .93943 | .94062 | .94179 | .94295 | .94408 |
| 1.6 | .94520 | .94630 | .94738 | .94845 | .94950 | .95053 | .95154 | .95254 | .95352 | .95449 |
| 1.7 | .95543 | .95637 | .95728 | .95818 | .95907 | .95994 | .96080 | .96164 | .96246 | .96327 |
| 1.8 | .96407 | .96485 | .96562 | .96638 | .96712 | .96784 | .96856 | .96926 | .96995 | .97062 |
| 1.9 | .97128 | .97193 | .97257 | .97320 | .97381 | .97441 | .97500 | .97558 | .97615 | .97670 |
| 2.0 | .97725 | .97778 | .97831 | .97882 | .97932 | .97982 | .98030 | .98077 | .98124 | .98169 |
| 2.1 | .98214 | .98257 | .98300 | .98341 | .98382 | .98422 | .98461 | .98500 | .98537 | .98574 |
| 2.2 | .98610 | .98645 | .98679 | .98713 | .98745 | .98778 | .98809 | .98840 | .98870 | .98899 |
| 2.3 | .98928 | .98956 | .98983 | .99010 | .99036 | .99061 | .99086 | .99111 | .99134 | .99158 |
| 2.4 | .99180 | .99202 | .99224 | .99245 | .99266 | .99286 | .99305 | .99324 | .99343 | .99361 |

Checked: all entries agree with computed values.

## Slide 43: Example-3 (shoppers per hour)

Suppose that during any hour in a large department store, the average number of shoppers is 448, with a
standard deviation of 21 shoppers. What is the probability that a random sample of 49 different shopping
hours will yield a sample mean between 441 and 446 shoppers?

For this problem, $\mu = 448$, $\sigma = 21$, and $n = 49$. The problem is to determine
$P(441 \le \bar{x} \le 446)$.

$$z_1 = \frac{441 - 448}{21/\sqrt{49}} = \frac{-7}{3} = -2.33, \qquad z_2 = \frac{446 - 448}{21/\sqrt{49}} = \frac{-2}{3} = -0.67$$

$$P(-2.33 < z < -0.67) = P(0.67 < z < 2.33) = F(2.33) - F(0.67) = 0.9901 - 0.74851 = 0.24159$$

Checked: right (0.2415 with five-decimal values).

## Slide 44: Finite Population Sampling

- The earlier example was based on the assumption that the population was infinitely or extremely large.
- In cases of a finite population, *a statistical adjustment can be made to the z formula for sample
  means*. The adjustment is called the **finite correction factor** $\sqrt{\frac{N-n}{N-1}}$
- Following is the z formula for sample means when samples are drawn from finite populations.

$$z = \frac{\bar{x} - \mu}{\frac{\sigma}{\sqrt{n}}\sqrt{\frac{N-n}{N-1}}}$$

Ink: "finite population", "z formula" and "finite correction factor" underlined. The usual
$Z = \frac{\bar{x} - \mu}{\sigma/\sqrt{n}}$ circled, with an arrow to "Based on fcf":
$Z = \frac{\bar{x} - \mu}{(\sigma/\sqrt{n}) \times \left(\sqrt{\frac{N-n}{N-1}}\right)}$.

## Slide 45: Note about Finite Population

- As the size of the finite population becomes larger in relation to sample size, the finite correction
  factor approaches 1.
- In theory, whenever researchers are working with a finite population, they can use the finite
  correction factor.
- A rough rule of thumb for many researchers is that, if the sample size is **less** than **5%** of the
  finite population size or **$n/N < 0.05$**, the finite correction factor does **not** significantly
  modify the solution.

## Slide 46: Example-4 (age of employees, finite population)

A production company's 350 hourly employees average 37.6 years of age, with a standard deviation of 8.3
years. If a random sample of 45 hourly employees is taken, what is the probability that the sample will
have an average age of less than 40 years?

The population mean is 37.6, with a population standard deviation of 8.3. The sample size is 45, but it
is being drawn from a finite population of 350; that is, $n = 45$ and $N = 350$. The sample mean under
consideration is 40. Using the z formula with the finite correction factor gives

$$z = \frac{\bar{x} - \mu}{\frac{\sigma}{\sqrt{n}}\sqrt{\frac{N-n}{N-1}}} = \frac{40 - 37.6}{\frac{8.3}{\sqrt{45}}\sqrt{\frac{350-45}{350-1}}} = \frac{2.4}{1.157} = 2.07$$

Thus, $P(z < 2.07) = 0.9808$ is the required probability.

Picture: a bell with 37.6 (z = 0) and 40 (z = 2.07) marked.

Ink: $\mu$ written over 37.6, $\sigma$ under 8.3, 350 and 40 underlined.

Checked: right. Here $n/N = 12.9\%$, so the correction matters: without it z would be 1.94.

## Slide 47: Sampling Distribution of Sample Proportion

If research results in **countable** items such as how many elements satisfy a certain property or
characteristic, the **sample proportion** is often the statistic of choice.

$$\hat{p} = \frac{x}{n}$$

where x = number of items in a sample that have the characteristic, n = number of items in the sample.

## Slide 48: Example (union members)

In a sample of 100 factory workers, 30 workers might belong to a union. The value of sample proportion
for this characteristic, union membership, is $30/100 = 0.30$.

## Slide 49: Central Limit Theorem for Sample Proportion

- The central limit theorem applies to sample proportions is that the normal distribution approximates
  the shape of the distribution of sample proportions **if $n \cdot p > 15$ and $n \cdot q > 15$ (p is
  the population proportion and $q = 1 - p$).**
- The mean of sample proportions for all samples of size n randomly drawn from a population is **p** (the
  population proportion) and
- the standard deviation of sample proportions (sometimes referred to as the **standard error of the
  proportion**) is given by

| Finite Population | Infinite Population |
| --- | --- |
| $\sigma_{\bar{p}} = \sqrt{\frac{N-n}{N-1}}\sqrt{\frac{p(1-p)}{n}}$ | $\sigma_{\bar{p}} = \sqrt{\frac{p(1-p)}{n}}$ |

Ink: $X \sim B(n, p)$, $E(X) = np$, $V(X) = npq$; below a line, $E(\hat{p}) = p$,
$V(\hat{p}) = \frac{pq}{n}$.

Checked: right. $\hat{p} = X/n$, so $V(\hat{p}) = npq/n^2 = pq/n$.

## Slide 50: Z Formula for Sample Proportion

For $n \cdot p > 15$ and $n \cdot q > 15$

$$Z = \frac{\hat{p} - P}{\sqrt{\frac{pq}{n}}}$$

where P = Population proportion, $\hat{p}$ = Sample proportion, $q = 1 - p$, n = Sample size.

## Slide 51: Example-4, second one (patients cured)

Suppose 60% of cancer patient are cured by new drug. What is the probability that a random sample of size
120 patients 50% or more will cured by new drug?

Here $p = 0.6$, $\hat{P} = 0.5$, $n = 120$, $q = 0.4$

$$Z = \frac{\hat{p} - P}{\sqrt{\frac{pq}{n}}} = \frac{0.5 - 0.6}{\sqrt{\frac{0.5 * 0.5}{120}}} = -2.24$$

$$P(z > -2.24) = 1 - P(z < -2.24) = 1 - 0.0125 = 0.9875$$

Ink: a green hat added over P in the numerator; a tick at the answer. At the right: "p = Sample
proportion = 0.6, $q = 1 - p = 0.4$, $\hat{p}$ = Estimated proportion", and
$Z = \frac{p - \hat{p}}{\sqrt{pq/n}}$.

Checked: the answer 0.9875 is right, with three slips on the way.

- Under the root it should be $0.6 \times 0.4$: $\sqrt{0.24/120} = 0.0447$ and
  $-0.1/0.0447 = -2.24$. With the printed $0.5 \times 0.5$, z would be $-2.19$.
- $p = 0.6$ is the population proportion (slide 50), not the sample proportion.
- The handwritten $p - \hat{p}$ has the sign turned round: it gives $+2.24$. The formula on slide 50,
  $\hat{p} - P$, is the one to use.

## Slide 52: Statistical Inference

Three forms of statistical inference:

- Point estimation
- Interval estimation
- Hypothesis testing

## Slide 53: Point Estimate

- A **point estimate** is a statistic taken from a sample that is used to estimate a population
  parameter.
- A point estimate is only as good as the representativeness of its sample.
- If other random samples are taken from the population, the point estimates derived from those samples
  are likely to vary.

## Slide 54: Terminology and Notations

| Statistical measure | Sample estimates | Population parameter |
| --- | --- | --- |
| Mean | $\bar{x}$ | $\mu$ |
| Variance | $s^2$ | $\sigma^2$ |
| Proportion | $\bar{p}$ | P |
| Correlation | r | $\rho$ |

An arrow goes from each estimate to its parameter.

## Slide 55: Confidence Interval

- Computation of $100(1 - \alpha)\%$ confidence interval is the most common way of finding the interval
  estimate, where $\alpha$ is the probability of type I error. $\alpha$ is also called area under curve
  at one of the tail-end of normal distribution. $\frac{\alpha}{2}$ is the area under normal curve at
  both the tail-ends.
- Most commonly used confidence level close to 1, are 0.95 (95%) or 0.99 (99%).

Checked: the wording about tails is loose. For a confidence interval $\alpha$ is the area of the two
tails together and $\alpha/2$ is the area of each, as the next slide draws it.

## Slide 56: Graphical Representation of Confidence Interval

Picture: a bell centred at 0. The middle part, from $-z_{\alpha/2}$ to $z_{\alpha/2}$, is labelled
"$1 - \alpha$ Confidence". Each tail is shaded and labelled $\alpha/2$. The area from 0 to
$z_{\alpha/2}$ is $(.5000 - \alpha/2)$. "$\alpha$ = shaded area".

## Slide 57: $\alpha$ in Confidence Intervals

Standard normal variable value $z_{\alpha/2}$ (table value), by level of significance $\alpha$:

| | 1% = 0.01 | 5% = 0.05 | 10% = 0.1 |
| --- | --- | --- | --- |
| $\alpha/2$ | $0.01/2 = 0.005$ | $0.05/2 = 0.025$ | $0.1/2 = 0.05$ |
| $F(z_{\alpha/2}) = P(Z \le z_{\alpha/2}) = 1 - \alpha/2$ | $P(Z \le 2.58) = 0.995$ | $P(Z \le 1.96) = 0.975$ | $P(Z \le 1.645) = 0.95$ |
| then $z_{\alpha/2}$ | 2.58 | 1.96 | 1.645 |

## Slide 58: Confidence Interval For Mean

The $100(1 - \alpha)\%$ confidence interval for mean is

$$\text{Sample estimate} \pm Z_{\alpha/2}\, SE(\text{estimate})$$

Based on Standard normal distribution $100(1 - \alpha)\%$ CI for $\mu$ is

$$\bar{x} \pm Z_{\alpha/2}\, SE(\bar{x})$$

For $\alpha = 0.05$, $Z_{\alpha/2} = 1.96$. For $\alpha = 0.01$, $Z_{\alpha/2} = 2.58$.

## Slide 59: Confidence Interval for Difference of Mean of Two Populations

The $100(1 - \alpha)\%$ confidence interval for difference in means of two populations is

$$\text{Difference in estimates} \pm Z_{\frac{\alpha}{2}}\, SE(\text{Difference in estimates})$$

Based on Standard normal distribution $100(1 - \alpha)\%$ CI is

$$(\bar{X}_1 - \bar{X}_2) \pm Z_{\frac{\alpha}{2}}\, SE(\bar{X}_1 - \bar{X}_2), \qquad SE(\bar{x}_1 - \bar{x}_2) = \sqrt{\frac{S_1^2}{n_1} + \frac{S_2^2}{n_2}}$$

For $\alpha = 0.05$, $Z_{\alpha/2} = 1.96$. For $\alpha = 0.01$, $Z_{\alpha/2} = 2.58$.

(No worked example of this one in the deck.)

## Slide 60: Example (cellular telephone company)

In the cellular telephone company, problem of estimating the population mean number of minutes called per
residential user per month, from the sample of 85 bills it was determined that the sample mean is 510
minutes. Suppose past history and similar studies indicate that the population standard deviation is 46
minutes. Determine a 95% confidence interval.

With $\bar{x} = 510$, $\sigma = 46$, $n = 85$, and $z = 1.96$, the researcher estimates the average call
length by including the value of z in formula 8.1 (a number from the textbook this came from):

$$510 - 1.96\frac{46}{\sqrt{85}} \le \mu \le 510 + 1.96\frac{46}{\sqrt{85}}$$

$$510 - 9.78 \le \mu \le 510 + 9.78$$

$$500.22 \le \mu \le 519.78$$

Checked: right.

## Slide 61: Example (age of engineers, finite population)

A study is conducted in a company that employs 800 engineers. A random sample of 50 engineers reveals that
the average sample age is 34.3 years. Historically, the population standard deviation of the age of the
company's engineers is approximately 8 years. Construct a 98% confidence interval to estimate the average
age of all the engineers in this company.

- This problem has a finite population. The sample size, 50, is greater than 5% of the population, so the
  finite correction factor may be helpful.
- In this case $N = 800$, $n = 50$, $\bar{x} = 34.3$ and $\sigma = 8$
- The z value for a 98% confidence interval is 2.33

$$\bar{x} - z_{\alpha/2}\frac{\sigma}{\sqrt{n}}\sqrt{\frac{N-n}{N-1}} \le \mu \le \bar{x} - z_{\alpha/2}\frac{\sigma}{\sqrt{n}}\sqrt{\frac{N-n}{N-1}}$$

$$34.30 - 2.33\frac{8}{\sqrt{50}}\sqrt{\frac{800-50}{800-1}} \le \mu \le 34.30 + 2.33\frac{8}{\sqrt{50}}\sqrt{\frac{800-50}{800-1}}$$

$$34.30 - 2.33\frac{8}{\sqrt{50}}\sqrt{\frac{750}{799}} \le \mu \le 34.30 + 2.33\frac{8}{\sqrt{50}}\sqrt{\frac{750}{799}}$$

$$34.30 - 2.55 \le \mu \le 34.30 + 2.55$$

$$31.75 \le \mu \le 36.85$$

Checked: the numbers are right. In the first line the right side should have a plus. ($50/800 = 6.25\%$.
Without the correction the margin would be 2.64.)

## Slide 62: Example (companies trading with India)

A survey was taken of U.S. companies that do business with firms in India. One of the questions on the
survey was: Approximately how many years has your company been trading with firms in India? A random sample
of 44 responses to this question yielded a mean of 10.455 years. Suppose the population standard deviation
for this question is 7.7 years. Using this information, construct a 90% confidence interval for the mean
number of years that a company has been trading in India for the population of U.S. companies trading with
firms in India.

## Slide 63: Solution (companies trading with India)

Here, $n = 44$, $\bar{x} = 10.455$ and $\sigma = 7.7$. To determine the value of $z_{\alpha/2}$, divide the
90% confidence in half, or take $.5000 - \alpha/2 = .5000 - .0500 = 0.45$ where $\alpha = 10\%$. Z table
yields a z value of 1.645 for the area of .45. The confidence interval is

$$\bar{x} - z\frac{\sigma}{\sqrt{n}} \le \mu \le \bar{x} + z\frac{\sigma}{\sqrt{n}}$$

$$10.455 - 1.645\left(\frac{7.7}{\sqrt{44}}\right) \le \mu \le 10.455 + 1.645\left(\frac{7.7}{\sqrt{44}}\right)$$

$$10.455 - 1.910 \le \mu \le 10.455 + 1.910$$

$$8.545 \le \mu \le 12.365$$

(The slide prints x for $\bar{x}$ in the formula.)

Checked: right.

## Slide 64: Practice Problem-1 (dinner at a restaurant)

In an effort to estimate the mean amount spent per customer for dinner at a major Atlanta restaurant, data
were collected for a sample of 49 customers. Assume a population standard deviation of \$5. a. At 95%
confidence, what is the margin of error? b. If the sample mean is \$24.80, what is the 95% confidence
interval for the population mean?

- a. $1.96\,\sigma/\sqrt{n} = 1.96(5/\sqrt{49}) = 1.40$
- b. $24.80 \pm 1.40$; 23.40 to 26.20

Checked: right.

## Slide 65: Practice Problem-2 (bank teller)

The amount of time a bank teller spends with each customer has a population mean of 3.10 minutes and
population standard deviation of 0.40 minute. If you select a random sample of 16 customers,

- a. what is the probability that the mean time spent per customer is at least 3 minutes?
- b. there is an 85% chance that the sample mean is less than how many minutes?
- c. If you select a random sample of 64 customers, there is an 85% chance that the sample mean is less than
  how many minutes?

Solution:

- (a) $P(\bar{X} > 3) = P(Z > -1.00) = 1.0 - 0.1587 = 0.8413$
- (b) $P(Z < 1.04) = 0.85$, $\bar{X} = 3.10 + 1.04(0.1) = 3.204$
- (c) $P(Z < 1.04) = 0.85$, $\bar{X} = 3.10 + 1.04(0.05) = 3.152$

Checked: right ($0.40/\sqrt{16} = 0.1$, $0.40/\sqrt{64} = 0.05$). With only 16 customers, (a) and (b) need
the times themselves to be roughly normal.

## Slide 66: Practice Problem-3 (election night)

A political pollster is conducting an analysis of sample results in order to make predictions on election
night. Assuming a two-candidate election, if a specific candidate receives at least 55% of the vote in the
sample, then that candidate will be forecast as the winner of the election. If you select a random sample of
100 voters, what is the probability that a candidate will be forecast as the winner when

- a. the true percentage of her vote is 50.1%?
- b. the true percentage of her vote is 60%?
- c. the true percentage of her vote is 49% (and she will lose the election)?
- d. If the sample size is increased to 400, what are your answers to (a) through (c)?

## Slide 67: Solution (Practice Problem-3)

Here $\pi$ is the population proportion and p the sample proportion.

- (a) $\pi = 0.501$, $\sigma_P = \sqrt{\frac{\pi(1-\pi)}{n}} = \sqrt{\frac{0.501(1 - 0.501)}{100}} = 0.05$.
  $P(p > 0.55) = P(Z > 0.98) = 1.0 - 0.8365 = 0.1635$
- (b) $\pi = 0.60$, $\sigma_P = \sqrt{\frac{0.6(1 - 0.6)}{100}} = 0.04899$.
  $P(p > 0.55) = P(Z > -1.021) = 1.0 - 0.1539 = 0.8461$
- (c) $\pi = 0.49$, $\sigma_P = \sqrt{\frac{0.49(1 - 0.49)}{100}} = 0.05$.
  $P(p > 0.55) = P(Z > 1.20) = 1.0 - 0.8849 = 0.1151$
- (d) Increasing the sample size by a factor of 4 decreases the standard error by a factor of 2.

Checked: right. The slide gives no numbers for (d). With $n = 400$: (a) $z = 1.96$, 0.0250; (b)
$z = -2.04$, 0.9793; (c) $z = 2.40$, 0.0082.

## Slide 68: Practice Problem-4 (bounced cheque fee)

The following data represent the bounced cheque fee, in dollars, charged by a sample of 23 banks for
direct-deposit customers who maintain a \$100 balance:

26, 28, 20, 20, 21, 22, 25, 25, 18, 25, 15, 20, 18, 20, 25, 25, 22, 30, 30, 30, 15, 20, 29

- a. Construct a 95% confidence interval for the population mean bounced cheque fee.
- b. Interpret the interval constructed in (a)

Solution:

- (a) \$21.01 to \$24.99.
- (b) You can be 95% confident that the population mean bounced-cheque fee is between \$21.01 and \$24.99

Checked: right, but only with the t-distribution, which the slide does not say. $\sigma$ is unknown and
$n = 23 < 30$: $\bar{x} = 23$, $s = 4.602$, $t_{0.025, 22} = 2.0739$, margin
$2.0739 \times 4.602/\sqrt{23} = 1.99$. With $z = 1.96$ the margin would be 1.88.

## Slide 69: Practice Problem-5 (sample size)

A survey is planned to determine the mean annual family medical expenses of employees of a large company.
The management of the company wishes to be 95% confident that the sample mean is correct to within \$50 of the
population mean annual family medical expenses. A previous study indicates that the standard deviation is
approximately \$400.

- a. How large a sample size is necessary?
- b. If management wants to be correct to within \$25, what sample size is necessary?

$$\text{(a)}\quad n = \frac{Z^2\sigma^2}{e^2} = \frac{(1.96^2)(400^2)}{50^2} = 245.86 \quad \text{Use } n = 246.$$

$$\text{(b)}\quad n = \frac{Z^2\sigma^2}{e^2} = \frac{(1.96^2)(400^2)}{25^2} = 983.41 \quad \text{Use } n = 984.$$

Checked: (b) is 983.45, not 983.41; the answer 984 stands. Always round up.

## Slide 70: Glossary

Population, Sample, Random sampling, Stratified sampling, Parameter, Statistics, Sampling distribution, Point
estimate, Interval estimation, Confidence level, Confidence interval.

## Slide 71: Thank You!

Closing slide.
