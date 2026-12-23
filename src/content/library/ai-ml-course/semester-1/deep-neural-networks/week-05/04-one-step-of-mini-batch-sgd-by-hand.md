---
title: "One step of mini-batch SGD, by hand"
date: 2026-11-29
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Walking through one weight update of mini-batch gradient descent on a three-class softmax model, with every matrix written out."
---

Over the last three posts we built the pieces of a multi-class model one at a time: a [weight matrix that turns inputs into logits](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/), [softmax that turns logits into probabilities](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/), and [categorical cross-entropy that scores how wrong those probabilities are](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/). Training is the loop that connects them: take a small batch of examples, push them forward through the model, compare the output with the labels, and move every weight a little downhill. This post works through that loop once, by hand, so you can see what each matrix holds, why every shape fits, and whether the step actually helped.

The same loop appeared twice before in simpler models: [one step of gradient descent for linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/05-one-step-by-hand/) and [one step for a single sigmoid neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/). The structure here is the same, with more outputs.

## The iteration at a glance

One iteration of training has four stages.

1. **Forward pass.** Multiply the batch by the weights to get logits (one score per class). Apply softmax to each row to get probabilities.
2. **Error.** Subtract the one-hot labels from the probabilities, entry by entry.
3. **Gradient.** Multiply the transposed batch by the error and average over the batch. The result, $\nabla J$, holds one slope per weight.
4. **Update.** Move each weight against its slope, scaled by the learning rate $\eta$. The new $W$ becomes the $W$ of the next iteration.

```figure
graph
One iteration as a computational graph, forward on the left and backward on the right.
```

The computational graph is a chain of values, the same idea first drawn for [linear regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/). Solid arrows run forward from the inputs to the loss. Dashed arrows run backward from the error to the new weights; there, "eta" is $\eta$ and "grad" is the gradient. Notice that the backward path starts at the error $E$, not at the loss $J$: the slope of each example's loss with respect to its logits turns out to be exactly its row of $E$. We will derive that later in this post.

## Mini-batch, iterations and epochs

[Mini-batch gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/) updates the weights once after each batch of $B$ examples, using the average gradient of that batch. When $B = N$ (every example at once) it is batch gradient descent. When $B = 1$ it is stochastic gradient descent, SGD. Mini-batch with a small $B$ is often called SGD too, which is why the title of this post says "mini-batch SGD."

An **iteration** is one update of the weights, from one mini-batch. An [epoch](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/) is one pass over all $N$ examples:

$$
\text{iterations per epoch}
= \left\lceil \frac{N}{B} \right\rceil
$$

The brackets mean round up to the next whole number. If the last batch is not full, it still gets its own update. (Some programs drop that smaller batch instead, in which case you round down.)

A concrete count: with $N = 60{,}000$ images and $B = 128$, one epoch takes $\lceil 60000 / 128 \rceil = 469$ iterations. Of those, 468 batches are full and the last holds $60000 - 468 \times 128 = 96$ images. Ten epochs of training: 4,690 weight updates.

The update rule for one mini-batch is:

$$
\begin{aligned}
W^{(t+1)} = W^{(t)}
&- \frac{\eta}{B} \, X_B^T \\
&\quad \left( \hat{Y}_B - Y_B \right)
\end{aligned}
$$

Here $t$ counts iterations starting from 0, so $W^{(0)}$ is the starting weights and $W^{(t)}$ is what the weights look like before iteration $t$. $\eta$ (eta) is the learning rate. $X_B$ is the batch's input matrix, $B \times (d{+}1)$, with a leading 1 in each row for the bias. $\hat{Y}_B$ is the predicted probabilities and $Y_B$ the one-hot labels, both $B \times K$. $W$ is $(d{+}1) \times K$, one column per class.

Only one batch is in memory at a time, so a data set larger than memory can still be trained on (batches are read from disk), as long as $B$ is smaller than $N$.

### Batch size in practice

Batch size is a choice. The table gives the usual pattern, as a rule of thumb; nothing in it is computed in this post, and a given model may behave differently.

| Batch size | Gains | Costs |
| --- | --- | --- |
| Small, 32 to 64 | Fast iterations, many updates per epoch, often does well on new data | Noisy gradients, graphics card partly idle |
| Medium, 128 to 256 | A balance; the usual starting point | May need tuning |
| Large, 512 to 1024 | Steady gradients, graphics card fully used, fast epochs | More memory, fewer updates per epoch, often needs more epochs, may do worse on new data |

## The setup: four points, three classes

We will work with four tiny examples, three classes, and two features. That gives us $K = 3$, $d = 2$, $N = 4$. The learning rate is $\eta = 0.1$ and the batch size is $B = 2$, so there are 2 iterations per epoch.

| Example | $x_1$ | $x_2$ | Class |
| --- | --- | --- | --- |
| 1 | 1 | 2 | 1 |
| 2 | 2 | 1 | 2 |
| 3 | 2 | 3 | 1 |
| 4 | 3 | 2 | 3 |

The class of an example is its label: the answer the model must learn to give.

As matrices, with the [design matrix](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/) $X$ carrying a constant 1 in front for the bias, and the one-hot matrix $Y$ carrying a single 1 per row in the column of the true class:

$$
X = \begin{bmatrix}
1 & 1 & 2 \\
1 & 2 & 1 \\
1 & 2 & 3 \\
1 & 3 & 2
\end{bmatrix}
$$

$$
Y = \begin{bmatrix}
1 & 0 & 0 \\
0 & 1 & 0 \\
1 & 0 & 0 \\
0 & 0 & 1
\end{bmatrix}
$$

Both are $4 \times 3$, but for different reasons: $X$ has three columns because there is a bias plus two features; $Y$ has three columns because there are three classes.

The starting weights:

$$
W^{(0)} = \begin{bmatrix}
0.1 & -0.1 & 0.2 \\
0.2 & 0.1 & -0.1 \\
-0.1 & 0.2 & 0.1
\end{bmatrix}
$$

The rows correspond to the bias, $x_1$ and $x_2$. The columns correspond to classes 1, 2 and 3.

```figure
setup
The network with inputs 1, x1 and x2 connected to logits z1, z2 and z3, and the starting weight matrix with column 1 highlighted.
```

Why is $W$ a $3 \times 3$ matrix? Two separate reasons. It has three rows because each class's output neuron needs a bias and one weight per feature ($1 + d$). It has three columns because there are three classes, each with its own logit. If there were four features instead of two, $W$ would be $5 \times 3$.

Must starting weights lie between 0 and 1? No. They are small random numbers of either sign, for example drawn from a normal distribution with mean 0 and standard deviation 0.01, [as in the Iris code](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/) later this week. The reason they should be small is that large weights produce large logits (unless the inputs are tiny), and softmax then puts nearly all probability on one class picked by chance. That is a confidently wrong start, and the first iterations are spent undoing it.

Starting at exactly zero works for this model, which has no hidden layer, [just as it did for the single neuron in week 4](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/). It fails once there are hidden layers, because [neurons in the same layer all stay alike](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/#starting-weights).

For the first mini-batch we take examples 1 and 2. In practice, the rows are shuffled at the start of each epoch, so which two come first is random. Here we use the original order so the numbers are easy to follow.

$$
X_B = \begin{bmatrix}
1 & 1 & 2 \\
1 & 2 & 1
\end{bmatrix}
$$

$$
Y_B = \begin{bmatrix}
1 & 0 & 0 \\
0 & 1 & 0
\end{bmatrix}
$$

## Step 1: the logits

The logits are $Z_B = X_B W^{(0)}$. Each entry is the dot product of one row of $X_B$ with one column of $W^{(0)}$: multiply pair by pair and add.

```figure
logits
The product of X_B and W(0) giving Z_B, with row 2 of X_B, column 2 of W(0) and the resulting entry 0.3 highlighted.
```

Example 1 has the input row $(1, 1, 2)$:

$$
\begin{aligned}
z_1 &= 0.1 + 0.2 - 0.2 \\
    &= 0.1 \\
z_2 &= -0.1 + 0.1 + 0.4 \\
    &= 0.4 \\
z_3 &= 0.2 - 0.1 + 0.2 \\
    &= 0.3
\end{aligned}
$$

Example 2 has the input row $(1, 2, 1)$:

$$
\begin{aligned}
z_1 &= 0.1 + 0.4 - 0.1 \\
    &= 0.4 \\
z_2 &= -0.1 + 0.2 + 0.2 \\
    &= 0.3 \\
z_3 &= 0.2 - 0.2 + 0.1 \\
    &= 0.1
\end{aligned}
$$

$$
Z_B = \begin{bmatrix}
0.1 & 0.4 & 0.3 \\
0.4 & 0.3 & 0.1
\end{bmatrix}
$$

The first term of every sum is the bias, the top row of $W^{(0)}$, multiplied by the leading 1 in the input. So there is no separate "$+ b$": the column of ones in $X_B$ already brings the bias in.

Check the sizes: $2 \times 3$ times $3 \times 3$ gives $2 \times 3$. One row per example, one column per class.

Example 1's largest logit is in class 2, but its true class is 1. Example 2's largest logit is in class 1, but its true class is 2. The untrained model is wrong on both.

## Step 2: softmax on each row

Each row gets [softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) on its own: one row is one example, and it needs its own three probabilities adding to 1.

Example 1, with logits $(0.1, 0.4, 0.3)$:

$$
\begin{aligned}
e^{0.1} &= 1.105 \\
e^{0.4} &= 1.492 \\
e^{0.3} &= 1.350 \\
\text{sum} &= 3.947
\end{aligned}
$$

$$
\begin{aligned}
\hat{y}^{(1)} &= \left(
  \tfrac{1.105}{3.947},\;
  \tfrac{1.492}{3.947},\;
  \tfrac{1.350}{3.947}
\right) \\
&= (0.280,\; 0.378,\; 0.342)
\end{aligned}
$$

The superscript in brackets on $\hat{y}$ means which example. On $W$, the superscript means which iteration.

Example 2 has the same three logits in a different order, $(0.4, 0.3, 0.1)$, so it gets the same three probabilities rearranged: $(0.378, 0.342, 0.280)$.

$$
\hat{Y}_B = \begin{bmatrix}
0.280 & 0.378 & 0.342 \\
0.378 & 0.342 & 0.280
\end{bmatrix}
$$

Rows are examples, columns are classes. That holds for $Z_B$, $\hat{Y}_B$, $Y_B$ and the error in step 3. In $X_B$ the rows are examples too, but the columns are the inputs.

What would change if we used all four rows at once instead of two? The matrices would have $B = 4$ rows instead of 2, but every formula stays the same with $B$ in place of 2. That is how one update rule covers [all three kinds of gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/): batch ($B = N$), stochastic ($B = 1$) and mini-batch (anything in between).

Now we can compute the [loss](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/) on this batch. The categorical cross-entropy for each example is minus the log of the probability assigned to the true class. Here $\log$ means the natural logarithm.

$$
\begin{aligned}
J &= \tfrac{1}{2}(-\log 0.280
  - \log 0.342) \\
&= \tfrac{1}{2}(1.273 + 1.073) \\
&= 1.173
\end{aligned}
$$

For comparison, a blind guess that assigns $\frac{1}{3}$ to every class would give $\log 3 = 1.099$. So the untrained model is doing a little worse than guessing.

## Step 3: the error and the gradient

The error is predictions minus labels, entry by entry:

$$
\begin{aligned}
E &= \hat{Y}_B - Y_B \\
&= \begin{bmatrix}
-0.720 & 0.378 & 0.342 \\
0.378 & -0.658 & 0.280
\end{bmatrix}
\end{aligned}
$$

In each row, the 1 from the one-hot label is subtracted in the column of the true class: $0.280 - 1 = -0.720$ for example 1, $0.342 - 1 = -0.658$ for example 2. That entry is negative (this class's probability should go up) and the others are positive (those should go down). Every row adds to 0, because both $\hat{y}$ and the one-hot $y$ add to 1.

The error $E$ is not the loss. It is the slope of the loss with respect to the logits, as we will show below.

The transpose of $X_B$ swaps rows and columns, so its rows are the inputs (bias, $x_1$, $x_2$) and its columns are the two examples:

$$
X_B^T = \begin{bmatrix}
1 & 1 \\
1 & 2 \\
2 & 1
\end{bmatrix}
$$

The gradient is $X_B^T E$ divided by $B = 2$:

$$
\begin{aligned}
&\nabla J \\
&= \tfrac{1}{2} \begin{bmatrix}
-0.342 & -0.280 & 0.622 \\
0.036 & -0.938 & 0.902 \\
-1.062 & 0.098 & 0.964
\end{bmatrix} \\[4pt]
&= \begin{bmatrix}
-0.171 & -0.140 & 0.311 \\
0.018 & -0.469 & 0.451 \\
-0.531 & 0.049 & 0.482
\end{bmatrix}
\end{aligned}
$$

The gradient has the same layout as $W$: rows for bias, $x_1$, $x_2$, and columns for classes 1, 2, 3. The entry for input $j$ and class $k$ is the slope of the batch loss with respect to that weight: the average, over the batch, of input $j$ times class $k$'s error.

```figure
gradient
Half of X_B transpose times E, with the x1 row of X_B transpose, column 1 of E and the resulting gradient entry 0.018 highlighted.
```

That highlighted entry, 0.018, comes from: example 1 has $x_1 = 1$ and class 1 error $-0.720$; example 2 has $x_1 = 2$ and class 1 error $0.378$:

$$
\begin{aligned}
&\tfrac{1}{2}(1 \cdot (-0.720)
  + 2 \cdot 0.378) \\
&= \tfrac{1}{2}(0.036) = 0.018
\end{aligned}
$$

Check the sizes: $3 \times 2$ times $2 \times 3$ gives $3 \times 3$, the shape of $W$. It must, because the gradient is subtracted from $W$ entry by entry. The inner dimension, 2, is the number of examples: the matrix product adds over it. So $X_B^T E$ sums over the batch, and dividing by $B$ makes it an average.

Is $\nabla$ the same as delta? No. $\nabla J$, read "nabla J," is the gradient of $J$: all its slopes together, one per weight. $\Delta$ (capital delta) means a change in a quantity, as in $\Delta W = W^{(1)} - W^{(0)}$. The two meet in the update: $\Delta W = -\eta \nabla J$.

## Step 4: the update

$$
\begin{aligned}
&W^{(1)} = W^{(0)} - 0.1 \, \nabla J \\
&= \begin{bmatrix}
0.117 & -0.086 & 0.169 \\
0.198 & 0.147 & -0.145 \\
-0.047 & 0.195 & 0.052
\end{bmatrix}
\end{aligned}
$$

One entry in full: the bias of class 1 was $0.1$, its gradient is $-0.171$, so $0.1 - 0.1 \times (-0.171) = 0.117$. Each weight moves against its slope, by a tenth of it. A negative slope raises the weight; a positive slope lowers it.

```figure
update
The new weights W(1), each cell showing its change from W(0) and an arrow for the direction, with the class 1 column highlighted.
```

Look at the class 1 column: the bias goes up by 0.017, the $x_1$ weight drops by 0.002, the $x_2$ weight goes up by 0.053. Example 1, whose true class is 1, has inputs $x_1 = 1$ and $x_2 = 2$. Its class 1 logit rises by (using the changes to four decimals):

$$
\begin{aligned}
&0.0171 - 0.0018 \\
&+ 2 \times 0.0531 = 0.1215
\end{aligned}
$$

That takes the class 1 logit from 0.1 to 0.222.

Meanwhile, in the class 2 column, the $x_1$ weight goes up by 0.047. Example 2, whose true class is 2, has $x_1 = 2$, so it benefits twice over.

In general, each example adds to column $k$'s change its input row times $(y_k - \hat{y}_k)$: the update pushes the weights of class $k$ towards the examples of class $k$ and away from the others.

## Checking the step

Before looking at the numbers, try to predict: should the loss on these two examples fall after the update? Should the model now classify them correctly?

```figure
helped
The probability given to each example's true class, before and after the step, with the batch loss falling from 1.173 to 1.071. The dashed line is a blind guess, one third.
```

Recomputing with $W^{(1)}$ on the same two examples (the last column holds the probabilities):

| Example | Logits | Softmax |
| --- | --- | --- |
| 1 | 0.222, 0.451, 0.127 | 0.316, 0.397, 0.287 |
| 2 | 0.467, 0.403, $-0.070$ | 0.396, 0.372, 0.232 |

$$
\begin{aligned}
J &= \tfrac{1}{2}(
  -\log 0.3156 \\
  &\quad - \log 0.3718) \\
&= \tfrac{1}{2}(1.153 + 0.989) \\
&= 1.071
\end{aligned}
$$

The loss fell, from 1.173 to 1.071. But no predicted class changed: example 1 still has its largest probability at class 2, and example 2 still at class 1. Both are still near $\frac{1}{3}$. One small step moves the weights only a little. The loss on all four examples together went from 1.272 to 1.263.

A step lowers the loss on its own batch when $\eta$ is small enough. The loss on the other examples may go either way.

## Why no log appears in the gradient

The loss involves a logarithm, but step 3 had none. Was [categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/) really used? Yes, through its gradient, which is all gradient descent needs. The log is there in the numbers 1.173 and 1.071. It cancels when the loss is differentiated.

Here is why. For one example whose true class is $t$ (here $t$ names a class; it does not count iterations), the loss is $\ell = -\log \hat{y}_t$. Writing the softmax out, and using the fact that the log of a fraction is the log of the top minus the log of the bottom, with $\log e^{z_t} = z_t$:

$$
\begin{aligned}
\ell &= -\log \frac{e^{z_t}}
  {\sum_c e^{z_c}} \\
&= -z_t + \log \sum_{c=1}^{K} e^{z_c}
\end{aligned}
$$

Now take the [partial derivative](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/) with respect to one logit $z_k$, holding the others fixed:

- The first term, $-z_t$, has slope $-1$ when $k = t$ and 0 otherwise. That is $-y_k$ for the one-hot label.
- The second term is $\log u$ where $u = \sum_c e^{z_c}$. The slope of $\log u$ in $u$ is $1/u$. By the [chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/), multiply by the slope of $u$ in $z_k$. Only one term of the sum contains $z_k$, so that slope is $e^{z_k}$.

Putting both pieces together:

$$
\begin{aligned}
\frac{\partial \ell}{\partial z_k}
&= -y_k + \frac{e^{z_k}}
  {\sum_c e^{z_c}} \\
&= \hat{y}_k - y_k
\end{aligned}
$$

The fraction is [softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) again. The log is gone; prediction minus label is all that remains.

For example 1: $(0.280 - 1,\; 0.378,\; 0.342)$ $= (-0.720,\; 0.378,\; 0.342)$, which is row 1 of $E$.

The last link, from logit to weight. Each logit is a linear function of the weights:

$$
\begin{aligned}
z_k = w_{0,k} &+ w_{1,k} x_1 \\
               &+ w_{2,k} x_2
\end{aligned}
$$

Only $z_k$ contains $w_{j,k}$. The slope of $z_k$ with respect to $w_{j,k}$ is $x_j$ (with $x_0 = 1$ for the bias). By the chain rule:

$$
\frac{\partial \ell}{\partial w_{j,k}}
= x_j \, (\hat{y}_k - y_k)
$$

The batch loss is the average of the individual losses, so its slope is the average of their slopes. The product $X_B^T E$ sums $x_j (\hat{y}_k - y_k)$ over the examples. Dividing by $B$ gives step 3's formula:

$$
\nabla J = \frac{1}{B} \,
X_B^T (\hat{Y}_B - Y_B)
$$

This "error times input" form appears in three models:

- Linear output with [squared error](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) (which uses the half in front; there the error is $y - \hat{y}$, with a plus in the update, the same step).
- Sigmoid with [binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/).
- Softmax with categorical cross-entropy.

The reason is the same in the last two cases: the slope of the output function (sigmoid or softmax) cancels against the slope of the log in the loss. For a linear output, that slope is 1, so there is nothing to cancel. This cancellation depends on the pairing. Squared error on a sigmoid output, for instance, keeps an extra factor of $\hat{y}(1 - \hat{y})$.

## The training loop in Java

Here is the full loop. It assumes a small matrix library for multiply, transpose and so on.

```java
double[][] W = randomNormal(d + 1, K, 0.0, 0.01);   // small random start
for (int epoch = 0; epoch < epochs; epoch++) {
    shuffle(rows, random);                         // a new order every epoch
    for (Batch b : batches(rows, B)) {             // ceil(N / B) batches
        double[][] Z = times(b.X, W);              // logits, B x K
        double[][] Yhat = softmaxEachRow(Z);       // probabilities, B x K
        double[][] E = minus(Yhat, b.Y);           // error, B x K
        double[][] grad = scale(times(transpose(b.X), E), 1.0 / b.size());
        W = minus(W, scale(grad, eta));            // one iteration
    }
    // optional: compute the loss on all rows to watch progress
}
```

The division is by `b.size()`, not a fixed `B`, so that the last (possibly smaller) batch is still an average. The loss itself is not needed inside the loop: the update uses only the gradient. The loss is computed separately to watch it fall.

## The whole run in NumPy

The same four steps, the same four points and the same $W^{(0)}$, with the first batch matching the hand calculation above.

```python
import numpy as np

def softmax(Z):
    Z = Z - np.max(Z, axis=1, keepdims=True)      # largest logit of each row
    exps = np.exp(Z)
    return exps / np.sum(exps, axis=1, keepdims=True)   # each row adds to 1

def loss(X, Y, W):
    Y_hat = softmax(X @ W)
    return -np.mean(np.sum(Y * np.log(Y_hat), axis=1))

X = np.array([[1, 1, 2], [1, 2, 1], [1, 2, 3], [1, 3, 2]])
labels = np.array([1, 2, 1, 3])
K = 3
Y = np.eye(K)[labels - 1]                         # one-hot rows, (N, K)
W = np.array([[0.1, -0.1, 0.2],
              [0.2, 0.1, -0.1],
              [-0.1, 0.2, 0.1]])                  # (d+1, K)
eta, B, epochs = 0.1, 2, 100

for epoch in range(epochs):
    for start in range(0, len(X), B):
        X_B = X[start:start + B]
        Y_B = Y[start:start + B]
        before = loss(X_B, Y_B, W)
        Y_hat = softmax(X_B @ W)                  # (B, K)
        grad = X_B.T @ (Y_hat - Y_B) / len(X_B)   # (d+1, K), same as W
        W = W - eta * grad
        if epoch == 0:
            print(f"batch loss {before:.4f} -> {loss(X_B, Y_B, W):.4f}")
            print(np.round(W, 3))

print(f"after {epochs} epochs, J on all: {loss(X, Y, W):.4f}")
pred = np.argmax(softmax(X @ W), axis=1) + 1      # classes count from 1
print("predicted:", pred, "true:", labels)
```

It prints:

```text
batch loss 1.1729 -> 1.0712
[[ 0.117 -0.086  0.169]
 [ 0.198  0.147 -0.145]
 [-0.047  0.195  0.052]]
batch loss 1.4539 -> 1.0895
[[ 0.132 -0.131  0.199]
 [ 0.209  0.034 -0.044]
 [ 0.018  0.081  0.101]]
after 100 epochs, J on all: 0.3014
predicted: [1 2 1 3] true: [1 2 1 3]
```

The first line of output is 1.1729 and 1.0712, our hand-computed 1.173 and 1.071 with one more decimal. The first matrix printed is $W^{(1)}$. The second pair of lines comes from the batch of examples 3 and 4, starting from $W^{(1)}$.

After 100 epochs (200 updates), all four training points are classified correctly and the loss is 0.3014, down from 1.272. That says nothing about new points; [generalising is a separate question](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/). After just the first epoch, all four points are called class 1, only 2 of 4 correct, with a loss of 1.138 on all four.

Here is a line-by-line map from the steps to the code.

| Step | Code |
| --- | --- |
| Logits, softmax | `softmax(X_B @ W)` |
| Error | `Y_hat - Y_B` |
| Gradient | `X_B.T @ (...) / len(X_B)` |
| Update | `W = W - eta * grad` |
| Predicted class | `np.argmax(..., axis=1) + 1` |

A few details worth noting:

- `@` is the matrix product. `*` is entry-by-entry multiplication.
- `np.eye(K)[labels - 1]` picks rows of the identity matrix by class number, giving one-hot rows. The $-1$ is because Python counts from 0.
- `axis=1` means "along each row, across the classes." `keepdims=True` keeps the row sums as a column ($B \times 1$), so each row is divided by its own sum.
- Subtracting the [largest logit first](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) leaves the output unchanged but prevents overflow.
- In the loss, `Y * np.log(Y_hat)` keeps one entry per row (the rest are multiplied by 0). Sum over classes, mean over examples, minus sign.
- There is [no clip before the log](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/) here because probabilities never come near 0 with these small weights. A general program clips, or works directly from the logits.
- `len(X_B)`, not `B`, so the code is correct for a smaller last batch too.
- Rows are taken in order here so the numbers match the hand work. Real training shuffles each epoch: `order = rng.permutation(len(X))`, then batches cut from `order`, with `rng = np.random.default_rng(0)`.

### Slips and what each one does

Each of these was tried on the program above.

| Slip | What happens |
| --- | --- |
| `argmin` for `argmax` | Training is the same, but the least likely class is picked: 0 of 4 right |
| `W + eta * grad` | Climbs: batch loss 1.1729 to 1.2888 |
| `Y_B - Y_hat` with the minus kept | The same climb |
| No minus in the loss | Prints $-1.1729$; the weights are still right |
| `axis=0` in the softmax sum | Columns add to 1, not rows; first loss printed 0.7994 |
| Transpose missing from $X_B$ | Error: sizes $2 \times 3$ and $2 \times 3$ do not fit |
| `keepdims=True` left out | Error: sizes (2, 3) and (2,) do not fit |
| No division by `len(X_B)` | A step $B$ times too large |

Note that `Y_B - Y_hat` is correct only if you also flip the minus sign in the update to a plus. And leaving out `keepdims` when $B$ happens to equal $K$: no error is raised, but the numbers are wrong, because the shapes happen to fit.

## What happens next, and when to stop

The second iteration takes the next mini-batch (examples 3 and 4) with $W^{(1)}$ and runs the same four steps. Nothing needs to be set up again. That finishes the first epoch.

At the start of the next epoch, the rows are shuffled and cut into two new batches. The pairs differ from epoch to epoch.

A step serves its own batch. After the second iteration, the loss on examples 1 and 2 is 1.186 (up from 1.071), while the loss on all four went from 1.263 to 1.138.

When does it stop? The step itself never says. You choose a rule in advance:

- A fixed number of epochs.
- Stop when the loss falls by less than a small amount from one epoch to the next.
- Early stopping: hold back a [validation set](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/), rows not used for training. Compute the loss on it after each epoch. Stop when it starts to rise (in practice, when it has not improved for a few epochs). Keep the weights from the best epoch.

These are the [same rules as for one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/#when-to-stop).

A [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/) uses the trained weights on a new example. The [last post of this week](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/) joins all the pieces and builds the Iris model in TensorFlow.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $N$, $B$ | "capital N," "capital B": examples in the data set, examples in one mini-batch |
| $K$, $d$ | "capital K," "d": number of classes, number of features |
| $\lceil N/B \rceil$ | "the ceiling of N over B": round up |
| $\eta$ | "eta": the learning rate |
| $W^{(t)}$ | "W at t": the weights after $t$ iterations, $(d{+}1) \times K$ |
| $X_B$ | "X B": the batch's inputs, $B \times (d{+}1)$ |
| $Z_B$ | "Z B": the batch's logits, $B \times K$ |
| $Y_B$, $\hat{Y}_B$ | "Y B," "Y hat B": one-hot labels, predicted probabilities, $B \times K$ |
| $E$ | "capital E": the error, $\hat{Y}_B - Y_B$ |
| $X_B^T$ | "X B transpose": rows and columns swapped |
| $J$, $\ell$ | "J," "ell": average loss of the batch, loss of one example |
| $\nabla J$ | "nabla J": the gradient, one slope per weight, the shape of $W$ |
| $\Delta W$ | "delta W": the change in $W$ |
| $\hat{y}^{(i)}$ | "y hat of example i": its row of probabilities |
| $w_{j,k}$ | "w j k": weight of input $j$ for class $k$ |
| $z_k$, $z_t$ | "z k," "z t": logit of class $k$, of the true class |
| $\frac{\partial \ell}{\partial z_k}$ | "the partial derivative of ell with respect to z k": slope of the loss in one logit |

## What to remember

- One iteration: $Z_B = X_B W$; softmax on each row; $E = \hat{Y}_B - Y_B$; $\nabla J = \frac{1}{B} X_B^T E$; new $W$ is $W - \eta \nabla J$.
- Iteration = one update from one mini-batch. Epoch = one pass over the data = $\lceil N/B \rceil$ iterations.
- Shapes: $X_B$ is $B \times (d{+}1)$. $Z_B$, $\hat{Y}_B$, $E$ are $B \times K$. $\nabla J$ is $(d{+}1) \times K$, the shape of $W$.
- Rows are examples, columns are classes.
- Slope of the loss through softmax, in the logits: $\hat{y} - y$. No log left. The loss is still the thing made smaller.
- Start with small random weights of either sign. Check a step: loss before and after.
- Code: `axis=1` with `keepdims=True`, minus in the update, `argmax` for the predicted class.

## Test yourself

1. $N = 1000$, $B = 32$. How many iterations per epoch? How many examples in the last batch?

2. From step 3's numbers: what is the gradient entry for the weight from $x_2$ into class 3?

3. Add up each row of $\nabla J$. What do you get, and why?

4. What are the shapes of $X_B$, $E$ and $\nabla J$ in this example with SGD ($B = 1$), and with batch gradient descent ($B = 4$)? Which matrix keeps the same shape, and why?

5. For one sigmoid neuron with [binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/), the slope for weight $w_j$ is $(\hat{y} - y) x_j$. Which multi-class entry plays the same part, and what has changed?

6. Carry out the second iteration: examples 3 and 4 with $W^{(1)}$. What are the logits? What is $W^{(2)}$?

7. Fill in the three blanks, and say what breaks if the first one is 0:

```python
S = np.sum(exps, axis=___, keepdims=True)
grad = X_B.T @ (______) / len(X_B)
pred = np.______(Y_hat, axis=1)
```

8. Draw the computational graph of one iteration from memory, with forward and backward arrows and what each box holds. Then compare with the first figure.

> **Answers.**
>
> 1. $1000 / 32 = 31.25$, so 32 iterations. The first 31 batches hold $31 \times 32 = 992$ examples; the last batch holds 8.
>
> 2. Example 1 has $x_2 = 2$ and class 3 error 0.342. Example 2 has $x_2 = 1$ and class 3 error 0.280. The bottom-right entry of $\nabla J$:
>
> $$
> \begin{aligned}
> &\tfrac{1}{2}(2 \times 0.342
>   + 1 \times 0.280) \\
> &= \tfrac{1}{2}(0.964) = 0.482
> \end{aligned}
> $$
>
> 3. Each row adds to 0. The bias row: $-0.171 - 0.140 + 0.311 = 0$. This follows from each row of $E$ adding to 0. Entry $(j, k)$ of the gradient is the average of input $j$ times class $k$'s error, so the sum across classes is the average of input $j$ times 0. The update therefore never moves all three logits up or down together, which [softmax would ignore anyway](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/). It shifts the classes against each other.
>
> 4. SGD ($B = 1$): $X_B$ is $1 \times 3$, $E$ is $1 \times 3$, $\nabla J$ is $3 \times 3$. Batch ($B = 4$): $X_B$ is $4 \times 3$, $E$ is $4 \times 3$, $\nabla J$ is $3 \times 3$. The gradient always has the shape of $W$: the matrix product sums over the examples (the inner dimension), leaving $(d{+}1) \times K$.
>
> 5. Entry $(j, k)$ of the gradient: $x_j(\hat{y}_k - y_k)$, averaged over the batch. The difference: $K$ outputs instead of one, so each input has $K$ weights and $K$ errors, and the error comes from softmax instead of the sigmoid.
>
> 6. Example 3 logits (with $W^{(1)}$): $(0.373, 0.793, 0.034)$. Example 4 logits: $(0.618, 0.745, -0.163)$. Probabilities: $(0.309, 0.471, 0.220)$ and $(0.386, 0.438, 0.177)$.
>
> $$
> \begin{aligned}
> &W^{(2)} = \\
> &\begin{bmatrix}
> 0.132 & -0.131 & 0.199 \\
> 0.209 & 0.034 & -0.044 \\
> 0.018 & 0.081 & 0.101
> \end{bmatrix}
> \end{aligned}
> $$
>
> Loss on examples 3 and 4: 1.454 to 1.089. Loss on all four over the epoch: 1.272, 1.263, 1.138.
>
> 7. `1`, `Y_hat - Y_B`, `argmax`. With `axis=0`, each column adds to 1 instead of each row, so an example's three numbers are no longer probabilities. (`exps` holds the exponentials inside the softmax function.)
>
> 8. Forward, solid arrows: $W$ and $X_B$ give $Z_B = X_B W$; softmax gives $\hat{Y}_B$; with $Y_B$ it gives the error $E = \hat{Y}_B - Y_B$ and the loss $J$. Backward, dashed arrows: $X_B^T E / B$ = gradient; times $-\eta$, added to $W$ = new $W$.

## Figures

```html figure=graph
<svg viewBox="0 0 300 284" role="img" aria-label="One iteration of mini-batch SGD as a computational graph. On the left, solid arrows run down a chain of boxes: W and the batch X_B; the logits Z_B = X_B W; softmax gives Y-hat_B. The labels Y_B come in from the left and join Y-hat_B, and the pair feeds two boxes: the error E = Y-hat_B minus Y_B, highlighted, straight below, and the loss J at the bottom, reached by a line down the left side. On the right, dashed accent arrows run backward: from the error box to the gradient, X_B transpose times E over B; from the gradient, times minus eta and added to W, up to the new W, highlighted.">
  <style>.graph-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .graph-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .graph-tip { fill: var(--accent); }</style>
  <defs><marker id="graph-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="graph-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="graph-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="100.5" y="14" text-anchor="middle">forward</text>
  <text class="fig-note" x="238.5" y="14" text-anchor="middle">backward</text>
  <rect class="fig-box" id="graph-b0" x="36.5" y="22.5" width="128" height="38" rx="4"/>
  <text class="fig-note" x="100.5" y="38.0" text-anchor="middle">W, the weights</text>
  <text class="fig-note" x="100.5" y="53.0" text-anchor="middle">X<tspan dy="3">B</tspan><tspan dy="-3"></tspan>, the batch</text>
  <rect class="fig-box" id="graph-b1" x="36.5" y="82.5" width="128" height="26" rx="4"/>
  <text class="fig-note" x="100.5" y="99.5" text-anchor="middle">Z<tspan dy="3">B</tspan><tspan dy="-3"></tspan> = X<tspan dy="3">B</tspan><tspan dy="-3"></tspan> W</text>
  <rect class="fig-box" id="graph-b2" x="36.5" y="134.5" width="128" height="26" rx="4"/>
  <text class="fig-note" x="100.5" y="151.5" text-anchor="middle">softmax: Ŷ<tspan dy="3">B</tspan><tspan dy="-3"></tspan></text>
  <rect class="graph-hi" id="graph-b3" x="36.5" y="186.5" width="128" height="26" rx="4"/>
  <text class="fig-text" x="100.5" y="203.5" text-anchor="middle">E = Ŷ<tspan dy="3">B</tspan><tspan dy="-3"></tspan> − Y<tspan dy="3">B</tspan><tspan dy="-3"></tspan></text>
  <rect class="fig-box" id="graph-b4" x="36.5" y="238.5" width="128" height="26" rx="4"/>
  <text class="fig-note" x="100.5" y="255.5" text-anchor="middle">loss J</text>
  <path class="fig-line" d="M100.5 60.5 V82.5" marker-end="url(#graph-arrow)" data-to="graph-b1"/>
  <path class="fig-line" d="M100.5 108.5 V134.5" marker-end="url(#graph-arrow)" data-to="graph-b2"/>
  <path class="fig-line" d="M100.5 160.5 V186.5" marker-end="url(#graph-arrow)" data-to="graph-b3"/>
  <path class="fig-line" d="M8 173.5 H100.5"/>
  <path class="fig-line" d="M22 173.5 V251.5 H36.5" marker-end="url(#graph-arrow)" data-to="graph-b4"/>
  <circle class="fig-arrowhead" cx="22" cy="173.5" r="2.5"/>
  <circle class="fig-arrowhead" cx="100.5" cy="173.5" r="2.5"/>
  <text class="fig-note" x="8" y="167">Y<tspan dy="3">B</tspan><tspan dy="-3"></tspan></text>
  <rect class="graph-hi" id="graph-w" x="184.5" y="22.5" width="108" height="38" rx="4"/>
  <text class="fig-text" x="238.5" y="38" text-anchor="middle">new W</text>
  <text class="fig-text" x="238.5" y="53" text-anchor="middle">W − eta × grad</text>
  <rect class="fig-box" id="graph-g" x="184.5" y="238.5" width="108" height="26" rx="4"/>
  <text class="fig-text" x="238.5" y="255.5" text-anchor="middle">X<tspan dy="3">B</tspan><tspan dy="-3">ᵀ</tspan>E / B</text>
  <text class="fig-note" x="238.5" y="280" text-anchor="middle">gradient</text>
  <path class="graph-back" d="M164.5 199.5 H210 V238.5" marker-end="url(#graph-head)" data-to="graph-g"/>
  <path class="graph-back" d="M270 238.5 V60.5" marker-end="url(#graph-head)" data-to="graph-w"/>
  <text class="fig-note" x="264" y="150" text-anchor="end">× (−eta)</text>
</svg>
```

```html figure=setup
<svg viewBox="0 0 300 196" role="img" aria-label="On the left, the network: inputs 1, x1 and x2, each joined to three output neurons z1, z2 and z3. The connections into z1 and the neuron z1 are highlighted. On the right, the starting weights W(0), 3 rows by 3 columns: rows for the inputs 1, x1 and x2, columns for the classes 1, 2 and 3. Row 1 is 0.1, minus 0.1, 0.2; row x1 is 0.2, 0.1, minus 0.1; row x2 is minus 0.1, 0.2, 0.1. Column 1, highlighted, holds 0.1, 0.2 and minus 0.1, the weights on the connections into z1.">
  <style>.setup-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .setup-hid { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .setup-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .setup-hiw { fill: none; stroke: var(--accent); stroke-width: 1.5; } .setup-col { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="setup-wire" d="M38.6 57.6 L107.4 94.4 M36.2 60.8 L109.8 139.2 M40.0 100.0 L106.0 100.0 M38.6 105.6 L107.4 142.4 M38.6 142.4 L107.4 105.6 M40.0 148.0 L106.0 148.0"/>
  <path class="setup-hiw" d="M40.0 52.0 L106.0 52.0 M38.6 94.4 L107.4 57.6 M36.2 139.2 L109.8 60.8"/>
  <circle class="setup-node" cx="28" cy="52" r="12"/>
  <text class="fig-note" x="28" y="56" text-anchor="middle">1</text>
  <circle class="setup-node" cx="28" cy="100" r="12"/>
  <text class="fig-note" x="27" y="104" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="setup-node" cx="28" cy="148" r="12"/>
  <text class="fig-note" x="27" y="152" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="setup-hid" cx="118" cy="52" r="12"/>
  <text class="fig-text" x="117" y="56" text-anchor="middle">z<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="setup-node" cx="118" cy="100" r="12"/>
  <text class="fig-note" x="117" y="104" text-anchor="middle">z<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="setup-node" cx="118" cy="148" r="12"/>
  <text class="fig-note" x="117" y="152" text-anchor="middle">z<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="176" y="18">W<tspan dy="-4">(0)</tspan><tspan dy="4"></tspan></text>
  <text class="fig-note" x="236" y="18" text-anchor="middle">class</text>
  <text class="fig-note" x="160" y="38" text-anchor="middle">input</text>
  <text class="fig-text" x="196" y="38" text-anchor="middle">1</text>
  <text class="fig-note" x="236" y="38" text-anchor="middle">2</text>
  <text class="fig-note" x="276" y="38" text-anchor="middle">3</text>
  <rect class="setup-col" x="179" y="44" width="34" height="112" rx="3"/>
  <path class="fig-line" d="M180 44 H176 V156 H180 M292 44 H296 V156 H292"/>
  <text class="fig-note" x="160" y="64" text-anchor="middle">1</text>
  <text class="fig-text" x="196" y="64" text-anchor="middle">0.1</text>
  <text class="fig-note" x="236" y="64" text-anchor="middle">−0.1</text>
  <text class="fig-note" x="276" y="64" text-anchor="middle">0.2</text>
  <text class="fig-note" x="159" y="104" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="196" y="104" text-anchor="middle">0.2</text>
  <text class="fig-note" x="236" y="104" text-anchor="middle">0.1</text>
  <text class="fig-note" x="276" y="104" text-anchor="middle">−0.1</text>
  <text class="fig-note" x="159" y="144" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="196" y="144" text-anchor="middle">−0.1</text>
  <text class="fig-note" x="236" y="144" text-anchor="middle">0.2</text>
  <text class="fig-note" x="276" y="144" text-anchor="middle">0.1</text>
  <text class="fig-note" x="196" y="176" text-anchor="middle">class 1 weights</text>
  <text class="fig-note" x="292" y="192" text-anchor="end">top row: biases</text>
  <text class="fig-note" x="73" y="184" text-anchor="middle">eta = 0.1, B = 2</text>
</svg>
```

```html figure=logits
<svg viewBox="0 0 300 168" role="img" aria-label="X_B times W(0) equals Z_B. X_B is 2 by 3, with rows 1, 1, 2 and 1, 2, 1. W(0) is 3 by 3, with rows 0.1, minus 0.1, 0.2; 0.2, 0.1, minus 0.1; minus 0.1, 0.2, 0.1. Z_B is 2 by 3, with rows 0.1, 0.4, 0.3 and 0.4, 0.3, 0.1. Row 2 of X_B, column 2 of W(0) and the entry 0.3 of Z_B in row 2, column 2 are highlighted: 1 times minus 0.1 plus 2 times 0.1 plus 1 times 0.2 is 0.3.">
  <style>.logits-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="logits-hi" x="15" y="68" width="58" height="18" rx="3"/>
  <rect class="logits-hi" x="132" y="38" width="30" height="57" rx="3"/>
  <rect class="logits-hi" x="242" y="68" width="24" height="18" rx="3"/>
  <path class="fig-line" d="M16 46 H12 V90 H16 M72 46 H76 V90 H72"/>
  <path class="fig-line" d="M104 37 H100 V99 H104 M192 37 H196 V99 H192"/>
  <path class="fig-line" d="M218 46 H214 V90 H218 M290 46 H294 V90 H290"/>
  <text class="fig-text" x="44" y="24" text-anchor="middle">X<tspan dy="3">B</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="148" y="24" text-anchor="middle">W<tspan dy="-4">(0)</tspan><tspan dy="4"></tspan></text>
  <text class="fig-text" x="254" y="24" text-anchor="middle">Z<tspan dy="3">B</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="24" y="63" text-anchor="middle">1</text>
  <text class="fig-note" x="44" y="63" text-anchor="middle">1</text>
  <text class="fig-note" x="64" y="63" text-anchor="middle">2</text>
  <text class="fig-text" x="24" y="81" text-anchor="middle">1</text>
  <text class="fig-text" x="44" y="81" text-anchor="middle">2</text>
  <text class="fig-text" x="64" y="81" text-anchor="middle">1</text>
  <text class="fig-note" x="116" y="54" text-anchor="middle">0.1</text>
  <text class="fig-text" x="147" y="54" text-anchor="middle">−0.1</text>
  <text class="fig-note" x="178" y="54" text-anchor="middle">0.2</text>
  <text class="fig-note" x="116" y="72" text-anchor="middle">0.2</text>
  <text class="fig-text" x="147" y="72" text-anchor="middle">0.1</text>
  <text class="fig-note" x="178" y="72" text-anchor="middle">−0.1</text>
  <text class="fig-note" x="116" y="90" text-anchor="middle">−0.1</text>
  <text class="fig-text" x="147" y="90" text-anchor="middle">0.2</text>
  <text class="fig-note" x="178" y="90" text-anchor="middle">0.1</text>
  <text class="fig-note" x="228" y="63" text-anchor="middle">0.1</text>
  <text class="fig-note" x="254" y="63" text-anchor="middle">0.4</text>
  <text class="fig-note" x="280" y="63" text-anchor="middle">0.3</text>
  <text class="fig-note" x="228" y="81" text-anchor="middle">0.4</text>
  <text class="fig-text" x="254" y="81" text-anchor="middle">0.3</text>
  <text class="fig-note" x="280" y="81" text-anchor="middle">0.1</text>
  <text class="fig-note" x="88" y="72" text-anchor="middle">×</text>
  <text class="fig-note" x="205" y="72" text-anchor="middle">=</text>
  <text class="fig-note" x="44" y="118" text-anchor="middle">2 × 3</text>
  <text class="fig-note" x="148" y="118" text-anchor="middle">3 × 3</text>
  <text class="fig-note" x="254" y="118" text-anchor="middle">2 × 3</text>
  <text class="fig-note" x="150" y="142" text-anchor="middle">row 2 times column 2:</text>
  <text class="fig-text" x="150" y="160" text-anchor="middle">1·(−0.1) + 2·0.1 + 1·0.2 = 0.3</text>
</svg>
```

```html figure=gradient
<svg viewBox="0 0 300 232" role="img" aria-label="One half times X_B transpose times E gives the gradient. X_B transpose is 3 by 2, with rows 1, 1; 1, 2; 2, 1. E is 2 by 3, one row per example: minus 0.720, 0.378, 0.342 for example 1 and 0.378, minus 0.658, 0.280 for example 2. The gradient is 3 by 3, rows bias, x1, x2 and columns classes 1, 2, 3: minus 0.171, minus 0.140, 0.311; 0.018, minus 0.469, 0.451; minus 0.531, 0.049, 0.482. Highlighted: row x1 of X_B transpose, which is 1, 2, column 1 of E, and the gradient entry 0.018: 1 times minus 0.720 plus 2 times 0.378, halved.">
  <style>.gradient-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="gradient-hi" x="46" y="59" width="40" height="18" rx="3"/>
  <rect class="gradient-hi" x="112" y="47" width="42" height="38" rx="3"/>
  <path class="fig-line" d="M48 37 H44 V99 H48 M84 37 H88 V99 H84"/>
  <path class="fig-line" d="M112 46 H108 V90 H112 M246 46 H250 V90 H246"/>
  <text class="fig-note" x="22" y="72" text-anchor="middle">1/2 ×</text>
  <text class="fig-text" x="66" y="24" text-anchor="middle">X<tspan dy="3">B</tspan><tspan dy="-3">ᵀ</tspan></text>
  <text class="fig-text" x="180" y="24" text-anchor="middle">E</text>
  <text class="fig-note" x="56" y="54" text-anchor="middle">1</text>
  <text class="fig-note" x="76" y="54" text-anchor="middle">1</text>
  <text class="fig-text" x="56" y="72" text-anchor="middle">1</text>
  <text class="fig-text" x="76" y="72" text-anchor="middle">2</text>
  <text class="fig-note" x="56" y="90" text-anchor="middle">2</text>
  <text class="fig-note" x="76" y="90" text-anchor="middle">1</text>
  <text class="fig-note" x="98" y="72" text-anchor="middle">×</text>
  <text class="fig-text" x="133" y="63" text-anchor="middle">−0.720</text>
  <text class="fig-note" x="180" y="63" text-anchor="middle">0.378</text>
  <text class="fig-note" x="226" y="63" text-anchor="middle">0.342</text>
  <text class="fig-note" x="256" y="63">ex 1</text>
  <text class="fig-text" x="133" y="81" text-anchor="middle">0.378</text>
  <text class="fig-note" x="180" y="81" text-anchor="middle">−0.658</text>
  <text class="fig-note" x="226" y="81" text-anchor="middle">0.280</text>
  <text class="fig-note" x="256" y="81">ex 2</text>
  <text class="fig-note" x="20" y="166" text-anchor="middle">=</text>
  <text class="fig-note" x="100" y="130" text-anchor="middle">class 1</text>
  <text class="fig-note" x="160" y="130" text-anchor="middle">2</text>
  <text class="fig-note" x="220" y="130" text-anchor="middle">3</text>
  <rect class="gradient-hi" x="79" y="157" width="42" height="18" rx="3"/>
  <path class="fig-line" d="M74 136 H70 V196 H74 M246 136 H250 V196 H246"/>
  <text class="fig-note" x="62" y="152" text-anchor="end">bias</text>
  <text class="fig-note" x="100" y="152" text-anchor="middle">−0.171</text>
  <text class="fig-note" x="160" y="152" text-anchor="middle">−0.140</text>
  <text class="fig-note" x="220" y="152" text-anchor="middle">0.311</text>
  <text class="fig-note" x="62" y="170" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="100" y="170" text-anchor="middle">0.018</text>
  <text class="fig-note" x="160" y="170" text-anchor="middle">−0.469</text>
  <text class="fig-note" x="220" y="170" text-anchor="middle">0.451</text>
  <text class="fig-note" x="62" y="188" text-anchor="end">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="100" y="188" text-anchor="middle">−0.531</text>
  <text class="fig-note" x="160" y="188" text-anchor="middle">0.049</text>
  <text class="fig-note" x="220" y="188" text-anchor="middle">0.482</text>
  <text class="fig-text" x="8" y="130">gradient</text>
  <text class="fig-note" x="150" y="210" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"> row times class 1 column:</tspan></text>
  <text class="fig-text" x="150" y="226" text-anchor="middle">(1·(−0.72) + 2·0.378)/2 = 0.018</text>
</svg>
```

```html figure=update
<svg viewBox="0 0 300 192" role="img" aria-label="The new weights W(1) as a 3 by 3 grid, rows bias, x1, x2 and columns classes 1, 2, 3, each cell with its change from W(0). Bias row: 0.117 up 0.017, minus 0.086 up 0.014, 0.169 down 0.031. Row x1: 0.198 down 0.002, 0.147 up 0.047, minus 0.145 down 0.045. Row x2: minus 0.047 up 0.053, 0.195 down 0.005, 0.052 down 0.048. Column 1, class 1, is highlighted.">
  <style>.update-cell { fill: none; stroke: var(--muted); } .update-col { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="update-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="20">W<tspan dy="-4">(1)</tspan><tspan dy="4"></tspan>, and the change from W<tspan dy="-4">(0)</tspan><tspan dy="4"></tspan></text>
  <text class="fig-text" x="95.0" y="36" text-anchor="middle">class 1</text>
  <text class="fig-note" x="173.0" y="36" text-anchor="middle">class 2</text>
  <text class="fig-note" x="251.0" y="36" text-anchor="middle">class 3</text>
  <rect class="update-col" x="56.5" y="44.5" width="78" height="120"/>
  <text class="fig-note" x="48" y="68" text-anchor="end">bias</text>
  <text class="fig-text" x="95.0" y="61" text-anchor="middle">0.117</text>
  <text class="fig-text" x="101.0" y="77" text-anchor="middle">+0.017</text>
  <path class="fig-line" d="M73.0 79 V68" marker-end="url(#update-arrow)"/>
  <rect class="update-cell" x="134.5" y="44.5" width="78" height="40"/>
  <text class="fig-note" x="173.0" y="61" text-anchor="middle">−0.086</text>
  <text class="fig-note" x="179.0" y="77" text-anchor="middle">+0.014</text>
  <path class="fig-line" d="M151.0 79 V68" marker-end="url(#update-arrow)"/>
  <rect class="update-cell" x="212.5" y="44.5" width="78" height="40"/>
  <text class="fig-note" x="251.0" y="61" text-anchor="middle">0.169</text>
  <text class="fig-note" x="257.0" y="77" text-anchor="middle">−0.031</text>
  <path class="fig-line" d="M229.0 67 V78" marker-end="url(#update-arrow)"/>
  <text class="fig-note" x="48" y="108" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="95.0" y="101" text-anchor="middle">0.198</text>
  <text class="fig-text" x="101.0" y="117" text-anchor="middle">−0.002</text>
  <path class="fig-line" d="M73.0 107 V118" marker-end="url(#update-arrow)"/>
  <rect class="update-cell" x="134.5" y="84.5" width="78" height="40"/>
  <text class="fig-note" x="173.0" y="101" text-anchor="middle">0.147</text>
  <text class="fig-note" x="179.0" y="117" text-anchor="middle">+0.047</text>
  <path class="fig-line" d="M151.0 119 V108" marker-end="url(#update-arrow)"/>
  <rect class="update-cell" x="212.5" y="84.5" width="78" height="40"/>
  <text class="fig-note" x="251.0" y="101" text-anchor="middle">−0.145</text>
  <text class="fig-note" x="257.0" y="117" text-anchor="middle">−0.045</text>
  <path class="fig-line" d="M229.0 107 V118" marker-end="url(#update-arrow)"/>
  <text class="fig-note" x="48" y="148" text-anchor="end">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="95.0" y="141" text-anchor="middle">−0.047</text>
  <text class="fig-text" x="101.0" y="157" text-anchor="middle">+0.053</text>
  <path class="fig-line" d="M73.0 159 V148" marker-end="url(#update-arrow)"/>
  <rect class="update-cell" x="134.5" y="124.5" width="78" height="40"/>
  <text class="fig-note" x="173.0" y="141" text-anchor="middle">0.195</text>
  <text class="fig-note" x="179.0" y="157" text-anchor="middle">−0.005</text>
  <path class="fig-line" d="M151.0 147 V158" marker-end="url(#update-arrow)"/>
  <rect class="update-cell" x="212.5" y="124.5" width="78" height="40"/>
  <text class="fig-note" x="251.0" y="141" text-anchor="middle">0.052</text>
  <text class="fig-note" x="257.0" y="157" text-anchor="middle">−0.048</text>
  <path class="fig-line" d="M229.0 147 V158" marker-end="url(#update-arrow)"/>
  <text class="fig-note" x="150" y="184" text-anchor="middle">each row of changes adds to 0</text>
</svg>
```

```html figure=helped
<svg viewBox="0 0 300 188" role="img" aria-label="Bars of the chance the model gives each example's true class, before and after the step, on one scale from 0. Example 1, true class 1: 0.280 before, 0.316 after. Example 2, true class 2: 0.342 before, 0.372 after. A dashed line marks one third, the chance of a blind guess. The after bars are highlighted. The batch loss falls from 1.173 to 1.071.">
  <style>.helped-before { fill: none; stroke: var(--muted); stroke-width: 1.5; } .helped-after { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .helped-third { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="8" y="20">example 1, true class 1</text>
  <rect class="helped-before" x="72" y="28" width="112.0" height="16" data-value="0.28" data-dim="w"/>
  <rect class="helped-after" x="72" y="50" width="126.4" height="16" data-value="0.316" data-dim="w"/>
  <text class="fig-note" x="66" y="40" text-anchor="end">before</text>
  <text class="fig-text" x="66" y="62" text-anchor="end">after</text>
  <text class="fig-note" x="292" y="40" text-anchor="end">0.280</text>
  <text class="fig-text" x="292" y="62" text-anchor="end">0.316</text>
  <text class="fig-note" x="8" y="92">example 2, true class 2</text>
  <rect class="helped-before" x="72" y="100" width="136.8" height="16" data-value="0.342" data-dim="w"/>
  <rect class="helped-after" x="72" y="122" width="148.8" height="16" data-value="0.372" data-dim="w"/>
  <text class="fig-note" x="66" y="112" text-anchor="end">before</text>
  <text class="fig-text" x="66" y="134" text-anchor="end">after</text>
  <text class="fig-note" x="292" y="112" text-anchor="end">0.342</text>
  <text class="fig-text" x="292" y="134" text-anchor="end">0.372</text>
  <path class="fig-line" d="M72 24 V144"/>
  <path class="helped-third" d="M205.3 24 V144"/>
  <text class="fig-note" x="205.3" y="158" text-anchor="middle">1/3</text>
  <text class="fig-note" x="72" y="158" text-anchor="middle">0</text>
  <text class="fig-text" x="150" y="182" text-anchor="middle">batch loss 1.173, then 1.071</text>
</svg>
```
