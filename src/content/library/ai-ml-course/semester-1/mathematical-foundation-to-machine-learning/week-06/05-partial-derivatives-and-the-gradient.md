---
title: "Partial derivatives and the gradient"
date: 2026-12-06
description: "When a function has many inputs, the partial derivative measures one at a time. The gradient collects them all and points uphill."
---

## From one input to many

Everything so far has been $y = f(x)$: one input, one output, one [derivative](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) at each point. That derivative tells you the slope of the curve, the rate at which $y$ changes as $x$ moves.

A machine-learning model has many parameters. Its error depends on all of them at once, so the error is a function of many inputs. Two questions arise:

1. How does the output change when **one** input changes?
2. Which way should **all** of them move together to raise the output, or lower it, the fastest?

Partial derivatives answer the first question. The gradient answers the second. Together they lead to [gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/), which steps against the gradient to lower an error, and to [backpropagation](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/), which computes one partial derivative per weight.

## A function of two inputs

Write $z = f(x, y)$: two numbers go in, one number comes out. The graph is a surface, with height $z$ above each point $(x, y)$ on the floor.

Take the running example

$$
f(x, y) = x^2 + 2y^2
$$

At $(1, 1)$: $f = 1 + 2 = 3$.

Standing at that point on the surface, "the slope" has no single answer. It depends on the direction you walk. The two simplest directions are along $x$ with $y$ fixed, and along $y$ with $x$ fixed.

Fix $y$ at 1. The surface slices into the curve $z = x^2 + 2$, a function of $x$ alone. Fix $x$ at 1 instead, and the slice is $z = 1 + 2y^2$, a function of $y$ alone.

```figure
surface
The surface z = x squared + 2y squared, sliced two ways. Left: an upright sheet at y = 1 meets the surface in a curve along x. Right: a sheet at x = 1 meets it in a curve along y. The dot sits at (1, 1), height 3, and a short tangent line touches each curve there.
```

Before the next figure: which slice do you think is steeper at the dot?

```figure
slices
The two curves seen from the side, same scales. With y held at 1 the tangent slope at x = 1 is 2. With x held at 1 the tangent slope at y = 1 is 4. Both curves pass through height 3.
```

Each slice is a function of one variable, so ordinary differentiation works. The curve $z = x^2 + 2$ has [derivative](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) $2x$; at $x = 1$ that is 2. The curve $z = 1 + 2y^2$ has derivative $4y$; at $y = 1$ that is 4. So $z$ rises 2 times as fast as $x$ there, and 4 times as fast as $y$. The $y$-slice is the steeper one.

(The across and up scales differ inside each panel, so read the slope from the number, not from the angle of the tangent line.)

## Partial derivatives

The partial derivative of $f$ with respect to $x$ is the derivative of $f$ when $x$ changes and every other input is held constant. It is the [one-variable definition](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) with a second input riding along unchanged:

$$
\begin{aligned}
\frac{\partial f}{\partial x}
&= \lim_{h \to 0}
   \frac{f(x+h,\,y) - f(x,\,y)}{h}
\end{aligned}
$$

Here $h$ is a small change in $x$, and $y$ stays the same in both terms. Likewise for $y$:

$$
\begin{aligned}
\frac{\partial f}{\partial y}
&= \lim_{k \to 0}
   \frac{f(x,\,y+k) - f(x,\,y)}{k}
\end{aligned}
$$

A partial derivative exists at a point when its limit exists there, with the same value from both sides.

The symbol $\partial$ is called "curly d." It signals that other inputs exist and are held constant. Plain $d$ is kept for functions of one variable. Several notations all mean the same thing: $f_x$, $\frac{\partial f}{\partial x}$, and $\frac{\partial z}{\partial x}$ (when $z = f(x, y)$).

A partial derivative is itself a function of all the inputs. You differentiate first, then put the numbers in.

### From the definition, for the running example

Start with $\frac{\partial f}{\partial x}$. Replace $x$ with $x + h$ and expand:

$$
\begin{aligned}
&\frac{(x+h)^2 + 2y^2
       - (x^2 + 2y^2)}{h} \\[4pt]
&= \frac{2xh + h^2}{h}
 = 2x + h
 \;\to\; 2x
\end{aligned}
$$

The $2y^2$ appears in both terms and cancels. That is exactly why a held term contributes 0: it does not depend on the input that is changing, so it drops out of the numerator.

For $\frac{\partial f}{\partial y}$:

$$
\begin{aligned}
&\frac{2(y+k)^2 - 2y^2}{k} \\[4pt]
&= \frac{4yk + 2k^2}{k}
 = 4y + 2k
 \;\to\; 4y
\end{aligned}
$$

The chord slopes at $(1, 1)$ approach the partial derivatives as the step shrinks:

| step | in $x$ | in $y$ |
| --- | --- | --- |
| 0.1 | 2.1 | 4.2 |
| 0.01 | 2.01 | 4.02 |
| 0.001 | 2.001 | 4.002 |

These values are exact. The partial derivatives, $f_x = 2$ and $f_y = 4$, are the limits as the step approaches 0.

### In practice

You do not need the limit every time. To find $f_x$, treat every letter except $x$ as a fixed number and use the [one-variable rules](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/): [power rule, constant rule, sum rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/).

Two patterns are worth spelling out:

- A held letter on its own has derivative 0, like any constant. The derivative of $y$ with respect to $x$ is 0.
- A held letter multiplying the moving one stays, as a constant multiple. $\frac{\partial}{\partial x}(7x^2) = 14x$. And $\frac{\partial}{\partial x}(yx^2) = 2xy$, because $y$ is just a number here.

## More than two inputs

Write $f : \mathbb{R}^n \to \mathbb{R}$ for a function that takes a vector of $n$ real numbers and gives back one number. The inputs are named $x_1, x_2, \ldots, x_n$. (With two inputs, $(x, y)$ is just $(x_1, x_2)$.)

For input number $i$, only $x_i$ gets the small change $h$; every other input stays put. For $x_2$, say:

$$
\begin{aligned}
\frac{\partial f}{\partial x_2}
&= \lim_{h \to 0} \frac{
  \begin{aligned}
  &f(x_1, x_2 + h, \ldots, x_n) \\
  &- f(x_1, x_2, \ldots, x_n)
  \end{aligned}}{h}
\end{aligned}
$$

This is also written $f_{x_2}$. With $n$ inputs you get $n$ partial derivatives.

## Worked example: sine and cosine

Let $f = \sin x + \cos y$.

$f_x$: hold $y$, so $\cos y$ is a constant and its derivative is 0. The term $\sin x$ gives $\cos x$. Therefore $f_x = \cos x$.

What is $f_y$? Try it before reading on.

$f_y$: hold $x$, so $\sin x$ gives 0. The term $\cos y$ gives $-\sin y$. Therefore $f_y = -\sin y$.

A common slip is writing $-\sin x$ instead. The letter that moves is $y$, so $y$ stays in the answer.

## Worked example: a polynomial in two variables

Let

$$
\begin{aligned}
g &= x^3 + y^3 + 3x^2y \\
  &\quad + 3xy^2 + x + y + 6
\end{aligned}
$$

The [sum rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) lets you differentiate term by term. Try filling in the $x$-column first, then the $y$-column:

| term | $\partial/\partial x$ | $\partial/\partial y$ |
| --- | --- | --- |
| $x^3$ | $3x^2$ | $0$ |
| $y^3$ | $0$ | $3y^2$ |
| $3x^2y$ | $6xy$ | $3x^2$ |
| $3xy^2$ | $3y^2$ | $6xy$ |
| $x$ | $1$ | $0$ |
| $y$ | $0$ | $1$ |
| $6$ | $0$ | $0$ |

A few of those cells are worth a closer look.

For $3x^2 y$ in $x$: treat $3$ and $y$ as constants, sitting outside. The [power rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/) gives $x^2 \to 2x$. So the result is $3y \cdot 2x = 6xy$.

For $3xy^2$ in $x$: the factor $3y^2$ is a constant, and $x$ gives 1. Result: $3y^2$.

Is the derivative of $y$ really 0 when differentiating in $x$? Yes. When $x$ moves, $y$ is held fixed, a constant just like the 6. And 6 itself gives 0 in both columns, not 6.

Collecting the rows:

$$
\begin{aligned}
g_x &= 3x^2 + 6xy + 3y^2 + 1 \\
g_y &= 3x^2 + 6xy + 3y^2 + 1
\end{aligned}
$$

The two are identical. That is easy to miss at first, but there is a reason. Swapping $x$ and $y$ in $g$ leaves $g$ unchanged, so $g_y$ equals $g_x$ with $x$ and $y$ swapped. Here the swap gives the same expression, so the two partial derivatives come out equal, which is more than the swap alone promises.

The deeper explanation: $g = (x + y)^3 + (x + y) + 6$ depends only on the sum $x + y$. Raising $x$ or raising $y$ by the same amount changes the sum in the same way, so both slopes are the same: $3(x + y)^2 + 1$.

At $(1, 2)$: $g = 36$, and both partial derivatives are $3(9) + 1 = 28$. As a check, move $x$ from 1 to 1.001 and compute the change divided by 0.001: you get 28.009, close to 28.

(Easy to lose: the $+ 1$ in each partial derivative. It comes from the term $x$ in $g_x$, and from $y$ in $g_y$.)

## The gradient

One input gives one derivative. With $n$ inputs you have $n$ partial derivatives. The **gradient** collects all of them, in order, in one row:

$$
\begin{aligned}
\nabla f &= \left[\frac{\partial f}{\partial x_1},
  \ldots,
  \frac{\partial f}{\partial x_n}\right]
\end{aligned}
$$

The symbol $\nabla$ is called "nabla" and read "del." You may also write $\nabla_{\mathbf{x}} f$ to say "gradient with respect to the vector $\mathbf{x} = [x_1, \ldots, x_n]^T$."

The gradient has shape $1 \times n$: one row, $n$ columns, a [row vector](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/). The input $\mathbf{x}$ itself is a column, $n \times 1$.

Its entries are functions of the inputs. At a particular point, the gradient is a row of $n$ numbers. It is defined wherever all $n$ partial derivatives exist.

For the running example:

$$
\nabla f = [2x,\; 4y]
$$

At $(1, 1)$: $\nabla f = [2, 4]$, the two slopes we found from the slices.

(This course writes the gradient as a row. Some books write a column. The numbers and their order are the same. The row form turns out to be convenient because the chain rule for several variables can be written as a matrix product, which comes next in this week.)

## From tangent line to tangent plane

With one input, the derivative gives the slope of the [tangent line](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/02-the-taylor-polynomial/), the best straight-line stand-in near a point.

With two inputs, the two partial derivatives give the two slopes of the **tangent plane**: a flat sheet that touches the surface at the point.

```figure
plane
Left: a curve with one input and its tangent line. Right: a surface with two inputs, drawn as a net, and the tangent plane (a flat tilted sheet) touching it at a point.
```

For the running example at $(1, 1)$:

$$
\begin{aligned}
z &= 3 + 2(x - 1) + 4(y - 1)
\end{aligned}
$$

Each piece has a meaning: 3 is the height at the point, $2(x - 1)$ is the slope in $x$ times the move in $x$, and $4(y - 1)$ is the slope in $y$ times the move in $y$.

Try $(1.1, 1.1)$: the plane gives $3 + 0.2 + 0.4 = 3.6$. The true surface gives $1.21 + 2.42 = 3.63$. Close, because we are near the point. Far away it fails: at $(2, 2)$ the plane gives $3 + 2 + 4 = 9$, but the surface gives $4 + 8 = 12$.

Replacing $f$ by its tangent plane near a point is called the **linearisation** of $f$ at that point, the same word as for the [tangent line](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/02-the-taylor-polynomial/) in one variable.

**When does the tangent plane exist?** It is enough that the partial derivatives exist near the point and are continuous there (no jumps). Polynomials, $\sin$, $\cos$, $e^x$, and sums, products, and compositions of them all satisfy this.

Existence of the partial derivatives alone is not enough. Consider $f = \frac{xy}{x^2 + y^2}$ with $f(0,0) = 0$. Along the $x$-axis, $y = 0$ makes $f = 0$ everywhere, so $f_x = 0$ at the origin. Along the $y$-axis, $x = 0$ makes $f = 0$, so $f_y = 0$ there too. But at every other point on the line $y = x$, $f = \frac{1}{2}$. The function jumps at the origin, and no tangent plane exists.

## Worked example with the chain rule

Let $f = (x + 2y^3)^2$. This is a function inside a function, so the [chain rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/04-the-chain-rule/) applies. Call the inner function $u = x + 2y^3$ and the outer function $u^2$, whose slope is $2u$.

Which part of the work is shared between both partial derivatives? The outer slope, $2u$. It is the same for both. What differs is the inner slope, which depends on which variable moves.

**y held:** the inner slope is $\frac{\partial u}{\partial x} = 1 + 0 = 1$. So

$$
f_x = 2(x + 2y^3) \cdot 1
    = 2(x + 2y^3)
$$

**x held:** the inner slope is $\frac{\partial u}{\partial y} = 0 + 6y^2 = 6y^2$. So

$$
\begin{aligned}
f_y &= 2(x + 2y^3) \cdot 6y^2 \\
    &= 12y^2(x + 2y^3)
\end{aligned}
$$

The gradient is

$$
\begin{aligned}
\nabla f = [&2(x + 2y^3), \\
            &12y^2(x + 2y^3)]
\end{aligned}
$$

At $x = 0.4$, $y = 0.9$: $y^3 = 0.729$, so $u = 0.4 + 1.458 = 1.858$. Then $f_x = 2 \times 1.858 = 3.716$. And $y^2 = 0.81$, so $f_y = 12 \times 0.81 \times 1.858 = 18.06$. There $f$ is about 5 times as sensitive to $y$ as to $x$.

```figure
fork
The chain rule splits into two branches. The outer slope 2u is shared at the top. Left branch: y held, inner slope 1, so the partial derivative in x is 2u. Right branch: x held, inner slope 6y squared, so the partial derivative in y is 12y squared times u.
```

## Worked example: products of indexed inputs

Let $f(x_1, x_2) = x_1^2 x_2 + x_1 x_2^3$.

$\frac{\partial f}{\partial x_1}$: hold $x_2$. The term $x_1^2 x_2$ gives $2x_1 x_2$ (power rule on $x_1$, with $x_2$ as a constant). The term $x_1 x_2^3$ gives $x_2^3$ ($x_2^3$ is a constant, $x_1$ gives 1).

$\frac{\partial f}{\partial x_2}$: hold $x_1$. The term $x_1^2 x_2$ gives $x_1^2$. The term $x_1 x_2^3$ gives $3x_1 x_2^2$.

$$
\begin{aligned}
\nabla f = [&2x_1 x_2 + x_2^3, \\
            &x_1^2 + 3x_1 x_2^2]
\end{aligned}
$$

This is a $1 \times 2$ row (in symbols, $\in \mathbb{R}^{1 \times 2}$).

At $(1, 2)$: $f = 2 + 8 = 10$. The gradient is $[4 + 8,\; 1 + 12] = [12, 13]$.

Check: move $x_1$ from 1 to 1.001 and divide the change in $f$ by 0.001: you get 12.002. Move $x_2$ from 2 to 2.001: 13.006. Both close to the partial derivatives, as expected.

## Which way is uphill?

Back to the running example at $(1, 1)$, height 3, gradient $[2, 4]$. Suppose you are allowed one step of length 0.1, in any direction. Would you step along $x$, along $y$, or in some mix, to climb the most?

| direction | rise |
| --- | --- |
| along $x$ | 0.210 |
| along $y$ | 0.420 |
| halfway, $(1, 1)$ | 0.439 |
| along gradient, $(2, 4)$ | 0.465 |
| across it, $(-4, 2)$ | 0.012 |
| against it, $(-2, -4)$ | $-0.429$ |

Every step in the table has length 0.1; the directions shown are before scaling to that length.

The gradient $[2, 4]$, read as an arrow, goes 2 to the right and 4 up. It lies on the floor, the plane of the inputs, not on the surface. It tells you which way to move $x$ and $y$ to climb.

**The direction of steepest ascent.** Among all small steps of the same length, the one along the gradient raises $f$ the most. The opposite direction lowers it the most. This holds when the tangent plane exists, the gradient is not all zeros, and the steps are small.

Here is why. For a small step $(\Delta x, \Delta y)$, the tangent plane gives

$$
\text{rise} \approx f_x \Delta x + f_y \Delta y
$$

The right side is the [dot product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/) of the gradient and the step. By the [formula for the cosine of the angle](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/) between two vectors, that dot product equals

$$
\lVert \nabla f \rVert \;
\lVert \text{step} \rVert \;
\cos\theta
$$

where $\theta$ is the angle between the gradient and the step. Since $\cos\theta$ is greatest (equal to 1) when $\theta = 0$, the rise is greatest when the step points along the gradient. It is most negative when $\theta = \pi$ (opposite the gradient), and zero when $\theta = \pi/2$ (a right angle).

The length of the gradient is the slope in the steepest direction. Here: $\sqrt{4 + 16} = 4.47$. The tangent-plane rise for a step of 0.1 along the gradient is $0.1 \times 4.47 = 0.447$, close to the true 0.465.

**The slope in any direction.** The same dot product gives the slope in a direction of your choice, called the **directional derivative**. Let $\mathbf{u}$ be a vector of length 1 in that direction. Where the tangent plane exists,

$$
D_{\mathbf{u}} f = \nabla f \cdot \mathbf{u}
$$

For the direction $(3, 4)$ at $(1, 1)$, first divide by its length, 5, to get $\mathbf{u} = (0.6, 0.8)$. Then $D_{\mathbf{u}} f = 2(0.6) + 4(0.8) = 4.4$, a little under the steepest slope, 4.47. Along $x$, $\mathbf{u} = (1, 0)$ gives 2, which is $f_x$. Forgetting to divide by the length is the usual slip: here it would give 22, more than the steepest slope there is.

With one input, the gradient is a single number. Its sign tells you whether $f$ increases to the right or to the left.

### Contour lines

A **contour line** joins input points where $f$ has the same height, like the lines on a hill map. Under the same conditions (the tangent plane exists, the gradient is not all zeros), the gradient is at right angles to the contour line through its point. For a small step along the contour the height does not change, so the rise is 0, so $\cos\theta = 0$, which means $\theta = \pi/2$. (The right angle is visible on a drawing only when $x$ and $y$ have equal scales.)

```figure
contour
Contour map of x squared + 2y squared, viewed from above. Ovals at heights 1 through 6, one apart. Gradient arrows at three points, all drawn to one shrunken scale. Each arrow crosses its contour line at a right angle.
```

The three points sit at heights 1, 3 and 6, in the order of the table:

| point | gradient | length |
| --- | --- | --- |
| $(-1, 0)$ | $[-2, 0]$ | 2 |
| $(1, 1)$ | $[2, 4]$ | 4.47 |
| $(-2, -1)$ | $[-4, -4]$ | 5.66 |

The arrow is longer where the contour lines are closer together: closer lines mean steeper ground, so the gradient has a larger magnitude there.

The arrows do not point straight away from the lowest point in general. At $(1, 1)$, straight away from the origin would be the direction $(1, 1)$, but the gradient goes in the direction $(1, 2)$.

At $(0, 0)$ the gradient is $[0, 0]$. No direction is uphill to first order. This is the lowest point. When the gradient is all zeros the tangent plane is flat. That could be a lowest point, a highest point, or neither: for $x^2 - y^2$ at the origin the surface curves up along $x$ and down along $y$.

This is what [gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) exploits: to lower an error, step against the gradient. The same idea applied to a [cost function for linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/) gives the update rule for fitting a line to data.

## Symbols

| Symbol | Meaning |
| --- | --- |
| $z = f(x, y)$ | height for inputs $x$, $y$ |
| $h$, $k$ | small changes in $x$ and $y$ |
| $\partial$ | partial derivative sign |
| $f_x$, $f_y$ | partial derivatives |
| $\mathbf{x}$ | column of all inputs |
| $x_i$ | input number $i$ |
| $n$ | number of inputs |
| $\nabla f$ | gradient, $1 \times n$ row |
| $u$ | inner function (one example) |
| $\Delta x$, $\Delta y$ | small step in each input |
| $\theta$ | angle between gradient and step |
| $\mathbf{u}$ | direction, a vector of length 1 |
| $D_{\mathbf{u}} f$ | slope of $f$ in the direction $\mathbf{u}$ |

## What to remember

- **Partial derivative:** one input moves, the rest are treated as constants.
- **Gradient:** all the partial derivatives in one row, shape $1 \times n$.
- For small steps, where the tangent plane exists and the gradient is not zero: the gradient points in the direction of steepest ascent, is at right angles to the contour line, and its length is that steepest slope.

## Test yourself

1. $f = x^2 y^3 + 5x$. Find $f_x$ and $f_y$.
2. $f = e^{xy}$. What is the gradient? Which rule do you need besides holding a letter fixed?
3. $f = x^2 + y^2$ at $(3, 4)$. What is the gradient, its length, and the direction of fastest fall?
4. $f(x_1, x_2, x_3) = x_1 x_2 + x_1 x_3^2$. What is the shape of the gradient? Its value at $(1, 2, 3)$?
5. Someone says the $y$-derivative of $x^3 + y^2 + 6$ is $3x^2 + 2y + 6$. There are two mistakes. Name them.
6. From memory: sketch two or three contour lines of $x^2 + 2y^2$ and the gradient arrow at $(1, 1)$. What is the angle between arrow and contour line, and where are arrows longer?
7. (Recalls [the derivative post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/).) For $f = x^2 + 2y^2$ at $(3, 1)$, what is the chord slope in $x$ with $h = 0.1$? Compare with $f_x$.

> **Answers.**
>
> 1. $f_x = 2xy^3 + 5$, $f_y = 3x^2 y^2$. The term $5x$ is a constant when $y$ moves, so it gives 0 in $f_y$.
> 2. Chain rule, with inner function $xy$. $\nabla f = [y\,e^{xy},\; x\,e^{xy}]$.
> 3. $\nabla f = [6, 8]$. Length $\sqrt{36 + 64} = 10$. Fastest fall is along $(-6, -8)$, straight towards $(0, 0)$.
> 4. Shape $1 \times 3$. $\nabla f = [x_2 + x_3^2,\; x_1,\; 2x_1 x_3]$. At $(1, 2, 3)$ it is $[11, 1, 6]$.
> 5. $x^3$ is held constant when differentiating in $y$, so it gives 0, not $3x^2$. The constant 6 gives 0, not 6. The correct answer is $2y$.
> 6. Ovals, wider along $x$ than along $y$. The arrow is $[2, 4]$, at a right angle to the contour line, pointing outward. Arrows are longer where the contour lines are closer together.
> 7. $f_x = 2x = 6$. The chord slope is $2(3) + 0.1 = 6.1$. Close to 6, but not equal, because $h$ is not 0.

## Figures

```html figure=surface
<svg viewBox="0 0 300 220" role="img" aria-label="The surface z = x squared + 2 y squared drawn twice. Left: a flat upright sheet at y = 1 cuts it in a curve along x. Right: a sheet at x = 1 cuts it in a curve along y. Both curves pass through the point x = 1, y = 1, height 3.">
  <style>.surface-net { fill: none; stroke: var(--muted); stroke-width: 0.7; } .surface-cut { fill: var(--accent); fill-opacity: 0.16; stroke: none; } .surface-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .surface-tan { fill: none; stroke: var(--fg); stroke-width: 1.5; } .surface-dot { fill: var(--fg); }</style>
  <path class="fig-line" d="M11.0 185.2 L75.0 206.0 L139.0 185.2"/>
  <path class="fig-line" d="M139.0 185.2 L75.0 164.4 L11.0 185.2" stroke-dasharray="2 3"/>
  <path class="surface-net" d="M75.0 206.0 L79.0 204.6 L83.0 202.9 L87.0 200.9 L91.0 198.7 L95.0 196.2 L99.0 193.5 L103.0 190.5 L107.0 187.3 L111.0 183.8 L115.0 180.0 L119.0 176.0 L123.0 171.7 L127.0 167.1 L131.0 162.3 L135.0 157.2 L139.0 151.9"/>
  <path class="surface-net" d="M75.0 206.0 L71.0 204.4 L67.0 202.4 L63.0 199.8 L59.0 196.6 L55.0 193.0 L51.0 188.8 L47.0 184.2 L43.0 179.0 L39.0 173.2 L35.0 167.0 L31.0 160.2 L27.0 153.0 L23.0 145.2 L19.0 136.8 L15.0 128.0 L11.0 118.6"/>
  <path class="surface-net" d="M67.0 202.4 L71.0 200.9 L75.0 199.2 L79.0 197.3 L83.0 195.1 L87.0 192.6 L91.0 189.9 L95.0 186.9 L99.0 183.6 L103.0 180.1 L107.0 176.4 L111.0 172.3 L115.0 168.0 L119.0 163.5 L123.0 158.7 L127.0 153.6 L131.0 148.3"/>
  <path class="surface-net" d="M83.0 202.9 L79.0 201.3 L75.0 199.2 L71.0 196.6 L67.0 193.5 L63.0 189.9 L59.0 185.7 L55.0 181.0 L51.0 175.8 L47.0 170.1 L43.0 163.9 L39.0 157.1 L35.0 149.8 L31.0 142.0 L27.0 133.7 L23.0 124.9 L19.0 115.5"/>
  <path class="surface-net" d="M59.0 196.6 L63.0 195.2 L67.0 193.5 L71.0 191.6 L75.0 189.4 L79.0 186.9 L83.0 184.2 L87.0 181.2 L91.0 177.9 L95.0 174.4 L99.0 170.6 L103.0 166.6 L107.0 162.3 L111.0 157.8 L115.0 153.0 L119.0 147.9 L123.0 142.6"/>
  <path class="surface-net" d="M91.0 198.7 L87.0 197.2 L83.0 195.1 L79.0 192.5 L75.0 189.4 L71.0 185.7 L67.0 181.6 L63.0 176.9 L59.0 171.7 L55.0 166.0 L51.0 159.7 L47.0 153.0 L43.0 145.7 L39.0 137.9 L35.0 129.6 L31.0 120.7 L27.0 111.4"/>
  <path class="surface-net" d="M51.0 188.8 L55.0 187.4 L59.0 185.7 L63.0 183.8 L67.0 181.6 L71.0 179.1 L75.0 176.4 L79.0 173.4 L83.0 170.1 L87.0 166.6 L91.0 162.8 L95.0 158.8 L99.0 154.5 L103.0 150.0 L107.0 145.2 L111.0 140.1 L115.0 134.8"/>
  <path class="surface-net" d="M99.0 193.5 L95.0 192.0 L91.0 189.9 L87.0 187.3 L83.0 184.2 L79.0 180.5 L75.0 176.4 L71.0 171.7 L67.0 166.5 L63.0 160.8 L59.0 154.5 L55.0 147.8 L51.0 140.5 L47.0 132.7 L43.0 124.4 L39.0 115.5 L35.0 106.2"/>
  <path class="surface-net" d="M43.0 179.0 L47.0 177.5 L51.0 175.8 L55.0 173.9 L59.0 171.7 L63.0 169.2 L67.0 166.5 L71.0 163.5 L75.0 160.2 L79.0 156.7 L83.0 153.0 L87.0 148.9 L91.0 144.6 L95.0 140.1 L99.0 135.3 L103.0 130.2 L107.0 124.9"/>
  <path class="surface-net" d="M107.0 187.3 L103.0 185.7 L99.0 183.6 L95.0 181.0 L91.0 177.9 L87.0 174.3 L83.0 170.1 L79.0 165.4 L75.0 160.2 L71.0 154.5 L67.0 148.3 L63.0 141.5 L59.0 134.2 L55.0 126.4 L51.0 118.1 L47.0 109.3 L43.0 99.9"/>
  <path class="surface-net" d="M35.0 167.0 L39.0 165.6 L43.0 163.9 L47.0 161.9 L51.0 159.7 L55.0 157.2 L59.0 154.5 L63.0 151.5 L67.0 148.3 L71.0 144.8 L75.0 141.0 L79.0 137.0 L83.0 132.7 L87.0 128.1 L91.0 123.3 L95.0 118.2 L99.0 112.9"/>
  <path class="surface-net" d="M115.0 180.0 L111.0 178.4 L107.0 176.4 L103.0 173.8 L99.0 170.6 L95.0 167.0 L91.0 162.8 L87.0 158.2 L83.0 153.0 L79.0 147.2 L75.0 141.0 L71.0 134.2 L67.0 127.0 L63.0 119.2 L59.0 110.8 L55.0 102.0 L51.0 92.6"/>
  <path class="surface-net" d="M27.0 153.0 L31.0 151.5 L35.0 149.8 L39.0 147.9 L43.0 145.7 L47.0 143.2 L51.0 140.5 L55.0 137.5 L59.0 134.2 L63.0 130.7 L67.0 127.0 L71.0 122.9 L75.0 118.6 L79.0 114.1 L83.0 109.3 L87.0 104.2 L91.0 98.9"/>
  <path class="surface-net" d="M123.0 171.7 L119.0 170.1 L115.0 168.0 L111.0 165.4 L107.0 162.3 L103.0 158.7 L99.0 154.5 L95.0 149.8 L91.0 144.6 L87.0 138.9 L83.0 132.7 L79.0 125.9 L75.0 118.6 L71.0 110.8 L67.0 102.5 L63.0 93.7 L59.0 84.3"/>
  <path class="surface-net" d="M19.0 136.8 L23.0 135.4 L27.0 133.7 L31.0 131.8 L35.0 129.6 L39.0 127.1 L43.0 124.4 L47.0 121.4 L51.0 118.1 L55.0 114.6 L59.0 110.8 L63.0 106.8 L67.0 102.5 L71.0 98.0 L75.0 93.2 L79.0 88.1 L83.0 82.8"/>
  <path class="surface-net" d="M131.0 162.3 L127.0 160.8 L123.0 158.7 L119.0 156.1 L115.0 153.0 L111.0 149.3 L107.0 145.2 L103.0 140.5 L99.0 135.3 L95.0 129.6 L91.0 123.3 L87.0 116.6 L83.0 109.3 L79.0 101.5 L75.0 93.2 L71.0 84.3 L67.0 75.0"/>
  <path class="surface-net" d="M11.0 118.6 L15.0 117.2 L19.0 115.5 L23.0 113.6 L27.0 111.4 L31.0 108.9 L35.0 106.2 L39.0 103.2 L43.0 99.9 L47.0 96.4 L51.0 92.6 L55.0 88.6 L59.0 84.3 L63.0 79.8 L67.0 75.0 L71.0 69.9 L75.0 64.6"/>
  <path class="surface-net" d="M139.0 151.9 L135.0 150.4 L131.0 148.3 L127.0 145.7 L123.0 142.6 L119.0 138.9 L115.0 134.8 L111.0 130.1 L107.0 124.9 L103.0 119.2 L99.0 112.9 L95.0 106.2 L91.0 98.9 L87.0 91.1 L83.0 82.8 L79.0 73.9 L75.0 64.6"/>
  <path class="surface-cut" d="M35.0 193.0 L35.0 167.0 L39.0 165.6 L43.0 163.9 L47.0 161.9 L51.0 159.7 L55.0 157.2 L59.0 154.5 L63.0 151.5 L67.0 148.3 L71.0 144.8 L75.0 141.0 L79.0 137.0 L83.0 132.7 L87.0 128.1 L91.0 123.3 L95.0 118.2 L99.0 112.9 L99.0 172.2 Z"/>
  <path class="surface-curve" d="M35.0 167.0 L39.0 165.6 L43.0 163.9 L47.0 161.9 L51.0 159.7 L55.0 157.2 L59.0 154.5 L63.0 151.5 L67.0 148.3 L71.0 144.8 L75.0 141.0 L79.0 137.0 L83.0 132.7 L87.0 128.1 L91.0 123.3 L95.0 118.2 L99.0 112.9"/>
  <path class="surface-tan" d="M53.0 162.5 L97.0 119.5"/>
  <circle class="surface-dot" cx="75.0" cy="141.0" r="3.5"/>
  <text class="fig-text" x="38.7" y="20.0" xml:space="preserve">y held at 1</text>
  <text class="fig-note" x="51.9" y="36.0" xml:space="preserve">x moves</text>
  <text class="fig-note" x="115.0" y="207.6" xml:space="preserve">x</text>
  <text class="fig-note" x="29.0" y="207.6" xml:space="preserve">y</text>
  <path class="fig-line" d="M161.0 185.2 L225.0 206.0 L289.0 185.2"/>
  <path class="fig-line" d="M289.0 185.2 L225.0 164.4 L161.0 185.2" stroke-dasharray="2 3"/>
  <path class="surface-net" d="M225.0 206.0 L229.0 204.6 L233.0 202.9 L237.0 200.9 L241.0 198.7 L245.0 196.2 L249.0 193.5 L253.0 190.5 L257.0 187.3 L261.0 183.8 L265.0 180.0 L269.0 176.0 L273.0 171.7 L277.0 167.1 L281.0 162.3 L285.0 157.2 L289.0 151.9"/>
  <path class="surface-net" d="M225.0 206.0 L221.0 204.4 L217.0 202.4 L213.0 199.8 L209.0 196.6 L205.0 193.0 L201.0 188.8 L197.0 184.2 L193.0 179.0 L189.0 173.2 L185.0 167.0 L181.0 160.2 L177.0 153.0 L173.0 145.2 L169.0 136.8 L165.0 128.0 L161.0 118.6"/>
  <path class="surface-net" d="M217.0 202.4 L221.0 200.9 L225.0 199.2 L229.0 197.3 L233.0 195.1 L237.0 192.6 L241.0 189.9 L245.0 186.9 L249.0 183.6 L253.0 180.1 L257.0 176.4 L261.0 172.3 L265.0 168.0 L269.0 163.5 L273.0 158.7 L277.0 153.6 L281.0 148.3"/>
  <path class="surface-net" d="M233.0 202.9 L229.0 201.3 L225.0 199.2 L221.0 196.6 L217.0 193.5 L213.0 189.9 L209.0 185.7 L205.0 181.0 L201.0 175.8 L197.0 170.1 L193.0 163.9 L189.0 157.1 L185.0 149.8 L181.0 142.0 L177.0 133.7 L173.0 124.9 L169.0 115.5"/>
  <path class="surface-net" d="M209.0 196.6 L213.0 195.2 L217.0 193.5 L221.0 191.6 L225.0 189.4 L229.0 186.9 L233.0 184.2 L237.0 181.2 L241.0 177.9 L245.0 174.4 L249.0 170.6 L253.0 166.6 L257.0 162.3 L261.0 157.8 L265.0 153.0 L269.0 147.9 L273.0 142.6"/>
  <path class="surface-net" d="M241.0 198.7 L237.0 197.2 L233.0 195.1 L229.0 192.5 L225.0 189.4 L221.0 185.7 L217.0 181.6 L213.0 176.9 L209.0 171.7 L205.0 166.0 L201.0 159.7 L197.0 153.0 L193.0 145.7 L189.0 137.9 L185.0 129.6 L181.0 120.7 L177.0 111.4"/>
  <path class="surface-net" d="M201.0 188.8 L205.0 187.4 L209.0 185.7 L213.0 183.8 L217.0 181.6 L221.0 179.1 L225.0 176.4 L229.0 173.4 L233.0 170.1 L237.0 166.6 L241.0 162.8 L245.0 158.8 L249.0 154.5 L253.0 150.0 L257.0 145.2 L261.0 140.1 L265.0 134.8"/>
  <path class="surface-net" d="M249.0 193.5 L245.0 192.0 L241.0 189.9 L237.0 187.3 L233.0 184.2 L229.0 180.5 L225.0 176.4 L221.0 171.7 L217.0 166.5 L213.0 160.8 L209.0 154.5 L205.0 147.8 L201.0 140.5 L197.0 132.7 L193.0 124.4 L189.0 115.5 L185.0 106.2"/>
  <path class="surface-net" d="M193.0 179.0 L197.0 177.5 L201.0 175.8 L205.0 173.9 L209.0 171.7 L213.0 169.2 L217.0 166.5 L221.0 163.5 L225.0 160.2 L229.0 156.7 L233.0 153.0 L237.0 148.9 L241.0 144.6 L245.0 140.1 L249.0 135.3 L253.0 130.2 L257.0 124.9"/>
  <path class="surface-net" d="M257.0 187.3 L253.0 185.7 L249.0 183.6 L245.0 181.0 L241.0 177.9 L237.0 174.3 L233.0 170.1 L229.0 165.4 L225.0 160.2 L221.0 154.5 L217.0 148.3 L213.0 141.5 L209.0 134.2 L205.0 126.4 L201.0 118.1 L197.0 109.3 L193.0 99.9"/>
  <path class="surface-net" d="M185.0 167.0 L189.0 165.6 L193.0 163.9 L197.0 161.9 L201.0 159.7 L205.0 157.2 L209.0 154.5 L213.0 151.5 L217.0 148.3 L221.0 144.8 L225.0 141.0 L229.0 137.0 L233.0 132.7 L237.0 128.1 L241.0 123.3 L245.0 118.2 L249.0 112.9"/>
  <path class="surface-net" d="M265.0 180.0 L261.0 178.4 L257.0 176.4 L253.0 173.8 L249.0 170.6 L245.0 167.0 L241.0 162.8 L237.0 158.2 L233.0 153.0 L229.0 147.2 L225.0 141.0 L221.0 134.2 L217.0 127.0 L213.0 119.2 L209.0 110.8 L205.0 102.0 L201.0 92.6"/>
  <path class="surface-net" d="M177.0 153.0 L181.0 151.5 L185.0 149.8 L189.0 147.9 L193.0 145.7 L197.0 143.2 L201.0 140.5 L205.0 137.5 L209.0 134.2 L213.0 130.7 L217.0 127.0 L221.0 122.9 L225.0 118.6 L229.0 114.1 L233.0 109.3 L237.0 104.2 L241.0 98.9"/>
  <path class="surface-net" d="M273.0 171.7 L269.0 170.1 L265.0 168.0 L261.0 165.4 L257.0 162.3 L253.0 158.7 L249.0 154.5 L245.0 149.8 L241.0 144.6 L237.0 138.9 L233.0 132.7 L229.0 125.9 L225.0 118.6 L221.0 110.8 L217.0 102.5 L213.0 93.7 L209.0 84.3"/>
  <path class="surface-net" d="M169.0 136.8 L173.0 135.4 L177.0 133.7 L181.0 131.8 L185.0 129.6 L189.0 127.1 L193.0 124.4 L197.0 121.4 L201.0 118.1 L205.0 114.6 L209.0 110.8 L213.0 106.8 L217.0 102.5 L221.0 98.0 L225.0 93.2 L229.0 88.1 L233.0 82.8"/>
  <path class="surface-net" d="M281.0 162.3 L277.0 160.8 L273.0 158.7 L269.0 156.1 L265.0 153.0 L261.0 149.3 L257.0 145.2 L253.0 140.5 L249.0 135.3 L245.0 129.6 L241.0 123.3 L237.0 116.6 L233.0 109.3 L229.0 101.5 L225.0 93.2 L221.0 84.3 L217.0 75.0"/>
  <path class="surface-net" d="M161.0 118.6 L165.0 117.2 L169.0 115.5 L173.0 113.6 L177.0 111.4 L181.0 108.9 L185.0 106.2 L189.0 103.2 L193.0 99.9 L197.0 96.4 L201.0 92.6 L205.0 88.6 L209.0 84.3 L213.0 79.8 L217.0 75.0 L221.0 69.9 L225.0 64.6"/>
  <path class="surface-net" d="M289.0 151.9 L285.0 150.4 L281.0 148.3 L277.0 145.7 L273.0 142.6 L269.0 138.9 L265.0 134.8 L261.0 130.1 L257.0 124.9 L253.0 119.2 L249.0 112.9 L245.0 106.2 L241.0 98.9 L237.0 91.1 L233.0 82.8 L229.0 73.9 L225.0 64.6"/>
  <path class="surface-cut" d="M265.0 193.0 L265.0 180.0 L261.0 178.4 L257.0 176.4 L253.0 173.8 L249.0 170.6 L245.0 167.0 L241.0 162.8 L237.0 158.2 L233.0 153.0 L229.0 147.2 L225.0 141.0 L221.0 134.2 L217.0 127.0 L213.0 119.2 L209.0 110.8 L205.0 102.0 L201.0 92.6 L201.0 172.2 Z"/>
  <path class="surface-curve" d="M265.0 180.0 L261.0 178.4 L257.0 176.4 L253.0 173.8 L249.0 170.6 L245.0 167.0 L241.0 162.8 L237.0 158.2 L233.0 153.0 L229.0 147.2 L225.0 141.0 L221.0 134.2 L217.0 127.0 L213.0 119.2 L209.0 110.8 L205.0 102.0 L201.0 92.6"/>
  <path class="surface-tan" d="M247.0 176.8 L203.0 105.2"/>
  <circle class="surface-dot" cx="225.0" cy="141.0" r="3.5"/>
  <text class="fig-text" x="188.7" y="20.0" xml:space="preserve">x held at 1</text>
  <text class="fig-note" x="201.9" y="36.0" xml:space="preserve">y moves</text>
  <text class="fig-note" x="265.0" y="207.6" xml:space="preserve">x</text>
  <text class="fig-note" x="179.0" y="207.6" xml:space="preserve">y</text>
</svg>
```

```html figure=slices
<svg viewBox="0 0 300 218" role="img" aria-label="Two curves on the same scale. With y held at 1, z = x squared + 2 has tangent slope 2 at x = 1. With x held at 1, z = 1 + 2 y squared has tangent slope 4 at y = 1. Both pass through height 3.">
  <style>.slices-curve { fill: none; stroke: var(--accent); stroke-width: 2; } .slices-tan { fill: none; stroke: var(--fg); stroke-width: 1.5; } .slices-dot { fill: var(--fg); }</style>
  <path class="fig-line" d="M26.0 47.2 L26.0 196.0 L138.2 196.0"/>
  <path class="fig-line" d="M92.0 196.0 L92.0 124.0" stroke-dasharray="2 3"/>
  <path class="fig-line" d="M26.0 124.0 L92.0 124.0" stroke-dasharray="2 3"/>
  <path class="slices-curve" d="M26.0 148.0 L30.4 147.9 L34.8 147.6 L39.2 147.0 L43.6 146.3 L48.0 145.3 L52.4 144.2 L56.8 142.8 L61.2 141.2 L65.6 139.4 L70.0 137.3 L74.4 135.1 L78.8 132.6 L83.2 130.0 L87.6 127.1 L92.0 124.0 L96.4 120.7 L100.8 117.2 L105.2 113.4 L109.6 109.5 L114.0 105.3 L118.4 101.0 L122.8 96.4 L127.2 91.6 L131.6 86.6"/>
  <path class="slices-tan" d="M52.4 152.8 L134.9 92.8"/>
  <circle class="slices-dot" cx="92.0" cy="124.0" r="3.5"/>
  <text class="fig-note" x="26.0" y="20.0" xml:space="preserve">z = x<tspan dy="-4">2</tspan><tspan dy="4"> + 2</tspan></text>
  <text class="fig-text" x="100.0" y="140.0" xml:space="preserve">slope 2</text>
  <text class="fig-note" x="88.7" y="212.0" xml:space="preserve">1</text>
  <text class="fig-note" x="131.6" y="212.0" xml:space="preserve">x</text>
  <text class="fig-note" x="22.7" y="212.0" xml:space="preserve">0</text>
  <text class="fig-note" x="13.4" y="128.0" xml:space="preserve">3</text>
  <path class="fig-line" d="M176.0 47.2 L176.0 196.0 L288.2 196.0"/>
  <path class="fig-line" d="M242.0 196.0 L242.0 124.0" stroke-dasharray="2 3"/>
  <path class="fig-line" d="M176.0 124.0 L242.0 124.0" stroke-dasharray="2 3"/>
  <path class="slices-curve" d="M176.0 172.0 L180.3 171.8 L184.7 171.2 L189.0 170.1 L193.4 168.7 L197.7 166.8 L202.1 164.5 L206.4 161.8 L210.8 158.7 L215.1 155.1 L219.4 151.2 L223.8 146.8 L228.1 142.0 L232.5 136.8 L236.8 131.2 L241.2 125.2 L245.5 118.7 L249.9 111.9 L254.2 104.6 L258.6 96.9 L262.9 88.8 L267.2 80.3 L271.6 71.3 L275.9 62.0 L280.3 52.2"/>
  <path class="slices-tan" d="M209.0 172.0 L281.6 66.4"/>
  <circle class="slices-dot" cx="242.0" cy="124.0" r="3.5"/>
  <text class="fig-note" x="176.0" y="20.0" xml:space="preserve">z = 1 + 2y<tspan dy="-4">2</tspan></text>
  <text class="fig-text" x="250.0" y="140.0" xml:space="preserve">slope 4</text>
  <text class="fig-note" x="238.7" y="212.0" xml:space="preserve">1</text>
  <text class="fig-note" x="281.6" y="212.0" xml:space="preserve">y</text>
  <text class="fig-note" x="172.7" y="212.0" xml:space="preserve">0</text>
  <text class="fig-note" x="163.4" y="128.0" xml:space="preserve">3</text>
  <text class="fig-note" x="26.0" y="36.0" xml:space="preserve">y held at 1</text>
  <text class="fig-note" x="176.0" y="36.0" xml:space="preserve">x held at 1</text>
</svg>
```

```html figure=plane
<svg viewBox="0 0 300 218" role="img" aria-label="Left: a curve with one input and the straight tangent line touching it at a point. Right: a surface with two inputs, drawn as a net, and a flat tilted sheet, the tangent plane, touching it at a point.">
  <style>.plane-net { fill: none; stroke: var(--muted); stroke-width: 0.8; } .plane-flat { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .plane-line { fill: none; stroke: var(--accent); stroke-width: 2; } .plane-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .plane-dot { fill: var(--fg); }</style>
  <path class="fig-line" d="M14.0 44.0 L14.0 176.0 L128.7 176.0"/>
  <path class="plane-curve" d="M14.0 176.0 L18.5 175.8 L23.0 175.1 L27.6 174.1 L32.1 172.6 L36.6 170.7 L41.1 168.3 L45.6 165.6 L50.2 162.4 L54.7 158.8 L59.2 154.7 L63.7 150.3 L68.2 145.4 L72.8 140.1 L77.3 134.3 L81.8 128.1 L86.3 121.6 L90.9 114.5 L95.4 107.1 L99.9 99.2 L104.4 90.9 L108.9 82.2 L113.5 73.1 L118.0 63.5 L122.5 53.5"/>
  <path class="plane-line" d="M48.1 172.0 L125.6 72.0"/>
  <circle class="plane-dot" cx="76.0" cy="136.0" r="3.5"/>
  <path class="plane-flat" d="M222.0 188.1 L268.8 146.7 L222.0 81.9 L175.2 123.3 Z"/>
  <path class="plane-net" d="M222.0 191.8 L227.2 188.6 L232.4 185.2 L237.6 181.5 L242.8 177.5 L248.0 173.3 L253.2 168.8 L258.4 164.1 L263.6 159.1 L268.8 153.9 L274.0 148.4 L279.2 142.6 L284.4 136.6"/>
  <path class="plane-net" d="M222.0 191.8 L216.8 187.4 L211.6 182.6 L206.4 177.2 L201.2 171.3 L196.0 164.9 L190.8 157.9 L185.6 150.5 L180.4 142.5 L175.2 134.0 L170.0 125.0 L164.8 115.4 L159.6 105.4"/>
  <path class="plane-net" d="M211.6 182.6 L216.8 179.4 L222.0 176.0 L227.2 172.3 L232.4 168.3 L237.6 164.1 L242.8 159.6 L248.0 154.9 L253.2 149.9 L258.4 144.7 L263.6 139.2 L268.8 133.4 L274.0 127.4"/>
  <path class="plane-net" d="M232.4 185.2 L227.2 180.8 L222.0 176.0 L216.8 170.6 L211.6 164.7 L206.4 158.3 L201.2 151.3 L196.0 143.9 L190.8 135.9 L185.6 127.4 L180.4 118.4 L175.2 108.8 L170.0 98.8"/>
  <path class="plane-net" d="M201.2 171.3 L206.4 168.1 L211.6 164.7 L216.8 161.0 L222.0 157.0 L227.2 152.8 L232.4 148.4 L237.6 143.6 L242.8 138.6 L248.0 133.4 L253.2 127.9 L258.4 122.1 L263.6 116.1"/>
  <path class="plane-net" d="M242.8 177.5 L237.6 173.2 L232.4 168.3 L227.2 162.9 L222.0 157.0 L216.8 150.6 L211.6 143.7 L206.4 136.2 L201.2 128.2 L196.0 119.7 L190.8 110.7 L185.6 101.2 L180.4 91.1"/>
  <path class="plane-net" d="M190.8 157.9 L196.0 154.8 L201.2 151.3 L206.4 147.6 L211.6 143.7 L216.8 139.5 L222.0 135.0 L227.2 130.3 L232.4 125.3 L237.6 120.0 L242.8 114.5 L248.0 108.7 L253.2 102.7"/>
  <path class="plane-net" d="M253.2 168.8 L248.0 164.5 L242.8 159.6 L237.6 154.3 L232.4 148.4 L227.2 141.9 L222.0 135.0 L216.8 127.5 L211.6 119.6 L206.4 111.1 L201.2 102.0 L196.0 92.5 L190.8 82.4"/>
  <path class="plane-net" d="M180.4 142.5 L185.6 139.3 L190.8 135.9 L196.0 132.2 L201.2 128.2 L206.4 124.0 L211.6 119.6 L216.8 114.8 L222.0 109.8 L227.2 104.6 L232.4 99.1 L237.6 93.3 L242.8 87.3"/>
  <path class="plane-net" d="M263.6 159.1 L258.4 154.8 L253.2 149.9 L248.0 144.5 L242.8 138.6 L237.6 132.2 L232.4 125.3 L227.2 117.8 L222.0 109.8 L216.8 101.3 L211.6 92.3 L206.4 82.8 L201.2 72.7"/>
  <path class="plane-net" d="M170.0 125.0 L175.2 121.8 L180.4 118.4 L185.6 114.7 L190.8 110.7 L196.0 106.5 L201.2 102.0 L206.4 97.3 L211.6 92.3 L216.8 87.1 L222.0 81.6 L227.2 75.8 L232.4 69.8"/>
  <path class="plane-net" d="M274.0 148.4 L268.8 144.0 L263.6 139.2 L258.4 133.8 L253.2 127.9 L248.0 121.5 L242.8 114.5 L237.6 107.1 L232.4 99.1 L227.2 90.6 L222.0 81.6 L216.8 72.0 L211.6 62.0"/>
  <path class="plane-net" d="M159.6 105.4 L164.8 102.2 L170.0 98.8 L175.2 95.1 L180.4 91.1 L185.6 86.9 L190.8 82.4 L196.0 77.7 L201.2 72.7 L206.4 67.5 L211.6 62.0 L216.8 56.2 L222.0 50.2"/>
  <path class="plane-net" d="M284.4 136.6 L279.2 132.2 L274.0 127.4 L268.8 122.0 L263.6 116.1 L258.4 109.7 L253.2 102.7 L248.0 95.3 L242.8 87.3 L237.6 78.8 L232.4 69.8 L227.2 60.2 L222.0 50.2"/>
  <circle class="plane-dot" cx="222.0" cy="135.0" r="3.5"/>
  <text class="fig-text" x="14.0" y="20.0" xml:space="preserve">one input</text>
  <text class="fig-note" x="14.0" y="36.0" xml:space="preserve">tangent line</text>
  <text class="fig-text" x="164.0" y="20.0" xml:space="preserve">two inputs</text>
  <text class="fig-note" x="164.0" y="36.0" xml:space="preserve">tangent plane</text>
</svg>
```

```html figure=fork
<svg viewBox="0 0 300 242" role="img" aria-label="f = u squared with u = x + 2 y cubed. The outer slope 2u is shared. With y held the inner slope is 1, so the partial derivative in x is 2u. With x held the inner slope is 6 y squared, so the partial derivative in y is 12 y squared u. At x = 0.4, y = 0.9 they are 3.716 and 18.06.">
  <defs><marker id="fork-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <style>.fork-end { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="fig-box" x="50.0" y="8.0" width="200.0" height="50.0" rx="3"/>
  <text class="fig-text" x="84.0" y="28.0" xml:space="preserve">f = u<tspan dy="-4">2</tspan><tspan dy="4">,  u = x + 2y</tspan><tspan dy="-4">3</tspan></text>
  <text class="fig-note" x="100.5" y="48.0" xml:space="preserve">outer slope: 2u</text>
  <path class="fig-line" d="M76.0 58.0 L76.0 86.0" marker-end="url(#fork-tip)"/>
  <rect class="fig-box" x="8.0" y="86.0" width="136.0" height="50.0" rx="3"/>
  <text class="fig-text" x="56.2" y="106.0" xml:space="preserve">y held</text>
  <text class="fig-note" x="29.8" y="126.0" xml:space="preserve">inner slope: 1</text>
  <path class="fig-line" d="M76.0 136.0 L76.0 164.0" marker-end="url(#fork-tip)"/>
  <rect class="fork-end" x="8.0" y="164.0" width="136.0" height="50.0" rx="3"/>
  <text class="fig-text" x="52.9" y="184.0" xml:space="preserve">f<tspan dy="4">x</tspan><tspan dy="-4"> = </tspan>2u</text>
  <text class="fig-note" x="33.1" y="204.0" xml:space="preserve">= 3.716 there</text>
  <path class="fig-line" d="M224.0 58.0 L224.0 86.0" marker-end="url(#fork-tip)"/>
  <rect class="fig-box" x="156.0" y="86.0" width="136.0" height="50.0" rx="3"/>
  <text class="fig-text" x="204.2" y="106.0" xml:space="preserve">x held</text>
  <text class="fig-note" x="171.2" y="126.0" xml:space="preserve">inner slope: 6y<tspan dy="-4">2</tspan></text>
  <path class="fig-line" d="M224.0 136.0 L224.0 164.0" marker-end="url(#fork-tip)"/>
  <rect class="fork-end" x="156.0" y="164.0" width="136.0" height="50.0" rx="3"/>
  <text class="fig-text" x="191.0" y="184.0" xml:space="preserve">f<tspan dy="4">y</tspan><tspan dy="-4"> = </tspan>12y<tspan dy="-4">2</tspan><tspan dy="4">u</tspan></text>
  <text class="fig-note" x="181.1" y="204.0" xml:space="preserve">= 18.06 there</text>
  <text class="fig-note" x="51.0" y="234.0" xml:space="preserve">at x = 0.4, y = 0.9: u = 1.858</text>
</svg>
```

```html figure=contour
<svg viewBox="0 0 300 210" role="img" aria-label="Contour lines of x squared + 2 y squared at heights 1 to 6, ovals round the lowest point. Gradient arrows at three points: [2, 4] at (1, 1), [−2, 0] at (−1, 0) and [−4, −4] at (−2, −1). Each arrow crosses its contour line at a right angle, points outward and uphill, and is longer where the lines are closer.">
  <defs><marker markerUnits="userSpaceOnUse" id="contour-tip" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path class="contour-tip" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <style>.contour-ring { fill: none; stroke: var(--muted); stroke-width: 1; } .contour-tip { fill: var(--accent); } .contour-arrow { fill: none; stroke: var(--accent); stroke-width: 2; } .contour-dot { fill: var(--fg); } .contour-text { paint-order: stroke; stroke: var(--bg); stroke-width: 5; stroke-linejoin: round; } .contour-low { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <ellipse class="contour-ring" cx="150" cy="104" rx="52.0" ry="36.8"/>
  <ellipse class="contour-ring" cx="150" cy="104" rx="73.5" ry="52.0"/>
  <ellipse class="contour-ring" cx="150" cy="104" rx="90.1" ry="63.7"/>
  <ellipse class="contour-ring" cx="150" cy="104" rx="104.0" ry="73.5"/>
  <ellipse class="contour-ring" cx="150" cy="104" rx="116.3" ry="82.2"/>
  <ellipse class="contour-ring" cx="150" cy="104" rx="127.4" ry="90.1"/>
  <circle class="contour-low" cx="150" cy="104" r="3.5"/>
  <path class="contour-arrow" d="M202.0 52.0 L217.6 20.8" marker-end="url(#contour-tip)"/>
  <circle class="contour-dot" cx="202.0" cy="52.0" r="3.5"/>
  <text class="fig-text contour-text" x="224.0" y="38.0" xml:space="preserve">[2, 4]</text>
  <path class="contour-arrow" d="M98.0 104.0 L82.4 104.0" marker-end="url(#contour-tip)"/>
  <circle class="contour-dot" cx="98.0" cy="104.0" r="3.5"/>
  <text class="fig-text contour-text" x="72.0" y="126.0" xml:space="preserve">[−2, 0]</text>
  <path class="contour-arrow" d="M46.0 156.0 L14.8 187.2" marker-end="url(#contour-tip)"/>
  <circle class="contour-dot" cx="46.0" cy="156.0" r="3.5"/>
  <text class="fig-text contour-text" x="54.0" y="182.0" xml:space="preserve">[−4, −4]</text>
  <text class="fig-note contour-text" x="198.7" y="108.0" xml:space="preserve">1</text>
  <text class="fig-note contour-text" x="236.8" y="108.0" xml:space="preserve">3</text>
  <text class="fig-note contour-text" x="274.1" y="108.0" xml:space="preserve">6</text>
  <text class="fig-note contour-text" x="130.2" y="122.0" xml:space="preserve">lowest</text>
</svg>
```
