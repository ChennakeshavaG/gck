---
title: "Batch, stochastic and mini-batch, and SGD worked by hand"
date: 2026-11-22
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "The three ways to time a weight update, two SGD steps worked through, and the same neuron in NumPy."
---

The [previous post](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/) put together a complete neuron for binary classification: a weighted sum, the [sigmoid](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) to squeeze it into a probability, and binary cross-entropy as the loss. It also showed that the slope of the loss for one example simplifies to $(\hat{y} - y)\,x$, because the sigmoid's derivative cancels part of the cross-entropy's derivative.

That slope feeds into the [update rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/):

$$
\begin{aligned}
w_{\text{new}} &= w_{\text{old}}
  - \eta \, \frac{\partial J}{\partial w}
\end{aligned}
$$

$\eta$ (eta) is the [learning rate](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/), and $\partial J / \partial w$ is the gradient: the slope of the cost $J$ with respect to each weight. The same rule works for any loss that has a slope: mean squared error for regression, binary cross-entropy for two classes, and categorical cross-entropy for many classes (covered in [week 5](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/)).

What the rule leaves open is this: how many examples go into one gradient before the weights move? There are three answers.

## Three kinds, one difference

All three kinds use the same gradient formula. The only thing that changes is the moment the weights are updated. This was introduced for linear regression in an [earlier post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/); here the same idea applies to the sigmoid neuron.

**Batch gradient descent** computes the gradient of every record in the data, averages them, and makes one update. This is what the [matrix form](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/) and the [three-patient walk-through](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/01-one-gradient-descent-step-on-three-patients/) used.

**Stochastic gradient descent (SGD)** picks one record at random, computes the gradient from that record alone, and updates the weights immediately. Then it picks another. "Stochastic" means random. The [perceptron rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/) already worked this way: one example at a time.

**Mini-batch gradient descent** splits the records into batches of $B$ records. $B$ is called the **batch size**. For each batch, it averages the gradients of its $B$ records and makes one update.

An [epoch](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/) is one pass over all $N$ records. With 100 records, one epoch gives 1 update for batch, 100 updates for SGD, and 4 updates for mini-batch with $B = 25$.

```figure
strip
One pass over 100 records, cut three ways. The highlighted part is what one update reads. Short marks under a strip are updates.
```

## Why batch is slow and SGD is noisy

Suppose the data has a million records. How much work does batch gradient descent need before it makes its first move? It must compute $\hat{y} - y$ for every one of the million records, average the results, and then take a single step. Every small move in weight space costs a full pass through the data. SGD, by contrast, makes a million updates in that same pass.

When many records are similar, most of the batch pass computes nearly the same slope over and over. SGD skips that redundancy: each update is cheap, using just one record.

The cost surface for this neuron is a single [bowl](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/), so batch gradient descent with a small enough learning rate lowers the cost at every update, moving smoothly towards the minimum. It is **deterministic**: the same data, the same starting weights, and the same learning rate produce the same path every time.

SGD takes a **noisy** path. One record's slope is only an estimate of the true average slope, and different random picks lead to different paths. Near the minimum, a fixed learning rate means the updates do not shrink to nothing (unless every single record's slope happens to be zero). So SGD ends close to the bottom, not exactly on it. This is accepted because the speed gains are worth it. As a made-up illustration: a final loss of 0.08 for batch, 0.09 for mini-batch, 0.10 for SGD.

```figure
paths
Three paths on a contour plot of the same cost bowl. Batch takes a smooth curve to the minimum. SGD zigzags and keeps wobbling around it. Mini-batch wobbles a little.
```

| SGD gains | SGD costs |
| --- | --- |
| Fast: one record per update | Path not smooth |
| Little memory: trains even when data is too large to hold | More sensitive to the learning rate |
| [Online learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/): update as each new record arrives | May keep moving around the minimum |
| Noise can carry training out of a narrow dip, thought to help on new data | More care in choosing settings |
| Scales to very large data | |

That last gain, escaping a narrow dip, does not matter for this neuron. Its cost is a single bowl with no smaller dips inside it. It matters for deep networks, whose cost surfaces have many.

## Mini-batch: the kind used in practice

Averaging over $B$ records gives a much steadier slope than a single record, at far less cost than averaging over all $N$. The path stays close to batch's, with a small wobble. Mini-batch is used for nearly all neural network training.

How are the batches formed? You fix $B$ once, and it stays the same for the whole run. With 100 records, $B = 25$ gives 4 batches per epoch, $B = 10$ gives 10, and $B = 5$ gives 20. Common sizes are 16, 32, 64, 128, and 256. Larger batches suit machines with more memory. Powers of 2 are conventional because they match how graphics cards lay out memory, but any size works.

The records are [shuffled](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/06-batch-stochastic-and-mini-batch/) at the start of each epoch, before the cut into batches. When $N$ is not a multiple of $B$, the last batch is smaller, or it is dropped.

There is another way to pick at random: draw one record at every step, so a record can come up twice before another comes up once. Both approaches are called SGD.

Here is SGD for the sigmoid neuron as a Java loop, assuming a small vector library and shuffling each epoch:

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

The error here is $e = \hat{y} - y$, prediction minus label, which puts a minus sign in the update. The [earlier post on the update rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) wrote the error as $y - \hat{y}$, so the sign in the update was plus. The step is the same either way.

`r.x[0]` is the [constant 1 that the bias multiplies](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/), so the bias gets updated in the same loop as every other weight.

For mini-batch, only the inner loop changes: add up $e \cdot x$ over $B$ rows, divide by $B$, then update. For batch, do the same with $B = N$.

## The worked example: four students

| Student | Hours, $x_1$ | Passed, $y$ |
| --- | --- | --- |
| 1 | 1 | 0 |
| 2 | 2 | 0 |
| 3 | 3 | 1 |
| 4 | 4 | 1 |

Why does the matrix $X$ have a column of ones? That column is the input that the bias $w_0$ multiplies, so the score $z = w_0 \cdot 1 + w_1 x_1$ is a single [dot product](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/).

$$
X = \begin{bmatrix}
1 & 1 \\ 1 & 2 \\
1 & 3 \\ 1 & 4
\end{bmatrix}, \quad
y = \begin{bmatrix}
0 \\ 0 \\ 1 \\ 1
\end{bmatrix}
$$

The weights are $w = (w_0, w_1)$, bias first. We have $N = 4$ students, learning rate $\eta = 0.5$, and starting weights $w^{(0)} = (0, 0)$. The superscript on $w$ counts updates.

Both weights are zero, so every score is $z = 0$ and every prediction is $\hat{y} = \sigma(0) = 0.5$.

Is $\hat{y} = 0.5$ because there are two classes? No. It comes straight from the formula: $e^0 = 1$, so $\sigma(0) = 1/(1+1) = 0.5$. With different starting weights it would be something else.

The loss of each student is $-\log 0.5 = 0.693$ (where $\log$ is the natural logarithm), so the cost across all four is $J = 0.693$.

Starting all weights at zero is fine for a single neuron like this one, but not for a network with hidden layers.

## Step 1: student 1

The first random pick is student 1: 1 hour, failed. So $x = (1, 1)$ and $y = 0$.

Every SGD step has four moves: the forward pass, the error, the gradient, and the update.

$$
\begin{aligned}
z &= 0 \cdot 1 + 0 \cdot 1 = 0 \\
\hat{y} &= \sigma(0) = 0.5 \\
e &= 0.5 - 0 = 0.5 \\
e\,x &= 0.5 \times (1, 1) \\
&= (0.5, 0.5) \\
w^{(1)} &= (0, 0)
  - 0.5 \times (0.5, 0.5) \\
&= (-0.25, -0.25)
\end{aligned}
$$

```figure
step1
Step 1 on student 1: the forward pass, error, gradient and update, with new weights highlighted.
```

The forward pass and error each give a single number. The gradient is that one error times each input, so there is one slope per weight. Because the bias input is always 1, the bias slope equals the error itself. The slope for the weight on hours is the error times the hours.

What did this do to all four students? The new scores are $z = -0.25 - 0.25\,x_1$:

| Student | $z$ | $\hat{y}$ |
| --- | --- | --- |
| 1 | $-0.5$ | 0.378 |
| 2 | $-0.75$ | 0.321 |
| 3 | $-1$ | 0.269 |
| 4 | $-1.25$ | 0.223 |

All four predictions fell from 0.5. Students 3 and 4 passed, so they should have risen. After one step on a failing student, the model says everyone fails.

## Step 2: student 3

The second pick is student 3: 3 hours, passed. So $x = (1, 3)$ and $y = 1$.

Before looking at the numbers: will the error be positive or negative? Will the two weights rise or fall? Student 3 passed, but the model currently predicts 0.269, well below the true label of 1. The prediction is too low, so $\hat{y} - y$ will be negative.

$$
\begin{aligned}
z &= -0.25 - 0.25 \times 3 \\
&= -1 \\
\hat{y} &= \sigma(-1) = 0.269 \\
e &= 0.269 - 1 = -0.731 \\
e\,x &= (-0.731, -2.193) \\
w^{(2)} &= (0.116, 0.847)
\end{aligned}
$$

```figure
step2
Step 2 on student 3: the same four moves, with new weights highlighted.
```

The error is negative. Subtracting a negative gradient raises both weights. The weight on hours rises three times as much as the bias, because its input is 3.

The effect on all four students:

| Student | $z$ | $\hat{y}$ |
| --- | --- | --- |
| 1 | 0.962 | 0.724 |
| 2 | 1.809 | 0.859 |
| 3 | 2.655 | 0.934 |
| 4 | 3.502 | 0.971 |

(The weights were kept unrounded between steps. With the rounded weights, the third decimal place of $z$ may differ slightly.)

## Checking progress after two steps

```figure
twosteps
Predictions at the start, after step 1, and after step 2. Squares are students who failed; triangles are students who passed. Filled markers are on the right side of 0.5; outlined markers are on the wrong side.
```

Students 1 and 2, who failed, did not move towards 0. They are now at 0.724 and 0.859, further from their label than at the start. All four are predicted to pass.

Why does one step move every prediction the same way? A step on student $i$ changes the weights by $-\eta\, e\,(1, h_i)$, where $h_i$ is the hours of student $i$ and $e$ is that student's error. The score of any student $k$ changes by:

$$
\Delta z_k = -\eta \, e \, (1 + h_i h_k)
$$

$\Delta$ (delta) means "change in." The 1 comes from the bias, and $h_i h_k$ comes from the weight on hours. Hours are positive, so $1 + h_i h_k$ is positive. The sign of $e$ alone sets the direction of the change for all four students. In step 1, $e = 0.5$: every score fell. In step 2, $e = -0.731$: every score rose. Only the size differs, and it is larger for more hours.

When the score goes up, the prediction goes up: the sigmoid is always increasing.

> **Deeper.** With several features, $h_i h_k$ becomes the dot product of the two students' feature vectors. That factor is still positive as long as every feature is zero or more. Predictions would split, with some going up and some down, only when that dot product falls below $-1$ for some pair. That needs features that can be negative, for example hours measured from the average.

Each step helped the student it used. Student 1's loss went from 0.693 to 0.474. Student 3's loss went from 1.313 to 0.068.

The cost on all four students tells a different story: 0.693 at the start, then 0.919 after step 1, then 0.836 after step 2. The cost went up after step 1. This is normal for SGD. A step serves one example and can make the others worse. The cost on all the data goes up and down from step to step, but falls over many steps, as long as the learning rate is not too large.

## Over many epochs

To make the run repeatable, every epoch uses the order 1, 3, 2, 4. The first two updates are the two steps above. (Real SGD would shuffle to a new order each epoch.)

The cost on all four students after each of the first 20 updates (five epochs) jumps at every update. At the highlighted end-of-epoch points it reads: 0.969, 0.829, 0.703, 0.599, 0.514.

```figure
loss
Cost on all four students after each of the first 20 SGD updates. Each highlighted point is the end of an epoch.
```

End-of-epoch 1 cost (0.969) is higher than the starting cost (0.693). Then the trend turns downward.

```figure
epochs
The sigmoid curve after epochs 1, 5, 11 and 50. A dashed line marks 0.5. The two who failed drop below it one at a time. All four are right after epoch 11.
```

Weights and cost at selected epochs:

| Epoch | $w_0,\ w_1$ | Cost |
| --- | --- | --- |
| 1 | $-0.019, 1.168$ | 0.969 |
| 5 | $-1.648, 1.375$ | 0.514 |
| 11 | $-3.159, 1.577$ | 0.277 |
| 50 | $-6.874, 2.727$ | 0.122 |

Predictions at those moments:

- Epoch 1: 0.759, 0.910, 0.970, 0.991. Only 2 of 4 on the right side.
- Epoch 5: 0.432, 0.751, 0.922, 0.979. Student 1 is below 0.5, 3 of 4 right.
- Epoch 11: 0.171, 0.499, 0.828, 0.959. All 4 right. Student 2 sits at 0.499, just under 0.5.
- Epoch 50: 0.016, 0.195, 0.787, 0.983. All 4 right, with student 2 now well below 0.5.

The decision boundary is where $z = 0$, which happens at $x_1 = -w_0 / w_1$ hours. After epoch 11 it is at 2.0 hours. After epoch 50 it is at 2.52 hours. From then on it settles near 2.5, halfway between the two pairs.

For comparison: the same 50 passes with batch gradient descent at the same rate give 50 updates, $w = (-2.544, 1.180)$, and cost 0.314. SGD took 200 updates and reached cost 0.122.

These four students can be separated perfectly: any boundary between 2 and 3 hours gets all four right. That means the cost has no lowest point. Larger weights make the sigmoid steeper, pushing every prediction closer to its label and the cost closer to zero. The weights grow as long as training runs. After 200 epochs: $w = (-11.46, 4.60)$, cost 0.048.

In practice, training is [stopped after a set number of epochs, or when the cost hardly falls](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/). A [penalty on large weights](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/) can also keep them finite.

[Scale the features first](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/) when they are large, for this neuron too: large inputs give large scores, where the [sigmoid is flat](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/07-the-module-side-by-side-and-in-code/). Hours from 1 to 4 are small enough as they are.

## Try it

The demo below is the same neuron and the same four students. "One step" picks a student at random and updates from that one record. "One epoch" shuffles the four students and takes one step on each. The slider sets the learning rate, from 0.05 to 4; a new rate starts the training again.

The upper panel shows the sigmoid curve and the four predictions. Orange squares are students who failed; blue triangles are students who passed. Filled means right; a red outline means wrong. The lower panel shows the cost on all four after every update.

Try this: before each "one step," predict which way all four predictions will move. Then press "one epoch" until all four markers are filled, and count how many epochs it takes. Then try rates of 4 and 0.05, and compare the cost lines. At rate 0.5, all four are usually right after about 7 to 14 epochs. At 0.05, it takes about 80 epochs, and the cost creeps down with small bumps. At 4, it can take as few as 3 to 13 epochs, but the cost jumps far above its starting value on the way.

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
Step 2 as a computational graph. Solid arrows trace the forward pass from w and x to the loss. Dashed arrows trace the backward pass from the error through the gradient to the new weights.
```

The backward path starts at the error $e$, not at the loss. That is because the slope of the loss times the slope of the sigmoid simplifies to exactly $e$, as shown in the [previous post](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/04-binary-cross-entropy/).

This graph is the same as the [linear regression graph from week 3](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/) with one box added: the sigmoid. The signs are the other way round there, because that post wrote the error as $y - \hat{y}$.

The week 3 graph processed all $N$ examples at once. One SGD step processes just one example, so each step is much cheaper. The next step in this line is a [mini-batch step with many classes](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/).

## The same neuron in NumPy

One training function covers all three kinds: set $B = 1$ for SGD, $B = N$ for batch, or anything in between for mini-batch. The data is the same four students, with $\eta = 0.5$ and the fixed order 1, 3, 2, 4. The first two SGD updates should match the two steps worked above.

```python
import numpy as np

def sigmoid(z):
    return 1 / (1 + np.exp(-z))

def cost(X, y, w):
    y_hat = sigmoid(X @ w)
    return -np.mean(y * np.log(y_hat)
                    + (1 - y) * np.log(1 - y_hat))

def predict(X, w, threshold=0.5):
    return (sigmoid(X @ w) >= threshold).astype(int)

def train(X, y, order, eta, B, epochs, show=0):
    w = np.zeros(X.shape[1])               # (d+1,)
    updates = 0
    for epoch in range(epochs):
        for start in range(0, len(X), B):
            rows = order[start:start + B]
            X_B, y_B = X[rows], y[rows]
            y_hat = sigmoid(X_B @ w)       # (B,)
            error = y_hat - y_B            # (B,)
            grad = X_B.T @ error / len(y_B)    # (d+1,)
            w = w - eta * grad
            updates += 1
            if updates <= show:
                print(f"update {updates}:", np.round(w, 3),
                      f"J = {cost(X, y, w):.3f}")
    return w

X = np.array([[1, 1], [1, 2], [1, 3], [1, 4]])
y = np.array([0, 0, 1, 1])
order = np.array([0, 2, 1, 3])             # students 1, 3, 2, 4

print(f"start: J = {cost(X, y, np.zeros(2)):.3f}")
for name, B in [("SGD", 1), ("batch", 4)]:
    print(name)
    train(X, y, order, 0.5, B, 1, show=2)
    w = train(X, y, order, 0.5, B, 50)
    print("50 epochs:", np.round(w, 3),
          f"J = {cost(X, y, w):.3f}")
    print("predicted:", predict(X, w), "true:", y)
```

Output:

```text
start: J = 0.693
SGD
update 1: [-0.25 -0.25] J = 0.919
update 2: [0.116 0.847] J = 0.836
50 epochs: [-6.874  2.727] J = 0.122
predicted: [0 0 1 1] true: [0 0 1 1]
batch
update 1: [0.   0.25] J = 0.625
50 epochs: [-2.544  1.18 ] J = 0.314
predicted: [0 0 1 1] true: [0 0 1 1]
```

Each update line shows the new weights and the cost on all four students. The SGD lines read $(-0.25, -0.25)$ with cost 0.919, then $(0.116, 0.847)$ with cost 0.836, matching the hand computation.

Batch update 1 gives $(0, 0.25)$ with cost 0.625. All four rows went into one gradient, and the cost fell. (This batch step is worked by hand in a question below.)

The "50 epochs" lines show 200 SGD updates versus 50 batch updates, with costs 0.122 and 0.314.

With $B = 2$: the first update also gives $(0, 0.25)$. After 50 epochs (100 updates): $w = (-3.958, 1.611)$, cost 0.228. Between the other two, as expected.

### Reading the code

Each step in the hand computation maps to one line of code:

| Step | Code |
| --- | --- |
| Score, sigmoid | `sigmoid(X_B @ w)` |
| Error | `y_hat - y_B` |
| Gradient | `X_B.T @ error / len(y_B)` |
| Update | `w = w - eta * grad` |
| Predicted class | `(... >= threshold).astype(int)` |

`@` is the matrix product (`np.dot(X, w)` does the same here). `*` is element-wise multiplication.

`X.shape[1]` is the number of columns, $d + 1$. There is one weight per column, bias first.

Shapes: `X_B` is $B \times (d+1)$. `y_hat`, `y_B`, and `error` are vectors of $B$ numbers. `grad` is a vector of $d + 1$ numbers, the same shape as `w`.

The line `X_B.T @ error` deserves a closer look. Row $j$ of $X_B^T$ holds input $j$ for every row of the batch, so the product sums error times input over the batch. Dividing by `len(y_B)` turns the sum into an average. This is the [matrix form of the gradient](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/).

In matrix notation:

$$
w \leftarrow w
  - \frac{\eta}{B}\,
  X_B^T (\hat{y}_B - y_B)
$$

The code uses `len(y_B)` instead of `B` so the average is still correct when the last batch is smaller.

`order[start:start + B]` gives the row numbers of one batch. Rows are counted from 0, so the order 0, 2, 1, 3 selects students 1, 3, 2, 4. The order is fixed here only so the numbers match the hand work. Real training shuffles at the start of each epoch, for example with `order = rng.permutation(len(X))` where `rng = np.random.default_rng(0)` is created once.

The `cost` function computes $-\frac{1}{N}$ times the sum of both terms of the binary cross-entropy. `np.mean` handles both the sum and the $\frac{1}{N}$. The updates never use `cost`; only its gradient is needed. It is printed here to watch progress.

The predicted class is 1 when $\hat{y} \ge 0.5$. `astype(int)` converts True to 1 and False to 0. [Raising the threshold](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/) gives fewer 1s. Getting all four training rows right [says nothing about new students](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/06-judging-a-classifier/).

Compared with the [linear regression loop from week 3](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/03-the-matrix-form/): the sigmoid wraps `X @ w`, and the cost is binary cross-entropy instead of mean squared error. The gradient and update lines are the same.

One thing to watch: if $\hat{y}$ gets rounded to exactly 0 or 1 by the computer, $\log 0$ makes the cost `inf` or `nan`. That does not happen in this run. General programs clip first: `np.clip(y_hat, 1e-12, 1 - 1e-12)`.

### Common slips and what each one does

Each slip below was tried on the program above, with the same training data and settings.

| Slip | What happens |
| --- | --- |
| `w + eta * grad` | Climbs: cost 0.875 after one batch update, 80.4 after 50 epochs |
| `y_B - y_hat` with minus kept | Same climb |
| `y_hat + y_B` for the error | Never negative; both weights only fall; all four predicted to fail |
| `X_B @ error`, no transpose | Sizes do not fit; stops with an error |
| `1 - np.exp(-z)` in sigmoid | Divides by 0 at $z = 0$; weights become infinite |
| `np.exp(z)` in the sigmoid | The S is flipped; updates climb |
| Sigmoid left out of `y_hat` | Numbers outside 0 to 1; weights blow up at this rate |
| No minus in the cost | Prints $-0.693$; weights still right |
| One half of the cost missing | Starts at 0.347; see below |
| No `/ len(y_B)` | Step $B$ times too large; no effect at $B = 1$ |
| `<` instead of `>=` in predict | Every class swapped: 0 of 4 right |
| `X @ w >= 0.5`, no sigmoid | Cuts at chance 0.622, not 0.5; these four stay right, others may not |

Which sign is right depends on which way the error is written. With $e = \hat{y} - y$: a minus in the update. With $e = y - \hat{y}$: a plus. Always look at the error line before writing the update line. The [perceptron rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/) uses $y - \hat{y}$ and a plus.

> **Deeper.** The "transpose missing" slip has a subtlety. With $B = 2$: `X_B` is $2 \times 2$, so the sizes happen to fit, and there is no error message, but the gradient is wrong. (The first update is correct by coincidence; the second already differs: $(-0.021, 0.363)$ instead of the correct $(-0.088, 0.208)$.) This silent failure happens whenever $B = d + 1$.

The "half of the cost missing" slip has two cases. If only the $y \log \hat{y}$ term is kept, but the gradient line is written out as it is in the program, the weights are unchanged and only the printed cost is wrong. Failed students contribute nothing to that incomplete cost.

But if the gradient is taken from that incomplete cost (as a library would do automatically), only passed students push the weights. Every push is towards class 1. Nothing penalizes a high predicted chance for a failed student. After 1000 batch updates: predictions 0.947, 0.994, 0.999, 1.000. Everyone is predicted to pass, while the incomplete cost looks excellent at 0.0002. The true cost is 2.01. Without the $(1-y)\log(1-\hat{y})$ half, the model leans to class 1. Without the other half, it leans to class 0.

A quick check for any such program, starting from zero weights: the first cost should be $\log 2 = 0.693$, whatever the labels.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $N$, $B$ | "capital N," "capital B": records in the data, records in one batch |
| $d$ | "d": number of features |
| $\eta$ | "eta": the learning rate |
| $w^{(t)}$ | "w at t": the weights after $t$ updates |
| $w_0$, $w_1$ | "w zero," "w one": the bias, the weight on hours |
| $z$ | "z": the weighted sum, the score |
| $\sigma(z)$ | "sigma of z": the sigmoid |
| $\hat{y}$ | "y hat": the predicted chance of class 1 |
| $e$ | "e": the error, $\hat{y} - y$. In $e^{-z}$ it is the number 2.718 |
| $J$ | "J": the cost, average loss over all $N$ records |
| $\partial J / \partial w$ | "partial J by partial w": the gradient, one slope per weight |
| $h_i$ | "h i": hours of student $i$ |
| $\Delta z_k$ | "delta z k": change in the score of student $k$ |
| $X_B$, $y_B$ | "X B," "y B": inputs and labels of one batch, one row per record |

## What to remember

- Three kinds, same gradient, different moment of update: after all $N$ records, after one random record, after each batch of $B$.
- Batch: smooth, deterministic, slow on large data. SGD: fast updates, little memory, learns online, noisy, keeps moving around the minimum. Mini-batch, with $B$ usually a power of 2: the usual choice.
- One SGD step: forward pass, error $e = \hat{y} - y$, gradient $e\,x$, update $w \leftarrow w - \eta\, e\, x$.
- One positive feature: one step moves every prediction the same way. Cost on all the data can rise after a step, but falls over epochs when the rate is not too large.
- Four students: all right after epoch 11, boundary settles near 2.5 hours. Data that can be split perfectly: weights grow without end, so training is stopped.
- Code: `1 + np.exp(-z)`, both halves of the cost with a minus in front, `X.T @ (y_hat - y) / N`, minus in the update, `>= 0.5`. First cost from zero weights: 0.693.

## Test yourself

**1.** Third SGD step, from $w^{(2)} = (0.116, 0.847)$, on student 2 (2 hours, failed). Find $\hat{y}$, the error, the gradient, and $w^{(3)}$. First: which way will all four predictions move?

**2.** Mini-batch with $B = 2$, order 1, 3, 2, 4. How many updates per epoch? Which students share a batch? First update from $w = (0, 0)$, $\eta = 0.5$?

**3.** One batch step on all four from $w = (0, 0)$, $\eta = 0.5$. Compare with SGD's step 1.

**4.** Which kind fits, and why? (a) Sign-in events arriving one at a time. (b) Ten million images on a graphics card. (c) 500 rows where every run must give exactly the same weights.

**5.** Step 1 used a student who failed, yet the chances of the two who passed fell too. Why? What data would let one step move some predictions up and others down?

**6.** Two features and a bias. $w = (-1, 0.5, 0.25)$, one example with $x_1 = 2$, $x_2 = 4$, $y = 1$, $\eta = 0.1$. Find the score, the chance, the gradient, and the new weights. What is the class at threshold 0.5, and at threshold 0.8?

**7.** Fill in the five blanks:

```python
def sigmoid(z):
    return ______
y_pred = sigmoid(np.dot(X_batch, weights))
gradient = np.dot(______, ______) / len(y_batch)
weights = weights ______ lr * gradient
classes = (sigmoid(np.dot(X, weights)) ______).astype(int)
```

**8.** Three lines of this loop are wrong. Find them, fix them, and say what each one does:

```python
y_hat = sigmoid(X @ w)
J = -np.mean(y * np.log(y_hat))
grad = X.T @ (y_hat + y) / len(y)
w = w + eta * grad
```

**9.** Draw the computational graph of one SGD step from memory, using step 1's values.

> **Answers.**
>
> **1.** Student 2 failed but is predicted above 0.5, so the error is positive and all four predictions will fall. $z = 0.116 + 0.847 \times 2 = 1.810$. $\hat{y} = 0.859$. Error: 0.859. Gradient: $(0.859, 1.719)$. $w_0$: $0.116 - 0.5 \times 0.859$ $= -0.314$. $w_1$: $0.847 - 0.5 \times 1.719$ $= -0.012$. So $w^{(3)} = (-0.314, -0.012)$. (With unrounded $w^{(2)}$, $w_1 = -0.013$.) Predictions: 0.419, 0.416, 0.413, 0.410. Everyone is now predicted to fail.
>
> **2.** Two updates per epoch. Students 1 and 3 share the first batch; students 2 and 4 share the second. Errors in the first batch: 0.5 (student 1) and $-0.5$ (student 3). Bias slope: $(0.5 + (-0.5))/2 = 0$. Weight slope: $(0.5 \times 1 + (-0.5) \times 3)/2 = -0.5$. $w = (0, 0.25)$. This happens to match the full batch step: with these numbers the pair averages out the same way all four do.
>
> **3.** Errors: 0.5, 0.5, $-0.5$, $-0.5$. Bias slope: 0. Weight slope: $(0.5 + 1 - 1.5 - 2)/4 = -0.5$. $w = (0, 0.25)$. Cost goes from 0.693 to 0.625. Four gradients for one update that lowered the cost. SGD step 1: one gradient, cost up to 0.919.
>
> **4.** (a) SGD: update from each record as it arrives, online learning. (b) Mini-batch: the data does not fit in memory at once, a batch of say 64 uses the graphics card well and gives a steadier slope than a single image. (c) Batch: deterministic with the same start, and a full pass over 500 rows is cheap.
>
> **5.** Every score changes by $-\eta\, e\,(1 + h_i h_k)$. Hours are positive, so $1 + h_i h_k$ is positive, and the sign of $-e$ alone sets the direction for everyone. With $e = 0.5$, all scores fell. Features that can be negative (for example hours measured from the average) would let the dot product drop below $-1$ for some rows, moving those the other way.
>
> **6.** $x = (1, 2, 4)$.
>
> $$
> \begin{aligned}
> z &= -1 + 0.5 \times 2 \\
> &\quad + 0.25 \times 4 = 1 \\
> \hat{y} &= \sigma(1) = 0.731 \\
> e &= 0.731 - 1 = -0.269 \\
> e\,x &= (-0.269, -0.538, \\
> &\quad -1.076) \\
> w &= (-1, 0.5, 0.25) \\
> &\quad - 0.1\,e\,x \\
> &= (-0.973, 0.554, 0.358)
> \end{aligned}
> $$
>
> At threshold 0.5: class 1 (0.731 is above 0.5). At threshold 0.8: class 0 (0.731 is below 0.8). Loss goes from 0.313 to 0.190 after the step.
>
> **7.** `1 / (1 + np.exp(-z))`. `X_batch.T`, `y_pred - y_batch`. `-`. `>= 0.5`. (`lr` is the learning rate.)
>
> **8.** Line 2: add `+ (1 - y) * np.log(1 - y_hat)` inside the mean. Without it, class 0 rows cost nothing. Here only the printed number is wrong, since the gradient is written out. With a gradient taken from this incomplete cost, only class 1 rows would move the weights, always towards class 1. Line 3: change `y_hat + y` to `y_hat - y`. With a plus the error is never negative, so the model cannot learn that a prediction is too low. Line 4: change `+` to `-`. With a plus the weights climb the cost instead of descending it.
>
> **9.** Forward: $w = (0, 0)$ and $x = (1, 1)$ give $z = 0$. Sigmoid: $\hat{y} = 0.5$. With $y = 0$: error $e = 0.5$, loss 0.693. Backward: $e$ times $x$ gives gradient $(0.5, 0.5)$. $w - 0.5 \times (0.5, 0.5)$ gives new $w = (-0.25, -0.25)$.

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
<svg viewBox="0 0 300 328" role="img" aria-label="Three stacked panels with the predicted chance of passing against hours, 1 to 4, and a dashed line at 0.5. Students 1 and 2 failed and are squares; students 3 and 4 passed and are triangles. Start: a flat line, all four at 0.500; the squares are outlined as wrong, the triangles filled. After step 1: all four fall, to 0.378, 0.321, 0.269 and 0.223; the squares are filled, the triangles outlined as wrong. After step 2: all four rise, to 0.724, 0.859, 0.934 and 0.971; the squares are outlined as wrong again.">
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
