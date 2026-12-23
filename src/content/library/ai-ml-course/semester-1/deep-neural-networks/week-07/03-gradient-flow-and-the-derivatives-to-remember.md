---
title: "How gradients shrink with depth, and the derivatives to remember"
date: 2026-12-13
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Why errors fade as they travel backward through layers, and the activation and loss derivatives that every backward pass needs."
---

In a [previous post](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/), we walked through a backward pass by hand: the error starts at the output and travels back one layer at a time, and each layer's weights learn from whatever error reaches them. That raises a question: how much of the error actually arrives at the early layers? If it shrinks along the way, the first layers barely learn at all.

This post works out that shrinking with one number per layer, so you can follow it at any depth. The second half collects the derivatives of the activations and the losses, the pieces every backward pass needs. There are only a handful, they are short, and they are worth knowing by heart.

## How big is the error in each layer?

Consider a network with four layers of weights: three hidden layers and an output layer (layer 4). The input layer holds $x$, computes nothing, and has no error. Layer 1 is the first hidden layer.

Suppose every layer uses a sigmoid activation, every weight matrix has a spectral norm of 0.8 (defined in a moment), every sigmoid slope is 0.25, and the size of the output's error is 1. The question: what size does the error have in layers 3, 2, and 1?

```figure
flow
A network with two inputs, three hidden layers and one output. Dashed arrows carry errors backward, each multiplied by 0.2. The error sizes are 1 at the output, 0.2, 0.04, and 0.008 at layer 1.
```

Recall that $\delta^{[l]}$ is the error of layer $l$: the slope of the loss with respect to that layer's weighted sums $z^{[l]}$, one number per neuron. The superscript $[l]$ is the layer number, not a power. (These errors and the three rules that use them were [introduced here](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/).)

Rule 2 says how to get layer $l-1$'s error from layer $l$'s:

$$
\begin{aligned}
c &= (W^{[l]})^\top \delta^{[l]} \\
\delta^{[l-1]} &= c \odot g'(z^{[l-1]})
\end{aligned}
$$

Here $c$ is the carried error. $W^{[l]}$ is the weight matrix into layer $l$. The transpose carries errors back along the same connections the forward pass used. $g'$ is the slope of layer $l-1$'s activation, and $\odot$ means multiply entry by entry.

So each step backward does two things: multiply by a weight matrix (transposed), then scale by the activation slopes. To follow the error's size through these steps, we need a way to measure how much a matrix stretches a vector.

### Size of a vector, size of a matrix

The size of a vector is its [length (norm)](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/), written $\lvert\delta\rvert$. The **spectral norm** of a matrix is the largest factor by which it can stretch any vector:

$$
\lVert W \rVert
= \max_{v \neq 0}
  \frac{\lvert Wv \rvert}{\lvert v \rvert}
$$

For example, take a matrix $W$ with 0.8 and 0.4 on the diagonal and zeros elsewhere. The vector $(1, 0)$ is stretched by 0.8, the vector $(0, 1)$ by 0.4, and every other vector by some factor between 0.4 and 0.8. The spectral norm is 0.8, the largest of those factors.

How do you find it? For a [symmetric matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/), the spectral norm is the largest eigenvalue, ignoring the sign. But weight matrices are seldom symmetric and often not even square ($W^{[1]}$ in the network above is 3 by 2). A non-square matrix has no eigenvalues at all.

For any real matrix, the spectral norm is the square root of the largest eigenvalue of $W^\top W$, which is always square and symmetric. This is the same number as the [largest singular value](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-05/05-low-rank-approximation-and-the-spectral-norm/).

One useful fact: $W$ and $W^\top$ have the same spectral norm. So the transpose in rule 2 stretches vectors by at most $\lVert W^{[l]} \rVert$.

### Rule 2 in sizes

Putting these together, the size of the error one layer back satisfies:

$$
\lvert\delta^{[l-1]}\rvert \le
  \lvert\delta^{[l]}\rvert
  \cdot \lVert W^{[l]} \rVert
  \cdot s
$$

Here $s$ is the largest slope of layer $l-1$'s activation. In this problem every neuron in a layer shares the same activation and the same worst-case slope. When slopes differ from neuron to neuron, taking the largest in size still gives a valid bound. This rule applies to activations that are applied to each neuron on its own (sigmoid, tanh, ReLU in the hidden layers).

The $\le$ is an upper bound, for two reasons. First, a matrix stretches most vectors by less than its spectral norm: the diagonal example stretches $(0, 1)$ by only 0.4. Second, 0.25 is the sigmoid's [largest slope, reached only at $z = 0$](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/#the-properties-and-the-slope-in-four-lines). Real slopes are smaller. So the actual error in each layer is this size or smaller. The numbers below represent the best case for a sigmoid network with these weights.

## The numbers, layer by layer

Each step back multiplies by $0.8 \times 0.25 = 0.2$. Taking the bound as if each error were as large as allowed:

| Layer | Calculation | Size |
| --- | --- | --- |
| 4 (output) | given | 1 |
| 3 | $1 \times 0.2$ | 0.2 |
| 2 | $0.2 \times 0.2$ | 0.04 |
| 1 | $0.04 \times 0.2$ | 0.008 |

Each row starts from the row above. Layer 3 uses $\lVert W^{[4]} \rVert$ and layer 3's own activation slope. Layer 2 uses $\lVert W^{[3]} \rVert$ and layer 2's slope, and so on.

After three steps back, only 0.8% of the output's error is left. Why does that matter? Rule 3 says the gradient of layer 1's weights is $\delta^{[1]}$ times the input. That carries the factor 0.008. With the same learning rate and the same input, layer 1's weights move 125 times less than an error of size 1 would move them ($1 / 0.008$).

Now imagine a network with 50 layers of weights. That means 49 steps back (one fewer than the number of layers):

$$
0.2^{49} \approx 5.6 \times 10^{-35}
$$

This is zero for any practical purpose. The first layers get almost no learning signal and stay near their random starting weights. This is the [vanishing gradient](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/), here as a number. In the activation post, a worked network's error fell about ten times per layer.

## Why the sigmoid, and what tanh and ReLU change

The factor per layer is weight norm times activation slope. Either one can make it small. The [largest slopes](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/) are: sigmoid 0.25, tanh 1 (at $z = 0$ only), ReLU 1 (for every $z > 0$).

```figure
factors
Three rows of bars on a log scale showing the error size in each layer. With sigmoid the error shrinks to 0.008 at layer 1. With tanh or ReLU it reaches 0.512. With ReLU and a weight norm of 1.5 it grows to 3.375.
```

| Row | Factor | Layer 1 |
| --- | --- | --- |
| sigmoid, norm 0.8 | 0.2 | 0.008 |
| tanh or ReLU, 0.8 | 0.8 | 0.512 |
| ReLU, norm 1.5 | 1.5 | 3.375 |

In the middle row: 0.8, 0.64, 0.512 ($0.8^3$). In the bottom row: 1.5, 2.25, 3.375 ($1.5^3$).

The weights matter as much as the slopes. A norm below 1 shrinks the error even when the slope is 1, only more slowly. Over 49 steps, $0.8^{49} \approx 1.8 \times 10^{-5}$. A norm above 1 with slope 1 means the error can grow. Over many layers, that is the [exploding gradient](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/).

A word of care: the factor is an upper bound. When it is below 1, the error must shrink. When it is above 1, the error can grow by at most that factor per layer, but it does not have to. The goal is a factor close to 1, so the error neither vanishes nor explodes. That is one condition for training a deep network well, though not the only one.

### Try it yourself

Before using the demo below, predict: what is the smallest weight norm at which 50 ReLU layers stop shrinking the error? And with sigmoid, does any norm in the slider's range save layer 1's error in a deep network?

The demo shows the size of the error in every layer as bars on a log scale, with layer 1 on the left (orange) and the output on the right. A bar hanging below the line for 1 means the error shrank; above means it grew. The text at the top shows the factor (norm times slope) and what layer 1 gets. You can switch between sigmoid, tanh, and ReLU, adjust the number of layers from 1 to 50, and slide the weight norm from 0.50 to 1.50. The slopes are fixed at each function's largest: 0.25, 1, and 1, so tanh and ReLU look the same here. This is the best case for sigmoid and tanh. (This differs from the demo in the [activation post](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/), which fixes the weights at 1 and varies $z$. This one fixes the slopes and varies the norm.)

```js canvas title="How the error's size changes going back" size=340x430 hide-code
// How the size of the error changes as it is passed back through the
// layers. Each layer back multiplies it by (weight norm) x (largest slope
// of the activation): 0.25 for sigmoid, 1 for tanh (at z = 0) and 1 for
// ReLU (active side). Bars are on a log scale, measured from the line for 1:
// a bar hanging down means the error shrank, a bar going up means it grew.
var layers = 4;                  // layers with weights; the last is the output
var norm = 0.8;                  // spectral norm of every weight matrix
var act = 0;                     // 0 sigmoid, 1 tanh, 2 ReLU
var ACTS = [
  { name: 'sigmoid', slope: 0.25 },
  { name: 'tanh', slope: 1 },
  { name: 'ReLU', slope: 1 },
];
var LMIN = 1, LMAX = 50, NMIN = 0.5, NMAX = 1.5, NSTEP = 0.05;
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', BAR = '#7895d8', OFF = '#4a4e5c', FIRST = '#f2a65a';
//
// Layout, in canvas units.
var PL = 14, PR = 280;           // plot area, left and right
var PT = 44, PB = 224;           // plot area, top and bottom
var BTN_Y = 262, BTN_H = 34, BTN_W = 96, BTN_X = [14, 122, 230];
var TRACK_L = 352, TRACK_N = 408, TL = 40, TR = 300;
//
function fmt(v) {
  if (v >= 0.001 && v < 1000) return String(Math.round(v * 1000) / 1000);
  return v.toExponential(1);
}
//
function draw() {
  ctx.clearRect(0, 0, w, h);
  var f = norm * ACTS[act].slope;            // factor per layer back
  // Size of the error at layer l (1 to layers): f to the power layers - l.
  var logs = [];
  for (var l = 1; l <= layers; l++) logs.push((layers - l) * Math.log(f) / Math.LN10);
  // The scale fits the values, always showing at least 0.001 to 10.
  var lo = Math.min(-3, Math.floor(Math.min.apply(null, logs)));
  var hi = Math.max(1, Math.ceil(Math.max.apply(null, logs)));
  function yOf(d) { return PT + (hi - d) / (hi - lo) * (PB - PT); }
  //
  ctx.textBaseline = 'alphabetic';
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.textAlign = 'left';
  ctx.fillText('per layer: ' + norm.toFixed(2) + ' x ' + ACTS[act].slope + ' = ' + f.toFixed(3), PL, 16);
  ctx.fillStyle = FIRST;
  ctx.fillText('layer 1 gets ' + fmt(Math.pow(10, logs[0])), PL, 34);
  //
  // Guides: the top, the line for 1, and the bottom, labelled on the right.
  ctx.lineWidth = 1;
  ctx.strokeStyle = OFF;
  ctx.setLineDash([2, 3]);
  ctx.beginPath();
  ctx.moveTo(PL, yOf(hi) + 0.5); ctx.lineTo(PR, yOf(hi) + 0.5);
  ctx.moveTo(PL, yOf(lo) + 0.5); ctx.lineTo(PR, yOf(lo) + 0.5);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = DIM;
  ctx.beginPath(); ctx.moveTo(PL, yOf(0) + 0.5); ctx.lineTo(PR, yOf(0) + 0.5); ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('1e' + hi, PR + 4, yOf(hi) + 4);
  ctx.fillText('1', PR + 4, yOf(0) + 4);
  ctx.fillText('1e' + lo, PR + 4, yOf(lo) + 4);
  //
  // One bar per layer: layer 1 on the left, the output on the right.
  var slot = (PR - PL) / layers, bw = Math.max(2, slot * 0.7);
  for (var i = 0; i < layers; i++) {
    var y1 = yOf(0), y2 = yOf(logs[i]);
    var top = Math.min(y1, y2), hgt = Math.max(1, Math.abs(y2 - y1));
    ctx.fillStyle = i === 0 ? FIRST : BAR;
    ctx.fillRect(PL + i * slot + (slot - bw) / 2, top, bw, hgt);
  }
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('layer 1', PL, PB + 18);
  ctx.textAlign = 'right';
  ctx.fillText('output', PR, PB + 18);
  //
  // Three buttons for the activation function.
  ctx.font = '13px monospace';
  ctx.textAlign = 'center';
  for (var k = 0; k < 3; k++) {
    ctx.strokeStyle = k === act ? FIRST : OFF;
    ctx.lineWidth = k === act ? 2 : 1;
    ctx.strokeRect(BTN_X[k] + 0.5, BTN_Y + 0.5, BTN_W, BTN_H);
    ctx.fillStyle = k === act ? TEXT : DIM;
    ctx.fillText(ACTS[k].name, BTN_X[k] + BTN_W / 2, BTN_Y + 22);
  }
  slider(TRACK_L, (layers - LMIN) / (LMAX - LMIN), 'layers with weights: ' + layers);
  slider(TRACK_N, (norm - NMIN) / (NMAX - NMIN), 'weight norm: ' + norm.toFixed(2));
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
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return {
    x: (p.clientX - rect.left) * (w / rect.width),
    y: (p.clientY - rect.top) * (h / rect.height),
  };
}
// Buttons take touches over their whole height plus 5 units above and
// below (44 in all); each slider takes a band 44 units tall.
function which(pos) {
  if (Math.abs(pos.y - TRACK_L) < 22) return 'l';
  if (Math.abs(pos.y - TRACK_N) < 22) return 'n';
  if (pos.y > BTN_Y - 5 && pos.y < BTN_Y + BTN_H + 5) {
    for (var k = 0; k < 3; k++) {
      if (pos.x >= BTN_X[k] - 4 && pos.x <= BTN_X[k] + BTN_W + 4) return 'b' + k;
    }
  }
  return null;
}
function setFrom(pos) {
  var f = Math.max(0, Math.min(1, (pos.x - TL) / (TR - TL)));
  if (active === 'l') layers = Math.round(LMIN + f * (LMAX - LMIN));
  else if (active === 'n') norm = Math.round((NMIN + f * (NMAX - NMIN)) / NSTEP) * NSTEP;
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
  if (s.charAt(0) === 'b') { act = Number(s.charAt(1)); draw(); return; }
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

For the answers: with ReLU and norm exactly 1, every bar sits at 1. Below 1 the error shrinks; above 1 it grows. With sigmoid, even a norm of 1.5 gives a factor of $1.5 \times 0.25 = 0.375$, and that still vanishes over depth. You would need a norm of 4 to balance the sigmoid's 0.25 ($4 \times 0.25 = 1$), well outside this range.

## The derivatives of the activations

Every backward pass needs the slope of each layer's activation. The [activation post](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/) covers the ranges, zero-centring, typical use, and slope curves of sigmoid, tanh, and ReLU. Here are the formulas.

The functions:

$$
\begin{aligned}
\sigma(z) &= \frac{1}{1 + e^{-z}} \\[6pt]
\tanh z &= \frac{e^z - e^{-z}}{e^z + e^{-z}} \\[6pt]
\text{ReLU}(z) &= \max(0, z)
\end{aligned}
$$

Their derivatives:

| Function | Derivative | Max |
| --- | --- | --- |
| sigmoid | $\sigma(1 - \sigma)$ | 0.25 |
| tanh | $1 - \tanh^2$ | 1 |
| ReLU | 1 if $z > 0$, else 0 | 1 |

ReLU has a corner at exactly $z = 0$, so there is no single slope there. By convention, code uses 0.

Notice that the sigmoid and tanh derivatives are written in terms of their own outputs, which are already computed in the forward pass. That means computing the slope takes one or two operations and no new exponential. ReLU needs only the sign of $z$.

### Softmax beside them

[Softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) is used for a multi-class output layer:

$$
\hat{y}_j
= \frac{e^{z_j}}{\sum_k e^{z_k}}
$$

Its outputs lie between 0 and 1 and add up to 1 (no such rule for the other three). They are not zero-centred.

Unlike the other activations, each softmax output depends on every $z$. So its derivative is a [matrix of slopes](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) $\partial \hat{y}_i / \partial z_j$, not a single number per neuron. No entry in that matrix is larger than 0.25 in size. The reason: a diagonal entry is $\hat{y}_i(1 - \hat{y}_i)$, and an off-diagonal entry is $-\hat{y}_i \hat{y}_j$. Two numbers that add to at most 1 have a product of at most 0.25.

In hand work, the softmax derivative is seldom needed on its own. When paired with cross-entropy, the error collapses to a very simple form (covered below).

### The tanh derivative, worked

> **Derivation.**
> Let $u = e^z - e^{-z}$ and $v = e^z + e^{-z}$. Then $\tanh z = u / v$. Their derivatives are $u' = v$ and $v' = u$. By the quotient rule:
>
> $$
> \begin{aligned}
> \tanh'(z) &= \frac{u'v - uv'}{v^2} \\
> &= \frac{v^2 - u^2}{v^2} \\
> &= 1 - \tanh^2 z
> \end{aligned}
> $$
>
> The numerator simplifies further:
>
> $$
> \begin{aligned}
> v^2 &= e^{2z} + 2 + e^{-2z} \\
> u^2 &= e^{2z} - 2 + e^{-2z} \\
> v^2 - u^2 &= 4
> \end{aligned}
> $$
>
> So $\tanh'(z) = 4 / v^2$ as well. The denominator $v$ is smallest at $z = 0$, where $v = 2$, giving a slope of 1, the largest.

### One input vector through all three

Take $z = [2.0, -1.5, 0.8, -0.3]$ and pass it through each activation.

**Sigmoid:**

| $z$ | $\sigma(z)$ | $\sigma'(z)$ |
| --- | --- | --- |
| 2.0 | 0.881 | 0.105 |
| $-1.5$ | 0.182 | 0.149 |
| 0.8 | 0.690 | 0.214 |
| $-0.3$ | 0.426 | 0.244 |

The slope comes straight from the output in the same row: $0.881 \times (1 - 0.881) = 0.105$. For the last entry, keeping unrounded outputs matters: rounded, $0.426 \times 0.574 = 0.2445$, but the exact value gives 0.24446, which rounds to 0.244.

**Tanh:**

| $z$ | $\tanh z$ | $\tanh'(z)$ |
| --- | --- | --- |
| 2.0 | 0.964 | 0.071 |
| $-1.5$ | $-0.905$ | 0.181 |
| 0.8 | 0.664 | 0.559 |
| $-0.3$ | $-0.291$ | 0.915 |

Again from the output: $1 - 0.964^2 = 1 - 0.929 = 0.071$ (unrounded 0.0707).

**ReLU:**

| $z$ | ReLU | slope |
| --- | --- | --- |
| 2.0 | 2.0 | 1 |
| $-1.5$ | 0 | 0 |
| 0.8 | 0.8 | 1 |
| $-0.3$ | 0 | 0 |

No arithmetic needed. Positive inputs pass through with slope 1; negative inputs give 0 for both.

```figure
points
Slope curves of sigmoid, tanh, and ReLU on one z axis, with the four input values marked and their slopes labelled.
```

At $z = 2$, something worth noting: tanh's slope (0.071) is already below the sigmoid's (0.105). Both flatten out away from zero, but tanh flattens at a smaller $z$. ReLU's slope is still 1.

## The derivatives of the losses

The backward pass starts from $\partial L / \partial \hat{y}$, the slope of the loss with respect to the prediction. Here $\hat{y}$ is the prediction and $y$ is the target. The formulas below are for one example and one output (or, for cross-entropy, one entry per class). A loss that averages over $n$ outputs or examples: divide these slopes by $n$.

There are four to know by heart.

| Loss | Used for |
| --- | --- |
| MSE | regression |
| MAE | regression, outliers |
| BCE | two classes |
| cross-entropy | many classes |

**MSE,** here written as half the squared error:

$$
L = \frac{(\hat{y} - y)^2}{2}
$$

Its slope is $\hat{y} - y$. The usual [mean squared error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/) has no half. The half only cancels the 2 that comes from differentiating the square; the loss is often still labelled MSE. Without the half, the slope is $2(\hat{y} - y)$.

**MAE,** [mean absolute error](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/): $L = \lvert\hat{y} - y\rvert$, the size of the error without its sign. Its slope is $\text{sign}(\hat{y} - y)$.

The **sign function** returns $+1$ when its argument is positive, $-1$ when negative. At zero, the absolute value has a corner and no single slope; code uses 0 by convention.

**BCE,** [binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/) (derivative worked out there), with $0 < \hat{y} < 1$ and $\ln$ the natural log:

$$
\begin{aligned}
L = -[&y \ln \hat{y} \\
&+ (1 - y) \ln(1 - \hat{y})]
\end{aligned}
$$

$$
\frac{\partial L}{\partial \hat{y}}
= \frac{\hat{y} - y}
       {\hat{y}(1 - \hat{y})}
$$

**[Cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/)** over $C$ classes, where $y_c$ and $\hat{y}_c$ are the target and predicted probability of class $c$:

$$
\begin{aligned}
L &= -\sum_{c=1}^{C}
      y_c \ln \hat{y}_c \\[6pt]
\frac{\partial L}{\partial \hat{y}_j}
  &= -\frac{y_j}{\hat{y}_j}
\end{aligned}
$$

Only the term for class $j$ contains $\hat{y}_j$, which is why the derivative is so simple. With a [one-hot target](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/), this becomes $-1 / \hat{y}_k$ for the true class $k$, and 0 for every other class.

With these four, the start of any backward pass that uses one of these losses needs no deriving.

### The two regression losses compared

Two predictions of 5. For one, the target is 3 (error $+2$); for the other, the target is 8 (error $-3$).

| Error | MSE: loss, slope | MAE: loss, slope |
| --- | --- | --- |
| 2 | 2, 2 | 2, $+1$ |
| $-3$ | 4.5, $-3$ | 3, $-1$ |

The MSE losses: $2^2 / 2 = 2$ and $3^2 / 2 = 4.5$. A negative slope means the loss falls as the prediction rises, so the prediction should go up.

```figure
lossslopes
Slope of MSE and MAE plotted against the error, with the two examples marked. MSE is a straight line equal to the error. MAE is minus one or plus one regardless of the size.
```

MSE pushes harder on a larger error: one far-off point (an outlier) can dominate training. MAE pushes every point equally hard, making it the choice when outliers should not dominate.

### The slope of BCE

| $y$, $\hat{y}$ | Loss | Slope |
| --- | --- | --- |
| 1, 0.9 | 0.105 | $-1.11$ |
| 1, 0.1 | 2.303 | $-10$ |
| 0, 0.9 | 2.303 | 10 |

Working through the first row: $-\ln 0.9 = 0.105$, and the slope is $(0.9 - 1) / (0.9 \times 0.1)$, which is $-0.1 / 0.09 = -1.11$. Second row: $-\ln 0.1 = 2.303$, and the slope is $(0.1 - 1) / (0.1 \times 0.9)$, which is $-0.9 / 0.09 = -10$. Third row: $1 - \hat{y} = 0.1$, so the loss is $-\ln 0.1 = 2.303$ again, and the slope is $0.9 / (0.9 \times 0.1) = 0.9 / 0.09 = 10$.

When the prediction is nearly right, the push is small. When it is confidently wrong, in either direction, the push in this table is nine times larger. The slope grows without limit as the prediction approaches the wrong end.

## The error at the output, for each pairing

What we ultimately need for the backward pass is $\delta = \partial L / \partial z$ at the output neuron. By the chain rule, that is the slope of the loss times the slope of the output activation:

$$
\delta = \frac{\partial L}{\partial \hat{y}}
  \cdot \frac{\partial \hat{y}}{\partial z}
$$

This product applies when the activation is applied to each neuron on its own. Softmax is different: every output depends on every $z$, so a sum over the classes replaces the single product (shown below).

| Output | Loss | Error $\delta$ |
| --- | --- | --- |
| identity | MSE | $\hat{y} - y$ |
| sigmoid | BCE | $\hat{y} - y$ |
| softmax | cross-entropy | $\hat{y} - y$ |
| sigmoid | MSE | keeps the slope |

**Identity with MSE:** identity means no output activation, so the activation's slope is 1. With the half-MSE: $(\hat{y} - y) \times 1 = \hat{y} - y$.

**Sigmoid with BCE:** the sigmoid's slope is $\hat{y}(1 - \hat{y})$, which is exactly the denominator of the BCE derivative. They cancel, leaving $\hat{y} - y$. In numbers, the network from the [backward-pass post](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/): the loss slopes are $[-1.5488, 1.9802]$, the sigmoid slopes are $[0.2288, 0.2500]$, and the product is $[-0.354, 0.495]$, which equals prediction minus target. (There the loss is summed over the two outputs, and $a$ there is $\hat{y}$ here.)

**Softmax with cross-entropy:** the error of each class equals its [probability minus its target](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/), provided the targets add up to 1 (as one-hot targets do).

To see why for one-hot targets with true class $k$: only $\hat{y}_k$ enters the loss, with slope $-1 / \hat{y}_k$. The slope of $\hat{y}_k$ with respect to its own $z_k$ is $\hat{y}_k(1 - \hat{y}_k)$, giving a product of $\hat{y}_k - 1$. With respect to another $z_j$, the slope is $-\hat{y}_k \hat{y}_j$, and the product is $\hat{y}_j$. Both are probability minus target.

**Sigmoid with MSE** is the odd one out, [used in the three-rules post](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/):

$$
\delta = (\hat{y} - y)\,
  \hat{y}(1 - \hat{y})
$$

The extra sigmoid slope is close to 0 when the prediction is confidently wrong. That means a [badly wrong output learns slowly](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/), which is why this pairing is rarely used.

This is why the standard pairs are standard: identity with MSE for regression, sigmoid with BCE for two classes, softmax with cross-entropy for many classes. Each gives $\hat{y} - y$.

## A softmax problem, worked

Take 4 output classes with scores $z = [2.0, 1.0, 0.1, -1.0]$ and class 2 as the true class. We want the probabilities, the loss, and the output error.

**Step 1.** Subtract the largest score (2.0): $[0, -1, -1.9, -3]$. This leaves the probabilities unchanged (numerator and denominator are both divided by $e^2$), but now every exponential is at most 1, so [nothing overflows](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/).

**Step 2.** Compute the exponentials: 1.0000, 0.3679, 0.1496, 0.0498. Their sum is 1.5672. (The rounded values shown add to 1.5673, but the sum of the unrounded values is 1.5672.)

**Step 3.** Divide each by the sum:

$$
\hat{y} = [0.638, 0.235, 0.095, 0.032]
$$

A rounding note: exponentials cut to three decimal places before dividing would give 0.096 for class 3. From the unrounded exponential, $0.1496 / 1.5672 = 0.0954$, which rounds to 0.095.

**Step 4.** The loss uses only the true class (class 2):

$$
L = -\ln 0.2347 = 1.449
$$

Using the rounded 0.235 would give 1.448.

**Step 5.** The error is probabilities minus the one-hot target $[0, 1, 0, 0]$:

$$
\delta = [0.638, -0.765, 0.095, 0.032]
$$

```figure
softmax
Worked table for four classes showing scores, shifted scores, exponentials, probabilities, targets, and errors, with the true class highlighted. In the figure, p is the predicted probability (y hat in the text), and exp is e to the power z - 2.
```

The true class is the only negative entry, meaning its score should go up. The others are positive, meaning their scores should go down. As a check: the entries add to 0, because both the probabilities and the target add to 1.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $\delta^{[l]}$ | "delta of layer l": the errors of layer $l$, slope of the loss by each $z$ |
| $\lvert\delta\rvert$ | "size of delta": the length of the vector of errors |
| $\lVert W \rVert$ | "norm of W": the spectral norm, the most $W$ stretches any vector |
| $W^{[l]}$, $W^\top$ | "W of layer l", "W transpose": weights into layer $l$; rows written as columns |
| $z^{[l]}$ | "z of layer l": the weighted sums |
| $g'$, $\sigma'$ | "g prime", "sigma prime": slope of an activation, of the sigmoid |
| $s$ | "s": the slope of the activation in the size rule |
| $\odot$ | "Hadamard product": multiply entry by entry |
| $L$ | "capital L": the loss |
| $y$, $\hat{y}$ | "y", "y hat": the target, the prediction |
| $\text{sign}(e)$ | "sign of e": $+1$, $-1$, or 0 at 0 |
| $C$ | "capital C": the number of classes |

## What to remember

- **Rule 2 in sizes:** the error one layer back is at most the current error, times the weight matrix's spectral norm, times the activation's largest slope. A bound, not an equality.
- **Spectral norm** = the most a matrix stretches any vector. Symmetric: largest eigenvalue ignoring the sign. Any matrix: square root of the largest eigenvalue of $W^\top W$.
- **Vanishing gradient in numbers:** norm 0.8, sigmoid slope 0.25, factor 0.2 per layer. Four layers: 1, 0.2, 0.04, 0.008. Fifty layers: $5.6 \times 10^{-35}$.
- **Tanh and ReLU:** slope 1 (tanh only at $z = 0$, ReLU for every $z > 0$), and there only the weights change the size. Factor above 1 per layer: the error can explode.
- **Activation slopes:** $\sigma(1 - \sigma)$, at most 0.25. $1 - \tanh^2$, at most 1. ReLU: 1 or 0.
- **Loss slopes:** MSE (with the half) $\hat{y} - y$. MAE: $\text{sign}(\hat{y} - y)$. Cross-entropy: $-y_j / \hat{y}_j$. BCE:

$$
\frac{\hat{y} - y}
     {\hat{y}(1 - \hat{y})}
$$

- **Output error** is $\hat{y} - y$ for identity with MSE, sigmoid with BCE, and softmax with cross-entropy. Sigmoid with MSE keeps the extra slope.

## Test yourself

1. Five layers with weights, tanh with every slope taken as 1, every norm 0.9, output error of size 1. What is the largest the error in layer 1 can be? What if sigmoid slopes of 0.25 are used instead?

2. A weight matrix has 0.8 and 0.4 on the diagonal, zeros elsewhere. The error coming back is $(0, 1)$, and all slopes are 1. What is the size after the matrix multiplies it? What does the size rule give? Why are they different?

3. At $z = 0.5$: what are $\sigma$, $\sigma'$, $\tanh'$, and the ReLU slope?

4. A classifier predicts $\hat{y} = 0.2$ and the target is $y = 0$. What are the BCE loss, its slope by $\hat{y}$, and $\delta$ if the output is a sigmoid?

5. What is the output error $\delta$ for each: (a) house price, no output activation, MSE with the half; (b) spam filter, sigmoid output, BCE; (c) digit classifier, softmax output, cross-entropy; (d) sigmoid output with MSE?

6. Scores $[1, 2, 3]$, class 3 is true. Find the probabilities, the loss, and the output error.

7. Draw the four-layer network from memory with every norm 1 in place of 0.8. Write the size of the error under each layer.

> **Answers.**
>
> 1. Four steps back. Tanh: $0.9^4 = 0.656$. Sigmoid: $0.9 \times 0.25 = 0.225$ per step, $0.225^4 = 0.0026$.
>
> 2. The matrix gives $(0, 0.4)$, size 0.4. The rule gives $1 \times 0.8 \times 1 = 0.8$. The norm is the largest stretch over all vectors, reached by $(1, 0)$. The vector $(0, 1)$ is stretched less. The rule gives an upper bound.
>
> 3. $\sigma(0.5) = 0.622$. $\sigma'(0.5) = 0.622 \times 0.378$, which is $0.235$. $\tanh(0.5) = 0.462$, so $\tanh'(0.5) = 1 - 0.214$, which is $0.786$. ReLU slope is 1.
>
> 4. Loss: $-\ln(1 - 0.2)$, which is $-\ln 0.8 = 0.223$. Slope: $(0.2 - 0) / (0.2 \times 0.8)$, which is $0.2 / 0.16 = 1.25$. With a sigmoid output, $\delta = 1.25 \times 0.16 = 0.2$, which is $\hat{y} - y$.
>
> 5. (a), (b), and (c): $\hat{y} - y$, with one entry per class in (c). (d): $(\hat{y} - y)\,\hat{y}(1 - \hat{y})$.
>
> 6. Subtract 3: $[-2, -1, 0]$. Exponentials: $e^{-2} = 0.1353$, $e^{-1} = 0.3679$, $e^0 = 1$. Sum: 1.5032. Probabilities: $[0.090, 0.245, 0.665]$. Loss: $-\ln 0.665 = 0.408$. Target: $[0, 0, 1]$. Error: $[0.090, 0.245, -0.335]$. (Without subtracting 3, the exponentials are 2.718, 7.389 and 20.086, with sum 30.193, and the probabilities are the same.)
>
> 7. Factor per step: $1 \times 0.25 = 0.25$. Layer 4: 1. Layer 3: 0.25. Layer 2: 0.0625. Layer 1: 0.0156. No error under the input. Even with weights that shrink nothing, the sigmoid alone cuts the error to under 2% in three steps.

## Figures

```html figure=flow
<svg viewBox="0 0 300 212" role="img" aria-label="A network drawn left to right: an input layer of two nodes, three hidden layers of three nodes, and one output node, layer 4. Dashed arrows run backward from layer 4 to layer 1, each marked times 0.2. Under each layer is the size of its error: 1 at the output, 0.2 in layer 3, 0.04 in layer 2 and 0.008 in layer 1, which is highlighted. The input layer has no error.">
  <style>.flow-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .flow-first { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .flow-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .flow-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .flow-tip { fill: var(--accent); }</style>
  <defs><marker id="flow-btip" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="flow-tip" d="M0 0 L8 4 L0 8 z"/></marker><marker id="flow-ftip" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="flow-wire" d="M42.7 75.9 L83.3 66.1 M42.7 80.1 L83.3 89.9 M41.3 83.3 L84.7 114.7 M41.3 100.7 L84.7 69.3 M42.7 103.9 L83.3 94.1 M42.7 108.1 L83.3 117.9 M101 64 L141 64 M100.1 67.9 L141.9 88.1 M98.5 70.3 L143.5 113.7 M100.1 88.1 L141.9 67.9 M101 92 L141 92 M100.1 95.9 L141.9 116.1 M98.5 113.7 L143.5 70.3 M100.1 116.1 L141.9 95.9 M101 120 L141 120 M159 64 L199 64 M158.1 67.9 L199.9 88.1 M156.5 70.3 L201.5 113.7 M158.1 88.1 L199.9 67.9 M159 92 L199 92 M158.1 95.9 L199.9 116.1 M156.5 113.7 L201.5 70.3 M158.1 116.1 L199.9 95.9 M159 120 L199 120 M216.1 67.9 L257.9 88.1 M217 92 L257 92 M216.1 116.1 L257.9 95.9"/>
  <circle class="flow-node" cx="34" cy="78" r="9"/>
  <circle class="flow-node" cx="34" cy="106" r="9"/>
  <circle class="flow-first" cx="92" cy="64" r="9"/>
  <circle class="flow-first" cx="92" cy="92" r="9"/>
  <circle class="flow-first" cx="92" cy="120" r="9"/>
  <circle class="flow-node" cx="150" cy="64" r="9"/>
  <circle class="flow-node" cx="150" cy="92" r="9"/>
  <circle class="flow-node" cx="150" cy="120" r="9"/>
  <circle class="flow-node" cx="208" cy="64" r="9"/>
  <circle class="flow-node" cx="208" cy="92" r="9"/>
  <circle class="flow-node" cx="208" cy="120" r="9"/>
  <circle class="flow-node" cx="266" cy="92" r="9"/>
  <path class="flow-back" d="M256 38 H218" marker-end="url(#flow-btip)"/>
  <text class="fig-note" x="237" y="28" text-anchor="middle">x 0.2</text>
  <path class="flow-back" d="M198 38 H160" marker-end="url(#flow-btip)"/>
  <text class="fig-note" x="179" y="28" text-anchor="middle">x 0.2</text>
  <path class="flow-back" d="M140 38 H102" marker-end="url(#flow-btip)"/>
  <text class="fig-note" x="121" y="28" text-anchor="middle">x 0.2</text>
  <text class="fig-note" x="34" y="150" text-anchor="middle">input</text>
  <text class="fig-note" x="34" y="186" text-anchor="middle">no error</text>
  <text class="fig-note" x="92" y="150" text-anchor="middle">layer 1</text>
  <text class="fig-note" x="92" y="164" text-anchor="middle">hidden</text>
  <text class="fig-text" x="92" y="186" text-anchor="middle">0.008</text>
  <text class="fig-note" x="150" y="150" text-anchor="middle">layer 2</text>
  <text class="fig-note" x="150" y="164" text-anchor="middle">hidden</text>
  <text class="fig-text" x="150" y="186" text-anchor="middle">0.04</text>
  <text class="fig-note" x="208" y="150" text-anchor="middle">layer 3</text>
  <text class="fig-note" x="208" y="164" text-anchor="middle">hidden</text>
  <text class="fig-text" x="208" y="186" text-anchor="middle">0.2</text>
  <text class="fig-note" x="266" y="150" text-anchor="middle">layer 4</text>
  <text class="fig-note" x="266" y="164" text-anchor="middle">output</text>
  <text class="fig-text" x="266" y="186" text-anchor="middle">1</text>
  <path class="fig-line" d="M34 200 H266" marker-end="url(#flow-ftip)"/>
</svg>
```

```html figure=factors
<svg viewBox="0 0 300 278" role="img" aria-label="Three rows of four bars on one log scale, one bar per layer, layer 1 on the left and the output, layer 4, on the right. Each bar starts at the line for 1. Top row, sigmoid with weight norm 0.8, factor 0.2 per layer: bars hang down to 0.2, 0.04 and 0.008. Middle row, tanh or ReLU with norm 0.8, factor 0.8: bars hang down to 0.8, 0.64 and 0.512. Bottom row, ReLU with norm 1.5, factor 1.5: bars rise to 1.5, 2.25 and 3.375.">
  <style>.factors-bar { fill: var(--muted); fill-opacity: 0.45; } .factors-first { fill: var(--accent); fill-opacity: 0.7; } .factors-one { fill: none; stroke: var(--muted); }</style>
  <text class="fig-note" x="8" y="18">sigmoid: 0.8 x 0.25 = 0.2</text>
  <path class="factors-one" d="M30 34 H292"/>
  <text class="fig-note" x="8" y="38">1</text>
  <rect class="factors-first" x="51" y="34" width="30" height="75.5"/>
  <text class="fig-note" x="66" y="122.5" text-anchor="middle">0.008</text>
  <rect class="factors-bar" x="121" y="34" width="30" height="50.3"/>
  <text class="fig-note" x="136" y="97.3" text-anchor="middle">0.04</text>
  <rect class="factors-bar" x="191" y="34" width="30" height="25.2"/>
  <text class="fig-note" x="206" y="72.2" text-anchor="middle">0.2</text>
  <text class="fig-note" x="270" y="28" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="143">tanh or ReLU: 0.8 x 1 = 0.8</text>
  <path class="factors-one" d="M30 159 H292"/>
  <text class="fig-note" x="8" y="163">1</text>
  <rect class="factors-first" x="51" y="159" width="30" height="10.5"/>
  <text class="fig-note" x="66" y="182.5" text-anchor="middle">0.512</text>
  <rect class="factors-bar" x="121" y="159" width="30" height="7"/>
  <text class="fig-note" x="136" y="179" text-anchor="middle">0.64</text>
  <rect class="factors-bar" x="191" y="159" width="30" height="3.5"/>
  <text class="fig-note" x="206" y="175.5" text-anchor="middle">0.8</text>
  <text class="fig-note" x="270" y="153" text-anchor="middle">1</text>
  <text class="fig-note" x="8" y="203">ReLU, norm 1.5: 1.5 x 1 = 1.5</text>
  <path class="factors-one" d="M30 252 H292"/>
  <text class="fig-note" x="8" y="256">1</text>
  <rect class="factors-first" x="51" y="233" width="30" height="19"/>
  <text class="fig-note" x="66" y="228" text-anchor="middle">3.375</text>
  <rect class="factors-bar" x="121" y="239.3" width="30" height="12.7"/>
  <text class="fig-note" x="136" y="234.3" text-anchor="middle">2.25</text>
  <rect class="factors-bar" x="191" y="245.7" width="30" height="6.3"/>
  <text class="fig-note" x="206" y="240.7" text-anchor="middle">1.5</text>
  <text class="fig-note" x="270" y="246" text-anchor="middle">1</text>
  <text class="fig-text" x="66" y="270" text-anchor="middle">layer 1</text>
  <text class="fig-text" x="136" y="270" text-anchor="middle">layer 2</text>
  <text class="fig-text" x="206" y="270" text-anchor="middle">layer 3</text>
  <text class="fig-text" x="270" y="270" text-anchor="middle">layer 4</text>
</svg>
```

```html figure=points
<svg viewBox="0 0 300 288" role="img" aria-label="Three panels on one z axis from -2.5 to 2.5 and one height scale from 0 to 1: the slopes of sigmoid, tanh and ReLU, each with the four inputs z = 2.0, -1.5, 0.8 and -0.3 marked. Sigmoid slopes: 0.105, 0.149, 0.214, 0.244, all low. Tanh slopes: 0.071, 0.181, 0.559, 0.915. ReLU slopes: 1, 0, 1, 0.">
  <style>.points-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .points-ring { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .points-guide { fill: none; stroke: var(--muted); stroke-opacity: 0.6; stroke-dasharray: 2 3; }</style>
  <text class="fig-text" x="8" y="16">sigmoid slope</text>
  <path class="points-guide" d="M30 26 H270 M30 82 H270"/>
  <text class="fig-note" x="278" y="30">1</text>
  <text class="fig-note" x="278" y="86">0</text>
  <path class="points-c" d="M30 78.1 L32.4 77.9 L34.8 77.7 L37.2 77.5 L39.6 77.4 L42 77.2 L44.4 77 L46.8 76.8 L49.2 76.6 L51.6 76.3 L54 76.1 L56.4 75.9 L58.8 75.7 L61.2 75.4 L63.6 75.2 L66 74.9 L68.4 74.7 L70.8 74.4 L73.2 74.2 L75.6 73.9 L78 73.6 L80.4 73.4 L82.8 73.1 L85.2 72.8 L87.6 72.6 L90 72.3 L92.4 72 L94.8 71.8 L97.2 71.5 L99.6 71.2 L102 71 L104.4 70.7 L106.8 70.5 L109.2 70.3 L111.6 70 L114 69.8 L116.4 69.6 L118.8 69.4 L121.2 69.2 L123.6 69 L126 68.8 L128.4 68.7 L130.8 68.5 L133.2 68.4 L135.6 68.3 L138 68.2 L140.4 68.1 L142.8 68.1 L145.2 68 L147.6 68 L150 68 L152.4 68 L154.8 68 L157.2 68.1 L159.6 68.1 L162 68.2 L164.4 68.3 L166.8 68.4 L169.2 68.5 L171.6 68.7 L174 68.8 L176.4 69 L178.8 69.2 L181.2 69.4 L183.6 69.6 L186 69.8 L188.4 70 L190.8 70.3 L193.2 70.5 L195.6 70.7 L198 71 L200.4 71.2 L202.8 71.5 L205.2 71.8 L207.6 72 L210 72.3 L212.4 72.6 L214.8 72.8 L217.2 73.1 L219.6 73.4 L222 73.6 L224.4 73.9 L226.8 74.2 L229.2 74.4 L231.6 74.7 L234 74.9 L236.4 75.2 L238.8 75.4 L241.2 75.7 L243.6 75.9 L246 76.1 L248.4 76.3 L250.8 76.6 L253.2 76.8 L255.6 77 L258 77.2 L260.4 77.4 L262.8 77.5 L265.2 77.7 L267.6 77.9 L270 78.1"/>
  <circle class="points-ring" cx="246" cy="76.1" r="3.5"/>
  <text class="fig-note" x="246" y="68.1" text-anchor="middle">0.105</text>
  <circle class="points-ring" cx="78" cy="73.6" r="3.5"/>
  <text class="fig-note" x="78" y="65.6" text-anchor="middle">0.149</text>
  <circle class="points-ring" cx="188.4" cy="70" r="3.5"/>
  <text class="fig-note" x="188.4" y="62" text-anchor="middle">0.214</text>
  <circle class="points-ring" cx="135.6" cy="68.3" r="3.5"/>
  <text class="fig-note" x="135.6" y="60.3" text-anchor="middle">0.244</text>
  <text class="fig-text" x="8" y="106">tanh slope</text>
  <path class="points-guide" d="M30 116 H270 M30 172 H270"/>
  <text class="fig-note" x="278" y="120">1</text>
  <text class="fig-note" x="278" y="176">0</text>
  <path class="points-c" d="M30 170.5 L32.4 170.4 L34.8 170.2 L37.2 170 L39.6 169.8 L42 169.6 L44.4 169.3 L46.8 169 L49.2 168.7 L51.6 168.4 L54 168 L56.4 167.6 L58.8 167.2 L61.2 166.7 L63.6 166.2 L66 165.6 L68.4 165 L70.8 164.3 L73.2 163.6 L75.6 162.8 L78 161.9 L80.4 160.9 L82.8 159.9 L85.2 158.8 L87.6 157.6 L90 156.3 L92.4 154.9 L94.8 153.4 L97.2 151.9 L99.6 150.2 L102 148.5 L104.4 146.6 L106.8 144.7 L109.2 142.7 L111.6 140.7 L114 138.6 L116.4 136.5 L118.8 134.3 L121.2 132.2 L123.6 130 L126 128 L128.4 126 L130.8 124.1 L133.2 122.3 L135.6 120.8 L138 119.4 L140.4 118.2 L142.8 117.2 L145.2 116.6 L147.6 116.1 L150 116 L152.4 116.1 L154.8 116.6 L157.2 117.2 L159.6 118.2 L162 119.4 L164.4 120.8 L166.8 122.3 L169.2 124.1 L171.6 126 L174 128 L176.4 130 L178.8 132.2 L181.2 134.3 L183.6 136.5 L186 138.6 L188.4 140.7 L190.8 142.7 L193.2 144.7 L195.6 146.6 L198 148.5 L200.4 150.2 L202.8 151.9 L205.2 153.4 L207.6 154.9 L210 156.3 L212.4 157.6 L214.8 158.8 L217.2 159.9 L219.6 160.9 L222 161.9 L224.4 162.8 L226.8 163.6 L229.2 164.3 L231.6 165 L234 165.6 L236.4 166.2 L238.8 166.7 L241.2 167.2 L243.6 167.6 L246 168 L248.4 168.4 L250.8 168.7 L253.2 169 L255.6 169.3 L258 169.6 L260.4 169.8 L262.8 170 L265.2 170.2 L267.6 170.4 L270 170.5"/>
  <circle class="points-ring" cx="246" cy="168" r="3.5"/>
  <text class="fig-note" x="246" y="160" text-anchor="middle">0.071</text>
  <circle class="points-ring" cx="78" cy="161.9" r="3.5"/>
  <text class="fig-note" x="78" y="153.9" text-anchor="middle">0.181</text>
  <circle class="points-ring" cx="188.4" cy="140.7" r="3.5"/>
  <text class="fig-note" x="195.4" y="136.7">0.559</text>
  <circle class="points-ring" cx="135.6" cy="120.8" r="3.5"/>
  <text class="fig-note" x="131" y="113" text-anchor="end">0.915</text>
  <text class="fig-text" x="8" y="196">ReLU slope</text>
  <path class="points-guide" d="M30 206 H270 M30 262 H270"/>
  <text class="fig-note" x="278" y="210">1</text>
  <text class="fig-note" x="278" y="266">0</text>
  <path class="points-c" d="M30 262 H150 M150 206 H270"/>
  <path class="points-guide" d="M150 262 V206"/>
  <circle class="points-ring" cx="246" cy="206" r="3.5"/>
  <text class="fig-note" x="246" y="222" text-anchor="middle">1</text>
  <circle class="points-ring" cx="78" cy="262" r="3.5"/>
  <text class="fig-note" x="78" y="254" text-anchor="middle">0</text>
  <circle class="points-ring" cx="188.4" cy="206" r="3.5"/>
  <text class="fig-note" x="188.4" y="222" text-anchor="middle">1</text>
  <circle class="points-ring" cx="135.6" cy="262" r="3.5"/>
  <text class="fig-note" x="135.6" y="254" text-anchor="middle">0</text>
  <text class="fig-note" x="54" y="280" text-anchor="middle">-2</text>
  <text class="fig-note" x="102" y="280" text-anchor="middle">-1</text>
  <text class="fig-note" x="150" y="280" text-anchor="middle">0</text>
  <text class="fig-note" x="198" y="280" text-anchor="middle">1</text>
  <text class="fig-note" x="246" y="280" text-anchor="middle">2</text>
  <text class="fig-text" x="8" y="280">z</text>
</svg>
```

```html figure=lossslopes
<svg viewBox="0 0 300 216" role="img" aria-label="Two panels on one scale. The x axis is the error, prediction minus target, from -4 to 4. Top, the slope of MSE: a straight line equal to the error, with the examples marked: error 2 gives slope 2, error -3 gives slope -3. Bottom, the slope of MAE: -1 for every negative error and +1 for every positive error, with the same examples giving +1 and -1.">
  <style>.lossslopes-c { fill: none; stroke: var(--fg); stroke-width: 1.5; } .lossslopes-ring { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; } .lossslopes-axis { fill: none; stroke: var(--muted); stroke-opacity: 0.6; stroke-dasharray: 2 3; }</style>
  <text class="fig-text" x="8" y="16">MSE slope</text>
  <path class="lossslopes-axis" d="M30 66 H270 M150 26 V106"/>
  <path class="lossslopes-c" d="M30 106 L270 26"/>
  <circle class="lossslopes-ring" cx="210" cy="46" r="3.5"/>
  <text class="fig-note" x="218" y="60">slope 2</text>
  <circle class="lossslopes-ring" cx="60" cy="96" r="3.5"/>
  <text class="fig-note" x="70" y="105">slope -3</text>
  <text class="fig-note" x="278" y="70">0</text>
  <text class="fig-text" x="8" y="132">MAE slope</text>
  <path class="lossslopes-axis" d="M30 157 H270 M150 142 V172"/>
  <path class="lossslopes-c" d="M30 167 H150 M150 147 H270"/>
  <circle class="lossslopes-ring" cx="210" cy="147" r="3.5"/>
  <text class="fig-note" x="210" y="139" text-anchor="middle">+1</text>
  <circle class="lossslopes-ring" cx="60" cy="167" r="3.5"/>
  <text class="fig-note" x="60" y="183" text-anchor="middle">-1</text>
  <text class="fig-note" x="278" y="161">0</text>
  <text class="fig-note" x="30" y="192" text-anchor="middle">-4</text>
  <text class="fig-note" x="90" y="192" text-anchor="middle">-2</text>
  <text class="fig-note" x="150" y="192" text-anchor="middle">0</text>
  <text class="fig-note" x="210" y="192" text-anchor="middle">2</text>
  <text class="fig-note" x="270" y="192" text-anchor="middle">4</text>
  <text class="fig-note" x="150" y="208" text-anchor="middle">error: prediction minus target</text>
</svg>
```

```html figure=softmax
<svg viewBox="0 0 300 174" role="img" aria-label="A worked table for four classes with scores 2.0, 1.0, 0.1 and -1.0. Subtracting the largest, 2, gives 0, -1, -1.9 and -3. Their exponentials are 1.0000, 0.3679, 0.1496 and 0.0498, adding to 1.5672. Dividing gives p = 0.638, 0.235, 0.095 and 0.032. The true class, class 2, is highlighted, with y = 1. The error p minus y is 0.638, -0.765, 0.095 and 0.032. The loss is minus ln 0.2347, which is 1.449.">
  <style>.softmax-true { fill: var(--accent); fill-opacity: 0.16; stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="softmax-true" x="3.5" y="59.5" width="293" height="22" rx="4"/>
  <text class="fig-text" x="26" y="22" text-anchor="middle">class</text>
  <text class="fig-text" x="66" y="22" text-anchor="middle">z</text>
  <text class="fig-text" x="108" y="22" text-anchor="middle">z - 2</text>
  <text class="fig-text" x="152" y="22" text-anchor="middle">exp</text>
  <text class="fig-text" x="198" y="22" text-anchor="middle">p</text>
  <text class="fig-text" x="236" y="22" text-anchor="middle">y</text>
  <text class="fig-text" x="270" y="22" text-anchor="middle">p - y</text>
  <path class="fig-line" d="M3 30 H297"/>
  <text class="fig-note" x="26" y="52" text-anchor="middle">1</text>
  <text class="fig-note" x="66" y="52" text-anchor="middle">2.0</text>
  <text class="fig-note" x="108" y="52" text-anchor="middle">0</text>
  <text class="fig-note" x="152" y="52" text-anchor="middle">1.0000</text>
  <text class="fig-note" x="198" y="52" text-anchor="middle">0.638</text>
  <text class="fig-note" x="236" y="52" text-anchor="middle">0</text>
  <text class="fig-note" x="270" y="52" text-anchor="middle">0.638</text>
  <text class="fig-text" x="26" y="74" text-anchor="middle">2</text>
  <text class="fig-text" x="66" y="74" text-anchor="middle">1.0</text>
  <text class="fig-text" x="108" y="74" text-anchor="middle">-1.0</text>
  <text class="fig-text" x="152" y="74" text-anchor="middle">0.3679</text>
  <text class="fig-text" x="198" y="74" text-anchor="middle">0.235</text>
  <text class="fig-text" x="236" y="74" text-anchor="middle">1</text>
  <text class="fig-text" x="270" y="74" text-anchor="middle">-0.765</text>
  <text class="fig-note" x="26" y="96" text-anchor="middle">3</text>
  <text class="fig-note" x="66" y="96" text-anchor="middle">0.1</text>
  <text class="fig-note" x="108" y="96" text-anchor="middle">-1.9</text>
  <text class="fig-note" x="152" y="96" text-anchor="middle">0.1496</text>
  <text class="fig-note" x="198" y="96" text-anchor="middle">0.095</text>
  <text class="fig-note" x="236" y="96" text-anchor="middle">0</text>
  <text class="fig-note" x="270" y="96" text-anchor="middle">0.095</text>
  <text class="fig-note" x="26" y="118" text-anchor="middle">4</text>
  <text class="fig-note" x="66" y="118" text-anchor="middle">-1.0</text>
  <text class="fig-note" x="108" y="118" text-anchor="middle">-3.0</text>
  <text class="fig-note" x="152" y="118" text-anchor="middle">0.0498</text>
  <text class="fig-note" x="198" y="118" text-anchor="middle">0.032</text>
  <text class="fig-note" x="236" y="118" text-anchor="middle">0</text>
  <text class="fig-note" x="270" y="118" text-anchor="middle">0.032</text>
  <path class="fig-line" d="M130 126 H174"/>
  <text class="fig-note" x="152" y="140" text-anchor="middle">1.5672</text>
  <text class="fig-note" x="108" y="140" text-anchor="end">sum</text>
  <text class="fig-note" x="8" y="166">loss = -ln 0.2347 = 1.449</text>
</svg>
```
