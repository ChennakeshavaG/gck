# Topic map: ISM lecture 7 (posts in week-07)

Blog folder: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/`
Date for every post: 2026-12-12, the day of the class.

Sources:

- `week-07/working_folder/transcript.md`, 00:02:37 to 02:04:53. Times below are from it.
- **S6**: `week-06/slides-annotated.pdf`, slides 30 to 69 and practice slides 75 to 89.
- **S7**: `week-07/slides-annotated.pdf`, slides 2 to 20.
- `past-papers/working_folder/`. Papers are named here by file name.

Maps of weeks 6, 7 and 8 were made together on 2026-12-23. Every number was recomputed in Python. Normal areas use
$z$ to two decimals, as the exam table does. All figures are still figures. No demos.

What goes elsewhere:

- 00:02:37 to 00:07:59 (Bernoulli and binomial recap) and 00:20:51: `ism/week-06/07-the-bernoulli-and-binomial-distributions`.
- 01:38:34 to 01:41:22 (what is in the exam): Course notes.
- The methods of picking a sample are taught in `ml/week-03/05-sampling-and-imbalanced-data`. Post 06 recalls them in three lines and adds only what that post lacks.
- Dividing by $n - 1$ is taught in `ism/week-02/01-range-variance-and-standard-deviation`.

## 01-the-poisson-distribution.md: "[Draft] The Poisson distribution"

Transcript 00:07:59 to 00:40:34 (its last step just after) and 02:00:03 to 02:04:53. S6 slides 30 to 41, 75 to 78, 82, 86, 87.

1. **Counting when there is no $n$.** Cars at a fuel station in an hour, calls in a minute, flaws in a roll. We know the average only.
2. **The formula.** $P(X = x) = \frac{e^{-\lambda}\lambda^x}{x!}$, $x = 0, 1, 2, \dots$, with $\lambda$ the average count **for the stretch the question asks about**. Mean and variance are both $\lambda$ (stated).
   Conditions: events independent, at a steady average rate.
3. **Rescale the average first.** Office switchboard, 0.6 calls a minute: at least 1 in a minute $1 - e^{-0.6} = 0.4512$; at least 3 in four minutes, $\lambda t = 2.4$: 0.4303.
   College switchboard, 2 calls every 3 minutes, 9 minutes: $\frac23 \times 9 = 6$, $P(X \ge 5) = 0.7149$. A small table: rate, stretch, average.
4. **At least, at most, more than, fewer than.** A table of phrases to sums, and the complement for "at least", since the list never ends.
5. **In place of the binomial.** When $n$ is large and $p$ small, use $\lambda = np$. Rule given in class: $n \ge 100$ and $np \le 10$. Why it works: $q$ is close to 1, so $npq$ is close to $np$.
   Bindings, 5% of 100, exactly 2: binomial 0.0812, Poisson 0.0842. 3% of 200 units, fewer than 2: $\lambda = 6$, $7e^{-6} = 0.0174$ (binomial 0.0162).
6. **When it fits badly.** Table: (40, .15, exactly 5) 0.1692 and 0.1606 (`2025-01-midsem-regular-dse` Q2b); (25, .2, 3) 0.1358 and 0.1404 (`undated-midsem-makeup` Q3b);
   (20, .6, 5) 0.0013 and 0.0127 (`2023-01-midsem-regular-dse` Q1b). The last $p$ is far from small.
7. **Exam questions**, answers closed. Flaws .2 a foot: 1 foot, at least 2: 0.0175; 50 feet, 5 to 8: 0.3036 (`2025-01-midsem-regular` Q3a). 1.2 errors per 100 cheques, 250 cheques: $\lambda = 3$, at most 2: 0.4232, more than 4: 0.1847
   (`2026-01-midsem-makeup` Q6a). Blades .2%, 10 a packet, 10,000 packets: $\lambda = .02$, about 9,802 with none, 196 with one (`2025-12-midsem-regular` Q3b). 25 machines at 8%: $\lambda = 2$: 0.0361, 0.1429, 0.3231
   (`2025-06-midsem-makeup` Q5a; S6 slide 75). 1.2 visits an hour, 3 hours, at least 2: 0.8743 (Q5b there). $\lambda = 4$: below 5: 0.6288, above 5: 0.2149, strictly between 2 and 5: 0.3907 (`2024-02-midsem-makeup` Q3a).
   $n = 1000$, $p = .001$, cut-offs 300 and 700: about 0, 1, 0 without computing (`2023-04-endsem-makeup-dse` Q4a). Accidents on five days, mean 4: none in a day $e^{-4} = 0.0183$ (`2025-09-endsem-regular` Q5b).
8. **Deck practice**, answers closed. Trucks, 12 a day, fewer than 9: 0.1550. Sheet metal, 5 flaws per 10 square feet, 15 square feet, at least 6: 0.7586. One crash in 4 months, a 4-month period: $\lambda = 1$: 0.3679, 0.3679, 0.1839, 0.0613.
   Cafeteria, .3 a minute: exactly 2 in 10 minutes 0.2240; 2 or more 0.8009; one in 5 minutes and one in the next minute 0.0744, two separate stretches multiplied.
   Calls at 4 a minute: exactly 2: 0.1465; at least 3: 0.7619; none in 30 seconds: 0.1353. 500 bulbs at 2%, exactly 10: 0.1251 (binomial 0.1264).

Figures: (1) a time line with random calls, cut into minutes; (2) Poisson bars for $\lambda$ = 1, 3, 6, the balance point marked; (3) binomial and Poisson bars side by side, one good fit (100, .05) and one bad (20, .6);
(4) "at least 5" with its complement coloured, $\lambda = 6$.

Kept questions: 00:12:52 (yes, $\lambda$ is the expected value); 00:17:22 (variance $npq$ goes to $np$ as $q$ goes to 1); 00:18:28 and 00:20:33 (it is the average count in the stretch; it stays fixed at $np$ while $n$ grows);
00:31:27 (what a trial is: cut the minute into tiny pieces, each with a call or not; there is no usable $n$); 00:32:11 ($t$ can be length, area or number of cheques); 00:36:31 ($p$ small refers to one tiny piece, not to the answer 0.43);
00:40:10, 02:00:03, 02:02:58 ($\lambda$ or $\lambda t$: one number, the average for the asked stretch).

## 02-the-normal-distribution.md: "[Draft] The normal distribution"

Transcript 00:40:34 to 00:49:09. S6 slides 42 to 52.

1. **Heights, weights, measurement errors.** Many quantities made of many small effects pile up in the middle. Many, not all: incomes and waiting times do not (link `ism/week-01/05-skewed-and-symmetric-distributions`).
2. **The density.** $f(x) = \frac{1}{\sigma\sqrt{2\pi}}e^{-\frac{(x-\mu)^2}{2\sigma^2}}$ for all $x$. Read it: largest at $\mu$, same at equal distances, never 0. Written $N(\mu, \sigma^2)$: the second number is the variance.
3. **What $\mu$ and $\sigma$ do.** $\mu$ slides the curve; $\sigma$ widens and lowers it, since the area stays 1. Mean, median and mode agree. The curve bends over at $\mu \pm \sigma$.
4. **68, 95, 99.7.** Within 1, 2, 3 SDs: .6827, .9545, .9973. Strips: 34, 13.5, 2.35 and 0.15 percent on each side. Mean 1150, SD 150: 1000 to 1300 holds 68%, 850 to 1450 95%, 700 to 1600 99.7%. Reader works out 1300 to 1450.
5. **Height is not probability.** $P(X = 12) = 0$. Heights still compare: value 25 under $N(22, 12)$ has density 0.0792, under $N(40, 15)$ 0.00006, so the first group is the likely source (`2026-02-endsem-regular` Q6b).
6. **Why there is a table.** The integral has no formula in known functions, so areas are tabulated for one curve. Leads to post 03.

Figures: (1) three curves with different $\mu$, then three with different $\sigma$; (2) the bell cut into strips with percentages and an axis 700 to 1600; (3) a histogram of heights with the curve over it; (4) two densities and one value.
No student questions in this stretch.

## 03-the-standard-normal-and-the-z-table.md: "[Draft] The standard normal distribution and the z table"

Transcript 00:49:09 to 01:23:40. S6 slides 53 to 60, 79, 80.

1. **One curve for all of them.** $Z = \frac{X - \mu}{\sigma}$ counts SDs from the mean (same number as the z-score of `ml/week-03/06-feature-scaling`). By post 01 of week 6's rules $E(Z) = 0$, $V(Z) = 1$; if $X$ is normal so is $Z$.
2. **$F(z) = P(Z \le z)$ and how to read the table.** Row for the first decimal, column for the second: $P(Z < 1.12) = 0.8686$. A strip of the table is printed in the post. Written $\Phi(z)$ in many books and in our revision page.
3. **Four cases**, each with its picture. Less than 1.75: 0.9599. Less than -1.25: $1 - F(1.25) = 0.1056$. More than 2.06: $1 - 0.9803 = 0.0197$. More than -1.82: $F(1.82) = 0.9656$.
4. **Symmetry.** $F(-z) = 1 - F(z)$; left tail equals right tail.
5. **Between two values.** $F(b) - F(a)$: -1.00 to 1.96: 0.8163; 1.25 to 2.75: 0.1026 from the table. $P(Z > 1.09) = 0.1379$; $P(Z < -1.65) = 0.0495$.
6. **The other kind of table**, area from 0 to $z$: add or subtract 0.5. How to tell which one you hold: look at $z = 0$ (0.5 or 0).
7. **Backwards.** From an area to $z$: 0.95 gives 1.645, 0.975 gives 1.96, 0.90 gives 1.28.
8. **Test yourself**, sketch first.

Figures: (1) one $X$ axis above one $Z$ axis under the same bell; (2) a piece of the table with row 1.1 and column .02 lit; (3) the four cases as four small bells; (4) left tail of -1.25 mirrored; (5) "between" as one area less another.

Kept questions: 01:00:27 (where 1.12 comes from: 1.1 and .02); 01:02:48 ($<$ and $\le$ agree because one point has area 0); 01:07:06 (yes, $P(Z < -1.25) = P(Z > 1.25)$); 01:09:09 (the table holds left areas); 01:10:44 (only after subtracting from 1);
01:13:11 (yes, $P(Z > -1.82) = P(Z < 1.82)$); 01:15:52 and 01:18:42 (the picture again).

## 04-normal-probabilities-worked.md: "[Draft] Working with any normal distribution"

Transcript 01:23:40 to 01:34:57. S6 slides 61 to 64, 81, 88.

1. **Four steps**: write what is asked, sketch, turn values into $z$, read the table.
2. **Mean 30, SD 5.** $P(26 \le X \le 40) = F(2) - F(-0.8) = 0.7654$ ; $P(X > 45) = 0.0013$ (0.0014 from a table that prints .9986).
3. **Below, above, between.** Mean 30, SD 4: below 40: 0.9938; above 38: 0.0228. Mean 75, SD 4, 70 to 80: 0.7888.
4. **How many people.** 750 students, mean 45, SD 5: above 45: 375; 35 to 50: 614; above 50: 119 (`2024-02-midsem-makeup` Q4a). 500 salaries, mean 20, variance 4, so SD 2: above 22: 79; below 16: 11; between: 409; they add to 499 by rounding
   (`2024-07-midsem-makeup` Q6).
5. **From a share back to a value.** $x = \mu + z\sigma$. Mean 73, SD 8: below 91: 0.9878; 65 to 89: 0.8186 (0.8185 from the table); top 5%: $73 + 1.645 \times 8 = 86.2$ (`2026-01-midsem-makeup` Q3). Heights 175, 7: above 185: 0.0764; 170 to 180: 0.5223; 90th percentile 183.96.
6. **Outside two limits.** Washers .500, .005, allowed .492 to .506: $z$ = -1.6 and 1.2, inside 0.8301, so about 17% rejected; say what it means for the process (`2025-12-midsem-regular` Q5).
7. **Rounded measurements and exact values.** Resistances 40, 2: above 43: 6.68%; above 43 to the nearest ohm means above 43.5: 4.01% (`2025-01-midsem-regular` Q6b). Rain 12, 1.25: above 15: 0.0082; 13 to 18: 0.2119; exactly 12: 0 (`2023-07-midsem-regular` Q4b).
8. **Test yourself**, answers closed. Lifetimes 250, 20: above 200: 0.9938; 250 to 300: 0.4938 (0.5042 with half-hour limits) (`2023-01-midsem-makeup-dse` Q4b). Batteries 12, 3: above 15: 0.1587; below 6: 0.0228; 10 to 14: 0.495 (`2023-01-midsem-regular-dse` Q5b).
   Instrument 12, 2: below 7: 0.0062; 7 to 12: 0.4938 (`2025-01-midsem-regular-dse` Q2a). Valves 496, 25: at least 450: 0.9671; 445.5 to 522: 0.8291.

Figures: (1) 26 to 40 on both axes; (2) the three salary groups as areas; (3) the top 5% cut-off, read from area to value; (4) washers: both tails shaded; (5) 43 and 43.5 on a zoomed axis.

Kept question: 01:33:21 (why subtract from $F(2)$: it holds everything left of 40, including what lies left of 26).

## 05-the-normal-approximation-to-the-binomial.md: "[Draft] The normal approximation to the binomial"

Transcript 01:34:57 to 01:38:34. S6 slides 65 to 69, 89.

1. **A sum of 1,171 terms.** At least 30 of 1200 toasters. The binomial bars already look like a bell.
2. **When and with what.** $np \ge 15$ and $nq \ge 15$, $\mu = np$, $\sigma = \sqrt{npq}$. The 15 is a rule of thumb; many books use 5 or 10. (45, .47): 21.15 and 23.85, use it. (25, .36): 9 and 16, do not.
3. **Continuity correction.** Each bar is 1 wide, from $k - 0.5$ to $k + 0.5$. Rules: $\le k$ to $k + 0.5$; $< k$ to $k - 0.5$; $\ge k$ from $k - 0.5$; $> k$ from $k + 0.5$; $= k$ both sides. The slide shows the rule and the class did not explain it: explain it fully here.
4. **Fewer than 14 of 50 at .31.** $\mu = 15.5$, $\sigma = 3.27$, $z = \frac{13.5 - 15.5}{3.27} = -0.61$, 0.2709. Exact 0.2747; without the correction 0.222.
5. **At most 20 of 40 clouds at .62.** $\mu = 24.8$, $\sigma = 3.070$, $z = -1.40$, 0.0808. Exact 0.0820.
6. **Exam questions.** Toasters 1200, .02, at least 30: $z = \frac{29.5 - 24}{4.850} = 1.13$, 0.129 (exact 0.130) (`2023-01-midsem-regular-dse` Q3a). 500, .25: above 290 about 0, exactly 250 about 0, strictly between 120 and 180: 0.679 (exact 0.676) (`2023-07-midsem-regular` Q4a).
7. **Look at $z$ first.** 150, .2, between 50 and 80: $z$ from 4.18, so about 0 (`2024-07-midsem-regular` Q7). 250, .2, values from 150 up: $z$ above 15, about 0 (`2024-01-midsem-regular` Q4a).
8. **Which one to use.** Small table: exact binomial when $n$ is small; Poisson when $n \ge 100$ and $np \le 10$; normal when $np$ and $nq$ are both at least 15.

Figures: (1) binomial bars (50, .31) with the normal curve over them; (2) zoom on 13 and 14 with the boundary at 13.5; (3) (25, .36) against (45, .47): lopsided and not; (4) an axis with 125 at the centre and 250, 290 far out in SDs.

Kept question: 01:36:24 (why 15: chosen from experience so that the curve fits well enough; other books choose lower).

## 06-populations-samples-and-statistics.md: "[Draft] Populations, samples and statistics"

Transcript 01:41:22 to 01:58:36 and 01:59:22. S7 slides 2 to 20. Week 8's transcript 00:00:16 to 00:17:10 goes over the same ground, so its questions are answered here.

1. **Wages of 100 employees.** Mean 2162. Suppose you can see only ten or so. Population, sample, census, sample survey (population and sample link to `ml/week-01/03-when-the-data-is-wrong`). Why sample: cost, time, or the population cannot be reached whole.
2. **Parameter and statistic.** A parameter is a fixed number of the population, usually unknown: $\mu$, $\sigma^2$, $P$, $\rho$. A statistic is computed from the sample: $\bar x$, $s^2$, $\hat p$, $r$. Two-column table.
3. **Estimator and estimate.** The rule is the estimator ($\bar x$), the number it gives for one sample is the estimate (1994.42).
4. **What can go wrong.** Observed = truth + bias + random error. More data shrinks the random error only (link `ml/week-03/05`).
5. **Picking the sample.** Three lines and a link for random, systematic, stratified and cluster. Added here: probability sampling (each unit's chance is known) against non-probability sampling (judgement, convenience, quota, snowball: one line each, and why their error cannot be computed), and multistage.
   Two worked numbers. Systematic: $N = 900$, $n = 100$, $k = 9$, start 5: 5, 14, 23, 32, ..., 896. Stratified in proportion: strata 2000, 6000, 1000, sample 1500: 333, 1000, 167.
6. **Ten samples, ten means.** Sizes 8 to 12, means from 1338.00 to 3035.33. First sample: $\bar x = 1994.42$, $s = 843.23$. Table of all ten means and SDs (S7 slide 19). Variances divide by $n - 1$ (link week 2 post 01), called the **degrees of freedom**: once the mean is fixed, only $n - 1$ values are free.
7. **So $\bar x$ is a random variable.** The name for this is **sampling variation**; it shrinks as $n$ grows. Week 8 finds its distribution.

Figures: (1) population and sample, with parameter and statistic under them; (2) systematic and stratified picks with the two worked numbers; (3) ten sample means as dots on a line with 2162 marked; (4) bias and random error as four targets.

Kept questions: 01:59:22 (a very large sample does come close to the population's values, at a cost near a census); from week 8: 00:06:22 (yes, one value is used up by the mean, and $s^2$ is then unbiased); 00:10:50 (no single right size; week 8 post 05 computes one from the error you accept);
00:16:57 (yes, the sample mean is an estimator).

## Course notes

What the class said about the exam:

- **In**: "EC2" (the mid-sem) covers all seven lectures (01:40:04). The rest of lecture 7, the central limit theorem and interval estimation, was to be finished in the next class and counted as included (01:58:36). Week 8 then left interval estimation out: see that map.
- **Out**: t and chi-square come after the 9th lecture and are not needed for this exam (01:39:30, 01:40:04). F, on the same slides, was not named.
- The standard normal table is given in the exam; picking the right value can be a little tricky (01:02:20).
- To remember: the binomial formula (00:05:55), Poisson mean and variance both $\lambda$ (00:16:32), the normal density (00:41:46). Deriving the Poisson mean is out of scope (00:15:20).
- Practice problems at the end of S6 are for home (01:38:34). A question about the date of the quiz was not answered (01:40:29).

Mistakes a reader could meet in their own notes, with the right fact:

- S6 slide 35: 0.01727 comes from cutting digits; $7e^{-6} = 0.01735$.
- S6 slides 49 and 51: a growth chart is not a normal curve; $\mu \pm 3\sigma$ holds 99.7%, not 99.97% (also written 99.75 in class).
- S6 slide 55: the standard normal density has no $\sigma$ in it. Slides 58 and 59: $F(1.18) = 0.8810$. Slide 62: the label should read $P(x > 38)$.
- S6 slide 79: 0.0495 is $P(Z < -1.65)$. Slide 82: the average for 4 months is 1, not 4. Slide 88: $1 - 0.0329$. Slide 89: 0.0808, not 0.808.
- S6 slide 86, part (c): the typed question says the next 5 minutes, and the worked answer is for the next 1 minute. For 5 minutes it is 0.1120.
- S7 slides 16 and 17: the wage 3280 should be 3240, and 827 is most likely 820. The third stratum on slide 14 is 1000 (heard as 10,000).
- "At most 5" was said for one "at least 5" problem. "Most distributions are normal" is too strong. Dividing by $n - 1$ gives an unbiased estimate of the variance, not of the mean.
- `2025-01-midsem-regular-dse` Q2b: the key says the Poisson value is the larger; it is the smaller.
- `2025-01-midsem-regular` Q3a: the key's 0.0176 is 0.0175.

## Shared terms

| Term | Defined in |
| --- | --- |
| Poisson distribution, rate $\lambda$, average for a stretch $\lambda t$, Poisson approximation | 01 |
| normal distribution, $N(\mu, \sigma^2)$, 68, 95, 99.7 rule | 02 |
| standard normal distribution, $Z$, z table, $F(z)$ or $\Phi(z)$ | 03 |
| percentile cut-off from a normal curve | 04 |
| normal approximation, continuity correction | 05 |
| census, parameter, statistic, estimator, estimate, inferential statistics, probability and non-probability sampling, sampling variation, degrees of freedom | 06 |

Letters that clash: $\lambda$ is an eigenvalue in the maths course; $P$ is a population proportion and also "probability of"; $F(z)$ is not the F distribution; $\sigma$ is an SD here and the sigmoid in the neural network course.
