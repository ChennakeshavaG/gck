---
title: "[Draft] The Taylor series, the Maclaurin series, and sin x + cos x"
date: 2026-12-06
description: "What happens when a Taylor polynomial never stops: the Taylor series, its special case at zero, and a full worked example."
---

## From polynomial to series

The [Taylor polynomial](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/02-the-taylor-polynomial/) $T_n(x)$ approximates a function $f$ near a chosen centre $x_0$, using derivatives up to the $n$-th:

$$
T_n(x) = \sum_{k=0}^{n}
  \frac{(x - x_0)^k}{k!}
  \, f^{(k)}(x_0)
$$

Recall that $f^{(k)}$ is the [k-th derivative](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/), $k!$ is [the factorial](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/02-the-taylor-polynomial/), and [the order n](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/02-the-taylor-polynomial/) tells you where the sum stops.

When $f$ is a polynomial of degree $d$, its derivatives past the $d$-th are all zero. That means every $T_n$ with $n \ge d$ is exactly $f$. For instance, $T_6$ of $x^4$ uses six derivatives, but from the fifth onward they contribute nothing: you get $x^4$ back.

Functions like $\sin x$, $\cos x$ and $e^x$ are different. Their [derivatives](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) cycle or repeat without ever becoming zero for good. No single $T_n$ is equal to any of them on a whole interval. So a natural question arises: what if the sum never stops?

That question splits into two smaller ones. First, how do you find infinitely many derivatives? The answer is to find a pattern so that you can write them all down at once. Second, does a sum that never ends still have a value? That is the question of convergence.

## The Taylor series

Replace the upper limit $n$ with $\infty$ and you have the Taylor series:

$$
T_\infty(x) = \sum_{k=0}^{\infty}
  \frac{(x - x_0)^k}{k!}
  \, f^{(k)}(x_0)
$$

The terms are the same as in $T_n$, but there is no last term. The $\infty$ on top of the sum means $k$ runs through $0, 1, 2, \ldots$ without end. Writing this down requires that $f$ has derivatives of every order at $x_0$, whereas $T_n$ needed only the first $n$.

What does it mean for an endless sum to have a value? Pick a fixed $x$ and work out $T_0(x)$, $T_1(x)$, $T_2(x)$, and so on. If these numbers settle towards one number, the series **converges** at that $x$ and that number is its value. If they do not settle, the series **diverges** at that $x$ and has no value there.

For a polynomial $f$, the terms past the degree are all zero, so the series is really a finite sum, which trivially converges.

## The Maclaurin series

The Maclaurin series is simply the Taylor series with $x_0 = 0$:

$$
\begin{aligned}
T_\infty(x)
&= \sum_{k=0}^{\infty}
   \frac{x^k}{k!}\, f^{(k)}(0) \\
&= f(0) + x\,f'(0) \\
&\quad + \frac{x^2}{2!}\,f''(0) \\
&\quad + \frac{x^3}{3!}\,f'''(0)
   + \cdots
\end{aligned}
$$

It is a special case, not a different method. Because $x - 0 = x$, every term is a plain power of $x$ instead of a power of $(x - x_0)$.

It requires that $f$ has derivatives of every order at $0$. Functions like $\ln x$ and $1/x$ are not even defined at $0$, so they have no Maclaurin series. (A Taylor series about another centre, such as $x_0 = 1$, is still possible for them.)

Zero is a convenient centre because common values there are simple: $\sin 0 = 0$, $\cos 0 = 1$, $e^0 = 1$.

## Worked example: $\sin x + \cos x$

Let $f(x) = \sin x + \cos x$. We want its Maclaurin series.

### Step 1: differentiate until a pattern shows

Differentiate term by term, using the [sum rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/). Each piece follows the [derivative cycle for sine and cosine](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/): $\sin x$ becomes $\cos x$, then $-\sin x$, then $-\cos x$, then $\sin x$ again. $\cos x$ goes round the same cycle, starting one step later.

| $k$ | $f^{(k)}(x)$ | At 0 |
|---|---|---|
| 0 | $\sin x + \cos x$ | $1$ |
| 1 | $\cos x - \sin x$ | $1$ |
| 2 | $-\sin x - \cos x$ | $-1$ |
| 3 | $-\cos x + \sin x$ | $-1$ |
| 4 | $\sin x + \cos x$ | $1$ |

The last column is $f^{(k)}(0)$, worked out with $\sin 0 = 0$ and $\cos 0 = 1$: $0 + 1 = 1$, then $1 - 0 = 1$, then $-0 - 1 = -1$, then $-1 + 0 = -1$.

At $k = 4$ we are back to the original function: $f^{(4)} = f$.

```figure
cycle
The four derivatives of sin x + cos x, looping back to the start. Each box shows the derivative and its value at 0.
```

Before reading on: what is $f^{(5)}(0)$?

Since $f^{(5)} = f'$, we get $f^{(5)}(0) = f'(0) = 1$. No new work is needed.

### Step 2: use the period-4 pattern

The cycle $f^{(k+4)} = f^{(k)}$ holds for every $k \ge 0$. That means the values at $0$ repeat with period 4:

$$
1,\; 1,\; -1,\; -1,\;
1,\; 1,\; -1,\; -1,\; \ldots
$$

To find $f^{(k)}(0)$ for any $k$, divide $k$ by 4 and look at the remainder. Remainder 0 or 1 gives value $1$. Remainder 2 or 3 gives value $-1$.

For example: $k = 7$ gives $7 = 4 + 3$, remainder 3, so $f^{(7)}(0) = f'''(0) = -1$. And $k = 100$ gives remainder 0, so $f^{(100)}(0) = 1$.

### Step 3: substitute into the formula

Putting these values into the Maclaurin series term by term:

$$
\begin{aligned}
&1 \cdot 1 + x \cdot 1 \\
&+ \frac{x^2}{2!}(-1)
 + \frac{x^3}{3!}(-1) \\
&+ \frac{x^4}{4!}(1)
 + \frac{x^5}{5!}(1) \\
&+ \frac{x^6}{6!}(-1)
 + \frac{x^7}{7!}(-1)
 + \cdots
\end{aligned}
$$

The first term is $\frac{x^0}{0!} f(0) = 1$. The second is $x \, f'(0) = x$. Each later term is the power of $x$ over its factorial, multiplied by the repeating value at zero. The result:

$$
\begin{aligned}
\sin x + \cos x
&= 1 + x
 - \frac{x^2}{2!}
 - \frac{x^3}{3!} \\
&\quad + \frac{x^4}{4!}
 + \frac{x^5}{5!} \\
&\quad - \frac{x^6}{6!}
 - \frac{x^7}{7!}
 + \cdots
\end{aligned}
$$

Notice the signs come in pairs: $+\,+\,-\,-\,+\,+\,-\,-\,\ldots$ The equals sign holds for every real $x$ (the reason is given under "When the series equals the function" below).

## The same answer from two known series

There is a faster route if you already know the individual series for $\sin x$ and $\cos x$.

The derivatives of $\sin x$ cycle through values at $0$ of $0, 1, 0, -1$, repeating. Because every even-numbered derivative is zero at the origin, only the odd powers survive:

$$
\begin{aligned}
\sin x &= x - \frac{x^3}{3!}
  + \frac{x^5}{5!} \\
&\quad - \frac{x^7}{7!} + \cdots
\end{aligned}
$$

The derivatives of $\cos x$ cycle through values at $0$ of $1, 0, -1, 0$, repeating. The odd-numbered derivatives vanish, leaving only even powers (including $1 = x^0$):

$$
\begin{aligned}
\cos x &= 1 - \frac{x^2}{2!}
  + \frac{x^4}{4!} \\
&\quad - \frac{x^6}{6!} + \cdots
\end{aligned}
$$

In each series, the signs alternate $+\,-\,+\,-$ over the terms that are present.

Adding the two sets of values at zero confirms the period-4 pattern: $(0,1,0,-1)$ plus $(1,0,-1,0)$ is $(1,1,-1,-1)$, exactly what we found by differentiating $f$ directly.

To build the combined series, write both series out and add, then sort by power. Group the even powers together and the odd powers together:

$$
\begin{aligned}
&\left(1 - \frac{x^2}{2!}
  + \frac{x^4}{4!} - \cdots\right) \\
&+ \left(x - \frac{x^3}{3!}
  + \frac{x^5}{5!} - \cdots\right) \\
&= \cos x + \sin x
\end{aligned}
$$

This regrouping is valid because both individual series converge at every $x$: two convergent series may be added term by term.

```figure
split
The combined series on the left, with the same terms sorted into even powers (cos x, solid boxes) and odd powers (sin x, dashed boxes) on the right.
```

This explains why the signs come two at a time. Each column, even and odd, has its own alternating $+\,-\,+\,-$ pattern. When the even and odd terms sit next to each other in the full series, two consecutive terms share the same sign before the next pair flips.

As a quick check: set $x = 0$. Every term with a positive power of $x$ vanishes, leaving $1$. And indeed $\sin 0 + \cos 0 = 0 + 1 = 1$.

## How good after $n$ terms

At $x = 1$ (one radian), the true value is $\sin 1 + \cos 1 = 1.381773$ (rounded to six decimal places).

| $n$ | $T_n(1)$ | error |
|---|---|---|
| 1 | 2 | $-0.618227$ |
| 2 | 1.5 | $-0.118227$ |
| 3 | 1.333333 | $0.048440$ |
| 4 | 1.375 | $0.006773$ |
| 5 | 1.383333 | $-0.001560$ |
| 7 | 1.381746 | $0.000027$ |

The error column is $f(1) - T_n(1)$, rounded to six places. Notice that the sign keeps changing: the true value is below the approximation at $n = 1$ and $2$, above it at $n = 3$ and $4$, then below it again at $n = 5$. The partial sums approach from both sides, not from one side only.

Further from the centre, more terms are needed. At $x = 3$, where the true value is $-0.848872$: $T_3 = -5$, $T_5 = 0.4$, $T_7 = -1.046$, $T_{10} = -0.8457$, $T_{13} = -0.8488$. The first $T_n$ that agrees with the true value when both are rounded to two decimal places is $T_{10}$.

```figure
grow
The curve f (thin line) and its Maclaurin polynomials (blue) for n = 1, 3, 5, 7. The bracket shows the interval where the polynomial stays within 0.1 of f; it widens as n grows.
```

The dot marks the centre $x_0 = 0$, where $f(0) = 1$. Each bracket shows the unbroken stretch around 0 where $T_n$ stays within 0.1 of $f$: from $-0.49$ to $0.42$ at $n = 1$, widening to $-3.01$ to $2.75$ at $n = 7$.

For every finite $n$, a polynomial of degree at least 1 eventually grows without bound in size, while $f$ stays between $-\sqrt{2}$ and $\sqrt{2}$. So no single $T_n$ can match $f$ far from the centre. Only the whole series, with all its terms, matches everywhere.

## When the series equals the function

Being able to write down a Taylor series does not guarantee it gives back $f(x)$. Any $f$ with derivatives of all orders at $x_0$ has a Taylor series, but whether the series converges to $f(x)$ is a separate question, asked for each $x$. The series equals $f$ at a particular $x$ exactly when the [error](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/02-the-taylor-polynomial/) $f(x) - T_n(x)$ goes to 0 as $n$ grows.

For $\sin x$, $\cos x$, $e^x$, any polynomial, and sums of these functions, the series equals $f$ at every real $x$.

The reason, for $\sin$ and $\cos$, is that $x^k / k!$ goes to 0 for any fixed $x$ as $k$ grows. To see why, look at the ratio of consecutive terms: the size of term $k+1$ is the size of term $k$ multiplied by $\lvert x \rvert / (k+1)$. Once $k+1$ is bigger than $\lvert x \rvert$, that factor drops below 1 and keeps falling.

```figure
shrink
The size of term k (that is, 3 to the k over k factorial) at x = 3, for k from 0 to 8. The bars grow at first (grey), then shrink towards zero (blue).
```

At $x = 3$, the sizes are 1, 3, 4.5, 4.5, 3.4, 2.0, 1.0, 0.4, 0.2 for $k = 0$ to $8$. The first few terms grow, but from $k = 4$ onward each term is smaller than the one before, because $3/(k+1) < 1$ once $k \ge 3$.

A caution: shrinking terms alone do not prove that the series converges to $f$. They show the terms tend to zero, but the error bound described in "Going deeper" below is what clinches it for $\sin$ and $\cos$.

### A series that fails for some $x$

Consider $f(x) = \frac{1}{1 - x}$ (defined for $x \neq 1$). Its $k$-th derivative at 0 turns out to be $k!$, so the factorial in the denominator cancels and the Maclaurin series is simply:

$$
1 + x + x^2 + x^3 + \cdots
$$

At $x = 0.5$, the partial sums are 1, 1.5, 1.75, 1.875, 1.9375, ..., heading towards $2 = 1/(1 - 0.5)$. That works.

At $x = 2$, the partial sums are $1, 3, 7, 15, 31, \ldots$, growing without limit, even though $f(2) = 1/(1 - 2) = -1$. The series is useless there.

This series equals $1/(1-x)$ only for $-1 < x < 1$. The reason it breaks down is that there is no factorial left underneath the powers. For $\lvert x \rvert \ge 1$, the terms do not shrink towards zero, so the sum cannot settle.

## Same method, other functions

The recipe for each example below is: (1) differentiate until a pattern shows, (2) evaluate each derivative at $x_0$, (3) put the values into the series formula, (4) state for which $x$ the series equals $f$.

### $e^x$ about 0

Every [derivative of $e^x$ is $e^x$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/), so every value at 0 is $e^0 = 1$:

$$
\begin{aligned}
e^x &= 1 + x + \frac{x^2}{2!}
  + \frac{x^3}{3!} + \cdots \\
&= \sum_{k=0}^{\infty}
  \frac{x^k}{k!}
\end{aligned}
$$

This holds for every real $x$. At $x = 1$ the partial sums are 1, 2, 2.5, 2.6667, 2.7083, 2.7167, 2.7181 for $n = 0$ to $6$ (rounded), approaching $e = 2.71828\ldots$

### $\sin x$ about $x_0 = \pi/2$

The derivatives of $\sin x$ evaluated at $\pi/2$ cycle through $1, 0, -1, 0$, repeating. The series is:

$$
\begin{aligned}
\sin x &= 1
  - \frac{(x - \pi/2)^2}{2!} \\
&\quad + \frac{(x - \pi/2)^4}{4!}
  - \cdots
\end{aligned}
$$

This is a Taylor series, not a Maclaurin series, because the centre is $\pi/2$, not $0$. It holds for every real $x$.

### A polynomial about 0

The Maclaurin series of a polynomial is the polynomial itself, as already written. For $x^4$: the values at 0 are $0, 0, 0, 0, 24, 0, 0, \ldots$ The only surviving term has $24/4! = 1$ as its coefficient, giving back $x^4$.

## Odd and even

$\sin x$ is an odd function: $\sin(-x) = -\sin x$. Its series has only odd powers of $x$. $\cos x$ is an even function: $\cos(-x) = \cos x$. Its series has only even powers. The function $f(x) = \sin x + \cos x$ is neither odd nor even, so both kinds of power appear.

## Small angles

Near $x = 0$, the first terms of each series give useful approximations. For [angles in radians](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/):

$$
\sin x \approx x, \quad
\cos x \approx 1 - \frac{x^2}{2}
$$

At $x = 0.1$: $\sin 0.1 = 0.099833$ and $\cos 0.1 = 0.995004$, while the approximations give $0.1$ and $0.995$. Already very close with just one or two terms.

## Going deeper

### An error bound

Take $T_n$ about 0. If $f$ has $n+1$ derivatives between 0 and $x$, and the size of the last one, $f^{(n+1)}$, never exceeds $M$ there, then:

$$
\begin{aligned}
\lvert f(x) - T_n(x) \rvert
&\le M\,\frac{\lvert x \rvert^{n+1}}
  {(n+1)!}
\end{aligned}
$$

This comes from Taylor's theorem (the proof is not given here). For $\sin x + \cos x$, every derivative has the form $\pm\sin x \pm \cos x$, with each part at most 1 in size, so $M = 2$ works for all $n$ and all $x$. Because $\lvert x \rvert^{n+1}/(n+1)!$ goes to 0 as $n$ grows (for any fixed $x$), the bound goes to 0. That is why the series equals $f$ at every $x$.

As a concrete check: at $x = 3$, $n = 10$, the bound is $2 \cdot 3^{11}/11! = 0.0089$. The actual error is about $0.0031$ in size, comfortably inside the bound.

### A function where the series converges to the wrong number

Define $f(x) = e^{-1/x^2}$ for $x \neq 0$ and $f(0) = 0$. All of its derivatives at 0 are 0 (the proof is not given here). Its Maclaurin series is therefore $0 + 0 + 0 + \cdots = 0$, which equals $f$ only at $x = 0$. At every other point the series converges, but to the wrong value.

## Slips to avoid

**The second term.** It is $x$ times $f'(0)$, the derivative at 0, not at 1.

**Signs.** The sign in front of a term comes from $f^{(k)}(0)$ alone. At $k = 7$: $\frac{x^7}{7!}(-1) = -\frac{x^7}{7!}$. There is no extra minus sign lurking in the formula.

**Degrees.** The [derivative rules for $\sin$ and $\cos$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) hold only in [radians](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/), so the series do too. To find $\sin$ of 1 degree, use $x = \pi/180$.

## Symbols

| Symbol | Meaning |
|---|---|
| $T_n$ | Taylor polynomial, order $n$ |
| $T_\infty$ | Taylor series |
| $x_0$ | Centre (fixed) |
| $x$ | Variable |
| $k$ | Term index: $0, 1, 2, \ldots$ |
| $f^{(k)}$ | $k$-th derivative of $f$ |
| $k!$ | Factorial of $k$ |
| $M$ | Bound on the size of $f^{(n+1)}$ |

## What to remember

The Taylor series is the Taylor polynomial with no last term: it sums all $k$ from 0 to infinity. When the centre is 0, it is called the Maclaurin series. For $\sin x$, $\cos x$, $e^x$ and their sums, the series equals the function at every real $x$. To build one, differentiate until a pattern shows, evaluate at the centre, and plug the values into the formula.

## Test yourself

1. What is the difference between the Taylor polynomial, the Taylor series and the Maclaurin series?

2. For $f(x) = \sin x + \cos x$, what is $f^{(10)}(0)$, and what is the $x^{10}$ term of the series?

3. Write the Maclaurin series of $g(x) = \sin x - \cos x$ up to the $x^5$ term.

4. Estimate $e^{0.1}$ using $T_3$ about 0.

5. The series $1 + x + x^2 + \cdots$ at $x = 3$: does it equal $1/(1-3) = -1/2$?

6. Why is there no Maclaurin series for $\ln x$?

7. Draw the ring of derivatives for $\cos x$, with the value at 0 beside each. Which powers of $x$ go missing from the series?

> **Answers.**
>
> 1. The Taylor polynomial $T_n$ stops at term $n$. The Taylor series $T_\infty$ never stops and can be centred at any $x_0$ where $f$ has derivatives of every order. The Maclaurin series is the Taylor series with $x_0 = 0$.
>
> 2. $10 = 4 + 4 + 2$, so the remainder on dividing by 4 is 2. The value is $-1$. The term is $-x^{10}/10!$.
>
> 3. The values of $g^{(k)}(0)$ are $-1, 1, 1, -1$, then repeat: $-1, 1, \ldots$ So:
>
> $$
> \begin{aligned}
> g(x) &= -1 + x + \frac{x^2}{2!} \\
> &\quad - \frac{x^3}{3!} - \frac{x^4}{4!} \\
> &\quad + \frac{x^5}{5!} + \cdots
> \end{aligned}
> $$
>
> Check: this is the sine series minus the cosine series.
>
> 4. The terms are $1$, $0.1$, $0.005$ and $0.000167$, so $T_3(0.1) = 1.105167$. The true value is $1.105171$ (both rounded to six places).
>
> 5. No. The partial sums are $1, 4, 13, 40, \ldots$, growing without limit. The series equals $1/(1-x)$ only for $-1 < x < 1$.
>
> 6. $\ln x$ is not defined at $x = 0$, so there is no $f(0)$ and no derivatives there. A Taylor series about another centre, such as $x_0 = 1$, works.
>
> 7. The ring is $\cos x$ (value 1) $\to$ $-\sin x$ (value 0) $\to$ $-\cos x$ (value $-1$) $\to$ $\sin x$ (value 0) $\to$ back to $\cos x$. The odd-numbered derivatives are 0 at the origin, so all odd powers of $x$ are missing.

## Figures

```html figure=cycle
<svg viewBox="0 0 300 194" role="img" aria-label="Four boxes in a ring, joined by arrows that mean differentiate. f is sin x + cos x, 1 at 0. f' is cos x minus sin x, 1 at 0. f'' is minus sin x minus cos x, minus 1 at 0. f''' is minus cos x plus sin x, minus 1 at 0. The next arrow returns to f.">
  <defs><marker id="cycle-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <rect class="fig-box" x="10" y="12" width="122" height="66" rx="3"/>
  <text class="fig-note" x="18.0" y="29.0" xml:space="preserve">f</text>
  <text class="fig-note" x="71.2" y="29.0" xml:space="preserve">k = 0, 4</text>
  <text class="fig-note" x="28.1" y="48.0" xml:space="preserve">sin x + cos x</text>
  <text class="fig-text" x="47.9" y="68.0" xml:space="preserve">at 0: 1</text>
  <rect class="fig-box" x="168" y="12" width="122" height="66" rx="3"/>
  <text class="fig-note" x="176.0" y="29.0" xml:space="preserve">f'</text>
  <text class="fig-note" x="229.2" y="29.0" xml:space="preserve">k = 1, 5</text>
  <text class="fig-note" x="186.1" y="48.0" xml:space="preserve">cos x − sin x</text>
  <text class="fig-text" x="205.9" y="68.0" xml:space="preserve">at 0: 1</text>
  <rect class="fig-box" x="168" y="118" width="122" height="66" rx="3"/>
  <text class="fig-note" x="176.0" y="135.0" xml:space="preserve">f''</text>
  <text class="fig-note" x="229.2" y="135.0" xml:space="preserve">k = 2, 6</text>
  <text class="fig-note" x="182.8" y="154.0" xml:space="preserve">−sin x − cos x</text>
  <text class="fig-text" x="202.6" y="174.0" xml:space="preserve">at 0: −1</text>
  <rect class="fig-box" x="10" y="118" width="122" height="66" rx="3"/>
  <text class="fig-note" x="18.0" y="135.0" xml:space="preserve">f'''</text>
  <text class="fig-note" x="71.2" y="135.0" xml:space="preserve">k = 3, 7</text>
  <text class="fig-note" x="24.8" y="154.0" xml:space="preserve">−cos x + sin x</text>
  <text class="fig-text" x="44.6" y="174.0" xml:space="preserve">at 0: −1</text>
  <path class="fig-line" d="M132 45.0 H168" marker-end="url(#cycle-tip)"/>
  <path class="fig-line" d="M229.0 78 V118" marker-end="url(#cycle-tip)"/>
  <path class="fig-line" d="M168 151.0 H132" marker-end="url(#cycle-tip)"/>
  <path class="fig-line" d="M71.0 118 V78" marker-end="url(#cycle-tip)"/>
  <text class="fig-note" x="107.1" y="102.0" xml:space="preserve">differentiate</text>
</svg>
```

```html figure=split
<svg viewBox="0 0 300 268" role="img" aria-label="The first eight terms of the series of sin x + cos x in one column. Beside it the same terms sorted: 1, x squared, x to the 4 and x to the 6 go to cos x; x, x cubed, x to the 5 and x to the 7 go to sin x. In each sorted column the signs alternate.">
  <style>.split-even { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .split-odd { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="7.1" y="16.0" xml:space="preserve">sin x + cos x</text>
  <text class="fig-text" x="147.5" y="16.0" xml:space="preserve">cos x</text>
  <text class="fig-text" x="233.5" y="16.0" xml:space="preserve">sin x</text>
  <path class="fig-line" d="M8.0 24.0 L292.0 24.0"/>
  <rect class="split-even" x="16" y="30" width="68" height="22" rx="3"/>
  <text class="fig-note" x="24.0" y="45.0" xml:space="preserve">+ 1</text>
  <rect class="split-even" x="130" y="30" width="68" height="22" rx="3"/>
  <text class="fig-text" x="138.0" y="45.0" xml:space="preserve">+ 1</text>
  <rect class="split-odd" x="16" y="57" width="68" height="22" rx="3"/>
  <text class="fig-note" x="24.0" y="72.0" xml:space="preserve">+ x</text>
  <rect class="split-odd" x="216" y="57" width="68" height="22" rx="3"/>
  <text class="fig-text" x="224.0" y="72.0" xml:space="preserve">+ x</text>
  <rect class="split-even" x="16" y="84" width="68" height="22" rx="3"/>
  <text class="fig-note" x="24.0" y="99.0" xml:space="preserve">− x<tspan dy="-4">2</tspan><tspan dy="4">/2!</tspan></text>
  <rect class="split-even" x="130" y="84" width="68" height="22" rx="3"/>
  <text class="fig-text" x="138.0" y="99.0" xml:space="preserve">− x<tspan dy="-4">2</tspan><tspan dy="4">/2!</tspan></text>
  <rect class="split-odd" x="16" y="111" width="68" height="22" rx="3"/>
  <text class="fig-note" x="24.0" y="126.0" xml:space="preserve">− x<tspan dy="-4">3</tspan><tspan dy="4">/3!</tspan></text>
  <rect class="split-odd" x="216" y="111" width="68" height="22" rx="3"/>
  <text class="fig-text" x="224.0" y="126.0" xml:space="preserve">− x<tspan dy="-4">3</tspan><tspan dy="4">/3!</tspan></text>
  <rect class="split-even" x="16" y="138" width="68" height="22" rx="3"/>
  <text class="fig-note" x="24.0" y="153.0" xml:space="preserve">+ x<tspan dy="-4">4</tspan><tspan dy="4">/4!</tspan></text>
  <rect class="split-even" x="130" y="138" width="68" height="22" rx="3"/>
  <text class="fig-text" x="138.0" y="153.0" xml:space="preserve">+ x<tspan dy="-4">4</tspan><tspan dy="4">/4!</tspan></text>
  <rect class="split-odd" x="16" y="165" width="68" height="22" rx="3"/>
  <text class="fig-note" x="24.0" y="180.0" xml:space="preserve">+ x<tspan dy="-4">5</tspan><tspan dy="4">/5!</tspan></text>
  <rect class="split-odd" x="216" y="165" width="68" height="22" rx="3"/>
  <text class="fig-text" x="224.0" y="180.0" xml:space="preserve">+ x<tspan dy="-4">5</tspan><tspan dy="4">/5!</tspan></text>
  <rect class="split-even" x="16" y="192" width="68" height="22" rx="3"/>
  <text class="fig-note" x="24.0" y="207.0" xml:space="preserve">− x<tspan dy="-4">6</tspan><tspan dy="4">/6!</tspan></text>
  <rect class="split-even" x="130" y="192" width="68" height="22" rx="3"/>
  <text class="fig-text" x="138.0" y="207.0" xml:space="preserve">− x<tspan dy="-4">6</tspan><tspan dy="4">/6!</tspan></text>
  <rect class="split-odd" x="16" y="219" width="68" height="22" rx="3"/>
  <text class="fig-note" x="24.0" y="234.0" xml:space="preserve">− x<tspan dy="-4">7</tspan><tspan dy="4">/7!</tspan></text>
  <rect class="split-odd" x="216" y="219" width="68" height="22" rx="3"/>
  <text class="fig-text" x="224.0" y="234.0" xml:space="preserve">− x<tspan dy="-4">7</tspan><tspan dy="4">/7!</tspan></text>
  <text class="fig-note" x="40.1" y="256.0" xml:space="preserve">...</text>
  <text class="fig-note" x="154.1" y="256.0" xml:space="preserve">...</text>
  <text class="fig-note" x="240.1" y="256.0" xml:space="preserve">...</text>
  <path class="fig-line" d="M107.0 8.0 L107.0 256.0" stroke-dasharray="2 3"/>
</svg>
```

```html figure=grow
<svg viewBox="0 0 300 312" role="img" aria-label="Four panels of sin x + cos x from minus 4 to 4 with its Maclaurin polynomials T1, T3, T5 and T7. The polynomial stays within 0.1 of the curve from minus 0.49 to 0.42, then minus 1.37 to 1.19, then minus 2.20 to 1.97, then minus 3.01 to 2.75.">
  <style>.grow-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .grow-poly { fill: none; stroke: var(--accent); stroke-width: 2; } .grow-dot { fill: var(--fg); }</style>
  <text class="fig-note" x="12.0" y="15.0" xml:space="preserve">n = 1</text>
  <path class="fig-line" d="M12.0 72.0 L137.6 72.0"/>
  <path class="grow-curve" d="M12.0 70.1 L14.6 74.4 L17.2 78.6 L19.9 82.5 L22.5 86.2 L25.1 89.5 L27.7 92.4 L30.3 94.6 L32.9 96.2 L35.5 97.2 L38.2 97.4 L40.8 97.0 L43.4 95.9 L46.0 94.1 L48.6 91.6 L51.2 88.7 L53.9 85.3 L56.5 81.5 L59.1 77.4 L61.7 73.2 L64.3 69.0 L66.9 64.8 L69.6 60.9 L72.2 57.2 L74.8 54.0 L77.4 51.3 L80.0 49.1 L82.6 47.6 L85.3 46.7 L87.9 46.6 L90.5 47.1 L93.1 48.4 L95.7 50.3 L98.3 52.8 L101.0 55.8 L103.6 59.3 L106.2 63.1 L108.8 67.2 L111.4 71.4 L114.0 75.6 L116.7 79.8 L119.3 83.7 L121.9 87.3 L124.5 90.4 L127.1 93.1 L129.8 95.2 L132.4 96.6 L135.0 97.3 L137.6 97.4"/>
  <path class="grow-poly" d="M18.3 118.8 L99.9 25.2"/>
  <circle class="grow-dot" cx="74.8" cy="54.0" r="3.5"/>
  <path class="grow-poly" d="M67.1 128.0 L81.4 128.0"/>
  <path class="grow-poly" d="M67.1 124.0 L67.1 132.0"/>
  <path class="grow-poly" d="M81.4 124.0 L81.4 132.0"/>
  <text class="fig-text" x="31.9" y="145.0" xml:space="preserve">−0.49 to 0.42</text>
  <text class="fig-note" x="162.0" y="15.0" xml:space="preserve">n = 3</text>
  <path class="fig-line" d="M162.0 72.0 L287.6 72.0"/>
  <path class="grow-curve" d="M162.0 70.1 L164.6 74.4 L167.2 78.6 L169.8 82.5 L172.5 86.2 L175.1 89.5 L177.7 92.4 L180.3 94.6 L182.9 96.2 L185.6 97.2 L188.2 97.4 L190.8 97.0 L193.4 95.9 L196.0 94.1 L198.6 91.6 L201.2 88.7 L203.9 85.3 L206.5 81.5 L209.1 77.4 L211.7 73.2 L214.3 69.0 L216.9 64.8 L219.6 60.9 L222.2 57.2 L224.8 54.0 L227.4 51.3 L230.0 49.1 L232.6 47.6 L235.3 46.7 L237.9 46.6 L240.5 47.1 L243.1 48.4 L245.7 50.3 L248.3 52.8 L251.0 55.8 L253.6 59.3 L256.2 63.1 L258.8 67.2 L261.4 71.4 L264.1 75.6 L266.7 79.8 L269.3 83.7 L271.9 87.3 L274.5 90.4 L277.1 93.1 L279.8 95.2 L282.4 96.6 L285.0 97.3 L287.6 97.4"/>
  <path class="grow-poly" d="M162.0 78.0 L163.6 83.1 L165.1 87.7 L166.7 91.9 L168.3 95.5 L169.8 98.6 L171.4 101.3 L173.0 103.6 L174.6 105.5 L176.1 106.9 L177.7 108.0 L179.3 108.7 L180.8 109.1 L182.4 109.2 L184.0 108.9 L185.6 108.4 L187.1 107.6 L188.7 106.5 L190.3 105.2 L191.8 103.7 L193.4 102.0 L195.0 100.1 L196.5 98.1 L198.1 95.9 L199.7 93.6 L201.2 91.1 L202.8 88.6 L204.4 86.0 L206.0 83.4 L207.5 80.7 L209.1 78.0 L210.7 75.3 L212.2 72.6 L213.8 70.0 L215.4 67.4 L216.9 64.9 L218.5 62.4 L220.1 60.1 L221.7 57.9 L223.2 55.9 L224.8 54.0 L226.4 52.3 L227.9 50.8 L229.5 49.5 L231.1 48.4 L232.6 47.6 L234.2 47.1 L235.8 46.8 L237.4 46.9 L238.9 47.3 L240.5 48.0 L242.1 49.1 L243.6 50.5 L245.2 52.4 L246.8 54.7 L248.3 57.4 L249.9 60.5 L251.5 64.1 L253.1 68.3 L254.6 72.9 L256.2 78.0 L257.8 83.7 L259.3 89.9 L260.9 96.7 L262.5 104.1 L264.1 112.1 L265.2 118.5"/>
  <circle class="grow-dot" cx="224.8" cy="54.0" r="3.5"/>
  <path class="grow-poly" d="M203.3 128.0 L243.5 128.0"/>
  <path class="grow-poly" d="M203.3 124.0 L203.3 132.0"/>
  <path class="grow-poly" d="M243.5 124.0 L243.5 132.0"/>
  <text class="fig-text" x="181.9" y="145.0" xml:space="preserve">−1.37 to 1.19</text>
  <text class="fig-note" x="12.0" y="175.0" xml:space="preserve">n = 5</text>
  <path class="fig-line" d="M12.0 232.0 L137.6 232.0"/>
  <path class="grow-curve" d="M12.0 230.1 L14.6 234.4 L17.2 238.6 L19.9 242.5 L22.5 246.2 L25.1 249.5 L27.7 252.4 L30.3 254.6 L32.9 256.2 L35.5 257.2 L38.2 257.4 L40.8 257.0 L43.4 255.9 L46.0 254.1 L48.6 251.6 L51.2 248.7 L53.9 245.3 L56.5 241.5 L59.1 237.4 L61.7 233.2 L64.3 229.0 L66.9 224.8 L69.6 220.9 L72.2 217.2 L74.8 214.0 L77.4 211.3 L80.0 209.1 L82.6 207.6 L85.3 206.7 L87.9 206.6 L90.5 207.1 L93.1 208.4 L95.7 210.3 L98.3 212.8 L101.0 215.8 L103.6 219.3 L106.2 223.1 L108.8 227.2 L111.4 231.4 L114.0 235.6 L116.7 239.8 L119.3 243.7 L121.9 247.3 L124.5 250.4 L127.1 253.1 L129.8 255.2 L132.4 256.6 L135.0 257.3 L137.6 257.4"/>
  <path class="grow-poly" d="M12.0 199.6 L13.6 205.0 L15.1 210.2 L16.7 215.3 L18.3 220.2 L19.9 224.9 L21.4 229.3 L23.0 233.4 L24.6 237.1 L26.1 240.6 L27.7 243.7 L29.3 246.4 L30.8 248.8 L32.4 250.8 L34.0 252.5 L35.5 253.7 L37.1 254.6 L38.7 255.2 L40.3 255.4 L41.8 255.2 L43.4 254.8 L45.0 254.1 L46.5 253.0 L48.1 251.7 L49.7 250.2 L51.2 248.5 L52.8 246.5 L54.4 244.4 L56.0 242.2 L57.5 239.8 L59.1 237.4 L60.7 234.9 L62.2 232.4 L63.8 229.8 L65.4 227.3 L66.9 224.8 L68.5 222.4 L70.1 220.1 L71.7 217.9 L73.2 215.9 L74.8 214.0 L76.4 212.3 L77.9 210.8 L79.5 209.5 L81.1 208.4 L82.6 207.6 L84.2 207.0 L85.8 206.6 L87.4 206.5 L88.9 206.7 L90.5 207.1 L92.1 207.7 L93.6 208.6 L95.2 209.7 L96.8 211.0 L98.3 212.4 L99.9 214.0 L101.5 215.8 L103.1 217.5 L104.6 219.4 L106.2 221.2 L107.8 223.0 L109.3 224.6 L110.9 226.1 L112.5 227.3 L114.0 228.2 L115.6 228.7 L117.2 228.7 L118.8 228.1 L120.3 226.8 L121.9 224.8 L123.5 221.9 L125.0 217.9 L126.6 212.8 L128.2 206.4 L129.8 198.5 L131.3 189.1 L131.9 185.4"/>
  <circle class="grow-dot" cx="74.8" cy="214.0" r="3.5"/>
  <path class="grow-poly" d="M40.3 288.0 L105.7 288.0"/>
  <path class="grow-poly" d="M40.3 284.0 L40.3 292.0"/>
  <path class="grow-poly" d="M105.7 284.0 L105.7 292.0"/>
  <text class="fig-text" x="31.9" y="305.0" xml:space="preserve">−2.20 to 1.97</text>
  <text class="fig-note" x="162.0" y="175.0" xml:space="preserve">n = 7</text>
  <path class="fig-line" d="M162.0 232.0 L287.6 232.0"/>
  <path class="grow-curve" d="M162.0 230.1 L164.6 234.4 L167.2 238.6 L169.8 242.5 L172.5 246.2 L175.1 249.5 L177.7 252.4 L180.3 254.6 L182.9 256.2 L185.6 257.2 L188.2 257.4 L190.8 257.0 L193.4 255.9 L196.0 254.1 L198.6 251.6 L201.2 248.7 L203.9 245.3 L206.5 241.5 L209.1 237.4 L211.7 233.2 L214.3 229.0 L216.9 224.8 L219.6 220.9 L222.2 217.2 L224.8 214.0 L227.4 211.3 L230.0 209.1 L232.6 207.6 L235.3 206.7 L237.9 206.6 L240.5 207.1 L243.1 208.4 L245.7 210.3 L248.3 212.8 L251.0 215.8 L253.6 219.3 L256.2 223.1 L258.8 227.2 L261.4 231.4 L264.1 235.6 L266.7 239.8 L269.3 243.7 L271.9 247.3 L274.5 250.4 L277.1 253.1 L279.8 255.2 L282.4 256.6 L285.0 257.3 L287.6 257.4"/>
  <path class="grow-poly" d="M162.0 243.5 L163.6 243.9 L165.1 244.6 L166.7 245.5 L168.3 246.6 L169.8 247.8 L171.4 249.1 L173.0 250.4 L174.6 251.7 L176.1 253.0 L177.7 254.1 L179.3 255.2 L180.8 256.0 L182.4 256.8 L184.0 257.3 L185.6 257.7 L187.1 257.8 L188.7 257.7 L190.3 257.3 L191.8 256.7 L193.4 255.9 L195.0 254.9 L196.5 253.7 L198.1 252.2 L199.7 250.5 L201.2 248.7 L202.8 246.7 L204.4 244.5 L206.0 242.3 L207.5 239.9 L209.1 237.4 L210.7 234.9 L212.2 232.4 L213.8 229.8 L215.4 227.3 L216.9 224.8 L218.5 222.4 L220.1 220.1 L221.7 217.9 L223.2 215.9 L224.8 214.0 L226.4 212.3 L227.9 210.8 L229.5 209.5 L231.1 208.4 L232.6 207.6 L234.2 207.0 L235.8 206.6 L237.4 206.5 L238.9 206.7 L240.5 207.1 L242.1 207.8 L243.6 208.7 L245.2 209.8 L246.8 211.2 L248.3 212.8 L249.9 214.6 L251.5 216.5 L253.1 218.6 L254.6 220.9 L256.2 223.3 L257.8 225.7 L259.3 228.3 L260.9 231.0 L262.5 233.7 L264.1 236.5 L265.6 239.3 L267.2 242.1 L268.8 245.0 L270.3 247.9 L271.9 250.8 L273.5 253.9 L275.0 257.0 L276.6 260.3 L278.2 263.8 L279.8 267.5 L281.3 271.5 L282.9 276.0 L283.8 278.7"/>
  <circle class="grow-dot" cx="224.8" cy="214.0" r="3.5"/>
  <path class="grow-poly" d="M177.5 288.0 L268.0 288.0"/>
  <path class="grow-poly" d="M177.5 284.0 L177.5 292.0"/>
  <path class="grow-poly" d="M268.0 284.0 L268.0 292.0"/>
  <text class="fig-text" x="181.9" y="305.0" xml:space="preserve">−3.01 to 2.75</text>
</svg>
```

```html figure=shrink
<svg viewBox="0 0 300 188" role="img" aria-label="Bars for 3 to the power k over k factorial, k from 0 to 8: 1, 3, 4.5, 4.5, 3.4, 2.0, 1.0, 0.4 and 0.2. They rise at first and then shrink towards 0.">
  <style>.shrink-up { fill: var(--muted); } .shrink-down { fill: var(--accent); }</style>
  <text class="fig-note" x="8.0" y="16.0" xml:space="preserve">size of term k at x = 3</text>
  <rect class="shrink-up" x="16.0" y="126.0" width="18" height="24.0" data-value="1.0000" data-dim="h"/>
  <text class="fig-note" x="21.7" y="165.0" xml:space="preserve">0</text>
  <text class="fig-note" x="21.7" y="121.0" xml:space="preserve">1</text>
  <rect class="shrink-up" x="47.0" y="78.0" width="18" height="72.0" data-value="3.0000" data-dim="h"/>
  <text class="fig-note" x="52.7" y="165.0" xml:space="preserve">1</text>
  <text class="fig-note" x="52.7" y="73.0" xml:space="preserve">3</text>
  <rect class="shrink-up" x="78.0" y="42.0" width="18" height="108.0" data-value="4.5000" data-dim="h"/>
  <text class="fig-note" x="83.7" y="165.0" xml:space="preserve">2</text>
  <text class="fig-text" x="77.1" y="37.0" xml:space="preserve">4.5</text>
  <rect class="shrink-up" x="109.0" y="42.0" width="18" height="108.0" data-value="4.5000" data-dim="h"/>
  <text class="fig-note" x="114.7" y="165.0" xml:space="preserve">3</text>
  <text class="fig-text" x="108.1" y="37.0" xml:space="preserve">4.5</text>
  <rect class="shrink-down" x="140.0" y="69.0" width="18" height="81.0" data-value="3.3750" data-dim="h"/>
  <text class="fig-note" x="145.7" y="165.0" xml:space="preserve">4</text>
  <text class="fig-note" x="139.1" y="64.0" xml:space="preserve">3.4</text>
  <rect class="shrink-down" x="171.0" y="101.4" width="18" height="48.6" data-value="2.0250" data-dim="h"/>
  <text class="fig-note" x="176.7" y="165.0" xml:space="preserve">5</text>
  <text class="fig-note" x="170.1" y="96.4" xml:space="preserve">2.0</text>
  <rect class="shrink-down" x="202.0" y="125.7" width="18" height="24.3" data-value="1.0125" data-dim="h"/>
  <text class="fig-note" x="207.7" y="165.0" xml:space="preserve">6</text>
  <text class="fig-note" x="201.1" y="120.7" xml:space="preserve">1.0</text>
  <rect class="shrink-down" x="233.0" y="139.6" width="18" height="10.4" data-value="0.4339" data-dim="h"/>
  <text class="fig-note" x="238.7" y="165.0" xml:space="preserve">7</text>
  <text class="fig-note" x="232.1" y="134.6" xml:space="preserve">0.4</text>
  <rect class="shrink-down" x="264.0" y="146.1" width="18" height="3.9" data-value="0.1627" data-dim="h"/>
  <text class="fig-note" x="269.7" y="165.0" xml:space="preserve">8</text>
  <text class="fig-note" x="263.1" y="141.1" xml:space="preserve">0.2</text>
  <path class="fig-line" d="M8.0 150.0 L292.0 150.0"/>
  <text class="fig-note" x="146.7" y="182.0" xml:space="preserve">k</text>
</svg>
```
