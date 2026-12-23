# Facts for "The cumulative distribution function"

Fragments on purpose: facts only, no wording to reuse. All numbers exact unless marked with ≈.

## Links (full addresses, use each once or more)
- random variable, capital $X$ and small $x$, the sum of two dice: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/
- probability function (pmf), its two conditions, expected value: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/
- the addition rule, probabilities of events that share no outcome add: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/
- the median: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/
- draws without replacement, multiplying along the draws: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/
- named without a link, posts of this week: variance of a random variable (the post before this one), continuous random variables (the next one)

## What problem this solves
- many questions ask for a range, not one value: a sum of at most 5, at most two failures, a response within 200 ms
- pmf $f(x) = P(X = x)$ (link): one value at a time. each range question means adding its terms again
- running totals, computed once: any range question becomes one subtraction
- software comparison: prefix sums of an array. `prefix[b] - prefix[a]` gives the sum of the elements after `a` up to `b`, no loop. where the comparison stops: an array has positions only at whole numbers, the function here has a value at every real number
- "95% of requests finish within 200 ms" is one value of such a function: 0.95 at 200 (made-up numbers). time is continuous, next post; the definition is the same

## Definition
- **cumulative distribution function**, CDF, also called the distribution function:

$$
F(x) = P(X \le x)
$$

- capital $F$ for the running total, small $f$ for the pmf. two different functions
- "at most $x$": $x$ itself is included
- defined for every real $x$, also numbers $X$ never takes
- same definition for discrete and continuous variables. in this post: discrete
- discrete: add $f$ over every value that is at most $x$. allowed because the events $X = x_1$, $X = x_2$, ... share no outcome (addition rule, link)
- values in increasing order $x_1 < x_2 < \dots < x_n$, probabilities $f_1, f_2, \dots, f_n$:

$$
\begin{aligned}
F(x_1) &= f_1 \\
F(x_2) &= f_1 + f_2 \\
F(x_3) &= f_1 + f_2 + f_3
\end{aligned}
$$

- question for the reader: what is $F(x_n)$? -> 1, the total of all the probabilities
- each new total: the total before plus one new probability. no need to add from the start

## Two dice, added up. Figure `stairs`
- $X$ = sum of two fair dice. 36 equally likely pairs, sum 1 impossible

| $x$ | $f(x)$ | $F(x)$ |
| --- | --- | --- |
| 2 | $1/36$ | $1/36$ |
| 3 | $2/36$ | $3/36$ |
| 4 | $3/36$ | $6/36$ |
| 5 | $4/36$ | $10/36$ |
| 6 | $5/36$ | $15/36$ |
| 7 | $6/36$ | $21/36$ |
| 8 | $5/36$ | $26/36$ |
| 9 | $4/36$ | $30/36$ |
| 10 | $3/36$ | $33/36$ |
| 11 | $2/36$ | $35/36$ |
| 12 | $1/36$ | $36/36 = 1$ |

- first rows: $F(2) = \frac{1}{36}$. $F(3) = \frac{1 + 2}{36} = \frac{3}{36}$. $F(4) = \frac{3 + 3}{36} = \frac{6}{36}$
- $F(1) = 0$: no sum is 1 or less
- fractions left over 36, not reduced: subtraction stays easy
- question for the reader, before `stairs`: at which sum does $F$ climb the most?
- `stairs`: bars of $f$ above, staircase of $F$ below, both on one vertical scale. at 7 the staircase climbs from $\frac{15}{36}$ to $\frac{21}{36}$, a step of $\frac{6}{36}$, exactly the height of the bar at 7
- answer: at 7, the tallest bar. steep where values are likely, shallow where they are rare

## Between the values. Figure `zoom`
- question for the reader, before `zoom`: no two dice add to 3.7. does $F(3.7)$ have a value?
- yes: $P(X \le 3.7)$ = probability of a sum of 2 or 3 = $\frac{3}{36}$, same as $F(3)$
- $f(3.7) = 0$, but $F(3.7)$ is not 0
- flat from 3 up to, not including, 4. at 4 it jumps to $\frac{6}{36}$
- `zoom`: staircase from 2 to 5. filled dot = the value at that point, hollow dot = a height that belongs to the flat part before it, not to that point
- at a step, $F$ takes the upper height, because $\le$ counts the value itself: $F(4) = \frac{6}{36}$. the lower height is $P(X < 4) = \frac{3}{36}$
- far left: $F(0) = F(-5) = 0$. far right: $F(20) = 1$

## What every CDF does
- between 0 and 1: it is a probability
- never falls: for $a < b$, $F(b)$ counts everything $F(a)$ counts, and possibly more. it may stay flat
- goes to 0 on the far left, to 1 on the far right. true of every random variable
- finite list of values: exactly 0 below the smallest, exactly 1 from the largest on. with an endless list of values, or a continuous variable, it may only get closer and closer to 1
- discrete variable: staircase. step at $x$ has height $P(X = x)$. flat between neighbouring values
- continuous variable: climbs with no jumps, next post
- use as a check: a total that falls means a negative probability, a last total that is not 1 means a slip in adding
- deeper: at a jump the upper height is taken, called continuous from the right. these properties together (never falls, limits 0 and 1, continuous from the right) are enough: every such function is the CDF of some random variable
- deeper: median read off the staircase (link median). smallest $x$ with $F(x) \ge \frac12$. two dice: $F(6) = \frac{15}{36} < \frac12$, $F(7) = \frac{21}{36} \ge \frac12$, so 7

## Reading probabilities off it. Figure `interval`
- true for every random variable, $a < b$ in the first:
  - $P(a < X \le b) = F(b) - F(a)$
  - $P(X > a) = 1 - F(a)$
  - $P(X = x)$ = height of the step at $x$, 0 where there is no step
- reason for the first: "at most $b$" splits into "at most $a$" and "above $a$, at most $b$". no overlap, so $F(b) = F(a) + P(a < X \le b)$
- reason for the second: "at most $a$" and "more than $a$" cover everything once, so they add to 1
- question for the reader, before `interval`: which sums does $F(8) - F(4)$ count? is 4 one of them?
- `interval`: the steps at 5, 6, 7, 8 marked. height climbed $\frac{26}{36} - \frac{6}{36} = \frac{20}{36}$. 4 is out, 8 is in
- check from the bars: $\frac{4 + 5 + 6 + 5}{36} = \frac{20}{36}$
- 4 is out because $F(4)$ already contains the probability of 4, and it is subtracted

### Which end is counted
- care with $<$ and $\le$: for a discrete variable they can differ, by the step at that value
- general: $P(X < a) = F(a) - P(X = a)$
- when $X$ takes only whole numbers and $a$ is whole: "less than $a$" is "at most $a - 1$", so $P(X < a) = F(a - 1)$. not for a variable with values such as 0.5
- method: write out the values wanted, then use $F$ at the last one wanted minus $F$ at the value just before the first one wanted
- two dice, all with whole numbers:

| Wanted | From $F$ | Value |
| --- | --- | --- |
| $5 \le X \le 8$ | $F(8) - F(4)$ | $20/36$ |
| $5 < X \le 8$ | $F(8) - F(5)$ | $16/36$ |
| $5 \le X < 8$ | $F(7) - F(4)$ | $15/36$ |
| $5 < X < 8$ | $F(7) - F(5)$ | $11/36$ |
| $X \ge 9$ | $1 - F(8)$ | $10/36$ |
| $X > 9$ | $1 - F(9)$ | $6/36$ |

- $P(5 \le X \le 8)$ needs $F(4)$, not $F(5)$: 5 is wanted, so it must not be subtracted
- $P(X = 7) = F(7) - F(6) = \frac{21 - 15}{36} = \frac{6}{36}$: from $F$ back to the pmf, by subtraction. so $F$ and $f$ hold the same information, each gives the other

## Two patients out of four. Figure `patients`
- four patients. A and C diabetic, B and D not. two picked at random for a study, every pair equally likely. $X$ = number of diabetic patients picked
- wanted: pmf, CDF, mean, variance
- possible values: 0, 1, 2
- question for the reader, before `patients`: list the pairs. order does not matter, AB and BA are one pair
- six pairs: AB, AC, AD, BC, BD, CD
- `patients`: the pairs stacked over their count
  - 0 diabetic: BD, one pair
  - 1 diabetic: AB, AD, BC, CD, four pairs
  - 2 diabetic: AC, one pair

| $x$ | $f(x)$ | $F(x)$ |
| --- | --- | --- |
| 0 | $1/6$ | $1/6$ |
| 1 | $4/6$ | $5/6$ |
| 2 | $1/6$ | 1 |

- check of $f(0)$ by multiplying along the draws (link): first not diabetic $\frac24$, then $\frac13$, product $\frac16$
- $F(1) = \frac56$: probability of at most one diabetic patient
- $E(X) = 0 + \frac46 + \frac26 = 1$
- variance reminder: $V(X) = E(X^2) - \mu^2$, average squared distance from the mean $\mu = E(X)$ (the post before)
- $E(X^2) = 0 + 1 \times \frac46 + 4 \times \frac16 = \frac86 = \frac43$
- $V(X) = \frac43 - 1^2 = \frac13$
- mean and variance come from $f$, not from $F$: never weight the values by the running totals

## Find k first
- $X$ takes 0, 1, 2, 3, 4 with probabilities $k, 2k, 3k, 2k, k$. what $X$ counts is not given
- wanted: $k$, $P(X < 3)$, $P(0 < X < 4)$, the CDF, mean, variance
- probabilities add to 1: $9k = 1$, $k = \frac19$. positive, so no probability is negative
- pmf: $\frac19, \frac29, \frac39, \frac29, \frac19$
- CDF at 0, 1, 2, 3, 4: $\frac19, \frac39, \frac69, \frac89, 1$
- $P(X < 3) = F(2) = \frac69 = \frac23$. 3 is not counted. $P(X \le 3)$ would add $\frac29$: $\frac89$
- $P(0 < X < 4)$: values 1, 2, 3. $F(3) - F(0) = \frac89 - \frac19 = \frac79$. same as $2k + 3k + 2k = 7k$
- $E(X) = 0 + 2k + 6k + 6k + 4k = 18k = 2$. the pmf is symmetric about 2, so the mean had to be 2
- $E(X^2) = 0 + 2k + 12k + 18k + 16k = 48k = \frac{16}{3}$
- $V(X) = \frac{16}{3} - 2^2 = \frac43$, SD (its root) $\approx 1.155$

## Figures, in order
- `stairs`: bars and staircase of the two dice sum, step at 7 marked
- `zoom`: staircase from 2 to 5, $F(3.7)$ marked with a ring
- `interval`: height climbed from 4 to 8
- `patients`: six pairs by number of diabetic patients

## Symbols
- $X$: random variable. $x$: any real number at which $F$ is read, or one value of $X$ in $f(x)$
- $f(x)$: "f of x", probability that $X = x$
- $F(x)$: "capital F of x", probability that $X$ is at most $x$
- $a$, $b$: two numbers, ends of a range
- $E(X)$ or $\mu$: "expected value of X", "mu", the mean
- $V(X)$: "variance of X"
- $k$: constant to be found

## To remember
- $F(x) = P(X \le x)$, for every real $x$, $x$ itself included
- running total of the pmf. never falls, from 0 to 1. a staircase when $X$ is discrete, step at $x$ = $P(X = x)$
- $P(a < X \le b) = F(b) - F(a)$. $a$ is out, $b$ is in. $P(X > a) = 1 - F(a)$
- $<$ and $\le$ differ by one step. write out the values wanted before subtracting
- subtract neighbouring totals to get the pmf back

## Test yourself
1. $X$ takes 0, 1, 2, 3, with $F = 0.2, 0.5, 0.9, 1$. find the pmf, $P(X \ge 2)$, $P(1 \le X \le 2)$, $E(X)$ -> subtract neighbours: 0.2, 0.3, 0.4, 0.1. $P(X \ge 2) = 1 - F(1) = 0.5$. $P(1 \le X \le 2) = F(2) - F(0) = 0.7$. $E = 0.3 + 0.8 + 0.3 = 1.4$
2. two dice, from the table of $F$: $P(X < 4)$, $P(4 \le X \le 10)$, $F(10.5)$, $F(1)$, $F(20)$ -> $F(3) = \frac{3}{36}$. $F(10) - F(3) = \frac{30}{36}$. $F(10.5) = F(10) = \frac{33}{36}$. 0. 1
3. $X$ takes only 1, 2, 3. which can be the values of $F$ there: (a) 0.3, 0.7, 1 (b) 0.4, 0.3, 1 (c) 0.2, 0.6, 0.9 -> only (a), pmf 0.3, 0.4, 0.3. (b) falls from 0.4 to 0.3, would need $f(2) = -0.1$. (c) ends at 0.9, must reach 1 at the largest value
4. find the error: "two dice, $P(3 \le X \le 6) = F(6) - F(3) = \frac{15 - 3}{36} = \frac{12}{36}$" -> 3 is wanted but was subtracted. $F(6) - F(2) = \frac{15 - 1}{36} = \frac{14}{36}$. check: $2 + 3 + 4 + 5 = 14$
5. $X$ takes only 1, 2, 3, with $F(1) = k$, $F(2) = 3k$, $F(3) = 6k$. find $k$, the pmf, $E(X)$, $V(X)$ -> last value of $F$ is 1, so $k = \frac16$. do not add the three $F$ values: only the pmf adds to 1. pmf $\frac16, \frac26, \frac36$. $E = \frac{1 + 4 + 9}{6} = \frac73$. $E(X^2) = \frac{1 + 8 + 27}{6} = 6$. $V = 6 - \frac{49}{9} = \frac59$
6. five patients, A and C diabetic, B, D, E not. three picked at random, $X$ = number diabetic. pmf, CDF, $E(X)$, $V(X)$ -> 10 groups of three, each named by the two left out. 0 diabetic: BDE, 1 group. 2 diabetic: A, C and one of three others, 3 groups. the other 6 have 1. pmf 0.1, 0.6, 0.3. CDF 0.1, 0.7, 1. $E = 0.6 + 0.6 = 1.2$. $E(X^2) = 0.6 + 1.2 = 1.8$. $V = 1.8 - 1.44 = 0.36$
7. from memory: sketch the CDF of one fair coin, $X$ = 0 for tails, 1 for heads. what is $F(0.5)$? -> 0 to the left of 0, step of $\frac12$ at 0, flat at $\frac12$ up to 1, step of $\frac12$ at 1, then 1. $F(0.5) = \frac12$
