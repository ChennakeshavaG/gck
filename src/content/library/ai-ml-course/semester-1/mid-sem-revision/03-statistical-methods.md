---
title: "Statistical Methods: what the mid-sem asks"
date: 2026-12-19
description: "The topics past mid-sem papers of Introduction to Statistical Methods ask most, with a fresh practice question and a worked answer for each."
---

The mid-semester test of Introduction to Statistical Methods is on 2 January 2027 and covers lecture sessions 1 to 8. This guide ranks its topics by how often past mid-sem papers ask them, so the frequent ones can be practised first.

The counts come from 13 past mid-sem papers, sat between January 2023 and January 2026, each out of 30 marks. They include regular sittings and makeups (the second sitting, for students who missed the first), and three of them were set for another programme that takes the same course. A topic's count is the number of papers that ask it, however many parts of a paper do. The marks figure for a topic is the average it carries in a paper that asks it.

Some answer keys passed round for these papers have mistakes: a left-skewed data set called positively skewed, a pmf table solved as if it had a column the printed paper leaves out, a Poisson value said to overestimate when it underestimates. Check a key's working before you learn from it.

## The shape of the paper

The six papers from January 2025 on were closed book, 2 hours, 30 marks, and nearly all had six questions of 5 marks each, often split into two parts. Older papers were sometimes online and open book, with seven or eight questions.

The two most recent papers, December 2025 and its January 2026 makeup, ask the same things between them: describing a small data set with an outlier check, Bayes' theorem (Naive Bayes in December), the normal distribution, a joint distribution, one single random variable, a Poisson part, and inclusion and exclusion for three events. Expect a paper of that kind.

## Must practise

These topics are asked in 9 or more of the 13 papers.

### Joint distribution of two random variables

Asked in 12 of 13 papers, usually about 5 marks (4.6 on average).

A **joint distribution** gives the probability of each pair of values of two random variables $X$ and $Y$. The **marginal distribution** of $X$ is the distribution of $X$ alone, found by adding the joint probabilities across each row. The usual questions:

- A table of joint probabilities with an unknown $k$, or a formula such as $c\,xy$: find the constant so that everything adds to 1.
- Find both marginal distributions, and a conditional probability such as $P(Y = 1 \mid X \ge 2)$.
- Say whether $X$ and $Y$ are independent: every joint probability must equal the product of its two marginals.
- Find $E(X)$, $E(Y)$, $E(XY)$, or the variance of a marginal.
- In about a third of the questions, a continuous joint pdf (probability density function), usually on a square or rectangle, with integrals in place of sums.

Where to learn it: Not in the Library yet (later in sessions 1 to 8).

Practice: at a bakery counter, $X$ is the number of loaves in an order and $Y$ is 1 if the order also has a cake and 0 if not. Their joint probabilities are:

| | $Y = 0$ | $Y = 1$ |
| --- | --- | --- |
| $X = 1$ | $2k$ | $k$ |
| $X = 2$ | $3k$ | $2k$ |
| $X = 3$ | $k$ | $k$ |

(a) Find $k$. (b) Find the marginal distributions of $X$ and $Y$. (c) Are $X$ and $Y$ independent? (d) Find $P(Y = 1 \mid X \ge 2)$. (e) Find $E(X)$, $Var(X)$ and $E(XY)$.

> **Answers.**
>
> (a) The six cells add to $10k = 1$, so $k = 0.1$.
>
> (b) $X$: $P(1) = 0.3$, $P(2) = 0.5$, $P(3) = 0.2$. $Y$: $P(0) = 0.6$, $P(1) = 0.4$.
>
> (c) No. $P(X = 1, Y = 0) = 0.2$, but $P(X = 1)\,P(Y = 0)$ is $0.3 \times 0.6$, or $0.18$. One cell that fails is enough.
>
> (d) $P(X \ge 2) = 0.7$ and $P(Y = 1, X \ge 2)$ is $0.2 + 0.1 = 0.3$, so the answer is $\frac{0.3}{0.7} = \frac37 \approx 0.429$.
>
> (e) $E(X) = 0.3 + 1.0 + 0.6 = 1.9$. $E(X^2)$ is $0.3 + 2.0 + 1.8$, or $4.1$, so $Var(X) = 4.1 - 1.9^2 = 0.49$. Only cells with $Y = 1$ add to $E(XY)$: $1 \times 0.1 + 2 \times 0.2$ plus $3 \times 0.1$, which is $0.8$.

### Normal distribution and z-scores

Asked in 12 of 13 papers, usually about 4 marks (4.2 on average).

A value $x$ of a normal variable with mean $\mu$ and standard deviation $\sigma$ is turned into a **z-score**, $z = \frac{x - \mu}{\sigma}$, the number of standard deviations it lies from the mean. The z table then gives $\Phi(z)$, the probability of a value below $z$. The usual questions:

- The probability below a value, above it, or between two values, often turned into a count ("how many of 750").
- The inverse: the value that cuts off the top 5 percent.
- Data measured "to the nearest hour", which needs a half-unit adjustment at each end.
- The normal approximation to the binomial, with a **continuity correction** (half a unit added or taken away, because a whole-number count is replaced by a continuous variable). Check the z-scores first: some asked values lie so far out that the answer is about 0.

Where to learn it: Not in the Library yet (later in sessions 1 to 8).

Practice: delivery times for a food app are normally distributed with mean 32 minutes and standard deviation 5 minutes. (a) What is the probability that a delivery takes more than 40 minutes? (b) What is the probability that it takes between 25 and 37 minutes? (c) Of 600 deliveries, about how many take more than 40 minutes? (d) Only 10 percent of deliveries take longer than what time?

> **Answers.**
>
> (a) $z = \frac{40 - 32}{5} = 1.6$ and $\Phi(1.6) = 0.9452$, so $P(X > 40)$ is $1 - 0.9452$, or $0.0548$.
>
> (b) $z = \frac{25 - 32}{5} = -1.4$ and $z = \frac{37 - 32}{5} = 1.0$. $\Phi(1.0) - \Phi(-1.4)$ is $0.8413 - 0.0808$, or $0.7605$.
>
> (c) $600 \times 0.0548 = 32.9$, about 33 deliveries.
>
> (d) The z with $\Phi(z) = 0.90$ is 1.28 (the table gives $\Phi(1.28) = 0.8997$). The time is $32 + 1.28 \times 5 = 38.4$ minutes.

### Bayes' theorem, with the law of total probability

Bayes' theorem is asked in 10 of 13 papers, usually about 5 marks (4.7 on average). The law of total probability, which gives its denominator, is asked in 11 of 13.

When causes $E_1, \dots, E_k$ are mutually exclusive and cover every case, the law of total probability gives the chance of a result $A$, and Bayes' theorem turns the condition round:

$$
\begin{aligned}
P(A) &= \sum_i P(A \mid E_i)\,P(E_i) \\
P(E_i \mid A) &= \frac{P(A \mid E_i)\,P(E_i)}{P(A)}
\end{aligned}
$$

The usual questions:

- Two to four sources with prior probabilities and a rate for each (machines and defect rates, email accounts and spam). Find the total probability, then the chance of one source given the result, sometimes "not from source 2".
- The same question again after one prior is changed.
- A rare disease and a test with a given sensitivity (the chance the test is positive for someone with the disease) and specificity (the chance it is negative for someone without it).
- Bayes from a table of counts with one feature.

Where to learn it: [The law of total probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-the-law-of-total-probability/), [Bayes' theorem](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/01-bayes-theorem-and-its-proof/), [Bayes' theorem worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/02-bayes-theorem-worked-examples/), [Prior, likelihood, posterior and evidence](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/) and [Bayes' theorem from a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/04-bayes-from-a-table-of-counts/).

Practice: a shop sends 45 percent of its parcels by courier A, 35 percent by courier B and 20 percent by courier C. Of their parcels, 4, 6 and 10 percent arrive late. (a) What is the probability that a parcel arrives late? (b) A parcel arrived late. What is the probability that courier B carried it? (c) What is the probability that a late parcel was not carried by courier A?

> **Answers.**
>
> (a) By the law of total probability, with $L$ the event that a parcel is late:
>
> $$
> \begin{aligned}
> P(L) &= 0.45 \times 0.04 + 0.35 \times 0.06 + 0.20 \times 0.10 \\
> &= 0.018 + 0.021 + 0.020 = 0.059
> \end{aligned}
> $$
>
> (b) $P(B \mid L) = \frac{0.021}{0.059} = \frac{21}{59} \approx 0.356$.
>
> (c) $P(A \mid L) = \frac{0.018}{0.059} = \frac{18}{59}$, so the answer is $1 - \frac{18}{59} = \frac{41}{59} \approx 0.695$.

### Binomial distribution

Asked in 10 of 13 papers, usually about 4 marks (4.2 on average).

A **binomial** variable counts the successes in $n$ independent trials that each succeed with probability $p$. Its mean is $np$ and its variance $npq$, where $q = 1 - p$:

$$
P(X = x) = \binom{n}{x} p^x q^{\,n - x}, \qquad x = 0, 1, \dots, n
$$

The usual questions:

- Recover $n$ and $p$ from a given mean and standard deviation (or variance), then find a probability.
- Expected counts: "how many of 1,000 families have exactly 2 boys".
- An exact binomial probability compared with its Poisson approximation.
- A range $X$ cannot reach: with $n = 6$, $P(6 < X < 9) = 0$.

In half of the papers that count here, the binomial appears only inside a normal or Poisson approximation.

Where to learn it: Not in the Library yet (later in sessions 1 to 8).

Practice: the number of seeds that sprout in a tray is binomial with mean 6 and variance 2.4. (a) Find $n$ and $p$. (b) Find the probability that exactly 8 seeds sprout. (c) Find the probability that at least 9 sprout. (d) Of 500 trays, about how many have exactly 8 sprouting? (e) Find $P(X > 10)$.

> **Answers.**
>
> (a) $q = \frac{npq}{np} = \frac{2.4}{6} = 0.4$, so $p = 0.6$ and $n = \frac{6}{0.6} = 10$.
>
> (b) With $\binom{10}{8} = 45$:
>
> $$
> P(X = 8) = \binom{10}{8} (0.6)^8 (0.4)^2 = 45 \times 0.016796 \times 0.16 \approx 0.1209
> $$
>
> (c) $P(X = 9)$ is $10 \times (0.6)^9 \times 0.4$, about $0.0403$, and $P(X = 10)$ is $(0.6)^{10}$, about $0.0060$, so $P(X \ge 9) \approx 0.0464$.
>
> (d) $500 \times 0.1209 \approx 60$ trays.
>
> (e) 0: a tray has only 10 seeds, so $X$ cannot be more than 10.

### Continuous random variable: pdf or CDF

Asked in 10 of 13 papers, usually about 4 marks (4.1 on average).

A continuous random variable has a **pdf** $f(x)$: the probability of an interval is the area under $f$ over it, and the total area is 1. Its **CDF** (cumulative distribution function) is $F(x) = P(X \le x)$. The usual questions:

- Find $k$ so that a pdf such as $k(x + 1)$ on $[0, 2]$ integrates to 1, then a probability over an interval, the mean, $E(X^2)$ and the variance.
- A piecewise pdf, or a piecewise CDF from which you find $k$, a probability and the pdf.
- A uniform or exponential pdf.
- A pdf that goes negative for every $k$, so it cannot be valid. Saying so, with the reason, earns the marks.
- The chance of one exact value of a continuous variable, which is 0.

Where to learn it: Not in the Library yet (later in sessions 1 to 8). [Random variables](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/) only names them.

Practice: the time $X$, in hours, that a repair job takes has pdf $f(x) = k(2x + 1)$ for $0 \le x \le 2$, and 0 elsewhere. (a) Find $k$. (b) Find the CDF and $P(X < 1)$. (c) Find $P(X > 1.5)$. (d) Find $E(X)$ and $Var(X)$.

> **Answers.**
>
> (a) $\int_0^2 (2x + 1)\,dx = 4 + 2 = 6$, so $k = \frac16$.
>
> (b) $F(x) = \frac{x^2 + x}{6}$ for $0 \le x \le 2$ (0 below, 1 above). $P(X < 1) = F(1) = \frac26 = \frac13$.
>
> (c) $1 - F(1.5)$ is $1 - \frac{3.75}{6}$, which is $\frac{2.25}{6}$, or $0.375$.
>
> (d) Multiply by $x$, then by $x^2$, and integrate over $[0, 2]$:
>
> $$
> \begin{aligned}
> E(X) &= \tfrac16 \int_0^2 (2x^2 + x)\,dx = \tfrac16 \left(\tfrac{16}{3} + 2\right) = \tfrac{11}{9} \approx 1.222 \\
> E(X^2) &= \tfrac16 \int_0^2 (2x^3 + x^2)\,dx = \tfrac16 \left(8 + \tfrac83\right) = \tfrac{16}{9} \\
> Var(X) &= \tfrac{16}{9} - \left(\tfrac{11}{9}\right)^2 = \tfrac{144 - 121}{81} = \tfrac{23}{81} \approx 0.284
> \end{aligned}
> $$

### Describing a data set: five-number summary, outliers, mean and SD

The five-number summary and outliers are asked in 9 of 13 papers, usually about 3 to 4 marks (3.6 on average). Reading a summary table or commenting on skew, and the mean and standard deviation from raw data, come in the same papers.

The **five-number summary** is the minimum, the first quartile $Q_1$, the median, the third quartile $Q_3$ and the maximum. The **IQR** (interquartile range) is $Q_3 - Q_1$. A value below $Q_1 - 1.5\,IQR$ or above $Q_3 + 1.5\,IQR$ (the two **fences**) is an outlier. The usual questions:

- 10 to 15 values: sort them, give the five-number summary, the fences and any outlier.
- Say whether the data are skewed, from the mean against the median and from the box plot.
- Find the mean and standard deviation.
- Recent papers give 2 marks for a written interpretation: what the numbers suggest about the process.
- Older papers give a summary table of the kind pandas prints with `describe()` (count, mean, standard deviation, quartiles) and ask for three or four observations.

Quartile methods differ, and on one recent paper the method decided whether a value was an outlier. Write down which method you use. The course follows its textbook's position rule, $\frac{k(n+1)}{4}$.

Where to learn it: [Quartiles and the five point summary](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/02-quartiles-and-the-five-point-summary/), [The box and whisker plot, fences and outliers](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/03-box-plots-and-outliers/), [Range, variance and standard deviation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/) and [Symmetric and skewed data](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/).

Practice: eleven support tickets stayed open for these numbers of minutes: 21, 15, 27, 12, 52, 18, 24, 17, 25, 20, 22. (a) Give the five-number summary and the IQR. (b) Find the fences and name any outlier. (c) Find the mean and the sample standard deviation. (d) Describe the shape, and say what the data suggest about the support desk.

> **Answers.**
>
> (a) Sorted: 12, 15, 17, 18, 20, 21, 22, 24, 25, 27, 52. With $n = 11$ the positions $\frac{k(n+1)}{4}$ are 3, 6 and 9, so the summary is 12, 17, 21, 25, 52 and the IQR is 8. (The median-of-halves method gives the same quartiles here.)
>
> (b) Fences: $17 - 12 = 5$ and $25 + 12 = 37$. 52 is an outlier.
>
> (c) The values add to 253, so the mean is 23. The squared deviations add to 1,122, so $s^2 = \frac{1122}{10} = 112.2$ and $s \approx 10.59$ minutes.
>
> (d) The box is even (17 to 21 to 25), but the mean, 23, is above the median, 21, because of the one ticket at 52: the data are right-skewed by that outlier. Most tickets close in 12 to 27 minutes; one took about twice as long as any other and should be checked, for example for a ticket left waiting. The median and IQR describe the desk better than the mean and SD.

### Probability rules: Venn regions, inclusion and exclusion

Asked in 9 of 13 papers, usually about 5 marks (4.6 on average).

**Inclusion and exclusion** gives the chance that at least one of three events happens: add the three, take away the three pairs, add back the triple.

$$
P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C)
$$

The usual questions:

- For three events, sometimes from counts out of 10,000: "at least one", "exactly one" and "exactly two".
- "Only A" and "A and not B" regions, and De Morgan's law for $P(A^c \cup B^c \cup C^c)$, which is $1 - P(A \cap B \cap C)$.
- Fill in a table of set probabilities and check that it is consistent.
- Joint and "neither" probabilities for two events taken as independent.

Where to learn it: [Random experiments, sample spaces and events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/04-experiments-sample-spaces-and-events/), [Three definitions of probability, and the addition rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-three-definitions-of-probability/), [Five probability problems, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-probability-worked-examples/) and [Conditional probability with Venn regions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/).

Practice: of 2,000 laptops tested, 120 have a battery fault (B), 80 a screen fault (S) and 60 a keyboard fault (K). 20 have B and S, 15 have B and K, 10 have S and K, and 5 have all three. For a laptop picked at random, find the probability that it has (a) at least one fault, (b) exactly one fault, (c) exactly two faults, (d) $B^c \cup S^c \cup K^c$, that is, not all three.

> **Answers.**
>
> (a) $120 + 80 + 60$, minus $20 + 15 + 10$, plus $5$, is $220$ laptops, so $\frac{220}{2000} = 0.11$.
>
> (b) Only B: $120 - 20 - 15 + 5 = 90$. Only S: $80 - 20 - 10 + 5 = 55$. Only K: $60 - 15 - 10 + 5 = 40$. Together 185, so 0.0925.
>
> (c) Each pair without the third: $15 + 10 + 5 = 30$, so 0.015. Check: $185 + 30 + 5 = 220$.
>
> (d) By De Morgan's law, the answer is $1 - P(B \cap S \cap K)$, which is $1 - \frac{5}{2000}$, or $0.9975$.

### Conditional probability

Asked in 9 of 13 papers, usually about 3 to 4 marks (3.6 on average).

The chance of $A$ once $B$ is known to have happened is $P(A \mid B) = \frac{P(A \cap B)}{P(B)}$, defined only when $P(B) > 0$. The usual questions:

- From $P(A)$, $P(B)$ and one joint or conditional probability, find others such as $P(A \mid A \cup B)$ and $P(A^c \mid B^c)$.
- A probability given $A \cap B$ when $A$ and $B$ are mutually exclusive: it is undefined, and the answer is to say why.
- A word problem that gives the conditional one way round and asks the other.
- Conditionals read from a two-way table of counts.

Where to learn it: [Conditional probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/01-conditional-probability/), [The multiplication rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/), [Conditional probability on a table of counts](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/03-conditional-probability-on-a-table-of-counts/) and [Conditional probability with Venn regions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/04-conditional-probability-with-venn-regions/).

Practice: in a town, 50 percent of households own a car (A) and 40 percent own a bicycle (B). Of the households with a bicycle, 30 percent also own a car. (a) Find $P(A \cap B)$ and $P(A \cup B)$. (b) Find $P(B \mid A)$. (c) Find $P(A \mid A \cup B)$. (d) Find $P(A^c \mid B^c)$. (e) Events C and D are mutually exclusive, with $P(C) = 0.2$ and $P(D) = 0.3$. Find $P(C \mid C \cup D)$ and $P(D \mid C \cap D)$.

> **Answers.**
>
> (a) $P(A \cap B)$ is $P(A \mid B)\,P(B)$, which is $0.3 \times 0.4 = 0.12$. $P(A \cup B)$ is $0.5 + 0.4 - 0.12$, or $0.78$.
>
> (b) $\frac{0.12}{0.5} = 0.24$.
>
> (c) $A$ lies inside $A \cup B$, so $A \cap (A \cup B) = A$ and the answer is $\frac{0.5}{0.78} = \frac{25}{39} \approx 0.641$.
>
> (d) $P(A^c \cap B^c) = 1 - 0.78 = 0.22$ and $P(B^c) = 0.6$, so $\frac{0.22}{0.6} = \frac{11}{30} \approx 0.367$.
>
> (e) $P(C \cup D) = 0.5$, so $P(C \mid C \cup D) = \frac{0.2}{0.5} = 0.4$. $P(D \mid C \cap D)$ is undefined: $C$ and $D$ cannot happen together, so $P(C \cap D) = 0$ and the formula would divide by 0.

## Likely

These topics are asked in 5 to 8 of the 13 papers.

### Poisson distribution

Asked in 8 of 13 papers, usually about 3 marks (3.1 on average).

A **Poisson** variable counts events that happen at random at an average rate $\lambda$ in a fixed stretch of time or space:

$$
P(X = x) = \frac{e^{-\lambda} \lambda^x}{x!}, \qquad x = 0, 1, 2, \dots
$$

The usual questions:

- A rate per foot, per hour or per 100 cheques, rescaled to the length or time asked, then "at least", "at most" or a range.
- The Poisson approximation to the binomial, with $\lambda = np$, sometimes turned into a count.

Where to learn it: Not in the Library yet (later in sessions 1 to 8).

Practice: (a) a proofreader finds typing errors at an average rate of 0.25 per page. For a 10-page chapter, find the probability of no errors, of at most 2 errors, and of at least 2 errors. (b) 1 percent of the bulbs a factory makes are faulty, and they are packed in boxes of 200. Use the Poisson approximation to find the probability that a box has at most one faulty bulb, and about how many of 1,000 boxes that is.

> **Answers.**
>
> (a) $\lambda = 0.25 \times 10 = 2.5$. $P(0) = e^{-2.5} \approx 0.0821$. $P(X \le 2)$ is $e^{-2.5}$ times $(1 + 2.5 + 3.125)$, which is $6.625\,e^{-2.5}$, about $0.5438$. $P(X \ge 2)$ is $1 - e^{-2.5}(1 + 2.5)$, which is $1 - 3.5\,e^{-2.5}$, about $0.7127$.
>
> (b) $\lambda = 200 \times 0.01 = 2$. $P(X \le 1)$ is $e^{-2}(1 + 2)$, which is $3e^{-2} \approx 0.4060$, so about 406 boxes. (The exact binomial value is 0.4046.)

### Discrete random variable: pmf, mean and variance

Asked in 6 of 13 papers, usually about 5 marks (4.8 on average).

A discrete random variable has a **pmf** (probability mass function), the probability of each value. The probabilities must be between 0 and 1 and add to 1; the values of $X$ themselves can be negative. The mean is $E(X) = \sum x\,P(x)$ and the variance $Var(X) = E(X^2) - [E(X)]^2$. The usual questions:

- A pmf table or formula with a constant $k$, sometimes with $k^2$ terms, so a quadratic to solve. Keep the root that makes every probability valid.
- Probabilities such as $P(0 < X < 5)$, the mean and the variance, and once $Var(2X + 3)$, which is $4\,Var(X)$.
- Whether a pmf is valid.
- A pmf built by counting, such as defective items drawn without replacement.

Where to learn it: [Random variables](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/) and [Discrete probability distributions, and the expected value](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/) cover the pmf and the mean. The variance is not in the Library yet (later in sessions 1 to 8).

Practice: the number of attempts $X$ a network request needs has this pmf.

| Attempts | Probability |
| --- | --- |
| 1 | $k$ |
| 2 | $2k$ |
| 3 | $4k^2$ |
| 4 | $6k^2$ |

(a) Find $k$. (b) Find $P(1 < X < 4)$. (c) Find $E(X)$ and $Var(X)$. (d) Find $Var(3X - 2)$.

> **Answers.**
>
> (a) $10k^2 + 3k = 1$, so $(5k - 1)(2k + 1) = 0$ and $k = \frac15$ or $k = -\frac12$. A probability cannot be negative, so $k = 0.2$, and the pmf is 0.2, 0.4, 0.16, 0.24.
>
> (b) $P(X = 2) + P(X = 3)$ is $0.4 + 0.16 = 0.56$.
>
> (c) $E(X)$ is $0.2 + 0.8 + 0.48 + 0.96$, or $2.44$. $E(X^2)$ is $0.2 + 1.6 + 1.44 + 3.84$, or $7.08$. $Var(X)$ is $7.08 - 2.44^2$, or $1.1264$.
>
> (d) Adding a constant does not change the spread, and multiplying by 3 multiplies the variance by 9: $9 \times 1.1264 = 10.1376$.

### Mutually exclusive or independent

Asked in 6 of 13 papers, usually about 4 marks (4.0 on average).

Two events are **mutually exclusive** if they cannot happen together, $P(A \cap B) = 0$. They are **independent** if knowing one happened does not change the chance of the other, $P(A \cap B) = P(A)\,P(B)$. The usual questions:

- True or false with reasons, such as a claim that independent events have $P(A \cap B) = 0$.
- Show that two events with non-zero probabilities cannot be both mutually exclusive and independent.
- $P(A^c \cap B^c)$ for independent events.

Where to learn it: [Independent events, and how they differ from mutually exclusive ones](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/07-independent-and-dependent-events/) and [Independent events, worked](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/05-independent-events-worked-examples/).

Practice: say whether each statement is true or false, and give the reason. $P(A) = 0.4$ and $P(B) = 0.35$ throughout (a) to (c). (a) If $A$ and $B$ are independent, then $P(A \cap B) = 0$. (b) If $A$ and $B$ are independent, then $P(A^c \cap B^c) = 0.39$. (c) If $P(A \cup B) = 0.61$, then $A$ and $B$ are independent. (d) Events $E$ and $F$ with $P(E) = 0.55$ and $P(F) = 0.2$ can be both mutually exclusive and independent.

> **Answers.**
>
> (a) False. Independence gives $P(A \cap B) = 0.4 \times 0.35 = 0.14$. A joint probability of 0 means mutually exclusive.
>
> (b) True. The complements of independent events are independent, so $0.6 \times 0.65 = 0.39$.
>
> (c) True. $P(A \cap B)$ is $0.4 + 0.35 - 0.61$, or $0.14$, which equals $P(A)\,P(B)$.
>
> (d) False. Mutually exclusive needs $P(E \cap F) = 0$; independent needs $P(E \cap F)$ to be $0.55 \times 0.2 = 0.11$. Both cannot hold.

### Sampling distribution of the mean

Asked in 5 of 13 papers, usually about 3 marks (3.0 on average).

The mean $\bar{x}$ of a random sample of size $n$ varies from sample to sample. For a population with mean $\mu$ and standard deviation $\sigma$, it has mean $\mu$ and standard deviation $\frac{\sigma}{\sqrt{n}}$, called the **standard error**, and for a large sample it is close to normal (the central limit theorem). The usual questions:

- The probability that the sample mean lies between two values, using the standard error.
- z-scores beyond the end of the table, so the answer is about 0 or about 1.
- Which distribution the sample mean follows.

Where to learn it: Not in the Library yet (later in sessions 1 to 8).

Practice: a machine fills rice packets with mean weight 250 g and standard deviation 12 g. A sample of 36 packets is weighed. (a) What distribution does the sample mean follow? (b) Find the probability that the sample mean is between 246 g and 253 g. (c) Find the probability that it is above 258 g.

> **Answers.**
>
> (a) About normal, with mean 250 g and standard error $\frac{12}{\sqrt{36}} = 2$ g.
>
> (b) $z = \frac{246 - 250}{2} = -2$ and $z = \frac{253 - 250}{2} = 1.5$. $\Phi(1.5) - \Phi(-2)$ is $0.9332 - 0.0228$, or $0.9104$.
>
> (c) $z = \frac{258 - 250}{2} = 4$, beyond the table, so the probability is about 0 (about 0.00003).

## Naive Bayes: likely, though asked in only 4 papers

Asked in 4 of 13 papers, usually about 6 marks (5.8 on average), the most of any topic when it is asked.

The count is low because Naive Bayes first appeared in July 2024. It is in 4 of the 8 papers from then on, including December 2025, so treat it as likely. **Naive Bayes** picks the class with the larger score: the prior of the class times the probability of each word given that class, with the words taken as independent within a class. The question is nearly always four short messages, each labelled with a class (spam or not, urgent or not), and a new message to classify. **Laplace smoothing** adds 1 to every word count, and the vocabulary size (the number of different words in all the training messages) to the denominator, so that no word probability is 0. Show the vocabulary, the priors and each word probability.

Where to learn it: [The Naive Bayes classifier](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/), [A zero count, and Laplace smoothing](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/03-a-zero-count-and-laplace-smoothing/) and [Naive Bayes for text](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/).

Practice: four messages to an operations team are labelled as follows.

| Message | Class |
| --- | --- |
| server down now | urgent |
| fix server now | urgent |
| lunch menu today | not urgent |
| team lunch now | not urgent |

Classify the new message "server lunch now" with Naive Bayes and Laplace smoothing. Give the probability that it is urgent.

> **Answers.**
>
> Vocabulary: server, down, now, fix, lunch, menu, today, team, so 8 words. Priors: $\frac12$ each. Each class has 6 words, so every denominator is $6 + 8 = 14$.
>
> Urgent: server $\frac{2+1}{14}$, lunch $\frac{0+1}{14}$, now $\frac{2+1}{14}$. Score $\frac12 \times \frac{3 \times 1 \times 3}{14^3} = \frac{4.5}{2744}$.
>
> Not urgent: server $\frac{0+1}{14}$, lunch $\frac{2+1}{14}$, now $\frac{1+1}{14}$. Score $\frac12 \times \frac{1 \times 3 \times 2}{14^3} = \frac{3}{2744}$.
>
> Urgent has the larger score, so the message is classed urgent. The probability is $\frac{4.5}{4.5 + 3} = 0.6$.

## Hypothesis tests with the normal distribution

No past mid-sem paper has asked a hypothesis test. In lecture 1, though, the lecturer said that the part of hypothesis testing taught before the mid-sem uses the normal distribution and is included in it, so one may appear. The end-sem papers ask them for one mean, one proportion and two proportions.

A **z test** for a mean, when the population standard deviation $\sigma$ is known, works in four steps. State the **null hypothesis** $H_0$ (the claim being tested, such as $\mu = \mu_0$) and the **alternative** $H_1$. Choose the **significance level** $\alpha$, the chance of rejecting a true $H_0$ that you accept, often 0.05. Compute

$$
z = \frac{\bar{x} - \mu_0}{\sigma / \sqrt{n}}
$$

where $\bar{x}$ is the sample mean and $n$ the sample size. Reject $H_0$ if $z$ falls beyond the critical value for $\alpha$ (for a one-sided test at 0.05, 1.645), or equally if the p-value, the chance of a $z$ at least this far out when $H_0$ is true, is below $\alpha$.

Where to learn it: Not in the Library yet (later in sessions 1 to 8).

Practice: a maker claims its phone battery lasts 20 hours on average, and the standard deviation is known to be 3 hours. A test of 36 batteries gives a mean of 19.1 hours. At the 5 percent level, is there evidence that the mean is less than 20 hours?

> **Answers.**
>
> $H_0$: $\mu = 20$. $H_1$: $\mu < 20$ (one-sided, lower tail).
>
> Standard error $\frac{3}{\sqrt{36}} = 0.5$, so $z = \frac{19.1 - 20}{0.5} = -1.8$.
>
> The critical value is $-1.645$, and $-1.8$ is below it, so reject $H_0$: the data suggest the mean is under 20 hours. The p-value is $\Phi(-1.8) = 0.0359$, below 0.05, which gives the same answer.

## Occasional

These are asked in 2 or fewer of the 13 papers.

| Topic | Papers | The usual question |
| --- | --- | --- |
| Confidence intervals and sample size | 2 of 13 | The sample size needed for a margin of error, or intervals for a mean at several confidence levels and how the width changes |
| t, F and chi-square distributions | 1 of 13 | Used inside a confidence interval question |
| Rules for $E(aX + b)$ and $Var(aX + b)$ | 1 of 13 | One part of a pmf question |
| Conditional independence | 0 of 13 | Not asked on its own, though every Naive Bayes question relies on it |

## A practice order for the days left

There are 14 days from 19 December to 1 January. This order follows the counts, with two exceptions, each because one topic needs another first: random variables come before joint distributions, and the binomial before the normal, whose approximation to the binomial four past papers ask. The Poisson distribution goes with the binomial.

1. Days 1 and 2: discrete and continuous random variables. Find $k$, probabilities, the mean and the variance from a pmf, a pdf and a CDF.
2. Days 3 and 4: joint distributions, from tables and from continuous pdfs.
3. Day 5: Bayes' theorem with total probability, then Naive Bayes on four messages.
4. Day 6: the binomial and Poisson distributions, and the Poisson approximation.
5. Day 7: the normal distribution, including the inverse cut-off and the normal approximation to the binomial.
6. Day 8: describing a data set, with the written interpretation.
7. Day 9: probability rules for three events, conditional probability, and mutually exclusive against independent.
8. Day 10: the sampling distribution of the mean, the z test, and a look at confidence intervals.
9. Days 11 and 12: sit the December 2025 paper and its January 2026 makeup, 2 hours each, closed book.
10. Day 13: redo every part you got wrong, and check the working of any answer key you used.
11. Day 14: read through the formulas once and rest.
