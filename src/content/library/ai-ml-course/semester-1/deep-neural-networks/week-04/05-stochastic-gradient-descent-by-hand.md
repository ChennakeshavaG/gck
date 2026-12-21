---
title: "[Draft] Batch, stochastic and mini-batch, and SGD worked by hand"
date: 2026-11-22
description: "Gradient descent can update the weights after all the examples, after one random example, or after a small batch. Two steps of stochastic gradient descent worked by hand on four students show what one step does to every prediction, and why the loss can rise before it falls."
---

The neuron of this week is now complete: a linear score, the sigmoid, and binary cross-entropy as the loss, whose slope for one example is $(\hat{y} - y)\,x$ ([Binary cross-entropy: the loss for one neuron that says yes or no](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/)). Training moves the weights with the same rule as before:

$$
w_{\text{new}} = w_{\text{old}} - \eta \, \frac{\partial J}{\partial w}
$$

Here $\eta$ (eta) is the learning rate and $\partial J / \partial w$ is the gradient, the slope of the cost $J$ for each weight. The rule is the same whatever the loss: mean squared error for regression, binary cross-entropy for two classes, or categorical cross-entropy for many classes (week 5). What it leaves open is how many examples go into one gradient before the weights move.

## Three kinds, one difference

```figure
strip
One pass over 100 records, cut three ways. The highlighted part is what one update reads, and each short mark under a strip is one update.
```

The three kinds of gradient descent use the same gradient formula and differ only in when the weights are updated ([Closed form or gradient descent, and three ways to descend](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/) teaches them for linear regression).

- Batch gradient descent averages the gradients of all $N$ records, then updates once ([All examples at once: the design matrix and the gradient in matrix form](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/)). Every worked gradient descent run so far (week 3, and [One step of gradient descent on three patients](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/01-one-gradient-descent-step-on-three-patients/)) was batch; the perceptron rule of week 2 already updated after each example, as SGD does.
- **Stochastic gradient descent (SGD)** takes one record at random and updates the weights at once from that record alone, then takes another. "Stochastic" means random.
- **Mini-batch gradient descent** cuts the records into batches of $B$ records, the **batch size**, and updates once per batch from the average gradient of its records.

An epoch is one pass over all $N$ records ([The perceptron rule against gradient descent, and one neuron trained in TensorFlow](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/#epochs-one-pass-over-the-data)). With 100 records, an epoch is 1 update for batch, 100 for SGD, and 4 for mini-batch with $B = 25$.

## Why batch is slow and SGD is noisy

With a million records, batch gradient descent works out $\hat{y} - y$ for all million, averages the gradients, and only then makes one update, so every small move of the weights costs a full pass over the data. When many records are alike, most of that pass computes nearly the same slope again. SGD makes a million updates in the same pass.

```figure
paths
The three kinds on the same bowl, seen from above as rings of equal cost. Batch runs smoothly to the minimum. SGD zigzags and keeps moving around the minimum. Mini-batch wobbles a little.
```

Batch follows a smooth path, and it is **deterministic**: the same data and starting weights give the same path every time. The cost of this neuron is a single bowl ([the bowl in the binary cross-entropy post](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/#fig-bowl)), so with a small enough learning rate batch is sure to keep lowering the cost, slowly.

SGD's path is **noisy**: one record's slope is only an estimate of the average slope, and two runs with different random picks follow different paths. Near the minimum the updates do not shrink to nothing, so SGD stops close to the bottom but not on it. That loss of accuracy is accepted for speed: as a made-up illustration, SGD might stop at a loss of 0.10 where batch reaches 0.08, with mini-batch between at 0.09. In return each update is quick, since it reads one record. SGD usually needs more updates than batch, but it can get near the minimum in fewer passes over the data, because it makes $N$ updates in each pass where batch makes one.

| SGD gains | SGD costs |
| --- | --- |
| Each update is fast: one record | The path to the minimum is not smooth |
| Little memory: one record at a time, so data too large to hold still trains | More sensitive to the choice of learning rate |
| **Online learning**: the model can be updated as each new record arrives ([Batch, mini-batch and online learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/)) | It may keep moving around the minimum |
| The noise can carry training out of a narrow dip, and is thought to help the model do well on new data | Needs more care in choosing its settings |
| Scales to very large data sets | |

Escaping a narrow dip does not apply to this neuron, whose cost is one bowl with no smaller dips. It matters for deep networks, whose cost has many.

## Mini-batch, the kind used in practice

An average over $B$ records is a much steadier slope than one record and far cheaper than all $N$, so mini-batch's path is close to batch's with a small wobble. It is the kind used for nearly all neural network training.

Choosing the batches starts with fixing $B$, and one size is kept for the whole run, not a batch of 5, then 8, then 16. With 100 records, $B = 25$ gives 4 batches, $B = 10$ gives 10, and $B = 5$ gives 20. Common sizes are 16, 32, 64, 128 and 256, the larger ones when the machine has more memory. They are powers of 2 by convention, because that suits how graphics cards lay out memory, but any size works. The records are shuffled each epoch before they are cut, and when $N$ is not a multiple of $B$ the last batch is smaller, or dropped (both covered in [Closed form or gradient descent, and three ways to descend](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/)).

SGD as a Java loop, with a small vector library assumed, shuffling each epoch and then taking each record once:

```java
double[] w = new double[d + 1];                    // start at zero
for (int epoch = 0; epoch < epochs; epoch++) {
    Collections.shuffle(rows, random);             // a new order every epoch
    for (Row r : rows) {
        double yHat = sigmoid(dot(w, r.x));        // forward pass
        double e = yHat - r.y;                     // error
        for (int j = 0; j <= d; j++) {
            w[j] -= eta * e * r.x[j];              // slope e * x_j, one step
        }
    }
    // optional: compute J(w) on all rows to watch progress
}
```

The error here is $e = \hat{y} - y$, prediction minus label. Week 3 wrote it the other way round, $y - \hat{y}$, with a plus in the update; the step is the same ([The same rule with the error the other way round](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/#the-same-rule-with-the-error-the-other-way-round)).

Mini-batch changes only the inner loop: it adds up $e \cdot x$ over $B$ rows, divides by $B$, and then updates; batch is the same with $B = N$. Another way to pick at random is to draw a record at every step, so one can come up twice before another comes up once. Both are called SGD.

## The worked example: four students

Four students record how many hours they studied and whether they passed:

| Student | Hours, $x_1$ | Passed, $y$ |
| --- | --- | --- |
| 1 | 1 | 0 |
| 2 | 2 | 0 |
| 3 | 3 | 1 |
| 4 | 4 | 1 |

In matrix form each row gets a 1 in front, the input that the bias $w_0$ multiplies, so that $z = w_0 \cdot 1 + w_1 x_1$ is one dot product ([The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/)):

$$
X = \begin{bmatrix} 1 & 1 \\ 1 & 2 \\ 1 & 3 \\ 1 & 4 \end{bmatrix}, \quad y = \begin{bmatrix} 0 \\ 0 \\ 1 \\ 1 \end{bmatrix}, \quad w = \begin{bmatrix} w_0 \\ w_1 \end{bmatrix}
$$

The settings are $\eta = 0.5$, $N = 4$ and starting weights $w^{(0)} = [0, 0]$; the superscript counts updates. With both weights 0, every $z$ is 0 and every prediction is $\hat{y} = \sigma(0) = 0.5$.

That 0.5 has nothing to do with there being two classes. It comes from the formula: $\sigma(0) = 1/(1 + e^{0})$, and $e^0 = 1$, so $\sigma(0) = 1/(1 + 1) = 0.5$. The loss of each student is $-\ln 0.5 = 0.693$ (natural logs throughout), so the cost on all four starts at $J = 0.693$.

## Step 1, drawn

SGD picks a student at random; the first pick is student 1, who studied 1 hour and failed.

```figure
step1
Step 1 on student 1. The forward pass gives 0.5, the error is 0.5, the gradient is the error times the input, and the update gives the new weights, highlighted.
```

The forward pass and the error give one number each. The gradient $(\hat{y} - y)\,x$ turns that one error into one slope per weight, by multiplying it by the input vector. The bias's input is always 1, so its slope is the error itself; the weight on hours gets the error times the hours. Both slopes here are 0.5, and subtracting $\eta = 0.5$ times each makes both weights $-0.25$.

Step 1 changed all four predictions. With $w^{(1)} = [-0.25, -0.25]$ the scores $z = -0.25 - 0.25\,x_1$ are $-0.5$, $-0.75$, $-1$ and $-1.25$, and the predictions are 0.378, 0.321, 0.269 and 0.223. All four fell. Students 3 and 4 passed and should have risen, and now the model says everyone fails.

## Step 2, drawn

The second pick is student 3, who studied 3 hours and passed. Before looking at the figure, decide from the table above: is the error positive or negative, and will the two weights rise or fall?

```figure
step2
Step 2 on student 3, laid out the same way. The prediction 0.269 is too low for a pass, so the error is negative and both weights rise.
```

The error $0.269 - 1 = -0.731$ is negative, so subtracting the gradient raises both weights, the weight on hours three times as much because its input is 3: $w^{(2)} = [0.116, 0.847]$. The four scores become 0.963, 1.810, 2.657 and 3.504, and the predictions 0.724, 0.859, 0.934 and 0.971.

## Checking progress after two steps

```figure
twosteps
The four predictions at the start, after step 1 and after step 2. Squares failed, triangles passed. A filled mark is on the right side of 0.5 and an accent outline is on the wrong side. Each step moves all four the same way.
```

The two steps did not move students 1 and 2 towards 0. Step 1 lowered all four predictions and step 2 raised all four, so the two who failed are now at 0.724 and 0.859, further from 0 than at the start, and all four are predicted to pass. The update shows why. A step on student $i$ changes the weights by $-\eta e\,(1, x_i)$, so the score of any student $k$ changes by

$$
\Delta z_k = -\eta \, e \, (1 + x_i x_k)
$$

where $e$ is student $i$'s error. Every hour count is positive, so $1 + x_i x_k$ is positive, and the sign of $e$ alone sets the direction for all four: $e = 0.5$ in step 1, so every score fell, and $e = -0.731$ in step 2, so every score rose. Only the size differs, larger for more hours. With several features, the dot product $x_i \cdot x_k$ takes the place of $x_i x_k$, and the factor $1 + x_i \cdot x_k$ is still positive while every feature is zero or more. Predictions split only when $x_i \cdot x_k$ is below $-1$ for some row, which needs features that can be negative (hours measured from the average, say); then one step moves some predictions up and others down.

Each step did help the student it used: student 1's loss fell from 0.693 to 0.474, and student 3's from 1.313 to 0.068. But the cost on all four went from 0.693 to 0.919 after step 1 and to 0.836 after step 2. This is normal for SGD: a step serves one example and can make the others worse, so the cost on all the data goes up and down from step to step and falls only over many steps.

```figure
loss
The cost on all four after each SGD update, for five epochs taken in the order 1, 3, 2, 4. It jumps up and down at every update. The highlighted cost at the end of each epoch falls from one epoch to the next.
```

To make the run repeatable, every epoch below takes the students in the order 1, 3, 2, 4, so its first two updates are the two steps above. The cost at the end of epoch 1 is 0.969, higher than at the start, and then it falls every epoch: 0.829, 0.703, 0.599, 0.514. Over more epochs the failed pair and the passed pair separate.

```figure
epochs
The curve after epochs 1, 5, 11 and 50, in the same order. The dashed line is 0.5. The two failed students come down below it one at a time, and from epoch 11 on all four are right.
```

| After | $w_0$ | $w_1$ | $\hat{y}_1$ | $\hat{y}_2$ | $\hat{y}_3$ | $\hat{y}_4$ | Cost | Right |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| epoch 1 | $-0.019$ | 1.168 | 0.759 | 0.910 | 0.970 | 0.991 | 0.969 | 2 of 4 |
| epoch 5 | $-1.648$ | 1.375 | 0.432 | 0.751 | 0.922 | 0.979 | 0.514 | 3 of 4 |
| epoch 11 | $-3.159$ | 1.577 | 0.171 | 0.499 | 0.828 | 0.959 | 0.277 | 4 of 4 |
| epoch 50 | $-6.874$ | 2.727 | 0.016 | 0.195 | 0.787 | 0.983 | 0.122 | 4 of 4 |

After epoch 11 student 2 is at 0.499, just under 0.5, and all four are right. The decision boundary is where $z = 0$, at $x_1 = -w_0 / w_1$ hours: 2.0 after epoch 11, then near 2.5 from epoch 50 on, halfway between the two pairs. In the same 50 passes, batch gradient descent with the same rate makes 50 updates and reaches only $w = [-2.544, 1.180]$ and a cost of 0.314, where SGD's 200 updates reach 0.122.

These four students can be split perfectly: any boundary between 2 and 3 hours gets all four right. Then the cost has no lowest point. Larger weights make the S steeper, which moves every prediction closer to its label and the cost closer to 0, so the weights keep growing as long as training runs (to $w = [-11.46, 4.61]$ and a cost of 0.048 after 200 epochs). In practice training stops after a set number of epochs or once the cost stops falling by much, or a penalty on large weights keeps them finite ([Regularization and ridge regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/)).

## Try it: SGD on the four students

The demo trains the same neuron on the same four students. "one step" picks a student at random and updates from that student alone; "one epoch" shuffles the four and takes one step on each. The upper panel shows the curve and the four predictions, the lower one the cost on all four after every update. A new learning rate starts again.

Before each tap of "one step", predict which way all four predictions will move. Then tap "one epoch" until all four marks are filled, and count the epochs. Try rates of 4 and 0.05 and compare the cost lines.

```js canvas title="SGD on four students" size=340x468 hide-code
// Stochastic gradient descent on the four students: one sigmoid neuron,
// y_hat = sigmoid(w0 + w1 * hours), binary cross-entropy loss.
// "one step" picks one student at random and updates the weights from that
// student alone: w = w - rate * (y_hat - y) * x, with x = (1, hours).
// "one epoch" shuffles the four and takes one step on each, in that order.
var HOURS = [1, 2, 3, 4], LABEL = [0, 0, 1, 1];
var RATES = [0.05, 0.1, 0.25, 0.5, 1, 2, 4];
var ri = 3;                   // the index of 0.5, the rate of the worked example
var w0, w1, hist, steps, epochs, msg;
function sig(z) { return 1 / (1 + Math.exp(-z)); }
function pred(i) { return sig(w0 + w1 * HOURS[i]); }
// The loss on all four: the mean of -log(chance given to the true label).
function loss() {
  var s = 0;
  for (var i = 0; i < 4; i++) {
    var p = Math.min(1 - 1e-12, Math.max(1e-12, pred(i)));
    s -= LABEL[i] === 1 ? Math.log(p) : Math.log(1 - p);
  }
  return s / 4;
}
function reset() {
  w0 = 0; w1 = 0; steps = 0; epochs = 0;
  hist = [loss()];
  msg = 'start: w = (0, 0), every prediction 0.5';
}
// One SGD step on student i: forward, error, gradient, update.
function step(i) {
  var e = pred(i) - LABEL[i];
  w0 -= RATES[ri] * e;
  w1 -= RATES[ri] * e * HOURS[i];
  steps++;
  hist.push(loss());
  msg = 'step on student ' + (i + 1) + ' (' + (LABEL[i] ? 'pass' : 'fail') + '), error ' + e.toFixed(3);
}
function oneStep() { step(Math.floor(Math.random() * 4)); }
function oneEpoch() {
  var order = [0, 1, 2, 3];
  for (var k = 3; k > 0; k--) {           // shuffle: swap each place with a random earlier one
    var j = Math.floor(Math.random() * (k + 1));
    var t = order[k]; order[k] = order[j]; order[j] = t;
  }
  for (var n = 0; n < 4; n++) step(order[n]);
  epochs++;
  msg = 'epoch in the order ' + order.map(function (i) { return i + 1; }).join(', ');
}
reset();
// Layout, in canvas units.
var LX = 44, LW = 276;            // hours 0.5 to 4.5 across
var PT = 84, PH = 130;            // predictions 0 to 1
var LT = 296, LH = 56;            // loss 0 to 1.5, after each update
var TRACK = 390;
var BY = 412, BH = 44;
var TEXT = '#e6e6ee', DIM = '#8a8fa3', BLUE = '#7895d8', ORANGE = '#f2a65a', BAD = '#ff4d6d', OFF = '#4a4e5c', NOW = '#f2a65a';
function hx(v) { return LX + (v - 0.5) / 4 * LW; }
function py(p) { return PT + PH - p * PH; }
function trackX(i) { return 40 + i / (RATES.length - 1) * (w - 80); }
var buttons = [
  { label: 'one step', act: oneStep, x: 12, w: 100 },
  { label: 'one epoch', act: oneEpoch, x: 120, w: 100 },
  { label: 'start again', act: reset, x: 228, w: 100 },
];
function setRate(i) {
  i = Math.max(0, Math.min(RATES.length - 1, i));
  if (i !== ri) { ri = i; reset(); }
}
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return { x: (p.clientX - rect.left) * (w / rect.width), y: (p.clientY - rect.top) * (h / rect.height) };
}
function onTrack(pos) { return pos.y > TRACK - 22 && pos.y < TRACK + 18; }
function indexAt(pos) { return Math.round((pos.x - 40) / (w - 80) * (RATES.length - 1)); }
var dragging = false, lastTouch = 0;
function press(e) {
  dragging = false;           // a cancelled drag never carries over to the next press
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onTrack(pos)) { e.preventDefault(); dragging = true; setRate(indexAt(pos)); draw(); return; }
  var bt = buttons.find(function (b) { return pos.x >= b.x && pos.x <= b.x + b.w && pos.y >= BY && pos.y <= BY + BH; });
  if (!bt) return;            // a touch elsewhere still scrolls the page
  e.preventDefault();
  if (bt.label !== 'start again' || steps > 0) bt.act();
  draw();
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setRate(indexAt(getPos(e)));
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
// A student: an orange square if it failed (label 0), a blue triangle if it
// passed (label 1). Filled when the 0.5 rule gets it right, a red outline if not.
function mark(i, x, y) {
  var right = (pred(i) >= 0.5) === (LABEL[i] === 1);
  ctx.beginPath();
  if (LABEL[i] === 1) { ctx.moveTo(x, y - 8); ctx.lineTo(x + 7, y + 6); ctx.lineTo(x - 7, y + 6); ctx.closePath(); }
  else ctx.rect(x - 6, y - 6, 12, 12);
  if (right) { ctx.fillStyle = LABEL[i] === 1 ? BLUE : ORANGE; ctx.fill(); }
  else { ctx.lineWidth = 2; ctx.strokeStyle = BAD; ctx.stroke(); }
}
function draw() {
  var i;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  // The numbers, at the top.
  ctx.font = '15px monospace';
  ctx.textAlign = 'left'; ctx.fillStyle = BLUE;
  ctx.fillText('rate ' + RATES[ri], 16, 22);
  ctx.textAlign = 'right';
  ctx.fillText('updates ' + steps, w - 16, 22);
  ctx.textAlign = 'left'; ctx.fillStyle = NOW;
  ctx.fillText('w = (' + w0.toFixed(2) + ', ' + w1.toFixed(2) + ')', 16, 44);
  ctx.textAlign = 'right';
  ctx.fillText('loss ' + hist[hist.length - 1].toFixed(3), w - 16, 44);
  ctx.textAlign = 'left'; ctx.fillStyle = DIM; ctx.font = '13px monospace';
  ctx.fillText(msg, 16, 66);
  // The prediction panel: axes, the 0.5 line, the curve, the four students.
  ctx.strokeStyle = DIM; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(LX, PT); ctx.lineTo(LX, PT + PH); ctx.lineTo(LX + LW, PT + PH); ctx.stroke();
  ctx.setLineDash([3, 3]);
  ctx.beginPath(); ctx.moveTo(LX, py(0.5)); ctx.lineTo(LX + LW, py(0.5)); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = DIM; ctx.textAlign = 'right';
  ctx.fillText('1', LX - 6, py(1) + 4);
  ctx.fillText('0.5', LX - 6, py(0.5) + 4);
  ctx.fillText('0', LX - 6, py(0) + 4);
  ctx.strokeStyle = TEXT; ctx.lineWidth = 2;
  ctx.beginPath();
  for (i = 0; i <= 80; i++) {
    var v = 0.5 + 4 * i / 80, y = py(sig(w0 + w1 * v));
    if (i === 0) ctx.moveTo(hx(v), y); else ctx.lineTo(hx(v), y);
  }
  ctx.stroke();
  ctx.textAlign = 'center';
  for (i = 0; i < 4; i++) {
    mark(i, hx(HOURS[i]), py(pred(i)));
    ctx.fillStyle = TEXT; ctx.fillText(pred(i).toFixed(3), hx(HOURS[i]), PT + PH + 18);
    ctx.fillStyle = DIM; ctx.fillText(HOURS[i] + ' h', hx(HOURS[i]), PT + PH + 34);
  }
  // The loss on all four after every update so far.
  ctx.textAlign = 'left'; ctx.fillStyle = DIM;
  ctx.fillText('loss on all four, after each update', LX, LT - 10);
  ctx.strokeStyle = DIM; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(LX, LT); ctx.lineTo(LX, LT + LH); ctx.lineTo(LX + LW, LT + LH); ctx.stroke();
  ctx.textAlign = 'right';
  ctx.fillText('0', LX - 6, LT + LH + 4);
  ctx.fillText('1.5', LX - 6, LT + 8);
  var n = hist.length - 1, span = Math.max(20, n);
  ctx.strokeStyle = NOW; ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (i = 0; i <= n; i++) {
    var lx = LX + i / span * LW, ly = LT + LH - Math.min(1.5, hist[i]) / 1.5 * LH;
    if (i === 0) ctx.moveTo(lx, ly); else ctx.lineTo(lx, ly);
  }
  ctx.stroke();
  // The learning-rate track.
  ctx.strokeStyle = OFF; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(trackX(0), TRACK); ctx.lineTo(trackX(RATES.length - 1), TRACK); ctx.stroke();
  ctx.lineCap = 'butt';
  for (i = 0; i < RATES.length; i++) {
    ctx.fillStyle = i === ri ? BLUE : DIM;
    ctx.beginPath(); ctx.arc(trackX(i), TRACK, i === ri ? 9 : 3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = DIM; ctx.textAlign = 'left';
  ctx.fillText('0.05', 16, TRACK - 14);
  ctx.textAlign = 'center';
  ctx.fillText('learning rate', w / 2, TRACK - 14);
  ctx.textAlign = 'right';
  ctx.fillText('4', w - 16, TRACK - 14);
  // The buttons.
  ctx.font = '14px monospace'; ctx.textAlign = 'center';
  for (i = 0; i < buttons.length; i++) {
    var b = buttons[i], off = b.label === 'start again' && steps === 0;
    ctx.strokeStyle = off ? OFF : BLUE; ctx.lineWidth = 1.5;
    ctx.strokeRect(b.x + 0.5, BY + 0.5, b.w, BH);
    ctx.fillStyle = off ? OFF : TEXT;
    ctx.fillText(b.label, b.x + b.w / 2, BY + 27);
  }
}
draw();
```

## One step as a computational graph

```figure
graph
Step 2 as a computational graph, with its values. The solid arrows run forward from the weights to the loss. The dashed arrows run backward: the error times the input gives the gradient, and minus eta times the gradient is added to the old weights to give the new ones.
```

The backward path starts at the error $e$, not at the loss, because the chain rule through the loss and the sigmoid multiplies two slopes whose product is exactly $e$ (the cancellation in [Binary cross-entropy: the loss for one neuron that says yes or no](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/#fig-chain)). One multiplication by $x$ gives the gradient, and adding $-\eta$ times the gradient to $w$ gives the new weights.

This is week 3's graph for linear regression with one box added, the sigmoid ([All examples at once: the design matrix and the gradient in matrix form](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/#fig-graph)), with the signs the other way round because of how week 3 wrote the error. Week 3's graph took all $N$ examples at once, while one SGD step reads one example, which is why each step is so much cheaper. [Week 5 works a step of mini-batch SGD by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/), for a model with many classes.

## What to remember

- Batch, stochastic and mini-batch gradient descent use the same gradient and differ in when they update: after all $N$ records, after one random record, or after each batch of $B$ records.
- Batch is smooth and deterministic but slow on large data. SGD is fast per update, uses little memory and can learn online, but its path is noisy and it keeps moving around the minimum. Mini-batch, with $B$ usually a power of 2, is the usual choice.
- One SGD step: forward pass, error $e = \hat{y} - y$, gradient $e\,x$, update $w \leftarrow w - \eta\, e\, x$.
- With one positive feature, one step moves every prediction the same way, by $\Delta z_k = -\eta e (1 + x_i x_k)$. The cost on all the data can rise after a step; it falls over epochs.
- On the four students all four are right after epoch 11 and the boundary settles near 2.5 hours. Data that can be split perfectly makes the weights grow without end, so training is stopped.

## Test yourself

1. Take a third SGD step from $w^{(2)} = [0.116, 0.847]$ on student 2 (2 hours, failed). Give $\hat{y}$, the error, the gradient and $w^{(3)}$. Before working it out, say which way all four predictions will move.
2. Mini-batch with $B = 2$ on the four students, taken in the order 1, 3, 2, 4: how many updates are there per epoch, which students share a batch, and what is the first update from $w = [0, 0]$ with $\eta = 0.5$?
3. Which kind fits each case, and why? (a) A model that must take in sign-in events one at a time as they arrive. (b) Ten million images on a graphics card. (c) 500 rows, where every training run must give exactly the same weights.
4. Step 1 used a student who failed, yet the predictions of the two students who passed fell too. Explain why from the update, and say what kind of data would let one step move some predictions up and others down.
5. Draw from memory the computational graph of one SGD step, and write step 1's values on it.
6. Week 3's batch gradient descent averages $(\hat{y} - y)\,x$ over all rows. Work out one batch step on the four students from $w = [0, 0]$ with $\eta = 0.5$, and compare it with SGD's step 1.

> **Answers.**
>
> 1. Student 2 failed and is predicted above 0, so the error is positive and all four predictions will fall. $z = 0.116 + 0.847 \times 2 = 1.810$, $\hat{y} = 0.859$, error 0.859, gradient $(0.859, 1.719)$, and the new weights are $0.116 - 0.430 = -0.314$ and $0.847 - 0.859 = -0.012$, so $w^{(3)} = [-0.314, -0.012]$ ($[-0.314, -0.013]$ if $w^{(2)}$ is not rounded). The predictions become 0.419, 0.416, 0.413 and 0.410: everyone is now predicted to fail.
> 2. Two updates per epoch: students 1 and 3 share the first batch, students 2 and 4 the second. In the first batch the errors are 0.5 and $-0.5$. The bias's slope is their average, 0; the weight's is $(0.5 \times 1 - 0.5 \times 3)/2 = -0.5$. The update gives $w = [0, 0.25]$, the same as the batch step in question 6: with these numbers the pair happens to average out like all four.
> 3. (a) SGD: it updates from each record as it arrives, which is online learning. (b) Mini-batch: the data does not fit in memory at once, and a batch of, say, 64 images uses the card well and gives a steadier slope than one image. (c) Batch: it is deterministic, and with 500 rows a full pass per update is cheap.
> 4. Every score changes by $-\eta e (1 + x_i x_k)$, and every hour count is positive, so all four changes have the sign of $-e$: with $e = 0.5$ every score fell. With several features $x_i \cdot x_k$ takes the place of $x_i x_k$, and the factor stays positive while every feature is zero or more. Features that can be negative (hours measured from the average, say) can make $x_i \cdot x_k$ fall below $-1$ for some rows, and then one step moves those the other way.
> 5. Forward: $w = (0, 0)$ and $x = (1, 1)$ give $z = 0$, the sigmoid gives $\hat{y} = 0.5$, with $y = 0$ the error is $e = 0.5$, and the loss is 0.693. Backward: $e$ times $x$ gives the gradient $(0.5, 0.5)$, and $w - 0.5 \times (0.5, 0.5)$ gives the new $w = (-0.25, -0.25)$.
> 6. The errors are 0.5, 0.5, $-0.5$ and $-0.5$. The bias's slope is their average, 0; the weight's is $(0.5 + 1 - 1.5 - 2)/4 = -0.5$. The step gives $w = [0, 0.25]$, and the cost falls from 0.693 to 0.625. Batch used four gradients for one update that lowered the cost; SGD's step 1 used one gradient and raised it to 0.919 ([All examples at once: the design matrix and the gradient in matrix form](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/)).

## Figures

```html figure=strip
<svg viewBox="0 0 300 184" role="img" aria-label="Three strips of 100 records, one per kind. Batch: the whole strip is highlighted, all 100 records, with one update mark at the end: 1 update a pass. Stochastic: one record is highlighted, and there are 100 update marks, one after every record: 100 updates a pass. Mini-batch with B = 25: four boxes of 25 records, the first highlighted, with an update mark after each box: 4 updates a pass.">
  <style>.strip-read { fill: var(--accent); fill-opacity: 0.08; stroke: var(--accent); stroke-width: 1.5; } .strip-one { fill: var(--accent); } .strip-tick { fill: none; stroke: var(--fg); }</style>
  <text class="fig-text" x="8" y="16">batch</text>
  <text class="fig-note" x="292" y="16" text-anchor="end">1 update a pass</text>
  <rect class="strip-read" x="8.5" y="24.5" width="284" height="16" rx="2"/>
  <text class="fig-text" x="150" y="36.5" text-anchor="middle">all 100 records</text>
  <path class="strip-tick" d="M292.5 44 V54"/>
  <text class="fig-text" x="8" y="78">stochastic (SGD)</text>
  <text class="fig-note" x="292" y="78" text-anchor="end">100 updates a pass</text>
  <rect class="fig-box" x="8.5" y="86.5" width="284" height="16" rx="2"/>
  <rect class="strip-one" x="110.7" y="86.5" width="2.8" height="16"/>
  <path class="strip-tick" d="M11.3 106 V116 M14.2 106 V116 M17.0 106 V116 M19.9 106 V116 M22.7 106 V116 M25.5 106 V116 M28.4 106 V116 M31.2 106 V116 M34.1 106 V116 M36.9 106 V116 M39.7 106 V116 M42.6 106 V116 M45.4 106 V116 M48.3 106 V116 M51.1 106 V116 M53.9 106 V116 M56.8 106 V116 M59.6 106 V116 M62.5 106 V116 M65.3 106 V116 M68.1 106 V116 M71.0 106 V116 M73.8 106 V116 M76.7 106 V116 M79.5 106 V116 M82.3 106 V116 M85.2 106 V116 M88.0 106 V116 M90.9 106 V116 M93.7 106 V116 M96.5 106 V116 M99.4 106 V116 M102.2 106 V116 M105.1 106 V116 M107.9 106 V116 M110.7 106 V116 M113.6 106 V116 M116.4 106 V116 M119.3 106 V116 M122.1 106 V116 M124.9 106 V116 M127.8 106 V116 M130.6 106 V116 M133.5 106 V116 M136.3 106 V116 M139.1 106 V116 M142.0 106 V116 M144.8 106 V116 M147.7 106 V116 M150.5 106 V116 M153.3 106 V116 M156.2 106 V116 M159.0 106 V116 M161.9 106 V116 M164.7 106 V116 M167.5 106 V116 M170.4 106 V116 M173.2 106 V116 M176.1 106 V116 M178.9 106 V116 M181.7 106 V116 M184.6 106 V116 M187.4 106 V116 M190.3 106 V116 M193.1 106 V116 M195.9 106 V116 M198.8 106 V116 M201.6 106 V116 M204.5 106 V116 M207.3 106 V116 M210.1 106 V116 M213.0 106 V116 M215.8 106 V116 M218.7 106 V116 M221.5 106 V116 M224.3 106 V116 M227.2 106 V116 M230.0 106 V116 M232.9 106 V116 M235.7 106 V116 M238.5 106 V116 M241.4 106 V116 M244.2 106 V116 M247.1 106 V116 M249.9 106 V116 M252.7 106 V116 M255.6 106 V116 M258.4 106 V116 M261.3 106 V116 M264.1 106 V116 M266.9 106 V116 M269.8 106 V116 M272.6 106 V116 M275.5 106 V116 M278.3 106 V116 M281.1 106 V116 M284.0 106 V116 M286.8 106 V116 M289.7 106 V116 M292.5 106 V116"/>
  <text class="fig-text" x="8" y="140">mini-batch, B = 25</text>
  <text class="fig-note" x="292" y="140" text-anchor="end">4 updates a pass</text>
  <rect class="strip-read" x="8.5" y="148.5" width="68" height="16" rx="2"/>
  <text class="fig-text" x="42.5" y="160.5" text-anchor="middle">25</text>
  <path class="strip-tick" d="M76.5 168 V178"/>
  <rect class="fig-box" x="80.5" y="148.5" width="68" height="16" rx="2"/>
  <text class="fig-note" x="114.5" y="160.5" text-anchor="middle">25</text>
  <path class="strip-tick" d="M148.5 168 V178"/>
  <rect class="fig-box" x="152.5" y="148.5" width="68" height="16" rx="2"/>
  <text class="fig-note" x="186.5" y="160.5" text-anchor="middle">25</text>
  <path class="strip-tick" d="M220.5 168 V178"/>
  <rect class="fig-box" x="224.5" y="148.5" width="68" height="16" rx="2"/>
  <text class="fig-note" x="258.5" y="160.5" text-anchor="middle">25</text>
  <path class="strip-tick" d="M292.5 168 V178"/>
</svg>
```

```html figure=paths
<svg viewBox="0 0 300 212" role="img" aria-label="Rings of equal cost around a minimum, marked with a cross. Three paths reach it. Batch comes in from the upper right along a smooth curve. SGD comes in from the upper left in a zigzag and keeps wobbling around the minimum. Mini-batch comes in from the lower left with a small wobble.">
  <style>.paths-ring { fill: none; stroke: var(--muted); stroke-opacity: 0.6; } .paths-batch { fill: none; stroke: var(--fg); stroke-width: 1.5; } .paths-sgd { fill: none; stroke: var(--accent); stroke-width: 1.5; } .paths-mini { fill: none; stroke: var(--muted); stroke-width: 1.5; } .paths-min { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <ellipse class="paths-ring" cx="166" cy="100" rx="18.2" ry="11.3"/>
  <ellipse class="paths-ring" cx="166" cy="100" rx="41.6" ry="25.8"/>
  <ellipse class="paths-ring" cx="166" cy="100" rx="67.6" ry="41.9"/>
  <ellipse class="paths-ring" cx="166" cy="100" rx="96.2" ry="59.7"/>
  <ellipse class="paths-ring" cx="166" cy="100" rx="127.4" ry="79.0"/>
  <path class="paths-batch" d="M280.0 36.0 L261.8 62.6 L246.4 78.2 L233.6 87.3 L222.8 92.6 L213.7 95.7 L206.0 97.5 L199.6 98.5 L194.3 99.1 L189.7 99.5 L185.9 99.7 L182.7 99.8 L180.1 99.9 L177.8 99.9 L175.9 100.0 L174.3 100.0 L173.0 100.0 L171.9 100.0 L170.9 100.0 L170.2 100.0 L169.5 100.0 L168.9 100.0 L168.5 100.0 L168.1 100.0 L167.7 100.0 L167.5 100.0 L167.2 100.0 L167.0 100.0 L166.9 100.0 L166.7 100.0 L166.6 100.0"/>
  <path class="paths-mini" d="M60.0 186.0 L87.5 133.6 L103.5 110.6 L120.5 107.1 L130.2 99.6 L139.3 102.6 L145.4 97.5 L150.6 104.1 L154.2 96.3 L157.1 103.6 L159.2 97.7 L160.8 103.1 L162.1 97.5 L163.0 102.2 L163.7 100.0 L168.0 101.1 L169.6 98.7"/>
  <path class="paths-sgd" d="M34.0 40.0 L61.4 82.1 L93.2 84.0 L106.5 103.8 L122.9 90.2 L132.0 108.3 L140.7 94.6 L146.6 104.8 L151.4 89.8 L154.8 106.5 L157.5 93.7 L159.5 111.2 L161.1 100.0 L158.8 101.0 L160.0 100.6 L169.5 103.5 L169.6 97.2"/>
  <path class="paths-min" d="M162 96 L170 104 M162 104 L170 96"/>
  <text class="fig-text" x="44" y="36">SGD</text>
  <text class="fig-text" x="270" y="30" text-anchor="end">batch</text>
  <text class="fig-note" x="68" y="200">mini-batch</text>
  <path class="fig-line" d="M171 106 L206 152"/>
  <text class="fig-note" x="208" y="164">minimum</text>
</svg>
```

```html figure=step1
<svg viewBox="0 0 300 222" role="img" aria-label="Step 1 as four rows. Example 1, x = (1, 1), y = 0, with w = (0, 0) and eta = 0.5. Forward: z = 1 times 0 plus 1 times 0 = 0, y-hat = sigmoid(0) = 0.5. Error: 0.5 minus 0 = 0.5. Gradient: 0.5 times (1, 1) = (0.5, 0.5). Update: w minus 0.5 times (0.5, 0.5); the new w, highlighted, is (-0.25, -0.25).">
  <style>.step1-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">step 1: example 1, x = (1, 1), y = 0</text>
  <text class="fig-note" x="8" y="32">w = (0, 0), eta = 0.5</text>
  <path class="fig-line" d="M8 42 H292"/>
  <text class="fig-note" x="8" y="60">1 forward</text>
  <text class="fig-note" x="96" y="60">z = 1·0 + 1·0 = 0</text>
  <text class="fig-text" x="96" y="76">ŷ = sigmoid(0) = 0.5</text>
  <path class="fig-line" d="M8 88 H292"/>
  <text class="fig-note" x="8" y="106">2 error</text>
  <text class="fig-text" x="96" y="106">e = ŷ − y = 0.5 − 0 = 0.5</text>
  <path class="fig-line" d="M8 118 H292"/>
  <text class="fig-note" x="8" y="136">3 gradient</text>
  <text class="fig-note" x="96" y="136">e·x = 0.5 × (1, 1)</text>
  <text class="fig-text" x="96" y="152">= (0.5, 0.5)</text>
  <path class="fig-line" d="M8 164 H292"/>
  <text class="fig-note" x="8" y="182">4 update</text>
  <text class="fig-note" x="96" y="182">w − 0.5 × (0.5, 0.5)</text>
  <rect class="step1-hi" x="90" y="192" width="184" height="22" rx="3"/>
  <text class="fig-text" x="98" y="207">new w = (−0.25, −0.25)</text>
</svg>
```

```html figure=step2
<svg viewBox="0 0 300 222" role="img" aria-label="Step 2 as four rows. Example 3, x = (1, 3), y = 1, with w = (-0.25, -0.25) and eta = 0.5. Forward: z = -0.25 plus 3 times -0.25 = -1, y-hat = sigmoid(-1) = 0.269. Error: 0.269 minus 1 = -0.731. Gradient: -0.731 times (1, 3) = (-0.731, -2.193). Update: w minus 0.5 times the gradient; the new w, highlighted, is (0.116, 0.847).">
  <style>.step2-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="16">step 2: example 3, x = (1, 3), y = 1</text>
  <text class="fig-note" x="8" y="32">w = (−0.25, −0.25), eta = 0.5</text>
  <path class="fig-line" d="M8 42 H292"/>
  <text class="fig-note" x="8" y="60">1 forward</text>
  <text class="fig-note" x="96" y="60">z = −0.25 + 3·(−0.25) = −1</text>
  <text class="fig-text" x="96" y="76">ŷ = sigmoid(−1) = 0.269</text>
  <path class="fig-line" d="M8 88 H292"/>
  <text class="fig-note" x="8" y="106">2 error</text>
  <text class="fig-text" x="96" y="106">e = 0.269 − 1 = −0.731</text>
  <path class="fig-line" d="M8 118 H292"/>
  <text class="fig-note" x="8" y="136">3 gradient</text>
  <text class="fig-note" x="96" y="136">e·x = −0.731 × (1, 3)</text>
  <text class="fig-text" x="96" y="152">= (−0.731, −2.193)</text>
  <path class="fig-line" d="M8 164 H292"/>
  <text class="fig-note" x="8" y="182">4 update</text>
  <text class="fig-note" x="96" y="182">w − 0.5 × (−0.731, −2.193)</text>
  <rect class="step2-hi" x="90" y="192" width="184" height="22" rx="3"/>
  <text class="fig-text" x="98" y="207">new w = (0.116, 0.847)</text>
</svg>
```

```html figure=twosteps
<svg viewBox="0 0 300 322" role="img" aria-label="Three stacked panels with the predicted chance of passing against hours, 1 to 4, and a dashed line at 0.5. Students 1 and 2 failed and are squares; students 3 and 4 passed and are triangles. Start: a flat line, all four at 0.500; the squares are outlined as wrong, the triangles filled. After step 1: all four fall, to 0.378, 0.321, 0.269 and 0.223; the squares are filled, the triangles outlined as wrong. After step 2: all four rise, to 0.724, 0.859, 0.934 and 0.971; the squares are outlined as wrong again.">
  <style>.twosteps-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .twosteps-half { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; } .twosteps-ok { fill: var(--fg); } .twosteps-bad { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="18">start: w = (0, 0)</text>
  <path class="fig-line" d="M60 80 H284"/>
  <path class="twosteps-half" d="M60 55 H284"/>
  <text class="fig-note" x="54" y="34" text-anchor="end">1</text>
  <text class="fig-note" x="54" y="59" text-anchor="end">0.5</text>
  <text class="fig-note" x="54" y="84" text-anchor="end">0</text>
  <path class="twosteps-curve" d="M60 55 L65.6 55 L71.2 55 L76.8 55 L82.4 55 L88 55 L93.6 55 L99.2 55 L104.8 55 L110.4 55 L116 55 L121.6 55 L127.2 55 L132.8 55 L138.4 55 L144 55 L149.6 55 L155.2 55 L160.8 55 L166.4 55 L172 55 L177.6 55 L183.2 55 L188.8 55 L194.4 55 L200 55 L205.6 55 L211.2 55 L216.8 55 L222.4 55 L228 55 L233.6 55 L239.2 55 L244.8 55 L250.4 55 L256 55 L261.6 55 L267.2 55 L272.8 55 L278.4 55 L284 55"/>
  <rect class="twosteps-bad" x="83.5" y="50.5" width="9" height="9"/>
  <text class="fig-note" x="88" y="96" text-anchor="middle">0.500</text>
  <rect class="twosteps-bad" x="139.5" y="50.5" width="9" height="9"/>
  <text class="fig-note" x="144" y="96" text-anchor="middle">0.500</text>
  <path class="twosteps-ok" d="M200 49.8 L205.2 59.1 L194.8 59.1 Z"/>
  <text class="fig-note" x="200" y="96" text-anchor="middle">0.500</text>
  <path class="twosteps-ok" d="M256 49.8 L261.2 59.1 L250.8 59.1 Z"/>
  <text class="fig-note" x="256" y="96" text-anchor="middle">0.500</text>
  <text class="fig-text" x="8" y="114">after step 1: example 1</text>
  <path class="fig-line" d="M60 176 H284"/>
  <path class="twosteps-half" d="M60 151 H284"/>
  <text class="fig-note" x="54" y="130" text-anchor="end">1</text>
  <text class="fig-note" x="54" y="155" text-anchor="end">0.5</text>
  <text class="fig-note" x="54" y="180" text-anchor="end">0</text>
  <path class="twosteps-curve" d="M60 155.6 L65.6 155.9 L71.2 156.2 L76.8 156.5 L82.4 156.8 L88 157.1 L93.6 157.4 L99.2 157.7 L104.8 158 L110.4 158.3 L116 158.6 L121.6 158.9 L127.2 159.1 L132.8 159.4 L138.4 159.7 L144 160 L149.6 160.2 L155.2 160.5 L160.8 160.8 L166.4 161 L172 161.3 L177.6 161.5 L183.2 161.8 L188.8 162.1 L194.4 162.3 L200 162.6 L205.6 162.8 L211.2 163 L216.8 163.3 L222.4 163.5 L228 163.7 L233.6 164 L239.2 164.2 L244.8 164.4 L250.4 164.6 L256 164.9 L261.6 165.1 L267.2 165.3 L272.8 165.5 L278.4 165.7 L284 165.9"/>
  <rect class="twosteps-ok" x="83.5" y="152.6" width="9" height="9"/>
  <text class="fig-note" x="88" y="192" text-anchor="middle">0.378</text>
  <rect class="twosteps-ok" x="139.5" y="155.5" width="9" height="9"/>
  <text class="fig-note" x="144" y="192" text-anchor="middle">0.321</text>
  <path class="twosteps-bad" d="M200 157.4 L205.2 166.7 L194.8 166.7 Z"/>
  <text class="fig-note" x="200" y="192" text-anchor="middle">0.269</text>
  <path class="twosteps-bad" d="M256 159.7 L261.2 169 L250.8 169 Z"/>
  <text class="fig-note" x="256" y="192" text-anchor="middle">0.223</text>
  <text class="fig-text" x="8" y="210">after step 2: example 3</text>
  <path class="fig-line" d="M60 272 H284"/>
  <path class="twosteps-half" d="M60 247 H284"/>
  <text class="fig-note" x="54" y="226" text-anchor="end">1</text>
  <text class="fig-note" x="54" y="251" text-anchor="end">0.5</text>
  <text class="fig-note" x="54" y="276" text-anchor="end">0</text>
  <path class="twosteps-curve" d="M60 240.4 L65.6 239.4 L71.2 238.5 L76.8 237.6 L82.4 236.7 L88 235.8 L93.6 235 L99.2 234.2 L104.8 233.4 L110.4 232.7 L116 232 L121.6 231.3 L127.2 230.7 L132.8 230.1 L138.4 229.6 L144 229 L149.6 228.5 L155.2 228.1 L160.8 227.6 L166.4 227.2 L172 226.8 L177.6 226.5 L183.2 226.2 L188.8 225.8 L194.4 225.6 L200 225.3 L205.6 225 L211.2 224.8 L216.8 224.6 L222.4 224.4 L228 224.2 L233.6 224 L239.2 223.9 L244.8 223.7 L250.4 223.6 L256 223.5 L261.6 223.3 L267.2 223.2 L272.8 223.1 L278.4 223.1 L284 223"/>
  <rect class="twosteps-bad" x="83.5" y="231.3" width="9" height="9"/>
  <text class="fig-note" x="88" y="288" text-anchor="middle">0.724</text>
  <rect class="twosteps-bad" x="139.5" y="224.5" width="9" height="9"/>
  <text class="fig-note" x="144" y="288" text-anchor="middle">0.859</text>
  <path class="twosteps-ok" d="M200 220.1 L205.2 229.4 L194.8 229.4 Z"/>
  <text class="fig-note" x="200" y="288" text-anchor="middle">0.934</text>
  <path class="twosteps-ok" d="M256 218.3 L261.2 227.6 L250.8 227.6 Z"/>
  <text class="fig-note" x="256" y="288" text-anchor="middle">0.971</text>
  <text class="fig-note" x="88" y="304" text-anchor="middle">1 h</text>
  <text class="fig-note" x="88" y="318" text-anchor="middle">fail</text>
  <text class="fig-note" x="144" y="304" text-anchor="middle">2 h</text>
  <text class="fig-note" x="144" y="318" text-anchor="middle">fail</text>
  <text class="fig-note" x="200" y="304" text-anchor="middle">3 h</text>
  <text class="fig-note" x="200" y="318" text-anchor="middle">pass</text>
  <text class="fig-note" x="256" y="304" text-anchor="middle">4 h</text>
  <text class="fig-note" x="256" y="318" text-anchor="middle">pass</text>
</svg>
```

```html figure=loss
<svg viewBox="0 0 300 184" role="img" aria-label="A line of the cost on all four students after each of 20 SGD updates. It starts at 0.693, jumps to 0.919, and goes up and down at every update. The points at the end of each epoch are highlighted: 0.969, 0.829, 0.703, 0.599 and 0.514, falling after the first.">
  <style>.loss-line { fill: none; stroke: var(--muted); stroke-width: 1.5; } .loss-pt { fill: var(--muted); } .loss-end { fill: var(--accent); } .loss-sep { fill: none; stroke: var(--muted); stroke-opacity: 0.5; stroke-dasharray: 2 3; }</style>
  <path class="loss-sep" d="M92 34 V134"/>
  <path class="loss-sep" d="M140 34 V134"/>
  <path class="loss-sep" d="M188 34 V134"/>
  <path class="loss-sep" d="M236 34 V134"/>
  <path class="loss-sep" d="M284 34 V134"/>
  <path class="fig-line" d="M44 134 H284"/>
  <path class="fig-line" d="M44 134 V34"/>
  <text class="fig-note" x="38" y="138" text-anchor="end">0</text>
  <text class="fig-note" x="38" y="88" text-anchor="end">0.5</text>
  <text class="fig-note" x="38" y="38" text-anchor="end">1</text>
  <path class="loss-line" d="M44 64.7 L56 42.1 L68 50.4 L80 62.6 L92 37.1 L104 70.4 L116 60.2 L128 69.3 L140 51.1 L152 78.2 L164 68.1 L176 75.5 L188 63.7 L200 84.8 L212 74.8 L224 80.7 L236 74.1 L248 90 L260 80.3 L272 85.2 L284 82.6"/>
  <circle class="loss-pt" cx="44" cy="64.7" r="2.5"/>
  <circle class="loss-pt" cx="56" cy="42.1" r="2.5"/>
  <circle class="loss-pt" cx="68" cy="50.4" r="2.5"/>
  <circle class="loss-pt" cx="80" cy="62.6" r="2.5"/>
  <circle class="loss-end" cx="92" cy="37.1" r="3.5"/>
  <circle class="loss-pt" cx="104" cy="70.4" r="2.5"/>
  <circle class="loss-pt" cx="116" cy="60.2" r="2.5"/>
  <circle class="loss-pt" cx="128" cy="69.3" r="2.5"/>
  <circle class="loss-end" cx="140" cy="51.1" r="3.5"/>
  <circle class="loss-pt" cx="152" cy="78.2" r="2.5"/>
  <circle class="loss-pt" cx="164" cy="68.1" r="2.5"/>
  <circle class="loss-pt" cx="176" cy="75.5" r="2.5"/>
  <circle class="loss-end" cx="188" cy="63.7" r="3.5"/>
  <circle class="loss-pt" cx="200" cy="84.8" r="2.5"/>
  <circle class="loss-pt" cx="212" cy="74.8" r="2.5"/>
  <circle class="loss-pt" cx="224" cy="80.7" r="2.5"/>
  <circle class="loss-end" cx="236" cy="74.1" r="3.5"/>
  <circle class="loss-pt" cx="248" cy="90" r="2.5"/>
  <circle class="loss-pt" cx="260" cy="80.3" r="2.5"/>
  <circle class="loss-pt" cx="272" cy="85.2" r="2.5"/>
  <circle class="loss-end" cx="284" cy="82.6" r="3.5"/>
  <text class="fig-note" x="48" y="80.7">0.693</text>
  <text class="fig-text" x="92" y="29.1" text-anchor="middle">0.969</text>
  <text class="fig-text" x="288" y="72.6" text-anchor="end">0.514</text>
  <text class="fig-note" x="92" y="150" text-anchor="middle">1</text>
  <text class="fig-note" x="140" y="150" text-anchor="middle">2</text>
  <text class="fig-note" x="188" y="150" text-anchor="middle">3</text>
  <text class="fig-note" x="236" y="150" text-anchor="middle">4</text>
  <text class="fig-note" x="284" y="150" text-anchor="middle">5</text>
  <text class="fig-note" x="164" y="168" text-anchor="middle">end of epoch</text>
  <text class="fig-text" x="8" y="14">loss on all four after each update</text>
</svg>
```

```html figure=epochs
<svg viewBox="0 0 300 236" role="img" aria-label="Four small panels of the sigmoid curve over hours 1 to 4, with a dashed line at 0.5. After epoch 1 the curve is high and both failed students, squares, are above it, outlined as wrong. After epoch 5 student 1 is below 0.5 and student 2 is still above. After epoch 11 student 2 sits just below the line and all four are right. After epoch 50 the curve is a steep S crossing 0.5 between 2 and 3 hours.">
  <style>.epochs-curve { fill: none; stroke: var(--fg); stroke-width: 1.5; } .epochs-half { fill: none; stroke: var(--muted); stroke-dasharray: 3 3; } .epochs-ok { fill: var(--fg); } .epochs-bad { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="18">epoch 1</text>
  <path class="fig-line" d="M18 96 H138"/>
  <path class="epochs-half" d="M18 61 H138"/>
  <path class="epochs-curve" d="M18 53 L21 51.5 L24 50 L27 48.6 L30 47.2 L33 46 L36 44.8 L39 43.6 L42 42.6 L45 41.6 L48 40.7 L51 39.9 L54 39.1 L57 38.4 L60 37.8 L63 37.2 L66 36.7 L69 36.2 L72 35.8 L75 35.4 L78 35 L81 34.7 L84 34.4 L87 34.2 L90 33.9 L93 33.7 L96 33.5 L99 33.4 L102 33.2 L105 33.1 L108 33 L111 32.9 L114 32.8 L117 32.7 L120 32.6 L123 32.5 L126 32.5 L129 32.4 L132 32.4 L135 32.3 L138 32.3"/>
  <rect class="epochs-bad" x="29" y="42" width="8" height="8"/>
  <rect class="epochs-bad" x="59" y="33.2" width="8" height="8"/>
  <path class="epochs-ok" d="M93 29.1 L97.6 37.4 L88.4 37.4 Z"/>
  <path class="epochs-ok" d="M123 27.9 L127.6 36.2 L118.4 36.2 Z"/>
  <text class="fig-text" x="154" y="18">epoch 5</text>
  <path class="fig-line" d="M164 96 H284"/>
  <path class="epochs-half" d="M164 61 H284"/>
  <path class="epochs-curve" d="M164 74 L167 72.3 L170 70.6 L173 68.8 L176 66.9 L179 64.9 L182 63 L185 61 L188 59 L191 57 L194 55.1 L197 53.2 L200 51.4 L203 49.7 L206 48 L209 46.5 L212 45 L215 43.7 L218 42.5 L221 41.3 L224 40.3 L227 39.4 L230 38.5 L233 37.8 L236 37.1 L239 36.5 L242 36 L245 35.5 L248 35.1 L251 34.7 L254 34.4 L257 34.1 L260 33.8 L263 33.6 L266 33.4 L269 33.2 L272 33.1 L275 32.9 L278 32.8 L281 32.7 L284 32.6"/>
  <rect class="epochs-ok" x="175" y="60.9" width="8" height="8"/>
  <rect class="epochs-bad" x="205" y="42.5" width="8" height="8"/>
  <path class="epochs-ok" d="M239 31.9 L243.6 40.2 L234.4 40.2 Z"/>
  <path class="epochs-ok" d="M269 28.6 L273.6 36.9 L264.4 36.9 Z"/>
  <text class="fig-text" x="8" y="122">epoch 11</text>
  <path class="fig-line" d="M18 200 H138"/>
  <path class="epochs-half" d="M18 165 H138"/>
  <path class="epochs-curve" d="M18 189 L21 188.3 L24 187.4 L27 186.4 L30 185.3 L33 184.1 L36 182.7 L39 181.2 L42 179.6 L45 177.8 L48 175.9 L51 173.9 L54 171.8 L57 169.6 L60 167.4 L63 165.1 L66 162.8 L69 160.5 L72 158.3 L75 156.2 L78 154.2 L81 152.3 L84 150.5 L87 148.9 L90 147.3 L93 146 L96 144.7 L99 143.6 L102 142.6 L105 141.8 L108 141 L111 140.3 L114 139.7 L117 139.2 L120 138.8 L123 138.4 L126 138.1 L129 137.8 L132 137.5 L135 137.3 L138 137.1"/>
  <rect class="epochs-ok" x="29" y="180.1" width="8" height="8"/>
  <rect class="epochs-ok" x="59" y="161.1" width="8" height="8"/>
  <path class="epochs-ok" d="M93 141.4 L97.6 149.7 L88.4 149.7 Z"/>
  <path class="epochs-ok" d="M123 133.8 L127.6 142.1 L118.4 142.1 Z"/>
  <text class="fig-note" x="33" y="216" text-anchor="middle">1</text>
  <text class="fig-note" x="63" y="216" text-anchor="middle">2</text>
  <text class="fig-note" x="93" y="216" text-anchor="middle">3</text>
  <text class="fig-note" x="123" y="216" text-anchor="middle">4</text>
  <text class="fig-text" x="154" y="122">epoch 50</text>
  <path class="fig-line" d="M164 200 H284"/>
  <path class="epochs-half" d="M164 165 H284"/>
  <path class="epochs-curve" d="M164 193.8 L167 193.7 L170 193.6 L173 193.5 L176 193.3 L179 193.1 L182 192.8 L185 192.5 L188 192 L191 191.4 L194 190.6 L197 189.6 L200 188.4 L203 186.9 L206 185 L209 182.7 L212 180 L215 176.9 L218 173.5 L221 169.7 L224 165.8 L227 161.9 L230 158 L233 154.5 L236 151.2 L239 148.3 L242 145.9 L245 143.9 L248 142.2 L251 140.8 L254 139.8 L257 138.9 L260 138.2 L263 137.7 L266 137.3 L269 137 L272 136.8 L275 136.6 L278 136.4 L281 136.3 L284 136.3"/>
  <rect class="epochs-ok" x="175" y="189.1" width="8" height="8"/>
  <rect class="epochs-ok" x="205" y="178.7" width="8" height="8"/>
  <path class="epochs-ok" d="M239 143.7 L243.6 152 L234.4 152 Z"/>
  <path class="epochs-ok" d="M269 132.4 L273.6 140.7 L264.4 140.7 Z"/>
  <text class="fig-note" x="179" y="216" text-anchor="middle">1</text>
  <text class="fig-note" x="209" y="216" text-anchor="middle">2</text>
  <text class="fig-note" x="239" y="216" text-anchor="middle">3</text>
  <text class="fig-note" x="269" y="216" text-anchor="middle">4</text>
</svg>
```

```html figure=graph
<svg viewBox="0 0 300 292" role="img" aria-label="Step 2 as a computational graph. On the left, solid arrows run down a chain of boxes: w = (-0.25, -0.25) and x = (1, 3); z = w transpose x = -1; sigmoid gives y-hat = 0.269; with y = 1 coming in from the left, e = y-hat minus y = -0.731; loss = 1.313. On the right, dashed accent arrows run backward: from the error box, times x, to the gradient (-0.731, -2.193); from the gradient, times minus eta, up to the new w; and from the old w, added, across to the new w, highlighted, (0.116, 0.847).">
  <style>.graph-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .graph-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .graph-tip { fill: var(--accent); }</style>
  <defs><marker id="graph-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="graph-head" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path class="graph-tip" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="94.5" y="14" text-anchor="middle">forward</text>
  <text class="fig-note" x="240.5" y="14" text-anchor="middle">backward</text>
  <rect class="fig-box" id="graph-b0" x="30.5" y="22.5" width="128" height="38" rx="4"/>
  <text class="fig-note" x="94.5" y="38" text-anchor="middle">w = (−0.25, −0.25)</text>
  <text class="fig-note" x="94.5" y="53" text-anchor="middle">x = (1, 3)</text>
  <rect class="fig-box" id="graph-b1" x="30.5" y="82.5" width="128" height="26" rx="4"/>
  <text class="fig-note" x="94.5" y="99.5" text-anchor="middle">z = wᵀx = −1</text>
  <rect class="fig-box" id="graph-b2" x="30.5" y="134.5" width="128" height="26" rx="4"/>
  <text class="fig-note" x="94.5" y="151.5" text-anchor="middle">sigmoid: ŷ = 0.269</text>
  <rect class="fig-box" id="graph-b3" x="30.5" y="186.5" width="128" height="26" rx="4"/>
  <text class="fig-text" x="94.5" y="203.5" text-anchor="middle">e = ŷ − y = −0.731</text>
  <rect class="fig-box" id="graph-b4" x="30.5" y="238.5" width="128" height="26" rx="4"/>
  <text class="fig-note" x="94.5" y="255.5" text-anchor="middle">loss = 1.313</text>
  <path class="fig-line" d="M94.5 60.5 V82.5" marker-end="url(#graph-arrow)" data-to="graph-b1"/>
  <path class="fig-line" d="M94.5 108.5 V134.5" marker-end="url(#graph-arrow)" data-to="graph-b2"/>
  <path class="fig-line" d="M94.5 160.5 V186.5" marker-end="url(#graph-arrow)" data-to="graph-b3"/>
  <path class="fig-line" d="M94.5 212.5 V238.5" marker-end="url(#graph-arrow)" data-to="graph-b4"/>
  <path class="fig-line" d="M6 199.5 H30.5" marker-end="url(#graph-arrow)" data-to="graph-b3"/>
  <text class="fig-note" x="4" y="190">y = 1</text>
  <rect class="graph-hi" id="graph-w" x="184.5" y="22.5" width="112" height="38" rx="4"/>
  <text class="fig-text" x="240.5" y="38" text-anchor="middle">new w</text>
  <text class="fig-text" x="240.5" y="53" text-anchor="middle">(0.116, 0.847)</text>
  <rect class="fig-box" id="graph-g" x="184.5" y="238.5" width="112" height="26" rx="4"/>
  <text class="fig-text" x="240.5" y="255.5" text-anchor="middle">(−0.731, −2.193)</text>
  <text class="fig-note" x="240.5" y="282" text-anchor="middle">gradient</text>
  <path class="graph-back" d="M158.5 199.5 H214 V238.5" marker-end="url(#graph-head)" data-to="graph-g"/>
  <text class="fig-note" x="220" y="224">× x</text>
  <path class="graph-back" d="M276 238.5 V60.5" marker-end="url(#graph-head)" data-to="graph-w"/>
  <text class="fig-note" x="270" y="142" text-anchor="end">× −eta,</text>
  <text class="fig-note" x="270" y="157" text-anchor="end">+ old w</text>
  <path class="graph-back" d="M158.5 41.5 H184.5" marker-end="url(#graph-head)" data-to="graph-w"/>
</svg>
```
