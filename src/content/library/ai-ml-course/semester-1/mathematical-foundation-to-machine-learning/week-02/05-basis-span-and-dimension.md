---
title: "Span, basis and dimension"
date: 2026-11-15
description: "How a few vectors can build every vector in a space, and what that count tells you."
---

A vector space like the plane holds infinitely many vectors. But you do not need all of them. A handful is enough to build every other one, if you pick the right handful. That handful, with nothing extra in it, is called a basis. The number of vectors it holds is the dimension of the space.

If you have worked with data sets, you have already met this idea in disguise. A data set is a matrix whose columns are features. When one column is an exact combination of the others, it is a [redundant feature](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) and adds no information. A basis among the columns tells you how many columns actually carry information, and gives you one set to keep.

## A small example

Consider three features recorded for some houses. The factor 0.0929 converts square feet to square metres.

| area (sq ft) | area (sq m) | rooms |
| --- | --- | --- |
| 1000 | 92.9 | 2 |
| 1500 | 139.35 | 3 |
| 2000 | 185.8 | 3 |

Which column can be dropped? Either area column, but not both. The two area columns carry the same information (one is 0.0929 times the other), so keeping both is wasteful. The rooms column stays: it is not a multiple of area, because 2/1000 and 3/1500 are equal but 3/2000 is not.

In a small table this is obvious. Now imagine a matrix with 10,000 columns and 10 lakh (1,000,000) rows. If some columns are exact combinations of others, you can keep an independent set that builds the rest and delete everything else, losing nothing. A basis among the columns tells you how many to keep. Which ones you keep is a choice; how many is not.

Real data is rarely this exact, but the idea still applies. Reducing many features to fewer is called [dimensionality reduction](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/). [Principal component analysis (PCA)](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/) uses a basis in a different way: it builds new directions out of all the features and keeps the few along which the data varies most. Dropping exact combinations removes redundant columns. PCA makes new ones.

## Two vectors for every point of the plane

$\mathbb{R}^2$ is the set of all columns with two real entries:

$$
\mathbb{R}^2 = \left\{
\begin{bmatrix} a \\ b \end{bmatrix}
\;\middle|\;
a, b \in \mathbb{R}
\right\}
$$

Take the point $(1, 2)$. You can reach it from the origin by walking one step of $(1, 0)$ to the right, then two steps of $(0, 1)$ upward:

$$
\begin{bmatrix} 1 \\ 2 \end{bmatrix}
= 1 \begin{bmatrix} 1 \\ 0 \end{bmatrix}
+ 2 \begin{bmatrix} 0 \\ 1 \end{bmatrix}
$$

```figure
walk
The point (1, 2) reached by one step right and two steps up from the origin.
```

The first entry tells you how many steps of $(1, 0)$ to take. The second entry tells you how many steps of $(0, 1)$. This works for any point $(a, b)$:

$$
\begin{bmatrix} a \\ b \end{bmatrix}
= a \begin{bmatrix} 1 \\ 0 \end{bmatrix}
+ b \begin{bmatrix} 0 \\ 1 \end{bmatrix}
$$

Can $(0, 0)$ be written this way too? Yes: $0 \cdot (1, 0) + 0 \cdot (0, 1)$. Whatever the entries are, they are the multipliers.

So the entire plane can be recovered from just the set $B$, together with two numbers per point:

$$
B = \left\{
\begin{bmatrix} 1 \\ 0 \end{bmatrix},
\begin{bmatrix} 0 \\ 1 \end{bmatrix}
\right\}
$$

$B$ has two vectors. This count, 2, will turn out to be the dimension of $\mathbb{R}^2$.

The same idea works in $\mathbb{R}^3$ with three vectors:

$$
\begin{aligned}
\begin{bmatrix} a \\ b \\ c \end{bmatrix}
&= a \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}
+ b \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix} \\
&\quad + c \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}
\end{aligned}
$$

## Span and generating sets

Let $V$ be a vector space and $\mathcal{A} = \{x_1, x_2, \dots, x_k\}$ a set of vectors taken from $V$. Recall that a [linear combination](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/) multiplies each vector by a number and adds the results. The numbers $\lambda_1, \dots, \lambda_k$ (said "lambda one" and so on) can be any real numbers, one per vector. ($\mathcal{A}$ is a curly capital A, the usual letter for a set of vectors.)

The **span** of $\mathcal{A}$ is the set of all linear combinations of its vectors:

$$
\begin{aligned}
\operatorname{span}[\mathcal{A}]
= \{\, & \lambda_1 x_1 + \lambda_2 x_2 \\
& + \dots + \lambda_k x_k \\
& \mid \lambda_1, \dots, \lambda_k
  \in \mathbb{R} \,\}
\end{aligned}
$$

A shorter notation for the same set is $[\mathcal{A}]$.

If every vector in $V$ can be written as a linear combination of $x_1, \dots, x_k$, the set $\mathcal{A}$ is called a **generating set** of $V$. In that case the span is all of $V$: $V = \operatorname{span}[\mathcal{A}]$. Saying "$\mathcal{A}$ spans $V$" means exactly the same thing.

The span of any set of vectors from $V$ is always a [subspace](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/) of $V$. The sum of two combinations is again a combination, and so is any multiple of a combination.

### An example in the plane

Take $x_1 = (1, 1)$ and $x_2 = (2, 1)$. A few of their combinations:

- $1 \cdot x_1 + 1 \cdot x_2 = (3, 2)$
- $1 \cdot x_1 + 2 \cdot x_2 = (5, 3)$
- $0 \cdot x_1 - 3 \cdot x_2 = (-6, -3)$

```figure
combos
Two arrows from the origin and three of their linear combinations.
```

There are infinitely more, one for each choice of $\lambda_1$ and $\lambda_2$. Do these two vectors span the whole plane? To check, pick any target $(p, q)$ and see whether you can always find $\lambda_1$ and $\lambda_2$:

$$
\begin{aligned}
\lambda_1 + 2\lambda_2 &= p \\
\lambda_1 + \lambda_2 &= q
\end{aligned}
$$

Subtract the second equation from the first to eliminate $\lambda_1$: that gives $\lambda_2 = p - q$. Substituting back, $\lambda_1 = q - \lambda_2 = 2q - p$. Because this works for every $(p, q)$, every point is reachable. Try $(5, 3)$: $\lambda_2 = 2$, $\lambda_1 = 1$, matching the combination above.

So $\{x_1, x_2\}$ generates $\mathbb{R}^2$, and so does $B$. It works because $x_1$ and $x_2$ do not lie on one line through the origin.

A pair that lies on one line, such as $(1, 1)$ and $(2, 2)$, spans only the line through the origin along $(1, 1)$. It is not a generating set of $\mathbb{R}^2$.

## A basis: a generating set with nothing extra

A generating set may hold more vectors than it needs. Add $(2, 1)$ to $B$: the enlarged set still generates the plane, because $(2, 1) = 2(1, 0) + 1(0, 1)$. The third vector adds nothing new.

```figure
grow
Building up one vector at a time, from a line to the plane, showing where the third vector becomes redundant.
```

A **minimal generating set** is one where removing any single vector causes it to stop generating $V$. No smaller subset of it spans $V$.

A **basis** of $V$ is a minimal generating set of $V$. Equivalently, it is a set that both spans $V$ and is [linearly independent](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/). Both properties are needed.

Why do minimal and independent mean the same thing, for a generating set? If a vector can be built from the others, you can remove it without losing anything, so the set was not minimal. If no vector can be built from the others, removing one loses at least that vector, so the set is minimal.

Here are four sets in $\mathbb{R}^2$. Which one is a basis?

| Set | Spans | Indep. |
| --- | --- | --- |
| (1,0), (0,1) | yes | yes |
| (1,0) | no | yes |
| (1,0), (0,1), (2,1) | yes | no |
| (1,1), (2,2) | no | no |

Only the first. The second row shows that independence alone is not enough. The third row shows that spanning alone is not enough.

One more thing about bases: the zero vector can be written in any basis (set all numbers to 0), but $\mathbf{0}$ is never a member of a basis. A set containing $\mathbf{0}$ is dependent, because $1 \cdot \mathbf{0} = \mathbf{0}$ gives the zero vector with a number that is not 0.

## Four ways to say the same thing

Let $\mathcal{B}$ be a finite set of vectors in $V$. The following four statements all say the same thing; each one implies the other three.

1. $\mathcal{B}$ is a basis of $V$.
2. $\mathcal{B}$ is a minimal generating set of $V$.
3. $\mathcal{B}$ is a maximal linearly independent set in $V$: it is independent, and adding any other vector of $V$ makes it dependent.
4. Every vector $x$ in $V$ can be written as a linear combination of the vectors in $\mathcal{B}$ in exactly one way.

### Statement 3 on the standard basis

Take $B = \{(1, 0), (0, 1)\}$ and add any third vector with two entries, say $(2, 1)$. Write the three as columns:

$$
\begin{bmatrix}
1 & 0 & 2 \\
0 & 1 & 1
\end{bmatrix}
$$

This is already in [echelon form](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/). There are pivots in columns 1 and 2, but none in column 3, so the set is [dependent by the pivot-column test](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/).

Any third vector would give the same result. Two rows can hold at most two pivots. Two is the most an independent set in $\mathbb{R}^2$ can hold, which is what "maximal" means.

### Statement 4: uniqueness

Write a basis as $\mathcal{B} = \{b_1, \dots, b_k\}$. Statement 4 says that if

$$
x = \sum_{i=1}^{k} \lambda_i b_i
  = \sum_{i=1}^{k} \psi_i b_i
$$

then $\lambda_i = \psi_i$ for every $i$ from 1 to $k$. Here $\sum_{i=1}^{k}$ means "add the terms for $i = 1$ to $k$", and $\psi_i$ (said "psi i") is a second set of numbers that also gives $x$.

Why must the two sets of numbers be equal?

> **Answers.** Subtract one sum from the other: $\sum_i (\lambda_i - \psi_i) b_i = x - x = \mathbf{0}$. The $b_i$ are independent, so every coefficient must be 0: $\lambda_i - \psi_i = 0$ for each $i$.

Uniqueness fails without independence. In the set $(1, 0), (0, 1), (2, 1)$, the vector $(2, 1)$ can be written two ways: with numbers 2, 1, 0 and also with numbers 0, 0, 1.

### Ordered basis

A basis as a list, with a fixed order, is called an ordered basis. For example, $(1, 0)$ first, $(0, 1)$ second. This matters because the numbers of a vector are read in that order. The vector $(1, 2)$ has numbers 1 and 2. If you swap the basis order, the numbers become 2 and 1.

## The standard basis, and others

The vectors $(1, 0)$ and $(0, 1)$ form the **standard basis** (also called the canonical basis) of $\mathbb{R}^2$. These are the [unit vectors along the axes](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/): $\hat{i}$ along $x$, $\hat{j}$ along $y$. There is one standard basis, but it is not the only basis.

In $\mathbb{R}^n$, any $n$ independent vectors span it and therefore form a basis. The reason: $n$ columns and $n$ rows, with a pivot in every column, means a pivot in every row. That rules out a row of zeros, so every right-hand side can be solved for. So for exactly $n$ vectors in $\mathbb{R}^n$, only independence is left to check.

### A second basis of the plane

Take $(1, 1)$ and $(1, -1)$: two vectors in $\mathbb{R}^2$. Write them as columns and [row reduce](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/):

$$
\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}
\xrightarrow{R_2 \to R_2 - R_1}
\begin{bmatrix} 1 & 1 \\ 0 & -2 \end{bmatrix}
$$

There is a pivot in both columns, so the two vectors are independent. Two independent vectors in $\mathbb{R}^2$ form a basis.

What numbers $\lambda_1$ and $\lambda_2$ give $(3, 4)$ in this basis?

$$
\begin{aligned}
\lambda_1 + \lambda_2 &= 3 \\
\lambda_1 - \lambda_2 &= 4
\end{aligned}
$$

> **Answers.** Add the two equations: $2\lambda_1 = 7$, so $\lambda_1 = \tfrac{7}{2}$. Then $\lambda_2 = 3 - \tfrac{7}{2} = -\tfrac{1}{2}$. Check: $\tfrac{7}{2} - \tfrac{1}{2} = 3$ and $\tfrac{7}{2} + \tfrac{1}{2} = 4$.

The **coordinates** of a vector in a basis are the numbers that multiply the basis vectors to produce it. By statement 4, there is exactly one such set. The point $(3, 4)$ has coordinates $\tfrac{7}{2}$ and $-\tfrac{1}{2}$ in the basis $(1, 1), (1, -1)$, and coordinates 3 and 4 in the standard basis.

```figure
grid
The same point on two grids, with its coordinates in each basis.
```

The point did not move. The grid it is measured on changed, so its coordinates changed.

For any $(a, b)$, the same working gives a formula:

$$
\begin{bmatrix} a \\ b \end{bmatrix}
= \frac{a + b}{2}
  \begin{bmatrix} 1 \\ 1 \end{bmatrix}
+ \frac{a - b}{2}
  \begin{bmatrix} 1 \\ -1 \end{bmatrix}
$$

This shows directly that the basis spans $\mathbb{R}^2$, since the formula works for every $a$ and $b$.

What are the coordinates of $(5, 1)$ in this basis?

> **Answers.** $\lambda_1 + \lambda_2 = 5$, $\lambda_1 - \lambda_2 = 1$. Add: $2\lambda_1 = 6$, $\lambda_1 = 3$, $\lambda_2 = 2$. Check: $3(1, 1) + 2(1, -1) = (5, 1)$. Or by the formula: $\tfrac{5 + 1}{2} = 3$, $\tfrac{5 - 1}{2} = 2$.

### A deeper look at the row reduction

The reduction can be carried further, all the way to the identity matrix:

$$
\begin{aligned}
& \begin{bmatrix} 1 & 1 \\ 0 & -2 \end{bmatrix} \\
& \xrightarrow{R_2 \to R_2 / (-2)}
  \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix} \\
& \xrightarrow{R_1 \to R_1 - R_2}
  \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}
\end{aligned}
$$

A pivot in every row and every column of this $2 \times 2$ matrix means its columns are a basis of $\mathbb{R}^2$. Note that this does not turn $(1, 1)$ and $(1, -1)$ into the standard basis. Row operations change the columns. These are two different bases of the same space.

## Bases of three and four dimensions

$\mathbb{R}^3$ has many bases besides the standard one. Here are two more.

First:

$$
\begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix},
\begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix},
\begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}
$$

Write these as columns. The matrix is already in echelon form, with a pivot in each of the three columns:

$$
\begin{bmatrix}
1 & 1 & 1 \\
0 & 1 & 1 \\
0 & 0 & 1
\end{bmatrix}
$$

Three independent vectors in $\mathbb{R}^3$, so a basis.

Second:

$$
\begin{bmatrix} 0.5 \\ 0.8 \\ 0.4 \end{bmatrix},
\begin{bmatrix} 1.8 \\ 0.3 \\ 0.3 \end{bmatrix},
\begin{bmatrix} -2.2 \\ -3.3 \\ 1.5 \end{bmatrix}
$$

This set also gives three pivot columns (the arithmetic is longer). Three independent vectors in $\mathbb{R}^3$, so again a basis.

### Three vectors in four dimensions

Consider three vectors in $\mathbb{R}^4$:

$$
\begin{bmatrix} 1 \\ 0 \\ 0 \\ 1 \end{bmatrix},
\begin{bmatrix} 0 \\ 1 \\ 0 \\ 1 \end{bmatrix},
\begin{bmatrix} 0 \\ 0 \\ 1 \\ 1 \end{bmatrix}
$$

Is this a basis of $\mathbb{R}^4$? No. The vectors are independent: a combination $\lambda_1, \lambda_2, \lambda_3$ produces $(\lambda_1, \lambda_2, \lambda_3, \lambda_1 + \lambda_2 + \lambda_3)$, which is zero only when all three $\lambda$'s are 0. But the set does not span $\mathbb{R}^4$. The vector $(0, 0, 0, 1)$ cannot be reached: the first three entries force $\lambda_1 = \lambda_2 = \lambda_3 = 0$, and then the fourth entry is 0, not 1. Three vectors give at most three independent directions, and $\mathbb{R}^4$ has four.

Add $(0, 0, 0, 1)$ to the set: now there are four independent vectors in $\mathbb{R}^4$, and that is a basis.

## Dimension

Every basis of a space has the same number of vectors (for any space with a finite generating set, as all the spaces here are). That number is the **dimension** of $V$, written $\dim(V)$ and said "dimension of V".

Why must all bases have the same size? Suppose one basis has $p$ vectors and another has $k$, with $p > k$. Each of the $p$ vectors is a combination of the $k$, so it is described by $k$ numbers. Written as columns, these are $p$ vectors in $\mathbb{R}^k$, and [more than $k$ vectors in $\mathbb{R}^k$ are always dependent](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/). The $p$ vectors are then dependent too, contradicting the fact that they form a basis. The same argument works the other way round.

So:

- $\dim(\mathbb{R}^2) = 2$
- $\dim(\mathbb{R}^3) = 3$
- $\dim(\mathbb{R}^n) = n$

### The y-axis

The [$y$-axis is a subspace](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/) of $\mathbb{R}^2$. Its points are $(0, b)$ for any real $b$:

$$
\begin{bmatrix} 0 \\ b \end{bmatrix}
= b \begin{bmatrix} 0 \\ 1 \end{bmatrix}
$$

Points on the $y$-axis have two entries. What is the dimension?

```figure
yaxis
The y-axis with one basis vector and two points reached as multiples of it.
```

The dimension is 1. The set $\{(0, 1)\}$ is a basis: one vector, and every point on the axis is a multiple of it. Dimension counts vectors in a basis, not entries in each vector. The axis lies inside the plane, but it has only one direction.

### Subspace dimension

If $U$ is a subspace of $V$, and $V$ has finite dimension, then:

$$
\begin{aligned}
& \dim(U) \le \dim(V) \\
& \dim(U) = \dim(V) \\
& \quad \text{if and only if } U = V
\end{aligned}
$$

The condition "$U$ is a subspace of $V$" matters. Two different lines through the origin both have dimension 1, but they are not equal.

The $y$-axis has dimension 1, the plane has dimension 2. A subspace of the plane with dimension 2 would contain two independent vectors. Those two span the plane, so the subspace would be the entire plane.

At the other extreme, the space $\{\mathbf{0}\}$ has dimension 0. Its basis is the empty set, since $\{\mathbf{0}\}$ itself is dependent.

## Rank and nullity

A matrix $A$ with $n$ columns splits, after row reduction, into two kinds of columns:

- **Pivot columns**: their count is the [rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/) of $A$, written $\rho(A)$ and said "rho of A".
- **Non-pivot columns**: each gives one [free variable](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) in the system $Ax = \mathbf{0}$. Their count is the **nullity** of $A$.

The [null space](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/) of $A$ is the set of all solutions of $Ax = \mathbf{0}$, a subspace of $\mathbb{R}^n$. The nullity is its dimension.

Every column is one kind or the other, so their counts add up to $n$. That is the **rank-nullity theorem**:

$$
\rho(A) + \operatorname{nullity}(A) = n
$$

Here $n$ is the number of columns of $A$, which is the number of unknowns in $Ax = \mathbf{0}$. It is not the number of rows.

```figure
rn
Two matrices with their columns marked pivot or free, showing that rank plus nullity equals the number of columns.
```

Take the $2 \times 3$ matrix from statement 3: rank 2, nullity 1. Call its columns $c_1, c_2, c_3$. Since $c_3 = 2c_1 + c_2$, moving everything to one side gives $-2c_1 - c_2 + c_3 = \mathbf{0}$. So the null space is every multiple of $(-2, -1, 1)$: a line through the origin in $\mathbb{R}^3$, dimension 1.

A note on what the nullity counts. The nullity counts directions of solutions. The non-pivot columns themselves are not the vectors that $A$ sends to $\mathbf{0}$. Here column 3 is $(2, 1)$, which has two entries. A solution vector has three.

## Finding a basis of a span

Suppose you have a generating set of some span, with at least one nonzero vector. You want a basis. The method is to drop vectors that are combinations of the others, and row reduction does it in one pass.

The steps:

- Write the vectors as columns of a matrix $A$.
- Row reduce $A$ to an echelon form.
- Find the pivot columns.
- Take the columns at the same positions from the original $A$. Those form a basis of the span.

The span of the columns of $A$ is called the **column space** of $A$, so these steps find a basis of the column space. The span of the rows is called the **row space**, and the non-zero rows of the echelon form are a basis of it. Both have dimension equal to the rank.

### Worked example

Four vectors in $\mathbb{R}^5$. Their span $U$ is a subspace of $\mathbb{R}^5$, but not all of it, since four vectors give at most four directions.

$$
x_1 = \begin{bmatrix} 1 \\ 2 \\ -1 \\ -1 \\ -1 \end{bmatrix},\;
x_2 = \begin{bmatrix} 2 \\ -1 \\ 1 \\ 2 \\ -2 \end{bmatrix}
$$

$$
x_3 = \begin{bmatrix} 3 \\ -4 \\ 3 \\ 5 \\ -3 \end{bmatrix},\;
x_4 = \begin{bmatrix} -1 \\ 8 \\ -5 \\ -6 \\ 1 \end{bmatrix}
$$

Write these as columns, then clear column 1 below the leading 1 at the top left. $R_2 \to R_2 - 2R_1$. For $R_3$, $R_4$, and $R_5$: each add $R_1$. Row 1 stays. The new rows 2 through 5 are $(0, -5, -10, 10)$, $(0, 3, 6, -6)$, $(0, 4, 8, -7)$, and a row of zeros.

```figure
find1
Clearing the first column of the matrix, with the changed rows boxed.
```

Look at the result so far. Which columns will have pivots? Here is a hint: in rows 2 through 5, column 3 is exactly twice column 2.

```figure
find2
Continuing the reduction and reading off the pivot columns, then keeping those columns from the original matrix.
```

Divide row 2 by $-5$ to get $(0, 1, 2, -2)$. Then $R_3 \to R_3 - 3R_2$ gives a zero row, and $R_4 \to R_4 - 4R_2$ gives $(0, 0, 0, 1)$. Swap rows 3 and 4. The pivots are in columns 1, 2, and 4. Column 3 has no pivot.

Go back to the original $A$ and keep the columns in those positions: $x_1$, $x_2$, and $x_4$.

So $\{x_1, x_2, x_4\}$ is a basis of $U$, and $\dim(U) = 3$.

### Why column 3 dropped out

Column 3 is a combination of the pivot columns to its left. In the echelon form, column 3 is 2 times column 2 minus column 1: looking at the top two rows, $(3, 2) = 2(2, 1) - (1, 0)$. The same numbers work in the original: $x_3 = -x_1 + 2x_2$. Check:

$$
-\begin{bmatrix} 1 \\ 2 \\ -1 \\ -1 \\ -1 \end{bmatrix}
+ 2 \begin{bmatrix} 2 \\ -1 \\ 1 \\ 2 \\ -2 \end{bmatrix}
= \begin{bmatrix} 3 \\ -4 \\ 3 \\ 5 \\ -3 \end{bmatrix}
$$

Why keep the columns of the original $A$, not of the echelon form?

> **Answers.** Row operations change the columns. The new columns are different vectors, and they need not lie in $U$. What stays the same is which columns depend on which, with the same coefficients. So the pivot positions pick out independent columns of the original. For instance, echelon columns 1, 2, and 4 have zeros in the last two entries, so they cannot build $x_1$, whose last entry is $-1$.

The pivot method keeps the leftmost vectors that work. Placing the original columns in a different order may give a different basis, but it will always have 3 vectors.

### Rank-nullity for this example

The matrix has 4 columns, rank 3, and nullity 1. The null space is every multiple of $(1, -2, 1, 0)$. This corresponds to $x_3 = -x_1 + 2x_2$ rewritten with everything on one side: $x_1 - 2x_2 + x_3 = \mathbf{0}$.

## The method in code

Here is the same method as a short function. It returns the positions of the pivot columns. It runs only the forward steps and does not divide the pivot row, since division is not needed to find pivots. Positions start at 0, so the output `[0, 1, 3]` corresponds to columns 1, 2, and 4. The test `> 1e-9` treats a tiny number left by rounding as zero, which suits entries of ordinary size, such as these.

```js
// Return the indexes of the pivot columns of A (an array of rows).
// The columns of the original A at these indexes form a basis of the span.
function pivotColumns(A) {
  const M = A.map(row => row.slice());   // work on a copy; A must stay as it is
  const pivots = [];
  let r = 0;                             // the row the next pivot goes in
  for (let c = 0; c < M[0].length && r < M.length; c++) {
    // find a row at or below r with a non-zero entry in column c
    const p = M.findIndex((row, i) => i >= r && Math.abs(row[c]) > 1e-9);
    if (p === -1) continue;              // none: column c has no pivot
    [M[r], M[p]] = [M[p], M[r]];         // swap it up to row r
    for (let i = r + 1; i < M.length; i++) {
      const f = M[i][c] / M[r][c];       // clear column c below the pivot
      M[i] = M[i].map((v, j) => v - f * M[r][j]);
    }
    pivots.push(c);
    r++;
  }
  return pivots;
}

const A = [
  [ 1,  2,  3, -1],
  [ 2, -1, -4,  8],
  [-1,  1,  3, -5],
  [-1,  2,  5, -6],
  [-1, -2, -3,  1],
];
pivotColumns(A); // [0, 1, 3]: x1, x2 and x4
```

Bases whose vectors are perpendicular and all of length 1 have especially nice properties; that is covered in a [later post on orthonormal bases](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/).

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $\mathcal{A}$, $\mathcal{B}$ | "curly A", "curly B": a set of vectors |
| $\operatorname{span}[\mathcal{A}]$, $[\mathcal{A}]$ | "span of A": all linear combinations of the vectors in $\mathcal{A}$ |
| $\lambda_i$, $\psi_i$ | "lambda i", "psi i": the number that multiplies the $i$th vector |
| $\sum_{i=1}^{k}$ | "sum from i = 1 to k": add the terms for $i = 1$ to $k$ |
| $b_i$ | "b i": the $i$th vector of a basis |
| $\mathbf{0}$ | "the zero vector": every entry 0 |
| $\dim(V)$ | "dimension of V": the number of vectors in a basis of $V$ |
| $\rho(A)$ | "rho of A": the rank, the number of pivot columns |
| $\operatorname{nullity}(A)$ | "nullity of A": the dimension of the null space |

## What to remember

- The span of a set is all its linear combinations. A generating set of $V$ is one whose span is all of $V$.
- A basis spans $V$ and is independent. Both are needed. For exactly $n$ vectors in $\mathbb{R}^n$, independence alone is enough.
- The same idea four ways: basis, minimal generating set, maximal independent set, every vector built in exactly one way.
- A space has many bases. Coordinates depend on the basis; the vector does not.
- Every basis of a space has the same size, the dimension. It counts basis vectors, not entries. The $y$-axis has dimension 1.
- A set holding $\mathbf{0}$ is never a basis.
- A matrix with $n$ columns: rank plus nullity equals $n$, pivot columns plus free columns.
- Basis of a span: write the vectors as columns, row reduce, keep the original columns where the pivots are.

## Test yourself

1. Basis of $\mathbb{R}^2$ or not, and why? (a) $(2, 0), (0, 3)$. (b) $(1, 2), (2, 4)$. (c) $(1, 0), (0, 1), (1, 1)$. (d) $(0, 0), (1, 0)$.

2. Find the coordinates of $(2, 6)$ in the basis $(1, 1), (1, -1)$.

3. Find the wrong step: "$(1, 1, 0, 0)$, $(0, 1, 1, 0)$, $(0, 0, 1, 1)$ are linearly independent, so they form a basis of $\mathbb{R}^4$."

4. A $3 \times 5$ matrix has rank 3. What is the nullity? How many free variables does $Ax = \mathbf{0}$ have?

5. Find a basis of the span of $(1, 2, 3)$, $(2, 4, 6)$, $(1, 0, 1)$, and its dimension.

6. Are $(1, 1)$ and $(2, 2)$ independent? Describe their span.

> **Answers.**
>
> 1. (a) Yes: two pivot columns, two independent vectors in $\mathbb{R}^2$. (b) No: $(2, 4) = 2(1, 2)$, dependent, span only a line. (c) No: spans the plane but dependent, $(1, 1) = (1, 0) + (0, 1)$. (d) No: holds the zero vector so dependent, spans only the $x$-axis.
>
> 2. $\lambda_1 + \lambda_2 = 2$, $\lambda_1 - \lambda_2 = 6$. So $\lambda_1 = 4$, $\lambda_2 = -2$. Check: $4(1, 1) - 2(1, -1) = (2, 6)$.
>
> 3. Independence is correct, but the conclusion is wrong: the set must also span $\mathbb{R}^4$. With numbers $a, b, c$ these vectors give $(a, a + b, b + c, c)$. The vector $(1, 0, 0, 0)$ needs $a = 1$, $b = -1$, $c = 0$, but then the third entry is $-1$, not 0.
>
> 4. $5 - 3 = 2$. Two free variables.
>
> 5. As columns, the rows are $(1, 2, 1)$, $(2, 4, 0)$, $(3, 6, 1)$. Apply $R_2 \to R_2 - 2R_1$ and $R_3 \to R_3 - 3R_1$: both new rows become $(0, 0, -2)$. Then $R_3 \to R_3 - R_2$: zero row. Pivots in columns 1 and 3. Basis: $(1, 2, 3)$ and $(1, 0, 1)$. Dimension 2. The second vector $(2, 4, 6)$ is twice the first.
>
> 6. Dependent: $2(1, 1) - (2, 2) = \mathbf{0}$. Span: the line through the origin along $(1, 1)$, dimension 1.

## Figures

```html figure=walk
<svg viewBox="0 0 300 176" role="img" aria-label="The point (1, 2) reached from the origin by one step of (1, 0) to the right and two steps of (0, 1) up. The origin (0, 0) takes zero steps of each.">
<defs><marker id="walk-acc" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="walk-head" d="M0 0 L8 4 L0 8 z"/></marker><style>.walk-head { fill: var(--accent); } .walk-grid { stroke: var(--line); fill: none; } .walk-v { stroke: var(--accent); stroke-width: 2; fill: none; } .walk-pt { fill: var(--fg); } .walk-o { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style></defs>
<path class="walk-grid" d="M20 14 V134 M50 14 V134 M80 14 V134 M110 14 V134 M140 14 V134 M170 14 V134 M20 134 H170 M20 104 H170 M20 74 H170 M20 44 H170 M20 14 H170"/>
<path class="fig-line" d="M20 104 H170 M50 14 V134"/>
<path class="walk-v" d="M50 104 L78 104" marker-end="url(#walk-acc)"/>
<path class="walk-v" d="M80 104 L80 76" marker-end="url(#walk-acc)"/>
<path class="walk-v" d="M80 74 L80 49" marker-end="url(#walk-acc)"/>
<circle class="walk-pt" cx="80" cy="44" r="4"/>
<circle class="walk-o" cx="50" cy="104" r="3.5"/>
<text class="fig-text" x="88" y="38">(1, 2)</text>
<text class="fig-note" x="65" y="120" text-anchor="middle">1 × (1, 0)</text>
<text class="fig-note" x="88" y="78">2 × (0, 1)</text>
<text class="fig-note" x="44" y="98" text-anchor="end">(0, 0)</text>
<text class="fig-note" x="186" y="40">steps of (1, 0):</text>
<text class="fig-note" x="186" y="56">the first entry</text>
<text class="fig-note" x="186" y="84">steps of (0, 1):</text>
<text class="fig-note" x="186" y="100">the second entry</text>
<text class="fig-text" x="8" y="166">(1, 2) = 1·(1, 0) + 2·(0, 1)</text>
</svg>
```

```html figure=combos
<svg viewBox="0 0 300 172" role="img" aria-label="Two arrows, x1 equal to (1, 1) and x2 equal to (2, 1), from the origin. Three of their combinations are marked: x1 plus x2 at (3, 2), x1 plus 2 x2 at (5, 3), and minus 3 x2 at (minus 6, minus 3).">
<defs><marker id="combos-acc" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="combos-head" d="M0 0 L8 4 L0 8 z"/></marker><style>.combos-head { fill: var(--accent); } .combos-grid { stroke: var(--line); fill: none; } .combos-v { stroke: var(--accent); stroke-width: 2; fill: none; } .combos-c { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style></defs>
<path class="combos-grid" d="M14 5 V159 M36 5 V159 M58 5 V159 M80 5 V159 M102 5 V159 M124 5 V159 M146 5 V159 M168 5 V159 M190 5 V159 M212 5 V159 M234 5 V159 M256 5 V159 M278 5 V159 M14 148 H278 M14 126 H278 M14 104 H278 M14 82 H278 M14 60 H278 M14 38 H278 M14 16 H278"/>
<path class="fig-line" d="M14 82 H278 M146 5 V159"/>
<path class="combos-v" d="M146 82 L166.6 61.4" marker-end="url(#combos-acc)"/>
<path class="combos-v" d="M146 82 L188.2 60.9" marker-end="url(#combos-acc)"/>
<text class="fig-text" x="164" y="56" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
<text class="fig-text" x="194" y="72">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
<circle class="combos-c" cx="212" cy="38" r="3.5"/>
<text class="fig-note" x="204" y="34" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan> + x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
<circle class="combos-c" cx="256" cy="16" r="3.5"/>
<text class="fig-note" x="248" y="20" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan> + 2x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
<circle class="combos-c" cx="14" cy="148" r="3.5"/>
<text class="fig-note" x="22" y="144" text-anchor="start">−3x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
</svg>
```

```html figure=grow
<svg viewBox="0 0 300 150" role="img" aria-label="Three panels. One vector, (1, 0): its combinations fill only a line. Add (0, 1): the two are independent and their combinations fill the plane. Add (2, 1): the plane is still all that is reached, and (2, 1) is 2 times (1, 0) plus (0, 1), so the three are dependent.">
<defs><marker id="grow-acc" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="grow-head" d="M0 0 L8 4 L0 8 z"/></marker><marker id="grow-mut" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><style>.grow-head { fill: var(--accent); } .grow-v { stroke: var(--accent); stroke-width: 2; fill: none; } .grow-x { stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; fill: none; } .grow-plane { fill: var(--surface); stroke: var(--accent); } .grow-span { stroke: var(--accent); stroke-width: 5; opacity: 0.35; fill: none; }</style></defs>
<text class="fig-text" x="4" y="14">1 vector</text>
<path class="grow-span" d="M4 76.4 H96"/>
<rect x="4" y="26" width="92" height="72.8" fill="none" class="fig-line" stroke-dasharray="2 3"/>
<path class="fig-line" d="M4 76.4 H96 M22.8 26 V98.8"/>
<path class="grow-v" d="M22.8 76.4 L48.8 76.4" marker-end="url(#grow-acc)"/>
<text class="fig-note" x="4" y="116.8">a line</text>
<text class="fig-note" x="4" y="132.8">independent</text>
<text class="fig-text" x="106" y="14">2 vectors</text>
<rect class="grow-plane" x="106" y="26" width="92" height="72.8" rx="3"/>
<path class="fig-line" d="M106 76.4 H198 M124.8 26 V98.8"/>
<path class="grow-v" d="M124.8 76.4 L150.8 76.4" marker-end="url(#grow-acc)"/>
<path class="grow-v" d="M124.8 76.4 L124.8 50.4" marker-end="url(#grow-acc)"/>
<text class="fig-note" x="106" y="116.8">the plane</text>
<text class="fig-note" x="106" y="132.8">independent</text>
<text class="fig-text" x="208" y="14">3 vectors</text>
<rect class="grow-plane" x="208" y="26" width="92" height="72.8" rx="3"/>
<path class="fig-line" d="M208 76.4 H300 M226.8 26 V98.8"/>
<path class="grow-v" d="M226.8 76.4 L252.8 76.4" marker-end="url(#grow-acc)"/>
<path class="grow-v" d="M226.8 76.4 L226.8 50.4" marker-end="url(#grow-acc)"/>
<path class="grow-x" d="M226.8 76.4 L278.8 50.4" marker-end="url(#grow-mut)"/>
<text class="fig-note" x="208" y="116.8">the plane</text>
<text class="fig-note" x="208" y="132.8">dependent</text>
</svg>
```

```html figure=grid
<svg viewBox="0 0 300 196" role="img" aria-label="The same point (3, 4) on two grids. Left, the standard grid: 3 steps of (1, 0) and 4 of (0, 1), coordinates 3 and 4. Right, the slanted grid of (1, 1) and (1, minus 1): 3.5 steps of (1, 1) and minus 0.5 of (1, minus 1), coordinates 7/2 and minus 1/2.">
<defs><marker id="grid-acc" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="grid-head" d="M0 0 L8 4 L0 8 z"/></marker><marker id="grid-mut" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><style>.grid-head { fill: var(--accent); } .grid-v { stroke: var(--accent); stroke-width: 2; fill: none; } .grid-w { stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 4 3; fill: none; } .grid-g { stroke: var(--line); fill: none; } .grid-pt { fill: var(--fg); }</style></defs>
<path class="grid-g" d="M8 24 V150 M8 150 H134 M29 24 V150 M8 129 H134 M50 24 V150 M8 108 H134 M71 24 V150 M8 87 H134 M92 24 V150 M8 66 H134 M113 24 V150 M8 45 H134 M134 24 V150 M8 24 H134"/>
<path class="fig-line" d="M8 129 H134 M29 24 V150"/>
<text class="fig-note" x="8" y="14">basis (1,0), (0,1)</text>
<path class="grid-w" d="M29 129 L90 129" marker-end="url(#grid-mut)"/>
<path class="grid-w" d="M92 129 L92 50" marker-end="url(#grid-mut)"/>
<path class="grid-v" d="M29 129 L48 129" marker-end="url(#grid-acc)"/>
<path class="grid-v" d="M29 129 L29 110" marker-end="url(#grid-acc)"/>
<circle class="grid-pt" cx="92" cy="45" r="4"/>
<text class="fig-note" x="85" y="41" text-anchor="end">(3, 4)</text>
<text class="fig-text" x="8" y="170">3 and 4</text>
<text class="fig-note" x="8" y="186">coordinates</text>
<path class="grid-g" d="M163 66 L205 24 M163 108 L247 24 M163 108 L205 150 M163 150 L289 24 M163 66 L247 150 M289 66 L205 150 M163 24 L289 150 M289 108 L247 150 M289 108 L205 24 M289 66 L247 24"/>
<path class="fig-line" d="M163 129 H289 M184 24 V150"/>
<text class="fig-note" x="163" y="14">basis (1,1), (1,−1)</text>
<path class="grid-w" d="M184 129 L256.1 56.9" marker-end="url(#grid-mut)"/>
<path class="grid-w" d="M257.5 55.5 L250.5 48.5" marker-end="url(#grid-mut)"/>
<path class="grid-v" d="M184 129 L203.6 109.4" marker-end="url(#grid-acc)"/>
<path class="grid-v" d="M184 129 L203.6 148.6" marker-end="url(#grid-acc)"/>
<circle class="grid-pt" cx="247" cy="45" r="4"/>
<text class="fig-note" x="240" y="41" text-anchor="end">(3, 4)</text>
<text class="fig-text" x="163" y="170">7/2 and −1/2</text>
<text class="fig-note" x="163" y="186">coordinates</text>
</svg>
```

```html figure=yaxis
<svg viewBox="0 0 300 140" role="img" aria-label="The y-axis drawn in the plane. One arrow, (0, 1), lies on it. The points (0, 2.5) and (0, minus 1.5) are 2.5 times and minus 1.5 times that arrow. Each point has two components, but one vector is enough, so the dimension is 1.">
<defs><marker id="yaxis-acc" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="yaxis-head" d="M0 0 L8 4 L0 8 z"/></marker><style>.yaxis-head { fill: var(--accent); } .yaxis-v { stroke: var(--accent); stroke-width: 2; fill: none; } .yaxis-line { stroke: var(--accent); stroke-width: 5; opacity: 0.35; fill: none; } .yaxis-pt { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style></defs>
<path class="fig-line" d="M20 84 H116"/>
<path class="yaxis-line" d="M68 12 V132"/>
<path class="yaxis-v" d="M68 84 L68 62" marker-end="url(#yaxis-acc)"/>
<text class="fig-text" x="76" y="76">(0, 1)</text>
<circle class="yaxis-pt" cx="68" cy="24" r="3.5"/>
<text class="fig-note" x="76" y="28">2.5·(0, 1)</text>
<circle class="yaxis-pt" cx="68" cy="120" r="3.5"/>
<text class="fig-note" x="76" y="124">−1.5·(0, 1)</text>
<text class="fig-note" x="150" y="40">each point: 2 entries</text>
<text class="fig-note" x="150" y="60">basis: 1 vector</text>
<text class="fig-text" x="150" y="84">dimension 1</text>
</svg>
```

```html figure=rn
<svg viewBox="0 0 300 150" role="img" aria-label="Two matrices, each column marked pivot or free. The 2 by 3 matrix has 2 pivot columns and 1 free column: rank 2 plus nullity 1 equals 3 columns. The 5 by 4 matrix has pivot columns 1, 2 and 4 and free column 3: rank 3 plus nullity 1 equals 4 columns.">
<style>.rn-p { fill: var(--surface); stroke: var(--accent); } .rn-f { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
<text class="fig-note" x="8" y="14">statement 3's 2 by 3 matrix</text>
<rect class="rn-p" x="8" y="22" width="48" height="24" rx="3"/>
<text class="fig-note" x="32" y="38" text-anchor="middle">pivot</text>
<rect class="rn-p" x="60" y="22" width="48" height="24" rx="3"/>
<text class="fig-note" x="84" y="38" text-anchor="middle">pivot</text>
<rect class="rn-f" x="112" y="22" width="48" height="24" rx="3"/>
<text class="fig-note" x="136" y="38" text-anchor="middle">free</text>
<text class="fig-text" x="8" y="64">rank 2 + nullity 1 = 3</text>
<text class="fig-note" x="8" y="84">the 5 by 4 matrix below</text>
<rect class="rn-p" x="8" y="92" width="48" height="24" rx="3"/>
<text class="fig-note" x="32" y="108" text-anchor="middle">pivot</text>
<rect class="rn-p" x="60" y="92" width="48" height="24" rx="3"/>
<text class="fig-note" x="84" y="108" text-anchor="middle">pivot</text>
<rect class="rn-f" x="112" y="92" width="48" height="24" rx="3"/>
<text class="fig-note" x="136" y="108" text-anchor="middle">free</text>
<rect class="rn-p" x="164" y="92" width="48" height="24" rx="3"/>
<text class="fig-note" x="188" y="108" text-anchor="middle">pivot</text>
<text class="fig-text" x="8" y="134">rank 3 + nullity 1 = 4</text>
</svg>
```

```html figure=find1
<svg viewBox="0 0 300 212" role="img" aria-label="Step 1 of finding a basis. The four vectors x1 to x4 are the columns of a 5 by 4 matrix A. Subtracting twice row 1 from row 2, and adding row 1 to rows 3, 4 and 5, clears the first column below its leading 1. The new rows are 0, minus 5, minus 10, 10; 0, 3, 6, minus 6; 0, 4, 8, minus 7; and a row of zeros.">
<style>.find1-box { fill: var(--surface); stroke: var(--accent); }</style>
<text class="fig-note" x="8" y="32">the vectors</text>
<text class="fig-note" x="8" y="48">as columns of A</text>
<text class="fig-note"><tspan x="178" y="14" text-anchor="middle">x<tspan dy="3">1</tspan></tspan><tspan x="206" y="14" text-anchor="middle">x<tspan dy="3">2</tspan></tspan><tspan x="234" y="14" text-anchor="middle">x<tspan dy="3">3</tspan></tspan><tspan x="262" y="14" text-anchor="middle">x<tspan dy="3">4</tspan></tspan></text>
<path class="fig-line" d="M164 22 h-4 V101 h4 M276 22 h4 V101 h-4"/>
<text class="fig-note"><tspan x="178" y="35" text-anchor="middle">1</tspan><tspan x="206" y="35" text-anchor="middle">2</tspan><tspan x="234" y="35" text-anchor="middle">3</tspan><tspan x="262" y="35" text-anchor="middle">−1</tspan><tspan x="178" y="50" text-anchor="middle">2</tspan><tspan x="206" y="50" text-anchor="middle">−1</tspan><tspan x="234" y="50" text-anchor="middle">−4</tspan><tspan x="262" y="50" text-anchor="middle">8</tspan><tspan x="178" y="65" text-anchor="middle">−1</tspan><tspan x="206" y="65" text-anchor="middle">1</tspan><tspan x="234" y="65" text-anchor="middle">3</tspan><tspan x="262" y="65" text-anchor="middle">−5</tspan><tspan x="178" y="80" text-anchor="middle">−1</tspan><tspan x="206" y="80" text-anchor="middle">2</tspan><tspan x="234" y="80" text-anchor="middle">5</tspan><tspan x="262" y="80" text-anchor="middle">−6</tspan><tspan x="178" y="95" text-anchor="middle">−1</tspan><tspan x="206" y="95" text-anchor="middle">−2</tspan><tspan x="234" y="95" text-anchor="middle">−3</tspan><tspan x="262" y="95" text-anchor="middle">1</tspan></text>
<path class="fig-line" d="M8 111 H292"/>
<rect class="find1-box" x="158" y="141" width="124" height="62" rx="4" pointer-events="none"/>
<text class="fig-text" x="8" y="138">1  clear column 1</text>
<text class="fig-note" x="8" y="161">R<tspan dy="3">2</tspan><tspan dy="-3"> − 2R</tspan><tspan dy="3">1</tspan></text>
<text class="fig-note" x="8" y="179">R<tspan dy="3">3</tspan><tspan dy="-3">, R</tspan><tspan dy="3">4</tspan><tspan dy="-3">, R</tspan><tspan dy="3">5</tspan><tspan dy="-3"> + R</tspan><tspan dy="3">1</tspan></text>
<path class="fig-line" d="M164 125 h-4 V204 h4 M276 125 h4 V204 h-4"/>
<text class="fig-text"><tspan x="178" y="153" text-anchor="middle">0</tspan><tspan x="206" y="153" text-anchor="middle">−5</tspan><tspan x="234" y="153" text-anchor="middle">−10</tspan><tspan x="262" y="153" text-anchor="middle">10</tspan><tspan x="178" y="168" text-anchor="middle">0</tspan><tspan x="206" y="168" text-anchor="middle">3</tspan><tspan x="234" y="168" text-anchor="middle">6</tspan><tspan x="262" y="168" text-anchor="middle">−6</tspan><tspan x="178" y="183" text-anchor="middle">0</tspan><tspan x="206" y="183" text-anchor="middle">4</tspan><tspan x="234" y="183" text-anchor="middle">8</tspan><tspan x="262" y="183" text-anchor="middle">−7</tspan><tspan x="178" y="198" text-anchor="middle">0</tspan><tspan x="206" y="198" text-anchor="middle">0</tspan><tspan x="234" y="198" text-anchor="middle">0</tspan><tspan x="262" y="198" text-anchor="middle">0</tspan></text>
<text class="fig-note"><tspan x="178" y="138" text-anchor="middle">1</tspan><tspan x="206" y="138" text-anchor="middle">2</tspan><tspan x="234" y="138" text-anchor="middle">3</tspan><tspan x="262" y="138" text-anchor="middle">−1</tspan></text>
</svg>
```

```html figure=find2
<svg viewBox="0 0 300 226" role="img" aria-label="Steps 2 and 3. Dividing row 2 by minus 5, clearing column 2 below it and moving the zero row down gives an echelon form with pivots in columns 1, 2 and 4; column 3 has none. The columns in the same places of the original matrix A, x1, x2 and x4, are kept as the basis.">
<style>.find2-piv { fill: none; stroke: var(--accent); stroke-width: 1.5; } .find2-keep { fill: var(--surface); stroke: var(--accent); } .find2-drop { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
<text class="fig-text" x="8" y="23">2  clear column 2</text>
<text class="fig-note" x="8" y="46">R<tspan dy="3">2</tspan><tspan dy="-3"> ÷ (−5)</tspan></text>
<text class="fig-note" x="8" y="64">R<tspan dy="3">3</tspan><tspan dy="-3"> − 3R</tspan><tspan dy="3">2</tspan><tspan dy="-3">, R</tspan><tspan dy="3">4</tspan><tspan dy="-3"> − 4R</tspan><tspan dy="3">2</tspan></text>
<text class="fig-note" x="8" y="82">swap R<tspan dy="3">3</tspan><tspan dy="-3">, R</tspan><tspan dy="3">4</tspan></text>
<rect class="find2-piv" x="168" y="12" width="20" height="15" rx="3"/>
<rect class="find2-piv" x="196" y="27" width="20" height="15" rx="3"/>
<rect class="find2-piv" x="252" y="42" width="20" height="15" rx="3"/>
<rect class="find2-drop" x="222" y="10" width="24" height="79" rx="3"/>
<path class="fig-line" d="M164 10 h-4 V89 h4 M276 10 h4 V89 h-4"/>
<text class="fig-text"><tspan x="178" y="23" text-anchor="middle">1</tspan><tspan x="206" y="23" text-anchor="middle">2</tspan><tspan x="234" y="23" text-anchor="middle">3</tspan><tspan x="262" y="23" text-anchor="middle">−1</tspan><tspan x="178" y="38" text-anchor="middle">0</tspan><tspan x="206" y="38" text-anchor="middle">1</tspan><tspan x="234" y="38" text-anchor="middle">2</tspan><tspan x="262" y="38" text-anchor="middle">−2</tspan><tspan x="178" y="53" text-anchor="middle">0</tspan><tspan x="206" y="53" text-anchor="middle">0</tspan><tspan x="234" y="53" text-anchor="middle">0</tspan><tspan x="262" y="53" text-anchor="middle">1</tspan></text>
<text class="fig-note"><tspan x="178" y="68" text-anchor="middle">0</tspan><tspan x="206" y="68" text-anchor="middle">0</tspan><tspan x="234" y="68" text-anchor="middle">0</tspan><tspan x="262" y="68" text-anchor="middle">0</tspan><tspan x="178" y="83" text-anchor="middle">0</tspan><tspan x="206" y="83" text-anchor="middle">0</tspan><tspan x="234" y="83" text-anchor="middle">0</tspan><tspan x="262" y="83" text-anchor="middle">0</tspan></text>
<text class="fig-note" x="234" y="103" text-anchor="middle">no pivot</text>
<path class="fig-line" d="M8 113 H292"/>
<rect class="find2-keep" x="166" y="117" width="24" height="95" rx="3" pointer-events="none"/>
<rect class="find2-keep" x="194" y="117" width="24" height="95" rx="3" pointer-events="none"/>
<rect class="find2-drop" x="222" y="117" width="24" height="95" rx="3"/>
<rect class="find2-keep" x="250" y="117" width="24" height="95" rx="3" pointer-events="none"/>
<text class="fig-text" x="8" y="141">3  keep those</text>
<text class="fig-note" x="8" y="159">columns of A</text>
<text class="fig-note" x="8" y="183">basis: x<tspan dy="3">1</tspan><tspan dy="-3">, x</tspan><tspan dy="3">2</tspan><tspan dy="-3">, x</tspan><tspan dy="3">4</tspan></text>
<text class="fig-note"><tspan x="178" y="129" text-anchor="middle">x<tspan dy="3">1</tspan></tspan><tspan x="206" y="129" text-anchor="middle">x<tspan dy="3">2</tspan></tspan><tspan x="234" y="129" text-anchor="middle">x<tspan dy="3">3</tspan></tspan><tspan x="262" y="129" text-anchor="middle">x<tspan dy="3">4</tspan></tspan></text>
<path class="fig-line" d="M164 137 h-4 V216 h4 M276 137 h4 V216 h-4"/>
<text class="fig-text"><tspan x="178" y="150" text-anchor="middle">1</tspan><tspan x="206" y="150" text-anchor="middle">2</tspan><tspan x="234" y="150" text-anchor="middle">3</tspan><tspan x="262" y="150" text-anchor="middle">−1</tspan><tspan x="178" y="165" text-anchor="middle">2</tspan><tspan x="206" y="165" text-anchor="middle">−1</tspan><tspan x="234" y="165" text-anchor="middle">−4</tspan><tspan x="262" y="165" text-anchor="middle">8</tspan><tspan x="178" y="180" text-anchor="middle">−1</tspan><tspan x="206" y="180" text-anchor="middle">1</tspan><tspan x="234" y="180" text-anchor="middle">3</tspan><tspan x="262" y="180" text-anchor="middle">−5</tspan><tspan x="178" y="195" text-anchor="middle">−1</tspan><tspan x="206" y="195" text-anchor="middle">2</tspan><tspan x="234" y="195" text-anchor="middle">5</tspan><tspan x="262" y="195" text-anchor="middle">−6</tspan><tspan x="178" y="210" text-anchor="middle">−1</tspan><tspan x="206" y="210" text-anchor="middle">−2</tspan><tspan x="234" y="210" text-anchor="middle">−3</tspan><tspan x="262" y="210" text-anchor="middle">1</tspan></text>
</svg>
```
