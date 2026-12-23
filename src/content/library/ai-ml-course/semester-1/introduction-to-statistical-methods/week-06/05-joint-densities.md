---
title: "Joint densities: two continuous variables"
date: 2026-12-05
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Extending density to two continuous variables: joint and marginal densities, independence, and integration over non-rectangular regions."
---

For two discrete variables, a [joint probability table](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/04-joint-and-marginal-distributions/) gives one probability per pair. You add cells to get probabilities. For one [continuous random variable](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/05-random-variables/), there is no list of values to work with. Instead, a [density function assigns probability through area](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/).

What happens when both things are true at once: two variables, both continuous? Suppose a server is picked at random. Let $X$ be the share of its CPU in use and $Y$ the share of its memory in use, each anywhere from 0 to 1. No table of cells can capture every pair $(x, y)$ in that square. We need a density that spreads over a plane of pairs.

## From cells to a surface

The **joint probability density function** (joint density, joint pdf) is a function $f(x, y)$ that gives a height above every point $(x, y)$ in the plane. The result is a surface. Two conditions make it a valid joint density, and both are needed:

1. $f(x, y) \ge 0$ for every $x$ and $y$.
2. The total volume under the surface is 1:

$$
\int_{-\infty}^{\infty}
\int_{-\infty}^{\infty}
f(x, y)\,dx\,dy = 1
$$

What is the density for? For any region $A$ in the plane, the probability that the pair $(X, Y)$ lands in $A$ is the volume above that region:

$$
\begin{aligned}
&P((X, Y) \in A) \\
&= \iint_A f(x, y)\,dx\,dy
\end{aligned}
$$

Here $\in$ means "is in," and $\iint_A$ is the integral over the region $A$.

With one variable, you integrate over an interval and get an area. With two variables, you integrate over a region and get a volume. Set beside a joint pmf, a joint density follows the same rules, with volume in place of adding cells:

| Joint pmf | Joint density |
|---|---|
| values never negative | heights never negative |
| cells add to 1 | volume is 1 |
| add cells in the region | integrate over the region |

One difference is critical. In the joint pmf table, $f(x, y)$ is itself a probability. In the continuous case, $f(x, y)$ is **not** a probability. It is probability per unit of area, and it may be above 1. The probability comes from multiplying height by area: for a small rectangle around $(x, y)$, the probability is approximately $f(x, y)$ times the area of that rectangle, as long as $f$ has no jump there.

A single point has no area, so its probability is 0. A line has no area either, so $P(X = Y) = 0$. This means $<$ and $\le$ give the same number on every boundary.

Outside the stated region the density is 0, which adds nothing to any integral. You only need to integrate where $f$ is above 0.

## A first example: the density $4xy$

Consider $f(x, y) = 4xy$ for $0 \le x \le 1$ and $0 \le y \le 1$, with 0 elsewhere. The region is the unit square. This is a made-up model for the server described above, where pairs near a busy CPU and a busy memory are the likeliest.

Before looking at the figure below, think about this: where in the square is the density highest, and where is it 0?

The density is highest at the corner $(1, 1)$, where $f = 4$. It is 0 along the left edge ($x = 0$) and the bottom edge ($y = 0$).

```figure
shade
The unit square seen from above, shaded by the density 4xy. A stronger colour means denser. The density is 0 along the left and bottom edges and reaches 4 at the top right corner. The outlined quarter, with x below 0.5 and y above 0.5, has probability 0.1875.
```

The outlined quarter takes up a quarter of the area, but its probability is only 0.1875, well below a quarter. We will compute that number shortly.

## How to do a double integral

A double integral is two ordinary integrals, one inside the other. You do the inner one first, [treating the other letter as a constant](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/) (the same habit used for partial derivatives). The result has only the outer letter left. Then you do the outer integral.

How do you tell which integral is inner? Look at the $d$ nearest the function. Its letter is the inner variable, and the limits on that integral sign belong to it. If you are used to nested loops, the picture is the same: the inner loop finishes completely for each fixed value of the outer variable.

We will need the [power rule for integrals](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/):

$$
\int x^n\,dx
= \frac{x^{n+1}}{n+1},
\quad n \ne -1
$$

### Checking that $4xy$ has volume 1

Take the inner integral over $y$. Because $x$ is a constant with respect to $y$, the factor $4x$ comes out of the integral:

$$
\begin{aligned}
\int_0^1 4xy\,dy
&= 4x\left[\frac{y^2}{2}\right]_0^1 \\
&= 4x \times \frac{1}{2} = 2x
\end{aligned}
$$

A useful check: the inner integral should have no $y$ left. If $y$ is still there, something went wrong.

Now the outer integral over $x$:

$$
\int_0^1 2x\,dx
= \left[x^2\right]_0^1 = 1
$$

And $4xy \ge 0$ on the square. Both conditions hold, so this is a valid joint density.

For a density that is never negative, either order of integration gives the same number. Over a rectangle, the limits are plain numbers and just swap places. Over any other region, the limits must be found again (more on this later).

There is a shortcut here. When $f$ factors as (something in $x$ only) times (something in $y$ only) and the region is a rectangle, the double integral is the product of two single integrals:

$$
\begin{aligned}
&4\int_0^1 x\,dx
\int_0^1 y\,dy \\
&= 4 \times \frac{1}{2}
  \times \frac{1}{2} = 1
\end{aligned}
$$

### A probability over a rectangle

Now for the outlined quarter in the figure. We want $P(X < 0.5,\; Y > 0.5)$, so $x$ runs from 0 to 0.5 and $y$ runs from 0.5 to 1. The inner integral over $y$:

$$
\begin{aligned}
\int_{0.5}^1 4xy\,dy
&= 4x\left[\frac{y^2}{2}
  \right]_{0.5}^1 \\
&= 4x \times \frac{3}{8}
= 1.5x
\end{aligned}
$$

The outer integral over $x$:

$$
\begin{aligned}
\int_0^{0.5} 1.5x\,dx
&= 1.5 \times \frac{0.25}{2} \\
&= 0.1875
\end{aligned}
$$

That is exactly $\frac{3}{16}$.

## Marginal densities: integrate the other variable out

In a joint pmf table, the [marginal of $X$](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/04-joint-and-marginal-distributions/) is found by adding along its row, over every value of $y$. The continuous version replaces that sum with an integral:

$$
\begin{aligned}
g(x) &= \int_{-\infty}^{\infty}
         f(x, y)\,dy \\
h(y) &= \int_{-\infty}^{\infty}
         f(x, y)\,dx
\end{aligned}
$$

Here $g$ is the **marginal density** of $X$ and $h$ is the marginal density of $Y$. They are also written $f_X(x)$ and $f_Y(y)$. To get $g(x)$, integrate over $y$. To get $h(y)$, integrate over $x$. The letter you integrate disappears.

Each marginal is a [density of one variable](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/): never negative, with area 1. That is a good check.

For $4xy$ on the unit square, the marginal of $X$ is the inner integral we already computed: $g(x) = 2x$ on $[0, 1]$. The marginal of $Y$ is the same calculation with the roles swapped:

$$
h(y) = \int_0^1 4xy\,dx = 2y
$$

on $[0, 1]$. Both are 0 elsewhere. Always state the range alongside the formula.

Before looking at the next figure, try this: fix $x = 0.6$. What is the density along that upright strip, and what is its area?

Along the strip, $f(0.6, y) = 2.4y$, which rises from 0 to 2.4 as $y$ goes from 0 to 1. The area of that triangle is $\frac{1}{2} \times 1 \times 2.4 = 1.2$. And from the marginal, $g(0.6) = 2 \times 0.6 = 1.2$. They match.

```figure
slices
Top left, the unit square with an upright strip at x = 0.6. Top right, the density along that strip, rising from 0 to 2.4, with area 1.2. Below, the marginal g(x) = 2x, whose height at 0.6 is the same 1.2.
```

One slice area equals one height of $g$. Do this for every $x$ and the heights trace out the whole marginal curve.

### Expected values

The expected value of $X$ comes from its marginal:

$$
E(X) = \int_0^1 x \cdot 2x\,dx
= \frac{2}{3}
$$

By the same calculation, $E(Y) = \frac{2}{3}$.

For a quantity that involves both variables, weight by the joint density:

$$
E(XY)
= \iint xy\,f(x, y)\,dx\,dy
$$

Here the shortcut applies again:

$$
\begin{aligned}
&4\int_0^1 x^2\,dx
\int_0^1 y^2\,dy \\
&= 4 \times \frac{1}{3}
  \times \frac{1}{3}
= \frac{4}{9}
\end{aligned}
$$

Notice that $\frac{2}{3} \times \frac{2}{3} = \frac{4}{9}$, so $E(XY) = E(X)E(Y)$. This must hold for [independent variables](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/), which brings us to the next topic.

## Independence: the density is a product

$X$ and $Y$ are **independent** when, for all $x$ and $y$:

$$
f(x, y) = g(x)\,h(y)
$$

This is the same idea as [independence for tables](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/04-joint-and-marginal-distributions/), with marginal densities in place of row and column sums.

For $4xy$: inside the square, $2x \times 2y = 4xy$. Outside, $0 = 0$. The product holds everywhere, so $X$ and $Y$ are independent.

When independence holds, any condition on $X$ alone combined with any condition on $Y$ alone lets you multiply. From the marginals, $P(X < 0.5) = 0.25$ and $P(Y > 0.5) = 0.75$, and their product is $0.25 \times 0.75 = 0.1875$, the same answer we got by integration.

You can often test independence without computing marginals. The variables are independent when both of these hold:

- Where $f$ is above 0, it equals (something in $x$ only) times (something in $y$ only). The two pieces need not be the marginals themselves: a constant factor may sit with either one.
- The region where $f$ is above 0 is a rectangle with sides parallel to the axes. The sides may run to infinity.

If the first condition fails, the variables are not independent. The same is true if the region is a single piece of any other shape, such as a triangle or a disc. (A region made of several separate rectangles needs more care: the variables can be independent only if every possible $x$ goes with every possible $y$.)

### Two exponential waiting times

Consider $f(x, y) = e^{-(x+y)}$ for $x \ge 0$ and $y \ge 0$, with 0 elsewhere. This models two [independent](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/08-independent-and-dependent-events/) waiting times.

The key algebraic fact is that exponents add when powers of the same base are multiplied: $e^{-(x+y)} = e^{-x}e^{-y}$. This already looks like a product, and the region (the quarter plane) is a rectangle. Let us verify by computing the marginal of $X$. Because $f = 0$ for $y < 0$, the integral starts at 0. The factor $e^{-x}$ is a constant with respect to $y$, so it comes out:

$$
\begin{aligned}
g(x) &= \int_0^{\infty}
  e^{-x}e^{-y}\,dy \\
&= e^{-x}\left[-e^{-y}
  \right]_0^{\infty} \\
&= e^{-x} \times 1
= e^{-x}
\end{aligned}
$$

for $x \ge 0$. By the same reasoning, $h(y) = e^{-y}$ for $y \ge 0$. Each is an [exponential density](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/) with area 1, so the total volume is $1 \times 1 = 1$: a valid joint density.

Since $g(x)h(y) = e^{-x}e^{-y} = f(x, y)$, the variables are independent.

To find $P(X < 1)$, the condition involves only $X$, so the marginal is enough:

$$
\int_0^1 e^{-x}\,dx
= 1 - e^{-1} \approx 0.6321
$$

A question that may come up: does "independent" mean the two curves never cross? No. Here $g$ and $h$ are the very same curve, and they still describe independent variables. Crossing says nothing about independence. The only test is whether $f = gh$ everywhere.

### A sum is not a product

Consider $f(x, y) = x + y$ on the unit square, with 0 elsewhere.

First, is it valid? It is never negative on the square. The inner integral over $y$ gives $x + \frac{1}{2}$, and the outer integral over $x$ gives 1. Valid.

The marginals are $g(x) = x + \frac{1}{2}$ on $[0, 1]$ and $h(y) = y + \frac{1}{2}$ on $[0, 1]$ (the formula is symmetric in $x$ and $y$).

Is it independent? At the point $(0.5, 0.5)$, $f = 1$ and $g(0.5)\,h(0.5) = 1 \times 1 = 1$. They match. But one match proves nothing.

At $(0.25, 0.25)$: $f = 0.5$, but $g(0.25)\,h(0.25) = 0.75^2 = 0.5625$. That single mismatch is enough: the variables are not independent.

The rule is: to refuse independence, find one point where $f \ne gh$ and the formulas have no jump (so they differ all around it too). To accept independence, the formulas must agree everywhere. A few matching test points are not enough.

We can confirm with expected values. Here $E(X) = E(Y) = \frac{7}{12}$. Working out $E(XY)$ gives $\frac{1}{3} = \frac{48}{144}$, while $E(X)E(Y) = \frac{49}{144}$. They are not equal, another proof that the variables are not independent (the [product rule](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/01-expectation-rules-and-variance/) $E(XY) = E(X)E(Y)$ must hold for independent variables, so its failure rules independence out).

### A bigger square with an unknown constant

Take $f(x, y) = \frac{k(x + y)}{8}$ on $0 < x < 2$, $0 < y < 2$, with 0 elsewhere. We want $k$, the marginals, and whether the variables are independent.

Inner integral over $y$:

$$
\frac{k}{8}\left[xy
+ \frac{y^2}{2}\right]_0^2
= \frac{k(x + 1)}{4}
$$

Outer integral over $x$:

$$
\frac{k}{4}\left[\frac{x^2}{2}
+ x\right]_0^2
= \frac{k}{4} \times 4 = k
$$

For the total to be 1, $k = 1$. Since $k$ is positive and $x + y > 0$ on the region, the density is valid.

The marginals are $g(x) = \frac{x + 1}{4}$ on $(0, 2)$ (this is the [density met in the post on one continuous variable](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/03-continuous-random-variables-and-density/)) and $h(y) = \frac{y + 1}{4}$ on $(0, 2)$.

At $(0.5, 0.5)$: $f = \frac{1}{8} = 0.125$, but $g(0.5)\,h(0.5) = 0.375^2 = 0.140625$. Not independent.

### Does a plus sign always mean dependent?

Not by itself. The expression $xy + x + y + 1$ looks like a sum, but it factors as $(x + 1)(y + 1)$, which is a product. Before concluding that a density is not a product, try to factor it. The form of the formula can be misleading.

### The region counts too

Consider $f(x, y) = 8xy$ on $0 < y < x < 1$, with 0 elsewhere. The region is the lower half of the unit square, below the diagonal.

The formula $8xy$ factors as $8x \cdot y$, a product. Does that make the variables independent?

```figure
half
The unit square with density 8xy below the diagonal and 0 above it. The point (0.2, 0.8) lies in the empty half, but the strip at x = 0.2 and the strip at y = 0.8 both cross the filled region.
```

No. At the point $(0.2, 0.8)$, which is above the diagonal, $f = 0$. But $g(0.2) > 0$ and $h(0.8) > 0$, because both strips cross the filled half. Their product is above 0, while $f$ is 0. The product test fails.

The meaning is clear: $y$ can never exceed $x$, so knowing $x$ limits which values of $y$ are possible. That is dependence.

Here the marginals require limits that depend on the other letter. For $g(x)$, $y$ runs from 0 to $x$:

$$
g(x) = \int_0^x 8xy\,dy
= 4x^3
$$

on $(0, 1)$. For $h(y)$, $x$ runs from $y$ to 1:

$$
h(y) = \int_y^1 8xy\,dx
= 4y(1 - y^2)
$$

on $(0, 1)$. As a check, $\int_0^1 4x^3\,dx = 1$. And $g(0.2) = 0.032$, $h(0.8) = 1.152$, both above 0, confirming the mismatch.

## Regions that are not rectangles

When the condition mixes $x$ and $y$ (like $X > Y$ or $X + Y < 3$), the region is usually not a rectangle and you need to set up the limits carefully. Here are the steps:

1. Draw where the density is above 0.
2. Draw the condition as a line, shade the side you want, and keep only the overlap with the density region.
3. Fix $x$ and draw an upright strip. Its bottom and top are the limits for $y$, which may contain $x$.
4. The range of $x$ covered by those strips gives the outer limits, which are plain numbers.
5. If the strip changes its rule somewhere, split the integral there.

The outer limits never contain a variable. The final answer is a number between 0 and 1.

### Finding $P(X > Y)$

Take $f(x, y) = \frac{x + y}{3}$ on $0 < x < 2$, $0 < y < 1$, with 0 elsewhere. We want $P(X > Y)$, the marginals, and whether the variables are independent.

The condition $X > Y$ means we want the region below the line $y = x$. Consider a strip at $x = 0.7$ and a strip at $x = 1.8$. How far up does each one go?

At $x = 0.7$, the strip is stopped by the line $y = x$ at $y = 0.7$. At $x = 1.8$, the line $y = x$ is above the rectangle, so the strip is stopped by the top of the rectangle at $y = 1$. The rule changes at $x = 1$, so we split the integral there.

```figure
below-line
The rectangle from x = 0 to 2 and y = 0 to 1, with the line y = x. Below the line, the left triangle has probability 1/6 and the right rectangle has probability 2/3.
```

**First part** ($x$ from 0 to 1, $y$ from 0 to $x$):

$$
\begin{aligned}
\int_0^x \frac{x + y}{3}\,dy
&= \frac{1}{3}\!\left(x^2
  + \frac{x^2}{2}\right) \\
&= \frac{x^2}{2}
\end{aligned}
$$

$$
\int_0^1 \frac{x^2}{2}\,dx
= \frac{1}{6}
$$

**Second part** ($x$ from 1 to 2, $y$ from 0 to 1):

$$
\begin{aligned}
\int_0^1 \frac{x + y}{3}\,dy
&= \frac{1}{3}\!\left(x
  + \frac{1}{2}\right)
\end{aligned}
$$

$$
\begin{aligned}
&\int_1^2 \frac{1}{3}\!\left(x
  + \frac{1}{2}\right)dx \\
&= \frac{1}{3}(1.5 + 0.5)
= \frac{2}{3}
\end{aligned}
$$

Adding the two parts:

$$
\begin{aligned}
P(X > Y)
&= \frac{1}{6} + \frac{2}{3} \\
&= \frac{5}{6} \approx 0.833
\end{aligned}
$$

You could also integrate in the other order, with no split needed: fix $y$, and $x$ runs from $y$ to 2. The inner integral is $\frac{1}{3}(2 + 2y - 1.5y^2)$, and integrating that over $y$ from 0 to 1 gives $\frac{1}{3}(2 + 1 - 0.5) = \frac{5}{6}$. When one order needs fewer pieces, choose that one.

A common slip: running $y$ from 0 to $x$ all the way to $x = 2$. That takes the strip outside the rectangle, counting density where it is actually 0. The integral gives $\int_0^2 \frac{x^2}{2}\,dx = \frac{4}{3}$, which is above 1 and immediately signals an error.

The marginals are $g(x) = \frac{2x + 1}{6}$ on $(0, 2)$ and:

$$
h(y) = \int_0^2
\frac{x + y}{3}\,dx
= \frac{2 + 2y}{3}
$$

on $(0, 1)$. At $(0.5, 0.25)$: $f = 0.25$, but $g(0.5)\,h(0.25) = \frac{1}{3} \times \frac{5}{6} = \frac{5}{18} \approx 0.278$. Not independent.

### A density with an unknown constant and several questions

Take $f(x, y) = k(2x + y)$ on $2 < x < 5$, $0 < y < 4$, with 0 elsewhere. We want $k$, $P(X > 2,\; Y > 3)$, $P(X > 4)$, and $P(X + Y < 3)$.

**Finding $k$.** Inner integral over $y$:

$$
\left[2xy + \frac{y^2}{2}
\right]_0^4 = 8x + 8
$$

Outer integral over $x$:

$$
\left[4x^2 + 8x\right]_2^5
= 140 - 32 = 108
$$

So $k = \frac{1}{108}$. Since $k$ is positive and $2x + y > 0$ on the region, the density is valid.

**$P(X > 2,\; Y > 3)$.** The condition $X > 2$ is always true on this region (since $x > 2$ everywhere), so this reduces to $P(Y > 3)$. Inner integral over $y$ from 3 to 4: $2x + 3.5$. Outer integral:

$$
\left[x^2 + 3.5x\right]_2^5
= 42.5 - 11 = 31.5
$$

$$
\frac{31.5}{108}
= \frac{7}{24} \approx 0.292
$$

**$P(X > 4)$.** This involves all $y$, so the inner integral is $8x + 8$ again. Outer from 4 to 5:

$$
\left[4x^2 + 8x\right]_4^5
= 140 - 96 = 44
$$

$$
\frac{44}{108}
= \frac{11}{27} \approx 0.407
$$

**$P(X + Y < 3)$.** Before looking at the figure, think about this: $x$ starts at 2 in this density. The line $X + Y = 3$ does not leave much room. What shape is left?

```figure
small-corner
The rectangle from x = 2 to 5 and y = 0 to 4, with the line x + y = 3 cutting off a small triangle in the bottom left corner. The triangle has corners (2, 0), (3, 0), and (2, 1), and probability 5/216.
```

The region is a small triangle with corners $(2, 0)$, $(3, 0)$, and $(2, 1)$. For a strip at fixed $x$, $y$ runs from 0 to $3 - x$, and $x$ runs from 2 to 3 (not from 0).

Inner integral:

$$
\begin{aligned}
&2x(3 - x) \\
&\quad+ \frac{(3 - x)^2}{2} \\
&= 4.5 + 3x - 1.5x^2
\end{aligned}
$$

Outer integral:

$$
\begin{aligned}
&\left[4.5x + 1.5x^2
  - 0.5x^3\right]_2^3 \\
&= 13.5 - 11 = 2.5
\end{aligned}
$$

$$
\frac{2.5}{108}
= \frac{5}{216} \approx 0.023
$$

A small number for a small corner.

### A shortcut for constant densities

When a density is constant on a region, its height is 1 divided by the area of the region. Then the probability of any sub-region is simply the area of that sub-region divided by the total area, with no integral needed.

On the $2 \times 1$ rectangle from the $P(X > Y)$ example, a constant density has height $\frac{1}{2}$. The region where $X > Y$ has area 1.5 (a triangle plus a rectangle), so $P(X > Y) = \frac{1.5}{2} = 0.75$.

## Looking ahead

The next post covers [conditional distributions](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-06/06-conditional-distributions/): what happens to one variable when you fix or restrict the other. The joint density and the marginals are the ingredients for that.

## Symbols

| Symbol | How to read it |
|---|---|
| $f(x, y)$ | "f of x and y", joint density, probability per unit of area |
| $\iint_A$ | "double integral over A", volume above the region A |
| $dx\,dy$ | inner letter first, then outer |
| $g(x)$ | "g of x", marginal density of X (also $f_X(x)$) |
| $h(y)$ | "h of y", marginal density of Y (also $f_Y(y)$) |
| $\in$ | "is in" |
| $E(XY)$ | "expected value of X times Y" |
| $k$, $c$, $K$ | constant to be found |

## What to remember

- A joint density is never negative, and its total volume is 1. Check both.
- Probability is volume over a region. A line or point has probability 0.
- Do the inner integral first, treating the other letter as a constant.
- A marginal is found by integrating the other variable out. Always state the range.
- Independent means $f = gh$ everywhere. For a region in one piece, that takes both a product formula and a rectangle.
- Draw the region first, then find the limits. Inner limits may contain the outer letter, but outer limits never contain a variable.

## Test yourself

1. $f(x, y) = 6x^2y$ on $0 \le x \le 1$, $0 \le y \le 1$, with 0 elsewhere. Is it valid? Find the marginals, $P(X < 0.5,\; Y > 0.5)$, whether independent, $E(X)$, $E(Y)$, and $E(XY)$.

2. $f(x, y) = \frac{k}{2}e^{-(x+y)}$ for $x > 0$, $y > 0$, with 0 elsewhere. Find $k$. Independent? Find $P(0 < X < 2,\; 0 < Y < 5)$.

3. $f(x, y) = \frac{c(x + y)}{2}$ on $0 < x < 2$, $0 < y < 3$, with 0 elsewhere. Find $c$, the marginals, $P(X < 1,\; Y < 2)$, and whether independent.

4. $f(x, y) = Kxy$ on $0 < x < 2$, $0 < y < 2$, with 0 elsewhere. Find $K$ and $P(\frac{1}{2} < X < \frac{3}{2},\; 1 < Y < 2)$.

5. $f(x, y) = e^{-(x+y)}$ for $x, y \ge 0$, with 0 elsewhere. Draw the region for $X + Y < 1$, then find $P(X + Y < 1)$.

6. Find the error: "$8xy = 8x \cdot y$, so on $0 < y < x < 1$ the variables are independent."

7. Which tool is needed (a sum over cells, one integral, or a double integral)? (a) $P(X < 1)$ when $g(x)$ is known. (b) $P(X > Y)$ for a joint density. (c) $P(X > Y)$ for a joint table.

8. From memory: draw the $2 \times 1$ rectangle and the line $y = x$, shade the region $X > Y$, and mark where the upright strip changes its rule.

> **Answers.**
>
> 1. Never negative on the square. Inner over $y$: $3x^2$, outer: 1. Valid. $g(x) = 3x^2$ on $[0, 1]$, $h(y) = 2y$ on $[0, 1]$. Product $3x^2 \times 2y = 6x^2 y = f$: independent. $P(X < 0.5,\; Y > 0.5)$ is $\frac{1}{8} \times \frac{3}{4} = \frac{3}{32}$. $E(X) = \frac{3}{4}$, $E(Y) = \frac{2}{3}$, $E(XY) = \frac{1}{2}$.
>
> 2. The double integral of $e^{-(x+y)}$ over the quarter plane is 1, so $\frac{k}{2} = 1$ and $k = 2$. The density is $e^{-x}e^{-y}$ on a quarter plane (a product on a rectangle): independent. Multiply: $(1 - e^{-2})(1 - e^{-5})$, about $0.8647 \times 0.9933 \approx 0.8588$.
>
> 3. The integral of $x + y$ over the rectangle is 15, so $\frac{15c}{2} = 1$ and $c = \frac{2}{15}$. The density is $\frac{x + y}{15}$. Marginals: $g(x) = \frac{2x + 3}{10}$ on $(0, 2)$, $h(y) = \frac{2 + 2y}{15}$ on $(0, 3)$. Inner over $y$ from 0 to 2: $\frac{2x + 2}{15}$, outer from 0 to 1: $\frac{3}{15} = 0.2$. At $(0.5, 1)$: $f = 0.1$, $gh = 0.4 \times \frac{4}{15} \approx 0.107$. Not independent.
>
> 4. The double integral is $K \int_0^2 x\,dx \int_0^2 y\,dy$, which is $K \times 2 \times 2 = 4K$, so $K = \frac{1}{4}$. The probability is $\frac{1}{4} \int_{1/2}^{3/2} x\,dx \int_1^2 y\,dy$, which is $\frac{1}{4} \times 1 \times \frac{3}{2} = \frac{3}{8}$.
>
> 5. The region is a triangle with corners $(0, 0)$, $(1, 0)$, $(0, 1)$. For fixed $x$, $y$ runs from 0 to $1 - x$. Inner: $e^{-x}(1 - e^{-(1-x)}) = e^{-x} - e^{-1}$. Outer from 0 to 1: $(1 - e^{-1}) - e^{-1}$, which is $1 - 2e^{-1} \approx 0.2642$. Independence does not help here because the condition $X + Y < 1$ mixes $x$ and $y$.
>
> 6. The region $0 < y < x < 1$ is a triangle, not a rectangle. At $(0.2, 0.8)$, $f = 0$ but both marginals are above 0 there. A product formula is not enough when the region fails the rectangle test.
>
> 7. (a) One integral of $g$. (b) A double integral over the region below the line $y = x$. (c) Add the cells where $x > y$.
>
> 8. The strip changes its rule at $x = 1$. To the left of $x = 1$, the top of the strip follows the line $y = x$. To the right, the top is the constant $y = 1$.

## Figures

```html figure=shade
<svg viewBox="0 0 300 250" role="img" aria-label="The unit square shaded by the density 4xy. The colour is weakest along the left and bottom edges, where the density is 0, and strongest at the top right corner, where it is 4. The quarter with x below 0.5 and y above 0.5 is outlined and has probability 0.1875.">
  <style>.shade-cell { fill: var(--accent); } .shade-frame { fill: none; stroke: var(--muted); } .shade-mark { fill: none; stroke: var(--fg); stroke-width: 2; }</style>
  <rect class="shade-cell" x="50" y="204" width="20" height="20" fill-opacity="0.002"/>
  <rect class="shade-cell" x="50" y="184" width="20" height="20" fill-opacity="0.006"/>
  <rect class="shade-cell" x="50" y="164" width="20" height="20" fill-opacity="0.011"/>
  <rect class="shade-cell" x="50" y="144" width="20" height="20" fill-opacity="0.015"/>
  <rect class="shade-cell" x="50" y="124" width="20" height="20" fill-opacity="0.019"/>
  <rect class="shade-cell" x="50" y="104" width="20" height="20" fill-opacity="0.023"/>
  <rect class="shade-cell" x="50" y="84" width="20" height="20" fill-opacity="0.028"/>
  <rect class="shade-cell" x="50" y="64" width="20" height="20" fill-opacity="0.032"/>
  <rect class="shade-cell" x="50" y="44" width="20" height="20" fill-opacity="0.036"/>
  <rect class="shade-cell" x="50" y="24" width="20" height="20" fill-opacity="0.040"/>
  <rect class="shade-cell" x="70" y="204" width="20" height="20" fill-opacity="0.006"/>
  <rect class="shade-cell" x="70" y="184" width="20" height="20" fill-opacity="0.019"/>
  <rect class="shade-cell" x="70" y="164" width="20" height="20" fill-opacity="0.032"/>
  <rect class="shade-cell" x="70" y="144" width="20" height="20" fill-opacity="0.045"/>
  <rect class="shade-cell" x="70" y="124" width="20" height="20" fill-opacity="0.057"/>
  <rect class="shade-cell" x="70" y="104" width="20" height="20" fill-opacity="0.070"/>
  <rect class="shade-cell" x="70" y="84" width="20" height="20" fill-opacity="0.083"/>
  <rect class="shade-cell" x="70" y="64" width="20" height="20" fill-opacity="0.096"/>
  <rect class="shade-cell" x="70" y="44" width="20" height="20" fill-opacity="0.108"/>
  <rect class="shade-cell" x="70" y="24" width="20" height="20" fill-opacity="0.121"/>
  <rect class="shade-cell" x="90" y="204" width="20" height="20" fill-opacity="0.011"/>
  <rect class="shade-cell" x="90" y="184" width="20" height="20" fill-opacity="0.032"/>
  <rect class="shade-cell" x="90" y="164" width="20" height="20" fill-opacity="0.053"/>
  <rect class="shade-cell" x="90" y="144" width="20" height="20" fill-opacity="0.074"/>
  <rect class="shade-cell" x="90" y="124" width="20" height="20" fill-opacity="0.096"/>
  <rect class="shade-cell" x="90" y="104" width="20" height="20" fill-opacity="0.117"/>
  <rect class="shade-cell" x="90" y="84" width="20" height="20" fill-opacity="0.138"/>
  <rect class="shade-cell" x="90" y="64" width="20" height="20" fill-opacity="0.159"/>
  <rect class="shade-cell" x="90" y="44" width="20" height="20" fill-opacity="0.181"/>
  <rect class="shade-cell" x="90" y="24" width="20" height="20" fill-opacity="0.202"/>
  <rect class="shade-cell" x="110" y="204" width="20" height="20" fill-opacity="0.015"/>
  <rect class="shade-cell" x="110" y="184" width="20" height="20" fill-opacity="0.045"/>
  <rect class="shade-cell" x="110" y="164" width="20" height="20" fill-opacity="0.074"/>
  <rect class="shade-cell" x="110" y="144" width="20" height="20" fill-opacity="0.104"/>
  <rect class="shade-cell" x="110" y="124" width="20" height="20" fill-opacity="0.134"/>
  <rect class="shade-cell" x="110" y="104" width="20" height="20" fill-opacity="0.164"/>
  <rect class="shade-cell" x="110" y="84" width="20" height="20" fill-opacity="0.193"/>
  <rect class="shade-cell" x="110" y="64" width="20" height="20" fill-opacity="0.223"/>
  <rect class="shade-cell" x="110" y="44" width="20" height="20" fill-opacity="0.253"/>
  <rect class="shade-cell" x="110" y="24" width="20" height="20" fill-opacity="0.283"/>
  <rect class="shade-cell" x="130" y="204" width="20" height="20" fill-opacity="0.019"/>
  <rect class="shade-cell" x="130" y="184" width="20" height="20" fill-opacity="0.057"/>
  <rect class="shade-cell" x="130" y="164" width="20" height="20" fill-opacity="0.096"/>
  <rect class="shade-cell" x="130" y="144" width="20" height="20" fill-opacity="0.134"/>
  <rect class="shade-cell" x="130" y="124" width="20" height="20" fill-opacity="0.172"/>
  <rect class="shade-cell" x="130" y="104" width="20" height="20" fill-opacity="0.210"/>
  <rect class="shade-cell" x="130" y="84" width="20" height="20" fill-opacity="0.249"/>
  <rect class="shade-cell" x="130" y="64" width="20" height="20" fill-opacity="0.287"/>
  <rect class="shade-cell" x="130" y="44" width="20" height="20" fill-opacity="0.325"/>
  <rect class="shade-cell" x="130" y="24" width="20" height="20" fill-opacity="0.363"/>
  <rect class="shade-cell" x="150" y="204" width="20" height="20" fill-opacity="0.023"/>
  <rect class="shade-cell" x="150" y="184" width="20" height="20" fill-opacity="0.070"/>
  <rect class="shade-cell" x="150" y="164" width="20" height="20" fill-opacity="0.117"/>
  <rect class="shade-cell" x="150" y="144" width="20" height="20" fill-opacity="0.164"/>
  <rect class="shade-cell" x="150" y="124" width="20" height="20" fill-opacity="0.210"/>
  <rect class="shade-cell" x="150" y="104" width="20" height="20" fill-opacity="0.257"/>
  <rect class="shade-cell" x="150" y="84" width="20" height="20" fill-opacity="0.304"/>
  <rect class="shade-cell" x="150" y="64" width="20" height="20" fill-opacity="0.351"/>
  <rect class="shade-cell" x="150" y="44" width="20" height="20" fill-opacity="0.397"/>
  <rect class="shade-cell" x="150" y="24" width="20" height="20" fill-opacity="0.444"/>
  <rect class="shade-cell" x="170" y="204" width="20" height="20" fill-opacity="0.028"/>
  <rect class="shade-cell" x="170" y="184" width="20" height="20" fill-opacity="0.083"/>
  <rect class="shade-cell" x="170" y="164" width="20" height="20" fill-opacity="0.138"/>
  <rect class="shade-cell" x="170" y="144" width="20" height="20" fill-opacity="0.193"/>
  <rect class="shade-cell" x="170" y="124" width="20" height="20" fill-opacity="0.249"/>
  <rect class="shade-cell" x="170" y="104" width="20" height="20" fill-opacity="0.304"/>
  <rect class="shade-cell" x="170" y="84" width="20" height="20" fill-opacity="0.359"/>
  <rect class="shade-cell" x="170" y="64" width="20" height="20" fill-opacity="0.414"/>
  <rect class="shade-cell" x="170" y="44" width="20" height="20" fill-opacity="0.470"/>
  <rect class="shade-cell" x="170" y="24" width="20" height="20" fill-opacity="0.525"/>
  <rect class="shade-cell" x="190" y="204" width="20" height="20" fill-opacity="0.032"/>
  <rect class="shade-cell" x="190" y="184" width="20" height="20" fill-opacity="0.096"/>
  <rect class="shade-cell" x="190" y="164" width="20" height="20" fill-opacity="0.159"/>
  <rect class="shade-cell" x="190" y="144" width="20" height="20" fill-opacity="0.223"/>
  <rect class="shade-cell" x="190" y="124" width="20" height="20" fill-opacity="0.287"/>
  <rect class="shade-cell" x="190" y="104" width="20" height="20" fill-opacity="0.351"/>
  <rect class="shade-cell" x="190" y="84" width="20" height="20" fill-opacity="0.414"/>
  <rect class="shade-cell" x="190" y="64" width="20" height="20" fill-opacity="0.478"/>
  <rect class="shade-cell" x="190" y="44" width="20" height="20" fill-opacity="0.542"/>
  <rect class="shade-cell" x="190" y="24" width="20" height="20" fill-opacity="0.606"/>
  <rect class="shade-cell" x="210" y="204" width="20" height="20" fill-opacity="0.036"/>
  <rect class="shade-cell" x="210" y="184" width="20" height="20" fill-opacity="0.108"/>
  <rect class="shade-cell" x="210" y="164" width="20" height="20" fill-opacity="0.181"/>
  <rect class="shade-cell" x="210" y="144" width="20" height="20" fill-opacity="0.253"/>
  <rect class="shade-cell" x="210" y="124" width="20" height="20" fill-opacity="0.325"/>
  <rect class="shade-cell" x="210" y="104" width="20" height="20" fill-opacity="0.397"/>
  <rect class="shade-cell" x="210" y="84" width="20" height="20" fill-opacity="0.470"/>
  <rect class="shade-cell" x="210" y="64" width="20" height="20" fill-opacity="0.542"/>
  <rect class="shade-cell" x="210" y="44" width="20" height="20" fill-opacity="0.614"/>
  <rect class="shade-cell" x="210" y="24" width="20" height="20" fill-opacity="0.686"/>
  <rect class="shade-cell" x="230" y="204" width="20" height="20" fill-opacity="0.040"/>
  <rect class="shade-cell" x="230" y="184" width="20" height="20" fill-opacity="0.121"/>
  <rect class="shade-cell" x="230" y="164" width="20" height="20" fill-opacity="0.202"/>
  <rect class="shade-cell" x="230" y="144" width="20" height="20" fill-opacity="0.283"/>
  <rect class="shade-cell" x="230" y="124" width="20" height="20" fill-opacity="0.363"/>
  <rect class="shade-cell" x="230" y="104" width="20" height="20" fill-opacity="0.444"/>
  <rect class="shade-cell" x="230" y="84" width="20" height="20" fill-opacity="0.525"/>
  <rect class="shade-cell" x="230" y="64" width="20" height="20" fill-opacity="0.606"/>
  <rect class="shade-cell" x="230" y="44" width="20" height="20" fill-opacity="0.686"/>
  <rect class="shade-cell" x="230" y="24" width="20" height="20" fill-opacity="0.767"/>
  <rect class="shade-frame" x="50" y="24" width="200" height="200"/>
  <rect class="shade-mark" x="50" y="24" width="100" height="100"/>
  <text class="fig-text" x="100" y="64" text-anchor="middle">probability</text>
  <text class="fig-text" x="100" y="79" text-anchor="middle">0.1875</text>
  <text class="fig-note" x="50" y="241" text-anchor="middle">0</text>
  <text class="fig-note" x="150" y="241" text-anchor="middle">0.5</text>
  <text class="fig-note" x="250" y="241" text-anchor="middle">1</text>
  <text class="fig-note" x="42" y="128" text-anchor="end">0.5</text>
  <text class="fig-note" x="42" y="28" text-anchor="end">1</text>
  <text class="fig-note" x="200" y="241" text-anchor="middle">x</text>
  <text class="fig-note" x="42" y="78" text-anchor="end">y</text>
  <text class="fig-note" x="250" y="15" text-anchor="end">f = 4 here</text>
  <text class="fig-note" x="56" y="216">f = 0 here</text>
</svg>
```

```html figure=slices
<svg viewBox="0 0 300 316" role="img" aria-label="Top left, the unit square with a thin upright strip at x = 0.6. Top right, the density along that strip, rising from 0 to 2.4 as y goes from 0 to 1, with area 1.2. Below, the line g(x) = 2x, whose height at 0.6 is the same 1.2.">
  <style>.slices-on { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); } .slices-frame { fill: none; stroke: var(--muted); } .slices-curve { fill: none; stroke: var(--fg); stroke-width: 2; } .slices-guide { fill: none; stroke: var(--fg); stroke-dasharray: 4 3; } .slices-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 2; }</style>
  <text class="fig-note" x="101" y="16" text-anchor="middle">the square</text>
  <rect class="slices-frame" x="36" y="28" width="130" height="130"/>
  <rect class="slices-on" x="110" y="28" width="8" height="130"/>
  <text class="fig-note" x="30" y="32" text-anchor="end">1</text>
  <text class="fig-note" x="30" y="97" text-anchor="end">y</text>
  <text class="fig-note" x="30" y="162" text-anchor="end">0</text>
  <text class="fig-note" x="196" y="16">at x = 0.6</text>
  <path class="slices-on" d="M196 158 L277.6 28 L196 28 Z"/>
  <line class="fig-line" x1="196" y1="158" x2="196" y2="28"/>
  <line class="fig-line" x1="196" y1="158" x2="288" y2="158"/>
  <line class="fig-line" x1="277.6" y1="155" x2="277.6" y2="161"/>
  <text class="fig-note" x="196" y="175" text-anchor="middle">0</text>
  <text class="fig-note" x="277.6" y="175" text-anchor="middle">2.4</text>
  <text class="fig-note" x="236.8" y="175" text-anchor="middle">f</text>
  <text class="fig-text" x="241.9" y="119">area 1.2</text>
  <line class="fig-line" x1="36" y1="290" x2="174" y2="290"/>
  <line class="fig-line" x1="36" y1="290" x2="36" y2="196"/>
  <line class="slices-curve" x1="36" y1="290" x2="166" y2="200"/>
  <line class="slices-guide" x1="114" y1="160" x2="114" y2="290"/>
  <circle class="slices-ring" cx="114" cy="236" r="4"/>
  <text class="fig-note" x="36" y="307" text-anchor="middle">0</text>
  <text class="fig-note" x="114" y="307" text-anchor="middle">0.6</text>
  <text class="fig-note" x="166" y="307" text-anchor="middle">1</text>
  <text class="fig-note" x="30" y="204" text-anchor="end">2</text>
  <text class="fig-note" x="30" y="249" text-anchor="end">g</text>
  <text class="fig-text" x="126" y="250">height 1.2</text>
  <text class="fig-note" x="174" y="204">g(x) = 2x</text>
</svg>
```

```html figure=below-line
<svg viewBox="0 0 300 178" role="img" aria-label="The rectangle x from 0 to 2, y from 0 to 1, with the line y = x. Under the line, the part with x below 1 is a triangle of probability 1/6, and the part with x above 1 is a square of probability 2/3.">
  <style>.below-line-on { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); } .below-line-grey { fill: var(--muted); fill-opacity: 0.35; stroke: var(--muted); } .below-line-frame { fill: none; stroke: var(--muted); } .below-line-curve { fill: none; stroke: var(--fg); stroke-width: 2; }</style>
  <path class="below-line-on" d="M36 150 L156 30 L156 150 Z"/>
  <rect class="below-line-grey" x="156" y="30" width="120" height="120"/>
  <rect class="below-line-frame" x="36" y="30" width="240" height="120"/>
  <line class="below-line-curve" x1="36" y1="150" x2="156" y2="30"/>
  <line class="below-line-curve" x1="120" y1="150" x2="120" y2="66"/>
  <line class="below-line-curve" x1="116" y1="150" x2="124" y2="150"/>
  <line class="below-line-curve" x1="116" y1="66" x2="124" y2="66"/>
  <line class="below-line-curve" x1="252" y1="150" x2="252" y2="30"/>
  <line class="below-line-curve" x1="248" y1="150" x2="256" y2="150"/>
  <line class="below-line-curve" x1="248" y1="30" x2="256" y2="30"/>
  <text class="fig-text" x="129.6" y="114">1/6</text>
  <text class="fig-text" x="198" y="96" text-anchor="middle">2/3</text>
  <text class="fig-note" x="72" y="60" text-anchor="middle">X below Y</text>
  <text class="fig-note" x="108" y="16" text-anchor="middle">y up to x</text>
  <text class="fig-note" x="228" y="16" text-anchor="middle">y up to 1</text>
  <text class="fig-note" x="36" y="168" text-anchor="middle">0</text>
  <text class="fig-note" x="156" y="168" text-anchor="middle">1</text>
  <text class="fig-note" x="276" y="168" text-anchor="middle">2</text>
  <text class="fig-note" x="28" y="34" text-anchor="end">1</text>
  <text class="fig-note" x="28" y="94" text-anchor="end">y</text>
  <text class="fig-note" x="96" y="168" text-anchor="middle">x</text>
</svg>
```

```html figure=small-corner
<svg viewBox="0 0 300 238" role="img" aria-label="The rectangle x from 2 to 5, y from 0 to 4, and the line x + y = 3. The line cuts off a small triangle in the bottom left corner of the rectangle, with corners (2, 0), (3, 0) and (2, 1) and probability 5/216.">
  <style>.small-corner-on { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); } .small-corner-frame { fill: none; stroke: var(--muted); } .small-corner-guide { fill: none; stroke: var(--fg); stroke-dasharray: 4 3; }</style>
  <line class="fig-line" x1="32" y1="210" x2="292" y2="210"/>
  <line class="fig-line" x1="32" y1="210" x2="32" y2="12"/>
  <rect class="small-corner-frame" x="128" y="18" width="144" height="192"/>
  <path class="small-corner-on" d="M128 210 L176 210 L128 162 Z"/>
  <line class="small-corner-guide" x1="32" y1="66" x2="176" y2="210"/>
  <text class="fig-note" x="32" y="228" text-anchor="middle">0</text>
  <text class="fig-note" x="128" y="228" text-anchor="middle">2</text>
  <text class="fig-note" x="176" y="228" text-anchor="middle">3</text>
  <text class="fig-note" x="272" y="228" text-anchor="middle">5</text>
  <text class="fig-note" x="24" y="70" text-anchor="end">3</text>
  <text class="fig-note" x="24" y="22" text-anchor="end">4</text>
  <text class="fig-note" x="224" y="228" text-anchor="middle">x</text>
  <text class="fig-note" x="24" y="118" text-anchor="end">y</text>
  <text class="fig-note" x="53.6" y="56.4">x + y = 3</text>
  <text class="fig-note" x="200" y="66" text-anchor="middle">density above 0</text>
  <line class="fig-line" x1="147.2" y1="195.6" x2="171.2" y2="157.2"/>
  <text class="fig-text" x="173.6" y="152.4">5/216</text>
  <text class="fig-note" x="42.8" y="190.8">density 0</text>
</svg>
```

```html figure=half
<svg viewBox="0 0 300 244" role="img" aria-label="The unit square cut by its diagonal. Below the diagonal the density is 8xy, above it 0. The point (0.2, 0.8) lies in the empty half, but the upright line at x = 0.2 and the level line at y = 0.8 both cross the filled half.">
  <style>.half-on { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); } .half-frame { fill: none; stroke: var(--muted); } .half-guide { fill: none; stroke: var(--fg); stroke-dasharray: 4 3; } .half-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 2; } .half-hot { stroke: var(--accent); stroke-width: 5; }</style>
  <rect class="half-frame" x="50" y="20" width="180" height="180"/>
  <path class="half-on" d="M50 200 L230 200 L230 20 Z"/>
  <line class="half-guide" x1="86" y1="56" x2="86" y2="164"/>
  <line class="half-guide" x1="86" y1="56" x2="194" y2="56"/>
  <line class="half-hot" x1="86" y1="164" x2="86" y2="200"/>
  <line class="half-hot" x1="194" y1="56" x2="230" y2="56"/>
  <circle class="half-ring" cx="86" cy="56" r="4"/>
  <text class="fig-text" x="98.6" y="92">f = 0</text>
  <text class="fig-text" x="176" y="146" text-anchor="middle">f = 8xy</text>
  <text class="fig-note" x="238" y="60">h &gt; 0</text>
  <text class="fig-note" x="86" y="235" text-anchor="middle">g &gt; 0</text>
  <text class="fig-note" x="50" y="217" text-anchor="middle">0</text>
  <text class="fig-note" x="86" y="217" text-anchor="middle">0.2</text>
  <text class="fig-note" x="230" y="217" text-anchor="middle">1</text>
  <text class="fig-note" x="42" y="60" text-anchor="end">0.8</text>
  <text class="fig-note" x="42" y="24" text-anchor="end">1</text>
  <text class="fig-note" x="158" y="217" text-anchor="middle">x</text>
  <text class="fig-note" x="42" y="132" text-anchor="end">y</text>
</svg>
```
