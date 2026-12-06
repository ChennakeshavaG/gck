---
title: "[Draft] Writing a system as a matrix, and the three row operations"
date: 2026-10-25
description: "How a system of linear equations becomes the matrix equation AX = b and the augmented matrix, the three row operations that change a system without changing its solutions, and why elimination on rows is a fixed procedure that works for any number of unknowns."
---

Elimination by hand needs a choice at every step: which equations to combine, and how. Written as a matrix, a system can be solved by a fixed procedure on its rows, the same for two unknowns or fifty, so a computer can do it. The matrix also tells whether a system has no solution, one, or infinitely many ([post 07 of this week](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/)). Machine learning writes its data the same way: the closed form solution of linear regression puts the whole data set into one matrix $X$ and finds the parameters with matrix algebra ([The closed form solution: the best line from one formula](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/)). The systems themselves, and their three cases, are in [the previous post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/).

## From equations to AX = b

Take the pair of lines from the previous post, which cross at $(3, -\tfrac12)$:

$$
\begin{alignedat}{3}
x &{}-{}& 2y &{}={}& 4 \\
x &{}+{}& 2y &{}={}& 2
\end{alignedat}
$$

Each unknown sits in its own column, so reading down a column collects the numbers that multiply that unknown. Write the column for $x$ and the column for $y$ yourself, then check them against the figure.

```figure
cols
Step 1 reads the equations by column: the numbers that multiply x, then those that multiply y, then the right sides. Step 2 puts the two columns side by side as one table, the matrix A, with the unknowns in their own column X.
```

A **matrix** is a rectangle of numbers in rows and columns ([post 01 of this week](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/01-why-linear-algebra/) met it as a data set). The system is now one equation between matrices:

$$
AX = b
$$

$A$ is the **coefficient matrix**: its numbers are the coefficients, the numbers that multiply the unknowns. $X$ is the **variable matrix**, the unknowns written as a column. $b$ holds the right sides, also as a column. Each column of $A$ belongs to one unknown, and each row of $A$ is one equation.

## Matrix times a column: a refresher

"$A$ times $X$" must give back the left sides of the equations. The rule that does this is **row times column**: multiply each number of a row of $A$ by the matching entry of $X$, and add.

```figure
rowcol
Row 1 of A times the column X gives x − 2y, which must equal the first entry of b. Row 2 gives x + 2y, which must equal the second. The two equations come back.
```

$A$ needs as many columns as $X$ has entries. In code, a matrix is an array of rows:

```js
// A matrix is an array of rows; X is an array of numbers.
// Entry i of A times X is row i times the column X.
function times(A, X) {
  return A.map(row => row.reduce((sum, a, j) => sum + a * X[j], 0));
}

times([[1, -2], [1, 2]], [3, -0.5]); // [4, 2]: the right sides
```

The same rule multiplies two matrices. If $A$ has $m$ rows and $k$ columns, and $B$ has $k$ rows and $n$ columns, the product $C = AB$ has $m$ rows and $n$ columns, and its entry in row $i$ and column $j$ is row $i$ of $A$ times column $j$ of $B$:

$$
c_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \dots + a_{ik}b_{kj}
$$

$c_{ij}$, said "c i j", is the entry of $C$ in row $i$ and column $j$; the first index always counts rows. $BA$ need not exist when $AB$ does, and even for square matrices the two are usually different. Two facts are used later: $(AB)C = A(BC)$, and the identity matrix ([post 11 of this week](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/)), with 1 from top left to bottom right and 0 elsewhere, changes nothing. If $A$ has $m$ rows and $n$ columns, $I_m A = A I_n = A$, where $I_m$ is the identity with $m$ rows and columns.

Adding two matrices of the same size adds the entries in the same place. Multiplying a matrix by a number, a scalar ([post 03 of this week](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/)), multiplies every entry:

$$
\begin{bmatrix} 1 & -2 \\ 1 & 2 \end{bmatrix} + \begin{bmatrix} 0 & 1 \\ 3 & 1 \end{bmatrix} = \begin{bmatrix} 1 & -1 \\ 4 & 3 \end{bmatrix},
\qquad
3\begin{bmatrix} 1 & -2 \\ 1 & 2 \end{bmatrix} = \begin{bmatrix} 3 & -6 \\ 3 & 6 \end{bmatrix}
$$

Brackets multiply out as with numbers: $(A + B)C = AC + BC$, $A(C + D) = AC + AD$, $3(AB) = (3A)B = A(3B)$, $(2 + 3)A = 2A + 3A$ and $3(A + B) = 3A + 3B$.

## The general system: m equations, n unknowns

The furniture problem of the previous post has four equations, one for each resource, in three unknowns, the number of chair, table and cabinet kits. Its table of resources is already a coefficient matrix.

```figure
kitsmatrix
The table of what each kit uses, with the labels taken off, is the matrix A. Each row is one resource, so one equation; each column is one kind of kit, so one unknown. The stock column is b.
```

Any system works the same way. With $m$ equations in $n$ unknowns, equation number $i$ is

$$
a_{i1}x_1 + a_{i2}x_2 + \dots + a_{in}x_n = b_i
$$

where $a_{ij}$, said "a i j", is the number that multiplies unknown $x_j$ in equation $i$, and $b_i$ is that equation's right side. The numbers $a_{ij}$ fill a matrix with $m$ rows and $n$ columns:

$$
A = \begin{bmatrix}
a_{11} & a_{12} & \cdots & a_{1n} \\
a_{21} & a_{22} & \cdots & a_{2n} \\
\vdots & \vdots & & \vdots \\
a_{m1} & a_{m2} & \cdots & a_{mn}
\end{bmatrix}
$$

$$
X = \begin{bmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{bmatrix},
\qquad
b = \begin{bmatrix} b_1 \\ b_2 \\ \vdots \\ b_m \end{bmatrix}
$$

The number of rows is the number of equations, $m$; the number of columns is the number of unknowns, $n$. $A$ is an $m \times n$ matrix, said "m by n", rows first; the furniture matrix is $4 \times 3$. A column such as $X$ is an $n \times 1$ matrix and a row is a $1 \times n$ matrix, so column vectors (post 03 of this week) are matrices too.

A matrix with as many rows as columns ($m = n$) is **square**; one with $m \neq n$ is **rectangular**, like the furniture matrix.

All $m \times n$ matrices of real numbers together are written $\mathbb{R}^{m \times n}$, said "R m by n"; the furniture matrix is in $\mathbb{R}^{4 \times 3}$.

## The augmented matrix

Elimination changes the left and right sides of an equation together, so $b$ is kept next to $A$ as one more column, as the stock column sits in the furniture figure. That matrix is the **augmented matrix**, written $[A \mid b]$:

$$
[A \mid b] =
\left[\begin{array}{cc|c}
1 & -2 & 4 \\
1 & 2 & 2
\end{array}\right]
$$

The vertical line only marks where $A$ ends. Each row of $[A \mid b]$ is one whole equation, so an operation on an equation becomes an operation on a row.

## Elimination done on rows

The previous post solved this pair by combining the equations to remove $x$. On the augmented matrix, $R_1$ and $R_2$ name row 1 and row 2, and $R_2 \to R_2 - R_1$, said "R two becomes R two minus R one", replaces row 2 by row 2 minus row 1, entry by entry, and leaves row 1 as it is. The entry 1 in the top left is the **key element**, the number used to make the entry below it zero. Work out the new row 2 yourself, then check it against step 1 of the figure.

```figure
steps2
The same two steps on the picture, the equations and the rows; each line is labelled with its row. Step 1, R2 becomes R2 − R1, replaces the second line by y = −1/2, a new line through the same crossing point. Step 2, R2 becomes 1/2 R2, halves row 2.
```

Each row operation is an operation on equations, written with fewer symbols. After step 2 the system reads $x - 2y = 4$ and $2y = -1$. Working back up from the last equation gives the unknowns, which is called back substitution ([post 07 of this week](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/)):

$$
\begin{aligned}
2y = -1 &\;\Rightarrow\; y = -\tfrac12 \\
x = 4 + 2y &= 3
\end{aligned}
$$

As $AX = b$, the reduced system is

$$
\begin{bmatrix} 1 & -2 \\ 0 & 2 \end{bmatrix}
\begin{bmatrix} x \\ y \end{bmatrix}
=
\begin{bmatrix} 4 \\ -1 \end{bmatrix}
$$

and row times column gives back $x - 2y = 4$ and $0 \cdot x + 2y = -1$.

One question on step 2: halving row 2 changed its numbers. Why did it not change the solution?

> **Answers.**
>
> Halving both sides of $4y = -2$ gives $2y = -1$, which is true at exactly the same points: any $y$ that makes one true makes the other true. Both equations draw the same line, so the pair still crosses at the same point.

Each step followed a rule that does not depend on these numbers: use the key element to make the entries below it zero, then read the answer from the bottom up. A machine can run such a rule on a system of any size, so this way of solving is called algorithmic, and the procedure is **Gaussian elimination**. Every step must keep the solutions of the original system.

## The three row operations

Three operations on the rows of an augmented matrix are allowed. They are the **elementary row operations**:

1. **Swap two rows**, $R_i \leftrightarrow R_j$: row $i$ and row $j$ change places.
2. **Multiply a row by a number that is not zero**, $R_i \to \lambda R_i$ with $\lambda \neq 0$. $\lambda$, said "lambda", stands for that number. Dividing by 2 is multiplying by $\tfrac12$.
3. **Add a multiple of another row**, $R_i \to R_i + \lambda R_j$ with $j \neq i$: row $i$ changes and row $j$ stays.

The step $R_2 \to R_2 - R_1$ above was operation 3 with $\lambda = -1$, and halving row 2 was operation 2 with $\lambda = \tfrac12$. The figure applies each operation to the system with one solution from the previous post, whose answer is $(1, 1, 1)$.

```figure
ops
Each operation changes the highlighted rows and leaves the others alone. Under each one is the operation that undoes it.
```

Each operation can be undone by another of the same kind: swap the same rows back, multiply by $\tfrac{1}{\lambda}$, or subtract the multiple that was added. That is why the solutions stay the same. A point that solves the old system solves every new row, since each new row is made from old ones; and the old rows can be made back from the new ones, so the reverse holds too.

A step such as $R_3 \to 2R_3 + R_2$ is two operations in a row: multiply $R_3$ by 2, then add $R_2$. It is allowed because the number in front of $R_3$ is not zero.

### Why a row cannot be multiplied by zero

Multiplying a row by 0 turns it into a row of zeros, which says $0 = 0$. That row is true for every point, so the equation it stood for has been removed.

```figure
zero
Multiplying row 2 by 0 leaves the row 0 0 | 0. The second line is gone, and every point of the first line now counts as a solution.
```

The solutions grow from one point to a whole line, so the system has changed, and no number times 0 gives back the row $1 \;\; 2 \mid 2$ to undo it. Scaling a vector by 0 is allowed ([post 03 of this week](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/)), because it makes a new vector; scaling a row by 0 throws an equation away.

## Elimination on a 3 × 3 matrix

With three unknowns the plan is the same, one column at a time: the key element of each column clears the entries below it with operation 3, and the next column takes its key element from the next row down.

```figure
gen3
A general 3 × 3 matrix in two steps. Step 1 uses a11 to clear the first column below it; the other entries of rows 2 and 3 change, shown with a dash. Step 2 uses the new a22 to clear the entry below it.
```

For row 2 the multiple is $a_{21} / a_{11}$, so $R_2 \to R_2 - \tfrac{a_{21}}{a_{11}} R_1$ makes the first entry $a_{21} - a_{21} = 0$. This needs a key element that is not zero; when it is zero, a swap with a lower row that has a non-zero entry in that column fixes it.

A square matrix has a **diagonal**, the entries $a_{11}, a_{22}, a_{33}$ from top left to bottom right. The entries above it are the **upper triangular** entries and those below it the **lower triangular** entries.

```figure
parts
The three parts of a 3 × 3 matrix. Elimination makes every lower triangular entry zero.
```

The result, with zeros below a staircase of non-zero entries, is an **echelon form**. A rectangular matrix can be brought to a staircase shape too; the exact rules, for any matrix, are in [the next post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/).

As code, the procedure is a loop over the columns, its lines named like the panels:

```js
// Gaussian elimination, the forward part: zeros below a staircase.
// M is the augmented matrix [A | b], an array of rows, any size.
function eliminate(M) {
  const cols = M[0].length - 1;  // columns of A; the last one is b
  const tiny = 1e-9;             // decimals leave tiny leftovers: treat as 0
  let top = 0;                   // the row that gets the next key element
  for (let col = 0; col < cols && top < M.length; col++) {
    // Pick the key element: if it is 0, swap in a row from below.
    const k = M.findIndex((row, r) => r >= top && Math.abs(row[col]) > tiny);
    if (k === -1) continue;      // none in this column: next column, same row
    [M[top], M[k]] = [M[k], M[top]];           // operation 1: swap
    // Clear below it: R_r -> R_r - (M[r][col] / key) R_top.
    for (let r = top + 1; r < M.length; r++) {
      const m = M[r][col] / M[top][col];
      M[r] = M[r].map((v, j) => {
        const w = v - m * M[top][j];           // operation 3
        return Math.abs(w) < tiny ? 0 : w;
      });
    }
    top++;                       // the next key element is one row lower
  }
  return M;
}

eliminate([[1, -2, 4], [1, 2, 2]]); // [[1, -2, 4], [0, 4, -2]]: step 1
```

### Your turn: the furniture kits

The first three furniture equations, solved by hand in the previous post, give 2 chair kits, 3 table kits and 1 cabinet kit. On the augmented matrix the first step is done below.

```figure
kitsfirst
Step 1 uses the key element 1 in row 1 to clear the first column: R2 becomes R2 − 2R1 and R3 becomes R3 − R1. Row 1 does not change.
```

Finish the elimination: make the entry $-1$ in row 3, column 2, zero, then find $x_3$, $x_2$ and $x_1$ by back substitution. There are two ways to do it; one of them avoids fractions.

> **Answers.**
>
> With fractions: $R_3 \to R_3 - \tfrac13 R_2$ gives the row $0 \;\; 0 \;\; \tfrac43 \mid \tfrac43$, so $x_3 = 1$. Without fractions: first swap, $R_2 \leftrightarrow R_3$, so the key element is $-1$; then $R_3 \to R_3 - 3R_2$ gives $0 \;\; 0 \;\; {-4} \mid {-4}$, and again $x_3 = 1$. Back substitution on the swap route: $-x_2 + x_3 = -2$ gives $x_2 = 3$ (with fractions, $-3x_2 - x_3 = -10$ gives the same $x_2 = 3$), and $x_1 + 2x_2 + x_3 = 9$ gives $x_1 = 2$.

## Two rules used later: the transpose and the inverse of a product

The **transpose** $A^T$ of a matrix writes its rows as columns: the entry in row $i$ and column $j$ of $A$ is the entry in row $j$ and column $i$ of $A^T$. The Machine Learning subject met it in [The closed form solution, derived in full](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/11-the-closed-form-derived-in-full/).

```figure
transpose
Row 1 of A becomes column 1 of its transpose, and row 2 becomes column 2. A 2 × 3 matrix has a 3 × 2 transpose.
```

The transpose of a product is the product of the transposes in the reverse order:

$$
\begin{aligned}
(AB)^T &= B^T A^T \\
(ABC)^T &= C^T B^T A^T
\end{aligned}
$$

The sizes show why the order turns round. If $A$ is $m \times k$ and $B$ is $k \times n$, then $(AB)^T$ is $n \times m$, and so is $B^T A^T$, an $n \times k$ matrix times a $k \times m$ one; $A^T B^T$ exists only if $m = n$. The proof looks at one entry. Entry $(j, i)$ of $(AB)^T$ is entry $(i, j)$ of $AB$: row $i$ of $A$ times column $j$ of $B$. That row is column $i$ of $A^T$, and that column is row $j$ of $B^T$, so the same sum is row $j$ of $B^T$ times column $i$ of $A^T$, which is entry $(j, i)$ of $B^T A^T$. A check with numbers:

$$
\begin{aligned}
A &= \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}, \quad
B = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix} \\[4pt]
AB &= \begin{bmatrix} 7 & 2 \\ 3 & 1 \end{bmatrix}, \quad
(AB)^T = \begin{bmatrix} 7 & 3 \\ 2 & 1 \end{bmatrix} \\[4pt]
B^T A^T &= \begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}
\begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}
= \begin{bmatrix} 7 & 3 \\ 2 & 1 \end{bmatrix}
\end{aligned}
$$

In the other order, $A^T B^T$ is $\begin{bmatrix} 1 & 3 \\ 2 & 7 \end{bmatrix}$, which is not $(AB)^T$. A few more rules of the transpose are short: $(A^T)^T = A$, $(A + B)^T = A^T + B^T$, and $(\lambda A)^T = \lambda A^T$ for a number $\lambda$.

The **inverse** $A^{-1}$ of a square matrix $A$ is the matrix that undoes it: $AA^{-1} = A^{-1}A = I$. Not every square matrix has one; when it exists and how to find it are in [the post on the Gauss-Jordan method](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/). The inverse of a product also reverses the order:

$$
(AB)^{-1} = B^{-1} A^{-1}
$$

Multiplying out shows it:

$$
\begin{aligned}
(AB)(B^{-1}A^{-1}) &= A(BB^{-1})A^{-1} \\
&= AIA^{-1} = AA^{-1} = I
\end{aligned}
$$

The middle pair cancels first, so the inverse of the matrix that was applied last comes first. A sum has no such rule: $(A + B)^{-1}$ is in general not $A^{-1} + B^{-1}$.

The transpose and the inverse both appear in the formula for the best parameters of linear regression, $(X^T X)^{-1} X^T y$, where $X$ is the data matrix, and the transpose rule is used to derive it ([The closed form solution, derived in full](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/11-the-closed-form-derived-in-full/)). The inverse rule does not split $(X^T X)^{-1}$, because $X$ is not square and has no inverse of its own.

## Symbols

| Symbol | Said | Means |
| --- | --- | --- |
| $A$, $X$, $b$ | "A", "X", "b" | coefficients, unknowns, right sides |
| $AX = b$ | "A X equals b" | the system as one equation |
| $a_{ij}$, $c_{ij}$ | "a i j", "c i j" | the entry in row $i$, column $j$ |
| $m \times n$ | "m by n" | $m$ rows, $n$ columns |
| $\mathbb{R}^{m \times n}$ | "R m by n" | all $m \times n$ matrices of real numbers |
| $[A \mid b]$ | "A augmented with b" | $A$ with $b$ as one more column |
| $R_i$ | "R i" | row $i$ |
| $R_i \to \dots$ | "R i becomes" | row $i$ is replaced |
| $R_i \leftrightarrow R_j$ | "swap R i and R j" | rows $i$ and $j$ change places |
| $\lambda$ | "lambda" | a number that multiplies a row |
| $I$, $I_m$ | "I", "I m" | the identity matrix, with $m$ rows |
| $A^T$ | "A transpose" | rows of $A$ written as columns |
| $A^{-1}$ | "A inverse" | the matrix that undoes $A$ |

## What to remember

- A system of $m$ equations in $n$ unknowns is $AX = b$: $A$ is $m \times n$, each row is an equation and each column belongs to one unknown.
- $A$ times $X$ is row times column, which gives back the left sides of the equations.
- The augmented matrix $[A \mid b]$ holds each whole equation as one row, so an operation on an equation is an operation on a row.
- There are three elementary row operations: swap two rows, multiply a row by a number that is not zero, add a multiple of another row.
- Each one can be undone, so it never changes the solutions. Multiplying a row by 0 removes an equation and is not allowed.
- Gaussian elimination clears the entries below the diagonal one column at a time, using each key element in turn, and reaches an echelon form; back substitution then gives the unknowns.
- The transpose and the inverse of a product reverse the order: $(AB)^T = B^T A^T$ and $(AB)^{-1} = B^{-1} A^{-1}$.

## Test yourself

1. Write this system as $AX = b$ and as an augmented matrix, and give the size of $A$: $2x_1 + 3x_2 + 5x_3 = 1$, $4x_1 - 2x_2 - 7x_3 = 8$, $9x_1 + 5x_2 - 3x_3 = 2$.
2. Which of these are elementary row operations, or a few of them in a row? (a) $R_3 \to R_3 - 4R_1$. (b) $R_2 \to 0 \cdot R_2$. (c) $R_1 \to 3R_1 - R_2$. (d) $R_2 \to R_2 + R_2$.
3. Find the error: "$R_2 \to R_2 - R_1$ on the rows $1 \;\; {-2} \mid 4$ and $1 \;\; 2 \mid 2$ gives the rows $0 \;\; 4 \mid {-2}$ and $0 \;\; 4 \mid {-2}$."
4. Solve $x_1 + x_2 = 3$, $2x_1 + 3x_2 = 8$ on the augmented matrix: one row operation, then back substitution.
5. $A$ is $2 \times 3$ and $B$ is $3 \times 4$. What are the sizes of $AB$, $(AB)^T$ and $B^T A^T$? Does $A^T B^T$ exist?
6. From the previous post: three equations in three unknowns. After elimination the last row of the augmented matrix is $0 \;\; 0 \;\; 0 \mid 0$. Does the system have no solution?

> **Answers.**
>
> 1. $[A \mid b]$ has rows $2, 3, 5 \mid 1$; $4, -2, -7 \mid 8$; $9, 5, -3 \mid 2$, and $A$, the part left of the bar, is $3 \times 3$. $X$ is the column $x_1, x_2, x_3$ and $b$ the column $1, 8, 2$.
> 2. (a) Yes, operation 3 with $\lambda = -4$. (b) No: it removes equation 2. (c) Yes, two in a row: multiply $R_1$ by 3 (not zero), then add $-1$ times $R_2$. (d) Operation 3 needs another row, but the result is $2R_2$, which operation 2 allows.
> 3. Only row 2 changes. Row 1 stays $1 \;\; {-2} \mid 4$, so the result is $1 \;\; {-2} \mid 4$ and $0 \;\; 4 \mid {-2}$. Changing both rows would throw away the first equation.
> 4. $R_2 \to R_2 - 2R_1$ turns $2 \;\; 3 \mid 8$ into $0 \;\; 1 \mid 2$, so $x_2 = 2$, and $x_1 + 2 = 3$ gives $x_1 = 1$.
> 5. $AB$ is $2 \times 4$, $(AB)^T$ is $4 \times 2$, and $B^T A^T$ is $(4 \times 3)(3 \times 2) = 4 \times 2$, as it must be. $A^T B^T$ would be $(3 \times 2)(4 \times 3)$: 2 columns against 4 rows, so it does not exist.
> 6. Not because of this row. It says $0 = 0$, which is always true: one equation added nothing new. Only a row $0 \;\; 0 \;\; 0 \mid c$ with $c$ not zero means no solution; whether there are solutions depends on the other rows.

## Figures

```html figure=cols
<svg viewBox="0 0 300 236" role="img" aria-label="Two steps. Step 1: the equations x minus 2y equals 4 and x plus 2y equals 2 are read by column, giving the column 1, 1 times x, plus the column minus 2, 2 times y, equals the column 4, 2. The column of numbers that multiply x is highlighted. Step 2: the two columns side by side form the matrix A with rows 1, minus 2 and 1, 2, times the column X of x and y, equals the column b of 4 and 2.">
  <style>.cols-hi { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="cols-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">1  by column</text>
  <rect class="cols-hi" x="72" y="27" width="22" height="36" rx="4" pointer-events="none"/>
  <text class="fig-text" x="83" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="104" y="40" text-anchor="middle">x</text>
  <text class="fig-note" x="124" y="40" text-anchor="middle">−</text>
  <text class="fig-note" x="152" y="40" text-anchor="middle">2</text>
  <text class="fig-note" x="174" y="40" text-anchor="middle">y</text>
  <text class="fig-note" x="192" y="40" text-anchor="middle">=</text>
  <text class="fig-note" x="216" y="40" text-anchor="middle">4</text>
  <text class="fig-text" x="83" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="104" y="56" text-anchor="middle">x</text>
  <text class="fig-note" x="124" y="56" text-anchor="middle">+</text>
  <text class="fig-note" x="152" y="56" text-anchor="middle">2</text>
  <text class="fig-note" x="174" y="56" text-anchor="middle">y</text>
  <text class="fig-note" x="192" y="56" text-anchor="middle">=</text>
  <text class="fig-note" x="216" y="56" text-anchor="middle">2</text>
  <text class="fig-note" x="8" y="40">eq 1</text>
  <text class="fig-note" x="8" y="56">eq 2</text>
  <path class="fig-line" d="M83 66 V80" marker-end="url(#cols-arrow)"/>
  <path class="fig-line" d="M152 66 V80" marker-end="url(#cols-arrow)"/>
  <path class="fig-line" d="M216 66 V80" marker-end="url(#cols-arrow)"/>
  <rect class="cols-hi" x="72" y="89" width="22" height="36" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M77 87 H72 V125 H77 M89 87 H94 V125 H89"/>
  <text class="fig-text" x="83" y="102" text-anchor="middle">1</text>
  <text class="fig-text" x="83" y="118" text-anchor="middle">1</text>
  <text class="fig-text" x="104" y="110" text-anchor="middle">x</text>
  <text class="fig-note" x="124" y="110" text-anchor="middle">+</text>
  <path class="fig-line" d="M143 87 H138 V125 H143 M161 87 H166 V125 H161"/>
  <text class="fig-note" x="152" y="102" text-anchor="middle">−2</text>
  <text class="fig-note" x="152" y="118" text-anchor="middle">2</text>
  <text class="fig-note" x="174" y="110" text-anchor="middle">y</text>
  <text class="fig-note" x="192" y="110" text-anchor="middle">=</text>
  <path class="fig-line" d="M210 87 H205 V125 H210 M222 87 H227 V125 H222"/>
  <text class="fig-note" x="216" y="102" text-anchor="middle">4</text>
  <text class="fig-note" x="216" y="118" text-anchor="middle">2</text>
  <text class="fig-note" x="8" y="110">by column</text>
  <path class="fig-line" d="M8 140 H292"/>
  <text class="fig-text" x="8" y="160">2  side by side</text>
  <rect class="cols-hi" x="72" y="171" width="22" height="36" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M76 169 H71 V207 H76 M119 169 H124 V207 H119"/>
  <text class="fig-text" x="83" y="184" text-anchor="middle">1</text>
  <text class="fig-text" x="112" y="184" text-anchor="middle">−2</text>
  <text class="fig-text" x="83" y="200" text-anchor="middle">1</text>
  <text class="fig-text" x="112" y="200" text-anchor="middle">2</text>
  <path class="fig-line" d="M146 169 H141 V207 H146 M158 169 H163 V207 H158"/>
  <text class="fig-text" x="152" y="184" text-anchor="middle">x</text>
  <text class="fig-text" x="152" y="200" text-anchor="middle">y</text>
  <text class="fig-note" x="176" y="192" text-anchor="middle">=</text>
  <path class="fig-line" d="M198 169 H193 V207 H198 M210 169 H215 V207 H210"/>
  <text class="fig-text" x="204" y="184" text-anchor="middle">4</text>
  <text class="fig-text" x="204" y="200" text-anchor="middle">2</text>
  <text class="fig-text" x="98" y="226" text-anchor="middle">A</text>
  <text class="fig-text" x="152" y="226" text-anchor="middle">X</text>
  <text class="fig-text" x="204" y="226" text-anchor="middle">b</text>
</svg>
```

```html figure=rowcol
<svg viewBox="0 0 300 158" role="img" aria-label="Two panels. Panel 1: row 1 of the matrix, 1 and minus 2, times the column x, y gives 1 times x plus minus 2 times y, which is x minus 2y, and it must equal the first entry of b, 4. Panel 2: row 2, 1 and 2, gives x plus 2y, which must equal 2. The row used and the matching entry of b are highlighted.">
  <style>.rowcol-hi { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">1  row 1 times X</text>
  <rect class="rowcol-hi" x="12" y="31" width="62" height="18" rx="4" pointer-events="none"/>
  <rect class="rowcol-hi" x="138" y="31" width="22" height="18" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M21 29 H16 V69 H21 M65 29 H70 V69 H65"/>
  <text class="fig-text" x="28" y="44" text-anchor="middle">1</text>
  <text class="fig-text" x="58" y="44" text-anchor="middle">−2</text>
  <text class="fig-note" x="28" y="62" text-anchor="middle">1</text>
  <text class="fig-note" x="58" y="62" text-anchor="middle">2</text>
  <path class="fig-line" d="M94 29 H89 V69 H94 M106 29 H111 V69 H106"/>
  <text class="fig-text" x="100" y="44" text-anchor="middle">x</text>
  <text class="fig-text" x="100" y="62" text-anchor="middle">y</text>
  <text class="fig-note" x="124" y="53" text-anchor="middle">=</text>
  <path class="fig-line" d="M143 29 H138 V69 H143 M155 29 H160 V69 H155"/>
  <text class="fig-text" x="149" y="44" text-anchor="middle">4</text>
  <text class="fig-note" x="149" y="62" text-anchor="middle">2</text>
  <text class="fig-note" x="176" y="44">1·x + (−2)·y</text>
  <text class="fig-text" x="176" y="62">= x − 2y = 4</text>
  <path class="fig-line" d="M8 82 H292"/>
  <text class="fig-text" x="8" y="104">2  row 2 times X</text>
  <rect class="rowcol-hi" x="12" y="137" width="62" height="18" rx="4" pointer-events="none"/>
  <rect class="rowcol-hi" x="138" y="137" width="22" height="18" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M21 117 H16 V157 H21 M65 117 H70 V157 H65"/>
  <text class="fig-note" x="28" y="132" text-anchor="middle">1</text>
  <text class="fig-note" x="58" y="132" text-anchor="middle">−2</text>
  <text class="fig-text" x="28" y="150" text-anchor="middle">1</text>
  <text class="fig-text" x="58" y="150" text-anchor="middle">2</text>
  <path class="fig-line" d="M94 117 H89 V157 H94 M106 117 H111 V157 H106"/>
  <text class="fig-text" x="100" y="132" text-anchor="middle">x</text>
  <text class="fig-text" x="100" y="150" text-anchor="middle">y</text>
  <text class="fig-note" x="124" y="141" text-anchor="middle">=</text>
  <path class="fig-line" d="M143 117 H138 V157 H143 M155 117 H160 V157 H155"/>
  <text class="fig-note" x="149" y="132" text-anchor="middle">4</text>
  <text class="fig-text" x="149" y="150" text-anchor="middle">2</text>
  <text class="fig-note" x="176" y="132">1·x + 2·y</text>
  <text class="fig-text" x="176" y="150">= x + 2y = 2</text>
</svg>
```

```html figure=kitsmatrix
<svg viewBox="0 0 300 176" role="img" aria-label="The furniture table as an augmented matrix. Rows wood, labour, machine time and shipping; columns chair, table and cabinet, then stock. The coefficient part, rows 1 2 1, 2 1 1, 1 1 2 and 3 1 2, is highlighted and labelled A, 4 by 3. The stock column 9, 8, 7, 11 is labelled b. Four rows are four equations, m equals 4; three columns are three unknowns, n equals 3.">
  <style>.kitsmatrix-hi { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="116" y="18" text-anchor="middle">chair</text>
  <text class="fig-note" x="164" y="18" text-anchor="middle">table</text>
  <text class="fig-note" x="212" y="18" text-anchor="middle">cabinet</text>
  <text class="fig-note" x="260" y="18" text-anchor="middle">stock</text>
  <rect class="kitsmatrix-hi" x="100" y="33" width="128" height="76" rx="4" pointer-events="none"/>
  <text class="fig-note" x="8" y="48">wood</text>
  <text class="fig-note" x="8" y="66">labour</text>
  <text class="fig-note" x="8" y="84">machine</text>
  <text class="fig-note" x="8" y="102">shipping</text>
  <path class="fig-line" d="M101 33 H96 V109 H101 M271 33 H276 V109 H271"/>
  <path class="fig-line" d="M236 35 V107"/>
  <text class="fig-text" x="116" y="48" text-anchor="middle">1</text>
  <text class="fig-text" x="164" y="48" text-anchor="middle">2</text>
  <text class="fig-text" x="212" y="48" text-anchor="middle">1</text>
  <text class="fig-text" x="260" y="48" text-anchor="middle">9</text>
  <text class="fig-text" x="116" y="66" text-anchor="middle">2</text>
  <text class="fig-text" x="164" y="66" text-anchor="middle">1</text>
  <text class="fig-text" x="212" y="66" text-anchor="middle">1</text>
  <text class="fig-text" x="260" y="66" text-anchor="middle">8</text>
  <text class="fig-text" x="116" y="84" text-anchor="middle">1</text>
  <text class="fig-text" x="164" y="84" text-anchor="middle">1</text>
  <text class="fig-text" x="212" y="84" text-anchor="middle">2</text>
  <text class="fig-text" x="260" y="84" text-anchor="middle">7</text>
  <text class="fig-text" x="116" y="102" text-anchor="middle">3</text>
  <text class="fig-text" x="164" y="102" text-anchor="middle">1</text>
  <text class="fig-text" x="212" y="102" text-anchor="middle">2</text>
  <text class="fig-text" x="260" y="102" text-anchor="middle">11</text>
  <text class="fig-text" x="164" y="128" text-anchor="middle">A, 4 × 3</text>
  <text class="fig-text" x="260" y="128" text-anchor="middle">b</text>
  <text class="fig-note" x="8" y="152">4 rows: equations, m = 4</text>
  <text class="fig-note" x="8" y="168">3 columns: unknowns, n = 3</text>
</svg>
```

```html figure=steps2
<svg viewBox="0 0 300 334" role="img" aria-label="The pair x minus 2y equals 4, x plus 2y equals 2 in three panels, each showing the lines, labelled R1 and R2 by their rows, the equations and the augmented matrix. Start: two lines crossing at (3, minus one half); rows 1, minus 2, 4 and 1, 2, 2. Step 1, R2 becomes R2 minus R1: row 2 becomes 0, 4, minus 2, the equation 4y equals minus 2, a horizontal line through the same crossing point. Step 2, R2 becomes one half R2: row 2 becomes 0, 2, minus 1, the equation 2y equals minus 1, and the line does not move.">
  <style>.steps2-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .steps2-b { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .steps2-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .steps2-hi { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="52" y="14" text-anchor="middle">picture</text>
  <text class="fig-note" x="148" y="14" text-anchor="middle">equations</text>
  <text class="fig-note" x="246" y="14" text-anchor="middle">rows</text>
  <path class="fig-line" d="M12 66 H92 M25.3 26 V106"/>
  <path class="steps2-a" d="M12 99.3 L92 59.3"/>
  <path class="steps2-b" d="M12 46 L92 86"/>
  <circle class="steps2-pt" cx="65.3" cy="72.7" r="3.5"/>
  <text class="fig-note" x="72" y="54">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="72" y="97">R<tspan dy="3">2</tspan></text>
  <text class="fig-note"><tspan x="124" y="62" text-anchor="end">x</tspan><tspan x="134" y="62" text-anchor="middle">−</tspan><tspan x="160" y="62" text-anchor="end">2y</tspan><tspan x="170" y="62" text-anchor="middle">=</tspan><tspan x="178" y="62">4</tspan><tspan x="124" y="82" text-anchor="end">x</tspan><tspan x="134" y="82" text-anchor="middle">+</tspan><tspan x="160" y="82" text-anchor="end">2y</tspan><tspan x="170" y="82" text-anchor="middle">=</tspan><tspan x="178" y="82">2</tspan></text>
  <path class="fig-line" d="M213 47 H208 V89 H213 M281 47 H286 V89 H281"/>
  <path class="fig-line" d="M258 49 V87"/>
  <text class="fig-note" x="220" y="62" text-anchor="middle">1</text>
  <text class="fig-note" x="244" y="62" text-anchor="middle">−2</text>
  <text class="fig-note" x="274" y="62" text-anchor="middle">4</text>
  <text class="fig-note" x="220" y="82" text-anchor="middle">1</text>
  <text class="fig-note" x="244" y="82" text-anchor="middle">2</text>
  <text class="fig-note" x="274" y="82" text-anchor="middle">2</text>
  <path class="fig-line" d="M12 178 H92 M25.3 138 V218"/>
  <path class="steps2-a" d="M12 211.3 L92 171.3"/>
  <path class="steps2-b" d="M12 184.7 L92 184.7"/>
  <circle class="steps2-pt" cx="65.3" cy="184.7" r="3.5"/>
  <text class="fig-note" x="72" y="166">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="72" y="199">R<tspan dy="3">2</tspan></text>
  <rect class="steps2-hi" x="102" y="181" width="92" height="20" rx="4" pointer-events="none"/>
  <rect class="steps2-hi" x="204" y="181" width="88" height="20" rx="4" pointer-events="none"/>
  <text class="fig-note"><tspan x="124" y="174" text-anchor="end">x</tspan><tspan x="134" y="174" text-anchor="middle">−</tspan><tspan x="160" y="174" text-anchor="end">2y</tspan><tspan x="170" y="174" text-anchor="middle">=</tspan><tspan x="178" y="174">4</tspan><tspan class="fig-text" x="160" y="194" text-anchor="end">4y</tspan><tspan class="fig-text" x="170" y="194" text-anchor="middle">=</tspan><tspan class="fig-text" x="178" y="194">−2</tspan></text>
  <path class="fig-line" d="M213 159 H208 V201 H213 M281 159 H286 V201 H281"/>
  <path class="fig-line" d="M258 161 V199"/>
  <text class="fig-note" x="220" y="174" text-anchor="middle">1</text>
  <text class="fig-note" x="244" y="174" text-anchor="middle">−2</text>
  <text class="fig-note" x="274" y="174" text-anchor="middle">4</text>
  <text class="fig-text" x="220" y="194" text-anchor="middle">0</text>
  <text class="fig-text" x="244" y="194" text-anchor="middle">4</text>
  <text class="fig-text" x="274" y="194" text-anchor="middle">−2</text>
  <path class="fig-line" d="M12 290 H92 M25.3 250 V330"/>
  <path class="steps2-a" d="M12 323.3 L92 283.3"/>
  <path class="steps2-b" d="M12 296.7 L92 296.7"/>
  <circle class="steps2-pt" cx="65.3" cy="296.7" r="3.5"/>
  <text class="fig-note" x="72" y="278">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="72" y="311">R<tspan dy="3">2</tspan></text>
  <rect class="steps2-hi" x="102" y="293" width="92" height="20" rx="4" pointer-events="none"/>
  <rect class="steps2-hi" x="204" y="293" width="88" height="20" rx="4" pointer-events="none"/>
  <text class="fig-note"><tspan x="124" y="286" text-anchor="end">x</tspan><tspan x="134" y="286" text-anchor="middle">−</tspan><tspan x="160" y="286" text-anchor="end">2y</tspan><tspan x="170" y="286" text-anchor="middle">=</tspan><tspan x="178" y="286">4</tspan><tspan class="fig-text" x="160" y="306" text-anchor="end">2y</tspan><tspan class="fig-text" x="170" y="306" text-anchor="middle">=</tspan><tspan class="fig-text" x="178" y="306">−1</tspan></text>
  <path class="fig-line" d="M213 271 H208 V313 H213 M281 271 H286 V313 H281"/>
  <path class="fig-line" d="M258 273 V311"/>
  <text class="fig-note" x="220" y="286" text-anchor="middle">1</text>
  <text class="fig-note" x="244" y="286" text-anchor="middle">−2</text>
  <text class="fig-note" x="274" y="286" text-anchor="middle">4</text>
  <text class="fig-text" x="220" y="306" text-anchor="middle">0</text>
  <text class="fig-text" x="244" y="306" text-anchor="middle">2</text>
  <text class="fig-text" x="274" y="306" text-anchor="middle">−1</text>
  <path class="fig-line" d="M8 110 H292"/>
  <text class="fig-text" x="150" y="127" text-anchor="middle">1  R<tspan dy="3">2</tspan><tspan dy="-3"> minus R</tspan><tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M8 222 H292"/>
  <text class="fig-text" x="150" y="239" text-anchor="middle">2  R<tspan dy="3">2</tspan><tspan dy="-3"> times 1/2</tspan></text>
</svg>
```

```html figure=ops
<svg viewBox="0 0 300 302" role="img" aria-label="Three row operations on the augmented matrix with rows 1 1 1 3, 1 minus 1 2 2, and 0 1 1 2. One: swapping R1 and R3 exchanges the first and last rows; undo by swapping them back. Two: R2 becomes 2 R2 turns row 2 into 2 minus 2 4 4; undo by halving it. Three: R2 becomes R2 minus R1 turns row 2 into 0 minus 2 1 minus 1; undo by adding R1 back. The changed rows are highlighted.">
  <style>.ops-hi { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="ops-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">1  swap R<tspan dy="3">1</tspan><tspan dy="-3">, R</tspan><tspan dy="3">3</tspan></text>
  <rect class="ops-hi" x="178" y="26" width="104" height="16" rx="4" pointer-events="none"/>
  <rect class="ops-hi" x="178" y="58" width="104" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M19 23 H14 V77 H19 M109 23 H114 V77 H109"/>
  <path class="fig-line" d="M88 25 V75"/>
  <text class="fig-note" x="26" y="38" text-anchor="middle">1</text>
  <text class="fig-note" x="50" y="38" text-anchor="middle">1</text>
  <text class="fig-note" x="74" y="38" text-anchor="middle">1</text>
  <text class="fig-note" x="102" y="38" text-anchor="middle">3</text>
  <text class="fig-note" x="26" y="54" text-anchor="middle">1</text>
  <text class="fig-note" x="50" y="54" text-anchor="middle">−1</text>
  <text class="fig-note" x="74" y="54" text-anchor="middle">2</text>
  <text class="fig-note" x="102" y="54" text-anchor="middle">2</text>
  <text class="fig-note" x="26" y="70" text-anchor="middle">0</text>
  <text class="fig-note" x="50" y="70" text-anchor="middle">1</text>
  <text class="fig-note" x="74" y="70" text-anchor="middle">1</text>
  <text class="fig-note" x="102" y="70" text-anchor="middle">2</text>
  <path class="fig-line" d="M128 50 H160" marker-end="url(#ops-arrow)"/>
  <path class="fig-line" d="M183 23 H178 V77 H183 M273 23 H278 V77 H273"/>
  <path class="fig-line" d="M252 25 V75"/>
  <text class="fig-text" x="190" y="38" text-anchor="middle">0</text>
  <text class="fig-text" x="214" y="38" text-anchor="middle">1</text>
  <text class="fig-text" x="238" y="38" text-anchor="middle">1</text>
  <text class="fig-text" x="266" y="38" text-anchor="middle">2</text>
  <text class="fig-note" x="190" y="54" text-anchor="middle">1</text>
  <text class="fig-note" x="214" y="54" text-anchor="middle">−1</text>
  <text class="fig-note" x="238" y="54" text-anchor="middle">2</text>
  <text class="fig-note" x="266" y="54" text-anchor="middle">2</text>
  <text class="fig-text" x="190" y="70" text-anchor="middle">1</text>
  <text class="fig-text" x="214" y="70" text-anchor="middle">1</text>
  <text class="fig-text" x="238" y="70" text-anchor="middle">1</text>
  <text class="fig-text" x="266" y="70" text-anchor="middle">3</text>
  <text class="fig-note" x="8" y="92">undo: swap them back</text>
  <path class="fig-line" d="M8 100 H292"/>
  <text class="fig-text" x="8" y="118">2  R<tspan dy="3">2</tspan><tspan dy="-3"> times 2</tspan></text>
  <rect class="ops-hi" x="178" y="144" width="104" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M19 125 H14 V179 H19 M109 125 H114 V179 H109"/>
  <path class="fig-line" d="M88 127 V177"/>
  <text class="fig-note" x="26" y="140" text-anchor="middle">1</text>
  <text class="fig-note" x="50" y="140" text-anchor="middle">1</text>
  <text class="fig-note" x="74" y="140" text-anchor="middle">1</text>
  <text class="fig-note" x="102" y="140" text-anchor="middle">3</text>
  <text class="fig-note" x="26" y="156" text-anchor="middle">1</text>
  <text class="fig-note" x="50" y="156" text-anchor="middle">−1</text>
  <text class="fig-note" x="74" y="156" text-anchor="middle">2</text>
  <text class="fig-note" x="102" y="156" text-anchor="middle">2</text>
  <text class="fig-note" x="26" y="172" text-anchor="middle">0</text>
  <text class="fig-note" x="50" y="172" text-anchor="middle">1</text>
  <text class="fig-note" x="74" y="172" text-anchor="middle">1</text>
  <text class="fig-note" x="102" y="172" text-anchor="middle">2</text>
  <path class="fig-line" d="M128 152 H160" marker-end="url(#ops-arrow)"/>
  <path class="fig-line" d="M183 125 H178 V179 H183 M273 125 H278 V179 H273"/>
  <path class="fig-line" d="M252 127 V177"/>
  <text class="fig-note" x="190" y="140" text-anchor="middle">1</text>
  <text class="fig-note" x="214" y="140" text-anchor="middle">1</text>
  <text class="fig-note" x="238" y="140" text-anchor="middle">1</text>
  <text class="fig-note" x="266" y="140" text-anchor="middle">3</text>
  <text class="fig-text" x="190" y="156" text-anchor="middle">2</text>
  <text class="fig-text" x="214" y="156" text-anchor="middle">−2</text>
  <text class="fig-text" x="238" y="156" text-anchor="middle">4</text>
  <text class="fig-text" x="266" y="156" text-anchor="middle">4</text>
  <text class="fig-note" x="190" y="172" text-anchor="middle">0</text>
  <text class="fig-note" x="214" y="172" text-anchor="middle">1</text>
  <text class="fig-note" x="238" y="172" text-anchor="middle">1</text>
  <text class="fig-note" x="266" y="172" text-anchor="middle">2</text>
  <text class="fig-note" x="8" y="194">undo: R<tspan dy="3">2</tspan><tspan dy="-3"> times 1/2</tspan></text>
  <path class="fig-line" d="M8 202 H292"/>
  <text class="fig-text" x="8" y="220">3  R<tspan dy="3">2</tspan><tspan dy="-3"> minus R</tspan><tspan dy="3">1</tspan></text>
  <rect class="ops-hi" x="178" y="246" width="104" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M19 227 H14 V281 H19 M109 227 H114 V281 H109"/>
  <path class="fig-line" d="M88 229 V279"/>
  <text class="fig-note" x="26" y="242" text-anchor="middle">1</text>
  <text class="fig-note" x="50" y="242" text-anchor="middle">1</text>
  <text class="fig-note" x="74" y="242" text-anchor="middle">1</text>
  <text class="fig-note" x="102" y="242" text-anchor="middle">3</text>
  <text class="fig-note" x="26" y="258" text-anchor="middle">1</text>
  <text class="fig-note" x="50" y="258" text-anchor="middle">−1</text>
  <text class="fig-note" x="74" y="258" text-anchor="middle">2</text>
  <text class="fig-note" x="102" y="258" text-anchor="middle">2</text>
  <text class="fig-note" x="26" y="274" text-anchor="middle">0</text>
  <text class="fig-note" x="50" y="274" text-anchor="middle">1</text>
  <text class="fig-note" x="74" y="274" text-anchor="middle">1</text>
  <text class="fig-note" x="102" y="274" text-anchor="middle">2</text>
  <path class="fig-line" d="M128 254 H160" marker-end="url(#ops-arrow)"/>
  <path class="fig-line" d="M183 227 H178 V281 H183 M273 227 H278 V281 H273"/>
  <path class="fig-line" d="M252 229 V279"/>
  <text class="fig-note" x="190" y="242" text-anchor="middle">1</text>
  <text class="fig-note" x="214" y="242" text-anchor="middle">1</text>
  <text class="fig-note" x="238" y="242" text-anchor="middle">1</text>
  <text class="fig-note" x="266" y="242" text-anchor="middle">3</text>
  <text class="fig-text" x="190" y="258" text-anchor="middle">0</text>
  <text class="fig-text" x="214" y="258" text-anchor="middle">−2</text>
  <text class="fig-text" x="238" y="258" text-anchor="middle">1</text>
  <text class="fig-text" x="266" y="258" text-anchor="middle">−1</text>
  <text class="fig-note" x="190" y="274" text-anchor="middle">0</text>
  <text class="fig-note" x="214" y="274" text-anchor="middle">1</text>
  <text class="fig-note" x="238" y="274" text-anchor="middle">1</text>
  <text class="fig-note" x="266" y="274" text-anchor="middle">2</text>
  <text class="fig-note" x="8" y="296">undo: R<tspan dy="3">2</tspan><tspan dy="-3"> plus R</tspan><tspan dy="3">1</tspan></text>
</svg>
```

```html figure=zero
<svg viewBox="0 0 300 204" role="img" aria-label="Two panels. Before: rows 1, minus 2, 4 and 1, 2, 2, two lines, labelled R1 and R2, crossing at one point. After R2 becomes 0 times R2: rows 1, minus 2, 4 and 0, 0, 0; only the line x minus 2y equals 4 is left, and every point on it, such as (0, minus 2), (2, minus 1), (4, 0) and (6, 1), now solves the system.">
  <style>.zero-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .zero-b { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .zero-all { fill: none; stroke: var(--fg); stroke-width: 1.5; } .zero-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .zero-hi { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">before</text>
  <text class="fig-text" x="158" y="16">R<tspan dy="3">2</tspan><tspan dy="-3"> times 0</tspan></text>
  <path class="fig-line" d="M33 25 H28 V65 H33 M101 25 H106 V65 H101"/>
  <path class="fig-line" d="M78 27 V63"/>
  <text class="fig-note" x="40" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="64" y="40" text-anchor="middle">−2</text>
  <text class="fig-note" x="94" y="40" text-anchor="middle">4</text>
  <text class="fig-note" x="40" y="58" text-anchor="middle">1</text>
  <text class="fig-note" x="64" y="58" text-anchor="middle">2</text>
  <text class="fig-note" x="94" y="58" text-anchor="middle">2</text>
  <rect class="zero-hi" x="178" y="45" width="92" height="18" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M183 25 H178 V65 H183 M251 25 H256 V65 H251"/>
  <path class="fig-line" d="M228 27 V63"/>
  <text class="fig-note" x="190" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="214" y="40" text-anchor="middle">−2</text>
  <text class="fig-note" x="244" y="40" text-anchor="middle">4</text>
  <text class="fig-text" x="190" y="58" text-anchor="middle">0</text>
  <text class="fig-text" x="214" y="58" text-anchor="middle">0</text>
  <text class="fig-text" x="244" y="58" text-anchor="middle">0</text>
  <path class="fig-line" d="M16 124 H136 M31 76 V176"/>
  <path class="zero-a" d="M16 161.5 L136 101.5"/>
  <path class="zero-b" d="M16 101.5 L136 161.5"/>
  <circle class="zero-pt" cx="76" cy="131.5" r="3.5"/>
  <text class="fig-note" x="110" y="101">R<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="110" y="168">R<tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M166 124 H286 M181 76 V176"/>
  <path class="zero-all" d="M166 161.5 L286 101.5"/>
  <circle class="zero-pt" cx="181" cy="154" r="3.5"/>
  <circle class="zero-pt" cx="211" cy="139" r="3.5"/>
  <circle class="zero-pt" cx="241" cy="124" r="3.5"/>
  <circle class="zero-pt" cx="271" cy="109" r="3.5"/>
  <text class="fig-note" x="240" y="108">R<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="76" y="196" text-anchor="middle">one point</text>
  <text class="fig-text" x="226" y="196" text-anchor="middle">the whole line</text>
</svg>
```

```html figure=gen3
<svg viewBox="0 0 300 292" role="img" aria-label="A general 3 by 3 matrix in three panels. Start: a11 is the key element; a21 and a31 are to be cleared. Step 1: R2 minus a21 over a11 times R1, and R3 minus a31 over a11 times R1, put zeros below a11; the other entries of rows 2 and 3 change and get a dash, and a dashed a22 is the new key element. Step 2: R3 minus a dashed 32 over a dashed 22 times R2 puts a zero below it, leaving zeros everywhere below the diagonal.">
  <style>.gen3-key { fill: none; stroke: var(--accent); stroke-width: 1.5; } .gen3-hi { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-text" x="8" y="16">start</text>
  <rect class="gen3-key" x="19" y="28" width="34" height="17" rx="4" pointer-events="none"/>
  <text class="fig-text" x="36" y="40" text-anchor="middle">a<tspan dy="3">11</tspan></text>
  <text class="fig-note" x="72" y="40" text-anchor="middle">a<tspan dy="3">12</tspan></text>
  <text class="fig-note" x="108" y="40" text-anchor="middle">a<tspan dy="3">13</tspan></text>
  <text class="fig-note" x="36" y="58" text-anchor="middle">a<tspan dy="3">21</tspan></text>
  <text class="fig-note" x="72" y="58" text-anchor="middle">a<tspan dy="3">22</tspan></text>
  <text class="fig-note" x="108" y="58" text-anchor="middle">a<tspan dy="3">23</tspan></text>
  <text class="fig-note" x="36" y="76" text-anchor="middle">a<tspan dy="3">31</tspan></text>
  <text class="fig-note" x="72" y="76" text-anchor="middle">a<tspan dy="3">32</tspan></text>
  <text class="fig-note" x="108" y="76" text-anchor="middle">a<tspan dy="3">33</tspan></text>
  <path class="fig-line" d="M19 25 H14 V83 H19 M125 25 H130 V83 H125"/>
  <text class="fig-note" x="142" y="40">key element a<tspan dy="3">11</tspan></text>
  <path class="fig-line" d="M8 92 H292"/>
  <text class="fig-text" x="8" y="116">1  column 1</text>
  <rect class="gen3-key" x="55" y="146" width="34" height="17" rx="4" pointer-events="none"/>
  <rect class="gen3-hi" x="24" y="146" width="24" height="17" rx="4" pointer-events="none"/>
  <rect class="gen3-hi" x="24" y="164" width="24" height="17" rx="4" pointer-events="none"/>
  <text class="fig-note" x="36" y="140" text-anchor="middle">a<tspan dy="3">11</tspan></text>
  <text class="fig-note" x="72" y="140" text-anchor="middle">a<tspan dy="3">12</tspan></text>
  <text class="fig-note" x="108" y="140" text-anchor="middle">a<tspan dy="3">13</tspan></text>
  <text class="fig-text" x="36" y="158" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="158" text-anchor="middle">a'<tspan dy="3">22</tspan></text>
  <text class="fig-note" x="108" y="158" text-anchor="middle">a'<tspan dy="3">23</tspan></text>
  <text class="fig-text" x="36" y="176" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="176" text-anchor="middle">a'<tspan dy="3">32</tspan></text>
  <text class="fig-note" x="108" y="176" text-anchor="middle">a'<tspan dy="3">33</tspan></text>
  <path class="fig-line" d="M19 125 H14 V183 H19 M125 125 H130 V183 H125"/>
  <text class="fig-note" x="142" y="140">R<tspan dy="3">2</tspan><tspan dy="-3"> − (a</tspan><tspan dy="3">21</tspan><tspan dy="-3">/a</tspan><tspan dy="3">11</tspan><tspan dy="-3">) R</tspan><tspan dy="3">1</tspan></text>
  <text class="fig-note" x="142" y="158">R<tspan dy="3">3</tspan><tspan dy="-3"> − (a</tspan><tspan dy="3">31</tspan><tspan dy="-3">/a</tspan><tspan dy="3">11</tspan><tspan dy="-3">) R</tspan><tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M8 192 H292"/>
  <text class="fig-text" x="8" y="216">2  column 2</text>
  <rect class="gen3-hi" x="60" y="264" width="24" height="17" rx="4" pointer-events="none"/>
  <text class="fig-note" x="36" y="240" text-anchor="middle">a<tspan dy="3">11</tspan></text>
  <text class="fig-note" x="72" y="240" text-anchor="middle">a<tspan dy="3">12</tspan></text>
  <text class="fig-note" x="108" y="240" text-anchor="middle">a<tspan dy="3">13</tspan></text>
  <text class="fig-note" x="36" y="258" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="258" text-anchor="middle">a'<tspan dy="3">22</tspan></text>
  <text class="fig-note" x="108" y="258" text-anchor="middle">a'<tspan dy="3">23</tspan></text>
  <text class="fig-note" x="36" y="276" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="276" text-anchor="middle">0</text>
  <text class="fig-note" x="108" y="276" text-anchor="middle">a''<tspan dy="3">33</tspan></text>
  <path class="fig-line" d="M19 225 H14 V283 H19 M125 225 H130 V283 H125"/>
  <text class="fig-note" x="142" y="240">R<tspan dy="3">3</tspan><tspan dy="-3"> − (a'</tspan><tspan dy="3">32</tspan><tspan dy="-3">/a'</tspan><tspan dy="3">22</tspan><tspan dy="-3">) R</tspan><tspan dy="3">2</tspan></text>
</svg>
```

```html figure=parts
<svg viewBox="0 0 300 154" role="img" aria-label="A 3 by 3 matrix of entries a11 to a33. The diagonal entries a11, a22, a33 are boxed and labelled diagonal. The entries above them, a12, a13, a23, are labelled upper triangular. The entries below them, a21, a31, a32, are in dashed boxes and labelled lower triangular.">
  <style>.parts-diag { fill: var(--surface); stroke: var(--accent); } .parts-low { fill: none; stroke: var(--muted); stroke-dasharray: 3 2; }</style>
  <rect class="parts-diag" x="95" y="36" width="30" height="20" rx="4" pointer-events="none"/>
  <rect class="parts-low" x="95" y="66" width="30" height="20" rx="4" pointer-events="none"/>
  <rect class="parts-diag" x="135" y="66" width="30" height="20" rx="4" pointer-events="none"/>
  <rect class="parts-low" x="95" y="96" width="30" height="20" rx="4" pointer-events="none"/>
  <rect class="parts-low" x="135" y="96" width="30" height="20" rx="4" pointer-events="none"/>
  <rect class="parts-diag" x="175" y="96" width="30" height="20" rx="4" pointer-events="none"/>
  <text class="fig-text" x="110" y="50" text-anchor="middle">a<tspan dy="3">11</tspan></text>
  <text class="fig-note" x="150" y="50" text-anchor="middle">a<tspan dy="3">12</tspan></text>
  <text class="fig-note" x="190" y="50" text-anchor="middle">a<tspan dy="3">13</tspan></text>
  <text class="fig-note" x="110" y="80" text-anchor="middle">a<tspan dy="3">21</tspan></text>
  <text class="fig-text" x="150" y="80" text-anchor="middle">a<tspan dy="3">22</tspan></text>
  <text class="fig-note" x="190" y="80" text-anchor="middle">a<tspan dy="3">23</tspan></text>
  <text class="fig-note" x="110" y="110" text-anchor="middle">a<tspan dy="3">31</tspan></text>
  <text class="fig-note" x="150" y="110" text-anchor="middle">a<tspan dy="3">32</tspan></text>
  <text class="fig-text" x="190" y="110" text-anchor="middle">a<tspan dy="3">33</tspan></text>
  <path class="fig-line" d="M91 30 H86 V122 H91 M209 30 H214 V122 H209"/>
  <text class="fig-note" x="200" y="16" text-anchor="middle">upper triangular</text>
  <path class="fig-line" d="M196 21 L192 34"/>
  <text class="fig-text" x="228" y="106">diagonal</text>
  <text class="fig-note" x="100" y="146" text-anchor="middle">lower triangular</text>
  <path class="fig-line" d="M104 135 L108 122"/>
</svg>
```

```html figure=kitsfirst
<svg viewBox="0 0 300 198" role="img" aria-label="The first three furniture equations as an augmented matrix, rows 1 2 1 9, 2 1 1 8, 1 1 2 7, with the key element 1 in the top left boxed. After step 1, R2 becomes R2 minus 2 R1 and R3 becomes R3 minus R1: rows 1 2 1 9, 0 minus 3 minus 1 minus 10, and 0 minus 1 1 minus 2. Row 1 is unchanged. The minus 1 in row 3, column 2 is circled for the reader to clear.">
  <style>.kitsfirst-key { fill: none; stroke: var(--accent); stroke-width: 1.5; } .kitsfirst-hi { fill: var(--surface); stroke: var(--accent); } .kitsfirst-q { fill: none; stroke: var(--accent); stroke-dasharray: 3 2; }</style>
  <text class="fig-text" x="8" y="16">start</text>
  <rect class="kitsfirst-key" x="16" y="28" width="20" height="16" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M19 25 H14 V79 H19 M117 25 H122 V79 H117"/>
  <path class="fig-line" d="M94 27 V77"/>
  <text class="fig-note" x="26" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="52" y="40" text-anchor="middle">2</text>
  <text class="fig-note" x="78" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="110" y="40" text-anchor="middle">9</text>
  <text class="fig-note" x="26" y="56" text-anchor="middle">2</text>
  <text class="fig-note" x="52" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="78" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="110" y="56" text-anchor="middle">8</text>
  <text class="fig-note" x="26" y="72" text-anchor="middle">1</text>
  <text class="fig-note" x="52" y="72" text-anchor="middle">1</text>
  <text class="fig-note" x="78" y="72" text-anchor="middle">2</text>
  <text class="fig-note" x="110" y="72" text-anchor="middle">7</text>
  <text class="fig-note" x="142" y="40">key element 1</text>
  <path class="fig-line" d="M8 88 H292"/>
  <text class="fig-text" x="8" y="106">1  column 1</text>
  <rect class="kitsfirst-hi" x="16" y="134" width="112" height="32" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M19 115 H14 V169 H19 M117 115 H122 V169 H117"/>
  <path class="fig-line" d="M94 117 V167"/>
  <text class="fig-note" x="26" y="130" text-anchor="middle">1</text>
  <text class="fig-note" x="52" y="130" text-anchor="middle">2</text>
  <text class="fig-note" x="78" y="130" text-anchor="middle">1</text>
  <text class="fig-note" x="110" y="130" text-anchor="middle">9</text>
  <text class="fig-text" x="26" y="146" text-anchor="middle">0</text>
  <text class="fig-text" x="52" y="146" text-anchor="middle">−3</text>
  <text class="fig-text" x="78" y="146" text-anchor="middle">−1</text>
  <text class="fig-text" x="110" y="146" text-anchor="middle">−10</text>
  <text class="fig-text" x="26" y="162" text-anchor="middle">0</text>
  <text class="fig-text" x="52" y="162" text-anchor="middle">−1</text>
  <text class="fig-text" x="78" y="162" text-anchor="middle">1</text>
  <text class="fig-text" x="110" y="162" text-anchor="middle">−2</text>
  <text class="fig-note" x="142" y="146">R<tspan dy="3">2</tspan><tspan dy="-3"> becomes R</tspan><tspan dy="3">2</tspan><tspan dy="-3"> − 2R</tspan><tspan dy="3">1</tspan></text>
  <text class="fig-note" x="142" y="162">R<tspan dy="3">3</tspan><tspan dy="-3"> becomes R</tspan><tspan dy="3">3</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">1</tspan></text>
  <text class="fig-note" x="142" y="130">unchanged</text>
  <circle class="kitsfirst-q" cx="52" cy="158" r="10"/>
  <text class="fig-note" x="8" y="190">your turn: clear the circled −1</text>
</svg>
```

```html figure=transpose
<svg viewBox="0 0 300 130" role="img" aria-label="The 2 by 3 matrix A with rows 1 2 3 and 4 5 6, and its 3 by 2 transpose with rows 1 4, 2 5 and 3 6. Row 1 of A, 1 2 3, is highlighted, and so is column 1 of the transpose, the same numbers read downwards.">
  <style>.transpose-hi { fill: var(--surface); stroke: var(--accent); } .transpose-two { fill: none; stroke: var(--muted); stroke-dasharray: 3 2; }</style>
  <defs><marker id="transpose-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="transpose-hi" x="18" y="51" width="84" height="18" rx="4" pointer-events="none"/>
  <rect class="transpose-two" x="18" y="71" width="84" height="18" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M23 49 H18 V91 H23 M97 49 H102 V91 H97"/>
  <text class="fig-text" x="30" y="64" text-anchor="middle">1</text>
  <text class="fig-text" x="60" y="64" text-anchor="middle">2</text>
  <text class="fig-text" x="90" y="64" text-anchor="middle">3</text>
  <text class="fig-note" x="30" y="84" text-anchor="middle">4</text>
  <text class="fig-note" x="60" y="84" text-anchor="middle">5</text>
  <text class="fig-note" x="90" y="84" text-anchor="middle">6</text>
  <rect class="transpose-hi" x="202" y="37" width="24" height="58" rx="4" pointer-events="none"/>
  <rect class="transpose-two" x="232" y="37" width="24" height="58" rx="4" pointer-events="none"/>
  <path class="fig-line" d="M207 35 H202 V97 H207 M251 35 H256 V97 H251"/>
  <text class="fig-text" x="214" y="50" text-anchor="middle">1</text>
  <text class="fig-text" x="244" y="50" text-anchor="middle">4</text>
  <text class="fig-text" x="214" y="70" text-anchor="middle">2</text>
  <text class="fig-text" x="244" y="70" text-anchor="middle">5</text>
  <text class="fig-text" x="214" y="90" text-anchor="middle">3</text>
  <text class="fig-text" x="244" y="90" text-anchor="middle">6</text>
  <path class="fig-line" d="M124 70 H178" marker-end="url(#transpose-arrow)"/>
  <text class="fig-text" x="60" y="120" text-anchor="middle">A: 2 × 3</text>
  <text class="fig-text" x="229" y="120" text-anchor="middle">A<tspan dy="-4">T</tspan><tspan dy="4">: 3 × 2</tspan></text>
  <text class="fig-note" x="60" y="30" text-anchor="middle">row 1</text>
  <text class="fig-note" x="214" y="22" text-anchor="middle">column 1</text>
  <path class="fig-line" d="M60 35 V49"/>
</svg>
```
