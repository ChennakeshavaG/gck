---
title: "Finding maxima, minima and saddle points: worked examples"
date: 2026-12-20
description: "Three functions taken from start to finish: stationary points, Hessian matrices, the signs that decide the type, and what to do when they decide nothing."
---

The [previous post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/03-maxima-minima-and-the-hessian/) set up the test: build the [Hessian matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/03-maxima-minima-and-the-hessian/) at a point, check the signs of the [leading principal minors](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/03-maxima-minima-and-the-hessian/), and read off the type. This post uses that test from start to end on two functions, so you can see every step and where mistakes are easy to make. A third function shows what to do when the test cannot decide.

## What we are looking for

Given a formula $f(x, y)$, we want every point where $f$ has a maximum or a minimum, and the value there. The maximum and minimum values of a function, taken together, are called its **extreme values**.

Two things are being asked for, and they are different. The **point** is *where*: a pair $(a, b)$. The **value** is *how high*: the number $f(a, b)$. Mixing them up is a common mistake.

A [saddle point](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/03-maxima-minima-and-the-hessian/) is a [stationary point](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/01-mean-value-theorem-and-rolles-theorem/) that gives no extreme value: the surface is flat there, but it is not a peak or a valley.

## The procedure

The test has four steps.

**Step 1.** Set both [partial derivatives](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/) to zero and solve:

$$
f_x = 0 \quad \text{and} \quad f_y = 0
$$

Every solution is a stationary point. The reason only these points need checking: at a maximum or minimum inside the region, [both slopes are zero](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/01-mean-value-theorem-and-rolles-theorem/) (when they exist), so no other point inside where both slopes exist can be an extreme.

**Step 2.** Find the three [second partial derivatives](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/02-taylor-series-in-two-variables/) $f_{xx}$, $f_{xy}$, and $f_{yy}$ as formulas in $x$ and $y$.

**Step 3.** Write the Hessian at each stationary point by substituting that point's coordinates into the formulas from Step 2:

$$
H = \begin{bmatrix}
f_{xx} & f_{xy} \\
f_{xy} & f_{yy}
\end{bmatrix}
$$

In general the matrix is different at each point.

**Step 4.** Compute the leading principal minors at that point. For two variables there are two: $A_1 = f_{xx}$ and $A_2$ (called $D$ in the previous post), the [determinant](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/) of $H$:

$$
A_2 = f_{xx}\,f_{yy} - f_{xy}^2
$$

Check $A_2$ first. If $A_2 > 0$, then check $A_1$:

- $A_2 > 0$ and $A_1 > 0$: **minimum**.
- $A_2 > 0$ and $A_1 < 0$: **maximum**.
- $A_2 < 0$: **saddle point**, whatever $A_1$ is.
- [$A_2 = 0$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/03-maxima-minima-and-the-hessian/): the test does not decide; another method is needed, such as looking at the values of $f$ near the point.

Finally, to find the extreme **value**, substitute the point into $f$ itself, not into a derivative.

```figure
procedure
The four steps and the branches by sign of the leading principal minors. Shaded boxes are the three types; the sign of A1 is needed only when A2 is positive.
```

**Conditions.** The test requires that the second partial derivatives are continuous near the point. All the functions in this post are polynomials, so that holds everywhere. The procedure also assumes that $x$ and $y$ may be any real numbers, with no boundary. This is called **unconstrained optimization**: looking for the lowest or highest values with no restriction on the inputs. On a region with an edge, an extreme value can sit on the edge without the slopes being zero; the edge needs its own separate check.

## Example 1: one stationary point

> Find the maxima and minima of $f(x, y) = x^3 + 2xy - 2x - 4y$.

Before reading the solution, try Step 1 yourself: set $f_x = 0$ and $f_y = 0$ and solve.

### Step 1: stationary points

Differentiate $f$ with respect to $x$ (treating $y$ as a constant) and with respect to $y$ (treating $x$ as a constant):

$$
\begin{aligned}
f_x &= 3x^2 + 2y - 2 = 0 \\
f_y &= 2x - 4 = 0
\end{aligned}
$$

Start with the second equation, because it involves only $x$:

$$
2x - 4 = 0 \implies x = 2
$$

Substitute $x = 2$ into the first equation:

$$
\begin{aligned}
12 + 2y - 2 &= 0 \\
2y &= -10 \\
y &= -5
\end{aligned}
$$

There is one stationary point: $(2, -5)$.

A quick check: $f_x(2, -5) = 12 - 10 - 2 = 0$ and $f_y(2, -5) = 4 - 4 = 0$. Both zero, as required.

### Step 2: second partial derivatives

Differentiate $f_x = 3x^2 + 2y - 2$ again:

- $f_{xx} = 6x$ (by $x$).
- $f_{xy} = 2$ (by $y$; the same result comes from differentiating $f_y$ by $x$, as it must when the second derivatives are continuous: see [mixed partials](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/02-taylor-series-in-two-variables/)).

Differentiate $f_y = 2x - 4$ by $y$: there is no $y$ in it, so $f_{yy} = 0$.

### Step 3: the Hessian at (2, -5)

Substitute $x = 2$, $y = -5$ into the formulas:

$$
H = \begin{bmatrix}
12 & 2 \\ 2 & 0
\end{bmatrix}
$$

### Step 4: the signs

$$
\begin{aligned}
A_2 &= 12 \cdot 0 - 2^2 = -4
\end{aligned}
$$

$A_2 < 0$: this is a **saddle point**. We do not need $A_1$ at all when $A_2$ is negative.

Notice that $A_1 = 12 > 0$. A common mistake is to stop at "$A_1 > 0$" and declare a minimum. That is wrong. $A_1 > 0$ alone does not make a minimum; it only matters once $A_2 > 0$ has been confirmed.

Because the only stationary point is a saddle, $f$ has **no maximum and no minimum** anywhere. It has no extreme values.

### A shortcut to spot

Whenever $f_{yy} = 0$ (or $f_{xx} = 0$) and $f_{xy} \ne 0$ at a stationary point, you get $A_2 = -f_{xy}^2$, which is always negative. That means a saddle, immediately.

### Checking with values

The height at the saddle is:

$$
\begin{aligned}
f(2, -5) &= 8 - 20 - 4 + 20 \\
&= 4
\end{aligned}
$$

Now look at nearby points. $f(2.1, -5) = 4.061$, which is higher. $f(2.1, -6) = 3.861$, which is lower. So the surface rises in one direction and falls in another, exactly what a saddle does.

For an exact description, the change when you step by $(h, k)$ from $(2, -5)$ is:

$$
\begin{aligned}
f(2+h,\, -5+k) - 4 \\
= 6h^2 + h^3 + 2hk
\end{aligned}
$$

Set $h = 0$: the change is $0$ for every $k$. That means $f(2, y) = 4$ for every $y$: the surface is perfectly flat along the line $x = 2$. Steps along $x$ alone show only a rise (the $6h^2$ term dominates for small $h$). The fall appears only in a slanted direction, through the $2hk$ term. This is [why checking $x$ and $y$ separately is not enough](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/03-maxima-minima-and-the-hessian/).

```figure
crossing
Contour map of f near the saddle. Two height-4 lines cross at (2, -5). Shaded wedges with dashed lines are lower than 4; thin solid lines are higher. The thick vertical line is x = 2, where the height is 4 everywhere. The x and y scales differ, with y squeezed four times.
```

The [contour map](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/) shows the signature shape of a saddle with $A_2 < 0$: two level lines at the same height crossing at the stationary point, with alternating wedges of higher and lower ground.

## Example 2: four stationary points

> Find the extreme values of $f(x, y) = x^3 + y^3 - 3x - 12y + 20$.

### Step 1: stationary points

$$
\begin{aligned}
f_x &= 3x^2 - 3 = 0 \\
f_y &= 3y^2 - 12 = 0
\end{aligned}
$$

The first equation gives $x^2 = 1$, so $x = 1$ or $x = -1$. The second gives $y^2 = 4$, so $y = 2$ or $y = -2$.

Keep both roots, plus and minus. A lost root loses entire stationary points.

Here something pleasant happens: the first equation has only $x$ and the second has only $y$. That means any value of $x$ can pair with any value of $y$. Two choices for $x$ times two choices for $y$ gives four stationary points:

$$
(1, 2),\; (1, -2),\;
(-1, 2),\; (-1, -2)
$$

This free pairing works only because each equation involves one variable. In Example 1, $y$ depended on $x$, so each $x$ came with its own $y$.

### Step 2: second partial derivatives

$$
\begin{aligned}
f_{xx} &= 6x \\
f_{xy} &= 0 \\
f_{yy} &= 6y
\end{aligned}
$$

The [mixed partial](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/02-taylor-series-in-two-variables/) $f_{xy}$ is zero because the $x$ terms and $y$ terms in $f$ are completely separate. You can write $f$ as $(x^3 - 3x) + (y^3 - 12y) + 20$: a function of $x$ alone plus a function of $y$ alone, plus a constant.

The constant $+20$ disappears in every derivative. It has no effect on the stationary points or their types, only on the final values.

### Steps 3 and 4: the Hessian and its signs at each point

**At $(1, 2)$:**

$$
H = \begin{bmatrix}
6 & 0 \\ 0 & 12
\end{bmatrix}
$$

$A_1 = 6$, $A_2 = 6 \cdot 12 - 0 = 72$. Both positive: **minimum**.

**At $(1, -2)$:**

$$
H = \begin{bmatrix}
6 & 0 \\ 0 & -12
\end{bmatrix}
$$

$A_2 = 6 \cdot (-12) - 0 = -72 < 0$: **saddle**.

Now, before reading further, work out the Hessian, $A_1$, and $A_2$ at the remaining two points, $(-1, 2)$ and $(-1, -2)$, and decide their types.

**At $(-1, 2)$:**

$$
H = \begin{bmatrix}
-6 & 0 \\ 0 & 12
\end{bmatrix}
$$

$A_2 = (-6)(12) - 0 = -72 < 0$: **saddle**.

**At $(-1, -2)$:**

$$
H = \begin{bmatrix}
-6 & 0 \\ 0 & -12
\end{bmatrix}
$$

$A_2 = (-6)(-12) - 0 = 72 > 0$. Now check $A_1 = -6 < 0$: **maximum**.

Notice how $A_2$ came out positive: a negative times a negative. The pattern for a maximum is not "$A_1$ and $A_2$ both negative." The pattern is $A_2 > 0$ and $A_1 < 0$.

```figure
hessians
The four Hessian matrices placed as the points lie on a map: x = -1 on the left, x = 1 on the right, y = 2 at the top, y = -2 at the bottom. The two extreme points are shaded.
```

### Summary of the four points

| Point | $A_1$, $A_2$ | Type |
|---|---|---|
| $(1, 2)$ | 6, 72 | minimum |
| $(1, -2)$ | 6, $-72$ | saddle |
| $(-1, 2)$ | $-6$, $-72$ | saddle |
| $(-1, -2)$ | $-6$, 72 | maximum |

### The extreme values

Substitute each extreme point into $f$ (not into a derivative):

$$
\begin{aligned}
f(1, 2) &= 1 + 8 - 3 - 24 + 20 \\
&= 2
\end{aligned}
$$

$$
\begin{aligned}
f(-1, -2) &= -1 - 8 + 3 \\
&\quad + 24 + 20 \\
&= 38
\end{aligned}
$$

The extreme values are **2** (the minimum value) and **38** (the maximum value).

For completeness, the saddle heights are $f(1, -2) = 34$ and $f(-1, 2) = 6$. These are not extreme values.

### Seeing the saddle in the numbers

Take the saddle at $(1, -2)$, height 34. Step along $x$: $f(0, -2) = 36$ and $f(2, -2) = 38$, both higher. Step along $y$: $f(1, -1) = 29$ and $f(1, -3) = 27$, both lower. Higher in one direction, lower in another: a saddle.

```figure
landscape
Contour map of f with the four points marked. Closed rings surround the minimum at (1, 2) and the maximum at (-1, -2). The thick level line through each saddle crosses itself there: height 6 at (-1, 2) and height 34 at (1, -2). The number after each type is the height.
```

## Example 3: when the test cannot decide

> Find the stationary points of $f(x, y) = xy^2$. Can the Hessian test classify them?

**Stationary points.**

$$
\begin{aligned}
f_x &= y^2 = 0 \\
f_y &= 2xy = 0
\end{aligned}
$$

The first equation gives $y = 0$. The second is then true for every $x$. So every point $(x, 0)$ is stationary: the whole $x$-axis.

**The Hessian.** $f_{xx} = 0$, $f_{xy} = 2y$, $f_{yy} = 2x$. At $(x, 0)$:

$$
H = \begin{bmatrix}
0 & 0 \\ 0 & 2x
\end{bmatrix}
$$

$A_2 = 0 \cdot 2x - 0^2 = 0$ at every one of these points. The test decides nothing. That sentence, with the reason $\det H = 0$, is the full answer to the question asked.

**What the points really are.** Look at the values. On the $x$-axis $f = 0$, so ask where $xy^2$ is above or below 0 nearby. Since $y^2$ is never negative, the sign comes from $x$ alone.

| Point | Nearby values | Type |
|---|---|---|
| $(x, 0)$, $x > 0$ | 0 or above | minimum |
| $(x, 0)$, $x < 0$ | 0 or below | maximum |
| $(0, 0)$ | both signs | saddle |

The minima and maxima are not strict: moving along the $x$-axis keeps the value at 0. At the origin, $f(0.1, 0.1) = 0.001$ and $f(-0.1, 0.1) = -0.001$, and the same happens as close as you like.

So "the test does not decide" describes the test. The points still have a type, and all three types appear here with $A_2 = 0$.

## A fast method when the mixed partial is zero

In Example 2, every Hessian is a [diagonal matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/01-diagonal-matrices-and-diagonalization/) because $f_{xy} = 0$. When that happens, $A_2 = f_{xx}\,f_{yy}$, and you can read the type from the signs of the two diagonal entries alone:

- Both positive: minimum.
- Both negative: maximum.
- Opposite signs: saddle.
- Either one zero: $A_2 = 0$, and the test does not decide.

This shortcut applies whenever $f_{xy} = 0$ at the point. That happens whenever $f$ is a function of $x$ alone plus a function of $y$ alone, as in Example 2. But be careful: in general, two positive signs on the diagonal are **not** enough for a minimum. You must check that $f_{xy} = 0$ before using this rule.

## Local, not global

The test looks at the ground near each point. The minimum it finds is a **local** minimum: no lower value close by. A [global minimum](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/) means no lower value anywhere the function is defined. The same distinction applies to maxima, with "higher."

So is 2 the lowest value $f$ ever takes in Example 2?

```figure
slice
Heights along the line y = 2, the curve x cubed minus 3x plus 4. A dashed line marks height 2. The thick part for x below -2 is lower than the local minimum. The dot at x = 1 is the local minimum. The dot at x = -1 is the saddle at height 6, a top in this slice only.
```

No. For instance, $f(-3, 2) = -14$, well below 2. And 38 is not the highest: $f(4, -2) = 88$.

Along the line $y = 2$ the function becomes $f(x, 2) = x^3 - 3x + 4$. Far from 0 on either side, the $x^3$ term outgrows $3x$: $f(10, 2) = 974$ and $f(-10, 2) = -966$. There is no limit either way. So $f$ has **no global minimum and no global maximum**.

A question can also ask for the maximum and minimum along a line only. Do what we did here: put the line into $f$, then use the one-variable test. On $y = 2$ the slope $3x^2 - 3$ is zero at $x = \pm 1$, and the second derivative $6x$ makes $x = 1$ a minimum and $x = -1$ a maximum of the slice. In the whole plane $(-1, 2)$ is a saddle, so the two answers can differ.

Exactly where the slice dips below 2: $f(x, 2) - 2 = (x-1)^2(x+2)$, which is negative precisely when $x < -2$.

A hint from the values: the local minimum of 2 and the local maximum of 38 say nothing about what happens far away.

### Why the starting point matters

If you run [gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) on Example 2 with a learning rate of 0.05, [the outcome depends on where you start](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/). From $(0, 0)$, the $x$-values go $0, 0.15, 0.297, \ldots$ (last one rounded) and the point settles at the local minimum $(1, 2)$. From $(-1.5, 0)$, the $x$-values go $-1.5, -1.688, -1.965, \ldots$ (last two rounded) and the point runs off with no end, the height falling without limit. Same function, same learning rate, different start.

## Common mistakes

- **Stopping at $A_1 > 0$ and declaring a minimum.** Example 1: $A_1 = 12 > 0$, but it was a saddle.
- **Keeping only one root.** From $x^2 = 1$, writing $x = 1$ and forgetting $x = -1$ loses two stationary points.
- **Substituting numbers before the second differentiation.** The formula $f_{xx}$ must come from $3x^2 - 3$, not from the number $0$ you got by evaluating $f_x$ at the stationary point.
- **Dividing by a variable while solving.** From $x = x^4$, dividing both sides by $x$ gives $x^3 = 1$, so $x = 1$, and you lose $x = 0$. Instead, write $x(x^3 - 1) = 0$ and keep both solutions.
- **Giving the point when the value is asked**, or the other way round.

## Symbols

| Symbol | Meaning |
|---|---|
| $(a, b)$ | A stationary point |
| $f_x$, $f_y$ | Slopes along $x$ and $y$ |
| $f_{xx}$, $f_{xy}$, $f_{yy}$ | Second partial derivatives |
| $H$ | Hessian matrix |
| $A_1$ | Top-left entry of $H$ |
| $A_2$ | Determinant of $H$ (two variables) |
| $A_3$ | Determinant of $H$ (three variables) |
| $h$, $k$ | Steps from the point in $x$ and $y$ |

## What to remember

- Slopes to zero, second derivatives, $H$ at each point, then the signs of $A_2$ and $A_1$. The value comes from $f$.
- $A_2 < 0$: saddle, whatever $A_1$ is. $A_2 = 0$: not decided.
- When one equation has only $x$ and the other only $y$, every combination of roots is a stationary point.
- $f_{xy} = 0$: read the type from the two diagonal signs, unless one of them is 0.
- The test finds local extremes. Deciding whether they are global needs a separate argument.

## Test yourself

1. Three variables:

   $$
   \begin{aligned}
   f(x,y,z) &= x^2 + y^2 + z^2 \\
   &\quad - xy + yz - 4x
   \end{aligned}
   $$

   Find the stationary point, its type, and the value. (With three variables, $A_1$, $A_2$, $A_3$ all positive means a minimum.)

2. $f(x,y) = x^3 + y^3 - 3xy$. Find the stationary points and their types.

3. The $+20$ in Example 2 is changed to $-5$. What changes?

4. The function $x^2 + y^3$ has a stationary point at $(0, 0)$. What does the test say, and what is the point really?

5. From an earlier post: why must $f_x$ and $f_y$ be zero at a maximum inside the region, when they exist there?

6. From memory: sketch where the four stationary points of Example 2 lie and mark each type.

> **Answers.**
>
> **1.** Set the three partials to zero:
> $f_x = 2x - y - 4 = 0$,
> $f_y = 2y - x + z = 0$,
> $f_z = 2z + y = 0$.
> From the third: $y = -2z$. Into the second: $x = 2y + z = -3z$. Into the first: $-6z + 2z - 4 = 0$, so $z = -1$, $y = 2$, $x = 3$. One stationary point: $(3, 2, -1)$.
>
> $$
> H = \begin{bmatrix}
> 2 & -1 & 0 \\
> -1 & 2 & 1 \\
> 0 & 1 & 2
> \end{bmatrix}
> $$
>
> $A_1 = 2$. $A_2 = 4 - 1 = 3$. For $A_3$, expand the [3 by 3 determinant](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/):
>
> $$
> \begin{aligned}
> A_3 &= 2(4-1) \\
> &\quad + 1(-2-0) + 0 \\
> &= 6 - 2 = 4
> \end{aligned}
> $$
>
> All three positive: **minimum** at $(3, 2, -1)$. Value: $9 + 4 + 1 - 6 - 2 - 12 = -6$.
>
> Going deeper: $f$ has no term above degree 2, so the order-2 change from the [Taylor series](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/02-taylor-series-in-two-variables/) is the exact change for a step of any size. With $H$ [positive definite](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/03-maxima-minima-and-the-hessian/), that change is above 0 for every step, so $-6$ is also the global minimum.
>
> **2.** $f_x = 3x^2 - 3y = 0$ gives $y = x^2$. $f_y = 3y^2 - 3x = 0$ gives $x = y^2 = x^4$. Write $x - x^4 = x(1 - x^3) = 0$, so $x = 0$ or $x = 1$. (Do not divide by $x$; that loses $x = 0$.) The stationary points are $(0, 0)$ and $(1, 1)$.
>
> $f_{xx} = 6x$, $f_{xy} = -3$, $f_{yy} = 6y$.
>
> At $(0, 0)$: $A_2 = 0 - 9 = -9 < 0$: **saddle**. At $(1, 1)$: $A_1 = 6$, $A_2 = 36 - 9 = 27 > 0$: **minimum**, value $1 + 1 - 3 = -1$.
>
> **3.** Replacing $+20$ with $-5$ subtracts 25 from every value. The minimum value becomes $2 - 25 = -23$, the maximum value becomes $38 - 25 = 13$. The stationary points and their types are unchanged, because a constant disappears in every derivative.
>
> **4.** $f_{xx} = 2$, $f_{xy} = 0$, $f_{yy} = 6y = 0$ at the origin. $A_2 = 2 \cdot 0 - 0 = 0$: **not decided**. Looking at values along $x = 0$: $f(0, y) = y^3$, which is positive for $y > 0$ and negative for $y < 0$, as close to the origin as you like. So the point is a **saddle**.
>
> **5.** Hold $y$ fixed: $f$ becomes a function of $x$ alone that has a maximum at that point, so its slope (which is $f_x$) is zero. The same argument with $x$ fixed gives $f_y = 0$.
>
> **6.** Minimum at upper right $(1, 2)$. Maximum at lower left $(-1, -2)$. Saddles at upper left $(-1, 2)$ and lower right $(1, -2)$.

## Figures

```html figure=procedure
<svg viewBox="0 0 300 330" role="img" aria-label="A flow of four steps. 1: set the slopes to 0 and solve. 2: find the second derivatives. 3: write H at each point. 4: look at the sign of A2 at that point. A2 negative: saddle. A2 zero: not decided. A2 positive: look at the sign of A1. A1 negative: maximum. A1 positive: minimum.">
  <style>.procedure-end { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <defs><marker id="procedure-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 Z"/></marker></defs>
  <rect class="fig-box" x="60.0" y="8.0" width="180.0" height="28.0" rx="4"/>
  <text class="fig-text" x="84.0" y="26.0" xml:space="preserve">1. slopes = 0, solve</text>
  <path class="fig-line" marker-end="url(#procedure-arrow)" d="M150.0 36.0 L150.0 54.0"/>
  <rect class="fig-box" x="60.0" y="54.0" width="180.0" height="28.0" rx="4"/>
  <text class="fig-text" x="80.7" y="72.0" xml:space="preserve">2. second derivatives</text>
  <path class="fig-line" marker-end="url(#procedure-arrow)" d="M150.0 82.0 L150.0 100.0"/>
  <rect class="fig-box" x="60.0" y="100.0" width="180.0" height="28.0" rx="4"/>
  <text class="fig-text" x="90.6" y="118.0" xml:space="preserve">3. H at each point</text>
  <path class="fig-line" marker-end="url(#procedure-arrow)" d="M150.0 128.0 L150.0 146.0"/>
  <rect class="fig-box" x="60.0" y="146.0" width="180.0" height="28.0" rx="4"/>
  <text class="fig-text" x="107.1" y="164.0" xml:space="preserve">4. sign of A<tspan dy="3">2</tspan></text>
  <path class="fig-line" marker-end="url(#procedure-arrow)" d="M90.0 174.0 L52.0 222.0"/>
  <path class="fig-line" marker-end="url(#procedure-arrow)" d="M150.0 174.0 L150.0 222.0"/>
  <path class="fig-line" marker-end="url(#procedure-arrow)" d="M210.0 174.0 L248.0 222.0"/>
  <text class="fig-note" x="34.7" y="200.0" xml:space="preserve">−</text>
  <text class="fig-note" x="158.7" y="200.0" xml:space="preserve">0</text>
  <text class="fig-note" x="246.7" y="200.0" xml:space="preserve">+</text>
  <rect class="procedure-end" x="8.0" y="222.0" width="88.0" height="28.0" rx="4"/>
  <text class="fig-text" x="32.2" y="240.0" xml:space="preserve">saddle</text>
  <rect class="fig-box" x="106.0" y="222.0" width="88.0" height="28.0" rx="4"/>
  <text class="fig-note" x="113.7" y="240.0" xml:space="preserve">not decided</text>
  <rect class="fig-box" x="204.0" y="222.0" width="88.0" height="28.0" rx="4"/>
  <text class="fig-text" x="211.7" y="240.0" xml:space="preserve">sign of A<tspan dy="3">1</tspan><tspan dy="-3">?</tspan></text>
  <path class="fig-line" marker-end="url(#procedure-arrow)" d="M230.0 250.0 L198.0 294.0"/>
  <path class="fig-line" marker-end="url(#procedure-arrow)" d="M262.0 250.0 L254.0 294.0"/>
  <text class="fig-note" x="196.7" y="274.0" xml:space="preserve">−</text>
  <text class="fig-note" x="268.7" y="274.0" xml:space="preserve">+</text>
  <rect class="procedure-end" x="124.0" y="294.0" width="80.0" height="28.0" rx="4"/>
  <text class="fig-text" x="140.9" y="312.0" xml:space="preserve">maximum</text>
  <rect class="procedure-end" x="212.0" y="294.0" width="80.0" height="28.0" rx="4"/>
  <text class="fig-text" x="228.9" y="312.0" xml:space="preserve">minimum</text>
</svg>
```

```html figure=crossing
<svg viewBox="0 0 300 250" role="img" aria-label="Contour map of x cubed + 2xy − 2x − 4y for x from 1 to 3 and y from −9 to −1. Two lines at height 4 cross at the marked point (2, −5). Two opposite wedges are shaded and lower than 4, the other two are higher: a saddle point.">
  <style>.crossing-frame { fill: none; stroke: var(--line); } .crossing-ring { fill: none; stroke: var(--muted); stroke-width: 1.2; } .crossing-under { fill: none; stroke: var(--accent); stroke-width: 1.2; stroke-dasharray: 3 3; } .crossing-zero { fill: none; stroke: var(--accent); stroke-width: 2.5; } .crossing-low { fill: var(--accent); fill-opacity: 0.16; stroke: none; } .crossing-dot { fill: var(--fg); }</style>
  <rect class="crossing-frame" x="60" y="10" width="200" height="200"/>
  <path class="crossing-low" d="M160.0 110.0 L165.0 113.8 L170.0 117.6 L175.0 121.5 L180.0 125.5 L185.0 129.5 L190.0 133.6 L195.0 137.8 L200.0 142.0 L205.0 146.3 L210.0 150.6 L215.0 155.0 L220.0 159.5 L225.0 164.0 L230.0 168.6 L235.0 173.3 L240.0 178.0 L245.0 182.8 L250.0 187.6 L255.0 192.5 L260.0 197.5 L260.0 210.0 L160.0 210.0 Z"/>
  <path class="crossing-low" d="M160.0 110.0 L155.0 106.3 L150.0 102.6 L145.0 99.0 L140.0 95.5 L135.0 92.0 L130.0 88.6 L125.0 85.3 L120.0 82.0 L115.0 78.8 L110.0 75.6 L105.0 72.5 L100.0 69.5 L95.0 66.5 L90.0 63.6 L85.0 60.8 L80.0 58.0 L75.0 55.3 L70.0 52.6 L65.0 50.0 L60.0 47.5 L60.0 10.0 L160.0 10.0 Z"/>
  <path class="crossing-zero" d="M160.0 210.0 L160.0 10.0"/>
  <path class="crossing-zero" d="M60.0 47.5 L65.0 50.0 L70.0 52.6 L75.0 55.3 L80.0 58.0 L85.0 60.8 L90.0 63.6 L95.0 66.5 L100.0 69.5 L105.0 72.5 L110.0 75.6 L115.0 78.8 L120.0 82.0 L125.0 85.3 L130.0 88.6 L135.0 92.0 L140.0 95.5 L145.0 99.0 L150.0 102.6 L155.0 106.3 L160.0 110.0 L165.0 113.8 L170.0 117.6 L175.0 121.5 L180.0 125.5 L185.0 129.5 L190.0 133.6 L195.0 137.8 L200.0 142.0 L205.0 146.3 L210.0 150.6 L215.0 155.0 L220.0 159.5 L225.0 164.0 L230.0 168.6 L235.0 173.3 L240.0 178.0 L245.0 182.8 L250.0 187.6 L255.0 192.5 L260.0 197.5"/>
  <path class="crossing-under" d="M90.2 10.0 L87.8 10.4 L85.2 10.8 L82.8 11.0 L80.2 11.1 L77.8 11.2 L75.2 11.2 L72.8 11.1 L70.2 11.0 L67.8 10.8 L65.2 10.6 L62.8 10.3 L60.2 10.0 L60.0 10.0"/>
  <path class="crossing-under" d="M194.5 209.8 L197.0 207.0 L199.5 204.9 L202.0 203.2 L204.5 202.0 L207.0 201.2 L209.5 200.7 L212.0 200.5 L214.5 200.5 L217.0 200.7 L219.5 201.1 L222.0 201.6 L224.5 202.3 L227.0 203.2 L229.5 204.1 L232.0 205.2 L234.5 206.4 L237.0 207.6 L239.5 209.0 L241.2 210.0"/>
  <path class="crossing-under" d="M127.5 10.0 L125.0 13.9 L122.5 17.0 L120.0 19.5 L117.5 21.6 L115.0 23.2 L112.5 24.6 L110.0 25.6 L107.5 26.5 L105.0 27.1 L102.5 27.5 L100.0 27.8 L97.5 28.0 L95.0 28.1 L92.5 28.0 L90.0 27.9 L87.5 27.7 L85.0 27.4 L82.5 27.1 L80.0 26.8 L77.5 26.3 L75.0 25.9 L72.5 25.4 L70.0 24.8 L67.5 24.3 L65.0 23.7 L62.5 23.1 L60.0 22.5 L60.0 22.5"/>
  <path class="crossing-under" d="M174.2 208.7 L176.8 197.5 L179.2 189.8 L181.8 184.4 L184.2 180.5 L186.8 177.7 L189.2 175.7 L191.8 174.4 L194.2 173.7 L196.8 173.3 L199.2 173.2 L201.8 173.4 L204.2 173.9 L206.8 174.5 L209.2 175.4 L211.8 176.3 L214.2 177.4 L216.8 178.6 L219.2 179.9 L221.8 181.3 L224.2 182.8 L226.8 184.4 L229.2 186.0 L231.8 187.7 L234.2 189.4 L236.8 191.2 L239.2 193.1 L241.8 195.0 L244.2 196.9 L246.8 198.9 L249.2 200.9 L251.8 203.0 L254.2 205.1 L256.8 207.2 L259.2 209.3 L260.0 210.0"/>
  <path class="crossing-under" d="M146.0 10.5 L143.5 22.2 L141.0 30.4 L138.5 36.3 L136.0 40.6 L133.5 43.8 L131.0 46.2 L128.5 47.9 L126.0 49.2 L123.5 50.0 L121.0 50.6 L118.5 50.9 L116.0 51.0 L113.5 50.9 L111.0 50.7 L108.5 50.4 L106.0 50.0 L103.5 49.5 L101.0 48.9 L98.5 48.3 L96.0 47.6 L93.5 46.9 L91.0 46.1 L88.5 45.3 L86.0 44.5 L83.5 43.6 L81.0 42.7 L78.5 41.8 L76.0 40.9 L73.5 40.0 L71.0 39.1 L68.5 38.2 L66.0 37.2 L63.5 36.3 L61.0 35.4 L60.0 35.0"/>
  <path class="crossing-ring" d="M171.5 10.1 L174.0 31.5 L176.5 47.0 L179.0 58.9 L181.5 68.6 L184.0 76.6 L186.5 83.6 L189.0 89.7 L191.5 95.2 L194.0 100.2 L196.5 104.8 L199.0 109.1 L201.5 113.2 L204.0 117.0 L206.5 120.7 L209.0 124.2 L211.5 127.7 L214.0 131.0 L216.5 134.2 L219.0 137.4 L221.5 140.5 L224.0 143.6 L226.5 146.6 L229.0 149.6 L231.5 152.5 L234.0 155.5 L236.5 158.4 L239.0 161.2 L241.5 164.1 L244.0 166.9 L246.5 169.8 L249.0 172.6 L251.5 175.4 L254.0 178.2 L256.5 181.1 L259.0 183.9 L260.0 185.0"/>
  <path class="crossing-ring" d="M148.2 207.7 L145.8 187.3 L143.2 172.4 L140.8 161.0 L138.2 151.8 L135.8 144.1 L133.2 137.6 L130.8 131.9 L128.2 126.8 L125.8 122.3 L123.2 118.1 L120.8 114.3 L118.2 110.8 L115.8 107.5 L113.2 104.4 L110.8 101.5 L108.2 98.7 L105.8 96.0 L103.2 93.5 L100.8 91.0 L98.2 88.7 L95.8 86.4 L93.2 84.2 L90.8 82.1 L88.2 80.0 L85.8 78.0 L83.2 76.1 L80.8 74.2 L78.2 72.3 L75.8 70.5 L73.2 68.8 L70.8 67.0 L68.2 65.3 L65.8 63.7 L63.2 62.1 L60.8 60.5 L60.0 60.0"/>
  <path class="crossing-ring" d="M190.5 11.1 L193.0 22.5 L195.5 32.6 L198.0 41.6 L200.5 49.8 L203.0 57.4 L205.5 64.3 L208.0 70.8 L210.5 76.8 L213.0 82.5 L215.5 87.9 L218.0 93.0 L220.5 98.0 L223.0 102.7 L225.5 107.2 L228.0 111.6 L230.5 115.9 L233.0 120.0 L235.5 124.1 L238.0 128.0 L240.5 131.9 L243.0 135.7 L245.5 139.4 L248.0 143.1 L250.5 146.7 L253.0 150.2 L255.5 153.8 L258.0 157.2 L260.0 160.0"/>
  <path class="crossing-ring" d="M129.0 208.9 L126.5 198.2 L124.0 188.8 L121.5 180.4 L119.0 172.8 L116.5 165.9 L114.0 159.7 L111.5 153.9 L109.0 148.5 L106.5 143.5 L104.0 138.9 L101.5 134.5 L99.0 130.4 L96.5 126.5 L94.0 122.8 L91.5 119.2 L89.0 115.9 L86.5 112.6 L84.0 109.6 L81.5 106.6 L79.0 103.7 L76.5 101.0 L74.0 98.3 L71.5 95.8 L69.0 93.3 L66.5 90.9 L64.0 88.6 L61.5 86.3 L60.0 85.0"/>
  <path class="crossing-ring" d="M212.8 10.9 L215.2 19.5 L217.8 27.6 L220.2 35.2 L222.8 42.5 L225.2 49.3 L227.8 55.8 L230.2 62.1 L232.8 68.1 L235.2 73.8 L237.8 79.4 L240.2 84.8 L242.8 90.0 L245.2 95.0 L247.8 100.0 L250.2 104.8 L252.8 109.5 L255.2 114.0 L257.8 118.5 L260.0 122.5"/>
  <path class="crossing-ring" d="M105.2 209.7 L102.8 202.2 L100.2 195.2 L97.8 188.6 L95.2 182.5 L92.8 176.7 L90.2 171.3 L87.8 166.1 L85.2 161.3 L82.8 156.6 L80.2 152.2 L77.8 148.0 L75.2 143.9 L72.8 140.0 L70.2 136.3 L67.8 132.8 L65.2 129.3 L62.8 126.0 L60.2 122.8 L60.0 122.5"/>
  <circle class="crossing-dot" cx="160.0" cy="110.0" r="3.5"/>
  <text class="fig-note" x="56.7" y="226.0" xml:space="preserve">1</text>
  <text class="fig-text" x="156.7" y="226.0" xml:space="preserve">2</text>
  <text class="fig-note" x="256.7" y="226.0" xml:space="preserve">3</text>
  <text class="fig-note" x="39.4" y="20.0" xml:space="preserve">−1</text>
  <text class="fig-text" x="39.4" y="114.0" xml:space="preserve">−5</text>
  <text class="fig-note" x="39.4" y="210.0" xml:space="preserve">−9</text>
  <text class="fig-note" x="156.7" y="242.0" xml:space="preserve">x</text>
  <text class="fig-note" x="20.7" y="114.0" xml:space="preserve">y</text>
</svg>
```

```html figure=hessians
<svg viewBox="0 0 300 264" role="img" aria-label="The Hessian at four points, placed as on a map. At (−1, 2) the diagonal is −6 and 12: saddle. At (1, 2) it is 6 and 12: minimum. At (−1, −2) it is −6 and −12: maximum. At (1, −2) it is 6 and −12: saddle. All entries off the diagonal are 0.">
  <style>.hessians-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); } .hessians-bracket { fill: none; stroke: var(--muted); }</style>
  <rect class="fig-box" x="8" y="8" width="136" height="120" rx="4"/>
  <text class="fig-note" x="52.9" y="28.0" xml:space="preserve">(−1, 2)</text>
  <path class="hessians-bracket" d="M38.0 42.0 L32.0 42.0 L32.0 86.0 L38.0 86.0"/>
  <path class="hessians-bracket" d="M114.0 42.0 L120.0 42.0 L120.0 86.0 L114.0 86.0"/>
  <text class="fig-text" x="49.4" y="58.0" xml:space="preserve">−6</text>
  <text class="fig-note" x="92.7" y="58.0" xml:space="preserve">0</text>
  <text class="fig-note" x="52.7" y="80.0" xml:space="preserve">0</text>
  <text class="fig-text" x="89.4" y="80.0" xml:space="preserve">12</text>
  <text class="fig-text" x="56.2" y="114.0" xml:space="preserve">saddle</text>
  <rect class="hessians-hot" x="156" y="8" width="136" height="120" rx="4"/>
  <text class="fig-text" x="204.2" y="28.0" xml:space="preserve">(1, 2)</text>
  <path class="hessians-bracket" d="M186.0 42.0 L180.0 42.0 L180.0 86.0 L186.0 86.0"/>
  <path class="hessians-bracket" d="M262.0 42.0 L268.0 42.0 L268.0 86.0 L262.0 86.0"/>
  <text class="fig-text" x="200.7" y="58.0" xml:space="preserve">6</text>
  <text class="fig-text" x="240.7" y="58.0" xml:space="preserve">0</text>
  <text class="fig-text" x="200.7" y="80.0" xml:space="preserve">0</text>
  <text class="fig-text" x="237.4" y="80.0" xml:space="preserve">12</text>
  <text class="fig-text" x="200.9" y="114.0" xml:space="preserve">minimum</text>
  <rect class="hessians-hot" x="8" y="136" width="136" height="120" rx="4"/>
  <text class="fig-text" x="49.6" y="156.0" xml:space="preserve">(−1, −2)</text>
  <path class="hessians-bracket" d="M38.0 170.0 L32.0 170.0 L32.0 214.0 L38.0 214.0"/>
  <path class="hessians-bracket" d="M114.0 170.0 L120.0 170.0 L120.0 214.0 L114.0 214.0"/>
  <text class="fig-text" x="49.4" y="186.0" xml:space="preserve">−6</text>
  <text class="fig-text" x="92.7" y="186.0" xml:space="preserve">0</text>
  <text class="fig-text" x="52.7" y="208.0" xml:space="preserve">0</text>
  <text class="fig-text" x="86.1" y="208.0" xml:space="preserve">−12</text>
  <text class="fig-text" x="52.9" y="242.0" xml:space="preserve">maximum</text>
  <rect class="fig-box" x="156" y="136" width="136" height="120" rx="4"/>
  <text class="fig-note" x="200.9" y="156.0" xml:space="preserve">(1, −2)</text>
  <path class="hessians-bracket" d="M186.0 170.0 L180.0 170.0 L180.0 214.0 L186.0 214.0"/>
  <path class="hessians-bracket" d="M262.0 170.0 L268.0 170.0 L268.0 214.0 L262.0 214.0"/>
  <text class="fig-text" x="200.7" y="186.0" xml:space="preserve">6</text>
  <text class="fig-note" x="240.7" y="186.0" xml:space="preserve">0</text>
  <text class="fig-note" x="200.7" y="208.0" xml:space="preserve">0</text>
  <text class="fig-text" x="234.1" y="208.0" xml:space="preserve">−12</text>
  <text class="fig-text" x="204.2" y="242.0" xml:space="preserve">saddle</text>
</svg>
```

```html figure=landscape
<svg viewBox="0 0 300 385" role="img" aria-label="Contour map of x cubed + y cubed − 3x − 12y + 20 with four marked points. Closed rings surround the minimum at (1, 2), height 2, and the maximum at (−1, −2), height 38. Thick level lines cross at the two saddles, (−1, 2) at height 6 and (1, −2) at height 34.">
  <style>.landscape-frame { fill: none; stroke: var(--line); } .landscape-ring { fill: none; stroke: var(--muted); stroke-width: 1.2; } .landscape-pass { fill: none; stroke: var(--accent); stroke-width: 2.5; } .landscape-dot { fill: var(--fg); stroke: var(--bg); stroke-width: 1; }</style>
  <rect class="landscape-frame" x="44.4" y="44" width="211.2" height="299.2"/>
  <path class="landscape-ring" d="M44.4 152.6 L46.4 149.6 L47.8 147.4 L49.3 145.2 L51.0 142.6 L53.2 139.2 L55.0 136.4 L56.4 134.2 L57.7 132.0 L59.8 128.3 L61.4 125.4 L62.5 123.2 L64.2 119.4 L65.3 116.6 L66.4 112.8 L67.0 110.0 L67.3 105.6 L67.0 101.2 L66.4 98.6 L65.1 94.6 L64.2 92.4 L62.0 88.2 L60.6 85.8 L59.1 83.6 L57.5 81.4 L55.4 78.6 L53.2 75.9 L51.0 73.3 L48.8 70.7 L46.6 68.3 L44.5 66.0 L44.4 65.9"/>
  <path class="landscape-ring" d="M165.4 106.7 L165.4 104.6 L166.3 101.2 L167.6 99.0 L169.8 96.6 L172.3 94.6 L176.0 92.4 L178.6 91.3 L181.4 90.2 L185.2 89.2 L189.6 88.5 L194.0 88.2 L198.4 88.5 L202.8 89.4 L205.4 90.2 L209.4 92.2 L211.6 93.8 L213.8 96.0 L215.8 99.0 L216.7 101.2 L217.4 105.6 L216.7 110.0 L215.9 112.2 L213.8 115.6 L211.6 118.0 L209.4 119.7 L207.2 121.1 L202.8 122.9 L200.6 123.5 L196.2 124.1 L191.8 124.1 L187.4 123.6 L185.2 123.1 L180.8 121.7 L178.6 120.8 L174.8 118.8 L172.0 116.8 L169.8 114.9 L167.6 112.3 L166.3 110.0 Z"/>
  <path class="landscape-ring" d="M44.4 159.3 L46.6 156.3 L48.3 154.0 L49.9 151.8 L51.5 149.6 L53.2 147.4 L55.4 144.4 L57.6 141.5 L59.8 138.7 L61.5 136.4 L63.2 134.2 L64.9 132.0 L66.5 129.8 L68.6 126.8 L70.8 123.5 L72.4 121.0 L73.7 118.8 L75.2 115.8 L76.7 112.2 L77.4 109.2 L77.8 105.6 L77.4 102.1 L76.6 99.0 L75.2 95.8 L73.3 92.4 L71.9 90.2 L70.2 88.0 L68.5 85.8 L66.4 83.4 L64.2 80.9 L62.0 78.6 L59.8 76.3 L57.6 74.0 L55.4 71.8 L53.2 69.7 L51.0 67.5 L48.8 65.4 L46.6 63.3 L44.4 61.2 L44.4 61.2"/>
  <path class="landscape-ring" d="M143.4 109.7 L142.6 105.6 L143.4 101.6 L144.7 99.0 L146.3 96.8 L148.4 94.6 L151.0 92.4 L154.1 90.2 L156.6 88.7 L158.8 87.5 L162.1 85.8 L165.4 84.4 L167.6 83.5 L172.0 82.1 L174.2 81.4 L178.6 80.3 L183.0 79.5 L185.2 79.1 L189.6 78.7 L194.0 78.6 L198.4 78.7 L202.6 79.2 L205.0 79.6 L209.4 80.8 L211.6 81.6 L216.0 83.6 L218.2 85.0 L220.4 86.6 L222.6 88.6 L224.8 91.1 L227.0 94.6 L228.0 96.8 L229.2 101.0 L229.5 103.4 L229.5 107.8 L229.2 110.3 L228.1 114.4 L227.0 117.0 L224.8 120.9 L223.1 123.2 L221.1 125.4 L218.7 127.6 L216.0 129.6 L213.8 130.9 L211.6 132.1 L207.2 133.8 L205.0 134.4 L200.6 135.3 L196.2 135.7 L191.8 135.7 L187.4 135.3 L183.0 134.6 L180.8 134.2 L176.4 133.0 L173.4 132.0 L169.8 130.6 L167.6 129.7 L163.2 127.6 L161.0 126.4 L158.8 125.1 L155.8 123.2 L152.8 121.0 L150.2 118.8 L147.9 116.6 L146.1 114.4 L144.6 112.2 Z"/>
  <path class="landscape-ring" d="M44.4 192.2 L46.6 189.7 L48.8 187.2 L51.0 184.9 L53.2 182.7 L55.4 180.6 L57.6 178.6 L59.8 176.8 L62.0 175.0 L64.2 173.3 L66.6 171.6 L70.0 169.4 L73.0 167.6 L75.2 166.4 L78.0 165.0 L81.8 163.3 L84.0 162.5 L88.4 161.1 L90.6 160.6 L95.0 159.7 L99.4 159.1 L103.8 158.8 L108.2 158.8 L112.6 159.1 L117.0 159.5 L121.4 160.2 L123.7 160.6 L128.0 161.5 L132.4 162.5 L134.6 163.0 L139.0 164.1 L142.2 165.0 L145.6 165.9 L150.0 167.1 L152.2 167.7 L156.6 168.9 L158.8 169.5 L163.2 170.6 L167.4 171.6 L169.8 172.1 L174.2 173.0 L178.6 173.7 L180.8 174.1 L185.2 174.6 L189.6 174.9 L194.0 175.0 L198.4 174.9 L202.8 174.5 L207.2 173.8 L209.4 173.4 L213.8 172.3 L216.0 171.6 L220.4 169.9 L222.6 169.0 L226.1 167.2 L229.2 165.4 L231.4 163.9 L233.6 162.4 L235.9 160.6 L238.4 158.4 L240.7 156.2 L242.9 154.0 L244.8 151.8 L246.8 149.4 L249.0 146.4 L251.2 143.1 L252.5 140.8 L253.8 138.6 L255.6 135.0 L255.6 135.0"/>
  <path class="landscape-ring" d="M48.0 44.0 L51.0 45.7 L53.2 46.9 L56.0 48.4 L59.8 50.3 L62.0 51.4 L65.3 52.8 L68.6 54.2 L70.8 55.1 L75.2 56.6 L77.4 57.3 L81.8 58.6 L85.3 59.4 L88.4 60.1 L92.8 60.8 L97.2 61.2 L101.6 61.5 L106.0 61.6 L106.0 61.6 L110.4 61.5 L114.8 61.3 L119.2 60.9 L123.6 60.4 L128.0 59.8 L130.8 59.4 L134.6 58.8 L139.0 58.1 L143.4 57.3 L145.6 56.9 L150.0 56.2 L154.4 55.4 L156.7 55.0 L161.0 54.3 L165.4 53.7 L169.8 53.1 L172.0 52.8 L176.4 52.3 L180.8 51.9 L185.2 51.6 L189.6 51.4 L194.0 51.4 L198.4 51.4 L202.8 51.6 L207.2 52.0 L211.6 52.6 L213.8 53.0 L218.2 53.9 L222.6 55.0 L224.8 55.7 L229.0 57.2 L231.4 58.2 L234.0 59.4 L238.0 61.6 L240.2 63.0 L242.4 64.6 L244.6 66.3 L246.8 68.2 L249.0 70.4 L251.2 72.9 L253.4 75.8 L255.6 79.2 L255.6 79.2"/>
  <path class="landscape-ring" d="M44.4 332.0 L46.6 333.7 L48.8 335.2 L51.0 336.7 L54.7 338.8 L57.6 340.3 L59.8 341.3 L64.2 343.1 L64.6 343.2"/>
  <path class="landscape-ring" d="M44.4 218.6 L46.6 215.8 L48.7 213.4 L50.7 211.2 L52.8 209.0 L55.1 206.8 L57.5 204.6 L59.8 202.7 L62.0 201.0 L64.2 199.3 L66.4 197.9 L69.7 195.8 L73.0 194.0 L75.2 192.9 L78.7 191.4 L81.8 190.2 L84.9 189.2 L88.4 188.3 L92.8 187.3 L95.0 187.0 L99.4 186.5 L103.8 186.3 L108.2 186.3 L112.6 186.5 L117.0 186.9 L119.2 187.1 L123.6 187.8 L128.0 188.6 L131.3 189.2 L134.6 189.9 L139.0 190.9 L141.2 191.4 L145.6 192.5 L150.0 193.6 L152.2 194.1 L156.6 195.2 L158.9 195.8 L163.2 196.8 L167.6 197.8 L169.8 198.2 L174.2 199.0 L178.6 199.8 L182.0 200.2 L185.2 200.5 L189.6 200.8 L194.0 201.0 L198.4 200.8 L202.8 200.5 L205.0 200.2 L209.4 199.4 L213.8 198.4 L216.0 197.7 L220.4 196.2 L222.6 195.3 L226.2 193.6 L229.2 192.0 L231.4 190.7 L233.8 189.2 L237.0 187.0 L239.9 184.8 L242.4 182.7 L244.6 180.7 L246.8 178.6 L249.0 176.4 L251.2 174.0 L253.2 171.6 L255.0 169.4 L255.6 168.6"/>
  <path class="landscape-ring" d="M89.1 44.0 L92.8 44.4 L97.2 44.7 L101.6 44.9 L106.0 45.0 L110.4 44.9 L114.8 44.8 L119.2 44.5 L123.6 44.2 L125.5 44.0"/>
  <path class="landscape-ring" d="M174.5 343.2 L178.6 342.8 L183.0 342.5 L187.4 342.3 L191.8 342.2 L196.2 342.2 L200.6 342.3 L205.0 342.6 L209.4 343.0 L210.9 343.2"/>
  <path class="landscape-ring" d="M235.4 44.0 L238.0 45.0 L240.8 46.2 L244.6 48.0 L246.8 49.2 L249.1 50.6 L252.4 52.8 L255.3 55.0 L255.6 55.2"/>
  <path class="landscape-ring" d="M44.4 308.0 L46.6 311.4 L48.8 314.3 L51.0 316.8 L53.2 319.0 L55.4 320.9 L57.6 322.6 L59.8 324.2 L62.0 325.6 L66.0 327.8 L68.6 329.0 L71.0 330.0 L75.2 331.5 L77.4 332.2 L81.8 333.3 L86.2 334.2 L88.4 334.6 L92.8 335.2 L97.2 335.6 L101.6 335.8 L106.0 335.8 L110.4 335.8 L114.8 335.6 L119.2 335.3 L123.6 334.9 L128.0 334.4 L130.2 334.1 L134.6 333.5 L139.0 332.9 L143.3 332.2 L145.6 331.8 L150.0 331.0 L154.4 330.3 L156.6 329.9 L161.0 329.1 L165.4 328.4 L169.2 327.8 L172.0 327.4 L176.4 326.8 L180.8 326.3 L185.2 325.9 L189.6 325.7 L194.0 325.6 L198.4 325.7 L202.8 326.0 L207.2 326.4 L211.6 327.1 L214.7 327.8 L218.2 328.6 L222.6 329.9 L224.8 330.6 L229.2 332.1 L231.4 333.0 L234.7 334.4 L238.0 335.8 L240.2 336.9 L244.0 338.8 L246.8 340.3 L249.0 341.5 L252.0 343.2 L252.0 343.2"/>
  <path class="landscape-ring" d="M44.4 252.2 L46.2 248.6 L47.5 246.4 L48.8 244.1 L51.0 240.8 L53.2 237.8 L55.2 235.4 L57.1 233.2 L59.3 231.0 L61.6 228.8 L64.1 226.6 L66.4 224.8 L68.6 223.3 L70.8 221.8 L73.9 220.0 L77.4 218.2 L79.6 217.3 L84.0 215.6 L86.2 214.9 L90.6 213.8 L92.8 213.4 L97.2 212.7 L101.6 212.3 L106.0 212.2 L110.4 212.3 L114.8 212.6 L119.2 213.1 L121.4 213.5 L125.8 214.2 L130.2 215.1 L132.6 215.6 L136.8 216.6 L141.2 217.7 L143.4 218.3 L147.8 219.5 L150.0 220.1 L154.4 221.3 L157.8 222.2 L161.0 223.1 L165.4 224.2 L167.6 224.7 L172.0 225.7 L176.3 226.6 L178.6 227.0 L183.0 227.7 L187.4 228.1 L191.8 228.4 L196.2 228.4 L200.6 228.1 L205.0 227.5 L209.4 226.6 L211.6 226.1 L216.0 224.7 L218.2 223.9 L222.0 222.2 L224.8 220.8 L227.0 219.6 L230.0 217.8 L233.4 215.6 L235.8 213.9 L238.0 212.2 L240.2 210.4 L242.4 208.6 L244.6 206.6 L246.8 204.5 L249.0 202.3 L251.2 200.0 L253.4 197.5 L255.6 195.0 L255.6 195.0"/>
  <path class="landscape-ring" d="M255.6 326.0 L253.4 323.9 L251.2 321.8 L249.0 319.7 L246.8 317.5 L244.6 315.4 L242.4 313.2 L240.2 310.9 L238.0 308.6 L235.8 306.3 L233.6 303.8 L231.5 301.4 L229.8 299.2 L228.1 297.0 L226.7 294.8 L224.8 291.4 L223.4 288.2 L222.6 285.1 L222.2 281.6 L222.6 278.0 L223.3 275.0 L224.8 271.4 L226.3 268.4 L227.6 266.2 L229.2 263.7 L231.4 260.4 L233.5 257.4 L235.1 255.2 L236.8 253.0 L238.5 250.8 L240.2 248.5 L242.4 245.7 L244.6 242.8 L246.8 239.8 L248.5 237.6 L250.1 235.4 L251.7 233.2 L253.4 230.9 L255.6 227.9 L255.6 227.9"/>
  <path class="landscape-ring" d="M70.8 286.2 L70.5 283.8 L70.5 279.4 L70.8 276.9 L71.9 272.8 L73.0 270.2 L75.2 266.3 L76.9 264.0 L78.9 261.8 L81.3 259.6 L84.0 257.6 L86.2 256.3 L88.4 255.1 L92.8 253.4 L95.0 252.8 L99.4 251.9 L103.8 251.5 L108.2 251.5 L112.6 251.9 L117.0 252.6 L119.2 253.0 L123.6 254.2 L126.6 255.2 L130.2 256.6 L132.4 257.5 L136.8 259.6 L139.0 260.8 L141.2 262.1 L144.2 264.0 L147.2 266.2 L149.8 268.4 L152.1 270.6 L153.9 272.8 L155.4 275.0 L156.6 277.5 L157.4 281.6 L156.6 285.6 L155.3 288.2 L153.7 290.4 L151.6 292.6 L149.0 294.8 L145.9 297.0 L143.4 298.5 L141.2 299.7 L137.9 301.4 L134.6 302.8 L132.4 303.7 L128.0 305.1 L125.8 305.8 L121.4 306.9 L117.0 307.7 L114.8 308.1 L110.4 308.5 L106.0 308.6 L101.6 308.5 L97.4 308.0 L95.0 307.6 L90.6 306.4 L88.4 305.6 L84.0 303.6 L81.8 302.2 L79.6 300.6 L77.4 298.6 L75.2 296.1 L73.0 292.6 L72.0 290.4 Z"/>
  <path class="landscape-ring" d="M255.6 321.3 L253.5 319.0 L251.5 316.8 L249.5 314.6 L247.7 312.4 L245.9 310.2 L244.1 308.0 L242.4 305.7 L240.2 302.5 L238.1 299.2 L236.9 297.0 L235.8 294.8 L234.1 290.4 L233.5 288.2 L232.8 283.8 L232.8 279.4 L233.4 275.0 L234.0 272.8 L235.5 268.4 L236.4 266.2 L238.0 263.0 L239.8 259.6 L241.0 257.4 L242.4 255.1 L244.6 251.5 L246.4 248.6 L247.8 246.4 L249.3 244.2 L251.2 241.3 L253.4 238.0 L255.1 235.4 L255.6 234.6"/>
  <path class="landscape-ring" d="M84.0 287.8 L82.8 283.8 L82.8 279.4 L84.0 275.2 L85.3 272.8 L87.0 270.6 L89.3 268.4 L92.6 266.2 L95.0 265.1 L98.1 264.0 L101.6 263.3 L106.0 263.0 L110.4 263.3 L114.4 264.0 L117.0 264.7 L120.9 266.2 L123.6 267.5 L125.8 268.8 L128.3 270.6 L130.7 272.8 L132.5 275.0 L134.5 279.4 L134.7 281.6 L134.5 283.8 L132.4 288.1 L130.4 290.4 L128.0 292.4 L125.8 293.8 L123.6 295.0 L119.2 296.8 L117.0 297.4 L112.6 298.4 L108.2 298.9 L103.8 298.9 L99.4 298.4 L95.0 297.2 L92.8 296.2 L90.2 294.8 L87.5 292.6 L85.5 290.4 Z"/>
  <path class="landscape-pass" d="M44.4 165.6 L46.6 162.8 L48.3 160.6 L50.0 158.4 L51.8 156.2 L53.7 154.0 L55.5 151.8 L57.6 149.4 L59.8 146.9 L62.0 144.5 L64.2 142.1 L66.4 139.8 L68.6 137.5 L70.8 135.3 L73.0 133.1 L75.2 131.0 L77.4 128.9 L79.6 126.9 L81.8 124.9 L84.0 123.0 L86.3 121.0 L88.9 118.8 L91.6 116.6 L94.3 114.4 L97.1 112.2 L99.4 110.4 L101.6 108.6 L103.8 106.7 L103.8 104.5 L101.6 102.6 L99.4 100.9 L96.9 99.0 L93.9 96.8 L91.0 94.6 L88.4 92.7 L86.2 91.0 L84.0 89.3 L81.8 87.6 L79.5 85.8 L76.7 83.6 L74.0 81.4 L71.2 79.2 L68.6 77.1 L66.4 75.4 L64.2 73.6 L62.0 71.8 L59.8 70.0 L57.6 68.2 L55.0 66.0 L52.4 63.8 L49.7 61.6 L47.1 59.4 L44.5 57.2 L44.4 57.1"/>
  <path class="landscape-pass" d="M108.2 106.7 L108.2 104.5 L110.4 102.7 L112.6 101.1 L115.8 99.0 L119.2 96.9 L121.4 95.6 L123.6 94.3 L126.8 92.4 L130.2 90.6 L132.4 89.4 L135.1 88.0 L139.0 86.1 L141.2 85.1 L144.5 83.6 L147.8 82.2 L150.0 81.3 L154.4 79.6 L156.6 78.8 L161.0 77.4 L163.2 76.7 L167.6 75.5 L170.3 74.8 L174.2 73.9 L178.6 73.1 L182.0 72.6 L185.2 72.2 L189.6 71.9 L194.0 71.8 L198.4 71.9 L202.8 72.3 L205.0 72.6 L209.4 73.5 L213.8 74.7 L216.0 75.5 L219.4 77.0 L222.6 78.8 L224.8 80.3 L227.0 82.0 L229.2 84.0 L231.4 86.5 L233.6 89.6 L235.1 92.4 L236.0 94.6 L237.3 99.0 L237.9 103.4 L237.9 107.8 L237.3 112.2 L236.2 116.6 L235.4 118.8 L233.6 122.6 L232.0 125.4 L230.4 127.6 L228.7 129.8 L226.6 132.0 L224.2 134.2 L221.4 136.4 L218.2 138.4 L216.0 139.6 L213.4 140.8 L209.4 142.3 L206.8 143.0 L202.8 143.8 L198.4 144.3 L194.0 144.5 L189.6 144.3 L185.2 143.9 L180.8 143.2 L178.6 142.7 L174.2 141.7 L171.1 140.8 L167.6 139.7 L164.5 138.6 L161.0 137.2 L158.8 136.4 L154.4 134.5 L152.2 133.4 L149.2 132.0 L145.6 130.2 L143.4 129.0 L140.7 127.6 L136.8 125.4 L134.6 124.1 L132.4 122.9 L129.3 121.0 L125.8 118.8 L123.6 117.4 L121.4 116.0 L118.9 114.4 L115.5 112.2 L112.6 110.2 L110.4 108.5 Z"/>
  <path class="landscape-pass" d="M255.6 330.1 L253.4 328.2 L251.2 326.4 L249.0 324.5 L246.8 322.7 L244.6 320.9 L242.3 319.0 L239.7 316.8 L237.0 314.6 L234.3 312.4 L231.6 310.2 L229.2 308.3 L227.0 306.5 L224.8 304.8 L222.6 303.0 L220.4 301.3 L217.6 299.2 L214.8 297.0 L211.9 294.8 L209.4 292.8 L207.2 291.2 L205.0 289.5 L202.8 287.9 L200.1 286.0 L196.9 283.8 L194.0 281.6 L191.0 283.8 L187.6 286.0 L185.2 287.5 L183.0 288.9 L180.7 290.4 L177.0 292.6 L174.2 294.2 L172.0 295.4 L169.1 297.0 L165.4 298.9 L163.2 300.0 L160.4 301.4 L156.6 303.1 L154.4 304.1 L150.3 305.8 L147.8 306.7 L144.5 308.0 L141.2 309.1 L137.8 310.2 L134.6 311.1 L130.2 312.3 L128.0 312.8 L123.6 313.7 L119.2 314.4 L117.0 314.7 L112.6 315.2 L108.2 315.4 L103.8 315.4 L99.4 315.1 L95.0 314.6 L92.8 314.2 L88.4 313.1 L86.0 312.4 L81.8 310.7 L79.6 309.7 L76.7 308.0 L73.7 305.8 L71.2 303.6 L69.2 301.4 L67.5 299.2 L66.1 297.0 L64.2 293.2 L63.3 290.4 L62.3 286.0 L62.0 281.6 L62.0 281.6 L62.3 277.2 L63.2 272.8 L64.2 269.5 L65.6 266.2 L66.7 264.0 L68.6 261.0 L70.8 258.0 L73.0 255.6 L75.2 253.5 L77.4 251.7 L79.6 250.1 L82.1 248.6 L86.2 246.6 L88.4 245.7 L92.8 244.3 L95.0 243.8 L99.4 243.1 L103.8 242.7 L108.2 242.7 L112.6 243.0 L117.0 243.6 L120.2 244.2 L123.6 245.0 L128.0 246.1 L130.2 246.8 L134.6 248.3 L136.8 249.1 L141.1 250.8 L143.4 251.8 L146.2 253.0 L150.0 254.8 L152.2 255.9 L155.2 257.4 L158.8 259.3 L161.0 260.6 L163.3 261.8 L167.1 264.0 L169.8 265.7 L172.0 267.0 L174.3 268.4 L177.8 270.6 L180.8 272.6 L183.0 274.1 L185.2 275.6 L187.7 277.2 L191.0 279.4 L194.0 281.6 L196.9 279.4 L199.9 277.2 L202.8 275.1 L205.0 273.4 L207.2 271.7 L209.4 269.9 L211.6 268.0 L213.8 266.1 L216.2 264.0 L218.7 261.8 L221.1 259.6 L223.5 257.4 L225.8 255.2 L228.0 253.0 L230.2 250.8 L232.4 248.6 L234.5 246.4 L236.6 244.2 L238.6 242.0 L240.6 239.8 L242.6 237.6 L244.6 235.3 L246.8 232.7 L249.0 230.0 L251.2 227.3 L253.4 224.5 L255.1 222.2 L255.6 221.6"/>
  <circle class="landscape-dot" cx="106.0" cy="105.6" r="3.5"/>
  <circle class="landscape-dot" cx="106.0" cy="281.6" r="3.5"/>
  <circle class="landscape-dot" cx="194.0" cy="105.6" r="3.5"/>
  <circle class="landscape-dot" cx="194.0" cy="281.6" r="3.5"/>
  <text class="fig-text" x="70.3" y="16.0" xml:space="preserve">saddle, 6</text>
  <text class="fig-note" x="76.9" y="32.0" xml:space="preserve">(−1, 2)</text>
  <text class="fig-text" x="167.0" y="16.0" xml:space="preserve">minimum, 2</text>
  <text class="fig-note" x="180.2" y="32.0" xml:space="preserve">(1, 2)</text>
  <text class="fig-text" x="63.7" y="361.2" xml:space="preserve">maximum, 38</text>
  <text class="fig-note" x="73.6" y="377.2" xml:space="preserve">(−1, −2)</text>
  <text class="fig-text" x="167.0" y="361.2" xml:space="preserve">saddle, 34</text>
  <text class="fig-note" x="176.9" y="377.2" xml:space="preserve">(1, −2)</text>
</svg>
```

```html figure=slice
<svg viewBox="0 0 300 226" role="img" aria-label="The heights along the line y = 2, the curve x cubed − 3x + 4. It dips to 2 at x = 1, the local minimum, rises to 6 at x = −1, the saddle, and falls below 2 for every x less than −2.">
  <style>.slice-level { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; } .slice-curve { fill: none; stroke: var(--fg); stroke-width: 1.8; } .slice-below { fill: none; stroke: var(--accent); stroke-width: 3; } .slice-axis { fill: none; stroke: var(--muted); } .slice-dot { fill: var(--fg); }</style>
  <path class="slice-level" d="M40.0 102.0 L289.6 102.0"/>
  <path class="slice-curve" d="M73.6 102.0 L78.9 93.6 L84.3 86.6 L89.6 80.6 L95.0 75.9 L100.3 72.1 L105.6 69.3 L111.0 67.4 L116.3 66.3 L121.7 66.0 L127.0 66.3 L132.3 67.3 L137.7 68.7 L143.0 70.6 L148.4 72.8 L153.7 75.4 L159.0 78.2 L164.4 81.1 L169.7 84.1 L175.1 87.1 L180.4 90.0 L185.7 92.7 L191.1 95.3 L196.4 97.5 L201.8 99.4 L207.1 100.8 L212.4 101.7 L217.8 102.0 L223.1 101.6 L228.5 100.5 L233.8 98.6 L239.1 95.7 L244.5 92.0 L249.8 87.1 L255.2 81.2 L260.5 74.0 L265.8 65.6 L271.2 55.8 L276.5 44.7 L281.9 32.0 L287.2 17.8"/>
  <path class="slice-below" d="M40.0 188.2 L40.8 185.3 L41.7 182.4 L42.5 179.5 L43.4 176.7 L44.2 173.9 L45.0 171.2 L45.9 168.5 L46.7 165.9 L47.6 163.3 L48.4 160.7 L49.2 158.2 L50.1 155.7 L50.9 153.3 L51.8 150.9 L52.6 148.5 L53.4 146.2 L54.3 143.9 L55.1 141.7 L56.0 139.5 L56.8 137.4 L57.6 135.2 L58.5 133.2 L59.3 131.1 L60.2 129.1 L61.0 127.1 L61.8 125.2 L62.7 123.3 L63.5 121.5 L64.4 119.7 L65.2 117.9 L66.0 116.1 L66.9 114.4 L67.7 112.7 L68.6 111.1 L69.4 109.5 L70.2 107.9 L71.1 106.4 L71.9 104.9 L72.8 103.4 L73.6 102.0"/>
  <path class="slice-axis" d="M40.0 12.0 L40.0 186.0 L290.0 186.0"/>
  <text class="fig-note" x="67.0" y="202.0" xml:space="preserve">−2</text>
  <text class="fig-note" x="115.0" y="202.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="166.3" y="202.0" xml:space="preserve">0</text>
  <text class="fig-note" x="214.3" y="202.0" xml:space="preserve">1</text>
  <text class="fig-note" x="262.3" y="202.0" xml:space="preserve">2</text>
  <text class="fig-note" x="22.7" y="106.0" xml:space="preserve">2</text>
  <text class="fig-note" x="22.7" y="70.0" xml:space="preserve">6</text>
  <text class="fig-note" x="19.4" y="34.0" xml:space="preserve">10</text>
  <circle class="slice-dot" cx="121.6" cy="66.0" r="3.5"/>
  <circle class="slice-dot" cx="217.6" cy="102.0" r="3.5"/>
  <text class="fig-text" x="184.6" y="122.0" xml:space="preserve">minimum, 2</text>
  <text class="fig-note" x="91.9" y="54.0" xml:space="preserve">saddle, 6</text>
  <text class="fig-text" x="87.6" y="151.0" xml:space="preserve">lower than 2</text>
  <text class="fig-note" x="161.7" y="218.0" xml:space="preserve">x</text>
</svg>
```
