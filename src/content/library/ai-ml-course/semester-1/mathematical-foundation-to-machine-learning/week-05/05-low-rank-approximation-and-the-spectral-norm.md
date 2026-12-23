---
title: "Low-rank approximation and the spectral norm"
date: 2026-12-06
description: "Breaking a matrix into ranked layers, measuring how close the approximation is, and connecting the spectral norm to the largest singular value."
---

A grayscale picture is a grid of numbers: one number per pixel, 0 for black, 255 for white, with $2^8 = 256$ levels in between ([why images work this way](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/)). A 1000 by 1000 photo is a million numbers. Can we store a close copy using far fewer?

That question has two parts. First, where does the copy come from? Second, how do we measure "close" for a matrix instead of a single number? The SVD answers the first part, and the spectral norm answers the second.

## A matrix in layers

Recall that every real $m \times n$ matrix $A$ has an [SVD](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/03-the-singular-value-decomposition/) $A = U \Sigma V^\top$: a turn, a stretch along the axes, and another turn. The positive singular values $\sigma_1 \ge \sigma_2 \ge \cdots \ge \sigma_r > 0$ are the stretch factors that are not zero, and $r$ is the [rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/) of $A$, taken here to be at least 1.

Because $\Sigma$ is diagonal, column $i$ of $U$ meets only row $i$ of $V^\top$, scaled by $\sigma_i$. Columns beyond $r$ are scaled by zero and drop out. What is left is a sum of $r$ terms:

$$
\begin{aligned}
A &= \sigma_1 u_1 v_1^\top \\
  &\;+ \sigma_2 u_2 v_2^\top \\
  &\;+ \cdots \\
  &\;+ \sigma_r u_r v_r^\top
\end{aligned}
$$

Each term $\sigma_i u_i v_i^\top$ is a column times a row, an [outer product](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/): $u_i$ has $m$ entries, $v_i^\top$ has $n$ entries, and entry $(p, q)$ of the result is $\sigma_i$ times the $p$-th entry of $u_i$ times the $q$-th entry of $v_i$. The result is an $m \times n$ grid, but every row is a multiple of $v_i^\top$. That means each term has rank 1 (as long as neither the column nor the row is all zeros). We call each term a **layer**.

Books name the layers in two ways. Some write $A_i = \sigma_i u_i v_i^\top$, so that $A = A_1 + \cdots + A_r$. Others leave the singular value outside, $A_i = u_i v_i^\top$, so that $A = \sigma_1 A_1 + \cdots + \sigma_r A_r$. The sum is the same.

Since the left and right singular vectors all have length 1, the singular value $\sigma_i$ alone sets the size of layer $i$. The layers are ordered largest first, so the first layers carry the most weight.

## Worked example: two layers of a 2 by 3 matrix

Take the matrix $A$ with rows $(1,\;0,\;1)$ and $(-2,\;1,\;0)$. Its SVD was [computed step by step](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/04-computing-an-svd-by-hand/) in the previous post:

$$
\begin{aligned}
\sigma_1 &= \sqrt{6},\quad \sigma_2 = 1 \\
u_1 &= \tfrac{1}{\sqrt{5}}(1,\;-2) \\
u_2 &= \tfrac{1}{\sqrt{5}}(2,\;\;1) \\
v_1 &= \tfrac{1}{\sqrt{30}}(5,\;-2,\;1) \\
v_2 &= \tfrac{1}{\sqrt{5}}(0,\;\;1,\;2)
\end{aligned}
$$

A third right singular vector $v_3$ exists, but it meets the third column of $\Sigma$, which is all zeros, so it drops out.

**Layer 1.** Multiply the scalar factors together first:

$$
\begin{aligned}
&\sqrt{6}\;\cdot\;\tfrac{1}{\sqrt{5}}
  \;\cdot\;\tfrac{1}{\sqrt{30}} \\
&= \frac{\sqrt{6}}{\sqrt{150}}
  = \frac{1}{5}
\end{aligned}
$$

Then form the outer product: $(1/5)$ times the column $(1,\;-2)$ times the row $(5,\;-2,\;1)$. That gives rows $(1,\;-2/5,\;1/5)$ and $(-2,\;4/5,\;-2/5)$.

**Layer 2.** The scalar factors are $1 \cdot (1/\sqrt{5}) \cdot (1/\sqrt{5}) = 1/5$. The outer product is $(1/5)$ times the column $(2,\;1)$ times the row $(0,\;1,\;2)$. That gives rows $(0,\;2/5,\;4/5)$ and $(0,\;1/5,\;2/5)$.

**Adding them up.** Layer 1 plus layer 2 gives rows $(1,\;0,\;1)$ and $(-2,\;1,\;0)$, which is $A$. Look at entry $(1,\;3)$ to check: $1/5 + 4/5 = 1$.

Each layer has rank 1. For layer 1: add twice row 1 to row 2, and row 2 becomes zero, leaving one non-zero row. For layer 2: row 1 is twice row 2.

```figure
layers
The two rank-1 layers and their sum A, entry by entry. The outlined cell shows 0.2 + 0.8 = 1.
```

## The rank-k approximation

To build a cheaper copy of $A$, stop the sum early. Keep only the first $k$ layers:

$$
\begin{aligned}
\hat{A}(k) &= \sigma_1 u_1 v_1^\top \\
  &\;+ \cdots \\
  &\;+ \sigma_k u_k v_k^\top
\end{aligned}
$$

This is called the **rank-k approximation**, and $\hat{A}(k)$ is read "A hat of k". Its rank is exactly $k$ (for $1 \le k < r$), and when $k = r$ it gives $A$ back. Because the layers are ordered largest first, the ones left out are the smallest. How close the copy is depends on how small those are. When $k$ is much smaller than $r$, we call this a **low-rank approximation**.

The first time this idea appeared was [in the opening week](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/01-why-linear-algebra/), with a 5 by 5 house drawn at ranks 1, 2, and 3. Here we can say exactly where those layers come from and how good they are.

## A boat in layers

Consider a 24 by 24 grayscale picture of a sailing boat under a sun. It has $24 \times 24 = 576$ pixel values and rank 20. Before looking at the figure, ask yourself: how many layers does it take before the boat is recognisable?

At **rank 1**, every row of the rebuilt image is a multiple of the same row. The result is soft vertical and horizontal bands: no shape, just an overall brightness pattern.

At **rank 2**, a dark block appears where the hull sits, and another where the sails are. The main dark shapes are there, but their edges are lost.

At **rank 5**, the hull, mast, sails, and sun are all visible, with some blur around the edges.

At **rank 20**, the picture is exact, since the original has rank 20.

```figure
photo
The original 24 by 24 boat and its rank-1, rank-2, and rank-5 rebuilds, with the number of stored values under each.
```

The picture was made for this post. The figure draws it in 16 shades, and values in a rebuilt picture that fall below 0 or above 255 are cut to 0 and 255 for display.

## How many numbers does a layer cost?

Each layer stores one column $u_i$ ($m$ numbers), one row $v_i$ ($n$ numbers), and one scalar $\sigma_i$. So $k$ layers cost $k(m + n + 1)$ numbers.

(The count $k(m + n)$ from the opening week is also correct: there $\sigma_i$ was multiplied into the column before storing, which saves $k$ scalars.)

| | Numbers | % of original |
|---|---|---|
| Boat, $k = 1$ | 49 | 8.5% |
| Boat, $k = 2$ | 98 | 17.0% |
| Boat, $k = 5$ | 245 | 42.5% |
| 1000 by 1000, $k = 50$ | 100,050 | 10.0% |

The approximation saves space only when $k(m + n + 1) < mn$, which means $k < mn / (m + n + 1)$. For the boat: $576 / 49 \approx 11.8$, so $k$ can be at most 11 (costing 539 numbers). At $k = 12$ you need 588 numbers, more than the picture itself. For a 1000 by 1000 image: $k$ can be at most 499.

There is a subtlety about bytes. A pixel is a whole number from 0 to 255, which fits in 1 byte. But entries of $u_i$ and $v_i$ are fractions, which need 4 bytes each as a Java `float`. For the 1000 by 1000 image at $k = 50$, that is 400,200 bytes against 1,000,000 bytes for the original. For the small boat at $k = 5$, it is 980 bytes against 576: no saving at all. Low-rank approximation pays off for large pictures and small $k$.

## When few layers are enough

Whether a small $k$ gives a good copy depends on how fast the singular values fall.

The boat's singular values (rounded) are: 3499, 602, 382, 186, 151, 121, 104, 90, 81, 58, then smaller, 20 in all. The first value is large because all pixel values are positive: layer 1 carries the overall brightness. After that, the values drop quickly.

A fast drop means a few layers carry most of the information. A slow drop, like a picture of random dots, means many layers are needed and no small $k$ gives a good copy.

```figure
bars
The 20 singular values of the boat picture as bars. The first five (kept at rank 5) are filled. The sixth, 121, is the largest one left out.
```

## Measuring a matrix: the spectral norm

We can see that the rank-5 boat looks close to the original, but "looks close" is not a number. To say how big the gap $A - \hat{A}(k)$ is, we need a single number for the size of a matrix.

The idea: a matrix acts on vectors. It may stretch some vectors and shrink others. The largest stretch factor is the size of the matrix. For a real $m \times n$ matrix $A$, the **spectral norm** is:

$$
\begin{aligned}
\|A\|_2 &= \max_{x \ne 0}
  \frac{\|Ax\|_2}{\|x\|_2}
\end{aligned}
$$

The [Euclidean norms](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/) on the right measure the lengths of the input vector (in $\mathbb{R}^n$) and the output vector (in $\mathbb{R}^m$). We exclude $x = 0$ to avoid dividing by zero. Scaling $x$ changes both the numerator and denominator equally, so we can restrict to unit vectors: $\|A\|_2$ is the largest $\|Ax\|$ over all $x$ with $\|x\| = 1$.

This is a norm on matrices of a given size. It is zero only for the zero matrix, $\|cA\|_2 = |c|\,\|A\|_2$, and it satisfies the triangle inequality. One useful consequence: $\|Ax\| \le \|A\|_2 \|x\|$ for every $x$.

The spectral norm also appears in deep learning, where it [bounds how much a network layer can amplify gradients](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/).

### Trying some directions

Take $B$ with rows $(1,\;2)$ and $(3,\;4)$. How much does $B$ stretch a few vectors? The last column is $\|Bx\| / \|x\|$; for $(1,\;1)$ that is $\sqrt{58} / \sqrt{2}$.

| $x$ | $Bx$ | Stretch |
|---|---|---|
| $(1,\;0)$ | $(1,\;3)$ | 3.162 |
| $(0,\;1)$ | $(2,\;4)$ | 4.472 |
| $(1,\;1)$ | $(3,\;7)$ | 5.385 |
| $(1, -1)$ | $(-1, -1)$ | 1 |

The stretches vary a lot, from 1 up to 5.385 so far. But trying directions one by one can never prove which one gives the maximum. We need a theorem.

## The spectral norm equals $\sigma_1$

**Theorem.** For any real $m \times n$ matrix $A$, the spectral norm equals the largest singular value:

$$
\|A\|_2 = \sigma_1
$$

This is also the square root of the largest eigenvalue of $A^\top A$.

**Why this is true.** The matrix $A^\top A$ is symmetric, so by the [spectral theorem](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/) $\mathbb{R}^n$ has an [orthonormal basis](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/06-orthonormal-basis-and-gram-schmidt/) of eigenvectors $v_1, \ldots, v_n$ with eigenvalues $\lambda_1 \ge \cdots \ge \lambda_n \ge 0$.

Write any unit vector as a combination:

$$
\begin{aligned}
x &= c_1 v_1 + \cdots + c_n v_n \\
c_1^2 &+ \cdots + c_n^2 = 1
\end{aligned}
$$

Now compute $\|Ax\|^2$. Because $\|Ax\|^2 = x^\top A^\top A x$, and the $v_i$ are perpendicular eigenvectors, all cross terms vanish:

$$
\begin{aligned}
\|Ax\|^2
  &= \lambda_1 c_1^2 \\
  &\;+ \cdots + \lambda_n c_n^2
\end{aligned}
$$

Every $\lambda_i \le \lambda_1$, so the whole sum is at most $\lambda_1 (c_1^2 + \cdots + c_n^2) = \lambda_1$. And equality holds when $x = v_1$: then $c_1 = 1$ and all other coefficients are zero. So the maximum of $\|Ax\|^2$ is $\lambda_1$, and the maximum of $\|Ax\|$ is $\sqrt{\lambda_1} = \sigma_1$.

For a 2 by 2 matrix there is a picture: $\sigma_1$ is the longest half-axis of the ellipse that the [unit circle turns into](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/03-the-singular-value-decomposition/) under $A$.

## Worked example: the spectral norm of B

For $B$ with rows $(1,\;2)$ and $(3,\;4)$, we need three steps: form $B^\top B$, find its largest eigenvalue, and take the square root. No eigenvectors, no $U$, no $V$.

**Step a.** Multiply:

$$
\begin{aligned}
B^\top B
  &= \begin{bmatrix}
  1 & 3 \\ 2 & 4
  \end{bmatrix}
  \begin{bmatrix}
  1 & 2 \\ 3 & 4
  \end{bmatrix} \\
  &= \begin{bmatrix}
  10 & 14 \\ 14 & 20
  \end{bmatrix}
\end{aligned}
$$

The entries: $1 + 9 = 10$, $2 + 12 = 14$, $4 + 16 = 20$.

**Step b.** Find the eigenvalues:

$$
\begin{aligned}
&(10 - \lambda)(20 - \lambda) \\
&\quad - 14^2 = 0 \\
&\lambda^2 - 30\lambda + 4 = 0
\end{aligned}
$$

$$
\begin{aligned}
\lambda &= \frac{30 \pm \sqrt{884}}{2} \\
       &= 15 \pm \sqrt{221}
\end{aligned}
$$

With $\sqrt{884} \approx 29.732$: $\lambda_1 \approx 29.866$ and $\lambda_2 \approx 0.134$.

**Step c.** Take the square root of the larger eigenvalue:

$$
\begin{aligned}
\sigma_1 &\approx \sqrt{29.866} \approx 5.465 \\
\sigma_2 &\approx \sqrt{0.134} \approx 0.366
\end{aligned}
$$

So $\|B\|_2 \approx 5.465$.

```figure
nsteps
The three steps from B to its spectral norm: form the product, solve for eigenvalues, take the square root.
```

A common slip is forgetting to halve, or copying $\sqrt{884}$ in place of $\lambda_1$. Three quick checks catch mistakes:

- $\lambda_1 + \lambda_2 = 30$, the trace of $B^\top B$.
- $\lambda_1 \lambda_2 = 4$, its determinant.
- $B$ is square, so $\sigma_1 \sigma_2 = |\!\det B|$: $|4 - 6| = 2$, and $5.465 \times 0.366 \approx 2.000$.

The table of directions above fits the result: every stretch is below 5.465. The direction that achieves the maximum is $v_1 \approx (0.576,\;0.817)$, about 54.8 degrees from horizontal. The direction $(1,\;1)$, at 45 degrees, came close at 5.385.

```figure
stretch
The unit circle and the ellipse B turns it into. The arrow at v1 lands on the long half-axis (length 5.465). The short half-axis has length 0.366.
```

## Which matrix product to use?

The standard route computes $A^\top A$, which is $n \times n$. But $A A^\top$ is $m \times m$, and the two products share the same non-zero eigenvalues ([shown in the SVD post](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/03-the-singular-value-decomposition/)). For the norm, either product works; the smaller one is less arithmetic.

For the 2 by 3 matrix $A$ above, $A A^\top$ is only 2 by 2 with eigenvalues 6 and 1, giving $\|A\|_2 = \sqrt{6}$. The 3 by 3 product $A^\top A$ gives the same eigenvalues (plus a zero), but takes more work.

For the vectors it matters: $A^\top A$ gives the right singular vectors $V$, and $A A^\top$ gives the left singular vectors $U$.

One thing to watch: the eigenvalues of $B$ itself are $(5 \pm \sqrt{33})/2 \approx 5.372$ and $-0.372$. Neither one is the spectral norm. For any real square matrix, every eigenvalue satisfies $|\lambda| \le \|A\|_2$, but the inequality can be far from tight. The matrix with rows $(0,\;1)$ and $(0,\;0)$ has only eigenvalue 0, yet its spectral norm is 1.

For a real symmetric matrix the two do agree, up to sign: its spectral norm equals the largest absolute value of its eigenvalues. For example, $\operatorname{diag}(3,\;-5)$ has spectral norm 5.

## Large matrices: power iteration

For a 1000 by 1000 matrix, solving the characteristic equation is not practical. Instead, there is an iterative method: pick a starting vector, multiply by $A^\top A$, rescale to length 1, and repeat.

Each multiplication scales the $v_i$ component by $\lambda_i$. Because $\lambda_1$ is the largest, the $v_1$ component outgrows the rest. The vector turns toward $v_1$ (or $-v_1$), and $\|Ax\|$ tends to $\sigma_1$. This works whenever $\lambda_1 > \lambda_2$ and the starting vector is not perpendicular to $v_1$.

For $B$, starting with $(1,\;0)$: the initial stretch is 3.162. After one multiply-and-rescale step, the direction is $(10,\;14)$ and the stretch is 5.4649. After two steps, the direction is $(296,\;420)$ and the stretch is 5.4650. Convergence is fast here because $\lambda_2 / \lambda_1 \approx 0.0045$, so the unwanted component shrinks by a factor of more than 200 each step, compared with the $v_1$ component. When $\lambda_2$ is close to $\lambda_1$, convergence is slow.

## How good is the rank-k approximation?

For $1 \le k < r$, the difference $A - \hat{A}(k)$ is the sum of layers $k+1$ through $r$. Its largest singular value is $\sigma_{k+1}$, so:

$$
\|A - \hat{A}(k)\|_2 = \sigma_{k+1}
$$

The error is the first singular value you left out. At $k = r$, nothing is left out and the error is 0.

The **Eckart-Young theorem** (stated here without proof) says that no matrix of rank at most $k$ can be closer to $A$ in the spectral norm. The gap is at least $\sigma_{k+1}$ for every matrix of rank at most $k$. So to choose $k$, just look at the singular values. You do not need to build the approximation first.

### Checking on the 2 by 3 example

At $k = 1$, the residual is layer 2 alone:

$$
\begin{aligned}
&\tfrac{1}{5}(2,\;1)
  (0,\;1,\;2)^\top
\end{aligned}
$$

The norm of a single outer product is the product of the two vector lengths times the scalar: $(1/5) \times \sqrt{5} \times \sqrt{5} = 1 = \sigma_2$. This matches the formula.

A rival rank-1 approximation: keep the first row of $A$ and zero out the second. That gives rows $(1,\;0,\;1)$ and $(0,\;0,\;0)$. The gap has rows $(0,\;0,\;0)$ and $(-2,\;1,\;0)$, with norm $\sqrt{4 + 1} = 2.236$. Worse than 1.

Another rival: keep layer 2 instead of layer 1. The gap is layer 1, with norm $\sqrt{6} \approx 2.449$. This is why the layers go largest first.

### The boat

For the boat picture, the errors at each rank are:

- Rank 1 error: $\sigma_2 = 602$, about 17% of the picture's own spectral norm, 3499.
- Rank 2 error: $\sigma_3 = 382$, about 11%.
- Rank 5 error: $\sigma_6 = 121$, about 3.4%.

What the error promises is that $\|Ax - \hat{A}(k)x\| \le \sigma_{k+1}\|x\|$ for every vector $x$. It is a worst-case bound on how much the matrix's action changes, not the error of any single pixel. For the rank-5 boat, the average pixel is off by about 6 out of 255.

### Two finer points

"No closer" does not mean "the only closest." For instance, $0.9$ times layer 1 also has a gap of norm 1 to $A$: the residual is $0.1$ of layer 1 plus all of layer 2, giving $0.1\sqrt{6} \approx 0.245$ in the first singular direction and 1 in the second, and the larger one counts.

There is another matrix norm, the **Frobenius norm**: the square root of the sum of the squares of all entries, which also equals $\sqrt{\sigma_1^2 + \cdots + \sigma_r^2}$. The SVD rank-$k$ approximation is a best rank-$k$ choice under the Frobenius norm too, with error $\sqrt{\sigma_{k+1}^2 + \cdots + \sigma_r^2}$.

## SVD beside the eigendecomposition

The [eigendecomposition](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/02-the-eigendecomposition/) $A = P D P^{-1}$ and the SVD $A = U \Sigma V^\top$ look similar: three matrices, with a diagonal one in the middle. Here is how they compare.

| | Eigen | SVD |
|---|---|---|
| Form | $P D P^{-1}$ | $U \Sigma V^\top$ |
| Which $A$ | Square, with [enough eigenvectors](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/01-diagonal-matrices-and-diagonalization/) | Any $m \times n$ |
| Middle | Eigenvalues (may be negative or complex) | Singular values ($\ge 0$) |

Place by place, $P$ corresponds to $U$, $D$ to $\Sigma$, and $P^{-1}$ to $V^\top$. The outer matrices differ too. $P$ is invertible and its columns need not be perpendicular; $U$ and $V$ are orthogonal. In the eigendecomposition, $P$ and $P^{-1}$ are inverses of each other by definition; $U$ and $V^\top$ are generally not inverses. The eigendecomposition maps one space to itself; the SVD maps $\mathbb{R}^n$ to $\mathbb{R}^m$, which may be different spaces.

Where the vectors come from: the columns of $P$ are eigenvectors of $A$; the columns of $U$ are eigenvectors of $A A^\top$ and the columns of $V$ are eigenvectors of $A^\top A$.

Both decompositions read as three maps in a row, with the middle map only scaling along axes (for real eigenvalues). The non-zero singular values of $A$ are the square roots of the non-zero eigenvalues of $A^\top A$.

**When they coincide.** If $A$ is real symmetric with no negative eigenvalue, and the eigenvectors are chosen orthonormal with eigenvalues in decreasing order, then $P D P^\top$ is already an SVD with $U = V = P$.

Example: the matrix with rows $(2.5,\;-1)$ and $(-1,\;2.5)$ has eigenvalues 3.5 and 1.5 ([computed earlier](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/02-the-eigendecomposition/)). These are also its singular values, and its spectral norm is 3.5.

If a symmetric matrix has a negative eigenvalue, the two decompositions differ: the singular values are the absolute values of the eigenvalues, and the minus sign is absorbed into $U$ or $V$.

**A symmetric matrix in layers.** The eigendecomposition of a real symmetric matrix splits into layers too. With orthonormal eigenvectors $p_1, \dots, p_n$, the form $A = PDP^\top$ becomes:

$$
\begin{aligned}
A &= \lambda_1 p_1 p_1^\top \\
  &\;+ \cdots \\
  &\;+ \lambda_n p_n p_n^\top
\end{aligned}
$$

This sum is called the **spectral decomposition** of $A$. Here the $\lambda_i$ are the eigenvalues of $A$ itself, and they may be negative. For the matrix above, $p_1 = (-1,\;1)/\sqrt{2}$ and $p_2 = (1,\;1)/\sqrt{2}$, so:

$$
\begin{aligned}
&3.5 \cdot \tfrac{1}{2}
  \begin{bmatrix} 1 & -1 \\ -1 & 1 \end{bmatrix} \\
&\quad + 1.5 \cdot \tfrac{1}{2}
  \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix} \\
&\quad = \begin{bmatrix} 2.5 & -1 \\ -1 & 2.5 \end{bmatrix}
\end{aligned}
$$

## Symbols

| Symbol | Meaning |
|---|---|
| $m, n$ | Rows, columns |
| $r$ | Rank of $A$ |
| $k$ | Layers kept |
| $\sigma_i$ | "sigma i": $i$-th singular value (largest first) |
| $u_i, v_i$ | Left and right singular vectors (length 1) |
| $\hat{A}(k)$ | "A hat of k": rank-$k$ approximation |
| $\lVert x \rVert_2$ | Euclidean norm of a vector |
| $\lVert A \rVert_2$ | Spectral norm of a matrix |
| $\lambda_i$ | "lambda i": $i$-th eigenvalue of $A^\top A$ |

## What to remember

- A matrix is a sum of $r$ rank-1 layers $\sigma_i u_i v_i^\top$. The first $k$ layers give the rank-$k$ approximation, stored in $k(m + n + 1)$ numbers.
- $\|A\|_2 = \sigma_1$: the spectral norm is the most $A$ can stretch any vector.
- The error of the rank-$k$ approximation in the spectral norm is $\sigma_{k+1}$ (for $k < r$), and no matrix of rank at most $k$ does better (Eckart-Young).

## Test yourself

1. $C$ has rows $(3,\;0)$ and $(4,\;5)$. What is its spectral norm?

2. What is the rank-1 approximation of $C$, and what is its error?

3. A 600 by 800 picture at $k = 10$: how many numbers? What is the largest $k$ that still saves space?

4. Singular values 9, 4, 0.5, 0.1. What is the smallest $k$ with error below 1? What is the error at that $k$?

5. Find the error: "The matrix with rows $(0,\;1)$ and $(0,\;0)$ has eigenvalues 0 and 0, so its spectral norm is 0."

6. Which decomposition fits: compressing a 600 by 800 picture? Computing $A^{50}$ for a [diagonalizable](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/01-diagonal-matrices-and-diagonalization/) $A$?

7. Sketch what the figure above shows: the unit circle and its image under $B$, with the long and short half-axes labelled.

> **Answers.**
>
> 1. $C^\top C$ has rows $(25,\;20)$ and $(20,\;25)$. Trace 50, determinant 225. Eigenvalues 45 and 5. Norm $\sqrt{45} = 3\sqrt{5} \approx 6.708$. Check: $\sqrt{45} \times \sqrt{5} = 15 = |\!\det C|$.
>
> 2. $v_1 = (1,\;1)/\!\sqrt{2}$. $Cv_1 = (3,\;9)/\!\sqrt{2}$. The rank-1 approximation is $\sigma_1 u_1 v_1^\top$, which equals $(Cv_1)v_1^\top$. That is half of the column $(3,\;9)$ times the row $(1,\;1)$, which gives rows $(1.5,\;1.5)$ and $(4.5,\;4.5)$. Error $\sigma_2 = \sqrt{5} \approx 2.236$. Check: $C$ minus the approximation is rows $(1.5,\;-1.5)$ and $(-0.5,\;0.5)$, rank 1, norm $\sqrt{2.5} \times \sqrt{2} = \sqrt{5}$.
>
> 3. $10 \times 1401 = 14{,}010$ numbers against $480{,}000$, about 2.9%. Largest $k$: $480{,}000 / 1401 \approx 342.6$, so $k$ is at most 342.
>
> 4. $k = 2$, error $\sigma_3 = 0.5$. At $k = 1$ the error is $\sigma_2 = 4$, which is not below 1.
>
> 5. The spectral norm uses the eigenvalues of $A^\top A$, not those of $A$. Here $A^\top A = \operatorname{diag}(0,\;1)$, largest eigenvalue 1, norm 1. The vector $(0,\;1)$ maps to $(1,\;0)$, stretch 1. Only the zero matrix has norm 0.
>
> 6. Compressing a 600 by 800 picture: SVD, because the matrix is not square and the eigendecomposition requires a square matrix. Computing $A^{50}$: eigendecomposition, because $A^{50} = P D^{50} P^{-1}$.
>
> 7. As in the figure: a unit circle on the left, an elongated ellipse on the right, with the long half-axis labelled 5.465 (along the direction of $v_1$) and the short half-axis labelled 0.366.

## Figures

```html figure=photo
<svg viewBox="0 0 300 366" role="img" aria-label="A 24 by 24 grey-scale picture of a sailing boat under a sun, and three rebuilt versions. Rank 1, 49 numbers, shows only soft vertical and horizontal bands. Rank 2, 98 numbers, shows the dark hull and a dark block where the sails are. Rank 5, 245 numbers, shows hull, mast, sails and sun clearly, slightly blurred. The original needs 576 numbers.">
  <style>.photo-pic { --photo-black: var(--fg); --photo-white: var(--bg); } :root[data-theme='dark'] .photo-pic { --photo-black: var(--bg); --photo-white: var(--fg); } @media (prefers-color-scheme: dark) { :root:not([data-theme='light']) .photo-pic { --photo-black: var(--bg); --photo-white: var(--fg); } } .photo-pic * { shape-rendering: crispEdges; } .photo-g0 { fill: color-mix(in srgb, var(--photo-white) 0%, var(--photo-black)); } .photo-g1 { fill: color-mix(in srgb, var(--photo-white) 7%, var(--photo-black)); } .photo-g2 { fill: color-mix(in srgb, var(--photo-white) 13%, var(--photo-black)); } .photo-g3 { fill: color-mix(in srgb, var(--photo-white) 20%, var(--photo-black)); } .photo-g4 { fill: color-mix(in srgb, var(--photo-white) 27%, var(--photo-black)); } .photo-g5 { fill: color-mix(in srgb, var(--photo-white) 33%, var(--photo-black)); } .photo-g6 { fill: color-mix(in srgb, var(--photo-white) 40%, var(--photo-black)); } .photo-g7 { fill: color-mix(in srgb, var(--photo-white) 47%, var(--photo-black)); } .photo-g8 { fill: color-mix(in srgb, var(--photo-white) 53%, var(--photo-black)); } .photo-g9 { fill: color-mix(in srgb, var(--photo-white) 60%, var(--photo-black)); } .photo-g10 { fill: color-mix(in srgb, var(--photo-white) 67%, var(--photo-black)); } .photo-g11 { fill: color-mix(in srgb, var(--photo-white) 73%, var(--photo-black)); } .photo-g12 { fill: color-mix(in srgb, var(--photo-white) 80%, var(--photo-black)); } .photo-g13 { fill: color-mix(in srgb, var(--photo-white) 87%, var(--photo-black)); } .photo-g14 { fill: color-mix(in srgb, var(--photo-white) 93%, var(--photo-black)); } .photo-g15 { fill: color-mix(in srgb, var(--photo-white) 100%, var(--photo-black)); }</style>
  <text class="fig-text" x="10.0" y="18.0" xml:space="preserve">original</text>
  <g class="photo-pic" transform="translate(10 26) scale(5.5)">
    <rect class="photo-g6" width="24" height="24"/>
    <path class="photo-g1" d="M5 16h14v1h-14zM6 17h12v2h-12z"/>
    <path class="photo-g2" d="M10 3h1v11h-1zM10 15h1v1h-1zM5 17h1v1h-1zM18 17h1v1h-1z"/>
    <path class="photo-g3" d="M10 2h1v1h-1zM11 5h1v9h-1zM10 14h1v1h-1z"/>
    <path class="photo-g4" d="M9 5h1v9h-1zM8 7h1v7h-1zM7 8h1v6h-1zM6 10h1v4h-1zM5 11h1v3h-1zM4 13h1v1h-1zM11 15h1v1h-1z"/>
    <path class="photo-g5" d="M11 2h1v3h-1zM8 6h1v1h-1zM12 7h1v7h-1zM13 8h1v6h-1zM14 9h1v5h-1zM15 10h1v4h-1zM16 12h1v2h-1zM17 13h1v1h-1zM4 16h1v1h-1zM19 16h1v1h-1z"/>
    <path class="photo-g7" d="M7 7h1v1h-1zM14 8h1v1h-1zM4 12h1v1h-1zM17 12h1v1h-1zM4 15h4v1h-4zM16 15h4v1h-4zM0 17h5v3h-5zM19 17h5v3h-5zM5 19h14v1h-14z"/>
    <path class="photo-g8" d="M18 13h1v1h-1z"/>
    <path class="photo-g9" d="M11 0h2v1h-2zM8 5h1v1h-1zM12 5h1v1h-1zM15 9h1v1h-1zM5 10h1v1h-1z"/>
    <path class="photo-g10" d="M2 0h9v1h-9zM13 0h9v1h-9zM3 1h18v1h-18zM4 2h6v1h-6zM12 2h5v1h-5zM6 3h4v1h-4zM12 3h4v2h-4zM7 4h2v1h-2zM13 5h3v1h-3zM13 6h2v1h-2zM6 8h1v1h-1zM16 10h1v1h-1zM3 13h1v1h-1zM3 15h1v1h-1zM20 15h1v1h-1z"/>
    <path class="photo-g11" d="M0 0h2v7h-2zM22 0h2v7h-2zM2 1h1v7h-1zM21 1h1v7h-1zM3 2h1v7h-1zM20 2h1v1h-1zM4 3h2v7h-2zM6 4h1v4h-1zM7 5h1v2h-1zM15 6h1v3h-1zM1 7h1v1h-1zM14 7h1v1h-1zM16 7h1v3h-1zM20 7h1v2h-1zM22 7h1v1h-1zM17 8h3v2h-3zM17 10h2v1h-2zM4 11h1v1h-1zM17 11h1v1h-1zM12 14h2v1h-2z"/>
    <path class="photo-g12" d="M17 2h1v1h-1zM19 2h1v1h-1zM0 7h1v7h-1zM23 7h1v7h-1zM1 8h2v7h-2zM21 8h2v7h-2zM3 9h1v4h-1zM20 9h1v6h-1zM4 10h1v1h-1zM19 10h1v5h-1zM18 11h1v2h-1zM3 14h7v1h-7zM14 14h5v1h-5zM2 15h1v1h-1zM21 15h1v1h-1z"/>
    <path class="photo-g13" d="M18 2h1v1h-1zM16 3h1v1h-1zM20 3h1v1h-1zM16 6h1v1h-1zM17 7h3v1h-3zM0 14h1v3h-1zM23 14h1v3h-1zM1 15h1v2h-1zM22 15h1v2h-1zM2 16h2v1h-2zM20 16h2v1h-2z"/>
    <path class="photo-g14" d="M20 6h1v1h-1z"/>
    <path class="photo-g15" d="M17 3h3v4h-3zM16 4h1v2h-1zM20 4h1v2h-1z"/>
  </g>
  <text class="fig-note" x="10.0" y="174.0" xml:space="preserve">576 numbers</text>
  <text class="fig-text" x="158.0" y="18.0" xml:space="preserve">rank 1</text>
  <g class="photo-pic" transform="translate(158 26) scale(5.5)">
    <rect class="photo-g7" width="24" height="24"/>
    <path class="photo-g1" d="M10 17h1v2h-1z"/>
    <path class="photo-g2" d="M10 16h1v1h-1zM11 17h1v2h-1zM10 19h1v5h-1z"/>
    <path class="photo-g3" d="M10 8h1v6h-1zM10 15h1v1h-1zM11 16h1v1h-1zM6 17h4v1h-4zM12 17h3v1h-3zM7 18h3v1h-3zM12 18h2v1h-2zM11 19h1v5h-1z"/>
    <path class="photo-g4" d="M10 0h1v8h-1zM11 11h1v3h-1zM10 14h1v1h-1zM11 15h1v1h-1zM8 16h2v1h-2zM4 17h2v1h-2zM15 17h2v1h-2zM5 18h2v1h-2zM14 18h2v1h-2zM9 19h1v5h-1zM8 21h1v3h-1zM12 22h1v2h-1zM7 23h1v1h-1zM13 23h1v1h-1z"/>
    <path class="photo-g5" d="M11 0h1v3h-1zM11 7h1v4h-1zM9 12h1v2h-1zM9 15h1v1h-1zM6 16h2v1h-2zM12 16h4v1h-4zM0 17h4v2h-4zM17 17h7v2h-7zM4 18h1v1h-1zM16 18h1v1h-1zM7 19h2v2h-2zM12 19h2v3h-2zM6 20h1v4h-1zM14 20h1v4h-1zM7 21h1v2h-1zM15 21h1v3h-1zM5 22h1v2h-1zM13 22h1v1h-1z"/>
    <path class="photo-g6" d="M9 0h1v1h-1zM11 3h1v4h-1zM9 8h1v4h-1zM8 11h1v3h-1zM12 12h1v2h-1zM7 13h1v1h-1zM13 13h1v1h-1zM11 14h1v1h-1zM8 15h1v1h-1zM12 15h1v1h-1zM4 16h2v1h-2zM16 16h1v1h-1zM5 19h2v1h-2zM14 19h2v1h-2zM5 20h1v2h-1zM15 20h1v1h-1zM4 21h1v3h-1zM16 21h1v3h-1zM3 23h1v1h-1zM17 23h1v1h-1z"/>
    <path class="photo-g8" d="M6 0h2v1h-2zM12 0h3v1h-3zM7 1h1v2h-1zM12 1h2v2h-2zM8 3h1v4h-1zM12 6h1v2h-1zM7 7h1v2h-1zM13 7h2v3h-2zM6 8h1v3h-1zM15 8h1v4h-1zM5 10h1v3h-1zM14 10h1v1h-1zM4 13h1v1h-1zM16 13h1v1h-1zM8 14h2v1h-2zM5 15h1v1h-1zM0 19h3v1h-3zM18 19h6v1h-6zM19 20h2v1h-2z"/>
    <path class="photo-g9" d="M5 0h1v2h-1zM15 0h1v3h-1zM6 1h1v3h-1zM14 1h1v3h-1zM7 3h1v4h-1zM12 3h2v3h-2zM14 5h1v2h-1zM6 6h1v2h-1zM13 6h1v1h-1zM5 7h1v3h-1zM15 7h1v1h-1zM4 10h1v3h-1zM16 10h1v3h-1zM3 12h1v2h-1zM17 12h1v2h-1zM0 13h3v1h-3zM18 13h1v1h-1zM21 13h3v1h-3zM7 14h1v1h-1zM12 14h2v1h-2zM4 15h1v1h-1zM16 15h2v1h-2z"/>
    <path class="photo-g10" d="M4 0h1v2h-1zM16 0h1v2h-1zM5 2h1v2h-1zM15 3h1v4h-1zM6 4h1v2h-1zM14 4h1v1h-1zM5 5h1v2h-1zM4 7h1v3h-1zM16 7h1v3h-1zM17 9h1v3h-1zM3 10h1v2h-1zM0 11h3v2h-3zM18 11h1v2h-1zM21 11h3v2h-3zM19 12h2v2h-2zM6 14h1v1h-1zM14 14h2v1h-2zM0 15h4v1h-4zM18 15h6v1h-6z"/>
    <path class="photo-g11" d="M3 0h1v2h-1zM17 0h1v3h-1zM4 2h1v2h-1zM16 2h1v2h-1zM5 4h1v1h-1zM16 5h1v2h-1zM4 6h1v1h-1zM3 7h1v3h-1zM17 7h1v2h-1zM0 8h3v3h-3zM18 8h1v3h-1zM21 8h3v3h-3zM19 9h2v3h-2zM5 14h1v1h-1z"/>
    <path class="photo-g12" d="M0 0h3v3h-3zM18 0h6v2h-6zM3 2h1v1h-1zM18 2h1v1h-1zM21 2h3v1h-3zM17 3h1v1h-1zM4 4h1v2h-1zM16 4h1v1h-1zM17 5h1v2h-1zM3 6h1v1h-1zM0 7h3v1h-3zM18 7h6v1h-6zM19 8h2v1h-2zM4 14h1v1h-1zM16 14h1v1h-1z"/>
    <path class="photo-g13" d="M19 2h2v1h-2zM0 3h4v3h-4zM18 3h2v1h-2zM21 3h3v4h-3zM17 4h2v1h-2zM18 5h1v2h-1zM0 6h3v1h-3zM19 6h2v1h-2zM2 14h2v1h-2zM17 14h1v1h-1zM21 14h1v1h-1z"/>
    <path class="photo-g14" d="M20 3h1v3h-1zM19 4h1v2h-1zM0 14h2v1h-2zM18 14h3v1h-3zM22 14h2v1h-2z"/>
  </g>
  <text class="fig-note" x="158.0" y="174.0" xml:space="preserve">49 numbers</text>
  <text class="fig-text" x="10.0" y="198.0" xml:space="preserve">rank 2</text>
  <g class="photo-pic" transform="translate(10 206) scale(5.5)">
    <rect class="photo-g12" width="24" height="24"/>
    <path class="photo-g0" d="M6 16h6v1h-6zM8 17h4v1h-4zM10 18h1v1h-1z"/>
    <path class="photo-g1" d="M10 12h1v2h-1zM12 16h4v1h-4zM6 17h2v1h-2zM12 17h3v1h-3zM7 18h3v1h-3zM11 18h1v1h-1z"/>
    <path class="photo-g2" d="M10 10h1v2h-1zM11 13h1v1h-1zM10 15h1v1h-1zM5 16h1v2h-1zM16 16h1v2h-1zM15 17h1v2h-1zM6 18h1v1h-1zM12 18h3v1h-3z"/>
    <path class="photo-g3" d="M10 8h1v2h-1zM11 10h1v3h-1zM9 12h1v2h-1zM8 13h1v1h-1zM11 15h1v1h-1zM17 16h1v3h-1zM5 18h1v1h-1zM16 18h1v1h-1zM10 19h1v5h-1z"/>
    <path class="photo-g4" d="M10 6h1v2h-1zM11 8h1v2h-1zM8 11h2v1h-2zM7 12h2v1h-2zM6 13h2v1h-2zM12 13h2v1h-2zM9 15h1v1h-1zM4 17h1v1h-1zM18 17h1v2h-1zM11 19h1v5h-1z"/>
    <path class="photo-g5" d="M10 0h1v6h-1zM11 7h1v1h-1zM8 9h2v2h-2zM7 10h1v2h-1zM6 11h1v2h-1zM12 11h2v2h-2zM14 12h1v2h-1zM15 13h1v1h-1zM10 14h1v1h-1zM7 15h2v1h-2zM12 15h1v1h-1zM18 16h1v1h-1zM19 17h1v1h-1zM4 18h1v1h-1zM9 19h1v5h-1zM3 22h1v2h-1zM8 22h1v2h-1zM12 22h1v2h-1zM0 23h3v1h-3zM21 23h3v1h-3z"/>
    <path class="photo-g6" d="M11 0h1v3h-1zM11 5h1v2h-1zM9 7h1v2h-1zM8 8h1v1h-1zM7 9h1v1h-1zM12 9h1v2h-1zM6 10h1v1h-1zM13 10h2v1h-2zM14 11h2v1h-2zM5 12h1v2h-1zM15 12h1v1h-1zM16 13h1v1h-1zM6 15h1v1h-1zM13 15h3v1h-3zM4 16h1v1h-1zM19 18h1v1h-1zM0 19h4v3h-4zM8 19h1v3h-1zM12 19h2v3h-2zM21 19h3v4h-3zM4 20h1v4h-1zM7 20h1v4h-1zM14 20h1v4h-1zM6 21h1v3h-1zM15 21h1v3h-1zM20 21h1v3h-1zM0 22h3v1h-3zM5 22h1v2h-1zM13 22h1v2h-1z"/>
    <path class="photo-g7" d="M11 3h1v2h-1zM8 7h1v1h-1zM6 8h2v1h-2zM12 8h2v1h-2zM6 9h1v1h-1zM13 9h3v1h-3zM5 10h1v2h-1zM15 10h1v1h-1zM16 11h1v2h-1zM17 13h1v1h-1zM11 14h1v1h-1zM5 15h1v1h-1zM16 15h1v1h-1zM0 17h4v2h-4zM20 17h4v2h-4zM4 19h4v1h-4zM14 19h2v1h-2zM20 19h1v2h-1zM5 20h2v1h-2zM15 20h1v1h-1zM5 21h1v1h-1zM16 21h1v3h-1zM19 21h1v3h-1zM17 22h2v2h-2z"/>
    <path class="photo-g8" d="M9 0h1v3h-1zM9 5h1v2h-1zM8 6h1v1h-1zM6 7h2v1h-2zM12 7h3v1h-3zM5 8h1v2h-1zM14 8h2v1h-2zM16 10h1v1h-1zM17 11h1v2h-1zM4 13h1v1h-1zM18 13h1v1h-1zM17 15h1v1h-1zM19 16h1v1h-1zM16 19h4v2h-4zM17 21h2v1h-2z"/>
    <path class="photo-g9" d="M8 0h1v3h-1zM12 0h2v1h-2zM12 1h1v2h-1zM9 3h1v2h-1zM8 5h1v1h-1zM12 5h1v2h-1zM7 6h1v1h-1zM13 6h1v1h-1zM5 7h1v1h-1zM15 7h1v1h-1zM16 8h1v2h-1zM17 9h1v2h-1zM4 10h1v3h-1zM18 11h1v2h-1zM9 14h1v1h-1zM4 15h1v1h-1zM18 15h1v1h-1z"/>
    <path class="photo-g10" d="M0 0h8v1h-8zM14 0h2v3h-2zM21 0h3v2h-3zM0 1h5v1h-5zM6 1h2v2h-2zM13 1h1v5h-1zM3 2h1v1h-1zM7 3h2v2h-2zM12 3h1v2h-1zM7 5h1v1h-1zM14 5h1v2h-1zM6 6h1v1h-1zM15 6h1v1h-1zM4 7h1v3h-1zM16 7h1v1h-1zM17 8h1v1h-1zM18 9h1v2h-1zM19 13h1v1h-1zM8 14h1v1h-1zM12 14h1v1h-1zM19 15h1v1h-1z"/>
    <path class="photo-g11" d="M20 0h1v2h-1zM5 1h1v6h-1zM0 2h3v2h-3zM4 2h1v2h-1zM21 2h3v2h-3zM3 3h1v1h-1zM6 3h1v3h-1zM14 3h2v2h-2zM4 5h1v2h-1zM15 5h1v1h-1zM3 7h1v2h-1zM17 7h1v1h-1zM18 8h1v1h-1zM19 9h1v4h-1zM3 13h1v1h-1zM6 14h2v1h-2zM13 14h3v1h-3zM0 15h4v1h-4zM20 15h4v1h-4zM3 16h1v1h-1zM20 16h1v1h-1z"/>
    <path class="photo-g13" d="M17 2h2v1h-2zM16 3h2v1h-2zM19 3h1v1h-1zM16 4h1v1h-1zM20 4h1v3h-1zM17 5h1v1h-1zM19 5h1v2h-1zM18 6h1v1h-1zM16 14h1v1h-1zM20 14h1v1h-1z"/>
    <path class="photo-g14" d="M18 3h1v3h-1zM17 4h1v1h-1zM19 4h1v1h-1zM17 14h3v1h-3z"/>
  </g>
  <text class="fig-note" x="10.0" y="354.0" xml:space="preserve">98 numbers</text>
  <text class="fig-text" x="158.0" y="198.0" xml:space="preserve">rank 5</text>
  <g class="photo-pic" transform="translate(158 206) scale(5.5)">
    <rect class="photo-g6" width="24" height="24"/>
    <path class="photo-g0" d="M10 5h1v2h-1zM7 16h1v3h-1zM10 16h1v1h-1zM16 16h2v1h-2zM6 17h1v1h-1zM8 18h1v1h-1z"/>
    <path class="photo-g1" d="M10 7h1v1h-1zM10 12h1v2h-1zM5 16h2v1h-2zM8 16h1v2h-1zM11 16h1v1h-1zM13 16h2v3h-2zM9 17h2v1h-2zM12 17h1v2h-1zM15 17h2v1h-2zM6 18h1v1h-1zM9 18h1v1h-1z"/>
    <path class="photo-g2" d="M10 4h1v1h-1zM10 8h1v4h-1zM11 13h1v1h-1zM9 16h1v1h-1zM12 16h1v1h-1zM15 16h1v1h-1zM18 16h1v1h-1zM5 17h1v1h-1zM11 17h1v2h-1zM17 17h1v1h-1zM10 18h1v1h-1zM15 18h2v1h-2z"/>
    <path class="photo-g3" d="M10 3h1v1h-1zM11 5h1v8h-1zM8 9h2v2h-2zM9 11h1v1h-1zM6 12h1v1h-1zM5 13h1v1h-1zM10 15h1v1h-1zM17 18h1v1h-1z"/>
    <path class="photo-g4" d="M10 2h1v1h-1zM11 4h1v1h-1zM9 7h1v2h-1zM8 8h1v1h-1zM7 10h1v3h-1zM6 11h1v1h-1zM8 11h1v1h-1zM5 12h1v1h-1zM9 12h1v2h-1zM15 12h1v2h-1zM6 13h1v1h-1zM11 15h1v1h-1zM4 16h1v1h-1zM18 17h1v1h-1zM5 18h1v1h-1z"/>
    <path class="photo-g5" d="M11 3h1v1h-1zM9 6h1v1h-1zM8 7h1v1h-1zM12 8h1v6h-1zM7 9h1v1h-1zM13 9h1v5h-1zM6 10h1v1h-1zM14 11h2v1h-2zM8 12h1v2h-1zM14 12h1v2h-1zM7 13h1v1h-1zM16 13h1v1h-1zM10 14h1v1h-1zM19 16h1v2h-1zM4 17h1v1h-1zM18 18h1v1h-1zM10 23h2v1h-2zM16 23h1v1h-1zM20 23h1v1h-1z"/>
    <path class="photo-g7" d="M9 4h1v1h-1zM8 6h1v1h-1zM7 7h1v1h-1zM13 7h1v1h-1zM6 9h1v1h-1zM14 9h1v1h-1zM15 10h1v1h-1zM16 11h1v1h-1zM11 14h1v1h-1zM6 15h1v1h-1zM14 15h2v1h-2zM0 17h4v3h-4zM20 17h4v1h-4zM4 18h1v3h-1zM21 18h3v2h-3zM5 19h5v1h-5zM12 19h4v1h-4zM17 19h3v1h-3zM5 20h1v1h-1zM8 20h2v1h-2zM18 20h1v1h-1zM9 21h1v1h-1z"/>
    <path class="photo-g8" d="M9 2h1v2h-1zM8 5h1v1h-1zM12 6h1v1h-1zM14 8h1v1h-1zM15 9h1v1h-1zM5 10h1v1h-1zM4 12h1v1h-1zM17 12h1v1h-1zM18 13h1v1h-1zM19 15h1v1h-1z"/>
    <path class="photo-g9" d="M10 0h2v2h-2zM8 2h1v1h-1zM12 2h1v1h-1zM8 4h1v1h-1zM12 5h1v1h-1zM7 6h1v1h-1zM13 6h1v1h-1zM14 7h1v1h-1zM6 8h1v1h-1zM16 10h1v1h-1zM17 11h1v1h-1z"/>
    <path class="photo-g10" d="M1 0h3v1h-3zM5 0h5v2h-5zM12 0h11v1h-11zM12 1h9v1h-9zM3 2h5v1h-5zM13 2h3v1h-3zM5 3h2v1h-2zM8 3h1v1h-1zM12 3h1v2h-1zM15 3h1v1h-1zM5 4h1v1h-1zM7 5h1v1h-1zM13 5h1v1h-1zM6 6h1v2h-1zM14 6h1v1h-1zM15 7h1v2h-1zM5 9h1v1h-1zM16 9h1v1h-1zM17 10h1v1h-1zM4 11h1v1h-1zM18 12h1v1h-1zM19 13h1v1h-1zM4 14h1v1h-1zM9 14h1v1h-1z"/>
    <path class="photo-g11" d="M0 0h1v7h-1zM4 0h1v2h-1zM23 0h1v7h-1zM1 1h3v1h-3zM21 1h2v7h-2zM1 2h2v6h-2zM3 3h2v3h-2zM7 3h1v2h-1zM13 3h2v2h-2zM6 4h1v2h-1zM15 4h1v3h-1zM5 5h1v2h-1zM14 5h1v1h-1zM3 6h1v3h-1zM4 7h1v1h-1zM16 8h5v1h-5zM17 9h1v1h-1zM4 10h1v1h-1zM18 11h1v1h-1zM3 13h1v1h-1zM5 14h1v1h-1zM8 14h1v1h-1zM12 14h2v1h-2zM3 15h1v1h-1zM20 15h1v2h-1z"/>
    <path class="photo-g12" d="M16 2h5v1h-5zM4 6h1v1h-1zM0 7h1v7h-1zM5 7h1v2h-1zM16 7h1v1h-1zM18 7h3v1h-3zM23 7h1v7h-1zM1 8h2v6h-2zM4 8h1v2h-1zM21 8h2v6h-2zM3 9h1v4h-1zM18 9h3v1h-3zM18 10h1v1h-1zM20 10h1v1h-1zM19 12h1v1h-1zM20 13h1v1h-1zM2 14h2v1h-2zM6 14h2v1h-2zM14 14h2v1h-2zM18 14h2v1h-2zM21 14h1v2h-1zM0 15h3v1h-3zM22 15h2v1h-2zM3 16h1v1h-1z"/>
    <path class="photo-g13" d="M16 3h1v1h-1zM20 3h1v1h-1zM20 6h1v1h-1zM17 7h1v1h-1zM19 10h1v2h-1zM20 11h1v2h-1zM0 14h2v1h-2zM16 14h2v1h-2zM20 14h1v1h-1zM22 14h2v1h-2zM0 16h3v1h-3zM21 16h3v1h-3z"/>
    <path class="photo-g14" d="M16 4h1v3h-1zM20 4h1v2h-1z"/>
    <path class="photo-g15" d="M17 3h3v4h-3z"/>
  </g>
  <text class="fig-note" x="158.0" y="354.0" xml:space="preserve">245 numbers</text>
</svg>
```

```html figure=layers
<svg viewBox="0 0 300 236" role="img" aria-label="Two grids add up to A, entry by entry. Layer 1, root 6 times u1 v1 transpose: rows 1, minus 0.4, 0.2 and minus 2, 0.8, minus 0.4. Layer 2, u2 v2 transpose: rows 0, 0.4, 0.8 and 0, 0.2, 0.4. Their sum A: rows 1, 0, 1 and minus 2, 1, 0. The outlined entry is 0.2 plus 0.8 equals 1.">
  <style>.layers-gf { fill: none; stroke: var(--fg); stroke-width: 1.2; stroke-linecap: round; } .layers-gn { fill: none; stroke: var(--muted); stroke-width: 1.2; stroke-linecap: round; } .layers-cell { fill: none; stroke: var(--line); } .layers-hi { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <g data-count="6">
    <rect data-item class="layers-cell" x="130" y="26" width="46" height="22"/>
    <rect data-item class="layers-cell" x="176" y="26" width="46" height="22"/>
    <rect data-item class="layers-hi" x="222" y="26" width="46" height="22"/>
    <rect data-item class="layers-cell" x="130" y="48" width="46" height="22"/>
    <rect data-item class="layers-cell" x="176" y="48" width="46" height="22"/>
    <rect data-item class="layers-cell" x="222" y="48" width="46" height="22"/>
  </g>
  <text class="fig-note" x="149.7" y="41.0" xml:space="preserve">1</text>
  <text class="fig-note" x="185.8" y="41.0" xml:space="preserve">−0.4</text>
  <text class="fig-text" x="235.1" y="41.0" xml:space="preserve">0.2</text>
  <text class="fig-note" x="146.4" y="63.0" xml:space="preserve">−2</text>
  <text class="fig-note" x="189.1" y="63.0" xml:space="preserve">0.8</text>
  <text class="fig-note" x="231.8" y="63.0" xml:space="preserve">−0.4</text>
  <text class="fig-text" x="8.0" y="45.0" xml:space="preserve">layer 1</text>
  <text class="fig-note" x="8.0" y="66.0" xml:space="preserve"> 6 u<tspan dy="3">1</tspan><tspan dy="-3"> </tspan>v<tspan dy="3">1</tspan><tspan dy="-8">T</tspan></text>
  <path class="layers-gn" d="M8.0 62.4 L9.5 61.6 L11.4 66.0 L13.6 56.4 H21.6"/>
  <text class="fig-text" x="195.7" y="92.0" xml:space="preserve">+</text>
  <g data-count="6">
    <rect data-item class="layers-cell" x="130" y="104" width="46" height="22"/>
    <rect data-item class="layers-cell" x="176" y="104" width="46" height="22"/>
    <rect data-item class="layers-hi" x="222" y="104" width="46" height="22"/>
    <rect data-item class="layers-cell" x="130" y="126" width="46" height="22"/>
    <rect data-item class="layers-cell" x="176" y="126" width="46" height="22"/>
    <rect data-item class="layers-cell" x="222" y="126" width="46" height="22"/>
  </g>
  <text class="fig-note" x="149.7" y="119.0" xml:space="preserve">0</text>
  <text class="fig-note" x="189.1" y="119.0" xml:space="preserve">0.4</text>
  <text class="fig-text" x="235.1" y="119.0" xml:space="preserve">0.8</text>
  <text class="fig-note" x="149.7" y="141.0" xml:space="preserve">0</text>
  <text class="fig-note" x="189.1" y="141.0" xml:space="preserve">0.2</text>
  <text class="fig-note" x="235.1" y="141.0" xml:space="preserve">0.4</text>
  <text class="fig-text" x="8.0" y="123.0" xml:space="preserve">layer 2</text>
  <text class="fig-note" x="8.0" y="144.0" xml:space="preserve">1 u<tspan dy="3">2</tspan><tspan dy="-3"> </tspan>v<tspan dy="3">2</tspan><tspan dy="-8">T</tspan></text>
  <text class="fig-text" x="195.7" y="170.0" xml:space="preserve">=</text>
  <g data-count="6">
    <rect data-item class="layers-cell" x="130" y="182" width="46" height="22"/>
    <rect data-item class="layers-cell" x="176" y="182" width="46" height="22"/>
    <rect data-item class="layers-hi" x="222" y="182" width="46" height="22"/>
    <rect data-item class="layers-cell" x="130" y="204" width="46" height="22"/>
    <rect data-item class="layers-cell" x="176" y="204" width="46" height="22"/>
    <rect data-item class="layers-cell" x="222" y="204" width="46" height="22"/>
  </g>
  <text class="fig-note" x="149.7" y="197.0" xml:space="preserve">1</text>
  <text class="fig-note" x="195.7" y="197.0" xml:space="preserve">0</text>
  <text class="fig-text" x="241.7" y="197.0" xml:space="preserve">1</text>
  <text class="fig-note" x="146.4" y="219.0" xml:space="preserve">−2</text>
  <text class="fig-note" x="195.7" y="219.0" xml:space="preserve">1</text>
  <text class="fig-note" x="241.7" y="219.0" xml:space="preserve">0</text>
  <text class="fig-text" x="8.0" y="208.0" xml:space="preserve">A</text>
</svg>
```

```html figure=bars
<svg viewBox="0 0 300 206" role="img" aria-label="The 20 non-zero singular values of the boat picture as bars. The first is 3499, the second 602, the sixth 121, and the rest shrink towards 0. The first five are filled.">
  <style>.bars-on { fill: var(--accent); } .bars-off { fill: var(--muted); }</style>
  <path class="fig-line" d="M12 150 H292"/>
  <rect class="bars-on" data-value="3499.04" data-dim="h" x="16.0" y="20.000" width="9" height="130.000"/>
  <rect class="bars-on" data-value="602.20" data-dim="h" x="29.6" y="127.626" width="9" height="22.374"/>
  <rect class="bars-on" data-value="381.75" data-dim="h" x="43.2" y="135.817" width="9" height="14.183"/>
  <rect class="bars-on" data-value="186.08" data-dim="h" x="56.8" y="143.086" width="9" height="6.914"/>
  <rect class="bars-on" data-value="151.11" data-dim="h" x="70.4" y="144.386" width="9" height="5.614"/>
  <rect class="bars-off" data-value="120.64" data-dim="h" x="84.0" y="145.518" width="9" height="4.482"/>
  <rect class="bars-off" data-value="103.78" data-dim="h" x="97.6" y="146.144" width="9" height="3.856"/>
  <rect class="bars-off" data-value="90.08" data-dim="h" x="111.2" y="146.653" width="9" height="3.347"/>
  <rect class="bars-off" data-value="81.00" data-dim="h" x="124.8" y="146.991" width="9" height="3.009"/>
  <rect class="bars-off" x="138.4" y="147.830" width="9" height="2.170"/>
  <rect class="bars-off" x="152.0" y="148.325" width="9" height="1.675"/>
  <rect class="bars-off" x="165.6" y="148.568" width="9" height="1.432"/>
  <rect class="bars-off" x="179.2" y="148.890" width="9" height="1.110"/>
  <rect class="bars-off" x="192.8" y="149.073" width="9" height="0.927"/>
  <rect class="bars-off" x="206.4" y="149.359" width="9" height="0.641"/>
  <rect class="bars-off" x="220.0" y="149.486" width="9" height="0.514"/>
  <rect class="bars-off" x="233.6" y="149.540" width="9" height="0.460"/>
  <rect class="bars-off" x="247.2" y="149.805" width="9" height="0.195"/>
  <rect class="bars-off" x="260.8" y="149.876" width="9" height="0.124"/>
  <rect class="bars-off" x="274.4" y="149.981" width="9" height="0.019"/>
  <text class="fig-text" x="31.0" y="30.0" xml:space="preserve">1st: 3499</text>
  <text class="fig-text" x="42.1" y="121.6" xml:space="preserve">2nd: 602</text>
  <path class="fig-line" d="M88.5 143.0 V134 H100"/>
  <text class="fig-note" x="103.0" y="138.0" xml:space="preserve">6th: 121, first left out</text>
  <text class="fig-note" x="17.2" y="166.0" xml:space="preserve">1</text>
  <text class="fig-note" x="71.6" y="166.0" xml:space="preserve">5</text>
  <text class="fig-note" x="136.3" y="166.0" xml:space="preserve">10</text>
  <text class="fig-note" x="204.3" y="166.0" xml:space="preserve">15</text>
  <text class="fig-note" x="272.3" y="166.0" xml:space="preserve">20</text>
  <path class="fig-line" d="M16 176 V180 H79.4 V176"/>
  <text class="fig-text" x="16.0" y="196.0" xml:space="preserve">kept at rank 5</text>
  <text class="fig-note" x="176.0" y="184.0" xml:space="preserve">layer number</text>
</svg>
```

```html figure=nsteps
<svg viewBox="0 0 300 202" role="img" aria-label="Three steps to the spectral norm of B with rows 1, 2 and 3, 4. a: B transpose B has rows 10, 14 and 14, 20. b: lambda squared minus 30 lambda plus 4 equals 0 gives 29.866 or 0.134. c: the root of the larger one, 5.465, is the spectral norm.">
  <style>.nsteps-gf { fill: none; stroke: var(--fg); stroke-width: 1.2; stroke-linecap: round; } .nsteps-gn { fill: none; stroke: var(--muted); stroke-width: 1.2; stroke-linecap: round; } .nsteps-br { fill: none; stroke: var(--fg); } </style>
  <text class="fig-note" x="8.0" y="20.0" xml:space="preserve">a  multiply</text>
  <text class="fig-note" x="8.0" y="52.0" xml:space="preserve">B<tspan dy="-4">T</tspan><tspan dy="4">B =</tspan></text>
  <text class="fig-note" x="76.0" y="43.0" xml:space="preserve">10</text>
  <text class="fig-note" x="102.0" y="43.0" xml:space="preserve">14</text>
  <text class="fig-note" x="76.0" y="60.0" xml:space="preserve">14</text>
  <text class="fig-note" x="102.0" y="60.0" xml:space="preserve">20</text>
  <path class="nsteps-br" d="M70 30 H66 V66 H70 M120 30 H124 V66 H120"/>
  <path class="fig-line" d="M8 78 H292"/>
  <text class="fig-note" x="8.0" y="96.0" xml:space="preserve">b  eigenvalues</text>
  <path class="nsteps-gn" d="M9.0 109.8 Q11.0 109.4 11.6 112.0 L13.4 118.0 M11.2 113.2 L8.8 118.0"/>
  <text class="fig-note" x="8.0" y="118.0" xml:space="preserve"> <tspan dy="-4">2</tspan><tspan dy="4"> − 30  + 4 = 0</tspan></text>
  <path class="nsteps-gn" d="M55.2 109.8 Q57.2 109.4 57.8 112.0 L59.6 118.0 M57.4 113.2 L55.0 118.0"/>
  <path class="nsteps-gn" d="M9.0 129.8 Q11.0 129.4 11.6 132.0 L13.4 138.0 M11.2 133.2 L8.8 138.0"/>
  <text class="fig-note" x="8.0" y="138.0" xml:space="preserve">  = 29.866  or  0.134</text>
  <path class="fig-line" d="M8 150 H292"/>
  <text class="fig-note" x="8.0" y="168.0" xml:space="preserve">c  root of the larger</text>
  <path class="nsteps-gf" d="M14.2 184.4 H10.8 A2.8 2.8 0 1 0 12.9 185.3"/>
  <text class="fig-text" x="8.0" y="190.0" xml:space="preserve"> <tspan dy="3">1</tspan><tspan dy="-3"> =  29.866 = 5.465</tspan></text>
  <path class="nsteps-gf" d="M41.0 186.4 L42.5 185.6 L44.4 190.0 L46.6 180.4 H87.6"/>
</svg>
```

```html figure=stretch
<svg viewBox="0 0 300 220" role="img" aria-label="On one scale, the circle of all vectors of length 1 and the ellipse that B, with rows 1, 2 and 3, 4, turns it into. The ellipse is long and thin. Its long half-axis has length 5.465 and is where v1 lands. Its short half-axis has length 0.366.">
  <style>.stretch-shape { fill: var(--surface); stroke: var(--fg); stroke-width: 1.2; } .stretch-u1 { fill: none; stroke: var(--accent); stroke-width: 2; } .stretch-head { fill: var(--accent); }</style>
  <defs><marker id="stretch-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="stretch-arrowa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="stretch-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8.0" y="18.0" xml:space="preserve">before: length 1</text>
  <text class="fig-note" x="150.0" y="18.0" xml:space="preserve">after B</text>
  <path class="fig-line" d="M16 118 H108 M62 30 V212" stroke-dasharray="2 3"/>
  <path class="fig-line" d="M150 118 H242 M196 30 V212" stroke-dasharray="2 3"/>
  <circle class="stretch-shape" cx="62" cy="118" r="17"/>
  <path class="stretch-shape" d="M158.4 203.0 A92.9 6.2 -66.1 1 1 233.6 33.0 A92.9 6.2 -66.1 1 1 158.4 203.0 z"/>
  <path class="stretch-u1" d="M62 118 L71.8 104.1" marker-end="url(#stretch-arrowa)"/>
  <path class="stretch-u1" d="M196 118 L233.6 33.0" marker-end="url(#stretch-arrowa)"/>
  <text class="fig-text" x="77.8" y="100.1" xml:space="preserve">v<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="231.6" y="77.0" xml:space="preserve">5.465</text>
  <path class="fig-line" d="M203.7 122.5 L221.7 140.5"/>
  <text class="fig-note" x="224.7" y="148.5" xml:space="preserve">0.366</text>
</svg>
```
