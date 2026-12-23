# Slides: ISM lecture 8 (2026-12-19), read off the recording

No deck was shared for this week. This file was **read off the recording**
(`week-08/video.mp4`): one frame every 20 seconds, then every 6 seconds to catch slides
that were only flipped through, near-identical frames dropped by script, and each distinct
slide looked at in its last frame before it changed, so that the ink is complete.

Notes on this copy:

- **The deck is last week's.** The file on screen is "ISM_Session 7". The same deck is in
  the repository as `week-07/slides-annotated.pdf` (71 pages, exported 2026-12-20). Each
  slide below gives its page there as "PDF p. N". The **ink differs**: the ink below is what
  was written in this lecture; most of the ink in the PDF is not (it has handwritten
  derivations on p. 30 to 33 and 35 to 39 that were never shown in this lecture). Where a
  floating "Stop sharing" bar hid a few table cells on screen, they were filled in from the
  PDF text.
- Slides are numbered here in the order they first appear. These are not the deck's own
  numbers. "On screen" gives h:mm:ss, to within about 6 seconds; gaps of a few seconds
  while flipping between slides are not listed.
- Blank slides that the lecturer wrote on are called "Handwritten page A" to "E".
- Two different slides are titled "Example-4". They are told apart here by a note in brackets.
- The lecturer writes `x̄` for the sample mean, `P` for the population proportion and `p̂`
  for the sample proportion. The printed slides mix `p` and `P`.
- Every worked number was recomputed. Mistakes are under `Check:`.
- Common to all slides: a dark blue title bar and the college crest as a watermark. Not repeated.

## Slide 1: Sampling Variation (population of wages)

On screen: 0:02:12 to 0:02:36. PDF p. 16.

Population of Wages of employees of an organization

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

Ink: none.

## Slide 2: Selecting Samples of Different Sizes

On screen: 0:02:42 to 0:04:00, 0:04:42 to 0:08:30. PDF p. 17.

| Sample | Values |
| --- | --- |
| Sample 1 | 3000, 2486, 820, 1678, 2070, 2638, 2490, 1865, 1000, 2090, 596, 3200 |
| Sample 2 | 2840, 2858, 3000, 2490, 2998, 3050, 2070, 2896, 3200, 2490, 3280 |
| Sample 3 | 2858, 3240, 2497, 2865, 656, 2093, 934, 1861, 868, 795 |
| Sample 4 | 2086, 1000, 2497, 596, 656, 875, 2085, 934, 1313 |
| Sample 5 | 820, 1313, 3000, 2640, 596, 2640, 2600, 2495, 934, 2500 |

Ink: "- 1994.42" beside the first value of Sample 1, and under the row
$(3000-1994.42)^2 + (2486-1994.42)^2 + \dots + (3200-1994.42)^2$, the sum for the variance
of Sample 1 (to be divided by 11).

Check: the last value of Sample 2 is a misprint. 3280 is not in the population; 3240 is.
With 3240 the mean is 2830.18, as slide 4 prints; with 3280 it would be 2833.82.

## Slide 3: Continued (samples 6 to 10)

On screen: 0:03:06 and 0:04:36, a few seconds each. PDF p. 18.

| Sample | Values |
| --- | --- |
| Sample 6 | 2840, 2499, 1327, 1861, 2495, 3024, 3038, 2497 |
| Sample 7 | 2858, 2490, 868, 1670, 1480, 2643, 1480, 1680, 2085, 2490 |
| Sample 8 | 2495, 2858, 1861, 2092, 2499, 3000, 2660, 1000, 1679, 926, 2660 |
| Sample 9 | 795, 791, 3200, 2085, 2638, 2497, 2486, 1159, 2640 |
| Sample 10 | 3019, 3240, 3200, 3050, 3000, 3015, 2900, 2896, 2998 |

Ink: none.

## Slide 4: Calculation of Mean and Variance

On screen: 0:04:06 to 0:04:30, 0:08:36 to 0:12:12. PDF p. 19.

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
| Overall | 100 | 2162.24 | 732.26 | 536204.71 |

The "Overall" row is highlighted in yellow, with red numbers.

Ink: none.

Check: all ten means and SDs agree with slides 2 and 3 (taking 3240 in Sample 2). The SDs
use $n-1$. The printed variances are the rounded SDs squared, so they are off in the last
digits (Sample 1 is 711044.63 from the raw values). The ten sizes add to 99, not 100, so
"Overall 100" is the population, not the samples put together. From slide 1 the population
gives mean 2162.31 and SD 732.13 (dividing by $n-1$), a hair away from the printed values.

## Slide 5: Sampling Variation (definition)

On screen: 0:12:18 to 0:13:42. PDF p. 20.

- The term **"sampling variation"** refers to the fact that the sampling estimates vary
  from one sample to another forming a random variable.
- **Sampling variability** will **decrease** as the **sample size increases.**
- The samples must be randomly chosen. The size of the samples should be optimum (neither
  too small nor too large). The required optimum sample size are computed based on some
  statistical procedures like proportion, SD etc.

Ink: none.

## Slide 6: Sampling Distribution Definition

On screen: 0:13:48 to 0:16:54. PDF p. 21.

- The probability distribution of a **statistic** (sample estimate) is called **sampling
  distribution**.
- The sampling distribution of a statistic depends on the distribution of the population,
  the size of the sample, and the method of sample selection

Ink: "sample estimate" is struck out and "estimator" written above it, with "estimate" at
the side and an arrow. Below: "Population → Parameters", an arrow down to "Statistic", and
an arrow from that to "Samples".

## Slide 7: Sampling Distribution of Mean $\bar{x}$

On screen: 0:17:00 to 0:19:06. PDF p. 22.

- The sample mean is one of the more common statistic used in the inferential statistics.
- The **distribution** of the values of the sample mean ($\bar{x}$) in repeated **samples**
  is called the **sampling distribution of $\bar{x}$**
- One way to examine the distribution possibilities is to take a population with a
  particular distribution, randomly select samples of a given size, compute the sample
  means, and attempt to determine how the means are distributed.

Ink: none.

## Slide 8: Example (a population of 8 numbers)

On screen: 0:19:12 to 0:21:42, 0:22:54 to 0:24:36. PDF p. 23.

- Suppose a small finite population consists of only $N = 8$ numbers: 54, 55, 59, 63, 64,
  68, 69, 70
- Using an Excel-produced histogram, we can see the shape of the distribution of this
  population of data.
- Suppose we take all possible samples of size $n = 2$ from this population with replacement.

Picture: histogram of the population, "Values" against "Frequency".

| Values | 52.5 to 57.5 | 57.5 to 62.5 | 62.5 to 67.5 | 67.5 to 72.5 |
| --- | --- | --- | --- | --- |
| Frequency | 2 | 1 | 2 | 3 |

Ink: a tick on each of the eight numbers; "with replacement" underlined; the first eight
samples listed: (54,54), (54,55), (54,59), (54,63), (54,64), (54,68), (54,69), (54,70);
the first two circled. "64" written at the side: the number of samples.

Check: population mean 62.75, population SD 5.83 (not on the slide).

## Slide 9: Sample of Size 2

On screen: 0:21:48 to 0:22:48, 0:24:42 to 0:29:12, 0:44:06 to 0:44:30. PDF p. 24.

The result is the following pairs of data: the 64 ordered pairs (first, second), listed in
eight blocks of eight, one block for each first value 54, 55, 59, 63, 64, 68, 69, 70.

The means of each of these samples follow (rows: second value; columns: first value; the
table is symmetric, so the other way round reads the same):

| | 54 | 55 | 59 | 63 | 64 | 68 | 69 | 70 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **54** | 54 | 54.5 | 56.5 | 58.5 | 59 | 61 | 61.5 | 62 |
| **55** | 54.5 | 55 | 57 | 59 | 59.5 | 61.5 | 62 | 62.5 |
| **59** | 56.5 | 57 | 59 | 61 | 61.5 | 63.5 | 64 | 64.5 |
| **63** | 58.5 | 59 | 61 | 63 | 63.5 | 65.5 | 66 | 66.5 |
| **64** | 59 | 59.5 | 61.5 | 63.5 | 64 | 66 | 66.5 | 67 |
| **68** | 61 | 61.5 | 63.5 | 65.5 | 66 | 68 | 68.5 | 69 |
| **69** | 61.5 | 62 | 64 | 66 | 66.5 | 68.5 | 69 | 69.5 |
| **70** | 62 | 62.5 | 64.5 | 66.5 | 67 | 69 | 69.5 | 70 |

The slide has no row or column labels (added here); a student said it was hard to match
means to pairs.

Ink: none.

Check: two misprints on the slide, put right above or here. The mean of (68,54) is printed
as 59; it is 61. In the list of pairs the block for 69 starts with (59,54); it should be
(69,54). The 64 means average 62.75, equal to the population mean, and their SD is
$4.12 = 5.83/\sqrt{2}$, as the central limit theorem slide says they should be.

## Slide 10: Sampling Distribution (histogram of the 64 means)

On screen: 0:29:18 to 0:31:36, 0:44:36. PDF p. 25.

- Again, using an Excel-produced histogram, we can see the shape of the distribution of
  these sample means.

Picture: histogram, "Sample Means" against "Frequency". It rises to one peak in the middle
and falls away on both sides.

| Sample means | 53.75 to 56.25 | 56.25 to 58.75 | 58.75 to 61.25 | 61.25 to 63.75 | 63.75 to 66.25 | 66.25 to 68.75 | 68.75 to 71.25 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Frequency | 4 | 6 | 11 | 17 | 11 | 9 | 6 |

(The slide draws bars only. The counts were computed from slide 9 and agree with the bars.)

Ink: a small bell curve on axes at the top right, labelled "Normal dn" (distribution).

## Slide 11: Conclusion

On screen: 0:31:42 to 0:32:12. PDF p. 26.

- Observe that the shape of the histogram for sample means is quite unlike the shape of
  the histogram for the population.
- The sample means appear to "pile up" toward the middle of the distribution and "tail
  off" toward the extremes.
- As sample sizes become much larger, the sample mean distributions begin to approach a
  **Normal distribution** and the variation among the means decreases.

Ink: none.

## Slide 12: Sampling Distribution Analysis

On screen: 0:32:18, and 0:44:42, a few seconds each. PDF p. 27. (The title is printed "Disrtibution".)

- Sample Means from 90 Samples Ranging in Size from
- n = 2 to n = 30 from a Uniformly Distributed Population with a = 10 and b = 30

Picture: five histograms of sample means, for n = 2, 5, 10, 20 and 30, all centred near 20.
They get narrower and more bell-shaped as n grows: for n = 2 the means run from 10 to 30;
for n = 30 from about 16 to 24, with a peak of about 50.

Ink: none.

## Slide 13: Shapes of the Distributions of Sample Means

On screen: 0:32:24 to 0:34:06, 0:37:30 to 0:37:42. PDF p. 28.

Picture: a grid of small curves. Rows: the population's shape. Columns: the population
itself, then the sample mean for n = 2, n = 5, n = 30.

| Population | n = 2 | n = 5 | n = 30 |
| --- | --- | --- | --- |
| Exponential (falls from the left) | a hump leaning left, long right tail | nearer a bell, still leaning | narrow bell |
| Uniform (flat) | a triangle | a bell | narrow bell |
| U-shaped | three bumps | a bell with small bumps | narrow bell |
| Normal (bell) | bell | narrower bell | narrow bell |

Ink: none.

## Slide 14: Central Limit Theorem

On screen: 0:34:12 to 0:37:24, 0:37:48 to 0:42:54, 0:44:48 to 0:46:42. PDF p. 29.

- If samples of size $n$ are drawn randomly from a population that has a mean of $\mu$ and
  a standard deviation of $\sigma$, the sample means, $\bar{x}$, are approximately normally
  distributed for sufficiently large sample sizes ($n \ge 30$) regardless of the shape of
  the population distribution.
- If the population is normally distributed, the sample means are normally distributed for
  any size sample.
- From mathematical expectation: $\mu_{\bar{x}} = \mu$ and $\sigma_{\bar{x}} = \dfrac{\sigma}{\sqrt{n}}$

Ink: "large sample sizes (n ≥ 30)" underlined. At the bottom: "Population → any distri."
and under it "Normal"; "Samples → means $\bar{X}$", "sample size ≥ 30", "→ Normal distri."
The two cases side by side: any population needs n ≥ 30; a normal population does not.

## Slide 15: Z score for sample means

On screen: 0:46:48 to 0:48:00. PDF p. 34.

- The central limit theorem states that sample means are normally distributed regardless of
  the shape of the population for large samples and for any sample size with normally
  distributed populations.
- Thus, **sample means** can be **analyzed** by using **z scores**
- The formula to determine z scores for individual values from a normal distribution:
  $Z = \dfrac{X-\mu}{\sigma}$
- If sample means are normally distributed, the z score formula applied to sample means
  would be $Z = \dfrac{\bar{X}-\mu_{\bar{X}}}{\sigma_{\bar{X}}}$
- The standard deviation of the statistic of interest is $\sigma_{\bar{X}}$, sometimes
  referred to as the **standard error of the mean.**

Ink: the last formula continued: $= \dfrac{\bar{x}-\mu}{\sigma/\sqrt{n}}$.

## Slide 16: Example-1 (vehicle ages)

On screen: 0:48:06 to 0:52:24, 1:02:18, 1:06:54 to 1:07:42. PDF p. 40.

The average age of a vehicle registered in the United States is 8 years, or 96 months.
Assume the standard deviation is 16 months. If a random sample of 36 vehicles is selected,
find the probability that the **mean** of their age is between 90 and 100 months.

Given: $\mu = 96$ months, & $\sigma = 16$, $n = 36 > 30 \to$ CLT

$$z = \frac{x-\mu}{\sigma},\quad z = \frac{\bar{x}-\mu_{\bar{x}}}{\sigma_{\bar{x}}} = \frac{\bar{x}-\mu}{\sigma/\sqrt{n}}$$

$$z = \frac{90-96}{16/\sqrt{36}} = -2.25 \qquad z = \frac{100-96}{16/\sqrt{36}} = 1.50$$

$$P(90 < \bar{x} < 100) = P(-2.25 < z < 1.5) = 0.9332 - 0.0122 = 0.9210$$

Picture (appears last): a bell curve with 90, 96 and 100 marked, shaded from 90 to 100.

Ink: "n ≥ 30" circled; "μ = 96"; "σ = 16" (first written 36, then corrected);
"$P(90 < \bar{x} < 100)$" circled.

Check: right. $\Phi(1.5) - \Phi(-2.25) = 0.92097$.

## Slide 17: Handwritten page A (Example-1, the two z values)

On screen: 0:52:54 to 0:58:00, with breaks. Not in the PDF.

Ink:

$n = 36$, $\sqrt{n} = 6$

$\bar{x} = 90$: $z_1 = \dfrac{\bar{x}-\mu}{\sigma/\sqrt{n}} = \dfrac{90-96}{16/6} = -2.25$

$\bar{x} = 100$: $z_2 = \dfrac{\bar{x}-\mu}{\sigma/\sqrt{n}} = \dfrac{100-96}{16/6} = 1.5$

$P(90 < \bar{x} < 100) = P(-2.25 < Z < 1.5)$

Below: a bell curve with its peak above 0. Later the half to the left of 0 is shaded and
marked 0.5, to show what the table's first entry means.

## Slide 18: Standard normal table

On screen: 0:57:24 to 0:57:42, 0:58:30 to 0:59:24 with breaks, 1:02:48 to 1:03:18, 1:04:06,
1:06:06 to 1:06:24, 1:19:24, 1:48:54, 1:49:24. PDF p. 42.

STANDARD NORMAL DISTRIBUTION: Table Values Represent AREA to the LEFT of the Z score.

Rows from z = 0.0 to 2.4 in steps of 0.1; columns .00 to .09. Positive z only. The entries
used or pointed at in this lecture:

| z | Row, column | Area to the left |
| --- | --- | --- |
| 0.00 | 0.0, .00 | .50000 |
| 0.01 | 0.0, .01 | .50399 |
| 1.50 | 1.5, .00 | .93319 |
| 2.07 | 2.0, .07 | .98077 |
| 2.24 | 2.2, .04 | .98745 |
| 2.25 | 2.2, .05 | .98778 |

Others that the slides need: 0.67 is .74857; 2.33 is .99010.

Ink: none.

## Slide 19: Handwritten page B (Example-1, finding the area)

On screen: 0:59:42 to 1:06:48, with breaks. Not in the PDF.

Ink:

$P(-2.25 < Z < 1.5) = P(Z < 1.5) - P(Z < -2.25)$

$= 0.93319 - [1 - P(Z < 2.25)]$

$= 0.93319 - 1 + P(Z < 2.25)$, with .98778 written under the last term

Pictures drawn: (1) a bell curve on an axis from -3 to 2, with -2.25 and 1.5 marked: the
whole area left of 1.5, minus the area left of -2.25, leaves the part between. (2) A bell
curve with the tail left of -2.25 shaded. (3) A bell curve with both tails shaded and "1 -"
beside it: the left tail equals the right tail by symmetry, and the right tail is 1 minus
everything to its left.

Check: $0.93319 - 1 + 0.98778 = 0.92097$. The page stops before the final number; the
answer 0.9210 is read off slide 16.

## Slide 20: Example-2 (tire store)

On screen: 1:07:41 to 1:07:48, flipped through, left for the class to read. PDF p. 41.

Suppose the mean expenditure per customer at a tire store is \$85.00, with a standard
deviation of \$9.00. If a random sample of 40 customers is taken, what is the probability
that the sample average expenditure per customer for this sample will be \$87.00 or more?

Solution: Because the sample size is greater than 30, the central limit theorem can be
used, and the sample means are normally distributed. $\mu = \$85$, $\sigma = \$9$

$$z = \frac{\bar{x}-\mu}{\sigma/\sqrt{n}} = \frac{87.00-85.00}{9.00/\sqrt{40}} = \frac{2.00}{1.42} = 1.4$$

Picture: a bell curve; μ = \$85.00 at z = 0 and $\bar{x}$ = \$87.00 at z = 1.41;
$\sigma_{\bar{x}} = 9.00/\sqrt{40} = 1.42$; the area between is .4207 and the tail is .0793.

Ink: none.

Check: right, z = 1.41 (the text rounds it to 1.4). The answer, 0.0793, is only in the picture.

## Slide 21: Example-3 (shoppers)

On screen: 1:07:48 to 1:07:52, and 1:19:36, flipped through. PDF p. 43.

Suppose that during any hour in a large department store, the average number of shoppers is
448, with a standard deviation of 21 shoppers. What is the probability that a random sample
of 49 different shopping hours will yield a sample mean between 441 and 446 shoppers?

For this problem, $\mu = 448$, $\sigma = 21$, and $n = 49$. The problem is to determine
$P(441 \le \bar{x} \le 446)$.

$$z_1 = \frac{441-448}{21/\sqrt{49}} = \frac{-7}{3} = -2.33, \quad z_2 = \frac{446-448}{21/\sqrt{49}} = \frac{-2}{3} = -0.67$$

Now, $P(-2.33 < z < -0.67) = P(0.67 < z < 2.33) = F(2.33) - F(0.67) = 0.9901 - 0.74851 = 0.24159$

Ink: none.

Check: the table gives F(0.67) = 0.74857, not 0.74851, so the answer is 0.24153. To two
decimals nothing changes.

## Slide 22: Finite Population Sampling

On screen: 1:07:54 to 1:11:24. PDF p. 44.

The earlier example was based on the assumption that the population was infinitely or
extremely large.

In cases of a finite population, *a statistical adjustment can be made to the z formula for
sample means*. The adjustment is called the **finite correction factor**
$\sqrt{\dfrac{N-n}{N-1}}$

Following is the z formula for sample means when samples are drawn from finite populations.

$$z = \frac{\bar{x}-\mu}{\dfrac{\sigma}{\sqrt{n}}\sqrt{\dfrac{N-n}{N-1}}}$$

Ink: "N: population size". $\dfrac{\sigma}{\sqrt{n}}\sqrt{\dfrac{N-n}{N-1}}$ circled. With
n = 30: N = 100 gives $\dfrac{100-30}{99} = \dfrac{70}{99}$; N = 1000 gives
$\sqrt{\dfrac{970}{999}}$.

Check: with the root, the factor is 0.841 for N = 100 and 0.985 for N = 1000.

## Slide 23: Note about Finite Population

On screen: 1:11:30 to 1:12:36, 1:15:36, 1:18:36, 1:49:18. PDF p. 45.

- As the size of the finite population becomes larger in relation to sample size, the
  finite correction factor approaches 1.
- In theory, whenever researchers are working with a finite population, they can use the
  finite correction factor.
- A rough rule of thumb for many researchers is that, if the sample size is **less than 5%**
  of the finite population size or ***n/N < 0.05***, the finite correction factor does
  **not** significantly modify the solution.

Ink: none.

## Slide 24: Example-4 (production company, finite population)

On screen: 1:12:42 to 1:15:30, 1:16:12 to 1:16:24, 1:18:54, 1:49:06. PDF p. 46.

A production company's 350 hourly employees average 37.6 years of age, with a standard
deviation of 8.3 years. If a random sample of 45 hourly employees is taken, what is the
probability that the sample will have an average age of less than 40 years?

Solution: The population mean is 37.6, with a population standard deviation of 8.3. The
sample size is 45, but it is being drawn from a finite population of 350; that is, n = 45
and N = 350. The sample mean under consideration is 40. Using the z formula with the finite
correction factor gives

$$z = \frac{\bar{x}-\mu}{\frac{\sigma}{\sqrt{n}}\sqrt{\frac{N-n}{N-1}}} = \frac{40-37.6}{\frac{8.3}{\sqrt{45}}\sqrt{\frac{350-45}{350-1}}} = \frac{2.4}{1.157} = 2.07$$

Thus, P(z<2.07) = 0.9808 is the required probability.

Picture: a bell curve; μ = 37.6 at z = 0, $\bar{x}$ = 40 at z = 2.07.

Ink: 350 underlined, "μ" over 37.6, "σ" under 8.3, 40 underlined; "45 ≥ 30" circled;
"$P(\bar{x} < 40) = ?$".

Check: right. Here n/N = 45/350 = 12.9%, well over 5%, so the factor (0.935) matters:
without it z would be 1.94.

## Slide 25: Handwritten page C (production company, worked)

On screen: 1:16:30 to 1:19:18 with breaks, 1:19:42 to 1:19:54. Not in the PDF.

Ink:

$P(\bar{x} < 40)$, $\bar{x} = 40$, $Z = \dfrac{\bar{x}-\mu}{\frac{\sigma}{\sqrt{n}}\sqrt{\frac{N-n}{N-1}}}$

$= \dfrac{40-37.6}{\left(\frac{8.3}{\sqrt{45}}\right)\sqrt{\frac{350-45}{350-1}}} = 2.07$

$P(\bar{x} < 40) = P(Z < 2.07) = 0.98077$

The root over the correction factor was left out at first and added at 1:18:37. The
denominator reads "35 - 1" on the page; it is 350 - 1.

## Slide 26: Sampling Distribution of Sample Proportion

On screen: 1:14:36 (in passing), 1:20:00 to 1:24:00. PDF p. 47.

If research results in ***countable*** items such as how many elements satisfy a certain
property or characteristic, the **sample proportion** is often the statistic of choice.

SAMPLE PROPORTION: $\hat{p} = \dfrac{x}{n}$

Where x = number of items in a sample that have the characteristic, n = number of items in
the sample

Ink: "Population proportion → $P = \dfrac{m}{N}$", with "N → population of India" and
"m → number of people who are graduates"; "Sample proportion → $\dfrac{x}{n} = \hat{p}$".

## Slide 27: Example (union membership)

On screen: 1:24:06 to 1:25:18. PDF p. 48.

In a sample of 100 factory workers, 30 workers might belong to a union. The value of sample
proportion for this characteristic, union membership, is 30/100 = 0.30

Ink: "In a sample of 100 factory workers" underlined.

## Slide 28: Central Limit Theorem for Sample Proportion

On screen: 1:25:24 to 1:27:48, 1:29:12, 1:32:54 to 1:33:06, 1:41:42. PDF p. 49.

- The central limit theorem applies to sample proportions is that the normal distribution
  approximates the shape of the distribution of sample proportions
  **If $n \cdot p > 15$ and $n \cdot q > 15$ ($p$ is the population proportion and $q = 1 - p$).**
- The mean of sample proportions for all samples of size $n$ randomly drawn from a
  population is $p$ (the population proportion) and
- the standard deviation of sample proportions (sometimes referred to as the **standard
  error of the proportion) is given by**

| Finite Population | Infinite Population |
| --- | --- |
| $\sigma_{\bar{p}} = \sqrt{\dfrac{N-n}{N-1}}\sqrt{\dfrac{p(1-p)}{n}}$ | $\sigma_{\bar{p}} = \sqrt{\dfrac{p(1-p)}{n}}$ |

Ink: for comparison, $\sigma_{\bar{x}} = \sigma/\sqrt{n}$ (infinite) and
$\sigma_{\bar{x}} = \frac{\sigma}{\sqrt{n}}\sqrt{\frac{N-n}{N-1}}$ (finite). Then
$\sqrt{\dfrac{PQ}{n}}$, $q = 1 - p$, "population pr." The infinite-population formula is
boxed: it is the one used for slide 30. At 1:41:42 the p's in both formulas are gone over in red.

## Slide 29: Z Formula for Sample Proportion

On screen: 1:27:54, 1:29:18 to 1:30:30, 1:32:42, 1:34:12, 1:44:24 to 1:45:42. PDF p. 50.

For $n \cdot p > 15$ and $n \cdot q > 15$ (printed "1 5")

$$Z = \frac{\hat{p}-P}{\sqrt{\dfrac{pq}{n}}}$$

where P = Population proportion, $\hat{p}$ = Sample proportion, q = 1-p, n = Sample size

Ink, first visit: $\dfrac{\bar{x}-\mu}{\sigma/\sqrt{n}}$ circled, and beside it
$\dfrac{\hat{p}-P}{\sqrt{P(1-P)/n}}$ circled.
Ink, second visit (the correction): the printed $\sqrt{pq/n}$ is crossed out and
$\sqrt{\dfrac{PQ}{n}}$ is written in its place, twice: capitals, the **population** proportion.

## Slide 30: Example-4 (cancer drug, proportion)

On screen: 1:28:00 to 1:29:06, 1:30:36 to 1:36:24, and again many times until 1:50:42. PDF p. 51.

Suppose 60% of cancer patient are cured by new drug. What is the probability that a random
sample of size 120 patients 50% or more will cured by new drug?

Solution: Here p = 0.6, $\hat{P} = 0.5$, n = 120, q = 0.4

$$Z = \frac{\hat{p}-P}{\sqrt{\frac{pq}{n}}} = \frac{0.5-0.6}{\sqrt{\frac{0.5 * 0.5}{120}}} = -2.24$$

Therefore, P(z > -2.24) = 1 - P(z < -2.24) = 1 - 0.0125 = 0.9875

Ink: "P = 0.6, Q = 0.4, n = 120", "$P(\hat{p} > 0.5) = ?$", "$\hat{p} = 0.5$",
$Z = \dfrac{0.5-0.6}{\sqrt{(0.5)(0.5)/120}}$ (copied from the slide, wrong),
$\dfrac{\hat{p}-P}{\sqrt{PQ/n}}$, "P → population pr.",
"$P(\hat{p} > 0.5) = P(z > -2.24)$", and last "0.98745" beside "1 - P(z<-2.24)".

Check: **the slide is wrong inside the root.** It must be $0.6 \times 0.4$, the population
values: $\sqrt{0.24/120} = 0.04472$ and $-0.1/0.04472 = -2.24$. With the printed
$0.5 \times 0.5$ the result would be -2.19. The -2.24 and 0.9875 are right (0.98745 from
the table). A student found this at 1:40:39 and the lecturer agreed. The condition holds:
$np = 72$, $nq = 48$, both over 15. Caution: the ink in the PDF, p. 51, labels
p = 0.6 "sample proportion"; it is the population proportion.

## Slide 31: Statistical Inference

On screen: 1:34:13 to 1:34:22, in passing. PDF p. 52.

Three forms of statistical inference: Point estimation; Interval estimation; Hypothesis testing

Ink: a pair of axes, started and left. Not taught.

## Slide 32: Handwritten page D (cancer drug, second attempt)

On screen: 1:36:12 to 1:37:54 and on and off until 1:50:30. Not in the PDF.

Ink:

$z = \dfrac{p-P}{\sqrt{pq/n}} = \dfrac{0.5-0.6}{\sqrt{\frac{0.5 \times 0.5}{120}}} = -2.24$,
with "p = 0.5, q = 1-0." at the side. This still has the slide's mistake. Later
$\sqrt{\dfrac{PQ}{n}}$ is added over it as the right denominator.

$P(p > 0.5) = P(z > -2.24)$, then $P(z < 2.24) =$

Picture: an axis with -2.24, 0 and 2.24 marked, shaded to the right of -2.24.

## Slide 33: Handwritten page E (the corrected calculation)

On screen: 1:41:54 to 1:44:18, 1:47:30 to 1:48:48 with breaks. Not in the PDF.

Ink:

$\dfrac{-0.1}{\sqrt{\frac{0.6 \times 0.4}{120}}} = \dfrac{-0.1}{0.04472} = -2.24$ (circled)

Pictures: an axis with -2.24 and 0, shaded to the **right** of -2.24; below it an axis with
0 and 2.24, shaded to the **left** of 2.24. The two areas are equal by symmetry, so
$P(Z > -2.24) = P(Z < 2.24) = 0.98745$.

## Slides flipped through, not taught (confidence intervals and practice problems)

On screen: 1:50:34 to 1:51:36. The lecturer said confidence intervals come after the
mid-semester exam. All are in `week-07/slides-annotated.pdf`; only the one that belongs to
this lecture's topic is typed out in full.

**Practics Problem-2** (PDF p. 65), on the central limit theorem: The amount of time a bank
teller spends with each customer has a population mean of 3.10 minutes and population
standard deviation of 0.40 minute. If you select a random sample of 16 customers,

- a. what is the probability that the mean time spent per customer is at least 3 minutes?
- b. there is an 85% chance that the sample mean is less than how many minutes?
- c. If you select a random sample of 64 customers, there is an 85% chance that the sample
  mean is less than how many minutes?

Solution: (a) $P(\bar{X} > 3) = P(Z > -1.00) = 1.0 - 0.1587 = 0.8413$. (b) $P(Z < 1.04) = 0.85$,
$\bar{X} = 3.10 + 1.04(0.1) = 3.204$. (c) $P(Z < 1.04) = 0.85$, $\bar{X} = 3.10 + 1.04(0.05) = 3.152$.

Check: right. With n = 16, parts a and b need the population itself to be normal; the
problem does not say so.

The others:

| Slide | PDF page | What it shows |
| --- | --- | --- |
| Terminology and Notations | 54 | Sample estimate and population parameter: mean $\bar{x}$, $\mu$; variance $s^2$, $\sigma^2$; proportion $\bar{p}$, $P$; correlation $r$, $\rho$ |
| Confidence Interval | 55 | $100(1-\alpha)\%$ interval; α as the area in the tails; common levels 0.95 and 0.99 |
| Graphical Representation of Confidence Interval | 56 | bell curve, $1-\alpha$ in the middle, $\alpha/2$ in each tail |
| Confidence Interval For Mean | 58 | $\bar{x} \pm Z_{\alpha/2} SE(\bar{x})$; $Z_{\alpha/2}$ = 1.96 for α = 0.05, 2.58 for α = 0.01 |
| Confidence Interval for Difference of Mean of Two Populations | 59 | $(\bar{x}_1-\bar{x}_2) \pm Z_{\alpha/2} SE(\bar{x}_1-\bar{x}_2)$ |
| Example (800 engineers) | 61 | 98% interval with the finite correction factor: 31.75 to 36.85 |
| Solution (n = 44) | 63 | 90% interval: 8.545 to 12.365 |
| Practics Problem-4 (cheque fee) | 68 | 95% interval: \$21.01 to \$24.99 |
| Practice Problem-5 (medical expenses) | 69 | sample size for a given error: 246 and 984 |

## Session 6 deck, reopened for the exam question

On screen: 1:51:51 to the end. File "ISM_Session 6", dated 5th December 2026 on its slide 2.
It is `week-06/slides-annotated.pdf`; see that week for its content. The lecturer scrolled
through it to show which distributions are in the exam: Bernoulli (definition, applications,
mean and variance), binomial (mean and variance), Poisson (definition, applications, Example
8), normal (definition, standard normal, table, Examples 9 and 11), normal approximation to
the binomial (continuity correction), Practice Problem 5 and Example 12, all in passing.

The slide that stayed up is its **Agenda** (1:52:12 to 1:53:30, 1:57:30 to 2:00:18):
Probability Distributions: Bernoulli; Binomial; Poisson; Normal distributions; Introduction
to t-distribution; Introduction to F-Distribution and; Introduction to Chi Square distributions

Ink: beside Bernoulli "p, pq"; beside Binomial "np, npq"; below, "λ" circled,
$\dfrac{e^{-\lambda}\lambda^x}{x!}$ and "Poisson ?". The last three items (t, F, chi
square) are selected with the mouse: these are the ones **not** in the mid-semester exam.
