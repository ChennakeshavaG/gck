---
title: "[Draft] The mean value theorem, Rolle's theorem and the Taylor remainder"
date: 2026-12-20
description: "Two theorems about slopes give a formula for the error in a Taylor polynomial."
---

The [Taylor polynomial](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/02-the-taylor-polynomial/) replaces a function with a few terms built at one point. Around $x = a$:

$$
\begin{aligned}
f(x) &\approx f(a) + (x - a)f'(a) \\
      &+ \frac{(x - a)^2}{2!}f''(a) + \cdots
\end{aligned}
$$

When $a = 0$ this is the [Maclaurin series](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/03-taylor-series-and-the-maclaurin-series/). Stop after the first-[derivative](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) term and you have the [tangent line](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/02-the-taylor-polynomial/). Stop after the second and you have a [parabola](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/02-the-taylor-polynomial/). After the third, a [cubic](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/02-the-taylor-polynomial/) (each has a lower degree if its last derivative is zero at $a$). The earlier posts called the centre $x_0$; here it is $a$. Same thing.

A question was left open: once you replace a function with a polynomial, how far off is the answer when the true value is not known? This post gives a formula for that error, the remainder. It is built from two smaller theorems about slopes: the mean value theorem and Rolle's theorem. The same ideas lead later to Taylor series in two variables, and then to finding maxima and minima of a function of several variables, which is what lowering a network's cost with [gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) needs. They are also groundwork for support vector machines.

## The mean value theorem

Here is a familiar case. You drive 120 km in 2 hours, so your average speed is 60 km/h. At some moment during the trip, your speed was exactly 60 km/h. Why? If you were always below 60 you would cover less than 120 km, and always above 60 would give more. Speed changes without skipping values, so it must pass through 60 at least once.

Average speed is the slope of the [chord](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) of the distance curve: the straight line through the two endpoints. Speed at one moment is the slope of the [tangent](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) at that point. The mean value theorem says that at some moment the tangent is parallel to the chord.

More precisely: let $a < b$. The chord through $(a, f(a))$ and $(b, f(b))$ has slope

$$
\frac{f(b) - f(a)}{b - a}
$$

**Theorem (mean value theorem).** If $f$ is continuous on the closed interval $[a, b]$ (both ends included) and [differentiable](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/) on the open interval $(a, b)$ (ends not needed), then there is at least one $c$ with $a < c < b$ and

$$
f'(c) = \frac{f(b) - f(a)}{b - a}
$$

Continuous means no breaks or jumps in the graph. Differentiable means there is a slope at every point, a smooth graph with no sharp corners (like the [corner in a loss function](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/)). Differentiable at a point always implies continuous at that point, so the continuity condition adds something only at the two endpoints.

```figure
chord
A rising curve from a to b. The chord joins the endpoints. At c the tangent is parallel to the chord. c is not at the midpoint.
```

The theorem says that such a $c$ exists. It does not say where $c$ is, or how many there are. There can be more than one.

A way to remember the formula: the tangent-line approximation is $f(a) + (x - a)f'(a)$. Take the slope at $c$ instead of $a$, and set $x = b$:

$$
f(b) = f(a) + (b - a)f'(c)
$$

This is exact, with an equals sign. Rearrange it and you have the theorem. This is only a memory aid, not a proof: it assumes the $c$ it is meant to show exists. The real proof comes from Rolle's theorem, below.

### A worked example

Take $f(x) = x^2$ on $[1, 3]$. A polynomial is continuous and differentiable everywhere, so both conditions hold.

Before reading on: can you find $c$?

The chord slope is

$$
\frac{9 - 1}{3 - 1} = \frac{8}{2} = 4
$$

The [derivative](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) is $f'(x) = 2x$. Set it equal to the chord slope: $2c = 4$, so $c = 2$. That is between 1 and 3, as promised.

For $x^2$ on any interval $[a, b]$, the chord slope is

$$
\frac{b^2 - a^2}{b - a} = a + b
$$

so $c = (a + b)/2$, the midpoint. This is special to polynomials of degree 2.

Another function in another place: $x^3$ on $[0, 3]$. The chord slope is $27/3 = 9$. Setting $3c^2 = 9$ gives $c = \sqrt{3} \approx 1.732$. The midpoint is 1.5, so $c$ is not at the midpoint here. The equation also has the solution $c = -\sqrt{3}$, but that lies outside $(0, 3)$ and must be rejected.

## Rolle's theorem

What does the mean value theorem say when $f(a) = f(b)$? The top of the chord-slope fraction is zero:

$$
f'(c) = \frac{0}{b - a} = 0
$$

This special case has its own name.

**Theorem (Rolle's theorem).** If $a < b$, $f$ is continuous on $[a, b]$, differentiable on $(a, b)$, and $f(a) = f(b)$, then there is at least one $c$ with $a < c < b$ and $f'(c) = 0$.

A slope of zero means a horizontal tangent, parallel to the $x$-axis. Rolle's theorem is the special case of the mean value theorem with a level chord.

```figure
rolle
Three curves with horizontal tangents. A hump, level at its highest point. A dip, level at its lowest point. And x cubed, level at zero, which is neither a highest nor a lowest point.
```

For example, take $q(x) = x^2 - 4x + 3$ on $[1, 3]$. Check the ends: $q(1) = 1 - 4 + 3 = 0$, and $q(3) = 9 - 12 + 3 = 0$. They are equal. The derivative is $q'(x) = 2x - 4$, which is zero at $c = 2$. We will see this same function again shortly.

A fact worth remembering: between two places where a differentiable function is zero, its derivative is zero somewhere.

## Maxima, minima, and what a zero slope says

If a function reaches its highest or lowest value at a point strictly inside the interval, and $f$ is differentiable there, the slope at that point is zero. That is why, to [find a maximum or minimum](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/), you set $f'(x) = 0$ and solve.

The other direction fails. A slope of zero does not guarantee a maximum or minimum. Consider $x^3$: its slope is $3x^2$, which is zero at $x = 0$, yet $x^3$ is negative on the left of zero and positive on the right. Zero is neither a highest nor a lowest point.

A point where $f' = 0$ is called a **stationary point**. Stationary points are candidates for maxima and minima; a further test is needed to decide which kind each one is.

Setting $f' = 0$ also misses two kinds of place: the endpoints of the interval, and points where the function has no slope, such as a corner. The tent function below has its highest point at a corner.

## Why both conditions are needed

To see that both conditions in Rolle's theorem (and the mean value theorem) matter, consider what happens when each one breaks.

**A corner (differentiability fails).** Define a tent on $[0, 2]$: $f(x) = x$ for $0 \le x \le 1$, and $f(x) = 2 - x$ for $1 < x \le 2$. Then $f(0) = f(2) = 0$, and $f$ is continuous on the whole interval. But there is no slope at $x = 1$, the peak of the tent.

The chord slope is zero. Where is the slope of the tent zero? Nowhere. The slope is 1 on the way up and $-1$ on the way down, and there is no slope at all at the top. It jumps from 1 to $-1$ with no value in between, because differentiability fails at the corner.

**A jump (continuity fails).** Define $f(x) = x$ for $0 \le x < 1$, and $f(1) = 0$. Then $f(0) = f(1) = 0$, and $f$ is differentiable on $(0, 1)$ with slope 1 everywhere. But $f$ is not continuous at $x = 1$: the function heads toward 1 and then drops to 0. There is no $c$ with slope zero. This is why the theorem asks for continuity on the closed interval, including the endpoints.

```figure
fails
Two graphs with equal heights at both ends and no horizontal tangent. Left, a tent with slopes 1 and minus 1 and a corner at the top. Right, a line of slope 1 heading toward height 1 with the endpoint dropped to 0. The number beside each line is its slope. The hollow ring is a point left out; the filled dot below it is the actual value at 1.
```

When a condition is broken, the guarantee is gone, but a $c$ may still exist by luck. For example, $\lvert x^2 - 1 \rvert$ on $[-2, 2]$ has corners at $-1$ and $1$, and both endpoints give the value 3, yet the slope is still zero at $x = 0$.

The slope at the endpoints themselves is not needed. Take $f(x) = \sqrt{x}$ on $[0, 1]$. At $x = 0$ there is a vertical tangent, so no finite slope. But $f$ is continuous on $[0, 1]$ and differentiable on the open interval $(0, 1)$, so the conditions hold. The chord slope is 1, and setting $1/(2\sqrt{c}) = 1$ gives $c = 1/4$.

## Proving the mean value theorem from Rolle's theorem

The idea is to subtract the chord from $f$. What is left has equal values at both ends, so Rolle's theorem applies.

Let $m$ be the chord slope and write the chord line as $f(a) + m(x - a)$, where

$$
m = \frac{f(b) - f(a)}{b - a}
$$

Define $g(x) = f(x) - f(a) - m(x - a)$. This measures the height of the curve above the chord (negative when below). Check the ends:

$$
\begin{aligned}
g(a) &= f(a) - f(a) - 0 \\
     &= 0
\end{aligned}
$$

$$
\begin{aligned}
g(b) &= f(b) - f(a) \\
     &\quad - m(b - a) \\
     &= 0
\end{aligned}
$$

because $m(b - a) = f(b) - f(a)$ by definition of $m$.

Since $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, and subtracting a straight line preserves both properties, $g$ is continuous on $[a, b]$ and differentiable on $(a, b)$. The ends are equal. By Rolle's theorem, some $c$ in $(a, b)$ has $g'(c) = 0$. And $g'(x) = f'(x) - m$, so $f'(c) = m$. That is the mean value theorem.

```figure
tilt
Top panel: x squared from 1 to 3, the chord 4x minus 3, and the tangent at x equals 2, parallel to the chord. Bottom panel, same scales: x squared minus 4x plus 3, which is the curve minus the chord. It is zero at 1 and 3, with a horizontal tangent at 2.
```

With $x^2$ on $[1, 3]$: the chord is $1 + 4(x - 1) = 4x - 3$. So $g(x) = x^2 - 4x + 3$, which is exactly the function $q$ from the Rolle example. Same $c = 2$. And $g(2) = 4 - 8 + 3 = -1$: the curve sits 1 below the chord there.

> **Why Rolle's theorem itself holds.** A continuous function on a closed interval $[a, b]$ reaches a highest and a lowest value somewhere on that interval (a known result, not proved here). If one of them falls strictly inside, the slope there is zero. If both the highest and the lowest values are at the endpoints, then $f(a) = f(b)$ forces highest $=$ lowest, so $f$ is constant and the slope is zero everywhere inside. Why is the slope zero at an inside highest point? Chords from the left have slope $\ge 0$, chords from the right have slope $\le 0$; both approach the same slope, since $f$ is differentiable there, so that slope must be zero. At a lowest point the signs are swapped, but the conclusion is the same.

## The Taylor remainder

Keep $n$ terms of the Taylor expansion, $k = 0$ to $n - 1$: that gives the Taylor polynomial $T_{n-1}$, with highest power $n - 1$. The question is how large the error is.

**Theorem (Taylor's theorem, Lagrange remainder).** Suppose $f, f', \ldots, f^{(n-1)}$ are continuous on $[a, b]$ and [$f^{(n)}$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/02-the-taylor-polynomial/) exists on $(a, b)$, with $n = 1, 2, 3, \ldots$ Then there is some $c$ with $a < c < b$ and

$$
\begin{aligned}
f(b) &= \sum_{k=0}^{n-1}
  \frac{f^{(k)}(a)}{k!}(b-a)^k \\
  &+ \frac{f^{(n)}(c)}{n!}(b-a)^n
\end{aligned}
$$

Here $a$ is the centre and $b$ is the place where the value is wanted. The formula works when $b$ is to the left of $a$ too, with $c$ between $b$ and $a$ and the conditions on that stretch.

The last term is the remainder:

$$
R_n = \frac{f^{(n)}(c)}{n!}(b - a)^n
$$

It is exactly the error: the true value minus the polynomial, after $n$ terms. Notice that it looks like the next term of the series, but with the [derivative](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) taken at $c$ instead of at $a$.

Setting $n = 1$: $f(b) = f(a) + f'(c)(b - a)$. That is the mean value theorem.

The exact $c$ is not known. It depends on $f$, $a$, $b$ and $n$. But it is known to lie between $a$ and $b$, and that is enough to put limits on the error. If $\lvert f^{(n)}(x) \rvert \le M$ for every $x$ between $a$ and $b$, then

$$
\lvert R_n \rvert
  \le \frac{M \lvert b - a \rvert^n}{n!}
$$

This is the same [error bound](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/03-taylor-series-and-the-maclaurin-series/) stated in the Taylor series post, where $n + 1$ stands for this $n$. When the remainder goes to zero as $n$ grows, for a fixed $b$, that is exactly the case where the [series equals the function](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/03-taylor-series-and-the-maclaurin-series/) at $b$.

## Where the remainder comes from

> This section proves the remainder formula. It can be skipped on a first reading.

The plan: build a polynomial that matches $f$ at $a$ (in value and in its first $n - 1$ derivatives) and also hits $f(b)$. Then apply Rolle's theorem $n$ times.

Define $P(x) = T_{n-1}(x) + K(x - a)^n$, where $K$ is a single constant chosen so that $P(b) = f(b)$:

$$
K = \frac{f(b) - T_{n-1}(b)}{(b - a)^n}
$$

Now set $F(x) = f(x) - P(x)$ and check where $F$ is zero.

**At $a$:** $F(a) = F'(a) = \cdots = F^{(n-1)}(a) = 0$. The reason is that [$T_{n-1}$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/02-the-taylor-polynomial/) matches $f$ in value and in its first $n - 1$ derivatives at $a$, and all derivatives of $(x - a)^n$ below the $n$-th are zero at $a$.

**At $b$:** $F(b) = 0$ by the choice of $K$.

Now apply Rolle's theorem repeatedly:

- $F$ is zero at $a$ and $b$, so by Rolle's theorem $F'(c_1) = 0$ for some $c_1$ between $a$ and $b$.
- $F'$ is zero at $a$ and $c_1$, so by Rolle's theorem $F''(c_2) = 0$ for some $c_2$ between $a$ and $c_1$.
- Continue: after $n$ applications, $F^{(n)}(c) = 0$ for some $c$ between $a$ and $b$.

```figure
zeros
Four rows from a to b, one for each of F, F prime, F double prime, F triple prime. The dots are zeros, and two arrows lead to each new zero, which lies between the two zeros of the row above. Drawn to scale for e to the x with a equals 0 and b equals 0.5.
```

What is $F^{(n)}$? The polynomial $T_{n-1}$ has degree at most $n - 1$, so its $n$-th derivative is zero. The $n$-th derivative of $(x - a)^n$ is [$n!$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/02-the-taylor-polynomial/). So $F^{(n)}(x) = f^{(n)}(x) - n!\,K$, and setting it to zero gives $K = f^{(n)}(c) / n!$. Substitute back into $f(b) = P(b) = T_{n-1}(b) + K(b - a)^n$ and you have the theorem.

For the example drawn in the figure, $f(x) = e^x$ with $a = 0$, $b = 0.5$, $n = 3$: the intermediate zeros are $c_1 \approx 0.377$, $c_2 \approx 0.254$, $c \approx 0.130$.

## Using the remainder: estimating $e^{0.5}$

Take $f(x) = e^x$, $a = 0$, $b = 0.5$, and three terms ($n = 3$). Every derivative of $e^x$ is [$e^x$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/), and they all equal 1 at $x = 0$.

$$
\begin{aligned}
T_2(0.5) &= 1 + 0.5
  + \frac{0.5^2}{2} \\
  &= 1.625
\end{aligned}
$$

How large can the error be, without knowing $e^{0.5}$?

The remainder is

$$
R_3 = \frac{e^c}{3!}(0.5)^3
    = \frac{e^c}{48}
$$

with $0 < c < 0.5$. Since $e^x$ is an increasing function, $1 < e^c < e^{0.5}$. And $e < 4$, so $e^{0.5} < 2$. That gives

$$
\frac{1}{48} < R_3 < \frac{2}{48}
$$

which is $0.0208 < R_3 < 0.0417$ (rounded). The remainder is positive, so 1.625 is too small. Without a table and without a calculator value of $e^{0.5}$, we know that $e^{0.5}$ lies between 1.6458 and 1.6667 (rounded).

The true value is $e^{0.5} \approx 1.6487$. The true error is $1.6487 - 1.6250 = 0.0237$ (rounded), which falls inside our limits.

With $e^{0.5} = 1.6487$ known, a tighter upper limit is $1.6487/48 = 0.0343$ (rounded). The $c$ that makes the remainder exact satisfies $e^c = 48 \times 0.02372127 \approx 1.1386$, so $c \approx 0.130$, between 0 and 0.5. That exact $c$ is known only because we know the true value.

The table below shows how the error shrinks with more terms:

| Order | Value at 0.5 | Error |
| --- | --- | --- |
| 1 | 1.5 | 0.1487 |
| 2 | 1.625 | 0.0237 |
| 3 | 1.6458 | 0.0029 |

```figure
gap
Top: e to the x with its Taylor polynomials of order 1, 2 and 3 about 0, all meeting at x equals 0, where the value is 1. Bottom: the values at 0.5 on a number line, each bar showing the remainder that is left.
```

How many terms do you need for an error below 0.001? The bound is $2 \cdot 0.5^n / n!$. At $n = 4$ that is 0.0052, still too large. At $n = 5$ it is 0.00052 (rounded), which is below the target. Five terms are enough. And indeed, $T_4(0.5) = 1.6484375$, with a true error of about 0.00028.

This is the practical value of the bound: you can decide the number of terms before computing anything. Programs that evaluate [the exponential](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) or $\sin x$ can fix their number of terms in advance in this way.

## Symbols

| Symbol | Meaning |
| --- | --- |
| $f$ | The function |
| $a, b$ | Ends of the interval; in the Taylor part, $a$ is the centre, $b$ the target |
| $c$ | A point between, not known in advance |
| $m$ | Chord slope |
| $g$ | $f$ minus its chord |
| $k$ | Term index |
| $n$ | Number of terms kept |
| $f^{(k)}$ | $k$-th derivative of $f$ |
| $T_{n-1}$ | Taylor polynomial of order $n - 1$ |
| $R_n$ | Remainder after $n$ terms |
| $M$ | Upper bound on $\lvert f^{(n)} \rvert$ |
| $P$ | Matching polynomial |
| $K$ | Last coefficient of $P$ |
| $F$ | $f - P$ |

## What to remember

- **Mean value theorem:** somewhere between $a$ and $b$, a tangent is parallel to the chord. Requires $f$ continuous on $[a, b]$, differentiable on $(a, b)$.
- **Rolle's theorem:** the same, with equal values at the two ends, and the tangent is horizontal ($f' = 0$).
- A zero slope makes a point a candidate for a maximum or minimum, nothing more.
- The mean value theorem is Rolle's theorem after subtracting the chord. Taylor's theorem with remainder is Rolle's theorem used $n$ times.
- The remainder looks like the next term of the series, with the derivative at an unknown $c$ between $a$ and $b$. Bounds on that derivative give bounds on the error.

## Test yourself

1. $f(x) = \sqrt{x}$ on $[1, 9]$: check the conditions and find $c$.

2. $f(x) = x^3$ on $[-2, 2]$: find every $c$.

3. $f(x) = \lvert x \rvert$ on $[-1, 1]$: the ends are equal, yet there is no point with slope zero. Which condition of Rolle's theorem fails?

4. For some function $f$, $f'(2) = 0$. Is there necessarily a maximum or minimum at $x = 2$?

5. Estimate $\ln 1.1$ using $T_2$ about $a = 1$. Give the value and limits on the error. Use the fact that $f'''(x) = 2/x^3$.

6. Which theorem fits each situation?
   (i) A function is zero at $x = 1$ and $x = 4$, smooth between, and must be level somewhere.
   (ii) The error of a parabola standing in for $\cos x$.
   (iii) A car covers 90 km in 1 hour, so at some moment it reads exactly 90 km/h.

7. From memory: draw a curve with its chord from $a$ to $b$ and the parallel tangent at $c$. Below it, draw the same curve minus the chord.

> **Answers.**
>
> 1. $\sqrt{x}$ is continuous and differentiable for $x > 0$, so both conditions hold on $[1, 9]$. The chord slope is $(3 - 1)/8 = 1/4$. Setting $1/(2\sqrt{c}) = 1/4$ gives $\sqrt{c} = 2$, so $c = 4$.
>
> 2. The chord slope is $(8 - (-8))/4 = 4$. Setting $3c^2 = 4$ gives $c = \pm 2/\sqrt{3} \approx \pm 1.155$. Both lie inside $(-2, 2)$: two points.
>
> 3. Differentiability fails. There is a corner at $x = 0$: the slope is $-1$ on the left and $1$ on the right, with no slope at zero.
>
> 4. Not certain. It is a stationary point, only a candidate. For example, $(x - 2)^3$ has slope zero at $x = 2$ but has neither a maximum nor a minimum there.
>
> 5. $f(x) = \ln x$. $f(1) = 0$, $f'(1) = 1$, $f''(1) = -1$. So $T_2(1.1)$ is $0.1 - 0.01/2 = 0.095$. The remainder, with $1 < c < 1.1$, is
>
>    $$
>    \begin{aligned}
>    R_3 &= \frac{2}{c^3} \cdot \frac{0.001}{6} \\
>        &= \frac{0.001}{3c^3}
>    \end{aligned}
>    $$
>
>    This gives $0.00025 < R_3 < 0.00033$ (rounded). The true value is $\ln 1.1 \approx 0.09531$, with error $\approx 0.00031$.
>
> 6. (i) Rolle's theorem. (ii) Taylor's theorem with remainder. (iii) The mean value theorem.
>
> 7. Two pictures. In the top picture, the curve from $a$ to $b$, the chord, and a tangent at some $c$ parallel to the chord. In the bottom picture, the same curve with the chord subtracted: it touches zero at both $a$ and $b$, and the tangent at $c$ is horizontal.

## Figures

```html figure=chord
<svg viewBox="0 0 300 212" role="img" aria-label="A rising curve from the point (a, f(a)) to the point (b, f(b)). The chord joins the two points. At c, between a and b, the tangent to the curve is parallel to the chord.">
  <style>.chord-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .chord-hot { fill: none; stroke: var(--accent); stroke-width: 1.5; } .chord-dot { fill: var(--fg); } .chord-pt { fill: var(--accent); }</style>
  <path class="fig-line" d="M10.0 186.0 L290.0 186.0"/>
  <path class="fig-line" d="M66.0 156.4 L66.0 186.0" stroke-dasharray="2 3"/>
  <text class="fig-note" x="62.7" y="202.0" xml:space="preserve">a</text>
  <path class="fig-line" d="M128.4 82.3 L128.4 186.0" stroke-dasharray="2 3"/>
  <text class="fig-text" x="125.1" y="202.0" xml:space="preserve">c</text>
  <path class="fig-line" d="M234.0 25.4 L234.0 186.0" stroke-dasharray="2 3"/>
  <text class="fig-note" x="230.7" y="202.0" xml:space="preserve">b</text>
  <path class="chord-curve" d="M55.5 179.8 L59.8 169.3 L64.2 160.1 L68.5 151.7 L72.8 144.2 L77.1 137.3 L81.5 130.9 L85.8 125.0 L90.1 119.5 L94.4 114.3 L98.8 109.5 L103.1 104.9 L107.4 100.5 L111.7 96.4 L116.1 92.5 L120.4 88.8 L124.7 85.2 L129.0 81.8 L133.4 78.5 L137.7 75.3 L142.0 72.3 L146.3 69.4 L150.7 66.5 L155.0 63.8 L159.3 61.2 L163.7 58.6 L168.0 56.1 L172.3 53.7 L176.6 51.4 L181.0 49.1 L185.3 46.9 L189.6 44.7 L193.9 42.6 L198.3 40.6 L202.6 38.6 L206.9 36.6 L211.2 34.7 L215.6 32.9 L219.9 31.1 L224.2 29.3 L228.5 27.5 L232.9 25.8 L237.2 24.2 L241.5 22.5 L245.8 20.9 L250.2 19.4 L254.5 17.8 L258.8 16.3 L263.1 14.8 L267.5 13.4 L271.8 11.9"/>
  <path class="fig-line" d="M66.0 156.4 L234.0 25.4"/>
  <path class="chord-hot" d="M71.7 126.5 L189.3 34.8"/>
  <circle class="chord-dot" cx="66.0" cy="156.4" r="3.5"/>
  <circle class="chord-dot" cx="234.0" cy="25.4" r="3.5"/>
  <circle class="chord-pt" cx="128.4" cy="82.3" r="4"/>
  <text class="fig-note" x="4.0" y="148.4" xml:space="preserve">(a, f(a))</text>
  <text class="fig-note" x="168.0" y="17.4" xml:space="preserve">(b, f(b))</text>
  <text class="fig-note" x="170.6" y="95.1" xml:space="preserve">chord</text>
  <text class="fig-text" x="26.0" y="46.3" xml:space="preserve">tangent at c</text>
</svg>
```

```html figure=rolle
<svg viewBox="0 0 300 150" role="img" aria-label="Three curves, each with a horizontal tangent. First a hump, with equal heights at a and b, level at its highest point. Then a dip, with equal heights at a and b, level at its lowest point. Then x cubed, level at 0, which is neither a highest nor a lowest point.">
  <style>.rolle-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .rolle-hot { fill: none; stroke: var(--accent); stroke-width: 1.5; } .rolle-dot { fill: var(--fg); } .rolle-pt { fill: var(--accent); }</style>
  <text class="fig-text" x="28.9" y="16.0" xml:space="preserve">maximum</text>
  <path class="fig-line" d="M11.2 122.0 L92.8 122.0"/>
  <path class="fig-line" d="M18.0 91.0 L18.0 122.0" stroke-dasharray="2 3"/>
  <text class="fig-note" x="14.7" y="138.0" xml:space="preserve">a</text>
  <path class="fig-line" d="M86.0 91.0 L86.0 122.0" stroke-dasharray="2 3"/>
  <text class="fig-note" x="82.7" y="138.0" xml:space="preserve">b</text>
  <path class="fig-line" d="M56.1 42.3 L56.1 122.0" stroke-dasharray="2 3"/>
  <text class="fig-note" x="52.8" y="138.0" xml:space="preserve">c</text>
  <path class="rolle-curve" d="M18.0 91.0 L19.4 88.1 L20.7 85.3 L22.1 82.6 L23.4 79.8 L24.8 77.2 L26.2 74.6 L27.5 72.0 L28.9 69.6 L30.2 67.2 L31.6 64.9 L33.0 62.7 L34.3 60.5 L35.7 58.5 L37.0 56.6 L38.4 54.7 L39.8 53.0 L41.1 51.4 L42.5 49.9 L43.8 48.5 L45.2 47.2 L46.6 46.1 L47.9 45.1 L49.3 44.3 L50.6 43.6 L52.0 43.0 L53.4 42.6 L54.7 42.4 L56.1 42.3 L57.4 42.4 L58.8 42.6 L60.2 43.1 L61.5 43.7 L62.9 44.5 L64.2 45.5 L65.6 46.6 L67.0 48.0 L68.3 49.6 L69.7 51.4 L71.0 53.4 L72.4 55.7 L73.8 58.1 L75.1 60.8 L76.5 63.7 L77.8 66.9 L79.2 70.3 L80.6 73.9 L81.9 77.8 L83.3 81.9 L84.6 86.3 L86.0 91.0"/>
  <circle class="rolle-dot" cx="18.0" cy="91.0" r="3.5"/>
  <circle class="rolle-dot" cx="86.0" cy="91.0" r="3.5"/>
  <path class="rolle-hot" d="M35.7 42.3 L76.5 42.3"/>
  <circle class="rolle-pt" cx="56.1" cy="42.3" r="3.5"/>
  <text class="fig-text" x="126.9" y="16.0" xml:space="preserve">minimum</text>
  <path class="fig-line" d="M109.2 122.0 L190.8 122.0"/>
  <path class="fig-line" d="M116.0 55.0 L116.0 122.0" stroke-dasharray="2 3"/>
  <text class="fig-note" x="112.7" y="138.0" xml:space="preserve">a</text>
  <path class="fig-line" d="M184.0 55.0 L184.0 122.0" stroke-dasharray="2 3"/>
  <text class="fig-note" x="180.7" y="138.0" xml:space="preserve">b</text>
  <path class="fig-line" d="M145.9 103.7 L145.9 122.0" stroke-dasharray="2 3"/>
  <text class="fig-note" x="142.6" y="138.0" xml:space="preserve">c</text>
  <path class="rolle-curve" d="M116.0 55.0 L117.4 59.7 L118.7 64.1 L120.1 68.2 L121.4 72.1 L122.8 75.7 L124.2 79.1 L125.5 82.3 L126.9 85.2 L128.2 87.9 L129.6 90.3 L131.0 92.6 L132.3 94.6 L133.7 96.4 L135.0 98.0 L136.4 99.4 L137.8 100.5 L139.1 101.5 L140.5 102.3 L141.8 102.9 L143.2 103.4 L144.6 103.6 L145.9 103.7 L147.3 103.6 L148.6 103.4 L150.0 103.0 L151.4 102.4 L152.7 101.7 L154.1 100.9 L155.4 99.9 L156.8 98.8 L158.2 97.5 L159.5 96.1 L160.9 94.6 L162.2 93.0 L163.6 91.3 L165.0 89.4 L166.3 87.5 L167.7 85.5 L169.0 83.3 L170.4 81.1 L171.8 78.8 L173.1 76.4 L174.5 74.0 L175.8 71.4 L177.2 68.8 L178.6 66.2 L179.9 63.4 L181.3 60.7 L182.6 57.9 L184.0 55.0"/>
  <circle class="rolle-dot" cx="116.0" cy="55.0" r="3.5"/>
  <circle class="rolle-dot" cx="184.0" cy="55.0" r="3.5"/>
  <path class="rolle-hot" d="M125.5 103.7 L166.3 103.7"/>
  <circle class="rolle-pt" cx="145.9" cy="103.7" r="3.5"/>
  <text class="fig-text" x="224.9" y="16.0" xml:space="preserve">neither</text>
  <path class="fig-line" d="M207.2 122.0 L288.8 122.0"/>
  <path class="fig-line" d="M248.0 73.0 L248.0 122.0" stroke-dasharray="2 3"/>
  <text class="fig-note" x="244.7" y="138.0" xml:space="preserve">0</text>
  <path class="rolle-curve" d="M212.3 118.1 L213.7 112.9 L215.2 108.2 L216.6 103.8 L218.0 99.8 L219.4 96.1 L220.9 92.8 L222.3 89.9 L223.7 87.2 L225.2 84.8 L226.6 82.8 L228.0 80.9 L229.4 79.3 L230.9 78.0 L232.3 76.8 L233.7 75.9 L235.1 75.1 L236.6 74.5 L238.0 74.0 L239.4 73.6 L240.9 73.4 L242.3 73.2 L243.7 73.1 L245.1 73.0 L246.6 73.0 L248.0 73.0 L249.4 73.0 L250.9 73.0 L252.3 72.9 L253.7 72.8 L255.1 72.6 L256.6 72.4 L258.0 72.0 L259.4 71.5 L260.9 70.9 L262.3 70.1 L263.7 69.2 L265.1 68.0 L266.6 66.7 L268.0 65.1 L269.4 63.2 L270.8 61.2 L272.3 58.8 L273.7 56.1 L275.1 53.2 L276.6 49.9 L278.0 46.2 L279.4 42.2 L280.8 37.8 L282.3 33.1 L283.7 27.9"/>
  <path class="rolle-hot" d="M227.6 73.0 L268.4 73.0"/>
  <circle class="rolle-pt" cx="248.0" cy="73.0" r="3.5"/>
</svg>
```

```html figure=fails
<svg viewBox="0 0 300 166" role="img" aria-label="Two graphs with equal heights at both ends and no horizontal tangent between them. Left, a tent from 0 to 2 with a corner at 1: slope 1 on the way up, slope minus 1 on the way down. Right, a line of slope 1 from 0 that reaches towards height 1, with the value at 1 dropping to 0.">
  <style>.fails-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .fails-dot { fill: var(--fg); } .fails-pt { fill: var(--accent); } .fails-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-text" x="12.0" y="16.0" xml:space="preserve">a corner</text>
  <text class="fig-text" x="164.0" y="16.0" xml:space="preserve">a jump</text>
  <path class="fig-line" d="M10.0 130.0 L138.0 130.0"/>
  <path class="fails-curve" d="M20.0 130.0 L74.0 56.0 L128.0 130.0"/>
  <circle class="fails-dot" cx="20.0" cy="130.0" r="3.5"/>
  <circle class="fails-dot" cx="128.0" cy="130.0" r="3.5"/>
  <circle class="fails-pt" cx="74.0" cy="56.0" r="4"/>
  <text class="fig-note" x="29.7" y="79.0" xml:space="preserve">1</text>
  <text class="fig-note" x="110.4" y="79.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="16.7" y="148.0" xml:space="preserve">0</text>
  <text class="fig-note" x="70.7" y="148.0" xml:space="preserve">1</text>
  <text class="fig-note" x="124.7" y="148.0" xml:space="preserve">2</text>
  <path class="fig-line" d="M162.0 130.0 L290.0 130.0"/>
  <path class="fails-curve" d="M176.0 130.0 L264.0 56.0"/>
  <path class="fig-line" d="M264.0 60.0 L264.0 130.0" stroke-dasharray="2 3"/>
  <circle class="fails-dot" cx="176.0" cy="130.0" r="3.5"/>
  <circle class="fails-ring" cx="264.0" cy="56.0" r="4"/>
  <circle class="fails-pt" cx="264.0" cy="130.0" r="4"/>
  <text class="fig-note" x="202.7" y="79.0" xml:space="preserve">1</text>
  <text class="fig-note" x="172.7" y="148.0" xml:space="preserve">0</text>
  <text class="fig-note" x="260.7" y="148.0" xml:space="preserve">1</text>
</svg>
```

```html figure=tilt
<svg viewBox="0 0 300 300" role="img" aria-label="Top: the curve x squared from 1 to 3, the chord 4x minus 3 above it, and the tangent at 2, parallel to the chord. Bottom, on the same scales: the curve minus the chord, x squared minus 4x plus 3. It is 0 at 1 and at 3, and has a horizontal tangent at 2, where the gap is 1.">
  <style>.tilt-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .tilt-hot { fill: none; stroke: var(--accent); stroke-width: 1.5; } .tilt-dot { fill: var(--fg); } .tilt-pt { fill: var(--accent); }</style>
  <text class="fig-text" x="12.0" y="18.0" xml:space="preserve">1  f and its chord</text>
  <path class="fig-line" d="M10.0 196.0 L290.0 196.0"/>
  <path class="fig-line" d="M140.0 111.0 L140.0 196.0" stroke-dasharray="2 3"/>
  <path class="tilt-curve" d="M25.0 183.7 L29.5 182.4 L34.0 181.0 L38.5 179.5 L43.0 178.0 L47.5 176.4 L52.0 174.7 L56.5 172.9 L61.0 171.1 L65.5 169.2 L70.0 167.3 L74.5 165.2 L79.0 163.2 L83.5 161.0 L88.0 158.8 L92.5 156.5 L97.0 154.1 L101.5 151.7 L106.0 149.2 L110.5 146.6 L115.0 143.9 L119.5 141.2 L124.0 138.4 L128.5 135.6 L133.0 132.7 L137.5 129.7 L142.0 126.6 L146.5 123.5 L151.0 120.3 L155.5 117.1 L160.0 113.7 L164.5 110.3 L169.0 106.9 L173.5 103.3 L178.0 99.7 L182.5 96.0 L187.0 92.3 L191.5 88.5 L196.0 84.6 L200.5 80.6 L205.0 76.6 L209.5 72.5 L214.0 68.4 L218.5 64.1 L223.0 59.8 L227.5 55.5 L232.0 51.1 L236.5 46.5 L241.0 42.0 L245.5 37.3 L250.0 32.6"/>
  <path class="fig-line" d="M40.0 179.0 L240.0 43.0"/>
  <path class="tilt-hot" d="M70.0 175.6 L215.0 77.0"/>
  <circle class="tilt-dot" cx="40.0" cy="179.0" r="3.5"/>
  <circle class="tilt-dot" cx="240.0" cy="43.0" r="3.5"/>
  <circle class="tilt-pt" cx="140.0" cy="128.0" r="4"/>
  <text class="fig-note" x="86.0" y="83.8" xml:space="preserve">chord 4x − 3</text>
  <text class="fig-note" x="248.0" y="57.0" xml:space="preserve">x²</text>
  <text class="fig-note" x="221.0" y="89.0" xml:space="preserve">tangent</text>
  <text class="fig-text" x="12.0" y="226.0" xml:space="preserve">2  f minus the chord</text>
  <path class="fig-line" d="M10.0 248.0 L290.0 248.0"/>
  <path class="tilt-curve" d="M25.0 242.5 L29.6 244.3 L34.2 246.0 L38.8 247.6 L43.4 249.1 L48.0 250.6 L52.6 252.0 L57.2 253.3 L61.8 254.6 L66.4 255.8 L71.0 256.9 L75.6 257.9 L80.2 258.9 L84.8 259.8 L89.4 260.6 L94.0 261.4 L98.6 262.1 L103.2 262.7 L107.8 263.2 L112.4 263.7 L117.0 264.1 L121.6 264.4 L126.2 264.7 L130.8 264.9 L135.4 265.0 L140.0 265.0 L144.6 265.0 L149.2 264.9 L153.8 264.7 L158.4 264.4 L163.0 264.1 L167.6 263.7 L172.2 263.2 L176.8 262.7 L181.4 262.1 L186.0 261.4 L190.6 260.6 L195.2 259.8 L199.8 258.9 L204.4 257.9 L209.0 256.9 L213.6 255.8 L218.2 254.6 L222.8 253.3 L227.4 252.0 L232.0 250.6 L236.6 249.1 L241.2 247.6 L245.8 246.0 L250.4 244.3 L255.0 242.5"/>
  <path class="tilt-hot" d="M90.0 265.0 L190.0 265.0"/>
  <circle class="tilt-dot" cx="40.0" cy="248.0" r="3.5"/>
  <circle class="tilt-dot" cx="240.0" cy="248.0" r="3.5"/>
  <circle class="tilt-pt" cx="140.0" cy="265.0" r="4"/>
  <text class="fig-note" x="36.7" y="288.0" xml:space="preserve">1</text>
  <text class="fig-note" x="136.7" y="288.0" xml:space="preserve">2</text>
  <text class="fig-note" x="236.7" y="288.0" xml:space="preserve">3</text>
</svg>
```

```html figure=zeros
<svg viewBox="0 0 300 214" role="img" aria-label="Four rows over the stretch from a to b. F is 0 at a and b. F prime is 0 at a and at c1. F double prime is 0 at a and at c2. F triple prime is 0 at c. Each new zero lies between the two zeros of the row above.">
  <style> .zeros-dot { fill: var(--fg); } .zeros-pt { fill: var(--accent); }</style>
  <defs><marker id="zeros-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <path class="fig-line" d="M52.0 28.0 L287.0 28.0"/>
  <text class="fig-note" x="12.0" y="32.0" xml:space="preserve">F</text>
  <path class="fig-line" d="M52.0 76.0 L287.0 76.0"/>
  <text class="fig-note" x="12.0" y="80.0" xml:space="preserve">F'</text>
  <path class="fig-line" d="M52.0 124.0 L287.0 124.0"/>
  <text class="fig-note" x="12.0" y="128.0" xml:space="preserve">F''</text>
  <path class="fig-line" d="M52.0 172.0 L287.0 172.0"/>
  <text class="fig-note" x="12.0" y="176.0" xml:space="preserve">F'''</text>
  <path class="fig-line" d="M67.7 29.7 L214.0 74.3" marker-end="url(#zeros-tip)"/>
  <path class="fig-line" d="M266.6 32.1 L224.1 71.9" marker-end="url(#zeros-tip)"/>
  <path class="fig-line" d="M67.5 78.5 L162.8 121.5" marker-end="url(#zeros-tip)"/>
  <path class="fig-line" d="M215.4 80.1 L172.7 119.9" marker-end="url(#zeros-tip)"/>
  <path class="fig-line" d="M66.5 128.0 L111.8 168.0" marker-end="url(#zeros-tip)"/>
  <path class="fig-line" d="M163.9 128.1 L120.7 167.9" marker-end="url(#zeros-tip)"/>
  <circle class="zeros-dot" cx="62.0" cy="28.0" r="4"/>
  <circle class="zeros-dot" cx="271.0" cy="28.0" r="4"/>
  <circle class="zeros-dot" cx="62.0" cy="76.0" r="4"/>
  <circle class="zeros-pt" cx="219.7" cy="76.0" r="4"/>
  <circle class="zeros-dot" cx="62.0" cy="124.0" r="4"/>
  <circle class="zeros-pt" cx="168.3" cy="124.0" r="4"/>
  <circle class="zeros-pt" cx="116.3" cy="172.0" r="4"/>
  <text class="fig-note" x="58.7" y="16.0" xml:space="preserve">a</text>
  <text class="fig-note" x="267.7" y="16.0" xml:space="preserve">b</text>
  <text class="fig-note" x="227.7" y="94.0" xml:space="preserve">c<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="176.3" y="142.0" xml:space="preserve">c<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="113.0" y="194.0" xml:space="preserve">c</text>
</svg>
```

```html figure=gap
<svg viewBox="0 0 300 330" role="img" aria-label="Top: the curve e to the x from minus 1 to 2 with its Taylor polynomials of order 1, 2 and 3 about 0, all meeting at 0. Bottom: the values at x = 0.5 on a number line. Order 1 gives 1.5, short by 0.1487. Order 2 gives 1.625, short by 0.0237. Order 3 gives 1.6458, short by 0.0029. The true value is 1.6487.">
  <style>.gap-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .gap-hot { fill: none; stroke: var(--accent); stroke-width: 1.5; } .gap-dot { fill: var(--fg); }</style>
  <text class="fig-text" x="12.0" y="18.0" xml:space="preserve">1  the curves</text>
  <path class="fig-line" d="M8.0 178.0 L292.0 178.0"/>
  <path class="fig-line" d="M125.0 145.0 L125.0 178.0" stroke-dasharray="2 3"/>
  <path class="fig-line" d="M8.0 178.0 L12.7 176.8 L17.4 175.6 L22.0 174.4 L26.7 173.2 L31.4 172.0 L36.1 170.8 L40.8 169.6 L45.4 168.4 L50.1 167.2 L54.8 166.0 L59.5 164.8 L64.2 163.6 L68.8 162.4 L73.5 161.2 L78.2 160.0 L82.9 158.8 L87.6 157.6 L92.2 156.4 L96.9 155.2 L101.6 154.0 L106.3 152.8 L111.0 151.6 L115.6 150.4 L120.3 149.2 L125.0 148.0 L129.7 146.8 L134.4 145.6 L139.0 144.4 L143.7 143.2 L148.4 142.0 L153.1 140.8 L157.8 139.6 L162.4 138.4 L167.1 137.2 L171.8 136.0 L176.5 134.8 L181.2 133.6 L185.8 132.4 L190.5 131.2 L195.2 130.0 L199.9 128.8 L204.6 127.6 L209.2 126.4 L213.9 125.2 L218.6 124.0 L223.3 122.8 L228.0 121.6 L232.6 120.4 L237.3 119.2 L242.0 118.0"/>
  <path class="fig-line" d="M8.0 168.0 L12.7 168.0 L17.4 167.9 L22.0 167.7 L26.7 167.4 L31.4 167.1 L36.1 166.7 L40.8 166.2 L45.4 165.7 L50.1 165.1 L54.8 164.4 L59.5 163.6 L64.2 162.8 L68.8 161.9 L73.5 160.9 L78.2 159.9 L82.9 158.8 L87.6 157.6 L92.2 156.3 L96.9 155.0 L101.6 153.6 L106.3 152.1 L111.0 150.6 L115.6 149.0 L120.3 147.3 L125.0 145.5 L129.7 143.7 L134.4 141.8 L139.0 139.8 L143.7 137.7 L148.4 135.6 L153.1 133.4 L157.8 131.1 L162.4 128.8 L167.1 126.4 L171.8 123.9 L176.5 121.3 L181.2 118.7 L185.8 116.0 L190.5 113.2 L195.2 110.4 L199.9 107.5 L204.6 104.5 L209.2 101.4 L213.9 98.3 L218.6 95.1 L223.3 91.8 L228.0 88.5 L232.6 85.1 L237.3 81.6 L242.0 78.0"/>
  <path class="fig-line" d="M8.0 171.3 L12.7 170.7 L17.4 170.1 L22.0 169.5 L26.7 168.9 L31.4 168.2 L36.1 167.6 L40.8 166.9 L45.4 166.2 L50.1 165.4 L54.8 164.6 L59.5 163.8 L64.2 162.9 L68.8 162.0 L73.5 161.0 L78.2 159.9 L82.9 158.8 L87.6 157.6 L92.2 156.3 L96.9 155.0 L101.6 153.6 L106.3 152.1 L111.0 150.5 L115.6 148.8 L120.3 147.0 L125.0 145.1 L129.7 143.1 L134.4 141.0 L139.0 138.7 L143.7 136.4 L148.4 133.9 L153.1 131.3 L157.8 128.5 L162.4 125.7 L167.1 122.6 L171.8 119.5 L176.5 116.1 L181.2 112.7 L185.8 109.0 L190.5 105.2 L195.2 101.3 L199.9 97.1 L204.6 92.8 L209.2 88.3 L213.9 83.6 L218.6 78.7 L223.3 73.7 L228.0 68.4 L232.6 62.9 L237.3 57.2 L242.0 51.3"/>
  <path class="gap-curve" d="M8.0 170.6 L12.7 170.2 L17.4 169.7 L22.0 169.2 L26.7 168.6 L31.4 168.1 L36.1 167.5 L40.8 166.8 L45.4 166.1 L50.1 165.4 L54.8 164.6 L59.5 163.8 L64.2 162.9 L68.8 161.9 L73.5 161.0 L78.2 159.9 L82.9 158.8 L87.6 157.6 L92.2 156.3 L96.9 155.0 L101.6 153.6 L106.3 152.1 L111.0 150.5 L115.6 148.8 L120.3 146.9 L125.0 145.0 L129.7 143.0 L134.4 140.8 L139.0 138.5 L143.7 136.1 L148.4 133.5 L153.1 130.7 L157.8 127.8 L162.4 124.7 L167.1 121.4 L171.8 117.9 L176.5 114.2 L181.2 110.3 L185.8 106.1 L190.5 101.6 L195.2 96.9 L199.9 91.9 L204.6 86.6 L209.2 80.9 L213.9 74.9 L218.6 68.5 L223.3 61.8 L228.0 54.6 L232.6 46.9 L237.3 38.8 L242.0 30.2"/>
  <circle class="gap-dot" cx="86.0" cy="158.0" r="3.5"/>
  <text class="fig-note" x="248.0" y="32.2" xml:space="preserve">e<tspan dy="-4">x</tspan></text>
  <text class="fig-note" x="248.0" y="122.0" xml:space="preserve">T<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="248.0" y="82.0" xml:space="preserve">T<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="248.0" y="55.3" xml:space="preserve">T<tspan dy="3">3</tspan></text>
  <text class="fig-note" x="82.7" y="194.0" xml:space="preserve">0</text>
  <text class="fig-note" x="115.1" y="194.0" xml:space="preserve">0.5</text>
  <text class="fig-text" x="12.0" y="220.0" xml:space="preserve">2  the values at 0.5</text>
  <path class="gap-curve" d="M255.4 244.0 L255.4 312.0"/>
  <text class="fig-note" x="239.6" y="240.0" xml:space="preserve">1.6487</text>
  <text class="fig-note" x="12.0" y="262.0" xml:space="preserve">T<tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M44.2 258.0 L255.4 258.0"/>
  <path class="fig-line" d="M44.2 254.0 L44.2 262.0"/>
  <text class="fig-note" x="130.0" y="253.0" xml:space="preserve">0.1487</text>
  <text class="fig-note" x="12.0" y="284.0" xml:space="preserve">T<tspan dy="3">2</tspan></text>
  <path class="gap-hot" d="M221.7 280.0 L255.4 280.0"/>
  <path class="gap-hot" d="M221.7 276.0 L221.7 284.0"/>
  <text class="fig-text" x="169.7" y="284.0" xml:space="preserve">0.0237</text>
  <text class="fig-note" x="12.0" y="306.0" xml:space="preserve">T<tspan dy="3">3</tspan></text>
  <path class="fig-line" d="M251.3 302.0 L255.4 302.0"/>
  <path class="fig-line" d="M251.3 298.0 L251.3 306.0"/>
  <text class="fig-note" x="199.3" y="306.0" xml:space="preserve">0.0029</text>
</svg>
```
