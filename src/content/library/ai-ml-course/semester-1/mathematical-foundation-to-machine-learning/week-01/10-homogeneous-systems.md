---
title: "[Draft] Homogeneous systems: Ax = 0"
date: 2026-10-25
description: "What changes when every right-hand side of a system is zero: why such a system always has a solution, when zero is its only solution, how to write all of them, and how they make up part of the solutions of every system with the same matrix."
---

A homogeneous system is a system of linear equations whose right-hand sides are all zero, written $Ax = 0$. A solution $h$ of it is a change that can be added to the unknowns of any system with the same matrix $A$ without changing a single left side, since $A(x + h) = Ax + Ah = Ax$. Machine learning meets this in linear regression: if a non-zero vector $v$ gives $Xv = 0$ for the data matrix $X$, then adding $v$ to the weights changes no prediction, so the best weights are not unique. That is why the closed form needs data with no redundant columns ([The closed form solution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/)). The same equation comes back in week 2, where the set of all its solutions is called the null space, and in week 4, for eigenvectors: the vectors a matrix only scales.

## Homogeneous and non-homogeneous

A system $Ax = b$ is **non-homogeneous** (also called inhomogeneous) when at least one entry of $b$ is not zero, and **homogeneous** when every entry of $b$ is zero. Here $A$ is the coefficient matrix, $x$ the column of unknowns and $b$ the column of right-hand sides, as in post 05 ([Writing a system as a matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/)). The zero on the right of $Ax = 0$ is a column of zeros, one for each equation:

$$
Ax = \mathbf{0} = \begin{bmatrix} 0 \\ 0 \\ \vdots \\ 0 \end{bmatrix}
$$

One way to read $b$ is as an outside force acting on the system: the left sides describe the system, and $b$ is what is pushed onto it from outside. A homogeneous system is the same system with no outside force.

The three pairs of lines from post 04 ([Systems of linear equations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/)) show what removing $b$ does. Keep each left side and set each right side to 0. Before looking at the figure, predict how many solutions each pair has then.

$$
\begin{aligned}
\text{1:}\quad x - 2y &= 4, & x + 2y &= 2 \\
\text{2:}\quad x + 2y &= 4, & x + 2y &= 6 \\
\text{3:}\quad x + 2y &= 4, & 2x + 4y &= 8
\end{aligned}
$$

```figure
kinds
The same left sides, with their own right sides (left) and with every right side 0 (right). Solid is the first equation, dashed the second. With zeros, every line passes through the origin. Pair 2 had no solution; with zeros its two lines become one.
```

The point $(0, 0)$ makes every left side 0, so every line of a homogeneous system passes through the origin. Two lines through the same point can never be parallel: either they cross there, or they are one line. So the case "no solution" disappears, and pair 2, which had none, now has a whole line of solutions.

## Why $Ax = 0$ needs no augmented matrix

For $Ax = b$ the method so far is to build the augmented matrix $[A \mid b]$, reduce it with row operations, and compare the ranks $\rho(A)$ and $\rho(A \mid b)$ ([Rank, and telling how many solutions a system has](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/)). For $Ax = 0$ the last column of $[A \mid 0]$ is all zeros. Before reading the panels, predict what that column looks like after three row operations.

```figure
zerocol
Pair 1 reduced with b (left) and with 0 (right), by the same three operations. The last column of [A | b] changes at every step; the last column of [A | 0] stays zero.
```

Every row operation makes each new entry from entries of the same column. Swapping two rows moves the zeros, multiplying a row by $\lambda$ gives $\lambda \cdot 0 = 0$, and adding $\lambda$ times one row to another gives $0 + \lambda \cdot 0 = 0$. So no sequence of row operations can put a non-zero number in a zero column.

That has two results. The zero column never makes a row non-zero that would otherwise be zero, so

$$
\rho(A) = \rho(A \mid \mathbf{0})
$$

every time. And since the column never changes, there is no point in writing it: reduce $A$ alone and read the equations from it with 0 on every right side.

## Always consistent

A system is **consistent** when it has at least one solution, and **inconsistent** when it has none (post 07). A homogeneous system is always consistent, for a reason that needs no ranks: $x = \mathbf{0}$ solves it. Each row of $A\mathbf{0}$ is a sum of coefficients, each multiplied by 0, and that sum is 0. The rank test says the same: no solution needs $\rho(A) \neq \rho(A \mid b)$, and for a homogeneous system the two ranks are always equal. In symbols, there exists ($\exists$) at least one solution.

| Ranks | $Ax = b$ | $Ax = 0$ |
| --- | --- | --- |
| $\rho(A) \neq \rho(A \mid b)$ | no solution | cannot happen |
| equal, and $= n$ | one solution | only $x = 0$ |
| equal, and $< n$ | infinitely many | infinitely many |

## Only the zero solution, or infinitely many

What is left to decide is whether $x = \mathbf{0}$ is the only solution. The test compares $\rho(A)$ with $n$, the number of unknowns:

- If $\rho(A) = n$, every column of the reduced matrix is a pivot column, there are no free variables, and the one solution is $x = \mathbf{0}$. It is called the **trivial solution**.
- If $\rho(A) < n$, there are $n - \rho(A)$ free variables (post 06), and the system has infinitely many solutions. Every one of them except $x = \mathbf{0}$ is a **non-trivial solution**.

In the first figure, of the three pairs, pair 1 has $\rho(A) = 2 = n$, and only the origin is on both lines. Pairs 2 and 3 have $\rho(A) = 1 < 2$, and a whole line through the origin solves them.

The rank can never be more than the number of rows. So a homogeneous system with $m$ equations, fewer than its $n$ unknowns, has $\rho(A) \le m < n$, and always has non-trivial solutions. Counting equations does not settle the other cases: three equations in three unknowns can have only the trivial solution or infinitely many.

This test is used again for eigenvalues in week 4 ([Trace, eigenvalues and eigenvectors](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/)). An eigenvector is a non-zero solution of the homogeneous system $(A - \lambda I)x = \mathbf{0}$, so for a given $\lambda$ it exists only when that system's rank is less than $n$.

## A worked example

This homogeneous system in five unknowns has a coefficient matrix that is already in reduced row echelon form (post 06, [Echelon form, reduced echelon form, pivots and free variables](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/)), so no row operations are needed.

$$
A = \begin{bmatrix}
1 & 3 & 0 & 0 & 3 \\
0 & 0 & 1 & 0 & 9 \\
0 & 0 & 0 & 1 & -4
\end{bmatrix}
$$

Before reading on, find the pivot columns, the rank, and how many free variables there are.

```figure
pivots
The pivots (boxed) sit in columns 1, 3 and 4. Columns 2 and 5 have no pivot, so x2 and x5 are free. Three non-zero rows give rank 3, against five unknowns.
```

$\rho(A) = 3$ and $n = 5$, so $\rho(A) < n$: there are infinitely many solutions, with $5 - 3 = 2$ free variables. Each free variable gets a name for any real number: $x_2 = a$ and $x_5 = b$. Any letters will do (post 08 uses $\lambda$ and $\mu$); here $b$ is a number, and the right-hand side of the system is still $\mathbf{0}$. Each row of $A$, with 0 on the right, is one equation:

$$
\begin{alignedat}{6}
x_1 &{}+{}& 3x_2 & & & & &{}+{}& 3x_5 &{}={}& 0 \\
& & & & x_3 & & &{}+{}& 9x_5 &{}={}& 0 \\
& & & & & & x_4 &{}-{}& 4x_5 &{}={}& 0
\end{alignedat}
$$

Working from the bottom row up gives each pivot variable in terms of $a$ and $b$.

```figure
back
Back substitution, one row per step. Each row has one pivot variable, which moves to the left alone; the free variables, already named, go to the right.
```

Putting the five values in one column, and then sorting each entry into the part with $a$ and the part with $b$:

```figure
split
Each entry splits into an a part and a b part. Taking a and b out as factors leaves two fixed vectors.
```

$$
x = a \begin{bmatrix} -3 \\ 1 \\ 0 \\ 0 \\ 0 \end{bmatrix}
+ b \begin{bmatrix} -3 \\ 0 \\ -9 \\ 4 \\ 1 \end{bmatrix}
$$

Every choice of the two numbers $a$ and $b$ gives one solution, and every solution comes from one choice. The same set can be written with the signs taken out: $x$ is $-a\,(3, -1, 0, 0, 0)$ plus $-b\,(3, 0, 9, -4, -1)$. Renaming $\lambda_1 = -a$ and $\lambda_2 = -b$ gives the solution set in the form

$$
\left\{ x \in \mathbb{R}^5 : x =
\lambda_1 \begin{bmatrix} 3 \\ -1 \\ 0 \\ 0 \\ 0 \end{bmatrix}
+ \lambda_2 \begin{bmatrix} 3 \\ 0 \\ 9 \\ -4 \\ -1 \end{bmatrix},
\ \lambda_1, \lambda_2 \in \mathbb{R} \right\}
$$

Read it as: the set of all vectors $x$ with five real entries ($x \in \mathbb{R}^5$, said "x in R five") that can be written this way, for any real numbers $\lambda_1$ and $\lambda_2$. The answer to a system with infinitely many solutions is written as a set like this, since no single vector is the answer.

One question on the renaming: why may $-a$ be replaced by $\lambda_1$ without losing or adding any solution?

> **Answers.**
>
> $a$ takes every real value, so $-a$ also takes every real value, each exactly once. Writing $\lambda_1$ for $-a$ describes the same set of vectors; only the name of the number has changed.

### Checking the two vectors

Each of the two fixed vectors is itself a solution: it is the choice $\lambda_1 = 1, \lambda_2 = 0$ or $\lambda_1 = 0, \lambda_2 = 1$. To check one, multiply $A$ by it. $Ax$ is also $x_1$ times column 1 of $A$, plus $x_2$ times column 2, and so on, so the check asks whether those multiples of the columns add up to zero.

```figure
cols
Each vector's entries are weights on the columns of A. Three times column 1 cancels column 2. Three times column 1, nine times column 3 and minus four times column 4 add up to column 5, which the weight −1 cancels.
```

This also shows where the vectors come from. Each free column is a combination of the pivot columns to its left; that combination minus the free column is zero, and its weights are a solution.

Since $A$ times each vector is $\mathbf{0}$, $A$ times any combination is too: $A(\lambda_1 u + \lambda_2 w) = \lambda_1 Au + \lambda_2 Aw = \mathbf{0}$, where $u$ and $w$ are the two vectors. So any combination of two solutions of $Ax = 0$ is a solution. The same steps, written as a loop, build one vector for each free column of a reduced matrix:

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

### One for you to finish

This matrix is also in reduced row echelon form, and its system is $Ax = 0$. The first steps are done; finish the last one and write the solution set.

$$
A = \begin{bmatrix}
1 & 2 & 0 & -1 \\
0 & 0 & 1 & 3 \\
0 & 0 & 0 & 0
\end{bmatrix}
$$

```figure
yours
Pivots in columns 1 and 3, so x2 and x4 are free. Row 2 is done. Row 1 and the solution set are left to you.
```

> **Answers.**
>
> Row 1 is $x_1 + 2x_2 - x_4 = 0$, so $x_1 = -2s + t$. The solution set is all $x = s(-2, 1, 0, 0) + t(1, 0, -3, 1)$ for real $s$ and $t$. Check the second vector: row 1 gives $1 + 0 - 1 = 0$ and row 2 gives $-3 + 3 = 0$. The zero row adds no equation, and $\rho(A) = 2 < 4$.

## The direction part of every general solution

The solutions of $Ax = 0$ are part of the solutions of $Ax = b$ for every $b$ with the same $A$. Suppose $p$ is one solution of $Ax = b$ and $h$ is any solution of $Ax = 0$. Then

$$
A(p + h) = Ap + Ah = b + \mathbf{0} = b,
$$

so $p + h$ also solves $Ax = b$. The other way round, if $q$ is any solution of $Ax = b$, then

$$
\begin{aligned}
A(q - p) &= Aq - Ap \\
&= b - b = \mathbf{0},
\end{aligned}
$$

so $q$ is $p$ plus a solution of $Ax = 0$. The solutions of $Ax = b$ are therefore exactly the solutions of $Ax = 0$, each moved by the same vector $p$.

```figure
shift
x + 2y = 0 is a line through the origin. Adding the one solution p = (2, 1) of x + 2y = 4 to each of its points gives the parallel line x + 2y = 4. The direction h = (−2, 1) is the same on both.
```

This is the general solution of post 08 ([Particular and general solutions](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/08-particular-and-general-solutions/)). There, the system reduced to $x_1 = 42 - 8\lambda + 4\mu$ and $x_2 = 8 - 2\lambda - 12\mu$, and with $-\lambda$ renamed $\lambda_1$ the general solution is

$$
x = \begin{bmatrix} 42 \\ 8 \\ 0 \\ 0 \end{bmatrix}
+ \lambda_1 \begin{bmatrix} 8 \\ 2 \\ -1 \\ 0 \end{bmatrix}
+ \mu \begin{bmatrix} 4 \\ -12 \\ 0 \\ 1 \end{bmatrix}
$$

The first vector is the particular solution $p$. The two terms with $\lambda_1$ and $\mu$ are the general solution of the same equations with every right side 0. For a homogeneous system no particular vector is needed, because $\mathbf{0}$ is a particular solution and adding it changes nothing. That is why the worked example above has only the two terms with $\lambda_1$ and $\lambda_2$.

The set of all solutions of $Ax = 0$ has its own name, the **null space** of $A$, and week 2 studies it as a space of its own ([Subspaces, and the null space of a matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/)).

## Symbols

| Symbol | Said | Means |
| --- | --- | --- |
| $\mathbf{0}$ | "zero vector" | a column of zeros |
| $\rho(A)$ | "rho of A", "rank of A" | the number of non-zero rows after reduction |
| $n$, $m$ | "n", "m" | the number of unknowns; of equations |
| $a$, $b$ | "a", "b" | in the worked example, the values named for $x_2$ and $x_5$ |
| $\lambda_1$, $\lambda_2$ | "lambda one", "lambda two" | any real numbers, one for each free variable |
| $\mathbb{R}^5$ | "R five" | all columns of five real numbers |

## What to remember

- $Ax = 0$ is homogeneous; $Ax = b$ with some non-zero entry in $b$ is non-homogeneous.
- A zero column stays zero under every row operation, so $\rho(A) = \rho(A \mid \mathbf{0})$ and the augmented matrix is not needed.
- A homogeneous system always has the solution $x = \mathbf{0}$, so it is always consistent.
- If $\rho(A) = n$, the zero (trivial) solution is the only one. If $\rho(A) < n$, there are $n - \rho(A)$ free variables and infinitely many solutions. Fewer equations than unknowns always gives infinitely many.
- Name the free variables, solve each row for its pivot variable, and split the result into one vector for each free variable. The solution set is every combination of those vectors.
- The solutions of $Ax = b$ are one particular solution plus every solution of $Ax = 0$.

## Test yourself

1. Say how many solutions each homogeneous system has, and why, without solving. (a) $A$ is $3 \times 3$ and its reduced form has three pivots. (b) Two equations in three unknowns. (c) $A$ is $4 \times 6$ with $\rho(A) = 4$: how many free variables?
2. Solve $x_1 + x_2 - x_3 = 0$, $x_2 + 2x_3 = 0$ and write the solution set.
3. Sketch two homogeneous equations in $x$ and $y$ whose solutions form a line, and on the same axes the solutions of the same left sides with right sides $(3, 6)$.
4. Find the error: "$Ax = 0$ has the solution $x = 0$, so it has a unique solution."
5. Build a homogeneous system of two equations in three unknowns whose solutions are exactly the multiples of $(1, 1, 1)$.
6. From post 04: the pair $x + 2y = 4$, $x + 2y = 6$ has no solution. How many does $x + 2y = 0$, $x + 2y = 0$ have, and why can the answer never be "none"?

> **Answers.**
>
> 1. (a) Only the trivial solution: $\rho(A) = 3 = n$. (b) Infinitely many: $\rho(A) \le 2 < 3$. (c) $6 - 4 = 2$ free variables, so infinitely many solutions.
> 2. $x_3$ is free; call it $t$. Row 2 gives $x_2 = -2t$, row 1 gives $x_1 = -x_2 + x_3 = 3t$. The set is all $x = t(3, -2, 1)$ for real $t$. Check: $3 - 2 - 1 = 0$ and $-2 + 2 = 0$.
> 3. For example $x + y = 0$ and $2x + 2y = 0$: one line through the origin. With right sides 3 and 6 the equations are $x + y = 3$ and $2x + 2y = 6$, the same line moved to pass through $(3, 0)$, parallel to the first.
> 4. Having the zero solution says the system is consistent, not that zero is the only solution. That depends on the rank: only when $\rho(A) = n$ is zero the only one.
> 5. One way: $x_1 - x_2 = 0$ and $x_2 - x_3 = 0$. Pivots in columns 1 and 2, $x_3 = t$ free, so $x_2 = t$ and $x_1 = t$: all multiples of $(1, 1, 1)$.
> 6. Infinitely many: both equations are the line $x + 2y = 0$. The answer is never "none" because $(0, 0)$ solves every homogeneous system.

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
