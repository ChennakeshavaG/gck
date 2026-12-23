---
title: "Week 7"
description: "Poisson and normal distributions, the z table, the normal approximation to the binomial, and the move from populations to samples."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

This week adds two distributions and then turns to samples. The Poisson handles counts where there is no fixed number of trials, only an average rate, and the normal curve fits quantities built from many small effects. Both also stand in for a binomial that is too large to add up by hand, so the three sit together and you choose between them. Everything here rests on [week 6](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/), which introduced densities and the binomial, so read the posts in order.

The second half turns from known populations to samples. Until now the mean and the standard deviation were given. In practice you see a sample and work back. A mean computed from a sample changes from one sample to the next, so it is itself a random variable. A biased sample is not repaired by more rows picked the same way. [Week 8](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/) builds on this. It shows how the mean of a sample is distributed and why the normal curve appears there even when the population is not normal.

In machine learning, the training data is a sample. Any score or average you compute from it shifts with the sample you happened to draw.

No integral has to be worked out this week. Every normal question is turned into one curve, the standard normal, and read from one table, the z table.

## By the end of this week

- Say whether a count suits the Poisson: independent events, a steady rate, one at a time.
- Change the average to the stretch the question asks about, before anything else.
- Turn "at least", "at most", "more than", "fewer than" and "between" into a sum, and use the complement when the list has no end.
- Use the Poisson with mean $np$ in place of a binomial, and say when it fits badly.
- Say what the mean and the standard deviation do to the normal curve, and use 68, 95, 99.7.
- Turn a value into $z$ and read the table for below, above, between and outside, with negative $z$ too.
- Tell which kind of z table is in front of you.
- Go back from a share to a value, such as the mark that starts the top 5%; find a missing mean or standard deviation.
- Turn a share into a number of people; handle values rounded to the nearest unit.
- Check $np$ and $nq$, then use the normal curve for a binomial with the half step (continuity correction).
- Choose between exact binomial, Poisson and normal.
- Tell a parameter from a statistic, and an estimator from an estimate.
- Say which part of an error a larger sample shrinks (random error) and which it does not (bias).
- Name the ways of picking a sample, and work out a systematic pick and a stratified split.
- Explain why a sample mean is a random variable.

## If your class notes say something else

- A computer that crashes once every 4 months, asked about a 4-month period: the average is 1, not 4. $P(\text{no crash}) = e^{-1} \approx 0.3679$. The slide's hint uses 4. See [The Poisson distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/01-the-poisson-distribution/).
- Cafeteria at 0.3 customers a minute: the typed question says the next 5 minutes, but the handwriting changes it to the next 1 minute. For 1 minute the answer is 0.0744, for 5 minutes 0.1120. See [The Poisson distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/01-the-poisson-distribution/).
- Class used both $\lambda$ and $\lambda t$ for one number: the average for the stretch asked about. The posts write $\lambda$ for it. In $\lambda t$, the $\lambda$ is the rate for one unit. See [The Poisson distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/01-the-poisson-distribution/).
- 3 standard deviations each side hold 99.7%. The class notes also have 99.97 and 99.75, which are wrong. See [The normal distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/).
- Not every quantity becomes normal with enough data. Incomes stay lopsided however many you collect. A child growth chart of weight against age is not a normal curve; at one age the weights may be roughly normal. See [The normal distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/).
- The density of the standard normal has no $\sigma$ in it, because its standard deviation is 1. One slide leaves the $\sigma$ in. See [The standard normal distribution and the z table](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/).
- 0.0495 is $P(Z < {-1.65})$. The slide leaves out the minus sign. See [The standard normal distribution and the z table](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/).
- At most 20 of 40 clouds, chance 0.62: the answer is 0.0808, not 0.808. A left area for a negative $z$ is always below 0.5. See [The normal approximation to the binomial](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/05-the-normal-approximation-to-the-binomial/).
- The slide lists the half-step rules without a reason, and class did not explain them. The post does. The 15 in $np \ge 15$ and $nq \ge 15$ is a rule of thumb; many books use 5 or 10. See [The normal approximation to the binomial](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/05-the-normal-approximation-to-the-binomial/).
- Dividing by $n - 1$ makes the sample variance unbiased. It does not change the sample mean, which needs no such correction. The deviations are measured from the sample mean, not from $\mu$. See [Populations, samples and statistics](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/06-populations-samples-and-statistics/).
- Ten wage samples: the last wage of sample 2 is 3240, not 3280; only then is its mean 2830.18. See [Populations, samples and statistics](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/06-populations-samples-and-statistics/).

## For the exam

Counts below are from 13 past mid-sem papers, each 30 marks, closed book. Steps carry marks. The standard normal table is given. Remember the binomial formula, the Poisson mean and variance (both $\lambda$), and the normal density. Deriving the Poisson mean is not asked. The $t$ and chi-square distributions, on the same slides, are not needed for this exam.

### Normal distribution and the z table

In 10 of the 13, including three of the newest four, worth 2 to 5 marks.

| Asked | Papers |
| --- | --- |
| below, above or between | 7 |
| a number of people out of $N$ | 2 |
| the share outside two limits, with a comment (December 2025, 5 marks) | 1 |
| the value that starts the top 5% (January 2026) | 1 |
| "to the nearest ohm" | 1 |
| one exact value, probability 0 | 1 |

- Method: write what is asked, sketch, turn each limit into $z$, read the table, subtract, answer in the words of the question.
- The December 2025 key gives 3.5 marks for the calculation and 1.5 for the comment. Always write what the number means.
- Using the variance as the standard deviation costs marks. July 2024 gave a variance of 4, so the standard deviation is 2.
- Two more slips: forgetting $1$ minus, and stopping at the share inside the limits when the share outside is asked.
- Counts of people may add to one less than the total, through rounding. Say so: one key gave a mark for it.

### Poisson

In 8 of the 13, all of the newest four, worth 2 or 3 marks a part (5 in one paper with two parts).

| Asked | Papers |
| --- | --- |
| the rate changed to a new length, time or count | 3 |
| in place of a binomial, once with a count out of 10,000 packets | 2 |
| binomial and Poisson values side by side | 3 |
| the mean given | 1 |

- The January 2026 key gives a mark for naming the distribution and its mean. Write that line first.
- Side by side: say why they differ. The Poisson is close only when $p$ is small. With $n = 20$, $p = 0.6$ and exactly 5, the binomial gives 0.0013 and the Poisson 0.0127. With $n = 40$, $p = 0.15$ and exactly 5, they give 0.1692 and 0.1606. One key calls the Poisson value the larger there, but it is the smaller.
- "More than 4" is $1$ minus $P(0)$ through $P(4)$. "At least 2" is $1$ minus $P(0)$ and $P(1)$.
- The class rule for using the Poisson: $n \ge 100$ and $np \le 10$. Papers also ask for it with a smaller $n$.

### Normal in place of the binomial

In 4 of the 13, none of the newest four, worth 3 or 4 marks.

- Write $np$ and $nq$ and check both against 15, then the mean, the standard deviation, the half step, $z$.
- One key takes a mark off when the half step is missing.
- Strictly between 50 and 80 becomes 50.5 to 79.5; at least 30 becomes 29.5.
- Look at $z$ first. In two papers every value lay far from the mean and the answers were about 0.

### Populations, samples and ways of sampling

No question in the 13 papers is only about these. They are the base for the sample mean, which appears in 5 of the 13 and belongs to week 8.

### Practise by hand

Values of the z table for these: $F(0.75) = 0.7734$, $F(1.25) = 0.8944$, $F(1.5) = 0.9332$, $F(1.58) = 0.9429$, $F(1.75) = 0.9599$.

1. A road has 0.5 potholes per km on average, and the count is Poisson. For 7 km, find the probability of none, of at most 2, and of more than 4.
2. 0.4% of screws are bad, independently. They come 50 to a box, and there are 5000 boxes. With the Poisson, how many boxes have no bad screw, and how many have exactly one?
3. Marks are normal with mean 60 and standard deviation 8. Find $P(X < 72)$ and $P(54 < X < 70)$. How many of 400 students are above 72? Which mark starts the top 10%?
4. Rods are normal with mean 10 cm and standard deviation 0.04 cm. The allowed lengths are 9.93 to 10.05 cm. What share is rejected, and what does it say about the process?
5. A binomial has $n = 150$ and $p = 0.4$. With the normal curve, find the probability of at least 70, and of strictly between 50 and 70.

> **Answers.**
>
> 1. $\lambda = 0.5 \times 7 = 3.5$. None: 0.0302. At most 2: 0.3208. More than 4: 0.2746.
> 2. $\lambda = 50 \times 0.004 = 0.2$. None: 0.8187, about 4094 boxes. Exactly one: 0.1637, about 819 boxes.
> 3. $z = 1.5$, so 0.9332. Then $z = -0.75$ and $1.25$, so $0.8944 - 0.2266 = 0.6678$. Above 72: $400 \times 0.0668$, about 27 students. Top 10%: $60 + 1.28 \times 8 = 70.24$.
> 4. $z = -1.75$ and $1.25$. Inside: $0.8944 - 0.0401 = 0.8543$. Rejected: 0.1457, about 1 rod in 7, which is too many. More rods are too long than too short, so lower the mean a little and, above all, reduce the spread.
> 5. $np = 60$ and $nq = 90$, both at least 15, and $\sigma = 6$. At least 70: from 69.5, $z = 1.58$, so 0.0571. Strictly between: 50.5 to 69.5, so $2 \times 0.9429 - 1 = 0.8858$.

All topics ranked, with a worked question each: [Statistical Methods: mid-sem revision](/library/ai-ml-course/semester-1/mid-sem-revision/03-statistical-methods/).

A full paper to sit: [Statistical Methods: practice paper for the mid-sem](/library/ai-ml-course/semester-1/mid-sem-revision/07-statistical-methods-practice-paper/).
