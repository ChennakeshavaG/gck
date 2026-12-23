# Facts for "Backpropagation through the network: three rules, the update, and why it is fast"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- backpropagation in brief, chain rule refreshed, adding over several paths: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/
- one neuron trained by hand, its chain written link by link: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/02-one-neuron-trained-by-hand/
- counting updates in an epoch (the one heading link allowed): /library/ai-ml-course/semester-1/deep-neural-networks/week-06/02-one-neuron-trained-by-hand/#the-update-and-one-epoch
- the 2-3-2-1 network: starting values, layout of the matrices, forward pass, 20 parameters, digit network, batch with one row per example (the post before): /library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/
- pre-activation, slope of the sigmoid derived: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/
- binary cross-entropy: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/
- stochastic gradient descent: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/
- nudge check of a slope, for one neuron: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/
- mini-batch step by hand, gradient as (inputs transposed) times (errors), divided by the batch size: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/
- linear regression: each weight's gradient = error times its feature: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/
- transpose, matrix product: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/

Later posts, to be named as coming later:
- choosing activation functions, vanishing gradient, ReLU with slope 0 (next post): /library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/
- learning rate and other settings, starting weights: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/
- a full network by hand with ReLU and binary cross-entropy, outer product, the backward pass in NumPy for that network: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/
- output error for every pairing of loss and output activation: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/

## What problem this solves
- one neuron (link): slope of the loss for one weight = its chain of derivatives, written out link by link
- network with hidden layers: a weight near the input reaches the loss through every layer after it. long chain
- a separate chain for each of the 20 parameters of the 2-3-2-1 network (link): slow, easy to get wrong
- the chains share most of their links. shared pattern written once = three rules = backpropagation (met in brief, link week 1)
- every gradient then comes from numbers the forward pass has already produced, plus the weights and the target

## From the output back to the input. Figure `whole`
- the forward pass, from the post before (link): input $(0.5, 0.8)$, output 0.561, target 0.9, loss $L = \tfrac{1}{2}(o - t)^2 = 0.0576$. every neuron sigmoid
- `whole`: the same network twice. top: forward pass, each neuron's output, left to right, ends in the loss. bottom: backward pass, each neuron's error term $d$, starts at the output, moves left
- new in the bottom panel: one number per neuron outside the input layer = its error term. found from the output back to layer A
- names, as in the post before: layer A = layer $[1]$, neurons $a_1, a_2, a_3$. layer B = layer $[2]$, neurons $b_1, b_2$. output $o$ = layer $[3]$
- $W^{[l]}_{kj}$: weight INTO neuron $k$ of layer $l$, FROM neuron $j$ of the layer before. row = into, column = from
- $b_1$, $b_2$ (no brackets) = neurons of layer B. $b^{[2]}$ (square brackets) = biases of layer 2, $b^{[2]}_1$ the bias of neuron $b_1$. say once
- the starting values again, so that every number can be followed:

$$
W^{[1]} = \begin{bmatrix} 0.2 & 0.5 \\ -0.4 & 0.1 \\ 0.3 & -0.2 \end{bmatrix}, \quad b^{[1]} = \begin{bmatrix} 0.1 \\ -0.1 \\ 0.2 \end{bmatrix}
$$

$$
W^{[2]} = \begin{bmatrix} 0.3 & 0.1 & -0.5 \\ -0.2 & 0.4 & 0.2 \end{bmatrix}, \quad b^{[2]} = \begin{bmatrix} 0.05 \\ -0.05 \end{bmatrix}
$$

$$
W^{[3]} = \begin{bmatrix} 0.6 & -0.3 \end{bmatrix}, \quad b^{[3]} = 0.1
$$

- outputs, six decimals: $a_1 = 0.645656$, $a_2 = 0.445221$, $a_3 = 0.547358$, $b_1 = 0.503635$, $b_2 = 0.527081$, $o = 0.560713$

## The error term d, and three rules
(keep this heading's words, "The error term d, and three rules": other pages link to it)
- **error term** of a neuron, $d$: how much the loss changes when that neuron's weighted sum $z$ changes a little:

$$
d_j = \frac{\partial L}{\partial z_j}
$$

- $z_j$ = neuron $j$'s weighted sum before the sigmoid, its pre-activation (link)
- $d$ for one neuron, named by the neuron: $d_o$, $d_{b_1}$, $d_{a_1}$. the column of a whole layer's $d$: $\delta^{[l]}$, delta. $\delta^{[2]}$ holds $d_{b_1}, d_{b_2}$
- negative $d$: loss falls if $z_j$ rises. $d$ large in size: this neuron's sum has a large effect on the loss
- one way to read it: the neuron's share of the blame for the error, handed back from the output in proportion to the weights
- the rules:
  - Rule 1, an output neuron: slope of the loss at the output, times the slope of the output neuron. half the squared error: (output minus target) times the slope. another loss, or another output activation, changes only this rule (each case: link, week 7 post 03)
  - Rule 2, a hidden neuron: over all neurons of the next layer, each one's $d$ times the weight that joins it to this neuron, added. then times this neuron's own slope. the sum = the **carried error**, the part of the error that reaches this neuron
  - Rule 3, any weight: $d$ of the neuron it goes into, times the output of the neuron it comes from (for the first layer: the input $x$). a bias: the $d$ of its neuron
- in symbols, $f$ = activation function, $h_j$ = output of neuron $j$ (an input $x_j$ for the first layer):

$$
\begin{aligned}
d_o &= \frac{\partial L}{\partial o}\, f'(z_o) \\
&= (o - t)\, f'(z_o) \\
d_j &= \Big(\sum_k W_{kj}\, d_k\Big) f'(z_j) \\
\frac{\partial L}{\partial W_{kj}} &= d_k\, h_j \\
\frac{\partial L}{\partial b_k} &= d_k
\end{aligned}
$$

- second line: only for half the squared error
- Rule 2: $k$ runs over the neurons of the next layer. $W_{kj}$ = weight into $k$ from $j$, an entry of the next layer's matrix. so the sum runs down column $j$ of that matrix = the weights out of neuron $j$
- Rule 3: $j$ in the layer before, $k$ in the layer whose weights these are
- conditions: fully connected layers, one example, activation applied to each neuron on its own. Rule 1 in this form does not fit softmax, where every output depends on every $z$. softmax with categorical cross-entropy still ends in prediction minus target (link, week 7 post 03)
- **slope of a neuron**: $f'(z)$, derivative of its activation function at its own $z$. sigmoid: $\sigma(z)(1 - \sigma(z))$ (derived, link). output is $\sigma(z)$, so slope = output times (1 minus output)
- every output already known from the forward pass: no derivative taken again. $b_2$: $0.527081 \times 0.472919 = 0.249267$

## Where the rules come from. Figure `hidden`
- each rule = the chain rule, applied once, then reused
- Rule 1: chain of the single neuron (link), stopped at $z$. $L$ depends on $o$, $o$ on $z_o$. $d_o = \partial L / \partial o$ times $\partial o / \partial z_o$. with $L = \tfrac{1}{2}(o - t)^2$: first factor $o - t$. sigmoid output: second factor $o(1 - o)$
- Rule 2, follow one hidden neuron forward. $b_1$ reaches the loss only through

$$
z_o = 0.6\, b_1 - 0.3\, b_2 + 0.1
$$

  - raise $z_{b_1}$: $b_1$ changes by its slope $b_1(1 - b_1)$. $z_o$ changes by 0.6 for each unit of $b_1$. loss changes by $d_o$ for each unit of $z_o$. three links multiplied:

$$
d_{b_1} = d_o \times 0.6 \times b_1(1 - b_1)
$$

- $a_1$ feeds both $b_1$ and $b_2$: two paths to the loss. several paths: chain rule adds the slopes of the paths = the sum in Rule 2. one term per outgoing connection: next neuron's $d$ times the weight on that connection
- `hidden`: Rule 2 at $a_1$. error terms of $b_1$ and $b_2$ come back along $a_1$'s two outgoing connections, each times its weight (0.3 and $-0.2$). sum $-0.00501$, times slope 0.229, gives $d = -0.00115$
- Rule 3, what a weight multiplies. neuron $k$'s sum:

$$
z_k = \sum_j W_{kj}\, h_j + b_k
$$

  - only one term holds $W_{kj}$. slope of $z_k$ with respect to it = $h_j$, the number it multiplies. so gradient = $d_k$ times $h_j$
  - bias: nothing multiplies it, slope 1, gradient = $d_k$ itself
- linear regression (link): gradient = error times feature. Rule 3 = the same, error term for the error, output of the neuron before for the feature

## The backward pass, worked
- every number below can be read off the top panel of `whole` (there rounded to three decimals) and the matrices
- question to the reader first: will $d_o$ be positive or negative? output 0.561, target 0.9
- output, Rule 1:

$$
\begin{aligned}
o(1 - o) &= 0.246314 \\
o - t &= -0.339287 \\
d_o &= -0.339287 \times 0.246314 \\
&= -0.083571
\end{aligned}
$$

- negative: output below target. raising $z_o$ lowers the loss, so the update will push the output up
- layer B, Rule 2. each neuron has one outgoing connection, to the output: weight 0.6 from $b_1$, $-0.3$ from $b_2$. sum of one term:

$$
\begin{aligned}
\text{carried to } b_1 &= 0.6 \times (-0.083571) \\
&= -0.050143 \\
\text{carried to } b_2 &= -0.3 \times (-0.083571) \\
&= 0.025071
\end{aligned}
$$

| Neuron | Slope | $d$ |
| --- | --- | --- |
| $b_1$ | 0.249987 | $-0.012535$ |
| $b_2$ | 0.249267 | 0.006249 |

- $d$ = carried error times slope
- layer A, Rule 2 again. each neuron feeds $b_1$ and $b_2$: two terms. for $a_1$: $-0.012535$ comes back from $b_1$ through the weight 0.3, and 0.006249 from $b_2$ through $-0.2$:

$$
\begin{aligned}
&\text{carried to } a_1 \\
&= 0.3(-0.012535) - 0.2(0.006249) \\
&= -0.005010 \\
&\text{carried to } a_2 \\
&= 0.1(-0.012535) + 0.4(0.006249) \\
&= 0.001246 \\
&\text{carried to } a_3 \\
&= -0.5(-0.012535) + 0.2(0.006249) \\
&= 0.007517
\end{aligned}
$$

| Neuron | Slope | $d$ |
| --- | --- | --- |
| $a_1$ | 0.228784 | $-0.001146$ |
| $a_2$ | 0.246999 | 0.000308 |
| $a_3$ | 0.247757 | 0.001862 |

- which rule where: Rule 1 once, at the output. Rule 2 in each hidden layer, one layer at a time, last hidden layer back to the first. Rule 3 for every weight and bias of the network, output's and layer B's included, once the error terms are known
- error terms shrink roughly ten times per layer back: about 0.08, 0.01, 0.001. here each step multiplies by weights below 1 in size and by a sigmoid slope, at most 0.25. start of the vanishing gradient (next post, link)

### A whole layer at once
- the sums for all neurons of a layer = one matrix product. Rule 2 needs the weights OUT of each neuron = columns of the next layer's matrix. transpose turns columns into rows (link):

$$
\begin{aligned}
&\big(W^{[2]}\big)^T \delta^{[2]} \\
&= \begin{bmatrix} 0.3 & -0.2 \\ 0.1 & 0.4 \\ -0.5 & 0.2 \end{bmatrix}
\begin{bmatrix} -0.012535 \\ 0.006249 \end{bmatrix} \\
&= \begin{bmatrix} -0.005010 \\ 0.001246 \\ 0.007517 \end{bmatrix}
\end{aligned}
$$

- the same three carried errors. then each times its own slope, entry by entry
- **Hadamard product** $\odot$: two matrices (or columns) of the same shape multiplied entry by entry, no sums. $(2, 3) \odot (4, 5) = (8, 15)$. right one here: a neuron's slope multiplies only its own carried error
- rules for one example, columns. $M$ = number of layers with weights, here 3 ($L$ is the loss). $h^{[0]} = x$:

$$
\begin{aligned}
\delta^{[M]} &= \frac{\partial L}{\partial h^{[M]}} \odot f'\big(z^{[M]}\big) \\
\delta^{[l]} &= \Big(\big(W^{[l+1]}\big)^T \delta^{[l+1]}\Big) \\
&\quad \odot f'\big(z^{[l]}\big) \\
\frac{\partial L}{\partial W^{[l]}} &= \delta^{[l]} \big(h^{[l-1]}\big)^T \\
\frac{\partial L}{\partial b^{[l]}} &= \delta^{[l]}
\end{aligned}
$$

- line 2 for $l = M - 1$ down to 1. matrix product first, then $\odot$. lines 3 and 4 for every layer
- forward: $W$ times a column, reads the matrix by rows. backward: $W^T$ times a column, reads it by columns. same weights, other direction
- line 3 = a column times a row, a grid: entry $(k, j)$ is $\delta_k h_j$ = Rule 3. shape $n_l \times n_{l-1}$, same as $W^{[l]}$: one gradient per weight. called an outer product, worked in week 7 (link), which uses these same rules with $a^{[l]}$ for the outputs $h^{[l]}$

## The gradients and the update. Figure `changes`
- Rule 3: all 20 gradients. two in full:
  - $W^{[1]}_{11}$, into $a_1$ from $x_1$: $-0.001146 \times 0.5 = -0.000573$
  - $W^{[3]}_{11}$, into $o$ from $b_1$: $-0.083571 \times 0.503635 = -0.042089$
- each parameter moves against its gradient, $\eta = 0.5$ the learning rate:

$$
\text{new} = \text{old} - \eta \times \text{gradient}
$$

- layer 3, the output:

| Parameter | Gradient | Old to new |
| --- | --- | --- |
| $W^{[3]}_{11}$ | $-0.042089$ | 0.6 to 0.621045 |
| $W^{[3]}_{12}$ | $-0.044049$ | $-0.3$ to $-0.277976$ |
| $b^{[3]}$ | $-0.083571$ | 0.1 to 0.141786 |

- layer 2 (B). row 1 = into $b_1$, row 2 = into $b_2$. columns = from $a_1, a_2, a_3$:

| Parameter | Gradient | Old to new |
| --- | --- | --- |
| $W^{[2]}_{11}$ | $-0.008093$ | 0.3 to 0.304047 |
| $W^{[2]}_{12}$ | $-0.005581$ | 0.1 to 0.102790 |
| $W^{[2]}_{13}$ | $-0.006861$ | $-0.5$ to $-0.496569$ |
| $b^{[2]}_1$ | $-0.012535$ | 0.05 to 0.056267 |
| $W^{[2]}_{21}$ | 0.004035 | $-0.2$ to $-0.202017$ |
| $W^{[2]}_{22}$ | 0.002782 | 0.4 to 0.398609 |
| $W^{[2]}_{23}$ | 0.003421 | 0.2 to 0.198290 |
| $b^{[2]}_2$ | 0.006249 | $-0.05$ to $-0.053125$ |

- layer 1 (A). rows = into $a_1, a_2, a_3$. columns = from $x_1, x_2$:

| Parameter | Gradient | Old to new |
| --- | --- | --- |
| $W^{[1]}_{11}$ | $-0.000573$ | 0.2 to 0.200287 |
| $W^{[1]}_{12}$ | $-0.000917$ | 0.5 to 0.500459 |
| $b^{[1]}_1$ | $-0.001146$ | 0.1 to 0.100573 |
| $W^{[1]}_{21}$ | 0.000154 | $-0.4$ to $-0.400077$ |
| $W^{[1]}_{22}$ | 0.000246 | 0.1 to 0.099877 |
| $b^{[1]}_2$ | 0.000308 | $-0.1$ to $-0.100154$ |
| $W^{[1]}_{31}$ | 0.000931 | 0.3 to 0.299534 |
| $W^{[1]}_{32}$ | 0.001490 | $-0.2$ to $-0.200745$ |
| $b^{[1]}_3$ | 0.001862 | 0.2 to 0.199069 |

- `changes`: change in each of the 20 parameters, one scale, up = increase. output's three move most (at most 0.042). layer B's a few thousandths (at most 0.0063). layer A's barely move (at most 0.00093), too small to see
- every neuron outside the input layer has an error term. every bias is updated along with the weights: both are parameters
- negative gradient raises its parameter, positive lowers it. the four parameters into $b_1$ rise, the four into $b_2$ fall. why: $b_1$ feeds the output through $+0.6$, so raising $b_1$ raises the output. $b_2$ feeds it through $-0.3$, so lowering $b_2$ raises the output
- check of the update: forward pass again with the new values. $o = 0.576979$, $L = 0.052171$. before: 0.560713, 0.057558. output moved towards 0.9, loss fell: right direction
- $\eta = 0.1$ in place of 0.5: same gradients, changes one fifth as large. then $o = 0.563977$, $L = 0.056456$. loss down 0.0011, against 0.0054 with $\eta = 0.5$
- learning rate too small: slow. too large: loss bounces or blows up (link, week 6 post 06)

## Demo `stepper`: train the 2-3-2-1 network
- question to the reader, before the demo: one update is a small step. how many updates of this size to bring the output from 0.561 to about 0.86?
- same network, same starting values, $\eta = 0.5$
- buttons in turn: "forward" writes each neuron's output above it. "backward" writes each error term $d$ below it in orange. "update" moves all 20 parameters. "forward" again: new output 0.576979
- "10 steps", "100 steps": whole steps (forward, backward, update) at once. "reset": start again. chart: output after every update
- answer, AFTER the demo: about 100. output 0.683 after 10 updates, 0.823 after 50, 0.864 after 100, 0.899 after 500. quick at first, then slower and slower
- why slower: step = learning rate times gradient. gradient shrinks near the target: factor $o - t$ in Rule 1 shrinks, and the slope $o(1 - o)$ too, from 0.246 at $o = 0.56$ to 0.09 at $o = 0.9$

## Checking a gradient by nudging
- a gradient is a slope, so it can be measured with no rules: change one parameter a tiny amount, run the forward pass again, divide change in loss by change in parameter
- the nudge check of one neuron (link, week 3), now on a weight two layers further from the loss
- comparing the measured slope with backpropagation's = **gradient checking**
- $W^{[1]}_{11}$, Rule 3 says $-0.000573$. raise it from 0.2 to 0.201: loss from 0.0575578 to 0.0575572, change $-5.731 \times 10^{-7}$ (from unrounded losses). divided by 0.001: $-0.000573$. agrees
- cost: one extra forward pass per parameter checked (two if nudged both up and down, which is more accurate). far too slow for training. run once, on a small network or a few parameters, to test the code
- = the unit test of a backpropagation implementation. a mistake in a backward pass crashes nothing: the network may still train, only badly, so the mistake can go unnoticed

## The same rules for a whole batch, in matrices
(keep this heading's words, "The same rules for a whole batch, in matrices": another page links to it)
- so far one example, as columns. training usually takes a mini-batch of $m$ examples (link, week 5 post 04)
- layout for a batch, as in the post before (link): one row per example. $H^{[l]}$ outputs, $Z^{[l]}$ weighted sums, both $m \times n_l$. $H^{[0]}$ = the batch of inputs. $n_l$ = neurons in layer $l$
- new: $\Delta^{[l]}$, capital delta, error terms of layer $l$ for the whole batch, $m \times n_l$. row $i$ = $\delta^{[l]}$ of example $i$, lying on its side
- a column became a row, so the product turns round: transpose of $W^T \delta$ is $\delta^T W$. so no transpose on $W$ here. (forward it was the other way: $W h$ for a column, $H W^T$ for rows)
- $J$ = average over the batch of each example's loss $L$

$$
\begin{aligned}
\Delta^{[M]} &= \text{Rule 1, row by row} \\
\Delta^{[l]} &= \big(\Delta^{[l+1]} W^{[l+1]}\big) \\
&\quad \odot f'\big(Z^{[l]}\big) \\
\frac{\partial J}{\partial W^{[l]}} &= \frac{1}{m} \big(\Delta^{[l]}\big)^T H^{[l-1]} \\
\frac{\partial J}{\partial b^{[l]}} &= \frac{1}{m} \big(\Delta^{[l]}\big)^T \mathbf{1}_m
\end{aligned}
$$

- $\mathbf{1}_m$ = column of $m$ ones. last line adds the rows of $\Delta^{[l]}$, one sum per neuron, written as a column like $b^{[l]}$
- line 2 = Rule 2. entry $(i, j)$ of $\Delta^{[l+1]} W^{[l+1]}$ = sum over $k$ of $d_k W_{kj}$ for example $i$ = carried error of neuron $j$. then $\odot$ with the slopes
- line 3 = Rule 3 for all weights of the layer and all examples. entry $(k, j)$ = $d_k h_j$ averaged over the batch
- sizes:

| Product | Sizes | Result |
| --- | --- | --- |
| $\Delta^{[l+1]} W^{[l+1]}$ | $m \times n_{l+1}$, $n_{l+1} \times n_l$ | $m \times n_l$ |
| $(\Delta^{[l]})^T H^{[l-1]}$ | $n_l \times m$, $m \times n_{l-1}$ | $n_l \times n_{l-1}$ |

- check worth making: a gradient has the shape of the matrix it updates
- week 5 (link) wrote its gradient as $X^T E$ over the batch size, batch size written $B$, $E$ = errors. same rule. its $W$ has one column per output neuron, the transpose of the layout here, so its gradient is the transpose too: $H^T \Delta$ there, $\Delta^T H$ here
- divide by $m$ ONCE. Rule 1 gives one row per example with no $1/m$. average taken once, in the gradient. other correct way: divide Rule 1's rows by $m$ inside $\Delta^{[M]}$, then no $1/m$ in the gradient. doing both: every gradient $m$ times too small. batch of 32: 32 times too small

## Any loss: only Rule 1 changes
- loss enters only through $\partial L / \partial o$, which sits in Rule 1. different loss: only Rule 1 changes. Rules 2 and 3 and the update stay
- three standard pairs: half the squared error with no output activation. binary cross-entropy (BCE) with a sigmoid (link). categorical cross-entropy (CCE) with a softmax. for each, output's error term = prediction minus target. table, and the slope cancelling: link, week 7 post 03
- the network here is none of these: squared error with a sigmoid output. so $d_o$ keeps the slope: $(o - t)\,o(1 - o)$
- full network worked with BCE: link, week 7 post 02
- do not give BCE's number for this network here: question 4 asks for it

## The training loop
- repeats two passes, then an update. forward: output, then loss, whichever loss the task uses. backward: every gradient. then weights and biases adjusted to lower the loss
- for mini-batches, in NumPy. runs as it stands, on the one example of this post: `N = 1`, `m = 1`, one epoch, so one update:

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

- = the output after one update, as by hand
- `@` = matrix product. `*` = entry by entry, the $\odot$. `.T` = transpose. `D` = $\Delta$
- `W[l]` counts from 0: `W[0]` is $W^{[1]}$, `W[2]` is $W^{[3]}$. `H[0]` is the input, so `H[l]` is what `W[l]` reads. so `D` belongs to the layer `W[l]` leads into
- forward pass keeps every layer's outputs: backward pass needs them for the slopes and for Rule 3
- Rule 2 uses `W[l]` before its update: those weights made the forward pass. so the new `D` is computed before the update line. and `gW` before `D` is replaced
- `if l > 0`: inputs have no error term, nothing there to train
- bias: mean down the rows = the $1/m$ and the sum together
- the loss itself is not computed in the loop: only its slope is needed. a real loop prints it, to watch training
- starting weights in practice: small random numbers (why: link, week 6 post 06). here the post's own, to compare
- one example per update = stochastic gradient descent, SGD (link). with mini-batches several updates per epoch: 1,000 examples in batches of 250 give 4 (link, the epoch heading)
- the last batch may hold fewer than $m$ rows: so the code divides by `len(rows)`

## Why backpropagation is fast. Figure `cost`
(keep this heading's words, "Why backpropagation is fast": another page links to it)
- question to the reader, before the figure: 20 gradients by nudging, how many forward passes?
- `cost`: cost of all 20 gradients, in passes through the network. nudging: 21 forward passes, one for the starting loss, one per parameter. backpropagation: one pass each way, backward about as much as a forward, about two in all
- nudging, $P$ parameters: about $P$ forward passes ($P + 1$). worked network 21. digit network $784 \to 256 \to 128 \to 10$ (link) with 235,146 parameters: 235,147. for every single update
- backpropagation: one forward, one backward. usual estimate: backward costs about as much as forward, works through the same weight matrices once more. whole training step about two forward passes, however many parameters
- speed-up about $P/2$. $P = 200{,}000$: about 100,000 times faster
- deeper, closer count of the matrix products in fully connected layers: forward, one product per layer. backward, Rule 3 one product of the same size per layer, and Rule 2 one more for every layer except the first (inputs need no error term). so backward costs between one and two forward passes, the step between two and three, speed-up between $P/3$ and $P/2$. $P = 200{,}000$: about 67,000 to 100,000
  - digit network: most weights are in the first layer, which Rule 2 skips. step about 2.1 forward passes. the 2-3-2-1 network: about 2.6
- either way the speed-up grows with the number of parameters
- where the saving comes from: reuse. each neuron's $d$ computed once and stored. every weight into that neuron uses it in Rule 3. every neuron of the layer before uses it in Rule 2. without storing: the gradient of a weight near the input recomputes the whole chain from the loss, and so does the weight next to it
- often called dynamic programming applied to the chain rule. dynamic programming: solve a problem from stored answers to smaller ones. $100! = 100 \times 99!$ when $99!$ is already known. here the smaller problems = error terms: $\delta^{[l]}$ built from the stored $\delta^{[l+1]}$
- storing each result once so later steps reuse it = **memoisation**. backpropagation fills its stored values in a fixed order, last layer back: the bottom-up, table-filling form, usually called tabulation
- in code: like caching a computed value in a `HashMap` on the first call, later calls read it
- price: memory. every layer's outputs are kept until the backward pass has used them

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $d_j$ | "d j": the error term of neuron $j$, slope of the loss by its $z$ |
| $\delta^{[l]}$ | "delta of layer l": the column of all error terms of layer $l$ |
| $\Delta^{[l]}$ | "capital delta of layer l": the error terms for a whole batch, one row per example |
| $W^{[l]}_{kj}$ | "W k j": the weight into neuron $k$ of layer $l$ from neuron $j$ of the layer before |
| $b^{[l]}$ | "b of layer l": the biases of layer $l$ |
| $z^{[l]}$, $h^{[l]}$ | "z of layer l", "h of layer l": the weighted sums, the outputs; $h^{[0]} = x$ |
| $Z^{[l]}$, $H^{[l]}$ | "capital Z", "capital H of layer l": the same for a batch, one row per example |
| $M$, $n_l$ | "capital M", "n l": number of layers with weights, number of neurons in layer $l$ |
| $f'$ | "f prime": the slope of the activation function |
| $\odot$ | "Hadamard product": multiply entry by entry |
| $W^T$ | "W transpose": rows written as columns |
| $o$, $t$ | "o", "t": the output, the target |
| $L$, $J$ | "capital L", "capital J": the loss of one example, its average over a batch |
| $\eta$, $m$ | "eta", "m": the learning rate, the number of examples in a batch |
| $P$ | "capital P": the number of parameters |

## To remember
- error term $d = \partial L / \partial z$: how much the loss changes when the neuron's weighted sum changes
- Rule 1, output: $\partial L / \partial o$ times the slope of $o$. half the squared error: $(o - t)$ times slope. Rule 2, hidden: carried error (each next-layer $d$ times its connecting weight, added) times own slope. Rule 3, any weight: $d$ it goes into times output it comes from. bias: the $d$
- sigmoid neuron's slope = output times (1 minus output), read off the forward pass
- worked network: $d_o = -0.083571$. layer B $-0.012535$, 0.006249. layer A $-0.001146$, 0.000308, 0.001862. one update, $\eta = 0.5$: $o = 0.576979$, $L = 0.052171$
- nudge a parameter, rerun the forward pass: measures its gradient. gradient check = test of a backward pass
- one example as columns: $(W^{[l+1]})^T \delta^{[l+1]}$, then $\odot$ the slopes. gradient $\delta^{[l]} (h^{[l-1]})^T$. batch as rows: $\Delta^{[l+1]} W^{[l+1]}$, then $\odot$ the slopes. gradient $(\Delta^{[l]})^T H^{[l-1]}$, divided by $m$ once. shape of a gradient = shape of its weight matrix
- only Rule 1 depends on the loss. half the squared error with no output activation, BCE with sigmoid, CCE with softmax: prediction minus target
- a step costs about two forward passes for all $P$ gradients (up to three by a closer count), against about $P$ for nudging: each $d$ computed once, reused. speed-up about $P/2$, grows with $P$

## Test yourself
1. 2-2-1 network, sigmoid everywhere, loss $\tfrac{1}{2}(o - t)^2$. input $(1, 2)$, target 1. hidden outputs $h_1 = 0.6682$, $h_2 = 0.5$. output weights 0.5 from $h_1$, $-0.5$ from $h_2$. output $o = 0.5210$. from these values alone: $d_o$, $d_{h_1}$, $d_{h_2}$? -> slope of $o$: $0.5210 \times 0.4790 = 0.2496$. $d_o = (0.5210 - 1) \times 0.2496 = -0.1195$ (Rule 1). one outgoing connection each: carried $0.5 \times (-0.1195) = -0.0598$ to $h_1$, $-0.5 \times (-0.1195) = 0.0598$ to $h_2$. slopes $0.6682 \times 0.3318 = 0.2217$ and $0.5 \times 0.5 = 0.25$. $d_{h_1} = -0.01325$, $d_{h_2} = 0.01494$ (Rule 2, from unrounded values)
2. same network: gradient of the weight into $o$ from $h_1$, and of the weight into $h_1$ from $x_2$? new value of the first with $\eta = 0.1$? -> Rule 3. $-0.1195 \times 0.6682 = -0.0799$. $-0.01325 \times 2 = -0.0265$. new weight $0.5 - 0.1 \times (-0.0799) = 0.5080$
3. a hidden neuron's error term is exactly 0 although the loss is not 0. two things in Rule 2 that could do it? -> carried error 0: every outgoing weight 0, or the products $W_{kj} d_k$ cancel in the sum (or every next-layer $d$ is 0). or slope 0: in practice nearly 0 for a sigmoid neuron with output very close to 0 or 1, exactly 0 for a ReLU neuron with negative $z$ (link, next post)
4. worked network with BCE, still a sigmoid output. which rule changes, new $d_o$? does $d_{b_1}$ change? -> only Rule 1. $d_o = o - t = 0.5607 - 0.9 = -0.3393$, about 4.06 times the old $-0.0836$. Rule 2 itself unchanged, but $d_{b_1}$ is built from $d_o$: $0.6 \times (-0.3393) \times 0.249987 = -0.0509$, also about 4.06 times larger. so are all other error terms and gradients
5. network with 235,146 parameters. forward passes for nudging, passes for backpropagation, speed-up? -> $235{,}146 + 1 = 235{,}147$. one forward and one backward, about two forward passes of work. $235{,}147 / 2 \approx 118{,}000$. closer count: at most three, so at least $235{,}147 / 3 \approx 78{,}000$
6. draw the 2-3-2-1 network from memory. mark which rule gives the numbers at the output, layer B, layer A, on the connections -> four columns: 2 inputs, 3, 2, 1, every neuron joined to every neuron of the next column. Rule 1: output's $d$. Rule 2: $d$ of $b_1, b_2$, then of $a_1, a_2, a_3$. Rule 3: gradient on each of the 14 connections and of all 6 biases
7. batch of $m = 32$ through the 2-3-2-1 network, one row per example. shapes of $\Delta^{[2]}$, $\Delta^{[2]} W^{[2]}$ and $(\Delta^{[2]})^T H^{[1]}$? which rule is each product part of? -> $32 \times 2$. $32 \times 3$: carried errors of layer A, Rule 2. $2 \times 3$: gradient of $W^{[2]}$ before dividing by 32, Rule 3, same shape as $W^{[2]}$
