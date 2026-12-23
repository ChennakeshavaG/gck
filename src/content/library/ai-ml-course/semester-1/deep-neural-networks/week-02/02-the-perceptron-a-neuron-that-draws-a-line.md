---
title: "The perceptron: a neuron that draws a line"
date: 2026-11-01
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "A single neuron with a step function splits data points with a straight line, enough to compute AND by hand."
---

A neuron takes inputs, multiplies each by a weight, adds the results together with a bias, and produces one number: the [weighted sum](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/01-from-brain-cell-to-artificial-neuron/) $z = w_1 x_1 + \dots + w_d x_d + b$, where $d$ is the number of inputs. The inputs come from the data. Learning can change only the weights and the bias.

That raises a question: what does changing them actually do? It turns out we can draw the answer. Each row of data becomes a point. For a neuron with two inputs, each setting of the weights and bias becomes a straight line among those points, and training moves the line. Add one more rule, turning $z$ into 0 or 1, and the neuron becomes a **perceptron**, already enough for simple logic such as AND.

## Every row is a point

A data set with two [features](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/) gives each row an $x_1$ and an $x_2$. Two numbers are the coordinates of a point in a plane. A hundred rows give a hundred points.

| $x_1$ | $x_2$ | $y$ |
| --- | --- | --- |
| 2 | 3 | 3 |
| 5 | 3 | 4 |
| 7 | 3 | 5 |

The first row is the point (2, 3). The label $y$ is not an axis; it goes with each point as a tag.

```figure
points
Three rows of data beside a plot of their three points, with the first row and its point highlighted. One axis per feature. The label y tags each point but is not an axis.
```

The space whose axes are the features is called the **feature space**. Three features give three axes, three dimensions. $d$ features give $d$ axes and $d$ dimensions. More than three cannot be drawn, but the idea works the same way: [each row is a point with $d$ coordinates](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/).

If you read a row into a `double[]` of length $d$ in Java, you already have that point.

## Learning is picking a line

Suppose the rows belong to two classes, drawn as triangles and squares. A straight line can often split them, though not always.

A neuron with two inputs produces one such line for each setting of $w_1$, $w_2$ and $b$ (why that is so comes later in this post). The same equation with different numbers gives different lines: one family of models.

Before looking at the figure below, here is a question: six lines are drawn through the same twelve points. Without reading the error above each panel, which line splits the shapes best?

```figure
candidates
Six small panels, each with the same twelve points, six triangles and six squares. Each panel draws one line, numbered in the order a search might try them. The side the line calls triangle is tinted. A point on the wrong side of its line is drawn as an outline. The error, the share of points wrong, is above each panel.
```

A search starts from random weights and a random bias, so the first line can be anywhere. Line 1 sits far to the left, putting all six squares on the wrong side. Each change of the parameters gives a new line. Lines 2 and 3 come closer. Line 4 splits the shapes exactly.

| Line | Wrong, of 12 | Error |
| --- | --- | --- |
| 1 | 6 | 0.50 |
| 2 | 4 | 0.33 |
| 3 | 2 | 0.17 |
| 4 | 0 | 0.00 |
| 5 | 1 | 0.08 |
| 6 | 3 | 0.25 |

A search that overshoots tips too far: lines 5 and 6 have rising error again. Eventually the search comes back to line 4, the line with the smallest error.

The error here is the [mean squared error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/):

$$
E = \frac{1}{N}
\sum_{i=1}^{N}
\left( \hat{y}_i - y_i \right)^2
$$

$N$ is the number of points. $y_i$ is the true class of point $i$: 1 for a triangle, 0 for a square. $\hat{y}_i$ is the class the line gives it, also 1 or 0.

Because every prediction and every true class is 0 or 1, the squared difference is 0 when the point is on the right side and 1 when it is on the wrong side. So the mean is simply the share of points on the wrong side. Line 2, for example: $4/12 = 0.33$. This simplification holds only because both values are restricted to 0 or 1.

The **objective of training** is to make the loss (the error $E$ here) as small as possible by changing the parameters, i.e. the weights and biases. That is true of every network in this course.

The inputs stay fixed: they are the data in which a pattern is being looked for. And a real learning algorithm does not try lines at random. It uses the error to work out which way to move each parameter.

## The perceptron

The **perceptron**, introduced by Frank Rosenblatt in 1958, is the simplest neuron with an activation function. It computes the weighted sum, then applies one rule:

$$
z = w_1 x_1 + w_2 x_2 + b
$$

$$
\hat{y} =
\begin{cases}
1 & \text{if } z \ge 0 \\
0 & \text{if } z < 0
\end{cases}
$$

$x_1$ and $x_2$ are the inputs. $w_1$ and $w_2$ are the weights. $b$ is the [bias, the weight on an input that is always 1](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/01-from-brain-cell-to-artificial-neuron/). $z$ is the weighted sum. $\hat{y}$ is the output. With $d$ inputs, there are $d$ products in the sum plus $b$, but the same rule applies.

```figure
perceptron
A perceptron drawn left to right. Inputs 1, x1 and x2 carry weights b, w1 and w2 into a node holding z. A highlighted box applies the step function. The output is y-hat. An arrow below points forward.
```

The rule is called the **step function**. It outputs 0 for every negative $z$, then jumps to 1 at $z = 0$ and stays there. When $z = 0$ exactly, it gives 1.

```figure
step
The step function plotted. Zero for every negative z, jumping to one at z equals zero. A hollow dot shows that zero is not reached at that point; a filled dot shows that the output is one.
```

An **activation function** is a function applied to the weighted sum before the value leaves the neuron. The step function is the perceptron's activation function. (A [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) covers activation functions in full.)

The step function is also called a **threshold**: it compares $z$ with a cut-off. Writing out the condition, $z \ge 0$ is the same as $w_1 x_1 + w_2 x_2 \ge -b$. So the bias sets the cut-off, and the rule can always cut at 0 without losing anything, because $b$ is free to be any number.

Because there are only two output values, a perceptron is a classifier with two classes. The classical perceptron writes those outputs as 1 and $-1$. Here we use 1 and 0, which suit logic gates. The weighted sum, the line, and the two sides are the same; only the names for the answers differ.

## The AND gate, by hand

A **logic gate** takes inputs that are each 0 or 1 and produces an output of 0 or 1. Its **truth table** lists the output for every combination of inputs. AND outputs 1 only when both inputs are 1:

| $(x_1, x_2)$ | $y$ | Class |
| --- | --- | --- |
| (0, 0) | 0 | $C_0$ |
| (0, 1) | 0 | $C_0$ |
| (1, 0) | 0 | $C_0$ |
| (1, 1) | 1 | $C_1$ |

Read as data, this is four rows, two features, one [label](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/). Output 0 is class $C_0$ (three rows), output 1 is class $C_1$ (one row). So this is [classification](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/) with two classes.

The task: find weights and a bias so that $\hat{y} = y$ on every row.

Take $w_1 = 1$, $w_2 = 1$, $b = -1.5$. These are picked by hand to test the perceptron, not random and not trained. For each row, we put its $x_1$ and $x_2$ into the sum. The input on the bias is always 1, so the bias adds $1 \times (-1.5)$ on every row.

```figure
androw
Row 4 going through the perceptron. Inputs are all 1. The weighted sum is 1 times 1 plus 1 times 1 plus 1 times negative 1.5, equal to 0.5. That is at least 0, so y-hat equals 1, which is AND of 1 and 1.
```

Here are all four rows, with $z = x_1 + x_2 - 1.5$:

| Row | $z$ | $\hat{y}$ and $y$ |
| --- | --- | --- |
| 1: (0, 0) | $-1.5$ | 0 and 0 |
| 2: (0, 1) | $-0.5$ | 0 and 0 |
| 3: (1, 0) | $-0.5$ | 0 and 0 |
| 4: (1, 1) | $0.5$ | 1 and 1 |

The step function turns three negative sums into 0 and one positive sum into 1. Comparing each $\hat{y}$ with the true $y$: all four agree. The error is 0, and this perceptron computes AND.

### Many weights work

Where do numbers like $w_1 = 1$, $w_2 = 1$, $b = -1.5$ come from? Write one condition per row, then find numbers that meet all four. Rows with $y = 0$ need $z < 0$, and the row with $y = 1$ needs $z \ge 0$:

| Row | $z$, and what AND needs |
| --- | --- |
| (0, 0) | $b < 0$ |
| (0, 1) | $w_2 + b < 0$ |
| (1, 0) | $w_1 + b < 0$ |
| (1, 1) | $w_1 + w_2 + b \ge 0$ |

For example, pick $b = -1$. That meets the first condition. Then $w_1 < 1$, $w_2 < 1$, and $w_1 + w_2 \ge 1$. Setting $w_1 = w_2 = 0.75$ meets all three. The sums become $-1$, $-0.25$, $-0.25$, $0.5$, and the outputs are 0, 0, 0, 1, the same as before.

Any setting that meets the four conditions computes AND.

You can also multiply all three numbers by the same positive constant: every $z$ is multiplied by that constant, every sign stays the same, and every output stays the same. So $w_1 = 10$, $w_2 = 10$, $b = -15$ also computes AND. (Multiplying by a negative number flips the signs, so that case is not covered by this reasoning.)

Picking weights by hand is testing. **Training** is the search for weights and a bias with which the rule is right on every row. The [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/) runs that search for NOT and OR.

### What was decided before any number

Before we tried a single number, we fixed the form. There are two inputs, so the sum has two weights and a bias. The answer is one of two classes, so the rule gives 0 or 1. Three classes would need a different output rule.

Is the cut-off at 0 chosen for the problem? No. The cut stays at 0 for every problem. Where the cut really falls is set by the bias.

The form is a **hypothesis**: a guess about what kind of function fits the data. Training then looks for numbers that make it fit. Sometimes no such numbers exist, as with XOR (covered in a [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/)). Then the form has to change.

## The line a perceptron draws

The output changes where $z$ changes sign. The border between the two answers is the set of points where $z = 0$.

For the AND weights, $x_1 + x_2 - 1.5 = 0$, which gives $x_1 + x_2 = 1.5$. That is a straight line through (1.5, 0) and (0, 1.5). On the side away from the origin, $z > 0$ and the perceptron says 1. On the side of the origin, $z < 0$ and it says 0. Points exactly on the line have $z = 0$, so the step gives 1. Which side is which holds for these particular weights, not for every perceptron. The second set of weights, 0.75, 0.75 and $-1$, gives another line, $x_1 + x_2 = 4/3$, dashed in the figure.

```figure
andline
The four corners of the AND table in the plane. A triangle at (1, 1) has output 1. Squares at the other three corners have output 0. The solid highlighted line from (1.5, 0) to (0, 1.5) separates them, with the tinted side holding only (1, 1). A dashed line from the second set of weights also separates the corners.
```

That border is the [**decision boundary**](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/): the border between the region called one class and the region called the other. For a perceptron, the decision boundary is the line $z = 0$.

Every perceptron with two inputs draws one straight line, as long as $w_1$ and $w_2$ are not both 0. The reason is that $w_1 x_1 + w_2 x_2 + b = 0$ is the [equation of a line](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/). If both weights are 0, then $z = b$ everywhere, every point gets the same answer, and there is no line.

To see the slope and intercept, solve for $x_2$ (which requires $w_2 \ne 0$):

$$
x_2 = -\frac{w_1}{w_2}\, x_1
       - \frac{b}{w_2}
$$

The ratio of the weights sets the tilt of the line. The bias divided by $w_2$ sets where it crosses the $x_2$ axis, at $-b/w_2$. This is the [bias as intercept](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/01-from-brain-cell-to-artificial-neuron/) once more.

When $w_2 = 0$ and $w_1 \ne 0$, there is no $x_2$ in the equation, and the boundary is a vertical line at $x_1 = -b/w_1$. For example, $w_1 = 1$, $w_2 = 0$, $b = -0.5$ gives the line $x_1 = 0.5$; the output depends on $x_1$ only.

With three inputs the boundary is a flat plane. With $d$ inputs it is a [hyperplane](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/). The same condition applies: the weights must not all be 0.

Whatever those weights are, one perceptron draws one straight boundary, never a bent one.

### Move the line yourself

The demo below shows a plot with the four corners of a truth table and the line $z = 0$. The tinted side is where the perceptron says 1. A triangle marks a row whose true output is 1; a square marks a row whose true output is 0. A corner the perceptron gets wrong has a red outline and is not filled. Beside the plot, a table shows $z$, $\hat{y}$ and $y$ for each row. Three sliders let you change $w_1$, $w_2$ and $b$, and buttons set the truth table to AND, OR, NAND, NOR or XOR. The reset button goes back to the start.

It starts on AND with $w_1 = w_2 = 1$ and $b = -0.5$, which gets rows 2 and 3 wrong (only 2 of 4 right).

Try this first: keep both weights at 1. Work out which values of $b$ fix AND, then check with the slider.

Then try OR (1 when at least one input is 1), NAND (1 unless both inputs are 1), and NOR (1 only when both inputs are 0). Find a setting for each. One setting for each gate is in the [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/).

Notice what the sliders do: moving $b$ slides the line without turning it. Moving one weight turns the line (when the other weight is not 0).

Last, try XOR: 1 when the two inputs differ. Try to get all four rows right.

```js canvas title="Move the line over the four corners" size=340x420 hide-code
// The four rows of a two-input truth table, and the true output of each gate.
var ROWS = [[0, 0], [0, 1], [1, 0], [1, 1]];
var GATES = {
  AND:  [0, 0, 0, 1],
  OR:   [0, 1, 1, 1],
  NAND: [1, 1, 1, 0],
  NOR:  [1, 0, 0, 0],
  XOR:  [0, 1, 1, 0],
};
var NAMES = ['AND', 'OR', 'NAND', 'NOR', 'XOR'];

// The starting state: AND, with a bias that gets two rows wrong.
var START = { gate: 'AND', w1: 1, w2: 1, b: -0.5 };
var gate, w1, w2, b;
function reset() { gate = START.gate; w1 = START.w1; w2 = START.w2; b = START.b; }
reset();

// Colours chosen for the dark canvas. Rows whose true output is 1 are blue
// triangles and rows whose true output is 0 orange squares, as classes are
// drawn across the course.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', OFF = '#4a4e5c';
var TRI = '#7895d8', SQ = '#f2a65a', GOOD = '#7ee787', BAD = '#ff4d6d';

// The plot: x1 and x2 from -0.5 to 1.5, in a square 160 units wide.
var PL = 14, PT = 12, PS = 160;
function px(x) { return PL + (x + 0.5) / 2 * PS; }
function py(y) { return PT + PS - (y + 0.5) / 2 * PS; }

// The perceptron: the weighted sum, then the step. Decimals such as 0.7 are not
// stored exactly, so the sum is rounded to 0.01: a sum of 0 is then exactly 0.
function zOf(p) { return Math.round((w1 * p[0] + w2 * p[1] + b) * 100) / 100; }
function step(z) { return z >= 0 ? 1 : 0; }

// Walk round the plot's four corners and keep the part where z >= 0.
// Where z changes sign along an edge, the boundary z = 0 crosses that
// edge: those crossing points are also kept, to draw the line.
function cutPlot() {
  var box = [[-0.5, -0.5], [1.5, -0.5], [1.5, 1.5], [-0.5, 1.5]];
  var side = [], line = [];
  for (var i = 0; i < 4; i++) {
    var p = box[i], q = box[(i + 1) % 4];
    var zp = zOf(p), zq = zOf(q);
    if (zp >= 0) side.push(p);
    if ((zp >= 0) !== (zq >= 0)) {
      var t = zp / (zp - zq);
      var c = [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])];
      side.push(c);
      line.push(c);
    }
  }
  return { side: side, line: line };
}

// Three sliders below the plot. Each band is 54 units tall, so a finger
// has at least 44 px to aim at even on a 320 px screen.
var SLIDERS = [
  { key: 'w1', min: -2, max: 2, y: 276 },
  { key: 'w2', min: -2, max: 2, y: 330 },
  { key: 'b',  min: -3, max: 3, y: 384 },
];
var TL = 120, TR = 320;               // the two ends of every track
function get(s) { return s.key === 'w1' ? w1 : s.key === 'w2' ? w2 : b; }
function put(s, v) {
  v = Math.max(s.min, Math.min(s.max, v));
  v = Math.round(v * 10) / 10 + 0;     // steps of 0.1; "+ 0" turns -0 into 0
  if (s.key === 'w1') w1 = v; else if (s.key === 'w2') w2 = v; else b = v;
}
function knobX(s) { return TL + (get(s) - s.min) / (s.max - s.min) * (TR - TL); }
function valueAt(s, x) { return s.min + (x - TL) / (TR - TL) * (s.max - s.min); }

// One row of buttons: the five gates and Reset.
var BY = 188, BH = 54, BW = 48, GAP = 4.8;
var buttons = NAMES.concat(['reset']).map(function (name, i) {
  return { name: name, x: 14 + i * (BW + GAP) };
});

// A corner the perceptron gets right is a filled shape; a corner it gets
// wrong is the same shape drawn as a red outline with no fill.
function shape(p, isOne, ok) {
  var x = px(p[0]), y = py(p[1]);
  ctx.beginPath();
  if (isOne) {                          // true output 1: a triangle
    ctx.moveTo(x, y - 8);
    ctx.lineTo(x + 8, y + 6);
    ctx.lineTo(x - 8, y + 6);
    ctx.closePath();
    ctx.fillStyle = TRI;
  } else {                              // true output 0: a square
    ctx.rect(x - 6.5, y - 6.5, 13, 13);
    ctx.fillStyle = SQ;
  }
  if (ok) {
    ctx.fill();
  } else {
    ctx.strokeStyle = BAD;
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }
}

function draw() {
  var i, target = GATES[gate];
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';

  // The side where the perceptron says 1, tinted, and the boundary z = 0.
  var cut = cutPlot();
  if (cut.side.length > 2) {
    ctx.beginPath();
    ctx.moveTo(px(cut.side[0][0]), py(cut.side[0][1]));
    for (i = 1; i < cut.side.length; i++) ctx.lineTo(px(cut.side[i][0]), py(cut.side[i][1]));
    ctx.closePath();
    ctx.fillStyle = 'rgba(120, 149, 216, 0.18)';
    ctx.fill();
  }
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.strokeRect(PL + 0.5, PT + 0.5, PS - 1, PS - 1);

  // The axes through 0, with 0 and 1 marked.
  ctx.strokeStyle = DIM;
  ctx.beginPath();
  ctx.moveTo(px(-0.5), py(0)); ctx.lineTo(px(1.5), py(0));
  ctx.moveTo(px(0), py(-0.5)); ctx.lineTo(px(0), py(1.5));
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.fillText('1', px(1), py(0) + 16);
  ctx.textAlign = 'right';
  ctx.fillText('1', px(0) - 6, py(1) + 4);
  ctx.fillText('x1', px(1.5) - 4, py(0) - 6);
  ctx.textAlign = 'left';
  ctx.fillText('x2', px(0) + 6, py(1.5) + 14);

  if (cut.line.length === 2) {
    ctx.strokeStyle = TEXT;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px(cut.line[0][0]), py(cut.line[0][1]));
    ctx.lineTo(px(cut.line[1][0]), py(cut.line[1][1]));
    ctx.stroke();
  }

  // The four corners. A corner the perceptron gets wrong is a red outline.
  var right = 0;
  for (i = 0; i < 4; i++) {
    var ok = step(zOf(ROWS[i])) === target[i];
    if (ok) right++;
    shape(ROWS[i], target[i] === 1, ok);
  }

  // The table: each row with its z, the output and the true output.
  var COLS = [196, 222, 282, 304, 326];
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'right';
  ['x1', 'x2', 'z', 'ŷ', 'y'].forEach(function (t, k) { ctx.fillText(t, COLS[k], 46); });
  for (i = 0; i < 4; i++) {
    var z = zOf(ROWS[i]), out = step(z), y = 72 + i * 24;
    ctx.fillStyle = TEXT;
    ctx.fillText(String(ROWS[i][0]), COLS[0], y);
    ctx.fillText(String(ROWS[i][1]), COLS[1], y);
    ctx.fillText((Math.round(z * 10) / 10 + 0).toFixed(1), COLS[2], y);
    ctx.fillStyle = out === target[i] ? GOOD : BAD;
    ctx.fillText(String(out), COLS[3], y);
    ctx.fillStyle = TEXT;
    ctx.fillText(String(target[i]), COLS[4], y);
  }
  ctx.font = 'bold 14px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = right === 4 ? GOOD : TEXT;
  ctx.fillText(gate + ': ' + right + ' of 4', 186, 22);
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('tint: z ≥ 0, says 1', 186, 172);

  // The buttons. The chosen gate is filled.
  ctx.font = '13px monospace';
  ctx.textAlign = 'center';
  buttons.forEach(function (btn) {
    var on = btn.name === gate;
    ctx.fillStyle = on ? '#2c3142' : 'rgba(0, 0, 0, 0)';
    ctx.fillRect(btn.x, BY + 5, BW, BH - 10);
    ctx.strokeStyle = on ? TEXT : OFF;
    ctx.lineWidth = 1;
    ctx.strokeRect(btn.x + 0.5, BY + 5.5, BW - 1, BH - 11);
    ctx.fillStyle = on ? TEXT : DIM;
    ctx.fillText(btn.name, btn.x + BW / 2, BY + BH / 2 + 4);
  });

  // The sliders: a name and value, a track with a mark at 0, and a knob.
  SLIDERS.forEach(function (s) {
    ctx.font = 'bold 14px monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = TEXT;
    ctx.fillText(s.key + ' = ' + get(s).toFixed(1), 14, s.y + 5);
    ctx.strokeStyle = OFF;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(TL, s.y); ctx.lineTo(TR, s.y);
    ctx.stroke();
    var zero = TL + (0 - s.min) / (s.max - s.min) * (TR - TL);
    ctx.strokeStyle = DIM;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(zero, s.y - 9); ctx.lineTo(zero, s.y + 9);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(knobX(s), s.y, 9, 0, Math.PI * 2);
    ctx.fillStyle = TEXT;
    ctx.fill();
  });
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

var dragging = null, lastTouch = 0;
function press(e) {
  dragging = null; // a new touch never inherits an old drag
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  var s = SLIDERS.find(function (s) { return Math.abs(pos.y - s.y) < 27 && pos.x > TL - 20; });
  if (s) {
    e.preventDefault();
    dragging = s;
    put(s, valueAt(s, pos.x));
    draw();
    return;
  }
  var btn = buttons.find(function (btn) {
    return pos.x >= btn.x && pos.x <= btn.x + BW && pos.y >= BY && pos.y <= BY + BH;
  });
  if (!btn) return; // a touch anywhere else still scrolls the page
  e.preventDefault();
  if (btn.name === 'reset') reset(); else gate = btn.name;
  draw();
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  put(dragging, valueAt(dragging, getPos(e).x));
  draw();
}
function release() { dragging = null; }

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
addListener(canvas, 'touchcancel', release);

draw();
```

With both weights at 1, here is the reasoning for AND. Row 1 needs $b < 0$. Rows 2 and 3 need $1 + b < 0$, so $b < -1$. Row 4 needs $2 + b \ge 0$, so $b \ge -2$. Together: $-2 \le b < -1$. The value $-2$ counts (it makes row 4's sum exactly 0, which the step turns into 1), but $-1$ does not (it makes rows 2 and 3's sums exactly 0, which the step turns into 1 instead of the needed 0).

For XOR, no setting gets all four rows right. The [reason](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) comes in a later post.

## A threshold turns a number into a class

A question worth asking: the gates above are all classification. Does a neural network only classify? No.

The weighted sum $z$ is an ordinary number that can take any value. The step function is what turns it into a class. That is the link between the two kinds of [supervised learning](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/).

**Regression** predicts a continuous value, anything on a scale. Example: a price of 520, 3,500 or 5,000 rupees per square foot. **Classification** predicts one of a fixed set of values. \{0, 1\} is two classes. \{$-1$, 0, 1\} is three. \{0, 1, 2, 3\} is four.

A threshold on a regression output gives a class. Take this rule: a price below 3,000 rupees per square foot gives 0, and 3,000 or more gives 1. Here 1 means a premium home. Every price falls on one side, with exactly 3,000 included. A model that predicts prices now answers a yes-or-no question: 520 gives 0, while 3,500 and 5,000 give 1.

```figure
cut
Two number lines, same shape. Top: price per square foot with dots at 520, 3,500 and 5,000, and a cut at 3,000. Bottom: the AND perceptron sums at negative 1.5, negative 0.5, negative 0.5 and 0.5, with a cut at 0. The tinted side gives output 1 in both cases.
```

The perceptron does the same thing to $z$, cutting at 0. If you give out $z$ itself, that is regression. Apply the step to $z$, and it becomes classification.

Some applications: tomorrow's closing price of a stock is regression (a number on a scale). Deciding whether a photo shows a dog, a cat or a tiger is classification (three classes).

Networks do both. [One neuron for regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/) comes in week 3. [One neuron trained for classification](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/02-from-regression-to-classification/) comes in week 4.

Cutting the raw sum is the perceptron's way. The week 4 neuron first passes $z$ through a [**sigmoid**](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) (covered in a later post): an S-shaped function that takes any number in and returns a number between 0 and 1, read as the probability of class 1. The classification cut then goes at 0.5. The sigmoid is 0.5 exactly at $z = 0$, above 0.5 for $z > 0$, and below 0.5 for $z < 0$, so the cut lands in the same place. The gain is that the output also says how sure the neuron is.

## The four parts, for a perceptron

Every [learning problem has four parts](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/): data, model, objective, and learning algorithm. For a perceptron on logic gates:

| Part | For the perceptron |
| --- | --- |
| Data | rows of a truth table: the inputs and the right output |
| Model | weighted sum, then the step |
| Objective | how far the outputs are from the right ones, such as the share of rows wrong |
| Learning algorithm | the perceptron learning algorithm |

The perceptron learning algorithm is covered in the [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/).

The right output of a row is often written $t$, for **target**, in place of $y$. It means the same thing: the ground truth the model is checked against.

With $d$ inputs, a perceptron has $d + 1$ numbers to learn: $d$ weights and the bias. For AND that is 3. Here we found them by hand.

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $x_1$, $x_2$ | "x one", "x two": the inputs, one per feature |
| $d$ | "d": the number of inputs |
| $w_1$, $w_2$ | "w one", "w two": the weights |
| $b$ | "b": the bias |
| $z$ | "z": the weighted sum, bias included |
| $\hat{y}$ | "y hat": the output, 0 or 1 |
| $y$, $t$ | "y", "t": the right answer, the target |
| $E$ | "E": the error, here the mean squared error |
| $N$ | "capital N": the number of points |
| $C_0$, $C_1$ | "C zero", "C one": the class of rows with output 0, and with output 1 |

## What to remember

- A row of data is a point in the feature space, one axis per feature.
- Two inputs: each setting of weights and bias gives one line. Training looks for the setting with the smallest loss. It changes the parameters, never the inputs.
- Perceptron: $z = w_1 x_1 + w_2 x_2 + b$, output 1 if $z \ge 0$, else 0. That rule is the step function, its activation function.
- $w_1 = w_2 = 1$, $b = -1.5$ computes AND: $z = -1.5, -0.5, -0.5, 0.5$. Many other weights work too: any that meet one condition per row.
- The decision boundary is the line $z = 0$. For AND, $x_1 + x_2 = 1.5$. The weights tilt it; the bias moves it. One perceptron can only draw a straight boundary.
- $z$ itself is regression. A threshold on $z$ is classification. Same idea as a cut at 3,000 turning a price into a class.

## Test yourself

1. A perceptron with $w_1 = 1$, $w_2 = 1$, $b = -0.5$. Compute $z$ and $\hat{y}$ for the four rows of the AND table. Does it compute AND? If not, which gate does it compute?

2. Find the decision boundary of $w_1 = 2$, $w_2 = 1$, $b = -3$: its equation, where it crosses each axis, and which corners of the unit square get $\hat{y} = 1$.

3. Multiply the AND weights $w_1 = 1$, $w_2 = 1$, $b = -1.5$ all by 10. What happens to each $z$, each $\hat{y}$, and the line?

4. Show that no perceptron without a bias ($b = 0$) can compute AND with the rule "1 when $z \ge 0$". (Hint: what does the [bias](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/01-from-brain-cell-to-artificial-neuron/) do to the line?)

5. Regression or classification? (a) A model that predicts a stock's closing price tomorrow. (b) The same model, then the rule "up if above today's price, down otherwise". (c) A model that says which of 0 to 9 a handwritten digit is.

6. Draw from memory the four corners of the AND table and the boundary $x_1 + x_2 = 1.5$. Mark the side where the perceptron says 1.

> **Answers.**
>
> 1. $z = -0.5, 0.5, 0.5, 1.5$. $\hat{y} = 0, 1, 1, 1$. Rows 2 and 3 disagree with AND (which needs 0 there), so it does not compute AND. It computes OR: 1 when at least one input is 1. Its line $x_1 + x_2 = 0.5$ cuts off only the corner (0, 0).
>
> 2. The equation is $2x_1 + x_2 = 3$. It crosses the $x_1$ axis at 1.5 and the $x_2$ axis at 3. The sums for (0, 0), (0, 1), (1, 0), (1, 1) are $-3, -2, -1, 0$. Only (1, 1) gets $\hat{y} = 1$. It lies exactly on the line, and $z = 0$ counts as 1 by the step rule. This also computes AND.
>
> 3. Each $z$ is ten times as large: $-15, -5, -5, 5$. The signs are the same, so every $\hat{y}$ is the same. The line $10x_1 + 10x_2 - 15 = 0$ simplifies to $x_1 + x_2 = 1.5$, the same line.
>
> 4. With $b = 0$, row (0, 0) gives $z = w_1 \times 0 + w_2 \times 0 = 0$, whatever the weights. The rule turns $z = 0$ into 1. But AND needs 0 there. A line with no bias always passes through the origin, so (0, 0) is on the line and gets 1, never 0.
>
> 5. (a) Regression: a number on a scale. (b) Classification: the threshold turns the number into "up" or "down". (c) Classification: ten classes.
>
> 6. Corners at (0, 0), (0, 1), (1, 0) and (1, 1), with (1, 1) alone in class 1. The line runs from (1.5, 0) to (0, 1.5). The side away from the origin says 1 and holds only (1, 1).

## Figures

```html figure=points
<svg viewBox="0 0 300 172" role="img" aria-label="On the left, a table of three rows with columns x1, x2 and y: 2, 3, 3; 5, 3, 4; 7, 3, 5. The first row is highlighted. On the right, a plot with x1 across from 0 to 8 and x2 up from 0 to 4, holding three dots at (2, 3), (5, 3) and (7, 3). The dot at (2, 3) is highlighted and labelled.">
  <style>.points-row { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); } .points-dot { fill: var(--muted); } .points-hit { fill: var(--accent); }</style>
  <rect class="points-row" x="8.5" y="42.5" width="108" height="20" rx="3"/>
  <text class="fig-note" x="26" y="28" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="62" y="28" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="98" y="28" text-anchor="middle">y</text>
  <path class="fig-line" d="M8 36.5 H116"/>
  <text class="fig-text" x="26" y="57" text-anchor="middle">2</text>
  <text class="fig-text" x="62" y="57" text-anchor="middle">3</text>
  <text class="fig-text" x="98" y="57" text-anchor="middle">3</text>
  <text class="fig-note" x="26" y="80" text-anchor="middle">5</text>
  <text class="fig-note" x="62" y="80" text-anchor="middle">3</text>
  <text class="fig-note" x="98" y="80" text-anchor="middle">4</text>
  <text class="fig-note" x="26" y="102" text-anchor="middle">7</text>
  <text class="fig-note" x="62" y="102" text-anchor="middle">3</text>
  <text class="fig-note" x="98" y="102" text-anchor="middle">5</text>
  <path class="fig-line" d="M150 132.5 H290 M150.5 132 V28 M184 132 V136 M218 132 V136 M252 132 V136 M286 132 V136 M146 107 H150 M146 82 H150 M146 57 H150 M146 32 H150"/>
  <text class="fig-note" x="184" y="148" text-anchor="middle">2</text>
  <text class="fig-note" x="218" y="148" text-anchor="middle">4</text>
  <text class="fig-note" x="252" y="148" text-anchor="middle">6</text>
  <text class="fig-note" x="286" y="148" text-anchor="middle">8</text>
  <text class="fig-note" x="142" y="111" text-anchor="end">1</text>
  <text class="fig-note" x="142" y="86" text-anchor="end">2</text>
  <text class="fig-note" x="142" y="61" text-anchor="end">3</text>
  <text class="fig-note" x="142" y="36" text-anchor="end">4</text>
  <text class="fig-note" x="290" y="126" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="156" y="30">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="points-hit" cx="184" cy="57" r="4.5"/>
  <circle class="points-dot" cx="235" cy="57" r="4.5"/>
  <circle class="points-dot" cx="269" cy="57" r="4.5"/>
  <text class="fig-text" x="184" y="46" text-anchor="middle">(2, 3)</text>
  <text class="fig-note" x="62" y="166" text-anchor="middle">table</text>
  <text class="fig-note" x="218" y="166" text-anchor="middle">feature space</text>
</svg>
```

```html figure=candidates
<svg viewBox="0 0 300 390" role="img" aria-label="Six small plots in three rows of two, each with the same six squares low and to the left and six triangles high and to the right, and one straight line with its triangle side tinted. Points on the wrong side are drawn as accent outlines, the rest filled. Line 1, near the left edge, puts all six squares on the wrong side: error 0.50. Line 2, a shallow line, has four points wrong: error 0.33. Line 3 has two wrong: error 0.17. Line 4, a diagonal between the two groups, has none wrong: error 0. Line 5 has one wrong: error 0.08. Line 6 has three wrong: error 0.25.">
  <style>.candidates-yes { fill: var(--accent); fill-opacity: 0.10; } .candidates-mark { fill: var(--muted); } .candidates-wrong { fill: none; stroke: var(--accent); stroke-width: 1.2; } .candidates-cut { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="20">line 1</text>
  <text class="fig-note" x="144" y="20" text-anchor="end">error 0.50</text>
  <rect class="fig-box" x="8.5" y="26.5" width="135" height="99" rx="4"/>
  <path class="candidates-yes" d="M17.7 27.0 L143.0 27.0 L143.0 125.0 L17.7 125.0 Z"/>
  <path class="candidates-cut" d="M17.7 125.0 L17.7 27.0"/>
  <rect class="candidates-wrong" x="29.2" y="99.0" width="6.8" height="6.8"/>
  <rect class="candidates-wrong" x="41.6" y="77.0" width="6.8" height="6.8"/>
  <rect class="candidates-wrong" x="47.8" y="106.0" width="6.8" height="6.8"/>
  <rect class="candidates-wrong" x="62.7" y="93.7" width="6.8" height="6.8"/>
  <rect class="candidates-wrong" x="25.5" y="63.8" width="6.8" height="6.8"/>
  <rect class="candidates-wrong" x="78.8" y="100.8" width="6.8" height="6.8"/>
  <path class="candidates-mark" d="M93.4 48.9 L97.6 56.5 L89.2 56.5 Z"/>
  <path class="candidates-mark" d="M107.0 71.8 L111.2 79.4 L102.8 79.4 Z"/>
  <path class="candidates-mark" d="M119.4 45.4 L123.6 53.0 L115.2 53.0 Z"/>
  <path class="candidates-mark" d="M76.0 41.0 L80.2 48.6 L71.8 48.6 Z"/>
  <path class="candidates-mark" d="M123.1 85.0 L127.3 92.6 L118.9 92.6 Z"/>
  <path class="candidates-mark" d="M95.8 61.2 L100.0 68.8 L91.6 68.8 Z"/>
  <text class="fig-note" x="156" y="20">line 2</text>
  <text class="fig-note" x="292" y="20" text-anchor="end">error 0.33</text>
  <rect class="fig-box" x="156.5" y="26.5" width="135" height="99" rx="4"/>
  <path class="candidates-yes" d="M157.0 27.0 L291.0 27.0 L291.0 125.0 L278.8 125.0 L157.0 90.4 Z"/>
  <path class="candidates-cut" d="M157.0 90.4 L278.8 125.0"/>
  <rect class="candidates-mark" x="177.2" y="99.0" width="6.8" height="6.8"/>
  <rect class="candidates-wrong" x="189.6" y="77.0" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="195.8" y="106.0" width="6.8" height="6.8"/>
  <rect class="candidates-wrong" x="210.7" y="93.7" width="6.8" height="6.8"/>
  <rect class="candidates-wrong" x="173.5" y="63.8" width="6.8" height="6.8"/>
  <rect class="candidates-wrong" x="226.8" y="100.8" width="6.8" height="6.8"/>
  <path class="candidates-mark" d="M241.4 48.9 L245.6 56.5 L237.2 56.5 Z"/>
  <path class="candidates-mark" d="M255.0 71.8 L259.2 79.4 L250.8 79.4 Z"/>
  <path class="candidates-mark" d="M267.4 45.4 L271.6 53.0 L263.2 53.0 Z"/>
  <path class="candidates-mark" d="M224.0 41.0 L228.2 48.6 L219.8 48.6 Z"/>
  <path class="candidates-mark" d="M271.1 85.0 L275.3 92.6 L266.9 92.6 Z"/>
  <path class="candidates-mark" d="M243.8 61.2 L248.0 68.8 L239.6 68.8 Z"/>
  <text class="fig-note" x="8" y="148">line 3</text>
  <text class="fig-note" x="144" y="148" text-anchor="end">error 0.17</text>
  <rect class="fig-box" x="8.5" y="154.5" width="135" height="99" rx="4"/>
  <path class="candidates-yes" d="M9.0 155.0 L143.0 155.0 L143.0 247.1 L9.0 199.6 Z"/>
  <path class="candidates-cut" d="M9.0 199.6 L143.0 247.1"/>
  <rect class="candidates-mark" x="29.2" y="227.0" width="6.8" height="6.8"/>
  <rect class="candidates-wrong" x="41.6" y="205.0" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="47.8" y="234.0" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="62.7" y="221.7" width="6.8" height="6.8"/>
  <rect class="candidates-wrong" x="25.5" y="191.8" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="78.8" y="228.8" width="6.8" height="6.8"/>
  <path class="candidates-mark" d="M93.4 176.9 L97.6 184.5 L89.2 184.5 Z"/>
  <path class="candidates-mark" d="M107.0 199.8 L111.2 207.4 L102.8 207.4 Z"/>
  <path class="candidates-mark" d="M119.4 173.4 L123.6 181.0 L115.2 181.0 Z"/>
  <path class="candidates-mark" d="M76.0 169.0 L80.2 176.6 L71.8 176.6 Z"/>
  <path class="candidates-mark" d="M123.1 213.0 L127.3 220.6 L118.9 220.6 Z"/>
  <path class="candidates-mark" d="M95.8 189.2 L100.0 196.8 L91.6 196.8 Z"/>
  <text class="fig-note" x="156" y="148">line 4</text>
  <text class="fig-note" x="292" y="148" text-anchor="end">error 0.00</text>
  <rect class="fig-box" x="156.5" y="154.5" width="135" height="99" rx="4"/>
  <path class="candidates-yes" d="M157.0 155.0 L291.0 155.0 L291.0 251.5 L157.0 156.5 Z"/>
  <path class="candidates-cut" d="M157.0 156.5 L291.0 251.5"/>
  <rect class="candidates-mark" x="177.2" y="227.0" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="189.6" y="205.0" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="195.8" y="234.0" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="210.7" y="221.7" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="173.5" y="191.8" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="226.8" y="228.8" width="6.8" height="6.8"/>
  <path class="candidates-mark" d="M241.4 176.9 L245.6 184.5 L237.2 184.5 Z"/>
  <path class="candidates-mark" d="M255.0 199.8 L259.2 207.4 L250.8 207.4 Z"/>
  <path class="candidates-mark" d="M267.4 173.4 L271.6 181.0 L263.2 181.0 Z"/>
  <path class="candidates-mark" d="M224.0 169.0 L228.2 176.6 L219.8 176.6 Z"/>
  <path class="candidates-mark" d="M271.1 213.0 L275.3 220.6 L266.9 220.6 Z"/>
  <path class="candidates-mark" d="M243.8 189.2 L248.0 196.8 L239.6 196.8 Z"/>
  <text class="fig-note" x="8" y="276">line 5</text>
  <text class="fig-note" x="144" y="276" text-anchor="end">error 0.08</text>
  <rect class="fig-box" x="8.5" y="282.5" width="135" height="99" rx="4"/>
  <path class="candidates-yes" d="M73.9 283.0 L143.0 283.0 L143.0 381.0 L115.3 381.0 Z"/>
  <path class="candidates-cut" d="M115.3 381.0 L73.9 283.0"/>
  <rect class="candidates-mark" x="29.2" y="355.0" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="41.6" y="333.0" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="47.8" y="362.0" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="62.7" y="349.7" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="25.5" y="319.8" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="78.8" y="356.8" width="6.8" height="6.8"/>
  <path class="candidates-mark" d="M93.4 304.9 L97.6 312.5 L89.2 312.5 Z"/>
  <path class="candidates-mark" d="M107.0 327.8 L111.2 335.4 L102.8 335.4 Z"/>
  <path class="candidates-mark" d="M119.4 301.4 L123.6 309.0 L115.2 309.0 Z"/>
  <path class="candidates-wrong" d="M76.0 297.0 L80.2 304.6 L71.8 304.6 Z"/>
  <path class="candidates-mark" d="M123.1 341.0 L127.3 348.6 L118.9 348.6 Z"/>
  <path class="candidates-mark" d="M95.8 317.2 L100.0 324.8 L91.6 324.8 Z"/>
  <text class="fig-note" x="156" y="276">line 6</text>
  <text class="fig-note" x="292" y="276" text-anchor="end">error 0.25</text>
  <rect class="fig-box" x="156.5" y="282.5" width="135" height="99" rx="4"/>
  <path class="candidates-yes" d="M262.6 283.0 L291.0 283.0 L291.0 381.0 L235.0 381.0 Z"/>
  <path class="candidates-cut" d="M235.0 381.0 L262.6 283.0"/>
  <rect class="candidates-mark" x="177.2" y="355.0" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="189.6" y="333.0" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="195.8" y="362.0" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="210.7" y="349.7" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="173.5" y="319.8" width="6.8" height="6.8"/>
  <rect class="candidates-mark" x="226.8" y="356.8" width="6.8" height="6.8"/>
  <path class="candidates-wrong" d="M241.4 304.9 L245.6 312.5 L237.2 312.5 Z"/>
  <path class="candidates-mark" d="M255.0 327.8 L259.2 335.4 L250.8 335.4 Z"/>
  <path class="candidates-mark" d="M267.4 301.4 L271.6 309.0 L263.2 309.0 Z"/>
  <path class="candidates-wrong" d="M224.0 297.0 L228.2 304.6 L219.8 304.6 Z"/>
  <path class="candidates-mark" d="M271.1 341.0 L275.3 348.6 L266.9 348.6 Z"/>
  <path class="candidates-wrong" d="M243.8 317.2 L248.0 324.8 L239.6 324.8 Z"/>
</svg>
```

```html figure=perceptron
<svg viewBox="0 0 300 208" role="img" aria-label="A perceptron drawn left to right. Three input nodes: the constant 1, x1 and x2. Their connections carry the weights b, w1 and w2 into a node that computes the weighted sum z. A line joins z to a highlighted box holding a small step shape, and the output y-hat leaves the box. An arrow under the drawing points forward.">
  <style>.perceptron-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .perceptron-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .perceptron-step { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .perceptron-ink { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="perceptron-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="perceptron-wire" d="M67.7 45.6 L143.8 82.2 M69 90 L142 90 M67.7 134.4 L143.8 97.8 M178 90 L200.5 90 M240.5 90 L252 90"/>
  <circle class="perceptron-node" cx="56" cy="40" r="13"/>
  <circle class="perceptron-node" cx="56" cy="90" r="13"/>
  <circle class="perceptron-node" cx="56" cy="140" r="13"/>
  <circle class="perceptron-node" cx="160" cy="90" r="18"/>
  <rect class="perceptron-step" x="200.5" y="72.5" width="40" height="35" rx="4"/>
  <path class="perceptron-ink" d="M206 100 H220 V80 H235"/>
  <text class="fig-note" x="56" y="44" text-anchor="middle">1</text>
  <text class="fig-note" x="56" y="94" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="56" y="144" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="74" y="36">b</text>
  <text class="fig-text" x="108" y="84" text-anchor="middle">w<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="74" y="152">w<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="160" y="94" text-anchor="middle">z</text>
  <text class="fig-text" x="256" y="94">ŷ</text>
  <text class="fig-note" x="160" y="126" text-anchor="middle">weighted sum</text>
  <text class="fig-note" x="220.5" y="126" text-anchor="middle">step</text>
  <path class="fig-line" d="M56 176 H256" marker-end="url(#perceptron-arrow)"/>
  <text class="fig-note" x="156" y="196" text-anchor="middle">forward</text>
</svg>
```

```html figure=step
<svg viewBox="0 0 300 140" role="img" aria-label="The step function plotted. The horizontal axis is z from -3 to 3, the vertical axis y-hat. For every z below 0 the output is 0, a flat line along the axis ending in a hollow dot at z = 0. At z = 0 the output jumps to 1, a filled dot, and stays at 1 for every larger z.">
  <style>.step-ink { fill: none; stroke: var(--accent); stroke-width: 2; } .step-open { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .step-shut { fill: var(--accent); }</style>
  <path class="fig-line" d="M20 110.5 H288 M150.5 120 V24 M70 110 V114 M110 110 V114 M190 110 V114 M230 110 V114 M146 50.5 H150"/>
  <path class="step-ink" d="M30 110 H146.5 M150 50 H270"/>
  <circle class="step-open" cx="150" cy="110" r="3.5"/>
  <circle class="step-shut" cx="150" cy="50" r="3.5"/>
  <text class="fig-note" x="70" y="126" text-anchor="middle">−2</text>
  <text class="fig-note" x="110" y="126" text-anchor="middle">−1</text>
  <text class="fig-note" x="150" y="126" text-anchor="middle">0</text>
  <text class="fig-note" x="190" y="126" text-anchor="middle">1</text>
  <text class="fig-note" x="230" y="126" text-anchor="middle">2</text>
  <text class="fig-note" x="142" y="54" text-anchor="end">1</text>
  <text class="fig-note" x="288" y="104" text-anchor="end">z</text>
  <text class="fig-note" x="156" y="28">ŷ</text>
  <text class="fig-text" x="190" y="40">ŷ = 1</text>
  <text class="fig-text" x="140" y="100" text-anchor="end">ŷ = 0</text>
</svg>
```

```html figure=androw
<svg viewBox="0 0 300 208" role="img" aria-label="The perceptron with the numbers of row 4 of the AND table. The bias input is 1 with weight b = -1.5, input x1 is 1 with weight w1 = 1, input x2 is 1 with weight w2 = 1. The sum node, highlighted, holds 0.5, worked out below as 1 times 1 plus 1 times 1 plus 1 times -1.5. The step turns 0.5 into the output y-hat = 1.">
  <style>.androw-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .androw-sum { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .androw-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .androw-ink { fill: none; stroke: var(--muted); stroke-width: 1.5; }</style>
  <defs><marker id="androw-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="androw-wire" d="M67.7 45.6 L143.8 82.2 M69 90 L142 90 M67.7 134.4 L143.8 97.8 M178 90 L200.5 90 M240.5 90 L252 90"/>
  <circle class="androw-node" cx="56" cy="40" r="13"/>
  <circle class="androw-node" cx="56" cy="90" r="13"/>
  <circle class="androw-node" cx="56" cy="140" r="13"/>
  <circle class="androw-sum" cx="160" cy="90" r="18"/>
  <rect class="fig-box" x="200.5" y="72.5" width="40" height="35" rx="4"/>
  <path class="androw-ink" d="M206 100 H220 V80 H235"/>
  <text class="fig-note" x="56" y="44" text-anchor="middle">1</text>
  <text class="fig-note" x="56" y="94" text-anchor="middle">1</text>
  <text class="fig-note" x="56" y="144" text-anchor="middle">1</text>
  <text class="fig-note" x="36" y="44" text-anchor="end">bias</text>
  <text class="fig-note" x="36" y="94" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="36" y="144" text-anchor="end">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="74" y="36">b = −1.5</text>
  <text class="fig-note" x="108" y="84" text-anchor="middle">w<tspan dy="3">1</tspan><tspan dy="-3"> = 1</tspan></text>
  <text class="fig-note" x="74" y="152">w<tspan dy="3">2</tspan><tspan dy="-3"> = 1</tspan></text>
  <text class="fig-text" x="160" y="94" text-anchor="middle">0.5</text>
  <text class="fig-text" x="256" y="94">ŷ = 1</text>
  <text class="fig-note" x="220.5" y="126" text-anchor="middle">step</text>
  <text class="fig-text" x="150" y="168" text-anchor="middle">1×1 + 1×1 + 1×(−1.5) = 0.5</text>
  <path class="fig-line" d="M56 180 H256" marker-end="url(#androw-arrow)"/>
  <text class="fig-note" x="156" y="200" text-anchor="middle">forward</text>
</svg>
```

```html figure=andline
<svg viewBox="0 0 300 246" role="img" aria-label="The four corners of the AND table in the plane, x1 across and x2 up. Squares at (0, 0), (0, 1) and (1, 0) have output 0; a triangle at (1, 1) has output 1. The solid highlighted line x1 + x2 = 1.5 runs from (1.5, 0) to (0, 1.5); the side away from the origin is tinted and labelled z at least 0, y-hat = 1, and holds only (1, 1). The side of the origin is labelled z below 0, y-hat = 0. A dashed line, x1 + x2 = 4/3, from the other weights, lies a little closer to the origin and also separates the corners.">
  <style>.andline-yes { fill: var(--accent); fill-opacity: 0.10; } .andline-cut { fill: none; stroke: var(--accent); stroke-width: 2; } .andline-alt { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 5 3; } .andline-mark { fill: var(--muted); } .andline-one { fill: var(--fg); }</style>
  <path class="andline-yes" d="M256 238 L268 238 L268 10 L40 10 L40 22 Z"/>
  <path class="fig-line" d="M40 220.5 H276 M58.5 238 V6"/>
  <path class="andline-alt" d="M236 238 L40 42"/>
  <path class="andline-cut" d="M256 238 L40 22"/>
  <rect class="andline-mark" x="52" y="214" width="12" height="12"/>
  <rect class="andline-mark" x="52" y="94" width="12" height="12"/>
  <rect class="andline-mark" x="172" y="214" width="12" height="12"/>
  <path class="andline-one" d="M178 93 L185 106 L171 106 Z"/>
  <text class="fig-note" x="68" y="236">(0, 0)</text>
  <text class="fig-note" x="178" y="236" text-anchor="middle">(1, 0)</text>
  <text class="fig-note" x="48" y="104" text-anchor="end">(0, 1)</text>
  <text class="fig-text" x="190" y="104">(1, 1)</text>
  <text class="fig-text" x="274" y="214" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="64" y="16">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="150" y="128">x<tspan dy="3">1</tspan><tspan dy="-3"> + x</tspan><tspan dy="3">2</tspan><tspan dy="-3"> = 1.5</tspan></text>
  <text class="fig-text" x="190" y="40">ŷ = 1 side</text>
  <text class="fig-note" x="66" y="200">ŷ = 0 side</text>
  <text class="fig-note" x="150" y="180" text-anchor="end">other weights</text>
</svg>
```

```html figure=cut
<svg viewBox="0 0 300 166" role="img" aria-label="Two number lines, one above the other, each cut at the same place. Top: price per square foot from 0 to 6,000, with dots at 520, 3,500 and 5,000 and the cut at 3,000; prices below give output 0, prices at or above give output 1, the tinted side. Bottom: the AND perceptron's sums from -2 to 2, with a dot at -1.5, two dots at -0.5 and one at 0.5, and the cut at 0; sums below give y-hat = 0, sums at or above give y-hat = 1.">
  <style>.cut-yes { fill: var(--accent); fill-opacity: 0.12; } .cut-at { fill: none; stroke: var(--accent); stroke-width: 2; } .cut-dot { fill: var(--fg); }</style>
  <text class="fig-note" x="8" y="14">price per sq ft</text>
  <rect class="cut-yes" x="150" y="26" width="130" height="30"/>
  <path class="fig-line" d="M20 48.5 H280"/>
  <path class="cut-at" d="M150 24 V58"/>
  <circle class="cut-dot" cx="42.5" cy="48" r="4"/>
  <circle class="cut-dot" cx="171.7" cy="48" r="4"/>
  <circle class="cut-dot" cx="236.7" cy="48" r="4"/>
  <text class="fig-note" x="42.5" y="38" text-anchor="middle">520</text>
  <text class="fig-text" x="171.7" y="38" text-anchor="middle">3,500</text>
  <text class="fig-text" x="236.7" y="38" text-anchor="middle">5,000</text>
  <text class="fig-note" x="85" y="72" text-anchor="middle">output 0</text>
  <text class="fig-text" x="150" y="72" text-anchor="middle">3,000</text>
  <text class="fig-note" x="215" y="72" text-anchor="middle">output 1</text>
  <text class="fig-note" x="8" y="96">perceptron sum z</text>
  <rect class="cut-yes" x="150" y="108" width="130" height="30"/>
  <path class="fig-line" d="M20 132.5 H280"/>
  <path class="cut-at" d="M150 106 V142"/>
  <circle class="cut-dot" cx="52.5" cy="132" r="4"/>
  <circle class="cut-dot" cx="117.5" cy="132" r="4"/>
  <circle class="cut-dot" cx="117.5" cy="122" r="4"/>
  <circle class="cut-dot" cx="182.5" cy="132" r="4"/>
  <text class="fig-note" x="52.5" y="122" text-anchor="middle">−1.5</text>
  <text class="fig-note" x="117.5" y="112" text-anchor="middle">−0.5</text>
  <text class="fig-text" x="182.5" y="122" text-anchor="middle">0.5</text>
  <text class="fig-note" x="85" y="158" text-anchor="middle">ŷ = 0</text>
  <text class="fig-text" x="150" y="158" text-anchor="middle">0</text>
  <text class="fig-note" x="215" y="158" text-anchor="middle">ŷ = 1</text>
</svg>
```
