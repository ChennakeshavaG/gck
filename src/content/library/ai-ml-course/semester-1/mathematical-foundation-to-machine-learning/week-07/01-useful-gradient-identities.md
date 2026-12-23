---
title: "Five useful gradient identities, and why each is true"
date: 2026-12-13
description: "Five matrix-calculus gradients that come up again and again in machine learning, each worked out step by step so you can see why it holds."
---

In earlier posts we built up [partial derivatives and the gradient](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/), [the Jacobian of a vector-valued function](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/07-the-gradient-of-a-vector-valued-function/), and the chain rule in [one](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/04-the-chain-rule/) and [several](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/06-the-chain-rule-with-several-variables/) variables. The next step is backpropagation and automatic differentiation in neural networks. The errors and scores there are written with vectors and matrices: expressions like $\mathbf{x}^\top\mathbf{a}$, $\mathbf{a}^\top X\mathbf{b}$, and $\mathbf{x}^\top B\mathbf{x}$. Each of these is a single number built from many inputs.

Finding every partial derivative from scratch each time is slow. A handful of these expressions come up again and again whenever a machine learning result is derived, so it pays to work each one out once and reuse the answer. This post does that for five of them.

The basic method is the same: write the expression as a sum of terms involving the entries, differentiate by one chosen entry, and then put the results back in the right shape. The later identities also reuse the earlier ones.

Here is the summary table. The rest of the post proves each line.

| Formula | By | Gradient |
|---|---|---|
| $\mathbf{x}^\top\mathbf{a}$ | $\mathbf{x}$ | $\mathbf{a}^\top$ |
| $\mathbf{a}^\top\mathbf{x}$ | $\mathbf{x}$ | $\mathbf{a}^\top$ |
| $\mathbf{a}^\top X\mathbf{b}$ | $X$ | $\mathbf{a}\mathbf{b}^\top$ |
| $\mathbf{x}^\top B\mathbf{x}$ | $\mathbf{x}$ | $\mathbf{x}^\top(B + B^\top)$ |
| $\mathbf{r}^\top W\mathbf{r}$ | $\mathbf{s}$ | $-2\mathbf{r}^\top WA$ |

In the last row, $\mathbf{r}$ is short for $\mathbf{x} - A\mathbf{s}$. The formula is the weighted squared error $(\mathbf{x} - A\mathbf{s})^\top W(\mathbf{x} - A\mathbf{s})$ with $W$ symmetric, and its gradient by $\mathbf{s}$ is $-2(\mathbf{x} - A\mathbf{s})^\top WA$.

## Shapes and conventions

A bold lowercase letter is a [column vector](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/03-what-a-vector-is/) (in handwriting, often marked with a bar: $\bar{x}$). So $\mathbf{x}$ is $n \times 1$. A capital letter is a matrix. The superscript $\top$ is the [transpose](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/).

A few layout rules, set once so they do not have to be repeated for each identity:

The [gradient](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/05-partial-derivatives-and-the-gradient/) of a scalar by a column vector with $n$ entries is a $1 \times n$ row. The gradient of a scalar by an $m \times n$ matrix $X$ is an $m \times n$ matrix, with the entry in row $k$, column $l$ equal to the partial derivative by $x_{kl}$; this matrix case is new in this post. Everything except the named variable is treated as a constant. And all five expressions here are sums of products of the entries, so every partial derivative exists at every point.

Before starting any algebra, it is worth checking the shape of the answer. For example: $\mathbf{a}$ is $m \times 1$, $X$ is $m \times n$, $\mathbf{b}$ is $n \times 1$. What is the shape of $\mathbf{a}^\top X\mathbf{b}$, and what is the shape of its gradient by $X$?

The product is $(1 \times m)(m \times n)(n \times 1) = 1 \times 1$, a single number. The gradient by $X$ must match the shape of $X$: $m \times n$.

```figure
shapes
The five expressions as boxes to scale, with m = 5 and n = 3; the first two share a line. Each expression multiplies out to one number. Its gradient sits beside it: a row when the variable is a vector, the shape of X when it is the matrix X.
```

One warning: some books write the gradient by a vector as a column instead of a row. The numbers are the same, but every answer by a vector would be transposed: $\mathbf{a}$ instead of $\mathbf{a}^\top$, $(B + B^\top)\mathbf{x}$ instead of $\mathbf{x}^\top(B + B^\top)$, and $-2A^\top W(\mathbf{x} - A\mathbf{s})$ instead of $-2(\mathbf{x} - A\mathbf{s})^\top WA$. Check the layout convention before copying a formula from another source.

## Identity 1: the gradient of x transpose a

Let $\mathbf{x}$ and $\mathbf{a}$ both be $n \times 1$, with $\mathbf{a}$ constant. The product $\mathbf{x}^\top\mathbf{a}$ is $(1 \times n)(n \times 1)$, a single number: the [dot product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/).

Start with actual numbers. Let $\mathbf{a} = (2, 5, -1)$. Then

$$
\mathbf{x}^\top\mathbf{a}
= 2x_1 + 5x_2 - x_3
$$

Take the derivative by $x_1$. The terms $5x_2$ and $-x_3$ do not contain $x_1$, so they are constants with derivative zero. The term $2x_1$ gives 2. By $x_2$: only $5x_2$ survives, giving 5. By $x_3$: only $-x_3$ survives, giving $-1$. The gradient is the row $[2,\ 5,\ {-1}]$, which is $\mathbf{a}^\top$.

```figure
one
The three terms of the dot product, with the slope of each one underneath. Together they form the row a transpose.
```

A quick check: set $\mathbf{x} = (3, 1, 4)$. The dot product is $6 + 5 - 4 = 7$. Now move $x_2$ from 1 to 2, keeping the other entries fixed. The new value is $6 + 10 - 4 = 12$, which is up by 5, the second entry of $\mathbf{a}$. This is exact for any size of step, because each term is a constant times a single $x$.

Now the same thing in general. The dot product expands as

$$
\mathbf{x}^\top\mathbf{a}
= x_1a_1 + x_2a_2
  + \cdots + x_na_n
$$

The derivative by $x_k$: only the term $x_ka_k$ contains $x_k$, so the slope is $a_k$. Collect every slope into a row to get $[a_1,\ a_2,\ \ldots,\ a_n] = \mathbf{a}^\top$.

$$
\frac{\partial}{\partial\mathbf{x}}
(\mathbf{x}^\top\mathbf{a})
= \mathbf{a}^\top
$$

A way to remember which vector carries the transpose: $\mathbf{x}$ carries it in the expression, and $\mathbf{a}$ carries it in the answer. The reason is that the gradient must be a row, and $\mathbf{a}$ is a column.

## Identity 2: the gradient of a transpose x

Before reading on, try to answer: what is $\frac{\partial}{\partial\mathbf{x}}(\mathbf{a}^\top\mathbf{x})$?

The answer is the same: $\mathbf{a}^\top$. Writing out $\mathbf{a}^\top\mathbf{x} = a_1x_1 + \cdots + a_nx_n$ gives the same number as $\mathbf{x}^\top\mathbf{a}$ for every $\mathbf{x}$, so the gradient is the same.

This is the several-variable version of $\frac{d}{dx}(2x) = 2$.

It also follows from the [Jacobian identity](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/07-the-gradient-of-a-vector-valued-function/) $\frac{d}{d\mathbf{x}}(A\mathbf{x}) = A$, with $A$ set to the $1 \times n$ row $\mathbf{a}^\top$.

## Identity 3: the gradient of a transpose X b

Here $\mathbf{a}$ is $m \times 1$, $X$ is $m \times n$ with entries $x_{ij}$, and $\mathbf{b}$ is $n \times 1$. Both $\mathbf{a}$ and $\mathbf{b}$ are constant. The variable is the matrix $X$, so there are $mn$ inputs.

Again, numbers first. Let $\mathbf{a} = (2, -1)$ and $\mathbf{b} = (1, 3, 4)$, so $m = 2$ and $n = 3$. Compute $X\mathbf{b}$:

$$
X\mathbf{b} = \begin{bmatrix}
x_{11} + 3x_{12} + 4x_{13} \\
x_{21} + 3x_{22} + 4x_{23}
\end{bmatrix}
$$

Multiply by $\mathbf{a}^\top$ on the left:

$$
\begin{aligned}
&\mathbf{a}^\top X\mathbf{b} \\
&= 2(x_{11} + 3x_{12} + 4x_{13}) \\
&\quad - (x_{21} + 3x_{22} + 4x_{23})
\end{aligned}
$$

What is the slope by $x_{12}$? The entry $x_{12}$ sits in row 1, so $\mathbf{a}$ multiplies it by $a_1 = 2$. It sits in column 2, so $\mathbf{b}$ multiplies it by $b_2 = 3$. The slope is $2 \times 3 = 6$.

The same logic gives all six slopes, laid out in the shape of $X$:

$$
\begin{bmatrix}
2 & 6 & 8 \\
-1 & -3 & -4
\end{bmatrix}
$$

```figure
entry
The vectors a and b label the sides of a grid. Moving one entry of X, its slope is the product of the matching entries of a and b. Every entry filled in gives the full gradient.
```

A check with numbers: set

$$
X = \begin{bmatrix}
1 & 0 & 2 \\
0 & 1 & 1
\end{bmatrix}
$$

Then $X\mathbf{b} = (9, 7)$ and $\mathbf{a}^\top X\mathbf{b} = 18 - 7 = 11$. Now move $x_{12}$ from 0 to 1. The new $X\mathbf{b} = (12, 7)$ and the new value is $24 - 7 = 17$, up by 6.

### The general proof

Build up the double sum. The $i$-th entry of $X\mathbf{b}$ is $(X\mathbf{b})_i = \sum_{j=1}^{n} x_{ij}b_j$, and $\mathbf{a}^\top(X\mathbf{b}) = \sum_{i=1}^{m} a_i(X\mathbf{b})_i$. Putting these together:

$$
\mathbf{a}^\top X\mathbf{b}
= \sum_{i=1}^{m}\sum_{j=1}^{n}
  a_i\, x_{ij}\, b_j
$$

There is one term for each entry of $X$. Take the derivative by one chosen entry $x_{kl}$ (new letters $k$, $l$, because $i$ and $j$ already run through the sums). Every other $x_{ij}$ is a constant with derivative zero. Only the term with $i = k$, $j = l$ survives, and its slope is $a_k b_l$.

$$
\frac{\partial}{\partial x_{kl}}
(\mathbf{a}^\top X\mathbf{b})
= a_k b_l
$$

Lay these out in an $m \times n$ grid:

$$
\begin{bmatrix}
a_1 b_1 & \cdots & a_1 b_n \\
\vdots & & \vdots \\
a_m b_1 & \cdots & a_m b_n
\end{bmatrix}
$$

Each row repeats one $a_i$ times every $b_j$. This is a column times a row:

$$
\begin{bmatrix} a_1 \\ \vdots \\ a_m \end{bmatrix}
\begin{bmatrix} b_1 & \cdots & b_n \end{bmatrix}
= \mathbf{a}\mathbf{b}^\top
$$

The product $(m \times 1)(1 \times n)$ gives an $m \times n$ matrix, as expected. This is called the **outer product**: a column times a row, producing a matrix.

$$
\frac{\partial}{\partial X}
(\mathbf{a}^\top X\mathbf{b})
= \mathbf{a}\mathbf{b}^\top
$$

Be careful: this is $\mathbf{a}\mathbf{b}^\top$, not $\mathbf{a}^\top\mathbf{b}$. The dot product $\mathbf{a}^\top\mathbf{b}$ is a single number and only exists when $m = n$.

The two constant vectors may also be the same one. When $X$ is square, setting $\mathbf{b} = \mathbf{a}$ shows that the gradient of $\mathbf{a}^\top X\mathbf{a}$ by $X$ is $\mathbf{a}\mathbf{a}^\top$.

This identity appears directly in neural networks. The gradient of a network's loss by a weight matrix has this form: a column of errors times a row of [input activations](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/).

The result holds when the entries of $X$ can each move independently. If the entries are tied together, the slopes must be combined. For example, if $X$ is kept symmetric and $2 \times 2$, so that $x_{12} = x_{21} = t$, then the slope by $t$ adds the contributions from both positions. With $\mathbf{a} = (2, -1)$ and $\mathbf{b} = (1, 3)$: the slope from position $(1,2)$ is 6 and from $(2,1)$ is $-1$, so the slope by $t$ is $6 + (-1) = 5$.

## Identity 4: the gradient of x transpose B x

Here $\mathbf{x}$ is $n \times 1$ and $B$ is a constant $n \times n$ matrix. The product $(1 \times n)(n \times n)(n \times 1)$ is a single number. $B$ must be square because $\mathbf{x}$ appears on both sides. This is called a [quadratic form](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/): every term has two entries of $\mathbf{x}$ multiplied together.

Numbers first. Let $B = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$. Then

$$
\begin{aligned}
\mathbf{x}^\top B\mathbf{x}
&= x_1^2 + 2x_1x_2 \\
&\quad + 3x_2x_1 + 4x_2^2 \\
&= x_1^2 + 5x_1x_2 + 4x_2^2
\end{aligned}
$$

The partial derivative by $x_1$ is $2x_1 + 5x_2$. By $x_2$ it is $5x_1 + 8x_2$. At $\mathbf{x} = (1, 2)$: the value is $1 + 10 + 16 = 27$ and the gradient is $[12,\ 21]$.

### Using the product rule on two copies

The key idea is that $\mathbf{x}$ appears twice in $\mathbf{x}^\top B\mathbf{x}$. This calls for the [product rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/01-the-derivative-and-its-rules/): let one copy move while holding the other fixed, then add the two results.

**Left copy moves, right copy held.** The right factor $B\mathbf{x}$ is treated as a constant column. This is $\mathbf{x}^\top$ times a constant, which is Identity 1 with $\mathbf{a} = B\mathbf{x}$. The gradient is $(B\mathbf{x})^\top$.

**Right copy moves, left copy held.** The left factor $\mathbf{x}^\top B$ is treated as a constant row. This is a constant row times $\mathbf{x}$, which is Identity 2 with $\mathbf{a}^\top = \mathbf{x}^\top B$. The gradient is $\mathbf{x}^\top B$.

Adding is valid because $\mathbf{x}$ reaches the result along [two paths, and paths add](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/06-the-chain-rule-with-several-variables/).

Now simplify the sum. The [transpose of a product reverses the order](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/), so $(B\mathbf{x})^\top = \mathbf{x}^\top B^\top$. The sum becomes

$$
\begin{aligned}
&\mathbf{x}^\top B^\top
  + \mathbf{x}^\top B \\
&= \mathbf{x}^\top(B + B^\top)
\end{aligned}
$$

$$
\frac{\partial}{\partial\mathbf{x}}
(\mathbf{x}^\top B\mathbf{x})
= \mathbf{x}^\top(B + B^\top)
$$

Check with numbers at $\mathbf{x} = (1, 2)$. The left-copy gradient is $(B\mathbf{x})^\top = (5, 11)^\top = [5,\ 11]$. The right-copy gradient is $\mathbf{x}^\top B = [7,\ 10]$. Their sum is $[12,\ 21]$.

Alternatively, $B + B^\top = \begin{bmatrix} 2 & 5 \\ 5 & 8 \end{bmatrix}$, so

$$
\begin{aligned}
&\mathbf{x}^\top(B + B^\top) \\
&= [1 \cdot 2 + 2 \cdot 5,\ 1 \cdot 5 + 2 \cdot 8] \\
&= [12,\ 21]
\end{aligned}
$$

This matches the partial derivatives above.

```figure
copies
The gradient from the left copy of x, the gradient from the right copy, and their sum, for the example B and x.
```

A nudge check confirms: move $x_1$ up by $0.01$ to get $27.1201$, a rise of $12.01$ per unit. Move $x_2$ up by $0.01$ to get $27.2104$, a rise of $21.04$ per unit. Both are close to 12 and 21.

### The same result by components

For completeness, here is the direct component proof. The quadratic form expands as $\mathbf{x}^\top B\mathbf{x} = \sum_{i}\sum_{j} x_i B_{ij} x_j$. The entry $x_k$ appears in the terms where $i = k$ (as the left factor) and in the terms where $j = k$ (as the right factor). The term $i = j = k$ is $B_{kk}x_k^2$, with slope $2B_{kk}x_k$: one $B_{kk}x_k$ for each group. So

$$
\begin{aligned}
&\frac{\partial}{\partial x_k}
  (\mathbf{x}^\top B\mathbf{x}) \\
&= \sum_{j} B_{kj}x_j
  + \sum_{i} x_i B_{ik}
\end{aligned}
$$

The first sum is entry $k$ of $B\mathbf{x}$. The second is entry $k$ of $\mathbf{x}^\top B$. These are the same two rows as before.

### When B is symmetric

When $B$ is [symmetric](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/), $B^\top = B$, so $B + B^\top = 2B$ and the gradient simplifies to $2\mathbf{x}^\top B$. This echoes the one-variable rule $\frac{d}{dx}(bx^2) = 2bx$.

The shortcut $2\mathbf{x}^\top B$ is correct at every $\mathbf{x}$ only when $B$ is symmetric. For the $B$ above it gives $[14,\ 20]$, which is wrong; the right answer is $[12,\ 21]$.

A special case: $B = I$. Then $\mathbf{x}^\top\mathbf{x}$ is the sum of squares, and its gradient is $2\mathbf{x}^\top$.

One more thing: the value $\mathbf{x}^\top B\mathbf{x}$ does not change when $B$ is replaced by the symmetric matrix $\frac{1}{2}(B + B^\top)$. For the example above that is $\begin{bmatrix} 1 & 2.5 \\ 2.5 & 4 \end{bmatrix}$, and it still gives 27 and $[12,\ 21]$. The reason is that only $B_{12} + B_{21}$ matters for the coefficient of $x_1 x_2$.

## Identity 5: the gradient of the weighted squared error

The expression is

$$
(\mathbf{x} - A\mathbf{s})^\top
W(\mathbf{x} - A\mathbf{s})
$$

and the variable is $\mathbf{s}$.

The shapes: $\mathbf{x}$ is $m \times 1$, $A$ is $m \times n$, $\mathbf{s}$ is $n \times 1$, and $W$ is $m \times m$ and symmetric. Everything except $\mathbf{s}$ is constant.

The meaning: $A\mathbf{s}$ is a prediction of $\mathbf{x}$, and $\mathbf{x} - A\mathbf{s}$ is the error. The matrix $W$ weighs the errors. When $W = I$ this is the sum of squared errors.

Give the error a short name: $\mathbf{r} = \mathbf{x} - A\mathbf{s}$, an $m \times 1$ column. The expression becomes $\mathbf{r}^\top W\mathbf{r}$, a quadratic form in $\mathbf{r}$.

### Applying the chain rule

The variable $\mathbf{s}$ changes $\mathbf{r}$, and $\mathbf{r}$ changes the number. This is the [chain rule](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/04-the-chain-rule/). In one variable, if $x$ depends on $y$ and $y$ on $t$, then $\frac{dx}{dt} = \frac{dx}{dy}\frac{dy}{dt}$. With vectors, the gradient by $\mathbf{s}$ equals the [gradient by $\mathbf{r}$ times the Jacobian of $\mathbf{r}$ by $\mathbf{s}$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/07-the-gradient-of-a-vector-valued-function/), in that order.

**Step 1: the Jacobian of r by s.** Since $\mathbf{x}$ does not depend on $\mathbf{s}$, its contribution is zero. The term $A\mathbf{s}$ has [Jacobian $A$](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-06/07-the-gradient-of-a-vector-valued-function/). So the Jacobian of $\mathbf{r}$ by $\mathbf{s}$ is $-A$, an $m \times n$ matrix.

**Step 2: the gradient of r transpose W r by r.** This is Identity 4 with $\mathbf{r}$ in place of $\mathbf{x}$ and $W$ in place of $B$:

$$
\mathbf{r}^\top(W + W^\top)
$$

What does symmetric mean here? It means $W^\top = W$: the matrix is a [mirror image across its main diagonal](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/). So $W + W^\top = 2W$, and the gradient by $\mathbf{r}$ is $2\mathbf{r}^\top W$.

**Multiply the two pieces.** The chain rule gives

$$
2\mathbf{r}^\top W \cdot (-A)
= -2\mathbf{r}^\top WA
$$

Substituting $\mathbf{r}$ back in:

$$
\begin{aligned}
&\frac{\partial}{\partial\mathbf{s}}
(\mathbf{x} - A\mathbf{s})^\top \\
&\quad W(\mathbf{x} - A\mathbf{s}) \\
&= -2(\mathbf{x} - A\mathbf{s})^\top WA
\end{aligned}
$$

This holds when $W$ is symmetric. If $W$ is not symmetric, the answer is $-(\mathbf{x} - A\mathbf{s})^\top(W + W^\top)A$.

The shape confirms: $(1 \times m)(m \times m)(m \times n) = 1 \times n$, one entry for each entry of $\mathbf{s}$.

When $W = I$ the weight matrix drops out, leaving $-2(\mathbf{x} - A\mathbf{s})^\top A$.

### A worked example

Let $m = 3$, $n = 2$, with

$$
A = \begin{bmatrix}
1 & 0 \\ 1 & 1 \\ 0 & 2
\end{bmatrix}
$$

and $\mathbf{x} = (3, 2, 1)$, $\mathbf{s} = (1, 1)$, and

$$
W = \begin{bmatrix}
2 & 1 & 0 \\
1 & 1 & 0 \\
0 & 0 & 3
\end{bmatrix}
$$

Then $A\mathbf{s} = (1, 2, 2)$ and $\mathbf{r} = (2, 0, -1)$. The row $\mathbf{r}^\top W = [4,\ 2,\ {-3}]$, and the value $\mathbf{r}^\top W\mathbf{r} = 8 + 0 + 3 = 11$.

The gradient is $2\mathbf{r}^\top W \cdot (-A)$. First, $2\mathbf{r}^\top W = [8,\ 4,\ {-6}]$. Then multiply by $-A$:

$$
\begin{aligned}
&[8,\ 4,\ {-6}] \cdot (-A) \\
&= [{-8-4+0},\ {0-4+12}] \\
&= [-12,\ 8]
\end{aligned}
$$

```figure
chain
The chain from s to r to the number, with the Jacobian and gradient of each step, then the row-times-matrix product that gives the final gradient.
```

Reading the answer: increasing $s_1$ a little lowers the error, while increasing $s_2$ a little raises it. A nudge check: $s_1$ up by 0.01 gives a change of about $-11.95$ per unit; $s_2$ up by 0.01 gives about $8.13$ per unit. Both are close to $-12$ and $8$.

This gradient is used directly in weighted least squares, where the goal is to find the $\mathbf{s}$ that minimizes the weighted error. [Gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) steps against this gradient to move towards that minimum.

Setting the gradient to zero and solving gives $A^\top WA\mathbf{s} = A^\top W\mathbf{x}$. This has a unique solution for $\mathbf{s}$ when $W$ is [symmetric positive definite](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/) and the columns of $A$ are linearly independent, and that $\mathbf{s}$ is the one with the smallest weighted error.

## Symbols

| Symbol | Meaning |
|---|---|
| $\mathbf{x}, \mathbf{a}, \mathbf{b}, \mathbf{s}, \mathbf{r}$ | Column vectors |
| $X, A, B, W$ | Matrices |
| $x_k$ | Entry $k$ of $\mathbf{x}$ |
| $x_{kl}$ | Entry in row $k$, column $l$ of $X$ |
| $B_{ij}$ | Entry in row $i$, column $j$ of $B$ |
| $\frac{\partial}{\partial\mathbf{x}}$ | Gradient by $\mathbf{x}$, a row |
| $\frac{\partial}{\partial X}$ | Gradient by $X$, same shape as $X$ |
| $\top$ | Transpose |
| $I$ | Identity matrix |

Note that $X$ (a matrix) and $\mathbf{x}$ (a column vector) are different objects.

## What to remember

The five identities in the summary table at the top. The gradient by a vector is a row; by a matrix, it matches the matrix's shape. When $\mathbf{x}$ appears twice, let each copy move in turn and add the results. The shortcut $2\mathbf{x}^\top B$ requires $B$ to be symmetric.

## Test yourself

1. $\mathbf{a} = (4, 0, -3)$. What is the gradient of $\mathbf{a}^\top\mathbf{x}$ by $\mathbf{x}$? What is it at $\mathbf{x} = (1,1,1)$ and at $(9,0,2)$?

2. $\mathbf{a} = (1, 0, -2)$ and $\mathbf{b} = (5, 3)$. What is the shape of $X$ in $\mathbf{a}^\top X\mathbf{b}$? What is the gradient by $X$? What is the slope by $x_{31}$?

3. $B = \begin{bmatrix} 0 & 4 \\ 0 & 0 \end{bmatrix}$ and $\mathbf{x} = (3, 1)$. What is the gradient of $\mathbf{x}^\top B\mathbf{x}$? Does $2\mathbf{x}^\top B$ give the same answer?

4. $B = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$ and $\mathbf{x} = (1, -1)$. Find the gradient the shortest way you can.

5. Which identity fits, and what is the shape of the answer? (a) $\mathbf{u}^\top M\mathbf{v}$ by the $4 \times 6$ matrix $M$. (b) $\mathbf{v}^\top M\mathbf{v}$ by $\mathbf{v}$, with 6 entries and $M$ a constant $6 \times 6$ matrix. (c) $\mathbf{u}^\top M\mathbf{v}$ by $\mathbf{v}$, with $\mathbf{u}$ and $M$ constant and sizes as in (a).

6. A page gives this for every symmetric $W$:

   $$
   \begin{aligned}
   &\frac{\partial}{\partial\mathbf{s}}(\mathbf{x} - A\mathbf{s})^\top \\
   &\quad W(\mathbf{x} - A\mathbf{s}) \\
   &= -2(\mathbf{x} - A\mathbf{s})^\top A
   \end{aligned}
   $$

   What is missing, and which $W$ makes it correct as written?

7. From memory: draw the $2 \times 3$ grid for $\mathbf{a}\mathbf{b}^\top$ with $\mathbf{a}$ down the side and $\mathbf{b}^\top$ along the top. Fill in the entry in row 2, column 3.

> **Answers.**
>
> 1. $[4,\ 0,\ {-3}]$ at both points. The gradient is $\mathbf{a}^\top$, which has no $\mathbf{x}$ left in it.
>
> 2. $X$ is $3 \times 2$. The gradient is $\mathbf{a}\mathbf{b}^\top = \begin{bmatrix} 5 & 3 \\ 0 & 0 \\ -10 & -6 \end{bmatrix}$. The slope by $x_{31}$ is $-10$.
>
> 3. The expression $\mathbf{x}^\top B\mathbf{x} = 4x_1x_2$ has slopes $4x_2$ and $4x_1$, giving $[4,\ 12]$. No: $2\mathbf{x}^\top B = [0,\ 24]$, which is wrong because $B$ is not symmetric.
>
> 4. $B$ is symmetric, so the gradient is $2\mathbf{x}^\top B = [2,\ {-4}]$.
>
> 5. (a) Identity 3: $\mathbf{u}\mathbf{v}^\top$, $4 \times 6$. (b) Identity 4: $\mathbf{v}^\top(M + M^\top)$, $1 \times 6$. (c) The constant row $\mathbf{u}^\top M$ times $\mathbf{v}$, Identity 2: $\mathbf{u}^\top M$, $1 \times 6$.
>
> 6. $W$ is missing between the row and $A$. The formula as written is correct when $W = I$.
>
> 7. The entry in row 2, column 3 is $a_2 b_3$.

## Figures

```html figure=one
<svg viewBox="0 0 300 168" role="img" aria-label="The sum 2 x1 + 5 x2 − 1 x3. The derivative by x1 is 2, by x2 is 5, by x3 is −1. Side by side they form the row 2, 5, −1, which is a transposed.">
  <style>.one-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <defs><marker id="one-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <rect class="fig-box" x="52.0" y="30.0" width="56.0" height="30.0"/>
  <rect class="fig-box" x="52.0" y="106.0" width="56.0" height="30.0"/>
  <rect class="fig-box" x="216.0" y="30.0" width="56.0" height="30.0"/>
  <rect class="fig-box" x="216.0" y="106.0" width="56.0" height="30.0"/>
  <rect class="one-hot" x="134.0" y="30.0" width="56.0" height="30.0"/>
  <rect class="one-hot" x="134.0" y="106.0" width="56.0" height="30.0"/>
  <text class="fig-text" x="12.0" y="18.0" xml:space="preserve">x<tspan dy="-4">T</tspan><tspan dy="4">a, one term per entry</tspan></text>
  <text class="fig-text" x="70.1" y="49.0" xml:space="preserve">2x<tspan dy="4">1</tspan></text>
  <path class="fig-line" d="M80.0 64.0 L80.0 102.0" marker-end="url(#one-tip)"/>
  <text class="fig-text" x="76.7" y="125.0" xml:space="preserve">2</text>
  <text class="fig-note" x="86.0" y="87.0" xml:space="preserve">by x<tspan dy="4">1</tspan></text>
  <text class="fig-text" x="152.1" y="49.0" xml:space="preserve">5x<tspan dy="4">2</tspan></text>
  <path class="fig-line" d="M162.0 64.0 L162.0 102.0" marker-end="url(#one-tip)"/>
  <text class="fig-text" x="158.7" y="125.0" xml:space="preserve">5</text>
  <text class="fig-note" x="117.7" y="49.0" xml:space="preserve">+</text>
  <text class="fig-note" x="168.0" y="87.0" xml:space="preserve">by x<tspan dy="4">2</tspan></text>
  <text class="fig-text" x="230.8" y="49.0" xml:space="preserve">−1x<tspan dy="4">3</tspan></text>
  <path class="fig-line" d="M244.0 64.0 L244.0 102.0" marker-end="url(#one-tip)"/>
  <text class="fig-text" x="237.4" y="125.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="199.7" y="49.0" xml:space="preserve">+</text>
  <text class="fig-note" x="250.0" y="87.0" xml:space="preserve">by x<tspan dy="4">3</tspan></text>
  <text class="fig-text" x="12.0" y="156.0" xml:space="preserve">the gradient: the row a<tspan dy="-4">T</tspan></text>
</svg>
```

```html figure=shapes
<svg viewBox="0 0 300 324" role="img" aria-label="Four expressions drawn as boxes to scale, each a row, then matrices, then a column, so each is one number. The gradients by x in the first and third, and by s in the last, are rows of n entries. The gradient by the matrix X in the second is m by n, the shape of X.">
  <style>.shapes-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <rect class="fig-box" x="12.0" y="61.0" width="27.0" height="9.0"/>
  <rect class="fig-box" x="47.0" y="52.0" width="9.0" height="27.0"/>
  <rect class="fig-box" x="12.0" y="137.0" width="45.0" height="9.0"/>
  <rect class="fig-box" x="65.0" y="119.0" width="27.0" height="45.0"/>
  <rect class="fig-box" x="100.0" y="128.0" width="9.0" height="27.0"/>
  <rect class="fig-box" x="12.0" y="213.0" width="27.0" height="9.0"/>
  <rect class="fig-box" x="47.0" y="204.0" width="27.0" height="27.0"/>
  <rect class="fig-box" x="82.0" y="204.0" width="9.0" height="27.0"/>
  <rect class="fig-box" x="12.0" y="289.0" width="45.0" height="9.0"/>
  <rect class="fig-box" x="65.0" y="271.0" width="45.0" height="45.0"/>
  <rect class="fig-box" x="118.0" y="271.0" width="9.0" height="45.0"/>
  <rect class="shapes-hot" x="196.0" y="61.0" width="27.0" height="9.0"/>
  <rect class="shapes-hot" x="196.0" y="119.0" width="27.0" height="45.0"/>
  <rect class="shapes-hot" x="196.0" y="213.0" width="27.0" height="9.0"/>
  <rect class="shapes-hot" x="196.0" y="289.0" width="27.0" height="9.0"/>
  <text class="fig-note" x="12.0" y="18.0" xml:space="preserve">expression</text>
  <text class="fig-note" x="196.0" y="18.0" xml:space="preserve">its gradient</text>
  <text class="fig-text" x="12.0" y="42.0" xml:space="preserve">x<tspan dy="-4">T</tspan><tspan dy="4">a  or  a</tspan><tspan dy="-4">T</tspan><tspan dy="4">x</tspan></text>
  <text class="fig-text" x="236.0" y="69.5" xml:space="preserve">1 × n</text>
  <text class="fig-text" x="12.0" y="109.0" xml:space="preserve">a<tspan dy="-4">T</tspan><tspan dy="4">Xb</tspan></text>
  <text class="fig-text" x="236.0" y="145.5" xml:space="preserve">m × n</text>
  <text class="fig-text" x="12.0" y="194.0" xml:space="preserve">x<tspan dy="-4">T</tspan><tspan dy="4">Bx</tspan></text>
  <text class="fig-text" x="236.0" y="221.5" xml:space="preserve">1 × n</text>
  <text class="fig-text" x="12.0" y="261.0" xml:space="preserve">(x − As)<tspan dy="-4">T</tspan><tspan dy="4">W(x − As)</tspan></text>
  <text class="fig-text" x="236.0" y="297.5" xml:space="preserve">1 × n</text>
</svg>
```

```html figure=entry
<svg viewBox="0 0 300 380" role="img" aria-label="Three panels with a = 2, −1 down the left side and b = 1, 3, 4 along the top. Panel 1: the entry x12 of X is marked. Panel 2: its slope, 2 times 3 = 6, in the same position. Panel 3: all six products, rows 2, 6, 8 and −1, −3, −4.">
  <style>.entry-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <rect class="fig-box" x="62.0" y="60.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="158.0" y="60.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="62.0" y="88.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="110.0" y="88.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="158.0" y="88.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="62.0" y="186.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="158.0" y="186.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="62.0" y="214.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="110.0" y="214.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="158.0" y="214.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="62.0" y="312.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="158.0" y="312.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="62.0" y="340.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="110.0" y="340.0" width="48.0" height="28.0"/>
  <rect class="fig-box" x="158.0" y="340.0" width="48.0" height="28.0"/>
  <rect class="entry-hot" x="110.0" y="60.0" width="48.0" height="28.0"/>
  <rect class="entry-hot" x="110.0" y="186.0" width="48.0" height="28.0"/>
  <rect class="entry-hot" x="110.0" y="312.0" width="48.0" height="28.0"/>
  <text class="fig-text" x="12.0" y="18.0" xml:space="preserve">1  move one entry of X</text>
  <text class="fig-note" x="82.7" y="52.0" xml:space="preserve">1</text>
  <text class="fig-text" x="130.7" y="52.0" xml:space="preserve">3</text>
  <text class="fig-note" x="178.7" y="52.0" xml:space="preserve">4</text>
  <text class="fig-text" x="45.4" y="78.0" xml:space="preserve">2</text>
  <text class="fig-note" x="38.8" y="106.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="218.0" y="52.0" xml:space="preserve">b<tspan dy="-4">T</tspan></text>
  <text class="fig-note" x="45.4" y="52.0" xml:space="preserve">a</text>
  <text class="fig-text" x="76.1" y="78.0" xml:space="preserve">x<tspan dy="4">1</tspan>1</text>
  <text class="fig-text" x="124.1" y="78.0" xml:space="preserve">x<tspan dy="4">1</tspan>2</text>
  <text class="fig-text" x="172.1" y="78.0" xml:space="preserve">x<tspan dy="4">1</tspan>3</text>
  <text class="fig-text" x="76.1" y="106.0" xml:space="preserve">x<tspan dy="4">2</tspan>1</text>
  <text class="fig-text" x="124.1" y="106.0" xml:space="preserve">x<tspan dy="4">2</tspan>2</text>
  <text class="fig-text" x="172.1" y="106.0" xml:space="preserve">x<tspan dy="4">2</tspan>3</text>
  <text class="fig-text" x="12.0" y="144.0" xml:space="preserve">2  its slope is 2 × 3</text>
  <text class="fig-note" x="82.7" y="178.0" xml:space="preserve">1</text>
  <text class="fig-text" x="130.7" y="178.0" xml:space="preserve">3</text>
  <text class="fig-note" x="178.7" y="178.0" xml:space="preserve">4</text>
  <text class="fig-text" x="45.4" y="204.0" xml:space="preserve">2</text>
  <text class="fig-note" x="38.8" y="232.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="218.0" y="178.0" xml:space="preserve">b<tspan dy="-4">T</tspan></text>
  <text class="fig-note" x="45.4" y="178.0" xml:space="preserve">a</text>
  <text class="fig-text" x="130.7" y="204.0" xml:space="preserve">6</text>
  <text class="fig-text" x="12.0" y="270.0" xml:space="preserve">3  every entry the same way</text>
  <text class="fig-text" x="82.7" y="304.0" xml:space="preserve">1</text>
  <text class="fig-text" x="130.7" y="304.0" xml:space="preserve">3</text>
  <text class="fig-text" x="178.7" y="304.0" xml:space="preserve">4</text>
  <text class="fig-text" x="45.4" y="330.0" xml:space="preserve">2</text>
  <text class="fig-text" x="38.8" y="358.0" xml:space="preserve">−1</text>
  <text class="fig-note" x="218.0" y="304.0" xml:space="preserve">b<tspan dy="-4">T</tspan></text>
  <text class="fig-note" x="45.4" y="304.0" xml:space="preserve">a</text>
  <text class="fig-text" x="82.7" y="330.0" xml:space="preserve">2</text>
  <text class="fig-text" x="130.7" y="330.0" xml:space="preserve">6</text>
  <text class="fig-text" x="178.7" y="330.0" xml:space="preserve">8</text>
  <text class="fig-text" x="79.4" y="358.0" xml:space="preserve">−1</text>
  <text class="fig-text" x="127.4" y="358.0" xml:space="preserve">−3</text>
  <text class="fig-text" x="175.4" y="358.0" xml:space="preserve">−4</text>
</svg>
```

```html figure=copies
<svg viewBox="0 0 300 212" role="img" aria-label="With B = 1, 2, 3, 4 and x = 1, 2. Only the left copy of x moves: the row 5, 11. Only the right copy moves: the row 7, 10. Their sum is the gradient: 12, 21.">
  <style>.copies-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <rect class="fig-box" x="130.0" y="30.0" width="40.0" height="28.0"/>
  <rect class="fig-box" x="170.0" y="30.0" width="40.0" height="28.0"/>
  <rect class="fig-box" x="130.0" y="102.0" width="40.0" height="28.0"/>
  <rect class="fig-box" x="170.0" y="102.0" width="40.0" height="28.0"/>
  <rect class="copies-hot" x="130.0" y="174.0" width="40.0" height="28.0"/>
  <rect class="copies-hot" x="170.0" y="174.0" width="40.0" height="28.0"/>
  <text class="fig-text" x="12.0" y="18.0" xml:space="preserve">1  only the left x moves</text>
  <text class="fig-note" x="83.0" y="48.0" xml:space="preserve">(Bx)<tspan dy="-4">T</tspan></text>
  <text class="fig-text" x="146.7" y="48.0" xml:space="preserve">5</text>
  <text class="fig-text" x="183.4" y="48.0" xml:space="preserve">11</text>
  <text class="fig-text" x="12.0" y="90.0" xml:space="preserve">2  only the right x moves</text>
  <text class="fig-note" x="96.2" y="120.0" xml:space="preserve">x<tspan dy="-4">T</tspan><tspan dy="4">B</tspan></text>
  <text class="fig-text" x="146.7" y="120.0" xml:space="preserve">7</text>
  <text class="fig-text" x="183.4" y="120.0" xml:space="preserve">10</text>
  <text class="fig-text" x="12.0" y="162.0" xml:space="preserve">3  add the two rows</text>
  <text class="fig-note" x="50.0" y="192.0" xml:space="preserve">x<tspan dy="-4">T</tspan><tspan dy="4">(B + B</tspan><tspan dy="-4">T</tspan><tspan dy="4">)</tspan></text>
  <text class="fig-text" x="143.4" y="192.0" xml:space="preserve">12</text>
  <text class="fig-text" x="183.4" y="192.0" xml:space="preserve">21</text>
</svg>
```

```html figure=chain
<svg viewBox="0 0 300 268" role="img" aria-label="s gives r = x − A s, and r gives the number r transposed W r. The slopes along the two steps are −A and 2 r transposed W. With numbers: the row 8, 4, −6 times the 3 by 2 matrix −A gives the row −12, 8.">
  <style>.chain-hot { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <defs><marker id="chain-tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path class="fig-arrowhead" d="M0 0 L6 3 L0 6 Z"/></marker></defs>
  <rect class="fig-box" x="12.0" y="30.0" width="64.0" height="30.0"/>
  <rect class="fig-box" x="118.0" y="30.0" width="64.0" height="30.0"/>
  <rect class="fig-box" x="224.0" y="30.0" width="64.0" height="30.0"/>
  <rect class="fig-box" x="12.0" y="144.0" width="34.0" height="26.0"/>
  <rect class="fig-box" x="46.0" y="144.0" width="34.0" height="26.0"/>
  <rect class="fig-box" x="80.0" y="144.0" width="34.0" height="26.0"/>
  <rect class="fig-box" x="156.0" y="118.0" width="34.0" height="26.0"/>
  <rect class="fig-box" x="190.0" y="118.0" width="34.0" height="26.0"/>
  <rect class="fig-box" x="156.0" y="144.0" width="34.0" height="26.0"/>
  <rect class="fig-box" x="190.0" y="144.0" width="34.0" height="26.0"/>
  <rect class="fig-box" x="156.0" y="170.0" width="34.0" height="26.0"/>
  <rect class="fig-box" x="190.0" y="170.0" width="34.0" height="26.0"/>
  <rect class="chain-hot" x="156.0" y="232.0" width="34.0" height="26.0"/>
  <rect class="chain-hot" x="190.0" y="232.0" width="34.0" height="26.0"/>
  <text class="fig-text" x="40.7" y="49.0" xml:space="preserve">s</text>
  <text class="fig-text" x="146.7" y="49.0" xml:space="preserve">r</text>
  <text class="fig-text" x="242.8" y="49.0" xml:space="preserve">r<tspan dy="-4">T</tspan><tspan dy="4">Wr</tspan></text>
  <path class="fig-line" d="M80.0 45.0 L114.0 45.0" marker-end="url(#chain-tip)"/>
  <path class="fig-line" d="M186.0 45.0 L220.0 45.0" marker-end="url(#chain-tip)"/>
  <text class="fig-note" x="117.0" y="18.0" xml:space="preserve">r = x − As</text>
  <text class="fig-note" x="223.0" y="18.0" xml:space="preserve">one number</text>
  <text class="fig-text" x="90.4" y="80.0" xml:space="preserve">−A</text>
  <text class="fig-text" x="189.8" y="80.0" xml:space="preserve">2r<tspan dy="-4">T</tspan><tspan dy="4">W</tspan></text>
  <text class="fig-note" x="12.0" y="108.0" xml:space="preserve">2r<tspan dy="-4">T</tspan><tspan dy="4">W</tspan></text>
  <text class="fig-note" x="156.0" y="108.0" xml:space="preserve">−A</text>
  <text class="fig-text" x="25.7" y="161.0" xml:space="preserve">8</text>
  <text class="fig-text" x="59.7" y="161.0" xml:space="preserve">4</text>
  <text class="fig-text" x="90.4" y="161.0" xml:space="preserve">−6</text>
  <text class="fig-note" x="131.7" y="161.0" xml:space="preserve">×</text>
  <text class="fig-text" x="166.4" y="135.0" xml:space="preserve">−1</text>
  <text class="fig-text" x="203.7" y="135.0" xml:space="preserve">0</text>
  <text class="fig-text" x="166.4" y="161.0" xml:space="preserve">−1</text>
  <text class="fig-text" x="200.4" y="161.0" xml:space="preserve">−1</text>
  <text class="fig-text" x="169.7" y="187.0" xml:space="preserve">0</text>
  <text class="fig-text" x="200.4" y="187.0" xml:space="preserve">−2</text>
  <text class="fig-note" x="46.5" y="186.0" xml:space="preserve">1 × m</text>
  <text class="fig-note" x="173.5" y="212.0" xml:space="preserve">m × n</text>
  <text class="fig-note" x="12.0" y="249.0" xml:space="preserve">= −2r<tspan dy="-4">T</tspan><tspan dy="4">WA</tspan></text>
  <text class="fig-text" x="163.1" y="249.0" xml:space="preserve">−12</text>
  <text class="fig-text" x="203.7" y="249.0" xml:space="preserve">8</text>
  <text class="fig-text" x="236.0" y="249.0" xml:space="preserve">1 × n</text>
</svg>
```
