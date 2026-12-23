---
title: "[Draft] Homogeneous systems: Ax = 0"
date: 2026-10-25
description: "When every right-hand side is zero the system is always solvable, and the only question is whether the zero solution is the only one."
---

## What problem does this solve?

A [system of linear equations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/) has a [coefficient matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) $A$, a [column of unknowns](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) $x$, and a column of [right-hand sides](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) $b$. When every entry of $b$ is zero, the system is called **homogeneous**. We write it $Ax = 0$, where the $\mathbf{0}$ on the right is a column of zeros, one per equation:

$$
Ax = \mathbf{0}
= \begin{bmatrix}
0 \\ 0 \\ \vdots \\ 0
\end{bmatrix}
$$

When at least one entry of $b$ is not zero, the system is called **non-homogeneous** (or inhomogeneous). A single non-zero entry is enough to stop it from being homogeneous.

A solution $h$ of $Ax = 0$ is a change to the unknowns that leaves every left-hand side as it was. For any system with the same $A$ and any right-hand side:

$$
A(x + h) = Ax + Ah = Ax
$$

The questions are: is there a non-zero $h$, and how do we write all of them?

One way to read $b$: an outside force on the system. The left-hand sides describe the system itself, and $b$ is what is pushed onto it. A homogeneous system is the same system with no outside force.

### Why it matters in machine learning

In [linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/), you have a data matrix $X$ and a weight vector $w$, and the predictions are $Xw$. If a non-zero vector $v$ satisfies $Xv = 0$, then adding $v$ to the weights changes no prediction. That means the best weights are not unique, and the closed-form solution breaks down. This happens exactly when one column of $X$ is redundant: it can be written as a sum of multiples of the others. So the closed form needs data with no redundant columns, and testing for that is testing whether $Xv = 0$ has a non-zero solution.

The same equation $Ax = 0$ comes back later: its solution set is the [null space](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/) of $A$, and it also appears when finding [eigenvalues and eigenvectors](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/).

## Homogeneous vs. non-homogeneous

Recall the [three pairs of lines](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/) that showed systems with [no solution, one solution, or infinitely many](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/):

$$
\begin{aligned}
\text{1:}\quad x - 2y &= 4,
& x + 2y &= 2 \\
\text{2:}\quad x + 2y &= 4,
& x + 2y &= 6 \\
\text{3:}\quad x + 2y &= 4,
& 2x + 4y &= 8
\end{aligned}
$$

With these right-hand sides: pair 1 has one solution, $(3, -\tfrac{1}{2})$. Pair 2 has none (parallel lines). Pair 3 has infinitely many (the same line drawn twice).

Now keep every left-hand side, but set every right-hand side to zero. Before looking at the figure, try to predict: how many solutions does each pair have with zeros on the right?

```figure
kinds
Three pairs of lines, each with its own right sides on the left and with all zeros on the right. The solid line is the first equation, the dashed line the second.
```

Pair 1 with zeros: $x - 2y = 0$ and $x + 2y = 0$. The only solution is $(0, 0)$. Pair 2 with zeros: both equations become $x + 2y = 0$, one line, infinitely many solutions. Pair 3 with zeros: $x + 2y = 0$ and $2x + 4y = 0$, again one line, infinitely many.

Notice what happened to pair 2. With its own right-hand sides, the two lines were parallel and had no common point. With zeros, they collapsed into the same line through the origin.

The point $(0, 0)$ makes every left-hand side zero, so every line of a homogeneous system in $x$ and $y$ passes through the origin (as long as each equation has at least one non-zero coefficient, so that it actually is a line). Two lines through one common point either cross there or are the same line. They can never be parallel and separate. So "no solution" cannot happen for two such lines. The section "Always consistent" below shows the same for every homogeneous system.

## Why no augmented matrix is needed

To solve $Ax = b$, the method so far has been to build the [augmented matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) $[A \mid b]$, apply [row operations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/), and compare $\rho(A)$ with $\rho(A \mid b)$, where $\rho(A)$ is the [rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/): the number of non-zero rows in an echelon form of $A$.

For $Ax = 0$, the last column of $[A \mid \mathbf{0}]$ is all zeros at the start. What does that column look like after three row operations? Make a guess before looking at the figure.

```figure
zerocol
Pair 1 reduced with b on the left and with zeros on the right, showing the same three row operations. The last column changes at every step on the left and stays zero on the right.
```

A row operation makes each new entry from entries in the same column. So no row operation can put a non-zero number in a column that starts as all zeros:

- Swap two rows: the zeros change places.
- Multiply a row by a non-zero number $k$: $k \cdot 0 = 0$.
- Add $k$ times one row to another: $0 + k \cdot 0 = 0$.

This gives two results. First, the zero column never turns a zero row into a non-zero row, so for every matrix $A$:

$$
\rho(A) = \rho(A \mid \mathbf{0})
$$

Second, there is no use writing the zero column at all. You can reduce $A$ alone and read each row as an equation with $0$ on the right.

## Always consistent

A system is [consistent](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/) if it has at least one solution, and [inconsistent](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/) if it has none. A homogeneous system is always consistent, and you can see why without ranks: $x = \mathbf{0}$ solves it, because each row of $A\mathbf{0}$ is a sum of coefficients each multiplied by $0$, which is $0$.

A small note on notation: the $\mathbf{0}$ in $x = \mathbf{0}$ has one entry per unknown, while the $\mathbf{0}$ on the right of $Ax = \mathbf{0}$ has one entry per equation. Same symbol, but the lengths may differ.

The [rank test](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/) agrees: the only way to get no solution is $\rho(A) \neq \rho(A \mid b)$, and here the two ranks are always equal. In symbols, using [$\exists$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/) ("there exists"): a solution always exists. Let $n$ be the number of unknowns (the number of columns of $A$):

| ranks | $Ax = b$ | $Ax = 0$ |
| --- | --- | --- |
| differ | none | impossible |
| equal, $= n$ | one | only $\mathbf{0}$ |
| equal, $< n$ | infinitely many | infinitely many |

## Only the zero solution, or infinitely many

The only question left is whether $x = \mathbf{0}$ is the only solution. The answer depends on the rank compared to $n$.

When $\rho(A) = n$, every column is a [pivot column](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) and there is no [free variable](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/). The only solution is $x = \mathbf{0}$.

When $\rho(A) < n$, there are $n - \rho(A)$ free variables and infinitely many solutions.

The name **trivial solution** is used for $x = \mathbf{0}$ in both cases. A **non-trivial solution** is any solution of $Ax = 0$ other than $\mathbf{0}$, so at least one of its entries is not zero.

Look back at the three pairs with zeros on the right, where $n = 2$. Pair 1 has $\rho(A) = 2 = n$: only the origin. Pairs 2 and 3 have $\rho(A) = 1 < 2$: a whole line through the origin.

There is a useful shortcut when you have $m$ equations and $n$ unknowns with $m < n$. The rank can never be more than the number of rows, so $\rho(A) \le m < n$. That guarantees non-trivial solutions. This holds for homogeneous systems only: with a non-zero right-hand side, fewer equations than unknowns can still have no solution.

When $m \ge n$, the count of equations alone settles nothing. Pairs 1 and 3 both have two equations and two unknowns, yet pair 1 has only the trivial solution and pair 3 has infinitely many.

This idea comes back when you study [eigenvalues and eigenvectors](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/). An eigenvector of a square matrix $A$ is a non-zero vector that $A$ only scales: $Ax = \lambda x$, where $\lambda$ (said "lambda") is the eigenvalue. This is the same as a non-trivial solution of the homogeneous system $(A - \lambda I)x = \mathbf{0}$, where $I$ is the identity matrix. For a given $\lambda$, such a solution exists only when $\rho(A - \lambda I) < n$.

## The main example: five unknowns

The system is $Ax = 0$, with five unknowns. Its matrix is already in [reduced echelon form](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/), so no row operations are needed:

$$
A = \begin{bmatrix}
1 & 3 & 0 & 0 & 3 \\
0 & 0 & 1 & 0 & 9 \\
0 & 0 & 0 & 1 & -4
\end{bmatrix}
$$

Before looking at the figure, try to find: which columns are [pivot](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) columns, what is the rank, and how many free variables are there?

```figure
pivots
The matrix A with pivots boxed in columns 1, 3, and 4, and columns 2 and 5 marked as free.
```

The [pivots](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) are in columns 1, 3, and 4. Columns 2 and 5 have no pivot, so $x_2$ and $x_5$ are free. There are three non-zero rows, giving $\rho(A) = 3$. With $n = 5$ unknowns, $3 < 5$, so there are infinitely many solutions and $5 - 3 = 2$ free variables.

## Solving it

Give a [name to each free variable](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/): let $x_2 = a$ and $x_5 = b$, where $a$ and $b$ can be any real numbers. Any letters would do. (In this example $b$ is a number, not the column of right-hand sides. The right-hand side is still $\mathbf{0}$.) Writing the rows as equations:

$$
\begin{alignedat}{6}
x_1 &{}+{}& 3x_2 &&&
&&{}+{}& 3x_5 &{}={}& 0 \\
&&&& x_3 &
&&{}+{}& 9x_5 &{}={}& 0 \\
&&&&&& x_4
&{}-{}& 4x_5 &{}={}& 0
\end{alignedat}
$$

Each row has one [basic (pivot) variable](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) because the form is reduced. That variable stays alone on the left; the free ones go to the right. Work from the bottom row up, as in [back substitution](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/):

Row 3 gives $x_4 - 4x_5 = 0$, so $x_4 = 4b$.

Row 2 gives $x_3 + 9x_5 = 0$, so $x_3 = -9b$.

Row 1 gives $x_1 + 3x_2 + 3x_5 = 0$, so $x_1 = -3a - 3b$.

```figure
back
Naming the free variables, then solving one row at a time from the bottom up.
```

## Splitting into two vectors

The five values are $-3a - 3b$, $a$, $-9b$, $4b$, $b$. Each entry can be [split](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/) into an $a$ part and a $b$ part (a missing part is $0$), and then $a$ and $b$ come out as factors:

$$
x = a \begin{bmatrix}
-3 \\ 1 \\ 0 \\ 0 \\ 0
\end{bmatrix}
+ b \begin{bmatrix}
-3 \\ 0 \\ -9 \\ 4 \\ 1
\end{bmatrix}
$$

Every choice of $a$ and $b$ gives a solution. Every solution comes from exactly one choice, since $a$ is its $x_2$ and $b$ is its $x_5$.

```figure
split
Each unknown split into its a part and its b part, then factored into two vectors.
```

## The solution set

You can take the signs out:

$$
\begin{aligned}
x &= -a(3, -1, 0, 0, 0) \\
&\quad - b(3, 0, 9, -4, -1)
\end{aligned}
$$

Rename $\lambda_1 = -a$ and $\lambda_2 = -b$:

$$
\begin{aligned}
x &= \lambda_1
\begin{bmatrix}
3 \\ -1 \\ 0 \\ 0 \\ 0
\end{bmatrix}
+ \lambda_2
\begin{bmatrix}
3 \\ 0 \\ 9 \\ -4 \\ -1
\end{bmatrix} \\
&\lambda_1, \lambda_2 \in \mathbb{R}
\end{aligned}
$$

As a [set](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/):

$$
\begin{aligned}
\{x \in \mathbb{R}^5 \mid {} &x = \lambda_1 v_1 + \lambda_2 v_2, \\
&\lambda_1, \lambda_2 \in \mathbb{R}\}
\end{aligned}
$$

where $v_1$ and $v_2$ are the two vectors above. Here $x \in \mathbb{R}^5$ is said "x in R five", and the bar means "such that". This is the set of all $x$ with five real entries that can be written this way. The answer is the whole set: no single vector is the answer when there are infinitely many solutions.

Why is it safe to call $-a$ by the name $\lambda_1$? Doesn't that lose or add solutions?

> **Answers.** $a$ takes every real value, so $-a$ does too, each value exactly once. The set of vectors is the same; only the name of the number changed.

## Checking the two vectors

Each vector is itself a solution: $\lambda_1 = 1, \lambda_2 = 0$ gives $(3, -1, 0, 0, 0)$, and $\lambda_1 = 0, \lambda_2 = 1$ gives $(3, 0, 9, -4, -1)$.

To check, $A$ times a vector must be $\mathbf{0}$. Recall that $Ax$ is $x_1$ times column 1 of $A$, plus $x_2$ times column 2, [and so on](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/). So the question is: do those multiples of the columns add up to zero?

For the first vector, with weights $(3, -1, 0, 0, 0)$:

$$
\begin{aligned}
&3(1,0,0) - 1(3,0,0) \\
&= (0,0,0)
\end{aligned}
$$

The other three columns have weight $0$ and contribute nothing.

For the second vector, with weights $(3, 0, 9, -4, -1)$:

$$
\begin{aligned}
&3(1,0,0) + 9(0,1,0) \\
&\quad - 4(0,0,1) \\
&= (3, 9, -4)
\end{aligned}
$$

That equals column 5 of $A$. Subtract $1$ times column 5 (weight $-1$) and you get $(0, 0, 0)$.

```figure
cols
Both checks drawn out, with the entries of each solution vector as weights on the columns of A.
```

Where do these vectors come from? In a reduced echelon form, each free column is a sum of multiples of the pivot columns to its left. That sum minus the free column is zero, and its weights are a solution. Here, column 2 is $3$ times column 1, and column 5 is $3$ times column 1, $9$ times column 3, and $-4$ times column 4.

### Any combination of solutions is a solution

Let $u$ and $w$ be any two solutions of $Ax = 0$, and let $\lambda_1$ and $\lambda_2$ be any real numbers:

$$
\begin{aligned}
A(\lambda_1 u + \lambda_2 w)
&= \lambda_1 Au \\
&\quad + \lambda_2 Aw \\
&= \mathbf{0} + \mathbf{0}
= \mathbf{0}
\end{aligned}
$$

This works because the right-hand side is $\mathbf{0}$. For a non-homogeneous system $Ax = b$ with $b \neq \mathbf{0}$ (here $b$ is the column of right-hand sides again, not the value of $x_5$), the sum of two solutions would give $2b$ on the right, not $b$, so it would not be a solution.

## The same steps in code

The function below takes a matrix already in reduced row echelon form and returns the solution vectors. For each free column, it sets that free variable to $1$, sets the other free variables to $0$, and reads each pivot variable off its row. Those are the vectors that go with $a = x_2$ and $b = x_5$ (before the sign change). If there is no free column, it returns an empty list: only the zero solution.

The logic for each non-zero row is: one free variable is $1$ and the rest are $0$, so the equation reads "pivot variable $+$ entry in the free column $= 0$."

```js
// A is in reduced row echelon form: an array of rows.
// For each free column f, build the solution with x_f = 1,
// the other free variables 0, and each pivot variable read off its row.
function homogeneousSolutions(A) {
  const n = A[0].length;
  const pivotOfRow = A.map(row => row.findIndex(v => v !== 0)); // -1 for a zero row
  const pivots = new Set(pivotOfRow.filter(p => p >= 0));
  const solutions = [];
  for (let f = 0; f < n; f++) {
    if (pivots.has(f)) continue;            // only free columns
    const x = new Array(n).fill(0);
    x[f] = 1;                               // name the free variable
    A.forEach((row, i) => {                 // back substitution, one row each
      const p = pivotOfRow[i];
      // pivot + row[f] * x_f = 0; "0 -" keeps a 0 from printing as -0
      if (p >= 0) x[p] = 0 - row[f];
    });
    solutions.push(x);
  }
  return solutions;
}

homogeneousSolutions([
  [1, 3, 0, 0, 3],
  [0, 0, 1, 0, 9],
  [0, 0, 0, 1, -4],
]); // [[-3, 1, 0, 0, 0], [-3, 0, -9, 4, 1]]
```

## One for you to finish

Here is another system $Ax = 0$, already in reduced echelon form, with four unknowns:

$$
A = \begin{bmatrix}
1 & 2 & 0 & -1 \\
0 & 0 & 1 & 3 \\
0 & 0 & 0 & 0
\end{bmatrix}
$$

Pivots are in columns 1 and 3. The free variables are $x_2 = s$ and $x_4 = t$. Row 2 gives $x_3 + 3x_4 = 0$, so $x_3 = -3t$. Now it is your turn: use row 1 to find $x_1$, then split the solution into an $s$ part and a $t$ part.

```figure
yours
The first two steps done, the last two left for the reader.
```

> **Answers.** Row 1: $x_1 + 2x_2 - x_4 = 0$, so $x_1 = -2s + t$. The full solution is $x = s(-2, 1, 0, 0) + t(1, 0, -3, 1)$, with real $s$ and $t$. Check the second vector: row 1 gives $1 + 0 - 1 = 0$, row 2 gives $-3 + 3 = 0$. Check the first: row 1 gives $-2 + 2 = 0$, row 2 gives $0 = 0$. The zero row reads $0 = 0$ and adds nothing. Here $\rho(A) = 2 < 4 = n$.

## How $Ax = 0$ sits inside every $Ax = b$

The post on [particular and general solutions](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/) showed that the general solution of $Ax = b$ splits into a particular solution plus a homogeneous part. Here is why that works.

In this section $b$ is the column of right-hand sides. Suppose $Ax = b$ has at least one solution, $p$. (If there is no solution, there is nothing to shift.) Let $h$ be any solution of $Ax = 0$. Then $p + h$ solves $Ax = b$:

$$
\begin{aligned}
A(p + h) &= Ap + Ah \\
&= b + \mathbf{0} = b
\end{aligned}
$$

The other direction: let $q$ be any solution of $Ax = b$. Then $q - p$ solves $Ax = 0$:

$$
\begin{aligned}
A(q - p) &= Aq - Ap \\
&= b - b = \mathbf{0}
\end{aligned}
$$

So $q$ is $p$ plus a solution of $Ax = 0$. Together, the solutions of $Ax = b$ are exactly the solutions of $Ax = 0$, each moved by the same vector $p$.

```figure
shift
The line x + 2y = 0 through the origin and the parallel line x + 2y = 4, with arrows showing how adding p moves each solution of the first to a solution of the second.
```

Take the lines $x + 2y = 0$ (through the origin) and $x + 2y = 4$ (parallel to it). The vector $p = (2, 1)$ solves the second equation. The vector $h = (-2, 1)$ solves the first: $-2 + 2 = 0$. Their sum $p + h = (0, 2)$ solves the second: $0 + 4 = 4$. Likewise $(2, -1)$ on the first line moves to $(4, 0)$ on the second. Every point moves by the same $p$, and both lines have the same direction, $(-2, 1)$.

Recall the main example from the [general solutions post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/): two equations, four unknowns:

$$
\begin{aligned}
x &= \begin{bmatrix}
42 \\ 8 \\ 0 \\ 0
\end{bmatrix}
+ \lambda_1
\begin{bmatrix}
8 \\ 2 \\ -1 \\ 0
\end{bmatrix} \\
&\quad + \mu
\begin{bmatrix}
4 \\ -12 \\ 0 \\ 1
\end{bmatrix}
\end{aligned}
$$

The first vector is the [particular solution](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/) $p$. The terms with $\lambda_1$ and $\mu$ (said "mu") are all solutions of the same left-hand sides with every right-hand side set to zero. (The $\lambda_1$ here is the letter from that post, not the one from the five-unknown example.)

For a homogeneous system, no separate particular vector is needed. $\mathbf{0}$ is a particular solution, and adding it changes nothing. That is why the five-unknown example has only its two terms.

The set of all solutions of $Ax = 0$ is called the [null space](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/) of $A$.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $\mathbf{0}$ | "zero vector": a column of zeros |
| $\rho(A)$ | "rho of A": rank, non-zero rows in an echelon form of $A$ |
| $n$, $m$ | "n", "m": number of unknowns, number of equations |
| $\exists$ | "there exists" |
| $a$, $b$ | "a", "b": in the five-unknown example, the values of $x_2$ and $x_5$; elsewhere $b$ is the column of right-hand sides |
| $\lambda_1$, $\lambda_2$ | "lambda one", "lambda two": any real numbers, one per free variable |
| $\mathbb{R}^5$ | "R five": all columns of five real numbers |
| $p$, $h$ | "p", "h": one solution of $Ax = b$; a solution of $Ax = 0$ |

## What to remember

- **Homogeneous** means every right-hand side is $0$. **Non-homogeneous** means at least one is not.
- A zero column stays zero under every row operation. $\rho(A) = \rho(A \mid \mathbf{0})$, so no augmented matrix is needed.
- $x = \mathbf{0}$ always solves $Ax = 0$: the system is always consistent.
- $\rho(A) = n$: only the trivial solution. $\rho(A) < n$: $n - \rho(A)$ free variables, infinitely many. Fewer equations than unknowns with all right-hand sides zero: always infinitely many.
- **Method**, from the reduced echelon form: name the free variables, solve each non-zero row for its pivot variable, split into one vector per free variable. The solution set is every combination of those vectors.
- $Ax = b$ with at least one solution: its solutions are one particular solution plus every solution of $Ax = 0$.

## Test yourself

1. How many solutions, and why, without solving: (a) $Ax = 0$ where $A$ is $3 \times 3$ and its reduced form has three pivots. (b) Two homogeneous equations in three unknowns. (c) $Ax = 0$ where $A$ is $4 \times 6$ and $\rho(A) = 4$: how many free variables?

2. Solve $x_1 + x_2 - x_3 = 0$, $x_2 + 2x_3 = 0$, and write the solution set.

3. Sketch two homogeneous equations in $x$ and $y$ whose solutions form a line. On the same axes, sketch the same left-hand sides with right-hand sides $3$ and $6$. Choose the left-hand sides so that this second pair still has solutions.

4. Find the error: "$Ax = 0$ has the solution $x = 0$, so it has a unique solution."

5. Build two homogeneous equations in three unknowns whose solutions are exactly the multiples of $(1, 1, 1)$.

6. The system $x + 2y = 4$, $x + 2y = 6$ [has no solution](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/). How many solutions has $x + 2y = 0$, $x + 2y = 0$? Why can the answer for a homogeneous system never be "none"?

> **Answers.**
>
> 1. (a) Only the trivial solution: $\rho(A) = 3 = n$. (b) Infinitely many: $\rho(A) \le 2 < 3$. (c) $6 - 4 = 2$ free variables, infinitely many solutions.
>
> 2. $x_3 = t$ is free. Row 2: $x_2 = -2t$. Row 1: $x_1 = -x_2 + x_3 = 3t$. The solution set is $x = t(3, -2, 1)$, real $t$. Check: $3 - 2 - 1 = 0$, $-2 + 2 = 0$.
>
> 3. For example, $x + y = 0$ and $2x + 2y = 0$: one line through the origin. With right-hand sides $3$ and $6$: $x + y = 3$ and $2x + 2y = 6$, one line through $(3, 0)$, parallel to the first.
>
> 4. The zero solution shows the system is consistent, not that it is the only solution. Only when $\rho(A) = n$ is it the only one.
>
> 5. One way: $x_1 - x_2 = 0$ and $x_2 - x_3 = 0$. Pivots in columns 1 and 2, $x_3 = t$ free, $x_2 = t$, $x_1 = t$, so the solutions are all $t(1, 1, 1)$.
>
> 6. Infinitely many: both equations are $x + 2y = 0$, one line. The answer can never be "none" because $(0, 0)$ solves every homogeneous system in $x$ and $y$.

## Figures

```html figure=kinds
<svg viewBox="0 0 300 336" role="img" aria-label="Three pairs of lines, each drawn twice: on the left with its own right sides, on the right with every right side 0. Pair 1, x minus 2y and x plus 2y: crossing at (3, minus one half), and with zeros crossing only at the origin. Pair 2, x plus 2y equals 4 and 6: parallel with no common point, and with zeros one line through the origin. Pair 3, x plus 2y equals 4 and 2x plus 4y equals 8: one line, and with zeros one line through the origin.">
  <style>.kinds-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .kinds-b { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .kinds-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="83" y="14" text-anchor="middle">Ax = b</text>
  <text class="fig-text" x="225" y="14" text-anchor="middle">Ax = 0</text>
  <text class="fig-text" x="8" y="84.5">1</text>
  <text class="fig-note" x="20" y="36">point (3, −1/2)</text>
  <rect class="fig-box" x="20" y="42" width="126" height="77" rx="4"/>
  <path class="fig-line" d="M20 91 H146 M62 42 V119"/>
  <path class="kinds-a" d="M146 77 L62 119"/>
  <path class="kinds-b" d="M20 56 L146 119"/>
  <circle class="kinds-pt" cx="104" cy="98" r="3.5"/>
  <text class="fig-note" x="162" y="36">only (0, 0)</text>
  <rect class="fig-box" x="162" y="42" width="126" height="77" rx="4"/>
  <path class="fig-line" d="M162 91 H288 M204 42 V119"/>
  <path class="kinds-a" d="M162 112 L288 49"/>
  <path class="kinds-b" d="M162 70 L260 119"/>
  <circle class="kinds-pt" cx="204" cy="91" r="3.5"/>
  <text class="fig-text" x="8" y="188.5">2</text>
  <text class="fig-note" x="20" y="140">none: parallel</text>
  <rect class="fig-box" x="20" y="146" width="126" height="77" rx="4"/>
  <path class="fig-line" d="M20 195 H146 M62 146 V223"/>
  <path class="kinds-a" d="M20 146 L146 209"/>
  <path class="kinds-b" d="M146 195 L48 146"/>
  <text class="fig-note" x="162" y="140">one line</text>
  <rect class="fig-box" x="162" y="146" width="126" height="77" rx="4"/>
  <path class="fig-line" d="M162 195 H288 M204 146 V223"/>
  <path class="kinds-a" d="M162 174 L260 223"/>
  <path class="kinds-b" d="M162 174 L260 223"/>
  <text class="fig-text" x="8" y="292.5">3</text>
  <text class="fig-note" x="20" y="244">one line</text>
  <rect class="fig-box" x="20" y="250" width="126" height="77" rx="4"/>
  <path class="fig-line" d="M20 299 H146 M62 250 V327"/>
  <path class="kinds-a" d="M20 250 L146 313"/>
  <path class="kinds-b" d="M20 250 L146 313"/>
  <text class="fig-note" x="162" y="244">one line</text>
  <rect class="fig-box" x="162" y="250" width="126" height="77" rx="4"/>
  <path class="fig-line" d="M162 299 H288 M204 250 V327"/>
  <path class="kinds-a" d="M162 278 L260 327"/>
  <path class="kinds-b" d="M162 278 L260 327"/>
</svg>
```

```html figure=zerocol
<svg viewBox="0 0 300 328" role="img" aria-label="Pair 1 reduced as [A | b] and as [A | 0] with the same three row operations. With b the last column goes from 4, 2 to 4, minus 2, then 4, minus one half, then 3, minus one half, giving x equals 3 and y equals minus one half. With 0 the last column stays 0, 0 at every step, giving x equals 0 and y equals 0.">
  <style>.zerocol-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-text" x="75" y="14" text-anchor="middle">[A | b]</text>
  <text class="fig-text" x="225" y="14" text-anchor="middle">[A | 0]</text>
  <text class="fig-note" x="8" y="40">pair 1</text>
  <path class="fig-line" d="M26 48 h-4 v38 h4 M132 48 h4 v38 h-4"/>
  <path class="fig-line" d="M94 50 V84"/>
  <text class="fig-text" x="40" y="63" text-anchor="middle">1</text>
  <text class="fig-text" x="72" y="63" text-anchor="middle">−2</text>
  <text class="fig-text" x="116" y="63" text-anchor="middle">4</text>
  <text class="fig-text" x="40" y="81" text-anchor="middle">1</text>
  <text class="fig-text" x="72" y="81" text-anchor="middle">2</text>
  <text class="fig-text" x="116" y="81" text-anchor="middle">2</text>
  <path class="fig-line" d="M176 48 h-4 v38 h4 M282 48 h4 v38 h-4"/>
  <path class="fig-line" d="M244 50 V84"/>
  <text class="fig-text" x="190" y="63" text-anchor="middle">1</text>
  <text class="fig-text" x="222" y="63" text-anchor="middle">−2</text>
  <text class="fig-text" x="266" y="63" text-anchor="middle">0</text>
  <text class="fig-text" x="190" y="81" text-anchor="middle">1</text>
  <text class="fig-text" x="222" y="81" text-anchor="middle">2</text>
  <text class="fig-text" x="266" y="81" text-anchor="middle">0</text>
  <path class="fig-line" d="M8 94 H292"/>
  <text class="fig-note" x="8" y="110">1  R<tspan dy="3">2</tspan><tspan dy="-3"> becomes R</tspan><tspan dy="3">2</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M26 118 h-4 v38 h4 M132 118 h4 v38 h-4"/>
  <path class="fig-line" d="M94 120 V154"/>
  <text class="fig-note" x="40" y="133" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="133" text-anchor="middle">−2</text>
  <text class="fig-note" x="116" y="133" text-anchor="middle">4</text>
  <rect class="zerocol-box" x="101" y="139" width="30" height="17" rx="4" pointer-events="none"/>
  <text class="fig-text" x="40" y="151" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="151" text-anchor="middle">4</text>
  <text class="fig-text" x="116" y="151" text-anchor="middle">−2</text>
  <path class="fig-line" d="M176 118 h-4 v38 h4 M282 118 h4 v38 h-4"/>
  <path class="fig-line" d="M244 120 V154"/>
  <text class="fig-note" x="190" y="133" text-anchor="middle">1</text>
  <text class="fig-note" x="222" y="133" text-anchor="middle">−2</text>
  <text class="fig-note" x="266" y="133" text-anchor="middle">0</text>
  <rect class="zerocol-box" x="251" y="139" width="30" height="17" rx="4" pointer-events="none"/>
  <text class="fig-text" x="190" y="151" text-anchor="middle">0</text>
  <text class="fig-text" x="222" y="151" text-anchor="middle">4</text>
  <text class="fig-text" x="266" y="151" text-anchor="middle">0</text>
  <path class="fig-line" d="M8 164 H292"/>
  <text class="fig-note" x="8" y="180">2  R<tspan dy="3">2</tspan><tspan dy="-3"> becomes R</tspan><tspan dy="3">2</tspan><tspan dy="-3"> ÷ 4</tspan></text>
  <path class="fig-line" d="M26 188 h-4 v38 h4 M132 188 h4 v38 h-4"/>
  <path class="fig-line" d="M94 190 V224"/>
  <text class="fig-note" x="40" y="203" text-anchor="middle">1</text>
  <text class="fig-note" x="72" y="203" text-anchor="middle">−2</text>
  <text class="fig-note" x="116" y="203" text-anchor="middle">4</text>
  <rect class="zerocol-box" x="101" y="209" width="30" height="17" rx="4" pointer-events="none"/>
  <text class="fig-text" x="40" y="221" text-anchor="middle">0</text>
  <text class="fig-text" x="72" y="221" text-anchor="middle">1</text>
  <text class="fig-text" x="116" y="221" text-anchor="middle">−1/2</text>
  <path class="fig-line" d="M176 188 h-4 v38 h4 M282 188 h4 v38 h-4"/>
  <path class="fig-line" d="M244 190 V224"/>
  <text class="fig-note" x="190" y="203" text-anchor="middle">1</text>
  <text class="fig-note" x="222" y="203" text-anchor="middle">−2</text>
  <text class="fig-note" x="266" y="203" text-anchor="middle">0</text>
  <rect class="zerocol-box" x="251" y="209" width="30" height="17" rx="4" pointer-events="none"/>
  <text class="fig-text" x="190" y="221" text-anchor="middle">0</text>
  <text class="fig-text" x="222" y="221" text-anchor="middle">1</text>
  <text class="fig-text" x="266" y="221" text-anchor="middle">0</text>
  <path class="fig-line" d="M8 234 H292"/>
  <text class="fig-note" x="8" y="250">3  R<tspan dy="3">1</tspan><tspan dy="-3"> becomes R</tspan><tspan dy="3">1</tspan><tspan dy="-3"> + 2R</tspan><tspan dy="3">2</tspan></text>
  <path class="fig-line" d="M26 258 h-4 v38 h4 M132 258 h4 v38 h-4"/>
  <path class="fig-line" d="M94 260 V294"/>
  <rect class="zerocol-box" x="101" y="261" width="30" height="17" rx="4" pointer-events="none"/>
  <text class="fig-text" x="40" y="273" text-anchor="middle">1</text>
  <text class="fig-text" x="72" y="273" text-anchor="middle">0</text>
  <text class="fig-text" x="116" y="273" text-anchor="middle">3</text>
  <text class="fig-note" x="40" y="291" text-anchor="middle">0</text>
  <text class="fig-note" x="72" y="291" text-anchor="middle">1</text>
  <text class="fig-note" x="116" y="291" text-anchor="middle">−1/2</text>
  <path class="fig-line" d="M176 258 h-4 v38 h4 M282 258 h4 v38 h-4"/>
  <path class="fig-line" d="M244 260 V294"/>
  <rect class="zerocol-box" x="251" y="261" width="30" height="17" rx="4" pointer-events="none"/>
  <text class="fig-text" x="190" y="273" text-anchor="middle">1</text>
  <text class="fig-text" x="222" y="273" text-anchor="middle">0</text>
  <text class="fig-text" x="266" y="273" text-anchor="middle">0</text>
  <text class="fig-note" x="190" y="291" text-anchor="middle">0</text>
  <text class="fig-note" x="222" y="291" text-anchor="middle">1</text>
  <text class="fig-note" x="266" y="291" text-anchor="middle">0</text>
  <path class="fig-line" d="M8 304 H292"/>
  <text class="fig-text" x="75" y="320" text-anchor="middle">x = 3, y = −1/2</text>
  <text class="fig-text" x="225" y="320" text-anchor="middle">x = 0, y = 0</text>
</svg>
```

```html figure=pivots
<svg viewBox="0 0 300 120" role="img" aria-label="The matrix A with rows 1, 3, 0, 0, 3; 0, 0, 1, 0, 9; 0, 0, 0, 1, minus 4. Its pivots, each a 1, are boxed in columns 1, 3 and 4. Columns 2 and 5 are marked free. Rank 3, five unknowns.">
  <style>.pivots-box { fill: var(--surface); stroke: var(--accent); } .pivots-free { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="96" y="18" text-anchor="middle">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="136" y="18" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="176" y="18" text-anchor="middle">x<tspan dy="3">3</tspan></text>
  <text class="fig-note" x="216" y="18" text-anchor="middle">x<tspan dy="3">4</tspan></text>
  <text class="fig-note" x="256" y="18" text-anchor="middle">x<tspan dy="3">5</tspan></text>
  <rect class="pivots-free" x="122" y="28" width="28" height="64" rx="4" pointer-events="none"/>
  <rect class="pivots-free" x="242" y="28" width="28" height="64" rx="4" pointer-events="none"/>
  <text class="fig-note" x="8" y="46">row 1</text>
  <rect class="pivots-box" x="86" y="34" width="20" height="17" rx="4" pointer-events="none"/>
  <text class="fig-text" x="96" y="46" text-anchor="middle">1</text>
  <text class="fig-note" x="136" y="46" text-anchor="middle">3</text>
  <text class="fig-note" x="176" y="46" text-anchor="middle">0</text>
  <text class="fig-note" x="216" y="46" text-anchor="middle">0</text>
  <text class="fig-note" x="256" y="46" text-anchor="middle">3</text>
  <text class="fig-note" x="8" y="66">row 2</text>
  <rect class="pivots-box" x="166" y="54" width="20" height="17" rx="4" pointer-events="none"/>
  <text class="fig-note" x="96" y="66" text-anchor="middle">0</text>
  <text class="fig-note" x="136" y="66" text-anchor="middle">0</text>
  <text class="fig-text" x="176" y="66" text-anchor="middle">1</text>
  <text class="fig-note" x="216" y="66" text-anchor="middle">0</text>
  <text class="fig-note" x="256" y="66" text-anchor="middle">9</text>
  <text class="fig-note" x="8" y="86">row 3</text>
  <rect class="pivots-box" x="206" y="74" width="20" height="17" rx="4" pointer-events="none"/>
  <text class="fig-note" x="96" y="86" text-anchor="middle">0</text>
  <text class="fig-note" x="136" y="86" text-anchor="middle">0</text>
  <text class="fig-note" x="176" y="86" text-anchor="middle">0</text>
  <text class="fig-text" x="216" y="86" text-anchor="middle">1</text>
  <text class="fig-note" x="256" y="86" text-anchor="middle">−4</text>
  <path class="fig-line" d="M78 30 h-4 v60 h4 M274 30 h4 v60 h-4"/>
  <text class="fig-note" x="96" y="110" text-anchor="middle">pivot</text>
  <text class="fig-text" x="136" y="110" text-anchor="middle">free</text>
  <text class="fig-note" x="176" y="110" text-anchor="middle">pivot</text>
  <text class="fig-note" x="216" y="110" text-anchor="middle">pivot</text>
  <text class="fig-text" x="256" y="110" text-anchor="middle">free</text>
</svg>
```

```html figure=back
<svg viewBox="0 0 300 224" role="img" aria-label="Four steps. Name the free variables: x2 equals a, x5 equals b. Row 3, x4 minus 4 x5 equals 0, gives x4 equals 4b. Row 2, x3 plus 9 x5 equals 0, gives x3 equals minus 9b. Row 1, x1 plus 3 x2 plus 3 x5 equals 0, gives x1 equals minus 3a minus 3b.">
  <style>.back-box { fill: var(--surface); stroke: var(--accent); } .back-ask { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="8" y="18">1  name the free variables</text>
  <rect class="back-box" x="40" y="26" width="130" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="41">x<tspan dy="3">2</tspan><tspan dy="-3"> = a,  x</tspan><tspan dy="3">5</tspan><tspan dy="-3"> = b</tspan></text>
  <path class="fig-line" d="M8 56 H292"/>
  <text class="fig-note" x="8" y="74">2  row 3: x<tspan dy="3">4</tspan><tspan dy="-3"> − 4x</tspan><tspan dy="3">5</tspan><tspan dy="-3"> = 0</tspan></text>
  <rect class="back-box" x="40" y="82" width="71" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="97">x<tspan dy="3">4</tspan><tspan dy="-3"> = 4b</tspan></text>
  <path class="fig-line" d="M8 112 H292"/>
  <text class="fig-note" x="8" y="130">3  row 2: x<tspan dy="3">3</tspan><tspan dy="-3"> + 9x</tspan><tspan dy="3">5</tspan><tspan dy="-3"> = 0</tspan></text>
  <rect class="back-box" x="40" y="138" width="77" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="153">x<tspan dy="3">3</tspan><tspan dy="-3"> = −9b</tspan></text>
  <path class="fig-line" d="M8 168 H292"/>
  <text class="fig-note" x="8" y="186">4  row 1: x<tspan dy="3">1</tspan><tspan dy="-3"> + 3x</tspan><tspan dy="3">2</tspan><tspan dy="-3"> + 3x</tspan><tspan dy="3">5</tspan><tspan dy="-3"> = 0</tspan></text>
  <rect class="back-box" x="40" y="194" width="110" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="209">x<tspan dy="3">1</tspan><tspan dy="-3"> = −3a − 3b</tspan></text>
</svg>
```

```html figure=split
<svg viewBox="0 0 300 196" role="img" aria-label="The solution x1 to x5 equals minus 3a minus 3b, a, minus 9b, 4b, b, split into an a part, minus 3a, a, 0, 0, 0, and a b part, minus 3b, 0, minus 9b, 4b, b. Taking out a and b leaves a times (minus 3, 1, 0, 0, 0) plus b times (minus 3, 0, minus 9, 4, 1).">
  <style>.split-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="104" y="16" text-anchor="middle">value</text>
  <text class="fig-note" x="150" y="16" text-anchor="middle">=</text>
  <text class="fig-text" x="196" y="16" text-anchor="middle">a part</text>
  <text class="fig-note" x="228" y="16" text-anchor="middle">+</text>
  <text class="fig-text" x="260" y="16" text-anchor="middle">b part</text>
  <path class="fig-line" d="M8 24 H292"/>
  <text class="fig-note" x="24" y="42" text-anchor="middle">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="104" y="42" text-anchor="middle">−3a − 3b</text>
  <text class="fig-text" x="196" y="42" text-anchor="middle">−3a</text>
  <text class="fig-text" x="260" y="42" text-anchor="middle">−3b</text>
  <text class="fig-note" x="24" y="60" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="104" y="60" text-anchor="middle">a</text>
  <text class="fig-text" x="196" y="60" text-anchor="middle">a</text>
  <text class="fig-note" x="260" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="24" y="78" text-anchor="middle">x<tspan dy="3">3</tspan></text>
  <text class="fig-note" x="104" y="78" text-anchor="middle">−9b</text>
  <text class="fig-note" x="196" y="78" text-anchor="middle">0</text>
  <text class="fig-text" x="260" y="78" text-anchor="middle">−9b</text>
  <text class="fig-note" x="24" y="96" text-anchor="middle">x<tspan dy="3">4</tspan></text>
  <text class="fig-note" x="104" y="96" text-anchor="middle">4b</text>
  <text class="fig-note" x="196" y="96" text-anchor="middle">0</text>
  <text class="fig-text" x="260" y="96" text-anchor="middle">4b</text>
  <text class="fig-note" x="24" y="114" text-anchor="middle">x<tspan dy="3">5</tspan></text>
  <text class="fig-note" x="104" y="114" text-anchor="middle">b</text>
  <text class="fig-note" x="196" y="114" text-anchor="middle">0</text>
  <text class="fig-text" x="260" y="114" text-anchor="middle">b</text>
  <path class="fig-line" d="M8 128 H292"/>
  <rect class="split-box" x="40" y="138" width="190" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="153">a(−3, 1, 0, 0, 0)</text>
  <rect class="split-box" x="40" y="166" width="190" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="181">b(−3, 0, −9, 4, 1)</text>
</svg>
```

```html figure=cols
<svg viewBox="0 0 300 208" role="img" aria-label="A times x written as weights on the columns of A. Columns: (1, 0, 0), (3, 0, 0), (0, 1, 0), (0, 0, 1), (3, 9, minus 4). Weights 3, minus 1, 0, 0, 0 give 3 times column 1 minus column 2, which is the zero vector. Weights 3, 0, 9, minus 4, minus 1 give (3, 9, minus 4) minus column 5, which is also the zero vector.">
  <style>.cols-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="18">1  weights (3, −1, 0, 0, 0)</text>
  <text class="fig-text" x="32" y="38" text-anchor="middle">3</text>
  <path class="fig-line" d="M21 46 h-4 v52 h4 M43 46 h4 v52 h-4"/>
  <text class="fig-text" x="32" y="60" text-anchor="middle">1</text>
  <text class="fig-text" x="32" y="76" text-anchor="middle">0</text>
  <text class="fig-text" x="32" y="92" text-anchor="middle">0</text>
  <text class="fig-note" x="54" y="76" text-anchor="middle">+</text>
  <text class="fig-text" x="76" y="38" text-anchor="middle">−1</text>
  <path class="fig-line" d="M65 46 h-4 v52 h4 M87 46 h4 v52 h-4"/>
  <text class="fig-text" x="76" y="60" text-anchor="middle">3</text>
  <text class="fig-text" x="76" y="76" text-anchor="middle">0</text>
  <text class="fig-text" x="76" y="92" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="76" text-anchor="middle">+</text>
  <text class="fig-note" x="120" y="38" text-anchor="middle">0</text>
  <path class="fig-line" d="M109 46 h-4 v52 h4 M131 46 h4 v52 h-4"/>
  <text class="fig-note" x="120" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="120" y="76" text-anchor="middle">1</text>
  <text class="fig-note" x="120" y="92" text-anchor="middle">0</text>
  <text class="fig-note" x="142" y="76" text-anchor="middle">+</text>
  <text class="fig-note" x="164" y="38" text-anchor="middle">0</text>
  <path class="fig-line" d="M153 46 h-4 v52 h4 M175 46 h4 v52 h-4"/>
  <text class="fig-note" x="164" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="164" y="76" text-anchor="middle">0</text>
  <text class="fig-note" x="164" y="92" text-anchor="middle">1</text>
  <text class="fig-note" x="186" y="76" text-anchor="middle">+</text>
  <text class="fig-note" x="208" y="38" text-anchor="middle">0</text>
  <path class="fig-line" d="M197 46 h-4 v52 h4 M219 46 h4 v52 h-4"/>
  <text class="fig-note" x="208" y="60" text-anchor="middle">3</text>
  <text class="fig-note" x="208" y="76" text-anchor="middle">9</text>
  <text class="fig-note" x="208" y="92" text-anchor="middle">−4</text>
  <text class="fig-text" x="236" y="76" text-anchor="middle">=</text>
  <rect class="cols-box" x="254" y="46" width="28" height="52" rx="4" pointer-events="none"/>
  <text class="fig-text" x="268" y="60" text-anchor="middle">0</text>
  <text class="fig-text" x="268" y="76" text-anchor="middle">0</text>
  <text class="fig-text" x="268" y="92" text-anchor="middle">0</text>
  <path class="fig-line" d="M8 104 H292"/>
  <text class="fig-note" x="8" y="122">2  weights (3, 0, 9, −4, −1)</text>
  <text class="fig-text" x="32" y="142" text-anchor="middle">3</text>
  <path class="fig-line" d="M21 150 h-4 v52 h4 M43 150 h4 v52 h-4"/>
  <text class="fig-text" x="32" y="164" text-anchor="middle">1</text>
  <text class="fig-text" x="32" y="180" text-anchor="middle">0</text>
  <text class="fig-text" x="32" y="196" text-anchor="middle">0</text>
  <text class="fig-note" x="54" y="180" text-anchor="middle">+</text>
  <text class="fig-note" x="76" y="142" text-anchor="middle">0</text>
  <path class="fig-line" d="M65 150 h-4 v52 h4 M87 150 h4 v52 h-4"/>
  <text class="fig-note" x="76" y="164" text-anchor="middle">3</text>
  <text class="fig-note" x="76" y="180" text-anchor="middle">0</text>
  <text class="fig-note" x="76" y="196" text-anchor="middle">0</text>
  <text class="fig-note" x="98" y="180" text-anchor="middle">+</text>
  <text class="fig-text" x="120" y="142" text-anchor="middle">9</text>
  <path class="fig-line" d="M109 150 h-4 v52 h4 M131 150 h4 v52 h-4"/>
  <text class="fig-text" x="120" y="164" text-anchor="middle">0</text>
  <text class="fig-text" x="120" y="180" text-anchor="middle">1</text>
  <text class="fig-text" x="120" y="196" text-anchor="middle">0</text>
  <text class="fig-note" x="142" y="180" text-anchor="middle">+</text>
  <text class="fig-text" x="164" y="142" text-anchor="middle">−4</text>
  <path class="fig-line" d="M153 150 h-4 v52 h4 M175 150 h4 v52 h-4"/>
  <text class="fig-text" x="164" y="164" text-anchor="middle">0</text>
  <text class="fig-text" x="164" y="180" text-anchor="middle">0</text>
  <text class="fig-text" x="164" y="196" text-anchor="middle">1</text>
  <text class="fig-note" x="186" y="180" text-anchor="middle">+</text>
  <text class="fig-text" x="208" y="142" text-anchor="middle">−1</text>
  <path class="fig-line" d="M197 150 h-4 v52 h4 M219 150 h4 v52 h-4"/>
  <text class="fig-text" x="208" y="164" text-anchor="middle">3</text>
  <text class="fig-text" x="208" y="180" text-anchor="middle">9</text>
  <text class="fig-text" x="208" y="196" text-anchor="middle">−4</text>
  <text class="fig-text" x="236" y="180" text-anchor="middle">=</text>
  <rect class="cols-box" x="254" y="150" width="28" height="52" rx="4" pointer-events="none"/>
  <text class="fig-text" x="268" y="164" text-anchor="middle">0</text>
  <text class="fig-text" x="268" y="180" text-anchor="middle">0</text>
  <text class="fig-text" x="268" y="196" text-anchor="middle">0</text>
</svg>
```

```html figure=yours
<svg viewBox="0 0 300 224" role="img" aria-label="Four steps for the matrix with rows 1, 2, 0, minus 1; 0, 0, 1, 3; and a zero row. Step 1: name the free variables x2 equals s and x4 equals t. Step 2: row 2, x3 plus 3 x4 equals 0, gives x3 equals minus 3t. Step 3, left to the reader: row 1 gives x1. Step 4, left to the reader: split x into an s part and a t part.">
  <style>.yours-box { fill: var(--surface); stroke: var(--accent); } .yours-ask { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="8" y="18">1  name the free variables</text>
  <rect class="yours-box" x="40" y="26" width="130" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="41">x<tspan dy="3">2</tspan><tspan dy="-3"> = s,  x</tspan><tspan dy="3">4</tspan><tspan dy="-3"> = t</tspan></text>
  <path class="fig-line" d="M8 56 H292"/>
  <text class="fig-note" x="8" y="74">2  row 2: x<tspan dy="3">3</tspan><tspan dy="-3"> + 3x</tspan><tspan dy="3">4</tspan><tspan dy="-3"> = 0</tspan></text>
  <rect class="yours-box" x="40" y="82" width="77" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="48" y="97">x<tspan dy="3">3</tspan><tspan dy="-3"> = −3t</tspan></text>
  <path class="fig-line" d="M8 112 H292"/>
  <text class="fig-note" x="8" y="130">3  your turn: row 1</text>
  <rect class="yours-ask" x="40" y="138" width="64" height="22" rx="4" pointer-events="none"/>
  <text class="fig-note" x="48" y="153">x<tspan dy="3">1</tspan><tspan dy="-3"> = ?</tspan></text>
  <path class="fig-line" d="M8 168 H292"/>
  <text class="fig-note" x="8" y="186">4  your turn: split</text>
  <rect class="yours-ask" x="40" y="194" width="117" height="22" rx="4" pointer-events="none"/>
  <text class="fig-note" x="48" y="209">x = s(?) + t(?)</text>
</svg>
```

```html figure=shift
<svg viewBox="0 0 300 155" role="img" aria-label="The line x plus 2y equals 0 through the origin, and the parallel line x plus 2y equals 4. An arrow p from the origin to (2, 1) moves the first line onto the second. The point h equals (minus 2, 1) on the first line moves to p plus h equals (0, 2) on the second, and (2, minus 1) moves to (4, 0).">
  <defs><marker id="shift-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <style>.shift-h { fill: none; stroke: var(--fg); stroke-width: 1.5; } .shift-b { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; } .shift-p { fill: none; stroke: var(--accent); stroke-width: 1.5; } .shift-q { fill: none; stroke: var(--muted); stroke-width: 1; } .shift-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .shift-dot { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M15 100 H285 M120 10 V145"/>
  <path class="shift-h" d="M15 47.5 L210 145"/>
  <path class="shift-b" d="M285 122.5 L60 10"/>
  <path class="shift-p" d="M124.5 97.8 L175.5 72.2" marker-end="url(#shift-arrow)"/>
  <path class="shift-q" d="M64.5 67.8 L115.5 42.2" marker-end="url(#shift-arrow)"/>
  <path class="shift-q" d="M184.5 127.8 L235.5 102.2" marker-end="url(#shift-arrow)"/>
  <circle class="shift-dot" cx="120" cy="100" r="3.5"/>
  <circle class="shift-dot" cx="60" cy="70" r="3.5"/>
  <circle class="shift-dot" cx="180" cy="130" r="3.5"/>
  <circle class="shift-pt" cx="180" cy="70" r="3.5"/>
  <circle class="shift-pt" cx="120" cy="40" r="3.5"/>
  <circle class="shift-pt" cx="240" cy="100" r="3.5"/>
  <text class="fig-text" x="144" y="77.5" text-anchor="end">p</text>
  <text class="fig-text" x="188" y="64">p = (2, 1)</text>
  <text class="fig-note" x="60" y="62" text-anchor="middle">h</text>
  <text class="fig-note" x="126" y="32">p + h</text>
  <text class="fig-note" x="21" y="133">x + 2y = 0</text>
  <text class="fig-note" x="198" y="22">x + 2y = 4</text>
</svg>
```
