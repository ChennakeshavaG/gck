---
title: "Week 6"
description: "Expected value rules, variance, densities, joint distributions, and the binomial distribution."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

[Week 5](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/) finished Naive Bayes and then introduced random variables: a number attached to every outcome, the probability of each value, and the expected value. This week builds on that foundation in three stages. First, single variables: the rules for expected value and variance, the cumulative distribution function (CDF), and variables that fill an interval instead of taking separate values. Second, two variables at once: joint, marginal, conditional, and independence, first in tables and then in densities. Third, the first named distributions: Bernoulli (one yes-or-no trial) and binomial (the number of successes in a fixed number of trials).

The posts are best read in order, except that the binomial part needs only the rules for expected value and variance together with the counting from [Week 2](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/09-counting-permutations-and-combinations/). Two integrals appear during the week; both are explained where they first come up. All of this feeds into machine learning directly: features and the class label are random variables on the same data row, a classifier that outputs probabilities gives the conditional distribution of the class when the features are known, and the label of a yes-or-no classifier is a Bernoulli variable. [Week 7](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/) continues with the Poisson distribution, for counts that have no fixed number of trials, and the normal distribution.

## By the end of this week

- Find the expected gain of a game and say whether the game is fair.
- Use the rules for expected value and variance of $aX + b$, $X + Y$, and $X - Y$, and say which of them need independence.
- Find a variance as $E(X^2) - [E(X)]^2$ and explain why $2X$ spreads more than the sum of two separate dice.
- Build a CDF from a table, read probabilities of ranges off it with care for $<$ and $\le$, and recover the table from the CDF.
- Check that a function is a density, find an unknown constant, and integrate for a probability, a mean, and a variance, splitting the integral where the formula changes.
- Go from a density to its CDF and back.
- Say when no constant can make a function a density.
- Read a joint table; find marginals, the probability of a region, and $E(XY)$; find the constant in a joint formula; build a joint table from an experiment.
- Decide whether two variables are independent, from a table or a density: one failing cell is enough for no, and every cell must match for yes.
- Do a double integral; draw the region first and set the limits from it.
- Find a conditional distribution from a joint one, given one value or a range, and say when it is undefined.
- Decide whether a situation is binomial by checking four conditions; use the formula, the complement, and the mean $np$ and variance $npq$; find $n$ and $p$ from a mean and a variance.

## If your class notes say something else

- $E(X/Y)$ is not $E(X)/E(Y)$, even when $X$ and $Y$ are independent. The slide's words "unless they are independent" belong to the product $E(XY)$. In class $X/Y$ was read aloud as "X given Y"; here it is an ordinary division. [Expectation rules, and the variance of a random variable](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/)
- The rule for the variance of $aX + bY$ needs $X$ and $Y$ independent. The slide says so; it was not said aloud. [Expectation rules, and the variance of a random variable](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/)
- $P(X = x) = kx$ for $x = 1$ to $5$: the chance that $X$ is prime is $10/15 = 2/3$. The slide prints $11/15$; 1 is not a prime. [Expectation rules, and the variance of a random variable](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/)
- Probabilities $k, 2k, 3k, 2k, k$ at 0 to 4: the slide's table of $F$ leaves out $x = 2$. $F(2) = 6/9$. [The cumulative distribution function](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/02-the-cumulative-distribution-function/)
- Density $2e^{-2x}$: $P(X \le 1) = 1 - e^{-2}$, about 0.8647, and $P(1 < X < 3)$ is $e^{-2} - e^{-6}$, about 0.1329. The printed answers have $e^{-3}$ in place of $e^{-2}$. [Continuous random variables and the density function](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/)
- $K(2x + 3y)$ for $x = 0, 1, 2$ and $y = 1, 2, 3$: the practice problem says to show that $X$ and $Y$ are independent. They are not: the cell $(0, 1)$ is $4/96$ but the product of its marginals is $5/96$. [Joint and marginal distributions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/04-joint-and-marginal-distributions/)
- Independent has nothing to do with whether two curves cross. The test is that the joint density equals the product of the marginals. [Joint densities: two continuous variables](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/05-joint-densities/)
- The conditional rule has the joint probability $P(X = x, Y = y)$ on top, not a conditional probability. The slide prints a conditional probability there. [Conditional distributions: one variable given the other](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/06-conditional-distributions/)
- In one trial, success and failure are mutually exclusive, not independent. A handwritten slide says independent. It is the separate trials that are independent. [The Bernoulli and binomial distributions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/)
- A fixed number of trials is only the first of four conditions for a binomial. Trains on time out of 100 also need independence and the same chance for each; one late train often delays the next. [The Bernoulli and binomial distributions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/)
- The slides' long derivation of the binomial mean and variance drops the number of strings, $\binom{n}{x}$, on one slide and has it again on the next. The post gets the same results by adding $n$ Bernoulli variables. [The Bernoulli and binomial distributions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/)

## For the exam

The counts are from 13 past mid-semester papers of 30 marks each. The exam is closed book, and the steps carry marks. This week holds the topic with the most marks: two variables together.

Class said that only simple problems on joint, marginal and conditional distributions will be asked, finding a constant $c$ among them. "Show that this is a density" is a typical question. Know two integrals by heart: $x^n$ gives $x^{n+1}/(n+1)$ for $n \ne -1$, and $e^{ax}$ gives $e^{ax}/a$ for $a \ne 0$. A small substitution can come up.

### Two variables

In 12 of the 13, for about 4.2 marks a paper. A joint table, or a formula for one, is in 9 papers and a joint density in 4 (one paper had both).

A joint table carries 3 to 6 marks.

- The table is given, sometimes with an unknown $k$; or a formula is given, such as $c(x^2 + y + 1)$ or $cxy$; or you build the table, from two independent marginals or from three coin tosses.
- Then come the marginals, one probability, independence, and a conditional (in 6 papers, some over a range such as $X < 2$ given $Y < 2$). Sometimes the mean and variance of a marginal.
- Write every cell as a table first. The total of 1 gives the constant. The row sums and column sums are the marginals.
- For independence, one failing cell says no. To say yes, show every cell.
- For a conditional, add the cells of the condition, add those that also fit the question, and divide once.
- The January 2026 key splits 5 marks like this: the constant 1, a joint probability 1, independence 1, the conditional 2.
- Slips that cost marks: dividing by the wrong marginal; reading the rows as $X$ when the table has $X$ along the top; testing one cell that happens to match and saying independent.

A joint density carries 3 to 5 marks.

- Find or check the constant (all 4 papers), then marginals, independence, or a probability over a rectangle. Once each: a conditional, a triangle $X + Y < 3$, and $E(X)$, $E(Y)$, $E(XY)$.
- December 2025 asked $6x^2y$ on the unit square: check that it is a density, then marginals, a rectangle, independence and the three expected values.
- Write the range beside every marginal. One key gives 1 mark each for the constant, each marginal, and independence.

### One continuous variable

In 7 of the 13, three of the newest four among them, for 3 to 5 marks.

- Every one asks for a constant. Most then ask for a probability. Three ask for the mean, and two of those for the variance too.
- Also asked: a density in two pieces, and a function that no constant makes a density. Check that the density is never negative.
- A CDF in two pieces was asked in January 2026. Use $F = 1$ at the right end to find $k$, subtract values of $F$ for a probability, and differentiate for the density.

### One discrete variable

In 6 of the 13, two of the newest four among them, mostly for 3 to 5 marks: find $k$, the mean, $E(X^2)$, the variance, the probability of a range.

- $E(X^2)$ is not the variance: subtract the square of the mean.
- In $V(2X + 3)$ the 3 drops out and the 2 is squared.
- December 2025 had a table with $k^2$ in it, printed with one column missing. As printed, $8k^2 + 9k = 1$ and $k$ is about 0.102. The key uses the full table, $10k^2 + 9k = 1$, and $k = 0.1$. If a table looks wrong, write down which reading you use. Keep the positive root.

### Binomial

In 5 of the 13, one of the newest four among them, for 3 or 4 marks. Bernoulli alone has not been asked.

- The binomial value beside its Poisson approximation, in 3 papers. See [The Poisson distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/01-the-poisson-distribution/).
- $n$ and $p$ from the mean and the variance or standard deviation, in 2 papers. Square a standard deviation first. A range above $n$ has probability 0.
- The expected number of families out of 1000, in 1 paper.

### Practise by hand

1. $f(x, y) = c(x + 2y)$ for $x = 0, 1, 2$ and $y = 0, 1$. Find $c$, both marginals, whether $X$ and $Y$ are independent, and $P(Y = 1 \mid X \ge 1)$.
2. The joint density $6xy^2$ on the unit square. Find the marginals, whether $X$ and $Y$ are independent, and $P(X < 0.5, Y > 0.5)$.
3. The density $kx(2 - x)$ on 0 to 2. Find $k$, the mean, the variance and $P(X < 0.5)$.
4. Probabilities $k, 3k, 4k, 2k$ at 0, 1, 2, 3. Find $k$, the mean, the variance and $V(3X - 1)$.
5. A binomial distribution with mean 3 and variance 2.1. Find $n$, $p$ and $P(X \ge 1)$.

> **Answers.**
>
> 1. $c = 1/12$. $X$ has $2/12$, $4/12$, $6/12$ and $Y$ has $3/12$, $9/12$. Not independent: the cell $(0, 0)$ is 0 and its two marginals are not. The conditional is $7/10$.
> 2. $2x$ and $3y^2$, each on 0 to 1. Independent. The probability is $1/4 \times 7/8 = 7/32$.
> 3. $k = 3/4$, mean 1, variance $1/5$, probability $5/32$.
> 4. $k = 0.1$, mean 1.7, variance 0.81, and $V(3X - 1) = 9 \times 0.81 = 7.29$.
> 5. $q = 2.1/3 = 0.7$, so $p = 0.3$ and $n = 10$. The probability is $1 - 0.7^{10}$, about 0.9718.

All topics, ranked, with a worked question each: [Statistical Methods: mid-sem revision](/library/ai-ml-course/semester-1/mid-sem-revision/03-statistical-methods/). A full paper to sit: [Statistical Methods: practice paper for the mid-sem](/library/ai-ml-course/semester-1/mid-sem-revision/07-statistical-methods-practice-paper/).
