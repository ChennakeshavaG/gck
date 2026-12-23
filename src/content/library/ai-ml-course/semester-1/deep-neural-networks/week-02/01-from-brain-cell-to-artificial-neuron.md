---
title: "From a brain cell to an artificial neuron: weights and the bias"
date: 2026-11-01
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "What one neuron computes, which of its numbers training can change, and why it needs a bias."
---

A neural network is built from [nodes, also called neurons, arranged in layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/). So far we have mostly looked at the network as a whole. This post looks at one neuron up close: what it computes, which of its numbers training can change, and why it needs a bias.

The artificial neuron is a simplified copy of a brain cell. That is where the name comes from, and that is where we start.

## How people learn

[Ordinary programming](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/#writing-the-rules-or-learning-them) works one way: a person writes the rules, the computer applies them to the input, and an output comes out. Machine learning works the other way around: the computer is given inputs together with their outputs, and it learns the mapping from one to the other.

[Deep learning](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/) uses the same ideas as the rest of machine learning, but with a different architecture: many layers, finding useful patterns in the features by itself. It is used when there are very many features and the data is complex.

A quick reminder of the setting. In [supervised learning](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/), the data gives features $x$ and the right answer $y$, the ground truth. The model computes a guess $\hat{y}$. The loss measures how far $\hat{y}$ is from $y$. Training changes the model's numbers to make the loss small.

But where do those numbers live? People learn by association: linking things that occur together. A flame and the feeling of heat become connected. That happens in the brain, in its cells and the connections between them.

## The biological neuron

The brain receives and processes signals with cells called neurons. A brain cell has four main parts:

- **Dendrites**: short branches that receive signals from other neurons.
- **Cell body**, or **soma**: combines the incoming signals.
- **Axon**: a long fibre that carries the neuron's output signal away.
- **Synapse**: the point where the end of one neuron's axon meets another neuron. The signal passes from one cell to the next there. The strength of a synapse determines how much effect the signal has on the next neuron.

The signal goes one way: in at the dendrites, through the cell body, out along the axon.

```figure
cell
A brain cell, left to right. Dendrites receive signals, the cell body combines them, and the axon carries the output to the synapses, where it meets the next neuron.
```

Consider what happens when you touch something hot. Neurons in the palm send a signal towards the brain. The brain works out that the surface is hot. A signal goes back, and the hand pulls away. Many neurons are crossed on the way.

```figure
reflex
Three stages of a hot-surface response. The palm feels heat, the brain decides, and the hand pulls away. Each arrow is a signal passed along a chain of neurons.
```

As blocks, each neuron takes an input, processes it, and passes its output on. The output of one neuron becomes the input of the next.

The picture is simplified. The fastest pull-away is a reflex: it is handled in the spinal cord, and the brain is told a moment later. But the chain idea is the same: output of one neuron, input of the next. Other quick responses work the same way, signals passed from neuron to neuron: moving out of the way of a vehicle, shutting your eyes when dust blows at them.

The brain has about 86 billion neurons, close to $10^{11}$ (some older sources give $10^{10}$). Each neuron connects to roughly $10^4$ to $10^5$ others, ten thousand to a hundred thousand, though the number varies by kind of cell. Many neurons connect in to each neuron, and each neuron connects out to many.

## What a computing copy has to do

To build an artificial version, we need to copy four abilities: receiving input, processing it, storing what was learned, and passing the result on.

| In the brain | In a network |
|---|---|
| dendrites receive the input | connections bring the inputs |
| the cell body processes it | the node computes one number |
| the strength of each synapse stores what was learned | a weight on each connection stores it |
| the axon passes the output on | the output goes to the next layer |

A **neural network** is a model built from units that do these four things. It is named after the network of neurons in the brain. The nodes work together: they find useful patterns in a complex input, pass them from layer to layer, and at the end produce an output the task can use, such as a price or a class.

## The artificial neuron

An **artificial neuron** is a processing element modelled on the brain cell.

```figure
compare
A brain cell above and an artificial neuron below, with matching parts at the same position. Connections sit under the dendrites, the node under the cell body, and the output under the axon.
```

The inputs are $x_1, x_2, \dots, x_d$, where $d$ is the number of inputs (many books, and later posts in this course, write $n$). In a neuron that reads the data directly, each input is one feature, so $d$ inputs means $d$ features. In a later layer, the inputs are the outputs of the layer before.

The connections are the artificial version of the dendrites. The node is the artificial version of the cell body: it combines what arrives into one number. The output edge is the artificial version of the axon: it carries that number, $\hat{y}$, to wherever it is used.

Each connection holds a number, its **weight**. The weights are the artificial version of the synapse strengths. This is where a neuron keeps what it has learned. The knowledge of a network is the numbers stored on its connections, called **parameters**.

A full neuron also has an **activation function**: a fixed function applied to the combined number before it is passed on. The rough parallel in the brain is that a cell fires only when the combined signal is strong enough. The [activation function in full](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) comes in a later post. In this post, there is no activation function yet: the combined number is passed on unchanged. The simplest neuron that does have one is the perceptron, the subject of [the next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/).

A network has one input per feature, and that can be a very large number. It can have as many [hidden layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/) (the layers between input and output) as the task needs.

## Weights

Each input has a weight of its own: $x_1$ has $w_1$, $x_2$ has $w_2$, and so on up to $x_d$ with $w_d$. The node multiplies each input by its weight and adds the results:

$$
\begin{aligned}
z = {} & w_1 x_1 + w_2 x_2 \\
& + \dots + w_d x_d
\end{aligned}
$$

Here $z$ is the **weighted sum**. Each $x_i$ is the value of input $i$ for one row of data. Each $w_i$ is the weight on that input. An earlier post used $s$ for a neuron's sum; from here on we use $z$, the usual letter. This is the same [weighted sum as in a linear model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/). With no activation function and no bias yet, $\hat{y} = z$.

### A worked example

Suppose the inputs are 2, 1, 3 and the weights are 0.5, $-1$, 2. Before reading on, try to work out $z$ yourself.

$$
\begin{aligned}
z &= 0.5 \times 2 \\
  &\quad + (-1) \times 1 \\
  &\quad + 2 \times 3 \\
  &= 1 - 1 + 6 = 6
\end{aligned}
$$

```figure
weights
One neuron with three inputs. Each connection carries its weight, and the node holds the weighted sum z. The calculation is shown along the bottom.
```

### What a weight tells you

A weight says how strongly $z$ responds to that input. When $x_i$ goes up by 1 and the other inputs stay the same, $z$ changes by $w_i$.

- A weight that is large in size, whether positive or negative, means its input moves $z$ a lot.
- A weight near 0 means the input counts for little.
- A negative weight, like $w_2 = -1$ in the example, means $z$ goes down when the input goes up.

One caution: comparing two weights to see which feature matters more is fair only when the features are on [similar scales](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/). A house's area in square feet and its number of rooms are not.

The inputs are known: they come from the data and are fixed for a given row. The weights are not known. Finding good values for them is what training is for.

## The bias

Here is a question to think about before the next figure. Consider the equations $y = mx$ and $y = mx + c$. Which one must pass through the origin, the point $(0, 0)$?

```figure
fans
Left: five lines of the form y = mx, with different slopes. Right: five lines of the form y = mx + c, with different slopes and different values of c. A ring marks the origin on the left, and c for the highlighted line on the right.
```

The line $y = mx$: at $x = 0$, $y = 0$ for every slope $m$. Every such line goes through the origin. Changing $m$ only turns the line about that point.

The line $y = mx + c$: at $x = 0$, $y = c$. The line crosses the $y$ axis at height $c$. The value $c$ is the [intercept](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/).

The slope says which way the line points. The intercept moves the whole line up or down without turning it.

### Fitting a line, with and without an intercept

The demo below shows three points, $(1, 3)$, $(2, 3.5)$ and $(3, 4)$, and one line $y = mx + c$. Two sliders control $m$ and $c$. The error is the [mean squared error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/): the average of the squared gaps between the points and the line. The thin vertical lines show those gaps, and the ring marks where the line crosses the $y$ axis.

Try this first: move $m$ and $c$ until the error is 0. Then tap "bias: on" to switch the intercept off, which pins $c$ at 0. Now only $m$ can move. Get the error as low as you can.

```js canvas title="A line with and without an intercept" size=340x452 hide-code
// A line y = m*x + c and three points that lie on y = 0.5x + 2.5.
// The sliders set m and c. The button switches the intercept off,
// which pins c at 0, so the line has to pass through the origin.
// The text at the top gives the mean squared error of the line.
var M_MIN = -1, M_MAX = 3, C_MIN = -2, C_MAX = 4, STEP = 0.1;
var START_M = 1, START_C = 0.5;
var m = START_M, c = START_C, biasOn = true;
var PTS = [[1, 3], [2, 3.5], [3, 4]];
// Colours chosen for the dark canvas: text light, the line blue.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', OFF = '#4a4e5c';
// The plot: x from -1 to 6 and y from -1 to 5, one unit = 44 px.
var PL = 16, PR = 324, PT = 64, S = 44, PB = PT + 6 * S;
function X(v) { return PL + (v + 1) * S; }
function Y(v) { return PB - (v + 1) * S; }
// The two sliders, and the button at the top right.
var TL = 24, TR = 316, MT = 372, CT = 422;
var BX = 220, BY = 8, BW = 104, BH = 46;
function toX(v, min, max) { return TL + (v - min) / (max - min) * (TR - TL); }
function fromX(px, min, max) {
  var v = min + (px - TL) / (TR - TL) * (max - min);
  v = Math.round(v / STEP) * STEP;
  v = Math.round(v * 10) / 10;
  return Math.max(min, Math.min(max, v));
}
// A number as text with one decimal and a real minus sign.
function fmt(v) {
  var r = Math.round(v * 10) / 10;
  if (r === 0) r = 0;
  return (r < 0 ? '−' : '') + Math.abs(r).toFixed(1);
}
function cNow() { return biasOn ? c : 0; }
function mse() {
  var s = 0, i;
  for (i = 0; i < PTS.length; i++) {
    var d = m * PTS[i][0] + cNow() - PTS[i][1];
    s += d * d;
  }
  return s / PTS.length;
}
function drawAxes() {
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  ctx.strokeRect(PL + 0.5, PT + 0.5, PR - PL - 1, PB - PT - 1);
  ctx.strokeStyle = DIM;
  ctx.beginPath();
  ctx.moveTo(PL, Y(0)); ctx.lineTo(PR, Y(0));
  ctx.moveTo(X(0), PT); ctx.lineTo(X(0), PB);
  ctx.stroke();
  ctx.font = '12px monospace'; ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  var i;
  for (i = 1; i <= 5; i++) ctx.fillText(String(i), X(i), Y(0) + 16);
  ctx.textAlign = 'right';
  for (i = 1; i <= 4; i++) ctx.fillText(String(i), X(0) - 6, Y(i) + 4);
  ctx.fillText('0', X(0) - 6, Y(0) + 16);
}
function drawLine() {
  var cc = cNow();
  ctx.save();
  ctx.beginPath(); ctx.rect(PL, PT, PR - PL, PB - PT); ctx.clip();
  // The gaps between each point and the line.
  ctx.strokeStyle = DIM; ctx.lineWidth = 1.5;
  var i;
  for (i = 0; i < PTS.length; i++) {
    var p = PTS[i];
    ctx.beginPath(); ctx.moveTo(X(p[0]), Y(p[1])); ctx.lineTo(X(p[0]), Y(m * p[0] + cc)); ctx.stroke();
  }
  // The line itself, across the whole plot.
  ctx.strokeStyle = LINE; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(X(-1), Y(-m + cc)); ctx.lineTo(X(6), Y(6 * m + cc)); ctx.stroke();
  // A ring where the line crosses the y axis: the intercept.
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(X(0), Y(cc), 6, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
  // The points, as dots.
  ctx.fillStyle = TEXT;
  for (i = 0; i < PTS.length; i++) {
    ctx.beginPath(); ctx.arc(X(PTS[i][0]), Y(PTS[i][1]), 5, 0, Math.PI * 2); ctx.fill();
  }
}
function slider(label, value, y, min, max, on) {
  ctx.font = '14px monospace'; ctx.textAlign = 'left';
  ctx.fillStyle = on ? TEXT : DIM;
  ctx.fillText(label, 16, y - 14);
  ctx.strokeStyle = OFF; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, y); ctx.lineTo(TR, y); ctx.stroke();
  ctx.fillStyle = on ? LINE : OFF;
  ctx.beginPath(); ctx.arc(toX(value, min, max), y, 9, 0, Math.PI * 2); ctx.fill();
}
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  var cc = cNow(), e = mse();
  ctx.font = '14px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  ctx.fillText('y = ' + fmt(m) + 'x ' + (cc < 0 ? '− ' : '+ ') + fmt(Math.abs(cc)), 16, 24);
  ctx.fillStyle = e < 0.005 ? TEXT : DIM;
  ctx.fillText('error: ' + e.toFixed(2), 16, 46);
  // The button.
  ctx.strokeStyle = biasOn ? LINE : DIM; ctx.lineWidth = 2;
  ctx.strokeRect(BX + 1, BY + 1, BW - 2, BH - 2);
  ctx.fillStyle = biasOn ? TEXT : DIM; ctx.textAlign = 'center';
  ctx.fillText(biasOn ? 'bias: on' : 'bias: off', BX + BW / 2, BY + 28);
  drawAxes();
  drawLine();
  slider('slope m = ' + fmt(m), m, MT, M_MIN, M_MAX, true);
  slider(biasOn ? 'intercept c = ' + fmt(c) : 'c = 0, bias off', cc, CT, C_MIN, C_MAX, biasOn);
}
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
// Each track takes touches in a band 48 units tall.
function trackAt(pos) {
  if (Math.abs(pos.y - MT) < 24) return 'm';
  if (biasOn && Math.abs(pos.y - CT) < 24) return 'c';
  return null;
}
function setFrom(which, pos) {
  if (which === 'm') m = fromX(pos.x, M_MIN, M_MAX);
  else c = fromX(pos.x, C_MIN, C_MAX);
}
var dragging = null, lastTouch = 0;
function press(e) {
  dragging = null; // a new touch never inherits an old drag
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (pos.x >= BX && pos.x <= BX + BW && pos.y >= BY && pos.y <= BY + BH) {
    e.preventDefault();
    biasOn = !biasOn;
    draw();
    return;
  }
  var which = trackAt(pos);
  if (which) {
    e.preventDefault();
    dragging = which;
    setFrom(which, pos);
    draw();
  }
  // A touch anywhere else still scrolls the page.
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setFrom(dragging, getPos(e));
  draw();
}
function release() { dragging = null; }
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
addListener(canvas, 'touchcancel', release);
draw();
```

With the intercept on, the answer is $m = 0.5$, $c = 2.5$. The line passes through all three points and the error is 0.

With the intercept off, the best slope is about 1.6 (exactly $22/14 = 1.571\dots$), but the line still misses the points and the error never drops below about 0.89. The slider moves in steps of 0.1, so the lowest it shows is 0.90, at $m = 1.6$.

Where does $22/14$ come from? The best slope for a line forced through the origin equals the sum of $x \times y$ divided by the sum of $x^2$. The numerator is $1 \times 3 + 2 \times 3.5 + 3 \times 4 = 22$. The denominator is $1 + 4 + 9 = 14$.

The reason the line misses is simple: these three points lie on one straight line, but not one that passes through the origin. The slope can only turn the line. It needs to move up, and it cannot.

### The same problem in a neuron

The weighted sum behaves like $y = mx$. When every input is 0, every product $w_i x_i$ is 0, so $z = 0$ whatever the weights are. Changing the weights turns the neuron's line (with two inputs it is a flat plane, with more its higher-dimensional equivalent), but it always still passes through the origin.

The fix is the same as for the line: add a number of the neuron's own, the **bias**, $b$:

$$
\begin{aligned}
\hat{y} = {} & w_1 x_1 + w_2 x_2 + \dots \\
& + w_d x_d + 1 \cdot b
\end{aligned}
$$

The bias is the intercept of the neuron's equation. When all inputs are 0, the output is $b$, no longer forced to 0. The factor $1 \cdot b$ is written that way because the bias is drawn as a weight on one extra input that is always 1, never another value, so that exactly $b$ is added.

From here on, $z$ includes the bias:

$$
\begin{aligned}
z = {} & w_1 x_1 + \dots \\
& + w_d x_d + b
\end{aligned}
$$

The sum in the earlier worked example had no bias, which is the case $b = 0$.

### Questions about the bias

**Does the bias balance data that leans in one direction, or that counts for more along one feature?** That question has two halves with two different answers. How much each feature counts is the job of the weights: training sets them. Data that is shifted as a whole away from the origin is the job of the bias: it moves the line by the amount needed, just as $c = 2.5$ did in the demo.

**What is wrong with a line through the origin?** Nothing, when the data lies along one. The problem is being forced through the origin when the data does not.

**Can the bias end up at zero?** Yes. When the best line does pass through the origin, training can end at, or very near, $b = 0$. Setting $c = 0$ likewise turns $y = mx + c$ back into $y = mx$. Without $b$, though, no choice of weights moves the line off the origin. The form with a bias contains the form without. It covers both cases, and training decides.

**Does the bias matter only where the inputs are zero?** No. It moves the whole line, changing $\hat{y}$ by the same amount for every input. In the demo, switching it off spoiled the fit at $x = 1$, 2 and 3.

## The general form

```figure
general
One neuron with its full set of inputs. The constant 1, together with x1, x2 through xd, feeds in along connections that carry the bias b and the weights. The output is y-hat. The inputs come from the data, apart from the constant 1. The parameters are learned.
```

$$
\hat{y} = \sum_{i=1}^{d} w_i x_i + b
$$

The symbol $\sum_{i=1}^{d}$ means: add up the term after it for $i = 1, 2, \dots, d$. The bias $b$ is added once, outside the sum. This is the same formula as the long sum, written short.

The **parameters** of the neuron are all its weights and its bias: $d + 1$ numbers for $d$ inputs. The inputs are fixed by the data, so the parameters are the only numbers that learning can change. Every way of training a network is, at bottom, a way of choosing them.

The bias can also be written as one more weight, $w_0 = b$, on an input $x_0 = 1$, as [described in an earlier post](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/). The input marked 1 in the figure is that $x_0$. Both notations give the same number.

An open question: how should the weights and the bias change so that $\hat{y}$ comes close to $y$? The [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/) starts there: each setting of the parameters draws one line through the data.

## Many neurons at once

The brain computes in parallel, and there is a good argument that it must. One neuron takes about a thousandth of a second (1 ms) to switch. Recognising a familiar face takes about a tenth of a second (0.1 s). Divide: $0.1 / 0.001 = 100$. If the steps were done strictly one after another, only about a hundred would fit. That is far too few for a task that complex. (Some texts allow a full second for recognising a scene, but that still gives only about 1,000 steps.) Very many neurons must be working at the same time. This is **parallel computation**.

An artificial network uses the same idea at two levels:

- **Inside one neuron.** The products $w_1 x_1, \dots, w_d x_d$ do not depend on each other. They can be computed at the same time and then added.
- **Across one layer.** The neurons of one layer do not depend on each other. Each reads the same inputs through its own weights. The whole layer can be computed at once.

What has to wait: the next layer needs the outputs of this one. When the layers are fully connected, it needs all of them, so it cannot start until every neuron in this layer is done. Inside a neuron, the activation function needs the whole sum, bias included, so it waits too.

```figure
parallel
A timeline showing the three neurons of layer 1 computing at the same time, then a wait, then the two neurons of layer 2 computing at the same time.
```

In a computer, the weighted sums of a whole layer can be written as [one matrix product](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/), one row of weights per neuron, with the biases added afterwards. A graphics card (GPU) has thousands of small cores and can do very many of these products at the same time.

If you are a Java developer, a helpful comparison: a layer is like a fork-join. Each neuron is an independent task given to a thread pool. The next layer starts only after `CompletableFuture.allOf(...)` completes for the whole layer.

### How far the copy goes

The artificial neuron is much simpler than a brain cell:

| Brain cell | Artificial neuron |
|---|---|
| works by complex chemistry | works by a simple formula |
| analogue signals, which vary continuously | digital signals, numbers in a computer |
| learning changes the synapse strengths | learning changes the weights |
| many cells work at once | a layer is computed at once |
| learns from experience | learns by an algorithm |

Two more properties, one on each side. The brain is **fault tolerant**: it keeps working when some of its cells die. An artificial network is **deterministic**: the same weights and the same input give the same output every time, as long as no random step is switched on while it computes the answer. Some networks add one on purpose.

## Knowledge lives in the connections

The idea behind everything in this post has a name: **connectionism**.

- Intelligence comes from very many simple units joined together.
- Knowledge is stored in the weights of the connections.
- Learning changes those weights.
- The units work in parallel.

A **connectionist machine** is a system built on this idea. A neural network is one. Usually no single neuron holds a fact. What a network knows is spread across many weights.

Connections between neurons can run three ways: forward to a later neuron, back to an earlier one, or in a loop from a neuron to itself.

```figure
links
Three kinds of connection. Forward: an arrow from one neuron to the next. Back: a return arrow from the second neuron to the first. Self loop: an arrow that leaves a neuron and returns to it.
```

A [feedforward network](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/) uses only the first kind: values move only from input towards output. Networks with backward connections or loops can keep something of what they saw a moment before. These are [recurrent networks](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/).

This should not be confused with backpropagation, where slopes are sent backward during training, even in a feedforward network. The connections themselves still run forward.

## Symbols

| Symbol | How to say it, and what it means |
|---|---|
| $x_i$ | "x i": the value of input number $i$ |
| $w_i$ | "w i": the weight on input $i$ |
| $d$ | "d": the number of inputs |
| $z$ | "z": the weighted sum, with the bias once there is one |
| $b$ | "b": the bias |
| $\hat{y}$ | "y hat": the neuron's output, the prediction |
| $y$ | "y": the right answer. In the line $y = mx + c$, the height of the line |
| $m$, $c$ | "m", "c": slope and intercept of a straight line |
| $w_0$, $x_0$ | "w zero", "x zero": the bias written as a weight, and its input, always 1 |
| $\sum_{i=1}^{d}$ | "sum over i from 1 to d": add up the term for each $i$ |

## What to remember

- A brain cell receives signals through its dendrites, combines them in the cell body (soma), and sends its output along the axon. Synapses join it to the next cells.
- An artificial neuron has the same shape. Inputs arrive along connections, each with a weight. The node adds up the weighted inputs, and one number goes out.
- The weighted sum is $w_1 x_1 + \dots + w_d x_d$. A weight says how strongly the output responds to its input. A negative weight pulls the sum down as its input goes up.
- Without a bias, the neuron's line must pass through the origin. The bias $b$ is the intercept: it moves the line without turning it. Training can still choose $b = 0$.
- General form: the weighted sum plus $b$. The inputs are fixed by the data. The $d$ weights and one bias are the parameters, the only numbers training changes.
- The products inside a neuron, and the neurons of a layer, can be computed at the same time. The next layer waits for the whole layer to finish.
- Connectionism: knowledge lives in the connection weights, and learning changes them.

## Test yourself

1. A neuron has inputs $x = (1, 0, 4)$, weights $w = (3, 5, -0.5)$, and bias $b = 2$. What is the output? Which weight has no effect on this row, and why?

2. A neuron with one input should give $\hat{y} = 1$ at $x = 1$ and $\hat{y} = 3$ at $x = 2$. Find $w$ and $b$. Then show that without a bias, no single weight gives both.

3. One neuron predicts a house price from size, number of rooms and age. Name every number in its formula, say which are fixed by the data and which are learned, and count the parameters. How many parameters with 10 features?

4. For each part of an artificial neuron, name the part of a brain cell it takes the place of: connections the inputs arrive on, weights, node, output edge.

5. A layer of 4 neurons, each reading the same 3 inputs. How many multiplications for one row of data? Which can run at the same time? What has to wait?

6. Draw from memory a neuron with two inputs and a bias, the bias written as $w_0$ on an input $x_0$. Write its output as a sum. Mark which numbers are fixed and which are learned.

> **Answers.**
>
> 1. The products are $3 \times 1 = 3$, $5 \times 0 = 0$ and $(-0.5) \times 4 = -2$. Add them and the bias: $3 + 0 - 2 + 2 = 3$. The weight $w_2 = 5$ has no effect: its input is 0, so $5 \times 0 = 0$. For another row where $x_2$ is not 0, it would count.
>
> 2. The two conditions are $w + b = 1$ and $2w + b = 3$. Subtract the first from the second: $w = 2$. Then $b = 1 - 2 = -1$. So $\hat{y} = 2x - 1$. Check: $2 \times 1 - 1 = 1$, $2 \times 2 - 1 = 3$. Without a bias, $\hat{y} = wx$: the first point needs $w = 1$, the second needs $w = 1.5$. One weight cannot be both. The two points are not on one line through the origin.
>
> 3. $\hat{y} = w_1 x_1 + w_2 x_2 + w_3 x_3 + b$. Here $x_1$ is size, $x_2$ is rooms, $x_3$ is age: fixed by the data. $w_1, w_2, w_3, b$: learned. That is 4 parameters. With 10 features: 10 weights + 1 bias = 11.
>
> 4. Connections: dendrites. Weights: synapse strengths. Node: cell body. Output edge: axon.
>
> 5. $4 \times 3 = 12$ multiplications. All 12 can run at the same time, since none needs the result of another. Each neuron's sum (plus its bias) waits for its own three products. Its activation function waits for the sum. The next layer waits for all four outputs. (Multiplying the bias by 1 is not counted.)
>
> 6. Three input circles: $x_0 = 1$, $x_1$, $x_2$, each joined to one node by a connection carrying $w_0$, $w_1$, $w_2$. One output edge leads to $\hat{y}$. The output is $\hat{y} = w_0 x_0 + w_1 x_1 + w_2 x_2$, the same as $\sum_{i=0}^{2} w_i x_i$. The values $x_1$ and $x_2$ come from the data, and $x_0$ is always 1: all three are fixed. The weights $w_0$, $w_1$, $w_2$ are learned.

## Figures

```html figure=cell
<svg viewBox="0 0 300 176" role="img" aria-label="A brain cell drawn left to right. Branching dendrites on the left lead into a round cell body, the soma, with a nucleus. A long axon runs right from the cell body and splits into three ends, each with a small knob. The knobs sit just short of the dendrites of the next neuron, drawn faintly at the right edge; these junctions are the synapses. An arrow under the drawing points right: the signal flows from the dendrites through the cell body and along the axon.">
  <style>.cell-ink { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; } .cell-soma { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .cell-nuc { fill: var(--muted); } .cell-next { fill: none; stroke: var(--muted); stroke-opacity: 0.5; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; } .cell-knob { fill: var(--muted); }</style>
  <defs><marker id="cell-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="cell-ink" d="M74.7 66 L50 50 L28 36 M50 50 L36 56 M28 36 L14 36 M28 36 L24 22 M72 76 L44 78 L16 72 M44 78 L22 90 M74.7 86 L54 104 L34 112 M54 104 L46 116"/>
  <path class="cell-ink" d="M112 76 H222 M222 76 L238 62 M222 76 L242 76 M222 76 L238 90"/>
  <circle class="cell-knob" cx="240" cy="60" r="3"/>
  <circle class="cell-knob" cx="245" cy="76" r="3"/>
  <circle class="cell-knob" cx="240" cy="92" r="3"/>
  <path class="cell-next" d="M252 58 L272 50 L292 46 M253 76 L292 76 M252 94 L272 102 L292 106"/>
  <circle class="cell-soma" cx="92" cy="76" r="20"/>
  <circle class="cell-nuc" cx="92" cy="76" r="5"/>
  <text class="fig-text" x="36" y="136" text-anchor="middle">dendrites</text>
  <text class="fig-text" x="80" y="114">cell body (soma)</text>
  <text class="fig-text" x="167" y="68" text-anchor="middle">axon</text>
  <path class="fig-line" d="M244 112 L241 98"/>
  <text class="fig-text" x="246" y="126" text-anchor="middle">synapses</text>
  <text class="fig-note" x="292" y="36" text-anchor="end">next neuron</text>
  <path class="fig-line" d="M24 150 H272" marker-end="url(#cell-arrow)"/>
  <text class="fig-note" x="148" y="168" text-anchor="middle">signal flows</text>
</svg>
```

```html figure=reflex
<svg viewBox="0 0 300 92" role="img" aria-label="Three stages joined by arrows, left to right. The palm feels heat. The brain decides. The hand pulls away. Under each arrow: signal.">
  <defs><marker id="reflex-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="reflex-palm" x="8.5" y="16.5" width="80" height="44" rx="6"/>
  <rect class="fig-box fig-focus" id="reflex-brain" x="110.5" y="16.5" width="80" height="44" rx="6"/>
  <rect class="fig-box" id="reflex-hand" x="212.5" y="16.5" width="80" height="44" rx="6"/>
  <text class="fig-text" x="48.5" y="35" text-anchor="middle">palm</text>
  <text class="fig-note" x="48.5" y="50" text-anchor="middle">feels heat</text>
  <text class="fig-text" x="150.5" y="35" text-anchor="middle">brain</text>
  <text class="fig-note" x="150.5" y="50" text-anchor="middle">decides</text>
  <text class="fig-text" x="252.5" y="35" text-anchor="middle">hand</text>
  <text class="fig-note" x="252.5" y="50" text-anchor="middle">pulls away</text>
  <path class="fig-line" d="M89 38.5 H110" marker-end="url(#reflex-arrow)" data-to="reflex-brain"/>
  <path class="fig-line" d="M191 38.5 H212" marker-end="url(#reflex-arrow)" data-to="reflex-hand"/>
  <text class="fig-note" x="99.5" y="80" text-anchor="middle">signal</text>
  <text class="fig-note" x="201.5" y="80" text-anchor="middle">signal</text>
</svg>
```

```html figure=compare
<svg viewBox="0 0 300 256" role="img" aria-label="Two drawings, one above the other, with matching parts at the same left-to-right position. Top, a brain cell: dendrites on the left, the cell body in the middle, the axon to the right ending in small knobs. Bottom, an artificial neuron: inputs x1, x2 and xd on the left, joined by connections to one node in the middle, and an output edge to the right ending at y-hat. The connections sit under the dendrites, the node under the cell body, and the output under the axon.">
  <style>.compare-ink { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; } .compare-soma { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .compare-dot { fill: var(--muted); } .compare-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .compare-n { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .compare-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="12">brain cell</text>
  <path class="compare-ink" d="M116 50 L84 34 L52 26 L24 22 M84 34 L66 42 M114 58 L70 58 L24 56 M70 58 L46 70 M116 66 L84 82 L52 92 L24 96 M84 82 L62 76"/>
  <path class="compare-ink" d="M146 58 H236 M236 58 L252 46 M236 58 L256 58 M236 58 L252 70"/>
  <circle class="compare-dot" cx="254" cy="44" r="2.5"/>
  <circle class="compare-dot" cx="259" cy="58" r="2.5"/>
  <circle class="compare-dot" cx="254" cy="72" r="2.5"/>
  <circle class="compare-soma" cx="130" cy="58" r="16"/>
  <circle class="compare-dot" cx="130" cy="58" r="4"/>
  <text class="fig-note" x="60" y="116" text-anchor="middle">dendrites</text>
  <text class="fig-note" x="130" y="116" text-anchor="middle">cell body</text>
  <text class="fig-note" x="191" y="116" text-anchor="middle">axon</text>
  <text class="fig-note" x="8" y="140">artificial neuron</text>
  <path class="compare-wire" d="M33.6 158.7 L114.6 181.6 M34 180.6 L114 185.1 M33.5 216.9 L114.8 190.9"/>
  <path class="compare-wire" d="M146 186 H236"/>
  <circle class="compare-node" cx="24" cy="156" r="10"/>
  <circle class="compare-node" cx="24" cy="180" r="10"/>
  <circle class="compare-dot" cx="24" cy="196" r="1.5"/>
  <circle class="compare-dot" cx="24" cy="201" r="1.5"/>
  <circle class="compare-dot" cx="24" cy="206" r="1.5"/>
  <circle class="compare-node" cx="24" cy="220" r="10"/>
  <circle class="compare-n" cx="130" cy="186" r="16"/>
  <text class="fig-note" x="24" y="160" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="24" y="184" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="24" y="224" text-anchor="middle">x<tspan dy="3">d</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="244" y="190">ŷ</text>
  <text class="fig-text" x="70" y="248" text-anchor="middle">connections</text>
  <text class="fig-text" x="130" y="248" text-anchor="middle">node</text>
  <text class="fig-text" x="191" y="248" text-anchor="middle">output</text>
</svg>
```

```html figure=weights
<svg viewBox="0 0 300 224" role="img" aria-label="One neuron with three inputs. Input x1 is 2, x2 is 1 and x3 is 3. The connections carry the weights w1 = 0.5, w2 = -1 and w3 = 2. The neuron, highlighted, holds z. Underneath: 0.5 times 2 plus -1 times 1 plus 2 times 3 equals 6. An arrow under the drawing points forward.">
  <style>.weights-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .weights-n { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .weights-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; stroke-width: 1.5; }</style>
  <defs><marker id="weights-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="weights-wire" d="M60.8 45.6 L167.7 92 M62 100 L166 100 M60.8 154.4 L167.7 108 M206 100 L232 100"/>
  <circle class="weights-node" cx="48" cy="40" r="14"/>
  <circle class="weights-node" cx="48" cy="100" r="14"/>
  <circle class="weights-node" cx="48" cy="160" r="14"/>
  <circle class="weights-n" cx="186" cy="100" r="20"/>
  <text class="fig-note" x="48" y="44" text-anchor="middle">2</text>
  <text class="fig-note" x="48" y="104" text-anchor="middle">1</text>
  <text class="fig-note" x="48" y="164" text-anchor="middle">3</text>
  <text class="fig-text" x="186" y="104" text-anchor="middle">z</text>
  <text class="fig-note" x="28" y="44" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="28" y="104" text-anchor="end">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="28" y="164" text-anchor="end">x<tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="136" y="56" text-anchor="middle">w<tspan dy="3">1</tspan><tspan dy="-3"></tspan> = 0.5</text>
  <text class="fig-text" x="114" y="92" text-anchor="middle">w<tspan dy="3">2</tspan><tspan dy="-3"></tspan> = −1</text>
  <text class="fig-text" x="136" y="152" text-anchor="middle">w<tspan dy="3">3</tspan><tspan dy="-3"></tspan> = 2</text>
  <text class="fig-note" x="150" y="186" text-anchor="middle">0.5 × 2 + (−1) × 1 + 2 × 3 = 6</text>
  <path class="fig-line" d="M48 200 H252" marker-end="url(#weights-arrow)"/>
  <text class="fig-note" x="150" y="218" text-anchor="middle">forward</text>
</svg>
```

```html figure=fans
<svg viewBox="0 0 300 192" role="img" aria-label="Two plots side by side, each with x and y axes. Left, titled y = mx: five straight lines with different slopes, all passing through the origin, which is marked with a ring. Right, titled y = mx + c: five straight lines with different slopes that cross the y axis at different heights; one line is highlighted, and the point where it crosses the y axis is marked c.">
  <style>.fans-axis { fill: none; stroke: var(--muted); stroke-width: 1; } .fans-fan { fill: none; stroke: var(--muted); stroke-opacity: 0.6; stroke-width: 1.5; } .fans-hi { fill: none; stroke: var(--accent); stroke-width: 2; } .fans-ring { fill: var(--bg); stroke: var(--accent); stroke-width: 2; }</style>
  <text class="fig-text" x="76" y="16" text-anchor="middle">y = mx</text>
  <text class="fig-text" x="224" y="16" text-anchor="middle">y = mx + c</text>
  <path class="fans-axis" d="M12 126 H140 M44 30 V158 M160 126 H288 M192 30 V158"/>
  <path class="fans-fan" d="M12 110 L108 158 M12 135.6 L140 97.2 M12 158 L140 30 M31.2 158 L82.4 30"/>
  <path class="fans-hi" d="M12 145.2 L140 68.4"/>
  <path class="fans-fan" d="M160 39.6 L288 103.6 M176 158 L288 46 M160 113.2 L288 87.6 M163.2 158 L227.2 30"/>
  <path class="fans-hi" d="M160 94 L288 30"/>
  <circle class="fans-ring" cx="44" cy="126" r="4"/>
  <circle class="fans-ring" cx="192" cy="78" r="4"/>
  <text class="fig-note" x="140" y="140" text-anchor="end">x</text>
  <text class="fig-note" x="288" y="140" text-anchor="end">x</text>
  <text class="fig-note" x="38" y="40" text-anchor="end">y</text>
  <text class="fig-note" x="186" y="40" text-anchor="end">y</text>
  <path class="fig-line" d="M56 170 L46 131"/>
  <text class="fig-note" x="60" y="182">origin</text>
  <text class="fig-text" x="184" y="74" text-anchor="end">c</text>
</svg>
```

```html figure=general
<svg viewBox="0 0 300 212" role="img" aria-label="One neuron, highlighted, with four inputs drawn as circles: the constant 1, x1, x2 and, after dots, xd. Their connections, highlighted, carry the bias b and the weights w1, w2 and wd. An output edge leads to y-hat. Above the inputs: inputs, from the data. Above the connections: parameters, learned.">
  <style>.general-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .general-n { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .general-wire { fill: none; stroke: var(--accent); stroke-width: 1.5; } .general-out { fill: none; stroke: var(--muted); stroke-opacity: 0.7; stroke-width: 1.5; } .general-dot { fill: var(--muted); }</style>
  <text class="fig-text" x="44" y="16" text-anchor="middle">inputs</text>
  <text class="fig-note" x="44" y="30" text-anchor="middle">from data</text>
  <text class="fig-text" x="116" y="16" text-anchor="middle">parameters</text>
  <text class="fig-note" x="116" y="30" text-anchor="middle">learned</text>
  <path class="general-wire" d="M55 56.8 L177.7 110 M55.8 90.3 L176.4 114.1 M56 123.5 L176 118.8 M55 179.2 L177.7 126"/>
  <path class="general-out" d="M216 118 H242"/>
  <circle class="general-node" cx="44" cy="52" r="12"/>
  <circle class="general-node" cx="44" cy="88" r="12"/>
  <circle class="general-node" cx="44" cy="124" r="12"/>
  <circle class="general-dot" cx="44" cy="148" r="1.5"/>
  <circle class="general-dot" cx="44" cy="154" r="1.5"/>
  <circle class="general-dot" cx="44" cy="160" r="1.5"/>
  <circle class="general-node" cx="44" cy="184" r="12"/>
  <circle class="general-n" cx="196" cy="118" r="20"/>
  <text class="fig-note" x="44" y="56" text-anchor="middle">1</text>
  <text class="fig-note" x="44" y="92" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="44" y="128" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="44" y="188" text-anchor="middle">x<tspan dy="3">d</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="70" y="58">b</text>
  <text class="fig-text" x="70" y="87">w<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="70" y="116">w<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="70" y="188">w<tspan dy="3">d</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="248" y="122">ŷ</text>
</svg>
```

```html figure=parallel
<svg viewBox="0 0 300 184" role="img" aria-label="A timeline from left to right. In the first time slot, the three neurons of layer 1, highlighted, are stacked one above the other: they compute at the same time. A dashed vertical line follows, labelled wait for all. In the second time slot, the two neurons of layer 2 compute at the same time. An arrow under the drawing points right, labelled time.">
  <style>.parallel-on { fill: var(--accent); fill-opacity: 0.16; stroke: var(--accent); } .parallel-wait { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 5 3; }</style>
  <defs><marker id="parallel-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="72" y="20" text-anchor="middle">layer 1</text>
  <text class="fig-text" x="228" y="20" text-anchor="middle">layer 2</text>
  <rect class="parallel-on" x="20.5" y="32.5" width="104" height="24" rx="4"/>
  <rect class="parallel-on" x="20.5" y="64.5" width="104" height="24" rx="4"/>
  <rect class="parallel-on" x="20.5" y="96.5" width="104" height="24" rx="4"/>
  <text class="fig-text" x="72.5" y="48.5" text-anchor="middle">neuron 1</text>
  <text class="fig-text" x="72.5" y="80.5" text-anchor="middle">neuron 2</text>
  <text class="fig-text" x="72.5" y="112.5" text-anchor="middle">neuron 3</text>
  <path class="parallel-wait" d="M150 28 V124"/>
  <text class="fig-note" x="150" y="140" text-anchor="middle">wait for all</text>
  <rect class="fig-box" x="176.5" y="48.5" width="104" height="24" rx="4"/>
  <rect class="fig-box" x="176.5" y="80.5" width="104" height="24" rx="4"/>
  <text class="fig-note" x="228.5" y="64.5" text-anchor="middle">neuron 1</text>
  <text class="fig-note" x="228.5" y="96.5" text-anchor="middle">neuron 2</text>
  <path class="fig-line" d="M20 156 H280" marker-end="url(#parallel-arrow)"/>
  <text class="fig-note" x="150" y="176" text-anchor="middle">time</text>
</svg>
```

```html figure=links
<svg viewBox="0 0 300 112" role="img" aria-label="Three small drawings side by side. Forward: an arrow from one neuron to the next. Back: an arrow from one neuron to the next, and a curved arrow from the second back to the first. Self loop: one neuron with a curved arrow that leaves it and returns to it.">
  <style>.links-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .links-back { fill: none; stroke: var(--accent); stroke-width: 1.5; } .links-head { fill: var(--accent); }</style>
  <defs><marker id="links-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="links-arrow-hi" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="links-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="fig-line" d="M40 50 H68" marker-end="url(#links-arrow)"/>
  <circle class="links-node" cx="30" cy="50" r="10"/>
  <circle class="links-node" cx="78" cy="50" r="10"/>
  <path class="fig-line" d="M136 46 H164" marker-end="url(#links-arrow)"/>
  <path class="links-back" d="M171 59.5 Q150 86 129 59.5" marker-end="url(#links-arrow-hi)"/>
  <circle class="links-node" cx="126" cy="50" r="10"/>
  <circle class="links-node" cx="174" cy="50" r="10"/>
  <path class="links-back" d="M240 50 C228 14 264 14 252 50" marker-end="url(#links-arrow-hi)"/>
  <circle class="links-node" cx="246" cy="58" r="10"/>
  <text class="fig-text" x="54" y="100" text-anchor="middle">forward</text>
  <text class="fig-text" x="150" y="100" text-anchor="middle">back</text>
  <text class="fig-text" x="246" y="100" text-anchor="middle">self loop</text>
</svg>
```
