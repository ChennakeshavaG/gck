---
title: "[Draft] The chain rule with several variables, as a row times a column"
date: 2026-12-06
description: "When a function has two inputs that both change with time, its rate of change is a sum over paths, and that sum is a matrix product."
---

The [chain rule with one variable](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/04-the-chain-rule/) multiplies two slopes: the slope of the outer function times the slope of the inner function. That covers a chain where one quantity feeds into the next. But what happens when a function has two inputs, and both of them are changing?

This comes up constantly in neural networks. A single value often feeds into several neurons, so it reaches the loss along several paths. [Backpropagation](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/) needs a rule that accounts for all of those paths at once. That rule is the multivariable chain rule, and it turns out to be a matrix product.

## A growing rectangle

A rectangle has width $x_1$ and height $x_2$. Both are growing with time $t$:

$$
x_1 = 3 + 2t, \quad x_2 = 2 + t
$$

The area is $f(x_1, x_2) = x_1 x_2$. At $t = 0$ the rectangle is 3 by 2, so the area is 6.

The width grows at 2 units per unit of time: $\frac{dx_1}{dt} = 2$. The height grows at 1 unit per unit of time: $\frac{dx_2}{dt} = 1$.

The [partial derivatives](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/) of $f$ tell us how much one extra unit of each input adds to the area, with the other input held fixed. At $t = 0$:

$$
\begin{aligned}
\frac{\partial f}{\partial x_1} &= x_2 = 2 \\
\frac{\partial f}{\partial x_2} &= x_1 = 3
\end{aligned}
$$

One unit more width adds 2 to the area. One unit more height adds 3 to the area. Before reading on: how fast does the total area grow at $t = 0$?

Take a step of $\Delta t = 0.5$. The width increases by 1 and the height by 0.5. The new rectangle is 4 by 2.5, area 10. The area gained is 4, and it comes in three pieces: a side strip worth 2 (from the extra width), a top strip worth 1.5 (from the extra height), and a small corner worth 0.5 (from both growing at once).

```figure
strips
A rectangle 3 by 2 grows by 1 in width and 0.5 in height. The gained area splits into a side strip of 2, a top strip of 1.5, and a corner of 0.5.
```

Divide the area gained by $\Delta t$ to get an average rate. As $\Delta t$ shrinks, that rate settles toward a limit:

| $\Delta t$ | area gained | gained / $\Delta t$ |
|---|---|---|
| 0.5 | 4 | 8 |
| 0.1 | 0.72 | 7.2 |
| 0.01 | 0.0702 | 7.02 |

The limit is 7. Where does it come from?

The side strip, per unit of time, contributes $x_2 \cdot \frac{dx_1}{dt} = 2 \times 2 = 4$. The top strip, per unit of time, contributes $x_1 \cdot \frac{dx_2}{dt} = 3 \times 1 = 3$. Together they give $4 + 3 = 7$.

The corner has area $2\Delta t \cdot \Delta t = 2(\Delta t)^2$. When you divide that by $\Delta t$ you get $2\Delta t$, which goes to 0. So in the limit only the two strips count.

Notice the pattern: each path from $t$ to $f$ contributes a product of two slopes, exactly as the one-variable chain rule does. Because there are two paths, those two products are added.

## The multivariable chain rule

The rule for $f(x_1, x_2)$ where $x_1$ and $x_2$ both depend on $t$ is:

$$
\frac{df}{dt} =
\frac{\partial f}{\partial x_1}
\frac{dx_1}{dt}
+ \frac{\partial f}{\partial x_2}
\frac{dx_2}{dt}
$$

**Conditions.** The rule holds when $x_1$ and $x_2$ have derivatives at $t$, and $f$ has a [tangent plane](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/) at the point $(x_1(t), x_2(t))$. A tangent plane exists whenever the partial derivatives of $f$ exist near the point and are continuous there. Every example in this post satisfies these conditions, except the one under "When the rule fails" below.

The partial derivatives of $f$ are evaluated at the point $(x_1(t), x_2(t))$, so once $x_1(t)$ and $x_2(t)$ are put in, the final answer is written entirely in $t$.

A path diagram makes the structure visible. Place $f$ at the top, the variables $x_1$ and $x_2$ in the middle, and $t$ at the bottom. A line means "depends on." Before looking at the figure: how many paths lead from $f$ down to $t$?

Two. One goes through $x_1$, the other through $x_2$. Along each path you multiply the slopes. Over all paths you add the products. This is the whole rule.

```figure
paths
Two paths from f to t. The solid path goes through x1, carrying the product of the partial derivative of f in x1 and the derivative of x1 in t. The dashed path goes through x2, carrying the corresponding product. The two are added.
```

A path diagram like this is a small [computational graph](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/).

**Why $\partial$ in some places and $d$ in others.** The function $f$ has two inputs, so its derivative in $x_1$ is a partial derivative, written with $\partial$. But $x_1$ depends on $t$ alone, so $\frac{dx_1}{dt}$ uses the ordinary $d$. After substituting $x_1(t)$ and $x_2(t)$ into $f$, the result depends on $t$ alone, so the left side is also $\frac{df}{dt}$ with an ordinary $d$.

**More than two inputs.** If $f$ has $n$ inputs $x_1, \dots, x_n$, all depending on $t$, there are $n$ paths and the rule becomes:

$$
\frac{df}{dt} =
\sum_{i=1}^{n}
\frac{\partial f}{\partial x_i}
\frac{dx_i}{dt}
$$

The same conditions apply: derivatives for every $x_i$ and a tangent plane for $f$. When $n = 1$ there is one path and this reduces to the ordinary chain rule.

### Why the paths add

A small step $\Delta t$ moves $x_1$ by $\Delta x_1$ and $x_2$ by $\Delta x_2$. The [tangent plane](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/) approximation says:

$$
\Delta f \approx
\frac{\partial f}{\partial x_1}
\Delta x_1
+ \frac{\partial f}{\partial x_2}
\Delta x_2
$$

Two small moves, two rises, added. Divide both sides by $\Delta t$:

$$
\frac{\Delta f}{\Delta t} \approx
\frac{\partial f}{\partial x_1}
\frac{\Delta x_1}{\Delta t}
+ \frac{\partial f}{\partial x_2}
\frac{\Delta x_2}{\Delta t}
$$

As $\Delta t \to 0$, the ratios become derivatives, and what the tangent plane missed (the corner of the rectangle) divided by $\Delta t$ goes to 0. That is exactly what happened with the $2(\Delta t)^2$ corner above.

A memory aid: "this path or that path" turns into a sum, the same way $P(A \cup B) = P(A) + P(B)$ in [probability](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-02/05-three-definitions-of-probability/) for mutually exclusive events (events that cannot both happen; in general the overlap $P(A \cap B)$ must be subtracted). This is an aid for remembering the shape of the rule, not the reason behind it.

**When the rule fails.** Without a tangent plane the rule can give a wrong answer. Consider $f = \frac{x_1 x_2^2}{x_1^2 + x_2^2}$ with $f(0, 0) = 0$. On both axes $f$ is 0, so both partial derivatives at $(0, 0)$ are 0. But along the line $x_1 = t$, $x_2 = t$:

$$
f = \frac{t^3}{2t^2} = \frac{t}{2}
$$

The slope is $\frac{1}{2}$, yet the formula gives $0 \cdot 1 + 0 \cdot 1 = 0$. The answer is wrong because $f$ has no tangent plane at that point.

## The sum as a row times a column

The two-path sum can be written as a [matrix product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/):

$$
\frac{df}{dt} =
\begin{bmatrix}
\frac{\partial f}{\partial x_1}
& \frac{\partial f}{\partial x_2}
\end{bmatrix}
\begin{bmatrix}
\frac{dx_1}{dt} \\[4pt]
\frac{dx_2}{dt}
\end{bmatrix}
$$

The first factor is the [gradient](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/) of $f$, written as a row ($1 \times 2$). The second factor is the column of derivatives of $x_1$ and $x_2$ in $t$ ($2 \times 1$). A row times a column multiplies first-times-first plus second-times-second, which is exactly the sum in the chain rule, and also the [dot product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/) of the two vectors.

The shapes confirm the result: $(1 \times 2)(2 \times 1) = 1 \times 1$, one number. The inner sizes match (both 2); the outer sizes give the shape of the result.

```figure
row
The gradient row (1 by 2) times the column of rates (2 by 1) gives one number, df/dt (1 by 1).
```

For the rectangle at $t = 0$:

$$
\begin{bmatrix} 2 & 3 \end{bmatrix}
\begin{bmatrix} 2 \\ 1 \end{bmatrix}
= 4 + 3 = 7
$$

This is why the gradient is written as a row in this course: it sits naturally on the left of a matrix product.

**Order matters.** [Matrix products do not commute](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/01-diagonal-matrices-and-diagonalization/) in general. Putting the column first gives a $(2 \times 1)(1 \times 2) = 2 \times 2$ matrix, which is not $\frac{df}{dt}$. The gradient of $f$ stays on the left. With ordinary numbers, the two slopes in the one-variable chain rule can be written in either order because numbers commute. With matrices, the order is fixed.

For $n$ inputs the shapes are $(1 \times n)(n \times 1)$, still one number.

## Partial derivatives follow the same rules

The [rules for ordinary derivatives](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) carry over to partial derivatives. Write $\partial$ in place of $d$ and hold the other inputs constant. In the rules below, $f$ and $g$ are any two functions that have a partial derivative in $x$ at the point.

**Product rule:**

$$
\frac{\partial}{\partial x}(fg) =
\frac{\partial f}{\partial x} g
+ f \frac{\partial g}{\partial x}
$$

**Sum rule:**

$$
\frac{\partial}{\partial x}(f + g) =
\frac{\partial f}{\partial x}
+ \frac{\partial g}{\partial x}
$$

The difference rule is the same with a minus sign.

**Chain rule with one inner function:** when $g$ is a function of one variable with a derivative at $f(x, y)$:

$$
\frac{\partial}{\partial x} g(f(x, y)) =
\frac{dg}{df}
\frac{\partial f}{\partial x}
$$

The [table of derivatives](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) carries over unchanged: $\frac{\partial}{\partial x}\sin x = \cos x$, and so on.

**Example using the product and chain rules together.** Find $\frac{\partial}{\partial x}(xy\,e^{xy})$.

The product rule splits this into two terms. The first factor is $xy$, with derivative $y$. The second is $e^{xy}$, with derivative $y\,e^{xy}$ by the chain rule:

$$
\begin{aligned}
&y\,e^{xy}
+ xy \cdot y\,e^{xy} \\
&= y\,e^{xy}(1 + xy)
\end{aligned}
$$

At $(1, 2)$ this is $6e^2 \approx 44.33$.

## Worked example: trig inputs

Let $f = x_1^2 + 2x_2$, with $x_1 = \sin t$ and $x_2 = \cos t$.

**Step 1.** Find the partial derivatives of $f$:

$$
\frac{\partial f}{\partial x_1} = 2x_1,
\quad
\frac{\partial f}{\partial x_2} = 2
$$

**Step 2.** Find the derivatives of $x_1$ and $x_2$ in $t$:

$$
\frac{dx_1}{dt} = \cos t,
\quad
\frac{dx_2}{dt} = -\sin t
$$

**Step 3.** Multiply the row by the column:

$$
\begin{aligned}
\frac{df}{dt}
&= \begin{bmatrix}
2x_1 & 2
\end{bmatrix}
\begin{bmatrix}
\cos t \\ -\sin t
\end{bmatrix} \\
&= 2x_1\cos t - 2\sin t
\end{aligned}
$$

**Step 4.** Replace $x_1$ with $\sin t$ so the answer is in $t$ alone:

$$
\begin{aligned}
\frac{df}{dt}
&= 2\sin t\cos t - 2\sin t \\
&= 2\sin t(\cos t - 1)
\end{aligned}
$$

A common slip is to leave $x_1$ in the answer. The question was in $t$, so the answer should be too.

**Check by substituting first.** Since we know the formulas, we can write $f$ directly in $t$:

$$
f = \sin^2 t + 2\cos t
$$

Differentiating this single-variable function gives $2\sin t\cos t - 2\sin t$, which matches.

Substituting first works whenever the formulas are known and simple. The chain rule is still worth having because it uses only the slopes at one point, not the full formula of $f$ in $t$. In a neural network the substituted formula would be enormous.

**Numbers at $t = 0.8$.** Here $\sin t = 0.7174$ and $\cos t = 0.6967$. The path through $x_1$ contributes $2(0.7174)(0.6967) = 0.9996$. The path through $x_2$ contributes $2(-0.7174) = -1.4347$. The sum is $-0.4351$. (The products are worked from unrounded values, then rounded.) A [chord slope](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) from $t = 0.8$ to $t = 0.801$ gives $-0.4359$, close as expected.

## Two variables at the bottom

Suppose now that $x_1$ and $x_2$ each depend on two variables $s$ and $t$, so $x_1 = x_1(s, t)$ and $x_2 = x_2(s, t)$.

How many paths lead from $f$ to $t$? Still two: one through $x_1$ and one through $x_2$. Two more paths lead to $s$.

Because there are two variables at the bottom, the notation changes. The result is $\frac{\partial f}{\partial t}$, not $\frac{df}{dt}$: we hold $s$ fixed while $t$ moves. Likewise $\frac{\partial x_1}{\partial t}$ replaces $\frac{dx_1}{dt}$.

The rule for each bottom variable is a separate sum over its own two paths:

$$
\begin{aligned}
\frac{\partial f}{\partial s}
&= \frac{\partial f}{\partial x_1}
\frac{\partial x_1}{\partial s}
+ \frac{\partial f}{\partial x_2}
\frac{\partial x_2}{\partial s} \\[6pt]
\frac{\partial f}{\partial t}
&= \frac{\partial f}{\partial x_1}
\frac{\partial x_1}{\partial t}
+ \frac{\partial f}{\partial x_2}
\frac{\partial x_2}{\partial t}
\end{aligned}
$$

**Conditions.** The partial derivatives of $x_1$ and $x_2$ in $s$ and $t$ must exist at the point, and $f$ must have a tangent plane at $(x_1, x_2)$.

```figure
ends
The path diagram drawn twice. Left: two paths from f to s. Right: two paths from f to t. The upper slopes are the same in both; only the lower slopes change.
```

## Both at once: row times matrix

The two sums above can be computed in a single matrix product:

$$
\begin{aligned}
&\begin{bmatrix}
\frac{\partial f}{\partial s}
& \frac{\partial f}{\partial t}
\end{bmatrix} \\[4pt]
&= \begin{bmatrix}
\frac{\partial f}{\partial x_1}
& \frac{\partial f}{\partial x_2}
\end{bmatrix}
\begin{bmatrix}
\frac{\partial x_1}{\partial s}
& \frac{\partial x_1}{\partial t} \\[4pt]
\frac{\partial x_2}{\partial s}
& \frac{\partial x_2}{\partial t}
\end{bmatrix}
\end{aligned}
$$

The first factor is the gradient of $f$, the same $1 \times 2$ row as before. The second factor is a $2 \times 2$ matrix holding the derivatives of $x_1$ and $x_2$: row 1 for $x_1$, row 2 for $x_2$, column 1 for $s$, column 2 for $t$.

The shapes are $(1 \times 2)(2 \times 2) = 1 \times 2$: one entry for $s$ and one for $t$. Try multiplying it out and comparing with the two sums above.

**Example.** Take $f = x_1^2 + 2x_2$ again, now with $x_1 = st$ and $x_2 = s - t$. At $s = 2$, $t = 3$: $x_1 = 6$ and $x_2 = -1$.

The gradient of $f$ at that point is $[2x_1,\; 2] = [12,\; 2]$.

The matrix of derivatives is:

$$
\begin{bmatrix}
t & s \\ 1 & -1
\end{bmatrix}
= \begin{bmatrix}
3 & 2 \\ 1 & -1
\end{bmatrix}
$$

Multiply:

$$
\begin{aligned}
\frac{\partial f}{\partial s}
&= 12 \times 3 + 2 \times 1 = 38 \\
\frac{\partial f}{\partial t}
&= 12 \times 2 + 2 \times (-1) = 22
\end{aligned}
$$

The result is $[38,\; 22]$.

```figure
grid
The gradient row [12, 2] times the 2 by 2 matrix gives [38, 22]. The t column and the t entry of the result are highlighted.
```

**Check.** Substituting gives $f = s^2t^2 + 2s - 2t$. Then $\frac{\partial f}{\partial s} = 2st^2 + 2 = 38$ and $\frac{\partial f}{\partial t} = 2s^2t - 2 = 22$. Both match exactly.

The column order ($s$ then $t$, or $t$ then $s$) is a choice; either works as long as the result is read in the same order.

## Worked example: a composition through two coordinates

Define $h(t) = f(g(t))$, where $f(\mathbf{x}) = e^{x_1 x_2^2}$ and $g$ gives a column of two coordinates from one number $t$:

$$
\mathbf{x} =
\begin{bmatrix} x_1 \\ x_2 \end{bmatrix}
= g(t) =
\begin{bmatrix}
t\cos t \\ t\sin t
\end{bmatrix}
$$

The [composition](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/04-the-chain-rule/) $h = f \circ g$ takes $t$ in, feeds it through $g$ to get $x_1$ and $x_2$, and then through $f$ to get one number. Since $h$ depends on one variable, we write $\frac{dh}{dt}$.

What are the shapes of the two factors in the matrix product? The gradient of $f$ is $1 \times 2$ (a row of partial derivatives), and the column of derivatives of $x_1$, $x_2$ in $t$ is $2 \times 1$. The path diagram has the same shape as before: two paths from $f$ to $t$, one through $x_1$ and one through $x_2$. Here $g$ is the pair $(x_1, x_2)$ itself, not a separate step in the diagram.

**Step 1.** The gradient of $f$. The exponent $x_1 x_2^2$ is the [inner function](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/04-the-chain-rule/), and $e^{(\cdot)}$ is the outer function:

$$
\begin{aligned}
\frac{\partial f}{\partial x_1}
&= x_2^2\,e^{x_1 x_2^2} \\
\frac{\partial f}{\partial x_2}
&= 2x_1 x_2\,e^{x_1 x_2^2}
\end{aligned}
$$

**Step 2.** The derivatives of $x_1$ and $x_2$ in $t$, using the [product rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/):

$$
\begin{aligned}
\frac{dx_1}{dt}
&= \cos t - t\sin t \\
\frac{dx_2}{dt}
&= \sin t + t\cos t
\end{aligned}
$$

**Step 3.** Row times column:

$$
\begin{aligned}
\frac{dh}{dt}
&= e^{x_1 x_2^2}\big[
x_2^2(\cos t - t\sin t) \\
&\quad + 2x_1 x_2
(\sin t + t\cos t)\big]
\end{aligned}
$$

where $x_1 = t\cos t$ and $x_2 = t\sin t$. Written fully in $t$, the exponent becomes $x_1 x_2^2 = t^3 \cos t \sin^2 t$.

**Numbers at $t = 0.8$.**

| piece | value |
|---|---|
| $x_1,\; x_2$ | 0.5574, 0.5739 |
| $e^{x_1 x_2^2}$ | 1.2015 |
| gradient of $f$ | [0.3957, 0.7686] |
| $\frac{dx_1}{dt},\; \frac{dx_2}{dt}$ | 0.1228, 1.2747 |
| path through $x_1$ | 0.0486 |
| path through $x_2$ | 0.9798 |
| $\frac{dh}{dt}$ | 1.0284 |

A chord slope from $t = 0.8$ to $t = 0.801$ gives 1.0301, close as expected.

At $t = 0.8$ nearly all the change in $h$ comes through the $x_2$ path.

## Symbols

| Symbol | Meaning |
|---|---|
| $f(x_1, x_2)$ | outer function |
| $x_1, x_2$ | inputs to $f$, functions of $t$ (or of $s$ and $t$) |
| $t, s$ | variables at the bottom |
| $\Delta t$ | small step in $t$ |
| $\Delta x_1, \Delta x_2, \Delta f$ | changes caused by $\Delta t$ |
| $\frac{\partial f}{\partial x_1}$ | slope of $f$ in $x_1$, with $x_2$ held |
| $\frac{dx_1}{dt}$ | ordinary derivative |
| $g(t)$ | column holding $x_1$ and $x_2$ |
| $h$ | $f$ after $g$ |
| $\mathbf{x}$ | column of the inputs |

## What to remember

- Multiply along a path, add over the paths.
- The gradient of $f$ as a row, times the column (or matrix) of the derivatives of $x_1, x_2$, gives the chain rule as a matrix product.
- For the slope of $f$ in a variable at the bottom: use $d$ when it is the only one there, $\partial$ when there are several. The slopes of $f$ in $x_1$ and $x_2$ are always written with $\partial$.
- The rule needs a tangent plane for $f$ and derivatives for $x_1, x_2$. Continuous partial derivatives of $f$ near the point are enough for the tangent plane.

## Test yourself

1. $f = x_1^2 x_2$, $x_1 = t^2$, $x_2 = t^3$. Find $\frac{df}{dt}$ by the chain rule, then check by substituting.

2. At some moment the gradient of $f$ is $[5, -1]$, $\frac{dx_1}{dt} = 2$, $\frac{dx_2}{dt} = 4$. How fast does $f$ change?

3. Someone writes only $\frac{df}{dt} = \frac{\partial f}{\partial x_1}\frac{dx_1}{dt}$ for a function $f(x_1, x_2)$. What is missing, and when does the short form still give the right number?

4. $f$ has three inputs, each depending on $s$ and $t$. What are the shapes of the two factors and of the result?

5. From memory: draw the path diagram for $f(x_1, x_2)$ with $x_1$ and $x_2$ both depending on $s$ and $t$. How many paths in all, and how many lead to $s$? Is the slope of $f$ in $s$ written with $d$ or $\partial$?

6. One path or two: which rule fits $e^{\sin t}$, and which fits $x_1 x_2$ with $x_1 = t$, $x_2 = \sin t$? Find both derivatives.

7. What is the gradient of $f = x_1^2 + 2x_2$ at $(3, 5)$? Why does the 5 not appear?

> **Answers.**
>
> 1. $\frac{df}{dt} = 2x_1 x_2 \cdot 2t + x_1^2 \cdot 3t^2$. With $x_1 = t^2$ and $x_2 = t^3$ this is $4t^6 + 3t^6 = 7t^6$. Substituting: $f = t^7$, derivative $7t^6$. Same.
>
> 2. $5 \times 2 + (-1) \times 4 = 6$.
>
> 3. The path through $x_2$ is missing: $\frac{\partial f}{\partial x_2}\frac{dx_2}{dt}$. The short form gives the right number when that term is 0 at the point, for example when $x_2$ is not changing ($\frac{dx_2}{dt} = 0$).
>
> 4. $(1 \times 3)(3 \times 2) = 1 \times 2$.
>
> 5. $f$ on top, $x_1$ and $x_2$ in the middle, $s$ and $t$ at the bottom, each $x$ joined to both $s$ and $t$. Four paths in all, two to $s$. The slope of $f$ in $s$ is written with $\partial$ because $t$ is also at the bottom.
>
> 6. $e^{\sin t}$: one path (one inner function), slopes multiplied, derivative is $e^{\sin t}\cos t$. $x_1 x_2$ with $x_1 = t$, $x_2 = \sin t$: two paths, derivative is $x_2 \cdot 1 + x_1 \cos t = \sin t + t\cos t$, which is also the product rule.
>
> 7. $[6, 2]$. The 5 does not appear because $f$ is a straight line in $x_2$ with slope 2 everywhere, so the partial derivative in $x_2$ does not depend on the value of $x_2$. The partial derivative in $x_1$ is $2x_1$, which has no $x_2$ in it either.

## Figures

```html figure=strips
<svg viewBox="0 0 300 176" role="img" aria-label="A rectangle 3 wide and 2 high, area 6, grows by 1 in width and 0.5 in height. The new area is a side strip of 2, a top strip of 1.5 and a small corner of 0.5.">
  <style>.strips-one { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); } .strips-two { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); } .strips-corner { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; }</style>
  <rect class="fig-box" x="66.0" y="48.0" width="144.0" height="96.0"/>
  <rect class="strips-one" x="210.0" y="48.0" width="48.0" height="96.0"/>
  <rect class="strips-two" x="66.0" y="24.0" width="144.0" height="24.0"/>
  <rect class="strips-corner" x="210.0" y="24.0" width="48.0" height="24.0"/>
  <text class="fig-text" x="134.7" y="100.0" xml:space="preserve">6</text>
  <text class="fig-text" x="230.7" y="100.0" xml:space="preserve">2</text>
  <text class="fig-text" x="128.1" y="40.0" xml:space="preserve">1.5</text>
  <text class="fig-note" x="224.1" y="40.0" xml:space="preserve">0.5</text>
  <text class="fig-note" x="118.2" y="162.0" xml:space="preserve">x<tspan dy="4">1</tspan><tspan dy="-4"> = 3</tspan></text>
  <text class="fig-text" x="227.4" y="162.0" xml:space="preserve">+1</text>
  <text class="fig-note" x="18.4" y="100.0" xml:space="preserve">x<tspan dy="4">2</tspan><tspan dy="-4"> = 2</tspan></text>
  <text class="fig-text" x="31.6" y="40.0" xml:space="preserve">+0.5</text>
</svg>
```

```html figure=paths
<svg viewBox="0 0 300 240" role="img" aria-label="A diagram with f at the top, x1 and x2 in the middle and t at the bottom. The path through x1 carries the product of df by dx1 and dx1 by dt. The path through x2 carries the product of df by dx2 and dx2 by dt. The two products are added.">
  <style>.paths-one { fill: none; stroke: var(--accent); stroke-width: 2; } .paths-two { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; } .paths-del { fill: none; stroke: var(--fg); stroke-width: 1; stroke-linecap: round; }</style>
  <path class="paths-one" d="M142.0 37.0 L86.0 83.0"/>
  <path class="paths-one" d="M86.0 109.0 L142.0 155.0"/>
  <text class="fig-text" x="58.4" y="60.0" xml:space="preserve"> f/ x<tspan dy="4">1</tspan></text>
  <path class="paths-del" d="M59.8 53.0 C60.6 51.4 64.1 51.2 64.1 56.0 C64.1 58.6 63.0 60.0 61.5 60.0 C60.1 60.0 59.4 59.0 59.4 57.8 C59.4 56.2 60.5 55.1 61.8 55.1 C63.0 55.1 63.9 56.0 64.0 57.0 M79.6 53.0 C80.4 51.4 83.9 51.2 83.9 56.0 C83.9 58.6 82.8 60.0 81.3 60.0 C79.9 60.0 79.2 59.0 79.2 57.8 C79.2 56.2 80.3 55.1 81.6 55.1 C82.8 55.1 83.7 56.0 83.8 57.0"/>
  <text class="fig-text" x="58.4" y="140.0" xml:space="preserve">dx<tspan dy="4">1</tspan><tspan dy="-4">/dt</tspan></text>
  <path class="paths-two" d="M158.0 37.0 L214.0 83.0"/>
  <path class="paths-two" d="M214.0 109.0 L158.0 155.0"/>
  <text class="fig-text" x="202.0" y="60.0" xml:space="preserve"> f/ x<tspan dy="4">2</tspan></text>
  <path class="paths-del" d="M203.4 53.0 C204.2 51.4 207.7 51.2 207.7 56.0 C207.7 58.6 206.6 60.0 205.1 60.0 C203.7 60.0 203.0 59.0 203.0 57.8 C203.0 56.2 204.1 55.1 205.4 55.1 C206.6 55.1 207.5 56.0 207.6 57.0 M223.2 53.0 C224.0 51.4 227.5 51.2 227.5 56.0 C227.5 58.6 226.4 60.0 224.9 60.0 C223.5 60.0 222.8 59.0 222.8 57.8 C222.8 56.2 223.9 55.1 225.2 55.1 C226.4 55.1 227.3 56.0 227.4 57.0"/>
  <text class="fig-text" x="202.0" y="140.0" xml:space="preserve">dx<tspan dy="4">2</tspan><tspan dy="-4">/dt</tspan></text>
  <rect class="fig-box" x="133.0" y="11.0" width="34.0" height="26.0" rx="3"/>
  <text class="fig-text" x="146.7" y="28.0" xml:space="preserve">f</text>
  <rect class="fig-box" x="69.0" y="83.0" width="34.0" height="26.0" rx="3"/>
  <text class="fig-text" x="79.4" y="100.0" xml:space="preserve">x<tspan dy="4">1</tspan></text>
  <rect class="fig-box" x="197.0" y="83.0" width="34.0" height="26.0" rx="3"/>
  <text class="fig-text" x="207.4" y="100.0" xml:space="preserve">x<tspan dy="4">2</tspan></text>
  <rect class="fig-box" x="133.0" y="155.0" width="34.0" height="26.0" rx="3"/>
  <text class="fig-text" x="146.7" y="172.0" xml:space="preserve">t</text>
  <text class="fig-text" x="25.5" y="212.0" xml:space="preserve"> f/ x<tspan dy="4">1</tspan><tspan dy="-4"> · dx</tspan><tspan dy="4">1</tspan><tspan dy="-4">/dt</tspan></text>
  <path class="paths-del" d="M26.9 205.0 C27.7 203.4 31.2 203.2 31.2 208.0 C31.2 210.6 30.1 212.0 28.6 212.0 C27.2 212.0 26.5 211.0 26.5 209.8 C26.5 208.2 27.6 207.1 28.9 207.1 C30.1 207.1 31.0 208.0 31.1 209.0 M46.7 205.0 C47.5 203.4 51.0 203.2 51.0 208.0 C51.0 210.6 49.9 212.0 48.4 212.0 C47.0 212.0 46.3 211.0 46.3 209.8 C46.3 208.2 47.4 207.1 48.7 207.1 C49.9 207.1 50.8 208.0 50.9 209.0"/>
  <text class="fig-text" x="146.7" y="212.0" xml:space="preserve">+</text>
  <text class="fig-text" x="175.5" y="212.0" xml:space="preserve"> f/ x<tspan dy="4">2</tspan><tspan dy="-4"> · dx</tspan><tspan dy="4">2</tspan><tspan dy="-4">/dt</tspan></text>
  <path class="paths-del" d="M176.9 205.0 C177.7 203.4 181.2 203.2 181.2 208.0 C181.2 210.6 180.1 212.0 178.6 212.0 C177.2 212.0 176.5 211.0 176.5 209.8 C176.5 208.2 177.6 207.1 178.9 207.1 C180.1 207.1 181.0 208.0 181.1 209.0 M196.7 205.0 C197.5 203.4 201.0 203.2 201.0 208.0 C201.0 210.6 199.9 212.0 198.4 212.0 C197.0 212.0 196.3 211.0 196.3 209.8 C196.3 208.2 197.4 207.1 198.7 207.1 C199.9 207.1 200.8 208.0 200.9 209.0"/>
  <text class="fig-note" x="25.5" y="230.0" xml:space="preserve">path through x<tspan dy="4">1</tspan></text>
  <text class="fig-note" x="175.5" y="230.0" xml:space="preserve">path through x<tspan dy="4">2</tspan></text>
</svg>
```

```html figure=row
<svg viewBox="0 0 300 126" role="img" aria-label="A row of two entries, df by dx1 and df by dx2, shape 1 by 2, times a column of two entries, dx1 by dt and dx2 by dt, shape 2 by 1, gives one number, df by dt, shape 1 by 1.">
  <style>.row-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .row-del { fill: none; stroke: var(--fg); stroke-width: 1; stroke-linecap: round; }</style>
  <rect class="fig-box" x="12.0" y="46.0" width="54.0" height="32.0"/>
  <text class="fig-text" x="19.2" y="66.0" xml:space="preserve"> f/ x<tspan dy="4">1</tspan></text>
  <path class="row-del" d="M20.6 59.0 C21.4 57.4 24.9 57.2 24.9 62.0 C24.9 64.6 23.8 66.0 22.3 66.0 C20.9 66.0 20.2 65.0 20.2 63.8 C20.2 62.2 21.3 61.1 22.6 61.1 C23.8 61.1 24.7 62.0 24.8 63.0 M40.4 59.0 C41.2 57.4 44.7 57.2 44.7 62.0 C44.7 64.6 43.6 66.0 42.1 66.0 C40.7 66.0 40.0 65.0 40.0 63.8 C40.0 62.2 41.1 61.1 42.4 61.1 C43.6 61.1 44.5 62.0 44.6 63.0"/>
  <rect class="fig-box" x="66.0" y="46.0" width="54.0" height="32.0"/>
  <text class="fig-text" x="73.2" y="66.0" xml:space="preserve"> f/ x<tspan dy="4">2</tspan></text>
  <path class="row-del" d="M74.6 59.0 C75.4 57.4 78.9 57.2 78.9 62.0 C78.9 64.6 77.8 66.0 76.3 66.0 C74.9 66.0 74.2 65.0 74.2 63.8 C74.2 62.2 75.3 61.1 76.6 61.1 C77.8 61.1 78.7 62.0 78.8 63.0 M94.4 59.0 C95.2 57.4 98.7 57.2 98.7 62.0 C98.7 64.6 97.6 66.0 96.1 66.0 C94.7 66.0 94.0 65.0 94.0 63.8 C94.0 62.2 95.1 61.1 96.4 61.1 C97.6 61.1 98.5 62.0 98.6 63.0"/>
  <text class="fig-note" x="126.7" y="66.0" xml:space="preserve">×</text>
  <rect class="fig-box" x="140.0" y="30.0" width="56.0" height="32.0"/>
  <text class="fig-text" x="148.2" y="50.0" xml:space="preserve">dx<tspan dy="4">1</tspan><tspan dy="-4">/dt</tspan></text>
  <rect class="fig-box" x="140.0" y="62.0" width="56.0" height="32.0"/>
  <text class="fig-text" x="148.2" y="82.0" xml:space="preserve">dx<tspan dy="4">2</tspan><tspan dy="-4">/dt</tspan></text>
  <text class="fig-note" x="207.7" y="66.0" xml:space="preserve">=</text>
  <rect class="row-hot" x="226.0" y="46.0" width="56.0" height="32.0"/>
  <text class="fig-text" x="237.5" y="66.0" xml:space="preserve">df/dt</text>
  <text class="fig-note" x="39.6" y="18.0" xml:space="preserve">gradient</text>
  <text class="fig-note" x="151.5" y="18.0" xml:space="preserve">rates</text>
  <text class="fig-text" x="49.5" y="116.0" xml:space="preserve">1 × 2</text>
  <text class="fig-text" x="151.5" y="116.0" xml:space="preserve">2 × 1</text>
  <text class="fig-text" x="237.5" y="116.0" xml:space="preserve">1 × 1</text>
</svg>
```

```html figure=ends
<svg viewBox="0 0 300 204" role="img" aria-label="The path diagram drawn twice. Left: two paths from f to s, through x1 and through x2. Right: two paths from f to t, through x1 and through x2. Each lower step is a partial derivative, of x1 or x2, by s on the left and by t on the right.">
  <style>.ends-one { fill: none; stroke: var(--accent); stroke-width: 2; } .ends-two { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; } .ends-del { fill: none; stroke: var(--fg); stroke-width: 1; stroke-linecap: round; }</style>
  <path class="ends-one" d="M67.0 57.0 L45.0 99.0"/>
  <path class="ends-one" d="M45.0 125.0 L67.0 167.0"/>
  <text class="fig-text" x="6.4" y="78.0" xml:space="preserve"> f/ x<tspan dy="4">1</tspan></text>
  <path class="ends-del" d="M7.8 71.0 C8.6 69.4 12.1 69.2 12.1 74.0 C12.1 76.6 11.0 78.0 9.5 78.0 C8.1 78.0 7.4 77.0 7.4 75.8 C7.4 74.2 8.5 73.1 9.8 73.1 C11.0 73.1 11.9 74.0 12.0 75.0 M27.6 71.0 C28.4 69.4 31.9 69.2 31.9 74.0 C31.9 76.6 30.8 78.0 29.3 78.0 C27.9 78.0 27.2 77.0 27.2 75.8 C27.2 74.2 28.3 73.1 29.6 73.1 C30.8 73.1 31.7 74.0 31.8 75.0"/>
  <text class="fig-text" x="6.4" y="154.0" xml:space="preserve"> x<tspan dy="4">1</tspan><tspan dy="-4">/ s</tspan></text>
  <path class="ends-del" d="M7.8 147.0 C8.6 145.4 12.1 145.2 12.1 150.0 C12.1 152.6 11.0 154.0 9.5 154.0 C8.1 154.0 7.4 153.0 7.4 151.8 C7.4 150.2 8.5 149.1 9.8 149.1 C11.0 149.1 11.9 150.0 12.0 151.0 M34.2 147.0 C35.0 145.4 38.5 145.2 38.5 150.0 C38.5 152.6 37.4 154.0 35.9 154.0 C34.5 154.0 33.8 153.0 33.8 151.8 C33.8 150.2 34.9 149.1 36.2 149.1 C37.4 149.1 38.3 150.0 38.4 151.0"/>
  <path class="ends-two" d="M83.0 57.0 L105.0 99.0"/>
  <path class="ends-two" d="M105.0 125.0 L83.0 167.0"/>
  <text class="fig-text" x="104.0" y="78.0" xml:space="preserve"> f/ x<tspan dy="4">2</tspan></text>
  <path class="ends-del" d="M105.4 71.0 C106.2 69.4 109.7 69.2 109.7 74.0 C109.7 76.6 108.6 78.0 107.1 78.0 C105.7 78.0 105.0 77.0 105.0 75.8 C105.0 74.2 106.1 73.1 107.4 73.1 C108.6 73.1 109.5 74.0 109.6 75.0 M125.2 71.0 C126.0 69.4 129.5 69.2 129.5 74.0 C129.5 76.6 128.4 78.0 126.9 78.0 C125.5 78.0 124.8 77.0 124.8 75.8 C124.8 74.2 125.9 73.1 127.2 73.1 C128.4 73.1 129.3 74.0 129.4 75.0"/>
  <text class="fig-text" x="104.0" y="154.0" xml:space="preserve"> x<tspan dy="4">2</tspan><tspan dy="-4">/ s</tspan></text>
  <path class="ends-del" d="M105.4 147.0 C106.2 145.4 109.7 145.2 109.7 150.0 C109.7 152.6 108.6 154.0 107.1 154.0 C105.7 154.0 105.0 153.0 105.0 151.8 C105.0 150.2 106.1 149.1 107.4 149.1 C108.6 149.1 109.5 150.0 109.6 151.0 M131.8 147.0 C132.6 145.4 136.1 145.2 136.1 150.0 C136.1 152.6 135.0 154.0 133.5 154.0 C132.1 154.0 131.4 153.0 131.4 151.8 C131.4 150.2 132.5 149.1 133.8 149.1 C135.0 149.1 135.9 150.0 136.0 151.0"/>
  <rect class="fig-box" x="58.0" y="31.0" width="34.0" height="26.0" rx="3"/>
  <text class="fig-text" x="71.7" y="48.0" xml:space="preserve">f</text>
  <rect class="fig-box" x="28.0" y="99.0" width="34.0" height="26.0" rx="3"/>
  <text class="fig-text" x="38.4" y="116.0" xml:space="preserve">x<tspan dy="4">1</tspan></text>
  <rect class="fig-box" x="88.0" y="99.0" width="34.0" height="26.0" rx="3"/>
  <text class="fig-text" x="98.4" y="116.0" xml:space="preserve">x<tspan dy="4">2</tspan></text>
  <rect class="fig-box" x="58.0" y="167.0" width="34.0" height="26.0" rx="3"/>
  <text class="fig-text" x="71.7" y="184.0" xml:space="preserve">s</text>
  <text class="fig-note" x="35.4" y="18.0" xml:space="preserve">only s moves</text>
  <path class="ends-one" d="M217.0 57.0 L195.0 99.0"/>
  <path class="ends-one" d="M195.0 125.0 L217.0 167.0"/>
  <text class="fig-text" x="156.4" y="78.0" xml:space="preserve"> f/ x<tspan dy="4">1</tspan></text>
  <path class="ends-del" d="M157.8 71.0 C158.6 69.4 162.1 69.2 162.1 74.0 C162.1 76.6 161.0 78.0 159.5 78.0 C158.1 78.0 157.4 77.0 157.4 75.8 C157.4 74.2 158.5 73.1 159.8 73.1 C161.0 73.1 161.9 74.0 162.0 75.0 M177.6 71.0 C178.4 69.4 181.9 69.2 181.9 74.0 C181.9 76.6 180.8 78.0 179.3 78.0 C177.9 78.0 177.2 77.0 177.2 75.8 C177.2 74.2 178.3 73.1 179.6 73.1 C180.8 73.1 181.7 74.0 181.8 75.0"/>
  <text class="fig-text" x="156.4" y="154.0" xml:space="preserve"> x<tspan dy="4">1</tspan><tspan dy="-4">/ t</tspan></text>
  <path class="ends-del" d="M157.8 147.0 C158.6 145.4 162.1 145.2 162.1 150.0 C162.1 152.6 161.0 154.0 159.5 154.0 C158.1 154.0 157.4 153.0 157.4 151.8 C157.4 150.2 158.5 149.1 159.8 149.1 C161.0 149.1 161.9 150.0 162.0 151.0 M184.2 147.0 C185.0 145.4 188.5 145.2 188.5 150.0 C188.5 152.6 187.4 154.0 185.9 154.0 C184.5 154.0 183.8 153.0 183.8 151.8 C183.8 150.2 184.9 149.1 186.2 149.1 C187.4 149.1 188.3 150.0 188.4 151.0"/>
  <path class="ends-two" d="M233.0 57.0 L255.0 99.0"/>
  <path class="ends-two" d="M255.0 125.0 L233.0 167.0"/>
  <text class="fig-text" x="254.0" y="78.0" xml:space="preserve"> f/ x<tspan dy="4">2</tspan></text>
  <path class="ends-del" d="M255.4 71.0 C256.2 69.4 259.7 69.2 259.7 74.0 C259.7 76.6 258.6 78.0 257.1 78.0 C255.7 78.0 255.0 77.0 255.0 75.8 C255.0 74.2 256.1 73.1 257.4 73.1 C258.6 73.1 259.5 74.0 259.6 75.0 M275.2 71.0 C276.0 69.4 279.5 69.2 279.5 74.0 C279.5 76.6 278.4 78.0 276.9 78.0 C275.5 78.0 274.8 77.0 274.8 75.8 C274.8 74.2 275.9 73.1 277.2 73.1 C278.4 73.1 279.3 74.0 279.4 75.0"/>
  <text class="fig-text" x="254.0" y="154.0" xml:space="preserve"> x<tspan dy="4">2</tspan><tspan dy="-4">/ t</tspan></text>
  <path class="ends-del" d="M255.4 147.0 C256.2 145.4 259.7 145.2 259.7 150.0 C259.7 152.6 258.6 154.0 257.1 154.0 C255.7 154.0 255.0 153.0 255.0 151.8 C255.0 150.2 256.1 149.1 257.4 149.1 C258.6 149.1 259.5 150.0 259.6 151.0 M281.8 147.0 C282.6 145.4 286.1 145.2 286.1 150.0 C286.1 152.6 285.0 154.0 283.5 154.0 C282.1 154.0 281.4 153.0 281.4 151.8 C281.4 150.2 282.5 149.1 283.8 149.1 C285.0 149.1 285.9 150.0 286.0 151.0"/>
  <rect class="fig-box" x="208.0" y="31.0" width="34.0" height="26.0" rx="3"/>
  <text class="fig-text" x="221.7" y="48.0" xml:space="preserve">f</text>
  <rect class="fig-box" x="178.0" y="99.0" width="34.0" height="26.0" rx="3"/>
  <text class="fig-text" x="188.4" y="116.0" xml:space="preserve">x<tspan dy="4">1</tspan></text>
  <rect class="fig-box" x="238.0" y="99.0" width="34.0" height="26.0" rx="3"/>
  <text class="fig-text" x="248.4" y="116.0" xml:space="preserve">x<tspan dy="4">2</tspan></text>
  <rect class="fig-box" x="208.0" y="167.0" width="34.0" height="26.0" rx="3"/>
  <text class="fig-text" x="221.7" y="184.0" xml:space="preserve">t</text>
  <text class="fig-note" x="185.4" y="18.0" xml:space="preserve">only t moves</text>
</svg>
```

```html figure=grid
<svg viewBox="0 0 300 138" role="img" aria-label="The row [12, 2], shape 1 by 2, times the matrix with rows [3, 2] and [1, −1], shape 2 by 2, gives the row [38, 22], shape 1 by 2. The columns of the matrix and of the result are s, then t. The t column of the matrix gives the t entry, 12 times 2 plus 2 times −1, which is 22.">
  <style>.grid-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <rect class="fig-box" x="16.0" y="58.0" width="40.0" height="32.0"/>
  <text class="fig-text" x="29.4" y="78.0" xml:space="preserve">12</text>
  <rect class="fig-box" x="56.0" y="58.0" width="40.0" height="32.0"/>
  <text class="fig-text" x="72.7" y="78.0" xml:space="preserve">2</text>
  <text class="fig-note" x="104.7" y="78.0" xml:space="preserve">×</text>
  <rect class="fig-box" x="120.0" y="42.0" width="40.0" height="32.0"/>
  <text class="fig-text" x="136.7" y="62.0" xml:space="preserve">3</text>
  <rect class="grid-hot" x="160.0" y="42.0" width="40.0" height="32.0"/>
  <text class="fig-text" x="176.7" y="62.0" xml:space="preserve">2</text>
  <rect class="fig-box" x="120.0" y="74.0" width="40.0" height="32.0"/>
  <text class="fig-text" x="136.7" y="94.0" xml:space="preserve">1</text>
  <rect class="grid-hot" x="160.0" y="74.0" width="40.0" height="32.0"/>
  <text class="fig-text" x="173.4" y="94.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="208.7" y="78.0" xml:space="preserve">=</text>
  <rect class="fig-box" x="220.0" y="58.0" width="36.0" height="32.0"/>
  <text class="fig-text" x="231.4" y="78.0" xml:space="preserve">38</text>
  <rect class="grid-hot" x="256.0" y="58.0" width="36.0" height="32.0"/>
  <text class="fig-text" x="267.4" y="78.0" xml:space="preserve">22</text>
  <text class="fig-note" x="136.7" y="34.0" xml:space="preserve">s</text>
  <text class="fig-text" x="176.7" y="34.0" xml:space="preserve">t</text>
  <text class="fig-note" x="234.7" y="50.0" xml:space="preserve">s</text>
  <text class="fig-text" x="270.7" y="50.0" xml:space="preserve">t</text>
  <text class="fig-note" x="29.6" y="18.0" xml:space="preserve">gradient</text>
  <text class="fig-text" x="39.5" y="128.0" xml:space="preserve">1 × 2</text>
  <text class="fig-text" x="143.5" y="128.0" xml:space="preserve">2 × 2</text>
  <text class="fig-text" x="239.5" y="128.0" xml:space="preserve">1 × 2</text>
</svg>
```
