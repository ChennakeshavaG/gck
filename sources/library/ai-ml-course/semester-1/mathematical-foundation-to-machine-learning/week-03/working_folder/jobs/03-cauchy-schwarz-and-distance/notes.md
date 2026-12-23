# Facts for "The Cauchy-Schwarz inequality, distance and metrics"

Fragments on purpose: facts only, no wording to reuse. All numbers exact unless marked "about" or "rounded".

## Links (full addresses, use each once or more)
- norm, its three properties, L1 and L2 norm: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/
- inner product, its three properties, inner product space, projection, length from an inner product, positive definite matrix: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/
- angle between two vectors, cosine similarity: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/
- transpose of a matrix, row times column: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- vector space: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/
- k-means, Euclidean distance between two rows: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/
- k-nearest neighbours: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- redundant feature: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/
- squared error of regression: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/
- feature scaling, columns on a common scale: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/

## What problem this solves
- already there: inner product $\langle x, y \rangle$, one number from two vectors (link). norm $\|x\|$, length of one vector (link)
- Cauchy-Schwarz: the bound that ties them. size of an inner product at most the two lengths multiplied
- what the bound allows: an angle between any two non-zero vectors, and from it cosine similarity, a score used to compare documents (link)
- norm also gives a distance between two vectors
- uses of distance: k-means groups rows by it (link). k-nearest neighbours finds the closest stored samples by it (link). here also: two features that carry nearly the same information

## The inequality. Figure `cs-four`
- $u = (3, 4)$, length 5
- question for the reader, before the figure: among vectors $v$ of length 5, which makes $u \cdot v$ largest? which makes it most negative? -> the figure answers
- `cs-four`: same $u$, four vectors $v$ of length 5. lengths multiplied: $5 \times 5 = 25$ in every row

| $v$ | direction against $u$ | $u \cdot v$ |
| --- | --- | --- |
| $(3, 4)$ | same way, lies on top of $u$ | 25 |
| $(4, 3)$ | about 16 degrees apart | 24 |
| $(-4, 3)$ | right angles | 0 |
| $(-3, -4)$ | opposite way | $-25$ |

  (table: for the writer. the figure already shows all of it)
- turning $v$ changes the inner product. size never passes 25. reaches 25 only along $u$, same way or opposite way
- general: any two vectors $x$, $y$ of a real vector space with an inner product, any number of dimensions, any inner product, length taken from that same inner product:

$$
|\langle x, y \rangle| \le \|x\| \, \|y\|
$$

- name: Cauchy-Schwarz inequality
- $\langle x, y \rangle$: inner product of $x$ and $y$. for the dot product: $x^\top y$, said "x transpose y" (link: transpose)
- single bars: absolute value, size of a number without its sign. double bars: length of a vector
- $\|x\| = \sqrt{\langle x, x \rangle}$ (link). condition matters: with some other norm, such as L1, not the length of this inner product
- sign is "less than or equal": both sides are 25 in the first and last rows
- equal exactly when one vector is a multiple of the other. zero vector included: $0$ times any vector

## Idea of the proof: a gap that is never negative. Figure `cs-proof`
- $\alpha$, said "alpha": any real number. $\alpha v$: a point on the line through $v$ (for $v \neq 0$)
- gap $u - \alpha v$: from that point to the tip of $u$
- squared length of the gap, $\|u - \alpha v\|^2$: never negative, whatever $\alpha$ is. whole proof rests on this
- example $u = (3, 4)$, $v = (4, 3)$: $\|u\|^2 = 25$, $u^\top v = 24$, $\|v\|^2 = 25$. squared gap: $25 - 48\alpha + 25\alpha^2$. as a graph in $\alpha$: a parabola opening upwards
- `cs-proof` left: three gaps from $u$ to the line of $v$. lengths about 2.69 at $\alpha = 0.5$, 1.4 at $\alpha = 0.96$, about 2.20 at $\alpha = 1.3$. shortest: 1.4, meets the line at a right angle
- `cs-proof` right: squared gap for every $\alpha$. 25 at $\alpha = 0$. lowest point 1.96 at $\alpha = 0.96$, above zero. $1.4^2 = 1.96$
- lowest point of any parabola $a\alpha^2 + b\alpha + c$ with $a > 0$: at $\alpha = -b/(2a)$. here $a = \|v\|^2$, $b = -2\,u^\top v$, $c = \|u\|^2$. $a > 0$ because $v \neq 0$:

$$
\alpha = \frac{u^\top v}{\|v\|^2} = \frac{24}{25} = 0.96
$$

- plan: write the squared gap at its lowest point. still not below zero there -> rearranged, this is the inequality
- why the lowest point: other values of $\alpha$ also give true statements, but weaker ones

## The proof, nine steps
- written for the dot product: inner product $u^\top v$, and $\|u\|^2 = u^\top u$
- condition: $v \neq 0$, because step 3 divides by $\|v\|^2$. if $v = 0$: both sides are 0, nothing to prove
- step 1. for every real $\alpha$. reason: a length is never negative

$$
\|u - \alpha v\|^2 \ge 0
$$

- step 2. write the squared length as a product, then multiply out. reasons: $\|a\|^2 = a^\top a$. transpose of a sum, term by term. $\alpha$ is a number, so $\alpha^\top = \alpha$ and it moves to the front

$$
\begin{aligned}
&\|u - \alpha v\|^2 \\
&= (u - \alpha v)^\top (u - \alpha v) \\
&= (u^\top - \alpha v^\top)(u - \alpha v) \\
&= u^\top u - \alpha\, u^\top v \\
&\qquad - \alpha\, v^\top u + \alpha^2\, v^\top v
\end{aligned}
$$

- step 3. choose the lowest point of the parabola. allowed: step 1 holds for every $\alpha$, and $v \neq 0$

$$
\alpha = \frac{u^\top v}{\|v\|^2}
$$

- step 4. put this $\alpha$ in. use $u^\top u = \|u\|^2$, $v^\top v = \|v\|^2$

$$
\begin{aligned}
&\|u\|^2 - \frac{(u^\top v)^2}{\|v\|^2} \\
&\quad - \frac{(u^\top v)(v^\top u)}{\|v\|^2} \\
&\quad + \frac{(u^\top v)^2}{\|v\|^4}\,\|v\|^2 \ge 0
\end{aligned}
$$

- step 5. last term simplifies to $(u^\top v)^2$ over $\|v\|^2$, plus sign. second term is the same with a minus sign. the two cancel

$$
\|u\|^2 - \frac{(u^\top v)(v^\top u)}{\|v\|^2} \ge 0
$$

- step 6. multiply both sides by $\|v\|^2$. positive, so $\ge$ keeps its direction

$$
\begin{aligned}
&\|u\|^2 \|v\|^2 \\
&\quad - (u^\top v)(v^\top u) \ge 0
\end{aligned}
$$

- step 7. write $v^\top u$ as $(u^\top v)^\top$. a number times itself is its size squared

$$
\begin{aligned}
&\|u\|^2 \|v\|^2 \\
&\quad - (u^\top v)(u^\top v)^\top \ge 0 \\
&\|u\|^2 \|v\|^2 - |u^\top v|^2 \ge 0
\end{aligned}
$$

- step 8. $a - b \ge 0$ means $b \le a$

$$
|u^\top v|^2 \le \|u\|^2 \|v\|^2
$$

- step 9. square roots of both sides. both sides are 0 or more, so the order stays

$$
|u^\top v| \le \|u\| \, \|v\|
$$

- $u^\top v = \langle u, v \rangle$ for the dot product -> step 9 is the Cauchy-Schwarz inequality
- question for the reader, about step 7: why may $v^\top u$ be written $(u^\top v)^\top$? why is $(u^\top v)(u^\top v)^\top$ the square of $u^\top v$? -> answer, closed aside labelled Answers.:
  - transpose of a product: transposes in the other order, $(ab)^\top = b^\top a^\top$. so $(u^\top v)^\top = v^\top (u^\top)^\top = v^\top u$
  - $u^\top v$: a single number, a 1 by 1 matrix, its own transpose. product is $(u^\top v)^2 = |u^\top v|^2$

### A second pair, for the reader to finish
- $u = (1, 2)$, $v = (3, 1)$. given: $u^\top v = 5$, $\|v\|^2 = 10$, $\alpha = 0.5$
- question: the gap $u - 0.5v$ and its squared length? same as $\|u\|^2 - (u^\top v)^2 / \|v\|^2$? does the inequality hold? -> answer, closed aside labelled Answers.:
  - gap: $(1 - 1.5,\ 2 - 0.5)$, that is $(-0.5, 1.5)$. squared length $0.25 + 2.25 = 2.5$
  - formula: $5 - 25/10 = 2.5$. same
  - inequality: $5 \le \sqrt5 \, \sqrt{10} = \sqrt{50}$, about 7.07
  - gap at right angles to $v$: $(-0.5)(3) + (1.5)(1) = 0$

## What the proof used
- three facts about $u^\top v$: multiplies out like a product (step 2). $v^\top u = u^\top v$ (step 7). $a^\top a = \|a\|^2 \ge 0$ (step 1)
- the same as the three properties of every inner product (link): bilinear, symmetric, positive definite
- so: same nine steps with $\langle u, v \rangle$ in place of $u^\top v$ -> proof for any inner product on a real vector space. example: $x^\top A y$ with $A$ symmetric and positive definite (link)

### What the chosen $\alpha v$ is
- gap meets $v$ at a right angle, inner product 0:

$$
\begin{aligned}
&v^\top (u - \alpha v) \\
&= v^\top u - \alpha \|v\|^2 \\
&= u^\top v - u^\top v = 0
\end{aligned}
$$

- second line to third: $\alpha \|v\|^2 = u^\top v$ by the choice of $\alpha$, and $v^\top u = u^\top v$
- so $\alpha v$ = projection of $u$ on $v$ (link), the point of the line closest to $u$
- equal case: both sides of the inequality equal when the shortest gap has length 0 -> tip of $u$ on the line -> $u = \alpha v$, one vector a multiple of the other

### Deeper: the triangle inequality of the norm follows
- the third property of a norm, $\|a + b\| \le \|a\| + \|b\|$ (link: norms). for the length from an inner product it comes from Cauchy-Schwarz:

$$
\begin{aligned}
&\|a + b\|^2 \\
&= \|a\|^2 + 2\langle a, b \rangle + \|b\|^2 \\
&\le \|a\|^2 + 2\|a\| \, \|b\| + \|b\|^2 \\
&= (\|a\| + \|b\|)^2
\end{aligned}
$$

- first equality: multiply out, bilinear and symmetric. the $\le$: $\langle a, b \rangle \le |\langle a, b \rangle| \le \|a\| \, \|b\|$. then square roots, both sides 0 or more
- covers only norms that come from an inner product. L1 does not, its triangle inequality has its own proof

## Distance between two vectors. Figure `cs-dist`
- given a norm, distance = length of the difference:

$$
d(x, y) = \|x - y\|
$$

- $d(x, y)$: said "d of x, y", the distance from $x$ to $y$. $x - y$: the arrow from the tip of $y$ to the tip of $x$
- `cs-dist`: $x = (1, 3)$, $y = (4, -1)$. $x - y = (-3, 4)$, length 5. highlighted segment between the tips. $\|x\| = \sqrt{10}$, about 3.16. $\|y\| = \sqrt{17}$, about 4.12. difference of lengths about $-0.96$, not a distance
- difference of the norms $\|x\| - \|y\|$: ignores direction, can be negative. $x = (1, 0)$, $y = (2, 0)$: $1 - 2 = -1$, distance $\|x - y\| = 1$
- inner product space: a vector space with a chosen inner product (link). its norm comes from the inner product, so

$$
\begin{aligned}
&d(x, y) \\
&= \sqrt{\langle x - y, x - y \rangle}
\end{aligned}
$$

- dot product -> ordinary straight-line distance, the Euclidean distance of machine learning (link: k-means)
- another inner product -> the same two vectors can be a different distance apart
  - deeper, example: $x = (2, 1)$, $y = (1, 2)$, $x - y = (1, -1)$. dot product: $\sqrt{1 + 1} = \sqrt2$. inner product $x^\top A y$ in the standard basis with $A = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$ (link: inner products): squared length $2 - 2 + 3 = 3$, distance $\sqrt3$

### Distance as a mapping
- two vectors in, one real number out:

$$
d : V \times V \to \mathbb{R}
$$

- $V$: the vector space (link). $\mathbb{R}$: the real numbers. $V \times V$, said "V cross V": the set of ordered pairs $(x, y)$ of vectors of $V$
- ordered: $(x, y)$ and $(y, x)$ are different pairs when $x \neq y$
- same idea as $\mathbb{R}^2$, whose points are ordered pairs of numbers. $V \times V \times V$: ordered triples of vectors. $V^n$: ordered lists of $n$ vectors
- Java method of the same shape: `double d(Vector x, Vector y)`. two arguments in a fixed order, one number back

## What makes a distance a metric. Figure `cs-tri`
- metric: a function of two vectors that behaves as a distance should
- definition: mapping $d : V \times V \to \mathbb{R}$, called a metric when all three hold for all $x$, $y$, $z$ in $V$:

$$
\begin{aligned}
&\textbf{1}\ \text{positive definite:} \\
&\quad d(x, y) \ge 0, \text{ and} \\
&\quad d(x, y) = 0 \iff x = y \\
&\textbf{2}\ \text{symmetric:} \\
&\quad d(x, y) = d(y, x) \\
&\textbf{3}\ \text{triangle inequality:} \\
&\quad d(x, y) \le d(x, z) + d(z, y)
\end{aligned}
$$

- $\iff$: said "if and only if", each side implies the other
- rule 1: never negative. zero from a vector to itself, and only then. above zero for two different vectors
- rule 2: way there as long as the way back
- rule 3 as a journey: $x$ home, $y$ office, friend at $z$ asks to be picked up. home to friend to office: never shorter than straight to the office
- question for the reader, before the figure: can the detour ever be exactly as long as the straight way? -> the figure answers: yes, when $z$ is on the straight way
- `cs-tri`, straight-line distance:
  - top: home $(0, 0)$, office $(8, 0)$, friend $(3, 4)$. detour $5 + \sqrt{41}$, about $5 + 6.40 = 11.40$. straight way 8
  - bottom: friend at $(3, 0)$, on the straight way. detour $3 + 5 = 8$, the same as the straight way
- other name: the donkey's law. donkey walking to a sheet of paper it wants to eat goes straight to it. any bend makes the walk longer
- also written $d(x, z) \le d(x, y) + d(y, z)$: same rule, $y$ and $z$ renamed

### Why $\|x - y\|$ keeps all three rules
- true for any norm. each rule from one property of the norm (link)
- rule 1: norm positive definite. $\|x - y\| \ge 0$, and 0 only when $x - y = 0$, so $x = y$
- rule 2: $\|y - x\| = \|-(x - y)\|$, which is $|-1| \, \|x - y\| = \|x - y\|$. scaling property of the norm
- rule 3: triangle inequality of the norm, $\|a + b\| \le \|a\| + \|b\|$, with $a = x - z$, $b = z - y$. then $a + b = x - y$, the $z$ cancels

### Candidates that break one rule each

| Candidate | Breaks | Because |
| --- | --- | --- |
| $\lvert x_1 - y_1 \rvert$ on $\mathbb{R}^2$ | rule 1 | $(1, 0)$ and $(1, 5)$ differ but get 0 |
| time to cycle between two places on a hill | rule 2 | uphill slower than downhill |
| $\lVert x - y \rVert^2$ | rule 3 | on a line, 0 to 2 gives 4, by way of 1 gives $1 + 1 = 2$ |

- $x_1$, $y_1$: first entries of $x$, $y$
- last row, squared distance: the same squaring as in the squared error of regression (link). good as a loss to minimise. not a metric

### Metric space
- a vector space together with a metric: metric space, written $(V, d)$
- every inner product space is a metric space, with $d(x, y) = \|x - y\|$ and the norm from the inner product
- deeper: a metric needs no vector space, any set of points will do, such as places on a map. here always a vector space

## Distances between features. Figure `cs-grid`
- feature of a data set: a column, a vector with one entry per row. so two features of one data set have the same number of entries, and a distance
- three features at three times. $x$, $y$: temperatures in °C from two sensors side by side. $z$: humidity in %. one row per reading (three columns only, no column for the reading number):

| $x$ (°C) | $y$ (°C) | $z$ (%) |
| --- | --- | --- |
| 20 | 20 | 60 |
| 22 | 23 | 55 |
| 25 | 25 | 40 |

- question for the reader, before the figure: which two features are closest? what is $d(x, y)$? -> the figure answers
- working: $x - y = (0, -1, 0)$, $d(x, y) = 1$. $x - z = (-40, -33, -15)$, $d(x, z) = \sqrt{2914}$, about 53.98. $y - z = (-40, -32, -15)$, $d(y, z) = \sqrt{2849}$, about 53.38
- `cs-grid`: every distance, 3 by 3. $x$ and $y$ 1 apart, marked closest. diagonal 0: each feature with itself (rule 1). same on both sides of the diagonal (rule 2)
- small distance, measured in the same units: the two features carry nearly the same information. one is redundant and can be dropped (link)
- large distance: no such conclusion, see units and doubling below
- name: such a grid sometimes called a similarity matrix. its entries are distances, so small means alike, 0 means identical. clearer name: distance matrix
- distance depends on units. $z$ far from $x$ partly because the humidity numbers are larger. features usually put on a common scale first (link: feature scaling)
- redundant without being close: same temperatures doubled, $(40, 44, 50)$. distance from $x$: $\sqrt{1509}$, about 38.85, the length of $x$ itself. same information all the same, worked out from $x$ by doubling. angle between the two is 0, and the angle catches this case (link: angles)
- the grid in code, a double loop over the features:

```js
// Each feature is an array: one value per reading.
const features = {
  x: [20, 22, 25],
  y: [20, 23, 25],
  z: [60, 55, 40],
};

// d(a, b) = length of a - b, the Euclidean distance.
function distance(a, b) {
  const sumOfSquares = a.reduce((s, ai, i) => s + (ai - b[i]) ** 2, 0);
  return Math.sqrt(sumOfSquares);
}

// grid[p][q] is the distance from feature p to feature q.
function distanceGrid(features) {
  const grid = {};
  for (const p in features) {
    grid[p] = {};
    for (const q in features) {
      grid[p][q] = distance(features[p], features[q]);
    }
  }
  return grid;
}

distanceGrid(features).x.y; // 1
distanceGrid(features).x.z; // 53.98 (rounded)
```

## Symbols
Two columns: symbol, then how to say it and what it means. In the table type `\lVert`, `\rVert` for double bars, `\lvert`, `\rvert` for single bars.
| symbol | how to say it, and what it means |
| --- | --- |
| $\langle x, y \rangle$ | "inner product of x and y": any inner product. $x^\top y$ for the dot product |
| $x^\top y$ | "x transpose y": the dot product, row times column |
| $\lvert a \rvert$ | "size of a": the absolute value of a number |
| $\lVert x \rVert$ | "norm of x": the length of $x$ |
| $\alpha$ | "alpha": a real number that scales $v$ |
| $d(x, y)$ | "d of x, y": the distance from $x$ to $y$ |
| $V$ | "V": a vector space |
| $\mathbb{R}$ | "R": the real numbers |
| $V \times V$ | "V cross V": all ordered pairs of vectors of $V$ |
| $\iff$ | "if and only if": each side implies the other |
| $(V, d)$ | "V, d": a metric space |

## To remember
- Cauchy-Schwarz: $|\langle x, y \rangle| \le \|x\| \, \|y\|$, every pair of vectors, every inner product, length from that inner product. equal exactly when one vector is a multiple of the other
- proof: squared gap $\|u - \alpha v\|^2$ never negative. taken at its lowest point, $\alpha = \langle u, v \rangle / \|v\|^2$, then simplified. needs $v \neq 0$. $\alpha v$: projection of $u$ on $v$
- $v^\top u = (u^\top v)^\top = u^\top v$: $(ab)^\top = b^\top a^\top$, and a number is its own transpose
- distance = norm of the difference, $d(x, y) = \|x - y\|$. never the difference of the norms
- metric: positive definite, symmetric, triangle inequality. vector space with a metric: metric space, $(V, d)$
- grid of distances between features in the same units: small entry, nearly the same information

## Test yourself
1. $u = (1, 2, 2)$, $v = (2, 0, 1)$: check Cauchy-Schwarz. then the $\alpha$ of step 3 and the squared gap $\|u - \alpha v\|^2$ -> $u \cdot v = 2 + 0 + 2 = 4$. $\|u\| = 3$, $\|v\| = \sqrt5$. $4 \le 3\sqrt5$, about 6.71. $\alpha = 4/5 = 0.8$. gap $(-0.6, 2, 1.2)$, squared length $0.36 + 4 + 1.44 = 5.8$. same as $\|u\|^2 - 16/5 = 9 - 3.2$
2. which are metrics on $\mathbb{R}^2$? for the others, which rule fails? (a) $\|x - y\|_1$, the L1 norm of the difference. (b) $3\|x - y\|$. (c) $\|x - y\|^2$. (d) $\|x\| + \|y\|$ -> (a) yes, L1 is a norm. (b) yes, a metric times a positive number keeps all three rules. (c) no, rule 3, as for 0, 1, 2 on a line. (d) no, rule 1: $d(x, x) = 2\|x\|$, not 0 for $x \neq 0$
3. find the error: "For $u = (1, 1)$ and $v = (2, 2)$, Cauchy-Schwarz says $u \cdot v$ must be smaller than $\|u\| \, \|v\|$." -> $u \cdot v = 4$, $\|u\| \, \|v\| = \sqrt2 \, \sqrt8 = 4$. equal. the inequality says "less than or equal". equality because $v = 2u$
4. sketch, with straight-line distance: three points $x$, $y$, $z$ with $d(x, y) = d(x, z) + d(z, y)$, and three with a strict inequality -> equality: $z$ anywhere on the straight segment from $x$ to $y$. strict: $z$ anywhere off it. condition: straight-line (Euclidean) distance. under L1 a detour along the grid can be equal too: $(0, 0)$ to $(1, 1)$ by way of $(1, 0)$, $2 = 1 + 1$
5. grid of distances for $x = (0, 0)$, $y = (3, 4)$, $z = (6, 8)$. which rule of a metric holds with equality, and why? -> $d(x, y) = 5$, $d(y, z) = 5$, $d(x, z) = 10$. diagonal 0, same on both sides. triangle inequality: $10 = 5 + 5$, because $y$ lies on the straight way from $x$ to $z$
6. (link: norms) L1 and L2 distance between $(2, 5)$ and $(-1, 1)$ -> difference $(3, 4)$. L1: $3 + 4 = 7$. L2: $\sqrt{9 + 16} = 5$
