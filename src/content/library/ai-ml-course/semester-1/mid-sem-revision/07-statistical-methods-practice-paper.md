---
title: "Statistical Methods: practice paper for the mid-sem"
date: 2026-12-23
description: "A 30-mark practice paper with worked answers, matching the shape of recent exams."
---

This is a closed-book practice paper. Sit it at a desk with a pen, a calculator, and a table of standard normal areas (the z table, which gives the area to the left of $z$). The z table is also given in the real exam. Check your exam instructions for whether a calculator is allowed.

The paper has six questions, 5 marks each, 30 marks total, and two hours to do them. That shape matches the three most recent papers (June 2025, December 2025, January 2026), but every question and every number here is new.

**How to use it.** Give yourself about 20 minutes a question. Work every part on paper before you open the answers. Then mark your work step by step. The marks shown beside each step follow the way official keys split them, so they are a guide to how credit is given.

Six questions cannot cover every topic. Naive Bayes was a 5-mark question in both June and December 2025, and a joint density appeared in December 2025. Two spare questions at the end give you those: for a second sitting, swap spare question A for question 2 and spare question B for question 3.

One habit the keys reward: write down the events or name the distribution before you start calculating. Several official keys give a mark for that alone.

The facts behind every question are on the [Statistical Methods: mid-sem revision](/library/ai-ml-course/semester-1/mid-sem-revision/03-statistical-methods/) page.

## The paper

### Question 1 (5 marks)

Response times of a web service, in milliseconds, for ten requests:

$$
\begin{gathered}
42,\; 55,\; 47,\; 51,\; 49, \\
58,\; 44,\; 53,\; 46,\; 95
\end{gathered}
$$

**(a)** Find the mean and the five-number summary, and use the 1.5 IQR rule to look for outliers. Say which quartile method you use. **[3]**

**(b)** What do the centre, the spread and any extreme value say about the service? Is the extreme value ordinary variation, or something to look into? **[2]**

### Question 2 (5 marks)

A service runs in three regions that take 45%, 35% and 20% of the requests. The share of requests that time out is 1% in the first, 3% in the second and 6% in the third.

**(a)** Name the events and write the given values as probabilities. **[1]**

**(b)** What is the probability that a request times out? **[2]**

**(c)** A request timed out. What is the probability that it came from the third region? **[1]**

**(d)** Given the timeout, which region is most probable, and what is the probability that it was not the first? **[1]**

### Question 3 (5 marks)

$X$ is the number of alerts in an hour and $Y$ is the number of engineers on duty. Their joint distribution is:

| | $y = 1$ | 2 | 3 |
| --- | --- | --- | --- |
| $x = 0$ | 0.10 | 0.05 | 0.05 |
| $x = 1$ | 0.15 | $k$ | 0.10 |
| $x = 2$ | 0.05 | 0.15 | 0.15 |

**(a)** Find $k$ and both marginal distributions. **[2]**

**(b)** Find $P(Y = 2 \mid X = 1)$ and $P(X \ge 1 \mid Y \le 2)$. **[1]**

**(c)** Are $X$ and $Y$ independent? Give the reason. **[1]**

**(d)** Find the mean and the variance of $X$. **[1]**

### Question 4 (5 marks)

The time $X$, in hours, until a job finishes has density $cx$ for $0 \le x \le 2$, $c(6 - 2x)$ for $2 < x \le 3$, and $0$ elsewhere.

**(a)** Find $c$. **[1]**

**(b)** Find $P(1 < X < 2.5)$. **[2]**

**(c)** Find $E(X)$. **[2]**

### Question 5 (5 marks)

A machine fills bottles. The volume is normal with mean 500 ml and standard deviation 4 ml.

**(a)** What share of bottles holds between 494 and 507 ml? **[2]**

**(b)** Only 5% of bottles hold less than a certain volume. Find it. **[1]**

**(c)** 16 bottles are taken at random. Find the probability that their mean volume is between 498.5 and 501.5 ml. Why may the normal distribution be used with only 16 bottles? **[2]**

Values that may be used, where $F(z)$ is the area to the left of $z$: $F(1.50) = 0.9332$, $F(1.75) = 0.9599$, $z = 1.645$ for an area of 0.95.

### Question 6 (5 marks)

**(a)** A batch system has 0.6 failures per 100 jobs on average, and runs 300 jobs a day. Let $X$ be the number of failures in a day.

(i) Name a suitable distribution and its parameter.

(ii) Find $P(X \le 1)$.

(iii) Find $P(X > 2)$. **[3]**

**(b)** Of 5,000 records, 600 have a missing name, 450 a wrong date and 350 are duplicates. 150 have a missing name and a wrong date, 100 a missing name and are duplicates, 80 a wrong date and are duplicates, and 30 have all three faults.

(i) Find the probability that a record has at least one fault.

(ii) How many records are free of faults? **[2]**

## Two spare questions

### Spare question A (5 marks)

Training messages:

| Message | Class |
| --- | --- |
| server down now | Urgent |
| payment failed again | Urgent |
| team lunch now | Normal |
| weekly report sent again | Normal |

Classify "server failed again" with Naive Bayes and Laplace smoothing (add 1). **[5]**

### Spare question B (5 marks)

The joint density of $X$ and $Y$ is $f(x, y) = c(x + y)$ for $0 \le x \le 1$, $0 \le y \le 2$, and $0$ elsewhere.

**(a)** Find $c$. **[1]**

**(b)** Find both marginal densities. **[1.5]**

**(c)** Find $P(X < 0.5,\; Y < 1)$. **[1]**

**(d)** Are $X$ and $Y$ independent? **[0.5]**

**(e)** Find $E[X]$. **[1]**

## Answers

### Answer 1

> **Answers.**
>
> **(a)** Sort the data first so that positions are clear:
>
> $$
> \begin{gathered}
> 42,\; 44,\; 46,\; 47,\; 49, \\
> 51,\; 53,\; 55,\; 58,\; 95
> \end{gathered}
> $$
>
> The sum is 540, so the mean is $540 / 10 = 54.0$. **[0.5]**
>
> With $n = 10$ (even), the median is the average of the 5th and 6th values: $(49 + 51)/2 = 50$. **[0.5]**
>
> Using the $(n+1)/4$ position method for quartiles: the first-quartile position is $(10 + 1)/4 = 2.75$ and the third-quartile position is $3 \times 2.75 = 8.25$. That means we interpolate between sorted values:
>
> $$
> \begin{aligned}
> Q_1 &= 44 + 0.75 \times 2 \\
>     &= 45.5 \\
> Q_3 &= 55 + 0.25 \times 3 \\
>     &= 55.75
> \end{aligned}
> $$
>
> **[1]**
>
> Five-number summary: 42, 45.5, 50, 55.75, 95.
>
> The IQR is $55.75 - 45.5 = 10.25$, and $1.5 \times 10.25 = 15.375$. The fences are:
>
> $$
> \begin{aligned}
> \text{lower} &= 45.5 - 15.375 \\
>   &= 30.125 \\
> \text{upper} &= 55.75 + 15.375 \\
>   &= 71.125
> \end{aligned}
> $$
>
> **[0.5]**
>
> 95 is above the upper fence, so it is an outlier. **[0.5]**
>
> (An equally common quartile method takes the medians of each half: $Q_1 = 46$, $Q_3 = 55$, IQR = 9, fences 32.5 and 68.5. The value 95 is still an outlier.)
>
> **(b)** The mean (54.0) sits above the median (50) because one large value pulls it up. The median describes a usual request better. **[1]**
>
> The other nine values lie between 42 and 58, so the service is mostly steady. The value 95 is far outside the fence: it is worth looking into (a cold cache, a slow query, or a logging error) before deciding whether to keep it in the data. **[1]**

### Answer 2

> **Answers.**
>
> **(a)** Let $R_1$, $R_2$, $R_3$ be the event that the request came from region 1, 2, 3, and let $T$ be the event that it timed out. Writing the given shares as probabilities:
>
> $$
> \begin{aligned}
> P(R_1) &= 0.45 \\
> P(R_2) &= 0.35 \\
> P(R_3) &= 0.20
> \end{aligned}
> $$
>
> $$
> \begin{aligned}
> P(T \mid R_1) &= 0.01 \\
> P(T \mid R_2) &= 0.03 \\
> P(T \mid R_3) &= 0.06
> \end{aligned}
> $$
>
> **[1]**
>
> **(b)** The request must come from one of the three regions, so we use the law of total probability. Each term is the region's share of traffic times its timeout rate:
>
> $$
> \begin{aligned}
> P(T) &= 0.45 \times 0.01 \\
>   &\quad + 0.35 \times 0.03 \\
>   &\quad + 0.20 \times 0.06 \\
>   &= 0.0045 + 0.0105 \\
>   &\quad + 0.0120 \\
>   &= 0.027
> \end{aligned}
> $$
>
> **[2]**
>
> **(c)** We know the timeout happened and need the probability of a particular cause, so we apply Bayes' theorem. The numerator is the joint probability of region 3 and a timeout, and the denominator is the total we just found:
>
> $$
> \begin{aligned}
> P(R_3 \mid T)
>   &= \frac{0.0120}{0.027} \\
>   &= 0.444
> \end{aligned}
> $$
>
> **[1]**
>
> **(d)** The same calculation for the other two regions:
>
> $$
> \begin{aligned}
> P(R_1 \mid T)
>   &= \frac{0.0045}{0.027}
>   = 0.167 \\
> P(R_2 \mid T)
>   &= \frac{0.0105}{0.027}
>   = 0.389
> \end{aligned}
> $$
>
> The three posteriors add to 1 (0.167 + 0.389 + 0.444 = 1). The third region is the most probable source of the timeout, even though it handles the fewest requests, because its timeout rate is the highest.
>
> The probability that the timeout was not from the first region is $1 - 0.167 = 0.833$. **[1]**

### Answer 3

> **Answers.**
>
> **(a)** Every cell in a joint probability table must add to 1. The eight known cells add to 0.80, so $k = 0.20$. **[0.5]**
>
> The marginal distribution of $X$ comes from the row totals, and the marginal of $Y$ from the column totals:
>
> $$
> \begin{aligned}
> P(X=0) &= 0.20 \\
> P(X=1) &= 0.45 \\
> P(X=2) &= 0.35
> \end{aligned}
> $$
>
> $$
> \begin{aligned}
> P(Y=1) &= 0.30 \\
> P(Y=2) &= 0.40 \\
> P(Y=3) &= 0.30
> \end{aligned}
> $$
>
> **[1.5]**
>
> **(b)** For the conditional probability $P(Y=2 \mid X=1)$, divide the joint cell by the row total for $X = 1$:
>
> $$
> \begin{aligned}
> &\frac{P(X=1, Y=2)}{P(X=1)} \\
> &= \frac{0.20}{0.45} = 0.444
> \end{aligned}
> $$
>
> **[0.5]**
>
> For $P(X \ge 1 \mid Y \le 2)$, first collect the joint cells where $X \ge 1$ and $Y \le 2$. Those are the cells $(1,1)$, $(1,2)$, $(2,1)$ and $(2,2)$:
>
> $$
> \begin{aligned}
> &0.15 + 0.20 + 0.05 + 0.15 \\
> &= 0.55
> \end{aligned}
> $$
>
> The marginal $P(Y \le 2) = 0.30 + 0.40 = 0.70$, so:
>
> $$
> \frac{0.55}{0.70} = 0.786
> $$
>
> **[0.5]**
>
> **(c)** Two variables are independent only if every joint cell equals the product of its marginals. Check one cell: at $(0, 1)$ the joint probability is 0.10, but the product of its marginals is $0.20 \times 0.30 = 0.06$. These are not equal, so $X$ and $Y$ are not independent. One failing cell is enough to decide. **[1]**
>
> **(d)** The mean of $X$ uses the marginal of $X$:
>
> $$
> \begin{aligned}
> E(X) &= 0 \times 0.20
>   + 1 \times 0.45 \\
>   &\quad + 2 \times 0.35 \\
>   &= 1.15
> \end{aligned}
> $$
>
> For the variance, first find $E(X^2)$:
>
> $$
> \begin{aligned}
> E(X^2) &= 0 \times 0.20
>   + 1 \times 0.45 \\
>   &\quad + 4 \times 0.35 \\
>   &= 1.85
> \end{aligned}
> $$
>
> $$
> \begin{aligned}
> \text{Var}(X) &= E(X^2) - [E(X)]^2 \\
>   &= 1.85 - 1.3225 \\
>   &= 0.5275
> \end{aligned}
> $$
>
> **[1]**

### Answer 4

> **Answers.**
>
> **(a)** For a valid density, the total area under $f$ must be 1. The density is two pieces, so integrate each. The first piece, $cx$ from 0 to 2:
>
> $$
> \int_0^2 cx \, dx
> = c \cdot \frac{x^2}{2}\bigg|_0^2
> = 2c
> $$
>
> The second piece, $c(6 - 2x)$ from 2 to 3:
>
> $$
> \begin{aligned}
> &\int_2^3 c(6 - 2x)\, dx \\
> &= c\bigl[6x - x^2\bigr]_2^3 \\
> &= c\bigl[(18-9)-(12-4)\bigr] \\
> &= c
> \end{aligned}
> $$
>
> Setting the total to 1: $2c + c = 3c = 1$, so $c = 1/3$. Both pieces are non-negative on their ranges, which confirms $f$ is a valid density. **[1]**
>
> **(b)** The interval $(1, 2.5)$ crosses the boundary at 2, so split the integral there. The first part uses $f(x) = x/3$:
>
> $$
> \begin{aligned}
> &\frac{1}{3}\int_1^2 x\,dx \\
> &= \frac{1}{3}\cdot
>   \frac{x^2}{2}\bigg|_1^2 \\
> &= \frac{1}{3}(2 - 0.5) \\
> &= 0.5
> \end{aligned}
> $$
>
> **[1]**
>
> The second part uses $f(x) = (6 - 2x)/3$:
>
> $$
> \begin{aligned}
> &\frac{1}{3}\int_2^{2.5}
>   (6-2x)\,dx \\
> &= \frac{1}{3}
>   \bigl[6x - x^2\bigr]_2^{2.5} \\
> &= \frac{1}{3}
>   (8.75 - 8) \\
> &= 0.25
> \end{aligned}
> $$
>
> **[1]**
>
> Total: $0.5 + 0.25 = 0.75$.
>
> **(c)** We need $E(X) = \int x\,f(x)\,dx$ over both pieces. First piece:
>
> $$
> \begin{aligned}
> &\frac{1}{3}\int_0^2 x^2\,dx \\
> &= \frac{1}{3}\cdot
>   \frac{x^3}{3}\bigg|_0^2 \\
> &= \frac{8}{9}
> \end{aligned}
> $$
>
> **[1]**
>
> Second piece:
>
> $$
> \begin{aligned}
> &\frac{1}{3}\int_2^3
>   x(6-2x)\,dx \\
> &= \frac{1}{3}\left[
>   3x^2 - \frac{2x^3}{3}
>   \right]_2^3 \\
> &= \frac{1}{3}\left(
>   9 - \frac{20}{3}\right) \\
> &= \frac{7}{9}
> \end{aligned}
> $$
>
> **[1]**
>
> $$
> \begin{aligned}
> E(X) &= \frac{8}{9} + \frac{7}{9} \\
>   &= \frac{15}{9} = \frac{5}{3} \\
>   &\approx 1.67 \text{ hours}
> \end{aligned}
> $$

### Answer 5

> **Answers.**
>
> **(a)** Convert 494 and 507 to z-scores by subtracting the mean and dividing by the standard deviation. This tells us how many SDs each value is from the mean, which is what the z table needs:
>
> $$
> \begin{aligned}
> z_1 &= \frac{494-500}{4}
>   = -1.50 \\
> z_2 &= \frac{507-500}{4}
>   = 1.75
> \end{aligned}
> $$
>
> **[1]**
>
> The z table gives areas to the left. Use the symmetry property $F(-1.50) = 1 - F(1.50)$:
>
> $$
> \begin{aligned}
> F(-1.50)
>   &= 1 - 0.9332 \\
>   &= 0.0668
> \end{aligned}
> $$
>
> The share between the two values is the area between the two z-scores:
>
> $$
> \begin{aligned}
> &F(1.75) - F(-1.50) \\
> &= 0.9599 - 0.0668 \\
> &= 0.8931
> \end{aligned}
> $$
>
> About 89% of bottles. **[1]**
>
> **(b)** We need the volume $v$ such that $P(X < v) = 0.05$. Because 0.05 is in the left tail, the z-score is negative: by symmetry, $z = -1.645$. Convert back to the original scale:
>
> $$
> \begin{aligned}
> v &= 500 + (-1.645)(4) \\
>   &= 500 - 6.58 \\
>   &= 493.42 \text{ ml}
> \end{aligned}
> $$
>
> **[1]**
>
> **(c)** The standard error of the sample mean for $n = 16$ is $\sigma / \sqrt{n} = 4/\sqrt{16} = 1$ ml. The z-scores for the sample mean are:
>
> $$
> \begin{aligned}
> z &= \frac{498.5 - 500}{1}
>   = -1.5 \\
> z &= \frac{501.5 - 500}{1}
>   = 1.5
> \end{aligned}
> $$
>
> **[1]**
>
> $$
> \begin{aligned}
> &F(1.5) - F(-1.5) \\
> &= 0.9332 - 0.0668 \\
> &= 0.8664
> \end{aligned}
> $$
>
> **[0.5]**
>
> The normal distribution applies here even though 16 is well below 30 because the population of volumes is itself normal. When the population is normal, the sample mean is exactly normal for any sample size. The rule that you need about 30 observations applies only when the population distribution is not normal (that is the Central Limit Theorem). **[0.5]**

### Answer 6

> **Answers.**
>
> **(a)**
>
> **(i)** Failures are a count of events happening at a roughly steady rate across a large number of jobs, so the Poisson distribution fits. The rate per 100 jobs is 0.6, and 300 jobs is three batches of 100, so $\lambda = 0.6 \times 3 = 1.8$ failures per day. **[1]**
>
> **(ii)** The Poisson probability is $P(X = k) = e^{-\lambda}\lambda^k / k!$. We need:
>
> $$
> \begin{aligned}
> P(X \le 1)
>   &= e^{-1.8}(1 + 1.8) \\
>   &= 0.1653 \times 2.8 \\
>   &= 0.4628
> \end{aligned}
> $$
>
> **[1]**
>
> **(iii)** Build up to $P(X \le 2)$ first. The $k = 2$ term adds $e^{-1.8} \times 1.8^2/2 = 0.1653 \times 1.62$:
>
> $$
> \begin{aligned}
> P(X \le 2)
>   &= 0.1653 \times (1 \\
>   &\quad + 1.8 + 1.62) \\
>   &= 0.1653 \times 4.42 \\
>   &= 0.7306
> \end{aligned}
> $$
>
> $$
> \begin{aligned}
> P(X > 2)
>   &= 1 - 0.7306 \\
>   &= 0.2694
> \end{aligned}
> $$
>
> (Both computed from the unrounded $e^{-1.8} = 0.16530$.) **[1]**
>
> **(b)**
>
> **(i)** Let $M$ = missing name, $W$ = wrong date, $D$ = duplicate. Use inclusion-exclusion to count records with at least one fault. It adds the three single counts, subtracts the three pair overlaps (which were counted twice), then adds back the triple overlap (which was subtracted once too often):
>
> $$
> \begin{aligned}
> &600 + 450 + 350 \\
> &\;- 150 - 100 - 80 \\
> &\;+ 30 = 1100
> \end{aligned}
> $$
>
> $$
> \begin{aligned}
> &P(\text{at least one}) \\
> &= \frac{1100}{5000} = 0.22
> \end{aligned}
> $$
>
> **[1]**
>
> **(ii)** Records free of faults: $5000 - 1100 = 3900$. **[1]**

### Answer A

> **Answers.**
>
> Naive Bayes classifies a message by computing a score for each class and picking the larger. With Laplace smoothing (add-1), every word count in the likelihood gets 1 added, and the denominator gets $V$ added, where $V$ is the number of distinct words in the whole vocabulary.
>
> **Priors.** Two Urgent messages and two Normal out of four total, so $P(\text{Urgent}) = 0.5$ and $P(\text{Normal}) = 0.5$. **[0.5]**
>
> **Vocabulary.** The distinct words across all training messages are: server, down, now, payment, failed, again, team, lunch, weekly, report, sent. That gives $V = 11$. **[1]**
>
> **Word counts in each class.** Urgent messages ("server down now" and "payment failed again") contain 6 words total. Normal messages ("team lunch now" and "weekly report sent again") contain 7 words total. With Laplace smoothing, the denominators become $6 + 11 = 17$ for Urgent and $7 + 11 = 18$ for Normal. **[1]**
>
> **Score for Urgent.** The test message is "server failed again". Look up each word's count in the Urgent training data, add 1 for smoothing, and divide by 17:
>
> $$
> \begin{aligned}
> P(\text{server} \mid U)
>   &= \frac{1+1}{17}
>   = \frac{2}{17} \\
> P(\text{failed} \mid U)
>   &= \frac{1+1}{17}
>   = \frac{2}{17} \\
> P(\text{again} \mid U)
>   &= \frac{1+1}{17}
>   = \frac{2}{17}
> \end{aligned}
> $$
>
> $$
> \begin{aligned}
> &0.5 \times \left(\frac{2}{17}\right)^3 \\
> &= 0.000814
> \end{aligned}
> $$
>
> **[1]**
>
> **Score for Normal.** None of the words "server" or "failed" appear in the Normal messages, so their raw counts are 0. The word "again" appears once:
>
> $$
> \begin{aligned}
> P(\text{server} \mid N)
>   &= \frac{0+1}{18}
>   = \frac{1}{18} \\
> P(\text{failed} \mid N)
>   &= \frac{0+1}{18}
>   = \frac{1}{18} \\
> P(\text{again} \mid N)
>   &= \frac{1+1}{18}
>   = \frac{2}{18}
> \end{aligned}
> $$
>
> $$
> \begin{aligned}
> &0.5 \times
>   \frac{1 \times 1 \times 2}
>   {18^3} \\
> &= 0.000171
> \end{aligned}
> $$
>
> **[1]**
>
> The Urgent score (0.000814) is larger than the Normal score (0.000171), so the message is classified as **Urgent**. **[0.5]**

### Answer B

> **Answers.**
>
> **(a)** For a valid joint density the double integral over the whole region must be 1. Integrate over $y$ first (inner), then $x$ (outer):
>
> $$
> \begin{aligned}
> &\int_0^1 \int_0^2
>   c(x+y)\,dy\,dx \\
> &= c\int_0^1
>   \bigl[xy + \tfrac{y^2}{2}
>   \bigr]_0^2 dx \\
> &= c\int_0^1 (2x+2)\,dx \\
> &= c\bigl[x^2 + 2x\bigr]_0^1 \\
> &= 3c
> \end{aligned}
> $$
>
> Setting $3c = 1$ gives $c = 1/3$. **[1]**
>
> **(b)** The marginal density of $X$ integrates out $Y$:
>
> $$
> \begin{aligned}
> f_X(x) &= \int_0^2
>   \frac{x+y}{3}\,dy \\
>   &= \frac{2x+2}{3}
> \end{aligned}
> $$
>
> for $0 \le x \le 1$.
>
> The marginal density of $Y$ integrates out $X$:
>
> $$
> \begin{aligned}
> f_Y(y) &= \int_0^1
>   \frac{x+y}{3}\,dx \\
>   &= \frac{1}{3}
>   \left(\frac{1}{2}+y\right) \\
>   &= \frac{1+2y}{6}
> \end{aligned}
> $$
>
> for $0 \le y \le 2$. **[1.5]**
>
> **(c)** Integrate the joint density over $0 < x < 0.5$ and $0 < y < 1$:
>
> $$
> \begin{aligned}
> &\frac{1}{3}\int_0^{0.5}
>   \int_0^1 (x+y)\,dy\,dx \\
> &= \frac{1}{3}\int_0^{0.5}
>   \bigl(x + \tfrac{1}{2}\bigr)dx \\
> &= \frac{1}{3}(0.125 + 0.25) \\
> &= \frac{0.375}{3} = 0.125
> \end{aligned}
> $$
>
> **[1]**
>
> **(d)** If $X$ and $Y$ were independent, the joint density would equal the product of the marginals at every point. Test at $(0,0)$: $f(0,0) = 0$, but:
>
> $$
> \begin{aligned}
> f_X(0)\,f_Y(0)
>   &= \frac{2}{3} \times \frac{1}{6} \\
>   &= \frac{1}{9} \ne 0
> \end{aligned}
> $$
>
> One failing point is enough: $X$ and $Y$ are not independent. **[0.5]**
>
> **(e)** Use the marginal $f_X(x) = (2x+2)/3$:
>
> $$
> \begin{aligned}
> E[X] &= \int_0^1
>   x \cdot \frac{2x+2}{3}\,dx \\
> &= \frac{1}{3}\int_0^1
>   (2x^2 + 2x)\,dx \\
> &= \frac{1}{3}\left(
>   \frac{2}{3} + 1\right) \\
> &= \frac{5}{9} \approx 0.556
> \end{aligned}
> $$
>
> **[1]**
