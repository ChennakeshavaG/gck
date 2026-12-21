---
title: "[Draft] Logic gates, and how a perceptron learns its weights"
date: 2026-11-01
description: "A perceptron can compute OR, NOT, NAND and NOR as well as AND, and it can find the weights for each by itself: whenever it gets a row wrong, it changes every weight by the error times that weight's input. On data that one straight line can split, this rule always stops with every row right."
---

A perceptron adds up its inputs, each times a weight, adds a bias, and says 1 if the total $z$ is 0 or more and 0 otherwise ([The perceptron: a neuron that draws a line](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/)). That post chose the weights for the AND gate by hand and checked them against the truth table. Other gates need only other weights. With a hundred inputs instead of two, nobody can choose the weights by hand, and the perceptron learning algorithm finds them instead: it changes the weights a little each time the perceptron gets a row wrong. Its rule looks much like gradient descent, the method that trains almost every larger network, but the two are different rules, and the difference shows why later networks drop the perceptron's step.

## OR, NAND and NOR need only new numbers

A logic gate takes inputs that are 0 or 1 and gives an output that is 0 or 1, and its truth table lists the output for every combination of inputs (both are introduced in [the perceptron post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/)). Before reading on, write down the truth table of OR, which says 1 when at least one input is 1, and try to find a $w_1$, $w_2$ and $b$ that compute it.

The OR table has the outputs 0, 1, 1, 1 for the rows (0, 0), (0, 1), (1, 0) and (1, 1). Two more gates are AND and OR with the output turned round: **NAND** ("not AND") says 0 only when both inputs are 1, and **NOR** ("not OR") says 1 only when both are 0. Each gate needs only its own three numbers:

```figure
gates
The four gates as lines through the same four corners. Triangles should give 1 and squares 0, and the shaded side of each line is where the perceptron says 1. NAND has AND's line with the other side shaded, and NOR has OR's.
```

| Gate | $w_1$ | $w_2$ | $b$ | $z$ for the four rows | $\hat{y}$ |
| --- | --- | --- | --- | --- | --- |
| AND | 1 | 1 | $-1.5$ | $-1.5$, $-0.5$, $-0.5$, $0.5$ | 0, 0, 0, 1 |
| OR | 1 | 1 | $-0.5$ | $-0.5$, $0.5$, $0.5$, $1.5$ | 0, 1, 1, 1 |
| NAND | $-1$ | $-1$ | $1.5$ | $1.5$, $0.5$, $0.5$, $-0.5$ | 1, 1, 1, 0 |
| NOR | $-1$ | $-1$ | $0.5$ | $0.5$, $-0.5$, $-0.5$, $-1.5$ | 1, 0, 0, 0 |

Each $z$ is $w_1x_1 + w_2x_2 + b$ for the rows in table order, and $\hat{y}$ is 1 where $z \ge 0$. Every $\hat{y}$ column matches its gate.

The figure shows where each set of numbers puts its line, the decision boundary $z = 0$ ([The perceptron: a neuron that draws a line](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/)). OR mirrors AND: AND has three rows of class 0 and one of class 1, and OR has one of class 0 and three of class 1, so its line cuts off the corner (0, 0) where AND's cut off (1, 1).

NAND and NOR show a general rule. Multiplying all three numbers by $-1$ turns every $z$ into $-z$, so every output flips, while the line $z = 0$ stays where it was. This holds as long as no row sits exactly on the line: a row with $z = 0$ keeps $z = 0$ and still gives 1. Multiplying all three by a positive number changes nothing, as [the perceptron post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/) showed for AND, so OR also works with $w_1 = w_2 = 2$ and $b = -1$, the first set doubled.

### NOT has one input

The **NOT** gate has one input and flips it: 0 gives 1, and 1 gives 0. The perceptron has one weight and a bias, $z = w_1x_1 + b$. With $w_1 = -1$ and $b = 0$, the inputs 0 and 1 give $z = 0$ and $z = -1$, so $\hat{y} = 1$ and $0$, which is NOT.

With one input the decision boundary is a single point on the axis, here $x_1 = 0$, where the input 0 sits and still gives 1 because $z = 0$ counts as 1; a bias of $0.5$ moves the point halfway between the inputs, to $x_1 = 0.5$, and also computes NOT.

## The bias as one more weight

```figure
neuron0
The bias drawn as a weight. An extra input x0, always 1, joins the neuron with the weight w0, which is the bias b.
```

The bias can be written as one more weight, $w_0$, on an extra input $x_0$ that is always 1, as [Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/) did. Then every term of the sum has the same shape:

$$
z = w_0x_0 + w_1x_1 + \dots + w_nx_n = \mathbf{w}^\top \tilde{x}
$$

Here $\mathbf{w} = (w_0, w_1, \dots, w_n)$ holds the bias and the $n$ weights, and $\tilde{x} = (1, x_1, \dots, x_n)$ is the input with a 1 put in front. $\mathbf{w}^\top \tilde{x}$ is their dot product: multiply matching entries and add. The two notations mean the same thing, $w_0 = b$, and some books mix them, drawing a weight $b$ on the input 1 and writing $w_0x_0$ in the formula. Some also write the sum as $h$; it is the same $z$. From here on, $b$ is the bias, and $w_0$ appears only where it shows why the bias is updated as it is.

## The perceptron learning algorithm

Choosing weights by hand works for two inputs and four rows. With a hundred inputs, or thousands of rows, a method must find them. The **perceptron learning algorithm** finds them from the rows themselves:

1. Set every weight and the bias to 0, or to small random numbers. Choose a learning rate $\eta$.
2. Take the rows one at a time. For each, compute $z$ and $\hat{y}$.
3. If $\hat{y}$ equals the target $y$, change nothing. If not, change every weight and the bias by the rule below.
4. After the last row, if any weight or the bias changed, go through all the rows again. If a whole pass changed nothing, stop.

One pass through all the rows is an **epoch**. The rule in step 3 is:

$$
\begin{aligned}
w_i &\leftarrow w_i + \eta\,(y - \hat{y})\,x_i \\
b &\leftarrow b + \eta\,(y - \hat{y})
\end{aligned}
$$

The arrow means "becomes": the right side is worked out with the old values and stored as the new one. $y$ is the target for the row, which some books call $t$; $\hat{y}$ is what the perceptron said; $x_i$ is input $i$ of that row; and $\eta$ (eta) is the **learning rate**, a small positive number that sets the size of each change. It is the $\alpha$ of [Gradient descent: walking down the cost curve](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/). The bias line is the weight line with $x_0 = 1$: the bias is the weight on an input that is always 1, so it is updated like any other weight.

The process works like fixing a failing test suite. Fix each failing test as it comes up, then run the whole suite again, because one fix can break a test that passed before, and stop when a full run passes.

### Why the change goes the right way

Both $y$ and $\hat{y}$ are 0 or 1, so $y - \hat{y}$ can be only $+1$, $-1$ or 0. When it is 0 the row was right, and nothing changes. When the perceptron said 0 and should have said 1, $y - \hat{y} = +1$, and each weight grows by $\eta$ times its input, which raises $z$ for this row. When it said 1 and should have said 0, each weight shrinks by the same amount, which lowers $z$. An input of 0 adds nothing to $z$, so the rule leaves its weight alone.

```figure
push
Two updates from the OR run below. The row that should give 1 has its z raised by 2, across 0. The row that should give 0 has its z lowered by 1.
```

How far $z$ moves can be worked out. Write $d = \eta(y - \hat{y})$ for the change. After the update the same row gives

$$
z_{\text{new}} = \sum_i (w_i + d\,x_i)\,x_i + (b + d) = z + d\left(x_1^2 + \dots + x_n^2 + 1\right)
$$

The bracket is always at least 1, so $z$ always moves the way the target asks. For the row (1, 0) with $d = +1$ the bracket is $1 + 0 + 1 = 2$, which is the rise of 2 in the figure. One update may not carry $z$ all the way across 0; the row is then still wrong in the next epoch and gets pushed again.

When the weights and the bias start at 0, the learning rate does not change what the perceptron says: every weight, and so every $z$, is $\eta$ times a number that does not depend on $\eta$ (a whole number for the gates), so changing $\eta$ only rescales the $z$ values and keeps their signs. The runs below use $\eta = 1$, which keeps the numbers whole; with a random start, $\eta$ matters, because it sets the size of the changes against the starting weights.

## NOT, learned by hand

The algorithm on the NOT gate, with $\eta = 1$ and $w_1 = b = 0$ at the start:

```figure
notrun
The NOT run in three states. The shaded part of the line is where the perceptron says 1, and the accent mark is the threshold point. A row on the wrong side is drawn as an accent outline: the square at the start, the triangle after the first update, and none after the second.
```

| Epoch | Row ($x_1$, $y$) | $w_1$, $b$ before | $z$ | $\hat{y}$ | Change | $w_1$, $b$ after |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 0, 1 | 0, 0 | 0 | 1 | none | 0, 0 |
| 1 | 1, 0 | 0, 0 | 0 | 1 | $d = -1$ | $-1$, $-1$ |
| 2 | 0, 1 | $-1$, $-1$ | $-1$ | 0 | $d = +1$ | $-1$, 0 |
| 2 | 1, 0 | $-1$, 0 | $-1$ | 0 | none | $-1$, 0 |
| 3 | 0, 1 | $-1$, 0 | 0 | 1 | none | $-1$, 0 |
| 3 | 1, 0 | $-1$, 0 | $-1$ | 0 | none | $-1$, 0 |

The update in epoch 2 moves only the bias, because that row's input is 0; epoch 3 changes nothing, so the run stops at $w_1 = -1$, $b = 0$, the weights found by hand above.

## OR, learned by hand

The same rule on OR, with $\eta = 1$, everything at 0 at the start, and the rows in table order. Before looking at the figure and the table, guess which row will cause the most updates.

```figure
orrun
The line after each of the five updates. Rows on the wrong side are drawn as accent outlines. The line starts as no line at all, moves to x2 = 0, then x2 = 1, swings to the diagonal, and ends at x1 + x2 = 1, where every row is right.
```

| Update | Epoch, row | $z$ | $\hat{y}$ | $y$ | $d$ | $w$, $b$ after |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 1, (0, 0) | 0 | 1 | 0 | $-1$ | (0, 0), $-1$ |
| 2 | 1, (0, 1) | $-1$ | 0 | 1 | $+1$ | (0, 1), 0 |
| 3 | 2, (0, 0) | 0 | 1 | 0 | $-1$ | (0, 1), $-1$ |
| 4 | 2, (1, 0) | $-1$ | 0 | 1 | $+1$ | (1, 1), 0 |
| 5 | 3, (0, 0) | 0 | 1 | 0 | $-1$ | (1, 1), $-1$ |

The rows not in the table were right when they were visited. In epoch 4 the rows give $z = -1, 0, 0, 1$, so $\hat{y} = 0, 1, 1, 1$, every row is right, and the run stops.

The row (0, 0) caused three of the five updates. Both of its inputs are 0, so the rule can change only the bias for it, while the other rows can move the weights too.

The final line, $x_1 + x_2 = 1$, passes straight through the corners (0, 1) and (1, 0), which sit on it with $z = 0$ and count as 1. The algorithm stops as soon as every row is right, and it does not look for a line with room on both sides, as the hand-chosen $b = -0.5$ had.

The demo steps through the same run, one row at a time. The small table at the top lists the four rows and puts a grey band behind the one being checked, with its $z$ and $\hat{y}$; the line under it gives the new weights when that row was wrong. On the plot, a row the current line gets wrong is drawn as a red outline. Tap next and watch the line move after each wrong row; back goes one row back.

```js canvas title="OR, learned one row at a time" size=340x480 hide-code
// The OR gate learned by the perceptron rule, one row at a time.
// The run is computed here from the rule itself: learning rate 1, weights
// and bias start at 0, rows in table order, stop after a pass with no change.
var rows = [[0, 0], [0, 1], [1, 0], [1, 1]];
var targets = [0, 1, 1, 1];          // OR

function step(z) { return z >= 0 ? 1 : 0; }

// Every state of the run: the start, then one state after each row visited.
var states = [{ w: [0, 0], b: 0, epoch: 0 }];
(function run() {
  var w = [0, 0], b = 0;
  for (var epoch = 1; epoch <= 20; epoch++) {
    var changes = 0;
    for (var r = 0; r < 4; r++) {
      var x = rows[r];
      var z = w[0] * x[0] + w[1] * x[1] + b;
      var yHat = step(z);
      var d = targets[r] - yHat;      // +1, -1 or 0
      if (d !== 0) {
        w = [w[0] + d * x[0], w[1] + d * x[1]];
        b = b + d;
        changes++;
      }
      states.push({ w: w, b: b, epoch: epoch, row: r, z: z, yHat: yHat, d: d, last: r === 3 && changes === 0 });
    }
    if (changes === 0) break;
  }
})();

var k = 0;                            // which state is shown
var BLUE = '#7895d8', ORANGE = '#f2a65a', GREY = '#8a8a99', TEXT = '#e6e6e6', OFF = '#4a4e5c', BAD = '#ff4d6d';
canvas.style.touchAction = 'manipulation'; // no double-tap zoom on quick taps

// The plot: the unit square with a margin, inputs from -0.35 to 1.35.
var S = 140, PAD = 0.35 * S, BOX = S + 2 * PAD;
var X0 = (w - BOX) / 2, Y0 = 160;
function px(v) { return X0 + PAD + v * S; }
function py(v) { return Y0 + PAD + (1 - v) * S; }
var LO = -0.35, HI = 1.35;

function fmt(v) { return v < 0 ? '−' + (-v) : String(v); }
function pair(a) { return '(' + fmt(a[0]) + ', ' + fmt(a[1]) + ')'; }

// Shade the part of the square where z >= 0, by clipping the square.
function shade(wt, b) {
  var sq = [[LO, LO], [HI, LO], [HI, HI], [LO, HI]], out = [];
  function f(p) { return wt[0] * p[0] + wt[1] * p[1] + b; }
  for (var i = 0; i < 4; i++) {
    var P = sq[i], Q = sq[(i + 1) % 4], fp = f(P), fq = f(Q);
    if (fp >= 0) out.push(P);
    if ((fp >= 0) !== (fq >= 0)) {
      var t = fp / (fp - fq);
      out.push([P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])]);
    }
  }
  if (out.length < 3) return;
  ctx.beginPath();
  ctx.moveTo(px(out[0][0]), py(out[0][1]));
  for (var j = 1; j < out.length; j++) ctx.lineTo(px(out[j][0]), py(out[j][1]));
  ctx.closePath();
  ctx.fillStyle = 'rgba(120, 149, 216, 0.18)';
  ctx.fill();
}

// The line z = 0, cut to the square.
function boundary(wt, b) {
  if (wt[0] === 0 && wt[1] === 0) return;
  var pts = [];
  if (wt[1] !== 0) [LO, HI].forEach(function (x) {
    var y = -(wt[0] * x + b) / wt[1];
    if (y >= LO - 1e-9 && y <= HI + 1e-9) pts.push([x, y]);
  });
  if (wt[0] !== 0) [LO, HI].forEach(function (y) {
    var x = -(wt[1] * y + b) / wt[0];
    if (x >= LO - 1e-9 && x <= HI + 1e-9) pts.push([x, y]);
  });
  if (pts.length < 2) return;
  ctx.beginPath();
  ctx.moveTo(px(pts[0][0]), py(pts[0][1]));
  ctx.lineTo(px(pts[pts.length - 1][0]), py(pts[pts.length - 1][1]));
  ctx.strokeStyle = TEXT;
  ctx.lineWidth = 2;
  ctx.stroke();
}

// A row: a blue triangle if its output should be 1, an orange square if 0.
// A row the current weights get right is filled; a row they get wrong is
// the same shape drawn as a red outline with no fill.
function corner(r, ok) {
  var x = px(rows[r][0]), y = py(rows[r][1]);
  ctx.beginPath();
  if (targets[r] === 1) { ctx.moveTo(x, y - 9); ctx.lineTo(x + 8, y + 6); ctx.lineTo(x - 8, y + 6); ctx.closePath(); ctx.fillStyle = BLUE; }
  else { ctx.rect(x - 7, y - 7, 14, 14); ctx.fillStyle = ORANGE; }
  if (ok) {
    ctx.fill();
  } else {
    ctx.strokeStyle = BAD;
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }
}

var BY = h - 44, BW = 96, BH = 32;
var buttons = [
  { label: 'back', x: 16, act: function () { if (k > 0) k--; } },
  { label: 'next', x: 122, act: function () { if (k < states.length - 1) k++; } },
  { label: 'end', x: 228, act: function () { k = states.length - 1; } }
];
function off(btn) { return btn.label === 'back' ? k === 0 : k === states.length - 1; }

// The small table of the four rows: its columns, and the height of a row.
var COLS = [20, 64, 150, 200, 250], TY = 42, TH = 16;

function draw() {
  var s = states[k], r;
  ctx.clearRect(0, 0, w, h);
  ctx.textAlign = 'left';

  // Top line: where the run is.
  ctx.font = 'bold 13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText(k === 0 ? 'start' : 'epoch ' + s.epoch + ', row ' + (s.row + 1) + ' of 4', 16, 20);

  // The table. The row being checked sits on a highlighted band and shows
  // its z and y-hat, worked out with the weights before its update.
  ctx.font = '12px monospace';
  ctx.fillStyle = GREY;
  ['row', 'input', 'y', 'z', 'ŷ'].forEach(function (t, i) { ctx.fillText(t, COLS[i], TY); });
  for (r = 0; r < 4; r++) {
    var ry = TY + TH * (r + 1), checked = k > 0 && r === s.row;
    if (checked) {
      ctx.fillStyle = 'rgba(138, 138, 153, 0.28)';
      ctx.fillRect(12, ry - 12, w - 24, TH);
    }
    ctx.fillStyle = checked ? TEXT : GREY;
    ctx.fillText(String(r + 1), COLS[0], ry);
    ctx.fillText(pair(rows[r]), COLS[1], ry);
    ctx.fillText(String(targets[r]), COLS[2], ry);
    if (checked) {
      ctx.fillText(fmt(s.z), COLS[3], ry);
      ctx.fillText(String(s.yHat), COLS[4], ry);
    }
  }

  // Under the table: what this row did.
  var LY = TY + TH * 5 + 10;
  if (k === 0) {
    ctx.fillStyle = GREY;
    ctx.fillText('w = (0, 0), b = 0, learning rate 1', 16, LY);
    ctx.fillText('tap next to check the first row', 16, LY + 18);
  } else {
    ctx.fillStyle = s.d === 0 ? GREY : TEXT;
    ctx.fillText(s.d === 0 ? 'right: no change' : 'wrong: w = ' + pair(s.w) + ', b = ' + fmt(s.b), 16, LY);
    if (s.last) {
      ctx.fillStyle = TEXT;
      ctx.fillText('a whole epoch with no change: stop', 16, LY + 18);
    }
  }

  // The plot, with the weights after this row.
  shade(s.w, s.b);
  ctx.strokeStyle = '#3a3a48';
  ctx.lineWidth = 1;
  ctx.strokeRect(X0, Y0, BOX, BOX);
  boundary(s.w, s.b);
  for (r = 0; r < 4; r++) {
    var z = s.w[0] * rows[r][0] + s.w[1] * rows[r][1] + s.b;
    corner(r, step(z) === targets[r]);
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = GREY;
  ctx.fillText('shaded: the perceptron says 1', w / 2, Y0 + BOX + 22);

  // The buttons.
  buttons.forEach(function (btn) {
    var dim = off(btn);
    ctx.strokeStyle = dim ? OFF : GREY;
    ctx.lineWidth = 1;
    ctx.strokeRect(btn.x, BY, BW, BH);
    ctx.fillStyle = dim ? OFF : TEXT;
    ctx.font = '14px monospace';
    ctx.fillText(btn.label, btn.x + BW / 2, BY + 21);
  });
}

// A tap or a click on a button. Each hit area reaches 4 units to each side
// and 9 above and below the button, so a finger has about 44 pixels to aim
// at on a phone, and the hit areas of two buttons never touch.
addListener(canvas, 'click', function (e) {
  var rect = canvas.getBoundingClientRect();
  var x = (e.clientX - rect.left) * (w / rect.width);
  var y = (e.clientY - rect.top) * (h / rect.height);
  buttons.forEach(function (btn) {
    if (x >= btn.x - 4 && x <= btn.x + BW + 4 && y >= BY - 9 && y <= BY + BH + 9 && !off(btn)) {
      btn.act();
      draw();
    }
  });
});

// Keyboard: Tab to the canvas, then the arrow keys step back and forward.
canvas.tabIndex = 0;
addListener(canvas, 'keydown', function (e) {
  if (e.key === 'ArrowRight' && k < states.length - 1) k++;
  else if (e.key === 'ArrowLeft' && k > 0) k--;
  else return;
  e.preventDefault();
  draw();
});

draw();
```

## When the algorithm stops

On the gates so far the algorithm stopped after a few epochs. The **perceptron convergence theorem** says this is guaranteed whenever it can be: if the rows are linearly separable, meaning one straight line (with more inputs, one flat plane) can split the two classes ([Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/); defined in full in [XOR, the limit of one line, and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/)), the algorithm makes a finite number of updates and then stops with every row right. It gives only an upper limit on the number of updates, which depends on how wide the gap between the classes is, and it does not say which of the many correct lines the algorithm ends on.

When no line can split the classes, the guarantee is gone. On XOR, which says 1 when exactly one input is 1, some row is always wrong, every epoch makes changes, and the algorithm never stops on its own ([XOR, the limit of one line, and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) shows why no line exists). A program running it needs a limit on the number of epochs.

A short notebook trains the perceptron in Python on AND, OR and XOR. Its training loop is the rule above:

```python
for epoch in range(epochs):
    errors = 0
    for xi, target in zip(X, y):
        z = np.dot(xi, w) + b
        y_hat = step(z)
        update = eta * (target - y_hat)
        w += update * xi          # perceptron update rule
        b += update
        errors += int(update != 0)
    if errors == 0:
        print(f"Converged after {epoch + 1} epochs.")
        break
```

It starts the two weights at small random numbers, the bias at 0, and uses $\eta = 0.1$ with at most 100 epochs. Its saved output:

| Gate | Stopped | Targets | Predicted | Accuracy |
| --- | --- | --- | --- | --- |
| AND | after 7 epochs | 0 0 0 1 | 0 0 0 1 | 1.0 |
| OR | after 5 epochs | 0 1 1 1 | 0 1 1 1 | 1.0 |
| XOR | never (100 epochs run) | 0 1 1 0 | 1 0 0 0 | 0.25 |

AND and OR are learned perfectly. XOR ran all 100 epochs and ended with one row of four right. The epoch counts differ from the hand runs because the start is random, not zero.

## Gradient descent, and the rule written correctly

The perceptron rule is one learning rule. The rule that trains almost every other network is gradient descent, which moves each weight against the slope of the error ([Gradient descent: walking down the cost curve](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/)):

$$
w_j^{\text{new}} = w_j^{\text{old}} - \eta\,\frac{\partial E}{\partial w_j}
$$

$E$ is the error, and $\partial E / \partial w_j$ is its partial derivative with respect to $w_j$: how fast the error changes as $w_j$ alone changes. The minus sign makes the step go downhill. Where the error rises as $w_j$ grows, the slope is positive and $w_j$ is lowered; where it falls, the slope is negative and $w_j$ is raised (the section "Why the minus sign does the right thing on both sides" of the gradient descent post).

A common slip writes this rule with a plus sign and an extra input on the end, $w_j + \eta\,(\partial E/\partial w_j)\,x_j$. That version is wrong twice: the plus sign makes the step go uphill, and the extra $x_j$ multiplies the step by the input a second time, since the derivative already contains it (shown below).

### Where the input belongs

Take a linear neuron, with no step, $\hat{y}_i = \sum_j w_jx_{ij}$, where $x_{ij}$ is input $j$ of row $i$ and $x_{i0} = 1$ carries the bias, and its mean squared error over $N$ rows, $E = (1/N)\sum_i (\hat{y}_i - y_i)^2$. Every partial derivative can be worked out, because $\hat{y}_i$ is written in terms of the weights and each $y_i$ is a known number from the data. The chain rule ([refreshed in week 1](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/)) gives it in two lines, using $\partial \hat{y}_i / \partial w_j = x_{ij}$:

$$
\begin{aligned}
\frac{\partial E}{\partial w_j} &= \frac{1}{N}\sum_{i=1}^{N} 2(\hat{y}_i - y_i)\,\frac{\partial \hat{y}_i}{\partial w_j} \\
&= \frac{2}{N}\sum_{i=1}^{N} (\hat{y}_i - y_i)\,x_{ij}
\end{aligned}
$$

Put into the gradient descent rule, the minus sign turns $(\hat{y}_i - y_i)$ into $(y_i - \hat{y}_i)$, so a plus sign and an $x_j$ belong next to the error, and not next to the derivative. For a single row the update is $w_j + 2\eta(y - \hat{y})x_j$, the same shape as the perceptron rule with the 2 taken into $\eta$. [Gradient descent for one neuron, derived with the chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/) works through the chain step by step.

### One step both ways

One row, $x = 2$ and $y = 5$, a linear neuron $\hat{y} = wx + b$ starting at $w = 1$ and $b = 0$, the error of that one row $E = (\hat{y} - y)^2$, and $\eta = 0.05$:

$$
\begin{aligned}
\hat{y} &= 1 \times 2 + 0 = 2, \qquad E = (2 - 5)^2 = 9 \\
\frac{\partial E}{\partial w} &= 2(\hat{y} - y) \times x = -12 \\
\frac{\partial E}{\partial b} &= 2(\hat{y} - y) \times 1 = -6
\end{aligned}
$$

| Rule | $w$ | $b$ | new $\hat{y}$ | new $E$ |
| --- | --- | --- | --- | --- |
| $w - \eta\,\partial E/\partial w$ | $1 - 0.05(-12) = 1.6$ | $0 - 0.05(-6) = 0.3$ | 3.5 | 2.25 |
| $w + \eta\,(\partial E/\partial w)\,x$ | $1 + 0.05(-12)(2) = -0.2$ | $0 + 0.05(-6)(1) = -0.3$ | $-0.7$ | 32.49 |

```figure
fix
The same start, a prediction of 2 against a target of 5, under the two rules. The minus sign moves the prediction towards 5. The plus sign with the extra x moves it away.
```

With the minus sign the error falls from 9 to 2.25. With the plus sign and the extra $x$ it grows from 9 to 32.49. This is the same step that [The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/) works with a half in the loss, $\frac{1}{2}(y - \hat{y})^2$, and $\eta = 0.1$: the half only rescales $\eta$, so the new weights are the same.

### Why the perceptron rule is not gradient descent

The two rules look alike, but the perceptron rule does not come from the derivative of the squared error, and through the step it cannot.

```figure
stepslope
The step function. It is flat on both sides of 0, so its slope is 0 everywhere except at the jump, where it has none.
```

Gradient descent passes the slope through the activation by the chain rule, and the step's slope is 0 everywhere except at $z = 0$, where it has none, so every gradient would be 0 and no weight would ever move. The perceptron rule puts the error $y - \hat{y}$ straight into the update instead, which works for this one neuron; the demo notebook's own comment says its rule is not gradient descent. It cannot train a hidden neuron, which has no target of its own to compare with, so week 4 of this subject replaces the step with the sigmoid ([XOR, the limit of one line, and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/)), a smooth S-shaped curve with a slope everywhere. [The perceptron rule against gradient descent, and one neuron trained in TensorFlow](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/) sets the two rules side by side and then trains one neuron by gradient descent on real data.

## Down the bowl: gradient descent and the learning rate

```figure
rates
The same error curve and the same start, with three learning rates. Too small crawls, about right reaches the minimum in a few steps, and too large jumps across the bowl and climbs.
```

For a linear neuron with the mean squared error, the error plotted against a weight is a bowl, and a convex one, with a single lowest point ([The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/) treats it and the learning rate in full). Gradient descent reads the slope, which is the partial derivative, takes a step downhill of $\eta$ times that slope, and repeats until it reaches the bottom, where the slope is 0. The learning rate is a hyperparameter, a setting chosen before training and not learned: too small, and the steps crawl; too large, and a step jumps past the bottom and lands higher each time. Values such as 0.01 and 0.001 are common first tries, taken from the range that [The loss bowl, the learning rate, and one step by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/) gives; the figure's 0.05, 0.3 and 1.05 suit only its own curve.

## What to remember

- One perceptron computes AND, OR, NAND, NOR and NOT; only the weights and the bias change. Multiplying all of them by $-1$ flips every output that is not exactly on the line, and by a positive number changes nothing.
- The bias is a weight $w_0$ on an input $x_0 = 1$, so $z = \mathbf{w}^\top \tilde{x}$, and it is updated like any other weight.
- The perceptron learning algorithm visits the rows in turn and, after each wrong one, sets $w_i \leftarrow w_i + \eta(y - \hat{y})x_i$ and $b \leftarrow b + \eta(y - \hat{y})$. One pass through the rows is an epoch, and it stops after an epoch with no change.
- Each update moves that row's $z$ the right way, by $d(x_1^2 + \dots + x_n^2 + 1)$, where $d = \eta(y - \hat{y})$. An input of 0 leaves its weight alone.
- On linearly separable data the algorithm always stops, on some correct line, which may touch a row. On XOR it never stops.
- Gradient descent is $w_j \leftarrow w_j - \eta\,\partial E/\partial w_j$: a minus sign, and no extra $x_j$. The input appears next to the error, $(y - \hat{y})x_j$, after the derivative is worked out.
- The step has slope 0, so gradient descent on the squared error cannot train a perceptron through it; a smooth activation such as the sigmoid fixes that.

## Test yourself

1. A perceptron has $w = (1, 0.5)$, $b = -1$ and $\eta = 0.5$. It is shown the row $(1, 1)$ with target 0. Work out $z$ and $\hat{y}$, apply the rule, and check the row again with the new weights.
2. In the OR run, the row (0, 0) could change only the bias. Say why, and say which kind of row can change every weight.
3. Run the algorithm on AND from $w = (0, 0)$, $b = 0$, with $\eta = 1$ and the rows in table order. Give the final weights and bias and the number of epochs, and say whether any row ends on the line.
4. For each, say whether the perceptron learning algorithm will stop: (a) NAND; (b) XOR; (c) two clusters of points that a straight line can split; (d) points of one class in a ring around the other class.
5. Draw the four corners and the line of NOR, $w = (-1, -1)$ and $b = 0.5$, and shade the side where it says 1. Then multiply all three numbers by $-1$: what does the drawing become, and which gate is it?
6. In the chain worked in [Why deep learning, and how a deep network trains](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/), the weight $w_2 = 3$ had the slope $\partial E/\partial w_2 = 4$, with a learning rate of 0.05. Give $w_2$ after one step with the minus sign and with a plus sign, and say which lowers the error.

> **Answers.**
>
> 1. $z = 1 + 0.5 - 1 = 0.5$, so $\hat{y} = 1$, which is wrong. $d = 0.5 \times (0 - 1) = -0.5$, so $w_1 = 1 - 0.5 = 0.5$, $w_2 = 0.5 - 0.5 = 0$ and $b = -1 - 0.5 = -1.5$. Now $z = 0.5 + 0 - 1.5 = -1$ and $\hat{y} = 0$, which is right. The change in $z$ is $-0.5 \times (1 + 1 + 1) = -1.5$, as the formula says.
> 2. Both of its inputs are 0, so $\eta(y - \hat{y})x_i = 0$ for both weights, and only the bias, whose input is always 1, moves. A row whose inputs are all non-zero, such as (1, 1), changes every weight.
> 3. $w = (2, 1)$ and $b = -3$, after 6 epochs: five make changes and the sixth makes none. The rows give $z = -3, -2, -1, 0$, so the row (1, 1) sits on the line $2x_1 + x_2 = 3$ and counts as 1. The answer is lopsided ($w_1 \ne w_2$) because the rows are visited in a fixed order; a hand choice such as $w = (1, 1)$, $b = -1.5$ is just as correct.
> 4. (a) Yes: one line splits NAND, so the convergence theorem applies. (b) No: no line splits XOR, and some row is always wrong. (c) Yes. (d) No: no straight line can split a ring from its centre.
> 5. The line $x_1 + x_2 = 0.5$ cuts off the corner (0, 0), and only that corner's side is shaded. With $w = (1, 1)$ and $b = -0.5$ the line stays and the shading moves to the other side, covering the three other corners: that is OR.
> 6. With the minus sign, $3 - 0.05 \times 4 = 2.8$. With a plus sign, $3 + 0.05 \times 4 = 3.2$. The positive slope means the error rises as $w_2$ grows, so 2.8 lowers it and 3.2 raises it.

## Figures

```html figure=gates
<svg viewBox="0 0 300 358" role="img" aria-label="Four small plots of the corners (0,0), (0,1), (1,0) and (1,1). Triangles are rows whose output should be 1, squares rows whose output should be 0, and the shaded side of each line is where the perceptron says 1. AND: the line x1 + x2 = 1.5 leaves only (1,1) on the shaded side. OR: the line x1 + x2 = 0.5 leaves only (0,0) unshaded. NAND: the same line as AND, with the other side shaded. NOR: the same line as OR, with only (0,0) shaded.">
  <style>.gates-yes { fill: var(--accent); fill-opacity: 0.10; } .gates-frame { fill: none; stroke: var(--line); } .gates-bound { stroke-width: 2; } .gates-one { fill: var(--fg); } .gates-zero { fill: var(--muted); }</style>
  <text class="fig-text" x="14" y="16">AND</text>
  <text class="fig-note" x="14" y="29">w = 1, 1; b = −1.5</text>
  <path class="gates-yes" d="M150.0 130.0 L150.0 34.0 L54.0 34.0 Z"/>
  <rect class="gates-frame" x="14.5" y="34.5" width="135" height="135"/>
  <path class="fig-line fig-focus gates-bound" d="M150.0 130.0 L54.0 34.0"/>
  <rect class="gates-zero" x="36.0" y="136.0" width="12" height="12"/>
  <rect class="gates-zero" x="36.0" y="56.0" width="12" height="12"/>
  <rect class="gates-zero" x="116.0" y="136.0" width="12" height="12"/>
  <path class="gates-one" d="M122.0 55.5 L129.0 68.0 L115.0 68.0 Z"/>
  <text class="fig-text" x="162" y="16">OR</text>
  <text class="fig-note" x="162" y="29">w = 1, 1; b = −0.5</text>
  <path class="gates-yes" d="M258.0 170.0 L298.0 170.0 L298.0 34.0 L162.0 34.0 L162.0 74.0 Z"/>
  <rect class="gates-frame" x="162.5" y="34.5" width="135" height="135"/>
  <path class="fig-line fig-focus gates-bound" d="M162.0 74.0 L258.0 170.0"/>
  <rect class="gates-zero" x="184.0" y="136.0" width="12" height="12"/>
  <path class="gates-one" d="M190.0 55.5 L197.0 68.0 L183.0 68.0 Z"/>
  <path class="gates-one" d="M270.0 135.5 L277.0 148.0 L263.0 148.0 Z"/>
  <path class="gates-one" d="M270.0 55.5 L277.0 68.0 L263.0 68.0 Z"/>
  <text class="fig-text" x="14" y="196">NAND</text>
  <text class="fig-note" x="14" y="209">w = −1, −1; b = 1.5</text>
  <path class="gates-yes" d="M14.0 350.0 L150.0 350.0 L150.0 310.0 L54.0 214.0 L14.0 214.0 Z"/>
  <rect class="gates-frame" x="14.5" y="214.5" width="135" height="135"/>
  <path class="fig-line fig-focus gates-bound" d="M150.0 310.0 L54.0 214.0"/>
  <path class="gates-one" d="M42.0 315.5 L49.0 328.0 L35.0 328.0 Z"/>
  <path class="gates-one" d="M42.0 235.5 L49.0 248.0 L35.0 248.0 Z"/>
  <path class="gates-one" d="M122.0 315.5 L129.0 328.0 L115.0 328.0 Z"/>
  <rect class="gates-zero" x="116.0" y="236.0" width="12" height="12"/>
  <text class="fig-text" x="162" y="196">NOR</text>
  <text class="fig-note" x="162" y="209">w = −1, −1; b = 0.5</text>
  <path class="gates-yes" d="M162.0 350.0 L258.0 350.0 L162.0 254.0 Z"/>
  <rect class="gates-frame" x="162.5" y="214.5" width="135" height="135"/>
  <path class="fig-line fig-focus gates-bound" d="M162.0 254.0 L258.0 350.0"/>
  <path class="gates-one" d="M190.0 315.5 L197.0 328.0 L183.0 328.0 Z"/>
  <rect class="gates-zero" x="184.0" y="236.0" width="12" height="12"/>
  <rect class="gates-zero" x="264.0" y="316.0" width="12" height="12"/>
  <rect class="gates-zero" x="264.0" y="236.0" width="12" height="12"/>
</svg>
```

```html figure=neuron0
<svg viewBox="0 0 300 166" role="img" aria-label="A perceptron with three inputs drawn left to right. The top input, highlighted, is x0 = 1, a constant, joined to the neuron by the weight w0 = b. Below it are x1 and x2 with weights w1 and w2. The neuron forms the sum z and applies the step, and gives the output y-hat. An arrow under it points forward.">
  <style>.neuron0-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .neuron0-one { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .neuron0-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; }</style>
  <defs><marker id="neuron0-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <path class="neuron0-wire" d="M73.5 37.2 L165.0 67.7 M74.0 74.0 L164.0 74.0 M73.5 110.8 L165.0 80.3"/>
  <path class="neuron0-wire" d="M204 74 H240"/>
  <circle class="neuron0-one" cx="64" cy="34" r="10"/>
  <circle class="neuron0-node" cx="64" cy="74" r="10"/>
  <circle class="neuron0-node" cx="64" cy="114" r="10"/>
  <circle class="neuron0-node" cx="184" cy="74" r="20"/>
  <text class="fig-text" x="46" y="38" text-anchor="end">x<tspan dy="3">0</tspan><tspan dy="-3"> = 1</tspan></text>
  <text class="fig-note" x="46" y="78" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="46" y="118" text-anchor="end">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="92" y="40">w<tspan dy="3">0</tspan><tspan dy="-3"> = b</tspan></text>
  <text class="fig-note" x="104" y="68">w<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="96" y="120">w<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="184" y="78" text-anchor="middle">z</text>
  <text class="fig-note" x="184" y="110" text-anchor="middle">sum, then step</text>
  <text class="fig-note" x="246" y="78">ŷ</text>
  <path class="fig-line" d="M64 140 H252" marker-end="url(#neuron0-arrow)"/>
  <text class="fig-note" x="158" y="158" text-anchor="middle">forward</text>
</svg>
```

```html figure=push
<svg viewBox="0 0 300 168" role="img" aria-label="Two number lines of z for one row, with z = 0 marked and the side z at least 0, where the perceptron says 1, shaded. Top: row (1, 0) said 0 but should say 1; its z moves from -1 to +1, up by 2, across 0 into the shaded side. Bottom: row (0, 0) said 1 but should say 0; its z moves from 0 to -1, down by 1, out of the shaded side.">
  <style>.push-yes { fill: var(--accent); fill-opacity: 0.10; } .push-zero { stroke-width: 1.5; } .push-before { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .push-after { fill: var(--accent); stroke: var(--accent); }</style>
  <defs><marker id="push-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="24" y="16">row (1, 0): said 0, should be 1</text>
  <rect class="push-yes" x="150.0" y="46" width="126.0" height="20"/>
  <path class="fig-line" d="M24.0 56 H276.0"/>
  <path class="fig-line" d="M45.0 66 V70"/>
  <path class="fig-line" d="M97.5 66 V70"/>
  <path class="fig-line" d="M150.0 66 V70"/>
  <path class="fig-line" d="M202.5 66 V70"/>
  <path class="fig-line" d="M255.0 66 V70"/>
  <path class="fig-line fig-focus push-zero" d="M150.0 44 V68"/>
  <path class="fig-line" d="M97.5 34 H201.5" marker-end="url(#push-arrow)"/>
  <text class="fig-note" x="150.0" y="29" text-anchor="middle">z +2</text>
  <circle class="push-before" cx="97.5" cy="56" r="4"/>
  <circle class="push-after" cx="202.5" cy="56" r="4"/>
  <text class="fig-text" x="24" y="94">row (0, 0): said 1, should be 0</text>
  <rect class="push-yes" x="150.0" y="124" width="126.0" height="20"/>
  <path class="fig-line" d="M24.0 134 H276.0"/>
  <path class="fig-line" d="M45.0 144 V148"/>
  <path class="fig-line" d="M97.5 144 V148"/>
  <path class="fig-line" d="M150.0 144 V148"/>
  <path class="fig-line" d="M202.5 144 V148"/>
  <path class="fig-line" d="M255.0 144 V148"/>
  <path class="fig-line fig-focus push-zero" d="M150.0 122 V146"/>
  <path class="fig-line" d="M150.0 112 H98.5" marker-end="url(#push-arrow)"/>
  <text class="fig-note" x="123.8" y="107" text-anchor="middle">z −1</text>
  <circle class="push-before" cx="150.0" cy="134" r="4"/>
  <circle class="push-after" cx="97.5" cy="134" r="4"/>
  <text class="fig-note" x="45.0" y="161" text-anchor="middle">−2</text>
  <text class="fig-note" x="97.5" y="161" text-anchor="middle">−1</text>
  <text class="fig-note" x="150.0" y="161" text-anchor="middle">0</text>
  <text class="fig-note" x="202.5" y="161" text-anchor="middle">1</text>
  <text class="fig-note" x="255.0" y="161" text-anchor="middle">2</text>
  <text class="fig-note" x="276" y="161" text-anchor="end">z</text>
</svg>
```

```html figure=notrun
<svg viewBox="0 0 300 212" role="img" aria-label="Three number lines for the input x1 of the NOT gate, one per state of the run. The triangle at x1 = 0 should give 1, the square at x1 = 1 should give 0. The shaded part is where the perceptron says 1. At the start, w1 = 0 and b = 0, the whole line is shaded, so the square is wrong and drawn as an accent outline. After update 1, w1 = -1 and b = -1, only x1 up to -1 is shaded, so the triangle is wrong and drawn as an accent outline. After update 2, w1 = -1 and b = 0, the threshold sits at x1 = 0: the triangle is on the shaded side and the square is not, so both are right.">
  <style>.notrun-yes { fill: var(--accent); fill-opacity: 0.10; } .notrun-thr { stroke-width: 2; } .notrun-one { fill: var(--fg); } .notrun-zero { fill: var(--muted); } .notrun-wrong { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="24" y="16">start: w<tspan dy="3">1</tspan><tspan dy="-3"> = 0, b = 0</tspan></text>
  <rect class="notrun-yes" x="24.0" y="32" width="252.0" height="24"/>
  <path class="fig-line" d="M24.0 44 H276.0"/>
  <path class="fig-line" d="M71.2 56 V60"/>
  <path class="fig-line" d="M150.0 56 V60"/>
  <path class="fig-line" d="M228.8 56 V60"/>
  <path class="notrun-one" d="M150.0 37.5 L157.0 50 L143.0 50 Z"/>
  <rect class="notrun-wrong" x="222.8" y="38" width="12" height="12"/>
  <text class="fig-note" x="24" y="82">update 1: w<tspan dy="3">1</tspan><tspan dy="-3"> = −1, b = −1</tspan></text>
  <rect class="notrun-yes" x="24.0" y="98" width="47.2" height="24"/>
  <path class="fig-line" d="M24.0 110 H276.0"/>
  <path class="fig-line" d="M71.2 122 V126"/>
  <path class="fig-line" d="M150.0 122 V126"/>
  <path class="fig-line" d="M228.8 122 V126"/>
  <path class="fig-line fig-focus notrun-thr" d="M71.2 96 V124"/>
  <path class="notrun-wrong" d="M150.0 103.5 L157.0 116 L143.0 116 Z"/>
  <rect class="notrun-zero" x="222.8" y="104" width="12" height="12"/>
  <text class="fig-text" x="24" y="148">update 2: w<tspan dy="3">1</tspan><tspan dy="-3"> = −1, b = 0</tspan></text>
  <rect class="notrun-yes" x="24.0" y="164" width="126.0" height="24"/>
  <path class="fig-line" d="M24.0 176 H276.0"/>
  <path class="fig-line" d="M71.2 188 V192"/>
  <path class="fig-line" d="M150.0 188 V192"/>
  <path class="fig-line" d="M228.8 188 V192"/>
  <path class="fig-line fig-focus notrun-thr" d="M150.0 162 V190"/>
  <path class="notrun-one" d="M150.0 169.5 L157.0 182 L143.0 182 Z"/>
  <rect class="notrun-zero" x="222.8" y="170" width="12" height="12"/>
  <text class="fig-note" x="71.2" y="204" text-anchor="middle">−1</text>
  <text class="fig-note" x="150.0" y="204" text-anchor="middle">0</text>
  <text class="fig-note" x="228.8" y="204" text-anchor="middle">1</text>
  <text class="fig-note" x="276" y="204" text-anchor="end">x<tspan dy="3">1</tspan></text>
</svg>
```

```html figure=orrun
<svg viewBox="0 0 300 415" role="img" aria-label="Six small plots of the four OR corners, one per state of the run, shaded where the perceptron says 1. A row on the wrong side is drawn as an accent outline. Start, w = (0,0), b = 0: everything shaded, so (0,0) is wrong. After update 1, b = -1: nothing shaded, three rows wrong. After update 2, w = (0,1), b = 0: the line x2 = 0, with (0,0) and (1,0) on it, so (0,0) is wrong. After update 3, b = -1: the line x2 = 1, so (1,0) is wrong. After update 4, w = (1,1), b = 0: the line x1 + x2 = 0 through (0,0), so (0,0) is wrong. After update 5, b = -1: the line x1 + x2 = 1, which passes through (0,1) and (1,0) and leaves (0,0) alone on the unshaded side. Every row is now right.">
  <style>.orrun-yes { fill: var(--accent); fill-opacity: 0.10; } .orrun-frame { fill: none; stroke: var(--line); } .orrun-bound { stroke-width: 2; } .orrun-one { fill: var(--fg); } .orrun-zero { fill: var(--muted); } .orrun-wrong { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="14" y="16.0">start</text>
  <text class="fig-note" x="14" y="29.0">w = (0, 0), b = 0</text>
  <path class="orrun-yes" d="M14.0 129.2 L109.2 129.2 L109.2 34.0 L14.0 34.0 Z"/>
  <rect class="orrun-frame" x="14.5" y="34.5" width="94" height="94"/>
  <rect class="orrun-wrong" x="27.6" y="103.6" width="12" height="12"/>
  <path class="orrun-one" d="M33.6 47.1 L40.6 59.6 L26.6 59.6 Z"/>
  <path class="orrun-one" d="M89.6 103.1 L96.6 115.6 L82.6 115.6 Z"/>
  <path class="orrun-one" d="M89.6 47.1 L96.6 59.6 L82.6 59.6 Z"/>
  <text class="fig-note" x="162" y="16.0">1: row (0, 0)</text>
  <text class="fig-note" x="162" y="29.0">w = (0, 0), b = −1</text>
  <rect class="orrun-frame" x="162.5" y="34.5" width="94" height="94"/>
  <rect class="orrun-zero" x="175.6" y="103.6" width="12" height="12"/>
  <path class="orrun-wrong" d="M181.6 47.1 L188.6 59.6 L174.6 59.6 Z"/>
  <path class="orrun-wrong" d="M237.6 103.1 L244.6 115.6 L230.6 115.6 Z"/>
  <path class="orrun-wrong" d="M237.6 47.1 L244.6 59.6 L230.6 59.6 Z"/>
  <text class="fig-note" x="14" y="155.2">2: row (0, 1)</text>
  <text class="fig-note" x="14" y="168.2">w = (0, 1), b = 0</text>
  <path class="orrun-yes" d="M109.2 248.8 L109.2 173.2 L14.0 173.2 L14.0 248.8 Z"/>
  <rect class="orrun-frame" x="14.5" y="173.7" width="94" height="94"/>
  <path class="fig-line fig-focus orrun-bound" d="M14.0 248.8 L109.2 248.8"/>
  <rect class="orrun-wrong" x="27.6" y="242.8" width="12" height="12"/>
  <path class="orrun-one" d="M33.6 186.3 L40.6 198.8 L26.6 198.8 Z"/>
  <path class="orrun-one" d="M89.6 242.3 L96.6 254.8 L82.6 254.8 Z"/>
  <path class="orrun-one" d="M89.6 186.3 L96.6 198.8 L82.6 198.8 Z"/>
  <text class="fig-note" x="162" y="155.2">3: row (0, 0)</text>
  <text class="fig-note" x="162" y="168.2">w = (0, 1), b = −1</text>
  <path class="orrun-yes" d="M257.2 192.8 L257.2 173.2 L162.0 173.2 L162.0 192.8 Z"/>
  <rect class="orrun-frame" x="162.5" y="173.7" width="94" height="94"/>
  <path class="fig-line fig-focus orrun-bound" d="M162.0 192.8 L257.2 192.8"/>
  <rect class="orrun-zero" x="175.6" y="242.8" width="12" height="12"/>
  <path class="orrun-one" d="M181.6 186.3 L188.6 198.8 L174.6 198.8 Z"/>
  <path class="orrun-wrong" d="M237.6 242.3 L244.6 254.8 L230.6 254.8 Z"/>
  <path class="orrun-one" d="M237.6 186.3 L244.6 198.8 L230.6 198.8 Z"/>
  <text class="fig-note" x="14" y="294.4">4: row (1, 0)</text>
  <text class="fig-note" x="14" y="307.4">w = (1, 1), b = 0</text>
  <path class="orrun-yes" d="M53.2 407.6 L109.2 407.6 L109.2 312.4 L14.0 312.4 L14.0 368.4 Z"/>
  <rect class="orrun-frame" x="14.5" y="312.9" width="94" height="94"/>
  <path class="fig-line fig-focus orrun-bound" d="M14.0 368.4 L53.2 407.6"/>
  <rect class="orrun-wrong" x="27.6" y="382.0" width="12" height="12"/>
  <path class="orrun-one" d="M33.6 325.5 L40.6 338.0 L26.6 338.0 Z"/>
  <path class="orrun-one" d="M89.6 381.5 L96.6 394.0 L82.6 394.0 Z"/>
  <path class="orrun-one" d="M89.6 325.5 L96.6 338.0 L82.6 338.0 Z"/>
  <text class="fig-text" x="162" y="294.4">5: row (0, 0)</text>
  <text class="fig-note" x="162" y="307.4">w = (1, 1), b = −1</text>
  <path class="orrun-yes" d="M257.2 407.6 L257.2 407.6 L257.2 312.4 L162.0 312.4 L162.0 312.4 Z"/>
  <rect class="orrun-frame" x="162.5" y="312.9" width="94" height="94"/>
  <path class="fig-line fig-focus orrun-bound" d="M162.0 312.4 L257.2 407.6"/>
  <rect class="orrun-zero" x="175.6" y="382.0" width="12" height="12"/>
  <path class="orrun-one" d="M181.6 325.5 L188.6 338.0 L174.6 338.0 Z"/>
  <path class="orrun-one" d="M237.6 381.5 L244.6 394.0 L230.6 394.0 Z"/>
  <path class="orrun-one" d="M237.6 325.5 L244.6 338.0 L230.6 338.0 Z"/>
</svg>
```

```html figure=fix
<svg viewBox="0 0 300 204" role="img" aria-label="Two number lines of the prediction y-hat, with the target y = 5 marked. Both start at y-hat = 2, an error E of 9. Top, the rule with a minus sign: y-hat moves to 3.5, a gap of 1.5 from 5, and the error falls to 2.25. Bottom, the rule with a plus sign and an extra x: y-hat moves to -0.7, a gap of 5.7 from 5, and the error grows to 32.49.">
  <style>.fix-target { stroke-width: 1.5; } .fix-start { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; } .fix-new { fill: var(--accent); stroke: var(--accent); }</style>
  <defs><marker id="fix-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="20" y="16">minus sign: error falls</text>
  <path class="fig-line" d="M20.0 48 H280.0"/>
  <path class="fig-line" d="M73.3 44 V52"/>
  <path class="fig-line" d="M140.0 44 V52"/>
  <path class="fig-line" d="M240.0 44 V52"/>
  <path class="fig-line fig-focus fix-target" d="M240.0 38 V58"/>
  <text class="fig-note" x="240.0" y="34" text-anchor="middle">y = 5</text>
  <path class="fig-line" d="M140.0 38 Q165.0 22 190.0 38" marker-end="url(#fix-arrow)"/>
  <circle class="fix-start" cx="140.0" cy="48" r="4"/>
  <circle class="fix-new" cx="190.0" cy="48" r="4"/>
  <text class="fig-note" x="190.0" y="66" text-anchor="middle">3.5</text>
  <text class="fig-note" x="140.0" y="66" text-anchor="middle">start 2</text>
  <text class="fig-note" x="73.3" y="66" text-anchor="middle">0</text>
  <path class="fig-line fix-err" d="M190.0 74 V82 M190.0 78 H240.0 M240.0 74 V82"/>
  <text class="fig-note" x="215.0" y="93" text-anchor="middle">gap 1.5, E = 2.25</text>
  <text class="fig-text" x="20" y="116">plus sign, extra x: grows</text>
  <path class="fig-line" d="M20.0 148 H280.0"/>
  <path class="fig-line" d="M73.3 144 V152"/>
  <path class="fig-line" d="M140.0 144 V152"/>
  <path class="fig-line" d="M240.0 144 V152"/>
  <path class="fig-line fig-focus fix-target" d="M240.0 138 V158"/>
  <text class="fig-note" x="240.0" y="134" text-anchor="middle">y = 5</text>
  <path class="fig-line" d="M140.0 138 Q95.0 122 50.0 138" marker-end="url(#fix-arrow)"/>
  <circle class="fix-start" cx="140.0" cy="148" r="4"/>
  <circle class="fix-new" cx="50.0" cy="148" r="4"/>
  <text class="fig-note" x="50.0" y="166" text-anchor="middle">−0.7</text>
  <text class="fig-note" x="73.3" y="166" text-anchor="middle">0</text>
  <text class="fig-note" x="140.0" y="166" text-anchor="middle">start 2</text>
  <path class="fig-line fix-err" d="M50.0 174 V182 M50.0 178 H240.0 M240.0 174 V182"/>
  <text class="fig-note" x="145.0" y="193" text-anchor="middle">gap 5.7, E = 32.49</text>
</svg>
```

```html figure=stepslope
<svg viewBox="0 0 300 140" role="img" aria-label="The step function: y-hat is 0 for every z below 0 and 1 for z at least 0. Both flat parts are marked slope 0. At z = 0 the output jumps from 0 to 1, where there is no slope at all.">
  <style>.stepslope-step { stroke-width: 2; } .stepslope-open { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .stepslope-shut { fill: var(--accent); }</style>
  <path class="fig-line" d="M40 116 H276"/>
  <path class="fig-line" d="M158.0 24 V120"/>
  <path class="fig-line fig-focus stepslope-step" d="M40 104 H154.0 M162.0 44 H276"/>
  <circle class="stepslope-open" cx="158.0" cy="104" r="3.5"/>
  <circle class="stepslope-shut" cx="158.0" cy="44" r="3.5"/>
  <text class="fig-note" x="150.0" y="48" text-anchor="end">1</text>
  <text class="fig-note" x="166.0" y="108">0</text>
  <text class="fig-note" x="166.0" y="30">ŷ</text>
  <text class="fig-note" x="276" y="132" text-anchor="end">z</text>
  <text class="fig-text" x="99.0" y="94" text-anchor="middle">slope 0</text>
  <text class="fig-text" x="217.0" y="34" text-anchor="middle">slope 0</text>
  <text class="fig-note" x="168.0" y="78">jump: no slope</text>
</svg>
```

```html figure=rates
<svg viewBox="0 0 300 304" role="img" aria-label="Three copies of the same bowl-shaped error curve, each with the same start high on the left side and the first few steps of gradient descent. Learning rate 0.05, too small: five short steps, still high on the left. Learning rate 0.3, about right: the steps reach the bottom of the bowl, the minimum, in a few moves. Learning rate 1.05, too large: each step jumps across the bowl and lands higher than the last.">
  <style>.rates-ball { fill: var(--accent); } .rates-start { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; }</style>
  <text class="fig-note" x="24" y="16">too small: 0.05</text>
  <path class="fig-line" d="M24.0 25.3 L28.5 29.7 L33.0 33.9 L37.5 38.0 L42.0 41.9 L46.5 45.7 L51.0 49.3 L55.5 52.7 L60.0 56.0 L64.5 59.1 L69.0 62.1 L73.5 64.9 L78.0 67.5 L82.5 70.0 L87.0 72.3 L91.5 74.5 L96.0 76.5 L100.5 78.3 L105.0 80.0 L109.5 81.5 L114.0 82.9 L118.5 84.1 L123.0 85.1 L127.5 86.0 L132.0 86.7 L136.5 87.3 L141.0 87.7 L145.5 87.9 L150.0 88.0 L154.5 87.9 L159.0 87.7 L163.5 87.3 L168.0 86.7 L172.5 86.0 L177.0 85.1 L181.5 84.1 L186.0 82.9 L190.5 81.5 L195.0 80.0 L199.5 78.3 L204.0 76.5 L208.5 74.5 L213.0 72.3 L217.5 70.0 L222.0 67.5 L226.5 64.9 L231.0 62.1 L235.5 59.1 L240.0 56.0 L244.5 52.7 L249.0 49.3 L253.5 45.7 L258.0 41.9 L262.5 38.0 L267.0 33.9 L271.5 29.7 L276.0 25.3"/>
  <path class="fig-line fig-focus" d="M60.0 56.0 L69.0 62.1 L77.1 67.0 L84.4 71.0 L91.0 74.2 L96.9 76.8"/>
  <circle class="rates-start" cx="60.0" cy="56.0" r="3.5"/>
  <circle class="rates-ball" cx="69.0" cy="62.1" r="3.5"/>
  <circle class="rates-ball" cx="77.1" cy="67.0" r="3.5"/>
  <circle class="rates-ball" cx="84.4" cy="71.0" r="3.5"/>
  <circle class="rates-ball" cx="91.0" cy="74.2" r="3.5"/>
  <circle class="rates-ball" cx="96.9" cy="76.8" r="3.5"/>
  <text class="fig-text" x="24" y="116">about right: 0.3</text>
  <path class="fig-line" d="M24.0 125.3 L28.5 129.7 L33.0 133.9 L37.5 138.0 L42.0 141.9 L46.5 145.7 L51.0 149.3 L55.5 152.7 L60.0 156.0 L64.5 159.1 L69.0 162.1 L73.5 164.9 L78.0 167.5 L82.5 170.0 L87.0 172.3 L91.5 174.5 L96.0 176.5 L100.5 178.3 L105.0 180.0 L109.5 181.5 L114.0 182.9 L118.5 184.1 L123.0 185.1 L127.5 186.0 L132.0 186.7 L136.5 187.3 L141.0 187.7 L145.5 187.9 L150.0 188.0 L154.5 187.9 L159.0 187.7 L163.5 187.3 L168.0 186.7 L172.5 186.0 L177.0 185.1 L181.5 184.1 L186.0 182.9 L190.5 181.5 L195.0 180.0 L199.5 178.3 L204.0 176.5 L208.5 174.5 L213.0 172.3 L217.5 170.0 L222.0 167.5 L226.5 164.9 L231.0 162.1 L235.5 159.1 L240.0 156.0 L244.5 152.7 L249.0 149.3 L253.5 145.7 L258.0 141.9 L262.5 138.0 L267.0 133.9 L271.5 129.7 L276.0 125.3"/>
  <path class="fig-line fig-focus" d="M60.0 156.0 L114.0 182.9 L135.6 187.2 L144.2 187.9 L147.7 188.0"/>
  <circle class="rates-start" cx="60.0" cy="156.0" r="3.5"/>
  <circle class="rates-ball" cx="114.0" cy="182.9" r="3.5"/>
  <circle class="rates-ball" cx="135.6" cy="187.2" r="3.5"/>
  <circle class="rates-ball" cx="144.2" cy="187.9" r="3.5"/>
  <circle class="rates-ball" cx="147.7" cy="188.0" r="3.5"/>
  <text class="fig-note" x="150.0" y="204" text-anchor="middle">minimum</text>
  <text class="fig-note" x="24" y="216">too large: 1.05</text>
  <path class="fig-line" d="M24.0 225.3 L28.5 229.7 L33.0 233.9 L37.5 238.0 L42.0 241.9 L46.5 245.7 L51.0 249.3 L55.5 252.7 L60.0 256.0 L64.5 259.1 L69.0 262.1 L73.5 264.9 L78.0 267.5 L82.5 270.0 L87.0 272.3 L91.5 274.5 L96.0 276.5 L100.5 278.3 L105.0 280.0 L109.5 281.5 L114.0 282.9 L118.5 284.1 L123.0 285.1 L127.5 286.0 L132.0 286.7 L136.5 287.3 L141.0 287.7 L145.5 287.9 L150.0 288.0 L154.5 287.9 L159.0 287.7 L163.5 287.3 L168.0 286.7 L172.5 286.0 L177.0 285.1 L181.5 284.1 L186.0 282.9 L190.5 281.5 L195.0 280.0 L199.5 278.3 L204.0 276.5 L208.5 274.5 L213.0 272.3 L217.5 270.0 L222.0 267.5 L226.5 264.9 L231.0 262.1 L235.5 259.1 L240.0 256.0 L244.5 252.7 L249.0 249.3 L253.5 245.7 L258.0 241.9 L262.5 238.0 L267.0 233.9 L271.5 229.7 L276.0 225.3"/>
  <path class="fig-line fig-focus" d="M60.0 256.0 L249.0 249.3 L41.1 241.1 L269.8 231.3"/>
  <circle class="rates-start" cx="60.0" cy="256.0" r="3.5"/>
  <circle class="rates-ball" cx="249.0" cy="249.3" r="3.5"/>
  <circle class="rates-ball" cx="41.1" cy="241.1" r="3.5"/>
  <circle class="rates-ball" cx="269.8" cy="231.3" r="3.5"/>
</svg>
```
