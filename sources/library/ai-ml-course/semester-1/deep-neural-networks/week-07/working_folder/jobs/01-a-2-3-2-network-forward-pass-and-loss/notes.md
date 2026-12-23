# Facts for "A 2-3-2 network by hand: the forward pass and the loss"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- the 2-3-2-1 network, sigmoid everywhere, layers written as rows, pre-activation, forward pass storing its values: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/
- choosing activation functions, ReLU for hidden layers, the dying ReLU: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/
- ReLU and sigmoid, formulas and shapes: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/
- the bias as a weight $w_0$ on an input $x_0 = 1$: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/01-from-brain-cell-to-artificial-neuron/
- computational graph, first drawn for linear regression: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/
- binary cross-entropy for one neuron, its two terms, one of them always switched off by the label: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/
- softmax, outputs that add to 1, two classes = sigmoid of the gap: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/
- categorical cross-entropy: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/
- multi-label problems, a separate yes or no per label: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/
- matrix times a column, dot product: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/

Later post, to be named as coming next:
- the same network through the backward pass and the update: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/

## What problem this solves
- one training step = four parts. forward pass: computes the outputs. loss: how far from the targets. backward pass: how the loss changes with each weight. update: changes the weights
- here: the first two, by hand, one small network, every number shown
- the other two, same network: next post (link)

## What is new against the 2-3-2-1 network (link)
- that one: sigmoid in every neuron, loss = half the squared error, target 0.9 = a number to come close to
- two main changes here: hidden activation, and loss

| | The 2-3-2-1 network | The 2-3-2 network here |
| --- | --- | --- |
| Task | one number, target 0.9 | two yes-or-no answers, targets 1 and 0 |
| Hidden activation | sigmoid | ReLU |
| Output activation | sigmoid | sigmoid |
| Loss | half the squared error | binary cross-entropy |
| Vectors written as | rows, $z = hW + \beta$ | columns, $z = Wa + b$ |

- hidden layer: ReLU = the usual choice for hidden layers today (link)
- output layer: sigmoid kept. each output has to be a probability between 0 and 1
- loss follows the task:
  - answer is a number (regression): mean squared error
  - each answer yes or no (binary classification): binary cross-entropy, BCE (link)
  - answer is exactly one of several classes (multi-class): categorical cross-entropy (link)
- both targets here are 1 or 0, each output its own yes or no, so BCE

## The network. Figure `net`
- `net`: network left to right. inputs $x_1 = 1.0$, $x_2 = 0.5$. hidden $h_1, h_2, h_3$. outputs $o_1$, $o_2$ with targets 1 and 0. two circles labelled "bias", each holding 1: one feeds the three hidden neurons, the other the two outputs. W[1] 3 by 2, W[2] 2 by 3 under the lines
- one example, two features. 1.0 and 0.5 = the values of the two features
- name 2-3-2 = layer sizes: 2 inputs, 3 hidden neurons, 2 outputs
- one hidden layer of three neurons. not three hidden layers. likewise one output layer of two neurons
- targets $y = [1, 0]$: first output should say yes, second no
- $d$ = number of inputs = 2. $K$ = number of outputs = 2. each of the $K$ outputs here = a separate yes or no question
- one example only here. with $N$ examples, the loss is also averaged over them

## The matrices
$$
W^{[1]} = \begin{bmatrix} 0.5 & 0.2 \\ -0.3 & 0.8 \\ 0.1 & -0.4 \end{bmatrix}, \quad b^{[1]} = \begin{bmatrix} 0.1 \\ -0.2 \\ 0.3 \end{bmatrix}
$$

$$
W^{[2]} = \begin{bmatrix} 0.4 & -0.1 & 0.6 \\ 0.2 & 0.7 & -0.3 \end{bmatrix}, \quad b^{[2]} = \begin{bmatrix} 0.2 \\ -0.1 \end{bmatrix}
$$

- number in square brackets = the layer, not a power. $[1]$ = hidden layer, first layer with weights. $[2]$ = output layer. input = layer 0, so $a^{[0]} = x$
- each layer does two steps:

$$
\begin{aligned}
z^{[l]} &= W^{[l]} a^{[l-1]} + b^{[l]} \\
a^{[l]} &= g^{[l]}\big(z^{[l]}\big)
\end{aligned}
$$

- $a^{[l-1]}$: column of outputs of the layer before. $W^{[l]}$: weights of the layer. $b^{[l]}$: its biases. $z^{[l]}$: column of weighted sums, the pre-activation. $g^{[l]}$: activation, applied to each entry on its own. ReLU for layer 1, sigmoid for layer 2
- all vectors are columns. printed in a line of text as $[0.7, -0.1, 0.2]$ to save space
- these weights and biases = starting values, chosen at random before training. training changes them a little at every step (backward pass and update). the forward pass only uses them

## Rows and columns of W. Figure `rows`
- $W^{[l]}$: one row per neuron of layer $l$ (the weights go INTO it), one column per neuron of layer $l - 1$ (the weights come FROM it)
- $W^{[1]}$ is $3 \times 2$. $W^{[2]}$ is $2 \times 3$
- entry in row $k$, column $j$, $W^{[l]}_{kj}$ = weight on the line from neuron $j$ of the layer before to neuron $k$. example: $W^{[2]}_{13} = 0.6$, from $h_3$ to $o_1$
- `rows`: left, the two lines into $h_1$ highlighted, carrying 0.5 (from $x_1$) and 0.2 (from $x_2$). right, W[1] as a grid, row 1 highlighted: the same two numbers. rows labelled $h_1, h_2, h_3$, columns $x_1, x_2$
- general shape rule: $W^{[l]}$ is $n_l \times n_{l-1}$, $b^{[l]}$ has $n_l$ entries. $n_l$ = number of neurons in layer $l$, $n_0 = d$. holds for a fully connected layer with vectors as columns
- why: $n_l \times n_{l-1}$ matrix times a column of $n_{l-1}$ entries = a column of $n_l$ entries. one weighted sum per neuron of the layer
- the 2-3-2-1 network (link) wrote each layer's outputs as a row, multiplied from the other side, $z = hW + \beta$. the same layer written that way: transposed matrix (rows and columns swapped), $2 \times 3$ in place of $3 \times 2$. same numbers come out, only the layout changes

## The bias node
- bias = a weight on an extra input whose value is always 1. drawn as a bias node, sometimes written $x_0$ (link). apart from the fixed value, like any other input
- question: is there one bias node per input? no. one bias node per layer, not one per input
- bias node beside the inputs: a line to each of 3 hidden neurons, so 3 weights: $b^{[1]} = [0.1, -0.2, 0.3]$
- bias node beside the hidden layer: a line to each of 2 outputs, so 2 weights: $b^{[2]} = [0.2, -0.1]$

## Layer 1: matrix times input. Figure `matvec`
- each row of $W^{[1]}$ times the column $x$ = one hidden neuron's weighted sum. multiply matching entries, add = the dot product (link). then add that neuron's bias
- `matvec`: $W^{[1]} x + b^{[1]} = z^{[1]}$ as grids. row 1, the column $x$, first bias and first result highlighted. line below: $0.5(1.0) + 0.2(0.5) + 0.1 = 0.7$

| Neuron | Row of $W^{[1]}$ times $x$ | Sum | Bias | $z$ |
| --- | --- | --- | --- | --- |
| $h_1$ | $0.5(1.0) + 0.2(0.5)$ | 0.6 | 0.1 | 0.7 |
| $h_2$ | $-0.3(1.0) + 0.8(0.5)$ | 0.1 | $-0.2$ | $-0.1$ |
| $h_3$ | $0.1(1.0) - 0.4(0.5)$ | $-0.1$ | 0.3 | 0.2 |

- $W^{[1]}x = [0.6, 0.1, -0.1]$. $z^{[1]} = [0.7, -0.1, 0.2]$

## ReLU, and a neuron switched off. Figure `relu`
- ReLU: keeps a positive number, turns anything else into 0. $\text{ReLU}(z) = \max(0, z)$ (link)

$$
\begin{aligned}
a^{[1]} &= [\max(0, 0.7),\ \max(0, -0.1),\ \max(0, 0.2)] \\
&= [0.7,\ 0,\ 0.2]
\end{aligned}
$$

- `relu`: the network again. $z$ above each hidden neuron, ReLU(z) inside. $h_2$ holds 0, marked "off", its two lines to the outputs faded
- $h_2$: $z = -0.1$, output exactly 0
- **switched off** (inactive): a ReLU neuron whose output is 0, for that input
- its two outgoing weights, $-0.1$ to $o_1$ and $0.7$ to $o_2$, get multiplied by 0. output layer receives nothing from it. for this input the outputs are the same as if $h_2$ were not there
- backward pass too: ReLU's slope is 0 where $z$ is negative. so no error flows back through $h_2$, and its own weights and bias do not change in this step (next post shows it in numbers, link)
- switched off depends on the input. $h_2$ computes $z = -0.3x_1 + 0.8x_2 - 0.2$. with $x_1 = 1.0$: positive once $x_2$ is above 0.625. input $(1.0, 0.7)$ gives $z = 0.06$, neuron on
- **dead**: off for every input in the data. different from switched off. for a dead neuron: gradient 0 on every example, so gradient descent never changes its weights or bias. in the first hidden layer it then stays off for good, because its inputs are the data and never change. name: the dying ReLU problem (link)
- some texts say "dead" for off on one input. here the two words are kept apart. $h_2$ is switched off, not dead
- sigmoid never does this: at $z = -0.1$ it gives $1/(1 + e^{0.1}) = 0.475$. above 0 for every finite $z$. small changes in the input still move it a little

## Layer 2 and the sigmoid. Figure `sig`
- same two steps, with $W^{[2]}$, $b^{[2]}$, the sigmoid. input to this layer is $a^{[1]} = [0.7, 0, 0.2]$, not $z^{[1]}$

| Neuron | Row of $W^{[2]}$ times $a^{[1]}$ | Sum | Bias | $z$ |
| --- | --- | --- | --- | --- |
| $o_1$ | $0.4(0.7) - 0.1(0) + 0.6(0.2)$ | $0.28 + 0 + 0.12 = 0.4$ | 0.2 | 0.6 |
| $o_2$ | $0.2(0.7) + 0.7(0) - 0.3(0.2)$ | $0.14 + 0 - 0.06 = 0.08$ | $-0.1$ | $-0.02$ |

- middle term 0 both times: middle column of $W^{[2]}$ = the weights out of $h_2$, and they meet its output 0
- $z^{[2]} = [0.6, -0.02]$
- sigmoid $\sigma(z) = 1/(1 + e^{-z})$:

$$
\begin{aligned}
\sigma(0.6) &= \frac{1}{1 + e^{-0.6}} = \frac{1}{1 + 0.5488} = 0.6457 \\
\sigma(-0.02) &= \frac{1}{1 + e^{0.02}} = \frac{1}{1 + 1.0202} = 0.4950
\end{aligned}
$$

- prediction $\hat{y} = a^{[2]} = [0.646, 0.495]$
- `sig`: S curve, $z$ from $-3$ to 3. $o_1$ and $o_2$ as rings near the middle. measured gaps: $o_1$ up to target 1 = 0.354, $o_2$ down to target 0 = 0.495
- both near 0.5. why: small starting weights and inputs of ordinary size give small $z$, and the sigmoid near 0 is near 0.5. untrained network, unsure of both answers
- $o_1$ is 0.354 below its target. $o_2$ is 0.495 above its target, so further off

## Two outputs that do not add to 1
- $0.646 + 0.495 = 1.141$. nothing wrong
- each sigmoid output = its own yes or no question, its own probability. nothing ties the two together
- fits a task of separate questions, any number of which can be yes: does the photo show a person, and was it taken outdoors (multi-label, link)
- one choice between two classes: usual design = a single sigmoid output, or softmax over two outputs, which makes them add to 1. two-class softmax = the sigmoid of the gap between the two scores (link)

## The forward pass as a graph. Figure `graph`
- computational graph = a calculation drawn as a chain of values, each computed from the ones before (link)
- `graph`: top to bottom. box = what the step uses, value written beside it. input $x$, then W[1] and b[1] give $z^{[1]}$, ReLU gives $a^{[1]}$, W[2] and b[2] give $z^{[2]}$, sigmoid gives $a^{[2]}$, BCE with $y$ gives $L = 0.560$ (highlighted)
- each layer = two steps: weighted sums, then activation. last step compares $a^{[2]}$ with the target
- backward pass runs the same chain from the bottom up, and uses values stored on the way down:
  - $z^{[1]}$: which ReLU slopes are 0
  - $a^{[1]}$: for the gradients of the output weights
  - $a^{[2]}$: for the error at the output
  - $x$: for the gradients of the first layer's weights
- so in training the forward pass keeps the values of every layer

## The loss. Figure `loss`
- BCE of one example, averaged over the $K$ outputs:

$$
L = -\frac{1}{K} \sum_{k=1}^{K} \Big[ y_k \ln a^{[2]}_k + (1 - y_k) \ln\big(1 - a^{[2]}_k\big) \Big]
$$

- $K = 2$ outputs. $y_k$ = target of output $k$, 0 or 1. $a^{[2]}_k$ = its predicted probability. $\ln$ = natural log, the same log earlier posts write $\log$
- = the BCE of one neuron (link), taken for each output, then averaged over the outputs
- target 0 or 1, so one of the two terms of each output is multiplied by 0 and drops out (link)
  - target 1 keeps $-\ln a$
  - target 0 keeps $-\ln(1 - a)$
- `loss`: three bars, one scale. $o_1$: $-\ln 0.646 = 0.437$. $o_2$: $-\ln(1 - 0.495) = 0.683$. loss = mean of the two = 0.560, highlighted
- targets put in:

$$
\begin{aligned}
L &= -\tfrac{1}{2}\big[ 1 \cdot \ln 0.646 + 0 \cdot \ln 0.354 \\
&\qquad\quad + 0 \cdot \ln 0.495 + 1 \cdot \ln 0.505 \big] \\
&= -\tfrac{1}{2}\big[ \ln 0.646 + \ln 0.505 \big] \\
&= -\tfrac{1}{2}\big[ (-0.437) + (-0.683) \big] \\
&= 0.560
\end{aligned}
$$

- second output costs more, 0.683 against 0.437: further from its target
- training will try to make 0.560 smaller
- the $\frac{1}{2}$: mean of the two terms in place of their sum halves every gradient. next post shows what that changes (link). one sentence only here

## Demo `inputs`: move the inputs
- the same network, same weights, targets $[1, 0]$. two sliders, $x_1$ and $x_2$, each from $-1$ to 2 in steps of 0.1. recomputed live: $z^{[1]}$, $a^{[1]}$, $z^{[2]}$, both outputs, the loss. a switched-off hidden neuron: grey, its lines faded
- starts at the worked example, $h_2$ off
- before touching it: from $z = -0.3x_1 + 0.8x_2 - 0.2$, predict how far $x_2$ must rise to switch $h_2$ on. then check
- next: find an input that switches off $h_1$ (try a negative $x_1$)
- watch: while a neuron is off, a small move of an input changes the outputs only through the neurons that are on
- answers, for after the demo: with $x_1 = 1.0$, $h_2$ comes on at $x_2 = 0.7$, first slider step above 0.625. input $(-0.5, 0.5)$ switches off $h_1$, with $h_2$ and $h_3$ on:

$$
z_1 = 0.5(-0.5) + 0.2(0.5) + 0.1 = -0.05
$$

- no input in the demo's range switches off $h_2$ and $h_3$ together (it would need $x_1$ of 4 or more)
- the page must make sense without the demo

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $[l]$ | "layer l": the layer number, written as a superscript; 0 is the input |
| $x$, $a^{[0]}$ | "x", "a zero": the input column |
| $W^{[l]}$ | "W of layer l": the weights into layer $l$, one row per neuron of layer $l$ |
| $W^{[l]}_{kj}$ | "W k j": the weight into neuron $k$ from neuron $j$ of the layer before |
| $b^{[l]}$ | "b of layer l": the biases of layer $l$ |
| $z^{[l]}$ | "z of layer l": the weighted sums, before the activation |
| $a^{[l]}$ | "a of layer l": the outputs, after the activation |
| $g^{[l]}$ | "g of layer l": the activation function of layer $l$ |
| $n_l$ | "n l": number of neurons in layer $l$ |
| $d$, $K$ | "d", "capital K": number of inputs, number of outputs |
| $h_1$, $o_1$ | "h one", "o one": first hidden neuron, first output neuron |
| $\sigma$ | "sigma": the sigmoid |
| $y$, $\hat{y}$ | "y", "y hat": the targets, the predictions; here $\hat{y} = a^{[2]}$ |
| $\ln$ | "natural log": log to the base $e$ |
| $L$ | "capital L": the loss |

## To remember
- each layer: $z^{[l]} = W^{[l]} a^{[l-1]} + b^{[l]}$, then $a^{[l]} = g^{[l]}(z^{[l]})$, with $a^{[0]} = x$
- $W^{[l]}$ is $n_l \times n_{l-1}$: row = neuron the weights go into, column = neuron they come from (vectors as columns)
- bias = weight on a node that always holds 1. one bias node per layer, one weight to each neuron it feeds, so $b^{[l]}$ has $n_l$ entries
- input $(1.0, 0.5)$: $z^{[1]} = [0.7, -0.1, 0.2]$, $a^{[1]} = [0.7, 0, 0.2]$, $z^{[2]} = [0.6, -0.02]$, $a^{[2]} = [0.646, 0.495]$, $L = 0.560$
- ReLU neuron with $z \le 0$: outputs 0, switched off for that input. passes nothing forward, gets no gradient (slope at exactly 0 taken as 0 by convention). off for every input = dead
- each sigmoid output = a separate yes or no probability. two of them need not add to 1
- BCE: one term per output, $-\ln a$ for target 1, $-\ln(1 - a)$ for target 0, then the mean

## Test yourself
1. forward pass for $x = (0.5, 1.0)$, same weights, targets $[1, 0]$. which hidden neuron is switched off? the loss? -> $W^{[1]}x = [0.45, 0.65, -0.35]$. $z^{[1]} = [0.55, 0.45, -0.05]$. $a^{[1]} = [0.55, 0.45, 0]$: $h_3$ off this time. then (display, one line each):

$$
\begin{aligned}
z^{[2]}_1 &= 0.22 - 0.045 + 0.2 = 0.375 \\
z^{[2]}_2 &= 0.11 + 0.315 - 0.1 = 0.325 \\
a^{[2]} &= [0.593,\ 0.581] \\
L &= \tfrac{1}{2}(-\ln 0.593 - \ln 0.419) \\
&= \tfrac{1}{2}(0.523 + 0.869) = 0.696
\end{aligned}
$$

   higher than 0.560, mostly because the second output moved further from its target 0
2. 4 inputs, one hidden layer of 5, 3 outputs, vectors as columns. shapes of $W^{[1]}$, $b^{[1]}$, $W^{[2]}$, $b^{[2]}$? which entry = weight from the fifth hidden neuron to the second output? -> $5 \times 4$. 5 entries. $3 \times 5$. 3 entries. $W^{[2]}_{25}$: row 2 = neuron it goes into, column 5 = neuron it comes from
3. choose output layer and loss: (a) price of a flat. (b) is an email spam. (c) which digit, 0 to 9, a picture shows. (d) which of three tags, beach, people, night, apply to a photo, any number can apply -> (a) one output, no activation, mean squared error. (b) one sigmoid output, BCE. (c) ten outputs with softmax, categorical cross-entropy. (d) three sigmoid outputs, BCE on each, like the network here: separate yes or no questions
4. someone sees $[0.646, 0.495]$, says the network is broken because probabilities must add to 1. what is wrong with the claim? -> each output has its own sigmoid, answers its own question. each between 0 and 1, nothing makes the two add to 1. a softmax over the outputs would force it, and suits a task where exactly one class is right
5. draw the 2-3-2 network from memory with its two bias nodes. mark the line of $W^{[2]}_{21}$. write each weight matrix's shape beside its lines -> $x_1$, $x_2$ and a bias node holding 1, each joined to $h_1, h_2, h_3$. hidden neurons and a second bias node joined to $o_1, o_2$. $W^{[2]}_{21}$: line from $h_1$ to $o_2$ (row 2 = $o_2$, column 1 = $h_1$), value 0.2. first set of lines $W^{[1]}$, $3 \times 2$. second $W^{[2]}$, $2 \times 3$ (bias lines are in $b^{[1]}$ and $b^{[2]}$)
6. (from an earlier week) one sigmoid neuron outputs 0.9 for an example with label 1, and 0.9 for one with label 0. BCE of each? -> label 1: $-\ln 0.9 = 0.105$. label 0: $-\ln(1 - 0.9) = -\ln 0.1 = 2.303$. confident wrong answer costs about 22 times as much (link, binary cross-entropy)
