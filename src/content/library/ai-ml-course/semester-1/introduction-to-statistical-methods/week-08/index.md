---
title: "Week 8"
description: "Sampling distributions, the central limit theorem, confidence intervals and hypothesis tests."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

[Week 7](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/) ended with a fact this week builds on: the mean of a sample is itself a random variable, different each time you draw a new sample. This week works out how that random variable behaves. Its centre is the population mean. Its spread is the standard error, $\sigma / \sqrt{n}$. Its shape, for a large enough sample, is close to normal regardless of the population: the central limit theorem. With these three results the z table from week 7 answers questions about a sample mean or a sample proportion.

Then the direction turns round. In practice you know the sample and not the population. A confidence interval gives a range for the unknown mean. A hypothesis test asks whether a sample speaks against a claimed value. The t distribution does the same work when $\sigma$ is unknown. Later in the course these ideas lead to chi-square and F tests and comparing several means.

In machine learning, accuracy on a test set is a sample proportion, and the average loss of a batch is a sample mean. Four times the rows halves the standard error of either one.

You will need the z table and the idea of a population versus a sample from week 7: [The standard normal distribution and the z table](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/) and [Populations, samples and statistics](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/06-populations-samples-and-statistics/).

Posts 1 to 4 were taught in class: read these first, in order. Posts 5, 6 and 7 (intervals; t, chi-square and F; tests) were not taught in class yet. For the exam read 5, then 7, then 6.

## By the end of this week

- Explain what a sampling distribution is, and list one by hand for a very small population.
- Tell the standard deviation of single values from the standard error of a mean, and pick the right one for a question.
- Say how much larger a sample must be to halve the standard error (four times).
- State the central limit theorem with its conditions, and say what it does not claim.
- Decide if a sample mean may be treated as normal, from $n$ and the population's shape.
- Find the probability that a sample mean lies in a range, and go back from a probability to a mean.
- Say when a finite population needs the correction factor, and use it.
- Tell $P$ from $\hat{p}$, and find probabilities for a sample proportion.
- Build a confidence interval for a mean or a proportion, and say what 95% does and does not mean.
- Work out the sample size for a wanted margin of error, rounded up.
- Choose between $z$ and $t$, and read a t table.
- Say what chi-square and $F$ are used for.
- Carry out a z test for a mean, a proportion or two proportions in five steps, with a critical value or a p value.
- Tell a type I error from a type II error, and say why "do not reject" does not prove the claim.

## If your class notes say something else

- "Large" in the central limit theorem means $n$, the size of each sample. It is not the number of samples: 64 samples of size 2 are still $n = 2$. See [The central limit theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/02-the-central-limit-theorem/).
- 60% of patients cured, 120 patients, at least 50% cured: under the root goes $0.6 \times 0.4$. The slide prints $0.5 \times 0.5$, which would give $z = -2.19$. The right $z$ is $-2.24$ and the answer is 0.9875. See [The sampling distribution of a proportion](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/04-the-sampling-distribution-of-a-proportion/).
- In the same example 0.6 is the population proportion $P$. The handwriting calls it the sample proportion. The top of $z$ is $\hat{p} - P$, in that order; the handwriting has it turned round, which flips the sign. See [The sampling distribution of a proportion](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/04-the-sampling-distribution-of-a-proportion/).
- Class asks for $nP$ and $nQ$ above 15; the posts write 15 or more. It is a rule of thumb; other books use 5 or 10. See [The sampling distribution of a proportion](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/04-the-sampling-distribution-of-a-proportion/).
- In a confidence interval, $\alpha$ is the area of both tails together and $\alpha/2$ is the area of each tail. The slide says it the other way round. See [Confidence intervals and sample size](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/05-confidence-intervals-and-sample-size/).
- Bounced cheque fees at 23 banks, answer \$21.01 to \$24.99: this comes from $t = 2.074$ with 22 degrees of freedom. The slide does not say so, and $z$ does not give this answer. See [The t, chi-square and F distributions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/06-the-t-chi-square-and-f-distributions/).
- The slide says $t$ is for $\sigma$ unknown and $n$ below 30. What decides is whether $\sigma$ is known. With $\sigma$ known and a normal population, $z$ is right even for a small $n$. With only $s$, $t$ is right for any $n$ from a normal population; from about 30 on, $z$ is close to it. See [The t, chi-square and F distributions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/06-the-t-chi-square-and-f-distributions/).
- How $t$ is built: $Z$ over the root of ($\chi^2$ divided by $n - 1$). One slide puts an extra root over the top and turns the $n - 1$ upside down. See [The t, chi-square and F distributions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/06-the-t-chi-square-and-f-distributions/).
- Chi-square is a sum of squares of standard normals that are independent. The slide leaves out "independent". See [The t, chi-square and F distributions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/06-the-t-chi-square-and-f-distributions/).

## For the exam

### What is in and what is out

Two sources disagree. The official syllabus list runs up to hypothesis testing. In class it was said that $t$, $F$, chi-square, confidence intervals and what follows them, choosing a sample size, and derivations are not in this mid-sem. Also said in class: everything of this lecture up to the central limit theorem and its applications is in; that covers the sample mean, the finite population and the proportion.

Learn posts 1 to 4 fully first. Then intervals and tests, shorter, because the official list has them. Leave $t$, chi-square and $F$ for last.

Class asked for two formulas by heart: the mean of the sample means is $\mu$, and the standard error is $\sigma / \sqrt{n}$. For the central limit theorem you need the statement and its use, not the proof. A question may ask for "the standard error" alone; for a finite population that includes the correction factor. The z table is given. A question may describe a situation and leave you to choose the distribution.

Counts below are from 13 past mid-sem papers of 30 marks.

### Sample mean and the central limit theorem

In 5 of the 13 papers, including one of the newest four (June 2025, 2 marks), worth 2 to 4 marks.

| Asked | Papers |
| --- | --- |
| the probability that a sample mean lies in a range | 4 |
| which distribution the sample mean follows (makeup of July 2024, 3 marks) | 1 |

- The July 2024 regular key gives 1 mark for the set-up, 1 for $z$, 1 for the answer. Write the standard error and $z$ even when the answer is obvious.
- In three of the four range questions $z$ was far beyond the table, so the answer is about 1 or about 0. June 2025 was an ordinary one: 0.980.
- For "which distribution": if the population is normal, the sample mean is normal for any $n$. Otherwise it is close to normal for large $n$. For a binomial population the sample mean is not binomial, because it can fall between whole numbers. The key of the July 2024 makeup argues from the numbers instead: a binomial with $n = 45$ and mean 10 would have SD 2.79, and the SD given is 2.
- A slip that costs marks: dividing by $\sigma$ instead of the standard error.

### Sample proportion and finite population

In class both are part of the exam. No mid-sem of the 13 asked them. One end-sem asked a proportion between 0.40 and 0.45 with $n = 200$, 3 marks.

### Intervals, tests and t

**Confidence intervals and sample size** are on the official list and were ruled out in class. They came in 2 of the 13. February 2024, 4 marks: three confidence levels for one sample of 20 with $\sigma$ unknown, so $t$, and a comment on the width. June 2025, 2 marks: sample size for a margin, 208.1, so 209.

**$t$, chi-square and $F$**: class said there will be no questions on them. In the 13 papers only that same February 2024 part needed one, $t$.

**Hypothesis tests** are where the official list ends; class stopped before them. They came in none of the 13 mid-sems. End-sem papers ask one mean, one proportion, two proportions, 2 to 5 marks. Steps: both hypotheses, level, $z$, critical value or p value, conclusion in the words of the question. In the two-cities question (180 of 300 and 135 of 250) one key prints $z = 1.47$; it is 1.42, with the same decision.

### Practise by hand

Values of the z table for these: $F(0.67) = 0.7486$, $F(1.29) = 0.9015$, $F(1.5) = 0.9332$, $F(1.6) = 0.9452$, $F(1.83) = 0.9664$, $F(2) = 0.9772$.

**Taught in class:**

1. Response times have mean 200 ms and standard deviation 30 ms. A random sample of 36 is taken. What is the standard error? What is the probability that the sample mean is between 190 and 208 ms?
2. Waiting times have mean 12 minutes and standard deviation 3 minutes. For a random sample of 50, what is the probability that the sample mean is between 10 and 14? And for one single waiting time, if the times are normal?
3. A company has 300 employees, and 50 are picked at random, nobody twice. Weights have mean 64 kg and standard deviation 12 kg. What is the probability that the sample mean is below 66 kg?
4. 20% of all users click a banner. In a random sample of 400, what is the probability that at least 23% click?
5. Which distribution does the sample mean follow, with which mean and standard error? (a) 36 counts from a Poisson population with mean 4. (b) 10 values from a normal population with mean 50 and standard deviation 5.

**On the official list only:**

6. A random sample of 64 has mean 30, and $\sigma = 4$ is known. Find the 95% interval, and the sample size for a margin of at most 0.6 at 95%.
7. A mean is claimed to be 40, and $\sigma = 6$ is known. A random sample of 100 has mean 38.9. Has the mean fallen, at 5%? At 1%?

> **Answers.**
>
> 1. Standard error $30/6 = 5$ ms. $z = -2$ and $1.6$, so $0.9452 - 0.0228 = 0.9224$.
> 2. Standard error 0.424, so $z = \pm 4.71$, beyond the table: about 1. One waiting time: $z = \pm 0.67$, so $2 \times 0.7486 - 1 = 0.4972$.
> 3. $50/300$ is 16.7%, so the correction factor is needed: 0.914. Standard error $1.697 \times 0.914 = 1.552$. $z = 1.29$, so 0.9015.
> 4. $nP = 80$ and $nQ = 320$, both at least 15. Standard error 0.02, $z = 1.5$, so $1 - 0.9332 = 0.0668$.
> 5. (a) Not Poisson, since a mean can fall between whole numbers. It is close to normal, with mean 4 and standard error $\sqrt{4}/6 = 0.333$. (b) Exactly normal, with mean 50 and standard error $5/\sqrt{10} = 1.58$.
> 6. Standard error 0.5, margin $1.96 \times 0.5 = 0.98$: 29.02 to 30.98. Sample size: $(1.96 \times 4 / 0.6)^2 = 170.7$, so 171.
> 7. $H_0\!: \mu = 40$, $H_1\!: \mu < 40$. Standard error 0.6, $z = -1.83$, below $-1.645$: reject at 5%, there is evidence that the mean has fallen. The p value is $1 - 0.9664 = 0.0336$. At 1% the critical value is $-2.326$: do not reject.

All topics ranked, with a worked question each: [Statistical Methods: mid-sem revision](/library/ai-ml-course/semester-1/mid-sem-revision/03-statistical-methods/).

A full paper to sit: [Statistical Methods: practice paper for the mid-sem](/library/ai-ml-course/semester-1/mid-sem-revision/07-statistical-methods-practice-paper/).
