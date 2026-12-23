# Facts for "The dot product and inner products"

Fragments on purpose: facts only, no wording to reuse. All numbers exact unless marked "about".

## Links (full addresses, use each once or more)
- vector as arrow, $\hat{i}$ and $\hat{j}$, column vector: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/
- transpose of a matrix, row times column: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- vector space: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/
- basis, span, standard basis, coordinates in a basis: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/
- norm, the three properties of a norm, L2 norm, unit circle of a norm: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/
- Cauchy-Schwarz inequality, proof of the triangle inequality: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/03-cauchy-schwarz-and-distance/
- angles, perpendicular vectors: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/
- Gram-Schmidt process, a later use of projection: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/
- prediction of a linear model as a dot product: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/

## What problem this solves
- two vectors in, one number out: the dot product, known from school
- machine learning use: prediction of a linear model = dot product of its weights and the features of one row, $\theta^\top x$ (link). $\theta$: the weights, said "theta"
- inner product = the general idea. dot product = one example of it
- gives: a norm, so a length (link). later, angles (link) and projections

## The dot product, worked. Figure `xty`
- $x = \hat{i} + \hat{j}$, $y = \hat{i} - 2\hat{j}$. $\hat{i}$, $\hat{j}$: arrows of length 1 along the two axes (link). said "i hat", "j hat"
- question for the reader, before the working: $x \cdot y$ for these two? -> answer, closed aside labelled Answers.:

$$
\begin{aligned}
&x \cdot y \\
&= \hat i \cdot \hat i - 2\,\hat i \cdot \hat j + \hat j \cdot \hat i - 2\,\hat j \cdot \hat j \\
&= 1 - 0 + 0 - 2 = -1
\end{aligned}
$$

- why: $\hat{i} \cdot \hat{j} = \hat{j} \cdot \hat{i} = 0$, axes perpendicular. $\hat{i} \cdot \hat{i} = \hat{j} \cdot \hat{j} = 1$. left over: $\hat{i}$ parts multiplied, plus $\hat{j}$ parts multiplied, $1 \cdot 1 + 1 \cdot (-2)$
- same vectors as columns, by matrix multiplication: $x^\top$, said "x transpose", = $x$ turned into a row (link). row times column = one number
- `xty`: row $x^\top = [1 \;\; 1]$ times column $y = (1, -2)$. first with first, 1. second with second, $-2$. add, $-1$
- two notations, same number: $x \cdot y$ vector notation. $x^\top y$ matrix notation
- general, $x$ and $y$ with the same number $n$ of entries:

$$
\begin{aligned}
x^\top y &= x_1 y_1 + x_2 y_2 \\
&\quad + \dots + x_n y_n \\
&= \sum_{i=1}^{n} x_i y_i
\end{aligned}
$$

- $x_i$: entry $i$ of $x$. $\sum_{i=1}^{n}$, said "the sum for i from 1 to n": adds the term after it for $i = 1, 2, \dots, n$
- different numbers of entries: no dot product

## Why code uses the matrix form
- algorithms: written $x^\top y$
- either notation: one loop over the entries. $n$ multiplications, $n - 1$ additions. the notation itself saves no work
- code:

```js
// The dot product: one loop, one running sum.
function dot(x, y) {
  let sum = 0;
  for (let i = 0; i < x.length; i++) sum += x[i] * y[i];
  return sum;
}

dot([1, 1], [1, -2]); // -1
```

- gain of the matrix form: many dot products become one matrix product. rows of a data set stacked in a matrix $X$ -> $X\theta$ = predictions for all rows at once, one dot product per row
- libraries run such products in compiled code, many entries per step, far faster than a hand-written loop. name: vectorised code
- $x^\top y$ returns in nearly every later topic

## What makes an inner product
- question behind the definition: which other ways of turning two vectors into a number also give sensible lengths and angles?
- definition: operation taking any two vectors $x$, $y$ of a vector space $V$ (link), giving a real number, written $\langle x, y \rangle$, said "the inner product of x and y". called an inner product when all three conditions hold: bilinear (first two lines), symmetric (third), positive definite (fourth)

$$
\begin{aligned}
\langle \lambda x + \psi z, y \rangle &= \lambda \langle x, y \rangle \\
&\quad + \psi \langle z, y \rangle \\
\langle x, y \rangle &= \langle y, x \rangle \\
\langle x, x \rangle &> 0 \ \text{ if } x \neq 0
\end{aligned}
$$

- $\lambda$, $\psi$, said "lambda", "psi": any real numbers. $x$, $y$, $z$: any vectors of $V$
- bilinear: linear in each of the two places while the other is held fixed. scale a vector -> result scaled the same. a sum splits into a sum. formula shows the first place only. second place follows from it by symmetry
  - dot product: $(1, 1) \cdot (1, -2) = -1$. first vector doubled: $(2, 2) \cdot (1, -2) = -2 = 2 \times (-1)$
- symmetric: order does not matter
  - same word for a matrix: symmetric matrix = square matrix equal to its own transpose, $A^\top = A$. the two uses meet later, in the matrix form
- positive definite: any vector except the zero vector, with itself, gives more than 0
  - zero vector with itself: always 0. from bilinearity: $\langle 0, 0 \rangle = 0 \cdot \langle 0, 0 \rangle = 0$
  - so $\langle x, x \rangle = 0$ only for $x = 0$
- the dot product passes all three. positive definite because $x \cdot x$ = sum of the squares of the entries
- inner product space: a vector space together with a chosen inner product, written $(V, \langle \cdot, \cdot \rangle)$. dots: places of the two vectors

### Products that fail one condition each
- $e_1 = (1, 0)$, $e_2 = (0, 1)$: standard basis vectors of $\mathbb{R}^2$
- each breaks exactly one condition, keeps the other two:
  - $(x_1y_1)^2 + (x_2y_2)^2$: not bilinear. doubling $x$ multiplies it by 4, not 2
  - $x_1y_1 + x_1y_2 + x_2y_2$: not symmetric. $\langle e_1, e_2 \rangle = 1$, $\langle e_2, e_1 \rangle = 0$
  - $x_1y_1 - x_2y_2$: not positive definite. $\langle e_2, e_2 \rangle = -1$
- positive semi-definite: weaker condition, $\langle x, x \rangle \ge 0$ for every $x$, so 0 allowed for a non-zero $x$. not enough for an inner product: a non-zero vector could have length 0
- question for the reader: which are inner products on $\mathbb{R}^2$? (a) $2x_1y_1 + 5x_2y_2$. (b) $x_1y_1 + x_2y_2 + 1$. (c) $x_1y_1$ -> answer, closed aside labelled Answers.:
  - (a) yes. bilinear, symmetric, $2x_1^2 + 5x_2^2 > 0$ unless $x = 0$
  - (b) no. doubling $x$ does not double it, because of the $+ 1$. not bilinear
  - (c) no. $\langle e_2, e_2 \rangle = 0$ with $e_2 \neq 0$. not positive definite, only semi-definite

## The dot product as a shadow. Figure `shadow`
- $x$ not the zero vector. light shining at right angles onto the line through $x$ -> $y$ casts a shadow on that line
- $x^\top y$ = length of $x$ times signed length of the shadow. lengths here: the L2 norm (link)
- sign of the shadow: positive along $x$. negative behind the start of $x$. zero when $y$ is perpendicular to $x$ (angles: link)
- `shadow`, two pairs on one scale:
  - left: $x = (2, 1)$, $y = (1, 2)$. $x^\top y = 4$. length of $x$ $\sqrt5$, about 2.24. shadow $4/\sqrt5$, about 1.79
  - right: $x = (1, 1)$, $y = (1, -2)$. $x^\top y = -1$. length of $x$ $\sqrt2$, about 1.41. shadow $-1/\sqrt2$, about $-0.71$
- projection of $y$ on $x$: the point where the shadow ends, as a vector along the line of $x$. for $x \neq 0$:

$$
\operatorname{proj}_x y = \frac{x^\top y}{x^\top x}\, x
$$

- $\operatorname{proj}_x y$: said "the projection of y on x". fraction = one number, multiplies $x$
- left pair: $x^\top y = 4$, $x^\top x = 5$ -> $\tfrac45 (2, 1) = (1.6, 0.8)$
- why the picture holds: $y = p + r$. $p$: the projection. $r$: the drop, perpendicular to $x$, so $x^\top r = 0$. then $x^\top y = x^\top p + x^\top r = x^\top p$, and $p$ lies on the line of $x$
  - left pair: $r = (1, 2) - (1.6, 0.8) = (-0.6, 1.2)$. $x^\top r = -1.2 + 1.2 = 0$
- later uses of the projection: proof of the Cauchy-Schwarz inequality (link), Gram-Schmidt process (link)

## Demo `shadowmove`: move y and watch its shadow
- place: after the projection
- $x = (2, 1)$ fixed, white. $y$ orange, starts at $(1, 2)$. drag its tip, or tap a point to put it there. moves in halves
- shadow: thick blue. under the plot: $x \cdot y$, length of the shadow, the projection
- to try: a place for $y$ with $x^\top y = 0$, and one with $x^\top y$ negative -> answer, closed aside labelled Answers., after the demo: 0 at $(-1, 2)$ or $(1, -2)$, or any other point where $2y_1 + y_2 = 0$. negative at $(-1, 1)$, value $-1$, or any point where $2y_1 + y_2 < 0$, shadow behind the start of $x$

## Coordinates in another basis. Figure `coordsa`
- needed next: an inner product computed from coordinates in a basis other than the standard one
- reminder (link): coordinates = the multipliers of the basis vectors. standard basis, also called canonical basis:

$$
\begin{bmatrix} 2 \\ 1 \end{bmatrix} = 2 \begin{bmatrix} 1 \\ 0 \end{bmatrix} + 1 \begin{bmatrix} 0 \\ 1 \end{bmatrix}
$$

- 2: the x coordinate. 1: the y coordinate
- ordered basis: a basis with its vectors taken in a fixed order, so first coordinate goes with first vector
- new basis: $b_1 = (1, 1)$, $b_2 = (1, -1)$. a basis of $\mathbb{R}^2$: neither a multiple of the other, so independent, and two independent vectors span $\mathbb{R}^2$
- question for the reader, before the figure: $c_1$, $c_2$ with $(2, 1) = c_1 b_1 + c_2 b_2$? -> the figure answers it
- `coordsa`: match entries: $c_1 + c_2 = 2$, $c_1 - c_2 = 1$. add, $c_2$ cancels: $2c_1 = 3$, $c_1 = \tfrac32$. put back: $c_2 = 2 - \tfrac32 = \tfrac12$. on the plot: $\tfrac32$ of $b_1$, then $\tfrac12$ of $b_2$, reach $(2, 1)$
- coordinate vector: $\hat{x} = (\tfrac32, \tfrac12)$, said "x hat". not the hat of a unit vector: here the hat means coordinates in the chosen basis

## An inner product through a matrix

$$
\langle x, y \rangle = \hat x^\top A \hat y
$$

- $\hat{x}$, $\hat{y}$: coordinate vectors of $x$, $y$ in an ordered basis $b_1, \dots, b_n$ of $V$. $A$: $n \times n$ matrix, symmetric and positive definite
- entries of $A$ = inner products of the basis vectors: $a_{ij} = \langle b_i, b_j \rangle$. $a_{ij}$: entry in row $i$, column $j$
- true for every inner product, in any basis with finitely many vectors. reason: bilinearity. two basis vectors:

$$
\begin{aligned}
\langle x, y \rangle &= \langle \hat x_1 b_1 + \hat x_2 b_2, \\
&\qquad \hat y_1 b_1 + \hat y_2 b_2 \rangle \\
&= \textstyle\sum_{i} \sum_{j} \hat x_i \hat y_j \langle b_i, b_j \rangle \\
&= \hat x^\top A \hat y
\end{aligned}
$$

- two sums: every $i$ with every $j$, so four terms here
- example, dot product in the basis $(1, 1), (1, -1)$: $b_1 \cdot b_1 = 2$, $b_1 \cdot b_2 = 0$, $b_2 \cdot b_2 = 2$ ->

$$
A = \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix} = 2I
$$

- check, $x = (2, 1)$, $\hat{x} = (\tfrac32, \tfrac12)$:

$$
\begin{aligned}
\hat x^\top A \hat x &= 2 \cdot \tfrac94 + 2 \cdot \tfrac14 \\
&= 5 = 2^2 + 1^2
\end{aligned}
$$

- standard basis: $\hat{x} = x$. $e_i \cdot e_j$ = 1 when $i = j$, else 0. so for the dot product $A = I$, the identity matrix, and $\hat{x}^\top A \hat{y} = x^\top y$
- $I$ qualifies: symmetric, and $a^\top I a = a_1^2 + a_2^2 > 0$ for $a \neq 0$
- other way round: basis fixed, any symmetric positive definite $A$ -> $\hat{x}^\top A \hat{y}$ is an inner product. bilinear: matrix products are. symmetric: because $A^\top = A$. positive definite: by the definition for a matrix, next
- a matrix easy to reach for, basis vectors written as columns: $\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$. symmetric. not the matrix with entries $\langle b_i, b_j \rangle$. is it positive definite? tested next. do not give the result away before the figure

## Testing a matrix for positive definite. Figure `pdtest`
- definition: symmetric matrix $A$ called positive definite when $a^\top A a > 0$ for every vector $a$ except the zero vector. for $a = 0$ the value is always 0
- how to test a 2 by 2 matrix: $a = (a_1, a_2)$. multiply out $a^\top A a$. write the result as a sum of squares, if possible
- question for the reader, before the figure: does the matrix of basis vectors pass?
- first step in full for that matrix, two row times column products:

$$
\begin{aligned}
&a^\top A a \\
&= \begin{bmatrix} a_1 & a_2 \end{bmatrix} \begin{bmatrix} a_1 + a_2 \\ a_1 - a_2 \end{bmatrix} \\
&= a_1(a_1 + a_2) + a_2(a_1 - a_2)
\end{aligned}
$$

- `pdtest`: same three steps, two symmetric matrices side by side

| | left, $\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}$ | right, $\begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$ |
| --- | --- | --- |
| multiplied out | $a_1^2 + 2a_1a_2 - a_2^2$ | $2a_1^2 + 2a_1a_2 + 3a_2^2$ |
| using $a_1^2 + 2a_1a_2 + a_2^2 = (a_1 + a_2)^2$ | $(a_1 + a_2)^2 - 2a_2^2$ | $(a_1 + a_2)^2 + a_1^2 + 2a_2^2$ |
| at $a = (0, 1)$ | $1 - 2 = -1$, fails | $1 + 0 + 2 = 3$, and only squares added, passes |

  (table: for the writer. the figure already shows all of it)
- right matrix, how the split goes: one $a_1^2$, the $2a_1a_2$ and one $a_2^2$ make the whole square. left over: $a_1^2 + 2a_2^2$
- result: basis vectors written as columns give no inner product here. correct matrix for the dot product in that basis: $2I$, found above
- to show not positive definite: one non-zero vector with $a^\top A a \le 0$ is enough
- one vector with a positive value: proves nothing. claim is about every non-zero $a$. hence the squares
- shortcut, only for a symmetric $2 \times 2$ matrix: positive definite exactly when top left entry and determinant both positive. determinants: left $-2$, right $5$ with top left entry $2$
- question for the reader: why does the sum of squares in the right column prove the value positive for every non-zero $a$? -> answer, closed aside labelled Answers.: a square is never negative, so the sum is at least 0. it is 0 only when every square is 0. $a_1^2 = 0$ and $2a_2^2 = 0$ need $a_1 = 0$ and $a_2 = 0$. so any non-zero $a$ gives more than 0

## A second basis, and a new inner product. Figures `coordsb`, `through`
- basis $b_1 = (1, 1)$, $b_2 = (0, 1)$. vectors $x = (2, 1)$, $y = (1, 2)$
- `coordsb`: $x = 2b_1 - b_2$ -> $\hat{x} = (2, -1)$. $y = b_1 + b_2$ -> $\hat{y} = (1, 1)$
- $A = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$, passed the test above -> $\hat{x}^\top A \hat{y}$ is an inner product
- question for the reader, before the next figure: its value for this pair? and the matrix of the dot product in this basis, entries $b_i \cdot b_j$? -> the figure answers both
- `through`: same coordinates through two matrices
  - $A\hat{y} = (3, 4)$. $\hat{x}^\top A \hat{y} = 2 \cdot 3 - 1 \cdot 4 = 2$. a new inner product
  - dot product matrix: $b_1 \cdot b_1 = 2$, $b_1 \cdot b_2 = 1$, $b_2 \cdot b_2 = 1$ -> $\begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$. times $\hat{y}$: $(3, 2)$. result $2 \cdot 3 - 1 \cdot 2 = 4$. same as $(2, 1) \cdot (1, 2) = 2 + 2 = 4$
- second matrix: the dot product rewritten in the new basis. $A$: a different inner product on $\mathbb{R}^2$. same pair, different number
- how many inner products on $\mathbb{R}^2$: infinitely many. with the basis fixed, one for each symmetric positive definite $2 \times 2$ matrix
- code, uses `dot()` from above:

```js
// An inner product through a matrix: xHat^T A yHat, using dot() above.
function inner(xHat, A, yHat) {
  const Ay = A.map(row => dot(row, yHat)); // row into column
  return dot(xHat, Ay);
}

inner([2, -1], [[2, 1], [1, 3]], [1, 1]); // 2: the new inner product
inner([2, -1], [[2, 1], [1, 1]], [1, 1]); // 4: the dot product
```

## Length from an inner product. Figure `ellipse`
- every inner product gives a length, the norm it induces:

$$
\|x\| = \sqrt{\langle x, x \rangle}
$$

- square root allowed: $\langle x, x \rangle$ never negative
- dot product -> the L2 norm (link): $\|x\|^2 = x^\top x$. $\|(2, 1)\| = \sqrt{4 + 1} = \sqrt5$
- with $A = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$ and the basis $(1, 1), (0, 1)$: $\hat{x} = (2, -1)$. sum of squares from the test, $a = \hat{x}$: $(2 - 1)^2 + 2^2 + 2 \cdot (-1)^2 = 1 + 4 + 2 = 7$. same vector $(2, 1)$, length $\sqrt7$
- question for the reader: length of $y = (1, 2)$, $\hat{y} = (1, 1)$, under $A$? -> answer, closed aside labelled Answers.: $(1 + 1)^2 + 1^2 + 2 \cdot 1^2 = 7$, so $\sqrt7$. under the dot product $y \cdot y = 5$, so $\sqrt5$
- different inner product -> different lengths -> vectors of length 1 form a different shape
- `ellipse`: here $A$ is used with the standard basis, so $\hat{x} = x$. must be said, differs from the example just before. left: dot product, unit circle. right: $A$, tilted ellipse $2x_1^2 + 2x_1x_2 + 3x_2^2 = 1$, inside the dashed unit circle
  - along the first axis length 1 reached at $1/\sqrt2$, about 0.71. along the second at $1/\sqrt3$, about 0.58
  - why: $(t, 0)$ has squared length $2t^2$. $(0, t)$ has $3t^2$
- this length has all three properties of a norm (link):
  - positive definite: from positive definiteness of the inner product
  - $\|\lambda x\| = |\lambda| \, \|x\|$: from bilinearity, $\langle \lambda x, \lambda x \rangle = \lambda^2 \langle x, x \rangle$, then the root
  - triangle inequality: from the Cauchy-Schwarz inequality (link)

## Symbols
Two columns: symbol, then how to say it and what it means. In the table type `\lVert`, `\rVert` for bars.
| symbol | how to say it, and what it means |
| --- | --- |
| $\hat i$, $\hat j$ | "i hat", "j hat": arrows of length 1 along the axes |
| $x \cdot y$ | "x dot y": the dot product |
| $x^\top y$ | "x transpose y": the dot product, row times column |
| $\sum_{i=1}^{n}$ | "sum for i from 1 to n": add the terms for each $i$ |
| $\langle x, y \rangle$ | "inner product of x and y": any inner product |
| $V$ | "V": a vector space |
| $\lambda$, $\psi$ | "lambda", "psi": any real numbers |
| $(V, \langle \cdot, \cdot \rangle)$ | "V with its inner product": an inner product space |
| $e_1$, $e_2$ | "e one", "e two": the standard basis vectors $(1, 0)$ and $(0, 1)$ |
| $\operatorname{proj}_x y$ | "projection of y on x": where the shadow of $y$ on $x$ ends |
| $b_1$, $b_2$ | "b one", "b two": the vectors of a chosen basis |
| $\hat x$ | "x hat": the coordinates of $x$ in a chosen basis |
| $A$ | "A": the matrix of an inner product |
| $a_{ij}$ | "a i j": the entry $\langle b_i, b_j \rangle$ of $A$ |
| $I$ | "I": the identity matrix, 1 on the diagonal and 0 elsewhere |
| $\lVert x \rVert$ | "norm of x": the length $\sqrt{\langle x, x \rangle}$ |

## To remember
- dot product: matching entries multiplied, then added, $x^\top y = \sum x_i y_i$. same number of entries needed. written $x^\top y$ in code so that many dot products become one fast matrix product
- inner product: bilinear, symmetric, positive definite. dot product = one of infinitely many
- $x^\top y$ = length of $x$ times signed length of the shadow of $y$ on $x$, for $x \neq 0$. end of the shadow = the projection
- in any basis $\langle x, y \rangle = \hat{x}^\top A \hat{y}$ with $a_{ij} = \langle b_i, b_j \rangle$. dot product in the standard basis: $A = I$
- symmetric $A$ positive definite: $a^\top A a > 0$ for every non-zero $a$. one failing vector disproves it. a proof needs every vector, for example through squares
- every inner product gives a norm, $\sqrt{\langle x, x \rangle}$, with its own unit circle

## Test yourself
1. $(3, -1, 2) \cdot (1, 4, 0)$, and the same as a row times a column -> $3 - 4 + 0 = -1$. row $\begin{bmatrix} 3 & -1 & 2 \end{bmatrix}$ times the column with entries 1, 4, 0
2. is $\begin{bmatrix} 3 & 1 \\ 1 & 1 \end{bmatrix}$ positive definite? show with squares -> yes. $3a_1^2 + 2a_1a_2 + a_2^2 = (a_1 + a_2)^2 + 2a_1^2$. 0 only when $a_1 = 0$ and $a_1 + a_2 = 0$, so $a_1 = a_2 = 0$. otherwise positive
3. find the error: "$\begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}$ is symmetric, and $a = (1, 0)$ gives $a^\top A a = 1 > 0$, so it is positive definite" -> one passing vector proves nothing. $a = (1, -1)$ gives $1 - 4 + 1 = -2$. not positive definite. determinant $-3$
4. sketch $x = (1, 1)$, $y = (0, 2)$, draw the shadow of $y$ on $x$. projection and $x^\top y$ from the picture? -> $x^\top y = 2$, $x^\top x = 2$, projection $\tfrac22 (1, 1) = (1, 1)$. shadow length $\sqrt2$, length of $x$ $\sqrt2$, $\sqrt2 \times \sqrt2 = 2$
5. a matrix giving an inner product on $\mathbb{R}^2$ other than the dot product (standard basis), and a pair of vectors with a different value -> for example $\begin{bmatrix} 1 & 0 \\ 0 & 4 \end{bmatrix}$, gives $x_1y_1 + 4x_2y_2$. $x = y = (0, 1)$: 4, dot product 1
6. (link: coordinates) coordinates of $(3, 1)$ in the basis $(1, 1), (1, -1)$, then check $\hat{x}^\top (2I) \hat{x} = 3^2 + 1^2$ -> $c_1 + c_2 = 3$, $c_1 - c_2 = 1$, $\hat{x} = (2, 1)$. $2 \cdot 4 + 2 \cdot 1 = 10 = 9 + 1$
