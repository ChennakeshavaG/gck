# Facts for "Continuous random variables and the density function"

Fragments on purpose: facts only, no wording to reuse. All numbers exact unless marked with ≈.

## Links (full addresses, use each once or more)
- random variable, discrete and continuous: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/
- probability function (pmf), its two conditions, expected value as a balance point: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/
- variance of a random variable, $E(X^2) - \mu^2$, rules for $E$ and $V$: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/
- derivative, power rule, $e^x$: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/
- chain rule: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/04-the-chain-rule/
- the median: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/
- cumulative distribution function, staircase, F(b) - F(a): /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/02-the-cumulative-distribution-function/

## What problem this solves
- discrete variable: values can be listed, a pmf gives each its probability, sums do the rest (links)
- continuous variable: any value in an interval. height, waiting time, response time, temperature
- no list of values, so no table and no sum. one exact value has probability 0
- needed: another way to say where the probability is. answer: a curve, with area as probability

## From bars to a curve. Figure `narrow`
- made-up example: heights of many adults, 150 to 200 cm
- histogram with area as share: bar height = share of people in the bar divided by bar width, so bar area = share. unit of the height: share per cm
- question for the reader, before `narrow`: bars made narrower and narrower. what happens to the share in one bar, and what happens to the shaded area from 170 to 180?
- `narrow`: bars 10, 5, 1 cm wide, then the curve. area from 170 to 180 is 0.44 (≈) in every panel
- share in a single bar shrinks towards 0 as the bar narrows. area over a fixed interval does not
- limit: a single height has probability 0, an interval has the area over it
- 0 for "exactly 170 cm" means 170.000... with no end. "170 to the nearest cm" is an interval, 169.5 to 170.5, with probability above 0
- probability 0 here is not the same as impossible: some height does occur each time

## The density
- **probability density function**, pdf, or density: $f(x)$, the curve
- two conditions to be a density:
  - $f(x) \ge 0$ for every $x$
  - total area 1: $\int_{-\infty}^{\infty} f(x)\,dx = 1$
- "show that this is a density": check these two and nothing else
- what it is for, a formula and not a third condition:

$$
P(a \le X \le b) = \int_a^b f(x)\,dx
$$

- side by side:

| Discrete (pmf) | Continuous (pdf) |
| --- | --- |
| $f(x) \ge 0$ | $f(x) \ge 0$ |
| values add to 1 | area is 1 |
| $f(x)$ is a probability | area is a probability |

- $P(X = a) = \int_a^a f(x)\,dx = 0$: no width, no area. so for a continuous variable $P(a \le X \le b)$, $P(a < X \le b)$, $P(a \le X < b)$, $P(a < X < b)$ are all equal. not so for a discrete variable
- $f(x)$ itself is not a probability. it is probability per unit of $x$. for a narrow width $w$, probability near $x$ is about $f(x) \times w$ (where $f$ has no jump)
- so a density may be above 1. $f(x) = 2$ on $[0, 0.5]$, 0 elsewhere: area $2 \times 0.5 = 1$, valid. an area, a probability, is never above 1
- software comparison: requests per second is a rate, not a count. count = rate times time. $f(x)$ is the rate, probability is the count

## Reminder: integrals
- reader last used these years ago. everything in this post needs only what is here
- $\int_a^b f(x)\,dx$: area between the curve and the x axis from $a$ to $b$, area under the axis counted as negative
- picture: thin strips of height $f(x)$, width $dx$, added up. $\int$ takes the place of $\sum$
- how to compute: find $G$ whose derivative is $f$ (an antiderivative), then $G(b) - G(a)$, written $[G(x)]_a^b$. integration undoes differentiation (derivative link)
- the constant $+C$ cancels in $G(b) - G(a)$, so left out here
- two rules, enough for this post:

$$
\int x^n\,dx = \frac{x^{n+1}}{n+1} \quad (n \ne -1)
$$

$$
\int e^{ax}\,dx = \frac{e^{ax}}{a} \quad (a \ne 0)
$$

- check of each by differentiating: derivative of $\frac{x^{n+1}}{n+1}$ is $\frac{(n+1)x^n}{n+1} = x^n$. derivative of $\frac{e^{ax}}{a}$ is $\frac{a e^{ax}}{a} = e^{ax}$ (chain rule link)
- why the exceptions: both would divide by 0
- a constant comes out in front, a sum is integrated term by term. a constant $c$ alone integrates to $cx$
- one worked line, checked by geometry:

$$
\int_1^3 x\,dx = \left[\frac{x^2}{2}\right]_1^3 = \frac{9}{2} - \frac{1}{2} = 4
$$

  - same region as a trapezium: heights 1 and 3, width 2, area $\frac{1 + 3}{2} \times 2 = 4$
- limit $\infty$: $e^{-2x}$ gets as close to 0 as wanted when $x$ grows, so its value at $\infty$ is taken as 0. $e^0 = 1$. $e$ to any power is positive
- an integral may be cut at any point: $\int_a^c = \int_a^b + \int_b^c$. used whenever the formula for $f$ changes

## First density. Figure `tail`
- $f(x) = 2e^{-2x}$ for $x > 0$, and 0 for $x \le 0$
- typical use: a waiting time, short waits likeliest
- wanted: is it a density, $P(-5 < X < -3)$, $P(1 < X < 3)$, $P(X > 0.5)$
- condition 1: $e$ to any power is positive, so $2e^{-2x} > 0$. 0 elsewhere. never negative
- condition 2: formula changes at 0, so split at 0

$$
\begin{aligned}
\int_{-\infty}^{\infty} f(x)\,dx &= \int_{-\infty}^{0} 0\,dx + \int_0^{\infty} 2e^{-2x}\,dx \\
&= 0 + \left[-e^{-2x}\right]_0^{\infty} \\
&= 0 - (-1) = 1
\end{aligned}
$$

  - $2 \times \frac{e^{-2x}}{-2} = -e^{-2x}$: rule with $a = -2$. the 2 in front is what makes the area 1
- $P(-5 < X < -3) = 0$: density is 0 there. a stretch where $f = 0$ adds nothing
- question for the reader, before `tail`: the curve starts at height 2. is that allowed?
- `tail`: jump from 0 to 2 at $x = 0$, area from 1 to 3 shaded. filled dot = value at 0, hollow dot = not taken
- $P(1 < X < 3) = [-e^{-2x}]_1^3 = e^{-2} - e^{-6} \approx 0.1329$
- $P(X > 0.5) = [-e^{-2x}]_{0.5}^{\infty} = 0 + e^{-1} \approx 0.3679$
- $P(X \le 1) = 1 - e^{-2} \approx 0.8647$
- family name: **exponential** density, $\lambda e^{-\lambda x}$ for $x \ge 0$, any $\lambda > 0$ ("lambda"). here $\lambda = 2$. area always 1, same steps

### Where to split, and one shared point
- split where the formula changes, decided before any integrating. here at 0
- why the second part starts at 0 and not at 1: whole numbers are not the next values here. starting at 1 would lose everything from 0 to 1, such as 0.1. that area is $1 - e^{-2} \approx 0.8647$
- 0 in both parts, or in either one: no difference, area over one point is 0. same reason $x > 0$ and $x \ge 0$ give the same probabilities
- one point can be ignored, an interval cannot
- density may jump, as here at 0, or be constant on a stretch. the variable is still continuous: about the values of $X$, not the smoothness of $f$

## Mean and variance
- integrals in place of sums:

$$
\mu = E(X) = \int_{-\infty}^{\infty} x f(x)\,dx
$$

$$
\sigma^2 = V(X) = \int_{-\infty}^{\infty} (x - \mu)^2 f(x)\,dx
$$

- short form holds here too (variance link), derived the same way by multiplying out the square:

$$
V(X) = \int_{-\infty}^{\infty} x^2 f(x)\,dx - \mu^2
$$

- $\int x^2 f(x)\,dx$ is $E(X^2)$. so $V(X) = E(X^2) - (E(X))^2$, one formula for both kinds. common slip: forgetting to subtract $\mu^2$
- $\sigma$: root of $V(X)$
- mean still the balance point, of the area this time
- rules carry over: $E(aX + b) = aE(X) + b$, $V(aX + b) = a^2V(X)$
- steps for a problem: 1 check or find the constant, area 1. 2 $E(X)$. 3 $E(X^2)$. 4 subtract
- deeper: these integrals must be finite. $f(x) = \frac{1}{x^2}$ for $x \ge 1$, 0 elsewhere, is a density, area $[-\frac1x]_1^{\infty} = 1$. its mean would be $\int_1^{\infty} \frac1x\,dx$, which grows without limit. no finite mean
- deeper: exponential density, mean $\frac{1}{\lambda}$, variance $\frac{1}{\lambda^2}$. mean from the antiderivative $-(x + \frac1\lambda)e^{-\lambda x}$, whose derivative is $\lambda x e^{-\lambda x}$. from 0 to $\infty$: $0 + \frac1\lambda$. for $\lambda = 2$: mean 0.5

## A density in pieces. Figure `tent`
- $f(x) = x$ for $0 < x < 1$, $2 - x$ for $1 \le x < 2$, 0 elsewhere
- wanted: is it a density, mean, variance, SD, $P(0.2 < X < 0.8)$, $P(0.6 < X < 1.2)$
- density: never negative, since $2 - x > 0$ below 2. area: triangle, base 2, height 1, $\frac12 \times 2 \times 1 = 1$
- mean: four stretches, before 0, 0 to 1, 1 to 2, after 2. first and last 0 because $f(x) = 0$ there. it is $f$ that is 0, not $x$

$$
\begin{aligned}
E(X) &= \int_0^1 x \cdot x\,dx + \int_1^2 x(2 - x)\,dx \\
&= \left[\frac{x^3}{3}\right]_0^1 + \left[x^2 - \frac{x^3}{3}\right]_1^2 \\
&= \frac13 + \left(3 - \frac73\right) = 1
\end{aligned}
$$

- two $x^2$ terms appear, over different intervals: not to be combined, each keeps its own limits
- check: symmetric about 1, so the mean must be 1
- second moment:

$$
\begin{aligned}
E(X^2) &= \int_0^1 x^3\,dx + \int_1^2 (2x^2 - x^3)\,dx \\
&= \frac14 + \left(\frac{14}{3} - \frac{15}{4}\right) = \frac76
\end{aligned}
$$

- $V(X) = \frac76 - 1^2 = \frac16$. SD $= \frac{1}{\sqrt6} \approx 0.4082$
- $P(0.2 < X < 0.8) = [\frac{x^2}{2}]_{0.2}^{0.8} = 0.32 - 0.02 = 0.3$. all in the first piece
- question for the reader, before `tent`: $P(0.6 < X < 1.2)$. which formula for $f$ is the right one?
- both: split at the join, 1

$$
\begin{aligned}
\int_{0.6}^{1} x\,dx &= 0.5 - 0.18 = 0.32 \\
\int_{1}^{1.2} (2 - x)\,dx &= \left[2x - \frac{x^2}{2}\right]_1^{1.2} \\
&= 1.68 - 1.5 = 0.18
\end{aligned}
$$

- total $0.32 + 0.18 = 0.5$
- `tent`: triangle, the two parts shaded differently, 0.32 and 0.18

## Finding an unknown constant
- method: total area is 1, solve for $k$. then check $f \ge 0$ with that $k$: both conditions, always

### A power
- $f(x) = kx^2$ on $[0, 2]$, 0 elsewhere
- $k[\frac{x^3}{3}]_0^2 = \frac{8k}{3} = 1$, $k = \frac38$. positive, so $f \ge 0$
- $P(1 < X < 2) = \frac38 \times \frac{8 - 1}{3} = \frac78$

### A straight line, the full set of questions
- $f(x) = \frac{k(x + 1)}{4}$ on $[0, 2]$, 0 elsewhere. wanted: $k$, mean, $E(X^2)$, variance, $P(0.5 < X < 1.5)$
- area: $\frac{k}{4}[\frac{x^2}{2} + x]_0^2 = \frac{k}{4} \times 4 = k$. so $k = 1$
- $E(X) = \frac14\int_0^2 (x^2 + x)\,dx = \frac14(\frac83 + 2) = \frac76$
- $E(X^2) = \frac14\int_0^2 (x^3 + x^2)\,dx = \frac14(4 + \frac83) = \frac53$
- $V(X) = \frac53 - \frac{49}{36} = \frac{11}{36} \approx 0.306$
- $P(0.5 < X < 1.5) = \frac14[\frac{x^2}{2} + x]_{0.5}^{1.5} = \frac14(2.625 - 0.625) = 0.5$

### A constant: the uniform density
- error of a measurement, $f(x) = \frac{k}{6}$ on $[-3, 3]$, 0 elsewhere. wanted: $k$, mean, variance
- rectangle, width 6, height $\frac{k}{6}$: area $k = 1$
- $E(X) = \frac16[\frac{x^2}{2}]_{-3}^{3} = 0$. symmetric about 0
- $E(X^2) = \frac16[\frac{x^3}{3}]_{-3}^{3} = \frac{18}{6} = 3$, $V = 3 - 0 = 3$
- **continuous uniform distribution** on $[a, b]$: density $\frac{1}{b - a}$ there, 0 elsewhere. intervals of equal length inside $[a, b]$ equally likely. mean $\frac{a + b}{2}$, variance $\frac{(b - a)^2}{12}$. check: $\frac{36}{12} = 3$

### An exponential, with two traps
- $f(x) = ke^{-0.5x}$ for $x \ge 0$, 0 elsewhere. wanted: $k$, $P(-1.5 < X < 2.5)$, $P([X] = 1)$. $[X]$: greatest whole number not above $X$, `Math.floor`
- $k[\frac{e^{-0.5x}}{-0.5}]_0^{\infty} = 2k = 1$, $k = 0.5$
- antiderivative of $0.5e^{-0.5x}$: $-e^{-0.5x}$
- trap 1: interval starts below 0, where $f = 0$. integrate from 0 only: $[-e^{-0.5x}]_0^{2.5} = 1 - e^{-1.25} \approx 0.7135$. using the formula from $-1.5$ would give a wrong number above 1: $e^{0.75} - e^{-1.25} \approx 1.83$
- trap 2: $[X] = 1$ is an interval, $1 \le X < 2$. not the single point 1. $e^{-0.5} - e^{-1} \approx 0.2387$

### By substitution
- $f(x) = kxe^{-4x^2}$ for $x > 0$, 0 for $x \le 0$. find $k$
- neither rule fits: $x^2$ in the exponent
- what to notice: derivative of $x^2$ is $2x$, and an $x$ stands in front
- $u = x^2$, $du = 2x\,dx$, so $x\,dx = \frac12\,du$. exponent $-4x^2$ becomes $-4u$: the 4 stays
- limits change too: $x = 0$ gives $u = 0$, $x \to \infty$ gives $u \to \infty$. the same here, not in general

$$
\begin{aligned}
\int_0^{\infty} kxe^{-4x^2}\,dx &= \frac{k}{2}\int_0^{\infty} e^{-4u}\,du \\
&= \frac{k}{2}\left[\frac{e^{-4u}}{-4}\right]_0^{\infty} \\
&= \frac{k}{2} \times \frac14 = \frac{k}{8}
\end{aligned}
$$

- $\frac{k}{8} = 1$, $k = 8$. positive, and $x > 0$, so $f \ge 0$
- check by differentiating (chain rule): derivative of $-e^{-4x^2}$ is $8xe^{-4x^2}$
- $u = 4x^2$, $du = 8x\,dx$ works too, same answer
- limits that do change: $P(1 < X < 2)$, $u$ from 1 to 4. $4\int_1^4 e^{-4u}\,du = e^{-4} - e^{-16} \approx 0.0183$

### When no constant works. Figure `dips`
- $f(x) = k(1 - x^2)$ on $[0, 2]$, 0 elsewhere. find $k$
- question for the reader, before `dips`: area equation gives $k(2 - \frac83) = -\frac{2k}{3} = 1$, so $k = -\frac32$. is the job done?
- no. $1 - x^2$ positive below 1, negative above 1. `dips`: area $\frac23$ above the axis, $\frac43$ below
- $k > 0$: $f$ negative on $(1, 2]$. $k < 0$: negative on $[0, 1)$. $k = 0$: area 0. so not a density for any $k$
- sign that something is wrong: with $k = -\frac32$, "$P(0.5 \le X \le 2)$" comes out as $1.6875$, above 1
- on $[0, 1]$ instead: $\frac{2k}{3} = 1$, $k = \frac32$, never negative there. valid
  - $P(X \ge 0.5) = \frac32[x - \frac{x^3}{3}]_{0.5}^{1} = \frac32(\frac23 - \frac{11}{24}) = \frac{5}{16}$

## The CDF of a continuous variable. Figure `both`
- reminder: CDF $F(x) = P(X \le x)$, same definition for every random variable
- continuous: area up to $x$, in place of a running sum

$$
F(x) = \int_{-\infty}^{x} f(t)\,dt
$$

  - $t$: letter for the values passed over, because $x$ is already the end point
- never falls, from 0 to 1. climbs with no jumps, not a staircase. density may jump, $F$ does not
- $P(a \le X \le b) = F(b) - F(a)$. ends make no difference here. $P(X > a) = 1 - F(a)$
- back again: $f(x) = F'(x)$ wherever $f$ has no jump. slope of the CDF is the density. at a jump of $f$ the CDF has a corner, no slope there, and the one value does not matter
- from $2e^{-2x}$: for $x > 0$, $F(x) = [-e^{-2t}]_0^x = 1 - e^{-2x}$. for $x \le 0$, $F(x) = 0$. derivative of $1 - e^{-2x}$ is $2e^{-2x}$
- question for the reader, before `both`: $F(0.5)$ from the formula, and where to see it in the density
- $F(0.5) = 1 - e^{-1} \approx 0.6321$. `both`: area up to 0.5 above, height at 0.5 below, same number
- check: $F(3) - F(1) = e^{-2} - e^{-6} \approx 0.1329$, as before
- gets closer and closer to 1, never equal to it here
- median: $m$ with $F(m) = \frac12$ (link). $e^{-2m} = \frac12$, $m = \frac{\ln 2}{2} \approx 0.347$. below the mean 0.5: long tail on the right

### A CDF in pieces, from the triangle
- 0 up to 0. $\frac{x^2}{2}$ on $[0, 1]$. on $[1, 2]$: area already collected plus the new part

$$
\begin{aligned}
F(x) &= \frac12 + \int_1^x (2 - t)\,dt \\
&= 1 - \frac{(2 - x)^2}{2}
\end{aligned}
$$

- 1 from 2 on
- common slip: forgetting the $\frac12$ from the first piece
- check: $F(1.2) - F(0.6) = 0.68 - 0.18 = 0.5$, as before

### Given the CDF, find the rest
- overheating index $X$ on $[0, 3]$:

$$
F(x) = \begin{cases}
0 & x \le 0 \\
kx^2 & 0 < x \le 1 \\
k(2x - 1) & 1 < x \le 3 \\
1 & x > 3
\end{cases}
$$

- wanted: $k$, $P(1 \le X \le 2)$, the density
- $X$ continuous, so $F$ has no jump: at 3 the third line must reach 1. $k(6 - 1) = 5k = 1$, $k = \frac15$. at 1 the pieces already meet: both $k$
- $P(1 \le X \le 2) = F(2) - F(1) = \frac35 - \frac15 = \frac25$. no integral needed
- density by differentiating each piece: $\frac25x$ on $(0, 1]$, $\frac25$ on $(1, 3]$, 0 elsewhere
- check: areas $\frac15 + \frac45 = 1$
- slip: setting the pieces to add up to 1. $F$ values are running totals already

## Figures, in order
- `narrow`: three histograms and a curve, 170 to 180 cm shaded, 0.44 each time
- `tail`: $2e^{-2x}$ with 1 to 3 shaded, jump at 0
- `tent`: triangle density, 0.6 to 1.2 split at 1
- `dips`: $1 - x^2$ on 0 to 2, above and below the axis
- `both`: density above, CDF below, area 0.632 = height 0.632

## Symbols
- $X$: random variable. $x$: one value
- $f(x)$: "f of x", density at $x$, probability per unit of $x$
- $F(x)$: "capital F of x", probability that $X$ is at most $x$
- $\int_a^b f(x)\,dx$: "integral from a to b of f of x", area under the curve between $a$ and $b$
- $[G(x)]_a^b$: "G from a to b", $G(b) - G(a)$
- $E(X)$ or $\mu$: "expected value of X", "mu"
- $V(X)$ or $\sigma^2$: "variance of X", "sigma squared". $\sigma$: its root
- $k$, $c$: constant to be found
- $\lambda$: "lambda", the rate in an exponential density
- $u$, $du$: new variable in a substitution, and its small step
- $[X]$: "floor of X", greatest whole number not above $X$

## To remember
- density: never negative, total area 1. check both
- probability is area. one point has probability 0, so $<$ and $\le$ agree for a continuous variable. $f(x)$ may be above 1
- split the integral where the formula changes, never elsewhere by habit
- $E(X) = \int xf(x)\,dx$. $V(X) = \int x^2f(x)\,dx - \mu^2$
- unknown constant: area = 1, then check the sign
- $F(x)$ is the area up to $x$, $f = F'$ where $f$ has no jump

## Test yourself
1. $f(x) = \frac{x + 1}{4}$ on $[0, 2]$, 0 elsewhere. $P(X > \frac12)$ and $P(X > \frac14)$ -> $\frac14[\frac{x^2}{2} + x]_{1/2}^{2} = \frac14(4 - \frac58) = \frac{27}{32}$. second by the complement: $1 - \frac14(\frac{1}{32} + \frac14) = 1 - \frac{9}{128} = \frac{119}{128}$
2. rating on $[0, 2]$: $f(x) = cx^2$ for $0 \le x \le 1$, $c(2 - x)$ for $1 < x \le 2$, 0 elsewhere. $c$, $P(\frac12 < X < \frac32)$, $E(X)$ -> area $\frac{c}{3} + \frac{c}{2} = \frac{5c}{6}$, $c = \frac65$. split at 1: $\frac65(\frac{7}{24} + \frac38) = \frac65 \times \frac23 = \frac45$. $E = \frac65(\frac14 + \frac23) = \frac65 \times \frac{11}{12} = 1.1$
3. laptop's years of good service: $f(x) = \frac{1}{4.5}e^{-x/4.5}$ for $x > 0$, 0 elsewhere. at most 2.5 years, from 4 to 6 years, at least 6.75 years -> antiderivative $-e^{-x/4.5}$. $1 - e^{-2.5/4.5} \approx 0.4262$. $e^{-4/4.5} - e^{-6/4.5} \approx 0.1475$. $e^{-1.5} \approx 0.2231$
4. $f(x) = \frac{x}{4}$ on $[0, \sqrt8]$, 0 elsewhere. show it is a density. $P(X < 1)$, $E(X)$, $V(X)$ -> never negative there, area $\frac{8}{8} = 1$. $[\frac{x^2}{8}]_0^1 = \frac18$. $E = [\frac{x^3}{12}]_0^{\sqrt8} = \frac{8\sqrt8}{12} \approx 1.886$. $E(X^2) = [\frac{x^4}{16}]_0^{\sqrt8} = 4$. $V = 4 - \frac{32}{9} = \frac49$
5. $F(x) = \frac{x^3}{8}$ on $[0, 2]$, 0 below, 1 above. $P(X > 1)$, the density, the median -> $1 - \frac18 = \frac78$. $f = \frac{3x^2}{8}$ on $[0, 2]$, the $kx^2$ density from earlier. $\frac{m^3}{8} = \frac12$, $m = \sqrt[3]{4} \approx 1.587$
6. find the error: "$f(2) = 1.5$, so the probability of 2 is 1.5, impossible, so $f$ is not a density" -> $f(2)$ is a height, not a probability. $P(X = 2) = 0$. a density may be above 1 while its total area is 1
7. discrete or continuous, sum or integral: (a) failed sign-ins in an hour (b) time to answer one request. for which one does $P(X < 3) = P(X \le 3)$ always hold? -> (a) discrete, sum. (b) continuous, integral. always for (b). for (a) they differ by $P(X = 3)$
8. from memory: sketch a density with an area shaded from $a$ to $b$, and under it the CDF. where is the shaded area on the CDF? -> height climbed from $a$ to $b$, $F(b) - F(a)$
