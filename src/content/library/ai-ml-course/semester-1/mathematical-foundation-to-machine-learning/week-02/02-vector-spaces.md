---
title: "Vector spaces: the eight rules"
date: 2026-11-15
description: "A set with two operations and eight rules that guarantee ordinary algebra works on its members."
---

When you work with a data set, each column of numbers is one [feature](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), recorded for every row. Preparing data means adding columns together and multiplying them by numbers. [Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) does both to a single column. Every time, you need the result to be another column of the same length, and you need ordinary algebra to work on it. Eight rules guarantee that.

An [earlier post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/) defined a vector as a member of a collection whose sums and multiples stay inside. It mentioned "some further rules" and named only two of the eight. Here is the full list.

A vector space, in short, is a set of objects that can be added together and multiplied by numbers, with both operations obeying eight fixed rules. Five of the eight come from [groups](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/01-from-operations-to-groups/).

## A set with two operations

Call the set $V$. It has two operations.

**Addition** takes two members of $V$ and gives one member of $V$. Both inputs come from inside $V$, so this is called the inner operation.

**Scalar multiplication** takes one real number and one member of $V$ and gives one member of $V$. One input, the number, comes from outside $V$, so this is called the outer operation. It is written $\lambda \cdot x$ or $\lambda x$, where $\lambda$ (said "lambda") is the number and $x$ is the member of $V$. The number is called a [scalar](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/): multiplying by 2 scales an arrow to twice its length.

```figure
ops
Addition takes two members of V and gives a member of V. Scalar multiplication takes a number from outside and a member of V and gives a member of V.
```

Both results land in $V$. That is closure, once for each operation:

$$
\begin{aligned}
&x + y \in V \\
&\lambda x \in V \\
&\text{for all } x, y \in V,\;
\lambda \in \mathbb{R}
\end{aligned}
$$

The symbol $\in$ is said "is in". [$\mathbb{R}$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/) stands for the real numbers.

The scalar $\lambda$ can be any real number, including 0 and negatives. So $0 \cdot x$ and $(-1) \cdot x$ must be in $V$ too.

In these notes the scalars are always real numbers, so every space here is a real vector space. Other sets of numbers can also supply the scalars, as long as they form a field.

## Fields: where the scalars come from

Suppose we solve $2x = 3$. We divide both sides by 2 and get $x = \tfrac{3}{2}$. If we were allowed only integers, we could not finish, because $\tfrac{3}{2}$ is not an integer. Scalars have to be added, subtracted, multiplied and divided, and each result has to be a scalar again. A set of numbers where all of this is possible, and where the usual laws of arithmetic hold, is called a **field**.

A set $F$ with an addition and a multiplication is a field when three conditions hold:

1. $(F, +)$ is an [abelian group](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/01-from-operations-to-groups/). Its identity is written 0.
2. $F$ without 0 is an abelian group under multiplication. Its identity is written 1, so $1 \neq 0$.
3. Multiplication distributes over addition: $a(b + c) = ab + ac$ for all $a, b, c \in F$.

Condition 1 makes subtraction possible, because subtracting $a$ means adding its inverse $-a$. Condition 2 makes division possible, because dividing by $a$ means multiplying by its inverse $a^{-1}$. The number 0 is left out of condition 2 because $0 \cdot b$ is always 0 and never 1, so 0 has no inverse to divide by.

### Three sets to check

**The real numbers $\mathbb{R}$ are a field.** The negative of a real number is real. Every real $a \neq 0$ has the inverse $\tfrac{1}{a}$, which is also real. The other laws are the usual laws of arithmetic.

**The rational numbers are a field.** A rational number is a fraction $\tfrac{p}{q}$ of two integers with $q \neq 0$. The set of all of them is written $\mathbb{Q}$. Sums and products of fractions are fractions, and so is the negative of a fraction. When $\tfrac{p}{q}$ is not 0, $p$ is not 0 either, so the inverse $\tfrac{q}{p}$ is also in $\mathbb{Q}$. For example, the inverse of $\tfrac{2}{3}$ is $\tfrac{3}{2}$. The usual laws hold here too, since every rational number is a real number.

**The integers $\mathbb{Z}$ are not a field.** Conditions 1 and 3 hold. Condition 2 fails, because no integer $b$ gives $2b = 1$. The number 2 has no inverse in $\mathbb{Z}$, and one such number is enough to say no.

### A field with two members

A field can be very small. Take $F = \{0, 1\}$. Add and multiply as usual, then keep only the remainder after dividing by 2. The one result that changes is $1 + 1$, which is 2 and leaves the remainder 0.

| $a$ | $b$ | $a + b$ | $a \cdot b$ |
| --- | --- | --- | --- |
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |

Is this a field? We check the three conditions in order.

1. Every sum in the table is 0 or 1, so the set is closed under addition. Adding 0 changes nothing, so 0 is the identity. Since $0 + 0 = 0$ and $1 + 1 = 0$, each member is its own inverse. The rows for $0 + 1$ and $1 + 0$ agree, so addition is commutative. It is also associative, because we can add three integers in any grouping and take the remainder at the end. Condition 1 holds.
2. Without 0, only the number 1 is left. Since $1 \cdot 1 = 1$, it is the identity and its own inverse. Condition 2 holds.
3. The integers obey $a(b + c) = ab + ac$. Taking remainders along the way does not change the final remainder, so the law holds here too. Condition 3 holds.

So $\{0, 1\}$ with these operations is a field. In Java, its addition is `a ^ b` and its multiplication is `a & b` on single bits.

### A vector space over a field

When the scalars come from a field $F$, we say that $V$ is a vector space **over** $F$. The eight rules below stay the same, with "real number" replaced by "member of $F$".

The choice of field matters. Pairs of rational numbers form a vector space over $\mathbb{Q}$. With the same addition and scaling they are not a vector space over $\mathbb{R}$, because $\sqrt{2}$ is then an allowed scalar. The multiple $\sqrt{2} \cdot (1, 0) = (\sqrt{2}, 0)$ is not a pair of rational numbers, so it leaves the set.

## The eight rules

The first five rules govern addition alone: they say that $(V, +)$ is an [abelian group](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/01-from-operations-to-groups/). The remaining three govern scaling. Rules 1 through 5 carry the same numbers as in the groups post.

All rules hold for every $x, y, z \in V$ and all real $\lambda$, $\psi$ ($\psi$ said "psi").

**Addition (rules 1 through 5)**

1. **Closure.** $x + y \in V$
2. **Associativity.** $x + (y + z) = (x + y) + z$
3. **Identity.** $x + 0 = x$
4. **Inverse.** $x + (-x) = 0$
5. **Commutativity.** $x + y = y + x$

**Scaling (rules 6 through 8)**

6. **Distributivity.**
   $\lambda(x + y) = \lambda x + \lambda y$
   and
   $(\lambda + \psi)x = \lambda x + \psi x$
7. **Associativity of scaling.**
   $\lambda(\psi x) = (\lambda\psi)x$
8. **Neutral element.** $1 \cdot x = x$

The $0$ in rules 3 and 4 is the zero vector, also called the additive identity. It is a member of $V$, not the number 0. It changes nothing when added, and there is exactly one zero vector for all $x$. The symbol $-x$ in rule 4 is the member of $V$ that adds to $x$ to give the zero vector. Each $x$ has its own.

Rules 3 and 4 are written with the identity and the inverse on one side only. Rule 5, commutativity, gives the other side for free: $x + 0 = x$ implies $0 + x = x$.

Rule 6 has two forms. The first distributes a number over a sum of vectors. The second distributes a sum of numbers over a single vector. Some books call them left and right distributivity.

Closure under scaling ($\lambda x \in V$) is not in the list of eight. It is always required, as part of what the outer operation means. Every example below checks it.

If even one rule fails, or if scaling can produce something outside $V$, the set is not a vector space.

### The rules as arrows

Take $a = (1, 1)$ and $b = (2, -1)$ in the plane.

```figure
rulepics
Arrows a and b illustrate three rules. Rule 5: a then b and b then a end at the same point. Rule 4: a and minus a are opposite arrows from the origin. Rule 6, first form: 2a then 2b reaches (6, 0), matching 2 times (a plus b). Rule 6, second form: 1a then 2a reaches 3a. Dashed arrows are b and its multiples.
```

**Rule 5 (commutativity).** Walking $a$ then $b$, or $b$ then $a$, reaches the same end point: $(3, 0)$.

**Rule 4 (inverse).** The vector $-a = (-1, -1)$ points opposite to $a$. Their sum is the zero vector, the origin.

**Rule 6, first form (distributivity over vectors).**

$$
\begin{aligned}
2(a + b) &= 2 \cdot (3, 0) \\
&= (6, 0) \\
2a + 2b &= (2, 2) + (4, -2) \\
&= (6, 0)
\end{aligned}
$$

**Rule 6, second form (distributivity over scalars).**

$$
\begin{aligned}
(1 + 2)a &= 3a = (3, 3) \\
1a + 2a &= (1, 1) + (2, 2) = (3, 3)
\end{aligned}
$$

These lie on one line, so the figure draws them side by side.

The other rules need no picture. Rule 1: every result is an arrow in the plane. Rule 2: $(a + b) + c$ and $a + (b + c)$ walk the same three arrows. Rule 3: adding $(0, 0)$ moves nothing. Rule 7: $2(3a) = 6a = (6, 6)$. Rule 8: $1 \cdot a = a$.

### Two identities

There is an identity in both parts of the list. Rule 3 names an identity for addition, and rule 8 names one for scaling. Are they the same thing?

> **Answers.** They are different. Rule 3 gives the zero vector: a member of $V$ that changes nothing when added, $x + 0 = x$. Rule 8 gives the number 1: a scalar from outside $V$ that changes nothing when it multiplies, $1 \cdot x = x$. Each operation has its own neutral element. In the plane, they are the arrow $(0, 0)$ and the number 1.

### Two ways to count the same rules

The 5 + 3 count used here lists closure under addition as rule 1 and counts both forms of distributivity together as rule 6. Many books use a 4 + 4 count instead: they leave closure out of the list (because saying "$+$ is an operation on $V$" already implies it) and count the two forms of distributivity separately.

| rule | 5 + 3 | 4 + 4 |
| --- | --- | --- |
| closure of $+$ | 1 | assumed |
| assoc. of $+$ | 2 | 1 |
| zero vector | 3 | 2 |
| inverse | 4 | 3 |
| commutativity | 5 | 4 |
| $\lambda(x+y)$ form | 6 | 5 |
| $(\lambda+\psi)x$ form | 6 | 6 |
| assoc. of scaling | 7 | 7 |
| $1 \cdot x = x$ | 8 | 8 |

Closure under scaling is assumed in both counts. The two counts define the same vector spaces.

## What counts as a vector

Before reading on, say in one sentence what a vector is. A fair first answer: a column of numbers, or an arrow. The definition below covers both and more.

In physics, a vector is a quantity with magnitude (size) and direction, drawn as an arrow. The point $(2, 3)$ in the plane gives the arrow from the origin to it: 2 along the $x$ axis, 3 along the $y$ axis. The symbols [$\hat{i}$ and $\hat{j}$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/) (said "i hat" and "j hat") are arrows of length 1 along those axes:

$$
2\hat{i} + 3\hat{j}
= \begin{bmatrix} 2 \\ 3 \end{bmatrix}
$$

Arrows add part by part. With the same $a$ and $b$ as before, $a = \hat{i} + \hat{j}$, $b = 2\hat{i} - \hat{j}$:

$$
\begin{aligned}
a + b &= (\hat{i} + \hat{j})
  + (2\hat{i} - \hat{j}) \\
&= 3\hat{i} + 0\hat{j} \\
\lambda a &= \lambda\hat{i}
  + \lambda\hat{j}
\end{aligned}
$$

Both results are arrows again.

But the definition of a vector space asks for no magnitude and no direction. It asks only how members behave under the two operations. A vector is a member of a vector space, whatever it looks like. Take any collection of objects. If the sum of any two members stays in the collection, every real multiple stays in, and the eight rules hold, then the collection is a vector space and its members are vectors.

```figure
kinds
Three collections with the same two operations: columns of two numbers, polynomials, and two-by-two matrices. Every sum and every scalar multiple stays in its own box.
```

If you work in Java, think of it as an interface with methods `add` and `scale`. The eight rules are laws that every implementation must keep for all its objects. What the objects hold inside does not matter. As with [groups](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/01-from-operations-to-groups/), tests on sample objects can find a broken law, but they cannot prove one holds universally.

## Polynomials

Polynomials were [first seen as vectors](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/) in an earlier post. Here $x$ is the variable of the polynomial, not a vector. The names $a$ and $b$ now refer to polynomials, not the arrows from the previous section.

Adding means collecting equal powers. With $a = 2x^2 + 3x + 2$ and $b = x - 3$:

$$
\begin{aligned}
a + b &= 2x^2 + (3x + x)
  + (2 - 3) \\
&= 2x^2 + 4x - 1 \\
3a &= 6x^2 + 9x + 6
\end{aligned}
$$

The degree of a polynomial is the highest power whose coefficient is not zero. The polynomial $b$ has no $x^2$ term, so its degree is 1. That means the collection must be chosen with care.

Consider the polynomials of degree exactly 2. Is that a vector space? Before reading on, try adding $x^2 + x$ and $-x^2 + 1$.

```figure
degree
Two candidate collections. Degree exactly 2: the sum and the zero multiple both land outside. Degree at most 2: both land inside.
```

The answer is no. The sum is $x + 1$, which has degree 1, so it is outside the collection. Also, $0 \cdot (x^2 + x) = 0$, the zero polynomial, which is outside too. Closure fails for both operations.

The collection that works is the set of polynomials of degree at most 2: every expression $c_2 x^2 + c_1 x + c_0$ with real $c_2, c_1, c_0$, where any of them may be 0 (all three included). The zero vector is the zero polynomial, $0$. The inverse of $a$ is $-2x^2 - 3x - 2$.

Each polynomial of degree at most 2 is fixed by three numbers. Adding or scaling polynomials does to those numbers exactly what adding or scaling columns of three numbers does. In the order $(c_2, c_1, c_0)$: $a$ is $(2, 3, 2)$, $b$ is $(0, 1, -3)$, $a + b$ is $(2, 4, -1)$. So the eight rules hold, for the same reason as for columns of three numbers, which we prove below.

## Columns, rows, and n-tuples

Columns add and scale entry by entry:

$$
\begin{bmatrix} 2 \\ 3 \end{bmatrix}
+ \begin{bmatrix} 1 \\ 1 \end{bmatrix}
= \begin{bmatrix} 3 \\ 4 \end{bmatrix}
$$

$$
\lambda \begin{bmatrix} 2 \\ 3 \end{bmatrix}
= \begin{bmatrix} 2\lambda \\ 3\lambda \end{bmatrix}
$$

Columns of two real numbers form one collection: the plane, $\mathbb{R}^2$, with axes $x$ and $y$. Columns of three form another: space, $\mathbb{R}^3$, with axes $x$, $y$, $z$. A column of two is never added to a column of three.

In a [data set](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) with $n$ rows, a single column with a number in every row is a vector with $n$ entries.

The [transpose](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) turns a column into a row, called a row vector:

$$
\begin{bmatrix} x_1 \\ x_2 \\
\vdots \\ x_n \end{bmatrix}^{T}
= \begin{bmatrix} x_1 & x_2
& \cdots & x_n \end{bmatrix}
$$

An $n$-tuple is $n$ numbers in a fixed order, written with round brackets: $(x_1, x_2, \dots, x_n)$.

A column, a row, and an $n$-tuple hold the same numbers in the same order. These notes often write $(2, 3)$ to save space.

```figure
table
A data set of three houses. The bedrooms column is taken out as a column vector, transposed to a row, and written as the 3-tuple (2, 3, 4).
```

[Standardizing](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) a column means subtracting the mean from every entry. That is a vector subtraction: the column minus a vector that has the mean in every entry. Then you divide by the standard deviation (when it is not 0), which is the same as multiplying by one scalar. So standardizing is a vector subtraction followed by a scalar multiple.

## Why columns of n numbers pass all eight rules

[$\mathbb{R}^n$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/), said "R n", is the set of all $n$-tuples of real numbers. The notation $x_i$ (said "x i") means the entry of $x$ in position $i$, with $i$ running from 1 to $n$.

The two operations work entry by entry:

$$
\begin{aligned}
x + y &= (x_1 + y_1,
  \dots, x_n + y_n) \\
\lambda x &= (\lambda x_1,
  \dots, \lambda x_n)
\end{aligned}
$$

The key idea: each position holds a real number. Real numbers already obey every one of the eight rules. So the rule holds in every position, and therefore it holds for the whole vector.

| rule | why it holds |
| --- | --- |
| closure of $+$ | $x_i + y_i$ is real, still $n$ entries |
| associative | $x_i + (y_i + z_i)$ $= (x_i + y_i) + z_i$ |
| zero vector | $(0, \dots, 0)$: $x_i + 0 = x_i$ |
| inverse | $-x_i$ in each position: $x_i + (-x_i) = 0$ |
| commutative | $x_i + y_i = y_i + x_i$ |
| closure, scaling | $\lambda x_i$ is real, still $n$ entries |
| distrib., 1st | $\lambda(x_i + y_i)$ $= \lambda x_i + \lambda y_i$ |
| distrib., 2nd | $(\lambda + \psi)x_i$ $= \lambda x_i + \psi x_i$ |
| assoc., scaling | $\lambda(\psi x_i) = (\lambda\psi)x_i$ |
| $1 \cdot x = x$ | $1 \cdot x_i = x_i$ |

Here is one rule worked out in full: the first form of distributivity, at position $i$. The notation $[v]_i$ means the entry of $v$ in position $i$.

$$
\begin{aligned}
[\lambda(x + y)]_i
  &= \lambda(x_i + y_i) \\
&= \lambda x_i + \lambda y_i \\
&= [\lambda x + \lambda y]_i
\end{aligned}
$$

Line 1 applies the definitions of addition and scaling: entry $i$ of $x + y$ is $x_i + y_i$, and scaling multiplies each entry by $\lambda$. Line 2 uses the distributive law of real numbers. Line 3 reads the same definitions backwards: $\lambda x_i$ is entry $i$ of $\lambda x$, and adding those entries gives entry $i$ of $\lambda x + \lambda y$.

Every position agrees, so the two vectors are equal.

As a numerical check: $\lambda = 2$, $x = (1, 1)$, $y = (2, -1)$. Both sides give $(6, 0)$, the same result as the third panel of the arrow figure. But the numerical example only checks one case. The line-by-line argument above is the proof.

The result: $\mathbb{R}^n$ with entry-by-entry addition and scaling is a vector space, for every $n = 1, 2, 3, \dots$

## Matrices of one size

Take all $m \times n$ matrices with real entries, where $m$ is the number of rows and $n$ the number of columns, both fixed. Adding is entry by entry. Scaling is entry by entry. This is a vector space.

Why: an $m \times n$ matrix holds $mn$ real numbers in a fixed arrangement, and both operations work on each entry alone. The same proof as for $\mathbb{R}^n$ applies.

The zero vector of this space is the zero matrix $O$, whose every entry is 0. The inverse of a matrix $A$ under addition is $-A$, with every entry negated.

The [identity matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/) $I$ exists only for square matrices: it has ones on the diagonal and zeros elsewhere. It is not the zero vector of this space. It changes nothing when it multiplies a matrix, but when it is added, it adds 1 to each diagonal entry.

For the matrix below, what are $A + O$ and $A + I$?

$$
A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}
$$

> **Answers.**
>
> $$
> A + O
> = \begin{bmatrix} 1 & 2 \\ 3 & 4
> \end{bmatrix} = A
> $$
>
> $$
> \begin{aligned}
> A + I
> &= \begin{bmatrix} 1+1 & 2+0 \\
> 3+0 & 4+1 \end{bmatrix} \\
> &= \begin{bmatrix} 2 & 2 \\
> 3 & 5 \end{bmatrix}
> \end{aligned}
> $$

Matrix addition is commutative: $A + B = B + A$ for every pair of the same size, because each entry is a sum of two real numbers.

Matrix multiplication is not commutative in general. For some pairs, even square ones of the same size, $AB \neq BA$. Some pairs do commute, for example $AI = IA$. Here is a pair that does not:

$$
C = \begin{bmatrix} 1 & 1 \\
0 & 1 \end{bmatrix}, \quad
D = \begin{bmatrix} 1 & 0 \\
1 & 1 \end{bmatrix}
$$

$$
CD = \begin{bmatrix} 2 & 1 \\
1 & 1 \end{bmatrix}, \quad
DC = \begin{bmatrix} 1 & 1 \\
1 & 2 \end{bmatrix}
$$

The top-left entry of $CD$ comes from row 1 of $C$ times column 1 of $D$: $1 \cdot 1 + 1 \cdot 1 = 2$. The top-left entry of $DC$ comes from row 1 of $D$ times column 1 of $C$: $1 \cdot 1 + 0 \cdot 0 = 1$. The two products combine different rows and columns, so they need not agree.

Meanwhile, addition is the same both ways:

$$
C + D = D + C
= \begin{bmatrix} 2 & 1 \\
1 & 2 \end{bmatrix}
$$

This does not matter for the vector space. Multiplying two matrices together is not one of its two operations. Only adding and scaling count, and both obey the eight rules.

The [next topic](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/) is a smaller vector space that sits inside a bigger one, using the same two operations: a subspace.

## Symbols

| symbol | read as |
| --- | --- |
| $V$ | "V": the set whose members are vectors |
| $\lambda$, $\psi$ | "lambda", "psi": real-number scalars |
| $\in$ | "is in": is a member of |
| $F$ | "F": the field the scalars come from |
| $\mathbb{Q}$ | "Q": the rational numbers, all fractions of integers |
| $a^{-1}$ | "a inverse": gives 1 when multiplied by $a$ |
| $0$ | "zero vector" (rules 3, 4): adds nothing |
| $-x$ | "minus x": inverse under addition |
| $\hat{i}$, $\hat{j}$ | "i hat", "j hat": unit arrows along axes |
| $x^T$ | "x transpose": column written as a row |
| $\mathbb{R}^n$ | "R n": all n-tuples of reals |
| $x_i$, $[v]_i$ | "x i", "v i": entry in position i |
| $O$ | "zero matrix": every entry 0 |
| $I$ | "identity matrix": ones on diagonal |

## What to remember

- A vector space is a set $V$ with addition and scaling by real numbers. Every sum and every multiple stays in $V$, and the eight rules hold.
- Scalars come from a field: an abelian group under addition, an abelian group under multiplication once 0 is left out, and $a(b + c) = ab + ac$. $\mathbb{Q}$ and $\mathbb{R}$ are fields. $\mathbb{Z}$ is not, because 2 has no inverse in it.
- Five rules say $(V, +)$ is an abelian group. Three more govern scaling: distributivity in two forms, associativity, and $1 \cdot x = x$.
- The rules are counted 5 + 3 or 4 + 4. Both counts define the same spaces. Closure under scaling is always required.
- The zero vector is the identity for adding. The number 1 is the identity for scaling.
- A vector is any member of a vector space: an arrow, a column of numbers, a polynomial of degree at most 2, a matrix of one fixed size.
- In $\mathbb{R}^n$, each rule holds because it holds for real numbers in each position.
- For $m \times n$ matrices, the zero vector is the zero matrix. Matrix multiplication plays no part.

## Test yourself

1. Consider all points $(x, y)$ with $x \geq 0$, using the usual adding and scaling. Is this a vector space? If not, name the first of the eight rules that fails and give an example.

2. Let $\lambda = 3$, $a = (1, 2, 0)$, $b = (3, -1, 4)$. Compute $\lambda(a + b)$ and $\lambda a + \lambda b$. What rule does this check?

3. Find the error: "For adding $2 \times 2$ matrices, the identity is $I$, because $AI = A$ for every $A$."

4. Find two polynomials of degree exactly 2 whose sum is the number 5.

5. Sketch $a = (1, 1)$, $b = (2, -1)$, $a + b$, and $-a$ on one pair of axes, and mark the zero vector.

6. The numbers $0, 1, 2, \dots$ with addition, written $(\mathbb{N}_0, +)$, are not a [group](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/01-from-operations-to-groups/). Why not? Which of the eight vector-space rules does the same failure break?

7. Take $\{0, 1, 2, 3\}$, where sums and products are replaced by their remainders after dividing by 4. Is it a field? Look for the inverse of 2.

> **Answers.**
>
> 1. No. Rules 1 through 3 hold. Rule 4 (inverse) fails: $(1, 0)$ is in the set, but its inverse $(-1, 0)$ is not. Closure under scaling also fails: $(-1) \cdot (1, 0) = (-1, 0)$, which is outside the set.
>
> 2. $a + b = (4, 1, 4)$, times 3 gives $(12, 3, 12)$. Separately, $3a = (3, 6, 0)$ and $3b = (9, -3, 12)$, and their sum is $(12, 3, 12)$. The two sides are equal. This checks rule 6, the first form of distributivity.
>
> 3. The equation $AI = A$ is about multiplication, not addition. The identity for adding matrices is the zero matrix: $A + O = A$. Adding $I$ to $A$ adds 1 to each diagonal entry instead of leaving $A$ unchanged.
>
> 4. One answer: $x^2 + x + 2$ and $-x^2 - x + 3$. Their sum is 5, which has degree 0. So the set of polynomials of degree exactly 2 is not closed under addition.
>
> 5. $a$ goes up and right to $(1, 1)$. $b$ goes down and right to $(2, -1)$. $a + b$ goes along the $x$ axis to $(3, 0)$. $-a$ goes down and left to $(-1, -1)$. The zero vector is the origin.
>
> 6. Only 0 has an inverse in $\mathbb{N}_0$. The number 2 would need $-2$, which is not in the set. This breaks rule 4 (inverse). Closure under scaling also fails: $(-1) \cdot 2 = -2$, which is not in the set.
>
> 7. No. The products of 2 with 0, 1, 2 and 3 leave the remainders 0, 2, 0 and 2. None of them is 1, so 2 has no inverse and condition 2 fails.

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
<svg viewBox="0 0 300 156" role="img" aria-label="Two candidate collections. Degree exactly 2: x squared plus x, added to minus x squared plus 1, gives x plus 1, of degree 1, outside; 0 times x squared plus x gives 0, outside. Degree at most 2: the same two results are inside.">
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
  <rect class="degree-in" x="218" y="133" width="74" height="18" rx="4" pointer-events="none"/>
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
