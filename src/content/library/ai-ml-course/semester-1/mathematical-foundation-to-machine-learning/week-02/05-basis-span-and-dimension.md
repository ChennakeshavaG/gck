---
title: "[Draft] Span, basis and dimension"
date: 2026-11-15
description: "How a few vectors can stand for every vector of a space, what makes such a set a basis, why a space has many bases but one size of basis, and how to find a basis by row reduction."
---

A vector space holds infinitely many vectors, but a few of them are enough to build all the others. Such a smallest set is a **basis**, and the number of vectors in it is the **dimension** of the space. In machine learning a data set is a matrix whose columns are features, and a column that can be built from other columns adds nothing; finding a basis among the columns shows how many of them carry information, and which can be dropped without loss. Reducing many features to fewer is called dimensionality reduction ([Choosing a clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/01-choosing-a-clustering/)).

## Two vectors for every point of the plane

$\mathbb{R}^2$ is the set of all columns with two real entries:

$$
\mathbb{R}^2 = \left\{ \begin{bmatrix} a \\ b \end{bmatrix} \;\middle|\; a, b \in \mathbb{R} \right\}
$$

Take the vector $(1, 2)$. It is one step of $(1, 0)$ followed by two steps of $(0, 1)$.

```figure
walk
Each entry of the point is a number of steps.
```

$$
\begin{bmatrix} 1 \\ 2 \end{bmatrix} = 1 \begin{bmatrix} 1 \\ 0 \end{bmatrix} + 2 \begin{bmatrix} 0 \\ 1 \end{bmatrix}
$$

The same holds for any vector $(a, b)$: its entries are the numbers that multiply $(1, 0)$ and $(0, 1)$.

$$
\begin{bmatrix} a \\ b \end{bmatrix} = a \begin{bmatrix} 1 \\ 0 \end{bmatrix} + b \begin{bmatrix} 0 \\ 1 \end{bmatrix}
$$

The zero vector is no exception. Its entries are 0 and 0, so it takes zero steps of each:

$$
\begin{bmatrix} 0 \\ 0 \end{bmatrix} = 0 \begin{bmatrix} 1 \\ 0 \end{bmatrix} + 0 \begin{bmatrix} 0 \\ 1 \end{bmatrix}
$$

Instead of the whole plane, it is enough to keep the set

$$
B = \left\{ \begin{bmatrix} 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \end{bmatrix} \right\}
$$

and, for each point, the two numbers that go with it. $B$ has two vectors, and this count, 2, will be the dimension of $\mathbb{R}^2$. $\mathbb{R}^3$ works the same way with three vectors:

$$
\left\{ \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix} \right\}
$$

$$
\begin{aligned}
\begin{bmatrix} a \\ b \\ c \end{bmatrix} &= a \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix} + b \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix} \\
&\quad + c \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}
\end{aligned}
$$

## Bases and data

Put vectors as the columns of a matrix and row reduce it: the pivot columns are linearly independent, and every other column is a combination of the pivot columns to its left ([Linear combinations and linear independence](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/)). Such a column is redundant: it can be worked out from the others and dropped without losing anything.

A data set with 10,000 features and 10 lakh (1,000,000) examples is a matrix with 10,000 columns. If some columns are combinations of others, the independent columns alone hold everything the data says, and the rest can be deleted. A small case: area in square metres is area in square feet times 0.0929, so one of the two area columns adds nothing.

| area (sq ft) | area (sq m) | rooms |
| --- | --- | --- |
| 1000 | 92.9 | 2 |
| 1500 | 139.35 | 3 |
| 2000 | 185.8 | 3 |

Real data is rarely this exact. Principal component analysis (PCA) ([Feature engineering: binning and encoding](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/)) also uses a basis, in a different way: it builds new directions out of all the features and keeps the few along which the data varies most. Dropping exact combinations removes redundant features ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)); PCA finds a better basis.

## Generating sets and span

Let $V$ be a vector space and $\mathcal{A} = \{x_1, x_2, \dots, x_k\}$ a set of vectors taken from $V$. ($\mathcal{A}$ is a curly capital A, the usual letter for a set of vectors.)

- $\mathcal{A}$ is a **generating set** of $V$ if every vector of $V$ is a linear combination of $x_1, \dots, x_k$.
- The **span** of $\mathcal{A}$ is the set of all linear combinations of its vectors:

$$
\begin{aligned}
\operatorname{span}[\mathcal{A}] = \{\, & \lambda_1 x_1 + \lambda_2 x_2 \\
& + \dots + \lambda_k x_k \\
& \mid \lambda_1, \dots, \lambda_k \in \mathbb{R} \,\}
\end{aligned}
$$

Here $\lambda_1, \dots, \lambda_k$ (said "lambda one" and so on) are any real numbers, one for each vector. The shorter $[\mathcal{A}]$ means the same set. When $\mathcal{A}$ is a generating set of $V$, its span is all of $V$, written $V = \operatorname{span}[\mathcal{A}]$; "$\mathcal{A}$ spans $V$" says the same.

Take two vectors, $x_1 = (1, 1)$ and $x_2 = (2, 1)$. A few of their combinations are $1 \cdot x_1 + 1 \cdot x_2$, $1 \cdot x_1 + 2x_2$ and $0 \cdot x_1 - 3x_2$.

```figure
combos
Every other choice of the two numbers gives another point.
```

There are infinitely many such combinations, one for each choice of $\lambda_1$ and $\lambda_2$, and together they are the span. For these two vectors the span is the whole plane, because they do not lie on one line. Any point $(p, q)$ is reached by solving for $\lambda_1$ and $\lambda_2$:

$$
\begin{aligned}
\lambda_1 + 2\lambda_2 &= p \\
\lambda_1 + \lambda_2 &= q \\
\lambda_2 &= p - q \\
\lambda_1 &= 2q - p
\end{aligned}
$$

So $\{x_1, x_2\}$ is a generating set of $\mathbb{R}^2$, and so is $B$.

## A basis: the smallest generating set

A generating set can hold more vectors than it needs. Add $(2, 1)$ to $B$ and the set still generates the plane, but $(2, 1)$ adds nothing: it is already $2 \cdot (1, 0) + 1 \cdot (0, 1)$.

```figure
grow
A set grown one vector at a time: what it reaches, and whether it is independent.
```

A generating set is **minimal** if no smaller set taken from it still spans $V$: remove any one vector and what is left fails to generate $V$. A minimal generating set is a **basis** of $V$. Sets in $\mathbb{R}^2$, with one non-example for each condition:

| Set | Spans | Indep. |
| --- | --- | --- |
| (1,0), (0,1) | yes | yes |
| (1,0) | no | yes |
| (1,0), (0,1), (2,1) | yes | no |
| (1,1), (2,2) | no | no |

Only the first set is a basis. A basis needs both: it must span the space, and its vectors must be linearly independent. Independence alone is not enough, as the second row shows; spanning alone is not enough, as the third row shows.

These four statements about a set $\mathcal{B}$ of vectors in $V$ all say the same thing; each implies the others:

1. $\mathcal{B}$ is a basis of $V$.
2. $\mathcal{B}$ is a minimal generating set of $V$.
3. $\mathcal{B}$ is a **maximal linearly independent set** in $V$: it is independent, and adding any other vector of $V$ to it makes it dependent.
4. Every vector $x$ of $V$ is a linear combination of the vectors of $\mathcal{B}$, and that combination is unique.

Statement 3 can be checked on $B$. Add one more vector with two entries, for example $(2, 1)$, and put the three vectors as the columns of a matrix:

$$
\begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & 1 \end{bmatrix}
$$

It is already in echelon form, with pivots in columns 1 and 2. Column 3 has no pivot, so the three vectors are dependent, as post 04's test says. Any third vector does the same, since two rows hold at most two pivots. Two is the most an independent set in $\mathbb{R}^2$ can hold, which is what "maximal" means.

Statement 4 says each vector has exactly one set of numbers. Written out with $\mathcal{B} = \{b_1, \dots, b_k\}$: if

$$
x = \sum_{i=1}^{k} \lambda_i b_i = \sum_{i=1}^{k} \psi_i b_i
$$

then $\lambda_i = \psi_i$ for every $i$ from 1 to $k$. Here $\sum_{i=1}^{k}$ means "add the terms for $i = 1$ to $k$", and $\psi_i$ (said "psi i") is a second set of numbers that also gives $x$.

One question on statement 4: why must $\lambda_i$ equal $\psi_i$?

> **Answers.**
>
> Subtract one sum from the other: $\sum_i (\lambda_i - \psi_i) b_i = x - x = 0$. The $b_i$ are independent, so the only combination of them that gives the zero vector has every number 0. So $\lambda_i - \psi_i = 0$ for each $i$.

A basis is often written as an **ordered basis**: a list whose order is fixed, here $(1, 0)$ first and $(0, 1)$ second. The order is fixed because the numbers of a vector are read in the same order. In the basis $(1, 0), (0, 1)$ the vector $(1, 2)$ has the numbers 1 and 2; with the order swapped it has 2 and 1.

One more fact: the zero vector can be written in any basis, but it can never be part of one. A set that holds $0$ is dependent, because $1 \cdot 0 = 0$ is a combination equal to zero whose number is not 0.

## The standard basis, and others

$\{(1, 0), (0, 1)\}$ is the **standard basis** (also called the canonical basis) of $\mathbb{R}^2$. Its vectors are the unit vectors along the two axes: $(1, 0)$ along $x$ and $(0, 1)$ along $y$, the arrows $\hat{i}$ and $\hat{j}$ of [What a vector is](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/). There is one standard basis, but it is not the only basis.

Take $(1, 1)$ and $(1, -1)$. Any $n$ independent vectors in $\mathbb{R}^n$ span it, so here it is enough to check that the two are independent. Put them as columns and row reduce:

$$
\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}
\xrightarrow{R_2 \to R_2 - R_1}
\begin{bmatrix} 1 & 1 \\ 0 & -2 \end{bmatrix}
$$

Both columns have a pivot, so the two vectors are independent, and they form a basis. Before reading on, find the numbers $\lambda_1$ and $\lambda_2$ that give $(3, 4)$:

$$
\lambda_1 \begin{bmatrix} 1 \\ 1 \end{bmatrix} + \lambda_2 \begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} 3 \\ 4 \end{bmatrix}
$$

Row by row this is a pair of equations:

$$
\begin{aligned}
\lambda_1 + \lambda_2 &= 3 \\
\lambda_1 - \lambda_2 &= 4
\end{aligned}
$$

> **Answers.**
>
> Adding the two equations removes $\lambda_2$: $2\lambda_1 = 7$, so $\lambda_1 = \tfrac{7}{2}$, and then $\lambda_2 = 3 - \tfrac{7}{2} = -\tfrac{1}{2}$.

The two numbers are the **coordinates** of $(3, 4)$ in the basis $(1, 1), (1, -1)$. In the standard basis its coordinates are 3 and 4.

```figure
grid
The same point on two grids, with its coordinates in each.
```

The point did not move; only the grid it is measured on changed, and so its coordinates changed. The same working for any $(a, b)$ gives

$$
\begin{bmatrix} a \\ b \end{bmatrix} = \frac{a + b}{2} \begin{bmatrix} 1 \\ 1 \end{bmatrix} + \frac{a - b}{2} \begin{bmatrix} 1 \\ -1 \end{bmatrix}
$$

so every vector of the plane has coordinates in this basis, which is another way to see that it spans $\mathbb{R}^2$. Now do one yourself: for $(5, 1)$ the equations are $\lambda_1 + \lambda_2 = 5$ and $\lambda_1 - \lambda_2 = 1$. Finish it, then check with the formula.

> **Answers.**
>
> Adding gives $2\lambda_1 = 6$, so $\lambda_1 = 3$ and $\lambda_2 = 2$. Check: $3(1, 1) + 2(1, -1) = (5, 1)$. The formula gives $\tfrac{5 + 1}{2} = 3$ and $\tfrac{5 - 1}{2} = 2$.

The row reduction above can be carried on to the identity matrix:

$$
\begin{aligned}
& \begin{bmatrix} 1 & 1 \\ 0 & -2 \end{bmatrix} \\
& \xrightarrow{R_2 \to R_2 / (-2)} \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix} \\
& \xrightarrow{R_1 \to R_1 - R_2} \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}
\end{aligned}
$$

This shows that the matrix has a pivot in every row and every column, which is the test that its columns form a basis of $\mathbb{R}^2$. It does not turn $(1, 1), (1, -1)$ into the standard basis: row operations change the columns, so the two sets stay two different bases of the same space.

## Bases of three and four dimensions

$\mathbb{R}^3$ has many bases too. Besides the standard basis, here are two more:

$$
\begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}, \begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix}
$$

$$
\begin{bmatrix} 0.5 \\ 0.8 \\ 0.4 \end{bmatrix}, \begin{bmatrix} 1.8 \\ 0.3 \\ 0.3 \end{bmatrix}, \begin{bmatrix} -2.2 \\ -3.3 \\ 1.5 \end{bmatrix}
$$

As columns, the first set is already in echelon form, with a pivot in each of its three columns:

$$
\begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}
$$

The second set also gives three pivot columns, with longer arithmetic. Three independent vectors in $\mathbb{R}^3$ span it, so both sets are bases.

Now a set in $\mathbb{R}^4$, where each vector has four entries:

$$
\begin{bmatrix} 1 \\ 0 \\ 0 \\ 1 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \\ 0 \\ 1 \end{bmatrix}, \begin{bmatrix} 0 \\ 0 \\ 1 \\ 1 \end{bmatrix}
$$

These three are independent: the first three entries of $\lambda_1, \lambda_2, \lambda_3$ times them are $\lambda_1, \lambda_2, \lambda_3$, so the combination is zero only when all three numbers are 0. They are still not a basis of $\mathbb{R}^4$, because they do not span it. The vector $(0, 0, 0, 1)$ is not a combination of them: its first three entries force $\lambda_1 = \lambda_2 = \lambda_3 = 0$, and then the fourth entry is 0, not 1. Three vectors give at most three independent directions, and $\mathbb{R}^4$ has four. Add $(0, 0, 0, 1)$ and the four vectors are a basis.

## Dimension

Every basis of a space has the same number of vectors. That number is the **dimension** of the space $V$, written $\dim(V)$ and said "dimension of V". So $\dim(\mathbb{R}^2) = 2$ and $\dim(\mathbb{R}^3) = 3$, and $\dim(\mathbb{R}^n) = n$.

The $y$-axis is a subspace of $\mathbb{R}^2$ ([Subspaces, and the null space of a matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/)). Its points are $(0, b)$ for any real $b$, and each of them is $b$ times one vector:

$$
\begin{bmatrix} 0 \\ b \end{bmatrix} = b \begin{bmatrix} 0 \\ 1 \end{bmatrix}
$$

```figure
yaxis
The y-axis, drawn as a thick line, is every multiple of the one arrow (0, 1).
```

So $\{(0, 1)\}$ is a basis of the $y$-axis, and its dimension is 1. Dimension counts the vectors in a basis, not the entries in each vector: the $y$-axis lives inside the plane, but it has only one direction.

A subspace can never need more basis vectors than the space around it. If $U$ is a subspace of $V$ (with finite dimension), then

$$
\begin{aligned}
& \dim(U) \le \dim(V) \\
& \dim(U) = \dim(V) \\
& \quad \text{if and only if } U = V
\end{aligned}
$$

The $y$-axis has dimension 1 and the plane 2. A subspace of the plane with dimension 2 would hold two independent vectors, which span the whole plane, so it would be the plane itself.

## Rank and nullity

The pivot columns of a matrix give a count that post 07 of week 1 called the rank ([Rank and how many solutions](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/)). For a matrix $A$ with $n$ columns, row reduction splits the columns into two kinds:

- the pivot columns: their number is the **rank** of $A$, written $\rho(A)$ (said "rho of A");
- the non-pivot columns: each gives one free variable ([Echelon forms, pivots and free variables](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/)) in the solutions of $Ax = 0$, and their number is the **nullity** of $A$.

The null space of $A$ is the set of solutions of $Ax = 0$ (post 03), and the nullity is its dimension. Every column is one kind or the other, which gives the **rank-nullity theorem**:

$$
\rho(A) + \operatorname{nullity}(A) = n
$$

where $n$ is the number of columns of $A$, the number of unknowns in $Ax = 0$.

```figure
rn
Every column is counted once, in the rank or in the nullity.
```

For the $2 \times 3$ matrix of statement 3, the rank is 2 and the nullity is 1. Write $c_1, c_2, c_3$ for its columns. Column 3 is $c_3 = 2c_1 + c_2$, so $-2c_1 - c_2 + c_3 = 0$, and the null space is every multiple of $(-2, -1, 1)$. That null space is a line through the origin in $\mathbb{R}^3$, of dimension 1. The nullity counts directions of solutions; the non-pivot columns themselves are not the vectors that $A$ sends to zero.

## Finding a basis of a span

A basis can be found from a generating set by dropping vectors that are combinations of the others; row reduction does this in one pass:

1. Write the vectors as the columns of a matrix $A$.
2. Row reduce $A$ to an echelon form.
3. Find the pivot columns.
4. Take the columns in the same positions from the original $A$. They form a basis of the span.

Here are four vectors with five entries each. Their span $U$ is a subspace of $\mathbb{R}^5$, and it cannot be all of $\mathbb{R}^5$, since four vectors give at most four directions.

$$
x_1 = \begin{bmatrix} 1 \\ 2 \\ -1 \\ -1 \\ -1 \end{bmatrix},\;
x_2 = \begin{bmatrix} 2 \\ -1 \\ 1 \\ 2 \\ -2 \end{bmatrix}
$$

$$
x_3 = \begin{bmatrix} 3 \\ -4 \\ 3 \\ 5 \\ -3 \end{bmatrix},\;
x_4 = \begin{bmatrix} -1 \\ 8 \\ -5 \\ -6 \\ 1 \end{bmatrix}
$$

```figure
find1
Step 1 uses the 1 at the top left as the pivot and clears the rest of column 1. The changed rows are boxed; row 1 stays as it is.
```

Before looking at the next figure, decide which columns will have pivots. Column 3 of the matrix above is twice column 2 in rows 2 to 5, which is a hint.

```figure
find2
Step 2 leaves pivots in columns 1, 2 and 4, boxed, and none in column 3. Step 3 goes back to the original matrix and keeps the columns in those places: x1, x2 and x4.
```

So $\{x_1, x_2, x_4\}$ is a basis of $U$, and $\dim(U) = 3$. Column 3 has no pivot, so it is a combination of the pivot columns to its left: in the echelon form it is 2 times column 2 minus column 1. The same numbers hold for the original columns, so $x_3 = -x_1 + 2x_2$. Check it entry by entry:

$$
-\begin{bmatrix} 1 \\ 2 \\ -1 \\ -1 \\ -1 \end{bmatrix} + 2 \begin{bmatrix} 2 \\ -1 \\ 1 \\ 2 \\ -2 \end{bmatrix} = \begin{bmatrix} 3 \\ -4 \\ 3 \\ 5 \\ -3 \end{bmatrix}
$$

One question on step 3: why take the columns from the original $A$ and not from the echelon form?

> **Answers.**
>
> Row operations change the columns, so the columns of the echelon form are different vectors and need not lie in $U$ at all. What row operations keep is which columns depend on which: a combination of columns that gives zero before the operations gives zero after. So the pivot positions found in the echelon form pick out independent columns of the original $A$.

The rank-nullity theorem fits this example: 4 columns, rank 3, nullity 1, and the null space is every multiple of $(1, -2, 1, 0)$, which is $x_3 = -x_1 + 2x_2$ moved to one side.

The method has a loop over the columns, so it can be written as a short function. Each line is named after the step it does:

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

Indexes start at 0 in code, so `[0, 1, 3]` are columns 1, 2 and 4. The test `> 1e-9` treats a tiny number left by rounding as zero.

## Symbols

| Symbol | Means |
| --- | --- |
| $\mathcal{A}$, $\mathcal{B}$ | "curly A", "curly B": a set of vectors |
| $\operatorname{span}[\mathcal{A}]$, $[\mathcal{A}]$ | all linear combinations of the vectors in $\mathcal{A}$ |
| $\lambda_i$, $\psi_i$ | "lambda i", "psi i": the number that multiplies the $i$th vector |
| $\sum_{i=1}^{k}$ | add the terms for $i = 1$ to $k$ |
| $b_i$ | the $i$th vector of a basis |
| $\dim(V)$ | the number of vectors in a basis of $V$ |
| $\rho(A)$ | "rho of A": the rank, the number of pivot columns |
| $\operatorname{nullity}(A)$ | the dimension of the null space |

## What to remember

- The span of a set is all its linear combinations. A generating set of $V$ spans all of $V$.
- A basis is a generating set with nothing extra: it spans $V$ and its vectors are independent. Both conditions are needed.
- The same idea four ways: a basis, a minimal generating set, a maximal independent set, a set in which every vector has exactly one set of coordinates.
- A space has many bases. The coordinates of a vector depend on the basis; the vector does not.
- Every basis of a space has the same size, the dimension. Dimension counts basis vectors, not entries: the $y$-axis has dimension 1.
- A set holding the zero vector is never a basis.
- For a matrix with $n$ columns, rank plus nullity is $n$: pivot columns plus free columns.
- To find a basis of a span: vectors as columns, row reduce, and keep the original columns where the pivots are.

## Test yourself

1. Is each set a basis of $\mathbb{R}^2$? Say why. (a) $(2, 0), (0, 3)$. (b) $(1, 2), (2, 4)$. (c) $(1, 0), (0, 1), (1, 1)$. (d) $(0, 0), (1, 0)$.
2. Find the coordinates of $(2, 6)$ in the basis $(1, 1), (1, -1)$.
3. One step of this reasoning is wrong: "The three vectors $(1, 1, 0, 0)$, $(0, 1, 1, 0)$, $(0, 0, 1, 1)$ are linearly independent, so they form a basis of $\mathbb{R}^4$." Which step, and what is right?
4. A $3 \times 5$ matrix has rank 3. What is its nullity? How many free variables does $Ax = 0$ have?
5. Find a basis of the span of $(1, 2, 3)$, $(2, 4, 6)$ and $(1, 0, 1)$, and give its dimension.
6. From post 04: are $(1, 1)$ and $(2, 2)$ independent? What does their span look like?

> **Answers.**
>
> 1. (a) Yes: two vectors along the two axes, both columns are pivot columns. (b) No: $(2, 4) = 2(1, 2)$, so they are dependent and span only a line. (c) No: they span the plane, but three vectors in $\mathbb{R}^2$ are dependent; $(1, 1) = (1, 0) + (0, 1)$. (d) No: a set holding the zero vector is dependent, and the set spans only the $x$-axis.
> 2. $\lambda_1 + \lambda_2 = 2$ and $\lambda_1 - \lambda_2 = 6$ give $\lambda_1 = 4$, $\lambda_2 = -2$. Check: $4(1, 1) - 2(1, -1) = (2, 6)$.
> 3. The conclusion is wrong. Independent is one condition; the set must also span $\mathbb{R}^4$. With numbers $a, b, c$ they give $(a, a + b, b + c, c)$. For $(1, 0, 0, 0)$ that needs $a = 1$, $b = -1$, $c = 0$, and then the third entry is $-1$, not 0.
> 4. Nullity $5 - 3 = 2$, so $Ax = 0$ has two free variables.
> 5. Put the vectors as columns; the rows are $(1, 2, 1)$, $(2, 4, 0)$ and $(3, 6, 1)$. $R_2 - 2R_1$ and $R_3 - 3R_1$ give the rows $(0, 0, -2)$ and $(0, 0, -2)$; then $R_3 - R_2$ gives a zero row. Pivots are in columns 1 and 3, so $(1, 2, 3)$ and $(1, 0, 1)$ are a basis, and the dimension is 2. The second vector is twice the first.
> 6. Dependent: $2(1, 1) - (2, 2) = 0$. Their span is the line through the origin along $(1, 1)$, of dimension 1.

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
