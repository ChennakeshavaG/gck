# Facts for "The Poisson distribution"

Fragments on purpose: facts only, no wording to reuse. All numbers rounded to 4 decimals unless marked otherwise.

## Links (full addresses, use each once or more)
- binomial: $n$, $p$, $q$, the four conditions, mean $np$, variance $npq$, expected counts: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/
- pmf and its two conditions, expected value: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/
- discrete random variable: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/
- variance, $V(X)$: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/
- $F(x) = P(X \le x)$, "less than" against "at most", a range from $F$: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/02-the-cumulative-distribution-function/
- complement rule: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/
- independent events, multiply the chances: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/

## What problem this solves. Figure `arrivals`
- counts with no number of trials: cars at a fuel station in an hour, calls in a minute, flaws in a roll of cloth. nobody can say "out of how many"
- binomial (link) needs a fixed $n$. here none. often only the average is known
- also: customers at a bank, requests to a file server, blemishes per square foot of paint, errors per typed page
- running example: fuel station, on average 3 cars in 10 minutes
- `arrivals`: four separate stretches of 10 minutes, made up by a computer at that average. dots = cars, gaps uneven. counts 3, 1, 3, 5. same average behind all four, different counts
- question for the reader, after `arrivals`: average 3. chance of exactly 2 cars in the next 10 minutes?

## The formula
- $X$ = number of events in the stretch asked about. a stretch: of time, length, area, or a number of items such as pages. discrete (link)
- $\lambda$, "lambda": the average number of events **in that same stretch**. $\lambda > 0$. need not be whole

$$
P(X = x) = \frac{e^{-\lambda}\lambda^x}{x!}, \quad x = 0, 1, 2, \dots
$$

- 0 for any other $x$. **Poisson distribution**. $e \approx 2.71828$. $0! = 1$, $\lambda^0 = 1$, so $P(X = 0) = e^{-\lambda}$
- only one number needed, $\lambda$. binomial needs two
- $x$ has no last value: no $n$ to stop at. binomial stops at $n$
- answer to the question, $\lambda = 3$:

$$
\begin{aligned}
P(X = 2) &= \frac{e^{-3} \times 3^2}{2!} \\
&= 0.0498 \times 4.5 \approx 0.2240
\end{aligned}
$$

- no car at all: $e^{-3} \approx 0.0498$, about 1 stretch in 20
- all the terms add to 1: $1 + \lambda + \frac{\lambda^2}{2!} + \frac{\lambda^3}{3!} + \dots = e^\lambda$, times $e^{-\lambda}$
- no $e^{-x}$ key on a calculator: $1/e^{x}$
- next term from the last, saves work: $P(X = x + 1) = P(X = x) \times \frac{\lambda}{x + 1}$. with $\lambda = 3$: 0.0498, times $\frac31$: 0.1494, times $\frac32$: 0.2240, times $\frac33$: 0.2240
- keep all calculator digits, round at the end

### When it applies
1. events happen independently: a count in one stretch tells nothing about the count in a separate stretch
2. steady average rate over the whole stretch
3. events come one at a time, not in batches
- fails: rush hour against night (rate changes). a bus letting out 30 customers together (batch). one crash causing the next (not independent)
- "Poisson" in a problem, or "on average so many per ..." with no $n$: these conditions are being assumed

### Mean and variance. Figure `lambdas`
- $E(X) = \lambda$, $V(X) = \lambda$, $\sigma = \sqrt{\lambda}$. stated here without the full derivation
- yes, $\lambda$ is the expected value, not only a number for the formula
- variance is $\lambda$, not $npq$
- example, $\lambda = 3$: mean 3, variance 3, SD ≈ 1.732
- `lambdas`: averages 1, 3, 6 on one scale. ring = mean = balance point. larger average: further right, wider, lower, less lopsided. always a tail to the right
- $\lambda$ whole: two equal tallest bars, at $\lambda - 1$ and $\lambda$ (0 and 1, 2 and 3, 5 and 6), since the step from one to the other multiplies by $\frac{\lambda}{\lambda} = 1$

## Rescale the average first
- the average given and the stretch asked about often differ. first step in every problem: average for the asked stretch
- steady rate: twice the time, twice the average. average = rate per unit × number of units

| given | asked | $\lambda$ |
| --- | --- | --- |
| 0.6 calls a minute | 1 minute | 0.6 |
| 0.6 calls a minute | 4 minutes | 2.4 |
| 2 calls in 3 minutes | 9 minutes | 6 |
| 5 flaws in 10 sq ft | 15 sq ft | 7.5 |
| 1.6 typos in 100 pages | 250 pages | 4 |

- many books: $\lambda$ for the rate per unit, $t$ for the number of units, $\lambda t$ in every place of the formula. $e^{-\lambda t}(\lambda t)^x / x!$. same number in the end: the average for the asked stretch. in this post $\lambda$ is always that average
- $t$ can be time, length, area, number of pages
- slip: using the rate as given. 0.6 for a 4-minute question

### Office switchboard
- 0.6 calls a minute on average
- at least 1 call in a minute: $\lambda = 0.6$. $1 - P(X = 0) = 1 - e^{-0.6} \approx 0.4512$
- at least 3 calls in 4 minutes: $\lambda = 0.6 \times 4 = 2.4$

$$
\begin{aligned}
P(X \ge 3) &= 1 - [P(0) + P(1) + P(2)] \\
&= 1 - (0.0907 + 0.2177 + 0.2613) \\
&\approx 0.4303
\end{aligned}
$$

### College switchboard. Figure `tail`
- 2 calls every 3 minutes. at least 5 calls in 9 minutes
- per minute $\frac23$. 9 minutes: $\frac23 \times 9 = 6$. $\lambda = 6$
- question for the reader, before `tail`: at least 5 means 5, 6, 7, and on without end. how to add an endless list?
- complement (link): 0 to 4 is a short list. $0.0025 + 0.0149 + 0.0446 + 0.0892 + 0.1339 = 0.2851$. $1 - 0.2851 = 0.7149$
- `tail`: grey bars 0 to 4, and all the rest. the dots after the last drawn bar: list goes on
- binomial: complement saves work. Poisson: "at least" has no last term, so complement is the way to get it by hand

## Words into sums
- example $\lambda = 6$

| words | about $X$ | how | chance |
| --- | --- | --- | --- |
| exactly 5 | $X = 5$ | one term | 0.1606 |
| fewer than 5 | $X \le 4$ | add 0 to 4 | 0.2851 |
| at most 5 | $X \le 5$ | add 0 to 5 | 0.4457 |
| at least 5 | $X \ge 5$ | $1 - P(X \le 4)$ | 0.7149 |
| more than 5 | $X \ge 6$ | $1 - P(X \le 5)$ | 0.5543 |
| from 5 to 7 | $5 \le X \le 7$ | add 5, 6, 7 | 0.4589 |

- "between" is unclear: both ends in, or both out? state the reading. strictly between 4 and 8 = 5, 6, 7
- slip: complement of "at least 5" is "at most 4", not "at most 5"
- the same in Python:

```python
from math import exp, factorial

def pmf(x, lam):
    return exp(-lam) * lam**x / factorial(x)

def at_most(k, lam):
    return sum(pmf(x, lam) for x in range(k + 1))

print(round(pmf(5, 6), 4))          # 0.1606
print(round(1 - at_most(4, 6), 4))  # 0.7149
```

## Where the trials went
- question: what is one trial for phone calls? not the minute: a minute can hold two calls. in `arrivals`, one minute of the last row holds two cars
- cut the stretch into very many tiny pieces, so small that each holds one call or none. each piece: a trial, a call or not. $n$ huge, $p$ tiny, $np$ = the average
- cut finer: $n$ grows, $p$ shrinks, $np = \lambda$ stays the same
- no cars in 10 minutes, average 3, $p = 3/n$, $P(X = 0) = (1 - \frac3n)^n$:

| pieces $n$ | $p$ | $P(X = 0)$ |
| --- | --- | --- |
| 10 | 0.3 | 0.0282 |
| 100 | 0.03 | 0.0476 |
| 1000 | 0.003 | 0.0496 |
| no limit | | $e^{-3} = 0.0498$ |

- so Poisson = what the binomial turns into as $n \to \infty$, $p \to 0$, with $np = \lambda$ fixed. the other terms do the same: exactly 2, 0.2335 at $n = 10$, 0.2252 at $n = 100$, 0.2240 in the limit
- variance: $npq$. $q$ close to 1, so $npq$ close to $np = \lambda$. mean and variance both $\lambda$
- called the distribution of **rare events**. rare = small chance in one tiny piece. the answer to a question can be large: 0.4303 and 0.7149 above

## In place of the binomial
- the count really is binomial, known $n$ and $p$, but $n$ large and $p$ small: long powers, large factorials. use Poisson with $\lambda = np$. an approximation, not exact
- rule of thumb: $n \ge 100$ and $np \le 10$. another common one: $n \ge 20$ and $p \le 0.05$. rules differ between books. small $p$ is what matters most

### Book bindings, both ways
- 5% of books have a defective binding, independent. 100 books, exactly 2 defective. success = defective
- binomial: $\binom{100}{2} \times 0.05^2 \times 0.95^{98} \approx 0.0812$
- $\lambda = 100 \times 0.05 = 5$. Poisson: $\frac{e^{-5} \times 5^2}{2!} \approx 0.0842$
- difference 0.0030, with $n$ just at the edge of the rule
- variances: 4.75 and 5

### Fewer than two of 200
- 3% of units defective, 200 units. fewer than 2 = 0 or 1. $\lambda = 6$

$$
\begin{aligned}
P(X < 2) &= e^{-6} + 6e^{-6} \\
&= 7e^{-6} \approx 0.0174
\end{aligned}
$$

- binomial 0.0162

### Forty laptops
- each laptop needs a repair within a year with probability 0.05, independent. 40 laptops. $\lambda = 40 \times 0.05 = 2$
- below 100 trials, but $p$ small: fits the second rule of thumb
- $P(0), P(1), \dots, P(5)$: 0.1353, 0.2707, 0.2707, 0.1804, 0.0902, 0.0361

| asked | sum | Poisson | binomial |
| --- | --- | --- | --- |
| exactly 3 | one term | 0.1804 | 0.1851 |
| at least 3 | $1 - 5e^{-2}$ | 0.3233 | 0.3233 |
| from 2 to 5 | four terms | 0.5774 | 0.5871 |

- $5e^{-2}$: $e^{-2}(1 + 2 + 2)$, common factor taken out

### Strips of tablets: counts out of many
- 0.5% of tablets chipped, independent. 10 in a strip. 10,000 strips. how many strips with no chipped tablet, with exactly one?
- two levels: inside a strip $n = 10$, $p = 0.005$. $\lambda = 0.05$. then times the number of strips (expected counts, link to the binomial post)
- none: $e^{-0.05} \approx 0.9512$. about 9,512 strips
- one: $0.05e^{-0.05} \approx 0.0476$. about 476 strips
- $n$ only 10, yet close: exact 9,511 and 478. $p$ is tiny
- slip: $\lambda = 10{,}000 \times 0.005$. the count is per strip

### Cut-offs far from the average
- 2,000 parts, each faulty with probability 0.001, independent. more than 1,500 faulty? fewer than 500? strictly between 500 and 1,500?
- $\lambda = 2$, SD ≈ 1.41. counts stay near 2. above 20 already far below one in a million
- so about 0, 1, 0, no sum needed
- first look where the average is

## When it fits badly. Figure `fit`
- question for the reader, before `fit`: 20 tosses of a coin that lands heads with probability 0.7. will $\lambda = 14$ do?

| $n$, $p$, exactly | $\lambda$ | binomial | Poisson |
| --- | --- | --- | --- |
| 100, 0.05, 2 | 5 | 0.0812 | 0.0842 |
| 60, 0.1, 6 | 6 | 0.1693 | 0.1606 |
| 30, 0.2, 7 | 6 | 0.1538 | 0.1377 |
| 20, 0.7, 10 | 14 | 0.0308 | 0.0663 |

- last row: more than twice the true value. $p$ far from small
- `fit`: bars = binomial, short lines = Poisson. $p = 0.05$: lines on the bar tops. $p = 0.7$: Poisson too low in the middle (0.106 against 0.192 at 14), too high at the sides, and gives chances above 20, impossible in 20 tosses
- why: variance. Poisson 14, binomial $20 \times 0.7 \times 0.3 = 4.2$. close only when $q$ is close to 1
- one value agreeing by luck is not a good fit: near where the two shapes cross, they agree whatever $p$ is. compare $q$ with 1
- $p$ near 1: count the failures, which are then rare. $n = 200$, $p = 0.98$: failures $\lambda = 4$
- deeper: the Poisson chance of any set of values differs from the binomial by at most $p$ (with $\lambda = np$). so small $p$ is enough by itself, whatever $n$ is

## More worked problems
### Flaws in a cable
- 0.3 flaws a metre on average, Poisson
- 1 metre, at least 2: $\lambda = 0.3$. $1 - e^{-0.3}(1 + 0.3) \approx 0.0369$
- 20 metres, at least 4 and at most 7: $\lambda = 6$. $0.1339 + 0.1606 + 0.1606 + 0.1377 = 0.5928$
- new length, new $\lambda$, all in one problem

### Typing errors
- 1.6 errors per 100 pages. a report of 250 pages. $\lambda = \frac{250}{100} \times 1.6 = 4$
- at most 2: $e^{-4}(1 + 4 + 8) = 13e^{-4} \approx 0.2381$
- more than 4: $1 - P(X \le 4) \approx 1 - 0.6288 = 0.3712$

### Below, above, between
- Poisson, mean 5
- less than 4: $P(X \le 3) \approx 0.2650$
- greater than 6: $1 - P(X \le 6) \approx 0.2378$
- strictly between 3 and 7: 4, 5, 6: $0.1755 + 0.1755 + 0.1462 = 0.4972$. with both ends: 0.7420

### Average from data
- power cuts in six weeks: 3, 1, 4, 2, 0, 2. taken as Poisson. chance of a week with none?
- average $\frac{12}{6} = 2$, used as the estimate of $\lambda$. $e^{-2} \approx 0.1353$

### Two separate stretches
- cafeteria, 0.3 customers a minute. exactly one in 5 minutes **and** exactly one in the minute after
- $\lambda = 1.5$: $1.5e^{-1.5} \approx 0.3347$. $\lambda = 0.3$: $0.3e^{-0.3} \approx 0.2222$
- separate stretches, independent: multiply (link). $\approx 0.0744$
- not the same as 2 customers in 6 minutes: that also allows 2 and 0, 0 and 2. $\lambda = 1.8$: 0.2678

## What comes next
- large $n$ with $p$ not small: the normal distribution can stand in for the binomial. a later post (no link)

## Figures, in order
- `arrivals`: cars in four stretches of 10 minutes
- `lambdas`: Poisson bars for averages 1, 3, 6
- `tail`: at most 4, and at least 5, average 6
- `fit`: binomial bars with Poisson lines, a close fit and a bad one

## Symbols
- $X$: "X", number of events in the stretch. $x$: one value of it, 0, 1, 2 and on
- $\lambda$: "lambda", average number of events in the stretch asked about. mean and variance both
- $e$: "e", about 2.71828
- $x!$: "x factorial", $1 \times 2 \times \dots \times x$, with $0! = 1$
- $t$: "t", number of units in the stretch, in books that write $\lambda t$
- $n$, $p$, $q$: trials, probability of success, $1 - p$, as for the binomial

## To remember
- a count, no $n$, an average known: Poisson, if independent, steady, one at a time
- first rescale the average to the asked stretch
- mean = variance = $\lambda$
- "at least": 1 minus the short list below it
- binomial with small $p$: $\lambda = np$. poor when $p$ is not small
- expected count: groups × probability

## Test yourself
1. support desk, 0.8 emails an hour. at least 2 in 4 hours -> $\lambda = 3.2$. $1 - 4.2e^{-3.2} \approx 0.8288$
2. trucks at a depot, 12 a day on average. fewer than 9 in a day -> add 0 to 8. 0.1550
3. sheet metal, 5 flaws per 10 square feet. at least 6 in 15 square feet -> $\lambda = 7.5$. $1 - P(X \le 5) \approx 0.7586$
4. a computer crashes once in 4 months on average. chance of 0, 1, 2, 3 crashes in 4 months -> $\lambda = 1$, not 4. 0.3679, 0.3679, 0.1839, 0.0613
5. cafeteria, 0.3 a minute, 10 minutes. exactly 2, 2 or more -> $\lambda = 3$. 0.2240. $1 - 4e^{-3} \approx 0.8009$
6. 4 calls a minute. exactly 2 in a minute, at least 3 in a minute, none in 30 seconds -> 0.1465. $1 - 13e^{-4} \approx 0.7619$. $\lambda = 2$: 0.1353
7. 500 bulbs, 2% defective. exactly 10, by Poisson -> $\lambda = 10$. 0.1251. (binomial 0.1264)
8. Poisson, binomial or neither: (a) sixes in 30 rolls of a die (b) flaws in 50 metres of cloth, steady average (c) people entering a cinema in the hour around a show -> (a) binomial, $n = 30$, $p = \frac16$. Poisson with $\lambda = 5$ only rough. (b) Poisson. (c) neither: rate not steady, people come in groups
9. from memory: why is the Poisson variance $\lambda$ and not $npq$? -> $p$ shrinks to 0 as the pieces get smaller, $q$ goes to 1, $npq$ goes to $np = \lambda$
