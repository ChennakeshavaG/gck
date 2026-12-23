---
title: "The standard normal distribution and the z table"
date: 2026-12-12
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "One table for every normal distribution: how to standardize, read the z table, and work backwards from an area to a z value."
---

In the [previous post on the normal distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/02-the-normal-distribution/), we saw that heights in a population follow a normal curve with mean 164 cm and standard deviation 6 cm. The 68-95-99.7 rule told us how much of the population falls within 1, 2 or 3 standard deviations of the mean. But what if we need a number the rule does not cover?

For example: what share of people are shorter than 155 cm? That is 9 cm below the mean, which is $9 / 6 = 1.5$ standard deviations. The 68-95-99.7 rule only handles 1, 2 and 3. We need a more complete reference, and that is the z table.

The key idea is that the area under a normal curve depends only on how many standard deviations the endpoints are from the mean. So instead of building a separate table for every possible mean and standard deviation, we can use a single curve and a single table for all of them.

## Standardizing

To use that single table, we first convert any value from our original distribution into a number that counts standard deviations from the mean:

$$
Z = \frac{X - \mu}{\sigma}
$$

This is called **standardizing**. The result $z$ is the number of standard deviations above the mean (when positive) or below it (when negative). A value right at the mean gives $z = 0$. The number has no unit: centimetres divided by centimetres cancels out. This is the same calculation as the [z-score used in feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/), applied to a probability distribution instead of a data column.

For the heights example: a height of 170 cm gives $z = (170 - 164)/6 = 1$, one standard deviation above the mean. A height of 155 cm gives $z = (155 - 164)/6 = -1.5$, one and a half standard deviations below the mean. A height of 164 cm gives $z = 0$.

To go back from $z$ to the original scale, reverse the formula: $x = \mu + z\sigma$. So $z = -1.5$ gives $164 + (-1.5)(6) = 164 - 9 = 155$ cm.

```figure
axes
One normal curve with two horizontal axes underneath. The top axis shows heights in centimetres, the bottom shows z values from minus 3 to 3. The area below 155 cm is shaded, equal to the area below z equals minus 1.5.
```

Probability carries over to the new scale. Because $\sigma > 0$, dividing both sides of an inequality by $\sigma$ does not flip the direction, so:

$$
P(X \le x)
= P\!\left(Z \le \frac{x - \mu}{\sigma}\right)
$$

This means we can answer any question about $X$ by first converting to $z$ and then working with $Z$.

### Mean and variance of Z

For any $X$ that has a mean and a standard deviation above 0, standardizing produces a variable with mean 0 and variance 1, whether or not $X$ is normal. Using the [rules for expectation and variance of a linear function](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/):

$$
\begin{aligned}
E(Z) &= \frac{E(X) - \mu}{\sigma} = 0 \\
V(Z) &= \frac{V(X)}{\sigma^2}
       = \frac{\sigma^2}{\sigma^2} = 1
\end{aligned}
$$

Subtracting a constant shifts the distribution without changing its spread, so the variance stays the same. Dividing by $\sigma$ divides the variance by $\sigma^2$.

If $X$ is normal, then $Z$ is normal too. More generally, when $X \sim N(\mu, \sigma^2)$ and $a \ne 0$, the linear combination $aX + b$ follows $N(a\mu + b,\; a^2 \sigma^2)$. The special case $a = 1/\sigma$, $b = -\mu/\sigma$ gives us $Z$.

### The standard normal distribution

The **standard normal distribution** is the normal distribution with mean 0 and variance 1, written $Z \sim N(0, 1)$. Its standard deviation is also 1. Its [density](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/) is the normal density formula with $\mu = 0$ and $\sigma = 1$, so the $\sigma$ drops out entirely:

$$
f(z) = \frac{1}{\sqrt{2\pi}}\, e^{-z^2/2}
$$

The curve peaks at $z = 0$ with a height of about 0.3989.

### Standardizing does not make a variable normal

Standardizing changes only the centre and scale of a distribution. The shape stays exactly as it was. If $X$ is skewed, $Z$ will be skewed in the same way.

Consider the [exponential density](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/) with rate 2. Its mean is 0.5 and its standard deviation is 0.5. For the value $x = 1$, the z-score is $(1 - 0.5)/0.5 = 1$. The true probability $P(X \le 1) = 1 - e^{-2} \approx 0.8647$. If you looked up $z = 1$ in the z table you would get 0.8413, which is wrong. The z table gives correct answers only when $X$ itself is normal, or close enough to normal for the approximation to be useful.

<details class="answers">
<summary>Deeper: why the sigma disappears</summary>

The area under the original normal curve from $-\infty$ to $x$ is an integral with $\sigma$ in the denominator. Using the [substitution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/) $t = (u - \mu)/\sigma$, we get $du = \sigma\,dt$. The $\sigma$ from $du$ cancels the $\sigma$ in the factor $1/(\sigma\sqrt{2\pi})$, and the upper limit of integration becomes $(x - \mu)/\sigma$:

$$
\begin{aligned}
&\int_{-\infty}^{x}
  \frac{1}{\sigma\sqrt{2\pi}}\,
  e^{-\frac{(u-\mu)^2}{2\sigma^2}}
  \,du \\
&= \int_{-\infty}^{(x-\mu)/\sigma}
  \frac{1}{\sqrt{2\pi}}\,
  e^{-t^2/2}\,dt
\end{aligned}
$$

The second line depends on $x$ only through the ratio $(x - \mu)/\sigma$, which is exactly $z$. That is why one table is enough for every normal distribution.

</details>

## What the table holds

The function tabulated is $F$, the [cumulative distribution function](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/02-the-cumulative-distribution-function/) of $Z$:

$$
\begin{aligned}
F(z) &= P(Z \le z) \\
     &= \int_{-\infty}^{z}
        \frac{1}{\sqrt{2\pi}}\,
        e^{-t^2/2}\,dt
\end{aligned}
$$

This is the area to the **left** of $z$ under the standard normal curve. The integral has no neat closed-form formula, so the values were computed once by numerical methods and printed in a table. This table is the **z table**, also called the standard normal table. Many books, and the [revision page for this subject](/library/ai-ml-course/semester-1/mid-sem-revision/03-statistical-methods/), write $\Phi(z)$, "phi of z", for the same function.

The first step for any normal variable that is not standard: convert its values to $z$. The table knows only $Z$.

### How to read the table

To find $P(Z \le 1.12)$, split $1.12$ into a row part and a column part. The row is 1.1 (the whole number and first decimal place). The column is .02 (the second decimal place). Where row 1.1 and column .02 cross, the table reads 0.8686. So 86.86% of the area under the curve lies to the left of $z = 1.12$.

```figure
lookup
A piece of the z table, showing rows from 0.9 to 1.3 and columns from .00 to .04. Row 1.1 and column .02 are highlighted, crossing at 0.8686.
```

Remember: outside the table are $z$ values, inside the table are areas. Never the other way round.

A $z$ with only one decimal place, such as 0.8, uses column .00. A $z$ with three or more decimal places should be rounded to two before looking it up.

Because [a single point has probability zero](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/) for a continuous variable, $P(Z < z)$ and $P(Z \le z)$ give the same number. This would not be true for a discrete count such as a Poisson variable.

Some useful landmarks: $F(0) = 0.5$, $F(1) = 0.8413$, $F(2) = 0.9772$, $F(3) = 0.9987$. The function $F$ always increases with $z$ and stays between 0 and 1. Past the last row of a typical table, around $z = 3.9$, the left area is effectively 1 and the right area is effectively 0.

Some printed tables give 0.9773 for $F(2)$ and 0.9986 for $F(3)$. The difference is only in the last decimal place. Use whatever values the table in front of you provides.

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

## Left or right, positive or negative

Many tables print only rows for $z \ge 0$ and only left-tail areas. Everything else follows from two facts: the total area under the curve is 1, and the curve is symmetric about 0.

Before reading any numbers, consider these four probabilities: $P(Z < 1.75)$, $P(Z < -1.25)$, $P(Z > 2.06)$, $P(Z > -1.82)$. Which of them are above 0.5? Sketch each one. The shaded region for "less than 1.75" covers more than half the curve, and "more than $-1.82$" also covers more than half. The other two shade only a tail, so they are below 0.5.

```figure
cases
Four small standard normal curves with their shaded areas. Less than 1.75 gives 0.9599. Less than minus 1.25 gives 0.1056. More than 2.06 gives 0.0197. More than minus 1.82 gives 0.9656.
```

### Less than a positive value

This is the simplest case: read the table directly.

$P(Z < 1.75) = F(1.75) = 0.9599$. Row 1.7, column .05.

### Less than a negative value

$P(Z < -1.25)$: the table has no negative rows. But the curve is symmetric, so the area to the left of $-1.25$ is exactly the same size as the area to the right of $1.25$. The table gives the area to the left of 1.25, and the rest is 1 minus that:

$$
\begin{aligned}
P(Z < -1.25)
  &= P(Z > 1.25) \\
  &= 1 - F(1.25) \\
  &= 1 - 0.8944 \\
  &= 0.1056
\end{aligned}
$$

```figure
mirror
The standard normal curve with two equal tails shaded, one to the left of minus 1.25 and one to the right of 1.25, each with area 0.1056. A line underneath marks the area the table gives, 0.8944, and the remaining tail.
```

The general rule, for any $z$:

$$
F(-z) = 1 - F(z)
$$

A common slip is writing $F(-1.25) = -F(1.25)$. An area can never be negative. The $z$ value can be negative, but $F(z)$ is always between 0 and 1.

Some tables do print negative rows. With such a table, you would read $F(-1.25) = 0.1056$ directly.

### More than a positive value

$$
\begin{aligned}
P(Z > 2.06) &= 1 - F(2.06) \\
             &= 1 - 0.9803 \\
             &= 0.0197
\end{aligned}
$$

The table gives the left side of the cut. The question asks for the right side. Together they make 1, so we subtract. A common mistake is using 0.9803 as the answer, which is the wrong side.

### More than a negative value

$P(Z > -1.82)$ takes two steps:

$$
\begin{aligned}
&P(Z > -1.82) \\
&= 1 - F(-1.82) \\
&= 1 - [1 - F(1.82)] \\
&= F(1.82) = 0.9656
\end{aligned}
$$

Keep the bracket when expanding: $1 - 1 + F(1.82)$.

There is a shortcut from the picture: the area to the right of $-1.82$ folds onto the area to the left of $1.82$, so it is the same area and needs only one lookup.

Working it numerically: $F(-1.82) = 1 - 0.9656 = 0.0344$, then $1 - 0.0344 = 0.9656$.

### Summary, with $a$ positive

| Asked | Do |
| --- | --- |
| $P(Z < a)$ | $F(a)$, above 0.5 |
| $P(Z < -a)$ | $1 - F(a)$, below 0.5 |
| $P(Z > a)$ | $1 - F(a)$, below 0.5 |
| $P(Z > -a)$ | $F(a)$, above 0.5 |

A quick check: does the shaded part of your sketch contain 0? If yes, the answer is above 0.5. If no, it is below 0.5.

Two more examples by the same method: $P(Z > 1.09)$ is $1 - 0.8621 = 0.1379$. And $P(Z < -1.65)$ is $1 - 0.9505 = 0.0495$.

### The heights answered

We can now finish the question from the opening. The share of people shorter than 155 cm is:

$$
\begin{aligned}
P(X < 155)
  &= P(Z < -1.5) \\
  &= 1 - F(1.5) \\
  &= 1 - 0.9332 \\
  &= 0.0668
\end{aligned}
$$

About 67 people in 1000. This sits between the 16% below 1 SD and the 2.5% below 2 SDs, as it should.

## Between two values

When $a \le b$:

$$
P(a \le Z \le b) = F(b) - F(a)
$$

The reason: $F(b)$ is the entire area to the left of $b$, which includes the part to the left of $a$. Subtracting $F(a)$ removes that extra part, leaving only the strip between $a$ and $b$.

Always put the larger value first. A negative result means the order was wrong. And subtract the areas, never the $z$ values: $F(b) - F(a)$ is not $F(b - a)$.

### One negative, one positive

The area between $-1.00$ and $1.96$. First, $F(-1.00) = 1 - 0.8413 = 0.1587$. Then:

$$
\begin{aligned}
&P(-1.00 \le Z \le 1.96) \\
&= 0.9750 - 0.1587 \\
&= 0.8163
\end{aligned}
$$

```figure
between
Three standard normal curves stacked. The first shows the area left of 1.96, which is 0.9750. The second shows the area left of minus 1.00, which is 0.1587. The third shows the difference: the strip between minus 1.00 and 1.96, which is 0.8163.
```

### Both positive

Between 1.25 and 2.75: $0.9970 - 0.8944 = 0.1026$. A computer gives 0.1027; the small difference is from rounding.

### Both negative

Between $-1.50$ and $-0.50$: by symmetry this folds onto the interval from 0.50 to 1.50, giving $0.9332 - 0.6915 = 0.2417$.

The long way confirms it: $F(-0.50) - F(-1.50)$ is $0.3085 - 0.0668 = 0.2417$.

### Equal distances each side of zero

For $c > 0$:

$$
\begin{aligned}
&P(-c \le Z \le c) \\
&= F(c) - [1 - F(c)] \\
&= 2F(c) - 1
\end{aligned}
$$

With $c = 1$: $2 \times 0.8413 - 1 = 0.6826$, the familiar 68% from the empirical rule (a computer gives 0.6827).

With $c = 1.96$: $2 \times 0.9750 - 1 = 0.95$. So 95% of the standard normal distribution lies between $-1.96$ and $1.96$.

### Outside two values

The area below $a$ or above $b$ (two non-overlapping tails) is $F(a) + 1 - F(b)$, or equivalently 1 minus the area between them.

Below $-1.96$ or above $1.96$: $0.025 + 0.025 = 0.05$.

## The other kinds of table

Not all z tables print the same area. Some give the area from 0 to $z$, and others give the area to the right. Before using any table, check which kind it is by looking up $z = 0$ and $z = 1$:

| The table gives | at $z = 0$ | at $z = 1$ |
| --- | --- | --- |
| left of $z$ (this post) | 0.5 | 0.8413 |
| from 0 to $z$ | 0 | 0.3413 |
| right of $z$ | 0.5 | 0.1587 |

Looking at $z = 0$ alone does not separate the first kind from the third, since both give 0.5. The left-of-$z$ table rises with $z$; the right-of-$z$ table falls.

For a table that gives the area from 0 to $z$ (for $z \ge 0$), the left area is the entry plus 0.5, because half the total area lies to the left of 0. The same examples from earlier, worked with this kind of table:

- $P(Z > 1.09)$ is $0.5 - 0.3621 = 0.1379$
- $P(Z < -1.65)$ is $0.5 - 0.4505 = 0.0495$
- Between $-1.00$ and $1.96$ (one on each side of 0): add the two entries, $0.3413 + 0.4750 = 0.8163$
- Between $1.25$ and $2.75$ (same side of 0): subtract, $0.4970 - 0.3944 = 0.1026$

## From an area back to z

Sometimes the question is turned around: you know the area and need the $z$ value. For instance: which $z$ has 95% of the area to its left?

Three steps:

1. Turn what is given into a **left area**. Sketch the curve.
2. Find that area, or the nearest one, **inside** the table.
3. Read the $z$ off the row and the column.

### Left area above 0.5

For 0.95: searching inside the table, we find 0.9495 at $z = 1.64$ and 0.9505 at $z = 1.65$. The target 0.9500 falls exactly halfway, so $z = 1.645$.

```figure
backwards
The standard normal curve with 0.95 of its area shaded on the left and 0.05 on the right. Below the curve, row 1.6 of the z table shows 0.9495 at column .04 and 0.9505 at column .05, with the halfway value 1.645 marked.
```

For 0.975: the value 0.9750 appears in the table at exactly $z = 1.96$.

For 0.90: the table shows 0.8997 at $z = 1.28$ and 0.9015 at $z = 1.29$. The nearest is 1.28 (a computer gives 1.2816).

### Left area below 0.5

When the left area is below 0.5, $z$ is negative. Since the table starts at 0.5 (at $z = 0$), look up 1 minus the given area, then put a minus sign on the result.

For a left area of 0.20: look up $1 - 0.20 = 0.80$. The table shows 0.7995 at $z = 0.84$ and 0.8023 at $z = 0.85$. The nearest is 0.84, so $z = -0.84$.

### Right area given

Convert to a left area first: left $= 1 -$ right.

- 0.05 on the right: left is 0.95, so $z = 1.645$.
- 0.01 on the right: left is 0.99. The table shows 0.9898 at $z = 2.32$ and 0.9901 at $z = 2.33$. So $z = 2.33$.
- 0.80 on the right: left is 0.20, so $z = -0.84$.

### Middle area, same distance each side of zero

When $P(-c \le Z \le c) = m$, the area outside is $1 - m$, split equally into two tails of $(1 - m)/2$ each. The left area up to $c$ is therefore:

$$
F(c) = \frac{1 + m}{2}
$$

For 0.95 in the middle: each tail is 0.025, the left area up to $c$ is 0.975, and $c = 1.96$.

A common slip: looking up 0.95 directly in the table gives 1.645, but that leaves 0.05 in one tail instead of splitting it into 0.025 on each side.

### One end known

$P(-1 \le Z \le c) = 0.70$. Using $F(c) - F(-1) = 0.70$:

$$
\begin{aligned}
F(c) &= 0.70 + F(-1) \\
     &= 0.70 + 0.1587 \\
     &= 0.8587
\end{aligned}
$$

The table shows 0.8577 at $z = 1.07$ and 0.8599 at $z = 1.08$. The nearest is $c = 1.07$.

### Values met again and again

| Left area | $z$ | Middle area, $-z$ to $z$ |
| --- | --- | --- |
| 0.90 | 1.28 | 0.80 |
| 0.95 | 1.645 | 0.90 |
| 0.975 | 1.96 | 0.95 |
| 0.99 | 2.33 | 0.98 |
| 0.995 | 2.576 | 0.99 |

The entry for 0.995: the table shows 0.9949 at $z = 2.57$ and 0.9951 at $z = 2.58$. That is halfway, giving 2.575. A computer gives 2.576.

To convert back to the original unit, use $x = \mu + z\sigma$. For example, 90% of the heights lie below $164 + 1.28 \times 6 \approx 171.7$ cm.

Longer problems with any mean and standard deviation come in the next post, [working with any normal distribution](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-07/04-normal-probabilities-worked/).

## Checking with Python

The `statistics` module has a `NormalDist` class. Called with no arguments, `NormalDist()` creates a standard normal with mean 0 and standard deviation 1. The method `cdf` goes from $z$ to a left area, and `inv_cdf` goes from a left area back to $z$.

```python
from statistics import NormalDist

Z = NormalDist()
print(round(Z.cdf(1.12), 4))       # 0.8686
print(round(Z.cdf(-1.25), 4))      # 0.1056
print(round(1 - Z.cdf(2.06), 4))   # 0.0197
print(round(Z.inv_cdf(0.95), 3))   # 1.645
```

## Symbols

| Symbol | How to read it |
| --- | --- |
| $Z$ | "Z", the standard normal variable (mean 0, SD 1) |
| $z$ | one value of $Z$: how many SDs from the mean |
| $f(z)$ | density of $Z$, the height of the curve |
| $F(z)$ | "capital F of z", $P(Z \le z)$, area to the left |
| $\Phi(z)$ | "phi of z", another name for $F(z)$ |
| $N(0,1)$ | normal with mean 0 and variance 1 |
| $\mu$ | mean of $X$ |
| $\sigma$ | standard deviation of $X$ |

## What to remember

- Standardize with $z = (x - \mu)/\sigma$, then use the table. Only when $X$ is normal.
- The table gives left areas. The row is the whole number and the first decimal, the column is the second decimal.
- Right tail: 1 minus the table value. Negative $z$: $F(-z) = 1 - F(z)$. Between two values: $F(b) - F(a)$.
- Sketch first. If the shaded region contains 0, a single left or right area is above 0.5. (This check does not apply to areas between two values.)
- Backwards: turn the given information into a left area, find it inside the table, read $z$ off the edges. A left area below 0.5 means $z$ is negative.

## Test yourself

The values you need are in the small table and the worked examples above.

1. Sketch, then find: (a) $P(Z < 0.65)$ (b) $P(Z > -0.40)$ (c) $P(Z < -1.75)$ (d) $P(Z > 1.5)$

2. Find $P(-0.50 \le Z \le 1.25)$ and $P(-1.96 \le Z \le -1.00)$.

3. Find the $z$ value with (a) 0.10 of the area to its left (b) 0.025 of the area to its right (c) $\pm c$ holding the middle 0.80.

4. A table shows 0.4032 at $z = 1.30$. Which kind of table is it? What is $P(Z > 1.30)$?

5. The machine from the previous post: normal, mean 1150, SD 150. What share of months have output below 1375?

6. Waiting times are exponential with mean 10 and SD 10. Somebody finds $P(\text{below } 20)$ using $z = 1$ and the table, getting 0.8413. What is wrong?

7. Draw from memory: why does $F(-z) = 1 - F(z)$?

> **Answers.**
>
> 1. (a) $F(0.65) = 0.7422$. (b) $P(Z > -0.40)$ is $F(0.40) = 0.6554$. (c) $P(Z < -1.75)$ is $1 - 0.9599 = 0.0401$. (d) $P(Z > 1.5)$ is $1 - 0.9332 = 0.0668$.
>
> 2. $P(-0.50 \le Z \le 1.25)$ is $0.8944 - 0.3085 = 0.5859$. For the second, $P(-1.96 \le Z \le -1.00)$ folds onto $P(1.00 \le Z \le 1.96)$, which is $0.9750 - 0.8413 = 0.1337$.
>
> 3. (a) Left area 0.10 is below 0.5, so $z$ is negative. Look up $1 - 0.10 = 0.90$, which gives $z = 1.28$, so the answer is $-1.28$. (b) Left area $= 1 - 0.025 = 0.975$, so $z = 1.96$. (c) Left of $c$ is $(1 + 0.80)/2 = 0.90$, so $c = 1.28$.
>
> 4. It is a "from 0 to $z$" table. A left-area table would show a value above 0.5 at any positive $z$, and a right-area table at $z = 1.30$ would give something smaller than the 0.1587 at $z = 1$. So this is the area from 0 to $z$. $P(Z > 1.30)$ is $0.5 - 0.4032 = 0.0968$.
>
> 5. $z = (1375 - 1150)/150 = 1.5$. $F(1.5) = 0.9332$.
>
> 6. The distribution is not normal. Standardizing keeps the shape of the distribution; it does not turn an exponential into a normal. The z table gives wrong answers here. The true value is $1 - e^{-2} \approx 0.8647$.
>
> 7. Draw the bell curve and mark $-z$ and $z$. The left tail (below $-z$) and the right tail (above $z$) are equal by symmetry. The right tail is $1 - F(z)$, everything to the right of $z$. The left tail is $F(-z)$, everything to the left of $-z$. Since they are equal, $F(-z) = 1 - F(z)$.

## Figures

```html figure=axes
<svg viewBox="0 0 300 216" role="img" aria-label="One normal curve above two axes. Heights 146, 152, 158, 164, 170, 176, 182 cm line up with z values -3 to 3. The area below 155 cm, which is z = -1.5, is shaded.">
  <style>.axes-in { fill: var(--accent); fill-opacity: 0.35; } .axes-out { fill: var(--muted); fill-opacity: 0.25; } .axes-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .axes-cut { stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="axes-in" d="M14 125.7 L15.3 125.6 L16.5 125.6 L17.8 125.6 L19.1 125.5 L20.3 125.5 L21.6 125.4 L22.9 125.3 L24.1 125.3 L25.4 125.2 L26.7 125.1 L27.9 125 L29.2 124.9 L30.5 124.8 L31.7 124.7 L33 124.6 L34.3 124.4 L35.5 124.3 L36.8 124.1 L38.1 123.9 L39.3 123.7 L40.6 123.5 L41.9 123.3 L43.1 123.1 L44.4 122.8 L45.7 122.5 L46.9 122.2 L48.2 121.9 L49.5 121.6 L50.7 121.2 L52 120.8 L53.3 120.4 L54.5 120 L55.8 119.5 L57.1 119 L58.3 118.5 L59.6 117.9 L60.9 117.3 L62.1 116.7 L63.4 116 L64.7 115.3 L65.9 114.6 L67.2 113.8 L68.5 113 L69.7 112.1 L71 111.2 L72.3 110.3 L73.5 109.3 L74.8 108.2 L76.1 107.2 L77.3 106 L78.6 104.9 L79.9 103.6 L81.1 102.4 L82.4 101.1 L83.7 99.7 L84.9 98.3 L86.2 96.9 L87.5 95.4 L88.7 93.8 L90 92.2 L90 126 L14 126 Z"/>
  <path class="axes-curve" d="M14 125.7 L17.4 125.6 L20.8 125.4 L24.2 125.3 L27.6 125 L31 124.8 L34.4 124.4 L37.8 124 L41.2 123.4 L44.6 122.8 L48 122 L51.4 121 L54.8 119.9 L58.2 118.5 L61.6 117 L65 115.1 L68.4 113 L71.8 110.6 L75.2 107.9 L78.6 104.9 L82 101.5 L85.4 97.8 L88.8 93.7 L92.2 89.4 L95.6 84.8 L99 79.9 L102.4 74.8 L105.8 69.5 L109.2 64.2 L112.6 58.8 L116 53.5 L119.4 48.4 L122.8 43.5 L126.2 38.9 L129.6 34.7 L133 31 L136.4 27.8 L139.8 25.3 L143.2 23.5 L146.6 22.4 L150 22 L153.4 22.4 L156.8 23.5 L160.2 25.3 L163.6 27.8 L167 31 L170.4 34.7 L173.8 38.9 L177.2 43.5 L180.6 48.4 L184 53.5 L187.4 58.8 L190.8 64.2 L194.2 69.5 L197.6 74.8 L201 79.9 L204.4 84.8 L207.8 89.4 L211.2 93.7 L214.6 97.8 L218 101.5 L221.4 104.9 L224.8 107.9 L228.2 110.6 L231.6 113 L235 115.1 L238.4 117 L241.8 118.5 L245.2 119.9 L248.6 121 L252 122 L255.4 122.8 L258.8 123.4 L262.2 124 L265.6 124.4 L269 124.8 L272.4 125 L275.8 125.3 L279.2 125.4 L282.6 125.6 L286 125.7"/>
  <line class="axes-cut" x1="90" y1="92.2" x2="90" y2="126"/>
  <line class="fig-line" stroke-dasharray="3 3" x1="90" y1="146" x2="90" y2="174"/>
  <line class="fig-line" x1="12" y1="126" x2="288" y2="126"/>
  <line class="fig-line" x1="12" y1="174" x2="288" y2="174"/>
  <line class="fig-line" x1="30" y1="126" x2="30" y2="130"/>
  <text class="fig-note" x="30" y="142" text-anchor="middle">146</text>
  <line class="fig-line" x1="30" y1="174" x2="30" y2="178"/>
  <text class="fig-note" x="30" y="190" text-anchor="middle">−3</text>
  <line class="fig-line" x1="70" y1="126" x2="70" y2="130"/>
  <text class="fig-note" x="70" y="142" text-anchor="middle">152</text>
  <line class="fig-line" x1="70" y1="174" x2="70" y2="178"/>
  <text class="fig-note" x="70" y="190" text-anchor="middle">−2</text>
  <line class="fig-line" x1="110" y1="126" x2="110" y2="130"/>
  <text class="fig-note" x="110" y="142" text-anchor="middle">158</text>
  <line class="fig-line" x1="110" y1="174" x2="110" y2="178"/>
  <text class="fig-note" x="110" y="190" text-anchor="middle">−1</text>
  <line class="fig-line" x1="150" y1="126" x2="150" y2="130"/>
  <text class="fig-note" x="150" y="142" text-anchor="middle">164</text>
  <line class="fig-line" x1="150" y1="174" x2="150" y2="178"/>
  <text class="fig-note" x="150" y="190" text-anchor="middle">0</text>
  <line class="fig-line" x1="190" y1="126" x2="190" y2="130"/>
  <text class="fig-note" x="190" y="142" text-anchor="middle">170</text>
  <line class="fig-line" x1="190" y1="174" x2="190" y2="178"/>
  <text class="fig-note" x="190" y="190" text-anchor="middle">1</text>
  <line class="fig-line" x1="230" y1="126" x2="230" y2="130"/>
  <text class="fig-note" x="230" y="142" text-anchor="middle">176</text>
  <line class="fig-line" x1="230" y1="174" x2="230" y2="178"/>
  <text class="fig-note" x="230" y="190" text-anchor="middle">2</text>
  <line class="fig-line" x1="270" y1="126" x2="270" y2="130"/>
  <text class="fig-note" x="270" y="142" text-anchor="middle">182</text>
  <line class="fig-line" x1="270" y1="174" x2="270" y2="178"/>
  <text class="fig-note" x="270" y="190" text-anchor="middle">3</text>
  <text class="fig-text" x="46" y="84" text-anchor="middle">below</text>
  <text class="fig-text" x="46" y="98" text-anchor="middle">155 cm</text>
  <text class="fig-note" x="150" y="158" text-anchor="middle">height in cm, x</text>
  <text class="fig-note" x="150" y="206" text-anchor="middle">SDs from the mean, z</text>
</svg>
```

```html figure=lookup
<svg viewBox="0 0 300 176" role="img" aria-label="A piece of the z table, rows 0.9 to 1.3 and columns .00 to .04. Row 1.1 and column .02 are lit and cross at 0.8686.">
  <style>.lookup-in { fill: var(--accent); fill-opacity: 0.15; } .lookup-out { fill: var(--muted); fill-opacity: 0.12; } .lookup-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .lookup-cut { stroke: var(--fg); stroke-width: 1.5; }</style>
  <rect class="lookup-out" x="8" y="86" width="284" height="26"/>
  <rect class="lookup-out" x="148" y="8" width="48" height="156"/>
  <rect class="lookup-in" x="148" y="86" width="48" height="26"/>
  <rect fill="none" class="fig-focus" x="148" y="86" width="48" height="26"/>
  <text class="fig-note" x="30" y="25" text-anchor="middle">z</text>
  <text class="fig-note" x="76" y="25" text-anchor="middle">.00</text>
  <text class="fig-note" x="124" y="25" text-anchor="middle">.01</text>
  <text class="fig-text" x="172" y="25" text-anchor="middle">.02</text>
  <text class="fig-note" x="220" y="25" text-anchor="middle">.03</text>
  <text class="fig-note" x="268" y="25" text-anchor="middle">.04</text>
  <line class="fig-line" x1="8" y1="34" x2="292" y2="34"/>
  <text class="fig-note" x="30" y="51" text-anchor="middle">0.9</text>
  <text class="fig-note" x="76" y="51" text-anchor="middle">0.8159</text>
  <text class="fig-note" x="124" y="51" text-anchor="middle">0.8186</text>
  <text class="fig-text" x="172" y="51" text-anchor="middle">0.8212</text>
  <text class="fig-note" x="220" y="51" text-anchor="middle">0.8238</text>
  <text class="fig-note" x="268" y="51" text-anchor="middle">0.8264</text>
  <text class="fig-note" x="30" y="77" text-anchor="middle">1.0</text>
  <text class="fig-note" x="76" y="77" text-anchor="middle">0.8413</text>
  <text class="fig-note" x="124" y="77" text-anchor="middle">0.8438</text>
  <text class="fig-text" x="172" y="77" text-anchor="middle">0.8461</text>
  <text class="fig-note" x="220" y="77" text-anchor="middle">0.8485</text>
  <text class="fig-note" x="268" y="77" text-anchor="middle">0.8508</text>
  <text class="fig-text" x="30" y="103" text-anchor="middle">1.1</text>
  <text class="fig-text" x="76" y="103" text-anchor="middle">0.8643</text>
  <text class="fig-text" x="124" y="103" text-anchor="middle">0.8665</text>
  <text class="fig-text" x="172" y="103" text-anchor="middle">0.8686</text>
  <text class="fig-text" x="220" y="103" text-anchor="middle">0.8708</text>
  <text class="fig-text" x="268" y="103" text-anchor="middle">0.8729</text>
  <text class="fig-note" x="30" y="129" text-anchor="middle">1.2</text>
  <text class="fig-note" x="76" y="129" text-anchor="middle">0.8849</text>
  <text class="fig-note" x="124" y="129" text-anchor="middle">0.8869</text>
  <text class="fig-text" x="172" y="129" text-anchor="middle">0.8888</text>
  <text class="fig-note" x="220" y="129" text-anchor="middle">0.8907</text>
  <text class="fig-note" x="268" y="129" text-anchor="middle">0.8925</text>
  <text class="fig-note" x="30" y="155" text-anchor="middle">1.3</text>
  <text class="fig-note" x="76" y="155" text-anchor="middle">0.9032</text>
  <text class="fig-note" x="124" y="155" text-anchor="middle">0.9049</text>
  <text class="fig-text" x="172" y="155" text-anchor="middle">0.9066</text>
  <text class="fig-note" x="220" y="155" text-anchor="middle">0.9082</text>
  <text class="fig-note" x="268" y="155" text-anchor="middle">0.9099</text>
</svg>
```

```html figure=cases
<svg viewBox="0 0 300 278" role="img" aria-label="Four standard normal curves. Left of 1.75 shaded, area 0.9599. Left of -1.25, area 0.1056. Right of 2.06, area 0.0197. Right of -1.82, area 0.9656.">
  <style>.cases-in { fill: var(--accent); fill-opacity: 0.35; } .cases-out { fill: var(--muted); fill-opacity: 0.25; } .cases-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .cases-cut { stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-note" x="76" y="18" text-anchor="middle">less than 1.75</text>
  <path class="cases-in" d="M12 107.6 L13.6 107.5 L15.3 107.4 L16.9 107.2 L18.6 107 L20.2 106.7 L21.9 106.4 L23.5 106 L25.2 105.5 L26.9 105 L28.5 104.3 L30.1 103.5 L31.8 102.6 L33.5 101.6 L35.1 100.3 L36.8 99 L38.4 97.4 L40 95.7 L41.7 93.8 L43.3 91.6 L45 89.3 L46.6 86.9 L48.3 84.2 L50 81.5 L51.6 78.5 L53.2 75.5 L54.9 72.5 L56.5 69.4 L58.2 66.3 L59.8 63.2 L61.5 60.3 L63.1 57.6 L64.8 55 L66.4 52.7 L68.1 50.7 L69.8 49 L71.4 47.6 L73 46.7 L74.7 46.1 L76.3 46 L78 46.3 L79.7 47 L81.3 48.1 L82.9 49.6 L84.6 51.5 L86.2 53.6 L87.9 56.1 L89.5 58.7 L91.2 61.6 L92.9 64.5 L94.5 67.6 L96.2 70.7 L97.8 73.8 L99.5 76.8 L101.1 79.8 L102.7 82.7 L104.4 85.4 L106.1 87.9 L107.7 90.3 L109.4 92.6 L111 94.6 L111 108 L12 108 Z"/>
  <path class="cases-curve" d="M12 107.6 L14.1 107.5 L16.3 107.3 L18.4 107 L20.5 106.7 L22.7 106.2 L24.8 105.7 L26.9 104.9 L29.1 104.1 L31.2 103 L33.3 101.6 L35.5 100 L37.6 98.2 L39.7 96 L41.9 93.5 L44 90.8 L46.1 87.7 L48.3 84.3 L50.4 80.7 L52.5 76.9 L54.7 72.9 L56.8 68.9 L58.9 64.9 L61.1 61.1 L63.2 57.5 L65.3 54.2 L67.5 51.4 L69.6 49.1 L71.7 47.4 L73.9 46.4 L76 46 L78.1 46.4 L80.3 47.4 L82.4 49.1 L84.5 51.4 L86.7 54.2 L88.8 57.5 L90.9 61.1 L93.1 64.9 L95.2 68.9 L97.3 72.9 L99.5 76.9 L101.6 80.7 L103.7 84.3 L105.9 87.7 L108 90.8 L110.1 93.5 L112.3 96 L114.4 98.2 L116.5 100 L118.7 101.6 L120.8 103 L122.9 104.1 L125.1 104.9 L127.2 105.7 L129.3 106.2 L131.5 106.7 L133.6 107 L135.7 107.3 L137.9 107.5 L140 107.6"/>
  <line class="fig-line" x1="10" y1="108" x2="142" y2="108"/>
  <line class="cases-cut" x1="111" y1="90.6" x2="111" y2="108"/>
  <text class="fig-note" x="111" y="123" text-anchor="middle">1.75</text>
  <text class="fig-note" x="76" y="123" text-anchor="middle">0</text>
  <text class="fig-text" x="76" y="86" text-anchor="middle">0.9599</text>
  <text class="fig-note" x="224" y="18" text-anchor="middle">less than −1.25</text>
  <path class="cases-in" d="M160 107.6 L160.7 107.6 L161.3 107.5 L161.9 107.5 L162.6 107.4 L163.2 107.4 L163.9 107.3 L164.6 107.3 L165.2 107.2 L165.8 107.1 L166.5 107 L167.1 106.9 L167.8 106.8 L168.4 106.7 L169.1 106.6 L169.8 106.4 L170.4 106.3 L171.1 106.1 L171.7 106 L172.3 105.8 L173 105.6 L173.7 105.4 L174.3 105.2 L174.9 104.9 L175.6 104.7 L176.2 104.4 L176.9 104.1 L177.6 103.8 L178.2 103.5 L178.8 103.1 L179.5 102.8 L180.2 102.4 L180.8 102 L181.4 101.6 L182.1 101.1 L182.8 100.6 L183.4 100.1 L184.1 99.6 L184.7 99 L185.3 98.4 L186 97.8 L186.7 97.2 L187.3 96.5 L187.9 95.8 L188.6 95.1 L189.2 94.3 L189.9 93.5 L190.6 92.7 L191.2 91.8 L191.8 91 L192.5 90.1 L193.2 89.1 L193.8 88.2 L194.4 87.2 L195.1 86.2 L195.8 85.1 L196.4 84.1 L197.1 83 L197.7 81.9 L198.3 80.8 L199 79.6 L199 108 L160 108 Z"/>
  <path class="cases-curve" d="M160 107.6 L162.1 107.5 L164.3 107.3 L166.4 107 L168.5 106.7 L170.7 106.2 L172.8 105.7 L174.9 104.9 L177.1 104.1 L179.2 103 L181.3 101.6 L183.5 100 L185.6 98.2 L187.7 96 L189.9 93.5 L192 90.8 L194.1 87.7 L196.3 84.3 L198.4 80.7 L200.5 76.9 L202.7 72.9 L204.8 68.9 L206.9 64.9 L209.1 61.1 L211.2 57.5 L213.3 54.2 L215.5 51.4 L217.6 49.1 L219.7 47.4 L221.9 46.4 L224 46 L226.1 46.4 L228.3 47.4 L230.4 49.1 L232.5 51.4 L234.7 54.2 L236.8 57.5 L238.9 61.1 L241.1 64.9 L243.2 68.9 L245.3 72.9 L247.5 76.9 L249.6 80.7 L251.7 84.3 L253.9 87.7 L256 90.8 L258.1 93.5 L260.3 96 L262.4 98.2 L264.5 100 L266.7 101.6 L268.8 103 L270.9 104.1 L273.1 104.9 L275.2 105.7 L277.3 106.2 L279.5 106.7 L281.6 107 L283.7 107.3 L285.9 107.5 L288 107.6"/>
  <line class="fig-line" x1="158" y1="108" x2="290" y2="108"/>
  <line class="cases-cut" x1="199" y1="75.6" x2="199" y2="108"/>
  <text class="fig-note" x="199" y="123" text-anchor="middle">−1.25</text>
  <text class="fig-text" x="179" y="74" text-anchor="middle">0.1056</text>
  <text class="fig-note" x="76" y="164" text-anchor="middle">more than 2.06</text>
  <path class="cases-in" d="M117.2 246.6 L117.6 246.9 L118 247.1 L118.3 247.4 L118.7 247.7 L119.1 247.9 L119.5 248.2 L119.9 248.4 L120.2 248.6 L120.6 248.9 L121 249.1 L121.4 249.3 L121.8 249.5 L122.1 249.7 L122.5 249.9 L122.9 250 L123.3 250.2 L123.7 250.4 L124 250.5 L124.4 250.7 L124.8 250.8 L125.2 251 L125.6 251.1 L125.9 251.3 L126.3 251.4 L126.7 251.5 L127.1 251.6 L127.5 251.7 L127.8 251.8 L128.2 251.9 L128.6 252 L129 252.1 L129.4 252.2 L129.7 252.3 L130.1 252.4 L130.5 252.5 L130.9 252.6 L131.3 252.6 L131.6 252.7 L132 252.8 L132.4 252.8 L132.8 252.9 L133.2 253 L133.5 253 L133.9 253.1 L134.3 253.1 L134.7 253.2 L135.1 253.2 L135.4 253.3 L135.8 253.3 L136.2 253.3 L136.6 253.4 L137 253.4 L137.3 253.4 L137.7 253.5 L138.1 253.5 L138.5 253.5 L138.9 253.6 L139.2 253.6 L139.6 253.6 L140 253.6 L140 254 L117.2 254 Z"/>
  <path class="cases-curve" d="M12 253.6 L14.1 253.5 L16.3 253.3 L18.4 253 L20.5 252.7 L22.7 252.2 L24.8 251.7 L26.9 250.9 L29.1 250.1 L31.2 249 L33.3 247.6 L35.5 246 L37.6 244.2 L39.7 242 L41.9 239.5 L44 236.8 L46.1 233.7 L48.3 230.3 L50.4 226.7 L52.5 222.9 L54.7 218.9 L56.8 214.9 L58.9 210.9 L61.1 207.1 L63.2 203.5 L65.3 200.2 L67.5 197.4 L69.6 195.1 L71.7 193.4 L73.9 192.4 L76 192 L78.1 192.4 L80.3 193.4 L82.4 195.1 L84.5 197.4 L86.7 200.2 L88.8 203.5 L90.9 207.1 L93.1 210.9 L95.2 214.9 L97.3 218.9 L99.5 222.9 L101.6 226.7 L103.7 230.3 L105.9 233.7 L108 236.8 L110.1 239.5 L112.3 242 L114.4 244.2 L116.5 246 L118.7 247.6 L120.8 249 L122.9 250.1 L125.1 250.9 L127.2 251.7 L129.3 252.2 L131.5 252.7 L133.6 253 L135.7 253.3 L137.9 253.5 L140 253.6"/>
  <line class="fig-line" x1="10" y1="254" x2="142" y2="254"/>
  <line class="cases-cut" x1="117.2" y1="242.6" x2="117.2" y2="254"/>
  <text class="fig-note" x="117.2" y="269" text-anchor="middle">2.06</text>
  <text class="fig-note" x="76" y="269" text-anchor="middle">0</text>
  <text class="fig-text" x="123.2" y="220" text-anchor="middle">0.0197</text>
  <text class="fig-note" x="224" y="164" text-anchor="middle">more than −1.82</text>
  <path class="cases-in" d="M187.6 242.2 L189.3 240.3 L190.9 238.2 L192.6 235.9 L194.3 233.4 L196 230.8 L197.6 228 L199.3 225.1 L201 222 L202.7 218.9 L204.3 215.8 L206 212.6 L207.7 209.6 L209.4 206.6 L211 203.8 L212.7 201.1 L214.4 198.8 L216 196.7 L217.7 195 L219.4 193.6 L221.1 192.7 L222.7 192.1 L224.4 192 L226.1 192.3 L227.8 193.1 L229.4 194.2 L231.1 195.8 L232.8 197.7 L234.5 199.9 L236.1 202.4 L237.8 205.1 L239.5 208 L241.1 211.1 L242.8 214.2 L244.5 217.3 L246.2 220.5 L247.8 223.5 L249.5 226.5 L251.2 229.4 L252.9 232.1 L254.5 234.7 L256.2 237 L257.9 239.2 L259.6 241.2 L261.2 243 L262.9 244.6 L264.6 246.1 L266.2 247.3 L267.9 248.4 L269.6 249.4 L271.3 250.2 L272.9 250.9 L274.6 251.5 L276.3 252 L278 252.4 L279.6 252.7 L281.3 253 L283 253.2 L284.7 253.4 L286.3 253.5 L288 253.6 L288 254 L187.6 254 Z"/>
  <path class="cases-curve" d="M160 253.6 L162.1 253.5 L164.3 253.3 L166.4 253 L168.5 252.7 L170.7 252.2 L172.8 251.7 L174.9 250.9 L177.1 250.1 L179.2 249 L181.3 247.6 L183.5 246 L185.6 244.2 L187.7 242 L189.9 239.5 L192 236.8 L194.1 233.7 L196.3 230.3 L198.4 226.7 L200.5 222.9 L202.7 218.9 L204.8 214.9 L206.9 210.9 L209.1 207.1 L211.2 203.5 L213.3 200.2 L215.5 197.4 L217.6 195.1 L219.7 193.4 L221.9 192.4 L224 192 L226.1 192.4 L228.3 193.4 L230.4 195.1 L232.5 197.4 L234.7 200.2 L236.8 203.5 L238.9 207.1 L241.1 210.9 L243.2 214.9 L245.3 218.9 L247.5 222.9 L249.6 226.7 L251.7 230.3 L253.9 233.7 L256 236.8 L258.1 239.5 L260.3 242 L262.4 244.2 L264.5 246 L266.7 247.6 L268.8 249 L270.9 250.1 L273.1 250.9 L275.2 251.7 L277.3 252.2 L279.5 252.7 L281.6 253 L283.7 253.3 L285.9 253.5 L288 253.6"/>
  <line class="fig-line" x1="158" y1="254" x2="290" y2="254"/>
  <line class="cases-cut" x1="187.6" y1="238.2" x2="187.6" y2="254"/>
  <text class="fig-note" x="187.6" y="269" text-anchor="middle">−1.82</text>
  <text class="fig-note" x="224" y="269" text-anchor="middle">0</text>
  <text class="fig-text" x="224" y="232" text-anchor="middle">0.9656</text>
</svg>
```

```html figure=mirror
<svg viewBox="0 0 300 190" role="img" aria-label="Standard normal curve with two equal tails, left of -1.25 and right of 1.25, each 0.1056. A line under the axis marks the area left of 1.25, 0.8944, which the table gives, and the rest to its right.">
  <style>.mirror-in { fill: var(--accent); fill-opacity: 0.35; } .mirror-out { fill: var(--muted); fill-opacity: 0.25; } .mirror-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .mirror-cut { stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="mirror-in" d="M14 125.7 L15.4 125.6 L16.9 125.6 L18.3 125.5 L19.7 125.5 L21.2 125.4 L22.6 125.3 L24 125.3 L25.5 125.2 L26.9 125.1 L28.3 125 L29.8 124.9 L31.2 124.7 L32.6 124.6 L34.1 124.4 L35.5 124.3 L36.9 124.1 L38.4 123.9 L39.8 123.7 L41.2 123.4 L42.7 123.2 L44.1 122.9 L45.5 122.6 L47 122.2 L48.4 121.9 L49.8 121.5 L51.3 121.1 L52.7 120.6 L54.1 120.1 L55.6 119.6 L57 119 L58.4 118.4 L59.9 117.8 L61.3 117.1 L62.7 116.4 L64.2 115.6 L65.6 114.8 L67 113.9 L68.5 113 L69.9 112 L71.3 111 L72.8 109.9 L74.2 108.7 L75.6 107.5 L77.1 106.3 L78.5 105 L79.9 103.6 L81.4 102.1 L82.8 100.6 L84.2 99.1 L85.7 97.5 L87.1 95.8 L88.5 94.1 L90 92.3 L91.4 90.4 L92.8 88.5 L94.3 86.6 L95.7 84.6 L97.1 82.6 L98.6 80.5 L100 78.4 L100 126 L14 126 Z"/>
  <path class="mirror-out" d="M200 78.4 L201.4 80.5 L202.9 82.6 L204.3 84.6 L205.7 86.6 L207.2 88.5 L208.6 90.4 L210 92.3 L211.5 94.1 L212.9 95.8 L214.3 97.5 L215.8 99.1 L217.2 100.6 L218.6 102.1 L220.1 103.6 L221.5 105 L222.9 106.3 L224.4 107.5 L225.8 108.7 L227.2 109.9 L228.7 111 L230.1 112 L231.5 113 L233 113.9 L234.4 114.8 L235.8 115.6 L237.3 116.4 L238.7 117.1 L240.1 117.8 L241.6 118.4 L243 119 L244.4 119.6 L245.9 120.1 L247.3 120.6 L248.7 121.1 L250.2 121.5 L251.6 121.9 L253 122.2 L254.5 122.6 L255.9 122.9 L257.3 123.2 L258.8 123.4 L260.2 123.7 L261.6 123.9 L263.1 124.1 L264.5 124.3 L265.9 124.4 L267.4 124.6 L268.8 124.7 L270.2 124.9 L271.7 125 L273.1 125.1 L274.5 125.2 L276 125.3 L277.4 125.3 L278.8 125.4 L280.3 125.5 L281.7 125.5 L283.1 125.6 L284.6 125.6 L286 125.7 L286 126 L200 126 Z"/>
  <path class="mirror-curve" d="M14 125.7 L17.4 125.6 L20.8 125.4 L24.2 125.3 L27.6 125 L31 124.8 L34.4 124.4 L37.8 124 L41.2 123.4 L44.6 122.8 L48 122 L51.4 121 L54.8 119.9 L58.2 118.5 L61.6 117 L65 115.1 L68.4 113 L71.8 110.6 L75.2 107.9 L78.6 104.9 L82 101.5 L85.4 97.8 L88.8 93.7 L92.2 89.4 L95.6 84.8 L99 79.9 L102.4 74.8 L105.8 69.5 L109.2 64.2 L112.6 58.8 L116 53.5 L119.4 48.4 L122.8 43.5 L126.2 38.9 L129.6 34.7 L133 31 L136.4 27.8 L139.8 25.3 L143.2 23.5 L146.6 22.4 L150 22 L153.4 22.4 L156.8 23.5 L160.2 25.3 L163.6 27.8 L167 31 L170.4 34.7 L173.8 38.9 L177.2 43.5 L180.6 48.4 L184 53.5 L187.4 58.8 L190.8 64.2 L194.2 69.5 L197.6 74.8 L201 79.9 L204.4 84.8 L207.8 89.4 L211.2 93.7 L214.6 97.8 L218 101.5 L221.4 104.9 L224.8 107.9 L228.2 110.6 L231.6 113 L235 115.1 L238.4 117 L241.8 118.5 L245.2 119.9 L248.6 121 L252 122 L255.4 122.8 L258.8 123.4 L262.2 124 L265.6 124.4 L269 124.8 L272.4 125 L275.8 125.3 L279.2 125.4 L282.6 125.6 L286 125.7"/>
  <line class="fig-line" x1="12" y1="126" x2="288" y2="126"/>
  <line class="mirror-cut" x1="100" y1="78.4" x2="100" y2="126"/>
  <line class="mirror-cut" x1="200" y1="78.4" x2="200" y2="126"/>
  <line class="fig-line" stroke-dasharray="3 3" x1="150" y1="22" x2="150" y2="126"/>
  <text class="fig-text" x="58" y="88" text-anchor="middle">0.1056</text>
  <text class="fig-text" x="242" y="88" text-anchor="middle">0.1056</text>
  <text class="fig-note" x="58" y="72" text-anchor="middle">wanted</text>
  <text class="fig-note" x="242" y="72" text-anchor="middle">same size</text>
  <text class="fig-note" x="100" y="142" text-anchor="middle">−1.25</text>
  <text class="fig-note" x="150" y="142" text-anchor="middle">0</text>
  <text class="fig-note" x="200" y="142" text-anchor="middle">1.25</text>
  <path class="fig-line" d="M14 159 V169 M14 164 H200 M200 159 V169 M200 164 H286 M286 159 V169"/>
  <text class="fig-note" x="107" y="182" text-anchor="middle">in the table: 0.8944</text>
  <text class="fig-note" x="243" y="182" text-anchor="middle">the rest</text>
</svg>
```

```html figure=between
<svg viewBox="0 0 300 302" role="img" aria-label="Three standard normal curves. Area left of 1.96 is 0.9750. Area left of -1.00 is 0.1587. The first less the second is the area between, 0.8163.">
  <style>.between-in { fill: var(--accent); fill-opacity: 0.35; } .between-out { fill: var(--muted); fill-opacity: 0.25; } .between-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .between-cut { stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="between-in" d="M13 77.7 L15.6 77.6 L18.3 77.5 L20.9 77.4 L23.5 77.2 L26.2 77 L28.8 76.7 L31.4 76.3 L34 75.9 L36.7 75.3 L39.3 74.7 L41.9 73.9 L44.6 73 L47.2 72 L49.8 70.8 L52.5 69.4 L55.1 67.8 L57.7 65.9 L60.3 63.9 L63 61.7 L65.6 59.3 L68.2 56.6 L70.9 53.8 L73.5 50.8 L76.1 47.7 L78.8 44.5 L81.4 41.2 L84 37.9 L86.6 34.6 L89.3 31.5 L91.9 28.5 L94.5 25.7 L97.2 23.1 L99.8 20.9 L102.4 19.1 L105.1 17.6 L107.7 16.6 L110.3 16.1 L112.9 16 L115.6 16.4 L118.2 17.3 L120.8 18.6 L123.5 20.4 L126.1 22.5 L128.7 24.9 L131.3 27.6 L134 30.6 L136.6 33.7 L139.2 36.9 L141.9 40.2 L144.5 43.5 L147.1 46.8 L149.8 49.9 L152.4 53 L155 55.8 L157.7 58.5 L160.3 61 L162.9 63.3 L165.5 65.4 L168.2 67.3 L170.8 68.9 L170.8 78 L13 78 Z"/>
  <path class="between-curve" d="M13 77.7 L15.5 77.6 L18 77.5 L20.4 77.4 L22.9 77.2 L25.4 77 L27.9 76.8 L30.3 76.5 L32.8 76.1 L35.3 75.6 L37.8 75.1 L40.2 74.5 L42.7 73.7 L45.2 72.8 L47.7 71.8 L50.1 70.6 L52.6 69.3 L55.1 67.8 L57.6 66.1 L60 64.2 L62.5 62.1 L65 59.9 L67.5 57.4 L69.9 54.8 L72.4 52.1 L74.9 49.2 L77.4 46.2 L79.8 43.1 L82.3 40 L84.8 36.9 L87.2 33.9 L89.7 30.9 L92.2 28.1 L94.7 25.5 L97.1 23.1 L99.6 21.1 L102.1 19.3 L104.6 17.9 L107 16.8 L109.5 16.2 L112 16 L114.5 16.2 L117 16.8 L119.4 17.9 L121.9 19.3 L124.4 21.1 L126.8 23.1 L129.3 25.5 L131.8 28.1 L134.3 30.9 L136.8 33.9 L139.2 36.9 L141.7 40 L144.2 43.1 L146.7 46.2 L149.1 49.2 L151.6 52.1 L154.1 54.8 L156.5 57.4 L159 59.9 L161.5 62.1 L164 64.2 L166.5 66.1 L168.9 67.8 L171.4 69.3 L173.9 70.6 L176.3 71.8 L178.8 72.8 L181.3 73.7 L183.8 74.5 L186.2 75.1 L188.7 75.6 L191.2 76.1 L193.7 76.5 L196.1 76.8 L198.6 77 L201.1 77.2 L203.6 77.4 L206.1 77.5 L208.5 77.6 L211 77.7"/>
  <line class="fig-line" x1="10" y1="78" x2="214" y2="78"/>
  <line class="between-cut" x1="170.8" y1="68.9" x2="170.8" y2="78"/>
  <text class="fig-note" x="170.8" y="93" text-anchor="middle">1.96</text>
  <text class="fig-note" x="252" y="44" text-anchor="middle">left of 1.96</text>
  <text class="fig-text" x="252" y="60" text-anchor="middle">0.9750</text>
  <path class="between-in" d="M13 177.7 L14.2 177.7 L15.3 177.7 L16.5 177.6 L17.6 177.6 L18.8 177.5 L19.9 177.4 L21.1 177.4 L22.2 177.3 L23.3 177.2 L24.5 177.1 L25.7 177 L26.8 176.9 L28 176.8 L29.1 176.6 L30.3 176.5 L31.4 176.3 L32.5 176.1 L33.7 175.9 L34.9 175.7 L36 175.5 L37.1 175.2 L38.3 175 L39.5 174.7 L40.6 174.3 L41.8 174 L42.9 173.6 L44.1 173.2 L45.2 172.8 L46.3 172.3 L47.5 171.9 L48.7 171.3 L49.8 170.8 L50.9 170.2 L52.1 169.6 L53.2 168.9 L54.4 168.2 L55.6 167.4 L56.7 166.7 L57.9 165.8 L59 165 L60.1 164.1 L61.3 163.1 L62.5 162.2 L63.6 161.1 L64.8 160.1 L65.9 159 L67.1 157.8 L68.2 156.6 L69.3 155.4 L70.5 154.2 L71.7 152.9 L72.8 151.6 L74 150.3 L75.1 148.9 L76.2 147.5 L77.4 146.1 L78.6 144.7 L79.7 143.3 L80.8 141.8 L82 140.4 L82 178 L13 178 Z"/>
  <path class="between-curve" d="M13 177.7 L15.5 177.6 L18 177.5 L20.4 177.4 L22.9 177.2 L25.4 177 L27.9 176.8 L30.3 176.5 L32.8 176.1 L35.3 175.6 L37.8 175.1 L40.2 174.5 L42.7 173.7 L45.2 172.8 L47.7 171.8 L50.1 170.6 L52.6 169.3 L55.1 167.8 L57.6 166.1 L60 164.2 L62.5 162.1 L65 159.9 L67.5 157.4 L69.9 154.8 L72.4 152.1 L74.9 149.2 L77.4 146.2 L79.8 143.1 L82.3 140 L84.8 136.9 L87.2 133.9 L89.7 130.9 L92.2 128.1 L94.7 125.5 L97.1 123.1 L99.6 121.1 L102.1 119.3 L104.6 117.9 L107 116.8 L109.5 116.2 L112 116 L114.5 116.2 L117 116.8 L119.4 117.9 L121.9 119.3 L124.4 121.1 L126.8 123.1 L129.3 125.5 L131.8 128.1 L134.3 130.9 L136.8 133.9 L139.2 136.9 L141.7 140 L144.2 143.1 L146.7 146.2 L149.1 149.2 L151.6 152.1 L154.1 154.8 L156.5 157.4 L159 159.9 L161.5 162.1 L164 164.2 L166.5 166.1 L168.9 167.8 L171.4 169.3 L173.9 170.6 L176.3 171.8 L178.8 172.8 L181.3 173.7 L183.8 174.5 L186.2 175.1 L188.7 175.6 L191.2 176.1 L193.7 176.5 L196.1 176.8 L198.6 177 L201.1 177.2 L203.6 177.4 L206.1 177.5 L208.5 177.6 L211 177.7"/>
  <line class="fig-line" x1="10" y1="178" x2="214" y2="178"/>
  <line class="between-cut" x1="82" y1="140.4" x2="82" y2="178"/>
  <text class="fig-note" x="82" y="193" text-anchor="middle">−1.00</text>
  <text class="fig-note" x="252" y="144" text-anchor="middle">left of −1.00</text>
  <text class="fig-text" x="252" y="160" text-anchor="middle">0.1587</text>
  <text class="fig-text" x="206" y="160" text-anchor="middle">−</text>
  <path class="between-in" d="M82 240.4 L83.5 238.5 L85 236.7 L86.4 234.9 L87.9 233.1 L89.4 231.3 L90.9 229.6 L92.4 228 L93.8 226.4 L95.3 224.9 L96.8 223.5 L98.3 222.2 L99.8 221 L101.2 219.9 L102.7 218.9 L104.2 218.1 L105.7 217.4 L107.2 216.8 L108.6 216.4 L110.1 216.1 L111.6 216 L113.1 216 L114.6 216.2 L116 216.6 L117.5 217 L119 217.7 L120.5 218.4 L122 219.3 L123.4 220.3 L124.9 221.5 L126.4 222.7 L127.9 224.1 L129.4 225.6 L130.8 227.1 L132.3 228.7 L133.8 230.4 L135.3 232.1 L136.8 233.9 L138.2 235.7 L139.7 237.5 L141.2 239.4 L142.7 241.2 L144.2 243.1 L145.6 244.9 L147.1 246.8 L148.6 248.5 L150.1 250.3 L151.6 252 L153 253.7 L154.5 255.3 L156 256.9 L157.5 258.4 L159 259.8 L160.4 261.2 L161.9 262.5 L163.4 263.7 L164.9 264.9 L166.4 266 L167.8 267 L169.3 268 L170.8 268.9 L170.8 278 L82 278 Z"/>
  <path class="between-curve" d="M13 277.7 L15.5 277.6 L18 277.5 L20.4 277.4 L22.9 277.2 L25.4 277 L27.9 276.8 L30.3 276.5 L32.8 276.1 L35.3 275.6 L37.8 275.1 L40.2 274.5 L42.7 273.7 L45.2 272.8 L47.7 271.8 L50.1 270.6 L52.6 269.3 L55.1 267.8 L57.6 266.1 L60 264.2 L62.5 262.1 L65 259.9 L67.5 257.4 L69.9 254.8 L72.4 252.1 L74.9 249.2 L77.4 246.2 L79.8 243.1 L82.3 240 L84.8 236.9 L87.2 233.9 L89.7 230.9 L92.2 228.1 L94.7 225.5 L97.1 223.1 L99.6 221.1 L102.1 219.3 L104.6 217.9 L107 216.8 L109.5 216.2 L112 216 L114.5 216.2 L117 216.8 L119.4 217.9 L121.9 219.3 L124.4 221.1 L126.8 223.1 L129.3 225.5 L131.8 228.1 L134.3 230.9 L136.8 233.9 L139.2 236.9 L141.7 240 L144.2 243.1 L146.7 246.2 L149.1 249.2 L151.6 252.1 L154.1 254.8 L156.5 257.4 L159 259.9 L161.5 262.1 L164 264.2 L166.5 266.1 L168.9 267.8 L171.4 269.3 L173.9 270.6 L176.3 271.8 L178.8 272.8 L181.3 273.7 L183.8 274.5 L186.2 275.1 L188.7 275.6 L191.2 276.1 L193.7 276.5 L196.1 276.8 L198.6 277 L201.1 277.2 L203.6 277.4 L206.1 277.5 L208.5 277.6 L211 277.7"/>
  <line class="fig-line" x1="10" y1="278" x2="214" y2="278"/>
  <line class="between-cut" x1="82" y1="240.4" x2="82" y2="278"/>
  <text class="fig-note" x="82" y="293" text-anchor="middle">−1.00</text>
  <line class="between-cut" x1="170.8" y1="268.9" x2="170.8" y2="278"/>
  <text class="fig-note" x="170.8" y="293" text-anchor="middle">1.96</text>
  <text class="fig-note" x="252" y="244" text-anchor="middle">between</text>
  <text class="fig-text" x="252" y="260" text-anchor="middle">0.8163</text>
  <text class="fig-text" x="206" y="260" text-anchor="middle">=</text>
</svg>
```

```html figure=backwards
<svg viewBox="0 0 300 232" role="img" aria-label="Standard normal curve with 0.95 shaded on the left and 0.05 on the right, the cut unknown. Below, row 1.6 of the z table: 0.9484, 0.9495, 0.9505, 0.9515. 0.9500 falls halfway between columns .04 and .05, so z is 1.645.">
  <style>.backwards-in { fill: var(--accent); fill-opacity: 0.35; } .backwards-out { fill: var(--muted); fill-opacity: 0.25; } .backwards-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .backwards-cut { stroke: var(--fg); stroke-width: 1.5; }</style>
  <style>.backwards-row { fill: var(--muted); fill-opacity: 0.12; }</style>
  <path class="backwards-in" d="M14 111.7 L17.4 111.6 L20.7 111.5 L24.1 111.4 L27.5 111.2 L30.8 110.9 L34.2 110.6 L37.5 110.2 L40.9 109.8 L44.3 109.2 L47.6 108.5 L51 107.7 L54.4 106.7 L57.7 105.6 L61.1 104.2 L64.5 102.7 L67.8 100.9 L71.2 98.8 L74.5 96.5 L77.9 93.9 L81.3 91 L84.6 87.8 L88 84.3 L91.4 80.6 L94.7 76.6 L98.1 72.4 L101.4 68 L104.8 63.4 L108.2 58.7 L111.5 54.1 L114.9 49.4 L118.3 44.8 L121.6 40.5 L125 36.3 L128.4 32.5 L131.7 29.1 L135.1 26.2 L138.4 23.8 L141.8 21.9 L145.2 20.7 L148.5 20.1 L151.9 20.1 L155.3 20.8 L158.6 22.1 L162 24 L165.3 26.5 L168.7 29.5 L172.1 33 L175.4 36.8 L178.8 41 L182.2 45.4 L185.5 50 L188.9 54.7 L192.3 59.3 L195.6 64 L199 68.5 L202.3 72.9 L205.7 77.1 L209.1 81.1 L212.4 84.8 L215.8 88.2 L215.8 112 L14 112 Z"/>
  <path class="backwards-curve" d="M14 111.7 L17.4 111.6 L20.8 111.5 L24.2 111.3 L27.6 111.1 L31 110.9 L34.4 110.6 L37.8 110.2 L41.2 109.7 L44.6 109.1 L48 108.4 L51.4 107.6 L54.8 106.6 L58.2 105.4 L61.6 104 L65 102.4 L68.4 100.5 L71.8 98.4 L75.2 96 L78.6 93.3 L82 90.3 L85.4 87 L88.8 83.5 L92.2 79.6 L95.6 75.5 L99 71.2 L102.4 66.7 L105.8 62 L109.2 57.3 L112.6 52.6 L116 47.9 L119.4 43.3 L122.8 39 L126.2 34.9 L129.6 31.2 L133 27.9 L136.4 25.2 L139.8 22.9 L143.2 21.3 L146.6 20.3 L150 20 L153.4 20.3 L156.8 21.3 L160.2 22.9 L163.6 25.2 L167 27.9 L170.4 31.2 L173.8 34.9 L177.2 39 L180.6 43.3 L184 47.9 L187.4 52.6 L190.8 57.3 L194.2 62 L197.6 66.7 L201 71.2 L204.4 75.5 L207.8 79.6 L211.2 83.5 L214.6 87 L218 90.3 L221.4 93.3 L224.8 96 L228.2 98.4 L231.6 100.5 L235 102.4 L238.4 104 L241.8 105.4 L245.2 106.6 L248.6 107.6 L252 108.4 L255.4 109.1 L258.8 109.7 L262.2 110.2 L265.6 110.6 L269 110.9 L272.4 111.1 L275.8 111.3 L279.2 111.5 L282.6 111.6 L286 111.7"/>
  <line class="fig-line" x1="12" y1="112" x2="288" y2="112"/>
  <line class="backwards-cut" x1="215.8" y1="82.2" x2="215.8" y2="112"/>
  <text class="fig-text" x="150" y="82" text-anchor="middle">0.95</text>
  <text class="fig-note" x="246" y="84" text-anchor="middle">0.05</text>
  <text class="fig-note" x="150" y="128" text-anchor="middle">0</text>
  <text class="fig-text" x="215.8" y="128" text-anchor="middle">z = ?</text>
  <rect class="backwards-row" x="8" y="170" width="284" height="26"/>
  <rect fill="none" class="fig-focus" x="124" y="170" width="56" height="26"/>
  <rect fill="none" class="fig-focus" x="180" y="170" width="56" height="26"/>
  <line class="fig-line" x1="8" y1="170" x2="292" y2="170"/>
  <text class="fig-note" x="38" y="162" text-anchor="middle">z</text>
  <text class="fig-text" x="38" y="187" text-anchor="middle">1.6</text>
  <text class="fig-note" x="96" y="162" text-anchor="middle">.03</text>
  <text class="fig-text" x="96" y="187" text-anchor="middle">0.9484</text>
  <text class="fig-text" x="152" y="162" text-anchor="middle">.04</text>
  <text class="fig-text" x="152" y="187" text-anchor="middle">0.9495</text>
  <text class="fig-text" x="208" y="162" text-anchor="middle">.05</text>
  <text class="fig-text" x="208" y="187" text-anchor="middle">0.9505</text>
  <text class="fig-note" x="264" y="162" text-anchor="middle">.06</text>
  <text class="fig-text" x="264" y="187" text-anchor="middle">0.9515</text>
  <path class="fig-line" d="M180 196 V206"/>
  <text class="fig-text" x="180" y="220" text-anchor="middle">halfway: 1.645</text>
</svg>
```
