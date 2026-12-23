# Facts for "Expectation rules, and the variance of a random variable"

Fragments on purpose: facts only, no wording to reuse. All numbers exact unless marked with ≈.

## Links (full addresses, use each once or more)
- random variable: a number for every outcome. also the sum of two dice: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/
- probability function (pmf), its two conditions, expected value as a balance point: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/
- variance and standard deviation of a data set: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/
- law of large numbers: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/
- independent events: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/
- draws without replacement, multiplying along the draws: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/
- named without a link, posts still to come this week: joint distributions of two variables, continuous random variables

## What problem this solves
- expected value: centre of a distribution, from last week (link). two things missing:
  - quick rules for a variable built from others (double it, add 3, add two of them), without a new table each time
  - a number for the spread: two games can have the same average gain and very different risk
- everything here for discrete random variables with a finite list of values. same rules hold for continuous ones, integrals in place of sums (later post)

## A game of dice. Figure `game`
- two players, A and B. A throws two fair dice, B pays or collects:
  - sum 7: A wins 3
  - sum 8: A loses 2
  - sum 3: A loses 4
  - any other sum: nothing changes hands
- question for the reader, before the figure: would you play as A?
- first step: choose the random variable. $X$ = A's gain in dollars, not the sum of the dice. reason: the question is about money, and the sum only decides which gain applies
- `game`: the 36 equally likely pairs, gain written in each cell, wins in one colour, losses in another
- counting pairs: sum 7 six pairs, sum 8 five, sum 3 two, (1, 2) and (2, 1). different orders are different outcomes: sum 11 is two pairs, (5, 6) and (6, 5). sum 12 only one, (6, 6)
- rest: $36 - 6 - 5 - 2 = 23$ pairs pay 0

| Gain $x$ | $f(x)$ | $x\,f(x)$ |
| --- | --- | --- |
| 3 | $6/36$ | $18/36$ |
| $-2$ | $5/36$ | $-10/36$ |
| $-4$ | $2/36$ | $-8/36$ |
| 0 | $23/36$ | 0 |

- pmf reminder: every $f(x) \ge 0$, all add to 1 (link). here $6 + 5 + 2 + 23 = 36$. a gain may be negative, a probability may not
- expected value reminder: each value times its probability, added

$$
E(X) = \frac{18 - 10 - 8}{36} = 0
$$

## What fair means
- **fair game**: expected gain 0. this game is fair
- meaning: average gain per play tends to 0 over many plays (law of large numbers, link). one play can still win 3 or lose 4
- why 0 and not another number: positive $E(X)$ favours A on average, negative favours B. at 0 neither has the advantage
- fair does not need equal chances of winning and losing: A wins on 6 pairs, loses on 7, and the sizes of the amounts make up for it
- separate idea, **zero-sum**: what one player gains, the other loses, in every play. true here, no money from outside. says nothing about fair
  - same game without the sum 8 penalty: still zero-sum, $E(X) = \frac{18 - 8}{36} = \frac{5}{18} \approx 0.28$ to A per play, not fair

## Rules for the expected value
- $a$, $b$: constants, fixed numbers that do not depend on the outcome. $X$, $Y$: random variables on the same experiment
- expected value of something computed from $X$, such as $X^2$ or $2X + 3$: compute it at each value, weight by the probability of that value, add: $E(g(X)) = \sum_x g(x) f(x)$. so $E(X^2) = \sum_x x^2 f(x)$. the values are squared, never the probabilities
- constant: $E(b) = b$. proof: $\sum_x b\,f(x) = b \sum_x f(x) = b \times 1$. uses: probabilities add to 1
- multiplier: $E(aX) = a\,E(X)$. proof: $a$ is in every term of the sum, does not depend on $x$, so comes out
- shift: $E(X + b) = E(X) + b$
- both together: $E(aX + b) = a\,E(X) + b$. proof:

$$
\begin{aligned}
E(aX + b) &= \textstyle\sum_x (ax + b) f(x) \\
&= a \textstyle\sum_x x f(x) + b \textstyle\sum_x f(x) \\
&= a\,E(X) + b
\end{aligned}
$$

- sum: $E(X + Y) = E(X) + E(Y)$ for any two variables, independent or not. reason: each outcome's $X + Y$ is its $X$ plus its $Y$, weighted by one and the same probability, so the total splits into two totals
  - two dice: $3.5 + 3.5 = 7$, no need for the table of 36 pairs
- product: $E(XY) = E(X)\,E(Y)$ when $X$ and $Y$ are **independent**: knowing one says nothing about the other. exactly: $P(X = x \text{ and } Y = y) = P(X = x)\,P(Y = y)$ for every pair of values (link independent events). full treatment in the later post on joint distributions
  - two dice: $3.5 \times 3.5 = 12.25$
  - fails for one die times itself: $E(X \cdot X) = E(X^2) = \frac{1 + 4 + 9 + 16 + 25 + 36}{6} = \frac{91}{6} \approx 15.17$, not 12.25
  - deeper: runs one way only. $X$ = $-1, 0, 1$ equally likely, $Y = X^2$: $E(XY) = E(X^3) = 0$ and $E(X)E(Y) = 0 \times \frac23 = 0$. equal, although $X$ decides $Y$

## A quotient has no such rule
- $E(X/Y)$ is not $E(X)/E(Y)$ in general, even when $X$ and $Y$ are independent
- question for the reader: two fair dice, expected value of first divided by second. is it 1?
- independent, so product rule on $X$ and $1/Y$: $E(X/Y) = E(X) \times E(1/Y)$
- the trap: $E(1/Y)$ is not $1/E(Y)$

$$
\begin{aligned}
E(1/Y) &= \tfrac16\left(1 + \tfrac12 + \tfrac13 + \tfrac14 + \tfrac15 + \tfrac16\right) \\
&= \tfrac{2.45}{6} \approx 0.4083
\end{aligned}
$$

- $1/E(Y) = 1/3.5 \approx 0.2857$
- $E(X/Y) = 3.5 \times 0.4083 \approx 1.429$, while $E(X)/E(Y) = 3.5/3.5 = 1$
- reason it is above 1: small $Y$ gives large quotients, up to 6. large $Y$ cannot push the quotient below 0

## Variance: how far from the mean. Figure `spread`
- second game: fair coin, win 5 or lose 5. $E = 5 \times \frac12 - 5 \times \frac12 = 0$: fair too
- question for the reader, before the figure: both average 0, so what is different?
- `spread`: both games on one scale, ring at the mean 0, line reaching one standard deviation each side: 1.72 and 5
- $\mu$: short for $E(X)$
- averaging the plain distance $X - \mu$ is no use: $E(X - \mu) = \mu - \mu = 0$ always, by the shift rule. so squares, as for data (link)
- **variance** of a random variable: expected squared distance from its mean

$$
V(X) = E[(X - \mu)^2] = \sum_x (x - \mu)^2 f(x)
$$

- also written $\sigma^2$ or $\text{Var}(X)$
- **standard deviation**: $\sigma = \sqrt{V(X)}$, SD for short. same unit as $X$. variance in squared units (dollars squared)
- same as the variance of a data set, with probabilities as the weights. no $n - 1$ here: the distribution is the whole population, not a sample
- short form, three steps:

$$
\begin{aligned}
E[(X - \mu)^2] &= E(X^2 - 2\mu X + \mu^2) \\
&= E(X^2) - 2\mu E(X) + \mu^2 \\
&= E(X^2) - \mu^2
\end{aligned}
$$

  - step 1: square multiplied out. step 2: $E$ of a sum splits, $2\mu$ and $\mu^2$ are constants. step 3: $E(X) = \mu$, so $-2\mu^2 + \mu^2 = -\mu^2$
- in words: mean of the squares minus square of the mean
- holds for every random variable with a variance, a definition written another way. no extra condition
- $E(X^2)$ alone is not the variance: subtract $\mu^2$. equal only when $\mu = 0$
- dice game, $\mu = 0$: $E(X^2) = \frac{9 \cdot 6 + 4 \cdot 5 + 16 \cdot 2}{36} = \frac{106}{36} = \frac{53}{18} \approx 2.944$. $V = 2.944 - 0$. SD $\approx 1.716$
- coin game: $V = 25$, SD 5. every play is exactly 5 from the mean
- never negative: average of squares weighted by probabilities that are not negative. the short form is the same number, so never negative either. a negative result means an arithmetic slip
- can be any size above 1 or below it. no upper limit of 1, it is not a probability
- 0 only when one value has all the probability

## Cars in line at a drive-through. Figure `cars`
- $X$ = number of cars in line when a customer arrives at a fast-food drive-through at lunch hour. probabilities from past records
- wanted: mean, variance, standard deviation
- working in a table, a column per product: fewer slips than one long line
- first table:

| $x$ | $f(x)$ | $x\,f(x)$ |
| --- | --- | --- |
| 0 | 0.10 | 0 |
| 1 | 0.30 | 0.30 |
| 2 | 0.40 | 0.80 |
| 3 | 0.15 | 0.45 |
| 4 | 0.05 | 0.20 |
| total | 1.00 | 1.75 |

- $E(X) = 1.75$ cars. `cars`: bars, balance point at 1.75
- meaning: average number of cars in line over many arrivals. no arrival finds 1.75 cars, and none needs to
- second table, for $E(X^2)$:

| $x^2$ | $f(x)$ | $x^2 f(x)$ |
| --- | --- | --- |
| 0 | 0.10 | 0 |
| 1 | 0.30 | 0.30 |
| 4 | 0.40 | 1.60 |
| 9 | 0.15 | 1.35 |
| 16 | 0.05 | 0.80 |
| total | 1.00 | 4.05 |

- $V(X) = 4.05 - 1.75^2 = 4.05 - 3.0625 = 0.9875$
- SD $= \sqrt{0.9875} \approx 0.994$ cars. a typical arrival finds about one car more or fewer than 1.75
- check by the definition, $(x - 1.75)^2 f(x)$ for 0 to 4: 0.30625, 0.16875, 0.025, 0.234375, 0.253125. total 0.9875, same

## Rules for the variance. Figures `shift`, `twodice`
- question for the reader, before `shift`: the cars variable $X$, then $X + 3$, then $2X$. which have the same spread?
- `shift`: the three on one axis. $X$: mean 1.75, SD 0.99. $X + 3$: mean 4.75, SD 0.99, bars moved together. $2X$: mean 3.5, SD 1.99, bars twice as far apart
- constant: $V(b) = 0$. its mean is $b$, so every distance is $b - b = 0$
- multiplier and shift: $V(aX + b) = a^2 V(X)$. shift drops out. reason: mean becomes $a\mu + b$, so

$$
(aX + b) - (a\mu + b) = a(X - \mu)
$$

  - squared: $a^2 (X - \mu)^2$, and the constant $a^2$ comes out of $E$
- standard deviation of $aX + b$: $|a|$ times the SD of $X$. root of $a^2$ is $|a|$, never negative: SD of $-2X$ is twice SD of $X$
- cars: $V(2X) = 4 \times 0.9875 = 3.95$, SD $\approx 1.99$
- $V(X + b)$ is not $V(X) + b$. the shift changes the mean only
- two variables: $V(aX + bY) = a^2 V(X) + b^2 V(Y)$ when $X$ and $Y$ are independent. $b$ here multiplies $Y$, not a shift
- with $a = b = 1$: $V(X + Y) = V(X) + V(Y)$ when independent. unlike the $E$ rule, which needs no independence
- with $a = 1$, $b = -1$: $V(X - Y) = V(X) + V(Y)$ when independent. $(-1)^2 = 1$: a minus sign still adds. two dice: sum and difference both have $V = \frac{35}{6}$
- variances add, standard deviations do not
- deeper, why independence: multiplying out $(X + Y - \mu_X - \mu_Y)^2$ leaves a middle term $2(E(XY) - \mu_X \mu_Y)$, 0 by the product rule when independent. not independent, $Y = -X$: $X + Y$ is always 0, variance 0, not $2V(X)$
- question for the reader, before `twodice`: one die doubled, or two dice added. both average 7. same spread?
- one die: $E(X^2) = \frac{91}{6}$, $V(X) = \frac{91}{6} - 3.5^2 = \frac{35}{12} \approx 2.917$
- doubled: $V(2X) = 4 \times \frac{35}{12} = \frac{35}{3} \approx 11.67$, SD $\approx 3.42$
- added: $V(X + Y) = \frac{35}{12} + \frac{35}{12} = \frac{35}{6} \approx 5.83$, SD $\approx 2.42$
- `twodice`: both distributions on one scale. doubled: six equal bars at 2, 4, ..., 12. added: peak at 7
- reason: doubling repeats one die's luck, high stays high. with two dice, a high one is often paired with a middling or low one
- $2X$ is one roll counted twice, $X + Y$ two separate rolls. $X + X$ is not a sum of independent variables
- deeper: average of two independent dice, $a = b = \frac12$: $V = \frac14 \cdot \frac{35}{12} + \frac14 \cdot \frac{35}{12} = \frac{35}{24} \approx 1.46$, half of one die's. averaging independent values cuts the variance

## Three worked problems
### Errors, probabilities with an unknown k
- $X$ = number of errors. $P(X = 0, 1, 2, 3) = k, 2k, 3k, 4k$. find $k$, $E(X)$, its meaning, $V(2X + 3)$
- probabilities add to 1: $10k = 1$, $k = 0.1$. so 0.1, 0.2, 0.3, 0.4, none negative
- $E(X) = 0 + 0.2 + 0.6 + 1.2 = 2$: 2 errors on average over many cases
- $E(X^2) = 0 + 0.2 + 1.2 + 3.6 = 5$
- $V(X) = 5 - 2^2 = 1$
- $V(2X + 3) = 2^2 \times 1 = 4$. the 3 drops out

### Negative values
- values $-2, -1, 1, 2$ with 0.20, 0.40, 0.25, 0.15. valid distribution? $E$, $V$, $P(X > -1)$
- valid: probabilities not negative, add to 1. the values themselves may be negative
- $E(X) = -0.40 - 0.40 + 0.25 + 0.30 = -0.25$
- $E(X^2) = 0.80 + 0.40 + 0.25 + 0.60 = 2.05$. squares of negative values are positive
- $V(X) = 2.05 - (-0.25)^2 = 2.05 - 0.0625 = 1.9875$
- $P(X > -1) = 0.25 + 0.15 = 0.40$. $-1$ itself is left out

### A formula with k
- $p(x) = \frac{k(x + 1)}{4}$ for $x = -1, 0, 1, 2$. $p(x)$: another way to write $f(x)$
- four values: $0, \frac{k}{4}, \frac{2k}{4}, \frac{3k}{4}$. total $\frac{6k}{4} = 1$, $k = \frac23$
- probabilities: $0, \frac16, \frac13, \frac12$
- $E(X) = 0 + 0 + \frac13 + 1 = \frac43$
- $E(X^2) = 0 + 0 + \frac13 + 2 = \frac73$
- $V(X) = \frac73 - \frac{16}{9} = \frac59$
- $P(-1 < X < 2) = p(0) + p(1) = \frac16 + \frac13 = \frac12$. both ends left out

## Figures, in order
- `game`: 6 by 6 grid of the two dice, gain in each cell, counts 6, 5, 2, 23 below
- `spread`: dice game and coin game, same mean 0, SD 1.72 and 5
- `cars`: five bars, balance point 1.75
- `shift`: $X$, $X + 3$, $2X$ on one axis. in this figure and in `spread` and `twodice`: ring = mean, line with end ticks = one SD each side
- `twodice`: one die doubled above two dice added, both mean 7

## Symbols
- $X$, $Y$: random variables. $x$: one value of $X$
- $f(x)$ or $p(x)$: "f of x", probability that $X = x$
- $E(X)$ or $\mu$: "expected value of X", "mu". mean of the distribution
- $E(X^2)$: "expected value of X squared". mean of the squares
- $V(X)$ or $\sigma^2$: "variance of X", "sigma squared"
- $\sigma$ or SD: "sigma", standard deviation, root of the variance
- $a$, $b$, $k$: constants. $k$ one to be found
- $\lvert a \rvert$: "absolute value of a", $a$ without its sign

## To remember
- fair game: expected gain 0. choose the gain as the random variable
- $E(aX + b) = aE(X) + b$. $E(X + Y) = E(X) + E(Y)$ always. $E(XY) = E(X)E(Y)$ when independent. no rule for a quotient
- $V(X) = E(X^2) - \mu^2$. never negative. SD is its root, in the unit of $X$
- $V(b) = 0$. $V(aX + b) = a^2 V(X)$. SD multiplied by $|a|$
- $V(aX + bY) = a^2 V(X) + b^2 V(Y)$ when independent. a minus sign still adds
- $2X$ is not $X + Y$: same mean for two dice, twice the variance

## Test yourself
1. $f(x) = kx^2$ for $x = -1, 0, 1$. find $k$, $E(X)$, $V(X)$ -> $k + 0 + k = 1$, $k = \frac12$. $E = -\frac12 + 0 + \frac12 = 0$. $E(X^2) = \frac12 + \frac12 = 1$, $V = 1 - 0 = 1$
2. $f(x) = kx$ for $x = 1, 2, 3, 4, 5$. find $k$, the probability that $X$ is prime, and $P(\frac12 < X < \frac52)$ -> $15k = 1$, $k = \frac{1}{15}$. primes 2, 3, 5 (1 is not prime): $\frac{2 + 3 + 5}{15} = \frac23$. values between: 1 and 2, $\frac{1 + 2}{15} = \frac15$
3. values 0, 1, 2, 3 with $0.1, 2c, 0.3, c$. find $c$, $E(X)$, $V(X)$, $E(2X - 3)$ -> $0.4 + 3c = 1$, $c = 0.2$. so 0.1, 0.4, 0.3, 0.2. $E = 0.4 + 0.6 + 0.6 = 1.6$. $E(X^2) = 0.4 + 1.2 + 1.8 = 3.4$. $V = 3.4 - 2.56 = 0.84$. $E(2X - 3) = 3.2 - 3 = 0.2$
4. $E(X) = 10$, $V(X) = 4$, $Y = 3X - 5$. mean, variance, SD of $Y$ -> $30 - 5 = 25$. $9 \times 4 = 36$, the 5 drops out. SD $6 = 3 \times 2$
5. values 0 to 7 with $0, k, 2k, 2k, 3k, k^2, 2k^2, 7k^2 + k$. find $k$, $P(X < 6)$, $P(X \ge 6)$, $P(0 < X < 5)$ -> total $10k^2 + 9k = 1$, so $(10k - 1)(k + 1) = 0$, $k = 0.1$ or $-1$. $-1$ refused: a probability would be negative. probabilities 0, 0.1, 0.2, 0.2, 0.3, 0.01, 0.02, 0.17. $P(X < 6) = 0.81$. $P(X \ge 6) = 1 - 0.81 = 0.19$. $P(0 < X < 5) = 0.1 + 0.2 + 0.2 + 0.3 = 0.8$
6. ten items, 3 defective. four drawn without replacement, $X$ = number defective. distribution, $P(X \le 1)$, $P(0 < X \le 2)$, $E(X)$ (link draws without replacement) -> multiply along one order, then times the number of orders:
   - $P(0) = \frac{7 \cdot 6 \cdot 5 \cdot 4}{10 \cdot 9 \cdot 8 \cdot 7} = \frac16$
   - $P(1) = 4 \times \frac{3 \cdot 7 \cdot 6 \cdot 5}{5040} = \frac12$. 4 places for the one defective
   - $P(2) = 6 \times \frac{3 \cdot 2 \cdot 7 \cdot 6}{5040} = \frac{3}{10}$. 6 ways to place two among four
   - $P(3) = 4 \times \frac{3 \cdot 2 \cdot 1 \cdot 7}{5040} = \frac{1}{30}$. 4 places for the one good item
   - $10 \cdot 9 \cdot 8 \cdot 7 = 5040$ in every denominator. the four add to 1. 4 defective impossible, only 3 exist
   - $P(X \le 1) = \frac16 + \frac12 = \frac23$. $P(0 < X \le 2) = \frac12 + \frac{3}{10} = \frac45$
   - $E(X) = \frac12 + \frac{6}{10} + \frac{3}{30} = 1.2$. check by the sum rule: each draw is defective with probability 0.3, four draws, $4 \times 0.3 = 1.2$. draws not independent, and the rule does not ask for it
7. find the error: "$X$ and $Y$ are independent, $V(X) = 9$ and $V(Y) = 4$, so $V(X - Y) = 9 - 4 = 5$." and what is the SD of $X - Y$? -> minus sign is squared: $V = 9 + 4 = 13$. SD $\sqrt{13} \approx 3.61$, not $3 - 2$ or $3 + 2$
