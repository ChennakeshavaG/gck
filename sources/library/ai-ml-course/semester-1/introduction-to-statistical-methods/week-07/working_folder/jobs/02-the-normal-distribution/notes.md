# Facts for "The normal distribution"

Fragments on purpose: facts only, no wording to reuse. Numbers rounded to 4 decimals unless marked otherwise.

## Links (full addresses, use each once or more)
- density, area = probability, a single point has probability 0, histogram bars turning into a curve, integrals, substitution, the exponential density: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/
- symmetric and skewed shapes, why mean, median and mode meet: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/
- variance and standard deviation of data: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/
- mean and variance of a random variable: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/
- 3 sigma rule for outliers, built on the same three percentages: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/
- prior chances, posterior: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/
- Poisson: counts, mean and variance both $\lambda$: /library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/01-the-poisson-distribution/

## What problem this solves. Figure `heights`
- heights of 1000 adults, mean 164 cm, standard deviation (SD) 6 cm. made-up data, drawn by a computer
- most people near 164. fewer and fewer further out, about the same on both sides
- `heights`: grey bars = the people, bars 2 cm wide. smooth curve on top, set by only two numbers, 164 and 6
- question: with only the mean and the SD known, what share of people lies between 158 and 170? answer comes with the 68, 95, 99.7 rule
- same shape elsewhere: weights at one age, lengths of machined parts, errors when one thing is measured again and again
- why it turns up: a quantity that is the sum of many small effects, roughly independent, none much larger than the rest, comes out close to normal. height: many genes, food, health
- not everything: incomes, prices, waiting times have a long tail to the right (skew, link)
- more data does not make a quantity normal. a large sample of incomes is still skewed, with a smoother histogram

## The density
- $X$ continuous (link), any real value

$$
f(x) = \frac{1}{\sigma\sqrt{2\pi}}\, e^{-\frac{(x - \mu)^2}{2\sigma^2}}
$$

- for $-\infty < x < \infty$. $\mu$ any real number, $\sigma > 0$. $\pi \approx 3.14159$, $e \approx 2.71828$
- **normal distribution**. also **Gaussian**. graph: **normal curve**, bell-shaped
- $\mu$ = mean of $X$, $\sigma$ = SD of $X$, $\sigma^2$ = variance
- the exponent in other books: $-\frac{1}{2}\left(\frac{x - \mu}{\sigma}\right)^2$. the same thing
- reading the formula, one part at a time:
  - $x - \mu$: distance from the mean
  - squared: 5 above and 5 below give the same height, so symmetric about $\mu$
  - divided by $\sigma$ inside the square: distance measured in SDs
  - minus sign: height falls as the distance grows. at $x = \mu$ the exponent is 0, $e^0 = 1$, the highest point
  - $e$ to any power is above 0: the curve comes near the axis and never touches it
  - front factor $\frac{1}{\sigma\sqrt{2\pi}}$: makes the total area 1. also the height of the peak, $\approx \frac{0.3989}{\sigma}$
- total area 1, half on each side of $\mu$: $P(X < \mu) = P(X > \mu) = 0.5$

### Heights, $\mu = 164$, $\sigma = 6$
- at the mean: $\frac{1}{6\sqrt{2\pi}} \approx 0.0665$ per cm
- at 170, 1 SD away:

$$
\begin{aligned}
f(170) &= 0.0665 \times e^{-\frac{36}{72}} \\
&= 0.0665 \times 0.6065 \approx 0.0403
\end{aligned}
$$

- at 158: also 0.0403
- height as a share of the peak, same for every normal curve: 1 SD away 0.6065, 2 SDs 0.1353, 3 SDs 0.0111

### The notation
- $X \sim N(\mu, \sigma^2)$: "X is normally distributed with mean mu and variance sigma squared". $\sim$: "is distributed as"
- second number = variance here. heights: $N(164, 36)$, SD $\sqrt{36} = 6$
- slip: $N(22, 12)$ read as SD 12. SD is $\sqrt{12} \approx 3.46$
- some books and most software take the SD as the second number. Python `NormalDist(164, 6)`: SD. check which one

## What the mean and the SD do
### The mean. Figure `slide`
- `slide`: means 158, 164, 170, all with SD 6. same shape, same height, moved left or right
- $\mu$ moves the curve. does not change its shape

### The SD. Figure `widen`
- question for the reader, before `widen`: SD doubled from 6 to 12, mean the same. what happens to the peak?
- `widen`: SDs 3, 6, 12, all with mean 164. rings: 1 SD either side of the mean
- peak heights 0.1330, 0.0665, 0.0332. SD doubled, peak halved
- why: total area stays 1. wider, so lower
- a very small SD gives a density above 1: $\sigma = 0.1$, peak $\approx 3.99$. allowed, a density is not a probability
- rings = the places where the bend changes: arching over between them, curving outward beyond them. exactly at $\mu - \sigma$ and $\mu + \sigma$. gives a way to read $\sigma$ off a drawn curve
- deeper: second derivative of $f$ is $f(x)\left[\frac{(x - \mu)^2}{\sigma^4} - \frac{1}{\sigma^2}\right]$, zero only when $(x - \mu)^2 = \sigma^2$

### Mean, median, mode
- all three equal $\mu$. symmetric: mean and median at the centre. one peak, at the centre: mode there too (link)
- the other way fails: equal mean, median and mode do not prove a normal shape

## 68, 95, 99.7. Figure `strips`
- for **every** normal distribution, whatever $\mu$ and $\sigma$:

| within | range | area | rounded |
| --- | --- | --- | --- |
| 1 SD | $\mu \pm \sigma$ | 0.6827 | 68% |
| 2 SDs | $\mu \pm 2\sigma$ | 0.9545 | 95% |
| 3 SDs | $\mu \pm 3\sigma$ | 0.9973 | 99.7% |

- **68, 95, 99.7 rule**, also the **empirical rule**
- why the same for all: changing $\mu$ slides, changing $\sigma$ stretches sideways and lowers by the same factor. area between marks counted in SDs does not change
- answer for the heights: 158 to 170 is $\mu \pm \sigma$, about 68%, about 680 of 1000 people. in the data behind `heights`: 680
- `strips`: monthly output of a machine, mean 1150, SD 150. marks at 700, 850, 1000, 1150, 1300, 1450, 1600
- 1000 to 1300: 68%. 850 to 1450: 95%. 700 to 1600: 99.7%
- strips on each side, from the middle: 34, 13.5, 2.35, 0.15 percent
- where they come from: $68 / 2 = 34$. $(95 - 68)/2 = 13.5$. $(99.7 - 95)/2 = 2.35$. $(100 - 99.7)/2 = 0.15$. each side adds to 50
- made from rounded numbers. closer values: 34.13, 13.59, 2.14, 0.13
- half and strips give other areas. above 1300: $50 - 34 = 16\%$. below 850: $50 - 47.5 = 2.5\%$. 1000 to 1450: $34 + 34 + 13.5 = 81.5\%$
- question for the reader, answer later in the text or in Test yourself: share between 1300 and 1450? 13.5%
- works only when the ends are a whole number of SDs from the mean. 1200 is a third of an SD away: needs a table, later post
- slip: 3 SDs hold 99.7%, not 99.97%
- used to flag outliers: 3 sigma rule (link)

### When the rule does not hold
- needs a normal shape. a mean and an SD alone are not enough
- exponential density with rate 2 (link): mean 0.5, SD 0.5. within 1 SD = 0 to 1: $1 - e^{-2} \approx 0.8647$, not 0.68
- a quick check for a quantity that cannot be negative, such as a waiting time: mean 10 minutes, SD 10 minutes. a normal curve would put 16% below 0. so not normal
- heights cannot be negative either, but 0 is more than 27 SDs below 164. area there is as good as 0, so the normal curve is a fine model

## Height is not probability
- $P(X = 164) = 0$ for exactly 164.000... : no width, no area (link). so $\le$ and $<$ give the same answer
- "164 to the nearest cm" = 163.5 to 164.5. area $\approx 0.0664$, close to height × width $= 0.0665 \times 1$
- no question "exactly $x$ successes" here, as for the binomial or Poisson

### Heights of two curves can be compared. Figure `routes`
- a small width $w$ around the value: chance $\approx f(x) \times w$ on both curves. same $w$, so the higher curve gives the larger chance
- a trip took 30 minutes. route A or route B? both used equally often. travel times normal
- A: mean 24, SD 4, $N(24, 16)$. B: mean 40, SD 6, $N(40, 36)$

$$
\begin{aligned}
f_A(30) &= \frac{1}{4\sqrt{2\pi}}\, e^{-\frac{36}{32}} \approx 0.0324 \\
f_B(30) &= \frac{1}{6\sqrt{2\pi}}\, e^{-\frac{100}{72}} \approx 0.0166
\end{aligned}
$$

- A about twice as likely ($0.0324 / 0.0166 \approx 1.95$)
- question for the reader, before `routes`: 30 is nearer to 24 than to 40. is "nearer mean" enough to decide?
- now A steadier: SD 2, $N(24, 4)$. $f_A(30) = \frac{1}{2\sqrt{2\pi}}\, e^{-\frac{36}{8}} \approx 0.0022$. B unchanged, 0.0166. now B, about 7.5 times as likely
- why: 30 is 3 SDs from A's mean, 1.67 SDs from B's
- `routes`: top, A with SD 4. bottom, A with SD 2. line at 30 minutes, dots = the heights there. solid A, dashed B
- nearest mean alone is not safe when the SDs differ. compare densities
- if one route is used more often: multiply each density by how often that route is used (prior, link)
- the two heights are not probabilities. equal use: chance of A given 30 minutes $= \frac{0.0324}{0.0324 + 0.0166} \approx 0.66$ in the first case, 0.12 in the second
- in Python, second number = SD:

```python
from statistics import NormalDist

route_a = NormalDist(24, 4)
route_b = NormalDist(40, 6)
print(round(route_a.pdf(30), 4))  # 0.0324
print(round(route_b.pdf(30), 4))  # 0.0166
```

## Why there is a table
- chance between $a$ and $b$ = area:

$$
P(a \le X \le b) = \int_a^b \frac{1}{\sigma\sqrt{2\pi}}\, e^{-\frac{(x - \mu)^2}{2\sigma^2}}\,dx
$$

- an easy one for contrast: $\int_0^\infty e^{-x}\,dx = \left[-e^{-x}\right]_0^\infty = 1$
- $e^{-x^2}$: no antiderivative that can be written with powers, roots, exponentials, logs and trigonometric functions. proved, not only hard
- $x e^{-4x^2}$ worked by substitution in the density post (link), because of the $x$ in front. here no $x$ in front
- some areas are still known exactly: whole curve 1, each half 0.5
- the rest computed by adding thin strips. from $\mu - \sigma$ to $\mu + \sigma$ with 20 strips, height taken at the middle of each: 0.6829. true 0.6827
- a table for each $\mu$ and $\sigma$: endless. not needed: area depends only on how many SDs the ends are from the mean. so one curve is tabulated and serves all
- that curve and its table: the standard normal distribution, the next post (name only, no link)

## Figures, in order
- `heights`: histogram of 1000 heights, normal curve over it
- `slide`: three means, one SD
- `widen`: three SDs, one mean, rings at 1 SD
- `strips`: the bell cut at every SD, percentages, 700 to 1600
- `routes`: two densities and one value, twice

## Symbols
- $X$: "X", the quantity, a continuous random variable. $x$: one value of it
- $\mu$: "mu", mean, centre of the curve
- $\sigma$: "sigma", standard deviation. in the neural network posts $\sigma$ is the sigmoid function, a different thing
- $\sigma^2$: "sigma squared", variance
- $f(x)$: "f of x", density, height of the curve at $x$
- $N(\mu, \sigma^2)$: "normal with mean mu and variance sigma squared"
- $\sim$: "is distributed as"

## To remember
- normal curve: symmetric, one peak at $\mu$, never touches the axis, area 1
- $\mu$ slides, $\sigma$ widens and lowers
- $N(\mu, \sigma^2)$: second number is the variance
- 68, 95, 99.7 within 1, 2, 3 SDs, only for a normal shape
- area = probability. heights only compare
- the area has no ready formula, so tables or software

## Test yourself
1. the machine, mean 1150, SD 150, normal. share between 1300 and 1450? above 1450? -> 13.5%. 2.5%
2. $X \sim N(50, 16)$. SD, height at 50, height at 58? -> SD 4. $0.3989 / 4 \approx 0.0997$. 58 is 2 SDs away: $0.0997 \times e^{-2} \approx 0.0135$
3. normal, the middle 95% runs from 20 to 44. mean and SD? -> mean 32, halfway. 44 is 2 SDs above: SD 6
4. draw: two normal curves, mean 100, SDs 5 and 10, on one axis. mark 1 SD on each -> same centre. SD 5 twice as high. marks at 95 and 105, 90 and 110, where the bend changes
5. a value of 68, from $N(60, 25)$ or $N(75, 9)$, both equally common? -> SDs 5 and 3. densities 0.0222 and 0.0087. the first, although 68 is nearer to 75. 1.6 SDs away against 2.33
6. normal, Poisson, or neither: (a) one stone weighed 200 times on a fine scale (b) calls in an hour at a steady average rate (c) incomes in a city -> (a) normal, small errors added up (b) Poisson, a count with no $n$ (c) neither, long right tail
7. from memory: why does a larger SD give a lower peak? -> area stays 1
