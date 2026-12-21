---
title: "[Draft] How hidden layers bend the boundary"
date: 2026-11-01
description: "A hidden layer gives every input point new coordinates. When the classes can be split by a straight line in the new coordinates, the output neuron splits them, and back in the input space that straight line is a bent boundary. XOR, worked by hand, shows each step."
---

One perceptron draws one straight line, and no straight line splits the four points of XOR ([XOR, the limit of one line, and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/)). The fix is a hidden layer whose neurons pass their sums through an activation function. Adding a layer and bending its sums seems to have little to do with drawing a better boundary. The reason it works is what a hidden layer does to the points.

## What a hidden layer does to the points

```figure
pipeline
The hidden layer sits between the input and the output neuron. It gives each input point new coordinates, and the output neuron draws its one straight line in those new coordinates.
```

Each hidden neuron computes one number for every input point, so a layer of $m$ hidden neurons turns each point into a list of $m$ numbers: new coordinates for the same point. The output neuron can only draw a straight line, but it draws that line in the new coordinates. If the hidden layer has placed the classes so that a straight line splits them there, the network gets every point right.

In code terms, the hidden layer is a `map` stage that turns each record into a record with new fields, and the output neuron is a boolean test written against the new fields.

## Moving the points to a new space

A record is a point whose coordinates are its feature values ([The perceptron: a neuron that draws a line](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/)). New features can be computed from old ones. Squaring each coordinate of $(2, 3)$ gives $(4, 9)$, and each further computed feature adds one more coordinate, so $n$ computed features give a space of $n$ dimensions. Moving the data into such a space is often called **projecting** it to a new space; the exact word is mapping, since a projection in maths goes to the same or fewer dimensions. The input itself does not change; its **representation**, the list of numbers that describes it, does ([What deep learning is](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/)). Data that no line splits in the input space may be split by a flat cut in the new one.

```figure
ring
Left: squares inside a ring of triangles, which no straight line splits. Right: each point lifted to the height x1² + x2² and seen from the side. The squares sit low and the triangles high, so a flat cut at height 1.6 splits them. The dashed circle on the left is that same cut, seen from above.
```

The new coordinate $x_1^2 + x_2^2$ is the squared distance from the centre. The squares are near the centre, so their heights are small (at most 0.64); the triangles are far, so theirs are large (at least 2.4). A flat plane at height 1.6 separates them, and a flat plane is what one neuron draws in three dimensions ([Linear equations: lines, planes and hyperplanes](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/)).

No new space is guaranteed to work: new coordinates can leave the classes as mixed as before, and complex data may need many more than three or four. The network moves the points in the hope that they become linearly separable, splittable by one flat cut ([XOR, the limit of one line, and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/)), and training adjusts the move as far as the data allows.

In linear regression the same trick is done by hand: a person chooses new columns such as $x^2$ or $\log x$, and the model fits a straight line to them ([The other route: transform the data](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/#the-other-route-transform-the-data)). A hidden layer's new coordinates come from its weights instead, so training chooses them.

## XOR, solved with one hidden layer

XOR gives 1 when exactly one of its two inputs is 1. Two hidden neurons are enough to compute it. Every neuron here uses the perceptron's step: it gives 1, or **fires**, when its sum is 0 or more, and gives 0 otherwise ([The perceptron: a neuron that draws a line](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/)).

```figure
xornet
The XOR network. The hidden neuron h1 is an OR gate and h2 is an AND gate. The output adds h1, subtracts h2 and adds its bias of −0.5.
```

The three neurons compute

$$
\begin{aligned}
h_1 &= \text{step}(x_1 + x_2 - 0.5) \\
h_2 &= \text{step}(x_1 + x_2 - 1.5) \\
\hat{y} &= \text{step}(h_1 - h_2 - 0.5)
\end{aligned}
$$

where $x_1$ and $x_2$ are the inputs, $h_1$ and $h_2$ are the hidden neurons' outputs and $\hat{y}$ is the network's answer. $h_1$ has the OR weights from [Logic gates, and how a perceptron learns its weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/), and $h_2$ has the AND weights from [The perceptron: a neuron that draws a line](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/). The output says 1 when $h_1$ fires and $h_2$ does not: at least one input is 1, but not both. That is XOR.

Before reading the table, work out $h_1$, $h_2$ and $\hat{y}$ for the corner $(1, 1)$.

| Corner | $h_1$ sum | $h_1$ | $h_2$ sum | $h_2$ | Output sum | $\hat{y}$ | XOR |
| --- | --- | --- | --- | --- | --- | --- | --- |
| (0, 0) | $-0.5$ | 0 | $-1.5$ | 0 | $-0.5$ | 0 | 0 |
| (0, 1) | $0.5$ | 1 | $-0.5$ | 0 | $0.5$ | 1 | 1 |
| (1, 0) | $0.5$ | 1 | $-0.5$ | 0 | $0.5$ | 1 | 1 |
| (1, 1) | $1.5$ | 1 | $0.5$ | 1 | $-0.5$ | 0 | 0 |

Every row matches XOR. The weights here were set by hand, to show that a working network exists. Finding them by training is backpropagation, the backward pass that works out how each weight should change ([Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/)), which week 6 of this subject works through (worked by hand in week 7).

The pair $(h_1, h_2)$ is the corner's new pair of coordinates. Drawing the corners in both spaces shows what the hidden layer did.

```figure
xorspaces
Triangles are the corners where XOR gives 1, squares where it gives 0. In the input space no line splits them. In the hidden space both triangles sit at (1, 0), and one line splits the classes.
```

Only one corner moves: $(0, 1)$ goes to $(1, 0)$, on top of the other triangle. The squares stay at $(0, 0)$ and $(1, 1)$. The output neuron's line $h_1 - h_2 = 0.5$ has both squares on its upper left and the triangles' point on its lower right, which is its "1" side.

```js canvas title="Move the hidden thresholds" size=340x414 hide-code
// The XOR network of the figure, with the two hidden thresholds on sliders.
// h1 fires (gives 1) when x1 + x2 >= t1, h2 fires when x1 + x2 >= t2, and the
// output is step(h1 - h2 - 0.5): it says 1 only when h1 fires and h2 does not.
// Thresholds are kept in tenths (k1 = 10 * t1) so the comparisons are exact.
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', ONE = '#7895d8', ZERO = '#f2a65a';
var C1 = '#b39ddb', C2 = '#80cbc4', BAD = '#ff4d6d';
//
// The four corners of XOR: inputs and the right answer.
var CORNERS = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]];
var MIN = -5, MAX = 25;            // threshold range, in tenths: -0.5 to 2.5
var k1, k2;
function reset() { k1 = 5; k2 = 25; }
//
// Layout, in canvas units.
var PY = 50, PS = 140;                       // panel top and size
var LX0 = 16, RX0 = 184;                     // left and right panel left edges
var SL = [{ y: 330, label: 'h1' }, { y: 392, label: 'h2' }];
var TX0 = 40, TX1 = 300;                     // slider track ends
function px(x0, v) { return x0 + 20 + v * 100; }   // value 0 to 1 -> 100 units
function py(v) { return PY + PS - 20 - v * 100; }
function tx(k) { return TX0 + (k - MIN) / (MAX - MIN) * (TX1 - TX0); }
function fmt(k) { return (k / 10).toFixed(1); }
//
// Run one corner through the network.
function run(c) {
  var s10 = (c[0] + c[1]) * 10;
  var h1 = s10 >= k1 ? 1 : 0, h2 = s10 >= k2 ? 1 : 0;
  var out = h1 - h2 - 0.5 >= 0 ? 1 : 0;
  return { h1: h1, h2: h2, out: out, ok: out === c[2] };
}
//
// A corner: a triangle where XOR gives 1, a square where it gives 0,
// filled in its class colour when the network gets it right, and drawn as an
// outline with no fill, in the "wrong" colour, when the network gets it wrong.
function mark(x, y, cls, bad) {
  ctx.beginPath();
  if (cls) { ctx.moveTo(x, y - 6); ctx.lineTo(x + 6, y + 5); ctx.lineTo(x - 6, y + 5); ctx.closePath(); }
  else ctx.rect(x - 5, y - 5, 10, 10);
  if (bad) {
    ctx.strokeStyle = BAD; ctx.lineWidth = 2; ctx.setLineDash([]);
    ctx.stroke();
  } else {
    ctx.fillStyle = cls ? ONE : ZERO;
    ctx.fill();
  }
}
// The line x1 + x2 = t in the input panel, clipped to the panel.
function sumLine(k, colour, dash) {
  var t = k / 10;
  ctx.save();
  ctx.beginPath(); ctx.rect(LX0, PY, PS, PS); ctx.clip();
  ctx.strokeStyle = colour; ctx.lineWidth = 2; ctx.setLineDash(dash);
  ctx.beginPath(); ctx.moveTo(px(LX0, -1), py(t + 1)); ctx.lineTo(px(LX0, 2), py(t - 2)); ctx.stroke();
  ctx.restore();
}
//
function draw() {
  var res = CORNERS.map(run), right = res.filter(function (r) { return r.ok; }).length;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = right === 4 ? ONE : TEXT;
  ctx.fillText(right + ' of 4 corners right', 16, 22);
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.fillText('input: x1, x2', LX0 + PS / 2, PY - 8);
  ctx.fillText('hidden: h1, h2', RX0 + PS / 2, PY - 8);
  ctx.strokeStyle = DIM; ctx.lineWidth = 1; ctx.setLineDash([]);
  ctx.strokeRect(LX0 + 0.5, PY + 0.5, PS, PS);
  ctx.strokeRect(RX0 + 0.5, PY + 0.5, PS, PS);
  // Input panel: the band where the output is 1, then the two lines.
  if (k1 < k2) {
    var a = k1 / 10, b = k2 / 10;
    ctx.save();
    ctx.beginPath(); ctx.rect(LX0, PY, PS, PS); ctx.clip();
    ctx.fillStyle = 'rgba(120, 149, 216, 0.22)';
    ctx.beginPath();
    ctx.moveTo(px(LX0, -1), py(a + 1)); ctx.lineTo(px(LX0, 2), py(a - 2));
    ctx.lineTo(px(LX0, 2), py(b - 2)); ctx.lineTo(px(LX0, -1), py(b + 1));
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  sumLine(k1, C1, []);
  sumLine(k2, C2, [6, 4]);
  // Hidden panel: the side where the output is 1, and the output line h1 - h2 = 0.5.
  ctx.save();
  ctx.beginPath(); ctx.rect(RX0, PY, PS, PS); ctx.clip();
  ctx.fillStyle = 'rgba(120, 149, 216, 0.22)';
  ctx.beginPath();
  ctx.moveTo(px(RX0, -0.5), py(-1)); ctx.lineTo(px(RX0, 2.5), py(2));
  ctx.lineTo(px(RX0, 2.5), py(-1)); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = TEXT; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(px(RX0, -0.5), py(-1)); ctx.lineTo(px(RX0, 2.5), py(2)); ctx.stroke();
  ctx.restore();
  // The corners, in both panels. Corners that land on the same hidden point sit side by side.
  var seen = {};
  res.forEach(function (r) { var key = r.h1 + ',' + r.h2; seen[key] = (seen[key] || 0) + 1; });
  var placed = {};
  CORNERS.forEach(function (c, i) {
    var r = res[i];
    mark(px(LX0, c[0]), py(c[1]), c[2], !r.ok);
    var key = r.h1 + ',' + r.h2, n = seen[key], j = placed[key] || 0;
    placed[key] = j + 1;
    mark(px(RX0, r.h1) + (j - (n - 1) / 2) * 16, py(r.h2), c[2], !r.ok);
  });
  // One row per corner: where it lands and what the network says.
  ctx.font = '12px monospace';
  ctx.textAlign = 'left';
  CORNERS.forEach(function (c, i) {
    var r = res[i], y = 222 + i * 17;
    ctx.fillStyle = r.ok ? TEXT : BAD;
    ctx.fillText('x ' + c[0] + ',' + c[1] + '  h ' + r.h1 + ',' + r.h2 + '  out ' + r.out +
      '  want ' + c[2] + '  ' + (r.ok ? 'right' : 'wrong'), 16, y);
  });
  // The two sliders, each in the colour of its line.
  [k1, k2].forEach(function (k, i) {
    var s = SL[i], col = i ? C2 : C1;
    ctx.fillStyle = col;
    ctx.font = '13px monospace';
    ctx.fillText(s.label + ' fires when x1 + x2 >= ' + fmt(k), 16, s.y - 20);
    ctx.strokeStyle = DIM; ctx.lineWidth = 2; ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(TX0, s.y); ctx.lineTo(TX1, s.y); ctx.stroke();
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(tx(k), s.y, 9, 0, Math.PI * 2); ctx.fill();
  });
}
//
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return { x: (p.clientX - rect.left) * (w / rect.width), y: (p.clientY - rect.top) * (h / rect.height) };
}
function setFrom(i, x) {
  var k = Math.round(MIN + (x - TX0) / (TX1 - TX0) * (MAX - MIN));
  k = Math.max(MIN, Math.min(MAX, k));
  if (i === 0) k1 = k; else k2 = k;
  draw();
}
var active = -1, lastTouch = 0;
function down(e) {
  active = -1; // a new touch never inherits an old drag
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var p = getPos(e);
  active = -1;
  SL.forEach(function (s, i) { if (Math.abs(p.y - s.y) < 24 && p.x > TX0 - 22 && p.x < TX1 + 22) active = i; });
  if (active < 0) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  setFrom(active, p.x);
}
function move(e) {
  if (active < 0) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setFrom(active, getPos(e).x);
}
function up() { active = -1; }
addListener(canvas, 'mousedown', down);
addListener(canvas, 'touchstart', down);
addListener(window, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', up);
addListener(window, 'touchend', up);
addListener(window, 'touchcancel', up);
//
reset();
draw();
```

The demo runs the same network with each hidden neuron's threshold on a slider: $h_1$ fires when $x_1 + x_2$ reaches the first, $h_2$ when it reaches the second. It starts with $h_2$'s threshold at 2.5, which no corner reaches, so $h_2$ never fires, the network acts as one OR neuron, and $(1, 1)$ comes out wrong: it lands on the triangles' point. Move the $h_2$ slider down until all four corners are right, then find how far each slider can go before a corner turns wrong.

Any threshold above 0 and up to 1 works for $h_1$, and any above 1 and up to 2 for $h_2$: many weight settings solve XOR, as many solve AND.

## Back in the input space, the boundary bends

To see the output's line in the input space, ask of every input point which side of the line its hidden coordinates land on. In the XOR network a point gets $\hat{y} = 1$ when $h_1$ fires and $h_2$ does not, which means $x_1 + x_2$ is at least 0.5 and less than 1.5.

```figure
band
Left: the XOR network says 1 in the shaded band between two parallel lines and 0 outside it, so its boundary is two straight cuts. Right: a sketch of the kind of smooth curve a network with more hidden neurons draws between two interleaved moons.
```

So the boundary in the input space is two parallel lines, with the band between them called 1. One straight line in the hidden space has become a bent boundary in the input space. A boundary that is not one straight line is called a **nonlinear**, or curved, decision boundary (the decision boundary is the border between the regions given to each class, [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)). The ring works the same way: the flat cut at height 1.6 is, in the input plane, the circle $x_1^2 + x_2^2 = 1.6$.

The XOR boundary is made of straight pieces, and the output jumps from 0 to 1 across them, because the step jumps. With a smooth activation function such as the sigmoid (a smooth step from 0 to 1, [XOR, the limit of one line, and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/)), the output changes gradually and the boundary can curve. More hidden neurons give the boundary more pieces to bend with, and more hidden layers bend the bends again, so the boundary can follow shapes like the two moons. With enough neurons, one hidden layer with a bend such as the sigmoid can come as close as wanted to any continuous function over a bounded range of inputs (the universal approximation theorem). The theorem says such a network exists; it does not say how many neurons it needs or that training will find it.

Most real data is nonlinear in this sense, which is why the bend is needed at all. Put together, a neural network is linear models stacked one after another, with a bend after each. Each hidden layer computes weighted sums of the layer before (the linear model), bends them with the activation function and passes on the new coordinates:

$$
h_1 = f(x), \quad h_2 = f(h_1), \quad h_3 = f(h_2), \quad \hat{y} = f(h_3)
$$

where each $f$ stands for one layer's own weighted sums and bend. Each layer reads only the one before, so through the chain it depends on all the layers before it ([What deep learning is](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/), the section "Why it is called feedforward"). A feedforward network of perceptron-like neurons with one or more hidden layers is called a **multilayer perceptron** (MLP). The XOR network is about the smallest MLP there is.

## The bend matters, not the number of dimensions

Two points make the picture of "projecting to a higher dimension" exact.

First, a hidden layer's new space has as many dimensions as the layer has neurons: more than the input has, as in the ring's hand-made lift (2 became 3), the same, as in the XOR network (2 stay 2), or fewer. What lets the XOR network succeed is the step, not the count. Take the step out, so each hidden neuron passes its sum on unchanged:

```figure
nobend
The XOR network's hidden space with the step removed. The four corners land on one diagonal line, in the order square, triangles, square. A straight cut, such as the one drawn, crosses that diagonal once, so it cannot put the triangles on one side and both squares on the other.
```

The hidden values are now $h_1 = x_1 + x_2 - 0.5$ and $h_2 = x_1 + x_2 - 1.5$, which give $(-0.5, -1.5)$, $(0.5, -0.5)$ twice, and $(1.5, 0.5)$. All four lie on the line $h_2 = h_1 - 1$, with the triangles between the squares. A straight line cuts that diagonal at most once, so no output line can split them. This holds for any hidden layer without a bend, however many neurons it has: a weighted sum of weighted sums is still a weighted sum, so the output's boundary is still a straight line in the input space ([XOR, the limit of one line, and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) works this through with numbers).

Second, nothing is projected back to the input space. The network runs forward only: every input point goes in, gets its hidden coordinates and gets one output. The bent boundary in the input space is simply the set of input points whose hidden coordinates land on the output's line.

## Turning nonlinear data into linear data

A neural network can fairly be pictured as turning nonlinear data into linear data. Each layer is a linear model followed by a bend, and the output layer draws a straight boundary in the space of the last hidden layer. So the network moves nonlinear data until it is linearly separable, then separates it with a line. Such networks are still called nonlinear models, because the function from the input to the output is not a straight line.

That picture does not hold for machine learning in general, where many models are nonlinear from the start. A decision tree (a learned nested if / else of yes or no questions, [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/)) cuts the input space into boxes, and k-nearest neighbours answers by a vote of the nearest stored points ([Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/)). Neither passes through a linear stage.

What these models share is that each trained model is a function from the inputs to an answer, and most are chosen by making an error measure small: a network by gradient descent on its loss, a decision tree by picking each split so that the groups it makes are purer, each holding mostly one class. k-nearest neighbours is the exception, since it fits nothing and keeps the rows.

## Parametric and non-parametric models

Models also differ in what training fixes. A **parametric model** has a set number of parameters, decided by its form before it sees any data, and training adjusts their values. A perceptron with two inputs has three (two weights and a bias) whether it trains on four rows or four million. A **non-parametric model** has no set number: how much it learns grows with the data. A decision tree trained on more rows can grow more splits, and k-nearest neighbours keeps every row it is given. A tree's splits are still learned from the data; what the person controls is its hyperparameters, the settings chosen before training ([Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)).

| Model | Parametric | What training sets | What the person sets |
| --- | --- | --- | --- |
| Perceptron | yes | the weights and the bias | the learning rate |
| Linear regression | yes | one weight per column, and the intercept | which columns to use |
| Neural network | yes | every weight and bias | layers, neurons per layer, activation function, learning rate |
| Decision tree | no | which feature and threshold each split uses, and how many splits | the greatest depth allowed |
| k-nearest neighbours | no | nothing: it stores the rows | k |

k-nearest neighbours is instance-based learning, and it is non-parametric because it keeps the rows themselves. A decision tree is model-based, since it answers from its tree without the rows, and still non-parametric, since the tree grows with the data. A neural network is parametric, but its parameters can number in the millions.

## When a network is worth it

Ordinary machine learning can do many of the same jobs. Any model's regression output can be turned into classes with a threshold ([The perceptron: a neuron that draws a line](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/)). The difference is that networks handle nonlinear patterns in data with very many features better. A large table might have a few thousand columns. A colour image of 224 by 224 pixels has $224 \times 224 \times 3 = 150{,}528$ numbers, one per pixel per colour channel, each one a feature ([Data, features and labels](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/)), and the patterns that matter are spread across many of them ([Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/)).

A network is worth considering when:

- the input has very many dimensions, such as raw sensor readings, pixels or sound;
- the data is noisy, with many errors in it;
- the output is a class, a number or a list of numbers;
- nobody knows the form of the function that links input to output;
- nobody needs to read why the model gave its answer, since a network is a black box whose hidden values cannot be checked against the data.

Speech recognition, image classification and financial prediction fit this list.

## What to remember

- A hidden layer gives every input point new coordinates, one per hidden neuron. The output neuron draws one straight line in those coordinates.
- Moving the data to a new space comes with no guarantee: the network hopes the classes become linearly separable there, and training adjusts the move.
- XOR needs one hidden layer of two neurons: $h_1 = \text{step}(x_1 + x_2 - 0.5)$ (OR), $h_2 = \text{step}(x_1 + x_2 - 1.5)$ (AND), $\hat{y} = \text{step}(h_1 - h_2 - 0.5)$.
- A straight line in the hidden space is a bent boundary in the input space. More neurons and more layers allow more complex boundaries.
- The bend does the work, not the number of dimensions. Without an activation function, any number of hidden neurons still gives a straight boundary.
- A parametric model has a fixed number of parameters; a non-parametric model, such as a decision tree or k-nearest neighbours, learns more as the data grows.

## Test yourself

1. In the XOR network, change $h_2$'s bias from $-1.5$ to $-2.5$. Trace all four corners. Which corner is now wrong, and where does it land in the hidden space?
2. Another network uses $h_1 = \text{step}(x_1 - x_2 - 0.5)$, $h_2 = \text{step}(x_2 - x_1 - 0.5)$ and $\hat{y} = \text{step}(h_1 + h_2 - 0.5)$. Find where each corner lands in the hidden space, and say whether the network computes XOR.
3. In the ring figure the flat cut moves to height 4. What shape is the boundary in the input plane, and on which side does the point $(1, 1.5)$ fall?
4. A network has 2 inputs, a hidden layer of 100 neurons with no activation function, and a step at the output. Can it learn XOR? Say why.
5. Say whether each model is parametric, and what training sets: (a) logistic regression on 5 features, one neuron whose weighted sum goes through a sigmoid ([The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/)); (b) k-nearest neighbours with $k = 7$; (c) a decision tree with a greatest depth of 4; (d) a fully connected network with 2 inputs, 4 hidden neurons and 1 output. For (d), count the parameters.
6. Draw the XOR input space and hidden space from memory, with the corners in each, where each corner goes, and the output line.

> **Answers.**
>
> 1. The sums $x_1 + x_2 - 2.5$ are $-2.5$, $-1.5$, $-1.5$ and $-0.5$, so $h_2$ is 0 for every corner and $\hat{y} = \text{step}(h_1 - 0.5) = h_1$, which is OR. The corner $(1, 1)$ gives 1 where XOR wants 0. It lands at $(1, 0)$, on top of the two triangles, so no line could separate it from them.
> 2. $(0, 0)$ goes to $(0, 0)$ and gives 0. $(1, 0)$: $h_1 = \text{step}(0.5) = 1$, $h_2 = \text{step}(-1.5) = 0$, so it goes to $(1, 0)$ and gives 1. $(0, 1)$ goes to $(0, 1)$ and gives 1. $(1, 1)$: both sums are $-0.5$, so it goes to $(0, 0)$ and gives 0. It computes XOR. This time the two squares land on the same point and the triangles on two others.
> 3. A circle of radius 2 around the centre, since $x_1^2 + x_2^2 = 4$. The point has height $1 + 2.25 = 3.25$, below 4, so it falls inside the circle, on the squares' side.
> 4. No. Without a bend each hidden value is a weighted sum of the inputs, and the output's sum is a weighted sum of those, which is again a weighted sum of $x_1$ and $x_2$ plus a constant. So the boundary is one straight line in the input space, and no straight line splits XOR. The hidden points all lie on one flat plane of at most two dimensions inside that space, a flattened copy of the input square, so a line still cannot split XOR there.
> 5. (a) Parametric: one weight per feature and a bias, 6 numbers. (b) Non-parametric: training stores the rows; the person sets $k$. (c) Non-parametric: training picks the splits, up to the depth the person allows. (d) Parametric: $2 \times 4 + 4 \times 1 = 12$ weights and $4 + 1 = 5$ biases, 17 parameters.
> 6. Input space: squares at $(0, 0)$ and $(1, 1)$, triangles at $(0, 1)$ and $(1, 0)$. Hidden space: $(0, 0)$ stays at $(0, 0)$, both triangles go to $(1, 0)$, and $(1, 1)$ goes to $(1, 1)$. The output line $h_1 - h_2 = 0.5$ runs diagonally between $(1, 0)$ and the two squares.

## Figures

```html figure=pipeline
<svg viewBox="0 0 300 154" role="img" aria-label="A chain of three boxes from top to bottom joined by arrows. Input point (x1, x2): no line splits the classes. Hidden layer, highlighted: moves each point to new coordinates. Output neuron: draws one straight line.">
  <style>.pipeline-hid { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="pipeline-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="pipeline-in" x="8.5" y="8.5" width="128" height="32" rx="4"/>
  <text class="fig-note" x="72.5" y="29" text-anchor="middle">input (x<tspan dy="3">1</tspan><tspan dy="-3">, x</tspan><tspan dy="3">2</tspan><tspan dy="-3">)</tspan></text>
  <rect class="pipeline-hid" id="pipeline-hid" x="8.5" y="60.5" width="128" height="32" rx="4"/>
  <text class="fig-text" x="72.5" y="81" text-anchor="middle">hidden layer</text>
  <rect class="fig-box" id="pipeline-out" x="8.5" y="112.5" width="128" height="32" rx="4"/>
  <text class="fig-note" x="72.5" y="133" text-anchor="middle">output neuron</text>
  <path class="fig-line" d="M72.5 40.5 V60.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-hid"/>
  <path class="fig-line" d="M72.5 92.5 V112.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-out"/>
  <text class="fig-note" x="152" y="29">no line splits</text>
  <text class="fig-text" x="152" y="81">moves each point</text>
  <text class="fig-note" x="152" y="133">draws one line</text>
</svg>
```

```html figure=ring
<svg viewBox="0 0 300 186" role="img" aria-label="Two panels. Left, the input plane: six squares near the centre and ten triangles in a ring around them; a dashed circle of radius about 1.26 runs between them. Right, the same points seen from the side after each is lifted to the height x1 squared plus x2 squared: the squares sit below height 0.64, the triangles above 2.4, and a horizontal line, the flat cut at height 1.6, runs between them.">
  <style>.ring-mark { fill: var(--muted); } .ring-cut { fill: none; stroke: var(--accent); stroke-width: 1.5; } .ring-dash { stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="74.5" y="18" text-anchor="middle">input: x<tspan dy="3">1</tspan><tspan dy="-3">, x</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="224.5" y="18" text-anchor="middle">height x<tspan dy="3">1</tspan><tspan dy="-3">² + x</tspan><tspan dy="3">2</tspan><tspan dy="-3">²</tspan></text>
  <rect class="fig-box" x="8.5" y="30.5" width="132" height="132" rx="4"/>
  <rect class="fig-box" x="158.5" y="30.5" width="132" height="132" rx="4"/>
  <circle class="ring-cut ring-dash" cx="74.5" cy="96.5" r="35.4"/>
  <path class="ring-cut" d="M160 108.5 H289"/>
  <rect class="ring-mark" x="84.3" y="88.3" width="6.8" height="6.8"/>
  <rect class="ring-mark" x="69.4" y="73.6" width="6.8" height="6.8"/>
  <rect class="ring-mark" x="59.3" y="88.8" width="6.8" height="6.8"/>
  <rect class="ring-mark" x="53.9" y="105.1" width="6.8" height="6.8"/>
  <rect class="ring-mark" x="76.8" y="108.9" width="6.8" height="6.8"/>
  <rect class="ring-mark" x="80.3" y="96.5" width="6.8" height="6.8"/>
  <path class="ring-mark" d="M118.6 84.5 L122.8 92.1 L114.4 92.1 Z"/>
  <path class="ring-mark" d="M111.1 55.7 L115.3 63.3 L106.9 63.3 Z"/>
  <path class="ring-mark" d="M82.0 49.6 L86.2 57.2 L77.8 57.2 Z"/>
  <path class="ring-mark" d="M53.2 46.6 L57.4 54.2 L49.0 54.2 Z"/>
  <path class="ring-mark" d="M34.5 69.2 L38.7 76.8 L30.3 76.8 Z"/>
  <path class="ring-mark" d="M21.5 96.9 L25.7 104.5 L17.3 104.5 Z"/>
  <path class="ring-mark" d="M40.2 121.1 L44.4 128.7 L36.0 128.7 Z"/>
  <path class="ring-mark" d="M61.8 139.6 L66.0 147.2 L57.6 147.2 Z"/>
  <path class="ring-mark" d="M92.2 141.0 L96.4 148.6 L88.0 148.6 Z"/>
  <path class="ring-mark" d="M110.1 117.2 L114.3 124.8 L105.9 124.8 Z"/>
  <rect class="ring-mark" x="234.3" y="145.6" width="6.8" height="6.8"/>
  <rect class="ring-mark" x="219.4" y="138.4" width="6.8" height="6.8"/>
  <rect class="ring-mark" x="209.3" y="147.0" width="6.8" height="6.8"/>
  <rect class="ring-mark" x="203.9" y="136.2" width="6.8" height="6.8"/>
  <rect class="ring-mark" x="226.8" y="142.3" width="6.8" height="6.8"/>
  <rect class="ring-mark" x="230.3" y="149.4" width="6.8" height="6.8"/>
  <path class="ring-mark" d="M268.6 75.5 L272.8 83.1 L264.4 83.1 Z"/>
  <path class="ring-mark" d="M261.1 49.6 L265.3 57.2 L256.9 57.2 Z"/>
  <path class="ring-mark" d="M232.0 80.2 L236.2 87.8 L227.8 87.8 Z"/>
  <path class="ring-mark" d="M203.2 55.1 L207.4 62.7 L199.0 62.7 Z"/>
  <path class="ring-mark" d="M184.5 70.6 L188.7 78.2 L180.3 78.2 Z"/>
  <path class="ring-mark" d="M171.5 44.0 L175.7 51.6 L167.3 51.6 Z"/>
  <path class="ring-mark" d="M190.2 75.5 L194.4 83.1 L186.0 83.1 Z"/>
  <path class="ring-mark" d="M211.8 60.4 L216.0 68.0 L207.6 68.0 Z"/>
  <path class="ring-mark" d="M242.2 49.6 L246.4 57.2 L238.0 57.2 Z"/>
  <path class="ring-mark" d="M260.1 80.2 L264.3 87.8 L255.9 87.8 Z"/>
  <text class="fig-text" x="284" y="103" text-anchor="end">flat cut at 1.6</text>
  <text class="fig-note" x="74.5" y="178" text-anchor="middle">seen from above</text>
  <text class="fig-note" x="224.5" y="178" text-anchor="middle">seen from the side</text>
</svg>
```

```html figure=xornet
<svg viewBox="0 0 300 210" role="img" aria-label="A network drawn left to right. Two input nodes, x1 and x2, each joined to two hidden nodes, h1 and h2, which are highlighted; every input weight is 1. h1 is an OR gate with bias -0.5, h2 an AND gate with bias -1.5. Both join the output node y-hat, with weight 1 from h1 and -1 from h2; the output's bias is -0.5. An arrow under the network points forward.">
  <style>.xornet-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .xornet-hid { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .xornet-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; }</style>
  <defs><marker id="xornet-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="xornet-wire" d="M57.5 56.0 L136.5 56.0 M55.4 63.3 L138.6 116.7 M55.4 116.7 L138.6 63.3 M57.5 124.0 L136.5 124.0 M162.9 60.1 L243.1 85.9 M162.9 119.9 L243.1 94.1"/>
  <circle class="xornet-node" cx="44" cy="56" r="12"/>
  <circle class="xornet-node" cx="44" cy="124" r="12"/>
  <circle class="xornet-hid" cx="150" cy="56" r="12"/>
  <circle class="xornet-hid" cx="150" cy="124" r="12"/>
  <circle class="xornet-node" cx="256" cy="90" r="12"/>
  <text class="fig-note" x="42" y="60" text-anchor="middle">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="42" y="128" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="148" y="60" text-anchor="middle">h<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="148" y="128" text-anchor="middle">h<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="256" y="94" text-anchor="middle">ŷ</text>
  <text class="fig-text" x="150" y="34" text-anchor="middle">OR, b = −0.5</text>
  <text class="fig-text" x="150" y="154" text-anchor="middle">AND, b = −1.5</text>
  <text class="fig-note" x="256" y="70" text-anchor="middle">b = −0.5</text>
  <text class="fig-note" x="203" y="66" text-anchor="middle">1</text>
  <text class="fig-note" x="203" y="122" text-anchor="middle">−1</text>
  <text class="fig-note" x="97" y="174" text-anchor="middle">input weights all 1</text>
  <path class="fig-line" d="M44 186 H256" marker-end="url(#xornet-arrow)"/>
  <text class="fig-note" x="150" y="202" text-anchor="middle">forward</text>
</svg>
```

```html figure=xorspaces
<svg viewBox="0 0 300 178" role="img" aria-label="Two panels joined by an arrow. Left, the input space: squares at (0, 0) and (1, 1), triangles at (0, 1) and (1, 0); no line splits them. Right, the hidden space with axes h1 and h2: the square from (0, 0) stays at (0, 0), both triangles land together at (1, 0), and the square from (1, 1) lands at (1, 1). A diagonal output line, h1 minus h2 equals 0.5, puts the triangles on one side and both squares on the other.">
  <style>.xorspaces-mark { fill: var(--muted); } .xorspaces-cut { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="xorspaces-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="70.5" y="18" text-anchor="middle">input: x<tspan dy="3">1</tspan><tspan dy="-3">, x</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="230.5" y="18" text-anchor="middle">hidden: h<tspan dy="3">1</tspan><tspan dy="-3">, h</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <rect class="fig-box" x="8.5" y="28.5" width="124" height="124" rx="4"/>
  <rect class="fig-box" x="168.5" y="28.5" width="124" height="124" rx="4"/>
  <path class="fig-line" d="M136 90.5 H164" marker-end="url(#xorspaces-arrow)"/>
  <rect class="xorspaces-mark" x="33.1" y="113.1" width="6.8" height="6.8"/>
  <path class="xorspaces-mark" d="M36.5 40.3 L40.7 47.9 L32.3 47.9 Z"/>
  <path class="xorspaces-mark" d="M108.5 112.3 L112.7 119.9 L104.3 119.9 Z"/>
  <rect class="xorspaces-mark" x="105.1" y="41.1" width="6.8" height="6.8"/>
  <text class="fig-note" x="36.5" y="134" text-anchor="middle">0,0</text>
  <text class="fig-note" x="108.5" y="134" text-anchor="middle">1,0</text>
  <text class="fig-note" x="46" y="48">0,1</text>
  <text class="fig-note" x="99" y="48" text-anchor="end">1,1</text>
  <path class="xorspaces-cut" d="M197.9 151.1 L291.0 58.0"/>
  <rect class="xorspaces-mark" x="193.1" y="113.1" width="6.8" height="6.8"/>
  <path class="xorspaces-mark" d="M262.5 112.3 L266.7 119.9 L258.3 119.9 Z"/>
  <path class="xorspaces-mark" d="M274.5 112.3 L278.7 119.9 L270.3 119.9 Z"/>
  <rect class="xorspaces-mark" x="265.1" y="41.1" width="6.8" height="6.8"/>
  <text class="fig-note" x="200" y="100" text-anchor="middle">from 0,0</text>
  <text class="fig-note" x="288" y="134" text-anchor="end">from 0,1</text>
  <text class="fig-note" x="288" y="148" text-anchor="end">and 1,0</text>
  <text class="fig-note" x="258" y="48" text-anchor="end">from 1,1</text>
  <text class="fig-text" x="274" y="66" text-anchor="end">output line</text>
  <text class="fig-note" x="70.5" y="170" text-anchor="middle">no line splits</text>
  <text class="fig-note" x="230.5" y="170" text-anchor="middle">one line splits</text>
</svg>
```

```html figure=band
<svg viewBox="0 0 300 186" role="img" aria-label="Two panels. Left, the XOR network's answers over the input square: a shaded band between the parallel lines x1 + x2 = 0.5 and x1 + x2 = 1.5 is labelled y-hat = 1 and holds the triangles at (0, 1) and (1, 0); the two corners outside it, the squares at (0, 0) and (1, 1), are labelled y-hat = 0. Right, two interleaved crescents, triangles above and squares below, with a wavy curve running between them.">
  <style>.band-mark { fill: var(--muted); } .band-fill { fill: var(--accent); fill-opacity: 0.14; } .band-cut { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="70.5" y="18" text-anchor="middle">XOR network</text>
  <text class="fig-text" x="230.5" y="18" text-anchor="middle">two moons</text>
  <rect class="fig-box" x="8.5" y="28.5" width="124" height="124" rx="4"/>
  <rect class="fig-box" x="168.5" y="28.5" width="124" height="124" rx="4"/>
  <path class="band-fill" d="M8.5 28.5 L8.5 75.5 L85.5 152.5 L132.5 152.5 L132.5 133.5 L27.5 28.5 Z"/>
  <path class="band-cut" d="M8.5 75.5 L85.5 152.5 M27.5 28.5 L132.5 133.5"/>
  <rect class="band-mark" x="27.1" y="127.1" width="6.8" height="6.8"/>
  <path class="band-mark" d="M30.5 60.3 L34.7 67.9 L26.3 67.9 Z"/>
  <path class="band-mark" d="M96.5 126.3 L100.7 133.9 L92.3 133.9 Z"/>
  <rect class="band-mark" x="93.1" y="61.1" width="6.8" height="6.8"/>
  <text class="fig-text" x="63.5" y="101" text-anchor="middle">ŷ = 1</text>
  <text class="fig-note" x="12" y="148">ŷ = 0</text>
  <text class="fig-note" x="126" y="44" text-anchor="end">ŷ = 0</text>
  <path class="band-cut" d="M175.2 104.9 L178.0 106.7 L180.9 107.5 L183.7 107.1 L186.6 105.5 L189.5 102.9 L192.3 99.4 L195.2 95.3 L198.0 90.9 L200.9 86.5 L203.7 82.3 L206.6 78.7 L209.5 75.9 L212.3 74.1 L215.2 73.5 L218.0 74.0 L220.9 75.7 L223.7 78.4 L226.6 81.9 L229.4 86.1 L232.3 90.5 L235.2 94.9 L238.0 99.1 L240.9 102.6 L243.7 105.3 L246.6 107.0 L249.4 107.5 L252.3 106.9 L255.1 105.1 L258.0 102.3 L260.9 98.7 L263.7 94.5 L266.6 90.1 L269.4 85.7 L272.3 81.6 L275.1 78.1 L278.0 75.5 L280.9 73.9 L283.7 73.5 L286.6 74.3 L289.4 76.1"/>
  <path class="band-mark" d="M248.0 89.3 L252.2 96.9 L243.8 96.9 Z"/>
  <path class="band-mark" d="M246.0 80.8 L250.2 88.4 L241.8 88.4 Z"/>
  <path class="band-mark" d="M238.5 71.7 L242.7 79.3 L234.3 79.3 Z"/>
  <path class="band-mark" d="M231.9 64.6 L236.1 72.2 L227.7 72.2 Z"/>
  <path class="band-mark" d="M221.1 60.0 L225.3 67.6 L216.9 67.6 Z"/>
  <path class="band-mark" d="M210.6 62.7 L214.8 70.3 L206.4 70.3 Z"/>
  <path class="band-mark" d="M199.2 66.1 L203.4 73.7 L195.0 73.7 Z"/>
  <path class="band-mark" d="M192.0 69.5 L196.2 77.1 L187.8 77.1 Z"/>
  <path class="band-mark" d="M184.6 78.3 L188.8 85.9 L180.4 85.9 Z"/>
  <path class="band-mark" d="M183.0 90.8 L187.2 98.4 L178.8 98.4 Z"/>
  <rect class="band-mark" x="211.9" y="83.6" width="6.8" height="6.8"/>
  <rect class="band-mark" x="214.0" y="92.9" width="6.8" height="6.8"/>
  <rect class="band-mark" x="223.5" y="102.7" width="6.8" height="6.8"/>
  <rect class="band-mark" x="230.9" y="110.1" width="6.8" height="6.8"/>
  <rect class="band-mark" x="240.7" y="111.4" width="6.8" height="6.8"/>
  <rect class="band-mark" x="252.1" y="111.9" width="6.8" height="6.8"/>
  <rect class="band-mark" x="262.6" y="109.0" width="6.8" height="6.8"/>
  <rect class="band-mark" x="270.7" y="101.2" width="6.8" height="6.8"/>
  <rect class="band-mark" x="276.0" y="92.6" width="6.8" height="6.8"/>
  <rect class="band-mark" x="278.2" y="84.9" width="6.8" height="6.8"/>
  <text class="fig-note" x="70.5" y="170" text-anchor="middle">two straight cuts</text>
  <text class="fig-note" x="230.5" y="170" text-anchor="middle">one smooth curve</text>
</svg>
```

```html figure=nobend
<svg viewBox="0 0 300 184" role="img" aria-label="The hidden space of the XOR network with the step removed, with axes h1 across and h2 up. A dashed diagonal line runs from bottom left to top right. On it, in order: the square from (0, 0) at (-0.5, -1.5), both triangles from (0, 1) and (1, 0) at (0.5, -0.5), and the square from (1, 1) at (1.5, 0.5). The triangles sit between the two squares. A short straight cut crosses the diagonal once, between the triangles and the upper square, so the lower square ends up on the triangles' side.">
  <style>.nobend-mark { fill: var(--muted); } .nobend-diag { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .nobend-axis { fill: none; stroke: var(--line); } .nobend-cut { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">without the step</text>
  <rect class="fig-box" x="8.5" y="24.5" width="283" height="148" rx="4"/>
  <path class="nobend-axis" d="M14 76.5 H286 M60.5 30 V130"/>
  <text class="fig-note" x="284" y="71" text-anchor="end">h<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="66" y="40">h<tspan dy="3">2</tspan></text>
  <path class="nobend-diag" d="M16.5 164.5 L148.5 32.5"/>
  <path class="nobend-cut" d="M86.5 58.5 L118.5 90.5"/>
  <rect class="nobend-mark" x="35.1" y="139.1" width="6.8" height="6.8"/>
  <path class="nobend-mark" d="M76.5 94.3 L80.7 101.9 L72.3 101.9 Z"/>
  <path class="nobend-mark" d="M88.5 94.3 L92.7 101.9 L84.3 101.9 Z"/>
  <rect class="nobend-mark" x="123.1" y="51.1" width="6.8" height="6.8"/>
  <text class="fig-note" x="48" y="146">from 0,0</text>
  <text class="fig-note" x="98" y="102">from 0,1 and 1,0</text>
  <text class="fig-note" x="138" y="58">from 1,1</text>
  <text class="fig-text" x="176" y="136">a straight cut</text>
  <text class="fig-text" x="176" y="150">crosses it once</text>
</svg>
```
