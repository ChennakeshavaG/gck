# Facts for "Backpropagation by hand: errors, gradients and one update"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- the same network, forward pass and loss, where every starting value comes from; switched off against dead: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/01-a-2-3-2-network-forward-pass-and-loss/
- the three rules derived, another notation, gradient checking, Hadamard product, whole batch in matrices, cost of backpropagation: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/
- the dying ReLU, leaky ReLU: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/
- binary cross-entropy, its slope, the cancelling derived for one neuron: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/
- backpropagation in brief, chain rule refreshed: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/
- matrix product, transpose: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/
- linear regression: the update of $\theta_0$ has no feature value, because $x_0 = 1$: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/
- choosing the learning rate, a step too large jumps past the bottom: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/
- examples as rows of $X$, the gradient for all rows at once: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/
- categorical cross-entropy (for the softmax output): /library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/

Later post, to be named as coming next:
- rule 2 through many layers, how the error's size changes; output error for each pairing of loss and activation: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/

## What problem this solves
- forward pass done (link): loss 0.560, one number for the whole network. says how wrong the outputs are, not which weights made them wrong
- backward pass: for each of the 17 weights and biases ($6 + 3 + 6 + 2$), its gradient = slope of the loss with respect to that number (link, binary cross-entropy)
- update: moves each number a small step against its slope, so the loss falls if the step is small enough
- values left by the forward pass, all the backward pass needs besides the weights:

| Quantity | Value |
| --- | --- |
| input $x$ | $[1.0, 0.5]$ |
| hidden sums $z^{[1]}$ | $[0.7, -0.1, 0.2]$ |
| hidden outputs $a^{[1]}$ | $[0.7, 0, 0.2]$ |
| outputs $a^{[2]}$ | $[0.646, 0.495]$ |
| target $y$ | $[1, 0]$ |
| loss | $0.560$ |

- $a^{[1]} = \text{ReLU}(z^{[1]})$, $a^{[2]} = \sigma(z^{[2]})$, $\sigma$ the sigmoid. vectors are columns, printed in a line to save space
- the weights:

$$
W^{[1]} = \begin{bmatrix} 0.5 & 0.2 \\ -0.3 & 0.8 \\ 0.1 & -0.4 \end{bmatrix}, \quad b^{[1]} = \begin{bmatrix} 0.1 \\ -0.2 \\ 0.3 \end{bmatrix}
$$

$$
W^{[2]} = \begin{bmatrix} 0.4 & -0.1 & 0.6 \\ 0.2 & 0.7 & -0.3 \end{bmatrix}, \quad b^{[2]} = \begin{bmatrix} 0.2 \\ -0.1 \end{bmatrix}
$$

- $W^{[l]}_{kj}$: weight INTO neuron $k$ of layer $l$, FROM neuron $j$ of the layer before. row $k$ = weights into $k$. column $j$ of $W^{[2]}$ = weights out of hidden neuron $j$
- hidden neuron 2: $z = -0.1$, ReLU gives 0, switched off for this input (link). that zero shapes much of what follows

## Which loss the slopes belong to (say it before the first gradient)
- 0.560 = mean of the two outputs' terms. their sum = 1.121. post 01 averages over the $K = 2$ outputs
- in every slope $\partial L / \partial \cdot$ of this post, $L$ = the SUM of the outputs' terms, 1.121. usual convention for this example. keeps the output error as plain $a - y$
- slopes of the mean = exactly half: $\delta^{[2]} = [-0.177, 0.248]$, and every other gradient halved too
- halving every gradient = halving the learning rate. step at $\eta = 0.1$ with the slopes here = step at $\eta = 0.2$ on the mean loss
- reported loss stays the mean: 0.560 before, 0.518 after. sum and mean go down together

## Sharing out the blame. Figure `steps`
- `steps`: five boxes top to bottom. 1 output error, rule 1, $a - y$. 2 output gradients, rule 3 on W[2], b[2]. 3 hidden error, rule 2. 4 hidden gradients, rule 3 on W[1], b[1]. 5 update, old minus 0.1 times gradient. steps 1 to 4 highlighted = the backward pass
- order from output to input. output error first: the output is the only place where the network meets the target. output gradients come from it. hidden error is worked out from the output error. first layer's gradients from the hidden error. steps 2 and 4 each need only the error just before them. the update uses all the gradients
- analogy: three people together make a total error of 10 units. total known first, not each one's part. backpropagation works out each one's share, each changes their own work to match
- where the analogy stops: shares here are slopes, not pieces of 0.560. how much the loss would move if that part moved. can be negative or zero, need not add up to the total

## The three rules
- error of a neuron, $\delta$: how much the loss changes when that neuron's sum $z$ changes a little, $\delta = \partial L / \partial z$. $\delta^{[l]}$ = list for layer $l$, one entry per neuron
- rule 1, an output neuron: loss's slope at the output, times the activation's slope
- rule 2, a hidden neuron: errors of the neurons it feeds, each times the connecting weight, added, then times its own slope
- rule 3, any weight: error of the neuron it feeds, times the input it multiplies. bias: the error alone

$$
\begin{aligned}
\delta^{[2]} &= \frac{\partial L}{\partial a^{[2]}} \odot g'(z^{[2]}) \\
\delta^{[1]} &= (W^{[2]})^\top \delta^{[2]} \odot g'(z^{[1]}) \\
\frac{\partial L}{\partial W^{[l]}_{kj}} &= \delta^{[l]}_k \, a^{[l-1]}_j \\
\frac{\partial L}{\partial b^{[l]}_k} &= \delta^{[l]}_k
\end{aligned}
$$

- lines in order: rule 1, rule 2, rule 3, rule 3 for a bias
- $g'$ = slope of that layer's activation. $a^{[l-1]}$ = what layer $l$ receives, $a^{[0]} = x$
- $\odot$ = Hadamard product, entry by entry (link). in rule 2 the matrix product is done first, then $\odot$
- conditions: fully connected layers, vectors as columns, one example, activation applied to each neuron on its own (sigmoid, ReLU). rule 1 in this $\odot$ form does not fit softmax, where every output depends on every sum. softmax with categorical cross-entropy still ends in prediction minus target (next post, link)
- more layers: rule 2 repeats, layer $l$ from layer $l + 1$, with $W^{[l+1]}$
- the other post on the three rules (link) writes the same things differently: error $d$ for $\delta$. $w_{ij}$ from neuron $i$ to $j$, here $W_{kj}$ into $k$ from $j$. target $t$ for $y$. activation $f$ for $g$. layer as superscript $(\ell)$ for $[l]$. rule 2's sum called the carried error. rule numbers: some texts use another order

### Why the chain rule
- rules = the chain rule (link) worked out once, not redone per weight. chain rule done directly for one weight gives the same number
- loss is written in the outputs and the target. $W^{[1]}$ does not appear in it. $W^{[1]}$ reaches the loss only through $z^{[1]}$, $a^{[1]}$, $z^{[2]}$, $a^{[2]}$. slope = product of slopes along that path:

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

- shows which slopes are multiplied. with matrices, the order, the transpose and the $\odot$ are as in the rules. a neuron feeding two outputs has two paths, and the slopes of the paths are added: the sum in rule 2
- first two factors = $\delta^{[2]}$ (rule 1). next two turn it into $\delta^{[1]}$ (rule 2). last = the input $x$ (rule 3)
- deeper: each $\delta$ computed once, reused by every weight that needs it. so the backward pass costs about as much as a forward pass, a training step about two forward passes. closer count of the matrix products: backward pass about two, step about three (link)

## Step 1: the output error. Figure `factors`
$$
\begin{aligned}
\delta^{[2]} &= a^{[2]} - y \\
&= \begin{bmatrix} 0.646 \\ 0.495 \end{bmatrix} - \begin{bmatrix} 1 \\ 0 \end{bmatrix} = \begin{bmatrix} -0.354 \\ 0.495 \end{bmatrix}
\end{aligned}
$$

- $[2]$ = layer number, not a power. here the output layer. the hidden layer's error is $\delta^{[1]}$
- signs: output 1 below its target, error negative. output 2 above its target, error positive
- why so plain. rule 1 = two factors. for binary cross-entropy and the sigmoid:

$$
\frac{\partial L}{\partial a} = \frac{a - y}{a(1 - a)}, \qquad \sigma'(z) = a(1 - a)
$$

- second factor cancels the bottom of the first. $a - y$ left. derived for one neuron (link). same for two outputs, because each output's term of the loss involves only that output
- `factors`: the numbers. output 1: $-1.5488 \times 0.2288 = -0.354$. output 2: $1.9802 \times 0.2500 = 0.495$. below: the slope cancels, delta = a minus y
- condition: $\delta = a - y$ holds for sigmoid with binary cross-entropy (sum over outputs). not for every loss
- a short form of rule 1 seen in texts, (predicted minus actual) times the slope of the output, belongs to squared error (half the square), whose slope at the output is $a - y$. used here it multiplies by the sigmoid's slope once too often: $[-0.081, 0.124]$, wrong for this loss

## Step 2: the output gradients. Figure `outer`
- rule 3 for all of $W^{[2]}$ at once: $\partial L / \partial W^{[2]} = \delta^{[2]} (a^{[1]})^\top$ (put it on a display line)
- **outer product**: a column times a row. a grid, entry $(k, j)$ = entry $k$ of the column times entry $j$ of the row. column of 2, row of 3: a $2 \times 3$ grid, same shape as $W^{[2]}$. has to be: one gradient per weight
- `outer`: grid. down the side the errors $-0.354$, $0.495$. across the top $a^{[1]} = 0.7, 0, 0.2$, and 1 for the bias. cells: row 1 $-0.248, 0, -0.071$, bias $-0.354$. row 2 $0.347, 0, 0.099$, bias $0.495$. $h_2$ column highlighted, all zero
- one cell in full: $-0.354 \times 0.7 = -0.248$, for $W^{[2]}_{11}$
- middle column 0: hidden neuron 2 sent 0 forward
- bias gradients = the errors, $[-0.354, 0.495]$. question: why is nothing multiplied in? a bias = a weight on an extra input that is always 1, so rule 3 multiplies by 1. same as $\theta_0$ in linear regression, with $x_0 = 1$ (link)

## Step 3: the hidden error. Figure `hidden`
- each hidden neuron feeds both outputs, so it collects both errors, each times the joining weight (the carried error). then times its own ReLU slope
- `hidden`: panel 1, errors flowing back from $o_1$, $o_2$ to $h_1, h_2, h_3$, sums $-0.043$, $0.382$, $-0.361$, dashed arrows into $h_2$, which is marked off. panel 2, each sum times its slope 1, 0, 1. $h_2$ collected the largest amount and loses all of it
- collecting for all three at once = product with the transpose of $W^{[2]}$ (rows written as columns, link):

$$
\begin{aligned}
&(W^{[2]})^\top \delta^{[2]} \\
&= \begin{bmatrix} 0.4 & 0.2 \\ -0.1 & 0.7 \\ 0.6 & -0.3 \end{bmatrix}
\begin{bmatrix} -0.3543 \\ 0.4950 \end{bmatrix} \\
&= \begin{bmatrix} -0.1417 + 0.0990 \\ 0.0354 + 0.3465 \\ -0.2126 - 0.1485 \end{bmatrix}
= \begin{bmatrix} -0.043 \\ 0.382 \\ -0.361 \end{bmatrix}
\end{aligned}
$$

- four decimals inside, so that the last digit comes out right
- why the transpose: weights out of hidden neuron $j$ = column $j$ of $W^{[2]}$. forward pass reads the matrix by rows, each output gathers from all hidden neurons. backward pass reads it by columns, each hidden neuron gathers from all outputs. in code, only the order of the indices:

```java
// Rule 2 for each hidden neuron j: gather the output errors along its weights.
for (int j = 0; j < 3; j++) {
    double collected = 0;
    for (int k = 0; k < 2; k++) {
        collected += W2[k][j] * delta2[k];   // column j of W2: weights out of neuron j
    }
    delta1[j] = collected * (z1[j] > 0 ? 1 : 0);   // times the ReLU slope
}
```

- ReLU slope: 1 where $z > 0$, 0 where $z < 0$, at exactly 0 taken as 0 by convention (no single slope there). true for any task, nothing to do with yes-or-no outputs
- $z^{[1]} = [0.7, -0.1, 0.2]$, slopes $[1, 0, 1]$:

$$
\delta^{[1]} = \begin{bmatrix} -0.043 \\ 0.382 \\ -0.361 \end{bmatrix} \odot \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix} = \begin{bmatrix} -0.043 \\ 0 \\ -0.361 \end{bmatrix}
$$

## Step 4: the hidden gradients. Figure `hgrad`
- rule 3 again, input $x$ in place of $a^{[1]}$:

$$
\begin{aligned}
\frac{\partial L}{\partial W^{[1]}} &= \delta^{[1]} x^\top \\
\frac{\partial L}{\partial b^{[1]}} &= \delta^{[1]}
\end{aligned}
$$

- 3 errors by 2 inputs: a $3 \times 2$ grid, shape of $W^{[1]}$
- `hgrad`: side $-0.043, 0, -0.361$. top $x_1 = 1.0$, $x_2 = 0.5$, bias 1. row $h_1$: $-0.043, -0.021$, bias $-0.043$. row $h_2$ highlighted, all 0. row $h_3$: $-0.361, -0.181$, bias $-0.361$
- rounding: $W^{[1]}_{12}$ entry = $-0.0427 \times 0.5 = -0.0214$, so $-0.021$. from the rounded $-0.043$: $-0.0215$, which some worked answers print as $-0.022$. new weight the same either way, 0.202
- hidden neuron 2: zeros in two places, two different reasons
  - weights OUT of it (middle column of the $W^{[2]}$ gradient): its output was 0
  - weights INTO it and its bias (middle row of the $W^{[1]}$ gradient): its slope was 0, so its error is 0

## The backward pass as a graph. Figure `graph`
- computational graph, same kind of drawing as the forward pass (link). each node worked out from the node above
- `graph`: from the top. loss L (sum 1.121, mean 0.560). BCE slope gives dL/da[2] $= -1.549, 1.980$. times sigmoid slope gives delta[2]. W[2] transposed times it gives dL/da[1] $= -0.043, 0.382, -0.361$. times ReLU slope gives delta[1]. the two deltas highlighted, each branches to its layer's dL/dW and dL/db
- shows why the order is fixed: $\delta^{[1]}$ cannot be found before $\delta^{[2]}$

## Step 5: one update. Figure `frozen`
- new = old $- \eta \times$ gradient. $\eta = 0.1$, the learning rate (some texts write $\alpha$)
- one in full: $W^{[2]}_{11}$: $0.4 - 0.1 \times (-0.248) = 0.4248$, so 0.425

| Parameter | Gradient | Old to new |
| --- | --- | --- |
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

- negative gradient: loss falls as the parameter rises, so the parameter goes up. positive: the other way
- five of 17 do not move: two weights out of hidden neuron 2, two into it, its bias
- one iteration = one forward pass, one backward pass, one update
- check, not part of the method: forward pass again with the new numbers. quick way to catch a sign error
- `frozen`: network after the update. hidden $z$ = 0.709, $-0.1$, 0.281 (from the rounded weights of the table). outputs 0.670, 0.470. changed weights highlighted, the four lines of $h_2$ faint, $h_2$ still off

| | Before | After |
| --- | --- | --- |
| output 1, target 1 | 0.646 | 0.670 |
| output 2, target 0 | 0.495 | 0.470 |
| loss (mean) | 0.560 | 0.518 |

- both outputs nearer their targets, loss down by 0.042. training repeats the loop, many times, many examples
- for this one example a larger $\eta$ lowers the loss further (every rate tried up to 10). over a whole data set a step that large can overshoot. $\eta$ chosen by watching the loss over all the data (link)
- hidden neuron 2: still $z = -0.1$, none of its numbers changed. trained on this input alone, stays off at every step: gradient 0 moves nothing. another input can switch it on, then it learns from that input
- switched off for every input = dead (link). plain gradient descent then never changes its weights. in the first hidden layer it stays dead, since its inputs are the data. the dying ReLU problem. leaky ReLU avoids it: small slope for negative $z$ (link)

## Only one parameter's gradient wanted
- how far back depends on where the parameter sits. steps worth practising: rules 2 and 3 in the hidden layer, since rule 1 here is one subtraction
- $W^{[2]}$ or $b^{[2]}$: $\delta^{[2]} = a^{[2]} - y$, then rule 3
- $W^{[1]}$ or $b^{[1]}$: $\delta^{[2]}$, then $\delta^{[1]}$ by rule 2, then rule 3
- single entry: only the errors on its paths. $W^{[1]}_{31}$, from $x_1$ into hidden neuron 3: rule 2 for neuron 3 alone, then rule 3:

$$
\begin{aligned}
\delta^{[1]}_3 &= 0.6 \times (-0.354) \\
&\quad + (-0.3) \times 0.495 = -0.361 \\
\frac{\partial L}{\partial W^{[1]}_{31}} &= \delta^{[1]}_3 \times x_1 \\
&= -0.361 \times 1.0 = -0.361
\end{aligned}
$$

- (slope of neuron 3 is 1, so nothing changes there)
- one or two neurons per layer: same work, shorter lists
- libraries compute all this automatically. knowing the rules: lets a person check a gradient, see why a neuron stopped learning, find why a network does not train

## The same step in NumPy
- purpose: forward pass, backward pass, update, for any number of examples at once, checked on the numbers just worked
- by hand: one example, a column. in code: $N$ examples, one per ROW of `X`, as in the design matrix (link), but no column of ones: the biases are kept apart. `X` is $(N, d)$, $d$ = number of inputs = 2. `Y` is $(N, K)$, $K$ = number of outputs = 2. here $N = 1$
- so every weight matrix is the transpose of the one by hand: `W1` is $(d, 3)$, `W2` is $(3, K)$. row = neuron it comes from, column = neuron it goes into
- and the products turn round:

| By hand, columns | In code, rows |
| --- | --- |
| $W^{[1]} x + b^{[1]}$ | `X @ W1 + b1` |
| $\delta^{[2]} (a^{[1]})^\top$ | `A1.T @ dZ2 / N` |
| $(W^{[2]})^\top \delta^{[2]}$ | `dZ2 @ W2.T` |

- `@` = matrix product. `*` = entry by entry, the $\odot$. `.T` = transpose. `dZ2`, `dZ1` = $\delta^{[2]}$, $\delta^{[1]}$, one row per example
- divide by $N$: gradient = average over the examples. once only, in rule 3, not also in `dZ2`. bias: `mean(axis=0)` averages down the rows, same division. with $N = 1$ it changes nothing
- `Z1 > 0`: grid of true and false, multiplies as 1 and 0: the ReLU slope, 0 at exactly 0
- `backward` is called before any update, so rule 2 uses the old `W2`: the one that made the forward pass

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
dW1, db1, dW2, db2, dZ1, dZ2 = backward(X, Y, Z1, A1, A2, W2)
print("A2 ", A2.round(3))
print("dZ2", dZ2.round(3))
print("dZ1", dZ1.round(3))
print("dW2", dW2.round(3).tolist())
print("dW1", dW1.round(3).tolist())
print("loss before", round(bce(A2, Y), 3))

new = [W1 - eta * dW1, b1 - eta * db1,
       W2 - eta * dW2, b2 - eta * db2]
A2_new = forward(X, *new)[2]
print("A2 after   ", A2_new.round(3))
print("loss after ", round(bce(A2_new, Y), 3))
```

Output:

```text
A2  [[0.646 0.495]]
dZ2 [[-0.354  0.495]]
dZ1 [[-0.043  0.    -0.361]]
dW2 [[-0.248, 0.347], [0.0, 0.0], [-0.071, 0.099]]
dW1 [[-0.043, 0.0, -0.361], [-0.021, 0.0, -0.181]]
loss before 0.56
A2 after    [[0.67 0.47]]
loss after  0.518
```

- reading it: `A2`, `dZ2`, `dZ1`, both losses = the values by hand. `dW2`, `dW1` = the grids by hand with rows and columns swapped. `0.56` = 0.560, NumPy drops the last zero

### Checking the gradients by nudging
- gradient checking (link): raise one number by a tiny $h$, run forward, lower it by $h$, run forward, difference of the losses over $2h$ = measured slope. no rule used, so an independent check
- the loss to nudge must be the one the gradients belong to: summed over the $K$ outputs, averaged over the $N$ rows. = $K$ times the mean that `bce` returns. nudging the mean gives exactly half of every gradient, and a right backward pass would look wrong

```python
# Continues the code above: nudge each of the 17 numbers up and down.
def summed_loss(params):            # sum over outputs, mean over rows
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

Output:

```text
17 slopes, all within 1e-8: True
```

- all 17 agree. also checked with two rows, $(1.0, 0.5)$ and $(0.5, 1.0)$, both targets $[1, 0]$: agree again, so the division by $N$ is right
- limits: ReLU has a corner at 0. check is safe only where no $z$ is within the nudge of 0. here the nearest is $-0.1$. needs two forward passes per number: a test, never part of training
- needs `W1`, `b1`, `W2`, `b2` as they were before the update: the code keeps them, the new values are in `new`

### Four mistakes, each tried on this example (right step: loss 0.518)

| Mistake | What happens |
| --- | --- |
| `A2 + Y` for `A2 - Y` | loss rises to 0.631 |
| `W1 + eta * dW1` | loss falls only to 0.534 |
| new `W2` in rule 2 | loss 0.517, gradient wrong |
| `Z1 >= 0` for `Z1 > 0` | no change here |

- `A2 + Y`: output 1's error becomes 1.646 in place of $-0.354$, wrong sign, pushes it away from its target
- plus sign in the update of `W1`: loss still falls, because the layer 2 updates are right. so a falling loss does not prove the step right. nudging does not see it either: the gradients are right, the fault is in the update
- `W2` updated before rule 2 uses it: `dZ1` becomes $[-0.069, 0, -0.369]$ in place of $[-0.043, 0, -0.361]$. loss looks fine, even slightly lower. only the gradient check catches it
- `Z1 >= 0`: differs only when some $z$ is exactly 0, none here. then a neuron that outputs 0 is given slope 1, and an error, against the convention of slope 0

### Another output layer
- one correct class among $K$: softmax over each row, one-hot targets, categorical cross-entropy (link). `dZ2 = A2 - Y` stays, so all of `backward` stays. change: the `A2` line, and the loss function that is reported (summed over the classes, averaged over the rows). checked by nudging

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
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

## To remember
- four steps back: output error (rule 1), output gradients (rule 3), hidden error (rule 2), hidden gradients (rule 3). then every parameter moves by $-\eta$ times its gradient
- sigmoid outputs with binary cross-entropy: $\delta = a - y$, the sigmoid's slope cancels
- weight's gradient = error of the neuron it feeds times the input it multiplies. as matrices $\delta^{[l]} (a^{[l-1]})^\top$, an outer product, shape of $W^{[l]}$. bias: the error alone, its input is always 1
- hidden error = errors of the neurons it feeds, weighted by the connecting weights, added, times its own slope: $(W^{[2]})^\top \delta^{[2]} \odot g'(z^{[1]})$
- ReLU neuron switched off for an input: no gradient. weights out of it because its output is 0, weights into it because its slope is 0. dead only if off for every input
- this example: one update, loss 0.560 to 0.518
- examples as rows in code: matrices transposed, products turned round, divide by $N$ once, rule 2 uses the old `W2`

## Test yourself
1. update only $b^{[2]}$, with $\eta = 0.5$. why is nothing multiplied into a bias gradient, and which parameter of linear regression behaves the same way? -> a bias is a weight on an input that is always 1. $\theta_0$, the weight on $x_0 = 1$

$$
\begin{aligned}
b^{[2]}_1 &= 0.2 - 0.5 \times (-0.354) \\
&= 0.377 \\
b^{[2]}_2 &= -0.1 - 0.5 \times 0.495 \\
&= -0.348
\end{aligned}
$$

2. which entries of the $W^{[2]}$ gradient and the $W^{[1]}$ gradient are 0 here? reason for each, not the same -> middle column of the first (weights out of hidden neuron 2): its output was 0. middle row of the second (weights into it), and $b^{[1]}_2$: ReLU slope 0, so error 0
3. same forward pass, target $y = [0, 1]$. find $\delta^{[2]}$, $\delta^{[1]}$, the gradients of $W^{[2]}_{11}$ and $W^{[1]}_{31}$ ->

$$
\begin{aligned}
\delta^{[2]} &= [0.646 - 0,\ 0.495 - 1] \\
&= [0.646,\ -0.505] \\
h_1 &: 0.4(0.646) + 0.2(-0.505) \\
&= 0.258 - 0.101 = 0.157 \\
h_2 &: -0.1(0.646) + 0.7(-0.505) \\
&= -0.065 - 0.354 = -0.418 \\
h_3 &: 0.6(0.646) - 0.3(-0.505) \\
&= 0.387 + 0.152 = 0.539
\end{aligned}
$$

   (last digit from unrounded values.) slopes $[1, 0, 1]$, so $\delta^{[1]} = [0.157, 0, 0.539]$. $W^{[2]}_{11}$: $0.646 \times 0.7 = 0.452$. $W^{[1]}_{31}$: $0.539 \times 1.0 = 0.539$
4. rule 2 in words, with hidden neuron 2: what it collects, from where, why its error ends up 0 -> feeds both outputs, weight $-0.1$ to output 1, $0.7$ to output 2. each error times its weight, added: $0.035 + 0.347 = 0.382$. times its own ReLU slope: $z = -0.1$, slope 0, error 0. a small change of its $z$ leaves its output at 0 and changes nothing after it
5. input $(0.5, 1.0)$, same weights, gives $z^{[1]} = [0.55, 0.45, -0.05]$ (worked in the post before, link). which hidden neuron is off? which row of the $W^{[1]}$ gradient, which column of the $W^{[2]}$ gradient are 0? what does it say about neuron 2? -> neuron 3. row 3, column 3. neuron 2 is on ($z = 0.45$) and learns from this input: it was only switched off for the first input, not dead
6. draw the backward graph from memory, from $L$ to the four gradients, on each arrow what it multiplies by. why can the $W^{[1]}$ gradient not be found without $\delta^{[2]}$? -> $L$, slope of BCE, dL/da[2], times the sigmoid slope, $\delta^{[2]}$, branches: times $(a^{[1]})^\top$ for $W^{[2]}$, unchanged for $b^{[2]}$. from $\delta^{[2]}$: $(W^{[2]})^\top$ times, dL/da[1], times the ReLU slope, $\delta^{[1]}$, branches: times $x^\top$ for $W^{[1]}$, unchanged for $b^{[1]}$. $W^{[1]}$ reaches the loss only through layer 2: needs $\delta^{[1]}$, and rule 2 builds that from $\delta^{[2]}$
7. rules 1 and 3 in words, one number each -> rule 1: slope of the loss at the output times slope of its activation. BCE with sigmoid: cancels to $a - y$, output 1: $0.646 - 1 = -0.354$. rule 3: error of the neuron fed times the input multiplied. $W^{[2]}_{11}$: $-0.354 \times 0.7 = -0.248$
8. why does training need the gradient of every parameter, how are all of them computed, and why is the chain rule needed for $W^{[1]}$? -> loss says how wrong, not which number to change or which way. the gradient gives direction and size of each parameter's step. backward pass: errors layer by layer from the output (rules 1, 2), then rule 3 for every weight and bias. $W^{[1]}$ does not appear in the loss formula, reaches it only through $z^{[1]}, a^{[1]}, z^{[2]}, a^{[2]}$: slope = product along that path
9. in the NumPy code, with 32 examples, 2 inputs, 3 hidden neurons, 2 outputs: shapes of `Z1`, `dZ2`, `dW1`? a colleague moves the update of `W2` above the line for `dZ1`: which rule breaks, how to find it? -> $(32, 3)$, $(32, 2)$, $(2, 3)$ like `W1`. rule 2: it must use the weights of the forward pass. loss still falls, so compare with nudged slopes: `dW1` and `db1` disagree
