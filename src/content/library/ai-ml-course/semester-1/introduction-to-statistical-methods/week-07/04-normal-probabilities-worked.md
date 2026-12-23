---
title: "Working with any normal distribution"
date: 2026-12-12
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Turning real-world normal questions into z-scores, reading the table, and working backwards to find cutoffs, means, or standard deviations."
---

The [z table](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/) answers probability questions about the standard normal variable $Z$, the one with mean 0 and standard deviation 1. $F(z)$ is the area under the curve to the left of $z$. But real questions are not about $Z$. They are about exam marks, salaries, resistances, delivery times, each with its own mean and standard deviation. This post is about turning those questions into $z$-values, reading the table, and turning the answers back into the words of the problem.

Everything here assumes $X$ is a [normal](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/) variable, or close enough to one. The notation $N(\mu, \sigma^2)$ puts the variance second, not the standard deviation.

## The four steps

Every problem follows the same pattern:

1. **Write what is asked as a probability of $X$.** Note the mean $\mu$ and the standard deviation $\sigma$. If the problem gives the variance, take the square root first to get $\sigma$.
2. **Sketch the bell curve and shade the region you need.** Even a rough sketch tells you whether the answer should be large or small, and catches mistakes later.
3. **Convert each boundary to a $z$-score** using $z = \frac{x - \mu}{\sigma}$.
4. **Read $F$ for each $z$-score from the table, then combine them** according to the shape you shaded.

After that, translate back to the words of the question: a share, a percentage, or a number of people. Check that the answer fits the sketch.

Here is a quick reference for step 4. For any $z$-values $a$ and $b$ with $a \le b$, and using $F(-z) = 1 - F(z)$ when $z$ is negative:

| Asked | Do |
|---|---|
| below $b$ | $F(b)$ |
| above $a$ | $1 - F(a)$ |
| between | $F(b) - F(a)$ |
| outside | $F(a) + 1 - F(b)$ |

These rules were covered in the [z table post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/).

## A first example: between 26 and 40, and above 45

Let $X$ be normal with $\mu = 30$ and $\sigma = 5$. We want two probabilities: $P(26 \le X \le 40)$ and $P(X > 45)$.

### Between 26 and 40

Step 1 is done: we want $P(26 \le X \le 40)$. Step 2 is the sketch, which is the figure below.

Step 3, convert each boundary:

$$
\begin{aligned}
z_{26} &= \frac{26 - 30}{5} = -0.8 \\
z_{40} &= \frac{40 - 30}{5} = 2
\end{aligned}
$$

The $z$-score for 26 is negative because 26 is below the mean. The $z$-score for 40 is positive because 40 is above it.

Step 4: $F(2) = 0.9772$ from the table. For the negative value:

$$
\begin{aligned}
&F(-0.8) \\
&= 1 - F(0.8) \\
&= 1 - 0.7881 \\
&= 0.2119
\end{aligned}
$$

Now put them together. $F(2)$ holds all the area to the left of 40, but that includes the area to the left of 26, which we do not want. Subtracting removes that unwanted piece, leaving only the strip between 26 and 40:

$$
\begin{aligned}
&P(26 \le X \le 40) \\
&= P(-0.8 \le Z \le 2) \\
  &= F(2) - F(-0.8) \\
  &= 0.9772 - 0.2119 \\
  &= 0.7653
\end{aligned}
$$

A computer gives 0.7654. A table that prints 0.9773 for $F(2)$ also gives 0.7654. The difference is a rounding in the last decimal, which is normal for table work.

```figure
limits
The bell curve on two axes, x values on top and z values below. The strip from 26 to 40 is shaded, and the grey area to the left of 26 is what gets subtracted.
```

**A common slip.** The minus sign of $-0.8$ gets dropped, and the calculation becomes $0.9772 - 0.7881 = 0.1891$. That is the area from 34 to 40, which leaves out everything from 26 to 34. The sketch catches this: the mean of 30 lies well inside the interval from 26 to 40, so the answer must be much more than 0.19.

### Above 45

$$
z = \frac{45 - 30}{5} = 3
$$

$$
\begin{aligned}
P(X > 45) &= 1 - F(3) \\
  &= 1 - 0.9987 \\
  &= 0.0013
\end{aligned}
$$

A little over 1 in 1000. A computer gives 0.00135; a table that prints 0.9986 gives 0.0014. This is 3 standard deviations above the mean, so a tiny tail is exactly what the [68-95-99.7 rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/) predicts.

## Translating words into areas

The question rarely says "find $P(X > 38)$." It says "what percentage scored above 38?" or "how many last longer than 200 hours?" Here is how common phrases map to areas:

| Words | Area |
|---|---|
| below, less than, at most | left |
| above, more than, at least, exceeds | right |
| between, from ... to | between |
| outside, rejected, defective | both tails |

The last row is for a question with two limits. With a single limit, "rejected" is only the tail beyond that limit.

For a [continuous variable](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/), a single point has probability zero, so "more than 38" and "at least 38" give the same number. The boundary point itself contributes no area.

### A few quick examples

Test scores are normal with mean 30 and SD 4.

**Below 40:** $z = \frac{40 - 30}{4} = 2.5$. $F(2.5) = 0.9938$, so about 99.4% scored below 40.

**Above 38:** $z = \frac{38 - 30}{4} = 2$. $1 - F(2) = 1 - 0.9772 = 0.0228$, about 2.3%.

**Between 70 and 80, on a different test** with mean 75 and SD 4:

$$
\begin{aligned}
z_{70} &= \frac{70 - 75}{4} = -1.25 \\
z_{80} &= \frac{80 - 75}{4} = 1.25
\end{aligned}
$$

$$
\begin{aligned}
&F(1.25) - F(-1.25) \\
&= 0.8944 - 0.1056 \\
  &= 0.7888
\end{aligned}
$$

A computer gives 0.7887.

### Exactly one value, and a limit past the table

Rainfall in July is normal with mean 12 cm and SD 1.25 cm.

**Above 15 cm:** $z = \frac{15 - 12}{1.25} = 2.4$. $1 - 0.9918 = 0.0082$, about 0.8%.

**Between 13 and 18 cm:** $z_{13} = \frac{13 - 12}{1.25} = 0.8$ and $z_{18} = \frac{18 - 12}{1.25} = 4.8$. A $z$ of 4.8 is past the end of any standard table. At that point the area is 1.0000 to four decimal places, so the calculation becomes $1 - 0.7881 = 0.2119$.

**Exactly 12 cm:** zero. No table lookup needed. A continuous variable assigns [probability zero to a single point](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/), because a single point has no width and therefore no area, even though 12 is the mean and the curve is at its highest there.

## How many people

When the question asks "how many students," multiply the probability by the size of the group at the end, then round to a whole number. The result is an expected number, not a promise: a real group will differ a little.

750 students took a test. Marks are normal with mean 45 and SD 5.

**Above 45:** 45 is the mean, so exactly half the area lies above it. $0.5 \times 750 = 375$ students. Below 45: also 375. No table needed.

**Between 35 and 50:**

$$
\begin{aligned}
z_{35} &= \frac{35 - 45}{5} = -2 \\
z_{50} &= \frac{50 - 45}{5} = 1
\end{aligned}
$$

$F(-2) = 1 - 0.9772 = 0.0228$.

$$
\begin{aligned}
&F(1) - F(-2) \\
&= 0.8413 - 0.0228 \\
  &= 0.8185
\end{aligned}
$$

$0.8185 \times 750 = 613.9$, about 614 students.

**Above 50:** $z = 1$, so $1 - 0.8413 = 0.1587$. $0.1587 \times 750 = 119.0$, about 119 students.

### When the variance is given, not the SD

Salaries of 500 people are normal with mean 20 lakhs a year and **variance 4**. The standardizing formula needs the standard deviation, not the variance, so take the square root first: $\sigma = \sqrt{4} = 2$.

**Above 22 lakhs:**

$$
z = \frac{22 - 20}{2} = 1
$$

$1 - 0.8413 = 0.1587$. $0.1587 \times 500 = 79.35$, about 79 people.

**Below 16 lakhs:** $z = \frac{16 - 20}{2} = -2$. $F(-2) = 0.0228$. $0.0228 \times 500 = 11.4$, about 11 people.

**Between 16 and 22 lakhs:** $0.8185 \times 500 = 409.25$, about 409 people.

```figure
groups
The salary curve cut at 16 and 22 lakhs, with the three groups labelled: 11 people below 16, 409 between, and 79 above 22.
```

Notice that $79 + 11 + 409 = 499$, one short of 500. That is only rounding: before rounding, $79.35 + 11.4 + 409.25 = 500.00$. There is no fault in the data.

**A common slip.** Using 4 as the standard deviation instead of the variance. With $\sigma = 4$, the $z$-score for 22 becomes $\frac{22 - 20}{4} = 0.5$, the share above 22 becomes 0.3085, and the count becomes 154 people, about twice the right number. The notation [$N(20, 4)$](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/) puts the variance second, so $\sigma = 2$.

## From a share back to a value

So far every problem has been forwards: a value is given and an area is wanted. Sometimes the question runs the other way. "Which mark starts the top 5%?" gives an area and asks for a value.

Marks are normal with mean 73 and SD 8. Two forward questions first.

**Below 91:** $z = \frac{91 - 73}{8} = 2.25$. $F(2.25) = 0.9878$. So "most students scored below 91" is true: about 98.8%.

**Between 65 and 89:** $z_{65} = -1$ and $z_{89} = 2$.

$$
\begin{aligned}
&F(2) - F(-1) \\
&= 0.9772 - 0.1587 \\
  &= 0.8185
\end{aligned}
$$

A computer gives 0.8186.

### The backwards question

Only the top 5% of students make a dean's list. Which mark starts it?

The same steps run in reverse:

1. **Turn the share into a left area.** "Top 5%" means 95% of students are below the cutoff. The left area is 0.95.
2. **Look up the left area inside the [z table](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/) to find $z$.** A left area of 0.95 gives $z = 1.645$.
3. **Convert $z$ back to a value** using the standardizing formula solved for $x$: $x = \mu + z\sigma$.

$$
\begin{aligned}
x &= 73 + 1.645 \times 8 \\
  &= 86.16 \approx 86.2
\end{aligned}
$$

```figure
cutoff
The curve on two axes, with the top 5% shaded to the right of z = 1.645. An arrow leads from z = 1.645 down to 86.2 on the marks axis.
```

**Check forward:** $\frac{86.16 - 73}{8} = 1.645$, which confirms the lookup. And 86.2 is above the mean of 73, as a top-5% mark must be.

**A common slip.** Looking up 0.05 as a left area gives $z = -1.645$ and $x = 73 + (-1.645)(8) = 59.84$. That is the mark with 5% below it, the bottom 5%, not the top.

**The middle 90% of marks** has 5% in each tail. The boundaries are $73 \pm 1.645 \times 8$, giving 59.84 to 86.16.

Here are the most-used $z$-values for backwards problems, from the [z table post](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/03-the-standard-normal-and-the-z-table/):

| Left area | $z$ |
|---|---|
| 0.01 | $-2.33$ |
| 0.10 | $-1.28$ |
| 0.90 | 1.28 |
| 0.95 | 1.645 |
| 0.975 | 1.96 |

### Percentiles

A [percentile](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/) is the value with that percentage of the distribution below it. The median is the 50th percentile. The 90th percentile has 90% below it, so the left area is already given.

Heights of a group of men are normal with mean 175 cm and SD 7 cm.

**90th percentile:** left area 0.90, $z = 1.28$.

$$
\begin{aligned}
x &= 175 + 1.28 \times 7 \\
  &= 183.96 \text{ cm}
\end{aligned}
$$

A computer gives 183.97 cm.

Two forward questions about the same distribution, where $z$ does not stop after two decimals and must be rounded to two:

**Above 185 cm:** $z = \frac{185 - 175}{7} = \frac{10}{7} = 1.4286$, rounded to 1.43. $1 - F(1.43) = 1 - 0.9236 = 0.0764$. A computer gives 0.0766.

**Between 170 and 180 cm:** $z = \frac{\pm 5}{7} = \pm 0.714$, rounded to $\pm 0.71$.

$$
\begin{aligned}
&F(0.71) - F(-0.71) \\
&= 0.7611 - 0.2389 \\
&= 0.5222
\end{aligned}
$$

A computer gives 0.5249. Rounding $z$ to two decimals moves the answer in the third decimal at times. That is normal for table work.

## When the mean or the SD is the unknown

The standardizing formula $z = \frac{x - \mu}{\sigma}$ ties four numbers together: $x$, $\mu$, $\sigma$, and $z$. A given area fixes $z$. If you know two of the other three, you can find the last one. One equation finds one unknown. Two unknowns need two areas.

The procedure is always the same: turn the area into a left area, turn the left area into $z$ **with its sign**, then solve.

| Unknown | Formula |
|---|---|
| value | $x = \mu + z\sigma$ |
| mean | $\mu = x - z\sigma$ |
| SD | $\sigma = \frac{x - \mu}{z}$ |

The SD row requires $z \ne 0$. At the mean, both $x - \mu$ and $z$ are zero, and the equation says nothing about the spread.

### Finding the mean

A machine fills packets marked 500 g. The fill weight is normal with SD 4 g. At most 1% of packets may hold less than 500 g. What is the lowest mean the machine can be set to?

At the limit, the left area at 500 g is exactly 0.01. From the table, $z = -2.33$. The sign is negative because 500 must lie below the mean: if only 1% fall below 500, then 500 is in the lower tail.

$$
\begin{aligned}
-2.33 &= \frac{500 - \mu}{4} \\
\mu &= 500 + 2.33 \times 4 \\
  &= 509.32
\end{aligned}
$$

Set the machine to about 509.3 g, which is 9.3 g more than what is printed on the packet. That is the price of the spread. A smaller standard deviation would need less extra fill.

**A common slip.** Using $z = +2.33$ gives $\mu = 490.68$, a mean below 500. With that setting, 99% of the packets would be too light.

### Finding the SD

Delivery time is normal with mean 40 minutes. 10% of deliveries take more than 50 minutes. What is the standard deviation?

The right area at 50 is 0.10, so the left area is 0.90, giving $z = 1.28$.

$$
\begin{aligned}
1.28 &= \frac{50 - 40}{\sigma} \\
\sigma &= \frac{10}{1.28}
  \approx 7.81
\end{aligned}
$$

About 7.81 minutes. A standard deviation is always positive. If you get a negative one, the sign of $z$ is wrong. The picture is the same as for the top 5%, but this time the area and the value are known, and the width of the bell is not.

### Finding both from two areas

Marks on a test are normal. 10% of students scored below 35, and 5% scored above 80. What are the mean and SD?

Two facts give two equations. For 35: left area 0.10, $z = -1.28$. For 80: left area 0.95, $z = 1.645$. Each boundary satisfies $x = \mu + z\sigma$:

$$
\begin{aligned}
35 &= \mu - 1.28\sigma \\
80 &= \mu + 1.645\sigma
\end{aligned}
$$

Subtract the first equation from the second. The $\mu$ terms cancel:

$$
\begin{aligned}
45 &= 2.925\sigma \\
\sigma &\approx 15.38
\end{aligned}
$$

Substitute back into the first equation:

$$
\begin{aligned}
\mu &= 35 + 1.28 \times 15.38 \\
  &\approx 54.69
\end{aligned}
$$

Check with the second: $54.69 + 1.645 \times 15.38 \approx 80$. The mean of 54.7 is nearer to 35 than to 80, which makes sense: 80 is more standard deviations from the mean than 35 is.

## Outside two limits: a quality-control example

The diameters of washers from one process are normal. A sample of 200 is measured, giving a mean of 0.500 cm and an SD of 0.005 cm. These are taken as the mean and SD of the whole process. The allowed range is 0.492 cm to 0.506 cm. What share is rejected?

Before looking at the numbers: which side do you think rejects more washers, too small or too large?

```figure
washers
The diameter curve on two axes, with both tails shaded. Below 0.492 cm (z = -1.6) the area is 0.0548, above 0.506 cm (z = 1.2) it is 0.1151, and the allowed region between them is 0.8301.
```

The upper limit, 0.506, is only 1.2 standard deviations above the mean, while the lower limit, 0.492, is 1.6 standard deviations below it. The upper limit is closer to the mean in standard deviations, so more washers are rejected for being too large.

$$
\begin{aligned}
z_1 &= \frac{0.492 - 0.500}{0.005}
  = -1.6 \\
z_2 &= \frac{0.506 - 0.500}{0.005}
  = 1.2
\end{aligned}
$$

The share inside the limits:

$$
\begin{aligned}
&F(1.2) - F(-1.6) \\
&= 0.8849 - 0.0548 \\
&= 0.8301
\end{aligned}
$$

The share rejected is $1 - 0.8301 = 0.1699$, about 17%. Of 200 washers, that is about 34. You can also add the two tails directly: $0.0548 + 0.1151 = 0.1699$.

**A common slip.** Stopping at 0.8301. That is the share accepted. The question asks for the share rejected.

### What it says about the process

About 1 in 6 washers is thrown away. That is not good enough. Two things could be changed.

**Centre.** The midpoint of the allowed range is 0.499, but the process mean is 0.500. Moving the mean to 0.499 would make the limits symmetric: $z = \pm 1.4$. The share inside becomes:

$$
\begin{aligned}
&F(1.4) - F(-1.4) \\
&= 0.9192 - 0.0808 \\
&= 0.8384
\end{aligned}
$$

Still about 16% are rejected. A small gain.

**Spread.** This is where the real improvement lies. With the mean at 0.499, to get 95% of washers inside the limits we need $z = \pm 1.96$ at each boundary. The distance from the midpoint 0.499 to each limit is 0.007 cm, so we need:

$$
\sigma = \frac{0.007}{1.96} \approx 0.0036 \text{ cm}
$$

That is down from the current 0.005 cm. Tightening the spread of the process is the same kind of problem as finding the SD from an area.

## Rounded measurements

Resistances are normal with mean 40 ohms and SD 2 ohms.

**Above 43 ohms:** $z = \frac{43 - 40}{2} = 1.5$. $1 - F(1.5) = 1 - 0.9332 = 0.0668$, or 6.68%.

Now suppose the resistances are measured **to the nearest ohm**. What share is noted as above 43? Is it still 6.68%?

```figure
rounding
A zoomed view of the right side of the curve, from 42 to 45 ohms. The boundary between noted-as-43 and noted-as-44 falls at 43.5. The area above 43 is 6.68% and the area above 43.5 is 4.01%.
```

When a value is rounded to the nearest ohm, every true value from 42.5 up to 43.5 gets written down as 43, and every true value from 43.5 up to 44.5 gets written down as 44. So "noted above 43" means "noted as 44 or more," which means the true value is above 43.5.

$$
z = \frac{43.5 - 40}{2} = 1.75
$$

$1 - F(1.75) = 1 - 0.9599 = 0.0401$, or 4.01%.

The difference of 2.67% between 6.68% and 4.01% represents resistances whose true value is above 43 but which get written down as 43 because they fall between 43 and 43.5. That is the grey strip in the figure.

A whole number after rounding stands for a strip one unit wide, half a unit on each side:

| Noted | True value |
|---|---|
| above 43 | above 43.5 |
| 43 or more | above 42.5 |
| exactly 43 | 42.5 to 43.5 |
| below 43 | below 42.5 |

**Noted as exactly 43:** $z_{42.5} = 1.25$ and $z_{43.5} = 1.75$.

$$
\begin{aligned}
&F(1.75) - F(1.25) \\
&= 0.9599 - 0.8944 \\
  &= 0.0655
\end{aligned}
$$

A computer gives 0.0656. This is not zero, because "exactly 43" after rounding is really a strip of width 1. A true value of exactly 43.000... has [probability zero](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/).

For other units, the half-unit shift matches the precision of the rounding. To the nearest 0.1, shift by 0.05. Only apply this correction when the question says the values are rounded. Otherwise, use the limits as given.

The same half-unit correction comes back when a normal curve is used to approximate a count. That is the next post, [the normal approximation to the binomial](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/05-the-normal-approximation-to-the-binomial/).

## Checking with Python

The `NormalDist` class takes the mean and the standard deviation (not the variance).

```python
from statistics import NormalDist

X = NormalDist(30, 5)
print(round(X.cdf(40) - X.cdf(26), 4))   # 0.7654

marks = NormalDist(73, 8)
print(round(marks.cdf(91), 4))           # 0.9878
print(round(marks.inv_cdf(0.95), 2))     # 86.16
```

## Symbols

| Symbol | How to say it and what it means |
|---|---|
| $X$ | "X", the variable in its own units, assumed normal here |
| $x$ | "x", one value of $X$ |
| $\mu$ | "mu", the mean of $X$ |
| $\sigma$ | "sigma", the standard deviation of $X$. $\sigma^2$ is the variance |
| $Z$, $z$ | "Z" and "z", the standard normal variable and one value of it: how many SDs from the mean |
| $F(z)$ | "capital F of z", the area to the left of $z$ under the standard normal curve |

## What to remember

- Write, sketch, convert to $z$, read the table. Then answer in the words of the question.
- The standardizing formula uses the SD. If the variance is given, take the square root first.
- Number of people: share times group size, round at the end.
- Backwards: turn the share into a left area, find $z$ with its sign, then $x = \mu + z\sigma$. The same equation finds $\mu$ or $\sigma$ when those are unknown.
- Outside two limits: 1 minus the inside.
- "To the nearest unit": move the limit by half a unit. One exact value of a continuous variable has probability 0.

## Test yourself

The table values you need are in the worked examples above or given in the question.

1. Device lifetimes are normal with mean 250 hours and SD 20. (a) Find $P(X > 200)$. (b) What percentage of devices last between 250 and 300 hours? (c) If lifetimes are noted to the nearest hour, what limits would you use for part (b)?

2. Battery life is normal with mean 12 hours and SD 3. What percentage of batteries last (a) above 15 hours, (b) below 6 hours, (c) between 10 and 14 hours? Extra table value: $F(0.67) = 0.7486$.

3. Instrument life is normal with mean 12 months and variance 4. Find the probability of lasting (a) below 7 months, (b) between 7 and 12 months.

4. The flow coefficient of a valve is normal with mean 496 and SD 25. Find the probability (a) at least 450, (b) between 445.5 and 522. Extra table values: $F(1.84) = 0.9671$, $F(2.02) = 0.9783$, $F(1.04) = 0.8508$.

5. The 750 students from above (mean 45, SD 5): which mark starts the best 75?

6. (a) A normal variable has SD 6, and 20% of values fall below 50. Left area 0.20 gives $z = -0.84$. Find the mean. (b) A normal variable has mean 60, and 2.5% of values are above 79.6. Find the SD.

7. Draw it: the washer curve with the mean moved to 0.499, both limits in cm and in $z$, and the rejected parts shaded.

> **Answers.**
>
> 1. (a) $z = -2.5$, $F(2.5) = 0.9938$. (b) $z$ goes from 0 to 2.5, so $0.9938 - 0.5 = 0.4938$, about 49.4%. (c) Limits become 249.5 to 300.5. By computer, the area is 0.5042.
>
> 2. (a) $z = 1$, $1 - 0.8413 = 0.1587$, about 15.87%. (b) $z = -2$, $F(-2) = 0.0228$, about 2.28%. (c) $z = \pm 0.67$, $0.7486 - 0.2514 = 0.4972$, about 50%. A computer gives 49.5%, since the exact $z$ is 0.6667.
>
> 3. SD $= \sqrt{4} = 2$. (a) $z = \frac{7 - 12}{2} = -2.5$, $F(-2.5) = 1 - 0.9938$, which is $0.0062$. (b) $0.5 - 0.0062 = 0.4938$.
>
> 4. (a) $z = \frac{450 - 496}{25} = -1.84$, $F(1.84) = 0.9671$. (b) $z_1 = \frac{445.5 - 496}{25} = -2.02$ and $z_2 = \frac{522 - 496}{25} = 1.04$, $0.8508 - 0.0217 = 0.8291$.
>
> 5. 75 out of 750 is the top 10%. Left area 0.90, $z = 1.28$. $x = 45 + 1.28 \times 5$, which is $45 + 6.4 = 51.4$.
>
> 6. (a) $\mu = 50 + 0.84 \times 6 = 55.04$. (b) Left area $= 0.975$, $z = 1.96$. $\sigma = \frac{79.6 - 60}{1.96} = \frac{19.6}{1.96} = 10$.
>
> 7. With the mean at 0.499, both limits are 0.007 cm from the centre, so $z = \pm\frac{0.007}{0.005} = \pm 1.4$. Each tail has area $1 - 0.9192 = 0.0808$, and together the rejected share is $2 \times 0.0808 = 0.1616$.

## Figures

```html figure=limits
<svg viewBox="0 0 300 200" role="img" aria-label="A normal curve with mean 30 and SD 5 above two axes. 26 lines up with z = -0.8 and 40 with z = 2. The area between them is 0.7653. The area left of 26, 0.2119, is shaded in grey.">
  <style>.limits-in { fill: var(--accent); fill-opacity: 0.35; } .limits-out { fill: var(--muted); fill-opacity: 0.25; } .limits-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .limits-cut { stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="limits-out" d="M14 125.7 L15.7 125.6 L17.5 125.6 L19.2 125.5 L20.9 125.4 L22.7 125.3 L24.4 125.2 L26.1 125.1 L27.9 125 L29.6 124.9 L31.3 124.7 L33.1 124.6 L34.8 124.4 L36.5 124.1 L38.3 123.9 L40 123.6 L41.7 123.3 L43.5 123 L45.2 122.6 L46.9 122.2 L48.7 121.8 L50.4 121.3 L52.1 120.8 L53.9 120.2 L55.6 119.6 L57.3 118.9 L59.1 118.2 L60.8 117.3 L62.5 116.5 L64.3 115.5 L66 114.5 L67.7 113.5 L69.5 112.3 L71.2 111.1 L72.9 109.7 L74.7 108.3 L76.4 106.9 L78.1 105.3 L79.9 103.6 L81.6 101.9 L83.3 100.1 L85.1 98.2 L86.8 96.1 L88.5 94.1 L90.3 91.9 L92 89.7 L93.7 87.3 L95.5 84.9 L97.2 82.5 L98.9 80 L100.7 77.4 L102.4 74.8 L104.1 72.1 L105.9 69.4 L107.6 66.7 L109.3 64 L111.1 61.2 L112.8 58.5 L114.5 55.8 L116.3 53.1 L118 50.5 L118 126 L14 126 Z"/>
  <path class="limits-in" d="M118 50.5 L119.9 47.7 L121.7 45 L123.6 42.4 L125.5 39.8 L127.3 37.4 L129.2 35.2 L131.1 33 L132.9 31 L134.8 29.2 L136.7 27.6 L138.5 26.2 L140.4 25 L142.3 23.9 L144.1 23.1 L146 22.5 L147.9 22.1 L149.7 22 L151.6 22.1 L153.5 22.4 L155.3 22.9 L157.2 23.7 L159.1 24.6 L160.9 25.8 L162.8 27.2 L164.7 28.8 L166.5 30.5 L168.4 32.4 L170.3 34.5 L172.1 36.8 L174 39.1 L175.9 41.6 L177.7 44.2 L179.6 46.9 L181.5 49.7 L183.3 52.5 L185.2 55.4 L187.1 58.3 L188.9 61.2 L190.8 64.2 L192.7 67.1 L194.5 70 L196.4 72.9 L198.3 75.8 L200.1 78.6 L202 81.3 L203.9 84 L205.7 86.6 L207.6 89.1 L209.5 91.6 L211.3 93.9 L213.2 96.1 L215.1 98.3 L216.9 100.4 L218.8 102.3 L220.7 104.2 L222.5 105.9 L224.4 107.6 L226.3 109.1 L228.1 110.6 L230 111.9 L230 126 L118 126 Z"/>
  <path class="limits-curve" d="M14 125.7 L17.4 125.6 L20.8 125.4 L24.2 125.3 L27.6 125 L31 124.8 L34.4 124.4 L37.8 124 L41.2 123.4 L44.6 122.8 L48 122 L51.4 121 L54.8 119.9 L58.2 118.5 L61.6 117 L65 115.1 L68.4 113 L71.8 110.6 L75.2 107.9 L78.6 104.9 L82 101.5 L85.4 97.8 L88.8 93.7 L92.2 89.4 L95.6 84.8 L99 79.9 L102.4 74.8 L105.8 69.5 L109.2 64.2 L112.6 58.8 L116 53.5 L119.4 48.4 L122.8 43.5 L126.2 38.9 L129.6 34.7 L133 31 L136.4 27.8 L139.8 25.3 L143.2 23.5 L146.6 22.4 L150 22 L153.4 22.4 L156.8 23.5 L160.2 25.3 L163.6 27.8 L167 31 L170.4 34.7 L173.8 38.9 L177.2 43.5 L180.6 48.4 L184 53.5 L187.4 58.8 L190.8 64.2 L194.2 69.5 L197.6 74.8 L201 79.9 L204.4 84.8 L207.8 89.4 L211.2 93.7 L214.6 97.8 L218 101.5 L221.4 104.9 L224.8 107.9 L228.2 110.6 L231.6 113 L235 115.1 L238.4 117 L241.8 118.5 L245.2 119.9 L248.6 121 L252 122 L255.4 122.8 L258.8 123.4 L262.2 124 L265.6 124.4 L269 124.8 L272.4 125 L275.8 125.3 L279.2 125.4 L282.6 125.6 L286 125.7"/>
  <line class="limits-cut" x1="118" y1="50.5" x2="118" y2="126"/>
  <line class="limits-cut" x1="230" y1="111.9" x2="230" y2="126"/>
  <line class="fig-line" stroke-dasharray="3 3" x1="118" y1="146" x2="118" y2="174"/>
  <line class="fig-line" stroke-dasharray="3 3" x1="230" y1="146" x2="230" y2="174"/>
  <line class="fig-line" x1="12" y1="126" x2="288" y2="126"/>
  <line class="fig-line" x1="118" y1="126" x2="118" y2="130"/>
  <text class="fig-text" x="118" y="142" text-anchor="middle">26</text>
  <line class="fig-line" x1="150" y1="126" x2="150" y2="130"/>
  <text class="fig-note" x="150" y="142" text-anchor="middle">30</text>
  <line class="fig-line" x1="230" y1="126" x2="230" y2="130"/>
  <text class="fig-text" x="230" y="142" text-anchor="middle">40</text>
  <line class="fig-line" x1="12" y1="174" x2="288" y2="174"/>
  <line class="fig-line" x1="118" y1="174" x2="118" y2="178"/>
  <text class="fig-text" x="118" y="190" text-anchor="middle">−0.8</text>
  <line class="fig-line" x1="150" y1="174" x2="150" y2="178"/>
  <text class="fig-note" x="150" y="190" text-anchor="middle">0</text>
  <line class="fig-line" x1="230" y1="174" x2="230" y2="178"/>
  <text class="fig-text" x="230" y="190" text-anchor="middle">2</text>
  <text class="fig-text" x="160" y="96" text-anchor="middle">0.7653</text>
  <text class="fig-note" x="62" y="76" text-anchor="middle">left of 26</text>
  <text class="fig-note" x="62" y="90" text-anchor="middle">0.2119</text>
  <text class="fig-note" x="28" y="142" text-anchor="middle">x</text>
  <text class="fig-note" x="28" y="190" text-anchor="middle">z</text>
</svg>
```

```html figure=groups
<svg viewBox="0 0 300 170" role="img" aria-label="A normal curve with mean 20 and SD 2 cut at 16 and 22. Of 500 people, 11 are below 16, 409 are between 16 and 22, and 79 are above 22.">
  <style>.groups-in { fill: var(--accent); fill-opacity: 0.35; } .groups-out { fill: var(--muted); fill-opacity: 0.25; } .groups-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .groups-cut { stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="groups-out" d="M14 125.7 L14.9 125.7 L15.9 125.6 L16.8 125.6 L17.7 125.6 L18.7 125.5 L19.6 125.5 L20.5 125.4 L21.5 125.4 L22.4 125.4 L23.3 125.3 L24.3 125.3 L25.2 125.2 L26.1 125.1 L27.1 125.1 L28 125 L28.9 124.9 L29.9 124.9 L30.8 124.8 L31.7 124.7 L32.7 124.6 L33.6 124.5 L34.5 124.4 L35.5 124.3 L36.4 124.2 L37.3 124 L38.3 123.9 L39.2 123.8 L40.1 123.6 L41.1 123.4 L42 123.3 L42.9 123.1 L43.9 122.9 L44.8 122.7 L45.7 122.5 L46.7 122.3 L47.6 122.1 L48.5 121.8 L49.5 121.6 L50.4 121.3 L51.3 121 L52.3 120.7 L53.2 120.4 L54.1 120.1 L55.1 119.8 L56 119.4 L56.9 119.1 L57.9 118.7 L58.8 118.3 L59.7 117.8 L60.7 117.4 L61.6 117 L62.5 116.5 L63.5 116 L64.4 115.5 L65.3 114.9 L66.3 114.4 L67.2 113.8 L68.1 113.2 L69.1 112.6 L70 111.9 L70 126 L14 126 Z"/>
  <path class="groups-in" d="M70 111.9 L72 110.5 L74 108.9 L76 107.2 L78 105.4 L80 103.5 L82 101.5 L84 99.3 L86 97.1 L88 94.7 L90 92.2 L92 89.7 L94 87 L96 84.2 L98 81.3 L100 78.4 L102 75.4 L104 72.3 L106 69.2 L108 66.1 L110 62.9 L112 59.8 L114 56.6 L116 53.5 L118 50.5 L120 47.5 L122 44.6 L124 41.8 L126 39.1 L128 36.6 L130 34.2 L132 32 L134 30 L136 28.2 L138 26.6 L140 25.2 L142 24.1 L144 23.2 L146 22.5 L148 22.1 L150 22 L152 22.1 L154 22.5 L156 23.2 L158 24.1 L160 25.2 L162 26.6 L164 28.2 L166 30 L168 32 L170 34.2 L172 36.6 L174 39.1 L176 41.8 L178 44.6 L180 47.5 L182 50.5 L184 53.5 L186 56.6 L188 59.8 L190 62.9 L190 126 L70 126 Z"/>
  <path class="groups-out" d="M190 62.9 L191.6 65.4 L193.2 68 L194.8 70.5 L196.4 72.9 L198 75.4 L199.6 77.8 L201.2 80.2 L202.8 82.5 L204.4 84.8 L206 87 L207.6 89.1 L209.2 91.2 L210.8 93.2 L212.4 95.2 L214 97.1 L215.6 98.9 L217.2 100.6 L218.8 102.3 L220.4 103.9 L222 105.4 L223.6 106.9 L225.2 108.2 L226.8 109.5 L228.4 110.8 L230 111.9 L231.6 113 L233.2 114 L234.8 115 L236.4 115.9 L238 116.8 L239.6 117.5 L241.2 118.3 L242.8 118.9 L244.4 119.6 L246 120.2 L247.6 120.7 L249.2 121.2 L250.8 121.7 L252.4 122.1 L254 122.5 L255.6 122.8 L257.2 123.1 L258.8 123.4 L260.4 123.7 L262 123.9 L263.6 124.2 L265.2 124.4 L266.8 124.5 L268.4 124.7 L270 124.8 L271.6 125 L273.2 125.1 L274.8 125.2 L276.4 125.3 L278 125.4 L279.6 125.5 L281.2 125.5 L282.8 125.6 L284.4 125.6 L286 125.7 L286 126 L190 126 Z"/>
  <path class="groups-curve" d="M14 125.7 L17.4 125.6 L20.8 125.4 L24.2 125.3 L27.6 125 L31 124.8 L34.4 124.4 L37.8 124 L41.2 123.4 L44.6 122.8 L48 122 L51.4 121 L54.8 119.9 L58.2 118.5 L61.6 117 L65 115.1 L68.4 113 L71.8 110.6 L75.2 107.9 L78.6 104.9 L82 101.5 L85.4 97.8 L88.8 93.7 L92.2 89.4 L95.6 84.8 L99 79.9 L102.4 74.8 L105.8 69.5 L109.2 64.2 L112.6 58.8 L116 53.5 L119.4 48.4 L122.8 43.5 L126.2 38.9 L129.6 34.7 L133 31 L136.4 27.8 L139.8 25.3 L143.2 23.5 L146.6 22.4 L150 22 L153.4 22.4 L156.8 23.5 L160.2 25.3 L163.6 27.8 L167 31 L170.4 34.7 L173.8 38.9 L177.2 43.5 L180.6 48.4 L184 53.5 L187.4 58.8 L190.8 64.2 L194.2 69.5 L197.6 74.8 L201 79.9 L204.4 84.8 L207.8 89.4 L211.2 93.7 L214.6 97.8 L218 101.5 L221.4 104.9 L224.8 107.9 L228.2 110.6 L231.6 113 L235 115.1 L238.4 117 L241.8 118.5 L245.2 119.9 L248.6 121 L252 122 L255.4 122.8 L258.8 123.4 L262.2 124 L265.6 124.4 L269 124.8 L272.4 125 L275.8 125.3 L279.2 125.4 L282.6 125.6 L286 125.7"/>
  <line class="groups-cut" x1="70" y1="111.9" x2="70" y2="126"/>
  <line class="groups-cut" x1="190" y1="62.9" x2="190" y2="126"/>
  <line class="fig-line" x1="12" y1="126" x2="288" y2="126"/>
  <line class="fig-line" x1="70" y1="126" x2="70" y2="130"/>
  <text class="fig-text" x="70" y="142" text-anchor="middle">16</text>
  <line class="fig-line" x1="150" y1="126" x2="150" y2="130"/>
  <text class="fig-note" x="150" y="142" text-anchor="middle">20</text>
  <line class="fig-line" x1="190" y1="126" x2="190" y2="130"/>
  <text class="fig-text" x="190" y="142" text-anchor="middle">22</text>
  <text class="fig-text" x="132" y="92" text-anchor="middle">409 people</text>
  <text class="fig-text" x="44" y="96" text-anchor="middle">11 people</text>
  <text class="fig-text" x="244" y="82" text-anchor="middle">79 people</text>
  <text class="fig-note" x="150" y="160" text-anchor="middle">salary in lakhs a year</text>
</svg>
```

```html figure=cutoff
<svg viewBox="0 0 300 212" role="img" aria-label="A standard normal curve with the top 5% shaded, starting at z = 1.645. An arrow leads down from 1.645 on the z axis to 86.2 on the marks axis, where the mean is 73.">
  <style>.cutoff-in { fill: var(--accent); fill-opacity: 0.35; } .cutoff-out { fill: var(--muted); fill-opacity: 0.25; } .cutoff-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .cutoff-cut { stroke: var(--fg); stroke-width: 1.5; }</style>
  <defs><marker id="cutoff-tip" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="var(--fg)"/></marker></defs>
  <path class="cutoff-in" d="M215.8 99.1 L217 100.4 L218.1 101.6 L219.3 102.8 L220.5 104 L221.7 105.1 L222.8 106.2 L224 107.2 L225.2 108.2 L226.3 109.2 L227.5 110.1 L228.7 111 L229.8 111.8 L231 112.6 L232.2 113.4 L233.4 114.1 L234.5 114.8 L235.7 115.5 L236.9 116.2 L238 116.8 L239.2 117.3 L240.4 117.9 L241.5 118.4 L242.7 118.9 L243.9 119.4 L245 119.8 L246.2 120.2 L247.4 120.6 L248.6 121 L249.7 121.4 L250.9 121.7 L252.1 122 L253.2 122.3 L254.4 122.6 L255.6 122.8 L256.8 123 L257.9 123.3 L259.1 123.5 L260.3 123.7 L261.4 123.9 L262.6 124 L263.8 124.2 L264.9 124.3 L266.1 124.5 L267.3 124.6 L268.4 124.7 L269.6 124.8 L270.8 124.9 L272 125 L273.1 125.1 L274.3 125.2 L275.5 125.2 L276.6 125.3 L277.8 125.4 L279 125.4 L280.1 125.5 L281.3 125.5 L282.5 125.6 L283.7 125.6 L284.8 125.6 L286 125.7 L286 126 L215.8 126 Z"/>
  <path class="cutoff-curve" d="M14 125.7 L17.4 125.6 L20.8 125.4 L24.2 125.3 L27.6 125 L31 124.8 L34.4 124.4 L37.8 124 L41.2 123.4 L44.6 122.8 L48 122 L51.4 121 L54.8 119.9 L58.2 118.5 L61.6 117 L65 115.1 L68.4 113 L71.8 110.6 L75.2 107.9 L78.6 104.9 L82 101.5 L85.4 97.8 L88.8 93.7 L92.2 89.4 L95.6 84.8 L99 79.9 L102.4 74.8 L105.8 69.5 L109.2 64.2 L112.6 58.8 L116 53.5 L119.4 48.4 L122.8 43.5 L126.2 38.9 L129.6 34.7 L133 31 L136.4 27.8 L139.8 25.3 L143.2 23.5 L146.6 22.4 L150 22 L153.4 22.4 L156.8 23.5 L160.2 25.3 L163.6 27.8 L167 31 L170.4 34.7 L173.8 38.9 L177.2 43.5 L180.6 48.4 L184 53.5 L187.4 58.8 L190.8 64.2 L194.2 69.5 L197.6 74.8 L201 79.9 L204.4 84.8 L207.8 89.4 L211.2 93.7 L214.6 97.8 L218 101.5 L221.4 104.9 L224.8 107.9 L228.2 110.6 L231.6 113 L235 115.1 L238.4 117 L241.8 118.5 L245.2 119.9 L248.6 121 L252 122 L255.4 122.8 L258.8 123.4 L262.2 124 L265.6 124.4 L269 124.8 L272.4 125 L275.8 125.3 L279.2 125.4 L282.6 125.6 L286 125.7"/>
  <line class="cutoff-cut" x1="215.8" y1="93.1" x2="215.8" y2="126"/>
  <line class="fig-line" x1="12" y1="126" x2="288" y2="126"/>
  <line class="fig-line" x1="150" y1="126" x2="150" y2="130"/>
  <text class="fig-note" x="150" y="142" text-anchor="middle">0</text>
  <line class="fig-line" x1="215.8" y1="126" x2="215.8" y2="130"/>
  <text class="fig-text" x="215.8" y="142" text-anchor="middle">1.645</text>
  <line class="fig-line" x1="12" y1="184" x2="288" y2="184"/>
  <line class="fig-line" x1="150" y1="184" x2="150" y2="188"/>
  <text class="fig-note" x="150" y="200" text-anchor="middle">73</text>
  <line class="fig-line" x1="215.8" y1="184" x2="215.8" y2="188"/>
  <text class="fig-text" x="215.8" y="200" text-anchor="middle">86.2</text>
  <line class="cutoff-cut" marker-end="url(#cutoff-tip)" x1="215.8" y1="147" x2="215.8" y2="183"/>
  <text class="fig-note" x="150" y="96" text-anchor="middle">left: 0.95</text>
  <text class="fig-text" x="250" y="92" text-anchor="middle">top 5%</text>
  <text class="fig-note" x="28" y="142" text-anchor="middle">z</text>
  <text class="fig-note" x="28" y="200" text-anchor="middle">marks</text>
  <text class="fig-note" x="132" y="168" text-anchor="middle">73 + 1.645 × 8</text>
</svg>
```

```html figure=washers
<svg viewBox="0 0 300 200" role="img" aria-label="A normal curve with mean 0.500 cm and SD 0.005 cm. Below 0.492 (z = -1.6) the area is 0.0548, above 0.506 (z = 1.2) it is 0.1151, and between them 0.8301.">
  <style>.washers-in { fill: var(--accent); fill-opacity: 0.35; } .washers-out { fill: var(--muted); fill-opacity: 0.25; } .washers-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .washers-cut { stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="washers-in" d="M14 125.7 L15.2 125.6 L16.4 125.6 L17.6 125.6 L18.8 125.5 L20 125.5 L21.2 125.4 L22.4 125.4 L23.6 125.3 L24.8 125.2 L26 125.1 L27.2 125.1 L28.4 125 L29.6 124.9 L30.8 124.8 L32 124.7 L33.2 124.5 L34.4 124.4 L35.6 124.3 L36.8 124.1 L38 123.9 L39.2 123.8 L40.4 123.6 L41.6 123.4 L42.8 123.1 L44 122.9 L45.2 122.6 L46.4 122.4 L47.6 122.1 L48.8 121.8 L50 121.4 L51.2 121.1 L52.4 120.7 L53.6 120.3 L54.8 119.9 L56 119.4 L57.2 118.9 L58.4 118.4 L59.6 117.9 L60.8 117.3 L62 116.8 L63.2 116.1 L64.4 115.5 L65.6 114.8 L66.8 114 L68 113.3 L69.2 112.5 L70.4 111.6 L71.6 110.8 L72.8 109.8 L74 108.9 L75.2 107.9 L76.4 106.9 L77.6 105.8 L78.8 104.7 L80 103.5 L81.2 102.3 L82.4 101.1 L83.6 99.8 L84.8 98.5 L86 97.1 L86 126 L14 126 Z"/>
  <path class="washers-in" d="M198 75.4 L199.5 77.6 L200.9 79.8 L202.4 81.9 L203.9 84 L205.3 86.1 L206.8 88.1 L208.3 90 L209.7 91.9 L211.2 93.7 L212.7 95.5 L214.1 97.2 L215.6 98.9 L217.1 100.5 L218.5 102 L220 103.5 L221.5 104.9 L222.9 106.3 L224.4 107.6 L225.9 108.8 L227.3 110 L228.8 111.1 L230.3 112.1 L231.7 113.1 L233.2 114 L234.7 114.9 L236.1 115.8 L237.6 116.5 L239.1 117.3 L240.5 118 L242 118.6 L243.5 119.2 L244.9 119.8 L246.4 120.3 L247.9 120.8 L249.3 121.2 L250.8 121.7 L252.3 122 L253.7 122.4 L255.2 122.7 L256.7 123 L258.1 123.3 L259.6 123.6 L261.1 123.8 L262.5 124 L264 124.2 L265.5 124.4 L266.9 124.6 L268.4 124.7 L269.9 124.8 L271.3 125 L272.8 125.1 L274.3 125.2 L275.7 125.3 L277.2 125.3 L278.7 125.4 L280.1 125.5 L281.6 125.5 L283.1 125.6 L284.5 125.6 L286 125.7 L286 126 L198 126 Z"/>
  <path class="washers-curve" d="M14 125.7 L17.4 125.6 L20.8 125.4 L24.2 125.3 L27.6 125 L31 124.8 L34.4 124.4 L37.8 124 L41.2 123.4 L44.6 122.8 L48 122 L51.4 121 L54.8 119.9 L58.2 118.5 L61.6 117 L65 115.1 L68.4 113 L71.8 110.6 L75.2 107.9 L78.6 104.9 L82 101.5 L85.4 97.8 L88.8 93.7 L92.2 89.4 L95.6 84.8 L99 79.9 L102.4 74.8 L105.8 69.5 L109.2 64.2 L112.6 58.8 L116 53.5 L119.4 48.4 L122.8 43.5 L126.2 38.9 L129.6 34.7 L133 31 L136.4 27.8 L139.8 25.3 L143.2 23.5 L146.6 22.4 L150 22 L153.4 22.4 L156.8 23.5 L160.2 25.3 L163.6 27.8 L167 31 L170.4 34.7 L173.8 38.9 L177.2 43.5 L180.6 48.4 L184 53.5 L187.4 58.8 L190.8 64.2 L194.2 69.5 L197.6 74.8 L201 79.9 L204.4 84.8 L207.8 89.4 L211.2 93.7 L214.6 97.8 L218 101.5 L221.4 104.9 L224.8 107.9 L228.2 110.6 L231.6 113 L235 115.1 L238.4 117 L241.8 118.5 L245.2 119.9 L248.6 121 L252 122 L255.4 122.8 L258.8 123.4 L262.2 124 L265.6 124.4 L269 124.8 L272.4 125 L275.8 125.3 L279.2 125.4 L282.6 125.6 L286 125.7"/>
  <line class="washers-cut" x1="86" y1="97.1" x2="86" y2="126"/>
  <line class="washers-cut" x1="198" y1="75.4" x2="198" y2="126"/>
  <line class="fig-line" x1="12" y1="126" x2="288" y2="126"/>
  <line class="fig-line" x1="86" y1="126" x2="86" y2="130"/>
  <text class="fig-text" x="86" y="142" text-anchor="middle">0.492</text>
  <line class="fig-line" x1="150" y1="126" x2="150" y2="130"/>
  <text class="fig-note" x="150" y="142" text-anchor="middle">0.500</text>
  <line class="fig-line" x1="198" y1="126" x2="198" y2="130"/>
  <text class="fig-text" x="198" y="142" text-anchor="middle">0.506</text>
  <line class="fig-line" x1="12" y1="174" x2="288" y2="174"/>
  <line class="fig-line" x1="86" y1="174" x2="86" y2="178"/>
  <text class="fig-text" x="86" y="190" text-anchor="middle">−1.6</text>
  <line class="fig-line" x1="150" y1="174" x2="150" y2="178"/>
  <text class="fig-note" x="150" y="190" text-anchor="middle">0</text>
  <line class="fig-line" x1="198" y1="174" x2="198" y2="178"/>
  <text class="fig-text" x="198" y="190" text-anchor="middle">1.2</text>
  <text class="fig-note" x="146" y="82" text-anchor="middle">allowed</text>
  <text class="fig-note" x="146" y="96" text-anchor="middle">0.8301</text>
  <text class="fig-text" x="48" y="76" text-anchor="middle">too small</text>
  <text class="fig-text" x="48" y="90" text-anchor="middle">0.0548</text>
  <text class="fig-text" x="246" y="68" text-anchor="middle">too large</text>
  <text class="fig-text" x="246" y="82" text-anchor="middle">0.1151</text>
  <text class="fig-note" x="24" y="142" text-anchor="middle">cm</text>
  <text class="fig-note" x="24" y="190" text-anchor="middle">z</text>
</svg>
```

```html figure=rounding
<svg viewBox="0 0 300 200" role="img" aria-label="The right side of a normal curve with mean 40 and SD 2, from 42 to 45 ohms. Readings from 42.5 to 43.5 are noted as 43 and from 43.5 to 44.5 as 44. The area above 43 is 6.68% and above 43.5 it is 4.01%.">
  <style>.rounding-in { fill: var(--accent); fill-opacity: 0.35; } .rounding-out { fill: var(--muted); fill-opacity: 0.25; } .rounding-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .rounding-cut { stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="rounding-out" d="M106.6 80.1 L107.3 80.4 L108 80.8 L108.8 81.2 L109.5 81.5 L110.2 81.9 L110.9 82.3 L111.7 82.6 L112.4 83 L113.1 83.4 L113.8 83.7 L114.5 84.1 L115.3 84.5 L116 84.8 L116.7 85.2 L117.4 85.5 L118.1 85.9 L118.9 86.2 L119.6 86.6 L120.3 86.9 L121 87.3 L121.8 87.6 L122.5 88 L123.2 88.3 L123.9 88.7 L124.6 89 L125.4 89.3 L126.1 89.7 L126.8 90 L127.5 90.4 L128.2 90.7 L129 91 L129.7 91.4 L130.4 91.7 L131.1 92 L131.9 92.3 L132.6 92.7 L133.3 93 L134 93.3 L134.7 93.6 L135.5 94 L136.2 94.3 L136.9 94.6 L137.6 94.9 L138.4 95.2 L139.1 95.5 L139.8 95.8 L140.5 96.2 L141.2 96.5 L142 96.8 L142.7 97.1 L143.4 97.4 L144.1 97.7 L144.8 98 L145.6 98.3 L146.3 98.6 L147 98.9 L147.7 99.2 L148.5 99.5 L149.2 99.8 L149.9 100.1 L149.9 140 L106.6 140 Z"/>
  <path class="rounding-in" d="M149.9 100.1 L152.1 100.9 L154.2 101.8 L156.4 102.6 L158.6 103.5 L160.7 104.3 L162.9 105.1 L165.1 105.9 L167.2 106.6 L169.4 107.4 L171.5 108.2 L173.7 108.9 L175.9 109.6 L178 110.3 L180.2 111 L182.4 111.7 L184.5 112.4 L186.7 113.1 L188.9 113.7 L191 114.4 L193.2 115 L195.4 115.6 L197.5 116.2 L199.7 116.8 L201.9 117.4 L204 118 L206.2 118.6 L208.4 119.1 L210.5 119.6 L212.7 120.2 L214.8 120.7 L217 121.2 L219.2 121.7 L221.3 122.2 L223.5 122.7 L225.7 123.1 L227.8 123.6 L230 124 L232.2 124.5 L234.3 124.9 L236.5 125.3 L238.7 125.7 L240.8 126.1 L243 126.5 L245.2 126.9 L247.3 127.3 L249.5 127.6 L251.7 128 L253.8 128.3 L256 128.7 L258.1 129 L260.3 129.3 L262.5 129.6 L264.6 129.9 L266.8 130.2 L269 130.5 L271.1 130.8 L273.3 131.1 L275.5 131.4 L277.6 131.6 L279.8 131.9 L279.8 140 L149.9 140 Z"/>
  <path class="rounding-curve" d="M20 28 L23.2 30.1 L26.5 32.2 L29.7 34.3 L33 36.4 L36.2 38.5 L39.5 40.5 L42.7 42.6 L46 44.7 L49.2 46.7 L52.5 48.8 L55.7 50.8 L59 52.8 L62.2 54.8 L65.5 56.8 L68.7 58.7 L72 60.7 L75.2 62.6 L78.5 64.5 L81.7 66.4 L84.9 68.3 L88.2 70.1 L91.4 71.9 L94.7 73.7 L97.9 75.5 L101.2 77.2 L104.4 78.9 L107.7 80.6 L110.9 82.3 L114.2 83.9 L117.4 85.5 L120.7 87.1 L123.9 88.7 L127.2 90.2 L130.4 91.7 L133.7 93.2 L136.9 94.6 L140.2 96 L143.4 97.4 L146.7 98.7 L149.9 100.1 L153.1 101.4 L156.4 102.6 L159.6 103.9 L162.9 105.1 L166.1 106.3 L169.4 107.4 L172.6 108.5 L175.9 109.6 L179.1 110.7 L182.4 111.7 L185.6 112.8 L188.9 113.7 L192.1 114.7 L195.4 115.6 L198.6 116.5 L201.9 117.4 L205.1 118.3 L208.4 119.1 L211.6 119.9 L214.8 120.7 L218.1 121.4 L221.3 122.2 L224.6 122.9 L227.8 123.6 L231.1 124.2 L234.3 124.9 L237.6 125.5 L240.8 126.1 L244.1 126.7 L247.3 127.3 L250.6 127.8 L253.8 128.3 L257.1 128.8 L260.3 129.3 L263.6 129.8 L266.8 130.2 L270.1 130.7 L273.3 131.1 L276.6 131.5 L279.8 131.9"/>
  <line class="fig-line" x1="12" y1="140" x2="288" y2="140"/>
  <line class="rounding-cut" x1="106.6" y1="80.1" x2="106.6" y2="140"/>
  <line class="rounding-cut" x1="149.9" y1="100.1" x2="149.9" y2="140"/>
  <line class="fig-line" x1="20" y1="140" x2="20" y2="144"/>
  <text class="fig-note" x="20" y="156" text-anchor="middle">42</text>
  <line class="fig-line" x1="106.6" y1="140" x2="106.6" y2="144"/>
  <text class="fig-text" x="106.6" y="156" text-anchor="middle">43</text>
  <line class="fig-line" x1="193.2" y1="140" x2="193.2" y2="144"/>
  <text class="fig-note" x="193.2" y="156" text-anchor="middle">44</text>
  <line class="fig-line" x1="279.8" y1="140" x2="279.8" y2="144"/>
  <text class="fig-note" x="279.8" y="156" text-anchor="middle">45</text>
  <text class="fig-text" x="149.9" y="156" text-anchor="middle">43.5</text>
  <path class="fig-line" d="M63.3 169 V179 M63.3 174 H236.5 M149.9 169 V179 M236.5 169 V179"/>
  <text class="fig-note" x="106.6" y="192" text-anchor="middle">noted 43</text>
  <text class="fig-note" x="193.2" y="192" text-anchor="middle">noted 44</text>
  <text class="fig-text" x="226" y="62" text-anchor="middle">over 43.5: 4.01%</text>
  <text class="fig-note" x="226" y="46" text-anchor="middle">over 43: 6.68%</text>
</svg>
```
