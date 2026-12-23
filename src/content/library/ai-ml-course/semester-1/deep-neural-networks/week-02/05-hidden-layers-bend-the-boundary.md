---
title: "How hidden layers bend the boundary"
date: 2026-11-01
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "A hidden layer moves every input point to new coordinates, where one straight cut may be able to split the classes."
---

A single [perceptron](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/) draws one straight line. That line divides the input space into two sides, one for each class. For some problems, one straight line is enough. For [XOR](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/), it is not: no single line puts the four corners on the right sides.

The fix, as that earlier post showed, is a [hidden layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/) whose neurons pass their sums through an [activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/). But what does bending some sums have to do with drawing a better boundary? Nothing obvious, until you look at what the hidden layer does to the points themselves. It moves them.

## The hidden layer as a map stage

Think of a network with one hidden layer in three parts. The input is a point, say $(x_1, x_2)$. The hidden layer takes that point and produces a new list of numbers, one per hidden neuron. The output neuron reads only those new numbers and draws one straight line in the space they describe. It never sees the original inputs.

If the hidden layer has $m$ neurons, each input point becomes a list of $m$ numbers. Those $m$ numbers are new coordinates for the same point. The output neuron's job is simple: draw a single flat cut in that new coordinate system. The hidden layer's job is harder: put the classes where a flat cut can split them.

```figure
pipeline
A chain from input to hidden layer to output neuron, showing what each stage does.
```

In code, the hidden layer is a `map` stage: each record becomes a record with new fields. The output neuron is a boolean test on those new fields.

## New coordinates for old points

A record is a point whose feature values are its coordinates (a reminder from the [perceptron post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/)). New features can be computed from old ones. Take the point $(2, 3)$. Square each coordinate: $(4, 9)$. Add the product $2 \times 3 = 6$ as a third value: $(4, 9, 6)$. Each computed feature is one more coordinate. With $m$ computed features, the point lives in $m$ dimensions.

This is often called **projecting** the data to a new space. The exact word is mapping. A projection, in mathematics, goes to the same number of dimensions or fewer.

The input itself does not change. Its [**representation**](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/), the list of numbers that describes it, does. Data that no line can split in the input space may be split by a flat cut in the new space.

Here is a question before the picture. Imagine squares clustered near the centre of a plane and triangles arranged in a ring around them. What one number, computed from $x_1$ and $x_2$, would tell them apart?

The squared distance from the centre: $x_1^2 + x_2^2$. Squares near the centre have small values, all below 0.64 in this example. Triangles far from the centre have large values, all at least 2.4. Any flat cut between those two numbers works. A cut at height 1.6 is one.

```figure
ring
Left, the input plane with squares inside a ring of triangles. Right, the same points lifted to the height x1 squared plus x2 squared, seen from the side, with a flat cut at 1.6.
```

The original 2 coordinates became 3: $x_1$, $x_2$, and the height $x_1^2 + x_2^2$. In three dimensions, one neuron draws a flat [plane](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/) instead of a line. The flat cut at height 1.6 is that plane.

There is no guarantee that new coordinates will help. They can leave the classes as mixed as before. Complex data may need many more than three or four dimensions. The hope is that the points become [**linearly separable**](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/), splittable by one flat cut. Training adjusts the move as far as the network and the data allow.

In [linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/08-polynomial-regression-and-basis-functions/) (a later post), a person picks new columns by hand, such as $x^2$ or $\log x$ (which needs $x > 0$), and the model fits a straight line to them. A hidden layer does the same thing, but its new coordinates come from its weights, so training picks them.

## XOR with one hidden layer

[XOR](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) gives 1 when exactly one of two inputs is 1. Two hidden neurons are enough to solve it. Every neuron in this network is a step neuron: it gives 1 (it **fires**) when its sum is 0 or more, and gives 0 otherwise (a reminder from the [perceptron post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/)).

```figure
xornet
The XOR network with two inputs, two hidden neurons (OR and AND), and one output neuron. All input weights are 1. Output weights are 1 from h1 and minus 1 from h2, with bias minus 0.5.
```

The network computes:

$$
\begin{aligned}
h_1 &= \text{step}(
  x_1 + x_2 - 0.5) \\
h_2 &= \text{step}(
  x_1 + x_2 - 1.5) \\
\hat{y} &= \text{step}(
  h_1 - h_2 - 0.5)
\end{aligned}
$$

Here $x_1$ and $x_2$ are the inputs, $h_1$ and $h_2$ are the outputs of the two hidden neurons, and $\hat{y}$ is the network's answer.

The first hidden neuron $h_1$ has [OR weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/) 1, 1 and bias $-0.5$. The second, $h_2$, has [AND weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/) 1, 1 and bias $-1.5$. The output says 1 only when $h_1$ fires and $h_2$ does not: at least one input is 1, but not both. That is XOR. To see why the numbers work: $h_1$ alone contributes $1 - 0.5 = 0.5$ to the output sum, enough to fire. A firing $h_2$ takes 1 off, bringing the sum to $-0.5$, which does not fire.

Before looking at the full table, try this: work out $h_1$, $h_2$, and $\hat{y}$ for the corner $(1, 1)$.

**Step 1: the hidden layer.** Feed each corner's inputs into the two sums, then apply the step.

| Corner | sums of $h_1$, $h_2$ | $(h_1, h_2)$ |
| --- | --- | --- |
| (0, 0) | $-0.5$, $-1.5$ | (0, 0) |
| (0, 1) | $0.5$, $-0.5$ | (1, 0) |
| (1, 0) | $0.5$, $-0.5$ | (1, 0) |
| (1, 1) | $1.5$, $0.5$ | (1, 1) |

**Step 2: the output neuron.** It reads only $(h_1, h_2)$.

| $(h_1, h_2)$ | output sum | $\hat{y}$ |
| --- | --- | --- |
| (0, 0) | $0 - 0 - 0.5$<br>$= -0.5$ | 0 |
| (1, 0), two corners | $1 - 0 - 0.5$<br>$= 0.5$ | 1 |
| (1, 1) | $1 - 1 - 0.5$<br>$= -0.5$ | 0 |

XOR wants 0, 1, 1, 0 for the four corners in order. All four are right.

These weights were set by hand, to show that a working network exists. Finding them by training is [backpropagation](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/), the backward pass that works out how each weight should change. A later post [explains it](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/), and another [works it by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/). Other weights solve XOR too: a later post shows [another XOR network](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/01-what-a-hidden-layer-adds/).

Why two hidden neurons, not one? One hidden step neuron produces either 0 or 1 from one straight line. The output reads only that number, so it can keep the two sides, swap them, or give both the same answer, but it can never bend the line. This holds when the output reads only the hidden neuron, and not the inputs as well.

## The corners in both spaces

The pair $(h_1, h_2)$ is each corner's new coordinates. Drawing both spaces side by side shows the move.

```figure
xorspaces
Triangles are the corners where XOR gives 1, squares where it gives 0. Left, the input space: no line splits them. Right, the hidden space where both triangles land at (1, 0), and a diagonal output line separates them from the two squares.
```

Only one corner actually moves: $(0, 1)$ goes to $(1, 0)$, landing on top of the other triangle. The squares keep their coordinates.

The output line comes from setting the output sum to zero: $h_1 - h_2 - 0.5 = 0$. Solving for $h_2$ (the same technique as in the [perceptron post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/), drawing a line from its equation): $h_2 = h_1 - 0.5$. It has slope 1 and crosses the $h_1$ axis at 0.5. Both squares sit on its upper left, where the answer is 0. The triangles' shared point sits on its lower right, where the answer is 1.

### Trying different thresholds

The demo below shows the same network, with one slider for each hidden threshold. Neuron $h_1$ fires when $x_1 + x_2$ reaches the first threshold, and $h_2$ fires when it reaches the second. The bias of each neuron is minus its threshold. The sliders go from $-0.5$ to 2.5 in steps of 0.1.

The left panel shows the input space: a solid line for $h_1$'s boundary, a dashed line for $h_2$'s, and the band where the network says 1 shaded. The right panel shows the hidden space with the output line, which stays fixed. Below: one row per corner, showing where it lands, what the network says, and what XOR wants. A wrong corner is drawn as an outline.

It starts with thresholds 0.5 and 2.5. No corner's sum reaches 2.5, so $h_2$ never fires and the network behaves like one OR neuron: 3 of 4 right, with $(1, 1)$ wrong. That corner lands on the triangles' point.

Try moving $h_2$'s slider down until all four corners are right. Then: how far can each slider go before a corner turns wrong?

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

The answer: $h_1$'s threshold can be anything above 0 and up to 1. $h_2$'s threshold can be anything above 1 and up to 2. The reason is that the four corners produce sums of 0, 1, 1, and 2. For $h_1$ to work, it must stay off at sum 0 and fire at sum 1, so its threshold must be in that range. For $h_2$, it must stay off at sum 1 and fire at sum 2. A sum equal to the threshold is enough to fire. Many settings solve XOR, just as many settings solve AND.

## Back in the input space, the boundary is bent

To see the output neuron's line in the input space, ask: for every input point, on which side of the line do its hidden coordinates land?

For the XOR network, $\hat{y} = 1$ when $h_1$ fires and $h_2$ does not. That means $x_1 + x_2$ must be at least 0.5 (so $h_1$ fires) and less than 1.5 (so $h_2$ stays off). Check a few points: $(0.2, 0.2)$ has sum 0.4, giving $h = (0, 0)$, answer 0. $(0.5, 0.5)$ has sum 1.0, giving $h = (1, 0)$, answer 1. $(0.9, 0.9)$ has sum 1.8, giving $h = (1, 1)$, answer 0.

The boundary is two parallel lines, $x_1 + x_2 = 0.5$ and $x_1 + x_2 = 1.5$. The band between them answers 1.

```figure
band
Left, the XOR band between two parallel lines. Right, two interleaved crescents with a smooth curve between them, the kind of boundary a network with more hidden neurons can draw.
```

One straight line in the hidden space has become a boundary in the input space that is not one straight line. This is a **nonlinear** or curved [**decision boundary**](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/): a boundary that is not a single straight line or flat surface. A decision boundary is the border between the regions assigned to each class.

The same thing happens in the ring example: the flat cut at height 1.6 becomes the circle $x_1^2 + x_2^2 = 1.6$ in the input plane, with radius $\sqrt{1.6} \approx 1.26$.

The XOR boundary is made of straight pieces, and the output jumps from 0 to 1, because the step function jumps. A smooth activation such as the [sigmoid](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/), a smooth step from 0 to 1, makes the output change gradually and allows the boundary to curve. More hidden neurons give more pieces to bend with. More hidden layers bend the bends again. That is how shapes like the two moons in the right panel come within reach.

A deeper result, the universal approximation theorem, says this: one hidden layer with a bend such as the sigmoid, enough neurons, and an output that is a plain weighted sum, can come as close as wanted to any continuous function over a bounded range of inputs (a range including its ends). The theorem says such a network exists. It does not say how many neurons are needed, nor that training will find the right weights.

## The bend matters, not the number of dimensions

The new space has as many dimensions as the layer has neurons. That can be more than the input (the ring lift went from 2 to 3), the same (the XOR network goes from 2 to 2), or fewer. The XOR network succeeds because of the step function, not because of the dimension count.

To see why, take the step out. Let each hidden neuron pass its sum on unchanged. Where do the four corners land?

Without the step, $h_1 = x_1 + x_2 - 0.5$ and $h_2 = x_1 + x_2 - 1.5$.

| Corner | $(h_1, h_2)$, no step |
| --- | --- |
| (0, 0) | $(-0.5, -1.5)$ |
| (0, 1) and (1, 0) | $(0.5, -0.5)$ |
| (1, 1) | $(1.5, 0.5)$ |

Notice that $h_2$ is always exactly 1 less than $h_1$. All four points lie on the line $h_2 = h_1 - 1$, with the two triangles between the two squares.

```figure
nobend
The hidden space without the step function. All four corners lie on one diagonal, in the order square, triangles, square. A straight cut crosses the diagonal once, leaving one square on the wrong side.
```

A straight line crosses that diagonal at most once (unless it is the diagonal itself). So it cannot put the triangles on one side and both squares on the other. No choice of output weights and bias helps.

With the old output weights, the output sum is $h_1 - h_2 - 0.5$, which equals $0.5$ for every point. The network says 1 everywhere: 2 of 4 right.

This generalizes. A hidden layer without a bend, no matter how many neurons it has, produces weighted sums of weighted sums, which is just one weighted sum plus a constant. The boundary in the input space is still at most one flat cut: a straight line for two inputs. (There can also be no boundary at all, as with the old output weights just now.) This is [the same collapse](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) that stacked linear layers produce.

One more thing: nothing is projected back to the input space. The network runs forward only, point in, hidden coordinates, one output. The bent boundary in the input space is the set of input points whose hidden coordinates land on the edge between the output neuron's two answers. With steps, that is where the answer switches. The output lives in a space of its own: a class or a number, not a point of the input space.

## The whole network as a chain

Most real data is nonlinear in this sense: no single flat cut is enough. So the bend is needed.

A network is linear models one after another, with a bend after each. Each hidden layer takes weighted sums of the layer before (the linear model), applies the bend, and passes on new coordinates. With three hidden layers:

$$
\begin{aligned}
\mathbf{h}_1 &= f_1(\mathbf{x}) \\
\mathbf{h}_2 &= f_2(\mathbf{h}_1) \\
\mathbf{h}_3 &= f_3(\mathbf{h}_2) \\
\hat{y} &= f_4(\mathbf{h}_3)
\end{aligned}
$$

Bold $\mathbf{h}_1$ means all the values of hidden layer 1 (the whole list of that layer's outputs). Earlier, plain $h_1$ meant one specific neuron. $\mathbf{x}$ is all the inputs. $f_1$ through $f_4$ each represent one layer: its own weighted sums and bend. Texts often write one letter $f$ for every layer, but each still means a different function.

Each layer reads only the one before it. Through the chain, it depends on all earlier layers. This is [why the architecture is called feedforward](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/).

A **multilayer perceptron** (MLP) is a feedforward network that is fully connected, with one or more hidden layers. Fully connected means every neuron reads every value of the layer before it. The XOR network is a very small one. The name comes from the [perceptron](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/), but hidden neurons usually have a smooth or ReLU bend, not the step.

## Does a network turn nonlinear data into linear data?

For a neural network used to classify: yes, as a picture. The pattern is linear model, bend, linear model, bend, again and again. The output layer draws a flat boundary in the space of the last hidden layer. So the network moves the data until it is linearly separable, as far as it can, then splits it. It is still called a nonlinear model, because the function from input to output is not a straight line.

For machine learning in general, the answer is no. Many models are nonlinear from the start, with no linear stage:

- A [decision tree](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) uses learned, nested yes-or-no questions, like nested `if` / `else`. Each question tests one feature against a threshold, cutting the input space into boxes. A [later post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) covers them in full, including their boundary.
- [K-nearest neighbours](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) takes a vote of the $k$ nearest stored points.

What all trained models share: each is a function from inputs to an answer. Most are chosen by making an error measure small. A network uses gradient descent on its loss. A decision tree picks each split so that the groups it makes are purer, each holding mostly one class. One exception is k-nearest neighbours, which fits nothing and keeps every row.

## Parametric and non-parametric models

What does training fix?

A **parametric model** has a number of parameters set by its form, before any data is seen. Training adjusts their values, not their count. A perceptron with two inputs has 3 parameters (two weights and one bias), whether it trains on four rows or four million.

A **non-parametric model** has no fixed count. What it holds can grow with the data. The name does not mean "no parameters." A decision tree trained on more rows has room for more splits. K-nearest neighbours keeps every row.

A tree's splits are learned from the data. The person sets [**hyperparameters**](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), settings [chosen before training](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/).

**Parametric:**

| Model | Learned | The person sets |
| --- | --- | --- |
| Perceptron | weights, bias | learning rate |
| Linear regression | weight per column, bias | which columns |
| Neural network | all weights and biases | layers, neurons, kind of bend, learning rate |

**Non-parametric:**

| Model | Learned | The person sets |
| --- | --- | --- |
| Decision tree | splits: how many, feature, threshold | depth limit |
| k-nearest neighbours | nothing, stores the rows | $k$ |

This split is not the same as [instance-based against model-based](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/). K-nearest neighbours is instance-based and non-parametric. A decision tree is model-based (it answers from the tree, without the original rows) and still non-parametric.

A detail: a greatest depth puts a cap on a tree's size. Depth 4 with yes-or-no splits allows at most $1 + 2 + 4 + 8 = 15$ splits. The tree is still called non-parametric because which splits it learns, and how many up to that cap, come from the data. A neural network is parametric, even though its parameters can number in the millions.

## When a network is worth it

Ordinary machine learning can do many of the same jobs. A [threshold turns any regression output into classes](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/). So why a network?

Networks tend to do better on nonlinear patterns in data with very many features, given enough data. A large table might have a few thousand columns. A colour image at $224 \times 224$ pixels has $224 \times 224 \times 3 = 150{,}528$ numbers: one per pixel per [colour channel, each a feature](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/). Patterns [spread across many of them](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/).

A network is worth considering when:

- The input has very many dimensions: raw sensor readings, pixels, sound.
- The data is noisy, with many errors in it.
- The output is a class, a number, or a list of numbers.
- The form of the function from input to output is unknown.
- Nobody needs to read why the model answered as it did. A network is a black box: the data holds no right answers for the hidden values, so they cannot be checked against it.

Tasks that fit: speech recognition, image classification, financial prediction.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $x_1$, $x_2$ | "x one", "x two": the inputs |
| $m$ | "m": number of hidden neurons, which equals the number of new coordinates |
| $h_1$, $h_2$ | "h one", "h two": outputs of the two hidden neurons |
| $\text{step}(z)$ | "step of z": 1 when $z \ge 0$, else 0 |
| $\hat{y}$ | "y hat": the network's answer |
| $\mathbf{x}$ | "x", bold: all the inputs as one list |
| $\mathbf{h}_1$, $\mathbf{h}_2$ | "h one", "h two", bold: all the values of hidden layer 1, of layer 2 |
| $f_1$, $f_2$ | "f one", "f two": what a whole layer does, its sums and bend |

## What to remember

- A hidden layer gives every input point new coordinates, one per hidden neuron. The output neuron draws one flat cut in those coordinates.
- Moving the data carries no guarantee. The hope is linearly separable classes, and training adjusts the move.
- XOR: one hidden layer of two neurons. $h_1$ = OR (bias $-0.5$), $h_2$ = AND (bias $-1.5$), $\hat{y} = \text{step}(h_1 - h_2 - 0.5)$.
- A straight line in the hidden space becomes a bent boundary in the input space. More neurons and more layers make more complex boundaries possible.
- The bend does the work, not the number of dimensions. Without an activation function, any number of hidden neurons still gives at most one straight boundary.
- Parametric: number of parameters fixed by the form. Non-parametric (such as a decision tree or k-nearest neighbours): can grow with the data.

## Test yourself

1. Change the bias of $h_2$ from $-1.5$ to $-2.5$ in the XOR network. Trace the four corners through the network. Which corner is now wrong, and where does it land in the hidden space?

2. A different network: $h_1 = \text{step}(x_1 - x_2 - 0.5)$, $h_2 = \text{step}(x_2 - x_1 - 0.5)$, $\hat{y} = \text{step}(h_1 + h_2 - 0.5)$. Where does each corner land? Is it XOR?

3. In the ring figure, the flat cut is moved to height 4. What shape is the boundary in the input plane? Which side is the point $(1, 1.5)$ on?

4. Two inputs, 100 hidden neurons with no activation function, a step at the output. Can it learn XOR? Why?

5. Parametric or non-parametric, and what does training set? (a) [Logistic regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) on 5 features: one neuron, weighted sum through a sigmoid. (b) K-nearest neighbours, $k = 7$. (c) Decision tree, greatest depth 4. (d) Fully connected network: 2 inputs, 4 hidden neurons, 1 output. Count the parameters.

6. From memory: draw the XOR input space and hidden space, the corners in each, where each goes, and the output line.

> **Answers.**
>
> 1. The sums for $h_2$ become $-2.5$, $-1.5$, $-1.5$, $-0.5$, so $h_2 = 0$ for every corner. Then $\hat{y} = \text{step}(h_1 - 0.5) = h_1$, which is OR. The corner $(1, 1)$ gives 1, but XOR wants 0. It lands at $(1, 0)$, on the same point as the two triangles, so no output line could separate it from them.
>
> 2. $(0, 0)$: both sums $-0.5$, lands $(0, 0)$, gives 0. $(1, 0)$: sums $0.5$ and $-1.5$, lands $(1, 0)$, gives 1. $(0, 1)$: sums $-1.5$ and $0.5$, lands $(0, 1)$, gives 1. $(1, 1)$: both sums $-0.5$, lands $(0, 0)$, gives 0. Yes, it is XOR. This time the two squares share a point, and the triangles are on two different points.
>
> 3. The boundary is a circle of radius 2 around the centre: $x_1^2 + x_2^2 = 4$. The height of $(1, 1.5)$ is $1 + 2.25 = 3.25$, which is below 4, so it is inside the circle, on the squares' side.
>
> 4. No. Each hidden value is a weighted sum of the inputs plus a constant. The output's sum is a weighted sum of those, which simplifies to one weighted sum of $x_1$ and $x_2$ plus a constant. That is at most one straight line in the input space, and no straight line splits XOR. In the 100-dimensional hidden space, all points lie on a flat piece of at most two dimensions (a flat copy of the input square), and no flat cut splits XOR there either.
>
> 5. (a) Parametric: 5 weights and a bias, 6 numbers. (b) Non-parametric: training stores the rows, the person sets $k$. (c) Non-parametric: training picks the splits, up to the depth allowed. (d) Parametric: $2 \times 4 + 4 \times 1 = 12$ weights, $4 + 1 = 5$ biases, 17 in all.
>
> 6. Input space: squares at $(0, 0)$ and $(1, 1)$, triangles at $(0, 1)$ and $(1, 0)$. Hidden space: $(0, 0)$ stays at $(0, 0)$, both triangles land together at $(1, 0)$, $(1, 1)$ stays at $(1, 1)$. Output line: $h_1 - h_2 = 0.5$, a diagonal between $(1, 0)$ and the two squares.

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
