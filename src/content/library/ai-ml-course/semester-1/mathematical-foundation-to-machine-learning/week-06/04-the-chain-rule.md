---
title: "[Draft] The chain rule: differentiating a function inside a function"
date: 2026-12-06
description: "How to differentiate a composition of functions, one layer at a time, and why the slopes multiply."
---

You already know the [derivative](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) of $\sin x$ (it is $\cos x$), the derivative of $e^x$ (it is $e^x$ again), and the [rules for sums, products and quotients](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/). But what is the derivative of $\sin(e^x)$?

It is not a sum, not a product, not a quotient. No single row of the [table of derivatives](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) fits it. The same problem comes up with $(2x + 1)^4$: it is a fourth power, but of $2x + 1$, not of $x$, so the [power rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) does not apply directly.

What these have in common is a function inside a function. The rule for differentiating them is the **chain rule**, and machine learning uses it all the time. When you train a neural network, the network is a stack of layers, each one a function of the layer before it. [Backpropagation](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/), the method that finds how the error changes with each weight, is the chain rule applied layer after layer.

## A function inside a function

Take $\sin(e^x)$. To evaluate it at $x = 1$, you work from the inside out: first compute $e^1 = 2.718$, then compute $\sin(2.718) = 0.411$. The inner function is $g(x) = e^x$. The outer function is $f(g) = \sin g$. The whole thing is $f(g(x))$.

In Java, this is a nested call: `Math.sin(Math.exp(x))`. The inner method `exp` runs first, and its return value is passed to `sin`.

The formal name for this is **composition**. The composition of $f$ and $g$ is written $f \circ g$, read "f of g", and defined by $(f \circ g)(x) = f(g(x))$. The inner function $g$ acts on $x$ first; the outer function $f$ acts on the result.

Composition only makes sense when $g(x)$ lands in the domain of $f$, the set of values $f$ accepts. Since $\sin$ accepts every real number, $\sin(e^x)$ is defined for every $x$. But $\ln(g(x))$ would need $g(x) > 0$.

```figure
walls
Composition as nested circles. The value is worked out from the inside: start at x, pass through g, then f. The derivative is taken from the outside: f first, then g.
```

Think of $\frac{d}{dx}$ as someone who needs to reach $x$. To get there, they must pass through wall $f$ first, then wall $g$.

### Order matters, and composition is not multiplication

Swapping the order gives a different function. At $x = 1$:

- $\sin(e^x)$: $\sin(2.718) = 0.411$
- $e^{\sin x}$: $e^{0.841} = 2.320$

And composition is not a product. The product $\sin(x) \cdot e^x$ at $x = 1$ is $0.841 \times 2.718 = 2.287$, which matches neither.

## The chain rule

Suppose $g$ has a [derivative](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) at $x$, and $f$ has a derivative at the point $g(x)$. Then $f(g(x))$ has a derivative at $x$, and it is:

$$
\frac{df}{dx}
= \frac{df}{dg} \cdot \frac{dg}{dx}
$$

In the other common notation:

$$
\frac{d}{dx} f(g(x))
= f'(g(x)) \; g'(x)
$$

In words: the slope of the outer function, evaluated at the inner value, times the slope of the inner function.

The piece $\frac{df}{dg}$ means: differentiate $f$ as though $g$ were the variable. The piece $\frac{dg}{dx}$ means: differentiate $g$ with respect to $x$. And in $f'(g(x))$, you differentiate $f$ first, then substitute $g(x)$ in. The derivative $f'$ is evaluated at $g(x)$, not at $x$.

There is one more factor hiding in the background, $\frac{dx}{dx} = 1$, which changes nothing and is left out. The full chain would be $\frac{df}{dg} \cdot \frac{dg}{dx} \cdot \frac{dx}{dx}$.

Some textbooks swap the letters, putting $f$ inside and $g$ outside. The rule then reads $(g \circ f)'(x) = g'(f(x)) \, f'(x)$. It is the same rule. What matters is which function is inside and which is outside, not what letter you give each.

## Why the slopes multiply

Before looking at a picture, try this in your head: $g$ changes 2 times as fast as $x$, and $f$ changes 3 times as fast as $g$. How many times as fast as $x$ does $f$ change?

The answer is 6, not 5. The change in $g$ gets scaled by 3; it is not added to anything.

Here is a concrete case. Let $g = 2x$ and $f = 3g$. When $x$ grows by 1, $g$ grows by 2, and $f$ grows by $3 \times 2 = 6$. And indeed $f = 3(2x) = 6x$, whose slope is 6.

```figure
rates
When x grows by 1, g = 2x grows by 2 and f = 3g grows by 6. The overall slope is the product of the two individual slopes.
```

For straight lines this is exact for any step size. For curves, the slope changes from point to point, so the argument holds for smaller and smaller steps, in the limit.

More precisely: let $\Delta x$ be a small change in $x$, and let $\Delta g$ and $\Delta f$ be the changes it causes. Then

$$
\frac{\Delta f}{\Delta x}
= \frac{\Delta f}{\Delta g}
  \cdot \frac{\Delta g}{\Delta x}
$$

as long as $\Delta g \neq 0$. These are ordinary fractions, and $\Delta g$ cancels. As $\Delta x \to 0$, $\Delta g \to 0$ too, and the two ratios become the derivatives $\frac{df}{dg}$ and $\frac{dg}{dx}$.

In the expression $\frac{df}{dg} \cdot \frac{dg}{dx}$, the $dg$ only *looks* as if it cancels. It is a useful memory aid, but $\frac{df}{dg}$ is a single symbol for a limit, not a fraction you can simplify.

> **A subtlety.** The small-change argument breaks when $\Delta g$ happens to be zero for some nonzero $\Delta x$ (for instance, if $g$ is constant). Then $\frac{\Delta f}{\Delta g}$ is undefined. The full proof works around this, and the rule still holds. When $g$ is constant, $\frac{dg}{dx} = 0$, so the product is 0, and $f(g(x))$ is indeed constant with slope 0.

## Worked example: $\sin(e^x)$

Which function is computed first when you evaluate $\sin(e^x)$? The exponential, $e^x$. So $e^x$ is the inner function.

**Step 1: name the layers.** Set $g = e^x$ (inner) and $f = \sin g$ (outer). A common slip is writing $f = \sin x$. The outer function takes $g$, not $x$.

**Step 2: differentiate the outer in $g$.**

$$
\frac{df}{dg}
= \frac{d}{dg} \sin g = \cos g
$$

**Step 3: differentiate the inner in $x$.**

$$
\frac{dg}{dx}
= \frac{d}{dx} e^x = e^x
$$

**Step 4: multiply, and put $g$ back.** The question was asked in terms of $x$, so substitute $g = e^x$:

$$
\frac{df}{dx}
= \cos g \cdot e^x
= \cos(e^x) \; e^x
$$

Written as $e^x \cos(e^x)$ it is a little clearer, since there is nothing after the cosine to be misread as part of its argument.

```figure
peel
The four steps laid out as panels: name the layers, differentiate the outer, differentiate the inner, multiply and substitute back.
```

### The cosine acts only on its own bracket

The result is $\cos(e^x)$ times $e^x$. That means: compute the cosine of $e^x$, then multiply that number by $e^x$. It is not $\cos(e^x \cdot e^x) = \cos(e^{2x})$, where the second $e^x$ has been pulled inside the bracket. And it is not $\cos^2$ of anything.

At $x = 1$, the correct value is:

$$
\begin{aligned}
&\cos(2.718) \times 2.718 \\
&= -0.912 \times 2.718 \\
&= -2.478
\end{aligned}
$$

The wrong reading would give $\cos(e^2) = \cos(7.389) = 0.448$, a completely different number.

As a [chord-slope](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) check:

$$
\frac{\sin(e^{1.001})
  - \sin(e^{1})}{0.001}
= {-2.481}
$$

which is close to $-2.478$, as it should be.

### What the inner factor does

Here is a question to think about before reading on. The function $\sin(e^x)$ always stays between $-1$ and 1. Does its slope stay between $-1$ and 1 too?

No, it does not. The derivative $e^x \cos(e^x)$ has two factors. The outer factor $\cos(e^x)$ is always between $-1$ and 1, and it keeps coming back to both ends. But the inner factor $e^x$ grows without bound as $x$ grows. So the slope can be as large as you like, in either direction.

The curve $\sin(e^x)$ crosses zero where $e^x$ is a positive multiple of $\pi$. The first three crossings are at $x = \ln \pi = 1.14$, $x = \ln 2\pi = 1.84$, and $x = \ln 3\pi = 2.24$. At those crossings, the outer factor is exactly $-1$ or $1$, and the size of the slope is determined entirely by the inner factor.

| x | outer | inner | slope |
|---|---|---|---|
| 1.14 | $-1$ | 3.14 | $-3.14$ |
| 1.84 | $1$ | 6.28 | $6.28$ |
| 2.24 | $-1$ | 9.42 | $-9.42$ |

The outer factor has the same magnitude at all three points. The growing steepness comes entirely from the inner factor. Without it, the slopes would be $-1$, $1$, $-1$.

```figure
waves
The curve y = sin of e to the x, with tangent lines (blue) at its first three zero crossings. The slopes grow in size because the inner factor grows. The horizontal and vertical scales differ, so read the slopes from the numbers, not from the angles.
```

## Worked example: $(2x + 1)^4$

To show that the letters do not matter, this example deliberately swaps them. In $\sin(e^x)$, $g$ was the inner function and $f$ the outer one. From here to the end of this example, $f$ is the inner function and $g$ is the outer one.

Which function is inside? To find out, evaluate at a number, say $x = 3$. First you compute $2(3) + 1 = 7$, then $7^4 = 2401$. The part done first, $2x + 1$, is the inner function.

Set $f = 2x + 1$ (inner) and $g = f^4$ (outer). The chain rule with these letters reads:

$$
\frac{dg}{dx}
= \frac{dg}{df} \cdot \frac{df}{dx}
$$

Differentiate the outer in $f$, using the [power rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) with $f$ in place of $x$:

$$
\frac{dg}{df}
= \frac{d}{df} f^4 = 4f^3
$$

Differentiate the inner in $x$, using the [constant multiple rule and sum rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/):

$$
\frac{df}{dx}
= \frac{d}{dx}(2x + 1)
= 2 + 0 = 2
$$

Multiply and substitute $f = 2x + 1$ back:

$$
\frac{dg}{dx}
= 4f^3 \cdot 2
= 8(2x + 1)^3
$$

The most common slip is writing $4(2x + 1)^3$ and forgetting the inner slope of 2. Watch for it.

### Checking with numbers

At $x = 0$, the chain rule gives $8(1)^3 = 8$. A [chord](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) with $h = 0.001$:

$$
\frac{1.002^4 - 1}{0.001} = 8.024
$$

Close to 8, not equal, since $h$ is not zero. The forgotten-factor slip would give 4, which the chord clearly does not support.

```figure
nudge
At x = 0, a nudge of 0.001 in x produces a change of 0.002 in f, the inner function here, and 0.008024 in g, the outer one. The slopes are 2 and 4, whose product is 8.
```

### Checking by expanding

You can verify the answer by expanding $(2x + 1)^4$ and differentiating term by term:

$$
\begin{aligned}
(2x + 1)^4
&= 16x^4 + 32x^3 \\
&\quad + 24x^2 + 8x + 1
\end{aligned}
$$

Differentiating:

$$
64x^3 + 96x^2 + 48x + 8
$$

The chain rule's answer, expanded, is the same polynomial:

$$
\begin{aligned}
&8(2x + 1)^3 \\
&= 8(8x^3 + 12x^2 + 6x + 1) \\
&= 64x^3 + 96x^2 + 48x + 8
\end{aligned}
$$

The chain rule is shorter, though. For something like $(2x + 1)^{50}$, expanding is hopeless, but the chain rule is still one line: $100(2x + 1)^{49}$.

## A habit for every problem

1. Evaluate the function at a number in your head. The part done first is the inner function, the part done last is the outer function.
2. Give the inner function a letter. Write the outer function in that letter.
3. Differentiate each one in its own variable.
4. Multiply, then substitute the inner function back.

Here are four more examples, all worked with $g$ as the inner function again, as in $\sin(e^x)$.

| function | inner $g$ | outer |
|---|---|---|
| $e^{3x}$ | $3x$ | $e^g$ |
| $\sin(x^2)$ | $x^2$ | $\sin g$ |
| $\sin^2 x$ | $\sin x$ | $g^2$ |
| $\ln(x^2 + 1)$ | $x^2 + 1$ | $\ln g$ |

Multiplying the two slopes and putting $g$ back gives:

| function | derivative |
|---|---|
| $e^{3x}$ | $3e^{3x}$ |
| $\sin(x^2)$ | $2x \cos(x^2)$ |
| $\sin^2 x$ | $2 \sin x \cos x$ |
| $\ln(x^2 + 1)$ | $\frac{2x}{x^2 + 1}$ |

Notice that $\sin^2 x$ means $(\sin x)^2$. It and $\sin(x^2)$ use the same two functions in the opposite order, and they have different derivatives. All four results hold for every $x$. The last one, $\ln(x^2 + 1)$, is fine everywhere because $x^2 + 1 \geq 1$, so the argument of $\ln$ is always positive.

## More than two layers

When three functions are composed, $f(g(k(x)))$, you get one factor per layer, working from the outside in:

$$
\frac{df}{dx}
= \frac{df}{dg}
  \cdot \frac{dg}{dk}
  \cdot \frac{dk}{dx}
$$

Each function must have a derivative at the value it receives.

For example, $\sin(e^{2x})$ has three layers: $k = 2x$, $g = e^k$, $f = \sin g$. The three factors are $\cos g$, $e^k$, and 2, giving:

$$
2\,e^{2x} \cos(e^{2x})
$$

A quick check at $x = 0$: $2 \times 1 \times \cos 1 = 1.081$. A chord with $h = 0.0000001$ gives $1.081$. It matches.

This is exactly what happens in a neural network: the chain rule produces one or more factors for every layer. Each factor is a local derivative, the slope of one step on its own. In the [gradient descent post for a single neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/), you can see a chain of three such local derivatives at work.

When a function has several inputs or there are several routes from $x$ to $f$, you need the version of the chain rule for several variables. That comes later this week.

## Where the rule needs care

The chain rule requires that $g$ has a derivative at $x$ and that $f$ has a derivative at $g(x)$. When either condition is broken, the rule says nothing, though the derivative of the composition may or may not exist on its own.

Consider $\sqrt{x^2} = \lvert x \rvert$ at $x = 0$. The outer function $\sqrt{g}$ has no derivative at $g = 0$. The composition $\lvert x \rvert$ has no derivative there either (a corner).

Now consider $(\lvert x \rvert)^2 = x^2$ at $x = 0$. The inner function $\lvert x \rvert$ has no derivative at 0, so the chain rule cannot be applied at that point. Yet $x^2$ does have a derivative there (it is 0). The rule simply has nothing to say about this case.

> **A name clash.** The [chain rule of probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-03/02-the-multiplication-rule/) is a rule for the probability of several events happening together. It is a different rule that happens to share the name.

## Symbols

| Symbol | Meaning |
|---|---|
| $f \circ g$ | Composition, $f(g(x))$ |
| $g(x)$ | The inner value |
| $\frac{df}{dg}$ | Slope of $f$ with $g$ as variable |
| $f'(g(x))$ | Same thing: $f'$ at $g(x)$ |
| $\Delta x, \Delta g, \Delta f$ | Small changes |
| $h$ | Small step in $x$ for a check |
| $k$ | Innermost function (three layers) |

## What to remember

- A function inside a function: take the slope of the outer at the inner value, times the slope of the inner.
- Find the inner function by asking what gets computed first.
- The inner slope is the factor that gets forgotten.
- One factor per layer.

## Test yourself

1. Differentiate $(5 - x)^3$. What is its value at $x = 2$?

2. Differentiate $\sqrt{x^2 + 9}$. What is its value at $x = 4$?

3. For each of these, decide whether you need the chain rule, the [product rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/), or both. Then differentiate.
   - $\sin(x) \; e^x$
   - $e^{\sin x}$
   - $x \, e^{3x}$

4. Someone writes the derivative of $\sin(x^2)$ as $\cos(2x)$. What went wrong, and what is the correct answer?

5. $y$ changes 4 times as fast as $u$, and $u$ changes $-0.5$ times as fast as $x$ (it falls as $x$ rises). How fast does $y$ change with $x$, and which way?

6. From memory, draw the nested circles for $\ln(x^2 + 1)$. Mark which direction you work for the value and which for the derivative. Then differentiate.

7. The [chord slope](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) of $(2x + 1)^4$ at $x = 1$ with $h = 0.001$ is 216.22. Does that fit the chain rule?

> **Answers.**
>
> 1. Inner: $5 - x$, slope $-1$. Outer: $g^3$. By the chain rule, $3(5 - x)^2 \cdot (-1) = -3(5 - x)^2$. At $x = 2$: $-3(3)^2 = -27$.
>
> 2. Inner: $x^2 + 9$, outer: $g^{1/2}$. Derivative: $\frac{1}{2\sqrt{x^2 + 9}} \cdot 2x = \frac{x}{\sqrt{x^2 + 9}}$. At $x = 4$: $\frac{4}{\sqrt{25}} = \frac{4}{5} = 0.8$. This holds for every $x$, since $x^2 + 9$ is never zero.
>
> 3. $\sin(x)\;e^x$: product rule only. $e^x(\sin x + \cos x)$. $e^{\sin x}$: chain rule only. $e^{\sin x} \cos x$. $x\,e^{3x}$: product rule first, then chain rule for $e^{3x}$. $e^{3x} + 3x\,e^{3x} = e^{3x}(1 + 3x)$.
>
> 4. They put the derivative of the inner function inside the cosine instead of multiplying outside. The cosine keeps $x^2$ as its argument, and the $2x$ multiplies outside: $2x\cos(x^2)$.
>
> 5. $4 \times (-0.5) = -2$. For each unit $x$ rises (in small steps), $y$ falls by about 2.
>
> 6. $x$ in the middle, a circle labelled $x^2 + 1$ around it, a circle labelled $\ln$ outermost. Value: inside out. Derivative: outside in. $\frac{1}{x^2 + 1} \cdot 2x = \frac{2x}{x^2 + 1}$.
>
> 7. The chain rule gives $8(2(1) + 1)^3 = 8(3)^3 = 216$. The chord gives 216.22, which is close but not equal, since $h$ is not zero. It fits.

## Figures

```html figure=walls
<svg viewBox="0 0 300 176" role="img" aria-label="A dot x inside a circle g = e to the x, inside a larger circle f = sin g. The value is worked out from the inside: x, then g, then f. The derivative is taken from the outside: f first, then g.">
  <style>.walls-out { fill: var(--surface); stroke: var(--muted); } .walls-in { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .walls-x { fill: var(--fg); }</style>
  <circle class="walls-out" cx="82" cy="92" r="74"/>
  <circle class="walls-in" cx="82" cy="92" r="44"/>
  <circle class="walls-x" cx="82" cy="96" r="4"/>
  <text class="fig-text" x="52.3" y="34.0" xml:space="preserve">f = sin g</text>
  <text class="fig-text" x="62.2" y="70.0" xml:space="preserve">g = e<tspan dy="-4">x</tspan></text>
  <text class="fig-text" x="78.7" y="114.0" xml:space="preserve">x</text>
  <text class="fig-note" x="170.0" y="28.0" xml:space="preserve">work out the value</text>
  <text class="fig-note" x="170.0" y="44.0" xml:space="preserve">from the inside</text>
  <text class="fig-text" x="170.0" y="64.0" xml:space="preserve">x, then g, then f</text>
  <path class="fig-line" d="M170.0 92.0 L290.0 92.0"/>
  <text class="fig-note" x="170.0" y="116.0" xml:space="preserve">differentiate</text>
  <text class="fig-note" x="170.0" y="132.0" xml:space="preserve">from the outside</text>
  <text class="fig-text" x="170.0" y="152.0" xml:space="preserve">f first, then g</text>
</svg>
```

```html figure=rates
<svg viewBox="0 0 300 150" role="img" aria-label="Three boxes in a row: x, g = 2x, f = 3g. When x grows by 1, g grows by 2 and f by 6. The arrow from x to g is times 2, from g to f times 3, and from x to f times 6.">
  <defs><marker id="rates-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <rect class="fig-box" x="8.0" y="34.0" width="68.0" height="30.0" rx="3"/>
  <text class="fig-text" x="38.7" y="53.0" xml:space="preserve">x</text>
  <text class="fig-text" x="35.4" y="84.0" xml:space="preserve">+1</text>
  <rect class="fig-box" x="116.0" y="34.0" width="68.0" height="30.0" rx="3"/>
  <text class="fig-text" x="130.2" y="53.0" xml:space="preserve">g = 2x</text>
  <text class="fig-text" x="143.4" y="84.0" xml:space="preserve">+2</text>
  <rect class="fig-box" x="224.0" y="34.0" width="68.0" height="30.0" rx="3"/>
  <text class="fig-text" x="238.2" y="53.0" xml:space="preserve">f = 3g</text>
  <text class="fig-text" x="251.4" y="84.0" xml:space="preserve">+6</text>
  <path class="fig-line" d="M76.0 49.0 L116.0 49.0" marker-end="url(#rates-tip)"/>
  <text class="fig-note" x="79.5" y="26.0" xml:space="preserve">times</text>
  <text class="fig-text" x="92.7" y="40.0" xml:space="preserve">2</text>
  <path class="fig-line" d="M184.0 49.0 L224.0 49.0" marker-end="url(#rates-tip)"/>
  <text class="fig-note" x="187.5" y="26.0" xml:space="preserve">times</text>
  <text class="fig-text" x="200.7" y="40.0" xml:space="preserve">3</text>
  <text class="fig-note" x="44.4" y="104.0" xml:space="preserve">change in each when x grows by 1</text>
  <path class="fig-line" d="M42.0 122.0 L258.0 122.0"/>
  <path class="fig-line" d="M42.0 118.0 L42.0 126.0"/>
  <path class="fig-line" d="M258.0 118.0 L258.0 126.0"/>
  <text class="fig-text" x="57.6" y="140.0" xml:space="preserve">from x to f: times 2 × 3 = 6</text>
</svg>
```

```html figure=peel
<svg viewBox="0 0 300 254" role="img" aria-label="Four steps. 1: name the layers, g = e to the x and f = sin g. 2: slope of the outer in g, cos g. 3: slope of the inner in x, e to the x. 4: multiply and put g back, cos of e to the x, times e to the x.">
  <style>.peel-end { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="fig-box" x="8.0" y="6.0" width="284.0" height="54.0" rx="3"/>
  <text class="fig-text" x="18.0" y="27.0" xml:space="preserve">1</text>
  <text class="fig-note" x="38.0" y="27.0" xml:space="preserve">name the layers</text>
  <text class="fig-text" x="38.0" y="48.0" xml:space="preserve">g = e<tspan dy="-4">x</tspan></text>
  <text class="fig-text" x="150.0" y="48.0" xml:space="preserve">f = sin g</text>
  <rect class="fig-box" x="8.0" y="68.0" width="284.0" height="54.0" rx="3"/>
  <text class="fig-text" x="18.0" y="89.0" xml:space="preserve">2</text>
  <text class="fig-note" x="38.0" y="89.0" xml:space="preserve">slope of the outer, in g</text>
  <text class="fig-text" x="38.0" y="110.0" xml:space="preserve">df/dg = cos g</text>
  <rect class="fig-box" x="8.0" y="130.0" width="284.0" height="54.0" rx="3"/>
  <text class="fig-text" x="18.0" y="151.0" xml:space="preserve">3</text>
  <text class="fig-note" x="38.0" y="151.0" xml:space="preserve">slope of the inner, in x</text>
  <text class="fig-text" x="38.0" y="172.0" xml:space="preserve">dg/dx = e<tspan dy="-4">x</tspan></text>
  <rect class="peel-end" x="8.0" y="192.0" width="284.0" height="54.0" rx="3"/>
  <text class="fig-text" x="18.0" y="213.0" xml:space="preserve">4</text>
  <text class="fig-note" x="38.0" y="213.0" xml:space="preserve">multiply, put g = e<tspan dy="-4">x</tspan><tspan dy="4"> back</tspan></text>
  <text class="fig-text" x="38.0" y="234.0" xml:space="preserve">df/dx = cos(e<tspan dy="-4">x</tspan><tspan dy="4">) · e</tspan><tspan dy="-4">x</tspan></text>
</svg>
```

```html figure=waves
<svg viewBox="0 0 300 204" role="img" aria-label="The curve sin of e to the x from x = minus 0.5 to 2.5. It crosses 0 at x = 1.14, 1.84 and 2.24 with slopes minus 3.14, 6.28 and minus 9.42. The outer factor there is minus 1, 1, minus 1, and the inner factor 3.14, 6.28, 9.42.">
  <style>.waves-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .waves-tan { fill: none; stroke: var(--accent); stroke-width: 2; } .waves-dot { fill: var(--accent); }</style>
  <path class="fig-line" d="M14.0 86.0 L284.0 86.0"/>
  <path class="waves-curve" d="M14.0 59.8 L18.5 58.6 L23.0 57.4 L27.5 56.2 L32.0 55.0 L36.5 53.7 L41.0 52.4 L45.5 51.1 L50.0 49.8 L54.5 48.6 L59.0 47.3 L63.5 46.1 L68.0 44.9 L72.5 43.8 L77.0 42.8 L81.5 41.9 L86.0 41.1 L90.5 40.5 L95.0 40.1 L99.5 40.0 L104.0 40.1 L108.5 40.6 L109.6 40.8 L110.7 41.0 L111.9 41.2 L113.0 41.4 L114.1 41.7 L115.2 42.0 L116.4 42.3 L117.5 42.7 L118.6 43.1 L119.7 43.5 L120.9 44.0 L122.0 44.4 L123.1 45.0 L124.2 45.5 L125.4 46.1 L126.5 46.7 L127.6 47.3 L128.7 48.0 L129.9 48.8 L131.0 49.5 L132.1 50.3 L133.2 51.1 L134.4 52.0 L135.5 52.9 L136.6 53.9 L137.7 54.9 L138.9 55.9 L140.0 57.0 L141.1 58.1 L142.2 59.3 L143.4 60.5 L144.5 61.7 L145.6 63.0 L146.7 64.3 L147.9 65.7 L149.0 67.1 L150.1 68.5 L151.2 70.0 L152.4 71.6 L153.5 73.1 L154.6 74.7 L155.7 76.3 L156.9 78.0 L158.0 79.7 L159.1 81.4 L160.2 83.2 L161.4 85.0 L162.5 86.8 L163.6 88.6 L164.7 90.4 L165.9 92.3 L167.0 94.2 L168.1 96.1 L169.2 97.9 L170.4 99.8 L171.5 101.7 L172.6 103.6 L173.7 105.5 L174.9 107.3 L176.0 109.2 L177.1 111.0 L178.2 112.7 L179.4 114.5 L180.5 116.2 L181.6 117.8 L182.7 119.4 L183.9 121.0 L185.0 122.4 L186.1 123.8 L187.2 125.1 L188.4 126.3 L189.5 127.4 L190.6 128.4 L191.7 129.3 L192.9 130.1 L194.0 130.8 L195.1 131.3 L196.2 131.7 L197.4 131.9 L198.5 132.0 L199.6 131.9 L200.7 131.7 L201.9 131.3 L203.0 130.7 L204.1 129.9 L205.2 129.0 L206.4 127.8 L207.5 126.5 L208.6 125.0 L209.7 123.3 L210.9 121.4 L212.0 119.3 L213.1 117.0 L214.2 114.6 L215.4 112.0 L216.5 109.2 L217.6 106.3 L218.7 103.2 L219.9 100.0 L221.0 96.6 L222.1 93.2 L223.2 89.7 L224.4 86.1 L225.5 82.5 L226.6 78.8 L227.7 75.2 L228.9 71.5 L230.0 68.0 L231.1 64.5 L232.2 61.1 L233.4 57.9 L234.5 54.8 L235.6 51.9 L236.7 49.3 L237.9 46.9 L239.0 44.9 L240.1 43.1 L241.2 41.8 L242.4 40.8 L243.5 40.2 L244.6 40.0 L245.7 40.3 L246.9 41.0 L248.0 42.2 L249.1 43.9 L250.2 46.1 L251.4 48.7 L252.5 51.7 L253.6 55.3 L254.7 59.2 L255.9 63.5 L257.0 68.1 L258.1 73.0 L259.2 78.2 L260.4 83.5 L261.5 88.9 L262.6 94.3 L263.7 99.7 L264.9 105.0 L266.0 110.0 L267.1 114.7 L268.2 119.1 L269.4 122.9 L270.5 126.1 L271.6 128.8 L272.8 130.6 L273.9 131.7 L275.0 132.0 L276.1 131.4 L277.3 129.9 L278.4 127.4 L279.5 124.2 L280.6 120.0 L281.8 115.1 L282.9 109.5 L284.0 103.2"/>
  <path class="fig-line" d="M59.0 83.0 L59.0 89.0"/>
  <text class="fig-note" x="55.7" y="103.0" xml:space="preserve">0</text>
  <path class="fig-line" d="M149.0 83.0 L149.0 89.0"/>
  <text class="fig-note" x="145.7" y="103.0" xml:space="preserve">1</text>
  <path class="waves-tan" d="M146.2 60.5 L177.9 111.5"/>
  <circle class="waves-dot" cx="162.0" cy="86.0" r="3.5"/>
  <path class="fig-line" d="M162.0 144.0 L162.0 90.0" stroke-dasharray="2 3"/>
  <text class="fig-text" x="141.5" y="158.0" xml:space="preserve">−3.14</text>
  <path class="waves-tan" d="M215.5 114.6 L233.3 57.4"/>
  <circle class="waves-dot" cx="224.4" cy="86.0" r="3.5"/>
  <path class="fig-line" d="M224.4 144.0 L224.4 90.0" stroke-dasharray="2 3"/>
  <text class="fig-text" x="211.2" y="158.0" xml:space="preserve">6.28</text>
  <path class="waves-tan" d="M254.8 56.6 L267.0 115.4"/>
  <circle class="waves-dot" cx="260.9" cy="86.0" r="3.5"/>
  <path class="fig-line" d="M260.9 144.0 L260.9 90.0" stroke-dasharray="2 3"/>
  <text class="fig-text" x="248.4" y="158.0" xml:space="preserve">−9.42</text>
  <text class="fig-note" x="14.0" y="158.0" xml:space="preserve">slope there</text>
  <text class="fig-text" x="14.0" y="26.0" xml:space="preserve">y = sin(e<tspan dy="-4">x</tspan><tspan dy="4">)</tspan></text>
  <text class="fig-note" x="14.0" y="176.0" xml:space="preserve">outer factor</text>
  <text class="fig-note" x="151.4" y="176.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="221.1" y="176.0" xml:space="preserve">1</text>
  <text class="fig-note" x="258.3" y="176.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="14.0" y="194.0" xml:space="preserve">inner factor</text>
  <text class="fig-note" x="144.8" y="194.0" xml:space="preserve">3.14</text>
  <text class="fig-note" x="211.2" y="194.0" xml:space="preserve">6.28</text>
  <text class="fig-note" x="251.7" y="194.0" xml:space="preserve">9.42</text>
</svg>
```

```html figure=nudge
<svg viewBox="0 0 300 248" role="img" aria-label="x = 0 leads to f = 2x + 1 = 1 and then g = f to the 4 = 1. The slopes are 2 and 4, product 8. When x moves by 0.001, f moves by 0.002 and g by 0.008024, a ratio of 8.024.">
  <defs><marker id="nudge-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <text class="fig-note" x="8.0" y="18.0" xml:space="preserve">at x = 0</text>
  <text class="fig-note" x="186.4" y="18.0" xml:space="preserve">x moves by 0.001</text>
  <rect class="fig-box" x="8.0" y="28.0" width="170.0" height="28.0" rx="3"/>
  <text class="fig-text" x="18.0" y="46.0" xml:space="preserve">x = 0</text>
  <text class="fig-text" x="252.4" y="46.0" xml:space="preserve">+0.001</text>
  <path class="fig-line" d="M60.0 56.0 L60.0 94.0" marker-end="url(#nudge-tip)"/>
  <text class="fig-note" x="74.0" y="79.0" xml:space="preserve">slope df/dx = 2</text>
  <rect class="fig-box" x="8.0" y="94.0" width="170.0" height="28.0" rx="3"/>
  <text class="fig-text" x="18.0" y="112.0" xml:space="preserve">f = 2x + 1 = 1</text>
  <text class="fig-text" x="252.4" y="112.0" xml:space="preserve">+0.002</text>
  <path class="fig-line" d="M60.0 122.0 L60.0 160.0" marker-end="url(#nudge-tip)"/>
  <text class="fig-note" x="74.0" y="145.0" xml:space="preserve">slope dg/df = 4f<tspan dy="-4">3</tspan><tspan dy="4"> = 4</tspan></text>
  <rect class="fig-box" x="8.0" y="160.0" width="170.0" height="28.0" rx="3"/>
  <text class="fig-text" x="18.0" y="178.0" xml:space="preserve">g = f<tspan dy="-4">4</tspan><tspan dy="4"> = 1</tspan></text>
  <text class="fig-text" x="232.6" y="178.0" xml:space="preserve">+0.008024</text>
  <path class="fig-line" d="M8.0 202.0 L292.0 202.0"/>
  <text class="fig-note" x="8.0" y="220.0" xml:space="preserve">product of the slopes</text>
  <text class="fig-text" x="232.6" y="220.0" xml:space="preserve">4 × 2 = 8</text>
  <text class="fig-note" x="8.0" y="238.0" xml:space="preserve">0.008024 / 0.001</text>
  <text class="fig-text" x="259.0" y="238.0" xml:space="preserve">8.024</text>
</svg>
```
