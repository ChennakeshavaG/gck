---
title: "All examples at once: the design matrix and the gradient in matrix form"
date: 2026-11-15
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "How matrices turn a loop over training examples into one product for predictions and one for the gradient."
---

A single prediction is a [dot product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/): multiply each input by its weight and add up. We wrote that as $\hat{y} = w^T x$, with a [constant 1 as the first input so the bias becomes $w_0$](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/). And we found the [slope of the loss for one example](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/): $\partial L_i / \partial w_j = -e_i \, x_j^{(i)}$, one slope per weight.

Training uses many examples. The cost $J$ is the average loss over all of them, and the gradient needs every example's error and inputs. With matrices, the predictions for all $N$ examples come from one product, and the slopes for all the weights come from a second product. This is how books, libraries, and the rest of this subject write a neuron and its training.

## Why matrices

One prediction is a dot product $\hat{y} = w^T x$, with a constant 1 as the first input. With $N$ examples, you could loop over them and compute one dot product per row. Or you could do a single matrix product that computes every row at once.

```java
// one row at a time: N dot products
for (int i = 0; i < N; i++) {
    yHat[i] = dot(w, X[i]);
}
// every row at once, with a matrix library
yHat = X.times(w);
```

Both give the same numbers (up to rounding in the last digits). The second version is **vectorised**: the loop runs inside compiled library code, which works on many numbers at a time. A graphics card runs such a product on thousands of cores at once, which is the main reason deep learning is trained on graphics cards.

If you work with databases, the difference is like a cursor updating one record at a time, against one set-based `UPDATE` over the whole table, run in bulk by the database.

## The design matrix

Start with a small data set: two features and a target.

| Row | $x_1$ | $x_2$ | $y$ |
| --- | --- | --- | --- |
| 1 | 2 | 3 | $-1$ |
| 2 | 3 | 4 | 2 |
| 3 | 4 | 9 | 3 |
| 4 | 5 | 20 | 4 |
| 5 | 6 | 9 | 5 |

To turn this into a matrix problem, build an **augmented input** for each example: take that example's features and put a 1 in front. For example $i$, that gives $x^{(i)} = [1, x_1^{(i)}, \ldots, x_d^{(i)}]^T$. The $T$ means [transpose](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/), swapping rows and columns, so a column can be printed on one line.

Stack those augmented inputs as rows and you get the **design matrix** $X$. Put all the targets in one column to get the **target vector** $y$. Put all the weights in one column, bias first, to get the weight vector $w$.

$$
X = \begin{bmatrix}
1 & x_1^{(1)} & \cdots & x_d^{(1)} \\
1 & x_1^{(2)} & \cdots & x_d^{(2)} \\
\vdots & \vdots & \ddots & \vdots \\
1 & x_1^{(N)} & \cdots & x_d^{(N)}
\end{bmatrix}
$$

$$
y = \begin{bmatrix}
y^{(1)} \\ y^{(2)} \\
\vdots \\ y^{(N)}
\end{bmatrix}, \quad
w = \begin{bmatrix}
w_0 \\ w_1 \\
\vdots \\ w_d
\end{bmatrix}
$$

Here $N$ is the number of examples and $d$ is the number of features. The notation $x_j^{(i)}$ means feature $j$ of example $i$, and $y^{(i)}$ is the target of example $i$. As introduced in the [earlier post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/), the bracketed superscript picks the row and the subscript picks the column.

```figure
design
The five-row data set written as the design matrix X and the target vector y, with the column of ones highlighted.
```

Reading from the table: $x_1^{(1)} = 2$, $x_1^{(3)} = 4$, $x_1^{(5)} = 6$, $x_2^{(4)} = 20$, $y^{(4)} = 4$, $y^{(1)} = -1$.

The size of a matrix is rows by columns. $X$ has one row per example and one column per input (the 1 plus $d$ features), so its size is $N \times (d + 1)$. For this data set that is $5 \times 3$: five examples, two features plus the column of ones. The transpose $X^T$ is $3 \times 5$, the same numbers with rows and columns swapped. It appears in the gradient formula later.

The target vector $y$ is $N \times 1$. The weight vector $w$ is $(d + 1) \times 1$. With $d$ features, the model learns $d + 1$ numbers: $w_0, w_1$ for one feature, or $w_0, w_1, w_2$ for two.

$X$ and $y$ come from the data and stay fixed during training. Only $w$ changes.

## The column of ones

Each column of $X$ corresponds to one input of the [neuron drawn in the earlier post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/#fig-neuron): the constant 1 as first input, with the bias as its weight. The data have no column $x_0$; that column is added when $X$ is built.

The reason is that the model is $w_0 x_0 + w_1 x_1 + \cdots + w_d x_d$, and the bias needs an input to multiply. Setting $x_0 = 1$ makes the first term simply $w_0$:

$$
\begin{aligned}
\hat{y} = {} & w_0 + w_1 x_1 + w_2 x_2 \\
& + \cdots + w_d x_d
\end{aligned}
$$

Three things that are easy to mix up:

1. **Is the column always there?** Yes. Every row has a 1, for every data set, whenever the model has a bias and is written $Xw$. Linear regression normally has a bias.

2. **Is $w_0$ always 1?** No. The input $x_0$ is always 1. Its weight $w_0$ is the bias $b$, learned like the other weights, and it can take any value. In full: $[w_0, w_1, \ldots, w_d] = [b, w_1, \ldots, w_d]$.

3. **Is this the same column of ones from the closed-form solution?** Yes, the [closed-form solution of linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/) puts the same column in front of the data.

Network libraries usually keep the bias apart: $\hat{y} = Xw + b$. There $X$ has no column of ones, $w$ holds only the feature weights, and $b$ is added to every entry. The calculation is the same, matching the [second form $w^T x + b$](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/) from the earlier post.

## Every prediction at once

$$
\hat{y} = Xw
$$

When you [multiply a matrix by a column](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/#how-matrix-times-column-works), each entry of the result is one row of the matrix dotted with the column: matching entries multiplied, products added. Row $i$ of $X$ times $w$ gives:

$$
\begin{aligned}
& w_0 \cdot 1 + w_1 x_1^{(i)} \\
& + \cdots + w_d x_d^{(i)}
\end{aligned}
$$

That is $w^T x^{(i)}$, the prediction for example $i$. So $Xw$ is a column of $N$ predictions, the same size as $y$.

As a worked example, take the five rows above with trial weights $w = [0, 1, 0]^T$: no bias, weight 1 on $x_1$, weight 0 on $x_2$. What should each prediction be? Since only $x_1$ has a nonzero weight, each prediction should just be that row's $x_1$ value: $\hat{y} = (2, 3, 4, 5, 6)$.

Check row 4, which has inputs 1, 5, 20:

$$
1 \cdot 0 + 5 \cdot 1 + 20 \cdot 0 = 5
$$

```figure
predict
The product X times w with row 4 and its prediction highlighted, and the size written under each factor.
```

The size rule is the key check. An $a \times b$ matrix times a $b \times c$ matrix gives an $a \times c$ result. The two inner numbers must match. Here $5 \times 3$ times $3 \times 1$ gives $5 \times 1$: one prediction per example.

If the sizes do not fit, the formula has been put together wrongly. For instance, $wX$ would be $3 \times 1$ times $5 \times 3$. The inner numbers are 1 and 5, so the product cannot be computed.

A good habit: write the size under every symbol. It is the quickest check of a formula. It catches a wrong order, though not every mistake (a missing factor or wrong sign leaves the sizes unchanged).

## The cost as one length

The errors form a vector, one entry per example:

$$
e = y - \hat{y} = y - Xw
$$

With the trial weights $w = [0, 1, 0]^T$:

| $y$ | $\hat{y}$ | $e$ | $e^2$ |
| --- | --- | --- | --- |
| $-1$ | 2 | $-3$ | 9 |
| 2 | 3 | $-1$ | 1 |
| 3 | 4 | $-1$ | 1 |
| 4 | 5 | $-1$ | 1 |
| 5 | 6 | $-1$ | 1 |

The sum of the squared errors is 13. Recall that the [loss for one example](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) is $L_i = \frac{1}{2} e_i^2$. The cost is the average of those losses:

$$
\begin{aligned}
J(w) &= \frac{1}{2N}
  \sum_{i=1}^{N} e_i^2 \\
&= \frac{1}{2N}
  \lVert y - Xw \rVert^2 \\
&= \frac{1}{2N} \, e^T e
\end{aligned}
$$

The [norm](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/) of a vector is its length: $\lVert e \rVert = \sqrt{e_1^2 + \cdots + e_N^2}$. So $\lVert e \rVert^2$ is the sum of the squared errors. The expression $e^T e$ computes the same sum as a row times a column.

Here $\lVert e \rVert^2 = 13$, so $J = 13 / (2 \times 5) = 1.3$.

## The gradient for every weight at once

For [one example](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/), the slope of the loss with respect to weight $j$ is $\partial L_i / \partial w_j = -e_i \, x_j^{(i)}$. For the bias, $x_0^{(i)} = 1$, so the slope is just $-e_i$.

The cost is the average of the $L_i$, and the derivative of a sum is the sum of the derivatives. So the slope of the cost with respect to weight $j$ is:

$$
\frac{\partial J}{\partial w_j}
  = -\frac{1}{N}
  \sum_{i=1}^{N} e_i \, x_j^{(i)}
$$

This has the same form for every weight. Only the feature column changes. One matrix product computes all the slopes at once.

The key is $X^T$. It has the columns of $X$ as its rows. Row $j$ of $X^T$ holds feature $j$ for every example (counting rows from 0, row 0 is all ones). So row $j$ of $X^T$ times $e$ gives $\sum_i x_j^{(i)} e_i$, which is exactly the sum in the formula above.

The **gradient** $\nabla J$ ("nabla J") is the column of all $d + 1$ slopes, in the order of $w$:

$$
\begin{aligned}
\nabla J &= -\frac{1}{N} \, X^T e \\
e &= y - Xw
\end{aligned}
$$

Check the sizes: $X^T$ is $(d + 1) \times N$, and $e$ is $N \times 1$, so $X^T e$ is $(d + 1) \times 1$. That is one slope per weight, the same size as $w$, which means it can be subtracted from $w$ in the update step.

Why $X^T$ and not $X$? The product $X e$ would be $N \times (d + 1)$ times $N \times 1$. The inner numbers are $d + 1$ and $N$, which do not match (unless $N = d + 1$ by coincidence). There is also a reason beyond the sizes: adding over the examples requires each feature to be laid out as a row.

For the worked example, the five rows with $e = (-3, -1, -1, -1, -1)$:

- Row of ones: $-3 - 1 - 1 - 1 - 1 = -7$.
- Row of $x_1$ values (2, 3, 4, 5, 6): $-6 - 3 - 4 - 5 - 6 = -24$.
- Row of $x_2$ values (3, 4, 9, 20, 9): $-9 - 4 - 9 - 20 - 9 = -51$.

Divided by $-N = -5$: $\nabla J = (1.4, 4.8, 10.2)$.

```figure
gradient
The product X transpose times e, with the x1 row highlighted, showing that it gives minus 24 and a slope of 4.8 for w1. The figure counts rows from 1, so it calls this row 2.
```

All three slopes are positive. Every prediction was too high (every error is negative), and every input is positive. Raising any weight would raise the cost further.

The slope for $w_2$ is the largest here because the values of $x_2$ are the largest. This is one reason [features are scaled](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/) before training, something a [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/) in this week returns to.

Many books and the [Machine Learning posts](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/12-gradient-descent-derived-in-full/) write the error the other way round, $\hat{y} - y$:

$$
\nabla J = \frac{1}{N} \,
  X^T (Xw - y)
$$

Since $Xw - y = -e$, it is the same vector. That other notation is where the gradient was [built entry by entry](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/12-gradient-descent-derived-in-full/).

The update subtracts the gradient from the weights, scaled by the learning rate $\eta$ (covered in a [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/)):

$$
\begin{aligned}
w &\leftarrow w - \eta \, \nabla J \\
&= w + \frac{\eta}{N} \, X^T e
\end{aligned}
$$

One line, every weight, bias included. Every weight uses the same error vector $e$, computed from the old $w$. All the weights change together.

## The batch algorithm

Start with $w = 0$ (or small random numbers). Repeat: compute errors, compute gradient, update weights. Stop when the gradient is shorter than a **tolerance** $\epsilon$ (epsilon), a small number chosen in advance such as 0.001, or when a maximum number of iterations is reached.

Why does a short gradient mean we are done? At the bottom of the cost surface, every slope is zero. For the squared-error cost of a linear neuron, the surface is a bowl, and the bottom is the only place where all slopes are zero. So $\lVert \nabla J \rVert < \epsilon$ means the weights are near the bottom. How near, in the cost and in the weights themselves, depends on how flat the bowl is there: on a very flat bowl the slopes are already small some way from the bottom.

This works on a condition: $\eta$ must be small enough. If it is too large, the steps overshoot, the cost grows, and the tolerance test is never met. That is why the iteration limit is needed as a safety net. The [later post on the learning rate](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/) shows this.

In Java, with a small matrix library assumed:

```java
double[] w = new double[d + 1];            // start at zero
for (int t = 0; t < maxIterations; t++) {
    double[] e = minus(y, times(X, w));    // all N errors
    double[] grad =
        scale(times(transpose(X), e), -1.0 / N);
    if (norm(grad) < epsilon) break;       // close enough
    w = minus(w, scale(grad, eta));        // every weight at once
}
```

This is **batch gradient descent**: each update reads every row of $X$, the whole batch of data. With millions of rows, one update means a full pass over all of them. One row per update is stochastic gradient descent; a small group of rows is mini-batch. These are compared in [a later week of this subject](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/) and in a [Machine Learning post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/).

## Two steps by hand on three houses

To see the whole process, work through two updates on a tiny problem: predicting the price of a house from its size, in made-up units.

| Size, $x_1$ | Price, $y$ |
| --- | --- |
| 1 | 2 |
| 2 | 4 |
| 3 | 5 |

Three examples, one feature, so $X$ has two columns (the ones and the sizes) and is $3 \times 2$:

$$
\begin{aligned}
X &= \begin{bmatrix}
  1 & 1 \\ 1 & 2 \\ 1 & 3
\end{bmatrix}, \quad
y = \begin{bmatrix}
  2 \\ 4 \\ 5
\end{bmatrix} \\
w^{(0)} &= \begin{bmatrix}
  0 \\ 0
\end{bmatrix}, \quad \eta = 0.1
\end{aligned}
$$

The superscript on $w$ here counts updates, not examples: $w^{(0)}$ is the starting value, $w^{(1)}$ is the value after one update. With $N = 3$, the factor in front of the cost is $1/(2N) = 1/6$.

### Step 1

With $w = (0, 0)$, every prediction is 0, so each error is the full price: $e = (2, 4, 5)$.

$$
\begin{aligned}
J(w^{(0)}) &= \tfrac{1}{6}
  (2^2 + 4^2 + 5^2) \\
&= \tfrac{45}{6} = 7.5
\end{aligned}
$$

For the gradient, compute $X^T e$. The first row of $X^T$ is all ones: $2 + 4 + 5 = 11$. The second row is the sizes: $1 \cdot 2 + 2 \cdot 4 + 3 \cdot 5 = 25$.

$$
\begin{aligned}
\nabla J &= -\tfrac{1}{3}(11, 25) \\
&= (-3.667, -8.333) \\
w^{(1)} &= (0, 0) - 0.1 \, \nabla J \\
&= (0.367, 0.833)
\end{aligned}
$$

Both slopes are negative: every prediction is too low, and every size is positive. Both weights rise.

In the table below, the sums of the columns $e$ and $e \cdot x$ are the two entries of $X^T e$.

```figure
step1
Step 1 as a table, one row per house, with columns for x, y, prediction, error, squared error, and error times x, showing the sums and the new weights.
```

### Step 2

Before computing, ask yourself: will both weights rise again? By more or by less than in step 1?

With $w^{(1)} = (0.367, 0.833)$, the predictions are $(1.200, 2.033, 2.867)$ and the errors are $(0.800, 1.967, 2.133)$. The sum of squared errors is 9.059, giving $J(w^{(1)}) = 9.059 / 6 = 1.510$, about 80 percent below 7.5.

$X^T e = (4.900, 11.133)$. $\nabla J = (-1.633, -3.711)$. $w^{(2)} = (0.530, 1.204)$.

The answer: the errors are all still positive, so both weights rise again, but by less. The gradient length is 4.05, against 9.10 in step 1, less than half.

```figure
step2
Step 2 as a table, same layout, showing how the errors, cost, and gradient have all shrunk.
```

One detail about shapes: the predictions are kept as the column $Xw$. The row $w^T X^T = (Xw)^T$ holds the same numbers, but $y$ is a column. Only the column form $Xw$ gives $e = y - Xw$ the right shape, and so gives the gradient the right shape.

### Where it goes

With $w^{(2)}$, the predictions are $(1.734, 2.939, 4.143)$ and $J(w^{(2)}) = 0.322$.

```figure
lines
Four small plots, same axes: the flat line at the start, the line after step 1, the line after step 2, and the best line. Each house's error is drawn as a vertical mark from the dot to the line, left out where it is too short to see.
```

The best line is $\hat{y} = 0.667 + 1.5\,x$, with $J = 0.028$. The cost is not zero because the three points do not lie on one line. The [closed-form solution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/) gives that best line in one calculation; gradient descent walks to it.

The cost after 0, 1, 2, ... updates: 7.5, 1.510, 0.322, 0.086, 0.039, 0.030, 0.028. It drops fast at first, then slowly.

## The same loop in NumPy, checked on the three houses

NumPy is Python's array library. The operator `@` is a matrix product, `X.T` is the transpose, `X.shape[1]` is the number of columns ($d + 1$), and `len(y)` is $N$. One pass over all the rows is called an **epoch**. In batch descent, that is one update per epoch.

In this code the error is written as prediction minus target, while the rest of this post uses target minus prediction, $e = y - \hat{y}$. So there is no minus sign in the gradient and the minus stays in the update line. The step is the same as $w + \frac{\eta}{N} X^T e$.

```python
import numpy as np

X = np.array([[1, 1],
              [1, 2],
              [1, 3]])         # (N, d+1)
y = np.array([2, 4, 5])        # (N,)
eta = 0.1
epochs = 7

w = np.zeros(X.shape[1])       # (d+1,)
for epoch in range(epochs):
    y_hat = X @ w              # (N,)
    J = np.mean((y_hat - y) ** 2) / 2
    # one slope per weight, same shape as w
    grad = X.T @ (y_hat - y) / len(y)
    w = w - eta * grad
    print(epoch, f"{J:.3f}", w.round(3))
```

Output:

```text
0 7.500 [0.367 0.833]
1 1.510 [0.53  1.204]
2 0.322 [0.603 1.37 ]
3 0.086 [0.635 1.443]
4 0.039 [0.65  1.476]
5 0.030 [0.656 1.491]
6 0.028 [0.659 1.497]
```

Each line prints the cost before that update, then the weights after it. So line 0 shows $J = 7.5$ and $w = (0.367, 0.833)$, matching step 1 by hand. Line 1 shows $J = 1.510$ and $w = (0.530, 1.204)$, matching step 2.

Reading the code line by line against the maths: `X @ w` is $Xw$. `np.mean(...) / 2` is $\frac{1}{2N}$ times the sum of squared errors. `X.T @ (y_hat - y) / len(y)` is $\frac{1}{N} X^T (Xw - y)$.

This loop stops after a fixed number of epochs. The tolerance test from the Java version is one more line, placed before the update: `if np.linalg.norm(grad) < 0.001: break`.

### Three common mistakes

Each of these has been tried on the houses data set.

**Forgetting the transpose.** `X @ (y_hat - y)` without the `.T` tries to multiply a $3 \times 2$ matrix by a 3-entry vector. NumPy stops with a size mismatch error. But this only catches the bug when $N \ne d + 1$. If $X$ happens to be square, there is no error and the gradient is wrong.

**Forgetting to divide by $N$.** No error is raised. Every step is $N$ times as long as it should be, as if $\eta$ were 0.3 instead of 0.1. On these three houses the costs are 7.5, 3.322, 1.480: it still reaches the bottom, but slower at first. Rates above about 0.36 make the cost on these houses grow. With thousands of rows the same slip makes the cost explode at a normal learning rate.

**Wrong sign in the update.** Writing `w + eta * grad` with this gradient (prediction minus target) walks uphill. The costs are 7.5, 18.088, 43.677. A plus sign is correct only when the error is $y - \hat{y}$ and the gradient's minus sign is omitted: $w + \frac{\eta}{N} X^T e$.

One deeper issue: if `y` is given as a $3 \times 1$ column while `y_hat` has shape `(3,)`, then `y_hat - y` becomes a $3 \times 3$ table of all pairwise differences, with no error on that line. Keep both as `(N,)`.

## The walk on the cost surface

The cost $J$ is a function of the weights. With one weight, it traces a curve. For a linear neuron with squared error, that curve is a bowl with one lowest point (provided that weight's input is not zero in every row). The [later post on the learning rate](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/) draws this bowl, with steps shrinking near the bottom.

With two weights $w_0$ and $w_1$, the cost is a surface over a plane. For the houses, it has one lowest point because the sizes are not all the same (in general, the condition is that no column of $X$ can be made from the others). Without that condition there is a flat-bottomed valley with many equally good weight combinations.

**Contours** show this surface from above: rings joining weights of equal cost, like height lines on a map. The gradient points straight across the rings, uphill. Each step of gradient descent leaves its ring at a right angle, heading downhill (this is a right angle when both axes have the same scale).

The rings are usually stretched: steep in one direction, shallow in the other. The walk creeps along the shallow direction. A larger learning rate also causes zigzags across the steep direction, as shown in the [learning rate post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/).

```figure
walk
Contour rings of a made-up cost with two weights, stretched into ellipses. The learning rate is large enough for the zigzag to show. Each step leaves its ring at a right angle, and the path stops short of the best point.
```

The walk stops where the tolerance or the iteration limit says, short of the best point. How far short depends on $\epsilon$. For the three houses with $\epsilon = 0.001$: 12 updates, stopping at $(0.662, 1.502)$. The best is $(0.667, 1.5)$. The costs agree to four decimal places, both 0.0278.

## One step as a computational graph

A **computational graph** draws a calculation as a chain of values, each computed from the ones before it. This makes it easy to see how the backward pass finds the gradient.

The forward pass runs top to bottom: start with $w$ and $X$, compute $\hat{y} = Xw$, then the error $e = y - \hat{y}$ (with $y$ from the data), then the cost $J = \lVert e \rVert^2 / (2N)$.

The [backward pass](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/) runs bottom to top, multiplying one local derivative per link, by the chain rule:

- **$J$ to $e$:** multiply by $e / N$, since $\partial J / \partial e_i = e_i / N$.
- **$e$ to $\hat{y}$:** multiply by $-1$.
- **$\hat{y}$ to $w$:** multiply by $X^T$, from the left. This adds over the examples, each error times its own inputs.

The product of these three factors is $X^T \cdot (-1) \cdot e / N = -X^T e / N$, the gradient.

These are the same three local derivatives as for [one example](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/): $e_i$, $-1$, and $x_i$ (the input of example $i$, when there is one feature). The difference is that now they handle all examples: $1/N$ comes from averaging, and $X^T$ does the adding.

```figure
graph
One step of batch gradient descent as a chain of four boxes. Solid arrows run forward, dashed arrows run backward with their local derivatives. The gradient comes out at the top, and the update is written below.
```

In a deep network, the chain is longer, with one block per layer. Running the backward pass through the full chain is backpropagation, introduced [in outline earlier](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/). Later posts work through the layers in [week 6](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/) and by hand in [week 7](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/). Libraries such as TensorFlow record the forward pass as it runs, then do the backward pass for you, as a [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/) in this week shows.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $N$, $d$ | "capital N", "d": number of examples, number of features |
| $X$ | "X": the design matrix, one row per example, a 1 in front, $N \times (d+1)$ |
| $X^T$ | "X transpose": rows and columns swapped |
| $y$, $\hat{y}$ | "y", "y hat": all targets, all predictions, each $N \times 1$ |
| $w$ | "w": all the weights, bias $w_0$ first, $(d+1) \times 1$ |
| $x^{(i)}$ | "x of example i": inputs of example $i$, with the 1 in front |
| $w^{(1)}$ | "w after update 1": here the bracket counts updates |
| $e$ | "e": the errors, $y - Xw$ |
| $\lVert e \rVert$ | "the norm of e": its length |
| $J$ | "J": the cost, average loss |
| $\nabla J$ | "nabla J": the gradient, one slope per weight |
| $\eta$ | "eta": the learning rate |
| $\epsilon$ | "epsilon": the tolerance |
| $\leftarrow$ | "becomes": new value computed from the old |

## What to remember

- $X$: one row per example, 1 in front, $N \times (d + 1)$. $y$: $N \times 1$. $w$: $(d + 1) \times 1$.
- Input $x_0$ is always 1. Its weight $w_0$ is the bias, learned like the rest.
- Predictions $\hat{y} = Xw$. Errors $e = y - Xw$. Cost $J = \lVert e \rVert^2 / (2N)$.
- Gradient $\nabla J = -X^T e / N$. Entry $j$ is minus the average of error times feature $j$. With $\hat{y} - y$: $X^T (Xw - y) / N$, the same vector.
- Batch gradient descent: $w \leftarrow w + \eta X^T e / N$, every row read each time, until $\lVert \nabla J \rVert < \epsilon$ or an iteration limit.
- In NumPy: `grad = X.T @ (y_hat - y) / len(y)`, then `w = w - eta * grad`.
- Write the size under every factor. The inner numbers must match.

## Test yourself

**1.** Four examples with features $(x_1, x_2)$: $(1, 0)$, $(2, 1)$, $(0, 3)$, $(1, 1)$. Targets: 3, 5, 4, 2. Write $X$ and $y$. With $w = [1, 1, 1]^T$, find $\hat{y}$, $e$, $J$, $\nabla J$, then one update with $\eta = 0.1$.

**2.** $N = 1000$, $d = 20$. What are the sizes of $X$, $w$, $Xw$, $X^T$, and $\nabla J$? Which of $wX$, $Xw$, $X^T e$, and $e X^T$ can be computed?

**3.** To save memory, someone drops the column of ones, since every entry is the same. What can the model no longer do? For the three houses, the best line without a bias is $\hat{y} = 1.786\,x$, with $J = 0.060$. Compare this with the best line that has a bias.

**4.** Show from $\nabla J = -X^T e / N$ that the slope for $w_0$ is minus the mean error. Check on step 1 of the houses. If every prediction is too high, which way does the bias move?

**5.** For the three houses with $\epsilon = 0.001$: the walk stops after 12 updates at $(0.662, 1.502)$, not at the best $(0.667, 1.5)$. Why? What changes with $\epsilon = 0.0001$?

**6.** A training loop has `grad = X.T @ (y - y_hat) / len(y)` and `w = w - eta * grad`. The sizes all fit. What happens on the three houses, and what are two ways to repair it?

**7.** Draw from memory the computational graph of one update: four values in the forward pass, three backward links with their local derivatives, and where the gradient comes out.

> **Answers.**
>
> **1.** Rows of $X$: $(1, 1, 0)$, $(1, 2, 1)$, $(1, 0, 3)$, $(1, 1, 1)$. $y = (3, 5, 4, 2)$. $\hat{y} = (2, 4, 4, 3)$. $e = (1, 1, 0, -1)$. $J = 3/8 = 0.375$. $X^T e = (1, 2, 0)$. $\nabla J = -\frac{1}{4}(1, 2, 0)$, which is $(-0.25, -0.5, 0)$. New $w = (1.025, 1.05, 1)$. The weight of $x_2$ does not move: its products error times $x_2$ are $0, 1, 0, -1$, and they cancel. New cost: 0.347.
>
> **2.** $X$: $1000 \times 21$. $w$: $21 \times 1$. $Xw$: $1000 \times 1$. $X^T$: $21 \times 1000$. $\nabla J$: $21 \times 1$. $Xw$ and $X^T e$ can be computed. $wX$: $21 \times 1$ times $1000 \times 21$, inner numbers 1 and 1000, cannot be computed. $e X^T$: $1000 \times 1$ times $21 \times 1000$, inner numbers 1 and 21, cannot be computed.
>
> **3.** Without the column of ones, the model has no bias. The prediction is 0 when all features are 0, so with one feature every line passes through the origin. $J = 0.060$, more than twice the 0.028 of $\hat{y} = 0.667 + 1.5\,x$. The column says nothing about the data, but it gives the model a parameter it needs.
>
> **4.** The first row of $X^T$ is all ones, so the first entry of $X^T e$ is $e_1 + \cdots + e_N$. The slope for $w_0$ is $-\frac{1}{N}\sum_i e_i$, minus the mean error. Step 1: errors 2, 4, 5, slope $-11/3 = -3.667$, as computed. If every prediction is too high, every $e_i = y_i - \hat{y}_i$ is negative, the mean error is negative, the slope is positive, so the bias goes down. (If only most predictions are too high, it depends on the mean: one large positive error can outweigh the rest.)
>
> **5.** The walk stops as soon as the gradient is shorter than $\epsilon$: near the bottom, not at it. The last part of the walk runs along the shallow direction with a small slope. With $\epsilon = 0.0001$: 167 updates, reaching $(0.666, 1.500)$. Closer to the best, but many more steps.
>
> **6.** The error is target minus prediction, so `grad` is minus the true gradient. The minus in the update then walks uphill: costs 7.5, 18.088, 43.677. Two repairs: change the gradient to `X.T @ (y_hat - y) / len(y)`, or change the update to `w = w + eta * grad`. One of them, not both.
>
> **7.** Forward: $w$ and $X$ at the top, then $\hat{y} = Xw$, then $e = y - \hat{y}$ (with $y$ from the data), then $J = \lVert e \rVert^2 / (2N)$. Backward: $e / N$ from $J$ to $e$, $-1$ from $e$ to $\hat{y}$, $X^T$ from $\hat{y}$ to $w$. The gradient $-X^T e / N$ comes out at $w$. The update is $w - \eta \nabla J$.

## Figures

```html figure=design
<svg viewBox="0 0 300 184" role="img" aria-label="The five-row table written as the design matrix X and the target vector y. X has three columns: x0, which is 1 in every row and is highlighted, then x1 with 2, 3, 4, 5, 6 and x2 with 3, 4, 9, 20, 9. The rows are numbered 1 to 5. y holds minus 1, 2, 3, 4, 5. X is 5 by 3 and y is 5 by 1.">
  <style>.design-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="134" y="16" text-anchor="middle">X</text>
  <text class="fig-text" x="246" y="16" text-anchor="middle">y</text>
  <text class="fig-text" x="94" y="36" text-anchor="middle">x<tspan dy="3">0</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="134" y="36" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="174" y="36" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <rect class="design-hi" x="80" y="46" width="28" height="92" rx="3"/>
  <path class="fig-line" d="M80 44 H76 V140 H80 M188 44 H192 V140 H188"/>
  <path class="fig-line" d="M234 44 H230 V140 H234 M258 44 H262 V140 H258"/>
  <text class="fig-note" x="44" y="60" text-anchor="middle">(1)</text>
  <text class="fig-text" x="94" y="60" text-anchor="middle">1</text>
  <text class="fig-note" x="134" y="60" text-anchor="middle">2</text>
  <text class="fig-note" x="174" y="60" text-anchor="middle">3</text>
  <text class="fig-note" x="246" y="60" text-anchor="middle">−1</text>
  <text class="fig-note" x="44" y="78" text-anchor="middle">(2)</text>
  <text class="fig-text" x="94" y="78" text-anchor="middle">1</text>
  <text class="fig-note" x="134" y="78" text-anchor="middle">3</text>
  <text class="fig-note" x="174" y="78" text-anchor="middle">4</text>
  <text class="fig-note" x="246" y="78" text-anchor="middle">2</text>
  <text class="fig-note" x="44" y="96" text-anchor="middle">(3)</text>
  <text class="fig-text" x="94" y="96" text-anchor="middle">1</text>
  <text class="fig-note" x="134" y="96" text-anchor="middle">4</text>
  <text class="fig-note" x="174" y="96" text-anchor="middle">9</text>
  <text class="fig-note" x="246" y="96" text-anchor="middle">3</text>
  <text class="fig-note" x="44" y="114" text-anchor="middle">(4)</text>
  <text class="fig-text" x="94" y="114" text-anchor="middle">1</text>
  <text class="fig-note" x="134" y="114" text-anchor="middle">5</text>
  <text class="fig-note" x="174" y="114" text-anchor="middle">20</text>
  <text class="fig-note" x="246" y="114" text-anchor="middle">4</text>
  <text class="fig-note" x="44" y="132" text-anchor="middle">(5)</text>
  <text class="fig-text" x="94" y="132" text-anchor="middle">1</text>
  <text class="fig-note" x="134" y="132" text-anchor="middle">6</text>
  <text class="fig-note" x="174" y="132" text-anchor="middle">9</text>
  <text class="fig-note" x="246" y="132" text-anchor="middle">5</text>
  <text class="fig-note" x="44" y="36" text-anchor="middle">row</text>
  <text class="fig-note" x="134" y="158" text-anchor="middle">5 × 3</text>
  <text class="fig-note" x="246" y="158" text-anchor="middle">5 × 1</text>
  <text class="fig-text" x="94" y="176" text-anchor="middle">always 1</text>
</svg>
```

```html figure=predict
<svg viewBox="0 0 300 196" role="img" aria-label="X times w equals y-hat. X is the 5 by 3 matrix with rows 1 2 3, 1 3 4, 1 4 9, 1 5 20 and 1 6 9. w is the column 0, 1, 0. The product is the column 2, 3, 4, 5, 6. Row 4 of X and the fourth prediction are highlighted: 1 times 0 plus 5 times 1 plus 20 times 0 is 5. The sizes are 5 by 3 times 3 by 1, giving 5 by 1; the two inner numbers must match.">
  <style>.predict-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="55" y="16" text-anchor="middle">X</text>
  <text class="fig-text" x="128" y="16" text-anchor="middle">w</text>
  <text class="fig-text" x="190" y="16" text-anchor="middle">ŷ</text>
  <rect class="predict-hi" x="18" y="85" width="74" height="18" rx="3"/>
  <rect class="predict-hi" x="178" y="85" width="24" height="18" rx="3"/>
  <path class="fig-line" d="M18 28 H14 V124 H18 M92 28 H96 V124 H92"/>
  <path class="fig-line" d="M120 46 H116 V106 H120 M136 46 H140 V106 H136"/>
  <path class="fig-line" d="M180 28 H176 V124 H180 M200 28 H204 V124 H200"/>
  <text class="fig-note" x="30" y="44" text-anchor="middle">1</text>
  <text class="fig-note" x="54" y="44" text-anchor="middle">2</text>
  <text class="fig-note" x="80" y="44" text-anchor="middle">3</text>
  <text class="fig-note" x="190" y="44" text-anchor="middle">2</text>
  <text class="fig-note" x="30" y="62" text-anchor="middle">1</text>
  <text class="fig-note" x="54" y="62" text-anchor="middle">3</text>
  <text class="fig-note" x="80" y="62" text-anchor="middle">4</text>
  <text class="fig-note" x="190" y="62" text-anchor="middle">3</text>
  <text class="fig-note" x="30" y="80" text-anchor="middle">1</text>
  <text class="fig-note" x="54" y="80" text-anchor="middle">4</text>
  <text class="fig-note" x="80" y="80" text-anchor="middle">9</text>
  <text class="fig-note" x="190" y="80" text-anchor="middle">4</text>
  <text class="fig-text" x="30" y="98" text-anchor="middle">1</text>
  <text class="fig-text" x="54" y="98" text-anchor="middle">5</text>
  <text class="fig-text" x="80" y="98" text-anchor="middle">20</text>
  <text class="fig-text" x="190" y="98" text-anchor="middle">5</text>
  <text class="fig-note" x="30" y="116" text-anchor="middle">1</text>
  <text class="fig-note" x="54" y="116" text-anchor="middle">6</text>
  <text class="fig-note" x="80" y="116" text-anchor="middle">9</text>
  <text class="fig-note" x="190" y="116" text-anchor="middle">6</text>
  <text class="fig-text" x="128" y="62" text-anchor="middle">0</text>
  <text class="fig-text" x="128" y="80" text-anchor="middle">1</text>
  <text class="fig-text" x="128" y="98" text-anchor="middle">0</text>
  <text class="fig-note" x="106" y="80" text-anchor="middle">×</text>
  <text class="fig-note" x="158" y="80" text-anchor="middle">=</text>
  <text class="fig-text" x="216" y="98">row 4</text>
  <text class="fig-note" x="55" y="142" text-anchor="middle">5 × 3</text>
  <text class="fig-note" x="128" y="142" text-anchor="middle">3 × 1</text>
  <text class="fig-note" x="190" y="142" text-anchor="middle">5 × 1</text>
  <path class="fig-line" d="M68.2 147 V153 H114.8 V147"/>
  <text class="fig-note" x="91.5" y="167" text-anchor="middle">must match</text>
  <text class="fig-text" x="150" y="188" text-anchor="middle">1·0 + 5·1 + 20·0 = 5</text>
</svg>
```

```html figure=gradient
<svg viewBox="0 0 300 180" role="img" aria-label="X transpose times e. X transpose is 3 by 5, with rows 1 1 1 1 1, then 2 3 4 5 6, then 3 4 9 20 9. e is the column minus 3, minus 1, minus 1, minus 1, minus 1. The product is the column minus 7, minus 24, minus 51. Divided by minus 5 it gives the gradient 1.4, 4.8, 10.2. Row 2 of X transpose, the x1 values, is highlighted with its result: 2 times minus 3 plus 3, 4, 5 and 6 times minus 1 is minus 24, which gives 4.8.">
  <style>.gradient-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="gradient-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="66" y="16" text-anchor="middle">Xᵀ</text>
  <text class="fig-text" x="150" y="16" text-anchor="middle">e</text>
  <text class="fig-text" x="196" y="16" text-anchor="middle">Xᵀe</text>
  <text class="fig-text" x="292" y="16" text-anchor="end">gradient</text>
  <rect class="gradient-hi" x="14" y="61" width="104" height="18" rx="3"/>
  <rect class="gradient-hi" x="183" y="61" width="26" height="18" rx="3"/>
  <rect class="gradient-hi" x="258" y="61" width="28" height="18" rx="3"/>
  <path class="fig-line" d="M14 43 H10 V97 H14 M118 43 H122 V97 H118"/>
  <path class="fig-line" d="M142 25 H138 V115 H142 M158 25 H162 V115 H158"/>
  <path class="fig-line" d="M184 43 H180 V97 H184 M208 43 H212 V97 H208"/>
  <path class="fig-line" d="M258 43 H254 V97 H258 M286 43 H290 V97 H286"/>
  <text class="fig-note" x="26" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="46" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="66" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="86" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="106" y="56" text-anchor="middle">1</text>
  <text class="fig-text" x="26" y="74" text-anchor="middle">2</text>
  <text class="fig-text" x="46" y="74" text-anchor="middle">3</text>
  <text class="fig-text" x="66" y="74" text-anchor="middle">4</text>
  <text class="fig-text" x="86" y="74" text-anchor="middle">5</text>
  <text class="fig-text" x="106" y="74" text-anchor="middle">6</text>
  <text class="fig-note" x="26" y="92" text-anchor="middle">3</text>
  <text class="fig-note" x="46" y="92" text-anchor="middle">4</text>
  <text class="fig-note" x="66" y="92" text-anchor="middle">9</text>
  <text class="fig-note" x="86" y="92" text-anchor="middle">20</text>
  <text class="fig-note" x="106" y="92" text-anchor="middle">9</text>
  <text class="fig-note" x="150" y="38" text-anchor="middle">−3</text>
  <text class="fig-note" x="150" y="56" text-anchor="middle">−1</text>
  <text class="fig-note" x="150" y="74" text-anchor="middle">−1</text>
  <text class="fig-note" x="150" y="92" text-anchor="middle">−1</text>
  <text class="fig-note" x="150" y="110" text-anchor="middle">−1</text>
  <text class="fig-note" x="196" y="56" text-anchor="middle">−7</text>
  <text class="fig-text" x="196" y="74" text-anchor="middle">−24</text>
  <text class="fig-note" x="196" y="92" text-anchor="middle">−51</text>
  <text class="fig-note" x="272" y="56" text-anchor="middle">1.4</text>
  <text class="fig-text" x="272" y="74" text-anchor="middle">4.8</text>
  <text class="fig-note" x="272" y="92" text-anchor="middle">10.2</text>
  <text class="fig-note" x="130" y="74" text-anchor="middle">×</text>
  <text class="fig-note" x="171" y="74" text-anchor="middle">=</text>
  <path class="fig-line" d="M216 70 H250" marker-end="url(#gradient-arrow)"/>
  <text class="fig-note" x="233" y="62" text-anchor="middle">÷ −5</text>
  <text class="fig-note" x="66" y="134" text-anchor="middle">3 × 5</text>
  <text class="fig-note" x="150" y="134" text-anchor="middle">5 × 1</text>
  <text class="fig-note" x="196" y="134" text-anchor="middle">3 × 1</text>
  <text class="fig-note" x="272" y="134" text-anchor="middle">3 × 1</text>
  <text class="fig-note" x="150" y="156" text-anchor="middle">row 2 of Xᵀ times e:</text>
  <text class="fig-text" x="150" y="174" text-anchor="middle">−6 − 3 − 4 − 5 − 6 = −24</text>
</svg>
```

```html figure=step1
<svg viewBox="0 0 300 206" role="img" aria-label="Step 1 as a table. With w = (0, 0) every prediction is 0, so the errors are 2, 4 and 5, their squares 4, 16 and 25, and the errors times x are 2, 8 and 15. The sums are 11, 45 and 25. J is 45 over 6, 7.5. The gradient is minus 11 and minus 25 over 3: minus 3.667 and minus 8.333. The new w, highlighted, is 0.367 and 0.833.">
  <style>.step1-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">step 1: w = (0, 0)</text>
  <text class="fig-note" x="28" y="40" text-anchor="middle">x</text>
  <text class="fig-note" x="70" y="40" text-anchor="middle">y</text>
  <text class="fig-note" x="118" y="40" text-anchor="middle">ŷ</text>
  <text class="fig-text" x="168" y="40" text-anchor="middle">e</text>
  <text class="fig-note" x="218" y="40" text-anchor="middle">e²</text>
  <text class="fig-text" x="266" y="40" text-anchor="middle">e·x</text>
  <path class="fig-line" d="M8 48 H292"/>
  <text class="fig-note" x="28" y="66" text-anchor="middle">1</text>
  <text class="fig-note" x="70" y="66" text-anchor="middle">2</text>
  <text class="fig-note" x="118" y="66" text-anchor="middle">0</text>
  <text class="fig-note" x="168" y="66" text-anchor="middle">2</text>
  <text class="fig-note" x="218" y="66" text-anchor="middle">4</text>
  <text class="fig-note" x="266" y="66" text-anchor="middle">2</text>
  <text class="fig-note" x="28" y="84" text-anchor="middle">2</text>
  <text class="fig-note" x="70" y="84" text-anchor="middle">4</text>
  <text class="fig-note" x="118" y="84" text-anchor="middle">0</text>
  <text class="fig-note" x="168" y="84" text-anchor="middle">4</text>
  <text class="fig-note" x="218" y="84" text-anchor="middle">16</text>
  <text class="fig-note" x="266" y="84" text-anchor="middle">8</text>
  <text class="fig-note" x="28" y="102" text-anchor="middle">3</text>
  <text class="fig-note" x="70" y="102" text-anchor="middle">5</text>
  <text class="fig-note" x="118" y="102" text-anchor="middle">0</text>
  <text class="fig-note" x="168" y="102" text-anchor="middle">5</text>
  <text class="fig-note" x="218" y="102" text-anchor="middle">25</text>
  <text class="fig-note" x="266" y="102" text-anchor="middle">15</text>
  <path class="fig-line" d="M8 112 H292"/>
  <text class="fig-note" x="8" y="130">sum</text>
  <text class="fig-text" x="168" y="130" text-anchor="middle">11</text>
  <text class="fig-text" x="218" y="130" text-anchor="middle">45</text>
  <text class="fig-text" x="266" y="130" text-anchor="middle">25</text>
  <text class="fig-note" x="8" y="154">J = 45 / 6 = 7.5</text>
  <text class="fig-note" x="8" y="174">gradient = (−3.667, −8.333)</text>
  <rect class="step1-hi" x="4" y="182" width="170" height="20" rx="3"/>
  <text class="fig-text" x="12" y="196">new w = (0.367, 0.833)</text>
</svg>
```

```html figure=step2
<svg viewBox="0 0 300 206" role="img" aria-label="Step 2 as a table, same layout. With w = (0.367, 0.833) the predictions are 1.200, 2.033 and 2.867, the errors 0.800, 1.967 and 2.133, their squares 0.640, 3.868 and 4.551, and the errors times x 0.800, 3.933 and 6.400. The sums are 4.900, 9.059 and 11.133. J is 1.510. The gradient is minus 1.633 and minus 3.711. The new w, highlighted, is 0.530 and 1.204.">
  <style>.step2-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">step 2: w = (0.367, 0.833)</text>
  <text class="fig-note" x="28" y="40" text-anchor="middle">x</text>
  <text class="fig-note" x="70" y="40" text-anchor="middle">y</text>
  <text class="fig-note" x="118" y="40" text-anchor="middle">ŷ</text>
  <text class="fig-text" x="168" y="40" text-anchor="middle">e</text>
  <text class="fig-note" x="218" y="40" text-anchor="middle">e²</text>
  <text class="fig-text" x="266" y="40" text-anchor="middle">e·x</text>
  <path class="fig-line" d="M8 48 H292"/>
  <text class="fig-note" x="28" y="66" text-anchor="middle">1</text>
  <text class="fig-note" x="70" y="66" text-anchor="middle">2</text>
  <text class="fig-note" x="118" y="66" text-anchor="middle">1.200</text>
  <text class="fig-note" x="168" y="66" text-anchor="middle">0.800</text>
  <text class="fig-note" x="218" y="66" text-anchor="middle">0.640</text>
  <text class="fig-note" x="266" y="66" text-anchor="middle">0.800</text>
  <text class="fig-note" x="28" y="84" text-anchor="middle">2</text>
  <text class="fig-note" x="70" y="84" text-anchor="middle">4</text>
  <text class="fig-note" x="118" y="84" text-anchor="middle">2.033</text>
  <text class="fig-note" x="168" y="84" text-anchor="middle">1.967</text>
  <text class="fig-note" x="218" y="84" text-anchor="middle">3.868</text>
  <text class="fig-note" x="266" y="84" text-anchor="middle">3.933</text>
  <text class="fig-note" x="28" y="102" text-anchor="middle">3</text>
  <text class="fig-note" x="70" y="102" text-anchor="middle">5</text>
  <text class="fig-note" x="118" y="102" text-anchor="middle">2.867</text>
  <text class="fig-note" x="168" y="102" text-anchor="middle">2.133</text>
  <text class="fig-note" x="218" y="102" text-anchor="middle">4.551</text>
  <text class="fig-note" x="266" y="102" text-anchor="middle">6.400</text>
  <path class="fig-line" d="M8 112 H292"/>
  <text class="fig-note" x="8" y="130">sum</text>
  <text class="fig-text" x="168" y="130" text-anchor="middle">4.900</text>
  <text class="fig-text" x="218" y="130" text-anchor="middle">9.059</text>
  <text class="fig-text" x="266" y="130" text-anchor="middle">11.133</text>
  <text class="fig-note" x="8" y="154">J = 9.059 / 6 = 1.510</text>
  <text class="fig-note" x="8" y="174">gradient = (−1.633, −3.711)</text>
  <rect class="step2-hi" x="4" y="182" width="170" height="20" rx="3"/>
  <text class="fig-text" x="12" y="196">new w = (0.530, 1.204)</text>
</svg>
```

```html figure=lines
<svg viewBox="0 0 300 268" role="img" aria-label="Four small plots on the same axes, each with the three houses as dots at size 1, 2, 3 and price 2, 4, 5. Start: w = (0, 0), the line lies flat on zero and the errors are long; J = 7.5. After step 1 the line has risen and tilted; J = 1.510. After step 2 it is closer; J = 0.322. The best line, 0.667 plus 1.5 times size, passes close to all three; J = 0.028. The error of each house is drawn as a line with end ticks from the dot to the line, except where it is too short to see: house 1 after step 2, and houses 1 and 3 on the best line.">
  <style>.lines-fit { fill: none; stroke: var(--accent); stroke-width: 1.5; } .lines-dot { fill: var(--fg); } .lines-err { fill: none; stroke: var(--muted); }</style>
  <text class="fig-note" x="10" y="16">start: J = 7.5</text>
  <path class="fig-line" d="M22 28 V116 H146"/>
  <path class="lines-fit" d="M22.0 116.0 L142.0 116.0"/>
  <path class="lines-err" d="M52.0 89.0 V116.0 M49.0 89.0 H55.0 M49.0 116.0 H55.0"/>
  <circle class="lines-dot" cx="52.0" cy="89.0" r="3"/>
  <path class="lines-err" d="M82.0 62.0 V116.0 M79.0 62.0 H85.0 M79.0 116.0 H85.0"/>
  <circle class="lines-dot" cx="82.0" cy="62.0" r="3"/>
  <path class="lines-err" d="M112.0 48.5 V116.0 M109.0 48.5 H115.0 M109.0 116.0 H115.0"/>
  <circle class="lines-dot" cx="112.0" cy="48.5" r="3"/>
  <text class="fig-note" x="156" y="16">step 1: J = 1.510</text>
  <path class="fig-line" d="M168 28 V116 H292"/>
  <path class="lines-fit" d="M168.0 111.0 L288.0 66.0"/>
  <path class="lines-err" d="M198.0 89.0 V99.8 M195.0 89.0 H201.0 M195.0 99.8 H201.0"/>
  <circle class="lines-dot" cx="198.0" cy="89.0" r="3"/>
  <path class="lines-err" d="M228.0 62.0 V88.5 M225.0 62.0 H231.0 M225.0 88.5 H231.0"/>
  <circle class="lines-dot" cx="228.0" cy="62.0" r="3"/>
  <path class="lines-err" d="M258.0 48.5 V77.3 M255.0 48.5 H261.0 M255.0 77.3 H261.0"/>
  <circle class="lines-dot" cx="258.0" cy="48.5" r="3"/>
  <text class="fig-note" x="10" y="150">step 2: J = 0.322</text>
  <path class="fig-line" d="M22 162 V250 H146"/>
  <path class="lines-fit" d="M22.0 242.8 L142.0 177.8"/>
  <circle class="lines-dot" cx="52.0" cy="223.0" r="3"/>
  <path class="lines-err" d="M82.0 196.0 V210.3 M79.0 196.0 H85.0 M79.0 210.3 H85.0"/>
  <circle class="lines-dot" cx="82.0" cy="196.0" r="3"/>
  <path class="lines-err" d="M112.0 182.5 V194.1 M109.0 182.5 H115.0 M109.0 194.1 H115.0"/>
  <circle class="lines-dot" cx="112.0" cy="182.5" r="3"/>
  <text class="fig-text" x="156" y="150">best: J = 0.028</text>
  <path class="fig-line" d="M168 162 V250 H292"/>
  <path class="lines-fit" d="M168.0 241.0 L274.7 169.0"/>
  <circle class="lines-dot" cx="198.0" cy="223.0" r="3"/>
  <path class="lines-err" d="M228.0 196.0 V200.5 M225.0 196.0 H231.0 M225.0 200.5 H231.0"/>
  <circle class="lines-dot" cx="228.0" cy="196.0" r="3"/>
  <circle class="lines-dot" cx="258.0" cy="182.5" r="3"/>
</svg>
```

```html figure=walk
<svg viewBox="0 0 300 170" role="img" aria-label="A made-up cost with two weights, w0 across and w1 up, drawn as rings of equal cost, stretched into ellipses. A path of steps starts between the two outer rings, crosses each ring at a right angle, zigzags a little across the narrow direction, and stops short of the centre, which is marked best. Short lines join the labels start, stopped and best to their marks.">
  <style>.walk-ring { fill: none; stroke: var(--muted); stroke-opacity: 0.8; } .walk-path { fill: none; stroke: var(--accent); stroke-width: 1.5; } .walk-pt { fill: var(--accent); } .walk-stop { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .walk-best { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">two weights: rings</text>
  <ellipse class="walk-ring" cx="160" cy="92" rx="26.0" ry="9.2" transform="rotate(28.0 160 92)"/>
  <ellipse class="walk-ring" cx="160" cy="92" rx="52.0" ry="18.4" transform="rotate(28.0 160 92)"/>
  <ellipse class="walk-ring" cx="160" cy="92" rx="80.6" ry="28.5" transform="rotate(28.0 160 92)"/>
  <polygon class="walk-ring" points="261.0,145.7 259.0,148.6 256.2,151.1 252.7,153.1 248.4,154.7 243.5,155.8 238.0,156.3 231.9,156.5 225.2,156.1 218.0,155.2 210.4,153.8 202.4,152.0 194.1,149.7 185.5,147.0 176.7,143.9 167.8,140.4 158.9,136.5 149.9,132.2 141.0,127.7 132.3,122.9 123.8,117.8 115.5,112.6 107.6,107.2 100.1,101.6 93.1,96.0 86.5,90.4 80.5,84.8 75.2,79.2 70.4,73.8 66.4,68.5 63.0,63.3 60.4,58.4 58.6,53.7 57.5,49.4 57.2,45.3 57.7,41.6 59.0,38.3 61.0,35.4 63.8,32.9 67.3,30.9 71.6,29.3 76.5,28.2 82.0,27.7 88.1,27.5 94.8,27.9 102.0,28.8 109.6,30.2 117.6,32.0 125.9,34.3 134.5,37.0 143.3,40.1 152.2,43.6 161.1,47.5 170.1,51.8 179.0,56.3 187.7,61.1 196.2,66.2 204.5,71.4 212.4,76.8 219.9,82.4 226.9,88.0 233.5,93.6 239.5,99.2 244.8,104.8 249.6,110.2 253.6,115.5 257.0,120.7 259.6,125.6 261.4,130.3 262.5,134.6 262.8,138.7 262.3,142.4"/>
  <path class="fig-line" d="M53 33 H85 M120 131 L144.5 88.5 M166 87 L231 45"/>
  <path class="walk-path" d="M88.8 32.1 L90.2 68.2 L111.9 58.5 L116.9 73.8 L128.3 72.3 L133.0 79.3 L139.4 80.0 L142.9 83.5 L146.7 84.5"/>
  <circle class="walk-pt" cx="88.8" cy="32.1" r="2.5"/>
  <circle class="walk-pt" cx="90.2" cy="68.2" r="2.5"/>
  <circle class="walk-pt" cx="111.9" cy="58.5" r="2.5"/>
  <circle class="walk-pt" cx="116.9" cy="73.8" r="2.5"/>
  <circle class="walk-pt" cx="128.3" cy="72.3" r="2.5"/>
  <circle class="walk-pt" cx="133.0" cy="79.3" r="2.5"/>
  <circle class="walk-pt" cx="139.4" cy="80.0" r="2.5"/>
  <circle class="walk-pt" cx="142.9" cy="83.5" r="2.5"/>
  <circle class="walk-stop" cx="146.7" cy="84.5" r="4"/>
  <path class="walk-best" d="M156 88 L164 96 M156 96 L164 88"/>
  <text class="fig-note" x="50" y="37" text-anchor="end">start</text>
  <text class="fig-text" x="84" y="142">stopped</text>
  <text class="fig-text" x="234" y="45">best</text>
  <path class="fig-line" d="M20 158 H60"/>
  <text class="fig-note" x="66" y="162">w<tspan dy="3">0</tspan><tspan dy="-3"></tspan></text>
  <path class="fig-line" d="M20 158 V118"/>
  <text class="fig-note" x="20" y="112" text-anchor="middle">w<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
</svg>
```

```html figure=graph
<svg viewBox="0 0 300 268" role="img" aria-label="One step of batch gradient descent as a chain of four boxes from top to bottom: w and X, then y-hat = Xw, then e = y minus y-hat, with y coming in from the data, then J = the squared length of e over 2N. Solid arrows on the left run forward, down the chain. Dashed arrows on the right run backward, up the chain, each labelled with the factor it multiplies by: e over N from J to e, minus 1 from e to y-hat, X transpose from y-hat to w. They end at the gradient, minus X transpose e over N, highlighted. Below: the update, w minus the learning rate times the gradient.">
  <style>.graph-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .graph-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .graph-tip { fill: var(--accent); }</style>
  <defs><marker id="graph-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="graph-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="graph-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="graph-b0" x="20.5" y="28.5" width="132" height="26" rx="4"/>
  <text class="fig-note" x="86.5" y="45.5" text-anchor="middle">w and X</text>
  <rect class="fig-box" id="graph-b1" x="20.5" y="80.5" width="132" height="26" rx="4"/>
  <text class="fig-note" x="86.5" y="97.5" text-anchor="middle">ŷ = Xw</text>
  <rect class="fig-box" id="graph-b2" x="20.5" y="132.5" width="132" height="26" rx="4"/>
  <text class="fig-note" x="86.5" y="149.5" text-anchor="middle">e = y − ŷ</text>
  <rect class="fig-box" id="graph-b3" x="20.5" y="184.5" width="132" height="26" rx="4"/>
  <text class="fig-note" x="86.5" y="201.5" text-anchor="middle">J = ‖e‖² / (2N)</text>
  <text class="fig-note" x="40" y="16" text-anchor="middle">forward</text>
  <text class="fig-note" x="132" y="16" text-anchor="middle">backward</text>
  <path class="fig-line" d="M50.5 54.5 V80.5" marker-end="url(#graph-arrow)" data-to="graph-b1"/>
  <path class="graph-back" d="M121.5 80.5 V54.5" marker-end="url(#graph-head)" data-to="graph-b0"/>
  <path class="fig-line" d="M50.5 106.5 V132.5" marker-end="url(#graph-arrow)" data-to="graph-b2"/>
  <path class="graph-back" d="M121.5 132.5 V106.5" marker-end="url(#graph-head)" data-to="graph-b1"/>
  <path class="fig-line" d="M50.5 158.5 V184.5" marker-end="url(#graph-arrow)" data-to="graph-b3"/>
  <path class="graph-back" d="M121.5 184.5 V158.5" marker-end="url(#graph-head)" data-to="graph-b2"/>
  <text class="fig-text" x="130" y="71">× Xᵀ</text>
  <text class="fig-text" x="130" y="123">× (−1)</text>
  <text class="fig-text" x="130" y="175">× e / N</text>
  <path class="fig-line" d="M236 145.5 H152.5" marker-end="url(#graph-arrow)" data-to="graph-b2"/>
  <text class="fig-note" x="242" y="149.5">y</text>
  <path class="graph-back" d="M152.5 41.5 H196" marker-end="url(#graph-head)" data-to="graph-g"/>
  <rect class="graph-hi" id="graph-g" x="196.5" y="28.5" width="94" height="26" rx="4"/>
  <text class="fig-text" x="243.5" y="45.5" text-anchor="middle">−Xᵀe / N</text>
  <text class="fig-note" x="243.5" y="16" text-anchor="middle">gradient</text>
  <path class="fig-line" d="M8 228 H292"/>
  <text class="fig-note" x="150" y="252" text-anchor="middle">update: w − rate × gradient</text>
</svg>
```
