---
title: "[Draft] A network with two hidden layers: the forward pass, the parameters, and predictions"
date: 2026-12-06
description: "A network with hidden layers computes its answer one layer at a time: each layer multiplies the outputs of the layer before by its weights, adds its biases and applies the activation. Worked with every number on a 2-3-2-1 network, with how to count what it learns and how to run many examples at once."
---

[One neuron trained by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/02-one-neuron-trained-by-hand/) worked the forward pass, the chain rule and the update for a single sigmoid neuron. A real network has hidden layers between the input and the output, and so many more numbers to learn. Training it is the same loop of forward pass, loss, backward pass and update. The forward pass of a bigger network is the one neuron's calculation done for every neuron, one layer after another, with each layer reading the outputs of the layer before. The worked example below has two hidden layers and every number shown, and the backward pass and update of the same network are in [Backpropagation through the network](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/).

## The network

```figure
net
The 2-3-2-1 network with its starting values. The number on each line is that connection's weight; the number in the small box above each neuron is its bias.
```

The network has two inputs, $x_1$ and $x_2$, so each example has two features. Hidden layer A has three neurons, $a_1$, $a_2$ and $a_3$; hidden layer B has two, $b_1$ and $b_2$; and one output neuron, $o$, gives the prediction. A network is often named by its layer sizes, so this one is a **2-3-2-1 network**. It is fully connected: every neuron reads every neuron of the layer before ([What deep learning is](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/)). Every neuron, the output included, uses the sigmoid $\sigma(z) = 1/(1 + e^{-z})$ ([The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/)).

The example to learn from is the input $x_1 = 0.5$, $x_2 = 0.8$ with the target $t = 0.9$. The loss is half the squared error, $(o - t)^2 / 2$, as for the single neuron, and the learning rate is $\eta = 0.5$, which the update uses.

The letter $b$ already names the neurons of layer B, so here a bias is written $\beta$ (beta), with the layer as a subscript: $\beta_A$ holds the three biases of layer A. Most texts write a bias as $b$.

The weights of each layer form a matrix, with one row for each neuron the weights come from and one column for each neuron they go to, the same layout as the weight matrix in [From two classes to many](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/#fig-columns). That matrix kept the biases in its row 0; here they sit apart, in a row of their own:

$$
W_A = \begin{bmatrix} 0.2 & -0.4 & 0.3 \\ 0.5 & 0.1 & -0.2 \end{bmatrix}
$$

$$
W_B = \begin{bmatrix} 0.3 & -0.2 \\ 0.1 & 0.4 \\ -0.5 & 0.2 \end{bmatrix}
$$

$$
W_o = \begin{bmatrix} 0.6 \\ -0.3 \end{bmatrix}
$$

Each layer's biases form a row, one number per neuron:

$$
\begin{aligned}
\beta_A &= \begin{bmatrix} 0.1 & -0.1 & 0.2 \end{bmatrix} \\
\beta_B &= \begin{bmatrix} 0.05 & -0.05 \end{bmatrix} \\
\beta_o &= 0.1
\end{aligned}
$$

$W_A$ is $2 \times 3$: two rows for $x_1$ and $x_2$, three columns for $a_1$, $a_2$ and $a_3$. The entry in row 1, column 2 is $-0.4$, the weight on the line from $x_1$ to $a_2$. $W_B$ is $3 \times 2$, from layer A's three neurons to layer B's two, and $W_o$ is $2 \times 1$.

These weights are starting values, chosen at random. Training changes them; the forward pass below only uses them.

In the four parts of every deep learning problem, data, model, objective function and learning algorithm ([How a model learns from its error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/)), this network is the model: its layers, weights, biases and activations. The data is the example and its target, the objective is the loss, and the learning algorithm is backpropagation with gradient descent, the subject of the next post, [Backpropagation through the network](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/).

## How many numbers it learns

Count them before reading on: how many weights and biases does this network learn?

```figure
params
Each layer's parameters drawn in the shape of its matrices: a grid of weights, one row per neuron the weights come from, and a row of biases, one per neuron. Layer A learns 9 numbers, layer B 8 and the output 3.
```

A layer with $n_{\text{in}}$ inputs and $n_{\text{out}}$ neurons has one weight for each pair of an input and a neuron, $n_{\text{in}} \times n_{\text{out}}$, and one bias for each neuron. Layer A has $2 \times 3 = 6$ weights and 3 biases, layer B has $3 \times 2 = 6$ weights and 2 biases, and the output has $2 \times 1 = 2$ weights and 1 bias:

$$
\begin{aligned}
&(2 \cdot 3 + 3) + (3 \cdot 2 + 2) + (2 \cdot 1 + 1) \\
&= 9 + 8 + 3 = 20
\end{aligned}
$$

So the network learns 20 numbers, and every update of training changes all 20.

A count of 35 is an easy mistake. A bias can be drawn as one extra input node fixed at 1, with the bias as its weight ([The perceptron](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/)). With that node added to each layer, the layers look like 3, 4, 3 and 1, and counting $3 \times 4 + 4$, $4 \times 3 + 3$ and $3 \times 1 + 1$ gives 35. That count goes wrong twice. The weights from a bias node already are the biases, so adding one more per neuron counts every bias twice. And the bias node of a layer takes no input, so the weights counted into it do not exist. With bias nodes drawn, the right count multiplies each layer's inputs plus 1 by its real neurons: $3 \times 3 + 4 \times 2 + 3 \times 1 = 20$.

## One layer is one matrix product

Each neuron computes a weighted sum of the outputs of the layer before, adds its bias and applies the activation. For a whole layer at once this is one matrix product:

$$
\begin{aligned}
h^{(0)} &= x \\
z^{(\ell)} &= h^{(\ell-1)} W^{(\ell)} + \beta^{(\ell)} \\
h^{(\ell)} &= \sigma\big(z^{(\ell)}\big) \\
\hat{y} &= h^{(M)}
\end{aligned}
$$

The symbols, and what they are for this network:

| Symbol | Meaning |
| --- | --- |
| $\ell$ | the number of a layer with weights: 1 is layer A, 2 is layer B, 3 is the output |
| $M$ | how many layers have weights, here 3; the input layer has none and is not counted |
| $n_\ell$ | the number of neurons in layer $\ell$, with $n_0$ the number of inputs: $n_0 = 2$, $n_1 = 3$, $n_2 = 2$, $n_3 = 1$ |
| $h^{(\ell)}$ | the outputs of layer $\ell$, a row of $n_\ell$ numbers; $h^{(0)}$ is the input itself |
| $W^{(\ell)}$ | the weights into layer $\ell$, $n_{\ell-1} \times n_\ell$ |
| $\beta^{(\ell)}$ | the biases of layer $\ell$, a row of $n_\ell$ numbers |
| $z^{(\ell)}$ | the weighted sums, called the pre-activation; the sigmoid is applied to each of its numbers on its own |
| $\hat{y}$ | the network's output |

The layer count is $M$ because $L$ is kept for the loss, as in the next post.

A row times a matrix gives a row: entry $j$ of $hW$ is $h$ multiplied pair by pair with column $j$ of $W$ and added up ([Matrix times a column](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/#matrix-times-a-column-a-refresher)). Column $j$ of $W$ holds the weights into neuron $j$, so entry $j$ is that neuron's weighted sum. The sizes must fit: $1 \times n_{\ell-1}$ times $n_{\ell-1} \times n_\ell$ gives $1 \times n_\ell$, one number per neuron.

```figure
shapes
The forward pass as a chain. Each arrow is one layer: a matrix product, the biases, then the sigmoid. Beside each box, the size of its row of outputs.
```

Written as code, the forward pass is a loop over the layers, and it keeps every layer's outputs because the backward pass needs them:

```java
// h(0) is the input
double[] h = x;
List<double[]> outputs = new ArrayList<>(List.of(h));
// layer A, layer B, output
for (Layer layer : layers) {
    double[] z = plus(times(h, layer.W), layer.beta);
    // sigmoid of each number
    h = sigmoidEach(z);
    // kept for the backward pass
    outputs.add(h);
}
double yHat = h[0];
```

Many books, and the network in [A 2-3-2 network by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/01-a-2-3-2-network-forward-pass-and-loss/), write the outputs as a column and multiply from the other side: $z = Wh + b$. Their $W$ has one row per neuron the weights go to, so it is the transpose of the $W$ here, $3 \times 2$ in place of $2 \times 3$ for layer A. Written either way, the same weights give the same results.

## The forward pass, worked

The first calculation is layer A's. Each neuron of layer A takes $x_1$ times its weight from $x_1$, plus $x_2$ times its weight from $x_2$, plus its bias, and then the sigmoid of that sum. For $a_1$ the weights are 0.2 and 0.5 and the bias is 0.1:

$$
\begin{aligned}
z_{a_1} &= 0.5(0.2) + 0.8(0.5) + 0.1 \\
&= 0.6 \\
a_1 &= \sigma(0.6) = \frac{1}{1 + e^{-0.6}} \\
&= 0.645656
\end{aligned}
$$

$a_2$ and $a_3$ are found the same way, and then layer B and the output in turn.

```figure
forward
The forward pass, one layer per panel. The outputs on the right of each panel, highlighted, become the inputs on the left of the next. Values are rounded to three decimals.
```

The other two neurons of layer A read the same inputs with their own weights and biases:

$$
\begin{aligned}
z_{a_2} &= 0.5(-0.4) + 0.8(0.1) - 0.1 \\
&= -0.22 \\
a_2 &= \sigma(-0.22) = 0.445221 \\
z_{a_3} &= 0.5(0.3) + 0.8(-0.2) + 0.2 \\
&= 0.19 \\
a_3 &= \sigma(0.19) = 0.547358
\end{aligned}
$$

Layer B reads layer A's three outputs. The products for $b_1$ are $0.645656 \times 0.3$, $0.445221 \times 0.1$ and $0.547358 \times (-0.5)$; for $b_2$ the weights are $-0.2$, $0.4$ and $0.2$. Each product is shown to five decimals:

$$
\begin{aligned}
z_{b_1} &= 0.19370 + 0.04452 \\
&\quad - 0.27368 + 0.05 \\
&= 0.014540 \\
b_1 &= \sigma(0.014540) = 0.503635 \\
z_{b_2} &= -0.12913 + 0.17809 \\
&\quad + 0.10947 - 0.05 \\
&= 0.108429 \\
b_2 &= \sigma(0.108429) = 0.527081
\end{aligned}
$$

The output neuron reads layer B's two outputs, $0.503635 \times 0.6$ and $0.527081 \times (-0.3)$, and adds its bias:

$$
\begin{aligned}
z_o &= 0.30218 - 0.15812 + 0.1 \\
&= 0.244057 \\
o &= \sigma(0.244057) = 0.560713
\end{aligned}
$$

The figure above holds all six sums and outputs together, to three decimals.

The network predicts 0.560713 where the target is 0.9, and the loss is

$$
\begin{aligned}
L &= \tfrac{1}{2}(0.560713 - 0.9)^2 \\
&= \tfrac{1}{2}(-0.339287)^2 \\
&= 0.057558
\end{aligned}
$$

The output is below the target, so training has to push it up. That is the job of the backward pass.

The forward pass rests on one principle: the outputs of one layer are the inputs of the next. There is no shortcut for it. Every $z$ and every sigmoid has to be computed, in order, because layer B cannot start until layer A is done. The shortcut is in the backward pass, which reuses these stored outputs instead of taking each derivative from scratch. When the inputs, the target and every weight and bias are known, as here, the forward pass is this one calculation repeated layer by layer.

The layer A step written as one matrix product gives the same three sums. With the input as the row $x = [0.5, 0.8]$:

$$
\begin{aligned}
x W_A &= \begin{bmatrix} 0.5 & -0.12 & -0.01 \end{bmatrix} \\
x W_A + \beta_A &= \begin{bmatrix} 0.6 & -0.22 & 0.19 \end{bmatrix}
\end{aligned}
$$

The first entry is $0.5 \times 0.2 + 0.8 \times 0.5 = 0.5$, the row times the first column of $W_A$, which is the first line of the working for $a_1$ above, without its bias.

## Many examples at once

Training usually works on a group of examples at a time. With $N$ examples and $d$ features, the inputs form the design matrix $X$, one row per example, $N \times d$ ([All examples at once: the design matrix and the gradient in matrix form](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/)). The targets form a matrix $Y$ in the same way, $N \times K$, one row per example, where $K$ is the number of outputs: 1 for regression or two classes, $C$ for $C$ classes. A mini-batch is $m$ of those rows, typically 32, 64, 128 or 256, as many as the graphics card's memory holds comfortably. A batch of that size gives a gradient steadier than one example's and still quick to compute, and the graphics card works on all its rows in parallel ([One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/)). Here the bias sits apart from $X$, so $X$ has no column of ones.

The layer formula works on the whole batch unchanged, with a matrix in place of each row:

$$
\begin{aligned}
H^{(0)} &= X_{\text{batch}} \\
Z^{(\ell)} &= H^{(\ell-1)} W^{(\ell)} \\
&\quad + \mathbf{1}_m \, \beta^{(\ell)} \\
H^{(\ell)} &= \sigma\big(Z^{(\ell)}\big)
\end{aligned}
$$

$X_{\text{batch}}$ is the batch, $m \times d$. The batch size is written $m$ because $B$ already names a layer. $H^{(\ell)}$ holds the outputs of layer $\ell$ for every example, one row each, so it is $m \times n_\ell$. $\mathbf{1}_m$ is a column of $m$ ones, and $\mathbf{1}_m \beta^{(\ell)}$ is an $m \times n_\ell$ matrix whose every row is the bias row $\beta^{(\ell)}$. Each example gets the same biases.

Take a batch of two examples, the one above and a second, made-up input $(1.0, 0.2)$:

$$
X_{\text{batch}} = \begin{bmatrix} 0.5 & 0.8 \\ 1.0 & 0.2 \end{bmatrix}
$$

```figure
batch
Layer A for a batch of two. Each row of X times W_A gives one example's sums; the bias row is added to every row, and the highlighted second copy is the one broadcasting supplies.
```

Row 1 of the result is the single example worked above, and row 2 is the second example. For $a_1$ it is

$$
\begin{aligned}
z_{a_1} &= 1.0(0.2) + 0.2(0.5) + 0.1 \\
&= 0.4
\end{aligned}
$$

Nobody builds the matrix of copied biases in practice. Matrix libraries add a row to every row of a matrix directly, which is called **broadcasting**.

The cost of a forward pass is mostly the multiplications in the matrix products. Layer $\ell$ needs $n_{\ell-1} \times n_\ell$ of them per example, so a batch of $m$ examples costs

$$
O\Big(m \sum_{\ell=1}^{M} n_{\ell-1} \, n_\ell\Big)
$$

The sum is the number of weights, without the biases. For this network it is $6 + 6 + 2 = 14$ multiplications per example, which is trivial. For the digit network below it is 234,752 per example, and about 30 million for a batch of 128.

## Counting parameters in general

The count for one layer is its weights plus its biases:

$$
\begin{aligned}
\text{Parameters}(\ell) &= n_{\ell-1} \, n_\ell + n_\ell \\
&= n_\ell \, (n_{\ell-1} + 1)
\end{aligned}
$$

The $+1$ is the bias node again: each neuron has one weight per input plus one bias. The total is the sum over the $M$ layers with weights:

$$
\text{Total} = \sum_{\ell=1}^{M} n_\ell \, (n_{\ell-1} + 1)
$$

A network for MNIST, the handwritten digits 0 to 9 ([From two classes to many](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/)), takes the $28 \times 28 = 784$ pixels of an image as inputs, has hidden layers of 256 and 128 neurons, and ends in 10 outputs, one per digit, turned into probabilities by softmax ([Softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/)). Its sizes are $784 \to 256 \to 128 \to 10$:

| Layer | Weights plus biases | Parameters |
| --- | --- | --- |
| Hidden 1 | $784 \times 256 + 256$ | 200,960 |
| Hidden 2 | $256 \times 128 + 128$ | 32,896 |
| Output | $128 \times 10 + 10$ | 1,290 |
| Total | | 235,146 |

In the Indian way of grouping digits the total is written 2,35,146. This network is sometimes called a three-layer network, counting the three layers with weights; it has two hidden layers. About 85 percent of its parameters sit in the first layer, where the 784 inputs meet 256 neurons.

All 235,146 are learned, and each update of training changes every one of them: the backward pass finds a slope for every weight and bias, and the update moves each by its own slope. A slope can come out zero, and then that parameter stays put for that step.

## Using the trained network

Once training is done, a prediction is the forward pass alone. The input goes in as $h^{(0)}$, each layer computes its outputs from the layer before, and the last layer's output is the prediction. There is no target, so there is no loss, no backward pass and no update. How the output is read depends on the task:

| Task | Output layer | How to read it |
| --- | --- | --- |
| Regression | one neuron, no activation | the output is the predicted number |
| Binary classification | one sigmoid neuron | above 0.5 is class 1, otherwise class 0 |
| Multi-class | one neuron per class, softmax | the class with the largest output (argmax) |

The argmax reading is in [Using the trained model, and learning that generalises](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/).

After one update ([Backpropagation through the network](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/) works it), the 2-3-2-1 network gives 0.577 for the input $(0.5, 0.8)$. Read as a binary classifier, $0.577 > 0.5$, so it says class 1.

**Batch prediction** runs many inputs through one forward pass: stack them as the rows of $X_{\text{test}}$ and use the batch formulas above, with $N_{\text{test}}$ rows in place of $m$. The result $\hat{Y}_{\text{test}}$ has one row of outputs per input. For three inputs (the last two made up) and the weights after one update:

| Input | Output | Class |
| --- | --- | --- |
| $(0.5, 0.8)$ | 0.577 | 1 |
| $(0.1, 0.3)$ | 0.576 | 1 |
| $(0.9, 0.2)$ | 0.575 | 1 |

The three outputs hardly differ: the small starting weights and two layers of sigmoids flatten the differences between inputs, and the network has seen only one example. What batch prediction adds is speed: one set of matrix products on a graphics card instead of a loop over the inputs.

The inputs to predict, such as a test set, are kept apart from the training data from the start. With 1,000 examples, 200 might be held out as the test set before training begins; the network trains on the other 800 in mini-batches, and when it is done the 200 go through one batch prediction. A test set is never taken from a training batch, because an example the network has trained on says nothing about how it does on new data.

## What to remember

- A network is named by its layer sizes. The 2-3-2-1 network has 2 inputs, hidden layers of 3 and 2 neurons, and 1 output.
- A layer with $n_{\text{in}}$ inputs and $n_{\text{out}}$ neurons learns $n_{\text{out}}(n_{\text{in}} + 1)$ numbers. The 2-3-2-1 network learns 20, the $784 \to 256 \to 128 \to 10$ network 235,146. Count each bias once.
- One layer is one matrix product: $z = hW + \beta$, then the activation on each number. $W$ has a row per input and a column per neuron here; in column form it is the transpose.
- The forward pass goes layer by layer, each layer reading the outputs of the one before. For the worked example: layer A 0.646, 0.445, 0.547; layer B 0.504, 0.527; output 0.561; loss 0.057558.
- For a batch, each example is a row; the same products give every example's outputs, and the bias row is added to every row (broadcasting).
- A prediction is the forward pass alone. Regression reads the number, binary classification compares with 0.5, multi-class takes the argmax.

## Test yourself

1. Count the parameters of a $10 \to 20 \to 5 \to 1$ network, layer by layer. Then count those of a $4 \to 8 \to 8 \to 3$ network with biases, and again if no neuron has a bias.
2. A 2-2-1 network with sigmoid everywhere has the input $(1, 2)$. The weights into $h_1$ are 0.5 from $x_1$ and 0.25 from $x_2$, with bias 0; into $h_2$ they are $-1$ from $x_1$ and 0.5 from $x_2$, with bias 0.5. The output has weight 1 from $h_1$, $-1$ from $h_2$ and bias 0. Work out the forward pass, and the loss $(o - t)^2 / 2$ for the target $t = 1$.
3. For the $784 \to 256 \to 128 \to 10$ network, give the shape of each weight matrix and bias in the row form used here, and the shape of each weight matrix in column form. For a batch of 32 images, what is the shape of $H^{(1)}$?
4. Someone counts the 2-3-2-1 network as 35 parameters: $3 \times 4 + 4$, plus $4 \times 3 + 3$, plus $3 \times 1 + 1$. Say in two sentences what went wrong.
5. Draw the 2-3-2-1 network from memory, and write beside each set of lines the shape of its weight matrix.
6. (From week 4.) A binary classifier's sigmoid output is 0.48 for one input. Which class does it predict, and what does the sigmoid make of the weighted sum?

> **Answers.**
>
> 1. $20 \times 11 = 220$, $5 \times 21 = 105$ and $1 \times 6 = 6$, so 331 in all. For $4 \to 8 \to 8 \to 3$ with biases: $8 \times 5 = 40$, $8 \times 9 = 72$ and $3 \times 9 = 27$, so 139. Without biases: $4 \times 8 = 32$, $8 \times 8 = 64$ and $8 \times 3 = 24$, so 120. The difference, 19, is one bias for each of the $8 + 8 + 3$ neurons.
> 2. Hidden sums: $1(0.5) + 2(0.25) = 1.0$ for $h_1$, and $1(-1) + 2(0.5) + 0.5 = 0.5$ for $h_2$. So $h_1 = \sigma(1) = 0.7311$ and $h_2 = \sigma(0.5) = 0.6225$. The output sum is $0.7311 - 0.6225 = 0.1086$, so $o = \sigma(0.1086) = 0.5271$. The loss is $(0.5271 - 1)^2 / 2 = 0.1118$.
> 3. Row form: $W^{(1)}$ is $784 \times 256$, $W^{(2)}$ is $256 \times 128$ and $W^{(3)}$ is $128 \times 10$; the biases hold 256, 128 and 10 numbers. Column form: $256 \times 784$, $128 \times 256$ and $10 \times 128$. $H^{(1)}$ is $32 \times 256$: one row per image, one column per neuron of the first hidden layer.
> 4. The sizes 3, 4 and 3 include a bias node in each layer, so the weights from those nodes already are the biases, and adding 4, 3 and 1 counts each bias a second time. The count also includes weights into the bias nodes, which take no input; counted correctly, it is $3 \times 3 + 4 \times 2 + 3 \times 1 = 20$.
> 5. Four columns of 2, 3, 2 and 1 nodes, every node joined to every node of the next column. The lines into layer A form a $2 \times 3$ matrix, into layer B $3 \times 2$, and into the output $2 \times 1$ (the transposes in column form).
> 6. Class 0, since 0.48 is not above 0.5. The sigmoid turns the weighted sum into a number between 0 and 1, read as the probability of class 1 ([The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/)).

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
  <rect class="net-back" x="132.5" y="90.8" width="30.4" height="15"/>
  <rect class="net-back" x="135.8" y="110.4" width="23.8" height="15"/>
  <rect class="net-back" x="135.8" y="135.6" width="23.8" height="15"/>
  <rect class="net-back" x="132.5" y="155.2" width="30.4" height="15"/>
  <rect class="net-back" x="135.8" y="180.4" width="23.8" height="15"/>
  <rect class="net-back" x="229.5" y="107.2" width="23.8" height="15"/>
  <rect class="net-back" x="226.2" y="138.8" width="30.4" height="15"/>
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
  <text class="fig-note" x="147.7" y="101.8" text-anchor="middle">−0.2</text>
  <text class="fig-note" x="147.7" y="121.4" text-anchor="middle">0.1</text>
  <text class="fig-note" x="147.7" y="146.6" text-anchor="middle">0.4</text>
  <text class="fig-note" x="147.7" y="166.2" text-anchor="middle">−0.5</text>
  <text class="fig-note" x="147.7" y="191.4" text-anchor="middle">0.2</text>
  <text class="fig-note" x="241.4" y="118.2" text-anchor="middle">0.6</text>
  <text class="fig-note" x="241.4" y="149.8" text-anchor="middle">−0.3</text>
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
<svg viewBox="0 0 300 164" role="img" aria-label="The parameters of the 2-3-2-1 network as three blocks. Layer A: a grid of 2 by 3 weights and a row of 3 biases, 9 in all. Layer B: a grid of 3 by 2 weights and a row of 2 biases, 8 in all. Output: 2 weights and 1 bias, 3 in all. Total 20.">
  <style>.params-w { fill: var(--surface); stroke: var(--muted); } .params-b { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="42">weights</text>
  <text class="fig-note" x="8" y="102">biases</text>
  <text class="fig-text" x="97" y="18" text-anchor="middle">layer A</text>
  <g data-count="9">
    <rect class="params-w" data-item x="64.5" y="30.5" width="22" height="16"/>
    <rect class="params-w" data-item x="86.5" y="30.5" width="22" height="16"/>
    <rect class="params-w" data-item x="108.5" y="30.5" width="22" height="16"/>
    <rect class="params-w" data-item x="64.5" y="46.5" width="22" height="16"/>
    <rect class="params-w" data-item x="86.5" y="46.5" width="22" height="16"/>
    <rect class="params-w" data-item x="108.5" y="46.5" width="22" height="16"/>
    <rect class="params-b" data-item x="64.5" y="90.5" width="22" height="16"/>
    <rect class="params-b" data-item x="86.5" y="90.5" width="22" height="16"/>
    <rect class="params-b" data-item x="108.5" y="90.5" width="22" height="16"/>
  </g>
  <text class="fig-note" x="97" y="126" text-anchor="middle">6 + 3 = 9</text>
  <text class="fig-text" x="184" y="18" text-anchor="middle">layer B</text>
  <g data-count="8">
    <rect class="params-w" data-item x="162.5" y="30.5" width="22" height="16"/>
    <rect class="params-w" data-item x="184.5" y="30.5" width="22" height="16"/>
    <rect class="params-w" data-item x="162.5" y="46.5" width="22" height="16"/>
    <rect class="params-w" data-item x="184.5" y="46.5" width="22" height="16"/>
    <rect class="params-w" data-item x="162.5" y="62.5" width="22" height="16"/>
    <rect class="params-w" data-item x="184.5" y="62.5" width="22" height="16"/>
    <rect class="params-b" data-item x="162.5" y="90.5" width="22" height="16"/>
    <rect class="params-b" data-item x="184.5" y="90.5" width="22" height="16"/>
  </g>
  <text class="fig-note" x="184" y="126" text-anchor="middle">6 + 2 = 8</text>
  <text class="fig-text" x="253" y="18" text-anchor="middle">output</text>
  <g data-count="3">
    <rect class="params-w" data-item x="242.5" y="30.5" width="22" height="16"/>
    <rect class="params-w" data-item x="242.5" y="46.5" width="22" height="16"/>
    <rect class="params-b" data-item x="242.5" y="90.5" width="22" height="16"/>
  </g>
  <text class="fig-note" x="253" y="126" text-anchor="middle">2 + 1 = 3</text>
  <text class="fig-text" x="150" y="154" text-anchor="middle">total 20</text>
</svg>
```

```html figure=shapes
<svg viewBox="0 0 300 228" role="img" aria-label="The forward pass as a chain of four boxes, top to bottom: the input x, a row of 1 by 2; h1, layer A, 1 by 3; h2, layer B, 1 by 2; y-hat, the output, 1 by 1. Each arrow is one layer: times W1 of shape 2 by 3 plus 3 biases, then W2 of 3 by 2 plus 2 biases, then W3 of 2 by 1 plus 1 bias, each followed by the sigmoid.">
  <defs><marker id="shapes-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="shapes-b0" x="16.5" y="8.5" width="104" height="26" rx="4"/>
  <text class="fig-note" x="68.0" y="25" text-anchor="middle">x = h<tspan dy="-4">(0)</tspan><tspan dy="4"></tspan></text>
  <text class="fig-text" x="134" y="25">1 x 2</text>
  <path class="fig-line" d="M68.0 34.5 V70.5" marker-end="url(#shapes-arrow)" data-to="shapes-b1"/>
  <text class="fig-note" x="78.0" y="56.5">W<tspan dy="-4">(1)</tspan><tspan dy="4"></tspan> 2 x 3, 3 biases, sigmoid</text>
  <rect class="fig-box" id="shapes-b1" x="16.5" y="70.5" width="104" height="26" rx="4"/>
  <text class="fig-note" x="68.0" y="87" text-anchor="middle">h<tspan dy="-4">(1)</tspan><tspan dy="4"></tspan></text>
  <text class="fig-text" x="134" y="87">1 x 3</text>
  <path class="fig-line" d="M68.0 96.5 V132.5" marker-end="url(#shapes-arrow)" data-to="shapes-b2"/>
  <text class="fig-note" x="78.0" y="118.5">W<tspan dy="-4">(2)</tspan><tspan dy="4"></tspan> 3 x 2, 2 biases, sigmoid</text>
  <rect class="fig-box" id="shapes-b2" x="16.5" y="132.5" width="104" height="26" rx="4"/>
  <text class="fig-note" x="68.0" y="149" text-anchor="middle">h<tspan dy="-4">(2)</tspan><tspan dy="4"></tspan></text>
  <text class="fig-text" x="134" y="149">1 x 2</text>
  <path class="fig-line" d="M68.0 158.5 V194.5" marker-end="url(#shapes-arrow)" data-to="shapes-b3"/>
  <text class="fig-note" x="78.0" y="180.5">W<tspan dy="-4">(3)</tspan><tspan dy="4"></tspan> 2 x 1, 1 bias, sigmoid</text>
  <rect class="fig-box fig-focus" id="shapes-b3" x="16.5" y="194.5" width="104" height="26" rx="4"/>
  <text class="fig-note" x="68.0" y="211" text-anchor="middle">ŷ = h<tspan dy="-4">(3)</tspan><tspan dy="4"></tspan></text>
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
<svg viewBox="0 0 300 206" role="img" aria-label="Layer A for a batch of two examples. X times W_A gives rows 0.5, -0.12, -0.01 and 0.3, -0.38, 0.26. The bias row 0.1, -0.1, 0.2 is added to both rows; the second copy is highlighted. The result Z has rows 0.6, -0.22, 0.19 and 0.4, -0.48, 0.46.">
  <style>.batch-copy { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); }</style>
  <text class="fig-note" x="124.0" y="18" text-anchor="middle">a<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="164.0" y="18" text-anchor="middle">a<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="204.0" y="18" text-anchor="middle">a<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="94" y="52" text-anchor="end">X times W</text>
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
