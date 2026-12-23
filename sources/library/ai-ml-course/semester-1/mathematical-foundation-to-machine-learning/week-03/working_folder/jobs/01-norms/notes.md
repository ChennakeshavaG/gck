# Facts for "Norms: measuring the length of a vector"

Fragments on purpose: facts only, no wording to reuse. All numbers exact unless marked "about".

## Links (full addresses, use each once or more)
- vector as arrow, $\hat{i}$ and $\hat{j}$, column vector, scalar: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/
- vector space: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/
- subspace (needed in Test yourself): /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/
- positive definite, said of a matrix: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/
- distance between two vectors, the triangle inequality for distances, features that nearly repeat each other: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/03-cauchy-schwarz-and-distance/
- angle between two vectors: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/
- L1 and L2 in machine learning, the full treatment: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/10-l1-and-l2-norms-in-depth/
- ridge regression, regularization: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/
- lasso: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/

## What problem this solves
- a vector = a list of numbers. often one number is wanted for how long it is. norm = a rule giving that one number
- more than one sensible rule, so more than one norm
- machine learning use: a model misses each row by some amount. list of misses = a vector. its length = how wrong the model is overall. loss of linear regression built from the straight-line length (L2 norm) of that list
- area of mathematics: analytic geometry, the study of ordinary vectors such as $a\hat{i} + b\hat{j}$
- built on the norm: length of a vector. unit vector. angle between two vectors (link). spotting features that repeat each other's information, by a small distance between them (link)

## Length, the school way. Figure `school`
- vector in the plane: $\bar{r} = a\hat{i} + b\hat{j}$. $\hat{i}$, $\hat{j}$: arrows of length 1 along the two axes (link). said "r bar", "i hat", "j hat"
- $a\hat{i}$ and $b\hat{j}$ meet at a right angle -> Pythagoras' theorem:

$$
|\bar{r}| = \sqrt{a^2 + b^2}
$$

- $|\bar{r}|$: said "the magnitude of r", the length. $a$, $b$: the numbers in front of $\hat{i}$ and $\hat{j}$
- example: $\bar{r} = 3\hat{i} + 4\hat{j}$ -> $\sqrt{9 + 16} = \sqrt{25} = 5$
- `school`: arrow $r$ = long side of a right-angled triangle, other sides 3 and 4, length 5
- new notation: double bars, $\|\bar{r}\|$, said "the norm of r". same value here
- why double bars: keeps it apart from $|a|$, size of a single number. leaves room for a label saying which way of measuring

## One vector, three lengths. Figure `three`
- question for the reader, before the figure: how far does $(3, 4)$ go, for a car on a grid of streets? for a bird flying straight? what is the longest single step along one axis? -> 7, 5, 4
- L1 norm, also Manhattan norm: sizes of the entries added. $3 + 4 = 7$. name: streets of Manhattan form a grid, a car between two corners drives the legs of the triangle, not the diagonal
- L2 norm, also Euclidean norm: straight-line length, the school one. $\sqrt{9 + 16} = 5$
- L-infinity norm, written $L_\infty$, said "L infinity": size of the largest entry. $4$. figures label it L-inf
- `three`: same arrow on the same grid, three panels: route along the grid 7, straight line 5, longer leg 4
- which one to use: depends on what the numbers stand for. distance by road, distance in a straight line, or worst single amount

## The p-norm
- L1 and L2: two members of one family
- $x = (x_1, x_2, \ldots, x_n)$, $n$ entries. written as a row here. as a column (link): same vector. no bar over $x$ from here on
- for a real number $p \ge 1$, not only whole numbers:

$$
\|x\|_p = \left( |x_1|^p + \cdots + |x_n|^p \right)^{1/p}
$$

- $\|x\|_p$ said "the p-norm of x". $|x_i|$: size of the $i$-th entry, its value without the sign
- order of work: each size to the power $p$. add. then power $1/p$ = $p$-th root of the sum
- the two cases:

$$
\begin{aligned}
\|x\|_1 &= ( |x_1|^1 + \cdots + |x_n|^1 )^{1/1} \\
&= |x_1| + \cdots + |x_n| \\[6pt]
\|x\|_2 &= ( |x_1|^2 + \cdots + |x_n|^2 )^{1/2} \\
&= \sqrt{x_1^2 + \cdots + x_n^2}
\end{aligned}
$$

- the bars inside (absolute values) matter:
  - even $p$, such as 2: bars can go, an even power of a real number is never negative
  - odd $p$: bars needed. without them $p = 1$ gives $(1, -1)$ the length $1 + (-1) = 0$. $p = 3$ gives $(-2, 1)$ the sum $-8 + 1 = -7$, no sensible length. with the bars that sum is $8 + 1 = 9$
- $p$ below 1: the formula does not give a norm, for vectors with two or more entries. reason: under the triangle inequality, later

### Large p gives L-infinity
- $(3, 4)$ under larger and larger $p$. in the table type `\lVert` and `\rVert`, a plain bar breaks the table:

| $p$ | $\lVert (3, 4) \rVert_p$ |
| --- | --- |
| 1 | 7 |
| 2 | 5 |
| 3 | about 4.50 |
| 4 | about 4.28 |
| 6 | about 4.11 |
| 8 | about 4.05 |
| 10 | about 4.02 |
| $\infty$ | 4 |

- why: high power -> largest entry dominates the sum. $4^{10}$ is about 18 times $3^{10}$. the root then brings the value back close to that largest entry
- values fall towards 4, never below it
- the limit as $p$ grows:

$$
\|x\|_\infty = \max( |x_1|, \ldots, |x_n| )
$$

- $\max$: the largest of the numbers in the brackets
- question for the reader: L1, L2 and L-infinity norms of $(-6, 8)$ -> answer, closed aside labelled Answers.: $6 + 8 = 14$. $\sqrt{36 + 64} = 10$. $8$. the minus sign changes nothing: each of these three uses only the sizes of the entries

## The unit circle of each norm. Figure `balls`
- all vectors of length 1, drawn: a different shape for each norm. name: the norm's unit circle, even when not round
- `balls`: diamond under L1, circle under L2, square under L-infinity. same scale. all three pass through 1 and $-1$ on each axis
- why a diamond: $|x_1| + |x_2| = 1$. top right quarter, both entries 0 or more -> $x_1 + x_2 = 1$, straight line from $(1, 0)$ to $(0, 1)$. other three quarters: mirror images
- why a square: largest size is 1. $(1, 0.5)$ and $(0.3, 1)$ both have L-infinity length 1
- why a circle: straight-line distance 1 from the origin
- diamond inside circle inside square, touching on the axes. for every vector:

$$
\|x\|_\infty \le \|x\|_2 \le \|x\|_1
$$

- $(3, 4)$: $4 \le 5 \le 7$
- how the order gives the nesting: point on the diamond has L1 length 1 -> L2 length at most 1 -> on or inside the circle. same step from circle to square
- as $p$ grows from 1: shape fills out from the diamond, through the circle at $p = 2$, towards the square

## Demo `movep`: move p
- place: after the unit circles
- slider sets $p$. stops: 1, 1.25, 1.5, 1.75, 2, 2.5, 3, 3.5, 4, 5, 6, 8, 10, 15, 20, infinity. starts at 2
- orange shape: unit circle for that $p$. grey dashed: the shapes for $p = 1$, 2, infinity
- ring on the orange shape: $(3, 4)$ divided by its own $p$-norm = vector of length 1 in the direction of $(3, 4)$
- strip under the slider: length of $(3, 4)$ at every stop, from 7 down to 4
- to try: find the first stop of the slider where the length of $(3, 4)$ is below 4.1 -> answer, closed aside labelled Answers., after the demo: $p = 8$, about 4.05. at $p = 6$ still about 4.11. the length comes down towards 4, the larger entry

## L2 is the distance from the origin
- origin $0 = (0, 0, \ldots, 0)$. L2 norm of $x$ = straight-line distance from the origin to the point $x$. two entries, distance formula:

$$
\begin{aligned}
&\sqrt{(x_1 - 0)^2 + (x_2 - 0)^2} \\
&= \sqrt{x_1^2 + x_2^2} = \|x\|_2
\end{aligned}
$$

- same with $n$ entries: one more square under the root for each
- distance between any two vectors $x$, $y$: length of their difference, $\|x - y\|$ (link)
- L2: the norm used most in machine learning and deep learning
  - sum of squared errors of linear regression = square of the L2 norm of the list of misses
  - ridge regression (link): adds the squared L2 norm of the weights to the loss, times a chosen number, as a penalty for large weights
  - lasso (link): adds the L1 norm of the weights in the same way
  - why the two penalties behave differently: in the full post on L1 and L2 (link)

## A norm is a function. Figure `map`
- vector in, real number out. $x = (1, 2)$ -> $\sqrt{1^2 + 2^2} = \sqrt{5}$ under L2
- `map`: L2 norm takes each vector to one number. $(3, 4)$ and $(-3, -4)$ both to 5. $(1, 2)$ to $\sqrt{5}$. only $(0, 0)$ to 0
- two different vectors can share a length
- written:

$$
\|\cdot\| : V \to \mathbb{R}, \qquad x \mapsto \|x\|
$$

- $V$: a vector space (link). $\mathbb{R}$: the real numbers. $V \to \mathbb{R}$, said "from V to R": takes members of $V$, returns real numbers
- the dot in $\|\cdot\|$: place of the vector that goes in
- $x \mapsto \|x\|$, said "x maps to the norm of x": what happens to one vector
- same thing as a Java signature: `double norm(Vector x)`

## What makes a function a norm
- many functions take a vector, return a number: first entry, sum of the entries, sum of the squares. few behave like a length
- definition: function $\|\cdot\| : V \to \mathbb{R}$, called a norm when all three properties below hold, for every real number $\lambda$ and all vectors $x$, $y$ in $V$
- $\lambda$: Greek letter, said "lambda", a scalar here (link)
- one failing case is enough to rule a function out

### Property: absolutely homogeneous. Figure `homog`

$$
\|\lambda x\| = |\lambda| \, \|x\|
$$

- scaling a vector scales its length by the size of the scale factor
- why $|\lambda|$ and not $\lambda$: $\lambda = -1$ turns the arrow round, length stays. a length is not negative
- `homog`: $x = (3, 4)$, length 5. $2x = (6, 8)$, length $2 \cdot 5 = 10$. $-x = (-3, -4)$, length $|-1| \cdot 5 = 5$
- function that fails: squared length $x_1^2 + x_2^2$. $(3, 4)$ gives 25. $(6, 8)$ gives 100. four times, not two

### Property: the triangle inequality. Figure `tri`

$$
\|x + y\| \le \|x\| + \|y\|
$$

- length of a sum: never more than the sum of the lengths
- `tri`, under L2: $x = (4, 1)$, $y = (1, 3)$, $x + y = (5, 4)$. $\|x\| = \sqrt{17}$, about 4.1. $\|y\| = \sqrt{10}$, about 3.2. sum about 7.3. $\|x + y\| = \sqrt{41}$, about 6.4, less
- name: the three arrows form a triangle. one side never longer than the other two together
- when equal, under L2: only when $x$ and $y$ point the same way, or one of them is 0. not a detour then
- other norms can be equal in more cases (deeper): L1, $(1, 0)$ and $(0, 1)$: sum $(1, 1)$ has length 2 = $1 + 1$, though at right angles. car on the street grid
- used for distances in a later post (link)
- function that fails: the $p$-norm formula with $p = \tfrac12$. $(1, 0)$ and $(0, 1)$ each get 1. sum $(1, 1)$ gets $(1^{1/2} + 1^{1/2})^2 = 2^2 = 4$, more than $1 + 1 = 2$
- same two vectors rule out every $p$ between 0 and 1: $(1, 1)$ gets $2^{1/p}$, more than 2. this is why $p \ge 1$

### Property: positive definite

$$
\begin{aligned}
\|x\| &\ge 0 \\
\|x\| = 0 &\iff x = 0
\end{aligned}
$$

- never negative. 0 for the zero vector and for no other
- $\iff$: said "if and only if", each side implies the other. in $x = 0$ the 0 is the zero vector, in $\|x\| = 0$ the number
- function that fails: $|x_1|$, size of the first entry. gives $(0, 5)$ the length 0, though not the zero vector
- same fault: the $p = 1$ formula without absolute values, $(1, -1)$ gets 0
- the same term, positive definite, is used of matrices too (link)

### Which functions pass
- L1, L2, L-infinity, and every $p$-norm with $p \ge 1$: all three properties
- question for the reader: norms or not, for $x = (x_1, x_2)$? for each that is not, which property breaks? (a) $|x_1| + 2|x_2|$. (b) $x_1 + x_2$. (c) $\max(|x_1|, |x_2|)$. (d) $|x_2|$. (e) $x_1^2 + x_2^2$ -> answer, closed aside labelled Answers.:
  - (a) norm: L1 with the second entry counted twice. all three still hold
  - (b) not: $(-1, 0)$ gets $-1$, negative. not positive definite. (also not absolutely homogeneous: $(1, 0)$ gets 1, and $-1$ times it gets $-1$, not 1)
  - (c) norm: L-infinity
  - (d) not: $(5, 0)$ gets 0. not positive definite
  - (e) not: doubling a vector multiplies the value by 4. not absolutely homogeneous. (also breaks the triangle inequality: $(1, 0)$ added to itself gets 4, more than $1 + 1$)

## Unit vectors. Figure `unit`
- unit vector: a vector of length 1. $\hat{i}$, $\hat{j}$ are two
- any vector except the zero vector, divided by its own length:

$$
\hat{x} = \frac{x}{\|x\|}
$$

- $\hat{x}$: said "x hat". same direction as $x$, because divided by a positive number
- why its length is 1: first property, $\lambda = 1/\|x\|$, positive:

$$
\left\| \frac{1}{\|x\|} \, x \right\| = \frac{1}{\|x\|} \, \|x\| = 1
$$

- $x = (3, 4)$ under L2:

$$
\begin{aligned}
\hat{x} &= \tfrac{1}{5} (3, 4) = (0.6, 0.8) \\
\|\hat{x}\|_2 &= \sqrt{0.36 + 0.64} = 1
\end{aligned}
$$

- result depends on the norm. under L1: $(3, 4)/7 = (\tfrac37, \tfrac47)$, sizes add to 1
- `unit`: $(3, 4)$ shrunk onto the unit circle of the norm used. by 5 onto the L2 circle, by 7 onto the L1 diamond. same direction both times
- zero vector: no unit vector. length 0, cannot divide by 0
- "the unit vector" with no norm named: the L2 one, on this site

## Symbols
Two columns: symbol, then how to say it and what it means. In the table type `\lvert`, `\rvert`, `\lVert`, `\rVert` for bars.
| symbol | how to say it, and what it means |
| --- | --- |
| $\lvert \bar{r} \rvert$ | "magnitude of r": the school length of a vector |
| $\lvert x_i \rvert$ | "size of x i": the $i$-th entry without its sign |
| $\lVert x \rVert$ | "norm of x": the length of $x$ under a norm |
| $\lVert x \rVert_p$ | "p-norm of x": the length under the $p$-norm |
| $\lVert x \rVert_\infty$ | "L infinity norm of x": the size of the largest entry |
| $\max$ | "max": the largest of a list |
| $V \to \mathbb{R}$ | "from V to R": takes vectors, returns real numbers |
| $x \mapsto \lVert x \rVert$ | "x maps to the norm of x": what happens to one vector |
| $\lambda$ | "lambda": a scalar |
| $\iff$ | "if and only if": each side implies the other |
| $\hat{x}$ | "x hat": the unit vector of $x$ |

## To remember
- norm: one number for a vector, its length. L2 = straight-line length. L1 = sizes of the entries added. L-infinity = largest size
- $p$-norm: $(|x_1|^p + \cdots + |x_n|^p)^{1/p}$, $p \ge 1$, absolute values inside. $p = 1$ is L1, $p = 2$ is L2, large $p$ comes down to L-infinity
- vectors of length 1: diamond under L1, circle under L2, square under L-infinity
- norm = function from a vector space to the real numbers with three properties: absolutely homogeneous, triangle inequality, positive definite (never negative, 0 only for the zero vector)
- non-zero vector divided by its norm = unit vector, same direction
- L2: used most in machine learning, for losses and for the ridge penalty

## Test yourself
1. $x = (1, -2, 2)$: $\|x\|_1$, $\|x\|_2$, $\|x\|_\infty$, and the L2 unit vector -> $1 + 2 + 2 = 5$. $\sqrt{1 + 4 + 4} = 3$. $2$. unit vector $(\tfrac13, -\tfrac23, \tfrac23)$
2. find the error: $\|(-3, 4)\|_1 = -3 + 4 = 1$ -> sizes are added, minus sign goes: $3 + 4 = 7$
3. sketch every vector $x$ in the plane with $\|x\|_1 = 2$ -> diamond, corners $(2, 0)$, $(0, 2)$, $(-2, 0)$, $(0, -2)$. the L1 unit diamond, twice as large
4. a vector whose L1 and L2 norms are equal. which vectors have this property? -> $(0, 5)$, both 5. exactly those with at most one non-zero entry: sum of sizes and root of the sum of squares are then both that one size
5. from the three properties only, show $\|-x\| = \|x\|$ for every $x$ -> absolutely homogeneous with $\lambda = -1$: $\|-x\| = |-1| \, \|x\| = \|x\|$
6. (link: subspaces) all vectors in $\mathbb{R}^2$ with $\|x\|_2 = 1$: a subspace? -> no. zero vector has length 0, not in the set, and every subspace contains it. also doubling $(1, 0)$ leaves the set
