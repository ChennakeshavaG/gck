---
title: "[Draft] XOR, the limit of one line, and the activation function"
date: 2026-11-01
description: "A single perceptron can only separate classes that one straight line can split. No line can solve the XOR gate, adding layers of weighted sums does not help, and an activation function between the layers is what lets a network bend."
---

A perceptron computes a weighted sum $z = w_1x_1 + w_2x_2 + b$ and answers 1 when $z \ge 0$ and 0 otherwise, so the border between its two answers is the straight line $z = 0$ ([The perceptron: a neuron that draws a line](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/)). With the right weights it computes AND, OR, NAND, NOR and NOT, and it can learn those weights from the truth tables ([Logic gates, and how a perceptron learns its weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/)). The XOR gate is different: no straight line separates its two classes, and chaining more weighted sums together does not change that. A network gets past this limit by applying a function with a bend, the activation function, after each weighted sum.

## One line is enough when the data allows it

```figure
separable
Left, one straight line keeps the triangles on one side and the squares on the other, and so do the two dashed lines: when one line works, many do. Right, the two arcs hook into each other, and only a curve separates them.
```

For AND, OR, NAND, NOR and NOT, one perceptron is enough, because in each of them the rows with output 1 can be put on one side of a straight line and the rows with output 0 on the other. OR has one row with output 0, at $(0, 0)$, and three with output 1, so a line just past the corner $(0, 0)$ separates them, as one does for AND at the opposite corner.

Two sets of points in $n$ dimensions are **linearly separable** if a flat boundary of $n - 1$ dimensions, called a hyperplane, has all of one set on one side and all of the other set on the other side. With two features the hyperplane is a line, with three it is a plane, and with one feature, as in the NOT gate, it is a single point on the number line. A hyperplane is the set of points where $w^\top x + b = 0$, the weighted sum of a neuron set to zero ([Linear equations: lines, planes and hyperplanes](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/)); [Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/) named the idea with a ring of points that no line can split.

When one separating line exists, infinitely many do. The line can be shifted or turned a little and still keep each class on its own side, as the dashed lines in the left panel show. A trained perceptron ends on one of them, and which one depends on its starting weights.

The right panel is not linearly separable. Every straight line through it leaves some triangles and some squares on the same side, and only a curve can separate the two arcs. This decides whether the perceptron learning algorithm works: it stops after a finite number of updates when the data is linearly separable (the convergence theorem in [Logic gates, and how a perceptron learns its weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/)), and on any other data it never stops, because stopping means a whole pass with every row right, and that would be a separating line.

## XOR

XOR, short for "exclusive or", outputs 1 when its two inputs differ and 0 when they are the same. Before reading the table, work out its four outputs.

| $x_1$ | $x_2$ | $x_1$ XOR $x_2$ |
| --- | --- | --- |
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

As with the other gates, each row is a point at a corner of the unit square, and the rows with output 0 form the class $C_0$ and those with output 1 the class $C_1$. Now try to draw, on the four corners, one straight line with $(0, 0)$ and $(1, 1)$ on one side and $(0, 1)$ and $(1, 0)$ on the other.

```figure
xor
The squares (output 0) sit on one diagonal and the triangles (output 1) on the other. In the first three plots the tinted side of the line answers 1, and a corner drawn as an outline is on the wrong side. Lines 1 and 2 get 3 of the 4 corners right, line 3 gets 2, and no line gets all four. The last plot draws the two diagonals, which cross at the centre.
```

Line 1 cuts $(0, 0)$ off from the rest but leaves $(1, 1)$ with the triangles. Line 2 does the opposite. Line 3 splits the square into left and right, with one point of each class on each side. Turning and shifting a line only trades one wrong point for another. The demo in [The perceptron: a neuron that draws a line](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/) shows the same thing: choose XOR and move the three sliders, and at least one corner always stays an outline, the mark of a wrong answer.

So XOR is not linearly separable, and no single perceptron computes it. This is called the **XOR problem**. XOR and its opposite, XNOR (1 when the two inputs are equal), are the smallest logic gates a single perceptron cannot compute, with two inputs and four rows.

## Why no line can work

Trying lines only shows that those lines fail. A short argument shows that every line fails. The perceptron answers 1 when $z \ge 0$, so each row of the table puts one condition on $w_1$, $w_2$ and $b$:

| Row $(x_1, x_2)$ | $z$ | XOR | Condition |
| --- | --- | --- | --- |
| $(0, 0)$ | $b$ | 0 | $b < 0$ |
| $(0, 1)$ | $w_2 + b$ | 1 | $w_2 + b \ge 0$ |
| $(1, 0)$ | $w_1 + b$ | 1 | $w_1 + b \ge 0$ |
| $(1, 1)$ | $w_1 + w_2 + b$ | 0 | $w_1 + w_2 + b < 0$ |

Add the conditions of the two middle rows and work towards the last row's $z$:

$$
\begin{aligned}
w_1 + w_2 + 2b &\ge 0 && \text{rows } (0, 1) \text{ and } (1, 0) \text{ added} \\
w_1 + w_2 + b &\ge -b && \text{subtract } b \text{ from both sides} \\
w_1 + w_2 + b &> 0 && \text{since } b < 0 \text{, so } -b > 0
\end{aligned}
$$

The last line says that $z$ for the row $(1, 1)$ is above 0, so the perceptron answers 1 there, while XOR needs 0. No values of $w_1$, $w_2$ and $b$ meet all four conditions, so no line separates the classes.

The last plot of the figure gives the same answer by geometry. The points on one side of a line form a half-plane, and the straight segment between any two points of a half-plane stays inside it. The diagonal from $(0, 1)$ to $(1, 0)$ and the diagonal from $(0, 0)$ to $(1, 1)$ cross at the centre $(0.5, 0.5)$. A line with both triangles on one side has the whole first diagonal on that side, so the centre is on that side too. A line with both squares on the other side has the whole second diagonal there, so the centre is on the other side as well. The centre cannot be on both sides, so no such line exists.

The notebook run in [Logic gates, and how a perceptron learns its weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/) agrees: XOR used all 100 epochs (passes over the four rows) and ended with 1 row of 4 right. The best any line can do is 3 of 4, but the rule keeps correcting one wrong row after another and ends wherever the last correction left it. This limit of a single perceptron was set out in 1969 by Marvin Minsky and Seymour Papert in their book *Perceptrons*.

## Stacking linear layers does not help

The first idea is to add a hidden layer, a layer between the input and the output ([What deep learning is](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/)). Each layer is a function of the layer before: $h = g_1(x)$ and $\hat{y} = g_2(h)$, so $\hat{y} = g_2(g_1(x))$, where $g_1$ and $g_2$ each stand for a whole layer with its own weights. Take one input, one hidden node and one output, each computing only a weighted sum and a bias:

$$
h = w_1 x + b_1, \qquad \hat{y} = w_2 h + b_2
$$

Here $w_1$ and $b_1$ are the weight and bias of the hidden node, and $w_2$ and $b_2$ those of the output. Before reading on, put the first equation into the second and write $\hat{y}$ in terms of $x$ alone.

$$
\hat{y} = w_2 (w_1 x + b_1) + b_2 = (w_2 w_1)\, x + (w_2 b_1 + b_2)
$$

The result is a number times $x$ plus a number: one linear neuron, with weight $w_2 w_1$ and bias $w_2 b_1 + b_2$. The hidden layer added parameters and no new shapes.

```figure
stack
Two linear steps in a chain. Each is a straight line, and so is the whole: 6x − 1, whose slope is 2 times 3.
```

With numbers, $w_1 = 2$, $b_1 = 1$, $w_2 = 3$ and $b_2 = -4$ give $\hat{y} = 3(2x + 1) - 4 = 6x - 1$. At $x = 1$ the chain gives $h = 3$ and $\hat{y} = 5$, and $6 \times 1 - 1 = 5$ agrees. This is the same $6x - 1$ as question 3 of the test in [What deep learning is](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/).

The same holds for any number of inputs, nodes and layers. With several inputs and nodes, a layer computes $h = W_1x + b_1$, where $W_1$ is a matrix with one row of weights per node and $b_1$ a vector of biases. The next layer gives

$$
W_2(W_1x + b_1) + b_2 = (W_2W_1)x + (W_2b_1 + b_2)
$$

That is one matrix times $x$ plus one vector, which is again a single linear layer. However many linear layers are stacked, the network's decision boundary is one hyperplane, and it cannot solve XOR. [Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/) sketched this in its section "Why a neuron needs a bend".

HTML Canvas does the same with its transforms: a `scale` followed by a `translate` is stored as one transform matrix, and any number of them still make one.

## The activation function

The fix is to bend each neuron's weighted sum before passing it on:

$$
z = \sum_{i=1}^{n} w_i x_i + b, \qquad \hat{y} = f(z)
$$

Here $x_1$ to $x_n$ are the inputs, $w_1$ to $w_n$ their weights, $b$ the bias, $z$ the weighted sum and $f$ the activation function.

```figure
neuron
A neuron in two stages: the weighted sum z, then the activation function f, highlighted, whose result is the output ŷ.
```

The **activation function** is a fixed function applied to a neuron's weighted sum $z$, and its result is the neuron's output, the value the next layer reads. It is fixed in the sense that it is chosen when the network is designed: training changes the weights and biases and never $f$. The activation functions placed between layers must be **nonlinear**: their graph is not a straight line, or the layers collapse into one, as "Stacking linear layers does not help" showed. The property of not being linear is called **nonlinearity**, so such an activation function is said to add nonlinearity to the network. An output neuron that predicts a number uses the identity $f(z) = z$, a linear activation that passes $z$ on unchanged ([One neuron for regression: the model and its symbols](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/)).

The perceptron already has one: the step function, which gives 1 when $z \ge 0$ and 0 when $z < 0$. It was chosen because a logic gate must answer 0 or 1. So a perceptron is a neuron whose activation function is the step.

A bend inside one neuron does not yet solve XOR. Each of the functions below rises with $z$ or stays level, so reading one neuron's output as class 1 above some level is the same as reading $z$ above some value, and the boundary is still a straight line. The bend pays off when a further layer reads the bent outputs of several neurons, as the last section shows.

Which function to use depends on the range of output the problem needs: between 0 and 1 to read the output as a probability, between $-1$ and 1, or any value of 0 and above.

## Three common choices

```figure
curves
The four activation functions on the same axes. The step jumps from 0 to 1, the sigmoid makes the same jump smoothly, tanh makes it smoothly from −1 to 1, and ReLU is 0 for negative z and z itself above 0.
```

The **sigmoid** squeezes any number into the range 0 to 1:

$$
\sigma(z) = \frac{1}{1 + e^{-z}}
$$

Here $e \approx 2.718$ is the base of the natural logarithm. For a large positive $z$, $e^{-z}$ is close to 0 and $\sigma(z)$ is close to 1. For a large negative $z$, $e^{-z}$ is huge and $\sigma(z)$ is close to 0. At $z = 0$, $e^0 = 1$ and $\sigma(0) = 1/2$. For $z = 2$, $e^{-2} \approx 0.135$, so $\sigma(2) = 1 / 1.135 \approx 0.881$. The output lies between 0 and 1, as a probability does, so it can be read as one: 0.881 as an 88% chance that the answer is 1. The sigmoid is a smooth step, and unlike the step it has a slope everywhere, which gradient descent needs (why the step blocks it is in [Logic gates, and how a perceptron learns its weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/)). Week 4 of this subject covers it in full, for classification.

The **tanh** function, the hyperbolic tangent, has the same S shape over the range $-1$ to 1:

$$
\tanh z = \frac{e^{z} - e^{-z}}{e^{z} + e^{-z}}
$$

At $z = 0$ the top is $1 - 1 = 0$, so $\tanh 0 = 0$, and for $z = 1$ it is

$$
\tanh 1 = \frac{2.718 - 0.368}{2.718 + 0.368} = \frac{2.350}{3.086} \approx 0.762
$$

It is a sigmoid stretched to twice the height, moved down by 1 and squeezed sideways: $\tanh z = 2\sigma(2z) - 1$. Its outputs are centred on 0, negative for negative $z$ and positive for positive $z$.

**ReLU**, the rectified linear unit, turns every negative number into 0 and leaves the rest alone:

$$
\text{ReLU}(z) = \max(0, z)
$$

It is two straight pieces with a bend at 0, which is enough to be nonlinear. It has no upper limit, so it does not keep its outputs within a range the way the sigmoid and tanh do. It is cheap to compute and is the most common choice for the hidden layers of deep networks today.

| $z$ | step | sigmoid | tanh | ReLU |
| --- | --- | --- | --- | --- |
| $-2$ | 0 | 0.119 | $-0.964$ | 0 |
| 0 | 1 | 0.5 | 0 | 0 |
| 1 | 1 | 0.731 | 0.762 | 1 |
| 2 | 1 | 0.881 | 0.964 | 2 |

The demo puts a dot on all four curves at the same $z$. Drag the slider from $-4$ to 4 and watch where the outputs change fast and where they hardly change. Then find the $z$ at which the sigmoid passes 0.95, and see what tanh gives there.

```js canvas title="Move z through four activation functions" size=340x420 hide-code
// Four activation functions on the same axes, as in the figure above.
// The slider sets one value of z; a dot on each curve shows f(z), and
// the value is printed over each panel.
var ZMIN = -4, ZMAX = 4, STEP = 0.1;
var z = 1;                       // start at z = 1
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', CURVE = '#7895d8', OFF = '#4a4e5c', DOT = '#f2a65a';
//
// The four functions, with the range each one gives.
function sigmoid(v) { return 1 / (1 + Math.exp(-v)); }
var FUNCS = [
  { name: 'step',    f: function (v) { return v >= 0 ? 1 : 0; } },
  { name: 'sigmoid', f: sigmoid },
  { name: 'tanh',    f: function (v) { return Math.tanh(v); } },
  { name: 'ReLU',    f: function (v) { return Math.max(0, v); } },
];
//
// Layout, in canvas units: a 2 by 2 grid of plots, then the slider.
var PW = 128, PH = 96;                 // size of one plot
var COLS = [28, 192], ROWS = [70, 210]; // top left corner of each plot
var OMIN = -1.25, OMAX = 1.75;         // output range shown (ReLU runs off the top)
var TL = 40, TR = 300, TRACK = 362;    // slider track
//
function px(x0, v) { return x0 + (v - ZMIN) / (ZMAX - ZMIN) * PW; }
function py(y0, o) { return y0 + (OMAX - o) / (OMAX - OMIN) * PH; }
function fmt(v) { return (Math.round(v * 1000) / 1000).toFixed(3); }
//
function plot(k) {
  var fn = FUNCS[k], x0 = COLS[k % 2], y0 = ROWS[k < 2 ? 0 : 1], i, v;
  // Frame, the two axes, and dotted guides at 1 and -1.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.strokeRect(x0 + 0.5, y0 + 0.5, PW, PH);
  ctx.setLineDash([2, 3]);
  ctx.beginPath();
  ctx.moveTo(x0, py(y0, 1)); ctx.lineTo(x0 + PW, py(y0, 1));
  ctx.moveTo(x0, py(y0, -1)); ctx.lineTo(x0 + PW, py(y0, -1));
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = DIM;
  ctx.beginPath();
  ctx.moveTo(x0, py(y0, 0)); ctx.lineTo(x0 + PW, py(y0, 0));
  ctx.moveTo(px(x0, 0), y0); ctx.lineTo(px(x0, 0), y0 + PH);
  ctx.stroke();
  ctx.fillStyle = DIM;
  ctx.font = '12px monospace';
  ctx.textAlign = 'right';
  ctx.fillText('1', x0 - 4, py(y0, 1) + 4);
  ctx.fillText('-1', x0 - 4, py(y0, -1) + 4);
  // The curve, cut off where it leaves the top of the plot.
  ctx.save();
  ctx.beginPath(); ctx.rect(x0, y0, PW, PH); ctx.clip();
  ctx.strokeStyle = CURVE;
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (i = 0; i <= 160; i++) {
    v = ZMIN + i * (ZMAX - ZMIN) / 160;
    var X = px(x0, v), Y = py(y0, fn.f(v));
    // The step jumps at 0: start a new piece there, so no slope is drawn.
    if (i === 0 || (k === 0 && v >= 0 && v - (ZMAX - ZMIN) / 160 < 0)) ctx.moveTo(X, Y);
    else ctx.lineTo(X, Y);
  }
  ctx.stroke();
  // A thin line at the chosen z, and the dot at (z, f(z)).
  ctx.strokeStyle = DOT;
  ctx.globalAlpha = 0.5;
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(px(x0, z), y0); ctx.lineTo(px(x0, z), y0 + PH); ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.restore();
  var out = fn.f(z);
  if (out <= OMAX) {
    ctx.fillStyle = DOT;
    ctx.beginPath(); ctx.arc(px(x0, z), py(y0, out), 5, 0, Math.PI * 2); ctx.fill();
  }
  // Name and value over the plot.
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.font = '13px monospace';
  ctx.fillText(fn.name, x0, y0 - 24);
  ctx.fillStyle = DOT;
  ctx.fillText('= ' + fmt(out), x0, y0 - 8);
}
//
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = DOT;
  ctx.fillText('z = ' + z.toFixed(1), 16, 24);
  for (var k = 0; k < 4; k++) plot(k);
  // The slider: its knob has the colour of the dots it moves.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TRACK); ctx.lineTo(TR, TRACK); ctx.stroke();
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  var mid = TL + (TR - TL) / 2;
  ctx.beginPath(); ctx.moveTo(mid, TRACK - 6); ctx.lineTo(mid, TRACK + 6); ctx.stroke();
  ctx.fillStyle = DOT;
  ctx.beginPath(); ctx.arc(TL + (z - ZMIN) / (ZMAX - ZMIN) * (TR - TL), TRACK, 9, 0, Math.PI * 2); ctx.fill();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.fillText('-4', TL, TRACK + 28);
  ctx.fillText('0', mid, TRACK + 28);
  ctx.fillText('4', TR, TRACK + 28);
  ctx.fillText('z', mid, TRACK + 44);
}
//
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return {
    x: (p.clientX - rect.left) * (w / rect.width),
    y: (p.clientY - rect.top) * (h / rect.height),
  };
}
// The slider takes touches in a band 56 units tall around its track.
function onSlider(pos) { return pos.y > TRACK - 28 && pos.y < TRACK + 28; }
function setFrom(pos) {
  var v = ZMIN + (pos.x - TL) / (TR - TL) * (ZMAX - ZMIN);
  v = Math.round(v / STEP) * STEP;
  z = Math.max(ZMIN, Math.min(ZMAX, v));
  if (Math.abs(z) < 1e-9) z = 0;
}
//
var dragging = false, lastTouch = 0;
function press(e) {
  dragging = false; // a new touch never inherits an old drag
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (!onSlider(pos)) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  dragging = true;
  setFrom(pos);
  draw();
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setFrom(getPos(e));
  draw();
}
function release() { dragging = false; }
//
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

Beyond about $z = 3$ the sigmoid and tanh are almost flat ($\sigma(3) \approx 0.953$, $\tanh 3 \approx 0.995$), so a large change in $z$ moves their output very little. ReLU keeps rising at the same rate for every positive $z$.

## With a bend, the stack no longer collapses

Put a ReLU on the hidden node of the chain above, and keep the output as a plain weighted sum:

$$
h = \max(0,\, 2x + 1), \qquad \hat{y} = 3h - 4 = 3 \max(0,\, 2x + 1) - 4
$$

The result has two cases. When $2x + 1 < 0$, that is $x < -0.5$, the ReLU gives $h = 0$ and $\hat{y} = -4$, whatever $x$ is. When $x \ge -0.5$, $h = 2x + 1$ and $\hat{y} = 6x - 1$ as before. At $x = -1$ the network now gives $-4$, where the linear chain gave $-7$; at $x = 0$ and $x = 1$ both give $-1$ and 5.

```figure
bend
The same two layers without and with a ReLU between them. Without it the result is one straight line, 6x − 1. With it the result stays flat at −4 until x = −0.5 and then follows the line: it bends there. The dashed line is the straight line without the ReLU.
```

The result is flat and then rises with slope 6. A straight line has the same slope everywhere, so no single weight and bias give this shape, and the two layers no longer collapse into one neuron. One hidden ReLU node gives one bend, at the input where its $z$ crosses 0. A layer of several gives a bend for each, at different places, and the next layer adds them up with its own weights, so the output can follow a curve made of many straight pieces. With two inputs the same happens to the decision boundary: it can turn corners and curve around a class. [How hidden layers bend the boundary](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/) builds a network with two hidden neurons that splits XOR.

## What to remember

- Two classes are linearly separable when a hyperplane of $n - 1$ dimensions separates them: a line in 2D, a plane in 3D. Then infinitely many do, and a single perceptron, and its learning rule, works.
- XOR gives 1 when its inputs differ. Its classes sit on the two diagonals of the square, and no line separates them: the four conditions on $w_1$, $w_2$ and $b$ cannot all hold. A line gets at most 3 of 4 right.
- Linear layers in a chain are one linear layer: $w_2(w_1x + b_1) + b_2$ multiplies out to $(w_2w_1)x + (w_2b_1 + b_2)$.
- An activation function is a fixed function applied to the weighted sum, $\hat{y} = f(z)$, and between layers it must be nonlinear. The step gives 0 or 1, the sigmoid 0 to 1, tanh $-1$ to 1, and ReLU, $\max(0, z)$, 0 and above with no upper limit.
- A bend between layers makes the network nonlinear. A bend in a single neuron still leaves a straight boundary.

## Test yourself

1. Write the chain $h = -x + 2$, $\hat{y} = 4h + 1$ as one function of $x$. Then put a ReLU on the hidden node, $\hat{y} = 4\max(0, -x + 2) + 1$: where is the bend, and what is $\hat{y}$ at $x = 0$ and at $x = 3$?
2. Work out $\sigma(-1)$, $\tanh 0$, $\text{ReLU}(-0.5)$, $\text{ReLU}(1.5)$ and the step at $z = 0$.
3. Give a perceptron the OR weights $w_1 = w_2 = 1$, $b = -0.5$, and the XOR table. Which of the four conditions fails, for which row?
4. Say whether each is linearly separable: (a) the NOR gate with three inputs, which outputs 1 only when all three are 0; (b) on a number line, class A at 1 and 2 and class B at 4 and 5; (c) on a number line, class A at 1 and 5 and class B at 3; (d) the XOR table with a third input added, $x_3 = x_1$ AND $x_2$, so the four points are $(0, 0, 0)$, $(0, 1, 0)$, $(1, 0, 0)$ and $(1, 1, 1)$ with outputs 0, 1, 1, 0.
5. "A single neuron with a sigmoid in place of the step can compute XOR, because the sigmoid is nonlinear." Say what is wrong with this.
6. Draw from memory a neuron with its two stages, and mark $z$, $f$ and $\hat{y}$ on it. Then draw the four XOR corners and a line that gets three of them right.

> **Answers.**
>
> 1. $\hat{y} = 4(-x + 2) + 1 = -4x + 9$, a straight line. With the ReLU, $-x + 2 < 0$ when $x > 2$, so the bend is at $x = 2$: for $x \le 2$, $\hat{y} = -4x + 9$, and for $x > 2$, $\hat{y} = 1$. At $x = 0$, $\hat{y} = 9$. At $x = 3$, $h = 0$ and $\hat{y} = 1$, where the linear chain gives $-3$.
> 2. $\sigma(-1) = 1 / (1 + e)$, which is $1 / 3.718 \approx 0.269$. $\tanh 0 = 0$. $\text{ReLU}(-0.5) = 0$ and $\text{ReLU}(1.5) = 1.5$. The step gives 1 at $z = 0$, since it answers 1 when $z \ge 0$.
> 3. The rows give $z = -0.5, 0.5, 0.5, 1.5$ and outputs 0, 1, 1, 1. The first three rows are right. Row $(1, 1)$ needs $w_1 + w_2 + b < 0$, but $1 + 1 - 0.5 = 1.5$, so the fourth condition fails.
> 4. (a) Yes: $w_1 = w_2 = w_3 = -1$, $b = 0.5$ gives $z = 0.5$ for $(0, 0, 0)$ and $z \le -0.5$ for every row with a 1 in it. (b) Yes: the point 3 separates them. (c) No: one point splits the line into two sides, and class A has a member on each side of B. It is XOR on one axis. (d) Yes: $w_1 = w_2 = 1$, $w_3 = -2$, $b = -0.5$ gives $z = -0.5, 0.5, 0.5, -0.5$, so the outputs are 0, 1, 1, 0. The new input lifts the corner $(1, 1)$ away from the others, and a plane can then split the classes. A hidden neuron can compute an input like $x_3$, which is how a hidden layer gets past XOR.
> 5. The sigmoid rises with $z$, so $\sigma(z) \ge 0.5$ exactly when $z \ge 0$. Reading its output as class 1 above 0.5 gives the boundary $z = 0$, the same straight line as the step. The bend helps only when another layer combines the bent outputs of several neurons.
> 6. Inputs joined to a sum node that gives $z$, an arrow to a box $f$, and an arrow to $\hat{y}$. For XOR, a line just past one corner, such as $x_1 + x_2 = 0.5$, gets three right and leaves the opposite corner on the wrong side.

## Figures

```html figure=separable
<svg viewBox="0 0 300 192" role="img" aria-label="Two panels. Left, separable: six triangles in the top left and six squares in the bottom right, with one solid line between them and two dashed lines that also separate them. Right, not separable: triangles on an upper arc and squares on a lower arc, the two arcs hooked into each other; only a wavy solid curve, highlighted like the left line, passes between them.">
  <style>.separable-t, .separable-s { fill: var(--fg); } .separable-alt { stroke-dasharray: 4 3; } .separable-curve { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="fig-box" x="8.5" y="26.5" width="136" height="140" rx="4"/>
  <rect class="fig-box" x="156.5" y="26.5" width="136" height="140" rx="4"/>
  <path class="fig-line separable-alt" d="M18 166 L144 56"/>
  <path class="fig-line separable-alt" d="M8 160 L130 26"/>
  <path class="fig-line fig-focus" d="M14 162 L138 38"/>
  <path class="separable-t" d="M30 51 L35 60 L25 60 Z"/>
  <path class="separable-t" d="M52 43 L57 52 L47 52 Z"/>
  <path class="separable-t" d="M40 75 L45 84 L35 84 Z"/>
  <path class="separable-t" d="M66 61 L71 70 L61 70 Z"/>
  <path class="separable-t" d="M28 99 L33 108 L23 108 Z"/>
  <path class="separable-t" d="M56 87 L61 96 L51 96 Z"/>
  <rect class="separable-s" x="95.5" y="129.5" width="9" height="9"/>
  <rect class="separable-s" x="117.5" y="115.5" width="9" height="9"/>
  <rect class="separable-s" x="87.5" y="147.5" width="9" height="9"/>
  <rect class="separable-s" x="121.5" y="141.5" width="9" height="9"/>
  <rect class="separable-s" x="109.5" y="153.5" width="9" height="9"/>
  <rect class="separable-s" x="127.5" y="93.5" width="9" height="9"/>
  <path class="separable-curve" d="M156 123.8 L159.4 127.7 L162.8 129.6 L166.2 129.2 L169.6 126.7 L173 122.3 L176.4 116.1 L179.8 108.7 L183.2 100.6 L186.6 92.4 L190 84.6 L193.4 77.8 L196.8 72.5 L200.2 69.1 L203.6 67.7 L207 68.6 L210.4 71.5 L213.8 76.4 L217.2 82.9 L220.6 90.5 L224 98.7 L227.4 106.9 L230.8 114.5 L234.2 121 L237.6 125.9 L241 128.8 L244.4 129.7 L247.8 128.3 L251.2 124.9 L254.6 119.6 L258 112.8 L261.4 105 L264.8 96.8 L268.2 88.7 L271.6 81.3 L275 75.1 L278.4 70.7 L281.8 68.2 L285.2 67.8 L288.6 69.7 L292 73.6"/>
  <path class="separable-t" d="M244 109.2 L249 118.2 L239 118.2 Z"/>
  <path class="separable-t" d="M238.6 78.2 L243.6 87.2 L233.6 87.2 Z"/>
  <path class="separable-t" d="M224 55.5 L229 64.5 L219 64.5 Z"/>
  <path class="separable-t" d="M204 47.2 L209 56.2 L199 56.2 Z"/>
  <path class="separable-t" d="M184 55.5 L189 64.5 L179 64.5 Z"/>
  <path class="separable-t" d="M169.4 78.2 L174.4 87.2 L164.4 87.2 Z"/>
  <path class="separable-t" d="M164 109.2 L169 118.2 L159 118.2 Z"/>
  <rect class="separable-s" x="199.5" y="78.7" width="9" height="9"/>
  <rect class="separable-s" x="204.9" y="109.7" width="9" height="9"/>
  <rect class="separable-s" x="219.5" y="132.4" width="9" height="9"/>
  <rect class="separable-s" x="239.5" y="140.7" width="9" height="9"/>
  <rect class="separable-s" x="259.5" y="132.4" width="9" height="9"/>
  <rect class="separable-s" x="274.1" y="109.7" width="9" height="9"/>
  <rect class="separable-s" x="279.5" y="78.7" width="9" height="9"/>
  <text class="fig-text" x="76" y="16" text-anchor="middle">separable</text>
  <text class="fig-text" x="224" y="16" text-anchor="middle">not separable</text>
  <text class="fig-note" x="76" y="184" text-anchor="middle">many lines work</text>
  <text class="fig-note" x="224" y="184" text-anchor="middle">only a curve works</text>
</svg>
```

```html figure=xor
<svg viewBox="0 0 300 306" role="img" aria-label="Four small plots of the XOR corners, squares at (0, 0) and (1, 1) for output 0 and triangles at (0, 1) and (1, 0) for output 1. Each of the first three has one straight line with the side that answers 1 tinted; a corner on the wrong side is drawn as an accent outline, the rest filled. Line 1 cuts off (0, 0) and leaves (1, 1) on the triangle side: 3 of 4 right. Line 2 cuts off (1, 1) and leaves (0, 0) on the triangle side: 3 of 4 right. Line 3 is vertical, with one square and one triangle on each side: 2 of 4 right. The fourth plot draws the two diagonals, from (0, 0) to (1, 1) and from (0, 1) to (1, 0), crossing at the centre (0.5, 0.5).">
  <style>.xor-yes { fill: var(--accent); fill-opacity: 0.10; } .xor-mark { fill: var(--fg); } .xor-wrong { fill: none; stroke: var(--accent); stroke-width: 1.2; } .xor-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; } .xor-diag { fill: none; stroke: var(--muted); } .xor-centre { fill: var(--accent); }</style>
  <rect class="fig-box" x="8.5" y="8.5" width="135" height="120" rx="4"/>
  <path class="xor-yes" d="M8.5 8.5 L143.5 8.5 L143.5 128.5 L104.5 128.5 L8.5 32.5 Z"/>
  <path class="xor-cut" d="M104.5 128.5 L8.5 32.5"/>
  <rect class="xor-mark" x="39.0" y="95.0" width="10" height="10"/>
  <path class="xor-mark" d="M44.0 30.0 L50.0 41.0 L38.0 41.0 Z"/>
  <path class="xor-mark" d="M108.0 94.0 L114.0 105.0 L102.0 105.0 Z"/>
  <rect class="xor-wrong" x="103.0" y="31.0" width="10" height="10"/>
  <text class="fig-text" x="75.5" y="146" text-anchor="middle">line 1: 3 of 4</text>
  <rect class="fig-box" x="156.5" y="8.5" width="135" height="120" rx="4"/>
  <path class="xor-yes" d="M156.5 8.5 L196.5 8.5 L291.5 103.5 L291.5 128.5 L156.5 128.5 Z"/>
  <path class="xor-cut" d="M196.5 8.5 L291.5 103.5"/>
  <rect class="xor-wrong" x="187.0" y="95.0" width="10" height="10"/>
  <path class="xor-mark" d="M192.0 30.0 L198.0 41.0 L186.0 41.0 Z"/>
  <path class="xor-mark" d="M256.0 94.0 L262.0 105.0 L250.0 105.0 Z"/>
  <rect class="xor-mark" x="251.0" y="31.0" width="10" height="10"/>
  <text class="fig-text" x="223.5" y="146" text-anchor="middle">line 2: 3 of 4</text>
  <rect class="fig-box" x="8.5" y="160.5" width="135" height="120" rx="4"/>
  <path class="xor-yes" d="M76.0 160.5 L143.5 160.5 L143.5 280.5 L76.0 280.5 Z"/>
  <path class="xor-cut" d="M76.0 160.5 L76.0 280.5"/>
  <rect class="xor-mark" x="39.0" y="247.0" width="10" height="10"/>
  <path class="xor-wrong" d="M44.0 182.0 L50.0 193.0 L38.0 193.0 Z"/>
  <path class="xor-mark" d="M108.0 246.0 L114.0 257.0 L102.0 257.0 Z"/>
  <rect class="xor-wrong" x="103.0" y="183.0" width="10" height="10"/>
  <text class="fig-text" x="75.5" y="298" text-anchor="middle">line 3: 2 of 4</text>
  <rect class="fig-box" x="156.5" y="160.5" width="135" height="120" rx="4"/>
  <path class="xor-diag" d="M192.0 252.0 L256.0 188.0 M192.0 188.0 L256.0 252.0"/>
  <rect class="xor-mark" x="187.0" y="247.0" width="10" height="10"/>
  <path class="xor-mark" d="M192.0 182.0 L198.0 193.0 L186.0 193.0 Z"/>
  <path class="xor-mark" d="M256.0 246.0 L262.0 257.0 L250.0 257.0 Z"/>
  <rect class="xor-mark" x="251.0" y="183.0" width="10" height="10"/>
  <circle class="xor-centre" cx="224.0" cy="220.0" r="3.5"/>
  <text class="fig-note" x="192.0" y="270.0" text-anchor="middle">(0, 0)</text>
  <text class="fig-note" x="192.0" y="176.0" text-anchor="middle">(0, 1)</text>
  <text class="fig-note" x="256.0" y="270.0" text-anchor="middle">(1, 0)</text>
  <text class="fig-note" x="256.0" y="176.0" text-anchor="middle">(1, 1)</text>
  <text class="fig-note" x="223.5" y="298" text-anchor="middle">centre (0.5, 0.5)</text>
</svg>
```

```html figure=stack
<svg viewBox="0 0 300 200" role="img" aria-label="A chain of three nodes: x, then h, then y-hat. The connection into h has weight 2 and h adds a bias of 1; the connection into y-hat has weight 3 and y-hat adds a bias of -4. Under it, three small plots: h = 2x + 1 is a straight line, y-hat = 3h - 4 is a straight line, and y-hat as a function of x, 6x - 1, is a steeper straight line, highlighted.">
  <style>.stack-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .stack-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .stack-res { fill: none; stroke: var(--accent); stroke-width: 1.5; } .stack-ln { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="stack-wire" d="M52 36 H138 M162 36 H248"/>
  <circle class="stack-node" cx="40" cy="36" r="12"/>
  <text class="fig-text" x="40" y="40" text-anchor="middle">x</text>
  <circle class="stack-node" cx="150" cy="36" r="12"/>
  <text class="fig-text" x="150" y="40" text-anchor="middle">h</text>
  <circle class="stack-node" cx="260" cy="36" r="12"/>
  <text class="fig-text" x="260" y="40" text-anchor="middle">ŷ</text>
  <text class="fig-note" x="95" y="28" text-anchor="middle">w<tspan dy="3">1</tspan><tspan dy="-3"> = 2</tspan></text>
  <text class="fig-note" x="205" y="28" text-anchor="middle">w<tspan dy="3">2</tspan><tspan dy="-3"> = 3</tspan></text>
  <text class="fig-note" x="150" y="66" text-anchor="middle">b<tspan dy="3">1</tspan><tspan dy="-3"> = 1</tspan></text>
  <text class="fig-note" x="260" y="66" text-anchor="middle">b<tspan dy="3">2</tspan><tspan dy="-3"> = −4</tspan></text>
  <rect class="fig-box" x="12.5" y="96.5" width="84" height="68" rx="4"/>
  <path class="fig-line" d="M16 130 H92 M54 100 V160"/>
  <path class="stack-ln" d="M16 136 L92 118"/>
  <text class="fig-note" x="18" y="126">x</text>
  <text class="fig-note" x="54.0" y="184" text-anchor="middle">h = 2x + 1</text>
  <rect class="fig-box" x="108.5" y="96.5" width="84" height="68" rx="4"/>
  <path class="fig-line" d="M112 130 H188 M150 100 V160"/>
  <path class="stack-ln" d="M112 155.5 L188 128.5"/>
  <text class="fig-note" x="114" y="126">h</text>
  <text class="fig-note" x="150.0" y="184" text-anchor="middle">ŷ = 3h − 4</text>
  <rect class="fig-box" x="204.5" y="96.5" width="84" height="68" rx="4"/>
  <path class="fig-line" d="M208 130 H284 M246 100 V160"/>
  <path class="stack-res" d="M208 160 L284 106"/>
  <text class="fig-note" x="210" y="126">x</text>
  <text class="fig-text" x="246.0" y="184" text-anchor="middle">ŷ = 6x − 1</text>
</svg>
```

```html figure=neuron
<svg viewBox="0 0 300 160" role="img" aria-label="One neuron. Inputs 1, x1, x2 and so on to xn are joined to a sum node; their connections carry the bias b and the weights w1, w2 and wn. The sum node gives z, which flows into a box f, the activation function, highlighted, which gives y-hat.">
  <style>.neuron-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .neuron-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .neuron-f { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1.5; } .neuron-dot { fill: var(--muted); }</style>
  <defs><marker id="neuron-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="neuron-wire" d="M54 20 L136.2 67.9 M54 52 L134.5 72.1 M54 84 L134.1 77.3 M54 132 L136.2 84.1"/>
  <circle class="neuron-node" cx="46" cy="20" r="8"/>
  <text class="fig-note" x="32" y="24" text-anchor="end">1</text>
  <circle class="neuron-node" cx="46" cy="52" r="8"/>
  <text class="fig-note" x="32" y="56" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="neuron-node" cx="46" cy="84" r="8"/>
  <text class="fig-note" x="32" y="88" text-anchor="end">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="neuron-node" cx="46" cy="132" r="8"/>
  <text class="fig-note" x="32" y="136" text-anchor="end">x<tspan dy="3">n</tspan><tspan dy="-3"></tspan></text>
  <circle class="neuron-dot" cx="46" cy="102" r="1.5"/>
  <circle class="neuron-dot" cx="46" cy="108" r="1.5"/>
  <circle class="neuron-dot" cx="46" cy="114" r="1.5"/>
  <text class="fig-note" x="74" y="25" text-anchor="middle">b</text>
  <text class="fig-note" x="74" y="49" text-anchor="middle">w<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="74" y="94" text-anchor="middle">w<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="84" y="136" text-anchor="middle">w<tspan dy="3">n</tspan><tspan dy="-3"></tspan></text>
  <circle class="neuron-node" cx="150" cy="76" r="16"/>
  <text class="fig-text" x="150" y="80" text-anchor="middle">sum</text>
  <path class="fig-line" d="M166 76 H194" marker-end="url(#neuron-arrow)"/>
  <text class="fig-text" x="180.0" y="70" text-anchor="middle">z</text>
  <rect class="neuron-f" x="194.5" y="62.5" width="36" height="28" rx="4" id="neuron-fbox"/>
  <text class="fig-text" x="212.5" y="80" text-anchor="middle">f</text>
  <path class="fig-line" d="M231 76 H258" marker-end="url(#neuron-arrow)"/>
  <text class="fig-text" x="264" y="80">ŷ</text>
  <text class="fig-note" x="150" y="120" text-anchor="middle">weighted sum</text>
  <text class="fig-note" x="212.5" y="54" text-anchor="middle">activation</text>
</svg>
```

```html figure=curves
<svg viewBox="0 0 300 262" role="img" aria-label="Four small plots on the same axes, z from -4 to 4. Step: 0 for negative z, then a jump to 1 at z = 0. Sigmoid: an S-shaped curve rising smoothly from near 0 to near 1, passing 0.5 at z = 0. Tanh: the same S shape stretched from -1 to 1, passing 0 at z = 0. ReLU: 0 for negative z, then a straight line of slope 1 that keeps rising.">
  <style>.curves-c { fill: none; stroke: var(--accent); stroke-width: 2; } .curves-guide { fill: none; stroke: var(--muted); stroke-opacity: 0.6; stroke-dasharray: 2 3; } .curves-jump { fill: none; stroke: var(--muted); stroke-dasharray: 2 2; }</style>
  <rect class="fig-box" x="28.5" y="26.5" width="120" height="90" rx="3"/>
  <path class="curves-guide" d="M28 48.5 H148 M28 108.5 H148"/>
  <path class="fig-line" d="M28 78.5 H148 M88 26 V116"/>
  <path class="curves-c" d="M28 78.5 H88 M88 48.5 H148"/>
  <path class="curves-jump" d="M88 78.5 V48.5"/>
  <text class="fig-note" x="24" y="52.5" text-anchor="end">1</text>
  <text class="fig-note" x="24" y="112.5" text-anchor="end">−1</text>
  <text class="fig-text" x="28" y="18">step</text>
  <text class="fig-note" x="148" y="18" text-anchor="end">0 or 1</text>
  <rect class="fig-box" x="172.5" y="26.5" width="120" height="90" rx="3"/>
  <path class="curves-guide" d="M172 48.5 H292 M172 108.5 H292"/>
  <path class="fig-line" d="M172 78.5 H292 M232 26 V116"/>
  <path class="curves-c" d="M172 78 L173.5 77.9 L175 77.8 L176.5 77.8 L178 77.7 L179.5 77.6 L181 77.5 L182.5 77.4 L184 77.3 L185.5 77.2 L187 77.1 L188.5 76.9 L190 76.8 L191.5 76.6 L193 76.4 L194.5 76.2 L196 76 L197.5 75.8 L199 75.5 L200.5 75.2 L202 74.9 L203.5 74.6 L205 74.2 L206.5 73.9 L208 73.5 L209.5 73 L211 72.6 L212.5 72.1 L214 71.6 L215.5 71 L217 70.4 L218.5 69.8 L220 69.2 L221.5 68.5 L223 67.9 L224.5 67.2 L226 66.5 L227.5 65.7 L229 65 L230.5 64.2 L232 63.5 L233.5 62.8 L235 62 L236.5 61.3 L238 60.5 L239.5 59.8 L241 59.1 L242.5 58.5 L244 57.8 L245.5 57.2 L247 56.6 L248.5 56 L250 55.4 L251.5 54.9 L253 54.4 L254.5 54 L256 53.5 L257.5 53.1 L259 52.8 L260.5 52.4 L262 52.1 L263.5 51.8 L265 51.5 L266.5 51.2 L268 51 L269.5 50.8 L271 50.6 L272.5 50.4 L274 50.2 L275.5 50.1 L277 49.9 L278.5 49.8 L280 49.7 L281.5 49.6 L283 49.5 L284.5 49.4 L286 49.3 L287.5 49.2 L289 49.2 L290.5 49.1 L292 49"/>
  <text class="fig-note" x="168" y="52.5" text-anchor="end">1</text>
  <text class="fig-note" x="168" y="112.5" text-anchor="end">−1</text>
  <text class="fig-text" x="172" y="18">sigmoid</text>
  <text class="fig-note" x="292" y="18" text-anchor="end">0 to 1</text>
  <rect class="fig-box" x="28.5" y="156.5" width="120" height="90" rx="3"/>
  <path class="curves-guide" d="M28 178.5 H148 M28 238.5 H148"/>
  <path class="fig-line" d="M28 208.5 H148 M88 156 V246"/>
  <path class="curves-c" d="M28 238.5 L29.5 238.5 L31 238.5 L32.5 238.5 L34 238.5 L35.5 238.4 L37 238.4 L38.5 238.4 L40 238.4 L41.5 238.4 L43 238.4 L44.5 238.3 L46 238.3 L47.5 238.2 L49 238.2 L50.5 238.1 L52 238 L53.5 237.9 L55 237.8 L56.5 237.6 L58 237.4 L59.5 237.2 L61 236.9 L62.5 236.6 L64 236.2 L65.5 235.7 L67 235.1 L68.5 234.4 L70 233.5 L71.5 232.5 L73 231.3 L74.5 230 L76 228.4 L77.5 226.6 L79 224.6 L80.5 222.4 L82 219.9 L83.5 217.2 L85 214.4 L86.5 211.5 L88 208.5 L89.5 205.5 L91 202.6 L92.5 199.8 L94 197.1 L95.5 194.6 L97 192.4 L98.5 190.4 L100 188.6 L101.5 187 L103 185.7 L104.5 184.5 L106 183.5 L107.5 182.6 L109 181.9 L110.5 181.3 L112 180.8 L113.5 180.4 L115 180.1 L116.5 179.8 L118 179.6 L119.5 179.4 L121 179.2 L122.5 179.1 L124 179 L125.5 178.9 L127 178.8 L128.5 178.8 L130 178.7 L131.5 178.7 L133 178.6 L134.5 178.6 L136 178.6 L137.5 178.6 L139 178.6 L140.5 178.6 L142 178.5 L143.5 178.5 L145 178.5 L146.5 178.5 L148 178.5"/>
  <text class="fig-note" x="24" y="182.5" text-anchor="end">1</text>
  <text class="fig-note" x="24" y="242.5" text-anchor="end">−1</text>
  <text class="fig-text" x="28" y="148">tanh</text>
  <text class="fig-note" x="148" y="148" text-anchor="end">−1 to 1</text>
  <rect class="fig-box" x="172.5" y="156.5" width="120" height="90" rx="3"/>
  <path class="curves-guide" d="M172 178.5 H292 M172 238.5 H292"/>
  <path class="fig-line" d="M172 208.5 H292 M232 156 V246"/>
  <path class="curves-c" d="M172 208.5 L173.5 208.5 L175 208.5 L176.5 208.5 L178 208.5 L179.5 208.5 L181 208.5 L182.5 208.5 L184 208.5 L185.5 208.5 L187 208.5 L188.5 208.5 L190 208.5 L191.5 208.5 L193 208.5 L194.5 208.5 L196 208.5 L197.5 208.5 L199 208.5 L200.5 208.5 L202 208.5 L203.5 208.5 L205 208.5 L206.5 208.5 L208 208.5 L209.5 208.5 L211 208.5 L212.5 208.5 L214 208.5 L215.5 208.5 L217 208.5 L218.5 208.5 L220 208.5 L221.5 208.5 L223 208.5 L224.5 208.5 L226 208.5 L227.5 208.5 L229 208.5 L230.5 208.5 L232 208.5 L233.5 205.5 L235 202.5 L236.5 199.5 L238 196.5 L239.5 193.5 L241 190.5 L242.5 187.5 L244 184.5 L245.5 181.5 L247 178.5 L248.5 175.5 L250 172.5 L251.5 169.5 L253 166.5 L254.5 163.5 L256 160.5 L257.5 157.5 L258.2 156"/>
  <text class="fig-note" x="168" y="182.5" text-anchor="end">1</text>
  <text class="fig-note" x="168" y="242.5" text-anchor="end">−1</text>
  <text class="fig-text" x="172" y="148">ReLU</text>
  <text class="fig-note" x="292" y="148" text-anchor="end">0 and up</text>
</svg>
```

```html figure=bend
<svg viewBox="0 0 300 244" role="img" aria-label="Two plots of y-hat against x, on the same scale, x from -1.5 to 1.5. Top, no activation: the straight line y-hat = 6x - 1, from -10 up to 8. Bottom, with ReLU between the layers: y-hat stays flat at -4 until x = -0.5, highlighted as the bend, then rises with slope 6 along the same line as the top plot. The straight line of the top plot is drawn dashed and muted under the flat part for comparison.">
  <style>.bend-ln { fill: none; stroke: var(--fg); stroke-width: 1.5; } .bend-res { fill: none; stroke: var(--accent); stroke-width: 1.5; } .bend-ghost { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; } .bend-dot { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="14">no activation</text>
  <path class="fig-line" d="M24 59.3 H286 M24 22 V106"/>
  <text class="fig-note" x="288" y="53.3" text-anchor="end">x</text>
  <text class="fig-note" x="30" y="32">ŷ</text>
  <path class="bend-ln" d="M30 106 L280 22"/>
  <text class="fig-note" x="196" y="40" text-anchor="end">slope 6</text>
  <text class="fig-text" x="8" y="136">ReLU in between</text>
  <path class="fig-line" d="M24 181.3 H286 M24 144 V228"/>
  <text class="fig-note" x="288" y="175.3" text-anchor="end">x</text>
  <text class="fig-note" x="30" y="154">ŷ</text>
  <path class="bend-ghost" d="M30 228 L113.3 200"/>
  <path class="bend-res" d="M30 200 L113.3 200 L280 144"/>
  <circle class="bend-dot" cx="113.3" cy="200" r="3.5"/>
  <text class="fig-note" x="30" y="194">flat at −4</text>
  <text class="fig-note" x="196" y="158" text-anchor="end">slope 6</text>
  <text class="fig-text" x="121.3" y="214">bend at x = −0.5</text>
</svg>
```
