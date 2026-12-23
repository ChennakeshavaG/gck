---
title: "Choosing activation functions: slopes, the vanishing gradient and ReLU"
date: 2026-12-06
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Why sigmoid shrinks the gradient at every layer, how ReLU avoids it, and what can go wrong with each choice."
---

[Backpropagation](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/) carries the error from the output back to every weight, one layer at a time. At each hidden neuron, the error coming back is multiplied by a weight and by the slope of that neuron's activation function. So the activation function decides two things: the bend that lets a network [fit curves instead of straight lines](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/), and how much of the error survives each layer on the way back. The second one can decide whether a deep network learns at all.

A plain deep network with the sigmoid in every hidden layer: the first layers barely learn. Replace the sigmoid with ReLU: they usually do. That difference, and the reasoning behind it, is what this post is about.

## Four functions and their slopes

Recall $z$, the value that goes into the activation function: a neuron's weighted sum plus bias. Three activations are [already familiar](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/): the sigmoid squeezes $z$ into the range 0 to 1, tanh squeezes it into $-1$ to 1, and ReLU ($\max(0, z)$) keeps positive values and turns negative ones into 0.

The fourth is **leaky ReLU**: a ReLU with a small slope on the negative side.

$$
\begin{aligned}
&\text{LeakyReLU}(z) \\
&= \begin{cases}
z & \text{if } z > 0 \\
\alpha z & \text{if } z \le 0
\end{cases}
\end{aligned}
$$

Here $\alpha$ is a small positive fixed number, usually 0.01. At $z = -2$, leaky ReLU gives $-0.02$, where ReLU gives 0.

The figure below shows all four: each function on top, its slope underneath, with all four slopes drawn on the same scale from 0 to 1. Notice the sigmoid's slope never rises above 0.25. The tanh's slope reaches 1 only at $z = 0$ and drops quickly. ReLU and leaky ReLU both have a slope of exactly 1 for every positive $z$.

```figure
slopes
Four activation functions and their slopes, all on the same scale from 0 to 1.
```

The leaky ReLU's negative side is drawn with a slope of 0.1 so it can be seen; the real value used in practice is 0.01.

Here are the properties side by side. Sigmoid and tanh never quite reach the ends of their ranges.

| Property | Sigmoid | Tanh |
| --- | --- | --- |
| Range | 0 to 1 | $-1$ to 1 |
| Zero-centred | no | yes |
| Has a slope | yes | yes |
| Vanishing gradient | strong | moderate |
| Cost | high | high |
| Typical use | output layer | hidden layers |

| Property | ReLU | Leaky ReLU |
| --- | --- | --- |
| Range | 0 and up | any value |
| Zero-centred | no | nearer than ReLU |
| Has a slope | not at 0 | not at 0 |
| Vanishing gradient | no, for $z > 0$ | no, for $z > 0$ |
| Cost | low | low |
| Typical use | hidden layers | hidden layers |

The "no" in the vanishing-gradient row is about the slope only: it is 1 on the positive side. Weights can still shrink the error. For leaky ReLU on its negative side, the slope is $\alpha$, which is small but never zero.

### Zero-centred, and why it matters

A **zero-centred** activation spreads its outputs on both sides of 0. Tanh does this; the sigmoid does not, since its outputs are always positive.

Why it matters involves a fact from [backpropagation](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/). Each neuron has an error term $d$, which measures how much the loss changes when that neuron's $z$ changes. Rule 3 says: the gradient of a weight equals the output it multiplies, times the $d$ of the neuron it feeds into.

Suppose every output from the previous layer is positive (as it always is with the sigmoid). Then every weight into one neuron gets a gradient with the same sign as that neuron's $d$. In one update step they all rise together or all fall together. (Weights fed by an output of exactly 0, which is possible with ReLU, stay put.) When some weights should rise and others should fall, the optimiser can only get there in a zig-zag of steps, which is slower.

This is exactly true for a single training example. Averaged over a mini-batch, $d$ can differ in sign between examples, so the gradients can differ in sign too. The effect is weaker but not gone.

Tanh outputs values of both signs, so weights into one neuron can move in different directions in one step. Leaky ReLU's positive side can be large and its negative side is tiny, so it falls between ReLU and tanh. It is sometimes marked as zero-centred, because its range runs below 0.

### The other rows

ReLU and leaky ReLU have a corner at $z = 0$, so the slope is not defined at that one point: they are not **differentiable** there. The sigmoid and tanh have a slope everywhere. Code picks a value by convention: 0 for ReLU, $\alpha$ for leaky ReLU. In practice, an exact zero is rare.

The cost row: the sigmoid and tanh each require an exponential, which takes many machine operations. ReLU needs one comparison. Leaky ReLU needs a comparison and at most one multiplication.

The vanishing-gradient row comes from the slopes, which we look at next.

## The slopes backpropagation multiplies

The slope of a function $f$ at $z$ is written $f'(z)$, read "f prime of z". The slope of the sigmoid, [derived earlier](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/), and of tanh ([derived in a later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/)):

$$
\begin{aligned}
\sigma'(z) &= \sigma(z)\,
\bigl(1 - \sigma(z)\bigr) \\
\tanh'(z) &= 1 - \tanh^2(z)
\end{aligned}
$$

$$
\text{ReLU}'(z) = \begin{cases}
1 & \text{if } z > 0 \\
0 & \text{if } z \le 0
\end{cases}
$$

Here $\sigma(z)$ is the sigmoid's output, and $\tanh^2(z)$ means $\tanh(z)$ squared. Leaky ReLU: the same as ReLU, with $\alpha$ in place of 0. The values at $z = 0$ for ReLU and leaky ReLU are the conventions mentioned above.

Both the sigmoid and tanh slopes use the function's own output, which is already computed during the forward pass. If a sigmoid neuron's output is $h$, its slope is $h(1 - h)$. If a tanh neuron's output is $h$, its slope is $1 - h^2$. No new exponential is needed. ReLU's slope depends only on the sign of $z$.

Each layer uses the slope of its own activation function. If the hidden layers use tanh and the output layer uses the sigmoid with output $o$, the hidden neurons use $1 - h^2$ and the output neuron uses $o(1 - o)$.

Here are the slopes at a few values of $z$:

| $z$ | $\sigma'(z)$ | $\tanh'(z)$ |
| --- | --- | --- |
| $-2$ | 0.105 | 0.071 |
| 0 | 0.25 | 1 |
| 1 | 0.197 | 0.420 |
| 2 | 0.105 | 0.071 |

ReLU at the same four values of $z$: 0, 0 (by convention), 1, 1.

The sigmoid's slope is at most 0.25, reached at $z = 0$. The tanh's slope is at most 1, also at $z = 0$, but it falls fast: by $z = 2$ it is already smaller than the sigmoid's. The two slopes cross at about $z = 1.7$ (and again at $-1.7$). ReLU's slope is exactly 1 for every positive $z$, however large.

## The vanishing gradient in a worked network

Consider the [2-3-2-1 network from the previous post](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/), with the sigmoid everywhere. Layer A (layer $[1]$) has three neurons $a_1, a_2, a_3$. Layer B (layer $[2]$) has two neurons $b_1, b_2$. The output $o$ is layer $[3]$.

```figure
shrink
Size of the error term d at every neuron, on a log scale. Each layer back is roughly ten times smaller.
```

These are sizes, without their signs. The output neuron's $d$ is 0.0836. In layer B the values are 0.0125 and 0.0062. In layer A they are 0.0011, 0.0003 and 0.0019. Roughly a factor of ten smaller at each layer back, and this is a network with only two hidden layers.

Where does this shrinking come from? Rule 2 of backpropagation: a hidden neuron's $d$ equals the carried error (each next-layer $d$ times the weight that joins it to this neuron, added up) times the neuron's own slope.

Walk through $b_1$. It has one outgoing connection to $o$, with weight $W^{[3]}_{11} = 0.6$, and its output is 0.504.

$$
\begin{aligned}
\text{carried} &= -0.0836 \times 0.6 \\
&= -0.0501 \\
\text{slope} &= 0.504 \times 0.496 \\
&= 0.250 \\
d_{b_1} &= -0.0501 \times 0.250 \\
&= -0.0125
\end{aligned}
$$

(The carried error is computed from the unrounded $d$, $-0.083571$.) One step back cost a factor of $0.6 \times 0.25 = 0.15$. In this network every weight is at most 0.6 in absolute value, every sigmoid slope is at most 0.25, and each layer has only a few neurons. So every step back shrinks $d$ well below its previous size. Layer A shrinks again by roughly another factor of ten.

The condition matters: large weights, or sums over many neurons, can offset the small slope. A sigmoid slope of 0.25 needs a factor of 4 from the weights just to break even.

By Rule 3, the gradient of a weight equals $d$ times the value the weight multiplies. A small $d$ means a small gradient, which means a small update. Layer A's weight gradients are all below 0.0015 in absolute value. The two output weights have gradients of 0.042 and 0.044.

This is the **vanishing gradient** ([sketched earlier](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/)): the gradient becomes so small in the early layers that their weights barely change. The gradient is still computed at every step, and it is correct. It is simply too small to matter. After many epochs the first layers are still near their random starting values.

The effect on the loss: it falls very slowly or stops falling, because the layers that should turn the raw input into useful features are not learning.

## Many layers: a product of slopes

To see why the problem gets worse with depth, consider the simplest deep case: a chain with one neuron per layer. Each step back multiplies the signal by one weight times one slope. After $n$ steps back, the signal is a product of $n$ such factors. (A wide layer adds up many paths, each a product like this. A [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/) handles the full case with whole weight matrices.)

Set every weight to 1, so only the slopes matter.

The sigmoid at its steepest, every neuron at $z = 0$: the fraction left after $n$ steps back is $0.25^n$.

| Steps back | $0.25^n$ |
| --- | --- |
| 5 | 0.001 |
| 10 | $9.5 \times 10^{-7}$ |
| 20 | $9.1 \times 10^{-13}$ |
| 40 | $8.3 \times 10^{-25}$ |

This is the sigmoid's best case for these weights. Away from $z = 0$ the slopes are smaller, so the signal shrinks faster still.

Now set every neuron to $z = 1$ and pass back through ten layers.

```figure
ten
Signal remaining at each of ten layers, on a log scale. Every neuron at z = 1, every weight 1. The highlighted bar is what the first layer receives.
```

The first layer receives: sigmoid $0.197^{10} = 8.6 \times 10^{-8}$. Tanh $0.420^{10} = 1.7 \times 10^{-4}$. ReLU $1^{10} = 1$, all of it. In the figure and the demo, 8.6e-8 means $8.6 \times 10^{-8}$.

Tanh keeps about 2,000 times as much as the sigmoid here. Near $z = 0$, tanh shrinks less because its slope is up to four times larger. But tanh still shrinks at any $z$ other than exactly 0. Beyond about $z = 1.7$ in either direction, its slope drops below the sigmoid's. That is why the table above calls tanh's vanishing gradient "moderate."

ReLU, on its active side: times exactly 1. The slopes take nothing away.

### Try it yourself

Before using the demo below, try to answer this: how many sigmoid layers (every neuron at $z = 0$, every weight 1) does it take until the first layer gets less than a millionth of the original signal?

The demo below runs the same calculation for any depth and any $z$. Every weight is 1 and every neuron is at the same $z$. Three rows of bars show the signal at each layer on a log scale, with the first layer on the left (orange) and the output side on the right. The number on each row is the value that reaches the first layer. Use the sliders to change the number of layers (1 to 20, starting at 10) and the value of $z$ (0 to 3, starting at 1). The $z$ slider moves the sigmoid and tanh only; ReLU is taken on its active side ($z > 0$), where the slope is always 1.

```js canvas title="How much of the signal reaches each layer going back" size=340x418 hide-code
// How much of the error signal reaches each layer going back, for three
// activation functions. Every weight is 1, and every neuron sits at the
// same z, so each layer multiplies the signal by that function's slope.
// Bars are on a log scale: the top line is 1, the bottom line 1e-16.
var depth = 10;                  // layers the signal passes back through
var z = 1;                       // where every neuron sits
var DMIN = 1, DMAX = 20, ZMIN = 0, ZMAX = 3, ZSTEP = 0.1;
var FLOOR = 16;                  // decades shown below 1
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', BAR = '#7895d8', OFF = '#4a4e5c', FIRST = '#f2a65a';
//
function sigmoid(v) { return 1 / (1 + Math.exp(-v)); }
var FUNCS = [
  { name: 'sigmoid', slope: function (v) { var s = sigmoid(v); return s * (1 - s); } },
  { name: 'tanh', slope: function (v) { var t = Math.tanh(v); return 1 - t * t; } },
  // ReLU on its active side (z above 0): the slope is 1.
  { name: 'ReLU (z > 0)', slope: function () { return 1; } },
];
//
// Layout, in canvas units.
var BL = 14, BR = 290;           // bar area, left and right
var ROW_TOP = [8, 102, 196];     // top of each row
var BAR_TOP = 26, BAR_H = 56;    // bars sit under the row's title line
var TRACK_D = 340, TRACK_Z = 392, TL = 40, TR = 300;
//
function fmt(v) {
  if (v >= 0.01) return v.toFixed(3);
  if (v < Math.pow(10, -FLOOR)) return 'below 1e-' + FLOOR;
  return v.toExponential(1);
}
//
function row(k) {
  var fn = FUNCS[k], y0 = ROW_TOP[k], s = fn.slope(z);
  var top = y0 + BAR_TOP, base = top + BAR_H;
  var first = Math.pow(s, depth);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText(fn.name + '  slope ' + s.toFixed(3), BL, y0 + 14);
  ctx.textAlign = 'right';
  ctx.fillStyle = FIRST;
  ctx.fillText('first: ' + fmt(first), 336, y0 + 14);
  // Guides at 1, 1e-8 and 1e-16, labelled on the right.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.setLineDash([2, 3]);
  ctx.beginPath();
  ctx.moveTo(BL, top + 0.5); ctx.lineTo(BR, top + 0.5);
  ctx.moveTo(BL, top + BAR_H / 2 + 0.5); ctx.lineTo(BR, top + BAR_H / 2 + 0.5);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = DIM;
  ctx.beginPath(); ctx.moveTo(BL, base + 0.5); ctx.lineTo(BR, base + 0.5); ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('1', BR + 6, top + 4);
  ctx.fillText('1e-8', BR + 6, top + BAR_H / 2 + 4);
  ctx.fillText('1e-16', BR + 6, base + 4);
  // One bar per layer: the first hidden layer on the left, the layer
  // next to the output on the right.
  var slot = (BR - BL) / depth, bw = Math.max(2, slot * 0.7);
  for (var i = 0; i < depth; i++) {
    var back = depth - i;                    // layers passed back
    var v = Math.pow(s, back);
    var dec = v > 0 ? Math.log(v) / Math.LN10 : -999;
    var hgt = Math.max(0, (dec + FLOOR) / FLOOR) * BAR_H;
    ctx.fillStyle = i === 0 ? FIRST : BAR;
    ctx.fillRect(BL + i * slot + (slot - bw) / 2, base - hgt, bw, hgt);
  }
}
//
function slider(y, frac, label) {
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.textAlign = 'left';
  ctx.fillText(label, TL - 26, y - 16);
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, y); ctx.lineTo(TR, y); ctx.stroke();
  ctx.fillStyle = FIRST;
  ctx.beginPath(); ctx.arc(TL + frac * (TR - TL), y, 9, 0, Math.PI * 2); ctx.fill();
}
//
function draw() {
  ctx.clearRect(0, 0, w, h);
  for (var k = 0; k < 3; k++) row(k);
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('first layer', BL, 300);
  ctx.textAlign = 'right';
  ctx.fillText('output side', BR, 300);
  slider(TRACK_D, (depth - DMIN) / (DMAX - DMIN), 'layers back: ' + depth);
  slider(TRACK_Z, (z - ZMIN) / (ZMAX - ZMIN), 'z of every neuron: ' + z.toFixed(1));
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
// Each slider takes touches in a band 52 units tall around its track.
function which(pos) {
  if (Math.abs(pos.y - TRACK_D) < 26) return 'd';
  if (Math.abs(pos.y - TRACK_Z) < 26) return 'z';
  return null;
}
function setFrom(pos) {
  var f = Math.max(0, Math.min(1, (pos.x - TL) / (TR - TL)));
  if (active === 'd') depth = Math.round(DMIN + f * (DMAX - DMIN));
  else z = Math.round((ZMIN + f * (ZMAX - ZMIN)) / ZSTEP) * ZSTEP;
}
//
var active = null, lastTouch = 0;
function press(e) {
  active = null; // a new touch never inherits an old drag
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  var s = which(pos);
  if (!s) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  active = s;
  setFrom(pos);
  draw();
}
function move(e) {
  if (!active) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setFrom(getPos(e));
  draw();
}
function release() { active = null; }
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

The answer: 10 layers. At $z = 0$ the sigmoid's slope is 0.25, and $0.25^{10} = 9.5 \times 10^{-7}$ (nine layers leave $3.8 \times 10^{-6}$, still above a millionth). Try setting $z = 0$: tanh's slope is 1 there, so it matches the active ReLU. Then slide $z$ up to 2 and watch tanh's row collapse: its slope at $z = 2$ is 0.071, and after ten layers that leaves $3.1 \times 10^{-12}$.

Real weights matter too. Weights below 1 in absolute value shrink the signal further, and weights above 1 can make it grow (more on this below). A [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/) does the same kind of product with the sizes of whole weight matrices: 0.8 from the weights, 0.25 from the sigmoid, 0.2 per layer, through a network of four layers with weights. Its demo fixes the slopes and varies the weights; this one does the other way round.

### Three standard remedies

There are three standard ways to reduce the vanishing gradient: use ReLU (next), choose starting weights carefully (discussed with the exploding gradient below), and normalization, which rescales the values passed between layers during training. Normalization is only named here; it appears again in the [next post's table of training problems](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/#diagnosing-training).

Each reduces the problem. None is a guarantee at every depth.

## Why ReLU helps

On the active side ($z > 0$), ReLU's slope is exactly 1. The neuron passes its carried error on unchanged. So the activation shrinks nothing. That is the reason it avoids the vanishing gradient. The weights still multiply, but the activation itself contributes a factor of 1.

ReLU is also cheap: both the function and its slope need only one comparison, no exponential. That makes training faster, but the cheapness has nothing to do with the vanishing gradient.

### Sparse activation

For a given input, many ReLU neurons output exactly 0. This is called **sparse activation**. Why: weights and biases can be negative, so $z$ is often negative, and ReLU turns every negative $z$ into 0. The zeros are in the activations (a layer's outputs for a particular input), not in the weights. Which neurons are zero changes with the input. Sparse activation is thought to give a more efficient representation. A loose comparison: in the brain, only some neurons fire for a given stimulus.

```figure
sparse
A layer of six ReLU neurons. Three are active for this input; three output exactly zero.
```

The figure also shows ReLU's limit: where $z$ is negative, the slope is 0, so for that input no error passes back through the neuron. For a single input this is harmless, as long as other inputs switch the neuron on, so that its weights learn from those.

## The dying ReLU, and leaky ReLU

The trouble starts when a neuron is off for every input.

Consider a ReLU neuron with weights 0.5 and 0.5, bias $-3$, and both inputs between 0 and 1. The largest possible $z$ is $0.5 + 0.5 - 3 = -2$. The smallest is $-3$. It is negative for every input.

So the output is 0, the slope is 0, $d = 0$ by Rule 2, and the gradient of every weight and of the bias is 0 by Rule 3, on every example. Gradient descent never changes them.

```figure
dead
ReLU and leaky ReLU over the band of z values this neuron gets. The shaded band is every z from -3 to -2. ReLU has slope 0 there; leaky ReLU still slopes (drawn as 0.1 so it can be seen, really 0.01).
```

This is the **dying ReLU** problem. Such a neuron is called dead: it outputs 0, so it also adds nothing to the network.

A dead neuron never recovers if its inputs do not change. This is the case in the first hidden layer, whose inputs are the data. In a later layer the inputs are outputs of a layer that is still learning, so $z$ can become positive again, though there is no guarantee.

How it can happen: one large update, often from a learning rate that is too high, pushes the bias far negative.

Leaky ReLU fixes this. With $\alpha = 0.01$, the same stuck neuron has a slope of 0.01 on every input. Its $d$ is one hundredth of the carried error. That is small, but not zero. The weights still move, and $z$ can climb back above 0.

Two relatives of leaky ReLU exist for the same reason:

- **PReLU** (parametric ReLU): leaky ReLU where $\alpha$ is learned during training, like a weight.
- **ELU** (exponential linear unit): outputs $z$ for $z > 0$ and $\alpha(e^z - 1)$ for $z \le 0$, levelling off at $-\alpha$. The usual $\alpha = 1$ removes the corner at 0.

A [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/) works through a ReLU neuron switched off for one input, in numbers. Being off for one input is not the same as being dead.

## Different layers, different functions

Activation functions are chosen per layer. The hidden layers and the output layer serve different purposes, and [sigmoid](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) or [softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) at the output does not mean the hidden layers must use it.

```figure
mix
A network with ReLU in both hidden layers and softmax at the output.
```

The output activation is chosen by the task, because the output must have the right form:

- Identity (no activation, output = $z$): a plain number, for regression.
- Sigmoid: a probability of one class, for a two-class problem.
- Softmax: probabilities over several classes, adding to 1.
- Each is paired with its loss function, covered in the [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/).

The hidden layers are chosen by how well the gradient passes through:

| Hidden layers | When to use |
| --- | --- |
| ReLU | the default: fast, slope 1 when active |
| Leaky ReLU | deep networks; no dead neurons |
| Tanh | small networks; zero-centred |
| Sigmoid | seldom; keep it for a two-class output |

| Hidden layers | Be careful when |
| --- | --- |
| ReLU | very deep: neurons can die |
| Leaky ReLU | rarely a problem; a safe choice |
| Tanh | very deep: gradient vanishes |
| Sigmoid | any deep network: it saturates |

ReLU's caution is about dying, not vanishing. In a very deep network, more neurons can die. Leaky ReLU or ELU lowers that risk.

Tanh works fine with one or two hidden layers: a product of two slopes is seldom tiny. In a deep network, those slopes multiply as in the demo above.

**Saturates** ([met before for a classifier](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/#settings-and-a-checklist-for-classifiers)): $z$ far from 0, the curve is flat at 0 or 1 (for tanh, at $-1$ or 1), and the slope is close to 0. The sigmoid at $z = 4$ has a slope of just 0.018.

The sigmoid in hidden layers has three faults: it saturates, its slope is at most 0.25 even at its steepest, and its outputs are all positive (not zero-centred).

The usual advice: ReLU in hidden layers. Leaky ReLU or ELU in very deep ones. Sigmoid or tanh in hidden layers only when there is a specific reason.

## When gradients grow instead

The product of many factors can also grow. If the factor is above 1 in absolute value at each step back, the error grows exponentially. This happens with large weights. An active ReLU neuron with weight 1.5: the factor per layer is $1 \times 1.5$. After 20 steps: $1.5^{20} \approx 3{,}325$.

For the sigmoid in a one-neuron chain, the weights need to be above 4 in absolute value to make the product grow, since $4 \times 0.25 = 1$.

```figure
grow
Signal over 20 layers at three per-layer factors: 0.5 shrinks to about a millionth, 1 stays flat, 1.5 grows to 3325.
```

The **exploding gradient**: early layers get enormous gradients. One update throws their weights far off. The loss jumps instead of falling. Soon numbers overflow to infinity or become NaN ("not a number"). A calculation that breaks down like this is numerically unstable, a topic covered in the [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/#diagnosing-training).

**Gradient clipping** caps the length of the gradient before each update. Let $g$ be the gradient (all its numbers as one vector), $\lvert g \rvert$ its length, and $c$ the chosen limit:

$$
g \leftarrow \frac{c}{\lvert g \rvert}\, g
\quad \text{if } \lvert g \rvert > c
$$

The direction is kept; the length becomes $c$. At or under the limit, $g$ is unchanged. Example: $g = (3, 4)$, length 5, limit 1: becomes $(0.6, 0.8)$, length 1.

The second fix is careful starting weights: their size is chosen so that each layer's factor stays close to 1. This helps against both vanishing and exploding, at the start of training. The usual ways are in the [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/).

### Degradation: a third problem of very deep networks

**Degradation**: past some depth, adding layers to a plain network can make the training error higher. This is not overfitting (overfitting means low training error but high error on new data). Very deep plain networks are simply harder to optimise. The cause is sometimes attributed to vanishing gradients, but degradation has been seen even when gradients remain a healthy size.

The fix: **residual connections**, also called skip connections ([mentioned before](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/)). These are shortcuts that add a block's input to its output, so the block can pass its input through unchanged. They are covered in full, with ResNet, in a [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/).

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $z$ | "z": a neuron's weighted sum plus bias, the input of its activation |
| $f'(z)$ | "f prime of z": slope of the activation function at $z$ |
| $\sigma(z)$, $\sigma'(z)$ | "sigma of z", "sigma prime of z": the sigmoid, its slope |
| $h$, $o$ | "h", "o": output of a hidden neuron, of the output neuron |
| $\alpha$ | "alpha": the small slope of leaky ReLU for negative $z$ |
| $d$, $d_{b_1}$ | "d", "d of b 1": error term of a neuron, slope of the loss by its $z$ |
| $W^{[3]}_{11}$ | "W 1 1 of layer 3": the weight into neuron 1 of layer 3, from neuron 1 of the layer before |
| $n$ | "n": the number of steps back |
| $g$, $c$ | "g", "c": the whole gradient as one vector, the limit used in clipping |

## What to remember

- Backpropagation multiplies the error by weights and an activation slope at every layer it passes back through.
- Slopes: sigmoid $\sigma(1 - \sigma)$, at most 0.25. Tanh $1 - \tanh^2$, at most 1, only at $z = 0$. ReLU: 1 for $z > 0$, else 0. Leaky ReLU: 1 or a small $\alpha$.
- Vanishing gradient: many factors below 1 in absolute value, early layers' gradients become tiny, those layers barely learn. In the worked network: roughly ten times smaller per layer.
- ReLU avoids it because its slope is exactly 1 on the active side. Cheapness is about speed only.
- Dead ReLU: $z$ negative for every input, so output, slope, and gradients are all 0. Leaky ReLU keeps a small slope, so it can recover.
- Hidden layers: ReLU by default, leaky ReLU in deep networks, tanh in small ones, not the sigmoid. Output: identity, sigmoid or softmax, chosen by the task.
- Factors above 1: gradients can explode. Fixes: clipping, careful starting weights. Very deep plain networks also degrade. Fix: residual connections.

## Test yourself

1. At $z = -1$ and $z = 2$: what are $\sigma$, $\sigma'$, $\tanh'$, ReLU, and ReLU's slope?

2. Signal back through 5 sigmoid layers, one neuron each, every neuron at its steepest, every weight 1. What fraction is left? What if ReLU (active side) replaces the sigmoid?

3. What activation would you choose for each case? (a) Hidden layers of a 30-layer network. (b) Output layer, 3 classes, one correct per example. (c) Output layer, house price. (d) Hidden layer of a network with one hidden layer.

4. "ReLU avoids the vanishing gradient because its derivative is cheap to compute." What is wrong with this sentence?

5. ReLU neuron, weights 1 and $-2$, bias $-0.5$, inputs can be anything from 0 to 1. Is it dead? What gradient do its weights get? What changes with leaky ReLU ($\alpha = 0.01$)?

6. Sigmoid neuron, output 0.9, carried error 0.02. Find the slope and $d$, without computing an exponential.

7. Sketch from memory the slopes of the sigmoid and of ReLU, on one scale from 0 to 1. What is the highest value of each?

> **Answers.**
>
> 1. $z = -1$: $\sigma = 0.269$. $\sigma' = 0.269 \times 0.731 = 0.197$. $\tanh(-1) = -0.762$, $\tanh' = 1 - 0.580 = 0.420$. ReLU: 0, slope 0. $z = 2$: $\sigma = 0.881$. $\sigma' = 0.881 \times 0.119 = 0.105$. $\tanh(2) = 0.964$, $\tanh' = 1 - 0.929 = 0.071$. ReLU: 2, slope 1.
>
> 2. $0.25^5 = 0.00098$, about a thousandth. With ReLU: $1^5 = 1$, all of it.
>
> 3. (a) ReLU, or leaky ReLU if many neurons die. Not sigmoid or tanh: slopes multiply over 30 layers. (b) Softmax: three probabilities adding to 1. (c) Identity: any number. (d) Tanh or ReLU, both work. One hidden layer: vanishing is little concern.
>
> 4. The reason ReLU avoids the vanishing gradient is that its slope is exactly 1 for $z > 0$, so the error is passed back unchanged. Cheap is true too, and makes training faster. But a cheap slope of 0.25 would still shrink the gradient.
>
> 5. $z = x_1 - 2x_2 - 0.5$. Largest at $x_1 = 1, x_2 = 0$: $z = 0.5$. So $z > 0$ for some inputs: not dead. There the slope is 1 and the weights learn. Where $z \le 0$: gradient 0 for that input. (Dead only if the data holds no input with $x_1 - 2x_2 > 0.5$.) With leaky ReLU: slope 0.01 in place of 0 on those inputs, so a small gradient from them too.
>
> 6. Slope: $0.9 \times (1 - 0.9) = 0.09$. $d = 0.02 \times 0.09 = 0.0018$. The slope is [read off the output](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/), no exponential needed.
>
> 7. Sigmoid: a low bell centred on $z = 0$, peak 0.25, near 0 by $z = \pm 4$ (0.018). ReLU: 0 for every negative $z$, jumps to 1 for every positive $z$.

## Figures

```html figure=slopes
<svg viewBox="0 0 300 300" role="img" aria-label="Four activation functions in a 2 by 2 grid, z from -3 to 3. Each panel shows the function on top and its slope underneath, on one shared slope scale from 0 to 1. Sigmoid: an S from 0 to 1; its slope is a low bell with a peak of 0.25 at z = 0. Tanh: an S from -1 to 1; its slope is a bell with a peak of 1 at z = 0, falling to near 0 by z = 2. ReLU: 0 for negative z, then a straight line; its slope is 0 for negative z and 1 for positive z. Leaky ReLU: a small negative slope for negative z, then a straight line; its slope is 0.1 for negative z, drawn large to be seen, and 1 for positive z.">
  <style>.slopes-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .slopes-s { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1.5; } .slopes-guide { fill: none; stroke: var(--muted); stroke-opacity: 0.6; stroke-dasharray: 2 3; } .slopes-jump { fill: none; stroke: var(--accent); stroke-dasharray: 2 2; }</style>
  <text class="fig-text" x="32" y="17">sigmoid</text>
  <text class="fig-note" x="148" y="17" text-anchor="end">0 to 1</text>
  <rect class="fig-box" x="32.5" y="26.5" width="116" height="60" rx="3"/>
  <path class="slopes-guide" d="M32 42 H148 M32 82 H148"/>
  <path class="fig-line" d="M32 62 H148 M90 26 V86"/>
  <path class="slopes-c" d="M32 61.1 L33.9 61 L35.9 60.9 L37.8 60.7 L39.7 60.6 L41.7 60.5 L43.6 60.3 L45.5 60.2 L47.5 60 L49.4 59.8 L51.3 59.6 L53.3 59.4 L55.2 59.2 L57.1 58.9 L59.1 58.6 L61 58.4 L62.9 58 L64.9 57.7 L66.8 57.4 L68.7 57 L70.7 56.6 L72.6 56.2 L74.5 55.8 L76.5 55.4 L78.4 54.9 L80.3 54.4 L82.3 54 L84.2 53.5 L86.1 53 L88.1 52.5 L90 52 L91.9 51.5 L93.9 51 L95.8 50.5 L97.7 50 L99.7 49.6 L101.6 49.1 L103.5 48.6 L105.5 48.2 L107.4 47.8 L109.3 47.4 L111.3 47 L113.2 46.6 L115.1 46.3 L117.1 46 L119 45.6 L120.9 45.4 L122.9 45.1 L124.8 44.8 L126.7 44.6 L128.7 44.4 L130.6 44.2 L132.5 44 L134.5 43.8 L136.4 43.7 L138.3 43.5 L140.3 43.4 L142.2 43.3 L144.1 43.1 L146.1 43 L148 42.9"/>
  <text class="fig-note" x="28" y="46" text-anchor="end">1</text>
  <text class="fig-note" x="28" y="86" text-anchor="end">-1</text>
  <rect class="fig-box" x="32.5" y="96.5" width="116" height="40" rx="3"/>
  <path class="slopes-guide" d="M32 101.2 H148"/>
  <path class="fig-line" d="M90 96 V136"/>
  <path class="slopes-s" d="M32 136 L32 134.4 L33.9 134.3 L35.9 134.1 L37.8 133.9 L39.7 133.8 L41.7 133.6 L43.6 133.3 L45.5 133.1 L47.5 132.9 L49.4 132.6 L51.3 132.3 L53.3 132.1 L55.2 131.8 L57.1 131.5 L59.1 131.1 L61 130.8 L62.9 130.5 L64.9 130.1 L66.8 129.8 L68.7 129.5 L70.7 129.2 L72.6 128.9 L74.5 128.6 L76.5 128.3 L78.4 128 L80.3 127.8 L82.3 127.6 L84.2 127.5 L86.1 127.4 L88.1 127.3 L90 127.3 L91.9 127.3 L93.9 127.4 L95.8 127.5 L97.7 127.6 L99.7 127.8 L101.6 128 L103.5 128.3 L105.5 128.6 L107.4 128.9 L109.3 129.2 L111.3 129.5 L113.2 129.8 L115.1 130.1 L117.1 130.5 L119 130.8 L120.9 131.1 L122.9 131.5 L124.8 131.8 L126.7 132.1 L128.7 132.3 L130.6 132.6 L132.5 132.9 L134.5 133.1 L136.4 133.3 L138.3 133.6 L140.3 133.8 L142.2 133.9 L144.1 134.1 L146.1 134.3 L148 134.4 L148 136 Z"/>
  <text class="fig-note" x="28" y="105.2" text-anchor="end">1</text>
  <text class="fig-note" x="28" y="140" text-anchor="end">0</text>
  <text class="fig-text" x="94" y="113.2">max 0.25</text>
  <text class="fig-note" x="36" y="40">f(z)</text>
  <text class="fig-text" x="176" y="17">tanh</text>
  <text class="fig-note" x="292" y="17" text-anchor="end">-1 to 1</text>
  <rect class="fig-box" x="176.5" y="26.5" width="116" height="60" rx="3"/>
  <path class="slopes-guide" d="M176 42 H292 M176 82 H292"/>
  <path class="fig-line" d="M176 62 H292 M234 26 V86"/>
  <path class="slopes-c" d="M176 81.9 L177.9 81.9 L179.9 81.9 L181.8 81.8 L183.7 81.8 L185.7 81.7 L187.6 81.7 L189.5 81.6 L191.5 81.5 L193.4 81.4 L195.3 81.3 L197.3 81.1 L199.2 80.9 L201.1 80.7 L203.1 80.4 L205 80.1 L206.9 79.7 L208.9 79.2 L210.8 78.7 L212.7 78 L214.7 77.2 L216.6 76.3 L218.5 75.3 L220.5 74.1 L222.4 72.7 L224.3 71.2 L226.3 69.6 L228.2 67.8 L230.1 65.9 L232.1 64 L234 62 L235.9 60 L237.9 58.1 L239.8 56.2 L241.7 54.4 L243.7 52.8 L245.6 51.3 L247.5 49.9 L249.5 48.7 L251.4 47.7 L253.3 46.8 L255.3 46 L257.2 45.3 L259.1 44.8 L261.1 44.3 L263 43.9 L264.9 43.6 L266.9 43.3 L268.8 43.1 L270.7 42.9 L272.7 42.7 L274.6 42.6 L276.5 42.5 L278.5 42.4 L280.4 42.3 L282.3 42.3 L284.3 42.2 L286.2 42.2 L288.1 42.1 L290.1 42.1 L292 42.1"/>
  <text class="fig-note" x="172" y="46" text-anchor="end">1</text>
  <text class="fig-note" x="172" y="86" text-anchor="end">-1</text>
  <rect class="fig-box" x="176.5" y="96.5" width="116" height="40" rx="3"/>
  <path class="slopes-guide" d="M176 101.2 H292"/>
  <path class="fig-line" d="M234 96 V136"/>
  <path class="slopes-s" d="M176 136 L176 135.7 L177.9 135.6 L179.9 135.5 L181.8 135.4 L183.7 135.2 L185.7 135.1 L187.6 134.9 L189.5 134.6 L191.5 134.3 L193.4 134 L195.3 133.5 L197.3 133 L199.2 132.4 L201.1 131.7 L203.1 130.8 L205 129.7 L206.9 128.5 L208.9 127 L210.8 125.4 L212.7 123.5 L214.7 121.4 L216.6 119.1 L218.5 116.6 L220.5 113.9 L222.4 111.2 L224.3 108.6 L226.3 106.2 L228.2 104.2 L230.1 102.6 L232.1 101.6 L234 101.2 L235.9 101.6 L237.9 102.6 L239.8 104.2 L241.7 106.2 L243.7 108.6 L245.6 111.2 L247.5 113.9 L249.5 116.6 L251.4 119.1 L253.3 121.4 L255.3 123.5 L257.2 125.4 L259.1 127 L261.1 128.5 L263 129.7 L264.9 130.8 L266.9 131.7 L268.8 132.4 L270.7 133 L272.7 133.5 L274.6 134 L276.5 134.3 L278.5 134.6 L280.4 134.9 L282.3 135.1 L284.3 135.2 L286.2 135.4 L288.1 135.5 L290.1 135.6 L292 135.7 L292 136 Z"/>
  <text class="fig-note" x="172" y="105.2" text-anchor="end">1</text>
  <text class="fig-note" x="172" y="140" text-anchor="end">0</text>
  <text class="fig-note" x="288" y="113.2" text-anchor="end">max 1</text>
  <text class="fig-text" x="32" y="173">ReLU</text>
  <text class="fig-note" x="148" y="173" text-anchor="end">0 and up</text>
  <rect class="fig-box" x="32.5" y="182.5" width="116" height="60" rx="3"/>
  <path class="slopes-guide" d="M32 198 H148 M32 238 H148"/>
  <path class="fig-line" d="M32 218 H148 M90 182 V242"/>
  <path class="slopes-c" d="M32 218 L33.9 218 L35.9 218 L37.8 218 L39.7 218 L41.7 218 L43.6 218 L45.5 218 L47.5 218 L49.4 218 L51.3 218 L53.3 218 L55.2 218 L57.1 218 L59.1 218 L61 218 L62.9 218 L64.9 218 L66.8 218 L68.7 218 L70.7 218 L72.6 218 L74.5 218 L76.5 218 L78.4 218 L80.3 218 L82.3 218 L84.2 218 L86.1 218 L88.1 218 L90 218 L91.9 216 L93.9 214 L95.8 212 L97.7 210 L99.7 208 L101.6 206 L103.5 204 L105.5 202 L107.4 200 L109.3 198 L111.3 196 L113.2 194 L115.1 192 L117.1 190 L119 188 L120.9 186 L122.9 184 L124.8 182 L124.8 182"/>
  <text class="fig-note" x="28" y="202" text-anchor="end">1</text>
  <text class="fig-note" x="28" y="242" text-anchor="end">-1</text>
  <rect class="fig-box" x="32.5" y="252.5" width="116" height="40" rx="3"/>
  <path class="slopes-guide" d="M32 257.2 H148"/>
  <path class="fig-line" d="M90 252 V292"/>
  <path class="slopes-s" d="M32 292 V292 H90 V257.2 H148 V292 Z"/>
  <text class="fig-note" x="28" y="261.2" text-anchor="end">1</text>
  <text class="fig-note" x="28" y="296" text-anchor="end">0</text>
  <text class="fig-note" x="36" y="269.2">0 or 1</text>
  <text class="fig-text" x="176" y="173">leaky ReLU</text>
  <text class="fig-note" x="292" y="173" text-anchor="end">any</text>
  <rect class="fig-box" x="176.5" y="182.5" width="116" height="60" rx="3"/>
  <path class="slopes-guide" d="M176 198 H292 M176 238 H292"/>
  <path class="fig-line" d="M176 218 H292 M234 182 V242"/>
  <path class="slopes-c" d="M176 224 L177.9 223.8 L179.9 223.6 L181.8 223.4 L183.7 223.2 L185.7 223 L187.6 222.8 L189.5 222.6 L191.5 222.4 L193.4 222.2 L195.3 222 L197.3 221.8 L199.2 221.6 L201.1 221.4 L203.1 221.2 L205 221 L206.9 220.8 L208.9 220.6 L210.8 220.4 L212.7 220.2 L214.7 220 L216.6 219.8 L218.5 219.6 L220.5 219.4 L222.4 219.2 L224.3 219 L226.3 218.8 L228.2 218.6 L230.1 218.4 L232.1 218.2 L234 218 L235.9 216 L237.9 214 L239.8 212 L241.7 210 L243.7 208 L245.6 206 L247.5 204 L249.5 202 L251.4 200 L253.3 198 L255.3 196 L257.2 194 L259.1 192 L261.1 190 L263 188 L264.9 186 L266.9 184 L268.8 182 L268.8 182"/>
  <text class="fig-note" x="172" y="202" text-anchor="end">1</text>
  <text class="fig-note" x="172" y="242" text-anchor="end">-1</text>
  <rect class="fig-box" x="176.5" y="252.5" width="116" height="40" rx="3"/>
  <path class="slopes-guide" d="M176 257.2 H292"/>
  <path class="fig-line" d="M234 252 V292"/>
  <path class="slopes-s" d="M176 292 V288.5 H234 V257.2 H292 V292 Z"/>
  <text class="fig-note" x="172" y="261.2" text-anchor="end">1</text>
  <text class="fig-note" x="172" y="296" text-anchor="end">0</text>
  <text class="fig-note" x="180" y="269.2">0.1 or 1</text>
</svg>
```

```html figure=shrink
<svg viewBox="0 0 300 196" role="img" aria-label="The size of the error term d at each neuron of the 2-3-2-1 network, as bars on a log scale from 0.0001 to 0.1. Output o: 0.0836. Layer B: 0.0125 and 0.0062. Layer A, highlighted: 0.0011, 0.0003 and 0.0019. Each layer back is roughly ten times smaller.">
  <style>.shrink-bar { fill: var(--muted); fill-opacity: 0.45; } .shrink-a { fill: var(--accent); fill-opacity: 0.7; } .shrink-grid { fill: none; stroke: var(--muted); stroke-opacity: 0.5; stroke-dasharray: 2 3; }</style>
  <text class="fig-text" x="8" y="28">output</text>
  <text class="fig-note" x="86" y="28" text-anchor="end">o</text>
  <rect class="shrink-bar" x="92" y="18" width="146.1" height="12" data-value="146.1" data-dim="w"/>
  <text class="fig-note" x="242.1" y="28">0.0836</text>
  <text class="fig-text" x="8" y="60">layer B</text>
  <text class="fig-note" x="86" y="60" text-anchor="end">b1</text>
  <rect class="shrink-bar" x="92" y="50" width="104.9" height="12" data-value="104.9" data-dim="w"/>
  <text class="fig-note" x="200.9" y="60">0.0125</text>
  <text class="fig-note" x="86" y="78" text-anchor="end">b2</text>
  <rect class="shrink-bar" x="92" y="68" width="89.8" height="12" data-value="89.8" data-dim="w"/>
  <text class="fig-note" x="185.8" y="78">0.0062</text>
  <text class="fig-text" x="8" y="110">layer A</text>
  <text class="fig-note" x="86" y="110" text-anchor="end">a1</text>
  <rect class="shrink-a" x="92" y="100" width="53" height="12" data-value="53" data-dim="w"/>
  <text class="fig-note" x="149" y="110">0.0011</text>
  <text class="fig-note" x="86" y="128" text-anchor="end">a2</text>
  <rect class="shrink-a" x="92" y="118" width="24.4" height="12" data-value="24.4" data-dim="w"/>
  <text class="fig-note" x="120.4" y="128">0.0003</text>
  <text class="fig-note" x="86" y="146" text-anchor="end">a3</text>
  <rect class="shrink-a" x="92" y="136" width="63.5" height="12" data-value="63.5" data-dim="w"/>
  <text class="fig-note" x="159.5" y="146">0.0019</text>
  <path class="fig-line" d="M92 158 H242"/>
  <path class="fig-line" d="M92 158 V162"/>
  <text class="fig-note" x="92" y="174" text-anchor="middle">0.0001</text>
  <path class="fig-line" d="M142 158 V162"/>
  <text class="fig-note" x="142" y="174" text-anchor="middle">0.001</text>
  <path class="fig-line" d="M192 158 V162"/>
  <text class="fig-note" x="192" y="174" text-anchor="middle">0.01</text>
  <path class="fig-line" d="M242 158 V162"/>
  <text class="fig-note" x="242" y="174" text-anchor="middle">0.1</text>
  <text class="fig-note" x="167" y="190" text-anchor="middle">size of d, log scale</text>
</svg>
```

```html figure=ten
<svg viewBox="0 0 300 240" role="img" aria-label="Three rows of ten bars, one per layer: on the right the layer one step back from the output, on the left the first layer, ten steps back. Bar heights are on a log scale from 1 down to 0.00000001. Every neuron sits at z = 1 and every weight is 1. Sigmoid, slope 0.197 per layer: the bars fall to 8.6e-8 at the first layer. Tanh, slope 0.420: they fall to 1.7e-4. ReLU, slope 1: every bar stays at 1.">
  <style>.ten-bar { fill: var(--muted); fill-opacity: 0.45; } .ten-first { fill: var(--accent); fill-opacity: 0.7; } .ten-guide { fill: none; stroke: var(--muted); stroke-opacity: 0.5; stroke-dasharray: 2 3; }</style>
  <text class="fig-text" x="8" y="16">sigmoid</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">first layer gets 8.6e-8</text>
  <path class="ten-guide" d="M8 24.5 H292"/>
  <path class="fig-line" d="M8 64.5 H292"/>
  <rect class="ten-first" x="12" y="59.3" width="16" height="4.7" data-value="4.7" data-dim="h"/>
  <rect class="ten-bar" x="41" y="55.8" width="16" height="8.2" data-value="8.2" data-dim="h"/>
  <rect class="ten-bar" x="70" y="52.3" width="16" height="11.7" data-value="11.7" data-dim="h"/>
  <rect class="ten-bar" x="99" y="48.7" width="16" height="15.3" data-value="15.3" data-dim="h"/>
  <rect class="ten-bar" x="128" y="45.2" width="16" height="18.8" data-value="18.8" data-dim="h"/>
  <rect class="ten-bar" x="157" y="41.7" width="16" height="22.3" data-value="22.3" data-dim="h"/>
  <rect class="ten-bar" x="186" y="38.1" width="16" height="25.9" data-value="25.9" data-dim="h"/>
  <rect class="ten-bar" x="215" y="34.6" width="16" height="29.4" data-value="29.4" data-dim="h"/>
  <rect class="ten-bar" x="244" y="31.1" width="16" height="32.9" data-value="32.9" data-dim="h"/>
  <rect class="ten-bar" x="273" y="27.5" width="16" height="36.5" data-value="36.5" data-dim="h"/>
  <text class="fig-text" x="8" y="90">tanh</text>
  <text class="fig-note" x="292" y="90" text-anchor="end">first layer gets 1.7e-4</text>
  <path class="ten-guide" d="M8 98.5 H292"/>
  <path class="fig-line" d="M8 138.5 H292"/>
  <rect class="ten-first" x="12" y="116.8" width="16" height="21.2" data-value="21.2" data-dim="h"/>
  <rect class="ten-bar" x="41" y="115" width="16" height="23" data-value="23" data-dim="h"/>
  <rect class="ten-bar" x="70" y="113.1" width="16" height="24.9" data-value="24.9" data-dim="h"/>
  <rect class="ten-bar" x="99" y="111.2" width="16" height="26.8" data-value="26.8" data-dim="h"/>
  <rect class="ten-bar" x="128" y="109.3" width="16" height="28.7" data-value="28.7" data-dim="h"/>
  <rect class="ten-bar" x="157" y="107.4" width="16" height="30.6" data-value="30.6" data-dim="h"/>
  <rect class="ten-bar" x="186" y="105.5" width="16" height="32.5" data-value="32.5" data-dim="h"/>
  <rect class="ten-bar" x="215" y="103.7" width="16" height="34.3" data-value="34.3" data-dim="h"/>
  <rect class="ten-bar" x="244" y="101.8" width="16" height="36.2" data-value="36.2" data-dim="h"/>
  <rect class="ten-bar" x="273" y="99.9" width="16" height="38.1" data-value="38.1" data-dim="h"/>
  <text class="fig-text" x="8" y="164">ReLU</text>
  <text class="fig-note" x="292" y="164" text-anchor="end">first layer gets 1</text>
  <path class="ten-guide" d="M8 172.5 H292"/>
  <path class="fig-line" d="M8 212.5 H292"/>
  <rect class="ten-first" x="12" y="172" width="16" height="40" data-value="40" data-dim="h"/>
  <rect class="ten-bar" x="41" y="172" width="16" height="40" data-value="40" data-dim="h"/>
  <rect class="ten-bar" x="70" y="172" width="16" height="40" data-value="40" data-dim="h"/>
  <rect class="ten-bar" x="99" y="172" width="16" height="40" data-value="40" data-dim="h"/>
  <rect class="ten-bar" x="128" y="172" width="16" height="40" data-value="40" data-dim="h"/>
  <rect class="ten-bar" x="157" y="172" width="16" height="40" data-value="40" data-dim="h"/>
  <rect class="ten-bar" x="186" y="172" width="16" height="40" data-value="40" data-dim="h"/>
  <rect class="ten-bar" x="215" y="172" width="16" height="40" data-value="40" data-dim="h"/>
  <rect class="ten-bar" x="244" y="172" width="16" height="40" data-value="40" data-dim="h"/>
  <rect class="ten-bar" x="273" y="172" width="16" height="40" data-value="40" data-dim="h"/>
  <text class="fig-note" x="8" y="232">first layer</text>
  <text class="fig-note" x="292" y="232" text-anchor="end">output side</text>
</svg>
```

```html figure=sparse
<svg viewBox="0 0 300 192" role="img" aria-label="A layer of six ReLU neurons for one input. Their z values are 1.3, -0.4, 0.7, -2.1, -0.2 and 0.9. The three with positive z, highlighted, output 1.3, 0.7 and 0.9 and have slope 1. The three with negative z output exactly 0 and have slope 0, so for this input no gradient passes back through them.">
  <style>.sparse-on { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .sparse-off { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 3 2; }</style>
  <text class="fig-note" x="64" y="16" text-anchor="middle">z</text>
  <text class="fig-note" x="150" y="16" text-anchor="middle">ReLU</text>
  <text class="fig-note" x="222" y="16" text-anchor="middle">output</text>
  <text class="fig-note" x="276" y="16" text-anchor="middle">slope</text>
  <text class="fig-note" x="78" y="44" text-anchor="end">1.3</text>
  <path class="fig-line" d="M86 40 H139"/>
  <circle class="sparse-on" cx="150" cy="40" r="9"/>
  <path class="fig-line" d="M161 40 H200"/>
  <text class="fig-text" x="236" y="44" text-anchor="end">1.3</text>
  <text class="fig-note" x="276" y="44" text-anchor="middle">1</text>
  <text class="fig-note" x="78" y="68" text-anchor="end">-0.4</text>
  <path class="fig-line" d="M86 64 H139"/>
  <circle class="sparse-off" cx="150" cy="64" r="9"/>
  <path class="fig-line" d="M161 64 H200"/>
  <text class="fig-note" x="236" y="68" text-anchor="end">0</text>
  <text class="fig-note" x="276" y="68" text-anchor="middle">0</text>
  <text class="fig-note" x="78" y="92" text-anchor="end">0.7</text>
  <path class="fig-line" d="M86 88 H139"/>
  <circle class="sparse-on" cx="150" cy="88" r="9"/>
  <path class="fig-line" d="M161 88 H200"/>
  <text class="fig-text" x="236" y="92" text-anchor="end">0.7</text>
  <text class="fig-note" x="276" y="92" text-anchor="middle">1</text>
  <text class="fig-note" x="78" y="116" text-anchor="end">-2.1</text>
  <path class="fig-line" d="M86 112 H139"/>
  <circle class="sparse-off" cx="150" cy="112" r="9"/>
  <path class="fig-line" d="M161 112 H200"/>
  <text class="fig-note" x="236" y="116" text-anchor="end">0</text>
  <text class="fig-note" x="276" y="116" text-anchor="middle">0</text>
  <text class="fig-note" x="78" y="140" text-anchor="end">-0.2</text>
  <path class="fig-line" d="M86 136 H139"/>
  <circle class="sparse-off" cx="150" cy="136" r="9"/>
  <path class="fig-line" d="M161 136 H200"/>
  <text class="fig-note" x="236" y="140" text-anchor="end">0</text>
  <text class="fig-note" x="276" y="140" text-anchor="middle">0</text>
  <text class="fig-note" x="78" y="164" text-anchor="end">0.9</text>
  <path class="fig-line" d="M86 160 H139"/>
  <circle class="sparse-on" cx="150" cy="160" r="9"/>
  <path class="fig-line" d="M161 160 H200"/>
  <text class="fig-text" x="236" y="164" text-anchor="end">0.9</text>
  <text class="fig-note" x="276" y="164" text-anchor="middle">1</text>
  <text class="fig-note" x="150" y="186" text-anchor="middle">3 of 6 output exactly 0</text>
</svg>
```

```html figure=dead
<svg viewBox="0 0 300 150" role="img" aria-label="Two panels on the same scale, z from -4 to 2. Left, ReLU: a shaded band from z = -3 to z = -2 marks every z this neuron ever gets; there the curve is flat at 0, slope 0. Right, leaky ReLU: over the same band the curve still slopes slightly, so a small gradient gets through. The negative-side slope is drawn as 0.1 so it can be seen.">
  <style>.dead-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .dead-band { fill: var(--accent); fill-opacity: 0.2; } .dead-hot { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="24" y="14">ReLU</text>
  <rect class="fig-box" x="24.5" y="22.5" width="128" height="84" rx="3"/>
  <rect class="dead-band" x="45.3" y="23" width="21.3" height="83"/>
  <path class="fig-line" d="M24 82 H152 M109.3 22 V106"/>
  <path class="dead-c" d="M24 82 L26.1 82 L28.3 82 L30.4 82 L32.5 82 L34.7 82 L36.8 82 L38.9 82 L41.1 82 L43.2 82 L45.3 82 L47.5 82 L49.6 82 L51.7 82 L53.9 82 L56 82 L58.1 82 L60.3 82 L62.4 82 L64.5 82 L66.7 82 L68.8 82 L70.9 82 L73.1 82 L75.2 82 L77.3 82 L79.5 82 L81.6 82 L83.7 82 L85.9 82 L88 82 L90.1 82 L92.3 82 L94.4 82 L96.5 82 L98.7 82 L100.8 82 L102.9 82 L105.1 82 L107.2 82 L109.3 82 L111.5 79 L113.6 76 L115.7 73 L117.9 70 L120 67 L122.1 64 L124.3 61 L126.4 58 L128.5 55 L130.7 52 L132.8 49 L134.9 46 L137.1 43 L139.2 40 L141.3 37 L143.5 34 L145.6 31 L147.7 28 L149.9 25 L152 22"/>
  <path class="dead-hot" d="M45.3 82 L66.7 82"/>
  <text class="fig-text" x="24" y="122">slope 0</text>
  <text class="fig-text" x="164" y="14">leaky ReLU</text>
  <rect class="fig-box" x="164.5" y="22.5" width="128" height="84" rx="3"/>
  <rect class="dead-band" x="185.3" y="23" width="21.3" height="83"/>
  <path class="fig-line" d="M164 82 H292 M249.3 22 V106"/>
  <path class="dead-c" d="M164 94 L166.1 93.7 L168.3 93.4 L170.4 93.1 L172.5 92.8 L174.7 92.5 L176.8 92.2 L178.9 91.9 L181.1 91.6 L183.2 91.3 L185.3 91 L187.5 90.7 L189.6 90.4 L191.7 90.1 L193.9 89.8 L196 89.5 L198.1 89.2 L200.3 88.9 L202.4 88.6 L204.5 88.3 L206.7 88 L208.8 87.7 L210.9 87.4 L213.1 87.1 L215.2 86.8 L217.3 86.5 L219.5 86.2 L221.6 85.9 L223.7 85.6 L225.9 85.3 L228 85 L230.1 84.7 L232.3 84.4 L234.4 84.1 L236.5 83.8 L238.7 83.5 L240.8 83.2 L242.9 82.9 L245.1 82.6 L247.2 82.3 L249.3 82 L251.5 79 L253.6 76 L255.7 73 L257.9 70 L260 67 L262.1 64 L264.3 61 L266.4 58 L268.5 55 L270.7 52 L272.8 49 L274.9 46 L277.1 43 L279.2 40 L281.3 37 L283.5 34 L285.6 31 L287.7 28 L289.9 25 L292 22"/>
  <path class="dead-hot" d="M185.3 91 L206.7 88"/>
  <text class="fig-text" x="164" y="122">slope 0.01</text>
  <text class="fig-note" x="8" y="146">band: every z this neuron gets</text>
</svg>
```

```html figure=mix
<svg viewBox="0 0 300 212" role="img" aria-label="A network drawn left to right: an input layer of 3 nodes, two hidden layers of 4 nodes each labelled ReLU, and an output layer of 3 nodes, highlighted, labelled softmax. Every node is joined to every node of the next layer. An arrow under the network points forward.">
  <style>.mix-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .mix-out { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .mix-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; }</style>
  <defs><marker id="mix-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="mix-wire" d="M48.8 64.3 L111.2 52.7 M48.8 67.7 L111.2 79.3 M47.8 70.4 L112.2 106.6 M46.6 72.2 L113.4 134.8 M47.8 91.6 L112.2 55.4 M48.8 94.3 L111.2 82.7 M48.8 97.7 L111.2 109.3 M47.8 100.4 L112.2 136.6 M46.6 119.8 L113.4 57.2 M47.8 121.6 L112.2 85.4 M48.8 124.3 L111.2 112.7 M48.8 127.7 L111.2 139.3 M129 51 L191 51 M128.4 54.2 L191.6 77.8 M127.2 56.4 L192.8 105.6 M126 57.7 L194 134.3 M128.4 77.8 L191.6 54.2 M129 81 L191 81 M128.4 84.2 L191.6 107.8 M127.2 86.4 L192.8 135.6 M127.2 105.6 L192.8 56.4 M128.4 107.8 L191.6 84.2 M129 111 L191 111 M128.4 114.2 L191.6 137.8 M126 134.3 L194 57.7 M127.2 135.6 L192.8 86.4 M128.4 137.8 L191.6 114.2 M129 141 L191 141 M208.8 52.9 L259.2 64.1 M207.5 56 L260.5 91 M206 57.7 L262 119.3 M208.8 79.1 L259.2 67.9 M208.8 82.9 L259.2 94.1 M207.5 86 L260.5 121 M207.5 106 L260.5 71 M208.8 109.1 L259.2 97.9 M208.8 112.9 L259.2 124.1 M206 134.3 L262 72.7 M207.5 136 L260.5 101 M208.8 139.1 L259.2 127.9"/>
  <circle class="mix-node" cx="40" cy="66" r="9"/>
  <circle class="mix-node" cx="40" cy="96" r="9"/>
  <circle class="mix-node" cx="40" cy="126" r="9"/>
  <text class="fig-note" x="40" y="172" text-anchor="middle">input</text>
  <circle class="mix-node" cx="120" cy="51" r="9"/>
  <circle class="mix-node" cx="120" cy="81" r="9"/>
  <circle class="mix-node" cx="120" cy="111" r="9"/>
  <circle class="mix-node" cx="120" cy="141" r="9"/>
  <text class="fig-text" x="120" y="20" text-anchor="middle">ReLU</text>
  <text class="fig-note" x="120" y="172" text-anchor="middle">hidden 1</text>
  <circle class="mix-node" cx="200" cy="51" r="9"/>
  <circle class="mix-node" cx="200" cy="81" r="9"/>
  <circle class="mix-node" cx="200" cy="111" r="9"/>
  <circle class="mix-node" cx="200" cy="141" r="9"/>
  <text class="fig-text" x="200" y="20" text-anchor="middle">ReLU</text>
  <text class="fig-note" x="200" y="172" text-anchor="middle">hidden 2</text>
  <circle class="mix-out" cx="268" cy="66" r="9"/>
  <circle class="mix-out" cx="268" cy="96" r="9"/>
  <circle class="mix-out" cx="268" cy="126" r="9"/>
  <text class="fig-text" x="268" y="20" text-anchor="middle">softmax</text>
  <text class="fig-note" x="268" y="172" text-anchor="middle">output</text>
  <path class="fig-line" d="M40 188 H268" marker-end="url(#mix-arrow)"/>
  <text class="fig-note" x="154" y="206" text-anchor="middle">forward</text>
</svg>
```

```html figure=grow
<svg viewBox="0 0 300 204" role="img" aria-label="The signal passed back through 20 layers, on a log scale from 0.0000001 to 10000, when every layer multiplies it by the same factor. Factor 0.5: it falls to about 0.000001. Factor 1: it stays at 1. Factor 1.5, highlighted: it grows to 3325.">
  <style>.grow-l { fill: none; stroke: var(--muted); stroke-width: 1.5; } .grow-hot { fill: none; stroke: var(--accent); stroke-width: 1.5; } .grow-grid { fill: none; stroke: var(--muted); stroke-opacity: 0.4; stroke-dasharray: 2 3; }</style>
  <path class="grow-grid" d="M44 152 H224"/>
  <text class="fig-note" x="40" y="156" text-anchor="end">1e-6</text>
  <path class="grow-grid" d="M44 110 H224"/>
  <text class="fig-note" x="40" y="114" text-anchor="end">0.001</text>
  <path class="grow-grid" d="M44 68 H224"/>
  <text class="fig-note" x="40" y="72" text-anchor="end">1</text>
  <path class="grow-grid" d="M44 26 H224"/>
  <text class="fig-note" x="40" y="30" text-anchor="end">1000</text>
  <path class="fig-line" d="M44 12 V166 H224"/>
  <text class="fig-note" x="44" y="180" text-anchor="middle">0</text>
  <text class="fig-note" x="134" y="180" text-anchor="middle">10</text>
  <text class="fig-note" x="224" y="180" text-anchor="middle">20</text>
  <text class="fig-note" x="134" y="196" text-anchor="middle">layers passed back</text>
  <path class="grow-l" d="M44 68 L53 72.2 L62 76.4 L71 80.6 L80 84.9 L89 89.1 L98 93.3 L107 97.5 L116 101.7 L125 105.9 L134 110.1 L143 114.4 L152 118.6 L161 122.8 L170 127 L179 131.2 L188 135.4 L197 139.6 L206 143.9 L215 148.1 L224 152.3"/>
  <text class="fig-note" x="228" y="156.3">x0.5: 1e-6</text>
  <path class="grow-l" d="M44 68 L53 68 L62 68 L71 68 L80 68 L89 68 L98 68 L107 68 L116 68 L125 68 L134 68 L143 68 L152 68 L161 68 L170 68 L179 68 L188 68 L197 68 L206 68 L215 68 L224 68"/>
  <text class="fig-note" x="228" y="72">x1: 1</text>
  <path class="grow-hot" d="M44 68 L53 65.5 L62 63.1 L71 60.6 L80 58.1 L89 55.7 L98 53.2 L107 50.7 L116 48.3 L125 45.8 L134 43.3 L143 40.9 L152 38.4 L161 36 L170 33.5 L179 31 L188 28.6 L197 26.1 L206 23.6 L215 21.2 L224 18.7"/>
  <text class="fig-text" x="228" y="22.7">x1.5: 3325</text>
</svg>
```
