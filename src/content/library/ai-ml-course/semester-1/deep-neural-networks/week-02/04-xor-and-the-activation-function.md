---
title: "XOR, the limit of one line, and the activation function"
date: 2026-11-01
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "A single perceptron draws one straight line. XOR needs more. Stacking linear layers does not help, but a bend between the layers does."
---

The [perceptron](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/) computes a weighted sum $z = w_1 x_1 + w_2 x_2 + b$ and outputs 1 when $z \ge 0$, otherwise 0. The border between its two answers is the straight line $z = 0$: the [decision boundary](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/).

With the [right weights, one perceptron computes AND, OR, NAND, NOR and NOT](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/), and it can learn those weights from the truth tables.

XOR is a gate just as small: two inputs, four rows. No weights work. No straight line splits its two classes. This post is about why that is so, why the first fix you might try (more layers of weighted sums) changes nothing, and what does work: a function with a bend after each weighted sum, called the activation function.

## One line is enough when the data allows it

For AND, OR, NAND, NOR and NOT, the rows with output 1 all fit on one side of a straight line and the rows with output 0 on the other. That is why one perceptron is enough for each of them.

Take OR: only one row has output 0, the point (0, 0). The other three corners have output 1. A line just past (0, 0) splits them. AND is the same picture at the opposite corner: (1, 1) is the only output-1 row, and a line just past it separates the two classes.

When this is possible, the data is called **linearly separable**. Two sets of points in $d$ dimensions are linearly separable when a flat boundary of $d - 1$ dimensions has all of one set on one side and all of the other on the other side. That flat boundary is a [hyperplane](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/).

| Features $d$ | Hyperplane |
| --- | --- |
| 1 (as in NOT) | a point |
| 2 | a line |
| 3 | a plane |

Its equation is $\mathbf{w}^\top \mathbf{x} + b = 0$, where $\mathbf{w}^\top \mathbf{x}$ is the dot product $w_1 x_1 + \dots + w_d x_d$ and the weights are not all zero. That is exactly a neuron's weighted sum set to zero. The idea was [named earlier with a ring of points that no line can split](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/).

Once one separating line exists, infinitely many do. The points are a finite set, so there is some room: shift or turn the line a little and each class still stays on its own side. A trained perceptron ends on one of them. Which one depends on the starting weights, the order of the rows, and the learning rate when the start is not zero.

```figure
separable
Left: a separable dataset. The solid line splits the triangles from the squares, and so do the two dashed lines. Right: two interlocking arcs. Every straight line leaves some triangles and some squares on the same side, and only a curve can separate them.
```

Why it matters for learning: when the data is linearly separable, the [perceptron learning algorithm stops after a finite number of updates](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/) (the convergence theorem). When it is not, the algorithm never stops, because stopping needs a whole pass with every row correct, and that would be a separating line.

## XOR

**XOR**, short for "exclusive or", outputs 1 when the two inputs differ and 0 when they are the same. Before looking at the table, try to write the four outputs yourself: (0, 0), (0, 1), (1, 0), (1, 1).

| $x_1$ | $x_2$ | XOR |
| --- | --- | --- |
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

Each row is a corner of the unit square. Output 0 goes to class $C_0$, output 1 to class $C_1$. The zeros sit on one diagonal, (0, 0) and (1, 1). The ones sit on the other, (0, 1) and (1, 0).

Before looking at the figure below, try this: draw one straight line so that (0, 0) and (1, 1) are on one side and (0, 1) and (1, 0) are on the other. Can it be done?

It cannot. Every line you place leaves at least one corner on the wrong side.

```figure
xor
The XOR corners: squares are output 0, triangles are output 1. In the first three plots the tinted side of the line answers 1, and a corner drawn as an outline is on the wrong side. The fourth plot draws the two diagonals, crossing at the centre.
```

Line 1 cuts (0, 0) off from the rest, but (1, 1) stays with the triangles: wrong. Three of four right. Line 2 does the opposite, cutting (1, 1) off, but now (0, 0) is on the triangle side. Still three of four. Line 3 runs upright through the middle, left half and right half: one point of each class lands on each side. Two of four.

Turning or shifting the line swaps one wrong corner for another. You can test this with the [slider demo in the perceptron post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/): choose XOR and drag all three sliders. At least one corner always stays outlined, meaning wrong.

XOR is not linearly separable. No single perceptron computes it. This is the **XOR problem**. The best any line can do is three of four.

Out of the 16 possible logic gates with two inputs, a single perceptron computes 14. The two it cannot are XOR and its opposite **XNOR** (1 when the inputs are equal). Every gate with one input can be computed. So XOR and XNOR are the smallest logic gates out of reach.

## Why no line can work

Trying lines shows only that those particular lines fail. Two short proofs cover every possible line.

### By the four conditions

The perceptron says 1 when $z \ge 0$. Each row of the truth table puts one condition on $w_1$, $w_2$, and $b$, the same method used [for AND and OR](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/).

| Row, output | $z$, and what XOR needs |
| --- | --- |
| (0, 0), 0 | $b < 0$ |
| (0, 1), 1 | $w_2 + b \ge 0$ |
| (1, 0), 1 | $w_1 + b \ge 0$ |
| (1, 1), 0 | $w_1 + w_2 + b < 0$ |

The left side of each condition is that row's $z$.

Add the two middle conditions (the ones that need $z \ge 0$) and work towards the expression in the last row:

$$
\begin{aligned}
w_1 + w_2 + 2b &\ge 0 \\
w_1 + w_2 + b &\ge -b \\
w_1 + w_2 + b &> 0
\end{aligned}
$$

Line 1 adds the left sides and right sides of rows (0, 1) and (1, 0). Line 2 subtracts $b$ from both sides, isolating the last row's $z$ on the left. Line 3 uses the first row's condition, $b < 0$, which means $-b > 0$, so the right side is strictly positive.

The result says that $w_1 + w_2 + b$, the $z$ of row (1, 1), is above zero. The perceptron would output 1. But XOR needs 0 for that row. That is a contradiction: no $w_1$, $w_2$, $b$ satisfy all four conditions at once. No line separates the two classes.

### By geometry

Look at the fourth plot in the XOR figure. One side of a line is a half-plane, and the straight segment between any two points in the same half-plane stays inside it.

The diagonal from (0, 1) to (1, 0) and the diagonal from (0, 0) to (1, 1) cross at the centre, (0.5, 0.5). If both triangles are on one side, the whole first diagonal is on that side, including the centre. If both squares are on the other side, the whole second diagonal is there, including the centre. The centre cannot be on both sides at once. No such line exists.

### The experiment agrees

The [learning program from the previous post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/) ran XOR for all 100 epochs (passes over the four rows) and ended with only 1 row of 4 right. That is below the best possible 3 of 4: the learning rule corrects one wrong row after another and stops wherever the last correction left it. It does not search for the best line.

The limit of a single perceptron was set out in 1969 by Marvin Minsky and Seymour Papert in the book *Perceptrons*.

## Stacking linear layers does not help

A natural first idea is to add a [hidden layer between input and output](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/). Each layer is a function of the layer before: $h = g_1(x)$, $\hat{y} = g_2(h)$, so $\hat{y} = g_2(g_1(x))$. Here $g_1$ and $g_2$ are each one whole layer, with their own weights.

Take the smallest case: one input, one hidden node, one output. Each is only a weighted sum plus bias:

$$
\begin{aligned}
h &= w_1 x + b_1 \\
\hat{y} &= w_2 h + b_2
\end{aligned}
$$

A note on the subscripts: the index now means the layer. $w_1, b_1$ belong to the hidden node, $w_2, b_2$ to the output node. Earlier, $w_1$ and $w_2$ were the weights of two inputs to the same neuron.

Before reading on, try substituting the first equation into the second and writing $\hat{y}$ in terms of $x$ alone.

$$
\begin{aligned}
\hat{y} &= w_2 (w_1 x + b_1) + b_2 \\
&= (w_2 w_1)\, x
  + (w_2 b_1 + b_2)
\end{aligned}
$$

A number times $x$ plus a number. That is one linear neuron with weight $w_2 w_1$ and bias $w_2 b_1 + b_2$. The hidden layer added parameters but no new shapes.

A concrete example: set $w_1 = 2$, $b_1 = 1$, $w_2 = 3$, $b_2 = -4$. Then $\hat{y} = 3(2x + 1) - 4 = 6x - 1$. Check with $x = 1$: through the chain, $h = 2(1) + 1 = 3$, then $\hat{y} = 3(3) - 4 = 5$. In one step, $6(1) - 1 = 5$. This is the same $6x - 1$ from the [test in an earlier post](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/).

```figure
stack
The chain from x through h to y-hat, with the weights and biases shown. Below, three plots: h against x, y-hat against h, and y-hat against x. All three are straight lines.
```

All three plots are straight lines. The slope of the whole chain, 6, is $3 \times 2$, the product of the two individual slopes.

The same collapse happens with any number of inputs, nodes, and layers. A layer with a weight matrix and a bias vector looks like $\mathbf{h} = W_1 \mathbf{x} + \mathbf{b}_1$. The matrix $W_1$ has one row of weights per node, and the vector $\mathbf{b}_1$ has one bias per node. Put this into the next layer:

$$
\begin{aligned}
&W_2 (W_1 \mathbf{x} + \mathbf{b}_1)
  + \mathbf{b}_2 \\
&= (W_2 W_1)\, \mathbf{x}
  + (W_2 \mathbf{b}_1 + \mathbf{b}_2)
\end{aligned}
$$

One matrix times $\mathbf{x}$ plus one vector: a single linear layer. A third layer would do the same step once more and still collapse.

So any number of linear layers followed by one threshold at the output give a decision boundary that is a single hyperplane (as long as the weights do not all multiply out to zero). It cannot solve XOR.

A question worth asking: does making the network deeper, by itself, bring in nonlinearity? No.

This was [touched on briefly before, under "Why a neuron needs a bend"](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/). A comparison for a programmer: HTML Canvas transforms. A `scale` followed by a `translate` is stored as one matrix. Any number of such transforms are still one.

A note on terminology: strictly, in mathematics "linear" means no added constant, and a weighted sum plus bias is called "affine". In this field both are called linear.

## The activation function

The fix is to bend each neuron's weighted sum before passing it on.

$$
\begin{aligned}
z &= \sum_{i=1}^{d} w_i x_i + b \\
\hat{y} &= f(z)
\end{aligned}
$$

Here $d$ is the number of inputs, $x_i$ the inputs, $w_i$ their weights, $b$ the bias, $z$ the weighted sum, and $f$ the activation function.

```figure
neuron
One neuron in two stages: inputs joined to a weighted sum giving z, then the activation function f giving y-hat.
```

The **activation function** is a fixed function applied to a neuron's weighted sum $z$. Its result is the neuron's output, what the next layer reads. "Fixed" means it is chosen when the network is designed. Training changes weights and biases, not $f$.

Between layers, the activation function must be **nonlinear**: its graph is not one straight line. Otherwise the layers collapse into one, as shown above. **Nonlinearity** is the property of not being linear. Such an $f$ "adds nonlinearity" to the network.

There is one exception at the output: when a neuron predicts a number (regression), it often uses the **identity**, $f(z) = z$, which passes $z$ on unchanged. That is linear, and it does no harm there because the bend is needed between layers, not at the final output. More on this in a [later post on regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/).

The perceptron already has an activation function: the step, which outputs 1 when $z \ge 0$ and 0 when $z < 0$. That was chosen because a logic gate answers 0 or 1. A perceptron is a neuron whose activation function is the step.

One bent neuron alone does not solve XOR. The step, sigmoid, tanh, and ReLU all rise with $z$ or stay level, never falling. So "output above some level" is the same as "$z$ above some value", and the boundary is still a straight line. This is true for any activation function that never falls as $z$ grows. (A function that falls and rises, such as $\lvert z \rvert$, can do more: set $z = x_1 - x_2$, then output 1 when $\lvert z \rvert \ge 0.5$, giving 0, 1, 1, 0 for XOR. But that is not one of the usual choices.)

The bend pays off when a further layer reads the bent outputs of several neurons. Which $f$ to use at the output depends on the range the problem needs: 0 to 1 to read it as a probability, $-1$ to 1, 0 and above, or any number (identity).

## Three common choices

```figure
curves
Four small plots on the same axes, z from -4 to 4. Step: a jump. Sigmoid: a smooth S from near 0 to near 1. Tanh: an S from -1 to 1. ReLU: flat at 0 for negative z, then a straight line of slope 1.
```

### Sigmoid

$$
\sigma(z) = \frac{1}{1 + e^{-z}}
$$

The sigmoid takes any number in and gives a number between 0 and 1 out, never exactly 0 or 1. Here $e \approx 2.718$ is the base of the natural logarithm.

When $z$ is large and positive, $e^{-z}$ is close to 0, so $\sigma(z)$ is close to 1. When $z$ is large and negative, $e^{-z}$ is huge, so $\sigma(z)$ is close to 0.

At $z = 0$: $e^0 = 1$, so $\sigma(0) = 1/2$.

At $z = 2$: $e^{-2} \approx 0.135$, so $\sigma(2) \approx 1/1.135 \approx 0.881$.

Because the output is between 0 and 1, it can be read as a probability: 0.881 means an 88% chance that the answer is 1. How good that reading is depends on training.

The sigmoid is a smooth version of the step. Its slope is above zero everywhere, so gradient descent can use it. The step's slope is zero everywhere it exists, and it is missing entirely at the jump, which is [why the step blocks gradient descent](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/). The sigmoid is covered [in full later](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/).

### Tanh

**Tanh**, the hyperbolic tangent, has the same S shape but its range is $-1$ to 1, with neither end ever reached.

$$
\tanh z
  = \frac{e^{z} - e^{-z}}{e^{z} + e^{-z}}
$$

At $z = 0$: the numerator is $1 - 1 = 0$, so $\tanh 0 = 0$.

At $z = 1$:

$$
\begin{aligned}
\tanh 1
  &= \frac{2.718 - 0.368}
          {2.718 + 0.368} \\
  &= \frac{2.350}{3.086}
   \approx 0.762
\end{aligned}
$$

Tanh is a sigmoid stretched to twice the height, moved down by 1, and squeezed sideways to half the width: $\tanh z = 2\sigma(2z) - 1$. You can check with $z = 1$: $2 \times 0.881 - 1 = 0.762$, matching the calculation above.

Its outputs are centred on zero: negative for negative $z$, positive for positive $z$.

### ReLU

**ReLU**, the rectified linear unit, turns negative numbers into 0 and leaves the rest unchanged.

$$
\text{ReLU}(z) = \max(0, z)
$$

Two straight pieces, one bend at zero. That is enough to be nonlinear.

Its slope is 0 where $z < 0$ and 1 where $z > 0$. At $z = 0$ exactly there is a corner and no well-defined slope; programs use 0 there. Unlike sigmoid and tanh, ReLU has no upper limit: it does not keep its output in a fixed range.

ReLU is cheap to compute and a very common choice for hidden layers of deep networks. How to choose between these activation functions is covered in a [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/).

### Values side by side

The two made of straight pieces:

| $z$ | step | ReLU |
| --- | --- | --- |
| $-2$ | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 1 | 1 |
| 2 | 1 | 2 |

The two smooth ones:

| $z$ | sigmoid | tanh |
| --- | --- | --- |
| $-2$ | 0.119 | $-0.964$ |
| 0 | 0.5 | 0 |
| 1 | 0.731 | 0.762 |
| 2 | 0.881 | 0.964 |

### Try the four curves

The demo below draws all four activation functions with a single slider for $z$, running from $-4$ to 4. A dot moves along each curve and prints the value above each plot.

Try dragging from $-4$ to 4. Where do the outputs change fast, and where do they hardly change at all? Then: find the first $z$ (in steps of 0.1) where the sigmoid passes 0.95. What does tanh give at that same $z$?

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

The sigmoid reaches 0.948 at $z = 2.9$ and 0.953 at $z = 3.0$. Tanh at $z = 3$ is already 0.995. Beyond about $z = 3$, and below about $-3$, the sigmoid and tanh are almost flat: a large change in $z$ moves the output very little. ReLU, by contrast, keeps rising at the same rate for every positive $z$.

## With a bend, the stack no longer collapses

Take the same chain as before, but this time put a ReLU on the hidden node. The output is still a plain weighted sum with no activation:

$$
\begin{aligned}
h &= \max(0,\, 2x + 1) \\
\hat{y} &= 3h - 4
\end{aligned}
$$

There are two cases. When $2x + 1 < 0$, which means $x < -0.5$, the ReLU clamps $h$ to 0, so $\hat{y} = 3(0) - 4 = -4$ regardless of $x$. When $x \ge -0.5$, the ReLU passes $h$ through unchanged, so $h = 2x + 1$ and $\hat{y} = 3(2x + 1) - 4 = 6x - 1$, the same line as before.

| $x$ | Without ReLU | With ReLU |
| --- | --- | --- |
| $-1$ | $-7$ | $-4$ |
| $-0.5$ | $-4$ | $-4$ |
| 0 | $-1$ | $-1$ |
| 1 | 5 | 5 |

```figure
bend
Top: without activation, the straight line 6x minus 1. Bottom: with ReLU between the layers, flat at minus 4 until x equals minus 0.5, then slope 6. The dashed line shows the original straight line for comparison.
```

A straight line has the same slope everywhere. This function has slope 0, then slope 6. No single weight and bias produce that shape. The two layers no longer collapse into one neuron.

One hidden ReLU node gives one bend, located at the input where the node's $z$ crosses zero (as long as neither the node's own weight nor its outgoing weight is zero). Several hidden nodes give a bend each, in different places when their weights and biases differ. The next layer adds the bent outputs with its own weights. The result is many straight pieces joined together, which can follow a curve.

With two inputs the same thing happens for the decision boundary: it can turn corners and go around a class. The [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/) builds a network with two hidden neurons that splits XOR.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $z$ | "z", a neuron's weighted sum (bias included) |
| $d$ | "d", the number of inputs |
| $\mathbf{w}^\top \mathbf{x}$ | "w transpose x", the dot product of the weights with the inputs |
| $f$ | "f", the activation function |
| $\hat{y}$ | "y hat", the output |
| $h$ | "h", the value of a hidden node |
| $w_1, b_1$ and $w_2, b_2$ | in a chain: weight and bias of the first layer, and of the second |
| $W_1$, $\mathbf{b}_1$ | "capital W one", "b one", the weight matrix and biases of a whole layer |
| $\sigma(z)$ | "sigma of z", the sigmoid |
| $\tanh z$ | "tanch z" or "tan h z", the hyperbolic tangent |
| $e$ | "e", the number 2.718..., base of the natural logarithm |
| $\max(0, z)$ | "max of zero and z", the larger of the two |

## What to remember

- **Linearly separable** means a hyperplane of $d - 1$ dimensions splits the two classes: a line in 2D, a plane in 3D. When it exists, infinitely many do, a single perceptron is enough, and its learning rule finds one.
- **XOR** outputs 1 when the inputs differ. Its classes sit on the two diagonals of the unit square. The four conditions on $w_1$, $w_2$, $b$ cannot all hold. The best a line can do is 3 of 4.
- **Linear layers in a chain collapse** into one linear layer: $w_2(w_1 x + b_1) + b_2$ multiplies out to $(w_2 w_1)x + (w_2 b_1 + b_2)$.
- The **activation function** is a fixed function on the weighted sum: $\hat{y} = f(z)$. It must be nonlinear between layers.
- **Ranges**: step gives 0 or 1. Sigmoid gives 0 to 1. Tanh gives $-1$ to 1. ReLU, $\max(0, z)$, gives 0 and above with no upper limit.
- A bend in one single neuron (step, sigmoid, tanh, ReLU) still leaves the boundary straight. A bend between layers, so that a further layer combines several bent outputs, is what stops the collapse.

## Test yourself

1. Chain: $h = -x + 2$ and $\hat{y} = 4h + 1$. Write $\hat{y}$ as one function of $x$. Then put a ReLU on the hidden node: $\hat{y} = 4\max(0, -x + 2) + 1$. Where is the bend? What is $\hat{y}$ at $x = 0$ and at $x = 3$?

2. Compute: $\sigma(-1)$, $\tanh 0$, $\text{ReLU}(-0.5)$, $\text{ReLU}(1.5)$, and the step function at $z = 0$.

3. A perceptron with the OR weights $w_1 = w_2 = 1$, $b = -0.5$ is run on the XOR truth table. Which of the four conditions fails, and for which row?

4. Linearly separable or not?
   (a) NOR with three inputs: output 1 only when all three inputs are 0.
   (b) Number line, class A at 1 and 2, class B at 4 and 5.
   (c) Number line, class A at 1 and 5, class B at 3.
   (d) The XOR table with a third input $x_3 = x_1$ AND $x_2$, giving four points (0, 0, 0), (0, 1, 0), (1, 0, 0), (1, 1, 1) with outputs 0, 1, 1, 0.

5. Claim: "A single neuron with a sigmoid in place of the step can compute XOR, because the sigmoid is nonlinear." What is wrong?

6. Draw from memory: a neuron with its two stages, labelling $z$, $f$, and $\hat{y}$. Then draw the four XOR corners and a line that gets three right.

> **Answers.**
>
> 1. Without the ReLU: $\hat{y} = 4(-x + 2) + 1 = -4x + 9$, a straight line. With the ReLU: $-x + 2 < 0$ when $x > 2$, so the bend is at $x = 2$. For $x \le 2$: $\hat{y} = -4x + 9$. For $x > 2$: $h = 0$, so $\hat{y} = 1$. At $x = 0$: $\hat{y} = 9$. At $x = 3$: $h = 0$, $\hat{y} = 1$ (the linear chain without the ReLU would give $-3$).
>
> 2. $\sigma(-1) = 1/(1 + e)$, which is $1/3.718 \approx 0.269$. $\tanh 0 = 0$. $\text{ReLU}(-0.5) = 0$. $\text{ReLU}(1.5) = 1.5$. Step at $z = 0$: output is 1, because the rule is $z \ge 0$.
>
> 3. The four values of $z$ are $-0.5, 0.5, 0.5, 1.5$, giving outputs 0, 1, 1, 1. The first three rows are correct. Row (1, 1) needs $w_1 + w_2 + b < 0$, but $1 + 1 - 0.5 = 1.5$. The fourth condition fails.
>
> 4. (a) Yes. For example $w_1 = w_2 = w_3 = -1$, $b = 0.5$: $z = 0.5$ for (0, 0, 0) and $z \le -0.5$ for every row with at least one 1. (b) Yes: a single point at 3 separates them. (c) No: one point cuts the number line into two sides, and class A has a member on each side of class B. This is XOR on one axis. (d) Yes. For example $w_1 = w_2 = 1$, $w_3 = -2$, $b = -0.5$: the values of $z$ are $-0.5, 0.5, 0.5, -0.5$, giving outputs 0, 1, 1, 0. The new input lifts the corner (1, 1) away from the others in three dimensions, where a plane can split the classes. A hidden neuron can compute an input like $x_3$: that is how a hidden layer gets past XOR.
>
> 5. The sigmoid rises with $z$ and never falls, so $\sigma(z) \ge 0.5$ exactly when $z \ge 0$. If you call class 1 everything from 0.5 up, the boundary is still $z = 0$, the same straight line as the step. A different cut-off would give a parallel straight line. The bend helps only when another layer combines the bent outputs of several neurons.
>
> 6. Inputs joined to a sum node giving $z$, an arrow to a box $f$, an arrow out to $\hat{y}$. For XOR: a line just past one corner, such as $x_1 + x_2 = 0.5$, gets three right, with the opposite corner on the wrong side.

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
<svg viewBox="0 0 300 160" role="img" aria-label="One neuron. Inputs 1, x1, x2 and so on to xd are joined to a sum node; their connections carry the bias b and the weights w1, w2 and wd. The sum node gives z, which flows into a box f, the activation function, highlighted, which gives y-hat.">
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
  <text class="fig-note" x="32" y="136" text-anchor="end">x<tspan dy="3">d</tspan><tspan dy="-3"></tspan></text>
  <circle class="neuron-dot" cx="46" cy="102" r="1.5"/>
  <circle class="neuron-dot" cx="46" cy="108" r="1.5"/>
  <circle class="neuron-dot" cx="46" cy="114" r="1.5"/>
  <text class="fig-note" x="74" y="25" text-anchor="middle">b</text>
  <text class="fig-note" x="74" y="49" text-anchor="middle">w<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="74" y="94" text-anchor="middle">w<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="84" y="136" text-anchor="middle">w<tspan dy="3">d</tspan><tspan dy="-3"></tspan></text>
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
