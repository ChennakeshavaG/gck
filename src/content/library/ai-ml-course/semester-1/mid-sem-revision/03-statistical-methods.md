---
title: "Statistical Methods: mid-sem revision"
date: 2026-12-23
description: "Every topic of weeks 1 to 8 in study order, each with the facts, a worked question and the mistake that costs marks."
---

This page covers every topic of the Statistical Methods mid-semester exam. Each section has the facts to know by heart, one question with a full worked answer, and the mistake that costs marks. The topics are in the order worth studying, not the order taught.

A full practice paper is on its own page: [Statistical Methods: practice paper for the mid-sem](/library/ai-ml-course/semester-1/mid-sem-revision/07-statistical-methods-practice-paper/).

## The exam

The exam is on 2 January 2027, for 30 marks.

The counts below come from 13 past mid-semester papers, January 2023 to January 2026, each worth 30 marks. Three of them are from a sister programme (Data Science and Engineering); leaving them out changes the order very little.

The newest four papers (the makeup of early 2025, June 2025, December 2025, January 2026) were closed book, 2 hours, 30 marks. Three of them had 6 questions of 5 marks; the makeup of early 2025 had 5 questions.

The questions are calculations with numbers, and short written comments on the result (2 marks in each of the last two papers, for reading a data summary). Proofs were not asked.

The table of normal areas (the z table) is given in the exam.

Answers carry marks for steps. In several keys, naming the events or the distribution is worth a mark by itself, so write it down before calculating.

## How the topics are rated

Every question part of the 13 papers was given the topic that earns its marks, split over two when both are needed. "Marks" is the average number of marks a paper gave the topic, where a paper that did not ask it counts as zero and the newest four papers count double. "Asked in" is the number of the 13 papers with the topic, and in brackets how many of the newest four.

| Topic | Asked in | Marks |
| --- | --- | --- |
| [Total probability and Bayes](#total-probability-and-bayes) | 11 (3) | 4.0 |
| [Joint tables](#joint-tables) | 9 (2) | 2.9 |
| [Normal distribution](#the-normal-distribution-and-the-z-table) | 10 (3) | 2.8 |
| [Density of one variable](#density-of-one-variable) | 7 (3) | 2.4 |
| [Unions, Venn regions](#unions-and-venn-regions) | 8 (3) | 2.1 |
| [Naive Bayes](#naive-bayes-with-smoothing) | 4 (2) | 1.9 |
| [Poisson](#the-poisson-distribution) | 8 (4) | 1.9 |
| [One discrete variable](#one-discrete-variable) | 6 (2) | 1.7 |
| [Conditional probability](#conditional-probability) | 8 (1) | 1.5 |
| [Quartiles, outliers](#quartiles-and-outliers) | 6 (4) | 1.4 |
| [Joint densities](#joint-densities) | 4 (1) | 1.3 |
| [Reading a summary](#reading-a-summary) | 5 (2) | 1.1 |
| [Independent events](#independent-and-exclusive-events) | 5 (0) | 1.1 |
| [Binomial](#the-binomial-distribution) | 5 (1) | 1.0 |
| [Sample mean](#sample-mean-and-sample-proportion) | 5 (1) | 0.9 |
| [Normal for binomial](#normal-in-place-of-the-binomial) | 4 (0) | 0.9 |
| [Mean, variance, SD](#mean-variance-and-standard-deviation) | 4 (2) | 0.6 |
| [Confidence intervals](#confidence-intervals-and-sample-size) | 2 (1) | 0.4 |
| [t, chi-square, F](#t-chi-square-and-f) | 1 (0) | 0.1 |
| [Counting](#counting) | 1 (0) | 0.1 |
| [Types of data](#types-of-data) | 0 (0) | 0 |
| [Hypothesis testing](#hypothesis-testing-with-z) | 0 (0) | 0 |

**Joint tables and joint densities are two rows because the work differs** (adding cells, against integrating). Taken together, a joint distribution is in 12 of the 13 papers with 4.2 marks on average, about level with Bayes. The table hides this, so treat the two as a joint first topic.

Quartiles and Poisson are in all four of the newest papers. Independence as its own question, and the normal curve in place of the binomial, are in none of the newest four, but carried 3 or 4 marks each time they came in the older papers. A count says what past papers did, nothing about the next one.

## An order to study in

The sittings below put the most valuable topics first, where one topic does not need another. Each uses only what comes before it. With two days, do four or five sittings a day. With ten days, do one a day and repeat the questions that went wrong.

In every sitting: read the facts, do the question on paper with the answer closed, then open it.

| Sitting | Topics | Marks |
| --- | --- | --- |
| 1 | Conditional probability, Bayes | 5.5 |
| 2 | One discrete variable, joint tables | 4.6 |
| 3 | Densities, joint densities | 3.7 |
| 4 | Normal distribution, z table | 2.8 |
| 5 | Unions, independent events | 3.2 |
| 6 | Describing data | 3.1 |
| 7 | Counting, binomial, Poisson | 3.0 |
| 8 | Naive Bayes | 1.9 |
| 9 | Normal for binomial, sample mean | 1.8 |
| 10 | The practice paper | |
| 11 | Intervals, tests, t, chi-square, F | 0.5 |

The first five sittings carried about 20 of the 30 marks of an average paper, the first seven about 26.

Sitting 4 comes before sitting 5, though it has fewer marks, because the normal distribution is one single topic that was in 10 of 13 papers.

If time runs out: after sitting 4, the quickest gains are quartiles (sitting 6) and Poisson (sitting 7), the two topics in all four newest papers.

## Sitting 1: conditional probability and Bayes

### Conditional probability

Asked in 8 of 13, one of the newest four; 3 or 4 marks when it is its own question. Kinds: a probability given a union or an intersection (6 papers); conditionals given and the rest to find (2); a two-way table of counts, both directions (1).

**Know by heart.** The conditional probability of A given B is

$$
P(A \mid B) = \frac{P(A \cap B)}{P(B)}
$$

read "the probability of A given B", and it needs $P(B) > 0$. We keep only the cases where B happened, and ask what share of them also has A.

The multiplication rule rearranges this:

$$
P(A \cap B) = P(A)\,P(B \mid A)
$$

The total probability of B, split over A and its complement $A^c$ ("not A"), is

$$
\begin{aligned}
P(B) &= P(A)\,P(B \mid A) \\
      &\quad + P(A^c)\,P(B \mid A^c)
\end{aligned}
$$

A lies inside $A \cup B$, so $P(A \mid A \cup B) = \frac{P(A)}{P(A \cup B)}$. And $P(A \mid A \cap B) = 1$, because if A and B both happened then A certainly happened. Likewise $P(A^c \mid A \cap B) = 0$.

**Practice question.** (a) $P(A) = 0.6$, $P(B \mid A) = 0.3$, $P(B \mid A^c) = 0.45$. Find $P(A \cap B)$, $P(B)$, $P(A \mid B)$, $P(A \mid A \cup B)$ and $P(A \mid A \cap B)$.

(b) An app was opened by 500 people.

| | Phone | Laptop |
| --- | --- | --- |
| Clicked | 90 | 30 |
| Did not | 210 | 170 |

Find P(clicked given phone) and P(phone given clicked).

> **Answers.** (a) $P(A \cap B) = 0.6 \times 0.3 = 0.18$.
>
> $$
> \begin{aligned}
> P(B) &= 0.18 + 0.4 \times 0.45 \\
>       &= 0.36
> \end{aligned}
> $$
>
> $P(A \mid B) = 0.18/0.36 = 0.5$.
>
> The union is $0.6 + 0.36 - 0.18 = 0.78$, so $P(A \mid A \cup B) = 0.6/0.78 = 0.769$.
>
> The last is 1.
>
> (b) The phone column adds to 300: $90/300 = 0.3$. The clicked row adds to 120: $90/120 = 0.75$. The word after "given" decides the total to divide by.

**The mistake that costs marks.** Multiplying $P(A)P(B)$ when nothing says the events are independent. Dividing by the wrong total. Conditioning on an event of probability 0, where the answer is "not defined" (February 2024 asked this with two exclusive events).

**Read again.** [Conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/), [the multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/), [a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/), [Venn regions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/), [49 cases to try](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/05-conditional-probability-explorer/).

### Total probability and Bayes

Asked in 11 of 13, three of the newest four; 3 to 5 marks a question. Kinds: three or four causes with shares and rates (6 papers); two causes, such as a test for a rare disease or a DNA match (4); from a small table of rows with one feature (2); total probability only (2).

**Know by heart.** You have causes $A_1, \dots, A_n$ that do not overlap and together cover every outcome, and some evidence $B$. Total probability adds up all the ways B can happen:

$$
P(B) = \sum_i P(A_i)\,P(B \mid A_i)
$$

Bayes' theorem turns the direction around:

$$
P(A_k \mid B) = \frac{P(A_k)\,P(B \mid A_k)}{P(B)}
$$

In words: $P(A_k)$ is the prior, the share of $A_k$ before the evidence. $P(B \mid A_k)$ is the likelihood, how often the evidence appears under that cause. $P(A_k \mid B)$ is the posterior, the share after the evidence is known. This is used when a question gives "evidence given cause" and asks "cause given evidence".

Steps, with the marks of the January 2026 key: name the events and write the given values as symbols (2), total probability (2), the posterior (1).

Check: all posteriors add to 1.

Medical test words: sensitivity is P(positive given ill); specificity is P(negative given healthy). So P(positive given healthy) is 1 minus the specificity.

**Practice question.** (a) Three servers answer 50%, 30% and 20% of the requests, and fail on 2%, 4% and 5% of theirs. One request failed. Find the probability of each server, and the probability that it was not the first.

(b) A fault affects 2% of machines. A test finds it with sensitivity 0.95 and has specificity 0.90. A machine tests positive. What is the probability that it has the fault?

> **Answers.** (a) Events $S_1, S_2, S_3$ for the servers and $F$ for a failure. Joint parts:
>
> $$
> \begin{aligned}
> 0.5 \times 0.02 &= 0.010 \\
> 0.3 \times 0.04 &= 0.012 \\
> 0.2 \times 0.05 &= 0.010
> \end{aligned}
> $$
>
> Total $P(F) = 0.032$.
>
> Posteriors: $0.3125$, $0.375$, $0.3125$, adding to 1. Not the first: $1 - 0.3125 = 0.6875$.
>
> The first server has half of the traffic and fails least often, so its share falls from 0.5 to 0.31.
>
> (b)
>
> $$
> \begin{aligned}
> 0.02 \times 0.95 &= 0.019 \\
> 0.98 \times 0.10 &= 0.098
> \end{aligned}
> $$
>
> Total 0.117. Posterior $0.019/0.117 = 0.162$.
>
> Low, because healthy machines are so many that their false alarms outnumber the true ones.

**The mistake that costs marks.** Using 1 minus the sensitivity for the healthy group. Answering P(positive given ill) where P(ill given positive) is asked. Leaving the priors out.

A table of rows with one feature, even when the paper says "use Naive Bayes": count. P(yes given Social Media) is the share of yes among the Social Media rows; Bayes gives the same number.

**Read again.** [Total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/07-the-law-of-total-probability/), [the noisy channel](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/08-the-binary-channel/), [Bayes and its proof](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/), [worked examples](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/), [prior and posterior](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/), [from a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/).

## Sitting 2: discrete variables and joint tables

### One discrete variable

Asked in 6 of 13, two of the newest four; usually 3 to 5 marks. Find the constant k (4 papers), mean and variance (4), probabilities of ranges (4).

**Know by heart.** A random variable is a number attached to each outcome. Discrete means its values can be listed. The probability mass function (pmf) $p(x) = P(X = x)$ assigns a probability to each value: each is at least 0, and they all add to 1. That second rule is what finds k.

The mean (or expected value) is $E(X) = \sum x\,p(x)$. For the variance, first compute $E(X^2) = \sum x^2\,p(x)$, then

$$
Var(X) = E(X^2) - [E(X)]^2
$$

The standard deviation is the square root of the variance.

Scaling and shifting: $E(aX + b) = aE(X) + b$ and $Var(aX + b) = a^2\,Var(X)$. Adding b moves every value equally and does not change the spread, so b drops out of the variance, and only $a^2$ remains.

The cumulative distribution function (CDF) is $F(x) = P(X \le x)$: a running total of probabilities up to x.

**Practice question.**

| $x$ | $p(x)$ |
| --- | --- |
| 0 | $k$ |
| 1 | $2k$ |
| 2 | $4k^2$ |
| 3 | $6k^2$ |

(a) Find k. (b) Mean and variance. (c) $P(X \ge 2)$ and $P(0 < X \le 2)$. (d) Mean and variance of $3X - 2$.

> **Answers.** (a) The probabilities add to 1:
>
> $$
> 10k^2 + 3k - 1 = 0
> $$
>
> This factors as $(5k - 1)(2k + 1) = 0$, so $k = 0.2$ or $k = -0.5$. A probability cannot be negative, so $k = 0.2$. The values: 0.2, 0.4, 0.16, 0.24; they add to 1.
>
> (b)
>
> $$
> \begin{aligned}
> E(X) &= 0.4 + 0.32 + 0.72 \\
>       &= 1.44
> \end{aligned}
> $$
>
> $$
> \begin{aligned}
> E(X^2) &= 0.4 + 0.64 + 2.16 \\
>         &= 3.2
> \end{aligned}
> $$
>
> $$
> \begin{aligned}
> Var(X) &= 3.2 - 1.44^2 \\
>         &= 3.2 - 2.0736 \\
>         &= 1.1264
> \end{aligned}
> $$
>
> (c) $P(X \ge 2) = 0.16 + 0.24 = 0.4$. $P(0 < X \le 2) = 0.4 + 0.16$ $= 0.56$ (0 is left out, 2 is in).
>
> (d) $E(3X - 2) = 3 \times 1.44 - 2 = 2.32$. $Var(3X - 2) = 9 \times 1.1264$ $= 10.1376$.

**The mistake that costs marks.** Giving $E(X^2)$ as the variance. Adding b in the variance, or multiplying by a and not by $a^2$. Missing whether a limit is included.

An error worth knowing: December 2025 had a question of this kind whose printed table leaves out one column. As printed, k is about 0.102; the key's 0.1 belongs to the full table. If a printed table and a neat answer disagree, work with what is printed and say so in a line.

**Read again.** [Random variables](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/), [distributions and expected value](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/), [expectation rules and variance](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/), [the CDF](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/02-the-cumulative-distribution-function/).

### Joint tables

Asked in 9 of 13, two of the newest four; 3 to 6 marks. Kinds: the table is given (5 papers), a formula such as $c(x^2 + y + 1)$ is given (2), the table must be built (2). Inside them: a conditional in 6 papers, independence in 3, mean or variance of one variable in 2.

**Know by heart.** A joint pmf $f(x, y) = P(X = x, Y = y)$ gives the probability of each pair. All cells add to 1.

The marginal distribution is the distribution of one variable alone. $f_X(x)$ is found by adding over all y, and $f_Y(y)$ by adding over all x. If X is in the rows, these are the row totals and column totals.

The conditional probability of X given a particular value of Y is

$$
P(X = x \mid Y = y) = \frac{f(x, y)}{f_Y(y)}
$$

With ranges, the same idea applies: add the cells that meet both conditions, and divide by the cells that meet the condition after "given".

X and Y are independent when $f(x, y) = f_X(x)\,f_Y(y)$ in every cell. One cell that fails is enough to say no; to say yes, every cell must hold.

To build a table from two independent variables, multiply the marginals cell by cell.

For the mean and variance of X, use the marginal of X as an ordinary pmf.

**Practice question.** $f(x, y) = c(2x + y)$ for $x = 1, 2$ and $y = 1, 2, 3$.

(a) Find c. (b) Both marginals. (c) $P(X = 1, Y \ge 2)$. (d) $P(X = 2 \mid Y = 3)$ and $P(Y \le 2 \mid X = 2)$. (e) Independent? (f) Mean and variance of X.

> **Answers.** (a) Write $2x + y$ in each cell:
>
> | $y$ | $x = 1$ | $x = 2$ | Sum |
> | --- | --- | --- | --- |
> | 1 | 3 | 5 | 8 |
> | 2 | 4 | 6 | 10 |
> | 3 | 5 | 7 | 12 |
> | Sum | 12 | 18 | 30 |
>
> Everything adds to $30c$, so $c = 1/30$. Each cell and total is divided by 30.
>
> (b) X is across the top here, so the column totals give $f_X$ and the row totals give $f_Y$. $f_X$: $12/30 = 0.4$ and $18/30 = 0.6$. $f_Y$: $8/30$, $10/30$, $12/30$.
>
> (c) $(4 + 5)/30 = 0.3$.
>
> (d)
>
> $$
> \frac{7/30}{12/30} = \frac{7}{12} = 0.583
> $$
>
> $$
> \frac{(5 + 6)/30}{18/30} = \frac{11}{18} = 0.611
> $$
>
> (e) Cell $(1, 1)$: $3/30 = 0.1$, but $f_X(1)\,f_Y(1) = 0.4 \times 8/30 = 0.107$. Not equal, so not independent.
>
> (f)
>
> $$
> \begin{aligned}
> E(X) &= 0.4 + 1.2 = 1.6 \\
> E(X^2) &= 0.4 + 2.4 = 2.8
> \end{aligned}
> $$
>
> $Var(X) = 2.8 - 2.56 = 0.24$.

**The mistake that costs marks.** Dividing by the wrong total. Reading rows as X when the paper puts X across the top. Testing one cell that happens to match and writing "independent".

**Read again.** [Joint and marginal distributions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/04-joint-and-marginal-distributions/), [conditional distributions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/06-conditional-distributions/).

## Sitting 3: densities

### Density of one variable

Asked in 7 of 13, three of the newest four; 3 to 5 marks. All 7 ask for the constant, 6 also for the probability of an interval, 3 for the mean, 2 of those with the variance. One paper (June 2025) had two pieces, one (January 2026) gave the CDF.

**Know by heart.** A continuous random variable can take any value in a range, so a single value has probability 0. Probability comes from an area under a curve $f(x)$, the density. The density is at least 0 everywhere and its total area is 1.

$$
P(a < X < b) = \int_a^b f(x)\,dx
$$

Because a single point has area 0, $<$ and $\le$ give the same answer.

The mean and variance follow the same pattern as the discrete case, with integrals in place of sums:

$$
E(X) = \int x\,f(x)\,dx
$$

$$
E(X^2) = \int x^2\,f(x)\,dx
$$

$$
Var(X) = E(X^2) - [E(X)]^2
$$

Each integral runs over the whole range of x.

The CDF is $F(x) = P(X \le x)$, the area up to x. From it, $P(a < X \le b) = F(b) - F(a)$. The density is the derivative of F. Because F ends at 1, setting $F$ equal to 1 at the top of the range finds a constant at once.

When the density has two pieces, split every integral at the join.

The integral you need in almost every question is $\int x^n\,dx = \frac{x^{n+1}}{n+1}$, for any power n except $-1$.

**Practice question.** (a) $f(x) = k(4 - x)$ for $0 \le x \le 2$, zero elsewhere. Find k, $P(X > 1)$, the mean and the variance.

(b) A CDF is 0 up to 0, $F(x) = kx^2$ for $0 < x \le 2$, $F(x) = k(4x - 4)$ for $2 < x \le 4$, and 1 after 4. Find k, $P(1 < X \le 3)$, the density and the mean.

> **Answers.** (a)
>
> $$
> \int_0^2 (4 - x)\,dx = 8 - 2 = 6
> $$
>
> so $k = 1/6$. The density stays positive on the range, so it is valid.
>
> $$
> \begin{aligned}
> P(X > 1) &= \tfrac{1}{6}
>   \left[4x - \tfrac{x^2}{2}
>   \right]_1^2 \\
> &= \tfrac{1}{6}(6 - 3.5) \\
> &= \tfrac{2.5}{6} = 0.417
> \end{aligned}
> $$
>
> $$
> \begin{aligned}
> E(X) &= \tfrac{1}{6}
>   \left[2x^2 - \tfrac{x^3}{3}
>   \right]_0^2 \\
> &= \tfrac{1}{6}
>   \left(8 - \tfrac{8}{3}\right) \\
> &= \tfrac{8}{9} = 0.889
> \end{aligned}
> $$
>
> $$
> \begin{aligned}
> E(X^2) &= \tfrac{1}{6}
>   \left[\tfrac{4x^3}{3}
>   - \tfrac{x^4}{4}\right]_0^2 \\
> &= \tfrac{1}{6}
>   \left(\tfrac{32}{3} - 4\right) \\
> &= \tfrac{10}{9} = 1.111
> \end{aligned}
> $$
>
> $$
> \begin{aligned}
> Var(X) &= \tfrac{10}{9}
>   - \tfrac{64}{81} \\
> &= \tfrac{26}{81} = 0.321
> \end{aligned}
> $$
>
> (b) $F(4) = 1$ gives $12k = 1$, so $k = 1/12$.
>
> $$
> \begin{aligned}
> F(3) - F(1)
>   &= \tfrac{8}{12} - \tfrac{1}{12} \\
>   &= \tfrac{7}{12} = 0.583
> \end{aligned}
> $$
>
> Density: differentiate each piece. $f(x) = x/6$ on $(0, 2)$, $f(x) = 1/3$ on $(2, 4)$, zero elsewhere.
>
> $$
> \begin{aligned}
> E(X) &= \int_0^2 \tfrac{x^2}{6}\,dx
>   + \int_2^4 \tfrac{x}{3}\,dx \\
> &= \tfrac{4}{9} + 2
>   = \tfrac{22}{9} = 2.444
> \end{aligned}
> $$

**The mistake that costs marks.** Using one formula across both pieces. Giving $E(X^2)$ as the variance. Not checking that f is never negative (one 2023 paper gave $k(1 - x^2)$ on 0 to 2, which changes sign, so no k works).

**Read again.** [Density functions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/), [the CDF](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/02-the-cumulative-distribution-function/).

### Joint densities

Asked in 4 of 13, once in the newest four (December 2025, 5 marks); 3 to 5 marks. Together with joint tables, 12 of 13 papers. Kinds: find or check the constant (all 4), independence (3), probability of a rectangle (3), marginals (2), a region under a slanted line (1), expectations (1).

**Know by heart.** The same ideas as a joint table, with integrals in place of sums. The double integral of $f(x, y)$ over the whole region is 1.

Marginals are found by integrating the other variable out. $f_X(x) = \int f(x, y)\,dy$ and $f_Y(y) = \int f(x, y)\,dx$. Write the range beside each.

X and Y are independent when $f(x, y) = f_X(x)\,f_Y(y)$ everywhere. On a rectangle, a density that is a product of an x part and a y part is independent. A sum such as $x + 2y$ is not.

For a rectangle, integrate over both ranges. For a region like $X + Y < c$: for a fixed x, y runs from 0 to $c - x$.

$E[XY] = \iint xy\,f(x,y)\,dx\,dy$, and this equals $E[X]\,E[Y]$ when they are independent.

How to do a double integral: do the inner one treating the other variable as a number, then the outer one.

**Practice question.** (a) $f(x, y) = c\,x\,y^2$ for $0 \le x \le 2$, $0 \le y \le 1$, zero elsewhere. Find c, both marginals, $P(X < 1, Y > 0.5)$, independence, and $E[X]$, $E[Y]$, $E[XY]$.

(b) $f(x, y) = \frac{2}{3}(x + 2y)$ on $0 \le x \le 1$, $0 \le y \le 1$. Find both marginals, say whether X and Y are independent, and find $P(X + Y < 1)$.

> **Answers.** (a) The x and y parts separate:
>
> $$
> \int_0^2 x\,dx = 2, \quad
> \int_0^1 y^2\,dy = \tfrac{1}{3}
> $$
>
> so $2c/3 = 1$, giving $c = 3/2$.
>
> Marginals: $f_X(x) = \frac{3}{2}x \cdot \frac{1}{3} = \frac{x}{2}$ on 0 to 2; $f_Y(y) = \frac{3}{2}y^2 \cdot 2 = 3y^2$ on 0 to 1.
>
> Their product is $\frac{3}{2}xy^2 = f$, so independent.
>
> Because of independence, the rectangle splits:
>
> $$
> \begin{aligned}
> &\int_0^1 \tfrac{x}{2}\,dx = \tfrac{1}{4} \\
> &\int_{0.5}^1 3y^2\,dy
>   = 1 - \tfrac{1}{8} = \tfrac{7}{8}
> \end{aligned}
> $$
>
> Product: $7/32 = 0.219$.
>
> $$
> \begin{aligned}
> E[X] &= \int_0^2 \tfrac{x^2}{2}\,dx
>   = \tfrac{4}{3} \\
> E[Y] &= \int_0^1 3y^3\,dy
>   = \tfrac{3}{4} \\
> E[XY] &= \tfrac{4}{3} \cdot \tfrac{3}{4}
>   = 1
> \end{aligned}
> $$
>
> (b) $f_X(x) = \frac{2}{3}(x + 1)$. $f_Y(y) = \frac{2}{3}\left(\frac{1}{2} + 2y\right) = \frac{1 + 4y}{3}$.
>
> At $(0, 0)$: $f = 0$, but the product is $\frac{2}{3} \cdot \frac{1}{3} = \frac{2}{9}$. Not equal, so not independent.
>
> For $P(X + Y < 1)$: for a fixed x, y runs from 0 to $1 - x$. The inner integral over y:
>
> $$
> x(1 - x) + (1 - x)^2 = 1 - x
> $$
>
> Then
>
> $$
> \tfrac{2}{3}\int_0^1 (1 - x)\,dx
>   = \tfrac{1}{3}
> $$

**The mistake that costs marks.** Integrating out the wrong variable. No range beside a marginal. Using $E[XY] = E[X]\,E[Y]$ without having shown independence.

**Read again.** [Joint densities](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/05-joint-densities/), [conditional distributions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/06-conditional-distributions/).

## Sitting 4: the normal distribution

### The normal distribution and the z table

Asked in 10 of 13, three of the newest four; 2 to 5 marks. Kinds: percentage below, above or between (7 papers), how many out of N (2), the share outside two limits with a comment (1), the value that cuts off the top 5% (1).

**Know by heart.** The normal curve is a symmetric bell centred on the mean $\mu$, with width set by the standard deviation $\sigma$. It is written $N(\mu, \sigma^2)$: the second number is the variance.

Its areas have no simple formula, so every normal question is turned into the one curve with mean 0 and SD 1, called the standard normal, $Z$:

$$
z = \frac{x - \mu}{\sigma}
$$

The value z counts how many standard deviations x is from the mean.

The table gives $F(z) = P(Z \le z)$, the area to the left of z (many books write $\Phi(z)$). To read 1.58: row 1.5, column 0.08, giving 0.9429.

| Asked | Area |
| --- | --- |
| below $z$ | $F(z)$ |
| above $z$ | $1 - F(z)$ |
| between $a$ and $b$ | $F(b) - F(a)$ |
| below $-z$ | $1 - F(z)$ |

The last row is symmetry: $F(-z) = 1 - F(z)$.

Some tables give the area from 0 to z instead of the area to the left. Look at z = 0: a table of left areas shows 0.5 there, the other kind shows 0, and then 0.5 is added for a positive z.

Backwards, from an area to a value: find z for the area to the left, then $x = \mu + z\sigma$. Top 5%: z = 1.645. Top 10%: 1.28. Middle 95%: 1.96 on both sides.

Quick check: about 68%, 95% and 99.7% lie within 1, 2 and 3 SDs of the mean. The probability of exactly one value is 0, because a single point has no area (July 2023 asked this).

A few values of the table, enough for the questions on this page:

| $z$ | $F(z)$ |
| --- | --- |
| 0.10 | 0.5398 |
| 0.79 | 0.7852 |
| 0.92 | 0.8212 |
| 1.00 | 0.8413 |
| 1.20 | 0.8849 |
| 1.26 | 0.8962 |
| 1.28 | 0.8997 |
| 1.50 | 0.9332 |
| 1.58 | 0.9429 |
| 1.645 | 0.9500 |
| 1.94 | 0.9738 |
| 1.96 | 0.9750 |
| 2.00 | 0.9772 |
| 2.09 | 0.9817 |
| 2.20 | 0.9861 |
| 3.00 | 0.9987 |

The steps: write what is asked; sketch the bell and shade the region; turn each limit into z; read the table; subtract; answer in the words of the question.

**Practice question.** Delivery times are normal with mean 40 minutes and SD 6 minutes.

(a) $P(X < 49)$. (b) $P(31 < X < 52)$. (c) Any delivery outside 31 to 52 minutes is reported. What share is reported, and what does that say? (d) Of 800 deliveries, how many take more than 52 minutes? (e) The slowest 5% get a refund. From what time on? (f) Times are recorded to the nearest minute. What is the probability of a recorded time above 49?

> **Answers.** (a) $z = (49 - 40)/6 = 1.5$, $F(1.5) = 0.9332$.
>
> (b) $z = (31 - 40)/6 = -1.5$ and $z = (52 - 40)/6 = 2$.
>
> $$
> \begin{aligned}
> &F(-1.5) = 1 - 0.9332 \\
> &\quad = 0.0668
> \end{aligned}
> $$
>
> $$
> 0.9772 - 0.0668 = 0.9104
> $$
>
> The area left of 52 also holds what is left of 31, so that is taken off.
>
> (c) $1 - 0.9104 = 0.0896$, about 9%. Nearly one delivery in eleven, more than most services would accept, so the times vary too much for these limits.
>
> (d) $1 - 0.9772 = 0.0228$. $800 \times 0.0228 = 18.24$, about 18.
>
> (e) $40 + 1.645 \times 6 = 49.87$, about 49.9 minutes.
>
> (f) Recorded 50 or more means a true time above 49.5: $z = 9.5/6 = 1.58$, $1 - 0.9429 = 0.0571$ (against 0.0668 without the correction).

**The mistake that costs marks.** Using the variance as the SD (July 2024 gave a variance of 4, so the SD is 2). Forgetting 1 minus. Stopping at the share inside the limits when the share outside is asked. The half-unit correction applies only when the question says the values are rounded.

**Read again.** [The normal distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/); [the standard normal and the z table](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/); [normal probabilities, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/04-normal-probabilities-worked/).

## Sitting 5: events

### Unions and Venn regions

Asked in 8 of 13, three of the newest four; 2 to 5 marks. Kinds: three events (4 papers), only A, only B, neither (3), a table of set probabilities to complete and check (2).

**Know by heart.** For two events:

$$
\begin{aligned}
P(A \cup B) &= P(A) + P(B) \\
  &\quad - P(A \cap B)
\end{aligned}
$$

For three events: add the singles, subtract the three pairs, add the triple. Write it on several lines:

$$
\begin{aligned}
&P(A \cup B \cup C) \\
  &= P(A) + P(B) \\
  &\quad + P(C) \\
  &\quad - P(A \cap B) \\
  &\quad - P(A \cap C) \\
  &\quad - P(B \cap C) \\
  &\quad + P(A \cap B \cap C)
\end{aligned}
$$

None = 1 minus the union.

Only A means A happened but neither B nor C did:

$$
\begin{aligned}
&P(A) - P(A \cap B) \\
&\quad - P(A \cap C) \\
&\quad + P(A \cap B \cap C)
\end{aligned}
$$

Exactly two = sum of the three pairs minus 3 times the triple (the triple is inside each pair).

Exactly one = union minus exactly two minus the triple.

**Practice question.** (a) $P(A) = 0.5$, $P(B) = 0.4$, $P(C) = 0.3$, $P(A \cap B) = 0.2$, $P(A \cap C) = 0.15$, $P(B \cap C) = 0.1$, all three 0.05. Find at least one, none, only A, exactly two, exactly one.

(b) Of all users, 0.70 use the web or mobile version, 0.25 use only the web and 0.30 only mobile. Find both, the web, the mobile, and check that the numbers fit.

(c) Three alarms are equally likely, each pair rings together with probability 0.1, all three with 0.05, none with 0.3. Find the probability $p$ that a given alarm rings.

> **Answers.** (a)
>
> $$
> \begin{aligned}
> &0.5 + 0.4 + 0.3 \\
> &\quad - 0.2 - 0.15 - 0.1 \\
> &\quad + 0.05 = 0.8
> \end{aligned}
> $$
>
> None: $1 - 0.8 = 0.2$.
>
> Only A: $0.5 - 0.2 - 0.15 + 0.05 = 0.2$.
>
> Exactly two: $0.45 - 0.15 = 0.3$.
>
> Exactly one: $0.8 - 0.3 - 0.05 = 0.45$.
>
> Check: only B is 0.15, only C is 0.10, and $0.2 + 0.15 + 0.10 = 0.45$.
>
> (b) Both: $0.70 - 0.25 - 0.30 = 0.15$. Web: $0.25 + 0.15 = 0.40$. Mobile: $0.30 + 0.15 = 0.45$. Check: $0.40 + 0.45 - 0.15 = 0.70$ and every region is between 0 and 1.
>
> (c) $1 - 0.3 = 0.7$. Set up:
>
> $$
> 0.7 = 3p - 0.3 + 0.05
> $$
>
> so $3p = 0.95$, $p = 0.317$.

**The mistake that costs marks.** Taking $P(A \cap B)$ as "exactly two" (it includes the triple). Multiplying because the text says "independent" when the given numbers say otherwise, as in December 2025: use the numbers that are given.

**Read again.** [Sample spaces and events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/), [three definitions and the addition rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/), [five problems worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-probability-worked-examples/).

### Independent and exclusive events

Asked in 5 of 13, none of the newest four; 3 or 4 marks. Kinds: true or false with reasons (3 papers), calculate with independence (3; one paper has both).

**Know by heart.** Mutually exclusive means the two events cannot happen together: $P(A \cap B) = 0$. Independent means one does not change the chance of the other: $P(A \cap B) = P(A)\,P(B)$. When both probabilities are above 0, events cannot be both exclusive and independent, because the product is above 0.

If A and B are independent, so are their complements. At least one of several independent events = 1 minus the product of the "not" probabilities.

**Practice question.** (a) A and B are independent, $P(A) = 0.4$, $P(B) = 0.25$. Find both, at least one, neither, exactly one.

(b) True or false: "Mutually exclusive events are independent." Give an example.

(c) Three independent parts fail with probability 0.1, 0.2 and 0.3. Find the probability that at least one fails.

> **Answers.** (a) $0.4 \times 0.25 = 0.1$. Union: $0.4 + 0.25 - 0.1 = 0.55$. Neither: $0.6 \times 0.75 = 0.45$. Exactly one: $0.55 - 0.1 = 0.45$.
>
> (b) False when both have probability above 0. One roll of a die: A = "2", B = "5". They cannot both happen, so $P(A \cap B) = 0$, but $P(A)\,P(B) = 1/36$. Knowing that A happened makes B impossible, so they depend on each other. Two coins give independent events: first head, second head, $1/4 = 1/2 \times 1/2$.
>
> (c) $1 - 0.9 \times 0.8 \times 0.7$ $= 1 - 0.504 = 0.496$.

**The mistake that costs marks.** Treating "exclusive" and "independent" as the same thing. Using the product without writing that independence is given or assumed.

**Read again.** [Independent and exclusive events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/), [independent events worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/).

## Sitting 6: describing data

### Mean, variance and standard deviation

Asked in 4 of 13, two of the newest four; about 2 marks, usually beside quartiles. Mode has not been asked.

**Know by heart.** Mean: $\bar x = \frac{\sum x}{n}$. Median: the middle of the sorted list (the average of the two middle ones when n is even). Mode: the most frequent value. Sample variance:

$$
s^2 = \frac{\sum (x - \bar x)^2}{n - 1}
$$

and $s = \sqrt{s^2}$. Divide by n only when the data are the whole population.

**Practice question.** Eight waiting times in minutes: 4, 7, 5, 9, 10, 7, 6, 12. Find the mean, median, mode, sample variance and SD.

> **Answers.** Sum 60, mean 7.5. Sorted: 4, 5, 6, 7, 7, 9, 10, 12. Median: $(7 + 7)/2 = 7$. Mode: 7.
>
> Squared distances from the mean, in sorted order: 12.25, 6.25, 2.25, 0.25, 0.25, 2.25, 6.25, 20.25. Sum: 50.
>
> $s^2 = 50/7 = 7.143$, $s = 2.673$ minutes.
>
> (With n instead of $n - 1$: 6.25 and 2.5.)

**The mistake that costs marks.** Dividing by n for a sample. Reading the median from the unsorted list.

**Read again.** [The mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/02-the-mean/), [the mode](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/03-the-mode/), [the median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/), [why the centre is not enough](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/06-why-the-centre-is-not-enough/), [variance and standard deviation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/).

### Quartiles and outliers

Asked in 6 of 13, in all six papers since January 2025 and so in all of the newest four; 3 marks each. A box plot has not been asked to be drawn.

**Know by heart.** Sort first. The position of the k-th quartile is $k(n + 1)/4$. If the position is 2.75, take the 2nd value plus 0.75 of the gap to the 3rd.

The second method: $Q_1$ is the median of the lower half and $Q_3$ is the median of the upper half (leave the middle value out when n is odd).

The five-number summary is: minimum, $Q_1$, median, $Q_3$, maximum. The interquartile range is $IQR = Q_3 - Q_1$.

Fences: $Q_1 - 1.5\,IQR$ and $Q_3 + 1.5\,IQR$. A value outside them is an outlier.

Marks in one key, half each: sorted data, quartiles, IQR, lower fence, upper fence, conclusion.

The answer can depend on the method. In December 2025 one method called 56 an outlier and the other did not; the key shows both. So name your method in the answer.

**Practice question.** (a) 21, 15, 48, 18, 25, 12, 22, 19, 27, 16, 24: five-number summary and outliers.

(b) 3, 5, 10, 11, 12, 13, 14, 16, 22, 28: quartiles and outliers by both methods.

> **Answers.** (a) Sorted: 12, 15, 16, 18, 19, 21, 22, 24, 25, 27, 48. n = 11, positions 3, 6, 9: $Q_1 = 16$, median 21, $Q_3 = 25$. Summary: 12, 16, 21, 25, 48. IQR = 9. Fences: $16 - 13.5 = 2.5$ and $25 + 13.5 = 38.5$. 48 is an outlier. The halves method gives the same quartiles here.
>
> (b) By positions, 2.75 and 8.25:
>
> $$
> \begin{aligned}
> Q_1 &= 5 + 0.75 \times 5 \\
>      &= 8.75
> \end{aligned}
> $$
>
> $$
> \begin{aligned}
> Q_3 &= 16 + 0.25 \times 6 \\
>      &= 17.5
> \end{aligned}
> $$
>
> Median is 12.5 in both methods. Halves: lower half 3, 5, 10, 11, 12 and upper half 13, 14, 16, 22, 28.
>
> | | By position | Halves |
> | --- | --- | --- |
> | $Q_1$ | 8.75 | 10 |
> | $Q_3$ | 17.5 | 16 |
> | IQR | 8.75 | 6 |
> | Low fence | -4.375 | 1 |
> | High fence | 30.625 | 25 |
> | Outlier | none | 28 |
>
> Both answers are right for their method.

**The mistake that costs marks.** Not sorting. Not naming the method. Using the median in place of a quartile in the fence.

**Read again.** [Quartiles and the five point summary](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/03-quartiles-and-the-five-point-summary/), [box plots and outliers](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-box-plots-and-outliers/).

### Reading a summary

Asked in 5 of 13, two of the newest four; 2 to 4 marks. Kinds: three or four remarks on a printed summary (2 papers), a comment on your own numbers (the last two papers, 2 marks each), name useful concepts (1).

**Know by heart.** Four things to look at:

1. Centre: mean, median.
2. Shape: mean above median means a tail on the right (right or positive skew); below means left skew.
3. Spread: compare groups by the coefficient of variation, $CV = \frac{s}{\bar x} \times 100\%$. The smallest CV is the most consistent.
4. Outliers: check the fences against the min and max.

The coefficient of skewness is $S_k = \frac{3(\text{mean} - \text{median})}{s}$.

Then write one sentence on what it means for the thing measured.

**Practice question.** Delivery times of two shops in minutes:

| | Shop A | Shop B |
| --- | --- | --- |
| Mean | 50 | 30 |
| SD | 5 | 6 |
| Min | 38 | 18 |
| $Q_1$ | 46 | 25 |
| Median | 50 | 27 |
| $Q_3$ | 54 | 33 |
| Max | 63 | 62 |

Write four remarks.

> **Answers.** Centre: B is faster on average, by 20 minutes (medians 50 and 27).
>
> Consistency: CV is 10% for A and 20% for B, so A is more consistent relative to its mean.
>
> Shape: A has mean equal to its median, no sign of skew. B has mean 30 above median 27, so right skew, $S_k = 3 \times 3/6 = 1.5$.
>
> Outliers: both have IQR = 8. A's fences are 34 and 66, none outside. B's fences are 13 and 45, so the maximum 62 is an outlier: at least one delivery was unusually slow and should be looked into (a traffic jam, or a typing error).

**The mistake that costs marks.** Naming a measure and not saying what it tells about the data. Mixing up the skew direction (the January 2025 key called one data set right skewed whose mean, 4.29, is below its median, 4.50: that points left).

**Read again.** [Skewed and symmetric data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/), [n - 1 and two coefficients](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-dividing-by-n-minus-1-and-two-coefficients/).

### Types of data

Not asked in any of the 13 papers.

**Know by heart.** Nominal: names without order (city). Ordinal: order, but the gaps are not equal (small, medium, large). Interval: equal gaps, no true zero (temperature in Celsius). Ratio: equal gaps and a true zero, so "twice as much" makes sense (weight). Discrete: counted. Continuous: measured.

**Practice question.** Give the level of: postcode, T-shirt size, year of birth, number of logins, delivery time. For the last two, also discrete or continuous.

> **Answers.** Nominal (the digits are only a name); ordinal; interval (year 0 is not "no time"); ratio, discrete; ratio, continuous.

**Read again.** [Types of data and levels of measurement](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/01-types-of-data-and-levels-of-measurement/).

## Sitting 7: counting, binomial, Poisson

### Counting

Asked in 1 of 13 (January 2025, 2 marks: defective items in a draw without replacement). It is here because the binomial needs it.

**Know by heart.** When order matters: $^nP_r = \frac{n!}{(n - r)!}$. When order does not: $\binom{n}{r} = \frac{n!}{r!(n - r)!}$ ("n choose r").

**Practice question.** Of 8 laptops 3 are faulty. Four are picked at random without putting any back. (a) Probability of exactly one faulty. (b) At least one faulty. (c) How many 4-digit codes can be made from 8 different digits, each used at most once?

> **Answers.** (a) Ways to pick 4 of 8: $\binom{8}{4} = 70$. One of 3 faulty and three of 5 good: $3 \times 10 = 30$. $30/70 = 0.429$.
>
> (b) None faulty: $\binom{5}{4}/70 = 5/70$. $1 - 5/70 = 0.929$.
>
> (c) Order matters: $8 \times 7 \times 6 \times 5 = 1680$.

**The mistake that costs marks.** Using the binomial formula for a draw without replacement from a small group.

**Read again.** [Permutations and combinations](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/09-counting-permutations-and-combinations/).

### The binomial distribution

Asked in 5 of 13, once in the newest four; 3 or 4 marks. Kinds: one probability by binomial and by Poisson, compared (3 papers), find n and p from the mean and the variance or SD (2), expected number out of 1000 (1).

**Know by heart.** A Bernoulli trial has two results: success with probability p, failure with $q = 1 - p$. Its mean is p, its variance is pq.

The binomial variable X counts the number of successes in n independent trials with the same p:

$$
P(X = x) = \binom{n}{x} p^x q^{n-x}
$$

The power terms are the chance of one particular order of successes and failures, and the binomial coefficient counts how many orders there are. Mean is $np$, variance is $npq$.

To find n and p from the mean and variance: $q$ = variance / mean, then $p = 1 - q$, $n$ = mean / p.

At least one success: $1 - q^n$.

**Practice question.** (a) 30% of users click a banner. 8 users see it. Find the probability of exactly 2 clicks, at most 1, at least 2, and the mean and variance.

(b) A binomial variable has mean 6 and SD 2. Find n and p.

(c) In 500 groups of 8 users, in how many are there exactly 2 clicks on average?

> **Answers.** (a) $\binom{8}{2} = 28$.
>
> $$
> 28 \times 0.3^2 \times 0.7^6 = 0.2965
> $$
>
> $$
> \begin{aligned}
> P(0) &= 0.7^8 = 0.0576 \\
> P(1) &= 8 \times 0.3 \times 0.7^7 \\
>       &= 0.1977
> \end{aligned}
> $$
>
> At most 1: $0.0576 + 0.1977 = 0.2553$. At least 2: $1 - 0.2553 = 0.7447$. Mean: $8 \times 0.3 = 2.4$, variance: $2.4 \times 0.7 = 1.68$.
>
> (b) Variance $= 2^2 = 4$. $q = 4/6 = 2/3$, $p = 1/3$, $n = 6/(1/3) = 18$.
>
> (c) $500 \times 0.2965 = 148.2$, about 148.

**The mistake that costs marks.** Taking the SD as the variance. Leaving out the binomial coefficient. "At least 2" needs both P(0) and P(1) taken off.

**Read again.** [Bernoulli and binomial](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/).

### The Poisson distribution

Asked in 8 of 13, in all of the newest four; 2 to 5 marks. Kinds: a rate changed to a new time, length or count (3 papers), in place of the binomial (2), beside the binomial (3), mean given (1).

**Know by heart.** The Poisson distribution counts events that come independently at a steady average rate when there is no fixed number of trials: calls in an hour, flaws in a cable. Its formula is

$$
P(X = x) = \frac{e^{-\lambda}\lambda^x}{x!}
$$

where $x = 0, 1, 2, \dots$ and $\lambda$ is the average count for the stretch the question asks about. Both the mean and the variance equal $\lambda$.

The first step is to rescale. If the rate is 0.5 calls a minute and the question asks about 5 minutes, then $\lambda = 2.5$. In the January 2026 key, naming the distribution and its $\lambda$ is a mark by itself.

The list of values never ends, so "at least" and "more than" are done from the other side. "At least 3" is $1 - P(0) - P(1) - P(2)$. "More than 4" is $1 - P(0) - \dots - P(4)$.

In place of the binomial: when n is large and p is small, use $\lambda = np$. Rule of thumb: $n \ge 100$ and $np \le 10$.

Each term from the one before: $P(x) = P(x - 1) \times \lambda/x$.

**Practice question.** (a) A help desk gets 0.5 calls a minute on average. In 5 minutes, find the probability of no call, at most 2, at least 3, more than 4.

(b) 1% of parts are bad, packed 150 to a box. Use Poisson for exactly 2 bad parts in a box and for at least one, and estimate how many of 1000 boxes have none.

(c) For $n = 12$, $p = 0.3$, compare the binomial and the Poisson value of $P(X = 2)$ and say why they differ.

> **Answers.** (a) $\lambda = 2.5$, $e^{-2.5} = 0.0821$.
>
> $$
> \begin{aligned}
> P(0) &= 0.0821 \\
> P(1) &= 0.2052 \\
> P(2) &= 0.2565 \\
> P(3) &= 0.2138 \\
> P(4) &= 0.1336
> \end{aligned}
> $$
>
> At most 2: $0.0821 + 0.2052 + 0.2565$ $= 0.5438$. At least 3: $1 - 0.5438 = 0.4562$. More than 4: $1 - 0.8912 = 0.1088$.
>
> (b) $\lambda = 150 \times 0.01 = 1.5$.
>
> $$
> \begin{aligned}
> P(2) &= e^{-1.5} \times 1.5^2/2 \\
>   &= 0.2510
> \end{aligned}
> $$
>
> (the exact binomial value is 0.2525). At least one: $1 - e^{-1.5} = 0.7769$. None: 0.2231, about 223 boxes.
>
> (c) Binomial:
>
> $$
> 66 \times 0.3^2 \times 0.7^{10} = 0.1678
> $$
>
> $\lambda = 3.6$, Poisson: 0.1771. The Poisson value is off by about 6%, because $p = 0.3$ is not small and $n = 12$ is not large.

**The mistake that costs marks.** Using the rate as printed without rescaling. For "more than 4", leaving $P(4)$ out of the sum that is taken off.

**Read again.** [The Poisson distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/01-the-poisson-distribution/).

## Sitting 8: Naive Bayes

### Naive Bayes with smoothing

Asked in 4 of 13, two of the newest four; 5 marks each in three papers, 8 in one. Three classify a short message with smoothing, one uses a table of features with a zero count.

**Know by heart.** For each class, the score is: prior times the product of the likelihoods of the features. "Naive" means the features are treated as independent once the class is known. The class with the larger score wins.

For text with Laplace smoothing ([zero counts and smoothing](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/)):

$$
P(w \mid c) = \frac{\text{count of } w
  \text{ in } c + 1}{\text{words in }
  c + V}
$$

V is the number of different words in all training messages together. "Words in c" means all words of the class, with repeats counted. The +1 keeps a word never seen in a class from making the whole product 0.

For a table of features: add 1 to the count in the numerator, and add the number of values that feature can take to the denominator.

Steps: priors, V, words per class, each likelihood, products, compare, name the class.

The scores are not probabilities. To get probabilities, divide each score by the sum of all scores.

**Practice question.** (a) Training messages:

| Message | Class |
| --- | --- |
| win cash now | Spam |
| free cash | Spam |
| meeting now | Ham |
| lunch at noon today | Ham |

Classify "free cash now".

(b) 10 customers: 6 left, 4 stayed. Monthly plan: 5 of those who left, 1 of those who stayed. Contact by email: 0 of those who left, 3 of those who stayed. Plans: monthly, yearly. Contact: phone, email, chat. Classify a customer with a monthly plan and contact by email, without and with smoothing.

> **Answers.** (a) Priors: 2/4 = 0.5 each. V: win, cash, now, free, meeting, lunch, at, noon, today = 9. Spam has 5 words, Ham has 6. Denominators: $5 + 9 = 14$ and $6 + 9 = 15$.
>
> | Word | Spam | Ham |
> | --- | --- | --- |
> | free | 2/14 | 1/15 |
> | cash | 3/14 | 1/15 |
> | now | 2/14 | 2/15 |
>
> $$
> \begin{aligned}
> \text{Spam: } &0.5 \times
>   \frac{2 \cdot 3 \cdot 2}{14^3} \\
>   &= 0.00219
> \end{aligned}
> $$
>
> $$
> \begin{aligned}
> \text{Ham: } &0.5 \times
>   \frac{1 \cdot 1 \cdot 2}{15^3} \\
>   &= 0.000296
> \end{aligned}
> $$
>
> Spam wins, with share $0.00219/(0.00219 + 0.000296)$ $= 0.88$.
>
> (b) Without smoothing:
>
> $$
> \begin{aligned}
> \text{Left: } &0.6 \times \tfrac{5}{6}
>   \times 0 = 0 \\
> \text{Stayed: } &0.4 \times \tfrac{1}{4}
>   \times \tfrac{3}{4} = 0.075
> \end{aligned}
> $$
>
> The zero wipes out everything the monthly plan says.
>
> With smoothing (plans have 2 values, contact has 3):
>
> $$
> \begin{aligned}
> \text{Left: } &0.6 \times \tfrac{5+1}{6+2}
>   \times \tfrac{0+1}{6+3} \\
>   &= 0.6 \times 0.75 \times 0.111 \\
>   &= 0.050
> \end{aligned}
> $$
>
> $$
> \begin{aligned}
> \text{Stayed: } &0.4
>   \times \tfrac{1+1}{4+2}
>   \times \tfrac{3+1}{4+3} \\
>   &= 0.4 \times 0.333 \\
>   &\quad \times 0.571 \\
>   &= 0.076
> \end{aligned}
> $$
>
> Stayed in both cases, but the smoothed scores are close, so the evidence is weaker than the zero made it look.

**The mistake that costs marks.** Counting a repeated word twice in V. Leaving V out of the denominator. Forgetting the prior.

An error worth knowing: the key of the July 2024 makeup counts some rows wrongly and ends with "cannot decide". If you practise with it, redo its counts. State the independence assumption and show the smoothed scores.

**Read again.** [Conditional independence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/05-conditional-independence/), [why the assumption is made](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/01-why-naive-bayes-assumes-conditional-independence/), [the classifier](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/), [zero counts and smoothing](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/), [Naive Bayes for text](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/).

## Sitting 9: the normal curve at work

### Normal in place of the binomial

Asked in 4 of 13, none of the newest four; 3 or 4 marks each time.

**Know by heart.** When n is large, the binomial bars look like a bell. Use the normal curve with $\mu = np$ and $\sigma = \sqrt{npq}$. Rule of thumb: np and nq both at least 15 (some books say 5 or 10).

The continuity correction accounts for the fact that each whole number k is a bar from $k - 0.5$ to $k + 0.5$:

| Asked | Use |
| --- | --- |
| $X \ge k$ | from $k - 0.5$ |
| $X > k$ | from $k + 0.5$ |
| $X \le k$ | up to $k + 0.5$ |
| $X < k$ | up to $k - 0.5$ |
| $X = k$ | $k - 0.5$ to $k + 0.5$ |

One key takes a mark off when the correction is missing.

**Practice question.** 40% of visitors use the mobile site. Of 100 visitors, find the probability that (a) at least 50 do, (b) more than 35 and fewer than 45 do, (c) exactly 40 do. First check that the normal curve may be used.

> **Answers.** $np = 40$, $nq = 60$, both at least 15, so the normal curve may be used. $\sigma = \sqrt{24} = 4.899$.
>
> (a) From 49.5: $z = 9.5/4.899 = 1.94$, $1 - 0.9738 = 0.0262$.
>
> (b) 36 to 44, so the correction gives 35.5 to 44.5: $z = -0.92$ and $0.92$.
>
> $$
> 2 \times 0.8212 - 1 = 0.6424
> $$
>
> (c) 39.5 to 40.5: $z = -0.10$ and $0.10$.
>
> $$
> 2 \times 0.5398 - 1 = 0.0796
> $$
>
> The exact binomial values are 0.0271, 0.6416 and 0.0812.

**The mistake that costs marks.** Including 35 and 45 in (b), though "more than" and "fewer than" leave them out. Forgetting the correction. Look at z before opening the table: in two papers every value was more than 4 SDs from the mean, and the answer was about 0 or 1.

**Read again.** [The normal approximation to the binomial](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/05-the-normal-approximation-to-the-binomial/).

### Sample mean and sample proportion

Asked in 5 of 13, once in the newest four (June 2025, 2 marks); 2 to 4 marks. Four ask the probability that a sample mean lies in a range, one asks which distribution the sample mean follows. A sample proportion has not been asked in a mid-sem; it was in one end-sem paper.

**Know by heart.** Take many samples of size n and work out the mean of each. These means vary less than single values. Their mean is $\mu$ and their standard deviation, called the standard error, is $\sigma/\sqrt{n}$. So the z score for a sample mean is

$$
z = \frac{\bar x - \mu}{\sigma / \sqrt{n}}
$$

The central limit theorem says that for large n (rule of thumb $n \ge 30$) the sample mean is close to normal whatever the shape of the population. If the population itself is normal, the sample mean is exactly normal for any n.

Small population: when the sample is 5% of the population or more, drawn without putting back, multiply the standard error by $\sqrt{\frac{N - n}{N - 1}}$ where N is the size of the population.

A sample proportion $\hat p$ is the share in the sample. Its mean is P and its standard error is $\sqrt{\frac{P(1-P)}{n}}$, with the population value P under the root. It is close to normal when nP and $n(1 - P)$ are both at least 15. No continuity correction is used here.

**Practice question.** (a) Session length has mean 120 seconds and SD 15 seconds. For a random sample of 36 sessions find the probability that the sample mean is between 115 and 123. Why may z be used, though nothing says the lengths are normal?

(b) Redo it if the 36 are drawn without replacement from only 400 sessions.

(c) 30% of all users have a paid plan. In a sample of 210 users, find the probability that more than 35% have one.

> **Answers.** (a) Standard error: $15/\sqrt{36} = 2.5$. $z = -5/2.5 = -2$ and $3/2.5 = 1.2$.
>
> $$
> 0.8849 - 0.0228 = 0.8621
> $$
>
> n = 36 is at least 30, so the central limit theorem applies.
>
> (b) 36 of 400 is 9%, above 5%. The finite population factor is $\sqrt{364/399} = 0.955$. Standard error: $2.5 \times 0.955 = 2.388$. $z = -2.09$ and $1.26$.
>
> $$
> 0.8962 - 0.0183 = 0.8779
> $$
>
> A little higher, since the means now vary less.
>
> (c) $nP = 63$ and $n(1-P) = 147$, both at least 15. Standard error: $\sqrt{0.3 \times 0.7/210} = 0.0316$. $z = 0.05/0.0316 = 1.58$.
>
> $$
> 1 - 0.9429 = 0.0571
> $$

**The mistake that costs marks.** Dividing by $\sigma$ and not by $\sigma/\sqrt{n}$. Using the sample share under the root. In three of the four papers z was far outside the table: above about 3.5 write "about 1" or "about 0" with the reason.

**Read again.** [Populations, samples and statistics](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/06-populations-samples-and-statistics/); [the sampling distribution of the mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/01-the-sampling-distribution-of-the-mean/); [the central limit theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/02-the-central-limit-theorem/); [probabilities for a sample mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/03-probabilities-for-a-sample-mean/); [the sampling distribution of a proportion](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/04-the-sampling-distribution-of-a-proportion/).

## Sitting 10: the practice paper

Take the [practice paper](/library/ai-ml-course/semester-1/mid-sem-revision/07-statistical-methods-practice-paper/), two hours, no notes, a z table beside you. Mark it. Go back to the sections that went wrong.

## Sitting 11: intervals and tests

The official syllabus list runs up to hypothesis testing. It was said in class that t, F, chi-square, confidence intervals and derivations are not in this mid-sem. No past mid-sem of the 13 asked a hypothesis test. Two of them asked for a confidence interval or a sample size (one with t). So this sitting is short, and comes last.

### Confidence intervals and sample size

Asked in 2 of 13: 4 marks in February 2024 (half of it needing t), 2 marks in June 2025.

**Know by heart.** A confidence interval for the mean is

$$
\bar x \pm z\,\frac{\sigma}{\sqrt{n}}
$$

with z = 1.645 (90%), 1.96 (95%), 2.576 (99%). The part after the $\pm$ is the margin of error. It needs a random sample, $\sigma$ known, and a normal population or n at least 30.

The sample size for a margin e is

$$
n = \left(\frac{z\sigma}{e}\right)^2
$$

always rounded up.

Meaning of 95%: if the method is repeated on many samples, about 95% of the intervals hold the true mean.

**Practice question.** A sample of 81 has mean 52; $\sigma = 9$. (a) 95% and 99% intervals. (b) Which is wider and why? (c) Sample size for a margin of 1.5 at 95%.

> **Answers.** Standard error: $9/9 = 1$.
>
> (a) $52 \pm 1.96$: 50.04 to 53.96. $52 \pm 2.576$: 49.42 to 54.58.
>
> (b) The 99% interval is wider. To be right more often, the interval must cover more.
>
> (c)
>
> $$
> \begin{aligned}
> n &= (1.96 \times 9/1.5)^2 \\
>   &= 11.76^2 = 138.3
> \end{aligned}
> $$
>
> so 139.

**The mistake that costs marks.** Rounding the sample size to the nearest number, and so down.

**Read again.** [Confidence intervals and sample size](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/05-confidence-intervals-and-sample-size/).

### Hypothesis testing with z

Asked in 0 of 13. End-sem papers ask it: one mean, one proportion, two proportions.

**Know by heart.** Five steps:

1. The null hypothesis $H_0$ (the claim, with the equals sign) and the alternative $H_1$.
2. The level $\alpha$: the chance accepted of rejecting a true $H_0$.
3. The test statistic. For a mean: $z = \frac{\bar x - \mu_0}{\sigma/\sqrt{n}}$. For a proportion: $z = \frac{\hat p - P_0}{\sqrt{P_0(1-P_0)/n}}$.
4. Compare with the critical value: 1.96 for two sides at 5%, 1.645 for one side at 5%, 2.576 and 2.326 at 1%.
5. Conclusion in the words of the question.

The p value is the chance, if $H_0$ is true, of a result at least this extreme. Reject when it is below $\alpha$.

"Do not reject" does not prove the claim.

**Practice question.** (a) A job is said to take 50 minutes on average, $\sigma = 8$. In 64 runs the mean is 52.2. Test at 5%, two-sided, and give the p value. Does the answer change at 1%?

(b) A vendor claims that 60% of users renew. In a sample of 240, 150 renew. Test the claim at 5%, two-sided.

> **Answers.** (a) $H_0: \mu = 50$, $H_1: \mu \ne 50$. Standard error: $8/8 = 1$. $z = 2.2$, beyond 1.96: reject. The average time is not 50 minutes, on this evidence.
>
> p value: $2 \times (1 - 0.9861) = 0.0278$. At 1% the critical value is 2.576: do not reject.
>
> (b) $H_0: P = 0.6$, $H_1: P \ne 0.6$. $\hat p = 150/240 = 0.625$. Standard error: $\sqrt{0.6 \times 0.4/240} = 0.0316$. $z = 0.79$, inside 1.96: do not reject. The sample agrees with the claim.
>
> p value: $2 \times (1 - 0.7852) = 0.43$.

**The mistake that costs marks.** Writing $H_0$ about the sample mean and not about $\mu$. Writing "the claim is proved".

**Read again.** [Hypothesis testing with the z test](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/07-hypothesis-testing-with-the-z-test/).

### t, chi-square and F

Asked in 1 of 13: a t interval, as half of a 4-mark part in February 2024.

**Know by heart.** When $\sigma$ is not known and the sample standard deviation s is used in its place, and the population is normal, the statistic $t = \frac{\bar x - \mu}{s/\sqrt{n}}$ has $n - 1$ degrees of freedom. Its curve has heavier tails than the normal. Chi-square is a sum of squares of independent standard normals; it is used for one variance. F compares two variances.

**Practice question.** 16 readings from a normal population have mean 21 and $s = 4$. The claim is $\mu = 19$. Compute t and its degrees of freedom. The two-sided 5% value for 15 degrees of freedom is 2.131. Decide.

> **Answers.** $t = 2/(4/4) = 2$, 15 degrees of freedom. $2 < 2.131$: do not reject. With the normal value 1.96 the decision would have been the other one, which is why t is used for a small sample.

**Read again.** [The t, chi-square and F distributions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-08/06-the-t-chi-square-and-f-distributions/).
