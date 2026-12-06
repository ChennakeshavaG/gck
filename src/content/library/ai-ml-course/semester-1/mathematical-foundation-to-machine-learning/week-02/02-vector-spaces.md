---
title: "[Draft] Vector spaces: the eight rules"
date: 2026-11-15
description: "What makes a set of objects a vector space: two operations, five rules for adding and three for scaling, why arrows, polynomials, columns of numbers and matrices all pass, and the proof for columns of n numbers."
---

A vector space is a set of objects that can be added together and multiplied by numbers, where both operations obey eight fixed rules. In machine learning every column of a data set is such an object: one feature, recorded for every row ([What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/)). Preparing data adds columns and multiplies them by numbers, as feature scaling does ([Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/)). The eight rules say when that is safe: every result is again a column, and the usual algebra works on it. Week 1 called a vector anything whose sums and multiples stay in its collection ([What a vector is](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/)); the eight rules make that exact, and five of them come from groups ([Binary operations and groups](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/01-from-operations-to-groups/)).

## A set with two operations

A vector space starts from a set $V$ and two operations on it. Addition takes two members of $V$ and gives a member of $V$. Scalar multiplication takes a real number and a member of $V$ and gives a member of $V$.

```figure
ops
Addition takes both of its inputs from V. Scalar multiplication takes one input, the number, from outside V. Both results land inside V.
```

Addition is called the **inner operation**, because both of its operands come from inside $V$. Scalar multiplication is the **outer operation**, because one operand, the number, comes from outside. It is written $\lambda \cdot x$ or just $\lambda x$, where $\lambda$ (said "lambda") is the number and $x$ the member of $V$. A number used this way is a **scalar**: multiplying by 2 scales an arrow to twice its length.

The scalars must come from a set of numbers in which adding, subtracting, multiplying and dividing (except by 0) always give a number of the same set. Such a set is called a **field**. The real numbers $\mathbb{R}$ are a field, and here the scalars are always real numbers, so every space is a real vector space.

Both results landing in $V$ is closure, the first group rule of the previous post, once for each operation: $x + y \in V$ and $\lambda x \in V$ for all members $x, y$ of $V$ and every real $\lambda$. The sign $\in$ is said "is in". The scalar may be any real number, 0 and negative numbers included, so $0 \cdot x$ and $(-1) \cdot x$ must be in $V$ as well.

## The eight rules

Two lists of rules decide whether $V$ is a vector space. With addition alone, $(V, +)$ must be an abelian group ([Binary operations and groups](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/01-from-operations-to-groups/)): five rules. Scalar multiplication then adds three more.

| Rule | In symbols |
| --- | --- |
| 1. closure | $x + y \in V$ |
| 2. associativity | $x + (y + z) = (x + y) + z$ |
| 3. identity | $x + 0 = x$ |
| 4. inverse | $x + (-x) = 0$ |
| 5. commutativity | $x + y = y + x$ |
| 6. distributivity | $\lambda(x + y) = \lambda x + \lambda y$ |
| | $(\lambda + \psi)x = \lambda x + \psi x$ |
| 7. associativity | $\lambda(\psi x) = (\lambda\psi)x$ |
| 8. neutral element | $1 \cdot x = x$ |

Here $x$, $y$ and $z$ are any members of $V$, and $\lambda$ and $\psi$ (said "psi") are any real numbers. In rules 3 and 4, $0$ is the **zero vector**, also called the **additive identity**, the member of $V$ that changes nothing when added, and $-x$ is the member that adds to $x$ to give the zero vector. Rule 6 has two forms: a number times a sum of vectors, and a sum of numbers times a vector. They are sometimes called left and right distributivity.

```figure
rulepics
Rules 5, 4 and 6 (both forms) in the plane, with a = (1, 1) and b = (2, −1); dashed arrows are b and its multiples. Going along a then b, or b then a, ends at the same point. Doubling the sum gives the same arrow as adding the doubled arrows. In the last panel 1a, 2a and 3a lie on one line, so they are drawn side by side.
```

The other rules need no picture: every result is an arrow in the plane, $(a + b) + c$ and $a + (b + c)$ walk the same three arrows, $2(3a)$ is $6a$, and $1 \cdot a$ is $a$.

Textbooks count the same rules in two ways. Above, the five group rules come first and distributivity counts once. Many books leave closure out of the list, because calling $+$ an operation on $V$ already says that its results are in $V$, and count the two forms of distributivity apart. That gives four rules for addition and four for scaling.

| Rule | Count of 5 + 3 | Count of 4 + 4 |
| --- | --- | --- |
| closure under $+$ | 1 | assumed |
| associativity of $+$ | 2 | 1 |
| zero vector | 3 | 2 |
| inverse | 4 | 3 |
| commutativity | 5 | 4 |
| $\lambda(x + y)$ form | 6 | 5 |
| $(\lambda + \psi)x$ form | 6 | 6 |
| associativity of scaling | 7 | 7 |
| $1 \cdot x = x$ | 8 | 8 |
| closure under scaling | not listed | assumed |

Both counts describe the same spaces. Closure under scaling is in neither list, yet every example below checks it, because it is part of what the outer operation is.

An identity appears in both lists, rule 3 for addition and rule 8 for scaling. Before opening the answer, say whether they are the same thing.

> **Answers.**
>
> They are different. Rule 3's identity is the zero vector, a member of $V$, which changes nothing when added: $x + 0 = x$. Rule 8's is the number 1, a scalar from outside $V$, which changes nothing when it multiplies: $1 \cdot x = x$. Each operation has its own neutral element. In the plane they are the arrow $(0, 0)$ and the number 1.

## What a vector is now

Before reading on, say in one sentence what a vector is. A column of numbers is a fair first answer, and so is an arrow; the definition below covers both and more.

A vector was first met as an arrow: in physics, a quantity with a magnitude (a size) and a direction. The point $(2, 3)$ gives the arrow from the origin to it, written $2\hat{i} + 3\hat{j}$ or as the column below, where $\hat{i}$ and $\hat{j}$ (said "i hat" and "j hat") are arrows of length 1 along the $x$ and $y$ axes ([What a vector is](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/)).

$$
2\hat{i} + 3\hat{j} = \begin{bmatrix} 2 \\ 3 \end{bmatrix}
$$

Arrows add part by part, the $\hat{i}$ parts together and the $\hat{j}$ parts together. With $a = \hat{i} + \hat{j}$ and $b = 2\hat{i} - \hat{j}$, the arrows of the figure above:

$$
\begin{aligned}
a + b &= (\hat{i} + \hat{j}) + (2\hat{i} - \hat{j}) \\
&= 3\hat{i} + 0\hat{j} \\
\lambda a &= \lambda\hat{i} + \lambda\hat{j}
\end{aligned}
$$

Both results are arrows again. Magnitude and direction describe arrows only, and many useful collections have neither. What the definition keeps is the behaviour: take a collection of objects of any kind; if the sum of any two members and every multiple of a member stay in the collection, and the eight rules hold, the collection is a vector space and its members are **vectors**. A vector is a member of a vector space, whatever it looks like.

```figure
kinds
Three collections, each with the same two operations. In every box, the sum of two members and three times a member are again members of the same box.
```

For a Java reader, the definition is an interface. Any class with an `add` and a `scale` method whose objects pass eight tests, one per rule, is a vector space, whatever the objects hold.

## Polynomials

Polynomials add by collecting equal powers of $x$. Take $a = 2x^2 + 3x + 2$ and $b = x - 3$:

$$
\begin{aligned}
a + b &= 2x^2 + (3x + x) + (2 - 3) \\
&= 2x^2 + 4x - 1 \\
3a &= 6x^2 + 9x + 6
\end{aligned}
$$

$b$ has no $x^2$ term, so the collection must be chosen with care. Before looking at the figure, decide whether the polynomials of degree exactly 2 form a vector space. Try adding $x^2 + x$ and $-x^2 + 1$.

```figure
degree
The same sum and multiple in two candidate collections. With degree exactly 2, x + 1 and 0 fall outside. With degree at most 2, both stay inside.
```

The collection that works is the **polynomials of degree at most 2**: every $c_2 x^2 + c_1 x + c_0$ with real numbers $c_2, c_1, c_0$, any of which may be 0. Its zero vector is the zero polynomial, $0$, and the inverse of $a$ is $-2x^2 - 3x - 2$.

Such a polynomial is fixed by its three numbers, and adding or scaling polynomials does to those numbers exactly what adding or scaling columns of three numbers does. Listing $(c_2, c_1, c_0)$, $a$ is $(2, 3, 2)$, $b$ is $(0, 1, -3)$, and $a + b$ is $(2, 4, -1)$.

## Columns, rows and n-tuples

Columns of numbers add entry by entry and scale entry by entry:

$$
\begin{bmatrix} 2 \\ 3 \end{bmatrix} + \begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 3 \\ 4 \end{bmatrix},
\qquad
\lambda \begin{bmatrix} 2 \\ 3 \end{bmatrix} = \begin{bmatrix} 2\lambda \\ 3\lambda \end{bmatrix}
$$

Each result again has two entries, so the columns of two real numbers form a collection: the plane, $\mathbb{R}^2$, with its $x$ and $y$ axes. Columns of three numbers are the points of space, $\mathbb{R}^3$, with $x$, $y$ and $z$ axes, and they form a collection of their own. A column of two numbers is never added to a column of three.

```figure
table
One column of a data set is a vector with one entry per row. The transpose writes it as a row, and round brackets write it as a 3-tuple.
```

A data set with $n$ rows has columns of $n$ numbers, so each column is a vector with $n$ entries. The **transpose** ([Writing a system as a matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/)) turns a column into a row, a **row vector**:

$$
\begin{bmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{bmatrix}^{T}
= \begin{bmatrix} x_1 & x_2 & \cdots & x_n \end{bmatrix}
$$

The same numbers in round brackets, $(x_1, x_2, \dots, x_n)$, are an **$n$-tuple**: $n$ numbers in a fixed order. All three forms hold the same numbers in the same order, and these notes often write $(2, 3)$ to save space. Standardizing a column in feature scaling subtracts its mean from every entry, then divides by one number: a vector minus a vector, then a scalar multiple.

## Proof for columns of n numbers

$\mathbb{R}^n$ (said "R n") is the set of all $n$-tuples of real numbers ([Linear equations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/)). Its two operations work entry by entry:

$$
\begin{aligned}
x + y &= (x_1 + y_1, \dots, x_n + y_n) \\
\lambda x &= (\lambda x_1, \dots, \lambda x_n)
\end{aligned}
$$

$x_i$, said "x i", is the entry in position $i$, for $i$ from 1 to $n$. Every rule for vectors in $\mathbb{R}^n$ comes down to the same rule for real numbers, applied in each position.

| Rule | Why it holds in $\mathbb{R}^n$ |
| --- | --- |
| closure under $+$ | $x_i + y_i$ is real, $n$ entries |
| associativity | $x_i + (y_i + z_i) = (x_i + y_i) + z_i$ |
| zero vector | $(0, \dots, 0)$: $x_i + 0 = x_i$ |
| inverse | $(-x_1, \dots, -x_n)$ is in $\mathbb{R}^n$ |
| commutativity | $x_i + y_i = y_i + x_i$ |
| closure under scaling | $\lambda x_i$ is real, $n$ entries |
| distributivity | $\lambda(x_i + y_i) = \lambda x_i + \lambda y_i$ |
| | $(\lambda + \psi)x_i = \lambda x_i + \psi x_i$ |
| associativity | $\lambda(\psi x_i) = (\lambda\psi)x_i$ |
| neutral element | $1 \cdot x_i = x_i$ |

Here is the first distributive law in full, in one position $i$. $[v]_i$ means the entry of $v$ in position $i$.

$$
\begin{aligned}
[\lambda(x + y)]_i &= \lambda(x_i + y_i) && \text{by + and } \cdot \\
&= \lambda x_i + \lambda y_i && \text{real numbers} \\
&= [\lambda x + \lambda y]_i && \text{by } \cdot \text{ and +}
\end{aligned}
$$

Every position agrees, so the two vectors are equal. With $\lambda = 2$, $x = (1, 1)$ and $y = (2, -1)$, both sides are $(6, 0)$, as the third panel of the rules figure draws.

All eight rules hold, for every $n$, so $\mathbb{R}^n$ with these operations is a vector space.

## Matrices of one size

The set of all $m \times n$ matrices ($m$ rows and $n$ columns), added entry by entry and scaled entry by entry, is also a vector space. The proof is the one for $\mathbb{R}^n$: an $m \times n$ matrix is $mn$ real numbers in a fixed arrangement, and both operations work on each entry alone. The zero vector is the **zero matrix** $O$, every entry 0, and the inverse of $A$ is $-A$, every entry negated.

The identity matrix $I$ ([Finding the inverse](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/)) is not the zero vector of this space. $I$ changes nothing when it multiplies a matrix; added, it changes the diagonal. Before opening the answer, find $A + O$ and $A + I$ for this $A$:

$$
A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}
$$

> **Answers.**
>
> $$
> \begin{aligned}
> A + O &= \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix} + \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix} \\
> A + I &= \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix} + \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 2 & 2 \\ 3 & 5 \end{bmatrix}
> \end{aligned}
> $$

Matrix addition is commutative, $A + B = B + A$, for every pair of the same size, because each entry is a sum of two real numbers. Matrix multiplication is not commutative: in general $AB \neq BA$. With these two matrices:

$$
C = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}, \quad
D = \begin{bmatrix} 1 & 0 \\ 1 & 1 \end{bmatrix}
$$

$$
\begin{aligned}
CD &= \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}, \quad
DC = \begin{bmatrix} 1 & 1 \\ 1 & 2 \end{bmatrix} \\
C + D &= D + C = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}
\end{aligned}
$$

The top left entry of $CD$ is row 1 of $C$ times column 1 of $D$, $1 \cdot 1 + 1 \cdot 1 = 2$; of $DC$, it is $1 \cdot 1 + 0 \cdot 0 = 1$.

Matrix multiplication is not one of the two operations of this vector space, so it does not have to commute. Only addition and scaling count, and both obey the eight rules. So both examples, $\mathbb{R}^n$ and the $m \times n$ matrices, are vector spaces. A smaller vector space that sits inside a bigger one is a subspace ([Subspaces, and the null space of a matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/)).

## Symbols

| Symbol | Said | Means |
| --- | --- | --- |
| $V$ | "V" | the set whose members are the vectors |
| $\lambda$, $\psi$ | "lambda", "psi" | real numbers used as scalars |
| $\in$ | "is in" | is a member of |
| $0$ | "zero vector" | the member that changes nothing when added |
| $-x$ | "minus x" | the inverse of $x$ |
| $\hat{i}$, $\hat{j}$ | "i hat", "j hat" | arrows of length 1 along the axes |
| $x^T$ | "x transpose" | the column $x$ written as a row |
| $\mathbb{R}^n$ | "R n" | all $n$-tuples of real numbers |
| $x_i$, $[v]_i$ | "x i" | the entry in position $i$ |
| $O$, $I$ | "zero matrix", "identity matrix" | all zeros; ones on the diagonal |

## What to remember

- A vector space is a set $V$ with addition and scalar multiplication, where every sum and every multiple stays in $V$ and eight rules hold.
- Five rules make $(V, +)$ an abelian group; three more govern scaling: distributivity in two forms, associativity, and $1 \cdot x = x$.
- Books count the rules as 5 + 3 or 4 + 4; the spaces they describe are the same. Closure under scaling is always required.
- The zero vector is the identity for addition; the number 1 is the identity for scaling.
- A vector is any member of a vector space: an arrow, a column of numbers, a polynomial of degree at most 2, a matrix.
- $\mathbb{R}^n$ is a vector space because each rule holds for real numbers in each position.
- The $m \times n$ matrices form a vector space with the zero matrix as zero vector; matrix multiplication plays no part in it.

## Test yourself

1. Is the set of all points $(x, y)$ with $x \geq 0$, with the usual operations, a vector space? Name the first rule that fails, with an example.
2. With $\lambda = 3$, $a = (1, 2, 0)$ and $b = (3, -1, 4)$, work out $\lambda(a + b)$ and $\lambda a + \lambda b$.
3. Find the error: "For adding $2 \times 2$ matrices the identity is $I$, because $AI = A$ for every $A$."
4. Write two polynomials of degree exactly 2 whose sum is the number 5.
5. Sketch $a = (1, 1)$, $b = (2, -1)$, $a + b$ and $-a$ on one pair of axes, and mark the zero vector.
6. From post 01: why is $(\mathbb{N}_0, +)$ not a group? Which of the eight rules does the same failure break?

> **Answers.**
>
> 1. No. Rule 4, the inverse, fails first: $(1, 0)$ is in the set, but its inverse $(-1, 0)$ is not. Closure under scaling fails too: $(-1) \cdot (1, 0) = (-1, 0)$.
> 2. $a + b = (4, 1, 4)$, so $3(a + b) = (12, 3, 12)$. $3a = (3, 6, 0)$ and $3b = (9, -3, 12)$, which add to $(12, 3, 12)$. Both sides agree, as distributivity says.
> 3. $AI = A$ is about multiplication. For addition the identity is the zero matrix $O$: $A + O = A$, while $A + I$ adds 1 to each diagonal entry.
> 4. One answer: $x^2 + x + 2$ and $-x^2 - x + 3$. Their sum, 5, has degree 0, so the polynomials of degree exactly 2 are not closed under addition.
> 5. $a$ points up and right to $(1, 1)$, $b$ down and right to $(2, -1)$, $a + b$ along the $x$ axis to $(3, 0)$, and $-a$ down and left to $(-1, -1)$. The zero vector is the origin.
> 6. In $(\mathbb{N}_0, +)$ only 0 has an inverse: 2 would need $-2$, which is not in $\mathbb{N}_0$. That is rule 4, the inverse rule. A set that loses its negatives also fails closure under scaling, since $(-1) \cdot 2$ is not in it.

## Figures

```html figure=ops
<svg viewBox="0 0 300 220" role="img" aria-label="Two panels. Addition: two members x and y of the set V give x plus y, also in V. Scalar multiplication: the number 2, from outside V, and the member x of V give 2x, also in V.">
  <style>.ops-set { fill: none; stroke: var(--muted); } .ops-new { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="ops-h" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">addition</text>
  <ellipse class="ops-set" cx="170" cy="62" rx="118" ry="30"/>
  <text class="fig-note" x="8" y="66">set V</text>
  <text class="fig-note" x="100" y="54" text-anchor="middle">x</text>
  <text class="fig-note" x="100" y="80" text-anchor="middle">y</text>
  <path class="fig-line" d="M108 51 L212 63" marker-end="url(#ops-h)"/>
  <path class="fig-line" d="M108 77 L212 69" marker-end="url(#ops-h)"/>
  <rect class="ops-new" x="214" y="55" width="52" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="240" y="70" text-anchor="middle">x + y</text>
  <path class="fig-line" d="M8 102 H292"/>
  <text class="fig-text" x="8" y="122">scaling</text>
  <rect class="fig-box" x="8" y="142" width="56" height="34" rx="4"/>
  <text class="fig-text" x="36" y="163" text-anchor="middle">2</text>
  <text class="fig-note" x="36" y="194" text-anchor="middle">a number</text>
  <ellipse class="ops-set" cx="190" cy="166" rx="98" ry="30"/>
  <text class="fig-note" x="130" y="170" text-anchor="middle">x</text>
  <path class="fig-line" d="M138 166 L226 166" marker-end="url(#ops-h)"/>
  <path class="fig-line" d="M64 150 Q140 124 230 154" marker-end="url(#ops-h)"/>
  <rect class="ops-new" x="228" y="155" width="36" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="246" y="170" text-anchor="middle">2x</text>
  <text class="fig-note" x="190" y="212" text-anchor="middle">set V</text>
</svg>
```

```html figure=rulepics
<svg viewBox="0 0 300 268" role="img" aria-label="Four small plots with a equal to (1, 1) and b equal to (2, minus 1). First: a then b and b then a both end at a plus b, (3, 0). Second: a and minus a point in opposite directions from the origin, which is the zero vector. Third: 2a then 2b ends at (6, 0), the same point as 2 times (a plus b). Fourth: 1a then 2a ends at 3a, (3, 3).">
  <style>.rulepics-ax { fill: none; stroke: var(--line); } .rulepics-v { fill: none; stroke: var(--fg); stroke-width: 1.5; } .rulepics-w { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; } .rulepics-r { fill: none; stroke: var(--accent); stroke-width: 1.5; } .rulepics-zero { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .rulepics-lead { fill: none; stroke: var(--muted); } .rulepics-hf { fill: var(--fg); } .rulepics-haf { fill: var(--accent); }</style>
  <defs><marker id="rulepics-h" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="rulepics-hf" d="M0 0 L8 4 L0 8 z"/></marker><marker id="rulepics-ha" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="rulepics-haf" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">a + b = b + a</text>
  <path class="rulepics-ax" d="M15.4 82.1 H136.1 M32.4 117.8 V31.1"/>
  <path class="rulepics-v" d="M32.4 82.1 L49.4 65.1" marker-end="url(#rulepics-h)"/>
  <path class="rulepics-w" d="M49.4 65.1 L83.4 82.1" marker-end="url(#rulepics-h)"/>
  <path class="rulepics-w" d="M32.4 82.1 L66.4 99.1" marker-end="url(#rulepics-h)"/>
  <path class="rulepics-v" d="M66.4 99.1 L83.4 82.1" marker-end="url(#rulepics-h)"/>
  <path class="rulepics-r" d="M32.4 82.1 L83.4 82.1" marker-end="url(#rulepics-ha)"/>
  <text class="fig-note" x="31.9" y="71.6">a</text>
  <text class="fig-note" x="41.4" y="104">b</text>
  <text class="fig-text" x="87.4" y="86.1">a + b</text>
  <path class="fig-line" d="M148 8 V264 M8 136 H292"/>
  <text class="fig-text" x="154" y="16">a + (−a) = 0</text>
  <path class="rulepics-ax" d="M161.4 82.1 H282.1 M178.4 117.8 V31.1"/>
  <path class="rulepics-v" d="M178.4 82.1 L195.4 65.1" marker-end="url(#rulepics-h)"/>
  <path class="rulepics-v" d="M178.4 82.1 L161.4 99.1" marker-end="url(#rulepics-h)"/>
  <circle class="rulepics-zero" cx="178.4" cy="82.1" r="3.5"/>
  <text class="fig-note" x="199.4" y="65.1">a</text>
  <text class="fig-note" x="164" y="112">−a</text>
  <path class="rulepics-lead" d="M182 86 L196 98"/>
  <text class="fig-text" x="198" y="106">zero vector</text>
  <text class="fig-text" x="8" y="152">2(a + b) = 2a + 2b</text>
  <path class="rulepics-ax" d="M15.4 218.1 H136.1 M32.4 253.8 V167.1"/>
  <path class="rulepics-v" d="M32.4 218.1 L66.4 184.1" marker-end="url(#rulepics-h)"/>
  <path class="rulepics-w" d="M66.4 184.1 L134.4 218.1" marker-end="url(#rulepics-h)"/>
  <path class="rulepics-r" d="M32.4 218.1 L134.4 218.1" marker-end="url(#rulepics-ha)"/>
  <text class="fig-note" x="36" y="192">2a</text>
  <text class="fig-note" x="106" y="196">2b</text>
  <text class="fig-text" x="36" y="233">2(a + b)</text>
  <text class="fig-text" x="154" y="152">(1 + 2)a = 1a + 2a</text>
  <path class="rulepics-ax" d="M161.4 218.1 H282.1 M178.4 253.8 V167.1"/>
  <path class="rulepics-v" d="M174.9 214.6 L191.9 197.6" marker-end="url(#rulepics-h)"/>
  <path class="rulepics-v" d="M191.9 197.6 L225.9 163.6" marker-end="url(#rulepics-h)"/>
  <path class="rulepics-r" d="M181.9 221.6 L232.9 170.6" marker-end="url(#rulepics-ha)"/>
  <text class="fig-note" x="173" y="204" text-anchor="end">1a</text>
  <text class="fig-note" x="190" y="174">2a</text>
  <text class="fig-text" x="237.4" y="175.1">3a</text>
</svg>
```

```html figure=kinds
<svg viewBox="0 0 300 248" role="img" aria-label="Three boxes. Columns of two numbers: (2, 3) plus (1, 1) is (3, 4), and 3 times (2, 3) is (6, 9). Polynomials: a is 2x squared plus 3x plus 2, b is x minus 3, a plus b is 2x squared plus 4x minus 1, and 3a is 6x squared plus 9x plus 6. Two by two matrices: rows 1 2 and 0 1, plus rows 0 1 and 3 1, give rows 1 3 and 3 2; 3 times the first matrix gives rows 3 6 and 0 3. Every result is in the same box.">
  <style>.kinds-set { fill: none; stroke: var(--muted); } .kinds-br { fill: none; stroke: var(--fg); } .kinds-new { fill: var(--surface); stroke: var(--accent); }</style>
  <rect class="kinds-set" x="4" y="4" width="292" height="72" rx="8"/>
  <text class="fig-note" x="14" y="22" text-anchor="start">columns of 2 numbers</text>
  <path class="kinds-br" d="M28 36 H25 V70 H28 M40 36 H43 V70 H40"/>
  <text class="fig-note" x="34" y="48" text-anchor="middle">2</text>
  <text class="fig-note" x="34" y="64" text-anchor="middle">3</text>
  <text class="fig-note" x="62" y="60" text-anchor="middle">+</text>
  <path class="kinds-br" d="M84 36 H81 V70 H84 M96 36 H99 V70 H96"/>
  <text class="fig-note" x="90" y="48" text-anchor="middle">1</text>
  <text class="fig-note" x="90" y="64" text-anchor="middle">1</text>
  <text class="fig-note" x="118" y="60" text-anchor="middle">=</text>
  <rect class="kinds-new" x="131" y="32" width="30" height="42" rx="4" pointer-events="none"/>
  <path class="kinds-br" d="M140 36 H137 V70 H140 M152 36 H155 V70 H152"/>
  <text class="fig-text" x="146" y="48" text-anchor="middle">3</text>
  <text class="fig-text" x="146" y="64" text-anchor="middle">4</text>
  <text class="fig-note" x="180" y="60" text-anchor="middle">3</text>
  <path class="kinds-br" d="M202 36 H199 V70 H202 M214 36 H217 V70 H214"/>
  <text class="fig-note" x="208" y="48" text-anchor="middle">2</text>
  <text class="fig-note" x="208" y="64" text-anchor="middle">3</text>
  <text class="fig-note" x="236" y="60" text-anchor="middle">=</text>
  <rect class="kinds-new" x="249" y="32" width="30" height="42" rx="4" pointer-events="none"/>
  <path class="kinds-br" d="M258 36 H255 V70 H258 M270 36 H273 V70 H270"/>
  <text class="fig-text" x="264" y="48" text-anchor="middle">6</text>
  <text class="fig-text" x="264" y="64" text-anchor="middle">9</text>
  <rect class="kinds-set" x="4" y="84" width="292" height="70" rx="8"/>
  <text class="fig-note" x="14" y="102" text-anchor="start">polynomials</text>
  <text class="fig-note" x="14" y="124" text-anchor="start">a = 2x² + 3x + 2,  b = x − 3</text>
  <text class="fig-text" x="14" y="144" text-anchor="start">a + b = 2x² + 4x − 1</text>
  <text class="fig-text" x="170" y="144" text-anchor="start">3a = 6x² + 9x + 6</text>
  <rect class="kinds-set" x="4" y="162" width="292" height="80" rx="8"/>
  <text class="fig-note" x="14" y="180" text-anchor="start">2 by 2 matrices</text>
  <path class="kinds-br" d="M21 194 H18 V230 H21 M47 194 H50 V230 H47"/>
  <text class="fig-note" x="27" y="208" text-anchor="middle">1</text>
  <text class="fig-note" x="41" y="208" text-anchor="middle">2</text>
  <text class="fig-note" x="27" y="224" text-anchor="middle">0</text>
  <text class="fig-note" x="41" y="224" text-anchor="middle">1</text>
  <text class="fig-note" x="62" y="220" text-anchor="middle">+</text>
  <path class="kinds-br" d="M77 194 H74 V230 H77 M103 194 H106 V230 H103"/>
  <text class="fig-note" x="83" y="208" text-anchor="middle">0</text>
  <text class="fig-note" x="97" y="208" text-anchor="middle">1</text>
  <text class="fig-note" x="83" y="224" text-anchor="middle">3</text>
  <text class="fig-note" x="97" y="224" text-anchor="middle">1</text>
  <text class="fig-note" x="118" y="220" text-anchor="middle">=</text>
  <rect class="kinds-new" x="124" y="190" width="44" height="44" rx="4" pointer-events="none"/>
  <path class="kinds-br" d="M133 194 H130 V230 H133 M159 194 H162 V230 H159"/>
  <text class="fig-text" x="139" y="208" text-anchor="middle">1</text>
  <text class="fig-text" x="153" y="208" text-anchor="middle">3</text>
  <text class="fig-text" x="139" y="224" text-anchor="middle">3</text>
  <text class="fig-text" x="153" y="224" text-anchor="middle">2</text>
  <text class="fig-note" x="180" y="220" text-anchor="middle">3</text>
  <path class="kinds-br" d="M195 194 H192 V230 H195 M221 194 H224 V230 H221"/>
  <text class="fig-note" x="201" y="208" text-anchor="middle">1</text>
  <text class="fig-note" x="215" y="208" text-anchor="middle">2</text>
  <text class="fig-note" x="201" y="224" text-anchor="middle">0</text>
  <text class="fig-note" x="215" y="224" text-anchor="middle">1</text>
  <text class="fig-note" x="236" y="220" text-anchor="middle">=</text>
  <rect class="kinds-new" x="242" y="190" width="44" height="44" rx="4" pointer-events="none"/>
  <path class="kinds-br" d="M251 194 H248 V230 H251 M277 194 H280 V230 H277"/>
  <text class="fig-text" x="257" y="208" text-anchor="middle">3</text>
  <text class="fig-text" x="271" y="208" text-anchor="middle">6</text>
  <text class="fig-text" x="257" y="224" text-anchor="middle">0</text>
  <text class="fig-text" x="271" y="224" text-anchor="middle">3</text>
</svg>
```

```html figure=degree
<svg viewBox="0 0 300 150" role="img" aria-label="Two candidate collections. Degree exactly 2: x squared plus x, added to minus x squared plus 1, gives x plus 1, of degree 1, outside; 0 times x squared plus x gives 0, outside. Degree at most 2: the same two results are inside.">
  <style>.degree-out { fill: var(--surface); stroke: var(--accent); } .degree-in { fill: none; stroke: var(--muted); }</style>
  <text class="fig-text" x="8" y="18">degree exactly 2</text>
  <text class="fig-note" x="8" y="42">(x² + x) + (−x² + 1) = x + 1</text>
  <rect class="degree-out" x="218" y="29" width="74" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="255" y="42" text-anchor="middle">outside</text>
  <text class="fig-note" x="8" y="64">0 · (x² + x) = 0</text>
  <rect class="degree-out" x="218" y="51" width="74" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="255" y="64" text-anchor="middle">outside</text>
  <path class="fig-line" d="M8 80 H292"/>
  <text class="fig-text" x="8" y="100">degree at most 2</text>
  <text class="fig-note" x="8" y="124">(x² + x) + (−x² + 1) = x + 1</text>
  <rect class="degree-in" x="218" y="111" width="74" height="18" rx="4" pointer-events="none"/>
  <text class="fig-note" x="255" y="124" text-anchor="middle">inside</text>
  <text class="fig-note" x="8" y="146">0 · (x² + x) = 0</text>
  <rect class="degree-in" x="218" y="133" width="74" height="16" rx="4" pointer-events="none"/>
  <text class="fig-note" x="255" y="146" text-anchor="middle">inside</text>
</svg>
```

```html figure=table
<svg viewBox="0 0 300 176" role="img" aria-label="A data set with three rows and the columns bedrooms, toilets and cost. The bedrooms column, 2, 3, 4, is highlighted and drawn below as a column vector, then by the transpose as the row 2 3 4, and as the 3-tuple (2, 3, 4).">
  <style>.table-col { fill: var(--surface); stroke: var(--accent); } .table-br { fill: none; stroke: var(--fg); }</style>
  <defs><marker id="table-h" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="table-col" x="10" y="6" width="60" height="80" rx="4" pointer-events="none"/>
  <text class="fig-text" x="40" y="20" text-anchor="middle">bedrooms</text>
  <text class="fig-note" x="110" y="20" text-anchor="middle">toilets</text>
  <text class="fig-note" x="170" y="20" text-anchor="middle">cost</text>
  <path class="fig-line" d="M8 28 H196"/>
  <text class="fig-text" x="40" y="44" text-anchor="middle">2</text>
  <text class="fig-note" x="110" y="44" text-anchor="middle">1</text>
  <text class="fig-note" x="170" y="44" text-anchor="middle">48</text>
  <text class="fig-text" x="40" y="62" text-anchor="middle">3</text>
  <text class="fig-note" x="110" y="62" text-anchor="middle">2</text>
  <text class="fig-note" x="170" y="62" text-anchor="middle">85</text>
  <text class="fig-text" x="40" y="80" text-anchor="middle">4</text>
  <text class="fig-note" x="110" y="80" text-anchor="middle">3</text>
  <text class="fig-note" x="170" y="80" text-anchor="middle">92</text>
  <path class="fig-line" d="M40 88 V98" marker-end="url(#table-h)"/>
  <path class="table-br" d="M34 102 H30 V150 H34 M46 102 H50 V150 H46"/>
  <text class="fig-text" x="40" y="116" text-anchor="middle">2</text>
  <text class="fig-text" x="40" y="132" text-anchor="middle">3</text>
  <text class="fig-text" x="40" y="148" text-anchor="middle">4</text>
  <path class="fig-line" d="M56 128 H104" marker-end="url(#table-h)"/>
  <text class="fig-note" x="80" y="121" text-anchor="middle">T</text>
  <path class="table-br" d="M118 116 H114 V134 H118 M162 116 H166 V134 H162"/>
  <text class="fig-text" x="126" y="130" text-anchor="middle">2</text>
  <text class="fig-text" x="140" y="130" text-anchor="middle">3</text>
  <text class="fig-text" x="154" y="130" text-anchor="middle">4</text>
  <text class="fig-note" x="192" y="130" text-anchor="middle">=</text>
  <text class="fig-text" x="250" y="130" text-anchor="middle">(2, 3, 4)</text>
  <text class="fig-note" x="40" y="168" text-anchor="middle">column</text>
  <text class="fig-note" x="140" y="168" text-anchor="middle">row</text>
  <text class="fig-note" x="250" y="168" text-anchor="middle">3-tuple</text>
</svg>
```
