---
title: "[Draft] Backpropagation by hand: errors, gradients and one update"
date: 2026-12-13
description: "How the backward pass shares the loss of a 2-3-2 network out among its weights, using three rules: the output error, the hidden error and the weight gradient, worked in numbers through one full update."
---

[A 2-3-2 network by hand: the forward pass and the loss](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/01-a-2-3-2-network-forward-pass-and-loss/) ran one example through a network with two inputs, three ReLU neurons in the hidden layer and two sigmoid outputs, and measured a binary cross-entropy loss of 0.560. The backward pass works out, for each of the 17 weights and biases, how the loss changes when that number changes. One update then moves every number a small step in the direction that lowers the loss.

The forward pass left these values. They are all the backward pass needs.

| Quantity | Value |
| --- | --- |
| input $x$ | $[1.0, 0.5]$ |
| hidden sums $z^{[1]}$ | $[0.7, -0.1, 0.2]$ |
| hidden outputs $a^{[1]} = \text{ReLU}(z^{[1]})$ | $[0.7, 0, 0.2]$ |
| outputs $a^{[2]} = \sigma(z^{[2]})$ | $[0.646, 0.495]$ |
| target $y$ | $[1, 0]$ |
| loss $L$ | $0.560$ |

The weights are the same as there:

$$
W^{[1]} = \begin{bmatrix} 0.5 & 0.2 \\ -0.3 & 0.8 \\ 0.1 & -0.4 \end{bmatrix}, \quad
b^{[1]} = \begin{bmatrix} 0.1 \\ -0.2 \\ 0.3 \end{bmatrix}, \quad
W^{[2]} = \begin{bmatrix} 0.4 & -0.1 & 0.6 \\ 0.2 & 0.7 & -0.3 \end{bmatrix}, \quad
b^{[2]} = \begin{bmatrix} 0.2 \\ -0.1 \end{bmatrix}
$$

Row $k$ of $W^{[2]}$ holds the weights into output $k$, and column $j$ holds the weights out of hidden neuron $j$. Hidden neuron 2 got $z = -0.1$, so ReLU turned it into 0: it is switched off for this input. That one zero shapes much of what follows.

## Sharing out the blame

The loss of 0.560 is one number for the whole network. It says how wrong the outputs are, but not which weights made them wrong. The backward pass answers that: for every weight and bias it works out its gradient, the slope of the loss with respect to that number ([Binary cross-entropy: the loss for one neuron that says yes or no](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/#the-gradient-and-why-the-update-is-so-simple)). The update then moves each number against its slope.

```figure
steps
The backward pass is steps 1 to 4, each using the result of the step above it. Step 5 uses all four results at once.
```

The steps run from the output back to the input, because each one needs the one before. The output error comes first, since it is the only place where the network meets the target. The gradients of the output weights come straight from it. The hidden layer's error is worked out from the output error, and the gradients of the first layer's weights come from that.

An analogy: think of a total error of 10 units made by three people working together: the total is known first, but not how much each person caused. Backpropagation works out each one's share, and each changes their own work to match. The shares here are slopes, not pieces of the 0.560: they say how much the loss would move if that part moved, so they can be negative or zero and need not add up to the total.

## The three rules

Every step uses one of three rules. Each rule is about the error of a neuron, written $\delta$ ("delta"): how much the loss changes when that neuron's sum $z$ changes, $\delta = \partial L / \partial z$. It is the error term of [Backpropagation through the network](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/#the-error-term-d-and-three-rules), which shows where each rule comes from. The error of layer $l$ is the list $\delta^{[l]}$, one entry per neuron.

| Rule | For | In words |
| --- | --- | --- |
| 1 | an output neuron | the loss's slope at the output, times the activation's slope |
| 2 | a hidden neuron | the errors of the neurons it feeds, each times the connecting weight, summed, times its own slope |
| 3 | any weight or bias | the input the weight multiplies, times the error of the neuron it feeds; for a bias, the error alone |

$$
\begin{aligned}
\delta^{[2]} &= \frac{\partial L}{\partial a^{[2]}} \odot g'(z^{[2]}) && \text{rule 1} \\
\delta^{[1]} &= (W^{[2]})^\top \delta^{[2]} \odot g'(z^{[1]}) && \text{rule 2} \\
\frac{\partial L}{\partial W^{[l]}_{kj}} &= \delta^{[l]}_k \, a^{[l-1]}_j && \text{rule 3} \\
\frac{\partial L}{\partial b^{[l]}_k} &= \delta^{[l]}_k && \text{rule 3, bias}
\end{aligned}
$$

Here $g'$ is the slope of the layer's activation function, $a^{[l-1]}$ is what layer $l$ receives (with $a^{[0]} = x$), and $\odot$ is the Hadamard product, which multiplies entry by entry ([Backpropagation through the network](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/#the-same-rules-for-a-whole-batch-in-matrices) defines it). Week 6 writes the same things differently: it calls the error $d$; writes $w_{ij}$ for the weight from neuron $i$ to neuron $j$ (here $W_{kj}$ is the weight into neuron $k$ from neuron $j$, so a row of $W$ holds the weights into one neuron); writes the target $t$ where this week writes $y$, the activation $f$ where this week writes $g$, and the layer as a superscript $(\ell)$ where this week writes $[l]$; and calls rule 2's sum the carried error. Some write-ups number the rules in another order; here rule 1 is always the output error, rule 2 the hidden error and rule 3 the gradient of a weight.

The rules are the chain rule worked out once, so it need not be done again for every weight, and working the chain rule directly for any one weight gives the same numbers as the rules ([Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/) refreshes the chain rule). The chain rule is needed because the loss has no direct line to $W^{[1]}$. A weight of the first layer changes the loss only through everything after it: $z^{[1]}$, then $a^{[1]}$, then $z^{[2]}$, then $a^{[2]}$. Its slope is the product of the slopes along that path:

$$
\frac{\partial L}{\partial W^{[1]}} =
\frac{\partial L}{\partial a^{[2]}} \cdot
\frac{\partial a^{[2]}}{\partial z^{[2]}} \cdot
\frac{\partial z^{[2]}}{\partial a^{[1]}} \cdot
\frac{\partial a^{[1]}}{\partial z^{[1]}} \cdot
\frac{\partial z^{[1]}}{\partial W^{[1]}}
$$

The first two factors make $\delta^{[2]}$ (rule 1). The next two turn it into $\delta^{[1]}$ (rule 2). The last is the input $x$ (rule 3). Each $\delta$ is worked out once and reused by every weight that needs it, so the backward pass costs about as much as the forward pass and a whole training step about two forward passes; a closer count of the matrix products puts the backward pass at about two and the step at about three ([Why backpropagation is fast](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/#why-backpropagation-is-fast)).

## Step 1: the output error

The output error is the error of the two output neurons:

$$
\delta^{[2]} = a^{[2]} - y = \begin{bmatrix} 0.646 \\ 0.495 \end{bmatrix} - \begin{bmatrix} 1 \\ 0 \end{bmatrix} = \begin{bmatrix} -0.354 \\ 0.495 \end{bmatrix}
$$

The $[2]$ is the number of the layer, not a power. Layer 2 is the output layer here, so $\delta^{[2]}$ is the output error; the hidden layer's error will be $\delta^{[1]}$. The signs say which way each output should move: output 1 is below its target, so its error is negative, and output 2 is above its target, so its error is positive.

Rule 1 says the error is two factors multiplied, so it is worth seeing why the result is as plain as prediction minus target.

```figure
factors
Each output's error is the loss's slope times the sigmoid's slope. The two factors are large and small, and their product is exactly a − y.
```

For binary cross-entropy the loss's slope at an output and the sigmoid's slope are

$$
\frac{\partial L}{\partial a} = \frac{a - y}{a(1 - a)}, \qquad \sigma'(z) = a(1 - a)
$$

The second factor cancels the bottom of the first, and $a - y$ is left. [Binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/#the-gradient-and-why-the-update-is-so-simple) derives both factors for one neuron; nothing changes when there are two outputs, because each output's term of the loss involves only that output.

The short form "(predicted minus actual) times the slope of the output" belongs to squared error, whose slope at the output is $a - y$; used here, it multiplies by the sigmoid's slope a second time and gives the wrong error.

> **The one half in the loss.** The loss of 0.560 is the mean of the two outputs' terms: their sum divided by 2. The error $a - y$ is exactly right for their sum, 1.121. Taking the mean halves every gradient, $\delta^{[2]} = [-0.177, 0.248]$, and halving every gradient is the same as halving the learning rate. The numbers below keep $a - y$, the usual convention for this example; a step at $\eta = 0.1$ with them equals a step at $\eta = 0.2$ on the averaged loss.

## Step 2: the output gradients

Rule 3 gives the gradient of each weight in $W^{[2]}$: the error of the output it feeds, times the hidden output it multiplies. Written for the whole matrix at once,

$$
\frac{\partial L}{\partial W^{[2]}} = \delta^{[2]} (a^{[1]})^\top
$$

A column times a row is called an **outer product**: it makes a grid in which entry $(k, j)$ is entry $k$ of the column times entry $j$ of the row. Here the column has 2 entries and the row 3, so the grid is 2 by 3, the same shape as $W^{[2]}$, which it must be, since every weight needs one gradient.

```figure
outer
Each cell is its row's error times its column's hidden output. The bias column, whose input is always 1, just copies the errors.
```

The middle column is 0 because hidden neuron 2 sent 0 forward.

The bias gradients are the errors themselves, $[-0.354, 0.495]$, with nothing multiplied in. The bias of a neuron is a weight on an extra input that is always 1, so rule 3 multiplies its error by 1. Linear regression did the same: the update for $\theta_0$ is multiplied by $x_0 = 1$, so no feature value appears in it ([The gradient, worked out, and the full algorithm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/)). The last column of the figure shows this.

## Step 3: the hidden error

Rule 2 carries the output errors back to the hidden layer. Each hidden neuron feeds both outputs, so it collects both their errors, each weighted by the weight that joins them; week 6 calls this sum the carried error. Then the result is multiplied by the neuron's own ReLU slope.

```figure
hidden
Panel 1: each hidden neuron collects the output errors along its connections. Panel 2: the ReLU slope keeps or wipes out what was collected. Hidden neuron 2 collected the largest amount, and loses all of it.
```

The collecting step, for all three neurons at once, is a product with the transpose of $W^{[2]}$, the matrix with its rows written as columns ([Writing a system as a matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/)):

$$
\begin{aligned}
(W^{[2]})^\top \delta^{[2]}
&= \begin{bmatrix} 0.4 & 0.2 \\ -0.1 & 0.7 \\ 0.6 & -0.3 \end{bmatrix}
\begin{bmatrix} -0.354 \\ 0.495 \end{bmatrix} \\
&= \begin{bmatrix} -0.142 + 0.099 \\ 0.035 + 0.347 \\ -0.212 - 0.149 \end{bmatrix}
= \begin{bmatrix} -0.043 \\ 0.382 \\ -0.361 \end{bmatrix}
\end{aligned}
$$

The transpose is there because the weights out of hidden neuron $j$ sit in column $j$ of $W^{[2]}$: the forward pass reads the matrix row by row, each output gathering from all hidden neurons, and the backward pass reads it column by column, each hidden neuron gathering from all outputs. In code it is only the order of the indices:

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

The second factor is the ReLU slope at each hidden sum. ReLU is $\max(0, z)$: its slope is 1 where $z > 0$ and 0 where $z < 0$, and at exactly 0 it is taken as 0 by convention. This holds for any task; it has nothing to do with this network being a classifier. With $z^{[1]} = [0.7, -0.1, 0.2]$ the slopes are $[1, 0, 1]$, and multiplying entry by entry,

$$
\delta^{[1]} = \begin{bmatrix} -0.043 \\ 0.382 \\ -0.361 \end{bmatrix} \odot \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix} = \begin{bmatrix} -0.043 \\ 0 \\ -0.361 \end{bmatrix}
$$

## Step 4: the hidden gradients

Rule 3 again, now with the input $x$ in place of $a^{[1]}$:

$$
\frac{\partial L}{\partial W^{[1]}} = \delta^{[1]} x^\top, \qquad \frac{\partial L}{\partial b^{[1]}} = \delta^{[1]}
$$

The outer product of a list of 3 errors and a list of 2 inputs is a 3 by 2 grid, the shape of $W^{[1]}$.

```figure
hgrad
Each cell is its row's hidden error times its column's input. Hidden neuron 2's row is all zero.
```

The entry for $W^{[1]}_{12}$ is $-0.043 \times 0.5$. Unrounded it is $-0.0214$, so $-0.021$; working from the rounded $-0.043$ gives $-0.0215$, which some worked answers round to $-0.022$. The difference does not survive the update.

Hidden neuron 2 now has zeros in two places, for two different reasons. The weights out of it (the middle column of $\partial L / \partial W^{[2]}$) got 0 because its output was 0: it sent nothing forward. The weights into it and its bias (the middle row here) got 0 because its slope was 0: its error is 0.

## The whole backward pass as a graph

The four steps form a computational graph, the same kind of drawing as the forward pass in [A 2-3-2 network by hand: the forward pass and the loss](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/01-a-2-3-2-network-forward-pass-and-loss/), with each node a value worked out from the node above it.

```figure
graph
Read from the top: the backward pass starts at the loss. Each dashed arrow multiplies by one local slope, and the two errors, highlighted, each branch off into a layer's gradients.
```

The graph shows why the order is fixed: $\delta^{[1]}$ cannot be found before $\delta^{[2]}$.

## Step 5: one update

Every parameter now takes one step of gradient descent with learning rate $\eta = 0.1$ (some write-ups write the learning rate $\alpha$):

$$
\text{new} = \text{old} - \eta \times \text{gradient}
$$

| Parameter | Old | Gradient | Change, $-0.1 \times$ gradient | New |
| --- | --- | --- | --- | --- |
| $W^{[2]}_{11}$ | 0.4 | $-0.248$ | $+0.0248$ | 0.425 |
| $W^{[2]}_{12}$ | $-0.1$ | 0 | 0 | $-0.100$ |
| $W^{[2]}_{13}$ | 0.6 | $-0.071$ | $+0.0071$ | 0.607 |
| $W^{[2]}_{21}$ | 0.2 | 0.347 | $-0.0347$ | 0.165 |
| $W^{[2]}_{22}$ | 0.7 | 0 | 0 | 0.700 |
| $W^{[2]}_{23}$ | $-0.3$ | 0.099 | $-0.0099$ | $-0.310$ |
| $b^{[2]}_1$ | 0.2 | $-0.354$ | $+0.0354$ | 0.235 |
| $b^{[2]}_2$ | $-0.1$ | 0.495 | $-0.0495$ | $-0.150$ |
| $W^{[1]}_{11}$ | 0.5 | $-0.043$ | $+0.0043$ | 0.504 |
| $W^{[1]}_{12}$ | 0.2 | $-0.021$ | $+0.0021$ | 0.202 |
| $W^{[1]}_{21}$ | $-0.3$ | 0 | 0 | $-0.300$ |
| $W^{[1]}_{22}$ | 0.8 | 0 | 0 | 0.800 |
| $W^{[1]}_{31}$ | 0.1 | $-0.361$ | $+0.0361$ | 0.136 |
| $W^{[1]}_{32}$ | $-0.4$ | $-0.181$ | $+0.0181$ | $-0.382$ |
| $b^{[1]}_1$ | 0.1 | $-0.043$ | $+0.0043$ | 0.104 |
| $b^{[1]}_2$ | $-0.2$ | 0 | 0 | $-0.200$ |
| $b^{[1]}_3$ | 0.3 | $-0.361$ | $+0.0361$ | 0.336 |

A negative gradient means the loss falls as the parameter rises, so the parameter goes up, and the other way round. Five parameters do not move: the two weights out of hidden neuron 2, the two weights into it, and its bias. That completes one iteration: one forward pass, one backward pass and one update.

The update can be checked by running the forward pass again with the new numbers. This check is not part of the method, but it is the quickest way to catch a sign error.

```figure
frozen
After the update, every highlighted weight has changed and the faint ones into and out of hidden neuron 2 have not. Both outputs moved toward their targets.
```

| | Before | After | Target |
| --- | --- | --- | --- |
| output 1 | 0.646 | 0.670 | 1 |
| output 2 | 0.495 | 0.470 | 0 |
| loss | 0.560 | 0.518 | |

Both outputs moved toward their targets and the loss fell by 0.042. Training repeats this loop, many times and over many examples. For this one example a larger learning rate would lower the loss further still, but over a whole data set a step that large can overshoot, so the learning rate is chosen by watching the loss over all the data ([The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/)).

Hidden neuron 2 still gets $z = -0.1$, because none of its numbers changed. For this input it will stay switched off at every step, since a gradient of 0 never moves its weights. A different input can switch it on, and then it learns from that input. As [A 2-3-2 network by hand: the forward pass and the loss](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/01-a-2-3-2-network-forward-pass-and-loss/#relu-and-a-neuron-switched-off) defined it, a neuron is dead only when it is switched off for every input, and then it can never learn again; that is the dying ReLU problem, and leaky ReLU, which keeps a small slope for negative $z$, avoids it ([The dying ReLU, and leaky ReLU](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/#the-dying-relu-and-leaky-relu)).

## Finding one parameter's gradient

The full backward pass is not always needed. How far back to go depends on where the parameter sits, and the steps to practise are rules 2 and 3 in the hidden layer, since rule 1 here is a single subtraction:

- For $W^{[2]}$ or $b^{[2]}$, the output error is enough. Find $\delta^{[2]} = a^{[2]} - y$ and apply rule 3.
- For $W^{[1]}$ or $b^{[1]}$, go one layer further back. Find $\delta^{[2]}$, then $\delta^{[1]}$ by rule 2, then apply rule 3.
- For a single entry, only the errors on its path are needed. For $W^{[1]}_{31}$, the weight from $x_1$ into hidden neuron 3, rule 2 for neuron 3 alone and then rule 3:

$$
\begin{aligned}
\delta^{[1]}_3 &= (0.6 \times (-0.354) + (-0.3) \times 0.495) \times 1 = -0.361 \\
\frac{\partial L}{\partial W^{[1]}_{31}} &= \delta^{[1]}_3 \times x_1 = -0.361 \times 1.0 = -0.361
\end{aligned}
$$

A network with one or two neurons per layer is worked the same way, with shorter lists. Deep learning libraries compute all of this automatically; knowing the rules is what lets a person check a gradient, see why a neuron stopped learning, or find why a network does not train. [How gradients shrink with depth, and the derivatives to remember](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/) follows rule 2 through many layers and shows what it does to the size of the error.

## What to remember

- The backward pass has four steps: output error (rule 1), output gradients (rule 3), hidden error (rule 2), hidden gradients (rule 3). The update then moves every parameter by $-\eta$ times its gradient.
- With sigmoid outputs and binary cross-entropy, the output error is $\delta = a - y$, because the sigmoid's slope cancels.
- A weight's gradient is the error of the neuron it feeds times the input it multiplies; as matrices, $\delta^{[l]} (a^{[l-1]})^\top$, an outer product with the shape of $W^{[l]}$. A bias's gradient is the error alone, because its input is always 1.
- A hidden neuron's error is the errors of the neurons it feeds, weighted by the connecting weights and summed, times its own slope: $(W^{[2]})^\top \delta^{[2]} \odot g'(z^{[1]})$.
- A ReLU neuron switched off for an input gets no gradient: the weights out of it because its output is 0, the weights into it because its slope is 0. It is dead only if that holds for every input.
- In this example one update lowered the loss from 0.560 to 0.518.

## Test yourself

1. Update only $b^{[2]}$, with $\eta = 0.5$. Then say why nothing is multiplied into a bias gradient, and which parameter of linear regression behaves the same way.
2. Which entries of $\partial L / \partial W^{[2]}$ and of $\partial L / \partial W^{[1]}$ are 0 in this example? Give the reason for each; they are not the same reason.
3. Keep the same forward pass, but suppose the target had been $y = [0, 1]$. Work out $\delta^{[2]}$, $\delta^{[1]}$, $\partial L / \partial W^{[2]}_{11}$ and $\partial L / \partial W^{[1]}_{31}$.
4. Explain rule 2 in words, using hidden neuron 2 of this example: what it collects, from where, and why its error ends up 0.
5. The input of the first question in [A 2-3-2 network by hand: the forward pass and the loss](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/01-a-2-3-2-network-forward-pass-and-loss/), $x = [0.5, 1.0]$, gives $z^{[1]} = [0.55, 0.45, -0.05]$. Which hidden neuron is switched off now? Which row of $\partial L / \partial W^{[1]}$ and which column of $\partial L / \partial W^{[2]}$ are 0? What does this say about neuron 2?
6. Draw the backward graph from memory, from $L$ down to the four gradients, and write on each arrow what it multiplies by. Use it to say why $\partial L / \partial W^{[1]}$ cannot be found without $\delta^{[2]}$.
7. Explain rule 1 and rule 3 in words, each with one number from this example.
8. Why does training need the gradient of every parameter, and how is it computed for all of them?
9. Why is the chain rule needed for $\partial L / \partial W^{[1]}$, instead of differentiating the loss directly?

> **Answers.**
>
> 1. With $\eta = 0.5$:
>
>    $$
>    \begin{aligned}
>    b^{[2]}_1 &= 0.2 - 0.5 \times (-0.354) = 0.377 \\
>    b^{[2]}_2 &= -0.1 - 0.5 \times 0.495 = -0.348
>    \end{aligned}
>    $$
>
>    A bias is a weight on an input that is always 1, so rule 3 multiplies its error by 1. In linear regression, $\theta_0$ is the weight on $x_0 = 1$, and its update has no feature value in it for the same reason.
> 2. In $\partial L / \partial W^{[2]}$ the middle column (the weights out of hidden neuron 2) is 0, because that neuron's output was 0. In $\partial L / \partial W^{[1]}$ the middle row (the weights into hidden neuron 2) is 0, and so is $\partial L / \partial b^{[1]}_2$, because its ReLU slope was 0, which made its error 0.
> 3. The output error, the collected sums, the hidden error and the two gradients:
>
>    $$
>    \begin{aligned}
>    \delta^{[2]} &= [0.646 - 0,\ 0.495 - 1] \\
>    &= [0.646,\ -0.505] \\
>    h_1 &: 0.4 \times 0.646 + 0.2 \times (-0.505) \\
>    &= 0.2584 - 0.1010 = 0.157 \\
>    h_2 &: -0.1 \times 0.646 + 0.7 \times (-0.505) \\
>    &= -0.0646 - 0.3535 = -0.418 \\
>    h_3 &: 0.6 \times 0.646 + (-0.3) \times (-0.505) \\
>    &= 0.3876 + 0.1515 = 0.539 \\
>    \delta^{[1]} &= [0.157,\ -0.418,\ 0.539] \odot [1,\ 0,\ 1] \\
>    &= [0.157,\ 0,\ 0.539] \\
>    \partial L / \partial W^{[2]}_{11} &= 0.646 \times 0.7 = 0.452 \\
>    \partial L / \partial W^{[1]}_{31} &= 0.539 \times 1.0 = 0.539
>    \end{aligned}
>    $$
> 4. Hidden neuron 2 feeds both outputs, through the weight $-0.1$ to output 1 and $0.7$ to output 2. Rule 2 takes each output's error times the weight that joins them and adds the two: $0.035 + 0.347 = 0.382$, the part of the output error that reaches neuron 2. Then it multiplies by neuron 2's own ReLU slope. Its $z$ was $-0.1$, so the slope is 0 and its error is 0: a small change to its $z$ would leave its output at 0 and change nothing after it.
> 5. Neuron 3, with $z = -0.05$. Row 3 of $\partial L / \partial W^{[1]}$ and column 3 of $\partial L / \partial W^{[2]}$ are 0. Neuron 2 is switched on for this input ($z = 0.45$) and learns from it. It was switched off only for the first input, so it is not a dead neuron.
> 6. $L$, then "slope of BCE" to $\partial L / \partial a^{[2]}$, then "times the sigmoid slope" to $\delta^{[2]}$, which branches to $\partial L / \partial W^{[2]}$ (times $a^{[1]\top}$) and $\partial L / \partial b^{[2]}$; then "$W^{[2]\top}$ times" to $\partial L / \partial a^{[1]}$, then "times the ReLU slope" to $\delta^{[1]}$, which branches to $\partial L / \partial W^{[1]}$ (times $x^\top$) and $\partial L / \partial b^{[1]}$. $W^{[1]}$ reaches the loss only through layer 2, so its gradient needs $\delta^{[1]}$, and rule 2 builds $\delta^{[1]}$ from $\delta^{[2]}$.
> 7. Rule 1: an output neuron's error is the slope of the loss at that output times the slope of its activation. With binary cross-entropy and a sigmoid the two cancel to $a - y$, so output 1's error is $0.646 - 1 = -0.354$. Rule 3: a weight's gradient is the error of the neuron it feeds times the input it multiplies. $W^{[2]}_{11}$ feeds output 1 and multiplies hidden output 0.7, so its gradient is $-0.354 \times 0.7 = -0.248$.
> 8. The loss says how wrong the network is, but not which number to change or which way. Gradient descent moves each parameter against its own gradient, so the gradient gives the direction and the size of that parameter's step; without it there is no update. The backward pass computes all of them: the errors layer by layer from the output (rules 1 and 2), then rule 3 for every weight and bias.
> 9. The loss is written in terms of the outputs $a^{[2]}$ and the target, and $W^{[1]}$ does not appear in it. $W^{[1]}$ changes the loss only through $z^{[1]}$, $a^{[1]}$, $z^{[2]}$ and $a^{[2]}$, so its slope is the product of the slopes along that path, which is what the chain rule gives. Rules 1 to 3 are that product worked out once.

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
<svg viewBox="0 0 300 314" role="img" aria-label="The backward pass as a graph, read from the top. The loss L, 0.560. A dashed arrow, the slope of BCE, leads down to dL/da2, minus 1.549 and 1.980. Times the sigmoid slope leads to delta2, minus 0.354 and 0.495, highlighted, which branches right to dL/dW2 and dL/db2. W2 transposed times delta2 leads down to dL/da1, minus 0.043, 0.382 and minus 0.361. Times the ReLU slope leads to delta1, minus 0.043, 0 and minus 0.361, highlighted, which branches right to dL/dW1 and dL/db1.">
<style>.graph-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .graph-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .graph-tip { fill: var(--accent); }</style>
<defs><marker id="graph-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="graph-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="graph-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<rect class="fig-box" id="graph-n0" x="8.5" y="8.5" width="150" height="36" rx="4"/>
<text class="fig-text" x="83" y="23" text-anchor="middle">loss L</text>
<text class="fig-note" x="83" y="38" text-anchor="middle">0.560</text>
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
