---
title: "[Draft] One neuron trained by hand: the forward pass, the chain rule and the update"
date: 2026-12-06
description: "How one sigmoid neuron learns from one example: the forward pass predicts and measures the loss, the chain rule finds the slope of the loss for the weight and the bias one link at a time, and gradient descent moves both a small step. A second pass shows the loss has fallen."
---

A neural network learns by repeating two passes over its data: a forward pass that makes a prediction and measures how wrong it is, and a backward pass that works out how each weight should change. [Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/) sketched this, and [Gradient descent for one neuron, derived with the chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) derived it for a neuron with no activation function. Here one neuron with a sigmoid activation is trained for one full step, with numbers small enough to follow by hand: the prediction, the loss, each link of the chain rule, the update, and a second pass that shows the loss has fallen. A network with hidden layers is trained by the same steps over a longer chain, so this small case is the pattern for the rest of the week.

## Training is two passes

```figure
graph
One neuron as a computational graph. The forward pass runs left to right and ends in the loss L. The backward pass runs right to left and gives the slope of L for each part. Training changes only the highlighted circles, the weight w and the bias b.
```

A computational graph draws a calculation as a chain of values, each computed from the ones before it ([All examples at once](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/#one-step-as-a-computational-graph)). In this one, the input $x$ is multiplied by the weight $w$, the bias $b$ is added to give the weighted sum $z$, the sigmoid turns $z$ into the output $y$, and the loss compares $y$ with the target $t$. A solid arrow with a head means "flows to". The dashed arrow is the backward pass.

Training repeats two passes. The **forward pass** computes the output from the input, and then the loss from the output: it predicts and measures, and changes nothing. The **backward pass** starts at the loss and works back towards the weight and the bias, finding the slope of the loss with respect to each of them. That backward pass is backpropagation ([Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/#training-backwards-backpropagation)). Gradient descent then uses the slopes to change the weight and the bias. One forward pass, one backward pass and one update make one training step.

## The problem: one input, one target

| Item | Value |
| --- | --- |
| Input | $x = 2$ |
| Weight, starting value | $w = 0.5$ |
| Bias, starting value | $b = 0.1$ |
| Activation | the sigmoid, $\sigma(z) = 1 / (1 + e^{-z})$ |
| Target | $t = 0.8$ |
| Loss | $L = \tfrac{1}{2}(y - t)^2$ |
| Learning rate | $\eta = 0.1$ |

Here $y$ is the neuron's output and $t$ the target; other weeks write the output $\hat{y}$ and the target $y$.

The sigmoid squeezes any number into the range 0 to 1 ([The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/)). The loss is half the squared error on this one example. The half is there for convenience: differentiating the square brings down a 2, and the half cancels it (step 1 of [Gradient descent for one neuron, derived with the chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/#step-1-the-loss-against-the-error)). The learning rate $\eta$ (the Greek letter eta) sets how long each step is.

A sigmoid output is usually trained with binary cross-entropy instead of squared error, for the reasons in [Binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/#why-not-squared-error). Squared error keeps the arithmetic short here. The method is the same for either loss: only the first link of the chain changes, and question 4 at the end works the cross-entropy version.

## The forward pass

```figure
forward
Three steps, one new value in each: the weighted sum, its sigmoid, and the loss. Each step uses only the values found before it.
```

Written out, the three steps are:

$$
\begin{aligned}
z &= wx + b = 0.5 \times 2 + 0.1 = 1.1 \\
y &= \sigma(1.1) = \frac{1}{1 + e^{-1.1}} \approx 0.75 \\
L &= \tfrac{1}{2}(0.75 - 0.8)^2 = \tfrac{1}{2}(-0.05)^2 = 0.00125
\end{aligned}
$$

The neuron predicts 0.75 where the target is 0.8. Its output is 0.05 too low, and the loss is 0.00125. The sigmoid of 1.1 is 0.7503 to four places; the working rounds it to 0.75 and carries the rounded value through, as a hand calculation would. The exact values are given after the backward pass. With the loss measured, the forward pass is complete.

## Only the weight and the bias can change

To lower the loss, something in the calculation has to change, and the only things that can change are the weight and the bias. The input $x = 2$ and the target $t = 0.8$ are data: they are what the neuron learns from, and they stay as they are. So training lowers the loss by changing $w$ and $b$, the neuron's parameters. Gradient descent says how ([Gradient descent: walking down the cost curve](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/)):

$$
w_{\text{new}} = w_{\text{old}} - \eta \, \frac{\partial L}{\partial w}, \qquad b_{\text{new}} = b_{\text{old}} - \eta \, \frac{\partial L}{\partial b}
$$

Here $\partial L / \partial w$ is the slope of the loss with respect to the weight: how fast $L$ changes when $w$ changes and everything else is held still. $\partial L / \partial b$ is the same for the bias. The minus sign moves each parameter against its slope, downhill, so the loss goes down. The old values 0.5 and 0.1 are known, and so is $\eta = 0.1$. The two slopes are all that is missing, and the backward pass finds them.

## The loss holds no w

The loss $L = \tfrac{1}{2}(y - t)^2$ holds only $y$, and only $z = wx + b$ holds $w$ and $b$, so the chain rule passes the slope back link by link as the product of the links' own slopes (their local derivatives), as [Gradient descent for one neuron, derived with the chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/#why-the-derivative-needs-a-chain) showed for a neuron with no activation function, in [its chain figure](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/#fig-chain). The sigmoid adds one link between $z$ and the output, so the weight's slope has three factors, and the bias has the same chain with $\partial z / \partial b$ as its last link:

$$
\frac{\partial L}{\partial w} = \frac{\partial L}{\partial y} \cdot \frac{\partial y}{\partial z} \cdot \frac{\partial z}{\partial w}
$$

## The three links, worked

Before reading on, differentiate $\tfrac{1}{2}(y - t)^2$ with respect to $y$, treating $t$ as a fixed number.

The first link is the loss against the output. The square brings down a 2, which cancels the half, and the inside, $y - t$, has slope 1 because $t$ is a constant. So

$$
\frac{\partial L}{\partial y} = y - t = 0.75 - 0.8 = -0.05
$$

The first link is the error itself, output minus target.

The second link is the slope of the sigmoid. Its formula, derived in [The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/#the-properties-and-the-slope-in-four-lines), is the sigmoid times one minus itself:

$$
\frac{\partial y}{\partial z} = \sigma(z)\,\bigl(1 - \sigma(z)\bigr) = y(1 - y) = 0.75 \times 0.25 = 0.1875
$$

It is read off the forward pass. The output $y$ is already known, so no new exponential is computed.

The third link comes from $z = wx + b$, exactly as for the linear neuron:

$$
\frac{\partial z}{\partial w} = x = 2, \qquad \frac{\partial z}{\partial b} = 1
$$

```figure
backward
The backward pass with numbers, running up from L at the bottom, where the slope of L with respect to itself is 1. Each dashed arrow multiplies by the local slope written beside it, and each box holds the slope of L at that point.
```

The chain rule multiplies the links:

$$
\begin{aligned}
\frac{\partial L}{\partial w} &= \frac{\partial L}{\partial y} \cdot \frac{\partial y}{\partial z} \cdot \frac{\partial z}{\partial w} = (-0.05) \times 0.1875 \times 2 = -0.01875 \\
\frac{\partial L}{\partial b} &= \frac{\partial L}{\partial y} \cdot \frac{\partial y}{\partial z} \cdot \frac{\partial z}{\partial b} = (-0.05) \times 0.1875 \times 1 = -0.009375
\end{aligned}
$$

The first two factors are shared, so they are multiplied once. Their product, $-0.009375$, is the slope of $L$ with respect to $z$, and it sits in the $z$ box of the figure. The weight's slope is that number times $x$, and the bias's slope is that number times 1. [Backpropagation through the network](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/) names this slope at $z$ the error term of the neuron and builds the three rules on it.

Written as fractions, the $\partial y$ and $\partial z$ seem to cancel and leave $\partial L / \partial w$, which is a memory aid and a check that the chain is joined up, as in [Gradient descent for one neuron, derived with the chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/#why-the-derivative-needs-a-chain).

With the sigmoid at full precision, $y = 0.750260$, the values are $L = 0.001237$, $\partial L / \partial y = -0.04974$, $\partial y / \partial z = 0.18737$, $\partial L / \partial w = -0.018640$ and $\partial L / \partial b = -0.009320$. They differ from the rounded chain in the third significant figure, and nothing below depends on the difference.

Both slopes are negative. A negative slope means the loss falls as the parameter rises, so the update will raise both $w$ and $b$. Raising them raises $z$, which raises $y$ towards 0.8. The sign comes from the first link: $y - t$ is negative because the output is below the target. The other two links are positive here (the sigmoid's slope always is, and $x = 2$ is positive), so they pass that sign through.

## Why this is backpropagation

```figure
longer
The chain from a weight to the loss. For the neuron here it has three links. For a weight one layer further back it has five, and that weight's slope is still the product of all its links.
```

Each quantity is a function of the one before it: $L$ of $y$, $y$ of $z$, $z$ of $w$ and $b$. That is why the chain rule applies, and why the slopes are found backwards: the link next to the loss is worked out first, and each step back multiplies by one more local slope. This is backpropagation in its smallest form.

A network with hidden layers is the same chain, longer. A weight in an earlier layer reaches the loss through every layer after it, so its chain runs through each of them, and its slope is the product of all those links. Each layer is a function of the layer before, so the backward pass goes through a network exactly as it went through this neuron. [Backpropagation through the network: three rules, the update, and why it is fast](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/) does this for a network with two hidden layers.

## The update, and one epoch

```figure
update
The update for both parameters. The step is the learning rate times the slope. Subtracting a negative step raises both values.
```

The update rule from above, with the two slopes and $\eta = 0.1$:

$$
\begin{aligned}
w &= 0.5 - 0.1 \times (-0.01875) = 0.5 + 0.001875 = 0.501875 \\
b &= 0.1 - 0.1 \times (-0.009375) = 0.1 + 0.0009375 = 0.1009375
\end{aligned}
$$

The weight moves twice as far as the bias, because its slope has the extra factor $x = 2$. Both changes are small, under 0.002, because the step is 0.1 times a slope that is itself a product of two small numbers: the error is only 0.05, and the sigmoid's slope at $z = 1.1$ is 0.1875.

That completes one forward pass, one backward pass and one update. An epoch, as [Logic gates, and how a perceptron learns its weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/#the-perceptron-learning-algorithm) defined it, is one pass over all the training examples; [One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/#mini-batch-iterations-and-epochs) counts its updates. This data set has a single example, so here one epoch is exactly one forward pass and one backward pass. With more examples an epoch holds more: 1,000 examples in batches of 250 give four forward passes, four backward passes and four updates per epoch. Training for 300 epochs runs the loop over the whole data 300 times.

The passes are repeated until the loss is small. Each repeat starts from the weight and bias the last update left: forward again with the new values, backward again, update again.

## Pass 2, and when to stop

The second forward pass uses the new parameters:

$$
\begin{aligned}
z_2 &= 0.501875 \times 2 + 0.1009375 = 1.1046875 \\
y_2 &= \sigma(1.1046875) = 0.751137 \\
L_2 &= \tfrac{1}{2}(0.751137 - 0.8)^2 = 0.001194
\end{aligned}
$$

The loss fell from 0.00125 to 0.001194 (from 0.001237 at full precision), and the output moved from 0.7503 to 0.7511, towards the target. The step worked, and it was small.

Training repeats the step until the loss falls below a chosen **stopping threshold** for the loss, such as 0.0001, and then stops. Since $L = \tfrac{1}{2}(y - t)^2$, a loss below 0.0001 means $y$ is within $\sqrt{2 \times 0.0001} = 0.0141$ of the target, so above 0.7859. At $\eta = 0.1$ that takes 81 updates:

| Updates | $w$ | $b$ | $y$ | $L$ |
| --- | --- | --- | --- | --- |
| 0 | 0.500000 | 0.100000 | 0.750260 | 0.001237 |
| 1 | 0.501864 | 0.100932 | 0.751132 | 0.001194 |
| 2 | 0.503691 | 0.101845 | 0.751985 | 0.001153 |
| 10 | 0.517084 | 0.108542 | 0.758177 | 0.000875 |
| 81 | 0.580210 | 0.140105 | 0.785923 | 0.000099 |

The table and the demo below compute the sigmoid at full precision, so after one update they show $w = 0.501864$ where the rounded hand working gave 0.501875, and $y = 0.751132$ where the hand working gave 0.751137. The steps stay small all the way. As $y$ nears 0.8 the error shrinks, so each step is a little smaller than the one before, and the sigmoid's slope stays between about 0.168 and 0.187.

The demo runs the same training. Each press of "1 step" or "10 steps" does that many forward passes, backward passes and updates, and the numbers at the top, the dot on the short line near the target and the loss curve all follow. The dashed line on the chart is the threshold. Before pressing anything, guess how many updates a learning rate of 1 needs to reach the threshold, then set the slider to 1, press reset, and count.

```js canvas title="Train one neuron" size=340x484 hide-code
// One sigmoid neuron trained on one example: x = 2, target t = 0.8,
// starting from w = 0.5 and b = 0.1, with the loss L = (y - t)^2 / 2.
// The weight is called wgt and the bias bias, because w and h are the
// canvas width and height.
// Each training step is a forward pass, a backward pass and an update,
// at the learning rate set by the slider. The sigmoid is computed at
// full precision, so the numbers match the table above the demo.
var X = 2, T = 0.8, W0 = 0.5, B0 = 0.1, LIMIT = 0.0001, MAX_STEPS = 5000;
var RATE_MIN = 0.1, RATE_MAX = 5;
var wgt, bias, steps, losses, firstBelow;
var rate = 0.1;
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', OFF = '#4a4e5c', GOAL = '#f2a65a';
// The line for y: the values at its ends and where it is drawn.
var Y_MIN = 0.74, Y_MAX = 0.81, NL = 24, NR = 316, NY = 112;
// The loss chart: its box, and the loss at the top of the box.
var CL = 64, CR = 320, CT = 166, CB = 300, L_TOP = 0.00125;
// The slider: track ends and height. It takes touches in a band 56
// units tall, so the band stays at least 44 px tall on a 320 px phone.
var TL = 24, TR = 316, TRACK = 396, BAND = 28;
// Buttons: one row at the bottom, each 104 by 56.
var BY = 422, BH = 56, BWID = 104, BX = [8, 118, 228];
var LABELS = ['1 step', '10 steps', 'reset'];
function sigmoid(z) { return 1 / (1 + Math.exp(-z)); }
function forward() {
  var z = wgt * X + bias;
  var y = sigmoid(z);
  return { z: z, y: y, L: 0.5 * (y - T) * (y - T) };
}
function reset() {
  wgt = W0; bias = B0; steps = 0; firstBelow = -1;
  losses = [forward().L];
}
// One training step.
function step() {
  if (steps >= MAX_STEPS) return;
  var f = forward();
  // The slope of L at z: dL/dy times dy/dz, that is (y - t) times y(1 - y).
  var dz = (f.y - T) * f.y * (1 - f.y);
  wgt -= rate * dz * X; // dL/dw is dz times x
  bias -= rate * dz;     // dL/db is dz times 1
  steps++;
  var L = forward().L;
  losses.push(L);
  if (firstBelow < 0 && L < LIMIT) firstBelow = steps;
}
function fmtL(L) { return L >= 0.000001 ? L.toFixed(6) : L.toExponential(1); }
function toYX(y) { return NL + (y - Y_MIN) / (Y_MAX - Y_MIN) * (NR - NL); }
function rateX(r) { return TL + (r - RATE_MIN) / (RATE_MAX - RATE_MIN) * (TR - TL); }
function rateFrom(px) {
  var r = RATE_MIN + (px - TL) / (TR - TL) * (RATE_MAX - RATE_MIN);
  r = Math.round(r * 10) / 10;
  return Math.max(RATE_MIN, Math.min(RATE_MAX, r));
}
function draw() {
  ctx.clearRect(0, 0, w, h);
  var f = forward();
  ctx.textBaseline = 'alphabetic';
  // The numbers after the last step.
  ctx.font = '14px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  ctx.fillText('updates: ' + steps, 16, 22);
  ctx.fillText('w = ' + wgt.toFixed(6) + '   b = ' + bias.toFixed(6), 16, 44);
  ctx.fillText('y = ' + f.y.toFixed(6) + '   L = ' + fmtL(f.L), 16, 66);
  // The line from 0.74 to 0.81, with the target and the output on it.
  ctx.strokeStyle = OFF; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(NL, NY); ctx.lineTo(NR, NY); ctx.stroke();
  ctx.font = '12px monospace'; ctx.textAlign = 'center';
  ctx.fillStyle = DIM; ctx.fillText('0.75', toYX(0.75), NY + 22);
  ctx.strokeStyle = DIM; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(toYX(0.75), NY - 5); ctx.lineTo(toYX(0.75), NY + 5); ctx.stroke();
  ctx.strokeStyle = GOAL; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(toYX(T), NY - 10); ctx.lineTo(toYX(T), NY + 10); ctx.stroke();
  ctx.fillStyle = GOAL; ctx.fillText('target 0.8', toYX(T), NY + 22);
  var yx = toYX(Math.max(Y_MIN, Math.min(Y_MAX, f.y)));
  ctx.fillStyle = LINE;
  ctx.beginPath(); ctx.arc(yx, NY, 6, 0, Math.PI * 2); ctx.fill();
  ctx.font = '14px monospace'; ctx.fillText('y', yx, NY - 12);
  // The loss chart: axes, the threshold, and the loss after each update.
  var span = Math.max(100, steps);
  function cx(k) { return CL + k / span * (CR - CL); }
  function cy(L) { return CB - Math.min(L, L_TOP) / L_TOP * (CB - CT); }
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(CL, CT); ctx.lineTo(CL, CB); ctx.lineTo(CR, CB); ctx.stroke();
  ctx.font = '12px monospace'; ctx.fillStyle = DIM;
  ctx.textAlign = 'left'; ctx.fillText('loss L', CL + 6, CT - 6);
  ctx.textAlign = 'right'; ctx.fillText('0.00125', CL - 4, CT + 4);
  ctx.fillText('0', CL - 4, CB + 4);
  ctx.textAlign = 'center';
  ctx.fillText('0', CL, CB + 18);
  ctx.fillText(String(span), CR - 12, CB + 18);
  ctx.fillText('updates', (CL + CR) / 2, CB + 18);
  ctx.strokeStyle = DIM; ctx.setLineDash([4, 3]);
  ctx.beginPath(); ctx.moveTo(CL, cy(LIMIT)); ctx.lineTo(CR, cy(LIMIT)); ctx.stroke();
  ctx.setLineDash([]);
  ctx.textAlign = 'right'; ctx.fillText('0.0001', CR, cy(LIMIT) - 6);
  ctx.strokeStyle = LINE; ctx.lineWidth = 2;
  ctx.beginPath();
  for (var k = 0; k < losses.length; k++) {
    if (k === 0) ctx.moveTo(cx(k), cy(losses[k])); else ctx.lineTo(cx(k), cy(losses[k]));
  }
  ctx.stroke();
  // When the loss first went below the threshold.
  ctx.font = '14px monospace'; ctx.textAlign = 'left';
  ctx.fillStyle = firstBelow >= 0 ? TEXT : DIM;
  ctx.fillText(firstBelow >= 0 ? 'below 0.0001 after ' + firstBelow + ' updates' : 'not below 0.0001 yet', 16, 346);
  // The slider for the learning rate.
  ctx.fillStyle = TEXT;
  ctx.fillText('learning rate = ' + rate.toFixed(1), 16, TRACK - 16);
  ctx.strokeStyle = OFF; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TRACK); ctx.lineTo(TR, TRACK); ctx.stroke();
  ctx.fillStyle = LINE;
  ctx.beginPath(); ctx.arc(rateX(rate), TRACK, 9, 0, Math.PI * 2); ctx.fill();
  // The three buttons.
  for (k = 0; k < 3; k++) {
    ctx.strokeStyle = DIM; ctx.lineWidth = 2;
    ctx.strokeRect(BX[k] + 1, BY + 1, BWID - 2, BH - 2);
    ctx.font = '14px monospace'; ctx.textAlign = 'center'; ctx.fillStyle = TEXT;
    ctx.fillText(LABELS[k], BX[k] + BWID / 2, BY + 33);
  }
}
function press_button(k) {
  if (k === 0) step();
  else if (k === 1) for (var i = 0; i < 10; i++) step();
  else reset();
}
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
function buttonAt(pos) {
  if (pos.y < BY || pos.y > BY + BH) return -1;
  for (var k = 0; k < 3; k++) if (pos.x >= BX[k] && pos.x <= BX[k] + BWID) return k;
  return -1;
}
var dragging = false, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  // Every press starts with no drag, so a drag the browser cancelled
  // cannot carry over into this one.
  dragging = false;
  var pos = getPos(e);
  var k = buttonAt(pos);
  if (k >= 0) {
    e.preventDefault();
    press_button(k);
    draw();
    return;
  }
  if (Math.abs(pos.y - TRACK) < BAND) {
    e.preventDefault();
    dragging = true;
    rate = rateFrom(pos.x);
    draw();
  }
  // A touch anywhere else still scrolls the page.
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  rate = rateFrom(getPos(e).x);
  draw();
}
function release() { dragging = false; }
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
addListener(canvas, 'touchcancel', release);
reset();
draw();
```

A learning rate of 1 reaches the threshold in 8 updates, 0.5 in 16, 2 in 4, and 5 in a single update. Each step moves the parameters by the rate times the slope, so a larger rate takes longer steps down the same slope. A larger rate is not always better. Past some size a step carries the output beyond the target and the loss jumps about ([The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/#the-learning-rate-sets-the-size-of-each-step)). For this neuron that happens just above the slider's range: from a rate of about 6.2 the first step passes 0.8, and at 20 it takes $y$ from 0.750 to 0.884 and then swings between about 0.75 and 0.89.

## A formula without the calculus

Once the chain has been worked in symbols, it is a formula that can be used again without differentiating. For a sigmoid neuron with half the squared error, the two slopes are

$$
\frac{\partial L}{\partial w} = (y - t)\,y(1 - y)\,x, \qquad \frac{\partial L}{\partial b} = (y - t)\,y(1 - y)
$$

where every quantity on the right comes from the forward pass. The update rule is the one linear regression uses in the Machine Learning subject: the new parameter is the old one minus the learning rate times the slope ([Gradient descent: walking down the cost curve](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/)). The thetas there play the part of $w$ and $b$ here. Only the slope differs from model to model, because each model has its own chain.

A large network has far too many weights for one hand-made formula each. [Backpropagation through the network](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/) works the chain rule once for any neuron in any layer and gets three rules that give every slope from the forward values. Those rules are the shortcut, and code libraries apply them automatically.

Running the loop for many epochs raises a fair worry. A large network trained for too long can fit its training data too closely and then do worse on new data. This overfitting happens in deep learning as in the rest of machine learning, and [Depth, width and designing a network that trains well](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/) covers it.

## What to remember

- Training repeats three things: a forward pass (predict, then measure the loss), a backward pass (find the slope of the loss for each parameter) and an update (move each parameter against its slope).
- Only the parameters change. The input and the target are data.
- The loss holds no $w$, so its slope is found link by link, as the product of three local slopes: $\partial L / \partial y$, $\partial y / \partial z$ and $\partial z / \partial w$. Multiplied, they give $(y - t) \cdot y(1 - y) \cdot x$. For the bias the last factor is 1.
- For $x = 2$, $w = 0.5$, $b = 0.1$, $t = 0.8$: $y \approx 0.75$, $L = 0.00125$, slopes $-0.01875$ and $-0.009375$, and with $\eta = 0.1$ the new values are $w = 0.501875$ and $b = 0.1009375$. The second pass gives $L = 0.001194$.
- A negative slope means raising the parameter lowers the loss.
- An epoch is one pass over all the training examples. The passes repeat until the loss is below a threshold.

## Test yourself

1. The same kind of neuron starts at $w = 0$, $b = 0$ and sees one example with $x = 1$, $t = 1$, with $\eta = 1$. Work out the forward pass, both slopes and the new $w$ and $b$. Then check that the loss fell.
2. A sigmoid neuron with half the squared error has input $x = 3$, and its forward pass gave $y = 0.6$ for a target of 1. Without redoing the forward pass, find $\partial L / \partial w$ and $\partial L / \partial b$.
3. In the worked example, change only the input to $x = -2$. Say which way the update moves $w$ and which way it moves $b$, and why they differ. Then check with numbers.
4. [Binary cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/) showed that with a sigmoid output and cross-entropy loss, the slope of the loss with respect to $z$ is simply $y - t$. Redo both slopes of the worked example ($y = 0.75$, $t = 0.8$, $x = 2$) with that loss, and compare them with the squared-error slopes.
5. A data set has 1,000 examples, trained in batches of 250. Someone says one epoch is one forward pass and one backward pass. Say what is wrong, and how many updates one epoch makes.
6. Draw the computational graph of the neuron from memory. Write the forward value on each part for the worked example, and then the slope of $L$ at each part.

> **Answers.**
>
> 1. $z = 0$, $y = 0.5$, $L = \tfrac{1}{2}(0.5 - 1)^2 = 0.125$. The links are $\partial L / \partial y = -0.5$, $\partial y / \partial z = 0.5 \times 0.5 = 0.25$ and $\partial z / \partial w = 1$, so $\partial L / \partial w = -0.125$ and $\partial L / \partial b = -0.125$. Then $w = 0 - 1 \times (-0.125)$, which is 0.125, and $b = 0.125$ too. Forward again: $z = 0.25$, $y = 0.5622$, $L = 0.0958$, down from 0.125.
> 2. $\partial L / \partial y = 0.6 - 1 = -0.4$ and $\partial y / \partial z = 0.6 \times 0.4 = 0.24$, so the slope at $z$ is $-0.096$. Then $\partial L / \partial w$ is $-0.096 \times 3 = -0.288$, and $\partial L / \partial b = -0.096$. The forward values are all that is needed.
> 3. The output is still below the target, so the slope at $z$ is still negative and $b$ still rises. The weight's slope is that number times $x$, and $x$ is now negative, so its slope is positive and $w$ falls. With a negative input, lowering $w$ raises $wx$, so lowering $w$ is what raises $y$. In numbers: $z = -0.9$, $y = 0.2891$, the slope at $z$ is $(y - t)\,y(1 - y)$, that is $-0.5109 \times 0.2055 = -0.1050$, so $\partial L / \partial b = -0.1050$ and $\partial L / \partial w = +0.2100$.
> 4. The slope at $z$ is $0.75 - 0.8 = -0.05$, so $\partial L / \partial w = -0.05 \times 2 = -0.1$ and $\partial L / \partial b = -0.05$. Both are $1 / 0.1875 \approx 5.3$ times the squared-error slopes, because the sigmoid's slope no longer multiplies them, so the same learning rate takes steps about 5 times longer.
> 5. An epoch is one pass over all 1,000 examples. With batches of 250 that is $1000 / 250 = 4$ batches, so 4 forward passes, 4 backward passes and 4 updates per epoch. One forward and one backward pass make one epoch only when the data is a single batch, as in the worked example with its one example.
> 6. $x$ and $w$ go into a multiply, $b$ is added to give $z$, the sigmoid gives $y$, and $y$ and $t$ go into the loss. Forward values: $x = 2$, $w = 0.5$, $b = 0.1$, $z = 1.1$, $y = 0.75$, $t = 0.8$, $L = 0.00125$. Slopes of $L$: 1 at $L$, $-0.05$ at $y$, $-0.009375$ at $z$, $-0.01875$ at $w$, $-0.009375$ at $b$.

## Figures

```html figure=graph
<svg viewBox="0 0 300 202" role="img" aria-label="One neuron as a computational graph, left to right. The input x and the weight w go into a multiply box, giving wx. The bias b comes up into an add box, giving z. A sigmoid box turns z into y. The target t comes up into a loss box with y, giving L. The weight and the bias are highlighted. A solid arrow above points right, labelled forward: values, then the loss. A dashed arrow below points left, labelled backward: slopes of L.">
  <style>.graph-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .graph-par { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .graph-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .graph-tip { fill: var(--accent); }</style>
  <defs><marker id="graph-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="graph-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="4" markerHeight="4" orient="auto"><path class="graph-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="150" y="16" text-anchor="middle">forward: values, then the loss</text>
  <path class="fig-line" d="M20 26 H284" marker-end="url(#graph-arrow)"/>
  <path class="fig-line" d="M34.1 70.4 L52 81.7" marker-end="url(#graph-arrow)" data-to="graph-mul"/>
  <path class="fig-line" d="M34.1 105.6 L52 94.3" marker-end="url(#graph-arrow)" data-to="graph-mul"/>
  <path class="fig-line" d="M76.5 88.5 H104" marker-end="url(#graph-arrow)" data-to="graph-add"/>
  <path class="fig-line" d="M116.5 128 V101" marker-end="url(#graph-arrow)" data-to="graph-add"/>
  <path class="fig-line" d="M128.5 88.5 H152" marker-end="url(#graph-arrow)" data-to="graph-sig"/>
  <path class="fig-line" d="M212.5 88.5 H236" marker-end="url(#graph-arrow)" data-to="graph-loss"/>
  <path class="fig-line" d="M263.5 128 V101" marker-end="url(#graph-arrow)" data-to="graph-loss"/>
  <circle class="graph-node" cx="24" cy="64" r="12"/>
  <text class="fig-note" x="24" y="68" text-anchor="middle">x</text>
  <circle class="graph-par" cx="24" cy="112" r="12"/>
  <text class="fig-text" x="24" y="116" text-anchor="middle">w</text>
  <rect class="fig-box" id="graph-mul" x="52.5" y="76.5" width="24" height="24" rx="4"/>
  <text class="fig-text" x="64.5" y="92.5" text-anchor="middle">×</text>
  <text class="fig-note" x="90.5" y="80" text-anchor="middle">wx</text>
  <rect class="fig-box" id="graph-add" x="104.5" y="76.5" width="24" height="24" rx="4"/>
  <text class="fig-text" x="116.5" y="92.5" text-anchor="middle">+</text>
  <circle class="graph-par" cx="116.5" cy="140" r="12"/>
  <text class="fig-text" x="116.5" y="144" text-anchor="middle">b</text>
  <text class="fig-note" x="140.5" y="80" text-anchor="middle">z</text>
  <rect class="fig-box" id="graph-sig" x="152.5" y="76.5" width="60" height="24" rx="4"/>
  <text class="fig-note" x="182.5" y="92.5" text-anchor="middle">sigmoid</text>
  <text class="fig-note" x="224.5" y="80" text-anchor="middle">y</text>
  <rect class="fig-box" id="graph-loss" x="236.5" y="76.5" width="54" height="24" rx="4"/>
  <text class="fig-text" x="263.5" y="92.5" text-anchor="middle">loss L</text>
  <circle class="graph-node" cx="263.5" cy="140" r="12"/>
  <text class="fig-note" x="263.5" y="144" text-anchor="middle">t</text>
  <path class="graph-back" d="M284 176 H20" marker-end="url(#graph-head)"/>
  <text class="fig-note" x="150" y="196" text-anchor="middle">backward: slopes of L</text>
</svg>
```

```html figure=forward
<svg viewBox="0 0 300 200" role="img" aria-label="Three panels, one per step, each with three boxes z, y and L in a row. Panel 1, weighted sum: 0.5 times 2 plus 0.1 gives z = 1.1, highlighted; y and L are empty. Panel 2, sigmoid: sigmoid of 1.1 gives y = 0.75, highlighted. Panel 3, loss: one half of 0.75 minus 0.8, squared, gives L = 0.00125, highlighted.">
  <style>.forward-new { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="forward-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="20">1 weighted sum</text>
  <text class="fig-note" x="136.5" y="20" text-anchor="middle">z</text>
  <text class="fig-note" x="196.5" y="20" text-anchor="middle">y</text>
  <text class="fig-note" x="262.5" y="20" text-anchor="middle">L</text>
  <text class="fig-text" x="8" y="51">0.5 × 2 + 0.1</text>
  <rect class="forward-new" x="112.5" y="32.5" width="48" height="28" rx="4"/>
  <rect class="fig-box" x="172.5" y="32.5" width="48" height="28" rx="4"/>
  <rect class="fig-box" x="232.5" y="32.5" width="60" height="28" rx="4"/>
  <path class="fig-line" d="M160.5 46.5 H172" marker-end="url(#forward-arrow)"/>
  <path class="fig-line" d="M220.5 46.5 H232" marker-end="url(#forward-arrow)"/>
  <text class="fig-text" x="136.5" y="51" text-anchor="middle">1.1</text>
  <path class="fig-line" d="M8 70.5 H292"/>
  <text class="fig-note" x="8" y="84">2 sigmoid</text>
  <text class="fig-note" x="136.5" y="84" text-anchor="middle">z</text>
  <text class="fig-note" x="196.5" y="84" text-anchor="middle">y</text>
  <text class="fig-note" x="262.5" y="84" text-anchor="middle">L</text>
  <text class="fig-text" x="8" y="115">sigmoid(1.1)</text>
  <rect class="fig-box" x="112.5" y="96.5" width="48" height="28" rx="4"/>
  <rect class="forward-new" x="172.5" y="96.5" width="48" height="28" rx="4"/>
  <rect class="fig-box" x="232.5" y="96.5" width="60" height="28" rx="4"/>
  <path class="fig-line" d="M160.5 110.5 H172" marker-end="url(#forward-arrow)"/>
  <path class="fig-line" d="M220.5 110.5 H232" marker-end="url(#forward-arrow)"/>
  <text class="fig-note" x="136.5" y="115" text-anchor="middle">1.1</text>
  <text class="fig-text" x="196.5" y="115" text-anchor="middle">0.75</text>
  <path class="fig-line" d="M8 134.5 H292"/>
  <text class="fig-note" x="8" y="148">3 loss</text>
  <text class="fig-note" x="136.5" y="148" text-anchor="middle">z</text>
  <text class="fig-note" x="196.5" y="148" text-anchor="middle">y</text>
  <text class="fig-note" x="262.5" y="148" text-anchor="middle">L</text>
  <text class="fig-text" x="8" y="179">½(0.75 − 0.8)²</text>
  <rect class="fig-box" x="112.5" y="160.5" width="48" height="28" rx="4"/>
  <rect class="fig-box" x="172.5" y="160.5" width="48" height="28" rx="4"/>
  <rect class="forward-new" x="232.5" y="160.5" width="60" height="28" rx="4"/>
  <path class="fig-line" d="M160.5 174.5 H172" marker-end="url(#forward-arrow)"/>
  <path class="fig-line" d="M220.5 174.5 H232" marker-end="url(#forward-arrow)"/>
  <text class="fig-note" x="136.5" y="179" text-anchor="middle">1.1</text>
  <text class="fig-note" x="196.5" y="179" text-anchor="middle">0.75</text>
  <text class="fig-text" x="262.5" y="179" text-anchor="middle">0.00125</text>
</svg>
```

```html figure=backward
<svg viewBox="0 0 300 280" role="img" aria-label="The backward pass as boxes from bottom to top. At L, at the bottom, the slope is 1. A dashed arrow up, times y minus t, which is minus 0.05, gives minus 0.05 at y. A dashed arrow up, times y times 1 minus y, which is 0.1875, gives minus 0.009375 at z. From z two dashed arrows go up: times x = 2 gives minus 0.01875 at w; times 1 gives minus 0.009375 at b. The w and b boxes, at the top, are highlighted.">
  <style>.backward-g { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .backward-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .backward-tip { fill: var(--accent); } .backward-d { fill: var(--accent); }</style>
  <defs><marker id="backward-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="4" markerHeight="4" orient="auto"><path class="backward-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="150" y="14" text-anchor="middle">slope of L, passed back up</text>
  <rect class="backward-g" id="backward-w" x="16.5" y="24.5" width="120" height="28" rx="4"/>
  <text class="fig-text" x="76.5" y="43" text-anchor="middle">at w: −0.01875</text>
  <rect class="backward-g" id="backward-b" x="164.5" y="24.5" width="120" height="28" rx="4"/>
  <text class="fig-text" x="224.5" y="43" text-anchor="middle">at b: −0.009375</text>
  <path class="backward-back" d="M130 108.5 L92 53" marker-end="url(#backward-head)" data-to="backward-w"/>
  <path class="backward-back" d="M171 108.5 L209 53" marker-end="url(#backward-head)" data-to="backward-b"/>
  <text class="fig-text backward-d" x="104" y="84" text-anchor="end">× x = 2</text>
  <text class="fig-text backward-d" x="197" y="84">× 1</text>
  <rect class="fig-box" id="backward-z" x="90.5" y="108.5" width="120" height="28" rx="4"/>
  <text class="fig-note" x="150.5" y="127" text-anchor="middle">at z: −0.009375</text>
  <path class="backward-back" d="M150.5 176.5 V137" marker-end="url(#backward-head)" data-to="backward-z"/>
  <text class="fig-text backward-d" x="162" y="154">× y(1 − y)</text>
  <text class="fig-note" x="162" y="170">y(1 − y) = 0.1875</text>
  <rect class="fig-box" id="backward-y" x="90.5" y="176.5" width="120" height="28" rx="4"/>
  <text class="fig-note" x="150.5" y="195" text-anchor="middle">at y: −0.05</text>
  <path class="backward-back" d="M150.5 244.5 V205" marker-end="url(#backward-head)" data-to="backward-y"/>
  <text class="fig-text backward-d" x="162" y="222">× (y − t)</text>
  <text class="fig-note" x="162" y="238">y − t = −0.05</text>
  <rect class="fig-box" id="backward-l" x="90.5" y="244.5" width="120" height="28" rx="4"/>
  <text class="fig-note" x="150.5" y="263" text-anchor="middle">at L: 1</text>
</svg>
```

```html figure=longer
<svg viewBox="0 0 300 152" role="img" aria-label="Two chains, aligned on the loss at the right. Top, one neuron: w, z, y, L, three links, with a dashed backward arrow under them. Bottom, a weight one layer further back: w1, z1, h, z2, y, L, five links, with a longer dashed backward arrow. The extra nodes w1, z1 and h are highlighted.">
  <style>.longer-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .longer-new { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .longer-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .longer-tip { fill: var(--accent); }</style>
  <defs><marker id="longer-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="longer-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="4" markerHeight="4" orient="auto"><path class="longer-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="16">one neuron: 3 links</text>
  <path class="fig-line" d="M144 40 H168" marker-end="url(#longer-arrow)"/>
  <path class="fig-line" d="M192 40 H216" marker-end="url(#longer-arrow)"/>
  <path class="fig-line" d="M240 40 H264" marker-end="url(#longer-arrow)"/>
  <circle class="longer-node" cx="132" cy="40" r="12"/>
  <circle class="longer-node" cx="180" cy="40" r="12"/>
  <circle class="longer-node" cx="228" cy="40" r="12"/>
  <circle class="longer-node" cx="276" cy="40" r="12"/>
  <text class="fig-note" x="132" y="44" text-anchor="middle">w</text>
  <text class="fig-note" x="180" y="44" text-anchor="middle">z</text>
  <text class="fig-note" x="228" y="44" text-anchor="middle">y</text>
  <text class="fig-note" x="276" y="44" text-anchor="middle">L</text>
  <path class="longer-back" d="M276 64 H132" marker-end="url(#longer-head)"/>
  <text class="fig-note" x="8" y="92">a layer further back: 5 links</text>
  <path class="fig-line" d="M48 116 H72" marker-end="url(#longer-arrow)"/>
  <path class="fig-line" d="M96 116 H120" marker-end="url(#longer-arrow)"/>
  <path class="fig-line" d="M144 116 H168" marker-end="url(#longer-arrow)"/>
  <path class="fig-line" d="M192 116 H216" marker-end="url(#longer-arrow)"/>
  <path class="fig-line" d="M240 116 H264" marker-end="url(#longer-arrow)"/>
  <circle class="longer-new" cx="36" cy="116" r="12"/>
  <circle class="longer-new" cx="84" cy="116" r="12"/>
  <circle class="longer-new" cx="132" cy="116" r="12"/>
  <circle class="longer-node" cx="180" cy="116" r="12"/>
  <circle class="longer-node" cx="228" cy="116" r="12"/>
  <circle class="longer-node" cx="276" cy="116" r="12"/>
  <text class="fig-text" x="36" y="120" text-anchor="middle">w<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="84" y="120" text-anchor="middle">z<tspan dy="3">1</tspan></text>
  <text class="fig-text" x="132" y="120" text-anchor="middle">h</text>
  <text class="fig-note" x="180" y="120" text-anchor="middle">z<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="228" y="120" text-anchor="middle">y</text>
  <text class="fig-note" x="276" y="120" text-anchor="middle">L</text>
  <path class="longer-back" d="M276 140 H36" marker-end="url(#longer-head)"/>
</svg>
```

```html figure=update
<svg viewBox="0 0 300 190" role="img" aria-label="A worked update in two columns, w and b. Old value: 0.5 and 0.1. Slope of L: minus 0.01875 and minus 0.009375. Step, 0.1 times the slope: minus 0.001875 and minus 0.0009375. New value, old minus step, highlighted: 0.501875 and 0.1009375. A note: a negative slope raises both.">
  <style>.update-new { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="168.5" y="20" text-anchor="middle">w</text>
  <text class="fig-text" x="252.5" y="20" text-anchor="middle">b</text>
  <path class="fig-line" d="M8 28.5 H292"/>
  <text class="fig-note" x="8" y="50">old value</text>
  <text class="fig-note" x="168.5" y="50" text-anchor="middle">0.5</text>
  <text class="fig-note" x="252.5" y="50" text-anchor="middle">0.1</text>
  <text class="fig-note" x="8" y="78">slope of L</text>
  <text class="fig-note" x="168.5" y="78" text-anchor="middle">−0.01875</text>
  <text class="fig-note" x="252.5" y="78" text-anchor="middle">−0.009375</text>
  <text class="fig-note" x="8" y="106">step = 0.1 × slope</text>
  <text class="fig-note" x="168.5" y="106" text-anchor="middle">−0.001875</text>
  <text class="fig-note" x="252.5" y="106" text-anchor="middle">−0.0009375</text>
  <text class="fig-text" x="8" y="141">new = old − step</text>
  <rect class="update-new" x="128.5" y="122.5" width="80" height="28" rx="4"/>
  <rect class="update-new" x="212.5" y="122.5" width="80" height="28" rx="4"/>
  <text class="fig-text" x="168.5" y="141" text-anchor="middle">0.501875</text>
  <text class="fig-text" x="252.5" y="141" text-anchor="middle">0.1009375</text>
  <text class="fig-note" x="8" y="176">a negative slope raises both</text>
</svg>
```
