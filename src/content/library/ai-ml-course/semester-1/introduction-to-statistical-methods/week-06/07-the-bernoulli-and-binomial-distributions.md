---
title: "The Bernoulli and binomial distributions"
date: 2026-12-05
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "The two distributions that count successes: one trial, then many."
---

Every time you build a probability table from scratch, you are often doing more work than you need to. Many situations share the same pattern, and once you recognise which pattern fits, the formula, the mean, and the variance are already known. A distribution like this, with its own name and its formula, mean and variance already worked out, is called a **named distribution**.

The job each time is to decide which distribution fits, then find its numbers. This post covers two: one for a single yes-or-no trial, and one for counting successes across a fixed number of such trials.

## One trial, two outcomes: Bernoulli

A **Bernoulli trial** is a single random experiment with exactly two outcomes, called **success** and **failure**. "Success" just means the outcome you are counting. It does not have to be a good thing: a defective part rolling off a line can be the success if defectives are what you are tracking.

Examples: one coin toss (heads or tails), one email (spam or not), any question with a yes-or-no answer.

Success and failure in one trial are [mutually exclusive](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/): they cannot both happen. They are not independent of each other, though, as long as $0 < p < 1$, because knowing one occurred tells you the other did not.

Let [the random variable](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/) $X = 1$ for success, with probability $p$, and $X = 0$ for failure, with probability $q = 1 - p$, where $0 \le p \le 1$. This is the **Bernoulli distribution**, and its [pmf](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/) is:

| $x$ | $f(x)$ |
| --- | --- |
| 1 | $p$ |
| 0 | $q$ |

The same table can be written in one line. For $x = 0$ or $1$ (and 0 for any other $x$):

$$
f(x) = p^x q^{1 - x}
$$

The exponents act as switches that turn one factor off. When $x = 1$: $p^1 q^0 = p$. When $x = 0$: $p^0 q^1 = q$. (This takes $0^0$ as 1 in the edge cases where $p$ is 0 or 1.)

Where does this show up? A product passes a quality check or not. A survey answer is yes or no. An investment succeeds or not. A customer responds to a campaign or not. And in a neural network, the label of a binary classifier is [a Bernoulli variable feeding into the loss](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/).

### Mean and variance

The [expected value](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/) is straightforward:

$$
E(X) = 0 \cdot q + 1 \cdot p = p
$$

What about $E(X^2)$? Since $0^2 = 0$ and $1^2 = 1$, squaring changes nothing for the only two values $X$ can take, so $E(X^2) = p$ as well. Using [the variance formula](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/) $V(X) = E(X^2) - \mu^2$:

$$
\begin{aligned}
V(X) &= E(X^2) - \mu^2 \\
&= p - p^2 \\
&= p(1 - p) = pq
\end{aligned}
$$

Before looking at the figure below, think about this: for which value of $p$ is the outcome of one trial hardest to predict?

```figure
pq
Variance of one Bernoulli trial against p. Zero at both ends, largest at p = 0.5.
```

The variance $pq$ is 0 at both ends ($p = 0$ and $p = 1$), where the outcome is certain. It reaches its largest value, 0.25, at $p = 0.5$, and it is the same at $p = 0.1$ and $p = 0.9$ (both give 0.09). The reason the peak is at 0.5 is that $pq$ can be rewritten as $\frac{1}{4} - \left(p - \frac{1}{2}\right)^2$, and a square is never negative, so the expression is largest when that square is zero.

## Three trials, by hand

Suppose that at a restaurant, each customer independently asks for water with the meal with probability 0.6. Three customers sit down. Let $X$ be how many of them ask for water.

Three trials, each with two outcomes, give $2^3 = 8$ possible strings of yes and no. These strings are not equally likely, because $p$ is not 0.5.

Since the trials are [independent, you multiply the probabilities along a string](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/). One yes followed by two no's has probability $0.6 \times 0.4 \times 0.4 = 0.096$. The other two orders that give exactly one success have the same three factors in a different order, so each is also 0.096.

What is the chance of exactly 1 success? Those three strings are [mutually exclusive](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/) (no two can happen together), so you add: $3 \times 0.096 = 0.288$.

```figure
eight
The 8 strings of three trials, grouped by number of successes. A filled square is a success, an empty one a failure.
```

Carrying out the same multiplication for every string gives the full table:

| $x$ | strings times each | $f(x)$ |
| --- | --- | --- |
| 0 | $1 \times .064$ | .064 |
| 1 | $3 \times .096$ | .288 |
| 2 | $3 \times .144$ | .432 |
| 3 | $1 \times .216$ | .216 |

The probabilities add to 1. Two things make each row: a factor in front that counts how many strings give that number of successes, and powers of $p$ and $q$ that give the probability of any single string.

## The binomial formula

The same logic extends to $n$ trials. Let $X$ be the number of successes, for $x = 0, 1, \dots, n$ (and 0 for any other $x$):

$$
P(X = x) = \binom{n}{x} p^x q^{n - x}
$$

This is the **binomial distribution**, and it has two parameters: $n$ (the number of trials) and $p$ (the probability of success on each trial).

The formula has three parts. The $x$ successes contribute $p^x$. The remaining $n - x$ failures contribute $q^{n-x}$. And $\binom{n}{x}$ counts [the number of ways to place $x$ successes among $n$ positions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/09-counting-permutations-and-combinations/#arrangements-of-heads-and-tails), where:

$$
\binom{n}{x} = \frac{n!}{x!\,(n - x)!}
$$

Notice that $x$ stops at $n$: you cannot have more successes than trials. And the two exponents in each term always add to $n$, which is a quick check on your arithmetic.

A common slip is to leave out $\binom{n}{x}$. That gives the probability of one particular string of outcomes, not of all strings with $x$ successes.

Why do all the terms add to 1? The binomial theorem says that $(p + q)^n$ expands into exactly these terms. Since $p + q = 1$, the expansion equals $1^n = 1$. That expansion is also where the name "binomial" comes from.

When $n = 1$, the formula gives $\binom{1}{1}p = p$ and $\binom{1}{0}q = q$, which is exactly the Bernoulli distribution. So Bernoulli is binomial with $n = 1$.

### How the shape changes with p

```figure
shapes
Binomial bars for n equals 10 at three values of p, all on the same scale. The ring under each axis marks the mean.
```

When $p = 0.5$ the distribution is symmetric about its mean of 5. When $p = 0.1$ the bars crowd near the low end, with a tail stretching to the right and a mean of 1. When $p = 0.9$ the picture is the mirror image of $p = 0.1$, with its mean at 9.

The mirror happens because counting failures instead of successes swaps $p$ and $q$: $x$ successes in $n$ trials is the same event as $n - x$ failures.

Values too small to see in the figure are still above 0. At $p = 0.1$, ten successes in ten trials has probability $0.1^{10} = 10^{-10}$.

## When it applies: four conditions

The binomial distribution applies when all four of these conditions hold:

1. The number of trials $n$ is fixed before starting.
2. Each trial has exactly two outcomes: success or failure.
3. The probability of success $p$ is the same in every trial.
4. The trials are independent: the result of one tells you nothing about another.

All four are needed. A fixed count of trials alone is not enough.

### Three cases to judge

Does the binomial fit each of these situations?

**(a) 100 trains due at a platform in a day, on time or not.** There is a known $n$, and two outcomes per train. But one late train often delays the next, so independence is doubtful. Rush hour may also have a different $p$ than midday. The binomial applies only if you assume all trains are independent with one shared $p$, and that assumption should be stated.

**(b) Cars arriving at a fuel station in an hour.** There is no fixed $n$ and no list of trials. Not binomial. A count like this often suits the [Poisson distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/01-the-poisson-distribution/), which is the subject of a later post.

**(c) Items drawn from a box without replacement.** Each [draw changes what is left](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/), so the draws are not independent: the chance of drawing a defective item depends on what came out before.

It is only the fourth condition that breaks. The third, the same $p$ in every trial, still holds, which is easy to miss. Take a box of 10 items with 3 defective. Before anything is drawn, the second item is as likely to be defective as the first, because no position in the order is special:

$$
\tfrac{3}{10} \cdot \tfrac{2}{9} + \tfrac{7}{10} \cdot \tfrac{3}{9} = \tfrac{27}{90} = \tfrac{3}{10}
$$

The two terms are a defective first item and a good first item. Once you see the first item, the chance for the second becomes $\frac{2}{9}$ or $\frac{3}{9}$. That is dependence, and it is what the binomial formula does not allow.

How much does this matter? From the same box, draw 4: the exact probability of exactly 1 defective is 0.5. The binomial approximation with $n = 4$, $p = 0.3$ gives 0.4116, which is too far off.

But keep the same share and scale up: 1000 items, 300 defective, draw 4. The exact answer is approximately 0.4123, while the binomial gives 0.4116. Nearly the same.

The lesson: when the sample is small relative to the group, the binomial is close enough. A common rule of thumb is that the sample should be at most 10% of the group, or 5% if you want to be stricter. With [replacement](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/), the binomial applies exactly.

## Mean and variance

Write $X = Y_1 + Y_2 + \dots + Y_n$, where $Y_i = 1$ if trial $i$ is a success and 0 otherwise. Each $Y_i$ has a Bernoulli distribution with mean $p$ and variance $pq$.

[Means always add](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/). [Variances add because the trials are independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/):

$$
\begin{aligned}
E(X) &= p + p + \dots + p \\
&= np \\
V(X) &= pq + pq + \dots + pq \\
&= npq
\end{aligned}
$$

The standard deviation is $\sigma = \sqrt{npq}$.

You could also compute the mean by summing $x\,P(X = x)$ from the binomial formula directly, but it takes much more algebra and gives the same answer.

When $n = 1$ these reduce to $p$ and $pq$, the Bernoulli values. And since $q < 1$ whenever $p > 0$, the variance $npq$ is always less than the mean $np$. If someone reports a variance above the mean, the distribution cannot be binomial.

One more thing: the mean $np$ need not be a whole number, so it need not be one of the values $X$ can actually take.

## Water with the meal: ten customers

Three of every five customers ask for water. Ten customers arrive, and their choices are independent. What are the chances of various outcomes?

The first step in any binomial problem is to name the success and write down $n$, $p$, and $q$. Here: success is asking for water, $n = 10$, $p = 0.6$, $q = 0.4$. The second step is to turn the words into a statement about $X$.

**Exactly 6.** We need $P(X = 6)$. The binomial coefficient is $\binom{10}{6} = 210$:

$$
\begin{aligned}
P(X = 6) &= 210 \times 0.6^6 \\
&\quad \times 0.4^4 \\
&\approx 0.2508
\end{aligned}
$$

**Less than 9.** "Less than 9" means $X \le 8$ for a count (a [discrete variable](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/)). That is 9 terms to add. The [complement](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/) has only 2:

$$
\begin{aligned}
P(X = 9) &= 10 \times 0.6^9 \times 0.4 \\
&\approx 0.0403 \\
P(X = 10) &= 0.6^{10} \approx 0.0060
\end{aligned}
$$

So $P(X \le 8)$ is $1 - 0.0464 = 0.9536$ (using the unrounded values 0.040311 and 0.006047 before subtracting).

**None.** $P(X = 0) = 0.4^{10} \approx 0.0001$.

**At most 2.** Add the first three terms: $0.0001 + 0.0016 + 0.0106 = 0.0123$.

"At least 3" needs 8 terms ($X = 3$ through $X = 10$). Which shorter list gives the same answer?

Everything except "at most 2." So $P(X \ge 3) = 1 - 0.0123 = 0.9877$.

```figure
water
Bars from 0 to 2 and from 3 to 10, two groups that add to 1. The tallest bar is at 6, also the mean.
```

A common slip: the complement of "at least 3" is "at most 2", not "at most 3." For whole numbers, the rule is $P(X \ge k) = 1 - P(X \le k - 1)$.

Similarly, "more than 3" means $X \ge 4$, and "less than 9" means $X \le 8$. The distinction between $<$ and $\le$ [matters for a discrete variable](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/02-the-cumulative-distribution-function/).

A range can come from the [CDF](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/02-the-cumulative-distribution-function/): $P(4 \le X \le 7)$ is $F(7) - F(3) \approx 0.7779$.

| words | about $X$ | chance |
| --- | --- | --- |
| exactly 6 | $X = 6$ | 0.2508 |
| less than 9 | $X \le 8$ | 0.9536 |
| none | $X = 0$ | 0.0001 |
| at most 2 | $X \le 2$ | 0.0123 |
| at least 3 | $X \ge 3$ | 0.9877 |

The variance is $V(X) = 10 \times 0.6 \times 0.4 = 2.4$, and the standard deviation is approximately 1.549.

Here is the same calculation in Python:

```python
from math import comb

def pmf(x, n, p):
    q = 1 - p
    return comb(n, x) * p**x * q**(n - x)

print(round(pmf(6, 10, 0.6), 4))   # 0.2508
tail = sum(pmf(x, 10, 0.6) for x in range(3, 11))
print(round(tail, 4))              # 0.9877
```

## More worked problems

### Ten fair coins

What is the probability of 3 or fewer heads in 10 fair coin tosses?

When $p = q = 0.5$, every string has the same probability: $0.5^{10} = \frac{1}{1024}$. Only the counting matters. The binomial coefficients for $x = 0, 1, 2, 3$ are 1, 10, 45, and 120. Their sum is 176, so:

$$
\begin{aligned}
P(X \le 3) &= \frac{176}{1024} = \frac{11}{64} \\
&\approx 0.1719
\end{aligned}
$$

### A biased coin

A coin lands heads with probability 0.3. In 15 tosses, what is the chance of exactly 6 heads? Here $\binom{15}{6} = 5005$:

$$
\begin{aligned}
P(X = 6) &= 5005 \times 0.3^6 \\
&\quad \times 0.7^9 \\
&\approx 0.1472
\end{aligned}
$$

Because the strings are not equally likely, dividing 5005 by $2^{15}$ would give the wrong answer.

### Find p first: the product of two dice

A pair of fair dice is rolled 5 times. Success is getting a product of 6. What is the probability of at least 4 successes?

One trial is one roll of the pair, so $n = 5$ (not 10). The pairs whose product is 6 are (1,6), (2,3), (3,2), and (6,1): that is 4 out of 36, giving $p = \frac{1}{9}$ and $q = \frac{8}{9}$.

$$
\begin{aligned}
P(X \ge 4) &= 5\left(\tfrac{1}{9}\right)^4\tfrac{8}{9}
+ \left(\tfrac{1}{9}\right)^5 \\
&= \frac{40 + 1}{59049} \\
&\approx 0.000694
\end{aligned}
$$

### Guessing a test

A test has 5 questions, each with 4 choices and one correct answer, all guessed independently. So $n = 5$, $p = \frac{1}{4}$, $q = \frac{3}{4}$.

**Exactly 3 right:**

$$
\begin{aligned}
P(X = 3) &= 10 \times \left(\tfrac{1}{4}\right)^3 \times \left(\tfrac{3}{4}\right)^2 \\
&= \frac{45}{512} \approx 0.0879
\end{aligned}
$$

**At most 3 right:** Use the complement. $P(X = 4) + P(X = 5) = \frac{15 + 1}{1024}$, so $P(X \le 3)$ is $1 - \frac{16}{1024} = \frac{63}{64}$, about 0.9844.

**At least 1 right:** $1 - \left(\frac{3}{4}\right)^5 = \frac{781}{1024} \approx 0.7627$.

The mean is $\frac{5}{4}$ and the variance is $\frac{15}{16}$.

### The given chance is for the other outcome

A courier delivers on time with probability 0.85. Six parcels, independent. What is the chance that exactly one is late? That at least one is late?

The quantity being counted is late parcels, so success here is "late." That means $p = 1 - 0.85 = 0.15$, not 0.85. Using the wrong one is a common slip.

**Exactly one late:** $6 \times 0.15 \times 0.85^5 \approx 0.3993$.

**At least one late:** $1 - 0.85^6 \approx 0.6229$.

### How many tries are enough

Each shot hits its target with probability 0.2, independently. What is the fewest number of shots so that the probability of at least one hit exceeds $\frac{2}{3}$?

We need $P(X \ge 1) = 1 - 0.8^n > \frac{2}{3}$, which gives $0.8^n < \frac{1}{3}$.

Trying values: 4 shots gives $1 - 0.8^4 = 0.5904$, not enough. 5 shots gives $1 - 0.8^5 \approx 0.6723$, which exceeds $\frac{2}{3}$. The answer is 5.

By logarithm: $n > \frac{\ln(1/3)}{\ln 0.8} \approx 4.92$, and you round up. (Note that $\ln 0.8$ is negative, so dividing by it flips the inequality.)

A tempting wrong answer is $5 \times 0.2 = 1$, therefore certain. But probabilities of individual hits do not add like that: two shots can both hit.

## Finding n and p from the mean and variance

If you know the mean $np$ and the variance $npq$, divide the variance by the mean (assuming $np > 0$):

$$
\frac{npq}{np} = q
$$

Then $p = 1 - q$, and $n = \text{mean} / p$. If you are given the standard deviation instead, square it first to get the variance.

**Example.** Mean 6, standard deviation $\sqrt{1.5} \approx 1.225$, so variance is 1.5. Then $q = \frac{1.5}{6} = \frac{1}{4}$, $p = \frac{3}{4}$, and $n = 6 \div \frac{3}{4} = 8$. The distribution for $x = 0, 1, \dots, 8$ is:

$$
P(X = x) = \binom{8}{x}
\left(\tfrac{3}{4}\right)^x
\left(\tfrac{1}{4}\right)^{8-x}
$$

Check: $8 \times \frac{3}{4} = 6$ and $8 \times \frac{3}{4} \times \frac{1}{4} = 1.5$.

From $V(X) = E(X^2) - \mu^2$ [rearranged](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/), $E(X^2) = V(X) + \mu^2$, which is $1.5 + 36 = 37.5$.

For $P(X \ge 7)$:

$$
\begin{aligned}
P(X \ge 7) &= 8\left(\tfrac{3}{4}\right)^7
\tfrac{1}{4} \\
&\quad + \left(\tfrac{3}{4}\right)^8 \\
&\approx 0.3671
\end{aligned}
$$

What is $P(8 < X < 11)$? It is 0. The variable $X$ cannot exceed 8, so always check the possible values before computing.

**Another example.** Mean 6, variance 4. Then $q = \frac{2}{3}$, $p = \frac{1}{3}$, $n = 18$.

### When no such binomial exists

The method works only when $q$ falls in $[0, 1)$ (strictly below 1 for a positive mean) and $n$ comes out as a whole number.

Mean 4, variance 5: $q = \frac{5}{4} = 1.25$. That is above 1, so no binomial has these values.

Mean 5, variance 3: $q = 0.6$, $p = 0.4$, $n = 12.5$. Not a whole number, so again impossible.

## Expected counts

Suppose there are $N$ groups, and each group has probability $P$ of having some property. The expected number of groups with that property is $N \times P$. This is the mean of a binomial again, treating each group as a trial. (In fact, the [sum rule for expected values](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/) alone gives this result, so the groups need not even be independent.)

This sets up a two-level structure: inside each group there may be a binomial with $n$ and $p$, and over the groups there is another count with $N$ and $P$.

### 1000 families of 4 children

Suppose each child is equally likely to be a boy or a girl, and births are independent. For one family, $X$ is the number of boys, with $n = 4$ and $p = \frac{1}{2}$. The 16 strings have binomial coefficients 1, 4, 6, 4, 1. Out of 1000 families:

| families with | $P$ | of 1000 |
| --- | --- | --- |
| 2 boys | $6/16$ | 375 |
| at least 1 boy | $15/16$ | 937.5 |
| at most 2 girls | $11/16$ | 687.5 |
| both sexes | $14/16$ | 875 |

"At most 2 girls" is the same as "at least 2 boys": $6 + 4 + 1 = 11$ strings. Turn everything into one variable before counting. "Both sexes" means all strings except the two of one kind (all boys or all girls): $1 - \frac{2}{16} = \frac{14}{16}$.

The 937.5 is an average over many groups of 1000 families. It does not need to be a whole number. One actual group of 1000 gives a whole number, usually near 937 or 938 but not exactly there.

### 1000 samples of 20 parts

A machine makes many parts, each defective with the same probability $p$, independently of the others. The mean number of defectives in a sample of 20 is 2, so $20p = 2$, giving $p = 0.1$. How many of 1000 samples are expected to hold at least 3 defectives?

The complement of "at least 3" is 0, 1 or 2 defectives, whose chances are 0.1216, 0.2702 and 0.2852:

$$
\begin{aligned}
P(X \ge 3) &= 1 - (0.1216 \\
&\quad + 0.2702 + 0.2852) \\
&\approx 0.3231
\end{aligned}
$$

(This is computed from the unrounded terms.)

Expected count: $1000 \times 0.3231 \approx 323$ samples.

## What comes next

The [Poisson distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/01-the-poisson-distribution/) stands in for the binomial when $n$ is large and $p$ is small. It is not for a single trial: $n = 1$ is Bernoulli, and a Poisson variable assigns positive probabilities to 2, 3, and beyond.

When $n$ is large, summing binomial terms is tedious. The [normal distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/) can approximate some of these sums, and [a later post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/05-the-normal-approximation-to-the-binomial/) shows how.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $p$ | "p", probability of success in one trial |
| $q$ | "q", $1 - p$, probability of failure |
| $n$ | "n", number of trials |
| $X$ | "X", number of successes. $x$: one value of it, 0 to $n$ |
| $\binom{n}{x}$ | "n choose x", number of strings with $x$ successes |
| $E(X)$, $\mu$ | "expected value of X", "mu" |
| $V(X)$, $\sigma^2$ | "variance of X", "sigma squared" |
| $F(x)$ | "F of x", $P(X \le x)$ |

## What to remember

- **Bernoulli:** one trial, mean $p$, variance $pq$, at most 0.25.
- **Binomial:** number of strings times the chance of one string. Mean $np$, variance $npq$, standard deviation $\sqrt{npq}$.
- **Four conditions:** fixed $n$, two outcomes, same $p$, independent trials.
- **Long list of terms:** use the complement when its list is shorter.
- **Finding the parameters:** $q$ = variance divided by mean. Then check that $q$ is below 1 and that $n$ comes out whole.
- **Expected count:** number of groups times the probability.

## Test yourself

1. Eight items, each defective with probability 0.1, independently. Find the probability of exactly 2 defective, at most 1 defective, the mean, and the variance.

2. Each candy is pink with probability 0.15, independently of the others. What is the probability of exactly 4 pink among 10?

3. A binomial distribution has mean 20 and $n = 30$. Find the variance and the standard deviation.

4. Someone reports a binomial distribution with mean 3 and variance 4. What is wrong?

5. Which fits: Bernoulli, binomial, or neither? (a) One email, spam or not. (b) Sixes in 12 rolls of a die. (c) Emails arriving in an hour. (d) Aces in 5 cards dealt from one pack.

6. From memory, draw the 8 strings of 3 trials grouped by number of successes. Then compute the chance of exactly 2 successes when $p = 0.2$.

7. From [an earlier post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/): why do the variances of the $n$ individual trials add up, and what would go wrong if the trials were not [independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/04-joint-and-marginal-distributions/)?

> **Answers.**
>
> 1. Exactly 2: $28 \times 0.1^2 \times 0.9^6 \approx 0.1488$. At most 1: $0.9^8 + 8 \times 0.1 \times 0.9^7 \approx 0.8131$. Mean: $8 \times 0.1 = 0.8$. Variance: $8 \times 0.1 \times 0.9 = 0.72$.
>
> 2. $210 \times 0.15^4 \times 0.85^6 \approx 0.0401$.
>
> 3. $p = 20/30 = \frac{2}{3}$, $q = \frac{1}{3}$. Variance: $30 \times \frac{2}{3} \times \frac{1}{3} = \frac{20}{3} \approx 6.667$. Standard deviation: $\sqrt{20/3} \approx 2.582$.
>
> 4. Dividing: $q = \frac{4}{3}$, which is above 1. No binomial distribution can have a variance larger than its mean.
>
> 5. (a) Bernoulli. (b) Binomial, $n = 12$, $p = \frac{1}{6}$. (c) Neither: there is no fixed $n$. (d) Neither: cards are dealt without replacement, so the draws are not independent.
>
> 6. Three of the 8 strings have exactly 2 successes, and each has the same chance: $3 \times 0.2^2 \times 0.8 = 0.096$.
>
> 7. Variances add for [independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/04-joint-and-marginal-distributions/) random variables. Without independence the mean is still $np$ (the sum rule needs no independence), but the variance need not be $npq$.

## Figures

```html figure=eight
<svg viewBox="0 0 300 168" role="img" aria-label="The 8 strings of three trials, grouped by successes. 0 successes: 1 string of chance .064. 1 success: 3 strings of .096, together .288. 2 successes: 3 strings of .144, together .432. 3 successes: 1 string of .216.">
  <style>.eight-yes { fill: var(--accent); stroke: var(--accent); } .eight-no { fill: none; stroke: var(--muted); }</style>
  <rect class="eight-no" x="78" y="60" width="12" height="12"/>
  <rect class="eight-no" x="92" y="60" width="12" height="12"/>
  <rect class="eight-no" x="106" y="60" width="12" height="12"/>
  <rect class="eight-yes" x="134" y="60" width="12" height="12"/>
  <rect class="eight-no" x="148" y="60" width="12" height="12"/>
  <rect class="eight-no" x="162" y="60" width="12" height="12"/>
  <rect class="eight-no" x="134" y="38" width="12" height="12"/>
  <rect class="eight-yes" x="148" y="38" width="12" height="12"/>
  <rect class="eight-no" x="162" y="38" width="12" height="12"/>
  <rect class="eight-no" x="134" y="16" width="12" height="12"/>
  <rect class="eight-no" x="148" y="16" width="12" height="12"/>
  <rect class="eight-yes" x="162" y="16" width="12" height="12"/>
  <rect class="eight-yes" x="190" y="60" width="12" height="12"/>
  <rect class="eight-yes" x="204" y="60" width="12" height="12"/>
  <rect class="eight-no" x="218" y="60" width="12" height="12"/>
  <rect class="eight-yes" x="190" y="38" width="12" height="12"/>
  <rect class="eight-no" x="204" y="38" width="12" height="12"/>
  <rect class="eight-yes" x="218" y="38" width="12" height="12"/>
  <rect class="eight-no" x="190" y="16" width="12" height="12"/>
  <rect class="eight-yes" x="204" y="16" width="12" height="12"/>
  <rect class="eight-yes" x="218" y="16" width="12" height="12"/>
  <rect class="eight-yes" x="246" y="60" width="12" height="12"/>
  <rect class="eight-yes" x="260" y="60" width="12" height="12"/>
  <rect class="eight-yes" x="274" y="60" width="12" height="12"/>
  <line class="fig-line" x1="70" y1="80" x2="292" y2="80"/>
  <text class="fig-note" x="6" y="98">successes</text>
  <text class="fig-note" x="6" y="118">strings</text>
  <text class="fig-note" x="6" y="138">each</text>
  <text class="fig-note" x="6" y="158">together</text>
  <text class="fig-note" x="98" y="98" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="118" text-anchor="middle">1</text>
  <text class="fig-note" x="98" y="138" text-anchor="middle">.064</text>
  <text class="fig-text" x="98" y="158" text-anchor="middle">.064</text>
  <text class="fig-note" x="154" y="98" text-anchor="middle">1</text>
  <text class="fig-note" x="154" y="118" text-anchor="middle">3</text>
  <text class="fig-note" x="154" y="138" text-anchor="middle">.096</text>
  <text class="fig-text" x="154" y="158" text-anchor="middle">.288</text>
  <text class="fig-note" x="210" y="98" text-anchor="middle">2</text>
  <text class="fig-note" x="210" y="118" text-anchor="middle">3</text>
  <text class="fig-note" x="210" y="138" text-anchor="middle">.144</text>
  <text class="fig-text" x="210" y="158" text-anchor="middle">.432</text>
  <text class="fig-note" x="266" y="98" text-anchor="middle">3</text>
  <text class="fig-note" x="266" y="118" text-anchor="middle">1</text>
  <text class="fig-note" x="266" y="138" text-anchor="middle">.216</text>
  <text class="fig-text" x="266" y="158" text-anchor="middle">.216</text>
</svg>
```

```html figure=shapes
<svg viewBox="0 0 300 326" role="img" aria-label="Binomial bars for n = 10 on one scale. With p = 0.1 they crowd near 0, mean 1. With p = 0.5 they are symmetric about 5. With p = 0.9 they are the mirror image of the first, mean 9.">
  <style>.shapes-bar { fill: var(--accent); fill-opacity: 0.55; stroke: var(--accent); } .shapes-mean { fill: none; stroke: var(--fg); stroke-width: 2; }</style>
  <rect class="shapes-bar" x="22" y="24.7" width="16" height="59.3"/>
  <rect class="shapes-bar" x="47" y="18.1" width="16" height="65.9"/>
  <rect class="shapes-bar" x="72" y="51.1" width="16" height="32.9"/>
  <rect class="shapes-bar" x="97" y="74.2" width="16" height="9.8"/>
  <rect class="shapes-bar" x="122" y="82.1" width="16" height="1.9"/>
  <line class="fig-line" x1="16" y1="84" x2="292" y2="84"/>
  <circle class="shapes-mean" cx="55" cy="93" r="4"/>
  <text class="fig-text" x="200" y="30" text-anchor="middle">p = 0.1</text>
  <text class="fig-note" x="200" y="46" text-anchor="middle">mean 1</text>
  <rect class="shapes-bar" x="47" y="180.3" width="16" height="1.7"/>
  <rect class="shapes-bar" x="72" y="174.5" width="16" height="7.5"/>
  <rect class="shapes-bar" x="97" y="162.1" width="16" height="19.9"/>
  <rect class="shapes-bar" x="122" y="147.1" width="16" height="34.9"/>
  <rect class="shapes-bar" x="147" y="140.2" width="16" height="41.8"/>
  <rect class="shapes-bar" x="172" y="147.1" width="16" height="34.9"/>
  <rect class="shapes-bar" x="197" y="162.1" width="16" height="19.9"/>
  <rect class="shapes-bar" x="222" y="174.5" width="16" height="7.5"/>
  <rect class="shapes-bar" x="247" y="180.3" width="16" height="1.7"/>
  <line class="fig-line" x1="16" y1="182" x2="292" y2="182"/>
  <circle class="shapes-mean" cx="155" cy="191" r="4"/>
  <text class="fig-text" x="60" y="128" text-anchor="middle">p = 0.5</text>
  <text class="fig-note" x="60" y="144" text-anchor="middle">mean 5</text>
  <rect class="shapes-bar" x="172" y="278.1" width="16" height="1.9"/>
  <rect class="shapes-bar" x="197" y="270.2" width="16" height="9.8"/>
  <rect class="shapes-bar" x="222" y="247.1" width="16" height="32.9"/>
  <rect class="shapes-bar" x="247" y="214.1" width="16" height="65.9"/>
  <rect class="shapes-bar" x="272" y="220.7" width="16" height="59.3"/>
  <line class="fig-line" x1="16" y1="280" x2="292" y2="280"/>
  <circle class="shapes-mean" cx="255" cy="289" r="4"/>
  <text class="fig-text" x="60" y="226" text-anchor="middle">p = 0.9</text>
  <text class="fig-note" x="60" y="242" text-anchor="middle">mean 9</text>
  <text class="fig-note" x="30" y="302" text-anchor="middle">0</text>
  <text class="fig-note" x="155" y="302" text-anchor="middle">5</text>
  <text class="fig-note" x="280" y="302" text-anchor="middle">10</text>
  <text class="fig-note" x="155" y="318" text-anchor="middle">successes out of 10</text>
</svg>
```

```html figure=pq
<svg viewBox="0 0 300 184" role="img" aria-label="The variance pq drawn against p. It is 0 at p = 0 and p = 1, 0.09 at p = 0.1 and p = 0.9, and largest, 0.25, at p = 0.5.">
  <style>.pq-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .pq-point { fill: var(--accent); } .pq-drop { stroke: var(--muted); stroke-dasharray: 3 3; }</style>
  <line class="fig-line" x1="40" y1="140" x2="284" y2="140"/>
  <path class="pq-curve" d="M40 140 L45.8 129.3 L51.6 119.1 L57.4 109.5 L63.2 100.4 L69 91.9 L74.8 83.9 L80.6 76.5 L86.4 69.6 L92.2 63.3 L98 57.5 L103.8 52.3 L109.6 47.6 L115.4 43.5 L121.2 39.9 L127 36.9 L132.8 34.4 L138.6 32.5 L144.4 31.1 L150.2 30.3 L156 30 L161.8 30.3 L167.6 31.1 L173.4 32.5 L179.2 34.4 L185 36.9 L190.8 39.9 L196.6 43.5 L202.4 47.6 L208.2 52.3 L214 57.5 L219.8 63.3 L225.6 69.6 L231.4 76.5 L237.2 83.9 L243 91.9 L248.8 100.4 L254.6 109.5 L260.4 119.1 L266.2 129.3 L272 140"/>
  <line class="pq-drop" x1="156.0" y1="35.0" x2="156.0" y2="140"/>
  <circle class="pq-point" cx="63.2" cy="100.4" r="4"/>
  <circle class="pq-point" cx="156" cy="30" r="4"/>
  <circle class="pq-point" cx="248.8" cy="100.4" r="4"/>
  <text class="fig-text" x="156" y="18" text-anchor="middle">largest, 0.25</text>
  <text class="fig-note" x="75.2" y="108.4">0.09</text>
  <text class="fig-note" x="236.8" y="108.4" text-anchor="end">0.09</text>
  <text class="fig-note" x="40" y="157" text-anchor="middle">0</text>
  <text class="fig-note" x="63.2" y="157" text-anchor="middle">0.1</text>
  <text class="fig-note" x="156" y="157" text-anchor="middle">0.5</text>
  <text class="fig-note" x="248.8" y="157" text-anchor="middle">0.9</text>
  <text class="fig-note" x="272" y="157" text-anchor="middle">1</text>
  <text class="fig-note" x="156" y="175" text-anchor="middle">p, chance of success</text>
  <text class="fig-note" x="6" y="60">pq</text>
</svg>
```

```html figure=water
<svg viewBox="0 0 300 208" role="img" aria-label="Binomial bars for n = 10 and p = 0.6. The bars for 0, 1 and 2 are almost flat and add to 0.0123. The bars from 3 to 10 add to 0.9877. The tallest is .251 at 6.">
  <style>.water-few { fill: var(--muted); stroke: var(--muted); } .water-many { fill: var(--accent); fill-opacity: 0.55; stroke: var(--accent); }</style>
  <rect class="water-few" x="22" y="139.4" width="16" height="0.6"/>
  <text class="fig-note" x="30" y="155" text-anchor="middle">0</text>
  <rect class="water-few" x="47" y="139.3" width="16" height="0.7"/>
  <text class="fig-note" x="55" y="155" text-anchor="middle">1</text>
  <rect class="water-few" x="72" y="135.3" width="16" height="4.7"/>
  <text class="fig-note" x="80" y="155" text-anchor="middle">2</text>
  <rect class="water-many" x="97" y="121.3" width="16" height="18.7"/>
  <text class="fig-note" x="105" y="155" text-anchor="middle">3</text>
  <rect class="water-many" x="122" y="91" width="16" height="49"/>
  <text class="fig-note" x="130" y="155" text-anchor="middle">4</text>
  <rect class="water-many" x="147" y="51.7" width="16" height="88.3"/>
  <text class="fig-note" x="155" y="155" text-anchor="middle">5</text>
  <rect class="water-many" x="172" y="29.6" width="16" height="110.4"/>
  <text class="fig-note" x="180" y="155" text-anchor="middle">6</text>
  <rect class="water-many" x="197" y="45.4" width="16" height="94.6"/>
  <text class="fig-note" x="205" y="155" text-anchor="middle">7</text>
  <rect class="water-many" x="222" y="86.8" width="16" height="53.2"/>
  <text class="fig-note" x="230" y="155" text-anchor="middle">8</text>
  <rect class="water-many" x="247" y="122.3" width="16" height="17.7"/>
  <text class="fig-note" x="255" y="155" text-anchor="middle">9</text>
  <rect class="water-many" x="272" y="137.3" width="16" height="2.7"/>
  <text class="fig-note" x="280" y="155" text-anchor="middle">10</text>
  <line class="fig-line" x1="16" y1="140" x2="292" y2="140"/>
  <path class="fig-line" d="M20 162 V168 H90 V162"/>
  <path class="fig-line" d="M95 162 V168 H290 V162"/>
  <text class="fig-text" x="55" y="184" text-anchor="middle">at most 2</text>
  <text class="fig-text" x="55" y="200" text-anchor="middle">0.0123</text>
  <text class="fig-text" x="192.5" y="184" text-anchor="middle">at least 3</text>
  <text class="fig-text" x="192.5" y="200" text-anchor="middle">0.9877</text>
  <text class="fig-note" x="180" y="22" text-anchor="middle">.251</text>
</svg>
```
