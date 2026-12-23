---
title: "Expectation rules, and the variance of a random variable"
date: 2026-12-05
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Rules for computing expected values without rebuilding the table, and variance as the measure of spread for a random variable."
---

An earlier post defined the [expected value of a random variable](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/) as a weighted average: each value times its probability, added up. It tells you the centre of a distribution, the balance point. But two things are still missing. First, when a variable is built from others (double it, add 3, add two of them together), we need quick rules instead of building a new probability table each time. Second, two distributions can share the same centre and feel completely different. We need a number for the spread.

Everything in this post is for discrete [random variables](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/) with a finite list of values. The same rules hold for continuous random variables, with integrals in place of sums (a [later post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/)).

## A game of dice

Two players, A and B. Player A throws two fair dice. Depending on the sum:

- Sum 7: B pays A three dollars (A wins 3).
- Sum 8: A pays B two dollars (A loses 2).
- Sum 3: A pays B four dollars (A loses 4).
- Any other sum: nothing changes hands.

Would you play as A?

The first step is to choose the right random variable. Let $X$ be A's gain in dollars, not the sum of the dice. The question is about money, and the dice sum only decides which gain applies.

```figure
game
All 36 equally likely dice pairs, with the gain in each cell. Wins are highlighted in one colour, losses in another.
```

There are 36 equally likely pairs when you roll two dice, because different orders count as different outcomes: for example, (5, 6) and (6, 5) are two separate pairs that give sum 11, while (6, 6) is the only pair that gives sum 12.

Counting the pairs: sum 7 appears in six pairs, sum 8 in five, and sum 3 in two, namely (1, 2) and (2, 1). The rest is $36 - 6 - 5 - 2 = 23$ pairs that pay nothing.

| Gain $x$ | $f(x)$ | $x\,f(x)$ |
|---|---|---|
| 3 | $6/36$ | $18/36$ |
| $-2$ | $5/36$ | $-10/36$ |
| $-4$ | $2/36$ | $-8/36$ |
| 0 | $23/36$ | 0 |

A quick check with the [probability function](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/): every $f(x) \ge 0$ and they add to 1, since $6 + 5 + 2 + 23 = 36$. A gain can be negative, but a probability cannot.

The [expected value](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/) is each value times its probability, added:

$$
E(X) = \frac{18 - 10 - 8}{36} = 0
$$

## What "fair" means

A **fair game** is one where the expected gain is zero. This game is fair. It means that the average gain per play tends to zero over many plays, by the [law of large numbers](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/). Any single play can still win 3 or lose 4.

Why zero specifically? A positive $E(X)$ would favour A on average, and a negative one would favour B. At zero, neither player has the advantage.

Notice that fair does not require equal chances of winning and losing. A wins on 6 of the 36 pairs and loses on 7, but the sizes of the amounts make up for the imbalance.

There is a separate idea worth keeping apart: **zero-sum** means that whatever one player gains, the other loses, in every single play. This game is zero-sum because no money comes in from outside. But zero-sum says nothing about whether a game is fair. If we removed the sum-8 penalty and kept everything else, the game would still be zero-sum, yet:

$$
E(X)
= \frac{18 - 8}{36}
= \frac{5}{18} \approx 0.28
$$

That is about 28 cents per play to A on average, so no longer fair.

## Rules for the expected value

Let $a$ and $b$ be constants, meaning fixed numbers that do not depend on the outcome of the experiment. Let $X$ and $Y$ be random variables on the same experiment.

### Expected value of a function of X

To find the expected value of something computed from $X$, such as $X^2$ or $2X + 3$, compute it at each value, weight by that value's probability, and add:

$$
E(g(X)) = \sum_x g(x)\,f(x)
$$

So $E(X^2) = \sum_x x^2 f(x)$. The values are squared, never the probabilities.

### Constant rule

$$
E(b) = b
$$

The proof uses the fact that probabilities add to 1: $\sum_x b\,f(x) = b \sum_x f(x) = b \times 1$.

### Multiplier rule

$$
E(aX) = a\,E(X)
$$

The constant $a$ appears in every term of the sum and does not depend on $x$, so it comes out of the summation.

### Shift rule

$$
E(X + b) = E(X) + b
$$

### Both together: the linear rule

$$
E(aX + b) = a\,E(X) + b
$$

Here is the proof, putting the two ideas together:

$$
\begin{aligned}
E(aX + b)
&= \textstyle\sum_x (ax + b)\,f(x) \\
&= a \textstyle\sum_x x\,f(x) \\
&\quad + b \textstyle\sum_x f(x) \\
&= a\,E(X) + b
\end{aligned}
$$

The second step splits the sum into two parts and pulls the constants out. The third step recognises the first sum as $E(X)$ and uses $\sum f(x) = 1$ on the second.

### Sum rule

$$
E(X + Y) = E(X) + E(Y)
$$

This holds for any two random variables, whether or not they are [independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/). The reason: each outcome contributes its $X + Y$ weighted by one and the same probability, so the total splits cleanly into two separate totals.

As an example, consider two dice. Each die has $E = 3.5$, so the expected sum is $3.5 + 3.5 = 7$, with no need for the [table of 36 pairs](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/).

### Product rule (needs independence)

$$
E(XY) = E(X)\,E(Y)
$$

This holds when $X$ and $Y$ are **independent**, meaning that knowing one tells you nothing about the other. Formally, for every pair of values (see [independent events](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/)):

$$
\begin{aligned}
&P(X = x \text{ and } Y = y) \\
&= P(X = x)\,P(Y = y)
\end{aligned}
$$

The full treatment comes in the later post on [joint distributions of two variables](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/04-joint-and-marginal-distributions/).

For two independent dice: $3.5 \times 3.5 = 12.25$.

The rule fails when you use a variable with itself. Take one die $X$ and compute $E(X \cdot X) = E(X^2)$:

$$
\begin{aligned}
&E(X^2) \\
&= \frac{1+4+9+16+25+36}{6} \\
&= \frac{91}{6} \approx 15.17
\end{aligned}
$$

That is not $3.5 \times 3.5 = 12.25$, because a single die is not independent of itself.

One subtlety: the rule runs in one direction only. If $E(XY) = E(X)\,E(Y)$, the variables are not necessarily independent. Take $X$ equally likely to be $-1$, $0$, or $1$, and let $Y = X^2$. Then $Y$ depends on $X$, yet $E(XY) = E(X^3) = 0$ and $E(X)\,E(Y) = 0 \times \frac{2}{3} = 0$. The two sides match, even though $X$ completely decides $Y$.

## There is no rule for a quotient

A natural question: does $E(X/Y) = E(X)/E(Y)$? Not in general, even when $X$ and $Y$ are independent.

Try it with two fair dice. Let $X$ be the first die and $Y$ the second. Is the expected value of their ratio equal to 1?

Since they are independent, we can use the product rule on $X$ and $1/Y$:

$$
E(X/Y) = E(X) \times E(1/Y)
$$

The trap is that $E(1/Y)$ is not $1/E(Y)$. Computing it directly:

$$
\begin{aligned}
E(1/Y) &= \tfrac{1}{6}\bigl(
  1 + \tfrac{1}{2} + \tfrac{1}{3} \\
  &\quad + \tfrac{1}{4}
  + \tfrac{1}{5} + \tfrac{1}{6}
\bigr) \\
&= \frac{2.45}{6} \approx 0.4083
\end{aligned}
$$

Compare that with $1/E(Y) = 1/3.5 \approx 0.2857$. They are not the same. So:

$$
E(X/Y) = 3.5 \times 0.4083 \approx 1.429
$$

while $E(X)/E(Y) = 3.5/3.5 = 1$. The expected ratio is well above 1.

The reason is that small values of $Y$ produce large quotients (up to 6), while large values of $Y$ cannot push the quotient below zero. The big quotients pull the average up.

## Variance: how far values sit from the mean

Consider a second game: flip a fair coin, win 5 or lose 5. Its expected value is $5 \times \frac{1}{2} - 5 \times \frac{1}{2} = 0$, so it is fair too.

Both the dice game and the coin game average zero. What is different about them?

```figure
spread
Both games on the same scale. The dice game clusters around 0, with standard deviation 1.72. The coin game always lands at plus or minus 5, with standard deviation 5. The ring marks the mean, and the line reaches one standard deviation (defined just below) to each side.
```

Write $\mu$ as a shorthand for $E(X)$.

Averaging the plain distance from the mean, $X - \mu$, is no use. By the shift rule, $E(X - \mu) = \mu - \mu = 0$ for every random variable. The positive and negative distances always cancel. So we square the distances before averaging, just as we do when computing the [variance of a data set](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/).

The **variance** of a random variable is the expected squared distance from its mean:

$$
\begin{aligned}
V(X) &= E[(X - \mu)^2] \\
      &= \sum_x (x - \mu)^2 f(x)
\end{aligned}
$$

It is also written $\sigma^2$ or $\text{Var}(X)$.

The **standard deviation** is $\sigma = \sqrt{V(X)}$, often abbreviated SD. It is in the same unit as $X$ (dollars, cars), while the variance is in squared units (dollars squared).

This is the same formula as the variance of a data set, but with probabilities as the weights. There is no $n - 1$ correction here: the probability distribution describes the whole population, not a sample drawn from it.

### The short form

There is a useful rewriting of the variance that often makes calculations easier. Start by expanding the square inside the expectation:

$$
\begin{aligned}
&E[(X - \mu)^2] \\
&= E(X^2 - 2\mu X + \mu^2) \\
&= E(X^2) - 2\mu\,E(X) + \mu^2 \\
&= E(X^2) - \mu^2
\end{aligned}
$$

Step 1 multiplies out the square. Step 2 uses the fact that the expected value of a sum splits, and that $2\mu$ and $\mu^2$ are constants that come out. Step 3 replaces $E(X)$ with $\mu$, so the last two terms become $-2\mu^2 + \mu^2 = -\mu^2$.

In words: the mean of the squares minus the square of the mean.

This is not an approximation. It holds for every random variable with a variance; it is the definition written another way, with no extra conditions.

One warning: $E(X^2)$ alone is not the variance. You must subtract $\mu^2$. The two are equal only when $\mu = 0$.

### The dice game and the coin game

For the dice game, $\mu = 0$, so:

$$
\begin{aligned}
E(X^2) &= \frac{9 \cdot 6
  + 4 \cdot 5
  + 16 \cdot 2}{36} \\
&= \frac{106}{36}
= \frac{53}{18} \approx 2.944
\end{aligned}
$$

$V(X) = 2.944 - 0 = 2.944$. The standard deviation is $\sqrt{2.944} \approx 1.716$.

For the coin game, every outcome is exactly 5 away from the mean, so $V(X) = 25$ and the SD is 5.

### A few properties

Variance is never negative. It is an average of squared distances weighted by probabilities that are themselves non-negative. If you get a negative number, there is an arithmetic slip somewhere. The short form computes the same quantity, so it is never negative either.

Variance can be any non-negative number. There is no upper bound of 1; it is not a probability. It is zero only when a single value holds all the probability, meaning the variable is really a constant.

## Cars in line at a drive-through

Let $X$ be the number of cars in line when a customer arrives at a fast-food drive-through at lunch hour. The probabilities come from past records. We want the mean, variance, and standard deviation.

Working in a table, with a column for each product, is less error-prone than writing one long line:

| $x$ | $f(x)$ | $x\,f(x)$ |
|---|---|---|
| 0 | 0.10 | 0 |
| 1 | 0.30 | 0.30 |
| 2 | 0.40 | 0.80 |
| 3 | 0.15 | 0.45 |
| 4 | 0.05 | 0.20 |
| total | 1.00 | 1.75 |

So $E(X) = 1.75$ cars.

```figure
cars
Five bars for 0 through 4 cars, with the distribution balancing at 1.75.
```

The balance point sits a little left of the tallest bar. It means that over many arrivals, the average number of cars in line is 1.75. No actual arrival finds 1.75 cars, and none needs to.

Now compute $E(X^2)$ in a second table:

| $x^2$ | $f(x)$ | $x^2 f(x)$ |
|---|---|---|
| 0 | 0.10 | 0 |
| 1 | 0.30 | 0.30 |
| 4 | 0.40 | 1.60 |
| 9 | 0.15 | 1.35 |
| 16 | 0.05 | 0.80 |
| total | 1.00 | 4.05 |

$$
\begin{aligned}
V(X) &= 4.05 - 1.75^2 \\
      &= 4.05 - 3.0625 \\
      &= 0.9875
\end{aligned}
$$

$$
\text{SD} = \sqrt{0.9875} \approx 0.994
$$

A typical arrival finds about one car more or fewer than 1.75 in line.

As a check, compute the variance directly from the definition: $(x - 1.75)^2 f(x)$ for each value from 0 to 4 gives 0.30625, 0.16875, 0.025, 0.234375, and 0.253125. Their total is 0.9875, the same answer.

## Rules for the variance

Take the cars variable $X$ from above, with mean 1.75 and SD about 0.99. Now form $X + 3$ and $2X$. Which of these two has the same spread as $X$?

```figure
shift
Three distributions on one axis. X has mean 1.75, X plus 3 has mean 4.75 with the bars moved right but the same spread, and 2X has mean 3.5 with bars twice as far apart. Ring: the mean. Line: one standard deviation each side.
```

Adding 3 moved every bar to the right by 3, but kept them the same distance apart. Doubling pushed the bars twice as far from each other. That pattern is the variance rules at work.

### Constant

$$
V(b) = 0
$$

The mean of a constant is $b$, so every distance is $b - b = 0$.

### Multiplier and shift

$$
V(aX + b) = a^2\,V(X)
$$

The shift $b$ drops out entirely. The reason: the mean of $aX + b$ is $a\mu + b$, so when you compute the distance from the mean:

$$
(aX + b) - (a\mu + b) = a(X - \mu)
$$

The $b$'s cancel. Squaring gives $a^2(X - \mu)^2$, and the constant $a^2$ comes out of the expectation.

For the standard deviation: the SD of $aX + b$ is $\lvert a \rvert$ times the SD of $X$. The square root of $a^2$ is $\lvert a \rvert$, never negative. So the SD of $-2X$ is twice the SD of $X$, not negative two times it.

Using the cars example: $V(2X) = 4 \times 0.9875 = 3.95$, and the SD is about 1.99.

A common mistake: $V(X + b)$ is not $V(X) + b$. The shift changes the mean, but not the spread.

### Two independent variables

When $X$ and $Y$ are [independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/):

$$
\begin{aligned}
V(aX + bY)
&= a^2\,V(X) \\
&\quad + b^2\,V(Y)
\end{aligned}
$$

Here $b$ multiplies $Y$; it is not a shift.

With $a = b = 1$: $V(X + Y) = V(X) + V(Y)$. Notice that unlike the sum rule for expected values, this one requires independence.

With $a = 1$ and $b = -1$: $V(X - Y) = V(X) + V(Y)$. The minus sign gets squared to $(-1)^2 = 1$, so a difference still adds the variances. For two independent dice, the sum and the difference have the same variance: $V = \frac{35}{6}$.

Variances add. Standard deviations do not.

The reason independence matters: when you expand $(X + Y - \mu_X - \mu_Y)^2$, a middle term $2(E(XY) - \mu_X \mu_Y)$ appears. That term is zero by the product rule when $X$ and $Y$ are independent. Without independence, the rule can fail badly. If $Y = -X$, then $X + Y$ is always zero, so its variance is zero, not $2\,V(X)$.

### One die doubled versus two dice added

Both $2X$ (one die, doubled) and $X + Y$ (two dice, added) have the same expected value: $2 \times 3.5 = 7$ and $3.5 + 3.5 = 7$. Do they have the same spread?

First, one die's variance. We already found $E(X^2) = \frac{91}{6}$:

$$
V(X) = \frac{91}{6} - 3.5^2
= \frac{35}{12} \approx 2.917
$$

For one die doubled, use the multiplier rule:

$$
V(2X) = 4 \times \frac{35}{12}
= \frac{35}{3} \approx 11.67
$$

SD $\approx 3.42$.

For two independent dice added:

$$
\begin{aligned}
V(X + Y) &= \frac{35}{12} + \frac{35}{12} \\
          &= \frac{35}{6} \approx 5.83
\end{aligned}
$$

SD $\approx 2.42$.

```figure
twodice
One die doubled (six equal bars) compared with two dice added (bars peaking at 7). Both have mean 7 (the ring) but different standard deviations (the line on each side).
```

Doubling one die gives twice the variance of adding two. The reason: doubling repeats one die's luck. If the roll is high, the result is very high. With two separate dice, a high roll on one is often paired with a middling or low roll on the other, pulling the total back toward the centre.

This is the key distinction: $2X$ means one roll counted twice, while $X + Y$ means two separate rolls. The expression $X + X$ is not a sum of two independent variables, so the independence-based rule does not apply to it.

One more consequence: the average of two independent dice is $\bar{X} = \frac{1}{2}(X + Y)$, with $a = b = \frac{1}{2}$. Its variance is:

$$
\begin{aligned}
V(\bar{X}) &= \tfrac{1}{4} \cdot \tfrac{35}{12}
+ \tfrac{1}{4} \cdot \tfrac{35}{12} \\
&= \frac{35}{24} \approx 1.46
\end{aligned}
$$

That is half of one die's variance. Averaging independent values cuts the variance.

## Worked problems

### Errors with an unknown k

$X$ is the number of errors in a document. The probabilities for 0, 1, 2, 3 errors are $k$, $2k$, $3k$, $4k$.

Since probabilities add to 1: $k + 2k + 3k + 4k = 10k = 1$, so $k = 0.1$. The probabilities are 0.1, 0.2, 0.3, and 0.4, all non-negative.

$$
\begin{aligned}
E(X) &= 0(0.1) + 1(0.2) \\
     &\quad + 2(0.3) + 3(0.4) \\
     &= 0 + 0.2 + 0.6 + 1.2 = 2
\end{aligned}
$$

On average, 2 errors over many documents.

$$
\begin{aligned}
E(X^2) &= 0 + 0.2 + 1.2 + 3.6 = 5 \\
V(X) &= 5 - 2^2 = 1
\end{aligned}
$$

For the transformed variable $2X + 3$: $V(2X + 3) = 2^2 \times 1 = 4$. The additive 3 drops out.

### Negative values

A variable takes values $-2$, $-1$, $1$, $2$ with probabilities 0.20, 0.40, 0.25, 0.15.

Is this a valid distribution? Yes: the probabilities are all non-negative and add to 1. The values themselves may be negative; that is fine.

$$
\begin{aligned}
E(X) &= -0.40 - 0.40 \\
     &\quad + 0.25 + 0.30 \\
     &= -0.25
\end{aligned}
$$

For $E(X^2)$, the squares of the negative values are positive:

$$
\begin{aligned}
E(X^2) &= 0.80 + 0.40 \\
       &\quad + 0.25 + 0.60 \\
       &= 2.05
\end{aligned}
$$

$$
\begin{aligned}
V(X) &= 2.05 - (-0.25)^2 \\
     &= 2.05 - 0.0625 \\
     &= 1.9875
\end{aligned}
$$

Watch the sign: $(-0.25)^2$ is positive, so you are subtracting a positive number.

Also: $P(X > -1) = 0.25 + 0.15 = 0.40$. The value $-1$ itself is not included because the inequality is strict.

### A formula with k

The variable takes the values $-1$, $0$, $1$, $2$, with probabilities given by a formula:

$$
p(x) = \frac{k(x + 1)}{4}
$$

Here $p(x)$ is another way to write $f(x)$.

Evaluating: at $x = -1$ the probability is 0, at $x = 0$ it is $\frac{k}{4}$, at $x = 1$ it is $\frac{2k}{4}$, at $x = 2$ it is $\frac{3k}{4}$. Setting the total to 1:

$$
\frac{6k}{4} = 1, \quad k = \frac{2}{3}
$$

The probabilities are $0$, $\frac{1}{6}$, $\frac{1}{3}$, $\frac{1}{2}$.

$$
\begin{aligned}
E(X) &= 0 + 0 + \tfrac{1}{3} + 1
= \tfrac{4}{3}
\end{aligned}
$$

$$
\begin{aligned}
E(X^2) &= 0 + 0 + \tfrac{1}{3} + 2
= \tfrac{7}{3}
\end{aligned}
$$

$$
V(X) = \tfrac{7}{3} - \tfrac{16}{9}
= \tfrac{5}{9}
$$

And $P(-1 < X < 2) = p(0) + p(1)$, which is $\frac{1}{6} + \frac{1}{3} = \frac{1}{2}$. Both endpoints are excluded by the strict inequalities.

## Symbols

| Symbol | How to say it, and what it means |
|---|---|
| $X$, $Y$ | Random variables |
| $x$ | "x", one value that $X$ can take |
| $f(x)$ or $p(x)$ | "f of x", probability that $X = x$ |
| $E(X)$ or $\mu$ | "expected value of X" or "mu", mean of the distribution |
| $E(X^2)$ | "expected value of X squared", mean of the squared values |
| $V(X)$ or $\sigma^2$ | "variance of X" or "sigma squared" |
| $\sigma$ or SD | "sigma", standard deviation, square root of the variance |
| $\bar{X}$ | "X bar", here the average of the two dice |
| $a$, $b$, $k$ | Constants; $k$ is typically one to be found |
| $\lvert a \rvert$ | "absolute value of a", the value of $a$ without its sign |

## What to remember

- **Fair game:** expected gain is 0. Choose the gain as the random variable.
- $E(aX + b) = a\,E(X) + b$. The sum rule $E(X + Y) = E(X) + E(Y)$ always holds. The product rule $E(XY) = E(X)\,E(Y)$ holds when $X$ and $Y$ are independent. There is no rule for a quotient.
- $V(X) = E(X^2) - \mu^2$. It is never negative. The SD is its square root, in the same unit as $X$.
- $V(b) = 0$. $V(aX + b) = a^2\,V(X)$. The SD is multiplied by $\lvert a \rvert$.
- $V(aX + bY)$ is $a^2 V(X) + b^2 V(Y)$ when $X$ and $Y$ are independent. A minus sign still adds.
- $2X$ is not $X + Y$: same mean for two dice, but twice the variance.

## Test yourself

1. $f(x) = kx^2$ for $x = -1, 0, 1$. Find $k$, $E(X)$, and $V(X)$.

2. $f(x) = kx$ for $x = 1, 2, 3, 4, 5$. Find $k$, the probability that $X$ is prime, and $P(\frac{1}{2} < X < \frac{5}{2})$.

3. Values 0, 1, 2, 3 with probabilities $0.1$, $2c$, $0.3$, $c$. Find $c$, $E(X)$, $V(X)$, and $E(2X - 3)$.

4. $E(X) = 10$ and $V(X) = 4$. Let $Y = 3X - 5$. Find the mean, variance, and SD of $Y$.

5. Values 0 through 7 with probabilities $0$, $k$, $2k$, $2k$, $3k$, $k^2$, $2k^2$, $7k^2 + k$. Find $k$, $P(X < 6)$, $P(X \ge 6)$, and $P(0 < X < 5)$.

6. Ten items, 3 defective. Four are [drawn without replacement](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/). Let $X$ be the number of defective items drawn. Find the distribution of $X$, $P(X \le 1)$, $P(0 < X \le 2)$, and $E(X)$.

7. Find the error: "$X$ and $Y$ are independent, $V(X) = 9$ and $V(Y) = 4$, so $V(X - Y) = 9 - 4 = 5$." Then find the correct SD of $X - Y$.

> **Answers.**
>
> 1. $k + 0 + k = 1$, so $k = \frac{1}{2}$. $E(X) = -\frac{1}{2} + 0 + \frac{1}{2} = 0$. $E(X^2) = \frac{1}{2} + \frac{1}{2} = 1$. $V(X) = 1 - 0 = 1$.
>
> 2. $15k = 1$, so $k = \frac{1}{15}$. The primes in the list are 2, 3, and 5 (1 is not prime): $\frac{2 + 3 + 5}{15} = \frac{2}{3}$. Values between $\frac{1}{2}$ and $\frac{5}{2}$ are 1 and 2: $\frac{1 + 2}{15} = \frac{1}{5}$.
>
> 3. $0.1 + 2c + 0.3 + c = 1$, so $3c = 0.6$ and $c = 0.2$. Probabilities: 0.1, 0.4, 0.3, 0.2. $E(X) = 0.4 + 0.6 + 0.6 = 1.6$. $E(X^2) = 0.4 + 1.2 + 1.8 = 3.4$. $V(X) = 3.4 - 2.56 = 0.84$. $E(2X - 3)$ is $2(1.6) - 3 = 0.2$.
>
> 4. $E(Y) = 3(10) - 5 = 25$. $V(Y) = 9 \times 4 = 36$ (the 5 drops out). SD $= 6 = 3 \times 2$.
>
> 5. Total: $10k^2 + 9k = 1$. Factoring: $(10k - 1)(k + 1) = 0$, so $k = 0.1$ or $k = -1$. Reject $k = -1$ because it would make some probabilities negative. Probabilities: 0, 0.1, 0.2, 0.2, 0.3, 0.01, 0.02, 0.17. $P(X < 6)$ adds the first six: $0.8 + 0.01 = 0.81$. $P(X \ge 6) = 1 - 0.81 = 0.19$. $P(0 < X < 5)$ is $0.1 + 0.2 + 0.2 + 0.3 = 0.8$.
>
> 6. [Multiply along one order](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/), then times the number of orderings. The denominator is $10 \times 9 \times 8 \times 7 = 5040$ throughout. $P(0) = \frac{7 \cdot 6 \cdot 5 \cdot 4}{5040} = \frac{1}{6}$. $P(1) = 4 \times \frac{3 \cdot 7 \cdot 6 \cdot 5}{5040} = \frac{1}{2}$ (4 places for the one defective). $P(2) = 6 \times \frac{3 \cdot 2 \cdot 7 \cdot 6}{5040} = \frac{3}{10}$ (6 ways to place two defectives among four draws). $P(3) = 4 \times \frac{3 \cdot 2 \cdot 1 \cdot 7}{5040} = \frac{1}{30}$ (4 places for the one good item). $P(4) = 0$ because only 3 defectives exist. The four probabilities add to 1. $P(X \le 1) = \frac{1}{6} + \frac{1}{2} = \frac{2}{3}$. $P(0 < X \le 2) = \frac{1}{2} + \frac{3}{10} = \frac{4}{5}$. $E(X)$ is $1 \cdot \frac{1}{2} + 2 \cdot \frac{3}{10} + 3 \cdot \frac{1}{30}$, which is $\frac{1}{2} + \frac{3}{5} + \frac{1}{10} = 1.2$. Check: each of the four draws picks a defective with probability $\frac{3}{10}$, and the sum rule does not need independence, so $E(X) = 4 \times 0.3 = 1.2$.
>
> 7. The minus sign is squared: $V(X - Y) = V(X) + V(Y)$, which is $9 + 4 = 13$, not $9 - 4$. SD $= \sqrt{13} \approx 3.61$, not $3 - 2$ or $3 + 2$.

## Figures

```html figure=game
<svg viewBox="0 0 300 316" role="img" aria-label="The 36 equally likely pairs of two dice, each cell holding the gain. The six pairs with sum 7 gain 3, the five with sum 8 lose 2, the two with sum 3 lose 4, and the other 23 pay nothing.">
  <style>.game-win { fill: var(--accent); } .game-loss { fill: var(--muted); } .game-nil { fill: var(--surface); stroke: var(--line); }</style>
  <text class="fig-note" x="164" y="14" text-anchor="middle">second die</text>
  <text class="fig-note" x="8" y="137">first</text>
  <text class="fig-note" x="8" y="151">die</text>
  <text class="fig-note" x="84" y="34" text-anchor="middle">1</text>
  <text class="fig-note" x="59" y="64" text-anchor="middle">1</text>
  <text class="fig-note" x="116" y="34" text-anchor="middle">2</text>
  <text class="fig-note" x="59" y="96" text-anchor="middle">2</text>
  <text class="fig-note" x="148" y="34" text-anchor="middle">3</text>
  <text class="fig-note" x="59" y="128" text-anchor="middle">3</text>
  <text class="fig-note" x="180" y="34" text-anchor="middle">4</text>
  <text class="fig-note" x="59" y="160" text-anchor="middle">4</text>
  <text class="fig-note" x="212" y="34" text-anchor="middle">5</text>
  <text class="fig-note" x="59" y="192" text-anchor="middle">5</text>
  <text class="fig-note" x="244" y="34" text-anchor="middle">6</text>
  <text class="fig-note" x="59" y="224" text-anchor="middle">6</text>
  <rect class="game-nil" x="69" y="45" width="30" height="30" rx="3"/>
  <text class="fig-note" x="84" y="64" text-anchor="middle">0</text>
  <rect class="game-loss" x="101" y="45" width="30" height="30" rx="3"/>
  <text class="fig-text" x="116" y="64" text-anchor="middle" style="fill: var(--bg)">−4</text>
  <rect class="game-nil" x="133" y="45" width="30" height="30" rx="3"/>
  <text class="fig-note" x="148" y="64" text-anchor="middle">0</text>
  <rect class="game-nil" x="165" y="45" width="30" height="30" rx="3"/>
  <text class="fig-note" x="180" y="64" text-anchor="middle">0</text>
  <rect class="game-nil" x="197" y="45" width="30" height="30" rx="3"/>
  <text class="fig-note" x="212" y="64" text-anchor="middle">0</text>
  <rect class="game-win" x="229" y="45" width="30" height="30" rx="3"/>
  <text class="fig-text" x="244" y="64" text-anchor="middle" style="fill: var(--bg)">+3</text>
  <rect class="game-loss" x="69" y="77" width="30" height="30" rx="3"/>
  <text class="fig-text" x="84" y="96" text-anchor="middle" style="fill: var(--bg)">−4</text>
  <rect class="game-nil" x="101" y="77" width="30" height="30" rx="3"/>
  <text class="fig-note" x="116" y="96" text-anchor="middle">0</text>
  <rect class="game-nil" x="133" y="77" width="30" height="30" rx="3"/>
  <text class="fig-note" x="148" y="96" text-anchor="middle">0</text>
  <rect class="game-nil" x="165" y="77" width="30" height="30" rx="3"/>
  <text class="fig-note" x="180" y="96" text-anchor="middle">0</text>
  <rect class="game-win" x="197" y="77" width="30" height="30" rx="3"/>
  <text class="fig-text" x="212" y="96" text-anchor="middle" style="fill: var(--bg)">+3</text>
  <rect class="game-loss" x="229" y="77" width="30" height="30" rx="3"/>
  <text class="fig-text" x="244" y="96" text-anchor="middle" style="fill: var(--bg)">−2</text>
  <rect class="game-nil" x="69" y="109" width="30" height="30" rx="3"/>
  <text class="fig-note" x="84" y="128" text-anchor="middle">0</text>
  <rect class="game-nil" x="101" y="109" width="30" height="30" rx="3"/>
  <text class="fig-note" x="116" y="128" text-anchor="middle">0</text>
  <rect class="game-nil" x="133" y="109" width="30" height="30" rx="3"/>
  <text class="fig-note" x="148" y="128" text-anchor="middle">0</text>
  <rect class="game-win" x="165" y="109" width="30" height="30" rx="3"/>
  <text class="fig-text" x="180" y="128" text-anchor="middle" style="fill: var(--bg)">+3</text>
  <rect class="game-loss" x="197" y="109" width="30" height="30" rx="3"/>
  <text class="fig-text" x="212" y="128" text-anchor="middle" style="fill: var(--bg)">−2</text>
  <rect class="game-nil" x="229" y="109" width="30" height="30" rx="3"/>
  <text class="fig-note" x="244" y="128" text-anchor="middle">0</text>
  <rect class="game-nil" x="69" y="141" width="30" height="30" rx="3"/>
  <text class="fig-note" x="84" y="160" text-anchor="middle">0</text>
  <rect class="game-nil" x="101" y="141" width="30" height="30" rx="3"/>
  <text class="fig-note" x="116" y="160" text-anchor="middle">0</text>
  <rect class="game-win" x="133" y="141" width="30" height="30" rx="3"/>
  <text class="fig-text" x="148" y="160" text-anchor="middle" style="fill: var(--bg)">+3</text>
  <rect class="game-loss" x="165" y="141" width="30" height="30" rx="3"/>
  <text class="fig-text" x="180" y="160" text-anchor="middle" style="fill: var(--bg)">−2</text>
  <rect class="game-nil" x="197" y="141" width="30" height="30" rx="3"/>
  <text class="fig-note" x="212" y="160" text-anchor="middle">0</text>
  <rect class="game-nil" x="229" y="141" width="30" height="30" rx="3"/>
  <text class="fig-note" x="244" y="160" text-anchor="middle">0</text>
  <rect class="game-nil" x="69" y="173" width="30" height="30" rx="3"/>
  <text class="fig-note" x="84" y="192" text-anchor="middle">0</text>
  <rect class="game-win" x="101" y="173" width="30" height="30" rx="3"/>
  <text class="fig-text" x="116" y="192" text-anchor="middle" style="fill: var(--bg)">+3</text>
  <rect class="game-loss" x="133" y="173" width="30" height="30" rx="3"/>
  <text class="fig-text" x="148" y="192" text-anchor="middle" style="fill: var(--bg)">−2</text>
  <rect class="game-nil" x="165" y="173" width="30" height="30" rx="3"/>
  <text class="fig-note" x="180" y="192" text-anchor="middle">0</text>
  <rect class="game-nil" x="197" y="173" width="30" height="30" rx="3"/>
  <text class="fig-note" x="212" y="192" text-anchor="middle">0</text>
  <rect class="game-nil" x="229" y="173" width="30" height="30" rx="3"/>
  <text class="fig-note" x="244" y="192" text-anchor="middle">0</text>
  <rect class="game-win" x="69" y="205" width="30" height="30" rx="3"/>
  <text class="fig-text" x="84" y="224" text-anchor="middle" style="fill: var(--bg)">+3</text>
  <rect class="game-loss" x="101" y="205" width="30" height="30" rx="3"/>
  <text class="fig-text" x="116" y="224" text-anchor="middle" style="fill: var(--bg)">−2</text>
  <rect class="game-nil" x="133" y="205" width="30" height="30" rx="3"/>
  <text class="fig-note" x="148" y="224" text-anchor="middle">0</text>
  <rect class="game-nil" x="165" y="205" width="30" height="30" rx="3"/>
  <text class="fig-note" x="180" y="224" text-anchor="middle">0</text>
  <rect class="game-nil" x="197" y="205" width="30" height="30" rx="3"/>
  <text class="fig-note" x="212" y="224" text-anchor="middle">0</text>
  <rect class="game-nil" x="229" y="205" width="30" height="30" rx="3"/>
  <text class="fig-note" x="244" y="224" text-anchor="middle">0</text>
  <text class="fig-text" x="68" y="256">gain +3: 6 of 36</text>
  <text class="fig-note" x="68" y="273">gain −2: 5 of 36</text>
  <text class="fig-note" x="68" y="290">gain −4: 2 of 36</text>
  <text class="fig-note" x="68" y="307">gain 0: 23 of 36</text>
</svg>
```

```html figure=spread
<svg viewBox="0 0 300 317" role="img" aria-label="Two games with mean gain 0, drawn on one scale. The dice game pays 0 most of the time, and its standard deviation is 1.72. The coin game always wins 5 or loses 5, and its standard deviation is 5.">
  <style>.spread-bar { fill: var(--muted); } .spread-sd { fill: none; stroke: var(--accent); stroke-width: 2; } .spread-mean { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-text" x="8" y="12">The dice game</text>
  <rect class="spread-bar" x="60.3" y="88.50" width="14" height="5.00" data-value="0.0556" data-dim="h"/>
  <text class="fig-note" x="67.3" y="83.5" text-anchor="middle">2/36</text>
  <rect class="spread-bar" x="101.7" y="81.00" width="14" height="12.50" data-value="0.1389" data-dim="h"/>
  <text class="fig-note" x="108.7" y="76" text-anchor="middle">5/36</text>
  <rect class="spread-bar" x="143" y="36.00" width="14" height="57.50" data-value="0.6389" data-dim="h"/>
  <text class="fig-note" x="150" y="31" text-anchor="middle">23/36</text>
  <rect class="spread-bar" x="205" y="78.50" width="14" height="15.00" data-value="0.1667" data-dim="h"/>
  <text class="fig-note" x="212" y="73.5" text-anchor="middle">6/36</text>
  <line class="fig-line" x1="12" y1="93.5" x2="288" y2="93.5"/>
  <text class="fig-note" x="26" y="108.5" text-anchor="middle">−6</text>
  <text class="fig-note" x="67.3" y="108.5" text-anchor="middle">−4</text>
  <text class="fig-note" x="108.7" y="108.5" text-anchor="middle">−2</text>
  <text class="fig-note" x="150" y="108.5" text-anchor="middle">0</text>
  <text class="fig-note" x="191.3" y="108.5" text-anchor="middle">2</text>
  <text class="fig-note" x="232.7" y="108.5" text-anchor="middle">4</text>
  <text class="fig-note" x="274" y="108.5" text-anchor="middle">6</text>
  <path class="spread-sd" d="M114.5 122.5 H185.5 M114.5 117.5 V127.5 M185.5 117.5 V127.5"/>
  <circle class="spread-mean" cx="150.0" cy="122.5" r="4"/>
  <text class="fig-note" x="150" y="142.5" text-anchor="middle">SD 1.72 each side</text>
  <text class="fig-text" x="8" y="174.5">A coin: win 5 or lose 5</text>
  <rect class="spread-bar" x="39.7" y="211.00" width="14" height="45.00" data-value="0.5000" data-dim="h"/>
  <text class="fig-note" x="46.7" y="206" text-anchor="middle">1/2</text>
  <rect class="spread-bar" x="246.3" y="211.00" width="14" height="45.00" data-value="0.5000" data-dim="h"/>
  <text class="fig-note" x="253.3" y="206" text-anchor="middle">1/2</text>
  <line class="fig-line" x1="12" y1="256" x2="288" y2="256"/>
  <text class="fig-note" x="26" y="271" text-anchor="middle">−6</text>
  <text class="fig-note" x="67.3" y="271" text-anchor="middle">−4</text>
  <text class="fig-note" x="108.7" y="271" text-anchor="middle">−2</text>
  <text class="fig-note" x="150" y="271" text-anchor="middle">0</text>
  <text class="fig-note" x="191.3" y="271" text-anchor="middle">2</text>
  <text class="fig-note" x="232.7" y="271" text-anchor="middle">4</text>
  <text class="fig-note" x="274" y="271" text-anchor="middle">6</text>
  <path class="spread-sd" d="M46.7 285 H253.3 M46.7 280 V290 M253.3 280 V290"/>
  <circle class="spread-mean" cx="150.0" cy="285" r="4"/>
  <text class="fig-note" x="150" y="305" text-anchor="middle">SD 5 each side</text>
</svg>
```

```html figure=cars
<svg viewBox="0 0 300 174" role="img" aria-label="Bars for 0, 1, 2, 3 and 4 cars in line with probabilities 0.10, 0.30, 0.40, 0.15 and 0.05. They balance at 1.75 cars, a little left of the tallest bar at 2.">
  <style>.cars-bar { fill: var(--muted); } .cars-pivot { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="12">Cars in line</text>
  <rect class="cars-bar" x="11" y="108.00" width="30" height="24.00" data-value="0.1000" data-dim="h"/>
  <text class="fig-note" x="26" y="103" text-anchor="middle">0.10</text>
  <rect class="cars-bar" x="73" y="60.00" width="30" height="72.00" data-value="0.3000" data-dim="h"/>
  <text class="fig-note" x="88" y="55" text-anchor="middle">0.30</text>
  <rect class="cars-bar" x="135" y="36.00" width="30" height="96.00" data-value="0.4000" data-dim="h"/>
  <text class="fig-note" x="150" y="31" text-anchor="middle">0.40</text>
  <rect class="cars-bar" x="197" y="96.00" width="30" height="36.00" data-value="0.1500" data-dim="h"/>
  <text class="fig-note" x="212" y="91" text-anchor="middle">0.15</text>
  <rect class="cars-bar" x="259" y="120.00" width="30" height="12.00" data-value="0.0500" data-dim="h"/>
  <text class="fig-note" x="274" y="115" text-anchor="middle">0.05</text>
  <line class="fig-line" x1="12" y1="132" x2="288" y2="132"/>
  <text class="fig-note" x="26" y="147" text-anchor="middle">0</text>
  <text class="fig-note" x="88" y="147" text-anchor="middle">1</text>
  <text class="fig-note" x="150" y="147" text-anchor="middle">2</text>
  <text class="fig-note" x="212" y="147" text-anchor="middle">3</text>
  <text class="fig-note" x="274" y="147" text-anchor="middle">4</text>
  <path class="cars-pivot" d="M134.5 133 L127.5 145 H141.5 Z"/>
  <text class="fig-text" x="134.5" y="164" text-anchor="middle">balances at 1.75</text>
</svg>
```

```html figure=shift
<svg viewBox="0 0 300 385" role="img" aria-label="The cars distribution three times on one axis from 0 to 8. X has mean 1.75 and standard deviation 0.99. X plus 3 has the same bars moved 3 to the right, with standard deviation still 0.99. 2X has its bars twice as far apart, with standard deviation 1.99.">
  <style>.shift-bar { fill: var(--muted); } .shift-sd { fill: none; stroke: var(--accent); stroke-width: 2; } .shift-mean { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-text" x="8" y="12">X: mean 1.75</text>
  <rect class="shift-bar" x="19" y="55.00" width="14" height="11.00" data-value="0.1000" data-dim="h"/>
  <rect class="shift-bar" x="50" y="33.00" width="14" height="33.00" data-value="0.3000" data-dim="h"/>
  <rect class="shift-bar" x="81" y="22.00" width="14" height="44.00" data-value="0.4000" data-dim="h"/>
  <rect class="shift-bar" x="112" y="49.50" width="14" height="16.50" data-value="0.1500" data-dim="h"/>
  <rect class="shift-bar" x="143" y="60.50" width="14" height="5.50" data-value="0.0500" data-dim="h"/>
  <line class="fig-line" x1="12" y1="66" x2="288" y2="66"/>
  <text class="fig-note" x="26" y="81" text-anchor="middle">0</text>
  <text class="fig-note" x="57" y="81" text-anchor="middle">1</text>
  <text class="fig-note" x="88" y="81" text-anchor="middle">2</text>
  <text class="fig-note" x="119" y="81" text-anchor="middle">3</text>
  <text class="fig-note" x="150" y="81" text-anchor="middle">4</text>
  <text class="fig-note" x="181" y="81" text-anchor="middle">5</text>
  <text class="fig-note" x="212" y="81" text-anchor="middle">6</text>
  <text class="fig-note" x="243" y="81" text-anchor="middle">7</text>
  <text class="fig-note" x="274" y="81" text-anchor="middle">8</text>
  <path class="shift-sd" d="M49.4 95 H111.1 M49.4 90 V100 M111.1 90 V100"/>
  <circle class="shift-mean" cx="80.2" cy="95" r="4"/>
  <text class="fig-note" x="80.2" y="115" text-anchor="middle">SD 0.99 each side</text>
  <text class="fig-text" x="8" y="141">X + 3: mean 4.75</text>
  <rect class="shift-bar" x="112" y="184.00" width="14" height="11.00" data-value="0.1000" data-dim="h"/>
  <rect class="shift-bar" x="143" y="162.00" width="14" height="33.00" data-value="0.3000" data-dim="h"/>
  <rect class="shift-bar" x="174" y="151.00" width="14" height="44.00" data-value="0.4000" data-dim="h"/>
  <rect class="shift-bar" x="205" y="178.50" width="14" height="16.50" data-value="0.1500" data-dim="h"/>
  <rect class="shift-bar" x="236" y="189.50" width="14" height="5.50" data-value="0.0500" data-dim="h"/>
  <line class="fig-line" x1="12" y1="195" x2="288" y2="195"/>
  <text class="fig-note" x="26" y="210" text-anchor="middle">0</text>
  <text class="fig-note" x="57" y="210" text-anchor="middle">1</text>
  <text class="fig-note" x="88" y="210" text-anchor="middle">2</text>
  <text class="fig-note" x="119" y="210" text-anchor="middle">3</text>
  <text class="fig-note" x="150" y="210" text-anchor="middle">4</text>
  <text class="fig-note" x="181" y="210" text-anchor="middle">5</text>
  <text class="fig-note" x="212" y="210" text-anchor="middle">6</text>
  <text class="fig-note" x="243" y="210" text-anchor="middle">7</text>
  <text class="fig-note" x="274" y="210" text-anchor="middle">8</text>
  <path class="shift-sd" d="M142.4 224 H204.1 M142.4 219 V229 M204.1 219 V229"/>
  <circle class="shift-mean" cx="173.2" cy="224" r="4"/>
  <text class="fig-note" x="173.2" y="244" text-anchor="middle">SD 0.99 each side</text>
  <text class="fig-text" x="8" y="270">2X: mean 3.5</text>
  <rect class="shift-bar" x="19" y="313.00" width="14" height="11.00" data-value="0.1000" data-dim="h"/>
  <rect class="shift-bar" x="81" y="291.00" width="14" height="33.00" data-value="0.3000" data-dim="h"/>
  <rect class="shift-bar" x="143" y="280.00" width="14" height="44.00" data-value="0.4000" data-dim="h"/>
  <rect class="shift-bar" x="205" y="307.50" width="14" height="16.50" data-value="0.1500" data-dim="h"/>
  <rect class="shift-bar" x="267" y="318.50" width="14" height="5.50" data-value="0.0500" data-dim="h"/>
  <line class="fig-line" x1="12" y1="324" x2="288" y2="324"/>
  <text class="fig-note" x="26" y="339" text-anchor="middle">0</text>
  <text class="fig-note" x="57" y="339" text-anchor="middle">1</text>
  <text class="fig-note" x="88" y="339" text-anchor="middle">2</text>
  <text class="fig-note" x="119" y="339" text-anchor="middle">3</text>
  <text class="fig-note" x="150" y="339" text-anchor="middle">4</text>
  <text class="fig-note" x="181" y="339" text-anchor="middle">5</text>
  <text class="fig-note" x="212" y="339" text-anchor="middle">6</text>
  <text class="fig-note" x="243" y="339" text-anchor="middle">7</text>
  <text class="fig-note" x="274" y="339" text-anchor="middle">8</text>
  <path class="shift-sd" d="M72.9 353 H196.1 M72.9 348 V358 M196.1 348 V358"/>
  <circle class="shift-mean" cx="134.5" cy="353" r="4"/>
  <text class="fig-note" x="134.5" y="373" text-anchor="middle">SD 1.99 each side</text>
</svg>
```

```html figure=twodice
<svg viewBox="0 0 300 278" role="img" aria-label="Two distributions with mean 7 on one scale from 2 to 12. One die doubled gives six equal bars, with standard deviation 3.42. Two dice added give bars that peak at 7, with standard deviation 2.42.">
  <style>.twodice-bar { fill: var(--muted); } .twodice-sd { fill: none; stroke: var(--accent); stroke-width: 2; } .twodice-mean { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-text" x="8" y="12">2X: one die, doubled</text>
  <rect class="twodice-bar" x="19" y="22.00" width="14" height="55.00" data-value="0.1667" data-dim="h"/>
  <rect class="twodice-bar" x="68.6" y="22.00" width="14" height="55.00" data-value="0.1667" data-dim="h"/>
  <rect class="twodice-bar" x="118.2" y="22.00" width="14" height="55.00" data-value="0.1667" data-dim="h"/>
  <rect class="twodice-bar" x="167.8" y="22.00" width="14" height="55.00" data-value="0.1667" data-dim="h"/>
  <rect class="twodice-bar" x="217.4" y="22.00" width="14" height="55.00" data-value="0.1667" data-dim="h"/>
  <rect class="twodice-bar" x="267" y="22.00" width="14" height="55.00" data-value="0.1667" data-dim="h"/>
  <line class="fig-line" x1="12" y1="77" x2="288" y2="77"/>
  <text class="fig-note" x="26" y="92" text-anchor="middle">2</text>
  <text class="fig-note" x="50.8" y="92" text-anchor="middle">3</text>
  <text class="fig-note" x="75.6" y="92" text-anchor="middle">4</text>
  <text class="fig-note" x="100.4" y="92" text-anchor="middle">5</text>
  <text class="fig-note" x="125.2" y="92" text-anchor="middle">6</text>
  <text class="fig-note" x="150" y="92" text-anchor="middle">7</text>
  <text class="fig-note" x="174.8" y="92" text-anchor="middle">8</text>
  <text class="fig-note" x="199.6" y="92" text-anchor="middle">9</text>
  <text class="fig-note" x="224.4" y="92" text-anchor="middle">10</text>
  <text class="fig-note" x="249.2" y="92" text-anchor="middle">11</text>
  <text class="fig-note" x="274" y="92" text-anchor="middle">12</text>
  <path class="twodice-sd" d="M65.3 106 H234.7 M65.3 101 V111 M234.7 101 V111"/>
  <circle class="twodice-mean" cx="150.0" cy="106" r="4"/>
  <text class="fig-note" x="150" y="126" text-anchor="middle">SD 3.42 each side</text>
  <text class="fig-text" x="8" y="152">X + Y: two dice, added</text>
  <rect class="twodice-bar" x="19" y="207.83" width="14" height="9.17" data-value="0.0278" data-dim="h"/>
  <rect class="twodice-bar" x="43.8" y="198.67" width="14" height="18.33" data-value="0.0556" data-dim="h"/>
  <rect class="twodice-bar" x="68.6" y="189.50" width="14" height="27.50" data-value="0.0833" data-dim="h"/>
  <rect class="twodice-bar" x="93.4" y="180.33" width="14" height="36.67" data-value="0.1111" data-dim="h"/>
  <rect class="twodice-bar" x="118.2" y="171.17" width="14" height="45.83" data-value="0.1389" data-dim="h"/>
  <rect class="twodice-bar" x="143" y="162.00" width="14" height="55.00" data-value="0.1667" data-dim="h"/>
  <rect class="twodice-bar" x="167.8" y="171.17" width="14" height="45.83" data-value="0.1389" data-dim="h"/>
  <rect class="twodice-bar" x="192.6" y="180.33" width="14" height="36.67" data-value="0.1111" data-dim="h"/>
  <rect class="twodice-bar" x="217.4" y="189.50" width="14" height="27.50" data-value="0.0833" data-dim="h"/>
  <rect class="twodice-bar" x="242.2" y="198.67" width="14" height="18.33" data-value="0.0556" data-dim="h"/>
  <rect class="twodice-bar" x="267" y="207.83" width="14" height="9.17" data-value="0.0278" data-dim="h"/>
  <line class="fig-line" x1="12" y1="217" x2="288" y2="217"/>
  <text class="fig-note" x="26" y="232" text-anchor="middle">2</text>
  <text class="fig-note" x="50.8" y="232" text-anchor="middle">3</text>
  <text class="fig-note" x="75.6" y="232" text-anchor="middle">4</text>
  <text class="fig-note" x="100.4" y="232" text-anchor="middle">5</text>
  <text class="fig-note" x="125.2" y="232" text-anchor="middle">6</text>
  <text class="fig-note" x="150" y="232" text-anchor="middle">7</text>
  <text class="fig-note" x="174.8" y="232" text-anchor="middle">8</text>
  <text class="fig-note" x="199.6" y="232" text-anchor="middle">9</text>
  <text class="fig-note" x="224.4" y="232" text-anchor="middle">10</text>
  <text class="fig-note" x="249.2" y="232" text-anchor="middle">11</text>
  <text class="fig-note" x="274" y="232" text-anchor="middle">12</text>
  <path class="twodice-sd" d="M90.1 246 H209.9 M90.1 241 V251 M209.9 241 V251"/>
  <circle class="twodice-mean" cx="150.0" cy="246" r="4"/>
  <text class="fig-note" x="150" y="266" text-anchor="middle">SD 2.42 each side</text>
</svg>
```
