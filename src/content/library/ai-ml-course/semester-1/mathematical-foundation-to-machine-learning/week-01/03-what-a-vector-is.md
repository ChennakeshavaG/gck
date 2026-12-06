---
title: "[Draft] What a vector is"
date: 2026-10-25
description: "Why an arrow with a length and a direction is too narrow a picture for machine learning, the test that makes something a vector (adding two and scaling one give back the same kind of thing), why columns of data, polynomials and matrices pass it, and three ways to write one point."
---

Linear algebra is the study of vectors and of the rules for working with them. In machine learning a vector is usually a list of numbers: one column of a data set (one feature, recorded for every case; see [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/)), one row, or the weights of a model. To call all of these vectors, the school definition of a vector has to be replaced by a wider one, and the wider one is a test: add two members, scale one, and see whether the result is the same kind of thing.

## The school answer: magnitude and direction

Asked what a vector is, most people who met vectors in school answer: something with a magnitude and a direction. A force or a velocity is drawn as an arrow. The length of the arrow is the magnitude (how much), and the way it points is the direction.

```figure
arrow
The school picture: an arrow. Its length says how much, and the angle it makes says which way.
```

This picture works for physics in two and three dimensions. It is the one met in school mathematics, where a vector in the plane is written $a\hat{i} + b\hat{j}$ and in space $a\hat{i} + b\hat{j} + c\hat{k}$ where $\hat{i}$, $\hat{j}$ and $\hat{k}$ are arrows of length 1 along the three axes.

## Why it is not enough

A real estate company gives its data scientist a data set of houses: the features $x_1$ (number of bedrooms), $x_2$ (number of toilets) and $x_3$ (distance from a prime location such as a railway station, a bus station or a school), and the cost. The company wants conclusions from it, such as which mix of features gives the best price.

```figure
house
Four example houses. The cost column is a list of four numbers, one per house. Each of the four columns is called a vector.
```

Each column is called a vector, and so is each row. But a column of costs or of bedroom counts does not point anywhere: no arrow in the world goes with it. So magnitude and direction cannot be what makes it a vector. What the column shares with an arrow is what can be done with it: two columns of the same length can be added, entry by entry, and a column can be multiplied by a number, entry by entry. Both give back a column of the same length.

```figure
cols
Step 1 adds a made-up fees column (one more number per house) to the cost column; step 2 raises every cost by 10 percent. Each result is again a column of four numbers, one per house.
```

A vector is often written with a bar over its letter, $\bar{x}$, said "x bar", to show that it stands for a whole vector and not for one number.

## The definition: adding and scaling give back the same kind

The question the definition answers is which collections of objects behave like the columns above. Take a collection of objects, with at least one member, and call it $A$. It is a collection of vectors when two operations never lead out of it:

1. **Adding.** Take any two members $\bar{x}$ and $\bar{y}$ of $A$. Their sum $\bar{x} + \bar{y}$ must be a member of $A$.
2. **Scaling.** Take any member $\bar{x}$ of $A$ and any real number $\lambda$. The product $\lambda\bar{x}$ must be a member of $A$.

A real number used to scale a vector is called a **scalar**. Written with symbols, the two rules read:

$$
\begin{aligned}
&\text{adding:} \\
&\quad \text{if } \bar{x}, \bar{y} \in A, \text{ then } \bar{x} + \bar{y} \in A \\
&\text{scaling:} \\
&\quad \text{if } \lambda \in \mathbb{R},\ \bar{x} \in A, \text{ then } \lambda\bar{x} \in A
\end{aligned}
$$

Here $\in$, said "is in", means "is a member of", and $\lambda$ is the Greek letter lambda, used for the scalar. $\mathbb{R}$ is the set of all real numbers (met in post 02 of this week as the line behind $\mathbb{R}^2$ and $\mathbb{R}^3$). A collection that is never left by an operation is **closed** under it, so the two rules together are called **closure**. The place where such vectors live is called a **vector space**; closure is its first requirement, and the full list of rules comes in week 2.

> **Zero is allowed.** The scalar $\lambda$ can be any real number, zero included. Scaling any vector by 0 gives the zero vector (a column of zeros, the origin in a picture), so every vector space must contain the zero vector. Multiplying a whole equation by zero is a different matter: it is not allowed as a row operation, because it throws the equation away ([post 05 of this week](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/)).

Each rule rules something out. The figure shows two collections of points in the plane, each passing one rule and failing the other.

```figure
nonex
Left: the points on the two axes. Scaling keeps a point on its axis, but (1, 0) plus (0, 1) is (1, 1), on neither axis. Right: the first quadrant, the points with no negative coordinate. Adding keeps them there, but −1 times (2, 1) is (−2, −1), outside.
```

In Java terms, closure is a method on a type that always returns that same type, as `BigDecimal.add` returns a `BigDecimal`:

```java
// A type is closed under plus and times
// when both return the same type.
interface Vec<V extends Vec<V>> {
    V plus(V other);
    V times(double k);
}
```

Before reading on, sort these four collections: which are closed under both operations, and which rule fails for the others? (a) All columns of four real numbers. (b) The points on the line $y = x + 1$. (c) The points whose coordinates are both whole numbers. (d) The points on the line $y = 2x$.

> **Answers.**
>
> (a) Closed: adding or scaling columns of four numbers gives a column of four numbers. (b) Not closed under either rule: $(0, 1)$ and $(1, 2)$ are on the line, and their sum $(1, 3)$ is not, since $1 + 1 = 2$, not 3; scaling $(0, 1)$ by 0 gives $(0, 0)$, also off the line. (c) Closed under adding, but not under scaling: $\tfrac12 \times (1, 1) = (\tfrac12, \tfrac12)$. (d) Closed: if $y_1 = 2x_1$ and $y_2 = 2x_2$, then $y_1 + y_2 = 2(x_1 + x_2)$, and $\lambda y_1 = 2(\lambda x_1)$.

## Polynomials are vectors

The definition needs this width because some objects that are worth adding and scaling are not lists of numbers at all. A **polynomial** of degree at most 2 (the degree is the highest power of $x$ with a coefficient other than 0) has the form $ax^2 + bx + c$, where $a$, $b$ and $c$ are real numbers. Before looking at the figure, add $-x^2 + 3x + 1$ and $2x^2 + x - 3$.

```figure
poly
Each polynomial written in columns, one for each power of x. Adding and scaling work column by column, and each result has the same form.
```

The sum is $x^2 + 4x - 2$, and twice the first polynomial is $-2x^2 + 6x + 2$: both are of the form $ax^2 + bx + c$ again. This works for any two, since the coefficients add column by column:

$$
\begin{aligned}
&(a_1x^2 + b_1x + c_1) \\
&\quad + (a_2x^2 + b_2x + c_2) \\
&= (a_1 + a_2)x^2 \\
&\quad + (b_1 + b_2)x + (c_1 + c_2)
\end{aligned}
$$

Scaling multiplies each coefficient by the same number. So the polynomials of degree at most 2 are closed under adding and scaling, and each of them is a vector. Written in columns, a polynomial behaves exactly like its list of three numbers $(a, b, c)$.

"At most 2" is needed. The polynomials of degree exactly 2 are not closed under adding, because the $x^2$ terms can cancel:

$$
\begin{aligned}
&(x^2 + 1) + (-x^2 + x) \\
&= x + 1
\end{aligned}
$$

The sum has degree 1, so it is not a polynomial of degree exactly 2. Scaling by 0 fails the same way: it gives the zero polynomial, which has no $x^2$ term.

## Matrices are vectors too

A **matrix** is a table of numbers in rows and columns (post 01 of this week; a data set is one). Two matrices of the same shape add entry by entry, and a matrix is scaled by multiplying every entry:

$$
\begin{bmatrix} 1 & 2 \\ 0 & 3 \end{bmatrix}
+
\begin{bmatrix} 2 & -1 \\ 4 & 1 \end{bmatrix}
=
\begin{bmatrix} 3 & 1 \\ 4 & 4 \end{bmatrix}
$$

$$
3 \begin{bmatrix} 1 & 2 \\ 0 & 3 \end{bmatrix}
=
\begin{bmatrix} 3 & 6 \\ 0 & 9 \end{bmatrix}
$$

Working entry by entry, adding or scaling always gives a matrix of the same shape, here 2 rows by 2 columns, so the matrices of one shape are closed under adding and scaling and are vectors too. The shape has to be fixed: a matrix of 2 rows and 2 columns cannot be added to one of 2 rows and 3 columns, since some entries would have no partner.

## A point, its position vector, its column vector

The school arrow and the column of numbers are two ways of writing the same thing. Take the point $P(3, 2)$ in the plane, with the origin $O$ where the axes cross.

```figure
point
The point P(3, 2) reached by 3 steps along the x axis and 2 steps up. The arrow from O to P is its position vector, and the column holds the same two numbers.
```

$\hat{i}$, said "i hat", is the vector of length 1 along the $x$ axis, and $\hat{j}$, said "j hat", the vector of length 1 along the $y$ axis. Going 3 units along the $x$ axis is the vector $3\hat{i}$; going 2 units up is $2\hat{j}$. Adding the two gives the arrow from $O$ to $P$, written $\overline{OP}$ and said "vector O P". The arrow from the origin to a point is that point's **position vector**. For any point $P(a, b)$ the three forms are:

$$
P(a, b)
\;\to\;
\overline{OP} = a\hat{i} + b\hat{j}
\;\to\;
\begin{bmatrix} a \\ b \end{bmatrix}
$$

The last form is a **column vector**: the numbers stacked in a column, the way a matrix holds them. The point says where, the position vector draws the arrow from $O$ to there, and the column vector keeps only the numbers. In three dimensions $P(a, b, c)$ becomes $a\hat{i} + b\hat{j} + c\hat{k}$, with $\hat{k}$ the unit vector along the third axis, and a column of three numbers.

Adding arrows (the tip of one at the tail of the other) and adding columns entry by entry give the same result:

$$
\begin{bmatrix} 3 \\ 0 \end{bmatrix}
+
\begin{bmatrix} 0 \\ 2 \end{bmatrix}
=
\begin{bmatrix} 3 \\ 2 \end{bmatrix}
$$

This is the sum drawn for $P$ above: the arrow $3\hat{i}$, then the arrow $2\hat{j}$ from its tip, ends at $P(3, 2)$. It holds for any two arrows, since adding two columns of two numbers entry by entry always gives a column of two numbers, and so does scaling one. So the school vectors pass the closure test, and the new definition includes them.

With more than three numbers no arrow can be drawn, and only the column is left. One house, a row of the table above, written as a column of four numbers, is a point in four dimensions that no picture can show. The column vector is the form the rest of the course uses: each column of a matrix is a vector.

## Where this goes next

The course works mostly with column vectors of $n$ real numbers, the space written $\mathbb{R}^n$: the data, the features and the weights of a model are all vectors in this sense. The full definition of a vector space has eight rules on how adding and scaling must behave, closure under adding the first of them and $\bar{x} + \bar{y} = \bar{y} + \bar{x}$ another, and comes in week 2 ([Vector spaces: the eight rules](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/)). Collections such as the line $y = 2x$, which sit inside a bigger vector space and are closed themselves, are the subspaces of [week 2, post 03](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/).

## Symbols

| Symbol | Said | Means |
| --- | --- | --- |
| $\bar{x}$, $\bar{y}$ | "x bar" | a vector |
| $\in$ | "is in" | is a member of |
| $\lambda$ | "lambda" | a scalar, a real number |
| $\mathbb{R}$ | "R" | all real numbers |
| $\hat{i}$, $\hat{j}$, $\hat{k}$ | "i hat, j hat, k hat" | length 1 along each axis |
| $\overline{OP}$ | "vector O P" | the arrow from $O$ to $P$ |

## What to remember

- A vector is a member of a collection that is closed under adding and scaling: adding two members, or multiplying one by any real number, gives a member of the same collection.
- Such a collection is where vectors live, a vector space, once the rules of week 2 also hold. The scalar may be zero, so every vector space contains the zero vector.
- Columns of data, arrows, polynomials of degree at most 2, and matrices of one shape all pass the test. Points on the axes, points with no negative coordinate, whole-number points and polynomials of degree exactly 2 do not.
- A point $P(a, b)$, its position vector $a\hat{i} + b\hat{j}$ and its column vector $\begin{bmatrix} a \\ b \end{bmatrix}$ hold the same two numbers.
- Past three dimensions only the column is left, and the course works with columns.

## Test yourself

1. For each collection, say whether it is closed under adding and under scaling, and give a failing case where one fails. (a) The points with $y \ge 0$. (b) All matrices of 2 rows and 3 columns. (c) The polynomials $ax^2 + bx + c$ with $c = 0$. (d) The polynomials $ax^2 + bx + c$ with $c = 1$.
2. Add $3x^2 - x + 4$ and $-3x^2 + 2x + 1$, then scale the sum by $-2$. Is the result in the collection of polynomials of degree at most 2?
3. Sketch the point $P(-1, 2)$, the two arrows along the axes that reach it, and its position vector. Write the position vector with $\hat{i}$ and $\hat{j}$, and as a column vector.
4. Find the error: "The polynomials of degree exactly 2 are closed under adding, because $(x^2 + 1) + (x^2 + 2) = 2x^2 + 3$, which has degree 2."
5. Build a collection of points in the plane that is closed under adding but not under scaling, other than the first quadrant and the points with whole-number coordinates.
6. From [post 02 of this week](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/): are the points on the line $x + 2y = 4$ closed under adding? The points on $x + 2y = 0$?

> **Answers.**
>
> 1. (a) Closed under adding, not under scaling: $-1 \times (0, 1) = (0, -1)$. (b) Closed under both: entry by entry, the result is again 2 by 3. (c) Closed under both: adding or scaling keeps the constant term at 0. (d) Neither: $(x^2 + 1) + (x + 1)$ has constant term 2, and scaling by 3 gives constant term 3.
> 2. The sum is $x + 5$, and $-2$ times it is $-2x - 10$. Both are in the collection, with $a = 0$; neither has degree exactly 2.
> 3. One unit to the left along the $x$ axis, then 2 units up. The position vector is $-\hat{i} + 2\hat{j}$, and the column vector has entries $-1$ and $2$, top to bottom.
> 4. One example that works shows nothing about every pair. $(x^2 + 1) + (-x^2 + x) = x + 1$ has degree 1, so the collection is not closed under adding.
> 5. One way: the points whose coordinates are both even integers (such as −2, 0 and 4). Adding two of them gives even integers again; scaling $(2, 2)$ by $\tfrac12$ gives $(1, 1)$, which is not.
> 6. For $x + 2y = 4$, no: $(4, 0)$ and $(0, 2)$ are on the line, and their sum $(4, 2)$ gives $4 + 4 = 8$, not 4. For $x + 2y = 0$, yes: if two points each give 0, their sum gives $0 + 0 = 0$, and $\lambda$ times a point gives $\lambda \times 0 = 0$. A system whose right sides are all zero always has this property ([post 10 of this week](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/)).

## Figures

```html figure=arrow
<svg viewBox="0 0 300 130" role="img" aria-label="An arrow from a starting point up and to the right. A line with end ticks beside it is labelled length. An arc between the arrow and a dashed horizontal line is labelled direction.">
  <style>.arrow-v { fill: none; stroke: var(--accent); stroke-width: 2; } .arrow-dash { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 4 3; }</style>
  <defs><marker id="arrow-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="arrow-dash" d="M40 104 H140"/>
  <path class="arrow-v" d="M40 104 L184 32" marker-end="url(#arrow-head)"/>
  <circle class="arrow-v" cx="40" cy="104" r="2.5"/>
  <path class="fig-line" d="M35.5 95.1 L179.5 23.1 M32.8 89.7 L38.2 100.5 M176.8 17.7 L182.2 28.5"/>
  <text class="fig-text" x="104" y="50" text-anchor="end">length</text>
  <path class="fig-line" d="M76 104 A36 36 0 0 0 72.2 87.9"/>
  <text class="fig-text" x="84" y="122">direction</text>
  <text class="fig-note" x="200" y="84">a force,</text>
  <text class="fig-note" x="200" y="98">a velocity</text>
</svg>
```

```html figure=house
<svg viewBox="0 0 300 150" role="img" aria-label="A table of four houses with columns bedrooms, toilets, distance in kilometres, and cost in lakh rupees. Rows: 2, 1, 4.5, 48; 3, 2, 2.0, 85; 4, 3, 6.5, 92; 1, 1, 1.0, 30. The cost column is outlined and labelled one column, one vector.">
  <style>.house-pick { fill: var(--surface); stroke: var(--accent); }</style>
  <rect class="house-pick" x="232" y="6" width="60" height="114" rx="4" pointer-events="none"/>
  <text class="fig-note" x="44" y="20" text-anchor="middle">bedrooms</text>
  <text class="fig-note" x="114" y="20" text-anchor="middle">toilets</text>
  <text class="fig-note" x="186" y="20" text-anchor="middle">km away</text>
  <text class="fig-text" x="262" y="20" text-anchor="middle">cost</text>
  <path class="fig-line" d="M8 28 H226"/>
  <g data-item><text class="fig-note" x="44" y="46" text-anchor="middle">2</text><text class="fig-note" x="114" y="46" text-anchor="middle">1</text><text class="fig-note" x="186" y="46" text-anchor="middle">4.5</text><text class="fig-text" x="262" y="46" text-anchor="middle">48</text></g>
  <g data-item><text class="fig-note" x="44" y="66" text-anchor="middle">3</text><text class="fig-note" x="114" y="66" text-anchor="middle">2</text><text class="fig-note" x="186" y="66" text-anchor="middle">2.0</text><text class="fig-text" x="262" y="66" text-anchor="middle">85</text></g>
  <g data-item><text class="fig-note" x="44" y="86" text-anchor="middle">4</text><text class="fig-note" x="114" y="86" text-anchor="middle">3</text><text class="fig-note" x="186" y="86" text-anchor="middle">6.5</text><text class="fig-text" x="262" y="86" text-anchor="middle">92</text></g>
  <g data-item><text class="fig-note" x="44" y="106" text-anchor="middle">1</text><text class="fig-note" x="114" y="106" text-anchor="middle">1</text><text class="fig-note" x="186" y="106" text-anchor="middle">1.0</text><text class="fig-text" x="262" y="106" text-anchor="middle">30</text></g>
  <text class="fig-note" x="292" y="138" text-anchor="end">cost in lakh: one vector</text>
</svg>
```

```html figure=cols
<svg viewBox="0 0 300 246" role="img" aria-label="Two steps. Step 1: the cost column 48, 85, 92, 30 plus the fees column 2, 3, 3, 1 equals 50, 88, 95, 31. Step 2: 1.1 times the cost column equals 52.8, 93.5, 101.2, 33. Both results are again columns of four numbers.">
  <style>.cols-new { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">1  add two</text>
  <rect class="cols-new" x="128" y="27" width="36" height="68" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M28 29 H22 V93 H28 M44 29 H50 V93 H44"/>
  <text class="fig-note" x="36" y="40" text-anchor="middle">48</text>
  <text class="fig-note" x="36" y="56" text-anchor="middle">85</text>
  <text class="fig-note" x="36" y="72" text-anchor="middle">92</text>
  <text class="fig-note" x="36" y="88" text-anchor="middle">30</text>
  <text class="fig-text" x="62" y="64" text-anchor="middle">+</text>
  <path class="fig-line" d="M80 29 H74 V93 H80 M96 29 H102 V93 H96"/>
  <text class="fig-note" x="88" y="40" text-anchor="middle">2</text>
  <text class="fig-note" x="88" y="56" text-anchor="middle">3</text>
  <text class="fig-note" x="88" y="72" text-anchor="middle">3</text>
  <text class="fig-note" x="88" y="88" text-anchor="middle">1</text>
  <text class="fig-text" x="116" y="64" text-anchor="middle">=</text>
  <text class="fig-text" x="146" y="40" text-anchor="middle">50</text>
  <text class="fig-text" x="146" y="56" text-anchor="middle">88</text>
  <text class="fig-text" x="146" y="72" text-anchor="middle">95</text>
  <text class="fig-text" x="146" y="88" text-anchor="middle">31</text>
  <text class="fig-note" x="36" y="110" text-anchor="middle">cost</text>
  <text class="fig-note" x="88" y="110" text-anchor="middle">fees</text>
  <text class="fig-note" x="176" y="52">4 numbers again:</text>
  <text class="fig-note" x="176" y="66">same kind</text>
  <path class="fig-line" d="M8 124 H292"/>
  <text class="fig-text" x="8" y="142">2  scale one</text>
  <rect class="cols-new" x="114" y="153" width="52" height="68" rx="4" pointer-events="none"/>
  <text class="fig-text" x="8" y="190">1.1 ×</text>
  <path class="fig-line" d="M62 155 H56 V219 H62 M78 155 H84 V219 H78"/>
  <text class="fig-note" x="70" y="166" text-anchor="middle">48</text>
  <text class="fig-note" x="70" y="182" text-anchor="middle">85</text>
  <text class="fig-note" x="70" y="198" text-anchor="middle">92</text>
  <text class="fig-note" x="70" y="214" text-anchor="middle">30</text>
  <text class="fig-text" x="100" y="190" text-anchor="middle">=</text>
  <text class="fig-text" x="140" y="166" text-anchor="middle">52.8</text>
  <text class="fig-text" x="140" y="182" text-anchor="middle">93.5</text>
  <text class="fig-text" x="140" y="198" text-anchor="middle">101.2</text>
  <text class="fig-text" x="140" y="214" text-anchor="middle">33</text>
  <text class="fig-note" x="70" y="236" text-anchor="middle">cost</text>
  <text class="fig-note" x="176" y="178">4 numbers again:</text>
  <text class="fig-note" x="176" y="192">same kind</text>
</svg>
```

```html figure=nonex
<svg viewBox="0 0 300 160" role="img" aria-label="Two panels. Left, the set is the two axes: points (1, 0) and (0, 1) are on it, and their sum (1, 1), a ring, is on neither axis. Right, the set is the shaded quarter with no negative coordinate: the point (2, 1) is in it, and minus 1 times it, (−2, −1), a ring, is outside.">
  <style>.nonex-set { fill: none; stroke: var(--fg); stroke-width: 2.5; } .nonex-area { fill: var(--surface); stroke: var(--fg); stroke-width: 1.5; } .nonex-dot { fill: var(--fg); } .nonex-out { fill: var(--bg); stroke: var(--accent); stroke-width: 2; } .nonex-dash { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="75" y="16" text-anchor="middle">the two axes</text>
  <path class="nonex-set" d="M15 80 H135 M75 30 V130"/>
  <path class="nonex-dash" d="M95 80 V60 M75 60 H95"/>
  <circle class="nonex-dot" cx="95" cy="80" r="3.5"/>
  <circle class="nonex-dot" cx="75" cy="60" r="3.5"/>
  <circle class="nonex-out" cx="95" cy="60" r="4.5"/>
  <text class="fig-note" x="101" y="56">(1, 1)</text>
  <text class="fig-note" x="75" y="148" text-anchor="middle">adding fails</text>
  <text class="fig-text" x="225" y="16" text-anchor="middle">first quadrant</text>
  <path class="fig-line" d="M165 80 H285 M225 30 V130"/>
  <rect class="nonex-area" x="225" y="30" width="60" height="50"/>
  <path class="nonex-dash" d="M265 60 L185 100"/>
  <circle class="nonex-dot" cx="265" cy="60" r="3.5"/>
  <circle class="nonex-out" cx="185" cy="100" r="4.5"/>
  <text class="fig-note" x="181" y="118">(−2, −1)</text>
  <text class="fig-note" x="225" y="148" text-anchor="middle">scaling fails</text>
</svg>
```

```html figure=poly
<svg viewBox="0 0 300 204" role="img" aria-label="Two steps. Step 1: minus x squared plus 3x plus 1, with coefficients minus 1, 3, 1, and 2x squared plus x minus 3, with coefficients 2, 1, minus 3, add column by column to 1, 4, minus 2: x squared plus 4x minus 2. Step 2: 2 times minus 1, 3, 1 gives minus 2, 6, 2: minus 2x squared plus 6x plus 2.">
  <style>.poly-new { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">1  add columns</text>
  <text class="fig-note" x="176" y="36" text-anchor="middle">x²</text>
  <text class="fig-note" x="220" y="36" text-anchor="middle">x</text>
  <text class="fig-note" x="264" y="36" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="56">−x² + 3x + 1</text>
  <text class="fig-note" x="176" y="56" text-anchor="middle">−1</text>
  <text class="fig-note" x="220" y="56" text-anchor="middle">3</text>
  <text class="fig-note" x="264" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="74">2x² + x − 3</text>
  <text class="fig-note" x="176" y="74" text-anchor="middle">2</text>
  <text class="fig-note" x="220" y="74" text-anchor="middle">1</text>
  <text class="fig-note" x="264" y="74" text-anchor="middle">−3</text>
  <rect class="poly-new" x="150" y="86" width="138" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="8" y="101">x² + 4x − 2</text>
  <text class="fig-text" x="176" y="101" text-anchor="middle">1</text>
  <text class="fig-text" x="220" y="101" text-anchor="middle">4</text>
  <text class="fig-text" x="264" y="101" text-anchor="middle">−2</text>
  <path class="fig-line" d="M8 120 H292"/>
  <text class="fig-text" x="8" y="138">2  scale by 2</text>
  <text class="fig-note" x="8" y="158">−x² + 3x + 1</text>
  <text class="fig-note" x="176" y="158" text-anchor="middle">−1</text>
  <text class="fig-note" x="220" y="158" text-anchor="middle">3</text>
  <text class="fig-note" x="264" y="158" text-anchor="middle">1</text>
  <rect class="poly-new" x="150" y="170" width="138" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="8" y="185">−2x² + 6x + 2</text>
  <text class="fig-text" x="176" y="185" text-anchor="middle">−2</text>
  <text class="fig-text" x="220" y="185" text-anchor="middle">6</text>
  <text class="fig-text" x="264" y="185" text-anchor="middle">2</text>
</svg>
```

```html figure=point
<svg viewBox="0 0 300 172" role="img" aria-label="Axes with origin O and the point P at (3, 2). An arrow 3 i hat runs along the x axis to 3, an arrow 2 j hat runs up from there to P, and the arrow O P runs straight from O to P. Beside the plot, the same thing three ways: the point P(3, 2), the position vector 3 i hat plus 2 j hat, and the column vector 3 over 2.">
  <style>.point-part { fill: none; stroke: var(--accent); stroke-width: 2; } .point-op { fill: none; stroke: var(--fg); stroke-width: 2; } .point-dot { fill: var(--fg); } .point-dash { fill: none; stroke: var(--muted); stroke-width: 1; stroke-dasharray: 4 3; }</style>
  <defs><marker id="point-head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M40 128 H166 M40 128 V26"/>
  <path class="fig-line" d="M70 128 v3 M100 128 v3 M130 128 v3 M40 98 h-3 M40 68 h-3"/>
  <path class="point-dash" d="M40 68 H130"/>
  <path class="point-part" d="M40 128 H128" marker-end="url(#point-head)"/>
  <path class="point-part" d="M130 128 V70" marker-end="url(#point-head)"/>
  <path class="point-op" d="M40 128 L128.3 69.1" marker-end="url(#point-head)"/>
  <circle class="point-dot" cx="130" cy="68" r="3"/>
  <text class="fig-note" x="30" y="142">O</text>
  <text class="fig-text" x="136" y="64">P</text>
  <text class="fig-text" x="85" y="144" text-anchor="middle">3î</text>
  <text class="fig-text" x="136" y="102">2ĵ</text>
  <text class="fig-text" x="80" y="92" text-anchor="end">OP</text>
  <path class="fig-line" d="M67 81 H80"/>
  <text class="fig-note" x="188" y="40">point</text>
  <text class="fig-text" x="188" y="56">P(3, 2)</text>
  <text class="fig-note" x="188" y="80">position vector</text>
  <text class="fig-text" x="188" y="96">3î + 2ĵ</text>
  <text class="fig-note" x="188" y="120">column vector</text>
  <path class="fig-line" d="M200 129 H194 V161 H200 M216 129 H222 V161 H216"/>
  <text class="fig-text" x="208" y="141" text-anchor="middle">3</text>
  <text class="fig-text" x="208" y="157" text-anchor="middle">2</text>
</svg>
```
