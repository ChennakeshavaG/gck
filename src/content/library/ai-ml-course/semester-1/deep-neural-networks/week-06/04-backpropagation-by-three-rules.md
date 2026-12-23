---
title: "Backpropagation through the network: three rules, the update, and why it is fast"
date: 2026-12-06
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "The three rules of backpropagation applied to a 2-3-2-1 network, every gradient worked by hand, the weight update, the training loop in NumPy, and why it costs only about two forward passes."
---

When we [trained a single neuron by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/02-one-neuron-trained-by-hand/), the gradient of the loss for one weight was a chain of derivatives, written out link by link. That chain was short: input, weighted sum, activation, loss.

A network with hidden layers makes the chain long. A weight near the input reaches the loss through every layer after it. The [2-3-2-1 network from the previous post](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/) has 20 parameters. Writing a separate chain for each of them would be slow and easy to get wrong.

The chains share most of their links. That shared pattern, written once, gives three rules. Those three rules are backpropagation, which we [met in brief in Week 1](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/). Every gradient then comes from numbers the forward pass has already produced, plus the weights and the target.

## The network and the forward pass

We use the same 2-3-2-1 network with the same starting values as the [previous post](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/). The names follow that post: layer A is layer $[1]$, with neurons $a_1$, $a_2$, $a_3$. Layer B is layer $[2]$, with neurons $b_1$, $b_2$. The output $o$ is layer $[3]$. Every neuron uses the sigmoid.

A note on the name $b$: $b_1$ and $b_2$ (no square brackets) are the neurons of layer B. $b^{[2]}$ (square brackets) is the column of biases of layer 2, and $b^{[2]}_1$ is the bias of neuron $b_1$.

$W^{[l]}_{kj}$ is the weight into neuron $k$ of layer $l$, from neuron $j$ of the layer before. Each row of $W^{[l]}$ holds the weights going into one neuron; each column holds the weights coming from one neuron of the previous layer.

The starting weights and biases:

$$
\begin{aligned}
W^{[1]} &= \begin{bmatrix}
0.2 & 0.5 \\
-0.4 & 0.1 \\
0.3 & -0.2
\end{bmatrix}, \\
b^{[1]} &= \begin{bmatrix}
0.1 \\ -0.1 \\ 0.2
\end{bmatrix}
\end{aligned}
$$

$$
\begin{aligned}
W^{[2]} &= \begin{bmatrix}
0.3 & 0.1 & -0.5 \\
-0.2 & 0.4 & 0.2
\end{bmatrix}, \\
b^{[2]} &= \begin{bmatrix}
0.05 \\ -0.05
\end{bmatrix}
\end{aligned}
$$

$$
\begin{aligned}
W^{[3]} &= \begin{bmatrix}
0.6 & -0.3
\end{bmatrix}, \\
b^{[3]} &= 0.1
\end{aligned}
$$

The [forward pass](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/) with input $(0.5, 0.8)$ gives these outputs:

$$
\begin{aligned}
a_1 &= 0.645656 \\
a_2 &= 0.445221 \\
a_3 &= 0.547358
\end{aligned}
$$

$$
\begin{aligned}
b_1 &= 0.503635 \\
b_2 &= 0.527081
\end{aligned}
$$

$$
o = 0.560713
$$

The target is $t = 0.9$. The loss is half the squared error:

$$
\begin{aligned}
L &= \tfrac{1}{2}(o - t)^2 \\
&= 0.0576
\end{aligned}
$$

The figure below shows the network twice. The top panel is the forward pass: each neuron's output, computed left to right, ending in the loss. The bottom panel is the backward pass: each neuron's error term $d$, starting at the output and moving right to left. Every neuron outside the input layer gets one number, its error term, found from the output back to layer A.

```figure
whole
The network drawn twice. Top: forward pass, each neuron labelled with its output, left to right, ending in the loss. Bottom: backward pass, each neuron labelled with its error term d, right to left.
```

## The error term d, and three rules

The **error term** of a neuron, written $d$, measures how much the loss changes when that neuron's weighted sum $z$ changes a little:

$$
d_j = \frac{\partial L}{\partial z_j}
$$

Here $z_j$ is neuron $j$'s [pre-activation](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/): the weighted sum before the activation function is applied. We name $d$ by the neuron: $d_o$, $d_{b_1}$, $d_{a_1}$. The column of all error terms of a whole layer is $\delta^{[l]}$, so $\delta^{[2]}$ holds $d_{b_1}$ and $d_{b_2}$.

A negative $d$ means the loss falls if $z_j$ rises. A large $d$ in size means this neuron's weighted sum has a large effect on the loss. One way to read it: the neuron's share of the blame for the error, handed back from the output in proportion to the weights.

Three rules find every error term and every gradient in the network.

**Rule 1 (output neuron).** Take the slope of the loss at the output and multiply by the slope of the output neuron's activation:

$$
\begin{aligned}
d_o &= \frac{\partial L}{\partial o}\, f'(z_o) \\
&= (o - t)\, f'(z_o)
\end{aligned}
$$

The second line holds only for half the squared error. A different loss, or a different output activation, changes only this rule. Each standard pairing is covered in a [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/).

**Rule 2 (hidden neuron).** For each neuron in the next layer, take its error term $d_k$ and multiply by the weight $W_{kj}$ that joins it to this neuron. Add all those products. That sum is the **carried error**: the part of the total error that reaches this neuron through its outgoing connections. Then multiply by this neuron's own slope:

$$
d_j = \Big(\sum_k W_{kj}\, d_k\Big)
f'(z_j)
$$

Here $k$ runs over the neurons of the next layer, and $W_{kj}$ is a weight in the next layer's matrix. Because $W_{kj}$ means "into $k$ from $j$", the sum runs down column $j$ of that matrix, which collects all the weights out of neuron $j$.

When a neuron feeds more than one neuron in the next layer, there are [several paths to the loss, and the chain rule adds their slopes](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/). That addition is the sum in Rule 2: one term per outgoing connection.

**Rule 3 (any weight or bias).** The gradient of the loss for a weight is the error term of the neuron it goes into, times the output of the neuron it comes from (for the first layer, that output is the input $x$). For a bias, the gradient is simply the error term of its neuron:

$$
\begin{aligned}
\frac{\partial L}{\partial W_{kj}} &= d_k\, h_j \\
\frac{\partial L}{\partial b_k} &= d_k
\end{aligned}
$$

Here $j$ is in the layer before and $k$ is in the layer whose weights these are. Compare this with [linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/), where each weight's gradient is the error times its feature. Rule 3 is the same idea: the error term stands in for the error, and the output of the previous neuron stands in for the feature.

**Conditions.** These rules assume fully connected layers, one example at a time, and an activation function applied to each neuron on its own. Rule 1 in this form does not fit softmax, where every output depends on every $z$. However, softmax paired with categorical cross-entropy still ends in prediction minus target (covered in the [later post on output error pairings](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/)).

### The slope of a neuron

The term $f'(z)$ in Rules 1 and 2 is the **slope of a neuron**: the derivative of its activation function at its own $z$. For a sigmoid neuron, [the slope is](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/):

$$
\sigma'(z) = \sigma(z)(1 - \sigma(z))
$$

The output of a sigmoid neuron is $\sigma(z)$, so its slope is just its output times one minus its output. Every output is already known from the forward pass: no derivative needs to be taken again. For example, $b_2$ has output 0.527081, so its slope is $0.527081 \times 0.472919 = 0.249267$.

## Where the rules come from

Each rule is the [chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/), applied once and then reused.

**Rule 1** is the [single-neuron chain](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/02-one-neuron-trained-by-hand/), stopped at $z$. The loss $L$ depends on the output $o$, and $o$ depends on $z_o$. With $L = \tfrac{1}{2}(o - t)^2$, the first factor is $o - t$. For a sigmoid output, the second factor is $o(1 - o)$.

**Rule 2** follows a hidden neuron forward. Take $b_1$: it reaches the loss only through the output neuron's weighted sum:

$$
z_o = 0.6\, b_1 - 0.3\, b_2 + 0.1
$$

If we raise $z_{b_1}$ a little, $b_1$ changes by its slope $b_1(1 - b_1)$. Then $z_o$ changes by 0.6 for each unit of $b_1$. And the loss changes by $d_o$ for each unit of $z_o$. Multiplying those three links:

$$
\begin{aligned}
d_{b_1} &= d_o \times 0.6 \\
&\quad \times b_1(1 - b_1)
\end{aligned}
$$

Neuron $a_1$ feeds both $b_1$ and $b_2$, so it has two paths to the loss. The chain rule adds the slopes of the two paths, which is the sum in Rule 2. Each term is a next-layer error term times the weight on that connection.

```figure
hidden
Rule 2 at neuron a1. Error terms of b1 and b2 come back along the two outgoing connections, each multiplied by its weight. Their sum, times the slope of a1, gives the error term of a1.
```

**Rule 3** comes from what a weight multiplies. Neuron $k$'s weighted sum is:

$$
z_k = \sum_j W_{kj}\, h_j + b_k
$$

Only one term contains $W_{kj}$. The slope of $z_k$ with respect to $W_{kj}$ is $h_j$, the number it multiplies. So the gradient is $d_k$ times $h_j$. For a bias, nothing multiplies it, the slope is 1, and the gradient is $d_k$ alone.

## The backward pass, worked

Every number below can be read from the forward pass values and the weight matrices. Before we begin: will $d_o$ be positive or negative? The output is 0.561 and the target is 0.9, so the output is below the target.

### Output, Rule 1

$$
\begin{aligned}
o(1 - o) &= 0.246314 \\
o - t &= -0.339287 \\
d_o &= -0.339287 \\
&\quad \times 0.246314 \\
&= -0.083571
\end{aligned}
$$

Negative, as expected. Raising $z_o$ would lower the loss, so the update will push the output up towards the target.

### Layer B, Rule 2

Each neuron in layer B has one outgoing connection to the output. The weight from $b_1$ is 0.6; from $b_2$ it is $-0.3$. Each carried error is a single term:

$$
\begin{aligned}
&\text{carried to } b_1 \\
&= 0.6 \times (-0.083571) \\
&= -0.050143 \\
&\text{carried to } b_2 \\
&= -0.3 \times (-0.083571) \\
&= 0.025071
\end{aligned}
$$

Multiply each carried error by the neuron's slope to get $d$:

| Neuron | Slope | $d$ |
| --- | --- | --- |
| $b_1$ | 0.249987 | −0.012535 |
| $b_2$ | 0.249267 | 0.006249 |

### Layer A, Rule 2 again

Each neuron in layer A feeds both $b_1$ and $b_2$, so the carried error has two terms. For $a_1$: the error term $-0.012535$ comes back from $b_1$ through the weight 0.3, and 0.006249 comes from $b_2$ through the weight $-0.2$.

$$
\begin{aligned}
&\text{carried to } a_1 \\
&= 0.3(-0.012535) \\
&\quad - 0.2(0.006249) \\
&= -0.005010
\end{aligned}
$$

$$
\begin{aligned}
&\text{carried to } a_2 \\
&= 0.1(-0.012535) \\
&\quad + 0.4(0.006249) \\
&= 0.001246
\end{aligned}
$$

$$
\begin{aligned}
&\text{carried to } a_3 \\
&= -0.5(-0.012535) \\
&\quad + 0.2(0.006249) \\
&= 0.007517
\end{aligned}
$$

| Neuron | Slope | $d$ |
| --- | --- | --- |
| $a_1$ | 0.228784 | −0.001146 |
| $a_2$ | 0.246999 | 0.000308 |
| $a_3$ | 0.247757 | 0.001862 |

### Which rule where

Rule 1 is used once, at the output. Rule 2 is used in each hidden layer, one layer at a time, from the last hidden layer back to the first. Rule 3 is used for every weight and bias in the network (including the output's and layer B's) once all the error terms are known.

Notice how the error terms shrink roughly ten times per layer back: about 0.08, then 0.01, then 0.001. Each step multiplies by weights that are below 1 in size and by a sigmoid slope, which is at most 0.25. This is the beginning of the vanishing gradient, explored in the [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/).

## A whole layer at once

The carried errors for all neurons of a layer can be computed as a single [matrix product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/). Rule 2 needs the weights out of each neuron, which are the columns of the next layer's weight matrix. [Transposing](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) turns columns into rows, giving us:

$$
\begin{aligned}
&\big(W^{[2]}\big)^T \delta^{[2]} \\
&= \begin{bmatrix}
0.3 & -0.2 \\
0.1 & 0.4 \\
-0.5 & 0.2
\end{bmatrix}
\begin{bmatrix}
-0.012535 \\
0.006249
\end{bmatrix} \\
&= \begin{bmatrix}
-0.005010 \\
0.001246 \\
0.007517
\end{bmatrix}
\end{aligned}
$$

These are the same three carried errors we computed by hand. Each is then multiplied by its own neuron's slope, entry by entry.

That entry-by-entry product has a name. The **Hadamard product**, written $\odot$, multiplies two matrices (or columns) of the same shape element by element, with no sums: $(2, 3) \odot (4, 5) = (8, 15)$. It is the right operation here because a neuron's slope multiplies only its own carried error, not any other neuron's.

Putting the three rules together for one example, with all quantities as columns. $M$ is the number of layers with weights (here 3; $L$ is already taken for the loss). $h^{[0]} = x$:

$$
\begin{aligned}
\delta^{[M]} &= \frac{\partial L}{\partial h^{[M]}}
\odot f'\big(z^{[M]}\big)
\end{aligned}
$$

$$
\begin{aligned}
\delta^{[l]} &= \Big(\big(W^{[l+1]}\big)^T
\delta^{[l+1]}\Big) \\
&\quad \odot f'\big(z^{[l]}\big)
\end{aligned}
$$

$$
\begin{aligned}
\frac{\partial L}{\partial W^{[l]}}
&= \delta^{[l]}
\big(h^{[l-1]}\big)^T
\end{aligned}
$$

$$
\frac{\partial L}{\partial b^{[l]}}
= \delta^{[l]}
$$

The second equation runs for $l = M - 1$ down to 1: matrix product first, then $\odot$. The third and fourth are computed for every layer.

In the forward pass, $W$ times a column reads the matrix by rows. In the backward pass, $W^T$ times a column reads it by columns. The same weights, the other direction.

The third equation is a column times a row, producing a grid: entry $(k, j)$ is $\delta_k h_j$, which is exactly Rule 3. Its shape is $n_l \times n_{l-1}$, the same as $W^{[l]}$: one gradient per weight. This is called an outer product. It is [worked in full in a later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/), which uses these same rules with $a^{[l]}$ for the outputs $h^{[l]}$.

## The gradients and the update

With all error terms known, Rule 3 gives all 20 gradients. Two worked in full:

$W^{[1]}_{11}$ (into $a_1$ from $x_1$):

$$
-0.001146 \times 0.5 = -0.000573
$$

$W^{[3]}_{11}$ (into $o$ from $b_1$):

$$
\begin{aligned}
&-0.083571 \times 0.503635 \\
&= -0.042089
\end{aligned}
$$

Each parameter moves against its gradient. With $\eta = 0.5$ as the [learning rate](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/):

$$
\text{new} = \text{old} - \eta \times \text{gradient}
$$

A negative gradient raises the parameter; a positive gradient lowers it.

In the tables, gradients have six decimals and new values five.

**Layer 3 (the output):**

| | Gradient | Old to new |
| --- | --- | --- |
| $W^{[3]}_{11}$ | −0.042089 | 0.6 to 0.62104 |
| $W^{[3]}_{12}$ | −0.044049 | −0.3 to −0.27798 |
| $b^{[3]}$ | −0.083571 | 0.1 to 0.14179 |

**Layer 2 (B).** Row 1 is into $b_1$; row 2 is into $b_2$. Columns are from $a_1$, $a_2$, $a_3$:

| | Gradient | Old to new |
| --- | --- | --- |
| $W^{[2]}_{11}$ | −0.008093 | 0.3 to 0.30405 |
| $W^{[2]}_{12}$ | −0.005581 | 0.1 to 0.10279 |
| $W^{[2]}_{13}$ | −0.006861 | −0.5 to −0.49657 |
| $b^{[2]}_1$ | −0.012535 | 0.05 to 0.05627 |
| $W^{[2]}_{21}$ | 0.004035 | −0.2 to −0.20202 |
| $W^{[2]}_{22}$ | 0.002782 | 0.4 to 0.39861 |
| $W^{[2]}_{23}$ | 0.003421 | 0.2 to 0.19829 |
| $b^{[2]}_2$ | 0.006249 | −0.05 to −0.05312 |

**Layer 1 (A).** Rows are into $a_1$, $a_2$, $a_3$. Columns are from $x_1$, $x_2$:

| | Gradient | Old to new |
| --- | --- | --- |
| $W^{[1]}_{11}$ | −0.000573 | 0.2 to 0.20029 |
| $W^{[1]}_{12}$ | −0.000917 | 0.5 to 0.50046 |
| $b^{[1]}_1$ | −0.001146 | 0.1 to 0.10057 |
| $W^{[1]}_{21}$ | 0.000154 | −0.4 to −0.40008 |
| $W^{[1]}_{22}$ | 0.000246 | 0.1 to 0.09988 |
| $b^{[1]}_2$ | 0.000308 | −0.1 to −0.10015 |
| $W^{[1]}_{31}$ | 0.000931 | 0.3 to 0.29953 |
| $W^{[1]}_{32}$ | 0.001490 | −0.2 to −0.20074 |
| $b^{[1]}_3$ | 0.001862 | 0.2 to 0.19907 |

Every neuron outside the input layer has an error term, and every bias is updated along with the weights: both are parameters.

The figure below shows how much each of the 20 parameters changed in this one update, all on the same scale. The output's three parameters move the most (at most 0.042). Layer B's move a few thousandths (at most 0.0063). Layer A's barely move (at most 0.00093), too small to see at this scale.

```figure
changes
Change in each of the 20 parameters after one update, all on one scale, up for an increase. The output parameters move the most; layer A parameters are too small to see.
```

Look at the direction of the changes. All four parameters into $b_1$ rise; all four into $b_2$ fall. Why? Neuron $b_1$ feeds the output through the positive weight $+0.6$, so raising $b_1$ raises the output towards the target. Neuron $b_2$ feeds it through the negative weight $-0.3$, so lowering $b_2$ also raises the output.

### Checking the update

Run the forward pass again with the new parameter values. The output becomes 0.576979 and the loss becomes 0.052171. Before the update they were 0.560713 and 0.057558. The output moved towards 0.9 and the loss fell: the right direction.

With $\eta = 0.1$ instead of 0.5, the same gradients apply but the changes are one fifth as large. Then $o = 0.563977$ and $L = 0.056456$. The loss dropped by 0.0011, against 0.0054 with $\eta = 0.5$. A learning rate [too small makes training slow; too large makes the loss bounce or blow up](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/).

## Training the 2-3-2-1 network

One update is a small step. Before trying the demo below, predict: how many updates of this size does it take to bring the output from 0.561 to about 0.86?

The demo below trains the same network with the same starting values and $\eta = 0.5$. Press "forward" to write each neuron's output above it. Press "backward" to write each error term below it in orange. Press "update" to move all 20 parameters. Press "forward" again to see the new output: 0.576979. Use "10 steps" or "100 steps" to run whole forward-backward-update cycles at once. "Reset" starts over. The chart tracks the output after every update.

```js canvas title="Train the 2-3-2-1 network" size=340x532 hide-code
// The 2-3-2-1 sigmoid network of this post, trained on its one example:
// input (0.5, 0.8), target 0.9, loss (o - t)^2 / 2, learning rate 0.5.
// "forward" computes every neuron's output, "backward" every error term d
// by Rules 1 and 2, and "update" moves all 20 parameters by Rule 3.
// "10 steps" and "100 steps" run whole steps. The chart plots the output
// after each update.
var X = [0.5, 0.8], T = 0.9, ETA = 0.5, MAX_STEPS = 5000;
// Colours chosen for the dark canvas: blue for forward values,
// orange for error terms.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', FWD = '#7895d8', BACK = '#f2a65a', OFF = '#4a4e5c', NODE = '#16161d';
var P, steps, phase, fw, bk, outs;
var PHASES = ['forward', 'backward', 'update'];
function startValues() {
  return {
    WA: [[0.2, 0.5], [-0.4, 0.1], [0.3, -0.2]], bA: [0.1, -0.1, 0.2],
    WB: [[0.3, 0.1, -0.5], [-0.2, 0.4, 0.2]], bB: [0.05, -0.05],
    Wo: [[0.6, -0.3]], bo: [0.1]
  };
}
function sigmoid(z) { return 1 / (1 + Math.exp(-z)); }
// One layer: each neuron adds input times weight over its inputs, adds
// its bias, and applies the sigmoid. W[k][j] is the weight into k from j.
function layer(hIn, W, b) {
  var out = [];
  for (var k = 0; k < b.length; k++) {
    var z = b[k];
    for (var j = 0; j < hIn.length; j++) z += W[k][j] * hIn[j];
    out.push(sigmoid(z));
  }
  return out;
}
function forward() {
  var a = layer(X, P.WA, P.bA);
  var b = layer(a, P.WB, P.bB);
  var o = layer(b, P.Wo, P.bo);
  return { a: a, b: b, o: o, L: 0.5 * (o[0] - T) * (o[0] - T) };
}
// Rule 2 for one layer: the carried error (each next d times the weight
// joining them, added up) times this neuron's slope, out(1 - out).
function rule2(hOut, W, dNext) {
  var d = [];
  for (var j = 0; j < hOut.length; j++) {
    var carried = 0;
    for (var k = 0; k < dNext.length; k++) carried += W[k][j] * dNext[k];
    d.push(carried * hOut[j] * (1 - hOut[j]));
  }
  return d;
}
function backward(f) {
  var o = f.o[0];
  var dO = [(o - T) * o * (1 - o)]; // Rule 1
  var dB = rule2(f.b, P.Wo, dO);
  var dA = rule2(f.a, P.WB, dB);
  return { o: dO, b: dB, a: dA };
}
// Rule 3 and the update: each weight moves by eta times the output it
// comes from times the d it goes into; each bias by eta times its d.
function move(W, b, hIn, d) {
  for (var k = 0; k < d.length; k++) {
    for (var j = 0; j < hIn.length; j++) W[k][j] -= ETA * d[k] * hIn[j];
    b[k] -= ETA * d[k];
  }
}
function update(f, g) {
  move(P.WA, P.bA, X, g.a);
  move(P.WB, P.bB, f.a, g.b);
  move(P.Wo, P.bo, f.b, g.o);
  steps++;
  outs.push(forward().o[0]);
}
function fullStep() {
  if (steps >= MAX_STEPS) return;
  var f = forward();
  update(f, backward(f));
}
function reset() {
  P = startValues(); steps = 0; phase = 0; fw = null; bk = null;
  outs = [forward().o[0]];
}
// Where things are drawn.
var R = 14;
var POS = {
  x: [[40, 119], [40, 185]],
  a: [[128, 86], [128, 152], [128, 218]],
  b: [[216, 119], [216, 185]],
  o: [[300, 152]]
};
var NAMES = { x: ['x1', 'x2'], a: ['a1', 'a2', 'a3'], b: ['b1', 'b2'], o: ['o'] };
var CL = 56, CR = 320, CT = 276, CB = 372, Y_LO = 0.5, Y_HI = 0.95;
var BH = 56, BWID = 104, BX = [8, 118, 228], BY = [404, 468];
var LABELS = [['forward', 'backward', 'update'], ['10 steps', '100 steps', 'reset']];
function wires(from, to) {
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  for (var i = 0; i < from.length; i++) for (var j = 0; j < to.length; j++) {
    ctx.beginPath(); ctx.moveTo(from[i][0], from[i][1]); ctx.lineTo(to[j][0], to[j][1]); ctx.stroke();
  }
}
function drawNodes(key, outsOf, dsOf) {
  var list = POS[key];
  for (var i = 0; i < list.length; i++) {
    var x = list[i][0], y = list[i][1];
    ctx.fillStyle = NODE;
    ctx.strokeStyle = dsOf ? BACK : (outsOf ? FWD : DIM);
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.font = '12px monospace'; ctx.textAlign = 'center'; ctx.fillStyle = DIM;
    ctx.fillText(NAMES[key][i], x, y + 4);
    ctx.font = '12px monospace';
    if (outsOf) { ctx.fillStyle = key === 'x' ? TEXT : FWD; ctx.fillText(outsOf[i].toFixed(3), x, y - 20); }
    if (dsOf) { ctx.fillStyle = BACK; ctx.fillText(dsOf[i].toPrecision(3), x, y + 30); }
  }
}
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // Status lines.
  ctx.font = '14px monospace'; ctx.fillStyle = TEXT;
  ctx.textAlign = 'left'; ctx.fillText('updates: ' + steps, 12, 20);
  ctx.textAlign = 'right'; ctx.fillText('next: ' + PHASES[phase], 328, 20);
  ctx.textAlign = 'left';
  if (fw) { ctx.fillStyle = FWD; ctx.fillText('o = ' + fw.o[0].toFixed(6) + '  L = ' + fw.L.toFixed(6), 12, 44); }
  else { ctx.fillStyle = DIM; ctx.fillText('press forward for o and L', 12, 44); }
  // The network.
  wires(POS.x, POS.a); wires(POS.a, POS.b); wires(POS.b, POS.o);
  drawNodes('x', X, null);
  drawNodes('a', fw && fw.a, bk && bk.a);
  drawNodes('b', fw && fw.b, bk && bk.b);
  drawNodes('o', fw && fw.o, bk && bk.o);
  ctx.font = '12px monospace'; ctx.textAlign = 'center'; ctx.fillStyle = DIM;
  ctx.fillText('t = 0.9', 300, 204);
  // The chart of the output after each update.
  var span = Math.max(50, steps);
  function cx(k) { return CL + k / span * (CR - CL); }
  function cy(v) { return CB - (Math.max(Y_LO, Math.min(Y_HI, v)) - Y_LO) / (Y_HI - Y_LO) * (CB - CT); }
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(CL, CT); ctx.lineTo(CL, CB); ctx.lineTo(CR, CB); ctx.stroke();
  ctx.fillStyle = DIM; ctx.font = '12px monospace';
  ctx.textAlign = 'right'; ctx.fillText('0.9', CL - 6, cy(0.9) + 4); ctx.fillText('0.5', CL - 6, CB + 4);
  ctx.textAlign = 'left'; ctx.fillText('output o', CL + 6, CT - 4);
  ctx.textAlign = 'center'; ctx.fillText('0', CL, CB + 18); ctx.fillText(String(span), CR - 12, CB + 18);
  ctx.fillText('updates', (CL + CR) / 2, CB + 18);
  ctx.strokeStyle = DIM; ctx.setLineDash([4, 3]);
  ctx.beginPath(); ctx.moveTo(CL, cy(0.9)); ctx.lineTo(CR, cy(0.9)); ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = FWD; ctx.lineWidth = 2; ctx.beginPath();
  for (var k = 0; k < outs.length; k++) {
    if (k === 0) ctx.moveTo(cx(k), cy(outs[k])); else ctx.lineTo(cx(k), cy(outs[k]));
  }
  ctx.stroke();
  // The buttons. In the top row only the next step is bright.
  for (var r = 0; r < 2; r++) for (k = 0; k < 3; k++) {
    var on = r === 1 || k === phase;
    ctx.strokeStyle = on ? DIM : OFF; ctx.lineWidth = 2;
    ctx.strokeRect(BX[k] + 1, BY[r] + 1, BWID - 2, BH - 2);
    ctx.font = '14px monospace'; ctx.textAlign = 'center'; ctx.fillStyle = on ? TEXT : OFF;
    ctx.fillText(LABELS[r][k], BX[k] + BWID / 2, BY[r] + 33);
  }
}
function pressButton(r, k) {
  if (r === 0) {
    if (k !== phase) return; // the steps go in order
    if (k === 0) { fw = forward(); bk = null; phase = 1; }
    else if (k === 1) { bk = backward(fw); phase = 2; }
    else { update(fw, bk); fw = null; bk = null; phase = 0; }
  } else if (k === 2) {
    reset();
  } else {
    // Whole steps start from the current values and leave the
    // nodes blank until the next "forward".
    fw = null; bk = null; phase = 0;
    var n = k === 0 ? 10 : 100;
    for (var i = 0; i < n; i++) fullStep();
  }
}
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  for (var r = 0; r < 2; r++) {
    if (pos.y < BY[r] || pos.y > BY[r] + BH) continue;
    for (var k = 0; k < 3; k++) {
      if (pos.x >= BX[k] && pos.x <= BX[k] + BWID) {
        e.preventDefault();
        pressButton(r, k);
        draw();
        return;
      }
    }
  }
  // A touch anywhere else still scrolls the page.
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
reset();
draw();
```

About 100 updates. The output reaches 0.683 after 10 updates, 0.823 after 50, 0.864 after 100, and 0.899 after 500. Training is quick at first, then slower and slower. The reason is that the step size equals the learning rate times the gradient, and the gradient shrinks near the target. The factor $o - t$ in Rule 1 shrinks as the output approaches the target. The slope $o(1 - o)$ shrinks too, from 0.246 at $o = 0.56$ to about 0.09 at $o = 0.9$.

## Checking a gradient by nudging

A gradient is a slope, so it can be measured without any rules at all: change one parameter by a tiny amount, run the forward pass again, and divide the change in loss by the change in parameter. This is the same [nudge check](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) we used for a single neuron, now applied to a weight two layers further from the loss.

Take $W^{[1]}_{11}$, whose gradient by Rule 3 is $-0.000573$. Raise it from 0.2 to 0.201 and rerun the forward pass. The loss changes from 0.0575578 to 0.0575572, a change of $-5.731 \times 10^{-7}$. Divide by 0.001: $-0.000573$. It agrees.

Comparing the measured slope with backpropagation's answer is called **gradient checking**. The cost is one extra forward pass per parameter checked (two if you nudge both up and down, which is more accurate). That is far too slow for training. You run it once, on a small network or a few parameters, to test your code.

Gradient checking is the unit test of a backpropagation implementation. A mistake in the backward pass crashes nothing: the network may still train, only badly, so the mistake can go unnoticed without this check.

## Any loss: only Rule 1 changes

The loss enters the rules only through $\partial L / \partial o$ in Rule 1. A different loss function changes only Rule 1; Rules 2 and 3, and the update, stay exactly the same.

Three standard pairings each simplify the output's error term to prediction minus target: half the squared error with no output activation, [binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/) (BCE) with a sigmoid, and categorical cross-entropy (CCE) with a softmax. The table of these pairings, and why the slope cancels, is in a [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/).

The network in this post is none of these three: it uses the squared error with a sigmoid output. That is why $d_o$ keeps the extra slope factor: $(o - t)\,o(1 - o)$. A [full network worked with BCE](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/) is in a later post.

## The same rules for a whole batch, in matrices

So far we have worked with one example, with all quantities as columns. Training usually takes a [mini-batch](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/) of $m$ examples at once.

The layout follows the [previous post](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/): one row per example. $H^{[l]}$ is the matrix of outputs, $Z^{[l]}$ the matrix of weighted sums, both $m \times n_l$. $H^{[0]}$ is the batch of inputs. $n_l$ is the number of neurons in layer $l$.

The new matrix is $\Delta^{[l]}$, which holds the error terms of layer $l$ for the whole batch, also $m \times n_l$. Row $i$ is the $\delta^{[l]}$ of example $i$, laid on its side.

Because each column became a row, the matrix product turns around. The column form $W^T \delta$ has its [transpose](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) $\delta^T W$, so there is no transpose on $W$ in the row form. (In the forward pass it was the other way: $Wh$ for a column, $HW^T$ for rows.)

Let $J$ be the average over the batch of each example's loss $L$. The batch rules:

$$
\Delta^{[M]} = \text{Rule 1, row by row}
$$

$$
\begin{aligned}
\Delta^{[l]} &= \big(\Delta^{[l+1]}
W^{[l+1]}\big) \\
&\quad \odot f'\big(Z^{[l]}\big)
\end{aligned}
$$

$$
\begin{aligned}
\frac{\partial J}{\partial W^{[l]}}
&= \frac{1}{m}
\big(\Delta^{[l]}\big)^T
H^{[l-1]}
\end{aligned}
$$

$$
\begin{aligned}
\frac{\partial J}{\partial b^{[l]}}
&= \frac{1}{m}
\big(\Delta^{[l]}\big)^T
\mathbf{1}_m
\end{aligned}
$$

Here $\mathbf{1}_m$ is a column of $m$ ones. The last line adds the rows of $\Delta^{[l]}$, one sum per neuron, written as a column to match $b^{[l]}$.

The second equation is Rule 2. Entry $(i, j)$ of $\Delta^{[l+1]} W^{[l+1]}$ is the sum over $k$ of $d_k W_{kj}$ for example $i$: the carried error of neuron $j$. Then $\odot$ multiplies in the slopes.

The third equation is Rule 3 for all weights of the layer and all examples. Entry $(k, j)$ of the result is $d_k h_j$ averaged over the batch.

The sizes confirm that everything fits:

| Product | Sizes |
| --- | --- |
| $\Delta^{[l+1]} W^{[l+1]}$ | $m \times n_{l+1}$ times $n_{l+1} \times n_l$ gives $m \times n_l$ |
| $(\Delta^{[l]})^T H^{[l-1]}$ | $n_l \times m$ times $m \times n_{l-1}$ gives $n_l \times n_{l-1}$ |

A check worth making: a gradient matrix has the same shape as the weight matrix it updates.

The [mini-batch gradient from Week 5](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/) was written as $X^T E$ over the batch size (there the batch size was called $B$, and $E$ held the errors, one row per example). That is the same rule. Its $W$ has one column per output neuron, the transpose of the layout here, so its gradient is the transpose too: $H^T \Delta$ there, $\Delta^T H$ here.

One important caution: divide by $m$ once. Rule 1 gives one row per example with no $1/m$. The average is taken once, in the gradient formula. Another correct approach is to divide Rule 1's rows by $m$ inside $\Delta^{[M]}$, and then leave out $1/m$ in the gradient. Doing both divides every gradient by $m$ twice. With a batch of 32, that makes every gradient 32 times too small.

## The training loop

Each iteration repeats two passes, then an update. The forward pass computes the output and the loss (whichever loss the task uses). The backward pass finds every gradient. Then the weights and biases are adjusted to lower the loss.

Here is the loop in NumPy, for mini-batches. It runs as written on the one example from this post: one example, one epoch, one [update](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/02-one-neuron-trained-by-hand/#the-update-and-one-epoch):

```python
import numpy as np

def sigmoid(z):
    return 1 / (1 + np.exp(-z))

# W[l] holds the weights into layer l+1, because Python
# counts from 0: W[0] is layer 1's matrix, one row per
# neuron, one column per input. b[l] holds its biases.
W = [np.array([[0.2, 0.5], [-0.4, 0.1], [0.3, -0.2]]),
     np.array([[0.3, 0.1, -0.5], [-0.2, 0.4, 0.2]]),
     np.array([[0.6, -0.3]])]
b = [np.array([0.1, -0.1, 0.2]),
     np.array([0.05, -0.05]),
     np.array([0.1])]

X_all = np.array([[0.5, 0.8]])   # one row per example
Y_all = np.array([[0.9]])
N, m, eta, epochs = 1, 1, 0.5, 1
rng = np.random.default_rng(0)

for epoch in range(epochs):
    order = rng.permutation(N)   # shuffle every epoch
    for start in range(0, N, m):
        rows = order[start:start + m]
        X, Y = X_all[rows], Y_all[rows]

        # Forward: keep every layer's outputs.
        H = [X]
        for l in range(len(W)):
            H.append(sigmoid(H[-1] @ W[l].T + b[l]))

        # Rule 1, one row per example.
        D = (H[-1] - Y) * H[-1] * (1 - H[-1])

        for l in reversed(range(len(W))):
            # Rule 3, averaged over the batch once.
            gW = D.T @ H[l] / len(rows)
            gb = D.mean(axis=0)
            if l > 0:
                # Rule 2, with W[l] before its update.
                D = (D @ W[l]) * H[l] * (1 - H[l])
            W[l] -= eta * gW
            b[l] -= eta * gb

h = X_all
for l in range(len(W)):
    h = sigmoid(h @ W[l].T + b[l])
print(h.round(6))
```

Output:

```text
[[0.576979]]
```

That matches our hand calculation: 0.576979 after one update.

A few things to notice in the code. `@` is the matrix product. `*` is entry-by-entry multiplication, the $\odot$. `.T` is the transpose. `D` holds $\Delta$.

`W[l]` counts from 0, so `W[0]` is $W^{[1]}$ and `W[2]` is $W^{[3]}$. `H[0]` is the input, so `H[l]` is what `W[l]` reads. At the start of each step of the backward loop, `D` belongs to the layer that `W[l]` leads into.

The forward pass keeps every layer's outputs in the list `H`. The backward pass needs them for the sigmoid slopes and for Rule 3.

Rule 2 uses `W[l]` before its update: those weights produced the forward pass. So the new `D` is computed before the update line, and `gW` is computed before `D` is replaced.

The guard `if l > 0` skips Rule 2 at the input layer: inputs have no error term and nothing there to train.

The bias gradient is `D.mean(axis=0)`: the mean down the rows handles both the sum and the $1/m$ together.

The loss itself is not computed inside the loop; only its slope is needed. A real training loop would print the loss to watch training progress.

Starting weights in practice are small random numbers ([why is covered later](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/)). Here we use the post's own values so the numbers can be compared.

Past exam papers ask for this code with one hidden layer of ReLU neurons. [Week 7 has that version](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/#the-same-step-in-numpy), with a sigmoid output and binary cross-entropy. Its weight matrices are the transposes of the ones here, one column per neuron, as in the papers.

One example per update is [stochastic gradient descent](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/) (SGD). With mini-batches, there are several updates per epoch: 1,000 examples in batches of 250 give [4 updates per epoch](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/02-one-neuron-trained-by-hand/#the-update-and-one-epoch). The last batch may hold fewer than $m$ rows, which is why the code divides by `len(rows)`.

## Why backpropagation is fast

To find all 20 gradients by nudging, how many forward passes would you need?

```figure
cost
Cost of all 20 gradients, in passes through the network. Nudging: 21 forward passes. Backpropagation: one forward pass and one backward pass, about two forward passes of work.
```

Nudging needs one forward pass for the starting loss, then one more for each parameter: 21 forward passes for 20 gradients. In general, with $P$ parameters, nudging costs about $P$ forward passes ($P + 1$ to be precise). The [digit network](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/) with layers $784 \to 256 \to 128 \to 10$ has 235,146 parameters: that would be 235,147 forward passes, for every single update.

Backpropagation needs one forward pass and one backward pass. The backward pass works through the same weight matrices once more, so the usual estimate is that it costs about as much as the forward pass. The whole training step costs about two forward passes, however many parameters.

The speed-up is about $P / 2$. With $P = 200{,}000$, that is about 100,000 times faster.

A closer count of the matrix products in fully connected layers: the forward pass uses one product per layer. The backward pass uses one product of the same size per layer for Rule 3, and one more for Rule 2 in every layer except the first (inputs need no error term). So the backward pass costs between one and two forward passes, the whole step between two and three, and the speed-up is between $P / 3$ and $P / 2$. With $P = 200{,}000$: about 67,000 to 100,000 times faster. For the digit network, most weights are in the first layer, whose Rule 2 product is skipped, so the step costs about 2.1 forward passes. For the 2-3-2-1 network: about 2.6. Either way, the speed-up grows with the number of parameters.

### Where the saving comes from

The saving comes from reuse. Each neuron's error term $d$ is computed once and stored. Every weight into that neuron uses it in Rule 3. Every neuron of the layer before uses it in Rule 2. Without storing, the gradient of a weight near the input would recompute the whole chain from the loss, and so would the weight next to it.

This is often called dynamic programming applied to the chain rule. Dynamic programming solves a problem from stored answers to smaller ones: $100! = 100 \times 99!$ when $99!$ is already known. Here the smaller problems are the error terms: $\delta^{[l]}$ is built from the already-stored $\delta^{[l+1]}$.

Storing each result once so later steps can reuse it is called **memoisation**. Backpropagation fills its stored values in a fixed order, last layer back to first: the bottom-up, table-filling form of dynamic programming, usually called tabulation. In code, it is like caching a computed value in a `HashMap` on the first call so that later calls can read it instead of recomputing.

The price is memory. Every layer's outputs must be kept until the backward pass has used them.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $d_j$ | "d j": error term of neuron $j$, slope of the loss by its $z$ |
| $\delta^{[l]}$ | "delta of layer l": column of all error terms of layer $l$ |
| $\Delta^{[l]}$ | "capital delta of layer l": error terms for a whole batch, one row per example |
| $W^{[l]}_{kj}$ | "W k j": weight into neuron $k$ of layer $l$ from neuron $j$ of the layer before |
| $b^{[l]}$ | "b of layer l": biases of layer $l$ |
| $z^{[l]}$, $h^{[l]}$ | "z of layer l", "h of layer l": weighted sums, outputs; $h^{[0]} = x$ |
| $Z^{[l]}$, $H^{[l]}$ | "capital Z", "capital H of layer l": the same for a batch, one row per example |
| $M$, $n_l$ | "capital M", "n l": number of layers with weights, number of neurons in layer $l$ |
| $f'$ | "f prime": slope of the activation function |
| $\odot$ | "Hadamard product": multiply entry by entry |
| $W^T$ | "W transpose": rows written as columns |
| $o$, $t$ | "o", "t": the output, the target |
| $L$, $J$ | "capital L", "capital J": loss of one example, its average over a batch |
| $\eta$, $m$ | "eta", "m": learning rate, number of examples in a batch |
| $P$ | "capital P": number of parameters |

## What to remember

- The error term $d = \partial L / \partial z$ measures how much the loss changes when the neuron's weighted sum changes.
- Rule 1 (output): $\partial L / \partial o$ times the slope of the output neuron. For half the squared error: $(o - t)$ times the slope. Rule 2 (hidden): carried error (each next-layer $d$ times its connecting weight, summed) times the neuron's own slope. Rule 3 (any weight): $d$ of the neuron it goes into, times the output it comes from. For a bias: just $d$.
- A sigmoid neuron's slope is its output times one minus its output, read straight from the forward pass.
- Worked network: $d_o = -0.083571$. Layer B: $-0.012535$, 0.006249. Layer A: $-0.001146$, 0.000308, 0.001862. One update with $\eta = 0.5$: $o = 0.576979$, $L = 0.052171$.
- Nudge a parameter, rerun the forward pass: measures its gradient. Gradient checking is the test of a backward pass.
- One example, columns: $(W^{[l+1]})^T \delta^{[l+1]}$, then $\odot$ with the slopes. Gradient: $\delta^{[l]} (h^{[l-1]})^T$. Batch, rows: $\Delta^{[l+1]} W^{[l+1]}$, then $\odot$ with the slopes. Gradient: $(\Delta^{[l]})^T H^{[l-1]}$, divided by $m$ once. The shape of a gradient equals the shape of its weight matrix.
- Only Rule 1 depends on the loss. Half the squared error with no output activation, BCE with sigmoid, CCE with softmax: each gives prediction minus target.
- A training step costs about two forward passes for all $P$ gradients (up to three by a closer count), against about $P$ for nudging. Each $d$ is computed once and reused. Speed-up about $P / 2$, growing with $P$.

## Test yourself

1. A 2-2-1 network, sigmoid everywhere, loss $\tfrac{1}{2}(o - t)^2$. Input $(1, 2)$, target 1. Hidden outputs $h_1 = 0.6682$, $h_2 = 0.5$. Output weights 0.5 from $h_1$ and $-0.5$ from $h_2$. Output $o = 0.5210$. From these values alone: what are $d_o$, $d_{h_1}$, and $d_{h_2}$?

2. Same network: what is the gradient of the weight into $o$ from $h_1$, and of the weight into $h_1$ from $x_2$? What is the new value of the first weight with $\eta = 0.1$?

3. A hidden neuron's error term is exactly 0 although the loss is not 0. What two things in Rule 2 could cause this?

4. The worked network from this post, but with [binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/) instead of half the squared error (still a sigmoid output). Which rule changes? What is the new $d_o$? Does $d_{b_1}$ change?

5. A network with 235,146 parameters. How many forward passes does nudging need for all gradients? How many passes does backpropagation need? What is the speed-up?

6. Draw the 2-3-2-1 network from memory. Mark which rule gives the numbers at the output, at layer B, at layer A, and on the connections.

7. A batch of $m = 32$ through the 2-3-2-1 network, one row per example. What are the shapes of $\Delta^{[2]}$, $\Delta^{[2]} W^{[2]}$, and $(\Delta^{[2]})^T H^{[1]}$? Which rule is each product part of?

> **Answers.**
>
> 1. Slope of $o$: $0.5210 \times 0.4790 = 0.2496$. $d_o = (0.5210 - 1) \times 0.2496$, which is $-0.1195$ (Rule 1). One outgoing connection each: carried $0.5 \times (-0.1195) = -0.0598$ to $h_1$, $-0.5 \times (-0.1195) = 0.0598$ to $h_2$. Slopes: $0.6682 \times 0.3318 = 0.2217$ and $0.5 \times 0.5 = 0.25$. $d_{h_1} = -0.01325$, $d_{h_2} = 0.01494$ (Rule 2, from unrounded values).
>
> 2. Rule 3. $-0.1195 \times 0.6682 = -0.0799$. $-0.01325 \times 2 = -0.0265$. New weight: $0.5 - 0.1 \times (-0.0799) = 0.5080$.
>
> 3. The carried error is 0: every outgoing weight is 0, or the products $W_{kj} d_k$ cancel in the sum (or every next-layer $d$ is 0). Or the slope is 0: in practice nearly 0 for a sigmoid neuron with output very close to 0 or 1, and exactly 0 for a [ReLU neuron with negative $z$](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/).
>
> 4. Only Rule 1 changes. $d_o = o - t$, which is $0.5607 - 0.9 = -0.3393$, about 4.06 times the old $-0.0836$. Rule 2 itself is unchanged, but $d_{b_1}$ is built from $d_o$: $0.6 \times (-0.3393) \times 0.249987$, which is $-0.0509$, also about 4.06 times larger. So are all other error terms and gradients.
>
> 5. $235{,}146 + 1 = 235{,}147$ forward passes. One forward and one backward, about two forward passes of work. Speed-up: $235{,}147 / 2 \approx 118{,}000$. Closer count: at most three passes, so at least $235{,}147 / 3 \approx 78{,}000$.
>
> 6. Four columns: 2 inputs, 3, 2, 1, every neuron connected to every neuron of the next column. Rule 1: the output's $d$. Rule 2: $d$ of $b_1$ and $b_2$, then of $a_1$, $a_2$, $a_3$. Rule 3: the gradient on each of the 14 connections and all 6 biases.
>
> 7. $\Delta^{[2]}$ is $32 \times 2$. $\Delta^{[2]} W^{[2]}$ is $32 \times 3$: carried errors of layer A, Rule 2. $(\Delta^{[2]})^T H^{[1]}$ is $2 \times 3$: gradient of $W^{[2]}$ before dividing by 32, Rule 3, same shape as $W^{[2]}$.

## Figures

```html figure=whole
<svg viewBox="0 0 300 396" role="img" aria-label="The 2-3-2-1 network drawn twice, one panel above the other. Panel 1, forward: inputs 0.5 and 0.8; layer A outputs 0.646, 0.445 and 0.547; layer B outputs 0.504 and 0.527; output 0.561 against target 0.9, loss 0.0576. A solid arrow under it points forward. Panel 2, backward, with the hidden and output neurons highlighted: error terms d of -0.0836 at the output, -0.0125 and 0.00625 in layer B, and -0.00115, 0.00031 and 0.00186 in layer A. A dashed arrow under it points backward, from output to input.">
  <style>.whole-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .whole-err { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .whole-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .whole-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .whole-tip { fill: var(--accent); }</style>
  <defs><marker id="whole-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="whole-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="whole-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="28" y="14" text-anchor="middle">input</text>
  <text class="fig-note" x="108" y="14" text-anchor="middle">layer A</text>
  <text class="fig-note" x="188" y="14" text-anchor="middle">layer B</text>
  <text class="fig-note" x="268" y="14" text-anchor="middle">output</text>
  <path class="whole-wire" d="M37.6 69.1 L98.4 50.9 M37.6 74.9 L98.4 93.1 M35.4 78.7 L100.6 137.3 M35.4 113.3 L100.6 54.7 M37.6 117.1 L98.4 98.9 M37.6 122.9 L98.4 141.1 M117.6 50.9 L178.4 69.1 M115.4 54.7 L180.6 113.3 M117.6 93.1 L178.4 74.9 M117.6 98.9 L178.4 117.1 M115.4 137.3 L180.6 78.7 M117.6 141.1 L178.4 122.9 M197.6 74.9 L258.4 93.1 M197.6 117.1 L258.4 98.9"/>
  <circle class="whole-node" cx="28" cy="72" r="10"/>
  <text class="fig-note" x="28" y="75.5" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-node" cx="28" cy="120" r="10"/>
  <text class="fig-note" x="28" y="123.5" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-node" cx="108" cy="48" r="10"/>
  <text class="fig-note" x="108" y="51.5" text-anchor="middle">a<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-node" cx="108" cy="96" r="10"/>
  <text class="fig-note" x="108" y="99.5" text-anchor="middle">a<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-node" cx="108" cy="144" r="10"/>
  <text class="fig-note" x="108" y="147.5" text-anchor="middle">a<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-node" cx="188" cy="72" r="10"/>
  <text class="fig-note" x="188" y="75.5" text-anchor="middle">b<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-node" cx="188" cy="120" r="10"/>
  <text class="fig-note" x="188" y="123.5" text-anchor="middle">b<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-node" cx="268" cy="96" r="10"/>
  <text class="fig-note" x="268" y="99.5" text-anchor="middle">o</text>
  <text class="fig-note" x="28" y="58" text-anchor="middle">0.5</text>
  <text class="fig-note" x="28" y="144" text-anchor="middle">0.8</text>
  <text class="fig-note" x="108" y="34" text-anchor="middle">0.646</text>
  <text class="fig-note" x="108" y="82" text-anchor="middle">0.445</text>
  <text class="fig-note" x="108" y="168" text-anchor="middle">0.547</text>
  <text class="fig-note" x="188" y="58" text-anchor="middle">0.504</text>
  <text class="fig-note" x="188" y="144" text-anchor="middle">0.527</text>
  <text class="fig-note" x="268" y="82" text-anchor="middle">0.561</text>
  <text class="fig-note" x="292" y="120" text-anchor="end">t = 0.9</text>
  <text class="fig-text" x="292" y="134" text-anchor="end">L = 0.0576</text>
  <path class="fig-line" d="M28 182 H268" marker-end="url(#whole-arrow)"/>
  <text class="fig-note" x="148" y="198" text-anchor="middle">1  forward: outputs</text>
  <path class="whole-wire" d="M37.6 259.1 L98.4 240.9 M37.6 264.9 L98.4 283.1 M35.4 268.7 L100.6 327.3 M35.4 303.3 L100.6 244.7 M37.6 307.1 L98.4 288.9 M37.6 312.9 L98.4 331.1 M117.6 240.9 L178.4 259.1 M115.4 244.7 L180.6 303.3 M117.6 283.1 L178.4 264.9 M117.6 288.9 L178.4 307.1 M115.4 327.3 L180.6 268.7 M117.6 331.1 L178.4 312.9 M197.6 264.9 L258.4 283.1 M197.6 307.1 L258.4 288.9"/>
  <circle class="whole-node" cx="28" cy="262" r="10"/>
  <text class="fig-note" x="28" y="265.5" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-node" cx="28" cy="310" r="10"/>
  <text class="fig-note" x="28" y="313.5" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-err" cx="108" cy="238" r="10"/>
  <text class="fig-text" x="108" y="241.5" text-anchor="middle">a<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-err" cx="108" cy="286" r="10"/>
  <text class="fig-text" x="108" y="289.5" text-anchor="middle">a<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-err" cx="108" cy="334" r="10"/>
  <text class="fig-text" x="108" y="337.5" text-anchor="middle">a<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-err" cx="188" cy="262" r="10"/>
  <text class="fig-text" x="188" y="265.5" text-anchor="middle">b<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-err" cx="188" cy="310" r="10"/>
  <text class="fig-text" x="188" y="313.5" text-anchor="middle">b<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-err" cx="268" cy="286" r="10"/>
  <text class="fig-text" x="268" y="289.5" text-anchor="middle">o</text>
  <text class="fig-note" x="108" y="224" text-anchor="middle">−0.00115</text>
  <text class="fig-note" x="108" y="272" text-anchor="middle">0.00031</text>
  <text class="fig-note" x="108" y="358" text-anchor="middle">0.00186</text>
  <text class="fig-note" x="188" y="248" text-anchor="middle">−0.0125</text>
  <text class="fig-note" x="188" y="334" text-anchor="middle">0.00625</text>
  <text class="fig-text" x="268" y="272" text-anchor="middle">−0.0836</text>
  <path class="whole-back" d="M268 372 H30" marker-end="url(#whole-head)"/>
  <text class="fig-note" x="148" y="388" text-anchor="middle">2  backward: error terms d</text>
</svg>
```

```html figure=hidden
<svg viewBox="0 0 300 186" role="img" aria-label="Rule 2 at neuron a1, highlighted on the left, with output 0.646. Two dashed arrows come back to it from the right: from b1, whose d is -0.0125, multiplied by the weight 0.3, and from b2, whose d is 0.00625, multiplied by the weight -0.2. Under a1: the sum is -0.00501; times the slope 0.229 it gives d = -0.00115 for a1.">
  <style>.hidden-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .hidden-focus { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .hidden-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .hidden-tip { fill: var(--accent); }</style>
  <defs><marker id="hidden-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="hidden-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="hidden-back" d="M224.6 43.7 L75.4 92.3" marker-end="url(#hidden-head)"/>
  <path class="hidden-back" d="M224.5 144.5 L75.5 99.5" marker-end="url(#hidden-head)"/>
  <circle class="hidden-focus" cx="64" cy="96" r="12"/>
  <circle class="hidden-node" cx="236" cy="40" r="12"/>
  <circle class="hidden-node" cx="236" cy="148" r="12"/>
  <text class="fig-text" x="64" y="99.5" text-anchor="middle">a<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="236" y="43.5" text-anchor="middle">b<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="236" y="151.5" text-anchor="middle">b<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="236" y="18" text-anchor="middle">d = −0.0125</text>
  <text class="fig-note" x="236" y="176" text-anchor="middle">d = 0.00625</text>
  <text class="fig-note" x="148" y="54" text-anchor="middle">× 0.3</text>
  <text class="fig-note" x="143" y="142" text-anchor="middle">× −0.2</text>
  <text class="fig-note" x="64" y="76" text-anchor="middle">out = 0.646</text>
  <text class="fig-note" x="16" y="128">sum = −0.00501</text>
  <text class="fig-note" x="16" y="146">× slope 0.229</text>
  <text class="fig-text" x="16" y="166">d = −0.00115</text>
</svg>
```

```html figure=changes
<svg viewBox="0 0 300 192" role="img" aria-label="Bars showing how much each of the 20 parameters changed in one update, all on one scale, up for an increase. Into o: the weights from b1 and b2 and the bias rise by 0.021, 0.022 and 0.042. Into layer B: the four parameters of b1 rise and the four of b2 fall, at most 0.0063. Into layer A: the changes, at most 0.00093, are too small to see.">
  <style>.changes-bar { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="58">into o</text>
  <path class="fig-line" d="M84 60 H292"/>
  <rect class="changes-bar" x="88" y="39.86" width="10" height="20.14" data-value="0.021045" data-dim="h"/>
  <rect class="changes-bar" x="104" y="38.92" width="10" height="21.08" data-value="0.022024" data-dim="h"/>
  <rect class="changes-bar" x="120" y="20.01" width="10" height="39.99" data-value="0.041786" data-dim="h"/>
  <text class="fig-note" x="109.0" y="76" text-anchor="middle">o</text>
  <text class="fig-note" x="8" y="74">max 0.042</text>
  <text class="fig-text" x="8" y="114">into B</text>
  <path class="fig-line" d="M84 116 H292"/>
  <rect class="changes-bar" x="88" y="112.13" width="10" height="3.87" data-value="0.004047" data-dim="h"/>
  <rect class="changes-bar" x="104" y="113.33" width="10" height="2.67" data-value="0.002790" data-dim="h"/>
  <rect class="changes-bar" x="120" y="112.72" width="10" height="3.28" data-value="0.003431" data-dim="h"/>
  <rect class="changes-bar" x="136" y="110.00" width="10" height="6.00" data-value="0.006267" data-dim="h"/>
  <text class="fig-note" x="117.0" y="132" text-anchor="middle">b<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <rect class="changes-bar" x="162" y="116.00" width="10" height="1.93" data-value="-0.002017" data-dim="h"/>
  <rect class="changes-bar" x="178" y="116.00" width="10" height="1.33" data-value="-0.001391" data-dim="h"/>
  <rect class="changes-bar" x="194" y="116.00" width="10" height="1.64" data-value="-0.001710" data-dim="h"/>
  <rect class="changes-bar" x="210" y="116.00" width="10" height="2.99" data-value="-0.003125" data-dim="h"/>
  <text class="fig-note" x="191.0" y="132" text-anchor="middle">b<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="8" y="130">max 0.0063</text>
  <text class="fig-text" x="8" y="162">into A</text>
  <path class="fig-line" d="M84 164 H292"/>
  <rect class="changes-bar" x="88" y="163.73" width="10" height="0.27" data-value="0.000287" data-dim="h"/>
  <rect class="changes-bar" x="104" y="163.56" width="10" height="0.44" data-value="0.000459" data-dim="h"/>
  <rect class="changes-bar" x="120" y="163.45" width="10" height="0.55" data-value="0.000573" data-dim="h"/>
  <text class="fig-note" x="109.0" y="180" text-anchor="middle">a<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <rect class="changes-bar" x="146" y="164.00" width="10" height="0.07" data-value="-0.000077" data-dim="h"/>
  <rect class="changes-bar" x="162" y="164.00" width="10" height="0.12" data-value="-0.000123" data-dim="h"/>
  <rect class="changes-bar" x="178" y="164.00" width="10" height="0.15" data-value="-0.000154" data-dim="h"/>
  <text class="fig-note" x="167.0" y="180" text-anchor="middle">a<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <rect class="changes-bar" x="204" y="164.00" width="10" height="0.45" data-value="-0.000466" data-dim="h"/>
  <rect class="changes-bar" x="220" y="164.00" width="10" height="0.71" data-value="-0.000745" data-dim="h"/>
  <rect class="changes-bar" x="236" y="164.00" width="10" height="0.89" data-value="-0.000931" data-dim="h"/>
  <text class="fig-note" x="225.0" y="180" text-anchor="middle">a<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="8" y="178">max 0.00093</text>
</svg>
```

```html figure=cost
<svg viewBox="0 0 300 96" role="img" aria-label="Two rows of small squares, each square one pass through the network. Nudging each of 20 parameters: 21 forward passes. Backpropagation, highlighted: 1 forward pass and 1 backward pass of about the same size, about 2 forward passes of work.">
  <style>.cost-fwd { fill: var(--surface); stroke: var(--muted); } .cost-bp { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); } .cost-back { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-dasharray: 2 2; }</style>
  <text class="fig-note" x="14" y="18">nudging: 21 forward passes</text>
  <g data-count="21">
    <rect class="cost-fwd" x="14.0" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="26.4" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="38.8" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="51.2" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="63.6" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="76.0" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="88.4" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="100.8" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="113.2" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="125.6" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="138.0" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="150.4" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="162.8" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="175.2" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="187.6" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="200.0" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="212.4" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="224.8" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="237.2" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="249.6" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="262.0" y="26.5" width="11" height="11" data-item=""/>
  </g>
  <text class="fig-text" x="14" y="64">backpropagation</text>
  <rect class="cost-bp" x="14" y="72.5" width="11" height="11"/>
  <rect class="cost-back" x="26.4" y="72.5" width="11" height="11"/>
  <text class="fig-note" x="46" y="82">forward + backward: about 2</text>
</svg>
```
