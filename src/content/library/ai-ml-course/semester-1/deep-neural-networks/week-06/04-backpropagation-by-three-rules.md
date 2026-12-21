---
title: "[Draft] Backpropagation through the network: three rules, the update, and why it is fast"
date: 2026-12-06
description: "Backpropagation gives every weight its gradient from three short rules: an error term at the output, the same error carried back one layer at a time through the weights, and each weight's gradient as its input times the error it feeds."
---

[One neuron trained by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/02-one-neuron-trained-by-hand/) found the slope of the loss for one weight by writing out its chain of derivatives, link by link. A network with hidden layers has many weights, and a weight near the input reaches the loss through every layer after it, so its chain is long. Writing out a separate chain for each of the 20 parameters of the 2-3-2-1 network in [A network with two hidden layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/) would be slow and easy to get wrong. The chains share most of their links, though, and that shared pattern can be written once as three rules. Those rules are backpropagation, met in brief in [Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/). With them, every gradient comes from numbers the forward pass has already produced.

## From the output back to the input

```figure
whole
The same network twice. On top, the forward pass writes each neuron's output, left to right, and ends with the loss. Below, the backward pass writes each neuron's error term d, starting at the output and moving left.
```

The top panel is the forward pass of [A network with two hidden layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/): input $(0.5, 0.8)$, output 0.561, target 0.9, and the loss $L = (o - t)^2/2 = 0.0576$. Every neuron uses the sigmoid. As in that post, a bias is written $\beta$ (beta), because $b_1$ and $b_2$ name the neurons of layer B.

The bottom panel is what the backward pass adds: one number for each neuron outside the input layer, called its error term, found from the output back to layer A.

## The error term d, and three rules

The **error term** of a neuron, written $d$ (the matrix form writes $\delta$, delta), is how much the loss changes when that neuron's weighted sum $z$ changes a little:

$$
d_j = \frac{\partial L}{\partial z_j}
$$

Here $z_j$ is neuron $j$'s weighted sum before the sigmoid (its pre-activation, from [The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/)). A negative $d$ means the loss falls if $z_j$ rises; a large $d$ means the neuron has a large effect on the error. One way to read it: $d$ is the neuron's share of the blame for the error, handed back from the output in proportion to the weights.

The three rules give every $d$ and every gradient:

1. Rule 1, the output neuron: $d_o$ is $\partial L / \partial o$, the slope of the loss at the output, times the slope of the output. For this network's loss, half the squared error, that is the output minus the target, times the slope. Another loss changes only this rule ([How gradients shrink with depth, and the derivatives to remember](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/#the-error-at-the-output-for-each-pairing) has each case).
2. Rule 2, a hidden neuron: add up, over the neurons of the next layer, each one's $d$ times the weight that joins it to this neuron; then multiply by the slope of this neuron. The sum is the **carried error**, the part of the error that reaches this neuron.
3. Rule 3, any weight: its gradient is the output of the neuron it comes from, times the $d$ of the neuron it goes into. A bias's gradient is the $d$ of its neuron.

In symbols, with $f$ the activation function and $\text{out}_i$ the output of neuron $i$:

$$
\begin{aligned}
d_o &= \frac{\partial L}{\partial o}\, f'(z_o) \\
&= (o - t)\, f'(z_o) \quad \text{(half squared error)} \\
d_j &= \Big(\sum_k d_k\, w_{jk}\Big) f'(z_j) \\
\frac{\partial L}{\partial w_{ij}} &= \text{out}_i \, d_j \\
\frac{\partial L}{\partial \beta_j} &= d_j
\end{aligned}
$$

In Rule 2, $k$ runs over the neurons of the next layer and $w_{jk}$ is the weight from neuron $j$ to neuron $k$. In Rule 3, $w_{ij}$ is the weight from neuron $i$ to neuron $j$.

The **slope of a neuron** is $f'(z)$, the derivative of its activation function at its own $z$. For a sigmoid it is $\sigma(z)(1 - \sigma(z))$, derived in [The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/). The neuron's output is $\sigma(z)$, so the slope is out $\times$ (1 $-$ out). The forward pass has already computed every output, so no derivative has to be taken again: for $b_2$, with output 0.527081, the slope is 0.527081 times 0.472919, which is 0.249267.

## Where the rules come from

```figure
hidden
Rule 2 at neuron a1. The error terms of b1 and b2 come back along a1's two outgoing connections, each multiplied by that connection's weight. Their sum, times a1's slope, is a1's error term.
```

Each rule is the chain rule, applied once and then reused.

Rule 1 is the chain of [One neuron trained by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/02-one-neuron-trained-by-hand/), stopped at $z$. The loss depends on $o$, and $o$ depends on $z_o$, so $d_o$ is $\partial L / \partial o$ times $\partial o / \partial z_o$. With $L = (o - t)^2/2$ the first factor is $o - t$, and for a sigmoid output the second is $o(1 - o)$.

Rule 2 follows one hidden neuron's effect forward. Neuron $b_1$ reaches the loss only through the output's weighted sum, $z_o = 0.6\, b_1 - 0.3\, b_2 + 0.1$. Raising $z_{b_1}$ changes $b_1$ by its slope, $b_1(1 - b_1)$; that changes $z_o$ by 0.6 for each unit of $b_1$; and that changes the loss by $d_o$ for each unit of $z_o$. Multiplying the three links:

$$
d_{b_1} = d_o \times 0.6 \times b_1(1 - b_1)
$$

Neuron $a_1$ feeds both $b_1$ and $b_2$, so a change in $a_1$ reaches the loss along two paths. When a quantity affects the loss along several paths, the chain rule adds the slopes of the paths. That is the sum in Rule 2: one term for each outgoing connection, each the next neuron's $d$ times the weight on that connection, as the figure shows.

Rule 3 looks at what a weight multiplies. Neuron $j$'s weighted sum is

$$
z_j = \sum_i \text{out}_i\, w_{ij} + \beta_j
$$

Only one term contains $w_{ij}$, and its slope with respect to $w_{ij}$ is $\text{out}_i$, the input that the weight multiplies. So $\partial L / \partial w_{ij}$ is $d_j$ times $\text{out}_i$. The bias is added with nothing multiplying it, so its slope is 1, and its gradient is $d_j$ itself.

In linear regression each weight's gradient is the error times the feature it multiplies ([The gradient, worked out, and the full algorithm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/)); Rule 3 is the same, with the neuron's error term for the error and the output feeding the weight for the feature.

## The backward pass, worked

The forward values come from [A network with two hidden layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/), so every number below can be read off the top panel of the first figure.

At the output, Rule 1 applies, with $o = 0.560713$:

$$
\begin{aligned}
o(1 - o) &= 0.246314 \\
o - t &= -0.339287 \\
d_o &= -0.339287 \times 0.246314 \\
&= -0.083571
\end{aligned}
$$

$d_o$ is negative because the output, 0.561, is below the target, 0.9. Raising $z_o$ would lower the loss, so the gradients that follow will push the network's output up.

In layer B, Rule 2 applies. Each neuron of layer B has one outgoing connection, to the output, with weight 0.6 from $b_1$ and $-0.3$ from $b_2$. So the carried error is $d_o$ times that weight, and the sum has one term:

| Neuron | Carried error | Slope, out(1 $-$ out) | $d$ |
| --- | --- | --- | --- |
| $b_1$ | −0.083571 × 0.6 = −0.050143 | 0.249987 | $-0.012535$ |
| $b_2$ | −0.083571 × (−0.3) = 0.025071 | 0.249267 | 0.006249 |

In layer A, Rule 2 applies again. Each neuron of layer A feeds both $b_1$ and $b_2$, so its carried error has two terms. For $a_1$, the error $-0.012535$ comes back from $b_1$ through the weight 0.3, and the error 0.006249 comes back from $b_2$ through the weight $-0.2$. The weighted sum, $-0.005010$, is the total error that reaches $a_1$:

| Neuron | Carried error | Slope | $d$ |
| --- | --- | --- | --- |
| $a_1$ | −0.012535 × 0.3 + 0.006249 × (−0.2) = −0.005010 | 0.228784 | $-0.001146$ |
| $a_2$ | −0.012535 × 0.1 + 0.006249 × 0.4 = 0.001246 | 0.246999 | 0.000308 |
| $a_3$ | −0.012535 × (−0.5) + 0.006249 × 0.2 = 0.007517 | 0.247757 | 0.001862 |

Rule 1 is used once, at the output. Rule 2 is used in each hidden layer, one layer at a time, from the last hidden layer back to the first. Rule 3 is used for every weight and bias in the network, the output's and layer B's included, once all the error terms are known.

The error terms shrink by about ten times with each layer back, from 0.08 to 0.01 to 0.001, because each step multiplies by a weight below 1 and a sigmoid slope of at most 0.25. That is the start of the vanishing gradient, the subject of [Choosing activation functions](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/).

## The gradients and the update

Rule 3 now gives all 20 gradients. Two examples: the weight from $x_1$ to $a_1$ has gradient $x_1 \times d_{a_1}$, that is 0.5 times $-0.001146$, or $-0.000573$; the weight from $b_1$ to the output has gradient $b_1 \times d_o$, that is 0.503635 times $-0.083571$, or $-0.042089$. Each parameter then moves against its gradient, with the learning rate $\eta = 0.5$:

$$
\text{new} = \text{old} - \eta \times \text{gradient}
$$

| Parameter | Gradient | Old | New |
| --- | --- | --- | --- |
| $b_1$ to $o$ | $-0.042089$ | 0.6 | 0.621045 |
| $b_2$ to $o$ | $-0.044049$ | $-0.3$ | $-0.277976$ |
| $\beta$ of $o$ | $-0.083571$ | 0.1 | 0.141786 |
| $a_1$ to $b_1$ | $-0.008093$ | 0.3 | 0.304047 |
| $a_1$ to $b_2$ | 0.004035 | $-0.2$ | $-0.202017$ |
| $a_2$ to $b_1$ | $-0.005581$ | 0.1 | 0.102790 |
| $a_2$ to $b_2$ | 0.002782 | 0.4 | 0.398609 |
| $a_3$ to $b_1$ | $-0.006861$ | $-0.5$ | $-0.496569$ |
| $a_3$ to $b_2$ | 0.003421 | 0.2 | 0.198290 |
| $\beta$ of $b_1$ | $-0.012535$ | 0.05 | 0.056267 |
| $\beta$ of $b_2$ | 0.006249 | $-0.05$ | $-0.053125$ |
| $x_1$ to $a_1$ | $-0.000573$ | 0.2 | 0.200287 |
| $x_1$ to $a_2$ | 0.000154 | $-0.4$ | $-0.400077$ |
| $x_1$ to $a_3$ | 0.000931 | 0.3 | 0.299534 |
| $x_2$ to $a_1$ | $-0.000917$ | 0.5 | 0.500459 |
| $x_2$ to $a_2$ | 0.000246 | 0.1 | 0.099877 |
| $x_2$ to $a_3$ | 0.001490 | $-0.2$ | $-0.200745$ |
| $\beta$ of $a_1$ | $-0.001146$ | 0.1 | 0.100573 |
| $\beta$ of $a_2$ | 0.000308 | $-0.1$ | $-0.100154$ |
| $\beta$ of $a_3$ | 0.001862 | 0.2 | 0.199069 |

```figure
changes
The change in each of the 20 parameters, all on one scale, up for an increase. The output's three parameters move most; layer B's move a few thousandths; layer A's barely move at all.
```

Every neuron has an error term, and every bias is updated along with the weights, since both are parameters. A negative gradient raises its parameter, and a positive one lowers it. The four parameters into $b_1$ rise and the four into $b_2$ fall: $b_1$ feeds the output through $+0.6$, so raising $b_1$ raises the output, while $b_2$ feeds it through $-0.3$, so lowering $b_2$ raises the output.

To check the update, run the forward pass again. A second forward pass with the new values gives $o = 0.576979$ and $L = 0.052171$, against 0.560713 and 0.057558 before. The output moved towards 0.9 and the loss fell, so the update went the right way.

With $\eta = 0.1$ instead of 0.5, the same gradients give new values one fifth as far from the old ones. The second forward pass then gives $o = 0.563977$ and $L = 0.056456$: the loss falls by 0.0011 where $\eta = 0.5$ took it down by 0.0054. A learning rate too small makes training slow; one too large makes the loss bounce or blow up ([Depth, width and designing a network that trains well](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/#the-settings-to-tune)).

One update is a small step. Before using the demo below, guess how many updates of this size it takes to bring the output from 0.561 to about 0.86.

The demo runs the same network. Press "forward", "backward" and "update" in turn: the forward pass writes each neuron's output above it, the backward pass writes each error term $d$ below it in orange, and the update moves all 20 parameters. Press "forward" again to see the new output, 0.576979. "10 steps" and "100 steps" run whole steps (forward, backward, update) at once, and the chart plots the output after every update.

```js canvas title="Train the 2-3-2-1 network" size=340x532 hide-code
// The 2-3-2-1 sigmoid network of this post, trained on its one example:
// input (0.5, 0.8), target 0.9, loss (o - t)^2 / 2, learning rate 0.5.
// "forward" computes every neuron's output, "backward" every error term d
// by Rules 1 and 2, and "update" moves all 20 parameters by Rule 3.
// "10 steps" and "100 steps" run whole steps. The chart plots the output
// after each update.
var X = [0.5, 0.8], T = 0.9, ETA = 0.5, MAX_STEPS = 5000;
// Colours chosen for the dark canvas: blue for forward values,
// orange for error terms.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', FWD = '#7895d8', BACK = '#f2a65a', OFF = '#4a4e5c', NODE = '#16161d';
var P, steps, phase, fw, bk, outs;
var PHASES = ['forward', 'backward', 'update'];
function startValues() {
  return {
    WA: [[0.2, -0.4, 0.3], [0.5, 0.1, -0.2]], bA: [0.1, -0.1, 0.2],
    WB: [[0.3, -0.2], [0.1, 0.4], [-0.5, 0.2]], bB: [0.05, -0.05],
    Wo: [[0.6], [-0.3]], bo: [0.1]
  };
}
function sigmoid(z) { return 1 / (1 + Math.exp(-z)); }
// One layer: each neuron adds input times weight over its inputs, adds
// its bias, and applies the sigmoid. W[i][j] is the weight from i to j.
function layer(hIn, W, b) {
  var out = [];
  for (var j = 0; j < b.length; j++) {
    var z = b[j];
    for (var i = 0; i < hIn.length; i++) z += hIn[i] * W[i][j];
    out.push(sigmoid(z));
  }
  return out;
}
function forward() {
  var a = layer(X, P.WA, P.bA);
  var b = layer(a, P.WB, P.bB);
  var o = layer(b, P.Wo, P.bo);
  return { a: a, b: b, o: o, L: 0.5 * (o[0] - T) * (o[0] - T) };
}
// Rule 2 for one layer: the carried error (each next d times the weight
// joining them, added up) times this neuron's slope, out(1 - out).
function rule2(hOut, W, dNext) {
  var d = [];
  for (var j = 0; j < hOut.length; j++) {
    var carried = 0;
    for (var k = 0; k < dNext.length; k++) carried += dNext[k] * W[j][k];
    d.push(carried * hOut[j] * (1 - hOut[j]));
  }
  return d;
}
function backward(f) {
  var o = f.o[0];
  var dO = [(o - T) * o * (1 - o)]; // Rule 1
  var dB = rule2(f.b, P.Wo, dO);
  var dA = rule2(f.a, P.WB, dB);
  return { o: dO, b: dB, a: dA };
}
// Rule 3 and the update: each weight moves by eta times the output it
// comes from times the d it goes into; each bias by eta times its d.
function move(W, b, hIn, d) {
  for (var j = 0; j < d.length; j++) {
    for (var i = 0; i < hIn.length; i++) W[i][j] -= ETA * hIn[i] * d[j];
    b[j] -= ETA * d[j];
  }
}
function update(f, g) {
  move(P.WA, P.bA, X, g.a);
  move(P.WB, P.bB, f.a, g.b);
  move(P.Wo, P.bo, f.b, g.o);
  steps++;
  outs.push(forward().o[0]);
}
function fullStep() {
  if (steps >= MAX_STEPS) return;
  var f = forward();
  update(f, backward(f));
}
function reset() {
  P = startValues(); steps = 0; phase = 0; fw = null; bk = null;
  outs = [forward().o[0]];
}
// Where things are drawn.
var R = 14;
var POS = {
  x: [[40, 119], [40, 185]],
  a: [[128, 86], [128, 152], [128, 218]],
  b: [[216, 119], [216, 185]],
  o: [[300, 152]]
};
var NAMES = { x: ['x1', 'x2'], a: ['a1', 'a2', 'a3'], b: ['b1', 'b2'], o: ['o'] };
var CL = 56, CR = 320, CT = 276, CB = 372, Y_LO = 0.5, Y_HI = 0.95;
var BH = 56, BWID = 104, BX = [8, 118, 228], BY = [404, 468];
var LABELS = [['forward', 'backward', 'update'], ['10 steps', '100 steps', 'reset']];
function wires(from, to) {
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  for (var i = 0; i < from.length; i++) for (var j = 0; j < to.length; j++) {
    ctx.beginPath(); ctx.moveTo(from[i][0], from[i][1]); ctx.lineTo(to[j][0], to[j][1]); ctx.stroke();
  }
}
function drawNodes(key, outsOf, dsOf) {
  var list = POS[key];
  for (var i = 0; i < list.length; i++) {
    var x = list[i][0], y = list[i][1];
    ctx.fillStyle = NODE;
    ctx.strokeStyle = dsOf ? BACK : (outsOf ? FWD : DIM);
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.font = '12px monospace'; ctx.textAlign = 'center'; ctx.fillStyle = DIM;
    ctx.fillText(NAMES[key][i], x, y + 4);
    ctx.font = '12px monospace';
    if (outsOf) { ctx.fillStyle = key === 'x' ? TEXT : FWD; ctx.fillText(outsOf[i].toFixed(3), x, y - 20); }
    if (dsOf) { ctx.fillStyle = BACK; ctx.fillText(dsOf[i].toPrecision(3), x, y + 30); }
  }
}
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // Status lines.
  ctx.font = '14px monospace'; ctx.fillStyle = TEXT;
  ctx.textAlign = 'left'; ctx.fillText('updates: ' + steps, 12, 20);
  ctx.textAlign = 'right'; ctx.fillText('next: ' + PHASES[phase], 328, 20);
  ctx.textAlign = 'left';
  if (fw) { ctx.fillStyle = FWD; ctx.fillText('o = ' + fw.o[0].toFixed(6) + '  L = ' + fw.L.toFixed(6), 12, 44); }
  else { ctx.fillStyle = DIM; ctx.fillText('press forward for o and L', 12, 44); }
  // The network.
  wires(POS.x, POS.a); wires(POS.a, POS.b); wires(POS.b, POS.o);
  drawNodes('x', X, null);
  drawNodes('a', fw && fw.a, bk && bk.a);
  drawNodes('b', fw && fw.b, bk && bk.b);
  drawNodes('o', fw && fw.o, bk && bk.o);
  ctx.font = '12px monospace'; ctx.textAlign = 'center'; ctx.fillStyle = DIM;
  ctx.fillText('t = 0.9', 300, 204);
  // The chart of the output after each update.
  var span = Math.max(50, steps);
  function cx(k) { return CL + k / span * (CR - CL); }
  function cy(v) { return CB - (Math.max(Y_LO, Math.min(Y_HI, v)) - Y_LO) / (Y_HI - Y_LO) * (CB - CT); }
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(CL, CT); ctx.lineTo(CL, CB); ctx.lineTo(CR, CB); ctx.stroke();
  ctx.fillStyle = DIM; ctx.font = '12px monospace';
  ctx.textAlign = 'right'; ctx.fillText('0.9', CL - 6, cy(0.9) + 4); ctx.fillText('0.5', CL - 6, CB + 4);
  ctx.textAlign = 'left'; ctx.fillText('output o', CL + 6, CT - 4);
  ctx.textAlign = 'center'; ctx.fillText('0', CL, CB + 18); ctx.fillText(String(span), CR - 12, CB + 18);
  ctx.fillText('updates', (CL + CR) / 2, CB + 18);
  ctx.strokeStyle = DIM; ctx.setLineDash([4, 3]);
  ctx.beginPath(); ctx.moveTo(CL, cy(0.9)); ctx.lineTo(CR, cy(0.9)); ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = FWD; ctx.lineWidth = 2; ctx.beginPath();
  for (var k = 0; k < outs.length; k++) {
    if (k === 0) ctx.moveTo(cx(k), cy(outs[k])); else ctx.lineTo(cx(k), cy(outs[k]));
  }
  ctx.stroke();
  // The buttons. In the top row only the next step is bright.
  for (var r = 0; r < 2; r++) for (k = 0; k < 3; k++) {
    var on = r === 1 || k === phase;
    ctx.strokeStyle = on ? DIM : OFF; ctx.lineWidth = 2;
    ctx.strokeRect(BX[k] + 1, BY[r] + 1, BWID - 2, BH - 2);
    ctx.font = '14px monospace'; ctx.textAlign = 'center'; ctx.fillStyle = on ? TEXT : OFF;
    ctx.fillText(LABELS[r][k], BX[k] + BWID / 2, BY[r] + 33);
  }
}
function pressButton(r, k) {
  if (r === 0) {
    if (k !== phase) return; // the steps go in order
    if (k === 0) { fw = forward(); bk = null; phase = 1; }
    else if (k === 1) { bk = backward(fw); phase = 2; }
    else { update(fw, bk); fw = null; bk = null; phase = 0; }
  } else if (k === 2) {
    reset();
  } else {
    // Whole steps start from the current values and leave the
    // nodes blank until the next "forward".
    fw = null; bk = null; phase = 0;
    var n = k === 0 ? 10 : 100;
    for (var i = 0; i < n; i++) fullStep();
  }
}
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  for (var r = 0; r < 2; r++) {
    if (pos.y < BY[r] || pos.y > BY[r] + BH) continue;
    for (var k = 0; k < 3; k++) {
      if (pos.x >= BX[k] && pos.x <= BX[k] + BWID) {
        e.preventDefault();
        pressButton(r, k);
        draw();
        return;
      }
    }
  }
  // A touch anywhere else still scrolls the page.
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
reset();
draw();
```

The output climbs quickly at first and then more and more slowly: 0.683 after 10 updates, 0.823 after 50, 0.864 after 100, and 0.899 after 500. Each step is the learning rate times the gradient, and the gradient shrinks as the output nears the target, because the factor $o - t$ in Rule 1 shrinks, and the output's slope $o(1 - o)$ shrinks too, from 0.246 at $o = 0.56$ to 0.09 at $o = 0.9$.

## Checking a gradient by nudging

A gradient is a slope, so it can be measured without any rules: change one parameter by a tiny amount, run the forward pass again, and divide the change in the loss by the change in the parameter. This is the nudge check of [Gradient descent for one neuron, derived with the chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/), now on a weight two layers from the loss. Comparing that measured slope with the one backpropagation computed is called **gradient checking**.

Take the weight from $x_1$ to $a_1$, whose gradient by Rule 3 is $-0.000573$. Raising it from 0.2 to 0.201 and running the forward pass again changes the loss from 0.0575578 to 0.0575572, a change of $-5.731 \times 10^{-7}$. Divided by the nudge of 0.001, that is $-0.000573$, the same as Rule 3.

A gradient check is the unit test for a backpropagation implementation. It costs one or two forward passes for each parameter checked, far too slow for training, so it is run once, on a small network or a few parameters, to confirm that the backward pass is right. A mistake in a backward pass does not crash anything: the network still trains, only badly, so without a check the mistake can go unnoticed.

## The same rules for a whole batch, in matrices

The three rules above are for one example. Training usually works on a mini-batch of $m$ examples at a time ([One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/)), and the rules then become matrix products, one row per example. The batch size is written $m$ because B already names a layer.

Write $H^{(\ell)}$ for the outputs of layer $\ell$ ($m$ rows, one column per neuron, with $H^{(0)}$ the inputs), $Z^{(\ell)}$ for its weighted sums, and $\delta^{(\ell)}$ for its error terms, also $m$ rows. $W^{(\ell)}$ is the weight matrix into layer $\ell$, one row for each neuron the weights come from, as in [A network with two hidden layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/). Write $M$ for the number of layers with weights (the letter $L$ is taken by the loss), so layer $M$ is the output layer (three for the worked network). The rules become:

$$
\begin{aligned}
\delta^{(M)} &= \text{Rule 1, row by row} \\
\delta^{(\ell)} &= \big(\delta^{(\ell+1)} W^{(\ell+1)T}\big) \\
&\qquad \odot f'(Z^{(\ell)}) \\
\frac{\partial J}{\partial W^{(\ell)}} &= \frac{1}{m}\, H^{(\ell-1)T} \delta^{(\ell)} \\
\frac{\partial J}{\partial \beta^{(\ell)}} &= \frac{1}{m}\, \mathbf{1}^T \delta^{(\ell)}
\end{aligned}
$$

Here $J$ is the average loss over the batch, and $\mathbf{1}^T \delta^{(\ell)}$ adds the rows of $\delta^{(\ell)}$, one sum per neuron.

The second line is Rule 2. The product $\delta^{(\ell+1)} W^{(\ell+1)T}$ gives, in each row, every neuron's carried error: entry $(n, j)$ is the sum over $k$ of $d_k\, w_{jk}$ for example $n$. Then $\odot$ multiplies by the slopes. The **Hadamard product** $\odot$ multiplies two matrices of the same shape entry by entry, with no sums: $(2, 3) \odot (4, 5) = (8, 15)$. The slope of each neuron for each example multiplies only that neuron's carried error for that example, so the entry-by-entry product is the right one here. [Backpropagation by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/) writes the same rule with one column per example, so there it reads $W^T \delta$ instead of $\delta W^T$.

The third line is Rule 3 for all the weights of a layer and all the examples at once. It is the product $X_B^T E$, divided by the batch size, of [One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/#fig-gradient), with $H^{(\ell-1)}$ in place of $X_B$ and $\delta^{(\ell)}$ in place of $E$: entry $(i, j)$ is $\text{out}_i\, d_j$ averaged over the batch, and the gradient has the shape of the weight matrix it updates.

Divide by $m$ once. Rule 1 here gives one row per example with no $1/m$ in it, and the average is taken once, in the gradient. Another common way of writing it divides Rule 1's rows by $m$ inside $\delta^{(M)}$, which is also correct, provided the gradient then has no second $1/m$. Doing both divides twice, and every gradient comes out $m$ times too small: 32 times too small for a batch of 32.

## Any loss: only Rule 1 changes

The loss enters backpropagation only through $\partial L / \partial o$, which sits in Rule 1, so a different loss changes only Rule 1; Rules 2 and 3 and the update stay as they are. For the three standard pairs, squared error with no output activation, binary cross-entropy (BCE) with a sigmoid, and categorical cross-entropy (CCE) with a softmax, the output's error term comes out as prediction minus target; [How gradients shrink with depth, and the derivatives to remember](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/#the-error-at-the-output-for-each-pairing) has the table and shows the slope cancelling.

The worked network is not one of these pairs: it uses squared error with a sigmoid output, so its $d_o$ keeps the slope, $(o - t)\,o(1 - o)$. [Backpropagation by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/) works a full network with BCE.

## The training loop

Training repeats two passes. The forward pass computes the output and then the loss, with whichever loss the task uses. The backward pass finds every gradient and adjusts the weights and biases to reduce the loss. Written out for mini-batches, with NumPy:

```python
# Layers counted from 0 here, so W[0] is W^(1). W[l] is (n_l, n_{l+1}); beta[l] is (n_{l+1},). Sigmoid neurons, squared error.
# rng = np.random.default_rng(0); sigmoid(z) = 1 / (1 + np.exp(-z))
for epoch in range(epochs):
    order = rng.permutation(N)                       # shuffle every epoch
    for start in range(0, N, m):
        rows = order[start:start + m]
        X, Y = X_all[rows], Y_all[rows]
        H = [X]                                      # forward: keep every layer's output
        for l in range(len(W)):
            H.append(sigmoid(H[-1] @ W[l] + beta[l]))
        d = (H[-1] - Y) * H[-1] * (1 - H[-1])        # Rule 1, one row per example
        for l in reversed(range(len(W))):
            gW = H[l].T @ d / len(rows)              # Rule 3, averaged once
            gb = d.mean(axis=0)
            if l > 0:
                d = (d @ W[l].T) * H[l] * (1 - H[l]) # Rule 2, with W[l] before its update
            W[l] -= eta * gW
            beta[l] -= eta * gb
```

The forward pass keeps every layer's output, because the backward pass needs them for the slopes and for Rule 3. Rule 2 for layer $l$ uses `W[l]` before it is updated, which is why the new `d` is computed before the update line. The starting weights are small random numbers, for reasons [Depth, width and designing a network that trains well](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/) covers.

The worked network learned from one example per update, which is stochastic gradient descent (SGD, from [Batch, stochastic and mini-batch, and SGD worked by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/)). With mini-batches the loop above runs several updates per epoch: 1,000 examples in batches of 250 give 4, as [One neuron trained by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/02-one-neuron-trained-by-hand/#the-update-and-one-epoch) works out.

## Why backpropagation is fast

```figure
cost
The cost of finding all 20 gradients of the worked network, counted in passes through the network. Nudging needs one forward pass for the starting loss and one more for each parameter; backpropagation needs one pass each way, and the backward pass costs about as much as a forward pass, so about two in all.
```

The gradients could all be found by nudging, as in the gradient check: one extra forward pass for each parameter. For $P$ parameters that is about $P$ forward passes, 21 for the worked network and 235,147 for the 784-256-128-10 digit network of [A network with two hidden layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/), with its 235,146 parameters, and all of that for every update.

Backpropagation needs one forward pass and one backward pass. The usual estimate is that the backward pass costs about as much as the forward pass, since it works through the same weight matrices once more, layer by layer. So a whole training step, forward and backward, costs about two forward passes, however many parameters there are. Nudging costs about $P$, so the speed-up is about $P/2$: for $P = 200{,}000$, backpropagation is about 100,000 times faster than nudging.

A closer count of the matrix products gives a little more. Going forward, each layer does one multiplication by its weight matrix; going back, Rule 2 does one multiplication by the transpose of the same matrix and Rule 3 one more of about the same size. By that count the backward pass costs about two forward passes, a step about three, and the speed-up is about $P/3$, about 67,000 for $P = 200{,}000$. Either way the speed-up grows with the number of parameters.

The saving comes from reusing results. Each neuron's $d$ is computed once and stored. Every weight into that neuron uses it in Rule 3, and every neuron of the layer before uses it in Rule 2. Without the stored values, the gradient of a weight near the input would recompute the whole chain from the loss back to that weight, and the weights next to it would recompute the same chain again.

Backpropagation is often called dynamic programming applied through the chain rule. Dynamic programming solves a problem by building on stored answers to smaller problems, the way 100! is 99! times 100 when 99! is already known. Here the smaller problems are the error terms: layer $\ell$'s $\delta$ is built from layer $\ell + 1$'s, which is already stored. Storing each result once so that later steps reuse it is called **memoisation**; backpropagation fills its stored values in a fixed order, from the last layer back, which is the bottom-up, table-filling form usually called tabulation. In code it is like caching a computed value in a `HashMap` on its first call, so that later calls read it instead of recomputing it.

## What to remember

- The error term of a neuron is $d = \partial L / \partial z$: how much the loss changes when the neuron's weighted sum changes.
- Rule 1, output: $d_o$ is $\partial L / \partial o$ times the slope of $o$; for this network's loss, half the squared error, that is $(o - t) \times$ slope of $o$. Rule 2, hidden neuron: the carried error (each next-layer $d$ times its connecting weight, added up) times this neuron's slope. Rule 3, any weight: output it comes from times $d$ it goes into; a bias's gradient is its $d$.
- A sigmoid neuron's slope is out(1 $-$ out), read off the forward pass.
- In the worked network: $d_o = -0.083571$; layer B $-0.012535$ and 0.006249; layer A $-0.001146$, 0.000308 and 0.001862. After one update with $\eta = 0.5$, $o = 0.576979$ and $L = 0.052171$.
- Nudging a parameter and rerunning the forward pass measures its gradient: a gradient check, the test of a backward pass.
- For a batch, Rule 2 is the next layer's $\delta$ times the transposed weights, multiplied entry by entry ($\odot$) by the slopes, and the weight gradient is $H^{(\ell-1)T}\delta^{(\ell)}$, divided by $m$ once. A gradient has the shape of its weight matrix.
- Only Rule 1 depends on the loss. With squared error and no output activation, BCE and a sigmoid, or CCE and softmax, $d_o$ is prediction minus target.
- A training step with backpropagation costs about two forward passes for all $P$ gradients (about three by a closer count of the matrix products), against about $P$ for nudging, because each layer's $d$ is computed once and reused. The speed-up is about $P/2$ (or $P/3$), and grows with $P$.

## Test yourself

1. A 2-2-1 network has sigmoid neurons everywhere and the loss $(o - t)^2/2$. Its input is $(1, 2)$ and its target is 1. The hidden neurons have outputs $h_1 = 0.6682$ and $h_2 = 0.5$; the output weights are 0.5 from $h_1$ and $-0.5$ from $h_2$; the output is $o = 0.5210$. Using only these values, find $d_o$, $d_{h_1}$ and $d_{h_2}$.
2. In the same network, find the gradients of the weight from $h_1$ to $o$ and of the weight from $x_2$ to $h_1$. Then give the new value of the weight from $h_1$ to $o$ with $\eta = 0.1$.
3. A hidden neuron's error term comes out exactly 0, although the loss is not 0. Name two things in Rule 2 that could make this happen.
4. The worked network is changed to use BCE, still with a sigmoid output. Which of the three rules changes, and what is the new $d_o$? Does $d_{b_1}$ change too?
5. A network has 235,146 parameters. About how many forward passes would nudging need to find all its gradients, how many passes does backpropagation need, and what is the speed-up?
6. Draw the 2-3-2-1 network from memory. Mark which rule gives the numbers at the output, in layer B, in layer A, and on the connections.

> **Answers.**
>
> 1. The output's slope is $0.5210 \times 0.4790 = 0.2496$, so $d_o$ is $(0.5210 - 1) \times 0.2496$, that is $-0.1195$ (Rule 1). Each hidden neuron has one outgoing connection, so its carried error is $d_o$ times one weight: $-0.1195 \times 0.5 = -0.0598$ for $h_1$ and $-0.1195 \times (-0.5) = 0.0598$ for $h_2$. The slopes are $0.6682 \times 0.3318 = 0.2217$ and $0.5 \times 0.5 = 0.25$. So $d_{h_1} = -0.01325$ and $d_{h_2} = 0.01494$ (Rule 2).
> 2. By Rule 3, the weight from $h_1$ to $o$ has gradient $h_1 \times d_o$, that is $0.6682 \times (-0.1195) = -0.0799$, and the weight from $x_2$ to $h_1$ has gradient $x_2 \times d_{h_1}$, that is $2 \times (-0.01325) = -0.0265$. The new output weight is $0.5 - 0.1 \times (-0.0799)$, which is 0.5080.
> 3. The carried error can be 0: every outgoing weight is 0, or the products $d_k\, w_{jk}$ cancel in the sum. Or the slope can be 0 (in practice nearly 0): a sigmoid neuron whose output is very close to 0 or 1 has out(1 $-$ out) near 0, and a ReLU neuron with negative $z$ has slope exactly 0, as [Choosing activation functions](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/) explains.
> 4. Only Rule 1 changes. With BCE and a sigmoid output, $d_o = o - t$, which is $0.5607 - 0.9 = -0.3393$, about 4.06 times the squared-error value $-0.0836$. Rule 2 itself does not change, but $d_{b_1}$ is built from $d_o$, so its value changes: it becomes $-0.3393 \times 0.6 \times 0.249987$, which is $-0.0509$, also about 4.06 times larger, and so do all the other error terms and gradients.
> 5. Nudging needs one forward pass for the starting loss and one for each parameter, 235,147 in all. Backpropagation needs one forward and one backward pass. With the usual estimate, that the backward pass costs about one forward pass, that is about two in all, and the speed-up is about $235{,}147 / 2 \approx 118{,}000$. Counting the matrix products, the backward pass costs about two forward passes, about three in all, and the speed-up is about $235{,}147 / 3 \approx 78{,}000$.
> 6. Four columns: 2 inputs, 3 neurons in layer A, 2 in layer B, 1 output, each neuron joined to every neuron of the next column. Rule 1 gives the output's $d$. Rule 2 gives the $d$ of $b_1$ and $b_2$, then of $a_1$, $a_2$ and $a_3$. Rule 3 gives the gradient on every one of the 14 connections and of all 6 biases.

## Figures


```html figure=whole
<svg viewBox="0 0 300 396" role="img" aria-label="The 2-3-2-1 network drawn twice, one panel above the other. Panel 1, forward: inputs 0.5 and 0.8; layer A outputs 0.646, 0.445 and 0.547; layer B outputs 0.504 and 0.527; output 0.561 against target 0.9, loss 0.0576. A solid arrow under it points forward. Panel 2, backward, with the hidden and output neurons highlighted: error terms d of -0.0836 at the output, -0.0125 and 0.00625 in layer B, and -0.00115, 0.00031 and 0.00186 in layer A. A dashed arrow under it points backward, from output to input.">
  <style>.whole-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .whole-err { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .whole-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .whole-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .whole-tip { fill: var(--accent); }</style>
  <defs><marker id="whole-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="whole-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="whole-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="28" y="14" text-anchor="middle">input</text>
  <text class="fig-note" x="108" y="14" text-anchor="middle">layer A</text>
  <text class="fig-note" x="188" y="14" text-anchor="middle">layer B</text>
  <text class="fig-note" x="268" y="14" text-anchor="middle">output</text>
  <path class="whole-wire" d="M37.6 69.1 L98.4 50.9 M37.6 74.9 L98.4 93.1 M35.4 78.7 L100.6 137.3 M35.4 113.3 L100.6 54.7 M37.6 117.1 L98.4 98.9 M37.6 122.9 L98.4 141.1 M117.6 50.9 L178.4 69.1 M115.4 54.7 L180.6 113.3 M117.6 93.1 L178.4 74.9 M117.6 98.9 L178.4 117.1 M115.4 137.3 L180.6 78.7 M117.6 141.1 L178.4 122.9 M197.6 74.9 L258.4 93.1 M197.6 117.1 L258.4 98.9"/>
  <circle class="whole-node" cx="28" cy="72" r="10"/>
  <text class="fig-note" x="28" y="75.5" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-node" cx="28" cy="120" r="10"/>
  <text class="fig-note" x="28" y="123.5" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-node" cx="108" cy="48" r="10"/>
  <text class="fig-note" x="108" y="51.5" text-anchor="middle">a<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-node" cx="108" cy="96" r="10"/>
  <text class="fig-note" x="108" y="99.5" text-anchor="middle">a<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-node" cx="108" cy="144" r="10"/>
  <text class="fig-note" x="108" y="147.5" text-anchor="middle">a<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-node" cx="188" cy="72" r="10"/>
  <text class="fig-note" x="188" y="75.5" text-anchor="middle">b<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-node" cx="188" cy="120" r="10"/>
  <text class="fig-note" x="188" y="123.5" text-anchor="middle">b<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-node" cx="268" cy="96" r="10"/>
  <text class="fig-note" x="268" y="99.5" text-anchor="middle">o</text>
  <text class="fig-note" x="28" y="58" text-anchor="middle">0.5</text>
  <text class="fig-note" x="28" y="144" text-anchor="middle">0.8</text>
  <text class="fig-note" x="108" y="34" text-anchor="middle">0.646</text>
  <text class="fig-note" x="108" y="82" text-anchor="middle">0.445</text>
  <text class="fig-note" x="108" y="168" text-anchor="middle">0.547</text>
  <text class="fig-note" x="188" y="58" text-anchor="middle">0.504</text>
  <text class="fig-note" x="188" y="144" text-anchor="middle">0.527</text>
  <text class="fig-note" x="268" y="82" text-anchor="middle">0.561</text>
  <text class="fig-note" x="292" y="120" text-anchor="end">t = 0.9</text>
  <text class="fig-text" x="292" y="134" text-anchor="end">L = 0.0576</text>
  <path class="fig-line" d="M28 182 H268" marker-end="url(#whole-arrow)"/>
  <text class="fig-note" x="148" y="198" text-anchor="middle">1  forward: outputs</text>
  <path class="whole-wire" d="M37.6 259.1 L98.4 240.9 M37.6 264.9 L98.4 283.1 M35.4 268.7 L100.6 327.3 M35.4 303.3 L100.6 244.7 M37.6 307.1 L98.4 288.9 M37.6 312.9 L98.4 331.1 M117.6 240.9 L178.4 259.1 M115.4 244.7 L180.6 303.3 M117.6 283.1 L178.4 264.9 M117.6 288.9 L178.4 307.1 M115.4 327.3 L180.6 268.7 M117.6 331.1 L178.4 312.9 M197.6 264.9 L258.4 283.1 M197.6 307.1 L258.4 288.9"/>
  <circle class="whole-node" cx="28" cy="262" r="10"/>
  <text class="fig-note" x="28" y="265.5" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-node" cx="28" cy="310" r="10"/>
  <text class="fig-note" x="28" y="313.5" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-err" cx="108" cy="238" r="10"/>
  <text class="fig-text" x="108" y="241.5" text-anchor="middle">a<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-err" cx="108" cy="286" r="10"/>
  <text class="fig-text" x="108" y="289.5" text-anchor="middle">a<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-err" cx="108" cy="334" r="10"/>
  <text class="fig-text" x="108" y="337.5" text-anchor="middle">a<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-err" cx="188" cy="262" r="10"/>
  <text class="fig-text" x="188" y="265.5" text-anchor="middle">b<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-err" cx="188" cy="310" r="10"/>
  <text class="fig-text" x="188" y="313.5" text-anchor="middle">b<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="whole-err" cx="268" cy="286" r="10"/>
  <text class="fig-text" x="268" y="289.5" text-anchor="middle">o</text>
  <text class="fig-note" x="108" y="224" text-anchor="middle">−0.00115</text>
  <text class="fig-note" x="108" y="272" text-anchor="middle">0.00031</text>
  <text class="fig-note" x="108" y="358" text-anchor="middle">0.00186</text>
  <text class="fig-note" x="188" y="248" text-anchor="middle">−0.0125</text>
  <text class="fig-note" x="188" y="334" text-anchor="middle">0.00625</text>
  <text class="fig-text" x="268" y="272" text-anchor="middle">−0.0836</text>
  <path class="whole-back" d="M268 372 H30" marker-end="url(#whole-head)"/>
  <text class="fig-note" x="148" y="388" text-anchor="middle">2  backward: error terms d</text>
</svg>
```

```html figure=hidden
<svg viewBox="0 0 300 186" role="img" aria-label="Rule 2 at neuron a1, highlighted on the left, with output 0.646. Two dashed arrows come back to it from the right: from b1, whose d is -0.0125, multiplied by the weight 0.3, and from b2, whose d is 0.00625, multiplied by the weight -0.2. Under a1: the sum is -0.00501; times the slope 0.229 it gives d = -0.00115 for a1.">
  <style>.hidden-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .hidden-focus { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .hidden-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .hidden-tip { fill: var(--accent); }</style>
  <defs><marker id="hidden-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="hidden-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="hidden-back" d="M224.6 43.7 L75.4 92.3" marker-end="url(#hidden-head)"/>
  <path class="hidden-back" d="M224.5 144.5 L75.5 99.5" marker-end="url(#hidden-head)"/>
  <circle class="hidden-focus" cx="64" cy="96" r="12"/>
  <circle class="hidden-node" cx="236" cy="40" r="12"/>
  <circle class="hidden-node" cx="236" cy="148" r="12"/>
  <text class="fig-text" x="64" y="99.5" text-anchor="middle">a<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="236" y="43.5" text-anchor="middle">b<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="236" y="151.5" text-anchor="middle">b<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="236" y="18" text-anchor="middle">d = −0.0125</text>
  <text class="fig-note" x="236" y="176" text-anchor="middle">d = 0.00625</text>
  <text class="fig-note" x="148" y="54" text-anchor="middle">× 0.3</text>
  <text class="fig-note" x="143" y="142" text-anchor="middle">× −0.2</text>
  <text class="fig-note" x="64" y="76" text-anchor="middle">out = 0.646</text>
  <text class="fig-note" x="16" y="128">sum = −0.00501</text>
  <text class="fig-note" x="16" y="146">× slope 0.229</text>
  <text class="fig-text" x="16" y="166">d = −0.00115</text>
</svg>
```

```html figure=changes
<svg viewBox="0 0 300 192" role="img" aria-label="Bars showing how much each of the 20 parameters changed in one update, all on one scale, up for an increase. Into o: the weights from b1 and b2 and the bias rise by 0.021, 0.022 and 0.042. Into layer B: the four parameters of b1 rise and the four of b2 fall, at most 0.0063. Into layer A: the changes, at most 0.00093, are too small to see.">
  <style>.changes-bar { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="58">into o</text>
  <path class="fig-line" d="M84 60 H292"/>
  <rect class="changes-bar" x="88" y="39.86" width="10" height="20.14" data-value="0.021045" data-dim="h"/>
  <rect class="changes-bar" x="104" y="38.92" width="10" height="21.08" data-value="0.022024" data-dim="h"/>
  <rect class="changes-bar" x="120" y="20.01" width="10" height="39.99" data-value="0.041786" data-dim="h"/>
  <text class="fig-note" x="109.0" y="76" text-anchor="middle">o</text>
  <text class="fig-note" x="8" y="74">max 0.042</text>
  <text class="fig-text" x="8" y="114">into B</text>
  <path class="fig-line" d="M84 116 H292"/>
  <rect class="changes-bar" x="88" y="112.13" width="10" height="3.87" data-value="0.004047" data-dim="h"/>
  <rect class="changes-bar" x="104" y="113.33" width="10" height="2.67" data-value="0.002790" data-dim="h"/>
  <rect class="changes-bar" x="120" y="112.72" width="10" height="3.28" data-value="0.003431" data-dim="h"/>
  <rect class="changes-bar" x="136" y="110.00" width="10" height="6.00" data-value="0.006267" data-dim="h"/>
  <text class="fig-note" x="117.0" y="132" text-anchor="middle">b<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <rect class="changes-bar" x="162" y="116.00" width="10" height="1.93" data-value="-0.002017" data-dim="h"/>
  <rect class="changes-bar" x="178" y="116.00" width="10" height="1.33" data-value="-0.001391" data-dim="h"/>
  <rect class="changes-bar" x="194" y="116.00" width="10" height="1.64" data-value="-0.001710" data-dim="h"/>
  <rect class="changes-bar" x="210" y="116.00" width="10" height="2.99" data-value="-0.003125" data-dim="h"/>
  <text class="fig-note" x="191.0" y="132" text-anchor="middle">b<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="8" y="130">max 0.0063</text>
  <text class="fig-text" x="8" y="162">into A</text>
  <path class="fig-line" d="M84 164 H292"/>
  <rect class="changes-bar" x="88" y="163.73" width="10" height="0.27" data-value="0.000287" data-dim="h"/>
  <rect class="changes-bar" x="104" y="163.56" width="10" height="0.44" data-value="0.000459" data-dim="h"/>
  <rect class="changes-bar" x="120" y="163.45" width="10" height="0.55" data-value="0.000573" data-dim="h"/>
  <text class="fig-note" x="109.0" y="180" text-anchor="middle">a<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <rect class="changes-bar" x="146" y="164.00" width="10" height="0.07" data-value="-0.000077" data-dim="h"/>
  <rect class="changes-bar" x="162" y="164.00" width="10" height="0.12" data-value="-0.000123" data-dim="h"/>
  <rect class="changes-bar" x="178" y="164.00" width="10" height="0.15" data-value="-0.000154" data-dim="h"/>
  <text class="fig-note" x="167.0" y="180" text-anchor="middle">a<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <rect class="changes-bar" x="204" y="164.00" width="10" height="0.45" data-value="-0.000466" data-dim="h"/>
  <rect class="changes-bar" x="220" y="164.00" width="10" height="0.71" data-value="-0.000745" data-dim="h"/>
  <rect class="changes-bar" x="236" y="164.00" width="10" height="0.89" data-value="-0.000931" data-dim="h"/>
  <text class="fig-note" x="225.0" y="180" text-anchor="middle">a<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="8" y="178">max 0.00093</text>
</svg>
```

```html figure=cost
<svg viewBox="0 0 300 96" role="img" aria-label="Two rows of small squares, each square one pass through the network. Nudging each of 20 parameters: 21 forward passes. Backpropagation, highlighted: 1 forward pass and 1 backward pass of about the same size, about 2 forward passes of work.">
  <style>.cost-fwd { fill: var(--surface); stroke: var(--muted); } .cost-bp { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); } .cost-back { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-dasharray: 2 2; }</style>
  <text class="fig-note" x="14" y="18">nudging: 21 forward passes</text>
  <g data-count="21">
    <rect class="cost-fwd" x="14.0" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="26.4" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="38.8" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="51.2" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="63.6" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="76.0" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="88.4" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="100.8" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="113.2" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="125.6" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="138.0" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="150.4" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="162.8" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="175.2" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="187.6" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="200.0" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="212.4" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="224.8" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="237.2" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="249.6" y="26.5" width="11" height="11" data-item=""/>
    <rect class="cost-fwd" x="262.0" y="26.5" width="11" height="11" data-item=""/>
  </g>
  <text class="fig-text" x="14" y="64">backpropagation</text>
  <rect class="cost-bp" x="14" y="72.5" width="11" height="11"/>
  <rect class="cost-back" x="26.4" y="72.5" width="11" height="11"/>
  <text class="fig-note" x="46" y="82">forward + backward: about 2</text>
</svg>
```
