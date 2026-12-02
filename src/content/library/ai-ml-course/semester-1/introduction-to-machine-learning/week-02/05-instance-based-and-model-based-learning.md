---
title: "[Draft] Instance-based and model-based learning"
date: 2026-10-31
description: "Some learning methods keep the training samples and label a new one from its nearest neighbours; others learn a model ahead of time, such as a line between the classes, and keep only its numbers. A model that follows its training data too closely gives worse answers on new data."
---

Machine learning methods can be sorted by what they do with their training data. An instance-based method keeps the training samples as they are and does nothing more until a new sample needs an answer. Then it finds the stored samples most like the new one and takes the answer from them. A model-based method uses the training samples ahead of time to build a model, and answers every new sample from the model alone. The two kinds do their work at different times, and they keep different things once training is done.

This is a third way of sorting methods, separate from the two met earlier: by whether the data carries answers ([Three kinds of learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/)), and by how new data reaches the model over time ([Batch, mini-batch and online learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/)). Any method can be described on all three.

The words from [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) are used throughout: the model is the program that training produces, and the learning algorithm is the procedure that training runs. The examples are classification problems, in which the answer is one of a few classes, here triangle or square. [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) introduces classification.

## Instance-based learning: keep the samples

**Instance-based learning** keeps the training samples and does no other work until a new sample needs an answer. An instance is another word for a sample: one row of the data. When a new sample arrives without a label, the method compares it with the stored samples and takes its answer from the ones most like it. Nothing is worked out in advance, so there is no training step beyond storing the data.

Instance-based learning is also called **lazy learning**, because it puts off all its work until an answer is asked for, as lazy evaluation does in a program.

## k-nearest neighbours

The best-known instance-based method is **k-nearest neighbours**, often written k-NN. To label a new sample, it finds the k stored samples nearest to it and gives the new sample the label that most of them have. The number k is chosen by a person. Here it is 3.

```figure
neighbours
k-nearest neighbours with k = 3. The three stored samples nearest the new one, inside the dashed circle, are B, D and C: two triangles and a square.
```

The figure shows six stored samples, each with two features, drawn as points with the two features as coordinates. In formulas, feature 1 is written $x_1$ and feature 2 is written $x_2$; here the small number counts features, not samples as in the pairs $(x_i, y_i)$ of [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/). Every stored sample carries its label. The new sample, at (4, 4), has none yet. k-nearest neighbours labels it in three steps:

1. Measure the distance from the new sample to every stored sample.
2. Take the three nearest.
3. Count their labels. The label with the most votes is the answer.

The distance is the straight-line distance between two points, called the Euclidean distance, which [Unsupervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) explains: take the difference in each feature, square it, add the squares, and take the square root. For the new sample and A, at (2, 7):

$$
\sqrt{(2 - 4)^2 + (7 - 4)^2} = \sqrt{4 + 9} = \sqrt{13} \approx 3.61
$$

The same sum for each stored sample gives this table:

| Sample | $x_1$ | $x_2$ | Label | Distance to (4, 4) |
| --- | --- | --- | --- | --- |
| A | 2 | 7 | triangle | 3.61 |
| B | 3 | 5 | triangle | 1.41 |
| C | 6 | 2 | square | 2.83 |
| D | 5 | 6 | triangle | 2.24 |
| E | 8 | 4 | square | 4.00 |
| F | 9 | 2 | square | 5.39 |

The three nearest are B (1.41), D (2.24) and C (2.83): two triangles and one square. Triangle wins by two votes to one, so the new sample is labelled a triangle. A, E and F are further away and get no vote.

For k-nearest neighbours, training is only storing the samples, and all the work happens when an answer is asked for. In Java:

```java
// Instance-based: training only stores the samples.
// All the work happens when an answer is asked for.
record Sample(double x1, double x2, String label) {}

List<Sample> stored = new ArrayList<>();

void train(List<Sample> samples) {
  stored.addAll(samples);  // nothing else
}

String predict(double x1, double x2, int k) {
  return stored.stream()
      // nearest first, by straight-line distance
      .sorted(comparingDouble(s ->
          Math.hypot(s.x1() - x1, s.x2() - x2)))
      .limit(k)
      // count the labels of the k nearest
      .collect(groupingBy(
          Sample::label, counting()))
      .entrySet().stream()
      // the label with the most votes
      .max(Map.Entry.comparingByValue())
      .orElseThrow().getKey();
}
```

Each answer compares the new sample with every stored sample. So every stored sample must be kept, and in this plain form an answer takes longer as more samples are stored.

k-nearest neighbours is still machine learning. Its answers come from labelled examples, not from a rule a person wrote, and it gives answers for samples it has never seen. What it does not have is a training step that turns the samples into something smaller: the stored samples and the voting rule are all it has.

The number k is a hyperparameter, a setting chosen by a person and not learned from the data. [Judging a model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) shows k being chosen by scoring a few values on held-back samples. How the answers change as k grows is left for a later week.

Labelling a new point from its nearest labelled neighbours, as in [Semi-supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/03-semi-supervised-learning/), uses only the samples that carry labels, so on its own it is k-nearest neighbours. k-nearest neighbours is both instance-based and supervised: instance-based is about what a method keeps, and supervised means that its training samples carry labels.

## Model-based learning: build a model first

**Model-based learning** uses the training samples ahead of time. The learning algorithm finds a pattern in them and records it as a model. From then on, each new sample is answered from the model alone, and the training samples are not needed to give an answer. Model-based learning is also called **eager learning**, because it does its work as soon as the training data is there, before any question is asked.

Decision trees, support vector machines (SVMs) and regression models, methods listed in [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/), all learn this way, and so do neural networks. A decision tree is a learned set of nested yes or no questions. A support vector machine draws a boundary between two classes with as wide a gap as it can find between the boundary and the nearest samples on each side.

For a classification problem, the model is often a decision boundary. As [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) explains, a decision boundary is the line or curve that separates the region a model labels as one class from the region it labels as another.

```figure
boundary
The same six samples with a straight boundary learned from them. The new sample at (4, 4) is on the triangle side of the line.
```

In the figure, every point above and to the left of the dashed line is on the triangle side, and every point below and to the right of it is on the square side. The new sample at (4, 4) is on the triangle side, so the model labels it a triangle. The model looks at no neighbours and measures no distances. It only checks which side of the line the new sample falls on. Here both methods give the same answer.

Nobody draws the boundary by hand, and the training samples do not come with one. Before training there are only labelled points. The learning algorithm fixes what kind of boundary it can draw, such as a straight line or a curve, and the training samples decide where that boundary goes. A different learning algorithm, given the same samples, can find a different boundary. How each one finds its boundary comes with each method, in later weeks.

The two kinds of learning do their work at different times. Lazy learning costs almost nothing to train, but every answer means comparing the new sample with the stored samples. Eager learning does its work in training, which can take a long time, and then each answer is a quick calculation that needs only the model. In database terms, instance-based learning answers each request with a query over the stored rows, and model-based learning computes a function from the rows ahead of time and keeps only the function.

## Both methods on the same points

The demo below puts both methods on one set of 22 labelled samples, which include the six in the table. A cross marks a new sample. Lines join it to its three nearest neighbours, and a dashed circle encloses those three and no other sample. The dashed diagonal is the same straight boundary as in the figure just above. At the top, the demo gives the vote of the three nearest neighbours and the side of the boundary the cross is on, and says when the two answers differ.

The cross starts at (4, 4), where its three nearest neighbours are B, D and C, as in the table. Tap anywhere in the plot to move the cross there, or drag it. Move it next to the two triangles that sit among the squares on the right, and next to the one square that sits among the triangles on the upper left.

```js canvas title="Three nearest neighbours and a straight boundary" size=340x370
// 22 labelled samples: feature 1, feature 2, and the label,
// 't' for triangle or 's' for square.
var samples = [
  [2, 7, 't'], [3, 5, 't'], [5, 6, 't'],     // A, B, D in the table
  [6, 2, 's'], [8, 4, 's'], [9, 2, 's'],     // C, E, F in the table
  [1, 8, 't'], [1, 5.8, 't'], [3, 8.2, 't'], [4.5, 7.5, 't'],
  [6.5, 8.2, 't'], [0.6, 3.2, 't'], [1.2, 1.8, 't'],
  [7.4, 5.1, 't'], [8, 5.7, 't'],            // two triangles among the squares
  [7, 0.8, 's'], [9, 6.5, 's'], [9.6, 8, 's'], [4.4, 0.6, 's'],
  [7.4, 2.9, 's'], [8.5, 5, 's'],
  [1.8, 6.6, 's'],                           // one square among the triangles
];
var NAME = { t: 'triangle', s: 'square' };

// The model: the straight boundary -x1 + x2 + 1 = 0.
// A positive left side is the triangle side.
function side(x1, x2) {
  return -x1 + x2 + 1 > 0 ? 't' : 's';
}

// The plot: feature 1 runs from 0 to 10 across, feature 2 from 0 to 9 up,
// at 30 canvas units per step.
var U = 30, L = 30, T = 78;
var R = L + 10 * U, B = T + 9 * U;
function px(v) { return L + v * U; }
function py(v) { return B - v * U; }

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3';
var TRI = '#7895d8', SQ = '#f2a65a';

var q = { x: 4, y: 4 };   // the new sample, drawn as a cross
var dragging = false;
var lastTouch = 0;        // time of the last touch, see start()

// Every sample with its distance to the cross, nearest first.
function byDistance() {
  return samples
    .map(function (s) {
      return { s: s, d: Math.hypot(s[0] - q.x, s[1] - q.y) };
    })
    .sort(function (a, b) { return a.d - b.d; });
}

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
    x: (t.clientX - rect.left) * (w / rect.width),
    y: (t.clientY - rect.top) * (h / rect.height),
  };
}

// Move the cross to a canvas position, kept inside the plot.
function moveTo(p) {
  q.x = Math.max(0, Math.min(10, (p.x - L) / U));
  q.y = Math.max(0, Math.min(9, (B - p.y) / U));
  draw();
}

function start(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var p = getPos(e);
  // Dragging starts only on the cross, so that a swipe elsewhere
  // still scrolls the page.
  var reach = e.touches ? 32 : 16;
  if (Math.hypot(p.x - px(q.x), p.y - py(q.y)) > reach) return;
  e.preventDefault();
  dragging = true;
  draw();
}

function move(e) {
  if (!dragging) return;
  e.preventDefault();
  moveTo(getPos(e));
}

function stop() {
  if (!dragging) return;
  dragging = false;
  draw();
}

// A tap or a click in the plot moves the cross there.
function place(e) {
  var p = getPos(e);
  if (p.x >= L && p.x <= R && p.y >= T && p.y <= B) moveTo(p);
}

addListener(canvas, 'mousedown', start);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'mouseup', stop);
addListener(canvas, 'mouseleave', stop);
addListener(canvas, 'touchstart', start);
addListener(canvas, 'touchmove', move);
addListener(canvas, 'touchend', function () { lastTouch = Date.now(); stop(); });
addListener(canvas, 'touchcancel', stop);
addListener(canvas, 'click', place);

function drawTriangle(x, y) {
  ctx.beginPath();
  ctx.moveTo(x, y - 7);
  ctx.lineTo(x - 6.5, y + 4.5);
  ctx.lineTo(x + 6.5, y + 4.5);
  ctx.closePath();
  ctx.fill();
}

function drawSquare(x, y) {
  ctx.fillRect(x - 5.5, y - 5.5, 11, 11);
}

function draw() {
  var sorted = byDistance();
  var near = sorted.slice(0, 3);
  var votes = { t: 0, s: 0 };
  near.forEach(function (n) { votes[n.s[2]]++; });
  var vote = votes.t > votes.s ? 't' : 's';
  var line = side(q.x, q.y);
  var cx = px(q.x), cy = py(q.y);

  ctx.clearRect(0, 0, w, h);

  // The two answers, at the top.
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('cross at (' + q.x.toFixed(1) + ', ' + q.y.toFixed(1) + ')', L, 18);
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('3 nearest vote: ' + NAME[vote] + ', ' +
    Math.max(votes.t, votes.s) + ' to ' + Math.min(votes.t, votes.s), L, 38);
  ctx.fillText('boundary: ' + NAME[line] + ' side', L, 58);
  if (vote !== line) {
    ctx.textAlign = 'right';
    ctx.fillText('they differ', R, 58);
  }

  // Axes and their names, and a hint below the plot.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(L, T); ctx.lineTo(L, B); ctx.lineTo(R, B);
  ctx.stroke();
  ctx.font = '11px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('feature 2', L + 6, T + 12);
  ctx.fillText('tap the plot, or drag the cross', L, B + 16);
  ctx.textAlign = 'right';
  ctx.fillText('feature 1', R, B + 16);
  ctx.fillText('boundary', R - 18, T + 12);   // beside the top end of the line

  // The boundary line, from (1, 0) to (10, 9).
  ctx.setLineDash([6, 4]);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(px(1), py(0));
  ctx.lineTo(px(10), py(9));
  ctx.stroke();

  // A dashed circle halfway between the third and fourth nearest,
  // kept inside the plot.
  ctx.save();
  ctx.beginPath();
  ctx.rect(L, T, R - L, B - T);
  ctx.clip();
  ctx.setLineDash([3, 3]);
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, (sorted[2].d + sorted[3].d) / 2 * U, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
  ctx.setLineDash([]);

  // A line from the cross to each of the three nearest.
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 1;
  near.forEach(function (n) {
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(px(n.s[0]), py(n.s[1]));
    ctx.stroke();
  });

  // The samples: the three nearest at full strength, the rest dimmer.
  samples.forEach(function (s) {
    var isNear = near.some(function (n) { return n.s === s; });
    ctx.globalAlpha = isNear ? 1 : 0.5;
    ctx.fillStyle = s[2] === 't' ? TRI : SQ;
    if (s[2] === 't') drawTriangle(px(s[0]), py(s[1]));
    else drawSquare(px(s[0]), py(s[1]));
  });
  ctx.globalAlpha = 1;

  // The cross.
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = dragging ? 3.5 : 2.5;
  ctx.beginPath();
  ctx.moveTo(cx - 7, cy - 7); ctx.lineTo(cx + 7, cy + 7);
  ctx.moveTo(cx + 7, cy - 7); ctx.lineTo(cx - 7, cy + 7);
  ctx.stroke();
}

draw();
```

In most places the two answers agree. They differ in a few places close to the line, and most clearly next to the two triangles among the squares. There, both triangles are among the three nearest neighbours, so the vote says triangle, while the straight line puts the whole area on the square side. Next to the one square among the triangles the two answers agree, because its two triangle neighbours outvote it. Which answer is right next to the pair of triangles depends on whether they show a real pattern or are an accident of this sample, and the training data alone cannot tell.

## When the classes are mixed

Real data seldom splits as cleanly as the six samples in the table. Some samples of one class usually sit among those of the other, like the three odd samples in the demo, and then no straight line puts every training sample on its correct side. A model-based method can deal with this in three ways:

- Accept a few mistakes on the training data. The straight line in the demo puts 3 of the 22 samples on the wrong side and the other 19 on the right one.
- Use a curved boundary, which can go round a group of samples that a straight line cannot separate.
- Add a feature that tells the classes apart better. Two classes that overlap on one feature can separate once a second is measured, as [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) shows when the patient's age is added to the size of a tumour.

How a method decides where its boundary goes, and how many training mistakes to accept, belongs to each method and comes in later weeks. Bending the boundary until it makes no mistakes at all on the training data usually makes the model worse on new data.

## Overfitting

**Overfitting** is when a model follows its training data so closely that it learns the noise in that data along with the pattern, and so gives worse answers on new data. **Noise** is the part of the data that does not come from the pattern: a label entered wrongly, an unusual case, a measurement that was a little off. It is in the training data, but new data does not repeat it.

```figure
overfit
The same training samples with two boundaries. The two samples with dashed outlines are new: they were not used in training. The straight boundary gets two training samples wrong and both new samples right. The bent boundary gets every training sample right and both new samples wrong.
```

Both boundaries in the figure were drawn for the same training samples. The straight one leaves one square on the triangle side and one triangle on the square side, so it makes two mistakes on the training data. The bent one bends round each of those two samples to put it on its own side, so it makes none. Then two new samples arrive: a triangle next to the stray square, and a square next to the stray triangle. The straight boundary labels both correctly. The bent boundary has each of them inside one of its bends and labels both wrongly. Its bends were drawn for single samples that may have been mistakes, and new samples near them get the wrong label.

The aim of training is a model that gives good answers on new data. A model's score on its own training data cannot show that, because an overfitted model can score perfectly there. The usual check is to keep some labelled samples back from training and score the model on them. A model that does much better on its training samples than on the held-back ones is overfitting. [Judging a model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/) describes how the data is split for this.

It is like a method written to pass a fixed set of unit tests by returning the expected value for each test input. Every one of those tests passes, and the method is wrong for any other input.

[What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) shows with a table of student marks that a few rows fit many different rules. A boundary that bends round every training sample is one more rule that fits every row, and nothing in the rows shows that it is right for new ones.

## What the model keeps: its parameters

A model-based method keeps no labels and no picture of its boundary once training is done. It keeps the numbers in the boundary's equation. A straight boundary between two features has an equation of this form:

$$
w_1 x_1 + w_2 x_2 + b = 0
$$

- $x_1$ and $x_2$ are the two features of a sample.
- $w_1$ and $w_2$ set how much each feature counts, and so which way the line slopes. They are usually called weights.
- $b$ moves the line without turning it. It is usually called the bias.

The points where the left side equals 0 make up the line. With a third feature and a third weight, the same kind of equation gives a flat plane, as in [Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/). For any other point the left side is positive on one side of the line and negative on the other, so its sign gives the class.

The boundary in the second figure and in the demo has $w_1 = -1$, $w_2 = 1$ and $b = 1$:

$$
-x_1 + x_2 + 1 = 0
$$

This is the same line as $x_2 = x_1 - 1$. A positive left side means the triangle side, and a negative one the square side. For the new sample at (4, 4) the left side is $-4 + 4 + 1 = 1$, which is positive, so the sample is labelled a triangle. For C at (6, 2) it is $-6 + 2 + 1 = -3$, which is negative, so C is on the square side. All six samples in the table come out on their correct side.

The numbers that a model learns in training are its **parameters**. Here there are three, $w_1$, $w_2$ and $b$, and they are the whole model. Learning the boundary means finding values for them. Once they are known, any new sample can be labelled without the training samples:

```java
// Model-based: training found three numbers.
// Answering needs only those numbers.
double w1 = -1, w2 = 1, b = 1;

String predict(double x1, double x2) {
  double s = w1 * x1 + w2 * x2 + b;
  return s > 0 ? "triangle" : "square";
}
```

The k-nearest neighbours code above keeps a list of every training sample. This code keeps three numbers.

A curved boundary needs an equation with more terms, such as this one:

$$
w_1 x_1 + w_2 x_2 + w_3 x_1^2 + b = 0
$$

The extra term $x_1^2$, with its own parameter $w_3$, lets the line bend: this equation draws a parabola. A boundary with many bends needs many terms, and so many parameters. That is how a model gets the freedom to bend round single training samples, as the overfitted boundary did.

Parameters are learned in training. k-nearest neighbours learns no parameters at all: it keeps the samples instead.

## What to remember

- Instance-based (lazy) learning keeps the training samples and does its work when an answer is needed, by comparing the new sample with the stored ones.
- k-nearest neighbours gives a new sample the label that most of its k nearest stored samples have. It is instance-based, and because it votes with labels, it is supervised.
- Model-based (eager) learning uses the training samples ahead of time to build a model, and answers from the model alone. Decision trees, SVMs, regression models and neural networks learn this way.
- Lazy learning is cheap to train and does its work on every answer. Eager learning does its work in training and then answers quickly.
- In classification, the model is often a decision boundary, and a new sample is labelled by the side it falls on. The learning algorithm sets what shape the boundary can take; the training samples decide where it goes.
- When the classes are mixed, a model can accept some training mistakes, use a curved boundary, or be given better features.
- Overfitting is fitting the training data so closely, noise included, that new data gets worse answers. An overfitted model scores much better on its training samples than on held-back samples.
- A model keeps the numbers in its equation: its parameters. A straight boundary between two features has three, $w_1$, $w_2$ and $b$.

## Test yourself

1. A new sample's three nearest neighbours are two squares and a triangle. What label does k-nearest neighbours with k = 3 give it?
2. Using the six samples in the table, find the three nearest to a new sample at (7, 3), and the label k-nearest neighbours gives it. Which side of the boundary $-x_1 + x_2 + 1 = 0$ is the new sample on?
3. A payment service must label every transaction within a few milliseconds, millions of times a day, and it retrains its model once a month. Which kind of method suits it better?
4. A model gets 100 percent of its training samples right and 70 percent of held-back samples. What is the likely problem?
5. A model-based classifier with two features and a straight boundary has been trained and is saved to a file. What does the file need to hold?

> **Answers.**
>
> 1. Square, by two votes to one.
> 2. The distances are A 6.40, B 4.47, C 1.41, D 3.61, E 1.41 and F 2.24. The three nearest are C, E and F, all squares, so the label is square. The left side of the equation is $-7 + 3 + 1 = -3$, which is negative, so the sample is on the square side as well.
> 3. Model-based. Each answer is a quick calculation with the model, and the slow part, training, happens once a month. A plain instance-based method would compare every transaction with all the stored samples while the customer waits.
> 4. Overfitting. The model has fitted its training samples, noise included, and does worse on samples it has not seen.
> 5. Three numbers, $w_1$, $w_2$ and $b$, and which sign of the left side means which class. It does not need any training samples.

## Figures

```html figure=neighbours
<svg viewBox="0 0 360 280" role="img" aria-label="Six samples plotted with feature 1 across and feature 2 up. Triangles: A at (2, 7), B at (3, 5) and D at (5, 6). Squares: C at (6, 2), E at (8, 4) and F at (9, 2). A new sample, a cross at (4, 4), is joined by lines to B, D and C, its three nearest samples, which lie inside a dashed circle around it.">
  <style>
    .neighbours-tri { fill: var(--accent); }
    .neighbours-sq { fill: var(--bg); stroke: var(--fg); }
    .neighbours-new { fill: none; stroke: var(--fg); stroke-width: 2; }
    .neighbours-ring { stroke-dasharray: 3 3; }
  </style>
  <path class="fig-line" d="M40 10 V240 H330"/>
  <path class="fig-line" d="M96 240 V244 M152 240 V244 M208 240 V244 M264 240 V244 M320 240 V244 M36 184 H40 M36 128 H40 M36 72 H40 M36 16 H40"/>
  <text class="fig-note" x="40" y="256" text-anchor="middle">0</text>
  <text class="fig-note" x="96" y="256" text-anchor="middle">2</text>
  <text class="fig-note" x="152" y="256" text-anchor="middle">4</text>
  <text class="fig-note" x="208" y="256" text-anchor="middle">6</text>
  <text class="fig-note" x="264" y="256" text-anchor="middle">8</text>
  <text class="fig-note" x="320" y="256" text-anchor="middle">10</text>
  <text class="fig-note" x="32" y="188" text-anchor="end">2</text>
  <text class="fig-note" x="32" y="132" text-anchor="end">4</text>
  <text class="fig-note" x="32" y="76" text-anchor="end">6</text>
  <text class="fig-note" x="32" y="20" text-anchor="end">8</text>
  <text class="fig-note" x="330" y="274" text-anchor="end">feature 1</text>
  <text class="fig-note" x="48" y="12">feature 2</text>
  <circle class="fig-line neighbours-ring" cx="152" cy="128" r="90"/>
  <path class="fig-line fig-focus" d="M152 128 L124 100 M152 128 L180 72 M152 128 L208 184"/>
  <polygon class="neighbours-tri" points="96,37 90,48 102,48"/>
  <polygon class="neighbours-tri" points="124,93 118,104 130,104"/>
  <polygon class="neighbours-tri" points="180,65 174,76 186,76"/>
  <rect class="neighbours-sq" x="203" y="179" width="10" height="10"/>
  <rect class="neighbours-sq" x="259" y="123" width="10" height="10"/>
  <rect class="neighbours-sq" x="287" y="179" width="10" height="10"/>
  <text class="fig-text" x="86" y="48" text-anchor="end">A</text>
  <text class="fig-text" x="112" y="104" text-anchor="end">B</text>
  <text class="fig-text" x="192" y="76">D</text>
  <text class="fig-text" x="198" y="190" text-anchor="end">C</text>
  <text class="fig-text" x="275" y="132">E</text>
  <text class="fig-text" x="303" y="188">F</text>
  <path class="neighbours-new" d="M146 122 L158 134 M158 122 L146 134"/>
  <text class="fig-note" x="142" y="150" text-anchor="end">new (4, 4)</text>
</svg>
```

```html figure=boundary
<svg viewBox="0 0 360 280" role="img" aria-label="The same six samples and the new sample at (4, 4). A dashed straight line runs from (1, 0) up to (9, 8). The triangles A, B and D and the new sample lie above and to the left of it, on the triangle side. The squares C, E and F lie below and to the right, on the square side.">
  <style>
    .boundary-tri { fill: var(--accent); }
    .boundary-sq { fill: var(--bg); stroke: var(--fg); }
    .boundary-new { fill: none; stroke: var(--fg); stroke-width: 2; }
    .boundary-edge { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 6 4; }
  </style>
  <path class="fig-line" d="M40 10 V240 H330"/>
  <path class="fig-line" d="M96 240 V244 M152 240 V244 M208 240 V244 M264 240 V244 M320 240 V244 M36 184 H40 M36 128 H40 M36 72 H40 M36 16 H40"/>
  <text class="fig-note" x="40" y="256" text-anchor="middle">0</text>
  <text class="fig-note" x="96" y="256" text-anchor="middle">2</text>
  <text class="fig-note" x="152" y="256" text-anchor="middle">4</text>
  <text class="fig-note" x="208" y="256" text-anchor="middle">6</text>
  <text class="fig-note" x="264" y="256" text-anchor="middle">8</text>
  <text class="fig-note" x="320" y="256" text-anchor="middle">10</text>
  <text class="fig-note" x="32" y="188" text-anchor="end">2</text>
  <text class="fig-note" x="32" y="132" text-anchor="end">4</text>
  <text class="fig-note" x="32" y="76" text-anchor="end">6</text>
  <text class="fig-note" x="32" y="20" text-anchor="end">8</text>
  <text class="fig-note" x="330" y="274" text-anchor="end">feature 1</text>
  <text class="fig-note" x="48" y="12">feature 2</text>
  <path class="boundary-edge" d="M68 240 L292 16"/>
  <text class="fig-note" x="298" y="22">boundary</text>
  <text class="fig-note" x="120" y="26">triangle side</text>
  <text class="fig-note" x="300" y="232" text-anchor="end">square side</text>
  <polygon class="boundary-tri" points="96,37 90,48 102,48"/>
  <polygon class="boundary-tri" points="124,93 118,104 130,104"/>
  <polygon class="boundary-tri" points="180,65 174,76 186,76"/>
  <rect class="boundary-sq" x="203" y="179" width="10" height="10"/>
  <rect class="boundary-sq" x="259" y="123" width="10" height="10"/>
  <rect class="boundary-sq" x="287" y="179" width="10" height="10"/>
  <text class="fig-text" x="86" y="48" text-anchor="end">A</text>
  <text class="fig-text" x="112" y="104" text-anchor="end">B</text>
  <text class="fig-text" x="192" y="76">D</text>
  <text class="fig-text" x="198" y="190" text-anchor="end">C</text>
  <text class="fig-text" x="275" y="132">E</text>
  <text class="fig-text" x="303" y="188">F</text>
  <path class="boundary-new" d="M146 122 L158 134 M158 122 L146 134"/>
  <text class="fig-note" x="142" y="150" text-anchor="end">new (4, 4)</text>
</svg>
```

```html figure=overfit
<svg viewBox="0 0 360 406" role="img" aria-label="Two panels with the same samples: triangles to the upper left, squares to the lower right, one square among the triangles and one triangle among the squares. Two new samples with dashed outlines sit beside those two: a triangle beside the stray square, and a square beside the stray triangle. Top panel, straight: a straight boundary leaves the two stray samples on the wrong side and puts both new samples on the correct side. Bottom panel, overfitted: the boundary bends round each stray sample, so every training sample is on its own side, and both new samples fall inside the bends, on the wrong side.">
  <style>
    .overfit-tri { fill: var(--accent); }
    .overfit-sq { fill: var(--bg); stroke: var(--fg); }
    .overfit-newtri { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 2 2; }
    .overfit-newsq { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 2 2; }
    .overfit-edge { fill: none; stroke: var(--fg); stroke-width: 1.5; }
  </style>
  <text class="fig-text" x="10" y="14">Straight</text>
  <text class="fig-note" x="350" y="14" text-anchor="end">training: 2 wrong, new: 0 wrong</text>
  <g transform="translate(10 22)">
    <rect class="fig-box" width="340" height="160" rx="4"/>
    <path class="overfit-edge" d="M40 160 L300 0"/>
    <polygon class="overfit-tri" points="30,23 24,34 36,34"/>
    <polygon class="overfit-tri" points="70,13 64,24 76,24"/>
    <polygon class="overfit-tri" points="50,68 44,79 56,79"/>
    <polygon class="overfit-tri" points="100,38 94,49 106,49"/>
    <polygon class="overfit-tri" points="150,15 144,26 156,26"/>
    <polygon class="overfit-tri" points="30,113 24,124 36,124"/>
    <polygon class="overfit-tri" points="68,105 62,116 74,116"/>
    <polygon class="overfit-tri" points="195,23 189,34 201,34"/>
    <polygon class="overfit-tri" points="140,53 134,64 146,64"/>
    <polygon class="overfit-tri" points="250,5 244,16 256,16"/>
    <polygon class="overfit-tri" points="200,78 194,89 206,89"/>
    <rect class="overfit-sq" x="295" y="135" width="10" height="10"/>
    <rect class="overfit-sq" x="245" y="120" width="10" height="10"/>
    <rect class="overfit-sq" x="315" y="65" width="10" height="10"/>
    <rect class="overfit-sq" x="210" y="145" width="10" height="10"/>
    <rect class="overfit-sq" x="280" y="90" width="10" height="10"/>
    <rect class="overfit-sq" x="165" y="135" width="10" height="10"/>
    <rect class="overfit-sq" x="247" y="67" width="10" height="10"/>
    <rect class="overfit-sq" x="325" y="20" width="10" height="10"/>
    <rect class="overfit-sq" x="115" y="145" width="10" height="10"/>
    <rect class="overfit-sq" x="105" y="90" width="10" height="10"/>
    <polygon class="overfit-newtri" points="126,81 120,92 132,92"/>
    <rect class="overfit-newsq" x="177" y="93" width="10" height="10"/>
  </g>
  <text class="fig-text" x="10" y="214">Overfitted</text>
  <text class="fig-note" x="350" y="214" text-anchor="end">training: 0 wrong, new: 2 wrong</text>
  <g transform="translate(10 222)">
    <rect class="fig-box" width="340" height="160" rx="4"/>
    <path class="overfit-edge" d="M40 160 L78 136.6 C90 129 88 66 114 66 C140 66 140 98.5 150 92.3 L160 86.2 C170.2 80 158 122 196 122 C226 122 229.8 43.1 240 36.9 L300 0"/>
    <polygon class="overfit-tri" points="30,23 24,34 36,34"/>
    <polygon class="overfit-tri" points="70,13 64,24 76,24"/>
    <polygon class="overfit-tri" points="50,68 44,79 56,79"/>
    <polygon class="overfit-tri" points="100,38 94,49 106,49"/>
    <polygon class="overfit-tri" points="150,15 144,26 156,26"/>
    <polygon class="overfit-tri" points="30,113 24,124 36,124"/>
    <polygon class="overfit-tri" points="68,105 62,116 74,116"/>
    <polygon class="overfit-tri" points="195,23 189,34 201,34"/>
    <polygon class="overfit-tri" points="140,53 134,64 146,64"/>
    <polygon class="overfit-tri" points="250,5 244,16 256,16"/>
    <polygon class="overfit-tri" points="200,78 194,89 206,89"/>
    <rect class="overfit-sq" x="295" y="135" width="10" height="10"/>
    <rect class="overfit-sq" x="245" y="120" width="10" height="10"/>
    <rect class="overfit-sq" x="315" y="65" width="10" height="10"/>
    <rect class="overfit-sq" x="210" y="145" width="10" height="10"/>
    <rect class="overfit-sq" x="280" y="90" width="10" height="10"/>
    <rect class="overfit-sq" x="165" y="135" width="10" height="10"/>
    <rect class="overfit-sq" x="247" y="67" width="10" height="10"/>
    <rect class="overfit-sq" x="325" y="20" width="10" height="10"/>
    <rect class="overfit-sq" x="115" y="145" width="10" height="10"/>
    <rect class="overfit-sq" x="105" y="90" width="10" height="10"/>
    <polygon class="overfit-newtri" points="126,81 120,92 132,92"/>
    <rect class="overfit-newsq" x="177" y="93" width="10" height="10"/>
  </g>
  <text class="fig-note" x="10" y="400">dashed outline: a new sample, not used in training</text>
</svg>
```
