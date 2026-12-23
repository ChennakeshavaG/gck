---
title: "One neuron trained by hand: the forward pass, the chain rule and the update"
date: 2026-12-06
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Every number of one training step, worked by hand on a sigmoid neuron: forward pass, backward pass, update, and a second pass to check the loss fell."
---

The [previous post](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/01-what-a-hidden-layer-adds/) showed that a hidden layer's weights sit inside a bend, an activation function, and are found by training: following slopes back through that bend. This post shows how that works, on the smallest case that has the bend in it: one neuron, one input, sigmoid activation, one training example. Every number is worked by hand.

The method in outline was covered [in week 1](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/), and [week 3](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) carried out the full derivation for a neuron with no activation function. What is new here is one more link in the chain, the sigmoid. After the update, a second forward pass confirms the loss fell.

A network with hidden layers follows the same steps through longer chains. So this single neuron is the pattern for everything that follows this week.

## Training is two passes, then an update

A [computational graph](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/) draws a calculation as a chain of values, each computed from the ones before it. For this neuron the chain is: the input $x$ times weight $w$, plus bias $b$, gives the weighted sum $z$. The [sigmoid](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) turns $z$ into the output $y$. The loss $L$ compares $y$ with the target $t$.

```figure
graph
One neuron as a computational graph. Solid arrows left to right show the forward pass. Dashed arrows right to left show the backward pass, carrying slopes of L. The weight w and bias b are highlighted as the only values training changes.
```

Training has three parts:

1. **Forward pass.** Compute the output from the input, then the loss from the output. It predicts and measures. It changes nothing.
2. **Backward pass.** Start at the loss and work back to $w$ and $b$, finding the slope of the loss for each. This is [backpropagation](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/). It only finds slopes; it changes nothing either.
3. **Update.** [Gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) uses the slopes to change $w$ and $b$.

One training step is one forward pass, one backward pass, one update.

## The example

| Item | Value |
|---|---|
| Input $x$ | 2 |
| Weight $w$ at the start | 0.5 |
| Bias $b$ at the start | 0.1 |
| Target $t$ | 0.8 |
| Learning rate $\eta$ | 0.1 |

The activation function is the [sigmoid](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/), which squeezes any number to between 0 and 1:

$$
\sigma(z) = \frac{1}{1 + e^{-z}}
$$

The loss is half the squared error on this one example:

$$
L = \tfrac{1}{2}(y - t)^2
$$

The half is a convenience: differentiating the square brings down a 2, and [the half cancels it](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/). The lowest point of the loss stays where it was.

A note on letters: $y$ here means the neuron's output and $t$ means the target. Most other posts in this course write $\hat{y}$ for the output and $y$ for the target.

The Greek letter $\eta$ (eta) is the learning rate, which scales each step. The machine learning posts write $\alpha$ for it.

A sigmoid output is usually trained with [binary cross-entropy, not squared error](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/). Squared error is used here because it keeps the arithmetic short. The method is the same for either loss; only the first link of the chain changes. A question at the end works the cross-entropy version.

## The forward pass

Three steps, each using only values already found:

$$
\begin{aligned}
z &= wx + b \\
  &= 0.5 \times 2 + 0.1 \\
  &= 1.1
\end{aligned}
$$

$$
\begin{aligned}
y &= \sigma(1.1) \\
  &= \frac{1}{1 + e^{-1.1}} \\
  &\approx 0.75
\end{aligned}
$$

$$
\begin{aligned}
L &= \tfrac{1}{2}(0.75 - 0.8)^2 \\
  &= \tfrac{1}{2}(-0.05)^2 \\
  &= 0.00125
\end{aligned}
$$

```figure
forward
Three panels, one per step. Each panel highlights the new value computed in that step: z = 1.1, then y = 0.75, then L = 0.00125.
```

The output is 0.75, the target is 0.8: the neuron is 0.05 too low. The loss is 0.00125.

The sigmoid gives $\sigma(1.1) = 0.7503$ to four decimal places. This is rounded to 0.75 and the rounded value carried through, as you would do by hand. The difference is small; unrounded values are given after the backward pass.

The loss is measured: the forward pass is complete.

## Only the weight and the bias can change

The loss should be lower. What in the calculation may be changed?

The input $x = 2$ and the target $t = 0.8$ are data, what the neuron learns from. They are fixed. That leaves $w$ and $b$, the **parameters**.

The [gradient descent update rule](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/) says:

$$
\begin{aligned}
w_{\text{new}} &= w_{\text{old}}
  - \eta \, \frac{\partial L}{\partial w} \\
b_{\text{new}} &= b_{\text{old}}
  - \eta \, \frac{\partial L}{\partial b}
\end{aligned}
$$

The symbol $\partial L / \partial w$ is the slope of the loss with respect to $w$: how fast $L$ changes when $w$ changes, with everything else held still. The same for $b$.

The minus sign moves each parameter against its slope, downhill. The loss goes down, provided $\eta$ is [small enough](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/).

What is known so far: $w = 0.5$, $b = 0.1$, $\eta = 0.1$. What is missing: the two slopes. The backward pass finds them.

## The loss holds no $w$

Where is $w$ in $L = \tfrac{1}{2}(y - t)^2$?

Nowhere. $L$ holds only $y$ (and the fixed $t$). And $y = \sigma(z)$ holds only $z$. Only $z = wx + b$ holds $w$ and $b$.

So the slope of $L$ with respect to $w$ cannot be found in one step. Instead, find the slope of each link on its own (its [**local derivative**](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/)), then multiply them together. This is the [chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/).

The [neuron without activation](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) gave its weighted sum out directly, so $z$ was the output. (That post also counted the error as a link of its own; here it is inside the first link.) The sigmoid adds one link, between $z$ and the output:

$$
\frac{\partial L}{\partial w}
  = \frac{\partial L}{\partial y}
  \cdot \frac{\partial y}{\partial z}
  \cdot \frac{\partial z}{\partial w}
$$

For the bias, the chain is the same except the last link becomes $\partial z / \partial b$.

Notice that $\partial y$ appears above and below, as though the factors cancel, leaving $\partial L / \partial w$. The same for $\partial z$. This is a useful memory aid and a check that the chain is joined up, but [these are not ordinary fractions, so cancelling is not a proof](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/).

## The three links

Before reading on, try this: differentiate $\tfrac{1}{2}(y - t)^2$ with respect to $y$, treating $t$ as a fixed number.

**Link 1: the loss against the output.** The 2 from the square cancels the half. Inside the parentheses, $y - t$ has slope 1 with respect to $y$ (the constant $t$ contributes 0). What remains is the error, output minus target:

$$
\begin{aligned}
\frac{\partial L}{\partial y} &= y - t \\
  &= 0.75 - 0.8 \\
  &= -0.05
\end{aligned}
$$

**Link 2: the output against $z$.** This is the slope of the sigmoid, which is [sigmoid times one minus itself](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/):

$$
\begin{aligned}
\frac{\partial y}{\partial z}
  &= \sigma(z)\,(1 - \sigma(z)) \\
  &= y(1 - y) \\
  &= 0.75 \times 0.25 \\
  &= 0.1875
\end{aligned}
$$

Because $y$ is already known from the forward pass, there is no new exponential to compute.

**Link 3: the weighted sum against the parameters.** From $z = wx + b$: for $w$, the term $wx$ gives $x$ and the constant $b$ gives 0. For $b$, the term $wx$ gives 0 and $b$ gives 1. This is the [same as the neuron without activation](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/):

$$
\frac{\partial z}{\partial w} = x = 2,
\quad
\frac{\partial z}{\partial b} = 1
$$

**Multiplied together:**

$$
\begin{aligned}
\frac{\partial L}{\partial w}
  &= -0.05 \times 0.1875 \times 2 \\
  &= -0.01875
\end{aligned}
$$

$$
\begin{aligned}
\frac{\partial L}{\partial b}
  &= -0.05 \times 0.1875 \times 1 \\
  &= -0.009375
\end{aligned}
$$

The first two factors are shared: $-0.05 \times 0.1875 = -0.009375$, the slope of $L$ at $z$. The weight slope is that times $x$; the bias slope is that times 1.

The slope at $z$ gets a name later, the neuron's error term, and [three rules are built on it](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/).

```figure
backward
The backward pass, from L at the bottom upwards. Each dashed arrow multiplies by the local derivative beside it. At L the slope is 1, at y it is minus 0.05, at z it is minus 0.009375. From z the chain splits: times x = 2 gives minus 0.01875 at w, times 1 gives minus 0.009375 at b. The w and b boxes are highlighted.
```

### Unrounded values

The forward pass rounded $\sigma(1.1)$ to 0.75. Here are the rounded values, then the unrounded ones.

| Quantity | Rounded |
|---|---|
| $y$ | 0.75 |
| $L$ | 0.00125 |
| $\partial L / \partial y$ | $-0.05$ |
| $\partial y / \partial z$ | 0.1875 |
| $\partial L / \partial w$ | $-0.01875$ |
| $\partial L / \partial b$ | $-0.009375$ |

| Quantity | Unrounded |
|---|---|
| $y$ | 0.750260 |
| $L$ | 0.001237 |
| $\partial L / \partial y$ | $-0.04974$ |
| $\partial y / \partial z$ | 0.18737 |
| $\partial L / \partial w$ | $-0.018640$ |
| $\partial L / \partial b$ | $-0.009320$ |

The slopes for $w$ and $b$ differ by about 0.6 percent. No conclusion below depends on the difference.

### What the signs say

Both slopes are negative. A negative slope means that raising the parameter a little would lower the loss. So the update will raise both $w$ and $b$.

Raising them raises $z$, which raises $y$ towards the target 0.8. For $w$ this only works because $x$ is positive: a larger $w$ times a positive $x$ gives a larger $wx$. A negative $x$ would reverse the sign of the weight's slope (a question at the end explores this).

The sign comes from link 1: the output is below the target, so $y - t$ is negative. The other two links are both positive here: the sigmoid's slope is always positive, and $x = 2$ is positive.

## The update, and one epoch

```figure
update
Two columns, w and b. Old value, slope of L, step (0.1 times slope), new value. Both new values are highlighted. A note says a negative slope raises both.
```

$$
\begin{aligned}
w &= 0.5 - 0.1 \times (-0.01875) \\
  &= 0.5 + 0.001875 \\
  &= 0.501875
\end{aligned}
$$

$$
\begin{aligned}
b &= 0.1 - 0.1 \times (-0.009375) \\
  &= 0.1 + 0.0009375 \\
  &= 0.1009375
\end{aligned}
$$

Subtracting a negative step is the same as adding, so both rise.

Both slopes come from the old $w$ and $b$; then both parameters change together. The weight moves twice as far as the bias because of the extra factor $x = 2$. Both changes are under 0.002: a learning rate of 0.1 times a slope that is itself small (the error is only 0.05, the sigmoid's slope is 0.1875).

An [**epoch**](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/) is one pass over all the training examples.

Here there is only one example, so one epoch is one forward pass, one backward pass, one update. That is true only when all the data goes through in one batch.

With 1,000 examples ($N = 1000$ rows) and batches of 250, there are [4 batches per epoch](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/): 4 forward passes, 4 backward passes, 4 updates. Training for 300 epochs means the whole data is gone through 300 times, which here makes $300 \times 4 = 1200$ updates. With the single example of this post, 300 epochs are 300 updates.

Each repeat starts from the $w$ and $b$ the last update left: forward, backward, update.

## Pass 2: did the loss fall?

Before computing, predict: does $y$ go up or down?

The update raised both $w$ and $b$, so $z$ rises, so $\sigma(z)$ rises. The output should go up, towards the target.

Forward again with the new values:

$$
\begin{aligned}
z_{\text{new}} &= 0.501875 \times 2 + 0.1009375 \\
    &= 1.1046875
\end{aligned}
$$

$$
\begin{aligned}
y_{\text{new}} &= \sigma(1.1046875) \\
    &= 0.751137
\end{aligned}
$$

$$
\begin{aligned}
L_{\text{new}} &= \tfrac{1}{2}(0.751137 - 0.8)^2 \\
    &= 0.001194
\end{aligned}
$$

The subscript "new" means values in the second pass, worked from the new $w$ and $b$.

The loss went from 0.001237 (the unrounded first pass, the fair comparison since $y_{\text{new}}$ is not rounded to two places) down to 0.001194. The output went from 0.7503 to 0.7511, towards 0.8. A small step in the right direction.

## When to stop

A **stopping threshold** is a loss chosen in advance, such as 0.0001. Training stops once the loss falls below it. The output is then close to the target.

With $L = \tfrac{1}{2}(y - t)^2$ below 0.0001, the output is within $\sqrt{2 \times 0.0001} = 0.0141$ of the target. Coming from below, that means $y$ above 0.7859.

At $\eta = 0.1$, the loss crosses the threshold after 81 updates. Here are the unrounded values at a few points along the way, where step 10 means after 10 updates.

| Step | $y$ | $L$ |
|---|---|---|
| 0 | 0.750260 | 0.001237 |
| 1 | 0.751132 | 0.001194 |
| 2 | 0.751985 | 0.001153 |
| 10 | 0.758177 | 0.000875 |
| 81 | 0.785923 | 0.000099 |

| Step | $w$ | $b$ |
|---|---|---|
| 0 | 0.500000 | 0.100000 |
| 1 | 0.501864 | 0.100932 |
| 2 | 0.503691 | 0.101845 |
| 10 | 0.517084 | 0.108542 |
| 81 | 0.580210 | 0.140105 |

After one update the unrounded values are $w = 0.501864$ and $y = 0.751132$; the rounded hand working gave 0.501875 and 0.751137.

Each step is a little smaller than the one before: as $y$ nears 0.8 the error shrinks. The sigmoid's slope hardly changes over this range, going from 0.187 down to 0.168.

## Train it yourself

The demo below runs the same training live. It has buttons for 1 step (one forward pass, one backward pass, one update), 10 steps, and reset. A slider sets the learning rate from 0.1 to 5. The numbers at the top show $w$, $b$, $y$, and $L$ after each step, the dot on the line tracks $y$ against the target, and the chart shows the loss over time. A dashed line marks the threshold 0.0001, and the demo reports how many updates it took to get below.

Before pressing anything: guess how many updates a learning rate of 1 needs. Then slide to 1, reset, and count.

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

Here are the answers for several learning rates:

| Learning rate | Updates to threshold |
|---|---|
| 0.1 | 81 |
| 0.5 | 16 |
| 1 | 8 |
| 2 | 4 |
| 5 | 1 |

A larger learning rate means a longer step (step equals rate times slope), so fewer updates to reach the threshold.

But [larger is not always better](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/). For this neuron and this example, just past the slider's end:

- From about 6.2, the first step carries $y$ past 0.8. At a rate of 10 the output goes 0.750, 0.827, 0.798, then settles at 0.8. Overshooting alone does no harm here.
- Above about 15.6 it never settles. At 20, the first step takes $y$ from 0.750 to 0.884, then it keeps jumping between about 0.75 and 0.89.

These limits belong to this neuron and this example. Other data, other limits.

## Why this is backpropagation

Each quantity is a function of the one before it: $L$ of $y$, $y$ of $z$, $z$ of $w$ and $b$. That is why the chain rule applies.

The slopes are found backwards: the link next to the loss first, then each step back multiplies by one more local derivative. This is [backpropagation](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/) in its smallest form.

In a network with hidden layers, each layer is a function of the layer before it. A weight in an earlier layer reaches the loss through every later layer, so its chain is longer. With one neuron in each layer there is one path, and the slope is the product of all its links. With [several neurons in a layer there are several paths from the weight to the loss](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/): multiply along each path, then add over the paths. [Backpropagation does this adding layer by layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/).

```figure
longer
Two chains aligned on the loss at the right. Top: one neuron, w to z to y to L, three links. Bottom: a weight one layer further back, w1 to z1 to h to z2 to y to L, five links. The extra nodes are highlighted. In this figure z2 is the second neuron's weighted sum.
```

## A formula without the calculus

Must the calculus be redone every time? No. Worked once in symbols, the chain becomes a formula. For a sigmoid neuron with half the squared error:

$$
\begin{aligned}
\frac{\partial L}{\partial w}
  &= (y - t)\,y(1 - y)\,x \\
\frac{\partial L}{\partial b}
  &= (y - t)\,y(1 - y)
\end{aligned}
$$

Everything on the right comes from the forward pass.

The update rule is the same one [linear regression uses](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/): new equals old minus learning rate times slope. The $\theta$ parameters there play the part of $w$ and $b$. Only the slope expression differs from model to model: each model and loss has its own chain.

In a large network there are far too many weights to write a hand-made formula for each one. The chain rule worked once for any neuron in any layer gives [three rules](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/) that compute every slope from the forward values. Libraries such as PyTorch and TensorFlow apply the chain rule automatically.

One more thing to watch for over many epochs: a large network trained too long can fit its training data too closely, then do worse on new data. This is overfitting, and it [matters in deep learning too](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/).

## Symbols

| Symbol | How to say it, and what it means |
|---|---|
| $x$ | "x": the input |
| $w$, $b$ | "w", "b": weight and bias, the two parameters |
| $z$ | "z": the weighted sum, $wx + b$ |
| $\sigma(z)$ | "sigma of z": the sigmoid of $z$ |
| $y$ | "y": the neuron's output, $\sigma(z)$. $\hat{y}$ in most other posts |
| $t$ | "t": the target |
| $L$ | "L": the loss, half the squared error here |
| $\eta$ | "eta": the learning rate |
| $\partial L / \partial w$ | "partial L by partial w": slope of the loss with respect to $w$, everything else held still |
| $z_{\text{new}}$, $y_{\text{new}}$, $L_{\text{new}}$ | "z new", "y new", "L new": values in the second pass |
| $N$ | "N": number of training examples |

## What to remember

- One training step: forward pass (predict, measure the loss), backward pass (slope of the loss for each parameter), update (each parameter moves against its slope).
- Only the parameters change. Input and target are data.
- The loss holds no $w$: the slope is found link by link, as a product of three local derivatives: $(y - t) \cdot y(1 - y) \cdot x$. For the bias the last factor is 1.
- With $x = 2$, $w = 0.5$, $b = 0.1$, $t = 0.8$: $y \approx 0.75$, $L = 0.00125$, slopes $-0.01875$ and $-0.009375$. With $\eta = 0.1$: $w = 0.501875$, $b = 0.1009375$. Second pass $L = 0.001194$.
- A negative slope means raising the parameter a little lowers the loss.
- An epoch is one pass over all the training examples. Repeat until the loss is below a threshold.

## Test yourself

1. Same kind of neuron, $w = 0$, $b = 0$, one example with $x = 1$, $t = 1$, $\eta = 1$. Do the forward pass, find both slopes, compute the new $w$ and $b$, then check that the loss fell.

2. A sigmoid neuron with half the squared error, $x = 3$. The forward pass gave $y = 0.6$, target is 1. Find both slopes without redoing the forward pass.

3. The worked example with only the input changed to $x = -2$. Before computing: which way does $w$ move, which way does $b$, and why do they differ? Then find the numbers.

4. [Binary cross-entropy with a sigmoid output](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/): the slope of the loss at $z$ is simply $y - t$. Redo both slopes of the worked example ($y = 0.75$, $t = 0.8$, $x = 2$) and compare.

5. 1,000 examples, batches of 250. Someone says one epoch is one forward pass and one backward pass. What is wrong, and how many updates are there per epoch?

6. Draw the computational graph of the neuron from memory. Write the forward value on each node, then the slope of $L$ at each node.

> **Answers.**
>
> **1.** $z = 0 \times 1 + 0 = 0$, $y = \sigma(0) = 0.5$, $L = \tfrac{1}{2}(0.5 - 1)^2 = 0.125$. The three links: $0.5 - 1 = -0.5$, then $0.5 \times 0.5 = 0.25$, then $x = 1$. Both slopes: $-0.5 \times 0.25 \times 1 = -0.125$. New $w = 0 - 1 \times (-0.125) = 0.125$, $b = 0.125$. Second pass: $z = 0.25$, $y = 0.5622$, $L = 0.0958$, down from 0.125.
>
> **2.** $y - t = 0.6 - 1 = -0.4$. Sigmoid slope: $0.6 \times 0.4 = 0.24$. Slope at $z$: $-0.4 \times 0.24 = -0.096$. $\partial L / \partial w = -0.096 \times 3 = -0.288$. $\partial L / \partial b = -0.096$. The forward values are enough.
>
> **3.** $z = 0.5 \times (-2) + 0.1 = -0.9$, $y = \sigma(-0.9) = 0.2891$. The output is still below the target, so the slope at $z$ is still negative, and $b$ rises. The weight slope is the slope at $z$ times $x$; $x$ is negative, so the weight slope is positive and $w$ falls. With a negative input, lowering $w$ raises $wx$, which raises $y$. Numbers: slope at $z$: $-0.5109 \times 0.2055 = -0.1050$. $\partial L / \partial b = -0.1050$. $\partial L / \partial w$ is $-0.1050 \times (-2) = +0.2100$.
>
> **4.** Slope at $z$: $y - t = -0.05$. $\partial L / \partial w = -0.05 \times 2 = -0.1$. $\partial L / \partial b = -0.05$. Both are $1 / 0.1875 \approx 5.3$ times the squared-error slopes: the sigmoid's slope no longer multiplies them. At the same learning rate the first step is about 5.3 times longer.
>
> **5.** An epoch is one pass over all 1,000 examples. With batches of 250 that is $1000 / 250 = 4$ batches: 4 forward passes, 4 backward passes, 4 updates per epoch. One of each is correct only when all the data goes through in one batch, as with the single example in this post.
>
> **6.** $x$ and $w$ feed into a multiply node; $b$ is added to give $z$; the sigmoid gives $y$; $y$ and $t$ feed into the loss $L$. Forward values: $x = 2$, $w = 0.5$, $b = 0.1$, $z = 1.1$, $y = 0.75$, $t = 0.8$, $L = 0.00125$. Slopes of $L$: 1 at $L$, $-0.05$ at $y$, $-0.009375$ at $z$, $-0.01875$ at $w$, $-0.009375$ at $b$.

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
