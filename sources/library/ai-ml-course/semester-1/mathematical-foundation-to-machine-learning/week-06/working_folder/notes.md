# Week 6 handwritten notebook, typed out

Mathematical Foundations for Machine Learning, lecture 6. Typed from page pictures of
`notes.pdf` (15 pages). Pages 1 and 2 are written; 3 to 15 are blank. They hold the part taught
on 2026-12-06. The part taught on 2026-12-13 (Taylor onwards) is not in this file. Text in
square brackets was added while typing.

| Page | Topic |
| --- | --- |
| 1 | the derivative as a limit; $\frac{d}{dx}x^n$ from the definition |
| 2 | the power rule; $\sin x$, $x^5$, $x^{-2}$, $\sqrt x$ |
| 3 to 15 | blank |

## Page 1

Top right: "Lecture 06" and "6/12/26".

$$\frac{df}{dx} = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h} = \text{slope of the tangent}$$

A sketch: a curve with $A$ at $x$ and $B$ at $x + h$, the chord $AB$, and $h \to 0$.

**Find** $\frac{d}{dx}x^n$, $n \in \mathbb{N}$. $f(x + h) = (x + h)^n$.

The pattern used:

$$\begin{aligned}
a^2 - b^2 &= (a - b)(a + b) \\
a^3 - b^3 &= (a - b)(a^2 + ab + b^2) \\
a^4 - b^4 &= (a - b)(a^3 + a^2b + ab^2 + b^3) \\
a^5 - b^5 &= (a - b)(a^4 + a^3b + a^2b^2 + ab^3 + b^4)
\end{aligned}$$

In general the second bracket has $n$ terms. With $a = x + h$, $b = x$:

$$\lim_{h \to 0} \frac{(x + h - x)\left[(x + h)^{n-1} + (x + h)^{n-2}x + (x + h)^{n-3}x^2 + \dots
+ x^{n-1}\right]}{h}$$

The $h$ cancels. Put $h = 0$: $x^{n-1} + x^{n-2}x + x^{n-3}x^2 + \dots + x^{n-1}$.

## Page 2

$= x^{n-1} + x^{n-1} + \dots + x^{n-1}$ ($n$ of them), so, boxed:

$$\frac{d}{dx}x^n = n x^{n-1}$$

- $\frac{d}{dx}\sin x = \cos x$
- $\frac{d}{dx}x^5 = 5x^4$
- $\frac{d}{dx}x^{-2} = -2x^{-3} = -\frac{2}{x^3}$
- $\frac{d}{dx}\sqrt x = \frac12 x^{-1/2} = \frac{1}{2\sqrt x}$ (boxed)

[All correct. The proof on page 1 covers $n = 1, 2, 3, \dots$ only; the last two use the rule for
$n = -2$ and $n = \frac12$, which needs another proof.]

## Pages 3 to 15

Blank.
