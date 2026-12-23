---
title: "[Draft] Orthonormal bases and the Gram-Schmidt process"
date: 2026-11-21
description: "An orthonormal basis lets you find coordinates with dot products. The Gram-Schmidt process turns any basis into one, by a matrix method or by projections."
---

## Why some bases are easier than others

The $x$ and $y$ axes have two properties that make them pleasant to work with: they meet at a right angle, and one step along each has length 1. Most bases have neither property. Finding the coordinates of a vector in a general [basis](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/) means solving a system of equations. An **orthonormal basis** is a basis that has both properties, and coordinates in it are plain dot products, one per direction.

The **Gram-Schmidt process** takes any basis and produces an orthonormal basis of the same space. This post works through two ways to do it: a matrix method built on Gauss-Jordan elimination, and a projection method that shows, for two vectors, why the matrix method works.

Where this matters in machine learning: [principal component analysis (PCA)](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/) describes data along new directions, which form an orthonormal basis. Only the most useful directions are kept, and the rest are dropped. An orthonormal basis makes that step easy, because each coordinate depends on its own direction alone.

## Quick reminder: what a basis is

A [basis](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/) of a vector space is a set of vectors that are [linearly independent](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/) and span the space. Every vector in the space can be written as exactly one combination of them. In $\mathbb{R}^2$ there are infinitely many vectors, but all of them are described by two:

$$
(a, b) = a(1, 0) + b(0, 1)
$$

A basis alone does not reduce dimensionality: a general vector of $\mathbb{R}^2$ needs both basis vectors. Reducing dimensionality, as PCA does, means keeping fewer directions than the space has, usually losing some information. An orthonormal basis makes that step easy, because the coordinates separate cleanly.

## Definition of an orthonormal basis

Let $V$ be an $n$-dimensional vector space with an inner product, and let $b_1, \dots, b_n$ be a basis of $V$. This basis is called an **orthonormal basis** (ONB for short) when, for all $i$ and $j$ from 1 to $n$:

$$
\begin{aligned}
\langle b_i, b_j \rangle &= 0
  \quad \text{for } i \neq j \\
\langle b_i, b_i \rangle &= 1
\end{aligned}
$$

The first condition says the vectors are orthogonal: every two different vectors are [perpendicular](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/). The second says they are normalised: each has [length](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/) 1, because $\langle b_i, b_i \rangle = \|b_i\|^2$. The notation $\langle b_i, b_j \rangle$ is read "the [inner product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/) of $b_i$ and $b_j$." Everything below takes place in $\mathbb{R}^n$ with the dot product as the inner product.

Vectors that satisfy both conditions are called [orthonormal](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/). A note on naming: a square matrix whose columns are orthonormal is called an [orthogonal matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/). A basis is a set of vectors, not a matrix, so it is called an ortho**normal** basis.

The figure below shows four pairs of arrows, each with a dashed unit circle. The two on the top are orthonormal bases: the standard one on the left, a turned one on the right. The two on the bottom are not. Bottom left has a right angle but one arrow has length 2. Bottom right has both arrows of length 1 but 45 degrees between them.

```figure
onb
Four pairs of arrows with unit circles. Top row: two orthonormal bases. Bottom row: two pairs that fail one condition each.
```

Which of these three pairs are orthonormal bases of $\mathbb{R}^2$?

- $\{(0, 1),\; (1, 0)\}$
- $\{(0.6, 0.8),\; (0.8, 0.6)\}$
- $\{(0.6, 0.8),\; (-0.8, 0.6)\}$

> **Answers.** The first is an ONB: it is the standard basis written in the other order. The second is not: both vectors have length 1 (since $0.36 + 0.64 = 1$), but their dot product is $0.48 + 0.48 = 0.96$, not 0. The third is an ONB: both have length 1, and the dot product is $-0.48 + 0.48 = 0$.

## Orthonormal vectors are independent for free

To show that a general set of vectors is a basis, you need two things: independence, and spanning. For $n$ orthonormal vectors in an $n$-dimensional space, neither needs a separate check.

Orthogonal vectors, as long as none of them is zero, are always linearly independent. Here is why. Suppose some combination gives the zero vector. Take the inner product of both sides with one of the vectors, $b_i$:

$$
\begin{aligned}
c_1 b_1 + \dots + c_n b_n &= 0 \\
c_1 \langle b_1, b_i \rangle + \dots \quad & \\
{} + c_n \langle b_n, b_i \rangle &= 0 \\
c_i \langle b_i, b_i \rangle &= 0 \\
c_i &= 0
\end{aligned}
$$

Every term with $j \neq i$ vanishes because the vectors are orthogonal. The last step holds because $\langle b_i, b_i \rangle \neq 0$ (the vector is not zero; here it equals 1). The same argument works for each $i$, so all the $c_i$ are 0, which means the vectors are independent.

And $n$ independent vectors in an $n$-dimensional space [always span it](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/). So $n$ orthonormal vectors in an $n$-dimensional space are always a basis. Fewer than $n$ orthonormal vectors are independent, but they do not span.

## How many orthonormal bases are there?

Two questions to think about. Can you name an orthonormal basis of $\mathbb{R}^n$ straight away? And is it the only one?

The first is straightforward: the columns of the [identity matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/) $I_n$. For $\mathbb{R}^3$ these are $(1, 0, 0)$, $(0, 1, 0)$ and $(0, 0, 1)$. Each column has a single 1, so each has length 1. Two different columns never have the 1 in the same position, so their dot product is 0. This is called the **standard** (or **canonical**) [basis](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/), and every $\mathbb{R}^n$ has one, built in the same way.

The second: no, it is not the only one. For $n \ge 2$ there are infinitely many orthonormal bases. (In $\mathbb{R}^1$ there are only two: $\{1\}$ and $\{-1\}$.) Here is another one in $\mathbb{R}^2$, the turned pair in the top right of the figure above:

$$
\tfrac{1}{\sqrt2}(1, 1), \quad
\tfrac{1}{\sqrt2}(1, -1)
$$

The length of each is $\sqrt{\tfrac12 + \tfrac12} = 1$, and their dot product is $\tfrac12 - \tfrac12 = 0$. You can get more orthonormal bases from one you already have: turn it through any angle (in $\mathbb{R}^2$ with a [rotation matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/)), or change the sign of a vector.

Here is one in $\mathbb{R}^3$:

$$
\begin{aligned}
b_1 &= (1, 0, 0) \\
b_2 &= \tfrac{1}{\sqrt2}(0, 1, 1) \\
b_3 &= \tfrac{1}{\sqrt2}(0, 1, -1)
\end{aligned}
$$

The vector $b_1$ is zero in positions two and three, and the other two are zero in position one, so their dot products with $b_1$ are 0. Between themselves: $b_2 \cdot b_3 = \tfrac12(0 + 1 - 1) = 0$. All three have length 1.

### Length 1 alone is not enough

Dividing a vector by its length changes the length, not the direction. So making every vector of length 1 does not make them perpendicular. For example, $(1, 0, 0)$, $\tfrac{1}{\sqrt2}(1, 1, 0)$ and $\tfrac{1}{\sqrt3}(1, 1, 1)$ each have length 1, and they are a basis of $\mathbb{R}^3$, but they are not orthonormal: the dot product of the first and second is $\tfrac{1}{\sqrt2}$, not 0. Making vectors perpendicular is exactly what the Gram-Schmidt process does. Run on this set, in this order, it gives the standard basis.

## Coordinates are dot products

With a general basis, finding the coordinates of a vector means [solving a system of equations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/). With an orthonormal basis the work collapses to a single dot product per coordinate.

Let $q_1, \dots, q_n$ be an orthonormal basis of $\mathbb{R}^n$, and let $x$ be any vector. Then $x = c_1 q_1 + \dots + c_n q_n$ for some coefficients. Take the dot product of both sides with $q_i$. By the same argument as in the independence proof, every term but one vanishes, and $q_i \cdot q_i = 1$, so:

$$
c_i = x \cdot q_i
$$

Here $x$ is the vector, $q_i$ is the $i$-th basis vector, and $c_i$ is the coordinate of $x$ along $q_i$. Its meaning: the signed length of the [shadow](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/) of $x$ on the direction $q_i$. It is negative when the shadow points against $q_i$. This formula fails for a basis that is not orthonormal: the other terms do not vanish, or $q_i \cdot q_i$ is not 1.

**Worked example.** Take $x = (3, 1)$ with the turned basis $q_1 = \tfrac{1}{\sqrt2}(1, 1)$ and $q_2 = \tfrac{1}{\sqrt2}(1, -1)$:

$$
\begin{aligned}
c_1 &= x \cdot q_1
  = \tfrac{4}{\sqrt2} \approx 2.83 \\
c_2 &= x \cdot q_2
  = \tfrac{2}{\sqrt2} \approx 1.41
\end{aligned}
$$

Putting them back as a check:

$$
\begin{aligned}
c_1 q_1 + c_2 q_2
  &= (2, 2) + (1, -1) \\
  &= (3, 1) = x
\end{aligned}
$$

The figure below shows $x = (3, 1)$ in the turned basis. Dashed lines drop from $x$, at right angles, onto the two directions. The feet land at $(2, 2)$, a distance of 2.83 along $q_1$, and at $(1, -1)$, a distance of 1.41 along $q_2$.

```figure
coords
The vector x in the turned basis. Dashed drops at right angles show the two coordinates as distances along each direction.
```

Each coordinate uses one dot product and its own $q_i$ only. Drop one direction and the other coordinates stay as they were. This is what PCA relies on when it keeps some directions and discards the rest.

## Gram-Schmidt: the idea

The **Gram-Schmidt process** (in full, Gram-Schmidt orthogonalization) takes any basis and produces an orthonormal basis of the same space. The order of the input vectors matters: a different order usually gives a different orthonormal basis. For example, starting from $(3, 1)$ and $(2, 2)$ gives $\tfrac{1}{\sqrt{10}}(3, 1)$ and $\tfrac{1}{\sqrt{10}}(-1, 3)$, but starting from $(2, 2)$ and $(3, 1)$ gives $\tfrac{1}{\sqrt2}(1, 1)$ and $\tfrac{1}{\sqrt2}(1, -1)$.

The matrix method starts from [Gauss-Jordan elimination](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/). To find the inverse of an invertible matrix $A$, you place $A$ beside the identity and row-reduce:

$$
[A \mid I]
  \;\longrightarrow\; [I \mid A^{-1}]
$$

Multiply both halves on the left by $A^\top$ (read "A [transpose](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/)," $A$ with its rows written as columns):

$$
\begin{aligned}
A^\top [A \mid I]
  = [A^\top A \mid A^\top]
\end{aligned}
$$

Now apply [row operations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) to this new augmented matrix, but stop early: reduce only until the left side is upper triangular, with ones on the diagonal and zeros below it. Do not go all the way to the identity. The rows of the right side are then orthogonal to each other.

Why this works for any number of vectors requires [row operations written as matrices](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/07-elementary-matrices-and-lu/). For two vectors, the projection form later in this post will make it visible.

## The four steps

1. Put the given basis vectors as the columns of a matrix $A$. With $n$ vectors of $n$ entries, $A$ is $n \times n$.
2. Form the augmented matrix $[A^\top A \mid A^\top]$.
3. Use row operations until the left side is upper triangular, with 1 in each diagonal place and 0 below it. Only two kinds, working downward: multiply a row by a non-zero number, and subtract a multiple of a row from a row **below** it.
4. Read off the rows of the right side: they are an orthogonal basis. Divide each by its length to get the orthonormal basis.

The given vectors must be independent, as they are in every basis. Then no diagonal place is ever 0 when its turn comes, so no row swap is needed.

**Why only downward.** A row swap, or clearing a non-zero entry above the diagonal, in general breaks the result. On the worked example below, clearing the 0.8 above the diagonal with $R_1 - 0.8R_2$ gives right-side rows $(0.5, -0.5)$ and $(-0.25, 0.75)$, whose dot product is $-0.5$, not 0. Those rows are the rows of $A^{-1}$: that is what full Gauss-Jordan computes.

**A common mistake in step 2.** The left side must be $A^\top A$, in that order, and the right side $A^\top$. Using $AA^\top$ instead gives a different matrix in general, and the rows at the end are in general not orthogonal. The two products are equal when $A$ is symmetric, so no harm in that special case. Question 4 of "Test yourself" works through this error.

## Worked example: (3, 1) and (2, 2)

Take the basis $v_1 = (3, 1)$ and $v_2 = (2, 2)$ of $\mathbb{R}^2$.

**Step 1.** Vectors as columns:

$$
A = \begin{bmatrix} 3 & 2 \\ 1 & 2 \end{bmatrix}, \quad
A^\top = \begin{bmatrix} 3 & 1 \\ 2 & 2 \end{bmatrix}
$$

Before reading on, try this: what is the bottom-right entry of $A^\top A$?

Each entry of $A^\top A$ is a row of $A^\top$ times a column of $A$. The figure breaks them out: $3 \cdot 3 + 1 \cdot 1 = 10$, $3 \cdot 2 + 1 \cdot 2 = 8$, $2 \cdot 3 + 2 \cdot 1 = 8$, and $2 \cdot 2 + 2 \cdot 2 = 8$. The bottom-right entry is $4 + 4 = 8$.

```figure
ata
Computing A transpose times A entry by entry. The bottom-right entry is 4 plus 4, not 4 plus 2.
```

Notice that each entry of $A^\top A$ is a dot product of two of the given vectors: $v_1 \cdot v_1 = 10$, $v_1 \cdot v_2 = 8$ (appearing twice), and $v_2 \cdot v_2 = 8$.

**Step 2.** The [augmented matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/):

$$
\left[\begin{array}{cc|cc}
  10 & 8 & 3 & 1 \\
  8 & 8 & 2 & 2
\end{array}\right]
$$

**Step 3.** Three row operations, labelled (a), (b), (c) in the figure. These are operations within step 3, not separate steps.

**(a)** $R_1 \div 10$: the first diagonal entry becomes 1. Row 1 is now $1,\; 0.8 \mid 0.3,\; 0.1$.

**(b)** $R_2 - 8R_1$: clears the 8 below the diagonal. Row 2 becomes $0,\; 1.6 \mid {-0.4},\; 1.2$. The arithmetic: $8 - 8 \times 0.8 = 1.6$, $2 - 8 \times 0.3 = -0.4$, $2 - 8 \times 0.1 = 1.2$.

**(c)** $R_2 \div 1.6$: the second diagonal entry becomes 1. Row 2 becomes $0,\; 1 \mid {-0.25},\; 0.75$.

The figure shows all four panels: start, and the matrix after each operation. The changed row is boxed in each panel.

```figure
gs
The augmented matrix through three operations, reaching upper-triangular form on the left side.
```

**Step 4.** Read the rows of the right block, written as column vectors:

$$
u_1 = \begin{bmatrix} 0.3 \\ 0.1 \end{bmatrix}, \quad
u_2 = \begin{bmatrix} -0.25 \\ 0.75 \end{bmatrix}
$$

Why do rows of a matrix become vectors of the original space? The right side started as $A^\top$, whose rows are $v_1$ and $v_2$. Each operation either scales a row or adds a multiple of one row to another, so every right-side row stays a combination of $v_1$ and $v_2$, a vector of the same space.

Check that they are orthogonal:

$$
\begin{aligned}
u_1 \cdot u_2
  &= 0.3 \times (-0.25) \\
  &\quad + 0.1 \times 0.75 \\
  &= -0.075 + 0.075 = 0
\end{aligned}
$$

Notice that $u_1$ points the same way as $v_1 = (3, 1)$. Why?

> **Answers.** Row 1 was only divided by 10 in operation (a). No other row was ever added to it, so $u_1 = \tfrac{1}{10}(3, 1)$, a shorter copy of $v_1$. The method always keeps the direction of the first vector: row 1 is only divided by $v_1 \cdot v_1$, which is a positive number.

## From orthogonal to orthonormal

The vectors $u_1$ and $u_2$ are orthogonal, but neither has length 1. They form an orthogonal basis, not yet an orthonormal one. The [unit vector](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/) of a non-zero vector is the vector divided by its length.

A simple case first. Take $\mathbf v = \mathbf i + 2\mathbf j$, where $\mathbf i$ and $\mathbf j$ are unit vectors along the axes. Its length is $\|\mathbf v\| = \sqrt{1^2 + 2^2} = \sqrt5$:

$$
\hat{\mathbf v}
  = \frac{\mathbf v}{\|\mathbf v\|}
  = \frac{1}{\sqrt5}(\mathbf i + 2\mathbf j)
$$

The notation $\hat{\mathbf v}$ is read "v hat," the unit vector in the direction of $\mathbf v$. The factor in front is one over the length.

Now normalise $u_1$:

$$
\begin{aligned}
\|u_1\|
  &= \sqrt{0.3^2 + 0.1^2} \\
  &= \sqrt{0.1} \approx 0.316 \\
q_1
  &= \frac{u_1}{\|u_1\|}
  = \frac{1}{\sqrt{10}}
    \begin{bmatrix} 3 \\ 1 \end{bmatrix}
\end{aligned}
$$

And $u_2$:

$$
\begin{aligned}
\|u_2\|
  &= \sqrt{(-0.25)^2 + 0.75^2} \\
  &= \sqrt{0.625} \approx 0.791 \\
q_2
  &= \frac{u_2}{\|u_2\|}
  = \frac{1}{\sqrt{10}}
    \begin{bmatrix} -1 \\ 3 \end{bmatrix}
\end{aligned}
$$

Rounded: $q_1 \approx (0.949, 0.316)$, $q_2 \approx (-0.316, 0.949)$. The factor from $u_1$ to $q_1$ is $1/\sqrt{0.1} = \sqrt{10}$, about 3.16.

**An easy slip.** It is tempting to write $0.3^2 = 0.03$ instead of $0.09$. That gives a length of $\sqrt{0.04} = 0.2$, so the resulting vector is $(1.5, 0.5)$, whose length is $\sqrt{2.5} \approx 1.58$. Always check that each result has length 1.

### For you to finish: (1, 1) and (1, 0)

Take $v_1 = (1, 1)$ and $v_2 = (1, 0)$. Here is the start, and the first operation:

$$
\begin{aligned}
&\left[\begin{array}{cc|cc}
  2 & 1 & 1 & 1 \\
  1 & 1 & 1 & 0
\end{array}\right] \\
&\text{after } R_1 \div 2: \\
&\left[\begin{array}{cc|cc}
  1 & 0.5 & 0.5 & 0.5 \\
  1 & 1 & 1 & 0
\end{array}\right]
\end{aligned}
$$

Clear the 1 below the diagonal, make the second diagonal entry 1, read off $u_1$ and $u_2$, and normalise them.

> **Answers.** $R_2 - R_1$: row 2 becomes $0,\; 0.5 \mid 0.5,\; {-0.5}$. Then $R_2 \div 0.5$: row 2 becomes $0,\; 1 \mid 1,\; {-1}$. The orthogonal vectors are $u_1 = (0.5, 0.5)$ and $u_2 = (1, -1)$. Their dot product is $0.5 - 0.5 = 0$. Their lengths are $\sqrt{0.5}$ and $\sqrt{2}$. The orthonormal basis is $\tfrac{1}{\sqrt2}(1, 1)$ and $\tfrac{1}{\sqrt2}(1, -1)$, the turned basis from the top right of the first figure.

## The same answer by projections

The projection form of Gram-Schmidt is the one found in most textbooks. It also shows, for two vectors, why the matrix method works.

The [projection](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/) of $v_2$ on $v_1$ (with $v_1 \neq 0$) is the shadow of $v_2$ on the line of $v_1$:

$$
\operatorname{proj}_{v_1} v_2
  = \frac{v_1 \cdot v_2}{v_1 \cdot v_1}\, v_1
$$

This is read "the projection of $v_2$ on $v_1$." It is a vector along $v_1$. Subtract the shadow from $v_2$ and what remains, called $w$, is the part of $v_2$ perpendicular to $v_1$.

The figure shows three panels, using the same vectors $v_1 = (3, 1)$ and $v_2 = (2, 2)$.

**Panel 1, shadow.** The fraction $\tfrac{v_1 \cdot v_2}{v_1 \cdot v_1} = \tfrac{8}{10} = 0.8$. The shadow is $0.8 v_1 = (2.4, 0.8)$.

**Panel 2, subtract.** Take the shadow away from $v_2$:

$$
\begin{aligned}
w &= v_2 - 0.8 v_1 \\
  &= (2, 2) - (2.4, 0.8) \\
  &= (-0.4, 1.2)
\end{aligned}
$$

Check the right angle: $3 \times (-0.4) + 1 \times 1.2 = 0$. These are the same numbers as the right side of row 2 after operation (b), $R_2 - 8R_1$.

**Panel 3, normalise.** Divide $v_1$ and $w$ by their lengths. The result is $q_1 \approx (0.95, 0.32)$ and $q_2 \approx (-0.32, 0.95)$, the same as the matrix method.

```figure
proj
The projection form in three panels: shadow, subtract, normalise. Same vectors, same result as the matrix method.
```

### Why the two methods give the same numbers

The 0.8 in row 1 after operation (a) is $\tfrac{8}{10} = \tfrac{v_1 \cdot v_2}{v_1 \cdot v_1}$, the multiple of $v_1$ that makes the shadow.

Operation (b), $R_2 - 8R_1$: the right side of row 2 becomes $v_2 - 0.8 v_1 = (-0.4, 1.2) = w$. (The subtracted $8R_1$ contains $8 \times \tfrac{1}{10} v_1 = 0.8 v_1$.)

Operation (c) only rescales $w$: $w / 1.6 = (-0.25, 0.75) = u_2$.

A deeper detail: 1.6 is the squared length of $w$, since $0.16 + 1.44 = 1.6$.

In short, the matrix method is the projection form carried out inside one augmented matrix.

### More than two vectors

For more than two vectors, the projection form works one vector at a time. From each new vector, subtract its shadows on all the directions already found, then divide by the length. Because each $q$ found so far has length 1, the signed length of the shadow along it is the plain dot product $v \cdot q$, just as for coordinates.

Both methods, applied to the same vectors in the same order, produce the same orthonormal basis, signs included.

### Code

The projection form translates directly to code. The comments number the lines like the three panels of the figure above. The function needs independent input vectors: otherwise the length is 0 (or a tiny rounding error), and the division gives nonsense.

```js
// Gram-Schmidt, projection form. vectors: the given basis, as arrays.
function gramSchmidt(vectors) {
  const dot = (a, b) => a.reduce((s, ai, i) => s + ai * b[i], 0);
  const found = [];                      // the orthonormal vectors so far
  for (const v of vectors) {
    let w = v.slice();
    for (const q of found) {
      const shadow = dot(v, q);          // 1 shadow: q has length 1
      w = w.map((wi, i) => wi - shadow * q[i]);  // 2 subtract
    }
    const len = Math.sqrt(dot(w, w));
    found.push(w.map(wi => wi / len));   // 3 normalise
  }
  return found;
}

gramSchmidt([[3, 1], [2, 2]]);
// [[0.949, 0.316], [-0.316, 0.949]], to three places
```

### Try it live

The demo below shows two vectors $v_1$ and $v_2$ (orange), starting at $(3, 1)$ and $(2, 2)$, and the orthonormal pair $q_1$, $q_2$ (blue) built from them. A dashed circle of radius 1 and a dashed drop from $v_2$ to the line of $v_1$ complete the picture. The numbers appear below the plot.

Drag the handles at the tips of $v_1$ and $v_2$, or tap a point and the nearer tip moves there. The tips move in halves. Watch how $q_1$ always points along $v_1$, and $q_2$ sits at a right angle to it, on the same side of the line of $v_1$ as $v_2$.

Before trying it: what happens if you put $v_2$ on the line through $v_1$?

```js canvas title="Gram-Schmidt on two vectors" size=340x400 hide-code
// Two basis vectors v1 and v2 (orange, the things you move) and the orthonormal
// pair q1, q2 (blue) that Gram-Schmidt makes from them:
// q1 = v1 / |v1|, w = v2 - (v2 . q1) q1, q2 = w / |w|.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MOVE = '#f2a65a', ONE = '#7895d8', OFF = '#4a4e5c';
// The plot: x from -2.6 to 3.8, y from -2.6 to 3.0, one unit = 50 px.
var PL = 10, PR = 330, PT = 10, PB = 290, S = 50;
var OX = PL + 2.6 * S, OY = PT + 3.0 * S;
function X(x) { return OX + x * S; }
function Y(y) { return OY - y * S; }
var v = [[3, 1], [2, 2]];                // the two handles, snapped to 0.5
//
function fmt(n) {
  var r = Math.round(n * 100) / 100;
  if (r === 0) r = 0;
  return (r < 0 ? '−' : '') + String(Math.abs(r));
}
function arrow(x, y, colour, width) {
  var tx = X(x), ty = Y(y), ang = Math.atan2(ty - OY, tx - OX);
  ctx.strokeStyle = colour; ctx.fillStyle = colour; ctx.lineWidth = width;
  ctx.beginPath(); ctx.moveTo(OX, OY); ctx.lineTo(tx, ty); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(tx, ty);
  ctx.lineTo(tx - 10 * Math.cos(ang - 0.4), ty - 10 * Math.sin(ang - 0.4));
  ctx.lineTo(tx - 10 * Math.cos(ang + 0.4), ty - 10 * Math.sin(ang + 0.4));
  ctx.closePath(); ctx.fill();
}
function label(text, x, y, colour) {
  ctx.font = '14px monospace'; ctx.fillStyle = colour; ctx.textAlign = 'left';
  ctx.fillText(text, X(x) + 6, Y(y) - 6);
}
//
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.setLineDash([]);
  // frame, axes and the unit circle
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  ctx.strokeRect(PL + 0.5, PT + 0.5, PR - PL - 1, PB - PT - 1);
  ctx.beginPath(); ctx.moveTo(PL, OY); ctx.lineTo(PR, OY); ctx.moveTo(OX, PT); ctx.lineTo(OX, PB); ctx.stroke();
  ctx.setLineDash([3, 4]);
  ctx.beginPath(); ctx.arc(OX, OY, S, 0, Math.PI * 2); ctx.stroke();
  var a = v[0], b = v[1];
  var la = Math.hypot(a[0], a[1]);
  ctx.font = '14px monospace'; ctx.textAlign = 'left';
  if (la === 0) {
    arrow(b[0], b[1], MOVE, 2);
    ctx.setLineDash([]);
    ctx.fillStyle = TEXT;
    ctx.fillText('v1 is the zero vector:', 16, 318);
    ctx.fillText('not part of a basis', 16, 338);
    handles();
    return;
  }
  var q1 = [a[0] / la, a[1] / la];
  var s = b[0] * q1[0] + b[1] * q1[1];          // shadow of v2 on q1
  var wv = [b[0] - s * q1[0], b[1] - s * q1[1]];  // the part at a right angle
  var lw = Math.hypot(wv[0], wv[1]);
  // the shadow: a dashed drop from v2 to the line of v1
  ctx.strokeStyle = DIM; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(X(b[0]), Y(b[1])); ctx.lineTo(X(s * q1[0]), Y(s * q1[1])); ctx.stroke();
  ctx.setLineDash([]);
  arrow(a[0], a[1], MOVE, 2); label('v1', a[0], a[1], MOVE);
  arrow(b[0], b[1], MOVE, 2); label('v2', b[0], b[1], MOVE);
  arrow(q1[0], q1[1], ONE, 3); label('q1', q1[0], q1[1], ONE);
  ctx.fillStyle = MOVE;
  ctx.fillText('v1 = (' + fmt(a[0]) + ', ' + fmt(a[1]) + ')  v2 = (' + fmt(b[0]) + ', ' + fmt(b[1]) + ')', 16, 314);
  ctx.fillStyle = ONE;
  ctx.fillText('q1 = (' + fmt(q1[0]) + ', ' + fmt(q1[1]) + ')', 16, 336);
  if (lw < 1e-9) {
    ctx.fillStyle = TEXT;
    ctx.fillText('v2 is on the line of v1:', 16, 358);
    ctx.fillText('nothing is left for q2', 16, 378);
  } else {
    var q2 = [wv[0] / lw, wv[1] / lw];
    arrow(q2[0], q2[1], ONE, 3); label('q2', q2[0], q2[1], ONE);
    // a right-angle mark between q1 and q2
    var k = 0.18;
    ctx.strokeStyle = ONE; ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(X(k * q1[0]), Y(k * q1[1]));
    ctx.lineTo(X(k * q1[0] + k * q2[0]), Y(k * q1[1] + k * q2[1]));
    ctx.lineTo(X(k * q2[0]), Y(k * q2[1]));
    ctx.stroke();
    ctx.fillStyle = ONE;
    ctx.fillText('q2 = (' + fmt(q2[0]) + ', ' + fmt(q2[1]) + ')', 16, 358);
    ctx.fillStyle = DIM;
    ctx.fillText('q1·q2 = 0, both of length 1', 16, 380);
  }
  handles();
}
function handles() {
  for (var i = 0; i < 2; i++) {
    ctx.fillStyle = MOVE;
    ctx.beginPath(); ctx.arc(X(v[i][0]), Y(v[i][1]), 7, 0, Math.PI * 2); ctx.fill();
  }
}
//
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches && e.touches.length ? e.touches[0] : (e.changedTouches ? e.changedTouches[0] : e);
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
function snap(n) { return Math.round(n * 2) / 2; }
function inPlot(p) { return p.x >= PL && p.x <= PR && p.y >= PT && p.y <= PB; }
function place(i, p) {
  var x = snap((p.x - OX) / S), y = snap((OY - p.y) / S);
  v[i] = [Math.max(-2.5, Math.min(3.5, x)), Math.max(-2.5, Math.min(2.5, y))];
}
function nearest(p) {
  var best = 0, bd = Infinity;
  for (var i = 0; i < 2; i++) {
    var d = Math.hypot(p.x - X(v[i][0]), p.y - Y(v[i][1]));
    if (d < bd) { bd = d; best = i; }
  }
  return { i: best, d: bd };
}
var dragging = -1, tapStart = null, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var p = getPos(e), n = nearest(p);
  if (n.d < 26) {                         // a handle: 52 units across, over 44 px
    e.preventDefault();
    dragging = n.i;
  } else if (inPlot(p)) {
    tapStart = { x: p.x, y: p.y, t: Date.now() };  // maybe a tap; the page may still scroll
  }
}
function move(e) {
  if (dragging < 0) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  place(dragging, getPos(e));
  draw();
}
function release(e) {
  if (dragging < 0 && tapStart) {
    var p = getPos(e);
    if (Math.hypot(p.x - tapStart.x, p.y - tapStart.y) < 10 && Date.now() - tapStart.t < 500 && inPlot(p)) {
      place(nearest(p).i, p);
      draw();
    }
  }
  dragging = -1; tapStart = null;
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', function (e) { if (Date.now() - lastTouch >= 800) release(e); });
addListener(canvas, 'touchend', release);
addListener(canvas, 'touchcancel', release);
draw();
```

When $v_2$ lies on the line of $v_1$, the shadow of $v_2$ is all of $v_2$. That means $w = 0$, and there is nothing left to make $q_2$ from. This is the case where $v_1$ and $v_2$ are dependent, and they were never a basis. In the matrix method (with $v_1 \neq 0$), the same thing shows up as the second diagonal place being 0 after operation (b): no division can turn 0 into 1.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $\langle b_i, b_j \rangle$ | "inner product of b i and b j": in $\mathbb{R}^n$ here, the dot product |
| $\lVert u \rVert$ | "norm of u": the length of $u$ |
| $\hat{\mathbf v}$ | "v hat": the unit vector along $\mathbf v$ |
| $c_i$ | "c i": the coordinate along the $i$-th basis vector |
| $A^\top$ | "A transpose": $A$ with rows written as columns |
| $I_n$ | "I n": the $n \times n$ identity matrix |
| $v_1$, $v_2$ | "v one," "v two": the given basis |
| $\operatorname{proj}_{v_1} v_2$ | "projection of v 2 on v 1": the shadow of $v_2$ on the line of $v_1$ |
| $w$ | "w": $v_2$ minus its shadow |
| $u_1$, $u_2$ | "u one," "u two": the orthogonal vectors read off the matrix |
| $q_1$, $q_2$ | "q one," "q two": orthonormal vectors |

## What to remember

- An orthonormal basis is a basis whose vectors are perpendicular in pairs and each of length 1. Length 1 alone is not enough.
- $n$ orthonormal vectors in an $n$-dimensional space are always a basis: orthogonal non-zero vectors are independent, and $n$ independent vectors span.
- The columns of $I_n$ are the standard orthonormal basis of $\mathbb{R}^n$. For $n \ge 2$ there are infinitely many others.
- In an orthonormal basis, each coordinate is one dot product: $c_i = x \cdot q_i$.
- Matrix method: put vectors in the columns of $A$, reduce $[A^\top A \mid A^\top]$ working downward only, until the left side is upper triangular. The order is $A^\top A$, not $AA^\top$. Rows of the right side are orthogonal vectors. Divide each by its length to get orthonormal vectors. Check: each result should have length 1.
- Projection form: from each vector, subtract its shadows on the directions already found, then normalise. Same basis as the matrix method.

## Test yourself

**1.** Which of these are orthonormal bases of $\mathbb{R}^2$?

(a) $(0, -1),\; (1, 0)$

(b) $\tfrac{1}{\sqrt5}(1, 2),\; \tfrac{1}{\sqrt5}(2, 1)$

(c) $\tfrac15(3, 4),\; \tfrac15(-4, 3)$

**2.** Let $q_1 = (0.6, 0.8)$ and $q_2 = (-0.8, 0.6)$ be an orthonormal basis. Find the coordinates of $x = (2, 3)$ and check by reconstruction.

**3.** Use the matrix method on $(1, 2)$ and $(3, 1)$ to find an orthonormal basis. Then check $q_2$ with the projection form.

**4.** Find the error: someone runs Gram-Schmidt on $(3, 1)$ and $(2, 2)$ but forms $[AA^\top \mid A^\top]$ instead of $[A^\top A \mid A^\top]$. They reduce the left side to upper-triangular form. Show that the right-side rows are not orthogonal.

**5.** Find the error: "$(1, 0, 0)$, $\tfrac{1}{\sqrt2}(1, 1, 0)$ and $\tfrac{1}{\sqrt3}(1, 1, 1)$ all have length 1, so they are an orthonormal basis of $\mathbb{R}^3$." Then write an orthonormal basis of $\mathbb{R}^3$ other than the standard one.

**6.** Place $q_1$ and $q_2$ from the worked example as the columns of a matrix $Q$. What is $Q^\top Q$? What is [$Q^{-1}$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/)?

> **Answers.** **(1)** (a) Yes. Lengths 1, dot product 0. (b) No. Lengths 1, but the dot product is $\tfrac15(2 + 2) = \tfrac45$. (c) Yes. Lengths $\tfrac15\sqrt{9 + 16} = 1$, dot product $\tfrac{1}{25}(-12 + 12) = 0$.
>
> **(2)** $c_1 = 1.2 + 2.4 = 3.6$. $c_2 = -1.6 + 1.8 = 0.2$. Check: $3.6 q_1 = (2.16, 2.88)$, $0.2 q_2 = (-0.16, 0.12)$, sum $(2, 3)$.
>
> **(3)** $A^\top A$ has rows $5, 5$ and $5, 10$. Start: $5, 5 \mid 1, 2$ over $5, 10 \mid 3, 1$. $R_1 \div 5$: $1, 1 \mid 0.2, 0.4$. $R_2 - 5R_1$: $0, 5 \mid 2, -1$. $R_2 \div 5$: $0, 1 \mid 0.4, -0.2$. So $u_1 = (0.2, 0.4)$ and $u_2 = (0.4, -0.2)$, dot product $0.08 - 0.08 = 0$, both of length $\sqrt{0.2}$. The ONB is $\tfrac{1}{\sqrt5}(1, 2)$ and $\tfrac{1}{\sqrt5}(2, -1)$. Projection check: $\tfrac{v_1 \cdot v_2}{v_1 \cdot v_1} = \tfrac55 = 1$, so $w = (3, 1) - (1, 2) = (2, -1)$, the same direction as $u_2$.
>
> **(4)** $AA^\top$ has rows $13, 7$ and $7, 5$. After $R_1 \div 13$ and $R_2 - 7R_1$, the right-side rows are $\tfrac{1}{13}(3, 1)$ and $\tfrac{1}{13}(5, 19)$. Their dot product is $\tfrac{1}{169}(15 + 19) = \tfrac{34}{169}$, not 0. Scaling row 2 by any non-zero number cannot make it 0.
>
> **(5)** Length 1 is half the definition. The dot product of the first and second vectors is $\tfrac{1}{\sqrt2}$, not 0. One correct ONB of $\mathbb{R}^3$: $(1, 0, 0)$, $\tfrac{1}{\sqrt2}(0, 1, 1)$, $\tfrac{1}{\sqrt2}(0, 1, -1)$.
>
> **(6)** $Q^\top Q = I$: entries are $q_i \cdot q_j$, which give 1 on the diagonal and 0 elsewhere. Because $Q$ is square, [$Q^{-1} = Q^\top$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/), and no inverse computation is needed.

## Figures

```html figure=onb
<svg viewBox="0 0 300 268" role="img" aria-label="Four pairs of arrows, each with a unit circle. Top left: the standard basis, 1 0 and 0 1, an orthonormal basis. Top right: one over root 2 times 1 1 and 1 minus 1, also orthonormal. Bottom left: 2 0 and 0 1 are at right angles but the first has length 2, so not orthonormal. Bottom right: 1 0 and one over root 2 times 1 1 both have length 1 but meet at 45 degrees, so not orthonormal.">
  <style>.onb-vec { fill: none; stroke: var(--fg); stroke-width: 1.5; } .onb-acc { fill: none; stroke: var(--accent); stroke-width: 2; } .onb-ahacc { fill: var(--accent); } .onb-dash { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 3 3; } .onb-axis { fill: none; stroke: var(--line); stroke-width: 1; } .onb-box { fill: var(--surface); stroke: var(--accent); } .onb-circ { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 2 3; }</style>
  <defs><marker id="onb-ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="onb-ah2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="onb-ahacc" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">ONB: standard</text>
  <path class="onb-axis" d="M8 74 H142 M46 26 V124"/>
  <circle class="onb-circ" cx="46" cy="74" r="40"/>
  <path class="onb-dash" d="M53 74 L53 67 L46 67"/>
  <path class="onb-vec" d="M46 74 L86 74" marker-end="url(#onb-ah)"/>
  <path class="onb-vec" d="M46 74 L46 34" marker-end="url(#onb-ah)"/>
  <text class="fig-text" x="158" y="16">ONB: turned</text>
  <path class="onb-axis" d="M158 74 H292 M196 26 V124"/>
  <circle class="onb-circ" cx="196" cy="74" r="40"/>
  <path class="onb-dash" d="M200.9 69.1 L205.9 74 L200.9 78.9"/>
  <path class="onb-vec" d="M196 74 L224.3 45.7" marker-end="url(#onb-ah)"/>
  <path class="onb-vec" d="M196 74 L224.3 102.3" marker-end="url(#onb-ah)"/>
  <text class="fig-text" x="8" y="152">not ONB</text>
  <path class="onb-axis" d="M8 210 H142 M46 162 V260"/>
  <circle class="onb-circ" cx="46" cy="210" r="40"/>
  <path class="onb-dash" d="M53 210 L53 203 L46 203"/>
  <path class="onb-acc" d="M46 210 L126 210" marker-end="url(#onb-ah2)"/>
  <path class="onb-vec" d="M46 210 L46 170" marker-end="url(#onb-ah)"/>
  <text class="fig-text" x="126" y="226" text-anchor="end">length 2</text>
  <text class="fig-text" x="158" y="152">not ONB</text>
  <path class="onb-axis" d="M158 210 H292 M196 162 V260"/>
  <circle class="onb-circ" cx="196" cy="210" r="40"/>
  <path class="onb-vec" d="M196 210 L236 210" marker-end="url(#onb-ah)"/>
  <path class="onb-acc" d="M196 210 L224.3 181.7" marker-end="url(#onb-ah2)"/>
  <path class="onb-acc" d="M214 210 A18 18 0 0 0 208.7 197.3"/>
  <text class="fig-text" x="240" y="200">45°</text>
  <path class="fig-line" d="M8 128 H292"/>
</svg>
```

```html figure=coords
<svg viewBox="0 0 300 184" role="img" aria-label="The point x equals 3 1 and the basis q1 equals one over root 2 times 1 1, q2 equals one over root 2 times 1 minus 1. Dashed lines drop from x at right angles onto the two directions. The feet are at 2 2, which is 2.83 along q1, and at 1 minus 1, which is 1.41 along q2.">
  <style>.coords-vec { fill: none; stroke: var(--fg); stroke-width: 1.5; } .coords-acc { fill: none; stroke: var(--accent); stroke-width: 2; } .coords-ahacc { fill: var(--accent); } .coords-dash { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 3 3; } .coords-axis { fill: none; stroke: var(--line); stroke-width: 1; } .coords-box { fill: var(--surface); stroke: var(--accent); } </style>
  <defs><marker id="coords-ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="coords-ah2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="coords-ahacc" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="coords-axis" d="M8 136 L136 8"/>
  <path class="coords-axis" d="M8 88 L96 176"/>
  <path class="coords-dash" d="M152 72 L112 32 M152 72 L72 152"/>
  <path class="coords-vec" d="M32 112 L152 72" marker-end="url(#coords-ah)"/>
  <path class="coords-acc" d="M32 112 L60.3 83.7" marker-end="url(#coords-ah2)"/>
  <path class="coords-acc" d="M32 112 L60.3 140.3" marker-end="url(#coords-ah2)"/>
  <circle class="coords-box" cx="112" cy="32" r="3"/>
  <circle class="coords-box" cx="72" cy="152" r="3"/>
  <text class="fig-text" x="158" y="76">x = (3, 1)</text>
  <text class="fig-text" x="36.3" y="79.7">q<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="38.3" y="154.3">q<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="106" y="24" text-anchor="end">x·q<tspan dy="3">1</tspan><tspan dy="-3"> = 2.83</tspan></text>
  <text class="fig-note" x="92" y="162">x·q<tspan dy="3">2</tspan><tspan dy="-3"> = 1.41</tspan></text>
</svg>
```

```html figure=ata
<svg viewBox="0 0 300 150" role="img" aria-label="A transpose, rows 3 1 and 2 2, times A, rows 3 2 and 1 2. Each entry of the product is a row of A transpose times a column of A: 3 times 3 plus 1 times 1 is 10, 3 times 2 plus 1 times 2 is 8, 2 times 3 plus 2 times 1 is 8, and 2 times 2 plus 2 times 2 is 8.">
  <style>.ata-vec { fill: none; stroke: var(--fg); stroke-width: 1.5; } .ata-acc { fill: none; stroke: var(--accent); stroke-width: 2; } .ata-ahacc { fill: var(--accent); } .ata-dash { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 3 3; } .ata-axis { fill: none; stroke: var(--line); stroke-width: 1; } .ata-box { fill: var(--surface); stroke: var(--accent); } </style>
  <text class="fig-text" x="8" y="20">A<tspan dy="-4">T</tspan></text>
  <text class="fig-note" x="46" y="18" text-anchor="middle">3</text>
  <text class="fig-note" x="68" y="18" text-anchor="middle">1</text>
  <text class="fig-note" x="46" y="34" text-anchor="middle">2</text>
  <text class="fig-note" x="68" y="34" text-anchor="middle">2</text>
  <path class="fig-line" d="M34 6 h-3 V39 h3 M80 6 h3 V39 h-3"/>
  <text class="fig-text" x="98" y="20">A</text>
  <text class="fig-note" x="126" y="18" text-anchor="middle">3</text>
  <text class="fig-note" x="148" y="18" text-anchor="middle">2</text>
  <text class="fig-note" x="126" y="34" text-anchor="middle">1</text>
  <text class="fig-note" x="148" y="34" text-anchor="middle">2</text>
  <path class="fig-line" d="M114 6 h-3 V39 h3 M160 6 h3 V39 h-3"/>
  <text class="fig-note" x="180" y="20">first A<tspan dy="-4">T</tspan><tspan dy="4">,</tspan></text>
  <text class="fig-note" x="180" y="36">then A</text>
  <path class="fig-line" d="M8 52 H292"/>
  <text class="fig-note" x="8" y="72">row of A<tspan dy="-4">T</tspan><tspan dy="4"> times column of A:</tspan></text>
  <text class="fig-note" x="8" y="92">3·3 + 1·1 = 10</text>
  <text class="fig-note" x="156" y="92">3·2 + 1·2 = 8</text>
  <text class="fig-note" x="8" y="118">2·3 + 2·1 = 8</text>
  <rect class="ata-box" x="150" y="104" width="112" height="20" rx="3" pointer-events="none"/>
  <text class="fig-text" x="156" y="118">2·2 + 2·2 = 8</text>
  <text class="fig-note" x="156" y="142">4 + 4, not 4 + 2</text>
</svg>
```

```html figure=gs
<svg viewBox="0 0 300 288" role="img" aria-label="Four panels of the augmented matrix. Start: 10 8 bar 3 1, and 8 8 bar 2 2. Operation a, R1 divided by 10: row 1 becomes 1 0.8 bar 0.3 0.1. Operation b, R2 minus 8 R1: row 2 becomes 0 1.6 bar minus 0.4 1.2. Operation c, R2 divided by 1.6: row 2 becomes 0 1 bar minus 0.25 0.75. The left side is now upper triangular.">
  <style>.gs-vec { fill: none; stroke: var(--fg); stroke-width: 1.5; } .gs-acc { fill: none; stroke: var(--accent); stroke-width: 2; } .gs-ahacc { fill: var(--accent); } .gs-dash { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 3 3; } .gs-axis { fill: none; stroke: var(--line); stroke-width: 1; } .gs-box { fill: var(--surface); stroke: var(--accent); } </style>
  <text class="fig-text" x="8" y="18">start</text>
  <text class="fig-note" x="5" y="40">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="48" y="40" text-anchor="middle">10</text>
  <text class="fig-note" x="86" y="40" text-anchor="middle">8</text>
  <text class="fig-note" x="140" y="40" text-anchor="middle">3</text>
  <text class="fig-note" x="186" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="5" y="58">R<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="48" y="58" text-anchor="middle">8</text>
  <text class="fig-note" x="86" y="58" text-anchor="middle">8</text>
  <text class="fig-note" x="140" y="58" text-anchor="middle">2</text>
  <text class="fig-note" x="186" y="58" text-anchor="middle">2</text>
  <path class="fig-line" d="M30 26 h-3 V63 h3 M210 26 h3 V63 h-3 M113 26 V63"/>
  <path class="fig-line" d="M8 72 H292"/>
  <text class="fig-text" x="8" y="90">(a)  R<tspan dy="3">1</tspan><tspan dy="-3"> ÷ 10</tspan></text>
  <rect class="gs-box" x="28" y="99" width="184" height="17" rx="3" pointer-events="none"/>
  <text class="fig-note" x="5" y="112">R<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="48" y="112" text-anchor="middle">1</text>
  <text class="fig-text" x="86" y="112" text-anchor="middle">0.8</text>
  <text class="fig-text" x="140" y="112" text-anchor="middle">0.3</text>
  <text class="fig-text" x="186" y="112" text-anchor="middle">0.1</text>
  <text class="fig-note" x="5" y="130">R<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="48" y="130" text-anchor="middle">8</text>
  <text class="fig-note" x="86" y="130" text-anchor="middle">8</text>
  <text class="fig-note" x="140" y="130" text-anchor="middle">2</text>
  <text class="fig-note" x="186" y="130" text-anchor="middle">2</text>
  <path class="fig-line" d="M30 98 h-3 V135 h3 M210 98 h3 V135 h-3 M113 98 V135"/>
  <text class="fig-note" x="222" y="112">1 on the</text>
  <text class="fig-note" x="222" y="130">diagonal</text>
  <path class="fig-line" d="M8 144 H292"/>
  <text class="fig-text" x="8" y="162">(b)  R<tspan dy="3">2</tspan><tspan dy="-3"> − 8R</tspan><tspan dy="3">1</tspan></text>
  <rect class="gs-box" x="28" y="189" width="184" height="17" rx="3" pointer-events="none"/>
  <text class="fig-note" x="5" y="184">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="48" y="184" text-anchor="middle">1</text>
  <text class="fig-note" x="86" y="184" text-anchor="middle">0.8</text>
  <text class="fig-note" x="140" y="184" text-anchor="middle">0.3</text>
  <text class="fig-note" x="186" y="184" text-anchor="middle">0.1</text>
  <text class="fig-note" x="5" y="202">R<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="48" y="202" text-anchor="middle">0</text>
  <text class="fig-text" x="86" y="202" text-anchor="middle">1.6</text>
  <text class="fig-text" x="140" y="202" text-anchor="middle">−0.4</text>
  <text class="fig-text" x="186" y="202" text-anchor="middle">1.2</text>
  <path class="fig-line" d="M30 170 h-3 V207 h3 M210 170 h3 V207 h-3 M113 170 V207"/>
  <text class="fig-note" x="222" y="184">clears</text>
  <text class="fig-note" x="222" y="202">the 8</text>
  <path class="fig-line" d="M8 216 H292"/>
  <text class="fig-text" x="8" y="234">(c)  R<tspan dy="3">2</tspan><tspan dy="-3"> ÷ 1.6</tspan></text>
  <rect class="gs-box" x="28" y="261" width="184" height="17" rx="3" pointer-events="none"/>
  <text class="fig-note" x="5" y="256">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="48" y="256" text-anchor="middle">1</text>
  <text class="fig-note" x="86" y="256" text-anchor="middle">0.8</text>
  <text class="fig-note" x="140" y="256" text-anchor="middle">0.3</text>
  <text class="fig-note" x="186" y="256" text-anchor="middle">0.1</text>
  <text class="fig-note" x="5" y="274">R<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="48" y="274" text-anchor="middle">0</text>
  <text class="fig-text" x="86" y="274" text-anchor="middle">1</text>
  <text class="fig-text" x="140" y="274" text-anchor="middle">−0.25</text>
  <text class="fig-text" x="186" y="274" text-anchor="middle">0.75</text>
  <path class="fig-line" d="M30 242 h-3 V279 h3 M210 242 h3 V279 h-3 M113 242 V279"/>
  <text class="fig-note" x="222" y="256">1 on the</text>
  <text class="fig-note" x="222" y="274">diagonal</text>
</svg>
```

```html figure=proj
<svg viewBox="0 0 300 338" role="img" aria-label="Three panels. Shadow: v2 equals 2 2 casts a shadow on v1 equals 3 1, the vector 0.8 v1 equals 2.4 0.8. Subtract: w equals v2 minus 0.8 v1 equals minus 0.4 1.2, at right angles to v1, the same numbers as row 2 of the matrix after R2 minus 8 R1. Normalise: v1 and w divided by their lengths give q1 equals 3 1 over root 10 and q2 equals minus 1 3 over root 10, both on the unit circle.">
  <style>.proj-vec { fill: none; stroke: var(--fg); stroke-width: 1.5; } .proj-acc { fill: none; stroke: var(--accent); stroke-width: 2; } .proj-ahacc { fill: var(--accent); } .proj-dash { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 3 3; } .proj-axis { fill: none; stroke: var(--line); stroke-width: 1; } .proj-box { fill: var(--surface); stroke: var(--accent); } .proj-circ { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 2 3; }</style>
  <defs><marker id="proj-ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="proj-ah2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="proj-ahacc" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="proj-axis" d="M8 90.2 H150.8 M42 8 V98.7"/>
  <text class="fig-text" x="176" y="20">1  shadow</text>
  <text class="fig-note" x="176" y="40">v<tspan dy="3">1</tspan><tspan dy="-3">·v</tspan><tspan dy="3">2</tspan><tspan dy="-3"> / v</tspan><tspan dy="3">1</tspan><tspan dy="-3">·v</tspan><tspan dy="3">1</tspan></text>
  <text class="fig-note" x="176" y="56">= 8 / 10 = 0.8</text>
  <text class="fig-note" x="176" y="72">shadow 0.8v<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="176" y="88">= (2.4, 0.8)</text>
  <path class="proj-dash" d="M110 22.2 L123.6 63"/>
  <path class="proj-vec" d="M42 90.2 L144 56.2" marker-end="url(#proj-ah)"/>
  <path class="proj-vec" d="M42 90.2 L110 22.2" marker-end="url(#proj-ah)"/>
  <path class="proj-acc" d="M42 90.2 L123.6 63" marker-end="url(#proj-ah2)"/>
  <text class="fig-text" x="142" y="72.2">v<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="116" y="26.2">v<tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M8 104 H292"/>
  <path class="proj-axis" d="M8 194.2 H150.8 M42 112 V202.7"/>
  <text class="fig-text" x="176" y="124">2  subtract</text>
  <text class="fig-note" x="176" y="144">w = v<tspan dy="3">2</tspan><tspan dy="-3"> − 0.8v</tspan><tspan dy="3">1</tspan></text>
  <text class="fig-note" x="176" y="160">= (−0.4, 1.2)</text>
  <text class="fig-text" x="176" y="176">row 2 after</text>
  <text class="fig-text" x="176" y="192">R<tspan dy="3">2</tspan><tspan dy="-3"> − 8R</tspan><tspan dy="3">1</tspan></text>
  <path class="proj-dash" d="M123.6 167 L110 126.2"/>
  <path class="proj-vec" d="M42 194.2 L144 160.2" marker-end="url(#proj-ah)"/>
  <path class="proj-vec" d="M42 194.2 L110 126.2" marker-end="url(#proj-ah)"/>
  <path class="proj-acc" d="M42 194.2 L28.4 153.4" marker-end="url(#proj-ah2)"/>
  <path class="proj-dash" d="M48.6 192 L46.4 185.3 L39.8 187.6"/>
  <text class="fig-text" x="142" y="176.2">v<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="116" y="130.2">v<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="24.4" y="149.4" text-anchor="end">w</text>
  <path class="fig-line" d="M8 208 H292"/>
  <path class="proj-axis" d="M8 298.2 H150.8 M42 216 V306.7"/>
  <text class="fig-text" x="176" y="228">3  normalise</text>
  <text class="fig-note" x="176" y="248">divide by length</text>
  <text class="fig-note" x="176" y="264">q<tspan dy="3">1</tspan><tspan dy="-3"> = (0.95, 0.32)</tspan></text>
  <text class="fig-note" x="176" y="280">q<tspan dy="3">2</tspan><tspan dy="-3"> = (−0.32, 0.95)</tspan></text>
  <circle class="proj-circ" cx="42" cy="298.2" r="34"/>
  <path class="proj-dash" d="M74.3 287.4 L144 264.2"/>
  <path class="proj-acc" d="M42 298.2 L74.3 287.4" marker-end="url(#proj-ah2)"/>
  <path class="proj-acc" d="M42 298.2 L31.2 265.9" marker-end="url(#proj-ah2)"/>
  <path class="proj-dash" d="M48.6 296 L46.4 289.3 L39.8 291.6"/>
  <circle class="proj-box" cx="144" cy="264.2" r="2.5"/>
  <text class="fig-note" x="142" y="280.2">v<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="78.3" y="301.4">q<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="27.2" y="263.9" text-anchor="end">q<tspan dy="3">2</tspan></text>
</svg>
```
