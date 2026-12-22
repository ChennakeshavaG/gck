---
title: "[Draft] The derivative, the power rule and the rules for combining functions"
date: 2026-12-06
description: "What the derivative is, how the power rule is proved, and the rules for differentiating sums, products and quotients."
---

In machine learning, training a model means finding the values of its parameters that make an objective function as good as possible. Linear regression does this. So does fitting a curve by choosing weights that [maximise the likelihood](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/) of the observed labels. So does an auto-encoder, a neural network that squeezes data into fewer numbers and rebuilds it, used for dimensionality reduction and compression. Every one of these is an optimisation problem: adjust the numbers, improve the score.

To solve it, you need to know how the objective changes when a parameter changes by a small amount. That is a slope. The path from here to [gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) goes through the derivative (one variable), then the gradient (many variables). This post covers the derivative and the rules that let you compute it without going back to the definition each time.

## From chord to tangent

A [straight line has one slope everywhere](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/): pick any two points, compute rise over run, and the number is the same. A curve is different. Its slope changes from point to point, and we need a way to pin down the slope at a single point.

Take two points on the curve $y = f(x)$: the point $(x,\, f(x))$ and a second point $(x + h,\, f(x + h))$, where $h$ is some horizontal gap, not zero. The straight line through these two points is called the **chord**. Its slope is

$$
\begin{aligned}
&\frac{f(x + h) - f(x)}
     {(x + h) - x} \\[4pt]
&= \frac{f(x + h) - f(x)}{h}
\end{aligned}
$$

The numerator is the rise and the denominator is the run.

```figure
rise
A chord through two points on a curve, with its run h and its rise f(x + h) minus f(x).
```

Now a question before looking at the next figure: what happens to the chord as $h$ gets smaller, say from 1 to 0.5? The second point slides along the curve towards the first, and the chord turns towards the [tangent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/), the straight line that touches the curve at that point and runs in the curve's own direction.

Here are the numbers for $y = x^2$ at $x = 1$. The chord slope is

$$
\frac{(1 + h)^2 - 1}{h}
= \frac{2h + h^2}{h}
= 2 + h
$$

for any $h$ that is not zero.

| h | second point | chord slope |
|---|---|---|
| 1 | (2, 4) | 3 |
| 0.5 | (1.5, 2.25) | 2.5 |
| 0.1 | (1.1, 1.21) | 2.1 |
| 0.01 | (1.01, 1.0201) | 2.01 |

The slope settles at 2: the slope of the tangent at $x = 1$.

```figure
chords
Four panels of y = x squared near x = 1. As h shrinks from 1 to 0.5 to 0.1 the chord turns towards the tangent. The blue line is the chord, except in the last panel, where only the tangent remains, with slope 2. The dashed line is the tangent for comparison. Horizontal and vertical scales differ, so read the slope from the number, not from the angle.
```

## The definition

The derivative of $f$ at $x$ is the value that the chord slope approaches as $h$ gets as close to zero as you like:

$$
\begin{aligned}
f'(x)
&= \frac{df}{dx} \\[4pt]
&= \lim_{h \to 0}
  \frac{f(x + h) - f(x)}{h}
\end{aligned}
$$

The notation $\lim_{h \to 0}$ means "the limit as $h$ goes to 0": the value the fraction gets as close to as wanted when $h$ is small enough. We never set $h$ to zero itself, because that would give $0/0$, which has no value.

Geometrically, $f'(x)$ is the slope of the tangent at the point $(x,\, f(x))$.

The limit must come out the same whether $h$ shrinks from the positive side or the negative side. For $y = x^2$ at $x = 1$ with $h = -0.1$, the chord slope is $2 + (-0.1) = 1.9$, still heading for 2. Good. But consider $f(x) = \lvert x \rvert$ at $x = 0$. When $h > 0$ the chord slope is $h/h = 1$; when $h < 0$ it is $-h/h = -1$. There is no single value, so there is no derivative at 0. The graph has a corner there. Every rule below assumes the derivatives in it exist.

A function is **differentiable** at $x$ when it has a derivative there.

### Notation

These all mean the same thing:

$$
\frac{df}{dx},\quad
\frac{d}{dx} f,\quad
f'(x)
$$

$f'(x)$ is read "f dash" (also "f prime"). The symbol $\frac{d}{dx}$ is an instruction: "differentiate what follows with respect to $x$."

### The derivative is a function

The derivative is itself a function of $x$: there is one slope for every $x$. The notation $f'(1)$ means its value at $x = 1$. Always differentiate first, then substitute the number.

### The sign of the derivative

When the derivative is positive, $f$ is rising to the right (larger $x$ means [uphill](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/)). When it is negative, the function is falling to the right (smaller $x$ means uphill). When it is zero, the tangent is flat at that point. So in one variable the derivative's sign gives the direction of steepest ascent. The same idea extends to many variables through the gradient, which comes later this week.

## Derivative of $x^2$ as a picture

There is a nice way to see where $2x$ comes from. A square of side $x$ has area $x^2$. Grow the side to $x + h$ (with $x$ and $h$ both positive in the picture). The added area is two rectangular strips, each $x$ by $h$, plus a small corner square $h$ by $h$:

$$
\text{added area} = 2xh + h^2
$$

Divide by $h$ to get the rate of change per unit of $h$: $2x + h$. As $h$ goes to 0 the corner term $h$ vanishes (because $h^2 / h = h$), leaving $2x$. The two strips are where the 2 comes from.

```figure
grow
A square of side x grows to side x + h. The added area consists of two strips of area xh and a corner of area h squared. Divided by h: 2x + h. As h goes to 0: 2x.
```

So $\frac{d}{dx} x^2 = 2x$. At $x = 1$ this gives 2, matching the chord table above.

## The power rule

### Factoring $a^n - b^n$

To find $\frac{d}{dx} x^n$ we need the numerator $(x + h)^n - x^n$, which has the form $a^n - b^n$ with $a = x + h$ and $b = x$. That difference factors in a pattern:

$$
\begin{aligned}
a^2 - b^2
  &= (a - b)(a + b) \\
a^3 - b^3
  &= (a - b)(a^2 + ab + b^2) \\
a^4 - b^4
  &= (a - b)(a^3 + a^2 b \\
  &\quad + a b^2 + b^3)
\end{aligned}
$$

If you multiply out any of these, everything in the middle cancels and only the first and last terms survive.

Before reading on, try writing $a^5 - b^5$ the same way.

The answer is $(a - b)(a^4 + a^3 b + a^2 b^2 + a b^3 + b^4)$. An easy slip is to write $a^2 b^3$ in the fourth term; there the exponents would add to 5, but each term's exponents must add to $n - 1 = 4$.

| term ($n = 5$) | power of $a$ | power of $b$ |
|---|---|---|
| $a^4$ | 4 | 0 |
| $a^3 b$ | 3 | 1 |
| $a^2 b^2$ | 2 | 2 |
| $a b^3$ | 1 | 3 |
| $b^4$ | 0 | 4 |

The power of $a$ falls by one each time, the power of $b$ rises by one, and their sum is always $n - 1$. The second bracket has $n$ terms (2 for $n = 2$, 3 for $n = 3$, and so on).

A numerical check: $5^3 - 3^3 = 125 - 27 = 98$, and $(5 - 3)(25 + 15 + 9) = 2 \times 49 = 98$.

The general formula, for $n$ a natural number, is

$$
\begin{aligned}
a^n - b^n
&= (a - b) \\
&\quad (a^{n-1} + a^{n-2}b \\
&\quad + \cdots + b^{n-1})
\end{aligned}
$$

### The proof (for $n = 1, 2, 3, \ldots$)

We want $\frac{d}{dx} x^n = \lim_{h \to 0} \frac{(x + h)^n - x^n}{h}$.

**Step 1.** Set $a = x + h$ and $b = x$. Then $a - b = h$.

**Step 2.** The factorisation turns the fraction into

$$
\frac{
\begin{aligned}
h\bigl[&(x{+}h)^{n-1} \\
&+ (x{+}h)^{n-2}x \\
&+ \cdots + x^{n-1}\bigr]
\end{aligned}
}{h}
$$

**Step 3.** Cancel $h$. This is allowed because inside the limit $h$ is never zero. What remains is

$$
\begin{aligned}
&(x{+}h)^{n-1} \\
&+ (x{+}h)^{n-2} x \\
&+ \cdots + x^{n-1}
\end{aligned}
$$

There is no $h$ in a denominator any more, so there is no $0/0$ problem.

**Step 4.** A sum of powers changes smoothly with $h$, so its limit is simply its value at $h = 0$.

**Step 5.** Set $h = 0$. Every factor of $(x + h)$ becomes $x$:

$$
x^{n-1} + x^{n-2} x + \cdots + x^{n-1}
$$

The bases are the same and the exponents add, so each term is $x^{n-1}$.

**Step 6.** There are $n$ such terms, giving $n\, x^{n-1}$.

The result:

$$
\frac{d}{dx} x^n = n\, x^{n-1}
$$

In practice: bring the power down in front, then lower the power by one.

For $n = 2$ the second bracket has two terms, $x + x = 2x$, which is exactly the two strips in the area picture.

### Using the power rule

The proof above covers $n = 1, 2, 3, \ldots$ only. The rule itself holds for every real $n$ when $x > 0$ (the proof for other values of $n$ is different and not given here). For negative whole $n$ it also works for $x < 0$, but not at $x = 0$.

Some quick checks:

- $\frac{d}{dx} x = 1$ (here $n = 1$ and $x^0 = 1$).
- $\frac{d}{dx} x^3 = 3x^2$.
- $\frac{d}{dx} x^5 = 5x^4$. At $x = 2$: $5 \times 16 = 80$.

**A negative power.** Write $x^{-2} = 1/x^2$ (with $x \neq 0$):

$$
\begin{aligned}
\frac{d}{dx} x^{-2}
&= (-2)\, x^{-2-1} \\
&= -2\, x^{-3} \\
&= \frac{-2}{x^3}
\end{aligned}
$$

At $x = 2$: $-2/8 = -0.25$. Watch the exponent arithmetic: $-2 - 1 = -3$, not $-1$.

**A fractional power.** Write $\sqrt{x} = x^{1/2}$ (with $x > 0$):

$$
\begin{aligned}
\frac{d}{dx} x^{1/2}
&= \tfrac{1}{2}\, x^{1/2 - 1} \\
&= \tfrac{1}{2}\, x^{-1/2} \\
&= \frac{1}{2\sqrt{x}}
\end{aligned}
$$

At $x = 4$ this gives $1/4 = 0.25$. A direct check from the definition with $h = 0.01$: $(\sqrt{4.01} - 2)/0.01 \approx 0.2498$, close to 0.25 as expected (not equal, because $h$ is not zero). At $x = 0$ there is no derivative: the tangent is vertical.

A good habit: rewrite roots and reciprocal powers as $x^n$ first, and then one rule handles them all.

One thing the power rule does not cover: $2^x$. In $x^n$ the variable is in the base and the power is fixed. In $2^x$ the variable is in the exponent, which needs a different rule (see the table of derivatives below).

## Rules for combining functions

In everything below, $c$ is a constant (a fixed number), and $f$ and $g$ are differentiable at $x$.

### Constant: $\frac{d}{dx} c = 0$

From the definition: $(c - c)/h = 0$ for every $h \neq 0$. The graph is a flat line, slope 0.

The power rule applied to $x^0 = 1$ also gives $0 \cdot x^{-1} = 0$, but only for $x \neq 0$, since $x^{-1}$ has no value at 0. The definition covers every $x$.

### Constant multiple: $\frac{d}{dx}(c\, f) = c\, f'$

As a special case, $2f = f + f$, so its derivative is $f' + f' = 2f'$. For any real $c$, whole or not, $c$ comes straight out of the difference quotient:

$$
c\,\frac{f(x+h) - f(x)}{h}
$$

Example: $\frac{d}{dx} 7x^3 = 21x^2$.

### Sum and difference

$$
\frac{d}{dx}(f \pm g) = f' \pm g'
$$

The reason is straightforward: the difference quotient for $f + g$ splits into the quotient for $f$ plus the quotient for $g$.

This means any polynomial can be differentiated term by term. For example:

$$
\begin{aligned}
&\frac{d}{dx}(x^3 - 4x^2 \\
&\quad + 7x - 5) \\
&= 3x^2 - 8x + 7
\end{aligned}
$$

At $x = 2$: $12 - 16 + 7 = 3$.

### Product rule

$$
\begin{aligned}
\frac{d}{dx}(f\, g)
&= f\, g' + g\, f'
\end{aligned}
$$

In words: first times derivative of second, plus second times derivative of first.

The area picture makes this clear. Think of a rectangle with sides $f(x)$ and $g(x)$, so its area is the product $f(x)\, g(x)$. When $x$ grows by $h$, $f$ grows by $p = f(x+h) - f(x)$ and $g$ grows by $q = g(x+h) - g(x)$. The added area, exactly true for any signs, is

$$
f\, q + g\, p + p\, q
$$

```figure
strips
A rectangle with sides f and g grows by p and q. The two strips f q and g p become the two terms of the product rule. The corner p q drops out.
```

Divide by $h$ and let $h$ go to 0. The ratio $q/h$ goes to $g'$ and $p/h$ goes to $f'$, so the two strips give $f\, g'$ and $g\, f'$. The corner term $p\, q / h = (p/h)\, q$ goes to $f' \times 0 = 0$, because $q$ itself goes to 0 as $h$ does.

A common mistake is to guess that the derivative of a product is $f'\, g'$. A quick test shows why that is wrong. Take $f = x^2$ and $g = x^3$, so $f\, g = x^5$. The correct derivative is

$$
\begin{aligned}
&x^2(3x^2) + x^3(2x) \\
&= 3x^4 + 2x^4 = 5x^4
\end{aligned}
$$

The wrong guess gives $2x \cdot 3x^2 = 6x^3$, which is not $5x^4$.

### Quotient rule

$$
\frac{d}{dx}\!\left(\frac{f}{g}\right)
= \frac{g\, f' - f\, g'}{g^2}
$$

only where $g(x) \neq 0$.

In words: denominator times derivative of numerator, minus numerator times derivative of denominator, all over the denominator squared.

The order matters because of the minus sign: start with the denominator. (The product rule has no minus sign, so its order is free.)

**Example.** Differentiate $\frac{x^2}{x + 1}$, with $x \neq -1$:

$$
\begin{aligned}
&\frac{(x+1)(2x) - x^2(1)}
     {(x+1)^2} \\[4pt]
&= \frac{x^2 + 2x}{(x+1)^2}
\end{aligned}
$$

At $x = 1$: $3/4$.

**Shortcut.** When the numerator is just a number and the denominator is a power of $x$, skip the quotient rule entirely. Write $1/x^2 = x^{-2}$ and use the power rule.

**Where the quotient rule comes from.** Write $k = f/g$, so $f = k\, g$. The product rule gives $f' = k\, g' + g\, k'$. Solve for $k'$:

$$
\begin{aligned}
k' &= \frac{f' - k\, g'}{g} \\[4pt]
   &= \frac{g\, f' - f\, g'}{g^2}
\end{aligned}
$$

This derivation assumes $k$ has a derivative, which it does whenever $f$ and $g$ do and $g$ is not zero.

### Chain rule (named only)

When one function is inside another, such as $\sin(e^x)$:

$$
\frac{d}{dx} f(g(x))
= f'(g(x))\, g'(x)
$$

This gets its own post later this week. There is a [short refresher](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/) if you want to look ahead.

## Derivatives worth knowing by heart

Each of the following can be derived from the limit definition or from the rules above. All angles are in radians. If you work in degrees, the derivatives of the six trigonometric functions, $\sin x$ to $\csc x$ in the table, pick up a factor of $\pi/180$ (about 0.01745).

Before looking at the table, try this from memory: what is the derivative of $\sin x$?

It is $\cos x$. Here is the full list.

| $f(x)$ | $f'(x)$ |
|---|---|
| $\sin x$ | $\cos x$ |
| $\cos x$ | $-\sin x$ |
| $\tan x$ | $\sec^2 x$ |
| $\cot x$ | $-\csc^2 x$ |
| $\sec x$ | $\sec x \tan x$ |
| $\csc x$ | $-\csc x \cot x$ |
| $e^x$ | $e^x$ |
| $a^x$ | $a^x \ln a$ |
| $\ln \lvert x \rvert$ | $1/x$ |
| $\sin^{-1} x$ | $\frac{1}{\sqrt{1 - x^2}}$ |

The rows for $\sin x$, $\cos x$ and $e^x$ hold for every $x$. So does the row for $a^x$, as long as $a > 0$. The others have conditions:

- $\tan x$ and $\sec x$: only where $\cos x \neq 0$.
- $\cot x$ and $\csc x$: only where $\sin x \neq 0$.
- $\ln \lvert x \rvert$: only for $x \neq 0$.
- $\sin^{-1} x$: only for $-1 < x < 1$.

Some names: $\sec x = 1/\cos x$, $\csc x = 1/\sin x$, $\cot x = \cos x / \sin x$. The notation $\sin^{-1} x$ means the inverse sine (the angle whose sine is $x$), not $1/\sin x$. And $\ln$ is the logarithm to base $e$, where $e \approx 2.718$.

**Memory aid for the minus signs.** The three names starting with "co" (cosine, cotangent, cosecant) are the three that get a minus sign. This is only an aid: the minus comes out of the limit, not out of the name.

```figure
slopes
Top: sin x from 0 to 2 pi with tangent lines at five points. Their slopes are 1, 0, minus 1, 0 and 1. Bottom: cos x, whose height at each of those points is exactly the slope of the tangent above it.
```

### Where the minus in $\frac{d}{dx} \cos x$ comes from

The addition formula gives $\cos(x + h) = \cos x \cos h - \sin x \sin h$. So

$$
\begin{aligned}
&\frac{\cos(x{+}h) - \cos x}{h} \\[4pt]
&= \cos x\,\frac{\cos h - 1}{h} \\
&\quad - \sin x\,\frac{\sin h}{h}
\end{aligned}
$$

As $h$ goes to 0, $\frac{\sin h}{h}$ goes to 1 and $\frac{\cos h - 1}{h}$ goes to 0. (At $h = 0.01$: about 0.99998 and $-0.005$.) What remains is $-\sin x$.

The same method works for sine, using $\sin(x + h) = \sin x \cos h + \cos x \sin h$, and gives $\cos x$ with a plus sign.

### Tangent from the quotient rule

Since $\tan x = \sin x / \cos x$:

$$
\begin{aligned}
&\frac{\cos x \cos x + \sin x \sin x}
     {\cos^2 x} \\[4pt]
&= \frac{1}{\cos^2 x}
 = \sec^2 x
\end{aligned}
$$

using $\sin^2 x + \cos^2 x = 1$.

### The exponential $e^x$

$e^x$ is its own derivative and its own integral ($\int e^x\, dx = e^x + C$, where $C$ is any constant and "integral" here means a function whose derivative is $e^x$). In other words, the height of the curve equals the slope of the curve at every $x$. The same property holds for every constant multiple $c\, e^x$, and for no other functions.

For a general base $a > 0$, the derivative of $a^x$ is $a^x \ln a$. With $a = e$: $\ln e = 1$, and you recover $e^x$. With $a = 2$: $\frac{d}{dx} 2^x = 2^x \ln 2$. At $x = 3$: $8 \times 0.6931 \approx 5.545$.

You can see [these rules at work on activation functions and losses](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/) in a neural network.

## Worked example: $x^2 e^x$

This is a product of two functions: $f = x^2$ and $g = e^x$. Their derivatives are $2x$ and $e^x$. Try it yourself before reading on.

By the product rule:

$$
\begin{aligned}
\frac{d}{dx}(x^2 e^x)
&= x^2 \frac{d}{dx} e^x \\
&\quad + e^x \frac{d}{dx} x^2 \\
&= x^2 e^x + e^x(2x) \\
&= e^x(x^2 + 2x)
\end{aligned}
$$

Both $x^2 e^x + 2x\, e^x$ and $e^x(x^2 + 2x)$ are correct; factoring out $e^x$ is tidier since both terms have it.

**Quick numerical check at $x = 1$.** The derivative is $e^1(1 + 2) = 3e \approx 8.155$. The chord with $h = 0.001$ gives $(1.001^2\, e^{1.001} - 1^2\, e^1)/0.001 \approx 8.164$. Close, not equal, because $h$ is not zero. This one-line check works for any derivative you compute by hand: pick an $x$, a small $h$ such as 0.001, compute $(f(x+h) - f(x))/h$, and compare.

## Which rule to use

| the function looks like | rule |
|---|---|
| a power, root, or reciprocal of $x$ | power rule |
| terms added or subtracted | one term at a time |
| a number times a function | number stays, differentiate the rest |
| two functions of $x$ multiplied | product rule |
| one function of $x$ over another | quotient rule |
| a function inside a function | chain rule |

## Symbols

| Symbol | Meaning |
|---|---|
| $h$ | horizontal gap between two points |
| $\lim_{h \to 0}$ | limit as $h$ goes to 0 |
| $f'(x)$, $\frac{df}{dx}$ | derivative of $f$ |
| $n$ | the power |
| $c$ | a constant |
| $p$, $q$ | growth of $f$ and $g$ when $x$ grows by $h$ |
| $a$, $b$ | the two values in $a^n - b^n$; in $a^x$, the base |
| $e$ | 2.718 (rounded) |
| $\ln$ | logarithm to base $e$ |

## What to remember

The derivative $f'(x)$ is the slope of the tangent to $y = f(x)$ at the point $x$, defined as the limit of the chord slope as the gap $h$ goes to zero. The power rule, $\frac{d}{dx} x^n = n\, x^{n-1}$, handles powers, roots and reciprocals once you rewrite them as $x^n$. Functions such as $\sin x$, $e^x$ and $\ln x$ have their own rows in the table of derivatives. When a function is built from simpler ones, identify the structure (sum, product, quotient, composition) and apply the matching rule. A quick chord check with a small $h$ helps catch mistakes.

## Test yourself

1. For $y = x^2$ at $x = 3$, find the slope of the chord for $h = 1$ and $h = 0.1$, then the slope of the tangent.

2. From the definition, find the derivative of $x^3$. Where does the 3 come from?

3. Differentiate $3\sqrt{x} + 5/x$ for $x > 0$ and evaluate at $x = 4$.

4. Differentiate $x \sin x$.

5. Differentiate $\frac{e^x}{x}$ for $x \neq 0$. Where is the slope zero?

6. Which rule applies to each of $x^7$, $7^x$, and $x \cdot 7^x$? Why is $x \cdot 7^{x-1}$ wrong for $7^x$?

7. Sketch $\sin x$ from 0 to $2\pi$. Mark where the slope is 1, 0 and $-1$, then draw the curve of slopes underneath.

> **Answers.**
>
> 1. The chord slope is $2(3) + h = 6 + h$. For $h = 1$: 7. For $h = 0.1$: 6.1. The tangent slope is 6.
>
> 2. $\frac{(x+h)^3 - x^3}{h}$. Factor $a^3 - b^3$: the fraction becomes $(x+h)^2 + (x+h)x + x^2$. Set $h = 0$: $x^2 + x^2 + x^2 = 3x^2$. The 3 is the number of terms in the second bracket of $a^3 - b^3$.
>
> 3. Rewrite as $3x^{1/2} + 5x^{-1}$. Derivative: $\frac{3}{2\sqrt{x}} - \frac{5}{x^2}$. At $x = 4$: $0.75 - 0.3125 = 0.4375$.
>
> 4. Product rule: $x \cos x + \sin x$. (Getting $\cos x$ alone is the slip of multiplying the two derivatives instead of using the product rule.)
>
> 5. Quotient rule: $\frac{x\, e^x - e^x}{x^2} = \frac{e^x(x - 1)}{x^2}$. The slope is zero at $x = 1$, since $e^x$ is never zero.
>
> 6. $x^7$: power rule, giving $7x^6$. $7^x$: the $a^x$ row in the table, giving $7^x \ln 7$. $x \cdot 7^x$: product rule, giving $x\, 7^x \ln 7 + 7^x$. The power rule needs the variable in the base and a fixed power; in $7^x$ the variable is in the exponent, so $x \cdot 7^{x-1}$ is wrong.
>
> 7. The slope is 1 at 0 and $2\pi$, 0 at $\pi/2$ and $3\pi/2$, and $-1$ at $\pi$. The curve of slopes is $\cos x$.

## Figures

```html figure=rise
<svg viewBox="0 0 300 212" role="img" aria-label="A curve y = f(x) with a straight line, the chord, through the points (x, f(x)) and (x + h, f(x + h)). The horizontal gap between the points is h and the vertical gap is f(x + h) minus f(x).">
  <style>.rise-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .rise-chord { fill: none; stroke: var(--accent); stroke-width: 2; } .rise-dot { fill: var(--fg); }</style>
  <path class="fig-line" d="M8 188 H292"/>
  <path class="fig-line" d="M80 151.9 V188 M180 151.9 V188" stroke-dasharray="2 3"/>
  <path class="rise-curve" d="M20 165.0 L26 164.9 L32 164.5 L38 163.8 L44 162.9 L50 161.7 L56 160.3 L62 158.6 L68 156.6 L74 154.4 L80 151.9 L86 149.2 L92 146.1 L98 142.9 L104 139.3 L110 135.5 L116 131.5 L122 127.2 L128 122.6 L134 117.7 L140 112.6 L146 107.3 L152 101.6 L158 95.7 L164 89.6 L170 83.2 L176 76.5 L182 69.6 L188 62.4 L194 54.9 L200 47.2 L206 39.2 L212 30.9"/>
  <path class="rise-chord" d="M44 180.7 L222 38.3"/>
  <path class="fig-line" d="M80 151.9 H180 V71.9"/>
  <circle class="rise-dot" cx="80" cy="151.9" r="4"/>
  <circle class="rise-dot" cx="180" cy="71.9" r="4"/>
  <text class="fig-note" x="14.0" y="136.0" xml:space="preserve">(x, f(x))</text>
  <text class="fig-note" x="50.0" y="60.0" xml:space="preserve">(x + h, f(x + h))</text>
  <text class="fig-text" x="126.7" y="166.9" xml:space="preserve">h</text>
  <text class="fig-text" x="188.0" y="118.0" xml:space="preserve">f(x + h) − f(x)</text>
  <text class="fig-text" x="228.0" y="36.0" xml:space="preserve">chord</text>
  <text class="fig-note" x="214.0" y="66.0" xml:space="preserve">y = f(x)</text>
  <text class="fig-note" x="76.7" y="203.0" xml:space="preserve">x</text>
  <text class="fig-note" x="163.5" y="203.0" xml:space="preserve">x + h</text>
</svg>
```

```html figure=chords
<svg viewBox="0 0 300 320" role="img" aria-label="Four panels of the curve y = x squared near x = 1. With h = 1 the chord has slope 3, with h = 0.5 slope 2.5, with h = 0.1 slope 2.1. In the last panel only the tangent at x = 1 is left, with slope 2.">
  <style>.chords-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .chords-line { fill: none; stroke: var(--accent); stroke-width: 2; } .chords-dot { fill: var(--fg); }</style>
  <text class="fig-note" x="8.0" y="18.0" xml:space="preserve">1  h = 1</text>
  <path class="fig-line" d="M8 140.0 H140"/>
  <path class="chords-curve" d="M12.0 140.0 L14.8 139.9 L17.6 139.8 L20.4 139.6 L23.2 139.2 L26.0 138.8 L28.8 138.2 L31.6 137.6 L34.4 136.8 L37.2 135.9 L40.0 135.0 L42.8 133.9 L45.6 132.8 L48.4 131.6 L51.2 130.2 L54.0 128.8 L56.8 127.2 L59.6 125.5 L62.4 123.8 L65.2 122.0 L68.0 120.0 L70.8 118.0 L73.6 115.8 L76.4 113.6 L79.2 111.2 L82.0 108.8 L84.8 106.2 L87.6 103.5 L90.4 100.8 L93.2 98.0 L96.0 95.0 L98.8 91.9 L101.6 88.8 L104.4 85.6 L107.2 82.2 L110.0 78.8 L112.8 75.2 L115.6 71.5 L118.4 67.8 L121.2 64.0 L124.0 60.0 L126.8 56.0 L129.6 51.8 L132.4 47.6 L135.2 43.2"/>
  <path class="fig-line" d="M40.0 140.0 L135.2 72.0" stroke-dasharray="3 3"/>
  <path class="chords-line" d="M46.7 142.8 L135.2 48.0"/>
  <circle class="chords-dot" cx="68.0" cy="120.0" r="3.5"/>
  <circle class="chords-dot" cx="124.0" cy="60.0" r="3.5"/>
  <text class="fig-text" x="12.0" y="58.0" xml:space="preserve">slope 3</text>
  <text class="fig-note" x="64.7" y="153.0" xml:space="preserve">1</text>
  <text class="fig-note" x="120.7" y="153.0" xml:space="preserve">2</text>
  <text class="fig-note" x="160.0" y="18.0" xml:space="preserve">2  h = 0.5</text>
  <path class="fig-line" d="M160 140.0 H292"/>
  <path class="chords-curve" d="M164.0 140.0 L166.8 139.9 L169.6 139.8 L172.4 139.6 L175.2 139.2 L178.0 138.8 L180.8 138.2 L183.6 137.6 L186.4 136.8 L189.2 135.9 L192.0 135.0 L194.8 133.9 L197.6 132.8 L200.4 131.6 L203.2 130.2 L206.0 128.8 L208.8 127.2 L211.6 125.5 L214.4 123.8 L217.2 122.0 L220.0 120.0 L222.8 118.0 L225.6 115.8 L228.4 113.6 L231.2 111.2 L234.0 108.8 L236.8 106.2 L239.6 103.5 L242.4 100.8 L245.2 98.0 L248.0 95.0 L250.8 91.9 L253.6 88.8 L256.4 85.6 L259.2 82.2 L262.0 78.8 L264.8 75.2 L267.6 71.5 L270.4 67.8 L273.2 64.0 L276.0 60.0 L278.8 56.0 L281.6 51.8 L284.4 47.6 L287.2 43.2"/>
  <path class="fig-line" d="M192.0 140.0 L287.2 72.0" stroke-dasharray="3 3"/>
  <path class="chords-line" d="M192.0 145.0 L287.2 60.0"/>
  <circle class="chords-dot" cx="220.0" cy="120.0" r="3.5"/>
  <circle class="chords-dot" cx="248.0" cy="95.0" r="3.5"/>
  <text class="fig-text" x="164.0" y="58.0" xml:space="preserve">slope 2.5</text>
  <text class="fig-note" x="216.7" y="153.0" xml:space="preserve">1</text>
  <text class="fig-note" x="238.1" y="153.0" xml:space="preserve">1.5</text>
  <text class="fig-note" x="8.0" y="176.0" xml:space="preserve">3  h = 0.1</text>
  <path class="fig-line" d="M8 298.0 H140"/>
  <path class="chords-curve" d="M12.0 298.0 L14.8 297.9 L17.6 297.8 L20.4 297.6 L23.2 297.2 L26.0 296.8 L28.8 296.2 L31.6 295.6 L34.4 294.8 L37.2 293.9 L40.0 293.0 L42.8 291.9 L45.6 290.8 L48.4 289.6 L51.2 288.2 L54.0 286.8 L56.8 285.2 L59.6 283.6 L62.4 281.8 L65.2 279.9 L68.0 278.0 L70.8 275.9 L73.6 273.8 L76.4 271.6 L79.2 269.2 L82.0 266.8 L84.8 264.2 L87.6 261.6 L90.4 258.8 L93.2 255.9 L96.0 253.0 L98.8 249.9 L101.6 246.8 L104.4 243.6 L107.2 240.2 L110.0 236.8 L112.8 233.2 L115.6 229.6 L118.4 225.8 L121.2 221.9 L124.0 218.0 L126.8 213.9 L129.6 209.8 L132.4 205.6 L135.2 201.2"/>
  <path class="fig-line" d="M40.0 298.0 L135.2 230.0" stroke-dasharray="3 3"/>
  <path class="chords-line" d="M40.0 299.0 L135.2 227.6"/>
  <circle class="chords-dot" cx="68.0" cy="278.0" r="3.5"/>
  <circle class="chords-dot" cx="73.6" cy="273.8" r="3.5"/>
  <text class="fig-text" x="12.0" y="216.0" xml:space="preserve">slope 2.1</text>
  <text class="fig-note" x="64.7" y="311.0" xml:space="preserve">1</text>
  <text class="fig-note" x="79.0" y="311.0" xml:space="preserve">1.1</text>
  <text class="fig-note" x="160.0" y="176.0" xml:space="preserve">4  tangent</text>
  <path class="fig-line" d="M160 298.0 H292"/>
  <path class="chords-curve" d="M164.0 298.0 L166.8 297.9 L169.6 297.8 L172.4 297.6 L175.2 297.2 L178.0 296.8 L180.8 296.2 L183.6 295.6 L186.4 294.8 L189.2 293.9 L192.0 293.0 L194.8 291.9 L197.6 290.8 L200.4 289.6 L203.2 288.2 L206.0 286.8 L208.8 285.2 L211.6 283.6 L214.4 281.8 L217.2 279.9 L220.0 278.0 L222.8 275.9 L225.6 273.8 L228.4 271.6 L231.2 269.2 L234.0 266.8 L236.8 264.2 L239.6 261.6 L242.4 258.8 L245.2 255.9 L248.0 253.0 L250.8 249.9 L253.6 246.8 L256.4 243.6 L259.2 240.2 L262.0 236.8 L264.8 233.2 L267.6 229.6 L270.4 225.8 L273.2 221.9 L276.0 218.0 L278.8 213.9 L281.6 209.8 L284.4 205.6 L287.2 201.2"/>
  <path class="chords-line" d="M192.0 298.0 L287.2 230.0"/>
  <circle class="chords-dot" cx="220.0" cy="278.0" r="3.5"/>
  <text class="fig-text" x="164.0" y="216.0" xml:space="preserve">slope 2</text>
  <text class="fig-note" x="216.7" y="311.0" xml:space="preserve">1</text>
</svg>
```

```html figure=grow
<svg viewBox="0 0 300 184" role="img" aria-label="A square of side x grows to side x + h. The added area is two strips of area x times h and a corner of area h squared. Divided by h this is 2x + h, which goes to 2x as h goes to 0.">
  <style>.grow-old { fill: var(--surface); stroke: var(--muted); } .grow-new { fill: none; stroke: var(--accent); stroke-width: 2; }</style>
  <rect class="grow-old" x="30" y="30" width="112" height="112"/>
  <rect class="grow-new" x="142" y="30" width="30" height="112"/>
  <rect class="grow-new" x="30" y="142" width="112" height="30"/>
  <rect class="fig-line" x="142" y="142" width="30" height="30" stroke-dasharray="3 3"/>
  <text class="fig-note" x="79.4" y="90.0" xml:space="preserve">x²</text>
  <text class="fig-text" x="150.4" y="90.0" xml:space="preserve">xh</text>
  <text class="fig-text" x="79.4" y="161.0" xml:space="preserve">xh</text>
  <text class="fig-note" x="150.4" y="161.0" xml:space="preserve">h²</text>
  <text class="fig-note" x="82.7" y="22.0" xml:space="preserve">x</text>
  <text class="fig-note" x="153.7" y="22.0" xml:space="preserve">h</text>
  <text class="fig-note" x="14.7" y="90.0" xml:space="preserve">x</text>
  <text class="fig-note" x="14.7" y="161.0" xml:space="preserve">h</text>
  <text class="fig-note" x="196.0" y="54.0" xml:space="preserve">added area</text>
  <text class="fig-text" x="196.0" y="70.0" xml:space="preserve">2xh + h²</text>
  <text class="fig-note" x="196.0" y="98.0" xml:space="preserve">divide by h</text>
  <text class="fig-note" x="196.0" y="114.0" xml:space="preserve">2x + h</text>
  <text class="fig-note" x="196.0" y="142.0" xml:space="preserve">h goes to 0</text>
  <text class="fig-text" x="196.0" y="158.0" xml:space="preserve">2x</text>
</svg>
```

```html figure=strips
<svg viewBox="0 0 300 158" role="img" aria-label="A rectangle with sides f and g grows by p in f and by q in g. The added area is a strip f times q, a strip g times p and a small corner p times q. Divided by h, as h goes to 0, the strips give f times g prime and g times f prime, and the corner gives 0.">
  <style>.strips-old { fill: var(--surface); stroke: var(--muted); } .strips-new { fill: none; stroke: var(--accent); stroke-width: 2; }</style>
  <rect class="strips-old" x="30" y="30" width="104" height="84"/>
  <rect class="strips-new" x="134" y="30" width="38" height="84"/>
  <rect class="strips-new" x="30" y="114" width="104" height="30"/>
  <rect class="fig-line" x="134" y="114" width="38" height="30" stroke-dasharray="3 3"/>
  <text class="fig-note" x="65.5" y="76.0" xml:space="preserve">f × g</text>
  <text class="fig-text" x="146.4" y="76.0" xml:space="preserve">gp</text>
  <text class="fig-text" x="75.4" y="133.0" xml:space="preserve">fq</text>
  <text class="fig-note" x="146.4" y="133.0" xml:space="preserve">pq</text>
  <text class="fig-note" x="78.7" y="22.0" xml:space="preserve">f</text>
  <text class="fig-note" x="149.7" y="22.0" xml:space="preserve">p</text>
  <text class="fig-note" x="14.7" y="76.0" xml:space="preserve">g</text>
  <text class="fig-note" x="14.7" y="133.0" xml:space="preserve">q</text>
  <text class="fig-note" x="190.0" y="42.0" xml:space="preserve">divide by h,</text>
  <text class="fig-note" x="190.0" y="57.0" xml:space="preserve">h goes to 0</text>
  <text class="fig-text" x="190.0" y="86.0" xml:space="preserve">fq gives f g'</text>
  <text class="fig-text" x="190.0" y="106.0" xml:space="preserve">gp gives g f'</text>
  <text class="fig-note" x="190.0" y="126.0" xml:space="preserve">pq gives 0</text>
</svg>
```

```html figure=slopes
<svg viewBox="0 0 300 276" role="img" aria-label="Top: the curve sin x from 0 to 6.28 radians with short tangents at five points. Their slopes are 1, 0, minus 1, 0 and 1. Bottom: the curve cos x, which has exactly those heights, 1, 0, minus 1, 0 and 1, at the same five points.">
  <style>.slopes-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .slopes-tan { fill: none; stroke: var(--accent); stroke-width: 2.5; } .slopes-dot { fill: var(--accent); } .slopes-pt { fill: var(--fg); }</style>
  <path class="fig-line" d="M28.0 76.0 V158.0 M87.7 38.0 V196.0 M147.4 76.0 V234.0 M207.1 114.0 V196.0 M266.8 76.0 V158.0" stroke-dasharray="2 3"/>
  <path class="fig-line" d="M14 76 H286 M14 196 H286"/>
  <path class="slopes-curve" d="M28.0 76.0 L31.3 72.7 L34.6 69.4 L37.9 66.2 L41.3 63.0 L44.6 59.9 L47.9 57.0 L51.2 54.2 L54.5 51.6 L57.8 49.1 L61.2 46.9 L64.5 44.9 L67.8 43.1 L71.1 41.6 L74.4 40.3 L77.7 39.3 L81.1 38.6 L84.4 38.1 L87.7 38.0 L91.0 38.1 L94.3 38.6 L97.6 39.3 L101.0 40.3 L104.3 41.6 L107.6 43.1 L110.9 44.9 L114.2 46.9 L117.5 49.1 L120.9 51.6 L124.2 54.2 L127.5 57.0 L130.8 59.9 L134.1 63.0 L137.4 66.2 L140.7 69.4 L144.1 72.7 L147.4 76.0 L150.7 79.3 L154.0 82.6 L157.3 85.8 L160.6 89.0 L164.0 92.1 L167.3 95.0 L170.6 97.8 L173.9 100.4 L177.2 102.9 L180.5 105.1 L183.9 107.1 L187.2 108.9 L190.5 110.4 L193.8 111.7 L197.1 112.7 L200.4 113.4 L203.8 113.9 L207.1 114.0 L210.4 113.9 L213.7 113.4 L217.0 112.7 L220.3 111.7 L223.7 110.4 L227.0 108.9 L230.3 107.1 L233.6 105.1 L236.9 102.9 L240.2 100.4 L243.5 97.8 L246.9 95.0 L250.2 92.1 L253.5 89.0 L256.8 85.8 L260.1 82.6 L263.4 79.3 L266.8 76.0"/>
  <path class="slopes-curve" d="M28.0 158.0 L31.3 158.1 L34.6 158.6 L37.9 159.3 L41.3 160.3 L44.6 161.6 L47.9 163.1 L51.2 164.9 L54.5 166.9 L57.8 169.1 L61.2 171.6 L64.5 174.2 L67.8 177.0 L71.1 179.9 L74.4 183.0 L77.7 186.2 L81.1 189.4 L84.4 192.7 L87.7 196.0 L91.0 199.3 L94.3 202.6 L97.6 205.8 L101.0 209.0 L104.3 212.1 L107.6 215.0 L110.9 217.8 L114.2 220.4 L117.5 222.9 L120.9 225.1 L124.2 227.1 L127.5 228.9 L130.8 230.4 L134.1 231.7 L137.4 232.7 L140.7 233.4 L144.1 233.9 L147.4 234.0 L150.7 233.9 L154.0 233.4 L157.3 232.7 L160.6 231.7 L164.0 230.4 L167.3 228.9 L170.6 227.1 L173.9 225.1 L177.2 222.9 L180.5 220.4 L183.9 217.8 L187.2 215.0 L190.5 212.1 L193.8 209.0 L197.1 205.8 L200.4 202.6 L203.8 199.3 L207.1 196.0 L210.4 192.7 L213.7 189.4 L217.0 186.2 L220.3 183.0 L223.7 179.9 L227.0 177.0 L230.3 174.2 L233.6 171.6 L236.9 169.1 L240.2 166.9 L243.5 164.9 L246.9 163.1 L250.2 161.6 L253.5 160.3 L256.8 159.3 L260.1 158.6 L263.4 158.1 L266.8 158.0"/>
  <path class="slopes-tan" d="M16.7 87.3 L39.3 64.7"/>
  <circle class="slopes-pt" cx="28.0" cy="76.0" r="3"/>
  <circle class="slopes-dot" cx="28.0" cy="158.0" r="4"/>
  <path class="slopes-tan" d="M71.7 38.0 L103.7 38.0"/>
  <circle class="slopes-pt" cx="87.7" cy="38.0" r="3"/>
  <circle class="slopes-dot" cx="87.7" cy="196.0" r="4"/>
  <path class="slopes-tan" d="M136.1 64.7 L158.7 87.3"/>
  <circle class="slopes-pt" cx="147.4" cy="76.0" r="3"/>
  <circle class="slopes-dot" cx="147.4" cy="234.0" r="4"/>
  <path class="slopes-tan" d="M191.1 114.0 L223.1 114.0"/>
  <circle class="slopes-pt" cx="207.1" cy="114.0" r="3"/>
  <circle class="slopes-dot" cx="207.1" cy="196.0" r="4"/>
  <path class="slopes-tan" d="M255.4 87.3 L278.1 64.7"/>
  <circle class="slopes-pt" cx="266.8" cy="76.0" r="3"/>
  <circle class="slopes-dot" cx="266.8" cy="158.0" r="4"/>
  <text class="fig-note" x="120.0" y="28.0" xml:space="preserve">sin x and its tangents</text>
  <text class="fig-note" x="101.0" y="170.0" xml:space="preserve">cos x</text>
  <text class="fig-text" x="36.0" y="154.0" xml:space="preserve">1</text>
  <text class="fig-text" x="94.7" y="190.0" xml:space="preserve">0</text>
  <text class="fig-text" x="140.8" y="251.0" xml:space="preserve">−1</text>
  <text class="fig-text" x="193.1" y="190.0" xml:space="preserve">0</text>
  <text class="fig-text" x="251.8" y="154.0" xml:space="preserve">1</text>
  <text class="fig-note" x="24.7" y="266.0" xml:space="preserve">0</text>
  <text class="fig-note" x="74.5" y="266.0" xml:space="preserve">1.57</text>
  <text class="fig-note" x="134.2" y="266.0" xml:space="preserve">3.14</text>
  <text class="fig-note" x="193.9" y="266.0" xml:space="preserve">4.71</text>
  <text class="fig-note" x="253.6" y="266.0" xml:space="preserve">6.28</text>
</svg>
```
