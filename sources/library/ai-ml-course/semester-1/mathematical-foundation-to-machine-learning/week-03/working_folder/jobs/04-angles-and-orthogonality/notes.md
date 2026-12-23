# Facts for "Angles between vectors, and orthogonality"

Fragments on purpose: facts only, no wording to reuse. All numbers exact unless marked "about" or "rounded".

## Links (full addresses, use each once or more)
- norm, its properties, positive definite for a norm: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/
- inner product, inner product through a matrix, dot product as row times column: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/
- Cauchy-Schwarz inequality, distance between two features: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/03-cauchy-schwarz-and-distance/
- orthogonal matrix, what it keeps: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/
- basis of the plane, combination of vectors: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/
- redundant feature: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/

## What problem this solves
- angle between two vectors: how alike their directions are
- feature of a data set: a column, a vector with one entry per row
- two features whose vectors point the same way: one is a multiple of the other, same information. one can be dropped (link: redundant feature, a feature that can be worked out from the others)
- distance between features (link: Cauchy-Schwarz and distance) misses this when the units differ. angle catches it
- angle built from: inner product, norm, Cauchy-Schwarz inequality

## Two extreme pairs. Figure `why`
- unit vector on the x-axis $a = (1, 0)$, on the y-axis $b = (0, 1)$. together a basis of $\mathbb{R}^2$: every vector of the plane is a combination of the two (link)
- dot product:

$$
\begin{aligned}
a^\top b &= \begin{bmatrix} 1 & 0 \end{bmatrix} \begin{bmatrix} 0 \\ 1 \end{bmatrix} \\
&= 1 \cdot 0 + 0 \cdot 1 = 0
\end{aligned}
$$

- $a^\top b$: said "a transpose b", dot product written as a row times a column (link: inner products)
- $a$ and $b$ at 90 degrees. $a$ has no part along the y direction, $b$ no part along the x direction. neither has any part along the other
- opposite case: two vectors pointing the same way. example, each house with its price written twice, in rupees and in lakh. 1 lakh = 100,000 rupees

| House | Price (rupees) | Price (lakh) |
| --- | ---: | ---: |
| 1 | 250,000 | 2.5 |
| 2 | 400,000 | 4 |
| 3 | 300,000 | 3 |

- as vectors: $(250000, 400000, 300000)$ and $(2.5, 4, 3)$. first = 100,000 times second -> same direction, angle 0. a model gains nothing from having both, one can be deleted
- distance between the two columns: about 559,011, large only because the units differ. small distance would have flagged them, large distance hides them. angle 0 shows it
- `why` left: $a$ and $b$ at 90 degrees, $a^\top b = 0$. right: $x$ and $y = 2x$ from one point along the same line, same direction
- cosine of the angle: used directly in machine learning as a score of how alike two vectors are. name: **cosine similarity**. compares documents, users or features by direction, ignores length. for two non-zero vectors
- deeper, limit one: angle 0 catches a multiple only, not a multiple plus an offset. same temperatures in °C and °F: $(21, 25, 30)$ and $(69.8, 77, 86)$. same information, angle about 3.4 degrees, not 0
- deeper, limit two: angle 90 is about direction, not proof that two data columns are unrelated. $(-1, 0, 1)$ and $(1, 0, 1)$: dot product $-1 + 0 + 1 = 0$, yet the second column is the square of the first

## From Cauchy-Schwarz to a number between -1 and 1. Figure `band`
- Cauchy-Schwarz (link), any two vectors $x$, $y$ of a real inner product space, norm taken from the same inner product:

$$
|\langle x, y \rangle| \le \|x\|\,\|y\|
$$

- $\langle x, y \rangle$: said "the inner product of x and y", one number from two vectors (link). $\|x\|$: said "the norm of x", length of $x$ (link), here $\sqrt{\langle x, x \rangle}$. single bars: absolute value
- question for the reader, before the figure: $|a| = 1$, which values can $a$ take? and $|a| \le k$, for a number $k \ge 0$? -> answer, closed aside labelled Answers.:
  - $|a| = 1$: two values, $1$ or $-1$. $|a| = k$: $a = k$ or $a = -k$
  - $|a| \le k$: $a$ anywhere between, $-k \le a \le k$
- `band`: number line, band from $-k$ to $k$ is $|a| \le k$. two ends are $|a| = k$. with $k = 1$: from $-1$ to $1$
- one inequality with the absolute value -> two without it. for $k \ge 0$:

$$
\begin{aligned}
&|a| \le k \\
&\iff -k \le a \le k
\end{aligned}
$$

- $\iff$: said "if and only if", each side follows from the other
- applied to Cauchy-Schwarz, two steps, for non-zero $x$ and $y$:
  - step 1. divide both sides by $\|x\|\,\|y\|$:

$$
\frac{|\langle x, y \rangle|}{\|x\|\,\|y\|} \le 1
$$

  - step 2. remove the absolute value, the band with $k = 1$. allowed because $\|x\|\,\|y\|$ is positive, so the size of the fraction is the size of its top over the same bottom:

$$
-1 \le \frac{\langle x, y \rangle}{\|x\|\,\|y\|} \le 1
$$

- condition: both vectors non-zero. norm of the zero vector is 0, no division by 0
- so: the number is defined for every two non-zero vectors, always between $-1$ and $1$, for any inner product, norm from that inner product
- question for the reader, about step 1: dividing an inequality can turn $\le$ into $\ge$. why not here? -> answer, closed aside labelled Answers.:
  - norm of a non-zero vector is positive -> $\|x\|\,\|y\|$ positive
  - dividing by a positive number keeps the direction. only a negative number turns it round

## Why cosine and not sine. Figure `sincos`
- $\theta$: Greek letter theta, the angle between the two vectors
- $\sin\theta$ and $\cos\theta$ both lie between $-1$ and $1$ -> either looks like a candidate for the number just found

| $\theta$ | $\sin\theta$ | $\cos\theta$ |
| --- | --- | --- |
| $0^\circ$ | $0$ | $1$ |
| $45^\circ$ | $\tfrac{1}{\sqrt 2}$ | $\tfrac{1}{\sqrt 2}$ |
| $90^\circ$ | $1$ | $0$ |

- $\tfrac{1}{\sqrt 2}$ about 0.71
- small angle: sine near 0, cosine near 1. two vectors pointing almost the same way -> cosine gives a score near the top of the range
- full reason: the range of angles. angle between two vectors measured the short way round, so 0 to 180 degrees, never more
- cosine on 0 to 180 degrees: falls from $1$ to $-1$, takes every value between exactly once -> one number fixes one angle. negative exactly when the angle is wider than 90 degrees
- sine on 0 to 180 degrees: never negative. every value from 0 up to but not including 1 comes twice. $\sin 30^\circ = \sin 150^\circ = \tfrac12$ -> cannot tell 30 from 150. cosines there: about $0.87$ and $-0.87$
- `sincos`: both curves from 0 to 180 degrees, cosine solid, sine dashed, 30 and 150 degrees marked
- definition, for two non-zero vectors:

$$
\begin{gathered}
\cos\theta = \frac{\langle x, y \rangle}{\|x\|\,\|y\|} \\
0^\circ \le \theta \le 180^\circ
\end{gathered}
$$

- norms taken under that same inner product
- with the dot product, $\langle x, y \rangle = x^\top y$:

$$
\cos\theta = \frac{x^\top y}{\|x\|\,\|y\|}
$$

- $x^\top y$ and $x \cdot y$: same number. dot: vector notation. transpose: matrix notation, the form matrix libraries use, such as `x.T @ y` in NumPy
- the angle in code:

```js
// The dot product: multiply matching entries and add.
const dot = (x, y) => x.reduce((sum, xi, i) => sum + xi * y[i], 0);
// The length: the square root of a vector's dot product with itself.
const norm = (x) => Math.sqrt(dot(x, x));

// The angle in degrees. Defined only when neither vector is zero.
function angle(x, y) {
  // cos(theta), in [-1, 1]; rounding can push it just past 1, so clamp it.
  const c = Math.max(-1, Math.min(1, dot(x, y) / (norm(x) * norm(y))));
  return Math.acos(c) * 180 / Math.PI;          // acos gives 0 to 180 degrees
}

angle([1, 0], [0, 1]);  // 90
angle([1, 1], [2, 2]);  // 0 (up to rounding)
```

- why the clamp: with exact arithmetic never past 1 (Cauchy-Schwarz). with floating point, rounding can push it just past 1, for example for $(3, 3)$ with $(6, 6)$, and `Math.acos` then gives `NaN`

## The three special angles. Figure `cases`
- question for the reader, before the figure: what are $\cos 90^\circ$, $\cos 0^\circ$, $\cos 180^\circ$? what must $x^\top y$ be in each case? -> the figure and the facts below answer
- how each follows: put the cosine in the formula, multiply both sides by $\|x\|\,\|y\|$. for non-zero $x$, $y$

| angle | cosine | $x^\top y$ |
| --- | --- | --- |
| $90^\circ$ | $0$ | $0$ |
| $0^\circ$ | $1$ | $\lVert x \rVert \lVert y \rVert$ |
| $180^\circ$ | $-1$ | $-\lVert x \rVert \lVert y \rVert$ |

- `cases`, one pair per angle, $x = (1, 1)$ each time, length $\sqrt2$:
  - 90 degrees: $y = (1, -1)$. $x^\top y = 1 \cdot 1 + 1 \cdot (-1) = 0$
  - 0 degrees: $y = (2, 2)$, length $2\sqrt2$. $x^\top y = 2 + 2 = 4$, and $\sqrt2 \cdot 2\sqrt2 = 4$
  - 180 degrees: $y = (-2, -2)$, length $2\sqrt2$. $x^\top y = -2 - 2 = -4$
- 90 degrees: **perpendicular**, written $x \perp y$, said "x is perpendicular to y". word in linear algebra: **orthogonal**
- definition of orthogonal, by the inner product itself, for any two vectors: $\langle x, y \rangle = 0$
- 0 degrees: same direction. 180 degrees: opposite directions. these two are the cases where Cauchy-Schwarz holds with equality, for non-zero vectors
- between them, sign of $x^\top y$: positive for an angle under 90 degrees, negative for one over 90

### Demo `twoarrows`
- two arrows from the origin on a grid from $-4$ to $4$: $x$ white and solid, starts at $(2, 1)$. $y$ orange and dashed, starts at $(1, 3)$, at 45 degrees
- drag either tip, or tap a point to move the nearer tip there. tips snap to whole-number points
- below the plot: $x$, $y$, $x^\top y$, the lengths multiplied, $\cos\theta$, $\theta$, and the name of the case. a strip from $-1$ to $1$ with a dot at $\cos\theta$, 180, 90 and 0 degrees marked under it
- a tip moved to the origin: zero vector, demo says no angle
- to try, keeping $x = (2, 1)$: a $y$ perpendicular to $x$, then a $y$ at 180 degrees -> answer after the demo, closed aside labelled Answers.:
  - perpendicular: every $y = (-k, 2k)$ with $k \neq 0$, such as $(-1, 2)$ or $(1, -2)$. check: $2(-k) + 1(2k) = 0$
  - 180 degrees: every $y = (-2k, -k)$ with $k > 0$, such as $(-2, -1)$

## Parallel does not mean on top of each other. Figure `para`
- at 0 or 180 degrees: the two vectors are **parallel**
- need not lie on one line. drawn from different starting points: can sit apart and never meet
- vector as an arrow: a length and a direction, no fixed place. arrow moved without turning is the same vector
- parallelogram law uses this. two people pull one object, one along $u$, the other along $v$. object starts at rest -> moves along the diagonal $u + v$, called the resultant
- copy of $v$ at the tip of $u$, copy of $u$ at the tip of $v$: parallelogram closes. each pair of opposite sides is one vector drawn in two places
- `para`: $u = (3, 1)$, $v = (1, 2)$, $u + v = (4, 3)$, moved copies dashed. the numbers are not printed in the figure
- without a picture: two non-zero vectors are parallel when one is a number times the other, $y = c\,x$ with $c \neq 0$. angle 0 when $c > 0$, 180 when $c < 0$

## The zero vector
- $\bar 0$: said "zero vector" or "null vector", every entry 0
- question for the reader: $x^\top \bar 0$ for any $x$? -> answer, closed aside labelled Answers.:

$$
\begin{aligned}
&x^\top \bar 0 \\
&= x_1 \cdot 0 + \dots + x_n \cdot 0 \\
&= 0
\end{aligned}
$$

- so by the definition ($\langle x, y \rangle = 0$): zero vector orthogonal to every vector, itself included. true under every inner product
- still no angle with any vector: its norm is 0, angle formula would divide by 0
- both facts together: orthogonal is defined for all vectors, an angle only for non-zero ones

## Same two vectors, two inner products. Figures `calc`, `twoip`
- a vector space other than $\{\bar 0\}$ has any number of inner products. on $\mathbb{R}^n$ each symmetric positive definite matrix $A$ gives one (link: inner products):

$$
\langle x, y \rangle = x^\top A y
$$

- positive definite matrix: $a^\top A a > 0$ for every non-zero $a$. dot product: the case $A = I$, the identity matrix
- lengths and angles both come from the inner product -> angle between two fixed vectors can change with it
- example: $x = (1, 1)$, $y = (-1, 1)$. inner product one: $x^\top y$. inner product two: $x^\top A y$ with

$$
\begin{aligned}
A &= \operatorname{diag}(2, 1) \\
&= \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}
\end{aligned}
$$

- $\operatorname{diag}(2, 1)$: said "diag two one", 2 and 1 on the diagonal, 0 elsewhere
- $A$ qualifies: symmetric, and $a^\top A a = 2a_1^2 + a_2^2$, positive for every non-zero $a$
- under the dot product: $x^\top y = 1 \cdot (-1) + 1 \cdot 1 = 0$ -> 90 degrees. norms not needed: top of the fraction 0, so cosine 0
- under the second: lengths and inner product all computed with $A$ in the middle. `calc` shows it, one step per row:
  - step 1. $Ay = (2 \cdot (-1),\ 1 \cdot 1) = (-2, 1)$. $A$ times $y$ first, because $x^\top A y$ is then an ordinary dot product of $x$ and $Ay$
  - step 2. $x^\top A y = 1 \cdot (-2) + 1 \cdot 1 = -1$
  - step 3. length of $x$: $\|x\|^2 = x^\top A x$, not $x^\top x$. $Ax = (2, 1)$. $\|x\|^2 = 2 + 1 = 3$
  - step 4. length of $y$: $\|y\|^2 = y^\top A y = (-1)(-2) + 1 \cdot 1 = 3$
  - step 5. $\|x\|\,\|y\| = \sqrt3\,\sqrt3 = 3$. cosine:

$$
\cos\theta = \frac{-1}{\sqrt3\,\sqrt3} = -\frac13
$$

- $\theta$ about 109.47 degrees
- result: the same two vectors orthogonal under one inner product, not under the other
- `twoip`: left, dot product, 90 degrees, cosine 0. right, $x^\top A y$: plane drawn stretched along the first axis, angle about 109.5 degrees, cosine $-\tfrac13$
- why stretched: under the second inner product a step along the first axis counts $\sqrt2$ times as long. $(1, 0)$ has squared length 2
- drawing is exact. deeper: $S = \operatorname{diag}(\sqrt2, 1)$, $S^\top S = A$, so

$$
\begin{aligned}
x^\top A y &= x^\top S^\top S y \\
&= (Sx)^\top (Sy)
\end{aligned}
$$

  - new inner product of $x$ and $y$ = ordinary dot product of the stretched vectors $Sx = (\sqrt2, 1)$, $Sy = (-\sqrt2, 1)$: $-2 + 1 = -1$

### One for the reader to finish
- same $A$, $x = (1, 1)$, $y = (1, -1)$, the 90 degree pair from the three cases. given: $Ay = (2, -1)$
- question: the angle under $x^\top A y$? -> answer, closed aside labelled Answers.:
  - $x^\top A y = 1 \cdot 2 + 1 \cdot (-1) = 1$
  - $\|x\|^2 = 3$ as before. $\|y\|^2 = y^\top A y = 1 \cdot 2 + (-1)(-1) = 3$
  - $\cos\theta = \tfrac13$, $\theta$ about 70.53 degrees. dot product gave 90

### Deeper: an orthogonal matrix in the middle
- orthogonal matrix: square, columns perpendicular to each other and each of length 1 (link: orthogonal matrices)
- $\operatorname{diag}(2, 1)$ is not one: columns perpendicular, but the first has length 2
- orthogonal matrix $Q$ in the middle, $x^\top Q y$: in general not an inner product, so no angle to speak of. example, rotation by 90 degrees:

$$
Q = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}
$$

$$
\begin{aligned}
x^\top Q x &= -x_1 x_2 + x_2 x_1 \\
&= 0
\end{aligned}
$$

  - 0 for every $x$, non-zero ones too -> not positive definite
- only real matrix both orthogonal and symmetric positive definite: $I$, which gives back the dot product
- what an orthogonal matrix does keep, under the dot product: the angle between the moved vectors $Qx$ and $Qy$ equals the angle between $x$ and $y$. reason is in the post on orthogonal matrices (link)

## Symbols
Two columns: symbol, then how to say it and what it means. In the table type `\lVert`, `\rVert` for double bars.
| symbol | how to say it, and what it means |
| --- | --- |
| $\langle x, y \rangle$ | "inner product of x and y": one number from two vectors |
| $\lVert x \rVert$ | "norm of x": the length of $x$, $\sqrt{\langle x, x \rangle}$ |
| $x^\top y$ | "x transpose y": the dot product |
| $\theta$ | "theta": the angle between two non-zero vectors, 0 to 180 degrees |
| $\iff$ | "if and only if": each side follows from the other |
| $x \perp y$ | "x is perpendicular to y": $\langle x, y \rangle = 0$ |
| $\bar 0$ | "zero vector": every entry 0 |
| $\operatorname{diag}(2, 1)$ | "diag two one": 2 and 1 on the diagonal, 0 elsewhere |

## To remember
- non-zero $x$, $y$: Cauchy-Schwarz puts $\langle x, y \rangle$ over $\|x\|\,\|y\|$ between $-1$ and $1$. that number is $\cos\theta$
- why cosine: on 0 to 180 degrees takes each value once, negative for wide angles. sine repeats, never negative there
- 90 degrees: $x^\top y = 0$, orthogonal, neither has a part along the other. 0 degrees: $x^\top y = \|x\|\,\|y\|$. 180 degrees: $x^\top y = -\|x\|\,\|y\|$
- parallel non-zero vectors: multiples of each other, need not lie on one line. two parallel features carry the same information, one can be dropped
- zero vector: orthogonal to every vector, no angle with any
- any number of inner products on a space. angle between two vectors depends on which one is used

## Test yourself
1. which case is each pair, under the dot product? (a) $(2, -1)$ and $(1, 2)$. (b) $(-3, 6)$ and $(1, -2)$. (c) $(1, 0)$ and $(1, 1)$ -> (a) $2 - 2 = 0$, perpendicular. (b) $-3 - 12 = -15$. lengths $\sqrt{45}\,\sqrt5 = 15$. cosine $-1$, opposite directions, $(-3, 6) = -3\,(1, -2)$. (c) $1 > 0$, not multiples of each other: angle above 0 and under 90 degrees, it is 45
2. angle between $(3, 4)$ and $(4, 3)$ under the dot product, as a cosine and in degrees -> $x^\top y = 12 + 12 = 24$. both lengths 5. $\cos\theta = \tfrac{24}{25} = 0.96$. $\theta$ about 16.26 degrees
3. find the error: "$x = (1, 1)$ and $y = (-1, 1)$ have $x^\top y = 0$, so they are orthogonal under every inner product." -> orthogonal depends on the inner product. under $x^\top A y$ with $A = \operatorname{diag}(2, 1)$: inner product $-1$, angle about 109.47 degrees
4. make two columns of a data set, three rows each, not equal, one a positive multiple of the other. angle between them? -> for example temperatures in degrees and in tenths of a degree: $(21, 25, 30)$ and $(210, 250, 300)$. one is 10 times the other, angle 0
5. sketch two vectors at 180 degrees that do not lie on one line -> for example $u = (2, 1)$ drawn from $(0, 0)$ to $(2, 1)$, and $-u$ drawn from $(0, 2)$ to $(-2, 1)$. opposite directions, two different lines
6. (link: norms) the formula for $\cos\theta$ divides by two norms. which property of a norm makes that safe for non-zero vectors? -> positive definite: $\|x\| \ge 0$, and $\|x\| = 0$ only for the zero vector. product of the norms of two non-zero vectors is positive, never 0
