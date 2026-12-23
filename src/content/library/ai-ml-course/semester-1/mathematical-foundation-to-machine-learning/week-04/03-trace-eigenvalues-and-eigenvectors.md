---
title: "Trace, eigenvalues and eigenvectors"
date: 2026-11-22
description: "The trace of a matrix, the eigenvalue equation, the characteristic polynomial, and a four-step procedure for finding eigenvalues and eigenvectors of a square matrix."
---

Multiply a matrix by a vector and you usually get a vector that points in a new direction. But some directions are special: the matrix sends the vector straight back along the same line, only stretched, shrunk, flipped, or collapsed to zero. Those special directions are called **eigenvectors**, and the multiplier for each one is its **eigenvalue**.

Where does this come up in machine learning? Principal component analysis, [PCA](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/), keeps the directions in which the data spread out most. Those directions turn out to be eigenvectors of a symmetric matrix built from the data.

This post works through how to find eigenvalues and eigenvectors by hand, starting from a simpler idea, the trace, that appears inside the eigenvalue equation. Throughout, matrices are square with real entries unless a specific size is given, and $(2, 1)$ written in a line of text means the column vector with entries 2 and 1.

## Trace

The **trace** of a square matrix is the sum of the entries on its main diagonal, where the row number equals the column number. It is written $\operatorname{tr}(A)$ and read "trace of A."

For an $n \times n$ matrix $A$, with $a_{ii}$ meaning the entry in row $i$, column $i$:

$$
\begin{aligned}
\operatorname{tr}(A)
&= \sum_{i=1}^{n} a_{ii} \\
&= a_{11} + a_{22}
  + \dots + a_{nn}
\end{aligned}
$$

The $\sum$ notation means: add up the terms for every value of $i$ from 1 to $n$.

Like the [determinant](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/), the trace is defined only for square matrices. A $2 \times 3$ matrix has no trace, because it is not square.

```figure
trace
Left: a 3 by 3 matrix with its diagonal boxed, trace 6. Right: a 2 by 3 matrix, not square, so no trace.
```

### Four rules for the trace

Each rule needs certain conditions on the matrices involved.

**Rule 1.** If $A$ and $B$ are both $n \times n$, then $\operatorname{tr}(A + B) = \operatorname{tr}(A) + \operatorname{tr}(B)$. The reason: matrices add entry by entry, so their diagonals add entry by entry.

**Rule 2.** For any number $\alpha$ (including 0) and any square matrix $A$, $\operatorname{tr}(\alpha A) = \alpha \operatorname{tr}(A)$. Every entry is multiplied by $\alpha$, including the diagonal ones. For a $2 \times 2$ matrix: $\alpha a_{11} + \alpha a_{22} = \alpha(a_{11} + a_{22})$.

**Rule 3.** $\operatorname{tr}(I_n) = n$, where $I_n$ is the $n \times n$ identity matrix (1 on every diagonal entry, 0 elsewhere). The diagonal has $n$ ones, and they add to $n$.

**Rule 4.** If $A$ is $n \times k$ and $B$ is $k \times n$, then $\operatorname{tr}(AB) = \operatorname{tr}(BA)$. Neither $A$ nor $B$ needs to be square. The product $AB$ is $n \times n$ and $BA$ is $k \times k$, so when $n \neq k$ the two products have different sizes, yet the same trace. If the sizes do not match the pattern ($n \times k$ and $k \times n$), at least one of the two products either does not exist or is not square, and the rule says nothing.

Why does rule 4 hold? Both $\operatorname{tr}(AB)$ and $\operatorname{tr}(BA)$ add up exactly the same products $a_{ij} b_{ji}$, for every $i$ from 1 to $n$ and every $j$ from 1 to $k$, in a different grouping order.

Before the example below: if $A$ is $2 \times 3$ and $B$ is $3 \times 2$, what are the sizes of $AB$ and $BA$?

Take $A$ with rows $(1, 2, 0)$ and $(0, 1, 3)$, and $B$ with rows $(1, 0)$, $(2, 1)$, $(0, 1)$.

$AB$ is $2 \times 2$ with rows $(5, 2)$ and $(2, 4)$. Its trace is $5 + 4 = 9$.

$BA$ is $3 \times 3$ with rows $(1, 2, 0)$, $(2, 5, 3)$, $(0, 1, 3)$. Its trace is $1 + 5 + 3 = 9$.

Different sizes, same trace.

```figure
trab
A is 2 by 3, B is 3 by 2. AB is 2 by 2 with trace 9, BA is 3 by 3 with trace 9.
```

## One matrix, two vectors

Consider the matrix

$$
A = \begin{bmatrix}
3 & -2 \\ 1 & 0
\end{bmatrix}
$$

and two vectors:

$$
u = \begin{bmatrix} -1 \\ 1 \end{bmatrix},
\quad
v = \begin{bmatrix} 2 \\ 1 \end{bmatrix}
$$

Before reading on, try computing $Au$ and $Av$ yourself. Each entry of the result is one row of $A$ times the column vector.

$$
\begin{aligned}
Au &= \begin{bmatrix}
3(-1) + (-2)(1) \\
1(-1) + 0(1)
\end{bmatrix} \\
&= \begin{bmatrix} -5 \\ -1 \end{bmatrix}
\\[6pt]
Av &= \begin{bmatrix}
3(2) + (-2)(1) \\
1(2) + 0(1)
\end{bmatrix} \\
&= \begin{bmatrix} 4 \\ 2 \end{bmatrix}
= 2v
\end{aligned}
$$

Look at $Au = (-5, -1)$. Is that a multiple of $u = (-1, 1)$? The first entry would need the multiplier to be 5, but the second entry would need it to be $-1$. No single number works, so $Au$ is not a multiple of $u$. The matrix sent $u$ to a completely new direction.

Now look at $Av = (4, 2) = 2v$. The result lands right back on $v$, only twice as long. That is the kind of vector we care about.

```figure
uv
Top: u and Au point in different directions. Bottom: v and Av lie on the same line through the origin, with Av twice as long.
```

The multiplier does not have to be 2. For other matrices or other special vectors, $Av$ could be $10v$ (stretched far out), $0.3v$ (shrunk), $-v$ (flipped to the opposite direction along the same line), $0$ (the zero vector), or simply $v$ itself (multiplier 1, unchanged). Every scalar multiple of $v$ stays on the line through the origin and $v$.

```figure
line
The line through the origin and v, with multiples marked: minus v (flipped), 0, 0.3v (shrunk), v, 2v (stretched), and 10v further along.
```

## Definition

Let $A$ be an $n \times n$ matrix. A non-zero vector $x$ is an **eigenvector** of $A$ with **eigenvalue** $\lambda$ (a number; $\lambda$ is the Greek letter lambda) when

$$
Ax = \lambda x, \qquad x \neq 0
$$

The eigenvalue is also called a **characteristic value**.

In the example above, $v = (2, 1)$ is an eigenvector of $A$ with eigenvalue 2.

Two conditions are built into the definition, and each one rules something out:

1. $Ax$ must be a scalar multiple of $x$. The vector $u = (-1, 1)$ fails this condition.
2. $x$ must not be the zero vector. Why? Because $A \cdot 0 = \lambda \cdot 0$ is true for every number $\lambda$, so every number would count as an eigenvalue and the word would carry no information.

An eigenvalue is allowed to be 0 (you will see one shortly). An eigenvector is never the zero vector.

### Multiples of an eigenvector

If $x$ is an eigenvector of $A$ with eigenvalue $\lambda$, then $cx$ is also an eigenvector with the same eigenvalue, for every $c \neq 0$:

$$
\begin{aligned}
A(cx) &= c(Ax) \\
&= c(\lambda x)
  = \lambda(cx)
\end{aligned}
$$

The first step uses the fact that a scalar can be moved out of a matrix product. The requirement $c \neq 0$ keeps $cx$ from being the zero vector.

So $2x$, $-3x$, $10x$, $100x$ are all eigenvectors with the same eigenvalue. Any one of them can serve as the answer. Note that scaling the eigenvalue instead (asking about $Ax = 5\lambda x$, for instance) does not give you a new eigenvector in general; only the vector itself can be scaled.

### Can eigenvalues be complex?

The eigenvalue need not be a real number, even when every entry of $A$ is real. Consider the matrix

$$
\begin{bmatrix}
0 & -1 \\ 1 & 0
\end{bmatrix}
$$

This matrix rotates every vector in the plane by 90 degrees anticlockwise. No non-zero vector in the plane lands back on its own line, so there is no real eigenvalue. Its eigenvalues are the complex numbers $i$ and $-i$, where $i^2 = -1$.

A real [symmetric matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/) (one that equals its own transpose) always has real eigenvalues. The reason is given in a [later post on symmetric matrices and the spectral theorem](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/).

Which of $(1, 1)$, $(4, 2)$, $(0, 0)$, $(1, 0)$ are eigenvectors of the matrix $A$ with rows $(3, -2)$ and $(1, 0)$, and with what eigenvalue?

> **Answers.**
>
> $(1, 1)$: $A(1, 1) = (1, 1)$. Yes, eigenvalue 1. $(4, 2)$: this is $2v$. $A(4, 2) = (8, 4) = 2(4, 2)$. Yes, eigenvalue 2. $(0, 0)$: never an eigenvector, by definition. $(1, 0)$: $A(1, 0) = (3, 1)$, which is not a multiple of $(1, 0)$. No.

## From the definition to a determinant

The strategy is to find the eigenvalues first, then go back and find the eigenvectors. To find eigenvalues, rewrite $Ax = \lambda x$ as a [homogeneous system](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/) (one where the right-hand side is all zeros):

$$
\begin{aligned}
Ax &= \lambda x \\
Ax - \lambda x &= 0 \\
Ax - \lambda I x &= 0 \\
(A - \lambda I)\,x &= 0
\end{aligned}
$$

The third line needs a word of explanation. We cannot write $A - \lambda$ because subtracting a number from a matrix is not defined. Instead we use $\lambda I x = \lambda x$ (since $Ix = x$) to turn the scalar $\lambda$ into the matrix $\lambda I$, where $I$ is the identity of the same size as $A$ ($I_2$ for a $2 \times 2$ matrix, $I_3$ for a $3 \times 3$). That lets us factor out $x$ in the fourth line.

Write $B = A - \lambda I$. The system $Bx = 0$ always has the solution $x = 0$. The question is whether it has any other solution.

- If $\det B \neq 0$, then $B$ has [full rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/) $n$, and $x = 0$ is the only solution. No eigenvector exists for this $\lambda$.
- If $\det B = 0$, then $B$ is singular and its [rank is below $n$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/), the number of unknowns. That means there is at least one free variable, so infinitely many solutions exist, including non-zero ones. Those non-zero solutions are eigenvectors.

```figure
fork
The system (A minus lambda I)x = 0 splits into two cases. Determinant not 0 leads to only x = 0, no eigenvector. Determinant 0 leads to a free variable and eigenvectors.
```

This gives the key condition. For a square matrix $A$, the number $\lambda$ is an eigenvalue exactly when

$$
\det(A - \lambda I) = 0
$$

The same determinant is also written $|A - \lambda I|$.

When you expand $|A - \lambda I|$ using the [determinant rules](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/01-determinants/), you get a polynomial in $\lambda$ of degree $n$. This is the **characteristic polynomial** of $A$. Setting it to zero gives the **characteristic equation**, and its roots are the eigenvalues.

## The 2 by 2 case

For a general $2 \times 2$ matrix

$$
A = \begin{bmatrix}
a & b \\ c & d
\end{bmatrix}
$$

subtracting $\lambda I$ changes only the diagonal:

$$
A - \lambda I = \begin{bmatrix}
a - \lambda & b \\
c & d - \lambda
\end{bmatrix}
$$

The $2 \times 2$ determinant is the first diagonal product minus the other:

$$
\begin{aligned}
|A - \lambda I|
&= (a - \lambda)(d - \lambda) \\
&\quad - bc \\
&= \lambda^2 - (a + d)\lambda \\
&\quad + (ad - bc)
\end{aligned}
$$

Notice what appears: $a + d$ is the trace, and $ad - bc$ is the determinant of $A$. So the characteristic equation of every $2 \times 2$ matrix is

$$
\begin{aligned}
\lambda^2
  &- \operatorname{tr}(A)\,\lambda \\
  &+ \det A = 0
\end{aligned}
$$

This is a quadratic in $\lambda$, so it has two roots $\lambda_1$ and $\lambda_2$ (which may be equal or complex). A standard fact about quadratics $\lambda^2 - s\lambda + p = 0$ is that the roots add to $s$ and multiply to $p$. Applied here:

$$
\begin{aligned}
\lambda_1 + \lambda_2
  &= \operatorname{tr}(A) \\
\lambda_1 \lambda_2
  &= \det A
\end{aligned}
$$

These two identities give a quick check on any eigenvalue calculation.

**Example.** The matrix with rows $(3, -2)$ and $(1, 0)$ has trace 3 and determinant $3 \cdot 0 - (-2) \cdot 1 = 2$.

$$
\begin{aligned}
\lambda^2 - 3\lambda + 2 &= 0 \\
(\lambda - 1)(\lambda - 2) &= 0
\end{aligned}
$$

Eigenvalues 1 and 2, the same two that appeared in the eigenvector questions above.

## The same two facts for any size

For every $n \times n$ matrix, with eigenvalues $\lambda_1, \dots, \lambda_n$ (each root counted as many times as it repeats, complex ones included):

$$
\begin{aligned}
\operatorname{tr}(A)
  &= \sum_{i=1}^{n} \lambda_i \\
\det A
  &= \prod_{i=1}^{n} \lambda_i
\end{aligned}
$$

The symbol $\prod$ means "multiply all the terms," just as $\sum$ means "add all the terms."

The reasoning starts from the fact that the characteristic polynomial has degree $n$ and splits into $n$ linear factors (one per root, allowing complex roots):

$$
\det(A - \lambda I)
  = \prod_{i=1}^{n} (\lambda_i - \lambda)
$$

**Determinant identity.** Set $\lambda = 0$ on both sides. The left side becomes $\det A$. The right side becomes $\prod \lambda_i$. They are equal.

**Trace identity.** Compare the coefficient of $\lambda^{n-1}$ on the two sides. On the right, you get it by taking the $-\lambda$ factor from $n - 1$ of the brackets and the $\lambda_i$ from the remaining one; that gives $(-1)^{n-1} \sum \lambda_i$. On the left, only the product of the diagonal entries $(a_{ii} - \lambda)$ reaches the power $\lambda^{n-1}$; every other term of the determinant misses at least two diagonal entries, so it contributes at most $\lambda^{n-2}$. The diagonal product gives $(-1)^{n-1} \sum a_{ii}$. Equal coefficients, equal sums.

**Check 1.** The matrix with rows $(2, 1)$ and $(1, 2)$ has eigenvalues 3 and 1. Trace: $4 = 3 + 1$. Determinant: $4 - 1 = 3 = 3 \times 1$.

**Check 2.** The $3 \times 3$ matrix with rows $(5, 4, 2)$, $(4, 5, 2)$, $(2, 2, 2)$ has eigenvalues 10, 1, 1 (the 1 counted twice). Trace: $5 + 5 + 2 = 12 = 10 + 1 + 1$. Determinant: $10 = 10 \times 1 \times 1$. (This matrix is [worked through in full](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/04-a-3x3-eigen-example-and-multiplicity/) in the post on repeated eigenvalues and multiplicity.)

**A consequence:** 0 is an eigenvalue of $A$ exactly when $\det A = 0$, because the product of the eigenvalues equals the determinant.

**Triangular matrices.** The eigenvalues of a triangular matrix are its diagonal entries. $A - \lambda I$ is triangular too, so its determinant is the [product of its diagonal](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/), which is 0 exactly when $\lambda$ equals some $a_{ii}$. For example, the matrix with rows $(2, 1)$ and $(0, 3)$ has eigenvalues 2 and 3.

**Powers and the inverse.** If $Ax = \lambda x$, then $A^2x = A(\lambda x) = \lambda^2 x$, and in the same way $A^k x = \lambda^k x$ for every whole number $k \geq 1$. When $A$ has an inverse, multiplying $Ax = \lambda x$ by $A^{-1}$ gives $A^{-1}x = \tfrac{1}{\lambda}x$ ($\lambda$ is not 0, because $\det A \neq 0$). In each case $x$ is still an eigenvector, with a new eigenvalue.

## The procedure

Here is the method, step by step, for any square matrix.

1. **Form** $A - \lambda I$: subtract $\lambda$ from each diagonal entry of $A$.
2. **Characteristic equation:** set $|A - \lambda I| = 0$.
3. **Solve** for $\lambda_1, \lambda_2, \dots$ and list them from largest to smallest (when they are real).
4. **For each distinct eigenvalue** in turn: substitute it back into $A - \lambda I$ and solve the homogeneous system $(A - \lambda I)x = 0$ for the eigenvectors.

The ordering in step 3, largest first, is a habit rather than a requirement of the method itself. It matters later: the [singular value decomposition](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/03-the-singular-value-decomposition/) needs its values arranged largest first.

In step 4, the right-hand side is zero, so it stays zero under row operations. There is no augmented column to carry along.

### In code

For a $2 \times 2$ matrix with real eigenvalues, the procedure translates directly:

```js
// Step 1 to 3: the eigenvalues of [[a, b], [c, d]] from
// lambda² − tr*lambda + det = 0, largest first.
function eigenvalues2(a, b, c, d) {
  const tr = a + d, det = a * d - b * c;
  const disc = tr * tr - 4 * det;          // below 0: complex roots
  if (disc < 0) return null;
  const r = Math.sqrt(disc);
  return [(tr + r) / 2, (tr - r) / 2];
}

// Step 4: one eigenvector for lambda. Row 1 of A − lambda*I is
// (a − lambda, b), and (b, lambda − a) makes that row times x zero.
// If row 1 is all zero, use row 2, (c, d − lambda), the same way.
function eigenvector2(a, b, c, d, lambda) {
  if (a - lambda !== 0 || b !== 0) return [b, lambda - a];
  if (c !== 0 || d - lambda !== 0) return [lambda - d, c];
  return [1, 0];                           // A − lambda*I is zero: any x works
}

eigenvalues2(1, 1, 1, 1);         // [2, 0]
eigenvector2(1, 1, 1, 1, 2);      // [1, 1]
eigenvector2(1, 1, 1, 1, 0);      // [1, -1]
```

The variable `disc` is $\operatorname{tr}(A)^2 - 4\det A$, the discriminant under the square root. When it is negative, the roots are complex and the function returns `null`.

A practical note: with decimal numbers, rounding errors rarely leave an exact zero. Compare against a small tolerance instead of using `!== 0`.

The outputs match the worked example that follows.

## Worked example

$$
A = \begin{bmatrix}
1 & 1 \\ 1 & 1
\end{bmatrix}
$$

Before working through the steps, try this in your head: multiply $A$ by $(1, 1)$ and by $(1, -1)$. Step 4 will find the same two vectors.

### Steps 1 to 3: finding the eigenvalues

Subtracting $\lambda$ from the diagonal gives $1 - \lambda$ on each diagonal entry and 1 elsewhere. The determinant by $ad - bc$, set to zero:

$$
\begin{aligned}
(1 - \lambda)^2 - 1 &= 0 \\
(1 - \lambda)^2 &= 1 \\
1 - \lambda &= \pm 1 \\
\lambda &= 2 \text{ or } 0
\end{aligned}
$$

Moving the 1 across and taking a square root is shorter than expanding the quadratic. The $\pm$ arises because a number whose square is 1 is either 1 or $-1$: the branch $1 - \lambda = 1$ gives $\lambda = 0$, and $1 - \lambda = -1$ gives $\lambda = 2$. Listed largest first: 2, 0.

```figure
eig
Five panels showing the eigenvalue calculation for the all-ones matrix, ending with eigenvalues 2 and 0.
```

**Check:** $2 + 0 = 2$ matches the trace $1 + 1$, and $2 \times 0 = 0$ matches the determinant $1 - 1$.

### Step 4: the eigenvectors

The vector $x$ has as many entries as $A$ has columns. Here that means two entries, $x_1$ and $x_2$. (For a $3 \times 3$ matrix there would be three.) The zero on the right-hand side is the zero vector of the same size.

**Eigenvalue** $\lambda = 2$. Substitute into $A - \lambda I$:

$$
A - 2I = \begin{bmatrix}
-1 & 1 \\ 1 & -1
\end{bmatrix}
$$

Add row 1 to row 2 ($R_2 \to R_2 + R_1$) to put a zero under the [pivot](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/) $-1$. Row 2 becomes $(0, 0)$.

Column 2 has no pivot, so $x_2$ is a free variable. Call it $k$. Row 1 says $-x_1 + k = 0$, giving $x_1 = k$.

The general solution is $x = k(1, 1)$. Any $k \neq 0$ gives an eigenvector. Take $(1, 1)$.

Check: $A(1, 1) = (2, 2) = 2 \cdot (1, 1)$.

```figure
vec2
Five panels showing the eigenvector for eigenvalue 2: row reduction, the free variable, and the check.
```

Why can $x_2$ be any number $k$?

> **Answers.**
>
> After the row operation, the only non-zero row has its pivot (its first non-zero entry) in column 1. Column 2 has no pivot, so $x_2$ is a [free variable](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/06-echelon-forms-pivots-and-free-variables/). The value of $x_1$ then follows from row 1.

**Eigenvalue** $\lambda = 0$. Try this one yourself before reading on.

$A - 0I = A$ itself: subtracting 0 changes nothing. Subtract row 1 from row 2 ($R_2 \to R_2 - R_1$): row 2 becomes $(0, 0)$.

$x_2$ is free; call it $c$. Row 1 says $x_1 + c = 0$, so $x_1 = -c$.

The general solution is $x = (-c, c) = -c(1, -1)$. The eigenvector is $(1, -1)$. (The factor $-c$ was pulled out only to avoid a minus sign in the first entry. Writing $(-1, 1)$ is equally correct.)

Check: $A(1, -1) = (0, 0) = 0 \cdot (1, -1)$.

```figure
vec0
Five panels showing the eigenvector for eigenvalue 0: row reduction, the free variable, and the check.
```

Eigenvalue 0 is allowed, and this matrix has one. Notice that $\det A = 0$ here, as the product-of-eigenvalues identity requires.

## Eigenspace

The **eigenspace** of $A$ for an eigenvalue $\lambda$, written $E_\lambda$, is the set of all eigenvectors for that eigenvalue together with the zero vector. It is the set of all solutions to $(A - \lambda I)x = 0$, which is the [null space](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-02/03-subspaces-and-the-null-space/) of $A - \lambda I$, and therefore a subspace of $\mathbb{R}^n$ (when $A$ is real and $\lambda$ is real). Here $\mathbb{R}^n$ means all vectors with $n$ real entries.

$$
\begin{aligned}
E_\lambda = \{\, & x \in \mathbb{R}^n : \\
& (A - \lambda I)x = 0 \,\}
\end{aligned}
$$

The zero vector is not an eigenvector, but it still belongs to $E_\lambda$ because every subspace must contain 0.

For the all-ones matrix: $E_2$ is every multiple $k(1, 1)$, and $E_0$ is every multiple $k(1, -1)$, with $k$ any number including 0.

```figure
espace
Two eigenspaces of the all-ones matrix. E2 is the line through (1, 1), where every vector is doubled. E0 is the line through (1, minus 1), where every vector is sent to zero. The two lines cross at a right angle.
```

Notice that the two eigenspaces meet at a right angle. This is true for every real [symmetric matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/), when the eigenvalues are different. The [spectral theorem](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/) explains why. It is not true for square matrices in general: the matrix with rows $(3, -2)$ and $(1, 0)$ has eigenvectors $(2, 1)$ and $(1, 1)$, and those two directions do not meet at a right angle.

An eigenspace can be larger than a line. A $3 \times 3$ matrix can have a [whole plane of eigenvectors](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/04-a-3x3-eigen-example-and-multiplicity/) for one eigenvalue.

## Finding eigenvector directions by turning

There is another way to see eigenvectors, at least for a $2 \times 2$ matrix: take a vector $x$ of length 1, turn it all the way round, and watch for the angles where $Ax$ lands back on the line through the origin and $x$.

The demo below lets you try this. The orange solid arrow is $x$ and the blue dashed arrow is $Ax$. Drag the slider or the tip of $x$ to rotate it. Blue marks under the slider show the angles where the two arrows line up, and the slider snaps to a mark when it is close. The readout says whether they are lined up (and gives the eigenvalue) or shows the angle between them. Three buttons at the bottom choose the matrix.

```js canvas title="Turn x around the circle" size=340x440 hide-code
// A vector x of length 1 turns around a circle; the demo draws x and Ax.
// Drag the slider (or the tip of x) to turn x. The strip under the slider
// marks the angles where Ax lies on the line of x: the eigenvector
// directions. Near one of those angles the slider snaps onto it exactly.
// The three boxes at the bottom choose the matrix.
var MATS = [
  { label: '[3 −2; 1 0]', m: [3, -2, 1, 0], dirs: [[2, 1], [1, 1]] },
  { label: '[1 1; 1 1]', m: [1, 1, 1, 1], dirs: [[1, 1], [1, -1]] },
  { label: 'turn 90°', m: [0, -1, 1, 0], dirs: [] },
];
// Colours chosen for the dark canvas: x is orange and solid, Ax blue and
// dashed, so the two arrows differ in two ways.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MOVE = '#f2a65a', ONE = '#7895d8', OFF = '#4a4e5c';
var CX = 170, CY = 150, U = 30;          // plot centre, and pixels per unit
var PT = 36, PB = 264;                   // top and bottom of the plot
var TL = 40, TR = 316, TY = 346;         // slider track
var BY = 396, BH = 36;                   // top and height of the matrix boxes
var which = 0, deg = 60;
//
// The angles (0 to 360) of every eigenvector direction of a matrix:
// each direction and its opposite.
function eigenAngles(mat) {
  var out = [];
  mat.dirs.forEach(function (d) {
    var a = Math.atan2(d[1], d[0]) * 180 / Math.PI;
    out.push((a + 360) % 360, (a + 540) % 360);
  });
  return out.sort(function (p, q) { return p - q; });
}
// A number with a real minus sign and two decimals at most.
function fmt(v) {
  var r = Math.round(v * 100) / 100;
  if (r === 0) r = 0;
  return (r < 0 ? '−' : '') + String(Math.abs(r));
}
function arrow(x0, y0, x1, y1, colour, dash, width) {
  ctx.strokeStyle = colour;
  ctx.fillStyle = colour;
  ctx.lineWidth = width;
  ctx.setLineDash(dash);
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
  ctx.setLineDash([]);
  var a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0);
  if (L < 4) return;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x1 - 10 * Math.cos(a - 0.4), y1 - 10 * Math.sin(a - 0.4));
  ctx.lineTo(x1 - 10 * Math.cos(a + 0.4), y1 - 10 * Math.sin(a + 0.4));
  ctx.closePath(); ctx.fill();
}
function toX(d) { return TL + d / 360 * (TR - TL); }
//
function draw() {
  var mat = MATS[which], m = mat.m;
  var t = deg * Math.PI / 180;
  var x = [Math.cos(t), Math.sin(t)];
  var ax = [m[0] * x[0] + m[1] * x[1], m[2] * x[0] + m[3] * x[1]];
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '14px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('A = ' + mat.label, 16, 22);
  // The plot: frame, axes, the unit circle, and the line of x.
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  ctx.strokeRect(16.5, PT + 0.5, 307, PB - PT - 1);
  ctx.beginPath();
  ctx.moveTo(16, CY); ctx.lineTo(324, CY);
  ctx.moveTo(CX, PT); ctx.lineTo(CX, PB);
  ctx.stroke();
  ctx.setLineDash([3, 4]); ctx.strokeStyle = DIM;
  ctx.beginPath(); ctx.arc(CX, CY, U, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.save();
  ctx.beginPath(); ctx.rect(16, PT, 308, PB - PT); ctx.clip();
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(CX - 400 * x[0], CY + 400 * x[1]);
  ctx.lineTo(CX + 400 * x[0], CY - 400 * x[1]);
  ctx.stroke();
  arrow(CX, CY, CX + U * ax[0], CY - U * ax[1], ONE, [6, 4], 2.5);
  arrow(CX, CY, CX + U * x[0], CY - U * x[1], MOVE, [], 2.5);
  ctx.restore();
  ctx.fillStyle = MOVE;
  ctx.beginPath(); ctx.arc(CX + U * x[0], CY - U * x[1], 6, 0, Math.PI * 2); ctx.fill();
  ctx.font = '13px monospace';
  ctx.fillText('x', CX + (U + 12) * x[0] - 4, CY - (U + 12) * x[1] + 4);
  var la = Math.hypot(ax[0], ax[1]);
  if (la > 0.3) {
    ctx.fillStyle = ONE;
    ctx.fillText('Ax', CX + (U * la + 14) * ax[0] / la - 8, CY - (U * la + 14) * ax[1] / la + 4);
  }
  // The readout: x, Ax, and whether they line up.
  var cross = x[0] * ax[1] - x[1] * ax[0], dot = x[0] * ax[0] + x[1] * ax[1];
  ctx.font = '13px monospace';
  ctx.fillStyle = MOVE;
  ctx.fillText('x = (' + fmt(x[0]) + ', ' + fmt(x[1]) + ')', 16, 286);
  ctx.fillStyle = ONE;
  ctx.fillText('Ax = (' + fmt(ax[0]) + ', ' + fmt(ax[1]) + ')', 176, 286);
  ctx.fillStyle = TEXT;
  if (Math.abs(cross) < 1e-9) {
    ctx.fillText('lined up: Ax = ' + fmt(dot) + 'x, eigenvalue ' + fmt(dot), 16, 308);
  } else {
    var off = Math.abs(Math.atan2(cross, dot) * 180 / Math.PI);
    ctx.fillText('not lined up: ' + Math.round(off) + '° between', 16, 308);
  }
  // The slider, and under it the strip of eigenvector angles.
  ctx.fillStyle = MOVE;
  ctx.fillText('angle of x: ' + Math.round(deg * 10) / 10 + '°', 16, 330);
  ctx.strokeStyle = OFF; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TY); ctx.lineTo(TR, TY); ctx.stroke();
  var marks = eigenAngles(mat);
  ctx.strokeStyle = ONE; ctx.lineWidth = 4;
  marks.forEach(function (a) {
    ctx.beginPath(); ctx.moveTo(toX(a), TY + 10); ctx.lineTo(toX(a), TY + 22); ctx.stroke();
  });
  ctx.fillStyle = MOVE;
  ctx.beginPath(); ctx.arc(toX(deg), TY, 9, 0, Math.PI * 2); ctx.fill();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText(marks.length ? 'blue marks: x and Ax line up' : 'no marks: never lines up', TL, TY + 38);
  // The three matrix boxes.
  for (var i = 0; i < MATS.length; i++) {
    var bx = 16 + i * 104;
    ctx.strokeStyle = i === which ? TEXT : OFF;
    ctx.lineWidth = i === which ? 2 : 1;
    ctx.strokeRect(bx + 0.5, BY + 0.5, 96, BH);
    ctx.fillStyle = i === which ? TEXT : DIM;
    ctx.textAlign = 'center';
    ctx.font = '12px monospace';
    ctx.fillText(MATS[i].label, bx + 48, BY + 23);
    ctx.textAlign = 'left';
  }
}
//
// Set the angle, snapping onto an eigenvector angle within 3 degrees.
function setDeg(d) {
  d = ((d % 360) + 360) % 360;
  eigenAngles(MATS[which]).forEach(function (a) {
    if (Math.abs(a - d) < 3) d = a;
  });
  deg = d;
}
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}
var dragging = null, lastTouch = 0;
function fromTrack(pos) { setDeg((Math.max(TL, Math.min(TR, pos.x)) - TL) / (TR - TL) * 360); }
function fromTip(pos) { setDeg(Math.atan2(CY - pos.y, pos.x - CX) * 180 / Math.PI); }
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e), t = deg * Math.PI / 180;
  var tipX = CX + U * Math.cos(t), tipY = CY - U * Math.sin(t);
  if (Math.abs(pos.y - TY) < 24) {
    e.preventDefault(); dragging = 'track'; fromTrack(pos); draw();
  } else if (Math.hypot(pos.x - tipX, pos.y - tipY) < 26) {
    e.preventDefault(); dragging = 'tip'; draw();
  } else if (pos.y > BY - 8 && pos.y < BY + BH + 8) {
    var i = Math.floor((pos.x - 16) / 104);
    if (i >= 0 && i < MATS.length) { e.preventDefault(); which = i; setDeg(deg); draw(); }
  }
  // A touch anywhere else still scrolls the page.
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  if (dragging === 'track') fromTrack(getPos(e)); else fromTip(getPos(e));
  draw();
}
function release() { dragging = null; }
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
addListener(canvas, 'touchcancel', release);
draw();
```

Things to try: with the first matrix (rows $(3, -2)$ and $(1, 0)$), which direction is stretched, and which keeps its length? The direction $(2, 1)$ is stretched to twice its length (eigenvalue 2), and $(1, 1)$ stays the same length (eigenvalue 1). The marks appear at about 26.6 degrees, 45 degrees, and their opposites, 206.6 and 225 degrees.

Switch to the all-ones matrix. Along $(1, -1)$ the blue arrow $Ax$ vanishes: eigenvalue 0. The marks are at 45, 135, 225, and 315 degrees.

Then try the 90-degree rotation matrix. No marks appear at all, because no real eigenvector exists.

Returning to the broader picture: for a small matrix you can find eigenvectors by hand with the four-step procedure. When you work with real data in machine learning, as PCA does, the matrices have as many columns as there are features, and a library computes the eigenvectors by numerical methods rather than from the characteristic polynomial.

## Symbols

| Symbol | How to say it, what it means |
|---|---|
| $\operatorname{tr}(A)$ | "trace of A": sum of the diagonal entries |
| $a_{ii}$ | "a i i": entry in row $i$, column $i$ |
| $I_n$ | "I n": the $n \times n$ identity matrix |
| $\lambda$ | "lambda": an eigenvalue |
| $\lvert A - \lambda I \rvert$ | "det A minus lambda I": the characteristic polynomial |
| $\sum$, $\prod$ | "sum", "product": add the terms, multiply the terms |
| $E_\lambda$ | "E lambda": the eigenspace for $\lambda$ |
| $\mathbb{R}^n$ | "R n": all vectors with $n$ real entries |

## What to remember

- **Trace:** sum of the diagonal, square matrices only. Four rules, among them $\operatorname{tr}(AB) = \operatorname{tr}(BA)$ even when $AB$ and $BA$ differ in size.
- $Ax = \lambda x$, $x \neq 0$. A direction $A$ only stretches, shrinks, flips, or sends to zero. The eigenvalue may be 0; the eigenvector may not.
- **Eigenvalues** are roots of $|A - \lambda I| = 0$. The reason: $(A - \lambda I)x = 0$ has a non-zero solution only when $A - \lambda I$ is singular, determinant 0.
- **2 by 2:** $\lambda^2 - \operatorname{tr}(A)\lambda + \det A = 0$.
- **Every square matrix:** eigenvalues add up to the trace, multiply to the determinant (repeats counted, complex ones included).
- **Triangular matrix:** the eigenvalues are the diagonal entries. If $Ax = \lambda x$, then $x$ is also an eigenvector of $A^k$, with eigenvalue $\lambda^k$, and of $A^{-1}$ when it exists, with $1/\lambda$.
- **Procedure:** form $A - \lambda I$, set determinant to 0, solve for $\lambda$ largest first, solve $(A - \lambda I)x = 0$ for each. Any non-zero multiple of an eigenvector is one too.
- **Eigenspace** $E_\lambda$: the null space of $A - \lambda I$ (the eigenvectors and 0).
- A real matrix can have complex eigenvalues. The 90-degree rotation has no real one.

## Test yourself

1. Consider the matrix with rows $(2, 0)$ and $(0, 3)$. For each of $(1, 2)$, $(0, 5)$, $(-4, 0)$: is it an eigenvector, and if so, with what eigenvalue? Then sketch its eigenspaces on a pair of axes, labelling each with its eigenvalue.

2. Find the eigenvalues and an eigenvector for each, for the matrix with rows $(4, 1)$ and $(2, 3)$. Check your answer with the trace and determinant.

3. Two parts. (a) $A$ is $2 \times 5$, $B$ is $5 \times 2$, and $\operatorname{tr}(AB) = 7$. What are the sizes of $AB$ and $BA$, and what is $\operatorname{tr}(BA)$? (b) A $3 \times 3$ matrix has trace 6, determinant 0, and one eigenvalue equal to 4. What are the other two eigenvalues?

4. Find the error: "$A \cdot 0 = 3 \cdot 0$, so 3 is an eigenvalue of every matrix, with eigenvector 0."

5. Build a $2 \times 2$ matrix, not diagonal, whose eigenvalues are 5 and 1. Hint: what must the trace and determinant be?

6. Let $B$ be a square matrix with $\det B \neq 0$. Why does $Bx = 0$ have only the solution $x = 0$?

> **Answers.**
>
> **1.** $A(1, 2) = (2, 6)$, not a multiple of $(1, 2)$: no. $A(0, 5) = (0, 15) = 3(0, 5)$: eigenvector, eigenvalue 3. $A(-4, 0) = (-8, 0) = 2(-4, 0)$: eigenvector, eigenvalue 2. $E_2$ is the $x_1$ axis (multiples of $(1, 0)$). $E_3$ is the $x_2$ axis (multiples of $(0, 1)$).
>
> **2.** Trace 7, determinant $12 - 2 = 10$. $\lambda^2 - 7\lambda + 10 = 0$, that is $(\lambda - 5)(\lambda - 2) = 0$. Eigenvalues 5 and 2. For $\lambda = 5$: $A - 5I$ has rows $(-1, 1)$ and $(2, -2)$; $x_1 = x_2$; eigenvector $(1, 1)$. For $\lambda = 2$: $A - 2I$ has rows $(2, 1)$ and $(2, 1)$; $2x_1 + x_2 = 0$; eigenvector $(1, -2)$. Checks: $5 + 2 = 7$, $5 \times 2 = 10$.
>
> **3 (a).** $AB$ is $2 \times 2$, $BA$ is $5 \times 5$, and $\operatorname{tr}(BA) = 7$.
>
> **3 (b).** The product of the eigenvalues is the determinant, 0, and one eigenvalue is 4 (not 0), so one of the other two must be 0. The sum of the eigenvalues is the trace, 6, so the last is $6 - 4 - 0 = 2$. The eigenvalues are 4, 2, 0.
>
> **4.** An eigenvector must be non-zero. $A \cdot 0 = \lambda \cdot 0$ holds for every $\lambda$, which is the very reason 0 is excluded from the definition. The equation says nothing about 3.
>
> **5.** Trace must be $5 + 1 = 6$, determinant must be $5 \times 1 = 5$. For example, the matrix with rows $(3, 2)$ and $(2, 3)$: determinant $9 - 4 = 5$, $\lambda^2 - 6\lambda + 5 = (\lambda - 5)(\lambda - 1) = 0$. Other answers are possible.
>
> **6.** $\det B \neq 0$ means $B$ has [full rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/02-properties-of-determinants/) $n$: every column has a pivot, there is no free variable, and the [homogeneous system](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/10-homogeneous-systems/) has exactly one solution. Since $x = 0$ always solves a homogeneous system, that is the one.

## Figures

```html figure=trace
<svg viewBox="0 0 300 132" role="img" aria-label="Left: the 3 by 3 matrix with rows 2, 7, 1; 0, 5, 4; 6, 3, minus 1. Its diagonal entries 2, 5 and minus 1 are boxed, and the trace is 2 plus 5 minus 1, which is 6. Right: the 2 by 3 matrix with rows 1, 2, 3; 4, 5, 6. It is not square, its diagonal does not end in a corner, and it has no trace.">
  <style>.trace-hl { fill: var(--surface); stroke: var(--accent); } .trace-br { fill: none; stroke: var(--fg); } .trace-off { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; }</style>
  <text class="fig-note" x="8" y="16">square, 3 × 3</text>
  <rect class="trace-hl" x="17" y="29" width="26" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="30" y="42" text-anchor="middle" xml:space="preserve">2</text>
  <text class="fig-note" x="58" y="42" text-anchor="middle" xml:space="preserve">7</text>
  <text class="fig-note" x="86" y="42" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-note" x="30" y="60" text-anchor="middle" xml:space="preserve">0</text>
  <rect class="trace-hl" x="45" y="47" width="26" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="58" y="60" text-anchor="middle" xml:space="preserve">5</text>
  <text class="fig-note" x="86" y="60" text-anchor="middle" xml:space="preserve">4</text>
  <text class="fig-note" x="30" y="78" text-anchor="middle" xml:space="preserve">6</text>
  <text class="fig-note" x="58" y="78" text-anchor="middle" xml:space="preserve">3</text>
  <rect class="trace-hl" x="73" y="65" width="26" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="86" y="78" text-anchor="middle" xml:space="preserve">−1</text>
  <path class="trace-br" d="M16 29 H12 V83 H16 M100 29 H104 V83 H100"/>
  <text class="fig-text" x="8" y="118">tr = 2 + 5 − 1 = 6</text>
  <text class="fig-note" x="170" y="16">2 × 3, not square</text>
  <text class="fig-note" x="192" y="42" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-note" x="220" y="42" text-anchor="middle" xml:space="preserve">2</text>
  <text class="fig-note" x="248" y="42" text-anchor="middle" xml:space="preserve">3</text>
  <text class="fig-note" x="192" y="60" text-anchor="middle" xml:space="preserve">4</text>
  <text class="fig-note" x="220" y="60" text-anchor="middle" xml:space="preserve">5</text>
  <text class="fig-note" x="248" y="60" text-anchor="middle" xml:space="preserve">6</text>
  <path class="trace-br" d="M178 29 H174 V65 H178 M262 29 H266 V65 H262"/>
  <rect class="trace-off" x="179" y="29" width="26" height="18" rx="4" pointer-events="none"/>
  <rect class="trace-off" x="207" y="47" width="26" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="170" y="118">no trace</text>
  </svg>
```

```html figure=trab
<svg viewBox="0 0 300 240" role="img" aria-label="A is 2 by 3 with rows 1, 2, 0 and 0, 1, 3. B is 3 by 2 with rows 1, 0; 2, 1; 0, 1. AB is 2 by 2 with rows 5, 2 and 2, 4, trace 9. BA is 3 by 3 with rows 1, 2, 0; 2, 5, 3; 0, 1, 3, trace 9. The two products differ in size and their traces are equal.">
  <style>.trab-hl { fill: var(--surface); stroke: var(--accent); } .trab-br { fill: none; stroke: var(--fg); }</style>
  <text class="fig-note" x="8" y="16">A, 2 × 3</text>
  <text class="fig-note" x="25" y="40" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-note" x="51" y="40" text-anchor="middle" xml:space="preserve">2</text>
  <text class="fig-note" x="77" y="40" text-anchor="middle" xml:space="preserve">0</text>
  <text class="fig-note" x="25" y="58" text-anchor="middle" xml:space="preserve">0</text>
  <text class="fig-note" x="51" y="58" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-note" x="77" y="58" text-anchor="middle" xml:space="preserve">3</text>
  <path class="trab-br" d="M12 27 H8 V63 H12 M90 27 H94 V63 H90"/>
  <text class="fig-note" x="170" y="16">B, 3 × 2</text>
  <text class="fig-note" x="187" y="40" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-note" x="213" y="40" text-anchor="middle" xml:space="preserve">0</text>
  <text class="fig-note" x="187" y="58" text-anchor="middle" xml:space="preserve">2</text>
  <text class="fig-note" x="213" y="58" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-note" x="187" y="76" text-anchor="middle" xml:space="preserve">0</text>
  <text class="fig-note" x="213" y="76" text-anchor="middle" xml:space="preserve">1</text>
  <path class="trab-br" d="M174 27 H170 V81 H174 M226 27 H230 V81 H226"/>
  <path class="fig-line" d="M8 100 H292"/>
  <text class="fig-text" x="8" y="120">AB, 2 × 2</text>
  <rect class="trab-hl" x="13" y="131" width="24" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="25" y="144" text-anchor="middle" xml:space="preserve">5</text>
  <text class="fig-note" x="51" y="144" text-anchor="middle" xml:space="preserve">2</text>
  <text class="fig-note" x="25" y="162" text-anchor="middle" xml:space="preserve">2</text>
  <rect class="trab-hl" x="39" y="149" width="24" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="51" y="162" text-anchor="middle" xml:space="preserve">4</text>
  <path class="trab-br" d="M12 131 H8 V167 H12 M64 131 H68 V167 H64"/>
  <text class="fig-note" x="8" y="200">tr(AB)</text>
  <text class="fig-text" x="8" y="218">5 + 4 = 9</text>
  <text class="fig-text" x="170" y="120">BA, 3 × 3</text>
  <rect class="trab-hl" x="175" y="131" width="24" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="187" y="144" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-note" x="213" y="144" text-anchor="middle" xml:space="preserve">2</text>
  <text class="fig-note" x="239" y="144" text-anchor="middle" xml:space="preserve">0</text>
  <text class="fig-note" x="187" y="162" text-anchor="middle" xml:space="preserve">2</text>
  <rect class="trab-hl" x="201" y="149" width="24" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="213" y="162" text-anchor="middle" xml:space="preserve">5</text>
  <text class="fig-note" x="239" y="162" text-anchor="middle" xml:space="preserve">3</text>
  <text class="fig-note" x="187" y="180" text-anchor="middle" xml:space="preserve">0</text>
  <text class="fig-note" x="213" y="180" text-anchor="middle" xml:space="preserve">1</text>
  <rect class="trab-hl" x="227" y="167" width="24" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="239" y="180" text-anchor="middle" xml:space="preserve">3</text>
  <path class="trab-br" d="M174 131 H170 V185 H174 M252 131 H256 V185 H252"/>
  <text class="fig-note" x="170" y="200">tr(BA)</text>
  <text class="fig-text" x="170" y="218">1 + 5 + 3 = 9</text>
  </svg>
```

```html figure=uv
<svg viewBox="0 0 300 300" role="img" aria-label="Two plots on the same axes. Top: u is (minus 1, 1), in the second quadrant; A u is (minus 5, minus 1), in the third quadrant, pointing a different way. Bottom: v is (2, 1); A v is (4, 2), on the same line through the origin as v and twice as long.">
  <style>.uv-old { fill: none; stroke: var(--muted); stroke-width: 1.5; } .uv-new { fill: none; stroke: var(--accent); stroke-width: 2.5; } .uv-line { fill: none; stroke: var(--muted); stroke-dasharray: 3 4; } .uv-ah { fill: var(--accent); } .uv-ahm { fill: var(--muted); }</style>
  <defs><marker id="uv-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="uv-ah" d="M0 0 L8 4 L0 8 z"/></marker><marker id="uv-arrowm" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="uv-ahm" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M20 80 H262 M152 14 V124"/>
  <path class="fig-line" d="M20 80 v3 M42 80 v3 M64 80 v3 M86 80 v3 M108 80 v3 M130 80 v3 M174 80 v3 M196 80 v3 M218 80 v3 M240 80 v3 M262 80 v3 M152 124 h-3 M152 102 h-3 M152 58 h-3 M152 36 h-3 M152 14 h-3"/>
  <text class="fig-note" x="42" y="74" text-anchor="middle">−5</text>
  <text class="fig-note" x="240" y="74" text-anchor="middle">4</text>
  <text class="fig-note" x="146" y="40" text-anchor="end">2</text>
  <path class="uv-old" d="M152 80 L130 58" marker-end="url(#uv-arrowm)"/>
  <path class="uv-new" d="M152 80 L42 102" marker-end="url(#uv-arrow)"/>
  <text class="fig-text" x="126" y="52" text-anchor="end">u = (−1, 1)</text>
  <text class="fig-text" x="44" y="118">Au = (−5, −1)</text>
  <text class="fig-note" x="178" y="40">turned to a</text>
  <text class="fig-note" x="178" y="54">new direction</text>
  <path class="fig-line" d="M20 228 H262 M152 162 V272"/>
  <path class="fig-line" d="M20 228 v3 M42 228 v3 M64 228 v3 M86 228 v3 M108 228 v3 M130 228 v3 M174 228 v3 M196 228 v3 M218 228 v3 M240 228 v3 M262 228 v3 M152 272 h-3 M152 250 h-3 M152 206 h-3 M152 184 h-3 M152 162 h-3"/>
  <text class="fig-note" x="42" y="242" text-anchor="middle">−5</text>
  <text class="fig-note" x="240" y="242" text-anchor="middle">4</text>
  <text class="fig-note" x="146" y="188" text-anchor="end">2</text>
  <path class="uv-line" d="M64 272 L262 173"/>
  <path class="uv-new" d="M152 228 L240 184" marker-end="url(#uv-arrow)"/>
  <path class="uv-old" d="M152 228 L196 206" marker-end="url(#uv-arrowm)"/>
  <text class="fig-text" x="198" y="222">v = (2, 1)</text>
  <text class="fig-text" x="158" y="168">Av = (4, 2) = 2v</text>
  <text class="fig-note" x="22" y="188">same line,</text>
  <text class="fig-note" x="22" y="202">twice as long</text>
  <path class="fig-line" d="M8 150 H292"/>
  </svg>
```

```html figure=line
<svg viewBox="0 0 300 92" role="img" aria-label="The line through 0 and v, laid flat. Marked on it: minus v, 0, 0.3 v, v and 2 v. 10 v is further along the same line, off the drawing. A multiplier above 1 stretches v, between 0 and 1 shrinks it, and a negative one turns it to point the opposite way along the same line.">
  <style>.line-l { fill: none; stroke: var(--muted); } .line-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .line-v { fill: var(--accent); } .line-ah { fill: var(--muted); }</style>
  <defs><marker id="line-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="line-ah" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="line-l" d="M12 54 H288" marker-end="url(#line-arrow)"/>
  <circle class="line-pt" cx="32" cy="54" r="3.5"/>
  <text class="fig-text" x="32" y="40" text-anchor="middle">−v</text>
  <text class="fig-note" x="32" y="76" text-anchor="middle">flipped</text>
  <path class="fig-line" d="M86 48 V60"/>
  <text class="fig-text" x="80" y="40" text-anchor="end">0</text>
  <circle class="line-pt" cx="102" cy="54" r="3.5"/>
  <text class="fig-text" x="102" y="40" text-anchor="middle">0.3v</text>
  <text class="fig-note" x="102" y="76" text-anchor="middle">shrunk</text>
  <circle class="line-v" cx="140" cy="54" r="4"/>
  <text class="fig-text" x="140" y="40" text-anchor="middle">v</text>
  <circle class="line-pt" cx="194" cy="54" r="3.5"/>
  <text class="fig-text" x="194" y="40" text-anchor="middle">2v</text>
  <text class="fig-note" x="194" y="76" text-anchor="middle">stretched</text>
  <text class="fig-note" x="288" y="40" text-anchor="end">10v: off</text>
  <text class="fig-note" x="288" y="76" text-anchor="end">this way</text>
  </svg>
```

```html figure=fork
<svg viewBox="0 0 300 236" role="img" aria-label="The homogeneous system (A minus lambda I) x equals 0 splits two ways. If the determinant of A minus lambda I is not 0, the rank is n and x equals 0 is the only solution, so there is no eigenvector. If the determinant is 0, the rank is less than n, there is a free variable, and there are non-zero solutions: eigenvectors.">
  <style>.fork-box { fill: var(--surface); stroke: var(--line); } .fork-yes { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .fork-ah { fill: var(--muted); } .fork-lams { fill: none; stroke: var(--fg); stroke-width: 1.1; } .fork-lamn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <defs><marker id="fork-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fork-ah" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fork-box" x="80" y="8" width="140" height="26" rx="4"/>
  <text class="fig-text" x="150" y="25" text-anchor="middle" xml:space="preserve">(A −  I)x = 0</text><path class="fork-lams" d="M141.5 17 L145.7 25 M143.6 20.8 L141.1 25"/>
  <path class="fig-line" d="M120 34 L76 60" marker-end="url(#fork-arrow)"/>
  <path class="fig-line" d="M180 34 L224 60" marker-end="url(#fork-arrow)"/>
  <rect class="fork-box" x="8" y="62" width="132" height="26" rx="4"/>
  <text class="fig-note" x="74" y="79" text-anchor="middle" xml:space="preserve">det not 0</text>
  <rect class="fork-yes" x="160" y="62" width="132" height="26" rx="4"/>
  <text class="fig-text" x="226" y="79" text-anchor="middle" xml:space="preserve">det = 0</text>
  <path class="fig-line" d="M74 88 V104" marker-end="url(#fork-arrow)"/>
  <path class="fig-line" d="M226 88 V104" marker-end="url(#fork-arrow)"/>
  <rect class="fork-box" x="8" y="106" width="132" height="26" rx="4"/>
  <text class="fig-note" x="74" y="123" text-anchor="middle" xml:space="preserve">rank n</text>
  <rect class="fork-yes" x="160" y="106" width="132" height="26" rx="4"/>
  <text class="fig-text" x="226" y="123" text-anchor="middle" xml:space="preserve">rank below n</text>
  <path class="fig-line" d="M74 132 V148" marker-end="url(#fork-arrow)"/>
  <path class="fig-line" d="M226 132 V148" marker-end="url(#fork-arrow)"/>
  <rect class="fork-box" x="8" y="150" width="132" height="26" rx="4"/>
  <text class="fig-note" x="74" y="167" text-anchor="middle" xml:space="preserve">only x = 0</text>
  <rect class="fork-yes" x="160" y="150" width="132" height="26" rx="4"/>
  <text class="fig-text" x="226" y="167" text-anchor="middle" xml:space="preserve">a free variable</text>
  <path class="fig-line" d="M74 176 V192" marker-end="url(#fork-arrow)"/>
  <path class="fig-line" d="M226 176 V192" marker-end="url(#fork-arrow)"/>
  <rect class="fork-box" x="8" y="194" width="132" height="26" rx="4"/>
  <text class="fig-note" x="74" y="211" text-anchor="middle" xml:space="preserve">no eigenvector</text>
  <rect class="fork-yes" x="160" y="194" width="132" height="38" rx="4"/>
  <text class="fig-text" x="226" y="209" text-anchor="middle" xml:space="preserve">non-zero x</text>
  <text class="fig-text" x="226" y="226" text-anchor="middle">eigenvectors</text>
  </svg>
```

```html figure=eig
<svg viewBox="0 0 300 302" role="img" aria-label="Finding the eigenvalues of the matrix with every entry 1. Panel a: A minus lambda I has 1 minus lambda on the diagonal and 1 elsewhere. Panel b: its determinant, (1 minus lambda) squared minus 1, is set to 0. Panel c: (1 minus lambda) squared equals 1. Panel d: 1 minus lambda is 1 or minus 1. Panel e: lambda is 0 or 2, written in decreasing order as 2, 0.">
  <style>.eig-hl { fill: var(--surface); stroke: var(--accent); } .eig-br { fill: none; stroke: var(--fg); } .eig-box { fill: var(--surface); stroke: var(--accent); } .eig-lams { fill: none; stroke: var(--fg); stroke-width: 1.1; } .eig-lamn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <text class="fig-note" x="8" y="14" xml:space="preserve">a  subtract   on the diagonal</text><path class="eig-lamn" d="M88.6 6 L92.8 14 M90.7 9.8 L88.2 14"/>
  <text class="fig-note" x="56" y="37" xml:space="preserve">A −  I =</text><path class="eig-lamn" d="M83.8 29 L88 37 M85.9 32.8 L83.4 37"/>
  <rect class="eig-hl" x="121.8" y="24" width="38" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="140.8" y="37" text-anchor="middle" xml:space="preserve">1 −  </text><path class="eig-lams" d="M152.1 29 L156.3 37 M154.2 32.8 L151.7 37"/>
  <text class="fig-note" x="180.8" y="37" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-note" x="140.8" y="55" text-anchor="middle" xml:space="preserve">1</text>
  <rect class="eig-hl" x="161.8" y="42" width="38" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="180.8" y="55" text-anchor="middle" xml:space="preserve">1 −  </text><path class="eig-lams" d="M192.1 47 L196.3 55 M194.2 50.8 L191.7 55"/>
  <path class="eig-br" d="M120.8 24 H116.8 V60 H120.8 M200.8 24 H204.8 V60 H200.8"/>
  <path class="fig-line" d="M8 68 H292"/>
  <text class="fig-note" x="8" y="90" xml:space="preserve">b  determinant = 0, by ad − bc</text>
  <rect class="eig-box" x="56" y="98" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="113" xml:space="preserve">(1 −  )² − 1 = 0</text><path class="eig-lams" d="M98.4 105 L102.6 113 M100.5 108.8 L98 113"/>
  <path class="fig-line" d="M8 126 H292"/>
  <text class="fig-note" x="8" y="148" xml:space="preserve">c  move the 1 across</text>
  <rect class="eig-box" x="56" y="156" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="171" xml:space="preserve">(1 −  )² = 1</text><path class="eig-lams" d="M98.4 163 L102.6 171 M100.5 166.8 L98 171"/>
  <path class="fig-line" d="M8 184 H292"/>
  <text class="fig-note" x="8" y="206" xml:space="preserve">d  square root: plus or minus</text>
  <rect class="eig-box" x="56" y="214" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="229" xml:space="preserve">1 −   = 1   or   1 −   = −1</text><path class="eig-lams" d="M91.8 221 L96 229 M93.9 224.8 L91.4 229 M204 221 L208.2 229 M206.1 224.8 L203.6 229"/>
  <path class="fig-line" d="M8 242 H292"/>
  <text class="fig-note" x="8" y="264" xml:space="preserve">e  solve, largest first</text>
  <rect class="eig-box" x="56" y="272" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="287" xml:space="preserve">  = 0 or 2, listed as 2, 0</text><path class="eig-lams" d="M65.4 279 L69.6 287 M67.5 282.8 L65 287"/>
  </svg>
```

```html figure=vec2
<svg viewBox="0 0 300 320" role="img" aria-label="The eigenvector for lambda equals 2. Panel a: A minus 2I has rows minus 1, 1 and 1, minus 1, and multiplies x to give 0. Panel b: adding row 1 to row 2 makes row 2 all zeros. Panel c: column 2 has no pivot, so x2 is free; put x2 equals k. Row 1 says minus x1 plus k equals 0, so x1 equals k. Panel d: x is k times (1, 1), so the eigenvector is (1, 1). Panel e: check, A times (1, 1) is (2, 2), which is 2 times (1, 1).">
  <style>.vec2-hl { fill: var(--surface); stroke: var(--accent); } .vec2-br { fill: none; stroke: var(--fg); } .vec2-box { fill: var(--surface); stroke: var(--accent); } .vec2-lams { fill: none; stroke: var(--fg); stroke-width: 1.1; } .vec2-lamn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <text class="fig-note" x="8" y="14" xml:space="preserve">a  put   = 2: (A − 2I)x = 0</text><path class="vec2-lamn" d="M55.6 6 L59.8 14 M57.7 9.8 L55.2 14"/>
  <text class="fig-note" x="56" y="37" xml:space="preserve">A − 2I =</text>
  <text class="fig-text" x="140.8" y="37" text-anchor="middle" xml:space="preserve">−1</text>
  <text class="fig-text" x="180.8" y="37" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-text" x="140.8" y="55" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-text" x="180.8" y="55" text-anchor="middle" xml:space="preserve">−1</text>
  <path class="vec2-br" d="M120.8 24 H116.8 V60 H120.8 M200.8 24 H204.8 V60 H200.8"/>
  <path class="fig-line" d="M8 68 H292"/>
  <text class="fig-note" x="8" y="90" xml:space="preserve">b  add row 1 to row 2</text>
  <rect class="vec2-hl" x="60" y="118" width="88" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="80" y="113" text-anchor="middle" xml:space="preserve">−1</text>
  <text class="fig-text" x="120" y="113" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-text" x="80" y="131" text-anchor="middle" xml:space="preserve">0</text>
  <text class="fig-text" x="120" y="131" text-anchor="middle" xml:space="preserve">0</text>
  <path class="vec2-br" d="M60 100 H56 V136 H60 M140 100 H144 V136 H140"/>
  <text class="fig-note" x="154" y="122">no pivot in col 2</text>
  <path class="fig-line" d="M8 144 H292"/>
  <text class="fig-note" x="8" y="166" xml:space="preserve">c  x<tspan dy="3">2</tspan><tspan dy="-3"> = k is free; row 1 gives</tspan></text>
  <rect class="vec2-box" x="56" y="174" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="189" xml:space="preserve">−x<tspan dy="3">1</tspan><tspan dy="-3"> + k = 0,  so  x</tspan><tspan dy="3">1</tspan><tspan dy="-3"> = k</tspan></text>
  <path class="fig-line" d="M8 202 H292"/>
  <text class="fig-note" x="8" y="224" xml:space="preserve">d  every solution</text>
  <rect class="vec2-box" x="56" y="232" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="247" xml:space="preserve">x = k(1, 1):  take (1, 1)</text>
  <path class="fig-line" d="M8 260 H292"/>
  <text class="fig-note" x="8" y="282" xml:space="preserve">e  check</text>
  <text class="fig-text" x="64" y="305" xml:space="preserve">A(1, 1) = (2, 2) = 2·(1, 1)</text>
  </svg>
```

```html figure=vec0
<svg viewBox="0 0 300 320" role="img" aria-label="The eigenvector for lambda equals 0. Panel a: A minus 0I is A itself, every entry 1. Panel b: subtracting row 1 from row 2 makes row 2 all zeros. Panel c: x2 is free; put x2 equals c. Row 1 says x1 plus c equals 0, so x1 equals minus c. Panel d: x is minus c times (1, minus 1), so the eigenvector is (1, minus 1). Panel e: check, A times (1, minus 1) is (0, 0), which is 0 times (1, minus 1).">
  <style>.vec0-hl { fill: var(--surface); stroke: var(--accent); } .vec0-br { fill: none; stroke: var(--fg); } .vec0-box { fill: var(--surface); stroke: var(--accent); } .vec0-lams { fill: none; stroke: var(--fg); stroke-width: 1.1; } .vec0-lamn { fill: none; stroke: var(--muted); stroke-width: 1.1; }</style>
  <text class="fig-note" x="8" y="14" xml:space="preserve">a  put   = 0: A − 0I is A</text><path class="vec0-lamn" d="M55.6 6 L59.8 14 M57.7 9.8 L55.2 14"/>
  <text class="fig-note" x="56" y="37" xml:space="preserve">A − 0I =</text>
  <text class="fig-text" x="140.8" y="37" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-text" x="180.8" y="37" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-text" x="140.8" y="55" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-text" x="180.8" y="55" text-anchor="middle" xml:space="preserve">1</text>
  <path class="vec0-br" d="M120.8 24 H116.8 V60 H120.8 M200.8 24 H204.8 V60 H200.8"/>
  <path class="fig-line" d="M8 68 H292"/>
  <text class="fig-note" x="8" y="90" xml:space="preserve">b  subtract row 1 from row 2</text>
  <rect class="vec0-hl" x="60" y="118" width="88" height="18" rx="4" pointer-events="none"/>
  <text class="fig-text" x="80" y="113" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-text" x="120" y="113" text-anchor="middle" xml:space="preserve">1</text>
  <text class="fig-text" x="80" y="131" text-anchor="middle" xml:space="preserve">0</text>
  <text class="fig-text" x="120" y="131" text-anchor="middle" xml:space="preserve">0</text>
  <path class="vec0-br" d="M60 100 H56 V136 H60 M140 100 H144 V136 H140"/>
  <text class="fig-note" x="154" y="122">no pivot in col 2</text>
  <path class="fig-line" d="M8 144 H292"/>
  <text class="fig-note" x="8" y="166" xml:space="preserve">c  x<tspan dy="3">2</tspan><tspan dy="-3"> = c is free; row 1 gives</tspan></text>
  <rect class="vec0-box" x="56" y="174" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="189" xml:space="preserve">x<tspan dy="3">1</tspan><tspan dy="-3"> + c = 0,  so  x</tspan><tspan dy="3">1</tspan><tspan dy="-3"> = −c</tspan></text>
  <path class="fig-line" d="M8 202 H292"/>
  <text class="fig-note" x="8" y="224" xml:space="preserve">d  every solution</text>
  <rect class="vec0-box" x="56" y="232" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="247" xml:space="preserve">x = −c(1, −1):  take (1, −1)</text>
  <path class="fig-line" d="M8 260 H292"/>
  <text class="fig-note" x="8" y="282" xml:space="preserve">e  check</text>
  <text class="fig-text" x="64" y="305" xml:space="preserve">A(1, −1) = (0, 0) = 0·(1, −1)</text>
  </svg>
```

```html figure=espace
<svg viewBox="0 0 300 236" role="img" aria-label="Two lines through the origin. E 2 is the line through (1, 1), where A doubles every vector: (1, 1) goes to (2, 2). E 0 is the line through (1, minus 1), where A sends every vector to 0. The two lines cross at the origin at a right angle.">
  <style>.espace-e2 { fill: none; stroke: var(--accent); stroke-width: 2.5; } .espace-e0 { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 6 4; } .espace-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .espace-dot { fill: var(--fg); } .espace-ah { fill: var(--muted); } .espace-mv { fill: none; stroke: var(--muted); }</style>
  <defs><marker id="espace-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="espace-ah" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M46 112 H254 M150 13.2 V210.8"/>
  <text class="fig-note" x="254" y="106" text-anchor="end" xml:space="preserve">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="156" y="23.2" xml:space="preserve">x<tspan dy="3">2</tspan></text>
  <path class="espace-e2" d="M56.4 205.6 L243.6 18.4"/>
  <path class="espace-e0" d="M56.4 18.4 L243.6 205.6"/>
  <text class="fig-text" x="249.6" y="22.4" xml:space="preserve">E<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="249.6" y="209.6" xml:space="preserve">E<tspan dy="3">0</tspan></text>
  <path class="espace-mv" d="M181 91 M179.9 89.9 Q199.4 88.6 200.7 66.5" marker-end="url(#espace-arrow)"/>
  <circle class="espace-pt" cx="176" cy="86" r="3.5"/>
  <circle class="espace-pt" cx="202" cy="60" r="3.5"/>
  <text class="fig-note" x="168" y="82" text-anchor="end">(1, 1)</text>
  <text class="fig-note" x="194" y="56" text-anchor="end">(2, 2)</text>
  <path class="espace-mv" d="M179.9 138 Q173.4 117.2 155.2 114.6" marker-end="url(#espace-arrow)"/>
  <circle class="espace-pt" cx="176" cy="138" r="3.5"/>
  <text class="fig-note" x="184" y="130">(1, −1) to 0</text>
  <text class="fig-note" x="8" y="226.8" xml:space="preserve">E<tspan dy="3">2</tspan><tspan dy="-3">: doubled</tspan></text>
  <text class="fig-note" x="292" y="226.8" text-anchor="end" xml:space="preserve">E<tspan dy="3">0</tspan><tspan dy="-3">: sent to 0</tspan></text>
  </svg>
```
