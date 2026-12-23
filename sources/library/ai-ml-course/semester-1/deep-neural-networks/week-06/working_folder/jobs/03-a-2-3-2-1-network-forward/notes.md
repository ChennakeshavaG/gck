# Facts for "A network with two hidden layers: the forward pass, the parameters, and predictions"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed by script.

## Links (full addresses, use each once or more)
Earlier posts:
- one sigmoid neuron trained by hand, forward pass, chain rule, update (the post before): /library/ai-ml-course/semester-1/deep-neural-networks/week-06/02-one-neuron-trained-by-hand/
- fully connected, layers, depth: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/
- the four parts of every deep learning problem: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/
- the bias as a weight on an extra input that is always 1: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/01-from-brain-cell-to-artificial-neuron/
- design matrix, one row per example: /library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/
- sigmoid, pre-activation, logistic regression as one neuron: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/
- weight matrix with one column per class and the biases in row 0, MNIST digits: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/
- softmax: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/
- mini-batches, choosing the batch size: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/
- using a trained model, argmax, threshold 0.5, generalising: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/
- matrix times a column, transpose: /library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/

Later posts, to be named as coming later:
- backward pass and update of this same network (next post): /library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/
- another small network by hand, ReLU and binary cross-entropy, same layout of $W$: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/01-a-2-3-2-network-forward-pass-and-loss/

## What problem this solves
- post before: one sigmoid neuron, all of training by hand (link)
- a real network: hidden layers between input and output, many more numbers to learn. same loop: forward pass, loss, backward pass, update
- forward pass of a bigger network = the one neuron's calculation, done for every neuron, layer after layer. each layer reads the outputs of the layer before
- here: two hidden layers, every number shown. then: how many numbers it learns, many examples at once, predictions. backward pass and update of the same network: next post (link)

## The network. Figure `net`
- `net`: the network left to right, with starting values. number on each line = that connection's weight. number in the small box above each neuron = its bias. target 0.9
- two inputs $x_1$, $x_2$: each example has two features
- hidden layer A: three neurons $a_1, a_2, a_3$. hidden layer B: two neurons $b_1, b_2$. one output neuron $o$ = the prediction
- named by its layer sizes: a **2-3-2-1 network**
- fully connected: every neuron reads every neuron of the layer before (link)
- every neuron, output included: sigmoid, $\sigma(z) = 1/(1 + e^{-z})$ (link)
- one example to learn from: $x_1 = 0.5$, $x_2 = 0.8$, target $t = 0.9$
- loss: half the squared error, $L = \tfrac{1}{2}(o - t)^2$, as for the single neuron
- learning rate $\eta = 0.5$: used only by the update, next post
- starting weights: chosen at random. training changes them. the forward pass only uses them
- the four parts (link): data = the example and its target. model = this network, its layers, weights, biases, activations. objective = the loss. learning algorithm = backpropagation with gradient descent (next post)

## The weights as matrices
- one matrix per layer. number in square brackets = the layer, not a power: $[1]$ = layer A, $[2]$ = layer B, $[3]$ = output

$$
W^{[1]} = \begin{bmatrix} 0.2 & 0.5 \\ -0.4 & 0.1 \\ 0.3 & -0.2 \end{bmatrix}, \quad b^{[1]} = \begin{bmatrix} 0.1 \\ -0.1 \\ 0.2 \end{bmatrix}
$$

$$
W^{[2]} = \begin{bmatrix} 0.3 & 0.1 & -0.5 \\ -0.2 & 0.4 & 0.2 \end{bmatrix}, \quad b^{[2]} = \begin{bmatrix} 0.05 \\ -0.05 \end{bmatrix}
$$

$$
W^{[3]} = \begin{bmatrix} 0.6 & -0.3 \end{bmatrix}, \quad b^{[3]} = 0.1
$$

- row = the neuron the weights go INTO. column = the neuron they come FROM
- entry $W^{[l]}_{kj}$, row $k$, column $j$: weight into neuron $k$ of layer $l$, from neuron $j$ of the layer before
- example: $W^{[1]}_{21} = -0.4$, on the line from $x_1$ to $a_2$. row 1 of $W^{[1]}$, $0.2$ and $0.5$ = the two weights into $a_1$
- sizes: $W^{[1]}$ is $3 \times 2$ (three neurons, two inputs). $W^{[2]}$ is $2 \times 3$. $W^{[3]}$ is $1 \times 2$
- $b^{[l]}$: column of biases, one per neuron of the layer
- two uses of the letter b, say it once: with square brackets, $b^{[2]}$ = biases of a layer. with only a small number below, $b_1$, $b_2$ = the two neurons of layer B (and their outputs)
- week 5's matrix (link) laid out the other way: one column per output neuron, biases inside as row 0. here: one row per neuron, biases kept apart. same information

## How many numbers it learns. Figure `params`
- question to the reader, before the figure: how many weights and biases does this network learn?
- `params`: each layer's parameters in the shape of its matrices. grid $W$, one row per neuron. beside it, highlighted, the column $b$, one bias per neuron. 9, 8, 3, total 20
- fully connected layer, $n_{\text{in}}$ inputs, $n_{\text{out}}$ neurons, each neuron with a bias: one weight for each pair of input and neuron, $n_{\text{out}} \times n_{\text{in}}$. plus one bias per neuron, $n_{\text{out}}$

| Layer | Weights | Biases | Total |
| --- | --- | --- | --- |
| A | $3 \times 2 = 6$ | 3 | 9 |
| B | $2 \times 3 = 6$ | 2 | 8 |
| Output | $1 \times 2 = 2$ | 1 | 3 |

- $9 + 8 + 3 = 20$. training adjusts all 20 at every update
- easy mistake: 35. how it comes about:
  - a bias can be drawn as one extra node fixed at 1, the bias being the weight on it (link)
  - with that node added to the input and to both hidden layers, the sizes look like 3, 4, 3, 1
  - counting $3 \times 4 + 4$, $4 \times 3 + 3$, $3 \times 1 + 1$ gives $16 + 15 + 4 = 35$
- wrong twice:
  - weights from a bias node already are the biases. adding one more per neuron counts each bias twice
  - a bias node takes no input. weights counted into it do not exist
- right count with bias nodes drawn: (inputs plus 1) times the real neurons: $3 \times 3 + 4 \times 2 + 3 \times 1 = 9 + 8 + 3 = 20$

## One layer is one matrix product. Figure `shapes`
(keep this heading's words, "One layer is one matrix product": another page links to it)
- each neuron: weighted sum of the outputs of the layer before, plus its bias, then the activation. a whole layer at once:

$$
\begin{aligned}
h^{[0]} &= x \\
z^{[l]} &= W^{[l]} h^{[l-1]} + b^{[l]} \\
h^{[l]} &= \sigma\big(z^{[l]}\big) \\
\hat{y} &= h^{[M]}
\end{aligned}
$$

- for $l = 1, 2, \dots, M$
- $h^{[l]}$: column of outputs of layer $l$. $h^{[0]}$ = the input itself. here $h^{[1]}$ holds $a_1, a_2, a_3$. $h^{[2]}$ holds $b_1, b_2$. $h^{[3]} = o$
- $z^{[l]}$: column of weighted sums, the pre-activation (link). sigmoid applied to each number on its own
- $M$ = number of layers with weights, here 3. input layer has none, not counted. letter $M$, since $L$ is the loss
- $n_l$ = number of neurons in layer $l$. $n_0$ = number of inputs. here $n_0 = 2$, $n_1 = 3$, $n_2 = 2$, $n_3 = 1$
- $W^{[l]}$ is $n_l \times n_{l-1}$. $b^{[l]}$ has $n_l$ entries. holds for fully connected layers with outputs written as columns
- sigmoid in every layer: this network. in general each layer may have its own activation function
- why it works: matrix times column (link): entry $k$ of $Wh$ = row $k$ of $W$ times $h$, pair by pair, added. row $k$ = the weights into neuron $k$. so entry $k$ = that neuron's weighted sum
- sizes must fit: $n_l \times n_{l-1}$ times $n_{l-1} \times 1$ gives $n_l \times 1$. one number per neuron
- `shapes`: the forward pass as a chain, top to bottom. each arrow = one layer: matrix product, biases, sigmoid. beside each box the size of its column: 2 x 1, 3 x 1, 2 x 1, 1 x 1
- as code: a loop over the layers. keeps every layer's outputs, because the backward pass needs them:

```java
// h[0] is the input
double[] h = x;
List<double[]> outputs = new ArrayList<>(List.of(h));
// layer A, layer B, output
for (Layer layer : layers) {
    double[] z = plus(times(layer.W, h), layer.b);
    // sigmoid of each number
    h = sigmoidEach(z);
    // kept for the backward pass
    outputs.add(h);
}
double yHat = h[0];
```

- `times`, `plus`, `sigmoidEach`: small helpers, not shown. matrix times column, entry by entry sum, sigmoid of each entry
- the other layout, met in some books and in most code: outputs as a row, multiplied from the left, $z = hW + b$. there $W$ has one row per neuron the weights come from, one column per neuron they go to = the transpose of $W$ here (rows and columns swapped, link). layer A: $2 \times 3$ in place of $3 \times 2$. same weights, same results. check which layout a book uses before reading its shapes

## The forward pass, worked. Figure `forward`
- question to the reader: work out $z$ and the output of $a_1$ first. weights 0.2 (from $x_1$), 0.5 (from $x_2$), bias 0.1
- $z_{a_1}$ = the weighted sum of neuron $a_1$ = first entry of $z^{[1]}$. same style for the others

$$
\begin{aligned}
z_{a_1} &= 0.2(0.5) + 0.5(0.8) + 0.1 \\
&= 0.6 \\
a_1 &= \sigma(0.6) = \frac{1}{1 + e^{-0.6}} \\
&= 0.645656
\end{aligned}
$$

- `forward`: three panels, one per layer. inputs on the left, new outputs highlighted on the right, $z$ under each. outputs of one panel = inputs of the next. all six sums and outputs together, three decimals. place it after $a_1$ is worked
- the other two of layer A, same inputs, own weights and biases:

$$
\begin{aligned}
z_{a_2} &= -0.4(0.5) + 0.1(0.8) - 0.1 \\
&= -0.22 \\
a_2 &= \sigma(-0.22) = 0.445221 \\
z_{a_3} &= 0.3(0.5) - 0.2(0.8) + 0.2 \\
&= 0.19 \\
a_3 &= \sigma(0.19) = 0.547358
\end{aligned}
$$

- the same step as one matrix product, with $x$ the column $[0.5, 0.8]$ (columns printed in a line to save space):

$$
\begin{aligned}
W^{[1]} x &= [0.5,\ -0.12,\ -0.01] \\
z^{[1]} &= W^{[1]} x + b^{[1]} \\
&= [0.6,\ -0.22,\ 0.19]
\end{aligned}
$$

- first entry: $0.2 \times 0.5 + 0.5 \times 0.8 = 0.5$, row 1 times $x$ = the working for $a_1$ without its bias
- layer B reads the three outputs of layer A. $b_1$: weights 0.3, 0.1, $-0.5$. $b_2$: weights $-0.2$, 0.4, 0.2. products to five decimals, sums from unrounded values:

$$
\begin{aligned}
z_{b_1} &= 0.3(0.645656) + 0.1(0.445221) \\
&\quad - 0.5(0.547358) + 0.05 \\
&= 0.19370 + 0.04452 \\
&\quad - 0.27368 + 0.05 \\
&= 0.014540 \\
b_1 &= \sigma(0.014540) = 0.503635 \\
z_{b_2} &= -0.12913 + 0.17809 \\
&\quad + 0.10947 - 0.05 \\
&= 0.108429 \\
b_2 &= \sigma(0.108429) = 0.527081
\end{aligned}
$$

- output reads the two outputs of layer B, weights 0.6 and $-0.3$, bias 0.1:

$$
\begin{aligned}
z_o &= 0.6(0.503635) - 0.3(0.527081) + 0.1 \\
&= 0.30218 - 0.15812 + 0.1 \\
&= 0.244057 \\
o &= \sigma(0.244057) = 0.560713
\end{aligned}
$$

- loss:

$$
\begin{aligned}
L &= \tfrac{1}{2}(0.560713 - 0.9)^2 \\
&= \tfrac{1}{2}(-0.339287)^2 \\
&= 0.057558
\end{aligned}
$$

- output below the target: training has to push it up. job of the backward pass and update
- one principle: outputs of one layer = inputs of the next
- no shortcut: every $z$ and every sigmoid has to be computed, layers in order. layer B cannot start until layer A is done. inside one layer the order does not matter, neurons do not read each other
- the saving comes in the backward pass: reuses these stored outputs, does not take each derivative from scratch (next post)
- inputs, target and every weight and bias known: the forward pass is this one calculation repeated, layer by layer

## Many examples at once. Figure `batch`
- training usually works on a group of examples at a time
- $N$ examples, $d$ features: design matrix $X$, $N \times d$, one row per example (link). bias kept apart here, so $X$ has no column of ones
- targets: matrix $Y$, $N \times K$, one row per example. $K$ = number of outputs: 1 for regression or for two classes with one sigmoid output, one per class for more classes
- mini-batch: $m$ of those rows. typical $m$: 32, 64, 128, 256, limited by the graphics card's memory
- why a batch of that size: gradient steadier than from one example, still quick to compute, and the graphics card works on all rows in parallel (link)
- letter $m$ here. week 5 wrote $B$ for the batch size. here B already names a layer
- one example was a column. in $X$ it lies on its side, as a row. so each layer's product turns round and $W$ is transposed: $(Wh)^T = h^T W^T$
- for one example, as a row: $(z^{[l]})^T = (h^{[l-1]})^T (W^{[l]})^T + (b^{[l]})^T$. for the batch, a matrix in place of each row:

$$
\begin{aligned}
H^{[0]} &= X_{\text{batch}} \\
Z^{[l]} &= H^{[l-1]} \big(W^{[l]}\big)^T \\
&\quad + \mathbf{1}_m \big(b^{[l]}\big)^T \\
H^{[l]} &= \sigma\big(Z^{[l]}\big)
\end{aligned}
$$

- $X_{\text{batch}}$: $m \times d$. $H^{[l]}$: outputs of layer $l$ for every example, one row each, $m \times n_l$. $Z^{[l]}$ same size
- sizes: $m \times n_{l-1}$ times $n_{l-1} \times n_l$ gives $m \times n_l$
- $\mathbf{1}_m$: column of $m$ ones. times the row $(b^{[l]})^T$ = $m \times n_l$ matrix, every row the same biases. every example gets the same biases
- this is the row layout $hW + b$ again, with $W^T$ in the place of $W$. week 5's $Z = XW$ (link) had this form, its $W$ stored one column per neuron. libraries store or multiply it in either layout
- example: batch of two. row 1 = the example above. row 2 = a second, made-up input $(1.0, 0.2)$

$$
X_{\text{batch}} = \begin{bmatrix} 0.5 & 0.8 \\ 1.0 & 0.2 \end{bmatrix}
$$

- `batch`: layer A for this batch. here $W$ = $W^{[1]}$. each row of $X_{\text{batch}}$ times $W^T$ = one example's sums. bias row added to every row, the highlighted row = the second copy. columns = $a_1, a_2, a_3$

$$
X_{\text{batch}} \big(W^{[1]}\big)^T = \begin{bmatrix} 0.5 & -0.12 & -0.01 \\ 0.3 & -0.38 & 0.26 \end{bmatrix}
$$

$$
Z^{[1]} = \begin{bmatrix} 0.6 & -0.22 & 0.19 \\ 0.4 & -0.48 & 0.46 \end{bmatrix}
$$

- (figure shows both matrices: no need to print them again in the text)
- row 1 = the single example worked above. row 2, first entry, $a_1$ for the second example: $0.2(1.0) + 0.5(0.2) + 0.1 = 0.4$
- nobody builds the matrix of copied biases. matrix libraries add one row to every row of a matrix directly = **broadcasting**

### What a forward pass costs
- mostly the multiplications in the matrix products. fully connected layer $l$: $n_l \times n_{l-1}$ per example. batch of $m$:

$$
O\Big(m \sum_{l=1}^{M} n_l \, n_{l-1}\Big)
$$

- $O(\dots)$: grows in proportion to
- the sum = number of weights, biases not counted. each weight is used in one multiplication per example
- here $6 + 6 + 2 = 14$ per example. digit network of the next section: 234,752 per example, about 30 million for a batch of 128 (30,048,256)

## Counting parameters in general
- fully connected layer with biases:

$$
\begin{aligned}
\text{Parameters}(l) &= n_l \, n_{l-1} + n_l \\
&= n_l \, (n_{l-1} + 1)
\end{aligned}
$$

- the $+1$ = the bias node again: each neuron has one weight per input plus one bias
- whole network:

$$
\text{Total} = \sum_{l=1}^{M} n_l \, (n_{l-1} + 1)
$$

- example: MNIST, handwritten digits 0 to 9 (link). $28 \times 28 = 784$ pixels in. hidden layers of 256 and 128. 10 outputs, one per digit, turned into probabilities by softmax (link). $784 \to 256 \to 128 \to 10$:

| Layer | Weights plus biases | Parameters |
| --- | --- | --- |
| Hidden 1 | $256 \times 784 + 256$ | 200,960 |
| Hidden 2 | $128 \times 256 + 128$ | 32,896 |
| Output | $10 \times 128 + 10$ | 1,290 |
| Total | | 235,146 |

- Indian grouping of digits: 2,35,146
- sometimes called a three-layer network: counts the layers with weights. it has two hidden layers
- about 85 percent of the parameters in the first layer: 784 inputs meet 256 neurons
- question worth asking: are all 235,146 changed at every update? yes: backward pass finds a slope for every weight and bias, update moves each by its own slope. a slope can come out zero, then that parameter stays put for that step

## Using the trained network
- prediction = the forward pass alone. input goes in as $h^{[0]}$, last layer's output = the prediction. no target, so no loss, no backward pass, no update
- reading the output depends on the task (usual choices):

| Task | Output layer | How to read it |
| --- | --- | --- |
| Regression | one neuron, no activation | the output is the predicted number |
| Binary classification | one sigmoid neuron | 0.5 or more is class 1, below is class 0 |
| Multi-class | one neuron per class, softmax | the class with the largest output (argmax) |

- argmax and the 0.5 threshold: link, week 5
- this network after one update (next post works it): 0.577 for the input $(0.5, 0.8)$, up from 0.561. read as a binary classifier: $0.577 > 0.5$, class 1
- **batch prediction**: many inputs through one forward pass. stack them as rows of $X_{\text{test}}$, use the batch formulas with $N_{\text{test}}$ rows in place of $m$. result $\hat{Y}_{\text{test}}$: one row of outputs per input
- three inputs (last two made up), weights after one update:

| Input | Output | Class |
| --- | --- | --- |
| $(0.5, 0.8)$ | 0.577 | 1 |
| $(0.1, 0.3)$ | 0.576 | 1 |
| $(0.9, 0.2)$ | 0.575 | 1 |

- outputs hardly differ. why: small starting weights and layer after layer of sigmoids flatten the differences between inputs. and the network has seen only one example
- gain of batch prediction: speed. one set of matrix products on a graphics card in place of a loop over the inputs. the predictions are the same
- test set: kept apart from the training data from the start. 1,000 examples: 200 held out before training, network trains on the other 800 in mini-batches, then the 200 go through one batch prediction
- never taken from a training batch: how the network does on an example it trained on is no evidence of how it does on new data

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $[l]$ | "layer l": the layer number, written as a superscript. 1 is layer A, 2 is layer B, 3 is the output, 0 is the input |
| $M$ | "capital M": number of layers with weights, here 3 |
| $n_l$ | "n l": number of neurons in layer $l$. $n_0$ is the number of inputs |
| $h^{[l]}$ | "h of layer l": the column of outputs of layer $l$. $h^{[0]} = x$ |
| $W^{[l]}$ | "W of layer l": the weights into layer $l$, $n_l \times n_{l-1}$ |
| $W^{[l]}_{kj}$ | "W k j": the weight into neuron $k$ from neuron $j$ of the layer before |
| $b^{[l]}$ | "b of layer l": the biases of layer $l$, $n_l$ numbers |
| $z^{[l]}$ | "z of layer l": the weighted sums, before the sigmoid |
| $a_1$, $b_1$, $o$ | "a one", "b one", "o": first neuron of layer A, first of layer B, the output neuron, and their outputs |
| $\sigma$ | "sigma": the sigmoid |
| $\hat{y}$, $t$ | "y hat", "t": the network's output (here $o$), the target |
| $L$, $\eta$ | "capital L", "eta": the loss, the learning rate |
| $N$, $d$, $K$ | "capital N", "d", "capital K": number of examples, of features, of outputs |
| $m$ | "m": number of examples in a batch |
| $X$, $Y$ | "capital X", "capital Y": inputs and targets, one row per example |
| $H^{[l]}$, $Z^{[l]}$ | "capital H", "capital Z of layer l": outputs and sums for a whole batch, one row per example |
| $W^T$ | "W transpose": rows written as columns |

## To remember
- network named by its layer sizes. 2-3-2-1: 2 inputs, hidden layers of 3 and 2 neurons, 1 output
- fully connected layer, $n_{\text{in}}$ inputs, $n_{\text{out}}$ neurons with biases: $n_{\text{out}}(n_{\text{in}} + 1)$ numbers. 2-3-2-1: 20. $784 \to 256 \to 128 \to 10$: 235,146. count each bias once
- one layer = one matrix product: $z = Wh + b$, then the activation on each number. $W$: row = neuron the weights go into, column = neuron they come from. row layout $hW + b$: the transpose
- forward pass: layer by layer, each reads the outputs of the one before. worked example: layer A 0.646, 0.445, 0.547. layer B 0.504, 0.527. output 0.561. loss 0.057558
- batch: each example a row, $H W^T$ plus the biases on every row (broadcasting)
- prediction = the forward pass alone. regression reads the number, binary compares with 0.5, multi-class takes the argmax

## Test yourself
1. parameters of a $10 \to 20 \to 5 \to 1$ network, layer by layer? then of $4 \to 8 \to 8 \to 3$, with biases, and with no biases at all? -> $20 \times 11 = 220$, $5 \times 21 = 105$, $1 \times 6 = 6$: 331. second: $8 \times 5 = 40$, $8 \times 9 = 72$, $3 \times 9 = 27$: 139. without biases $32 + 64 + 24 = 120$. difference 19 = one bias for each of the $8 + 8 + 3$ neurons
2. 2-2-1 network, sigmoid everywhere, input $(1, 2)$. into $h_1$: 0.5 from $x_1$, 0.25 from $x_2$, bias 0. into $h_2$: $-1$ from $x_1$, 0.5 from $x_2$, bias 0.5. output: weight 1 from $h_1$, $-1$ from $h_2$, bias 0. here $h_1$, $h_2$ = two hidden neurons. forward pass, and the loss $\tfrac{1}{2}(o - t)^2$ for $t = 1$? -> sums $0.5(1) + 0.25(2) = 1.0$ and $-1(1) + 0.5(2) + 0.5 = 0.5$. $h_1 = \sigma(1) = 0.7311$, $h_2 = \sigma(0.5) = 0.6225$. output sum $0.7311 - 0.6225 = 0.1086$. $o = \sigma(0.1086) = 0.5271$. loss $\tfrac{1}{2}(0.5271 - 1)^2 = 0.1118$
3. $784 \to 256 \to 128 \to 10$: shape of each weight matrix and bias in the layout used here? of each weight matrix in the row layout $hW + b$? batch of 32 images: shape of $H^{[1]}$? -> $W^{[1]}$ $256 \times 784$, $W^{[2]}$ $128 \times 256$, $W^{[3]}$ $10 \times 128$. biases 256, 128, 10 numbers. row layout: $784 \times 256$, $256 \times 128$, $128 \times 10$. $H^{[1]}$ is $32 \times 256$: one row per image, one column per neuron of the first hidden layer
4. someone counts the 2-3-2-1 network as 35 parameters: $3 \times 4 + 4$, $4 \times 3 + 3$, $3 \times 1 + 1$. say in two sentences what went wrong -> sizes 3, 4, 3 include a bias node, so weights from those nodes already are the biases, and adding 4, 3, 1 counts them again. count also has weights into the bias nodes, which take no input. right: $3 \times 3 + 4 \times 2 + 3 \times 1 = 20$
5. draw the 2-3-2-1 network from memory. beside each set of lines, the shape of its weight matrix. mark the line of $W^{[2]}_{13}$ -> four columns of 2, 3, 2, 1 nodes, every node joined to every node of the next column. $3 \times 2$, $2 \times 3$, $1 \times 2$. $W^{[2]}_{13}$: into $b_1$ from $a_3$, value $-0.5$
6. (from week 4) a binary classifier's sigmoid output is 0.48. which class? what does the sigmoid make of the weighted sum? -> class 0, 0.48 is below 0.5. sigmoid turns the weighted sum into a number between 0 and 1, read as the probability of class 1 (link)
