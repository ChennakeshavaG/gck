---
title: "[Draft] Row operations as matrices, and A = LU"
date: 2026-11-21
description: "Every row operation is a matrix multiplication. Chaining them gives the LU decomposition, which splits a square matrix that needs no row swap into two triangular factors."
---

When you solve a system of equations by elimination, you work through the rows one at a time: subtract a multiple of one row from another, move on, repeat. Each of those steps looks like a small, local edit. But each one is also a matrix multiplication, and the whole elimination is a single matrix product. When no two rows have to be swapped, that product splits a square matrix into two triangular pieces, $L$ and $U$, and the split turns out to be one of the most useful things in applied linear algebra.

## A row operation is a matrix

A quick reminder: there are three [row operations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) on a matrix. Swap two rows. Multiply a row by a non-zero number. Add a multiple of one row to another.

Take the third kind as an example. The operation $R_2 \to R_2 - 2R_1$ means "replace row 2 with row 2 minus twice row 1, and leave every other row alone." Now do that same operation to the $3 \times 3$ [identity matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/) $I$. The result is called $E_1$:

$$
E_1 = \begin{bmatrix}
1 & 0 & 0 \\
-2 & 1 & 0 \\
0 & 0 & 1
\end{bmatrix}
$$

Row 1 and row 3 of $I$ are unchanged. Row 2 became $(0, 1, 0) - 2(1, 0, 0) = (-2, 1, 0)$.

Before reading on, try to predict what happens when you multiply $E_1$ times a general $3 \times 3$ matrix $A$, using row-into-column multiplication. What does each row of the product $E_1 A$ look like?

```figure
eone
E1 built from I, then E1 times a general matrix A, with only row 2 changed.
```

Row 1 of $E_1$ is $(1, 0, 0)$, so row 1 of $E_1 A$ picks out row 1 of $A$ unchanged. Row 3 of $E_1$ is $(0, 0, 1)$, so it picks out row 3 of $A$. Row 2 of $E_1$ is $(-2, 1, 0)$, so entry $(2, 1)$ of the product is $-2 \cdot a_{11} + 1 \cdot a_{21} = a_{21} - 2a_{11}$, and the same pattern continues across the row: each entry in row 2 of $E_1 A$ is the matching entry of row 2 of $A$ minus twice the entry from row 1. That is exactly the row operation $R_2 \to R_2 - 2R_1$, applied to $A$.

A matrix built this way, by performing exactly one row operation on the identity, is called an **elementary matrix**. It is written $E$, or $E_1, E_2, \dots$ when there are several.

The general fact: for any row operation and any matrix $A$ that has as many rows as $E$, the operation on $A$ equals $EA$, multiplication on the left. The matrix $A$ does not need to be square. The reason comes from how matrix multiplication works: row $i$ of $EA$ is a combination of the rows of $A$, with the entries of row $i$ of $E$ as weights. A row of $I$ has a single 1, so it picks out one row of $A$ unchanged. In an "add a multiple" operation, only the changed row mixes two rows of $A$; every other row still has that single 1.

The other two kinds of row operation work the same way. Swap rows 1 and 2, or multiply row 2 by 5: do it to $I$ and you get

$$
\begin{bmatrix}
0 & 1 & 0 \\
1 & 0 & 0 \\
0 & 0 & 1
\end{bmatrix}
\qquad
\begin{bmatrix}
1 & 0 & 0 \\
0 & 5 & 0 \\
0 & 0 & 1
\end{bmatrix}
$$

Multiplying either of these on the left of $A$ does the corresponding operation to $A$.

One thing to watch: the side matters. Multiplying on the right, $AE_1$, acts on columns instead of rows. Column 1 of $AE_1$ is column 1 of $A$ minus twice column 2; columns 2 and 3 are unchanged.

## Undoing a row operation

Every row operation can be undone by another row operation. The operation $R_2 \to R_2 - 2R_1$ is undone by $R_2 \to R_2 + 2R_1$: just add back what you subtracted. That means every elementary matrix has an [inverse](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/), and the inverse is itself elementary: it is the matrix of the undoing operation.

For the "add a multiple of another row" kind, the inverse flips only the sign of the multiplier:

$$
E_1^{-1} = \begin{bmatrix}
1 & 0 & 0 \\
2 & 1 & 0 \\
0 & 0 & 1
\end{bmatrix}
$$

The other kinds are just as simple. A swap is undone by the same swap, so the swap matrix is its own inverse. Multiplying a row by 5 is undone by multiplying by $\tfrac{1}{5}$.

You can check that $E_1^{-1} E_1 = I$ by looking at the entries. Which single entry of the product takes any real work to compute, and what is its value?

> **Answers.** Only entry $(2, 1)$. Row 2 of $E_1^{-1}$ is $(2, 1, 0)$ and column 1 of $E_1$ is $(1, -2, 0)$: the dot product is $2 - 2 + 0 = 0$. Every other entry matches $I$ by inspection. So $E_1^{-1}E_1 = I$.

## The chain of steps that reaches U

The aim of elimination is to use each [pivot](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) (the first non-zero entry in its row of the echelon form, the entry used to clear the ones below it) to make every entry below it zero. For a square matrix $A$, the result is upper triangular: all entries below the diagonal are zero. That result is written $U$.

Here is a worked example with three steps. Start with $A$ and aim for $U$:

$$
\begin{aligned}
A &= \begin{bmatrix}
2 & 1 & 1 \\
4 & 3 & 3 \\
8 & 7 & 9
\end{bmatrix} \\[4pt]
U &= \begin{bmatrix}
2 & 1 & 1 \\
0 & 1 & 1 \\
0 & 0 & 2
\end{bmatrix}
\end{aligned}
$$

**Step 1:** $R_2 \to R_2 - 2R_1$. The multiplier is 2 because $4 / 2 = 2$; this clears the 4 in position $(2, 1)$. Row 2 becomes $(4, 3, 3) - 2(2, 1, 1) = (0, 1, 1)$. The elementary matrix $E_1$ is the same one from above: $I$ with $-2$ in row 2, column 1.

**Step 2:** $R_3 \to R_3 - 4R_1$. The multiplier is 4 because $8 / 2 = 4$; this clears the 8 in position $(3, 1)$. Row 3 becomes $(8, 7, 9) - 4(2, 1, 1) = (0, 3, 5)$. The elementary matrix $E_2$ is $I$ with $-4$ in row 3, column 1.

**Step 3:** $R_3 \to R_3 - 3R_2$. The pivot is now the 1 in row 2, and the multiplier is 3 because $3 / 1 = 3$; this clears the 3 in position $(3, 2)$. Row 3 becomes $(0, 3, 5) - 3(0, 1, 1) = (0, 0, 2)$. The elementary matrix $E_3$ is $I$ with $-3$ in row 3, column 2.

```figure
chain
Each step as an elementary matrix times the matrix so far, with the changed row boxed and the entry that differs from I ringed.
```

Each step multiplies on the left, so the latest operation ends up furthest to the left. After all three steps:

$$
E_3 E_2 E_1 A = U
$$

In general, for a square matrix $A$ that elimination reduces without needing a row swap, $m$ steps give $E_m \cdots E_2 E_1 A = U$.

Notice the shape of each $E$ in this chain. The step $R_i \to R_i - cR_j$ gives $I$ with $-c$ in row $i$, column $j$. Because elimination works downward, it always subtracts a row above from a row below, so $j < i$: the changed entry is below the diagonal. That makes every $E$ in the chain lower triangular (all entries above the diagonal are zero).

## From the chain to A = LU

The product of the whole chain is a single matrix that does the entire elimination. Call it $L^{-1}$, named after what it turns out to be the inverse of:

$$
L^{-1} = E_m \cdots E_2 E_1,
\quad L^{-1}A = U
$$

Since every elementary matrix has an inverse, their product has one too. Call that inverse $L$. Multiply both sides of $L^{-1}A = U$ on the left by $L$: the left side becomes $LL^{-1}A = A$, and you get

$$
A = LU
$$

This is the **LU decomposition** (also called LU factorization). $L$ is lower triangular, $U$ is upper triangular, and their product is $A$. The condition is that $A$ is square and no row swap is needed during elimination.

To build $L$ from the chain, recall the rule for the [inverse of a product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/): $(AB)^{-1} = B^{-1}A^{-1}$ for square, same-size, invertible $A$ and $B$. The order reverses. So:

$$
\begin{aligned}
L &= (E_m \cdots E_1)^{-1} \\
  &= E_1^{-1} E_2^{-1}
     \cdots E_m^{-1}
\end{aligned}
$$

Why is $L$ lower triangular? Because the inverse of an invertible lower triangular matrix is lower triangular, and the product of lower triangular matrices is lower triangular.

Before looking at the figure, try writing $L^{-1} = E_3 E_2 E_1$ and $L$ for the worked example. The multipliers were 2, 4, and 3.

$$
\begin{aligned}
L^{-1} &= \begin{bmatrix}
1 & 0 & 0 \\
-2 & 1 & 0 \\
2 & -3 & 1
\end{bmatrix} \\[4pt]
L &= \begin{bmatrix}
1 & 0 & 0 \\
2 & 1 & 0 \\
4 & 3 & 1
\end{bmatrix}
\end{aligned}
$$

```figure
ell
L inverse beside L: the mixed corner versus the multipliers sitting in place.
```

Look at $L^{-1}$ first. Entries $(2, 1)$ and $(3, 2)$ hold the negated multipliers exactly where you would expect ($-2$ and $-3$). But the $(3, 1)$ entry is $2$, not $-4$. Where does the 2 come from? The product $E_3 E_2 E_1$ applies step 3 last: it subtracts 3 times the new row 2, which already holds $-2$ times row 1 from step 1. So the $(3, 1)$ entry mixes two steps: $-4 + 3 \cdot 2 = 2$.

Now look at $L$. It is much simpler: the multipliers 2, 4, and 3 appear with a plus sign, each placed in the position that its step cleared. This always happens when columns are cleared left to right, as in standard downward elimination. The diagonal of $L$ is all ones because every step has the form $R_i \to R_i - cR_j$ with $j < i$, with no row scaling.

You can check: row 3 of $LU$ should be row 3 of $A$.

$$
\begin{aligned}
&4(2, 1, 1) + 3(0, 1, 1) \\
&\quad + 1(0, 0, 2) \\
&= (8, 7, 9) \checkmark
\end{aligned}
$$

The practical upshot: you can write $L$ directly during elimination, without multiplying any matrices. When step $R_i \to R_i - cR_j$ fires, just write $c$ in row $i$, column $j$ of $L$.

(A scaling step, like $R_1 \to \tfrac{1}{10}R_1$, puts the reciprocal of its number on the diagonal of $L$: the entry would be 10 for a $\tfrac{1}{10}$ scaling. The number itself, $\tfrac{1}{10}$, goes into $L^{-1}$. The Gram-Schmidt example below has scaling steps.)

### When a swap is needed

A row swap is needed when the entry in the pivot position is 0 but an entry below it is not. The swap matrix is not lower triangular, so the argument that gave $A = LU$ breaks.

The fix: gather all the swaps into a single matrix $P$, which is just $I$ with its rows reordered. Apply $P$ first, and then factor:

$$
PA = LU
$$

This works for every square matrix. Library solvers for a general square system (such as `numpy.linalg.solve`) factor this way. They usually swap the entry with the largest absolute value, from the pivot position downward, into the pivot position, because it keeps rounding errors small.

### Code

Here is an implementation for matrices that need no swap. A zero pivot will cause a division by zero.

```js
// LU by elimination, no row swaps.
function lu(A) {
  const n = A.length;
  const U = A.map(row => row.slice());                  // start: a copy of A
  const L = A.map((_, i) => A.map((_, j) => (i === j ? 1 : 0))); // start: I
  for (let j = 0; j < n; j++) {                         // pivot column j
    for (let i = j + 1; i < n; i++) {                   // each row below it
      const c = U[i][j] / U[j][j];                      // the multiplier
      for (let k = j + 1; k < n; k++) U[i][k] -= c * U[j][k]; // R_i becomes R_i - c R_j
      U[i][j] = 0;                                      // made zero by the step
      L[i][j] = c;                                      // c goes into L
    }
  }
  return { L, U };
}

lu([[2, 1, 1], [4, 3, 3], [8, 7, 9]]);
// L = [[1, 0, 0], [2, 1, 0], [4, 3, 1]]
// U = [[2, 1, 1], [0, 1, 1], [0, 0, 2]]
```

The variable names match the algebra and the panels above: `c` is the multiplier, row `i` is being changed, and row `j` is the pivot row.

The $A = LU$ decomposition comes back at the start of the [determinants](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/) post.

## Why A = LU is useful

Suppose you need to solve a square system $Ax = b$. This is the kind of system that the [closed form of linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/) leads to, and general solvers like `numpy.linalg.solve` handle it internally with an LU-style factorization. (Regression libraries themselves often use other methods.)

Once you have $A = LU$, the system $Ax = b$ becomes $L(Ux) = b$. Name $y = Ux$, and you have two triangular systems to solve in sequence:

1. $Ly = b$: solve top row down. This is called **forward substitution**.
2. $Ux = y$: solve bottom row up. This is [back substitution](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/).

Each row in a triangular system introduces only one new unknown, so there is no further elimination to do. The only condition is that no diagonal entry of $U$ is zero, which is true when $A$ is [invertible](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/11-the-inverse-by-gauss-jordan/).

### Worked example

Using the same $L$ and $U$ from above, with $b = (4, 10, 24)$:

**Forward substitution** ($Ly = b$, top to bottom):

$$
\begin{aligned}
y_1 &= 4 \\
y_2 &= 10 - 2 \cdot 4 = 2 \\
y_3 &= 24 - 4 \cdot 4
       - 3 \cdot 2 = 2
\end{aligned}
$$

**Back substitution** ($Ux = y$, bottom to top):

$$
\begin{aligned}
2x_3 &= 2, \quad x_3 = 1 \\
x_2 + 1 &= 2, \quad x_2 = 1 \\
2x_1 + 1 + 1 &= 4, \quad x_1 = 1
\end{aligned}
$$

So $x = (1, 1, 1)$. As a check: $A$ times $(1, 1, 1)$ gives the row sums of $A$, which are $4, 10, 24$. That matches $b$.

```figure
subst
Forward and back substitution, one above the other, each line beside the row it uses.
```

### Cost and reuse

For an $n \times n$ matrix with large $n$, finding $L$ and $U$ takes about $n^3 / 3$ multiplications. The two substitutions together take only about $n^2$. That means if you have many systems with the same $A$ but different right-hand sides $b$, you factor once and each new $b$ costs only the cheap substitution step.

If you have worked with databases, the analogy is a prepared statement: the query plan is built once, and each execution with new parameters skips the planning phase.

**Try it yourself.** Using the same $L$ and $U$, solve for $b = (3, 7, 17)$. The forward substitution gives $y_1 = 3$, $y_2 = 7 - 2 \cdot 3 = 1$, $y_3 = 17 - 4 \cdot 3 - 3 \cdot 1 = 2$. Finish the back substitution, then check that $Ax = b$.

> **Answers.** Row 3: $2x_3 = 2$, so $x_3 = 1$. Row 2: $x_2 + 1 = 1$, so $x_2 = 0$. Row 1: $2x_1 + 0 + 1 = 3$, so $x_1 = 1$. Check: $A(1, 0, 1)$ = column 1 + column 3 = $(2 + 1,\; 4 + 3,\; 8 + 9) = (3, 7, 17)$.

## Why the Gram-Schmidt matrix method works

In the [Gram-Schmidt post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/), there was a matrix method for turning [linearly independent](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/04-linear-independence/) vectors into orthogonal ones. The recipe: put the starting vectors as columns of a matrix $A$, form the [augmented matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) $[\,A^\top A \mid A^\top\,]$, reduce the left side to upper triangular form, and read off the rows of the right side. Those rows are orthogonal. That post showed the method and checked the answer, but left open the question of why it works. Now we have the tools to answer it.

Here $A$ is the matrix of starting vectors. The matrix being reduced is $A^\top A$, which is [symmetric](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/) (equal to its own [transpose](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/)). Let $M$ be the product of all the elementary matrices of this reduction (the same role that $L^{-1}$ played above). A row operation on an augmented matrix acts on both sides at once, so both blocks get multiplied by $M$. Call the right block at the end $R$:

$$
\begin{aligned}
&M\,[\,A^\top A \mid A^\top\,] \\
&= [\,MA^\top A \mid MA^\top\,] \\
&= [\,U \mid R\,]
\end{aligned}
$$

The steps only scale rows and subtract a row from a row below, so $M$ is lower triangular, and $M^\top$ is upper triangular.

No swap is needed when the starting vectors are independent. Each pivot, before its row is scaled to 1, equals the squared length of the part of a starting vector that is orthogonal to the ones before it. Because the vectors are independent, that part is never zero. For the example from the Gram-Schmidt post with vectors $(3, 1)$ and $(2, 2)$: the first pivot is $9 + 1 = 10$, the squared length of $(3, 1)$; the second pivot is $0.16 + 1.44 = 1.6$, the squared length of $(2, 2) - 0.8(3, 1) = (-0.4, 1.2)$.

Now, entry $(i, j)$ of $RR^\top$ is the [dot product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/) of rows $i$ and $j$ of $R$. The rows of $R$ are orthogonal exactly when $RR^\top$ is zero everywhere off its diagonal. We can prove this by computing $RR^\top$ a different way.

Since $R = MA^\top$, and the [transpose of a product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) reverses the order, $(MA^\top)^\top = AM^\top$. So:

$$
\begin{aligned}
RR^\top &= (MA^\top)(MA^\top)^\top \\
        &= MA^\top A\, M^\top \\
        &= U M^\top
\end{aligned}
$$

The last step uses the fact that $MA^\top A = U$.

Now two facts pin down the shape of $RR^\top$:

**Fact 1.** $U$ is upper triangular and $M^\top$ is upper triangular. The product of two upper triangular matrices is upper triangular. So $RR^\top = UM^\top$ has zeros below the diagonal.

**Fact 2.** $RR^\top$ is symmetric (equal to its own transpose). This is true for any matrix $R$: the $(i, j)$ dot product of rows equals the $(j, i)$ dot product because the dot product does not care about order.

Together: the zeros below the diagonal are mirrored above it by symmetry. That leaves only the diagonal. So $RR^\top$ is a diagonal matrix, which means the dot product of any two different rows of $R$ is zero.

```figure
why
Upper times upper gives upper triangular; symmetry mirrors the zeros; the result is diagonal. Grey squares stand for any number.
```

This argument needs the left side to be upper triangular (not necessarily with ones on the diagonal), and it needs $M$ to be lower triangular. A row swap, or clearing entries above the diagonal, would break it in general. The argument works for any number of independent vectors.

### Worked check

Use the vectors $(3, 1)$ and $(2, 2)$ from the [Gram-Schmidt post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/). The product $A^\top A$ has rows $(10, 8)$ and $(8, 8)$. The reduction steps are $R_1 \to R_1 / 10$, then $R_2 \to R_2 - 8R_1$, then $R_2 \to R_2 / 1.6$:

$$
M = \begin{bmatrix}
0.1 & 0 \\
-0.5 & 0.625
\end{bmatrix}
$$

The diagonal of $M$ holds $0.1$ and $0.625 = 1/1.6$, the numbers the two scaling steps multiply by, not ones.

$$
\begin{aligned}
U &= \begin{bmatrix}
1 & 0.8 \\
0 & 1
\end{bmatrix} \\
R &= \begin{bmatrix}
0.3 & 0.1 \\
-0.25 & 0.75
\end{bmatrix}
\end{aligned}
$$

Now compute $UM^\top$:

$$
\begin{aligned}
UM^\top &= \begin{bmatrix}
1 & 0.8 \\
0 & 1
\end{bmatrix}
\begin{bmatrix}
0.1 & -0.5 \\
0 & 0.625
\end{bmatrix} \\
&= \begin{bmatrix}
0.1 & 0 \\
0 & 0.625
\end{bmatrix}
\end{aligned}
$$

The top-right entry is $-0.5 + 0.8 \times 0.625 = 0$. The result is diagonal, which confirms that the rows $(0.3, 0.1)$ and $(-0.25, 0.75)$ are orthogonal.

The diagonal entries, $0.1$ and $0.625$, are the squared lengths of the rows. Dividing each row by the square root of its entry gives the orthonormal pair: $(3, 1)/\sqrt{10}$ and $(-1, 3)/\sqrt{10}$.

## Symbols

| Symbol | How to say it and what it means |
|---|---|
| $E$, $E_i$ | "E", "E i". Elementary matrix: $I$ after one row operation |
| $R_i \to R_i - cR_j$ | "R i becomes R i minus c R j". Row operation with multiplier $c$ |
| $U$ | "U". Upper triangular result of elimination |
| $L$ | "L". Lower triangular factor, with $A = LU$ |
| $L^{-1}$ | "L inverse". The whole elimination as one matrix, product of the $E$ matrices with the latest on the left |
| $P$ | "P". $I$ with its rows reordered, for $PA = LU$ |
| $M$ | "M". In Gram-Schmidt, the whole reduction as one matrix |
| $R$ (no index) | "R". In Gram-Schmidt, the right block at the end. $R_1$, $R_2$ with an index are rows |

## What to remember

- A row operation on $A$ equals its elementary matrix times $A$, on the left. The elementary matrix is that operation done to $I$. On the right, it acts on columns instead.
- The inverse of $R_i \to R_i - cR_j$ (with $i \neq j$) is $R_i \to R_i + cR_j$: the sign flips.
- With no swaps: $E_m \cdots E_2 E_1 A = U$, so $L^{-1} = E_m \cdots E_1$ and $A = LU$.
- Downward elimination without swaps makes every $E$ lower triangular, so their products, inverses, and $L$ are all lower triangular too. $L$ holds the multipliers in place, with ones on the diagonal when no row is scaled.
- When swaps are needed: $PA = LU$.
- Factor once, and each new $b$ costs only forward and back substitution.
- Gram-Schmidt matrix method: $RR^\top = UM^\top$, which is both upper triangular and symmetric, so it is diagonal. That is why the rows of $R$ are orthogonal.

## Test yourself

**1.** Elementary or not, and for which operation?

(a) $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ (b) $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ (c) $\begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}$ (d) $\begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$

**2.** Write the $3 \times 3$ elementary matrix for $R_3 \to R_3 + 5R_2$, and its inverse.

**3.** Find $L$ and $U$ for $A = \begin{bmatrix} 2 & 1 \\ 6 & 5 \end{bmatrix}$, then solve $Ax = (3, 11)$.

**4.** Find the error in this claim: "Steps $R_2 \to R_2 - 3R_1$, $R_3 \to R_3 - R_1$, $R_3 \to R_3 - 2R_2$ in this order, multipliers 3, 1, 2, so $L^{-1} = E_3E_2E_1$ is $I$ with $-3$, $-1$, $-2$ below the diagonal."

**5.** In the worked example, what are the shapes of $E_1$, $E_2$, $E_3$? Which entries can differ from $I$? What is the shape of their product?

**6.** Apply the matrix method of Gram-Schmidt to the vectors $(1, 1)$ and $(1, 2)$: reduce the left side to upper triangular, check that the rows of the right block are orthogonal, and find a unit vector along each.

> **Answers.**
>
> **1.** (a) Not elementary: it multiplies row 2 by 0, and that is not allowed (the multiplier must be non-zero). (b) Yes: swap rows 1 and 2. (c) Yes: $R_1 \to R_1 + 3R_2$. This is upper triangular because a lower row is added to a higher one, which never happens in downward elimination. (d) Yes: multiply row 1 by 2.
>
> **2.** The matrix is $I$ with $5$ in row 3, column 2: $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 5 & 1 \end{bmatrix}$. Its inverse flips the sign: $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & -5 & 1 \end{bmatrix}$.
>
> **3.** One step: $R_2 \to R_2 - 3R_1$. So $U = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$ and $L = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}$. Forward: $y_1 = 3$, $y_2 = 11 - 9 = 2$. Back: $2x_2 = 2$, $x_2 = 1$; $2x_1 + 1 = 3$, $x_1 = 1$. Check: $2 + 1 = 3$, $6 + 5 = 11$.
>
> **4.** The $(3, 1)$ entry of $L^{-1}$ is wrong. $E_3$ subtracts 2 times the new row 2, which already holds $-3$ times row 1 from step 1. So the $(3, 1)$ entry is $-1 + 2 \cdot 3 = 5$, not $-1$. The other two entries are correct. Only $L$ holds the multipliers in place: 3, 1, 2.
>
> **5.** Each is $I$ with one entry below the diagonal changed: $E_1$ has it in row 2, column 1; $E_2$ in row 3, column 1; $E_3$ in row 3, column 2. Their product is lower triangular with ones on the diagonal, and all three entries below the diagonal can be non-zero.
>
> **6.** $A^\top A = \begin{bmatrix} 2 & 3 \\ 3 & 5 \end{bmatrix}$. Steps: $R_1 \to R_1/2$, $R_2 \to R_2 - 3R_1$, $R_2 \to R_2/0.5$. The rows of the right block are $(0.5, 0.5)$ and $(-1, 1)$. Dot product: $-0.5 + 0.5 = 0$, so they are orthogonal. Unit vectors: $(1, 1)/\sqrt{2}$ and $(-1, 1)/\sqrt{2}$.

## Figures

```html figure=eone
<svg viewBox="0 0 300 312" role="img" aria-label="Two panels. Panel 1: the row operation R2 becomes R2 minus 2 R1, done to the identity matrix, gives E1, whose second row is minus 2, 1, 0. Panel 2: E1 times a general 3 by 3 matrix A with entries a11 to a33 gives the same matrix as A except row 2, which becomes a21 minus 2 a11, a22 minus 2 a12, a23 minus 2 a13.">
  <style>.eone-box { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="eone-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">1  do it to I</text>
  <text class="fig-note" x="8" y="34">new R<tspan dy="3">2</tspan><tspan dy="-3"> = R</tspan><tspan dy="3">2</tspan><tspan dy="-3"> − 2R</tspan><tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M43 48 h-3 V97 h3 M109 48 h3 V97 h-3"/>
  <text class="fig-note" x="56" y="60" text-anchor="middle">1</text>
  <text class="fig-note" x="76" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="96" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="56" y="76" text-anchor="middle">0</text>
  <text class="fig-note" x="76" y="76" text-anchor="middle">1</text>
  <text class="fig-note" x="96" y="76" text-anchor="middle">0</text>
  <text class="fig-note" x="56" y="92" text-anchor="middle">0</text>
  <text class="fig-note" x="76" y="92" text-anchor="middle">0</text>
  <text class="fig-note" x="96" y="92" text-anchor="middle">1</text>
  <path class="fig-line" d="M122 76 H178" marker-end="url(#eone-arrow)"/>
  <rect class="eone-box" x="195" y="64" width="72" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M195 48 h-3 V97 h3 M267 48 h3 V97 h-3"/>
  <text class="fig-note" x="209" y="60" text-anchor="middle">1</text>
  <text class="fig-note" x="231" y="60" text-anchor="middle">0</text>
  <text class="fig-note" x="253" y="60" text-anchor="middle">0</text>
  <text class="fig-text" x="209" y="76" text-anchor="middle">−2</text>
  <text class="fig-text" x="231" y="76" text-anchor="middle">1</text>
  <text class="fig-text" x="253" y="76" text-anchor="middle">0</text>
  <text class="fig-note" x="209" y="92" text-anchor="middle">0</text>
  <text class="fig-note" x="231" y="92" text-anchor="middle">0</text>
  <text class="fig-note" x="253" y="92" text-anchor="middle">1</text>
  <text class="fig-note" x="76" y="112" text-anchor="middle">I</text>
  <text class="fig-text" x="231" y="112" text-anchor="middle">E<tspan dy="3">1</tspan></text>
  <path class="fig-line" d="M8 124 H292"/>
  <text class="fig-text" x="8" y="142">2  E<tspan dy="3">1</tspan><tspan dy="-3"> times A</tspan></text>
  <rect class="eone-box" x="11" y="170" width="72" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M11 154 h-3 V203 h3 M83 154 h3 V203 h-3"/>
  <text class="fig-note" x="25" y="166" text-anchor="middle">1</text>
  <text class="fig-note" x="47" y="166" text-anchor="middle">0</text>
  <text class="fig-note" x="69" y="166" text-anchor="middle">0</text>
  <text class="fig-text" x="25" y="182" text-anchor="middle">−2</text>
  <text class="fig-text" x="47" y="182" text-anchor="middle">1</text>
  <text class="fig-text" x="69" y="182" text-anchor="middle">0</text>
  <text class="fig-note" x="25" y="198" text-anchor="middle">0</text>
  <text class="fig-note" x="47" y="198" text-anchor="middle">0</text>
  <text class="fig-note" x="69" y="198" text-anchor="middle">1</text>
  <path class="fig-line" d="M103 154 h-3 V203 h3 M205 154 h3 V203 h-3"/>
  <text class="fig-note" x="122" y="166" text-anchor="middle">a<tspan dy="3">11</tspan></text>
  <text class="fig-note" x="154" y="166" text-anchor="middle">a<tspan dy="3">12</tspan></text>
  <text class="fig-note" x="186" y="166" text-anchor="middle">a<tspan dy="3">13</tspan></text>
  <text class="fig-note" x="122" y="182" text-anchor="middle">a<tspan dy="3">21</tspan></text>
  <text class="fig-note" x="154" y="182" text-anchor="middle">a<tspan dy="3">22</tspan></text>
  <text class="fig-note" x="186" y="182" text-anchor="middle">a<tspan dy="3">23</tspan></text>
  <text class="fig-note" x="122" y="198" text-anchor="middle">a<tspan dy="3">31</tspan></text>
  <text class="fig-note" x="154" y="198" text-anchor="middle">a<tspan dy="3">32</tspan></text>
  <text class="fig-note" x="186" y="198" text-anchor="middle">a<tspan dy="3">33</tspan></text>
  <text class="fig-note" x="93" y="182" text-anchor="middle">·</text>
  <text class="fig-note" x="154" y="218" text-anchor="middle">A</text>
  <text class="fig-note" x="47" y="218" text-anchor="middle">E<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="14" y="260" text-anchor="middle">=</text>
  <rect class="eone-box" x="27" y="247" width="252" height="21" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M27 230 h-3 V287 h3 M279 230 h3 V287 h-3"/>
  <text class="fig-note" x="71" y="241" text-anchor="middle">a<tspan dy="3">11</tspan></text>
  <text class="fig-note" x="153" y="241" text-anchor="middle">a<tspan dy="3">12</tspan></text>
  <text class="fig-note" x="235" y="241" text-anchor="middle">a<tspan dy="3">13</tspan></text>
  <text class="fig-text" x="71" y="260" text-anchor="middle">a<tspan dy="3">21</tspan><tspan dy="-3"> − 2a</tspan><tspan dy="3">11</tspan></text>
  <text class="fig-text" x="153" y="260" text-anchor="middle">a<tspan dy="3">22</tspan><tspan dy="-3"> − 2a</tspan><tspan dy="3">12</tspan></text>
  <text class="fig-text" x="235" y="260" text-anchor="middle">a<tspan dy="3">23</tspan><tspan dy="-3"> − 2a</tspan><tspan dy="3">13</tspan></text>
  <text class="fig-note" x="71" y="281" text-anchor="middle">a<tspan dy="3">31</tspan></text>
  <text class="fig-note" x="153" y="281" text-anchor="middle">a<tspan dy="3">32</tspan></text>
  <text class="fig-note" x="235" y="281" text-anchor="middle">a<tspan dy="3">33</tspan></text>
  <text class="fig-note" x="153" y="302" text-anchor="middle">E<tspan dy="3">1</tspan><tspan dy="-3">A: only row 2 changed</tspan></text>
</svg>
```

```html figure=chain
<svg viewBox="0 0 300 322" role="img" aria-label="Three panels, one row operation each, on A with rows 2 1 1, 4 3 3, 8 7 9. Panel 1: E1, with minus 2 in row 2 column 1, times A gives rows 2 1 1, 0 1 1, 8 7 9. Panel 2: E2, with minus 4 in row 3 column 1, gives rows 2 1 1, 0 1 1, 0 3 5. Panel 3: E3, with minus 3 in row 3 column 2, gives U, rows 2 1 1, 0 1 1, 0 0 2, which is upper triangular.">
  <style>.chain-box { fill: var(--surface); stroke: var(--accent); } .chain-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">1  R<tspan dy="3">2</tspan><tspan dy="-3"> − 2R</tspan><tspan dy="3">1</tspan></text>
  <rect class="chain-ring" x="15" y="44" width="18" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M11 28 h-3 V77 h3 M77 28 h3 V77 h-3"/>
  <text class="fig-note" x="24" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="44" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="64" y="40" text-anchor="middle">0</text>
  <text class="fig-text" x="24" y="56" text-anchor="middle">−2</text>
  <text class="fig-note" x="44" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="64" y="56" text-anchor="middle">0</text>
  <text class="fig-note" x="24" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="44" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="64" y="72" text-anchor="middle">1</text>
  <text class="fig-note" x="89" y="56" text-anchor="middle">·</text>
  <path class="fig-line" d="M101 28 h-3 V77 h3 M173 28 h3 V77 h-3"/>
  <text class="fig-note" x="115" y="40" text-anchor="middle">2</text>
  <text class="fig-note" x="137" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="159" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="115" y="56" text-anchor="middle">4</text>
  <text class="fig-note" x="137" y="56" text-anchor="middle">3</text>
  <text class="fig-note" x="159" y="56" text-anchor="middle">3</text>
  <text class="fig-note" x="115" y="72" text-anchor="middle">8</text>
  <text class="fig-note" x="137" y="72" text-anchor="middle">7</text>
  <text class="fig-note" x="159" y="72" text-anchor="middle">9</text>
  <text class="fig-note" x="187" y="56" text-anchor="middle">=</text>
  <rect class="chain-box" x="201" y="44" width="72" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M201 28 h-3 V77 h3 M273 28 h3 V77 h-3"/>
  <text class="fig-note" x="215" y="40" text-anchor="middle">2</text>
  <text class="fig-note" x="237" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="259" y="40" text-anchor="middle">1</text>
  <text class="fig-text" x="215" y="56" text-anchor="middle">0</text>
  <text class="fig-text" x="237" y="56" text-anchor="middle">1</text>
  <text class="fig-text" x="259" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="215" y="72" text-anchor="middle">8</text>
  <text class="fig-note" x="237" y="72" text-anchor="middle">7</text>
  <text class="fig-note" x="259" y="72" text-anchor="middle">9</text>
  <text class="fig-note" x="44" y="94" text-anchor="middle">E<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="237" y="94" text-anchor="middle">E<tspan dy="3">1</tspan><tspan dy="-3">A</tspan></text>
  <path class="fig-line" d="M8 104 H292"/>
  <text class="fig-text" x="8" y="122">2  R<tspan dy="3">3</tspan><tspan dy="-3"> − 4R</tspan><tspan dy="3">1</tspan></text>
  <rect class="chain-ring" x="15" y="166" width="18" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M11 134 h-3 V183 h3 M77 134 h3 V183 h-3"/>
  <text class="fig-note" x="24" y="146" text-anchor="middle">1</text>
  <text class="fig-note" x="44" y="146" text-anchor="middle">0</text>
  <text class="fig-note" x="64" y="146" text-anchor="middle">0</text>
  <text class="fig-note" x="24" y="162" text-anchor="middle">0</text>
  <text class="fig-note" x="44" y="162" text-anchor="middle">1</text>
  <text class="fig-note" x="64" y="162" text-anchor="middle">0</text>
  <text class="fig-text" x="24" y="178" text-anchor="middle">−4</text>
  <text class="fig-note" x="44" y="178" text-anchor="middle">0</text>
  <text class="fig-note" x="64" y="178" text-anchor="middle">1</text>
  <text class="fig-note" x="89" y="162" text-anchor="middle">·</text>
  <path class="fig-line" d="M101 134 h-3 V183 h3 M173 134 h3 V183 h-3"/>
  <text class="fig-note" x="115" y="146" text-anchor="middle">2</text>
  <text class="fig-note" x="137" y="146" text-anchor="middle">1</text>
  <text class="fig-note" x="159" y="146" text-anchor="middle">1</text>
  <text class="fig-note" x="115" y="162" text-anchor="middle">0</text>
  <text class="fig-note" x="137" y="162" text-anchor="middle">1</text>
  <text class="fig-note" x="159" y="162" text-anchor="middle">1</text>
  <text class="fig-note" x="115" y="178" text-anchor="middle">8</text>
  <text class="fig-note" x="137" y="178" text-anchor="middle">7</text>
  <text class="fig-note" x="159" y="178" text-anchor="middle">9</text>
  <text class="fig-note" x="187" y="162" text-anchor="middle">=</text>
  <rect class="chain-box" x="201" y="166" width="72" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M201 134 h-3 V183 h3 M273 134 h3 V183 h-3"/>
  <text class="fig-note" x="215" y="146" text-anchor="middle">2</text>
  <text class="fig-note" x="237" y="146" text-anchor="middle">1</text>
  <text class="fig-note" x="259" y="146" text-anchor="middle">1</text>
  <text class="fig-note" x="215" y="162" text-anchor="middle">0</text>
  <text class="fig-note" x="237" y="162" text-anchor="middle">1</text>
  <text class="fig-note" x="259" y="162" text-anchor="middle">1</text>
  <text class="fig-text" x="215" y="178" text-anchor="middle">0</text>
  <text class="fig-text" x="237" y="178" text-anchor="middle">3</text>
  <text class="fig-text" x="259" y="178" text-anchor="middle">5</text>
  <text class="fig-note" x="44" y="200" text-anchor="middle">E<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="237" y="200" text-anchor="middle">E<tspan dy="3">2</tspan><tspan dy="-3">E</tspan><tspan dy="3">1</tspan><tspan dy="-3">A</tspan></text>
  <path class="fig-line" d="M8 210 H292"/>
  <text class="fig-text" x="8" y="228">3  R<tspan dy="3">3</tspan><tspan dy="-3"> − 3R</tspan><tspan dy="3">2</tspan></text>
  <rect class="chain-ring" x="35" y="272" width="18" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M11 240 h-3 V289 h3 M77 240 h3 V289 h-3"/>
  <text class="fig-note" x="24" y="252" text-anchor="middle">1</text>
  <text class="fig-note" x="44" y="252" text-anchor="middle">0</text>
  <text class="fig-note" x="64" y="252" text-anchor="middle">0</text>
  <text class="fig-note" x="24" y="268" text-anchor="middle">0</text>
  <text class="fig-note" x="44" y="268" text-anchor="middle">1</text>
  <text class="fig-note" x="64" y="268" text-anchor="middle">0</text>
  <text class="fig-note" x="24" y="284" text-anchor="middle">0</text>
  <text class="fig-text" x="44" y="284" text-anchor="middle">−3</text>
  <text class="fig-note" x="64" y="284" text-anchor="middle">1</text>
  <text class="fig-note" x="89" y="268" text-anchor="middle">·</text>
  <path class="fig-line" d="M101 240 h-3 V289 h3 M173 240 h3 V289 h-3"/>
  <text class="fig-note" x="115" y="252" text-anchor="middle">2</text>
  <text class="fig-note" x="137" y="252" text-anchor="middle">1</text>
  <text class="fig-note" x="159" y="252" text-anchor="middle">1</text>
  <text class="fig-note" x="115" y="268" text-anchor="middle">0</text>
  <text class="fig-note" x="137" y="268" text-anchor="middle">1</text>
  <text class="fig-note" x="159" y="268" text-anchor="middle">1</text>
  <text class="fig-note" x="115" y="284" text-anchor="middle">0</text>
  <text class="fig-note" x="137" y="284" text-anchor="middle">3</text>
  <text class="fig-note" x="159" y="284" text-anchor="middle">5</text>
  <text class="fig-note" x="187" y="268" text-anchor="middle">=</text>
  <rect class="chain-box" x="201" y="272" width="72" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M201 240 h-3 V289 h3 M273 240 h3 V289 h-3"/>
  <text class="fig-note" x="215" y="252" text-anchor="middle">2</text>
  <text class="fig-note" x="237" y="252" text-anchor="middle">1</text>
  <text class="fig-note" x="259" y="252" text-anchor="middle">1</text>
  <text class="fig-note" x="215" y="268" text-anchor="middle">0</text>
  <text class="fig-note" x="237" y="268" text-anchor="middle">1</text>
  <text class="fig-note" x="259" y="268" text-anchor="middle">1</text>
  <text class="fig-text" x="215" y="284" text-anchor="middle">0</text>
  <text class="fig-text" x="237" y="284" text-anchor="middle">0</text>
  <text class="fig-text" x="259" y="284" text-anchor="middle">2</text>
  <text class="fig-note" x="44" y="306" text-anchor="middle">E<tspan dy="3">3</tspan></text>
  <text class="fig-text" x="237" y="306" text-anchor="middle">U</text>
</svg>
```

```html figure=ell
<svg viewBox="0 0 300 130" role="img" aria-label="Two lower triangular matrices. L inverse, the product E3 E2 E1, has rows 1 0 0, minus 2 1 0, 2 minus 3 1; its entry 2 mixes two steps. L, the product of the inverses, has rows 1 0 0, 2 1 0, 4 3 1: the multipliers 2, 4 and 3 sit where their steps worked.">
  <style>.ell-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">L<tspan dy="-4">−1</tspan><tspan dy="4"> = E</tspan><tspan dy="3">3</tspan><tspan dy="-3">E</tspan><tspan dy="3">2</tspan><tspan dy="-3">E</tspan><tspan dy="3">1</tspan></text>
  <rect class="ell-ring" x="27" y="64" width="22" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M23 32 h-3 V81 h3 M101 32 h3 V81 h-3"/>
  <text class="fig-note" x="38" y="44" text-anchor="middle">1</text>
  <text class="fig-note" x="62" y="44" text-anchor="middle">0</text>
  <text class="fig-note" x="86" y="44" text-anchor="middle">0</text>
  <text class="fig-note" x="38" y="60" text-anchor="middle">−2</text>
  <text class="fig-note" x="62" y="60" text-anchor="middle">1</text>
  <text class="fig-note" x="86" y="60" text-anchor="middle">0</text>
  <text class="fig-text" x="38" y="76" text-anchor="middle">2</text>
  <text class="fig-note" x="62" y="76" text-anchor="middle">−3</text>
  <text class="fig-note" x="86" y="76" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="104">here 2 = −4 + 3·2</text>
  <text class="fig-note" x="8" y="120">mixes two steps</text>
  <text class="fig-text" x="152" y="16">L = E<tspan dy="3">1</tspan><tspan dy="-7">−1</tspan><tspan dy="4">E</tspan><tspan dy="3">2</tspan><tspan dy="-7">−1</tspan><tspan dy="4">E</tspan><tspan dy="3">3</tspan><tspan dy="-7">−1</tspan></text>
  <rect class="ell-ring" x="179" y="48" width="22" height="16" rx="3" pointer-events="none"/>
  <rect class="ell-ring" x="179" y="64" width="22" height="16" rx="3" pointer-events="none"/>
  <rect class="ell-ring" x="203" y="64" width="22" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M175 32 h-3 V81 h3 M253 32 h3 V81 h-3"/>
  <text class="fig-note" x="190" y="44" text-anchor="middle">1</text>
  <text class="fig-note" x="214" y="44" text-anchor="middle">0</text>
  <text class="fig-note" x="238" y="44" text-anchor="middle">0</text>
  <text class="fig-text" x="190" y="60" text-anchor="middle">2</text>
  <text class="fig-note" x="214" y="60" text-anchor="middle">1</text>
  <text class="fig-note" x="238" y="60" text-anchor="middle">0</text>
  <text class="fig-text" x="190" y="76" text-anchor="middle">4</text>
  <text class="fig-text" x="214" y="76" text-anchor="middle">3</text>
  <text class="fig-note" x="238" y="76" text-anchor="middle">1</text>
  <text class="fig-note" x="152" y="104">2, 4, 3: the step</text>
  <text class="fig-note" x="152" y="120">multipliers, in place</text>
</svg>
```

```html figure=subst
<svg viewBox="0 0 300 196" role="img" aria-label="Two panels. Panel 1: L beside b, which is 4, 10, 24. Going down, y1 is 4, y2 is 10 minus 2 times 4, which is 2, and y3 is 24 minus 4 times 4 minus 3 times 2, which is 2. Panel 2: U beside y, which is 4, 2, 2. Going up, row 3 gives 2 x3 equals 2, so x3 is 1; row 2 gives x2 plus 1 equals 2, so x2 is 1; row 1 gives 2 x1 plus 1 plus 1 equals 4, so x1 is 1.">
  <text class="fig-text" x="8" y="16">1  forward: L y = b</text>
  <path class="fig-line" d="M11 28 h-3 V77 h3 M97 28 h3 V77 h-3"/>
  <text class="fig-note" x="24" y="40" text-anchor="middle">1</text>
  <text class="fig-note" x="44" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="64" y="40" text-anchor="middle">0</text>
  <text class="fig-note" x="84" y="40" text-anchor="middle">4</text>
  <text class="fig-note" x="24" y="56" text-anchor="middle">2</text>
  <text class="fig-note" x="44" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="64" y="56" text-anchor="middle">0</text>
  <text class="fig-note" x="84" y="56" text-anchor="middle">10</text>
  <text class="fig-note" x="24" y="72" text-anchor="middle">4</text>
  <text class="fig-note" x="44" y="72" text-anchor="middle">3</text>
  <text class="fig-note" x="64" y="72" text-anchor="middle">1</text>
  <text class="fig-note" x="84" y="72" text-anchor="middle">24</text>
  <path class="fig-line" d="M74 28 V77"/>
  <text class="fig-text" x="114" y="40">y<tspan dy="3">1</tspan><tspan dy="-3"> = 4</tspan></text>
  <text class="fig-text" x="114" y="56">y<tspan dy="3">2</tspan><tspan dy="-3"> = 10 − 2·4 = 2</tspan></text>
  <text class="fig-text" x="114" y="72">y<tspan dy="3">3</tspan><tspan dy="-3"> = 24 − 4·4 − 3·2 = 2</tspan></text>
  <path class="fig-line" d="M8 92 H292"/>
  <text class="fig-text" x="8" y="110">2  back: U x = y</text>
  <path class="fig-line" d="M11 122 h-3 V171 h3 M97 122 h3 V171 h-3"/>
  <text class="fig-note" x="24" y="134" text-anchor="middle">2</text>
  <text class="fig-note" x="44" y="134" text-anchor="middle">1</text>
  <text class="fig-note" x="64" y="134" text-anchor="middle">1</text>
  <text class="fig-note" x="84" y="134" text-anchor="middle">4</text>
  <text class="fig-note" x="24" y="150" text-anchor="middle">0</text>
  <text class="fig-note" x="44" y="150" text-anchor="middle">1</text>
  <text class="fig-note" x="64" y="150" text-anchor="middle">1</text>
  <text class="fig-note" x="84" y="150" text-anchor="middle">2</text>
  <text class="fig-note" x="24" y="166" text-anchor="middle">0</text>
  <text class="fig-note" x="44" y="166" text-anchor="middle">0</text>
  <text class="fig-note" x="64" y="166" text-anchor="middle">2</text>
  <text class="fig-note" x="84" y="166" text-anchor="middle">2</text>
  <path class="fig-line" d="M74 122 V171"/>
  <text class="fig-text" x="114" y="134">2x<tspan dy="3">1</tspan><tspan dy="-3"> + 1 + 1 = 4, so x</tspan><tspan dy="3">1</tspan><tspan dy="-3"> = 1</tspan></text>
  <text class="fig-text" x="114" y="150">x<tspan dy="3">2</tspan><tspan dy="-3"> + 1 = 2, so x</tspan><tspan dy="3">2</tspan><tspan dy="-3"> = 1</tspan></text>
  <text class="fig-text" x="114" y="166">2x<tspan dy="3">3</tspan><tspan dy="-3"> = 2, so x</tspan><tspan dy="3">3</tspan><tspan dy="-3"> = 1</tspan></text>
  <text class="fig-note" x="114" y="188">row 3 first, then 2, then 1</text>
</svg>
```

```html figure=why
<svg viewBox="0 0 300 302" role="img" aria-label="Three panels with grey squares for any number. Panel 1: an upper triangular U times the upper triangular M transpose gives an upper triangular R R transpose. Panel 2: R R transpose is symmetric, entry i j equals entry j i, shown with letters p q r, q s t, r t u. Panel 3: zeros below the diagonal, mirrored by symmetry, give zeros above it too, so R R transpose is diagonal, and the rows of R are orthogonal.">
  <style>.why-ring { fill: none; stroke: var(--accent); stroke-width: 1.5; } .why-num { fill: var(--line); } .why-diag { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="why-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">1  upper · upper</text>
  <rect class="why-num" x="28" y="30" width="12" height="12" rx="2"/>
  <rect class="why-num" x="44" y="30" width="12" height="12" rx="2"/>
  <rect class="why-num" x="60" y="30" width="12" height="12" rx="2"/>
  <text class="fig-note" x="34" y="56" text-anchor="middle">0</text>
  <rect class="why-num" x="44" y="46" width="12" height="12" rx="2"/>
  <rect class="why-num" x="60" y="46" width="12" height="12" rx="2"/>
  <text class="fig-note" x="34" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="50" y="72" text-anchor="middle">0</text>
  <rect class="why-num" x="60" y="62" width="12" height="12" rx="2"/>
  <path class="fig-line" d="M27 27 h-3 V77 h3 M73 27 h3 V77 h-3"/>
  <text class="fig-note" x="94" y="58" text-anchor="middle">·</text>
  <rect class="why-num" x="118" y="30" width="12" height="12" rx="2"/>
  <rect class="why-num" x="134" y="30" width="12" height="12" rx="2"/>
  <rect class="why-num" x="150" y="30" width="12" height="12" rx="2"/>
  <text class="fig-note" x="124" y="56" text-anchor="middle">0</text>
  <rect class="why-num" x="134" y="46" width="12" height="12" rx="2"/>
  <rect class="why-num" x="150" y="46" width="12" height="12" rx="2"/>
  <text class="fig-note" x="124" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="140" y="72" text-anchor="middle">0</text>
  <rect class="why-num" x="150" y="62" width="12" height="12" rx="2"/>
  <path class="fig-line" d="M117 27 h-3 V77 h3 M163 27 h3 V77 h-3"/>
  <text class="fig-note" x="184" y="58" text-anchor="middle">=</text>
  <rect class="why-num" x="208" y="30" width="12" height="12" rx="2"/>
  <rect class="why-num" x="224" y="30" width="12" height="12" rx="2"/>
  <rect class="why-num" x="240" y="30" width="12" height="12" rx="2"/>
  <text class="fig-note" x="214" y="56" text-anchor="middle">0</text>
  <rect class="why-num" x="224" y="46" width="12" height="12" rx="2"/>
  <rect class="why-num" x="240" y="46" width="12" height="12" rx="2"/>
  <text class="fig-note" x="214" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="230" y="72" text-anchor="middle">0</text>
  <rect class="why-num" x="240" y="62" width="12" height="12" rx="2"/>
  <path class="fig-line" d="M207 27 h-3 V77 h3 M253 27 h3 V77 h-3"/>
  <text class="fig-note" x="50" y="94" text-anchor="middle">U</text>
  <text class="fig-note" x="140" y="94" text-anchor="middle">M<tspan dy="-4">T</tspan></text>
  <text class="fig-text" x="230" y="94" text-anchor="middle">RR<tspan dy="-4">T</tspan></text>
  <path class="fig-line" d="M8 104 H292"/>
  <text class="fig-text" x="8" y="122">2  symmetric</text>
  <rect class="why-ring" x="49" y="136" width="16" height="16" rx="3" pointer-events="none"/>
  <rect class="why-ring" x="31" y="152" width="16" height="16" rx="3" pointer-events="none"/>
  <path class="fig-line" d="M27 136 h-3 V185 h3 M87 136 h3 V185 h-3"/>
  <text class="fig-note" x="39" y="148" text-anchor="middle">p</text>
  <text class="fig-text" x="57" y="148" text-anchor="middle">q</text>
  <text class="fig-note" x="75" y="148" text-anchor="middle">r</text>
  <text class="fig-text" x="39" y="164" text-anchor="middle">q</text>
  <text class="fig-note" x="57" y="164" text-anchor="middle">s</text>
  <text class="fig-note" x="75" y="164" text-anchor="middle">t</text>
  <text class="fig-note" x="39" y="180" text-anchor="middle">r</text>
  <text class="fig-note" x="57" y="180" text-anchor="middle">t</text>
  <text class="fig-note" x="75" y="180" text-anchor="middle">u</text>
  <text class="fig-note" x="106" y="156">entry (i, j) = entry (j, i)</text>
  <text class="fig-note" x="106" y="172">the two q match</text>
  <path class="fig-line" d="M8 196 H292"/>
  <text class="fig-text" x="8" y="214">3  zeros mirror</text>
  <rect class="why-num" x="28" y="228" width="12" height="12" rx="2"/>
  <rect class="why-num" x="44" y="228" width="12" height="12" rx="2"/>
  <rect class="why-num" x="60" y="228" width="12" height="12" rx="2"/>
  <text class="fig-note" x="34" y="254" text-anchor="middle">0</text>
  <rect class="why-num" x="44" y="244" width="12" height="12" rx="2"/>
  <rect class="why-num" x="60" y="244" width="12" height="12" rx="2"/>
  <text class="fig-note" x="34" y="270" text-anchor="middle">0</text>
  <text class="fig-note" x="50" y="270" text-anchor="middle">0</text>
  <rect class="why-num" x="60" y="260" width="12" height="12" rx="2"/>
  <path class="fig-line" d="M27 225 h-3 V275 h3 M73 225 h3 V275 h-3"/>
  <path class="fig-line" d="M86 252 H132" marker-end="url(#why-arrow)"/>
  <rect class="why-diag" x="148" y="228" width="12" height="12" rx="2"/>
  <text class="fig-note" x="170" y="238" text-anchor="middle">0</text>
  <text class="fig-note" x="186" y="238" text-anchor="middle">0</text>
  <text class="fig-note" x="154" y="254" text-anchor="middle">0</text>
  <rect class="why-diag" x="164" y="244" width="12" height="12" rx="2"/>
  <text class="fig-note" x="186" y="254" text-anchor="middle">0</text>
  <text class="fig-note" x="154" y="270" text-anchor="middle">0</text>
  <text class="fig-note" x="170" y="270" text-anchor="middle">0</text>
  <rect class="why-diag" x="180" y="260" width="12" height="12" rx="2"/>
  <path class="fig-line" d="M147 225 h-3 V275 h3 M193 225 h3 V275 h-3"/>
  <text class="fig-note" x="50" y="292" text-anchor="middle">zeros below</text>
  <text class="fig-text" x="170" y="292" text-anchor="middle">diagonal</text>
  <text class="fig-note" x="210" y="250">rows of R</text>
  <text class="fig-note" x="210" y="266">orthogonal</text>
</svg>
```
