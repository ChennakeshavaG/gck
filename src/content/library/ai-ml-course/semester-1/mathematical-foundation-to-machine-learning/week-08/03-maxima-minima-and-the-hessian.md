---
title: "Maxima, minima and saddle points with the Hessian"
date: 2026-12-20
description: "Using second partial derivatives to tell whether a stationary point is a minimum, maximum or saddle point, for any number of variables."
---

Imagine walking in hills in fog. You can feel the ground level under your feet. At some moment the ground is flat in every direction: you are at a [stationary point](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/01-mean-value-theorem-and-rolles-theorem/), where the [gradient](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/) is zero. But which kind? You could be at the bottom of a hollow, the top of a hill, or a mountain pass where the path climbs ahead and behind while the ground drops to the left and right. Level ground alone does not say which. What you need is how the ground bends on every side.

Three functions show the three cases. All three have height 0 and both [partial derivatives](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/) equal to 0 at the origin:

- $x^2 + y^2$: one step to $(1,0)$ gives height 1, one step to $(0,1)$ gives height 1. A bowl that rises in both directions: a minimum.
- $-x^2 - y^2$: both steps give $-1$. A cap that falls in both directions: a maximum.
- $x^2 - y^2$: one step along $x$ gives 1, one step along $y$ gives $-1$. It rises one way and falls the other: a saddle point.

```figure
surfaces
Three surfaces, all flat at their marked centre. The minimum rises both ways, the maximum falls both ways, and the saddle rises along x but falls along y. A solid curve rises from the centre, a dashed one falls.
```

The figure marks only two directions. Other directions matter too, and we will come back to them shortly.

## Stationary points and what they mean

A point $(a, b)$ is a **stationary point** of $f$ when $f_x = 0$ and $f_y = 0$ there: the gradient is all zeros. Exam questions often call it a **critical point**.

A point $(a, b)$ is a **local minimum** when $f(a+h, b+k) - f(a,b) \ge 0$ for every small step $(h, k)$. "Small" means within some distance of $(a, b)$; this is about nearby points only, nothing is said about points far away. A **strict minimum** tightens the condition to $> 0$ for every small $(h,k)$ other than $(0,0)$. That is the kind the test below finds. A **local maximum** reverses the inequality: $\le 0$, or $< 0$ for a strict one.

A **saddle point** is a stationary point where there are higher values and lower values as near to it as you like.

Why must both slopes be zero at a maximum or minimum? Hold $y = b$ and look at $f(x, b)$ as a function of $x$ alone. It has a maximum or minimum at $x = a$, so its slope there is zero. The [same argument](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/01-mean-value-theorem-and-rolles-theorem/) with the roles swapped gives $f_y = 0$. This requires that the point is inside the region where $f$ is defined (not on its edge) and that $f_x$ and $f_y$ exist there.

But the other direction can fail. The function $x^2 - y^2$ has both slopes zero at the origin and is neither a maximum nor a minimum. Stationary points are candidates only.

## One variable first

The idea is simplest in one dimension. At a stationary point $f'(a) = 0$, a small step $h$ gives

$$
\begin{aligned}
f(a+h) - f(a)
&\approx \tfrac{h^2}{2}\,f''(a)
\end{aligned}
$$

Since $h^2 > 0$ for $h \ne 0$, the sign of the difference is the sign of $f''(a)$.

- $f''(a) > 0$: minimum.
- $f''(a) < 0$: maximum.
- $f''(a) = 0$: no decision. The functions $x^3$, $x^4$ and $-x^4$ at 0 all have $f''(0) = 0$, yet they are, respectively, [neither a maximum nor a minimum](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/01-mean-value-theorem-and-rolles-theorem/), a minimum, and a maximum.

When $f''(a) = 0$, keep differentiating. Find the first derivative that is not zero at $a$, and call its order $n$. The change in $f$ near $a$ is then about $\frac{h^n}{n!}f^{(n)}(a)$, so $n$ decides:

- $n$ even: $h^n > 0$ on both sides of $a$. A minimum if $f^{(n)}(a) > 0$, a maximum if $f^{(n)}(a) < 0$.
- $n$ odd: $h^n$ changes sign from one side to the other, so it is neither.

For $x^4$ at 0 the first non-zero derivative is the fourth, $24 > 0$: a minimum. For $x^3$ it is the third, $6$, and 3 is odd: neither.

The plan for two variables: the same idea, but with three second derivatives and many directions in place of one number.

## Two variables: the sign of Q

The [two-variable Taylor series](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/02-taylor-series-in-two-variables/) around $(a, b)$ is

$$
\begin{aligned}
f(a+h,\, b+k) &= f(a,b) \\
  &\quad + h f_x + k f_y \\
  &\quad + \tfrac{1}{2}\bigl(h^2 f_{xx} \\
  &\quad + 2hk\,f_{xy} \\
  &\quad + k^2 f_{yy}\bigr) \\
  &\quad + \cdots
\end{aligned}
$$

with all derivatives taken at $(a,b)$. At a stationary point the first-order part $h f_x + k f_y$ is zero. Keep the second-order part and drop third order and above:

$$
\begin{aligned}
f(a+h,\, b+k) - f(a,b)
&\approx \tfrac{1}{2}\,Q
\end{aligned}
$$

where

$$
\begin{aligned}
Q &= h^2 f_{xx} + 2hk\,f_{xy} \\
  &\quad + k^2 f_{yy}
\end{aligned}
$$

This requires that the second partial derivatives are continuous near $(a,b)$.

Why is dropping the higher-order terms fair? Halve $h$ and $k$: the second-order terms become $\frac{1}{4}$ of what they were, but the third-order terms become $\frac{1}{8}$. Close enough to $(a,b)$, $Q$ wins, as long as $Q$ itself is not zero. In a direction where $Q = 0$, the dropped terms decide.

The factor $\frac{1}{2}$ is positive and has no effect on the sign. So the type of the stationary point depends on the sign of $Q$:

- $Q > 0$ for every $(h,k) \ne (0,0)$: minimum.
- $Q < 0$ for every $(h,k) \ne (0,0)$: maximum.
- $Q > 0$ for some steps and $Q < 0$ for others: saddle point.

## Checking along x and along y is not enough

Consider two functions at the origin, both stationary with $f(0,0) = 0$:

$$
\begin{aligned}
&x^2 + xy + y^2 \\
&x^2 + 4xy + y^2
\end{aligned}
$$

Both have $f_{xx} = 2$ and $f_{yy} = 2$. The first has $f_{xy} = 1$, the second $f_{xy} = 4$. Both rise along $x$ and along $y$. Is each a minimum?

```figure
neighbours
Heights at the centre and at each of the eight steps where h and k are each one of minus 1, 0 or 1. h runs across and k runs up. Shaded cells are below the centre: the first function has none, the second has two.
```

The first function: all eight neighbours sit at 1 or 3, above the centre. The second: values of 1 along the axes and 6 at $(1,1)$ and $(-1,-1)$, but $-2$ at $(1,-1)$ and $(-1,1)$. The second is a saddle point, hidden from anyone looking only along the axes. The mixed derivative $f_{xy}$ carries it.

Checking eight neighbours is not enough either. Take $x^2 - 4xy + \frac{7}{2}y^2$, with $Q = 2h^2 - 8hk + 7k^2$. At $(1,0)$: $Q = 2$. At $(0,1)$: $Q = 7$. At $(1,1)$: $Q = 1$. At $(1,-1)$: $Q = 17$. All positive. But at $(2,1)$: $Q = 8 - 16 + 7 = -1$. With infinitely many directions to check, we need algebra.

## Completing the square

The aim is to rewrite $Q$ so that its sign can be read off for every direction at once. The technique is completing the square.

Start by multiplying $Q$ by $f_{xx}$:

$$
\begin{aligned}
f_{xx}\,Q &= h^2 f_{xx}^2 \\
  &\quad + 2hk\,f_{xx}\,f_{xy} \\
  &\quad + k^2 f_{xx}\,f_{yy}
\end{aligned}
$$

The reason for multiplying is that the first term becomes the square of $h\,f_{xx}$. The first two terms are the start of $(p + q)^2 = p^2 + 2pq + q^2$ with $p = h\,f_{xx}$ and $q = k\,f_{xy}$. The missing piece is $q^2 = k^2 f_{xy}^2$. Add it and subtract it (nothing changes in total):

$$
\begin{aligned}
f_{xx}\,Q &= h^2 f_{xx}^2 \\
  &\quad + 2hk\,f_{xx}\,f_{xy} \\
  &\quad + k^2 f_{xy}^2 \\
  &\quad - k^2 f_{xy}^2 \\
  &\quad + k^2 f_{xx}\,f_{yy}
\end{aligned}
$$

The first three terms are the perfect square. The last two combine:

$$
\begin{aligned}
f_{xx}\,Q &= (h\,f_{xx} + k\,f_{xy})^2 \\
  &\quad + k^2 D
\end{aligned}
$$

where

$$
D = f_{xx}\,f_{yy} - f_{xy}^2
$$

A square is never negative (though it can be zero). $k^2$ is never negative (zero when $k = 0$). Only $D$ can bring in a minus sign.

With numbers, $x^2 + xy + y^2$ gives $f_{xx} = 2$, $D = 4 - 1 = 3$:

$$
2Q = (2h + k)^2 + 3k^2
$$

Both terms are non-negative, and they cannot both be zero unless $h = k = 0$. The function has a minimum at the origin.

For $x^2 - 4xy + \frac{7}{2}y^2$, $f_{xx} = 2$ and $D = 2 \cdot 7 - 16 = -2$:

$$
2Q = (2h - 4k)^2 - 2k^2
$$

At $(2,1)$ the square is zero and $-2k^2 = -2$, so $Q = -1$. The direction $(2,1)$ is exactly where the square vanishes: the negative $D$ takes over.

## D > 0: minimum or maximum

When $D > 0$, we have $f_{xx}\,f_{yy} > f_{xy}^2 \ge 0$, which forces $f_{xx} \ne 0$. It also forces $f_{xx}$ and $f_{yy}$ to have the same sign.

Look at the completed-square form. For any $(h,k) \ne (0,0)$:

- If $k \ne 0$, then $k^2 D > 0$, and the square is non-negative, so the right side is positive.
- If $k = 0$, then $h \ne 0$, and $f_{xx}\,Q = (h\,f_{xx})^2 > 0$.

Either way $f_{xx}\,Q > 0$, so $Q$ has the sign of $f_{xx}$ in every direction.

- $f_{xx} > 0$: $Q > 0$ for every step, minimum.
- $f_{xx} < 0$: $Q < 0$ for every step, maximum.

## D < 0: saddle point

When $D < 0$ and $f_{xx} \ne 0$, pick two directions:

1. $k = 0$ and $h \ne 0$: then $f_{xx}\,Q = (h\,f_{xx})^2 > 0$, so $Q$ has the sign of $f_{xx}$.
2. Choose $h$ and $k \ne 0$ so that $h\,f_{xx} + k\,f_{xy} = 0$: then $f_{xx}\,Q = k^2 D < 0$, so $Q$ has the opposite sign.

$Q$ takes both signs: saddle point.

When $f_{xx} = 0$, it is still a saddle. Here $D = -f_{xy}^2 < 0$, so $f_{xy} \ne 0$. For example, $xy$ at the origin: $f_{xx} = f_{yy} = 0$, $f_{xy} = 1$, $D = -1$. And indeed $xy = 1$ at $(1,1)$ and $xy = -1$ at $(1,-1)$.

A quick shortcut: if $f_{xx}$ and $f_{yy}$ have opposite signs, then $D < 0$ at once and you need not compute it. When they have the same sign, you do need $D$.

## D = 0: no decision

When $D = 0$, some direction makes $Q = 0$, and the dropped higher-order terms decide. The test is silent. Consider $x^4 + y^4$, $-x^4 - y^4$, and $x^4 - y^4$ at the origin: all second derivatives are zero, so $D = 0$ for all three. Yet they are a minimum, a maximum, and a saddle. When $D = 0$, another method is needed: look at the values of $f$ near the point directly. Study the sign of $f(a+h, b+k) - f(a,b)$.

- If it is positive for some steps and negative for others, however close you stay to the point, the point is a saddle. Two well-chosen paths are enough to show this.
- If it is never negative near the point, the point is a minimum; if never positive, a maximum. This has to be shown for every small step at once, for example by writing the difference as a sum of squares or even powers.

Trying straight lines alone cannot prove a minimum. Take $(y - x^2)(y - 3x^2)$ at the origin, where $D = 0$. Along every straight line through the origin it rises at first. But on the curve $y = 2x^2$ it equals $(x^2)(-x^2) = -x^4$, which is below 0. It is a saddle.

The [next post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/04-finding-extreme-values-worked/) works through a function where $D = 0$ at every stationary point.

## The four cases at a glance

At a stationary point $(a,b)$ where the second partial derivatives are continuous near it, with all derivatives taken at $(a,b)$:

| $D$ | $f_{xx}$ | Point |
| --- | --- | --- |
| $D > 0$ | $> 0$ | minimum |
| $D > 0$ | $< 0$ | maximum |
| $D < 0$ | any | saddle |
| $D = 0$ | any | not decided |

## What the mixed derivative does

The family $x^2 + c\,xy + y^2$ at the origin isolates the effect of $f_{xy}$. Here $f_{xx} = f_{yy} = 2$ and $f_{xy} = c$, so $D = 4 - c^2$.

At what value of $c$ does the minimum stop being strict?

```figure
mixed
Contour maps of x squared + c xy + y squared for four values of c. Thin lines are higher than the centre, thick coloured lines are level with it, and shaded ground with dashed lines is lower. At c = 0 the contours are circles and the point is a minimum. At c = 1 they are ovals, still a minimum. At c = 2 the contours become parallel lines with a level line through the centre. At c = 4, two level lines cross at the centre and there is lower ground in two opposite wedges: a saddle.
```

- $c = 0$: $D = 4$. The [contour lines](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/) are circles. Minimum.
- $c = 1$: $D = 3$. Ovals. Still a minimum.
- $c = 2$: $D = 0$. The test is silent. The function is $(x + y)^2$: a valley with a level floor along $y = -x$. It is a minimum, but not a strict one.
- $c = 4$: $D = -12$. Two level lines cross at the centre, with low ground in two opposite wedges. A saddle.

The minimum stops being strict at $c = 2$ (and at $c = -2$).

## Worked example

Take $f(x,y) = x^2 + xy + y^2 - 3x$.

**Find the stationary point.** Set the [partial derivatives](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/) to zero:

$$
\begin{aligned}
f_x &= 2x + y - 3 = 0 \\
f_y &= x + 2y = 0
\end{aligned}
$$

From the second equation, $x = -2y$. Substitute into the first: $-4y + y - 3 = 0$, so $y = -1$ and $x = 2$.

**Classify it.** The second derivatives are $f_{xx} = 2$, $f_{xy} = 1$, $f_{yy} = 2$.

$$
D = 4 - 1 = 3 > 0
$$

and $f_{xx} = 2 > 0$: **minimum** at $(2, -1)$.

**Check.** The value there is $4 - 2 + 1 - 6 = -3$. Nearby points: $f(3,-1) = 9 - 3 + 1 - 9 = -2$ and $f(2,0) = 4 + 0 + 0 - 6 = -2$. Both are higher than $-3$, consistent with a minimum. Longer examples, with several stationary points, come in the next post of this week.

## The Hessian matrix

$D$ is a [determinant](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/):

$$
D = \begin{vmatrix}
f_{xx} & f_{xy} \\
f_{xy} & f_{yy}
\end{vmatrix}
$$

The matrix inside is called the **Hessian matrix**, $H$: the matrix of all second partial derivatives.

$$
H = \begin{bmatrix}
f_{xx} & f_{xy} \\
f_{xy} & f_{yy}
\end{bmatrix}
$$

So $D = \det H$.

This is the matrix that appeared without a name in the [Taylor series post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-08/02-taylor-series-in-two-variables/), where the second-order part was written as a row times a matrix times a column. In that form, $Q$ is a [quadratic form](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-07/01-useful-gradient-identities/):

$$
Q = \begin{bmatrix} h & k \end{bmatrix}
H
\begin{bmatrix} h \\ k \end{bmatrix}
$$

To fill in $H$, label its rows and columns with the variables. Each entry is the result of differentiating by the row variable and then by the column variable. $H$ is [symmetric](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/) when $f_{xy} = f_{yx}$, which holds whenever the second partial derivatives are continuous near the point.

In general $H$ is a different matrix at each point. For example, $f = x^2 y + y^3$ has $f_{xx} = 2y$, $f_{xy} = 2x$, $f_{yy} = 6y$. At $(1,2)$:

$$
H = \begin{bmatrix} 4 & 2 \\ 2 & 12 \end{bmatrix},
\quad \det H = 44
$$

A trap: $44 > 0$ and $4 > 0$, but $(1,2)$ is not a minimum. There $f_x = 2xy = 4$, which is not zero. The point is not stationary. The test applies only at stationary points.

## Three and more variables

With three variables the Hessian is 3 by 3. Its rows and columns are labelled $x$, $y$, $z$, and each entry is the derivative by the row variable and then the column variable:

$$
H = \begin{bmatrix}
f_{xx} & f_{xy} & f_{xz} \\
f_{xy} & f_{yy} & f_{yz} \\
f_{xz} & f_{yz} & f_{zz}
\end{bmatrix}
$$

```figure
entries
The 3 by 3 Hessian. The shaded top-left block is the 2 by 2 Hessian for x and y alone. Matching pairs sit symmetrically across the diagonal.
```

With $n$ variables, $H$ is $n \times n$. Because of symmetry, only 3 different entries need computing for $n = 2$ and 6 for $n = 3$, not 4 or 9.

## Leading principal minors

The **leading principal minor** $A_k$ is the [determinant](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/) of the top-left $k \times k$ block of $H$. Always from the top-left corner; no other block is used. These are the same determinants that [tested a matrix for positive definiteness](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/06-the-cholesky-decomposition/) in week 4.

$$
\begin{aligned}
A_1 &= f_{xx} \\
A_2 &= \text{the } 2 \times 2
  \text{ determinant} \\
&\;\vdots \\
A_n &= \det H
\end{aligned}
$$

For two variables, $A_1 = f_{xx}$ and $A_2 = D$: the same test as before. For more variables, at a stationary point where the second partial derivatives are continuous near it:

- **All $A_k > 0$: minimum.**
- **Signs alternate starting negative** ($A_1 < 0$, $A_2 > 0$, $A_3 < 0$, ...): **maximum.**
- $\det H \ne 0$ **and neither pattern: saddle point.** A zero among the earlier minors changes nothing: a zero fits neither pattern. For instance, $f = xy + z^2$ at the origin has

$$
H = \begin{bmatrix}
0 & 1 & 0 \\
1 & 0 & 0 \\
0 & 0 & 2
\end{bmatrix}
$$

with $A_1 = 0$, $A_2 = -1$, $A_3 = -2$. Neither pattern holds, and $\det H = -2 \ne 0$: a saddle. Indeed $f = 1$ at $(1,1,0)$ and $f = -1$ at $(1,-1,0)$.

- $\det H = 0$: neither the "all positive" nor the alternating pattern can hold, so the two patterns settle nothing. With two variables this is "not decided." With three or more it can still be a saddle; the eigenvalues tell (next section).

**Why the maximum pattern alternates.** $f$ has a maximum exactly where $-f$ has a minimum, so we can run the minimum test on $-f$: all the minors of its Hessian must be positive. The Hessian of $-f$ is $-H$. Changing the sign of all $k$ rows in the top-left $k \times k$ block [multiplies its determinant](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/) by $(-1)^k$. So $A_1$ changes sign, $A_2$ does not, $A_3$ does, and so on.

A common trap: "all negative" is **not** the maximum pattern. Take $-x^2 + y^2 + z^2$ at the origin: $A_1 = -2$, $A_2 = -4$, $A_3 = -8$. All negative. But this is a saddle, not a maximum.

### Worked example with three variables

Let $f = x^2 + 2y^2 + 3z^2 + 2xy + 2yz$.

**Stationary point.** The partial derivatives are $f_x = 2x + 2y$, $f_y = 4y + 2x + 2z$, $f_z = 6z + 2y$. All are zero at the origin.

**Hessian.**

$$
H = \begin{bmatrix}
2 & 2 & 0 \\
2 & 4 & 2 \\
0 & 2 & 6
\end{bmatrix}
$$

**Minors.**

$$
\begin{aligned}
A_1 &= 2 \\
A_2 &= 8 - 4 = 4 \\
A_3 &= 2(24-4) \\
  &\quad - 2(12-0) + 0 \\
  &= 40 - 24 = 16
\end{aligned}
$$

```figure
minors
The same Hessian drawn three times with the shaded block growing from 1 by 1 to the full matrix. Below each: the determinant and the sign needed for a minimum and for a maximum.
```

All three are positive: **minimum**.

As a check without the test, notice that $f = (x+y)^2 + (y+z)^2 + 2z^2$, a sum of squares, which is 0 only at the origin.

For $-f$, the minors are $A_1 = -2$, $A_2 = 4$, $A_3 = -16$: minus, plus, minus. Maximum, as expected.

Another example: $x^2 + y^2 - z^2$ at the origin gives minors 2, 4, $-8$. Neither pattern, and $\det H \ne 0$: a saddle.

## The link to eigenvalues

For a [symmetric](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/) matrix, all $A_k > 0$ is exactly the condition for the matrix to be [positive definite](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/). This fact is called Sylvester's criterion.

Positive definite means $\mathbf{u}^\top H\,\mathbf{u} > 0$ for every column $\mathbf{u} \ne \mathbf{0}$. Here $\mathbf{u}$ is the step (the vector $(h,k)$ for two variables), so positive definite means $Q > 0$ in every direction: a minimum.

A symmetric matrix is positive definite exactly when all its [eigenvalues](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/) are positive. So the eigenvalue view and the leading-minor view agree.

**Negative definite** means $\mathbf{u}^\top H\,\mathbf{u} < 0$ for every $\mathbf{u} \ne \mathbf{0}$, which for a symmetric matrix means all eigenvalues are negative. This is the maximum case.

**Eigenvalues of both signs** means the function goes up along one eigenvector and down along another: a saddle point, whatever $\det H$ is.

Going back to the two functions from earlier:

- $x^2 + xy + y^2$: $H = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$, eigenvalues 3 and 1. Both positive: minimum.
- $x^2 + 4xy + y^2$: $H = \begin{bmatrix} 2 & 4 \\ 4 & 2 \end{bmatrix}$, eigenvalue 6 along $(1,1)$ and $-2$ along $(1,-1)$: saddle. The diagonals of 6 and $-2$ match the values seen earlier at those same directions.

**When $\det H = 0$**, at least one eigenvalue is zero. With two variables, the other eigenvalue has no partner of opposite sign, so the eigenvalues never have both signs: the point is not decided. With three or more variables, one positive and one negative eigenvalue still mean a saddle, even if a third is zero. Along the eigenvector of a positive eigenvalue $Q > 0$, along that of a negative one $Q < 0$; a zero eigenvalue does not undo this. If the eigenvalues do not have both signs, the point is not decided.

For example, $x^4 + y^2 - z^2$ at the origin has a diagonal Hessian with eigenvalues 0, 2, $-2$. The minors are 0, 0, 0 and say nothing. But it is still a saddle: up along $y$, down along $z$.

A useful shortcut: if $A_2 < 0$, that alone is enough for a saddle, whatever $\det H$ is. It means $Q$ already takes both signs for steps in $x$ and $y$ only. Take $x^2 - y^2 + z^4$ at the origin: minors 2, $-4$, 0 and eigenvalues 2, $-2$, 0. A saddle.

## Why it matters when a network is trained

Gradient descent steps in the direction of the negative [gradient](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/), scaled by a learning rate. When the gradient is zero, there is no step, whether the point is a minimum or a saddle.

The Hessian of the cost function at that point tells the two apart, except when $\det H = 0$ and the eigenvalues do not have both signs: then it is left open.

A single linear neuron with squared error has a cost that is a [bowl](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/), with no saddle points. Networks with hidden layers can have saddle points.

In a large network the Hessian is enormous. With 1000 weights it is $1000 \times 1000$, a million entries. For large networks the full matrix is too big to write out.

## Symbols

| Symbol | Meaning |
| --- | --- |
| $(a,b)$ | the stationary point |
| $h, k$ | small steps from it |
| $f_{xx}$, $f_{xy}$, $f_{yy}$ | second partial derivatives at $(a,b)$ |
| $Q$ | twice the second-order change in $f$ for the step $(h, k)$ |
| $D$ | $f_{xx}\,f_{yy} - f_{xy}^2$ |
| $H$ | Hessian matrix |
| $A_k$ | determinant of top-left $k \times k$ block |
| $c$ | coefficient of $xy$ in the contour-map family |
| $\mathbf{u}$ | the step as a column vector |

## What to remember

- Slopes zero first: that gives candidates. Second derivatives next: they give the type.
- $D > 0$: minimum if $f_{xx} > 0$, maximum if $f_{xx} < 0$. $D < 0$: saddle. $D = 0$: not decided, so look at the sign of the change in $f$ near the point.
- One variable with $f''(a) = 0$: the first non-zero derivative decides. Even order: minimum or maximum by its sign. Odd order: neither.
- $D = \det H$, and $H$ is the matrix of all second partial derivatives, symmetric when they are continuous.
- More variables: compute $A_1, A_2, \ldots$ from the top-left corner. All positive: minimum. Alternating starting negative: maximum. $\det H \ne 0$ and neither pattern: saddle. $\det H = 0$: a saddle if $H$ has a positive and a negative eigenvalue, otherwise not decided.
- $f_{xx}$ and $f_{yy}$ both positive is not enough for a minimum.

## Test yourself

1. A stationary point has $f_{xx} = -3$, $f_{xy} = 1$, $f_{yy} = -2$. What type is it?

2. What is $x^2 + 3xy + y^2$ at the origin, and in which direction does it go down?

3. Compute the Hessian of $x^2 y + yz^2 + xz$ at the point $(1, 2, 3)$. Does it tell you whether the point is a minimum?

4. Three variables, stationary point, with leading principal minors:
   (i) $-4,\; 6,\; -5$;
   (ii) $-4,\; -6,\; -5$;
   (iii) $4,\; 6,\; 0$.
   Classify each.

5. What does the test say about $x^2 + y^4$ and $x^2 - y^4$ at the origin? What are they really?

6. From an earlier post: a function of one variable whose slope is zero at a point that is neither a maximum nor a minimum.

7. From memory: sketch contour lines around a minimum and around a saddle point.

> **Answers.**
>
> 1. $D = (-3)(-2) - 1 = 5 > 0$ and $f_{xx} = -3 < 0$: **maximum**.
>
> 2. $f_{xx} = 2$, $f_{xy} = 3$, $f_{yy} = 2$. $D = 4 - 9 = -5 < 0$: **saddle**. Along $(1,-1)$: $f(1,-1) = 1 - 3 + 1 = -1 < 0$.
>
> 3. The general entries are $f_{xx} = 2y$, $f_{xy} = 2x$, $f_{xz} = 1$, $f_{yy} = 0$, $f_{yz} = 2z$, $f_{zz} = 2y$. At $(1,2,3)$:
>
> $$
> H = \begin{bmatrix}
> 4 & 2 & 1 \\
> 2 & 0 & 6 \\
> 1 & 6 & 4
> \end{bmatrix}
> $$
>
> No: the gradient there is $(7, 10, 13)$, not zero, so it is not a stationary point. The test does not apply.
>
> 4. (i) $-4,\; 6,\; -5$: signs are $-,\; +,\; -$. That is the alternating pattern: **maximum**.
> (ii) $-4,\; -6,\; -5$: $\det H = -5 \ne 0$ and the signs fit neither pattern: **saddle**.
> (iii) $4,\; 6,\; 0$: $\det H = 0$, and the eigenvalues do not have both signs ($A_1 > 0$ and $A_2 > 0$ mean $Q > 0$ for every step in $x$ and $y$ alone, so at least two eigenvalues are positive, and $\det H = 0$ makes the third one zero): **not decided**.
>
> 5. Both have $f_{xx} = 2$, $f_{xy} = 0$, $f_{yy} = 0$, so $D = 0$: **not decided** for both. In fact, $x^2 + y^4$ has both terms non-negative and they are both zero only at the origin: a minimum. And $x^2 - y^4$ goes up along $x$ and down along $y$: a saddle.
>
> 6. $x^3$ at $x = 0$.
>
> 7. Around a minimum: closed rings (level curves) surrounding the point, higher as they get further out. Around a saddle: two level lines crossing at the point, with higher ground in two opposite wedges and lower ground in the other two.

## Figures

```html figure=surfaces
<svg viewBox="0 0 300 168" role="img" aria-label="Three surfaces, each level at a marked centre point. x squared + y squared is a bowl: both marked curves rise from the centre, a minimum. Minus x squared minus y squared is a cap: both fall, a maximum. x squared minus y squared is a saddle: the curve along x rises and the curve along y falls.">
  <style>.surfaces-net { fill: var(--surface); stroke: var(--muted); stroke-width: 0.6; } .surfaces-up { fill: none; stroke: var(--accent); stroke-width: 2.5; } .surfaces-down { fill: none; stroke: var(--fg); stroke-width: 2.5; stroke-dasharray: 4 3; } .surfaces-dot { fill: var(--fg); stroke: var(--bg); stroke-width: 1; }</style>
  <path class="surfaces-net" d="M61.4 53.5 L64.6 35.8 L47.9 35.1 L48.9 52.9 Z"/>
  <path class="surfaces-net" d="M48.9 52.9 L47.9 35.1 L31.8 37.2 L36.9 54.5 Z"/>
  <path class="surfaces-net" d="M72.5 56.1 L79.4 39.3 L64.6 35.8 L61.4 53.5 Z"/>
  <path class="surfaces-net" d="M36.9 54.5 L31.8 37.2 L18.8 41.9 L27.1 58.1 Z"/>
  <path class="surfaces-net" d="M58.3 67.4 L61.4 53.5 L48.9 52.9 L49.9 67.0 Z"/>
  <path class="surfaces-net" d="M49.9 67.0 L48.9 52.9 L36.9 54.5 L41.9 68.1 Z"/>
  <path class="surfaces-net" d="M80.5 60.4 L90.0 45.1 L79.4 39.3 L72.5 56.1 Z"/>
  <path class="surfaces-net" d="M65.7 69.2 L72.5 56.1 L61.4 53.5 L58.3 67.4 Z"/>
  <path class="surfaces-net" d="M41.9 68.1 L36.9 54.5 L27.1 58.1 L35.4 70.5 Z"/>
  <path class="surfaces-net" d="M27.1 58.1 L18.8 41.9 L10.9 48.4 L21.2 63.0 Z"/>
  <path class="surfaces-net" d="M71.0 72.0 L80.5 60.4 L72.5 56.1 L65.7 69.2 Z"/>
  <path class="surfaces-net" d="M55.1 77.6 L58.3 67.4 L49.9 67.0 L51.0 77.4 Z"/>
  <path class="surfaces-net" d="M51.0 77.4 L49.9 67.0 L41.9 68.1 L47.0 77.9 Z"/>
  <path class="surfaces-net" d="M58.8 78.5 L65.7 69.2 L58.3 67.4 L55.1 77.6 Z"/>
  <path class="surfaces-net" d="M35.4 70.5 L27.1 58.1 L21.2 63.0 L31.4 73.7 Z"/>
  <path class="surfaces-net" d="M47.0 77.9 L41.9 68.1 L35.4 70.5 L43.7 79.1 Z"/>
  <path class="surfaces-net" d="M84.1 65.8 L94.8 52.2 L90.0 45.1 L80.5 60.4 Z"/>
  <path class="surfaces-net" d="M61.5 79.9 L71.0 72.0 L65.7 69.2 L58.8 78.5 Z"/>
  <path class="surfaces-net" d="M73.4 75.6 L84.1 65.8 L80.5 60.4 L71.0 72.0 Z"/>
  <path class="surfaces-net" d="M43.7 79.1 L35.4 70.5 L31.4 73.7 L41.7 80.7 Z"/>
  <path class="surfaces-net" d="M52.0 84.0 L55.1 77.6 L51.0 77.4 Z"/>
  <path class="surfaces-net" d="M52.0 84.0 L51.0 77.4 L47.0 77.9 Z"/>
  <path class="surfaces-net" d="M52.0 84.0 L58.8 78.5 L55.1 77.6 Z"/>
  <path class="surfaces-net" d="M52.0 84.0 L47.0 77.9 L43.7 79.1 Z"/>
  <path class="surfaces-net" d="M62.7 81.7 L73.4 75.6 L71.0 72.0 L61.5 79.9 Z"/>
  <path class="surfaces-net" d="M52.0 84.0 L61.5 79.9 L58.8 78.5 Z"/>
  <path class="surfaces-net" d="M21.2 63.0 L10.9 48.4 L9.2 55.8 L19.9 68.5 Z"/>
  <path class="surfaces-net" d="M52.0 84.0 L43.7 79.1 L41.7 80.7 Z"/>
  <path class="surfaces-net" d="M31.4 73.7 L21.2 63.0 L19.9 68.5 L30.6 77.4 Z"/>
  <path class="surfaces-net" d="M52.0 84.0 L62.7 81.7 L61.5 79.9 Z"/>
  <path class="surfaces-net" d="M41.7 80.7 L31.4 73.7 L30.6 77.4 L41.3 82.6 Z"/>
  <path class="surfaces-net" d="M52.0 84.0 L41.7 80.7 L41.3 82.6 Z"/>
  <path class="surfaces-net" d="M52.0 84.0 L62.3 83.5 L62.7 81.7 Z"/>
  <path class="surfaces-net" d="M62.3 83.5 L72.6 79.3 L73.4 75.6 L62.7 81.7 Z"/>
  <path class="surfaces-net" d="M52.0 84.0 L41.3 82.6 L42.5 84.4 Z"/>
  <path class="surfaces-net" d="M72.6 79.3 L82.8 71.3 L84.1 65.8 L73.4 75.6 Z"/>
  <path class="surfaces-net" d="M52.0 84.0 L60.3 85.1 L62.3 83.5 Z"/>
  <path class="surfaces-net" d="M82.8 71.3 L93.1 59.6 L94.8 52.2 L84.1 65.8 Z"/>
  <path class="surfaces-net" d="M52.0 84.0 L42.5 84.4 L45.2 85.8 Z"/>
  <path class="surfaces-net" d="M41.3 82.6 L30.6 77.4 L33.0 81.0 L42.5 84.4 Z"/>
  <path class="surfaces-net" d="M52.0 84.0 L57.0 86.3 L60.3 85.1 Z"/>
  <path class="surfaces-net" d="M52.0 84.0 L45.2 85.8 L48.9 86.7 Z"/>
  <path class="surfaces-net" d="M52.0 84.0 L53.0 86.9 L57.0 86.3 Z"/>
  <path class="surfaces-net" d="M52.0 84.0 L48.9 86.7 L53.0 86.9 Z"/>
  <path class="surfaces-net" d="M60.3 85.1 L68.6 82.5 L72.6 79.3 L62.3 83.5 Z"/>
  <path class="surfaces-net" d="M30.6 77.4 L19.9 68.5 L23.5 73.8 L33.0 81.0 Z"/>
  <path class="surfaces-net" d="M42.5 84.4 L33.0 81.0 L38.3 83.8 L45.2 85.8 Z"/>
  <path class="surfaces-net" d="M19.9 68.5 L9.2 55.8 L14.0 62.9 L23.5 73.8 Z"/>
  <path class="surfaces-net" d="M57.0 86.3 L62.1 84.9 L68.6 82.5 L60.3 85.1 Z"/>
  <path class="surfaces-net" d="M68.6 82.5 L76.9 76.2 L82.8 71.3 L72.6 79.3 Z"/>
  <path class="surfaces-net" d="M45.2 85.8 L38.3 83.8 L45.7 85.6 L48.9 86.7 Z"/>
  <path class="surfaces-net" d="M53.0 86.9 L54.1 86.0 L62.1 84.9 L57.0 86.3 Z"/>
  <path class="surfaces-net" d="M48.9 86.7 L45.7 85.6 L54.1 86.0 L53.0 86.9 Z"/>
  <path class="surfaces-net" d="M33.0 81.0 L23.5 73.8 L31.5 78.1 L38.3 83.8 Z"/>
  <path class="surfaces-net" d="M76.9 76.2 L85.2 66.1 L93.1 59.6 L82.8 71.3 Z"/>
  <path class="surfaces-net" d="M62.1 84.9 L67.1 79.7 L76.9 76.2 L68.6 82.5 Z"/>
  <path class="surfaces-net" d="M38.3 83.8 L31.5 78.1 L42.6 80.8 L45.7 85.6 Z"/>
  <path class="surfaces-net" d="M23.5 73.8 L14.0 62.9 L24.6 68.7 L31.5 78.1 Z"/>
  <path class="surfaces-net" d="M54.1 86.0 L55.1 81.3 L67.1 79.7 L62.1 84.9 Z"/>
  <path class="surfaces-net" d="M45.7 85.6 L42.6 80.8 L55.1 81.3 L54.1 86.0 Z"/>
  <path class="surfaces-net" d="M67.1 79.7 L72.2 70.8 L85.2 66.1 L76.9 76.2 Z"/>
  <path class="surfaces-net" d="M31.5 78.1 L24.6 68.7 L39.4 72.2 L42.6 80.8 Z"/>
  <path class="surfaces-net" d="M55.1 81.3 L56.1 72.9 L72.2 70.8 L67.1 79.7 Z"/>
  <path class="surfaces-net" d="M42.6 80.8 L39.4 72.2 L56.1 72.9 L55.1 81.3 Z"/>
  <path class="surfaces-up" d="M14.0 62.9 L17.2 67.0 L20.4 70.6 L23.5 73.8 L26.7 76.6 L29.9 79.0 L33.0 81.0 L36.2 82.5 L39.3 83.6 L42.5 84.4 L45.7 84.7 L48.8 84.5 L52.0 84.0 L55.2 83.0 L58.3 81.7 L61.5 79.9 L64.7 77.7 L67.8 75.1 L71.0 72.0 L74.1 68.6 L77.3 64.7 L80.5 60.4 L83.6 55.7 L86.8 50.6 L90.0 45.1"/>
  <path class="surfaces-up" d="M72.2 70.8 L70.5 74.2 L68.8 77.1 L67.1 79.7 L65.5 81.9 L63.8 83.6 L62.1 84.9 L60.4 85.8 L58.7 86.3 L57.0 86.3 L55.4 86.0 L53.7 85.2 L52.0 84.0 L50.3 82.4 L48.6 80.4 L47.0 77.9 L45.3 75.1 L43.6 71.8 L41.9 68.1 L40.2 64.0 L38.5 59.5 L36.9 54.5 L35.2 49.2 L33.5 43.4 L31.8 37.2"/>
  <circle class="surfaces-dot" cx="52.0" cy="84.0" r="3.5"/>
  <text class="fig-text" x="28.9" y="128.0" xml:space="preserve">minimum</text>
  <text class="fig-note" x="28.9" y="144.0" xml:space="preserve">x² + y²</text>
  <text class="fig-note" x="25.6" y="160.0" xml:space="preserve">all rise</text>
  <path class="surfaces-net" d="M159.4 57.2 L162.6 65.8 L145.9 65.1 L146.9 56.7 Z"/>
  <path class="surfaces-net" d="M146.9 56.7 L145.9 65.1 L129.8 67.2 L134.9 58.3 Z"/>
  <path class="surfaces-net" d="M170.5 59.9 L177.4 69.3 L162.6 65.8 L159.4 57.2 Z"/>
  <path class="surfaces-net" d="M134.9 58.3 L129.8 67.2 L116.8 71.9 L125.1 61.8 Z"/>
  <path class="surfaces-net" d="M156.3 52.4 L159.4 57.2 L146.9 56.7 L147.9 52.0 Z"/>
  <path class="surfaces-net" d="M147.9 52.0 L146.9 56.7 L134.9 58.3 L139.9 53.1 Z"/>
  <path class="surfaces-net" d="M178.5 64.2 L188.0 75.1 L177.4 69.3 L170.5 59.9 Z"/>
  <path class="surfaces-net" d="M163.7 54.2 L170.5 59.9 L159.4 57.2 L156.3 52.4 Z"/>
  <path class="surfaces-net" d="M139.9 53.1 L134.9 58.3 L125.1 61.8 L133.4 55.5 Z"/>
  <path class="surfaces-net" d="M125.1 61.8 L116.8 71.9 L108.9 78.4 L119.2 66.7 Z"/>
  <path class="surfaces-net" d="M169.0 57.0 L178.5 64.2 L170.5 59.9 L163.7 54.2 Z"/>
  <path class="surfaces-net" d="M153.1 51.3 L156.3 52.4 L147.9 52.0 L149.0 51.1 Z"/>
  <path class="surfaces-net" d="M149.0 51.1 L147.9 52.0 L139.9 53.1 L145.0 51.7 Z"/>
  <path class="surfaces-net" d="M156.8 52.2 L163.7 54.2 L156.3 52.4 L153.1 51.3 Z"/>
  <path class="surfaces-net" d="M133.4 55.5 L125.1 61.8 L119.2 66.7 L129.4 58.7 Z"/>
  <path class="surfaces-net" d="M145.0 51.7 L139.9 53.1 L133.4 55.5 L141.7 52.9 Z"/>
  <path class="surfaces-net" d="M182.1 69.5 L192.8 82.2 L188.0 75.1 L178.5 64.2 Z"/>
  <path class="surfaces-net" d="M159.5 53.6 L169.0 57.0 L163.7 54.2 L156.8 52.2 Z"/>
  <path class="surfaces-net" d="M171.4 60.6 L182.1 69.5 L178.5 64.2 L169.0 57.0 Z"/>
  <path class="surfaces-net" d="M141.7 52.9 L133.4 55.5 L129.4 58.7 L139.7 54.5 Z"/>
  <path class="surfaces-net" d="M150.0 54.0 L153.1 51.3 L149.0 51.1 Z"/>
  <path class="surfaces-net" d="M150.0 54.0 L149.0 51.1 L145.0 51.7 Z"/>
  <path class="surfaces-net" d="M150.0 54.0 L156.8 52.2 L153.1 51.3 Z"/>
  <path class="surfaces-net" d="M150.0 54.0 L145.0 51.7 L141.7 52.9 Z"/>
  <path class="surfaces-net" d="M160.7 55.4 L171.4 60.6 L169.0 57.0 L159.5 53.6 Z"/>
  <path class="surfaces-net" d="M150.0 54.0 L159.5 53.6 L156.8 52.2 Z"/>
  <path class="surfaces-net" d="M119.2 66.7 L108.9 78.4 L107.2 85.8 L117.9 72.2 Z"/>
  <path class="surfaces-net" d="M150.0 54.0 L141.7 52.9 L139.7 54.5 Z"/>
  <path class="surfaces-net" d="M129.4 58.7 L119.2 66.7 L117.9 72.2 L128.6 62.4 Z"/>
  <path class="surfaces-net" d="M150.0 54.0 L160.7 55.4 L159.5 53.6 Z"/>
  <path class="surfaces-net" d="M139.7 54.5 L129.4 58.7 L128.6 62.4 L139.3 56.3 Z"/>
  <path class="surfaces-net" d="M150.0 54.0 L139.7 54.5 L139.3 56.3 Z"/>
  <path class="surfaces-net" d="M150.0 54.0 L160.3 57.3 L160.7 55.4 Z"/>
  <path class="surfaces-net" d="M160.3 57.3 L170.6 64.3 L171.4 60.6 L160.7 55.4 Z"/>
  <path class="surfaces-net" d="M150.0 54.0 L139.3 56.3 L140.5 58.1 Z"/>
  <path class="surfaces-net" d="M170.6 64.3 L180.8 75.0 L182.1 69.5 L171.4 60.6 Z"/>
  <path class="surfaces-net" d="M150.0 54.0 L158.3 58.9 L160.3 57.3 Z"/>
  <path class="surfaces-net" d="M180.8 75.0 L191.1 89.6 L192.8 82.2 L182.1 69.5 Z"/>
  <path class="surfaces-net" d="M150.0 54.0 L140.5 58.1 L143.2 59.5 Z"/>
  <path class="surfaces-net" d="M139.3 56.3 L128.6 62.4 L131.0 66.0 L140.5 58.1 Z"/>
  <path class="surfaces-net" d="M150.0 54.0 L155.0 60.1 L158.3 58.9 Z"/>
  <path class="surfaces-net" d="M150.0 54.0 L143.2 59.5 L146.9 60.4 Z"/>
  <path class="surfaces-net" d="M150.0 54.0 L151.0 60.6 L155.0 60.1 Z"/>
  <path class="surfaces-net" d="M150.0 54.0 L146.9 60.4 L151.0 60.6 Z"/>
  <path class="surfaces-net" d="M158.3 58.9 L166.6 67.5 L170.6 64.3 L160.3 57.3 Z"/>
  <path class="surfaces-net" d="M128.6 62.4 L117.9 72.2 L121.5 77.6 L131.0 66.0 Z"/>
  <path class="surfaces-net" d="M140.5 58.1 L131.0 66.0 L136.3 68.8 L143.2 59.5 Z"/>
  <path class="surfaces-net" d="M117.9 72.2 L107.2 85.8 L112.0 92.9 L121.5 77.6 Z"/>
  <path class="surfaces-net" d="M155.0 60.1 L160.1 69.9 L166.6 67.5 L158.3 58.9 Z"/>
  <path class="surfaces-net" d="M166.6 67.5 L174.9 79.9 L180.8 75.0 L170.6 64.3 Z"/>
  <path class="surfaces-net" d="M143.2 59.5 L136.3 68.8 L143.7 70.6 L146.9 60.4 Z"/>
  <path class="surfaces-net" d="M151.0 60.6 L152.1 71.0 L160.1 69.9 L155.0 60.1 Z"/>
  <path class="surfaces-net" d="M146.9 60.4 L143.7 70.6 L152.1 71.0 L151.0 60.6 Z"/>
  <path class="surfaces-net" d="M131.0 66.0 L121.5 77.6 L129.5 81.9 L136.3 68.8 Z"/>
  <path class="surfaces-net" d="M174.9 79.9 L183.2 96.1 L191.1 89.6 L180.8 75.0 Z"/>
  <path class="surfaces-net" d="M160.1 69.9 L165.1 83.5 L174.9 79.9 L166.6 67.5 Z"/>
  <path class="surfaces-net" d="M136.3 68.8 L129.5 81.9 L140.6 84.5 L143.7 70.6 Z"/>
  <path class="surfaces-net" d="M121.5 77.6 L112.0 92.9 L122.6 98.7 L129.5 81.9 Z"/>
  <path class="surfaces-net" d="M152.1 71.0 L153.1 85.1 L165.1 83.5 L160.1 69.9 Z"/>
  <path class="surfaces-net" d="M143.7 70.6 L140.6 84.5 L153.1 85.1 L152.1 71.0 Z"/>
  <path class="surfaces-net" d="M165.1 83.5 L170.2 100.8 L183.2 96.1 L174.9 79.9 Z"/>
  <path class="surfaces-net" d="M129.5 81.9 L122.6 98.7 L137.4 102.2 L140.6 84.5 Z"/>
  <path class="surfaces-net" d="M153.1 85.1 L154.1 102.9 L170.2 100.8 L165.1 83.5 Z"/>
  <path class="surfaces-net" d="M140.6 84.5 L137.4 102.2 L154.1 102.9 L153.1 85.1 Z"/>
  <path class="surfaces-down" d="M112.0 92.9 L115.2 87.4 L118.4 82.3 L121.5 77.6 L124.7 73.3 L127.9 69.4 L131.0 66.0 L134.2 62.9 L137.3 60.3 L140.5 58.1 L143.7 56.3 L146.8 55.0 L150.0 54.0 L153.2 53.5 L156.3 53.3 L159.5 53.6 L162.7 54.4 L165.8 55.5 L169.0 57.0 L172.1 59.0 L175.3 61.4 L178.5 64.2 L181.6 67.4 L184.8 71.0 L188.0 75.1"/>
  <path class="surfaces-down" d="M170.2 100.8 L168.5 94.6 L166.8 88.8 L165.1 83.5 L163.5 78.5 L161.8 74.0 L160.1 69.9 L158.4 66.2 L156.7 62.9 L155.0 60.1 L153.4 57.6 L151.7 55.6 L150.0 54.0 L148.3 52.8 L146.6 52.0 L145.0 51.7 L143.3 51.7 L141.6 52.2 L139.9 53.1 L138.2 54.4 L136.5 56.1 L134.9 58.3 L133.2 60.9 L131.5 63.8 L129.8 67.2"/>
  <circle class="surfaces-dot" cx="150.0" cy="54.0" r="3.5"/>
  <text class="fig-text" x="126.9" y="128.0" xml:space="preserve">maximum</text>
  <text class="fig-note" x="123.6" y="144.0" xml:space="preserve">−x² − y²</text>
  <text class="fig-note" x="123.6" y="160.0" xml:space="preserve">all fall</text>
  <path class="surfaces-net" d="M257.4 48.4 L260.6 43.8 L243.9 64.3 L244.9 59.7 Z"/>
  <path class="surfaces-net" d="M244.9 59.7 L243.9 64.3 L227.8 75.2 L232.9 66.3 Z"/>
  <path class="surfaces-net" d="M268.5 39.1 L275.4 26.1 L260.6 43.8 L257.4 48.4 Z"/>
  <path class="surfaces-net" d="M232.9 66.3 L227.8 75.2 L214.8 71.1 L223.1 64.9 Z"/>
  <path class="surfaces-net" d="M254.3 52.9 L257.4 48.4 L244.9 59.7 L245.9 57.8 Z"/>
  <path class="surfaces-net" d="M245.9 57.8 L244.9 59.7 L232.9 66.3 L237.9 61.1 Z"/>
  <path class="surfaces-net" d="M276.5 38.4 L286.0 23.1 L275.4 26.1 L268.5 39.1 Z"/>
  <path class="surfaces-net" d="M261.7 49.4 L268.5 39.1 L257.4 48.4 L254.3 52.9 Z"/>
  <path class="surfaces-net" d="M237.9 61.1 L232.9 66.3 L223.1 64.9 L231.4 61.3 Z"/>
  <path class="surfaces-net" d="M223.1 64.9 L214.8 71.1 L206.9 56.4 L217.2 57.8 Z"/>
  <path class="surfaces-net" d="M267.0 50.0 L276.5 38.4 L268.5 39.1 L261.7 49.4 Z"/>
  <path class="surfaces-net" d="M251.1 57.5 L254.3 52.9 L245.9 57.8 L247.0 58.6 Z"/>
  <path class="surfaces-net" d="M247.0 58.6 L245.9 57.8 L237.9 61.1 L243.0 59.7 Z"/>
  <path class="surfaces-net" d="M254.8 57.0 L261.7 49.4 L254.3 52.9 L251.1 57.5 Z"/>
  <path class="surfaces-net" d="M231.4 61.3 L223.1 64.9 L217.2 57.8 L227.4 59.2 Z"/>
  <path class="surfaces-net" d="M243.0 59.7 L237.9 61.1 L231.4 61.3 L239.7 60.3 Z"/>
  <path class="surfaces-net" d="M280.1 48.7 L290.8 39.0 L286.0 23.1 L276.5 38.4 Z"/>
  <path class="surfaces-net" d="M257.5 57.9 L267.0 50.0 L261.7 49.4 L254.8 57.0 Z"/>
  <path class="surfaces-net" d="M269.4 55.8 L280.1 48.7 L276.5 38.4 L267.0 50.0 Z"/>
  <path class="surfaces-net" d="M239.7 60.3 L231.4 61.3 L227.4 59.2 L237.7 60.6 Z"/>
  <path class="surfaces-net" d="M248.0 62.0 L251.1 57.5 L247.0 58.6 Z"/>
  <path class="surfaces-net" d="M248.0 62.0 L247.0 58.6 L243.0 59.7 Z"/>
  <path class="surfaces-net" d="M248.0 62.0 L254.8 57.0 L251.1 57.5 Z"/>
  <path class="surfaces-net" d="M248.0 62.0 L243.0 59.7 L239.7 60.3 Z"/>
  <path class="surfaces-net" d="M258.7 60.2 L269.4 55.8 L267.0 50.0 L257.5 57.9 Z"/>
  <path class="surfaces-net" d="M248.0 62.0 L257.5 57.9 L254.8 57.0 Z"/>
  <path class="surfaces-net" d="M217.2 57.8 L206.9 56.4 L205.2 42.6 L215.9 51.4 Z"/>
  <path class="surfaces-net" d="M248.0 62.0 L239.7 60.3 L237.7 60.6 Z"/>
  <path class="surfaces-net" d="M227.4 59.2 L217.2 57.8 L215.9 51.4 L226.6 57.6 Z"/>
  <path class="surfaces-net" d="M248.0 62.0 L258.7 60.2 L257.5 57.9 Z"/>
  <path class="surfaces-net" d="M237.7 60.6 L227.4 59.2 L226.6 57.6 L237.3 61.1 Z"/>
  <path class="surfaces-net" d="M248.0 62.0 L237.7 60.6 L237.3 61.1 Z"/>
  <path class="surfaces-net" d="M248.0 62.0 L258.3 63.4 L258.7 60.2 Z"/>
  <path class="surfaces-net" d="M258.3 63.4 L268.6 64.8 L269.4 55.8 L258.7 60.2 Z"/>
  <path class="surfaces-net" d="M248.0 62.0 L237.3 61.1 L238.5 62.4 Z"/>
  <path class="surfaces-net" d="M268.6 64.8 L278.8 66.2 L280.1 48.7 L269.4 55.8 Z"/>
  <path class="surfaces-net" d="M248.0 62.0 L256.3 66.3 L258.3 63.4 Z"/>
  <path class="surfaces-net" d="M278.8 66.2 L289.1 67.6 L290.8 39.0 L280.1 48.7 Z"/>
  <path class="surfaces-net" d="M248.0 62.0 L238.5 62.4 L241.2 64.3 Z"/>
  <path class="surfaces-net" d="M237.3 61.1 L226.6 57.6 L229.0 59.0 L238.5 62.4 Z"/>
  <path class="surfaces-net" d="M248.0 62.0 L253.0 68.1 L256.3 66.3 Z"/>
  <path class="surfaces-net" d="M248.0 62.0 L241.2 64.3 L244.9 66.5 Z"/>
  <path class="surfaces-net" d="M248.0 62.0 L249.0 68.1 L253.0 68.1 Z"/>
  <path class="surfaces-net" d="M248.0 62.0 L244.9 66.5 L249.0 68.1 Z"/>
  <path class="surfaces-net" d="M256.3 66.3 L264.6 73.3 L268.6 64.8 L258.3 63.4 Z"/>
  <path class="surfaces-net" d="M226.6 57.6 L215.9 51.4 L219.5 51.8 L229.0 59.0 Z"/>
  <path class="surfaces-net" d="M238.5 62.4 L229.0 59.0 L234.3 64.0 L241.2 64.3 Z"/>
  <path class="surfaces-net" d="M215.9 51.4 L205.2 42.6 L210.0 40.9 L219.5 51.8 Z"/>
  <path class="surfaces-net" d="M253.0 68.1 L258.1 77.9 L264.6 73.3 L256.3 66.3 Z"/>
  <path class="surfaces-net" d="M264.6 73.3 L272.9 83.0 L278.8 66.2 L268.6 64.8 Z"/>
  <path class="surfaces-net" d="M241.2 64.3 L234.3 64.0 L241.7 71.1 L244.9 66.5 Z"/>
  <path class="surfaces-net" d="M249.0 68.1 L250.1 76.8 L258.1 77.9 L253.0 68.1 Z"/>
  <path class="surfaces-net" d="M244.9 66.5 L241.7 71.1 L250.1 76.8 L249.0 68.1 Z"/>
  <path class="surfaces-net" d="M229.0 59.0 L219.5 51.8 L227.5 61.1 L234.3 64.0 Z"/>
  <path class="surfaces-net" d="M272.9 83.0 L281.2 95.3 L289.1 67.6 L278.8 66.2 Z"/>
  <path class="surfaces-net" d="M258.1 77.9 L263.1 91.5 L272.9 83.0 L264.6 73.3 Z"/>
  <path class="surfaces-net" d="M234.3 64.0 L227.5 61.1 L238.6 75.6 L241.7 71.1 Z"/>
  <path class="surfaces-net" d="M219.5 51.8 L210.0 40.9 L220.6 55.4 L227.5 61.1 Z"/>
  <path class="surfaces-net" d="M250.1 76.8 L251.1 88.1 L263.1 91.5 L258.1 77.9 Z"/>
  <path class="surfaces-net" d="M241.7 71.1 L238.6 75.6 L251.1 88.1 L250.1 76.8 Z"/>
  <path class="surfaces-net" d="M263.1 91.5 L268.2 108.8 L281.2 95.3 L272.9 83.0 Z"/>
  <path class="surfaces-net" d="M227.5 61.1 L220.6 55.4 L235.4 80.2 L238.6 75.6 Z"/>
  <path class="surfaces-net" d="M251.1 88.1 L252.1 102.1 L268.2 108.8 L263.1 91.5 Z"/>
  <path class="surfaces-net" d="M238.6 75.6 L235.4 80.2 L252.1 102.1 L251.1 88.1 Z"/>
  <path class="surfaces-up" d="M210.0 40.9 L213.2 45.0 L216.4 48.6 L219.5 51.8 L222.7 54.6 L225.9 57.0 L229.0 59.0 L232.2 60.5 L235.3 61.6 L238.5 62.4 L241.7 62.7 L244.8 62.5 L248.0 62.0 L251.2 61.0 L254.3 59.7 L257.5 57.9 L260.7 55.7 L263.8 53.1 L267.0 50.0 L270.1 46.6 L273.3 42.7 L276.5 38.4 L279.6 33.7 L282.8 28.6 L286.0 23.1"/>
  <path class="surfaces-down" d="M268.2 108.8 L266.5 102.6 L264.8 96.8 L263.1 91.5 L261.5 86.5 L259.8 82.0 L258.1 77.9 L256.4 74.2 L254.7 70.9 L253.0 68.1 L251.4 65.6 L249.7 63.6 L248.0 62.0 L246.3 60.8 L244.6 60.0 L243.0 59.7 L241.3 59.7 L239.6 60.2 L237.9 61.1 L236.2 62.4 L234.5 64.1 L232.9 66.3 L231.2 68.9 L229.5 71.8 L227.8 75.2"/>
  <circle class="surfaces-dot" cx="248.0" cy="62.0" r="3.5"/>
  <text class="fig-text" x="228.2" y="128.0" xml:space="preserve">saddle</text>
  <text class="fig-note" x="224.9" y="144.0" xml:space="preserve">x² − y²</text>
  <text class="fig-note" x="215.0" y="160.0" xml:space="preserve">rise, fall</text>
</svg>
```

```html figure=neighbours
<svg viewBox="0 0 300 178" role="img" aria-label="Heights at the centre and its eight neighbours, h and k each −1, 0 or 1. For x squared + xy + y squared the neighbours are 1 or 3, all above the centre height 0. For x squared + 4xy + y squared they are 1 along the axes, 6 on one diagonal and −2 on the other diagonal.">
  <style>.neighbours-low { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); }</style>
  <rect class="fig-box" x="36" y="30" width="36" height="36"/>
  <rect class="fig-box" x="72" y="30" width="36" height="36"/>
  <rect class="fig-box" x="108" y="30" width="36" height="36"/>
  <rect class="fig-box" x="36" y="66" width="36" height="36"/>
  <rect class="fig-box" x="72" y="66" width="36" height="36"/>
  <rect class="fig-box" x="108" y="66" width="36" height="36"/>
  <rect class="fig-box" x="36" y="102" width="36" height="36"/>
  <rect class="fig-box" x="72" y="102" width="36" height="36"/>
  <rect class="fig-box" x="108" y="102" width="36" height="36"/>
  <rect class="fig-box" x="216" y="30" width="36" height="36"/>
  <rect class="fig-box" x="252" y="30" width="36" height="36"/>
  <rect class="fig-box" x="180" y="66" width="36" height="36"/>
  <rect class="fig-box" x="216" y="66" width="36" height="36"/>
  <rect class="fig-box" x="252" y="66" width="36" height="36"/>
  <rect class="fig-box" x="180" y="102" width="36" height="36"/>
  <rect class="fig-box" x="216" y="102" width="36" height="36"/>
  <rect class="neighbours-low" x="180" y="30" width="36" height="36"/>
  <rect class="neighbours-low" x="252" y="102" width="36" height="36"/>
  <text class="fig-text" x="50.4" y="18.0" xml:space="preserve">x² + xy + y²</text>
  <text class="fig-note" x="50.7" y="52.0" xml:space="preserve">1</text>
  <text class="fig-note" x="86.7" y="52.0" xml:space="preserve">1</text>
  <text class="fig-note" x="122.7" y="52.0" xml:space="preserve">3</text>
  <text class="fig-note" x="14.7" y="52.0" xml:space="preserve">1</text>
  <text class="fig-note" x="50.7" y="88.0" xml:space="preserve">1</text>
  <text class="fig-note" x="86.7" y="88.0" xml:space="preserve">0</text>
  <text class="fig-note" x="122.7" y="88.0" xml:space="preserve">1</text>
  <text class="fig-note" x="14.7" y="88.0" xml:space="preserve">0</text>
  <text class="fig-note" x="50.7" y="124.0" xml:space="preserve">3</text>
  <text class="fig-note" x="86.7" y="124.0" xml:space="preserve">1</text>
  <text class="fig-note" x="122.7" y="124.0" xml:space="preserve">1</text>
  <text class="fig-note" x="11.4" y="124.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="47.4" y="154.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="86.7" y="154.0" xml:space="preserve">0</text>
  <text class="fig-note" x="122.7" y="154.0" xml:space="preserve">1</text>
  <text class="fig-note" x="86.7" y="170.0" xml:space="preserve">h</text>
  <text class="fig-text" x="191.1" y="18.0" xml:space="preserve">x² + 4xy + y²</text>
  <text class="fig-text" x="191.4" y="52.0" xml:space="preserve">−2</text>
  <text class="fig-note" x="230.7" y="52.0" xml:space="preserve">1</text>
  <text class="fig-note" x="266.7" y="52.0" xml:space="preserve">6</text>
  <text class="fig-note" x="194.7" y="88.0" xml:space="preserve">1</text>
  <text class="fig-note" x="230.7" y="88.0" xml:space="preserve">0</text>
  <text class="fig-note" x="266.7" y="88.0" xml:space="preserve">1</text>
  <text class="fig-note" x="194.7" y="124.0" xml:space="preserve">6</text>
  <text class="fig-note" x="230.7" y="124.0" xml:space="preserve">1</text>
  <text class="fig-text" x="263.4" y="124.0" xml:space="preserve">−2</text>
  <text class="fig-note" x="191.4" y="154.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="230.7" y="154.0" xml:space="preserve">0</text>
  <text class="fig-note" x="266.7" y="154.0" xml:space="preserve">1</text>
  <text class="fig-note" x="230.7" y="170.0" xml:space="preserve">h</text>
  <text class="fig-note" x="14.7" y="18.0" xml:space="preserve">k</text>
</svg>
```

```html figure=mixed
<svg viewBox="0 0 300 330" role="img" aria-label="Four contour maps of x squared + c xy + y squared around the origin, where c is the value of f xy. c = 0: circles, D = 4, minimum. c = 1: ovals, D = 3, minimum. c = 2: parallel lines with a level line through the centre, D = 0, undecided. c = 4: two level lines cross at the centre, with lower ground shaded in two opposite wedges, D = −12, saddle.">
  <style>.mixed-frame { fill: none; stroke: var(--line); } .mixed-ring { fill: none; stroke: var(--muted); stroke-width: 1.2; } .mixed-under { fill: none; stroke: var(--accent); stroke-width: 1.2; stroke-dasharray: 3 3; } .mixed-zero { fill: none; stroke: var(--accent); stroke-width: 2.5; } .mixed-low { fill: var(--accent); fill-opacity: 0.16; stroke: none; } .mixed-dot { fill: var(--fg); }</style>
  <rect class="mixed-frame" x="22" y="8" width="112" height="112"/>
  <path class="mixed-ring" d="M91.2 50.8 L92.8 52.6 L94.2 54.7 L95.2 56.9 L96.0 59.2 L96.5 61.6 L96.7 64.0 L96.5 66.4 L96.0 68.8 L95.2 71.1 L94.2 73.3 L92.8 75.4 L91.2 77.2 L89.4 78.8 L87.3 80.2 L85.1 81.2 L82.8 82.0 L80.4 82.5 L78.0 82.7 L75.6 82.5 L73.2 82.0 L70.9 81.2 L68.7 80.2 L66.6 78.8 L64.8 77.2 L63.2 75.4 L61.8 73.3 L60.8 71.1 L60.0 68.8 L59.5 66.4 L59.3 64.0 L59.5 61.6 L60.0 59.2 L60.8 56.9 L61.8 54.7 L63.2 52.6 L64.8 50.8 L66.6 49.2 L68.7 47.8 L70.9 46.8 L73.2 46.0 L75.6 45.5 L78.0 45.3 L80.4 45.5 L82.8 46.0 L85.1 46.8 L87.3 47.8 L89.4 49.2 Z"/>
  <path class="mixed-ring" d="M104.4 37.6 L107.6 41.3 L110.3 45.3 L112.5 49.7 L114.1 54.3 L115.0 59.1 L115.3 64.0 L115.0 68.9 L114.1 73.7 L112.5 78.3 L110.3 82.7 L107.6 86.7 L104.4 90.4 L100.7 93.6 L96.7 96.3 L92.3 98.5 L87.7 100.1 L82.9 101.0 L78.0 101.3 L73.1 101.0 L68.3 100.1 L63.7 98.5 L59.3 96.3 L55.3 93.6 L51.6 90.4 L48.4 86.7 L45.7 82.7 L43.5 78.3 L41.9 73.7 L41.0 68.9 L40.7 64.0 L41.0 59.1 L41.9 54.3 L43.5 49.7 L45.7 45.3 L48.4 41.3 L51.6 37.6 L55.3 34.4 L59.3 31.7 L63.7 29.5 L68.3 27.9 L73.1 27.0 L78.0 26.7 L82.9 27.0 L87.7 27.9 L92.3 29.5 L96.7 31.7 L100.7 34.4 Z"/>
  <path class="mixed-ring" d="M117.6 24.4 L122.4 29.9 L126.5 36.0 L129.7 42.6 L132.1 49.5 L133.5 56.7 L134.0 64.0 L133.5 71.3 L132.1 78.5 L129.7 85.4 L126.5 92.0 L122.4 98.1 L117.6 103.6 L112.1 108.4 L106.0 112.5 L99.4 115.7 L92.5 118.1 L85.3 119.5 L78.0 120.0 L70.7 119.5 L63.5 118.1 L56.6 115.7 L50.0 112.5 L43.9 108.4 L38.4 103.6 L33.6 98.1 L29.5 92.0 L26.3 85.4 L23.9 78.5 L22.5 71.3 L22.0 64.0 L22.5 56.7 L23.9 49.5 L26.3 42.6 L29.5 36.0 L33.6 29.9 L38.4 24.4 L43.9 19.6 L50.0 15.5 L56.6 12.3 L63.5 9.9 L70.7 8.5 L78.0 8.0 L85.3 8.5 L92.5 9.9 L99.4 12.3 L106.0 15.5 L112.1 19.6 Z"/>
  <circle class="mixed-dot" cx="78.0" cy="64.0" r="3"/>
  <text class="fig-note" x="31.8" y="136.0" xml:space="preserve">f<tspan dy="3">xy</tspan><tspan dy="-3"> = 0, D = 4</tspan></text>
  <text class="fig-text" x="54.9" y="154.0" xml:space="preserve">minimum</text>
  <rect class="mixed-frame" x="166" y="8" width="112" height="112"/>
  <path class="mixed-ring" d="M232.8 53.2 L235.1 55.8 L237.2 58.4 L239.1 61.2 L240.7 64.0 L241.9 66.8 L242.8 69.6 L243.4 72.2 L243.6 74.8 L243.4 77.1 L242.8 79.2 L241.9 81.1 L240.7 82.7 L239.1 83.9 L237.2 84.8 L235.1 85.4 L232.8 85.6 L230.2 85.4 L227.6 84.8 L224.8 83.9 L222.0 82.7 L219.2 81.1 L216.4 79.2 L213.8 77.1 L211.2 74.8 L208.9 72.2 L206.8 69.6 L204.9 66.8 L203.3 64.0 L202.1 61.2 L201.2 58.4 L200.6 55.8 L200.4 53.2 L200.6 50.9 L201.2 48.8 L202.1 46.9 L203.3 45.3 L204.9 44.1 L206.8 43.2 L208.9 42.6 L211.2 42.4 L213.8 42.6 L216.4 43.2 L219.2 44.1 L222.0 45.3 L224.8 46.9 L227.6 48.8 L230.2 50.9 Z"/>
  <path class="mixed-ring" d="M243.6 42.4 L248.2 47.5 L252.5 52.8 L256.2 58.4 L259.3 64.0 L261.8 69.6 L263.6 75.2 L264.7 80.5 L265.1 85.6 L264.7 90.2 L263.6 94.5 L261.8 98.2 L259.3 101.3 L256.2 103.8 L252.5 105.6 L248.2 106.7 L243.6 107.1 L238.5 106.7 L233.2 105.6 L227.6 103.8 L222.0 101.3 L216.4 98.2 L210.8 94.5 L205.5 90.2 L200.4 85.6 L195.8 80.5 L191.5 75.2 L187.8 69.6 L184.7 64.0 L182.2 58.4 L180.4 52.8 L179.3 47.5 L178.9 42.4 L179.3 37.8 L180.4 33.5 L182.2 29.8 L184.7 26.7 L187.8 24.2 L191.5 22.4 L195.8 21.3 L200.4 20.9 L205.5 21.3 L210.8 22.4 L216.4 24.2 L222.0 26.7 L227.6 29.8 L233.2 33.5 L238.5 37.8 Z"/>
  <path class="mixed-ring" d="M254.3 31.7 L260.0 37.7 L265.3 44.0 L270.1 50.6 L274.3 57.2 L278.0 64.0 L278.0 64.0"/>
  <path class="mixed-ring" d="M222.0 120.0 L215.2 116.3 L208.6 112.1 L202.0 107.3 L195.7 102.0 L189.7 96.3 L184.0 90.3 L178.7 84.0 L173.9 77.4 L169.7 70.8 L166.0 64.0 L166.0 64.0"/>
  <path class="mixed-ring" d="M222.0 8.0 L228.8 11.7 L235.4 15.9 L242.0 20.7 L248.3 26.0 L254.3 31.7 L254.3 31.7"/>
  <circle class="mixed-dot" cx="222.0" cy="64.0" r="3"/>
  <text class="fig-note" x="175.8" y="136.0" xml:space="preserve">f<tspan dy="3">xy</tspan><tspan dy="-3"> = 1, D = 3</tspan></text>
  <text class="fig-text" x="198.9" y="154.0" xml:space="preserve">minimum</text>
  <rect class="mixed-frame" x="22" y="176" width="112" height="112"/>
  <path class="mixed-zero" d="M22.0 176.0 L134.0 288.0"/>
  <path class="mixed-ring" d="M40.7 176.0 L134.0 269.3"/>
  <path class="mixed-ring" d="M22.0 194.7 L115.3 288.0"/>
  <path class="mixed-ring" d="M59.3 176.0 L134.0 250.7"/>
  <path class="mixed-ring" d="M22.0 213.3 L96.7 288.0"/>
  <path class="mixed-ring" d="M78.0 176.0 L134.0 232.0"/>
  <path class="mixed-ring" d="M22.0 232.0 L78.0 288.0"/>
  <circle class="mixed-dot" cx="78.0" cy="232.0" r="3"/>
  <text class="fig-note" x="31.8" y="304.0" xml:space="preserve">f<tspan dy="3">xy</tspan><tspan dy="-3"> = 2, D = 0</tspan></text>
  <text class="fig-text" x="48.3" y="322.0" xml:space="preserve">undecided</text>
  <rect class="mixed-frame" x="166" y="176" width="112" height="112"/>
  <path class="mixed-low" d="M222.0 232.0 L278.0 247.0 L278.0 288.0 L237.0 288.0 Z"/>
  <path class="mixed-low" d="M222.0 232.0 L166.0 217.0 L166.0 176.0 L207.0 176.0 Z"/>
  <path class="mixed-zero" d="M166.0 217.0 L278.0 247.0"/>
  <path class="mixed-zero" d="M207.0 176.0 L237.0 288.0"/>
  <path class="mixed-ring" d="M208.8 176.1 L210.1 180.5 L211.4 184.5 L212.6 188.3 L213.7 191.7 L214.7 195.0 L215.8 197.9 L216.7 200.7 L217.7 203.2 L218.6 205.6 L219.5 207.8 L220.4 209.8 L221.2 211.7 L222.1 213.5 L223.0 215.2 L223.8 216.7 L224.7 218.2 L225.6 219.5 L226.5 220.8 L227.5 222.0 L228.5 223.2 L229.5 224.2 L230.6 225.3 L231.7 226.3 L232.9 227.2 L234.1 228.2 L235.5 229.1 L236.9 230.0 L238.4 230.8 L240.1 231.7 L241.8 232.6 L243.7 233.4 L245.7 234.3 L247.8 235.2 L250.2 236.1 L252.7 237.0 L255.4 238.0 L258.3 239.0 L261.4 240.1 L264.8 241.2 L268.5 242.3 L272.5 243.6 L276.8 244.9 L277.9 245.2"/>
  <path class="mixed-under" d="M238.8 287.8 L237.8 283.6 L236.9 279.7 L236.1 276.2 L235.5 272.9 L234.9 269.9 L234.3 267.1 L233.9 264.5 L233.5 262.2 L233.2 260.0 L233.0 258.0 L232.9 256.2 L232.8 254.5 L232.8 253.0 L232.8 251.7 L233.0 250.4 L233.2 249.3 L233.4 248.2 L233.8 247.3 L234.2 246.5 L234.7 245.8 L235.3 245.1 L235.9 244.6 L236.7 244.1 L237.5 243.7 L238.5 243.4 L239.5 243.1 L240.7 242.9 L242.0 242.8 L243.4 242.8 L244.9 242.8 L246.6 242.9 L248.5 243.1 L250.5 243.3 L252.7 243.6 L255.1 244.0 L257.7 244.5 L260.6 245.0 L263.7 245.6 L267.0 246.3 L270.7 247.1 L274.6 248.0 L277.8 248.8"/>
  <path class="mixed-ring" d="M166.1 218.8 L170.5 220.1 L174.5 221.4 L178.3 222.6 L181.7 223.7 L185.0 224.7 L187.9 225.8 L190.7 226.7 L193.2 227.7 L195.6 228.6 L197.8 229.5 L199.8 230.4 L201.7 231.2 L203.5 232.1 L205.2 233.0 L206.7 233.8 L208.2 234.7 L209.5 235.6 L210.8 236.5 L212.0 237.5 L213.2 238.5 L214.2 239.5 L215.3 240.6 L216.3 241.7 L217.2 242.9 L218.2 244.1 L219.1 245.5 L220.0 246.9 L220.8 248.4 L221.7 250.1 L222.6 251.8 L223.4 253.7 L224.3 255.7 L225.2 257.8 L226.1 260.2 L227.0 262.7 L228.0 265.4 L229.0 268.3 L230.1 271.4 L231.2 274.8 L232.3 278.5 L233.6 282.5 L234.9 286.8 L235.2 287.9"/>
  <path class="mixed-under" d="M166.2 215.2 L170.4 216.2 L174.3 217.1 L177.8 217.9 L181.1 218.5 L184.1 219.1 L186.9 219.7 L189.5 220.1 L191.8 220.5 L194.0 220.8 L196.0 221.0 L197.8 221.1 L199.5 221.2 L201.0 221.2 L202.3 221.2 L203.6 221.0 L204.7 220.8 L205.8 220.6 L206.7 220.2 L207.5 219.8 L208.2 219.3 L208.9 218.7 L209.4 218.1 L209.9 217.3 L210.3 216.5 L210.6 215.5 L210.9 214.5 L211.1 213.3 L211.2 212.0 L211.2 210.6 L211.2 209.1 L211.1 207.4 L210.9 205.5 L210.7 203.5 L210.4 201.3 L210.0 198.9 L209.5 196.3 L209.0 193.4 L208.4 190.3 L207.7 187.0 L206.9 183.3 L206.0 179.4 L205.2 176.2"/>
  <path class="mixed-ring" d="M214.0 176.3 L215.9 180.9 L217.6 185.2 L219.4 189.1 L221.1 192.8 L222.8 196.3 L224.6 199.5 L226.3 202.5 L228.1 205.4 L229.9 208.0 L231.8 210.5 L233.7 212.9 L235.7 215.1 L237.8 217.3 L240.0 219.3 L242.3 221.3 L244.7 223.2 L247.3 225.0 L250.0 226.8 L252.9 228.6 L256.1 230.3 L259.4 232.0 L263.0 233.8 L266.8 235.5 L270.9 237.3 L275.4 239.1 L277.7 240.0"/>
  <path class="mixed-under" d="M244.5 288.0 L244.0 284.0 L243.7 280.4 L243.6 277.1 L243.6 274.1 L243.7 271.3 L243.9 268.8 L244.3 266.5 L244.9 264.5 L245.6 262.6 L246.4 261.0 L247.4 259.5 L248.6 258.2 L249.9 257.1 L251.4 256.2 L253.1 255.4 L255.0 254.7 L257.1 254.2 L259.4 253.9 L262.0 253.6 L264.8 253.6 L267.9 253.6 L271.3 253.8 L275.0 254.1 L278.0 254.5"/>
  <path class="mixed-ring" d="M166.3 224.0 L170.9 225.9 L175.2 227.6 L179.1 229.4 L182.8 231.1 L186.3 232.8 L189.5 234.6 L192.5 236.3 L195.4 238.1 L198.0 239.9 L200.5 241.8 L202.9 243.7 L205.1 245.7 L207.3 247.8 L209.3 250.0 L211.3 252.3 L213.2 254.7 L215.0 257.3 L216.8 260.0 L218.6 262.9 L220.3 266.1 L222.0 269.4 L223.8 273.0 L225.5 276.8 L227.3 280.9 L229.1 285.4 L230.0 287.7"/>
  <path class="mixed-under" d="M166.0 209.5 L170.0 210.0 L173.6 210.3 L176.9 210.4 L179.9 210.4 L182.7 210.3 L185.2 210.1 L187.5 209.7 L189.5 209.1 L191.4 208.4 L193.0 207.6 L194.5 206.6 L195.8 205.4 L196.9 204.1 L197.8 202.6 L198.6 200.9 L199.3 199.0 L199.8 196.9 L200.1 194.6 L200.4 192.0 L200.4 189.2 L200.4 186.1 L200.2 182.7 L199.9 179.0 L199.5 176.0"/>
  <path class="mixed-ring" d="M222.3 176.5 L224.9 181.5 L227.5 186.1 L230.1 190.5 L232.8 194.6 L235.6 198.4 L238.4 202.0 L241.4 205.5 L244.5 208.7 L247.7 211.9 L251.1 214.8 L254.7 217.7 L258.4 220.5 L262.5 223.2 L266.7 225.9 L271.3 228.5 L276.2 231.1 L277.5 231.7"/>
  <path class="mixed-under" d="M254.8 287.6 L255.4 284.2 L256.2 281.1 L257.2 278.3 L258.4 275.8 L259.9 273.6 L261.6 271.6 L263.6 269.9 L265.8 268.4 L268.3 267.2 L271.1 266.2 L274.2 265.4 L277.6 264.8 L277.6 264.8"/>
  <path class="mixed-ring" d="M166.5 232.3 L171.5 234.9 L176.1 237.5 L180.5 240.1 L184.6 242.8 L188.4 245.6 L192.0 248.4 L195.5 251.4 L198.7 254.5 L201.9 257.7 L204.8 261.1 L207.7 264.7 L210.5 268.4 L213.2 272.5 L215.9 276.7 L218.5 281.3 L221.1 286.2 L221.7 287.5"/>
  <path class="mixed-under" d="M166.4 199.2 L169.8 198.6 L172.9 197.8 L175.7 196.8 L178.2 195.6 L180.4 194.1 L182.4 192.4 L184.1 190.4 L185.6 188.2 L186.8 185.7 L187.8 182.9 L188.6 179.8 L189.2 176.4 L189.2 176.4"/>
  <circle class="mixed-dot" cx="222.0" cy="232.0" r="3"/>
  <text class="fig-note" x="169.2" y="304.0" xml:space="preserve">f<tspan dy="3">xy</tspan><tspan dy="-3"> = 4, D = −12</tspan></text>
  <text class="fig-text" x="202.2" y="322.0" xml:space="preserve">saddle</text>
</svg>
```

```html figure=entries
<svg viewBox="0 0 300 156" role="img" aria-label="A 3 by 3 grid with rows and columns labelled by x, by y, by z. Row x: f xx, f xy, f xz. Row y: f xy, f yy, f yz. Row z: f xz, f yz, f zz. The top left 2 by 2 block is shaded: it is the Hessian for two variables.">
  <style>.entries-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <rect class="fig-box" x="182" y="34" width="56" height="38"/>
  <rect class="fig-box" x="182" y="72" width="56" height="38"/>
  <rect class="fig-box" x="70" y="110" width="56" height="38"/>
  <rect class="fig-box" x="126" y="110" width="56" height="38"/>
  <rect class="fig-box" x="182" y="110" width="56" height="38"/>
  <rect class="entries-hot" x="70" y="34" width="56" height="38"/>
  <rect class="entries-hot" x="126" y="34" width="56" height="38"/>
  <rect class="entries-hot" x="70" y="72" width="56" height="38"/>
  <rect class="entries-hot" x="126" y="72" width="56" height="38"/>
  <text class="fig-note" x="84.8" y="24.0" xml:space="preserve">by x</text>
  <text class="fig-note" x="26.8" y="57.0" xml:space="preserve">by x</text>
  <text class="fig-text" x="88.1" y="56.0" xml:space="preserve">f<tspan dy="3">xx</tspan></text>
  <text class="fig-text" x="144.1" y="56.0" xml:space="preserve">f<tspan dy="3">xy</tspan></text>
  <text class="fig-note" x="200.1" y="56.0" xml:space="preserve">f<tspan dy="3">xz</tspan></text>
  <text class="fig-note" x="140.8" y="24.0" xml:space="preserve">by y</text>
  <text class="fig-note" x="26.8" y="95.0" xml:space="preserve">by y</text>
  <text class="fig-text" x="88.1" y="94.0" xml:space="preserve">f<tspan dy="3">xy</tspan></text>
  <text class="fig-text" x="144.1" y="94.0" xml:space="preserve">f<tspan dy="3">yy</tspan></text>
  <text class="fig-note" x="200.1" y="94.0" xml:space="preserve">f<tspan dy="3">yz</tspan></text>
  <text class="fig-note" x="196.8" y="24.0" xml:space="preserve">by z</text>
  <text class="fig-note" x="26.8" y="133.0" xml:space="preserve">by z</text>
  <text class="fig-note" x="88.1" y="132.0" xml:space="preserve">f<tspan dy="3">xz</tspan></text>
  <text class="fig-note" x="144.1" y="132.0" xml:space="preserve">f<tspan dy="3">yz</tspan></text>
  <text class="fig-note" x="200.1" y="132.0" xml:space="preserve">f<tspan dy="3">zz</tspan></text>
</svg>
```

```html figure=minors
<svg viewBox="0 0 300 154" role="img" aria-label="The matrix with rows 2 2 0, 2 4 2 and 0 2 6, drawn three times. The shaded top left block grows from 1 by 1 to 2 by 2 to 3 by 3. The determinants are A1 = 2, A2 = 4 and A3 = 16. For a minimum all three signs are plus. For a maximum they are minus, plus, minus.">
  <style>.minors-cell { fill: none; stroke: var(--line); } .minors-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <rect class="minors-cell" x="36" y="10" width="26" height="26"/>
  <rect class="minors-cell" x="62" y="10" width="26" height="26"/>
  <rect class="minors-cell" x="10" y="36" width="26" height="26"/>
  <rect class="minors-cell" x="36" y="36" width="26" height="26"/>
  <rect class="minors-cell" x="62" y="36" width="26" height="26"/>
  <rect class="minors-cell" x="10" y="62" width="26" height="26"/>
  <rect class="minors-cell" x="36" y="62" width="26" height="26"/>
  <rect class="minors-cell" x="62" y="62" width="26" height="26"/>
  <rect class="minors-cell" x="163" y="10" width="26" height="26"/>
  <rect class="minors-cell" x="163" y="36" width="26" height="26"/>
  <rect class="minors-cell" x="111" y="62" width="26" height="26"/>
  <rect class="minors-cell" x="137" y="62" width="26" height="26"/>
  <rect class="minors-cell" x="163" y="62" width="26" height="26"/>
  <rect class="minors-hot" x="10" y="10" width="26" height="26"/>
  <rect class="minors-hot" x="111" y="10" width="26" height="26"/>
  <rect class="minors-hot" x="137" y="10" width="26" height="26"/>
  <rect class="minors-hot" x="111" y="36" width="26" height="26"/>
  <rect class="minors-hot" x="137" y="36" width="26" height="26"/>
  <rect class="minors-hot" x="212" y="10" width="26" height="26"/>
  <rect class="minors-hot" x="238" y="10" width="26" height="26"/>
  <rect class="minors-hot" x="264" y="10" width="26" height="26"/>
  <rect class="minors-hot" x="212" y="36" width="26" height="26"/>
  <rect class="minors-hot" x="238" y="36" width="26" height="26"/>
  <rect class="minors-hot" x="264" y="36" width="26" height="26"/>
  <rect class="minors-hot" x="212" y="62" width="26" height="26"/>
  <rect class="minors-hot" x="238" y="62" width="26" height="26"/>
  <rect class="minors-hot" x="264" y="62" width="26" height="26"/>
  <text class="fig-text" x="19.7" y="27.0" xml:space="preserve">2</text>
  <text class="fig-note" x="45.7" y="27.0" xml:space="preserve">2</text>
  <text class="fig-note" x="71.7" y="27.0" xml:space="preserve">0</text>
  <text class="fig-note" x="19.7" y="53.0" xml:space="preserve">2</text>
  <text class="fig-note" x="45.7" y="53.0" xml:space="preserve">4</text>
  <text class="fig-note" x="71.7" y="53.0" xml:space="preserve">2</text>
  <text class="fig-note" x="19.7" y="79.0" xml:space="preserve">0</text>
  <text class="fig-note" x="45.7" y="79.0" xml:space="preserve">2</text>
  <text class="fig-note" x="71.7" y="79.0" xml:space="preserve">6</text>
  <text class="fig-text" x="29.2" y="106.0" xml:space="preserve">A<tspan dy="3">1</tspan><tspan dy="-3"> = 2</tspan></text>
  <text class="fig-note" x="29.2" y="128.0" xml:space="preserve">min: +</text>
  <text class="fig-note" x="29.2" y="144.0" xml:space="preserve">max: −</text>
  <text class="fig-text" x="120.7" y="27.0" xml:space="preserve">2</text>
  <text class="fig-text" x="146.7" y="27.0" xml:space="preserve">2</text>
  <text class="fig-note" x="172.7" y="27.0" xml:space="preserve">0</text>
  <text class="fig-text" x="120.7" y="53.0" xml:space="preserve">2</text>
  <text class="fig-text" x="146.7" y="53.0" xml:space="preserve">4</text>
  <text class="fig-note" x="172.7" y="53.0" xml:space="preserve">2</text>
  <text class="fig-note" x="120.7" y="79.0" xml:space="preserve">0</text>
  <text class="fig-note" x="146.7" y="79.0" xml:space="preserve">2</text>
  <text class="fig-note" x="172.7" y="79.0" xml:space="preserve">6</text>
  <text class="fig-text" x="130.2" y="106.0" xml:space="preserve">A<tspan dy="3">2</tspan><tspan dy="-3"> = 4</tspan></text>
  <text class="fig-note" x="130.2" y="128.0" xml:space="preserve">min: +</text>
  <text class="fig-note" x="130.2" y="144.0" xml:space="preserve">max: +</text>
  <text class="fig-text" x="221.7" y="27.0" xml:space="preserve">2</text>
  <text class="fig-text" x="247.7" y="27.0" xml:space="preserve">2</text>
  <text class="fig-text" x="273.7" y="27.0" xml:space="preserve">0</text>
  <text class="fig-text" x="221.7" y="53.0" xml:space="preserve">2</text>
  <text class="fig-text" x="247.7" y="53.0" xml:space="preserve">4</text>
  <text class="fig-text" x="273.7" y="53.0" xml:space="preserve">2</text>
  <text class="fig-text" x="221.7" y="79.0" xml:space="preserve">0</text>
  <text class="fig-text" x="247.7" y="79.0" xml:space="preserve">2</text>
  <text class="fig-text" x="273.7" y="79.0" xml:space="preserve">6</text>
  <text class="fig-text" x="227.9" y="106.0" xml:space="preserve">A<tspan dy="3">3</tspan><tspan dy="-3"> = 16</tspan></text>
  <text class="fig-note" x="231.2" y="128.0" xml:space="preserve">min: +</text>
  <text class="fig-note" x="231.2" y="144.0" xml:space="preserve">max: −</text>
</svg>
```
