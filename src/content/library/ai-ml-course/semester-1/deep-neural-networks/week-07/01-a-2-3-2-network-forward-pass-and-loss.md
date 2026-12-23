---
title: "A 2-3-2 network by hand: the forward pass and the loss"
date: 2026-12-13
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Every number in the forward pass and loss of a small network with ReLU, sigmoid, and binary cross-entropy, worked by hand."
---

One training step has four parts. The forward pass computes the outputs. The loss measures how far they are from the targets. The backward pass finds how the loss changes with each weight. The update changes the weights. This post works through the first two, by hand, on one small network, with every number shown. The [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/) does the other two on the same network.

## What changed from the earlier network

The [2-3-2-1 network](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/) put sigmoid activations everywhere, used half the squared error as its loss, and aimed at a single target of 0.9. The network here makes two main changes: a different hidden activation, and a different loss to match a different task.

| | 2-3-2-1 network | 2-3-2 here |
| --- | --- | --- |
| Task | one number, target 0.9 | two yes-or-no answers |
| Hidden activation | sigmoid | ReLU |
| Output activation | sigmoid | sigmoid |
| Loss | half squared error | binary cross-entropy |

The hidden layer now uses ReLU, the [usual choice for hidden layers today](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/). The output layer keeps the sigmoid, because each output has to be a probability between 0 and 1. The loss follows from the task:

- The answer is a number (regression): mean squared error.
- Each answer is yes or no (binary classification): [binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/), BCE.
- The answer is exactly one of several classes (multi-class): [categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/).

Both targets here are 1 or 0, and each output is its own yes-or-no question, so BCE is the right choice.

The layout is the same as in the 2-3-2-1 network: all vectors are columns, and a layer computes $z = Wa + b$. Some books and libraries write an example as a row and multiply $xW$ instead. The weight matrix is then the transpose of the one here (rows and columns swapped), so a $3 \times 2$ matrix becomes $2 \times 3$. The same numbers come out.

## The network

The name 2-3-2 gives the layer sizes: 2 inputs, 3 hidden neurons, 2 outputs. That is one hidden layer of three neurons, not three hidden layers. Likewise one output layer of two neurons.

```figure
net
The 2-3-2 network. Inputs x1 and x2, bias nodes holding 1, hidden layer h1 h2 h3, outputs o1 and o2 with their targets.
```

The input is one example with two features: $x_1 = 1.0$ and $x_2 = 0.5$. We write $d = 2$ for the number of inputs and $K = 2$ for the number of outputs. Each of the $K$ outputs here is a separate yes-or-no question. The targets are $y = [1, 0]$: the first output should say yes, the second no. Only one example is used here. With $N$ examples the loss would also be averaged over them.

## The weights and biases

$$
W^{[1]} = \begin{bmatrix}
0.5 & 0.2 \\
-0.3 & 0.8 \\
0.1 & -0.4
\end{bmatrix}
$$

$$
b^{[1]} = \begin{bmatrix}
0.1 \\ -0.2 \\ 0.3
\end{bmatrix}
$$

$$
W^{[2]} = \begin{bmatrix}
0.4 & -0.1 & 0.6 \\
0.2 & 0.7 & -0.3
\end{bmatrix}
$$

$$
b^{[2]} = \begin{bmatrix}
0.2 \\ -0.1
\end{bmatrix}
$$

The number in square brackets is the layer, not a power. $[1]$ is the hidden layer, the first layer with weights. $[2]$ is the output layer. The input counts as layer 0, so $a^{[0]} = x$.

These weights and biases are starting values, chosen at random before training. Training changes them a little at every step (backward pass and update). The forward pass only reads them.

Each layer does two steps:

$$
\begin{aligned}
z^{[l]} &= W^{[l]} \, a^{[l-1]} + b^{[l]} \\
a^{[l]} &= g^{[l]}\!\big(z^{[l]}\big)
\end{aligned}
$$

Here $a^{[l-1]}$ is the column of outputs from the layer before. $W^{[l]}$ is the weight matrix of layer $l$. $b^{[l]}$ is its bias column. $z^{[l]}$ is the column of weighted sums, the [pre-activation](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/). $g^{[l]}$ is the activation function, applied to each entry on its own: ReLU for layer 1, sigmoid for layer 2.

All vectors are columns. When a column appears in a line of text it is printed flat, like $[0.7, -0.1, 0.2]$, to save space.

## Reading the weight matrix

Each row of $W^{[l]}$ holds the weights that go into one neuron of layer $l$. Each column holds the weights that come from one neuron of the layer before. The entry in row $k$, column $j$, written $W^{[l]}_{kj}$, is the weight on the line from neuron $j$ of the previous layer to neuron $k$. For example, $W^{[2]}_{13} = 0.6$: the line from $h_3$ to $o_1$.

```figure
rows
Left: the two lines into h1, carrying weights 0.5 and 0.2. Right: row 1 of W[1] holds the same two numbers.
```

$W^{[1]}$ is $3 \times 2$ and $W^{[2]}$ is $2 \times 3$. The general rule: $W^{[l]}$ is $n_l \times n_{l-1}$ and $b^{[l]}$ has $n_l$ entries, where $n_l$ is the number of neurons in layer $l$ and $n_0 = d$. This holds for any fully connected layer when vectors are columns.

The reason is dimensional. An $n_l \times n_{l-1}$ matrix times a column of $n_{l-1}$ entries gives a column of $n_l$ entries: one weighted sum per neuron of the layer. Each row of the matrix contributes one [dot product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) with the input column, which becomes one neuron's weighted sum.

## The bias node

A bias is a [weight on an extra input whose value is always 1](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/01-from-brain-cell-to-artificial-neuron/). It is drawn as a bias node, sometimes written $x_0$. Apart from the fixed value, it works like any other input.

There is one bias node per layer, not one per input. The bias node beside the inputs has a line to each of the 3 hidden neurons, so it carries 3 weights: $b^{[1]} = [0.1, -0.2, 0.3]$. The bias node beside the hidden layer has a line to each of the 2 outputs, so it carries 2 weights: $b^{[2]} = [0.2, -0.1]$.

## Layer 1: the weighted sums

Each row of $W^{[1]}$ is [multiplied entry-by-entry with the column $x$ and summed](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/). That dot product gives one hidden neuron's weighted sum before the bias. Then the bias for that neuron is added.

```figure
matvec
W[1] times x plus b[1] shown as grids. Row 1, the input column, the first bias and the first result are highlighted.
```

| Neuron | Dot product, then the bias |
| --- | --- |
| $h_1$ | $0.5(1.0) + 0.2(0.5)$<br>$= 0.6$<br>$0.6 + 0.1 = 0.7$ |
| $h_2$ | $-0.3(1.0) + 0.8(0.5)$<br>$= 0.1$<br>$0.1 - 0.2 = -0.1$ |
| $h_3$ | $0.1(1.0) - 0.4(0.5)$<br>$= -0.1$<br>$-0.1 + 0.3 = 0.2$ |

The matrix product alone gives $W^{[1]}x = [0.6, 0.1, -0.1]$. After the biases, $z^{[1]} = [0.7, -0.1, 0.2]$.

## ReLU, and a neuron switched off

[ReLU](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) keeps a positive number and turns anything else into zero: $\text{ReLU}(z) = \max(0, z)$.

$$
\begin{aligned}
a^{[1]} &= [\max(0,\; 0.7),\\
&\quad\ \max(0,\; {-0.1}),\\
&\quad\ \max(0,\; 0.2)] \\
&= [0.7,\ 0,\ 0.2]
\end{aligned}
$$

```figure
relu
The network after ReLU. Neuron h2, with z = -0.1, outputs 0 and is marked off. Its two lines to the outputs are faded.
```

Neuron $h_2$ has $z = -0.1$, so its output is exactly 0. A ReLU neuron whose output is 0 is **switched off** (inactive) for that input. Its two outgoing weights, $-0.1$ to $o_1$ and $0.7$ to $o_2$, get multiplied by zero. The output layer receives nothing from $h_2$. For this input the outputs are the same as if $h_2$ were not there at all.

The backward pass will see the same thing: ReLU's slope is 0 where $z$ is negative, so no error flows back through $h_2$, and its own weights and bias do not change in this step. The [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/) shows that in numbers.

Whether a neuron is switched off depends on the input. Neuron $h_2$ computes $z = -0.3x_1 + 0.8x_2 - 0.2$. With $x_1 = 1.0$, it is positive once $x_2$ rises above 0.625. The input $(1.0, 0.7)$ gives $z = 0.06$, and the neuron is on.

A neuron that is off for every input in the data is called **dead**, which is different from switched off on one input. A dead neuron has gradient zero on every example, so gradient descent never changes its weights or bias. In the first hidden layer it then stays off for good, because its inputs are the data and never change. This is the [dying ReLU problem](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/). Some texts say "dead" for off on one input. Here the two words are kept apart: $h_2$ is switched off, not dead.

[Sigmoid](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) never does this. At $z = -0.1$ it gives $1/(1 + e^{0.1}) = 0.475$, above zero for every finite $z$. Small changes in the input still move it a little.

## Layer 2 and the sigmoid

The same two steps run again, now with $W^{[2]}$, $b^{[2]}$, and the sigmoid. The input to this layer is $a^{[1]} = [0.7, 0, 0.2]$, the output of the ReLU, not $z^{[1]}$.

| Neuron | Dot product, then the bias |
| --- | --- |
| $o_1$ | $0.4(0.7) - 0.1(0)$<br>$+\ 0.6(0.2)$<br>$= 0.28 + 0 + 0.12$<br>$= 0.4$<br>$0.4 + 0.2 = 0.6$ |
| $o_2$ | $0.2(0.7) + 0.7(0)$<br>$-\ 0.3(0.2)$<br>$= 0.14 + 0 - 0.06$<br>$= 0.08$<br>$0.08 - 0.1 = -0.02$ |

The middle term is zero both times. The middle column of $W^{[2]}$ holds the weights out of $h_2$, and they all meet its output of 0.

So $z^{[2]} = [0.6, -0.02]$. Now the sigmoid, $\sigma(z) = 1/(1 + e^{-z})$:

$$
\begin{aligned}
\sigma(0.6) &= \frac{1}{1 + e^{-0.6}} \\
&= \frac{1}{1 + 0.5488} \\
&= 0.6457
\end{aligned}
$$

$$
\begin{aligned}
\sigma(-0.02) &= \frac{1}{1 + e^{0.02}} \\
&= \frac{1}{1 + 1.0202} \\
&= 0.4950
\end{aligned}
$$

The prediction is $\hat{y} = a^{[2]} = [0.646, 0.495]$.

```figure
sig
The sigmoid curve with o1 and o2 placed near the middle. Measured gaps show o1 is 0.354 below its target of 1, and o2 is 0.495 above its target of 0.
```

Both outputs sit near 0.5. That is expected: small starting weights and inputs of ordinary size produce small $z$ values, and the sigmoid near zero is near 0.5. This is an untrained network, unsure of both answers. Output $o_1$ is 0.354 below its target. Output $o_2$ is 0.495 above its target, so it is further off.

## Two outputs that do not add to 1

The two outputs add to $0.646 + 0.495 = 1.141$. There is nothing wrong with that. Each sigmoid output is its own yes-or-no question, its own probability. Nothing ties the two together. This fits a task where any number of answers can be yes: does the photo show a person, and was it taken outdoors. That kind of task, with [a separate yes or no per label](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/), is called multi-label classification.

When the task is one choice between two classes, the usual design is a single sigmoid output, or [softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) over two outputs, which makes them add to 1. Two-class softmax is the sigmoid of the gap between the two scores.

## The forward pass as a graph

A [computational graph](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/) draws a calculation as a chain of values, each computed from the ones before it. An earlier post drew one for linear regression.

```figure
graph
The forward pass top to bottom. Each step shows what it uses and the value it produces. The loss at the bottom is highlighted.
```

Each layer is two steps: weighted sums, then activation. The last step compares $a^{[2]}$ with the target.

The backward pass runs the same chain from the bottom up, and uses values that were stored on the way down:

- $z^{[1]}$, to know which ReLU slopes are 0.
- $a^{[1]}$, for the gradients of the output weights.
- $a^{[2]}$, for the error at the output.
- $x$, for the gradients of the first layer's weights.

So in training the [forward pass keeps the values of every layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/).

## The loss

The loss is [binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/) for one example, averaged over the $K$ outputs:

$$
\begin{aligned}
L = -\frac{1}{K} \sum_{k=1}^{K}
\big[&\, y_k \ln a^{[2]}_k \\
&\!\! + (1 - y_k) \\
&\!\! \times \ln(1 - a^{[2]}_k)
\big]
\end{aligned}
$$

Here $K = 2$. $y_k$ is the target of output $k$, either 0 or 1. $a^{[2]}_k$ is its predicted probability. $\ln$ is the natural log (the same log earlier posts write $\log$). This is the [BCE of a single neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/), taken for each output and then averaged.

Because the target is 0 or 1, [one of the two terms in each output is multiplied by zero and drops out](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/#fig-switch):

- Target 1 keeps $-\ln a$.
- Target 0 keeps $-\ln(1 - a)$.

Putting in the targets:

$$
\begin{aligned}
L &= -\tfrac{1}{2}\big[
1 \cdot \ln 0.646 \\
&\quad + 0 \cdot \ln 0.354 \\
&\quad + 0 \cdot \ln 0.495 \\
&\quad + 1 \cdot \ln 0.505
\big] \\
&= -\tfrac{1}{2}\big[
\ln 0.646 + \ln 0.505
\big] \\
&= -\tfrac{1}{2}\big[
(-0.437) + (-0.683)
\big] \\
&= 0.560
\end{aligned}
$$

```figure
loss
Three bars on one scale. Output o1 contributes 0.437. Output o2 contributes 0.683. The loss, the mean of the two, is 0.560.
```

The second output costs more (0.683 against 0.437) because it is further from its target. Training will try to make 0.560 smaller.

The $\frac{1}{2}$ is the mean of the two terms rather than their sum, and it halves every gradient. The [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/) shows what that changes.

## Try it: move the inputs

The demo below runs the same network with the same weights and targets $[1, 0]$. Two sliders let you change $x_1$ and $x_2$ from $-1$ to 2, in steps of 0.1. It recomputes $z^{[1]}$, $a^{[1]}$, $z^{[2]}$, both outputs, and the loss. A hidden neuron that is switched off turns grey and its lines fade.

It starts at the worked example, with $h_2$ off. Before touching anything: from $z = -0.3x_1 + 0.8x_2 - 0.2$, predict how far $x_2$ must rise to switch $h_2$ on. Then check with the slider.

```js canvas title="Move the inputs of the 2-3-2 network" size=340x470 hide-code
// The 2-3-2 network of this post, live. Two sliders set the inputs x1 and x2.
// The network is redrawn with every value: a hidden neuron whose z is 0 or
// less is switched off (ReLU gives 0), drawn grey, with its lines faded.
var W1 = [[0.5, 0.2], [-0.3, 0.8], [0.1, -0.4]], B1 = [0.1, -0.2, 0.3];
var W2 = [[0.4, -0.1, 0.6], [0.2, 0.7, -0.3]], B2 = [0.2, -0.1];
var Y = [1, 0];                      // the targets
var X_MIN = -1, X_MAX = 2, X_STEP = 0.1;
var x = [1.0, 0.5];                  // start at the worked example
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', OFF = '#4a4e5c', LINE = '#6b7080';
var X1C = '#7895d8', X2C = '#f2a65a', OUTC = '#9fd3a8', SHUT = '#2a2d36';
//
// Layout, in canvas units.
var IN = [[44, 78], [44, 162]], HID = [[170, 48], [170, 120], [170, 192]], OUT = [[290, 84], [290, 156]];
var R = 19;
var TL = 70, TR = 316, T1 = 382, T2 = 440;   // slider tracks
//
function sigmoid(v) { return 1 / (1 + Math.exp(-v)); }
function forward() {
  var z1 = [], a1 = [], z2 = [], a2 = [];
  for (var i = 0; i < 3; i++) {
    z1[i] = W1[i][0] * x[0] + W1[i][1] * x[1] + B1[i];
    a1[i] = Math.max(0, z1[i]);
  }
  for (var k = 0; k < 2; k++) {
    z2[k] = W2[k][0] * a1[0] + W2[k][1] * a1[1] + W2[k][2] * a1[2] + B2[k];
    a2[k] = sigmoid(z2[k]);
  }
  var loss = 0;
  for (k = 0; k < 2; k++) loss -= Y[k] * Math.log(a2[k]) + (1 - Y[k]) * Math.log(1 - a2[k]);
  return { z1: z1, a1: a1, z2: z2, a2: a2, loss: loss / 2 };
}
function fmt(v, d) {
  var s = v.toFixed(d);
  if (Number(s) === 0) s = (0).toFixed(d);   // no "-0.00"
  return s;
}
function line(p, q, colour, alpha, width) {
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
  ctx.globalAlpha = 1;
}
function node(p, fill, stroke, label, colour) {
  ctx.fillStyle = fill;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = colour;
  ctx.font = '12px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(label, p[0], p[1] + 4);
}
function draw() {
  var r = forward();
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // Connections first, under the nodes. Lines out of a switched-off neuron are faded.
  for (var j = 0; j < 2; j++) for (var i = 0; i < 3; i++) line(IN[j], HID[i], LINE, 0.8, 1);
  for (i = 0; i < 3; i++) for (var k = 0; k < 2; k++) line(HID[i], OUT[k], LINE, r.a1[i] > 0 ? 0.8 : 0.15, 1);
  // Nodes, each showing its value.
  node(IN[0], '#11131a', X1C, x[0].toFixed(1), X1C);
  node(IN[1], '#11131a', X2C, x[1].toFixed(1), X2C);
  for (i = 0; i < 3; i++) {
    var on = r.a1[i] > 0;
    node(HID[i], on ? '#11131a' : SHUT, on ? TEXT : OFF, on ? r.a1[i].toFixed(2) : '0', on ? TEXT : DIM);
    ctx.font = '12px monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = on ? DIM : TEXT;
    ctx.fillText(on ? 'h' + (i + 1) : 'h' + (i + 1) + ' off', HID[i][0] + R + 6, HID[i][1] - R + 2);
  }
  for (k = 0; k < 2; k++) {
    node(OUT[k], '#11131a', OUTC, r.a2[k].toFixed(3), OUTC);
    ctx.fillStyle = DIM;
    ctx.font = '12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('y = ' + Y[k], OUT[k][0], OUT[k][1] + R + 16);
  }
  // Read-outs.
  ctx.font = '13px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText('z[1] = [' + fmt(r.z1[0], 2) + ', ' + fmt(r.z1[1], 2) + ', ' + fmt(r.z1[2], 2) + ']', 16, 248);
  ctx.fillText('a[1] = [' + fmt(r.a1[0], 2) + ', ' + fmt(r.a1[1], 2) + ', ' + fmt(r.a1[2], 2) + ']', 16, 270);
  ctx.fillText('z[2] = [' + fmt(r.z2[0], 3) + ', ' + fmt(r.z2[1], 3) + ']', 16, 292);
  ctx.fillStyle = OUTC;
  ctx.fillText('a[2] = [' + fmt(r.a2[0], 3) + ', ' + fmt(r.a2[1], 3) + ']', 16, 314);
  ctx.fillStyle = TEXT;
  ctx.fillText('loss = ' + r.loss.toFixed(3), 16, 336);
  slider('x1', x[0], T1, X1C);
  slider('x2', x[1], T2, X2C);
}
function slider(name, value, y, colour) {
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, y); ctx.lineTo(TR, y); ctx.stroke();
  var zero = TL + (0 - X_MIN) / (X_MAX - X_MIN) * (TR - TL);
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(zero, y - 6); ctx.lineTo(zero, y + 6); ctx.stroke();
  ctx.fillStyle = colour;
  ctx.beginPath(); ctx.arc(TL + (value - X_MIN) / (X_MAX - X_MIN) * (TR - TL), y, 9, 0, Math.PI * 2); ctx.fill();
  ctx.font = '13px monospace';
  ctx.textAlign = 'right';
  ctx.fillText(name, TL - 18, y + 5);
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.fillText('-1', TL, y + 24);
  ctx.fillText('0', zero, y + 24);
  ctx.fillText('2', TR, y + 24);
}
//
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return { x: (p.clientX - rect.left) * (w / rect.width), y: (p.clientY - rect.top) * (h / rect.height) };
}
// Each slider takes touches in a band 52 units tall around its track.
function which(pos) {
  if (Math.abs(pos.y - T1) < 26) return 0;
  if (Math.abs(pos.y - T2) < 26) return 1;
  return -1;
}
function setFrom(i, pos) {
  var t = Math.max(0, Math.min(1, (pos.x - TL) / (TR - TL)));
  var v = Math.round((X_MIN + t * (X_MAX - X_MIN)) / X_STEP) * X_STEP;
  x[i] = Math.abs(v) < 1e-9 ? 0 : Number(v.toFixed(1));
}
var active = -1, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  active = -1; // a new press always starts with no slider held
  var pos = getPos(e);
  active = which(pos);
  if (active < 0) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  setFrom(active, pos);
  draw();
}
function move(e) {
  if (active < 0) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setFrom(active, getPos(e));
  draw();
}
function release() { active = -1; }
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
addListener(canvas, 'touchcancel', release);
//
draw();
```

Next, try to find an input that switches off $h_1$ (a negative $x_1$ is a good start). Watch how, while a neuron is off, a small move of an input changes the outputs only through the neurons that are still on.

> **Answers.** With $x_1 = 1.0$, neuron $h_2$ comes on at $x_2 = 0.7$, the first slider step above $0.625$. The input $(-0.5, 0.5)$ switches off $h_1$, with $h_2$ and $h_3$ on:
>
> $$
> \begin{aligned}
> z_1 &= 0.5(-0.5) + 0.2(0.5) \\
> &\quad + 0.1 = -0.05
> \end{aligned}
> $$
>
> No input in the demo's range switches off $h_2$ and $h_3$ together (it would need $x_1$ of 4 or more).

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $[l]$ | "layer l": the layer number as a superscript; 0 is the input |
| $x$, $a^{[0]}$ | "x", "a zero": the input column |
| $W^{[l]}$ | "W of layer l": the weights into layer $l$, one row per neuron |
| $W^{[l]}_{kj}$ | "W k j": weight into neuron $k$ from neuron $j$ of the layer before |
| $b^{[l]}$ | "b of layer l": the biases of layer $l$ |
| $z^{[l]}$ | "z of layer l": weighted sums, before the activation |
| $a^{[l]}$ | "a of layer l": outputs, after the activation |
| $g^{[l]}$ | "g of layer l": activation function of layer $l$ |
| $n_l$ | "n l": number of neurons in layer $l$ |
| $d$, $K$ | "d", "capital K": number of inputs, number of outputs |
| $h_1$, $o_1$ | "h one", "o one": first hidden neuron, first output neuron |
| $\sigma$ | "sigma": the sigmoid |
| $y$, $\hat{y}$ | "y", "y hat": the targets, the predictions; here $\hat{y} = a^{[2]}$ |
| $\ln$ | "natural log": log base $e$ |
| $L$ | "capital L": the loss |

## What to remember

- Each layer: $z^{[l]} = W^{[l]} a^{[l-1]} + b^{[l]}$, then $a^{[l]} = g^{[l]}(z^{[l]})$, with $a^{[0]} = x$.
- $W^{[l]}$ is $n_l \times n_{l-1}$: row = neuron the weights go into, column = neuron they come from. This holds when vectors are columns.
- Bias = weight on a node that always holds 1. One bias node per layer, one weight to each neuron it feeds, so $b^{[l]}$ has $n_l$ entries.
- Input $(1.0, 0.5)$: $z^{[1]} = [0.7, -0.1, 0.2]$, $a^{[1]} = [0.7, 0, 0.2]$, $z^{[2]} = [0.6, -0.02]$, $a^{[2]} = [0.646, 0.495]$, $L = 0.560$.
- A ReLU neuron with $z \le 0$ outputs 0: switched off for that input. It passes nothing forward and gets no gradient (slope at exactly 0 is taken as 0 by convention). Off for every input = dead.
- Each sigmoid output is a separate yes-or-no probability. Two of them need not add to 1.
- BCE: one term per output, $-\ln a$ for target 1, $-\ln(1 - a)$ for target 0, then the mean.

## Test yourself

1. Run the forward pass for $x = (0.5, 1.0)$ with the same weights and targets $[1, 0]$. Which hidden neuron is switched off? What is the loss?

2. A network has 4 inputs, one hidden layer of 5 neurons, and 3 outputs, with vectors as columns. What are the shapes of $W^{[1]}$, $b^{[1]}$, $W^{[2]}$, $b^{[2]}$? Which entry is the weight from the fifth hidden neuron to the second output?

3. Choose the output layer and loss for each task: (a) price of a flat, (b) is an email spam, (c) which digit 0 to 9 a picture shows, (d) which of three tags (beach, people, night) apply to a photo, where any number can apply.

4. Someone sees $[0.646, 0.495]$ and says the network is broken because probabilities must add to 1. What is wrong with the claim?

5. Draw the 2-3-2 network from memory with its two bias nodes. Mark the line of $W^{[2]}_{21}$. Write each weight matrix's shape beside its lines.

6. A single sigmoid neuron outputs 0.9 for an example with label 1, and 0.9 for another example with label 0. What is the BCE of each?

> **Answers.**
>
> 1. $W^{[1]}x = [0.45, 0.65, -0.35]$. After biases, $z^{[1]} = [0.55, 0.45, -0.05]$. After ReLU, $a^{[1]} = [0.55, 0.45, 0]$: $h_3$ is switched off this time. Then:
>
> $$
> \begin{aligned}
> z^{[2]}_1 &= 0.22 - 0.045 \\
> &\quad + 0.2 = 0.375 \\
> z^{[2]}_2 &= 0.11 + 0.315 \\
> &\quad - 0.1 = 0.325 \\
> a^{[2]} &= [0.593,\ 0.581] \\
> L &= \tfrac{1}{2}(-\ln 0.593 \\
> &\quad - \ln 0.419) \\
> &= \tfrac{1}{2}(0.523 + 0.869) \\
> &= 0.696
> \end{aligned}
> $$
>
> Higher than 0.560, mostly because the second output moved further from its target 0.
>
> 2. $W^{[1]}$: $5 \times 4$. $b^{[1]}$: 5 entries. $W^{[2]}$: $3 \times 5$. $b^{[2]}$: 3 entries. The weight is $W^{[2]}_{25}$: row 2 is the neuron it goes into, column 5 is the neuron it comes from.
>
> 3. (a) One output, no activation, mean squared error. (b) One sigmoid output, BCE. (c) Ten outputs with softmax, categorical cross-entropy. (d) Three sigmoid outputs, BCE on each, like the network here: separate yes-or-no questions.
>
> 4. Each output has its own sigmoid and answers its own question. Each is between 0 and 1, but nothing makes the two add to 1. A softmax over the outputs would force it, and suits a task where exactly one class is right.
>
> 5. $x_1$, $x_2$, and a bias node holding 1, each joined to $h_1$, $h_2$, $h_3$. The hidden neurons and a second bias node are joined to $o_1$, $o_2$. $W^{[2]}_{21}$ is the line from $h_1$ to $o_2$ (row 2 = $o_2$, column 1 = $h_1$), value 0.2. The first set of lines is $W^{[1]}$, $3 \times 2$. The second is $W^{[2]}$, $2 \times 3$. The bias lines belong to $b^{[1]}$ and $b^{[2]}$.
>
> 6. Label 1: $-\ln 0.9 = 0.105$. Label 0: $-\ln(1 - 0.9) = -\ln 0.1$, which is 2.303. The confident wrong answer costs about 22 times as much. See [binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/).

## Figures

```html figure=net
<svg viewBox="0 0 300 276" role="img" aria-label="The 2-3-2 network drawn left to right. Inputs x1 = 1.0 and x2 = 0.5. A bias node holding 1 sits above the inputs and is joined to the three hidden neurons h1, h2, h3; a second bias node holding 1 sits above the hidden layer and is joined to the two output neurons o1 and o2. Every input is joined to every hidden neuron, and every hidden neuron to every output. The targets are y = 1 for o1 and y = 0 for o2. Between the input and hidden layers the weights form W[1], 3 by 2; between the hidden and output layers, W[2], 2 by 3.">
  <style>.net-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .net-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; }</style>
  <defs><marker id="net-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="net-wire" d="M70.4 112.5 L139.6 89.5 M70.4 119.5 L139.6 142.5 M67.8 123.8 L142.2 198.2 M67.8 168.2 L142.2 93.8 M70.4 172.5 L139.6 149.5 M70.4 179.5 L139.6 202.5 M160.1 90.5 L229.9 121.5 M157.4 94.2 L232.6 177.8 M160.7 143.6 L229.3 128.4 M160.1 150.5 L229.9 181.5 M158.2 198.7 L231.8 133.3 M160.7 203.6 L229.3 188.4 M70.4 59.5 L139.6 82.5 M67.8 63.8 L142.2 138.2 M65.7 65.4 L144.3 196.6 M157.5 38 L232.5 118 M155.5 39.5 L234.5 176.5"/>
  <circle class="net-node" cx="60" cy="116" r="11"/>
  <circle class="net-node" cx="60" cy="176" r="11"/>
  <circle class="net-node" cx="150" cy="86" r="11"/>
  <circle class="net-node" cx="150" cy="146" r="11"/>
  <circle class="net-node" cx="150" cy="206" r="11"/>
  <circle class="net-node" cx="240" cy="126" r="11"/>
  <circle class="net-node" cx="240" cy="186" r="11"/>
  <circle class="net-node" cx="60" cy="56" r="11"/>
  <text class="fig-note" x="60" y="60" text-anchor="middle">1</text>
  <circle class="net-node" cx="150" cy="30" r="11"/>
  <text class="fig-note" x="150" y="34" text-anchor="middle">1</text>
  <text class="fig-note" x="44" y="60" text-anchor="end">bias</text>
  <text class="fig-note" x="134" y="34" text-anchor="end">bias</text>
  <text class="fig-note" x="59" y="120" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="59" y="180" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="149" y="90" text-anchor="middle">h<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="149" y="150" text-anchor="middle">h<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="149" y="210" text-anchor="middle">h<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="239" y="130" text-anchor="middle">o<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="239" y="190" text-anchor="middle">o<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="44" y="120" text-anchor="end">1.0</text>
  <text class="fig-note" x="44" y="180" text-anchor="end">0.5</text>
  <text class="fig-note" x="256" y="130">y = 1</text>
  <text class="fig-note" x="256" y="190">y = 0</text>
  <text class="fig-note" x="105" y="236" text-anchor="middle">W[1]: 3 by 2</text>
  <text class="fig-note" x="195" y="236" text-anchor="middle">W[2]: 2 by 3</text>
  <path class="fig-line" d="M60 250 H240" marker-end="url(#net-arrow)"/>
  <text class="fig-note" x="150" y="268" text-anchor="middle">forward</text>
</svg>
```

```html figure=rows
<svg viewBox="0 0 300 204" role="img" aria-label="Left: inputs x1 and x2 joined to hidden neurons h1, h2, h3. The two lines into h1 are highlighted and carry the weights 0.5 from x1 and 0.2 from x2. Right: the matrix W[1] as a grid of 3 rows and 2 columns. Rows are labelled h1, h2, h3, the neuron the weights go to; columns are labelled x1 and x2, the input they come from. Row 1, 0.5 and 0.2, is highlighted: it holds the two weights into h1. The other rows are -0.3, 0.8 and 0.1, -0.4.">
  <style>.rows-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .rows-hot { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .rows-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.45; } .rows-wire-hot { fill: none; stroke: var(--accent); stroke-width: 1.5; } .rows-cell { fill: var(--surface); stroke: var(--muted); } .rows-cell-hot { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); } .rows-back { fill: var(--bg); }</style>
  <path class="rows-wire" d="M46.3 67.9 L105.7 90.1 M43.6 72 L108.4 140 M46.3 120.1 L105.7 97.9 M46.5 127.2 L105.5 144.8"/>
  <path class="rows-wire-hot" d="M46.5 60.8 L105.5 43.2 M43.6 116 L108.4 48"/>
  <circle class="rows-node" cx="36" cy="64" r="11"/>
  <circle class="rows-node" cx="36" cy="124" r="11"/>
  <circle class="rows-hot" cx="116" cy="40" r="11"/>
  <circle class="rows-node" cx="116" cy="94" r="11"/>
  <circle class="rows-node" cx="116" cy="148" r="11"/>
  <text class="fig-note" x="35" y="68" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="35" y="128" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="115" y="44" text-anchor="middle">h<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="115" y="98" text-anchor="middle">h<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="115" y="152" text-anchor="middle">h<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <rect class="rows-back" x="57.6" y="42.9" width="24" height="16"/>
  <text class="fig-text" x="69.6" y="54.9" text-anchor="middle">0.5</text>
  <rect class="rows-back" x="84" y="50" width="24" height="16"/>
  <text class="fig-text" x="96" y="62" text-anchor="middle">0.2</text>
  <text class="fig-text" x="240" y="18" text-anchor="middle">W[1]</text>
  <text class="fig-note" x="218" y="36" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="262" y="36" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="184" y="62" text-anchor="end">h<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <rect class="rows-cell-hot" x="196.5" y="44.5" width="44" height="28"/>
  <text class="fig-text" x="218.5" y="62.5" text-anchor="middle">0.5</text>
  <rect class="rows-cell-hot" x="240.5" y="44.5" width="44" height="28"/>
  <text class="fig-text" x="262.5" y="62.5" text-anchor="middle">0.2</text>
  <text class="fig-note" x="184" y="90" text-anchor="end">h<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <rect class="rows-cell" x="196.5" y="72.5" width="44" height="28"/>
  <text class="fig-note" x="218.5" y="90.5" text-anchor="middle">−0.3</text>
  <rect class="rows-cell" x="240.5" y="72.5" width="44" height="28"/>
  <text class="fig-note" x="262.5" y="90.5" text-anchor="middle">0.8</text>
  <text class="fig-note" x="184" y="118" text-anchor="end">h<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <rect class="rows-cell" x="196.5" y="100.5" width="44" height="28"/>
  <text class="fig-note" x="218.5" y="118.5" text-anchor="middle">0.1</text>
  <rect class="rows-cell" x="240.5" y="100.5" width="44" height="28"/>
  <text class="fig-note" x="262.5" y="118.5" text-anchor="middle">−0.4</text>
  <text class="fig-note" x="292" y="180" text-anchor="end">row: neuron it goes to</text>
  <text class="fig-note" x="292" y="196" text-anchor="end">column: input it comes from</text>
</svg>
```

```html figure=matvec
<svg viewBox="0 0 300 172" role="img" aria-label="The product W[1] x plus b[1] laid out as grids. W[1] is 3 by 2: rows 0.5, 0.2; -0.3, 0.8; 0.1, -0.4. It multiplies the column x = 1.0, 0.5. The bias column b[1] = 0.1, -0.2, 0.3 is added, giving z[1] = 0.7, -0.1, 0.2. Row 1 of W[1], the column x, and the first entries of b[1] and z[1] are highlighted. Below: 0.5 times 1.0 plus 0.2 times 0.5 plus 0.1 equals 0.7.">
  <style>.matvec-cell { fill: var(--surface); stroke: var(--muted); } .matvec-hot { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); }</style>
  <text class="fig-note" x="48" y="30" text-anchor="middle">W[1]</text>
  <rect class="matvec-hot" x="8.5" y="40.5" width="40" height="26"/>
  <text class="fig-text" x="28.5" y="57.5" text-anchor="middle">0.5</text>
  <rect class="matvec-hot" x="48.5" y="40.5" width="40" height="26"/>
  <text class="fig-text" x="68.5" y="57.5" text-anchor="middle">0.2</text>
  <rect class="matvec-cell" x="8.5" y="66.5" width="40" height="26"/>
  <text class="fig-note" x="28.5" y="83.5" text-anchor="middle">−0.3</text>
  <rect class="matvec-cell" x="48.5" y="66.5" width="40" height="26"/>
  <text class="fig-note" x="68.5" y="83.5" text-anchor="middle">0.8</text>
  <rect class="matvec-cell" x="8.5" y="92.5" width="40" height="26"/>
  <text class="fig-note" x="28.5" y="109.5" text-anchor="middle">0.1</text>
  <rect class="matvec-cell" x="48.5" y="92.5" width="40" height="26"/>
  <text class="fig-note" x="68.5" y="109.5" text-anchor="middle">−0.4</text>
  <text class="fig-note" x="120" y="30" text-anchor="middle">x</text>
  <rect class="matvec-hot" x="100.5" y="40.5" width="40" height="26"/>
  <text class="fig-text" x="120.5" y="57.5" text-anchor="middle">1.0</text>
  <rect class="matvec-hot" x="100.5" y="66.5" width="40" height="26"/>
  <text class="fig-text" x="120.5" y="83.5" text-anchor="middle">0.5</text>
  <text class="fig-text" x="157" y="83.0" text-anchor="middle">+</text>
  <text class="fig-note" x="190" y="30" text-anchor="middle">b[1]</text>
  <rect class="matvec-hot" x="170.5" y="40.5" width="40" height="26"/>
  <text class="fig-text" x="190.5" y="57.5" text-anchor="middle">0.1</text>
  <rect class="matvec-cell" x="170.5" y="66.5" width="40" height="26"/>
  <text class="fig-note" x="190.5" y="83.5" text-anchor="middle">−0.2</text>
  <rect class="matvec-cell" x="170.5" y="92.5" width="40" height="26"/>
  <text class="fig-note" x="190.5" y="109.5" text-anchor="middle">0.3</text>
  <text class="fig-text" x="227" y="83.0" text-anchor="middle">=</text>
  <text class="fig-note" x="264" y="30" text-anchor="middle">z[1]</text>
  <rect class="matvec-hot" x="244.5" y="40.5" width="40" height="26"/>
  <text class="fig-text" x="264.5" y="57.5" text-anchor="middle">0.7</text>
  <rect class="matvec-cell" x="244.5" y="66.5" width="40" height="26"/>
  <text class="fig-note" x="264.5" y="83.5" text-anchor="middle">−0.1</text>
  <rect class="matvec-cell" x="244.5" y="92.5" width="40" height="26"/>
  <text class="fig-note" x="264.5" y="109.5" text-anchor="middle">0.2</text>
  <text class="fig-note" x="150" y="140" text-anchor="middle">row 1 times x, plus its bias:</text>
  <text class="fig-text" x="150" y="160" text-anchor="middle">0.5(1.0) + 0.2(0.5) + 0.1 = 0.7</text>
</svg>
```

```html figure=relu
<svg viewBox="0 0 300 244" role="img" aria-label="The network after ReLU. Inputs 1.0 and 0.5. Hidden neuron h1 has z = 0.7 and outputs 0.7. Hidden neuron h2, highlighted and marked off, has z = -0.1 and outputs 0; its two lines to the outputs are faded. Hidden neuron h3 has z = 0.2 and outputs 0.2. Lines from h1 and h3 to the outputs o1 and o2 are drawn normally.">
  <style>.relu-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .relu-off { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .relu-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .relu-gone { fill: none; stroke: var(--muted); stroke-opacity: 0.2; } .relu-back { fill: var(--bg); } .relu-word { fill: var(--accent); }</style>
  <path class="relu-wire" d="M49.4 91.8 L136.6 64.2 M49.5 99.8 L136.5 124.2 M46.5 105.2 L139.5 186.8 M46.5 150.8 L139.5 69.2 M49.5 156.2 L136.5 131.8 M49.4 164.2 L136.6 191.8 M163.4 64.1 L248.6 89.9 M160.4 69.4 L251.6 152.6 M160.4 186.6 L251.6 103.4 M163.4 191.9 L248.6 166.1"/>
  <path class="relu-gone" d="M163.4 123.9 L248.6 98.1 M163.4 132.1 L248.6 157.9"/>
  <circle class="relu-node" cx="36" cy="96" r="14"/>
  <circle class="relu-node" cx="36" cy="160" r="14"/>
  <circle class="relu-node" cx="262" cy="94" r="14"/>
  <circle class="relu-node" cx="262" cy="162" r="14"/>
  <circle class="relu-node" cx="150" cy="60" r="14"/>
  <circle class="relu-off" cx="150" cy="128" r="14"/>
  <circle class="relu-node" cx="150" cy="196" r="14"/>
  <text class="fig-note" x="36" y="100" text-anchor="middle">1.0</text>
  <text class="fig-note" x="36" y="164" text-anchor="middle">0.5</text>
  <text class="fig-text" x="150" y="64" text-anchor="middle">0.7</text>
  <text class="fig-note" x="150" y="36" text-anchor="middle">0.7</text>
  <text class="fig-text" x="150" y="132" text-anchor="middle">0</text>
  <text class="fig-note" x="150" y="104" text-anchor="middle">−0.1</text>
  <text class="fig-text" x="150" y="200" text-anchor="middle">0.2</text>
  <text class="fig-note" x="150" y="172" text-anchor="middle">0.2</text>
  <text class="fig-text relu-word" x="181" y="132">off</text>
  <text class="fig-note" x="261" y="98" text-anchor="middle">o<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="261" y="166" text-anchor="middle">o<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="36" y="232" text-anchor="middle">input</text>
  <text class="fig-note" x="150" y="232" text-anchor="middle">z above, ReLU(z) inside</text>
  <text class="fig-note" x="262" y="232" text-anchor="middle">output</text>
</svg>
```

```html figure=sig
<svg viewBox="0 0 300 226" role="img" aria-label="The sigmoid curve for z from -3 to 3, with the output from 0 to 1. Two rings sit near the middle of the S: o1 at z = 0.6 with output 0.646, and o2 at z = -0.02 with output 0.495. A measured line runs from o1 up to the target 1, length 0.354, and another from o2 down to the target 0, length 0.495.">
  <style>.sig-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .sig-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 2; } .sig-gap { fill: none; stroke: var(--accent); stroke-width: 1.5; } .sig-guide { fill: none; stroke: var(--line); }</style>
  <rect class="sig-guide" x="40.5" y="28.5" width="244" height="160"/>
  <path class="sig-guide" d="M40 108 H284"/>
  <path class="sig-curve" d="M40 180.4 L44.1 179.7 L48.1 178.8 L52.2 177.9 L56.3 176.9 L60.3 175.9 L64.4 174.7 L68.5 173.4 L72.5 172 L76.6 170.5 L80.7 168.9 L84.7 167.2 L88.8 165.3 L92.9 163.3 L96.9 161.1 L101 158.8 L105.1 156.3 L109.1 153.7 L113.2 151 L117.3 148 L121.3 145 L125.4 141.8 L129.5 138.4 L133.5 134.9 L137.6 131.3 L141.7 127.6 L145.7 123.8 L149.8 119.9 L153.9 116 L157.9 112 L162 108 L166.1 104 L170.1 100 L174.2 96.1 L178.3 92.2 L182.3 88.4 L186.4 84.7 L190.5 81.1 L194.5 77.6 L198.6 74.2 L202.7 71 L206.7 68 L210.8 65 L214.9 62.3 L218.9 59.7 L223 57.2 L227.1 54.9 L231.1 52.7 L235.2 50.7 L239.3 48.8 L243.3 47.1 L247.4 45.5 L251.5 44 L255.5 42.6 L259.6 41.3 L263.7 40.1 L267.7 39.1 L271.8 38.1 L275.9 37.2 L279.9 36.3 L284 35.6"/>
  <text class="fig-note" x="34" y="32" text-anchor="end">1</text>
  <text class="fig-note" x="34" y="112" text-anchor="end">0.5</text>
  <text class="fig-note" x="34" y="192" text-anchor="end">0</text>
  <text class="fig-note" x="40" y="204" text-anchor="middle">−3</text>
  <text class="fig-note" x="162" y="204" text-anchor="middle">0</text>
  <text class="fig-note" x="284" y="204" text-anchor="middle">3</text>
  <text class="fig-note" x="223" y="204" text-anchor="middle">z</text>
  <path class="sig-gap" d="M186.4 78.7 V28 M182.4 28 H190.4 M182.4 78.7 H190.4"/>
  <path class="sig-gap" d="M161.2 114.8 V188 M157.2 188 H165.2 M157.2 114.8 H165.2"/>
  <circle class="sig-ring" cx="186.4" cy="84.7" r="4"/>
  <circle class="sig-ring" cx="161.2" cy="108.8" r="4"/>
  <text class="fig-text" x="196.4" y="96.7" text-anchor="start">o<tspan dy="3">1</tspan><tspan dy="-3"></tspan>: 0.646</text>
  <text class="fig-text" x="151.2" y="102.8" text-anchor="end">o<tspan dy="3">2</tspan><tspan dy="-3"></tspan>: 0.495</text>
  <text class="fig-note" x="178.4" y="60.3" text-anchor="end">0.354 to target 1</text>
  <text class="fig-note" x="169.2" y="152.4">0.495 to target 0</text>
  <text class="fig-note" x="250" y="80" text-anchor="middle">sigmoid(z)</text>
</svg>
```

```html figure=graph
<svg viewBox="0 0 300 244" role="img" aria-label="The forward pass as a computational graph, top to bottom. The input x = [1.0, 0.5]; the step with W[1] and b[1] gives z[1] = [0.7, -0.1, 0.2]; ReLU gives a[1] = [0.7, 0, 0.2]; the step with W[2] and b[2] gives z[2] = [0.6, -0.02]; the sigmoid gives a[2] = [0.646, 0.495]; and binary cross-entropy against the target y gives the loss L = 0.560, highlighted.">
  <style>.graph-op { fill: var(--surface); stroke: var(--muted); } .graph-loss { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); }</style>
  <defs><marker id="graph-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="graph-op" id="graph-r0" x="40.5" y="10.5" width="80" height="24" rx="4"/>
  <text class="fig-note" x="80.5" y="26" text-anchor="middle">input</text>
  <text class="fig-note" x="132" y="26">x = [1.0, 0.5]</text>
  <rect class="graph-op" id="graph-r1" x="40.5" y="50.5" width="80" height="24" rx="4"/>
  <text class="fig-note" x="80.5" y="66" text-anchor="middle">W[1], b[1]</text>
  <text class="fig-note" x="132" y="66">z[1] = [0.7, −0.1, 0.2]</text>
  <path class="fig-line" d="M80.5 34.5 V50.5" marker-end="url(#graph-arrow)" data-to="graph-r1"/>
  <rect class="graph-op" id="graph-r2" x="40.5" y="90.5" width="80" height="24" rx="4"/>
  <text class="fig-note" x="80.5" y="106" text-anchor="middle">ReLU</text>
  <text class="fig-note" x="132" y="106">a[1] = [0.7, 0, 0.2]</text>
  <path class="fig-line" d="M80.5 74.5 V90.5" marker-end="url(#graph-arrow)" data-to="graph-r2"/>
  <rect class="graph-op" id="graph-r3" x="40.5" y="130.5" width="80" height="24" rx="4"/>
  <text class="fig-note" x="80.5" y="146" text-anchor="middle">W[2], b[2]</text>
  <text class="fig-note" x="132" y="146">z[2] = [0.6, −0.02]</text>
  <path class="fig-line" d="M80.5 114.5 V130.5" marker-end="url(#graph-arrow)" data-to="graph-r3"/>
  <rect class="graph-op" id="graph-r4" x="40.5" y="170.5" width="80" height="24" rx="4"/>
  <text class="fig-note" x="80.5" y="186" text-anchor="middle">sigmoid</text>
  <text class="fig-text" x="132" y="186">a[2] = [0.646, 0.495]</text>
  <path class="fig-line" d="M80.5 154.5 V170.5" marker-end="url(#graph-arrow)" data-to="graph-r4"/>
  <rect class="graph-loss" id="graph-r5" x="40.5" y="210.5" width="80" height="24" rx="4"/>
  <text class="fig-text" x="80.5" y="226" text-anchor="middle">BCE, y</text>
  <text class="fig-text" x="132" y="226">L = 0.560</text>
  <path class="fig-line" d="M80.5 194.5 V210.5" marker-end="url(#graph-arrow)" data-to="graph-r5"/>
</svg>
```

```html figure=loss
<svg viewBox="0 0 300 166" role="img" aria-label="Three bars on one scale. Output o1, target 1, keeps the term -ln 0.646 = 0.437. Output o2, target 0, keeps -ln(1 - 0.495) = 0.683, the longest bar. The loss, highlighted, is the mean of the two, 0.560.">
  <style>.loss-bar { fill: var(--muted); fill-opacity: 0.45; } .loss-mean { fill: var(--accent); fill-opacity: 0.7; }</style>
  <text class="fig-note" x="84" y="20">−ln 0.646</text>
  <rect class="loss-bar" x="84" y="26" width="87.4" height="18" data-value="0.437" data-dim="w"/>
  <text class="fig-note" x="76" y="39" text-anchor="end">o1</text>
  <text class="fig-note" x="76" y="53" text-anchor="end">y = 1</text>
  <text class="fig-text" x="177.4" y="39">0.437</text>
  <text class="fig-note" x="84" y="72">−ln(1 − 0.495)</text>
  <rect class="loss-bar" x="84" y="78" width="136.6" height="18" data-value="0.683" data-dim="w"/>
  <text class="fig-note" x="76" y="91" text-anchor="end">o2</text>
  <text class="fig-note" x="76" y="105" text-anchor="end">y = 0</text>
  <text class="fig-text" x="226.6" y="91">0.683</text>
  <text class="fig-note" x="84" y="124">mean of the two</text>
  <rect class="loss-mean" x="84" y="130" width="112" height="18" data-value="0.56" data-dim="w"/>
  <text class="fig-text" x="76" y="143" text-anchor="end">loss</text>
  <text class="fig-text" x="202" y="143">0.560</text>
  <path class="fig-line" d="M83.5 14 V156"/>
</svg>
```
