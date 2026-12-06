---
title: "[Draft] A 3 by 3 example, and algebraic and geometric multiplicity"
date: 2026-11-22
description: "The eigenvalues and eigenvectors of a 3 by 3 matrix worked in full, the line and the plane its eigenvectors fill, and the two ways of counting a repeated eigenvalue, which do not always agree."
---

An eigenvector of a square matrix $A$ is a non-zero vector that $A$ only stretches or shrinks, $Ax = \lambda x$, and the number $\lambda$ is its eigenvalue ([Trace, eigenvalues and eigenvectors](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/03-trace-eigenvalues-and-eigenvectors/) defines both and gives the procedure). Machine learning uses them on matrices built from data: principal component analysis, which turns many columns into a few new ones, takes the eigenvectors of such a matrix with the largest eigenvalues ([Feature engineering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/) names it). On a $3 \times 3$ matrix the determinant takes more care than on a $2 \times 2$, and here one eigenvalue comes out twice. A repeated eigenvalue raises a question with two answers: how many times it counts as a root, and how many independent eigenvectors it has.

## The matrix, and the determinant to set to zero

The matrix is

$$
A = \begin{bmatrix} 5 & 4 & 2 \\ 4 & 5 & 2 \\ 2 & 2 & 2 \end{bmatrix}.
$$

Its eigenvalues are the numbers $\lambda$ (said "lambda") that make $A - \lambda I$ singular, so that $(A - \lambda I)x = 0$ has a solution other than $x = 0$: the values that make this determinant 0.

$$
\begin{aligned}
&|A - \lambda I| \\
&= \begin{vmatrix} 5 - \lambda & 4 & 2 \\ 4 & 5 - \lambda & 2 \\ 2 & 2 & 2 - \lambda \end{vmatrix}
\end{aligned}
$$

$I$ is the $3 \times 3$ identity matrix, so subtracting $\lambda I$ changes only the diagonal, and the vertical bars mean the determinant. Expanded as it stands, every term carries $\lambda$, and the cubic that comes out has to be factored by guessing a root.

## Making zeros before expanding

Two operations, one on the rows and one on the columns, turn two entries of the first row into 0 without changing the value of the determinant.

```figure
simp
Step 1 subtracts row 2 from row 1. The new row 1 holds 1 − λ and λ − 1, which add to 0, so step 2 adds column 1 to column 2. The first row is then 1 − λ, 0, 0.
```

Step 1 is allowed because adding a multiple of one row to another leaves a determinant unchanged ([What row operations do to a determinant](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/)). Step 2 is the same operation on columns, allowed because a determinant equals the determinant of the transpose, $|A| = |A^\top|$: adding column 1 to column 2 of a matrix is adding row 1 to row 2 of its transpose. All three rules for rows hold for columns: adding a multiple of one column to another changes nothing, swapping two columns flips the sign, and multiplying a column by $k$ multiplies the determinant by $k$.

## Expanding along the first row

A row with two zeros is the best row to expand along, since a term whose entry is 0 is 0 whatever its cofactor is ([The determinant: minors, cofactors and expansion](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/)).

```figure
expand
Expanding along row 1. The first entry keeps the 2 by 2 determinant left when its row and column are struck out. The other two entries are 0, so their terms vanish and their minors need not be worked out.
```

The minor in the square brackets is a quadratic, and it factors:

$$
\begin{aligned}
&(9 - \lambda)(2 - \lambda) - 8 \\
&= \lambda^2 - 11\lambda + 18 - 8 \\
&= \lambda^2 - 11\lambda + 10 \\
&= (\lambda - 10)(\lambda - 1)
\end{aligned}
$$

So the whole determinant, the characteristic polynomial of $A$, is

$$
\begin{aligned}
&|A - \lambda I| \\
&= (1 - \lambda)(\lambda - 10)(\lambda - 1) \\
&= -(\lambda - 10)(\lambda - 1)^2
\end{aligned}
$$

It is 0 at $\lambda = 10$ and at $\lambda = 1$. The value 1 comes from two different factors, so it is a root twice, and the square on $(\lambda - 1)$ records the repeat. Listed in decreasing order, as eigenvalues are listed from here on, they are

$$
\lambda = 10,\ 1,\ 1.
$$

Two checks need no further working: the eigenvalues of any square matrix, each counted as often as it repeats, add up to its trace (the sum of the diagonal, here $5 + 5 + 2$) and multiply to its determinant.

$$
\begin{aligned}
10 + 1 + 1 &= 12 = \operatorname{tr} A \\
10 \times 1 \times 1 &= 10 = |A|
\end{aligned}
$$

The determinant of $A$ itself, expanded along row 1, is

$$
\begin{aligned}
|A| &= 5(10 - 4) \\
&\quad - 4(8 - 4) \\
&\quad + 2(8 - 10) \\
&= 30 - 16 - 4 = 10
\end{aligned}
$$

## The eigenvector for 10

The eigenvectors come from $(A - \lambda I)x = 0$ with the original matrix $A - \lambda I$. The column operation of the last section kept the determinant but changed which vectors the matrix sends to zero: at $\lambda = 10$ the simplified matrix has first row $(-9, 0, 0)$, which sends the eigenvector found below, $(2, 2, 1)$, to $-18$ in its first entry and not to 0.

A row operation turns a right side of zeros into zeros again, so the panels show only the matrix. Adding three times row 3 to row 1 puts a 1 in the top left corner in place of $-5$, which makes the rest of the reduction easier.

```figure
ten
Row reduction of A − 10I, one operation per panel, the changed rows boxed. The last row becomes all zeros, so the system has a free unknown and a non-zero solution.
```

The zero row is also a check: $\lambda = 10$ makes $A - 10I$ singular, so elimination must reach a row of zeros, and if it did not, the eigenvalue would be wrong. Any order of operations reaches an echelon form with the same solutions: adding row 1 to row 2 instead gives the row $(-1, -1, 4)$, which after a change of sign also starts with 1.

Columns 1 and 2 hold pivots and column 3 does not, so $x_3$ is free ([Echelon forms, pivots and free variables](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/)). Put $x_3 = k$, any real number, and work upwards from rows 2 and 1, $x_2 - 2x_3 = 0$ and $x_1 + 10x_2 - 22x_3 = 0$:

$$
\begin{aligned}
x_2 &= 2x_3 = 2k \\
x_1 &= -10x_2 + 22x_3 \\
&= -20k + 22k = 2k
\end{aligned}
$$

$$
x = \begin{bmatrix} 2k \\ 2k \\ k \end{bmatrix} = k \begin{bmatrix} 2 \\ 2 \\ 1 \end{bmatrix}
$$

Taking $k = 1$, an eigenvector for 10 is $(2, 2, 1)$, and every non-zero multiple of it is one too. Multiplying checks it:

$$
\begin{aligned}
A \begin{bmatrix} 2 \\ 2 \\ 1 \end{bmatrix} &= \begin{bmatrix} 10 + 8 + 2 \\ 8 + 10 + 2 \\ 4 + 4 + 2 \end{bmatrix} \\
&= 10 \begin{bmatrix} 2 \\ 2 \\ 1 \end{bmatrix}
\end{aligned}
$$

One question on the first panel: replacing row 1 by $R_1 + 3R_3$ changes the matrix. Why do the solutions stay the same?

> **Answers.**
>
> Any $x$ that makes rows 1 and 3 equal to 0 also makes row 1 plus three times row 3 equal to 0. The step can be undone by subtracting three times row 3 again, so no solution is gained or lost.

## The eigenvectors for 1

The eigenvalue 1 appears twice in the list, but it is one value, so its system is solved once. The figure does the first steps; finish the last one before opening the answer.

```figure
one
Rows 1 and 2 of A − I are equal, and row 3 is half of row 1, so two operations clear both. One equation is left, with two free unknowns. The last panel is for you: split the solution into a part for each free unknown.
```

The operation $R_3 \to 2R_3 - R_1$ doubles row 3 on the way. Doubling a row would double a determinant, but it does not change which $x$ solve a system, so it is free to use here.

> **Answers.**
>
> $$
> \begin{aligned}
> &\begin{bmatrix} -c_1 - \tfrac12 c_2 \\ c_1 \\ c_2 \end{bmatrix} \\
> &= \begin{bmatrix} -c_1 \\ c_1 \\ 0 \end{bmatrix} + \begin{bmatrix} -\tfrac12 c_2 \\ 0 \\ c_2 \end{bmatrix} \\
> &= -c_1 \begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix} - \frac{c_2}{2} \begin{bmatrix} 1 \\ 0 \\ -2 \end{bmatrix}
> \end{aligned}
> $$
>
> Taking out $-\tfrac{c_2}{2}$ from the second part keeps fractions out of the vector: $-\tfrac{c_2}{2} \times 1 = -\tfrac12 c_2$, $-\tfrac{c_2}{2} \times 0 = 0$ and $-\tfrac{c_2}{2} \times (-2) = c_2$.

Every solution is a combination of two fixed vectors, $(1, -1, 0)$ and $(1, 0, -2)$, and those two are the eigenvectors for 1. Both come back unchanged, as $\lambda = 1$ requires:

$$
\begin{aligned}
A \begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix} &= \begin{bmatrix} 5 - 4 \\ 4 - 5 \\ 2 - 2 \end{bmatrix} \\
A \begin{bmatrix} 1 \\ 0 \\ -2 \end{bmatrix} &= \begin{bmatrix} 5 - 4 \\ 4 - 4 \\ 2 - 4 \end{bmatrix}
\end{aligned}
$$

Neither is a multiple of the other, so they are linearly independent ([Linear combinations and linear independence](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/)).

## A line and a plane

The eigenspace of an eigenvalue, $E_\lambda$ (said "E lambda"), is every solution of $(A - \lambda I)x = 0$: all the eigenvectors for $\lambda$ together with the zero vector. It is the null space of $A - \lambda I$ ([Subspaces, and the null space of a matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/)). The zero vector is not an eigenvector, but the set needs it to be a subspace, closed under adding and scaling.

$$
E_{10} = \left\{ k \begin{bmatrix} 2 \\ 2 \\ 1 \end{bmatrix} : k \in \mathbb{R} \right\}
$$

$$
\begin{aligned}
E_1 = \Big\{\, & s \begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix} + t \begin{bmatrix} 1 \\ 0 \\ -2 \end{bmatrix} \\
& : s, t \in \mathbb{R} \Big\}
\end{aligned}
$$

$k$, $s$ and $t$ are any real numbers, 0 included, so the eigenvectors are the members with $k \neq 0$ in $E_{10}$, and those with $s$ and $t$ not both 0 in $E_1$. One of them may be 0: $s = 0$, $t = 1$ gives $(1, 0, -2)$ itself. The letters $s$ and $t$ avoid reusing $\lambda$, which names the eigenvalue.

$E_{10}$ is a line through the origin. $E_1$ is a plane through the origin, the solutions of the one equation left after row reduction, $2x_1 + 2x_2 + x_3 = 0$.

```figure
spaces
The two eigenspaces from two directions. On the left the plane E1 is seen edge on, as a line, and E10 crosses it at a right angle. On the right, tilted, E1 is a flat patch holding both eigenvectors for 1; E10 passes through it, dashed where it runs behind.
```

The line meets the plane at a right angle because $(2, 2, 1)$ holds the coefficients of the plane's equation: a vector $x$ is in $E_1$ exactly when its dot product with $(2, 2, 1)$ is 0. The two eigenvectors for 1 are not at a right angle to each other: their dot product is $1 \times 1 + 0 + 0 = 1$. That eigenspaces of different eigenvalues are perpendicular follows from $A$ being symmetric, which [Symmetric matrices and the spectral theorem](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/) proves. That post also shows how to pick two perpendicular vectors inside $E_1$.

## Algebraic and geometric multiplicity

A repeated eigenvalue can be counted in two ways.

- The **algebraic multiplicity** of $\lambda$ is the number of times it is a root of the characteristic polynomial: the power of its factor. In $-(\lambda - 10)(\lambda - 1)^2$, it is 1 for 10 and 2 for 1.
- The **geometric multiplicity** of $\lambda$ is the number of linearly independent eigenvectors it has: the dimension of $E_\lambda$. For 10 it is 1, a line; for 1 it is 2, a plane.

The count needs the word independent, since every non-zero multiple of an eigenvector is another and every eigenspace holds infinitely many. The count that means something is the number of free unknowns in $(A - \lambda I)x = 0$, the number of columns without a pivot.

```figure
count
The echelon forms of A − 10I and A − I. Pivot columns are boxed, free columns are marked. Three columns minus the pivots leaves one free unknown for 10 and two for 1.
```

In symbols, for an $n \times n$ matrix, with $\dim E_\lambda$ (said "dimension of E lambda") for the geometric multiplicity,

$$
\dim E_\lambda = n - \rho(A - \lambda I)
$$

where $\rho$ (said "rho") is the rank, the number of pivots ([Rank and how many solutions](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/)). This is the rank-nullity theorem of [Span, basis and dimension](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/05-basis-span-and-dimension/) applied to $A - \lambda I$: the free columns count the dimension of its null space. Here $\rho(A - 10I) = 2$ gives $3 - 2 = 1$, and $\rho(A - I) = 1$ gives $3 - 1 = 2$.

For this matrix the two counts agree for both eigenvalues. They do not always agree. For every eigenvalue of every square matrix, the geometric multiplicity is at least 1, because an eigenvalue always has an eigenvector, and at most the algebraic multiplicity. It can be less, as the last section shows.

The same counts in code, as a check on any small matrix: the rank is the number of pivots elimination finds, and the geometric multiplicity is what is left.

```js
// The rank of a matrix: reduce it to echelon form and count the pivots.
function rank(m) {
  const a = m.map(row => row.slice());           // work on a copy
  const rows = a.length, cols = a[0].length;
  let r = 0;                                      // the next pivot row
  for (let c = 0; c < cols && r < rows; c++) {
    // find a row at or below r with a non-zero entry in column c
    let p = r;
    while (p < rows && Math.abs(a[p][c]) < 1e-9) p++;
    if (p === rows) continue;                     // no pivot: c is a free column
    [a[r], a[p]] = [a[p], a[r]];                  // swap it up
    for (let i = r + 1; i < rows; i++) {          // clear the entries below
      const f = a[i][c] / a[r][c];
      for (let j = c; j < cols; j++) a[i][j] -= f * a[r][j];
    }
    r++;
  }
  return r;
}

// Geometric multiplicity: n minus the rank of A - lambda I.
function geometricMultiplicity(A, lambda) {
  const n = A.length;
  const shifted = A.map((row, i) => row.map((v, j) => (i === j ? v - lambda : v)));
  return n - rank(shifted);
}

const A = [[5, 4, 2], [4, 5, 2], [2, 2, 2]];
geometricMultiplicity(A, 10); // 1
geometricMultiplicity(A, 1);  // 2
geometricMultiplicity([[0, 1], [0, 0]], 0); // 1, though 0 is a double root
```

## The procedure, start to end

The whole method for any square matrix, as used above:

1. Write $A - \lambda I$ by subtracting $\lambda$ from each diagonal entry.
2. Set $|A - \lambda I| = 0$. Adding a multiple of one row or column to another can make zeros first; then expand along the row or column with the most zeros.
3. Solve for $\lambda$ and list the roots in decreasing order, repeats included. Check them against the trace and the determinant.
4. For each different $\lambda$, solve $(A - \lambda I)x = 0$ with the original $A - \lambda I$ by row reduction. Split the solution into one vector per free unknown: these are the independent eigenvectors.
5. They span $E_\lambda$, whose dimension $n - \rho(A - \lambda I)$ is the geometric multiplicity, at most the algebraic multiplicity from step 3.

## When eigenvectors run short

An $n \times n$ matrix has $n$ eigenvalues counted with repeats (some may be complex), but it need not have $n$ independent eigenvectors. The smallest example is $N$:

$$
\begin{aligned}
N &= \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} \\
N - \lambda I &= \begin{bmatrix} -\lambda & 1 \\ 0 & -\lambda \end{bmatrix} \\
|N - \lambda I| &= (-\lambda)^2 - 1 \times 0 \\
&= \lambda^2
\end{aligned}
$$

So $\lambda^2 = 0$ and $\lambda = 0, 0$: algebraic multiplicity 2. For $\lambda = 0$ the system is $N x = 0$:

$$
\begin{gathered}
\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} \begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} \\
0 \cdot x_1 + 1 \cdot x_2 = 0
\end{gathered}
$$

The pivot is the 1 in column 2, so $x_2 = 0$; column 1 has no pivot, so $x_1$ is free. With $x_1 = k$, every solution is $k(1, 0)$: one independent eigenvector, geometric multiplicity 1. The rank of $N - 0I$ is 1, and $2 - 1 = 1$ agrees.

A square matrix with an eigenvalue whose geometric multiplicity is less than its algebraic multiplicity is called **defective**: it does not have $n$ independent eigenvectors. $N$ is defective, and $A$ is not.

$N$ has determinant 0, but a zero determinant is not the cause. The matrix

$$
S = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}
$$

has $|S| = 1$, and its eigenvalue 1 is a double root of $(1 - \lambda)^2$. But $S - I = N$, so the eigenvectors of $S$ for 1 are the same single line, $k(1, 0)$. And the $2 \times 2$ zero matrix has determinant 0, the double eigenvalue 0, and every non-zero vector as an eigenvector: two independent ones.

```figure
shear
What N and S do to the unit square. N sends the x1 axis to 0 (eigenvalue 0) and every other vector onto it; S slides points along it. In both, the x1 axis is the only line through the origin that the matrix maps into itself.
```

| Matrix | $\lambda$ | Algebraic | Geometric |
| --- | --- | --- | --- |
| $A$, det 10 | 10 | 1 | 1 |
| $A$, det 10 | 1 | 2 | 2 |
| $N$, det 0 | 0 | 2 | 1 |
| $S$, det 1 | 1 | 2 | 1 |
| zero, det 0 | 0 | 2 | 2 |

The determinant column shows no pattern: equality holds and fails both at det 0 and at det not 0. Equality for every eigenvalue is guaranteed, for example, by a symmetric matrix such as $A$ (post 05 of this week), or by $n$ different eigenvalues: each algebraic multiplicity is then 1, and each geometric multiplicity, between 1 and 1, is 1 too.

## Symbols

| Symbol | Said | Means |
| --- | --- | --- |
| $\lambda$ | "lambda" | an eigenvalue |
| $E_\lambda$ | "E lambda" | the eigenspace of $\lambda$: every $x$ with $(A - \lambda I)x = 0$ |
| $C_2$ | "C two" | column 2, in a column operation |
| $\rho(M)$ | "rho of M" | the rank of $M$, the number of pivots |
| $\dim E_\lambda$ | "dimension of E lambda" | the geometric multiplicity of $\lambda$ |
| $k$, $s$, $t$ | "k", "s", "t" | any real numbers, in a solution or an eigenspace |
| $c_1$, $c_2$ | "c one", "c two" | the values given to the free unknowns |

## What to remember

- Columns follow the row rules for determinants because $|A| = |A^\top|$. Find eigenvectors from the original $A - \lambda I$, never from a matrix changed by column operations.
- For a correct eigenvalue, $A - \lambda I$ always reduces to at least one zero row.
- For $A$: $\lambda = 10, 1, 1$; $E_{10}$ is the line through $(2, 2, 1)$, and $E_1$ is the plane $2x_1 + 2x_2 + x_3 = 0$, spanned by $(1, -1, 0)$ and $(1, 0, -2)$. An eigenspace contains the zero vector; its non-zero members are the eigenvectors.
- Algebraic multiplicity counts a root; geometric multiplicity counts independent eigenvectors, $n - \rho(A - \lambda I)$. Always $1 \le$ geometric $\le$ algebraic.
- The two can differ, as in $\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ and $\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$, and the determinant does not decide whether they do. Such a matrix is defective.

## Test yourself

1. For $B = \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix}$ and $C = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$, give the algebraic and the geometric multiplicity of the eigenvalue 2. Which of the two matrices is defective?
2. A $4 \times 4$ matrix $M$ has the eigenvalue 3, and $M - 3I$ has rank 2. What is the geometric multiplicity of 3, and what can you say about its algebraic multiplicity?
3. Find the error. To get the eigenvectors of $A$ for $\lambda = 1$, someone puts $\lambda = 1$ into the simplified determinant's matrix, $\begin{bmatrix} 1 - \lambda & 0 & 0 \\ 4 & 9 - \lambda & 2 \\ 2 & 4 & 2 - \lambda \end{bmatrix}$, and finds the solution $(2, -1, 0)$. Is $(2, -1, 0)$ an eigenvector of $A$? What went wrong?
4. Is $(1, 1, -4)$ an eigenvector of $A$? If so, for which eigenvalue, and how is it written with the two eigenvectors found above?
5. Sketch $E_{10}$ and $E_1$ for $A$ from memory, with the three eigenvectors found above, and mark the right angle.
6. Build a $3 \times 3$ matrix whose only eigenvalue is 2, with algebraic multiplicity 3 and geometric multiplicity 1.

> **Answers.**
>
> 1. Both have $(2 - \lambda)^2$, so algebraic multiplicity 2. $B - 2I$ is the zero matrix, rank 0, geometric multiplicity $2 - 0 = 2$. $C - 2I = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ has rank 1, geometric multiplicity 1. $C$ is defective.
> 2. Geometric multiplicity $4 - 2 = 2$. The algebraic multiplicity is at least 2, and at most 4.
> 3. No. $(6, 3, 2)$ is not a multiple of $(2, -1, 0)$:
>
>    $$
>    \begin{aligned}
>    A \begin{bmatrix} 2 \\ -1 \\ 0 \end{bmatrix} &= \begin{bmatrix} 10 - 4 \\ 8 - 5 \\ 4 - 2 \end{bmatrix} \\
>    &= \begin{bmatrix} 6 \\ 3 \\ 2 \end{bmatrix}
>    \end{aligned}
>    $$
>
>    The column operation $C_2 \to C_2 + C_1$ kept the determinant but changed the matrix's solutions. The eigenvectors must come from the original $A - I$.
> 4. Yes, for $\lambda = 1$:
>
>    $$
>    \begin{aligned}
>    A \begin{bmatrix} 1 \\ 1 \\ -4 \end{bmatrix} &= \begin{bmatrix} 5 + 4 - 8 \\ 4 + 5 - 8 \\ 2 + 2 - 8 \end{bmatrix} \\
>    &= \begin{bmatrix} 1 \\ 1 \\ -4 \end{bmatrix}
>    \end{aligned}
>    $$
>
>    It lies in the plane, since $2 + 2 - 4 = 0$, and
>
>    $$
>    \begin{aligned}
>    &-\begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix} + 2\begin{bmatrix} 1 \\ 0 \\ -2 \end{bmatrix} \\
>    &= \begin{bmatrix} 1 \\ 1 \\ -4 \end{bmatrix}
>    \end{aligned}
>    $$
>
> 5. A plane through the origin holding $(1, -1, 0)$ and $(1, 0, -2)$, which are not at a right angle to each other, and a line through the origin along $(2, 2, 1)$ that meets the plane at a right angle.
> 6. One example: $\begin{bmatrix} 2 & 1 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{bmatrix}$. Its characteristic polynomial is $(2 - \lambda)^3$, and $M - 2I = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}$ has rank 2, so the geometric multiplicity is $3 - 2 = 1$.

## Figures

```html figure=simp
<svg viewBox="0 0 300 300" role="img" aria-label="Three panels. Panel 1: the determinant of A minus lambda I, rows 5 minus lambda, 4, 2; 4, 5 minus lambda, 2; 2, 2, 2 minus lambda. Panel 2: row 1 minus row 2 gives the new row 1 minus lambda, lambda minus 1, 0. Panel 3: column 1 added to column 2 gives column 2 as 0, 9 minus lambda, 4, so the first row is 1 minus lambda, 0, 0.">
  <defs><path id="simp-lam" d="M1 -8.5 Q2.6 -8.6 3.4 -6 L5.8 0 M3.7 -4.9 L0.8 0"/></defs>
  <style> .simp-lamt { fill: none; stroke: var(--fg); stroke-width: 1.1; } .simp-lamn { fill: none; stroke: var(--muted); stroke-width: 1.1; } .simp-box { fill: var(--surface); stroke: var(--accent); } .simp-bar { fill: none; stroke: var(--fg); }</style>
  <text class="fig-note" x="8" y="20">|A −  I|</text>
  <use href="#simp-lam" class="simp-lamn" x="41.0" y="20"/>
  <path class="simp-bar" d="M74 32 V90 M258 32 V90"/>
  <text class="fig-note" x="110" y="46" text-anchor="middle">5 −  </text>
  <use href="#simp-lam" class="simp-lamn" x="119.9" y="46"/>
  <text class="fig-note" x="166" y="46" text-anchor="middle">4</text>
  <text class="fig-note" x="222" y="46" text-anchor="middle">2</text>
  <text class="fig-note" x="110" y="64" text-anchor="middle">4</text>
  <text class="fig-note" x="166" y="64" text-anchor="middle">5 −  </text>
  <use href="#simp-lam" class="simp-lamn" x="175.9" y="64"/>
  <text class="fig-note" x="222" y="64" text-anchor="middle">2</text>
  <text class="fig-note" x="110" y="82" text-anchor="middle">2</text>
  <text class="fig-note" x="166" y="82" text-anchor="middle">2</text>
  <text class="fig-note" x="222" y="82" text-anchor="middle">2 −  </text>
  <use href="#simp-lam" class="simp-lamn" x="231.9" y="82"/>
  <text class="fig-note" x="266" y="65">= 0</text>
  <path class="fig-line" d="M8 102 H292"/>
  <text class="fig-text" x="8" y="120">1  R<tspan dy="3">1</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <rect class="simp-box" x="80" y="132" width="172" height="20" rx="4" pointer-events="none"/>
  <path class="simp-bar" d="M74 132 V190 M258 132 V190"/>
  <text class="fig-text" x="110" y="146" text-anchor="middle">1 −  </text>
  <use href="#simp-lam" class="simp-lamt" x="119.9" y="146"/>
  <text class="fig-text" x="166" y="146" text-anchor="middle">  − 1</text>
  <use href="#simp-lam" class="simp-lamt" x="149.5" y="146"/>
  <text class="fig-text" x="222" y="146" text-anchor="middle">0</text>
  <text class="fig-note" x="110" y="164" text-anchor="middle">4</text>
  <text class="fig-note" x="166" y="164" text-anchor="middle">5 −  </text>
  <use href="#simp-lam" class="simp-lamn" x="175.9" y="164"/>
  <text class="fig-note" x="222" y="164" text-anchor="middle">2</text>
  <text class="fig-note" x="110" y="182" text-anchor="middle">2</text>
  <text class="fig-note" x="166" y="182" text-anchor="middle">2</text>
  <text class="fig-note" x="222" y="182" text-anchor="middle">2 −  </text>
  <use href="#simp-lam" class="simp-lamn" x="231.9" y="182"/>
  <text class="fig-note" x="266" y="165">= 0</text>
  <path class="fig-line" d="M8 202 H292"/>
  <text class="fig-text" x="8" y="220">2  C<tspan dy="3">2</tspan><tspan dy="-3"> + C</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <rect class="simp-box" x="140" y="232" width="52" height="58" rx="4" pointer-events="none"/>
  <path class="simp-bar" d="M74 232 V290 M258 232 V290"/>
  <text class="fig-note" x="110" y="246" text-anchor="middle">1 −  </text>
  <use href="#simp-lam" class="simp-lamn" x="119.9" y="246"/>
  <text class="fig-text" x="166" y="246" text-anchor="middle">0</text>
  <text class="fig-note" x="222" y="246" text-anchor="middle">0</text>
  <text class="fig-note" x="110" y="264" text-anchor="middle">4</text>
  <text class="fig-text" x="166" y="264" text-anchor="middle">9 −  </text>
  <use href="#simp-lam" class="simp-lamt" x="175.9" y="264"/>
  <text class="fig-note" x="222" y="264" text-anchor="middle">2</text>
  <text class="fig-note" x="110" y="282" text-anchor="middle">2</text>
  <text class="fig-text" x="166" y="282" text-anchor="middle">4</text>
  <text class="fig-note" x="222" y="282" text-anchor="middle">2 −  </text>
  <use href="#simp-lam" class="simp-lamn" x="231.9" y="282"/>
  <text class="fig-note" x="266" y="265">= 0</text>
</svg>
```

```html figure=expand
<svg viewBox="0 0 300 196" role="img" aria-label="The simplified determinant with first row 1 minus lambda, 0, 0. The entry 1 minus lambda is boxed, and the 2 by 2 block 9 minus lambda, 2; 4, 2 minus lambda left after striking out its row and column is boxed as its minor. The expansion is 1 minus lambda times the minor, plus 0 times a minor, plus 0 times a minor; the last two terms are 0.">
  <defs><path id="expand-lam" d="M1 -8.5 Q2.6 -8.6 3.4 -6 L5.8 0 M3.7 -4.9 L0.8 0"/></defs>
  <style> .expand-lamt { fill: none; stroke: var(--fg); stroke-width: 1.1; } .expand-lamn { fill: none; stroke: var(--muted); stroke-width: 1.1; } .expand-box { fill: var(--surface); stroke: var(--accent); } .expand-minor { fill: none; stroke: var(--accent); stroke-dasharray: 4 3; } .expand-bar { fill: none; stroke: var(--fg); }</style>
  <text class="fig-note" x="8" y="16">expand along row 1</text>
  <rect class="expand-box" x="44" y="26" width="52" height="20" rx="4" pointer-events="none"/>
  <rect class="expand-minor" x="100" y="48" width="108" height="40" rx="4" pointer-events="none"/>
  <path class="expand-bar" d="M36 26 V88 M216 26 V88"/>
  <text class="fig-text" x="70" y="40" text-anchor="middle">1 −  </text>
  <use href="#expand-lam" class="expand-lamt" x="79.9" y="40"/>
  <text class="fig-note" x="126" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="182" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="70" y="60" text-anchor="middle">4</text>
  <text class="fig-text" x="126" y="60" text-anchor="middle">9 −  </text>
  <use href="#expand-lam" class="expand-lamt" x="135.9" y="60"/>
  <text class="fig-text" x="182" y="60" text-anchor="middle">2</text>
  <text class="fig-note" x="70" y="80" text-anchor="middle">2</text>
  <text class="fig-text" x="126" y="80" text-anchor="middle">4</text>
  <text class="fig-text" x="182" y="80" text-anchor="middle">2 −  </text>
  <use href="#expand-lam" class="expand-lamt" x="191.9" y="80"/>
  <text class="fig-note" x="222" y="72">its minor</text>
  <text class="fig-note" x="222" y="40">entry</text>
  <path class="fig-line" d="M8 102 H292"/>
  <text class="fig-note" x="8" y="122">term 1, kept</text>
  <text class="fig-text" x="8" y="142">(1 −  ) × [(9 −  )(2 −  ) − 8]</text>
  <use href="#expand-lam" class="expand-lamt" x="41.0" y="142"/>
  <use href="#expand-lam" class="expand-lamt" x="113.6" y="142"/>
  <use href="#expand-lam" class="expand-lamt" x="159.8" y="142"/>
  <text class="fig-note" x="8" y="166">term 2:  0 × (its minor) = 0</text>
  <text class="fig-note" x="8" y="186">term 3:  0 × (its minor) = 0</text>
</svg>
```

```html figure=ten
<svg viewBox="0 0 300 338" role="img" aria-label="Row reduction of A minus 10 I in five panels. Start: rows minus 5, 4, 2; 4, minus 5, 2; 2, 2, minus 8. Step 1, R1 plus 3 R3, gives row 1 as 1, 10, minus 22. Step 2, R2 minus 4 R1 and R3 minus 2 R1, give 0, minus 45, 90 and 0, minus 18, 36. Step 3 divides them by minus 45 and minus 18, giving 0, 1, minus 2 twice. Step 4, R3 minus R2, gives a zero row, so x3 is free.">
  <style>.ten-box { fill: var(--surface); stroke: var(--accent); } .ten-bar { fill: none; stroke: var(--fg); }</style>
  <path class="ten-bar" d="M30 10 h-4 v56 h4 M142 10 h4 v56 h-4"/>
  <text class="fig-note" x="52" y="25" text-anchor="middle">−5</text>
  <text class="fig-note" x="86" y="25" text-anchor="middle">4</text>
  <text class="fig-note" x="120" y="25" text-anchor="middle">2</text>
  <text class="fig-note" x="52" y="43" text-anchor="middle">4</text>
  <text class="fig-note" x="86" y="43" text-anchor="middle">−5</text>
  <text class="fig-note" x="120" y="43" text-anchor="middle">2</text>
  <text class="fig-note" x="52" y="61" text-anchor="middle">2</text>
  <text class="fig-note" x="86" y="61" text-anchor="middle">2</text>
  <text class="fig-note" x="120" y="61" text-anchor="middle">−8</text>
  <text class="fig-note" x="160" y="25">A − 10I</text>
  <path class="fig-line" d="M8 70 H292"/>
  <rect class="ten-box" x="32" y="78" width="108" height="18" rx="4" pointer-events="none"/>
  <path class="ten-bar" d="M30 76 h-4 v56 h4 M142 76 h4 v56 h-4"/>
  <text class="fig-text" x="52" y="91" text-anchor="middle">1</text>
  <text class="fig-text" x="86" y="91" text-anchor="middle">10</text>
  <text class="fig-text" x="120" y="91" text-anchor="middle">−22</text>
  <text class="fig-note" x="52" y="109" text-anchor="middle">4</text>
  <text class="fig-note" x="86" y="109" text-anchor="middle">−5</text>
  <text class="fig-note" x="120" y="109" text-anchor="middle">2</text>
  <text class="fig-note" x="52" y="127" text-anchor="middle">2</text>
  <text class="fig-note" x="86" y="127" text-anchor="middle">2</text>
  <text class="fig-note" x="120" y="127" text-anchor="middle">−8</text>
  <text class="fig-text" x="160" y="91">1  R<tspan dy="3">1</tspan><tspan dy="-3"> + 3R</tspan><tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="160" y="109">−5 + 6 = 1</text>
  <path class="fig-line" d="M8 136 H292"/>
  <rect class="ten-box" x="32" y="162" width="108" height="18" rx="4" pointer-events="none"/>
  <rect class="ten-box" x="32" y="180" width="108" height="18" rx="4" pointer-events="none"/>
  <path class="ten-bar" d="M30 142 h-4 v56 h4 M142 142 h4 v56 h-4"/>
  <text class="fig-note" x="52" y="157" text-anchor="middle">1</text>
  <text class="fig-note" x="86" y="157" text-anchor="middle">10</text>
  <text class="fig-note" x="120" y="157" text-anchor="middle">−22</text>
  <text class="fig-text" x="52" y="175" text-anchor="middle">0</text>
  <text class="fig-text" x="86" y="175" text-anchor="middle">−45</text>
  <text class="fig-text" x="120" y="175" text-anchor="middle">90</text>
  <text class="fig-text" x="52" y="193" text-anchor="middle">0</text>
  <text class="fig-text" x="86" y="193" text-anchor="middle">−18</text>
  <text class="fig-text" x="120" y="193" text-anchor="middle">36</text>
  <text class="fig-text" x="160" y="157">2  R<tspan dy="3">2</tspan><tspan dy="-3"> − 4R</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="177" y="175">R<tspan dy="3">3</tspan><tspan dy="-3"> − 2R</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <path class="fig-line" d="M8 202 H292"/>
  <rect class="ten-box" x="32" y="228" width="108" height="18" rx="4" pointer-events="none"/>
  <rect class="ten-box" x="32" y="246" width="108" height="18" rx="4" pointer-events="none"/>
  <path class="ten-bar" d="M30 208 h-4 v56 h4 M142 208 h4 v56 h-4"/>
  <text class="fig-note" x="52" y="223" text-anchor="middle">1</text>
  <text class="fig-note" x="86" y="223" text-anchor="middle">10</text>
  <text class="fig-note" x="120" y="223" text-anchor="middle">−22</text>
  <text class="fig-text" x="52" y="241" text-anchor="middle">0</text>
  <text class="fig-text" x="86" y="241" text-anchor="middle">1</text>
  <text class="fig-text" x="120" y="241" text-anchor="middle">−2</text>
  <text class="fig-text" x="52" y="259" text-anchor="middle">0</text>
  <text class="fig-text" x="86" y="259" text-anchor="middle">1</text>
  <text class="fig-text" x="120" y="259" text-anchor="middle">−2</text>
  <text class="fig-text" x="160" y="223">3  divide R<tspan dy="3">2</tspan><tspan dy="-3"> by −45</tspan></text>
  <text class="fig-text" x="177" y="241">and R<tspan dy="3">3</tspan><tspan dy="-3"> by −18</tspan></text>
  <path class="fig-line" d="M8 268 H292"/>
  <rect class="ten-box" x="32" y="312" width="108" height="18" rx="4" pointer-events="none"/>
  <path class="ten-bar" d="M30 274 h-4 v56 h4 M142 274 h4 v56 h-4"/>
  <text class="fig-note" x="52" y="289" text-anchor="middle">1</text>
  <text class="fig-note" x="86" y="289" text-anchor="middle">10</text>
  <text class="fig-note" x="120" y="289" text-anchor="middle">−22</text>
  <text class="fig-note" x="52" y="307" text-anchor="middle">0</text>
  <text class="fig-note" x="86" y="307" text-anchor="middle">1</text>
  <text class="fig-note" x="120" y="307" text-anchor="middle">−2</text>
  <text class="fig-text" x="52" y="325" text-anchor="middle">0</text>
  <text class="fig-text" x="86" y="325" text-anchor="middle">0</text>
  <text class="fig-text" x="120" y="325" text-anchor="middle">0</text>
  <text class="fig-text" x="160" y="289">4  R<tspan dy="3">3</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="160" y="307">zero row: x<tspan dy="3">3</tspan><tspan dy="-3"> free</tspan></text>
</svg>
```

```html figure=one
<svg viewBox="0 0 300 312" role="img" aria-label="Row reduction of A minus I. Start: rows 4, 4, 2; 4, 4, 2; 2, 2, 1. Step 1, R2 minus R1 and 2 R3 minus R1, leaves 4, 4, 2 and two zero rows. Step 2 divides by 2: 2 x1 plus 2 x2 plus x3 equals 0. Step 3 sets x2 to c1 and x3 to c2, giving x1 equals minus c1 minus half c2. Step 4 is left to the reader: split the solution into a c1 part and a c2 part.">
  <style>.one-box { fill: var(--surface); stroke: var(--accent); } .one-bar { fill: none; stroke: var(--fg); } .one-todo { fill: none; stroke: var(--accent); stroke-dasharray: 4 3; }</style>
  <path class="one-bar" d="M30 10 h-4 v56 h4 M142 10 h4 v56 h-4"/>
  <text class="fig-note" x="52" y="25" text-anchor="middle">4</text>
  <text class="fig-note" x="86" y="25" text-anchor="middle">4</text>
  <text class="fig-note" x="120" y="25" text-anchor="middle">2</text>
  <text class="fig-note" x="52" y="43" text-anchor="middle">4</text>
  <text class="fig-note" x="86" y="43" text-anchor="middle">4</text>
  <text class="fig-note" x="120" y="43" text-anchor="middle">2</text>
  <text class="fig-note" x="52" y="61" text-anchor="middle">2</text>
  <text class="fig-note" x="86" y="61" text-anchor="middle">2</text>
  <text class="fig-note" x="120" y="61" text-anchor="middle">1</text>
  <text class="fig-note" x="160" y="25">A − I</text>
  <path class="fig-line" d="M8 70 H292"/>
  <rect class="one-box" x="32" y="96" width="108" height="18" rx="4" pointer-events="none"/>
  <rect class="one-box" x="32" y="114" width="108" height="18" rx="4" pointer-events="none"/>
  <path class="one-bar" d="M30 76 h-4 v56 h4 M142 76 h4 v56 h-4"/>
  <text class="fig-note" x="52" y="91" text-anchor="middle">4</text>
  <text class="fig-note" x="86" y="91" text-anchor="middle">4</text>
  <text class="fig-note" x="120" y="91" text-anchor="middle">2</text>
  <text class="fig-text" x="52" y="109" text-anchor="middle">0</text>
  <text class="fig-text" x="86" y="109" text-anchor="middle">0</text>
  <text class="fig-text" x="120" y="109" text-anchor="middle">0</text>
  <text class="fig-text" x="52" y="127" text-anchor="middle">0</text>
  <text class="fig-text" x="86" y="127" text-anchor="middle">0</text>
  <text class="fig-text" x="120" y="127" text-anchor="middle">0</text>
  <text class="fig-text" x="160" y="91">1  R<tspan dy="3">2</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="177" y="109">2R<tspan dy="3">3</tspan><tspan dy="-3"> − R</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="160" y="127">one row left</text>
  <path class="fig-line" d="M8 136 H292"/>
  <text class="fig-text" x="8" y="154">2  R<tspan dy="3">1</tspan><tspan dy="-3"> / 2</tspan></text>
  <text class="fig-text" x="28" y="172">2x<tspan dy="3">1</tspan><tspan dy="-3"> + 2x</tspan><tspan dy="3">2</tspan><tspan dy="-3"> + x</tspan><tspan dy="3">3</tspan><tspan dy="-3"> = 0</tspan></text>
  <path class="fig-line" d="M8 192 H292"/>
  <text class="fig-text" x="8" y="210">3  free x<tspan dy="3">2</tspan><tspan dy="-3">, x</tspan><tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="28" y="228">x<tspan dy="3">2</tspan><tspan dy="-3"> = c</tspan><tspan dy="3">1</tspan><tspan dy="-3">,  x</tspan><tspan dy="3">3</tspan><tspan dy="-3"> = c</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="28" y="243">x<tspan dy="3">1</tspan><tspan dy="-3"> = −c</tspan><tspan dy="3">1</tspan><tspan dy="-3"> − c</tspan><tspan dy="3">2</tspan><tspan dy="-3">/2</tspan></text>
  <path class="fig-line" d="M8 248 H292"/>
  <text class="fig-text" x="8" y="266">4  your turn</text>
  <rect class="one-todo" x="20" y="272" width="200" height="34" rx="4" pointer-events="none"/>
  <text class="fig-note" x="28" y="286">split into a c<tspan dy="3">1</tspan><tspan dy="-3"> part</tspan></text>
  <text class="fig-note" x="28" y="300">and a c<tspan dy="3">2</tspan><tspan dy="-3"> part</tspan></text>
</svg>
```

```html figure=spaces
<svg viewBox="0 0 300 198" role="img" aria-label="Two views of the eigenspaces of A. Left: the plane E1 seen edge on, as a horizontal line, and the line E10 through (2, 2, 1) crossing it at a right angle. Right: a tilted view of E1 as a flat patch holding the eigenvectors (1, minus 1, 0) and (1, 0, minus 2), with E10 passing through it; the part of E10 behind the plane is dashed.">
  <style>.spaces-plane { fill: none; stroke: var(--muted); stroke-width: 3; } .spaces-patch { fill: var(--muted); fill-opacity: 0.12; stroke: var(--muted); } .spaces-line { fill: none; stroke: var(--accent); stroke-width: 1.5; } .spaces-hid { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .spaces-vec { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <defs><marker id="spaces-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="spaces-plane" d="M16 96 H134"/>
  <path class="spaces-line" d="M75 24 V168"/>
  <path class="spaces-vec" d="M75 96 V37" marker-end="url(#spaces-arrow)"/>
  <path class="fig-line" d="M83 96 V88 H75"/>
  <text class="fig-text" x="81" y="30">E<tspan dy="3">10</tspan></text>
  <text class="fig-note" x="69" y="46" text-anchor="end">(2, 2, 1)</text>
  <text class="fig-text" x="16" y="114">E<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="75" y="190" text-anchor="middle">E1 seen edge on</text>
  <path class="spaces-patch" d="M290.1 115.6 L246.8 68 L153.9 88.4 L197.2 136 z"/>
  <path class="spaces-line" d="M222 100 V24"/>
  <path class="spaces-hid" d="M222 100 V172.8"/>
  <path class="spaces-vec" d="M222 100 V37" marker-end="url(#spaces-arrow)"/>
  <path class="spaces-vec" d="M222 100 L254 93" marker-end="url(#spaces-arrow)"/>
  <path class="spaces-vec" d="M222 100 L260.4 119.1" marker-end="url(#spaces-arrow)"/>
  <text class="fig-text" x="228" y="22">E<tspan dy="3">10</tspan></text>
  <text class="fig-note" x="216" y="44" text-anchor="end">(2, 2, 1)</text>
  <text class="fig-text" x="168" y="100">E<tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M257 89 L263 64"/>
  <text class="fig-note" x="296" y="58" text-anchor="end">(1, −1, 0)</text>
  <path class="fig-line" d="M262 123 L266 140"/>
  <text class="fig-note" x="296" y="152" text-anchor="end">(1, 0, −2)</text>
  <text class="fig-note" x="222" y="190" text-anchor="middle">tilted view</text>
</svg>
```

```html figure=count
<svg viewBox="0 0 300 150" role="img" aria-label="Two echelon forms side by side. A minus 10 I: rows 1, 10, minus 22; 0, 1, minus 2; 0, 0, 0, with pivots in columns 1 and 2 and column 3 free: 3 minus 2 equals 1. A minus I: rows 4, 4, 2; 0, 0, 0; 0, 0, 0, with a pivot in column 1 and columns 2 and 3 free: 3 minus 1 equals 2.">
  <style>.count-piv { fill: var(--surface); stroke: var(--accent); } .count-free { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; } .count-bar { fill: none; stroke: var(--fg); }</style>
  <text class="fig-note" x="74" y="18" text-anchor="middle">A − 10I</text>
  <rect class="count-piv" x="26" y="30" width="28" height="18" rx="4" pointer-events="none"/>
  <rect class="count-piv" x="60" y="50" width="28" height="18" rx="4" pointer-events="none"/>
  <rect class="count-free" x="93" y="28" width="30" height="62" rx="4" pointer-events="none"/>
  <path class="count-bar" d="M20 28 h-4 v62 h4 M128 28 h4 v62 h-4"/>
  <text class="fig-text" x="40" y="43" text-anchor="middle">1</text>
  <text class="fig-note" x="74" y="43" text-anchor="middle">10</text>
  <text class="fig-note" x="108" y="43" text-anchor="middle">−22</text>
  <text class="fig-note" x="40" y="63" text-anchor="middle">0</text>
  <text class="fig-text" x="74" y="63" text-anchor="middle">1</text>
  <text class="fig-note" x="108" y="63" text-anchor="middle">−2</text>
  <text class="fig-note" x="40" y="83" text-anchor="middle">0</text>
  <text class="fig-note" x="74" y="83" text-anchor="middle">0</text>
  <text class="fig-note" x="108" y="83" text-anchor="middle">0</text>
  <text class="fig-note" x="74" y="110" text-anchor="middle">boxed: pivot</text>
  <text class="fig-note" x="74" y="124" text-anchor="middle">dashed: free</text>
  <text class="fig-text" x="74" y="142" text-anchor="middle">3 − 2 = 1 free</text>
  <text class="fig-note" x="226" y="18" text-anchor="middle">A − I</text>
  <rect class="count-piv" x="178" y="30" width="28" height="18" rx="4" pointer-events="none"/>
  <rect class="count-free" x="211" y="28" width="30" height="62" rx="4" pointer-events="none"/>
  <rect class="count-free" x="245" y="28" width="30" height="62" rx="4" pointer-events="none"/>
  <path class="count-bar" d="M172 28 h-4 v62 h4 M280 28 h4 v62 h-4"/>
  <text class="fig-text" x="192" y="43" text-anchor="middle">4</text>
  <text class="fig-note" x="226" y="43" text-anchor="middle">4</text>
  <text class="fig-note" x="260" y="43" text-anchor="middle">2</text>
  <text class="fig-note" x="192" y="63" text-anchor="middle">0</text>
  <text class="fig-note" x="226" y="63" text-anchor="middle">0</text>
  <text class="fig-note" x="260" y="63" text-anchor="middle">0</text>
  <text class="fig-note" x="192" y="83" text-anchor="middle">0</text>
  <text class="fig-note" x="226" y="83" text-anchor="middle">0</text>
  <text class="fig-note" x="260" y="83" text-anchor="middle">0</text>
  <text class="fig-note" x="226" y="110" text-anchor="middle">boxed: pivot</text>
  <text class="fig-note" x="226" y="124" text-anchor="middle">dashed: free</text>
  <text class="fig-text" x="226" y="142" text-anchor="middle">3 − 1 = 2 free</text>
</svg>
```

```html figure=shear
<svg viewBox="0 0 300 160" role="img" aria-label="Two panels. Left: N sends the unit square onto the segment from 0 to 1 on the x1 axis. Right: S sends the unit square to the parallelogram with corners (0, 0), (1, 0), (2, 1) and (1, 1). N sends the x1 axis itself to the origin, so the segment is where every other vector lands. In both, the x1 axis is the only line through the origin that the matrix maps into itself, and it holds the eigenvectors.">
  <style>.shear-sq { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .shear-flat { fill: none; stroke: var(--accent); stroke-width: 3; } .shear-par { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="24" y="20">N flattens it</text>
  <path class="fig-line" d="M16 112 H140 M24 120 V40"/>
  <path class="shear-sq" d="M24 112 H74 V62 H24 z"/>
  <path class="shear-flat" d="M24 112 H74"/>
  <text class="fig-note" x="80" y="58">square</text>
  <text class="fig-note" x="49" y="130" text-anchor="middle">image</text>
  <text class="fig-note" x="138" y="104" text-anchor="end">x<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="170" y="20">S slants it</text>
  <path class="fig-line" d="M162 112 H292 M170 120 V40"/>
  <path class="shear-par" d="M170 112 L220 112 L270 62 L220 62 z"/>
  <path class="shear-sq" d="M170 112 H220 V62 H170 z"/>
  <text class="fig-note" x="245" y="54" text-anchor="middle">image</text>
  <text class="fig-note" x="290" y="104" text-anchor="end">x<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="150" y="152" text-anchor="middle">eigenvectors: x1 axis</text>
</svg>
```
