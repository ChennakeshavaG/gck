---
title: "[Draft] The perceptron: a neuron that draws a line"
date: 2026-11-01
description: "Each row of data is a point, and a neuron with two inputs draws a straight line among the points. A perceptron adds one rule, output 1 when the weighted sum is at least 0, and with the right weights that line computes the AND gate."
---

[From a brain cell to an artificial neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/01-from-brain-cell-to-artificial-neuron/) built one neuron. It multiplies each input by a weight, adds the results and a bias, and gives one number, $z = w_1x_1 + \dots + w_nx_n + b$. The inputs come from the data, so learning can change only the weights and the bias. What changing them does can be drawn: each row of data is a point, a neuron with two inputs draws a straight line among the points, and training moves that line. With one more rule, which turns $z$ into 0 or 1, the neuron becomes a perceptron, and a perceptron can already compute simple logic.

## Every row is a point

```figure
points
The first row of the table, x1 = 2 and x2 = 3, is the point (2, 3) in the plane on the right. The plot has one axis per feature; the label y is not an axis and goes with each point.
```

A data set with two features can be drawn. Each row gives two numbers, $x_1$ and $x_2$, and two numbers are the coordinates of a point in a plane. A hundred rows are a hundred points.

The space whose axes are the features is the **feature space**. Three features need three axes, and $n$ features need $n$ axes: a space of $n$ dimensions, which cannot be drawn but works the same way, with each row a point that has $n$ coordinates ([What real data looks like](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/)). A row read into a `double[]` of length $n$ is already that point.

## Learning is picking a line

When the rows belong to two classes, drawn here as triangles and squares, a straight line can often split them. A neuron with two inputs gives one such line for each setting of $w_1$, $w_2$ and $b$ (shown further down). So the same equation with different numbers gives different lines, all members of one family of models.

Before reading the error above each panel, pick the line that splits the shapes best.

```figure
candidates
Six settings of the same equation give six lines, numbered in the order a search might try them. Each line calls its tinted side triangle and the other side square. A shape drawn as an outline is on the wrong side of its line. Line 4 leaves none on the wrong side and has the smallest error.
```

A search starts from random weights and a random bias, so its first line can be anywhere: line 1 is far to the left, with every square on the wrong side. Each change of the parameters gives a new line. Lines 2 and 3 come closer, and line 4 splits the shapes exactly. A search that overshoots tips too far, as lines 5 and 6 do, and its error rises again; it comes back to the line with the smallest error, line 4.

The error above each panel is the mean squared error ([How a model learns from its error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/)):

$$
E = \frac{1}{N} \sum_{i=1}^{N} \left( \hat{y}_i - y_i \right)^2
$$

Here $N$ is the number of points, $y_i$ is the true class of point $i$ (1 for a triangle, 0 for a square) and $\hat{y}_i$ is the class the line gives it. Each prediction is 0 or 1, so each squared difference is 0 for a point on the right side and 1 for a point on the wrong side, and the mean is the share of points on the wrong side. Line 2 puts 4 of the 12 points on the wrong side, an error of $4/12 = 0.33$.

This is what training means for every network: the **objective of training** is to make the loss (the error $E$ above) as small as possible by changing the parameters, the weights and the biases. The inputs stay fixed, because they are the data in which a pattern is being looked for. A real learning algorithm does not try lines at random: it uses the error to work out which way to move each parameter.

## The perceptron

```figure
perceptron
A perceptron with two inputs. The weighted sum z goes through one more stage, the step, before it leaves as the output.
```

A **perceptron** is the simplest artificial neuron, introduced by Frank Rosenblatt in 1958. It computes the weighted sum and then applies one rule to it:

$$
z = w_1 x_1 + w_2 x_2 + b, \qquad
\hat{y} =
\begin{cases}
1 & \text{if } z \ge 0 \\
0 & \text{if } z < 0
\end{cases}
$$

Here $x_1$ and $x_2$ are the inputs, $w_1$ and $w_2$ their weights, $b$ the bias (the weight on an input that is always 1), $z$ the weighted sum and $\hat{y}$ the output. With $n$ inputs the sum has $n$ terms and the rule stays the same.

```figure
step
The step function. Every negative z gives 0; at z = 0 the output jumps to 1 and stays there. The filled dot shows that z = 0 itself gives 1.
```

This rule is the **step function**. A function applied to the weighted sum before the value leaves a neuron is called an activation function, and the step is the perceptron's. [XOR, the limit of one line, and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) covers activation functions in full.

The step is also called a threshold, because it compares the weighted inputs with a cut-off: $z \ge 0$ is the same as $w_1x_1 + w_2x_2 \ge -b$. So the bias sets the cut-off, and the rule can always cut at 0 without losing anything.

The output takes one of two values, so a perceptron is a classifier with two classes. The classical perceptron writes them as 1 and $-1$; here they are 1 and 0, which suit logic gates, and the two forms work the same way.

## The AND gate, by hand

A **logic gate** takes inputs that are each 0 or 1 and gives an output of 0 or 1. Its **truth table** lists the output for every combination of inputs. The AND gate gives 1 only when both inputs are 1:

| $x_1$ | $x_2$ | $y$ | Class |
| --- | --- | --- | --- |
| 0 | 0 | 0 | $C_0$ |
| 0 | 1 | 0 | $C_0$ |
| 1 | 0 | 0 | $C_0$ |
| 1 | 1 | 1 | $C_1$ |

Read as data, the table has four rows, two features and a label. The rows with output 0 form class $C_0$ and the row with output 1 forms class $C_1$, so this is a classification problem with two classes. The task is to find weights with which $\hat{y} = y$ on every row.

Take $w_1 = 1$, $w_2 = 1$ and $b = -1.5$. These numbers were picked by hand to test the perceptron; no training has happened yet. For each row, put its $x_1$ and $x_2$ into the sum. The input on the bias is always 1, so the bias adds $1 \times (-1.5)$ on every row.

```figure
androw
Row 4 of the AND table goes through the perceptron. The sum is 0.5, which is at least 0, so the output is 1, the AND of 1 and 1.
```

All four rows:

| Row | $x_1$ | $x_2$ | $z = x_1 + x_2 - 1.5$ | $\hat{y}$ | $y$ |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 0 | $-1.5$ | 0 | 0 |
| 2 | 0 | 1 | $-0.5$ | 0 | 0 |
| 3 | 1 | 0 | $-0.5$ | 0 | 0 |
| 4 | 1 | 1 | $0.5$ | 1 | 1 |

To see whether there is any error, apply the step to each $z$: the three negative sums give 0 and the one positive sum gives 1. Then compare each $\hat{y}$ with the true $y$ from the truth table. They agree on all four rows, so the error is 0 and this perceptron computes AND.

These weights are not the only ones that work. With $w_1 = w_2 = 0.75$ and $b = -1$ the sums are $-1$, $-0.25$, $-0.25$ and $0.5$, which give the same outputs. Any setting that keeps the first three sums below 0 and the fourth at 0 or above will do. Multiplying all three numbers by the same positive number, such as $w_1 = w_2 = 10$ and $b = -15$, multiplies every $z$ by it and leaves every sign, and so every output, as it was.

Picking the numbers by hand only tests them. Training is the search for weights and a bias with which the rule gives the right output on every row. The next post, [Logic gates, and how a perceptron learns its weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/), runs that search for NOT and OR.

Some parts were chosen before any numbers were tried: the weighted sum plus a bias, and the rule that turns it into 0 or 1, follow from two inputs and an answer that is one of two classes (three classes would need a different output rule), while where the cut sits is left to the bias. This form is a hypothesis about what kind of function fits the data, and training looks for numbers that make it fit. When none exist, as for XOR in [XOR, the limit of one line, and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/), the form has to change.

## The line a perceptron draws

```figure
andline
The AND perceptron's boundary, x1 + x2 = 1.5. Only the corner (1, 1), the triangle, lies on the tinted side, where z is at least 0 and the output is 1. The dashed line comes from the second set of weights, 0.75, 0.75 and −1, and splits the corners just as well.
```

The perceptron's output changes where $z$ changes sign, so the border between its two answers is the set of points where $z = 0$. For the AND weights that is

$$
x_1 + x_2 - 1.5 = 0, \quad \text{that is} \quad x_1 + x_2 = 1.5
$$

a straight line through (1.5, 0) and (0, 1.5). On the side away from the origin $z \ge 0$ and the perceptron says 1; on the side of the origin $z < 0$ and it says 0.

This line is the perceptron's **decision boundary**, the border between the region called one class and the region called the other ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)). Every perceptron draws one, because $w_1x_1 + w_2x_2 + b = 0$ is the equation of a straight line. Solved for $x_2$ (when $w_2$ is not 0) it shows the slope and the intercept:

$$
x_2 = -\frac{w_1}{w_2}\, x_1 - \frac{b}{w_2}
$$

The ratio of the two weights sets the tilt of the line, and the bias, divided by $w_2$, sets where it crosses the $x_2$ axis: the bias as the intercept, as in [From a brain cell to an artificial neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/01-from-brain-cell-to-artificial-neuron/). The second set of weights gives the dashed line, $x_1 + x_2 = 4/3$. With three inputs the boundary is a flat plane, and with $n$ inputs a hyperplane ([Linear equations: lines, planes and hyperplanes](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/)). Whatever its weights, one perceptron draws one straight boundary and nothing else.

### Try it: move the line

The demo puts the four corners of a truth table under a perceptron with three sliders, for $w_1$, $w_2$ and $b$. As in the figure above, the tinted side is where the perceptron says 1, a triangle is a row whose true output is 1 and a square a row whose true output is 0. A corner the perceptron gets wrong is drawn as a red outline in place of a filled shape, and the table beside the plot gives $z$, $\hat{y}$ and $y$ for each row.

It starts on AND with $w_1 = w_2 = 1$ and $b = -0.5$, which gets rows 2 and 3 wrong. First work out which values of $b$ fix AND while both weights stay at 1, then check by moving the slider. Then choose OR, NAND (1 unless both inputs are 1) and NOR (1 only when both inputs are 0) and find a setting for each. Moving $b$ slides the line without turning it; moving a weight turns it. Last, choose XOR, which gives 1 when the two inputs differ, and try to get all four rows right.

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

// The perceptron: the weighted sum, then the step.
function zOf(p) { return w1 * p[0] + w2 * p[1] + b; }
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

With both weights at 1, AND needs $1 + b < 0$ for rows 2 and 3 and $2 + b \ge 0$ for row 4, so $b$ can be anything from $-2$ up to, but not including, $-1$. No setting gets all four XOR rows right; [XOR, the limit of one line, and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) shows why.

## A threshold turns a number into a class

```figure
cut
Two number lines with the same shape. Prices of 3,000 or more give 1, and lower prices give 0. The perceptron does the same to z, cutting at 0.
```

The perceptron's sum $z$ is an ordinary number that can take any value; the step turns it into a class. This is the link between the two kinds of supervised learning ([Data, features and labels](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/)). **Regression** predicts a continuous value, one that can be anything on a scale, such as a price of 520, 3,500 or 5,000 rupees per square foot. **Classification** predicts one of a fixed set of values: {0, 1} is a problem with two classes, {$-1$, 0, 1} one with three and {0, 1, 2, 3} one with four.

A threshold turns a regression output into a class. Take the rule "a price below 3,000 rupees per square foot gives 0, and a price of 3,000 or more gives 1", with 1 meaning a premium home. Every price falls on one side of 3,000, so a model that predicts prices now answers a question with two classes. The perceptron does the same to $z$, with its cut at 0. If it gave out $z$ itself, it would be doing regression; with the step on $z$, it does classification.

The examples so far, logic gates split by a line, are all classification, and the same neuron without the step predicts a number. Predicting tomorrow's price of a stock is regression, and deciding whether a photo shows a dog, a cat or a tiger is classification. Networks do both: week 3 builds one neuron for regression ([One neuron for regression](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/01-one-neuron-for-regression/)), and week 4 trains one neuron for classification ([From regression to classification](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/02-from-regression-to-classification/)).

Cutting the raw sum at 0 is the perceptron's way. The classifying neuron of week 4 first passes the sum through a sigmoid, an S-shaped function that turns any number into one between 0 and 1, read as a probability, and cut that at 0.5. The sigmoid is 0.5 exactly when $z = 0$, so the cut lands in the same place, and the output also says how sure the neuron is.

## The four parts, for a perceptron

[How a model learns from its error](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/04-how-a-model-learns-from-its-error/) split every learning problem into four parts. For a perceptron on logic gates they are:

| Part | For the perceptron |
| --- | --- |
| Data | the rows of a truth table: the inputs and the right output |
| Model | the perceptron: a weighted sum, then the step |
| Objective | how far the outputs $\hat{y}$ are from the right outputs, such as the share of rows wrong |
| Learning algorithm | the perceptron learning algorithm, in [the next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/03-how-a-perceptron-learns/) |

The right output for a row is often written $t$, for **target**, in place of $y$; both mean the ground truth the model is checked against. With $n$ inputs a perceptron has $n + 1$ numbers to learn, the $n$ weights and the bias. AND needed three, and here they were found by hand.

## What to remember

- Each row of data is a point in the feature space, which has one axis per feature.
- Each setting of the weights and the bias is one line. Training looks for the setting with the smallest loss, and changes only the parameters, never the inputs.
- A perceptron computes $z = w_1x_1 + w_2x_2 + b$ and outputs 1 if $z \ge 0$ and 0 otherwise. That rule is the step function, the perceptron's activation function.
- With $w_1 = w_2 = 1$ and $b = -1.5$ a perceptron computes AND: $z = -1.5, -0.5, -0.5, 0.5$. Many other weights work too.
- Its decision boundary is the line $z = 0$, for AND $x_1 + x_2 = 1.5$. The weights tilt the line and the bias moves it. One perceptron draws only a straight boundary.
- Giving out $z$ itself is regression; a threshold on $z$ makes it classification, in the same way that a cut at 3,000 turns a price into a class.

## Test yourself

1. A perceptron has $w_1 = 1$, $w_2 = 1$ and $b = -0.5$. Work out $z$ and $\hat{y}$ for the four rows of the AND table. Does it compute AND? Which gate does it compute?
2. Find the decision boundary of $w_1 = 2$, $w_2 = 1$, $b = -3$: its equation, and where it crosses each axis. Which corners of the unit square get $\hat{y} = 1$?
3. All three of $w_1 = 1$, $w_2 = 1$ and $b = -1.5$ are multiplied by 10. What happens to each $z$, to each $\hat{y}$ and to the line?
4. Using the bias from [From a brain cell to an artificial neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/01-from-brain-cell-to-artificial-neuron/): show that no perceptron without a bias ($b = 0$) can compute AND with the rule "1 when $z \ge 0$".
5. Say whether each is regression or classification: (a) a model that predicts a stock's closing price tomorrow; (b) the same model followed by the rule "up if above today's price, down otherwise"; (c) a model that says which of 0 to 9 a handwritten digit is.
6. Draw from memory the four corners of the AND table, the boundary $x_1 + x_2 = 1.5$, and mark the side where the perceptron says 1.

> **Answers.**
>
> 1. $z = -0.5, 0.5, 0.5, 1.5$, so $\hat{y} = 0, 1, 1, 1$. Rows 2 and 3 disagree with AND, so it does not compute AND. It computes OR, which gives 1 when at least one input is 1. Its line, $x_1 + x_2 = 0.5$, cuts off only the corner (0, 0).
> 2. The boundary is $2x_1 + x_2 = 3$, which crosses the $x_1$ axis at 1.5 and the $x_2$ axis at 3. The sums are $-3$, $-2$, $-1$ and $0$, so only (1, 1) gets $\hat{y} = 1$, and it lies exactly on the line: $z = 0$ counts as 1. This perceptron also computes AND.
> 3. Each $z$ is 10 times as large: $-15$, $-5$, $-5$, $5$. Every sign stays the same, so every $\hat{y}$ stays the same. The line $10x_1 + 10x_2 - 15 = 0$ is $x_1 + x_2 = 1.5$ again, the same line.
> 4. With $b = 0$ the row (0, 0) gives $z = w_1 \times 0 + w_2 \times 0 = 0$, whatever the weights. The rule turns $z = 0$ into 1, but AND needs 0 there. A line with no bias always passes through the origin, so it cannot put (0, 0) on the 0 side.
> 5. (a) Regression: the output is a number on a scale. (b) Classification: the threshold turns the number into one of two classes, up or down. (c) Classification, with ten classes.
> 6. Four corners at (0, 0), (0, 1), (1, 0) and (1, 1), with (1, 1) in its own class. The line runs from (1.5, 0) to (0, 1.5), and the side away from the origin, which holds only (1, 1), is where the perceptron says 1.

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
  <text class="fig-text" x="160" y="40">ŷ = 1</text>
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
