---
title: "[Draft] All examples at once: the design matrix and the gradient in matrix form"
date: 2026-11-15
description: "With every example stacked as a row of one matrix, a single product gives all the predictions and a second gives the slope for every weight. Batch gradient descent is those two products and an update, repeated until the slopes are near zero."
---

Post 02 of this week, [Gradient descent for one neuron, derived with the chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/), found how the loss of one example changes with each weight: $\partial L_i / \partial w_j = -e_i \, x_j^{(i)}$. Training uses many examples, and its cost $J$ is the average loss over all of them. Written with matrices, the predictions for all $N$ examples become one product, and the slopes for all the weights become a second one. This is how books, libraries and the rest of this subject write a neuron and its training.

## Why write it with matrices

One prediction is a dot product, $\hat y = w^T x$, with the constant 1 as the first input (post 01, [One neuron for regression: the model and its symbols](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/)). For $N$ examples a program could repeat it in a loop over the rows. The matrix form writes the same work as one product, and a library runs that product as one call:

```java
// one row at a time: N dot products
for (int i = 0; i < n; i++) {
    yHat[i] = dot(w, X[i]);
}
// every row at once, with a matrix library
yHat = X.times(w);
```

Both give the same numbers. The second is called **vectorised**: the loop runs inside compiled library code that works on many numbers at a time ([The dot product and inner products](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/02-inner-products/)). A graphics card runs such a product on thousands of cores at once, which is why deep learning is trained on graphics cards.

It is the difference between a cursor that updates one record at a time and one set-based `UPDATE` over the whole table, which the database runs in bulk.

## The design matrix

Take a small data set with two features and a target:

| Row | $x_1$ | $x_2$ | $y$ |
| --- | --- | --- | --- |
| 1 | 2 | 3 | $-1$ |
| 2 | 3 | 4 | 2 |
| 3 | 4 | 9 | 3 |
| 4 | 5 | 20 | 4 |
| 5 | 6 | 9 | 5 |

```figure
design
The table as the design matrix X and the target vector y. Each row of X is one example with a 1 in front, so X has one more column than the data: the highlighted column of ones.
```

Each example becomes a row of inputs with a 1 in front, $x^{(i)} = [1, x_1^{(i)}, \ldots, x_d^{(i)}]^T$, called the **augmented input**. The $T$ is the transpose, which swaps rows and columns, so this column can be printed on one line as a row ([Writing a system as a matrix, and the three row operations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/)). Stacking these rows gives the **design matrix** $X$. The targets go in a column, the **target vector** $y$, and the weights in a column, the weight vector $w$:

$$
X = \begin{bmatrix} 1 & x_1^{(1)} & \cdots & x_d^{(1)} \\ 1 & x_1^{(2)} & \cdots & x_d^{(2)} \\ \vdots & \vdots & \ddots & \vdots \\ 1 & x_1^{(N)} & \cdots & x_d^{(N)} \end{bmatrix}, \quad y = \begin{bmatrix} y^{(1)} \\ y^{(2)} \\ \vdots \\ y^{(N)} \end{bmatrix}, \quad w = \begin{bmatrix} w_0 \\ w_1 \\ \vdots \\ w_d \end{bmatrix}
$$

Here $N$ is the number of examples, $d$ the number of features, $x_j^{(i)}$ the value of feature $j$ in example $i$, and $y^{(i)}$ the target of example $i$. The bracketed superscript picks the row and the subscript picks the column, as in [One neuron for regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/). In the table, $x_1^{(1)} = 2$, $x_1^{(3)} = 4$, $x_1^{(5)} = 6$, $x_2^{(4)} = 20$, $y^{(4)} = 4$ and $y^{(1)} = -1$.

A matrix's size is written rows by columns. $X$ has one row per example and one column per input, so it is $N \times (d + 1)$, here $5 \times 3$: five examples, two features and the column of ones. Counted the other way, $3 \times 5$ is the size of its transpose $X^T$, the same numbers with rows and columns swapped, which turns up in the gradient below. The vector $y$ is $N \times 1$ and $w$ is $(d + 1) \times 1$: with $d$ features the neuron learns $d + 1$ numbers, so $w_0$ and $w_1$ for one feature, and $w_0$, $w_1$, $w_2$ for two.

$X$ and $y$ come from the data and stay fixed while the neuron trains. Only $w$ changes.

## The column of ones

[One neuron for regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/#fig-neuron) draws the neuron that $X$ feeds, with the constant 1 as its first input and the bias as that input's weight. Each column of $X$ is one of those inputs.

The data has no column $x_0$. It is added when $X$ is built, because the model is $\hat y = w_0 x_0 + w_1 x_1 + \cdots + w_d x_d$, and the bias needs an input to multiply. With $x_0 = 1$ the first term is just $w_0$:

$$
\hat y = w_0 + w_1 x_1 + w_2 x_2 + \cdots + w_d x_d
$$

Three things about this column are easy to mix up.

1. It is always there, in every row and in every data set, whenever the model has a bias. A linear regression always has one.
2. The 1 is the input, not the parameter. The input $x_0$ is always 1; its weight $w_0$ is the bias $b$, learned like every other weight, and it can end up at any value. So the weights $[w_0, w_1, \ldots, w_d]$ are $[b, w_1, \ldots, w_d]$.
3. It is the same column that the closed form solution of linear regression puts in front of the data ([The closed form solution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/)).

Network libraries usually keep the bias apart, as $\hat y = Xw + b$ with $w$ holding only the feature weights: the same calculation, in the second form that [One neuron for regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/) shows.

## Every prediction at once

The predictions for all the examples are one product:

$$
\hat y = Xw
$$

A matrix times a column works row by column: each entry of the result is one row of the matrix times the column, multiplied pair by pair and added ([Writing a system as a matrix, and the three row operations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/#matrix-times-a-column-a-refresher)). Row $i$ of $X$ times $w$ is

$$
w_0 \cdot 1 + w_1 x_1^{(i)} + \cdots + w_d x_d^{(i)}
$$

which is $w^T x^{(i)}$, the prediction for example $i$. So $Xw$ stacks the $N$ predictions in a column, $\hat y$, the same size as $y$.

Try it on the table with a trial weight vector $w = [0, 1, 0]^T$: no bias, a weight of 1 on $x_1$ and 0 on $x_2$, so each prediction should equal that row's $x_1$.

```figure
predict
X times w. Each row of X meets the column w and gives one prediction. Row 4, which holds 1, 5 and 20, gives 5. Under each factor is its size.
```

A product of an $a \times b$ matrix and a $b \times c$ matrix is $a \times c$, and the two inner numbers must match. Here $5 \times 3$ times $3 \times 1$ gives $5 \times 1$: one prediction per example. If the sizes do not fit, the formula is put together wrongly: $wX$, for example, is $3 \times 1$ times $5 \times 3$, and cannot be computed. The notation takes some getting used to, and writing the size under every symbol is the quickest check that a formula holds together.

## The cost as one length

The errors form a vector too, $e = y - \hat y = y - Xw$, one entry per example. With the trial weights:

| Row | $y$ | $\hat y$ | $e = y - \hat y$ | $e^2$ |
| --- | --- | --- | --- | --- |
| 1 | $-1$ | 2 | $-3$ | 9 |
| 2 | 2 | 3 | $-1$ | 1 |
| 3 | 3 | 4 | $-1$ | 1 |
| 4 | 4 | 5 | $-1$ | 1 |
| 5 | 5 | 6 | $-1$ | 1 |
| sum | | | | 13 |

The cost is the average of the losses $L_i = e_i^2 / 2$ of [Gradient descent for one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/). In matrix form:

$$
J(w) = \frac{1}{2N} \sum_{i=1}^{N} e_i^2 = \frac{1}{2N} \lVert y - Xw \rVert^2 = \frac{1}{2N} \, e^T e
$$

The **norm** $\lVert e \rVert = \sqrt{e_1^2 + \cdots + e_N^2}$ is the length of the vector $e$ ([Norms](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/)), so $\lVert e \rVert^2$ is the sum of the squared errors. The product $e^T e$, a row times a column, computes the same sum. Here $\lVert e \rVert^2 = 13$ and $J = 13 / (2 \times 5) = 1.3$.

## The gradient for every weight at once

For one example, [Gradient descent for one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) found $\partial L_i / \partial w_j = -e_i \, x_j^{(i)}$. For the bias, $x_0^{(i)} = 1$ and this is $-e_i$. The cost is the average of the $L_i$, and the derivative of a sum is the sum of the derivatives, so

$$
\frac{\partial J}{\partial w_j} = -\frac{1}{N} \sum_{i=1}^{N} e_i \, x_j^{(i)}
$$

Every weight's slope has this form, and only the feature column changes from one weight to the next.

A matrix product does this for every column at once. The transpose $X^T$ has the columns of $X$ as its rows, so row $j$ of $X^T$ holds feature $j$ for every example. Row $j$ of $X^T$ times $e$ is then $\sum_i x_j^{(i)} e_i$, the sum in the formula. The column of all $d + 1$ slopes, in the order of $w$, is the **gradient** $\nabla J$ (read "nabla J"):

$$
\nabla J = -\frac{1}{N} \, X^T e, \qquad e = y - Xw
$$

```figure
gradient
X transpose times e, then divided by −5. Each row of X transpose is one input across all five examples. The highlighted row, the x1 values, times the errors gives −24, and the slope for w1 is 4.8.
```

The sizes check out: $X^T$ is $(d + 1) \times N$ and $e$ is $N \times 1$, so $X^T e$ is $(d + 1) \times 1$, one slope per weight. In the example the gradient is $(1.4, 4.8, 10.2)$. All three slopes are positive, because all five predictions are too high and every input is positive: raising any weight would raise the cost further. The slope for $w_2$ is the largest because the values of $x_2$ are the largest, which is one reason features are scaled before training ([Scoring a regression network, and making training work](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/), [Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/)).

Many books, and the Machine Learning posts, take the error the other way round, $\hat y - y$, and write

$$
\nabla J = \frac{1}{N} \, X^T (Xw - y)
$$

Since $Xw - y = -e$, this is the same vector. [Gradient descent, derived in full](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/12-gradient-descent-derived-in-full/) builds it entry by entry in that notation.

The update moves every weight against its slope, with the learning rate $\eta$ ([The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/)):

$$
w \leftarrow w - \eta \, \nabla J = w + \frac{\eta}{N} \, X^T e
$$

This one line updates every weight, the bias included (Test yourself 4 works out what it does to the bias). Every weight uses the same $e$, computed from the old $w$, so the weights change together.

## The batch algorithm

Training starts with $w = 0$ (or small random numbers) and repeats three things: compute the errors, compute the gradient, update. It stops when the gradient is shorter than a **tolerance** $\epsilon$ (epsilon), a small number chosen in advance such as 0.001, or after a maximum number of iterations. At the bottom of the cost the slopes are zero, so $\lVert \nabla J \rVert < \epsilon$ means the weights are close to the bottom. In Java, with a small matrix library assumed:

```java
double[] w = new double[d + 1];                      // start at zero
for (int t = 0; t < maxIterations; t++) {
    double[] e = minus(y, times(X, w));              // all N errors
    double[] grad = scale(times(transpose(X), e), -1.0 / n);
    if (norm(grad) < epsilon) break;                 // close enough to the bottom
    w = minus(w, scale(grad, eta));                  // every weight at once
}
```

Each update reads every row of $X$, the whole batch of data, so this is called **batch gradient descent**. With millions of rows, one update costs a pass over all of them. Updating from one row at a time, or from a small group of rows, is stochastic and mini-batch gradient descent, which come in week 4 ([Closed form or gradient descent, and three ways to descend](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/); in this subject, [Batch, stochastic and mini-batch, and SGD worked by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/)).

## Two steps by hand on three houses

A tiny data set predicts the price of a house from its size, in made-up units:

| Size, $x_1$ | Price, $y$ |
| --- | --- |
| 1 | 2 |
| 2 | 4 |
| 3 | 5 |

In matrix form, with the column of ones in front, three examples and two columns make $X$ a $3 \times 2$ matrix:

$$
X = \begin{bmatrix} 1 & 1 \\ 1 & 2 \\ 1 & 3 \end{bmatrix}, \quad y = \begin{bmatrix} 2 \\ 4 \\ 5 \end{bmatrix}, \quad w^{(0)} = \begin{bmatrix} 0 \\ 0 \end{bmatrix}, \quad \eta = 0.1
$$

The superscript on $w$ counts updates: $w^{(0)}$ is the start and $w^{(1)}$ the weights after one update. With $N = 3$, the factor in front of the cost is $1/(2N) = 1/6$. At the start every prediction is 0, so the cost is

$$
J(w^{(0)}) = \frac{1}{6}(2^2 + 4^2 + 5^2) = \frac{45}{6} = 7.5
$$

In the panels below, each row is one house, and the sums of the columns $e$ and $e \cdot x$ are the two entries of $X^T e$.

```figure
step1
Step 1. Every prediction starts at 0, so every error is the full price. The sums 11 and 25 give the gradient, and the new w is highlighted.
```

The gradient and the update are

$$
\begin{aligned}
\nabla J &= -\frac{1}{3}(11, 25) = (-3.667, -8.333) \\
w^{(1)} &= (0, 0) - 0.1 \times (-3.667, -8.333) = (0.367, 0.833)
\end{aligned}
$$

Both slopes are negative because every prediction is too low and every size is positive, so both weights rise.

Before looking at step 2, decide: will both weights rise again, and by more or by less than in step 1?

```figure
step2
Step 2, laid out the same way. The predictions are closer, the errors smaller, and the new w moves less than in step 1.
```

The errors are still all positive, so both weights rise again, by less: the gradient $(-1.633, -3.711)$ is less than half as long as before. The cost after step 1 is $J(w^{(1)}) = 1.510$, about 80 percent below 7.5. After step 2, with $w^{(2)} = (0.530, 1.204)$, the predictions are $(1.734, 2.939, 4.143)$ and $J(w^{(2)}) = 0.322$.

The predictions are kept as the column $Xw$; the row $w^T X^T = (Xw)^T$ holds the same numbers, but only the column keeps $e$, and so the gradient formula, in the right shape.

```figure
lines
The three houses and the line after each step, on the same axes. The error of each house is the line with end ticks from the dot to the line; errors too short to see are left out. The errors shrink with each step, and the best line passes close to all three.
```

The best line for these houses is $\hat y = 0.667 + 1.5\,x$, with $J = 0.028$. The cost cannot reach 0, because the three points do not lie on one line. The closed form finds it in one calculation ([The closed form solution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/)); gradient descent walks to it. The cost falls fast at first and then slowly: 7.5, 1.510, 0.322, 0.086, 0.039, 0.030, 0.028.

## The walk on the cost surface

```figure
walk
Gradient descent on a made-up cost with two weights, seen from above as rings of equal cost. Each step crosses its ring at a right angle, and the walk stops short of the best point.
```

The cost $J$ is a function of the weights. With one weight it is a curve, and for a linear neuron with squared error it is a bowl with one lowest point; post 04 draws it, with the steps shrinking near the bottom ([The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/)).

With two weights, $w_0$ and $w_1$, the cost is a surface over a plane. Seen from above, it is drawn as **contours**, rings that join weights of equal cost, like the height lines of a map. The gradient points straight across the rings, uphill, so each step leaves its ring at a right angle, downhill. The rings are usually stretched: the cost is steep in one direction and shallow in the other. The walk creeps along the shallow direction; with a larger learning rate it also zigzags across the steep one ([The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/)). The figure is a made-up bowl, stretched, with a learning rate large enough for the zigzag to show.

The walk stops where the tolerance or the iteration limit says, short of the best point, and how far short depends on $\epsilon$. On the three houses the walk stops very close to the best point, and its cost already matches the best to four decimal places (Test yourself 5).

## One step as a computational graph

```figure
graph
One update as a chain. The solid arrows run forward and compute the cost. The dashed arrows run backward, each multiplying by the local derivative written beside it, and end at the gradient.
```

A **computational graph** draws a calculation as a chain of values, each computed from the ones before it. The forward pass runs down the chain: $\hat y = Xw$, then $e = y - \hat y$, then $J = \lVert e \rVert^2 / (2N)$. The backward pass runs back up, multiplying by one local derivative at each link, as the chain rule says: $e / N$ from $J$ to $e$ (since $\partial J / \partial e_i = e_i / N$), $-1$ from $e$ to $\hat y$, and $X^T$ from $\hat y$ to $w$, which adds over the examples, each error times its own inputs. The product is $X^T \cdot (-1) \cdot e / N = -X^T e / N$, the gradient. These are the three local derivatives of [Gradient descent for one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/), $e_i$, $-1$ and $x_i$, now for all the examples at once: the $1/N$ comes from averaging, and $X^T$ does the adding. A deep network has a longer chain, one block per layer, and the backward pass through all of them is backpropagation ([Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/)), taken through the layers in week 6 (worked by hand in week 7). Libraries build the graph as the forward pass runs and do the backward pass for you, as [The perceptron rule against gradient descent, and one neuron trained in TensorFlow](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/) shows.

## What to remember

- The design matrix $X$ has one row per example, with a 1 in front: $N \times (d + 1)$. The targets $y$ are $N \times 1$ and the weights $w$ are $(d + 1) \times 1$.
- The input $x_0$ is always 1. Its weight $w_0$ is the bias, and it is learned.
- All predictions: $\hat y = Xw$. All errors: $e = y - Xw$. The cost: $J = \lVert e \rVert^2 / (2N)$.
- The gradient is $\nabla J = -X^T e / N$. Entry $j$ is minus the average of error times feature $j$. Written with $\hat y - y$, it is $X^T (Xw - y) / N$, the same vector.
- Batch gradient descent: $w \leftarrow w + \eta X^T e / N$, reading every row each time, until $\lVert \nabla J \rVert < \epsilon$ or an iteration limit.
- Write the size under every factor. The inner numbers must match.

## Test yourself

1. Four examples with features $(x_1, x_2)$ of $(1, 0)$, $(2, 1)$, $(0, 3)$, $(1, 1)$ and targets 3, 5, 4, 2. Write $X$ and $y$. With $w = [1, 1, 1]^T$, work out $\hat y$, $e$, $J$ and $\nabla J$, then one update with $\eta = 0.1$.
2. A data set has $N = 1000$ examples and $d = 20$ features. Give the sizes of $X$, $w$, $Xw$, $X^T$ and $\nabla J$. Which of $wX$, $Xw$, $X^T e$ and $e X^T$ can be computed?
3. To save memory, someone drops the column of ones from $X$, since every entry in it is the same. What can the model no longer do? For the three houses, the best line without a bias is $\hat y = 1.786\,x$ with $J = 0.060$. Compare it with the best line with a bias.
4. Show from $\nabla J = -X^T e / N$ that the slope for $w_0$ is minus the mean error ([Gradient descent for one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) gives the one-example version). Check it against step 1 of the houses. If most predictions are too high, which way does the bias move?
5. On the three houses, the loop with $\epsilon = 0.001$ stops after 12 updates at $(0.662, 1.502)$, not at the best $(0.667, 1.5)$. Why? What changes with $\epsilon = 0.0001$?
6. Draw from memory the computational graph of one update: the four values of the forward pass, the three backward links with their local derivatives, and where the gradient comes out.

> **Answers.**
>
> 1. $X$ has rows $(1, 1, 0)$, $(1, 2, 1)$, $(1, 0, 3)$, $(1, 1, 1)$ and $y = (3, 5, 4, 2)$. Then $\hat y = (2, 4, 4, 3)$, $e = (1, 1, 0, -1)$, $J = 3 / 8 = 0.375$ and $X^T e = (1, 2, 0)$. So the gradient and the new weights are
>
> $$
> \begin{aligned}
> \nabla J &= -\frac{1}{4}(1, 2, 0) = (-0.25, -0.5, 0) \\
> w &= (1, 1, 1) - 0.1 \times (-0.25, -0.5, 0) = (1.025, 1.05, 1)
> \end{aligned}
> $$
>
> The weight of $x_2$ does not move, because its errors cancel. The new cost is 0.347.
>
> 2. $X$ is $1000 \times 21$, $w$ is $21 \times 1$, $Xw$ is $1000 \times 1$, $X^T$ is $21 \times 1000$ and $\nabla J$ is $21 \times 1$. $Xw$ and $X^T e$ can be computed. $wX$ is $21 \times 1$ times $1000 \times 21$, and $e X^T$ is $1000 \times 1$ times $21 \times 1000$: in both the inner numbers differ.
> 3. Without the column of ones there is no bias, so every prediction is 0 when all the features are 0: every line must pass through the origin. For the houses the best line through the origin has $J = 0.060$, more than twice the 0.028 of the best line with a bias, $0.667 + 1.5\,x$. The column holds no information about the data, but it gives the model a parameter it needs.
> 4. The first row of $X^T$ is all ones, so the first entry of $X^T e$ is $e_1 + \cdots + e_N$, and the slope is $-(1/N)\sum_i e_i$, minus the mean error. In step 1 the errors are 2, 4 and 5, so the slope is $-11/3 = -3.667$, as in the panel. If most predictions are too high, the errors $y - \hat y$ are mostly negative, the slope is positive, and the update lowers the bias.
> 5. The loop stops as soon as the gradient is shorter than $\epsilon$, which happens near the bottom and not exactly at it. The last part of the walk runs along the shallow direction of the bowl, where the slope is small. With $\epsilon = 0.0001$ the loop runs 167 updates and stops at $(0.666, 1.500)$: closer, at the cost of many more steps.
> 6. Forward, down the chain: $w$ and $X$, then $\hat y = Xw$, then $e = y - \hat y$ (with $y$ from the data), then $J = \lVert e \rVert^2 / (2N)$. Backward, up the chain: from $J$ to $e$ multiply by $e / N$, from $e$ to $\hat y$ by $-1$, and from $\hat y$ to $w$ by $X^T$. The gradient $-X^T e / N$ comes out at $w$, and the update is $w - \eta \nabla J$.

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
