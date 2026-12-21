---
title: "[Draft] A 2-3-2 network by hand: the forward pass and the loss"
date: 2026-12-13
description: "How a network with a ReLU hidden layer and two sigmoid outputs turns one input into two probabilities and a binary cross-entropy loss, with every number worked, and why one hidden neuron passes nothing on for this input."
---

One training step of a network has four parts: the forward pass computes the outputs, the loss measures how far they are from the targets, the backward pass finds how much each weight is to blame, and the update changes the weights. Below, the first two are worked by hand for a small network, with every number shown. [Backpropagation by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/) takes the same network through the backward pass and the update.

## Where this sits

[A network with two hidden layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/) worked a 2-3-2-1 network with a sigmoid in every neuron and half the squared error as its loss, because its target, 0.9, was a number to come close to. The network here differs in two main ways, the hidden activation and the loss, and the table sets these beside the smaller changes.

| | The 2-3-2-1 network | The 2-3-2 network here |
| --- | --- | --- |
| Task | one number, target 0.9 | two yes-or-no answers, targets 1 and 0 |
| Hidden activation | sigmoid | ReLU |
| Output activation | sigmoid | sigmoid |
| Loss | half the squared error | binary cross-entropy |
| Vectors written as | rows, $z = hW + \beta$ | columns, $z = Wa + b$ |

The first change is the activation. The hidden layer uses ReLU, the usual choice for hidden layers today ([Choosing activation functions](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/)). The output layer keeps the sigmoid, because each output must be a probability between 0 and 1.

The second change is the loss, which follows the task. Mean squared error suits regression, where the answer is a number. Binary cross-entropy (BCE) suits binary classification, where each answer is yes or no ([Binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/)). Categorical cross-entropy suits multi-class classification, where the answer is one of several classes ([Categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/)). Both outputs here have a target of 1 or 0, so the loss is BCE.

## The network and its matrices

```figure
net
The 2-3-2 network. The two circles labelled bias are bias nodes that always hold 1: one feeds the three hidden neurons, the other the two outputs.
```

The input is one example with two features, whose values are $x_1 = 1.0$ and $x_2 = 0.5$. There is one hidden layer of three neurons, $h_1$, $h_2$ and $h_3$, and an output layer of two neurons, $o_1$ and $o_2$. This is one hidden layer of three neurons, not three hidden layers. The targets are $y = [1, 0]$: the first output should say yes and the second should say no.

The weights and biases are given as matrices:

$$
W^{[1]} = \begin{bmatrix} 0.5 & 0.2 \\ -0.3 & 0.8 \\ 0.1 & -0.4 \end{bmatrix}, \quad b^{[1]} = \begin{bmatrix} 0.1 \\ -0.2 \\ 0.3 \end{bmatrix}
$$

$$
W^{[2]} = \begin{bmatrix} 0.4 & -0.1 & 0.6 \\ 0.2 & 0.7 & -0.3 \end{bmatrix}, \quad b^{[2]} = \begin{bmatrix} 0.2 \\ -0.1 \end{bmatrix}
$$

The number in square brackets is the layer: $[1]$ is the hidden layer, the first layer with weights, and $[2]$ is the output layer. The input counts as layer 0, so $a^{[0]} = x$. Each layer computes

$$
z^{[l]} = W^{[l]} a^{[l-1]} + b^{[l]}, \qquad a^{[l]} = g^{[l]}\big(z^{[l]}\big)
$$

Here $a^{[l-1]}$ is the column of outputs of the layer before, $W^{[l]}$ the layer's weights, $b^{[l]}$ its biases, $z^{[l]}$ the column of weighted sums (the pre-activation), and $g^{[l]}$ the activation applied to each entry on its own: ReLU for layer 1 and the sigmoid for layer 2. The vectors are columns.

$W^{[l]}$ has one row for each neuron of layer $l$, the neurons the weights go into, and one column for each neuron of layer $l - 1$, the neurons they come from. So $W^{[1]}$ is $3 \times 2$ and $W^{[2]}$ is $2 \times 3$. The entry in row $j$, column $k$ is the weight on the line from neuron $k$ of the layer before to neuron $j$: $W^{[2]}_{13} = 0.6$ is the weight from $h_3$ to $o_1$.

```figure
rows
Row 1 of W[1] holds the two weights on the lines into h1. Each row is one hidden neuron; each column is one input.
```

The shape follows from the product. A matrix of $n_l$ rows and $n_{l-1}$ columns times a column of $n_{l-1}$ entries gives a column of $n_l$ entries, one weighted sum per neuron of the layer. The general rule is that $W^{[l]}$ is $n_l \times n_{l-1}$, where $n_l$ is the number of neurons in layer $l$. The 2-3-2-1 network wrote each layer's outputs as a row and multiplied from the other side, $z = hW + \beta$. Written as rows, the same layer has the transposed matrix, $2 \times 3$ in place of $3 \times 2$, and gives the same numbers; only the layout changes.

The weights are clear from the lines in the drawing; the biases need one more idea. A bias is a weight on an extra input whose value is always 1, drawn as a bias node and sometimes written $x_0$ ([The perceptron](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/)). Apart from its fixed value, it behaves like any other input. Each layer has one bias node, not one per input. The bias node above the inputs has a line to each of the three hidden neurons, so it carries three weights, and $b^{[1]} = [0.1, -0.2, 0.3]$ has three entries. The bias node above the hidden layer has a line to each of the two outputs, so $b^{[2]} = [0.2, -0.1]$ has two.

These weights and biases are starting values, chosen at random before training. Training changes them a little at every step, through the backward pass and the update, until the network gives good answers. The forward pass only uses them.

## Layer 1: a matrix times the input

```figure
matvec
z[1] = W[1] x + b[1] as grids. Row 1 of W[1] times the column x, plus the first bias, gives the first entry of z[1].
```

Each row of $W^{[1]}$ times the column $x$ is one hidden neuron's weighted sum: multiply the matching entries and add, which is the dot product ([Writing a system as a matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/)). Adding the bias gives that neuron's $z$.

| Neuron | Row of $W^{[1]}$ times $x$ | Sum | Bias | $z$ |
| --- | --- | --- | --- | --- |
| $h_1$ | $0.5(1.0) + 0.2(0.5)$ | 0.6 | 0.1 | 0.7 |
| $h_2$ | $-0.3(1.0) + 0.8(0.5)$ | 0.1 | $-0.2$ | $-0.1$ |
| $h_3$ | $0.1(1.0) - 0.4(0.5)$ | $-0.1$ | 0.3 | 0.2 |

So $W^{[1]}x = [0.6, 0.1, -0.1]$ and $z^{[1]} = [0.7, -0.1, 0.2]$.

## ReLU, and a neuron switched off

ReLU keeps a positive number and turns anything else into 0, $\text{ReLU}(z) = \max(0, z)$ ([XOR, the limit of one line, and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/)). Applied to each entry of $z^{[1]}$:

$$
a^{[1]} = \big[\max(0, 0.7),\ \max(0, -0.1),\ \max(0, 0.2)\big] = [0.7,\ 0,\ 0.2]
$$

```figure
relu
After ReLU, h2 outputs 0. Its lines to the outputs are faded: whatever their weights, they carry 0 for this input.
```

Neuron $h_2$ has $z = -0.1$, so ReLU gives it an output of exactly 0. A ReLU neuron whose output is 0 is **switched off** (inactive) for that input. Its two outgoing weights, $-0.1$ to $o_1$ and $0.7$ to $o_2$, are multiplied by 0, so the output layer receives nothing from it. For this input the network behaves as if $h_2$ were not there.

The same neuron has a second effect in the backward pass. ReLU's slope is 0 wherever $z$ is negative, so no error flows back through $h_2$ and its weights do not change in this step. [Backpropagation by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/) shows it in numbers.

Being switched off depends on the input. Neuron $h_2$ computes $z = -0.3x_1 + 0.8x_2 - 0.2$. With $x_1 = 1.0$ that is positive once $x_2$ is above 0.625, so the input $(1.0, 0.7)$ gives $z = 0.06$ and the neuron is on. Some texts call a neuron that is off for one input "dead". Here a neuron is **dead** when it is off for every input. Such a neuron never gets a gradient and never recovers: the dying ReLU problem ([Choosing activation functions](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/)).

A sigmoid never does this. For $z = -0.1$ it gives $1/(1 + e^{0.1}) = 0.475$, small changes in the input move it a little, and it is never exactly 0. ReLU's exact zeros are what let it switch neurons off.

## Layer 2 and the sigmoid

The output layer does the same two steps with $W^{[2]}$, $b^{[2]}$ and the sigmoid. Each row of $W^{[2]}$ times $a^{[1]}$, plus the bias:

| Neuron | Row of $W^{[2]}$ times $a^{[1]}$ | Sum | Bias | $z$ |
| --- | --- | --- | --- | --- |
| $o_1$ | $0.4(0.7) - 0.1(0) + 0.6(0.2)$ | $0.28 + 0 + 0.12 = 0.4$ | 0.2 | 0.6 |
| $o_2$ | $0.2(0.7) + 0.7(0) - 0.3(0.2)$ | $0.14 + 0 - 0.06 = 0.08$ | $-0.1$ | $-0.02$ |

The middle term of each sum is 0: the middle column of $W^{[2]}$ holds the weights out of $h_2$, and they meet its output of 0. So $z^{[2]} = [0.6, -0.02]$. The sigmoid, $\sigma(z) = 1/(1 + e^{-z})$, turns each into a probability:

$$
\begin{aligned}
\sigma(0.6) &= \frac{1}{1 + e^{-0.6}} = \frac{1}{1 + 0.5488} = 0.6457 \\
\sigma(-0.02) &= \frac{1}{1 + e^{0.02}} = \frac{1}{1 + 1.0202} = 0.4950
\end{aligned}
$$

The prediction is $\hat{y} = a^{[2]} = [0.646, 0.495]$.

```figure
sig
Both outputs sit near the middle of the sigmoid, close to 0.5. The marked gaps show how far each is from its target.
```

Both outputs are close to 0.5. Random starting weights are small, so the sums $z$ are small, and the sigmoid of a number near 0 is near 0.5. The untrained network is unsure about both answers. The first output is 0.354 short of its target of 1, and the second is 0.495 above its target of 0, so the second is further off.

The two outputs add to 1.141, not 1, and nothing is wrong. Each sigmoid output is its own yes-or-no answer with its own probability, and nothing ties the two together. That fits a task in which each output is a separate question, such as whether a photo shows a person and whether it was taken outdoors. When the task is one choice between two classes, the usual design is a single sigmoid output, or a softmax over two outputs, which makes them add to 1 (with two classes softmax is the sigmoid: [Softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/)).

## The forward pass as a computational graph

```figure
graph
The forward pass as a chain of steps, each value written beside the step that makes it. A box names what the step uses: a layer's weights and biases, an activation, or the target y for the loss.
```

A computational graph draws a calculation as a chain of values, each computed from the ones before it ([All examples at once](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/), which drew one for linear regression). Here each layer is two steps: the weighted sums with that layer's $W$ and $b$, then the activation. The last step compares $a^{[2]}$ with the target and gives the loss.

The graph also shows what the backward pass will need. It runs the same chain from the bottom up and uses the values stored on the way down: $z^{[1]}$ to know which ReLU slopes are 0, $a^{[1]}$ for the gradients of the output weights, and $a^{[2]}$ for the error at the output. So in training the forward pass stores the values of every layer on the way.

## The loss

The binary cross-entropy over the $n$ outputs is

$$
L = -\frac{1}{n} \sum_{i=1}^{n} \Big[\, y_i \ln a^{[2]}_i + (1 - y_i) \ln\big(1 - a^{[2]}_i\big) \Big]
$$

Here $n = 2$ is the number of outputs, $y_i$ is the target of output $i$ (0 or 1), $a^{[2]}_i$ is that output's predicted probability, and $\ln$ is the natural log. It is the BCE of one neuron, worked in [Binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/), taken for each output and averaged over the outputs. Because each target is 0 or 1, one of the two terms of each output is multiplied by 0 and drops out ([the figure of the two terms](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/#fig-switch)).

```figure
loss
Each output keeps one term: o1, whose target is 1, keeps minus the log of its output; o2, whose target is 0, keeps minus the log of one minus its output. The loss is their mean.
```

With the targets put in:

$$
\begin{aligned}
L &= -\tfrac{1}{2}\big[\, 1 \cdot \ln 0.646 + 0 \cdot \ln 0.354 + 0 \cdot \ln 0.495 + 1 \cdot \ln 0.505 \,\big] \\
&= -\tfrac{1}{2}\big[\, \ln 0.646 + \ln 0.505 \,\big] \\
&= -\tfrac{1}{2}\big[\, (-0.437) + (-0.683) \,\big] = 0.560
\end{aligned}
$$

The second output costs more, 0.683 against 0.437, because it is further from its target, as the sigmoid figure showed. Training will try to make 0.560 smaller.

> **The 1/2 in front.** Taking the mean of the two terms in place of their sum halves every gradient; [Backpropagation by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/) shows what that changes.

## Try it: move the inputs

The demo runs the same network with the same weights. Two sliders set $x_1$ and $x_2$, and every value is recomputed as they move: $z^{[1]}$, $a^{[1]}$, the two outputs and the loss. A hidden neuron that is switched off is drawn grey with its lines faded.

It starts at the worked example, with $h_2$ off. Before touching it, use $z = -0.3x_1 + 0.8x_2 - 0.2$ to predict how far $x_2$ must rise to switch $h_2$ on, then check. Next find an input that switches off $h_1$ instead (try a negative $x_1$). Watch what happens to the outputs while a neuron is off: moving an input changes them only through the neurons that are on.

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

With $x_1 = 1.0$, $h_2$ comes on at $x_2 = 0.7$, the first step above 0.625. The input $(-0.5, 0.5)$ switches off $h_1$, while $h_2$ and $h_3$ are on:

$$
z_1 = 0.5(-0.5) + 0.2(0.5) + 0.1 = -0.05
$$

Over the demo's range there is no input that switches off $h_2$ and $h_3$ together.

## What to remember

- Each layer computes $z^{[l]} = W^{[l]} a^{[l-1]} + b^{[l]}$ and then $a^{[l]} = g(z^{[l]})$, with $a^{[0]} = x$. $W^{[l]}$ is $n_l \times n_{l-1}$: one row per neuron the weights go into, one column per neuron they come from.
- A bias is the weight on a node that always holds 1. Each layer has one bias node, with one weight to each neuron it feeds, so $b^{[l]}$ has $n_l$ entries.
- For the input $(1.0, 0.5)$: $z^{[1]} = [0.7, -0.1, 0.2]$, $a^{[1]} = [0.7, 0, 0.2]$, $z^{[2]} = [0.6, -0.02]$, $a^{[2]} = [0.646, 0.495]$, $L = 0.560$.
- A ReLU neuron with $z \le 0$ outputs 0 and is switched off for that input: it passes nothing forward and, in the backward pass, gets no gradient. A neuron off for every input is dead (the dying ReLU).
- Each sigmoid output is a separate yes-or-no probability; two of them need not add to 1.
- The BCE loss keeps one term per output, $-\ln a$ when the target is 1 and $-\ln(1 - a)$ when it is 0, and averages them.

## Test yourself

1. Run the forward pass of this network for the input $x = (0.5, 1.0)$ with the same weights and targets $[1, 0]$. Which hidden neuron is switched off, and what is the loss?
2. A network has 4 inputs, a hidden layer of 5 neurons and 3 outputs, with vectors written as columns. Give the shapes of $W^{[1]}$, $b^{[1]}$, $W^{[2]}$ and $b^{[2]}$, and say which entry holds the weight from the fifth hidden neuron to the second output.
3. For each task, choose the output layer and the loss: (a) the price of a flat; (b) whether an email is spam; (c) which of the digits 0 to 9 a picture shows; (d) which of three tags, beach, people and night, apply to a photo, where any number can apply.
4. Someone sees the outputs $[0.646, 0.495]$ and says the network is broken because probabilities must add to 1. Say what is wrong with the claim.
5. Draw the 2-3-2 network from memory with its two bias nodes. Mark the line that carries $W^{[2]}_{21}$, and write the shape of each weight matrix beside its lines.
6. (From week 4.) A single sigmoid neuron outputs 0.9 for an example whose label is 1, and 0.9 for an example whose label is 0. Work out the BCE of each.

> **Answers.**
>
> 1. $W^{[1]}x = [0.45, 0.65, -0.35]$, so $z^{[1]} = [0.55, 0.45, -0.05]$ and $a^{[1]} = [0.55, 0.45, 0]$: $h_3$ is switched off this time. Then:
>
> $$
> \begin{aligned}
> z^{[2]} &= [0.22 - 0.045 + 0.2,\ 0.11 + 0.315 - 0.1] = [0.375,\ 0.325] \\
> a^{[2]} &= [0.593,\ 0.581] \\
> L &= \tfrac{1}{2}(-\ln 0.593 - \ln 0.419) = \tfrac{1}{2}(0.523 + 0.869) = 0.696
> \end{aligned}
> $$
>
> The loss is higher than 0.560, mostly because the second output has moved further from its target of 0.
> 2. $W^{[1]}$ is $5 \times 4$, $b^{[1]}$ has 5 entries, $W^{[2]}$ is $3 \times 5$ and $b^{[2]}$ has 3. The weight from hidden neuron 5 to output 2 is $W^{[2]}_{25}$: row 2 for the neuron it goes into, column 5 for the one it comes from.
> 3. (a) One output with no activation and mean squared error. (b) One sigmoid output and binary cross-entropy. (c) Ten outputs with softmax and categorical cross-entropy. (d) Three sigmoid outputs and binary cross-entropy on each, like the network here, since the tags are separate yes-or-no questions.
> 4. Each output has its own sigmoid and answers its own question, so each is a probability between 0 and 1, but nothing makes the two add to 1. Only a softmax over the outputs forces that, and it suits a task where exactly one class is right.
> 5. Inputs $x_1$, $x_2$ and a bias node holding 1, each joined to $h_1$, $h_2$, $h_3$; the hidden neurons and a second bias node joined to $o_1$ and $o_2$. $W^{[2]}_{21}$ is on the line from $h_1$ to $o_2$ (row 2 is $o_2$, column 1 is $h_1$), and its value is 0.2. The first set of lines is $W^{[1]}$, $3 \times 2$; the second is $W^{[2]}$, $2 \times 3$.
> 6. Label 1: $-\ln 0.9 = 0.105$. Label 0: $-\ln(1 - 0.9) = -\ln 0.1 = 2.303$. The confident wrong answer costs about 22 times as much ([Binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/)).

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
