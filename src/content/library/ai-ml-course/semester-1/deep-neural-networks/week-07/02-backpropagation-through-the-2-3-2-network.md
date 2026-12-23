---
title: "Backpropagation by hand: errors, gradients and one update"
date: 2026-12-13
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Working backward through a small network to find every gradient by hand, then updating the weights once."
---

The [forward pass](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/01-a-2-3-2-network-forward-pass-and-loss/) ended with a single number: loss 0.560. That number says how wrong the two outputs are, but it does not say which of the 17 weights and biases made them wrong. The backward pass finds, for each of those 17 numbers, its gradient: the slope of the loss with respect to that number. The [slope of the loss](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/) tells you which direction to move a parameter and how sensitive the loss is to it. Then one update moves every parameter a small step against its slope, so the loss falls, provided the step is [small enough](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/).

Think of three people who together produce a total error of 10 units. You know the total first, not each person's part. Backpropagation works out each one's share, so each can change their own work to bring the total down. Where the analogy stops: the shares here are slopes, not pieces of 0.560. A gradient tells you how much the loss would move if that parameter moved. It can be negative or zero, and the gradients need not add up to the total loss.

## The network and the numbers from the forward pass

The network has 2 inputs, 3 hidden neurons with ReLU, and 2 sigmoid outputs. It has 6 + 3 + 6 + 2 = 17 weights and biases. All the starting values come from the [forward pass post](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/01-a-2-3-2-network-forward-pass-and-loss/). The quantities the backward pass needs, besides the weights, are:

| Quantity | Value |
|----------|-------|
| input $x$ | $[1.0, 0.5]$ |
| hidden sums $z^{[1]}$ | $[0.7, -0.1, 0.2]$ |
| hidden outputs $a^{[1]}$ | $[0.7, 0, 0.2]$ |
| outputs $a^{[2]}$ | $[0.646, 0.495]$ |
| target $y$ | $[1, 0]$ |
| loss | $0.560$ |

Here $a^{[1]} = \text{ReLU}(z^{[1]})$ and $a^{[2]} = \sigma(z^{[2]})$, where $\sigma$ is the sigmoid. Vectors are columns, printed in a line to save space.

The weights:

$$
\begin{aligned}
W^{[1]} &= \begin{bmatrix}
0.5 & 0.2 \\
-0.3 & 0.8 \\
0.1 & -0.4
\end{bmatrix}, \\
b^{[1]} &= \begin{bmatrix}
0.1 \\ -0.2 \\ 0.3
\end{bmatrix}
\end{aligned}
$$

$$
\begin{aligned}
W^{[2]} &= \begin{bmatrix}
0.4 & -0.1 & 0.6 \\
0.2 & 0.7 & -0.3
\end{bmatrix}, \\
b^{[2]} &= \begin{bmatrix}
0.2 \\ -0.1
\end{bmatrix}
\end{aligned}
$$

$W^{[l]}_{kj}$ is the weight into neuron $k$ of layer $l$, from neuron $j$ of the layer before. Row $k$ holds all the weights into neuron $k$. Column $j$ of $W^{[2]}$ holds all the weights out of hidden neuron $j$.

One thing to notice now: hidden neuron 2 has $z = -0.1$, so ReLU gives 0. It is [switched off](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/01-a-2-3-2-network-forward-pass-and-loss/#relu-and-a-neuron-switched-off) for this input. That zero shapes much of what follows.

## Which loss the slopes belong to

Before computing any gradient, it matters which quantity the slopes are slopes of. The loss reported is 0.560, the mean of the two outputs' [binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/) terms. Their sum is 1.121. In every slope $\partial L / \partial \cdot$ in this post, $L$ means the sum of the outputs' terms, 1.121. This is the usual convention for this example, and it keeps the output error in the plain form $a - y$.

If you used the mean instead, every slope would be exactly half as large: $\delta^{[2]}$ would be $[-0.177, 0.248]$, and every other gradient would halve too. But halving every gradient is the same as halving the learning rate. A step at $\eta = 0.1$ with the slopes in this post gives the same new weights as a step at $\eta = 0.2$ on the mean loss. The reported loss stays the mean either way: 0.560 before the update, 0.518 after.

## The five steps

The backward pass runs from the output toward the input, because the output is the only place where the network meets the target. The output error must be known before any other error.

```figure
steps
Five steps of backpropagation, from the output error down to the update.
```

Steps 1 through 4 are the backward pass itself. Step 5, the update, uses all the gradients they produce. Steps 2 and 4 each need only the error computed just before them.

## The three rules

Three rules cover every gradient in a fully connected network, for one example, with vectors as columns and an activation applied to each neuron on its own (sigmoid, ReLU). The rules are the [chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/) worked out once, so they do not have to be redone for each weight. Applying the chain rule directly to any one weight gives the same number.

The error of a neuron, written $\delta$, is how much the loss changes when that neuron's weighted sum $z$ changes a little: $\delta = \partial L / \partial z$. The vector $\delta^{[l]}$ holds one entry per neuron in layer $l$.

**Rule 1** (output neuron): the loss's slope at the output, times the activation's slope.

**Rule 2** (hidden neuron): the errors of the neurons it feeds, each times the connecting weight, added up, then times its own activation's slope.

**Rule 3** (any weight): the error of the neuron it feeds, times the input it multiplies. For a bias: the error alone.

$$
\begin{aligned}
\delta^{[2]} &= \frac{\partial L}{\partial a^{[2]}}
  \odot g'(z^{[2]}) \\
\delta^{[1]} &= (W^{[2]})^\top \delta^{[2]}
  \odot g'(z^{[1]}) \\
\frac{\partial L}{\partial W^{[l]}_{kj}}
  &= \delta^{[l]}_k \, a^{[l-1]}_j \\
\frac{\partial L}{\partial b^{[l]}_k}
  &= \delta^{[l]}_k
\end{aligned}
$$

The lines are, in order: rule 1, rule 2, rule 3 for a weight, rule 3 for a bias. Here $g'$ is the slope of that layer's activation function, $a^{[l-1]}$ is what layer $l$ receives as input ($a^{[0]} = x$), and $\odot$ is the [Hadamard product](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/), entry by entry. In rule 2, the matrix product is done first, then the Hadamard product.

Rule 1 in this $\odot$ form does not fit softmax, where every output depends on every sum. Softmax with [categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/) still ends in prediction minus target; that is covered in the [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/).

With more layers, rule 2 repeats: layer $l$ gets its error from layer $l+1$, using $W^{[l+1]}$.

The [other post on the three rules](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/) writes a few of the same things with different notation: $d$ for one neuron's error, target $t$ for $y$, and activation $f$ for $g$. It calls rule 2's sum the carried error. Some texts number the rules in another order.

### Why the chain rule is behind the rules

$W^{[1]}$ does not appear in the loss formula at all. It reaches the loss only through $z^{[1]}$, then $a^{[1]}$, then $z^{[2]}$, then $a^{[2]}$. The chain rule says the slope is the product of slopes along that path:

$$
\begin{aligned}
\frac{\partial L}{\partial W^{[1]}} = {}&
\frac{\partial L}{\partial a^{[2]}} \cdot
\frac{\partial a^{[2]}}{\partial z^{[2]}} \cdot
\frac{\partial z^{[2]}}{\partial a^{[1]}} \\
&\cdot \frac{\partial a^{[1]}}{\partial z^{[1]}} \cdot
\frac{\partial z^{[1]}}{\partial W^{[1]}}
\end{aligned}
$$

With matrices, the order, the [transpose](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/), and the $\odot$ are as in the rules. When a neuron feeds two outputs, the two paths' slopes are added: that is the sum inside rule 2.

The first two factors give $\delta^{[2]}$ (rule 1). The next two turn it into $\delta^{[1]}$ (rule 2). The last one is the input $x$ (rule 3). Each $\delta$ is computed once and reused by every weight that needs it. That is why the backward pass costs about the same as a forward pass, and a whole training step costs [about two forward passes](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/), or three when you count the matrix products more closely.

## Step 1: the output error

Rule 1 is two factors multiplied together: the loss's slope at the output, and the sigmoid's slope. For [binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/) and the sigmoid:

$$
\begin{aligned}
\frac{\partial L}{\partial a}
  &= \frac{a - y}{a(1 - a)}, \\
\sigma'(z) &= a(1 - a)
\end{aligned}
$$

The second factor cancels the denominator of the first. What is left is $a - y$. This cancellation was [derived for one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/) in an earlier post. It works the same way for two outputs, because each output's term of the loss involves only that output.

```figure
factors
The two factors and their product for each output neuron.
```

The numbers in the figure: output 1's loss slope is $-1.5488$, its sigmoid slope is $0.2288$, and the product is $-0.354$. Output 2: $1.9802 \times 0.2500 = 0.495$. The sigmoid's slope cancels, leaving delta equal to $a$ minus $y$.

So the output error is:

$$
\begin{aligned}
\delta^{[2]} &= a^{[2]} - y \\
&= \begin{bmatrix} 0.646 \\ 0.495
  \end{bmatrix}
  - \begin{bmatrix} 1 \\ 0
  \end{bmatrix}
  = \begin{bmatrix} -0.354 \\ 0.495
  \end{bmatrix}
\end{aligned}
$$

The superscript $[2]$ is the layer number, not a power. This is the output layer. The hidden layer's error will be $\delta^{[1]}$.

The signs are readable: output 1 is below its target, so its error is negative (the loss falls if that output rises). Output 2 is above its target, so its error is positive.

This simplification has a condition: $\delta = a - y$ holds for sigmoid outputs with binary cross-entropy (summed over outputs). It does not hold for every loss function. A short form of rule 1 seen in some texts, (predicted minus actual) times the slope of the output activation, belongs to squared error (half the square), whose slope at the output is $a - y$. Using that form here would multiply by the sigmoid's slope once too often, giving $[-0.081, 0.124]$, which is wrong for this loss.

## Step 2: the output gradients

Rule 3 for all of $W^{[2]}$ at once is an outer product:

$$
\frac{\partial L}{\partial W^{[2]}}
  = \delta^{[2]} (a^{[1]})^\top
$$

An outer product is a column times a row. It makes a grid where entry $(k, j)$ is entry $k$ of the column times entry $j$ of the row. A column of 2 entries times a row of 3 entries gives a $2 \times 3$ grid, the same shape as $W^{[2]}$. It has to be: there is one gradient per weight.

```figure
outer
The outer product giving the gradient of W2, with the bias gradient beside it.
```

One cell in full: $-0.354 \times 0.7 = -0.248$, the gradient for $W^{[2]}_{11}$.

The middle column is all zeros, because hidden neuron 2 sent 0 forward. Any weight out of a neuron whose output is 0 has a zero gradient: the loss does not feel that weight, since its signal was zeroed before it left.

The bias gradients are the errors themselves, $[-0.354, 0.495]$. Why is nothing multiplied in? A bias is a weight on an extra input that is always 1, so rule 3 multiplies by 1. This is the same as $\theta_0$ in [linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/), the weight on $x_0 = 1$.

## Step 3: the hidden error

Each hidden neuron feeds both outputs, so it must collect both errors, each scaled by the connecting weight. Then the total is multiplied by its own ReLU slope.

```figure
hidden
Errors flowing back from the two outputs to the three hidden neurons, then multiplied by the ReLU slope.
```

Hidden neuron 2 collected the largest amount, 0.382, and loses all of it when multiplied by its ReLU slope of 0.

Collecting for all three hidden neurons at once is a matrix product with the [transpose](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) of $W^{[2]}$:

$$
\begin{aligned}
&(W^{[2]})^\top \delta^{[2]} \\
&= \begin{bmatrix}
0.4 & 0.2 \\
-0.1 & 0.7 \\
0.6 & -0.3
\end{bmatrix}
\begin{bmatrix}
-0.3543 \\ 0.4950
\end{bmatrix} \\
&= \begin{bmatrix}
-0.1417 + 0.0990 \\
0.0354 + 0.3465 \\
-0.2126 - 0.1485
\end{bmatrix} \\
&= \begin{bmatrix}
-0.043 \\ 0.382 \\ -0.361
\end{bmatrix}
\end{aligned}
$$

Four decimal places inside the working keep the last digit right in the rounded result.

Why the transpose? The weights out of hidden neuron $j$ sit in column $j$ of $W^{[2]}$. The forward pass reads the matrix by rows: each output gathers from all hidden neurons. The backward pass reads it by columns: each hidden neuron gathers from all outputs. In code, only the order of the indices changes:

```java
// Rule 2 for each hidden neuron j:
// gather the output errors along its weights.
for (int j = 0; j < 3; j++) {
    double sum = 0;
    for (int k = 0; k < 2; k++) {
        // column j of W2: weights out of j
        sum += W2[k][j] * delta2[k];
    }
    // times the ReLU slope
    delta1[j] = sum * (z1[j] > 0 ? 1 : 0);
}
```

The ReLU slope is 1 where $z > 0$, 0 where $z < 0$, and at exactly 0 it is taken as 0 by convention (there is no single slope at that point). This holds regardless of the task or the loss function.

With $z^{[1]} = [0.7, -0.1, 0.2]$, the slopes are $[1, 0, 1]$:

$$
\begin{aligned}
\delta^{[1]} &= \begin{bmatrix}
-0.043 \\ 0.382 \\ -0.361
\end{bmatrix}
\odot \begin{bmatrix}
1 \\ 0 \\ 1
\end{bmatrix} \\
&= \begin{bmatrix}
-0.043 \\ 0 \\ -0.361
\end{bmatrix}
\end{aligned}
$$

## Step 4: the hidden gradients

Rule 3 again, with the network's input $x$ in place of $a^{[1]}$:

$$
\begin{aligned}
\frac{\partial L}{\partial W^{[1]}}
  &= \delta^{[1]} x^\top \\
\frac{\partial L}{\partial b^{[1]}}
  &= \delta^{[1]}
\end{aligned}
$$

Three errors by two inputs give a $3 \times 2$ grid, the shape of $W^{[1]}$.

```figure
hgrad
The outer product giving the gradient of W1, with the bias gradient beside it.
```

A note on rounding: the entry for $W^{[1]}_{12}$ is $-0.0427 \times 0.5 = -0.0214$, which rounds to $-0.021$. If you work from the already rounded $-0.043$, you get $-0.0215$, which some worked answers print as $-0.022$. The new weight comes out the same either way, 0.202.

Hidden neuron 2 produces zero gradients in two places, for two different reasons. The gradients of the weights out of it (the middle column of the $W^{[2]}$ gradient) are zero because its output was 0. The gradients of the weights into it and of its bias (the middle row of the $W^{[1]}$ gradient) are zero because its ReLU slope was 0, making its error 0.

## The backward pass as a graph

The figure below shows the same computation as a graph, the same kind of drawing as the [forward pass](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/01-a-2-3-2-network-forward-pass-and-loss/). Each node is worked out from the one above it. The two deltas, highlighted, are the central quantities: each one branches to its layer's weight and bias gradients.

```figure
graph
The backward pass as a computational graph, from the loss down to the four gradients.
```

The graph shows why the order is fixed: $\delta^{[1]}$ cannot be found before $\delta^{[2]}$.

## Step 5: one update

Each parameter moves by minus its gradient, scaled by $\eta = 0.1$, the learning rate (some texts write $\alpha$):

$$
\text{new} = \text{old} - \eta \times \text{gradient}
$$

One example in full: $W^{[2]}_{11}$ has gradient $-0.248$, so $0.4 - 0.1 \times (-0.248) = 0.4248$, rounded to 0.425.

A negative gradient means the loss falls as the parameter rises, so the parameter goes up. A positive gradient means the opposite.

| Symbol | Gradient | Old to new |
|-----------|----------|------------|
| $W^{[2]}_{11}$ | $-0.248$ | 0.4 to 0.425 |
| $W^{[2]}_{12}$ | 0 | $-0.1$, same |
| $W^{[2]}_{13}$ | $-0.071$ | 0.6 to 0.607 |
| $W^{[2]}_{21}$ | 0.347 | 0.2 to 0.165 |
| $W^{[2]}_{22}$ | 0 | 0.7, same |
| $W^{[2]}_{23}$ | 0.099 | $-0.3$ to $-0.310$ |
| $b^{[2]}_1$ | $-0.354$ | 0.2 to 0.235 |
| $b^{[2]}_2$ | 0.495 | $-0.1$ to $-0.150$ |
| $W^{[1]}_{11}$ | $-0.043$ | 0.5 to 0.504 |
| $W^{[1]}_{12}$ | $-0.021$ | 0.2 to 0.202 |
| $W^{[1]}_{21}$ | 0 | $-0.3$, same |
| $W^{[1]}_{22}$ | 0 | 0.8, same |
| $W^{[1]}_{31}$ | $-0.361$ | 0.1 to 0.136 |
| $W^{[1]}_{32}$ | $-0.181$ | $-0.4$ to $-0.382$ |
| $b^{[1]}_1$ | $-0.043$ | 0.1 to 0.104 |
| $b^{[1]}_2$ | 0 | $-0.2$, same |
| $b^{[1]}_3$ | $-0.361$ | 0.3 to 0.336 |

Five of the 17 parameters do not move: the two weights out of hidden neuron 2, the two into it, and its bias.

One iteration is one forward pass, one backward pass, one update.

## Checking the update

As a check (not part of the method), run the forward pass again with the new weights. This is a quick way to catch a sign error.

```figure
frozen
The network after the update, with changed weights highlighted and hidden neuron 2 still off.
```

The hidden sums from the rounded weights of the table are $[0.709, -0.1, 0.281]$.

| | Before | After |
|---|--------|-------|
| output 1, target 1 | 0.646 | 0.670 |
| output 2, target 0 | 0.495 | 0.470 |
| loss (mean) | 0.560 | 0.518 |

Both outputs moved nearer their targets, and the loss dropped by 0.042. Training repeats this loop many times over many examples.

For this single example, a larger $\eta$ lowers the loss further (every rate tried up to 10 still helps). Over a whole data set, a step that large can [overshoot](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/). The learning rate is chosen by watching the loss over all the data.

Hidden neuron 2 still has $z = -0.1$. None of its numbers changed. Trained on this input alone, it stays off at every step: a gradient of 0 moves nothing. A different input can switch it on, and then it learns from that input. If it is switched off for every input, it is [dead](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/). Plain gradient descent then never changes its weights, and in the first hidden layer it stays dead, since its inputs are the data. This is the dying ReLU problem. [Leaky ReLU](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/) avoids it by giving a small slope for negative $z$.

## Finding only one parameter's gradient

You do not always need every gradient. How far back you go depends on where the parameter sits. These are the steps worth practising (rule 1 here is just one subtraction):

For $W^{[2]}$ or $b^{[2]}$: find $\delta^{[2]} = a^{[2]} - y$, then apply rule 3.

For $W^{[1]}$ or $b^{[1]}$: find $\delta^{[2]}$, then $\delta^{[1]}$ by rule 2, then rule 3.

For a single entry, only the errors on its paths matter. For example, $W^{[1]}_{31}$ goes from $x_1$ into hidden neuron 3. Apply rule 2 for neuron 3 alone, then rule 3:

$$
\begin{aligned}
\delta^{[1]}_3 &= 0.6 \times (-0.354) \\
&\quad + (-0.3) \times 0.495 \\
&= -0.361 \\
\frac{\partial L}{\partial W^{[1]}_{31}}
  &= \delta^{[1]}_3 \times x_1 \\
&= -0.361 \times 1.0 \\
&= -0.361
\end{aligned}
$$

The slope of neuron 3 is 1, so it does not change the result. With one or two neurons per layer, the work is the same, just with shorter lists.

Libraries compute all this automatically. Knowing the rules lets you check a gradient by hand, see why a neuron stopped learning, or find why a network does not train.

## The same step in NumPy

The code below runs the forward pass, backward pass, and update for any number of examples at once, then checks against the values just worked by hand.

By hand, one example is a column vector. In code, $N$ examples sit in the rows of `X`, as in the [design matrix](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/), but with no column of ones: the biases are kept apart. `X` is $(N, d)$ where $d = 2$ is the number of inputs, and `Y` is $(N, K)$ where $K = 2$ is the number of outputs. Here $N = 1$.

Because examples are rows, every weight matrix is the transpose of the one used by hand: `W1` is $(d, 3)$ and `W2` is $(3, K)$. Row = neuron it comes from, column = neuron it goes into. The products turn round accordingly:

| By hand, columns | In code, rows |
|------------------|---------------|
| $W^{[1]} x + b^{[1]}$ | `X @ W1 + b1` |
| $\delta^{[2]} (a^{[1]})^\top$ | `A1.T @ dZ2 / N` |
| $(W^{[2]})^\top \delta^{[2]}$ | `dZ2 @ W2.T` |

Here `@` is matrix product, `*` is entry by entry (the $\odot$), and `.T` is transpose. `dZ2` and `dZ1` are $\delta^{[2]}$ and $\delta^{[1]}$, with one row per example.

The division by $N$ averages the gradient over the examples. It appears once, in rule 3, not also in `dZ2`. For the bias, `mean(axis=0)` averages down the rows, the same division. With $N = 1$ it changes nothing.

The expression `Z1 > 0` returns a grid of true and false, which multiplies as 1 and 0: the ReLU slope, 0 at exactly 0.

The function `backward` is called before any update, so rule 2 uses the old `W2`, the one that made the forward pass.

```python
import numpy as np

# One example per row. The weights are the transposes
# of the matrices used by hand.
X = np.array([[1.0, 0.5]])          # (N, d)
Y = np.array([[1.0, 0.0]])          # (N, K)
W1 = np.array([[0.5, -0.3, 0.1],
               [0.2, 0.8, -0.4]])   # (d, 3)
b1 = np.array([0.1, -0.2, 0.3])     # (3,)
W2 = np.array([[0.4, 0.2],
               [-0.1, 0.7],
               [0.6, -0.3]])        # (3, K)
b2 = np.array([0.2, -0.1])          # (K,)
eta = 0.1


def forward(X, W1, b1, W2, b2):
    Z1 = X @ W1 + b1                # (N, 3)
    A1 = np.maximum(0, Z1)          # ReLU
    Z2 = A1 @ W2 + b2               # (N, K)
    A2 = 1 / (1 + np.exp(-Z2))      # sigmoid
    return Z1, A1, A2


def bce(A2, Y):                     # mean over rows and outputs
    return -np.mean(Y * np.log(A2)
                    + (1 - Y) * np.log(1 - A2))


def backward(X, Y, Z1, A1, A2, W2):
    N = X.shape[0]
    dZ2 = A2 - Y                    # rule 1: sigmoid with BCE
    dW2 = A1.T @ dZ2 / N            # rule 3
    db2 = dZ2.mean(axis=0)          # rule 3, bias
    dZ1 = (dZ2 @ W2.T) * (Z1 > 0)   # rule 2, with the old W2
    dW1 = X.T @ dZ1 / N             # rule 3
    db1 = dZ1.mean(axis=0)          # rule 3, bias
    return dW1, db1, dW2, db2, dZ1, dZ2


Z1, A1, A2 = forward(X, W1, b1, W2, b2)
dW1, db1, dW2, db2, dZ1, dZ2 = backward(
    X, Y, Z1, A1, A2, W2)
print("A2 ", A2.round(3))
print("dZ2", dZ2.round(3))
print("dZ1", dZ1.round(3))
print("dW2")
print(dW2.round(3))
print("dW1")
print(dW1.round(3))
print("loss before", round(bce(A2, Y), 3))

new = [W1 - eta * dW1, b1 - eta * db1,
       W2 - eta * dW2, b2 - eta * db2]
A2_new = forward(X, *new)[2]
print("A2 after   ", A2_new.round(3))
print("loss after ", round(bce(A2_new, Y), 3))
```

```text
A2  [[0.646 0.495]]
dZ2 [[-0.354  0.495]]
dZ1 [[-0.043  0.    -0.361]]
dW2
[[-0.248  0.347]
 [ 0.     0.   ]
 [-0.071  0.099]]
dW1
[[-0.043  0.    -0.361]
 [-0.021  0.    -0.181]]
loss before 0.56
A2 after    [[0.67 0.47]]
loss after  0.518
```

The outputs, deltas, and losses match the values computed by hand. The gradient matrices `dW2` and `dW1` are the grids from the figures with rows and columns swapped (because the code uses the transposed layout). The `0.56` is 0.560; NumPy drops the trailing zero.

### Checking the gradients by nudging

[Gradient checking](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/) raises one number by a tiny $h$, runs the forward pass, lowers it by $h$, runs the forward pass again, and divides the difference of the losses by $2h$. This measured slope uses no rule, so it is an independent check.

The loss to nudge must be the one the gradients belong to: summed over the $K$ outputs, averaged over the $N$ rows. That is $K$ times the mean that `bce` returns. Nudging the mean instead gives exactly half of every gradient, and a correct backward pass would look wrong.

```python
# Continues the code above: nudge each
# of the 17 numbers up and down.
# The loss: sum over outputs, mean over rows.
def summed_loss(params):
    return Y.shape[1] * bce(forward(X, *params)[2], Y)


params = [W1, b1, W2, b2]
grads = [dW1, db1, dW2, db2]
h = 1e-5
count, worst = 0, 0.0
for p, g in zip(params, grads):
    for i in np.ndindex(p.shape):
        old = p[i]
        p[i] = old + h
        up = summed_loss(params)
        p[i] = old - h
        down = summed_loss(params)
        p[i] = old                  # put the number back
        slope = (up - down) / (2 * h)
        worst = max(worst, abs(slope - g[i]))
        count += 1
print(count, "slopes, all within 1e-8:", worst < 1e-8)
```

```text
17 slopes, all within 1e-8: True
```

All 17 agree. The check was also run with two rows, $(1.0, 0.5)$ and $(0.5, 1.0)$, both with targets $[1, 0]$: the slopes agree again, confirming that the division by $N$ is right.

A limitation: ReLU has a corner at 0. The check is safe only where no $z$ is within the nudge of 0. Here the nearest $z$ to 0 is $-0.1$, far enough. Gradient checking needs two forward passes per parameter, so it is a test, never part of training.

The check needs `W1`, `b1`, `W2`, `b2` as they were before the update. The code keeps them; the new values are in `new`.

### Four mistakes, each tried on this example

The correct step gives a loss of 0.518.

| Mistake | What happens |
|---------|--------------|
| `A2 + Y` for `A2 - Y` | loss rises to 0.631 |
| `W1 + eta * dW1` | loss falls only to 0.534 |
| new `W2` in rule 2 | loss 0.517, gradient wrong |
| `Z1 >= 0` for `Z1 > 0` | no change here |

`A2 + Y` makes output 1's error 1.646 instead of $-0.354$. The sign is wrong, so the update pushes it away from its target.

Using a plus sign in the update of `W1` still lets the loss fall, because the layer 2 updates are correct. A falling loss does not prove the whole step right. Gradient checking does not catch this either: the gradients themselves are right; the fault is in how the update uses them.

Updating `W2` before rule 2 uses it changes `dZ1` to $[-0.069, 0, -0.369]$ instead of $[-0.043, 0, -0.361]$. The loss looks fine, even slightly lower. Only the gradient check catches it, because `dW1` and `db1` no longer match the nudged slopes.

`Z1 >= 0` differs only when some $z$ is exactly 0, which none are here. When it does apply, it gives a neuron that outputs 0 a slope of 1, and therefore an error, against the convention of slope 0.

### Another output layer

When there is one correct class among $K$, use softmax over each row, one-hot targets, and [categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/). The line `dZ2 = A2 - Y` stays the same, so all of `backward` stays. Only the `A2` computation and the loss function that is reported change (summed over the classes, averaged over the rows). This was checked by nudging.

## Symbols

| Symbol | How to say it, and what it means |
|--------|----------------------------------|
| $\delta^{[l]}$ | "delta of layer l": the errors of layer $l$, slope of the loss by each $z$ |
| $\partial L / \partial W$ | "dL by dW": the gradient, one slope per weight, same shape as $W$ |
| $L$ | "capital L": in a slope, the sum of the outputs' loss terms, 1.121; the loss reported is their mean, 0.560 |
| $z^{[l]}$, $a^{[l]}$ | "z of layer l", "a of layer l": the weighted sums, the outputs; $a^{[0]} = x$ |
| $W^{[l]}_{kj}$ | "W k j": the weight into neuron $k$ from neuron $j$ of the layer before |
| $b^{[l]}$ | "b of layer l": the biases |
| $g'$, $\sigma'$ | "g prime", "sigma prime": slope of the activation, of the sigmoid |
| $\odot$ | "Hadamard product": multiply entry by entry |
| $W^\top$ | "W transpose": rows written as columns |
| $\eta$ | "eta": the learning rate |
| $y$ | "y": the targets |
| $N$, $d$, $K$ | "capital N", "d", "capital K": number of examples, inputs, outputs |
| $h$ | "h": the size of the nudge in a gradient check |

## What to remember

- Four steps back: output error (rule 1), output gradients (rule 3), hidden error (rule 2), hidden gradients (rule 3). Then every parameter moves by $-\eta$ times its gradient.
- Sigmoid outputs with binary cross-entropy: $\delta = a - y$, because the sigmoid's slope cancels.
- A weight's gradient is the error of the neuron it feeds, times the input it multiplies. As matrices: $\delta^{[l]} (a^{[l-1]})^\top$, an outer product, same shape as $W^{[l]}$. A bias gradient is the error alone, because its input is always 1.
- The hidden error is the errors of the neurons it feeds, weighted by the connecting weights, added, then times its own slope: $(W^{[2]})^\top \delta^{[2]} \odot g'(z^{[1]})$.
- A ReLU neuron switched off for an input gets no gradient. Weights out of it because its output is 0. Weights into it because its slope is 0. It is dead only if off for every input.
- This example: one update, loss 0.560 to 0.518.
- Examples as rows in code: matrices transposed, products turned round, divide by $N$ once, and rule 2 uses the old `W2`.

## Test yourself

1. Update only $b^{[2]}$, with $\eta = 0.5$. Why is nothing multiplied into a bias gradient, and which parameter of linear regression behaves the same way?

2. Which entries of the $W^{[2]}$ gradient and the $W^{[1]}$ gradient are zero here? Give the reason for each; the reasons are not the same.

3. Same forward pass, but the target is $y = [0, 1]$. Find $\delta^{[2]}$, $\delta^{[1]}$, and the gradients of $W^{[2]}_{11}$ and $W^{[1]}_{31}$.

4. Explain rule 2 in words, using hidden neuron 2 as your example. What does it collect, from where, and why does its error end up 0?

5. Input $(0.5, 1.0)$, same weights, gives $z^{[1]} = [0.55, 0.45, -0.05]$ (worked in the [previous post](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/01-a-2-3-2-network-forward-pass-and-loss/)). Which hidden neuron is off? Which row of the $W^{[1]}$ gradient and which column of the $W^{[2]}$ gradient are zero? What does this tell you about neuron 2?

6. Draw the backward graph from memory, from $L$ to the four gradients, writing on each arrow what it multiplies by. Why can the $W^{[1]}$ gradient not be found without $\delta^{[2]}$?

7. State rules 1 and 3 in words, then work one number each.

8. Why does training need the gradient of every parameter, how are all of them computed, and why is the chain rule needed for $W^{[1]}$?

9. In the NumPy code, with 32 examples, 2 inputs, 3 hidden neurons, 2 outputs: what are the shapes of `Z1`, `dZ2`, and `dW1`? A colleague moves the update of `W2` above the line that computes `dZ1`: which rule breaks, and how would you find it?

> **Answers.**
>
> 1. A bias is a weight on an input that is always 1, so rule 3 multiplies by 1. In linear regression, $\theta_0$ is the weight on $x_0 = 1$.
>
>    $$
>    \begin{aligned}
>    b^{[2]}_1 &= 0.2 - 0.5 \times (-0.354) \\
>    &= 0.377 \\
>    b^{[2]}_2 &= -0.1 - 0.5 \times 0.495 \\
>    &= -0.348
>    \end{aligned}
>    $$
>
> 2. The middle column of the $W^{[2]}$ gradient (weights out of hidden neuron 2): its output was 0. The middle row of the $W^{[1]}$ gradient (weights into it), and $b^{[1]}_2$: the ReLU slope is 0, so its error is 0.
>
> 3. The output error, then what each hidden neuron collects:
>
>    $$
>    \begin{aligned}
>    \delta^{[2]} &= [0.646,\ 0.495] \\
>    &\quad - [0,\ 1] \\
>    &= [0.646,\ -0.505] \\
>    h_1 &: 0.4(0.646) \\
>    &\quad + 0.2(-0.505) \\
>    &= 0.258 - 0.101 \\
>    &= 0.157 \\
>    h_2 &: -0.1(0.646) \\
>    &\quad + 0.7(-0.505) \\
>    &= -0.065 - 0.354 \\
>    &= -0.418 \\
>    h_3 &: 0.6(0.646) \\
>    &\quad - 0.3(-0.505) \\
>    &= 0.387 + 0.152 \\
>    &= 0.539
>    \end{aligned}
>    $$
>
>    The last digit comes from unrounded values. Slopes $[1, 0, 1]$, so $\delta^{[1]} = [0.157, 0, 0.539]$. $W^{[2]}_{11}$: $0.646 \times 0.7 = 0.452$. $W^{[1]}_{31}$: $0.539 \times 1.0 = 0.539$.
>
> 4. Hidden neuron 2 feeds both outputs, with weight $-0.1$ to output 1 and $0.7$ to output 2. Each error times its weight, added: $0.035 + 0.347 = 0.382$. Then times its own ReLU slope: $z = -0.1$, slope 0, error 0. A small change of its $z$ leaves its output at 0 and changes nothing after it.
>
> 5. Neuron 3 is off. Row 3 of the $W^{[1]}$ gradient and column 3 of the $W^{[2]}$ gradient are zero. Neuron 2 is on ($z = 0.45$) and learns from this input: it was only switched off for the first input, not dead.
>
> 6. $L$, slope of BCE, $dL/da^{[2]}$, times the sigmoid slope, $\delta^{[2]}$, which branches: times $(a^{[1]})^\top$ for $W^{[2]}$, unchanged for $b^{[2]}$. From $\delta^{[2]}$: $(W^{[2]})^\top$ times, $dL/da^{[1]}$, times the ReLU slope, $\delta^{[1]}$, which branches: times $x^\top$ for $W^{[1]}$, unchanged for $b^{[1]}$. $W^{[1]}$ reaches the loss only through layer 2: it needs $\delta^{[1]}$, and rule 2 builds that from $\delta^{[2]}$.
>
> 7. Rule 1: the slope of the loss at the output, times the slope of its activation. BCE with sigmoid cancels to $a - y$. Output 1: $0.646 - 1 = -0.354$. Rule 3: the error of the neuron fed, times the input multiplied. $W^{[2]}_{11}$: $-0.354 \times 0.7 = -0.248$.
>
> 8. The loss says how wrong the outputs are, not which parameter to change or which way. The gradient gives the direction and size of each parameter's step. The backward pass finds the errors layer by layer from the output (rules 1, 2), then rule 3 for every weight and bias. $W^{[1]}$ does not appear in the loss formula; it reaches the loss only through $z^{[1]}$, $a^{[1]}$, $z^{[2]}$, $a^{[2]}$. The slope is the product of slopes along that path.
>
> 9. $(32, 3)$, $(32, 2)$, $(2, 3)$ (same shape as `W1`). Rule 2 breaks: it must use the weights from the forward pass. The loss still falls, so compare with nudged slopes: `dW1` and `db1` will disagree.

## Figures

```html figure=steps
<svg viewBox="0 0 300 222" role="img" aria-label="Five steps in a column, each joined to the next by an arrow. 1, output error, by rule 1: a minus y. 2, output gradients, by rule 3 on W2 and b2. 3, hidden error, by rule 2. 4, hidden gradients, by rule 3 on W1 and b1. Steps 1 to 4 are the backward pass and are highlighted. 5, update: each parameter becomes old minus 0.1 times its gradient.">
<style>.steps-back { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); }</style>
<defs><marker id="steps-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<rect class="steps-back" id="steps-b1" x="24.5" y="8.5" width="128" height="30" rx="4"/>
<text class="fig-note" x="8" y="27">1</text>
<text class="fig-text" x="34" y="27">output error</text>
<text class="fig-note" x="162" y="27">rule 1: a − y</text>
<path class="fig-line" d="M88.0 38.5 V52.5" marker-end="url(#steps-arrow)" data-to="steps-b2"/>
<rect class="steps-back" id="steps-b2" x="24.5" y="52.5" width="128" height="30" rx="4"/>
<text class="fig-note" x="8" y="71">2</text>
<text class="fig-text" x="34" y="71">output gradients</text>
<text class="fig-note" x="162" y="71">rule 3 on W[2], b[2]</text>
<path class="fig-line" d="M88.0 82.5 V96.5" marker-end="url(#steps-arrow)" data-to="steps-b3"/>
<rect class="steps-back" id="steps-b3" x="24.5" y="96.5" width="128" height="30" rx="4"/>
<text class="fig-note" x="8" y="115">3</text>
<text class="fig-text" x="34" y="115">hidden error</text>
<text class="fig-note" x="162" y="115">rule 2</text>
<path class="fig-line" d="M88.0 126.5 V140.5" marker-end="url(#steps-arrow)" data-to="steps-b4"/>
<rect class="steps-back" id="steps-b4" x="24.5" y="140.5" width="128" height="30" rx="4"/>
<text class="fig-note" x="8" y="159">4</text>
<text class="fig-text" x="34" y="159">hidden gradients</text>
<text class="fig-note" x="162" y="159">rule 3 on W[1], b[1]</text>
<path class="fig-line" d="M88.0 170.5 V184.5" marker-end="url(#steps-arrow)" data-to="steps-b5"/>
<rect class="fig-box" id="steps-b5" x="24.5" y="184.5" width="128" height="30" rx="4"/>
<text class="fig-note" x="8" y="203">5</text>
<text class="fig-text" x="34" y="203">update</text>
<text class="fig-note" x="162" y="203">old − 0.1 × gradient</text>
</svg>
```

```html figure=factors
<svg viewBox="0 0 300 150" role="img" aria-label="The output error as two factors and their product. Output 1, target 1: the slope of the loss, minus 1.5488, times the sigmoid slope, 0.2288, gives minus 0.354. Output 2, target 0: 1.9802 times 0.2500 gives 0.495. The products, highlighted, equal a minus y: 0.646 minus 1 and 0.495 minus 0.">
<style>.factors-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); }</style>
<rect class="factors-hi" x="236" y="36" width="52" height="54" rx="4"/>
<text class="fig-note" x="124" y="24" text-anchor="middle">dL/da</text>
<text class="fig-note" x="192" y="24" text-anchor="middle">slope</text>
<text class="fig-text" x="262" y="24" text-anchor="middle">delta</text>
<text class="fig-note" x="8" y="56">out 1, y = 1</text>
<text class="fig-note" x="124" y="56" text-anchor="middle">−1.5488</text>
<text class="fig-note" x="158" y="56" text-anchor="middle">×</text>
<text class="fig-note" x="192" y="56" text-anchor="middle">0.2288</text>
<text class="fig-note" x="226" y="56" text-anchor="middle">=</text>
<text class="fig-text" x="262" y="56" text-anchor="middle">−0.354</text>
<text class="fig-note" x="8" y="82">out 2, y = 0</text>
<text class="fig-note" x="124" y="82" text-anchor="middle">1.9802</text>
<text class="fig-note" x="158" y="82" text-anchor="middle">×</text>
<text class="fig-note" x="192" y="82" text-anchor="middle">0.2500</text>
<text class="fig-note" x="226" y="82" text-anchor="middle">=</text>
<text class="fig-text" x="262" y="82" text-anchor="middle">0.495</text>
<path class="fig-line" d="M8 104.5 H292"/>
<text class="fig-note" x="150" y="124" text-anchor="middle">the slope cancels, leaving</text>
<text class="fig-text" x="150" y="142" text-anchor="middle">delta = a − y</text>
</svg>
```

```html figure=outer
<svg viewBox="0 0 300 172" role="img" aria-label="The gradient of W2 as a grid, with the bias gradient beside it. Across the top: hidden outputs a1 = 0.7, 0 and 0.2 from h1, h2 and h3, and 1 for the bias. Down the side: the output errors, minus 0.354 and 0.495. Each cell is its row value times its column value. Row 1: minus 0.248, 0, minus 0.071, and minus 0.354 for the bias. Row 2: 0.347, 0, 0.099, and 0.495 for the bias. The h2 column, highlighted, is all zero.">
<style>.outer-cell { fill: var(--surface); stroke: var(--line); } .outer-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
<rect class="outer-cell" x="73.5" y="49.5" width="49" height="24" rx="2"/>
<rect class="outer-cell" x="125.5" y="49.5" width="49" height="24" rx="2"/>
<rect class="outer-cell" x="177.5" y="49.5" width="49" height="24" rx="2"/>
<rect class="outer-cell" x="237.5" y="49.5" width="49" height="24" rx="2"/>
<rect class="outer-cell" x="73.5" y="75.5" width="49" height="24" rx="2"/>
<rect class="outer-cell" x="125.5" y="75.5" width="49" height="24" rx="2"/>
<rect class="outer-cell" x="177.5" y="75.5" width="49" height="24" rx="2"/>
<rect class="outer-cell" x="237.5" y="75.5" width="49" height="24" rx="2"/>
<rect class="outer-hi" x="123.5" y="46.5" width="52" height="53" rx="4"/>
<text class="fig-note" x="98" y="20" text-anchor="middle">h1</text>
<text class="fig-text" x="98" y="38" text-anchor="middle">0.7</text>
<text class="fig-note" x="150" y="20" text-anchor="middle">h2</text>
<text class="fig-text" x="150" y="38" text-anchor="middle">0</text>
<text class="fig-note" x="202" y="20" text-anchor="middle">h3</text>
<text class="fig-text" x="202" y="38" text-anchor="middle">0.2</text>
<text class="fig-note" x="262" y="20" text-anchor="middle">bias</text>
<text class="fig-text" x="262" y="38" text-anchor="middle">1</text>
<text class="fig-note" x="34" y="38" text-anchor="middle">a[1]</text>
<path class="fig-line" d="M8 46.5 H292"/>
<text class="fig-text" x="34" y="66" text-anchor="middle">−0.354</text>
<text class="fig-note" x="98" y="66" text-anchor="middle">−0.248</text>
<text class="fig-text" x="150" y="66" text-anchor="middle">0</text>
<text class="fig-note" x="202" y="66" text-anchor="middle">−0.071</text>
<text class="fig-note" x="262" y="66" text-anchor="middle">−0.354</text>
<text class="fig-text" x="34" y="92" text-anchor="middle">0.495</text>
<text class="fig-note" x="98" y="92" text-anchor="middle">0.347</text>
<text class="fig-text" x="150" y="92" text-anchor="middle">0</text>
<text class="fig-note" x="202" y="92" text-anchor="middle">0.099</text>
<text class="fig-note" x="262" y="92" text-anchor="middle">0.495</text>
<text class="fig-note" x="34" y="122" text-anchor="middle">delta[2]</text>
<text class="fig-note" x="150" y="122" text-anchor="middle">dL/dW[2]</text>
<text class="fig-note" x="262" y="122" text-anchor="middle">dL/db[2]</text>
<text class="fig-text" x="150" y="146" text-anchor="middle">h2 sent 0</text>
</svg>
```

```html figure=hidden
<svg viewBox="0 0 300 306" role="img" aria-label="Two panels. Panel 1, collect: three hidden nodes h1, h2 and h3 on the left, top to bottom, and two output nodes o1 and o2 on the right. h2 is marked off. Lines join h1 and h3 to both outputs. The output errors, minus 0.354 and 0.495, flow back along the lines, shown as dashed arrows into h2. Each hidden node collects a sum: minus 0.043 for h1, 0.382 for h2, minus 0.361 for h3. For h2: minus 0.1 times minus 0.354 plus 0.7 times 0.495, which is 0.035 plus 0.347, 0.382. Panel 2, times the ReLU slope: h1, z 0.7, collected minus 0.043 times slope 1 gives minus 0.043. h2, z minus 0.1, collected 0.382 times slope 0 gives 0; this row is highlighted. h3, z 0.2, collected minus 0.361 times slope 1 gives minus 0.361.">
<style>.hidden-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .hidden-off { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .hidden-word { fill: var(--accent); } .hidden-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .hidden-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .hidden-tip { fill: var(--accent); } .hidden-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
<defs><marker id="hidden-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="hidden-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-note" x="8" y="16">1  collect from the outputs</text>
<path class="hidden-wire" d="M120.8 46.0 L209.2 62.0 M119.7 49.3 L210.3 98.7 M119.7 118.7 L210.3 69.3 M120.8 122.0 L209.2 106.0"/>
<path class="hidden-back" d="M207.2 66.3 L121.8 81.9" marker-end="url(#hidden-head)"/>
<path class="hidden-back" d="M207.2 101.7 L121.8 86.1" marker-end="url(#hidden-head)"/>
<circle class="hidden-node" cx="110" cy="44" r="11"/>
<text class="fig-note" x="110" y="48" text-anchor="middle">h1</text>
<circle class="hidden-off" cx="110" cy="84" r="11"/>
<text class="fig-note" x="110" y="88" text-anchor="middle">h2</text>
<circle class="hidden-node" cx="110" cy="124" r="11"/>
<text class="fig-note" x="110" y="128" text-anchor="middle">h3</text>
<circle class="hidden-node" cx="220" cy="64" r="11"/>
<text class="fig-note" x="220" y="68" text-anchor="middle">o1</text>
<circle class="hidden-node" cx="220" cy="104" r="11"/>
<text class="fig-note" x="220" y="108" text-anchor="middle">o2</text>
<text class="fig-text hidden-word" x="91" y="104" text-anchor="end">off</text>
<text class="fig-note" x="91" y="48" text-anchor="end">−0.043</text>
<text class="fig-text" x="91" y="88" text-anchor="end">0.382</text>
<text class="fig-note" x="91" y="128" text-anchor="end">−0.361</text>
<text class="fig-note" x="239" y="68">−0.354</text>
<text class="fig-note" x="239" y="108">0.495</text>
<text class="fig-note" x="58" y="150">−0.1 × (−0.354) + 0.7 × 0.495</text>
<path class="fig-line" d="M8 182.5 H292"/>
<text class="fig-note" x="8" y="202">2  times the ReLU slope</text>
<text class="fig-note" x="118" y="224" text-anchor="middle">collected</text>
<text class="fig-note" x="184" y="224" text-anchor="middle">slope</text>
<text class="fig-note" x="252" y="224" text-anchor="middle">delta[1]</text>
<rect class="hidden-hi" x="4" y="255" width="288" height="24" rx="4"/>
<text class="fig-note" x="8" y="248">h1, z 0.7</text>
<text class="fig-note" x="118" y="248" text-anchor="middle">−0.043</text>
<text class="fig-note" x="154" y="248" text-anchor="middle">×</text>
<text class="fig-note" x="184" y="248" text-anchor="middle">1</text>
<text class="fig-text" x="252" y="248" text-anchor="middle">−0.043</text>
<text class="fig-text" x="8" y="272">h2, z −0.1</text>
<text class="fig-text" x="118" y="272" text-anchor="middle">0.382</text>
<text class="fig-text" x="154" y="272" text-anchor="middle">×</text>
<text class="fig-text" x="184" y="272" text-anchor="middle">0</text>
<text class="fig-text" x="252" y="272" text-anchor="middle">0</text>
<text class="fig-note" x="8" y="296">h3, z 0.2</text>
<text class="fig-note" x="118" y="296" text-anchor="middle">−0.361</text>
<text class="fig-note" x="154" y="296" text-anchor="middle">×</text>
<text class="fig-note" x="184" y="296" text-anchor="middle">1</text>
<text class="fig-text" x="252" y="296" text-anchor="middle">−0.361</text>
</svg>
```

```html figure=hgrad
<svg viewBox="0 0 300 198" role="img" aria-label="The gradient of W1 as a grid, with the bias gradient beside it. Across the top: the inputs x1 = 1.0 and x2 = 0.5, and 1 for the bias. Down the side: the hidden errors, minus 0.043, 0 and minus 0.361. Row h1: minus 0.043, minus 0.021, and minus 0.043 for the bias. Row h2, highlighted: all zero. Row h3: minus 0.361, minus 0.181, and minus 0.361 for the bias.">
<style>.hgrad-cell { fill: var(--surface); stroke: var(--line); } .hgrad-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
<rect class="hgrad-cell" x="75.5" y="49.5" width="49" height="24" rx="2"/>
<rect class="hgrad-cell" x="135.5" y="49.5" width="49" height="24" rx="2"/>
<rect class="hgrad-cell" x="225.5" y="49.5" width="49" height="24" rx="2"/>
<rect class="hgrad-cell" x="75.5" y="75.5" width="49" height="24" rx="2"/>
<rect class="hgrad-cell" x="135.5" y="75.5" width="49" height="24" rx="2"/>
<rect class="hgrad-cell" x="225.5" y="75.5" width="49" height="24" rx="2"/>
<rect class="hgrad-cell" x="75.5" y="101.5" width="49" height="24" rx="2"/>
<rect class="hgrad-cell" x="135.5" y="101.5" width="49" height="24" rx="2"/>
<rect class="hgrad-cell" x="225.5" y="101.5" width="49" height="24" rx="2"/>
<rect class="hgrad-hi" x="73.5" y="73.5" width="202" height="27" rx="4"/>
<text class="fig-note" x="100" y="20" text-anchor="middle">x1</text>
<text class="fig-text" x="100" y="38" text-anchor="middle">1.0</text>
<text class="fig-note" x="160" y="20" text-anchor="middle">x2</text>
<text class="fig-text" x="160" y="38" text-anchor="middle">0.5</text>
<text class="fig-note" x="250" y="20" text-anchor="middle">bias</text>
<text class="fig-text" x="250" y="38" text-anchor="middle">1</text>
<text class="fig-note" x="34" y="38" text-anchor="middle">x</text>
<path class="fig-line" d="M8 46.5 H292"/>
<text class="fig-text" x="34" y="66" text-anchor="middle">−0.043</text>
<text class="fig-note" x="100" y="66" text-anchor="middle">−0.043</text>
<text class="fig-note" x="160" y="66" text-anchor="middle">−0.021</text>
<text class="fig-note" x="250" y="66" text-anchor="middle">−0.043</text>
<text class="fig-text" x="34" y="92" text-anchor="middle">0</text>
<text class="fig-text" x="100" y="92" text-anchor="middle">0</text>
<text class="fig-text" x="160" y="92" text-anchor="middle">0</text>
<text class="fig-text" x="250" y="92" text-anchor="middle">0</text>
<text class="fig-text" x="34" y="118" text-anchor="middle">−0.361</text>
<text class="fig-note" x="100" y="118" text-anchor="middle">−0.361</text>
<text class="fig-note" x="160" y="118" text-anchor="middle">−0.181</text>
<text class="fig-note" x="250" y="118" text-anchor="middle">−0.361</text>
<text class="fig-note" x="34" y="148" text-anchor="middle">delta[1]</text>
<text class="fig-note" x="130" y="148" text-anchor="middle">dL/dW[1]</text>
<text class="fig-note" x="250" y="148" text-anchor="middle">dL/db[1]</text>
<text class="fig-text" x="150" y="172" text-anchor="middle">h2's slope is 0</text>
</svg>
```

```html figure=graph
<svg viewBox="0 0 300 314" role="img" aria-label="The backward pass as a graph, read from the top. The loss L, sum of the two outputs 1.121, mean 0.560. A dashed arrow, the slope of BCE, leads down to dL/da2, minus 1.549 and 1.980. Times the sigmoid slope leads to delta2, minus 0.354 and 0.495, highlighted, which branches right to dL/dW2 and dL/db2. W2 transposed times delta2 leads down to dL/da1, minus 0.043, 0.382 and minus 0.361. Times the ReLU slope leads to delta1, minus 0.043, 0 and minus 0.361, highlighted, which branches right to dL/dW1 and dL/db1.">
<style>.graph-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .graph-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .graph-tip { fill: var(--accent); }</style>
<defs><marker id="graph-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="graph-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="graph-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<rect class="fig-box" id="graph-n0" x="8.5" y="8.5" width="150" height="36" rx="4"/>
<text class="fig-text" x="83" y="23" text-anchor="middle">loss L</text>
<text class="fig-note" x="83" y="38" text-anchor="middle">sum 1.121, mean 0.560</text>
<path class="graph-back" d="M53.0 45 V69.5" marker-end="url(#graph-head)" data-to="graph-n1"/>
<text class="fig-note" x="63" y="61">BCE slope</text>
<rect class="fig-box" id="graph-n1" x="8.5" y="70.5" width="150" height="36" rx="4"/>
<text class="fig-note" x="83" y="85" text-anchor="middle">dL/da[2]</text>
<text class="fig-note" x="83" y="100" text-anchor="middle">−1.549, 1.980</text>
<path class="graph-back" d="M53.0 107 V131.5" marker-end="url(#graph-head)" data-to="graph-n2"/>
<text class="fig-note" x="63" y="123">× sigmoid slope</text>
<rect class="graph-hi" id="graph-n2" x="8.5" y="132.5" width="150" height="36" rx="4"/>
<text class="fig-text" x="83" y="147" text-anchor="middle">delta[2]</text>
<text class="fig-text" x="83" y="162" text-anchor="middle">−0.354, 0.495</text>
<path class="graph-back" d="M53.0 169 V193.5" marker-end="url(#graph-head)" data-to="graph-n3"/>
<text class="fig-note" x="63" y="185">W[2] transposed ×</text>
<rect class="fig-box" id="graph-n3" x="8.5" y="194.5" width="150" height="36" rx="4"/>
<text class="fig-note" x="83" y="209" text-anchor="middle">dL/da[1]</text>
<text class="fig-note" x="83" y="224" text-anchor="middle">−0.043, 0.382, −0.361</text>
<path class="graph-back" d="M53.0 231 V255.5" marker-end="url(#graph-head)" data-to="graph-n4"/>
<text class="fig-note" x="63" y="247">× ReLU slope</text>
<rect class="graph-hi" id="graph-n4" x="8.5" y="256.5" width="150" height="36" rx="4"/>
<text class="fig-text" x="83" y="271" text-anchor="middle">delta[1]</text>
<text class="fig-text" x="83" y="286" text-anchor="middle">−0.043, 0, −0.361</text>
<rect class="fig-box" id="graph-g20" x="196.5" y="118.5" width="94" height="24" rx="4"/>
<text class="fig-note" x="243" y="134" text-anchor="middle">dL/dW[2]</text>
<path class="fig-line" d="M158.5 144.0 L195.5 130.0" marker-end="url(#graph-arrow)" data-to="graph-g20"/>
<rect class="fig-box" id="graph-g21" x="196.5" y="158.5" width="94" height="24" rx="4"/>
<text class="fig-note" x="243" y="174" text-anchor="middle">dL/db[2]</text>
<path class="fig-line" d="M158.5 156.0 L195.5 170.0" marker-end="url(#graph-arrow)" data-to="graph-g21"/>
<rect class="fig-box" id="graph-g40" x="196.5" y="242.5" width="94" height="24" rx="4"/>
<text class="fig-note" x="243" y="258" text-anchor="middle">dL/dW[1]</text>
<path class="fig-line" d="M158.5 268.0 L195.5 254.0" marker-end="url(#graph-arrow)" data-to="graph-g40"/>
<rect class="fig-box" id="graph-g41" x="196.5" y="282.5" width="94" height="24" rx="4"/>
<text class="fig-note" x="243" y="298" text-anchor="middle">dL/db[1]</text>
<path class="fig-line" d="M158.5 280.0 L195.5 294.0" marker-end="url(#graph-arrow)" data-to="graph-g41"/>
</svg>
```

```html figure=frozen
<svg viewBox="0 0 300 196" role="img" aria-label="The network after the update, with its values for the same input. Inputs 1.0 and 0.5; hidden z values 0.709, minus 0.1 and 0.281; outputs 0.670 and 0.470. h2 is marked off. The lines into and out of it are faint: their weights did not change, and h2 is still switched off for this input. All other lines are highlighted: their weights changed.">
<style>.frozen-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .frozen-idle { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .frozen-word { fill: var(--accent); } .frozen-on { fill: none; stroke: var(--accent); stroke-width: 1.5; } .frozen-off { fill: none; stroke: var(--muted); stroke-opacity: 0.35; }</style>
<path class="frozen-off" d="M66.8 76.3 L139.2 91.7 M66.8 111.7 L139.2 96.3 M160.8 91.7 L233.2 76.3 M160.8 96.3 L233.2 111.7"/>
<path class="frozen-on" d="M66.8 71.7 L139.2 56.3 M65.3 79.9 L140.7 128.1 M65.3 108.1 L140.7 59.9 M66.8 116.3 L139.2 131.7 M160.8 56.3 L233.2 71.7 M159.3 59.9 L234.7 108.1 M159.3 128.1 L234.7 79.9 M160.8 131.7 L233.2 116.3"/>
<circle class="frozen-node" cx="56" cy="74" r="11"/>
<circle class="frozen-node" cx="56" cy="114" r="11"/>
<circle class="frozen-node" cx="150" cy="54" r="11"/>
<circle class="frozen-idle" cx="150" cy="94" r="11"/>
<text class="fig-text frozen-word" x="167" y="98">off</text>
<circle class="frozen-node" cx="150" cy="134" r="11"/>
<circle class="frozen-node" cx="244" cy="74" r="11"/>
<circle class="frozen-node" cx="244" cy="114" r="11"/>
<text class="fig-text" x="56" y="30" text-anchor="middle">input</text>
<text class="fig-text" x="150" y="30" text-anchor="middle">hidden z</text>
<text class="fig-text" x="244" y="30" text-anchor="middle">output</text>
<text class="fig-note" x="39" y="78" text-anchor="end">1.0</text>
<text class="fig-note" x="39" y="118" text-anchor="end">0.5</text>
<text class="fig-note" x="261" y="78">0.670</text>
<text class="fig-note" x="261" y="118">0.470</text>
<text class="fig-note" x="150" y="168" text-anchor="middle">z: 0.709, −0.1, 0.281</text>
<text class="fig-text" x="150" y="186" text-anchor="middle">h2 still off</text>
</svg>
```
