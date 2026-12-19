# Week 6 materials: the numerical deck, the class notes and the neural modelling guide

Typed out from the three other files shared for the week 6 class (2026-12-06) on deep
feedforward neural networks (module 5). The main deck, `module5-dfnn.pdf`, is in
`slides.md`.

- `module5-dfnn-numerical.pdf`: a LaTeX Beamer deck of 81 pages of worked numerical
  problems. Each page was rendered and its text extracted; the pages with matrices,
  diagrams and plots were looked at as pictures, and the matrices below were read from the
  pictures.
- `dfnn-class-notes.pdf`: 15 typed A4 pages of class notes on module 5, ending in a full
  worked example. Text extracted, every page looked at.
- `neural-modelling.docx`: a Word document of analogies, the XOR network with fixed
  weights, and a one-neuron backpropagation example. Text read from `word/document.xml`;
  the 37 pictures in `word/media/` were checked (they are handwritten ink marks, see that
  section).

Notes on this copy:

- The numerical deck's footer reads "Deep Neural Network | N / 82" on every page, though
  the PDF has 81 pages. The footer and the faint BITS crest are not repeated below.
- The class notes' last line names the author of the module 5 deck, and the docx's file
  properties name its author. Both names are left out.
- The numerical deck writes column vectors and $z = Wx + b$, with $W^{[l]}$ of shape
  (outputs by inputs). The main deck (`slides.md`) uses row vectors and $z = hW + b$. The
  class notes give weights "from" each input, which matches the main deck.
- Checks made while typing: every number in the class notes' worked example was
  recomputed and matches. The few slips found in the numerical deck are flagged where they
  occur, marked "Check:".

# module5-dfnn-numerical.pdf

## Page 1: Deep Neural Network, Module # 5: DFNN Numerical

DEEP NEURAL NETWORK. MODULE # 5: DFNN NUMERICAL. DNN Team, BITS Pilani WILP.

Picture: title page. Not worth keeping.

## Page 2: Table of Contents

1. Complete Neural Network Training
2. Gradient Flow
3. Design a Neural Network
4. Activation Functions
5. Loss Functions and Their Derivatives
6. Comparison and Summary

(The same list returns as a section divider on pages 32, 35, 43, 62 and 77.)

## Page 3: Numerical Problem: Forward Propagation

**Problem:** Consider a simple 2-layer neural network with the following parameters.
Calculate the forward propagation step by step.

Network architecture:

- Input layer: 2 neurons
- Hidden layer: 3 neurons (ReLU activation)
- Output layer: 2 neurons (sigmoid activation)

Given parameters:

$$x = \begin{bmatrix} 1.0 \\ 0.5 \end{bmatrix}, \quad W^{[1]} = \begin{bmatrix} 0.5 & 0.2 \\ -0.3 & 0.8 \\ 0.1 & -0.4 \end{bmatrix}, \quad b^{[1]} = \begin{bmatrix} 0.1 \\ -0.2 \\ 0.3 \end{bmatrix}$$

$$W^{[2]} = \begin{bmatrix} 0.4 & -0.1 & 0.6 \\ 0.2 & 0.7 & -0.3 \end{bmatrix}, \quad b^{[2]} = \begin{bmatrix} 0.2 \\ -0.1 \end{bmatrix}$$

## Page 4: Forward Prop: Step 0, Initial Network

Picture: the 2-3-2 network. Input nodes $x_1 = 1.0$, $x_2 = 0.5$; hidden nodes $h_1, h_2,
h_3$; output nodes $o_1, o_2$; the target $y = [1, 0]^T$ beside the outputs; the given
$W^{[1]}, b^{[1]}, W^{[2]}, b^{[2]}$ repeated underneath. Caption: "Ready to compute
forward propagation!"

## Page 5: Solution: Forward Prop, Layer 1

Step 1: calculate $z^{[1]} = W^{[1]} x + b^{[1]}$.

$$z^{[1]} = \begin{bmatrix} 0.5 & 0.2 \\ -0.3 & 0.8 \\ 0.1 & -0.4 \end{bmatrix} \begin{bmatrix} 1.0 \\ 0.5 \end{bmatrix} + \begin{bmatrix} 0.1 \\ -0.2 \\ 0.3 \end{bmatrix} = \begin{bmatrix} 0.5(1.0) + 0.2(0.5) \\ -0.3(1.0) + 0.8(0.5) \\ 0.1(1.0) + (-0.4)(0.5) \end{bmatrix} + \begin{bmatrix} 0.1 \\ -0.2 \\ 0.3 \end{bmatrix}$$

$$= \begin{bmatrix} 0.6 \\ 0.1 \\ -0.1 \end{bmatrix} + \begin{bmatrix} 0.1 \\ -0.2 \\ 0.3 \end{bmatrix} = \begin{bmatrix} 0.7 \\ -0.1 \\ 0.2 \end{bmatrix}$$

## Page 6: Forward Prop: Step 1, Computing z[1]

Picture: the network with the hidden layer highlighted, and the same sum,
$z^{[1]} = [0.7, -0.1, 0.2]^T$, in a box underneath.

## Page 7: Solution: Forward Prop, Layer 1 Activation

Step 2: apply the ReLU activation, $a^{[1]} = \operatorname{ReLU}(z^{[1]})$, with
$\operatorname{ReLU}(x) = \max(0, x)$.

$$a^{[1]} = \operatorname{ReLU} \begin{bmatrix} 0.7 \\ -0.1 \\ 0.2 \end{bmatrix} = \begin{bmatrix} \max(0, 0.7) \\ \max(0, -0.1) \\ \max(0, 0.2) \end{bmatrix} = \begin{bmatrix} 0.7 \\ 0.0 \\ 0.2 \end{bmatrix}$$

Hidden layer activation: $a^{[1]} = [0.7, 0.0, 0.2]^T$.

## Page 8: Forward Prop: Step 2, Applying ReLU Activation

Picture: the network with each hidden node labelled: $h_1$: $z = 0.7$, $a = 0.7$;
$h_2$: $z = -0.1$, $a = 0.0$ (drawn in red); $h_3$: $z = 0.2$, $a = 0.2$. Blue arrows go
from $h_1$ and $h_3$ to the outputs; $h_2$'s arrows are greyed out. Box: "Neuron 2 is
**dead** ($z < 0$)". Worth keeping: it shows a dead ReLU neuron cutting its connections.

## Page 9: Solution: Forward Prop, Layer 2

Step 3: calculate $z^{[2]} = W^{[2]} a^{[1]} + b^{[2]}$.

$$z^{[2]} = \begin{bmatrix} 0.4 & -0.1 & 0.6 \\ 0.2 & 0.7 & -0.3 \end{bmatrix} \begin{bmatrix} 0.7 \\ 0.0 \\ 0.2 \end{bmatrix} + \begin{bmatrix} 0.2 \\ -0.1 \end{bmatrix} = \begin{bmatrix} 0.4(0.7) + (-0.1)(0.0) + 0.6(0.2) \\ 0.2(0.7) + 0.7(0.0) + (-0.3)(0.2) \end{bmatrix} + \begin{bmatrix} 0.2 \\ -0.1 \end{bmatrix}$$

$$= \begin{bmatrix} 0.28 + 0 + 0.12 \\ 0.14 + 0 - 0.06 \end{bmatrix} + \begin{bmatrix} 0.2 \\ -0.1 \end{bmatrix} = \begin{bmatrix} 0.4 + 0.2 \\ 0.08 - 0.1 \end{bmatrix} = \begin{bmatrix} 0.6 \\ -0.02 \end{bmatrix}$$

## Page 10: Forward Prop: Step 3, Computing z[2]

Picture: the network with hidden values 0.7, 0.0, 0.2 on $h_1, h_2, h_3$ and the output
layer highlighted; the same sum in a box, $z^{[2]} = [0.6, -0.02]^T$.

## Page 11: Solution: Forward Prop, Output Layer

Step 4: apply the sigmoid activation, $a^{[2]} = \sigma(z^{[2]})$, with
$\sigma(x) = \frac{1}{1 + e^{-x}}$.

$$a^{[2]} = \sigma \begin{bmatrix} 0.6 \\ -0.02 \end{bmatrix} = \begin{bmatrix} \frac{1}{1 + e^{-0.6}} \\ \frac{1}{1 + e^{0.02}} \end{bmatrix} = \begin{bmatrix} 0.646 \\ 0.495 \end{bmatrix}$$

## Page 12: Forward Prop: Step 4, Applying Sigmoid Activation

Picture: the network with outputs $o_1$: $z = 0.6$, $\hat{y}_1 = 0.646$ and $o_2$:
$z = -0.02$, $\hat{y}_2 = 0.495$, beside the target $y = [1, 0]^T$. Caption: "Forward
propagation complete! Prediction: $\hat{y} = [0.646, 0.495]^T$".

## Page 13: Computational Graph: Forward Propagation

Picture: the forward pass as a computational graph, left to right. Layer 1: $x$ and
$W^{[1]}$ go into a $\times$ node giving $W^{[1]}x$; that and $b^{[1]}$ go into a $+$ node
giving $z^{[1]}$; then a ReLU box gives $a^{[1]}$. Layer 2: $a^{[1]}$ and $W^{[2]}$ into
$\times$, then $+ b^{[2]}$, giving $z^{[2]}$; a Sigmoid box gives $a^{[2]}$. The numbers
are written under each node: $x = [1.0, 0.5]$, $z^{[1]} = [0.7, -0.1, 0.2]$,
$a^{[1]} = [0.7, 0.0, 0.2]$, $z^{[2]} = [0.6, -0.02]$, $a^{[2]} = [0.646, 0.495]$.
Worth keeping.

## Page 14: Numerical Problem: Backward Propagation

**Problem:** using the previous network, calculate the backward propagation.

Given:

- Forward propagation results from the previous problem
- Target output: $y = [1, 0]^T$
- Loss function: binary cross-entropy (BCE)

Calculate the gradients $\frac{\partial L}{\partial W^{[2]}}$, $\frac{\partial L}{\partial b^{[2]}}$, $\frac{\partial L}{\partial W^{[1]}}$ and $\frac{\partial L}{\partial b^{[1]}}$.

## Page 15: Solution: Backward Propagation, Loss

Step 1: calculate the binary cross-entropy loss, for $a^{[2]} = [0.646, 0.495]^T$ and
$y = [1, 0]^T$.

BCE loss formula:

$$L = -\frac{1}{n} \sum_{i=1}^{n} \left[ y_i \log(a_i^{[2]}) + (1 - y_i) \log(1 - a_i^{[2]}) \right]$$

$$L = -\frac{1}{2} \left[ 1 \cdot \log(0.646) + (1 - 1) \cdot \log(1 - 0.646) + 0 \cdot \log(0.495) + (1 - 0) \cdot \log(1 - 0.495) \right]$$

$$= -\frac{1}{2} \left[ \log(0.646) + \log(0.505) \right] = -\frac{1}{2} \left[ -0.437 + (-0.683) \right] = 0.560$$

(Natural logarithms.)

## Page 16: Computing Loss

Picture: the network with outputs 0.646 and 0.495 feeding a loss node $L = 0.560$, next to
the target $y = [1, 0]^T$; the same formula underneath. Caption: "Now we backpropagate to
update weights!"

## Page 17: Solution: BackProp, Output Layer Error

Step 2: calculate the output layer error $\delta^{[2]}$:

$$\frac{\partial L}{\partial z^{[2]}} = \delta^{[2]} = a^{[2]} - y = \begin{bmatrix} 0.646 \\ 0.495 \end{bmatrix} - \begin{bmatrix} 1 \\ 0 \end{bmatrix} = \begin{bmatrix} -0.354 \\ 0.495 \end{bmatrix}$$

Check: the loss on page 15 is averaged over the two outputs ($\frac{1}{2}$ in front), so
strictly $\partial L / \partial z^{[2]} = \frac{1}{2}(a^{[2]} - y)$. The deck drops the
$\frac{1}{2}$ here and uses $a^{[2]} - y$ for the rest of the problem.

## Page 18: Back-Prop Step 1, Output Layer Error

Picture: the output nodes with $\hat{y}_1 = 0.646$, $\delta_1 = -0.354$ and
$\hat{y}_2 = 0.495$, $\delta_2 = 0.495$, the loss node and target beside them; the same
subtraction in a box.

## Page 19: Solution: Backward Prop, Output Layer Gradients

Step 3: calculate the gradients for the output layer. Recall $a^{[1]} = [0.7, 0.0, 0.2]^T$.

$$\frac{\partial L}{\partial W^{[2]}} = \delta^{[2]} (a^{[1]})^T = \begin{bmatrix} -0.354 \\ 0.495 \end{bmatrix} \begin{bmatrix} 0.7 & 0.0 & 0.2 \end{bmatrix} = \begin{bmatrix} -0.354 \times 0.7 & -0.354 \times 0.0 & -0.354 \times 0.2 \\ 0.495 \times 0.7 & 0.495 \times 0.0 & 0.495 \times 0.2 \end{bmatrix}$$

$$= \begin{bmatrix} -0.248 & 0.000 & -0.071 \\ 0.347 & 0.000 & 0.099 \end{bmatrix}$$

$$\frac{\partial L}{\partial b^{[2]}} = \delta^{[2]} = \begin{bmatrix} -0.354 \\ 0.495 \end{bmatrix}$$

## Page 20: Back-Prop: Step 2, Output Layer Gradients

Picture: hidden nodes (0.7, 0.0, 0.2) joined to output nodes ($\delta = -0.354$,
$\delta = 0.495$), with the connections highlighted as "Computing
$\partial L / \partial W^{[2]}$"; the same two results in a box.

## Page 21: Solution: BackProp, Hidden Layer Error

Step 4: calculate the hidden layer error $\delta^{[1]}$. Backpropagate the error to the
hidden layer:

$$\delta^{[1]} = (W^{[2]})^T \delta^{[2]} \odot g'^{[1]}(z^{[1]})$$

$$(W^{[2]})^T \delta^{[2]} = \begin{bmatrix} 0.4 & 0.2 \\ -0.1 & 0.7 \\ 0.6 & -0.3 \end{bmatrix} \begin{bmatrix} -0.354 \\ 0.495 \end{bmatrix} = \begin{bmatrix} 0.4(-0.354) + 0.2(0.495) \\ -0.1(-0.354) + 0.7(0.495) \\ 0.6(-0.354) + (-0.3)(0.495) \end{bmatrix}$$

$$= \begin{bmatrix} -0.142 + 0.099 \\ 0.035 + 0.347 \\ -0.212 - 0.149 \end{bmatrix} = \begin{bmatrix} -0.043 \\ 0.382 \\ -0.361 \end{bmatrix}$$

## Page 22: Back-Prop: Step 3, Backprop to Hidden Layer

Picture: the output errors ($-0.354$, $0.495$) flowing back along the connections to the
hidden nodes, which are labelled with $(W^{[2]})^T \delta$: $h_1$: $-0.043$, $h_2$:
$0.382$, $h_3$: $-0.361$. The same product in a box.

## Page 23: Solution: BackProp, Hidden Layer Error (continued)

Step 4 (continued): the ReLU derivative at $z^{[1]}$:

$$g'^{[1]}(z^{[1]}) = \begin{bmatrix} 1 & (\text{since } z_1^{[1]} = 0.7 > 0) \\ 0 & (\text{since } z_2^{[1]} = -0.1 \le 0) \\ 1 & (\text{since } z_3^{[1]} = 0.2 > 0) \end{bmatrix}$$

Error to layer 1:

$$\delta^{[1]} = (W^{[2]})^T \delta^{[2]} \odot g'^{[1]}(z^{[1]}) = \begin{bmatrix} -0.043 \\ 0.382 \\ -0.361 \end{bmatrix} \odot \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix} = \begin{bmatrix} -0.043 \\ 0.000 \\ -0.361 \end{bmatrix}$$

## Page 24: Back-Prop: Step 4, Apply ReLU Derivative

Picture: the hidden nodes with "before" and after values: $h_1$: before $-0.043$,
$\delta_1 = -0.043$; $h_2$ (red): before $0.382$, $\delta_2 = 0.0$; $h_3$: before
$-0.361$, $\delta_3 = -0.361$. Box: the same Hadamard product, and "Dead neuron gradient =
0 (no update!)". Worth keeping: it shows the dead neuron's large incoming error (0.382)
being wiped out.

## Page 25: Solution: BackProp, Hidden Layer Gradients

Step 5: calculate the gradients for the hidden layer.

$$\frac{\partial L}{\partial W^{[1]}} = \delta^{[1]} x^T = \begin{bmatrix} -0.043 \\ 0.000 \\ -0.361 \end{bmatrix} \begin{bmatrix} 1.0 & 0.5 \end{bmatrix} = \begin{bmatrix} -0.043 \times 1.0 & -0.043 \times 0.5 \\ 0.000 \times 1.0 & 0.000 \times 0.5 \\ -0.361 \times 1.0 & -0.361 \times 0.5 \end{bmatrix} = \begin{bmatrix} -0.043 & -0.022 \\ 0.000 & 0.000 \\ -0.361 & -0.181 \end{bmatrix}$$

$$\frac{\partial L}{\partial b^{[1]}} = \delta^{[1]} = \begin{bmatrix} -0.043 \\ 0.000 \\ -0.361 \end{bmatrix}$$

## Page 26: Back-Prop: Step 5, Hidden Layer Gradients

Picture: input nodes $x_1 = 1.0$, $x_2 = 0.5$ joined to hidden nodes with
$\delta = -0.043$, $0.0$, $-0.361$, labelled "Computing $\partial L / \partial W^{[1]}$";
the same results in a box.

## Page 27: Computational Graph: Backward Propagation

Picture: the backward pass as a graph. $a^{[2]}$ and $y$ feed the loss $L$; "BCE" leads
to $\partial L / \partial a^{[2]}$; "$\sigma'$" leads to $\delta^{[2]}$ (value
$[-0.354, 0.495]$). From $\delta^{[2]}$: up through "$(a^{[1]})^T$" to
$\partial L / \partial W^{[2]}$ ("Layer 2 Gradients"), down through "sum" to
$\partial L / \partial b^{[2]}$, and right through "$(W^{[2]})^T$" to
$\partial L / \partial a^{[1]}$, then "ReLU'" to $\delta^{[1]}$ (value
$[-0.043, 0.0, -0.361]$). From $\delta^{[1]}$: up through "$x^T$" to
$\partial L / \partial W^{[1]}$ ("Layer 1 Gradients"), down through "sum" to
$\partial L / \partial b^{[1]}$. Worth keeping.

## Page 28: Numerical Problem: Weight Updation

**Problem:** using the gradients computed in the previous problem, update the network
parameters with learning rate $\alpha = 0.1$.

Given gradients:

$$\frac{\partial L}{\partial W^{[2]}} = \begin{bmatrix} -0.248 & 0.000 & -0.071 \\ 0.347 & 0.000 & 0.099 \end{bmatrix}, \quad \frac{\partial L}{\partial b^{[2]}} = \begin{bmatrix} -0.354 \\ 0.495 \end{bmatrix}$$

$$\frac{\partial L}{\partial W^{[1]}} = \begin{bmatrix} -0.043 & -0.022 \\ 0.000 & 0.000 \\ -0.361 & -0.181 \end{bmatrix}, \quad \frac{\partial L}{\partial b^{[1]}} = \begin{bmatrix} -0.043 \\ 0.000 \\ -0.361 \end{bmatrix}$$

Calculate the updated parameters.

## Page 29: Solution: Parameter Updates

Update rule: $\theta_{\text{new}} = \theta_{\text{old}} - \alpha \frac{\partial L}{\partial \theta}$

$$W^{[2]}_{\text{new}} = W^{[2]} - 0.1 \times \frac{\partial L}{\partial W^{[2]}} = \begin{bmatrix} 0.4 & -0.1 & 0.6 \\ 0.2 & 0.7 & -0.3 \end{bmatrix} - 0.1 \times \begin{bmatrix} -0.248 & 0.000 & -0.071 \\ 0.347 & 0.000 & 0.099 \end{bmatrix}$$

$$= \begin{bmatrix} 0.4 + 0.025 & -0.1 + 0.000 & 0.6 + 0.007 \\ 0.2 - 0.035 & 0.7 + 0.000 & -0.3 - 0.010 \end{bmatrix} = \begin{bmatrix} 0.425 & -0.100 & 0.607 \\ 0.165 & 0.700 & -0.310 \end{bmatrix}$$

$$b^{[2]}_{\text{new}} = \begin{bmatrix} 0.2 \\ -0.1 \end{bmatrix} - 0.1 \times \begin{bmatrix} -0.354 \\ 0.495 \end{bmatrix} = \begin{bmatrix} 0.235 \\ -0.150 \end{bmatrix}$$

## Page 30: Solution: Parameter Updates (Continued)

$$W^{[1]}_{\text{new}} = W^{[1]} - 0.1 \times \frac{\partial L}{\partial W^{[1]}} = \begin{bmatrix} 0.5 & 0.2 \\ -0.3 & 0.8 \\ 0.1 & -0.4 \end{bmatrix} - 0.1 \times \begin{bmatrix} -0.043 & -0.022 \\ 0.000 & 0.000 \\ -0.361 & -0.181 \end{bmatrix}$$

$$= \begin{bmatrix} 0.5 + 0.004 & 0.2 + 0.002 \\ -0.3 + 0.000 & 0.8 + 0.000 \\ 0.1 + 0.036 & -0.4 + 0.018 \end{bmatrix} = \begin{bmatrix} 0.504 & 0.202 \\ -0.300 & 0.800 \\ 0.136 & -0.382 \end{bmatrix}$$

$$b^{[1]}_{\text{new}} = \begin{bmatrix} 0.1 \\ -0.2 \\ 0.3 \end{bmatrix} - 0.1 \times \begin{bmatrix} -0.043 \\ 0.000 \\ -0.361 \end{bmatrix} = \begin{bmatrix} 0.104 \\ -0.200 \\ 0.336 \end{bmatrix}$$

The second row of $W^{[1]}$ and $b^{[1]}$ (the dead neuron) does not change.

## Page 31: Computational Graph: Weight Update Step

Picture: two matching graphs, "Layer 2 Updates" and "Layer 1 Updates". In each,
$\partial L / \partial W$ is multiplied by $\eta$ ("$\times \eta$") and subtracted from
$W_{\text{old}}$ to give $W_{\text{new}}$; the same for $b_{\text{old}}$ and
$\partial L / \partial b$ giving $b_{\text{new}}$. No numbers. (The graph writes $\eta$
for the learning rate that the problem calls $\alpha$.) Not worth keeping.

## Page 32: Table of Contents

Section divider: 2 Gradient Flow.

## Page 33: Numerical Problem: Gradient Flow Analysis

**Problem:** consider a 4-layer network with sigmoid activations. Analyze the gradient flow
through the network.

Given:

- All weight matrices have spectral norm $\|W^{[l]}\| = 0.8$
- Sigmoid derivatives at each layer: $g'^{[l]} = 0.25$ (the maximum sigmoid derivative)
- Initial gradient magnitude at the output: $|\delta^{[4]}| = 1.0$

Calculate the gradient magnitude at each layer and discuss the implications.

Gradient propagation formula:

$$|\delta^{[l-1]}| = |\delta^{[l]}| \cdot \|W^{[l]}\| \cdot |g'^{[l-1]}|$$

## Page 34: Solution: Gradient Flow Analysis

Layer-by-layer gradient magnitude:

| Layer | Calculation | $\lvert\delta\rvert$ |
|---|---|---|
| 4 (output) | given | 1.0 |
| 3 | $\lvert\delta^{[4]}\rvert \cdot \lVert W^{[4]}\rVert \cdot \lvert g'^{[3]}\rvert = 1.0 \times 0.8 \times 0.25$ | 0.2 |
| 2 | $\lvert\delta^{[3]}\rvert \cdot \lVert W^{[3]}\rVert \cdot \lvert g'^{[2]}\rvert = 0.2 \times 0.8 \times 0.25$ | 0.04 |
| 1 | $\lvert\delta^{[2]}\rvert \cdot \lVert W^{[2]}\rVert \cdot \lvert g'^{[1]}\rvert = 0.04 \times 0.8 \times 0.25$ | 0.008 |

Analysis:

- The gradient magnitude decreases by a factor of $0.8 \times 0.25 = 0.2$ per layer
- After 3 backward steps the gradient is reduced to 0.8% of the original
- The first layer receives an extremely weak learning signal
- This demonstrates the vanishing gradient problem in deep sigmoid networks

## Page 35: Table of Contents

Section divider: 3 Design a Neural Network.

## Page 36: Example 1: Small Tabular Dataset

Problem setup: compute the number of layers and the number of neurons in each layer.

- $d = 20$ features (customer data)
- $M = 800$ training samples
- $c = 3$ classes (customer segments)

Equations to be used:

$$L \le \log_2\!\left(\frac{M}{d \times c}\right) + 1 \qquad \text{Parameters} \le \frac{M}{5}$$

## Page 37: Example 1: Small Tabular Dataset (solution)

- Step 1: apply the constraints.
  $L \le \log_2(800 / (20 \times 3)) + 1 = \log_2(13.33) + 1 \approx 4.7 \Rightarrow L \le 4$
- Step 2: choose a starting architecture. Since $M < 1000$, start with $L = 2$:
  $[20, 40, 3]$
- Step 3: parameter count check.
  Parameters $= 20 \times 40 + 40 + 40 \times 3 + 3 = 800 + 40 + 120 + 3 = 963$.
  Constraint: $963 \le 800/5 = 160$: no, too many parameters!
- Step 4: reduce complexity.

| Try | Parameters | Within 160? |
|---|---|---|
| $[20, 20, 3]$ | $20 \times 20 + 20 + 20 \times 3 + 3 = 483$ | no, still too many |
| $[20, 10, 3]$ | $20 \times 10 + 10 + 10 \times 3 + 3 = 243$ | no |
| $[20, 6, 3]$ | $20 \times 6 + 6 + 6 \times 3 + 3 = 147$ | yes |

Final recommendation: $[20, 6, 3]$ with regularization.

(On the slide "no" and "yes" are a red cross and a tick.)

## Page 38: Example 2: Medium Image Dataset

Problem setup: compute the number of layers and the number of neurons in each layer.

- $d = 784$ features ($28 \times 28$ grayscale images)
- $M = 5000$ training samples
- $c = 10$ classes (digit classification)

Same equations: $L \le \log_2(M / (d \times c)) + 1$, Parameters $\le M/5$.

## Page 39: Example 2: Medium Image Dataset (solution)

- Step 1: relaxed approach. For medium datasets, start with $L = 3$:
  $[784, 2352, 784, 10]$
- Step 2: parameter count check.
  Parameters $= 784 \times 2352 + 2352 + 2352 \times 784 + 784 + 784 \times 10 + 10 \approx 3.7\text{M}$.
  Constraint $5000/5 = 1000$: way too many!
- Step 3: practical architecture.

| Try | Parameters (as on the slide) | Within 1000? |
|---|---|---|
| $[784, 128, 64, 10]$ | $784 \times 128 + 128 + 128 \times 64 + 64 + 64 \times 10 + 10 = 109{,}000$ | no |
| $[784, 64, 32, 10]$ | $784 \times 64 + 64 + 64 \times 32 + 32 + 32 \times 10 + 10 = 52{,}458$ | no |
| $[784, 32, 10]$ | $784 \times 32 + 32 + 32 \times 10 + 10 = 25{,}450$ | no |
| $[784, 16, 10]$ | $784 \times 16 + 16 + 16 \times 10 + 10 = 12{,}714$ | no |

Reality check: need to use regularization techniques (dropout, L2) with larger
architectures.

Check: the exact sums are 109,386, 52,650, 25,450 and 12,730. The slide rounds the first
and miscounts the second and fourth slightly. The deck skips Step 1 here: the formula would
give $\log_2(5000/7840) + 1 \approx 0.35$, so no hidden layer at all, which is why it
calls this the "relaxed approach". No architecture meets the 1000-parameter limit.

## Page 40: Example 3: Large Text Dataset

Problem setup: compute the number of layers and the number of neurons in each layer.

- $d = 1000$ features (TF-IDF vectors)
- $M = 50000$ training samples
- $c = 5$ classes (sentiment categories)

Same equations: $L \le \log_2(M / (d \times c)) + 1$, Parameters $\le M/5$.

## Page 41: Example 3: Large Text Dataset (solution)

- Step 1: apply the constraints.
  $L \le \log_2(50000 / (1000 \times 5)) + 1 = \log_2(10) + 1 \approx 4.3 \Rightarrow L \le 4$
- Step 2: choose an architecture. Since $M \ge 10000$, can use $L = 4$:
  $[1000, 5000, 2000, 1000, 5]$
- Step 3: parameter count check. Parameters
  $= 1000 \times 5000 + 5000 + 5000 \times 2000 + 2000 + 2000 \times 1000 + 1000 + 1000 \times 5 + 5 = 5\text{M} + 10\text{M} + 2\text{M} + 5\text{K} = 17\text{M}$.
  Constraint: $17\text{M} \le 50000/5 = 10000$: way too many!
- Step 4: reasonable architecture. Try $[1000, 512, 256, 128, 5]$:
  Parameters $= 1000 \times 512 + 512 + 512 \times 256 + 256 + 256 \times 128 + 128 + 128 \times 5 + 5 = 512\text{K} + 131\text{K} + 32\text{K} + 640 = 675\text{K}$ parameters.
  This is $675000 / 50000 = 13.5$ parameters per sample, which is reasonable.

Final recommendation: $[1000, 512, 256, 128, 5]$ with batch normalization and dropout.

Check: the exact sum is 677,381. The final choice breaks the deck's own rule
(Parameters $\le M/5 = 10{,}000$); the slide justifies it by parameters per sample instead.

## Page 42: Additional Reading

Divider page with only the title "Additional Reading". Pages 43 to 81 follow it.

## Page 43: Table of Contents

Section divider: 4 Activation Functions.

## Page 44: Sigmoid Function: Definition and Properties

The sigmoid function maps any real number to the interval $(0, 1)$.

$$\sigma(z) = \frac{1}{1 + e^{-z}} \tag{1}$$

Properties:

- Output range: $(0, 1)$
- Smooth and differentiable everywhere
- $\sigma(0) = 0.5$
- $\sigma(-z) = 1 - \sigma(z)$ (symmetry)
- As $z \to \infty$: $\sigma(z) \to 1$
- As $z \to -\infty$: $\sigma(z) \to 0$

Use cases: binary classification (output layer); gate mechanisms in LSTMs.

Key values: $\sigma(-2) \approx 0.12$, $\sigma(0) = 0.5$, $\sigma(2) \approx 0.88$.

## Page 45: Sigmoid Function: Derivative Derivation

Goal: find $\frac{d\sigma}{dz}$ where $\sigma(z) = \frac{1}{1 + e^{-z}}$.

Step 1: rewrite and apply the chain rule:

$$\sigma(z) = (1 + e^{-z})^{-1} \Rightarrow \frac{d\sigma}{dz} = -(1 + e^{-z})^{-2} \cdot (-e^{-z}) = \frac{e^{-z}}{(1 + e^{-z})^2} \tag{2}$$

Step 2: factor to express it in terms of $\sigma(z)$:

$$\frac{d\sigma}{dz} = \frac{e^{-z}}{(1 + e^{-z})^2} = \frac{1}{1 + e^{-z}} \cdot \frac{e^{-z}}{1 + e^{-z}} \tag{3}$$

Step 3: recognize that $\sigma(z) = \frac{1}{1 + e^{-z}}$ and $1 - \sigma(z) = \frac{e^{-z}}{1 + e^{-z}}$:

$$\frac{d\sigma}{dz} = \sigma(z) \cdot (1 - \sigma(z)) \tag{4}$$

Beautiful property: the derivative is computed using only the function value itself!

## Page 46: Sigmoid Function: Visualization

Picture: two plots for $z$ from $-6$ to $6$. Left, "Sigmoid Function": the blue S curve
from 0 to 1, with red dots at $z = -2$, $0$ and $2$, the middle one labelled $(0, 0.5)$.
Right, "Sigmoid Derivative": the red bell curve $\sigma'(z) = \sigma(z)(1 - \sigma(z))$,
peaking at 0.25 at $z = 0$ and falling to near 0 by $|z| = 5$. Worth keeping.

Key observations:

- Sigmoid squashes inputs to $(0, 1)$: ideal for probabilities
- The derivative peaks at $z = 0$ with value 0.25
- The derivative vanishes for large $|z|$ (vanishing gradient problem!)

## Page 47: Softmax Function: Definition

The softmax function converts a vector of real numbers into a probability distribution.
For an input vector $z = [z_1, z_2, \ldots, z_C]^T$:

$$\operatorname{softmax}(z)_j = \frac{e^{z_j}}{\sum_{k=1}^{C} e^{z_k}} \quad \text{for } j = 1, 2, \ldots, C \tag{5}$$

Properties:

- All outputs in $(0, 1)$: $0 < \operatorname{softmax}(z)_j < 1$
- Outputs sum to 1: $\sum_{j=1}^{C} \operatorname{softmax}(z)_j = 1$
- Monotonic: larger $z_j \to$ larger output
- Translation invariant: $\operatorname{softmax}(z + c) = \operatorname{softmax}(z)$

Use case: multi-class classification output layer.

## Page 48: Softmax Function: Notation

Denote the softmax outputs as:

$$\hat{y}_j = \frac{e^{z_j}}{\sum_{k=1}^{C} e^{z_k}} \quad \text{where } \hat{y} = [\hat{y}_1, \hat{y}_2, \ldots, \hat{y}_C]^T \tag{6}$$

Example: $z = [1.0, 2.0, 3.0]^T$.

$$\hat{y}_1 = \frac{e^{1.0}}{e^{1.0} + e^{2.0} + e^{3.0}} = \frac{2.718}{2.718 + 7.389 + 20.086} = \frac{2.718}{30.193} \approx 0.090$$

$$\hat{y}_2 = \frac{e^{2.0}}{e^{1.0} + e^{2.0} + e^{3.0}} = \frac{7.389}{30.193} \approx 0.245$$

$$\hat{y}_3 = \frac{e^{3.0}}{e^{1.0} + e^{2.0} + e^{3.0}} = \frac{20.086}{30.193} \approx 0.665$$

Verify: $0.090 + 0.245 + 0.665 = 1.0$.

## Page 49: Softmax + Cross-Entropy: Beautiful Simplification

Cross-entropy loss, where the true class is $k$:

$$\ell = -\sum_c y_c \log(\hat{y}_c) \tag{7}$$

Chain rule:

$$\frac{\partial \ell}{\partial z_j} = \sum_{i=1}^{C} \frac{\partial \ell}{\partial \hat{y}_i} \cdot \frac{\partial \hat{y}_i}{\partial z_j} \tag{8}$$

$$\frac{\partial \ell}{\partial z_j} = -\frac{1}{\hat{y}_k} \cdot \frac{\partial \hat{y}_k}{\partial z_j} \quad \text{where } \frac{\partial \ell}{\partial \hat{y}_i} = -\frac{y_i}{\hat{y}_i}, \; y_k = 1 \tag{9}$$

$$= -\frac{1}{\hat{y}_k} \left[ \hat{y}_k (\delta_{kj} - \hat{y}_j) \right] \tag{10}$$

$$= -(\delta_{kj} - \hat{y}_j) \tag{11}$$

$$= \hat{y}_j - \delta_{kj} = \hat{y}_j - y_j \tag{12}$$

Here $\delta_{kj}$ is the Kronecker delta (1 when $k = j$, else 0), not an error signal.

## Page 50: Tanh Function: Definition and Properties

The hyperbolic tangent maps real numbers to the interval $(-1, 1)$.

$$\tanh(z) = \frac{e^z - e^{-z}}{e^z + e^{-z}} \tag{13}$$

Properties:

- Output range: $(-1, 1)$
- Zero-centered: $\tanh(0) = 0$
- Odd function: $\tanh(-z) = -\tanh(z)$
- As $z \to \pm\infty$: $\tanh(z) \to \pm 1$

Advantages over sigmoid:

- Zero-centered
- Stronger gradients (max = 1)
- Faster convergence

Key values: $\tanh(-1) \approx -0.76$, $\tanh(0) = 0$, $\tanh(1) \approx 0.76$.

## Page 51: Tanh Function: Derivative Derivation

Quotient rule method, where $\tanh(z) = \frac{e^z - e^{-z}}{e^z + e^{-z}}$.

Let $u = e^z - e^{-z}$, $v = e^z + e^{-z}$, so $u' = e^z + e^{-z}$ and $v' = e^z - e^{-z}$.

$$\frac{d \tanh}{dz} = \frac{u'v - uv'}{v^2} = \frac{(e^z + e^{-z})^2 - (e^z - e^{-z})^2}{(e^z + e^{-z})^2} = \frac{4}{(e^z + e^{-z})^2} \tag{14}$$

Note: $(e^z + e^{-z})^2 - (e^z - e^{-z})^2 = (e^{2z} + 2 + e^{-2z}) - (e^{2z} - 2 + e^{-2z}) = 4$.

Tanh derivative:

$$\tanh'(z) = 1 - \tanh^2(z) = \frac{4}{(e^z + e^{-z})^2} \tag{15}$$

Beautiful property: the derivative is computed using only the function value! Maximum at
$z = 0$: $\tanh'(0) = 1$.

## Page 52: Tanh Function: Visualization

Picture: two plots. Left, "Tanh Function": the blue S curve from $-1$ to $1$ for $z$ from
$-4$ to $4$, through $(0, 0)$. Right, "Tanh Derivative": the red bell curve
$1 - \tanh^2(z)$, peaking at 1 at $z = 0$. Worth keeping (pairs with page 46: compare the
peaks, 0.25 and 1).

Key observations:

- Tanh is zero-centered (unlike sigmoid): better for hidden layers
- The derivative peaks at $z = 0$ with value 1 ($4\times$ larger than sigmoid!)
- The derivative vanishes for large $|z|$, but more slowly than sigmoid's
- Symmetric derivative (even function): $\tanh'(-z) = \tanh'(z)$

## Page 53: Numerical Problem: Activation Functions

**Problem:** given the input vector $z = [2.0, -1.5, 0.8, -0.3]^T$, calculate the output
for each activation function. Also compute the derivatives for each function at the given
input.

1. Sigmoid: $\sigma(z)$
2. Tanh: $\tanh(z)$
3. ReLU: $\operatorname{ReLU}(z)$

## Page 54: Solution: Sigmoid Activation

Sigmoid function: $\sigma(z) = \frac{1}{1 + e^{-z}}$

| $z$ | $\sigma(z)$ | $\sigma'(z) = \sigma(z)(1 - \sigma(z))$ |
|---|---|---|
| 2.0 | $\frac{1}{1 + e^{-2.0}} = \frac{1}{1 + 0.135} = 0.881$ | $0.881(1 - 0.881) = 0.105$ |
| $-1.5$ | $\frac{1}{1 + e^{1.5}} = \frac{1}{1 + 4.482} = 0.182$ | $0.182(1 - 0.182) = 0.149$ |
| 0.8 | $\frac{1}{1 + e^{-0.8}} = \frac{1}{1 + 0.449} = 0.690$ | $0.690(1 - 0.690) = 0.214$ |
| $-0.3$ | $\frac{1}{1 + e^{0.3}} = \frac{1}{1 + 1.350} = 0.426$ | $0.426(1 - 0.426) = 0.245$ |

So $\sigma(z) = [0.881, 0.182, 0.690, 0.426]^T$ and $\sigma'(z) = [0.105, 0.149, 0.214, 0.245]^T$.

## Page 55: Solution: Tanh Activation

Tanh function: $\tanh(z) = \frac{e^z - e^{-z}}{e^z + e^{-z}}$

| $z$ | $\tanh(z)$ | $\tanh'(z) = 1 - \tanh^2(z)$ |
|---|---|---|
| 2.0 | $\frac{7.389 - 0.135}{7.389 + 0.135} = 0.964$ | $1 - 0.964^2 = 0.070$ |
| $-1.5$ | $\frac{0.223 - 4.482}{0.223 + 4.482} = -0.905$ | $1 - (-0.905)^2 = 0.181$ |
| 0.8 | $\frac{2.226 - 0.449}{2.226 + 0.449} = 0.664$ | $1 - 0.664^2 = 0.559$ |
| $-0.3$ | $\frac{0.741 - 1.350}{0.741 + 1.350} = -0.291$ | $1 - (-0.291)^2 = 0.915$ |

So $\tanh(z) = [0.964, -0.905, 0.664, -0.291]^T$ and $\tanh'(z) = [0.070, 0.181, 0.559, 0.915]^T$.

## Page 56: Solution: ReLU

ReLU function: $\operatorname{ReLU}(z) = \max(0, z)$

$$\operatorname{ReLU}(z) = \begin{bmatrix} \max(0, 2.0) \\ \max(0, -1.5) \\ \max(0, 0.8) \\ \max(0, -0.3) \end{bmatrix} = \begin{bmatrix} 2.0 \\ 0.0 \\ 0.8 \\ 0.0 \end{bmatrix}$$

ReLU derivative: $\operatorname{ReLU}'(z) = 1$ if $z > 0$, $0$ if $z \le 0$:

$$\operatorname{ReLU}'(z) = [1, 0, 1, 0]^T$$

## Page 57: Numerical Problem: Softmax Function

**Problem:** given the logit vector $z$, compute:

1. The softmax output
2. The cross-entropy loss with true label $y$
3. The gradient of the loss with respect to the logits

$$z = \begin{bmatrix} 2.0 \\ 1.0 \\ 0.1 \\ -1.0 \end{bmatrix}, \quad y = \begin{bmatrix} 0 \\ 1 \\ 0 \\ 0 \end{bmatrix}$$

Cross-entropy loss: $L = -\sum_{i=1}^{n} y_i \log(\operatorname{softmax}(z_i))$

## Page 58: Solution: Softmax Computation

Step 1: compute the softmax values. First, for numerical stability, subtract the maximum:

$$z_{\text{stable}} = z - \max(z) = \begin{bmatrix} 2.0 \\ 1.0 \\ 0.1 \\ -1.0 \end{bmatrix} - 2.0 = \begin{bmatrix} 0.0 \\ -1.0 \\ -1.9 \\ -3.0 \end{bmatrix}$$

$$e^{z_{\text{stable}}} = \begin{bmatrix} e^{0.0} \\ e^{-1.0} \\ e^{-1.9} \\ e^{-3.0} \end{bmatrix} = \begin{bmatrix} 1.000 \\ 0.368 \\ 0.150 \\ 0.050 \end{bmatrix}$$

$$\sum_{j=1}^{4} e^{z_j - \max(z)} = 1.000 + 0.368 + 0.150 + 0.050 = 1.568$$

## Page 59: Solution: Softmax Computation (continued)

$$\operatorname{softmax}(z) = \frac{1}{1.568} \begin{bmatrix} 1.000 \\ 0.368 \\ 0.150 \\ 0.050 \end{bmatrix} = \begin{bmatrix} 0.638 \\ 0.235 \\ 0.096 \\ 0.032 \end{bmatrix}$$

Verification: $0.638 + 0.235 + 0.096 + 0.032 = 1.001 \approx 1$.

## Page 60: Solution: Cross-entropy Loss and Gradient

Step 2: compute the cross-entropy loss:

$$L = -\sum_{i=1}^{4} y_i \log(\operatorname{softmax}(z_i)), \quad y = [0, 1, 0, 0]^T$$

Only the second term contributes:

$$L = -y_2 \log(\operatorname{softmax}(z_2)) = -1 \times \log(0.235) = -\log(0.235) = 1.447$$

## Page 61: Solution: Cross-entropy Loss and Gradient (continued)

Step 3: compute the gradient. For cross-entropy loss with softmax, the gradient is:

$$\frac{\partial L}{\partial z_i} = \operatorname{softmax}(z_i) - y_i$$

$$\frac{\partial L}{\partial z} = \begin{bmatrix} 0.638 \\ 0.235 \\ 0.096 \\ 0.032 \end{bmatrix} - \begin{bmatrix} 0 \\ 1 \\ 0 \\ 0 \end{bmatrix} = \begin{bmatrix} 0.638 \\ -0.765 \\ 0.096 \\ 0.032 \end{bmatrix}$$

This result shows that the gradient is simply the difference between the predicted and
the true probabilities!

## Page 62: Table of Contents

Section divider: 5 Loss Functions and Their Derivatives.

## Page 63: Overview: Loss Functions

Loss functions measure the discrepancy between predicted and actual values. We will
include:

1. Mean Squared Error (MSE) loss
2. Mean Absolute Error (MAE) loss
3. Binary Cross-Entropy (BCE) loss
4. Cross-Entropy loss

Key goal: understand how to compute gradients for backpropagation.

## Page 64: MSE Loss: Definition

Mean Squared Error (MSE) is commonly used for regression tasks.

$$\ell(\hat{y}, y) = \frac{1}{2} (\hat{y} - y)^2 \tag{16}$$

Properties:

- Always non-negative: $\ell \ge 0$
- Convex function (for linear models)
- Differentiable everywhere
- Penalizes large errors quadratically
- The factor of $\frac{1}{2}$ simplifies the derivative

## Page 65: MSE Loss: Derivative Derivation

Goal: find $\frac{\partial \ell}{\partial \hat{y}}$ where $\ell = \frac{1}{2}(\hat{y} - y)^2$.

Let $u = \hat{y} - y$, so $\ell = \frac{1}{2} u^2$.

$$\frac{\partial \ell}{\partial \hat{y}} = \frac{\partial \ell}{\partial u} \cdot \frac{\partial u}{\partial \hat{y}} \quad \text{(chain rule)} \tag{17}$$

$$= \frac{1}{2} \cdot 2u \cdot (1) \quad \text{(compute derivatives)} \tag{18}$$

$$= u = \hat{y} - y \quad \text{(substitute back)} \tag{19}$$

MSE loss derivative:

$$\frac{\partial \ell}{\partial \hat{y}} = \hat{y} - y \tag{20}$$

## Page 66: MSE Loss: Numerical Example

Example 1: $y = 3$, $\hat{y} = 5$.

$$\ell = \frac{1}{2}(5 - 3)^2 = \frac{1}{2}(2)^2 = 2, \qquad \frac{\partial \ell}{\partial \hat{y}} = 5 - 3 = 2$$

Example 2: $y = 8$, $\hat{y} = 5$.

$$\ell = \frac{1}{2}(5 - 8)^2 = \frac{1}{2}(-3)^2 = 4.5, \qquad \frac{\partial \ell}{\partial \hat{y}} = 5 - 8 = -3$$

Note: the gradient is negative, telling us to increase $\hat{y}$.

## Page 67: MAE Loss: Definition

Mean Absolute Error (MAE) is more robust to outliers than MSE.

$$\ell(\hat{y}, y) = |\hat{y} - y| \tag{21}$$

Properties:

- Always non-negative: $\ell \ge 0$
- Less sensitive to outliers than MSE
- Not differentiable at $\hat{y} = y$
- Linear penalty for errors

## Page 68: MAE Loss: Derivative Derivation

Goal: find $\frac{\partial \ell}{\partial \hat{y}}$ where $\ell = |\hat{y} - y|$.

Recall the derivative of the absolute value function:

$$\frac{d|x|}{dx} = \begin{cases} 1 & \text{if } x > 0 \\ -1 & \text{if } x < 0 \\ \text{undefined} & \text{if } x = 0 \end{cases}$$

Apply to $\ell = |\hat{y} - y|$ using the chain rule:

$$\frac{\partial \ell}{\partial \hat{y}} = \frac{\partial}{\partial \hat{y}} |\hat{y} - y| = \begin{cases} 1 & \text{if } \hat{y} > y \\ -1 & \text{if } \hat{y} < y \\ 0 & \text{if } \hat{y} = y \text{ (convention)} \end{cases} \tag{22}$$

$$= \operatorname{sign}(\hat{y} - y) \tag{23}$$

MAE loss derivative:

$$\frac{\partial \ell}{\partial \hat{y}} = \operatorname{sign}(\hat{y} - y) \tag{24}$$

## Page 69: MAE Loss: Numerical Examples

Example 1: $y = 3$, $\hat{y} = 5$: $\ell = |5 - 3| = 2$,
$\frac{\partial \ell}{\partial \hat{y}} = \operatorname{sign}(5 - 3) = \operatorname{sign}(2) = +1$.

Example 2: $y = 8$, $\hat{y} = 5$: $\ell = |5 - 8| = 3$,
$\frac{\partial \ell}{\partial \hat{y}} = \operatorname{sign}(5 - 8) = \operatorname{sign}(-3) = -1$.

Comparison with MSE:

- The MAE gradient is constant: $\pm 1$
- The MSE gradient varies with the error magnitude: $\hat{y} - y$

## Page 70: BCE Loss: Definition

Binary Cross-Entropy (BCE) is used for binary classification, where $y \in \{0, 1\}$ and
$\hat{y} \in (0, 1)$. For a single example:

$$\ell(\hat{y}, y) = -[y \log(\hat{y}) + (1 - y) \log(1 - \hat{y})] \tag{25}$$

Properties:

- Measures the divergence between predicted and true probability distributions
- Always non-negative: $\ell \ge 0$
- Heavily penalizes confident wrong predictions

## Page 71: BCE Loss: Understanding the Formula

Why this form? Since $y \in \{0, 1\}$, the loss simplifies based on the true label.

Case 1, when $y = 1$:

$$\ell = -[1 \cdot \log(\hat{y}) + (1 - 1) \log(1 - \hat{y})] = -\log(\hat{y}) \tag{26, 27}$$

Case 2, when $y = 0$:

$$\ell = -[0 \cdot \log(\hat{y}) + (1 - 0) \log(1 - \hat{y})] = -\log(1 - \hat{y}) \tag{28, 29}$$

Intuition:

- If $y = 1$, want $\hat{y} \to 1$ to minimize $-\log(\hat{y})$
- If $y = 0$, want $\hat{y} \to 0$ to minimize $-\log(1 - \hat{y})$

## Page 72: BCE Loss: Derivative Derivation

Goal: find $\frac{\partial \ell}{\partial \hat{y}}$ where $\ell = -[y \log(\hat{y}) + (1 - y) \log(1 - \hat{y})]$.

Differentiate both terms (using $\frac{d}{dx} \log(x) = \frac{1}{x}$ and the chain rule):

$$\frac{\partial \ell}{\partial \hat{y}} = -\frac{\partial}{\partial \hat{y}} [y \log(\hat{y})] - \frac{\partial}{\partial \hat{y}} [(1 - y) \log(1 - \hat{y})] \tag{30}$$

$$= -\frac{y}{\hat{y}} - (1 - y) \cdot \frac{1}{1 - \hat{y}} \cdot (-1) = -\frac{y}{\hat{y}} + \frac{1 - y}{1 - \hat{y}} \tag{31}$$

Simplify with a common denominator:

$$\frac{\partial \ell}{\partial \hat{y}} = \frac{-y(1 - \hat{y}) + (1 - y)\hat{y}}{\hat{y}(1 - \hat{y})} = \frac{-y + y\hat{y} + \hat{y} - y\hat{y}}{\hat{y}(1 - \hat{y})} = \frac{\hat{y} - y}{\hat{y}(1 - \hat{y})} \tag{32}$$

BCE loss derivative:

$$\frac{\partial \ell}{\partial \hat{y}} = \frac{\hat{y} - y}{\hat{y}(1 - \hat{y})} \tag{33}$$

## Page 73: BCE Loss: Derivative Examples

| Example | Loss | Gradient $\frac{\hat{y} - y}{\hat{y}(1 - \hat{y})}$ |
|---|---|---|
| 1: $y = 1$, $\hat{y} = 0.9$ | $-\log(0.9) \approx 0.105$ | $\frac{0.9 - 1}{0.9(1 - 0.9)} = \frac{-0.1}{0.09} \approx -1.11$ |
| 2: $y = 1$, $\hat{y} = 0.1$ | $-\log(0.1) \approx 2.303$ | $\frac{0.1 - 1}{0.1(1 - 0.1)} = \frac{-0.9}{0.09} = -10$ |
| 3: $y = 0$, $\hat{y} = 0.9$ | $-\log(0.1) \approx 2.303$ | $\frac{0.9 - 0}{0.9(1 - 0.9)} = \frac{0.9}{0.09} = 10$ |

(Example 3's loss is $-\log(1 - 0.9)$.)

## Page 74: Cross-Entropy Loss: Definition

Cross-entropy loss generalizes BCE to multi-class classification, where $y$ is one-hot
encoded and $\hat{y}$ is a probability distribution. For $C$ classes and a single example:

$$\ell(\hat{y}, y) = -\sum_{c=1}^{C} y_c \log(\hat{y}_c) \tag{34}$$

where:

- $y = [y_1, y_2, \ldots, y_C]^T$ is one-hot encoded (one $y_c = 1$, the rest are 0)
- $\hat{y} = [\hat{y}_1, \hat{y}_2, \ldots, \hat{y}_C]^T$ are the predicted probabilities
- $\sum_{c=1}^{C} \hat{y}_c = 1$ (output of softmax)

## Page 75: Cross-Entropy Loss: Derivative Derivation

Goal: find $\frac{\partial \ell}{\partial \hat{y}_j}$ for each class $j$, where $\ell = -\sum_{c=1}^{C} y_c \log(\hat{y}_c)$.

Step 1: take the derivative with respect to $\hat{y}_j$:

$$\frac{\partial \ell}{\partial \hat{y}_j} = -\frac{\partial}{\partial \hat{y}_j} \sum_{c=1}^{C} y_c \log(\hat{y}_c) \tag{35}$$

Step 2: only the $c = j$ term depends on $\hat{y}_j$:

$$\frac{\partial \ell}{\partial \hat{y}_j} = -\frac{\partial}{\partial \hat{y}_j} [y_j \log(\hat{y}_j)] = -y_j \cdot \frac{1}{\hat{y}_j} \tag{36}$$

Cross-entropy loss derivative:

$$\frac{\partial \ell}{\partial \hat{y}_j} = -\frac{y_j}{\hat{y}_j} \tag{37}$$

## Page 76: Cross-Entropy Loss: Gradient Vector

The gradient with respect to all outputs forms a vector:

$$\nabla_{\hat{y}} \ell = \begin{bmatrix} \frac{\partial \ell}{\partial \hat{y}_1} \\ \frac{\partial \ell}{\partial \hat{y}_2} \\ \vdots \\ \frac{\partial \ell}{\partial \hat{y}_C} \end{bmatrix} = \begin{bmatrix} -\frac{y_1}{\hat{y}_1} \\ -\frac{y_2}{\hat{y}_2} \\ \vdots \\ -\frac{y_C}{\hat{y}_C} \end{bmatrix} \tag{38}$$

Since $y$ is one-hot (only $y_k = 1$):

- For the true class $k$: $\frac{\partial \ell}{\partial \hat{y}_k} = -\frac{1}{\hat{y}_k}$
- For all other classes $j \neq k$: $\frac{\partial \ell}{\partial \hat{y}_j} = 0$

Important: this is the gradient with respect to the softmax outputs. When combined with the
softmax derivative, we get a simpler form!

## Page 77: Table of Contents

Section divider: 6 Comparison and Summary.

## Page 78: Activation Functions: Comparison

| Property | Sigmoid | Tanh | Softmax |
|---|---|---|---|
| Formula | $\frac{1}{1 + e^{-z}}$ | $\frac{e^z - e^{-z}}{e^z + e^{-z}}$ | $\frac{e^{z_j}}{\sum_k e^{z_k}}$ |
| Range | $(0, 1)$ | $(-1, 1)$ | $(0, 1)$ |
| Zero-centered? | No | Yes | No |
| Derivative | $\sigma(1 - \sigma)$ | $1 - \tanh^2$ | Complex |
| Max derivative | 0.25 | 1.0 | Varies |
| Output sum | N/A | N/A | 1.0 |
| Use case | Binary class | Hidden layers | Multi-class |

Key advantages:

- Sigmoid: the output is a probability for binary classification
- Tanh: zero-centered, stronger gradients
- Softmax: the outputs form a probability distribution

## Page 79: Loss Functions: Comparison

| Loss | Formula | Derivative |
|---|---|---|
| MSE | $\frac{1}{2}(\hat{y} - y)^2$ | $\hat{y} - y$ |
| MAE | $\lvert\hat{y} - y\rvert$ | $\operatorname{sign}(\hat{y} - y)$ |
| BCE | $-[y \log \hat{y} + (1 - y) \log(1 - \hat{y})]$ | $\frac{\hat{y} - y}{\hat{y}(1 - \hat{y})}$ |
| Cross-entropy | $-\sum_c y_c \log \hat{y}_c$ | $-\frac{y_j}{\hat{y}_j}$ |

Use cases:

- MSE: regression tasks
- MAE: regression with outliers
- BCE: binary classification ($y \in \{0, 1\}$)
- Cross-entropy: multi-class classification

Special case: the softmax + cross-entropy gradient is $\hat{y}_j - y_j$ (very clean!).

## Page 80: Summary: Key Takeaways

Loss functions:

- MSE penalizes errors quadratically; its derivative is linear
- MAE is robust to outliers; its derivative is a constant $\pm 1$
- BCE for binary classification heavily penalizes confident errors
- Cross-entropy for multi-class only cares about the correct class's probability

Activation functions:

- Sigmoid squashes to $(0, 1)$, useful for probabilities
- Tanh squashes to $(-1, 1)$; being zero-centered is better for hidden layers
- Softmax converts logits to a probability distribution

Practical tips:

- Regression: use MSE or MAE loss
- Binary classification: use sigmoid + BCE
- Multi-class: use softmax + cross-entropy

## Page 81: Try

Neural Network Playground: playground.tensorflow.org

**Pictures worth keeping (numerical deck):** pages 8, 13, 24, 27, 46, 52. Not copied: the
brief asks for copies from `module5-dfnn.pdf` only. Rendered pages sit in the scratch
folder and can be produced again with the `pdf-pages.swift` script.

# dfnn-class-notes.pdf

Fifteen typed A4 pages titled "Deep Feed-Forward Neural Networks: complete class notes with
a full worked numerical example". They cover all of module 5 in plain words, with plain-text
formulas (the notes write `x` for multiply and `^` for powers; they are given in TeX
below). The only picture is the network diagram on page 6. The core is section 6, a full
forward pass, backward pass, update and re-check on a 2-3-2-1 sigmoid network; every number
in it was recomputed and is right.

## Page 1: Title, contents and notation

Deep Feed-Forward Neural Networks. Complete class notes with a full worked numerical
example. Covers all of DNN Module 5 (BITS Pilani WILP, Deep Learning).

Contents:

1. Why hidden layers? The XOR problem
2. Non-linearity and activation functions
3. What is a DFNN? Parameters and mini-batches
4. The training loop and loss functions
5. Backpropagation made simple (and why it is efficient)
6. Worked example: 2-3-2-1 network
7. Making predictions (single and batch)
8. Depth vs width
9. Designing a network
10. Training in practice
11. The power of deep learning and what comes next
12. How to become proficient
13. Key takeaways, practice questions, references

Simple notation:

| Symbol | Meaning |
|---|---|
| $x_1, x_2$ | Inputs |
| $w$ | Weight (strength of a connection) |
| $b$ | Bias (a shift added to a neuron) |
| $z$ | Weighted sum: $z$ = (inputs $\times$ weights) + bias |
| $a$, $b$, $o$ | Outputs of hidden layer A, hidden layer B, and the final output ($o$) |
| $t$ | Target (the correct answer) |
| $d$ (delta) | Error signal of a neuron: how much it should change |
| $\eta$ | Learning rate (step size) |

(The notes use $b$ both for a bias and for the outputs of hidden layer B.)

## Page 2: 1. Why do we need hidden layers? 2. Non-linearity and activation functions

**1. Why do we need hidden layers?**

A single neuron computes $z = w_1 x_1 + w_2 x_2 + b$ and then applies an activation. Its
decision boundary is a **straight line**, so it can only separate classes that a straight
line can separate. Many real problems are not like that: image recognition (pixels to
objects), language (words to sentiment), medical diagnosis (symptoms to disease
probability), game playing (board to best move).

**The XOR problem.** XOR gives 1 when the two inputs are different.

| $x_1$ | $x_2$ | XOR |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

The two 1s sit at opposite corners, and so do the two 0s. No single straight line splits
them. A network with **two hidden neurons** solves it: each hidden neuron draws one line,
and the output neuron combines the two lines.

> **Key idea:** hidden layers build new features; the output layer combines them. This
> only works if activations are **non-linear**.

**2. Non-linearity and activation functions**

A function is non-linear if $f(a x_1 + b x_2)$ is not equal to $a f(x_1) + b f(x_2)$. If
every layer were linear, many layers would collapse into one linear layer. Activation
functions add the bend that makes depth useful.

| Property | Sigmoid | Tanh | ReLU | Leaky ReLU |
|---|---|---|---|---|
| Range | 0 to 1 | $-1$ to 1 | 0 to infinity | $-\infty$ to $\infty$ |
| Zero-centred | No | Yes | No | Yes |
| Vanishing gradient | High | Moderate | No | No |
| Cost | High | High | Low | Low |
| Typical use | Binary output | Hidden (small nets) | Hidden (default) | Hidden (deep nets) |

Formulas: $\sigma(z) = \frac{1}{1 + e^{-z}}$; $\tanh(z) = \frac{e^z - e^{-z}}{e^z + e^{-z}}$; $\operatorname{ReLU}(z) = \max(0, z)$.

**Why ReLU is popular:** (1) fast, no exponentials; (2) the gradient is 1 for $z > 0$, so
learning signals do not fade; (3) many neurons output exactly 0 (sparse). **Catch:** a
neuron stuck at 0 forever is a "dying ReLU"; Leaky ReLU, PReLU or ELU avoid this.

Slopes (needed in backpropagation):

```text
Sigmoid slope = s(1 - s), s = sigmoid output
Tanh slope    = 1 - tanh(z)^2
ReLU slope    = 1 if z > 0, else 0
```

## Page 3: 3. What is a DFNN? 4. The training loop and loss functions

**3. What is a DFNN?**

A Deep Feed-Forward Neural Network has one or more hidden layers between input and output.
Data moves in one direction only: input, hidden layers, output.

Four ingredients:

- Data: inputs and correct answers
- Model: layers, weights, biases, activations
- Loss: a number saying how wrong we are
- Learning rule: backpropagation + gradient descent

Data layout: with $N$ examples and $d$ features, the inputs form a table $X$ with $N$ rows
and $d$ columns; the targets form a table $Y$ with $N$ rows and $K$ columns ($K = 1$ for
regression or binary, $K = C$ for $C$ classes).

Mini-batches: we train on small groups of examples (32, 64, 128 or 256) instead of the
whole data set. This balances speed and stable gradients, and lets a GPU work in parallel.

Counting parameters: for a layer with $n_{\text{in}}$ inputs and $n_{\text{out}}$ neurons,
parameters $= n_{\text{in}} \times n_{\text{out}} + n_{\text{out}}$.

Example $784 \to 256 \to 128 \to 10$:

| Layer | Count | Parameters |
|---|---|---|
| 1 | $784 \times 256 + 256$ | 200,960 |
| 2 | $256 \times 128 + 128$ | 32,896 |
| 3 | $128 \times 10 + 10$ | 1,290 |
| Total | | 235,146 |

Our class example ($2 \to 3 \to 2 \to 1$): $(2 \times 3 + 3) + (3 \times 2 + 2) + (2 \times 1 + 1) = 9 + 8 + 3 = 20$ parameters.

**4. The training loop and loss functions**

| Step | Name | What happens |
|---|---|---|
| 1 | Forward pass | Push the input through every layer to get a prediction |
| 2 | Loss | Compare the prediction with the target |
| 3 | Backward pass | Send the error backward to find each weight's share of blame |
| 4 | Update | Nudge every weight to reduce the loss |
| 5 | Repeat | Do this for many mini-batches and many epochs (shuffle the data each epoch) |

Forward rule (each layer):

```text
z = (previous outputs x weights) + bias
output = activation(z)
```

For a mini-batch the same rule is applied to all rows at once using matrix
multiplication; the cost of one forward pass grows with batch size times the sum of
(inputs $\times$ neurons) over all layers.

## Page 4: Loss functions

| Task | Output activation | Loss |
|---|---|---|
| Regression (a number) | None (linear) | Mean squared error: $\frac{1}{2}(\text{prediction} - \text{target})^2$ |
| Binary classification | Sigmoid | Binary cross-entropy: $-[y \log(p) + (1 - y) \log(1 - p)]$ |
| Multi-class | Softmax | Categorical cross-entropy: $-\sum_k y_k \log(p_k)$ |

For a batch, the loss is the average of the individual losses. Training means finding the
weights that make this average as small as possible.

> **Handy fact:** with the right pairing (MSE + linear, BCE + sigmoid, CCE + softmax) the
> output error is simply (prediction $-$ target) (divided by batch size for a batch).

(The rest of page 4 is blank.)

## Page 5: 5. Backpropagation made simple

Backpropagation answers one question: "If I change this weight a little, how much does the
loss change?" It uses the chain rule, moving from the output back to the input and reusing
earlier results.

Three rules to remember:

```text
Rule 1 (output neuron): d = (o - t) x slope of o
Rule 2 (hidden neuron): d = (sum of next-layer d x connecting weight) x slope of this neuron
Rule 3 (any weight):    gradient = (output of the neuron it comes from) x (d of the neuron it goes into)
                        Bias gradient = d
```

In TeX:

$$d_o = (o - t)\, f'(z_o), \qquad d_j = \Big(\sum_k d_k\, w_{jk}\Big) f'(z_j), \qquad \frac{\partial L}{\partial w_{ij}} = \text{out}_i \, d_j, \qquad \frac{\partial L}{\partial b_j} = d_j$$

Update rule: new weight = old weight $- \eta \times$ gradient. If $\eta$ is too small,
learning is slow; if too large, the loss bounces around or blows up.

**Why backpropagation is efficient.**

- Naive way: measure each weight's effect separately, needing one forward pass per
  parameter. With $P$ parameters the cost is about $P \times$ (one forward pass). For
  $P = 200{,}000$ that is impossible.
- Backpropagation: one forward pass + one backward pass, about $2 \times$ (one forward
  pass). The backward pass costs about the same as the forward pass. The speed-up is about
  $P/2$, roughly 100,000 times for $P = 200{,}000$. The trick is dynamic programming
  through the chain rule: reuse results instead of recomputing.

## Page 6: 6. Worked example: a bigger network, layer by layer

Network: **2 inputs, 3 neurons in layer A, 2 neurons in layer B, 1 output.** All neurons
use sigmoid. Loss $= \frac{1}{2}(o - t)^2$.

Picture: the 2-3-2-1 network drawn left to right: inputs $x_1, x_2$ (blue), hidden layer A
$a_1, a_2, a_3$ (green), hidden layer B $b_1, b_2$ (yellow), output $o$ (pink); every node
joined to every node of the next layer. Worth keeping as the reference figure for the
example (not copied: the brief asks for copies from the main deck only).

Given values:

| Item | Value |
|---|---|
| Input | $x_1 = 0.5$, $x_2 = 0.8$ |
| Target | $t = 0.9$ |
| Learning rate | $\eta = 0.5$ |
| Layer A weights | from $x_1$: 0.2, $-0.4$, 0.3; from $x_2$: 0.5, 0.1, $-0.2$ |
| Layer A biases | 0.1, $-0.1$, 0.2 |
| Layer B weights | from $a_1$: 0.3, $-0.2$; from $a_2$: 0.1, 0.4; from $a_3$: $-0.5$, 0.2 |
| Layer B biases | 0.05, $-0.05$ |
| Output weights | from $b_1$: 0.6; from $b_2$: $-0.3$ |
| Output bias | 0.1 |

As matrices (rows are the "from" neurons, columns the "to" neurons):

$$W_A = \begin{bmatrix} 0.2 & -0.4 & 0.3 \\ 0.5 & 0.1 & -0.2 \end{bmatrix}, \quad W_B = \begin{bmatrix} 0.3 & -0.2 \\ 0.1 & 0.4 \\ -0.5 & 0.2 \end{bmatrix}, \quad W_o = \begin{bmatrix} 0.6 \\ -0.3 \end{bmatrix}$$

## Page 7: Step 1: Forward pass; Step 2: Loss

Layer A ($z = x_1 w + x_2 w + \text{bias}$, then sigmoid):

| Neuron | Calculation of $z$ | $z$ | Output $= \sigma(z)$ |
|---|---|---|---|
| $a_1$ | $0.5 \times 0.2 + 0.8 \times 0.5 + 0.1$ | 0.6000 | 0.645656 |
| $a_2$ | $0.5 \times (-0.4) + 0.8 \times 0.1 + (-0.1)$ | $-0.2200$ | 0.445221 |
| $a_3$ | $0.5 \times 0.3 + 0.8 \times (-0.2) + 0.2$ | 0.1900 | 0.547358 |

Layer B:

| Neuron | Calculation of $z$ | $z$ | Output |
|---|---|---|---|
| $b_1$ | $0.6457 \times 0.3 + 0.4452 \times 0.1 + 0.5474 \times (-0.5) + 0.05$ | 0.01454 | 0.503635 |
| $b_2$ | $0.6457 \times (-0.2) + 0.4452 \times 0.4 + 0.5474 \times 0.2 + (-0.05)$ | 0.10843 | 0.527081 |

Output:

| Neuron | Calculation of $z$ | $z$ | Output |
|---|---|---|---|
| $o$ | $0.5036 \times 0.6 + 0.5271 \times (-0.3) + 0.1$ | 0.24406 | 0.560713 |

Step 2: Loss.

$$\text{Loss} = \tfrac{1}{2}(o - t)^2 = \tfrac{1}{2}(0.5607 - 0.9)^2 = 0.057558$$

The prediction (0.5607) is below the target (0.9), so the network must push its output up.

## Page 8: Step 3: Backward pass (errors); Step 4: Gradients

Output neuron (Rule 1). Slope of sigmoid $= o(1 - o)$.

$$d_o = (o - t) \times o \times (1 - o) = (0.5607 - 0.9) \times 0.5607 \times 0.4393 = -0.083571$$

Layer B (Rule 2): carry $d_o$ back through the output weights (0.6 and $-0.3$), then
multiply by each neuron's slope.

| Neuron | Carried error | Slope $=$ out $\times$ (1 $-$ out) | $d$ |
|---|---|---|---|
| $b_1$ | $-0.08357 \times 0.6 = -0.05014$ | 0.24999 | $-0.012535$ |
| $b_2$ | $-0.08357 \times (-0.3) = 0.02507$ | 0.24927 | 0.006249 |

Layer A (Rule 2): each neuron collects errors from $b_1$ and $b_2$ using its outgoing
weights.

| Neuron | Carried error | Slope | $d$ |
|---|---|---|---|
| $a_1$ | $-0.01253 \times 0.3 + 0.00625 \times (-0.2) = -0.00501$ | 0.22878 | $-0.001146$ |
| $a_2$ | $-0.01253 \times 0.1 + 0.00625 \times 0.4 = 0.00125$ | 0.24700 | 0.000308 |
| $a_3$ | $-0.01253 \times (-0.5) + 0.00625 \times 0.2 = 0.00752$ | 0.24776 | 0.001862 |

Step 4: Gradients (Rule 3). Gradient of a weight = (output going in) $\times$ ($d$ of the
neuron it feeds). Bias gradient $= d$.

| Weight | Gradient |
|---|---|
| Output weights ($b_1$, $b_2$) | $0.5036 \times -0.0836 = -0.042089$; $0.5271 \times -0.0836 = -0.044049$ |
| Output bias | $-0.083571$ |
| Layer B weights (rows $a_1, a_2, a_3$; columns $b_1, b_2$) | $a_1$: $-0.008093$, 0.004035; $a_2$: $-0.005581$, 0.002782; $a_3$: $-0.006861$, 0.003421 |
| Layer B biases | $-0.012535$, 0.006249 |
| Layer A weights (rows $x_1, x_2$; columns $a_1, a_2, a_3$) | $x_1$: $-0.000573$, 0.000154, 0.000931; $x_2$: $-0.000917$, 0.000246, 0.001490 |
| Layer A biases | $-0.001146$, 0.000308, 0.001862 |

## Page 9: Step 5: Update; Step 6: Check

Step 5: Update (new $=$ old $- 0.5 \times$ gradient).

| Parameter | Old | New |
|---|---|---|
| Output weights ($b_1$, $b_2$) | 0.6, $-0.3$ | 0.621045, $-0.277976$ |
| Output bias | 0.1 | 0.141786 |
| Layer B weights | 0.3, $-0.2$; 0.1, 0.4; $-0.5$, 0.2 | 0.304047, $-0.202017$; 0.102790, 0.398609; $-0.496569$, 0.198290 |
| Layer B biases | 0.05, $-0.05$ | 0.056267, $-0.053125$ |
| Layer A weights | 0.2, $-0.4$, 0.3; 0.5, 0.1, $-0.2$ | 0.200287, $-0.400077$, 0.299534; 0.500459, 0.099877, $-0.200745$ |
| Layer A biases | 0.1, $-0.1$, 0.2 | 0.100573, $-0.100154$, 0.199069 |

Step 6: Check. Run the forward pass again with the new weights.

- New output $= 0.576979$ (was 0.560713; target 0.9)
- New loss $= 0.052171$ (was 0.057558)

The loss went down, so the update moved the network in the right direction. Repeating many
times brings the output close to 0.9.

> **Observation:** errors shrink going backward ($d_o = -0.0836$, layer B about 0.01,
> layer A about 0.001). This is the start of the vanishing gradient problem with sigmoid
> in deep networks.

## Page 10: 7. Making predictions; 8. Depth vs width

**7. Making predictions**

After training, prediction is just a forward pass with the learned weights. No backward
pass is needed.

Single example:

- Set the input as the first layer's output.
- For each layer: $z$ = (previous outputs $\times$ weights) + bias, then apply the activation.
- The last layer's output is the prediction.

| Task | How to read the output |
|---|---|
| Regression | The output is the predicted number |
| Binary classification | Output above 0.5: class 1; otherwise class 0 |
| Multi-class | Pick the class with the largest output (argmax) |

Batch prediction: to predict many test examples, stack them as rows of one table and run
one forward pass with matrix operations. This is efficient on GPUs, gives all predictions
at once, and is essential for large-scale deployment.

Example: our trained network gives $o = 0.5770$ for input $(0.5, 0.8)$ after one update;
since $0.577 > 0.5$, a binary classifier would say class 1.

**8. Depth vs width**

| | Deeper (more layers) | Wider (more neurons per layer) |
|---|---|---|
| Learns | Step-by-step features (edges, then shapes, then objects) | More features at the same level |
| Strength | Uses parameters efficiently; better generalisation | High capacity |
| Risk | Vanishing or exploding gradients, hard to optimise | Overfitting, many parameters; needs more data |

Why depth matters (image example): layer 1 detects edges and colours; layer 2 combines
them into textures and simple shapes; layer 3 recognises parts (eyes, wheels); layer 4 and
beyond identify whole objects (faces, cars). Deep networks can represent exponentially more
functions than shallow ones with the same number of parameters.

Universal approximation theorem (Cybenko 1989; Hornik et al. 1989): one hidden layer with a
finite number of neurons can approximate any continuous function on a bounded region, given
a suitable activation. But it may need exponentially many neurons; deeper networks are far
more parameter-efficient and generalise better in practice.

Problems in very deep networks:

- Vanishing gradients: early layers barely learn. Fix: ReLU, good initialisation,
  normalisation.
- Exploding gradients: values become huge or NaN. Fix: gradient clipping, good
  initialisation.
- Degradation: training error can rise with depth. Fix: residual (skip) connections as in
  ResNets.

## Page 11: 9. Designing a network

Five key decisions: number of layers, neurons per layer, activation functions, output-layer
design, and regularisation. There is no universal answer; it depends on the problem, the
data and your compute.

Start simple: 2 to 3 hidden layers, 10 to 100 neurons each, then grow only if needed. More
data supports a bigger network; less data needs a smaller one.

| Task | Output neurons | Output activation | Loss |
|---|---|---|---|
| Regression | number of outputs | Linear | MSE |
| Binary classification | 1 | Sigmoid | BCE |
| Multi-class ($C$ classes) | $C$ | Softmax | CCE |

| Hidden activation | When to use | Avoid when |
|---|---|---|
| ReLU | Default choice | Neurons start to die |
| Leaky ReLU / ELU | Deep networks; fixes dying ReLU | Rarely a problem |
| Tanh | Small networks | Very deep networks |
| Sigmoid | Only for binary output | Hidden layers (saturates) |

Common shapes: funnel (wide to narrow, compresses), constant width (uniform), hourglass
(wide, narrow, wide; learns compressed representations).

Regularisation (covered in Modules 10 and 11): L2 weight decay, dropout, early stopping,
batch normalisation.

## Page 12: 10. Training in practice

Before training:

- Standardise (recommended) or min-max scale features; use the same rule for validation
  and test data
- Handle missing values (mean, median or mode, or an indicator variable)
- Encode categories: one-hot for unordered, ordinal for ordered
- Split data into train, validation and test
- Initialise weights randomly, never all zeros (Xavier/Glorot for sigmoid or tanh, He for
  ReLU); biases start at 0

Hyperparameters:

- Learning rate: try 0.001, 0.01, 0.1; Adam often uses 0.001
- Batch size: 32, 64, 128, 256. Larger is faster but may generalise worse; smaller
  generalises better but is slower; GPU memory is the limit
- Epochs: typically 50 to 200; use early stopping on validation loss

Monitoring: track training loss (should fall steadily), validation loss (falls, then
flattens or rises: stop there), accuracy, and gradient sizes (to spot vanishing or
exploding gradients).

Diagnosing problems:

| Symptom | Likely cause | Fix |
|---|---|---|
| Loss is NaN or infinity | Unstable numbers | Lower learning rate, normalise inputs, check gradients |
| Loss not decreasing | Learning rate too small, or a bug | Raise learning rate, check gradient code |
| Loss jumps around | Learning rate too large | Lower it or use a schedule |
| Train loss down, validation loss up | Overfitting | Regularise, dropout, more data |
| Both losses high | Underfitting | Bigger network, train longer |
| Slow convergence | Poor initialisation or features | He/Xavier init, normalise features |
| Gradients near 0 | Vanishing gradients | ReLU, better init, batch norm |
| Gradients huge | Exploding gradients | Gradient clipping, lower learning rate |

## Page 13: Debugging checklist; implementation best practices; 11. The power of deep learning

Debugging checklist.

Before training:

- Features normalised
- Data split into train, validation and test
- Output layer matches the task
- Loss matches the output activation
- Weights not all zeros

During training:

- Training loss decreasing; validation loss tracked separately
- Gradients neither vanishing nor exploding
- No NaN or infinity values
- Training accuracy improving

Sanity checks:

- Overfit a tiny batch; it should reach almost zero loss
- Verify the shapes of all matrices
- Test the forward pass before adding backpropagation

Implementation best practices:

- Vectorise: use matrix operations, never loops over examples; enables GPU speed-ups
- Modular code: separate forward pass, loss and backward pass; test each alone
- Numerical stability: use stable forms (e.g. log-sum-exp for softmax), clip gradients if
  their norm exceeds a threshold, watch for NaN or Inf
- Reproducibility: set random seeds, save hyperparameters, track experiments

**11. The power of deep learning and what comes next**

A DFNN learns hierarchical representations automatically: raw input, then features, then
patterns, then concepts, then prediction, all through gradient-based optimisation.

Deep learning has transformed:

- Computer vision (object detection, segmentation)
- Natural language processing (translation, generation)
- Speech recognition and synthesis
- Game playing (Go, Chess, StarCraft)
- Scientific discovery (protein folding, drug discovery)

## Page 14: Where to go next; 12. How to become proficient; 13. Key takeaways

Where to go next (the table starts at the foot of page 13):

| Topic | Used for |
|---|---|
| Convolutional Neural Networks (CNNs) | Images and spatial data |
| Recurrent Neural Networks (RNNs) | Sequences and time series |
| Transformers (GPT, BERT) | Attention-based models |
| Graph Neural Networks | Graph-structured data |
| Optimisers: Adam, RMSprop, AdaGrad | Faster, steadier training |
| Dropout, Batch Normalisation | Advanced regularisation |
| Transfer learning and pre-training | Reusing trained models |
| Interpretability; compression | Explaining and shrinking models |

DFNNs are the foundation. Master them first.

**12. How to become proficient**

- Implement from scratch: write the forward pass and backpropagation by hand, verify with
  gradient checking, and train on XOR and MNIST.
- Use frameworks well: PyTorch, TensorFlow and JAX do backpropagation automatically, but
  knowing the maths makes debugging easier. Focus on architecture and tuning.
- Experiment and iterate: start simple, add complexity gradually, track experiments, and
  learn from failures (most time goes to debugging).
- Study successful architectures: read papers, examine code, understand the design choices.

**13. Key takeaways**

- Non-linearity is essential; without it a deep network collapses to one linear layer.
- DFNN = stacked layers with non-linear activations, learning features hierarchically.
- Four components: data, model, loss, learning (backpropagation + SGD).
- Backpropagation uses the chain rule to get all gradients with one backward pass.
- Depth gives hierarchical features; width adds capacity but needs more data.
- Initialisation, normalisation and regularisation are critical.
- ReLU for hidden layers; match the output activation and loss to the task.

Practice questions:

- Count the parameters of a $10 \to 20 \to 5 \to 1$ network. (Answer: $220 + 105 + 6 = 331$)
- Why can a single neuron not solve XOR?
- In the worked example, why is $d_o$ negative?
- Repeat Step 5 with $\eta = 0.1$. What happens to the new loss?
- If a backprop pass costs about the same as a forward pass, roughly how many times faster
  is it than the naive method for 200,000 parameters? (About 100,000)

References:

- Goodfellow et al., "Deep Learning", Chapter 6 (www.deeplearningbook.org)
- Zhang et al., "Dive into Deep Learning", Chapters 4 and 5 (d2l.ai)

## Page 15: References (end)

- Nielsen, M., "Neural Networks and Deep Learning" (neuralnetworksanddeeplearning.com)

Source line: DNN Module 5, Deep Feed-Forward Neural Networks (BITS Pilani WILP; the deck's
author is left out). Worked example computed with sigmoid activations and MSE loss.

# neural-modelling.docx

A Word document titled "Neural Networks: A Comprehensive Guide". It is a teaching handout
in four parts: real-life analogies and the key terms; forward and backward propagation
formulas; why bias is needed; and the XOR problem solved by a 2-2-1 sigmoid network with
hand-picked weights (OR and NAND hidden neurons), worked for all four inputs. It ends with
a pizza-delivery analogy for backpropagation and a one-neuron forward, backward and update
example. It uses column vectors, $z = Wa + b$, like the numerical deck. The headings below
follow the document's own.

Pictures: the document holds 37 small pictures, all of them handwritten ink marks (loops,
circles, underlines, brackets, a circled question mark), drawn over the one-neuron example
at the end: on the activation-function line, the "We want to find how much $w$ and $b$
contributed" line, each of the four partial-derivative lines, "Now, apply the chain rule"
(a large loop), the two chain-rule results and the two update lines. They carry no
readable words or numbers; they mark which lines were pointed at in class. Not worth
keeping.

## 1. How Neural Networks Work: Real-Life Analogies

**The Brain Analogy:** neural networks mimic how our brain processes information. Just as
neurons in your brain receive signals, process them, and pass messages to other neurons,
artificial neural networks consist of interconnected nodes that receive inputs, transform
them, and send outputs to the next layer.

**The Decision Committee Analogy:** imagine a hiring committee where each member (neuron)
evaluates a candidate based on different criteria (inputs like experience, education,
skills). Each member assigns weights to these criteria based on their importance, makes a
decision, and passes their recommendation to the next level of decision-makers until a
final hiring decision emerges.

**The Assembly Line Analogy:** think of a car manufacturing plant where raw materials
(inputs) pass through multiple stations (layers). Each station performs specific
transformations, adding value progressively until the final product (output) emerges. Each
worker (neuron) has specialized skills (weights) that determine how they modify the input.

## 2. Key Terms with Analogies and Mathematics

**Neurons/Nodes.** Analogy: like a light bulb that can be dim or bright based on the
electrical current it receives. Mathematics: a neuron computes
output = activation_function(weighted_sum + bias).

**Weights.** Analogy: volume knobs on a mixing board; they control how much influence each
input has on the final output. Mathematics: represented as a matrix $W$, where $w_{ij}$
connects neuron $i$ to neuron $j$ with strength $w_{ij}$.

**Activation Functions.** Analogy: a gatekeeper that decides whether information should
pass through and how much. Mathematics:

- Sigmoid: $\sigma(x) = \frac{1}{1 + e^{-x}}$, squashes values between 0 and 1
- ReLU: $f(x) = \max(0, x)$, passes positive values, blocks negative ones
- Tanh: $\tanh(x) = \frac{e^x - e^{-x}}{e^x + e^{-x}}$, squashes values between $-1$ and 1

**Loss Function.** Analogy: a GPS system that tells you how far you are from your
destination and guides course corrections. Mathematics: Mean Squared Error,

$$L = \frac{1}{2n} \sum (y_{\text{predicted}} - y_{\text{actual}})^2$$

## 3. Hidden Layer Multi-Layer Perceptron (MLP)

**The Translation Analogy:** hidden layers are like translators in a chain. The first
translator converts English to French, the second converts French to German, and the final
one converts German to Spanish. Each translation (hidden layer) creates a new
representation that is more useful for the final task.

**Mathematical Structure:** an MLP with one hidden layer:

- Input layer: $x = [x_1, x_2, \ldots, x_n]$
- Hidden layer: $h = \text{activation}(W_1 x + b_1)$
- Output layer: $y = \text{activation}(W_2 h + b_2)$

**Why Hidden Layers Matter:** they enable the network to learn complex, non-linear
patterns. Without hidden layers, neural networks can only learn linear relationships, like
trying to separate curved data with only straight lines.

## 4. Mathematics of Forward Propagation and Backpropagation

**Forward Propagation.** The information flow: data flows from input to output, layer by
layer. For layer $l$:

$$z^{(l)} = W^{(l)} a^{(l-1)} + b^{(l)} \quad \text{(linear transformation)}$$

$$a^{(l)} = \sigma(z^{(l)}) \quad \text{(activation)}$$

where $z^{(l)}$ = pre-activation values, $a^{(l)}$ = activated outputs, $W^{(l)}$ = weight
matrix for layer $l$, $b^{(l)}$ = bias vector for layer $l$.

**Backpropagation Using Partial Derivatives.**

The Blame Game Analogy: when a project fails, you trace back to see who contributed to the
failure and by how much. Backpropagation does the same: it traces the error backward to
assign "blame" (gradients) to each weight.

Chain rule application. The error gradient for weight $w_{ij}$ is:

$$\frac{\partial L}{\partial w_{ij}} = \frac{\partial L}{\partial a^{(l)}} \times \frac{\partial a^{(l)}}{\partial z^{(l)}} \times \frac{\partial z^{(l)}}{\partial w_{ij}}$$

Step-by-step gradient calculation:

- Output layer error: $\delta^{(L)} = \frac{\partial L}{\partial z^{(L)}} = (a^{(L)} - y) \odot \sigma'(z^{(L)})$
- Hidden layer error: $\delta^{(l)} = \left((W^{(l+1)})^T \delta^{(l+1)}\right) \odot \sigma'(z^{(l)})$
- Weight gradients: $\frac{\partial L}{\partial W^{(l)}} = \delta^{(l)} (a^{(l-1)})^T$
- Bias gradients: $\frac{\partial L}{\partial b^{(l)}} = \delta^{(l)}$

where $\odot$ represents element-wise multiplication.

## 5. The Need for Bias

**The Flexibility Analogy.** Thermostat analogy: bias is like the baseline temperature
setting on a thermostat. Without it, your heating system can only respond proportionally to
outside temperature changes but cannot set a comfortable baseline. Bias allows the neuron
to activate even when all inputs are zero.

**Mathematical Necessity.** Without bias, the activation function always passes through the
origin: $f(0) = 0$. This severely limits the model's flexibility.

Example: consider trying to learn the function $y = x + 3$.

- Without bias: can only learn $y = wx$ (limited to lines through the origin)
- With bias: can learn $y = wx + b$ (can represent any line)

**Decision Boundary Shifting.** The Voting Threshold Analogy: in an election, you might need
50% + 1 votes to win. Bias adjusts this threshold: maybe you need 60% in one district but
only 40% in another, based on local conditions.

Mathematical impact: bias shifts the decision boundary of neurons, allowing them to fire
(activate) at different input thresholds, dramatically increasing the network's
representational power.

Why it is critical: without bias terms, neural networks would be severely constrained in
the functions they can approximate, making them unable to solve many real-world problems
that do not naturally pass through the origin.

(Check: "the activation function always passes through the origin: $f(0) = 0$" holds for
the neuron's weighted sum, not for every activation: a sigmoid neuron with no bias gives
0.5 at zero input. The point meant is that the boundary $w \cdot x = 0$ must pass through
the origin.)

## Solving the XOR Problem with Neural Networks

**The XOR Problem: Why It's Special.** The challenge: XOR (Exclusive OR) is a classic
problem that demonstrates the limitations of simple linear models and the power of neural
networks with hidden layers.

XOR truth table:

| Input A | Input B | Output |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

**Why Single-Layer Perceptrons Fail.** The linear separation problem:

- A single perceptron can only create linear decision boundaries (straight lines)
- XOR data points cannot be separated by any single straight line
- You need a curved or multi-segment boundary

Visual analogy: imagine trying to separate two types of objects with a single rope
stretched straight. If the objects are arranged in an XOR pattern (like the corners of a
square), no single straight rope can separate them properly.

**Solution: Multi-Layer Perceptron (MLP).**

Network architecture: Input Layer (2 neurons) $\to$ Hidden Layer (2 neurons) $\to$ Output
Layer (1 neuron).

The mathematical solution.

Step 1: hidden layer decomposition. The key insight is that XOR can be decomposed into
simpler logical operations:

- Hidden neuron 1: learns the OR operation
- Hidden neuron 2: learns the NAND operation
- Output: combines them as AND(OR, NAND) = XOR

Step 2: weight configuration. For a working XOR network:

```text
Input to Hidden Layer Weights:
W1 = [[20, 20],    # Weights for OR neuron
      [-20, -20]]  # Weights for NAND neuron

Hidden Layer Biases:
b1 = [-10,   # OR bias (fires when at least one input is 1)
      30]    # NAND bias (fires when inputs are NOT both 1)

Hidden to Output Weights:
W2 = [20, 20]  # Both hidden neurons contribute positively

Output Bias:
b2 = -30  # Requires both hidden neurons to fire
```

All neurons use the sigmoid.

**Forward Propagation Example.**

For input [1, 0]:

- Hidden layer: OR neuron $z_1 = 20(1) + 20(0) - 10 = 10 \to \sigma(10) \approx 1$;
  NAND neuron $z_2 = -20(1) + (-20)(0) + 30 = 10 \to \sigma(10) \approx 1$
- Output: $z_3 = 20(1) + 20(1) - 30 = 10 \to \sigma(10) \approx 1$ (correct)

For input [1, 1]:

- Hidden layer: OR neuron $z_1 = 20(1) + 20(1) - 10 = 30 \to \sigma(30) \approx 1$;
  NAND neuron $z_2 = -20(1) + (-20)(1) + 30 = -10 \to \sigma(-10) \approx 0$
- Output: $z_3 = 20(1) + 20(0) - 30 = -10 \to \sigma(-10) \approx 0$ (correct)

**The Geometric Interpretation.** Decision boundary transformation:

- Hidden layer: creates two linear boundaries
  - OR boundary: separates (0,0) from the others
  - NAND boundary: separates (1,1) from the others
- Output layer: combines these boundaries, creating a non-linear decision region that
  correctly classifies XOR

The Mapping Analogy: think of the hidden layer as creating a new coordinate system where
the XOR problem becomes linearly separable. It is like rotating and stretching the original
space until the problem becomes solvable with a straight line.

**Training Process.** Backpropagation steps:

1. Forward pass: compute predictions
2. Error calculation: compare with the true XOR outputs
3. Backward pass: calculate gradients using the chain rule
4. Weight updates: adjust weights to minimize error

Key learning phases:

- Phase 1: the network learns to separate (0,0) and (1,1) from (0,1) and (1,0)
- Phase 2: fine-tunes to correctly classify all four cases

**Why This Solution Works.** Universal approximation: the hidden layer creates a richer
feature space where:

- Linear combinations of inputs become non-linear functions
- Multiple decision boundaries can be combined
- Complex patterns become learnable

The Restaurant Analogy: imagine you are a food critic trying to rate restaurants. A single
criterion (like "expensive = good") will not work for all cases. But if you have multiple
critics (hidden neurons), each with different expertise (weights), their combined judgment
(output layer) can capture complex preferences that no single criterion could.

**Broader Implications.** Proof of concept: solving XOR demonstrated that:

- Multi-layer networks can solve non-linearly separable problems
- Hidden layers are essential for complex pattern recognition
- Neural networks can approximate any continuous function (Universal Approximation Theorem)

This simple XOR solution opened the door to modern deep learning by proving that neural
networks with hidden layers could solve problems that seemed impossible for linear models.

## Detailed XOR Calculations Step-by-Step

The exact calculations before applying the sigmoid function, for each input case.

Network configuration (as above): $W_1 = \begin{bmatrix} 20 & 20 \\ -20 & -20 \end{bmatrix}$
(row 1: OR neuron, row 2: NAND neuron), $b_1 = [-10, 30]$, $W_2 = [20, 20]$, $b_2 = -30$.

**Case 1: input [0, 0].**

$$z_1 = w_{11} x_1 + w_{12} x_2 + b_1 = 20 \times 0 + 20 \times 0 + (-10) = 0 + 0 - 10 = -10$$

$$z_2 = w_{21} x_1 + w_{22} x_2 + b_2 = (-20) \times 0 + (-20) \times 0 + 30 = 0 + 0 + 30 = 30$$

After sigmoid: $h_1 = \sigma(-10) \approx 0$, $h_2 = \sigma(30) \approx 1$.

$$z_3 = w_{31} h_1 + w_{32} h_2 + b_3 = 20 \times 0 + 20 \times 1 + (-30) = 0 + 20 - 30 = -10$$

Final output: $\sigma(-10) \approx 0$ (correct for XOR).

(Here the document's $b_1, b_2$ are the two hidden biases and $b_3$ the output bias.)

**Case 2: input [0, 1].**

$$z_1 = 20 \times 0 + 20 \times 1 + (-10) = 0 + 20 - 10 = 10$$

$$z_2 = (-20) \times 0 + (-20) \times 1 + 30 = 0 - 20 + 30 = 10$$

After sigmoid: $h_1 = \sigma(10) \approx 1$, $h_2 = \sigma(10) \approx 1$.

$$z_3 = 20 \times 1 + 20 \times 1 + (-30) = 20 + 20 - 30 = 10$$

Final output: $\sigma(10) \approx 1$ (correct for XOR).

**Case 3: input [1, 0].**

$$z_1 = 20 \times 1 + 20 \times 0 + (-10) = 20 + 0 - 10 = 10$$

$$z_2 = (-20) \times 1 + (-20) \times 0 + 30 = -20 + 0 + 30 = 10$$

After sigmoid: $h_1 = \sigma(10) \approx 1$, $h_2 = \sigma(10) \approx 1$.

$$z_3 = 20 \times 1 + 20 \times 1 + (-30) = 20 + 20 - 30 = 10$$

Final output: $\sigma(10) \approx 1$ (correct for XOR).

**Case 4: input [1, 1].**

$$z_1 = 20 \times 1 + 20 \times 1 + (-10) = 20 + 20 - 10 = 30$$

$$z_2 = (-20) \times 1 + (-20) \times 1 + 30 = -20 - 20 + 30 = -10$$

After sigmoid: $h_1 = \sigma(30) \approx 1$, $h_2 = \sigma(-10) \approx 0$.

$$z_3 = 20 \times 1 + 20 \times 0 + (-30) = 20 + 0 - 30 = -10$$

Final output: $\sigma(-10) \approx 0$ (correct for XOR).

**Summary table of pre-sigmoid values:**

| Input | Hidden 1 ($z_1$) | Hidden 2 ($z_2$) | Output ($z_3$) | Final result |
|---|---|---|---|---|
| [0,0] | $-10$ | 30 | $-10$ | 0 |
| [0,1] | 10 | 10 | 10 | 1 |
| [1,0] | 10 | 10 | 10 | 1 |
| [1,1] | 30 | $-10$ | $-10$ | 0 |

**Key insights from the raw calculations:**

- Hidden neuron 1 (OR): produces positive values (10, 30) when at least one input is 1,
  negative ($-10$) when both are 0
- Hidden neuron 2 (NAND): produces positive values (10, 30) except when both inputs are 1
  ($-10$)
- Output logic: only produces positive values (10) when exactly one input is 1, negative
  ($-10$) otherwise

The beauty is in how the biases and weights are carefully chosen so that the linear
combinations create the exact decision boundaries needed for XOR classification!

## Analogy: The Pizza Delivery Problem

Imagine you are running a pizza delivery service. Your goal is to deliver pizzas quickly
and hot.

- The input: the customer's order (e.g. pepperoni, large).
- The process (neural network):
  - Layer 1 (preparation): the cook prepares the pizza based on the order.
  - Layer 2 (baking): the pizza is baked in the oven.
  - Layer 3 (delivery): the delivery driver drives the pizza to the customer.
- The output: the customer receives the pizza.
- The loss (error): the customer is unhappy because the pizza is cold and the toppings are
  wrong.

Backpropagation is figuring out who to blame and how to fix the problem.

- The customer (loss): the customer's unhappiness is the starting point.
- Delivery driver: was the driver slow? Did they take the wrong route?
- Oven: was the oven not hot enough? Did it bake unevenly?
- Cook: did the cook use the wrong ingredients? Did they not prepare it correctly?

How to fix it:

- Delivery driver: tell them to drive faster or take a better route.
- Oven: adjust the temperature or fix the heating elements.
- Cook: retrain them on the correct recipes and preparation methods.

In neural networks:

- The "cook", "oven" and "driver" are like the layers of the neural network.
- The "adjustments" are like changing the weights and biases.
- Backpropagation is the process of figuring out how much each layer contributed to the
  error and adjusting them accordingly.

## Simplified Math Example: One Neuron

A single neuron with one input, one weight, one bias, and a sigmoid activation function.

| Item | Value |
|---|---|
| Input | $x = 2$ |
| Weight | $w = 0.5$ |
| Bias | $b = 0.1$ |
| Activation function | $\sigma(z) = \frac{1}{1 + e^{-z}}$ |
| Target output | $t = 0.8$ |
| Loss function | $L = 0.5 (y - t)^2$ |

**1. Forward pass.**

- Weighted sum: $z = w x + b = 0.5 \times 2 + 0.1 = 1.1$
- Sigmoid: $y = \sigma(z) = \frac{1}{1 + e^{-1.1}} \approx 0.75$
- Loss: $L = 0.5 (0.75 - 0.8)^2 = 0.5 (-0.05)^2 = 0.00125$

**2. Backward pass.** We want to find how much $w$ and $b$ contributed to the loss $L$: we
need $\frac{\partial L}{\partial w}$ and $\frac{\partial L}{\partial b}$.

- $\frac{\partial L}{\partial y} = y - t = 0.75 - 0.8 = -0.05$ (derivative of the loss with
  respect to the output)
- $\frac{\partial y}{\partial z} = \sigma(z)(1 - \sigma(z)) = 0.75 \times (1 - 0.75) = 0.1875$
  (derivative of the sigmoid with respect to its input)
- $\frac{\partial z}{\partial w} = x = 2$ (derivative of the weighted sum with respect to
  the weight)
- $\frac{\partial z}{\partial b} = 1$ (derivative of the weighted sum with respect to the
  bias)

Now apply the chain rule:

$$\frac{\partial L}{\partial w} = \frac{\partial L}{\partial y} \cdot \frac{\partial y}{\partial z} \cdot \frac{\partial z}{\partial w} = -0.05 \times 0.1875 \times 2 = -0.01875$$

$$\frac{\partial L}{\partial b} = \frac{\partial L}{\partial y} \cdot \frac{\partial y}{\partial z} \cdot \frac{\partial z}{\partial b} = -0.05 \times 0.1875 \times 1 = -0.009375$$

**3. Update the weights and biases**, with learning rate $\eta = 0.1$:

$$w = w - \eta \frac{\partial L}{\partial w} = 0.5 - 0.1 \times (-0.01875) = 0.5 + 0.001875 = 0.501875$$

$$b = b - \eta \frac{\partial L}{\partial b} = 0.1 - 0.1 \times (-0.009375) = 0.1 + 0.0009375 = 0.1009375$$

After this update, the neuron will produce a slightly different output, hopefully closer to
the target 0.8. This process is repeated many times with different inputs to train the
neuron.

(The document rounds $\sigma(1.1) = 0.7503$ to 0.75 and carries the rounded value through.)

**Key points:**

- Forward pass: calculate the output and the loss.
- Backward pass: calculate the gradients of the loss with respect to the weights and biases
  using the chain rule.
- Update: adjust the weights and biases to reduce the loss.
