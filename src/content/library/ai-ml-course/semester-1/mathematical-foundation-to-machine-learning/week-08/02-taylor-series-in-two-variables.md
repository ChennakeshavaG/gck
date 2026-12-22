---
title: "[Draft] The Taylor series in two variables"
date: 2026-12-20
description: "Extending the Taylor polynomial to functions of two variables, with worked examples and the matrix form."
---

## A floor, two strips, and a corner

A floor is 4 metres by 3 metres, so its area is 12 square metres. You make it 1 metre longer and 0.5 metres wider. What is the new area?

You could multiply $5 \times 3.5 = 17.5$. But look at where the extra 5.5 square metres come from. The longer side adds a strip of $bh = 3 \times 1 = 3$. The wider side adds a strip of $ak = 4 \times 0.5 = 2$. And in the corner, where both changes meet, there is a small rectangle of $hk = 1 \times 0.5 = 0.5$.

$$
12 + 3 + 2 + 0.5 = 17.5
$$

```figure
strips
Old rectangle with area 12, two shaded strips for the added length and width, and the small outlined corner where both changes meet.
```

Each strip comes from changing one input at a time. The corner piece is different: it exists only because both inputs changed. That mixed term, with both changes in it, is something new that does not appear in one variable.

The area function here is $f(x, y) = xy$, with the starting point $(a, b) = (4, 3)$ and changes $h = 1$, $k = 0.5$. The question for this post is: can we do the same breakdown for other functions of two variables, not just $xy$?

The general aim is this. Suppose the value and derivatives of $f(x, y)$ are known at one point $(a, b)$. We want a polynomial in $x$ and $y$ that stands in for $f$ near $(a, b)$, built from that value and those derivatives alone. It comes from the two-variable Taylor series, stopped after a few terms.

Where it leads: finding maxima and minima of a function of several variables, such as the cost function of a neural network.

## One variable, as a reminder

The [one-variable Taylor polynomial](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/02-the-taylor-polynomial/) expands $f(x)$ about a centre $x = a$ using the value and derivatives at $a$. Carried on through every [order](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/02-the-taylor-polynomial/), it is the Taylor series:

$$
\begin{aligned}
f(x) &= f(a) + (x - a)f'(a) \\
&\quad + \frac{(x-a)^2}{2!}f''(a) \\
&\quad + \frac{(x-a)^3}{3!}f'''(a) \\
&\quad + \cdots
\end{aligned}
$$

The equals sign holds where the [series converges to $f$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/03-taylor-series-and-the-maclaurin-series/). Stopped early, it is an approximation near $a$.

To write the same kind of expansion for two variables, we need to differentiate $f(x, y)$ more than once, in each variable and in combinations.

## Second partial derivatives

A [partial derivative](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/) like [$f_x$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/) is found by holding $y$ fixed and differentiating by $x$. Since $f_x$ is itself a function of $x$ and $y$, it can be differentiated again:

| Name | Meaning |
|------|---------|
| $f_{xx}$ | by $x$ twice |
| $f_{yy}$ | by $y$ twice |
| $f_{xy}$ | by $x$, then $y$ |

The notation $f_{xy}$ means: differentiate by $x$ first to get $f_x$, then differentiate that result by $y$. It is a mixed partial derivative, and it measures how fast the $x$-slope changes as $y$ moves. It can also be written $\frac{\partial^2 f}{\partial y\,\partial x}$, read from right to left: $x$ first, then $y$. In the same way, $f_{xx}$ is $\frac{\partial^2 f}{\partial x^2}$ and $f_{yy}$ is $\frac{\partial^2 f}{\partial y^2}$.

You could also differentiate in the other order, $y$ then $x$, giving $f_{yx}$. When do these agree? Whenever both mixed derivatives exist near the point and are continuous at it,

$$
f_{xy} = f_{yx}
$$

This holds for polynomials, $e^x$, $\sin$, $\cos$, and their sums, products, and compositions. Every function we expand in this post satisfies it. The order of differentiation does not matter for them, so $\frac{\partial^2 f}{\partial x\,\partial y}$ means the same thing, and of the four second derivatives only three need working out: $f_{xx}$, $f_{xy}$, and $f_{yy}$.

The same symmetry extends to third order (when all third derivatives are continuous): the distinct ones are $f_{xxx}$, $f_{xxy}$, $f_{xyy}$, and $f_{yyy}$.

For the floor example, $f(x,y) = xy$:

$$
\begin{aligned}
f_x &= y,\quad f_y = x \\
f_{xx} &= 0,\; f_{xy} = 1,\; f_{yy} = 0
\end{aligned}
$$

A good habit: differentiate first, using the formula. Put the numbers in last.

> **When the condition fails.** It is possible for $f_{xy}$ and $f_{yx}$ to disagree. Consider $f = \frac{xy(x^2 - y^2)}{x^2 + y^2}$ with $f(0,0) = 0$. At the origin, $f_{xy}(0,0) = -1$ but $f_{yx}(0,0) = 1$. The mixed derivatives are not continuous there.

## The series, term by term

Let $(a, b)$ be the centre. Every derivative below is taken at $(a, b)$. The condition for writing the terms up to order $n$ is that all partial derivatives up to order $n$ exist and are continuous near $(a, b)$.

**Order 0** gives the value at the centre:

$$
f(a, b)
$$

**Order 1** adds one term for each input:

$$
(x - a)f_x + (y - b)f_y
$$

Together, orders 0 and 1 give the [tangent plane](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/).

**Order 2** adds:

$$
\begin{aligned}
\frac{1}{2!}\bigl\{
&(x-a)^2 f_{xx} \\
+\; &2(x-a)(y-b)f_{xy} \\
+\; &(y-b)^2 f_{yy}
\bigr\}
\end{aligned}
$$

**Order 3** adds:

$$
\begin{aligned}
\frac{1}{3!}\bigl\{
&(x-a)^3 f_{xxx} \\
+\; &3(x-a)^2(y-b)f_{xxy} \\
+\; &3(x-a)(y-b)^2 f_{xyy} \\
+\; &(y-b)^3 f_{yyy}
\bigr\}
\end{aligned}
$$

**All together:**

$$
\begin{aligned}
f(x,y) &= f(a,b) \\
&+ (x-a)f_x + (y-b)f_y \\
&+ \frac{1}{2!}\bigl\{
(x-a)^2 f_{xx} \\
&\quad + 2(x-a)(y-b)f_{xy} \\
&\quad + (y-b)^2 f_{yy}
\bigr\} \\
&+ \frac{1}{3!}\bigl\{
(x-a)^3 f_{xxx} \\
&\quad + 3(x-a)^2(y-b)f_{xxy} \\
&\quad + 3(x-a)(y-b)^2 f_{xyy} \\
&\quad + (y-b)^3 f_{yyy}
\bigr\} \\
&+ \cdots
\end{aligned}
$$

A few things to notice:

- The **order** of a term is its two powers added. For example, $(x - a)^2(y - b)$ has order $2 + 1 = 3$.
- You can read off the derivative from the powers: the power of $(x - a)$ is how many times $f$ was differentiated by $x$, and the power of $(y - b)$ is how many times by $y$.
- If you set $y = b$, every $(y - b)$ term vanishes and you are left with the one-variable [Taylor series](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/03-taylor-series-and-the-maclaurin-series/) in $x$.

**The error.** When the series is stopped at order $n$ (and the derivatives up to order $n$ are continuous near $(a, b)$), the error shrinks faster than $r^n$ as $r \to 0$, where $r$ is the distance from $(x,y)$ to $(a,b)$. This says the approximation is good near the centre. It says nothing about points far away. Whether the full series equals $f$ is a [separate question](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/03-taylor-series-and-the-maclaurin-series/), as in one variable.

## The shorter form with h and k

Write $h = x - a$ and $k = y - b$, so that $x = a + h$ and $y = b + k$. When the point is to the left of the centre, $h$ is negative; when below, $k$ is negative.

```figure
gaps
The centre as a filled dot and the target point as a ring, with h across and k up.
```

The series becomes:

$$
\begin{aligned}
f(a+h,\, &b+k) = f(a,b) \\
&+ hf_x + kf_y \\
&+ \frac{1}{2!}\bigl\{
h^2 f_{xx} \\
&\quad + 2hk\,f_{xy}
+ k^2 f_{yy}
\bigr\} \\
&+ \cdots
\end{aligned}
$$

This is the same series with shorter names. The derivatives are still taken at $(a, b)$.

**Back to the floor.** With $f(x,y) = xy$, $(a,b) = (4,3)$, $h = 1$, $k = 0.5$:

$$
\begin{aligned}
&12 + 1 \cdot 3 + 0.5 \cdot 4 \\
&+ \tfrac{1}{2}\{0
  + 2(1)(0.5)(1) + 0\} \\
&= 17.5
\end{aligned}
$$

The corner piece $hk$ from the strips is exactly the mixed term $2 \cdot \frac{1}{2} \cdot hk \cdot f_{xy}$. And because all derivatives of $xy$ of order 3 and above are zero, the series stops here and is exact.

## Where the coefficients 1, 2, 1 and 1, 3, 3, 1 come from

Look at the bracket of order 2. Its coefficients are 1, 2, 1. The bracket of order 3 has 1, 3, 3, 1. These are the same numbers that appear in the binomial expansions:

$$
\begin{aligned}
(h+k)^2 &= h^2 + 2hk + k^2 \\
(h+k)^3 &= h^3 + 3h^2k \\
         &\quad + 3hk^2 + k^3
\end{aligned}
$$

The same numbers, the same powers. This is not a coincidence. Consider the coefficient 2 in the second-order bracket. There are two ways to differentiate once by $x$ and once by $y$: first $x$ then $y$, or first $y$ then $x$. Each way gives a term $hk\,f_{xy}$ or $hk\,f_{yx}$. Under the continuity condition $f_{xy} = f_{yx}$, these are equal, so they combine into $2hk\,f_{xy}$.

Similarly, the coefficient 3 in the third-order bracket counts the three orderings of differentiating twice by $x$ and once by $y$: $xxy$, $xyx$, $yxx$. All three give the same derivative under the continuity condition.

```figure
pascal
Two rows of terms. The upper row shows order 2, times one over two factorial. The lower row shows order 3, times one over three factorial. Lines connect each term to the two below it, so each number is the sum of the numbers joined to it from above: 1 + 2 = 3. Where no number is shown, it is 1.
```

What are the numbers in the bracket of order 4? Following the same pattern, each number is the sum of the two above it: 1, 4, 6, 4, 1, with $\frac{1}{4!} = \frac{1}{24}$ in front.

**A compact formula.** The order-$n$ term can be written in one line:

$$
\frac{1}{n!}\!\left(
h\frac{\partial}{\partial x}
+ k\frac{\partial}{\partial y}
\right)^{\!n} f
$$

evaluated at $(a, b)$. The meaning: expand the power as if $\frac{\partial}{\partial x}$ and $\frac{\partial}{\partial y}$ were ordinary numbers, then read each product of partial-derivative symbols as repeated differentiation applied to $f$. After combining equal mixed derivatives, there are $n + 1$ terms.

## Why the terms match f

The terms are chosen so that the value and all partial derivatives up to the chosen order agree with $f$ at $(a, b)$. This is the same reasoning as in the [one-variable case](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/02-the-taylor-polynomial/).

As a check, take the mixed term from order 2:

$$
\frac{1}{2!} \cdot 2(x-a)(y-b)f_{xy}
$$

Differentiate this once by $x$, then by $y$:

$$
\frac{1}{2} \cdot 2 \cdot f_{xy} = f_{xy}
$$

That recovers $f_{xy}$ at the centre. Without the coefficient 2, the result would be only half the right value.

> **From one variable to two.** There is a clean way to see why the two-variable series works. Walk in a straight line from $(a,b)$ to $(a+h, b+k)$ by writing $g(t) = f(a + th,\, b + tk)$, with $t$ running from 0 to 1. Then $g(0) = f(a,b)$ and $g(1) = f(a+h, b+k)$.
>
> By the [chain rule with several variables](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/06-the-chain-rule-with-several-variables/), $g'(t) = hf_x + kf_y$, with the derivatives taken at the moving point $(a + th,\, b + tk)$. At $t = 0$ that point is $(a, b)$. Differentiating again, $g''(t) = h^2 f_{xx} + 2hk\,f_{xy} + k^2 f_{yy}$.
>
> Now apply the one-variable Taylor series of $g$ about $t = 0$, evaluated at $t = 1$:
>
> $$
> \begin{aligned}
> g(1) &= g(0) + g'(0) \\
>      &+ \tfrac{1}{2!}g''(0) + \cdots
> \end{aligned}
> $$
>
> This is exactly the two-variable series.
>
> With first-order terms kept and second partial derivatives continuous along the segment, the [remainder](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/01-mean-value-theorem-and-rolles-theorem/) of $g$ gives the error:
>
> $$
> \begin{aligned}
> &\frac{1}{2!}\bigl\{
> h^2 f_{xx}
> + 2hk\,f_{xy} \\
> &\quad + k^2 f_{yy}
> \bigr\}
> \end{aligned}
> $$
>
> with the derivatives taken at some point between $(a,b)$ and $(a+h, b+k)$.

## The same terms with a matrix

The first-order terms can be written as a matrix product. The [gradient](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/) is a row:

$$
\begin{aligned}
\nabla f
\begin{bmatrix} h \\ k \end{bmatrix}
&=
\begin{bmatrix} f_x & f_y \end{bmatrix}
\begin{bmatrix} h \\ k \end{bmatrix} \\
&= hf_x + kf_y
\end{aligned}
$$

The second-order terms fit a similar pattern:

$$
\frac{1}{2}
\begin{bmatrix} h & k \end{bmatrix}
\begin{bmatrix}
f_{xx} & f_{xy} \\
f_{xy} & f_{yy}
\end{bmatrix}
\begin{bmatrix} h \\ k \end{bmatrix}
$$

To verify, multiply the matrix by the column first:

$$
\begin{bmatrix}
hf_{xx} + kf_{xy} \\
hf_{xy} + kf_{yy}
\end{bmatrix}
$$

Then multiply the row by that result:

$$
h^2 f_{xx} + 2hk\,f_{xy} + k^2 f_{yy}
$$

The 2 appears because $f_{xy}$ sits in two places in the matrix: above and below the diagonal. The matrix is symmetric (from $f_{xy} = f_{yx}$), and the expression is a [quadratic form](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/01-useful-gradient-identities/) $\mathbf{x}^\top B\mathbf{x}$. This matrix has a name and helps to tell a maximum from a minimum: that is the subject of the next post.

## Worked example: a polynomial about (1, 2)

Let $f(x,y) = x^2 + 2xy + y^3$, with centre $(1, 2)$. The goal is to write $f$ in powers of $(x - 1)$ and $(y - 2)$.

The quickest route is: build a table of every derivative and its value at the centre, substitute into the series, then check at another point.

Can you fill in the last column before reading it?

| Name | Formula | At (1, 2) |
|------------|---------|-----------|
| $f$ | $x^2 + 2xy + y^3$ | 13 |
| $f_x$ | $2x + 2y$ | 6 |
| $f_y$ | $2x + 3y^2$ | 14 |
| $f_{xx}$ | $2$ | 2 |
| $f_{xy}$ | $2$ | 2 |
| $f_{yy}$ | $6y$ | 12 |
| $f_{xxx}$ | $0$ | 0 |
| $f_{xxy}$ | $0$ | 0 |
| $f_{xyy}$ | $0$ | 0 |
| $f_{yyy}$ | $6$ | 6 |

The values come from putting $x = 1$, $y = 2$ into each formula: $f = 1 + 4 + 8 = 13$, $f_x = 2 + 4 = 6$, $f_y = 2 + 12 = 14$.

Notice that $f_{xxx} = f_{xxy} = 0$ because $f_{xx} = 2$ is a constant. Similarly $f_{xyy} = 0$ because $f_{xy} = 2$ is a constant. Every derivative of order 4 and above is zero, since the third derivatives are all constants.

Substituting into the series:

$$
\begin{aligned}
&13 + 6(x-1) + 14(y-2) \\
&+ \tfrac{1}{2}\bigl\{
  2(x-1)^2 \\
&\quad + 2 \cdot 2(x-1)(y-2) \\
&\quad + 12(y-2)^2
\bigr\} \\
&+ \tfrac{1}{6}\bigl\{6(y-2)^3\bigr\}
\end{aligned}
$$

The $\frac{1}{2}$ cancels a 2 in each term of the first bracket, and $\frac{1}{6}$ cancels the 6. So the result is:

$$
\begin{aligned}
f(x,y) &= 13
  + 6(x-1) \\
&+ 14(y-2) + (x-1)^2 \\
&+ 2(x-1)(y-2) \\
&+ 6(y-2)^2 + (y-2)^3
\end{aligned}
$$

Leave the brackets closed. Powers of $(x-1)$ and $(y-2)$ are what was asked for.

**Check at $(0, 0)$.** Set $(x-1) = -1$ and $(y-2) = -2$:

$$
\begin{aligned}
&13 - 6 - 28 + 1 \\
&+ 4 + 24 - 8 = 0
\end{aligned}
$$

And $f(0, 0) = 0 + 0 + 0 = 0$. It agrees. (A check at the centre itself would show only the 13, so always use a different point.)

**Why it is exact.** The function $f$ is a polynomial of degree 3, and all derivatives of order 4 and above are zero. So the series stops at order 3 and is exact for every $x$ and $y$. This holds for any polynomial, once the order of the expansion reaches the polynomial's degree, about any centre.

**How the orders build up.** At the point $(2, 3)$, which is one step away from the centre in each input:

- Order 0: $13$
- Order 1: $13 + 6 + 14 = 33$
- Order 2: $33 + 1 + 2 + 6 = 42$
- Order 3: $42 + 1 = 43$

And $f(2,3) = 4 + 12 + 27 = 43$.

```figure
steps
Four bars showing cumulative values at (2, 3) as each order is added. Order 0 gives 13, order 1 gives 33, order 2 gives 42, order 3 gives 43, the true value. The coloured part of each bar is what that order adds.
```

Nearer to the centre, at $(1.1, 2.1)$: the partial sums are 13, 15, 15.09, 15.091. The true value is $f = 15.091$. Order 1 is already off by only 0.091.

**A second check, without derivatives.** For a polynomial you can verify the expansion by direct substitution. Let $u = x - 1$, $v = y - 2$, so $x = 1 + u$ and $y = 2 + v$:

$$
\begin{aligned}
x^2 &= 1 + 2u + u^2 \\
2xy &= 4 + 4u + 2v + 2uv \\
y^3 &= 8 + 12v + 6v^2 + v^3
\end{aligned}
$$

Summing:

$$
\begin{aligned}
&13 + 6u + 14v + u^2 \\
&+ 2uv + 6v^2 + v^3
\end{aligned}
$$

The same answer.

> **Common slips.** The coefficient 2 in front of $f_{xy}$ left out. The [factorial](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/02-the-taylor-polynomial/) $\frac{1}{2!}$ left out. The derivative $f_{yy}$ left as $6y$ instead of evaluating it at $y = 2$ to get 12.

## Worked example: a series that does not end

Let $f(x,y) = e^x \cos y$ about $(0, 0)$, up to order 2.

Recall that the derivative of $e^x$ is $e^x$ and the derivative of $\cos y$ is $-\sin y$ (and of $\sin y$ is $\cos y$). At the origin, $e^0 = 1$, $\cos 0 = 1$, $\sin 0 = 0$.

Before reading the table, ask yourself: which of the five derivatives ($f_x$, $f_y$, $f_{xx}$, $f_{xy}$, $f_{yy}$) are zero at $(0, 0)$?

| Name | Formula | At (0, 0) |
|------------|---------|-----------|
| $f$ | $e^x \cos y$ | 1 |
| $f_x$ | $e^x \cos y$ | 1 |
| $f_y$ | $-e^x \sin y$ | 0 |
| $f_{xx}$ | $e^x \cos y$ | 1 |
| $f_{xy}$ | $-e^x \sin y$ | 0 |
| $f_{yy}$ | $-e^x \cos y$ | $-1$ |

Since the centre is $(0,0)$, we have $x - a = x$ and $y - b = y$. Substituting:

$$
e^x \cos y
\approx 1 + x
+ \tfrac{1}{2}(x^2 - y^2)
$$

This is an approximation, not an equality: the derivatives of $e^x \cos y$ never all become zero, so the series never stops.

**Numerical check.** At $(0.1,\, 0.2)$, with $y$ in radians:

- Order 1: $1 + 0.1 = 1.1$
- Order 2: $1.1 + \frac{1}{2}(0.01 - 0.04) = 1.085$
- True value: $1.0831$ (rounded)

The errors are $0.0169$ at order 1 and $0.0019$ at order 2 (rounded). The second-order error is about 9 times smaller.

**A quick check using known series.** Since $e^x \cos y$ is a function of $x$ alone times a function of $y$ alone, you can multiply their [Maclaurin series](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/03-taylor-series-and-the-maclaurin-series/) and keep terms up to order 2:

$$
\begin{aligned}
e^x &\approx 1 + x + \tfrac{x^2}{2} \\
\cos y &\approx 1 - \tfrac{y^2}{2}
\end{aligned}
$$

Multiplying and dropping terms of order 3 and above:

$$
1 + x + \tfrac{x^2}{2} - \tfrac{y^2}{2}
$$

The same result. The dropped terms are $-\frac{xy^2}{2}$ (order 3) and $-\frac{x^2 y^2}{4}$ (order 4).

**What the [contour lines](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/) look like.** The figure below shows contour maps on the square $-1 \le x \le 1$, $-1 \le y \le 1$. From left to right, the lines are the heights 0.5, 1, 1.5 and 2. The coloured line is height 1, which passes through the centre.

```figure
contours
Three contour maps. The true function has curved contour lines that bend to the right above and below the centre. Order 1 has straight vertical lines. Order 2 has lines that curve like the true ones near the centre.
```

Order 1 is a flat sheet, $1 + x$, with no $y$ in it. The contour lines are straight and evenly spaced, and height 2 falls on the right edge. The bending with $y$ comes from the $-\frac{y^2}{2}$ term at order 2: now the lines bend to the right as the true ones do. The match is poor at the left edge, where the height 0.5 line comes out as two straight pieces meeting at a corner.

Along the height-1 line at $y = 0.5$: the true $x$ is $0.131$, and the order-2 estimate is $0.118$. At $y = 1$: the true $x$ is $0.616$, the order-2 estimate is $0.414$ (rounded). Good near the centre, worse further away.

Further out still, at $(1, 1)$: the true value is $1.469$ (rounded), order 1 gives 2, and order 2 gives 2. At this distance the approximation is not reliable.

## Symbols

| Symbol | Meaning |
|--------|---------|
| $f(x,y)$ | the function |
| $(a, b)$ | centre |
| $(x, y)$ | point where the value is wanted |
| $h, k$ | $x - a$ and $y - b$ |
| $f_x, f_y$ | first partial derivatives |
| $f_{xx}, f_{xy}, f_{yy}$ | second partial derivatives |
| $n$ | order |
| $u, v$ | short names for $x-1$, $y-2$ in the check |
| $g(t)$ | $f$ along the straight line from the centre to the point, $t$ from 0 to 1 |

## What to remember

- Order-2 bracket: coefficients 1, 2, 1 with $\frac{1}{2!}$ in front. Order 3: 1, 3, 3, 1 with $\frac{1}{3!}$.
- All derivatives are evaluated at the centre.
- Orders 0 and 1 together are the tangent plane. Order 2 adds the bending.
- A polynomial: the series ends and is exact once the order reaches the degree. Other functions, stopped at some order: an approximation, good near the centre.
- Method: build the table, substitute, check at one other point.

## Test yourself

1. Write $f(x,y) = x^2 y + 3y - 2$ in powers of $(x - 1)$ and $(y + 2)$.

2. Expand $\ln(1 + x + 2y)$ about $(0,0)$ up to order 2, for $1 + x + 2y > 0$. Estimate the value at $(0.1, 0.05)$.

3. At $(3, 1)$ you know only numbers: $f = 5$, $f_x = 2$, $f_y = -1$, $f_{xx} = 4$, $f_{xy} = 3$, $f_{yy} = -2$. Estimate $f(3.1, 0.8)$ to order 2.

4. What is the number in front of $h^2 k^2 f_{xxyy}$ in the series, after the $\frac{1}{4!}$ is worked in?

5. Exact for all $(x,y)$, or only near the centre?
   - (i) $x^2 y^3$ to order 5 about $(2, 1)$
   - (ii) $x^2 y^3$ to order 4 about $(2, 1)$
   - (iii) $\sin(xy)$ to order 4 about $(0, 0)$

6. From an earlier post: what is the name of the surface given by orders 0 and 1, and what slope does it have in $x$?

7. From memory: draw $(a,b)$ and $(x,y)$ with $h$ and $k$ marked. Under it, write the two rows 1, 2, 1 and 1, 3, 3, 1 with their powers of $h$ and $k$.

> **Answers.**
>
> 1. Centre $(1, -2)$. $f(1,-2) = -2 - 6 - 2 = -10$. $f_x = 2xy = -4$, $f_y = x^2 + 3 = 4$. $f_{xx} = 2y = -4$, $f_{xy} = 2x = 2$, $f_{yy} = 0$. Third order: $f_{xxy} = 2$, all others 0. Result:
>
> $$
> \begin{aligned}
> &{-10} - 4(x-1) + 4(y+2) \\
> &- 2(x-1)^2 \\
> &+ 2(x-1)(y+2) \\
> &+ (x-1)^2(y+2)
> \end{aligned}
> $$
>
> The last coefficient: $\frac{3 \cdot 2}{6} = 1$. Check at $(0,0)$: $-10 + 4 + 8 - 2 - 4 + 2 = -2$. And $f(0,0) = 0 + 0 - 2 = -2$. Agrees.
>
> 2. $f(0,0) = 0$. $f_x = \frac{1}{1+x+2y}$, so $f_x(0,0) = 1$. $f_y = \frac{2}{1+x+2y}$, so $f_y(0,0) = 2$. $f_{xx} = -1$, $f_{xy} = -2$, $f_{yy} = -4$.
>
> $$
> \begin{aligned}
> &x + 2y \\
> &- \tfrac{1}{2}(x^2 + 4xy + 4y^2)
> \end{aligned}
> $$
>
> At $(0.1, 0.05)$: $0.2 - 0.02 = 0.18$. True value $\ln 1.2 = 0.1823$ (rounded).
>
> 3. $h = 0.1$, $k = -0.2$.
>
> $$
> \begin{aligned}
> &5 + 0.2 + 0.2 \\
> &+ \tfrac{1}{2}(0.04 - 0.12 - 0.08) \\
> &= 5.4 - 0.08 = 5.32
> \end{aligned}
> $$
>
> 4. The order-4 bracket has coefficient $\frac{4!}{2!\,2!} = 6$ for the $h^2 k^2$ term. With $\frac{1}{4!}$ in front: $\frac{6}{24} = \frac{1}{4}$.
>
> 5. (i) Exact: degree $2 + 3 = 5$, and the expansion goes to order 5. (ii) Approximation: one order short of the degree. (iii) Approximation: $\sin(xy)$ is not a polynomial, so no finite order is enough.
>
> 6. The tangent plane, with slope $f_x(a,b)$ in $x$.
>
> 7. A sketch like the two figures in this post: $(a,b)$ and $(x,y)$ with $h$ across and $k$ up, and below it the rows $1, 2, 1$ (with powers $h^2$, $hk$, $k^2$) and $1, 3, 3, 1$ (with powers $h^3$, $h^2k$, $hk^2$, $k^3$).

## Figures

```html figure=strips
<svg viewBox="0 0 300 197" role="img" aria-label="A rectangle 4 by 3 with area 12. Making it 1 wider adds a strip of area 3. Making it 0.5 taller adds a strip of area 2. In the corner, where both changes meet, a small piece of area 0.5 is added. The total is 17.5.">
  <style>.strips-old { fill: none; stroke: var(--muted); stroke-width: 1.5; } .strips-new { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .strips-both { fill: var(--bg); stroke: var(--accent); stroke-width: 2.5; }</style>
  <rect class="strips-old" x="54.0" y="33.0" width="184.0" height="138.0"/>
  <rect class="strips-new" x="238.0" y="33.0" width="46.0" height="138.0"/>
  <rect class="strips-new" x="54.0" y="10.0" width="184.0" height="23.0"/>
  <rect class="strips-both" x="238.0" y="10.0" width="46.0" height="23.0"/>
  <text class="fig-text" x="122.9" y="106.0" xml:space="preserve">ab = 12</text>
  <text class="fig-text" x="254.4" y="99.0" xml:space="preserve">bh</text>
  <text class="fig-text" x="251.1" y="113.0" xml:space="preserve">= 3</text>
  <text class="fig-text" x="126.2" y="25.5" xml:space="preserve">ak = 2</text>
  <text class="fig-text" x="254.4" y="25.5" xml:space="preserve">hk</text>
  <text class="fig-note" x="129.5" y="187.0" xml:space="preserve">a = 4</text>
  <text class="fig-note" x="244.5" y="187.0" xml:space="preserve">h = 1</text>
  <text class="fig-note" x="15.0" y="106.0" xml:space="preserve">b = 3</text>
  <text class="fig-note" x="8.4" y="25.5" xml:space="preserve">k = .5</text>
</svg>
```

```html figure=gaps
<svg viewBox="0 0 300 202" role="img" aria-label="The point (a, b) and a second point (x, y) up and to the right of it. The horizontal gap between them is h, so x is a + h. The vertical gap is k, so y is b + k.">
  <style>.gaps-hot { fill: none; stroke: var(--accent); stroke-width: 1.5; } .gaps-dot { fill: var(--fg); } .gaps-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M44.0 176.0 L286.0 176.0"/>
  <path class="fig-line" d="M44.0 176.0 L44.0 14.0"/>
  <path class="fig-line" d="M100.0 126.0 L100.0 176.0" stroke-dasharray="2 3"/>
  <path class="fig-line" d="M222.0 126.0 L222.0 176.0" stroke-dasharray="2 3"/>
  <path class="fig-line" d="M44.0 126.0 L100.0 126.0" stroke-dasharray="2 3"/>
  <path class="fig-line" d="M44.0 46.0 L222.0 46.0" stroke-dasharray="2 3"/>
  <path class="gaps-hot" d="M100.0 126.0 L222.0 126.0"/>
  <path class="gaps-hot" d="M222.0 126.0 L222.0 46.0"/>
  <text class="fig-note" x="96.7" y="192.0" xml:space="preserve">a</text>
  <text class="fig-note" x="192.3" y="192.0" xml:space="preserve">x = a + h</text>
  <text class="fig-note" x="29.4" y="130.0" xml:space="preserve">b</text>
  <text class="fig-note" x="29.4" y="50.0" xml:space="preserve">y</text>
  <text class="fig-text" x="157.7" y="143.0" xml:space="preserve">h</text>
  <text class="fig-text" x="231.0" y="90.0" xml:space="preserve">k</text>
  <circle class="gaps-dot" cx="100" cy="126" r="4"/>
  <circle class="gaps-ring" cx="222" cy="46" r="4"/>
  <text class="fig-note" x="80.2" y="114.0" xml:space="preserve">(a, b)</text>
  <text class="fig-note" x="202.2" y="34.0" xml:space="preserve">(x, y)</text>
</svg>
```

```html figure=pascal
<svg viewBox="0 0 300 140" role="img" aria-label="The terms of second order: h squared times f xx, 2 h k times f xy, k squared times f yy. Below them the terms of third order: h cubed times f xxx, 3 h squared k times f xxy, 3 h k squared times f xyy, k cubed times f yyy. Lines join each term to the two terms below that it feeds, so 3 is 1 plus 2.">
  <style>.pascal-hot { fill: var(--accent); }</style>
  <path class="fig-line" d="M78.0 50.0 L42.0 90.0"/>
  <path class="fig-line" d="M78.0 50.0 L114.0 90.0"/>
  <path class="fig-line" d="M150.0 50.0 L114.0 90.0"/>
  <path class="fig-line" d="M150.0 50.0 L186.0 90.0"/>
  <path class="fig-line" d="M222.0 50.0 L186.0 90.0"/>
  <path class="fig-line" d="M222.0 50.0 L258.0 90.0"/>
  <rect class="fig-box" x="46.0" y="8.0" width="64.0" height="42.0" rx="4"/>
  <text class="fig-note" x="71.4" y="25.0" xml:space="preserve">h²</text>
  <text class="fig-note" x="68.1" y="40" xml:space="preserve">f<tspan dy="3">xx</tspan></text>
  <rect class="fig-box fig-focus" x="118.0" y="8.0" width="64.0" height="42.0" rx="4"/>
  <text class="fig-text" x="140.1" y="25" xml:space="preserve"><tspan class="pascal-hot">2</tspan>hk</text>
  <text class="fig-note" x="140.1" y="40" xml:space="preserve">f<tspan dy="3">xy</tspan></text>
  <rect class="fig-box" x="190.0" y="8.0" width="64.0" height="42.0" rx="4"/>
  <text class="fig-note" x="215.4" y="25.0" xml:space="preserve">k²</text>
  <text class="fig-note" x="212.1" y="40" xml:space="preserve">f<tspan dy="3">yy</tspan></text>
  <rect class="fig-box" x="10.0" y="90.0" width="64.0" height="42.0" rx="4"/>
  <text class="fig-note" x="35.4" y="107.0" xml:space="preserve">h³</text>
  <text class="fig-note" x="28.8" y="122" xml:space="preserve">f<tspan dy="3">xxx</tspan></text>
  <rect class="fig-box fig-focus" x="82.0" y="90.0" width="64.0" height="42.0" rx="4"/>
  <text class="fig-text" x="100.8" y="107" xml:space="preserve"><tspan class="pascal-hot">3</tspan>h²k</text>
  <text class="fig-note" x="100.8" y="122" xml:space="preserve">f<tspan dy="3">xxy</tspan></text>
  <rect class="fig-box fig-focus" x="154.0" y="90.0" width="64.0" height="42.0" rx="4"/>
  <text class="fig-text" x="172.8" y="107" xml:space="preserve"><tspan class="pascal-hot">3</tspan>hk²</text>
  <text class="fig-note" x="172.8" y="122" xml:space="preserve">f<tspan dy="3">xyy</tspan></text>
  <rect class="fig-box" x="226.0" y="90.0" width="64.0" height="42.0" rx="4"/>
  <text class="fig-note" x="251.4" y="107.0" xml:space="preserve">k³</text>
  <text class="fig-note" x="244.8" y="122" xml:space="preserve">f<tspan dy="3">yyy</tspan></text>
</svg>
```

```html figure=steps
<svg viewBox="0 0 300 152" role="img" aria-label="Four bars, the values at (2, 3) as terms are added. Order 0 gives 13, order 1 gives 33, order 2 gives 42, order 3 gives 43, which is the true value of f at (2, 3).">
  <style>.steps-old { fill: var(--line); } .steps-new { fill: var(--accent); }</style>
  <path class="fig-line" d="M259.8 20.0 L259.8 142.0" stroke-dasharray="2 3"/>
  <text class="fig-note" x="200.6" y="14.0" xml:space="preserve">f(2, 3) = 43</text>
  <text class="fig-note" x="8.0" y="43.0" xml:space="preserve">order 0</text>
  <rect class="steps-new" x="62.0" y="30.0" width="59.8" height="18.0" data-value="13" data-dim="w"/>
  <text class="fig-text" x="129.8" y="43.0" xml:space="preserve">13</text>
  <text class="fig-note" x="8.0" y="73.0" xml:space="preserve">order 1</text>
  <rect class="steps-old" x="62.0" y="60.0" width="59.8" height="18.0"/>
  <rect class="steps-new" x="121.8" y="60.0" width="92.0" height="18.0" data-value="20" data-dim="w"/>
  <text class="fig-text" x="221.8" y="73.0" xml:space="preserve">33</text>
  <text class="fig-note" x="8.0" y="103.0" xml:space="preserve">order 2</text>
  <rect class="steps-old" x="62.0" y="90.0" width="151.8" height="18.0"/>
  <rect class="steps-new" x="213.8" y="90.0" width="41.4" height="18.0" data-value="9" data-dim="w"/>
  <text class="fig-text" x="263.2" y="103.0" xml:space="preserve">42</text>
  <text class="fig-note" x="8.0" y="133.0" xml:space="preserve">order 3</text>
  <rect class="steps-old" x="62.0" y="120.0" width="193.2" height="18.0"/>
  <rect class="steps-new" x="255.2" y="120.0" width="4.6" height="18.0" data-value="1" data-dim="w"/>
  <text class="fig-text" x="267.8" y="133.0" xml:space="preserve">43</text>
</svg>
```

```html figure=contours
<svg viewBox="0 0 300 136" role="img" aria-label="Three contour maps on the square from -1 to 1. The contour of height 1 passes through the centre in each. For the true function it bends to the right above and below the centre. For order 1 it is a straight vertical line. For order 2 it bends to the right too, nearly as much close to the centre and less far from it.">
  <style>.contours-frame { fill: none; stroke: var(--line); } .contours-hot { fill: none; stroke: var(--accent); stroke-width: 2.5; } .contours-dot { fill: var(--fg); }</style>
  <text class="fig-text" x="34.2" y="14.0" xml:space="preserve">true f</text>
  <rect class="contours-frame" x="10.0" y="24.0" width="88.0" height="88.0"/>
  <path class="fig-line" d="M50.6 112.0 L47.3 109.8 L44.4 107.6 L41.8 105.4 L39.4 103.2 L37.2 101.0 L35.3 98.8 L33.5 96.6 L31.9 94.4 L30.5 92.2 L29.2 90.0 L28.1 87.8 L27.1 85.6 L26.3 83.4 L25.5 81.2 L24.9 79.0 L24.4 76.8 L24.0 74.6 L23.7 72.4 L23.6 70.2 L23.5 68.0 L23.6 65.8 L23.7 63.6 L24.0 61.4 L24.4 59.2 L24.9 57.0 L25.5 54.8 L26.3 52.6 L27.1 50.4 L28.1 48.2 L29.2 46.0 L30.5 43.8 L31.9 41.6 L33.5 39.4 L35.3 37.2 L37.2 35.0 L39.4 32.8 L41.8 30.6 L44.4 28.4 L47.3 26.2 L50.6 24.0"/>
  <path class="contours-hot" d="M81.1 112.0 L77.8 109.8 L74.9 107.6 L72.3 105.4 L69.9 103.2 L67.7 101.0 L65.8 98.8 L64.0 96.6 L62.4 94.4 L61.0 92.2 L59.7 90.0 L58.6 87.8 L57.6 85.6 L56.8 83.4 L56.0 81.2 L55.4 79.0 L54.9 76.8 L54.5 74.6 L54.2 72.4 L54.1 70.2 L54.0 68.0 L54.1 65.8 L54.2 63.6 L54.5 61.4 L54.9 59.2 L55.4 57.0 L56.0 54.8 L56.8 52.6 L57.6 50.4 L58.6 48.2 L59.7 46.0 L61.0 43.8 L62.4 41.6 L64.0 39.4 L65.8 37.2 L67.7 35.0 L69.9 32.8 L72.3 30.6 L74.9 28.4 L77.8 26.2 L81.1 24.0"/>
  <path class="fig-line" d="M97.6 111.1 L94.5 108.9 L91.7 106.7 L89.1 104.5 L86.9 102.3 L84.8 100.1 L82.9 97.9 L81.2 95.7 L79.7 93.5 L78.3 91.3 L77.1 89.1 L76.0 86.9 L75.1 84.7 L74.3 82.5 L73.6 80.3 L73.0 78.1 L72.6 75.9 L72.2 73.7 L72.0 71.5 L71.9 69.3 L71.8 67.1 L71.9 64.9 L72.2 62.7 L72.5 60.5 L72.9 58.3 L73.5 56.1 L74.1 53.9 L74.9 51.7 L75.8 49.5 L76.9 47.3 L78.1 45.1 L79.4 42.9 L80.9 40.7 L82.6 38.5 L84.4 36.3 L86.4 34.1 L88.7 31.9 L91.1 29.7 L93.9 27.5 L96.9 25.3 L97.6 24.9"/>
  <path class="fig-line" d="M97.8 100.6 L95.9 98.4 L94.2 96.2 L92.6 94.0 L91.3 91.8 L90.0 89.6 L88.9 87.4 L87.9 85.2 L87.1 83.0 L86.4 80.8 L85.8 78.6 L85.3 76.4 L84.9 74.2 L84.7 72.0 L84.5 69.8 L84.5 67.6 L84.6 65.4 L84.8 63.2 L85.1 61.0 L85.5 58.8 L86.0 56.6 L86.6 54.4 L87.4 52.2 L88.3 50.0 L89.3 47.8 L90.5 45.6 L91.8 43.4 L93.2 41.2 L94.9 39.0 L96.7 36.8 L97.8 35.4"/>
  <circle class="contours-dot" cx="54.0" cy="68.0" r="3"/>
  <text class="fig-note" x="10.0" y="127.0" xml:space="preserve">-1</text>
  <text class="fig-note" x="50.7" y="127.0" xml:space="preserve">x</text>
  <text class="fig-note" x="91.4" y="127.0" xml:space="preserve">1</text>
  <text class="fig-text" x="126.9" y="14.0" xml:space="preserve">order 1</text>
  <rect class="contours-frame" x="106.0" y="24.0" width="88.0" height="88.0"/>
  <path class="fig-line" d="M128.0 112.0 L128.0 24.0"/>
  <path class="contours-hot" d="M150.0 112.0 L150.0 24.0"/>
  <path class="fig-line" d="M172.0 112.0 L172.0 24.0"/>
  <circle class="contours-dot" cx="150.0" cy="68.0" r="3"/>
  <text class="fig-note" x="106.0" y="127.0" xml:space="preserve">-1</text>
  <text class="fig-note" x="146.7" y="127.0" xml:space="preserve">x</text>
  <text class="fig-note" x="187.4" y="127.0" xml:space="preserve">1</text>
  <text class="fig-text" x="222.9" y="14.0" xml:space="preserve">order 2</text>
  <rect class="contours-frame" x="202.0" y="24.0" width="88.0" height="88.0"/>
  <path class="fig-line" d="M246.0 112.0 L202.0 68.0 L246.0 24.0"/>
  <path class="contours-hot" d="M264.2 112.0 L262.7 109.8 L261.2 107.6 L259.7 105.4 L258.3 103.2 L257.0 101.0 L255.7 98.8 L254.5 96.6 L253.3 94.4 L252.2 92.2 L251.2 90.0 L250.2 87.8 L249.4 85.6 L248.6 83.4 L247.9 81.2 L247.4 79.0 L246.9 76.8 L246.5 74.6 L246.2 72.4 L246.1 70.2 L246.0 68.0 L246.1 65.8 L246.2 63.6 L246.5 61.4 L246.9 59.2 L247.4 57.0 L247.9 54.8 L248.6 52.6 L249.4 50.4 L250.2 48.2 L251.2 46.0 L252.2 43.8 L253.3 41.6 L254.5 39.4 L255.7 37.2 L257.0 35.0 L258.3 32.8 L259.7 30.6 L261.2 28.4 L262.7 26.2 L264.2 24.0"/>
  <path class="fig-line" d="M278.2 112.0 L277.0 109.8 L275.8 107.6 L274.6 105.4 L273.5 103.2 L272.4 101.0 L271.4 98.8 L270.5 96.6 L269.6 94.4 L268.8 92.2 L268.0 90.0 L267.3 87.8 L266.7 85.6 L266.1 83.4 L265.6 81.2 L265.2 79.0 L264.8 76.8 L264.6 74.6 L264.4 72.4 L264.3 70.2 L264.2 68.0 L264.3 65.8 L264.4 63.6 L264.6 61.4 L264.8 59.2 L265.2 57.0 L265.6 54.8 L266.1 52.6 L266.7 50.4 L267.3 48.2 L268.0 46.0 L268.8 43.8 L269.6 41.6 L270.5 39.4 L271.4 37.2 L272.4 35.0 L273.5 32.8 L274.6 30.6 L275.8 28.4 L277.0 26.2 L278.2 24.0"/>
  <path class="fig-line" d="M290.0 112.0 L288.9 109.8 L287.9 107.6 L286.9 105.4 L285.9 103.2 L285.0 101.0 L284.2 98.8 L283.4 96.6 L282.7 94.4 L282.0 92.2 L281.3 90.0 L280.7 87.8 L280.2 85.6 L279.8 83.4 L279.3 81.2 L279.0 79.0 L278.7 76.8 L278.5 74.6 L278.3 72.4 L278.2 70.2 L278.2 68.0 L278.2 65.8 L278.3 63.6 L278.5 61.4 L278.7 59.2 L279.0 57.0 L279.3 54.8 L279.8 52.6 L280.2 50.4 L280.7 48.2 L281.3 46.0 L282.0 43.8 L282.7 41.6 L283.4 39.4 L284.2 37.2 L285.0 35.0 L285.9 32.8 L286.9 30.6 L287.9 28.4 L288.9 26.2 L290.0 24.0"/>
  <circle class="contours-dot" cx="246.0" cy="68.0" r="3"/>
  <text class="fig-note" x="202.0" y="127.0" xml:space="preserve">-1</text>
  <text class="fig-note" x="242.7" y="127.0" xml:space="preserve">x</text>
  <text class="fig-note" x="283.4" y="127.0" xml:space="preserve">1</text>
</svg>
```
