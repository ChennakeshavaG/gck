# Facts for "Working with any normal distribution"

Fragments on purpose: facts only, no wording to reuse. Areas from the z table: $z$ to two decimals, area to four. A computer can differ in the last decimal.

## Links (full addresses, use each once or more)
- z table, standardizing, $F(z)$, left, right, between, outside, and from an area back to $z$: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/
- the normal distribution, $N(\mu, \sigma^2)$ with the variance second, 68, 95, 99.7 rule, "to the nearest cm" as a strip: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/
- a single point has probability 0 for a continuous variable: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/
- percentile, first met as the median, the 50th: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/

## What problem this solves
- the z table (link) answers questions about $Z$ only. real questions: marks, salaries, resistances, each with its own mean and SD, asked in words
- two directions:
  - value known, area wanted: what share scored below 91?
  - area known, value wanted: which mark starts the top 5%? or the mean or the SD itself is missing
- the table was explained in the post before: one-line reminder only. $F(z)$ = area left of $z$
- condition for everything here: $X$ is normal, or close to it

## Four steps
1. write what is asked, as a probability of $X$: $P(X > 45)$. note $\mu$ and $\sigma$
2. sketch the bell, shade the part asked for
3. each limit into $z = \frac{x - \mu}{\sigma}$
4. read $F$ for each $z$, then put together by the sketch
- last: back to the words. a share, a percentage, or a number of people. does it fit the sketch?
- check in step 1: is the second number given the SD or the variance?
- reminder of the readings, for any $z$ values $a$ and $b$, $a \le b$, with $F(-z) = 1 - F(z)$ for a negative one:

| Asked | Do |
| --- | --- |
| below $b$ | $F(b)$ |
| above $a$ | $1 - F(a)$ |
| between $a$ and $b$ | $F(b) - F(a)$ |
| outside $a$ and $b$ | $F(a) + 1 - F(b)$ |

### Table values used in this post
| $z$ | $F(z)$ |
| --- | --- |
| 0.71 | 0.7611 |
| 0.80 | 0.7881 |
| 1.00 | 0.8413 |
| 1.20 | 0.8849 |
| 1.25 | 0.8944 |
| 1.40 | 0.9192 |
| 1.43 | 0.9236 |
| 1.50 | 0.9332 |
| 1.60 | 0.9452 |
| 1.75 | 0.9599 |
| 2.00 | 0.9772 |
| 2.25 | 0.9878 |
| 2.40 | 0.9918 |
| 2.50 | 0.9938 |
| 3.00 | 0.9987 |

## First example, all four steps. Figure `limits`
- $X$ normal, $\mu = 30$, $\sigma = 5$. wanted: $P(26 \le X \le 40)$ and $P(X > 45)$

### Between 26 and 40
- $26$: $z = \frac{26 - 30}{5} = -0.8$. minus sign: 26 is below the mean
- $40$: $z = \frac{40 - 30}{5} = 2$
- $F(-0.8) = 1 - 0.7881 = 0.2119$

$$
\begin{aligned}
P(26 \le X \le 40) &= P(-0.8 \le Z \le 2) \\
&= F(2) - F(-0.8) \\
&= 0.9772 - 0.2119 \\
&= 0.7653
\end{aligned}
$$

- computer 0.7654. a table that prints 0.9773 for $F(2)$ also gives 0.7654
- `limits`: the bell with $x$ and $z$ on two axes. grey part = what is taken away
- why subtract from $F(2)$: it holds everything left of 40, including what lies left of 26. take that part away, the strip remains
- slip: the minus sign of $-0.8$ dropped. $0.9772 - 0.7881 = 0.1891$, the strip from 34 to 40. the sketch shows it: the mean lies inside 26 to 40, so far more than 0.19

### Above 45
- $z = \frac{45 - 30}{5} = 3$. $P(X > 45) = 1 - F(3) = 1 - 0.9987 = 0.0013$
- about 1 in 1000 (computer 0.00135). 0.0014 from a table that prints 0.9986
- 3 SDs above the mean, so tiny, as the 68, 95, 99.7 rule (link) says

## Below, above, between, in words
- test scores, mean 30, SD 4:
  - below 40: $z = 2.5$, $F(2.5) = 0.9938$
  - above 38: $z = 2$, $1 - 0.9772 = 0.0228$
- another test, mean 75, SD 4, between 70 and 80: $z = -1.25$ and $1.25$, $0.8944 - 0.1056 = 0.7888$ (computer 0.7887)
- words to signs. for a continuous variable "more than" and "at least" give the same number: one point has probability 0 (link)

| Words | Area |
| --- | --- |
| below, less than, at most | left |
| above, more than, at least, exceeds | right |
| between, from ... to | between |
| outside, rejected, defective | both tails |

### Exactly one value, and a limit past the table
- rainfall in July, normal, mean 12 cm, SD 1.25 cm
- above 15: $z = 2.4$, $1 - 0.9918 = 0.0082$
- between 13 and 18: $z = 0.8$ and $4.8$. 4.8 is past the end of the table, $F = 1$ to four decimals. $1 - 0.7881 = 0.2119$
- exactly 12: 0. no table needed. continuous variable, one point, no width, so no area (link). although 12 is the mean and the curve is highest there

## How many people. Figure `groups`
- share times the size of the group = expected number. multiply at the end, then round to whole people
- 750 students, marks normal, mean 45, SD 5:
  - above 45: the mean, so half. $0.5 \times 750 = 375$. below 45: also 375. no table
  - 35 to 50: $z = -2$ and $1$. $F(-2) = 0.0228$. $0.8413 - 0.0228 = 0.8185$. $0.8185 \times 750 = 613.9$, about 614
  - above 50: $z = 1$, $0.1587 \times 750 = 119.0$, about 119
- an expected number, not a promise: a real group of 750 will be a little off

### Variance given, not the SD
- salaries of 500 people, normal, mean 20 lakhs a year, **variance 4**. the formula needs the SD: $\sigma = \sqrt{4} = 2$
- above 22: $z = \frac{22 - 20}{2} = 1$, $0.1587 \times 500 = 79.35$, about 79
- below 16: $z = -2$, $0.0228 \times 500 = 11.4$, about 11
- 16 to 22: $0.8185 \times 500 = 409.25$, about 409
- `groups`: the three groups as areas
- $79 + 11 + 409 = 499$, one short of 500. only rounding: before rounding $79.35 + 11.4 + 409.25 = 500$. no fault in the data
- slip: 4 used as the SD. above 22 then has $z = 0.5$, share 0.3085, 154 people, about twice too many
- $N(20, 4)$: the second number is the variance (link)

## From a share back to a value. Figure `cutoff`
- marks normal, mean 73, SD 8. first two forward questions:
  - below 91: $z = 2.25$, 0.9878. "most students scored below 91": true
  - 65 to 89: $z = -1$ and $2$, $0.9772 - 0.1587 = 0.8185$ (computer 0.8186)
- now backwards: only the top 5% make a list. which mark starts it?
- the same steps in reverse:
  1. turn the share into a **left area**. top 5% means 95% to the left
  2. left area to $z$, from inside the table (link): 0.95 gives 1.645
  3. $z$ to value: $x = \mu + z\sigma$, which is $z = \frac{x - \mu}{\sigma}$ solved for $x$

$$
\begin{aligned}
x &= 73 + 1.645 \times 8 \\
&= 86.16 \approx 86.2
\end{aligned}
$$

- `cutoff`: area first, then $z$, then the mark
- check forward: $\frac{86.16 - 73}{8} = 1.645$. and 86.2 is above the mean, as a top 5% mark must be
- slip: 0.05 looked up as a left area gives $z = -1.645$ and $59.84$: the mark with 5% below it, the bottom 5%, not the top
- middle 90% of the marks: 5% in each tail, $73 \pm 1.645 \times 8$, from 59.84 to 86.16
- $z$ values used in this direction, from the post before:

| Left area | $z$ |
| --- | --- |
| 0.01 | $-2.33$ |
| 0.10 | $-1.28$ |
| 0.90 | 1.28 |
| 0.95 | 1.645 |
| 0.975 | 1.96 |

### Percentiles
- **percentile** (link: the median is the 50th): the value with that percentage of the distribution below it. the 90th percentile has 90% below it. so already a left area
- heights of a group of men, normal, mean 175 cm, SD 7 cm
- 90th percentile: $z = 1.28$, $175 + 1.28 \times 7 = 183.96$ cm (computer 183.97)
- forward, with $z$ that does not come out even, rounded to two decimals:
  - above 185: $\frac{10}{7} = 1.4286$, use 1.43. $1 - 0.9236 = 0.0764$ (computer 0.0766)
  - 170 to 180: $\frac{5}{7} = 0.714$, use 0.71. $0.7611 - 0.2389 = 0.5222$ (computer 0.5249)
- rounding $z$ moves the answer in the third decimal at times. normal for table work

## When the mean or the SD is the unknown
- $z = \frac{x - \mu}{\sigma}$ joins four numbers: $x$, $\mu$, $\sigma$, $z$. a given area fixes $z$. know two of the other three, find the last
- one equation finds one unknown. two unknowns need two areas
- always: area to a left area, left area to $z$ **with its sign**, then the equation

| Unknown | Formula |
| --- | --- |
| value | $x = \mu + z\sigma$ |
| mean | $\mu = x - z\sigma$ |
| SD | $\sigma = \frac{x - \mu}{z}$ |

- the SD row needs $z \ne 0$: at the mean $x - \mu$ and $z$ are both 0 and tell nothing about the spread

### The mean from an area
- a machine fills packets marked 500 g. fill normal, SD 4 g. at most 1% of packets may hold less than 500 g. lowest mean to set the machine to?
- limit case, left area of 500 is 0.01: $z = -2.33$, negative since 500 must lie below the mean

$$
\begin{aligned}
-2.33 &= \frac{500 - \mu}{4} \\
\mu &= 500 + 2.33 \times 4 \\
&= 509.32
\end{aligned}
$$

- set to about 509.3 g, 9.3 g more than printed. price of the spread. a smaller SD needs less extra
- slip: $z = +2.33$ gives 490.68, a mean below 500, and then 99% of the packets are too light

### The SD from an area
- delivery time normal, mean 40 minutes. 10% of deliveries take more than 50. SD?
- right area 0.10, left area 0.90, $z = 1.28$

$$
\begin{aligned}
1.28 &= \frac{50 - 40}{\sigma} \\
\sigma &= \frac{10}{1.28} \approx 7.81
\end{aligned}
$$

- 7.81 minutes. an SD is positive: a negative one means the sign of $z$ is wrong
- picture as in `cutoff`: area and value known this time, the width of the bell not

### Both from two areas
- marks normal. 10% below 35, 5% above 80. mean and SD?
- 35: left area 0.10, $z = -1.28$. 80: left area 0.95, $z = 1.645$
- each: $x = \mu + z\sigma$

$$
\begin{aligned}
35 &= \mu - 1.28\sigma \\
80 &= \mu + 1.645\sigma
\end{aligned}
$$

- subtract the first from the second, $\mu$ drops out: $45 = 2.925\sigma$, $\sigma \approx 15.38$
- put back: $\mu = 35 + 1.28 \times 15.38 \approx 54.7$
- check with the other one: $54.69 + 1.645 \times 15.38 \approx 80$
- the mean is nearer to 35 than to 80: 80 is more SDs away

## Outside two limits. Figure `washers`
- washers, diameter normal. 200 measured: mean 0.500 cm, SD 0.005 cm, taken as the mean and SD of the whole process. allowed: 0.492 to 0.506 cm. share rejected?
- question for the reader before `washers`: which side rejects more, too small or too large?
- $z_1 = \frac{0.492 - 0.500}{0.005} = -1.6$. $z_2 = \frac{0.506 - 0.500}{0.005} = 1.2$. upper limit nearer to the mean in SDs, so more are too large
- inside: $F(1.2) - F(-1.6) = 0.8849 - 0.0548 = 0.8301$
- rejected: $1 - 0.8301 = 0.1699$, about 17%. of 200 washers, about 34
- or the two tails added: $0.0548 + 0.1151 = 0.1699$
- slip: stopping at 0.8301. that is the share accepted. the question asks for the rejected
- what it says about the process: not good enough for these limits, about 1 in 6 thrown away. two causes to look at:
  - centre: middle of the limits is 0.499, the mean 0.500. moving the mean to 0.499 gives $z = \pm 1.4$, inside $0.9192 - 0.0808 = 0.8384$, still about 16% rejected. small gain
  - spread: the real trouble. with the mean at 0.499, 95% inside needs $z = \pm 1.96$, so $\sigma = \frac{0.007}{1.96} \approx 0.0036$ cm, down from 0.005. the 0.007 is the distance from the middle to each limit
  - this is the SD from an area again

## Rounded measurements. Figure `rounding`
- resistances normal, mean 40 ohms, SD 2 ohms
- above 43: $z = 1.5$, $1 - 0.9332 = 0.0668$, 6.68%
- question for the reader before `rounding`: how many **exceed 43 when measured to the nearest ohm**? same number?
- to the nearest ohm: every value from 42.5 to 43.5 is noted as 43. so "noted above 43" = noted 44 or more = true value above 43.5
- $z = \frac{43.5 - 40}{2} = 1.75$, $1 - 0.9599 = 0.0401$, 4.01%
- the 2.67% between: true value above 43, noted as 43. grey strip in `rounding`
- a whole number after rounding stands for a strip 1 wide, half a unit each side:

| Noted | True value |
| --- | --- |
| above 43 | above 43.5 |
| 43 or more | above 42.5 |
| exactly 43 | 42.5 to 43.5 |
| below 43 | below 42.5 |

- noted exactly 43: $z = 1.25$ and $1.75$, $0.9599 - 0.8944 = 0.0655$ (computer 0.0656). not 0, since it is a strip. a true value of exactly 43 has probability 0
- other units: half of the unit rounded to. to the nearest 0.1: 0.05
- only when the question says the values are rounded. otherwise limits as given
- the same half unit comes back when a normal curve stands in for a count: next post (name only, no link: the normal approximation to the binomial)

## Checking with Python
- mean and SD go inside `NormalDist`. the SD, not the variance

```python
from statistics import NormalDist

X = NormalDist(30, 5)
print(round(X.cdf(40) - X.cdf(26), 4))   # 0.7654

marks = NormalDist(73, 8)
print(round(marks.cdf(91), 4))           # 0.9878
print(round(marks.inv_cdf(0.95), 2))     # 86.16
```

## Figures, in order
- `limits`: 26 to 40 on both axes, and the part taken away
- `groups`: three salary groups as areas
- `cutoff`: top 5%, from area to $z$ to mark
- `washers`: both tails shaded, limits in cm and in $z$
- `rounding`: 43 and 43.5 on a zoomed axis

## Symbols
- $X$: the variable in its own unit, normal here
- $x$: one value of $X$
- $\mu$: "mu", mean of $X$
- $\sigma$: "sigma", SD of $X$. $\sigma^2$ the variance
- $Z$, $z$: standard normal variable, and one value of it: SDs from the mean
- $F(z)$: "capital F of z", area left of $z$ under the standard normal curve

## To remember
- write, sketch, $z$, table. then answer in the words of the question
- SD in the formula. variance given: take the root first
- number of people: share times group size, round at the end
- backwards: left area, $z$ with its sign, $x = \mu + z\sigma$. the same equation finds $\mu$ or $\sigma$
- outside two limits: 1 minus the inside
- "to the nearest unit": move the limit by half a unit. one exact value of a continuous variable: 0

## Test yourself
1. device lifetimes, normal, mean 250 hours, SD 20. (a) $P(X > 200)$ (b) percentage from 250 to 300 (c) (b) again, if lifetimes are noted to the nearest hour: which limits? -> (a) $z = -2.5$, $F(2.5) = 0.9938$ (b) $0.9938 - 0.5 = 0.4938$, 49.4% (c) 249.5 to 300.5, 0.5042 by computer
2. battery life, normal, mean 12 hours, SD 3. percentage (a) above 15 (b) below 6 (c) 10 to 14. extra table value: $F(0.67) = 0.7486$ -> (a) $z = 1$, 15.87% (b) $z = -2$, 2.28% (c) $z = \pm 0.67$, $0.7486 - 0.2514 = 0.4972$, about 50% (computer 49.5%, since $z$ is $0.6667$)
3. instrument life, normal, mean 12 months, variance 4. (a) below 7 (b) 7 to 12 -> SD 2. (a) $z = -2.5$, $1 - 0.9938 = 0.0062$ (b) $0.5 - 0.0062 = 0.4938$
4. flow coefficient of a valve, normal, mean 496, SD 25. (a) at least 450 (b) 445.5 to 522. extra table values: $F(1.84) = 0.9671$, $F(2.02) = 0.9783$, $F(1.04) = 0.8508$ -> (a) $z = -1.84$, 0.9671 (b) $z = -2.02$ and $1.04$, $0.8508 - 0.0217 = 0.8291$
5. the 750 students, mean 45, SD 5: which mark starts the best 75? -> top 10%, left area 0.90, $z = 1.28$, $45 + 6.4 = 51.4$
6. (a) normal, SD 6, 20% of the values below 50 (left area 0.20: $z = -0.84$). mean? (b) normal, mean 60, 2.5% above 79.6. SD? -> (a) $50 + 0.84 \times 6 = 55.04$ (b) $z = 1.96$, $\frac{19.6}{1.96} = 10$
7. draw it: the washers with the mean moved to 0.499, both limits in cm and in $z$, rejected part shaded -> $z = -1.4$ and $1.4$, equal tails of 0.0808, together 0.1616
