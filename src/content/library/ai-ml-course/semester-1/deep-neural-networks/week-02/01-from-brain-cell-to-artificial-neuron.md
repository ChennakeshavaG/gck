---
title: "[Draft] From a brain cell to an artificial neuron: weights and the bias"
date: 2026-11-01
description: "An artificial neuron is a small copy of a brain cell: it takes in many inputs, multiplies each by its own weight, adds a bias and passes one number on. The weights and the bias are the only numbers training can change, and the bias lets the neuron's line sit anywhere instead of being pinned to the origin."
---

A neural network is built from nodes, also called neurons, arranged in layers ([What deep learning is](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/)). One neuron is a small copy of a brain cell, so the brain cell is the place to start. The setting is supervised learning, as in week 1: the data gives the features $x$ and the right answer $y$, called the ground truth; the model computes a guess $\hat{y}$; a loss measures how far the guess is from $y$; and training changes the model's numbers to make the loss small ([How a model learns from its error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/)). In ordinary programming a person writes the rules, and the computer applies them to the input to produce the output. In machine learning the computer is given inputs together with their outputs, and it learns the mapping from one to the other ([Writing the rules, or learning them](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/#writing-the-rules-or-learning-them)). Deep learning uses the same ideas as the rest of machine learning and differs in its architecture: a network of many layers that finds the useful patterns in the features by itself, used when there are very many features and the data is complex ([Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/)).

People learn by association: they link things that occur together, such as a flame and the feeling of heat. That learning happens in the brain, in its cells and the connections between them.

## The biological neuron

```figure
cell
A brain cell. Signals come in through the dendrites, are combined in the cell body and leave along the axon, whose ends meet the next neuron at synapses.
```

The brain receives and processes signals with cells called neurons. Each neuron has four main parts:

- **Dendrites** are short branches that receive signals from other neurons.
- The **cell body**, or **soma**, combines the incoming signals.
- The **axon** is a long fibre that carries the neuron's output signal away.
- A **synapse** is the point where the end of one neuron's axon meets another neuron, so that the signal passes from one to the next. How strong a synapse is decides how much of the signal gets through.

A signal moves one way through a neuron: in at the dendrites, through the cell body, out along the axon.

Touching something hot shows neurons working together:

```figure
reflex
Touching something hot. Each arrow is a signal passed along a chain of neurons, the output of each one being the input of the next.
```

Neurons in the palm send a signal to the brain, the brain works out that the object is hot, and it sends a signal back that makes the hand pull away. The signal crosses many neurons on the way. Seen as blocks, each neuron takes an input, processes it and passes its output on, and the next block takes that output as its own input. Moving out of the way of a vehicle, and shutting your eyes when dust blows at you, are other quick responses of the same kind.

The brain is a very large network of such cells. A human brain has about 86 billion neurons, close to $10^{11}$ (some older sources give $10^{10}$), and each neuron is joined to ten thousand to a hundred thousand others, $10^4$ to $10^5$. Many neurons connect in to each neuron, and each neuron connects out to many.

## What a computing copy has to do

To copy this structure in a computer, the copy needs the four things a neuron does:

| Ability | In the brain | In a neural network |
| --- | --- | --- |
| Receive input | dendrites take in signals | inputs arrive along connections |
| Process it | the cell body combines the signals | the node computes one number from its inputs |
| Store what it learned | the strength of each synapse | a weight on each connection |
| Pass it on | the axon carries the output to other neurons | the output becomes an input of the next layer |

A model built from units that do these four things is called a **neural network**, because its structure is taken from the network of neurons in the brain. Its nodes work together: the network finds the useful patterns in a complex input and passes them from layer to layer, until the output is something the task can use, such as a price or a class.

## The artificial neuron

```figure
compare
The two drawn one above the other. The connections take the place of the dendrites, the node of the cell body and the output of the axon.
```

An **artificial neuron** is a processing element modelled on the brain cell. Each input $x_1, x_2, \dots, x_n$ is one feature of the data, so a neuron with $n$ inputs reads $n$ features. The inputs arrive along connections, which play the part of the dendrites. The node takes the place of the cell body: it combines what arrives into one number. The output edge plays the part of the axon and carries that number, written $\hat{y}$, on to wherever it is used. The simplest neuron of this kind is called the perceptron, and it is the subject of [the next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/).

Each connection holds a number called its weight, and the weights play the part of the synapse strengths. This is where the neuron keeps what it has learned: the knowledge of a network is stored in its connections, as numbers called parameters. A full neuron also has an activation function, a fixed function applied to the combined number before it is passed on, roughly as a brain cell fires only when the combined signal is strong enough ([XOR, the limit of one line, and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/)). Until then, the neuron passes its combined number on unchanged.

A network has one input per feature, which can mean a very large number of inputs, and as many hidden layers as the task needs. Hidden layers are the layers of neurons between the input and the output ([What deep learning is](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/)).

## Weights

Each input has its own weight: $x_1$ has the weight $w_1$, $x_2$ has $w_2$, and so on up to $x_n$ with $w_n$. The node multiplies each input by its weight and adds the results:

$$
z = w_1 x_1 + w_2 x_2 + \dots + w_n x_n
$$

Here $z$ is the **weighted sum**, the number the node computes; each $x_i$ is the value of feature $i$ for one row of data; and each $w_i$ is the weight of that feature. With no activation function yet, the neuron's output is this sum, $\hat{y} = z$. The same weighted sum is what a linear model computes in the Machine Learning subject ([Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/)).

Before reading the last line of the figure, work out $z$ for the inputs 2, 1 and 3 with the weights 0.5, $-1$ and 2.

```figure
weights
Three inputs, each multiplied by the weight on its connection. The node adds the products to give z; the last line shows the sum.
```

A weight says how much its feature counts. A large weight makes its feature move $z$ a lot, a weight near 0 makes the feature count for little, and a negative weight, like $w_2 = -1$ here, pulls $z$ down when its feature goes up.

The inputs are known: they come from the data, and for a given row each $x_i$ has a fixed value. The weights are not known, and finding good values for them is what training is for.

## The bias: a line that need not pass through the origin

The weighted sum has a weakness that two straight lines show. Before looking at the figure, decide which of $y = mx$ and $y = mx + c$ must pass through the origin, the point $(0, 0)$.

```figure
fans
Left: five lines of the form y = mx, with different slopes. Right: five lines of the form y = mx + c, with different slopes and different values of c. A ring marks the origin on the left, and c on the right.
```

For $y = mx$, putting $x = 0$ gives $y = 0$ whatever the slope $m$ is, so every such line passes through the origin. Changing $m$ only turns the line about that point. For $y = mx + c$, putting $x = 0$ gives $y = c$, so the line crosses the $y$ axis at height $c$. That number is the **intercept** ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)). The slope sets which way the line points, and the intercept moves the whole line up or down without turning it.

The demo below has three points that lie on one straight line. Drag the sliders for $m$ and $c$ until the error at the top reaches 0. It is the mean squared error, the average of the squared gaps between the points and the line ([How a model learns from its error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/)). Then tap "bias: on" to switch the intercept off, which pins $c$ at 0, and try again.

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

With the intercept on, $m = 0.5$ and $c = 2.5$ put the line through all three points and the error reaches 0. With it off, the best slope is about 1.6, the line still misses, and the error cannot go below about 0.90. The points do not lie on any line through the origin, so no slope can fix that: the slope can only turn the line, and the line needs to move up.

A neuron's weighted sum has the same problem as $y = mx$. If every input is 0, every product $w_i x_i$ is 0, so $z$ is 0 whatever the weights are. Changing the weights turns the neuron's line, or with more inputs its flat surface, about the origin, but never moves it off the origin. The fix is the same as for the line: add a number of its own. That number is the **bias**, written $b$:

$$
\hat{y} = w_1 x_1 + w_2 x_2 + \dots + w_n x_n + 1 \cdot b
$$

The bias is the intercept of the neuron's equation. It is drawn as a weight on one extra input whose value is always 1, which is why the formula writes $1 \cdot b$. The constant input is always 1 and never another value, so that the weight on it adds exactly $b$. With the bias, the line can sit at any height, and the output is not forced to 0 when the inputs are 0.

One suggested reason for the bias is that data may lean towards one direction, or count for more along one feature, and the bias evens that out. Each half of that has its own answer. How much each feature counts is the weights' job: a feature that matters more gets a larger weight, and training sets it. Data that sits away from the origin, shifted as a whole in one direction, is the bias's job: the bias moves the line by that shift, as $c = 2.5$ did in the demo.

A line through the origin is fine when the data really lies on one; the problem is being forced through the origin when it does not. If the best line does pass through the origin, training can set $b = 0$, just as $c = 0$ turns $y = mx + c$ back into $y = mx$. Without $b$, no choice of weights can move the line off the origin. So the form with a bias covers both cases, and training decides whether the bias is needed.

The bias affects every prediction, including those far from $x = 0$: it moves the whole line, so it changes $\hat{y}$ by the same amount for every input. In the demo, switching it off spoiled the fit at $x = 1$, 2 and 3.

## The general form

```figure
general
A neuron with its bias drawn as an input that is always 1. The inputs come from the data, apart from the constant 1; the weights and the bias, on the connections, are the parameters training sets.
```

With $n$ features, the neuron's output is

$$
\hat{y} = \sum_{i=1}^{n} w_i x_i + b
$$

where $n$ is the number of features, $x_i$ is the value of feature $i$, $w_i$ is its weight, and $b$ is the bias. The sum sign $\sum_{i=1}^{n}$ means "add up the term after it for $i = 1, 2, \dots, n$", so the formula is the long sum of the last section written short. The weights and the bias together are the neuron's **parameters**: $n + 1$ numbers for $n$ features. Since the inputs are fixed by the data, the parameters are the only numbers learning can change, and every method of training a network, from the simplest to the largest, is a way of choosing them.

Week 1 wrote the bias as one more weight, $w_0 = b$, on an input $x_0$ that is always 1 ([Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/)). The input marked 1 in the figure is that $x_0$. Both ways of writing it give the same number.

The next step is to say how the weights and the bias should be changed so that $\hat{y}$ comes close to $y$. [The perceptron: a neuron that draws a line](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/) starts there, by treating each setting of the parameters as one line drawn through the data.

## Many neurons at once

A brain cannot be working one step at a time. A neuron takes about a thousandth of a second (1 ms) to switch, and recognising a familiar face takes about a tenth of a second (0.1 s). So a chain of steps done one after another could hold only about a hundred steps, which is far too few for a task that size. The brain manages it because very many neurons work at the same time, which is called **parallel computation**.

An artificial network computes in parallel too:

```figure
parallel
The neurons of a layer do not depend on each other, so they all compute at once. The next layer starts only when every neuron of the layer before has finished.
```

Inside one neuron, the products $w_1 x_1, w_2 x_2, \dots, w_n x_n$ do not depend on each other, so they can all be computed at the same time and then added. The neurons of one layer do not depend on each other either: each reads the same inputs through its own weights. So a whole layer can be computed at once. What has to wait is the next layer, which needs every output of this layer before it can start. The same holds at the end of each neuron: the activation function can only be applied once the whole sum, bias included, is ready.

In a computer, the weighted sums of a whole layer are written as one matrix product, one row of weights per neuron ([Writing a system as a matrix, and the three row operations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/)), and a graphics card (GPU), which has thousands of small cores, computes the products all at once. In Java terms, a layer is a fork-join: each neuron is an independent task submitted to a thread pool, and the next layer starts only after `CompletableFuture.allOf(...)` completes for the whole layer.

An artificial neuron is a much simpler thing than a brain cell. The two compare like this:

| | Biological neuron | Artificial neuron |
| --- | --- | --- |
| How it works | complex chemical processes | a simple formula |
| Its signals | analogue: they vary continuously | digital: numbers in a computer |
| What learning changes | the strength of its synapses | its weights |
| Parallel work | many cells process in parallel | a layer can be computed in parallel |
| How it learns | from experience | by a learning algorithm |

Two more properties each belong to one side. A brain keeps working when some of its cells die, which is called being fault tolerant. An artificial network is deterministic: with the same weights, the same input always gives the same output.

## Knowledge lives in the connections

The idea behind all of this is called **connectionism**: intelligence comes from very many simple units joined together, the knowledge is stored in the weights of the connections, learning changes those weights, and the units work in parallel. A system built on this idea is a **connectionist machine**, and a neural network is one. No single neuron holds a fact; what the network knows is spread across all its weights.

Connections between neurons can run in three ways. In this figure an arrow shows the direction a value moves:

```figure
links
Three kinds of connection: forward to a later neuron, back to an earlier one, and a loop from a neuron to itself.
```

A feedforward network, where values move only from the input towards the output ([What deep learning is](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/)), uses only the first kind. Networks with backward connections or loops can remember what they saw a moment before, and they are the recurrent networks of [A tour of the networks this course covers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/).

## What to remember

- A brain cell receives signals through its dendrites, combines them in the cell body (soma) and sends its output along the axon; synapses join it to the next cells.
- An artificial neuron copies that shape: inputs arrive along connections, each with a weight, the node adds them up, and one number goes out.
- The weighted sum is $z = w_1 x_1 + \dots + w_n x_n$. A weight says how much its feature counts, and a negative weight pulls the sum down.
- Without a bias, the neuron's line must pass through the origin. The bias $b$ is the intercept: it moves the line without turning it. Training can still set $b = 0$, so the form with a bias covers both cases.
- The general form is $\hat{y} = \sum_{i=1}^{n} w_i x_i + b$. The inputs are fixed by the data; the $n$ weights and the bias are the parameters, the only numbers training changes.
- The products of a neuron, and the neurons of a layer, are computed in parallel. The next layer waits until the whole layer is done.
- Connectionism: knowledge is stored in the connection weights, and learning changes them.

## Test yourself

1. A neuron has the inputs $x = (1, 0, 4)$, the weights $w = (3, 5, -0.5)$ and the bias $b = 2$. Work out its output. Then say which weight has no effect on this row, and why.
2. A neuron with one input should give $\hat{y} = 1$ when $x = 1$, and $\hat{y} = 3$ when $x = 2$. Find its weight $w$ and bias $b$. Then show that without a bias no weight gives both outputs.
3. A model predicts a house price from its size, number of rooms and age with one neuron. Name every number in its formula, say which are fixed by the data and which are learned, and count the parameters. How many would it have with 10 features?
4. For each part of an artificial neuron, name the part of a brain cell it takes the place of: the connections the inputs arrive on, the weights, the node, the output edge.
5. A layer has 4 neurons, and each reads the same 3 inputs. How many multiplications does the layer do for one row of data, which of them can run at the same time, and what has to wait for them?
6. Draw from memory a neuron with two inputs and a bias, with the bias written as $w_0$ on an input $x_0$, as in week 1. Write its output as a sum, and mark which numbers are fixed and which are learned.

> **Answers.**
>
> 1. $z = 3 \times 1 + 5 \times 0 + (-0.5) \times 4 + 2 = 3 + 0 - 2 + 2 = 3$. The weight $w_2 = 5$ has no effect here, because its input is 0 and $5 \times 0 = 0$. For another row with a non-zero $x_2$ it would count.
> 2. The two conditions are $w + b = 1$ and $2w + b = 3$. Subtracting the first from the second gives $w = 2$, and then $b = -1$, so $\hat{y} = 2x - 1$. Without a bias, $\hat{y} = wx$: the first condition needs $w = 1$ and the second needs $w = 1.5$, and one weight cannot be both. The two points are not on a line through the origin.
> 3. $\hat{y} = w_1 x_1 + w_2 x_2 + w_3 x_3 + b$, with $x_1$ the size, $x_2$ the rooms and $x_3$ the age. The three $x_i$ are fixed by the data; $w_1$, $w_2$, $w_3$ and $b$ are learned, so it has 4 parameters. With 10 features it has 11: ten weights and one bias.
> 4. The connections take the place of the dendrites, the weights of the synapse strengths, the node of the cell body and the output edge of the axon.
> 5. $4 \times 3 = 12$ multiplications, and all 12 can run at the same time, because none needs the result of another. Each neuron's sum, plus its bias, waits for its own three products, its activation function waits for the sum, and the next layer waits for all four outputs.
> 6. Three input circles, $x_0 = 1$, $x_1$ and $x_2$, each joined to one node by a connection with its weight $w_0$, $w_1$, $w_2$, and one output edge to $\hat{y}$. The output is $\hat{y} = w_0 x_0 + w_1 x_1 + w_2 x_2 = \sum_{i=0}^{2} w_i x_i$. The inputs $x_1$ and $x_2$ come from the data and $x_0$ is always 1, so all three are fixed; $w_0$, $w_1$ and $w_2$ are learned.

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
<svg viewBox="0 0 300 256" role="img" aria-label="Two drawings, one above the other, with matching parts at the same left-to-right position. Top, a brain cell: dendrites on the left, the cell body in the middle, the axon to the right ending in small knobs. Bottom, an artificial neuron: inputs x1, x2 and xn on the left, joined by connections to one node in the middle, and an output edge to the right ending at y-hat. The connections sit under the dendrites, the node under the cell body, and the output under the axon.">
  <style>.compare-ink { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; } .compare-soma { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .compare-dot { fill: var(--muted); } .compare-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .compare-n { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .compare-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="12">brain cell</text>
  <path class="compare-ink" d="M116 50 L84 34 L52 26 L24 22 M84 34 L66 42 M114 58 L70 58 L24 56 M70 58 L46 70 M116 66 L84 82 L52 92 L24 96 M84 82 L62 76"/>
  <path class="compare-ink" d="M146 58 H236 M236 58 L252 46 M236 58 L256 58 M236 58 L252 70"/>
  <circle class="compare-dot" cx="254" cy="44" r="2.5"/>
  <circle class="compare-dot" cx="259" cy="58" r="2.5"/>
  <circle class="compare-dot" cx="254" cy="72" r="2.5"/>
  <circle class="compare-soma" cx="130" cy="58" r="16"/>
  <circle class="compare-dot" cx="130" cy="58" r="4"/>
  <text class="fig-note" x="64" y="116" text-anchor="middle">dendrites</text>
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
  <text class="fig-note" x="24" y="224" text-anchor="middle">x<tspan dy="3">n</tspan><tspan dy="-3"></tspan></text>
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
<svg viewBox="0 0 300 212" role="img" aria-label="One neuron, highlighted, with four inputs drawn as circles: the constant 1, x1, x2 and, after dots, xn. Their connections, highlighted, carry the bias b and the weights w1, w2 and wn. An output edge leads to y-hat. Above the inputs: inputs, from the data. Above the connections: parameters, learned.">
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
  <text class="fig-note" x="44" y="188" text-anchor="middle">x<tspan dy="3">n</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="70" y="58">b</text>
  <text class="fig-text" x="70" y="87">w<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="70" y="116">w<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="70" y="188">w<tspan dy="3">n</tspan><tspan dy="-3"></tspan></text>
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
