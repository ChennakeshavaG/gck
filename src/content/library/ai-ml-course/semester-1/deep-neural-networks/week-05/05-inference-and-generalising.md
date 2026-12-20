---
title: "[Draft] Using the trained model, and learning that generalises"
date: 2026-11-29
description: "A trained multi-class model classifies a new input in three steps: logits, softmax, argmax. Training is judged by how well that works on inputs it never saw, and it can fail by learning too little or by fitting its training rows too closely."
---

Training sets the weights of the multi-class model, one mini-batch step at a time ([One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/)). Once training stops, the weights are fixed and the model is used on inputs that come with no label. Computing the model's answer for such an input is called **inference**. The point of training is that those answers are right: a model that is right on new inputs as well as on the rows it trained on is said to generalise.

## Inference in three steps

```figure
steps
Inference is the forward pass and nothing else. A new input goes in, and three steps give the logits, the probabilities and the predicted class.
```

The steps are the forward pass of training, run on one new input:

$$
\begin{aligned}
z &= W^T x_{\text{new}} \\
\hat{y} &= \operatorname{softmax}(z) \\
\hat{k} &= \arg\max_{k = 1, \dots, K} \hat{y}_k
\end{aligned}
$$

Here $x_{\text{new}}$ is the new input as a column of $d + 1$ numbers, a 1 for the bias and then its $d$ features. $W$ is the trained weight matrix, with $d + 1$ rows and one column per class ([From two classes to many: the multi-class model](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/)). $z$ holds the $K$ logits, one score per class. Softmax turns them into $\hat{y}$, $K$ probabilities that add to 1, and argmax returns the position of the largest one, which is the predicted class $\hat{k}$ ([Softmax: turning K scores into probabilities](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/)).

Nothing else from training takes part. There is no label, so there is no error, no loss, no gradient and no update. In code terms the trained $W$ is a constant, and inference is a pure function of $x_{\text{new}}$: the same input always gives the same class. For many new inputs at once, the same three steps run on a matrix: $Z = X_{\text{new}} W$, softmax on each row, argmax on each row.

The model can report more than the class. The probability it gives the predicted class, $\hat{y}_{\hat{k}}$, is its **confidence score**, and the whole vector $\hat{y}$ shows how the rest is shared out. A program that uses the model can act on the score, for example passing an input to a person when no class gets more than half.

## A new input, worked

The trained model has $K = 3$ classes and two features. The new input is $x = [1, 2.5, 1.8]^T$: the 1 for the bias, then $x_1 = 2.5$ and $x_2 = 1.8$. The trained weights behind this example are not given; its logits are $z = W^T x = [1.2, 2.5, 0.8]^T$, and the other two steps follow.

```figure
worked
The worked inference. Each logit becomes its exponential, each exponential is divided by their sum, and the tallest bar, class 2, is the answer.
```

$$
\begin{aligned}
e^{1.2} + e^{2.5} + e^{0.8} &\approx 3.32 + 12.18 + 2.23 = 17.73 \\
\hat{y} &\approx \left( \tfrac{3.32}{17.73},\ \tfrac{12.18}{17.73},\ \tfrac{2.23}{17.73} \right) = (0.187,\ 0.687,\ 0.126)
\end{aligned}
$$

The largest probability is the second, so $\hat{k} = 2$: the model calls this input class 2, with a confidence of 0.687, or 68.7%. The other two classes share the remaining 31.3%, so the model leans clearly to class 2 without being sure of it.

The answer can be misread as saying that the features 2.5 and 1.8 are themselves "part of" class 2. They are not. A feature is a measurement of the input, and the class is one label for the input as a whole. During training the model saw examples with known labels and adjusted its weights until inputs like the class 2 examples scored highest for class 2. Those weights are the rule it learned. Inference applies that rule to an input it has never seen, and for this input class 2 scores highest.

## Training is preparing for an exam

A student learns from worked problems and is then marked on questions not seen before, so the marks show what the student understood. A model is trained and tested the same way:

| A student | A model |
| --- | --- |
| lessons and worked problems | training examples with their labels |
| the principles understood | the learned weights |
| a new question paper | test examples, kept out of training |
| the marks | the score on the test examples |

Doing well on data never seen in training is called generalisation, and the score on a held-back test set is the estimate of it ([Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)). The test only works while the test rows stay out of training, as with the single row held back in [How a model learns from its error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/).

## Generalising, on the four points

The tiny data set of [One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/) has four points with two features each:

| $x_1$ | $x_2$ | class |
| --- | --- | --- |
| 1 | 2 | 1 |
| 2 | 1 | 2 |
| 2 | 3 | 1 |
| 3 | 2 | 3 |

The model learns a function from $(x_1, x_2)$ to a class, and that function gives an answer for every point of the plane, including all the points that are not among the four. The point $(5, 10)$ is not in the data. A trained model should still say which class it belongs to. The figure shows the answer for every point after 500 epochs of training (an epoch is one pass through all the training rows), starting from $W^{(0)}$ of the worked step, with batches of 2 taken in order (examples 1 and 2, then 3 and 4) and $\eta = 0.1$.

```figure
regions
After 500 epochs the plane splits into three regions. Every training point sits in the region of its own class, and the new point (5, 10) falls in the region of class 1.
```

Each shaded area is a **decision region**, the set of points the model calls one class, and its straight borders are the decision boundaries where two logits are equal, as in [From two classes to many: the multi-class model](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/01-from-two-classes-to-many/#fig-regions).

The regions settle as training goes on. All numbers in the table were computed by running the same training:

| epochs | loss on the four points | points right | $(5, 10)$ called |
| --- | --- | --- | --- |
| 1 | 1.138 | 2 of 4 | class 1 |
| 10 | 0.831 | 3 of 4 | class 1 |
| 50 | 0.433 | 3 of 4 | class 1 |
| 100 | 0.301 | 4 of 4 | class 1 |
| 500 | 0.089 | 4 of 4 | class 1 |

After one epoch the model calls every training point class 1, so the two points of classes 2 and 3 are wrong. The class 3 point comes right by epoch 10 and the class 2 point by epoch 100. After that the loss keeps falling, because the probabilities of the true classes keep growing towards 1, while the predicted classes no longer change.

In the demo the slider moves through the same five epoch counts. Before moving it, guess which region the new point lands in after 1 epoch, when the model has barely started. Then tap anywhere on the plot, or drag the new point, and read the three probabilities the model gives it. The number in each region is the class the model gives it, and a wrongly classified training point is drawn as a red outline.

```js canvas title="Train, then classify a new point" size=340x440 hide-code
// The tiny data set: four points, three classes (1, 2, 3 stored as 0, 1, 2).
// Each row of X starts with a 1 for the bias.
var X = [[1, 1, 2], [1, 2, 1], [1, 2, 3], [1, 3, 2]];
var Y = [0, 1, 0, 2];
// The starting weights: rows bias, x1, x2; columns classes 1, 2, 3.
var W0 = [[0.1, -0.1, 0.2], [0.2, 0.1, -0.1], [-0.1, 0.2, 0.1]];
var STOPS = [1, 10, 50, 100, 500];
var ETA = 0.1;
// Colours for the dark canvas: class 1 orange triangle, class 2 blue square,
// class 3 green diamond; a wrongly classified point is a red outline.
// Each region also carries its class number, so colour is not the only cue.
var COL = ['#f2a65a', '#7895d8', '#7cc49a'];
var FILL = ['rgba(242, 166, 90, 0.20)', 'rgba(120, 149, 216, 0.24)', 'rgba(124, 196, 154, 0.20)'];
var TEXT = '#e6e6ee', DIM = '#8a8fa3', OFF = '#4a4e5c', WRONG = '#ff4d6d';
// z_k = w0k + w1k*x1 + w2k*x2 for each class k.
function logits(W, x) {
  var z = [], k;
  for (k = 0; k < 3; k++) z.push(W[0][k] * x[0] + W[1][k] * x[1] + W[2][k] * x[2]);
  return z;
}
// Softmax, with the largest logit taken off first so exp never overflows.
function softmax(z) {
  var m = Math.max(z[0], z[1], z[2]);
  var e = [Math.exp(z[0] - m), Math.exp(z[1] - m), Math.exp(z[2] - m)];
  var s = e[0] + e[1] + e[2];
  return [e[0] / s, e[1] / s, e[2] / s];
}
function argmax(v) {
  var best = 0, k;
  for (k = 1; k < v.length; k++) if (v[k] > v[best]) best = k;
  return best;
}
// One mini-batch step: W <- W - (eta / B) * X_B^T (Yhat_B - Y_B).
function step(W, rows) {
  var G = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], r, j, k;
  for (r = 0; r < rows.length; r++) {
    var i = rows[r], p = softmax(logits(W, X[i]));
    for (k = 0; k < 3; k++) {
      var err = p[k] - (Y[i] === k ? 1 : 0);
      for (j = 0; j < 3; j++) G[j][k] += X[i][j] * err;
    }
  }
  var out = [];
  for (j = 0; j < 3; j++) {
    out.push([]);
    for (k = 0; k < 3; k++) out[j].push(W[j][k] - ETA / rows.length * G[j][k]);
  }
  return out;
}
function loss(W) {
  var s = 0, i;
  for (i = 0; i < 4; i++) s -= Math.log(softmax(logits(W, X[i]))[Y[i]]);
  return s / 4;
}
// Train once at the start: batches of 2 (examples 1 and 2, then 3 and 4),
// in order, and keep the weights at each stop of the slider.
var SNAP = [];
(function () {
  var W = W0, ep, s = 0;
  for (ep = 1; ep <= 500; ep++) {
    W = step(W, [0, 1]);
    W = step(W, [2, 3]);
    if (ep === STOPS[s]) { SNAP.push(W); s++; }
  }
})();
var stop = 4;                      // start at 500 epochs
var newPt = [5, 10];               // the new point
// The plot: x1 from 0 to 6, x2 from 0 to 11.
var PL = 34, PT = 54, UX = 48, UY = 20, PR = PL + 6 * UX, PB = PT + 11 * UY;
function SX(v) { return PL + v * UX; }
function SY(v) { return PB - v * UY; }
// The slider.
var TL = 60, TR = 316, TY = 384;
function stopX(i) { return TL + i * (TR - TL) / (STOPS.length - 1); }
// Keep the part of a polygon where a*x1 + b*x2 + c >= 0.
function clip(poly, a, b, c) {
  var out = [], i;
  for (i = 0; i < poly.length; i++) {
    var P = poly[i], Q = poly[(i + 1) % poly.length];
    var fp = a * P[0] + b * P[1] + c, fq = a * Q[0] + b * Q[1] + c;
    if (fp >= 0) out.push(P);
    if ((fp >= 0) !== (fq >= 0)) {
      var t = fp / (fp - fq);
      out.push([P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])]);
    }
  }
  return out;
}
// The region of class k: where z_k is at least every other logit.
function region(W, k) {
  var poly = [[0, 0], [6, 0], [6, 11], [0, 11]], j;
  for (j = 0; j < 3; j++) {
    if (j === k) continue;
    poly = clip(poly, W[1][k] - W[1][j], W[2][k] - W[2][j], W[0][k] - W[0][j]);
  }
  return poly;
}
function shape(k, x, y, wrong) {
  ctx.beginPath();
  if (k === 0) { ctx.moveTo(x, y - 8); ctx.lineTo(x + 8, y + 6); ctx.lineTo(x - 8, y + 6); ctx.closePath(); }
  else if (k === 1) { ctx.rect(x - 6, y - 6, 12, 12); }
  else { ctx.moveTo(x, y - 8); ctx.lineTo(x + 8, y); ctx.lineTo(x, y + 8); ctx.lineTo(x - 8, y); ctx.closePath(); }
  if (wrong) { ctx.strokeStyle = WRONG; ctx.lineWidth = 2; ctx.stroke(); }
  else { ctx.fillStyle = COL[k]; ctx.fill(); }
}
function f3(v) { return v.toFixed(3); }
// A probability above 0.999 is shown as "> 0.999", so it never reads as a certain 1.000.
function fp(v) { return v > 0.999 ? '> 0.999' : v.toFixed(3); }
function draw() {
  var W = SNAP[stop], i, k;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  // How many training points the model gets right.
  var right = 0;
  for (i = 0; i < 4; i++) if (argmax(logits(W, X[i])) === Y[i]) right++;
  ctx.font = '14px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('epoch ' + STOPS[stop] + '   loss ' + f3(loss(W)), 16, 22);
  ctx.fillStyle = right === 4 ? TEXT : DIM;
  ctx.fillText('training points right: ' + right + ' of 4', 16, 42);
  // The three regions, each with its edge.
  ctx.save();
  ctx.beginPath(); ctx.rect(PL, PT, PR - PL, PB - PT); ctx.clip();
  for (k = 0; k < 3; k++) {
    var poly = region(W, k);
    if (poly.length < 3) continue;
    ctx.beginPath();
    ctx.moveTo(SX(poly[0][0]), SY(poly[0][1]));
    for (i = 1; i < poly.length; i++) ctx.lineTo(SX(poly[i][0]), SY(poly[i][1]));
    ctx.closePath();
    ctx.fillStyle = FILL[k]; ctx.fill();
    ctx.strokeStyle = TEXT; ctx.lineWidth = 1.5; ctx.stroke();
  }
  // The class number in each region, at the average of its corners.
  ctx.font = 'bold 16px monospace';
  ctx.textAlign = 'center';
  for (k = 0; k < 3; k++) {
    var rp = region(W, k), cx = 0, cy = 0;
    if (rp.length < 3) continue;
    for (i = 0; i < rp.length; i++) { cx += rp[i][0]; cy += rp[i][1]; }
    // Kept a little inside the plot, so a thin region's number is not cut off.
    cx = Math.max(0.3, Math.min(5.7, cx / rp.length));
    cy = Math.max(0.8, Math.min(10.4, cy / rp.length));
    ctx.fillStyle = COL[k];
    ctx.fillText(String(k + 1), SX(cx), SY(cy) + 6);
  }
  ctx.restore();
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  ctx.strokeRect(PL + 0.5, PT + 0.5, PR - PL - 1, PB - PT - 1);
  // Axis numbers.
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  for (i = 0; i <= 6; i += 2) ctx.fillText(String(i), SX(i), PB + 16);
  ctx.textAlign = 'right';
  for (i = 0; i <= 10; i += 5) ctx.fillText(String(i), PL - 6, SY(i) + 4);
  // The axis names, inside the plot: x1 across, x2 up.
  ctx.fillStyle = TEXT;
  ctx.fillText('x1', PR - 6, PB - 6);
  ctx.textAlign = 'left';
  ctx.fillText('x2', PL + 6, PT + 16);
  // The training points: filled when right, a red outline when wrong.
  for (i = 0; i < 4; i++) {
    var ok = argmax(logits(W, X[i])) === Y[i];
    shape(Y[i], SX(X[i][1]), SY(X[i][2]), !ok);
  }
  // The new point and what the model says about it.
  var p = softmax(logits(W, [1, newPt[0], newPt[1]])), c = argmax(p);
  ctx.strokeStyle = TEXT; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(SX(newPt[0]), SY(newPt[1]), 7, 0, Math.PI * 2); ctx.stroke();
  ctx.font = '14px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText('new (' + newPt[0] + ', ' + newPt[1] + '): class ' + (c + 1), 16, PB + 40);
  ctx.fillStyle = DIM;
  ctx.fillText('p(1,2,3): ' + fp(p[0]) + ', ' + fp(p[1]) + ', ' + fp(p[2]), 16, PB + 60);
  // The epoch slider: five stops.
  ctx.fillStyle = TEXT;
  ctx.fillText('epochs', 16, TY - 18);
  ctx.strokeStyle = OFF; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TY); ctx.lineTo(TR, TY); ctx.stroke();
  ctx.font = '12px monospace';
  ctx.textAlign = 'center';
  for (i = 0; i < STOPS.length; i++) {
    ctx.fillStyle = i === stop ? TEXT : DIM;
    ctx.fillText(String(STOPS[i]), stopX(i), TY + 26);
    ctx.beginPath(); ctx.arc(stopX(i), TY, i === stop ? 9 : 3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.textAlign = 'left';
  ctx.fillStyle = DIM;
  ctx.fillText('tap the plot or drag the new point', 16, TY + 50);
}
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.changedTouches ? e.changedTouches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
function setStop(pos) {
  var best = 0, i;
  for (i = 1; i < STOPS.length; i++) if (Math.abs(pos.x - stopX(i)) < Math.abs(pos.x - stopX(best))) best = i;
  stop = best;
}
function setNew(pos) {
  var a = Math.round((pos.x - PL) / UX * 2) / 2, b = Math.round((PB - pos.y) / UY * 2) / 2;
  newPt = [Math.max(0, Math.min(6, a)), Math.max(0, Math.min(11, b))];
}
function inPlot(pos) { return pos.x >= PL && pos.x <= PR && pos.y >= PT && pos.y <= PB; }
// mode: 'slider' or 'handle' while dragging; 'tap' for a press on the plot
// that moves the new point only if it ends where it began.
var mode = null, start = null, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  mode = null; start = null;               // a new press always starts clean
  var pos = getPos(e);
  if (Math.abs(pos.y - TY) < 26 && pos.x > TL - 24 && pos.x < TR + 24) {
    e.preventDefault(); mode = 'slider'; setStop(pos); draw();
  } else if (Math.hypot(pos.x - SX(newPt[0]), pos.y - SY(newPt[1])) < 24) {
    e.preventDefault(); mode = 'handle';
  } else if (inPlot(pos)) {
    mode = 'tap'; start = pos;             // the page may still scroll
  }
}
function move(e) {
  if (!e.touches && Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (mode === 'slider') { e.preventDefault(); setStop(pos); draw(); }
  else if (mode === 'handle') { e.preventDefault(); setNew(pos); draw(); }
  else if (mode === 'tap' && Math.hypot(pos.x - start.x, pos.y - start.y) > 10) mode = null;
}
function release(e) {
  if (!e.changedTouches && Date.now() - lastTouch < 800) return;
  if (mode === 'tap') {
    var pos = getPos(e);
    if (inPlot(pos) && Math.hypot(pos.x - start.x, pos.y - start.y) <= 10) { setNew(pos); draw(); }
  }
  mode = null; start = null;
}
function cancel() { mode = null; start = null; }
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
addListener(canvas, 'touchcancel', cancel);
draw();
```

The new point lands in class 1 at every one of the five stops, though the regions turn a long way between them: after 1 epoch class 1 holds the right side of the plane, and after 500 it holds everything above a rising line. By epoch 500 the model has found a pattern that fits all four points: the two class 1 points have $x_2$ larger than $x_1$, the other two have $x_2$ smaller. The point $(5, 10)$ has $x_2$ far larger than $x_1$, so the model calls it class 1, with a probability above 0.9999.

That probability says how far the point lies from a boundary, scaled by the size of the weights, which keep growing as training goes on. It is not evidence that the answer is right. Four points cannot show whether $(5, 10)$ really is class 1: many other sets of lines would also split the four correctly and call $(5, 10)$ something else. The loss on the training points also says nothing here, since it keeps falling the longer training runs. Only labelled points that the model never trained on can measure how well it generalises, and the more training data there is, the less the answer depends on guesses like this one.

## Underfitting and overfitting

```figure
fits
The same training points, three models. The straight line is too simple and gets 6 points wrong. The arch follows the pattern and misses only the stray triangle. The wiggly curve bends around that triangle to get every point right.
```

Generalising can fail in two opposite ways, both met with regression in [Fitting too little and too much: bias, variance and overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/). Correct points are filled, and a wrongly classified point is an outline.

- Underfitting is a model too simple to capture the pattern, or one trained too little. In the top panel no straight line can follow an arch, so the model is wrong on many training points and will be wrong on new points in the same way.
- Overfitting is a model that follows its training rows so closely that it fits their noise as well as their pattern. In the bottom panel the stray triangle is most likely noise, a point mislabelled or measured badly. The curve dips to wrap around it, and every new square that falls inside that dip will be called a triangle.

A child made to memorise every page of one textbook can recite every answer in it, then does badly on a question paper that is worded a little differently: that child has overfitted. A child taught too little cannot answer the paper at all: that child has underfitted. The aim is the child in between, who has learned the principles and can apply them to questions not seen before. Finding that balance is one of the central problems of machine learning.

The cause of overfitting is the model, or the training, and not a large amount of data. A model overfits when it is too flexible for the data it has, or when it is trained for too long on the same rows. More training examples usually reduce overfitting, because a flexible model then has many more points to agree with and less room to bend around a few. Too little data makes overfitting easier. Underfitting comes from a model that is too simple, and more data does not cure it; a model that can bend more does.

The usual sign of overfitting is a high accuracy on the training set and a much lower one on the test set, and the remedies are in [Fitting too little and too much: bias, variance and overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/), with a boundary bent round stray samples in [Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/#fig-overfit).

## Regularization, named

Regularization is any change to training that keeps a model from fitting its training rows too closely. The best known kind adds a penalty for large weights to the loss, so that training prefers smaller weights and a smoother model ([Regularization, and ridge regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/)). Neural networks use it too, later in this subject. The methods used most often with networks are these:

| Method | What it does |
| --- | --- |
| weight decay | adds the ridge penalty on the weights to the loss |
| early stopping | stops training when the loss on held-back rows starts to rise ([Scoring a regression network, and making training work](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/06-scoring-the-model-and-practical-tips/)) |
| dropout | switches off a random set of nodes at each training step, so no node can rely on a few others; at inference every node is used |

Batch normalization is often named alongside these. It rescales the values inside a network, for each mini-batch, so that each layer receives inputs with a steady mean and spread. Its main purpose is to make training faster and more stable; it also has a mild regularizing effect as a side effect.

## Learning from known points

```figure
points
Two known points fix the line through them. The line then gives y for any new x: at x = 5 it gives 11.
```

The simplest case of learning from known points is a straight line, $y = wx + b$, with two unknowns, the slope $w$ and the intercept $b$. Two known points are enough to fix both. Through $(1, 3)$ and $(3, 7)$ the slope is $w = (7 - 3) / (3 - 1) = 2$, and then $3 = 2 \cdot 1 + b$ gives $b = 1$. The line $y = 2x + 1$ now answers for any new $x$: at $x = 5$ it gives $y = 11$, a point that was never given.

The same works with two features. If the rule has the form $y = w_1x_1 + w_2x_2$, the known rows $(x_1, x_2, y) = (1, 1, 4)$ and $(2, -1, -1)$ give two equations, $w_1 + w_2 = 4$ and $2w_1 - w_2 = -1$. Adding them gives $3w_1 = 3$, so $w_1 = 1$ and $w_2 = 3$, and the rule is $y = x_1 + 3x_2$. Solving such a system, by drawing the lines or by elimination, is covered in [Systems of linear equations: none, one or infinitely many solutions](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/).

Training does the same job at a larger scale. What it takes from the training rows is the weights, and the weights are the model. There are many rows and many weights, and real rows carry noise, so usually no set of weights fits every row exactly. Gradient descent therefore looks for the weights with the smallest loss over all the training rows, and the test rows then show how well those weights predict points that were never given.

## What to remember

- Inference is the forward pass on a new input with the trained weights: $z = W^T x_{\text{new}}$, then softmax, then argmax. There is no label, loss or update.
- The probability of the predicted class is the confidence score. For $z = (1.2, 2.5, 0.8)$ the model says class 2 with 0.687.
- A model generalises when it is right on inputs it never trained on. The score on held-back test rows measures that; the training loss does not.
- The decision regions of a linear multi-class model are bordered by straight lines, where two logits are equal.
- Underfitting is a model too simple, or trained too little: wrong on training and new rows alike. Overfitting is a model too flexible, or trained too long, that fits the noise in its training rows: high training accuracy, much lower test accuracy. More data usually reduces overfitting.
- Regularization curbs overfitting: weight decay, early stopping and dropout are the usual kinds for networks.

## Test yourself

1. A trained three-class model gives the logits $z = (0.5, -1.0, 2.0)$ for a new input. Work out $\hat{y}$, the predicted class and its confidence score.
2. Three models report their accuracy on the training set and on the test set: A gets 99% and 70%, B gets 62% and 60%, C gets 91% and 89%. Say which is overfitted, which is underfitted and which generalises, and name one change that could help each of the first two.
3. After 500 epochs the model of the four points calls $(5, 10)$ class 1 with a probability above 0.9999. Explain why that number is not good evidence that $(5, 10)$ is class 1, and what would be.
4. In the binary model of week 4, what are the steps of inference, and how is the class chosen from the probability ([The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/))?
5. A line passes through $(1, 4)$ and $(3, 2)$. Find its slope and intercept, and use it to predict $y$ at $x = 6$.

> **Answers.**
>
> 1. $e^{0.5} \approx 1.65$, $e^{-1.0} \approx 0.37$ and $e^{2.0} \approx 7.39$, which add to 9.41. So $\hat{y} \approx (0.175, 0.039, 0.786)$. The predicted class is 3, with a confidence score of 0.786.
> 2. A is overfitted: a high training accuracy and a much lower test accuracy. More training data, a simpler model or regularization could help. B is underfitted: both accuracies are low and close, so it needs a more flexible model, or more training (more data will not fix it). C generalises: both accuracies are high and close.
> 3. The probability measures how far $(5, 10)$ lies from the nearest boundary, scaled by the size of the weights, and it grows the longer training runs because the weights keep growing. Four points leave many sets of boundaries that fit them all, and some of those would call $(5, 10)$ another class. Good evidence would be labelled points like $(5, 10)$ that the model never trained on, and how often it gets those right.
> 4. One logit $z = w^T x$ (a weighted sum plus the bias), then the sigmoid turns it into the probability $\hat{y}$ of class 1, then a threshold at 0.5 gives class 1 if $\hat{y} \geq 0.5$ and class 0 otherwise. With two classes, softmax and argmax give the same answer.
> 5. The slope is $(2 - 4) / (3 - 1) = -1$, and $4 = -1 \cdot 1 + b$ gives $b = 5$, so $y = -x + 5$. At $x = 6$ it predicts $y = -1$.

## Figures

```html figure=steps
<svg viewBox="0 0 300 182" role="img" aria-label="Inference as a chain of four boxes, top to bottom, joined by arrows. A new input x, a 1 followed by its features. Step 1, logits z equals W transpose x: one score per class. Step 2, softmax: K probabilities that add to 1. Step 3, argmax, highlighted: the class with the largest probability.">
  <defs><marker id="steps-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" id="steps-b0" x="8.5" y="8.5" width="116" height="28" rx="4"/>
  <text class="fig-text" x="18" y="26">new input x</text>
  <text class="fig-note" x="134" y="26">1, then d features</text>
  <path class="fig-line" d="M66.5 36.5 V54.5" marker-end="url(#steps-arrow)" data-to="steps-b1"/>
  <rect class="fig-box" id="steps-b1" x="8.5" y="54.5" width="116" height="28" rx="4"/>
  <text class="fig-text" x="18" y="72">1. z = W<tspan dy="-4">T</tspan><tspan dy="4">x</tspan></text>
  <text class="fig-note" x="134" y="72">one logit per class</text>
  <path class="fig-line" d="M66.5 82.5 V100.5" marker-end="url(#steps-arrow)" data-to="steps-b2"/>
  <rect class="fig-box" id="steps-b2" x="8.5" y="100.5" width="116" height="28" rx="4"/>
  <text class="fig-text" x="18" y="118">2. softmax</text>
  <text class="fig-note" x="134" y="118">probabilities, sum 1</text>
  <path class="fig-line" d="M66.5 128.5 V146.5" marker-end="url(#steps-arrow)" data-to="steps-b3"/>
  <rect class="fig-box fig-focus" id="steps-b3" x="8.5" y="146.5" width="116" height="28" rx="4"/>
  <text class="fig-text" x="18" y="164">3. argmax</text>
  <text class="fig-note" x="134" y="164">the most likely class</text>
</svg>
```

```html figure=worked
<svg viewBox="0 0 300 214" role="img" aria-label="The worked inference as a table and bars. Logits for classes 1, 2 and 3: 1.2, 2.5 and 0.8. Their exponentials: 3.32, 12.18 and 2.23, which add to 17.73. Dividing each by 17.73 gives the probabilities 0.187, 0.687 and 0.126, drawn as bars. The class 2 bar, highlighted, is the tallest, so argmax picks class 2.">
  <style>.worked-bar { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .worked-top { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="130" y="16" text-anchor="middle">class 1</text>
  <text class="fig-text" x="190" y="16" text-anchor="middle">class 2</text>
  <text class="fig-note" x="250" y="16" text-anchor="middle">class 3</text>
  <text class="fig-note" x="8" y="42">logit z</text>
  <text class="fig-note" x="8" y="66">exp(z)</text>
  <text class="fig-text" x="130" y="42" text-anchor="middle">1.2</text>
  <text class="fig-text" x="130" y="66" text-anchor="middle">3.32</text>
  <text class="fig-text" x="190" y="42" text-anchor="middle">2.5</text>
  <text class="fig-text" x="190" y="66" text-anchor="middle">12.18</text>
  <text class="fig-text" x="250" y="42" text-anchor="middle">0.8</text>
  <text class="fig-text" x="250" y="66" text-anchor="middle">2.23</text>
  <text class="fig-note" x="8" y="90">sum</text>
  <text class="fig-note" x="190" y="90" text-anchor="middle">3.32 + 12.18 + 2.23 = 17.73</text>
  <text class="fig-note" x="8" y="150">softmax ŷ</text>
  <rect class="worked-bar" x="115.5" y="168.8" width="30" height="17.2" data-value="0.187" data-dim="h"/>
  <text class="fig-text" x="130" y="161.3" text-anchor="middle">0.187</text>
  <rect class="worked-top" x="175.5" y="118.8" width="30" height="67.2" data-value="0.687" data-dim="h"/>
  <text class="fig-text" x="190" y="111.3" text-anchor="middle">0.687</text>
  <rect class="worked-bar" x="235.5" y="174.9" width="30" height="11.1" data-value="0.126" data-dim="h"/>
  <text class="fig-text" x="250" y="167.4" text-anchor="middle">0.126</text>
  <path class="fig-line" d="M108 186.5 H272"/>
  <text class="fig-text" x="190" y="206" text-anchor="middle">argmax</text>
</svg>
```

```html figure=regions
<svg viewBox="0 0 300 262" role="img" aria-label="The plane of x1 from 0 to 6 and x2 from 0 to 11, split into three regions by the trained model after 500 epochs. Class 1, highlighted, takes everything above a line that rises to the right, about where x2 is larger than x1. Class 2 is a thin strip along the bottom. Class 3 is a wedge between them on the right. The four training points sit in their own regions: two triangles of class 1, the square of class 2 and the diamond of class 3. The new point (5, 10), a hollow dot near the top, falls in the class 1 region.">
  <style>.regions-c1 { fill: var(--accent); fill-opacity: 0.14; } .regions-c2 { fill: var(--muted); fill-opacity: 0.28; } .regions-c3 { fill: var(--muted); fill-opacity: 0.1; } .regions-edge { fill: none; stroke: var(--fg); stroke-width: 1.5; } .regions-mark { fill: var(--fg); } .regions-new { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="regions-c1" d="M276 78 L276 12 L36 12 L36 213.5 L106.7 192.7 Z"/>
  <path class="regions-c2" d="M36 221 L276 221 L276 200.8 L106.7 192.7 L36 213.5 Z"/>
  <path class="regions-c3" d="M276 200.8 L276 78 L106.7 192.7 Z"/>
  <rect class="fig-line" x="36.5" y="12.5" width="240" height="209"/>
  <path class="regions-edge" d="M106.7 192.7 L36 213.5"/>
  <path class="regions-edge" d="M106.7 192.7 L276 200.8"/>
  <path class="regions-edge" d="M106.7 192.7 L276 78"/>
  <text class="fig-note" x="36" y="237" text-anchor="middle">0</text>
  <text class="fig-note" x="116" y="237" text-anchor="middle">2</text>
  <text class="fig-note" x="196" y="237" text-anchor="middle">4</text>
  <text class="fig-note" x="276" y="237" text-anchor="middle">6</text>
  <text class="fig-note" x="30" y="225" text-anchor="end">0</text>
  <text class="fig-note" x="30" y="130" text-anchor="end">5</text>
  <text class="fig-note" x="30" y="35" text-anchor="end">10</text>
  <text class="fig-note" x="156" y="255" text-anchor="middle">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="8" y="78.5">x<tspan dy="3">2</tspan></text>
  <text class="fig-text" x="60" y="88">class 1</text>
  <text class="fig-text" x="208" y="162.1">class 3</text>
  <text class="fig-text" x="208" y="216.8">class 2</text>
  <path class="regions-mark" d="M76 177 L82 187 L70 187 Z"/>
  <path class="regions-mark" d="M116 158 L122 168 L110 168 Z"/>
  <rect class="regions-mark" x="111.5" y="197.5" width="9" height="9"/>
  <path class="regions-mark" d="M156 177 L162 183 L156 189 L150 183 Z"/>
  <circle class="regions-new" cx="236" cy="31" r="5"/>
  <text class="fig-text" x="226" y="35" text-anchor="end">new (5, 10)</text>
</svg>
```

```html figure=fits
<svg viewBox="0 0 300 330" role="img" aria-label="Three panels of the same sixteen points, squares under an arch and triangles above it, with one triangle sitting among the squares. Too simple: a straight line, which gets 6 training points wrong; the model underfits. About right: a smooth arch, which gets only the stray triangle wrong; it generalises. Too wiggly: a curve that dips sharply to wrap around the stray triangle and gets no training point wrong; the model overfits.">
  <style>.fits-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; } .fits-mark { fill: var(--muted); } .fits-wrong { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <rect class="fig-box" x="8.5" y="8.5" width="130" height="91"/>
  <path class="fits-cut" d="M9 60 L10.1 60 L11.2 60 L12.2 60 L13.3 60 L14.4 60 L15.5 60 L16.6 60 L17.7 60 L18.8 60 L19.8 60 L20.9 60 L22 60 L23.1 60 L24.2 60 L25.2 60 L26.3 60 L27.4 60 L28.5 60 L29.6 60 L30.7 60 L31.8 60 L32.8 60 L33.9 60 L35 60 L36.1 60 L37.2 60 L38.2 60 L39.3 60 L40.4 60 L41.5 60 L42.6 60 L43.7 60 L44.8 60 L45.8 60 L46.9 60 L48 60 L49.1 60 L50.2 60 L51.2 60 L52.3 60 L53.4 60 L54.5 60 L55.6 60 L56.7 60 L57.8 60 L58.8 60 L59.9 60 L61 60 L62.1 60 L63.2 60 L64.2 60 L65.3 60 L66.4 60 L67.5 60 L68.6 60 L69.7 60 L70.8 60 L71.8 60 L72.9 60 L74 60 L75.1 60 L76.2 60 L77.2 60 L78.3 60 L79.4 60 L80.5 60 L81.6 60 L82.7 60 L83.8 60 L84.8 60 L85.9 60 L87 60 L88.1 60 L89.2 60 L90.2 60 L91.3 60 L92.4 60 L93.5 60 L94.6 60 L95.7 60 L96.8 60 L97.8 60 L98.9 60 L100 60 L101.1 60 L102.2 60 L103.2 60 L104.3 60 L105.4 60 L106.5 60 L107.6 60 L108.7 60 L109.8 60 L110.8 60 L111.9 60 L113 60 L114.1 60 L115.2 60 L116.2 60 L117.3 60 L118.4 60 L119.5 60 L120.6 60 L121.7 60 L122.8 60 L123.8 60 L124.9 60 L126 60 L127.1 60 L128.2 60 L129.2 60 L130.3 60 L131.4 60 L132.5 60 L133.6 60 L134.7 60 L135.8 60 L136.8 60 L137.9 60 L139 60"/>
  <rect class="fits-mark" x="49.7" y="69.5" width="7" height="7"/>
  <rect class="fits-wrong" x="70.5" y="47.4" width="7" height="7"/>
  <rect class="fits-mark" x="91.3" y="69.5" width="7" height="7"/>
  <rect class="fits-mark" x="65.3" y="83.8" width="7" height="7"/>
  <rect class="fits-wrong" x="54.9" y="51.3" width="7" height="7"/>
  <rect class="fits-wrong" x="87.4" y="48.7" width="7" height="7"/>
  <rect class="fits-mark" x="101.7" y="82.5" width="7" height="7"/>
  <rect class="fits-mark" x="36.7" y="83.8" width="7" height="7"/>
  <path class="fits-wrong" d="M18.1 58.1 L22.6 66.1 L13.6 66.1 Z"/>
  <path class="fits-mark" d="M29.8 29.5 L34.3 37.5 L25.3 37.5 Z"/>
  <path class="fits-mark" d="M50.6 17.8 L55.1 25.8 L46.1 25.8 Z"/>
  <path class="fits-mark" d="M74 11.3 L78.5 19.3 L69.5 19.3 Z"/>
  <path class="fits-mark" d="M100 16.5 L104.5 24.5 L95.5 24.5 Z"/>
  <path class="fits-mark" d="M120.8 34.7 L125.3 42.7 L116.3 42.7 Z"/>
  <path class="fits-wrong" d="M129.9 59.4 L134.4 67.4 L125.4 67.4 Z"/>
  <path class="fits-wrong" d="M81.8 63.3 L86.3 71.3 L77.3 71.3 Z"/>
  <text class="fig-text" x="154" y="40">too simple</text>
  <text class="fig-note" x="154" y="58">underfits</text>
  <text class="fig-note" x="154" y="76">training: 6 wrong</text>
  <rect class="fig-box" x="8.5" y="119.5" width="130" height="91"/>
  <path class="fits-cut" d="M9 194.4 L10.1 192.7 L11.2 191 L12.2 189.3 L13.3 187.7 L14.4 186.1 L15.5 184.5 L16.6 183 L17.7 181.5 L18.8 180 L19.8 178.5 L20.9 177.1 L22 175.7 L23.1 174.3 L24.2 173 L25.2 171.7 L26.3 170.4 L27.4 169.1 L28.5 167.9 L29.6 166.7 L30.7 165.5 L31.8 164.4 L32.8 163.3 L33.9 162.2 L35 161.1 L36.1 160.1 L37.2 159.1 L38.2 158.1 L39.3 157.2 L40.4 156.3 L41.5 155.4 L42.6 154.5 L43.7 153.7 L44.8 152.9 L45.8 152.2 L46.9 151.4 L48 150.7 L49.1 150 L50.2 149.4 L51.2 148.8 L52.3 148.2 L53.4 147.6 L54.5 147.1 L55.6 146.6 L56.7 146.1 L57.8 145.7 L58.8 145.2 L59.9 144.8 L61 144.5 L62.1 144.1 L63.2 143.8 L64.2 143.6 L65.3 143.3 L66.4 143.1 L67.5 142.9 L68.6 142.8 L69.7 142.6 L70.8 142.5 L71.8 142.5 L72.9 142.4 L74 142.4 L75.1 142.4 L76.2 142.5 L77.2 142.5 L78.3 142.6 L79.4 142.8 L80.5 142.9 L81.6 143.1 L82.7 143.3 L83.8 143.6 L84.8 143.8 L85.9 144.1 L87 144.5 L88.1 144.8 L89.2 145.2 L90.2 145.7 L91.3 146.1 L92.4 146.6 L93.5 147.1 L94.6 147.6 L95.7 148.2 L96.8 148.8 L97.8 149.4 L98.9 150 L100 150.7 L101.1 151.4 L102.2 152.2 L103.2 152.9 L104.3 153.7 L105.4 154.5 L106.5 155.4 L107.6 156.3 L108.7 157.2 L109.8 158.1 L110.8 159.1 L111.9 160.1 L113 161.1 L114.1 162.2 L115.2 163.3 L116.2 164.4 L117.3 165.5 L118.4 166.7 L119.5 167.9 L120.6 169.1 L121.7 170.4 L122.8 171.7 L123.8 173 L124.9 174.3 L126 175.7 L127.1 177.1 L128.2 178.5 L129.2 180 L130.3 181.5 L131.4 183 L132.5 184.5 L133.6 186.1 L134.7 187.7 L135.8 189.3 L136.8 191 L137.9 192.7 L139 194.4"/>
  <rect class="fits-mark" x="49.7" y="180.5" width="7" height="7"/>
  <rect class="fits-mark" x="70.5" y="158.4" width="7" height="7"/>
  <rect class="fits-mark" x="91.3" y="180.5" width="7" height="7"/>
  <rect class="fits-mark" x="65.3" y="194.8" width="7" height="7"/>
  <rect class="fits-mark" x="54.9" y="162.3" width="7" height="7"/>
  <rect class="fits-mark" x="87.4" y="159.7" width="7" height="7"/>
  <rect class="fits-mark" x="101.7" y="193.5" width="7" height="7"/>
  <rect class="fits-mark" x="36.7" y="194.8" width="7" height="7"/>
  <path class="fits-mark" d="M18.1 169.1 L22.6 177.1 L13.6 177.1 Z"/>
  <path class="fits-mark" d="M29.8 140.5 L34.3 148.5 L25.3 148.5 Z"/>
  <path class="fits-mark" d="M50.6 128.8 L55.1 136.8 L46.1 136.8 Z"/>
  <path class="fits-mark" d="M74 122.3 L78.5 130.3 L69.5 130.3 Z"/>
  <path class="fits-mark" d="M100 127.5 L104.5 135.5 L95.5 135.5 Z"/>
  <path class="fits-mark" d="M120.8 145.7 L125.3 153.7 L116.3 153.7 Z"/>
  <path class="fits-mark" d="M129.9 170.4 L134.4 178.4 L125.4 178.4 Z"/>
  <path class="fits-wrong" d="M81.8 174.3 L86.3 182.3 L77.3 182.3 Z"/>
  <text class="fig-text" x="154" y="151">about right</text>
  <text class="fig-note" x="154" y="169">generalises</text>
  <text class="fig-note" x="154" y="187">training: 1 wrong</text>
  <rect class="fig-box" x="8.5" y="230.5" width="130" height="91"/>
  <path class="fits-cut" d="M9 305.4 L10.1 302.8 L11.2 300.4 L12.2 298 L13.3 295.7 L14.4 293.6 L15.5 291.8 L16.6 290.1 L17.7 288.6 L18.8 287.3 L19.8 286.3 L20.9 285.4 L22 284.7 L23.1 284.1 L24.2 283.5 L25.2 283.1 L26.3 282.6 L27.4 282.1 L28.5 281.6 L29.6 280.9 L30.7 280.1 L31.8 279.2 L32.8 278.2 L33.9 276.9 L35 275.6 L36.1 274.1 L37.2 272.5 L38.2 270.8 L39.3 269 L40.4 267.3 L41.5 265.6 L42.6 263.9 L43.7 262.4 L44.8 261 L45.8 259.7 L46.9 258.7 L48 257.8 L49.1 257.2 L50.2 256.8 L51.2 256.5 L52.3 256.5 L53.4 256.6 L54.5 256.8 L55.6 257.2 L56.7 257.5 L57.8 257.9 L58.8 258.2 L59.9 258.5 L61 258.7 L62.1 258.8 L63.2 258.7 L64.2 258.5 L65.3 258.1 L66.4 257.6 L67.5 256.9 L68.6 256.1 L69.7 255.3 L70.8 254.4 L71.8 253.5 L72.9 252.8 L74 252.6 L75.1 253.5 L76.2 256.3 L77.2 262.1 L78.3 271.1 L79.4 282.1 L80.5 292 L81.6 297.1 L82.7 295.6 L83.8 288.3 L84.8 278.4 L85.9 269.3 L87 263 L88.1 259.8 L89.2 258.8 L90.2 259.1 L91.3 259.9 L92.4 260.8 L93.5 261.7 L94.6 262.5 L95.7 263.1 L96.8 263.5 L97.8 263.8 L98.9 264 L100 264.1 L101.1 264.1 L102.2 264 L103.2 263.9 L104.3 263.9 L105.4 263.9 L106.5 264 L107.6 264.3 L108.7 264.7 L109.8 265.4 L110.8 266.2 L111.9 267.2 L113 268.5 L114.1 269.9 L115.2 271.6 L116.2 273.4 L117.3 275.3 L118.4 277.3 L119.5 279.3 L120.6 281.4 L121.7 283.4 L122.8 285.3 L123.8 287.2 L124.9 288.9 L126 290.5 L127.1 292 L128.2 293.3 L129.2 294.4 L130.3 295.4 L131.4 296.3 L132.5 297.2 L133.6 297.9 L134.7 298.7 L135.8 299.5 L136.8 300.4 L137.9 301.3 L139 302.4"/>
  <rect class="fits-mark" x="49.7" y="291.5" width="7" height="7"/>
  <rect class="fits-mark" x="70.5" y="269.4" width="7" height="7"/>
  <rect class="fits-mark" x="91.3" y="291.5" width="7" height="7"/>
  <rect class="fits-mark" x="65.3" y="305.8" width="7" height="7"/>
  <rect class="fits-mark" x="54.9" y="273.3" width="7" height="7"/>
  <rect class="fits-mark" x="87.4" y="270.7" width="7" height="7"/>
  <rect class="fits-mark" x="101.7" y="304.5" width="7" height="7"/>
  <rect class="fits-mark" x="36.7" y="305.8" width="7" height="7"/>
  <path class="fits-mark" d="M18.1 280.1 L22.6 288.1 L13.6 288.1 Z"/>
  <path class="fits-mark" d="M29.8 251.5 L34.3 259.5 L25.3 259.5 Z"/>
  <path class="fits-mark" d="M50.6 239.8 L55.1 247.8 L46.1 247.8 Z"/>
  <path class="fits-mark" d="M74 233.3 L78.5 241.3 L69.5 241.3 Z"/>
  <path class="fits-mark" d="M100 238.5 L104.5 246.5 L95.5 246.5 Z"/>
  <path class="fits-mark" d="M120.8 256.7 L125.3 264.7 L116.3 264.7 Z"/>
  <path class="fits-mark" d="M129.9 281.4 L134.4 289.4 L125.4 289.4 Z"/>
  <path class="fits-mark" d="M81.8 285.3 L86.3 293.3 L77.3 293.3 Z"/>
  <text class="fig-text" x="154" y="262">too wiggly</text>
  <text class="fig-note" x="154" y="280">overfits</text>
  <text class="fig-note" x="154" y="298">training: 0 wrong</text>
</svg>
```

```html figure=points
<svg viewBox="0 0 300 214" role="img" aria-label="Axes x from 0 to 6 and y from 0 to 14. Two known points, (1, 3) and (3, 7), are filled dots. The straight line y = 2x + 1 runs through both. A new point, a hollow dot, sits on the line at x = 5, and thin guide lines read off y = 11.">
  <style>.points-line { fill: none; stroke: var(--fg); stroke-width: 1.5; } .points-guide { fill: none; stroke: var(--muted); stroke-opacity: 0.6; } .points-dot { fill: var(--fg); } .points-new { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M40.5 12 V180.5 H286"/>
  <text class="fig-note" x="40" y="196" text-anchor="middle">0</text>
  <text class="fig-note" x="80" y="196" text-anchor="middle">1</text>
  <text class="fig-note" x="120" y="196" text-anchor="middle">2</text>
  <text class="fig-note" x="160" y="196" text-anchor="middle">3</text>
  <text class="fig-note" x="200" y="196" text-anchor="middle">4</text>
  <text class="fig-note" x="240" y="196" text-anchor="middle">5</text>
  <text class="fig-note" x="280" y="196" text-anchor="middle">6</text>
  <text class="fig-note" x="34" y="184" text-anchor="end">0</text>
  <text class="fig-note" x="34" y="124" text-anchor="end">5</text>
  <text class="fig-note" x="34" y="64" text-anchor="end">10</text>
  <text class="fig-note" x="290" y="184">x</text>
  <text class="fig-note" x="34" y="14" text-anchor="end">y</text>
  <path class="points-guide" d="M240 180 V53 M235 48 H40"/>
  <path class="points-line" d="M40 168 L280 24"/>
  <circle class="points-dot" cx="80" cy="144" r="4"/>
  <circle class="points-dot" cx="160" cy="96" r="4"/>
  <circle class="points-new" cx="240" cy="48" r="4.5"/>
  <text class="fig-note" x="90" y="160">(1, 3)</text>
  <text class="fig-note" x="170" y="112">(3, 7)</text>
  <text class="fig-text" x="176" y="66" text-anchor="end">y = 2x + 1</text>
  <text class="fig-text" x="230" y="40" text-anchor="end">x = 5 gives 11</text>
</svg>
```
