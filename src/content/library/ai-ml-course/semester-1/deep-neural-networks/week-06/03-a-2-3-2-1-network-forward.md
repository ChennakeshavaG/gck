---
title: "A network with two hidden layers: the forward pass, the parameters, and predictions"
date: 2026-12-06
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Every number in the forward pass of a 2-3-2-1 network, from inputs to prediction, then parameter counting, batches, and inference."
---

In the [previous post](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/02-one-neuron-trained-by-hand/) we trained a single sigmoid neuron by hand: one forward pass, one loss, one backward pass, one update. A real network has hidden layers between the input and the output, and many more numbers to learn, but the loop is the same. The forward pass of a bigger network is that single neuron's calculation done for every neuron, layer after layer, where each layer reads the outputs of the layer before it.

This post works through two hidden layers with every number shown. After the forward pass we count how many numbers the network learns, run many examples at once, and read the output as a prediction. The backward pass and update of this same network come in the [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/).

## The network

The network has two inputs $x_1$ and $x_2$: each example has two features. Between the inputs and the output sit two hidden layers. Hidden layer A has three neurons, $a_1$, $a_2$, $a_3$. Hidden layer B has two neurons, $b_1$, $b_2$. A single output neuron $o$ produces the prediction. Because the layer sizes are 2, 3, 2, 1, this is called a **2-3-2-1 network**.

The network is [fully connected](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/): every neuron reads every neuron of the layer before it. Every neuron, including the output, applies the [sigmoid](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) $\sigma(z) = 1/(1 + e^{-z})$.

```figure
net
The 2-3-2-1 network with its starting values, inputs and target. The number on each line is that connection's weight. The number in the small box above each neuron is its bias.
```

We have one example to learn from: $x_1 = 0.5$, $x_2 = 0.8$, with a target of $t = 0.9$. The loss is half the squared error, $L = \tfrac{1}{2}(o - t)^2$, the same loss used for the single neuron. The learning rate is $\eta = 0.5$, used only by the update in the next post.

The starting weights were chosen at random. Training will change them. The forward pass only uses them.

Recall the [four parts of every deep learning problem](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/): the data is the example and its target; the model is this network with its layers, weights, biases, and activations; the objective is the loss; the learning algorithm is backpropagation with gradient descent, covered in the next post.

## The weights as matrices

Each layer's weights are stored in one matrix. The superscript in square brackets is the layer number, not a power: $[1]$ means layer A, $[2]$ means layer B, $[3]$ means the output, and $[0]$ is the input.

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

Each row holds the weights going **into** one neuron. Each column holds the weights coming **from** one neuron of the layer before. The entry $W^{[l]}_{kj}$ is the weight into neuron $k$ of layer $l$, from neuron $j$ of the previous layer. For example, $W^{[1]}_{21} = -0.4$ sits on the connection from $x_1$ to $a_2$. Row 1 of $W^{[1]}$, which is $[0.2,\ 0.5]$, holds the two weights into $a_1$.

The sizes follow from the layer sizes: $W^{[1]}$ is $3 \times 2$ (three neurons, two inputs), $W^{[2]}$ is $2 \times 3$, and $W^{[3]}$ is $1 \times 2$. Each $b^{[l]}$ is a column of biases, one per neuron of the layer.

A note on the letter $b$: with a square bracket, $b^{[2]}$ means the biases of layer B. With only a subscript, $b_1$ and $b_2$ name the two neurons of layer B (and their output values).

In an [earlier post](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/) the weight matrix was laid out the other way: one column per output neuron, with biases tucked into row 0. Here each row belongs to one neuron, and biases are kept apart. The information is the same.

## How many numbers it learns

Before looking at the figure, try to answer: how many weights and biases does this network learn?

```figure
params
Each layer's parameters shown as grids. The weight grid has one row per neuron. The highlighted column beside it holds the biases. Totals: 9, 8, 3, summing to 20.
```

A fully connected layer with $n_{\text{in}}$ inputs and $n_{\text{out}}$ neurons has one weight for every pair of input and neuron, giving $n_{\text{out}} \times n_{\text{in}}$ weights. Each neuron also has one bias. The count per layer:

| Layer | Weights plus biases |
| --- | --- |
| A | $3 \times 2 + 3 = 6 + 3 = 9$ |
| B | $2 \times 3 + 2 = 6 + 2 = 8$ |
| Output | $1 \times 2 + 1 = 2 + 1 = 3$ |

That is $9 + 8 + 3 = 20$ parameters. Training adjusts all 20 at every update.

### An easy mistake: 35

A [bias can be drawn](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/01-from-brain-cell-to-artificial-neuron/) as one extra node fixed at 1, where the bias is the weight on the connection from that node. If you add such a node to the input and to both hidden layers, the sizes look like 3, 4, 3, 1. Counting $3 \times 4 + 4$, $4 \times 3 + 3$, $3 \times 1 + 1$ gives $16 + 15 + 4 = 35$.

This is wrong twice. First, the weights from a bias node already are the biases, so adding another bias per neuron counts each bias twice. Second, a bias node takes no input, so weights counted into it do not exist.

The right count with bias nodes drawn multiplies each layer's inputs plus 1 (the bias node) by only the real neurons:

$$
\begin{aligned}
&3 \times 3 + 4 \times 2 + 3 \times 1 \\
&= 9 + 8 + 3 = 20
\end{aligned}
$$

## One layer is one matrix product

Each neuron computes a weighted sum of the outputs of the layer before, adds its bias, then applies the activation function. Written for a whole layer at once:

$$
\begin{aligned}
h^{[0]} &= x \\
z^{[l]} &= W^{[l]} h^{[l-1]}
  + b^{[l]} \\
h^{[l]} &= \sigma\!\big(z^{[l]}\big) \\
\hat{y} &= h^{[M]}
\end{aligned}
$$

for $l = 1, 2, \dots, M$.

Here $h^{[l]}$ is the column of outputs of layer $l$. The input itself is $h^{[0]}$. In our network, $h^{[1]}$ holds $a_1, a_2, a_3$; $h^{[2]}$ holds $b_1, b_2$; and $h^{[3]} = o$. The vector $z^{[l]}$ is the column of weighted sums, the [pre-activation](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/), and the sigmoid is applied to each entry on its own.

$M$ is the number of layers that have weights, here 3. The input layer has no weights and is not counted. The letter $M$ is used instead of $L$ because $L$ is the loss. Each layer has $n_l$ neurons, with $n_0$ equal to the number of inputs. In this network $n_0 = 2$, $n_1 = 3$, $n_2 = 2$, $n_3 = 1$.

The weight matrix $W^{[l]}$ is $n_l \times n_{l-1}$, and $b^{[l]}$ has $n_l$ entries. This holds for fully connected layers whose outputs are written as columns.

Every layer in this network uses the sigmoid, but in general each layer may have its own activation function.

Why does the matrix product give the right answer? [Multiplying a matrix by a column](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/): entry $k$ of $Wh$ equals row $k$ of $W$ multiplied element by element with $h$, then summed. Row $k$ holds the weights into neuron $k$, so entry $k$ is that neuron's weighted sum. The sizes confirm it: $n_l \times n_{l-1}$ times $n_{l-1} \times 1$ gives $n_l \times 1$, one number per neuron.

```figure
shapes
The forward pass as a chain of boxes, top to bottom. Each arrow is one layer's operation: matrix product, biases, sigmoid. The size of each output column is shown beside the box.
```

In code, the forward pass is a loop over the layers. It keeps every layer's outputs because the backward pass will need them:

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

The helpers `times`, `plus`, and `sigmoidEach` do the matrix-times-column product, element-by-element addition, and sigmoid of each entry.

### A note on the other layout

Some books and most code store outputs as a row and multiply from the left: $z = hW + b$. In that layout, $W$ has one row per neuron the weights come from and one column per neuron they go to, which is the [transpose](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) of the $W$ used here (rows and columns swapped). Layer A's weight matrix would be $2 \times 3$ instead of $3 \times 2$. The weights and results are the same. Check which layout a book uses before reading its shapes.

## The forward pass, worked

Try the first neuron yourself before reading on. Neuron $a_1$ has weights 0.2 (from $x_1$) and 0.5 (from $x_2$), with bias 0.1. What are its weighted sum $z_{a_1}$ and its output?

$$
\begin{aligned}
z_{a_1} &= 0.2(0.5) + 0.5(0.8)
  + 0.1 \\
&= 0.6 \\
a_1 &= \sigma(0.6)
  = \frac{1}{1 + e^{-0.6}} \\
&= 0.645656
\end{aligned}
$$

The notation $z_{a_1}$ means the weighted sum of neuron $a_1$, which is the first entry of $z^{[1]}$. The same style applies to the other neurons.

```figure
forward
The forward pass in three panels, one per layer. The inputs appear on the left, new outputs highlighted on the right, with the weighted sum z under each output. Each panel's outputs become the next panel's inputs. Values are rounded to three decimals.
```

The other two neurons of layer A use the same inputs but their own weights and biases:

$$
\begin{aligned}
z_{a_2} &= -0.4(0.5) + 0.1(0.8)
  - 0.1 \\
&= -0.22 \\
a_2 &= \sigma(-0.22)
  = 0.445221
\end{aligned}
$$

$$
\begin{aligned}
z_{a_3} &= 0.3(0.5) - 0.2(0.8)
  + 0.2 \\
&= 0.19 \\
a_3 &= \sigma(0.19)
  = 0.547358
\end{aligned}
$$

As a single matrix product, with $x$ as the column $[0.5,\ 0.8]$:

$$
\begin{aligned}
W^{[1]} x &=
  [0.5,\ -0.12,\ -0.01] \\
z^{[1]} &= W^{[1]} x + b^{[1]} \\
&= [0.6,\ -0.22,\ 0.19]
\end{aligned}
$$

The first entry, 0.5, comes from $0.2 \times 0.5 + 0.5 \times 0.8$: row 1 of $W^{[1]}$ times $x$, which is the working for $a_1$ without its bias.

### Layer B

Layer B reads the three outputs of layer A. Neuron $b_1$ has weights 0.3, 0.1, $-0.5$ and bias 0.05. Neuron $b_2$ has weights $-0.2$, 0.4, 0.2 and bias $-0.05$. Intermediate products are shown to five decimals; sums use unrounded values:

$$
\begin{aligned}
z_{b_1} &= 0.3(0.645656) \\
&\quad + 0.1(0.445221) \\
&\quad - 0.5(0.547358) + 0.05 \\
&= 0.19370 + 0.04452 \\
&\quad - 0.27368 + 0.05 \\
&= 0.014540 \\
b_1 &= \sigma(0.014540)
  = 0.503635
\end{aligned}
$$

$$
\begin{aligned}
z_{b_2} &= -0.12913 + 0.17809 \\
&\quad + 0.10947 - 0.05 \\
&= 0.108429 \\
b_2 &= \sigma(0.108429)
  = 0.527081
\end{aligned}
$$

### The output

The output neuron reads the two outputs of layer B, with weights 0.6 and $-0.3$ and bias 0.1:

$$
\begin{aligned}
z_o &= 0.6(0.503635) \\
&\quad - 0.3(0.527081) + 0.1 \\
&= 0.30218 - 0.15812
  + 0.1 \\
&= 0.244057 \\
o &= \sigma(0.244057)
  = 0.560713
\end{aligned}
$$

### The loss

$$
\begin{aligned}
L &= \tfrac{1}{2}(0.560713 - 0.9)^2 \\
&= \tfrac{1}{2}(-0.339287)^2 \\
&= 0.057558
\end{aligned}
$$

The output, 0.561, is well below the target of 0.9. Training has to push it up. That is the job of the backward pass and update, covered in the [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/).

### What to notice

One principle runs through the entire calculation: the outputs of one layer are the inputs to the next. There is no shortcut. Every weighted sum and every sigmoid must be computed, in layer order. Layer B cannot start until layer A is finished. Within one layer the order does not matter, because neurons in the same layer do not read each other.

The saving comes in the backward pass. It reuses these stored outputs rather than taking each derivative from scratch.

The inputs, the target, and every weight and bias are known. The forward pass is this one calculation repeated, layer by layer.

## Many examples at once

Training usually works on a group of examples at a time. With $N$ examples and $d$ features, the inputs form a [design matrix](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/) $X$ of size $N \times d$, one row per example. Because biases are kept apart here, $X$ has no column of ones. The targets form a matrix $Y$ of size $N \times K$, one row per example, where $K$ is the number of outputs: 1 for regression or for two classes with one sigmoid output, and one per class for more classes.

A [mini-batch](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/) picks $m$ of those rows. Typical values of $m$ are 32, 64, 128, or 256, limited by the graphics card's memory. A batch of that size makes the gradient steadier than it would be from one example, while remaining quick to compute, and the graphics card can process all rows in parallel. (Week 5 wrote the batch size as $B$. The letter $m$ is used here because B already names a layer.)

One example was a column, $h$. In the design matrix it lies on its side, as a row. So each layer's product turns around and $W$ is transposed: $(Wh)^T = h^T W^T$. For one example written as a row, the layer equation becomes

$$
\begin{aligned}
\big(z^{[l]}\big)^T &= \big(h^{[l-1]}\big)^T \big(W^{[l]}\big)^T \\
&\quad + \big(b^{[l]}\big)^T
\end{aligned}
$$

For a whole batch, a matrix replaces each row:

$$
\begin{aligned}
H^{[0]} &= X_{\text{batch}} \\
Z^{[l]} &= H^{[l-1]}
  \big(W^{[l]}\big)^T \\
&\quad + \mathbf{1}_m
  \big(b^{[l]}\big)^T \\
H^{[l]} &= \sigma\!\big(Z^{[l]}\big)
\end{aligned}
$$

Here $X_{\text{batch}}$ is $m \times d$. $H^{[l]}$ holds the outputs of layer $l$ for every example, one row each, so it is $m \times n_l$. $Z^{[l]}$ is the same size. The sizes of the product check out: $m \times n_{l-1}$ times $n_{l-1} \times n_l$ gives $m \times n_l$.

The column $\mathbf{1}_m$ has $m$ ones. Multiplied by the row $(b^{[l]})^T$, it produces an $m \times n_l$ matrix where every row is the same set of biases, because every example gets the same biases.

This is the row layout $hW + b$ again, with $W^T$ in place of $W$. The [earlier post on many classes](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/) used $Z = XW$, where $W$ stored one column per neuron. Libraries store or multiply it in either layout.

### Worked example: a batch of two

Take the example from above as row 1 and a second, made-up input $(1.0, 0.2)$ as row 2:

$$
X_{\text{batch}} = \begin{bmatrix}
0.5 & 0.8 \\ 1.0 & 0.2
\end{bmatrix}
$$

```figure
batch
Layer A for the batch of two examples. Each row of the input matrix times the transpose of the weight matrix gives one example's weighted sums. The bias row is added to every row; the highlighted second copy shows that every example gets the same biases.
```

$$
\begin{aligned}
X_{\text{batch}}
  &\big(W^{[1]}\big)^T \\
&= \begin{bmatrix}
0.5 & -0.12 & -0.01 \\
0.3 & -0.38 & 0.26
\end{bmatrix}
\end{aligned}
$$

$$
Z^{[1]} = \begin{bmatrix}
0.6 & -0.22 & 0.19 \\
0.4 & -0.48 & 0.46
\end{bmatrix}
$$

Row 1 matches the single-example calculation from earlier. Row 2, first entry, is neuron $a_1$ for the second example: $0.2(1.0) + 0.5(0.2) + 0.1 = 0.4$.

In practice, nobody builds the matrix of copied biases. Matrix libraries add one row to every row of a matrix directly. This is called **broadcasting**.

### What a forward pass costs

The cost is dominated by the multiplications in the matrix products. A fully connected layer $l$ requires $n_l \times n_{l-1}$ multiplications per example. For a batch of $m$ examples across $M$ layers:

$$
O\Big(m \sum_{l=1}^{M}
  n_l \, n_{l-1}\Big)
$$

The $O(\dots)$ notation means "grows in proportion to." The sum equals the total number of weights (biases not counted), because each weight is used in one multiplication per example. For this network that is $6 + 6 + 2 = 14$ per example. For the digit network of the next section it is 234,752 per example, or about 30 million for a batch of 128.

## Counting parameters in general

A fully connected layer $l$ with $n_{l-1}$ inputs, $n_l$ neurons, and one bias per neuron has:

$$
\begin{aligned}
\text{Params}(l)
  &= n_l \, n_{l-1} + n_l \\
  &= n_l \, (n_{l-1} + 1)
\end{aligned}
$$

The $+ 1$ corresponds to the bias node: each neuron has one weight per input plus one bias. For the whole network:

$$
\text{Total} = \sum_{l=1}^{M}
  n_l \, (n_{l-1} + 1)
$$

As an example, consider an [MNIST digit](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/) classifier. Each image is $28 \times 28 = 784$ pixels. The network has hidden layers of 256 and 128 neurons, then 10 outputs (one per digit, turned into probabilities by [softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/)). The architecture is $784 \to 256 \to 128 \to 10$:

| Layer | Weights plus biases |
| --- | --- |
| Hidden 1 | $256 \times 784 + 256$ = 200,960 |
| Hidden 2 | $128 \times 256 + 128$ = 32,896 |
| Output | $10 \times 128 + 10$ = 1,290 |
| **Total** | **235,146** |

About 85 percent of the parameters sit in the first layer, where 784 inputs meet 256 neurons. In the Indian way of grouping digits, the total is written 2,35,146.

This is sometimes called a three-layer network, counting the layers that have weights. It has two hidden layers.

A question worth asking: are all 235,146 parameters changed at every update? Yes. The backward pass finds a slope for every weight and bias, and the update moves each one by its own slope. A slope can come out to zero, in which case that parameter stays put for that step.

## Using the trained network

A prediction is the forward pass alone. The input goes in as $h^{[0]}$, and the last layer's output is the prediction. There is no target, so there is no loss, no backward pass, and no update.

How you read the output depends on the task. The [usual choices](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/):

| Task | Output layer, and how to read it |
| --- | --- |
| Regression | one neuron, no activation: the number itself |
| Binary | one sigmoid neuron: class 1 if 0.5 or more |
| Multi-class | one neuron per class, softmax: argmax |

For regression, there is one output neuron with no activation function, and its output is the predicted number. For binary classification, one sigmoid neuron's output is compared with the threshold 0.5: 0.5 or more is class 1, below is class 0. For multi-class classification, there is one neuron per class, and the class with the largest output (argmax) is chosen.

After one update (the [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/) works it out), this network gives 0.577 for the input $(0.5, 0.8)$, up from 0.561. Read as a binary classifier: $0.577 > 0.5$, so class 1.

### Batch prediction

Many inputs can go through one forward pass at once. Stack them as rows of $X_{\text{test}}$ and use the batch formulas with $N_{\text{test}}$ rows in place of $m$. The result $\hat{Y}_{\text{test}}$ has one row of outputs per input.

Three inputs (the last two made up), using the weights after one update:

| Input | Output | Class |
| --- | --- | --- |
| $(0.5, 0.8)$ | 0.577 | 1 |
| $(0.1, 0.3)$ | 0.576 | 1 |
| $(0.9, 0.2)$ | 0.575 | 1 |

The outputs hardly differ. Small starting weights combined with layer after layer of sigmoids flatten the differences between inputs. The network has also seen only one example so far.

The gain from batch prediction is speed: one set of matrix products on a graphics card, in place of a loop over inputs. The predictions are the same either way.

### The test set

The test set is kept apart from the training data from the start. If you have 1,000 examples, you might hold out 200 before training. The network trains on the other 800 in mini-batches. Afterward, the 200 held-out examples go through one batch prediction. These are never taken from a training batch: how the network performs on examples it trained on is no evidence of how it will do on new data.

A [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/01-a-2-3-2-network-forward-pass-and-loss/) works through another small network by hand, using ReLU and binary cross-entropy, with the same layout of $W$.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $[l]$ | "layer l": the layer number as a superscript. 0 is the input, 1 is layer A, 2 is layer B, 3 is the output |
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

## What to remember

- A network is named by its layer sizes. 2-3-2-1 means 2 inputs, hidden layers of 3 and 2 neurons, 1 output.
- Fully connected layer with $n_{\text{in}}$ inputs, $n_{\text{out}}$ neurons and biases: $n_{\text{out}}(n_{\text{in}} + 1)$ parameters. The 2-3-2-1 network has 20. The $784 \to 256 \to 128 \to 10$ network has 235,146. Count each bias once.
- One layer is one matrix product: $z = Wh + b$, then the activation on each entry. In $W$, row = neuron the weights go into, column = neuron they come from. The row layout $hW + b$ uses the transpose.
- The forward pass runs layer by layer, each reading the outputs of the one before. Worked example: layer A gives 0.646, 0.445, 0.547; layer B gives 0.504, 0.527; the output is 0.561; the loss is 0.057558.
- For a batch, each example is a row: $Z = H W^T$ plus the biases on every row (broadcasting).
- Prediction is the forward pass alone. Regression reads the number, binary classification compares with 0.5, multi-class takes the argmax.

## Test yourself

1. Count the parameters of a $10 \to 20 \to 5 \to 1$ network, layer by layer. Then count a $4 \to 8 \to 8 \to 3$ network with biases, and again with no biases at all.

2. A 2-2-1 network with sigmoid everywhere and input $(1, 2)$. Into $h_1$: weight 0.5 from $x_1$, 0.25 from $x_2$, bias 0. Into $h_2$: weight $-1$ from $x_1$, 0.5 from $x_2$, bias 0.5. Output neuron: weight 1 from $h_1$, $-1$ from $h_2$, bias 0. Here $h_1$ and $h_2$ are the two hidden neurons. Run the forward pass and find the loss $\tfrac{1}{2}(o - t)^2$ for $t = 1$.

3. For the $784 \to 256 \to 128 \to 10$ network: what is the shape of each weight matrix and bias vector in the layout used in this post? What about the row layout $hW + b$? For a batch of 32 images, what is the shape of $H^{[1]}$?

4. Someone counts the 2-3-2-1 network as 35 parameters: $3 \times 4 + 4$, $4 \times 3 + 3$, $3 \times 1 + 1$. Explain in two sentences what went wrong.

5. Draw the 2-3-2-1 network from memory. Beside each set of connections, write the shape of its weight matrix. Mark the connection that corresponds to $W^{[2]}_{13}$.

6. (From week 4.) A binary classifier's sigmoid output is 0.48. Which class does it predict? What does the [sigmoid](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) do to the weighted sum?

> **Answers.**
>
> 1. $20 \times 11 = 220$, $5 \times 21 = 105$, $1 \times 6 = 6$: total 331. For $4 \to 8 \to 8 \to 3$ with biases: $8 \times 5 = 40$, $8 \times 9 = 72$, $3 \times 9 = 27$: total 139. Without biases: $32 + 64 + 24 = 120$. The difference is 19, one bias for each of the $8 + 8 + 3$ neurons.
>
> 2. Weighted sums: $0.5(1) + 0.25(2) = 1.0$ and $-1(1) + 0.5(2) + 0.5 = 0.5$. Outputs: $h_1 = \sigma(1) = 0.7311$, $h_2 = \sigma(0.5) = 0.6225$. Output sum: $0.7311 - 0.6225 = 0.1086$. $o = \sigma(0.1086) = 0.5271$. Loss: $\tfrac{1}{2}(0.5271 - 1)^2 = 0.1118$.
>
> 3. Column layout: $W^{[1]}$ is $256 \times 784$, $W^{[2]}$ is $128 \times 256$, $W^{[3]}$ is $10 \times 128$. Biases: 256, 128, 10 entries. Row layout: $784 \times 256$, $256 \times 128$, $128 \times 10$. $H^{[1]}$ is $32 \times 256$: one row per image, one column per neuron of the first hidden layer.
>
> 4. The sizes 3, 4, 3 include a bias node in each layer, so the weights from those bias nodes already are the biases, and adding 4, 3, 1 extra counts each bias twice. The count also includes weights going into the bias nodes, which take no input. The correct count: $3 \times 3 + 4 \times 2 + 3 \times 1 = 20$.
>
> 5. Four columns of 2, 3, 2, 1 nodes, every node connected to every node of the next column. Weight matrix shapes: $3 \times 2$, $2 \times 3$, $1 \times 2$. The entry $W^{[2]}_{13}$ is the connection into $b_1$ from $a_3$, with the value $-0.5$.
>
> 6. Class 0, because 0.48 is below 0.5. The sigmoid turns the weighted sum into a number between 0 and 1, read as the probability of class 1.

## Figures

```html figure=net
<svg viewBox="0 0 300 252" role="img" aria-label="The 2-3-2-1 network drawn left to right. Inputs x1 = 0.5 and x2 = 0.8. Layer A has neurons a1, a2, a3 with biases 0.1, -0.1, 0.2. Weights from x1 to a1, a2, a3: 0.2, -0.4, 0.3; from x2: 0.5, 0.1, -0.2. Layer B has neurons b1, b2 with biases 0.05 and -0.05. Weights from a1 to b1, b2: 0.3, -0.2; from a2: 0.1, 0.4; from a3: -0.5, 0.2. The output neuron o has bias 0.1 and weights 0.6 from b1 and -0.3 from b2. The target is 0.9. The hidden layers are highlighted.">
  <style>.net-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .net-hid { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .net-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .net-back { fill: var(--bg); } .net-tag { fill: var(--bg); stroke: var(--muted); }</style>
  <defs><marker id="net-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="44" y="16" text-anchor="middle">input</text>
  <text class="fig-text" x="116" y="16" text-anchor="middle">layer A</text>
  <text class="fig-text" x="204" y="16" text-anchor="middle">layer B</text>
  <text class="fig-text" x="272" y="16" text-anchor="middle">output</text>
  <path class="net-wire" d="M54.6 77.1 L105.4 62.9 M53.0 86.3 L107.0 123.7 M49.7 89.4 L110.3 190.6 M49.7 170.6 L110.3 69.4 M53.0 173.7 L107.0 136.3 M54.6 182.9 L105.4 197.1 M126.2 64.1 L193.8 90.9 M123.1 68.4 L196.9 156.6 M126.2 125.9 L193.8 99.1 M126.2 134.1 L193.8 160.9 M123.1 191.6 L196.9 103.4 M126.2 195.9 L193.8 169.1 M213.8 100.0 L262.2 125.0 M213.8 160.0 L262.2 135.0"/>
  <circle class="net-node" cx="44" cy="80" r="11"/>
  <circle class="net-node" cx="44" cy="180" r="11"/>
  <circle class="net-node" cx="272" cy="130" r="11"/>
  <circle class="net-hid" cx="116" cy="60" r="11"/>
  <circle class="net-hid" cx="116" cy="130" r="11"/>
  <circle class="net-hid" cx="116" cy="200" r="11"/>
  <circle class="net-hid" cx="204" cy="95" r="11"/>
  <circle class="net-hid" cx="204" cy="165" r="11"/>
  <rect class="net-back" x="58.0" y="65.8" width="23.8" height="15"/>
  <rect class="net-back" x="54.7" y="91.0" width="30.4" height="15"/>
  <rect class="net-back" x="58.0" y="116.2" width="23.8" height="15"/>
  <rect class="net-back" x="58.0" y="129.8" width="23.8" height="15"/>
  <rect class="net-back" x="58.0" y="155.0" width="23.8" height="15"/>
  <rect class="net-back" x="59.0" y="181.4" width="30.4" height="15"/>
  <rect class="net-back" x="135.8" y="65.6" width="23.8" height="15"/>
  <rect class="net-back" x="127.5" y="84.8" width="30.4" height="15"/>
  <rect class="net-back" x="135.8" y="110.4" width="23.8" height="15"/>
  <rect class="net-back" x="135.8" y="135.6" width="23.8" height="15"/>
  <rect class="net-back" x="132.5" y="155.2" width="30.4" height="15"/>
  <rect class="net-back" x="135.8" y="180.4" width="23.8" height="15"/>
  <rect class="net-back" x="229.5" y="107.2" width="23.8" height="15"/>
  <rect class="net-back" x="229.8" y="136.9" width="30.4" height="15"/>
  <rect class="net-tag" x="102.6" y="32.0" width="27.8" height="15" rx="3"/>
  <rect class="net-tag" x="99.3" y="102.0" width="34.4" height="15" rx="3"/>
  <rect class="net-tag" x="102.6" y="172.0" width="27.8" height="15" rx="3"/>
  <rect class="net-tag" x="187.3" y="67.0" width="34.4" height="15" rx="3"/>
  <rect class="net-tag" x="184.0" y="137.0" width="41.0" height="15" rx="3"/>
  <rect class="net-tag" x="258.6" y="102.0" width="27.8" height="15" rx="3"/>
  <text class="fig-note" x="69.9" y="76.8" text-anchor="middle">0.2</text>
  <text class="fig-note" x="69.9" y="102.0" text-anchor="middle">−0.4</text>
  <text class="fig-note" x="69.9" y="127.2" text-anchor="middle">0.3</text>
  <text class="fig-note" x="69.9" y="140.8" text-anchor="middle">0.5</text>
  <text class="fig-note" x="69.9" y="166.0" text-anchor="middle">0.1</text>
  <text class="fig-note" x="74.2" y="192.4" text-anchor="middle">−0.2</text>
  <text class="fig-note" x="147.7" y="76.6" text-anchor="middle">0.3</text>
  <text class="fig-note" x="142.7" y="95.8" text-anchor="middle">−0.2</text>
  <text class="fig-note" x="147.7" y="121.4" text-anchor="middle">0.1</text>
  <text class="fig-note" x="147.7" y="146.6" text-anchor="middle">0.4</text>
  <text class="fig-note" x="147.7" y="166.2" text-anchor="middle">−0.5</text>
  <text class="fig-note" x="147.7" y="191.4" text-anchor="middle">0.2</text>
  <text class="fig-note" x="241.4" y="118.2" text-anchor="middle">0.6</text>
  <text class="fig-note" x="245.0" y="147.9" text-anchor="middle">−0.3</text>
  <text class="fig-note" x="116.0" y="43.0" text-anchor="middle">0.1</text>
  <text class="fig-note" x="116.0" y="113.0" text-anchor="middle">−0.1</text>
  <text class="fig-note" x="116.0" y="183.0" text-anchor="middle">0.2</text>
  <text class="fig-note" x="204.0" y="78.0" text-anchor="middle">0.05</text>
  <text class="fig-note" x="204.0" y="148.0" text-anchor="middle">−0.05</text>
  <text class="fig-note" x="272.0" y="113.0" text-anchor="middle">0.1</text>
  <text class="fig-note" x="43" y="84" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="43" y="184" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="115" y="64" text-anchor="middle">a<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="115" y="134" text-anchor="middle">a<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="115" y="204" text-anchor="middle">a<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="203" y="99" text-anchor="middle">b<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="203" y="169" text-anchor="middle">b<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="272" y="134" text-anchor="middle">o</text>
  <text class="fig-note" x="28" y="84" text-anchor="end">0.5</text>
  <text class="fig-note" x="28" y="184" text-anchor="end">0.8</text>
  <text class="fig-note" x="272" y="163" text-anchor="middle">target</text>
  <text class="fig-text" x="272" y="177" text-anchor="middle">0.9</text>
  <path class="fig-line" d="M44 228 H272" marker-end="url(#net-arrow)"/>
  <text class="fig-note" x="158" y="246" text-anchor="middle">forward</text>
</svg>
```

```html figure=params
<svg viewBox="0 0 300 146" role="img" aria-label="The parameters of the 2-3-2-1 network as three blocks, one row per neuron. Layer A: a grid of 3 rows and 2 columns of weights and a column of 3 biases, 9 in all. Layer B: 2 rows and 3 columns of weights and a column of 2 biases, 8 in all. Output: 1 row of 2 weights and 1 bias, 3 in all. Total 20.">
  <style>.params-w { fill: var(--surface); stroke: var(--muted); } .params-b { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); }</style>
  <text class="fig-text" x="46" y="18" text-anchor="middle">layer A</text>
  <text class="fig-note" x="32" y="37" text-anchor="middle">W</text>
  <text class="fig-note" x="70" y="37" text-anchor="middle">b</text>
  <g data-count="9">
    <rect class="params-w" data-item x="12.5" y="44.5" width="20" height="16"/>
    <rect class="params-w" data-item x="32.5" y="44.5" width="20" height="16"/>
    <rect class="params-b" data-item x="60.5" y="44.5" width="20" height="16"/>
    <rect class="params-w" data-item x="12.5" y="60.5" width="20" height="16"/>
    <rect class="params-w" data-item x="32.5" y="60.5" width="20" height="16"/>
    <rect class="params-b" data-item x="60.5" y="60.5" width="20" height="16"/>
    <rect class="params-w" data-item x="12.5" y="76.5" width="20" height="16"/>
    <rect class="params-w" data-item x="32.5" y="76.5" width="20" height="16"/>
    <rect class="params-b" data-item x="60.5" y="76.5" width="20" height="16"/>
  </g>
  <text class="fig-note" x="46" y="110" text-anchor="middle">6 + 3 = 9</text>
  <text class="fig-text" x="150" y="18" text-anchor="middle">layer B</text>
  <text class="fig-note" x="136" y="37" text-anchor="middle">W</text>
  <text class="fig-note" x="184" y="37" text-anchor="middle">b</text>
  <g data-count="8">
    <rect class="params-w" data-item x="106.5" y="44.5" width="20" height="16"/>
    <rect class="params-w" data-item x="126.5" y="44.5" width="20" height="16"/>
    <rect class="params-w" data-item x="146.5" y="44.5" width="20" height="16"/>
    <rect class="params-b" data-item x="174.5" y="44.5" width="20" height="16"/>
    <rect class="params-w" data-item x="106.5" y="60.5" width="20" height="16"/>
    <rect class="params-w" data-item x="126.5" y="60.5" width="20" height="16"/>
    <rect class="params-w" data-item x="146.5" y="60.5" width="20" height="16"/>
    <rect class="params-b" data-item x="174.5" y="60.5" width="20" height="16"/>
  </g>
  <text class="fig-note" x="150" y="110" text-anchor="middle">6 + 2 = 8</text>
  <text class="fig-text" x="254" y="18" text-anchor="middle">output</text>
  <text class="fig-note" x="240" y="37" text-anchor="middle">W</text>
  <text class="fig-note" x="278" y="37" text-anchor="middle">b</text>
  <g data-count="3">
    <rect class="params-w" data-item x="220.5" y="44.5" width="20" height="16"/>
    <rect class="params-w" data-item x="240.5" y="44.5" width="20" height="16"/>
    <rect class="params-b" data-item x="268.5" y="44.5" width="20" height="16"/>
  </g>
  <text class="fig-note" x="254" y="110" text-anchor="middle">2 + 1 = 3</text>
  <text class="fig-text" x="150" y="136" text-anchor="middle">total 20</text>
</svg>
```

```html figure=shapes
<svg viewBox="0 0 300 228" role="img" aria-label="The forward pass as a chain of four boxes, top to bottom: the input x, a column of 2 by 1; h[1], layer A, 3 by 1; h[2], layer B, 2 by 1; y-hat, the output, 1 by 1. Each arrow is one layer: W[1] of shape 3 by 2 and 3 biases, then W[2] of 2 by 3 and 2 biases, then W[3] of 1 by 2 and 1 bias, each followed by the sigmoid.">
  <defs><marker id="shapes-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="shapes-b0" x="16.5" y="8.5" width="104" height="26" rx="4"/>
  <text class="fig-note" x="68.0" y="25" text-anchor="middle">x = h<tspan dy="-4">[0]</tspan><tspan dy="4"></tspan></text>
  <text class="fig-text" x="134" y="25">2 x 1</text>
  <path class="fig-line" d="M68.0 34.5 V70.5" marker-end="url(#shapes-arrow)" data-to="shapes-b1"/>
  <text class="fig-note" x="78.0" y="56.5">W<tspan dy="-4">[1]</tspan><tspan dy="4"></tspan> 3 x 2, 3 biases, sigmoid</text>
  <rect class="fig-box" id="shapes-b1" x="16.5" y="70.5" width="104" height="26" rx="4"/>
  <text class="fig-note" x="68.0" y="87" text-anchor="middle">h<tspan dy="-4">[1]</tspan><tspan dy="4"></tspan></text>
  <text class="fig-text" x="134" y="87">3 x 1</text>
  <path class="fig-line" d="M68.0 96.5 V132.5" marker-end="url(#shapes-arrow)" data-to="shapes-b2"/>
  <text class="fig-note" x="78.0" y="118.5">W<tspan dy="-4">[2]</tspan><tspan dy="4"></tspan> 2 x 3, 2 biases, sigmoid</text>
  <rect class="fig-box" id="shapes-b2" x="16.5" y="132.5" width="104" height="26" rx="4"/>
  <text class="fig-note" x="68.0" y="149" text-anchor="middle">h<tspan dy="-4">[2]</tspan><tspan dy="4"></tspan></text>
  <text class="fig-text" x="134" y="149">2 x 1</text>
  <path class="fig-line" d="M68.0 158.5 V194.5" marker-end="url(#shapes-arrow)" data-to="shapes-b3"/>
  <text class="fig-note" x="78.0" y="180.5">W<tspan dy="-4">[3]</tspan><tspan dy="4"></tspan> 1 x 2, 1 bias, sigmoid</text>
  <rect class="fig-box fig-focus" id="shapes-b3" x="16.5" y="194.5" width="104" height="26" rx="4"/>
  <text class="fig-note" x="68.0" y="211" text-anchor="middle">ŷ = h<tspan dy="-4">[3]</tspan><tspan dy="4"></tspan></text>
  <text class="fig-text" x="134" y="211">1 x 1</text>
</svg>
```

```html figure=forward
<svg viewBox="0 0 300 404" role="img" aria-label="The forward pass in three panels. Panel 1: inputs 0.5 and 0.8 give layer A z values 0.600, -0.220, 0.190 and outputs 0.646, 0.445, 0.547. Panel 2: those three outputs are the inputs of layer B, whose z values are 0.015 and 0.108 and outputs 0.504 and 0.527. Panel 3: those two are the inputs of the output neuron, z 0.244, output 0.561, against a target of 0.9.">
  <style>.forward-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .forward-new { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .forward-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; }</style>
  <text class="fig-text" x="8" y="20">1  layer A</text>
  <path class="forward-wire" d="M106.8 61.8 L185.2 46.2 M106.8 66.2 L185.2 81.8 M105.4 69.7 L186.6 118.3 M105.4 98.3 L186.6 49.7 M106.8 101.8 L185.2 86.2 M106.8 106.2 L185.2 121.8"/>
  <circle class="forward-node" cx="96" cy="64" r="11"/>
  <text class="fig-note" x="95" y="68" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="79" y="68" text-anchor="end">0.5</text>
  <circle class="forward-node" cx="96" cy="104" r="11"/>
  <text class="fig-note" x="95" y="108" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="79" y="108" text-anchor="end">0.8</text>
  <circle class="forward-new" cx="196" cy="44" r="11"/>
  <text class="fig-text" x="195" y="48" text-anchor="middle">a<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="213" y="43">0.646</text>
  <text class="fig-note" x="213" y="57">z 0.600</text>
  <circle class="forward-new" cx="196" cy="84" r="11"/>
  <text class="fig-text" x="195" y="88" text-anchor="middle">a<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="213" y="83">0.445</text>
  <text class="fig-note" x="213" y="97">z −0.220</text>
  <circle class="forward-new" cx="196" cy="124" r="11"/>
  <text class="fig-text" x="195" y="128" text-anchor="middle">a<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="213" y="123">0.547</text>
  <text class="fig-note" x="213" y="137">z 0.190</text>
  <text class="fig-text" x="8" y="162">2  layer B</text>
  <path class="forward-wire" d="M106.8 188.2 L185.2 203.8 M105.4 191.7 L186.6 240.3 M106.8 223.8 L185.2 208.2 M106.8 228.2 L185.2 243.8 M105.4 260.3 L186.6 211.7 M106.8 263.8 L185.2 248.2"/>
  <circle class="forward-node" cx="96" cy="186" r="11"/>
  <text class="fig-note" x="95" y="190" text-anchor="middle">a<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="79" y="190" text-anchor="end">0.646</text>
  <circle class="forward-node" cx="96" cy="226" r="11"/>
  <text class="fig-note" x="95" y="230" text-anchor="middle">a<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="79" y="230" text-anchor="end">0.445</text>
  <circle class="forward-node" cx="96" cy="266" r="11"/>
  <text class="fig-note" x="95" y="270" text-anchor="middle">a<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="79" y="270" text-anchor="end">0.547</text>
  <circle class="forward-new" cx="196" cy="206" r="11"/>
  <text class="fig-text" x="195" y="210" text-anchor="middle">b<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="213" y="205">0.504</text>
  <text class="fig-note" x="213" y="219">z 0.015</text>
  <circle class="forward-new" cx="196" cy="246" r="11"/>
  <text class="fig-text" x="195" y="250" text-anchor="middle">b<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="213" y="245">0.527</text>
  <text class="fig-note" x="213" y="259">z 0.108</text>
  <text class="fig-text" x="8" y="304">3  output</text>
  <path class="forward-wire" d="M106.8 330.2 L185.2 345.8 M106.8 365.8 L185.2 350.2"/>
  <circle class="forward-node" cx="96" cy="328" r="11"/>
  <text class="fig-note" x="95" y="332" text-anchor="middle">b<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="79" y="332" text-anchor="end">0.504</text>
  <circle class="forward-node" cx="96" cy="368" r="11"/>
  <text class="fig-note" x="95" y="372" text-anchor="middle">b<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="79" y="372" text-anchor="end">0.527</text>
  <circle class="forward-new" cx="196" cy="348" r="11"/>
  <text class="fig-text" x="196" y="352" text-anchor="middle">o</text>
  <text class="fig-text" x="213" y="347">0.561</text>
  <text class="fig-note" x="213" y="361">z 0.244</text>
  <text class="fig-note" x="213" y="379">target 0.9</text>
</svg>
```

```html figure=batch
<svg viewBox="0 0 300 206" role="img" aria-label="Layer A for a batch of two examples. X times the transpose of W[1] gives rows 0.5, -0.12, -0.01 and 0.3, -0.38, 0.26. The bias row 0.1, -0.1, 0.2 is added to both rows; the second copy is highlighted. The result Z has rows 0.6, -0.22, 0.19 and 0.4, -0.48, 0.46.">
  <style>.batch-copy { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <text class="fig-note" x="124.0" y="18" text-anchor="middle">a<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="164.0" y="18" text-anchor="middle">a<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="204.0" y="18" text-anchor="middle">a<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="94" y="52" text-anchor="end">X times W<tspan dy="-4">T</tspan><tspan dy="4"></tspan></text>
  <rect class="fig-box" x="104.5" y="28.5" width="40" height="20"/>
  <text class="fig-note" x="124.0" y="42" text-anchor="middle">0.5</text>
  <rect class="fig-box" x="144.5" y="28.5" width="40" height="20"/>
  <text class="fig-note" x="164.0" y="42" text-anchor="middle">−0.12</text>
  <rect class="fig-box" x="184.5" y="28.5" width="40" height="20"/>
  <text class="fig-note" x="204.0" y="42" text-anchor="middle">−0.01</text>
  <text class="fig-note" x="234" y="42">example 1</text>
  <rect class="fig-box" x="104.5" y="48.5" width="40" height="20"/>
  <text class="fig-note" x="124.0" y="62" text-anchor="middle">0.3</text>
  <rect class="fig-box" x="144.5" y="48.5" width="40" height="20"/>
  <text class="fig-note" x="164.0" y="62" text-anchor="middle">−0.38</text>
  <rect class="fig-box" x="184.5" y="48.5" width="40" height="20"/>
  <text class="fig-note" x="204.0" y="62" text-anchor="middle">0.26</text>
  <text class="fig-note" x="234" y="62">example 2</text>
  <text class="fig-text" x="94" y="114" text-anchor="end">plus bias</text>
  <rect class="fig-box" x="104.5" y="90.5" width="40" height="20"/>
  <text class="fig-note" x="124.0" y="104" text-anchor="middle">0.1</text>
  <rect class="fig-box" x="144.5" y="90.5" width="40" height="20"/>
  <text class="fig-note" x="164.0" y="104" text-anchor="middle">−0.1</text>
  <rect class="fig-box" x="184.5" y="90.5" width="40" height="20"/>
  <text class="fig-note" x="204.0" y="104" text-anchor="middle">0.2</text>
  <text class="fig-note" x="234" y="104">bias</text>
  <rect class="batch-copy" x="104.5" y="110.5" width="40" height="20"/>
  <text class="fig-text" x="124.0" y="124" text-anchor="middle">0.1</text>
  <rect class="batch-copy" x="144.5" y="110.5" width="40" height="20"/>
  <text class="fig-text" x="164.0" y="124" text-anchor="middle">−0.1</text>
  <rect class="batch-copy" x="184.5" y="110.5" width="40" height="20"/>
  <text class="fig-text" x="204.0" y="124" text-anchor="middle">0.2</text>
  <text class="fig-text" x="234" y="124">same bias</text>
  <text class="fig-text" x="94" y="176" text-anchor="end">equals Z</text>
  <rect class="fig-box" x="104.5" y="152.5" width="40" height="20"/>
  <text class="fig-text" x="124.0" y="166" text-anchor="middle">0.6</text>
  <rect class="fig-box" x="144.5" y="152.5" width="40" height="20"/>
  <text class="fig-text" x="164.0" y="166" text-anchor="middle">−0.22</text>
  <rect class="fig-box" x="184.5" y="152.5" width="40" height="20"/>
  <text class="fig-text" x="204.0" y="166" text-anchor="middle">0.19</text>
  <text class="fig-note" x="234" y="166">example 1</text>
  <rect class="fig-box" x="104.5" y="172.5" width="40" height="20"/>
  <text class="fig-text" x="124.0" y="186" text-anchor="middle">0.4</text>
  <rect class="fig-box" x="144.5" y="172.5" width="40" height="20"/>
  <text class="fig-text" x="164.0" y="186" text-anchor="middle">−0.48</text>
  <rect class="fig-box" x="184.5" y="172.5" width="40" height="20"/>
  <text class="fig-text" x="204.0" y="186" text-anchor="middle">0.46</text>
  <text class="fig-note" x="234" y="186">example 2</text>
</svg>
```
