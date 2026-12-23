# Facts for "The normal approximation to the binomial"

Fragments on purpose: facts only, no wording to reuse. $z$ rounded to two decimals, then the z table, 4 decimals. "Exact" = the binomial sum, by computer.

## Links (full addresses, use each once or more)
- binomial: $n$, $p$, $q$, the four conditions, mean $np$, variance $npq$, sample at most 10% of the group: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/07-the-bernoulli-and-binomial-distributions/
- Poisson, and the Poisson in place of the binomial with $\lambda = np$: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/01-the-poisson-distribution/
- normal distribution, $\mu$, $\sigma$, sums of many small effects, the 68, 95, 99.7 rule: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/
- standardizing, the z table, $F(z)$, $F(-z) = 1 - F(z)$, area between: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/
- "less than" against "at most" for a count: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/02-the-cumulative-distribution-function/
- density, area as probability, a single point has probability 0: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/
- complement rule: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/06-three-definitions-of-probability/
- skewed, symmetric: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/

## What problem this solves
- 1500 requests to a service. each needs a retry with probability 0.02, independently. chance that at least 36 need one?
- binomial (link), $n = 1500$, $p = 0.02$. at least 36 = the terms 36 to 1500, 1465 of them
- complement (link): 0 to 35, still 36 terms. $\binom{1500}{30}$ alone has 63 digits, and it is multiplied by $0.98^{1470} \approx 1.3 \times 10^{-13}$ and $0.02^{30}$
- Poisson rule of thumb with $np \le 10$: not met, $np = 30$
- way out: one z table lookup. answer comes later: 0.1562, exact 0.1551

## The bars already look like a bell. Figure `bell`
- running example: 31% of the seniors at a large high school plan to go to college. 50 chosen at random. $X$ = how many of the 50 have such plans
- large school, so 50 is a small part of the seniors (at most 10%): binomial is a good model (link). $n = 50$, $p = 0.31$, $q = 0.69$
- `bell`: binomial bars for this case, and a normal curve over them. curve chosen by the same mean and the same SD as the bars, nothing else
- each bar: 1 wide, height $P(X = k)$. so area of the bar = $1 \times P(X = k)$ = the probability. adding probabilities = adding areas of bars
- area under a density = probability (link). curve close to the bar tops, so area under the curve is close to the area of the bars
- why a bell: $X$ is a sum of $n$ independent 0 or 1 values, one per trial. sums of many small independent effects come out close to normal (link). the theorem behind it, the central limit theorem, comes in a later post (name only, no link)

## The rule: which curve, and when
- $X$ binomial with $n$ and $p$. if $np \ge 15$ **and** $nq \ge 15$, $X$ is approximately normal with the binomial's own mean and SD:

$$
\begin{aligned}
\mu &= np \\
\sigma &= \sqrt{npq}
\end{aligned}
$$

- **normal approximation to the binomial**. standardized as usual (link):

$$
Z = \frac{X - np}{\sqrt{npq}}
$$

- approximately standard normal, $N(0, 1)$
- $np$ = expected number of successes, $nq$ = expected number of failures. both must be large enough
- the four binomial conditions must hold first. the approximation replaces a binomial sum, it does not repair a wrong model
- slip: $npq$ used as the SD. $npq$ is the variance, take the root

### May the normal be used? Two cases. Figure `fits`
- question for the reader before the answers and the figure: which of the two may use it?
- 47% of heavy media users aged 8 to 18 say they get fair or poor grades. 45 chosen at random. $np = 45 \times 0.47 = 21.15$, $nq = 45 \times 0.53 = 23.85$. both at least 15: yes
- 36% of people own a dog. 25 chosen at random. $np = 25 \times 0.36 = 9$, $nq = 25 \times 0.64 = 16$. $np$ below 15: no, although $nq$ passes. use the exact binomial
- one of the two failing is enough to say no
- `fits`: three cases on one scale, bars and curve. $n = 40$, $p = 0.05$ ($np = 2$): bars skewed (link), cut off at 0, tail to the right. symmetric curve misses the bar tops and puts about 3.5% of its area below $-0.5$, where there are no bars. $n = 25$, $p = 0.36$ ($np = 9$): already close, only slightly lopsided. $n = 45$, $p = 0.47$ ($np = 21.15$): on the bar tops
- so nothing breaks suddenly at 15. $np = 9$ fails this rule, and fits nearly as well. the rule is on the safe side

### Why 15
- a rule of thumb, picked from experience so that the curve fits well enough. not a theorem. many books ask for 5 or 10 in place of 15. use the number your course or book gives
- the dog case, $np = 9$: allowed by a book that asks for 5, not by one that asks for 10 or 15
- why such a rule has $np$ and $nq$ in it: a count cannot go below 0 or above $n$, a normal curve has no ends. the mean must sit many SDs from both ends
- for $p > 0$: distance from the mean to 0, in SDs:

$$
\frac{np}{\sqrt{npq}} = \sqrt{\frac{np}{q}} \ge \sqrt{np}
$$

- $np \ge 15$: at least $\sqrt{15} \approx 3.87$ SDs. area of the curve below 0 then under 0.0001. $np = 5$: only at least 2.24 SDs
- the end at $n$: same with $\sqrt{nq}$
- $p$ small needs a large $n$. smallest $n$ with both at least 15:

| $p$ | smallest $n$ |
| --- | --- |
| 0.5 | 30 |
| 0.2 | 75 |
| 0.1 | 150 |
| 0.02 | 750 |

- same table for $p$ = 0.5, 0.8, 0.9, 0.98: $p$ and $q$ swap. so "$n$ is large" alone is not enough: how large depends on $p$

### Deeper: lopsidedness in one number
- skewness of a binomial, $0 < p < 1$: $\frac{q - p}{\sqrt{npq}}$. 0 when $p = 0.5$, for every $n$. for any other fixed $p$ it shrinks to 0 as $n$ grows
- $n = 40$, $p = 0.05$: 0.65. $n = 25$, $p = 0.36$: 0.12. $n = 45$, $p = 0.47$: 0.02

## Continuity correction. Figure `half`
- fewer than 14 of the 50 students. where to cut the curve: at 13, or at 14?
- for a count, $X < 14$ and $X \le 13$ are the same event (link). for a curve, 13 and 14 are two different cuts, two different areas:

| Cut at | $z$ | Area to the left |
| --- | --- | --- |
| 13 | $-0.76$ | 0.2236 |
| 14 | $-0.46$ | 0.3228 |

- exact 0.2747. one too small, one too large
- `half`: the bar for 13 runs from 12.5 to 13.5, the bar for 14 from 13.5 to 14.5. cut at 13 loses half of the 13 bar. cut at 14 takes in half of the 14 bar. bars 12 and 13 end, and bar 14 starts, at 13.5
- so cut at 13.5
- **continuity correction**: a count $k$ stands for the strip from $k - 0.5$ to $k + 0.5$ on the curve. needed because the count is discrete and the curve continuous
- 0.5 = half the gap between neighbouring counts

### The rules. Figure `rules`
- `rules`: the five phrases for 6, the counts asked for filled, the cut marked
- one way for all of them: list the counts asked for, then go out half a step beyond the last one at each end

| Asked | On the curve |
| --- | --- |
| $X \le k$ | below $k + 0.5$ |
| $X < k$ | below $k - 0.5$ |
| $X \ge k$ | above $k - 0.5$ |
| $X > k$ | above $k + 0.5$ |
| $X = k$ | $k - 0.5$ to $k + 0.5$ |

- with 6: at most 6, below 6.5. fewer than 6, below 5.5. at least 6, above 5.5. more than 6, above 6.5. exactly 6, from 5.5 to 6.5
- check: is $k$ itself asked for? yes: its whole strip is inside. no: its whole strip is outside
- between, both ends included, $a$ to $b$: $a - 0.5$ to $b + 0.5$. strictly between $a$ and $b$: $a + 0.5$ to $b - 0.5$
- after the correction, $<$ or $\le$ makes no difference: a point on a curve has area 0 (link)
- only when a curve stands in for a count. a quantity that is itself continuous, such as an unrounded height, needs none
- slip: always adding 0.5. direction depends on whether $k$ is in or out

## Steps for a problem
1. name the success. write $n$, $p$, $q$
2. check $np \ge 15$ and $nq \ge 15$
3. $\mu = np$, $\sigma = \sqrt{npq}$
4. words into counts, then the half step
5. $z$, sketch, table

## Worked: fewer than 14 of 50 students
- $np = 15.5$, $nq = 34.5$: both at least 15
- $\sigma = \sqrt{50 \times 0.31 \times 0.69} = \sqrt{10.695} \approx 3.27$
- fewer than 14: 13 and below, so below 13.5

$$
z = \frac{13.5 - 15.5}{3.27} \approx -0.61
$$

$$
\begin{aligned}
P(X < 14) &\approx F(-0.61) \\
&= 1 - 0.7291 = 0.2709
\end{aligned}
$$

- exact 0.2747. off by about 0.004. without the correction: off by about 0.05 either way
- sensible: 13.5 is a little below the mean, so somewhat under one half

### Exactly 15 of the 50
- without the correction the curve gives 0: one point, no area
- strip from 14.5 to 15.5. $z = \frac{14.5 - 15.5}{3.27} \approx -0.31$ and $0$

$$
\begin{aligned}
P(X = 15) &\approx F(0) - F(-0.31) \\
&= 0.5 - 0.3783 = 0.1217
\end{aligned}
$$

- exact 0.1209

## Worked: at most 20 of 40 clouds
- 62% of clouds seeded with silver iodide show spectacular growth. 40 seeded clouds, independent. at most 20 of them?
- $np = 24.8$, $nq = 15.2$: rule only just met
- $\sigma^2 = 40 \times 0.62 \times 0.38 = 9.424$, $\sigma \approx 3.070$
- at most 20: 20 is in, so below 20.5

$$
z = \frac{20.5 - 24.8}{3.070} \approx -1.40
$$

$$
\begin{aligned}
P(X \le 20) &\approx F(-1.40) \\
&= 1 - 0.9192 = 0.0808
\end{aligned}
$$

- exact 0.0820. without the correction, $z = -1.56$: 0.0594
- 0.808 would be a slip of the decimal point: a left area at a negative $z$ is below 0.5

## Worked: the 1500 requests
- $np = 30$, $nq = 1470$. $\sigma = \sqrt{1500 \times 0.02 \times 0.98} = \sqrt{29.4} \approx 5.422$
- at least 36: 36 is in, so above 35.5

$$
z = \frac{35.5 - 30}{5.422} \approx 1.01
$$

$$
\begin{aligned}
P(X \ge 36) &\approx 1 - F(1.01) \\
&= 1 - 0.8438 = 0.1562
\end{aligned}
$$

- exact 0.1551. without the correction, $z = 1.11$: 0.1335

## Look at z first. Figure `far`
- $X$ binomial, $n = 400$, $p = 0.2$. three questions: more than 200, exactly 180, strictly between 75 and 100
- $\mu = 80$, $nq = 320$, $\sigma = \sqrt{64} = 8$
- question for the reader before `far`: which of the three need the table?
- `far`: bell centred at 80. 180 and 200 more than 12 and 15 SDs out
- more than 200: above 200.5, $z = \frac{120.5}{8} \approx 15.06$. about 0
- exactly 180: 179.5 to 180.5, $z$ from about 12.44 to 12.56. about 0
- strictly between 75 and 100: the counts 76 to 99, so 75.5 to 99.5. $z = \frac{-4.5}{8} \approx -0.56$ and $\frac{19.5}{8} \approx 2.44$

$$
\begin{aligned}
P(75 < X < 100) &\approx F(2.44) - F(-0.56) \\
&= 0.9927 - 0.2877 \\
&= 0.7050
\end{aligned}
$$

- exact 0.7016. $F(-0.56) = 1 - 0.7123 = 0.2877$
- whole range on one far side of the mean: about 0 too. $n = 200$, $p = 0.2$, strictly between 70 and 100: $\mu = 40$, $\sigma = \sqrt{32} \approx 5.657$, from 70.5: $z \approx 5.39$. about 0, whatever the upper end is
- the other direction: a range that holds everything within 5 SDs of the mean: about 1
- table ends near $z = 3.9$. beyond that: right area about 0, left area about 1
- write "about 0", not 0: these counts are possible
- the size of a tiny tail is not to be trusted. the last example: curve about $3 \times 10^{-8}$, exact about $2 \times 10^{-7}$. "about 0" is right, the ratio is not

## Which one to use

| Case | Use |
| --- | --- |
| $n$ small, or no rule met | exact binomial |
| $n \ge 100$, $np \le 10$ | Poisson, $\lambda = np$ |
| $np$, $nq$ both $\ge 15$ | normal, half step |

- examples: $n = 12$, $p = 0.4$: exact. $n = 400$, $p = 0.01$: $np = 4$, Poisson. $n = 400$, $p = 0.4$: 160 and 240, normal
- $n = 60$, $p = 0.1$: $np = 6$, neither rule: exact
- $p$ near 1: count the failures. $n = 400$, $p = 0.99$: failures, $\lambda = 4$, Poisson
- the rules are for convenience by hand. $p$ small and $np$ large: both work. 1500 requests, Poisson with $\lambda = 30$: 0.1574, but again 36 terms
- why Poisson for small $np$: the Poisson is skewed too, so it follows the lopsided bars (link)
- a count with no $n$ at all: a Poisson variable from the start, not an approximation (link)
- with a computer the exact sum is easy for sizes like these. the approximation still helps for a quick estimate, for very large $n$, and it is how many later methods for proportions work

## Checking with Python
- `NormalDist` takes the mean and the SD. `cdf` gives the area to the left. 0.2704, not 0.2709: $z$ not rounded to two decimals

```python
from math import comb, sqrt
from statistics import NormalDist

n, p = 50, 0.31
q = 1 - p
# exact: add the binomial terms for 0 to 13
exact = sum(comb(n, k) * p**k * q**(n - k) for k in range(14))
# normal curve with the same mean and SD, cut at 13.5
curve = NormalDist(n * p, sqrt(n * p * q))
print(round(exact, 4))            # 0.2747
print(round(curve.cdf(13.5), 4))  # 0.2704
```

## Figures, in order
- `bell`: binomial bars for the 50 students with the normal curve over them
- `fits`: three cases, $np$ = 2, 9 and 21.15, bars and curve on one scale
- `half`: zoom on the bars 12 to 16, cut at 13.5
- `rules`: the five phrases for 6, with their cuts
- `far`: counts and $z$ on two axes, 180 and 200 far out

## Symbols
- $X$: "X", the number of successes, a count
- $n$, $p$, $q$: number of trials, probability of success, $1 - p$
- $k$: one whole number, the count in the question
- $\mu$: "mu", the mean, here $np$
- $\sigma$: "sigma", the SD, here $\sqrt{npq}$
- $z$: SDs from the mean
- $F(z)$: "capital F of z", area to the left of $z$ under the standard normal curve
- $\lambda$: "lambda", the Poisson average, here $np$

## To remember
- $np$ and $nq$ both at least 15 (some books 5 or 10): normal with $\mu = np$, $\sigma = \sqrt{npq}$
- a count $k$ is the strip $k - 0.5$ to $k + 0.5$. list the counts, go out half a step
- $k$ in: its whole strip in. $k$ out: its whole strip out
- look at $z$ before the table: beyond about 4, the answer is about 0 or about 1
- small $np$, large $n$: Poisson. neither rule met: exact binomial

## Test yourself
Table values needed: $F(0.10) = 0.5398$, $F(1.90) = 0.9713$.
1. may the normal be used, with the rule of 15? (a) $n = 60$, $p = 0.2$ (b) $n = 80$, $p = 0.3$ (c) $n = 500$, $p = 0.98$ -> (a) 12 and 48: no (b) 24 and 56: yes (c) 490 and 10: no, count the failures instead
2. write the cuts on the curve: (a) more than 40 (b) at most 40 (c) exactly 40 (d) 35 to 40, both included (e) strictly between 35 and 40 -> above 40.5. below 40.5. 39.5 to 40.5. 34.5 to 40.5. 35.5 to 39.5
3. fair coin, 100 tosses. at least 60 heads -> 50 and 50. $\sigma = 5$. from 59.5, $z = 1.90$. $1 - 0.9713 = 0.0287$. exact 0.0284
4. same coin, exactly 50 heads -> 49.5 to 50.5, $z = \pm 0.10$. $2 \times 0.5398 - 1 = 0.0796$. exact 0.0796
5. $n = 300$, $p = 0.2$. $P(X \ge 200)$, without the table -> $\mu = 60$, $\sigma = \sqrt{48} \approx 6.93$, $z \approx 20.1$. about 0
6. exact binomial, Poisson or normal? (a) $n = 10$, $p = 0.3$ (b) $n = 1000$, $p = 0.003$ (c) $n = 1000$, $p = 0.3$ (d) flaws in a roll of cloth, only the average known -> exact. Poisson, $\lambda = 3$. normal, 300 and 700. Poisson from the start: no $n$
7. for the 50 students somebody writes $z = \frac{13.5 - 15.5}{10.695} \approx -0.19$. what is wrong? -> 10.695 is the variance. SD 3.27, $z = -0.61$
8. draw from memory the bars for 19, 20 and 21, and mark the cut for "fewer than 20" and for "at most 20" -> bars from 18.5 to 21.5. cuts at 19.5 and 20.5
