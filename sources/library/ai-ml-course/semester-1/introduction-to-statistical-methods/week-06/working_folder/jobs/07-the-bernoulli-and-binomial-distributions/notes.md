# Facts for "The Bernoulli and binomial distributions"

Fragments on purpose: facts only, no wording to reuse. All numbers exact unless marked with ≈.

## Links (full addresses, use each once or more)
- why the number of strings with $x$ successes is $\binom{n}{x}$, positions of heads and tails: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/09-counting-permutations-and-combinations/#arrangements-of-heads-and-tails (the one link to a heading, keep it whole)
- pmf and its two conditions, expected value, Bernoulli named the first time: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/
- random variable, discrete: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/
- sum rule for $E$, variance of a sum of independent variables, $V(X) = E(X^2) - \mu^2$: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/
- CDF, $F(x) = P(X \le x)$, "less than" against "at most": /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/02-the-cumulative-distribution-function/
- independent random variables: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/04-joint-and-marginal-distributions/
- mutually exclusive outcomes: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-experiments-sample-spaces-and-events/
- complement rule: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/
- independent events, multiply the chances: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/
- draws with and without replacement: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/06-independent-events-worked-examples/
- a yes or no label as a Bernoulli variable, in a neuron's loss: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/

## What problem this solves
- building a probability table from nothing for every problem: slow
- many situations share one pattern. pattern recognised: formula, mean and variance already known. a **named distribution**
- the job each time: decide which one fits, find its numbers
- two here: one yes or no trial, and a count of successes in a fixed number of such trials

## One trial, two outcomes: Bernoulli
- **Bernoulli trial**: one random experiment with two outcomes, called **success** and **failure**. success = the outcome being counted, not a good thing: a defective part can be the success
- examples: one coin toss, one email spam or not, any yes or no question
- success and failure in one trial: mutually exclusive (link), they cannot both happen. not independent (for $0 < p < 1$)
- $X = 1$ for success, with probability $p$. $X = 0$ for failure, with probability $q = 1 - p$. $0 \le p \le 1$. **Bernoulli distribution**

| $x$ | $f(x)$ |
| --- | --- |
| 1 | $p$ |
| 0 | $q$ |

- same table in one line, for $x = 0, 1$, and 0 for any other $x$:

$$
f(x) = p^x q^{1 - x}
$$

- check: $x = 1$: $p^1 q^0 = p$. $x = 0$: $p^0 q^1 = q$. the exponents switch one factor off (taking $0^0$ as 1 when $p$ is 0 or 1)
- uses: a product passes a check or not, a yes or no survey answer, an investment succeeds or not, a customer responds to a campaign or not. the label of a yes or no classifier (link)

### Mean and variance. Figure `pq`
- $E(X) = 0 \cdot q + 1 \cdot p = p$
- $0^2 = 0$, $1^2 = 1$: squaring changes nothing, so $E(X^2) = p$ too

$$
\begin{aligned}
V(X) &= E(X^2) - \mu^2 \\
&= p - p^2 = p(1 - p) = pq
\end{aligned}
$$

- question for the reader, before `pq`: for which $p$ is one trial hardest to predict?
- `pq`: $pq$ against $p$. 0 at both ends, outcome certain. largest at $p = 0.5$, 0.25. same height at 0.1 and 0.9: 0.09
- why the top is at 0.5: $pq = \frac14 - \left(p - \frac12\right)^2$, a square is never negative

## Three trials, by hand. Figure `eight`
- at a restaurant, each customer asks for water with probability 0.6, independently. 3 customers. $X$ = how many ask
- 8 strings of yes and no ($2^3$). not equally likely, since $p$ is not 0.5
- independent trials: multiply along a string (link). one yes, two no, in that order: $0.6 \times 0.4 \times 0.4 = 0.096$. the other two orders: same factors, also 0.096
- question for the reader, before `eight`: what is the chance of exactly 1 success?
- 3 strings, none can happen together: add. $3 \times 0.096 = 0.288$

| $x$ | strings × each | $f(x)$ |
| --- | --- | --- |
| 0 | $1 \times .064$ | .064 |
| 1 | $3 \times .096$ | .288 |
| 2 | $3 \times .144$ | .432 |
| 3 | $1 \times .216$ | .216 |

- total 1
- `eight`: filled square = success, empty = failure. one column for each number of successes. number of strings, chance of each, chance together
- factor in front: how many strings. powers: chance of one string

## The binomial formula
- $n$ trials, $X$ = number of successes, for $x = 0, 1, \dots, n$, and 0 for other $x$:

$$
P(X = x) = \binom{n}{x} p^x q^{n - x}
$$

- **binomial distribution**, with $n$ and $p$ as its two numbers
- $x$ successes give $p^x$, the $n - x$ failures give $q^{n - x}$. $\binom{n}{x}$: number of ways to place $x$ successes in $n$ positions (link to the heading on heads and tails)
- $\binom{n}{x} = \frac{n!}{x!\,(n - x)!}$
- $x$ stops at $n$: no more successes than trials
- check on each term: the two exponents add to $n$
- slip: leaving out $\binom{n}{x}$. gives the chance of one particular string only
- all terms add to 1. binomial theorem, the expansion of $(p + q)^n$, whose terms are exactly these. $(p + q)^n = 1^n = 1$. source of the name
- $n = 1$: $\binom11 p = p$ and $\binom10 q = q$. exactly Bernoulli. Bernoulli = binomial with $n = 1$

### Shape for three values of p. Figure `shapes`
- `shapes`: $n = 10$, $p$ = 0.1, 0.5, 0.9, same scale. ring = mean, 1, 5, 9
- $p = 0.5$: symmetric about 5. $p = 0.1$: crowded at the low end, tail to the right. $p = 0.9$: mirror image of 0.1
- why a mirror: counting failures in place of successes swaps $p$ and $q$. $x$ successes = $n - x$ failures
- values too small to see are still above 0: at $p = 0.1$, ten successes has probability $10^{-10}$

## When it applies: four conditions
1. number of trials $n$ fixed before starting
2. each trial has two outcomes, success or failure
3. same $p$ in every trial
4. trials independent: one result tells nothing about another
- all four needed. a fixed count of trials alone is not enough

### Three cases to judge
- question for the reader: does each fit?
- (a) 100 trains due at a platform in a day, on time or not. $n$ known, two outcomes. but one late train often delays the next: independence doubtful, and rush hour may have another $p$. binomial only if the trains are taken as independent with one $p$: an assumption to state
- (b) cars arriving at a fuel station in an hour. no fixed $n$, no list of trials. not binomial. a count like this often suits the Poisson distribution, a later post (no link)
- (c) items drawn from a box without replacement: next

### Drawing without replacement
- each draw changes what is left (link). draws not independent: the chance of a defective item depends on what came before
- 10 items, 3 defective, draw 4: exactly 1 defective: 0.5 exactly. binomial with $n = 4$, $p = 0.3$: 0.4116. too far off
- same share, 1000 items, 300 defective, draw 4: ≈ 0.4123. binomial 0.4116. nearly the same
- so: small sample from a large group, binomial is close enough. a common rule of thumb: sample at most 10% of the group, or 5% to be stricter. with replacement: binomial exactly

## Mean and variance
- write $X = Y_1 + Y_2 + \dots + Y_n$. $Y_i$ = 1 if trial $i$ is a success, else 0. each Bernoulli: mean $p$, variance $pq$
- means add, always (link). variances add because the trials are independent (link):

$$
\begin{aligned}
E(X) &= p + p + \dots + p = np \\
V(X) &= pq + pq + \dots + pq = npq
\end{aligned}
$$

- $\sigma = \sqrt{npq}$
- summing $x\,P(X = x)$ from the formula gives the same, with much more algebra
- $n = 1$: $p$ and $pq$ again
- $npq < np$ whenever $p > 0$, since $q < 1$. a variance above the mean cannot be binomial
- the mean need not be a whole number, so need not be a possible value

## Water with the meal, ten customers. Figure `water`
- 3 of every 5 customers ask for water. 10 customers, independent. $n = 10$, $p = 0.6$, $q = 0.4$
- first step in every problem: name the success, write $n$, $p$, $q$. second: turn the words into a statement about $X$

| words | about $X$ | chance |
| --- | --- | --- |
| exactly 6 | $X = 6$ | 0.2508 |
| less than 9 | $X \le 8$ | 0.9536 |
| none | $X = 0$ | 0.0001 |
| at most 2 | $X \le 2$ | 0.0123 |
| at least 3 | $X \ge 3$ | 0.9877 |

- exactly 6: $\binom{10}{6} = 210$

$$
\begin{aligned}
P(X = 6) &= 210 \times 0.6^6 \times 0.4^4 \\
&\approx 0.2508
\end{aligned}
$$

- less than 9: 9 terms. the complement (link) has 2: $P(X = 9) = 10 \times 0.6^9 \times 0.4 \approx 0.0403$, $P(X = 10) = 0.6^{10} \approx 0.0060$. $1 - 0.0464 = 0.9536$ (the two before rounding: 0.040311, 0.006047)
- none: $0.4^{10} \approx 0.0001$
- at most 2: $0.0001 + 0.0016 + 0.0106 = 0.0123$
- question for the reader, before `water`: at least 3, 8 terms. which shorter list gives it?
- at least 3: everything except at most 2. $1 - 0.0123 = 0.9877$
- `water`: bars 0 to 2 and bars 3 to 10, two groups that make 1. tallest bar 6, also the mean $np = 6$
- $V(X) = 10 \times 0.6 \times 0.4 = 2.4$, SD ≈ 1.549
- slip: complement of "at least 3" is "at most 2", not "at most 3". for whole numbers: $P(X \ge k) = 1 - P(X \le k - 1)$
- "more than 3" = $X \ge 4$. "less than 9" = $X \le 8$. $<$ and $\le$ differ for a count (link CDF)
- a range from the CDF: $P(4 \le X \le 7) = F(7) - F(3) \approx 0.7779$
- the same in Python:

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
- 3 or fewer heads. $p = q = 0.5$: every string has chance $0.5^{10} = \frac{1}{1024}$. only the counting is left
- $1 + 10 + 45 + 120 = 176$. $\frac{176}{1024} = \frac{11}{64} \approx 0.1719$

### A biased coin
- heads with probability 0.3, 15 tosses, exactly 6 heads. $\binom{15}{6} = 5005$

$$
\begin{aligned}
P(X = 6) &= 5005 \times 0.3^6 \times 0.7^9 \\
&\approx 0.1472
\end{aligned}
$$

- strings not equally likely: dividing 5005 by $2^{15}$ would be wrong

### Find p first: the product of two dice
- pair of fair dice rolled 5 times. success: product 6. at least 4 successes
- one trial = one roll of the pair. $n = 5$, not 10
- pairs with product 6: (1, 6), (2, 3), (3, 2), (6, 1). 4 of 36, $p = \frac19$, $q = \frac89$

$$
\begin{aligned}
P(X \ge 4) &= 5\left(\tfrac19\right)^4 \tfrac89 + \left(\tfrac19\right)^5 \\
&= \frac{40 + 1}{59049} \approx 0.000694
\end{aligned}
$$

### Guessing a test
- 5 questions, 4 choices each, one right, all guessed independently. $n = 5$, $p = \frac14$, $q = \frac34$
- exactly 3: $10 \times \left(\frac14\right)^3 \times \left(\frac34\right)^2 = \frac{45}{512} \approx 0.0879$
- at most 3: $1 - P(4) - P(5) = 1 - \frac{15 + 1}{1024} = \frac{63}{64} \approx 0.9844$
- at least 1: $1 - \left(\frac34\right)^5 = \frac{781}{1024} \approx 0.7627$
- mean $\frac54$, variance $\frac{15}{16}$

### The given chance is for the other outcome
- a courier delivers on time with probability 0.85. 6 parcels, independent. exactly one late, at least one late
- counted: late parcels. success = late, $p = 1 - 0.85 = 0.15$
- exactly one: $6 \times 0.15 \times 0.85^5 \approx 0.3993$
- at least one: $1 - 0.85^6 \approx 0.6229$
- slip: using 0.85 as $p$ while counting late ones

### How many tries are enough
- each shot hits with probability 0.2, independent. fewest shots so that at least one hit has probability above $\frac23$
- $P(X \ge 1) = 1 - 0.8^n > \frac23$, so $0.8^n < \frac13$
- 4 shots: $1 - 0.8^4 = 0.5904$, too few. 5 shots: $1 - 0.8^5 \approx 0.6723$. answer 5
- by logarithm: $n > \frac{\ln(1/3)}{\ln 0.8} \approx 4.92$. round up. ($\ln 0.8$ is negative, so the inequality turns round when dividing)
- not $5 \times 0.2 = 1$, certain: chances of hits do not add, two shots can both hit

## Finding n and p from the mean and variance
- given $np$ and $npq$. divide, $np > 0$:

$$
\frac{npq}{np} = q
$$

- then $p = 1 - q$, $n = \frac{\text{mean}}{p}$
- given the SD: square it first
- example: mean 6, SD $\sqrt{1.5} \approx 1.225$. variance 1.5. $q = \frac{1.5}{6} = \frac14$, $p = \frac34$, $n = 6 \div \frac34 = 8$. for $x = 0, \dots, 8$:

$$
P(X = x) = \binom{8}{x}\left(\tfrac34\right)^x\left(\tfrac14\right)^{8 - x}
$$

- check: $8 \times \frac34 = 6$, $8 \times \frac34 \times \frac14 = 1.5$
- $E(X^2)$: from $V(X) = E(X^2) - \mu^2$ turned round: $1.5 + 36 = 37.5$
- $P(X \ge 7) = 8\left(\frac34\right)^7\frac14 + \left(\frac34\right)^8 \approx 0.3671$
- question for the reader: $P(8 < X < 11)$?
- 0. $X$ stops at 8. look at the possible values before computing
- second example: mean 6, variance 4. $q = \frac23$, $p = \frac13$, $n = 18$

### When no such binomial exists
- $q$ must be from 0 up to but not including 1 (for a mean above 0), and $n$ a whole number
- mean 4, variance 5: $q = 1.25$. impossible
- mean 5, variance 3: $q = 0.6$, $p = 0.4$, $n = 12.5$. impossible

## Expected counts
- $N$ groups, each with probability $P$ of having some property. expected number of groups with it: $N \times P$. mean of a binomial again, a group as the trial (the sum rule alone gives it, so groups need not be independent)
- two levels: inside a group, $n$ and $p$. over the groups, $N$ and $P$

### 1000 families of 4 children
- boy or girl equally likely, births independent. $X$ = boys, $n = 4$, $p = \frac12$. 16 strings: 1, 4, 6, 4, 1

| families with | $P$ | of 1000 |
| --- | --- | --- |
| 2 boys | $6/16$ | 375 |
| at least 1 boy | $15/16$ | 937.5 |
| at most 2 girls | $11/16$ | 687.5 |
| both sexes | $14/16$ | 875 |

- at most 2 girls = at least 2 boys: $6 + 4 + 1 = 11$. turn everything into one variable first
- both sexes: all but the two strings of one kind, $1 - \frac{2}{16}$
- 937.5 families: an average over many such groups of 1000, need not be whole. about 937 or 938

### 1000 samples of 20 parts
- a machine makes many parts. mean number of defectives in a sample of 20: 2. samples expected to hold at least 3?
- $20p = 2$, $p = 0.1$
- $P(X \ge 3) = 1 - (0.1216 + 0.2702 + 0.2852) \approx 0.3231$ (from unrounded values)
- $1000 \times 0.3231 \approx 323$ samples

## What comes next
- Poisson distribution, a later post (no link): stands in for the binomial when $n$ is large and $p$ small. not for one trial: $n = 1$ is Bernoulli, and a Poisson variable gives chances above 0 to 2, 3 and so on
- large $n$: many terms to add. the normal distribution can stand in for some of these, also later (no link)

## Figures, in order
- `pq`: variance of one trial against $p$
- `eight`: 8 strings grouped by successes
- `shapes`: binomial bars for three values of $p$
- `water`: at most 2, and at least 3

## Symbols
- $p$: "p", probability of success in one trial
- $q$: "q", $1 - p$, probability of failure
- $n$: "n", number of trials
- $X$: "X", number of successes. $x$: one value of it, 0 to $n$
- $\binom{n}{x}$: "n choose x", number of strings with $x$ successes
- $E(X)$, also $\mu$: "expected value of X", "mu"
- $V(X)$, also $\sigma^2$: "variance of X", "sigma squared"
- $F(x)$: "F of x", $P(X \le x)$

## To remember
- Bernoulli: one trial, mean $p$, variance $pq$, at most 0.25
- binomial: number of strings times chance of one string. $np$, $npq$, $\sqrt{npq}$
- four conditions: fixed $n$, two outcomes, same $p$, independent
- long list of terms: use the complement
- $q$ = variance over mean. then check $n$ is whole
- expected count: number of groups times probability

## Test yourself
1. eight items, each defective with probability 0.1, independent. exactly 2, at most 1, mean, variance -> $28 \times 0.1^2 \times 0.9^6 \approx 0.1488$. $0.9^8 + 8 \times 0.1 \times 0.9^7 \approx 0.8131$. 0.8. 0.72
2. each candy is pink with probability 0.15. exactly 4 pink among 10 -> $210 \times 0.15^4 \times 0.85^6 \approx 0.0401$
3. binomial, mean 20, $n = 30$. variance and SD -> $p = \frac23$, $q = \frac13$. $\frac{20}{3} \approx 6.667$. SD ≈ 2.582
4. someone reports a binomial with mean 3 and variance 4. what is wrong? -> $q = \frac43$, above 1. impossible
5. which fits, Bernoulli, binomial or neither: (a) one email, spam or not (b) sixes in 12 rolls of a die (c) emails arriving in an hour (d) aces in 5 cards dealt from one pack -> (a) Bernoulli. (b) binomial, $n = 12$, $p = \frac16$. (c) neither, no fixed $n$. (d) neither, no replacement, so not independent
6. from memory: draw the 8 strings of 3 trials grouped by successes. chance of exactly 2 successes with $p = 0.2$ -> $3 \times 0.2^2 \times 0.8 = 0.096$
7. from an earlier post: why do the variances of the $n$ trials add, and what would fail if the trials were linked? -> variances add for independent variables. without independence the mean is still $np$, but the variance need not be $npq$
