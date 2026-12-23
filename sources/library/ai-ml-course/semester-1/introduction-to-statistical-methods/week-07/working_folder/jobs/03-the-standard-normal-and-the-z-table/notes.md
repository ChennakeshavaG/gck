# Facts for "The standard normal distribution and the z table"

Fragments on purpose: facts only, no wording to reuse. Table values to 4 decimals. An answer built from table values can differ from a computer's in the last decimal.

## Links (full addresses, use each once or more)
- the normal distribution: $\mu$, $\sigma$, $N(\mu, \sigma^2)$, density, 68, 95, 99.7 rule, the heights (mean 164, SD 6), why areas need a table: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/
- cumulative distribution function (CDF), $F$: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/02-the-cumulative-distribution-function/
- density, a single point has probability 0, substitution, exponential density: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/
- rules for $E(aX + b)$ and $V(aX + b)$: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/
- z-score of a data column, standardization: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/

## What problem this solves
- heights from the post before (link): normal, mean 164 cm, SD 6 cm. share of people below 155 cm?
- 155 is 9 cm below the mean, $9/6 = 1.5$ SDs. the 68, 95, 99.7 rule covers only 1, 2 and 3 SDs
- area under a normal curve depends only on how many SDs the ends are from the mean. so one curve, one table, for every normal distribution
- answer comes after the negative values: 0.0668

## One curve for all of them. Figure `axes`
- take away the mean, divide by the SD:

$$
Z = \frac{X - \mu}{\sigma}
$$

- **standardizing**. $z$ = number of SDs above the mean (positive) or below it (negative). 0 = at the mean. same number as the z-score of a data column (link)
- no unit: cm divided by cm
- heights: 170 gives $\frac{170 - 164}{6} = 1$. 155 gives $\frac{155 - 164}{6} = -1.5$. 164 gives 0
- back again: $x = \mu + z\sigma$. $z = -1.5$ gives $164 - 9 = 155$
- `axes`: one bell, two axes under it. top cm, bottom $z$. shaded: below 155 cm, the same area as below $z = -1.5$
- probability carries over, because $\sigma > 0$ keeps the direction of the inequality:

$$
P(X \le x) = P\left(Z \le \frac{x - \mu}{\sigma}\right)
$$

- mean and variance of $Z$, for any $X$ with a mean and an SD above 0, normal or not (rules, link):

$$
\begin{aligned}
E(Z) &= \frac{E(X) - \mu}{\sigma} = 0 \\
V(Z) &= \frac{V(X)}{\sigma^2} = \frac{\sigma^2}{\sigma^2} = 1
\end{aligned}
$$

- subtracting a constant does not change the variance. dividing by $\sigma$ divides the variance by $\sigma^2$
- if $X$ is normal, $Z$ is normal too. general fact: $X \sim N(\mu, \sigma^2)$, $a \ne 0$, then $aX + b \sim N(a\mu + b, a^2\sigma^2)$
- **standard normal distribution**: the normal distribution with mean 0 and variance 1. $Z \sim N(0, 1)$. SD also 1
- density, the normal density with $\mu = 0$ and $\sigma = 1$, so no $\sigma$ left in it:

$$
f(z) = \frac{1}{\sqrt{2\pi}}\, e^{-\frac{z^2}{2}}
$$

- peak $\approx 0.3989$ at $z = 0$

### Standardizing does not make a variable normal
- shape stays. only the centre and the scale change
- exponential density with rate 2 (link): mean 0.5, SD 0.5. value 1 has $z = 1$. true $P(X \le 1) = 1 - e^{-2} \approx 0.8647$. z table: 0.8413. wrong tool
- z table: only when $X$ itself is normal, or close to it

### Deeper: why the $\sigma$ disappears
- area for $X$ from $-\infty$ to $x$, substitution (link) $t = \frac{u - \mu}{\sigma}$, $du = \sigma\,dt$
- the $\sigma$ from $du$ cancels the $\sigma$ in $\frac{1}{\sigma\sqrt{2\pi}}$. upper end becomes $\frac{x - \mu}{\sigma}$

$$
\begin{aligned}
&\int_{-\infty}^{x} \frac{1}{\sigma\sqrt{2\pi}}\, e^{-\frac{(u - \mu)^2}{2\sigma^2}}\,du \\
&= \int_{-\infty}^{(x - \mu)/\sigma} \frac{1}{\sqrt{2\pi}}\, e^{-\frac{t^2}{2}}\,dt
\end{aligned}
$$

## What the table holds, and how to read it. Figure `lookup`
- $F$ = the CDF (link) of $Z$:

$$
F(z) = P(Z \le z) = \int_{-\infty}^{z} \frac{1}{\sqrt{2\pi}}\, e^{-\frac{t^2}{2}}\,dt
$$

- area to the **left** of $z$. no ready formula, so worked out once by computer and printed: **z table**, also standard normal table
- many books and the revision page write $\Phi(z)$, "phi of z", for the same thing
- first step for a normal variable that is not standard: turn its values into $z$. the table knows only $Z$
- reading $P(Z \le 1.12)$:
  - split $1.12 = 1.1 + 0.02$
  - row = 1.1, the whole number and first decimal. column = .02, the second decimal
  - where they cross: 0.8686. so 86.86% of the area lies left of 1.12
- `lookup`: rows 0.9 to 1.3, columns .00 to .04, row 1.1 and column .02 lit
- outside the table = $z$. inside the table = areas. never the other way round
- $z$ with one decimal, such as 0.8: column .00. $z$ with three or more: round to two decimals first
- $<$ and $\le$ give the same number: one point has area 0 (link). true for every continuous variable, not for a count such as a Poisson one
- landmarks: $F(0) = 0.5$. $F(1) = 0.8413$. $F(2) = 0.9772$. $F(3) = 0.9987$
- $F$ always rises with $z$, stays between 0 and 1
- past the last row, about 3.9: left area as good as 1, right area as good as 0
- some printed tables have 0.9773 for $F(2)$ and 0.9986 for $F(3)$: last decimal only. use the values of the table in hand

### Table values used in this post
| $z$ | $F(z)$ |
| --- | --- |
| 0.40 | 0.6554 |
| 0.50 | 0.6915 |
| 0.65 | 0.7422 |
| 1.00 | 0.8413 |
| 1.09 | 0.8621 |
| 1.25 | 0.8944 |
| 1.50 | 0.9332 |
| 1.65 | 0.9505 |
| 1.75 | 0.9599 |
| 1.82 | 0.9656 |
| 1.96 | 0.9750 |
| 2.06 | 0.9803 |
| 2.75 | 0.9970 |

## Left or right, positive or negative. Figures `cases` and `mirror`
- many tables print only $z \ge 0$ and only left areas. everything else comes from two facts: total area 1, and the curve is symmetric about 0
- question for the reader, before `cases`: four areas, less than 1.75, less than $-1.25$, more than 2.06, more than $-1.82$. which are above 0.5? answer: the first and the last. sketch before reading any number
- `cases`: the four areas shaded, with their values

### Less than a positive value
- $P(Z < 1.75) = F(1.75) = 0.9599$. row 1.7, column .05. straight from the table

### Less than a negative value. Figure `mirror`
- $P(Z < -1.25)$. no negative rows. fold the picture at 0: left of $-1.25$ has the same size as right of $1.25$
- table gives left of 1.25, the rest is 1 minus that:

$$
\begin{aligned}
P(Z < -1.25) &= P(Z > 1.25) \\
&= 1 - F(1.25) \\
&= 1 - 0.8944 = 0.1056
\end{aligned}
$$

- the rule, for every $z$:

$$
F(-z) = 1 - F(z)
$$

- `mirror`: the two equal tails, 0.1056 each. line underneath: what the table gives, 0.8944, and the rest
- slip: $F(-1.25) = -F(1.25)$. an area is never negative. $z$ can be, $F(z)$ cannot
- some tables do print negative rows. then read $F(-1.25) = 0.1056$ straight off

### More than a positive value
- $P(Z > 2.06) = 1 - F(2.06) = 1 - 0.9803 = 0.0197$
- why 1 minus: table gives the left side, the question asks for the right side, both together 1
- 0.9803 used as the answer: the wrong side

### More than a negative value
- $P(Z > -1.82)$. two steps:

$$
\begin{aligned}
P(Z > -1.82) &= 1 - F(-1.82) \\
&= 1 - [1 - F(1.82)] \\
&= F(1.82) = 0.9656
\end{aligned}
$$

- keep the bracket: $1 - 1 + F(1.82)$
- shortcut from the picture: right of $-1.82$ folds onto left of $1.82$. same area, one lookup
- by the numbers: $F(-1.82) = 0.0344$, $1 - 0.0344 = 0.9656$

### All four in one table, $a$ positive
| Asked | Do | Size |
| --- | --- | --- |
| $P(Z < a)$ | $F(a)$ | above 0.5 |
| $P(Z < -a)$ | $1 - F(a)$ | below 0.5 |
| $P(Z > a)$ | $1 - F(a)$ | below 0.5 |
| $P(Z > -a)$ | $F(a)$ | above 0.5 |

- check: does the shaded part of the sketch contain 0? yes, answer above 0.5. no, below 0.5
- two more, same way: $P(Z > 1.09) = 1 - 0.8621 = 0.1379$. $P(Z < -1.65) = 1 - 0.9505 = 0.0495$

### The heights answered
- $P(X < 155) = P(Z < -1.5) = 1 - F(1.5) = 1 - 0.9332 = 0.0668$
- about 67 people in 1000. between the 16% below 1 SD and the 2.5% below 2 SDs, as it should be

## Between two values. Figure `between`
- $a \le b$:

$$
P(a \le Z \le b) = F(b) - F(a)
$$

- why: $F(b)$ is everything left of $b$, including the part left of $a$. take that part away
- larger value first. a negative answer means the order was wrong
- subtract the areas, never the $z$ values: $F(b) - F(a)$ is not $F(b - a)$

### One negative, one positive
- $-1.00$ to $1.96$. first $F(-1.00) = 1 - 0.8413 = 0.1587$

$$
\begin{aligned}
P(-1.00 \le Z \le 1.96) &= 0.9750 - 0.1587 \\
&= 0.8163
\end{aligned}
$$

- `between`: left of 1.96, less left of $-1.00$, equals the strip between

### Both positive
- $1.25$ to $2.75$: $0.9970 - 0.8944 = 0.1026$. computer 0.1027, rounding

### Both negative
- $-1.50$ to $-0.50$: folds onto $0.50$ to $1.50$, $0.9332 - 0.6915 = 0.2417$
- long way: $F(-0.50) - F(-1.50) = 0.3085 - 0.0668 = 0.2417$

### Equal distances each side of 0
- $c > 0$: $P(-c \le Z \le c) = F(c) - [1 - F(c)] = 2F(c) - 1$
- $c = 1$: $2 \times 0.8413 - 1 = 0.6826$, the 68% (0.6827 by computer)
- $c = 1.96$: $2 \times 0.9750 - 1 = 0.95$

### Outside two values
- below $a$ or above $b$: the two do not overlap, so add the tails, $F(a) + 1 - F(b)$. or 1 minus the area between
- below $-1.96$ or above $1.96$: $0.025 + 0.025 = 0.05$

## The other kinds of table
- same curve, another area printed. check before use. look up $z = 0$ and $z = 1$:

| The table gives | at $z = 0$ | at $z = 1$ |
| --- | --- | --- |
| left of $z$, used here | 0.5 | 0.8413 |
| from 0 to $z$ | 0 | 0.3413 |
| right of $z$ | 0.5 | 0.1587 |

- $z = 0$ alone does not separate the first from the third: both 0.5. first rises with $z$, third falls
- from 0 to $z$, for $z \ge 0$: left area = entry + 0.5. half the area lies left of 0
- with a table from 0 to $z$, the same answers:
  - $P(Z > 1.09) = 0.5 - 0.3621 = 0.1379$
  - $P(Z < -1.65) = 0.5 - 0.4505 = 0.0495$
  - $-1.00$ to $1.96$, on both sides of 0: add, $0.3413 + 0.4750 = 0.8163$
  - $1.25$ to $2.75$, same side of 0: subtract, $0.4970 - 0.3944 = 0.1026$

## From an area back to z. Figure `backwards`
- the question turned round: area known, $z$ wanted. such as: which $z$ has 95% of the area to its left?
- three steps:
  1. turn what is given into a **left area**. sketch
  2. find that area, or the nearest one, **inside** the table
  3. read the $z$ off the row and the column

### Left area above 0.5
- 0.95: inside the table 0.9495 at 1.64, 0.9505 at 1.65. 0.9500 exactly halfway, so $z = 1.645$
- `backwards`: the bell with 0.95 shaded, and row 1.6 with the two entries boxed
- 0.975: printed exactly, $z = 1.96$
- 0.90: 0.8997 at 1.28, 0.9015 at 1.29. nearest: $z = 1.28$ (computer 1.2816)

### Left area below 0.5
- $z$ is negative. the table starts at 0.5, so look up 1 minus the area, then put a minus sign
- 0.20: look up 0.80. 0.7995 at 0.84, 0.8023 at 0.85. nearest 0.84, so $z = -0.84$

### Right area given
- left = 1 minus right
- 0.05 on the right: left 0.95, $z = 1.645$
- 0.01 on the right: left 0.99. 0.9898 at 2.32, 0.9901 at 2.33. $z = 2.33$
- 0.80 on the right: left 0.20, $z = -0.84$

### Middle area given, same distance each side of 0
- $P(-c \le Z \le c) = m$. outside $1 - m$, half in each tail, so $F(c) = m + \frac{1 - m}{2} = \frac{1 + m}{2}$
- 0.95 in the middle: 0.025 in each tail, left of $c$ 0.975, $c = 1.96$
- slip: 0.95 looked up directly gives 1.645, which leaves 0.05 in one tail

### One end known
- $P(-1 \le Z \le c) = 0.70$. $F(c) - F(-1) = 0.70$, so $F(c) = 0.70 + 0.1587 = 0.8587$
- 0.8577 at 1.07, 0.8599 at 1.08. nearest $c = 1.07$

### Values met again and again
| Left area | $z$ | Middle area, $-z$ to $z$ |
| --- | --- | --- |
| 0.90 | 1.28 | 0.80 |
| 0.95 | 1.645 | 0.90 |
| 0.975 | 1.96 | 0.95 |
| 0.99 | 2.33 | 0.98 |
| 0.995 | 2.576 | 0.99 |

- 0.995 in the table: 0.9949 at 2.57, 0.9951 at 2.58. halfway 2.575. computer 2.576
- back to the original unit: $x = \mu + z\sigma$. 90% of the heights lie below $164 + 1.28 \times 6 \approx 171.7$ cm
- longer problems, with any mean and SD: next post (name only, no link: working with any normal distribution)

## Checking with Python
- `cdf`: from $z$ to left area. `inv_cdf`: from left area to $z$
- `NormalDist()` with nothing inside: mean 0, SD 1

```python
from statistics import NormalDist

Z = NormalDist()
print(round(Z.cdf(1.12), 4))       # 0.8686
print(round(Z.cdf(-1.25), 4))      # 0.1056
print(round(1 - Z.cdf(2.06), 4))   # 0.0197
print(round(Z.inv_cdf(0.95), 3))   # 1.645
```

## Figures, in order
- `axes`: one bell, heights and $z$ on two axes, below 155 shaded
- `lookup`: a piece of the table, row 1.1 and column .02
- `cases`: four areas: left and right, positive and negative
- `mirror`: the tail of $-1.25$ and its equal on the other side
- `between`: one left area less another
- `backwards`: from 0.95 to 1.645

## Symbols
- $Z$: "Z", the standard normal variable, mean 0, SD 1
- $z$: one value of $Z$: how many SDs from the mean
- $f(z)$: density of $Z$, height of the curve
- $F(z)$: "capital F of z", $P(Z \le z)$, area to the left. here always for $Z$
- $\Phi(z)$: "phi of z", another name for $F(z)$
- $N(0, 1)$: normal with mean 0 and variance 1
- $\mu$, $\sigma$: mean and SD of $X$

## To remember
- $z = \frac{x - \mu}{\sigma}$, then the table. only for a normal $X$
- table: left area. row = first decimal, column = second
- right: 1 minus. negative: $F(-z) = 1 - F(z)$. between: $F(b) - F(a)$
- sketch first: 0 inside the shaded part means above 0.5 for a single left or right area. not a test for an area between two values
- backwards: make a left area, find it inside the table, read $z$ off the edges. below 0.5: $z$ negative

## Test yourself
The values needed are in the small table and the examples of the post.
1. sketch, then find: (a) $P(Z < 0.65)$ (b) $P(Z > -0.40)$ (c) $P(Z < -1.75)$ (d) $P(Z > 1.5)$ -> 0.7422. 0.6554. $1 - 0.9599 = 0.0401$. $1 - 0.9332 = 0.0668$
2. $P(-0.50 \le Z \le 1.25)$, and $P(-1.96 \le Z \le -1.00)$ -> $0.8944 - 0.3085 = 0.5859$. $0.9750 - 0.8413 = 0.1337$
3. $z$ with (a) 0.10 of the area to its left (b) 0.025 to its right (c) $\pm c$ holding the middle 0.80 -> $-1.28$. 1.96. left of $c$ 0.90, $c = 1.28$
4. a table shows 0.4032 at $z = 1.30$. which kind? what is $P(Z > 1.30)$? -> from 0 to $z$: a left area at a positive $z$ is above 0.5, and a right area at 1.30 is smaller than the 0.1587 at 1. $0.5 - 0.4032 = 0.0968$
5. the machine of the post before: normal, mean 1150, SD 150. share of months below 1375? -> $z = 1.5$, 0.9332
6. waiting times, exponential, mean 10, SD 10. somebody finds $P(\text{below } 20)$ with $z = 1$ and the table: 0.8413. what is wrong? -> not normal. standardizing keeps the shape. true value $1 - e^{-2} \approx 0.8647$
7. draw from memory: why $F(-z) = 1 - F(z)$ -> bell, equal tails outside $-z$ and $z$. right tail = 1 minus everything left of $z$
