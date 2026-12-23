---
title: "Instance-based and model-based learning"
date: 2026-10-31
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Two ways a learning method can keep what it learned: store every sample, or build a model and keep only that."
---

So far we have sorted learning methods two ways: by whether the training data carries answers ([supervised, unsupervised, or reinforcement](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/)), and by how new data reaches the method over time ([batch, mini-batch, or online](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/04-batch-mini-batch-and-online-learning/)). This post adds a third way, which asks two different questions: what does the method keep from its training data, and when does it do its work?

The two answers split methods into **instance-based** and **model-based**. An instance-based method keeps every training sample and does its work only when a new sample needs an answer. A model-based method does its work ahead of time: it builds a [model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), the program that training produces, from the training samples, and then keeps only the model.

```figure
ways
Two rows showing what happens in training and in answering. Instance-based training only stores the samples; answering compares the new sample with all of them. Model-based training finds a boundary; answering checks which side the new sample is on. The accent shows where the work is done.
```

A database analogy makes the difference concrete. Instance-based learning is like running a query over the stored rows every time a request arrives. Model-based learning is like computing a function from the rows ahead of time, keeping only the function, and calling it on each request.

The cost follows from this. An instance-based method has almost nothing to do at training time. But every answer means comparing the new sample with the stored ones. A model-based method may train for a long time, but after that each answer is a quick calculation.

Any method can be described on all three axes. The examples in this post are [classification](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) problems with two classes, drawn as triangles and squares.

## Instance-based learning: k-nearest neighbours

An **instance** is another word for a sample, one row of the data. **Instance-based learning** means the training samples are kept as they are. Training is just storing them. When a new sample arrives, it gets its answer from the stored samples most like it. This is also called **lazy learning**: all work is put off until an answer is asked for, the same idea as lazy evaluation in a program.

The best-known instance-based method is **k-nearest neighbours** (k-NN). A new sample gets the label that most of its $k$ nearest stored samples have. The value of $k$ is chosen by a person; here we use 3. A [week 8 post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-08/08-nearest-neighbours-and-locally-weighted-regression/) works through the method by hand.

Each sample has two features, drawn as coordinates: $x_1$ across and $x_2$ up. (The small subscript counts features here. In the $(x_i, y_i)$ pairs of the [supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) post it counted samples.)

Here are six stored samples with labels. Triangles: A (2, 7), B (3, 5), D (5, 6). Squares: C (6, 2), E (8, 4), F (9, 2). A new sample arrives at (4, 4), drawn as a hollow dot, with no label.

**Step 1: measure the distance from the new sample to every stored sample.** We use [straight-line (Euclidean) distance](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/): take the difference in each feature, square each difference, add them, and take the square root. For sample A at (2, 7):

$$
\begin{aligned}
d &= \sqrt{
  (2 - 4)^2 + (7 - 4)^2
} \\
  &= \sqrt{4 + 9}
   = \sqrt{13} \approx 3.61
\end{aligned}
$$

The subtraction $(2 - 4)$ gives how far apart the two samples are on the first feature. Squaring removes the minus sign and counts large gaps more than small ones. Adding the squared differences and taking the square root gives a single number for the gap between the two points.

The same calculation for all six gives: A 3.61, B 1.41, C 2.83, D 2.24, E 4.00, F 5.39.

```figure
neighbours
Six samples on a feature 1 by feature 2 plot. Lines join the new sample at (4, 4) to each stored sample, labelled with the distance.
```

Before looking at the next figure, try to answer: which three samples are nearest to the new one, and what label do they give it?

**Step 2: take the $k$ nearest.** The three closest are B (1.41), D (2.24), and C (2.83).

**Step 3: count labels.** B and D are triangles, C is a square. That is two votes for triangle and one for square. The new sample is labelled **triangle**, two votes to one. The remaining samples A, E, and F are not among the three nearest, so they get no vote.

```figure
vote
The six samples placed along a line by distance to the new sample. A dashed line marks off the three nearest. B and D are triangles, C is a square: triangle wins two to one.
```

With three votes and two classes, a tie is impossible. An even value of $k$, or more than two classes, can produce a tie, and then some rule for breaking ties is needed.

Here is the method in code. Notice that `train` does nothing but store the samples. All the real work is in `predict`.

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

Every answer compares the new sample with every stored sample, so every sample must be kept. In this plain form, answers get slower as more samples are stored.

k-NN is machine learning: answers come from labelled examples, not from a rule a person wrote, and it answers samples it has never seen. What it lacks is a training step that turns the samples into something smaller. All it has are the stored samples and the voting rule.

k-NN is also [supervised](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/04-kinds-of-learning/): its training samples carry labels. "Instance-based" describes what the method keeps; "supervised" describes what its training data contains. These are separate axes.

The vote of the nearest labelled points in the [semi-supervised post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/03-semi-supervised-learning/) was plain k-NN, in the case where unlabelled points play no part.

The value $k$ is a [hyperparameter](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/): a setting chosen by a person, not learned from the data. It is chosen by [scoring a few values on held-back samples](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/).

## Model-based learning: a boundary

**Model-based learning** goes the other way. The training samples are used ahead of time: the [learning algorithm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/), the procedure that training runs, finds a pattern in them and records it as a model. Each new sample is then answered from the model alone. This is also called **eager learning**: the work is done as soon as the training data is there.

Methods that learn this way include [decision trees](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-07/01-what-a-decision-tree-is/) (learned sets of nested yes-or-no questions), support vector machines (SVMs, which look for the boundary with the widest gap to the nearest samples on each side), regression models, and neural networks.

For classification, the model is often a [decision boundary](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/): the line or curve between the region labelled one class and the region labelled the other. With the same six samples as before, a straight boundary runs from (1, 0) upward, with the triangle region above and to the left and the square region below and to the right.

Which side is the new sample at (4, 4) on?

```figure
boundary
The six samples and the new sample at (4, 4), with a straight boundary between the triangle side and the square side. The new sample falls on the triangle side.
```

The new sample is on the triangle side, so the model labels it triangle. That is the same answer the vote gave, reached a different way. The model measures no distances and looks at no neighbours. It only checks which side of the line the sample falls on, and gives the same answer however close to the line the sample is.

Nobody draws this boundary by hand. The training samples do not come with one. A learning algorithm examines the samples and places the boundary where, by its own measure, it best separates the classes. Different learning algorithms can draw different kinds of boundaries.

```figure
shapes
The same six samples under two learning algorithms. One draws a straight boundary, the other draws a curve. Both put every sample on its own side, but the shapes differ.
```

The learning algorithm fixes the kind of boundary it can draw. The training samples decide where it goes. How each method finds its boundary is covered in later weeks, starting with [a line as a classifier](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/05-a-line-as-a-classifier/).

## What the model keeps: its parameters

After training, a model with a straight boundary does not store the training labels or a picture of the boundary. It keeps only the numbers in the boundary's equation.

A straight boundary with two features follows this equation:

$$
w_1 x_1 + w_2 x_2 + b = 0
$$

Here $x_1$ and $x_2$ are a sample's two features. The **weights** $w_1$ and $w_2$ control how much each feature counts, and therefore which way the line slopes. The **bias** $b$ moves the line without turning it. The expression $w_1 x_1 + w_2 x_2$ is a **weighted sum**: each feature multiplied by its own number, then added up. This name comes back in later posts.

The boundary is the set of points where the left side equals zero. With a third feature you would add a third weight, and the boundary would be a flat plane instead of a line, but the equation would have the same shape.

The boundary in the figures has $w_1 = -1$, $w_2 = 1$, $b = 1$:

$$
-x_1 + x_2 + 1 = 0
$$

This is the same line as $x_2 = x_1 - 1$.

What do the individual numbers control? Changing $b$ from 1 to 4 slides the line down and to the right without changing its slope. Changing $w_1$ from $-1$ to $-2$ turns the line, making it steeper.

```figure
params
Three small plots. The boundary as learned. Then only b changed: the line moves, same slope. Then only w1 changed: the line turns, steeper. The original line is dashed for comparison.
```

Away from the line, the left side of the equation is positive on one side and negative on the other. So its sign gives the class. Here, positive means triangle. For the new sample at (4, 4):

$$
-4 + 4 + 1 = 1
$$

The result is positive, so the model says triangle. For sample C at (6, 2): $-6 + 2 + 1 = -3$, negative, so square.

```figure
signs
Each sample labelled with the value of the left side. Triangles are all positive, squares are all negative: every sample is on its correct side. The line itself is zero.
```

The three numbers $w_1$, $w_2$, and $b$ are the model's **parameters**: the numbers it learns during training. They are the entire model. Learning the boundary means finding values for them. Once they are known, any new sample can be labelled without the training samples:

```java
// Model-based: training found three numbers.
// Answering needs only those numbers.
double w1 = -1, w2 = 1, b = 1;

String predict(double x1, double x2) {
  double s = w1 * x1 + w2 * x2 + b;
  return s > 0 ? "triangle" : "square";
}
```

A sample exactly on the line gives a left side of zero. This code labels it square. That is a choice built into the code, not something learned.

Compare the two code listings. The k-NN code keeps a list of every training sample and learns no parameters. The model-based code keeps three numbers and needs no stored samples at all.

## Both methods on the same points

The demo below shows 22 labelled samples (12 triangles and 10 squares, including the six from above). The new sample starts at (4, 4) as a hollow dot. Lines join it to its three nearest neighbours, and a dashed circle encloses those three and no other sample. A dashed diagonal shows the straight boundary. Above the plot, you can see the vote, the side of the line, and whether they differ.

Before tapping, try to guess where the two answers will disagree. Then tap the plot to move the new sample, or drag it. Try placing it next to the two triangles among the squares, near (7.7, 5.4), and then next to the one square among the triangles, near (1.8, 6.6).

```js canvas title="Three nearest neighbours and a straight boundary" size=340x370 hide-code
// 22 labelled samples: feature 1, feature 2, and the label,
// 't' for triangle or 's' for square.
var samples = [
  [2, 7, 't'], [3, 5, 't'], [5, 6, 't'],     // A, B, D in the figures
  [6, 2, 's'], [8, 4, 's'], [9, 2, 's'],     // C, E, F in the figures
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

var q = { x: 4, y: 4 };   // the new sample, drawn as a hollow dot
var DOT = 6;              // the dot's radius
var dragging = false;
var lastTouch = 0;        // time of the last touch, see start()

// Every sample with its distance to the new sample, nearest first.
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

// Move the new sample to a canvas position, kept inside the plot.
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
  // Dragging starts only on the new sample, so that a swipe elsewhere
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

// A tap or a click in the plot moves the new sample there.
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
  ctx.fillText('new sample at (' + q.x.toFixed(1) + ', ' + q.y.toFixed(1) + ')', L, 18);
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
  ctx.fillText('tap the plot, or drag the dot', L, B + 16);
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

  // A line from the edge of the new sample's dot to each of the three nearest.
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 1;
  near.forEach(function (n) {
    var tx = px(n.s[0]), ty = py(n.s[1]);
    var len = Math.hypot(tx - cx, ty - cy) || 1;
    ctx.beginPath();
    ctx.moveTo(cx + (tx - cx) / len * DOT, cy + (ty - cy) / len * DOT);
    ctx.lineTo(tx, ty);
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

  // The new sample: a hollow dot labelled "new". The label goes on the
  // side away from the three nearest, so the lines do not cross it, and
  // stays inside the canvas.
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = dragging ? 3 : 2;
  ctx.beginPath();
  ctx.arc(cx, cy, DOT, 0, Math.PI * 2);
  ctx.stroke();
  var mx = 0, my = 0;
  near.forEach(function (n) { mx += px(n.s[0]) - cx; my += py(n.s[1]) - cy; });
  var onLeft = mx > 0;
  if (onLeft && cx - 40 < 0) onLeft = false;
  if (!onLeft && cx + 40 > w) onLeft = true;
  ctx.font = '12px monospace';
  ctx.fillStyle = TEXT;
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = onLeft ? 'right' : 'left';
  ctx.fillText('new', cx + (onLeft ? -10 : 10), cy + (my > 0 ? -9 : 17));
}

draw();
```

Next to the two triangles among the squares: both are among the three nearest, so the vote says triangle. But the boundary puts that whole area on the square side, so the methods disagree. Next to the one square among the triangles: the square's two triangle neighbours outvote it, and the boundary also says triangle, so the methods agree. Elsewhere along the boundary, a point's nearest samples can be on the other side of the line.

```figure
disagree
The 22 samples. The two answers differ only in the shaded strip along the boundary, which is broken in places. The strip is widest near the two triangles among the squares and near the ends of the line. Three filled samples sit on the wrong side of the line.
```

Which answer is right near the pair of triangles? That depends on whether they show a real pattern or just an accident of this particular sample. The training data alone cannot tell.

## When the classes are mixed

Real data seldom splits as cleanly as the original six samples. In the demo's 22 samples, some samples of one class sit among the other's: no straight line puts all 22 on their correct side.

A model-based method has three choices when classes overlap.

1. **Accept a few training mistakes.** The boundary leaves a small number of samples on the wrong side. The demo's line, for example, puts 3 of 22 on the wrong side and 19 on the right one.
2. **Use a curved boundary.** A closed curve can wrap around a group of one class that sits inside the other.
3. **Add a feature.** When classes overlap on either feature alone, a sloping line that uses both features can separate them, just as [adding the patient's age to tumour size](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) did.

```figure
mixed
Three panels. Accept mistakes: a straight line with one triangle on the wrong side. A curve: a closed curve around a group of triangles surrounded by squares. Add a feature: on feature 1 alone the classes overlap; with feature 2 added, a sloping line separates them.
```

A curve means more terms in the equation, each with a parameter of its own. Adding $x_1^2$ with a parameter $w_3$ (where $w_3$ is not zero) turns the straight line into a parabola, as long as $w_2$ is also not zero:

$$
\begin{aligned}
&w_1 x_1 + w_2 x_2 \\
&\quad + w_3 x_1^2 + b = 0
\end{aligned}
$$

How a method places its boundary and how many training mistakes it accepts differs by method and is covered in later weeks. But bending the boundary until it makes no training mistakes at all usually makes the model worse on new data, when the data holds noise. That leads to the next section.

## Overfitting

**Overfitting** means a model follows its training data so closely that it learns the noise along with the pattern, and so gives worse answers on new data. **Noise** is the part of the data that does not come from the real pattern: a label entered wrongly, an unusual case, a measurement slightly off. Noise is in the training data but not repeated by new data.

Suppose the training set has two strays: a square among the triangles and a triangle among the squares. Two new samples (dashed outlines, not seen in training) sit beside those strays: a triangle beside the stray square, and a square beside the stray triangle. Which boundary labels the two new samples correctly?

```figure
overfit
Two panels with the same training samples and two new ones beside the strays. Straight boundary: 2 training samples wrong, 0 new wrong. Overfitted boundary: 0 training wrong, 2 new wrong. A filled mark is on the wrong side.
```

The straight boundary leaves the two strays on the wrong side, but it labels both new samples correctly. The bent boundary wraps around each stray so that every training sample is on its own side, scoring perfectly on the training set. But the new samples fall inside those bends and get the wrong label.

The bends exist to accommodate single samples that may be mistakes. Many bends need many terms in the equation and therefore many parameters. Those extra parameters give the model the freedom to bend around individual samples, fitting noise instead of the real pattern.

A training score alone cannot show how a model will do on new data: an overfitted model can score perfectly on training samples. This is why some labelled samples are [kept back from training and the model is scored on them](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/). The sign of overfitting is the gap: a much better score on the training samples than on the held-back ones.

A perfect training score is not overfitting by itself. The straight line gets all six of the original samples right, and nobody would call it overfitted. Overfitting shows only when a model is also scored on samples it has not seen.

A software comparison helps here. Imagine a method written to pass a fixed set of unit tests by returning the expected value for each test input. Every test passes, but the method gives wrong answers for other inputs. That is overfitting in code. The [many rules that fit a few rows of student marks](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) are the same idea: a boundary bent round every training sample is one more such rule, and nothing in the training rows shows it is right for new ones.

Overfitting, its causes, and its remedies are [treated in full in a later post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/).

## Symbols

| Symbol | How to read it |
| --- | --- |
| $x_1$, $x_2$ | "x one", "x two": a sample's first and second feature |
| $w_1$, $w_2$ | "w one", "w two": the weights of the two features |
| $b$ | "b": the bias |
| $w_3$ | "w three": the parameter of the added term $x_1^2$ |
| $d$ | "d": the straight-line distance between two samples |
| $k$ | "k": how many nearest samples vote |

## What to remember

- **Instance-based (lazy):** keeps the training samples, works on every answer, cheap to train. k-NN gives each new sample the majority label of its $k$ nearest stored samples. No learned parameters.
- **Model-based (eager):** builds a model in training, answers quickly from the model alone. Decision trees, SVMs, regression models, neural networks all work this way.
- A classifier's model is often a decision boundary. The learning algorithm sets its kind, the training samples decide where it goes, and a new sample gets the class of whichever side it falls on.
- Straight boundary, two features: $w_1 x_1 + w_2 x_2 + b = 0$. Three parameters. The sign of the left side gives the class.
- Mixed classes: accept some training mistakes, use a curve, or add a better feature.
- Overfitting: fitted the noise, does worse on new data. The sign is a much better score on training samples than on held-back ones.

## Test yourself

1. Three nearest neighbours are two squares and a triangle. What label does k-NN with $k = 3$ give?

2. Using samples A (2, 7), B (3, 5), C (6, 2), D (5, 6), E (8, 4), F (9, 2), a new sample arrives at (7, 3). What are its three nearest neighbours and its k-NN label ($k = 3$)? Which side of $-x_1 + x_2 + 1 = 0$ is it on?

3. A payment service labels every transaction within a few milliseconds, millions a day, and retrains once a month. Which kind suits it better, and why?

4. A model gets 100 percent of its training samples right and 70 percent of held-back samples. What is the likely problem?

5. A trained classifier with two features and a straight boundary is saved to a file. What must the file hold? And for the rule "malignant if the size is above $T$" from the [supervised learning post](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)?

6. Draw from memory: a few triangles and squares, one stray of each class, a straight boundary and an overfitted boundary, and a new sample beside each stray whose class matches the surrounding group. Which boundary labels the new samples correctly?

> **Answers.**
>
> 1. Square, two votes to one.
>
> 2. Distances: A 6.40, B 4.47, C 1.41, D 3.61, E 1.41, F 2.24. The three nearest are C (1.41), E (1.41), and F (2.24), all squares: the label is square. Left side: $-7 + 3 + 1 = -3$, negative, so the sample is on the square side as well.
>
> 3. Model-based. Each answer is a quick calculation, and the slow part (training) happens only once a month. A plain instance-based method would compare every transaction with all stored samples while the customer waits.
>
> 4. Overfitting. The model has fitted its training samples, noise included, and does worse on samples it has not seen.
>
> 5. Three numbers ($w_1$, $w_2$, $b$) and which sign means which class. No training samples are needed. The threshold rule needs one number, $T$ (its only parameter), and which side means malignant.
>
> 6. The straight boundary: both strays are on the wrong side, but both new samples (which match the surrounding class) are on the correct side. The overfitted boundary bends around each stray, so every training sample is correct, but the new samples fall inside the bends and get the wrong label.

## Figures

```html figure=ways
<svg viewBox="0 0 300 298" role="img" aria-label="Two rows, training on the left and answering on the right. Instance-based: in training the six samples are only stored; to answer, the new sample, a hollow dot labelled new, is compared with every stored sample, drawn as lines from it to each. An arrow leads from each training panel to its answering panel. Model-based: in training a line is found between the triangles and the squares; to answer, only the line is left, and the new sample is checked against it.">
  <defs><marker id="ways-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <style>.ways-mark { fill: var(--bg); stroke: var(--fg); } .ways-new { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .ways-edge { stroke-width: 1.5; } .ways-kept { stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-note" x="77" y="14" text-anchor="middle">training</text>
  <text class="fig-note" x="227" y="14" text-anchor="middle">answering</text>
  <text class="fig-text" x="8" y="34">instance-based</text>
  <text class="fig-note" x="110.4" y="34">keeps every sample</text>
  <rect class="fig-box" id="ways-p00" x="8" y="42" width="130" height="92" rx="4"/>
  <path class="ways-mark" d="M43 53 L47.5 61.6 L38.5 61.6 z"/>
  <path class="ways-mark" d="M53 73 L57.5 81.6 L48.5 81.6 z"/>
  <rect class="ways-mark" x="79" y="104" width="8" height="8"/>
  <path class="ways-mark" d="M73 63 L77.5 71.6 L68.5 71.6 z"/>
  <rect class="ways-mark" x="99" y="84" width="8" height="8"/>
  <rect class="ways-mark" x="109" y="104" width="8" height="8"/>
  <rect class="fig-box" id="ways-p01" x="162" y="42" width="130" height="92" rx="4"/>
  <path class="fig-line fig-focus" d="M217 88 L197 58 M217 88 L207 78 M217 88 L237 108 M217 88 L227 68 M217 88 L257 88 M217 88 L267 108"/>
  <path class="ways-mark" d="M197 53 L201.5 61.6 L192.5 61.6 z"/>
  <path class="ways-mark" d="M207 73 L211.5 81.6 L202.5 81.6 z"/>
  <rect class="ways-mark" x="233" y="104" width="8" height="8"/>
  <path class="ways-mark" d="M227 63 L231.5 71.6 L222.5 71.6 z"/>
  <rect class="ways-mark" x="253" y="84" width="8" height="8"/>
  <rect class="ways-mark" x="263" y="104" width="8" height="8"/>
  <circle class="ways-new" cx="217" cy="88" r="4"/>
  <text class="fig-note" x="211" y="104" text-anchor="end">new</text>
  <path class="fig-line" d="M140 88 H160" marker-end="url(#ways-arrow)" data-to="ways-p01"/>
  <text class="fig-note" x="73" y="148" text-anchor="middle">only stores</text>
  <text class="fig-note" x="227" y="148" text-anchor="middle">compares with all</text>
  <text class="fig-text" x="8" y="176">model-based</text>
  <text class="fig-note" x="90.6" y="176">keeps only the line</text>
  <rect class="fig-box" id="ways-p10" x="8" y="184" width="130" height="92" rx="4"/>
  <path class="fig-line fig-focus ways-edge" d="M33 270 L113 190"/>
  <path class="ways-mark" d="M43 195.1 L47.5 203.6 L38.5 203.6 z"/>
  <path class="ways-mark" d="M53 215.1 L57.5 223.6 L48.5 223.6 z"/>
  <rect class="ways-mark" x="79" y="246" width="8" height="8"/>
  <path class="ways-mark" d="M73 205.1 L77.5 213.6 L68.5 213.6 z"/>
  <rect class="ways-mark" x="99" y="226" width="8" height="8"/>
  <rect class="ways-mark" x="109" y="246" width="8" height="8"/>
  <rect class="fig-box" id="ways-p11" x="162" y="184" width="130" height="92" rx="4"/>
  <path class="ways-kept" d="M187 270 L267 190"/>
  <circle class="ways-new" cx="217" cy="230" r="4"/>
  <text class="fig-note" x="211" y="224" text-anchor="end">new</text>
  <path class="fig-line" d="M140 230 H160" marker-end="url(#ways-arrow)" data-to="ways-p11"/>
  <text class="fig-note" x="73" y="290" text-anchor="middle">finds the line</text>
  <text class="fig-note" x="227" y="290" text-anchor="middle">checks its side</text>
</svg>
```

```html figure=neighbours
<svg viewBox="0 0 300 232" role="img" aria-label="Six samples with feature 1 across and feature 2 up. Triangles A at (2, 7), B at (3, 5) and D at (5, 6); squares C at (6, 2), E at (8, 4) and F at (9, 2). The new sample, a hollow dot at (4, 4) labelled new, is joined to each by a line, and each is labelled with its distance to the new sample: A 3.61, B 1.41, C 2.83, D 2.24, E 4.00, F 5.39.">
  <style>.neighbours-mark { fill: var(--bg); stroke: var(--fg); } .neighbours-new { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M36 14 V196 H262"/>
  <path class="fig-line" d="M58 196 V200 M80 196 V200 M102 196 V200 M124 196 V200 M146 196 V200 M168 196 V200 M190 196 V200 M212 196 V200 M234 196 V200 M256 196 V200 M32 174 H36 M32 152 H36 M32 130 H36 M32 108 H36 M32 86 H36 M32 64 H36 M32 42 H36 M32 20 H36"/>
  <text class="fig-note" x="36" y="210" text-anchor="middle">0</text>
  <text class="fig-note" x="80" y="210" text-anchor="middle">2</text>
  <text class="fig-note" x="124" y="210" text-anchor="middle">4</text>
  <text class="fig-note" x="168" y="210" text-anchor="middle">6</text>
  <text class="fig-note" x="212" y="210" text-anchor="middle">8</text>
  <text class="fig-note" x="256" y="210" text-anchor="middle">10</text>
  <text class="fig-note" x="30" y="156" text-anchor="end">2</text>
  <text class="fig-note" x="30" y="112" text-anchor="end">4</text>
  <text class="fig-note" x="30" y="68" text-anchor="end">6</text>
  <text class="fig-note" x="30" y="24" text-anchor="end">8</text>
  <text class="fig-note" x="262" y="226" text-anchor="end">feature 1</text>
  <text class="fig-note" x="44" y="12">feature 2</text>
  <path class="fig-line fig-focus" d="M124 108 L80 42 M124 108 L102 86 M124 108 L168 152 M124 108 L146 64 M124 108 L212 108 M124 108 L234 152"/>
  <path class="neighbours-mark" d="M80 36.5 L85 46 L75 46 z"/>
  <path class="neighbours-mark" d="M102 80.5 L107 90 L97 90 z"/>
  <rect class="neighbours-mark" x="163.5" y="147.5" width="9" height="9"/>
  <path class="neighbours-mark" d="M146 58.5 L151 68 L141 68 z"/>
  <rect class="neighbours-mark" x="207.5" y="103.5" width="9" height="9"/>
  <rect class="neighbours-mark" x="229.5" y="147.5" width="9" height="9"/>
  <text class="fig-note" x="88" y="46">A</text>
  <text class="fig-text" x="98" y="46">3.61</text>
  <text class="fig-note" x="62" y="90" text-anchor="end">B</text>
  <text class="fig-text" x="92" y="90" text-anchor="end">1.41</text>
  <text class="fig-note" x="152" y="172" text-anchor="middle">C</text>
  <text class="fig-text" x="176" y="172" text-anchor="middle">2.83</text>
  <text class="fig-note" x="154" y="68">D</text>
  <text class="fig-text" x="164" y="68">2.24</text>
  <text class="fig-note" x="220" y="112">E</text>
  <text class="fig-text" x="230" y="112">4.00</text>
  <text class="fig-note" x="242" y="156">F</text>
  <text class="fig-text" x="252" y="156">5.39</text>
  <circle class="neighbours-new" cx="124" cy="108" r="4.5"/>
  <text class="fig-note" x="118" y="128" text-anchor="end">new (4, 4)</text>
</svg>
```

```html figure=vote
<svg viewBox="0 0 300 92" role="img" aria-label="The six samples placed along a line by their distance to the new sample, from 0 to 6: B 1.41, D 2.24, C 2.83, A 3.61, E 4.00, F 5.39. A dashed line after C marks off the three nearest, B, D and C, two triangles and a square; A, E and F get no vote.">
  <style>.vote-mark { fill: var(--bg); stroke: var(--fg); } .vote-near { fill: var(--accent); stroke: var(--accent); } .vote-cut { stroke-dasharray: 3 3; }</style>
  <path class="fig-line" d="M20 56 H284"/>
  <path class="fig-line" d="M20 56 V60 M64 56 V60 M108 56 V60 M152 56 V60 M196 56 V60 M240 56 V60 M284 56 V60"/>
  <text class="fig-note" x="20" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="64" y="72" text-anchor="middle">1</text>
  <text class="fig-note" x="108" y="72" text-anchor="middle">2</text>
  <text class="fig-note" x="152" y="72" text-anchor="middle">3</text>
  <text class="fig-note" x="196" y="72" text-anchor="middle">4</text>
  <text class="fig-note" x="240" y="72" text-anchor="middle">5</text>
  <text class="fig-note" x="284" y="72" text-anchor="middle">6</text>
  <text class="fig-note" x="284" y="88" text-anchor="end">distance to the new sample</text>
  <path class="fig-line vote-cut" d="M161.5 18 V56"/>
  <path class="vote-near" d="M82.2 38.5 L87.2 48 L77.2 48 z"/>
  <text class="fig-text" x="82.2" y="30" text-anchor="middle">B</text>
  <path class="vote-near" d="M118.4 38.5 L123.4 48 L113.4 48 z"/>
  <text class="fig-text" x="118.4" y="30" text-anchor="middle">D</text>
  <rect class="vote-near" x="140" y="39.5" width="9" height="9"/>
  <text class="fig-text" x="144.5" y="30" text-anchor="middle">C</text>
  <path class="vote-mark" d="M178.6 38.5 L183.6 48 L173.6 48 z"/>
  <text class="fig-note" x="178.6" y="30" text-anchor="middle">A</text>
  <rect class="vote-mark" x="191.5" y="39.5" width="9" height="9"/>
  <text class="fig-note" x="196" y="30" text-anchor="middle">E</text>
  <rect class="vote-mark" x="252.4" y="39.5" width="9" height="9"/>
  <text class="fig-note" x="256.9" y="30" text-anchor="middle">F</text>
  <text class="fig-text" x="113.3" y="14" text-anchor="middle">3 nearest</text>
  <text class="fig-note" x="217.8" y="14" text-anchor="middle">no vote</text>
</svg>
```

```html figure=boundary
<svg viewBox="0 0 300 232" role="img" aria-label="The same six samples and the new sample, a hollow dot at (4, 4), with a straight line from (1, 0) up to (9, 8). The triangles A, B and D and the new sample lie above and to the left of it, on the triangle side. The squares C, E and F lie below and to the right, on the square side.">
  <style>.boundary-mark { fill: var(--bg); stroke: var(--fg); } .boundary-new { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .boundary-edge { stroke-width: 1.5; }</style>
  <path class="fig-line" d="M36 14 V196 H262"/>
  <path class="fig-line" d="M58 196 V200 M80 196 V200 M102 196 V200 M124 196 V200 M146 196 V200 M168 196 V200 M190 196 V200 M212 196 V200 M234 196 V200 M256 196 V200 M32 174 H36 M32 152 H36 M32 130 H36 M32 108 H36 M32 86 H36 M32 64 H36 M32 42 H36 M32 20 H36"/>
  <text class="fig-note" x="36" y="210" text-anchor="middle">0</text>
  <text class="fig-note" x="80" y="210" text-anchor="middle">2</text>
  <text class="fig-note" x="124" y="210" text-anchor="middle">4</text>
  <text class="fig-note" x="168" y="210" text-anchor="middle">6</text>
  <text class="fig-note" x="212" y="210" text-anchor="middle">8</text>
  <text class="fig-note" x="256" y="210" text-anchor="middle">10</text>
  <text class="fig-note" x="30" y="156" text-anchor="end">2</text>
  <text class="fig-note" x="30" y="112" text-anchor="end">4</text>
  <text class="fig-note" x="30" y="68" text-anchor="end">6</text>
  <text class="fig-note" x="30" y="24" text-anchor="end">8</text>
  <text class="fig-note" x="262" y="226" text-anchor="end">feature 1</text>
  <text class="fig-note" x="44" y="12">feature 2</text>
  <path class="fig-line fig-focus boundary-edge" d="M58 196 L234 20"/>
  <text class="fig-text" x="240" y="24">boundary</text>
  <text class="fig-note" x="104" y="28">triangle side</text>
  <text class="fig-note" x="256" y="188" text-anchor="end">square side</text>
  <path class="boundary-mark" d="M80 36.5 L85 46 L75 46 z"/>
  <path class="boundary-mark" d="M102 80.5 L107 90 L97 90 z"/>
  <rect class="boundary-mark" x="163.5" y="147.5" width="9" height="9"/>
  <path class="boundary-mark" d="M146 58.5 L151 68 L141 68 z"/>
  <rect class="boundary-mark" x="207.5" y="103.5" width="9" height="9"/>
  <rect class="boundary-mark" x="229.5" y="147.5" width="9" height="9"/>
  <text class="fig-note" x="88" y="46">A</text>
  <text class="fig-note" x="94" y="90" text-anchor="end">B</text>
  <text class="fig-note" x="176" y="156">C</text>
  <text class="fig-note" x="154" y="68">D</text>
  <text class="fig-note" x="220" y="112">E</text>
  <text class="fig-note" x="242" y="156">F</text>
  <circle class="boundary-new" cx="124" cy="108" r="4.5"/>
  <text class="fig-note" x="118" y="128" text-anchor="end">new (4, 4)</text>
</svg>
```

```html figure=shapes
<svg viewBox="0 0 300 144" role="img" aria-label="Two panels with the same six samples, three triangles to the upper left and three squares to the lower right. Left, from a learning algorithm that draws straight lines: a straight boundary between them. Right, from one that draws curves: a curved boundary that also puts every sample on its own side, but runs lower on the left.">
  <style>.shapes-mark { fill: var(--bg); stroke: var(--fg); } .shapes-edge { stroke-width: 1.5; }</style>
  <rect class="fig-box" x="8" y="8" width="138" height="112" rx="4"/>
  <path class="fig-line fig-focus shapes-edge" d="M29 112 L125 16"/>
  <path class="shapes-mark" d="M41 22.5 L46 32 L36 32 z"/>
  <path class="shapes-mark" d="M53 46.5 L58 56 L48 56 z"/>
  <rect class="shapes-mark" x="84.5" y="83.5" width="9" height="9"/>
  <path class="shapes-mark" d="M77 34.5 L82 44 L72 44 z"/>
  <rect class="shapes-mark" x="108.5" y="59.5" width="9" height="9"/>
  <rect class="shapes-mark" x="120.5" y="83.5" width="9" height="9"/>
  <rect class="fig-box" x="154" y="8" width="138" height="112" rx="4"/>
  <path class="fig-line fig-focus shapes-edge" d="M163 75 L166 76.4 L169 77.6 L172 78.5 L175 79.4 L178 80 L181 80.4 L184 80.7 L187 80.8 L190 80.7 L193 80.4 L196 80 L199 79.4 L202 78.5 L205 77.6 L208 76.4 L211 75 L214 73.5 L217 71.8 L220 69.9 L223 67.8 L226 65.6 L229 63.2 L232 60.6 L235 57.8 L238 54.8 L241 51.6 L244 48.3 L247 44.8 L250 41.1 L253 37.2 L256 33.2 L259 29 L262 24.6 L265 20 L267.5 16"/>
  <path class="shapes-mark" d="M187 22.5 L192 32 L182 32 z"/>
  <path class="shapes-mark" d="M199 46.5 L204 56 L194 56 z"/>
  <rect class="shapes-mark" x="230.5" y="83.5" width="9" height="9"/>
  <path class="shapes-mark" d="M223 34.5 L228 44 L218 44 z"/>
  <rect class="shapes-mark" x="254.5" y="59.5" width="9" height="9"/>
  <rect class="shapes-mark" x="266.5" y="83.5" width="9" height="9"/>
  <text class="fig-text" x="77" y="136" text-anchor="middle">line algorithm</text>
  <text class="fig-text" x="223" y="136" text-anchor="middle">curve algorithm</text>
</svg>
```

```html figure=params
<svg viewBox="0 0 300 224" role="img" aria-label="Three small plots, one above the other. First, the boundary minus x1 plus x2 plus 1 equals 0. Second, b changed from 1 to 4: the line moves down and to the right and keeps its slope; the first line is shown dashed. Third, w1 changed from minus 1 to minus 2: the line turns and is steeper; the first line is shown dashed.">
  <style>.params-edge { stroke-width: 1.5; } .params-old { stroke-dasharray: 3 3; }</style>
  <rect class="fig-box" x="8" y="8" width="96" height="64" rx="4"/>
  <path class="fig-line fig-focus params-edge" d="M28 68 L84 12"/>
  <text class="fig-text" x="118" y="36">as learned</text>
  <text class="fig-note" x="118" y="54">-x1 + x2 + 1 = 0</text>
  <rect class="fig-box" x="8" y="80" width="96" height="64" rx="4"/>
  <path class="fig-line params-old" d="M28 140 L84 84"/>
  <path class="fig-line fig-focus params-edge" d="M49 140 L91 98"/>
  <text class="fig-text" x="118" y="108">b: moves</text>
  <text class="fig-note" x="118" y="126">-x1 + x2 + 4 = 0</text>
  <rect class="fig-box" x="8" y="152" width="96" height="64" rx="4"/>
  <path class="fig-line params-old" d="M28 212 L84 156"/>
  <path class="fig-line fig-focus params-edge" d="M24.5 212 L52.5 156"/>
  <text class="fig-text" x="118" y="180">w1: turns</text>
  <text class="fig-note" x="118" y="198">-2x1 + x2 + 1 = 0</text>
</svg>
```

```html figure=signs
<svg viewBox="0 0 300 232" role="img" aria-label="The same six samples and the boundary line, each labelled with its letter and the value of minus x1 plus x2 plus 1: A 6, B 3, D 2 and the new sample 1, all positive, on the triangle side; C minus 3, E minus 3 and F minus 6, all negative, on the square side. A label points to the line: 0 on the line.">
  <style>.signs-mark { fill: var(--bg); stroke: var(--fg); } .signs-new { fill: var(--bg); stroke: var(--fg); stroke-width: 1.5; } .signs-edge { stroke-width: 1.5; }</style>
  <path class="fig-line" d="M36 14 V196 H262"/>
  <path class="fig-line" d="M58 196 V200 M80 196 V200 M102 196 V200 M124 196 V200 M146 196 V200 M168 196 V200 M190 196 V200 M212 196 V200 M234 196 V200 M256 196 V200 M32 174 H36 M32 152 H36 M32 130 H36 M32 108 H36 M32 86 H36 M32 64 H36 M32 42 H36 M32 20 H36"/>
  <text class="fig-note" x="36" y="210" text-anchor="middle">0</text>
  <text class="fig-note" x="80" y="210" text-anchor="middle">2</text>
  <text class="fig-note" x="124" y="210" text-anchor="middle">4</text>
  <text class="fig-note" x="168" y="210" text-anchor="middle">6</text>
  <text class="fig-note" x="212" y="210" text-anchor="middle">8</text>
  <text class="fig-note" x="256" y="210" text-anchor="middle">10</text>
  <text class="fig-note" x="30" y="156" text-anchor="end">2</text>
  <text class="fig-note" x="30" y="112" text-anchor="end">4</text>
  <text class="fig-note" x="30" y="68" text-anchor="end">6</text>
  <text class="fig-note" x="30" y="24" text-anchor="end">8</text>
  <text class="fig-note" x="262" y="226" text-anchor="end">feature 1</text>
  <text class="fig-note" x="44" y="12">feature 2</text>
  <path class="fig-line fig-focus signs-edge" d="M58 196 L234 20"/>
  <text class="fig-note" x="96" y="28">positive: triangle</text>
  <text class="fig-note" x="256" y="188" text-anchor="end">negative: square</text>
  <path class="fig-line" d="M144 129 L132 122"/>
  <text class="fig-text" x="146" y="136">0 on the line</text>
  <path class="signs-mark" d="M80 36.5 L85 46 L75 46 z"/>
  <path class="signs-mark" d="M102 80.5 L107 90 L97 90 z"/>
  <rect class="signs-mark" x="163.5" y="147.5" width="9" height="9"/>
  <path class="signs-mark" d="M146 58.5 L151 68 L141 68 z"/>
  <rect class="signs-mark" x="207.5" y="103.5" width="9" height="9"/>
  <rect class="signs-mark" x="229.5" y="147.5" width="9" height="9"/>
  <text class="fig-note" x="88" y="46">A</text>
  <text class="fig-text" x="98.6" y="46">+6</text>
  <text class="fig-note" x="68.2" y="90">B</text>
  <text class="fig-text" x="78.8" y="90">+3</text>
  <text class="fig-note" x="176" y="156">C</text>
  <text class="fig-text" x="186.6" y="156">-3</text>
  <text class="fig-note" x="154" y="68">D</text>
  <text class="fig-text" x="164.6" y="68">+2</text>
  <text class="fig-note" x="220" y="112">E</text>
  <text class="fig-text" x="230.6" y="112">-3</text>
  <text class="fig-note" x="242" y="156">F</text>
  <text class="fig-text" x="252.6" y="156">-6</text>
  <circle class="signs-new" cx="124" cy="108" r="4.5"/>
  <text class="fig-note" x="81" y="128">new</text>
  <text class="fig-text" x="104.8" y="128">+1</text>
</svg>
```

```html figure=disagree
<svg viewBox="0 0 300 268" role="img" aria-label="The 22 samples of the demo with feature 1 from 0 to 10 across and feature 2 from 0 to 9 up, and the straight boundary from (1, 0) to (10, 9). A shaded strip along the line, broken in a few places, marks where the vote of the three nearest samples and the boundary give different answers; it is widest around the two triangles among the squares, near (7.5, 5.5), and near the two ends of the line. Around the one square among the triangles, at (1.8, 6.6), nothing is shaded. The three samples on the wrong side of the line, the two triangles and that square, are filled.">
  <style>.disagree-mark { fill: var(--bg); stroke: var(--fg); } .disagree-edge { stroke-width: 1.5; } .disagree-shade { fill: var(--accent); fill-opacity: 0.24; stroke: none; } .disagree-wrong { fill: var(--accent); stroke: var(--accent); }</style>
  <path class="disagree-shade" d="M56 229.6 H96.8 V232 H56 z M58.4 227.2 H99.2 V229.6 H58.4 z M60.8 224.8 H99.2 V227.2 H60.8 z M63.2 222.4 H99.2 V224.8 H63.2 z M65.6 220 H99.2 V222.4 H65.6 z M68 217.6 H99.2 V220 H68 z M70.4 215.2 H101.6 V217.6 H70.4 z M72.8 212.8 H101.6 V215.2 H72.8 z M75.2 210.4 H101.6 V212.8 H75.2 z M77.6 208 H101.6 V210.4 H77.6 z M80 205.6 H104 V208 H80 z M84.8 203.2 H104 V205.6 H84.8 z M84.8 200.8 H104 V203.2 H84.8 z M87.2 198.4 H104 V200.8 H87.2 z M89.6 196 H104 V198.4 H89.6 z M92 193.6 H106.4 V196 H92 z M94.4 191.2 H106.4 V193.6 H94.4 z M96.8 188.8 H106.4 V191.2 H96.8 z M99.2 186.4 H106.4 V188.8 H99.2 z M101.6 184 H108.8 V186.4 H101.6 z M104 181.6 H108.8 V184 H104 z M106.4 179.2 H108.8 V181.6 H106.4 z M108.8 176.8 H111.2 V179.2 H108.8 z M111.2 174.4 H113.6 V176.8 H111.2 z M113.6 172 H116 V174.4 H113.6 z M116 169.6 H118.4 V172 H116 z M118.4 164.8 H120.8 V167.2 H118.4 z M118.4 162.4 H123.2 V164.8 H118.4 z M118.4 160 H125.6 V162.4 H118.4 z M118.4 157.6 H130.4 V160 H118.4 z M116 155.2 H130.4 V157.6 H116 z M118.4 152.8 H132.8 V155.2 H118.4 z M118.4 150.4 H132.8 V152.8 H118.4 z M135.2 150.4 H147.2 V152.8 H135.2 z M137.6 148 H149.6 V150.4 H137.6 z M142.4 145.6 H152 V148 H142.4 z M142.4 143.2 H154.4 V145.6 H142.4 z M144.8 140.8 H154.4 V143.2 H144.8 z M147.2 138.4 H156.8 V140.8 H147.2 z M149.6 136 H156.8 V138.4 H149.6 z M152 133.6 H168.8 V136 H152 z M154.4 131.2 H173.6 V133.6 H154.4 z M156.8 128.8 H176 V131.2 H156.8 z M159.2 126.4 H178.4 V128.8 H159.2 z M161.6 124 H180.8 V126.4 H161.6 z M164 121.6 H183.2 V124 H164 z M188 121.6 H202.4 V124 H188 z M166.4 119.2 H207.2 V121.6 H166.4 z M168.8 116.8 H209.6 V119.2 H168.8 z M171.2 114.4 H231.2 V116.8 H171.2 z M173.6 112 H233.6 V114.4 H173.6 z M176 109.6 H238.4 V112 H176 z M178.4 107.2 H243.2 V109.6 H178.4 z M180.8 104.8 H240.8 V107.2 H180.8 z M183.2 102.4 H238.4 V104.8 H183.2 z M185.6 100 H236 V102.4 H185.6 z M188 97.6 H233.6 V100 H188 z M190.4 95.2 H231.2 V97.6 H190.4 z M192.8 92.8 H228.8 V95.2 H192.8 z M195.2 90.4 H228.8 V92.8 H195.2 z M197.6 88 H226.4 V90.4 H197.6 z M200 85.6 H224 V88 H200 z M202.4 83.2 H224 V85.6 H202.4 z M204.8 80.8 H226.4 V83.2 H204.8 z M207.2 78.4 H226.4 V80.8 H207.2 z M209.6 76 H226.4 V78.4 H209.6 z M212 73.6 H226.4 V76 H212 z M214.4 71.2 H226.4 V73.6 H214.4 z M216.8 68.8 H226.4 V71.2 H216.8 z M219.2 66.4 H226.4 V68.8 H219.2 z M221.6 64 H224 V66.4 H221.6 z M224 59.2 H226.4 V61.6 H224 z M224 56.8 H228.8 V59.2 H224 z M224 54.4 H233.6 V56.8 H224 z M221.6 52 H233.6 V54.4 H221.6 z M219.2 49.6 H236 V52 H219.2 z M214.4 47.2 H238.4 V49.6 H214.4 z M212 44.8 H240.8 V47.2 H212 z M209.6 42.4 H245.6 V44.8 H209.6 z M204.8 40 H245.6 V42.4 H204.8 z M202.4 37.6 H248 V40 H202.4 z M200 35.2 H250.4 V37.6 H200 z M200 32.8 H252.8 V35.2 H200 z M200 30.4 H255.2 V32.8 H200 z M202.4 28 H257.6 V30.4 H202.4 z M202.4 25.6 H260 V28 H202.4 z M202.4 23.2 H262.4 V25.6 H202.4 z M202.4 20.8 H264.8 V23.2 H202.4 z M204.8 18.4 H267.2 V20.8 H204.8 z M204.8 16 H269.6 V18.4 H204.8 z"/>
  <path class="fig-line" d="M32 12 V232 H278"/>
  <path class="fig-line" d="M56 232 V236 M80 232 V236 M104 232 V236 M128 232 V236 M152 232 V236 M176 232 V236 M200 232 V236 M224 232 V236 M248 232 V236 M272 232 V236 M28 208 H32 M28 184 H32 M28 160 H32 M28 136 H32 M28 112 H32 M28 88 H32 M28 64 H32 M28 40 H32 M28 16 H32"/>
  <text class="fig-note" x="32" y="248" text-anchor="middle">0</text>
  <text class="fig-note" x="80" y="248" text-anchor="middle">2</text>
  <text class="fig-note" x="128" y="248" text-anchor="middle">4</text>
  <text class="fig-note" x="176" y="248" text-anchor="middle">6</text>
  <text class="fig-note" x="224" y="248" text-anchor="middle">8</text>
  <text class="fig-note" x="272" y="248" text-anchor="middle">10</text>
  <text class="fig-note" x="26" y="188" text-anchor="end">2</text>
  <text class="fig-note" x="26" y="140" text-anchor="end">4</text>
  <text class="fig-note" x="26" y="92" text-anchor="end">6</text>
  <text class="fig-note" x="26" y="44" text-anchor="end">8</text>
  <text class="fig-note" x="278" y="264" text-anchor="end">feature 1</text>
  <text class="fig-note" x="40" y="10">feature 2</text>
  <path class="fig-line fig-focus disagree-edge" d="M56 232 L272 16"/>
  <path class="disagree-mark" d="M80 58.5 L85 68 L75 68 z"/>
  <path class="disagree-mark" d="M104 106.5 L109 116 L99 116 z"/>
  <path class="disagree-mark" d="M152 82.5 L157 92 L147 92 z"/>
  <rect class="disagree-mark" x="171.5" y="179.5" width="9" height="9"/>
  <rect class="disagree-mark" x="219.5" y="131.5" width="9" height="9"/>
  <rect class="disagree-mark" x="243.5" y="179.5" width="9" height="9"/>
  <path class="disagree-mark" d="M56 34.5 L61 44 L51 44 z"/>
  <path class="disagree-mark" d="M56 87.3 L61 96.8 L51 96.8 z"/>
  <path class="disagree-mark" d="M104 29.7 L109 39.2 L99 39.2 z"/>
  <path class="disagree-mark" d="M140 46.5 L145 56 L135 56 z"/>
  <path class="disagree-mark" d="M188 29.7 L193 39.2 L183 39.2 z"/>
  <path class="disagree-mark" d="M46.4 149.7 L51.4 159.2 L41.4 159.2 z"/>
  <path class="disagree-mark" d="M60.8 183.3 L65.8 192.8 L55.8 192.8 z"/>
  <path class="disagree-wrong" d="M209.6 104.1 L214.6 113.6 L204.6 113.6 z"/>
  <path class="disagree-wrong" d="M224 89.7 L229 99.2 L219 99.2 z"/>
  <rect class="disagree-mark" x="195.5" y="208.3" width="9" height="9"/>
  <rect class="disagree-mark" x="243.5" y="71.5" width="9" height="9"/>
  <rect class="disagree-mark" x="257.9" y="35.5" width="9" height="9"/>
  <rect class="disagree-mark" x="133.1" y="213.1" width="9" height="9"/>
  <rect class="disagree-mark" x="205.1" y="157.9" width="9" height="9"/>
  <rect class="disagree-mark" x="231.5" y="107.5" width="9" height="9"/>
  <rect class="disagree-wrong" x="70.7" y="69.1" width="9" height="9"/>
  <text class="fig-note" x="84" y="81.6">agree</text>
  <path class="fig-line" d="M163.6 138 L190.4 114.4"/>
  <text class="fig-note" x="157.6" y="150">differ</text>
</svg>
```

```html figure=mixed
<svg viewBox="0 0 300 296" role="img" aria-label="Three ways to deal with mixed classes. Accept mistakes: a straight line between triangles and squares, with one triangle among the squares left on the wrong side. A curve: four triangles in a group surrounded by squares, with a closed curve drawn round the group. Add a feature: on feature 1 alone the triangles and squares overlap along one line; with feature 2 added the same samples spread apart, and a sloping line that uses both features separates them; feature 2 alone would not.">
  <style>.mixed-mark { fill: var(--bg); stroke: var(--fg); } .mixed-wrong { fill: var(--accent); stroke: var(--accent); } .mixed-edge { stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="14">accept mistakes</text>
  <rect class="fig-box" x="8" y="22" width="138" height="90" rx="4"/>
  <path class="fig-line fig-focus mixed-edge" d="M29 108 L113 24"/>
  <path class="mixed-mark" d="M35 36.5 L40 46 L30 46 z"/>
  <path class="mixed-mark" d="M47 60.5 L52 70 L42 70 z"/>
  <path class="mixed-mark" d="M59 30.5 L64 40 L54 40 z"/>
  <path class="mixed-mark" d="M77 36.5 L82 46 L72 46 z"/>
  <path class="mixed-mark" d="M29 78.5 L34 88 L24 88 z"/>
  <rect class="mixed-mark" x="84.5" y="89.1" width="9" height="9"/>
  <rect class="mixed-mark" x="110.9" y="65.1" width="9" height="9"/>
  <rect class="mixed-mark" x="120.5" y="93.9" width="9" height="9"/>
  <rect class="mixed-mark" x="115.7" y="36.3" width="9" height="9"/>
  <path class="mixed-wrong" d="M103.4 76.1 L108.4 85.6 L98.4 85.6 z"/>
  <text class="fig-note" x="77" y="126" text-anchor="middle">1 on the wrong side</text>
  <text class="fig-text" x="154" y="14">a curve</text>
  <rect class="fig-box" x="154" y="22" width="138" height="90" rx="4"/>
  <ellipse class="fig-line fig-focus mixed-edge" cx="223" cy="68.4" rx="31.2" ry="24"/>
  <path class="mixed-mark" d="M211 64.1 L216 73.6 L206 73.6 z"/>
  <path class="mixed-mark" d="M223 49.7 L228 59.2 L218 59.2 z"/>
  <path class="mixed-mark" d="M235 61.7 L240 71.2 L230 71.2 z"/>
  <path class="mixed-mark" d="M223 76.1 L228 85.6 L218 85.6 z"/>
  <rect class="mixed-mark" x="176.5" y="89.1" width="9" height="9"/>
  <rect class="mixed-mark" x="177.7" y="36.3" width="9" height="9"/>
  <rect class="mixed-mark" x="261.7" y="33.9" width="9" height="9"/>
  <rect class="mixed-mark" x="264.1" y="89.1" width="9" height="9"/>
  <rect class="mixed-mark" x="218.5" y="26.7" width="9" height="9"/>
  <rect class="mixed-mark" x="218.5" y="98.7" width="9" height="9"/>
  <rect class="mixed-mark" x="172.9" y="62.7" width="9" height="9"/>
  <rect class="mixed-mark" x="264.1" y="62.7" width="9" height="9"/>
  <text class="fig-note" x="223" y="126" text-anchor="middle">goes round a group</text>
  <text class="fig-text" x="8" y="154">add a feature</text>
  <path class="fig-line" d="M12 192 H288"/>
  <path class="mixed-mark" d="M56.2 180.5 L61.2 190 L51.2 190 z"/>
  <path class="mixed-mark" d="M96.4 180.5 L101.4 190 L91.4 190 z"/>
  <path class="mixed-mark" d="M128.6 180.5 L133.6 190 L123.6 190 z"/>
  <path class="mixed-mark" d="M163.4 180.5 L168.4 190 L158.4 190 z"/>
  <path class="mixed-mark" d="M190.2 180.5 L195.2 190 L185.2 190 z"/>
  <rect class="mixed-mark" x="105.3" y="181.5" width="9" height="9"/>
  <rect class="mixed-mark" x="145.5" y="181.5" width="9" height="9"/>
  <rect class="mixed-mark" x="172.3" y="181.5" width="9" height="9"/>
  <rect class="mixed-mark" x="212.5" y="181.5" width="9" height="9"/>
  <rect class="mixed-mark" x="239.3" y="181.5" width="9" height="9"/>
  <text class="fig-note" x="8" y="170">feature 1 alone: mixed</text>
  <rect class="fig-box" x="8" y="202" width="284" height="72" rx="4"/>
  <path class="fig-line fig-focus mixed-edge" d="M12 259 L288 217.8"/>
  <path class="mixed-mark" d="M56.2 235.3 L61.2 244.8 L51.2 244.8 z"/>
  <path class="mixed-mark" d="M96.4 224.1 L101.4 233.6 L91.4 233.6 z"/>
  <path class="mixed-mark" d="M128.6 227.3 L133.6 236.8 L123.6 236.8 z"/>
  <path class="mixed-mark" d="M163.4 219.3 L168.4 228.8 L158.4 228.8 z"/>
  <path class="mixed-mark" d="M190.2 216.1 L195.2 225.6 L185.2 225.6 z"/>
  <rect class="mixed-mark" x="105.3" y="250.7" width="9" height="9"/>
  <rect class="mixed-mark" x="145.5" y="242.7" width="9" height="9"/>
  <rect class="mixed-mark" x="172.3" y="239.5" width="9" height="9"/>
  <rect class="mixed-mark" x="212.5" y="233.1" width="9" height="9"/>
  <rect class="mixed-mark" x="239.3" y="229.9" width="9" height="9"/>
  <text class="fig-note" x="8" y="290">with feature 2 up: apart</text>
</svg>
```

```html figure=overfit
<svg viewBox="0 0 300 330" role="img" aria-label="Two panels with the same training samples: triangles to the upper left, squares to the lower right, one square among the triangles and one triangle among the squares. Two new samples with dashed outlines sit beside those two: a triangle beside the stray square, and a square beside the stray triangle. Top, straight: the line leaves the two stray samples on the wrong side and puts both new samples on the correct side. Bottom, overfitted: the boundary bends round each stray sample, so every training sample is on its own side, and both new samples fall inside the bends, on the wrong side.">
  <style>.overfit-mark { fill: var(--bg); stroke: var(--fg); } .overfit-wrong { fill: var(--accent); stroke: var(--accent); } .overfit-new { fill: none; stroke: var(--fg); stroke-dasharray: 2 2; } .overfit-newwrong { fill: var(--accent); fill-opacity: 0.55; stroke: var(--accent); stroke-dasharray: 2 2; } .overfit-edge { stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="14">Straight</text>
  <text class="fig-note" x="292" y="14" text-anchor="end">training 2 wrong, new 0 wrong</text>
  <rect class="fig-box" x="8" y="22" width="284" height="133.6" rx="4"/>
  <path class="fig-line fig-focus overfit-edge" d="M41.4 155.6 L258.6 22"/>
  <path class="overfit-mark" d="M33.1 40.3 L38.1 49.8 L28.1 49.8 z"/>
  <path class="overfit-mark" d="M66.5 32 L71.5 41.5 L61.5 41.5 z"/>
  <path class="overfit-mark" d="M49.8 77.9 L54.8 87.4 L44.8 87.4 z"/>
  <path class="overfit-mark" d="M91.5 52.8 L96.5 62.3 L86.5 62.3 z"/>
  <path class="overfit-mark" d="M133.3 33.6 L138.3 43.1 L128.3 43.1 z"/>
  <path class="overfit-mark" d="M33.1 115.5 L38.1 125 L28.1 125 z"/>
  <path class="overfit-mark" d="M64.8 108.8 L69.8 118.3 L59.8 118.3 z"/>
  <path class="overfit-mark" d="M170.9 40.3 L175.9 49.8 L165.9 49.8 z"/>
  <path class="overfit-mark" d="M124.9 65.4 L129.9 74.9 L119.9 74.9 z"/>
  <path class="overfit-mark" d="M216.8 25.3 L221.8 34.8 L211.8 34.8 z"/>
  <rect class="overfit-mark" x="254.1" y="134.4" width="9" height="9"/>
  <rect class="overfit-mark" x="212.3" y="121.9" width="9" height="9"/>
  <rect class="overfit-mark" x="270.8" y="76" width="9" height="9"/>
  <rect class="overfit-mark" x="183.1" y="142.8" width="9" height="9"/>
  <rect class="overfit-mark" x="241.6" y="96.9" width="9" height="9"/>
  <rect class="overfit-mark" x="145.5" y="134.4" width="9" height="9"/>
  <rect class="overfit-mark" x="214" y="77.6" width="9" height="9"/>
  <rect class="overfit-mark" x="279.1" y="38.4" width="9" height="9"/>
  <rect class="overfit-mark" x="103.7" y="142.8" width="9" height="9"/>
  <path class="overfit-wrong" d="M175.1 86.2 L180.1 95.7 L170.1 95.7 z"/>
  <rect class="overfit-wrong" x="95.4" y="96.9" width="9" height="9"/>
  <path class="overfit-new" d="M113.2 88.8 L118.2 98.3 L108.2 98.3 z"/>
  <rect class="overfit-new" x="155.5" y="99.4" width="9" height="9"/>
  <text class="fig-note" x="108.2" y="84.3" text-anchor="middle">new</text>
  <text class="fig-note" x="168" y="119.9">new</text>
  <text class="fig-text" x="8" y="188">Overfitted</text>
  <text class="fig-note" x="292" y="188" text-anchor="end">training 0 wrong, new 2 wrong</text>
  <rect class="fig-box" x="8" y="196" width="284" height="133.6" rx="4"/>
  <path class="fig-line fig-focus overfit-edge" d="M41.4 329.6L73.2 310.1C83.2 303.8 81.5 251.1 103.2 251.1C124.9 251.1 124.9 278.3 133.3 273.1L141.6 268C150.2 262.8 140 297.9 171.7 297.9C196.8 297.9 200 232 208.5 226.8L258.6 196"/>
  <path class="overfit-mark" d="M33.1 214.3 L38.1 223.8 L28.1 223.8 z"/>
  <path class="overfit-mark" d="M66.5 206 L71.5 215.5 L61.5 215.5 z"/>
  <path class="overfit-mark" d="M49.8 251.9 L54.8 261.4 L44.8 261.4 z"/>
  <path class="overfit-mark" d="M91.5 226.8 L96.5 236.3 L86.5 236.3 z"/>
  <path class="overfit-mark" d="M133.3 207.6 L138.3 217.1 L128.3 217.1 z"/>
  <path class="overfit-mark" d="M33.1 289.5 L38.1 299 L28.1 299 z"/>
  <path class="overfit-mark" d="M64.8 282.8 L69.8 292.3 L59.8 292.3 z"/>
  <path class="overfit-mark" d="M170.9 214.3 L175.9 223.8 L165.9 223.8 z"/>
  <path class="overfit-mark" d="M124.9 239.4 L129.9 248.9 L119.9 248.9 z"/>
  <path class="overfit-mark" d="M216.8 199.3 L221.8 208.8 L211.8 208.8 z"/>
  <rect class="overfit-mark" x="254.1" y="308.4" width="9" height="9"/>
  <rect class="overfit-mark" x="212.3" y="295.9" width="9" height="9"/>
  <rect class="overfit-mark" x="270.8" y="250" width="9" height="9"/>
  <rect class="overfit-mark" x="183.1" y="316.8" width="9" height="9"/>
  <rect class="overfit-mark" x="241.6" y="270.9" width="9" height="9"/>
  <rect class="overfit-mark" x="145.5" y="308.4" width="9" height="9"/>
  <rect class="overfit-mark" x="214" y="251.6" width="9" height="9"/>
  <rect class="overfit-mark" x="279.1" y="212.4" width="9" height="9"/>
  <rect class="overfit-mark" x="103.7" y="316.8" width="9" height="9"/>
  <path class="overfit-mark" d="M175.1 260.2 L180.1 269.7 L170.1 269.7 z"/>
  <rect class="overfit-mark" x="95.4" y="270.9" width="9" height="9"/>
  <path class="overfit-newwrong" d="M113.2 262.8 L118.2 272.3 L108.2 272.3 z"/>
  <rect class="overfit-newwrong" x="155.5" y="273.4" width="9" height="9"/>
</svg>
```
