---
title: "[Draft] The Taylor polynomial: a function rebuilt from its derivatives at one point"
date: 2026-12-06
description: "How to build a polynomial that matches a function's value and derivatives at a single point, and why that polynomial is useful near that point."
---

Suppose you need $\sqrt{4.1}$ and you have no calculator. You know $\sqrt{4} = 2$, and 4.1 is close to 4. Can you get a good answer from that one known value and a little calculus?

That question is the starting point for the Taylor polynomial: a polynomial built entirely from the value and [derivatives](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) of a function at a single chosen point, designed to stand in for that function nearby.

## Why a polynomial?

A polynomial is a sum of powers of $x$, each multiplied by a number. It needs only addition, subtraction and multiplication to evaluate. It is easy to differentiate, easy to reason about, and cheap to compute. When a complicated function $f$ is needed only near one point $x_0$, replacing it with a polynomial that behaves like $f$ at $x_0$ is a good trade.

This is a different job from [polynomial regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/), where a polynomial of a chosen degree is fitted to many data points. Here we use no data points at all. Everything comes from $f$ and its derivatives at the single point $x_0$.

## Higher derivatives

You already know $f'(x)$, the [derivative](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) of $f$. The second derivative $f''(x)$ is the derivative of $f'(x)$: the rate at which the slope itself is changing. The third derivative $f'''(x)$ is the derivative of $f''(x)$, and so on.

For the $k$-th derivative we write $f^{(k)}(x)$. The brackets around $k$ mean "differentiated $k$ times", not "raised to the $k$-th power." As edge cases: $f^{(0)} = f$ (no differentiation), $f^{(1)} = f'$, $f^{(2)} = f''$.

One point of notation matters. $f^{(k)}(x_0)$ means: differentiate $k$ times first, then substitute $x = x_0$ into the result. Never the other way around. The same thing is sometimes written with a bar: $f''(x)\big|_{x_0}$ means $f''(x_0)$. If you substitute $x_0$ first, you get a constant, and the derivative of a constant is zero. That is a common mistake and we will see it again in the exercises.

## Degree 1: the tangent line

The simplest polynomial stand-in is a straight line. The [tangent line](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/) to $f$ at $x_0$ passes through the point $(x_0, f(x_0))$ with slope $f'(x_0)$:

$$
T_1(x) = f(x_0) + (x - x_0)\,f'(x_0)
$$

This is the degree-1 Taylor polynomial. Replacing $f$ by its tangent near $x_0$ is called linearisation. It requires only that $f$ has a derivative at $x_0$.

```figure
near
A curve and its tangent at x0. Close to x0 they almost coincide; further away the gap grows.
```

Near $x_0$, the tangent and the curve almost overlap. Further away in this picture, the gap grows because a straight line cannot bend to follow $f$.

Let us try it on $\sqrt{4.1}$. Take $f(x) = \sqrt{x}$ and $x_0 = 4$. Then $f(4) = 2$. The [power rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) gives $f'(x) = \tfrac{1}{2}x^{-1/2}$, so $f'(4) = \tfrac{1}{4}$. The tangent-line estimate is:

$$
\begin{aligned}
T_1(4.1) &= 2 + \frac{0.1}{4} \\
          &= 2.025
\end{aligned}
$$

The true value is 2.024846 (rounded). The error is about 0.00015. That is already useful, but we can do better by allowing the stand-in to bend. For that, we need a higher-degree polynomial.

## The Taylor polynomial formula

The Taylor polynomial of order $n$ of $f$ about $x_0$ is:

$$
\begin{aligned}
T_n(x) &= f(x_0) \\
  &+ \frac{x - x_0}{1!}\,f'(x_0) \\
  &+ \frac{(x - x_0)^2}{2!}\,f''(x_0) \\
  &+ \cdots \\
  &+ \frac{(x - x_0)^n}{n!}\,f^{(n)}(x_0)
\end{aligned}
$$

For $x$ near $x_0$, $f(x) \approx T_n(x)$. In compact notation:

$$
T_n(x) = \sum_{k=0}^{n}
  \frac{(x - x_0)^k}{k!}\,f^{(k)}(x_0)
$$

The $\sum$ means: add up the terms as $k$ runs from 0 to $n$. Each term uses the same index $k$ in three places: the power $(x - x_0)^k$, the factorial $k!$, and the derivative $f^{(k)}(x_0)$.

Here $x_0$ is the **centre**, a fixed number we choose. Pick it where $f$ and its derivatives are easy to compute and close to the $x$ you care about. Some books write $a$ instead of $x_0$. The variable is still $x$.

The requirement is that $f$ can be differentiated $n$ times at $x_0$. No $n$-th derivative, no $T_n$.

A few terms have familiar shapes. $n = 1$ gives a straight line (the tangent). $n = 2$ gives a parabola. $n = 3$ gives a cubic. (More precisely, the degree is at most $n$: it is less than $n$ when $f^{(n)}(x_0) = 0$.)

If you never stop, letting $n$ go to infinity, you get the Taylor series. That is a separate topic.

### Factorials

The factorial $k!$ is the product of the integers from 1 to $k$:

$$
k! = k \cdot (k-1) \cdots 2 \cdot 1
$$

The first values: $0! = 1$ (by definition), $1! = 1$, $2! = 2$, $3! = 6$, $4! = 24$, $5! = 120$, $6! = 720$.

### The pattern, term by term

| $k$ | $k!$ | Term |
|-----|------|------|
| 0 | 1 | $f(x_0)$ |
| 1 | 1 | $(x - x_0)\,f'(x_0)$ |
| 2 | 2 | $\frac{(x-x_0)^2}{2}\,f''(x_0)$ |
| 3 | 6 | $\frac{(x-x_0)^3}{6}\,f'''(x_0)$ |

For $k = 0$, the convention is $(x - x_0)^0 = 1$ for every $x$, including $x = x_0$.

## Why the factorial is there

The whole point of $T_n$ is to match $f$ in its value and its first $n$ derivatives at $x_0$:

$$
\begin{aligned}
T_n^{(k)}(x_0) &= f^{(k)}(x_0) \\
\text{for } k &= 0, 1, \ldots, n
\end{aligned}
$$

The factorial makes that happen. Here is why.

Take the piece $(x - x_0)^k$ and differentiate it repeatedly. The shifting by $x_0$ does not affect slopes (shifting a graph sideways does not change its shape), so the [power rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) works as usual. For $k = 3$:

$$
\begin{aligned}
(x - x_0)^3 &\to 3(x - x_0)^2 \\
&\to 6(x - x_0) \\
&\to 6
\end{aligned}
$$

```figure
factorial
The piece (x minus x0) cubed differentiated three times. Each step brings the power down by one. At x0 the first three forms are 0 and the last is 6, which is 3 factorial.
```

At $x = x_0$, every derivative of $(x - x_0)^3$ is zero except the third, which is $3! = 6$. In general, the $k$-th derivative of $(x - x_0)^k$ at $x_0$ is $k!$, and all its other derivatives at $x_0$, lower and higher, are zero.

Dividing by $k!$ turns that $k!$ into 1. Multiplying by $f^{(k)}(x_0)$ then makes the $k$-th derivative of that term equal to $f^{(k)}(x_0)$ at $x_0$. Every other term contributes zero at $x_0$ for that derivative order. That is how the matching works.

Without the $2!$ in the $k = 2$ term, for example, the second derivative of $T_n$ at $x_0$ would be $2\,f''(x_0)$: twice the correct value.

## Worked example: $T_6$ of $x^4$ at $x_0 = 1$

We want $x^4$ written in powers of $(x - 1)$. We ask for order $n = 6$, so we need derivatives up to the sixth.

Before reading the table below, try it yourself: differentiate $x^4$ repeatedly using the [power rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/), and evaluate each derivative at $x = 1$.

| $k$ | $f^{(k)}(x)$ | $f^{(k)}(1)$ |
|-----|---------------|---------------|
| 0 | $x^4$ | 1 |
| 1 | $4x^3$ | 4 |
| 2 | $12x^2$ | 12 |
| 3 | $24x$ | 24 |
| 4 | $24$ | 24 |
| 5 | $0$ | 0 |
| 6 | $0$ | 0 |

Each row after the first comes from the power rule applied to the row above. The derivative of $24x$ is $24 \cdot 1 \cdot x^0 = 24$, a [constant, whose derivative is zero](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/).

A common question: how does $f'(1) = 4$ and $f''(1) = 12$? You substitute $x = 1$ into the derivative formula, not into the original function. So $f'(1) = 4 \cdot 1^3 = 4$, and $f''(1) = 12 \cdot 1^2 = 12$. These are not the same as "the derivative of the number $f(1) = 1$", which would be zero.

Now divide each $f^{(k)}(1)$ by $k!$ and multiply by $(x - 1)^k$:

$$
\begin{aligned}
T_6(x) &= 1
  + 4(x-1) \\
  &+ \tfrac{12}{2}(x-1)^2 \\
  &+ \tfrac{24}{6}(x-1)^3 \\
  &+ \tfrac{24}{24}(x-1)^4 \\
  &+ 0 + 0
\end{aligned}
$$

Simplifying the coefficients:

$$
\begin{aligned}
T_6(x) &= 1 + 4(x-1) \\
  &+ 6(x-1)^2 \\
  &+ 4(x-1)^3 \\
  &+ (x-1)^4
\end{aligned}
$$

The terms for $k = 5$ and $k = 6$ are zero because the fifth and sixth derivatives of $x^4$ are zero. So $T_4$, $T_5$, and $T_6$ are all the same polynomial. We asked for order 6, but the degree is only 4.

**Quick check.** At $x = 2$: $1 + 4 + 6 + 4 + 1 = 16 = 2^4$. At $x = 0$: $1 - 4 + 6 - 4 + 1 = 0 = 0^4$. Both correct.

**A shortcut for polynomials.** Set $u = x - 1$, so $x = 1 + u$. Then $x^4 = (1 + u)^4$, which you can expand using the binomial coefficients 1, 4, 6, 4, 1. This gives the same result without computing any derivatives. The shortcut works for polynomials; for other functions, derivatives are the way.

### Opening the brackets

To confirm that $T_6(x)$ really is $x^4$, expand each term and collect like powers of $x$:

$$
\begin{aligned}
4(x-1) &= 4x - 4 \\
6(x-1)^2 &= 6x^2 - 12x + 6 \\
4(x-1)^3 &= 4x^3 - 12x^2 \\
  &\quad + 12x - 4 \\
(x-1)^4 &= x^4 - 4x^3 + 6x^2 \\
  &\quad - 4x + 1
\end{aligned}
$$

(The cubic expansion uses $(a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3$.)

```figure
cancel
Each term expanded into powers of x. Every column of coefficients adds to zero except the x-to-the-fourth column, which adds to 1.
```

The constant terms add to $1 - 4 + 6 - 4 + 1 = 0$. The $x$ terms: $4 - 12 + 12 - 4 = 0$. The $x^2$ terms: $6 - 12 + 6 = 0$. The $x^3$ terms: $4 - 4 = 0$. All that remains is $x^4$. The Taylor polynomial is $x^4$ for every $x$, not only near $x_0 = 1$.

## When the Taylor polynomial equals the function

If $f$ is a polynomial of degree $d$, and $n \geq d$, then $T_n(x) = f(x)$ for every $x$, regardless of which centre $x_0$ you choose. This is because all derivatives of $f$ past the $d$-th are zero, so no terms are missing. The difference $f - T_n$ is a polynomial of degree at most $n$ whose value and first $n$ derivatives at $x_0$ are all zero. Written in powers of $(x - x_0)$, every coefficient is one of those derivatives divided by $k!$, so every coefficient is zero, and $f - T_n = 0$.

If $f$ is a polynomial of degree $d$ and $n < d$, then $T_n$ is only an approximation. It may happen to equal $f$ at isolated points besides $x_0$, but it is not equal to $f$ as a whole.

For functions like $\sqrt{x}$ (with $x > 0$), $\sin x$, or $e^x$, no Taylor polynomial of any finite order equals the function on an interval. Every $T_n$ is an approximation.

## The approximate case: $T_3$ of $x^4$ at $x_0 = 1$

Dropping the $k = 4$ term from the result above gives:

$$
\begin{aligned}
T_3(x) &= 1 + 4(x-1) \\
  &+ 6(x-1)^2 \\
  &+ 4(x-1)^3
\end{aligned}
$$

The error is exactly the term we left out:

$$
x^4 - T_3(x) = (x - 1)^4
$$

| $x$ | $x^4$ | $T_3(x)$ | Error |
|-----|-------|-----------|-------|
| 1 | 1 | 1 | 0 |
| 1.1 | 1.4641 | 1.464 | 0.0001 |
| 1.5 | 5.0625 | 5 | 0.0625 |
| 2 | 16 | 15 | 1 |
| 3 | 81 | 65 | 16 |

Near $x_0 = 1$ the error is tiny, because a number smaller than 1 in absolute value shrinks when raised to the fourth power. Far from $x_0$ it grows, because a number larger than 1 in absolute value grows when raised to the fourth power.

In this example each additional order, up to 4, buys accuracy near $x_0$. At $x = 1.1$ (true value 1.4641): $T_0 = 1$, $T_1 = 1.4$, $T_2 = 1.46$, $T_3 = 1.464$, $T_4 = 1.4641$.

```figure
degrees
Four panels showing x to the fourth and its Taylor polynomials of orders 1 through 4 at x0 equals 1 (blue). A bar under each panel shows the stretch around 1 where the polynomial stays within 0.1 of the curve: n equals 1 from 0.87 to 1.12, n equals 2 from 0.70 to 1.28, n equals 3 from 0.44 to 1.56, and n equals 4 everywhere.
```

The bars widen with each order: for this function at this centre, each step captures a larger stretch of the curve. That is not a universal rule for every function far from $x_0$. What is true in general is this: when $f$ has $n$ derivatives at $x_0$, the error $f(x) - T_n(x)$ shrinks faster than $(x - x_0)^n$ as $x$ approaches $x_0$. This is a statement about behaviour near $x_0$ only, not about what happens far away.

## Back to $\sqrt{4.1}$

Now we can improve the tangent-line estimate with a second-order polynomial. Take $f(x) = \sqrt{x} = x^{1/2}$ with $x > 0$ and $x_0 = 4$.

The derivatives, using the [power rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) each time:

$$
\begin{aligned}
f'(x) &= \tfrac{1}{2}\,x^{-1/2} \\
f''(x) &= -\tfrac{1}{4}\,x^{-3/2}
\end{aligned}
$$

Evaluating at $x_0 = 4$: $f(4) = 2$, $f'(4) = \tfrac{1}{4}$, and $f''(4) = -\tfrac{1}{4} \cdot \tfrac{1}{8} = -\tfrac{1}{32}$.

The second-order Taylor polynomial is:

$$
\begin{aligned}
T_2(x) &= 2 + \frac{x - 4}{4} \\
  &- \frac{(x - 4)^2}{64}
\end{aligned}
$$

At $x = 4.1$:

$$
\begin{aligned}
T_2(4.1) &= 2 + 0.025 \\
  &- 0.00015625 \\
  &= 2.02484375
\end{aligned}
$$

The true value is 2.02484567 (rounded). The error is about 0.000002, roughly 80 times smaller than the tangent-line error of 0.00015. The bending term made a real difference.

Further from the centre, both approximations break down. At $x = 9$ (true value $\sqrt{9} = 3$): $T_1(9) = 3.25$ and $T_2(9) = 2.859375$. Neither is close. The centre matters: if you need $\sqrt{9.2}$, you would centre at $x_0 = 9$, not 4.

## The choice of centre

The centre $x_0$ can change what the Taylor polynomial looks like, even for the same function and the same order. Take $x^4$ at $x_0 = 0$: the derivatives at zero are $f(0) = 0$, $f'(0) = 0$, $f''(0) = 0$, $f'''(0) = 0$, $f^{(4)}(0) = 24$. So $T_1$, $T_2$, and $T_3$ are all the flat line $y = 0$, telling you nothing about the shape of $x^4$. Only at $T_4$ does the full function appear at once. At $x_0 = 1$, the same function produced the informative cubic $T_3 = 4x^3 - 6x^2 + 4x - 1$.

## Where machine learning uses this

[Gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) is built on $T_1$. At each step, it treats the cost function near the current point as its [tangent line](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/). A step of learning rate $\eta$ moves from $x_0$ to $x_0 - \eta\,f'(x_0)$. The tangent predicts that $f$ changes by $-\eta\,(f'(x_0))^2$, which is never positive when $\eta > 0$, so the step looks like an improvement unless the slope is already zero. But the prediction can only be trusted for small steps, since $T_1$ is only good near $x_0$. That is why a learning rate that is too large can make gradient descent overshoot.

This habit of keeping the first few terms of a sum and dropping the rest appears elsewhere too. [Low-rank approximation of a matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/05-low-rank-approximation-and-the-spectral-norm/) does the same thing: a matrix is written as a sum of rank-1 pieces, and you keep only the first few. In both cases, the first few pieces stand in for the whole, and the pieces left out are the error.

## Symbols

| Symbol | Meaning |
|--------|---------|
| $x_0$ | The centre (fixed) |
| $x$ | The variable |
| $n$ | Order: where the sum stops |
| $k$ | Term index, from 0 to $n$ |
| $f^{(k)}$ | $k$-th derivative of $f$ |
| $k!$ | Factorial of $k$ |
| $T_n$ | Taylor polynomial of order $n$ |
| $d$ | Degree of $f$ (when $f$ is a polynomial) |
| $u$ | Shorthand for $x - 1$ |
| $\eta$ | Learning rate |

## What to remember

The Taylor polynomial $T_n$ rebuilds a function from its value and first $n$ derivatives at a single point $x_0$. Each term pairs a power $(x - x_0)^k$ with the $k$-th derivative, divided by $k!$ so the derivatives match. For a polynomial of degree $d$ with $n \geq d$, the result is exact. For everything else, it is an approximation for $x$ near $x_0$: the error shrinks faster than $(x - x_0)^n$ as $x$ approaches $x_0$. That says nothing about what happens far away.

## Test yourself

1. Write $T_2$ of $f(x) = x^3$ at $x_0 = 2$. Evaluate it at $x = 2.1$ and find the error.
2. What are $T_3$ and $T_{10}$ of $x^3$ at $x_0 = 2$? You should not need to compute $T_{10}$ from scratch.
3. Why is the $k = 2$ term divided by $2!$?
4. Someone substitutes $x = 1$ into $x^4$ first, gets 1, differentiates the result, and says $f'(1) = 0$. What went wrong?
5. Estimate $\sqrt{9.2}$ with $T_1$. Which $x_0$ should you use?
6. Exact or approximate: $T_4$ of $x^5 - x$ at $x_0 = 1$; $T_5$ of $x^5 - x$ at $x_0 = 1$; $T_5$ of $e^x$ at $x_0 = 0$?
7. Sketch $x^4$ near $x = 1$ together with $T_1$ and $T_2$. What do all three share at $x = 1$?

> **Answers.**
>
> 1. $f(2) = 8$, $f'(2) = 12$, $f''(2) = 12$. So $T_2(x)$ is $8 + 12(x - 2) + 6(x - 2)^2$. At $x = 2.1$: $8 + 1.2 + 0.06 = 9.26$. The true value is $2.1^3 = 9.261$. The error is $0.001 = (0.1)^3$, exactly the term left out.
>
> 2. $T_3$ is $T_2$ from question 1 plus one more term, $(x-2)^3$, the error found there. So $T_3 = x^3$. Since $x^3$ has degree 3, all derivatives past the third are zero, so $T_{10} = T_3 = x^3$.
>
> 3. Because $(x - x_0)^2$ differentiated twice gives 2, not 1. Dividing by $2! = 2$ makes the second derivative of $T_n$ at $x_0$ equal to $f''(x_0)$ instead of $2\,f''(x_0)$.
>
> 4. They substituted before differentiating. The correct procedure: differentiate $x^4$ to get $4x^3$, then set $x = 1$ to get $f'(1) = 4$.
>
> 5. Use $x_0 = 9$, since $\sqrt{9} = 3$ is known and 9.2 is close to 9. Then $f'(9) = \tfrac{1}{2 \cdot 3} = \tfrac{1}{6}$. So $T_1(9.2) = 3 + \tfrac{0.2}{6} \approx 3.0333$. The true value is 3.0332 (both rounded).
>
> 6. Approximate (order 4 is below degree 5). Exact (order 5 matches the degree). Approximate ($e^x$ is not a polynomial, so no finite $T_n$ equals it on an interval).
>
> 7. All three share the value 1 and the slope 4 at $x = 1$. The curve $x^4$ and $T_2$ also share the second derivative 12 there; $T_1$ has second derivative 0 because it is a straight line.

## Figures

```html figure=near
<svg viewBox="0 0 300 200" role="img" aria-label="A curve f(x) and its tangent at x0. Beside x0 the tangent and the curve almost coincide. Further away the gap between them grows.">
  <style>.near-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .near-line { fill: none; stroke: var(--accent); stroke-width: 2; } .near-dot { fill: var(--fg); }</style>
  <path class="fig-line" d="M10.0 176.0 L290.0 176.0"/>
  <path class="near-curve" d="M20.0 107.0 L25.0 103.3 L29.9 99.7 L34.9 96.1 L39.8 92.5 L44.8 89.1 L49.8 85.8 L54.7 82.6 L59.7 79.5 L64.6 76.7 L69.6 74.0 L74.6 71.5 L79.5 69.3 L84.5 67.3 L89.4 65.6 L94.4 64.1 L99.4 62.9 L104.3 62.0 L109.3 61.4 L114.2 61.1 L119.2 61.0 L124.2 61.3 L129.1 61.8 L134.1 62.7 L139.0 63.8 L144.0 65.2 L149.0 66.8 L153.9 68.8 L158.9 70.9 L163.8 73.3 L168.8 75.9 L173.8 78.7 L178.7 81.7 L183.7 84.9 L188.6 88.2 L193.6 91.6 L198.6 95.1 L203.5 98.7 L208.5 102.3 L213.4 106.0 L218.4 109.7 L223.4 113.3 L228.3 117.0 L233.3 120.5 L238.2 124.0 L243.2 127.4 L248.2 130.6 L253.1 133.7 L258.1 136.6 L263.0 139.3 L268.0 141.8 L273.0 144.1"/>
  <path class="near-line" d="M13.8 99.6 L165.7 29.5"/>
  <path class="fig-line" d="M75.8 71.0 L75.8 176.0" stroke-dasharray="2 3"/>
  <path class="fig-line" d="M150.2 39.7 L150.2 65.3"/>
  <path class="fig-line" d="M146.2 39.7 L154.2 39.7"/>
  <path class="fig-line" d="M146.2 65.3 L154.2 65.3"/>
  <circle class="near-dot" cx="75.8" cy="71.0" r="4"/>
  <text class="fig-note" x="69.2" y="191.0" xml:space="preserve">x<tspan dy="3">0</tspan></text>
  <text class="fig-text" x="160.2" y="56.0" xml:space="preserve">gap grows</text>
  <text class="fig-text" x="171.7" y="33.5" xml:space="preserve">T<tspan dy="3">1</tspan><tspan dy="-3">, tangent</tspan></text>
  <text class="fig-note" x="206.0" y="96.0" xml:space="preserve">f(x)</text>
  <text class="fig-note" x="10.0" y="34.0" xml:space="preserve">almost no gap</text>
  <path class="fig-line" d="M58.0 40.0 L72.8 64.0"/>
</svg>
```

```html figure=factorial
<svg viewBox="0 0 300 232" role="img" aria-label="The piece (x minus x0) cubed differentiated three times: 3 times (x minus x0) squared, then 6 times (x minus x0), then 6. At x0 the first three are 0 and the last is 6, which is 3 factorial.">
  <text class="fig-note" x="45.3" y="16.0" xml:space="preserve">the piece</text>
  <text class="fig-note" x="190.5" y="16.0" xml:space="preserve">its value at x<tspan dy="3">0</tspan></text>
  <defs><marker id="factorial-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <rect class="fig-box" x="15" y="26" width="120" height="28" rx="3"/>
  <text class="fig-note" x="45.3" y="44.0" xml:space="preserve">(x − x<tspan dy="3">0</tspan><tspan dy="-3">)</tspan><tspan dy="-4">3</tspan></text>
  <text class="fig-note" x="236.7" y="44.0" xml:space="preserve">0</text>
  <path class="fig-line" d="M75 54 V82" marker-end="url(#factorial-tip)"/>
  <text class="fig-note" x="84.0" y="72.0" xml:space="preserve">power 3 comes down</text>
  <rect class="fig-box" x="15" y="82" width="120" height="28" rx="3"/>
  <text class="fig-note" x="42.0" y="100.0" xml:space="preserve">3(x − x<tspan dy="3">0</tspan><tspan dy="-3">)</tspan><tspan dy="-4">2</tspan></text>
  <text class="fig-note" x="236.7" y="100.0" xml:space="preserve">0</text>
  <path class="fig-line" d="M75 110 V138" marker-end="url(#factorial-tip)"/>
  <text class="fig-note" x="84.0" y="128.0" xml:space="preserve">power 2 comes down</text>
  <rect class="fig-box" x="15" y="138" width="120" height="28" rx="3"/>
  <text class="fig-note" x="45.3" y="156.0" xml:space="preserve">6(x − x<tspan dy="3">0</tspan><tspan dy="-3">)</tspan></text>
  <text class="fig-note" x="236.7" y="156.0" xml:space="preserve">0</text>
  <path class="fig-line" d="M75 166 V194" marker-end="url(#factorial-tip)"/>
  <text class="fig-note" x="84.0" y="184.0" xml:space="preserve">power 1 comes down</text>
  <rect class="fig-box fig-focus" x="15" y="194" width="120" height="28" rx="3"/>
  <text class="fig-text" x="71.7" y="212.0" xml:space="preserve">6</text>
  <text class="fig-text" x="236.7" y="212.0" xml:space="preserve">6</text>
</svg>
```

```html figure=degrees
<svg viewBox="0 0 300 350" role="img" aria-label="Four panels of x to the power 4 with its Taylor polynomials at x0 = 1. The line stays within 0.1 of the curve from 0.87 to 1.12, the parabola from 0.70 to 1.28, the cubic from 0.44 to 1.56, and the polynomial of degree 4 is the curve itself.">
  <style>.degrees-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .degrees-poly { fill: none; stroke: var(--accent); stroke-width: 2; } .degrees-dot { fill: var(--fg); }</style>
  <text class="fig-note" x="12.0" y="15.0" xml:space="preserve">n = 1, line</text>
  <path class="fig-line" d="M12.0 112.4 L137.4 112.4"/>
  <path class="degrees-curve" d="M12.0 112.4 L14.9 112.4 L17.8 112.4 L20.7 112.4 L23.6 112.4 L26.5 112.4 L29.4 112.4 L32.3 112.3 L35.2 112.3 L38.1 112.2 L41.0 112.1 L43.9 111.9 L46.8 111.7 L49.7 111.4 L52.5 111.1 L55.4 110.7 L58.3 110.2 L61.2 109.6 L64.1 108.9 L67.0 108.0 L69.9 107.0 L72.8 105.8 L75.7 104.5 L78.6 103.0 L81.5 101.2 L84.4 99.2 L87.3 97.0 L90.2 94.5 L93.1 91.7 L96.0 88.5 L98.9 85.1 L101.8 81.2 L104.7 77.0 L107.6 72.4 L110.5 67.3 L113.4 61.8 L116.3 55.7 L119.2 49.1 L122.1 42.0 L125.0 34.3 L127.9 26.0"/>
  <path class="degrees-poly" d="M38.6 138.0 L137.4 54.8"/>
  <circle class="degrees-dot" cx="88.0" cy="96.4" r="3.5"/>
  <path class="degrees-poly" d="M77.7 146.0 L97.4 146.0"/>
  <path class="degrees-poly" d="M77.7 142.0 L77.7 150.0"/>
  <path class="degrees-poly" d="M97.4 142.0 L97.4 150.0"/>
  <text class="fig-text" x="35.1" y="163.0" xml:space="preserve">0.87 to 1.12</text>
  <text class="fig-note" x="162.0" y="15.0" xml:space="preserve">n = 2, parabola</text>
  <path class="fig-line" d="M162.0 112.4 L287.4 112.4"/>
  <path class="degrees-curve" d="M162.0 112.4 L164.9 112.4 L167.8 112.4 L170.7 112.4 L173.6 112.4 L176.5 112.4 L179.4 112.4 L182.3 112.3 L185.2 112.3 L188.1 112.2 L191.0 112.1 L193.9 111.9 L196.8 111.7 L199.7 111.4 L202.5 111.1 L205.4 110.7 L208.3 110.2 L211.2 109.6 L214.1 108.9 L217.0 108.0 L219.9 107.0 L222.8 105.8 L225.7 104.5 L228.6 103.0 L231.5 101.2 L234.4 99.2 L237.3 97.0 L240.2 94.5 L243.1 91.7 L246.0 88.5 L248.9 85.1 L251.8 81.2 L254.7 77.0 L257.6 72.4 L260.5 67.3 L263.4 61.8 L266.3 55.7 L269.2 49.1 L272.1 42.0 L275.0 34.3 L277.9 26.0"/>
  <path class="degrees-poly" d="M162.0 64.4 L164.5 68.5 L167.0 72.4 L169.5 76.1 L172.0 79.6 L174.5 82.9 L177.0 86.0 L179.6 88.8 L182.1 91.5 L184.6 93.9 L187.1 96.2 L189.6 98.2 L192.1 100.0 L194.6 101.6 L197.1 103.0 L199.6 104.2 L202.1 105.2 L204.6 106.0 L207.1 106.6 L209.7 106.9 L212.2 107.1 L214.7 107.0 L217.2 106.7 L219.7 106.2 L222.2 105.6 L224.7 104.7 L227.2 103.6 L229.7 102.2 L232.2 100.7 L234.7 99.0 L237.2 97.0 L239.7 94.9 L242.3 92.5 L244.8 89.9 L247.3 87.2 L249.8 84.2 L252.3 81.0 L254.8 77.6 L257.3 74.0 L259.8 70.1 L262.3 66.1 L264.8 61.8 L267.3 57.4 L269.8 52.7 L272.4 47.9 L274.9 42.8 L277.4 37.5 L279.9 32.0 L282.4 26.3 L282.4 26.3"/>
  <circle class="degrees-dot" cx="238.0" cy="96.4" r="3.5"/>
  <path class="degrees-poly" d="M215.2 146.0 L259.7 146.0"/>
  <path class="degrees-poly" d="M215.2 142.0 L215.2 150.0"/>
  <path class="degrees-poly" d="M259.7 142.0 L259.7 150.0"/>
  <text class="fig-text" x="185.1" y="163.0" xml:space="preserve">0.70 to 1.28</text>
  <text class="fig-note" x="12.0" y="197.0" xml:space="preserve">n = 3, cubic</text>
  <path class="fig-line" d="M12.0 294.4 L137.4 294.4"/>
  <path class="degrees-curve" d="M12.0 294.4 L14.9 294.4 L17.8 294.4 L20.7 294.4 L23.6 294.4 L26.5 294.4 L29.4 294.4 L32.3 294.3 L35.2 294.3 L38.1 294.2 L41.0 294.1 L43.9 293.9 L46.8 293.7 L49.7 293.4 L52.5 293.1 L55.4 292.7 L58.3 292.2 L61.2 291.6 L64.1 290.9 L67.0 290.0 L69.9 289.0 L72.8 287.8 L75.7 286.5 L78.6 285.0 L81.5 283.2 L84.4 281.2 L87.3 279.0 L90.2 276.5 L93.1 273.7 L96.0 270.5 L98.9 267.1 L101.8 263.2 L104.7 259.0 L107.6 254.4 L110.5 249.3 L113.4 243.8 L116.3 237.7 L119.2 231.1 L122.1 224.0 L125.0 216.3 L127.9 208.0"/>
  <path class="degrees-poly" d="M12.0 310.4 L14.5 308.4 L17.0 306.6 L19.5 304.9 L22.0 303.5 L24.5 302.2 L27.0 301.0 L29.6 299.9 L32.1 299.0 L34.6 298.2 L37.1 297.4 L39.6 296.8 L42.1 296.1 L44.6 295.6 L47.1 295.0 L49.6 294.5 L52.1 294.0 L54.6 293.4 L57.1 292.8 L59.7 292.2 L62.2 291.6 L64.7 290.9 L67.2 290.0 L69.7 289.1 L72.2 288.1 L74.7 287.0 L77.2 285.7 L79.7 284.3 L82.2 282.7 L84.7 281.0 L87.2 279.0 L89.7 276.9 L92.3 274.5 L94.8 271.9 L97.3 269.0 L99.8 265.9 L102.3 262.5 L104.8 258.9 L107.3 254.9 L109.8 250.6 L112.3 246.0 L114.8 241.0 L117.3 235.7 L119.8 230.0 L122.4 223.9 L124.9 217.5 L127.4 210.6 L128.0 208.8"/>
  <circle class="degrees-dot" cx="88.0" cy="278.4" r="3.5"/>
  <path class="degrees-poly" d="M45.3 328.0 L130.7 328.0"/>
  <path class="degrees-poly" d="M45.3 324.0 L45.3 332.0"/>
  <path class="degrees-poly" d="M130.7 324.0 L130.7 332.0"/>
  <text class="fig-text" x="35.1" y="345.0" xml:space="preserve">0.44 to 1.56</text>
  <text class="fig-note" x="162.0" y="197.0" xml:space="preserve">n = 4, exact</text>
  <path class="fig-line" d="M162.0 294.4 L287.4 294.4"/>
  <path class="degrees-curve" d="M162.0 294.4 L164.9 294.4 L167.8 294.4 L170.7 294.4 L173.6 294.4 L176.5 294.4 L179.4 294.4 L182.3 294.3 L185.2 294.3 L188.1 294.2 L191.0 294.1 L193.9 293.9 L196.8 293.7 L199.7 293.4 L202.5 293.1 L205.4 292.7 L208.3 292.2 L211.2 291.6 L214.1 290.9 L217.0 290.0 L219.9 289.0 L222.8 287.8 L225.7 286.5 L228.6 285.0 L231.5 283.2 L234.4 281.2 L237.3 279.0 L240.2 276.5 L243.1 273.7 L246.0 270.5 L248.9 267.1 L251.8 263.2 L254.7 259.0 L257.6 254.4 L260.5 249.3 L263.4 243.8 L266.3 237.7 L269.2 231.1 L272.1 224.0 L275.0 216.3 L277.9 208.0"/>
  <path class="degrees-poly" d="M162.0 294.4 L164.5 294.4 L167.0 294.4 L169.5 294.4 L172.0 294.4 L174.5 294.4 L177.0 294.4 L179.6 294.4 L182.1 294.3 L184.6 294.3 L187.1 294.2 L189.6 294.1 L192.1 294.0 L194.6 293.9 L197.1 293.7 L199.6 293.4 L202.1 293.2 L204.6 292.8 L207.1 292.4 L209.7 291.9 L212.2 291.4 L214.7 290.7 L217.2 290.0 L219.7 289.1 L222.2 288.1 L224.7 287.0 L227.2 285.7 L229.7 284.3 L232.2 282.7 L234.7 281.0 L237.2 279.0 L239.7 276.9 L242.3 274.5 L244.8 271.9 L247.3 269.0 L249.8 265.9 L252.3 262.5 L254.8 258.8 L257.3 254.8 L259.8 250.5 L262.3 245.8 L264.8 240.8 L267.3 235.4 L269.8 229.5 L272.4 223.3 L274.9 216.6 L277.4 209.4 L277.7 208.5" stroke-dasharray="6 4"/>
  <circle class="degrees-dot" cx="238.0" cy="278.4" r="3.5"/>
  <path class="degrees-poly" d="M162.0 328.0 L287.4 328.0"/>
  <text class="fig-text" x="201.6" y="345.0" xml:space="preserve">every x</text>
</svg>
```

```html figure=cancel
<svg viewBox="0 0 300 198" role="img" aria-label="The five terms of the Taylor polynomial opened out, one row each, with their coefficients in columns for the number, x, x squared, x cubed and x to the power 4. The columns add to 0, 0, 0, 0 and 1.">
  <style>.cancel-ring { fill: none; stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-note" x="92.2" y="16.0" xml:space="preserve">number</text>
  <text class="fig-note" x="149.7" y="16.0" xml:space="preserve">x</text>
  <text class="fig-note" x="187.4" y="16.0" xml:space="preserve">x<tspan dy="-4">2</tspan></text>
  <text class="fig-note" x="228.4" y="16.0" xml:space="preserve">x<tspan dy="-4">3</tspan></text>
  <text class="fig-note" x="269.4" y="16.0" xml:space="preserve">x<tspan dy="-4">4</tspan></text>
  <path class="fig-line" d="M8.0 24.0 L292.0 24.0"/>
  <text class="fig-note" x="8.0" y="44.0" xml:space="preserve">1</text>
  <text class="fig-note" x="108.7" y="44.0" xml:space="preserve">1</text>
  <text class="fig-note" x="8.0" y="70.0" xml:space="preserve">4(x − 1)</text>
  <text class="fig-note" x="105.4" y="70.0" xml:space="preserve">−4</text>
  <text class="fig-note" x="149.7" y="70.0" xml:space="preserve">4</text>
  <text class="fig-note" x="8.0" y="96.0" xml:space="preserve">6(x − 1)<tspan dy="-4">2</tspan></text>
  <text class="fig-note" x="108.7" y="96.0" xml:space="preserve">6</text>
  <text class="fig-note" x="143.1" y="96.0" xml:space="preserve">−12</text>
  <text class="fig-note" x="190.7" y="96.0" xml:space="preserve">6</text>
  <text class="fig-note" x="8.0" y="122.0" xml:space="preserve">4(x − 1)<tspan dy="-4">3</tspan></text>
  <text class="fig-note" x="105.4" y="122.0" xml:space="preserve">−4</text>
  <text class="fig-note" x="146.4" y="122.0" xml:space="preserve">12</text>
  <text class="fig-note" x="184.1" y="122.0" xml:space="preserve">−12</text>
  <text class="fig-note" x="231.7" y="122.0" xml:space="preserve">4</text>
  <text class="fig-note" x="8.0" y="148.0" xml:space="preserve">(x − 1)<tspan dy="-4">4</tspan></text>
  <text class="fig-note" x="108.7" y="148.0" xml:space="preserve">1</text>
  <text class="fig-note" x="146.4" y="148.0" xml:space="preserve">−4</text>
  <text class="fig-note" x="190.7" y="148.0" xml:space="preserve">6</text>
  <text class="fig-note" x="228.4" y="148.0" xml:space="preserve">−4</text>
  <text class="fig-note" x="272.7" y="148.0" xml:space="preserve">1</text>
  <text class="fig-text" x="8.0" y="182.0" xml:space="preserve">sum</text>
  <text class="fig-text" x="108.7" y="182.0" xml:space="preserve">0</text>
  <text class="fig-text" x="149.7" y="182.0" xml:space="preserve">0</text>
  <text class="fig-text" x="190.7" y="182.0" xml:space="preserve">0</text>
  <text class="fig-text" x="231.7" y="182.0" xml:space="preserve">0</text>
  <text class="fig-text" x="272.7" y="182.0" xml:space="preserve">1</text>
  <path class="fig-line" d="M8.0 158.0 L292.0 158.0"/>
  <rect class="cancel-ring" x="262" y="166" width="28" height="22" rx="3"/>
</svg>
```
