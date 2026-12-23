---
title: "Week 8"
description: "Sampling distributions, the central limit theorem, confidence intervals and hypothesis tests."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

[Week 7](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/) ended with a fact that changes everything: the mean of a sample is itself a random variable, different each time you draw a new sample. This week works out how that random variable behaves. Its centre is the population mean. Its spread is the standard error, $\sigma / \sqrt{n}$. Its shape, for a large enough sample, is close to normal regardless of the population: the central limit theorem. With these three results the z table from Week 7 answers questions about a sample mean or a sample proportion.

Then the direction turns round. In practice you know the sample and not the population. A confidence interval gives a range for the unknown mean. A hypothesis test asks whether a sample speaks against a claimed value. The t distribution does the same work when $\sigma$ is unknown. All of this matters directly for machine learning: accuracy on a test set is a sample proportion, the average loss of a batch is a sample mean, and four times the rows halves the standard error. Later in the course these ideas lead to chi-square and F tests and comparing several means.

You will need the z table and the idea of a population versus a sample from Week 7: [The standard normal and the z table](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/) and [Populations, samples and statistics](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/06-populations-samples-and-statistics/).

Posts 1 to 4 were taught in class: read these first, in order. Posts 5, 6 and 7 (intervals; t, chi-square and F; tests) were not taught in class yet. For the exam read 5, then 7, then 6.

## By the end of this week

- Explain what a sampling distribution is, and list one by hand for a very small population
- Tell the standard deviation of single values from the standard error of a mean, and pick the right one for a question
- Say how much larger a sample must be to halve the standard error (four times)
- State the central limit theorem with its conditions, and say what it does not claim
- Decide if a sample mean may be treated as normal, from n and the population's shape
- Find the probability that a sample mean lies in a range, and go back from a probability to a mean
- Say when a finite population needs the correction factor, and use it
- Tell P from $\hat{p}$, and find probabilities for a sample proportion
- Build a confidence interval for a mean or a proportion, and say what 95% does and does not mean
- Work out the sample size for a wanted margin of error, rounded up
- Choose between z and t, and read a t table
- Say what chi-square and F are used for
- Carry out a z test for a mean, a proportion or two proportions in five steps, with a critical value or a p value
- Tell a type I error from a type II error, and say why "do not reject" does not prove the claim

## If your class notes say something else

- "Large" in the central limit theorem means n, the size of each sample. It is not the number of samples: 64 samples of size 2 are still n = 2. [The central limit theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/02-the-central-limit-theorem/)
- 60% of patients cured, 120 patients, at least 50% cured: under the root goes 0.6 x 0.4. The slide prints 0.5 x 0.5, which would give z = -2.19. The right z is -2.24 and the answer is 0.9875. [The sampling distribution of a proportion](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/04-the-sampling-distribution-of-a-proportion/)
- In the same example 0.6 is the population proportion P. The handwriting calls it the sample proportion. The top of z is $\hat{p} - P$, in that order; the handwriting has it turned round, which flips the sign. [The sampling distribution of a proportion](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/04-the-sampling-distribution-of-a-proportion/)
- Class asks for nP and nQ above 15; the posts write 15 or more. It is a rule of thumb; other books use 5 or 10. [The sampling distribution of a proportion](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/04-the-sampling-distribution-of-a-proportion/)
- In a confidence interval, $\alpha$ is the area of both tails together and $\alpha/2$ is the area of each tail. The slide says it the other way round. [Confidence intervals and sample size](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/05-confidence-intervals-and-sample-size/)
- Bounced cheque fees at 23 banks, answer 21.01 to 24.99 dollars: this comes from t = 2.074 with 22 degrees of freedom. The slide does not say so, and z does not give this answer. [The t, chi-square and F distributions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/06-the-t-chi-square-and-f-distributions/)
- The slide says t is for $\sigma$ unknown and n below 30. What decides is whether $\sigma$ is known. With $\sigma$ known and a normal population, z is right even for a small n. With only s, t is right for any n from a normal population; from about 30 on, z is close to it. [The t, chi-square and F distributions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/06-the-t-chi-square-and-f-distributions/)
- How t is built: Z over the root of ($\chi^2$ divided by $n - 1$). One slide puts an extra root over the top and turns the $n - 1$ upside down. [The t, chi-square and F distributions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/06-the-t-chi-square-and-f-distributions/)
- Chi-square is a sum of squares of standard normals that are independent. The slide leaves out "independent". [The t, chi-square and F distributions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/06-the-t-chi-square-and-f-distributions/)

## For the exam

### What is in and what is out

Two sources disagree. The official syllabus list runs up to hypothesis testing. In class it was said that t, F, chi-square, confidence intervals and what follows them, choosing a sample size, and derivations are not in this mid-sem. Also said in class: everything of this lecture up to the central limit theorem and its applications is in; that covers the sample mean, the finite population and the proportion.

Learn posts 1 to 4 fully first. Then intervals and tests, shorter, because the official list has them. t, chi-square and F last.

Remember by heart, said in class: mean of the sample means equals $\mu$; standard error equals $\sigma / \sqrt{n}$. For the central limit theorem only the statement and its use, no proof. A question may ask for "the standard error" alone; for a finite population that includes the correction factor. The z table is given. A question may describe a situation and leave you to choose the distribution.

Counts below are from 13 past mid-sem papers of 30 marks.

### Sample mean and the central limit theorem

In 5 of the 13 papers, one of the newest four (June 2025, 2 marks), 2 to 4 marks each.

The probability that a sample mean lies in a range: 4 papers. Which distribution the sample mean follows: 1 paper, the makeup of July 2024, 3 marks.

The July 2024 regular key gives 1 mark for the set-up, 1 for z, 1 for the answer. Write the standard error and z even when the answer is obvious.

In three of the four range questions z was far beyond the table, so the answer is about 1 or about 0. June 2025 was an ordinary one: 0.980.

"Which distribution": normal population, any n: normal. Otherwise close to normal for large n. For a binomial population the sample mean is not binomial, because it can fall between whole numbers. The key of the July 2024 makeup argues from the numbers instead: a binomial with n = 45 and mean 10 would have SD 2.79, and the SD given is 2.

Slip that costs marks: dividing by $\sigma$ and not by the standard error.

### Sample proportion and finite population

In class both are part of the exam. No mid-sem of the 13 asked them. One end-sem asked a proportion between 0.40 and 0.45 with n = 200, 3 marks.

### Intervals, tests and t

Confidence intervals and sample size (official list yes, class no): in 2 of the 13. February 2024, 4 marks: three confidence levels for one sample of 20 with $\sigma$ unknown, so t, and a comment on the width. June 2025, 2 marks: sample size for a margin, 208.1, so 209.

t, chi-square, F (class: no questions on them): only that same February 2024 part, with t.

Hypothesis tests (official list yes, class stopped before them): in none of the 13 mid-sems. End-sem papers ask one mean, one proportion, two proportions, 2 to 5 marks. Steps: both hypotheses, level, z, critical value or p value, conclusion in the words of the question. In the two-cities question (180 of 300 and 135 of 250) one key prints z = 1.47; it is 1.42, with the same decision.

### Practise by hand

Use the z table values: F(0.67) = 0.7486, F(1.29) = 0.9015, F(1.5) = 0.9332, F(1.6) = 0.9452, F(1.83) = 0.9664, F(2) = 0.9772.

**Taught in class:**

1. Response times have mean 200 ms and SD 30 ms. Random sample of 36. The standard error? P(sample mean between 190 and 208)?

2. Mean 12 minutes, SD 3 minutes, sample of 50. P(sample mean between 10 and 14)? And for one single value, if the values are normal?

3. 300 employees, 50 picked at random, nobody twice. Weights have mean 64 kg and SD 12 kg. P(sample mean below 66)?

4. 20% of all users click a banner. Random sample of 400. P(at least 23% click)?

5. Which distribution does the sample mean follow, with which mean and standard error? (a) 36 counts from a Poisson population with mean 4. (b) 10 values from a normal population with mean 50 and SD 5.

**On the official list only:**

6. A random sample of 64 has mean 30; $\sigma = 4$ is known. The 95% interval? The sample size for a margin of at most 0.6 at 95%?

7. A mean is claimed to be 40; $\sigma = 6$ is known. A random sample of 100 has mean 38.9. Has the mean fallen, at 5%? At 1%?

> **Answers.** (1) 5 ms; z = -2 and 1.6; 0.9452 - 0.0228 = 0.9224. (2) SE 0.424, z = -4.71 and 4.71, about 1; single value z = -0.67 and 0.67, 2 x 0.7486 - 1 = 0.4972. (3) 50/300 = 16.7%, so the factor is needed: 0.914; SE 1.697 x 0.914 = 1.552; z = 1.29; 0.9015. (4) nP = 80, nQ = 320; SE 0.02; z = 1.5; 0.0668. (5a) Not Poisson, since a mean can fall between whole numbers; close to normal, mean 4, SE $\sqrt{4}/6$ = 0.333. (5b) Exactly normal, mean 50, SE 1.58. (6) SE 0.5, margin 0.98, 29.02 to 30.98; 170.7, so 171. (7) H0: $\mu$ = 40, H1: $\mu$ < 40; SE 0.6; z = -1.83, below -1.645: reject at 5%. p value 0.0336. At 1% the critical value is -2.326: do not reject.

All topics ranked, with a worked question each: [Statistical Methods: mid-sem revision](/library/ai-ml-course/semester-1/mid-sem-revision/03-statistical-methods/). A full paper to sit: [Statistical Methods: practice paper for the mid-sem](/library/ai-ml-course/semester-1/mid-sem-revision/07-statistical-methods-practice-paper/).
