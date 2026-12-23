---
title: "The normal distribution"
date: 2026-12-12
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "The bell curve's formula, what its two numbers control, the 68-95-99.7 rule, and when density heights are enough to compare."
---

Take 1000 adults and measure their heights. Most cluster near the average, with fewer and fewer people the further you go in either direction, roughly evenly on both sides. The data here is made up, drawn by a computer: mean 164 cm, standard deviation 6 cm.

```figure
heights
Histogram of 1000 heights with bars 2 cm wide, most near 164, falling off on both sides, and the smooth normal curve passing close to the bar tops.
```

The grey bars are the 1000 people. The smooth curve on top is set by only two numbers: the mean, 164, and the standard deviation, 6. With nothing else, that curve lets you answer questions like "what share of people is between 158 and 170?" We will get to the answer shortly.

This same bell shape often turns up when you measure weights at one age, lengths of machined parts, or errors when one instrument reads the same thing over and over. The reason: when a quantity is the sum of many small, roughly independent effects and none of them is much larger than the rest, the result comes out close to this shape. Height, for example, depends on many genes, nutrition, and overall health, all added together.

Not everything follows this shape. Incomes and prices have a long tail stretching to the right: they are [skewed](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/). Collecting more data does not fix that. A large sample of incomes is still skewed; its histogram is smoother, but the long tail stays.

## The density

A [continuous random variable](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/) $X$ takes values on a continuous scale, and a normal one can take any real value. The **normal distribution** (also called the **Gaussian**) has this [density](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/):

$$
f(x) = \frac{1}{\sigma\sqrt{2\pi}}\,
e^{-\frac{(x - \mu)^2}{2\sigma^2}}
$$

for $-\infty < x < \infty$, where $\mu$ is any real number and $\sigma > 0$. The constants are $\pi \approx 3.14159$ and $e \approx 2.71828$. Here $\mu$ is the [mean](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/) of $X$, $\sigma$ is the [standard deviation](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/01-range-variance-and-standard-deviation/), and $\sigma^2$ is the [variance](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/). The graph of this function is the **normal curve**, the bell shape you saw above.

You may see the exponent written as $-\frac{1}{2}\!\left(\frac{x-\mu}{\sigma}\right)^2$ in other books. It is the same thing, just rearranged.

The formula is easier to read one part at a time:

- $x - \mu$ is the distance from the mean.
- That distance is squared, so a point 5 above the mean and a point 5 below give the same curve height. This is why the curve is symmetric about $\mu$.
- Inside the square, the distance is divided by $\sigma$, so you are really measuring how many standard deviations away from the mean you are.
- The minus sign in front means the curve height falls as the distance grows. At $x = \mu$ the exponent is 0, and $e^0 = 1$, which gives the highest point.
- Because $e$ raised to any power is always positive, the curve approaches the horizontal axis but never touches it.
- The front factor $\frac{1}{\sigma\sqrt{2\pi}}$ scales the whole curve so that its total [area](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/) is 1. It also happens to be the height of the peak, approximately $0.3989 / \sigma$.

Since the total area is 1 and the curve is symmetric, exactly half falls on each side: $P(X < \mu) = P(X > \mu) = 0.5$.

### Plugging in the height data

For heights, $\mu = 164$ and $\sigma = 6$. At the mean, the peak height is

$$
\frac{1}{6\sqrt{2\pi}} \approx 0.0665
\text{ per cm}
$$

At 170 cm, which is one standard deviation above the mean, the distance is 6, so the exponent is $-6^2 / (2 \times 36)$, which is $-0.5$:

$$
\begin{aligned}
f(170) &= 0.0665 \times e^{-\frac{36}{72}} \\
&= 0.0665 \times 0.6065 \\
&\approx 0.0403
\end{aligned}
$$

At 158 cm, one standard deviation below the mean, the height is also 0.0403, because the squared distance is the same.

The curve height as a share of the peak depends only on how many standard deviations away you are, and it is the same for every normal curve: 1 SD away gives 0.6065 of the peak, 2 SDs gives 0.1353, and 3 SDs gives 0.0111.

### The notation

The shorthand $X \sim N(\mu, \sigma^2)$ is read "X is normally distributed with mean mu and variance sigma squared." The symbol $\sim$ means "is distributed as." For the heights, $X \sim N(164, 36)$, and the standard deviation is $\sqrt{36} = 6$.

Watch the second number: here it is the **variance**. If you see $N(22, 12)$ and read 12 as the standard deviation, you will be off. The standard deviation is $\sqrt{12} \approx 3.46$. Some books and most software take the standard deviation as the second number instead. Python's `NormalDist(164, 6)` takes the SD. Always check which convention is in use.

## What the mean and the SD do

### Changing the mean

```figure
slide
Three normal curves with the same shape, standard deviation 6, centred at 158, 164, and 170.
```

Shifting $\mu$ slides the entire curve left or right without changing its shape or height. The mean is simply the centre of the bell.

### Changing the standard deviation

Before looking at the next figure, try to predict: if the standard deviation doubles from 6 to 12 while the mean stays at 164, what happens to the peak?

```figure
widen
Three normal curves centred at 164 with standard deviations 3, 6, and 12. Rings mark one standard deviation each side of the mean on every curve.
```

The peak heights are 0.1330, 0.0665, and 0.0332. When the SD doubled, the peak halved. The reason is that the total area must stay 1: a wider curve has to be lower to keep the same area underneath.

A very small SD can push the peak above 1. With $\sigma = 0.1$, the peak is about 3.99. That is allowed: a [density](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/) is not a probability, so it does not have to stay at or below 1.

The rings on the figure mark the points where the curve changes from arching over (concave down) to curving outward (concave up). These inflection points sit exactly at $\mu - \sigma$ and $\mu + \sigma$. If someone hands you a drawn normal curve, you can read off $\sigma$ by finding where the bend changes direction.

For the curious: the second derivative of $f$ is

$$
f(x)\!\left[\frac{(x-\mu)^2}{\sigma^4}
 - \frac{1}{\sigma^2}\right]
$$

and it equals zero only when $(x - \mu)^2 = \sigma^2$, which is exactly one SD from the mean.

### Mean, median, mode

All three equal $\mu$. The curve is [symmetric](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/05-skewed-and-symmetric-distributions/), so the mean and median both sit at the centre. There is a single peak at the centre, so the mode is there too. The reverse does not hold: having equal mean, median, and mode does not prove that a distribution is normal.

## The 68-95-99.7 rule

For **every** normal distribution, whatever $\mu$ and $\sigma$:

| Within | Range | Area |
|--------|-------|------|
| 1 SD | $\mu \pm \sigma$ | 68% |
| 2 SDs | $\mu \pm 2\sigma$ | 95% |
| 3 SDs | $\mu \pm 3\sigma$ | 99.7% |

This is the **68-95-99.7 rule**, also called the **empirical rule**. The more precise values are 0.6827, 0.9545, and 0.9973.

Why is it the same for every normal curve? Changing $\mu$ only slides the curve, so the area between marks counted in standard deviations does not change. Changing $\sigma$ stretches the curve sideways and lowers it by the same factor, so again the area stays the same.

Back to the heights: 158 to 170 is $\mu \pm \sigma$, so about 68% of people, roughly 680 out of 1000, fall in that range. In the data behind the histogram, the count is exactly 680.

```figure
strips
A normal curve for monthly machine output, mean 1150, standard deviation 150, cut at every SD with percentages in each strip.
```

The figure shows the monthly output of a machine, normally distributed with mean 1150 and SD 150. The marks are at 700, 850, 1000, 1150, 1300, 1450, and 1600, each one SD apart. Reading off the rule: 1000 to 1300 holds 68%, 850 to 1450 holds 95%, and 700 to 1600 holds 99.7%.

### The strips on each side

Split each band in half and work outward from the centre. The innermost strip on each side holds $68 / 2 = 34\%$. The next strip holds $(95 - 68)/2 = 13.5\%$. Then $(99.7 - 95)/2 = 2.35\%$. And the tail beyond three SDs holds $(100 - 99.7)/2 = 0.15\%$. Each side adds to 50%. These strips, in the figure and below, are worked out from the rounded 68, 95, and 99.7. The closer values are 34.13, 13.59, 2.14, and 0.13%.

You can combine strips with the 50% half to get other areas. Above 1300: $50 - 34 = 16\%$. Below 850: $50 - 47.5 = 2.5\%$. From 1000 to 1450: $34 + 34 + 13.5 = 81.5\%$.

What share lies between 1300 and 1450? Think about it before reading on; the answer appears in "Test yourself" at the end.

This approach works only when the endpoints are a whole number of standard deviations from the mean. The value 1200 is a third of an SD away, and for that you need a table. That table is the subject of [the next post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/), on the standard normal distribution.

A common slip: 3 SDs hold 99.7%, not 99.97%. The difference matters when you are flagging [outliers with the 3-sigma rule](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/04-finding-outliers/).

### When the rule does not hold

The 68-95-99.7 rule requires a normal shape. Having a mean and a standard deviation is not enough.

The [exponential density](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/) with rate 2 has mean 0.5 and SD 0.5. Within one SD of the mean is the range 0 to 1. The area there is $1 - e^{-2} \approx 0.8647$, not 0.68. The exponential is skewed, and the rule does not apply.

Here is a quick sanity check for any quantity that cannot be negative (a waiting time, a price). If the mean equals the standard deviation, say both are 10 minutes, then a normal curve would put about 16% of the area below 0. That is nonsensical for a waiting time, so the quantity is not normal.

Heights cannot be negative either, but zero is more than 27 standard deviations below 164. The area that far out is as good as zero, so the normal curve is a fine model for heights.

## Height is not probability

The density value $f(164) = 0.0665$ is not the probability of being exactly 164 cm tall. For a continuous variable, $P(X = 164) = 0$: a single point has [no width, so no area](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/). This also means $\le$ and $<$ give the same answer.

"164 to the nearest cm" means the range 163.5 to 164.5. The area of that thin strip is approximately $0.0665 \times 1 = 0.0665$, close to the exact answer of about 0.0664. There is no question here about "exactly $x$ successes" the way there is with the binomial or [Poisson](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/01-the-poisson-distribution/).

### Comparing two curves at a point

Although a single density value is not a probability, you can still compare two curves at the same point. Take a small width $w$ around a value: the probability under each curve is approximately $f(x) \times w$. The width $w$ is the same for both, so the curve with the higher density gives the larger probability.

Suppose a trip took 30 minutes. You use two routes equally often, and both have normally distributed travel times. Route A: mean 24, SD 4, so $N(24, 16)$. Route B: mean 40, SD 6, so $N(40, 36)$.

30 is closer to 24 than to 40. Is "closer to the mean" always enough to decide which route is more likely? Think about it before looking at the figure.

The densities at 30 minutes are:

$$
\begin{aligned}
f_A(30) &= \frac{1}{4\sqrt{2\pi}}\,
  e^{-\frac{36}{32}} \\
&\approx 0.0324
\end{aligned}
$$

$$
\begin{aligned}
f_B(30) &= \frac{1}{6\sqrt{2\pi}}\,
  e^{-\frac{100}{72}} \\
&\approx 0.0166
\end{aligned}
$$

Route A is about twice as likely: $0.0324 / 0.0166 \approx 1.95$.

Now tighten route A to SD 2, so $N(24, 4)$:

$$
\begin{aligned}
f_A(30) &= \frac{1}{2\sqrt{2\pi}}\,
  e^{-\frac{36}{8}} \\
&\approx 0.0022
\end{aligned}
$$

Route B is unchanged at 0.0166, so now B is about 7.5 times as likely, even though 30 is closer to A's mean. The reason: 30 is 3 SDs from A's mean but only 1.67 SDs from B's.

```figure
routes
Two panels comparing routes A and B at 30 minutes. Top panel: A with SD 4 is higher at 30. Bottom panel: A with SD 2 is lower at 30.
```

The top panel shows route A with SD 4: its density at 30 is higher than B's. The bottom panel shows A with SD 2: now B's density at 30 is higher. Being closer to the mean is not enough when the standard deviations differ. Compare the densities instead.

If one route is used more often than the other, multiply each density by how often that route is used (its [prior probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-04/03-prior-likelihood-and-posterior/)) before comparing.

The two density heights are not probabilities themselves. With equal use, the probability of route A given a 30-minute trip is $0.0324 / (0.0324 + 0.0166) \approx 0.66$ in the first case, and only about 0.12 in the second.

In Python, `NormalDist` takes the standard deviation as the second number:

```python
from statistics import NormalDist

route_a = NormalDist(24, 4)
route_b = NormalDist(40, 6)
print(round(route_a.pdf(30), 4))  # 0.0324
print(round(route_b.pdf(30), 4))  # 0.0166
```

## Why there is a table

The probability between two values $a$ and $b$ is the [area under the curve](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/):

$$
\begin{aligned}
&P(a \le X \le b) \\
&= \int_a^b \frac{1}{\sigma\sqrt{2\pi}}\,
e^{-\frac{(x-\mu)^2}{2\sigma^2}}\,dx
\end{aligned}
$$

Some [integrals](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/) of exponentials work out neatly. For contrast:

$$
\int_0^\infty e^{-x}\,dx
= \left[-e^{-x}\right]_0^\infty = 1
$$

That one has an antiderivative you can write down. The function $e^{-x^2}$, which is the normal density without its constants, does not. There is no antiderivative that can be written with powers, roots, exponentials, logarithms, and trigonometric functions. This has been proved; it is not simply that nobody has found one yet.

You might recall that $x\,e^{-4x^2}$ was handled by [substitution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/) because the extra $x$ in front serves as the derivative of the inner function. The normal density has no such $x$ in front, so substitution does not help.

Some areas are still known exactly: the whole curve is 1 and each half is 0.5. The rest, including the 68, 95, and 99.7 percent, must be computed numerically, by adding up thin strips. For example, summing 20 strips of equal width from $\mu - \sigma$ to $\mu + \sigma$, with the height taken at the middle of each strip, gives 0.6829. The true value is 0.6827.

Building a separate table for every $\mu$ and $\sigma$ would be endless, but it turns out the area depends only on how many standard deviations the endpoints are from the mean. So one single curve is tabulated and serves all normal distributions. That curve and its table are the standard normal distribution, the topic of [the next post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/).

## Symbols

| Symbol | How to say it and what it means |
|--------|-------------------------------|
| $X$ | "X", the quantity (a continuous random variable); $x$ is one value of it |
| $\mu$ | "mu", the mean, centre of the curve |
| $\sigma$ | "sigma", the standard deviation (in neural network posts, $\sigma$ is the sigmoid function, a different thing) |
| $\sigma^2$ | "sigma squared", the variance |
| $f(x)$ | "f of x", the density, height of the curve at $x$ |
| $N(\mu,\sigma^2)$ | "normal with mean mu and variance sigma squared" |
| $\sim$ | "is distributed as" |

## What to remember

- The normal curve is symmetric, has one peak at $\mu$, never touches the axis, and has total area 1.
- $\mu$ slides the curve; $\sigma$ widens and lowers it.
- $N(\mu, \sigma^2)$: the second number is the variance, not the SD.
- 68, 95, 99.7 percent of the area falls within 1, 2, 3 SDs of the mean, but only for a normal shape.
- Area equals probability. Density heights are for comparing, not for reading off probabilities directly.
- The area integral has no closed-form antiderivative, so you need tables or software.

## Test yourself

1. The machine has mean 1150, SD 150, normal output. What share lies between 1300 and 1450? What share lies above 1450?

2. $X \sim N(50, 16)$. What is the SD? What is the density at 50? At 58?

3. A normal distribution has its middle 95% running from 20 to 44. What are the mean and the SD?

4. Sketch (or describe) two normal curves on the same axis, both with mean 100, one with SD 5 and the other with SD 10. Where does the bend change on each?

5. A value of 68 came from one of two equally common populations: $N(60, 25)$ or $N(75, 9)$. Which is more likely?

6. Normal, [Poisson](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/01-the-poisson-distribution/), or neither? (a) One stone weighed 200 times on a fine scale. (b) Calls arriving in an hour at a steady average rate. (c) Incomes in a city.

7. From memory: why does a larger SD give a lower peak?

> **Answers.**
>
> 1. 1300 to 1450 is the strip between 1 and 2 SDs above the mean: 13.5%. Above 1450 is beyond 2 SDs: $50 - 34 - 13.5 = 2.5\%$.
>
> 2. The variance is 16, so $\text{SD} = 4$. The peak is at $x = 50$: $0.3989 / 4 \approx 0.0997$. The value 58 is $(58 - 50)/4 = 2$ SDs away. The density there is $0.0997 \times e^{-2} \approx 0.0135$.
>
> 3. The mean is halfway: $(20 + 44)/2 = 32$. The middle 95% spans $\mu \pm 2\sigma$, so $44 = 32 + 2\sigma$, giving $\sigma = 6$.
>
> 4. Both curves centre at 100. SD 5 is twice as tall as SD 10. The bends (inflection points) are at 95 and 105 for SD 5, and at 90 and 110 for SD 10.
>
> 5. SDs are $\sqrt{25} = 5$ and $\sqrt{9} = 3$. For $N(60, 25)$: 68 is 1.6 SDs away, density $\approx 0.0222$. For $N(75, 9)$: 68 is 2.33 SDs away, density $\approx 0.0087$. The first population is more likely, even though 68 is closer to 75.
>
> 6. (a) Normal: small measurement errors added up. (b) [Poisson](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/01-the-poisson-distribution/): a count of events at a steady rate, with no fixed $n$. (c) Neither: incomes have a long right tail.
>
> 7. The total area must stay 1. A larger SD spreads the curve wider, so it must be lower to keep the same area.

## Figures

```html figure=heights
<svg viewBox="0 0 300 196" role="img" aria-label="Histogram of 1000 heights in bars 2 cm wide, tallest near 164 cm and falling off evenly on both sides, with the smooth normal curve of mean 164 and standard deviation 6 passing close to the bar tops.">
  <style>.heights-bar { fill: var(--muted); fill-opacity: 0.3; stroke: var(--muted); } .heights-curve { fill: none; stroke: var(--accent); stroke-width: 2.5; }</style>
  <rect class="heights-bar" x="16" y="149.1" width="13.4" height="0.9"/>
  <rect class="heights-bar" x="29.4" y="147.2" width="13.4" height="2.9"/>
  <rect class="heights-bar" x="42.8" y="144.3" width="13.4" height="5.7"/>
  <rect class="heights-bar" x="56.2" y="135.8" width="13.4" height="14.2"/>
  <rect class="heights-bar" x="69.6" y="119.6" width="13.4" height="30.4"/>
  <rect class="heights-bar" x="83" y="119.6" width="13.4" height="30.4"/>
  <rect class="heights-bar" x="96.4" y="87.3" width="13.4" height="62.7"/>
  <rect class="heights-bar" x="109.8" y="65.5" width="13.4" height="84.5"/>
  <rect class="heights-bar" x="123.2" y="41.7" width="13.4" height="108.3"/>
  <rect class="heights-bar" x="136.6" y="19.8" width="13.4" height="130.2"/>
  <rect class="heights-bar" x="150" y="26.5" width="13.4" height="123.5"/>
  <rect class="heights-bar" x="163.4" y="45.5" width="13.4" height="104.5"/>
  <rect class="heights-bar" x="176.8" y="55" width="13.4" height="95"/>
  <rect class="heights-bar" x="190.2" y="87.3" width="13.4" height="62.7"/>
  <rect class="heights-bar" x="203.6" y="102.5" width="13.4" height="47.5"/>
  <rect class="heights-bar" x="217" y="124.3" width="13.4" height="25.6"/>
  <rect class="heights-bar" x="230.4" y="137.7" width="13.4" height="12.3"/>
  <rect class="heights-bar" x="243.8" y="144.3" width="13.4" height="5.7"/>
  <rect class="heights-bar" x="257.2" y="148.1" width="13.4" height="1.9"/>
  <rect class="heights-bar" x="270.6" y="149.1" width="13.4" height="0.9"/>
  <line class="fig-line" x1="12" y1="150" x2="288" y2="150"/>
  <path class="heights-curve" d="M16 149.5 L19.4 149.4 L22.7 149.2 L26.1 148.9 L29.4 148.6 L32.8 148.2 L36.1 147.7 L39.5 147.1 L42.8 146.4 L46.2 145.5 L49.5 144.4 L52.9 143.2 L56.2 141.7 L59.6 139.9 L62.9 137.9 L66.2 135.6 L69.6 132.9 L73 129.9 L76.3 126.5 L79.7 122.7 L83 118.5 L86.4 113.9 L89.7 109 L93 103.7 L96.4 98.1 L99.8 92.2 L103.1 86 L106.5 79.7 L109.8 73.4 L113.2 67 L116.5 60.7 L119.9 54.6 L123.2 48.8 L126.5 43.4 L129.9 38.5 L133.2 34.2 L136.6 30.5 L139.9 27.6 L143.3 25.4 L146.7 24.1 L150 23.7 L153.3 24.1 L156.7 25.4 L160.1 27.6 L163.4 30.5 L166.8 34.2 L170.1 38.5 L173.5 43.4 L176.8 48.8 L180.2 54.6 L183.5 60.7 L186.8 67 L190.2 73.4 L193.6 79.7 L196.9 86 L200.2 92.2 L203.6 98.1 L207 103.7 L210.3 109 L213.7 113.9 L217 118.5 L220.3 122.7 L223.7 126.5 L227.1 129.9 L230.4 132.9 L233.8 135.6 L237.1 137.9 L240.5 139.9 L243.8 141.7 L247.2 143.2 L250.5 144.4 L253.8 145.5 L257.2 146.4 L260.6 147.1 L263.9 147.7 L267.2 148.2 L270.6 148.6 L273.9 148.9 L277.3 149.2 L280.7 149.4 L284 149.5"/>
  <text class="fig-text" x="232" y="54" text-anchor="middle">normal curve</text>
  <text class="fig-note" x="52" y="54" text-anchor="middle">1000 people</text>
  <text class="fig-note" x="29.4" y="165" text-anchor="middle">146</text>
  <text class="fig-note" x="69.6" y="165" text-anchor="middle">152</text>
  <text class="fig-note" x="109.8" y="165" text-anchor="middle">158</text>
  <text class="fig-note" x="150" y="165" text-anchor="middle">164</text>
  <text class="fig-note" x="190.2" y="165" text-anchor="middle">170</text>
  <text class="fig-note" x="230.4" y="165" text-anchor="middle">176</text>
  <text class="fig-note" x="270.6" y="165" text-anchor="middle">182</text>
  <text class="fig-note" x="150" y="183" text-anchor="middle">height in cm</text>
</svg>
```

```html figure=slide
<svg viewBox="0 0 300 178" role="img" aria-label="Three normal curves of the same shape and height, standard deviation 6, centred at 158, 164 and 170.">
  <style>.slide-curve { fill: none; stroke: var(--muted); stroke-width: 1.5; } .slide-main { stroke: var(--accent); stroke-width: 2.5; }</style>
  <path class="slide-curve" d="M16 128.9 L19.3 128.6 L22.7 128.1 L26.1 127.5 L29.4 126.7 L32.8 125.8 L36.1 124.6 L39.4 123.2 L42.8 121.4 L46.2 119.4 L49.5 117 L52.8 114.1 L56.2 110.9 L59.6 107.3 L62.9 103.2 L66.2 98.7 L69.6 93.8 L72.9 88.6 L76.3 83.1 L79.7 77.4 L83 71.5 L86.3 65.7 L89.7 60 L93.1 54.5 L96.4 49.5 L99.8 44.9 L103.1 41 L106.4 37.8 L109.8 35.5 L113.2 34.1 L116.5 33.6 L119.8 34.1 L123.2 35.5 L126.6 37.8 L129.9 41 L133.2 44.9 L136.6 49.5 L139.9 54.5 L143.3 60 L146.7 65.7 L150 71.5 L153.3 77.4 L156.7 83.1 L160.1 88.6 L163.4 93.8 L166.8 98.7 L170.1 103.2 L173.4 107.3 L176.8 110.9 L180.2 114.1 L183.5 117 L186.8 119.4 L190.2 121.4 L193.6 123.2 L196.9 124.6 L200.2 125.8 L203.6 126.7 L206.9 127.5 L210.3 128.1 L213.7 128.6 L217 128.9 L220.3 129.2 L223.7 129.4 L227.1 129.6 L230.4 129.7 L233.8 129.8 L237.1 129.9 L240.4 129.9 L243.8 129.9 L247.2 130 L250.5 130 L253.8 130 L257.2 130 L260.6 130 L263.9 130 L267.2 130 L270.6 130 L273.9 130 L277.3 130 L280.7 130 L284 130"/>
  <path class="slide-curve" d="M16 130 L19.3 130 L22.7 130 L26.1 130 L29.4 130 L32.8 130 L36.1 130 L39.4 130 L42.8 130 L46.2 130 L49.5 130 L52.8 130 L56.2 129.9 L59.6 129.9 L62.9 129.9 L66.2 129.8 L69.6 129.7 L72.9 129.6 L76.3 129.4 L79.7 129.2 L83 128.9 L86.3 128.6 L89.7 128.1 L93.1 127.5 L96.4 126.7 L99.8 125.8 L103.1 124.6 L106.4 123.2 L109.8 121.4 L113.2 119.4 L116.5 117 L119.8 114.1 L123.2 110.9 L126.6 107.3 L129.9 103.2 L133.2 98.7 L136.6 93.8 L139.9 88.6 L143.3 83.1 L146.7 77.4 L150 71.5 L153.3 65.7 L156.7 60 L160.1 54.5 L163.4 49.5 L166.8 44.9 L170.1 41 L173.4 37.8 L176.8 35.5 L180.2 34.1 L183.5 33.6 L186.8 34.1 L190.2 35.5 L193.6 37.8 L196.9 41 L200.2 44.9 L203.6 49.5 L206.9 54.5 L210.3 60 L213.7 65.7 L217 71.5 L220.3 77.4 L223.7 83.1 L227.1 88.6 L230.4 93.8 L233.8 98.7 L237.1 103.2 L240.4 107.3 L243.8 110.9 L247.2 114.1 L250.5 117 L253.8 119.4 L257.2 121.4 L260.6 123.2 L263.9 124.6 L267.2 125.8 L270.6 126.7 L273.9 127.5 L277.3 128.1 L280.7 128.6 L284 128.9"/>
  <path class="slide-curve slide-main" d="M16 130 L19.3 130 L22.7 129.9 L26.1 129.9 L29.4 129.9 L32.8 129.8 L36.1 129.7 L39.4 129.6 L42.8 129.4 L46.2 129.2 L49.5 128.9 L52.8 128.6 L56.2 128.1 L59.6 127.5 L62.9 126.7 L66.2 125.8 L69.6 124.6 L72.9 123.2 L76.3 121.4 L79.7 119.4 L83 117 L86.3 114.1 L89.7 110.9 L93.1 107.3 L96.4 103.2 L99.8 98.7 L103.1 93.8 L106.4 88.6 L109.8 83.1 L113.2 77.4 L116.5 71.5 L119.8 65.7 L123.2 60 L126.6 54.5 L129.9 49.5 L133.2 44.9 L136.6 41 L139.9 37.8 L143.3 35.5 L146.7 34.1 L150 33.6 L153.3 34.1 L156.7 35.5 L160.1 37.8 L163.4 41 L166.8 44.9 L170.1 49.5 L173.4 54.5 L176.8 60 L180.2 65.7 L183.5 71.5 L186.8 77.4 L190.2 83.1 L193.6 88.6 L196.9 93.8 L200.2 98.7 L203.6 103.2 L206.9 107.3 L210.3 110.9 L213.7 114.1 L217 117 L220.3 119.4 L223.7 121.4 L227.1 123.2 L230.4 124.6 L233.8 125.8 L237.1 126.7 L240.4 127.5 L243.8 128.1 L247.2 128.6 L250.5 128.9 L253.8 129.2 L257.2 129.4 L260.6 129.6 L263.9 129.7 L267.2 129.8 L270.6 129.9 L273.9 129.9 L277.3 129.9 L280.7 130 L284 130"/>
  <line class="fig-line" stroke-dasharray="3 3" x1="116.5" y1="33.6" x2="116.5" y2="130"/>
  <text class="fig-text" x="116.5" y="22" text-anchor="middle">158</text>
  <text class="fig-note" x="116.5" y="145" text-anchor="middle">158</text>
  <line class="fig-line" stroke-dasharray="3 3" x1="150" y1="33.6" x2="150" y2="130"/>
  <text class="fig-text" x="150" y="22" text-anchor="middle">164</text>
  <text class="fig-note" x="150" y="145" text-anchor="middle">164</text>
  <line class="fig-line" stroke-dasharray="3 3" x1="183.5" y1="33.6" x2="183.5" y2="130"/>
  <text class="fig-text" x="183.5" y="22" text-anchor="middle">170</text>
  <text class="fig-note" x="183.5" y="145" text-anchor="middle">170</text>
  <line class="fig-line" x1="12" y1="130" x2="288" y2="130"/>
  <text class="fig-note" x="46" y="22" text-anchor="middle">mean:</text>
  <text class="fig-note" x="49.5" y="145" text-anchor="middle">146</text>
  <text class="fig-note" x="250.5" y="145" text-anchor="middle">182</text>
  <text class="fig-note" x="150" y="164" text-anchor="middle">height in cm</text>
</svg>
```

```html figure=widen
<svg viewBox="0 0 300 228" role="img" aria-label="Three normal curves centred at 164. Standard deviation 3 is tall and narrow, 6 is half as tall, 12 a quarter as tall and wide. Rings mark one standard deviation each side of the mean on every curve.">
  <style>.widen-curve { fill: none; stroke: var(--muted); stroke-width: 1.5; } .widen-main { stroke: var(--accent); stroke-width: 2.5; } .widen-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="widen-curve" d="M16 180 L18.1 180 L20.2 180 L22.3 180 L24.4 180 L26.5 180 L28.6 180 L30.7 180 L32.8 180 L34.8 180 L36.9 180 L39 180 L41.1 180 L43.2 180 L45.3 180 L47.4 180 L49.5 180 L51.6 180 L53.7 180 L55.8 180 L57.9 180 L60 180 L62.1 180 L64.2 180 L66.2 180 L68.3 180 L70.4 180 L72.5 180 L74.6 180 L76.7 180 L78.8 180 L80.9 180 L83 180 L85.1 180 L87.2 180 L89.3 180 L91.4 180 L93.5 180 L95.6 180 L97.7 180 L99.8 179.9 L101.8 179.9 L103.9 179.8 L106 179.7 L108.1 179.4 L110.2 179 L112.3 178.3 L114.4 177.2 L116.5 175.5 L118.6 173.1 L120.7 169.7 L122.8 165 L124.9 158.8 L127 150.8 L129.1 140.9 L131.2 129.1 L133.2 115.5 L135.3 100.5 L137.4 84.8 L139.5 69.1 L141.6 54.4 L143.7 41.5 L145.8 31.6 L147.9 25.2 L150 23.1 L152.1 25.2 L154.2 31.6 L156.3 41.5 L158.4 54.4 L160.5 69.1 L162.6 84.8 L164.7 100.5 L166.8 115.5 L168.8 129.1 L170.9 140.9 L173 150.8 L175.1 158.8 L177.2 165 L179.3 169.7 L181.4 173.1 L183.5 175.5 L185.6 177.2 L187.7 178.3 L189.8 179 L191.9 179.4 L194 179.7 L196.1 179.8 L198.2 179.9 L200.2 179.9 L202.3 180 L204.4 180 L206.5 180 L208.6 180 L210.7 180 L212.8 180 L214.9 180 L217 180 L219.1 180 L221.2 180 L223.3 180 L225.4 180 L227.5 180 L229.6 180 L231.7 180 L233.8 180 L235.8 180 L237.9 180 L240 180 L242.1 180 L244.2 180 L246.3 180 L248.4 180 L250.5 180 L252.6 180 L254.7 180 L256.8 180 L258.9 180 L261 180 L263.1 180 L265.2 180 L267.2 180 L269.3 180 L271.4 180 L273.5 180 L275.6 180 L277.7 180 L279.8 180 L281.9 180 L284 180"/>
  <path class="widen-curve" d="M16 178.9 L18.1 178.7 L20.2 178.6 L22.3 178.4 L24.4 178.3 L26.5 178.1 L28.6 177.9 L30.7 177.7 L32.8 177.4 L34.8 177.2 L36.9 176.9 L39 176.6 L41.1 176.2 L43.2 175.9 L45.3 175.5 L47.4 175.1 L49.5 174.7 L51.6 174.2 L53.7 173.7 L55.8 173.2 L57.9 172.7 L60 172.1 L62.1 171.5 L64.2 170.9 L66.2 170.2 L68.3 169.5 L70.4 168.8 L72.5 168 L74.6 167.3 L76.7 166.5 L78.8 165.6 L80.9 164.8 L83 163.9 L85.1 163 L87.2 162 L89.3 161.1 L91.4 160.1 L93.5 159.2 L95.6 158.2 L97.7 157.2 L99.8 156.2 L101.8 155.2 L103.9 154.2 L106 153.2 L108.1 152.3 L110.2 151.3 L112.3 150.4 L114.4 149.5 L116.5 148.6 L118.6 147.7 L120.7 146.9 L122.8 146.1 L124.9 145.4 L127 144.7 L129.1 144 L131.2 143.4 L133.2 142.9 L135.3 142.4 L137.4 142 L139.5 141.6 L141.6 141.3 L143.7 141.1 L145.8 140.9 L147.9 140.8 L150 140.8 L152.1 140.8 L154.2 140.9 L156.3 141.1 L158.4 141.3 L160.5 141.6 L162.6 142 L164.7 142.4 L166.8 142.9 L168.8 143.4 L170.9 144 L173 144.7 L175.1 145.4 L177.2 146.1 L179.3 146.9 L181.4 147.7 L183.5 148.6 L185.6 149.5 L187.7 150.4 L189.8 151.3 L191.9 152.3 L194 153.2 L196.1 154.2 L198.2 155.2 L200.2 156.2 L202.3 157.2 L204.4 158.2 L206.5 159.2 L208.6 160.1 L210.7 161.1 L212.8 162 L214.9 163 L217 163.9 L219.1 164.8 L221.2 165.6 L223.3 166.5 L225.4 167.3 L227.5 168 L229.6 168.8 L231.7 169.5 L233.8 170.2 L235.8 170.9 L237.9 171.5 L240 172.1 L242.1 172.7 L244.2 173.2 L246.3 173.7 L248.4 174.2 L250.5 174.7 L252.6 175.1 L254.7 175.5 L256.8 175.9 L258.9 176.2 L261 176.6 L263.1 176.9 L265.2 177.2 L267.2 177.4 L269.3 177.7 L271.4 177.9 L273.5 178.1 L275.6 178.3 L277.7 178.4 L279.8 178.6 L281.9 178.7 L284 178.9"/>
  <path class="widen-curve widen-main" d="M16 180 L18.1 180 L20.2 180 L22.3 180 L24.4 180 L26.5 180 L28.6 180 L30.7 180 L32.8 180 L34.8 180 L36.9 180 L39 180 L41.1 180 L43.2 180 L45.3 180 L47.4 180 L49.5 180 L51.6 180 L53.7 179.9 L55.8 179.9 L57.9 179.9 L60 179.9 L62.1 179.8 L64.2 179.8 L66.2 179.7 L68.3 179.6 L70.4 179.5 L72.5 179.3 L74.6 179.1 L76.7 178.9 L78.8 178.6 L80.9 178.2 L83 177.8 L85.1 177.2 L87.2 176.6 L89.3 175.8 L91.4 174.8 L93.5 173.8 L95.6 172.5 L97.7 171 L99.8 169.4 L101.8 167.5 L103.9 165.4 L106 163 L108.1 160.4 L110.2 157.6 L112.3 154.5 L114.4 151.2 L116.5 147.7 L118.6 144.1 L120.7 140.3 L122.8 136.4 L124.9 132.4 L127 128.5 L129.1 124.6 L131.2 120.8 L133.2 117.2 L135.3 113.8 L137.4 110.8 L139.5 108.1 L141.6 105.8 L143.7 104 L145.8 102.6 L147.9 101.8 L150 101.5 L152.1 101.8 L154.2 102.6 L156.3 104 L158.4 105.8 L160.5 108.1 L162.6 110.8 L164.7 113.8 L166.8 117.2 L168.8 120.8 L170.9 124.6 L173 128.5 L175.1 132.4 L177.2 136.4 L179.3 140.3 L181.4 144.1 L183.5 147.7 L185.6 151.2 L187.7 154.5 L189.8 157.6 L191.9 160.4 L194 163 L196.1 165.4 L198.2 167.5 L200.2 169.4 L202.3 171 L204.4 172.5 L206.5 173.8 L208.6 174.8 L210.7 175.8 L212.8 176.6 L214.9 177.2 L217 177.8 L219.1 178.2 L221.2 178.6 L223.3 178.9 L225.4 179.1 L227.5 179.3 L229.6 179.5 L231.7 179.6 L233.8 179.7 L235.8 179.8 L237.9 179.8 L240 179.9 L242.1 179.9 L244.2 179.9 L246.3 179.9 L248.4 180 L250.5 180 L252.6 180 L254.7 180 L256.8 180 L258.9 180 L261 180 L263.1 180 L265.2 180 L267.2 180 L269.3 180 L271.4 180 L273.5 180 L275.6 180 L277.7 180 L279.8 180 L281.9 180 L284 180"/>
  <circle class="widen-ring" cx="137.4" cy="84.8" r="3.5"/>
  <circle class="widen-ring" cx="162.6" cy="84.8" r="3.5"/>
  <circle class="widen-ring" cx="124.9" cy="132.4" r="3.5"/>
  <circle class="widen-ring" cx="175.1" cy="132.4" r="3.5"/>
  <circle class="widen-ring" cx="99.8" cy="156.2" r="3.5"/>
  <circle class="widen-ring" cx="200.2" cy="156.2" r="3.5"/>
  <line class="fig-line" x1="12" y1="180" x2="288" y2="180"/>
  <text class="fig-text" x="172" y="44">SD 3</text>
  <text class="fig-text" x="188" y="112">SD 6</text>
  <text class="fig-text" x="226" y="144">SD 12</text>
  <text class="fig-note" x="49.5" y="195" text-anchor="middle">140</text>
  <text class="fig-note" x="99.8" y="195" text-anchor="middle">152</text>
  <text class="fig-note" x="150" y="195" text-anchor="middle">164</text>
  <text class="fig-note" x="200.2" y="195" text-anchor="middle">176</text>
  <text class="fig-note" x="250.5" y="195" text-anchor="middle">188</text>
  <text class="fig-note" x="150" y="213" text-anchor="middle">height in cm</text>
</svg>
```

```html figure=strips
<svg viewBox="0 0 300 248" role="img" aria-label="A normal curve with mean 1150 and standard deviation 150, cut at every standard deviation from 700 to 1600. Shares of the strips from the middle outwards on each side: 34, 13.5, 2.35 and 0.15 percent. 1000 to 1300 holds 68 percent, 850 to 1450 holds 95, 700 to 1600 holds 99.7.">
  <style>.strips-in { fill: var(--accent); fill-opacity: 0.35; } .strips-mid { fill: var(--accent); fill-opacity: 0.15; } .strips-curve { fill: none; stroke: var(--accent); stroke-width: 2.5; }</style>
  <path class="strips-in" d="M113 72.4 L114.8 68.5 L116.7 64.6 L118.5 60.8 L120.4 57.1 L122.2 53.4 L124.1 49.8 L126 46.4 L127.8 43.1 L129.7 40 L131.5 37 L133.3 34.3 L135.2 31.8 L137.1 29.6 L138.9 27.6 L140.8 25.9 L142.6 24.5 L144.4 23.4 L146.3 22.6 L148.2 22.2 L150 22 L151.8 22.2 L153.7 22.6 L155.6 23.4 L157.4 24.5 L159.2 25.9 L161.1 27.6 L162.9 29.6 L164.8 31.8 L166.7 34.3 L168.5 37 L170.3 40 L172.2 43.1 L174.1 46.4 L175.9 49.8 L177.8 53.4 L179.6 57.1 L181.4 60.8 L183.3 64.6 L185.2 68.5 L187 72.4 L187 150 L113 150 Z"/>
  <path class="strips-mid" d="M76 132.7 L76.9 131.8 L77.9 130.9 L78.8 129.9 L79.7 128.9 L80.6 127.9 L81.5 126.9 L82.5 125.8 L83.4 124.7 L84.3 123.5 L85.2 122.3 L86.2 121.1 L87.1 119.8 L88 118.5 L89 117.2 L89.9 115.8 L90.8 114.4 L91.7 113 L92.7 111.5 L93.6 110 L94.5 108.4 L95.4 106.9 L96.3 105.3 L97.3 103.6 L98.2 102 L99.1 100.3 L100 98.5 L101 96.8 L101.9 95 L102.8 93.2 L103.8 91.4 L104.7 89.6 L105.6 87.7 L106.5 85.8 L107.5 83.9 L108.4 82 L109.3 80.1 L110.2 78.2 L111.2 76.2 L112.1 74.3 L113 72.4 L113 150 L76 150 Z"/>
  <path class="strips-mid" d="M187 72.4 L187.9 74.3 L188.8 76.2 L189.8 78.2 L190.7 80.1 L191.6 82 L192.6 83.9 L193.5 85.8 L194.4 87.7 L195.3 89.6 L196.2 91.4 L197.2 93.2 L198.1 95 L199 96.8 L199.9 98.5 L200.9 100.3 L201.8 102 L202.7 103.6 L203.7 105.3 L204.6 106.9 L205.5 108.4 L206.4 110 L207.3 111.5 L208.3 113 L209.2 114.4 L210.1 115.8 L211.1 117.2 L212 118.5 L212.9 119.8 L213.8 121.1 L214.8 122.3 L215.7 123.5 L216.6 124.7 L217.5 125.8 L218.4 126.9 L219.4 127.9 L220.3 128.9 L221.2 129.9 L222.1 130.9 L223.1 131.8 L224 132.7 L224 150 L187 150 Z"/>
  <path class="strips-curve" d="M9.4 149.9 L12.2 149.9 L15 149.8 L17.8 149.8 L20.6 149.7 L23.5 149.6 L26.3 149.5 L29.1 149.4 L31.9 149.2 L34.7 149 L37.5 148.7 L40.3 148.4 L43.1 148 L46 147.5 L48.8 147 L51.6 146.3 L54.4 145.5 L57.2 144.5 L60 143.3 L62.8 142 L65.6 140.5 L68.5 138.7 L71.3 136.7 L74.1 134.4 L76.9 131.8 L79.7 128.9 L82.5 125.7 L85.3 122.2 L88.1 118.4 L90.9 114.2 L93.8 109.7 L96.6 104.9 L99.4 99.8 L102.2 94.4 L105 88.9 L107.8 83.2 L110.6 77.3 L113.4 71.4 L116.3 65.6 L119.1 59.8 L121.9 54.1 L124.7 48.7 L127.5 43.6 L130.3 38.9 L133.1 34.6 L135.9 30.9 L138.8 27.8 L141.6 25.3 L144.4 23.5 L147.2 22.4 L150 22 L152.8 22.4 L155.6 23.5 L158.4 25.3 L161.2 27.8 L164.1 30.9 L166.9 34.6 L169.7 38.9 L172.5 43.6 L175.3 48.7 L178.1 54.1 L180.9 59.8 L183.7 65.6 L186.6 71.4 L189.4 77.3 L192.2 83.2 L195 88.9 L197.8 94.4 L200.6 99.8 L203.4 104.9 L206.2 109.7 L209.1 114.2 L211.9 118.4 L214.7 122.2 L217.5 125.7 L220.3 128.9 L223.1 131.8 L225.9 134.4 L228.7 136.7 L231.5 138.7 L234.4 140.5 L237.2 142 L240 143.3 L242.8 144.5 L245.6 145.5 L248.4 146.3 L251.2 147 L254 147.5 L256.9 148 L259.7 148.4 L262.5 148.7 L265.3 149 L268.1 149.2 L270.9 149.4 L273.7 149.5 L276.5 149.6 L279.4 149.7 L282.2 149.8 L285 149.8 L287.8 149.9 L290.6 149.9"/>
  <line class="fig-line" x1="39" y1="148.6" x2="39" y2="154"/>
  <text class="fig-note" x="39" y="167" text-anchor="middle">700</text>
  <line class="fig-line" x1="76" y1="132.7" x2="76" y2="154"/>
  <text class="fig-note" x="76" y="167" text-anchor="middle">850</text>
  <line class="fig-line" x1="113" y1="72.4" x2="113" y2="154"/>
  <text class="fig-note" x="113" y="167" text-anchor="middle">1000</text>
  <line class="fig-line" x1="150" y1="22" x2="150" y2="154"/>
  <text class="fig-note" x="150" y="167" text-anchor="middle">1150</text>
  <line class="fig-line" x1="187" y1="72.4" x2="187" y2="154"/>
  <text class="fig-note" x="187" y="167" text-anchor="middle">1300</text>
  <line class="fig-line" x1="224" y1="132.7" x2="224" y2="154"/>
  <text class="fig-note" x="224" y="167" text-anchor="middle">1450</text>
  <line class="fig-line" x1="261" y1="148.6" x2="261" y2="154"/>
  <text class="fig-note" x="261" y="167" text-anchor="middle">1600</text>
  <line class="fig-line" x1="8" y1="150" x2="292" y2="150"/>
  <text class="fig-text" x="131.5" y="110" text-anchor="middle">34%</text>
  <text class="fig-text" x="94.5" y="145" text-anchor="middle">13.5%</text>
  <text class="fig-note" x="57.5" y="127" text-anchor="middle">2.35%</text>
  <text class="fig-note" x="23.5" y="141" text-anchor="middle">0.15%</text>
  <text class="fig-text" x="168.5" y="110" text-anchor="middle">34%</text>
  <text class="fig-text" x="205.5" y="145" text-anchor="middle">13.5%</text>
  <text class="fig-note" x="242.5" y="127" text-anchor="middle">2.35%</text>
  <text class="fig-note" x="276.5" y="141" text-anchor="middle">0.15%</text>
  <path class="fig-line" d="M113 183 V193 M113 188 H135.1 M164.9 188 H187 M187 183 V193"/>
  <text class="fig-text" x="150" y="192" text-anchor="middle">68%</text>
  <path class="fig-line" d="M76 205 V215 M76 210 H135.1 M164.9 210 H224 M224 205 V215"/>
  <text class="fig-text" x="150" y="214" text-anchor="middle">95%</text>
  <path class="fig-line" d="M39 227 V237 M39 232 H128.5 M171.5 232 H261 M261 227 V237"/>
  <text class="fig-text" x="150" y="236" text-anchor="middle">99.7%</text>
</svg>
```

```html figure=routes
<svg viewBox="0 0 300 332" role="img" aria-label="Two panels, each with the travel times of route A, mean 24, and route B, mean 40 and standard deviation 6, and a trip of 30 minutes marked. With standard deviation 4 for A, the curve of A is higher at 30: .032 against .017. With standard deviation 2 for A, the curve of B is higher at 30: .017 against .002.">
  <style>.routes-a { fill: none; stroke: var(--accent); stroke-width: 2.5; } .routes-b { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 6 3; } .routes-dot { fill: var(--fg); }</style>
  <line class="fig-line" x1="109.2" y1="44" x2="109.2" y2="122"/>
  <path class="routes-a" d="M16 119.7 L17.9 119.2 L19.8 118.6 L21.7 117.9 L23.7 117.1 L25.6 116.2 L27.5 115.1 L29.4 113.9 L31.3 112.5 L33.2 111 L35.1 109.3 L37.1 107.5 L39 105.5 L40.9 103.4 L42.8 101.2 L44.7 98.8 L46.6 96.3 L48.5 93.8 L50.5 91.2 L52.4 88.6 L54.3 86.1 L56.2 83.6 L58.1 81.2 L60 79 L61.9 76.9 L63.9 75.1 L65.8 73.5 L67.7 72.2 L69.6 71.2 L71.5 70.5 L73.4 70.2 L75.3 70.2 L77.3 70.6 L79.2 71.3 L81.1 72.3 L83 73.7 L84.9 75.3 L86.8 77.2 L88.7 79.2 L90.7 81.5 L92.6 83.9 L94.5 86.4 L96.4 89 L98.3 91.6 L100.2 94.1 L102.1 96.6 L104.1 99.1 L106 101.5 L107.9 103.7 L109.8 105.8 L111.7 107.7 L113.6 109.5 L115.5 111.2 L117.5 112.7 L119.4 114 L121.3 115.2 L123.2 116.3 L125.1 117.2 L127 118 L128.9 118.7 L130.9 119.3 L132.8 119.8 L134.7 120.2 L136.6 120.6 L138.5 120.8 L140.4 121.1 L142.3 121.3 L144.3 121.4 L146.2 121.6 L148.1 121.7 L150 121.7 L151.9 121.8 L153.8 121.8 L155.7 121.9 L157.7 121.9 L159.6 121.9 L161.5 122 L163.4 122 L165.3 122 L167.2 122 L169.1 122 L171.1 122 L173 122 L174.9 122 L176.8 122 L178.7 122 L180.6 122 L182.5 122 L184.5 122 L186.4 122 L188.3 122 L190.2 122 L192.1 122 L194 122 L195.9 122 L197.9 122 L199.8 122 L201.7 122 L203.6 122 L205.5 122 L207.4 122 L209.3 122 L211.3 122 L213.2 122 L215.1 122 L217 122 L218.9 122 L220.8 122 L222.7 122 L224.7 122 L226.6 122 L228.5 122 L230.4 122 L232.3 122 L234.2 122 L236.1 122 L238.1 122 L240 122 L241.9 122 L243.8 122 L245.7 122 L247.6 122 L249.5 122 L251.5 122 L253.4 122 L255.3 122 L257.2 122 L259.1 122 L261 122 L262.9 122 L264.9 122 L266.8 122 L268.7 122 L270.6 122 L272.5 122 L274.4 122 L276.3 122 L278.3 122 L280.2 122 L282.1 122 L284 122"/>
  <path class="routes-b" d="M16 122 L17.9 122 L19.8 122 L21.7 122 L23.7 122 L25.6 122 L27.5 122 L29.4 122 L31.3 122 L33.2 122 L35.1 122 L37.1 122 L39 122 L40.9 122 L42.8 121.9 L44.7 121.9 L46.6 121.9 L48.5 121.9 L50.5 121.9 L52.4 121.8 L54.3 121.8 L56.2 121.8 L58.1 121.7 L60 121.7 L61.9 121.6 L63.9 121.6 L65.8 121.5 L67.7 121.4 L69.6 121.3 L71.5 121.2 L73.4 121.1 L75.3 120.9 L77.3 120.8 L79.2 120.6 L81.1 120.4 L83 120.1 L84.9 119.9 L86.8 119.6 L88.7 119.3 L90.7 118.9 L92.6 118.5 L94.5 118.1 L96.4 117.6 L98.3 117.1 L100.2 116.6 L102.1 116 L104.1 115.3 L106 114.6 L107.9 113.9 L109.8 113.1 L111.7 112.3 L113.6 111.4 L115.5 110.5 L117.5 109.6 L119.4 108.6 L121.3 107.6 L123.2 106.5 L125.1 105.4 L127 104.3 L128.9 103.2 L130.9 102 L132.8 100.9 L134.7 99.7 L136.6 98.6 L138.5 97.5 L140.4 96.4 L142.3 95.3 L144.3 94.3 L146.2 93.3 L148.1 92.4 L150 91.5 L151.9 90.7 L153.8 90 L155.7 89.3 L157.7 88.8 L159.6 88.3 L161.5 87.9 L163.4 87.7 L165.3 87.5 L167.2 87.4 L169.1 87.5 L171.1 87.6 L173 87.8 L174.9 88.2 L176.8 88.6 L178.7 89.2 L180.6 89.8 L182.5 90.5 L184.5 91.3 L186.4 92.1 L188.3 93 L190.2 94 L192.1 95 L194 96.1 L195.9 97.2 L197.9 98.3 L199.8 99.4 L201.7 100.6 L203.6 101.7 L205.5 102.9 L207.4 104 L209.3 105.1 L211.3 106.2 L213.2 107.3 L215.1 108.3 L217 109.3 L218.9 110.3 L220.8 111.2 L222.7 112.1 L224.7 112.9 L226.6 113.7 L228.5 114.5 L230.4 115.2 L232.3 115.8 L234.2 116.4 L236.1 117 L238.1 117.5 L240 118 L241.9 118.4 L243.8 118.8 L245.7 119.2 L247.6 119.5 L249.5 119.8 L251.5 120.1 L253.4 120.3 L255.3 120.5 L257.2 120.7 L259.1 120.9 L261 121 L262.9 121.2 L264.9 121.3 L266.8 121.4 L268.7 121.5 L270.6 121.6 L272.5 121.6 L274.4 121.7 L276.3 121.7 L278.3 121.8 L280.2 121.8 L282.1 121.8 L284 121.9"/>
  <circle class="routes-dot" cx="109.2" cy="105.2" r="3.5"/>
  <circle class="routes-dot" cx="109.2" cy="113.4" r="3.5"/>
  <line class="fig-line" x1="12" y1="122" x2="288" y2="122"/>
  <text class="fig-text" x="113.2" y="36" text-anchor="middle">30 min</text>
  <text class="fig-text" x="44.3" y="50" text-anchor="middle">A, SD 4</text>
  <text class="fig-note" x="187.5" y="76" text-anchor="middle">B, SD 6</text>
  <text class="fig-note" x="74.3" y="137" text-anchor="middle">24</text>
  <text class="fig-note" x="109.2" y="137" text-anchor="middle">30</text>
  <text class="fig-note" x="167.5" y="137" text-anchor="middle">40</text>
  <text class="fig-note" x="225.7" y="137" text-anchor="middle">50</text>
  <line class="fig-line" x1="109.2" y1="202" x2="109.2" y2="280"/>
  <path class="routes-a" d="M16 280 L17.9 280 L19.8 280 L21.7 280 L23.7 280 L25.6 280 L27.5 280 L29.4 279.9 L31.3 279.9 L33.2 279.8 L35.1 279.6 L37.1 279.4 L39 278.9 L40.9 278.3 L42.8 277.3 L44.7 275.8 L46.6 273.8 L48.5 270.9 L50.5 267.1 L52.4 262.2 L54.3 256.1 L56.2 248.8 L58.1 240.3 L60 230.8 L61.9 220.7 L63.9 210.4 L65.8 200.5 L67.7 191.5 L69.6 184.2 L71.5 179.1 L73.4 176.5 L75.3 176.7 L77.3 179.6 L79.2 185.1 L81.1 192.6 L83 201.7 L84.9 211.7 L86.8 222 L88.7 232.1 L90.7 241.5 L92.6 249.8 L94.5 257 L96.4 262.9 L98.3 267.7 L100.2 271.3 L102.1 274.1 L104.1 276.1 L106 277.4 L107.9 278.4 L109.8 279 L111.7 279.4 L113.6 279.7 L115.5 279.8 L117.5 279.9 L119.4 279.9 L121.3 280 L123.2 280 L125.1 280 L127 280 L128.9 280 L130.9 280 L132.8 280 L134.7 280 L136.6 280 L138.5 280 L140.4 280 L142.3 280 L144.3 280 L146.2 280 L148.1 280 L150 280 L151.9 280 L153.8 280 L155.7 280 L157.7 280 L159.6 280 L161.5 280 L163.4 280 L165.3 280 L167.2 280 L169.1 280 L171.1 280 L173 280 L174.9 280 L176.8 280 L178.7 280 L180.6 280 L182.5 280 L184.5 280 L186.4 280 L188.3 280 L190.2 280 L192.1 280 L194 280 L195.9 280 L197.9 280 L199.8 280 L201.7 280 L203.6 280 L205.5 280 L207.4 280 L209.3 280 L211.3 280 L213.2 280 L215.1 280 L217 280 L218.9 280 L220.8 280 L222.7 280 L224.7 280 L226.6 280 L228.5 280 L230.4 280 L232.3 280 L234.2 280 L236.1 280 L238.1 280 L240 280 L241.9 280 L243.8 280 L245.7 280 L247.6 280 L249.5 280 L251.5 280 L253.4 280 L255.3 280 L257.2 280 L259.1 280 L261 280 L262.9 280 L264.9 280 L266.8 280 L268.7 280 L270.6 280 L272.5 280 L274.4 280 L276.3 280 L278.3 280 L280.2 280 L282.1 280 L284 280"/>
  <path class="routes-b" d="M16 280 L17.9 280 L19.8 280 L21.7 280 L23.7 280 L25.6 280 L27.5 280 L29.4 280 L31.3 280 L33.2 280 L35.1 280 L37.1 280 L39 280 L40.9 280 L42.8 279.9 L44.7 279.9 L46.6 279.9 L48.5 279.9 L50.5 279.9 L52.4 279.8 L54.3 279.8 L56.2 279.8 L58.1 279.7 L60 279.7 L61.9 279.6 L63.9 279.6 L65.8 279.5 L67.7 279.4 L69.6 279.3 L71.5 279.2 L73.4 279.1 L75.3 278.9 L77.3 278.8 L79.2 278.6 L81.1 278.4 L83 278.1 L84.9 277.9 L86.8 277.6 L88.7 277.3 L90.7 276.9 L92.6 276.5 L94.5 276.1 L96.4 275.6 L98.3 275.1 L100.2 274.6 L102.1 274 L104.1 273.3 L106 272.6 L107.9 271.9 L109.8 271.1 L111.7 270.3 L113.6 269.4 L115.5 268.5 L117.5 267.6 L119.4 266.6 L121.3 265.6 L123.2 264.5 L125.1 263.4 L127 262.3 L128.9 261.2 L130.9 260 L132.8 258.9 L134.7 257.7 L136.6 256.6 L138.5 255.5 L140.4 254.4 L142.3 253.3 L144.3 252.3 L146.2 251.3 L148.1 250.4 L150 249.5 L151.9 248.7 L153.8 248 L155.7 247.3 L157.7 246.8 L159.6 246.3 L161.5 245.9 L163.4 245.7 L165.3 245.5 L167.2 245.4 L169.1 245.5 L171.1 245.6 L173 245.8 L174.9 246.2 L176.8 246.6 L178.7 247.2 L180.6 247.8 L182.5 248.5 L184.5 249.3 L186.4 250.1 L188.3 251 L190.2 252 L192.1 253 L194 254.1 L195.9 255.2 L197.9 256.3 L199.8 257.4 L201.7 258.6 L203.6 259.7 L205.5 260.9 L207.4 262 L209.3 263.1 L211.3 264.2 L213.2 265.3 L215.1 266.3 L217 267.3 L218.9 268.3 L220.8 269.2 L222.7 270.1 L224.7 270.9 L226.6 271.7 L228.5 272.5 L230.4 273.2 L232.3 273.8 L234.2 274.4 L236.1 275 L238.1 275.5 L240 276 L241.9 276.4 L243.8 276.8 L245.7 277.2 L247.6 277.5 L249.5 277.8 L251.5 278.1 L253.4 278.3 L255.3 278.5 L257.2 278.7 L259.1 278.9 L261 279 L262.9 279.2 L264.9 279.3 L266.8 279.4 L268.7 279.5 L270.6 279.6 L272.5 279.6 L274.4 279.7 L276.3 279.7 L278.3 279.8 L280.2 279.8 L282.1 279.8 L284 279.9"/>
  <circle class="routes-dot" cx="109.2" cy="278.8" r="3.5"/>
  <circle class="routes-dot" cx="109.2" cy="271.4" r="3.5"/>
  <line class="fig-line" x1="12" y1="280" x2="288" y2="280"/>
  <text class="fig-text" x="113.2" y="194" text-anchor="middle">30 min</text>
  <text class="fig-text" x="36.3" y="208" text-anchor="middle">A, SD 2</text>
  <text class="fig-note" x="187.5" y="234" text-anchor="middle">B, SD 6</text>
  <text class="fig-note" x="74.3" y="295" text-anchor="middle">24</text>
  <text class="fig-note" x="109.2" y="295" text-anchor="middle">30</text>
  <text class="fig-note" x="167.5" y="295" text-anchor="middle">40</text>
  <text class="fig-note" x="225.7" y="295" text-anchor="middle">50</text>
  <text class="fig-note" x="150" y="314" text-anchor="middle">minutes</text>
</svg>
```
