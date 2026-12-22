---
title: "[Draft] What a vector is"
date: 2026-10-25
description: "A vector is anything you can add and scale without leaving its collection. Arrows pass that test, and so do columns of data, polynomials and matrices."
---

What is a vector? If you think back to school, the answer is probably: something with a magnitude and a direction.

```figure
arrow
A force drawn as an arrow, with its length and direction marked.
```

Forces, velocities, displacements: all drawn as arrows. The length of the arrow tells you how much. Where it points tells you which way. In two dimensions you write $a\hat{i} + b\hat{j}$, in three dimensions $a\hat{i} + b\hat{j} + c\hat{k}$, where $\hat{i}$, $\hat{j}$, $\hat{k}$ (said "i hat", "j hat", "k hat") are arrows of length 1 along the x, y, and z axes.

That picture works for physics. It is too narrow for machine learning.

Linear algebra is the study of vectors and the rules for working with them. In machine learning a vector is usually a list of numbers: one column of a data set (one feature, recorded for every case), one row, or the weights of a model. To cover these, we need a wider definition, and it takes the form of a test: add two members, scale one, and see whether you get the same kind of thing back.

## A column of data points nowhere

Suppose a real estate company collects data on houses. Each house has a number of bedrooms ($x_1$), a number of toilets ($x_2$), a distance from a prime location such as a railway station, a bus station or a school ($x_3$), and a cost. The company wants to find which mix of [features](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) gives the best price.

```figure
house
Four made-up houses, with columns for bedrooms, toilets, distance, and cost in lakh rupees (1 lakh is 100,000). The cost column is outlined.
```

Each column is called a vector. Each row is too. But the column of costs, 48, 85, 92, 30, points nowhere in the world. No arrow goes with it. If magnitude and direction are what make something a vector, a column of house prices should not count. It does count, so the definition has to rest on something else.

What a column of numbers does share with an arrow is what you can *do* with it. Take two columns of the same length and add them entry by entry: you get another column of the same length. Multiply every entry by a number: same length again.

```figure
cols
Adding the cost column to a made-up fees column, and scaling the cost column by 1.1. Both results are again four numbers.
```

Add the cost column (48, 85, 92, 30) to a column of per-house fees (2, 3, 3, 1) and you get (50, 88, 95, 31): four numbers, one per house. Multiply every cost by 1.1 to raise prices 10 percent: (52.8, 93.5, 101.2, 33). Four numbers again, one per house. The result is always the same kind of thing as the inputs.

We write $\bar{x}$ (said "x bar") for a whole vector, to distinguish it from a single number.

## The real definition: closed under adding and scaling

The arrow picture describes what some vectors look like. The definition that covers columns, arrows, and much more describes what you can do with a vector.

Start with a collection $A$ that has at least one member, together with a way to add two members and a way to multiply a member by a real number. (In every example here, adding and scaling are ordinary entry-by-entry operations.) The collection has to pass two tests:

**Adding.** Pick any two members $\bar{x}$ and $\bar{y}$ of $A$ (picking the same one twice is allowed). Their sum $\bar{x} + \bar{y}$ is also in $A$.

**Scaling.** Pick any member $\bar{x}$ of $A$ and any real number $\lambda$. The product $\lambda\bar{x}$ is also in $A$.

In symbols:

$$
\begin{aligned}
&\text{if } \bar{x}, \bar{y} \in A \\
&\text{then } \bar{x} + \bar{y} \in A
\end{aligned}
$$

$$
\begin{aligned}
&\text{if } \lambda \in \mathbb{R},\;
\bar{x} \in A \\
&\text{then } \lambda\bar{x} \in A
\end{aligned}
$$

Here $\in$ (said "is in") means "is a member of", $\lambda$ is the Greek letter lambda, and [$\mathbb{R}$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/) is the set of all real numbers.

When both tests hold for every possible choice, the members of $A$ are called **vectors**. A real number used to scale a vector is called a **scalar**.

A collection is **closed** under an operation when the operation never leads out of it. The two rules together are called **closure**. A **vector space** is a collection where closure holds and where adding and scaling also obey [some further rules](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/) (the full list has eight; closure under adding is the first, and $\bar{x} + \bar{y} = \bar{y} + \bar{x}$ is another). Those other rules hold by themselves for ordinary entry-by-entry adding and scaling of columns, polynomials, and matrices, so closure is the part you actually need to check in these examples.

> **A note on zero.** The scalar $\lambda$ can be any real number, including 0 and negatives. Any vector times 0 gives the zero vector (a column of zeros, or the origin in a picture). So every vector space contains the zero vector. This gives a quick check: if the zero vector is missing, the collection cannot be a vector space. (The zero vector being present proves nothing on its own.) This is a different matter from [multiplying a whole equation by zero](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/), which is not allowed as a row operation because it throws the equation away.

## Each rule excludes something

Both rules are needed. A collection can pass one and fail the other.

```figure
nonex
Two panels. Left: points on the two axes pass scaling but fail adding. Right: the first quadrant passes adding but fails scaling.
```

**Points on the two axes.** Scaling keeps a point on its axis (multiply every coordinate, the zero stays zero). But adding can leave both axes: $(1, 0) + (0, 1) = (1, 1)$, which lies on neither axis. Adding fails.

**The first quadrant** (points with no negative coordinate, edges included). Adding two such points keeps every coordinate non-negative. But scaling can leave: $-1 \times (2, 1) = (-2, -1)$, which is outside the quadrant. Scaling fails.

One failing case is enough to say no. To say yes, every pair and every scalar must work.

## Closure in Java

If you write Java, closure has a familiar shape. It is like a method on a type that always returns the same type. `BigDecimal.add` takes a `BigDecimal` and returns a `BigDecimal`.

The comparison is only structural: the type signature says what kind of object comes back, but it does not check the numbers inside.

```java
// A type is closed under plus and times
// when both return the same type.
interface Vec<V extends Vec<V>> {
    V plus(V other);
    V times(double k);
}
```

## Quick check: four collections

Which of these are closed under both adding and scaling, and which rule or rules fail for the others?

(a) All columns of four real numbers.

(b) Points on the line $y = x + 1$.

(c) Points with both coordinates integers.

(d) Points on the line $y = 2x$.

> **Answers.**
>
> (a) Closed under both. Add or scale a column of four real numbers and you still have four real numbers.
>
> (b) Fails both. $(0, 1)$ and $(1, 2)$ are on the line. Their sum is $(1, 3)$, but $1 + 1 = 2$, not 3, so it is off the line. And $0 \times (0, 1) = (0, 0)$, but $0 + 1 = 1$, not 0, so it is off the line too.
>
> (c) Closed under adding, not scaling. $\tfrac{1}{2} \times (1, 1) = (\tfrac{1}{2}, \tfrac{1}{2})$, which has non-integer coordinates.
>
> (d) Closed under both. If $y_1 = 2x_1$ and $y_2 = 2x_2$, then $y_1 + y_2 = 2(x_1 + x_2)$, so the sum is on the line. And $\lambda y_1 = 2(\lambda x_1)$, so a scaled point is on the line too.

## Polynomials are vectors

The definition is deliberately wide. Some things worth adding and scaling are not lists of numbers at all.

The **degree** of a polynomial is the highest power of $x$ whose coefficient is not zero. A polynomial of degree at most 2 has the form $ax^2 + bx + c$, where $a$, $b$, $c$ are any real numbers (zeros allowed, so the zero polynomial is included).

Can you add $-x^2 + 3x + 1$ and $2x^2 + x - 3$ and stay in this collection?

```figure
poly
Adding two polynomials column by column, and scaling one by 2. The coefficients are shown in three columns.
```

Match up the powers. The $x^2$ coefficients: $-1 + 2 = 1$. The $x$ coefficients: $3 + 1 = 4$. The constant terms: $1 - 3 = -2$. The sum is $x^2 + 4x - 2$, which still has the form $ax^2 + bx + c$.

Scale the first polynomial by 2: $-2x^2 + 6x + 2$. Again the same form.

For any two polynomials of this kind:

$$
\begin{aligned}
&(a_1 x^2 + b_1 x + c_1) \\
+\; &(a_2 x^2 + b_2 x + c_2) \\
=\; &(a_1 + a_2)x^2 \\
&+ (b_1 + b_2)x \\
&+ (c_1 + c_2)
\end{aligned}
$$

Each pair of coefficients adds, and the result is still of the form $ax^2 + bx + c$. Scaling by $\lambda$ multiplies each coefficient ($\lambda a$, $\lambda b$, $\lambda c$), keeping the form. So polynomials of degree at most 2 are closed under both operations, and each one is a vector. Under adding and scaling, a polynomial behaves exactly like its list of coefficients $(a, b, c)$.

The phrase "at most" matters. Polynomials of degree *exactly* 2 are not closed under adding, because the $x^2$ terms can cancel: $(x^2 + 1) + (-x^2 + x) = x + 1$, which has degree 1. They are not closed under scaling either: multiplying by 0 gives the zero polynomial, which has no $x^2$ term.

## Matrices of one shape are vectors

A [matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/01-why-linear-algebra/) is a table of numbers in rows and columns; a data set is one. Two matrices of the same shape add entry by entry. Scaling multiplies every entry.

$$
\begin{bmatrix} 1 & 2 \\ 0 & 3 \end{bmatrix}
+ \begin{bmatrix} 2 & -1 \\ 4 & 1 \end{bmatrix}
= \begin{bmatrix} 3 & 1 \\ 4 & 4 \end{bmatrix}
$$

The entries: $1 + 2$, $2 - 1$, $0 + 4$, $3 + 1$.

$$
3 \begin{bmatrix} 1 & 2 \\ 0 & 3 \end{bmatrix}
= \begin{bmatrix} 3 & 6 \\ 0 & 9 \end{bmatrix}
$$

The result always has the same shape as the input, here 2 rows by 2 columns. So all matrices of one fixed shape, with real entries, are closed under both operations. They are vectors too.

The shape must be fixed. A 2-by-2 matrix plus a 2-by-3 matrix is not defined: some entries have no partner.

## One point, three ways to write it

The school arrow and the column of numbers are really the same thing, written differently.

Take the point $P(3, 2)$ and the origin $O$ where the axes cross. Move 3 units along the x axis: that is $3\hat{i}$. From there, 2 units up: that is $2\hat{j}$. The arrow from $O$ to $P$ is their sum, written $\overline{OP} = 3\hat{i} + 2\hat{j}$ (said "vector O P"). This arrow is the **position vector** of the point: the arrow from the origin to it.

```figure
point
The point P at (3, 2), reached by 3 i hat along the x axis and 2 j hat upward. The same thing written as a point, a position vector, and a column vector.
```

A **column vector** stacks the same numbers in one column, the way a matrix holds them. For any point in the plane:

$$
\begin{aligned}
&P(a, b) \to \overline{OP} = a\hat{i} + b\hat{j} \\
&\to \begin{bmatrix} a \\ b \end{bmatrix}
\end{aligned}
$$

The point says *where*. The position vector gives an *arrow to there*. The column vector keeps only *the numbers*.

Adding arrows works geometrically: place the tail of the second at the tip of the first. The result is the same as adding columns:

$$
\begin{bmatrix} 3 \\ 0 \end{bmatrix}
+ \begin{bmatrix} 0 \\ 2 \end{bmatrix}
= \begin{bmatrix} 3 \\ 2 \end{bmatrix}
$$

This is the sum drawn in the figure. The same is true for any two arrows in the plane, and columns of two numbers are closed under both adding and scaling. So school vectors pass the new test: the wider definition includes them.

In three dimensions the point $P(a, b, c)$ gives a column of three numbers, matching $a\hat{i} + b\hat{j} + c\hat{k}$. Past three dimensions, no arrow can be drawn, but the column still works. One house from the table, written as a column (2, 1, 4.5, 48), is a point in four dimensions. Each column of a matrix is a vector, and the column form is the one used from here on.

## What comes later

Most of this course works with column vectors of $n$ real numbers, the space [$\mathbb{R}^n$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/): data, features, model weights.

The [full definition of a vector space](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/02-vector-spaces/) has eight rules. Closure under adding is the first in that list; $\bar{x} + \bar{y} = \bar{y} + \bar{x}$ is another.

The line $y = 2x$ lives inside the plane, a bigger vector space, and is closed under adding and scaling itself. A smaller vector space sitting inside a bigger one is called a [subspace](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/).

## Symbols

| Symbol | Said | Meaning |
| --- | --- | --- |
| $\bar{x}$, $\bar{y}$ | "x bar", "y bar" | a vector |
| $\in$ | "is in" | is a member of |
| $\lambda$ | "lambda" | a scalar |
| $\mathbb{R}$ | "R" | all real numbers |
| $\hat{i}$, $\hat{j}$, $\hat{k}$ | "i hat", "j hat", "k hat" | length 1 along each axis |
| $\overline{OP}$ | "vector O P" | arrow from O to P |

## What to remember

- A vector is a member of a collection closed under adding and scaling, with any real number as the scalar.
- A vector space is such a collection, once the further rules hold too. It always contains the zero vector, since the scalar may be 0.
- Pass the test: columns of one length, arrows in the plane or in space, polynomials of degree at most 2, matrices of one shape.
- Fail the test: points on the two axes, points with no negative coordinate, integer-coordinate points, polynomials of degree exactly 2.
- $P(a, b)$, $a\hat{i} + b\hat{j}$, and the column of $a$ and $b$ are three ways to write the same two numbers.
- Past three dimensions, only the column is left.

## Test yourself

1. For each collection, say whether it is closed under adding and whether it is closed under scaling. Where one fails, give a failing case. (a) Points in the plane with $y \ge 0$. (b) All matrices with 2 rows and 3 columns. (c) Polynomials $ax^2 + bx + c$ with $c = 0$. (d) The same polynomials but with $c = 1$.

2. Add $3x^2 - x + 4$ and $-3x^2 + 2x + 1$, then scale the sum by $-2$. Are both results in the collection of polynomials of degree at most 2? Are they in the collection of degree exactly 2?

3. Sketch $P(-1, 2)$, the two arrows along the axis directions that reach it, and its position vector. Write it with $\hat{i}$ and $\hat{j}$, and as a column vector.

4. Find the error: "The polynomials of degree exactly 2 are closed under adding, because $(x^2 + 1) + (x^2 + 2) = 2x^2 + 3$, which has degree 2."

5. Build a collection of points in the plane that is closed under adding but not under scaling. Do not use the first quadrant or the integer-coordinate points.

6. Are points on the line [$x + 2y = 4$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/) closed under adding? What about points on $x + 2y = 0$?

> **Answers.**
>
> 1. (a) Closed under adding (non-negative plus non-negative stays non-negative), not under scaling: $-1 \times (0, 1) = (0, -1)$, which has $y < 0$. (b) Closed under both; the result is always 2 rows by 3 columns. (c) Closed under both; the constant term stays 0 through adding and scaling. (d) Neither. Adding: $(x^2 + 1) + (x + 1) = x^2 + x + 2$, constant term 2. Scaling: times 3 gives constant term 3.
> 2. Add the coefficients: $3 - 3 = 0$, $-1 + 2 = 1$, $4 + 1 = 5$. The sum is $x + 5$. Scaled by $-2$: $-2x - 10$. Both have $a = 0$, so both are in the collection of degree at most 2. Neither has degree exactly 2.
> 3. One unit to the left along the x axis, then 2 units up. The position vector is $-\hat{i} + 2\hat{j}$. The column vector is $-1$ above $2$.
> 4. The sum is correct, but one working example does not prove that every pair works. A single counterexample disproves it: $(x^2 + 1) + (-x^2 + x) = x + 1$, which has degree 1, not 2.
> 5. One answer: all points where both coordinates are even integers. Even plus even is even, so adding stays inside. But $\tfrac{1}{2} \times (2, 2) = (1, 1)$, which does not have even coordinates, so scaling fails.
> 6. Points on $x + 2y = 4$ are not closed under adding. $(4, 0)$ and $(0, 2)$ are on the line, but their sum $(4, 2)$ gives $4 + 4 = 8$, not 4. Points on $x + 2y = 0$ are closed under both: any point on the line gives $x + 2y = 0$, so a sum gives $0 + 0 = 0$ and a scaled point gives $\lambda \times 0 = 0$. Solutions of any linear system with [every right side zero](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/) have this property.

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
