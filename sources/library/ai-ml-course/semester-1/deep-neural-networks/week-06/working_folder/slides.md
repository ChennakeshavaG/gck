# Slides 1 to 67: Deep Neural Networks, module 5: Deep Feed-Forward Neural Networks

Typed out from `module5-dfnn.pdf` ("Deep Neural Network, Module # 5: Deep Feed-Forward
Neural Networks", 67 pages), the deck for the week 6 class (2026-12-06). The deck is a
LaTeX Beamer PDF. Each page was rendered to a picture and its text extracted; every page
with a diagram, a table or a formula the text extraction garbles was looked at as a picture,
and the formulas below were rebuilt from the pictures.

Notes on this copy:

- Every page carries the footer "BITS Pilani WILP | Deep Learning | N / 1" and a faint
  BITS crest behind the text. They are not repeated below. (The footer's "N / 1" is a
  Beamer quirk: the total page count was never filled in.)
- Page 2 names the author of the deck. The name is left out; published authors cited on
  the slides are kept.
- There is no handwritten ink anywhere in this PDF.
- Pages 3, 9, 14, 27, 40, 43, 48, 54 and 62 repeat the table of contents as section
  dividers. The full list is typed out once, on page 3.
- The deck writes vectors as row vectors: a layer computes $\mathbf{z} = \mathbf{h}\mathbf{W} + \mathbf{b}$,
  with $\mathbf{W}^{(\ell)} \in \mathbb{R}^{n_{\ell-1} \times n_\ell}$ (inputs by outputs).
  Bold letters are vectors or matrices; capital bold letters ($\mathbf{H}$, $\mathbf{Z}$, $\mathbf{X}_B$)
  hold one row per example of a mini-batch.

## Slide 1: Deep Neural Network, Module # 5: Deep Feed-Forward Neural Networks

DEEP NEURAL NETWORK
MODULE # 5 : DEEP FEED-FORWARD NEURAL NETWORKS

DNN Team, BITS Pilani WILP

Picture: title page. Not worth keeping.

## Slide 2: Acknowledgement

With grateful acknowledgement to the authors who have generously made their course
materials freely available online. (The line naming the deck's author is left out.)

Picture: none.

## Slide 3: Table of Contents

1. Motivation: The XOR Problem
2. Non-Linearity in Neural Networks
3. The Four Components of DFNN
4. Training DFNN
5. Making Predictions
6. Impact of Depth and Width
7. DFNN Architecture Design
8. Implementation Tips
9. Summary

Picture: none. (The same list returns as a section divider on pages 9, 14, 27, 40, 43,
48, 54 and 62, with the current section highlighted.)

## Slide 4: Linear Models Have Limitations

Recall: linear models use a single neuron with activation function $f(\cdot)$:

$$\hat{y} = f(\mathbf{w}^T \mathbf{x} + b) \tag{1}$$

Problem: many real-world relationships are non-linear.

- Image recognition (pixel intensities $\to$ object classes)
- Natural language understanding (words $\to$ sentiment)
- Medical diagnosis (symptoms $\to$ disease probability)
- Game playing (board state $\to$ optimal move)

Linear models cannot solve non-linearly separable problems!

Picture: none.

## Slide 5: The XOR Problem

XOR (Exclusive OR): a classic non-linearly separable problem.

Truth table:

| $x_1$ | $x_2$ | $y$ (XOR) |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

Challenge: no single straight line can separate the two classes!

Picture ("Visual Representation"): the four inputs as dots on the $x_1$, $x_2$ axes. The
two points with output 1, (0, 1) and (1, 0), are red; the two with output 0, (0, 0) and
(1, 1), are blue. A dashed diagonal line between them is labelled "No linear separator!".
Worth keeping.

## Slide 6: Why Single Neuron Fails on XOR

Single neuron model:

$$\hat{y} = \sigma(w_1 x_1 + w_2 x_2 + b) \tag{2}$$

where $\sigma$ is any activation function.

Decision boundary: $w_1 x_1 + w_2 x_2 + b = 0$ (a line or hyperplane).

Conclusion: we need models that can learn non-linear decision boundaries!

Picture: the same four XOR points (red at (0, 1) and (1, 0), blue at (0, 0) and (1, 1)),
with a vertical red line and a horizontal red line drawn through the middle, each labelled
"Fails": each line leaves a red and a blue point on the same side. Worth keeping.

## Slide 7: Solution: Multi-Layer Perceptron (MLP)

Key idea: stack multiple layers of neurons with non-linear activations.

Picture: a small network. Input layer $x_1$, $x_2$; hidden layer $h_1$, $h_2$; output
layer $\hat{y}$; every input joined to every hidden unit, and both hidden units to the
output. A note beside it: "Non-linear activation functions enable non-linear boundaries".
Not worth keeping (slide 18 shows the general network).

## Slide 8: MLP Solves XOR

Architecture: 2 inputs $\to$ 2 hidden units $\to$ 1 output.

How it works:

- Hidden layer creates new feature representations
- Each hidden unit learns a linear separator
- Output layer combines these separators
- Non-linear activation enables complex boundaries

Picture: two plots joined by an arrow labelled "Hidden layer". Left, "Input Space": the
XOR points on $x_1$, $x_2$ axes (red at (0, 1) and (1, 0), blue at (0, 0) and (1, 1)).
Right, "Hidden Space": the same four points on $h_1$, $h_2$ axes, now with both blue
points in a row along the top and both red points in a row along the bottom, and a green
horizontal line between them labelled "Separable!". Worth keeping: it shows the hidden
layer moving the points so one line splits them.

## Slide 9: Table of Contents

Section divider: 2 Non-Linearity in Neural Networks.

## Slide 10: What is Non-Linearity?

**Definition.** A function $f$ is non-linear if it does not satisfy the linearity property:

$$f(a x_1 + b x_2) \neq a f(x_1) + b f(x_2) \tag{3}$$

for all scalars $a, b$ and inputs $x_1, x_2$.

Why non-linearity matters:

- Without non-linearity, deep networks collapse to single-layer models
- Non-linear activations enable learning complex patterns

Picture: none.

## Slide 11: Common Activation Functions

Activation functions introduce non-linearity.

$$\sigma(z) = \frac{1}{1 + e^{-z}} \qquad \tanh(z) = \frac{e^z - e^{-z}}{e^z + e^{-z}} \qquad \operatorname{ReLU}(z) = \max(0, z)$$

Picture: three plots side by side, labelled Sigmoid, Tanh and ReLU. Sigmoid: an S curve
rising from 0 to 1, crossing the vertical axis halfway up. Tanh: an S curve from $-1$ to
$1$ through the origin. ReLU: flat at 0 for negative $z$, then a straight line rising at
45 degrees. Worth keeping.

## Slide 12: Activation Function Properties

| Property | Sigmoid | Tanh | ReLU | Leaky ReLU |
|---|---|---|---|---|
| Range | $(0, 1)$ | $(-1, 1)$ | $[0, \infty)$ | $(-\infty, \infty)$ |
| Zero-centered | no | yes | no | yes |
| Differentiable | yes | yes | no, at 0 | no, at 0 |
| Vanishing gradient | High | Moderate | No | No |
| Computational cost | High | High | Low | Low |
| Typical use | Output layer | Hidden layer | Hidden layer | Hidden layer |

(On the slide "yes" and "no" are a green tick and a red cross; "High" and "Moderate"
vanishing gradient are in red, ReLU's "No", "Low" and "Hidden layer" in green.)

Modern preference: ReLU and variants for hidden layers.

- Fast computation (simple thresholding)
- No vanishing gradient for positive values
- Sparse activation (biological plausibility)

Picture: none beyond the table.

## Slide 13: Why ReLU Works Well?

ReLU: $f(z) = \max(0, z)$

Advantages:

1. Computational efficiency
   - Simple comparison and multiplication
   - Much faster than sigmoid or tanh (no exponentials)
2. Avoids vanishing gradients
   - Gradient is 1 for $z > 0$, flows unchanged through the network
   - Enables training of very deep networks
3. Sparse activation
   - Many neurons output exactly 0
   - More efficient representations
   - Closer to biological neurons

Caveat: "Dying ReLU" problem when neurons always output 0.
Solution: use Leaky ReLU, PReLU, or ELU variants.

Picture: none.

## Slide 14: Table of Contents

Section divider: 3 The Four Components of DFNN.

## Slide 15: Deep Feed-Forward Neural Network (DFNN)

**Definition.** A DFNN is a neural network with one or more hidden layers between the
input and output layers, where information flows forward through non-linear
transformations.

A complete system requires four components:

1. Data: input features and target outputs
2. Model: multi-layer architecture with non-linear activations
3. Objective Function: loss function to minimize
4. Learning Algorithm: backpropagation with gradient descent

This is the same framework as linear models, but with added depth and non-linearity!

Picture: none.

## Slide 16: Data Representation

Dataset:

$$\mathcal{D} = \{(\mathbf{x}^{(i)}, \mathbf{y}^{(i)})\}_{i=1}^{N} \tag{4}$$

Input design matrix:

$$\mathbf{X} \in \mathbb{R}^{N \times d} = \begin{bmatrix} \mathbf{x}^{(1)T} \\ \mathbf{x}^{(2)T} \\ \vdots \\ \mathbf{x}^{(N)T} \end{bmatrix} = \begin{bmatrix} x_1^{(1)} & x_2^{(1)} & \cdots & x_d^{(1)} \\ x_1^{(2)} & x_2^{(2)} & \cdots & x_d^{(2)} \\ \vdots & \vdots & \ddots & \vdots \\ x_1^{(N)} & x_2^{(N)} & \cdots & x_d^{(N)} \end{bmatrix} \tag{5}$$

Target matrix:

$$\mathbf{Y} \in \mathbb{R}^{N \times K} = \begin{bmatrix} \mathbf{y}^{(1)T} \\ \mathbf{y}^{(2)T} \\ \vdots \\ \mathbf{y}^{(N)T} \end{bmatrix} \tag{6}$$

where $K$ is the output dimension (1 for regression, $C$ for classification with $C$
classes).

Picture: none.

## Slide 17: Mini-Batch Representation

For computational efficiency, we process data in mini-batches.

$$\text{Mini-batch of size } B: \quad \mathcal{B} = \{(\mathbf{x}^{(i)}, \mathbf{y}^{(i)})\}_{i \in \text{batch}} \tag{7}$$

$$\text{Mini-batch input matrix: } \mathbf{X}_{\mathcal{B}} \in \mathbb{R}^{B \times d} \tag{8}$$

$$\text{Mini-batch target matrix: } \mathbf{Y}_{\mathcal{B}} \in \mathbb{R}^{B \times K} \tag{9}$$

Common batch sizes: $B \in \{32, 64, 128, 256\}$

- Balances computational efficiency with gradient stability
- Enables parallelization on GPUs

Picture: none.

## Slide 18: DFNN Architecture

Network with $L$ layers.

Notation:

- $L$: number of layers (including output, excluding input)
- $n_\ell$: number of units in layer $\ell$
- $d = n_0$: input dimension
- $K = n_L$: output dimension

Picture: a fully connected network drawn left to right. Input nodes $x_1, x_2, x_3,
\ldots, x_d$ (blue), labelled $\mathbf{x} \in \mathbb{R}^d$; "Hidden 1" (pink nodes,
$\mathbf{h}^{(1)} \in \mathbb{R}^{n_1}$); "Hidden 2" ($\mathbf{h}^{(2)} \in
\mathbb{R}^{n_2}$); dots for more layers; "Output" nodes $\hat{y}_1, \ldots, \hat{y}_2$
(green), labelled $\hat{\mathbf{y}} \in \mathbb{R}^K$. Every node joins every node of the
next layer. Worth keeping.

## Slide 19: Layer-wise Computation

For each layer $\ell = 1, 2, \ldots, L$:

$$\text{Parameters: } \mathbf{W}^{(\ell)} \in \mathbb{R}^{n_{\ell-1} \times n_\ell} \text{ (weight matrix)} \tag{10}$$

$$\mathbf{b}^{(\ell)} \in \mathbb{R}^{n_\ell} \text{ (bias vector)} \tag{11}$$

$$\text{Initial condition: } \mathbf{h}^{(0)} = \mathbf{x} \text{ (input)} \tag{12}$$

$$\text{Pre-activation (linear transformation): } \mathbf{z}^{(\ell)} = \mathbf{h}^{(\ell-1)} \mathbf{W}^{(\ell)} + \mathbf{b}^{(\ell)} \in \mathbb{R}^{n_\ell} \tag{13}$$

$$\text{Activation (non-linear transformation): } \mathbf{h}^{(\ell)} = \sigma^{(\ell)}(\mathbf{z}^{(\ell)}) \in \mathbb{R}^{n_\ell} \tag{14}$$

$$\text{Final output: } \hat{\mathbf{y}} = \mathbf{h}^{(L)} \tag{15}$$

where $\sigma^{(\ell)}$ is the activation function for layer $\ell$ (applied element-wise).

Picture: none.

## Slide 20: Vectorized Computation for Mini-Batch

For mini-batch $\mathbf{X}_{\mathcal{B}} \in \mathbb{R}^{B \times d}$:

$$\text{Initial: } \mathbf{H}^{(0)} = \mathbf{X}_{\mathcal{B}} \tag{16}$$

$$\text{Layer } \ell \text{ computation: } \mathbf{Z}^{(\ell)} = \mathbf{H}^{(\ell-1)} \mathbf{W}^{(\ell)} + \mathbf{1}_B \mathbf{b}^{(\ell)T} \in \mathbb{R}^{B \times n_\ell} \tag{17}$$

$$\mathbf{H}^{(\ell)} = \sigma^{(\ell)}(\mathbf{Z}^{(\ell)}) \in \mathbb{R}^{B \times n_\ell} \tag{18}$$

$$\text{Final: } \hat{\mathbf{Y}}_{\mathcal{B}} = \mathbf{H}^{(L)} \in \mathbb{R}^{B \times K} \tag{19}$$

where:

- $\mathbf{H}^{(\ell)} \in \mathbb{R}^{B \times n_\ell}$ contains activations for all $B$ examples
- $\mathbf{1}_B \in \mathbb{R}^{B \times 1}$ is a vector of ones (for broadcasting the bias)
- Activation $\sigma^{(\ell)}$ is applied element-wise to the entire matrix

Picture: none.

## Slide 21: Total Parameters in Network

Parameter count for layer $\ell$:

$$\text{Parameters}(\ell) = n_{\ell-1} \times n_\ell + n_\ell = n_\ell (n_{\ell-1} + 1) \tag{20}$$

Total parameters in network:

$$\text{Total} = \sum_{\ell=1}^{L} n_\ell (n_{\ell-1} + 1) \tag{21}$$

Example: network with 3-layer architecture $784 \to 256 \to 128 \to 10$ neurons.

| Layer | Count | Parameters |
|---|---|---|
| Layer 1 | $784 \times 256 + 256$ | 200,960 |
| Layer 2 | $256 \times 128 + 128$ | 32,896 |
| Layer 3 | $128 \times 10 + 10$ | 1,290 |
| Total | | 235,146 |

Deep networks can have millions to billions of parameters!

Picture: none.

## Slide 22: Loss Functions for Different Tasks

The loss function depends on the task.

1. Regression (continuous output):

$$\text{MSE: } \ell(\hat{\mathbf{y}}, \mathbf{y}) = \frac{1}{2} \|\hat{\mathbf{y}} - \mathbf{y}\|^2 = \frac{1}{2} \sum_{k=1}^{K} (\hat{y}_k - y_k)^2 \tag{22}$$

2. Binary classification ($K = 1$, output in $(0, 1)$):

$$\text{BCE: } \ell(\hat{y}, y) = -[y \log(\hat{y}) + (1 - y) \log(1 - \hat{y})] \tag{23}$$

3. Multi-class classification ($K = C$ classes):

$$\text{CCE: } \ell(\hat{\mathbf{y}}, \mathbf{y}) = -\sum_{k=1}^{C} y_k \log(\hat{y}_k) \tag{24}$$

where $\mathbf{y}$ is one-hot encoded and $\hat{\mathbf{y}}$ comes from a softmax activation.

Picture: none.

## Slide 23: Total Loss Over Mini-Batch

Loss for a single example:

$$\ell^{(i)} = \ell(\hat{\mathbf{y}}^{(i)}, \mathbf{y}^{(i)}) \tag{25}$$

Average loss over mini-batch $\mathcal{B}$ of size $B$:

$$J(\mathbf{W}, \mathbf{b}) = \frac{1}{B} \sum_{i \in \mathcal{B}} \ell^{(i)} = \frac{1}{B} \sum_{i \in \mathcal{B}} \ell(\hat{\mathbf{y}}^{(i)}, \mathbf{y}^{(i)}) \tag{26}$$

where $\mathbf{W} = \{\mathbf{W}^{(1)}, \mathbf{W}^{(2)}, \ldots, \mathbf{W}^{(L)}\}$ and
$\mathbf{b} = \{\mathbf{b}^{(1)}, \mathbf{b}^{(2)}, \ldots, \mathbf{b}^{(L)}\}$ represent
all network parameters.

Goal: find the parameters that minimize $J$:

$$\mathbf{W}^*, \mathbf{b}^* = \arg\min_{\mathbf{W}, \mathbf{b}} J(\mathbf{W}, \mathbf{b}) \tag{27}$$

Picture: none.

## Slide 24: Mini-Batch Stochastic Gradient Descent

Core idea: update parameters using gradients from mini-batches.

Update rule for layer $\ell$:

$$\mathbf{W}^{(\ell)} \leftarrow \mathbf{W}^{(\ell)} - \eta \frac{\partial J}{\partial \mathbf{W}^{(\ell)}} \tag{28}$$

$$\mathbf{b}^{(\ell)} \leftarrow \mathbf{b}^{(\ell)} - \eta \frac{\partial J}{\partial \mathbf{b}^{(\ell)}} \tag{29}$$

where $\eta > 0$ is the learning rate.

Challenge: how to compute $\frac{\partial J}{\partial \mathbf{W}^{(\ell)}}$ and
$\frac{\partial J}{\partial \mathbf{b}^{(\ell)}}$ efficiently?

Solution: the backpropagation algorithm!

- Efficiently computes gradients using the chain rule
- Key innovation that enabled deep learning

Picture: none.

## Slide 25: Training Algorithm: Mini-Batch SGD (Part 1: Forward Pass)

Algorithm 1: DFNN Training with Mini-Batch SGD (Part 1: Forward Pass)

**Input:** dataset $\mathcal{D}$, architecture $(n_0, n_1, \ldots, n_L)$, learning rate
$\eta$, batch size $B$, epochs $T$.
**Output:** trained parameters $\{\mathbf{W}^{(\ell)}, \mathbf{b}^{(\ell)}\}_{\ell=1}^{L}$.

```text
1   for l = 1 to L do
2       Initialize W(l) in R^(n_{l-1} x n_l) randomly
3       Initialize b(l) in R^(n_l) to zeros
4   for epoch t = 1 to T do
5       Shuffle dataset D
6       for each mini-batch B of size B do
            // Forward Pass
7           H(0) <- X_B
8           for l = 1 to L do
9               Z(l) <- H(l-1) W(l) + 1_B b(l)^T
10              H(l) <- sigma(l)(Z(l))
11          Y_hat_B <- H(L)
12          J <- (1/B) * sum over i in B of loss(y_hat(i), y(i))   // Compute Loss
```

Picture: none (an algorithm box).

## Slide 26: Training Algorithm: Mini-Batch SGD (Part 2: BackProp and Update)

Algorithm 2: DFNN Training with Mini-Batch SGD (Part 2: BackProp & Update)

```text
            // Backward Pass (Backpropagation)
13          delta(L) <- dJ/dZ(L)        // Output layer gradient; depends on loss & activation
14          for l = L-1 to 1 do
15              delta(l) <- (delta(l+1) W(l+1)^T) ⊙ sigma'(l)(Z(l))   // Backpropagate through hidden layers
16          for l = 1 to L do
17              dJ/dW(l) <- (1/B) H(l-1)^T delta(l)    // Compute parameter gradients
18              dJ/db(l) <- (1/B) 1_B^T delta(l)
            // Update parameters
19          for l = 1 to L do
20              W(l) <- W(l) - eta dJ/dW(l)
21              b(l) <- b(l) - eta dJ/db(l)
```

In TeX, lines 13 to 18:

$$\boldsymbol{\delta}^{(L)} \leftarrow \frac{\partial J}{\partial \mathbf{Z}^{(L)}}, \qquad \boldsymbol{\delta}^{(\ell)} \leftarrow \left(\boldsymbol{\delta}^{(\ell+1)} \mathbf{W}^{(\ell+1)T}\right) \odot \sigma'^{(\ell)}(\mathbf{Z}^{(\ell)})$$

$$\frac{\partial J}{\partial \mathbf{W}^{(\ell)}} \leftarrow \frac{1}{B} \mathbf{H}^{(\ell-1)T} \boldsymbol{\delta}^{(\ell)}, \qquad \frac{\partial J}{\partial \mathbf{b}^{(\ell)}} \leftarrow \frac{1}{B} \mathbf{1}_B^T \boldsymbol{\delta}^{(\ell)}$$

Note: slide 32 already puts the $\frac{1}{B}$ inside $\boldsymbol{\delta}^{(L)}$, and lines 17
and 18 divide by $B$ again. The deck does not remark on this.

Picture: none (an algorithm box).

## Slide 27: Table of Contents

Section divider: 4 Training DFNN.

## Slide 28: Forward Pass: Computing Predictions

Given input $\mathbf{x} \in \mathbb{R}^d$, compute output $\hat{\mathbf{y}} \in \mathbb{R}^K$.

$$\mathbf{z}^{(1)} = \mathbf{h}^{(0)} \mathbf{W}^{(1)} + \mathbf{b}^{(1)} \qquad \mathbf{h}^{(1)} = \sigma^{(1)}(\mathbf{z}^{(1)})$$

Picture: a chain of boxes, $\mathbf{h}^{(0)} = \mathbf{x} \to \mathbf{h}^{(1)} \to
\mathbf{h}^{(2)} \to \cdots \to \mathbf{h}^{(L)} = \hat{\mathbf{y}}$, with each arrow
labelled by the parameters it uses: $\mathbf{W}^{(1)}, \mathbf{b}^{(1)}$, then
$\mathbf{W}^{(2)}, \mathbf{b}^{(2)}$, up to $\mathbf{W}^{(L)}, \mathbf{b}^{(L)}$. The two
formulas above sit under the first step. Not worth keeping (easy to redraw).

## Slide 29: Forward Pass Algorithm

Algorithm 3: Forward Propagation

**Input:** input $\mathbf{x} \in \mathbb{R}^d$, parameters $\{\mathbf{W}^{(\ell)}, \mathbf{b}^{(\ell)}\}_{\ell=1}^{L}$.
**Output:** prediction $\hat{\mathbf{y}} \in \mathbb{R}^K$, all activations $\{\mathbf{h}^{(\ell)}\}_{\ell=0}^{L}$.

```text
    // Initialize with input
1   h(0) <- x
    // Forward through all layers
2   for l = 1 to L do
        // Linear transformation
3       z(l) <- h(l-1) W(l) + b(l)
        // Non-linear activation
4       h(l) <- sigma(l)(z(l))
        // Store activations for backpropagation
    // Output is final layer activation
5   y_hat <- h(L)
6   return y_hat, {h(l), z(l)} for l = 1..L
```

Picture: none (an algorithm box).

## Slide 30: Forward Pass: Vectorized for Mini-Batch

For mini-batch $\mathbf{X}_{\mathcal{B}} \in \mathbb{R}^{B \times d}$:

$$\text{Initialize: } \mathbf{H}^{(0)} = \mathbf{X}_{\mathcal{B}} \in \mathbb{R}^{B \times d} \tag{30}$$

For each layer $\ell = 1, \ldots, L$:

$$\mathbf{Z}^{(\ell)} = \mathbf{H}^{(\ell-1)} \mathbf{W}^{(\ell)} + \mathbf{1}_B \mathbf{b}^{(\ell)T} \in \mathbb{R}^{B \times n_\ell} \tag{31}$$

$$\mathbf{H}^{(\ell)} = \sigma^{(\ell)}(\mathbf{Z}^{(\ell)}) \in \mathbb{R}^{B \times n_\ell} \tag{32}$$

Output predictions:

$$\hat{\mathbf{Y}}_{\mathcal{B}} = \mathbf{H}^{(L)} \in \mathbb{R}^{B \times K} \tag{33}$$

Computational complexity:

$$O\left(B \sum_{\ell=1}^{L} n_{\ell-1} n_\ell\right) \text{ per forward pass} \tag{34}$$

Picture: none.

## Slide 31: Loss Computation

After the forward pass, compute the loss for the mini-batch:

$$\text{Per-example loss: } \ell^{(i)} = \ell(\hat{\mathbf{y}}^{(i)}, \mathbf{y}^{(i)}) \tag{35}$$

$$\text{Average loss over mini-batch: } J = \frac{1}{B} \sum_{i=1}^{B} \ell^{(i)} \tag{36}$$

Common loss functions:

- Regression: $\text{MSE} = \frac{1}{2} \|\hat{\mathbf{y}}^{(i)} - \mathbf{y}^{(i)}\|^2$
- Binary classification: $\text{BCE} = -[y^{(i)} \log(\hat{y}^{(i)}) + (1 - y^{(i)}) \log(1 - \hat{y}^{(i)})]$
- Multi-class: $\text{CCE} = -\sum_{k=1}^{C} y_k^{(i)} \log(\hat{y}_k^{(i)})$

This loss quantifies how wrong our predictions are.

Picture: none.

## Slide 32: Output Layer Gradient

First step of backpropagation: compute the gradient with respect to the output layer
pre-activation.

Output layer gradient:

$$\boldsymbol{\delta}^{(L)} = \frac{\partial J}{\partial \mathbf{Z}^{(L)}} \in \mathbb{R}^{B \times K} \tag{37}$$

For common loss-activation pairs (for all 3, the output gradient is the same):

1. MSE + Identity (regression)
2. BCE + Sigmoid (binary classification)
3. CCE + Softmax (multi-class classification)

$$\boldsymbol{\delta}^{(L)} = \frac{1}{B} (\hat{\mathbf{Y}} - \mathbf{Y}) \tag{38}$$

Notice the elegant form when loss and activation are paired correctly!

Picture: none.

## Slide 33: Backpropagation: The Key Algorithm

**Purpose.** Backpropagation efficiently computes gradients of the loss with respect to all
parameters by applying the chain rule backward through the network.

Key insight: use the chain rule recursively.

Notation: define the error signal for layer $\ell$:

$$\boldsymbol{\delta}^{(\ell)} = \frac{\partial J}{\partial \mathbf{Z}^{(\ell)}} \in \mathbb{R}^{B \times n_\ell} \tag{39}$$

Two main steps:

1. Backpropagate error signals: $\boldsymbol{\delta}^{(L)} \to \boldsymbol{\delta}^{(L-1)} \to \cdots \to \boldsymbol{\delta}^{(1)}$
2. Compute parameter gradients using the error signals

Picture: none.

## Slide 34: Backpropagating Error Signals

Given: $\boldsymbol{\delta}^{(\ell+1)} = \dfrac{\partial J}{\partial \mathbf{Z}^{(\ell+1)}}$. Compute: $\boldsymbol{\delta}^{(\ell)} = \dfrac{\partial J}{\partial \mathbf{Z}^{(\ell)}}$.

Chain rule:

$$\boldsymbol{\delta}^{(\ell)} = \frac{\partial J}{\partial \mathbf{Z}^{(\ell)}} = \frac{\partial J}{\partial \mathbf{H}^{(\ell)}} \frac{\partial \mathbf{H}^{(\ell)}}{\partial \mathbf{Z}^{(\ell)}} \tag{40}$$

Derivation:

$$\frac{\partial J}{\partial \mathbf{H}^{(\ell)}} = \frac{\partial J}{\partial \mathbf{Z}^{(\ell+1)}} \frac{\partial \mathbf{Z}^{(\ell+1)}}{\partial \mathbf{H}^{(\ell)}} = \boldsymbol{\delta}^{(\ell+1)} \mathbf{W}^{(\ell+1)T} \tag{41}$$

$$\frac{\partial \mathbf{H}^{(\ell)}}{\partial \mathbf{Z}^{(\ell)}} = \sigma'^{(\ell)}(\mathbf{Z}^{(\ell)}) \quad \text{(element-wise derivative)} \tag{42}$$

Backpropagation equation (boxed on the slide):

$$\boldsymbol{\delta}^{(\ell)} = \left(\boldsymbol{\delta}^{(\ell+1)} \mathbf{W}^{(\ell+1)T}\right) \odot \sigma'^{(\ell)}(\mathbf{Z}^{(\ell)}) \tag{43}$$

where $\odot$ denotes element-wise multiplication (the Hadamard product).

Picture: none.

## Slide 35: Computing Parameter Gradients

Given the error signal $\boldsymbol{\delta}^{(\ell)}$, compute the gradients with respect to
the parameters:

$$\text{Weight gradient: } \frac{\partial J}{\partial \mathbf{W}^{(\ell)}} = \frac{\partial J}{\partial \mathbf{Z}^{(\ell)}} \frac{\partial \mathbf{Z}^{(\ell)}}{\partial \mathbf{W}^{(\ell)}} = \frac{1}{B} \mathbf{H}^{(\ell-1)T} \boldsymbol{\delta}^{(\ell)} \in \mathbb{R}^{n_{\ell-1} \times n_\ell} \tag{44}$$

$$\text{Bias gradient: } \frac{\partial J}{\partial \mathbf{b}^{(\ell)}} = \frac{\partial J}{\partial \mathbf{Z}^{(\ell)}} \frac{\partial \mathbf{Z}^{(\ell)}}{\partial \mathbf{b}^{(\ell)}} = \frac{1}{B} \mathbf{1}_B^T \boldsymbol{\delta}^{(\ell)} \in \mathbb{R}^{n_\ell} \tag{45}$$

where $\mathbf{1}_B \in \mathbb{R}^{B \times 1}$ is a vector of ones.

Key: the error signal $\boldsymbol{\delta}^{(\ell)}$ is shared by both the weight and the bias
gradients!

Picture: none.

## Slide 36: Backpropagation Algorithm

Algorithm 4: Backpropagation

**Input:** loss $J$, activations $\{\mathbf{H}^{(\ell)}, \mathbf{Z}^{(\ell)}\}_{\ell=1}^{L}$, weights $\{\mathbf{W}^{(\ell)}\}_{\ell=1}^{L}$.
**Output:** gradients $\left\{\frac{\partial J}{\partial \mathbf{W}^{(\ell)}}, \frac{\partial J}{\partial \mathbf{b}^{(\ell)}}\right\}_{\ell=1}^{L}$.

```text
    // Compute output layer error signal
1   delta(L) <- dJ/dZ(L)          // Depends on loss function
    // Backpropagate error signals
2   for l = L-1 to 1 do
3       delta(l) <- (delta(l+1) W(l+1)^T) ⊙ sigma'(l)(Z(l))
    // Compute parameter gradients
4   for l = 1 to L do
5       dJ/dW(l) <- (1/B) H(l-1)^T delta(l)
6       dJ/db(l) <- (1/B) 1_B^T delta(l)
7   return {dJ/dW(l), dJ/db(l)} for l = 1..L
```

Picture: none (an algorithm box).

## Slide 37: Activation Function Derivatives

Common activation derivatives (for backpropagation):

1. Sigmoid:

$$\sigma(z) = \frac{1}{1 + e^{-z}} \qquad \sigma'(z) = \sigma(z)(1 - \sigma(z)) \tag{46}$$

2. Tanh:

$$\tanh(z) = \frac{e^z - e^{-z}}{e^z + e^{-z}} \qquad \tanh'(z) = 1 - \tanh^2(z) \tag{47}$$

3. ReLU:

$$\operatorname{ReLU}(z) = \max(0, z) \qquad \operatorname{ReLU}'(z) = \begin{cases} 1 & \text{if } z > 0 \\ 0 & \text{if } z \le 0 \end{cases} \tag{48}$$

Picture: none.

## Slide 38: Computational Efficiency of Backpropagation

Why backpropagation is efficient:

Naive approach: compute each $\frac{\partial J}{\partial W_{ij}^{(\ell)}}$ independently.

- Requires one forward pass per parameter
- Complexity: $O(P \times C_{\text{forward}})$ where $P$ = total parameters
- For millions of parameters, this is intractable!

Backpropagation: reuses intermediate computations.

- One forward pass + one backward pass
- Complexity: $O(C_{\text{forward}} + C_{\text{backward}}) \approx 2 \times O(C_{\text{forward}})$
- The backward pass has the same complexity as the forward pass

Speedup: $\frac{P}{2}$ (e.g. $\sim 100{,}000\times$ for $P = 200{,}000$).

Key insight: dynamic programming via the chain rule!

Picture: none.

## Slide 39: Parameter Update Step

After computing gradients, update all parameters.

For each layer $\ell = 1, \ldots, L$ (vector form for a single example):

$$\mathbf{W}^{(\ell)} \leftarrow \mathbf{W}^{(\ell)} - \eta\, \mathbf{h}^{(\ell-1)T} \boldsymbol{\delta}^{(\ell)} \tag{49}$$

$$\mathbf{b}^{(\ell)} \leftarrow \mathbf{b}^{(\ell)} - \eta\, \boldsymbol{\delta}^{(\ell)} \tag{50}$$

where $\eta > 0$ is the learning rate.

This moves the parameters in the direction that reduces the loss!

Picture: none.

## Slide 40: Table of Contents

Section divider: 5 Making Predictions.

## Slide 41: Using Trained DFNN for Prediction

After training, prediction is simply forward propagation.

Input: new example $\mathbf{x}_{\text{new}} \in \mathbb{R}^d$.

Process:

1. Initialize: $\mathbf{h}^{(0)} = \mathbf{x}_{\text{new}}$
2. For $\ell = 1$ to $L$:

$$\mathbf{z}^{(\ell)} = \mathbf{h}^{(\ell-1)} \mathbf{W}^{(\ell)} + \mathbf{b}^{(\ell)} \tag{51}$$

$$\mathbf{h}^{(\ell)} = \sigma^{(\ell)}(\mathbf{z}^{(\ell)}) \tag{52}$$

3. Output: $\hat{\mathbf{y}}_{\text{new}} = \mathbf{h}^{(L)}$

Interpretation depends on the task:

- Regression: $\hat{y}_{\text{new}}$ is the predicted continuous value
- Binary classification: $\hat{y}_{\text{new}} > 0.5 \Rightarrow$ class 1, else class 0
- Multi-class: $\arg\max_k \hat{y}_{k,\text{new}}$ is the predicted class

Picture: none.

## Slide 42: Batch Prediction

Efficiently predict for multiple examples.

Input: test set $\mathbf{X}_{\text{test}} \in \mathbb{R}^{N_{\text{test}} \times d}$.

Vectorized forward pass:

$$\mathbf{H}^{(0)} = \mathbf{X}_{\text{test}} \tag{53}$$

$$\mathbf{Z}^{(\ell)} = \mathbf{H}^{(\ell-1)} \mathbf{W}^{(\ell)} + \mathbf{1}_{N_{\text{test}}} \mathbf{b}^{(\ell)T} \tag{54}$$

$$\mathbf{H}^{(\ell)} = \sigma^{(\ell)}(\mathbf{Z}^{(\ell)}) \tag{55}$$

$$\hat{\mathbf{Y}}_{\text{test}} = \mathbf{H}^{(L)} \in \mathbb{R}^{N_{\text{test}} \times K} \tag{56}$$

Advantages:

- Efficient matrix operations (GPU acceleration)
- All predictions in one forward pass
- Essential for large-scale deployment

Picture: none.

## Slide 43: Table of Contents

Section divider: 6 Impact of Depth and Width.

## Slide 44: Network Depth vs Width

Two ways to increase model capacity.

Depth (more layers). Properties:

- Hierarchical features
- More expressive
- Better generalization

Width (more units per layer). Properties:

- More parallel features
- Higher capacity
- Risk of overfitting

Picture: two small sketches. Depth: five pink circles in a row with an arrow under them
labelled "Deep". Width: four lilac circles in a column with a downward arrow labelled
"Wide". Not worth keeping.

## Slide 45: Why Depth Matters?

Deep networks learn hierarchical representations.

Picture: three stacked boxes joined by downward arrows, from "Simple" to "Complex":
"Low-level features (edges, textures)" $\to$ "Mid-level features (parts, shapes)" $\to$
"High-level features (objects, concepts)". A red callout beside them: "Deep networks can
represent exponentially more functions than shallow ones with the same number of
parameters!" Not worth keeping (text only, in boxes).

Example: image classification.

- Layer 1: detect edges and colors
- Layer 2: combine into textures and simple shapes
- Layer 3: recognize object parts (eyes, wheels)
- Layer 4+: identify complete objects (faces, cars)

## Slide 46: Universal Approximation Theorem

**Theorem (Cybenko, 1989; Hornik et al., 1989).** A feed-forward network with a single
hidden layer containing a finite number of neurons can approximate any continuous function
on a compact subset of $\mathbb{R}^n$, given an appropriate activation function.

What this means:

- Theoretically, even shallow networks are powerful
- BUT: they may require exponentially many hidden units
- Deep networks are much more parameter-efficient

Practice:

- Deep networks learn better representations
- Achieve better performance with fewer parameters
- Generalize better to new data

A callout box: "Depth enables efficient learning of hierarchical structure!"

Picture: none beyond the callout.

## Slide 47: Challenges with Very Deep Networks

Problems that arise with increasing depth:

1. Vanishing gradients:
   - Gradients become exponentially small in early layers
   - The network fails to learn useful features
   - Solution: ReLU activations, careful initialization, normalization
2. Exploding gradients:
   - Gradients become exponentially large
   - Causes numerical instability (NaN or Inf values)
   - Solution: gradient clipping, proper initialization
3. Degradation problem:
   - Very deep networks are harder to optimize
   - Training error may increase with depth
   - Solution: residual connections (ResNets), skip connections

Picture: none.

## Slide 48: Table of Contents

Section divider: 7 DFNN Architecture Design.

## Slide 49: Design Considerations

Key decisions when designing a DFNN:

1. Number of layers $L$: how deep should the network be?
2. Units per layer $n_1, n_2, \ldots, n_L$: how wide should each layer be?
3. Activation functions $\sigma^{(\ell)}$: which non-linearity for each layer?
4. Output layer design: depends on the task (regression vs classification)
5. Regularization: how to prevent overfitting?

No universal answer: it depends on the problem, the data, and the computational resources!

Picture: none.

## Slide 50: Output Layer Design

The output layer depends on the task.

1. Regression (continuous values):
   - Units: $K$ = dimension of output
   - Activation: identity (linear)
   - Loss: Mean Squared Error (MSE)
2. Binary classification (2 classes):
   - Units: $K = 1$
   - Activation: sigmoid $\sigma(z) = \frac{1}{1 + e^{-z}}$
   - Loss: Binary Cross-Entropy (BCE)
3. Multi-class classification ($C$ classes):
   - Units: $K = C$
   - Activation: softmax $\operatorname{softmax}(\mathbf{z})_k = \dfrac{e^{z_k}}{\sum_{j=1}^{C} e^{z_j}}$
   - Loss: Categorical Cross-Entropy (CCE)

Picture: none.

## Slide 51: General Architecture Guidelines

1. Start simple:
   - Begin with 2 to 3 hidden layers
   - 10 to 100 units per layer (depending on problem scale)
   - Gradually increase complexity if needed
2. Common patterns:
   - Decreasing width: $n_1 > n_2 > \cdots > n_L$ (funnel architecture, compression)
   - Constant width: $n_1 = n_2 = \cdots = n_{L-1}$ (uniform representation)
   - Hourglass: wide $\to$ narrow $\to$ wide (learns compressed representations)
3. Scale with data:
   - More data $\to$ can support larger networks
   - Less data $\to$ keep networks smaller to avoid overfitting

Picture: none.

## Slide 52: Hidden Layer Activation Functions

| Activation | When to use | Avoid when |
|---|---|---|
| ReLU | Default choice. Fast, no vanishing gradient | Very deep networks (dying ReLU) |
| Leaky ReLU | Deep networks. Fixes dying ReLU | Never (safe choice) |
| Tanh | Small networks. Zero-centered | Very deep networks (vanishing gradient) |
| Sigmoid | Avoid for hidden layers (only for binary output) | Hidden layers (strong saturation) |

Modern recommendation:

- Default: ReLU for hidden layers
- Alternative: Leaky ReLU, ELU for very deep networks
- Avoid: sigmoid or tanh in hidden layers (unless there is a specific reason)

Picture: none beyond the table.

## Slide 53: Regularization Techniques

Prevent overfitting with:

1. L2 Regularization (Weight Decay)
2. Dropout
3. Early Stopping
4. Batch Normalization

Note: you will learn about this in Module 10 and 11.

(Each item ends in a colon with nothing after it on the slide.)

Picture: none.

## Slide 54: Table of Contents

Section divider: 8 Implementation Tips.

## Slide 55: Parameter Initialization

Proper initialization is critical for training success!

- Bad: zero initialization (red cross)
- Good: random initialization (green tick)
  - Xavier/Glorot initialization for sigmoid or tanh
  - He initialization for ReLU
  - Biases: initialize to zero, $\mathbf{b}^{(\ell)} = \mathbf{0}$

Note: you will learn about this in Module 10 and 11.

Picture: none.

## Slide 56: Training Hyperparameters to Tune

1. Learning rate $\eta$:
   - Start with $\eta \in \{0.001, 0.01, 0.1\}$
   - Consider adaptive methods (Adam with $\eta = 0.001$)
2. Batch size $B$:
   - Common: $B \in \{32, 64, 128, 256\}$
   - Larger batch $\to$ faster, but may hurt generalization
   - Smaller batch $\to$ better generalization, but slower
   - Limited by GPU memory
3. Number of epochs $T$:
   - Use early stopping based on validation loss
   - Typically 50 to 200 epochs for moderate datasets
   - Monitor for overfitting

Picture: none.

## Slide 57: Feature Preprocessing

Preprocess features before training:

1. Normalization or standardization:
   - Standardization (recommended)
   - Min-max scaling
   - Apply the same transformation to the validation and test sets
2. Handle missing values:
   - Impute with mean, median or mode
   - Or use indicator variables
3. Encode categorical variables:
   - One-hot encoding for nominal categories
   - Ordinal encoding for ordered categories

Picture: none.

## Slide 58: Monitoring Training Progress

Track metrics during training.

What to monitor:

- Training loss (should decrease steadily)
- Validation loss (should decrease, then plateau or increase)
- Training and validation accuracy (for classification)
- Gradient norms (to detect vanishing or exploding gradients)

Picture: loss against epoch. The blue training-loss curve falls steadily. The red
validation-loss curve, above it, falls to a minimum and then rises again; the stretch
after the minimum is marked "Overfitting" with a two-headed arrow, and a dashed vertical
line at the minimum is labelled "Stop here" (early stopping). Worth keeping.

## Slide 59: Diagnosing Training Issues

| Symptom | Diagnosis | Solution |
|---|---|---|
| Loss = NaN or Inf | Numerical instability | Decrease $\eta$, check gradients, normalize inputs |
| Loss not decreasing | Learning rate too small, or a bug | Increase $\eta$, verify gradient computation |
| Loss oscillating | Learning rate too large | Decrease $\eta$, use a learning rate schedule |
| Training loss $\downarrow$, validation loss $\uparrow$ | Overfitting | Add regularization, dropout, more data |
| Both losses high | Underfitting | Increase capacity (wider or deeper), train longer |
| Slow convergence | Poor initialization, or bad features | Use proper init (He or Xavier), normalize features |
| Gradients $\approx 0$ | Vanishing gradients | Use ReLU, better init, batch normalization |
| Gradients $\approx \infty$ | Exploding gradients | Gradient clipping, decrease $\eta$ |

Picture: none beyond the table.

## Slide 60: Debugging Checklist

Before training:

- Features normalized or standardized
- Data split into train, validation and test
- Output layer matches the task (sigmoid for binary, softmax for multi-class)
- Loss function matches the output activation
- Weights initialized properly (not all zeros!)

During training:

- Loss decreasing on the training set
- Validation loss tracked separately
- Gradients neither vanishing nor exploding
- No NaN or Inf values in loss or activations
- Training accuracy improving

Sanity checks:

- Try overfitting a small batch (should reach 0 loss)
- Verify the shapes of all matrices and tensors
- Test the forward pass before adding backprop

Picture: none (the items are checkbox bullets).

## Slide 61: Implementation Best Practices

1. Vectorization:
   - Always use matrix operations, never loops over examples
   - Enables GPU acceleration
2. Modular code:
   - Separate forward pass, loss and backward pass functions
   - Test each component independently
3. Numerical stability:
   - Use stable implementations (e.g. log-sum-exp for softmax)
   - Clip gradients if needed: $\|\nabla\| > \text{threshold}$
   - Monitor for NaN or Inf values
4. Reproducibility:
   - Set random seeds
   - Save hyperparameters
   - Track experiments systematically

Picture: none.

## Slide 62: Table of Contents

Section divider: 9 Summary.

## Slide 63: Key Takeaways

- Non-linearity is essential for learning complex patterns; without it, deep networks
  collapse to linear models.
- DFNN = stacked layers with non-linear activations, enabling hierarchical feature
  learning.
- Four components: Data, Model (architecture), Objective (loss), Learning
  (backpropagation + SGD).
- Backpropagation efficiently computes gradients using the chain rule; it enables training
  deep networks.
- Depth enables learning hierarchical features and improves expressiveness.
- Width increases capacity within each layer but requires more data.
- Proper initialization, normalization and regularization are critical for successful
  training.
- ReLU is the default activation for hidden layers; use task-specific activations for the
  output.

Picture: none.

## Slide 64: The Power of Deep Learning

Picture: a chain $\mathbf{x}$ (Raw Input) $\xrightarrow{\mathbf{W}^{(1)}}$
$\mathbf{h}^{(1)}$ (Features) $\xrightarrow{\mathbf{W}^{(2)}}$ $\mathbf{h}^{(2)}$
(Patterns) $\xrightarrow{\mathbf{W}^{(3)}}$ $\mathbf{h}^{(3)}$ (Concepts)
$\xrightarrow{\mathbf{W}^{(4)}}$ $\hat{\mathbf{y}}$ (Prediction), with the caption
"Learns hierarchical representations automatically from data through gradient-based
optimization". Not worth keeping.

Deep learning has revolutionized:

- Computer vision (object detection, segmentation)
- Natural language processing (translation, generation)
- Speech recognition and synthesis
- Game playing (Go, Chess, StarCraft)
- Scientific discovery (protein folding, drug discovery)

## Slide 65: What Next?

Specialized architectures:

- Convolutional Neural Networks (CNNs): for images and spatial data
- Recurrent Neural Networks (RNNs): for sequences and time series
- Transformers: for attention-based models (GPT, BERT)
- Graph Neural Networks: for graph-structured data

Advanced topics:

- Optimization algorithms (Adam, RMSprop, AdaGrad)
- Advanced regularization (Dropout, Batch Normalization)
- Transfer learning and pre-training
- Model interpretability and explainability
- Efficient inference and model compression

DFNNs are the foundation: master them first!

Picture: none.

## Slide 66: To become Proficient

1. Implement from scratch:
   - Write the forward pass and backpropagation by hand
   - Verify with gradient checking
   - Train on simple datasets (XOR, MNIST)
2. Use frameworks effectively:
   - PyTorch, TensorFlow and JAX handle backprop automatically
   - But understanding the math makes debugging easier
   - Focus on architecture design and hyperparameter tuning
3. Experiment and iterate:
   - Start simple, gradually increase complexity
   - Track experiments systematically
   - Learn from failures (most time is spent debugging!)
4. Study successful architectures:
   - Read papers, examine code implementations
   - Understand design choices and motivations

Picture: none.

## Slide 67: References

- Goodfellow et al. "Deep Learning", Chapter 6. http://www.deeplearningbook.org/
- Zhang et al. "Dive into Deep Learning", Chapters 4, 5. https://d2l.ai/
- Nielsen, M. "Neural Networks and Deep Learning". http://neuralnetworksanddeeplearning.com/

Picture: none.

**Pictures worth keeping:** 5, 6, 8, 11, 18, 58. Copied to `slides/` as
`slide-05-xor-points.png`, `slide-06-single-line-fails.png`,
`slide-08-hidden-space-separable.png`, `slide-11-activation-curves.png`,
`slide-18-dfnn-architecture.png`, `slide-58-loss-curves-early-stopping.png` (whole pages,
rendered at 1600 by 900).
