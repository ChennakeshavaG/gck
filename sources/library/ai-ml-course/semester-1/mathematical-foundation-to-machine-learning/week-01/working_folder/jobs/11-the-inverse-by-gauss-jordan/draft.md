---
title: "[Draft] Finding the inverse: the Gauss-Jordan method"
date: 2026-10-25
description: "How to find the inverse of a square matrix using row operations, and how to tell when no inverse exists."
---

The closed-form solution for linear regression contains an expression that we used but did not fully explain: $\theta = (X^T X)^{-1} X^T y$, where $X$ is the data matrix, $y$ (the known answers) is a column, and $\theta$ (said "theta") is the column of best parameters. In [that post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/) we computed the inverse with a formula that works only for 2 by 2 matrices. We need a method that handles a square matrix of any size and that also tells us when no inverse exists. The Gauss-Jordan method does both in one run, using only the [three row operations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/).

## The identity matrix

Before we can say what an inverse is, we need the matrix that plays the role of the number 1.

The identity matrix $I_n$ (said "I n") is the $n \times n$ matrix with 1 on the diagonal running from top left to bottom right and 0 everywhere else. The subscript $n$ is its size; $I_n$ is always square.

$$
\begin{aligned}
I_2 &= \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} \\[6pt]
I_3 &= \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}
\end{aligned}
$$

Multiplying any $n \times n$ matrix $A$ by $I_n$ changes nothing: $A I_n = I_n A = A$. This is the matrix version of $1 \cdot a = a$ for a number. (Rectangular matrices have their own [identity rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/), but the inverse only involves square ones.)

## What an inverse is

Start with numbers. The reciprocal of $a$ is the number $a^{-1} = \tfrac{1}{a}$ that multiplies $a$ to give 1: for example, $2 \cdot \tfrac{1}{2} = 1$. Every number except 0 has a reciprocal. Zero has none, because $0 \cdot x = 0$ for every $x$, which is never 1.

For matrices, $I_n$ takes the place of 1. In [the linear regression post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/) the five-deliveries matrix and its inverse were:

$$
\begin{aligned}
&\begin{bmatrix} 5 & 15 \\ 15 & 55 \end{bmatrix}
\begin{bmatrix} 1.1 & -0.3 \\ -0.3 & 0.1 \end{bmatrix}
\\[4pt]
&= \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}
\end{aligned}
$$

To see why, take the top-left entry of the product using [row times column](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/): $5 \cdot 1.1 + 15 \cdot (-0.3) = 5.5 - 4.5 = 1$. The top-right entry is row 1 times column 2: $5 \cdot (-0.3) + 15 \cdot 0.1 = -1.5 + 1.5 = 0$. The other two entries work out the same way.

Here is the full definition. A square matrix $A$ ($n \times n$) is called **invertible**, also called **non-singular**, when there is an $n \times n$ matrix $A^{-1}$ (said "A inverse") such that both

$$
A A^{-1} = I_n
$$

and

$$
A^{-1} A = I_n
$$

hold. A square matrix with no inverse is called **singular**.

Both orders appear in the definition because the order of a [matrix product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) matters: $AB$ and $BA$ are generally different. However, for square matrices one order is enough: if $A$ and $C$ are both $n \times n$ and $AC = I_n$, then $CA = I_n$ as well. This is a theorem, stated here without proof. (It is false when the matrices are not square; the next section has an example.)

If an inverse exists it is the only one. Suppose $C$ and $D$ are both inverses of $A$. Then $C = C(AD) = (CA)D = D$, so $C$ and $D$ are the same matrix.

## Why some matrices have no inverse

### Not square

A matrix that is not square cannot have an inverse. Consider this 2 by 3 matrix and a 3 by 2 matrix:

$$
\begin{aligned}
&\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}
\begin{bmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{bmatrix}
\\[4pt]
&= \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}
\end{aligned}
$$

That product is $I_2$. But the other order gives a 3 by 3 matrix:

$$
\begin{aligned}
&\begin{bmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{bmatrix}
\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}
\\[4pt]
&= \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{bmatrix}
\end{aligned}
$$

The bottom-right corner is 0, not 1, so this is not $I_3$. No other pair of these sizes can do better: each row of the 3 by 3 product is a sum of multiples of the 2 rows of the 2 by 3 matrix, so the product has at most 2 [pivots](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/). $I_3$ has 3.

### Square but dependent rows

Even a square matrix can fail. Take a matrix whose second row is twice the first, with rows $(1, 2)$ and $(2, 4)$. Multiply it by any 2 by 2 matrix with entries $p, q, r, s$:

$$
\begin{aligned}
&\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}
\begin{bmatrix} p & q \\ r & s \end{bmatrix}
\\[4pt]
&= \begin{bmatrix}
p + 2r & q + 2s \\
2(p + 2r) & 2(q + 2s)
\end{bmatrix}
\end{aligned}
$$

The product keeps the pattern: its second row is always twice its first. The rows of $I_2$ are $(1, 0)$ and $(0, 1)$, and $(0, 1)$ is not twice $(1, 0)$. So no choice of $p, q, r, s$ gives $I_2$.

## The 2 by 2 formula

For a 2 by 2 matrix there is a closed-form rule: swap the two diagonal entries, change the sign of the other two, and multiply by one over the determinant. To see where it comes from, multiply the original matrix by the matrix with the swaps and sign changes:

$$
\begin{aligned}
&\begin{bmatrix} a & b \\ c & d \end{bmatrix}
\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}
\\[4pt]
&= \begin{bmatrix}
ad - bc & -ab + ba \\
cd - dc & -cb + da
\end{bmatrix}
\\[4pt]
&= (ad - bc)\, I_2
\end{aligned}
$$

The two off-diagonal entries cancel to 0, and both diagonal entries equal $ad - bc$.

When $ad - bc \neq 0$ we can divide through by it:

$$
\begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1}
= \frac{1}{ad - bc}
\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}
$$

The number $ad - bc$ is the **determinant** of the 2 by 2 matrix. For any square matrix $A$ it is written $\det A$ (said "determinant of A"). Larger matrices have their own rule for computing it, covered in [the determinants post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/).

For the deliveries matrix: $5 \cdot 55 - 15 \cdot 15 = 275 - 225 = 50$, which is not 0, so the inverse exists. For the matrix with rows $(1, 2)$ and $(2, 4)$: $1 \cdot 4 - 2 \cdot 2 = 0$, confirming there is no inverse.

This formula was used in [the closed-form post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/), but it only covers 2 by 2 matrices. For larger ones we need a method.

## Which square matrices have an inverse

Three tests determine whether an $n \times n$ matrix $A$ is invertible. They always agree, so any one of them is enough:

1. $\det A \neq 0$.
2. The number of [pivot columns](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) equals $n$, the number of unknowns in $Ax = b$.
3. Every column is a pivot column; there is no [free column](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/).

Tests 2 and 3 say the same thing, since $A$ has exactly $n$ columns. They are also the same as saying that $A$ has full [rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/), $\rho(A) = n$ (said "rho of A"). That test 1 agrees with the others is shown in [a later post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/).

**Why a free column means no inverse.** If a column is free, then [the homogeneous system](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/) $Ax = 0$ has a solution with $x \neq 0$. But if $A^{-1}$ existed, multiplying both sides of $Ax = 0$ by it would give $x = A^{-1} 0 = 0$, the only solution. Both cannot hold, so no inverse exists.

**Why every column a pivot column means an inverse.** If there are $n$ pivots spread across $n$ rows and $n$ columns, the [reduced row echelon form](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) of $A$ is $I_n$. The method below then builds the inverse from the row operations that reach $I_n$.

**How common is invertibility?** Most square matrices have an inverse. A square matrix lacks one only when the determinant is exactly 0 (for a 2 by 2 matrix, exactly when $ad = bc$). If the entries are drawn at random from a continuous range, such as any real number between 0 and 1, this almost never happens. When an $n \times n$ matrix with $n \ge 2$ has no inverse, at least one of its rows is a sum of multiples of the others.

## From Gaussian elimination to Gauss-Jordan

[Gaussian elimination](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) puts zeros below each pivot and reaches an [echelon form](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/). **Gauss-Jordan elimination** carries on: it also puts zeros above each pivot and turns each pivot into 1, reaching the [reduced row echelon form](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/).

The **Gauss-Jordan method** for the inverse is one application of this idea. Place $I_n$ beside $A$, apply every row operation to both halves, and stop when the left half has become $I_n$:

$$
[\,A \mid I_n\,]
\;\longrightarrow\;
[\,I_n \mid A^{-1}\,]
$$

The notation $[\,A \mid I_n\,]$ (said "A augmented with I n") is the same idea as the [augmented matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) $[A \mid b]$, but with $n$ columns on the right instead of one.

Here are the steps for an $n \times n$ matrix $A$:

1. Write $[\,A \mid I_n\,]$.
2. Work column by column. Make the pivot of the current column equal to 1, then use it to clear every other entry in that column to 0, both above and below. If the pivot position holds 0, first swap in a row from below that has a non-zero entry in that column.
3. Every row operation applies to the whole row, across both sides of the line.
4. If the left half reaches $I_n$, the right half is $A^{-1}$. If you reach a column where the pivot position and every entry below it are 0, there is no pivot in that column, no inverse exists, and you stop. (If the process is carried to the end, the left half will have a row of zeros.)

The order of operations may vary. Another common order is to clear everything below the diagonal first, then everything above, and divide each row by its diagonal entry last. Both orders need a non-zero number in each pivot position, or a swap to get one there.

```figure
path
The stages of one ordering: clear below the diagonal, then above, then divide to reach the identity. Grey squares stand for any numbers, and boxed zeros are entries that were just cleared.
```

Every order that ends with $I_n$ on the left gives the same right half, since a matrix has only one inverse.

## A full example

$$
A = \begin{bmatrix}
1 & -1 & -2 \\
2 & -3 & -5 \\
-1 & 3 & 5
\end{bmatrix}
$$

We want to find $A^{-1}$, if it exists. At this point we do not yet know whether it does.

Before looking at the figures below, try writing $[\,A \mid I_3\,]$ and choosing the two row operations that clear the 2 and the $-1$ under the first pivot.

### Column 1

The first pivot is already 1, so no swap or division is needed. Two operations clear the entries below it:

- **Step 1.** $R_2 \to R_2 - 2R_1$. Subtracting twice row 1 from row 2 replaces the 2 in column 1 with 0. The new row 2 is $0, -1, -1 \mid -2, 1, 0$.
- **Step 2.** $R_3 \to R_3 + R_1$. Adding row 1 to row 3 replaces the $-1$ in column 1 with 0. The new row 3 is $0, 2, 3 \mid 1, 0, 1$.

After these two steps, column 1 reads $1, 0, 0$, which is the first column of $I_3$.

```figure
gja
Start, step 1, and step 2. The ringed number is the pivot. The boxed row is the one that changed. The right half is shaded.
```

### Column 2

The pivot in column 2 is $-1$, which is not 1 yet. Before using it to clear the column, we scale it.

- **Step 3.** $R_2 \to -R_2$. Multiplying row 2 by $-1$ turns the pivot from $-1$ into 1. The new row 2 is $0, 1, 1 \mid 2, -1, 0$.

Multiplying a row by $-1$ is one of the [three row operations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/). Multiplying by 0 is not allowed. Why not? Multiplying by $-1$ can be undone (multiply by $-1$ again), so the system keeps the same solutions. Multiplying by 0 turns the entire row into zeros, destroying the equation it held, with no way to recover it.

> **Answers.** Multiplying a row by $-1$ can be undone by multiplying by $-1$ again, so the rows keep the same solutions. Multiplying by 0 turns the row into all zeros, and the equation it represented cannot be brought back.

Now we use the pivot to clear column 2 above and below:

- **Step 4.** $R_1 \to R_1 + R_2$. The $-1$ above the pivot in row 1 becomes 0. The new row 1 is $1, 0, -1 \mid 3, -1, 0$.
- **Step 5.** $R_3 \to R_3 - 2R_2$. The 2 below the pivot in row 3 becomes 0. The new row 3 is $0, 0, 1 \mid -3, 2, 1$.

```figure
gjb
Steps 3, 4, and 5. The ringed number is the pivot. The boxed row is the one that changed. The right half is shaded.
```

### Column 3

After step 5, the entry in the pivot position of column 3 is already 1, so only the two entries above it need to be cleared.

- **Step 6.** $R_1 \to R_1 + R_3$. The $-1$ in row 1, column 3 becomes 0. The new row 1 is $1, 0, 0 \mid 0, 1, 1$.
- **Step 7.** $R_2 \to R_2 - R_3$. The 1 in row 2, column 3 becomes 0. The new row 2 is $0, 1, 0 \mid 5, -3, -1$.

The left half is now $I_3$, so the right half is the inverse:

$$
A^{-1} = \begin{bmatrix}
0 & 1 & 1 \\
5 & -3 & -1 \\
-3 & 2 & 1
\end{bmatrix}
$$

```figure
gjc
Steps 6 and 7, then the result. The ringed number is the pivot. The boxed row is the one that changed. The right half is shaded, and in the result panel it is the inverse of A.
```

## Checking the answer

To check, multiply $A A^{-1}$ and confirm it equals $I_3$:

$$
\begin{aligned}
&\begin{bmatrix}
1 & -1 & -2 \\
2 & -3 & -5 \\
-1 & 3 & 5
\end{bmatrix}
\begin{bmatrix}
0 & 1 & 1 \\
5 & -3 & -1 \\
-3 & 2 & 1
\end{bmatrix}
\\[4pt]
&= I_3
\end{aligned}
$$

For instance, row 3 times column 3 gives $-1 \cdot 1 + 3 \cdot (-1) + 5 \cdot 1 = -1 - 3 + 5 = 1$. And row 1 times column 2 gives $1 \cdot 1 - 1 \cdot (-3) - 2 \cdot 2 = 1 + 3 - 4 = 0$. All nine entries come out right.

## Why the right half becomes the inverse

The columns of $I_n$ are written $e_1, e_2, \dots, e_n$ (said "e one", "e two", and so on). The column $e_1$ has 1 in the first place and 0 elsewhere, $e_2$ has 1 in the second place, and so on.

Call column $i$ of $A^{-1}$ by the name $c_i$ (said "c i"). When $A$ multiplies column $i$ of $A^{-1}$, it produces column $i$ of $A A^{-1} = I_n$. That means $A c_i = e_i$.

So finding the inverse comes down to solving $n$ separate systems: $Ax = e_1$, $Ax = e_2$, through $Ax = e_n$. Each solution $c_i$ becomes one column of $A^{-1}$.

A single one of these systems, say $Ax = e_1$, is solved by reducing the [augmented matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) $[\,A \mid e_1\,]$ until the left half is $I_n$. At that point the augmented matrix reads $I_n x = c_1$, so $x = c_1$. Row operations preserve the solutions, so this $c_1$ is correct.

The key observation is that the row operations are chosen by looking at the left half only. The right-hand column does not affect which operations are needed. So the same sequence of operations works for all $n$ systems at once.

That is why all of $I_n$ goes on the right: we solve $n$ systems in one run. The right half ends up as $c_1, c_2, \dots, c_n$ side by side, which is $A^{-1}$.

```figure
cols
Panel 1: A with only the first column of the identity beside it. The same seven steps turn A into the identity and that single column into 0, 5, minus 3, which is the first column of the inverse. Panel 2: a check that A times that column gives e1.
```

The figure shows the first system alone. After the same seven steps, the right-hand column becomes $c_1 = (0, 5, -3)$, the first column of $A^{-1}$. The check: $0 - 5 + 6 = 1$, $0 - 15 + 15 = 0$, $0 + 15 - 15 = 0$. That is $e_1$.

One loose end: the full run produces a right half $C$ satisfying $AC = I_n$. We also need $CA = I_n$. Since both $A$ and $C$ are $n \times n$, the theorem for square matrices stated earlier guarantees that the second equality holds.

## Using the inverse to solve a system

Once $A^{-1}$ is known, it solves $Ax = b$ for every right-hand side $b$ in a single multiplication: multiply both sides on the left by $A^{-1}$ to get $x = A^{-1} b$. This requires $A$ to be square and invertible.

Take $b = (-2, -6, 7)$ with the matrix $A$ from the example:

$$
\begin{aligned}
x = A^{-1} b
&= \begin{bmatrix}
0 - 6 + 7 \\
-10 + 18 - 7 \\
6 - 12 + 7
\end{bmatrix}
\\[4pt]
&= \begin{bmatrix}
1 \\ 1 \\ 1
\end{bmatrix}
\end{aligned}
$$

As a quick check, the rows of $A$ sum to $1 - 1 - 2 = -2$, $2 - 3 - 5 = -6$, and $-1 + 3 + 5 = 7$, which match $b$.

This has the same shape as the regression formula: $(X^T X)^{-1}$ times the column $X^T y$. In practice, numerical libraries usually solve a single system like $Ax = b$ by elimination without forming the inverse explicitly. That takes less work and usually produces less rounding error.

## A matrix with no inverse

Let $B$ be the matrix $A$ with one entry changed: the bottom-right 5 becomes 4.

$$
B = \begin{bmatrix}
1 & -1 & -2 \\
2 & -3 & -5 \\
-1 & 3 & 4
\end{bmatrix}
$$

Before looking at the figure, try running steps 1 through 5 on $[\,B \mid I_3\,]$. At which step does a changed row first appear? What does the last row look like after step 5?

Step 2 is the first difference. When $R_3 \to R_3 + R_1$, row 3 of $B$ becomes $0, 2, 2 \mid 1, 0, 1$, where for $A$ it was $0, 2, 3 \mid 1, 0, 1$.

By step 5, the last row is $0, 0, 0 \mid -3, 2, 1$. For $A$ it was $0, 0, 1 \mid -3, 2, 1$. The right halves are the same in both runs, because the same operations were applied to the same starting $I_3$. The difference is entirely on the left.

```figure
pair
Both matrices after the first five steps. For A, the bottom of column 3 holds a pivot of 1. For B, it holds 0 with no row below to swap in.
```

Column 3 of $B$ has no [pivot](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/), so $\rho(B) = 2$ and $B$ has no inverse. Row operations never change the [rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/), and $I_3$ has rank 3, so no further steps could reach it.

Another way to see it: the last row of the augmented matrix, read as an equation from the system $Bx = e_1$, says $0 = -3$. No $x$ satisfies that, so there is no first column for an inverse, and the inverse cannot exist.

Where does the zero row come from? Row 3 of $B$ is a sum of multiples of the other two rows: $3(1, -1, -2) - 2(2, -3, -5) = (3 - 4,\; -3 + 6,\; -6 + 10) = (-1, 3, 4)$. That dependence is what elimination exposes.

| test | $A$ | $B$ |
| --- | --- | --- |
| determinant | $-1$ | $0$ |
| pivots | 3 of 3 | 2 of 3 |
| inverse | exists | none |

The [determinants post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/) covers how to compute these values for larger matrices.

## Can the determinant be used instead?

To test whether an inverse exists, yes: $\det A \neq 0$ settles it. But the determinant alone is a single number, not enough to produce the entries of the inverse. For a 2 by 2 matrix the formula above combines the determinant with the four original entries, but there is no similarly compact formula for large matrices.

The Gauss-Jordan method does both jobs in one run. It finds the inverse when one exists, and it reaches a column with no pivot when one does not, as it did with $B$.

## The deliveries matrix by Gauss-Jordan

The deliveries matrix, with rows $(5, 15)$ and $(15, 55)$, was inverted earlier with the 2 by 2 formula. Now try it by Gauss-Jordan. In the figure below, $A$ stands for the deliveries matrix.

The figure shows the first two steps filled in:

- **Step 1.** $R_2 \to R_2 - 3R_1$ clears the 15 below the pivot. New row 2: $0, 10 \mid -3, 1$.
- **Step 2.** $R_1 \to \tfrac{1}{5} R_1$ makes the first pivot equal to 1. New row 1: $1, 3 \mid 0.2, 0$.

Your turn: carry out step 3 (make the second pivot 1) and step 4 (clear the 3 above it). Then compare the right half with the inverse shown near the start of this post.

```figure
fade
Steps 1 and 2 are filled in. Steps 3 and 4 have empty boxes and their operation names for the reader to complete.
```

> **Answers.** Step 3, $R_2 \to \tfrac{1}{10} R_2$: row 2 becomes $0, 1 \mid -0.3, 0.1$. Step 4, $R_1 \to R_1 - 3R_2$: the right side of row 1 becomes $0.2 - 3(-0.3) = 0.2 + 0.9 = 1.1$ and $0 - 3(0.1) = -0.3$, so row 1 is $1, 0 \mid 1.1, -0.3$. The right half is the same inverse the formula gave.

## The method in code

The function below loops over the columns. For each column it picks a pivot (swapping rows if needed), divides the pivot row to make the pivot 1, and clears every other entry in that column. It returns `null` when no inverse exists.

```js
function inverse(A) {
  const n = A.length;
  // A beside I: each row holds the n entries of A, then the n entries of I.
  const M = A.map((row, i) => [...row, ...row.map((_, j) => (i === j ? 1 : 0))]);
  for (let col = 0; col < n; col++) {
    // Pick a pivot: the first row, from this one down, with a non-zero entry here.
    const p = M.findIndex((row, r) => r >= col && row[col] !== 0);
    if (p === -1) return null;                // no pivot in this column: no inverse
    [M[col], M[p]] = [M[p], M[col]];          // swap that row into place
    // Make the pivot 1: divide its whole row by it.
    const k = M[col][col];
    M[col] = M[col].map(v => v / k);
    // Clear the column: from every other row, take away a multiple of the pivot row.
    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const f = M[r][col];
      M[r] = M[r].map((v, j) => v - f * M[col][j]);
    }
  }
  return M.map(row => row.slice(n));          // the right half is the inverse
}

inverse([[1, -1, -2], [2, -3, -5], [-1, 3, 5]]); // [[0, 1, 1], [5, -3, -1], [-3, 2, 1]]
inverse([[1, -1, -2], [2, -3, -5], [-1, 3, 4]]); // null: B has no inverse
inverse([[5, 15], [15, 55]]); // [[1.0999999999999999, -0.30000000000000004], [-0.3, 0.1]]
```

The third result should be exactly $1.1, -0.3, -0.3, 0.1$. The small differences are floating-point rounding: decimals are stored with a limited number of digits.

Rounding can also leave a tiny number where the exact answer is 0. Because of this, library code picks the largest entry in absolute value in the column (at or below the pivot position) as the pivot, and code that tests for "no inverse" treats a very small pivot as zero.

As an example of what can go wrong: the matrix with rows $(0.1, 0.7)$ and $(0.3, 2.1)$ has its second row equal to 3 times the first, so it has no inverse. But this code does not return `null`; it returns entries as large as about $4.7 \times 10^{16}$.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $I_n$ | "I n": the $n \times n$ identity matrix |
| $A^{-1}$ | "A inverse": the matrix with $A A^{-1} = A^{-1} A = I_n$ |
| $[\,A \mid I_n\,]$ | "A augmented with I n": $A$ with $I_n$ written to its right |
| $e_i$ | "e i": column $i$ of $I_n$ |
| $c_i$ | "c i": column $i$ of $A^{-1}$, the solution of $Ax = e_i$ |
| $\det A$ | "determinant of A": a number, 0 exactly when the square matrix $A$ has no inverse |
| $\rho(A)$ | "rho of A": rank, the number of pivot columns |
| $R_1$, $R_2$, $R_3$ | "R one", "R two", "R three": rows of the matrix being reduced |

## What to remember

- The inverse of a square matrix $A$ satisfies $A A^{-1} = A^{-1} A = I_n$. Only square matrices can have one, and there is never more than one.
- A square $A$ has an inverse exactly when $\det A \neq 0$. This is the same as every column being a pivot column, and the same as $\rho(A) = n$.
- Most square matrices have an inverse. For $n \ge 2$, a matrix without one has at least one row that is a sum of multiples of the others.
- The method: write $[\,A \mid I_n\,]$, apply each row operation to the whole row, reduce the left half to $I_n$, and read $A^{-1}$ from the right half.
- Why it works: column $i$ of $A^{-1}$ solves $Ax = e_i$, and the same row operations serve all $n$ systems at once.
- A column with no pivot, or a row of zeros on the left, means no inverse exists.
- Always check by multiplying: $A A^{-1} = I_n$.

## Test yourself

1. After some row operations the left half of $[\,M \mid I_3\,]$ has rows $(1, 0, 2)$, $(0, 1, -1)$, $(0, 0, 0)$. Does $M$ have an inverse? How do you know?

2. Find the inverse of the matrix with rows $(2, 1)$ and $(1, 1)$ by Gauss-Jordan, then check by multiplying.

3. Find the error: "The inverse of the matrix with rows $(2, 0)$ and $(0, 4)$ has rows $(\tfrac{1}{2}, 0)$ and $(0, \tfrac{1}{4})$. So the inverse of any matrix is found by replacing each entry $a$ with $\tfrac{1}{a}$."

4. Write a 3 by 3 matrix with no zero entries and no inverse, and say how you know.

5. For which values of $k$ does the matrix with rows $(1, 2)$ and $(3, k)$ have an inverse? Use one row operation, then check with the determinant.

6. For the matrix $A$ of the full example, how many solutions does $Ax = b$ have, for any $b$? Reason in terms of [rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/).

> **Answers.**
>
> 1. No. The third column has no pivot, so $\rho(M) = 2 < 3$. Row operations preserve rank, so $I_3$ (rank 3) can never be reached on the left.
>
> 2. One way: swap the two rows to get $1, 1 \mid 0, 1$ and $2, 1 \mid 1, 0$. Then $R_2 \to R_2 - 2R_1$: $0, -1 \mid 1, -2$. Then $R_2 \to -R_2$: $0, 1 \mid -1, 2$. Then $R_1 \to R_1 - R_2$: $1, 0 \mid 1, -1$. The inverse has rows $(1, -1)$ and $(-1, 2)$. Check: $2(1) + 1(-1) = 1$, $2(-1) + 1(2) = 0$, $1(1) + 1(-1) = 0$, $1(-1) + 1(2) = 1$. That is $I_2$.
>
> 3. The first sentence is correct. The general claim is wrong. The rule works for a diagonal matrix whose diagonal entries are all non-zero: each diagonal entry $a$ becomes $\tfrac{1}{a}$, and the zeros off the diagonal stay 0. But it fails for non-diagonal matrices. Counterexample: the matrix $A$ in the full example has 1 in the top-left entry, but $A^{-1}$ has 0 there, not $\tfrac{1}{1}$.
>
> 4. One way: rows $(1, 2, 3)$, $(4, 5, 6)$, $(5, 7, 9)$. Row 3 is row 1 plus row 2, so $R_3 \to R_3 - R_1 - R_2$ gives a row of zeros. The determinant is 0, so there is no inverse.
>
> 5. $R_2 \to R_2 - 3R_1$ gives $0, k - 6$. There is a pivot in column 2 only when $k \neq 6$. The determinant is $1 \cdot k - 2 \cdot 3 = k - 6$, which is non-zero for the same values.
>
> 6. Exactly one, for every $b$. The matrix $A$ has 3 pivot columns, so $\rho(A) = 3$. The augmented matrix $[A \mid b]$ has 3 rows, so its rank is at most 3. Therefore $\rho(A) = \rho(A \mid b) = 3$, which equals the number of unknowns, giving [exactly one solution](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/). That solution is $x = A^{-1} b$.

## Figures

```html figure=path
<svg viewBox="0 0 300 178" role="img" aria-label="Six 3 by 3 matrices joined by arrows. Grey squares are any numbers. From the full matrix, the entries below the first diagonal entry become 0, then the one below the second, giving an upper triangular matrix. Then the entries above the diagonal become 0, giving a diagonal matrix. Dividing each row by its diagonal entry gives the identity.">
  <style>.path-num { fill: var(--line); } .path-box { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="path-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="path-num" x="28" y="16" width="12" height="12" rx="2"/>
  <rect class="path-num" x="44" y="16" width="12" height="12" rx="2"/>
  <rect class="path-num" x="60" y="16" width="12" height="12" rx="2"/>
  <rect class="path-num" x="28" y="32" width="12" height="12" rx="2"/>
  <rect class="path-num" x="44" y="32" width="12" height="12" rx="2"/>
  <rect class="path-num" x="60" y="32" width="12" height="12" rx="2"/>
  <rect class="path-num" x="28" y="48" width="12" height="12" rx="2"/>
  <rect class="path-num" x="44" y="48" width="12" height="12" rx="2"/>
  <rect class="path-num" x="60" y="48" width="12" height="12" rx="2"/>
  <path class="fig-line" d="M27 13 h-3 V63 h3 M73 13 h3 V63 h-3"/>
  <text class="fig-note" x="50" y="80" text-anchor="middle">full</text>
  <rect class="path-num" x="128" y="16" width="12" height="12" rx="2"/>
  <rect class="path-num" x="144" y="16" width="12" height="12" rx="2"/>
  <rect class="path-num" x="160" y="16" width="12" height="12" rx="2"/>
  <rect class="path-box" x="127" y="31" width="14" height="14" rx="2" pointer-events="none"/>
  <text class="fig-text" x="134" y="42" text-anchor="middle">0</text>
  <rect class="path-num" x="144" y="32" width="12" height="12" rx="2"/>
  <rect class="path-num" x="160" y="32" width="12" height="12" rx="2"/>
  <rect class="path-box" x="127" y="47" width="14" height="14" rx="2" pointer-events="none"/>
  <text class="fig-text" x="134" y="58" text-anchor="middle">0</text>
  <rect class="path-num" x="144" y="48" width="12" height="12" rx="2"/>
  <rect class="path-num" x="160" y="48" width="12" height="12" rx="2"/>
  <path class="fig-line" d="M127 13 h-3 V63 h3 M173 13 h3 V63 h-3"/>
  <text class="fig-note" x="150" y="80" text-anchor="middle">col 1, below</text>
  <rect class="path-num" x="228" y="16" width="12" height="12" rx="2"/>
  <rect class="path-num" x="244" y="16" width="12" height="12" rx="2"/>
  <rect class="path-num" x="260" y="16" width="12" height="12" rx="2"/>
  <text class="fig-note" x="234" y="42" text-anchor="middle">0</text>
  <rect class="path-num" x="244" y="32" width="12" height="12" rx="2"/>
  <rect class="path-num" x="260" y="32" width="12" height="12" rx="2"/>
  <text class="fig-note" x="234" y="58" text-anchor="middle">0</text>
  <rect class="path-box" x="243" y="47" width="14" height="14" rx="2" pointer-events="none"/>
  <text class="fig-text" x="250" y="58" text-anchor="middle">0</text>
  <rect class="path-num" x="260" y="48" width="12" height="12" rx="2"/>
  <path class="fig-line" d="M227 13 h-3 V63 h3 M273 13 h3 V63 h-3"/>
  <text class="fig-note" x="250" y="80" text-anchor="middle">upper triangle</text>
  <rect class="path-num" x="28" y="106" width="12" height="12" rx="2"/>
  <rect class="path-box" x="43" y="105" width="14" height="14" rx="2" pointer-events="none"/>
  <text class="fig-text" x="50" y="116" text-anchor="middle">0</text>
  <rect class="path-num" x="60" y="106" width="12" height="12" rx="2"/>
  <text class="fig-note" x="34" y="132" text-anchor="middle">0</text>
  <rect class="path-num" x="44" y="122" width="12" height="12" rx="2"/>
  <rect class="path-num" x="60" y="122" width="12" height="12" rx="2"/>
  <text class="fig-note" x="34" y="148" text-anchor="middle">0</text>
  <text class="fig-note" x="50" y="148" text-anchor="middle">0</text>
  <rect class="path-num" x="60" y="138" width="12" height="12" rx="2"/>
  <path class="fig-line" d="M27 103 h-3 V153 h3 M73 103 h3 V153 h-3"/>
  <text class="fig-note" x="50" y="170" text-anchor="middle">col 2, above</text>
  <rect class="path-num" x="128" y="106" width="12" height="12" rx="2"/>
  <text class="fig-note" x="150" y="116" text-anchor="middle">0</text>
  <rect class="path-box" x="159" y="105" width="14" height="14" rx="2" pointer-events="none"/>
  <text class="fig-text" x="166" y="116" text-anchor="middle">0</text>
  <text class="fig-note" x="134" y="132" text-anchor="middle">0</text>
  <rect class="path-num" x="144" y="122" width="12" height="12" rx="2"/>
  <rect class="path-box" x="159" y="121" width="14" height="14" rx="2" pointer-events="none"/>
  <text class="fig-text" x="166" y="132" text-anchor="middle">0</text>
  <text class="fig-note" x="134" y="148" text-anchor="middle">0</text>
  <text class="fig-note" x="150" y="148" text-anchor="middle">0</text>
  <rect class="path-num" x="160" y="138" width="12" height="12" rx="2"/>
  <path class="fig-line" d="M127 103 h-3 V153 h3 M173 103 h3 V153 h-3"/>
  <text class="fig-note" x="150" y="170" text-anchor="middle">diagonal</text>
  <text class="fig-text" x="234" y="116" text-anchor="middle">1</text>
  <text class="fig-note" x="250" y="116" text-anchor="middle">0</text>
  <text class="fig-note" x="266" y="116" text-anchor="middle">0</text>
  <text class="fig-note" x="234" y="132" text-anchor="middle">0</text>
  <text class="fig-text" x="250" y="132" text-anchor="middle">1</text>
  <text class="fig-note" x="266" y="132" text-anchor="middle">0</text>
  <text class="fig-note" x="234" y="148" text-anchor="middle">0</text>
  <text class="fig-note" x="250" y="148" text-anchor="middle">0</text>
  <text class="fig-text" x="266" y="148" text-anchor="middle">1</text>
  <path class="fig-line" d="M227 103 h-3 V153 h3 M273 103 h3 V153 h-3"/>
  <text class="fig-note" x="250" y="170" text-anchor="middle">identity</text>
  <path class="fig-line" d="M80 38 H118" marker-end="url(#path-arrow)"/>
  <path class="fig-line" d="M180 38 H218" marker-end="url(#path-arrow)"/>
  <path class="fig-line" d="M80 128 H118" marker-end="url(#path-arrow)"/>
  <path class="fig-line" d="M180 128 H218" marker-end="url(#path-arrow)"/>
  <path class="fig-line" d="M250 86 V90 H50 V101" marker-end="url(#path-arrow)" fill="none"/>
  <text class="fig-note" x="200" y="122" text-anchor="middle">divide</text>
</svg>
```

```html figure=gja
<svg viewBox="0 0 300 256" role="img" aria-label="Three panels. Start: A, rows 1 minus 1 minus 2, 2 minus 3 minus 5, minus 1 3 5, beside the identity. Step 1: R2 minus 2 R1 gives 0 minus 1 minus 1 on the left and minus 2 1 0 on the right. Step 2: R3 plus R1 gives 0 2 3 on the left and 1 0 1 on the right. The first column is now 1 0 0.">
  <style>.gja-box { fill: var(--surface); stroke: var(--accent); } .gja-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; } .gja-right { fill: var(--surface); }</style>
  <rect class="gja-right" x="114" y="28" width="72" height="48" rx="3" pointer-events="none"/>
  <rect class="gja-right" x="114" y="112" width="72" height="48" rx="3" pointer-events="none"/>
  <rect class="gja-right" x="114" y="196" width="72" height="48" rx="3" pointer-events="none"/>
  <text class="fig-text" x="8" y="18">start: A | I</text>
  <text class="fig-note" x="8" y="40">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="8" y="56">R<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="8" y="72">R<tspan dy="3">3</tspan></text>
  <circle class="gja-ring" cx="46" cy="36" r="8.5"/>
  <text class="fig-note" x="46" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="40" text-anchor="middle">−1</text>
  <text class="fig-note" x="98" y="40" text-anchor="middle">−2</text>
  <text class="fig-note" x="126" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="152" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="178" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="56" text-anchor="middle">2</text>
  <text class="fig-note" x="72" y="56" text-anchor="middle">−3</text>
  <text class="fig-note" x="98" y="56" text-anchor="middle">−5</text>
  <text class="fig-note" x="126" y="56" text-anchor="middle">0</text>
  <text class="fig-note" x="152" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="178" y="56" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="72" text-anchor="middle">−1</text>
  <text class="fig-note" x="72" y="72" text-anchor="middle">3</text>
  <text class="fig-note" x="98" y="72" text-anchor="middle">5</text>
  <text class="fig-note" x="126" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="152" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="178" y="72" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 27 h-3 V77 h3 M187 27 h3 V77 h-3"/>
  <path class="fig-line" d="M112 27 V77"/>
  <text class="fig-note" x="202" y="40">pivot</text>
  <path class="fig-line" d="M8 84 H292"/>
  <text class="fig-text" x="8" y="102">1  R<tspan dy="3">2</tspan><tspan dy="-3"> − 2</tspan>R<tspan dy="3">1</tspan></text>
  <rect class="gja-box" x="38" y="128" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="gja-ring" cx="46" cy="120" r="8.5"/>
  <text class="fig-note" x="46" y="124" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="124" text-anchor="middle">−1</text>
  <text class="fig-note" x="98" y="124" text-anchor="middle">−2</text>
  <text class="fig-note" x="126" y="124" text-anchor="middle">1</text>
  <text class="fig-note" x="152" y="124" text-anchor="middle">0</text>
  <text class="fig-note" x="178" y="124" text-anchor="middle">0</text>
  <text class="fig-text" x="46" y="140" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="140" text-anchor="middle">−1</text>
  <text class="fig-text" x="98" y="140" text-anchor="middle">−1</text>
  <text class="fig-text" x="126" y="140" text-anchor="middle">−2</text>
  <text class="fig-text" x="152" y="140" text-anchor="middle">1</text>
  <text class="fig-text" x="178" y="140" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="156" text-anchor="middle">−1</text>
  <text class="fig-note" x="72" y="156" text-anchor="middle">3</text>
  <text class="fig-note" x="98" y="156" text-anchor="middle">5</text>
  <text class="fig-note" x="126" y="156" text-anchor="middle">0</text>
  <text class="fig-note" x="152" y="156" text-anchor="middle">0</text>
  <text class="fig-note" x="178" y="156" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 111 h-3 V161 h3 M187 111 h3 V161 h-3"/>
  <path class="fig-line" d="M112 111 V161"/>
  <text class="fig-note" x="202" y="140">clears the 2</text>
  <path class="fig-line" d="M8 168 H292"/>
  <text class="fig-text" x="8" y="186">2  R<tspan dy="3">3</tspan><tspan dy="-3"> + </tspan>R<tspan dy="3">1</tspan></text>
  <rect class="gja-box" x="38" y="228" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="gja-ring" cx="46" cy="204" r="8.5"/>
  <text class="fig-note" x="46" y="208" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="208" text-anchor="middle">−1</text>
  <text class="fig-note" x="98" y="208" text-anchor="middle">−2</text>
  <text class="fig-note" x="126" y="208" text-anchor="middle">1</text>
  <text class="fig-note" x="152" y="208" text-anchor="middle">0</text>
  <text class="fig-note" x="178" y="208" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="224" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="224" text-anchor="middle">−1</text>
  <text class="fig-note" x="98" y="224" text-anchor="middle">−1</text>
  <text class="fig-note" x="126" y="224" text-anchor="middle">−2</text>
  <text class="fig-note" x="152" y="224" text-anchor="middle">1</text>
  <text class="fig-note" x="178" y="224" text-anchor="middle">0</text>
  <text class="fig-text" x="46" y="240" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="240" text-anchor="middle">2</text>
  <text class="fig-text" x="98" y="240" text-anchor="middle">3</text>
  <text class="fig-text" x="126" y="240" text-anchor="middle">1</text>
  <text class="fig-text" x="152" y="240" text-anchor="middle">0</text>
  <text class="fig-text" x="178" y="240" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 195 h-3 V245 h3 M187 195 h3 V245 h-3"/>
  <path class="fig-line" d="M112 195 V245"/>
  <text class="fig-note" x="202" y="240">clears the −1</text>
</svg>
```

```html figure=gjb
<svg viewBox="0 0 300 256" role="img" aria-label="Three panels. Step 3: R2 times minus 1 gives 0 1 1 on the left and 2 minus 1 0 on the right. Step 4: R1 plus R2 gives 1 0 minus 1 and 3 minus 1 0. Step 5: R3 minus 2 R2 gives 0 0 1 and minus 3 2 1. The left half is now 1 0 minus 1, 0 1 1, 0 0 1.">
  <style>.gjb-box { fill: var(--surface); stroke: var(--accent); } .gjb-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; } .gjb-right { fill: var(--surface); }</style>
  <rect class="gjb-right" x="114" y="28" width="72" height="48" rx="3" pointer-events="none"/>
  <rect class="gjb-right" x="114" y="112" width="72" height="48" rx="3" pointer-events="none"/>
  <rect class="gjb-right" x="114" y="196" width="72" height="48" rx="3" pointer-events="none"/>
  <text class="fig-text" x="8" y="18">3  −1 times R<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="8" y="40">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="8" y="56">R<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="8" y="72">R<tspan dy="3">3</tspan></text>
  <rect class="gjb-box" x="38" y="44" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="gjb-ring" cx="72" cy="52" r="8.5"/>
  <text class="fig-note" x="46" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="40" text-anchor="middle">−1</text>
  <text class="fig-note" x="98" y="40" text-anchor="middle">−2</text>
  <text class="fig-note" x="126" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="152" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="178" y="40" text-anchor="middle">0</text>
  <text class="fig-text" x="46" y="56" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="56" text-anchor="middle">1</text>
  <text class="fig-text" x="98" y="56" text-anchor="middle">1</text>
  <text class="fig-text" x="126" y="56" text-anchor="middle">2</text>
  <text class="fig-text" x="152" y="56" text-anchor="middle">−1</text>
  <text class="fig-text" x="178" y="56" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="72" text-anchor="middle">2</text>
  <text class="fig-note" x="98" y="72" text-anchor="middle">3</text>
  <text class="fig-note" x="126" y="72" text-anchor="middle">1</text>
  <text class="fig-note" x="152" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="178" y="72" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 27 h-3 V77 h3 M187 27 h3 V77 h-3"/>
  <path class="fig-line" d="M112 27 V77"/>
  <text class="fig-note" x="202" y="56">pivot to 1</text>
  <path class="fig-line" d="M8 84 H292"/>
  <text class="fig-text" x="8" y="102">4  R<tspan dy="3">1</tspan><tspan dy="-3"> + </tspan>R<tspan dy="3">2</tspan></text>
  <rect class="gjb-box" x="38" y="112" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="gjb-ring" cx="72" cy="136" r="8.5"/>
  <text class="fig-text" x="46" y="124" text-anchor="middle">1</text>
  <text class="fig-text" x="72" y="124" text-anchor="middle">0</text>
  <text class="fig-text" x="98" y="124" text-anchor="middle">−1</text>
  <text class="fig-text" x="126" y="124" text-anchor="middle">3</text>
  <text class="fig-text" x="152" y="124" text-anchor="middle">−1</text>
  <text class="fig-text" x="178" y="124" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="140" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="140" text-anchor="middle">1</text>
  <text class="fig-note" x="98" y="140" text-anchor="middle">1</text>
  <text class="fig-note" x="126" y="140" text-anchor="middle">2</text>
  <text class="fig-note" x="152" y="140" text-anchor="middle">−1</text>
  <text class="fig-note" x="178" y="140" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="156" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="156" text-anchor="middle">2</text>
  <text class="fig-note" x="98" y="156" text-anchor="middle">3</text>
  <text class="fig-note" x="126" y="156" text-anchor="middle">1</text>
  <text class="fig-note" x="152" y="156" text-anchor="middle">0</text>
  <text class="fig-note" x="178" y="156" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 111 h-3 V161 h3 M187 111 h3 V161 h-3"/>
  <path class="fig-line" d="M112 111 V161"/>
  <text class="fig-note" x="202" y="124">clears the −1</text>
  <path class="fig-line" d="M8 168 H292"/>
  <text class="fig-text" x="8" y="186">5  R<tspan dy="3">3</tspan><tspan dy="-3"> − 2</tspan>R<tspan dy="3">2</tspan></text>
  <rect class="gjb-box" x="38" y="228" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="gjb-ring" cx="72" cy="220" r="8.5"/>
  <text class="fig-note" x="46" y="208" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="208" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="208" text-anchor="middle">−1</text>
  <text class="fig-note" x="126" y="208" text-anchor="middle">3</text>
  <text class="fig-note" x="152" y="208" text-anchor="middle">−1</text>
  <text class="fig-note" x="178" y="208" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="224" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="224" text-anchor="middle">1</text>
  <text class="fig-note" x="98" y="224" text-anchor="middle">1</text>
  <text class="fig-note" x="126" y="224" text-anchor="middle">2</text>
  <text class="fig-note" x="152" y="224" text-anchor="middle">−1</text>
  <text class="fig-note" x="178" y="224" text-anchor="middle">0</text>
  <text class="fig-text" x="46" y="240" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="240" text-anchor="middle">0</text>
  <text class="fig-text" x="98" y="240" text-anchor="middle">1</text>
  <text class="fig-text" x="126" y="240" text-anchor="middle">−3</text>
  <text class="fig-text" x="152" y="240" text-anchor="middle">2</text>
  <text class="fig-text" x="178" y="240" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 195 h-3 V245 h3 M187 195 h3 V245 h-3"/>
  <path class="fig-line" d="M112 195 V245"/>
  <text class="fig-note" x="202" y="240">clears the 2</text>
</svg>
```

```html figure=gjc
<svg viewBox="0 0 300 256" role="img" aria-label="Three panels. Step 6: R1 plus R3 gives 1 0 0 and 0 1 1. Step 7: R2 minus R3 gives 0 1 0 and 5 minus 3 minus 1. Result: the left half is the identity, and the right half, 0 1 1, 5 minus 3 minus 1, minus 3 2 1, is the inverse of A.">
  <style>.gjc-box { fill: var(--surface); stroke: var(--accent); } .gjc-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; } .gjc-right { fill: var(--surface); }</style>
  <rect class="gjc-right" x="114" y="28" width="72" height="48" rx="3" pointer-events="none"/>
  <rect class="gjc-right" x="114" y="112" width="72" height="48" rx="3" pointer-events="none"/>
  <rect class="gjc-right" x="114" y="196" width="72" height="48" rx="3" pointer-events="none"/>
  <text class="fig-text" x="8" y="18">6  R<tspan dy="3">1</tspan><tspan dy="-3"> + </tspan>R<tspan dy="3">3</tspan></text>
  <text class="fig-note" x="8" y="40">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="8" y="56">R<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="8" y="72">R<tspan dy="3">3</tspan></text>
  <rect class="gjc-box" x="38" y="28" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="gjc-ring" cx="98" cy="68" r="8.5"/>
  <text class="fig-text" x="46" y="40" text-anchor="middle">1</text>
  <text class="fig-text" x="72" y="40" text-anchor="middle">0</text>
  <text class="fig-text" x="98" y="40" text-anchor="middle">0</text>
  <text class="fig-text" x="126" y="40" text-anchor="middle">0</text>
  <text class="fig-text" x="152" y="40" text-anchor="middle">1</text>
  <text class="fig-text" x="178" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="46" y="56" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="98" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="126" y="56" text-anchor="middle">2</text>
  <text class="fig-note" x="152" y="56" text-anchor="middle">−1</text>
  <text class="fig-note" x="178" y="56" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="72" text-anchor="middle">1</text>
  <text class="fig-note" x="126" y="72" text-anchor="middle">−3</text>
  <text class="fig-note" x="152" y="72" text-anchor="middle">2</text>
  <text class="fig-note" x="178" y="72" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 27 h-3 V77 h3 M187 27 h3 V77 h-3"/>
  <path class="fig-line" d="M112 27 V77"/>
  <text class="fig-note" x="202" y="40">clears the −1</text>
  <path class="fig-line" d="M8 84 H292"/>
  <text class="fig-text" x="8" y="102">7  R<tspan dy="3">2</tspan><tspan dy="-3"> − </tspan>R<tspan dy="3">3</tspan></text>
  <rect class="gjc-box" x="38" y="128" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="gjc-ring" cx="98" cy="152" r="8.5"/>
  <text class="fig-note" x="46" y="124" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="124" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="124" text-anchor="middle">0</text>
  <text class="fig-note" x="126" y="124" text-anchor="middle">0</text>
  <text class="fig-note" x="152" y="124" text-anchor="middle">1</text>
  <text class="fig-note" x="178" y="124" text-anchor="middle">1</text>
  <text class="fig-text" x="46" y="140" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="140" text-anchor="middle">1</text>
  <text class="fig-text" x="98" y="140" text-anchor="middle">0</text>
  <text class="fig-text" x="126" y="140" text-anchor="middle">5</text>
  <text class="fig-text" x="152" y="140" text-anchor="middle">−3</text>
  <text class="fig-text" x="178" y="140" text-anchor="middle">−1</text>
  <text class="fig-note" x="46" y="156" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="156" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="156" text-anchor="middle">1</text>
  <text class="fig-note" x="126" y="156" text-anchor="middle">−3</text>
  <text class="fig-note" x="152" y="156" text-anchor="middle">2</text>
  <text class="fig-note" x="178" y="156" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 111 h-3 V161 h3 M187 111 h3 V161 h-3"/>
  <path class="fig-line" d="M112 111 V161"/>
  <text class="fig-note" x="202" y="140">clears the 1</text>
  <path class="fig-line" d="M8 168 H292"/>
  <text class="fig-text" x="8" y="186">result</text>
  <rect class="gjc-box" x="116" y="196" width="70" height="48" rx="3" pointer-events="none"/>
  <text class="fig-note" x="46" y="208" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="208" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="208" text-anchor="middle">0</text>
  <text class="fig-text" x="126" y="208" text-anchor="middle">0</text>
  <text class="fig-text" x="152" y="208" text-anchor="middle">1</text>
  <text class="fig-text" x="178" y="208" text-anchor="middle">1</text>
  <text class="fig-note" x="46" y="224" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="224" text-anchor="middle">1</text>
  <text class="fig-note" x="98" y="224" text-anchor="middle">0</text>
  <text class="fig-text" x="126" y="224" text-anchor="middle">5</text>
  <text class="fig-text" x="152" y="224" text-anchor="middle">−3</text>
  <text class="fig-text" x="178" y="224" text-anchor="middle">−1</text>
  <text class="fig-note" x="46" y="240" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="240" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="240" text-anchor="middle">1</text>
  <text class="fig-text" x="126" y="240" text-anchor="middle">−3</text>
  <text class="fig-text" x="152" y="240" text-anchor="middle">2</text>
  <text class="fig-text" x="178" y="240" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 195 h-3 V245 h3 M187 195 h3 V245 h-3"/>
  <path class="fig-line" d="M112 195 V245"/>
  <text class="fig-note" x="202" y="224">the inverse</text>
  <text class="fig-note" x="202" y="238">of A</text>
</svg>
```

```html figure=cols
<svg viewBox="0 0 300 210" role="img" aria-label="Two panels. Panel 1: A with only the first column of the identity, 1 0 0, beside it. The same seven steps turn A into the identity and that column into 0 5 minus 3, the first column of the inverse. Panel 2: A times 0 5 minus 3, row by row: 0 minus 5 plus 6 is 1, 0 minus 15 plus 15 is 0, 0 plus 15 minus 15 is 0, which is e1.">
  <style>.cols-box { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="cols-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="18">1  A beside e<tspan dy="3">1</tspan></text>
  <rect class="cols-box" x="90" y="32" width="16" height="36" rx="3" pointer-events="none"/>
  <text class="fig-note" x="26" y="44" text-anchor="middle">1</text>
  <text class="fig-note" x="48" y="44" text-anchor="middle">−1</text>
  <text class="fig-note" x="70" y="44" text-anchor="middle">−2</text>
  <text class="fig-text" x="98" y="44" text-anchor="middle">1</text>
  <text class="fig-note" x="26" y="60" text-anchor="middle">2</text>
  <text class="fig-note" x="48" y="60" text-anchor="middle">−3</text>
  <text class="fig-note" x="70" y="60" text-anchor="middle">−5</text>
  <text class="fig-text" x="98" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="26" y="76" text-anchor="middle">−1</text>
  <text class="fig-note" x="48" y="76" text-anchor="middle">3</text>
  <text class="fig-note" x="70" y="76" text-anchor="middle">5</text>
  <text class="fig-text" x="98" y="76" text-anchor="middle">0</text>
  <path class="fig-line" d="M17 31 h-3 V81 h3 M107 31 h3 V81 h-3"/>
  <path class="fig-line" d="M84 31 V81"/>
  <rect class="cols-box" x="266" y="32" width="16" height="36" rx="3" pointer-events="none"/>
  <text class="fig-note" x="202" y="44" text-anchor="middle">1</text>
  <text class="fig-note" x="224" y="44" text-anchor="middle">0</text>
  <text class="fig-note" x="246" y="44" text-anchor="middle">0</text>
  <text class="fig-text" x="274" y="44" text-anchor="middle">0</text>
  <text class="fig-note" x="202" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="224" y="60" text-anchor="middle">1</text>
  <text class="fig-note" x="246" y="60" text-anchor="middle">0</text>
  <text class="fig-text" x="274" y="60" text-anchor="middle">5</text>
  <text class="fig-note" x="202" y="76" text-anchor="middle">0</text>
  <text class="fig-note" x="224" y="76" text-anchor="middle">0</text>
  <text class="fig-note" x="246" y="76" text-anchor="middle">1</text>
  <text class="fig-text" x="274" y="76" text-anchor="middle">−3</text>
  <path class="fig-line" d="M193 31 h-3 V81 h3 M283 31 h3 V81 h-3"/>
  <path class="fig-line" d="M260 31 V81"/>
  <path class="fig-line" d="M122 64 H180" marker-end="url(#cols-arrow)"/>
  <text class="fig-note" x="151" y="56" text-anchor="middle">same steps</text>
  <text class="fig-note" x="62" y="104" text-anchor="middle">A x = e<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="238" y="104" text-anchor="middle">x = c<tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M8 116 H292"/>
  <text class="fig-text" x="8" y="136">2  check A c<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="226" y="160" text-anchor="end">1·0 − 1·5 − 2·(−3) =</text>
  <text class="fig-note" x="226" y="178" text-anchor="end">2·0 − 3·5 − 5·(−3) =</text>
  <text class="fig-note" x="226" y="196" text-anchor="end">−1·0 + 3·5 + 5·(−3) =</text>
  <rect class="cols-box" x="236" y="147" width="20" height="54" rx="3" pointer-events="none"/>
  <text class="fig-text" x="246" y="160" text-anchor="middle">1</text>
  <text class="fig-text" x="246" y="178" text-anchor="middle">0</text>
  <text class="fig-text" x="246" y="196" text-anchor="middle">0</text>
  <text class="fig-note" x="264" y="178">e<tspan dy="3">1</tspan></text>
</svg>
```

```html figure=pair
<svg viewBox="0 0 300 172" role="img" aria-label="Two panels. A after the five steps: the last row is 0 0 1, minus 3 2 1, with a pivot 1 in column 3. B, which differs from A only in its corner entry, 4 in place of 5, after the same five steps: the last row is 0 0 0, minus 3 2 1, with no pivot in column 3.">
  <style>.pair-box { fill: var(--surface); stroke: var(--accent); } .pair-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; } .pair-right { fill: var(--surface); }</style>
  <rect class="pair-right" x="114" y="28" width="72" height="48" rx="3" pointer-events="none"/>
  <rect class="pair-right" x="114" y="112" width="72" height="48" rx="3" pointer-events="none"/>
  <text class="fig-text" x="8" y="18">A, steps 1 to 5</text>
  <text class="fig-note" x="8" y="40">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="8" y="56">R<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="8" y="72">R<tspan dy="3">3</tspan></text>
  <rect class="pair-box" x="38" y="60" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="pair-ring" cx="98" cy="68" r="8.5"/>
  <text class="fig-note" x="46" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="40" text-anchor="middle">−1</text>
  <text class="fig-note" x="126" y="40" text-anchor="middle">3</text>
  <text class="fig-note" x="152" y="40" text-anchor="middle">−1</text>
  <text class="fig-note" x="178" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="56" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="98" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="126" y="56" text-anchor="middle">2</text>
  <text class="fig-note" x="152" y="56" text-anchor="middle">−1</text>
  <text class="fig-note" x="178" y="56" text-anchor="middle">0</text>
  <text class="fig-text" x="46" y="72" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="72" text-anchor="middle">0</text>
  <text class="fig-text" x="98" y="72" text-anchor="middle">1</text>
  <text class="fig-text" x="126" y="72" text-anchor="middle">−3</text>
  <text class="fig-text" x="152" y="72" text-anchor="middle">2</text>
  <text class="fig-text" x="178" y="72" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 27 h-3 V77 h3 M187 27 h3 V77 h-3"/>
  <path class="fig-line" d="M112 27 V77"/>
  <text class="fig-note" x="202" y="72">pivot 1</text>
  <path class="fig-line" d="M8 84 H292"/>
  <text class="fig-text" x="8" y="102">B, same 5 steps</text>
  <rect class="pair-box" x="38" y="144" width="148" height="16" rx="3" pointer-events="none"/>
  <text class="fig-note" x="46" y="124" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="124" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="124" text-anchor="middle">−1</text>
  <text class="fig-note" x="126" y="124" text-anchor="middle">3</text>
  <text class="fig-note" x="152" y="124" text-anchor="middle">−1</text>
  <text class="fig-note" x="178" y="124" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="140" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="140" text-anchor="middle">1</text>
  <text class="fig-note" x="98" y="140" text-anchor="middle">1</text>
  <text class="fig-note" x="126" y="140" text-anchor="middle">2</text>
  <text class="fig-note" x="152" y="140" text-anchor="middle">−1</text>
  <text class="fig-note" x="178" y="140" text-anchor="middle">0</text>
  <text class="fig-text" x="46" y="156" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="156" text-anchor="middle">0</text>
  <text class="fig-text" x="98" y="156" text-anchor="middle">0</text>
  <text class="fig-text" x="126" y="156" text-anchor="middle">−3</text>
  <text class="fig-text" x="152" y="156" text-anchor="middle">2</text>
  <text class="fig-text" x="178" y="156" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 111 h-3 V161 h3 M187 111 h3 V161 h-3"/>
  <path class="fig-line" d="M112 111 V161"/>
  <text class="fig-note" x="202" y="156">no pivot</text>
</svg>
```

```html figure=fade
<svg viewBox="0 0 300 344" role="img" aria-label="Five panels for the 2 by 2 matrix 5 15, 15 55 beside the identity. Step 1: R2 minus 3 R1 gives 0 10, minus 3 1. Step 2: R1 divided by 5 gives 1 3, 0.2 0. Steps 3 and 4, R2 divided by 10 and R1 minus 3 R2, are left as empty boxes for the reader.">
  <style>.fade-box { fill: var(--surface); stroke: var(--accent); } .fade-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; } .fade-blank { fill: var(--bg); stroke: var(--muted); stroke-dasharray: 3 2; }</style>
  <text class="fig-text" x="8" y="18">start: A | I</text>
  <text class="fig-note" x="8" y="40">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="8" y="56">R<tspan dy="3">2</tspan></text>
  <circle class="fade-ring" cx="56" cy="36" r="8.5"/>
  <text class="fig-note" x="56" y="40" text-anchor="middle">5</text>
  <text class="fig-note" x="96" y="40" text-anchor="middle">15</text>
  <text class="fig-note" x="136" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="176" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="56" y="56" text-anchor="middle">15</text>
  <text class="fig-note" x="96" y="56" text-anchor="middle">55</text>
  <text class="fig-note" x="136" y="56" text-anchor="middle">0</text>
  <text class="fig-note" x="176" y="56" text-anchor="middle">1</text>
  <path class="fig-line" d="M41 27 h-3 V61 h3 M191 27 h3 V61 h-3"/>
  <path class="fig-line" d="M116 27 V61"/>
  <text class="fig-note" x="206" y="40">pivot 5</text>
  <path class="fig-line" d="M8 68 H292"/>
  <text class="fig-text" x="8" y="86">1  R<tspan dy="3">2</tspan><tspan dy="-3"> − 3</tspan>R<tspan dy="3">1</tspan></text>
  <rect class="fade-box" x="42" y="112" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="fade-ring" cx="56" cy="104" r="8.5"/>
  <text class="fig-note" x="56" y="108" text-anchor="middle">5</text>
  <text class="fig-note" x="96" y="108" text-anchor="middle">15</text>
  <text class="fig-note" x="136" y="108" text-anchor="middle">1</text>
  <text class="fig-note" x="176" y="108" text-anchor="middle">0</text>
  <text class="fig-text" x="56" y="124" text-anchor="middle">0</text>
  <text class="fig-text" x="96" y="124" text-anchor="middle">10</text>
  <text class="fig-text" x="136" y="124" text-anchor="middle">−3</text>
  <text class="fig-text" x="176" y="124" text-anchor="middle">1</text>
  <path class="fig-line" d="M41 95 h-3 V129 h3 M191 95 h3 V129 h-3"/>
  <path class="fig-line" d="M116 95 V129"/>
  <text class="fig-note" x="206" y="124">clears 15</text>
  <path class="fig-line" d="M8 136 H292"/>
  <text class="fig-text" x="8" y="154">2  R<tspan dy="3">1</tspan><tspan dy="-3"> ÷ 5</tspan></text>
  <rect class="fade-box" x="42" y="164" width="148" height="16" rx="3" pointer-events="none"/>
  <text class="fig-text" x="56" y="176" text-anchor="middle">1</text>
  <text class="fig-text" x="96" y="176" text-anchor="middle">3</text>
  <text class="fig-text" x="136" y="176" text-anchor="middle">0.2</text>
  <text class="fig-text" x="176" y="176" text-anchor="middle">0</text>
  <text class="fig-note" x="56" y="192" text-anchor="middle">0</text>
  <text class="fig-note" x="96" y="192" text-anchor="middle">10</text>
  <text class="fig-note" x="136" y="192" text-anchor="middle">−3</text>
  <text class="fig-note" x="176" y="192" text-anchor="middle">1</text>
  <path class="fig-line" d="M41 163 h-3 V197 h3 M191 163 h3 V197 h-3"/>
  <path class="fig-line" d="M116 163 V197"/>
  <text class="fig-note" x="206" y="176">pivot to 1</text>
  <path class="fig-line" d="M8 204 H292"/>
  <text class="fig-text" x="8" y="222">3  R<tspan dy="3">2</tspan><tspan dy="-3"> ÷ 10</tspan></text>
  <rect class="fade-box" x="42" y="248" width="148" height="16" rx="3" pointer-events="none"/>
  <text class="fig-note" x="56" y="244" text-anchor="middle">1</text>
  <text class="fig-note" x="96" y="244" text-anchor="middle">3</text>
  <text class="fig-note" x="136" y="244" text-anchor="middle">0.2</text>
  <text class="fig-note" x="176" y="244" text-anchor="middle">0</text>
  <rect class="fade-blank" x="44" y="249" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="84" y="249" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="124" y="249" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="164" y="249" width="24" height="14" rx="2"/>
  <path class="fig-line" d="M41 231 h-3 V265 h3 M191 231 h3 V265 h-3"/>
  <path class="fig-line" d="M116 231 V265"/>
  <text class="fig-note" x="206" y="260">pivot to 1</text>
  <path class="fig-line" d="M8 272 H292"/>
  <text class="fig-text" x="8" y="290">4  R<tspan dy="3">1</tspan><tspan dy="-3"> − 3</tspan>R<tspan dy="3">2</tspan></text>
  <rect class="fade-box" x="42" y="300" width="148" height="16" rx="3" pointer-events="none"/>
  <rect class="fade-blank" x="44" y="301" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="84" y="301" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="124" y="301" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="164" y="301" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="44" y="317" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="84" y="317" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="124" y="317" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="164" y="317" width="24" height="14" rx="2"/>
  <path class="fig-line" d="M41 299 h-3 V333 h3 M191 299 h3 V333 h-3"/>
  <path class="fig-line" d="M116 299 V333"/>
  <text class="fig-note" x="206" y="312">clears the 3</text>
</svg>
```

## Figures

```html figure=gja
<svg viewBox="0 0 300 256" role="img" aria-label="Three panels. Start: A, rows 1 minus 1 minus 2, 2 minus 3 minus 5, minus 1 3 5, beside the identity. Step 1: R2 minus 2 R1 gives 0 minus 1 minus 1 on the left and minus 2 1 0 on the right. Step 2: R3 plus R1 gives 0 2 3 on the left and 1 0 1 on the right. The first column is now 1 0 0.">
  <style>.gja-box { fill: var(--surface); stroke: var(--accent); } .gja-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; } .gja-right { fill: var(--surface); }</style>
  <rect class="gja-right" x="114" y="28" width="72" height="48" rx="3" pointer-events="none"/>
  <rect class="gja-right" x="114" y="112" width="72" height="48" rx="3" pointer-events="none"/>
  <rect class="gja-right" x="114" y="196" width="72" height="48" rx="3" pointer-events="none"/>
  <text class="fig-text" x="8" y="18">start: A | I</text>
  <text class="fig-note" x="8" y="40">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="8" y="56">R<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="8" y="72">R<tspan dy="3">3</tspan></text>
  <circle class="gja-ring" cx="46" cy="36" r="8.5"/>
  <text class="fig-note" x="46" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="40" text-anchor="middle">−1</text>
  <text class="fig-note" x="98" y="40" text-anchor="middle">−2</text>
  <text class="fig-note" x="126" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="152" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="178" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="56" text-anchor="middle">2</text>
  <text class="fig-note" x="72" y="56" text-anchor="middle">−3</text>
  <text class="fig-note" x="98" y="56" text-anchor="middle">−5</text>
  <text class="fig-note" x="126" y="56" text-anchor="middle">0</text>
  <text class="fig-note" x="152" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="178" y="56" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="72" text-anchor="middle">−1</text>
  <text class="fig-note" x="72" y="72" text-anchor="middle">3</text>
  <text class="fig-note" x="98" y="72" text-anchor="middle">5</text>
  <text class="fig-note" x="126" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="152" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="178" y="72" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 27 h-3 V77 h3 M187 27 h3 V77 h-3"/>
  <path class="fig-line" d="M112 27 V77"/>
  <text class="fig-note" x="202" y="40">pivot</text>
  <path class="fig-line" d="M8 84 H292"/>
  <text class="fig-text" x="8" y="102">1  R<tspan dy="3">2</tspan><tspan dy="-3"> − 2</tspan>R<tspan dy="3">1</tspan></text>
  <rect class="gja-box" x="38" y="128" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="gja-ring" cx="46" cy="120" r="8.5"/>
  <text class="fig-note" x="46" y="124" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="124" text-anchor="middle">−1</text>
  <text class="fig-note" x="98" y="124" text-anchor="middle">−2</text>
  <text class="fig-note" x="126" y="124" text-anchor="middle">1</text>
  <text class="fig-note" x="152" y="124" text-anchor="middle">0</text>
  <text class="fig-note" x="178" y="124" text-anchor="middle">0</text>
  <text class="fig-text" x="46" y="140" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="140" text-anchor="middle">−1</text>
  <text class="fig-text" x="98" y="140" text-anchor="middle">−1</text>
  <text class="fig-text" x="126" y="140" text-anchor="middle">−2</text>
  <text class="fig-text" x="152" y="140" text-anchor="middle">1</text>
  <text class="fig-text" x="178" y="140" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="156" text-anchor="middle">−1</text>
  <text class="fig-note" x="72" y="156" text-anchor="middle">3</text>
  <text class="fig-note" x="98" y="156" text-anchor="middle">5</text>
  <text class="fig-note" x="126" y="156" text-anchor="middle">0</text>
  <text class="fig-note" x="152" y="156" text-anchor="middle">0</text>
  <text class="fig-note" x="178" y="156" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 111 h-3 V161 h3 M187 111 h3 V161 h-3"/>
  <path class="fig-line" d="M112 111 V161"/>
  <text class="fig-note" x="202" y="140">clears the 2</text>
  <path class="fig-line" d="M8 168 H292"/>
  <text class="fig-text" x="8" y="186">2  R<tspan dy="3">3</tspan><tspan dy="-3"> + </tspan>R<tspan dy="3">1</tspan></text>
  <rect class="gja-box" x="38" y="228" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="gja-ring" cx="46" cy="204" r="8.5"/>
  <text class="fig-note" x="46" y="208" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="208" text-anchor="middle">−1</text>
  <text class="fig-note" x="98" y="208" text-anchor="middle">−2</text>
  <text class="fig-note" x="126" y="208" text-anchor="middle">1</text>
  <text class="fig-note" x="152" y="208" text-anchor="middle">0</text>
  <text class="fig-note" x="178" y="208" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="224" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="224" text-anchor="middle">−1</text>
  <text class="fig-note" x="98" y="224" text-anchor="middle">−1</text>
  <text class="fig-note" x="126" y="224" text-anchor="middle">−2</text>
  <text class="fig-note" x="152" y="224" text-anchor="middle">1</text>
  <text class="fig-note" x="178" y="224" text-anchor="middle">0</text>
  <text class="fig-text" x="46" y="240" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="240" text-anchor="middle">2</text>
  <text class="fig-text" x="98" y="240" text-anchor="middle">3</text>
  <text class="fig-text" x="126" y="240" text-anchor="middle">1</text>
  <text class="fig-text" x="152" y="240" text-anchor="middle">0</text>
  <text class="fig-text" x="178" y="240" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 195 h-3 V245 h3 M187 195 h3 V245 h-3"/>
  <path class="fig-line" d="M112 195 V245"/>
  <text class="fig-note" x="202" y="240">clears the −1</text>
</svg>
```

```html figure=gjb
<svg viewBox="0 0 300 256" role="img" aria-label="Three panels. Step 3: R2 times minus 1 gives 0 1 1 on the left and 2 minus 1 0 on the right. Step 4: R1 plus R2 gives 1 0 minus 1 and 3 minus 1 0. Step 5: R3 minus 2 R2 gives 0 0 1 and minus 3 2 1. The left half is now 1 0 minus 1, 0 1 1, 0 0 1.">
  <style>.gjb-box { fill: var(--surface); stroke: var(--accent); } .gjb-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; } .gjb-right { fill: var(--surface); }</style>
  <rect class="gjb-right" x="114" y="28" width="72" height="48" rx="3" pointer-events="none"/>
  <rect class="gjb-right" x="114" y="112" width="72" height="48" rx="3" pointer-events="none"/>
  <rect class="gjb-right" x="114" y="196" width="72" height="48" rx="3" pointer-events="none"/>
  <text class="fig-text" x="8" y="18">3  −1 times R<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="8" y="40">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="8" y="56">R<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="8" y="72">R<tspan dy="3">3</tspan></text>
  <rect class="gjb-box" x="38" y="44" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="gjb-ring" cx="72" cy="52" r="8.5"/>
  <text class="fig-note" x="46" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="40" text-anchor="middle">−1</text>
  <text class="fig-note" x="98" y="40" text-anchor="middle">−2</text>
  <text class="fig-note" x="126" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="152" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="178" y="40" text-anchor="middle">0</text>
  <text class="fig-text" x="46" y="56" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="56" text-anchor="middle">1</text>
  <text class="fig-text" x="98" y="56" text-anchor="middle">1</text>
  <text class="fig-text" x="126" y="56" text-anchor="middle">2</text>
  <text class="fig-text" x="152" y="56" text-anchor="middle">−1</text>
  <text class="fig-text" x="178" y="56" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="72" text-anchor="middle">2</text>
  <text class="fig-note" x="98" y="72" text-anchor="middle">3</text>
  <text class="fig-note" x="126" y="72" text-anchor="middle">1</text>
  <text class="fig-note" x="152" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="178" y="72" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 27 h-3 V77 h3 M187 27 h3 V77 h-3"/>
  <path class="fig-line" d="M112 27 V77"/>
  <text class="fig-note" x="202" y="56">pivot to 1</text>
  <path class="fig-line" d="M8 84 H292"/>
  <text class="fig-text" x="8" y="102">4  R<tspan dy="3">1</tspan><tspan dy="-3"> + </tspan>R<tspan dy="3">2</tspan></text>
  <rect class="gjb-box" x="38" y="112" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="gjb-ring" cx="72" cy="136" r="8.5"/>
  <text class="fig-text" x="46" y="124" text-anchor="middle">1</text>
  <text class="fig-text" x="72" y="124" text-anchor="middle">0</text>
  <text class="fig-text" x="98" y="124" text-anchor="middle">−1</text>
  <text class="fig-text" x="126" y="124" text-anchor="middle">3</text>
  <text class="fig-text" x="152" y="124" text-anchor="middle">−1</text>
  <text class="fig-text" x="178" y="124" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="140" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="140" text-anchor="middle">1</text>
  <text class="fig-note" x="98" y="140" text-anchor="middle">1</text>
  <text class="fig-note" x="126" y="140" text-anchor="middle">2</text>
  <text class="fig-note" x="152" y="140" text-anchor="middle">−1</text>
  <text class="fig-note" x="178" y="140" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="156" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="156" text-anchor="middle">2</text>
  <text class="fig-note" x="98" y="156" text-anchor="middle">3</text>
  <text class="fig-note" x="126" y="156" text-anchor="middle">1</text>
  <text class="fig-note" x="152" y="156" text-anchor="middle">0</text>
  <text class="fig-note" x="178" y="156" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 111 h-3 V161 h3 M187 111 h3 V161 h-3"/>
  <path class="fig-line" d="M112 111 V161"/>
  <text class="fig-note" x="202" y="124">clears the −1</text>
  <path class="fig-line" d="M8 168 H292"/>
  <text class="fig-text" x="8" y="186">5  R<tspan dy="3">3</tspan><tspan dy="-3"> − 2</tspan>R<tspan dy="3">2</tspan></text>
  <rect class="gjb-box" x="38" y="228" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="gjb-ring" cx="72" cy="220" r="8.5"/>
  <text class="fig-note" x="46" y="208" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="208" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="208" text-anchor="middle">−1</text>
  <text class="fig-note" x="126" y="208" text-anchor="middle">3</text>
  <text class="fig-note" x="152" y="208" text-anchor="middle">−1</text>
  <text class="fig-note" x="178" y="208" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="224" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="224" text-anchor="middle">1</text>
  <text class="fig-note" x="98" y="224" text-anchor="middle">1</text>
  <text class="fig-note" x="126" y="224" text-anchor="middle">2</text>
  <text class="fig-note" x="152" y="224" text-anchor="middle">−1</text>
  <text class="fig-note" x="178" y="224" text-anchor="middle">0</text>
  <text class="fig-text" x="46" y="240" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="240" text-anchor="middle">0</text>
  <text class="fig-text" x="98" y="240" text-anchor="middle">1</text>
  <text class="fig-text" x="126" y="240" text-anchor="middle">−3</text>
  <text class="fig-text" x="152" y="240" text-anchor="middle">2</text>
  <text class="fig-text" x="178" y="240" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 195 h-3 V245 h3 M187 195 h3 V245 h-3"/>
  <path class="fig-line" d="M112 195 V245"/>
  <text class="fig-note" x="202" y="240">clears the 2</text>
</svg>
```

```html figure=gjc
<svg viewBox="0 0 300 256" role="img" aria-label="Three panels. Step 6: R1 plus R3 gives 1 0 0 and 0 1 1. Step 7: R2 minus R3 gives 0 1 0 and 5 minus 3 minus 1. Result: the left half is the identity, and the right half, 0 1 1, 5 minus 3 minus 1, minus 3 2 1, is the inverse of A.">
  <style>.gjc-box { fill: var(--surface); stroke: var(--accent); } .gjc-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; } .gjc-right { fill: var(--surface); }</style>
  <rect class="gjc-right" x="114" y="28" width="72" height="48" rx="3" pointer-events="none"/>
  <rect class="gjc-right" x="114" y="112" width="72" height="48" rx="3" pointer-events="none"/>
  <rect class="gjc-right" x="114" y="196" width="72" height="48" rx="3" pointer-events="none"/>
  <text class="fig-text" x="8" y="18">6  R<tspan dy="3">1</tspan><tspan dy="-3"> + </tspan>R<tspan dy="3">3</tspan></text>
  <text class="fig-note" x="8" y="40">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="8" y="56">R<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="8" y="72">R<tspan dy="3">3</tspan></text>
  <rect class="gjc-box" x="38" y="28" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="gjc-ring" cx="98" cy="68" r="8.5"/>
  <text class="fig-text" x="46" y="40" text-anchor="middle">1</text>
  <text class="fig-text" x="72" y="40" text-anchor="middle">0</text>
  <text class="fig-text" x="98" y="40" text-anchor="middle">0</text>
  <text class="fig-text" x="126" y="40" text-anchor="middle">0</text>
  <text class="fig-text" x="152" y="40" text-anchor="middle">1</text>
  <text class="fig-text" x="178" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="46" y="56" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="98" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="126" y="56" text-anchor="middle">2</text>
  <text class="fig-note" x="152" y="56" text-anchor="middle">−1</text>
  <text class="fig-note" x="178" y="56" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="72" text-anchor="middle">1</text>
  <text class="fig-note" x="126" y="72" text-anchor="middle">−3</text>
  <text class="fig-note" x="152" y="72" text-anchor="middle">2</text>
  <text class="fig-note" x="178" y="72" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 27 h-3 V77 h3 M187 27 h3 V77 h-3"/>
  <path class="fig-line" d="M112 27 V77"/>
  <text class="fig-note" x="202" y="40">clears the −1</text>
  <path class="fig-line" d="M8 84 H292"/>
  <text class="fig-text" x="8" y="102">7  R<tspan dy="3">2</tspan><tspan dy="-3"> − </tspan>R<tspan dy="3">3</tspan></text>
  <rect class="gjc-box" x="38" y="128" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="gjc-ring" cx="98" cy="152" r="8.5"/>
  <text class="fig-note" x="46" y="124" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="124" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="124" text-anchor="middle">0</text>
  <text class="fig-note" x="126" y="124" text-anchor="middle">0</text>
  <text class="fig-note" x="152" y="124" text-anchor="middle">1</text>
  <text class="fig-note" x="178" y="124" text-anchor="middle">1</text>
  <text class="fig-text" x="46" y="140" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="140" text-anchor="middle">1</text>
  <text class="fig-text" x="98" y="140" text-anchor="middle">0</text>
  <text class="fig-text" x="126" y="140" text-anchor="middle">5</text>
  <text class="fig-text" x="152" y="140" text-anchor="middle">−3</text>
  <text class="fig-text" x="178" y="140" text-anchor="middle">−1</text>
  <text class="fig-note" x="46" y="156" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="156" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="156" text-anchor="middle">1</text>
  <text class="fig-note" x="126" y="156" text-anchor="middle">−3</text>
  <text class="fig-note" x="152" y="156" text-anchor="middle">2</text>
  <text class="fig-note" x="178" y="156" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 111 h-3 V161 h3 M187 111 h3 V161 h-3"/>
  <path class="fig-line" d="M112 111 V161"/>
  <text class="fig-note" x="202" y="140">clears the 1</text>
  <path class="fig-line" d="M8 168 H292"/>
  <text class="fig-text" x="8" y="186">result</text>
  <rect class="gjc-box" x="116" y="196" width="70" height="48" rx="3" pointer-events="none"/>
  <text class="fig-note" x="46" y="208" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="208" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="208" text-anchor="middle">0</text>
  <text class="fig-text" x="126" y="208" text-anchor="middle">0</text>
  <text class="fig-text" x="152" y="208" text-anchor="middle">1</text>
  <text class="fig-text" x="178" y="208" text-anchor="middle">1</text>
  <text class="fig-note" x="46" y="224" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="224" text-anchor="middle">1</text>
  <text class="fig-note" x="98" y="224" text-anchor="middle">0</text>
  <text class="fig-text" x="126" y="224" text-anchor="middle">5</text>
  <text class="fig-text" x="152" y="224" text-anchor="middle">−3</text>
  <text class="fig-text" x="178" y="224" text-anchor="middle">−1</text>
  <text class="fig-note" x="46" y="240" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="240" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="240" text-anchor="middle">1</text>
  <text class="fig-text" x="126" y="240" text-anchor="middle">−3</text>
  <text class="fig-text" x="152" y="240" text-anchor="middle">2</text>
  <text class="fig-text" x="178" y="240" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 195 h-3 V245 h3 M187 195 h3 V245 h-3"/>
  <path class="fig-line" d="M112 195 V245"/>
  <text class="fig-note" x="202" y="224">the inverse</text>
  <text class="fig-note" x="202" y="238">of A</text>
</svg>
```

```html figure=pair
<svg viewBox="0 0 300 172" role="img" aria-label="Two panels. A after the five steps: the last row is 0 0 1, minus 3 2 1, with a pivot 1 in column 3. B, which differs from A only in its corner entry, 4 in place of 5, after the same five steps: the last row is 0 0 0, minus 3 2 1, with no pivot in column 3.">
  <style>.pair-box { fill: var(--surface); stroke: var(--accent); } .pair-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; } .pair-right { fill: var(--surface); }</style>
  <rect class="pair-right" x="114" y="28" width="72" height="48" rx="3" pointer-events="none"/>
  <rect class="pair-right" x="114" y="112" width="72" height="48" rx="3" pointer-events="none"/>
  <text class="fig-text" x="8" y="18">A, steps 1 to 5</text>
  <text class="fig-note" x="8" y="40">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="8" y="56">R<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="8" y="72">R<tspan dy="3">3</tspan></text>
  <rect class="pair-box" x="38" y="60" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="pair-ring" cx="98" cy="68" r="8.5"/>
  <text class="fig-note" x="46" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="40" text-anchor="middle">−1</text>
  <text class="fig-note" x="126" y="40" text-anchor="middle">3</text>
  <text class="fig-note" x="152" y="40" text-anchor="middle">−1</text>
  <text class="fig-note" x="178" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="56" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="98" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="126" y="56" text-anchor="middle">2</text>
  <text class="fig-note" x="152" y="56" text-anchor="middle">−1</text>
  <text class="fig-note" x="178" y="56" text-anchor="middle">0</text>
  <text class="fig-text" x="46" y="72" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="72" text-anchor="middle">0</text>
  <text class="fig-text" x="98" y="72" text-anchor="middle">1</text>
  <text class="fig-text" x="126" y="72" text-anchor="middle">−3</text>
  <text class="fig-text" x="152" y="72" text-anchor="middle">2</text>
  <text class="fig-text" x="178" y="72" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 27 h-3 V77 h3 M187 27 h3 V77 h-3"/>
  <path class="fig-line" d="M112 27 V77"/>
  <text class="fig-note" x="202" y="72">pivot 1</text>
  <path class="fig-line" d="M8 84 H292"/>
  <text class="fig-text" x="8" y="102">B, same 5 steps</text>
  <rect class="pair-box" x="38" y="144" width="148" height="16" rx="3" pointer-events="none"/>
  <text class="fig-note" x="46" y="124" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="124" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="124" text-anchor="middle">−1</text>
  <text class="fig-note" x="126" y="124" text-anchor="middle">3</text>
  <text class="fig-note" x="152" y="124" text-anchor="middle">−1</text>
  <text class="fig-note" x="178" y="124" text-anchor="middle">0</text>
  <text class="fig-note" x="46" y="140" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="140" text-anchor="middle">1</text>
  <text class="fig-note" x="98" y="140" text-anchor="middle">1</text>
  <text class="fig-note" x="126" y="140" text-anchor="middle">2</text>
  <text class="fig-note" x="152" y="140" text-anchor="middle">−1</text>
  <text class="fig-note" x="178" y="140" text-anchor="middle">0</text>
  <text class="fig-text" x="46" y="156" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="156" text-anchor="middle">0</text>
  <text class="fig-text" x="98" y="156" text-anchor="middle">0</text>
  <text class="fig-text" x="126" y="156" text-anchor="middle">−3</text>
  <text class="fig-text" x="152" y="156" text-anchor="middle">2</text>
  <text class="fig-text" x="178" y="156" text-anchor="middle">1</text>
  <path class="fig-line" d="M37 111 h-3 V161 h3 M187 111 h3 V161 h-3"/>
  <path class="fig-line" d="M112 111 V161"/>
  <text class="fig-note" x="202" y="156">no pivot</text>
</svg>
```
```html figure=path
<svg viewBox="0 0 300 178" role="img" aria-label="Six 3 by 3 matrices joined by arrows. Grey squares are any numbers. From the full matrix, the entries below the first diagonal entry become 0, then the one below the second, giving an upper triangular matrix. Then the entries above the diagonal become 0, giving a diagonal matrix. Dividing each row by its diagonal entry gives the identity.">
  <style>.path-num { fill: var(--line); } .path-box { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="path-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="path-num" x="28" y="16" width="12" height="12" rx="2"/>
  <rect class="path-num" x="44" y="16" width="12" height="12" rx="2"/>
  <rect class="path-num" x="60" y="16" width="12" height="12" rx="2"/>
  <rect class="path-num" x="28" y="32" width="12" height="12" rx="2"/>
  <rect class="path-num" x="44" y="32" width="12" height="12" rx="2"/>
  <rect class="path-num" x="60" y="32" width="12" height="12" rx="2"/>
  <rect class="path-num" x="28" y="48" width="12" height="12" rx="2"/>
  <rect class="path-num" x="44" y="48" width="12" height="12" rx="2"/>
  <rect class="path-num" x="60" y="48" width="12" height="12" rx="2"/>
  <path class="fig-line" d="M27 13 h-3 V63 h3 M73 13 h3 V63 h-3"/>
  <text class="fig-note" x="50" y="80" text-anchor="middle">full</text>
  <rect class="path-num" x="128" y="16" width="12" height="12" rx="2"/>
  <rect class="path-num" x="144" y="16" width="12" height="12" rx="2"/>
  <rect class="path-num" x="160" y="16" width="12" height="12" rx="2"/>
  <rect class="path-box" x="127" y="31" width="14" height="14" rx="2" pointer-events="none"/>
  <text class="fig-text" x="134" y="42" text-anchor="middle">0</text>
  <rect class="path-num" x="144" y="32" width="12" height="12" rx="2"/>
  <rect class="path-num" x="160" y="32" width="12" height="12" rx="2"/>
  <rect class="path-box" x="127" y="47" width="14" height="14" rx="2" pointer-events="none"/>
  <text class="fig-text" x="134" y="58" text-anchor="middle">0</text>
  <rect class="path-num" x="144" y="48" width="12" height="12" rx="2"/>
  <rect class="path-num" x="160" y="48" width="12" height="12" rx="2"/>
  <path class="fig-line" d="M127 13 h-3 V63 h3 M173 13 h3 V63 h-3"/>
  <text class="fig-note" x="150" y="80" text-anchor="middle">col 1, below</text>
  <rect class="path-num" x="228" y="16" width="12" height="12" rx="2"/>
  <rect class="path-num" x="244" y="16" width="12" height="12" rx="2"/>
  <rect class="path-num" x="260" y="16" width="12" height="12" rx="2"/>
  <text class="fig-note" x="234" y="42" text-anchor="middle">0</text>
  <rect class="path-num" x="244" y="32" width="12" height="12" rx="2"/>
  <rect class="path-num" x="260" y="32" width="12" height="12" rx="2"/>
  <text class="fig-note" x="234" y="58" text-anchor="middle">0</text>
  <rect class="path-box" x="243" y="47" width="14" height="14" rx="2" pointer-events="none"/>
  <text class="fig-text" x="250" y="58" text-anchor="middle">0</text>
  <rect class="path-num" x="260" y="48" width="12" height="12" rx="2"/>
  <path class="fig-line" d="M227 13 h-3 V63 h3 M273 13 h3 V63 h-3"/>
  <text class="fig-note" x="250" y="80" text-anchor="middle">upper triangle</text>
  <rect class="path-num" x="28" y="106" width="12" height="12" rx="2"/>
  <rect class="path-box" x="43" y="105" width="14" height="14" rx="2" pointer-events="none"/>
  <text class="fig-text" x="50" y="116" text-anchor="middle">0</text>
  <rect class="path-num" x="60" y="106" width="12" height="12" rx="2"/>
  <text class="fig-note" x="34" y="132" text-anchor="middle">0</text>
  <rect class="path-num" x="44" y="122" width="12" height="12" rx="2"/>
  <rect class="path-num" x="60" y="122" width="12" height="12" rx="2"/>
  <text class="fig-note" x="34" y="148" text-anchor="middle">0</text>
  <text class="fig-note" x="50" y="148" text-anchor="middle">0</text>
  <rect class="path-num" x="60" y="138" width="12" height="12" rx="2"/>
  <path class="fig-line" d="M27 103 h-3 V153 h3 M73 103 h3 V153 h-3"/>
  <text class="fig-note" x="50" y="170" text-anchor="middle">col 2, above</text>
  <rect class="path-num" x="128" y="106" width="12" height="12" rx="2"/>
  <text class="fig-note" x="150" y="116" text-anchor="middle">0</text>
  <rect class="path-box" x="159" y="105" width="14" height="14" rx="2" pointer-events="none"/>
  <text class="fig-text" x="166" y="116" text-anchor="middle">0</text>
  <text class="fig-note" x="134" y="132" text-anchor="middle">0</text>
  <rect class="path-num" x="144" y="122" width="12" height="12" rx="2"/>
  <rect class="path-box" x="159" y="121" width="14" height="14" rx="2" pointer-events="none"/>
  <text class="fig-text" x="166" y="132" text-anchor="middle">0</text>
  <text class="fig-note" x="134" y="148" text-anchor="middle">0</text>
  <text class="fig-note" x="150" y="148" text-anchor="middle">0</text>
  <rect class="path-num" x="160" y="138" width="12" height="12" rx="2"/>
  <path class="fig-line" d="M127 103 h-3 V153 h3 M173 103 h3 V153 h-3"/>
  <text class="fig-note" x="150" y="170" text-anchor="middle">diagonal</text>
  <text class="fig-text" x="234" y="116" text-anchor="middle">1</text>
  <text class="fig-note" x="250" y="116" text-anchor="middle">0</text>
  <text class="fig-note" x="266" y="116" text-anchor="middle">0</text>
  <text class="fig-note" x="234" y="132" text-anchor="middle">0</text>
  <text class="fig-text" x="250" y="132" text-anchor="middle">1</text>
  <text class="fig-note" x="266" y="132" text-anchor="middle">0</text>
  <text class="fig-note" x="234" y="148" text-anchor="middle">0</text>
  <text class="fig-note" x="250" y="148" text-anchor="middle">0</text>
  <text class="fig-text" x="266" y="148" text-anchor="middle">1</text>
  <path class="fig-line" d="M227 103 h-3 V153 h3 M273 103 h3 V153 h-3"/>
  <text class="fig-note" x="250" y="170" text-anchor="middle">identity</text>
  <path class="fig-line" d="M80 38 H118" marker-end="url(#path-arrow)"/>
  <path class="fig-line" d="M180 38 H218" marker-end="url(#path-arrow)"/>
  <path class="fig-line" d="M80 128 H118" marker-end="url(#path-arrow)"/>
  <path class="fig-line" d="M180 128 H218" marker-end="url(#path-arrow)"/>
  <path class="fig-line" d="M250 86 V90 H50 V101" marker-end="url(#path-arrow)" fill="none"/>
  <text class="fig-note" x="200" y="122" text-anchor="middle">divide</text>
</svg>
```
```html figure=cols
<svg viewBox="0 0 300 210" role="img" aria-label="Two panels. Panel 1: A with only the first column of the identity, 1 0 0, beside it. The same seven steps turn A into the identity and that column into 0 5 minus 3, the first column of the inverse. Panel 2: A times 0 5 minus 3, row by row: 0 minus 5 plus 6 is 1, 0 minus 15 plus 15 is 0, 0 plus 15 minus 15 is 0, which is e1.">
  <style>.cols-box { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="cols-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="18">1  A beside e<tspan dy="3">1</tspan></text>
  <rect class="cols-box" x="90" y="32" width="16" height="36" rx="3" pointer-events="none"/>
  <text class="fig-note" x="26" y="44" text-anchor="middle">1</text>
  <text class="fig-note" x="48" y="44" text-anchor="middle">−1</text>
  <text class="fig-note" x="70" y="44" text-anchor="middle">−2</text>
  <text class="fig-text" x="98" y="44" text-anchor="middle">1</text>
  <text class="fig-note" x="26" y="60" text-anchor="middle">2</text>
  <text class="fig-note" x="48" y="60" text-anchor="middle">−3</text>
  <text class="fig-note" x="70" y="60" text-anchor="middle">−5</text>
  <text class="fig-text" x="98" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="26" y="76" text-anchor="middle">−1</text>
  <text class="fig-note" x="48" y="76" text-anchor="middle">3</text>
  <text class="fig-note" x="70" y="76" text-anchor="middle">5</text>
  <text class="fig-text" x="98" y="76" text-anchor="middle">0</text>
  <path class="fig-line" d="M17 31 h-3 V81 h3 M107 31 h3 V81 h-3"/>
  <path class="fig-line" d="M84 31 V81"/>
  <rect class="cols-box" x="266" y="32" width="16" height="36" rx="3" pointer-events="none"/>
  <text class="fig-note" x="202" y="44" text-anchor="middle">1</text>
  <text class="fig-note" x="224" y="44" text-anchor="middle">0</text>
  <text class="fig-note" x="246" y="44" text-anchor="middle">0</text>
  <text class="fig-text" x="274" y="44" text-anchor="middle">0</text>
  <text class="fig-note" x="202" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="224" y="60" text-anchor="middle">1</text>
  <text class="fig-note" x="246" y="60" text-anchor="middle">0</text>
  <text class="fig-text" x="274" y="60" text-anchor="middle">5</text>
  <text class="fig-note" x="202" y="76" text-anchor="middle">0</text>
  <text class="fig-note" x="224" y="76" text-anchor="middle">0</text>
  <text class="fig-note" x="246" y="76" text-anchor="middle">1</text>
  <text class="fig-text" x="274" y="76" text-anchor="middle">−3</text>
  <path class="fig-line" d="M193 31 h-3 V81 h3 M283 31 h3 V81 h-3"/>
  <path class="fig-line" d="M260 31 V81"/>
  <path class="fig-line" d="M122 64 H180" marker-end="url(#cols-arrow)"/>
  <text class="fig-note" x="151" y="56" text-anchor="middle">same steps</text>
  <text class="fig-note" x="62" y="104" text-anchor="middle">A x = e<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="238" y="104" text-anchor="middle">x = c<tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M8 116 H292"/>
  <text class="fig-text" x="8" y="136">2  check A c<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="226" y="160" text-anchor="end">1·0 − 1·5 − 2·(−3) =</text>
  <text class="fig-note" x="226" y="178" text-anchor="end">2·0 − 3·5 − 5·(−3) =</text>
  <text class="fig-note" x="226" y="196" text-anchor="end">−1·0 + 3·5 + 5·(−3) =</text>
  <rect class="cols-box" x="236" y="147" width="20" height="54" rx="3" pointer-events="none"/>
  <text class="fig-text" x="246" y="160" text-anchor="middle">1</text>
  <text class="fig-text" x="246" y="178" text-anchor="middle">0</text>
  <text class="fig-text" x="246" y="196" text-anchor="middle">0</text>
  <text class="fig-note" x="264" y="178">e<tspan dy="3">1</tspan></text>
</svg>
```

```html figure=fade
<svg viewBox="0 0 300 344" role="img" aria-label="Five panels for the 2 by 2 matrix 5 15, 15 55 beside the identity. Step 1: R2 minus 3 R1 gives 0 10, minus 3 1. Step 2: R1 divided by 5 gives 1 3, 0.2 0. Steps 3 and 4, R2 divided by 10 and R1 minus 3 R2, are left as empty boxes for the reader.">
  <style>.fade-box { fill: var(--surface); stroke: var(--accent); } .fade-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; } .fade-blank { fill: var(--bg); stroke: var(--muted); stroke-dasharray: 3 2; }</style>
  <text class="fig-text" x="8" y="18">start: A | I</text>
  <text class="fig-note" x="8" y="40">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="8" y="56">R<tspan dy="3">2</tspan></text>
  <circle class="fade-ring" cx="56" cy="36" r="8.5"/>
  <text class="fig-note" x="56" y="40" text-anchor="middle">5</text>
  <text class="fig-note" x="96" y="40" text-anchor="middle">15</text>
  <text class="fig-note" x="136" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="176" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="56" y="56" text-anchor="middle">15</text>
  <text class="fig-note" x="96" y="56" text-anchor="middle">55</text>
  <text class="fig-note" x="136" y="56" text-anchor="middle">0</text>
  <text class="fig-note" x="176" y="56" text-anchor="middle">1</text>
  <path class="fig-line" d="M41 27 h-3 V61 h3 M191 27 h3 V61 h-3"/>
  <path class="fig-line" d="M116 27 V61"/>
  <text class="fig-note" x="206" y="40">pivot 5</text>
  <path class="fig-line" d="M8 68 H292"/>
  <text class="fig-text" x="8" y="86">1  R<tspan dy="3">2</tspan><tspan dy="-3"> − 3</tspan>R<tspan dy="3">1</tspan></text>
  <rect class="fade-box" x="42" y="112" width="148" height="16" rx="3" pointer-events="none"/>
  <circle class="fade-ring" cx="56" cy="104" r="8.5"/>
  <text class="fig-note" x="56" y="108" text-anchor="middle">5</text>
  <text class="fig-note" x="96" y="108" text-anchor="middle">15</text>
  <text class="fig-note" x="136" y="108" text-anchor="middle">1</text>
  <text class="fig-note" x="176" y="108" text-anchor="middle">0</text>
  <text class="fig-text" x="56" y="124" text-anchor="middle">0</text>
  <text class="fig-text" x="96" y="124" text-anchor="middle">10</text>
  <text class="fig-text" x="136" y="124" text-anchor="middle">−3</text>
  <text class="fig-text" x="176" y="124" text-anchor="middle">1</text>
  <path class="fig-line" d="M41 95 h-3 V129 h3 M191 95 h3 V129 h-3"/>
  <path class="fig-line" d="M116 95 V129"/>
  <text class="fig-note" x="206" y="124">clears 15</text>
  <path class="fig-line" d="M8 136 H292"/>
  <text class="fig-text" x="8" y="154">2  R<tspan dy="3">1</tspan><tspan dy="-3"> ÷ 5</tspan></text>
  <rect class="fade-box" x="42" y="164" width="148" height="16" rx="3" pointer-events="none"/>
  <text class="fig-text" x="56" y="176" text-anchor="middle">1</text>
  <text class="fig-text" x="96" y="176" text-anchor="middle">3</text>
  <text class="fig-text" x="136" y="176" text-anchor="middle">0.2</text>
  <text class="fig-text" x="176" y="176" text-anchor="middle">0</text>
  <text class="fig-note" x="56" y="192" text-anchor="middle">0</text>
  <text class="fig-note" x="96" y="192" text-anchor="middle">10</text>
  <text class="fig-note" x="136" y="192" text-anchor="middle">−3</text>
  <text class="fig-note" x="176" y="192" text-anchor="middle">1</text>
  <path class="fig-line" d="M41 163 h-3 V197 h3 M191 163 h3 V197 h-3"/>
  <path class="fig-line" d="M116 163 V197"/>
  <text class="fig-note" x="206" y="176">pivot to 1</text>
  <path class="fig-line" d="M8 204 H292"/>
  <text class="fig-text" x="8" y="222">3  R<tspan dy="3">2</tspan><tspan dy="-3"> ÷ 10</tspan></text>
  <rect class="fade-box" x="42" y="248" width="148" height="16" rx="3" pointer-events="none"/>
  <text class="fig-note" x="56" y="244" text-anchor="middle">1</text>
  <text class="fig-note" x="96" y="244" text-anchor="middle">3</text>
  <text class="fig-note" x="136" y="244" text-anchor="middle">0.2</text>
  <text class="fig-note" x="176" y="244" text-anchor="middle">0</text>
  <rect class="fade-blank" x="44" y="249" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="84" y="249" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="124" y="249" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="164" y="249" width="24" height="14" rx="2"/>
  <path class="fig-line" d="M41 231 h-3 V265 h3 M191 231 h3 V265 h-3"/>
  <path class="fig-line" d="M116 231 V265"/>
  <text class="fig-note" x="206" y="260">pivot to 1</text>
  <path class="fig-line" d="M8 272 H292"/>
  <text class="fig-text" x="8" y="290">4  R<tspan dy="3">1</tspan><tspan dy="-3"> − 3</tspan>R<tspan dy="3">2</tspan></text>
  <rect class="fade-box" x="42" y="300" width="148" height="16" rx="3" pointer-events="none"/>
  <rect class="fade-blank" x="44" y="301" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="84" y="301" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="124" y="301" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="164" y="301" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="44" y="317" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="84" y="317" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="124" y="317" width="24" height="14" rx="2"/>
  <rect class="fade-blank" x="164" y="317" width="24" height="14" rx="2"/>
  <path class="fig-line" d="M41 299 h-3 V333 h3 M191 299 h3 V333 h-3"/>
  <path class="fig-line" d="M116 299 V333"/>
  <text class="fig-note" x="206" y="312">clears the 3</text>
</svg>
```
