# Topic map: ISM lecture 8 (posts in week-08)

Blog folder: `src/content/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/`
Date for every post: 2026-12-19, the day of the class.

Sources:

- `week-08/working_folder/transcript.md`, 00:00:16 to 01:59:34. Times below are from it.
- **S7**: `week-07/slides-annotated.pdf`, slides 16 to 69 (the class reached 51). `week-08/working_folder/slides.md` gives what was on screen.
- **S6**: `week-06/slides-annotated.pdf`, slides 70 to 74 (chi-square, t, F).
- `past-papers/working_folder/`, and for hypothesis tests the papers themselves (`past-papers/*.pdf`, Practice Questions problems 3.1, 3.6, 3.8, 3.9), since the notes there name those questions without typing them out.

Maps of weeks 6, 7 and 8 were made together on 2026-12-23. Every number was recomputed in Python; t areas by numerical integration. All figures are still figures. No demos.

**Not taught in class:** posts 05, 06 and 07. The official list for the mid-sem reads "covered up to: Hypothesis Testing", and every topic up to there is wanted. They are written from the decks, the past papers and general knowledge.
The posts themselves do not say this; the week's index page carries what the class said is in and out.

What goes elsewhere: 00:00:16 to 00:17:10 (wages, $n - 1$, estimator) repeats week 7 and is in `ism/week-07/06-populations-samples-and-statistics`, with its three questions.

## 01-the-sampling-distribution-of-the-mean.md: "[Draft] The sampling distribution of the mean"

Transcript 00:17:10 to 00:31:33; 00:11:03 to 00:13:27 as the one-line reminder. S7 slides 20 to 26.

1. **Every sample gives another mean.** Reminder of the wages (link), then a population small enough to take **all** its samples.
2. **Smaller first.** Population 2, 4, 6; samples of size 2 with replacement: 9 pairs, means 2, 3, 3, 4, 4, 4, 5, 5, 6. Mean of the means 4; variance $\frac43$, half of the population's $\frac83$.
   Added, because the class asked for a simpler example first.
3. **Eight numbers**: 54, 55, 59, 63, 64, 68, 69, 70. $\mu = 62.75$, $\sigma = 5.83$. 64 ordered pairs, table of means with row and column labels.
4. **Group and draw.** Intervals 2.5 wide from 53.75: counts 4, 6, 11, 17, 11, 9, 6. The population is flat and gappy; the means pile up in the middle.
5. **Two facts to see here.** Mean of the 64 means is 62.75; their SD is $4.12 = \frac{5.83}{\sqrt2}$.
6. **The name.** The **sampling distribution** of a statistic is its distribution over all samples of one size. Its SD is the **standard error**. For the mean, $\mu_{\bar x} = \mu$ and $\sigma_{\bar x} = \frac{\sigma}{\sqrt n}$.
7. **Why, in four lines.** $\bar X = \frac1n\sum X_i$ with independent draws, so the rules of `ism/week-06/01` give both (added; the class said the derivation is not needed).
8. **SD or standard error.** One person against one average. To halve the standard error, take 4 times the sample.

Figures: (1) nine pairs and a dot plot of their means; (2) population bars above, the 64 means below, same axis; (3) the 8 by 8 table shaded by interval; (4) $\frac{\sigma}{\sqrt n}$ against $n$.

Kept questions: 00:22:41, 00:25:41 (which mean belongs to which pair: the labelled table); 00:27:12 (a simpler example); 00:28:19 (how the intervals are chosen: equal widths that cover 54 to 70; other widths give a similar shape);
00:43:41 (yes, $\mu_{\bar x}$ is the mean of the sample means); 00:44:42 (here both are 62.75).

## 02-the-central-limit-theorem.md: "[Draft] The central limit theorem"

Transcript 00:31:33 to 00:46:24. S7 slides 27 to 39 (30 to 33 hold the derivation).

1. **A flat population, and means that are not flat.** Uniform from 10 to 30: standard error 4.08, 2.58, 1.83, 1.29, 1.05 for $n$ = 2, 5, 10, 20, 30.
2. **The theorem.** Independent draws from a population with mean $\mu$ and finite SD $\sigma$: for large $n$, $\bar X$ is close to $N(\mu, \frac{\sigma^2}{n})$, whatever the population's shape.
3. **How large.** Rule of thumb $n \ge 30$; a very lopsided population needs more, a symmetric one less.
4. **A normal population needs no large $n$.** Then $\bar X$ is exactly normal for every $n$.
5. **What it does not say.** It is about $n$, the size of each sample, not the number of samples; and the data do not become normal, their means do.
6. **Which distribution does the mean follow?** (`2024-07-midsem-makeup` Q7) Binomial population: the mean of a sample is not binomial, since it takes values between whole numbers; for $n = 45$ it is close to normal. For $n = 25$ the rule of 30 is not met, so claim it only for a fairly symmetric population.
   The paper's key argues from the numbers: mean 10 with $n = 45$ gives $p = \frac29$ and SD 2.79, not 2; with $n = 25$, $p = \frac25$ and SD 2.45, not 2. Normal population, $n = 9$: normal.
7. **Conditions table**: population normal or not, $n$ small or large, use $z$ or not. The case of $\sigma$ unknown points to post 06.

Figures: (1) grid of shapes: exponential, uniform, U-shaped, normal against $n$ = 1, 2, 5, 30; (2) uniform population with the five narrowing curves; (3) one long-tailed population beside the distribution of its means; (4) the choice as a small flow of yes or no boxes.

Kept questions: 00:34:22 (large means $n$); 00:36:16 (no need to draw it each time: check $n$ or the population's shape); 00:38:41 (any $n$ if the population is normal); 00:39:58 (the two cases with an example).

## 03-probabilities-for-a-sample-mean.md: "[Draft] Probabilities for a sample mean, and the finite population correction"

Transcript 00:46:24 to 01:19:42. S7 slides 34, 40 to 46, 65.

1. **The z score of a mean.** $Z = \frac{\bar x - \mu}{\sigma/\sqrt n}$. Same steps as `ism/week-07/04`, with the standard error in place of $\sigma$.
2. **Vehicle ages.** 96, 16, $n = 36$, mean between 90 and 100: SE 2.667, $z$ -2.25 and 1.5, $0.9332 - 0.0122 = 0.9210$. Beside it one vehicle: 0.245 if ages are normal. Averages vary less than single values.
3. **Two more**, reader first. Tire store 85, 9, 40, at least 87: $z = 1.41$, 0.0793. Shoppers 448, 21, 49, between 441 and 446: SE 3, $z$ -2.33 and -0.67, 0.2415.
4. **Backwards.** Teller 3.10, .40: $n = 16$, SE .1, at least 3: 0.8413; 85% of means lie below $3.10 + 1.04 \times 0.1 = 3.204$; $n = 64$: 3.152. With $n = 16$ the times must be roughly normal.
5. **When the sample is a good part of the population.** Drawing without replacement: multiply the SE by $\sqrt{\frac{N - n}{N - 1}}$. It is 0.841 for $N = 100$ and 0.985 for $N = 1000$ with $n = 30$. Leave it out when $\frac nN < 0.05$. At $n = N$ it is 0: nothing left to be unsure of.
6. **350 employees**, 37.6, 8.3, $n = 45$ (12.9%), mean below 40: SE $1.237 \times 0.935 = 1.157$, $z = 2.07$, 0.9808. Without the correction $z = 1.94$, 0.9738.
7. **Exam questions**, answers closed. 70, 3, 49, 69 to 71: $z = \pm 2.33$, 0.980 (`2025-06-midsem-makeup` Q1b). Beyond the table, so about 1 or 0: 40, 5, 50, 35 to 45: $z = \pm 7.07$ (`2024-07-midsem-regular` Q8); 25, 4, 45: 20 to 30 about 1, above 28 about 0, below 28 about 1 (`2024-01-midsem-regular` Q4b);
   15, 2, 35, 12 to 17: $z$ -8.87 and 5.92, about 1 (`2023-01-midsem-makeup-dse` Q5). Scores 75, 10, 25, above 78: 0.0668.

Figures: (1) single vehicles and means of 36 on one axis, 90 to 100 shaded in both; (2) a mean axis above a $z$ axis; (3) the correction factor against $\frac nN$, the 5% mark shown; (4) $z = 7$ on an axis whose table ends near 3.5.
No student questions in this stretch.

## 04-the-sampling-distribution-of-a-proportion.md: "[Draft] The sampling distribution of a proportion"

Transcript 01:19:42 to 01:51:03. S7 slides 47 to 51, 66, 67.

1. **Share of people, in place of an average.** Population proportion $P = \frac mN$, sample proportion $\hat p = \frac xn$. 30 of 100 workers in a union: $\hat p = 0.30$.
2. **A proportion is a mean of 0s and 1s.** So `ism/week-06/07` gives mean $P$ and standard error $\sqrt{\frac{PQ}{n}}$, $Q = 1 - P$ (added reason).
3. **When it is close to normal.** $nP > 15$ and $nQ > 15$. $Z = \frac{\hat p - P}{\sqrt{PQ/n}}$. The **population** values go under the root. Finite population: the same correction as post 03.
4. **Which number is which?** The population one is stated as true or claimed for everyone; the sample one goes with a sample size.
5. **A cure rate of 60%.** $n = 120$, at least 50% cured: 72 and 48, SE 0.0447, $z = -2.24$, 0.9875.
6. **Election night.** Forecast a win at 55% or more of $n = 100$. True share .501: 0.1635; .60: 0.8461; .49: 0.1151. With $n = 400$: 0.0250, 0.9793, 0.0082. A larger sample makes both wrong calls rarer when the share is far from 55%.
7. **Exam question.** $P = .4$, $n = 200$, .40 to .45: SE 0.0346, $z = 1.44$, 0.425 (`2024-04-endsem-makeup` Q3a).
8. **Test yourself**, answers closed. The count form gives the same: 60 or more of 120 with $\mu = 72$, $\sigma = 5.37$, $z = -2.24$. The continuity correction is left out for proportions here, as the deck does.

Figures: (1) many samples of 120 as dots around .6; (2) the bell for $\hat p$ with .5 and the area to its right, and its mirror at 2.24; (3) election bells for $n$ = 100 and 400 with the 55% line.

Kept questions: 01:30:17 ($Q = 1 - P$); 01:34:08 and 01:38:48 (which is which); 01:34:44, 01:37:56, 01:40:39 (use $0.6 \times 0.4$: the $0.5 \times 0.5$ version gives -2.19).

## 05-confidence-intervals-and-sample-size.md: "[Draft] Confidence intervals and sample size"

**Not taught in class.** S7 slides 52 to 64, 69.

1. **One number is never exactly right.** A mean of 510 minutes from 85 bills. A **point estimate** against an **interval estimate**.
2. **Turning post 03 round.** 95% of sample means lie within 1.96 standard errors of $\mu$, so $\mu$ lies within 1.96 standard errors of 95% of sample means. Interval: $\bar x \pm z_{\alpha/2}\frac{\sigma}{\sqrt n}$; the part after $\pm$ is the **margin of error**.
   Conditions: random sample, $\sigma$ known, population normal or $n \ge 30$.
3. **$\alpha$ and $z_{\alpha/2}$.** $\alpha$ is both tails together. 90%: 1.645; 95%: 1.96; 98%: 2.33; 99%: 2.576 (2.58 in the deck).
4. **Phone bills.** 510, 46, 85, 95%: $510 \pm 9.78$, 500.22 to 519.78.
5. **What 95% means.** The method catches $\mu$ in 95% of samples. $\mu$ does not move; the interval does. For one computed interval do not say "$\mu$ is inside with probability .95".
6. **Wider or narrower.** More confidence widens it: phone bills 8.21, 9.78, 12.85 at 90, 95, 99%. Four times the sample halves it.
7. **Finite population.** 800 engineers, $n = 50$, 34.3, 8, 98%: margin $2.64 \times 0.969 = 2.55$, 31.75 to 36.85.
8. **How large a sample?** $n = \left(\frac{z\sigma}{e}\right)^2$, **always rounded up**. SD 14, margin 2.5, 99%: 208.1, so 209 (`2025-06-midsem-makeup` Q3a). SD 400: within 50, 246; within 25, 984. SD 15, margin 2.5, 99%: 239.
9. **A proportion.** $\hat p \pm z_{\alpha/2}\sqrt{\frac{\hat p\hat q}{n}}$: 630 of 1200, 95%: $0.525 \pm 0.0283$, 0.497 to 0.553. The true $P$ is unknown, so $\hat p$ goes under the root.
10. **Exam questions**, answers closed. Trade with India: 10.455, 7.7, 44, 90%: 8.545 to 12.365. Dinner: 24.80, 5, 49, 95%: margin 1.40, 23.40 to 26.20. Circuits 2.00, .35, 11, 99%: 1.728 to 2.272, small $n$ so the population must be normal (`2024-04-endsem-makeup` Q3b).
    Bulbs 990, 50, 40, 99%: 969.63 to 1010.37, and the stated 1000 is not used (`2026-03-endsem-makeup` Q1b).
11. **Difference of two means**, one short paragraph: $(\bar x_1 - \bar x_2) \pm z_{\alpha/2}\sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}}$ for two large independent samples. The deck has no example and no paper asks it.

Figures: (1) 20 intervals from 20 samples, one missing $\mu$, with "about 1 in 20" noted; (2) the bell with $1 - \alpha$ in the middle and $\frac\alpha2$ in each tail; (3) three intervals at three levels; (4) $n$ needed against the margin.

## 06-the-t-chi-square-and-f-distributions.md: "[Draft] The t, chi-square and F distributions"

**Not taught in class.** S6 slides 70 to 74; S7 slide 68. An introduction: what each is for, its shape, its degrees of freedom.

1. **When $\sigma$ is not known.** Putting $s$ in its place adds a second source of error, worst when $n$ is small.
2. **Student's t.** $t = \frac{\bar x - \mu}{s/\sqrt n}$ with $n - 1$ degrees of freedom, from a normal population. Bell shaped, heavier tails, close to $Z$ as $n$ grows. Table: 95% values 2.571, 2.228, 2.093, 2.042, 1.96 for 5, 10, 19, 30 and unlimited degrees of freedom. Reading a t table: row for the degrees, column for one tail.
3. **t intervals.** $\bar x \pm t\frac{s}{\sqrt n}$. $n = 20$, 250, 25, SE 5.590: 90% (1.729): 240.3 to 259.7; 95% (2.093): 238.3 to 261.7; 99% (2.861): 234.0 to 266.0. More confidence, wider interval (`2024-02-midsem-makeup` Q4b).
   Cheque fees of 23 banks: 23, 4.602, $t = 2.074$: 21.01 to 24.99. Cadence of 20 men: 0.9255, 0.0809: 0.888 to 0.963 (`2026-02-endsem-regular` Q7a).
4. **z or t?** $\sigma$ known: $z$. $\sigma$ unknown: $t$; with $n \ge 30$ the two are close and the deck uses $z$.
5. **Chi-square.** The sum of $k$ squares of **independent** standard normals; $k$ degrees of freedom. Never negative, right skewed, mean $k$, variance $2k$. One square passes 3.84 with probability .05, because $1.96^2 = 3.84$. Used for a variance: $\frac{(n-1)s^2}{\sigma^2}$ has $n - 1$ degrees of freedom; later for counts in tables.
6. **How t is built.** $t = \frac{Z}{\sqrt{\chi^2_k/k}}$, $Z$ and $\chi^2$ independent. One line.
7. **F.** Compares two variances from independent normal samples: $F = \frac{S_1^2/\sigma_1^2}{S_2^2/\sigma_2^2}$, degrees $n_1 - 1$ and $n_2 - 1$. If the two population variances are equal it is $\frac{S_1^2}{S_2^2}$; put the larger on top. Variances 25 and 9: 2.78. Later used to compare several means.
8. **One table to keep**: which question, which statistic, which degrees of freedom.

Figures: (1) t for 2, 5 and 30 degrees of freedom against $Z$, tails enlarged; (2) chi-square for 1, 3, 6, 9; (3) F for one pair of degrees; (4) z and t intervals for the $n = 20$ case.

## 07-hypothesis-testing-with-the-z-test.md: "[Draft] Hypothesis testing: the z test for a mean and a proportion"

**Not taught in class.** S7 slides 5, 52. Past papers: no mid-sem of 13 asks a test; the end-sems and the practice questions ask exactly these shapes. Agree with the wording of `mid-sem-revision/03-statistical-methods`, "Hypothesis tests with the normal distribution".

1. **Is the machine underfilling?** Packets should weigh 500 g, $\sigma = 18$. 81 packets average 496. Bad luck, or a fault? Work it with post 03 first: if $\mu = 500$, SE is 2, $z = -2$, a mean this low has probability 0.0228.
2. **Two statements.** Null hypothesis $H_0$: the claim taken as true for the calculation, holds the equals sign. Alternative $H_1$: what the evidence would have to show. About $\mu$ or $P$, never about $\bar x$. $H_1$ picks the tail: $<$ left, $>$ right, $\ne$ both. Choose it before seeing the data.
3. **Significance level and critical value.** $\alpha$ is the chance, set in advance, of rejecting a true $H_0$. One tail: 1.645 (5%), 2.326 (1%). Two tails: 1.96 (5%), 2.576 (1%).
4. **The packets, finished.** $H_0: \mu = 500$, $H_1: \mu < 500$; $-2 < -1.645$, reject: evidence of underfilling (`2026-03-endsem-makeup` Q5).
5. **The p value.** The chance, if $H_0$ is true, of a statistic at least this extreme. Reject when it is below $\alpha$. Packets: 0.0228. Double it for two tails: 0.0455. It is not the chance that $H_0$ is true.
6. **Two ways to be wrong.** Table. Type I: reject a true $H_0$, probability $\alpha$. Type II: keep a false one, probability $\beta$. Packets: reject below 496.71. If the true mean is 495, $\beta = 0.196$; if 498, 0.741. At $\alpha = 1\%$ (reject below 495.35) $\beta$ at 495 rises to 0.431; with $n = 162$ and $\alpha = 5\%$ it falls to 0.029.
   So "do not reject" is not "proved true".
7. **Five steps**: hypotheses, $\alpha$, statistic, critical value or p value, conclusion in the words of the question.
8. **More tests of a mean.** Fuel use, claim at least 35, $\sigma = 2.8$, 49 cars, 34.2: $z = -2.00$, reject (Practice Questions 3.1). A tool said to save 20 minutes, $\sigma = 7.5$, 36 patients, 18.2: $H_1: \mu < 20$, $z = -1.44$, p 0.0749, do not reject at 5%; the risk left is a type II error, a tool weaker than claimed (`2026-02-endsem-regular` Q3b).
9. **A proportion.** $z = \frac{\hat p - P_0}{\sqrt{P_0Q_0/n}}$, with the **claimed** value under the root; $nP_0$ and $nQ_0$ above 15. Cure rate claimed 75%, 380 of 500, 1% level: $\hat p = .76$, SE 0.01936, $z = 0.516$, two tails 2.576, p 0.606: do not reject, the data agree with the claim (`2023-04-endsem-regular-dse` Q1a).
10. **Two proportions**, short. $H_0: P_1 = P_2$, pooled $\hat p = \frac{x_1 + x_2}{n_1 + n_2}$, SE $\sqrt{\hat p\hat q(\frac{1}{n_1} + \frac{1}{n_2})}$. Vaccination 180 of 300 and 135 of 250: pooled .5727, SE 0.0424, $z = 1.42$, below 1.96: no significant difference (`2026-02-endsem-regular` Q8).
    Test yourself: 110 of 200 and 120 of 250: $z = 1.48$, p 0.140, do not reject (Practice Questions 3.6).
11. **A test and an interval agree.** Two-tailed at 5%: reject $\mu_0$ exactly when it is outside the 95% interval. Phone bills (500.22 to 519.78): $\mu_0 = 500$, $z = 2.004$, reject; 505, $z = 1.00$, keep.
12. **If $\sigma$ is unknown**, the same steps with $t$ (post 06). Instrument check, 10 readings, 10.2, $s = 0.3$, claim 10: $t = 2.108$ against 2.262, do not reject (Practice Questions 3.8). The t, chi-square and F tests and the analysis of variance come later in the course.

Figures: (1) the bell under $H_0$, 5% left tail shaded, 496 marked; (2) left, right and two-tailed regions; (3) p value area beside $\alpha$ area; (4) bells for 500 and 495 with $\alpha$ and $\beta$ on either side of 496.71; (5) the 2 by 2 table of decisions.
No kept questions: no class. Answer in passing: why we do not "accept" $H_0$, and one tail or two.

## Course notes

**What the class said is in the mid-sem:**

- Bernoulli, binomial, Poisson and normal, each with its expected value and variance (01:51:33 to 01:55:10).
- A question may describe a situation and leave you to choose the distribution (01:55:33). Week 7 post 05 has the choice table.
- This lecture, up to the central limit theorem and its applications (01:59:15), which includes the sample mean, the finite population and the proportion.
- For the central limit theorem, the statement and its use, no proof (00:34:10). The derivations of $\mu_{\bar x}$ and $\sigma_{\bar x}$ are beyond the scope; remember the two formulas (00:44:55, 00:46:00). A question may ask for "the standard error" alone (01:08:45).

**What the class said is out:**

- t, F and chi-square: no questions on them (01:57:35).
- Confidence intervals and everything after them (01:59:15), hypothesis tests among them.
- Choosing a sample size, and further sampling techniques: after the mid-sem (00:13:27). Why the divisor is $n - 1$: a little beyond the scope, but use it (00:06:54).

**What says otherwise:** the official list says "covered up to: Hypothesis Testing". In lecture 1 the lecturer said the part of hypothesis testing taught before the mid-sem uses the normal distribution and is included; none was then taught. In lecture 7 interval estimation was to be included (week 7, 01:58:36).
Past mid-sems asked confidence intervals or sample size in 2 of 13 papers (`2024-02-midsem-makeup` Q4b, `2025-06-midsem-makeup` Q3a), t in one of those, and a hypothesis test in none. Reading order for revision: posts 01 to 04 first, then 05, then 07, then 06.

**Other remarks:** the tire store and shoppers examples are for self-study (01:07:42), as are the practice problems on the central limit theorem (01:50:33). Drawing the Excel histogram is not needed (00:29:36). No marks or date were given.

**Mistakes a reader could meet in their own notes, with the right fact:**

- S7 slide 51, copied in class at first: under the root it is $0.6 \times 0.4$. A student found it (01:40:39). The ink that calls 0.6 the sample proportion is wrong too.
- S7 slide 24: the pair (59, 54) should be (69, 54), and the mean of 68 and 54 is 61. Slide 38: $q_2 = 1 - p_2$.
- S7 slide 55: $\alpha$ is both tails together. Slide 61: the upper limit has a plus. Slide 68 needs t and does not say so. Slide 69: 983.45, not 983.41; the answer 984 stands.
- S6 slide 70: the normals must be independent. Slide 72: no square root over the top, and chi-square is divided by $n - 1$.
- "Large" in the theorem is the size of each sample; the answer in class was hard to follow.
- `2026-02-endsem-regular` Q8: the key prints $z \approx 1.47$; it is 1.42. Q7a: the key rounds the mean to 0.93, so its interval is a little off.

## Where the past-paper types are worked (weeks 6 to 8)

| Type | Post |
| --- | --- |
| pmf with $k$, mean, variance, $V(aX + b)$ | week 6 post 01 |
| pdf or CDF with $k$ | week 6 post 03 |
| joint table, joint pmf formula, building a table | week 6 post 04 |
| joint density | week 6 post 05 |
| conditional from a joint | week 6 post 06 |
| binomial, $n$ and $p$ from mean and variance, expected counts | week 6 post 07 |
| Poisson, and in place of the binomial | week 7 post 01 |
| normal areas, counts, cut-off, limits, rounding | week 7 post 04 |
| normal in place of the binomial | week 7 post 05 |
| sample mean; which distribution it follows | posts 03; 02 |
| sample proportion | post 04 |
| z interval, sample size | post 05 |
| t interval | post 06 |
| z tests | post 07 |

## Shared terms

| Term | Defined in |
| --- | --- |
| sampling distribution, standard error | 01 |
| central limit theorem | 02 |
| finite population correction factor | 03 |
| population proportion $P$, sample proportion $\hat p$ | 04 |
| point estimate, interval estimate, confidence interval, confidence level, margin of error, $z_{\alpha/2}$ | 05 |
| Student's t, chi-square and F distributions (degrees of freedom: week 7 post 06) | 06 |
| null and alternative hypothesis, significance level, critical value, rejection region, p value, type I and type II error, one-tailed and two-tailed test, z test, pooled proportion | 07 |

Letters that clash: $P$ is the population proportion and also "probability of"; the p value is neither $p$ nor $\hat p$; $\alpha$ was the smoothing constant in week 5; $\beta$ is the type II probability here and a coefficient elsewhere; $F$ is the CDF in week 6 and a distribution here.
