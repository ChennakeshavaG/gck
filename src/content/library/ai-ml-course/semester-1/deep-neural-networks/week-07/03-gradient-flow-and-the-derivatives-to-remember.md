---
title: "[Draft] How gradients shrink with depth, and the derivatives to remember"
date: 2026-12-13
description: "Each layer the error passes back through multiplies its size by the weight matrix's stretch and the activation's slope, so in a deep sigmoid network the first layers get almost nothing. The derivatives of the common activations and losses, and the output error each pairing gives, are short enough to know by heart."
---

Backpropagation sends the error from the output back to the first layer, one layer at a time ([Backpropagation by hand: errors, gradients and one update](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/)). The error that reaches a layer is what its weights learn from, so its size decides how much that layer learns. One number per layer is enough to follow that size, and with it the vanishing gradient can be worked out by hand for a network of any depth. Backward passes by hand also need the derivatives of the activation functions and the losses; they are short, and they fit in a few tables.

## How big the error is in each layer

```figure
flow
A sigmoid network with four layers that have weights. Each step back multiplies the size of the error by 0.2, so the output's 1 becomes 0.008 by layer 1, highlighted. The input layer has no error.
```

The network has four layers with weights: three hidden layers and the output layer, called layer 4. The input layer holds $x$, computes nothing and has no error of its own, so it is not one of the four. Every layer uses the sigmoid. Every weight matrix has a spectral norm of 0.8 (defined just below), every sigmoid slope is 0.25, and the error at the output has size 1. The question is how big the error is in each of the other layers.

The error of a layer, $\delta^{[l]}$, is the slope of the loss with respect to that layer's $z^{[l]}$, one number per neuron ([Backpropagation by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/)). Rule 2 of backpropagation gives it from the layer after:

$$
\delta^{[l-1]} = (W^{[l]})^\top \delta^{[l]} \odot g'(z^{[l-1]})
$$

Here $W^{[l]}$ is the weight matrix into layer $l$, the transpose $(W^{[l]})^\top$ carries the errors back along the same connections, $g'$ is the slope of layer $l-1$'s activation function, and $\odot$ multiplies entry by entry ([Backpropagation through the network](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/) works the rule out). So each step back multiplies the error by a matrix and then scales it by the slopes.

The size of a vector is its length ([Norms: measuring the length of a vector](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/01-norms/)), written $|\delta|$. To say how much a matrix can change a length, there is the **spectral norm**: the largest factor by which the matrix stretches any vector.

$$
\|W\| = \max_{v \neq 0} \frac{|Wv|}{|v|}
$$

Take $W$ with 0.8 and 0.4 on its diagonal and zeros elsewhere. It stretches $(1, 0)$ by 0.8 and $(0, 1)$ by 0.4, and every other vector by something in between, so $\|W\| = 0.8$. For a symmetric matrix the spectral norm is its largest eigenvalue, ignoring the sign ([Symmetric matrices and the spectral theorem](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-04/05-symmetric-matrices-and-the-spectral-theorem/)). Weight matrices are seldom symmetric, and most are not even square (in the figure, $W^{[1]}$ is 3 by 2), so they have no eigenvalues of their own. For any matrix, the spectral norm is the square root of the largest eigenvalue of $W^\top W$, which is always square and symmetric, so the same post applies. A matrix and its transpose have the same spectral norm, so the transpose in rule 2 stretches by at most $\|W^{[l]}\|$ too.

Rule 2, measured in sizes, becomes one multiplication:

$$
|\delta^{[l-1]}| \le |\delta^{[l]}| \cdot \|W^{[l]}\| \cdot |g'^{[l-1]}|
$$

Here $|g'^{[l-1]}|$ is the slope of layer $l-1$, the same for every neuron in this problem. The formula is an upper bound, hence the $\le$. The matrix stretches most vectors by less than its norm: the diagonal matrix above stretches $(0, 1)$ by 0.4, not 0.8. And 0.25 is the largest slope a sigmoid can have, at $z = 0$ ([The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/#the-properties-and-the-slope-in-four-lines)). So the real errors are this size or smaller, and the shrinking below is the best a sigmoid network with these weights can do.

## The numbers, layer by layer

Each step back multiplies by the same two numbers, $0.8 \times 0.25 = 0.2$. The table works out the bound itself, as if each error were as large as the formula allows:

| Layer | Calculation | $\lvert\delta\rvert$ |
| --- | --- | --- |
| 4 (output) | given | 1 |
| 3 | $1 \times 0.8 \times 0.25$ | 0.2 |
| 2 | $0.2 \times 0.8 \times 0.25$ | 0.04 |
| 1 | $0.04 \times 0.8 \times 0.25$ | 0.008 |

Each row starts from the answer of the row above: layer 3 uses $W^{[4]}$ and layer 3's own slope, and so on down. After three steps back the error is 0.8% of what it was at the output.

The weights learn from these errors. Rule 3 gives the gradient of layer 1's weights as $\delta^{[1]}$ times the input, so it carries the factor 0.008 as well, and with the same learning rate layer 1's weights move 125 times less than they would with the output's error. With 50 layers of weights the error passes back 49 times, and layer 1 gets

$$
0.2^{49} \approx 5.6 \times 10^{-35}
$$

of it. That is zero for any practical purpose: the first layers get almost no learning signal and stay close to their random starting weights. This is the vanishing gradient problem, here as a number; [Choosing activation functions](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/) defines it and shows the same effect in a worked network, where the error fell about ten times per layer.

## Why the sigmoid, and what tanh and ReLU change

```figure
factors
The same four layers with three different factors per layer, on one log scale. Bars hang down from 1 when the error shrinks and rise when it grows. Layer 1's bar, highlighted, ends at 0.008, 0.512 and 3.375.
```

The factor per layer has two parts, the weights' norm and the activation's slope, and either one can make it small. The sigmoid's slope is at most 0.25, while tanh (at $z = 0$ only) and ReLU (when active) reach 1, as [Choosing activation functions](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/#many-layers-a-product-of-slopes) shows. With a slope of 1 and the same weight norm of 0.8, the factor becomes 0.8, and after three steps back layer 1 keeps $0.8^3 = 0.512$ of the error instead of 0.008.

The weights matter as much as the slope. A norm below 1 shrinks the error even when the slope is 1, only more slowly: $0.8^{49}$ is about $1.8 \times 10^{-5}$. A norm above 1 makes it grow. With ReLU and a norm of 1.5 the factor is 1.5, and layer 1 gets $1.5^3 = 3.375$ times the output's error. Over many layers this is the exploding gradient problem of [When gradients grow instead](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/#when-gradients-grow-instead). A deep network trains well when the factor per layer stays close to 1.

The demo in [Choosing activation functions](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/) varies $z$ with every weight fixed at 1; this one fixes each slope at its largest and varies the weight norm instead. Before trying it, guess the smallest weight norm at which 50 ReLU layers stop shrinking the error. Then pick sigmoid and find whether any norm in the range keeps layer 1's error from vanishing.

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

The demo multiplies by the largest slope of each function, so it shows the best case for sigmoid and tanh. A norm of exactly 1 with ReLU keeps every bar at 1; anything below shrinks the error and anything above makes it grow. With sigmoid even the largest norm, 1.5, gives a factor of 0.375, so the error still vanishes; it would take a norm of 4 to balance the slope of 0.25.

## The derivatives of the activations

Every backward pass needs the slope of each layer's activation function. The range, zero-centring and usual place of the sigmoid (a binary output), tanh and ReLU (hidden layers) are in the table of [Choosing activation functions](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/#four-functions-one-table), and their slope curves in [its first figure](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/#fig-slopes). Softmax, which is not in that table, gives outputs between 0 and 1 that add up to 1, is not zero-centred, and is used for a multi-class output. The formulas and derivatives, with softmax beside the others:

| Property | Sigmoid | Tanh | ReLU | Softmax |
| --- | --- | --- | --- | --- |
| Formula | $\frac{1}{1 + e^{-z}}$ | $\frac{e^z - e^{-z}}{e^z + e^{-z}}$ | $\max(0, z)$ | $\frac{e^{z_j}}{\sum_k e^{z_k}}$ |
| Derivative | $\sigma(1 - \sigma)$ | $1 - \tanh^2$ | 1 if $z > 0$, else 0 | a matrix |
| Largest slope | 0.25 | 1 | 1 | 0.25 (each entry) |
| Outputs add to | no rule | no rule | no rule | 1 |

Three of the derivatives are written in terms of the function's own output, which the forward pass has already computed, so a slope costs one or two operations and no new exponential. Softmax is the exception: each output depends on every $z$, so its derivative is a matrix of slopes, $\partial \hat{y}_i / \partial z_j$, none larger than 0.25 in size, given in [Softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/#the-slope). In practice it is never used on its own, because paired with cross-entropy it gives a very simple error (below).

A problem needs the results, not the derivations. The sigmoid's is worked in [The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/#the-properties-and-the-slope-in-four-lines). The tanh one is short enough to give here.

> **The tanh derivative.** Write $\tanh z = u / v$ with $u = e^z - e^{-z}$ and $v = e^z + e^{-z}$. Then $u' = v$ and $v' = u$, and the quotient rule gives
>
> $$
> \tanh'(z) = \frac{u'v - uv'}{v^2} = \frac{v^2 - u^2}{v^2} = 1 - \tanh^2 z
> $$
>
> The numerator also simplifies on its own:
>
> $$
> v^2 - u^2 = (e^{2z} + 2 + e^{-2z}) - (e^{2z} - 2 + e^{-2z}) = 4
> $$
>
> so $\tanh'(z) = 4 / v^2$ as well. At $z = 0$, $v = 2$ and the slope is 1, its largest value.

```figure
points
The slopes of the three functions on one scale, at z = 2.0, -1.5, 0.8 and -0.3. Every sigmoid slope is at most 0.25; tanh's is large near 0 and small at z = 2; ReLU's is 1 or 0.
```

One input vector, $z = [2.0, -1.5, 0.8, -0.3]$, shows each function and its slope:

| $z$ | $\sigma(z)$ | $\sigma'(z)$ | $\tanh z$ | $\tanh'(z)$ | ReLU | ReLU$'$ |
| --- | --- | --- | --- | --- | --- | --- |
| 2.0 | 0.881 | 0.105 | 0.964 | 0.071 | 2.0 | 1 |
| $-1.5$ | 0.182 | 0.149 | $-0.905$ | 0.181 | 0 | 0 |
| 0.8 | 0.690 | 0.214 | 0.664 | 0.559 | 0.8 | 1 |
| $-0.3$ | 0.426 | 0.244 | $-0.291$ | 0.915 | 0 | 0 |

Each slope comes from the output in the same row: $0.881 \times (1 - 0.881) = 0.105$, and $1 - 0.964^2 = 1 - 0.929 = 0.071$. Unrounded, $\tanh'(2) = 0.0707$, which rounds to 0.071. Work from unrounded outputs: the rounded $0.426 \times 0.574$ gives 0.2445 for $\sigma'(-0.3)$, but the exact value is 0.24446, which rounds to 0.244. ReLU needs no arithmetic at all: the slope is 1 where $z$ is positive and 0 where it is not. At $z = 2$ tanh's slope is already smaller than the sigmoid's, while ReLU's is still 1.

## The derivatives of the losses

The backward pass starts from the slope of the loss with respect to the prediction, $\partial L / \partial \hat{y}$. For one example, the four common losses give:

| Loss | Formula | Derivative $\partial L / \partial \hat{y}$ | Used for |
| --- | --- | --- | --- |
| MSE | $(\hat{y} - y)^2 / 2$ | $\hat{y} - y$ | regression |
| MAE | $\lvert\hat{y} - y\rvert$ | $\text{sign}(\hat{y} - y)$ | regression with outliers |
| BCE | $-[y \ln \hat{y} + (1 - y)\ln(1 - \hat{y})]$ | $\frac{\hat{y} - y}{\hat{y}(1 - \hat{y})}$ | binary classification |
| Cross-entropy | $-\sum_c y_c \ln \hat{y}_c$ | $-\frac{y_j}{\hat{y}_j}$ | multi-class classification |

Here $\hat{y}$ is the prediction and $y$ the target. The first row is half the squared error, often still labelled MSE as here: the mean squared error of [How a model learns from its error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/#measuring-the-error-mean-squared-error) has no half, and the half is added only so that the 2 from differentiating the square cancels. MAE, the mean absolute error of [Scoring a regression network, and making training work](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/#four-scores-on-one-small-example), is the size of the error without its sign. Its derivative uses the **sign function**: $\text{sign}(e)$ is $+1$ when $e$ is positive and $-1$ when $e$ is negative. At $e = 0$ the absolute value has a corner and no slope, and code uses 0 there by convention. BCE is binary cross-entropy ([Binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/#the-gradient-and-why-the-update-is-so-simple) derives its derivative). For cross-entropy over $C$ classes, only the term of class $j$ contains $\hat{y}_j$, so its derivative is $-y_j / \hat{y}_j$: $-1/\hat{y}_k$ for the true class $k$ and 0 for every other class ([Categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/)).

```figure
lossslopes
Slope against error for the two regression losses, on one scale. MSE's slope is the error itself, so it grows with the error; MAE's is always +1 or -1, whatever the size of the error.
```

Two predictions of 5, one for a target of 3 and one for a target of 8, show the difference between the regression losses. MSE gives a loss of $2^2 / 2 = 2$ with slope 2, and $3^2 / 2 = 4.5$ with slope $-3$. MAE gives losses of 2 and 3, with slopes $+1$ and $-1$. A negative slope says the prediction should go up. MSE pushes harder on a larger error, so one far-off point (an outlier) can dominate training; MAE pushes every point equally hard, which is why it is the choice when the data has outliers.

BCE's slope grows without limit as a prediction becomes confidently wrong. The slope is

$$
\frac{\partial L}{\partial \hat{y}} = \frac{\hat{y} - y}{\hat{y}(1 - \hat{y})}
$$

| $y$ | $\hat{y}$ | Loss | Slope |
| --- | --- | --- | --- |
| 1 | 0.9 | $-\ln 0.9 = 0.105$ | $-0.1 / 0.09 = -1.11$ |
| 1 | 0.1 | $-\ln 0.1 = 2.303$ | $-0.9 / 0.09 = -10$ |
| 0 | 0.9 | $-\ln 0.1 = 2.303$ | $0.9 / 0.09 = 10$ |

A nearly right prediction gets a small push, and a confidently wrong one, in either direction, gets a push nine times larger. These four derivatives are the ones to know by heart. With them, the start of any backward pass can be written down without deriving anything.

## The error at the output, for each pairing

The backward pass needs the error at the output, $\delta = \partial L / \partial z$, the slope with respect to the output neuron's $z$. By the chain rule it is the loss's derivative times the output activation's slope:

$$
\delta = \frac{\partial L}{\partial \hat{y}} \cdot \frac{\partial \hat{y}}{\partial z}
$$

The usual pairings of output activation and loss give:

| Output activation | Loss | $\partial L / \partial \hat{y}$ | $\partial \hat{y} / \partial z$ | $\delta$ |
| --- | --- | --- | --- | --- |
| none (identity) | MSE | $\hat{y} - y$ | 1 | $\hat{y} - y$ |
| sigmoid | MSE | $\hat{y} - y$ | $\hat{y}(1 - \hat{y})$ | $(\hat{y} - y)\,\hat{y}(1 - \hat{y})$ |
| sigmoid | BCE | $\frac{\hat{y} - y}{\hat{y}(1 - \hat{y})}$ | $\hat{y}(1 - \hat{y})$ | $\hat{y} - y$ |
| softmax | cross-entropy | $-\frac{y_j}{\hat{y}_j}$ | a matrix | $\hat{y} - y$ |

Three of the four rows end in the same clean $\hat{y} - y$, prediction minus target. For BCE with a sigmoid the slope $\hat{y}(1 - \hat{y})$ sits on the bottom of the loss's derivative and cancels the sigmoid's slope exactly. In [Backpropagation by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/) the two factors were $[-1.5488, 1.9802]$ and $[0.2288, 0.2500]$, and their product is $a - y = [-0.354, 0.495]$. For softmax with cross-entropy the matrix of softmax slopes does the same, and the error for every class is its probability minus its target ([One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/)).

The odd one out is the sigmoid with MSE, the pairing of the worked network in [Backpropagation through the network](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/). Its error keeps the slope $\hat{y}(1 - \hat{y})$, which is close to 0 when the prediction is confidently wrong, so a badly wrong output learns slowly ([Why not squared error](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/#why-not-squared-error) has the numbers). This is the reason the standard pairs are the identity with MSE for regression, the sigmoid with BCE for two classes, and softmax with cross-entropy for many: each gives an error of $\hat{y} - y$ at the output.

## A softmax problem, worked

A network with four output classes gives the scores $z = [2.0, 1.0, 0.1, -1.0]$, and the true class is class 2. The figure works out the softmax output, the cross-entropy loss and the error at the output.

```figure
softmax
Softmax and cross-entropy for four classes, column by column; exp is e to the power z - 2. The true class, class 2, is highlighted: its probability is 0.235, its error is 0.235 - 1 = -0.765, and the loss is -ln 0.2347 = 1.449.
```

Softmax first subtracts the largest score, 2.0, from every score. This leaves the probabilities unchanged and keeps every exponential at 1 or below, so nothing can overflow ([Computing it safely](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/#computing-it-safely)). The exponentials of $[0, -1, -1.9, -3]$ add up to 1.5672 (the rounded exponentials in the figure add to 1.5673), and dividing each by that sum gives the probabilities $[0.638, 0.235, 0.095, 0.032]$.

Only the true class enters the loss, so $L = -\ln 0.2347 = 1.449$, using the unrounded probability; the rounded 0.235 gives 1.448. Rounding the exponentials to three places before dividing would give 0.096 for the third probability; unrounded it is 0.0954.

The error at the output is the probabilities minus the one-hot target (1 for the true class, 0 elsewhere; see [Categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/)), $[0.638, -0.765, 0.095, 0.032]$. The true class gets the only negative entry, which tells training to raise its score; the others are positive, so their scores go down. The entries add to 0, because both the probabilities and the target add to 1.

## What to remember

- Rule 2 in sizes:

  $$
  |\delta^{[l-1]}| \le |\delta^{[l]}| \cdot \|W^{[l]}\| \cdot |g'|
  $$

  It is an upper bound, since a matrix stretches most vectors by less than its spectral norm.
- The spectral norm $\|W\|$ is the most a matrix stretches any vector; for a symmetric matrix, its largest eigenvalue ignoring the sign; for any matrix, the square root of the largest eigenvalue of $W^\top W$.
- With norm 0.8 and sigmoid slope 0.25, each layer back multiplies the error by 0.2: 1, 0.2, 0.04, 0.008, and $0.2^{49} \approx 5.6 \times 10^{-35}$ over 50 layers. That is the vanishing gradient.
- Tanh (at $z = 0$) and ReLU (when active) have slope 1, so only the weights shrink or grow the error. A factor above 1 per layer makes it explode.
- Activation slopes: $\sigma(1 - \sigma)$ at most 0.25; $1 - \tanh^2$ at most 1; ReLU 1 or 0.
- Loss derivatives: MSE $\hat{y} - y$; MAE $\text{sign}(\hat{y} - y)$; cross-entropy $-y_j / \hat{y}_j$; and BCE

  $$
  \frac{\hat{y} - y}{\hat{y}(1 - \hat{y})}
  $$
- The output error is $\hat{y} - y$ for identity with MSE, sigmoid with BCE, and softmax with cross-entropy. Sigmoid with MSE keeps the extra slope.

## Test yourself

1. A network has five layers with weights, tanh activations with every slope taken as 1, every weight matrix of spectral norm 0.9, and an output error of size 1. What is the largest the error in layer 1 can be? What would it be with sigmoid slopes of 0.25 instead?
2. A weight matrix has 0.8 and 0.4 on its diagonal and zeros elsewhere, and the error coming back is $(0, 1)$. All slopes are 1. How big is the error after the matrix, and what does the formula $|\delta| \cdot \|W\| \cdot |g'|$ give? Why do they differ?
3. At $z = 0.5$, give $\sigma(z)$, $\sigma'(z)$, $\tanh'(z)$ and $\text{ReLU}'(z)$.
4. A binary classifier predicts $\hat{y} = 0.2$ for an example with $y = 0$. Give the BCE loss and its derivative $\partial L / \partial \hat{y}$. If the output is a sigmoid, what is $\delta$ at the output?
5. Give the output error $\delta$ for each: (a) a house-price network with no output activation, trained with MSE; (b) a spam filter with a sigmoid output and BCE; (c) a digit classifier with softmax and cross-entropy; (d) a sigmoid output trained with MSE.
6. For scores $z = [1, 2, 3]$ with class 3 true, find the probabilities, the cross-entropy loss and the error at the output.
7. Draw the network of the first figure from memory with every weight norm 1 instead of 0.8, and write the size of the error under each layer.

> **Answers.**
>
> 1. Four steps back, each multiplying by $0.9 \times 1 = 0.9$: $0.9^4 = 0.656$. With sigmoid each step multiplies by $0.9 \times 0.25 = 0.225$, and $0.225^4 = 0.0026$.
> 2. The matrix turns $(0, 1)$ into $(0, 0.4)$, of size 0.4. The formula gives $1 \times 0.8 \times 1 = 0.8$. The spectral norm is the largest stretch over all vectors, reached by $(1, 0)$; $(0, 1)$ is stretched less, so the formula is an upper bound.
> 3. $\sigma(0.5) = 0.622$, so $\sigma' = 0.622 \times 0.378 = 0.235$. $\tanh 0.5 = 0.462$, so $\tanh' = 1 - 0.214 = 0.786$. $\text{ReLU}'(0.5) = 1$.
> 4. Loss $= -\ln(1 - 0.2) = -\ln 0.8 = 0.223$. Derivative $= 0.2 / (0.2 \times 0.8) = 1.25$. With a sigmoid output, $\delta = 1.25 \times 0.16 = 0.2$, which is $\hat{y} - y$.
> 5. (a) $\hat{y} - y$. (b) $\hat{y} - y$. (c) $\hat{y} - y$, one entry per class. (d) $(\hat{y} - y)\,\hat{y}(1 - \hat{y})$.
> 6. The exponentials are 2.718, 7.389 and 20.086, adding to 30.193, so the probabilities are $[0.090, 0.245, 0.665]$. The loss is $-\ln 0.665 = 0.408$. The error is $[0.090, 0.245, -0.335]$.
> 7. Each step back multiplies by $1 \times 0.25 = 0.25$: 1 at layer 4, 0.25 at layer 3, 0.0625 at layer 2 and 0.0156 at layer 1, with no error under the input. Even with weights that do not shrink anything, the sigmoid alone cuts the error to under 2% in three steps.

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
  <text class="fig-note" x="142.6" y="124.8">0.915</text>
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
  <text class="fig-note" x="68" y="100">slope -3</text>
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
<svg viewBox="0 0 300 174" role="img" aria-label="A worked table for four classes with logits 2.0, 1.0, 0.1 and -1.0. Subtracting the largest, 2, gives 0, -1, -1.9 and -3. Their exponentials are 1.0000, 0.3679, 0.1496 and 0.0498, adding to 1.5672. Dividing gives p = 0.638, 0.235, 0.095 and 0.032. The true class, class 2, is highlighted, with y = 1. The gradient p minus y is 0.638, -0.765, 0.095 and 0.032. The loss is minus ln 0.2347, which is 1.449.">
  <style>.softmax-true { fill: var(--accent); fill-opacity: 0.16; stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="softmax-true" x="8.5" y="59.5" width="283" height="22" rx="4"/>
  <text class="fig-text" x="26" y="22" text-anchor="middle">class</text>
  <text class="fig-text" x="66" y="22" text-anchor="middle">z</text>
  <text class="fig-text" x="108" y="22" text-anchor="middle">z - 2</text>
  <text class="fig-text" x="152" y="22" text-anchor="middle">exp</text>
  <text class="fig-text" x="198" y="22" text-anchor="middle">p</text>
  <text class="fig-text" x="236" y="22" text-anchor="middle">y</text>
  <text class="fig-text" x="270" y="22" text-anchor="middle">p - y</text>
  <path class="fig-line" d="M8 30 H292"/>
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
