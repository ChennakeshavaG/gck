---
title: "[Draft] Softmax: turning K scores into probabilities"
date: 2026-11-29
description: "How softmax turns the K scores of a multi-class model into probabilities that add to 1, and why the result depends only on the gaps between the scores."
---

A multi-class model gives each example $K$ scores, one per class: the logits $z_1, \dots, z_K$, where $z_k = w_k^T x$ is the weighted sum computed by class $k$'s own output neuron ([From two classes to many](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/)). A logit can be any real number, negative or larger than 1, so the scores are not yet probabilities. A probability for each class needs two things: every value at least 0, and all $K$ values adding to 1 ([Discrete probability distributions, and the expected value](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/06-probability-distributions-and-expected-value/#the-two-conditions)). **Softmax** is the function that turns $K$ logits into $K$ numbers with both properties. It is the activation function of the output layer, and it takes the place the sigmoid had in binary classification ([The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/)).

## What softmax does

```figure
steps
Three logits become three probabilities, and the largest gives the class. Panels 2 and 3 have bars of the same lengths: dividing by the sum changes the scale to 0 to 1 and keeps the shape.
```

Softmax works in three steps, and a fourth turns its output into a decision:

1. Raise $e$ to the power of each logit. Every result is positive.
2. Add the results. The sum is the same for every class.
3. Divide each result by the sum. The $K$ numbers now add to 1.
4. Pick the class with the largest probability.

Step 1 changes the shape of the bars: the logit 2.0 is twice the logit 1.0, but $e^{2.0}$ is almost three times $e^{1.0}$. Step 3 only rescales, so the class that was largest after step 1 is still largest.

## The formula

For a vector of logits $z = [z_1, z_2, \dots, z_K]^T$, softmax gives one number per class:

$$
\hat{y}_k = \text{softmax}(z)_k = \frac{e^{z_k}}{\sum_{j=1}^{K} e^{z_j}} \qquad k = 1, 2, \dots, K
$$

Here $z_k$ is the logit of class $k$, and $e^{z_k}$ is step 1 for that class. The sum in the denominator runs over every class, $j = 1$ to $K$; the letter $j$ is used for it so that it is not mixed up with the one class $k$ on top. $\hat{y}_k$ is the model's predicted probability that the example belongs to class $k$, written $P(y = k \mid x)$: "the probability that the label is $k$, given the input $x$". The $K$ values together form the vector $\hat{y} = [\hat{y}_1, \dots, \hat{y}_K]^T$, a probability distribution over the classes.

With three classes the formula is three fractions with the same denominator:

$$
\hat{y}_1 = \frac{e^{z_1}}{e^{z_1} + e^{z_2} + e^{z_3}}, \quad
\hat{y}_2 = \frac{e^{z_2}}{e^{z_1} + e^{z_2} + e^{z_3}}, \quad
\hat{y}_3 = \frac{e^{z_3}}{e^{z_1} + e^{z_2} + e^{z_3}}
$$

Each output depends on all the logits, through the shared denominator. A sigmoid neuron's output depends only on its own $z$. In softmax, raising one logit raises its own probability and lowers every other one.

### A refresher on e to the power z

```figure
exp
The curve of e to the power z is above 0 everywhere and climbs faster the further right it goes.
```

The number $e \approx 2.718$ is the base of the natural logarithm. Three facts about $e^z$ are used below:

- $e^z$ is positive for every $z$, including negative ones: $e^{-2} = 1/e^2 \approx 0.14$, and $e^0 = 1$.
- It always rises: a larger $z$ gives a larger $e^z$.
- $e^{a + b} = e^a e^b$. Adding 1 to $z$ multiplies $e^z$ by $e \approx 2.718$, so equal steps in $z$ give equal multiples in $e^z$.

### Why exponentials

Simpler ways to turn scores into shares fail. Dividing each logit by the sum of the logits keeps the total at 1, but a negative logit gives a negative "probability", and logits that add to 0 give a division by zero. Squaring first makes every value 0 or more, but it breaks the order: a logit of $-3$ would beat a logit of 2. The exponential keeps both properties, because it is positive (the first fact above) and rising (the second).

| Logits | Each divided by their sum | Softmax |
| --- | --- | --- |
| $(2.0, 1.0, -1.0)$ | $(1.0, 0.5, -0.5)$: one is negative | $(0.705, 0.259, 0.035)$ |
| $(1.0, 0.0, -1.0)$ | the sum is 0: no answer | $(0.665, 0.245, 0.090)$ |

The formula itself is a definition, as the sigmoid's is. What can be checked is that it has the properties a probability needs, and that it fits the rest of the model: its slope is simple, and with two classes it is the sigmoid (both shown below).

## Working one example

The logits are $z = [2.0, 1.0, 0.1]^T$ for $K = 3$ classes, the numbers drawn in the step panels above.

$$
\begin{aligned}
e^{2.0} &\approx 7.389, \quad e^{1.0} \approx 2.718, \quad e^{0.1} \approx 1.105 \\
7.389 + 2.718 + 1.105 &= 11.212 \\
\hat{y} &= \left( \tfrac{7.389}{11.212}, \; \tfrac{2.718}{11.212}, \; \tfrac{1.105}{11.212} \right) = (0.659, \; 0.242, \; 0.099)
\end{aligned}
$$

The first line is step 1, the second is the denominator, and the third divides. As a check, $0.659 + 0.242 + 0.099 = 1.000$. With the exponentials rounded to two decimals ($7.39$, $2.72$ and $1.11$, with a sum of $11.22$) the three results are the same to three decimals.

This model predicts class 1, with $\hat{y}_1 = 0.659$, the largest of the three. The rule is written with **argmax**, the argument that gives the largest value:

$$
\hat{k} = \arg\max_k \hat{y}_k = 1
$$

$\hat{k}$ is the predicted class. Argmax returns the position of the largest value, a class, and not the value 0.659 itself ([The Naive Bayes classifier, worked on a spam filter](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/02-the-naive-bayes-classifier/)). In Java terms, it is the index found by a loop that keeps the index of the best value seen so far. Because softmax keeps the order of the logits, the largest logit always gives the largest probability. So choosing a class needs only the logits. The exponentials give the probabilities, and the loss in [the next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/) post uses those.

## The six properties

| Property | What it says | On $z = (2.0, 1.0, 0.1)$ |
| --- | --- | --- |
| Range | every $\hat{y}_k$ lies between 0 and 1, never at either end | 0.659, 0.242, 0.099 |
| Adds to 1 | $\sum_k \hat{y}_k = 1$ | $0.659 + 0.242 + 0.099 = 1$ |
| Keeps order | if $z_i > z_j$ then $\hat{y}_i > \hat{y}_j$ | $2.0 > 1.0 > 0.1$ and $0.659 > 0.242 > 0.099$ |
| Shift changes nothing | $\text{softmax}(z + c) = \text{softmax}(z)$ for any number $c$ | $(7.0, 6.0, 5.1)$ gives the same |
| Differentiable | every output has a slope with respect to every logit | slope of $\hat{y}_1$ in $z_1$: 0.225 |
| Two classes give the sigmoid | with $K = 2$, $\hat{y}_1 = \sigma(z_1 - z_2)$ | see the next section |

The first three follow from the exponential. Each $e^{z_k}$ is positive, so each $\hat{y}_k$ is above 0, and the other terms of the denominator are positive too, so each $\hat{y}_k$ is below 1. The denominator is the total of the tops of all $K$ fractions, so the fractions add to 1. All $K$ tops are divided by the same number, so their order is the order of the $e^{z_k}$, which is the order of the $z_k$. Together the first two are the conditions for a valid probability distribution. In a computer the range can reach its ends by rounding: with logits that differ by more than about 37, the largest probability is stored as exactly 1.0 in double precision.

### Adding a number, doubling, halving

```figure
shift
Each bar is split into the shares of class 1, 2 and 3, and the whole bar is 1. Adding 5 to every logit gives exactly the same probabilities. Doubling every logit gives class 1 a larger share; halving them makes the shares more even.
```

Adding the same number $c$ to every logit changes nothing, and one line of algebra shows why. By $e^{a+b} = e^a e^b$, every term gains the same factor $e^c$, top and bottom, and it cancels:

$$
\frac{e^{z_k + c}}{\sum_j e^{z_j + c}} = \frac{e^{c}\, e^{z_k}}{e^{c} \sum_j e^{z_j}} = \frac{e^{z_k}}{\sum_j e^{z_j}}
$$

This is called **translation invariance**: moving all the logits along the number line together leaves the output where it was. Only the gaps between the logits matter. The ratio of two probabilities shows this directly, since the denominators cancel:

$$
\frac{\hat{y}_i}{\hat{y}_j} = \frac{e^{z_i}}{e^{z_j}} = e^{z_i - z_j}
$$

A gap of 1 between two logits makes one probability $e \approx 2.72$ times the other; a gap of 2 makes it $7.39$ times, and a gap of 5 makes it $148$ times. This is what is meant by "the exponential amplifies differences": a moderate gap in logits becomes a large gap in probabilities. Doubling every logit doubles every gap, so the largest class takes a larger share (0.864 in the figure); halving them halves the gaps, and the shares move towards $1/3$ each. With all logits equal, every class gets $1/K$.

### The slope

Softmax is differentiable: each output changes smoothly with each logit. Gradient descent needs this to pass a gradient back through it. The slopes come from the quotient rule: the derivative of $u/v$ is $(u'v - uv')/v^2$. Here $u = e^{z_k}$ and $v = S = \sum_j e^{z_j}$. The derivative of $S$ with respect to any one logit $z_j$ is $e^{z_j}$, since only that term of the sum changes, and the derivative of $e^{z_k}$ is $e^{z_k}$ with respect to $z_k$ and 0 with respect to any other logit:

$$
\begin{aligned}
\frac{\partial \hat{y}_k}{\partial z_k} &= \frac{e^{z_k} S - e^{z_k} e^{z_k}}{S^2} = \hat{y}_k (1 - \hat{y}_k) \\
\frac{\partial \hat{y}_k}{\partial z_j} &= \frac{0 \cdot S - e^{z_k} e^{z_j}}{S^2} = -\hat{y}_k \hat{y}_j \qquad (j \ne k)
\end{aligned}
$$

The first line has the same form as the sigmoid's slope, $\sigma(1 - \sigma)$. The second is negative, as the coupling through the denominator says it must be: raising another class's logit lowers this class's probability. For the example, the two slopes are

$$
\begin{aligned}
\frac{\partial \hat{y}_1}{\partial z_1} &= 0.659 \times 0.341 = 0.225 \\
\frac{\partial \hat{y}_1}{\partial z_2} &= -0.6590 \times 0.2424 = -0.160
\end{aligned}
$$

Like the sigmoid's slope, both use only the outputs already computed. Combined with the loss of [Categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/), these slopes reduce to something much simpler, worked out in [One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/).

## Two classes: softmax is the sigmoid

```figure
two
With two classes, the probability of class 1 depends only on the gap between the two logits, and as a function of that gap it is the sigmoid.
```

With $K = 2$, divide the top and the bottom of $\hat{y}_1$ by $e^{z_1}$, then use $e^{z_2} / e^{z_1} = e^{-(z_1 - z_2)}$:

$$
\hat{y}_1 = \frac{e^{z_1}}{e^{z_1} + e^{z_2}} = \frac{1}{1 + e^{z_2 - z_1}} = \frac{1}{1 + e^{-(z_1 - z_2)}} = \sigma(z_1 - z_2)
$$

The last step is the definition of the sigmoid, $\sigma(t) = 1/(1 + e^{-t})$, with $t = z_1 - z_2$. And $\hat{y}_2 = 1 - \hat{y}_1$: the two add to 1, as the binary model's $\hat{y}$ and $1 - \hat{y}$ do. For example, $z = (1.5, 0.3)$ gives $e^{1.5} = 4.482$ and $e^{0.3} = 1.350$, so $\hat{y}_1 = 4.482 / 5.832 = 0.7685$. The gap is 1.2, and

$$
\sigma(1.2) = \frac{1}{1 + e^{-1.2}} = \frac{1}{1.3012} = 0.7685
$$

The logits $(3.0, 1.8)$ have the same gap and give the same answer, by translation invariance.

So a sigmoid neuron is softmax with two output neurons. The two-neuron version has two weight vectors, $w_1$ and $w_2$, but only their difference affects the output, since $z_1 - z_2 = (w_1 - w_2)^T x$. The one-neuron version learns that difference directly, as its single weight vector. The binary loss and the multi-class loss line up in the same way ([Categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/)). The sigmoid's own S-shape is drawn in [its figure](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/#fig-shape).

## Several scores, one decision

```figure
model
The whole model for one example: one logit per class, softmax over all of them together, then argmax picks the class.
```

The figure is the model of [From two classes to many](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/), now with the numbers of the worked example. Every model so far computed one $z$ from a weighted sum and applied an activation to it. The multi-class model computes $K$ values of $z$, one per output neuron, all from the same input: $z = W^T x$, with $W$ the weight matrix whose column $k$ holds class $k$'s weights ([From two classes to many](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/)). Softmax is applied to all of them at once, giving one probability per class, and the example goes to the class with the largest. This is the whole forward pass of the multi-class model.

The true label is a one-hot vector $y = (y_1, \dots, y_K)$, with a 1 for the true class and 0 elsewhere ([From two classes to many](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/)). The prediction $\hat{y}$ has the same shape, so the two can be compared entry by entry: $y_1$ with $\hat{y}_1$, $y_2$ with $\hat{y}_2$, and so on. The comparison is made by the loss, [categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/), which takes logs of the $\hat{y}_k$. The plain difference $\hat{y} - y$ does appear too: it is the gradient of that loss with respect to the logits, used in [One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/).

### A batch at once

```figure
batch
For a batch, the logits form a matrix with one row per example. Softmax works on each row by itself, and argmax picks one class per row.
```

For $N$ examples stacked as the rows of the design matrix $X$ (one row per example, with a column of ones for the bias, as in [From two classes to many](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/)), the forward pass is three steps:

1. $Z = XW$, an $N \times K$ matrix: row $i$ holds the $K$ logits of example $i$.
2. $\hat{Y} = \text{softmax}(Z)$, applied to each row on its own. Each row of $\hat{Y}$ adds to 1; the columns do not.
3. $\hat{k}_i = \arg\max_k \hat{Y}_{ik}$ for each row $i$.

The figure uses the two rows of the first mini-batch in [One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/). Their logits are the same three numbers in a different order, so their probabilities are too.

## Try it

The demo below shows the three logits of the worked example as sliders and their softmax as bars. Before touching it, predict what "+1 all" will do to the bars, then press it. Then press "×2 all" and "÷2 all" a few times each, and move one slider to see the other two bars shrink as its bar grows. The top line shows that the three probabilities always add to 1.

```js canvas title="Softmax: move the logits" size=340x552 hide-code
// Three logits z1, z2, z3 set by sliders, and the softmax of them
// drawn as three bars. The bars always add to 1.
// The buttons change all three logits at once: adding the same
// number leaves the bars as they are; doubling makes the largest
// take more; halving makes the bars more even.
var Z_MIN = -6, Z_MAX = 6, STEP = 0.1;
var z = [2.0, 1.0, 0.1];
var note = '';
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', LINE = '#7895d8', OFF = '#4a4e5c';
// Bars: the bottom of the bars and the height that means 1.
var BASE = 244, FULL = 170, BW = 60, CX = [70, 170, 270];
// Sliders: the track ends, and the height of each track. Each track
// takes touches in a band 56 units tall (BAND above and below it), so
// the band stays at least 44 px tall on a 320 px phone.
var TL = 24, TR = 316, TRACK = [330, 390, 450], BAND = 28;
// Buttons: one row at the bottom, each 78 by 56.
var BY = 486, BH = 56, BWID = 78, BX = [8, 90, 172, 254];
var LABELS = ['+1 all', '−1 all', '×2 all', '÷2 all'];
function round1(v) { return Math.round(v * 10) / 10; }
// Removes the tiny errors that adding 1 to a decimal leaves behind.
function clean(v) { return Math.round(v * 1e9) / 1e9; }
// A number with at least one decimal, up to three, and a real minus sign.
function fmt(v) {
  var r = Math.round(v * 1000) / 1000;
  if (r === 0) r = 0;
  var text = Math.abs(r).toFixed(3).replace(/0+$/, '');
  if (text.charAt(text.length - 1) === '.') text += '0';
  return (r < 0 ? '−' : '') + text;
}
// A small positive number with two significant digits, so it never shows as 0.
function small(v, fixed) {
  return v < 0.01 ? v.toPrecision(2) : v.toFixed(fixed);
}
// Softmax, computed safely: subtract the largest logit first.
function softmax(v) {
  var m = Math.max(v[0], v[1], v[2]);
  var e = v.map(function (x) { return Math.exp(x - m); });
  var s = e[0] + e[1] + e[2];
  return e.map(function (x) { return x / s; });
}
// e to the z, written short enough to fit under a bar.
function expText(v) {
  var e = Math.exp(v);
  if (e >= 100) return e.toFixed(0);
  if (e >= 10) return e.toFixed(1);
  return small(e, 2);
}
function toX(v) { return TL + (v - Z_MIN) / (Z_MAX - Z_MIN) * (TR - TL); }
function fromX(px) {
  var v = Z_MIN + (px - TL) / (TR - TL) * (Z_MAX - Z_MIN);
  v = round1(Math.round(v / STEP) * STEP);
  return Math.max(Z_MIN, Math.min(Z_MAX, v));
}
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  var p = softmax(z);
  var best = 0, k;
  for (k = 1; k < 3; k++) if (p[k] > p[best]) best = k;
  // The top lines: the total, and the class argmax picks.
  ctx.font = '14px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  ctx.fillText('ŷ1 + ŷ2 + ŷ3 = ' + (p[0] + p[1] + p[2]).toFixed(3), 16, 22);
  ctx.fillText('argmax: class ' + (best + 1), 16, 42);
  if (note) {
    ctx.fillStyle = DIM; ctx.textAlign = 'right';
    ctx.fillText(note, 324, 42);
  }
  // The baseline under the bars.
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(16, BASE + 0.5); ctx.lineTo(324, BASE + 0.5); ctx.stroke();
  for (k = 0; k < 3; k++) {
    var bh = p[k] * FULL;
    // The chosen class is drawn solid, the others fainter.
    ctx.globalAlpha = k === best ? 1 : 0.45;
    ctx.fillStyle = LINE;
    ctx.fillRect(CX[k] - BW / 2, BASE - bh, BW, bh);
    ctx.globalAlpha = 1;
    ctx.font = '14px monospace'; ctx.textAlign = 'center';
    ctx.fillStyle = TEXT;
    ctx.fillText(small(p[k], 3), CX[k], BASE - bh - 8);
    ctx.fillText('class ' + (k + 1), CX[k], BASE + 20);
    ctx.font = '12px monospace'; ctx.fillStyle = DIM;
    ctx.fillText('e^z = ' + expText(z[k]), CX[k], BASE + 38);
  }
  // The three sliders.
  for (k = 0; k < 3; k++) {
    var y = TRACK[k];
    ctx.font = '14px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
    ctx.fillText('z' + (k + 1) + ' = ' + fmt(z[k]), 16, y - 14);
    ctx.strokeStyle = OFF; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(TL, y); ctx.lineTo(TR, y); ctx.stroke();
    ctx.fillStyle = LINE;
    ctx.beginPath(); ctx.arc(toX(z[k]), y, 9, 0, Math.PI * 2); ctx.fill();
  }
  // The four buttons.
  for (k = 0; k < 4; k++) {
    ctx.strokeStyle = DIM; ctx.lineWidth = 2;
    ctx.strokeRect(BX[k] + 1, BY + 1, BWID - 2, BH - 2);
    ctx.font = '14px monospace'; ctx.textAlign = 'center'; ctx.fillStyle = TEXT;
    ctx.fillText(LABELS[k], BX[k] + BWID / 2, BY + 33);
  }
}
// Apply a button to all three logits, unless one would leave the slider.
function apply(which) {
  var next = z.map(function (v) {
    if (which === 0) return v + 1;
    if (which === 1) return v - 1;
    if (which === 2) return v * 2;
    return v / 2;
  }).map(clean);
  var ok = next.every(function (v) { return v >= Z_MIN && v <= Z_MAX; });
  if (ok) { z = next; note = ''; }
  else note = 'past ±6, not applied';
}
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
// The track whose touch band holds the pointer, or -1.
function trackAt(pos) {
  for (var k = 0; k < 3; k++) if (Math.abs(pos.y - TRACK[k]) < BAND) return k;
  return -1;
}
function buttonAt(pos) {
  if (pos.y < BY || pos.y > BY + BH) return -1;
  for (var k = 0; k < 4; k++) if (pos.x >= BX[k] && pos.x <= BX[k] + BWID) return k;
  return -1;
}
var dragging = -1, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  // Every press starts with no drag, so a drag the browser cancelled
  // cannot carry over into this one.
  dragging = -1;
  var pos = getPos(e);
  var b = buttonAt(pos);
  if (b >= 0) {
    e.preventDefault();
    apply(b);
    draw();
    return;
  }
  var k = trackAt(pos);
  if (k >= 0) {
    e.preventDefault();
    dragging = k;
    note = '';
    z[k] = fromX(pos.x);
    draw();
  }
  // A touch anywhere else still scrolls the page.
}
function move(e) {
  if (dragging < 0) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  z[dragging] = fromX(getPos(e).x);
  draw();
}
function release() { dragging = -1; }
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
addListener(canvas, 'touchcancel', release);
draw();
```

## Computing it safely

```figure
stable
With logits of 1000 and 999, computing e to the z directly overflows. Subtracting the largest logit first gives the same probabilities with small numbers.
```

A computer stores a real number as a `double`, whose largest value is about $1.8 \times 10^{308}$. $e^{710}$ is already larger, so $e^{1000}$ **overflows**: it comes out as infinity, and infinity divided by infinity is NaN, "not a number". Logits this large are rare when the inputs are scaled and the weights small, but large weights or unscaled inputs can produce them, and a library cannot assume they never appear.

Translation invariance gives the fix. Subtract the largest logit $c = \max_k z_k$ from every logit before taking exponentials:

$$
\hat{y}_k = \frac{e^{z_k - c}}{\sum_j e^{z_j - c}}
$$

The output is unchanged, and now the largest exponent is $e^0 = 1$, while every other is between 0 and 1, so nothing can overflow. The denominator is at least 1, so it cannot become 0 either. For $(1000, 999)$ the shifted logits are $(0, -1)$, the exponentials are $1$ and $e^{-1} = 0.368$, and the probabilities are $1/1.368 = 0.731$ and $0.269$. This is the **stable softmax**, the form every library uses:

```java
static double[] softmax(double[] z) {
    double c = Arrays.stream(z).max().orElseThrow(); // the largest logit
    double[] e = new double[z.length];
    double sum = 0;
    for (int k = 0; k < z.length; k++) {
        e[k] = Math.exp(z[k] - c); // every exponent is 0 or below
        sum += e[k];
    }
    for (int k = 0; k < z.length; k++) e[k] /= sum;
    return e;
}
```

The TensorFlow version for the Iris model ([Regression, binary and multi-class side by side, and in code](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/)) does the same in its first line, `z = z - tf.reduce_max(z, axis=1, keepdims=True)`, where `axis=1` takes the largest logit of each row of a batch. The problem is the mirror image of the underflow met in Naive Bayes, where a product of many small probabilities fell to 0 and the fix was to add logarithms instead ([Naive Bayes for text](/library/ai-ml-course/semester-1/introduction-to-statistical-methods/week-05/04-naive-bayes-for-text/#very-small-numbers)). The two fixes meet in the **log-sum-exp trick**: when the loss needs $\log \hat{y}_k$, libraries compute it directly as $z_k - c - \log \sum_j e^{z_j - c}$, which never takes the log of a number that has rounded to 0.

## What to remember

- Softmax turns $K$ logits into $K$ probabilities: $\hat{y}_k = e^{z_k} / \sum_j e^{z_j}$. Each lies between 0 and 1, and together they add to 1.
- The exponential makes every value positive and keeps the order of the logits. Dividing by the sum makes them add to 1.
- The predicted class is $\arg\max_k \hat{y}_k$, which is also the class with the largest logit.
- Adding the same number to every logit changes nothing; only the gaps matter, and a gap of $g$ makes one probability $e^g$ times the other. Doubling the logits sharpens the output; halving flattens it.
- With two classes, softmax is the sigmoid of the gap: $\hat{y}_1 = \sigma(z_1 - z_2)$.
- For a batch, $Z = XW$, softmax on each row, argmax on each row.
- Subtract the largest logit before taking exponentials, so nothing overflows.

## Test yourself

1. Work out the softmax of $z = (1.0, 0.0, -1.0)$ to three decimals, and say which class is predicted.
2. Start from the logits $(2.0, 1.0, 0.1)$. For each change, say which fits: the probabilities stay the same, become sharper (the largest takes more), or become more even. (a) Subtract 2 from each. (b) Multiply each by 3. (c) Multiply each by 0.1. (d) Add 100 to each.
3. Someone proposes $\hat{y}_k = z_k / \sum_j z_j$ for the logits $(1, -1, 2)$. Work it out and say what is wrong. Then say why $e^{z}$ fixes it where $z^2$ would not.
4. With two classes and logits $(1000, 1002)$, find $\hat{y}_1$ as the sigmoid of the gap, then check it with the stable softmax. Say what happens if a program computes $e^{1000}$ and $e^{1002}$ first.
5. The sigmoid gives $\sigma(0) = 0.5$ and is read as the chance of class 1 ([The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/)). What does a three-class softmax give when all three logits are equal, and what does that say about the model?
6. Draw from memory the model figure: inputs, logits, softmax, probabilities and the decision. Mark which part is linear and where the output first becomes a probability.

> **Answers.**
>
> 1. $e^{1} = 2.718$, $e^{0} = 1$, $e^{-1} = 0.368$; sum $4.086$. So $\hat{y} = (0.665, 0.245, 0.090)$, and class 1 is predicted.
> 2. (a) The same: every logit moves by the same amount, and only the gaps matter. (b) Sharper: the gaps triple, and the logits $(6.0, 3.0, 0.3)$ give $(0.950, 0.047, 0.003)$. (c) More even: the gaps shrink to a tenth, and $(0.2, 0.1, 0.01)$ gives $(0.366, 0.331, 0.303)$, close to $1/3$ each. (d) The same, for the same reason as (a); a program should still subtract the largest logit first, since $e^{102}$ is large.
> 3. The sum is 2, giving $(0.5, -0.5, 1.0)$: one value is negative, so this is not a probability distribution, and logits that add to 0 would give a division by zero. $e^z$ is positive and rises with $z$, so it keeps the order. $z^2$ is 0 or more but not rising: $(-1)^2 = 1^2$, and a logit of $-3$ would beat a logit of 2.
> 4. The gap is $1000 - 1002 = -2$, so
>
> $$
> \hat{y}_1 = \sigma(-2) = \frac{1}{1 + e^{2}} = \frac{1}{8.389} = 0.119
> $$
>
> Stable softmax subtracts 1002 to get $(-2, 0)$, with exponentials $0.135$ and $1$, so
>
> $$
> \hat{y} = \left(\frac{0.135}{1.135}, \frac{1}{1.135}\right) = (0.119, 0.881)
> $$
>
> Computed directly, both exponentials are above the largest `double` (anything past about $e^{709.8}$ is), so both become infinity, and infinity over infinity gives NaN.
>
> 5. Each class gets $1/3$: $e^{c} / (3 e^{c})$. The model has no preference at all; it is the three-class version of $\sigma(0) = 0.5$. Argmax then has a tie, and a program picks the first class.
> 6. Inputs $1, x_1, \dots, x_d$, each joined to every logit node $z_1, \dots, z_K$; the logits go together into one softmax box; out come $\hat{y}_1, \dots, \hat{y}_K$; argmax picks the class. The part up to the logits, $z = W^T x$, is linear. The output first becomes a probability after softmax.

## Figures

```html figure=steps
<svg viewBox="0 0 300 330" role="img" aria-label="Softmax in four steps, drawn as three panels of bars, one bar per class. Logits z: 2.0, 1.0 and 0.1. After e to the power z: 7.389, 2.718 and 1.105, which add to 11.212. After dividing each by 11.212: probabilities 0.659, 0.242 and 0.099, which add to 1; the bars keep the shape of the panel above. Step 4 picks the largest, class 1, highlighted.">
  <style>.steps-bar { fill: var(--muted); fill-opacity: 0.75; } .steps-top { fill: var(--accent); }</style>
  <defs><marker id="steps-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="20">1. logits z</text>
  <rect class="steps-bar" x="64" y="30" width="120.0" height="12" data-value="2.0" data-dim="w"/>
  <text class="fig-note" x="8" y="40">class 1</text>
  <text class="fig-note" x="190.0" y="40">2.0</text>
  <rect class="steps-bar" x="64" y="50" width="60.0" height="12" data-value="1.0" data-dim="w"/>
  <text class="fig-note" x="8" y="60">class 2</text>
  <text class="fig-note" x="130.0" y="60">1.0</text>
  <rect class="steps-bar" x="64" y="70" width="6.0" height="12" data-value="0.1" data-dim="w"/>
  <text class="fig-note" x="8" y="80">class 3</text>
  <text class="fig-note" x="76.0" y="80">0.1</text>
  <path class="fig-line" d="M36 88 V108" marker-end="url(#steps-arrow)"/>
  <text class="fig-note" x="48" y="102">e<tspan dy="-5">z</tspan><tspan dy="5"> of each</tspan></text>
  <text class="fig-text" x="8" y="128">2. e<tspan dy="-5">z</tspan><tspan dy="5"></tspan></text>
  <text class="fig-note" x="292" y="128" text-anchor="end">sum 11.212</text>
  <rect class="steps-bar" x="64" y="138" width="180.0" height="12" data-value="7.389" data-dim="w"/>
  <text class="fig-note" x="250.0" y="148">7.389</text>
  <rect class="steps-bar" x="64" y="158" width="66.2" height="12" data-value="2.718" data-dim="w"/>
  <text class="fig-note" x="136.2" y="168">2.718</text>
  <rect class="steps-bar" x="64" y="178" width="26.9" height="12" data-value="1.105" data-dim="w"/>
  <text class="fig-note" x="96.9" y="188">1.105</text>
  <path class="fig-line" d="M36 196 V216" marker-end="url(#steps-arrow)"/>
  <text class="fig-note" x="48" y="210">divide each by 11.212</text>
  <text class="fig-text" x="8" y="236">3. probabilities</text>
  <text class="fig-note" x="292" y="236" text-anchor="end">sum 1</text>
  <rect class="steps-top" x="64" y="246" width="180.0" height="12" data-value="0.659" data-dim="w"/>
  <text class="fig-note" x="250.0" y="256">0.659</text>
  <rect class="steps-bar" x="64" y="266" width="66.1" height="12" data-value="0.242" data-dim="w"/>
  <text class="fig-note" x="136.1" y="276">0.242</text>
  <rect class="steps-bar" x="64" y="286" width="27.0" height="12" data-value="0.099" data-dim="w"/>
  <text class="fig-note" x="97.0" y="296">0.099</text>
  <text class="fig-text" x="8" y="320">4. pick class 1</text>
</svg>
```

```html figure=exp
<svg viewBox="0 0 300 196" role="img" aria-label="The curve of e to the power z, for z from minus 3 to 2. It stays above zero everywhere, close to it on the left, passes through 1 at z = 0, and climbs steeply on the right. Marked points: e to the minus 2 is 0.14, e to the 0.1 is 1.11, e to the 1 is 2.72, e to the 2 is 7.39.">
  <style>.exp-curve { fill: none; stroke: var(--accent); stroke-width: 1.5; } .exp-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .exp-grid { stroke: var(--line); }</style>
  <path class="fig-line" d="M40 160 H284"/>
  <path class="fig-line" d="M182.1 10 V160"/>
  <path class="fig-line" d="M40.0 160 V164"/>
  <text class="fig-note" x="40.0" y="177" text-anchor="middle">-3</text>
  <path class="fig-line" d="M87.4 160 V164"/>
  <text class="fig-note" x="87.4" y="177" text-anchor="middle">-2</text>
  <path class="fig-line" d="M134.8 160 V164"/>
  <text class="fig-note" x="134.8" y="177" text-anchor="middle">-1</text>
  <path class="fig-line" d="M182.1 160 V164"/>
  <text class="fig-note" x="182.1" y="177" text-anchor="middle">0</text>
  <path class="fig-line" d="M229.5 160 V164"/>
  <text class="fig-note" x="229.5" y="177" text-anchor="middle">1</text>
  <path class="fig-line" d="M276.9 160 V164"/>
  <text class="fig-note" x="276.9" y="177" text-anchor="middle">2</text>
  <path class="fig-line" d="M178.1 124.0 H182.1"/>
  <text class="fig-note" x="174.1" y="128.0" text-anchor="end">2</text>
  <path class="fig-line" d="M178.1 88.0 H182.1"/>
  <text class="fig-note" x="174.1" y="92.0" text-anchor="end">4</text>
  <path class="fig-line" d="M178.1 52.0 H182.1"/>
  <text class="fig-note" x="174.1" y="56.0" text-anchor="end">6</text>
  <path class="fig-line" d="M178.1 16.0 H182.1"/>
  <text class="fig-note" x="174.1" y="20.0" text-anchor="end">8</text>
  <path class="exp-curve" d="M40.0 159.1 L44.1 159.0 L48.1 158.9 L52.2 158.8 L56.3 158.7 L60.3 158.6 L64.4 158.5 L68.5 158.4 L72.5 158.2 L76.6 158.1 L80.7 157.9 L84.7 157.7 L88.8 157.5 L92.9 157.3 L96.9 157.0 L101.0 156.8 L105.1 156.5 L109.1 156.1 L113.2 155.8 L117.3 155.4 L121.3 155.0 L125.4 154.6 L129.5 154.1 L133.5 153.5 L137.6 153.0 L141.7 152.3 L145.7 151.7 L149.8 150.9 L153.9 150.1 L157.9 149.2 L162.0 148.2 L166.1 147.2 L170.1 146.0 L174.2 144.8 L178.3 143.4 L182.3 141.9 L186.4 140.3 L190.5 138.5 L194.5 136.6 L198.6 134.5 L202.7 132.2 L206.7 129.7 L210.8 127.0 L214.9 124.1 L218.9 120.9 L223.0 117.4 L227.1 113.5 L231.1 109.4 L235.2 104.8 L239.3 99.9 L243.3 94.5 L247.4 88.6 L251.5 82.2 L255.5 75.3 L259.6 67.7 L263.7 59.4 L267.7 50.4 L271.8 40.6 L275.9 29.8 L279.9 18.2 L284.0 5.5"/>
  <circle class="exp-ring" cx="87.4" cy="157.6" r="3.5"/>
  <text class="fig-note" x="87.4" y="147.6" text-anchor="middle">0.14</text>
  <circle class="exp-ring" cx="186.9" cy="140.1" r="3.5"/>
  <text class="fig-note" x="194.9" y="154.1" text-anchor="start">1.11</text>
  <circle class="exp-ring" cx="229.5" cy="111.1" r="3.5"/>
  <text class="fig-note" x="239.5" y="115.1" text-anchor="start">2.72</text>
  <circle class="exp-ring" cx="276.9" cy="27.0" r="3.5"/>
  <text class="fig-note" x="266.9" y="31.0" text-anchor="end">7.39</text>
  <text class="fig-text" x="284" y="194" text-anchor="end">z</text>
  <text class="fig-text" x="190.1" y="18">e<tspan dy="-5">z</tspan><tspan dy="5"></tspan></text>
  <text class="fig-note" x="40" y="40">above 0,</text>
  <text class="fig-note" x="40" y="54">even for z below 0</text>
</svg>
```

```html figure=shift
<svg viewBox="0 0 300 252" role="img" aria-label="Four bars, each the full width 1 and split into three parts whose widths are the softmax probabilities of classes 1, 2 and 3, labelled 1, 2 and 3 on the first bar. Start, logits 2.0, 1.0, 0.1: 0.659, 0.242, 0.099. All plus 5, logits 7.0, 6.0, 5.1: exactly the same bar. All times 2, logits 4.0, 2.0, 0.2: 0.864, 0.117, 0.019, class 1 takes more. All divided by 2, logits 1.0, 0.5, 0.05: 0.502, 0.304, 0.194, the parts more even.">
  <style>.shift-c1 { fill: var(--accent); } .shift-c2 { fill: var(--fg); } .shift-c3 { fill: var(--muted); fill-opacity: 0.75; } .shift-sep { stroke: var(--bg); stroke-width: 1.5; } .shift-whole { fill: none; stroke: var(--muted); stroke-width: 1; } text.shift-num { fill: var(--bg); }</style>
  <text class="fig-text" x="8" y="18">start</text>
  <text class="fig-note" x="292" y="18" text-anchor="end">z = (2.0, 1.0, 0.1)</text>
  <rect class="shift-c1" x="8.0" y="26" width="187.2" height="16" data-value="0.659" data-dim="w"/>
  <rect class="shift-c2" x="195.2" y="26" width="68.9" height="16" data-value="0.242" data-dim="w"/>
  <rect class="shift-c3" x="264.0" y="26" width="28.0" height="16" data-value="0.099" data-dim="w"/>
  <path class="shift-sep" d="M195.2 26 V42"/>
  <path class="shift-sep" d="M264.0 26 V42"/>
  <rect class="shift-whole" x="8.5" y="26.5" width="283" height="15"/>
  <text class="fig-text shift-num" x="101.6" y="38" text-anchor="middle">1</text>
  <text class="fig-text shift-num" x="229.6" y="38" text-anchor="middle">2</text>
  <text class="fig-text shift-num" x="278.0" y="38" text-anchor="middle">3</text>
  <text class="fig-note" x="8" y="58">ŷ = 0.659, 0.242, 0.099</text>
  <text class="fig-text" x="8" y="78">all + 5</text>
  <text class="fig-note" x="292" y="78" text-anchor="end">z = (7.0, 6.0, 5.1)</text>
  <rect class="shift-c1" x="8.0" y="86" width="187.2" height="16" data-value="0.659" data-dim="w"/>
  <rect class="shift-c2" x="195.2" y="86" width="68.9" height="16" data-value="0.242" data-dim="w"/>
  <rect class="shift-c3" x="264.0" y="86" width="28.0" height="16" data-value="0.099" data-dim="w"/>
  <path class="shift-sep" d="M195.2 86 V102"/>
  <path class="shift-sep" d="M264.0 86 V102"/>
  <rect class="shift-whole" x="8.5" y="86.5" width="283" height="15"/>
  <text class="fig-note" x="8" y="118">ŷ = 0.659, 0.242, 0.099</text>
  <text class="fig-text" x="8" y="138">all x 2</text>
  <text class="fig-note" x="292" y="138" text-anchor="end">z = (4.0, 2.0, 0.2)</text>
  <rect class="shift-c1" x="8.0" y="146" width="245.3" height="16" data-value="0.864" data-dim="w"/>
  <rect class="shift-c2" x="253.3" y="146" width="33.2" height="16" data-value="0.117" data-dim="w"/>
  <rect class="shift-c3" x="286.5" y="146" width="5.5" height="16" data-value="0.019" data-dim="w"/>
  <path class="shift-sep" d="M253.3 146 V162"/>
  <path class="shift-sep" d="M286.5 146 V162"/>
  <rect class="shift-whole" x="8.5" y="146.5" width="283" height="15"/>
  <text class="fig-note" x="8" y="178">ŷ = 0.864, 0.117, 0.019</text>
  <text class="fig-text" x="8" y="198">all / 2</text>
  <text class="fig-note" x="292" y="198" text-anchor="end">z = (1.0, 0.5, 0.05)</text>
  <rect class="shift-c1" x="8.0" y="206" width="142.5" height="16" data-value="0.502" data-dim="w"/>
  <rect class="shift-c2" x="150.5" y="206" width="86.4" height="16" data-value="0.304" data-dim="w"/>
  <rect class="shift-c3" x="236.9" y="206" width="55.1" height="16" data-value="0.194" data-dim="w"/>
  <path class="shift-sep" d="M150.5 206 V222"/>
  <path class="shift-sep" d="M236.9 206 V222"/>
  <rect class="shift-whole" x="8.5" y="206.5" width="283" height="15"/>
  <text class="fig-note" x="8" y="238">ŷ = 0.502, 0.304, 0.194</text>
</svg>
```

```html figure=two
<svg viewBox="0 0 300 184" role="img" aria-label="With two classes, the probability of class 1 plotted against the gap z1 minus z2, from minus 6 to 6. The curve is the sigmoid: an S from 0 to 1 through 0.5 at a gap of 0. The point at a gap of 1.2 is marked at 0.7685.">
  <style>.two-curve { fill: none; stroke: var(--accent); stroke-width: 1.5; } .two-ring { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .two-guide { fill: none; stroke: var(--muted); stroke-dasharray: 2 3; }</style>
  <path class="fig-line" d="M40 140 H284"/>
  <path class="fig-line" d="M40 16 V140"/>
  <path class="fig-line" d="M40.0 140 V144"/>
  <text class="fig-note" x="40.0" y="157" text-anchor="middle">-6</text>
  <path class="fig-line" d="M101.0 140 V144"/>
  <text class="fig-note" x="101.0" y="157" text-anchor="middle">-3</text>
  <path class="fig-line" d="M162.0 140 V144"/>
  <text class="fig-note" x="162.0" y="157" text-anchor="middle">0</text>
  <path class="fig-line" d="M223.0 140 V144"/>
  <text class="fig-note" x="223.0" y="157" text-anchor="middle">3</text>
  <path class="fig-line" d="M284.0 140 V144"/>
  <text class="fig-note" x="284.0" y="157" text-anchor="middle">6</text>
  <path class="fig-line" d="M36 140.0 H40"/>
  <text class="fig-note" x="32" y="144.0" text-anchor="end">0</text>
  <path class="fig-line" d="M36 80.0 H40"/>
  <text class="fig-note" x="32" y="84.0" text-anchor="end">0.5</text>
  <path class="fig-line" d="M36 20.0 H40"/>
  <text class="fig-note" x="32" y="24.0" text-anchor="end">1</text>
  <path class="two-curve" d="M40.0 139.7 L44.1 139.6 L48.1 139.6 L52.2 139.5 L56.3 139.3 L60.3 139.2 L64.4 139.0 L68.5 138.8 L72.5 138.5 L76.6 138.2 L80.7 137.8 L84.7 137.4 L88.8 136.8 L92.9 136.1 L96.9 135.3 L101.0 134.3 L105.1 133.1 L109.1 131.7 L113.2 130.0 L117.3 128.0 L121.3 125.7 L125.4 123.0 L129.5 119.8 L133.5 116.3 L137.6 112.2 L141.7 107.7 L145.7 102.8 L149.8 97.5 L153.9 91.8 L157.9 86.0 L162.0 80.0 L166.1 74.0 L170.1 68.2 L174.2 62.5 L178.3 57.2 L182.3 52.3 L186.4 47.8 L190.5 43.7 L194.5 40.2 L198.6 37.0 L202.7 34.3 L206.7 32.0 L210.8 30.0 L214.9 28.3 L218.9 26.9 L223.0 25.7 L227.1 24.7 L231.1 23.9 L235.2 23.2 L239.3 22.6 L243.3 22.2 L247.4 21.8 L251.5 21.5 L255.5 21.2 L259.6 21.0 L263.7 20.8 L267.7 20.7 L271.8 20.5 L275.9 20.4 L279.9 20.4 L284.0 20.3"/>
  <path class="two-guide" d="M186.4 140 V47.8 H40"/>
  <circle class="two-ring" cx="186.4" cy="47.8" r="3.5"/>
  <text class="fig-note" x="178.4" y="39.8" text-anchor="end">gap 1.2: 0.7685</text>
  <text class="fig-text" x="284" y="174" text-anchor="end">gap z<tspan dy="3">1</tspan><tspan dy="-3"> - z</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="48" y="24">ŷ<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
</svg>
```

```html figure=model
<svg viewBox="0 0 300 220" role="img" aria-label="The multi-class model for one example. Inputs 1, x1 and x2 are each joined to three logit nodes holding 2.0, 1.0 and 0.1. The three logits go together into one softmax box, which gives three probabilities: 0.66, 0.24 and 0.10, the first highlighted as the largest. The three probabilities are boxed together, and an arrow leads from the box down to argmax, which picks class 1.">
  <style>.model-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .model-top { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .model-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .model-group { fill: none; stroke: var(--muted); }</style>
  <defs><marker id="model-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="24" y="28" text-anchor="middle">input</text>
  <text class="fig-note" x="100" y="28" text-anchor="middle">logits</text>
  <text class="fig-note" x="226" y="28" text-anchor="middle">ŷ</text>
  <path class="model-wire" d="M36.0 56.0 L88.0 56.0 M34.4 62.0 L89.6 94.0 M31.8 65.1 L92.2 134.9 M34.4 94.0 L89.6 62.0 M36.0 100.0 L88.0 100.0 M34.4 106.0 L89.6 138.0 M31.8 134.9 L92.2 65.1 M34.4 138.0 L89.6 106.0 M36.0 144.0 L88.0 144.0 M112 56 H136 M192 56 H211 M112 100 H136 M192 100 H211 M112 144 H136 M192 144 H211"/>
  <circle class="model-node" cx="24" cy="56" r="12"/>
  <text class="fig-note" x="24" y="60" text-anchor="middle">1</text>
  <circle class="model-node" cx="24" cy="100" r="12"/>
  <text class="fig-note" x="24" y="104" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="model-node" cx="24" cy="144" r="12"/>
  <text class="fig-note" x="24" y="148" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="model-node" cx="100" cy="56" r="12"/>
  <text class="fig-note" x="100" y="60" text-anchor="middle">2.0</text>
  <circle class="model-node" cx="100" cy="100" r="12"/>
  <text class="fig-note" x="100" y="104" text-anchor="middle">1.0</text>
  <circle class="model-node" cx="100" cy="144" r="12"/>
  <text class="fig-note" x="100" y="148" text-anchor="middle">0.1</text>
  <rect class="fig-box" x="136.5" y="40.5" width="56" height="120" rx="4"/>
  <text class="fig-text" x="164.5" y="104" text-anchor="middle">softmax</text>
  <rect class="model-group" x="207.5" y="36.5" width="37" height="127" rx="6"/>
  <circle class="model-top" cx="226" cy="56" r="15"/>
  <text class="fig-text" x="226" y="60" text-anchor="middle">0.66</text>
  <circle class="model-node" cx="226" cy="100" r="15"/>
  <text class="fig-note" x="226" y="104" text-anchor="middle">0.24</text>
  <circle class="model-node" cx="226" cy="144" r="15"/>
  <text class="fig-note" x="226" y="148" text-anchor="middle">0.10</text>
  <text class="fig-note" x="246" y="60">class 1</text>
  <text class="fig-note" x="246" y="104">class 2</text>
  <text class="fig-note" x="246" y="148">class 3</text>
  <path class="fig-line" d="M226 164 V178" marker-end="url(#model-arrow)" data-to="model-pick"/>
  <rect class="fig-box fig-focus" id="model-pick" x="162.5" y="178.5" width="128" height="26" rx="4"/>
  <text class="fig-text" x="226.5" y="196" text-anchor="middle">argmax: class 1</text>
</svg>
```

```html figure=batch
<svg viewBox="0 0 300 214" role="img" aria-label="A batch of two examples. The logit matrix Z has one row per example: row 1 is 0.1, 0.4, 0.3 and row 2 is 0.4, 0.3, 0.1. Softmax is applied to each row on its own, giving Y-hat: row 1 is 0.280, 0.378, 0.342 and row 2 is 0.378, 0.342, 0.280; each row adds to 1. The largest entry of each row is highlighted, and argmax per row gives class 2 for example 1 and class 1 for example 2.">
  <style>.batch-cell { fill: none; stroke: var(--muted); } .batch-top { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); }</style>
  <defs><marker id="batch-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="28">Z = XW</text>
  <text class="fig-note" x="80.0" y="28" text-anchor="middle">1</text>
  <text class="fig-note" x="128.0" y="28" text-anchor="middle">2</text>
  <text class="fig-note" x="176.0" y="28" text-anchor="middle">3</text>
  <text class="fig-note" x="8" y="52">row 1</text>
  <rect class="batch-cell" x="56.5" y="36.5" width="48" height="24"/>
  <text class="fig-note" x="80.0" y="52" text-anchor="middle">0.1</text>
  <rect class="batch-cell" x="104.5" y="36.5" width="48" height="24"/>
  <text class="fig-note" x="128.0" y="52" text-anchor="middle">0.4</text>
  <rect class="batch-cell" x="152.5" y="36.5" width="48" height="24"/>
  <text class="fig-note" x="176.0" y="52" text-anchor="middle">0.3</text>
  <text class="fig-note" x="8" y="76">row 2</text>
  <rect class="batch-cell" x="56.5" y="60.5" width="48" height="24"/>
  <text class="fig-note" x="80.0" y="76" text-anchor="middle">0.4</text>
  <rect class="batch-cell" x="104.5" y="60.5" width="48" height="24"/>
  <text class="fig-note" x="128.0" y="76" text-anchor="middle">0.3</text>
  <rect class="batch-cell" x="152.5" y="60.5" width="48" height="24"/>
  <text class="fig-note" x="176.0" y="76" text-anchor="middle">0.1</text>
  <path class="fig-line" d="M128 88 V112" marker-end="url(#batch-arrow)"/>
  <text class="fig-note" x="140" y="104">softmax on each row</text>
  <text class="fig-text" x="8" y="128">Ŷ</text>
  <text class="fig-note" x="80.0" y="128" text-anchor="middle">1</text>
  <text class="fig-note" x="128.0" y="128" text-anchor="middle">2</text>
  <text class="fig-note" x="176.0" y="128" text-anchor="middle">3</text>
  <text class="fig-note" x="8" y="152">row 1</text>
  <rect class="batch-cell" x="56.5" y="136.5" width="48" height="24"/>
  <text class="fig-note" x="80.0" y="152" text-anchor="middle">0.280</text>
  <rect class="batch-top" x="104.5" y="136.5" width="48" height="24"/>
  <text class="fig-note" x="128.0" y="152" text-anchor="middle">0.378</text>
  <rect class="batch-cell" x="152.5" y="136.5" width="48" height="24"/>
  <text class="fig-note" x="176.0" y="152" text-anchor="middle">0.342</text>
  <text class="fig-note" x="8" y="176">row 2</text>
  <rect class="batch-top" x="56.5" y="160.5" width="48" height="24"/>
  <text class="fig-note" x="80.0" y="176" text-anchor="middle">0.378</text>
  <rect class="batch-cell" x="104.5" y="160.5" width="48" height="24"/>
  <text class="fig-note" x="128.0" y="176" text-anchor="middle">0.342</text>
  <rect class="batch-cell" x="152.5" y="160.5" width="48" height="24"/>
  <text class="fig-note" x="176.0" y="176" text-anchor="middle">0.280</text>
  <text class="fig-note" x="268" y="128" text-anchor="middle">class</text>
  <path class="fig-line" d="M206 148.5 H246" marker-end="url(#batch-arrow)"/>
  <rect class="fig-box" x="250.5" y="136.5" width="36" height="24"/>
  <text class="fig-text" x="268.5" y="152" text-anchor="middle">2</text>
  <path class="fig-line" d="M206 172.5 H246" marker-end="url(#batch-arrow)"/>
  <rect class="fig-box" x="250.5" y="160.5" width="36" height="24"/>
  <text class="fig-text" x="268.5" y="176" text-anchor="middle">1</text>
  <text class="fig-note" x="292" y="204" text-anchor="end">argmax per row</text>
</svg>
```

```html figure=stable
<svg viewBox="0 0 300 212" role="img" aria-label="Two ways to compute softmax of the logits 1000 and 999. Left, as written: e to the 1000 and e to the 999 are too large for a computer number and become infinity, and infinity divided by infinity gives NaN, no answer. Right, subtracting the largest logit first: the logits become 0 and minus 1, their exponentials are 1 and 0.368, and the probabilities are 0.731 and 0.269, highlighted.">
  <defs><marker id="stable-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="stable-z" x="88.5" y="8.5" width="124" height="26" rx="4"/>
  <text class="fig-text" x="150.5" y="26" text-anchor="middle">z = (1000, 999)</text>
  <rect class="fig-box" id="stable-l1" x="8.5" y="72.5" width="136" height="26" rx="4"/>
  <text class="fig-note" x="76.5" y="90" text-anchor="middle">e<tspan dy="-5">z</tspan><tspan dy="5"> = (inf, inf)</tspan></text>
  <rect class="fig-box" id="stable-l2" x="8.5" y="124.5" width="136" height="26" rx="4"/>
  <text class="fig-note" x="76.5" y="142" text-anchor="middle">inf / inf = NaN</text>
  <rect class="fig-box" id="stable-r1" x="156.5" y="72.5" width="136" height="26" rx="4"/>
  <text class="fig-note" x="224.5" y="90" text-anchor="middle">z - 1000 = (0, -1)</text>
  <rect class="fig-box" id="stable-r2" x="156.5" y="124.5" width="136" height="26" rx="4"/>
  <text class="fig-note" x="224.5" y="142" text-anchor="middle">e<tspan dy="-5">z</tspan><tspan dy="5"> = (1, 0.368)</tspan></text>
  <rect class="fig-box fig-focus" id="stable-r3" x="156.5" y="176.5" width="136" height="26" rx="4"/>
  <text class="fig-text" x="224.5" y="194" text-anchor="middle">ŷ = (0.731, 0.269)</text>
  <path class="fig-line" d="M112 34.5 L82 72.5" marker-end="url(#stable-arrow)" data-to="stable-l1"/>
  <path class="fig-line" d="M188 34.5 L218 72.5" marker-end="url(#stable-arrow)" data-to="stable-r1"/>
  <text class="fig-note" x="8" y="56">as written</text>
  <text class="fig-note" x="292" y="56" text-anchor="end">max first</text>
  <path class="fig-line" d="M76.5 98.5 V124.5" marker-end="url(#stable-arrow)" data-to="stable-l2"/>
  <path class="fig-line" d="M224.5 98.5 V124.5" marker-end="url(#stable-arrow)" data-to="stable-r2"/>
  <path class="fig-line" d="M224.5 150.5 V176.5" marker-end="url(#stable-arrow)" data-to="stable-r3"/>
</svg>
```
