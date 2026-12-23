---
title: "Continuous random variables and the density function"
date: 2026-12-05
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "How probability works when values fill an interval: the density curve, its integral, mean, variance, the CDF, and worked examples with unknown constants."
---

A [discrete random variable](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/) takes values you can list. Its [probability function](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/) assigns a probability to each value, and sums do the rest. But many quantities fill an entire interval: height, waiting time, response time, temperature. There is no list of values, so there is no table and no sum. We need another way to describe where the probability sits.

The answer is a curve, with area standing in for probability.

## From bars to a curve

Imagine you have the heights of a large group of adults, ranging from 150 to 200 cm (the numbers here are made up). You draw a histogram where each bar's area equals the share of people in that bar. The bar's height is the share divided by the bar's width, so the height is measured in share per cm, and area equals share.

Now picture making the bars narrower and narrower: 10 cm wide, then 5, then 1. What happens to the share in one bar, and what happens to the shaded area from 170 to 180 cm?

```figure
narrow
Histograms with bars 10, 5, and 1 cm wide, then a smooth curve. The shaded area from 170 to 180 is about 0.44 in every panel.
```

The share inside a single bar shrinks towards zero as the bar gets narrower. But the total area over a fixed interval, like 170 to 180 cm, stays the same: about 0.44 in every panel. In the limit, the bars become a smooth curve.

This is the key idea. A single height has probability zero. An interval has the area under the curve above it. When we say "exactly 170 cm" we mean 170.000... with no end. "170 to the nearest cm" is an interval, 169.5 to 170.5, and that interval has probability above zero.

Probability zero is not the same as impossible. Each time you pick a person, some exact height does occur, although every single height has probability zero.

## The density function

The curve has a name: the **probability density function**, or pdf, or simply the density. We write it $f(x)$.

Two conditions make a function a valid density:

1. $f(x) \ge 0$ for every $x$.
2. The total area under the curve is 1:

$$
\int_{-\infty}^{\infty} f(x)\,dx = 1
$$

To show that a function is a density, check these two conditions and nothing else.

What the density is for:

$$
P(a \le X \le b)
  = \int_a^b f(x)\,dx
$$

The probability that $X$ falls between $a$ and $b$ is the area under the curve from $a$ to $b$.

Here the discrete and continuous cases stand side by side:

| Discrete (pmf) | Continuous (pdf) |
| --- | --- |
| $f(x) \ge 0$ | $f(x) \ge 0$ |
| values add to 1 | area is 1 |
| $f(x)$ is a probability | area is a probability |

Since a single point has no width, it has no area: $P(X = a) = \int_a^a f(x)\,dx = 0$. That means for a continuous variable, $P(a \le X \le b)$, $P(a < X \le b)$, $P(a \le X < b)$, and $P(a < X < b)$ are all equal. This is not true in general for a discrete variable, where a single value can carry probability.

The value $f(x)$ itself is not a probability. It is probability per unit of $x$. For a narrow width $w$ around a point where $f$ has no jump, the probability near $x$ is approximately $f(x) \times w$.

So a density may be above 1. Consider $f(x) = 2$ on $[0, 0.5]$ and 0 elsewhere. The area is $2 \times 0.5 = 1$, so this is a valid density, even though $f$ reaches 2. An area, which is a probability, can never be above 1.

If you work with distributed systems, think of it this way: requests per second is a rate, not a count. Count equals rate times time. The density $f(x)$ is the rate; probability is the count.

## A reminder on integrals

If you last used integrals years ago, everything in this post needs only what follows here.

The expression $\int_a^b f(x)\,dx$ gives the area between the curve $f(x)$ and the $x$-axis, from $a$ to $b$, with area below the axis counted as negative. Picture thin strips of height $f(x)$ and width $dx$, all added up. The integral sign $\int$ takes the place of $\sum$.

To compute an integral, find a function $G$ whose [derivative](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) is $f$. Such a $G$ is called an antiderivative. Then evaluate $G(b) - G(a)$, written $[G(x)]_a^b$. Integration undoes differentiation. The constant $+C$ that appears in antiderivatives cancels in $G(b) - G(a)$, so we leave it out here.

Two rules are enough for this post:

$$
\int x^n\,dx
  = \frac{x^{n+1}}{n+1}
  \quad (n \ne -1)
$$

$$
\int e^{ax}\,dx
  = \frac{e^{ax}}{a}
  \quad (a \ne 0)
$$

Each can be checked by differentiating the result. The derivative of $\frac{x^{n+1}}{n+1}$ is $\frac{(n+1)x^n}{n+1} = x^n$. The derivative of $\frac{e^{ax}}{a}$ is $\frac{a\,e^{ax}}{a} = e^{ax}$, using the [chain rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/04-the-chain-rule/). The exceptions $n = -1$ and $a = 0$ exist because both would divide by zero.

A constant factor comes out in front. A sum is integrated term by term. A constant $c$ alone integrates to $cx$.

One worked line:

$$
\begin{aligned}
\int_1^3 x\,dx
  &= \left[\frac{x^2}{2}\right]_1^3 \\
  &= \frac{9}{2} - \frac{1}{2} = 4
\end{aligned}
$$

You can check this by geometry: the region is a trapezium with heights 1 and 3 and width 2, so its area is $\frac{1 + 3}{2} \times 2 = 4$.

A note on limits at infinity. The function $e^{-2x}$ gets as close to zero as you like when $x$ grows, so its value at $\infty$ is taken as 0. Also, $e^0 = 1$, and $e$ to any power is positive.

Finally, an integral can be split at any point: $\int_a^c = \int_a^b + \int_b^c$. This is used whenever the formula for $f$ changes at some point.

## First density: the exponential

Consider the function $f(x) = 2e^{-2x}$ for $x > 0$, and $f(x) = 0$ for $x \le 0$. This shape is typical of a waiting time, where short waits are most likely. We want to know: is it a density? And then we want $P(-5 < X < -3)$, $P(1 < X < 3)$, and $P(X > 0.5)$.

**Condition 1.** Since $e$ to any power is positive, $2e^{-2x} > 0$ for all $x > 0$, and the function is 0 elsewhere. It is never negative.

**Condition 2.** The formula changes at $x = 0$, so we split the integral there:

$$
\begin{aligned}
&\int_{-\infty}^{\infty} f(x)\,dx \\
  &= \int_{-\infty}^{0} 0\,dx
  + \int_0^{\infty} 2e^{-2x}\,dx \\
  &= 0
  + \left[-e^{-2x}\right]_0^{\infty} \\
  &= 0 - (-1) = 1
\end{aligned}
$$

The antiderivative is $2 \times \frac{e^{-2x}}{-2} = -e^{-2x}$, using the exponential rule with $a = -2$. At $\infty$ this is 0; at 0 it is $-1$. The factor of 2 in front is exactly what makes the total area equal to 1.

Both conditions hold, so this is a valid density.

$P(-5 < X < -3) = 0$, because the density is 0 for all negative $x$. A stretch where $f = 0$ adds nothing.

The curve starts at height 2 when $x$ is just above 0. Is that allowed? Yes. A density value is not a probability, and there is no rule that it must stay at or below 1.

```figure
tail
The density 2 e to the minus 2x, jumping from 0 to 2 at x equals 0, with the area from 1 to 3 shaded. Filled dot at the origin means f(0) equals 0; hollow dot above means the value 2 is not taken there.
```

$$
\begin{aligned}
P(1 < X < 3)
  &= \left[-e^{-2x}\right]_1^3 \\
  &= e^{-2} - e^{-6} \\
  &\approx 0.1329
\end{aligned}
$$

$$
\begin{aligned}
P(X > 0.5)
  &= \left[-e^{-2x}\right]_{0.5}^{\infty} \\
  &= 0 + e^{-1}
  \approx 0.3679
\end{aligned}
$$

And by the complement, $P(X \le 1) = 1 - e^{-2} \approx 0.8647$.

This density has a family name: the **exponential** density with rate $\lambda$ ("lambda"), given by $\lambda e^{-\lambda x}$ for $x \ge 0$ and 0 elsewhere, for any $\lambda > 0$. Our example has $\lambda = 2$. The same steps show the total area is always 1.

### Where to split, and one shared point

You split the integral where the formula changes, and you decide this before doing any integration. Here the split is at 0.

Why does the second part start at 0 and not at 1? Because the values of a continuous variable are not just the whole numbers. Starting at 1 would lose everything from 0 to 1, like $X = 0.1$. That lost area is $1 - e^{-2} \approx 0.8647$, most of the probability.

What about the shared point, $x = 0$, appearing in both parts? It makes no difference: the area over a single point is 0. For the same reason, writing $x > 0$ or $x \ge 0$ gives identical probabilities. One point can be ignored; an interval cannot.

A density may jump, as this one does at 0, or be constant on a whole stretch. The variable is still called continuous. "Continuous" is about the values of $X$, not the smoothness of $f$.

## Mean and variance

For a discrete variable, [expected value](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/) is a weighted sum. For a continuous variable, the integral takes the place of the sum:

$$
\mu = E(X)
  = \int_{-\infty}^{\infty} x\,f(x)\,dx
$$

The mean is still the balance point, this time of the area under the curve.

[Variance](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/):

$$
\begin{aligned}
\sigma^2 &= V(X) \\
  &= \int_{-\infty}^{\infty}
  (x - \mu)^2 f(x)\,dx
\end{aligned}
$$

The short form works here too, derived the same way by multiplying out the square:

$$
V(X)
  = \int_{-\infty}^{\infty}
  x^2 f(x)\,dx - \mu^2
$$

The integral $\int x^2 f(x)\,dx$ is $E(X^2)$, so $V(X) = E(X^2) - (E(X))^2$, one formula for both discrete and continuous variables. A common slip is forgetting to subtract $\mu^2$.

The standard deviation $\sigma$ is the square root of $V(X)$.

The linearity rules carry over unchanged: $E(aX + b) = aE(X) + b$ and $V(aX + b) = a^2 V(X)$.

The steps for a problem are: (1) check or find the constant that makes the area 1, (2) compute $E(X)$, (3) compute $E(X^2)$, (4) subtract.

> **Deeper: a density with no finite mean.** The integrals for the mean and variance must come out finite. The function $f(x) = \frac{1}{x^2}$ for $x \ge 1$ and 0 elsewhere is a density, since its area is $[-\frac{1}{x}]_1^{\infty} = 1$. But its mean would be $\int_1^{\infty} \frac{1}{x}\,dx$, which grows without limit. No finite mean exists.

> **Deeper: the exponential mean and variance.** The exponential density with rate $\lambda$ has mean $\frac{1}{\lambda}$ and variance $\frac{1}{\lambda^2}$. The mean comes from the antiderivative $-(x + \frac{1}{\lambda})e^{-\lambda x}$, whose derivative is $\lambda x\,e^{-\lambda x}$. Evaluating from 0 to $\infty$ gives $0 + \frac{1}{\lambda}$. For $\lambda = 2$: mean $0.5$.

## A density in pieces

Consider a triangular density:

$$
f(x) = \begin{cases}
x & 0 < x < 1 \\
2 - x & 1 \le x < 2 \\
0 & \text{elsewhere}
\end{cases}
$$

We want to know: is it a density, and what are the mean, variance, standard deviation, $P(0.2 < X < 0.8)$, and $P(0.6 < X < 1.2)$?

**Is it a density?** On $(0,1)$, $x > 0$. On $[1,2)$, $2 - x > 0$ since $x < 2$. So $f$ is never negative. The shape is a triangle with base 2 and height 1, so its area is $\frac{1}{2} \times 2 \times 1 = 1$. Both conditions hold.

**Mean.** There are four stretches to consider: before 0, from 0 to 1, from 1 to 2, and after 2. The first and last contribute nothing because $f(x) = 0$ there. It is $f$ that is zero on those stretches, not $x$.

$$
\begin{aligned}
E(X)
  &= \int_0^1 x \cdot x\,dx \\
  &\quad+ \int_1^2 x(2 - x)\,dx \\
  &= \left[\frac{x^3}{3}\right]_0^1
  + \left[x^2 - \frac{x^3}{3}\right]_1^2 \\
  &= \frac{1}{3}
  + \left(3 - \frac{7}{3}\right) = 1
\end{aligned}
$$

Notice that two $x^2$ terms appear, over different intervals. They must not be combined: each keeps its own limits. As a check, the density is symmetric about 1, so the mean must be 1.

**Second moment.**

$$
\begin{aligned}
E(X^2)
  &= \int_0^1 x^3\,dx \\
  &\quad+ \int_1^2 (2x^2 - x^3)\,dx \\
  &= \frac{1}{4}
  + \left(\frac{14}{3} - \frac{15}{4}\right)
  = \frac{7}{6}
\end{aligned}
$$

**Variance and SD.**

$$
V(X) = \frac{7}{6} - 1^2 = \frac{1}{6}
$$

$$
\sigma = \frac{1}{\sqrt{6}} \approx 0.4082
$$

**A probability in one piece.** Since 0.2 and 0.8 both fall in the first piece, where $f(x) = x$:

$$
\begin{aligned}
&P(0.2 < X < 0.8) \\
  &= \left[\frac{x^2}{2}\right]_{0.2}^{0.8} \\
  &= 0.32 - 0.02 = 0.3
\end{aligned}
$$

**A probability across the join.** For $P(0.6 < X < 1.2)$, which formula is the right one? Both: the interval spans the join at $x = 1$, so we split there.

$$
\begin{aligned}
&\int_{0.6}^{1} x\,dx \\
  &= 0.5 - 0.18 = 0.32 \\
&\int_{1}^{1.2} (2 - x)\,dx \\
  &= \left[2x - \frac{x^2}{2}\right]_1^{1.2} \\
  &= 1.68 - 1.5 = 0.18
\end{aligned}
$$

The total is $0.32 + 0.18 = 0.5$.

```figure
tent
The triangular density, rising from 0 to 1 on the left and falling from 1 to 0 on the right. The area from 0.6 to 1.2 is split at x equals 1 into 0.32 and 0.18.
```

## Finding an unknown constant

Many problems give you a formula for $f(x)$ with an unknown constant $k$. The method is always the same: set the total area to 1 and solve for $k$, then check that $f(x) \ge 0$ with that value of $k$. Both conditions, always.

### A power density

Let $f(x) = kx^2$ on $[0, 2]$ and 0 elsewhere. Then:

$$
k\left[\frac{x^3}{3}\right]_0^2
  = \frac{8k}{3} = 1
$$

So $k = \frac{3}{8}$. This is positive, and $x^2 \ge 0$ on $[0,2]$, so $f \ge 0$.

$$
\begin{aligned}
P(1 < X < 2)
  &= \frac{3}{8} \times \frac{8 - 1}{3}
  = \frac{7}{8}
\end{aligned}
$$

### A straight line, the full set of questions

Let $f(x) = \frac{k(x+1)}{4}$ on $[0, 2]$ and 0 elsewhere. We want $k$, the mean, $E(X^2)$, the variance, and $P(0.5 < X < 1.5)$.

**The constant.** The area is:

$$
\begin{aligned}
\frac{k}{4}
  \left[\frac{x^2}{2} + x\right]_0^2
  &= \frac{k}{4} \times 4 = k
\end{aligned}
$$

So $k = 1$.

**Mean.**

$$
\begin{aligned}
E(X) &= \frac{1}{4}\int_0^2
  (x^2 + x)\,dx \\
  &= \frac{1}{4}
  \left(\frac{8}{3} + 2\right)
  = \frac{7}{6}
\end{aligned}
$$

**Second moment.**

$$
\begin{aligned}
E(X^2) &= \frac{1}{4}\int_0^2
  (x^3 + x^2)\,dx \\
  &= \frac{1}{4}
  \left(4 + \frac{8}{3}\right)
  = \frac{5}{3}
\end{aligned}
$$

**Variance.**

$$
\begin{aligned}
V(X) &= \frac{5}{3} - \frac{49}{36}
  = \frac{11}{36} \approx 0.306
\end{aligned}
$$

**A probability.**

$$
\begin{aligned}
&P(0.5 < X < 1.5) \\
  &= \frac{1}{4}
  \left[\frac{x^2}{2} + x\right]_{0.5}^{1.5} \\
  &= \frac{1}{4}(2.625 - 0.625) = 0.5
\end{aligned}
$$

### A constant: the uniform density

Suppose a measurement error has density $f(x) = \frac{k}{6}$ on $[-3, 3]$ and 0 elsewhere. We want $k$, the mean, and the variance.

The density is a rectangle with width 6 and height $\frac{k}{6}$, so the area is $k$. Setting this to 1 gives $k = 1$.

**Mean.** The density is symmetric about 0:

$$
E(X) = \frac{1}{6}
  \left[\frac{x^2}{2}\right]_{-3}^{3} = 0
$$

**Second moment and variance.**

$$
\begin{aligned}
E(X^2) &= \frac{1}{6}
  \left[\frac{x^3}{3}\right]_{-3}^{3}
  = \frac{18}{6} = 3
\end{aligned}
$$

$$
V(X) = 3 - 0 = 3
$$

This is an example of the **continuous uniform distribution** on $[a, b]$: the density is $\frac{1}{b - a}$ on that interval and 0 elsewhere. Any two subintervals of equal length inside $[a,b]$ are equally likely. The mean is $\frac{a+b}{2}$ and the variance is $\frac{(b-a)^2}{12}$. As a check: $\frac{36}{12} = 3$.

### An exponential, with two traps

Let $f(x) = ke^{-0.5x}$ for $x \ge 0$ and 0 elsewhere. We want $k$, $P(-1.5 < X < 2.5)$, and $P([X] = 1)$, where $[X]$ is the greatest whole number not above $X$ (the floor function, `Math.floor` in Java).

**The constant.**

$$
\begin{aligned}
k\left[\frac{e^{-0.5x}}{-0.5}\right]_0^{\infty}
  &= 2k = 1
\end{aligned}
$$

So $k = 0.5$. The antiderivative of $0.5e^{-0.5x}$ is $-e^{-0.5x}$.

**Trap 1.** The interval $(-1.5, 2.5)$ starts below 0, where the density is 0. We must integrate from 0, not from $-1.5$:

$$
\begin{aligned}
&\left[-e^{-0.5x}\right]_0^{2.5} \\
  &= 1 - e^{-1.25} \approx 0.7135
\end{aligned}
$$

If you mistakenly use the formula from $-1.5$, you get $e^{0.75} - e^{-1.25} \approx 1.83$, a number above 1 that cannot be a probability.

**Trap 2.** The condition $[X] = 1$ is not the single point $X = 1$. It is the interval $1 \le X < 2$, since the floor of any number from 1 up to (but not including) 2 is 1.

$$
\begin{aligned}
&\left[-e^{-0.5x}\right]_1^{2} \\
  &= e^{-0.5} - e^{-1} \approx 0.2387
\end{aligned}
$$

### By substitution

Let $f(x) = kxe^{-4x^2}$ for $x > 0$ and 0 for $x \le 0$. Find $k$.

Neither the power rule nor the exponential rule fits directly, because the exponent contains $x^2$, not $x$. The thing to notice is that the derivative of $x^2$ is $2x$, and an $x$ already stands in front.

Let $u = x^2$. Then $du = 2x\,dx$, so $x\,dx = \frac{1}{2}\,du$. The exponent $-4x^2$ becomes $-4u$; the 4 stays. The limits change too: $x = 0$ gives $u = 0$, and $x \to \infty$ gives $u \to \infty$ (the same here, though not in general).

$$
\begin{aligned}
&\int_0^{\infty} kxe^{-4x^2}\,dx \\
  &= \frac{k}{2}
  \int_0^{\infty} e^{-4u}\,du \\
  &= \frac{k}{2}
  \left[\frac{e^{-4u}}{-4}\right]_0^{\infty} \\
  &= \frac{k}{2} \times \frac{1}{4}
  = \frac{k}{8}
\end{aligned}
$$

Setting $\frac{k}{8} = 1$ gives $k = 8$. Since $k > 0$ and $x > 0$, $f \ge 0$.

You can check by differentiating: the [derivative](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) of $-e^{-4x^2}$ is $8xe^{-4x^2}$, using the [chain rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/04-the-chain-rule/). The substitution $u = 4x^2$, $du = 8x\,dx$ also works and gives the same answer.

When the limits do change in a nontrivial way, you must update them. For example, $P(1 < X < 2)$ has $u$ running from 1 to 4:

$$
\begin{aligned}
&4\int_1^{4} e^{-4u}\,du \\
  &= e^{-4} - e^{-16}
  \approx 0.0183
\end{aligned}
$$

### When no constant works

Let $f(x) = k(1 - x^2)$ on $[0, 2]$ and 0 elsewhere. Find $k$.

The area equation gives:

$$
\begin{aligned}
k\left[x - \frac{x^3}{3}\right]_0^2
  &= k\!\left(2 - \frac{8}{3}\right) \\
  &= -\frac{2k}{3} = 1
\end{aligned}
$$

So $k = -\frac{3}{2}$. Is the job done?

```figure
dips
The curve 1 minus x squared on the interval from 0 to 2. It is positive up to x equals 1, with area 2/3, and negative from 1 to 2, with area 4/3 below the axis.
```

No. The function $1 - x^2$ is positive when $x < 1$ but negative when $x > 1$. If $k > 0$, then $f$ is negative on $(1, 2]$. If $k < 0$, then $f$ is negative on $[0, 1)$. If $k = 0$, the area is 0. No value of $k$ makes this a valid density on $[0, 2]$.

A sign that something went wrong: with $k = -\frac{3}{2}$, the quantity "$P(0.5 \le X \le 2)$" comes out as 1.6875, which is above 1 and cannot be a probability.

On $[0, 1]$ instead, the story is different. The area equation gives $\frac{2k}{3} = 1$, so $k = \frac{3}{2}$. The function $1 - x^2$ is never negative on $[0, 1]$, so both conditions hold.

With this valid density:

$$
\begin{aligned}
&P(X \ge 0.5) \\
  &= \frac{3}{2}
  \left[x - \frac{x^3}{3}\right]_{0.5}^{1} \\
  &= \frac{3}{2}
  \left(\frac{2}{3} - \frac{11}{24}\right)
  = \frac{5}{16}
\end{aligned}
$$

## The CDF of a continuous variable

The [cumulative distribution function](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/02-the-cumulative-distribution-function/) $F(x) = P(X \le x)$ has the same definition for every random variable. For a continuous variable, the running sum becomes a running area:

$$
F(x) = \int_{-\infty}^{x} f(t)\,dt
$$

The letter $t$ is used for the values being passed over, because $x$ is already the endpoint.

For a discrete variable, the CDF climbs in a staircase of jumps. For a continuous variable, it never falls and has no jumps, going from 0 up towards 1. The density may jump, but $F$ does not.

Subtraction gives the probability of a range, as before: $P(a \le X \le b)$ is $F(b) - F(a)$. For a continuous variable it makes no difference whether the endpoints are included. The complement rule is also the same: $P(X > a) = 1 - F(a)$.

Going back the other way: $f(x) = F'(x)$ wherever $f$ has no jump. The slope of the CDF is the density. At a jump in $f$, the CDF has a corner with no defined slope, but that one point does not matter.

### The exponential CDF

For the density $f(x) = 2e^{-2x}$ with $x > 0$:

When $x > 0$:

$$
\begin{aligned}
F(x)
  &= \left[-e^{-2t}\right]_0^{x} \\
  &= 1 - e^{-2x}
\end{aligned}
$$

When $x \le 0$: $F(x) = 0$.

As a check, the derivative of $1 - e^{-2x}$ is $2e^{-2x}$, which is the density.

What is $F(0.5)$, and where can you see it in the density curve?

$F(0.5) = 1 - e^{-1} \approx 0.6321$. In the density, it is the shaded area from 0 to 0.5. In the CDF, it is the height at $x = 0.5$.

```figure
both
Above, the density with the area from 0 to 0.5 shaded, equalling 0.632. Below, the CDF, whose height at x equals 0.5 is the same 0.632.
```

As a further check: $F(3) - F(1) = e^{-2} - e^{-6} \approx 0.1329$, the same $P(1 < X < 3)$ we computed earlier from the density.

This CDF gets closer and closer to 1 but never reaches it.

**[Median](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-01/04-the-median/).** The median $m$ satisfies $F(m) = \frac{1}{2}$. Here $e^{-2m} = \frac{1}{2}$, so $m = \frac{\ln 2}{2} \approx 0.347$. This is below the mean of 0.5 because of the long tail on the right.

### A CDF in pieces, from the triangle

For the triangular density from earlier, the CDF is built piece by piece.

When $x \le 0$: $F(x) = 0$.

When $0 < x \le 1$: $F(x) = \frac{x^2}{2}$.

When $1 < x < 2$: the area already collected from the first piece is $F(1) = \frac{1}{2}$, plus the new part:

$$
\begin{aligned}
F(x)
  &= \frac{1}{2}
  + \int_1^x (2 - t)\,dt \\
  &= 1 - \frac{(2 - x)^2}{2}
\end{aligned}
$$

A common slip: forgetting the $\frac{1}{2}$ from the first piece.

When $x \ge 2$: $F(x) = 1$.

As a check: $F(1.2) - F(0.6)$ is $0.68 - 0.18 = 0.5$, matching our earlier answer.

### Given the CDF, find the rest

An overheating index $X$ on $[0, 3]$ has CDF:

$$
F(x) = \begin{cases}
0 & x \le 0 \\
kx^2 & 0 < x \le 1 \\
k(2x - 1) & 1 < x \le 3 \\
1 & x > 3
\end{cases}
$$

We want $k$, $P(1 \le X \le 2)$, and the density.

**The constant.** Since $X$ is continuous, $F$ has no jumps. At $x = 3$, the third piece must reach 1: $k(6 - 1) = 5k = 1$, so $k = \frac{1}{5}$. At $x = 1$, the first two pieces already agree: both give $k$.

**A probability.** No integral is needed here, just the CDF values:

$$
\begin{aligned}
P(1 \le X \le 2)
  &= F(2) - F(1) \\
  &= \frac{3}{5} - \frac{1}{5}
  = \frac{2}{5}
\end{aligned}
$$

**The density.** Differentiate each piece:

- $\frac{2}{5}x$ on $(0, 1]$
- $\frac{2}{5}$ on $(1, 3]$
- $0$ elsewhere

As a check, the areas are $\frac{1}{5} + \frac{4}{5} = 1$.

A common slip: finding $k$ by making the pieces of $F$ add up to 1. The CDF values are running totals already, so only the last one has to reach 1.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $X$ | a random variable |
| $x$ | one value of that variable |
| $f(x)$ | "f of x", the density at $x$, probability per unit of $x$ |
| $F(x)$ | "capital F of x", probability that $X$ is at most $x$ |
| $\int_a^b f(x)\,dx$ | "integral from a to b of f of x", area under the curve between $a$ and $b$ |
| $[G(x)]_a^b$ | "G from a to b", means $G(b) - G(a)$ |
| $E(X)$ or $\mu$ | "expected value of X", "mu" |
| $V(X)$ or $\sigma^2$ | "variance of X", "sigma squared" |
| $\sigma$ | "sigma", the square root of $V(X)$ |
| $k$, $c$ | a constant to be found |
| $\lambda$ | "lambda", the rate in an exponential density |
| $u$, $du$ | new variable in a substitution, and its small step |
| $[X]$ | "floor of X", greatest whole number not above $X$ |

## What to remember

- A density is never negative and has total area 1. Check both.
- Probability is area. One point has probability 0, so $<$ and $\le$ agree for a continuous variable. The value $f(x)$ may be above 1.
- Split the integral where the formula changes. There is no need to split it anywhere else.
- $E(X) = \int x\,f(x)\,dx$. $V(X) = \int x^2 f(x)\,dx - \mu^2$.
- Unknown constant: set area to 1, then check the sign.
- $F(x)$ is the area up to $x$. $f = F'$ where $f$ has no jump.

## Test yourself

1. $f(x) = \frac{x+1}{4}$ on $[0, 2]$, 0 elsewhere. Find $P(X > \frac{1}{2})$ and $P(X > \frac{1}{4})$.

2. A rating on $[0, 2]$ has density $f(x) = cx^2$ for $0 \le x \le 1$ and $f(x) = c(2 - x)$ for $1 < x \le 2$, with $f = 0$ elsewhere. Find $c$, $P(\frac{1}{2} < X < \frac{3}{2})$, and $E(X)$.

3. A laptop's years of good service follow the density $f(x) = \frac{1}{4.5}e^{-x/4.5}$ for $x > 0$ and 0 elsewhere. Find the probability of at most 2.5 years, from 4 to 6 years, and at least 6.75 years.

4. $f(x) = \frac{x}{4}$ on $[0, \sqrt{8}]$, 0 elsewhere. Show it is a density. Find $P(X < 1)$, $E(X)$, and $V(X)$.

5. $F(x) = \frac{x^3}{8}$ on $[0, 2]$, with $F = 0$ below and $F = 1$ above. Find $P(X > 1)$, the density, and the median.

6. Find the error: "$f(2) = 1.5$, so the probability of 2 is 1.5. That is impossible, so $f$ is not a density."

7. Discrete or continuous, sum or integral? (a) Failed sign-ins in an hour. (b) Time to answer one request. For which one does $P(X < 3) = P(X \le 3)$ always hold?

8. From memory: sketch a density with an area shaded from $a$ to $b$, and below it the CDF. Where does the shaded area appear on the CDF?

> **Answers.**
>
> 1. $P(X > \frac{1}{2})$ is $\frac{1}{4}[\frac{x^2}{2} + x]_{1/2}^{2}$, which is $\frac{1}{4}(4 - \frac{5}{8}) = \frac{27}{32}$. The second is quicker by the complement: $P(X \le \frac{1}{4})$ is $\frac{1}{4}(\frac{1}{32} + \frac{1}{4}) = \frac{9}{128}$, so $P(X > \frac{1}{4})$ is $1 - \frac{9}{128} = \frac{119}{128}$.
>
> 2. Area: $\frac{c}{3} + \frac{c}{2} = \frac{5c}{6}$, so $c = \frac{6}{5}$. Split at 1: $P(\frac{1}{2} < X < \frac{3}{2})$ is $\frac{6}{5}(\frac{7}{24} + \frac{3}{8})$, which is $\frac{6}{5} \times \frac{2}{3} = \frac{4}{5}$. $E(X)$ is $\frac{6}{5}(\frac{1}{4} + \frac{2}{3})$, which is $\frac{6}{5} \times \frac{11}{12} = 1.1$.
>
> 3. Antiderivative: $-e^{-x/4.5}$. At most 2.5 years: $1 - e^{-2.5/4.5} \approx 0.4262$. From 4 to 6: $e^{-4/4.5} - e^{-6/4.5} \approx 0.1475$. At least 6.75: $e^{-1.5} \approx 0.2231$.
>
> 4. On $[0, \sqrt{8}]$, $\frac{x}{4} \ge 0$. Area: $[\frac{x^2}{8}]_0^{\sqrt{8}} = \frac{8}{8} = 1$. $P(X < 1) = [\frac{x^2}{8}]_0^1 = \frac{1}{8}$. $E(X) = [\frac{x^3}{12}]_0^{\sqrt{8}} = \frac{8\sqrt{8}}{12} \approx 1.886$. $E(X^2) = [\frac{x^4}{16}]_0^{\sqrt{8}} = 4$. $V(X) = 4 - \frac{32}{9} = \frac{4}{9}$.
>
> 5. $P(X > 1) = 1 - \frac{1}{8} = \frac{7}{8}$. Density: $f(x) = \frac{3x^2}{8}$ on $[0, 2]$, the $kx^2$ density from earlier. Median: $\frac{m^3}{8} = \frac{1}{2}$, so $m = \sqrt[3]{4} \approx 1.587$.
>
> 6. $f(2)$ is a height, not a probability. $P(X = 2) = 0$. A density may be above 1 while its total area is 1.
>
> 7. (a) Discrete, sum. (b) Continuous, integral. The equality $P(X < 3) = P(X \le 3)$ always holds for (b). For (a) they differ by $P(X = 3)$.
>
> 8. The shaded area appears as the height climbed from $a$ to $b$ on the CDF: $F(b) - F(a)$.

## Figures

```html figure=narrow
<svg viewBox="0 0 300 396" role="img" aria-label="Four panels of the same made-up heights from 150 to 200 cm. Histograms with bars 10, 5 and 1 cm wide, then a smooth curve. The shaded area from 170 to 180 cm is 0.44 in every panel.">
  <style>.narrow-area { fill: var(--accent); fill-opacity: 0.35; }  .narrow-curve { fill: none; stroke: var(--fg); stroke-width: 2; }  .narrow-bar { fill: var(--surface); stroke: var(--muted); }  .narrow-on { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="20">bars 10 cm wide</text>
  <rect class="narrow-bar" x="20" y="72.09" width="52" height="7.91"/>
  <rect class="narrow-bar" x="72" y="38.52" width="52" height="41.48"/>
  <rect class="narrow-on" x="124" y="25.43" width="52" height="54.57"/>
  <rect class="narrow-bar" x="176" y="61.84" width="52" height="18.16"/>
  <rect class="narrow-bar" x="228" y="78.51" width="52" height="1.49"/>
  <line class="fig-line" x1="20" y1="80" x2="280" y2="80"/>
  <text class="fig-text" x="202" y="46">area 0.44</text>
  <text class="fig-note" x="20" y="95" text-anchor="middle">150</text>
  <text class="fig-note" x="124" y="95" text-anchor="middle">170</text>
  <text class="fig-note" x="176" y="95" text-anchor="middle">180</text>
  <text class="fig-note" x="280" y="95" text-anchor="middle">200</text>
  <text class="fig-note" x="8" y="112">bars 5 cm wide</text>
  <rect class="narrow-bar" x="20" y="168.57" width="26" height="3.43"/>
  <rect class="narrow-bar" x="46" y="159.6" width="26" height="12.4"/>
  <rect class="narrow-bar" x="72" y="141.25" width="26" height="30.75"/>
  <rect class="narrow-bar" x="98" y="119.79" width="26" height="52.21"/>
  <rect class="narrow-on" x="124" y="111.27" width="26" height="60.73"/>
  <rect class="narrow-on" x="150" y="123.6" width="26" height="48.4"/>
  <rect class="narrow-bar" x="176" y="145.57" width="26" height="26.43"/>
  <rect class="narrow-bar" x="202" y="162.12" width="26" height="9.88"/>
  <rect class="narrow-bar" x="228" y="169.47" width="26" height="2.53"/>
  <rect class="narrow-bar" x="254" y="171.56" width="26" height="0.44"/>
  <line class="fig-line" x1="20" y1="172" x2="280" y2="172"/>
  <text class="fig-text" x="202" y="138">area 0.44</text>
  <text class="fig-note" x="20" y="187" text-anchor="middle">150</text>
  <text class="fig-note" x="124" y="187" text-anchor="middle">170</text>
  <text class="fig-note" x="176" y="187" text-anchor="middle">180</text>
  <text class="fig-note" x="280" y="187" text-anchor="middle">200</text>
  <text class="fig-note" x="8" y="204">bars 1 cm wide</text>
  <rect class="narrow-bar" x="20" y="262.32" width="5.2" height="1.68"/>
  <rect class="narrow-bar" x="25.2" y="261.67" width="5.2" height="2.33"/>
  <rect class="narrow-bar" x="30.4" y="260.82" width="5.2" height="3.18"/>
  <rect class="narrow-bar" x="35.6" y="259.72" width="5.2" height="4.28"/>
  <rect class="narrow-bar" x="40.8" y="258.33" width="5.2" height="5.67"/>
  <rect class="narrow-bar" x="46" y="256.61" width="5.2" height="7.39"/>
  <rect class="narrow-bar" x="51.2" y="254.52" width="5.2" height="9.48"/>
  <rect class="narrow-bar" x="56.4" y="252.02" width="5.2" height="11.98"/>
  <rect class="narrow-bar" x="61.6" y="249.09" width="5.2" height="14.91"/>
  <rect class="narrow-bar" x="66.8" y="245.74" width="5.2" height="18.26"/>
  <rect class="narrow-bar" x="72" y="241.98" width="5.2" height="22.02"/>
  <rect class="narrow-bar" x="77.2" y="237.86" width="5.2" height="26.14"/>
  <rect class="narrow-bar" x="82.4" y="233.44" width="5.2" height="30.56"/>
  <rect class="narrow-bar" x="87.6" y="228.83" width="5.2" height="35.17"/>
  <rect class="narrow-bar" x="92.8" y="224.16" width="5.2" height="39.84"/>
  <rect class="narrow-bar" x="98" y="219.56" width="5.2" height="44.44"/>
  <rect class="narrow-bar" x="103.2" y="215.2" width="5.2" height="48.8"/>
  <rect class="narrow-bar" x="108.4" y="211.24" width="5.2" height="52.76"/>
  <rect class="narrow-bar" x="113.6" y="207.84" width="5.2" height="56.16"/>
  <rect class="narrow-bar" x="118.8" y="205.15" width="5.2" height="58.85"/>
  <rect class="narrow-on" x="124" y="203.28" width="5.2" height="60.72"/>
  <rect class="narrow-on" x="129.2" y="202.32" width="5.2" height="61.68"/>
  <rect class="narrow-on" x="134.4" y="202.32" width="5.2" height="61.68"/>
  <rect class="narrow-on" x="139.6" y="203.28" width="5.2" height="60.72"/>
  <rect class="narrow-on" x="144.8" y="205.15" width="5.2" height="58.85"/>
  <rect class="narrow-on" x="150" y="207.84" width="5.2" height="56.16"/>
  <rect class="narrow-on" x="155.2" y="211.24" width="5.2" height="52.76"/>
  <rect class="narrow-on" x="160.4" y="215.2" width="5.2" height="48.8"/>
  <rect class="narrow-on" x="165.6" y="219.56" width="5.2" height="44.44"/>
  <rect class="narrow-on" x="170.8" y="224.16" width="5.2" height="39.84"/>
  <rect class="narrow-bar" x="176" y="228.83" width="5.2" height="35.17"/>
  <rect class="narrow-bar" x="181.2" y="233.44" width="5.2" height="30.56"/>
  <rect class="narrow-bar" x="186.4" y="237.86" width="5.2" height="26.14"/>
  <rect class="narrow-bar" x="191.6" y="241.98" width="5.2" height="22.02"/>
  <rect class="narrow-bar" x="196.8" y="245.74" width="5.2" height="18.26"/>
  <rect class="narrow-bar" x="202" y="249.09" width="5.2" height="14.91"/>
  <rect class="narrow-bar" x="207.2" y="252.02" width="5.2" height="11.98"/>
  <rect class="narrow-bar" x="212.4" y="254.52" width="5.2" height="9.48"/>
  <rect class="narrow-bar" x="217.6" y="256.61" width="5.2" height="7.39"/>
  <rect class="narrow-bar" x="222.8" y="258.33" width="5.2" height="5.67"/>
  <rect class="narrow-bar" x="228" y="259.72" width="5.2" height="4.28"/>
  <rect class="narrow-bar" x="233.2" y="260.82" width="5.2" height="3.18"/>
  <rect class="narrow-bar" x="238.4" y="261.67" width="5.2" height="2.33"/>
  <rect class="narrow-bar" x="243.6" y="262.32" width="5.2" height="1.68"/>
  <rect class="narrow-bar" x="248.8" y="262.81" width="5.2" height="1.19"/>
  <rect class="narrow-bar" x="254" y="263.17" width="5.2" height="0.83"/>
  <rect class="narrow-bar" x="259.2" y="263.43" width="5.2" height="0.57"/>
  <rect class="narrow-bar" x="264.4" y="263.61" width="5.2" height="0.39"/>
  <rect class="narrow-bar" x="269.6" y="263.74" width="5.2" height="0.26"/>
  <rect class="narrow-bar" x="274.8" y="263.83" width="5.2" height="0.17"/>
  <line class="fig-line" x1="20" y1="264" x2="280" y2="264"/>
  <text class="fig-text" x="202" y="230">area 0.44</text>
  <text class="fig-note" x="20" y="279" text-anchor="middle">150</text>
  <text class="fig-note" x="124" y="279" text-anchor="middle">170</text>
  <text class="fig-note" x="176" y="279" text-anchor="middle">180</text>
  <text class="fig-note" x="280" y="279" text-anchor="middle">200</text>
  <text class="fig-note" x="8" y="296">the curve</text>
  <path class="narrow-area" d="M124 356 L124 296.07 L126.6 295.24 L129.2 294.65 L131.8 294.28 L134.4 294.16 L137 294.28 L139.6 294.65 L142.2 295.24 L144.8 296.07 L147.4 297.11 L150 298.36 L152.6 299.81 L155.2 301.43 L157.8 303.21 L160.4 305.14 L163 307.18 L165.6 309.32 L168.2 311.55 L170.8 313.83 L173.4 316.15 L176 318.49 L176 356 Z"/>
  <path class="narrow-curve" d="M20 354.59 L24.33 354.13 L28.67 353.55 L33 352.83 L37.33 351.94 L41.67 350.85 L46 349.53 L50.33 347.97 L54.67 346.15 L59 344.04 L63.33 341.63 L67.67 338.92 L72 335.92 L76.33 332.66 L80.67 329.15 L85 325.45 L89.33 321.61 L93.67 317.71 L98 313.83 L102.33 310.06 L106.67 306.49 L111 303.21 L115.33 300.33 L119.67 297.92 L124 296.07 L128.33 294.82 L132.67 294.22 L137 294.28 L141.33 295.02 L145.67 296.39 L150 298.36 L154.33 300.87 L158.67 303.84 L163 307.18 L167.33 310.8 L171.67 314.6 L176 318.49 L180.33 322.39 L184.67 326.2 L189 329.87 L193.33 333.33 L197.67 336.55 L202 339.49 L206.33 342.13 L210.67 344.48 L215 346.54 L219.33 348.31 L223.67 349.81 L228 351.08 L232.33 352.13 L236.67 352.99 L241 353.68 L245.33 354.23 L249.67 354.67 L254 355.01 L258.33 355.27 L262.67 355.47 L267 355.62 L271.33 355.73 L275.67 355.81 L280 355.86"/>
  <line class="fig-line" x1="20" y1="356" x2="280" y2="356"/>
  <text class="fig-text" x="196.8" y="322">area 0.44</text>
  <text class="fig-note" x="20" y="371" text-anchor="middle">150</text>
  <text class="fig-note" x="124" y="371" text-anchor="middle">170</text>
  <text class="fig-note" x="176" y="371" text-anchor="middle">180</text>
  <text class="fig-note" x="280" y="371" text-anchor="middle">200</text>
  <text class="fig-note" x="150" y="388" text-anchor="middle">height in cm</text>
</svg>
```

```html figure=tail
<svg viewBox="0 0 300 218" role="img" aria-label="The density 2 e to the minus 2x. It is 0 up to x = 0, jumps to 2, then falls towards 0. The shaded area from 1 to 3 is 0.133.">
  <style>.tail-area { fill: var(--accent); fill-opacity: 0.35; }  .tail-curve { fill: none; stroke: var(--fg); stroke-width: 2; }  .tail-dot { fill: var(--fg); }  .tail-open { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="14">f(x)</text>
  <line class="fig-line" x1="13" y1="190" x2="292" y2="190"/>
  <line class="fig-line" x1="75" y1="190" x2="75" y2="22"/>
  <path class="tail-area" d="M137 190 L137 168.89 L140.1 170.9 L143.2 172.71 L146.3 174.36 L149.4 175.85 L152.5 177.19 L155.6 178.41 L158.7 179.52 L161.8 180.51 L164.9 181.42 L168 182.23 L171.1 182.97 L174.2 183.64 L177.3 184.25 L180.4 184.79 L183.5 185.29 L186.6 185.74 L189.7 186.14 L192.8 186.51 L195.9 186.84 L199 187.14 L202.1 187.41 L205.2 187.66 L208.3 187.88 L211.4 188.08 L214.5 188.27 L217.6 188.43 L220.7 188.58 L223.8 188.72 L226.9 188.84 L230 188.95 L233.1 189.05 L236.2 189.14 L239.3 189.22 L242.4 189.3 L245.5 189.36 L248.6 189.42 L251.7 189.48 L254.8 189.53 L257.9 189.57 L261 189.61 L261 190 Z"/>
  <path class="tail-curve" d="M13 190 L75 190"/>
  <path class="tail-curve" d="M75 34 L78.62 51.18 L82.23 66.47 L85.85 80.07 L89.47 92.17 L93.08 102.95 L96.7 112.53 L100.32 121.06 L103.93 128.65 L107.55 135.41 L111.17 141.42 L114.78 146.77 L118.4 151.53 L122.02 155.77 L125.63 159.54 L129.25 162.89 L132.87 165.88 L136.48 168.53 L140.1 170.9 L143.72 173 L147.33 174.87 L150.95 176.54 L154.57 178.02 L158.18 179.34 L161.8 180.51 L165.42 181.56 L169.03 182.49 L172.65 183.32 L176.27 184.05 L179.88 184.71 L183.5 185.29 L187.12 185.81 L190.73 186.27 L194.35 186.68 L197.97 187.05 L201.58 187.37 L205.2 187.66 L208.82 187.92 L212.43 188.15 L216.05 188.35 L219.67 188.53 L223.28 188.69 L226.9 188.84 L230.52 188.97 L234.13 189.08 L237.75 189.18 L241.37 189.27 L244.98 189.35 L248.6 189.42 L252.22 189.49 L255.83 189.54 L259.45 189.59 L263.07 189.64 L266.68 189.68 L270.3 189.71 L273.92 189.75 L277.53 189.77 L281.15 189.8 L284.77 189.82 L288.38 189.84 L292 189.86"/>
  <circle class="tail-open" cx="75" cy="34" r="3.5"/>
  <circle class="tail-dot" cx="75" cy="190" r="3.5"/>
  <text class="fig-note" x="66" y="38" text-anchor="end">2</text>
  <text class="fig-note" x="66" y="116" text-anchor="end">1</text>
  <line class="fig-line" x1="71" y1="112" x2="79" y2="112"/>
  <text class="fig-note" x="13" y="207" text-anchor="middle">-1</text>
  <text class="fig-note" x="75" y="207" text-anchor="middle">0</text>
  <text class="fig-note" x="137" y="207" text-anchor="middle">1</text>
  <text class="fig-note" x="199" y="207" text-anchor="middle">2</text>
  <text class="fig-note" x="261" y="207" text-anchor="middle">3</text>
  <line class="fig-line" x1="149.4" y1="185" x2="180.4" y2="132"/>
  <text class="fig-text" x="164.9" y="126">area 0.133</text>
  <text class="fig-note" x="102.9" y="96.4">f(x) = 2 e^(-2x)</text>
  <text class="fig-note" x="13" y="180">f = 0</text>
</svg>
```

```html figure=tent
<svg viewBox="0 0 300 188" role="img" aria-label="A triangular density rising from 0 at x = 0 to 1 at x = 1 and falling to 0 at x = 2. The area from 0.6 to 1.2 is split at 1 into 0.32 and 0.18.">
  <style>.tent-area { fill: var(--accent); fill-opacity: 0.35; }  .tent-curve { fill: none; stroke: var(--fg); stroke-width: 2; }  .tent-guide { stroke: var(--accent); stroke-dasharray: 3 3; }  .tent-below { fill: var(--muted); fill-opacity: 0.45; }</style>
  <text class="fig-text" x="8" y="14">f(x)</text>
  <path class="tent-area" d="M102 160 L102 88 L150 40 L150 160 Z"/>
  <path class="tent-below" d="M150 160 L150 40 L174 64 L174 160 Z"/>
  <line class="fig-line" x1="20" y1="160" x2="285" y2="160"/>
  <path class="tent-curve" d="M30 160 L150 40 L270 160"/>
  <line class="tent-guide" x1="150" y1="40" x2="150" y2="160"/>
  <text class="fig-note" x="30" y="177" text-anchor="middle">0</text>
  <text class="fig-note" x="102" y="177" text-anchor="middle">0.6</text>
  <text class="fig-note" x="146" y="177" text-anchor="middle">1</text>
  <text class="fig-note" x="178" y="177" text-anchor="middle">1.2</text>
  <text class="fig-note" x="270" y="177" text-anchor="middle">2</text>
  <text class="fig-note" x="150" y="31" text-anchor="middle">height 1</text>
  <line class="fig-line" x1="126" y1="120" x2="80.4" y2="76"/>
  <text class="fig-text" x="76" y="70" text-anchor="end">0.32</text>
  <line class="fig-line" x1="162" y1="120" x2="219.6" y2="76"/>
  <text class="fig-text" x="224" y="70">0.18</text>
  <text class="fig-note" x="51.4" y="130" text-anchor="end">x</text>
  <text class="fig-note" x="250.6" y="130">2 - x</text>
</svg>
```

```html figure=both
<svg viewBox="0 0 300 316" role="img" aria-label="Above, the density 2 e to the minus 2x with the area from 0 to 0.5 shaded, 0.632. Below, its CDF climbing towards 1, with height 0.632 at x = 0.5.">
  <style>.both-area { fill: var(--accent); fill-opacity: 0.35; }  .both-curve { fill: none; stroke: var(--fg); stroke-width: 2; }  .both-dot { fill: var(--fg); }  .both-hot { stroke: var(--accent); stroke-width: 3; }  .both-guide { stroke: var(--accent); stroke-dasharray: 3 3; }</style>
  <text class="fig-text" x="8" y="14">f(x): density</text>
  <path class="both-area" d="M45 130 L45 30 L47.38 34.88 L49.75 39.52 L52.12 43.93 L54.5 48.13 L56.88 52.12 L59.25 55.92 L61.62 59.53 L64 62.97 L66.38 66.24 L68.75 69.35 L71.12 72.31 L73.5 75.12 L75.88 77.8 L78.25 80.34 L80.62 82.76 L83 85.07 L85.38 87.26 L87.75 89.34 L90.12 91.33 L92.5 93.21 L92.5 130 Z"/>
  <path class="both-curve" d="M45 30 L48.96 38 L52.92 45.35 L56.88 52.12 L60.83 58.35 L64.79 64.08 L68.75 69.35 L72.71 74.2 L76.67 78.66 L80.62 82.76 L84.58 86.54 L88.54 90.02 L92.5 93.21 L96.46 96.15 L100.42 98.86 L104.38 101.35 L108.33 103.64 L112.29 105.75 L116.25 107.69 L120.21 109.47 L124.17 111.11 L128.12 112.62 L132.08 114.01 L136.04 115.29 L140 116.47 L143.96 117.55 L147.92 118.54 L151.88 119.46 L155.83 120.3 L159.79 121.08 L163.75 121.79 L167.71 122.45 L171.67 123.05 L175.62 123.61 L179.58 124.12 L183.54 124.59 L187.5 125.02 L191.46 125.42 L195.42 125.79 L199.38 126.12 L203.33 126.43 L207.29 126.72 L211.25 126.98 L215.21 127.22 L219.17 127.44 L223.12 127.65 L227.08 127.84 L231.04 128.01 L235 128.17 L238.96 128.31 L242.92 128.45 L246.88 128.57 L250.83 128.69 L254.79 128.79 L258.75 128.89 L262.71 128.98 L266.67 129.06 L270.62 129.13 L274.58 129.2 L278.54 129.27 L282.5 129.33"/>
  <line class="fig-line" x1="45" y1="130" x2="288.5" y2="130"/>
  <line class="fig-line" x1="45" y1="130" x2="45" y2="26"/>
  <text class="fig-note" x="37" y="34" text-anchor="end">2</text>
  <line class="fig-line" x1="73.5" y1="100" x2="113.4" y2="66"/>
  <text class="fig-text" x="116.25" y="62">area 0.632</text>
  <text class="fig-text" x="8" y="166">F(x): the CDF</text>
  <line class="fig-line" x1="45" y1="290" x2="288.5" y2="290"/>
  <line class="fig-line" x1="45" y1="290" x2="45" y2="176"/>
  <line class="fig-line" x1="45" y1="180" x2="288.5" y2="180" stroke-dasharray="2 3"/>
  <path class="both-curve" d="M45 290 L48.96 281.2 L52.92 273.11 L56.88 265.67 L60.83 258.82 L64.79 252.52 L68.75 246.72 L72.71 241.38 L76.67 236.48 L80.62 231.96 L84.58 227.81 L88.54 223.98 L92.5 220.47 L96.46 217.23 L100.42 214.25 L104.38 211.52 L108.33 209 L112.29 206.68 L116.25 204.54 L120.21 202.58 L124.17 200.78 L128.12 199.12 L132.08 197.59 L136.04 196.18 L140 194.89 L143.96 193.7 L147.92 192.6 L151.88 191.59 L155.83 190.67 L159.79 189.81 L163.75 189.03 L167.71 188.31 L171.67 187.64 L175.62 187.03 L179.58 186.47 L183.54 185.95 L187.5 185.48 L191.46 185.04 L195.42 184.64 L199.38 184.27 L203.33 183.92 L207.29 183.61 L211.25 183.32 L215.21 183.06 L219.17 182.81 L223.12 182.59 L227.08 182.38 L231.04 182.19 L235 182.01 L238.96 181.85 L242.92 181.71 L246.88 181.57 L250.83 181.44 L254.79 181.33 L258.75 181.22 L262.71 181.12 L266.67 181.03 L270.62 180.95 L274.58 180.88 L278.54 180.81 L282.5 180.74"/>
  <line class="both-guide" x1="92.5" y1="130" x2="92.5" y2="150"/>
  <line class="both-guide" x1="92.5" y1="172" x2="92.5" y2="220.47"/>
  <line class="both-hot" x1="92.5" y1="290" x2="92.5" y2="220.47"/>
  <circle class="both-dot" cx="92.5" cy="220.47" r="3.5"/>
  <text class="fig-text" x="102.5" y="257">height 0.632</text>
  <text class="fig-note" x="37" y="184" text-anchor="end">1</text>
  <text class="fig-note" x="45" y="307" text-anchor="middle">0</text>
  <text class="fig-note" x="45" y="146" text-anchor="middle">0</text>
  <text class="fig-note" x="92.5" y="307" text-anchor="middle">0.5</text>
  <text class="fig-note" x="140" y="307" text-anchor="middle">1</text>
  <text class="fig-note" x="140" y="146" text-anchor="middle">1</text>
  <text class="fig-note" x="235" y="307" text-anchor="middle">2</text>
  <text class="fig-note" x="235" y="146" text-anchor="middle">2</text>
</svg>
```

```html figure=dips
<svg viewBox="0 0 300 210" role="img" aria-label="The curve 1 minus x squared from 0 to 2. It is above the axis up to x = 1, with area 2/3, and below it from 1 to 2, with area 4/3, reaching minus 3.">
  <style>.dips-area { fill: var(--accent); fill-opacity: 0.35; }  .dips-curve { fill: none; stroke: var(--fg); stroke-width: 2; }  .dips-below { fill: var(--muted); fill-opacity: 0.45; }</style>
  <text class="fig-text" x="8" y="14">1 - x squared</text>
  <path class="dips-area" d="M40 70 L40 28 L42.8 28.03 L45.6 28.1 L48.4 28.24 L51.2 28.42 L54 28.66 L56.8 28.95 L59.6 29.29 L62.4 29.68 L65.2 30.13 L68 30.62 L70.8 31.18 L73.6 31.78 L76.4 32.44 L79.2 33.14 L82 33.91 L84.8 34.72 L87.6 35.59 L90.4 36.51 L93.2 37.48 L96 38.5 L98.8 39.58 L101.6 40.7 L104.4 41.89 L107.2 43.12 L110 44.41 L112.8 45.75 L115.6 47.14 L118.4 48.58 L121.2 50.08 L124 51.62 L126.8 53.23 L129.6 54.88 L132.4 56.59 L135.2 58.34 L138 60.16 L140.8 62.02 L143.6 63.94 L146.4 65.91 L149.2 67.93 L152 70 L152 70 Z"/>
  <path class="dips-below" d="M152 70 L152 70 L154.8 72.13 L157.6 74.31 L160.4 76.54 L163.2 78.82 L166 81.16 L168.8 83.54 L171.6 85.99 L174.4 88.48 L177.2 91.03 L180 93.62 L182.8 96.28 L185.6 98.98 L188.4 101.74 L191.2 104.55 L194 107.41 L196.8 110.32 L199.6 113.29 L202.4 116.31 L205.2 119.38 L208 122.5 L210.8 125.68 L213.6 128.91 L216.4 132.19 L219.2 135.52 L222 138.91 L224.8 142.34 L227.6 145.84 L230.4 149.38 L233.2 152.98 L236 156.62 L238.8 160.33 L241.6 164.08 L244.4 167.89 L247.2 171.75 L250 175.66 L252.8 179.62 L255.6 183.64 L258.4 187.7 L261.2 191.83 L264 196 L264 70 Z"/>
  <line class="fig-line" x1="40" y1="70" x2="274" y2="70"/>
  <path class="dips-curve" d="M40 28 L43.73 28.05 L47.47 28.19 L51.2 28.42 L54.93 28.75 L58.67 29.17 L62.4 29.68 L66.13 30.29 L69.87 30.99 L73.6 31.78 L77.33 32.67 L81.07 33.65 L84.8 34.72 L88.53 35.89 L92.27 37.15 L96 38.5 L99.73 39.95 L103.47 41.49 L107.2 43.12 L110.93 44.85 L114.67 46.67 L118.4 48.58 L122.13 50.59 L125.87 52.69 L129.6 54.88 L133.33 57.17 L137.07 59.55 L140.8 62.02 L144.53 64.59 L148.27 67.25 L152 70 L155.73 72.85 L159.47 75.79 L163.2 78.82 L166.93 81.95 L170.67 85.17 L174.4 88.48 L178.13 91.89 L181.87 95.39 L185.6 98.98 L189.33 102.67 L193.07 106.45 L196.8 110.32 L200.53 114.29 L204.27 118.35 L208 122.5 L211.73 126.75 L215.47 131.09 L219.2 135.52 L222.93 140.05 L226.67 144.67 L230.4 149.38 L234.13 154.19 L237.87 159.09 L241.6 164.08 L245.33 169.17 L249.07 174.35 L252.8 179.62 L256.53 184.99 L260.27 190.45 L264 196"/>
  <text class="fig-note" x="32" y="32" text-anchor="end">1</text>
  <text class="fig-note" x="255" y="200" text-anchor="end">-3</text>
  <text class="fig-note" x="40" y="87" text-anchor="middle">0</text>
  <text class="fig-note" x="144" y="87" text-anchor="middle">1</text>
  <text class="fig-note" x="264" y="62" text-anchor="middle">2</text>
  <line class="fig-line" x1="107.2" y1="55.3" x2="143.04" y2="32"/>
  <text class="fig-text" x="146.4" y="30">area 2/3 above</text>
  <line class="fig-line" x1="219.2" y1="103.6" x2="168.8" y2="146"/>
  <text class="fig-text" x="164.8" y="160" text-anchor="end">area 4/3 below</text>
</svg>
```
