---
title: "[Draft] The Cauchy-Schwarz inequality, distance and metrics"
date: 2026-11-21
description: "The bound that connects inner products and norms, the distance a norm gives, and the three rules every metric must keep."
---

Two earlier posts built up the tools for measuring vectors. The [inner product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/) $\langle x, y \rangle$ takes two vectors and returns one number. The [norm](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/) $\|x\|$ gives the length of one vector. This post is about the bound that ties them together: the Cauchy-Schwarz inequality. It limits how large an inner product can be, given the lengths of the two vectors. That limit is what makes it possible to define an [angle between any two non-zero vectors](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/) and, from the angle, cosine similarity, a score used to compare documents.

The norm also gives a distance between two vectors. Distance is everywhere in machine learning: [k-means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) groups rows by how far apart they are, [k-nearest neighbours](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) finds the closest stored samples, and later in this post we will use distance to spot two features that carry nearly the same information.

## The inequality

Take $u = (3, 4)$, which has length 5. Among all vectors $v$ that also have length 5, which one makes the inner product $u \cdot v$ largest? Which one makes it most negative?

```figure
cs-four
Four vectors v of length 5 paired with u. The product of the lengths is 25 in every row. The inner product reaches 25 when v points the same way as u (in the top row v lies on top of u), and −25 when v points the opposite way. Its size never passes 25.
```

Turning $v$ changes the inner product. When $v$ points the same way as $u$, the inner product is $25$. When $v$ points the opposite way, it is $-25$. At right angles, it is $0$. In every case, the size of the inner product never passes $25$, the product of the two lengths. It reaches $25$ only when $v$ lies along $u$, the same way or opposite.

This holds in general. For any two vectors $x$ and $y$ of a real [vector space](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/) with an [inner product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/), in any number of dimensions, with the length taken from that same inner product:

$$
\begin{aligned}
&|\langle x, y \rangle| \\
&\quad \le \|x\| \, \|y\|
\end{aligned}
$$

This is the **Cauchy-Schwarz inequality**.

A few things to read carefully here. $\langle x, y \rangle$ is the inner product of $x$ and $y$. For the dot product it is written $x^\top y$, said "x [transpose](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) y", a row times a column. The single bars $|\cdot|$ mean the absolute value: the size of a number without its sign. The double bars $\|\cdot\|$ mean the [norm](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/), the length of a vector. The length used here is the one that comes from the inner product, $\|x\| = \sqrt{\langle x, x \rangle}$. With some other norm it can fail: measured by the largest entry (the $L_\infty$ norm), $x = y = (1, 1)$ has length $1$, but $x^\top x = 2$.

The sign is "less than or equal". Both sides were $25$ in the first and last rows of the figure. The two sides are equal exactly when one vector is a scalar multiple of the other. The zero vector is included: it is $0$ times any vector, and both sides are $0$.

## Idea of the proof

Let $\alpha$ (said "alpha") be any real number. The vector $\alpha v$ is a point on the line through $v$ (assuming $v \neq 0$). The gap $u - \alpha v$ is the arrow from that point to the tip of $u$. Its squared length $\|u - \alpha v\|^2$ is never negative, whatever $\alpha$ is. The whole proof rests on this single fact.

Take the same example, $u = (3, 4)$ and $v = (4, 3)$. We have $\|u\|^2 = 25$, $u^\top v = 24$, and $\|v\|^2 = 25$. The squared gap works out to $25 - 48\alpha + 25\alpha^2$. As a graph in $\alpha$, this is a parabola opening upward.

```figure
cs-proof
Left: three gaps from u to the line of v, at alpha 0.5, 0.96 and 1.3. The shortest gap, at alpha 0.96, meets the line at a right angle. Right: the squared gap plotted against alpha. It starts at 25 when alpha is 0, falls to a low point of 1.96 at alpha 0.96, still above zero, and rises again.
```

Different values of $\alpha$ give different gaps. At $\alpha = 0.5$ the gap is about $2.69$. At $\alpha = 0.96$ it is $1.4$, the shortest, and meets the line at a right angle. At $\alpha = 1.3$ it is about $2.20$. The squared gap at the shortest point is $1.4^2 = 1.96$, still above zero.

The lowest point of a parabola $a\alpha^2 + b\alpha + c$ with $a > 0$ is at $\alpha = -b/(2a)$. Here $a = \|v\|^2$, $b = -2\,u^\top v$, and $c = \|u\|^2$. Because $v \neq 0$, $a$ is positive, so:

$$
\begin{aligned}
\alpha &= \frac{u^\top v}{\|v\|^2} \\
&= \frac{24}{25} = 0.96
\end{aligned}
$$

The plan is to write the squared gap at this lowest point, note that it is still not below zero, and rearrange. The result will be the inequality. We choose the lowest point because any other $\alpha$ also gives a true statement, but a weaker one.

## The proof

This proof uses the dot product, so the inner product is $u^\top v$ and the squared length is $\|u\|^2 = u^\top u$.

**Condition:** $v \neq 0$, because step 3 divides by $\|v\|^2$. If $v = 0$ both sides of the inequality are $0$ and there is nothing to prove.

**Step 1.** A squared length is never negative, for every real $\alpha$:

$$
\|u - \alpha v\|^2 \ge 0
$$

**Step 2.** Write the squared length as a product, then multiply out. The reasons: $\|a\|^2 = a^\top a$; the [transpose](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) of a sum is taken term by term; and $\alpha$ is a number, so $\alpha^\top = \alpha$ and it can be moved to the front.

$$
\begin{aligned}
&\|u - \alpha v\|^2 \\
&= (u - \alpha v)^\top (u - \alpha v) \\
&= (u^\top - \alpha v^\top) \\
&\qquad \cdot (u - \alpha v) \\
&= u^\top u - \alpha\, u^\top v \\
&\quad - \alpha\, v^\top u \\
&\quad + \alpha^2\, v^\top v
\end{aligned}
$$

**Step 3.** Choose the $\alpha$ that gives the lowest point of the parabola. This is allowed because step 1 holds for every $\alpha$, and $v \neq 0$ so we can divide:

$$
\alpha = \frac{u^\top v}{\|v\|^2}
$$

**Step 4.** Substitute this $\alpha$ into the expansion. Use $u^\top u = \|u\|^2$ and $v^\top v = \|v\|^2$:

$$
\begin{aligned}
&\|u\|^2 - \frac{(u^\top v)^2}{\|v\|^2} \\
&\quad - \frac{(u^\top v)(v^\top u)}{\|v\|^2} \\
&\quad + \frac{(u^\top v)^2}{\|v\|^4}\\
&\qquad \cdot \|v\|^2 \ge 0
\end{aligned}
$$

**Step 5.** The last term simplifies: $\|v\|^2$ cancels one power of $\|v\|^2$ in the denominator, leaving $(u^\top v)^2 / \|v\|^2$ with a plus sign. The second term is the same fraction with a minus sign. The two cancel:

$$
\begin{aligned}
&\|u\|^2 \\
&\quad - \frac{(u^\top v)(v^\top u)}{\|v\|^2} \ge 0
\end{aligned}
$$

**Step 6.** Multiply both sides by $\|v\|^2$. It is positive (because $v \neq 0$), so the direction of $\ge$ stays the same:

$$
\begin{aligned}
&\|u\|^2 \|v\|^2 \\
&\quad - (u^\top v)(v^\top u) \ge 0
\end{aligned}
$$

**Step 7.** Write $v^\top u$ as $(u^\top v)^\top$. A number times itself is the square of its size:

$$
\begin{aligned}
&\|u\|^2 \|v\|^2 \\
&\quad - (u^\top v)(u^\top v)^\top \ge 0 \\
&\|u\|^2 \|v\|^2 \\
&\quad - |u^\top v|^2 \ge 0
\end{aligned}
$$

A question for you before reading on: why is it valid to write $v^\top u$ as $(u^\top v)^\top$? And why does $(u^\top v)(u^\top v)^\top$ equal $|u^\top v|^2$?

> **Answers.** The transpose of a product reverses the order: $(ab)^\top = b^\top a^\top$. So $(u^\top v)^\top = v^\top (u^\top)^\top = v^\top u$. And $u^\top v$ is a single number, a $1 \times 1$ matrix, which is its own transpose. So the product is $(u^\top v)^2 = |u^\top v|^2$.

**Step 8.** A difference $a - b \ge 0$ means $b \le a$:

$$
|u^\top v|^2 \le \|u\|^2 \|v\|^2
$$

**Step 9.** Take the square root of both sides. Both sides are zero or positive, so the order is preserved:

$$
|u^\top v| \le \|u\| \, \|v\|
$$

Since $u^\top v = \langle u, v \rangle$ for the dot product, step 9 is the Cauchy-Schwarz inequality.

### A second pair, for you to finish

Take $u = (1, 2)$ and $v = (3, 1)$. The given values are $u^\top v = 5$, $\|v\|^2 = 10$, and so $\alpha = 0.5$. What is the gap $u - 0.5v$ and its squared length? Is that the same as $\|u\|^2 - (u^\top v)^2 / \|v\|^2$? Does the inequality hold?

> **Answers.** The gap is $(1 - 1.5,\ 2 - 0.5)$, which is $(-0.5, 1.5)$. Its squared length is $0.25 + 2.25 = 2.5$. From the formula: $5 - 25/10 = 2.5$. The same. The inequality: $5 \le \sqrt{5}\,\sqrt{10} = \sqrt{50}$, which is about $7.07$. It holds. The gap is at right angles to $v$: $(-0.5)(3) + (1.5)(1) = 0$.

## What the proof used

The proof relied on three facts about $u^\top v$: it multiplies out like a product (step 2), $v^\top u = u^\top v$ (step 7), and $a^\top a = \|a\|^2 \ge 0$, with $0$ only for $a = 0$ (steps 1 and 3). These are exactly the three properties of every [inner product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/): bilinear, symmetric, and positive definite.

That means the same nine steps work with $\langle u, v \rangle$ in place of $u^\top v$. The proof holds for any inner product on a real vector space. For example, an inner product of the form $x^\top A y$ where $A$ is a symmetric [positive definite](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/) matrix.

### What the chosen point is

The gap at $\alpha = \langle u, v \rangle / \|v\|^2$ meets $v$ at a right angle:

$$
\begin{aligned}
&v^\top (u - \alpha v) \\
&= v^\top u - \alpha \|v\|^2 \\
&= u^\top v - u^\top v = 0
\end{aligned}
$$

The second line becomes the third because $\alpha \|v\|^2 = u^\top v$ by the choice of $\alpha$, and $v^\top u = u^\top v$. So $\alpha v$ is the [projection](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/) of $u$ onto $v$: the point on the line of $v$ closest to $u$.

The equality case follows from this. Both sides of the inequality are equal when the shortest gap has length zero. That means the tip of $u$ lies on the line of $v$, so $u = \alpha v$: one vector is a multiple of the other.

### The triangle inequality of the norm follows

One of the three properties of a [norm](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/) is the triangle inequality, $\|a + b\| \le \|a\| + \|b\|$. For any norm that comes from an inner product, the Cauchy-Schwarz inequality proves it:

$$
\begin{aligned}
&\|a + b\|^2 \\
&= \|a\|^2 + 2\langle a, b \rangle \\
&\quad + \|b\|^2 \\
&\le \|a\|^2 + 2\|a\|\,\|b\| \\
&\quad + \|b\|^2 \\
&= (\|a\| + \|b\|)^2
\end{aligned}
$$

The first equality comes from multiplying out, using the bilinear and symmetric properties of the inner product. The $\le$ step uses the fact that $\langle a, b \rangle \le |\langle a, b \rangle| \le \|a\|\,\|b\|$. Then take square roots of both sides; both are zero or positive, so the order is preserved.

This derivation covers only norms that come from an inner product. The L1 norm does not come from an inner product, and its triangle inequality has its own proof.

## Distance between two vectors

Given a norm, the distance between two vectors is the length of their difference:

$$
d(x, y) = \|x - y\|
$$

Here $d(x, y)$, said "d of x, y", is the distance from $x$ to $y$, and $x - y$ is the arrow from the tip of $y$ to the tip of $x$.

```figure
cs-dist
Vectors x and y drawn from the origin, with the segment joining their tips highlighted. That segment has length 5, the distance. The individual lengths 3.16 and 4.12 differ by −0.96, which is not a distance.
```

With $x = (1, 3)$ and $y = (4, -1)$, the difference is $x - y = (-3, 4)$, which has length $5$. That is the distance. The individual lengths are $\|x\| = \sqrt{10} \approx 3.16$ and $\|y\| = \sqrt{17} \approx 4.12$, whose difference is about $-0.96$. Subtracting the norms ignores direction and can even be negative: for $x = (1, 0)$ and $y = (2, 0)$ it gives $1 - 2 = -1$, while the distance $\|x - y\| = 1$.

In an [inner product space](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/) (a [vector space](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/) with a chosen inner product), the norm comes from the inner product, so the distance can be written:

$$
\begin{aligned}
&d(x, y) \\
&= \sqrt{\langle x - y,\, x - y \rangle}
\end{aligned}
$$

With the dot product, this gives ordinary straight-line distance, the Euclidean distance used in machine learning (for example, the distance between two rows in [k-means](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/)). With a different inner product, the same two vectors can be a different distance apart.

For example, take $x = (2, 1)$, $y = (1, 2)$, so $x - y = (1, -1)$. Under the dot product, the distance is $\sqrt{1 + 1} = \sqrt{2}$. Under the [inner product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/) $x^\top A y$ in the standard basis, with

$$
A = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}
$$

the squared length is $2 - 2 + 3 = 3$, so the distance is $\sqrt{3}$.

### Distance as a mapping

A distance function takes two vectors and returns one real number:

$$
d : V \times V \to \mathbb{R}
$$

$V$ is the [vector space](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/). $\mathbb{R}$ is the real numbers. $V \times V$, said "V cross V", is the set of all ordered pairs $(x, y)$ of vectors from $V$. Ordered means that $(x, y)$ and $(y, x)$ are different pairs when $x \neq y$.

This is the same idea as $\mathbb{R}^2$, whose points are ordered pairs of numbers. $V \times V \times V$ would be ordered triples of vectors, and $V^n$ ordered lists of $n$ vectors.

If you are more comfortable in Java, the same shape is a method `double d(Vector x, Vector y)`: two arguments in a fixed order, one number back.

## What makes a distance a metric

Not every function of two vectors deserves to be called a distance. A **metric** is a function that behaves the way distance should. A mapping $d : V \times V \to \mathbb{R}$ is called a metric when all three of the following hold for every $x$, $y$, $z$ in $V$:

$$
\begin{aligned}
&\textbf{1}\ \text{positive definite:} \\
&\quad d(x, y) \ge 0, \text{ and} \\
&\quad d(x, y) = 0 \iff x = y \\
&\textbf{2}\ \text{symmetric:} \\
&\quad d(x, y) = d(y, x) \\
&\textbf{3}\ \text{triangle inequality:} \\
&\quad d(x, y) \\
&\quad\quad \le d(x, z) + d(z, y)
\end{aligned}
$$

The symbol $\iff$ is said "if and only if" and means each side implies the other.

Rule 1 says the distance is never negative. It is zero from a vector to itself, and only then. Two different vectors always have a distance above zero.

Rule 2 says the way there is as long as the way back.

Rule 3 is best seen as a journey. Think of $x$ as home, $y$ as the office, and a friend at $z$ who asks to be picked up. Going from home to the friend and then to the office is never shorter than going straight to the office. This is sometimes called the donkey's law: a donkey walking toward a sheet of paper it wants to eat goes straight to it, because any bend makes the walk longer.

The rule can also be written $d(x, z) \le d(x, y) + d(y, z)$: the same rule with $y$ and $z$ renamed.

Can the detour ever be exactly as long as the straight way?

```figure
cs-tri
Two journeys from home to the office. Top: a friend at (3, 4), off the straight way. The detour is 5 plus 6.40, which is 11.40, longer than the straight way of 8. Bottom: a friend at (3, 0), on the straight way. The detour is 3 plus 5, which equals the straight way of 8.
```

Yes. When the friend sits on the straight path from home to the office, the detour is exactly as long as going direct.

### Why the norm of the difference keeps all three rules

If $\|\cdot\|$ is any [norm](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/), then $d(x, y) = \|x - y\|$ satisfies all three rules. Each rule follows from one property of the norm.

**Rule 1** follows from the positive definiteness of the norm. $\|x - y\| \ge 0$, and it is $0$ only when $x - y = 0$, that is, $x = y$.

**Rule 2** follows from the scaling property: $\|y - x\| = \|{-(x - y)}\|$, which is $|-1|\,\|x - y\| = \|x - y\|$.

**Rule 3** follows from the triangle inequality of the norm, $\|a + b\| \le \|a\| + \|b\|$, with $a = x - z$ and $b = z - y$. Then $a + b = x - y$ and $z$ cancels.

### Candidates that break one rule each

| Candidate | Breaks | Because |
| --- | --- | --- |
| $\lvert x_1 - y_1 \rvert$ on $\mathbb{R}^2$ | rule 1 | $(1,0)$, $(1,5)$ differ but get 0 |
| cycling time, foot to top of a hill | rule 2 | uphill slower than downhill |
| $\lVert x - y \rVert^2$ | rule 3 | on a line, 0 to 2: 4, by way of 1: 2 |

Here $x_1$ and $y_1$ are the first entries of $x$ and $y$. The last row, the squared distance, uses the same squaring as the [squared error of regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/). It is a good loss to minimise, but it is not a metric.

### Metric space

A vector space together with a metric is called a **metric space**, written $(V, d)$. Every inner product space is a metric space, with $d(x, y) = \|x - y\|$ and the norm taken from the inner product.

More generally, a metric can be defined on any set of points (places on a map, nodes in a graph), not only a vector space. Here it is always a vector space.

## Distances between features

A feature of a data set is a column: a vector with one entry per row. Two features from the same data set have the same number of entries, so they live in the same vector space and have a distance.

Consider three features measured at three times. $x$ and $y$ are temperatures in degrees Celsius from two sensors placed side by side, and $z$ is humidity in percent:

| $x$ (degrees C) | $y$ (degrees C) | $z$ (%) |
| --- | --- | --- |
| 20 | 20 | 60 |
| 22 | 23 | 55 |
| 25 | 25 | 40 |

Which two features are closest? What is $d(x, y)$?

```figure
cs-grid
A three-by-three grid of Euclidean distances between the features x, y and z. The x-to-y distance is 1, marked as the closest pair. The diagonal is all zeros. The grid reads the same on both sides of the diagonal.
```

The differences: $x - y = (0, -1, 0)$, so $d(x, y) = 1$. Next, $x - z = (-40, -33, -15)$, so $d(x, z) = \sqrt{2914} \approx 53.98$. And $y - z = (-40, -32, -15)$, so $d(y, z) = \sqrt{2849} \approx 53.38$.

The grid shows every distance. $x$ and $y$ are just $1$ apart, the closest pair. The diagonal is all zeros: each feature has distance $0$ to itself (rule 1 of a metric). The grid reads the same on both sides of the diagonal (rule 2). This kind of grid is sometimes called a similarity matrix, though since its entries are distances, small means alike and $0$ means identical. Distance matrix is a clearer name.

When two features measured in the same units are close, compared with how much each one varies, they carry nearly the same information. One is [redundant](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) and can be dropped. A large distance, though, does not by itself mean the features are unrelated, for two reasons.

First, distance depends on units. The humidity column $z$ is far from $x$ partly because its numbers are larger. Features are usually put on a [common scale](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) before comparing them.

Second, a feature that is a rescaled copy of another carries the same information but can be far away. For instance, doubling the temperatures gives $(40, 44, 50)$, which is $\sqrt{1509} \approx 38.85$ from $x$, the length of $x$ itself. Yet it holds exactly the same information, since you can recover $x$ by halving. The [angle](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/) between the two is $0$, and the angle catches this case.

Here is the grid computed in code, with a double loop over the features:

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

| Symbol | How to say it, and what it means |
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

## What to remember

- Cauchy-Schwarz: $|\langle x, y \rangle| \le \|x\|\,\|y\|$ for every pair of vectors, every inner product, with the length taken from that inner product. Equal exactly when one vector is a multiple of the other.
- The proof: the squared gap $\|u - \alpha v\|^2$ is never negative. Evaluated at its lowest point, $\alpha = \langle u, v \rangle / \|v\|^2$, and simplified. Requires $v \neq 0$. That $\alpha v$ is the projection of $u$ onto $v$.
- $v^\top u = (u^\top v)^\top = u^\top v$: the transpose of a product reverses the order, and a number is its own transpose.
- Distance is the norm of the difference, $d(x, y) = \|x - y\|$. Never the difference of the norms.
- A metric is positive definite, symmetric, and satisfies the triangle inequality. A vector space with a metric is a metric space, $(V, d)$.
- A grid of distances between features measured in the same units: an entry that is small compared with how much the features vary means they carry nearly the same information.

## Test yourself

1. Let $u = (1, 2, 2)$ and $v = (2, 0, 1)$. Check the Cauchy-Schwarz inequality. Then find the $\alpha$ from step 3 and the squared gap $\|u - \alpha v\|^2$.

2. Which of the following are metrics on $\mathbb{R}^2$? For the others, which rule fails?
   (a) $\|x - y\|_1$, the [L1 norm](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/) of the difference.
   (b) $3\|x - y\|$.
   (c) $\|x - y\|^2$.
   (d) $\|x\| + \|y\|$.

3. Find the error: "For $u = (1, 1)$ and $v = (2, 2)$, Cauchy-Schwarz says $u \cdot v$ must be smaller than $\|u\|\,\|v\|$."

4. Sketch, using straight-line distance: three points $x$, $y$, $z$ where $d(x, y) = d(x, z) + d(z, y)$, and three where the inequality is strict.

5. Build the grid of distances for $x = (0,0)$, $y = (3,4)$, $z = (6,8)$. Which rule of a metric holds with equality, and why?

6. Find the [L1 and L2](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/) distance between $(2, 5)$ and $(-1, 1)$.

> **Answers.**
>
> 1. $u \cdot v = 2 + 0 + 2 = 4$. $\|u\| = 3$, $\|v\| = \sqrt{5}$. Check: $4 \le 3\sqrt{5} \approx 6.71$. It holds. $\alpha = 4/5 = 0.8$. The gap is $u - 0.8v = (-0.6,\, 2,\, 1.2)$. Squared length: $0.36 + 4 + 1.44 = 5.8$. Same as $\|u\|^2 - (u \cdot v)^2/\|v\|^2$, which is $9 - 16/5 = 9 - 3.2 = 5.8$.
>
> 2. (a) Yes, L1 is a norm, so the norm of the difference is a metric. (b) Yes: a metric times a positive constant keeps all three rules. (c) No, rule 3 fails. On a line: $d(0,2) = 4$, but via $1$: $d(0,1) + d(1,2) = 1 + 1 = 2$, less than $4$. (d) No, rule 1 fails: $d(x,x) = 2\|x\|$, which is not $0$ when $x \neq 0$.
>
> 3. $u \cdot v = 2 + 2 = 4$. $\|u\|\,\|v\| = \sqrt{2}\,\sqrt{8} = 4$. The two sides are equal. The inequality says "less than or equal", not "less than". Equality holds because $v = 2u$, one vector is a multiple of the other.
>
> 4. Equality: place $z$ anywhere on the straight segment from $x$ to $y$. Strict inequality: place $z$ anywhere off that segment. This is for straight-line (Euclidean) distance. Under L1 distance, a detour along the grid can also give equality: $(0,0)$ to $(1,1)$ by way of $(1,0)$ gives $2 = 1 + 1$.
>
> 5. $d(x, y) = 5$, $d(y, z) = 5$, $d(x, z) = 10$. The diagonal is $0$, and each off-diagonal entry reads the same both ways. The triangle inequality holds with equality: $10 = 5 + 5$, because $y$ lies on the straight line from $x$ to $z$.
>
> 6. The difference is $(3, 4)$. L1 distance: $3 + 4 = 7$. L2 distance: $\sqrt{9 + 16} = 5$.

## Figures

```html figure=cs-four
<svg viewBox="0 0 300 270" role="img" aria-label="Four pairs of vectors, each with lengths 5 and 5, so the lengths multiplied give 25 every time. u is (3, 4) in every row. With v = (3, 4) the inner product is 25; with v = (4, 3) it is 24; with v = (-4, 3) it is 0; with v = (-3, -4) it is -25, size 25. No bar passes 25.">
<style>.cs-four-u { stroke: var(--fg); stroke-width: 1.5; } .cs-four-v { stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 2; } .cs-four-bar { fill: var(--accent); } .cs-four-track { fill: none; stroke: var(--muted); }</style>
<text class="fig-note" x="8" y="14">‖u‖ ‖v‖ = 25 in every row</text>
<path class="fig-line" d="M8 50 H60 M34 24 V76"/>
<path class="cs-four-u" d="M34 50 L47.2 32.4"/>
<path class="cs-four-v" d="M34 50 L47.2 32.4"/>
<text class="fig-note" x="96" y="36">v = (3, 4), same way</text>
<rect class="cs-four-track" x="96" y="44" width="150" height="14"/>
<rect class="cs-four-bar" x="96" y="44" width="150" height="14" data-value="25" data-dim="w"/>
<text class="fig-text" x="252" y="55">25</text>
<path class="fig-line" d="M8 78 H292"/>
<path class="fig-line" d="M8 112 H60 M34 86 V138"/>
<path class="cs-four-u" d="M34 112 L47.2 94.4"/>
<path class="cs-four-v" d="M34 112 L51.6 98.8"/>
<text class="fig-note" x="96" y="98">v = (4, 3), 16 degrees apart</text>
<rect class="cs-four-track" x="96" y="106" width="150" height="14"/>
<rect class="cs-four-bar" x="96" y="106" width="144" height="14" data-value="24" data-dim="w"/>
<text class="fig-text" x="252" y="117">24</text>
<path class="fig-line" d="M8 140 H292"/>
<path class="fig-line" d="M8 174 H60 M34 148 V200"/>
<path class="cs-four-u" d="M34 174 L47.2 156.4"/>
<path class="cs-four-v" d="M34 174 L16.4 160.8"/>
<text class="fig-note" x="52" y="158">u</text><text class="fig-note" x="14" y="158" text-anchor="end">v</text>
<text class="fig-note" x="96" y="160">v = (−4, 3), at right angles</text>
<rect class="cs-four-track" x="96" y="168" width="150" height="14"/>
<text class="fig-text" x="252" y="179">0</text>
<path class="fig-line" d="M8 202 H292"/>
<path class="fig-line" d="M8 236 H60 M34 210 V262"/>
<path class="cs-four-u" d="M34 236 L47.2 218.4"/>
<path class="cs-four-v" d="M34 236 L20.8 253.6"/>
<text class="fig-note" x="96" y="222">v = (−3, −4), opposite ways</text>
<rect class="cs-four-track" x="96" y="230" width="150" height="14"/>
<rect class="cs-four-bar" x="96" y="230" width="150" height="14" data-value="25" data-dim="w"/>
<text class="fig-text" x="252" y="241">−25</text>
</svg>
```

```html figure=cs-proof
<svg viewBox="0 0 300 168" role="img" aria-label="Left: u = (3, 4) and the line through v = (4, 3). Three gaps from the tip of u to points alpha v on the line, for alpha 0.5, 0.96 and 1.3, have lengths 2.69, 1.4 and 2.2. The shortest, at alpha 0.96, meets the line at a right angle. Right: the squared gap, 25 - 48 alpha + 25 alpha squared, as a parabola. Its lowest point is 1.96 at alpha 0.96, above zero.">
<style>.cs-proof-u { stroke: var(--fg); stroke-width: 1.5; } .cs-proof-v { stroke: var(--muted); stroke-width: 1.5; } .cs-proof-gap { stroke: var(--muted); stroke-dasharray: 3 2; } .cs-proof-best { stroke: var(--accent); stroke-width: 2; } .cs-proof-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .cs-proof-pt { fill: var(--accent); } .cs-proof-pto { fill: var(--bg); stroke: var(--muted); }</style>
<path class="fig-line" d="M12 113.4 H141.8 M18.6 120 V12.2"/>
<path class="cs-proof-v" d="M18.6 113.4 L141.8 21"/>
<path class="cs-proof-u" d="M18.6 113.4 L84.6 25.4"/>
<text class="fig-text" x="80.6" y="21.4" text-anchor="end">u</text>
<path class="cs-proof-gap" d="M84.6 25.4 L62.6 80.4"/>
<circle class="cs-proof-pto" cx="62.6" cy="80.4" r="2.5"/>
<path class="cs-proof-best" d="M84.6 25.4 L103.1 50"/>
<circle class="cs-proof-pt" cx="103.1" cy="50" r="2.5"/>
<path class="cs-proof-gap" d="M84.6 25.4 L133 27.6"/>
<circle class="cs-proof-pto" cx="133" cy="27.6" r="2.5"/>
<text class="fig-text" x="88" y="54" text-anchor="middle">1.4</text>
<text class="fig-note" x="152" y="68" text-anchor="end">line of v</text>
<text class="fig-note" x="12" y="150">gaps from u to the line of v</text>
<path class="fig-line" d="M176 14 V120 H292"/>
<path class="cs-proof-curve" d="M176 18.1 L178.9 25.7 L181.8 33.1 L184.7 40.1 L187.6 46.8 L190.5 53.1 L193.4 59.2 L196.3 64.9 L199.2 70.3 L202.1 75.3 L205 80 L207.9 84.4 L210.8 88.5 L213.7 92.3 L216.6 95.7 L219.5 98.8 L222.4 101.6 L225.3 104 L228.2 106.1 L231.1 107.9 L234 109.4 L236.9 110.5 L239.8 111.4 L242.7 111.8 L245.6 112 L248.5 111.8 L251.4 111.4 L254.3 110.5 L257.2 109.4 L260.1 107.9 L263 106.1 L265.9 104 L268.8 101.6 L271.7 98.8 L274.6 95.7 L277.5 92.3 L280.4 88.5 L283.3 84.4 L286.2 80 L289.1 75.3 L292 70.3"/>
<circle class="cs-proof-pto" cx="212.2" cy="90.4" r="3"/>
<circle class="cs-proof-pt" cx="245.6" cy="112" r="3"/>
<circle class="cs-proof-pto" cx="270.2" cy="100.2" r="3"/>
<text class="fig-text" x="245.6" y="98" text-anchor="middle">1.96</text>
<text class="fig-note" x="172" y="22.1" text-anchor="end">25</text>
<text class="fig-note" x="172" y="124" text-anchor="end">0</text>
<text class="fig-note" x="245.6" y="134" text-anchor="middle">0.96</text>
<text class="fig-note" x="292" y="148" text-anchor="end">alpha</text>
<text class="fig-note" x="292" y="22" text-anchor="end">squared gap</text>
</svg>
```

```html figure=cs-dist
<svg viewBox="0 0 300 152" role="img" aria-label="x = (1, 3) and y = (4, -1) drawn from the origin. The segment joining their tips is x minus y, of length 5: the distance. Beside it, the lengths 3.16 and 4.12, whose difference, -0.96, is not a distance.">
<style>.cs-dist-arrow { stroke: var(--fg); stroke-width: 1.5; } .cs-dist-d { stroke: var(--accent); stroke-width: 2; }</style>
<path class="fig-line" d="M20 105.6 H152.6 M33 12 V147.2"/>
<path class="cs-dist-arrow" d="M33 105.6 L59 27.6 M33 105.6 L137 131.6"/>
<path class="cs-dist-d" d="M59 27.6 L137 131.6"/>
<path class="cs-dist-d" d="M55 30.6 L63 24.6"/>
<path class="cs-dist-d" d="M133 134.6 L141 128.6"/>
<text class="fig-text" x="53" y="31.6" text-anchor="end">x</text>
<text class="fig-text" x="143" y="143.6">y</text>
<text class="fig-text" x="106" y="75.6">5</text>
<text class="fig-text" x="190" y="30">‖x − y‖ = 5</text>
<text class="fig-note" x="190" y="58">‖x‖ = 3.16</text>
<text class="fig-note" x="190" y="76">‖y‖ = 4.12</text>
<text class="fig-note" x="190" y="104">‖x‖ − ‖y‖</text>
<text class="fig-note" x="190" y="122">= −0.96</text>
<text class="fig-note" x="190" y="140">not a distance</text>
</svg>
```

```html figure=cs-tri
<svg viewBox="0 0 300 236" role="img" aria-label="Two panels. Top: home x at (0, 0), office y at (8, 0), friend z at (3, 4). The straight way is 8; the detour through z is 5 plus 6.40, which is 11.40. Bottom: z at (3, 0), on the straight way. The detour is 3 plus 5, which is 8, equal to the straight way.">
<style>.cs-tri-straight { stroke: var(--fg); stroke-width: 1.5; } .cs-tri-detour { fill: none; stroke: var(--accent); stroke-width: 2; stroke-dasharray: 5 3; } .cs-tri-pt { fill: var(--fg); }</style>
<path class="cs-tri-straight" d="M46 132 H254"/>
<path class="cs-tri-detour" d="M46 132 L124 28 L254 132"/>
<text class="fig-note" x="79" y="80" text-anchor="end">5</text>
<text class="fig-note" x="195" y="80">6.40</text>
<text class="fig-note" x="150" y="146" text-anchor="middle">8</text>
<text class="fig-text" x="124" y="20" text-anchor="middle">friend z</text>
<circle class="cs-tri-pt" cx="46" cy="132" r="3"/>
<circle class="cs-tri-pt" cx="254" cy="132" r="3"/>
<circle class="cs-tri-pt" cx="124" cy="28" r="3"/>
<text class="fig-note" x="38" y="136" text-anchor="end">x</text>
<text class="fig-note" x="262" y="136">y</text>
<text class="fig-note" x="8" y="164">5 + 6.40 = 11.40, more than 8</text>
<path class="cs-tri-straight" d="M46 196 H254"/>
<path class="cs-tri-detour" d="M46 191 H254"/>
<text class="fig-text" x="124" y="184" text-anchor="middle">z</text>
<text class="fig-note" x="85" y="210" text-anchor="middle">3</text>
<text class="fig-note" x="189" y="210" text-anchor="middle">5</text>
<circle class="cs-tri-pt" cx="46" cy="196" r="3"/>
<circle class="cs-tri-pt" cx="254" cy="196" r="3"/>
<circle class="cs-tri-pt" cx="124" cy="196" r="3"/>
<text class="fig-note" x="38" y="200" text-anchor="end">x</text>
<text class="fig-note" x="262" y="200">y</text>
<text class="fig-note" x="8" y="228">3 + 5 = 8, the same as 8</text>
<path class="fig-line" d="M8 172 H292"/>
</svg>
```

```html figure=cs-grid
<svg viewBox="0 0 300 164" role="img" aria-label="A 3 by 3 grid of distances between the features x, y and z. The diagonal is 0. x to y is 1 both ways and is marked closest. x to z is 53.98 and y to z is 53.38.">
<style>.cs-grid-cell { fill: none; stroke: var(--line); } .cs-grid-near { fill: var(--surface); stroke: var(--accent); stroke-width: 2; }</style>
<text class="fig-text" x="92" y="20" text-anchor="middle">x</text>
<text class="fig-text" x="156" y="20" text-anchor="middle">y</text>
<text class="fig-text" x="220" y="20" text-anchor="middle">z</text>
<text class="fig-text" x="50" y="47" text-anchor="end">x</text>
<rect class="cs-grid-cell" x="60" y="28" width="64" height="30"/>
<text class="fig-note" x="92" y="47" text-anchor="middle">0</text>
<rect class="cs-grid-near" x="124" y="28" width="64" height="30"/>
<text class="fig-text" x="156" y="47" text-anchor="middle">1</text>
<rect class="cs-grid-cell" x="188" y="28" width="64" height="30"/>
<text class="fig-note" x="220" y="47" text-anchor="middle">53.98</text>
<text class="fig-text" x="50" y="77" text-anchor="end">y</text>
<rect class="cs-grid-near" x="60" y="58" width="64" height="30"/>
<text class="fig-text" x="92" y="77" text-anchor="middle">1</text>
<rect class="cs-grid-cell" x="124" y="58" width="64" height="30"/>
<text class="fig-note" x="156" y="77" text-anchor="middle">0</text>
<rect class="cs-grid-cell" x="188" y="58" width="64" height="30"/>
<text class="fig-note" x="220" y="77" text-anchor="middle">53.38</text>
<text class="fig-text" x="50" y="107" text-anchor="end">z</text>
<rect class="cs-grid-cell" x="60" y="88" width="64" height="30"/>
<text class="fig-note" x="92" y="107" text-anchor="middle">53.98</text>
<rect class="cs-grid-cell" x="124" y="88" width="64" height="30"/>
<text class="fig-note" x="156" y="107" text-anchor="middle">53.38</text>
<rect class="cs-grid-cell" x="188" y="88" width="64" height="30"/>
<text class="fig-note" x="220" y="107" text-anchor="middle">0</text>
<text class="fig-note" x="60" y="140">x and y: closest, 1 apart</text>
<text class="fig-note" x="60" y="158">diagonal: each with itself, 0</text>
</svg>
```
