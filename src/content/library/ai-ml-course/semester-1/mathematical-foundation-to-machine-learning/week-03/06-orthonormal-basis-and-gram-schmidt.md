---
title: "[Draft] Orthonormal bases and the Gram-Schmidt process"
date: 2026-11-21
description: "What an orthonormal basis is, why coordinates in one are plain dot products, and how the Gram-Schmidt process turns any basis into one, by the matrix method and by projections."
---

An orthonormal basis is a basis whose vectors are at right angles to each other and each of length 1. Machine learning uses one in principal component analysis (PCA), which describes a data set along new directions that form an orthonormal basis and keeps only the most useful of them (PCA is first named in [Feature engineering: binning and encoding](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/)). The Gram-Schmidt process turns any basis into an orthonormal one. Below it is worked two ways: by a matrix method and by projections.

## What an orthonormal basis is

A basis of a vector space is a set of vectors that is linearly independent and spans the space, so every vector of the space is exactly one combination of them ([Basis, span and dimension](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/)). $\mathbb{R}^2$ holds infinitely many vectors, yet the two vectors $(1, 0)$ and $(0, 1)$ describe every one of them: $(a, b) = a(1, 0) + b(0, 1)$.

A basis does not by itself reduce dimensionality: every vector of $\mathbb{R}^2$ needs both basis vectors. Reducing dimensionality, as PCA does, means keeping fewer directions than the space has and accepting that a little information is lost. An orthonormal basis makes that step easy, for the reason in the section on coordinates below.

An orthonormal basis is a basis as easy to work with as the $x$ and $y$ axes. The axes meet at a right angle, and each step along them has length 1. The figure shows two bases with both properties, and two that fail one each. The dotted circle has radius 1, so an arrow whose tip touches it has length 1.

```figure
onb
Top: two orthonormal bases of the plane, each a pair of unit arrows at a right angle. Bottom: two pairs that are not. On the left the arrows are at a right angle, but one has length 2. On the right both have length 1, but they meet at 45 degrees.
```

**Definition.** Let $V$ be an $n$-dimensional vector space with basis vectors $b_1, b_2, \ldots, b_n$. The basis is an **orthonormal basis** (ONB) when, for all $i$ and $j$, it is (1) orthogonal and (2) normalised:

$$
\begin{aligned}
(1) \quad \langle b_i, b_j \rangle &= 0 \quad \text{for } i \neq j \\
(2) \quad \langle b_i, b_i \rangle &= 1
\end{aligned}
$$

$\langle b_i, b_j \rangle$, said "the inner product of $b_i$ and $b_j$", is the inner product of [post 02](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/); in $\mathbb{R}^n$ it is the dot product. Clause (1) says every two different vectors are perpendicular. Clause (2) says each vector has length 1, since $\langle b_i, b_i \rangle$ is the squared length $\lVert b_i \rVert^2$. Vectors with both properties are orthonormal ([post 05](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/)).

The naming differs between a matrix and a set. A square matrix with orthonormal columns is called an **orthogonal matrix**. A basis is a set of vectors, not a matrix, so a basis with the same property is called an orthonormal basis.

For an orthonormal set the span need not be checked, and independence comes free. Orthogonal vectors that are not zero are always independent: suppose some combination of them is the zero vector, and take the dot product of both sides with one of them, $b_i$.

$$
\begin{aligned}
c_1 b_1 + c_2 b_2 + \dots + c_n b_n &= 0 \\
c_1 \langle b_1, b_i \rangle + \dots + c_n \langle b_n, b_i \rangle &= 0 \\
c_i \langle b_i, b_i \rangle &= 0 \\
c_i &= 0
\end{aligned}
$$

Every term with $j \neq i$ vanishes by clause (1), and $\langle b_i, b_i \rangle \neq 0$ because $b_i \neq 0$ (here it is 1), so each $c_i$ is 0. And $n$ independent vectors in an $n$-dimensional space always span it ([week 2, post 05](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/)). So $n$ orthonormal vectors in an $n$-dimensional space are a basis, with nothing more to check.

Sort these three pairs before opening the answers: $\{(0, 1), (1, 0)\}$, $\{(0.6, 0.8), (0.8, 0.6)\}$ and $\{(0.6, 0.8), (-0.8, 0.6)\}$.

> **Answers.**
>
> The first is an ONB: it is the standard basis written in the other order. The second is not: both vectors have length 1, since $0.36 + 0.64 = 1$, but their dot product is $0.48 + 0.48 = 0.96$, not 0. The third is an ONB: the lengths are 1 and the dot product is $-0.48 + 0.48 = 0$.

## More than one orthonormal basis

Two questions come with the definition: whether an orthonormal basis of $\mathbb{R}^n$ can be named straight away, and whether it is the only one.

The first has a quick answer: the columns of the identity matrix $I_n$. For $\mathbb{R}^3$ they are $(1, 0, 0)$, $(0, 1, 0)$ and $(0, 0, 1)$; each has a single 1, so each has length 1, and two different columns never have their 1 in the same place, so every dot product between them is 0. This is the **standard** or **canonical basis**, and every $\mathbb{R}^n$ has one in the same way.

It is not the only one. In $\mathbb{R}^2$ the top right panel of the figure is a second:

$$
\left\{ \tfrac{1}{\sqrt2}(1, 1),\ \tfrac{1}{\sqrt2}(1, -1) \right\}
$$

Each vector has length $\sqrt{\tfrac12 + \tfrac12} = 1$, and the dot product is $\tfrac12 - \tfrac12 = 0$. Turning the standard basis through any angle gives another, which is what a rotation matrix does ([post 05](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/05-orthogonal-matrices/)), and changing the sign of a vector gives another again. A space has infinitely many orthonormal bases.

In $\mathbb{R}^3$ a second one is

$$
\begin{aligned}
b_1 &= (1, 0, 0) \\
b_2 &= \tfrac{1}{\sqrt2}(0, 1, 1) \\
b_3 &= \tfrac{1}{\sqrt2}(0, 1, -1)
\end{aligned}
$$

The first vector has no part in the second and third places, so its dot product with each of the others is 0, and the last two give $\tfrac12(0 + 1 - 1) = 0$.

Dividing a vector by its length gives it length 1, but it does not turn it. The set $(1, 0, 0)$, $\tfrac{1}{\sqrt2}(1, 1, 0)$, $\tfrac{1}{\sqrt3}(1, 1, 1)$ has three vectors of length 1, and it is a basis, but it is not orthonormal: $(1, 0, 0) \cdot \tfrac{1}{\sqrt2}(1, 1, 0) = \tfrac{1}{\sqrt2}$, which is not 0. Making vectors perpendicular takes the Gram-Schmidt process below; run on this set, it gives back the standard basis.

## Why an orthonormal basis is convenient

In an orthonormal basis, the coordinates of a vector are dot products. In a general basis, finding the coordinates of a vector means solving a system of equations ([week 2, post 05](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/)). With an orthonormal basis $q_1, \ldots, q_n$, write $x = c_1 q_1 + \dots + c_n q_n$ and take the dot product of both sides with $q_i$. As in the proof above, every term but one vanishes:

$$
c_i = x \cdot q_i
$$

Here $x$ is any vector of the space, $q_i$ the $i$-th basis vector, and $c_i$ the coordinate of $x$ along $q_i$: the signed length of the shadow $x$ casts on that direction, negative when the shadow points against $q_i$.

```figure
coords
The vector x = (3, 1) in the turned basis q1, q2. Each coordinate is the dot product of x with one basis vector: the distance along that direction to the foot of the dashed drop.
```

With $x = (3, 1)$, $q_1 = \tfrac{1}{\sqrt2}(1, 1)$ and $q_2 = \tfrac{1}{\sqrt2}(1, -1)$:

$$
\begin{aligned}
c_1 &= x \cdot q_1 = \tfrac{4}{\sqrt2} \approx 2.83 \\
c_2 &= x \cdot q_2 = \tfrac{2}{\sqrt2} \approx 1.41 \\
x &= c_1 q_1 + c_2 q_2 \\
&= (2, 2) + (1, -1) = (3, 1)
\end{aligned}
$$

The last two lines check the answer. Each coordinate needs one dot product, and dropping one direction leaves the other coordinates as they were. PCA relies on this when it keeps only some of the directions.

## Gram-Schmidt: the idea

The **Gram-Schmidt process** (in full, Gram-Schmidt orthogonalization) turns any basis into an orthonormal basis of the same space. The matrix method below comes from Gauss-Jordan elimination, which finds an inverse by row reducing $A$ beside the identity until the left side is $I$ ([Finding the inverse: the Gauss-Jordan method](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/)):

$$
[A \mid I] \;\longrightarrow\; [I \mid A^{-1}]
$$

Multiplying both halves of $[A \mid I]$ on the left by $A^\top$, the transpose of $A$ (its rows written as columns), gives a new augmented matrix:

$$
A^\top [A \mid I] = [A^\top A \mid A^\top]
$$

[Row operations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) on this augmented matrix go on until the left side is upper triangular with ones on its diagonal, and zeros below it. At that point the rows of the right side are orthogonal to each other. Why that happens needs row operations written as matrices, and is shown in [post 07](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/07-elementary-matrices-and-lu/).

## The four steps

1. Put the vectors of the given basis into the columns of a matrix $A$. With $n$ vectors of $n$ entries each, $A$ is square, $n \times n$.
2. Form the augmented matrix $[A^\top A \mid A^\top]$.
3. Apply row operations until the left side is upper triangular, with 1 in each diagonal place and 0 below it.
4. The rows of the right side are now orthogonal: they form an orthogonal basis. Divide each by its length to get the orthonormal basis.

Step 2 is where the method usually goes wrong. The left side is $A^\top A$, in that order, and the right side is $A^\top$. $AA^\top$ is a different matrix, and with it the rows at the end are in general not orthogonal (question 4 of Test yourself works this through).

## A worked example: (3, 1) and (2, 2)

Take the basis $v_1 = (3, 1)$, $v_2 = (2, 2)$ of $\mathbb{R}^2$. Step 1 puts them in the columns of $A$:

$$
A = \begin{bmatrix} 3 & 2 \\ 1 & 2 \end{bmatrix}, \qquad
A^\top = \begin{bmatrix} 3 & 1 \\ 2 & 2 \end{bmatrix}
$$

For step 2, work out the bottom right entry of $A^\top A$ before looking at the figure.

```figure
ata
A transpose times A, one entry at a time: a row of A transpose times a column of A.
```

Each entry of $A^\top A$ is the dot product of two of the given vectors: the top left is $v_1 \cdot v_1 = 10$, the corners off the diagonal are $v_1 \cdot v_2 = 8$, and the bottom right is $v_2 \cdot v_2 = 8$. Step 3 reduces the left side in three row operations, (a) to (c), each written above its panel; the changed row is boxed.

```figure
gs
The matrix method on the augmented matrix. Operation (a) makes the first diagonal entry 1, (b) clears the 8 below it, and (c) makes the second diagonal entry 1. The left side is then upper triangular.
```

Step 4 reads the right side: each row of the right block is a new vector, written as a column vector.

$$
u_1 = \begin{bmatrix} 0.3 \\ 0.1 \end{bmatrix}, \qquad
u_2 = \begin{bmatrix} -0.25 \\ 0.75 \end{bmatrix}
$$

Rows become vectors because the right side started as $A^\top$, whose rows are the given vectors $v_1$ and $v_2$. Each row operation scales a row or adds a multiple of one row to another, so every row of the right side stays a combination of $v_1$ and $v_2$, a vector of the same space. The dot product confirms they are orthogonal:

$$
\begin{aligned}
u_1 \cdot u_2 &= 0.3 \times (-0.25) \\
&\quad + 0.1 \times 0.75 \\
&= -0.075 + 0.075 = 0
\end{aligned}
$$

One question on step 4: $u_1$ points the same way as $v_1 = (3, 1)$. Why?

> **Answers.**
>
> The first row was only divided by 10 (operation (a)); no other row was ever added to it. So $u_1 = \tfrac{1}{10}(3, 1)$, a shorter copy of $v_1$. The method always keeps the direction of the first vector.

## From orthogonal to orthonormal

$u_1$ and $u_2$ are orthogonal, but neither has length 1, so they are an orthogonal basis and not yet an orthonormal one. The unit vector of any vector is the vector divided by its length. For $\mathbf v = \mathbf i + 2\mathbf j$, where $\mathbf i$ and $\mathbf j$ are the unit vectors along the axes, the length is $\|\mathbf v\| = \sqrt{1^2 + 2^2} = \sqrt5$, so the unit vector is

$$
\hat{\mathbf v} = \frac{\mathbf v}{\|\mathbf v\|} = \frac{1}{\sqrt5}(\mathbf i + 2\mathbf j)
$$

$\hat{\mathbf v}$, said "v hat", is the unit vector in the direction of $\mathbf v$; the factor in front is one over the length. The same for $u_1$ and $u_2$:

$$
\begin{aligned}
\lVert u_1 \rVert &= \sqrt{0.3^2 + 0.1^2} \\
&= \sqrt{0.1} \approx 0.316 \\
q_1 &= \frac{u_1}{\lVert u_1 \rVert} = \frac{1}{\sqrt{10}} \begin{bmatrix} 3 \\ 1 \end{bmatrix}
\end{aligned}
$$

$$
\begin{aligned}
\lVert u_2 \rVert &= \sqrt{(-0.25)^2 + 0.75^2} \\
&= \sqrt{0.625} \approx 0.791 \\
q_2 &= \frac{u_2}{\lVert u_2 \rVert} = \frac{1}{\sqrt{10}} \begin{bmatrix} -1 \\ 3 \end{bmatrix}
\end{aligned}
$$

So the orthonormal basis is $q_1 \approx (0.949, 0.316)$, $q_2 \approx (-0.316, 0.949)$. The factor that turns $u_1$ into $q_1$ is $1/\sqrt{0.1} = \sqrt{10} \approx 3.16$. A slip here is easy to make: $0.3^2$ is $0.09$, and taking it as $0.03$ gives a length of 0.2 and the vector $(1.5, 0.5)$, whose length is $\sqrt{2.5} \approx 1.58$. Checking that each result has length 1 catches it.

Now one for you to finish. Run the method on $v_1 = (1, 1)$ and $v_2 = (1, 0)$. The start and the first row operation are done:

$$
\begin{aligned}
&\left[\begin{array}{cc|cc} 2 & 1 & 1 & 1 \\ 1 & 1 & 1 & 0 \end{array}\right] \\
\xrightarrow{R_1 \div 2} \; &\left[\begin{array}{cc|cc} 1 & 0.5 & 0.5 & 0.5 \\ 1 & 1 & 1 & 0 \end{array}\right]
\end{aligned}
$$

Clear the 1 below the diagonal, make the second diagonal entry 1, read off $u_1$ and $u_2$, and normalise.

> **Answers.**
>
> $R_2 - R_1$ gives the row $0, 0.5 \mid 0.5, -0.5$, and $R_2 \div 0.5$ gives $0, 1 \mid 1, -1$. So $u_1 = (0.5, 0.5)$ and $u_2 = (1, -1)$, with $u_1 \cdot u_2 = 0.5 - 0.5 = 0$. Their lengths are $\sqrt{0.5}$ and $\sqrt2$, so the orthonormal basis is $\tfrac{1}{\sqrt2}(1, 1)$, $\tfrac{1}{\sqrt2}(1, -1)$: the turned basis of the first figure.

## The same answer by projections

Most textbooks write Gram-Schmidt as projections instead of a matrix. The lecture taught only the matrix method, and in the exam that is the method to use. The projection form is added here because it is the one most books use, and because it shows why the matrix method works. The projection of $v_2$ on $v_1$ is the shadow $v_2$ casts on the line of $v_1$ ([post 02](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/)):

$$
\operatorname{proj}_{v_1} v_2 = \frac{v_1 \cdot v_2}{v_1 \cdot v_1}\, v_1
$$

$\operatorname{proj}_{v_1} v_2$, said "the projection of $v_2$ on $v_1$", is a vector along $v_1$. Taking it away from $v_2$ leaves the part of $v_2$ that is perpendicular to $v_1$. The figure runs the process on the same two vectors.

```figure
proj
The projection form on v1 = (3, 1) and v2 = (2, 2). The shadow of v2 on v1 is 0.8 v1. Subtracting it leaves w = (−0.4, 1.2), at a right angle to v1. Dividing by lengths gives the same q1 and q2 as the matrix method.
```

The two methods compute the same numbers. In the matrix method, the 0.8 in row 1 after operation (a) is $\tfrac{8}{10} = \tfrac{v_1 \cdot v_2}{v_1 \cdot v_1}$, the size of the shadow. Operation (b), $R_2 - 8R_1$, turns the right side of row 2 into $v_2 - 0.8\,v_1 = (-0.4, 1.2)$, which is $w$. Operation (c) only rescales it. So the matrix method is the projection form done inside one augmented matrix.

With more vectors the projection form goes one vector at a time: each new vector has its shadows on every direction already found subtracted, then is divided by its length. Each $q$ already has length 1, so a shadow's size is the plain dot product $v \cdot q$, as in the section on coordinates. As code, with the lines named like the panels:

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

## Moving the two vectors

The demo draws a basis $v_1$, $v_2$ in orange and the orthonormal pair $q_1$, $q_2$ that Gram-Schmidt makes from it in blue. $q_1$ always lies along $v_1$, and $q_2$ is at a right angle to it, on the same side of the line of $v_1$ as $v_2$. Drag the handles at the tips of $v_1$ and $v_2$, or tap a point to move the nearer one there. Try putting $v_2$ on the line through $v_1$.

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
draw();
```

When $v_2$ lies on the line through $v_1$, its shadow is all of it and nothing is left to make $q_2$: the two vectors are dependent and were never a basis. In the matrix method the same case shows as a 0 in the second diagonal place after operation (b), which no division can turn into 1.

## Symbols

| Symbol | Said, and means |
| --- | --- |
| $\langle b_i, b_j \rangle$ | "inner product of b i and b j": the dot product in $\mathbb{R}^n$ |
| $\lVert u \rVert$ | "norm of u": the length of $u$ |
| $\hat{\mathbf v}$ | "v hat": the unit vector along $\mathbf v$ |
| $A^\top$ | "A transpose": $A$ with its rows written as columns |
| $I_n$ | "I n": the $n \times n$ identity matrix |
| $\operatorname{proj}_{v_1} v_2$ | "projection of v 2 on v 1": the shadow of $v_2$ on the line of $v_1$ |
| $u_1, u_2$ | "u one", "u two": the orthogonal vectors read off the matrix |
| $q_1, q_2$ | "q one", "q two": orthonormal vectors |

## What to remember

- An orthonormal basis is a basis whose vectors are pairwise orthogonal and each of length 1: $\langle b_i, b_j \rangle = 0$ for $i \neq j$ and $\langle b_i, b_i \rangle = 1$. Length 1 alone is not enough.
- $n$ orthonormal vectors in an $n$-dimensional space are always a basis: orthogonal non-zero vectors are independent, and $n$ independent vectors span.
- The columns of $I_n$ are the standard orthonormal basis of $\mathbb{R}^n$, and there are infinitely many others.
- In an orthonormal basis each coordinate is one dot product, $c_i = x \cdot q_i$.
- Gram-Schmidt by the matrix method: put the vectors in the columns of $A$, reduce $[A^\top A \mid A^\top]$ until the left is upper triangular, read the rows of the right as orthogonal vectors, divide each by its length. The order is $A^\top A$, not $AA^\top$.
- The rows come out orthogonal; they are orthonormal only after dividing by their lengths. Check that each result has length 1.
- The projection form subtracts from each vector its shadows on the directions already found; it gives the same basis.

## Test yourself

1. Which of these are orthonormal bases of $\mathbb{R}^2$? (a) $(0, -1), (1, 0)$. (b) $\tfrac{1}{\sqrt5}(1, 2), \tfrac{1}{\sqrt5}(2, 1)$. (c) $\tfrac15(3, 4), \tfrac15(-4, 3)$.
2. In the orthonormal basis $q_1 = (0.6, 0.8)$, $q_2 = (-0.8, 0.6)$, find the coordinates of $x = (2, 3)$, and check them.
3. Use the matrix method to turn the basis $(1, 2), (3, 1)$ into an orthonormal basis. Then check $q_2$ with the projection form.
4. Find the error. To run Gram-Schmidt on $(3, 1), (2, 2)$, someone forms $[AA^\top \mid A^\top]$ and reduces the left side to upper triangular. Show that the rows on the right are not orthogonal.
5. Find the error: "$(1, 0, 0)$, $\tfrac{1}{\sqrt2}(1, 1, 0)$ and $\tfrac{1}{\sqrt3}(1, 1, 1)$ all have length 1, so they are an orthonormal basis of $\mathbb{R}^3$." Then write down an orthonormal basis of $\mathbb{R}^3$ other than the standard one.
6. From post 05: put the $q_1$ and $q_2$ of the worked example into the columns of a matrix $Q$. What is $Q^\top Q$, and what is $Q^{-1}$?

> **Answers.**
>
> 1. (a) Yes: both have length 1 and the dot product is 0. (b) No: both have length 1, but the dot product is $\tfrac15(2 + 2) = \tfrac45$. (c) Yes: the lengths are $\tfrac15\sqrt{9 + 16} = 1$ and the dot product is $\tfrac{1}{25}(-12 + 12) = 0$.
> 2. $c_1 = 1.2 + 2.4 = 3.6$ and $c_2 = -1.6 + 1.8 = 0.2$. Check: $3.6(0.6, 0.8) + 0.2(-0.8, 0.6)$ is $(2.16 - 0.16,\ 2.88 + 0.12)$, which is $(2, 3)$.
> 3. $A^\top A$ has rows $5, 5$ and $5, 10$, so the start is $5, 5 \mid 1, 2$ over $5, 10 \mid 3, 1$. $R_1 \div 5$ gives $1, 1 \mid 0.2, 0.4$; $R_2 - 5R_1$ gives $0, 5 \mid 2, -1$; $R_2 \div 5$ gives $0, 1 \mid 0.4, -0.2$. So $u_1 = (0.2, 0.4)$ and $u_2 = (0.4, -0.2)$, with dot product $0.08 - 0.08 = 0$. Both have length $\sqrt{0.2}$, and the orthonormal basis is $\tfrac{1}{\sqrt5}(1, 2), \tfrac{1}{\sqrt5}(2, -1)$. Projection form: $\tfrac{v_1 \cdot v_2}{v_1 \cdot v_1} = \tfrac55 = 1$, so $w = (3, 1) - (1, 2) = (2, -1)$, the same direction.
> 4. $AA^\top$ has rows $13, 7$ and $7, 5$. $R_1 \div 13$ and then $R_2 - 7R_1$ leave the right side with rows $\tfrac{1}{13}(3, 1)$ and $\tfrac{1}{13}(5, 19)$. Their dot product is $\tfrac{1}{169}(15 + 19) = \tfrac{34}{169}$, not 0, and further scaling of row 2 cannot change that.
> 5. Length 1 is only half of the definition. $(1, 0, 0) \cdot \tfrac{1}{\sqrt2}(1, 1, 0) = \tfrac{1}{\sqrt2} \neq 0$, so the vectors are not orthogonal. One correct second basis: $(1, 0, 0)$, $\tfrac{1}{\sqrt2}(0, 1, 1)$, $\tfrac{1}{\sqrt2}(0, 1, -1)$.
> 6. $Q^\top Q = I$, because its entries are the dot products $q_i \cdot q_j$: 1 on the diagonal and 0 elsewhere. So $Q^{-1} = Q^\top$, and no inverse needs to be computed.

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
  <text class="fig-text" x="218" y="206">45°</text>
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
  <text class="fig-note" x="80" y="166">x·q<tspan dy="3">2</tspan><tspan dy="-3"> = 1.41</tspan></text>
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
  <text class="fig-note" x="16" y="40">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="48" y="40" text-anchor="middle">10</text>
  <text class="fig-note" x="86" y="40" text-anchor="middle">8</text>
  <text class="fig-note" x="140" y="40" text-anchor="middle">3</text>
  <text class="fig-note" x="186" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="16" y="58">R<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="48" y="58" text-anchor="middle">8</text>
  <text class="fig-note" x="86" y="58" text-anchor="middle">8</text>
  <text class="fig-note" x="140" y="58" text-anchor="middle">2</text>
  <text class="fig-note" x="186" y="58" text-anchor="middle">2</text>
  <path class="fig-line" d="M30 26 h-3 V63 h3 M210 26 h3 V63 h-3 M113 26 V63"/>
  <path class="fig-line" d="M8 72 H292"/>
  <text class="fig-text" x="8" y="90">(a)  R<tspan dy="3">1</tspan><tspan dy="-3"> ÷ 10</tspan></text>
  <rect class="gs-box" x="28" y="99" width="184" height="17" rx="3" pointer-events="none"/>
  <text class="fig-note" x="16" y="112">R<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="48" y="112" text-anchor="middle">1</text>
  <text class="fig-text" x="86" y="112" text-anchor="middle">0.8</text>
  <text class="fig-text" x="140" y="112" text-anchor="middle">0.3</text>
  <text class="fig-text" x="186" y="112" text-anchor="middle">0.1</text>
  <text class="fig-note" x="16" y="130">R<tspan dy="3">2</tspan></text>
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
  <text class="fig-note" x="16" y="184">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="48" y="184" text-anchor="middle">1</text>
  <text class="fig-note" x="86" y="184" text-anchor="middle">0.8</text>
  <text class="fig-note" x="140" y="184" text-anchor="middle">0.3</text>
  <text class="fig-note" x="186" y="184" text-anchor="middle">0.1</text>
  <text class="fig-note" x="16" y="202">R<tspan dy="3">2</tspan></text>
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
  <text class="fig-note" x="16" y="256">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="48" y="256" text-anchor="middle">1</text>
  <text class="fig-note" x="86" y="256" text-anchor="middle">0.8</text>
  <text class="fig-note" x="140" y="256" text-anchor="middle">0.3</text>
  <text class="fig-note" x="186" y="256" text-anchor="middle">0.1</text>
  <text class="fig-note" x="16" y="274">R<tspan dy="3">2</tspan></text>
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
<svg viewBox="0 0 300 312" role="img" aria-label="Three panels. Shadow: v2 equals 2 2 casts a shadow on v1 equals 3 1, the vector 0.8 v1 equals 2.4 0.8. Subtract: w equals v2 minus 0.8 v1 equals minus 0.4 1.2, at right angles to v1, the same numbers as row 2 of the matrix after R2 minus 8 R1. Normalise: v1 and w divided by their lengths give q1 equals 3 1 over root 10 and q2 equals minus 1 3 over root 10, both on the unit circle.">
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

