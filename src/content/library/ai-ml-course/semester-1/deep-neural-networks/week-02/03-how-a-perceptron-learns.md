---
title: "Logic gates, and how a perceptron learns its weights"
date: 2026-11-01
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Finding perceptron weights for OR, NAND, NOR and NOT by hand, then letting the perceptron learning algorithm find them on its own."
---

In the [previous post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/), we picked weights for an AND gate by hand: write one condition per row of the truth table, then find numbers that satisfy all of them. That works for two inputs and four rows. With a hundred inputs or thousands of rows, it does not. This post builds up to the **perceptron learning algorithm**, a method that finds the weights from the rows on its own. Its update rule looks like gradient descent, the method behind almost every larger network, but it is a different rule. The difference explains why later networks drop the step function.

## OR from its truth table

A quick reminder: a [perceptron](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/) computes $z = w_1 x_1 + w_2 x_2 + b$ and outputs $\hat{y} = 1$ when $z \ge 0$, otherwise 0. A [logic gate](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/) takes inputs that are 0 or 1 and gives an output that is 0 or 1, defined by its [truth table](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/).

OR outputs 1 when at least one input is 1. Before reading on, try it yourself: write the truth table for OR, then look for values of $w_1$, $w_2$ and $b$ that make the perceptron match it.

The method is the same as for [AND](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/): rows with target 0 need $z < 0$, rows with target 1 need $z \ge 0$. Writing [one condition per row](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/):

| Row, target | $z$, and what OR needs |
| --- | --- |
| (0, 0), 0 | $b < 0$ |
| (0, 1), 1 | $w_2 + b \ge 0$ |
| (1, 0), 1 | $w_1 + b \ge 0$ |
| (1, 1), 1 | $w_1 + w_2 + b \ge 0$ |

Pick $b = -1$: that meets the first condition. Then the second and third require $w_1 \ge 1$ and $w_2 \ge 1$. The fourth condition never adds anything for OR: from rows 2 and 3 we already have $w_1 \ge -b$ and $w_2 \ge -b$, so $w_1 + w_2 + b \ge -b > 0$.

Take $w_1 = w_2 = 2$, $b = -1$. The four sums are $z = -1, 1, 1, 3$, giving outputs 0, 1, 1, 1, which is OR.

The set $w_1 = w_2 = 1$, $b = -0.5$ also meets all four conditions: $z = -0.5, 0.5, 0.5, 1.5$. It is the first set halved. As noted in the [perceptron post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/), multiplying all three numbers by the same positive constant changes no output.

Any numbers that satisfy all four conditions compute OR. The same method works for any gate. If no numbers satisfy all the conditions, no single perceptron computes that gate. That is what happens with [XOR](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/), covered in a later post.

## NAND and NOR: the same lines, turned round

**NAND** ("not AND") outputs 0 only when both inputs are 1. **NOR** ("not OR") outputs 1 only when both inputs are 0.

| Gate | $w_1$, $w_2$, $b$ | $z$ for the four rows |
| --- | --- | --- |
| AND | $1$, $1$, $-1.5$ | $-1.5$, $-0.5$, $-0.5$, $0.5$ |
| OR | $1$, $1$, $-0.5$ | $-0.5$, $0.5$, $0.5$, $1.5$ |
| NAND | $-1$, $-1$, $1.5$ | $1.5$, $0.5$, $0.5$, $-0.5$ |
| NOR | $-1$, $-1$, $0.5$ | $0.5$, $-0.5$, $-0.5$, $-1.5$ |

Rows are in table order: (0, 0), (0, 1), (1, 0), (1, 1). An output is 1 where $z \ge 0$. Reading them off: AND gives 0, 0, 0, 1. OR gives 0, 1, 1, 1. NAND gives 1, 1, 1, 0. NOR gives 1, 0, 0, 0. Each matches its gate.

```figure
gates
Four small plots of the four corners. Triangles are rows with target 1, squares target 0. The shaded side is where the perceptron says 1. AND and NAND share one line, shaded on opposite sides. OR and NOR share another.
```

OR mirrors AND. AND has three rows of class 0 and one of class 1; the [decision boundary](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/) cuts off (1, 1). OR has one row of class 0 and three of class 1; the boundary cuts off (0, 0).

Look at the NAND and AND rows in the table: every $z$ in NAND is the negative of the corresponding $z$ in AND. That is because NAND's weights and bias are AND's multiplied by $-1$. This is a general rule: multiplying all three numbers by $-1$ turns every $z$ into $-z$. The line $z = 0$ stays in place, but every output flips, **as long as no row sits exactly on the line**.

Why the condition matters: a row with $z = 0$ keeps $z = 0$ after negation and still outputs 1. For example, $w = (1, 1)$, $b = -1$ computes OR with $z = -1, 0, 0, 1$. Negated, $w = (-1, -1)$, $b = 1$ gives $z = 1, 0, 0, -1$, which outputs 1, 1, 1, 0. That is NAND, not NOR.

### NOT has one input

**NOT** takes one input: 0 gives 1, and 1 gives 0. With one weight and a bias, $z = w_1 x_1 + b$.

The conditions are: input 0 needs $b \ge 0$, and input 1 needs $w_1 + b < 0$.

Take $w_1 = -1$, $b = 0$: then $z = 0$ and $-1$, giving outputs 1 and 0, which is NOT.

With one input, the [decision boundary](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/) is a single point on the number line (when $w_1 \ne 0$; recall that [a vertical boundary appears when $w_2 = 0$](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/), and by extension with one input, the boundary is simply a point). Here the threshold is at $x_1 = 0$, right where input 0 sits. It counts as 1 because $z = 0$ does.

Setting $b = 0.5$ moves the threshold to $x_1 = 0.5$, halfway between the two inputs. That also computes NOT.

## The bias as one more weight

A reminder: the bias can be written as a weight $w_0$ on an extra input $x_0$ that is always 1 ([week 1 post](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/)). If $d$ is the number of real inputs:

$$
\begin{aligned}
z &= w_0 x_0 + w_1 x_1 \\
  &\quad + \dots + w_d x_d \\
  &= \mathbf{w}^\top \tilde{\mathbf{x}}
\end{aligned}
$$

Here $\mathbf{w} = (w_0, w_1, \dots, w_d)$ holds the bias and the $d$ weights, and $\tilde{\mathbf{x}} = (1, x_1, \dots, x_d)$ is the input with a 1 in front. The notation $\mathbf{w}^\top \tilde{\mathbf{x}}$ is a dot product: multiply matching entries and add.

Since $w_0 = b$, this is the same thing written differently. Some books mix the two notations: they draw a weight $b$ on the input 1, then write $w_0 x_0$ in the formula. Some call the sum $h$ instead of $z$; it means the same thing.

```figure
neuron0
A perceptron with three inputs. The top input, highlighted, is x0 = 1 with weight w0 = b. Below it are x1 and x2 with weights w1 and w2. The neuron forms the sum z, applies the step, and gives the output y-hat. An arrow points forward.
```

Why write it this way? Because one update rule can then cover the weights and the bias together, without a separate line for the bias.

For the rest of this post, $b$ means the bias and $\mathbf{w}$ (written $w$ in the tables) means the other weights only, as in $w = (1, 1)$, $b = -1$.

## The perceptron learning algorithm

This is the method that finds the weights from the rows. It works in four steps:

1. Set every weight and the bias to 0 (or to small random numbers). Choose a learning rate $\eta$.
2. Take the rows one at a time. For each row, compute $z$ and $\hat{y}$.
3. If $\hat{y} = y$ (the target), change nothing. If $\hat{y} \ne y$, change every weight and the bias by this rule:

$$
\begin{aligned}
w_i &\leftarrow w_i \\
     &\quad + \eta\,(y - \hat{y})\,x_i \\
b &\leftarrow b + \eta\,(y - \hat{y})
\end{aligned}
$$

4. After the last row, check: did anything change in this pass? If so, go through all rows again. If a whole pass had no change, stop.

The arrow $\leftarrow$ means "becomes": the right side is computed with the old values and stored as the new ones. The next row uses the changed weights at once, inside the same pass. One full pass through all the rows is called an **epoch**.

In the rule, $y$ is the target of the current row (some books write $t$), $\hat{y}$ is what the perceptron predicted, $x_i$ is input $i$ of that row, and $\eta$ ("eta") is the **learning rate**, a small positive number that sets the size of each change. It plays the same role as $\alpha$ in [gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/). The bias line is just the weight line with $x_0 = 1$.

A comparison for a programmer: think of a failing test suite. You fix each failing test as it comes up. One fix can break a test that passed earlier. So you run the whole suite again. You stop only when a full run passes with no failures.

### Why the change goes the right way

The target $y$ and the output $\hat{y}$ are both 0 or 1, so $y - \hat{y}$ can only be $+1$, $-1$ or 0.

When it is 0, the row was right and nothing changes.

When it is $+1$, the perceptron said 0 but should have said 1. Each weight grows by $\eta x_i$ and the bias grows by $\eta$. The sum $z$ of that row rises.

When it is $-1$, the perceptron said 1 but should have said 0. The same amounts are subtracted. The sum $z$ of that row falls.

Notice that when an input $x_i$ is 0, the rule adds nothing to that weight. That input had no part in the mistake, and the rule leaves its weight alone.

To see exactly how far $z$ moves, let $c = \eta(y - \hat{y})$ be the change for this row. Each weight becomes $w_i + c x_i$ and the bias becomes $b + c$. Putting those into the sum for the same row:

$$
\begin{aligned}
z_{\text{new}} &= \sum_{i=1}^{d}
  (w_i + c x_i)\, x_i \\
  &\quad + b + c \\
&= z + c\,(x_1^2 + \dots \\
  &\quad + x_d^2 + 1)
\end{aligned}
$$

The bracket contains a sum of squares plus 1, so it is at least 1. That means $z$ always moves in the direction the target asks for.

For example, row (1, 0) with $c = +1$: the bracket is $1 + 0 + 1 = 2$, so $z$ rises by 2. Row (0, 0) with $c = -1$: the bracket is $0 + 0 + 1 = 1$, so $z$ falls by 1.

```figure
push
Two number lines of z. Top: row (1, 0) said 0 but should say 1, z moves from -1 to +1, across 0 into the region where the perceptron says 1. Bottom: row (0, 0) said 1 but should say 0, z moves from 0 to -1, out of that region.
```

One update may not carry $z$ all the way across 0. If the row is still wrong in the next epoch, it gets pushed again. And a change made for one row also moves the $z$ of other rows, which can turn a right answer wrong.

A note on the learning rate when starting at 0: every weight, the bias, and therefore every $z$ is $\eta$ times a number that does not depend on $\eta$. Changing $\eta$ just rescales everything, keeping the signs and the outputs the same, so the epochs come out the same. That is why the hand runs in this post all use $\eta = 1$: the numbers stay as whole numbers. This holds only for exact arithmetic starting at 0. With a random start, $\eta$ matters because it sets the size of the changes relative to the starting weights.

One subtlety: floating point can break this. AND starting from 0 with $\eta = 0.1$ in Python stops in epoch 4, but by hand (and with $\eta = 1$ in Python) it takes 6 epochs. The reason is that some rows land exactly on $z = 0$, and a rounding error on the order of $10^{-17}$ decides which side they fall on.

## NOT, learned by hand

Let $\eta = 1$, $w_1 = 0$, $b = 0$. The two rows are: input 0, target 1, and input 1, target 0.

| Epoch, input, target | $z$, $\hat{y}$ | $w_1$, $b$ after |
| --- | --- | --- |
| 1, input 0, target 1 | 0, 1 | $0$, $0$ (right) |
| 1, input 1, target 0 | 0, 1 | $-1$, $-1$ (wrong) |
| 2, input 0, target 1 | $-1$, 0 | $-1$, $0$ (wrong) |
| 2, input 1, target 0 | $-1$, 0 | $-1$, $0$ (right) |
| 3, input 0, target 1 | 0, 1 | $-1$, $0$ (right) |
| 3, input 1, target 0 | $-1$, 0 | $-1$, $0$ (right) |

In the first epoch, the first row has $z = 0$, which gives $\hat{y} = 1$, matching the target. The second row also has $z = 0$ and $\hat{y} = 1$, but the target is 0, so $c = -1$: both $w_1$ and $b$ decrease by 1.

In epoch 2, the update at input 0 moves only the bias. That is because the input is 0, so $\eta(y - \hat{y})x_1 = 0$: the weight $w_1$ stays put.

Epoch 3 changes nothing, so the algorithm stops. The final weights are $w_1 = -1$, $b = 0$, the same values we found by hand earlier.

```figure
notrun
Three number lines for x1, one per state of the run. The shaded region is where the perceptron says 1, and an accent outline marks a row on the wrong side. At the start, the whole line is shaded and the square at x1 = 1 is wrong. After update 1, shading reaches only to x1 = -1, and the triangle at x1 = 0 is wrong. After update 2, the threshold sits at x1 = 0: both rows are right.
```

## OR, learned by hand

Set $\eta = 1$, everything starts at 0, rows in table order. Before working through it, ask yourself: which of the four rows will cause the most updates?

Here are only the rows where something changed:

| Epoch, row | $z$, $\hat{y}$, $y$ | $w$, $b$ after |
| --- | --- | --- |
| 1, (0, 0) | 0, 1, 0 | (0, 0), $-1$ |
| 1, (0, 1) | $-1$, 0, 1 | (0, 1), 0 |
| 2, (0, 0) | 0, 1, 0 | (0, 1), $-1$ |
| 2, (1, 0) | $-1$, 0, 1 | (1, 1), 0 |
| 3, (0, 0) | 0, 1, 0 | (1, 1), $-1$ |

The changes $c$ in the five updates are $-1, +1, -1, +1, -1$. Every row not listed was right when visited.

Epoch 4 gives $z = -1, 0, 0, 1$, outputs 0, 1, 1, 1, all correct. The algorithm stops.

```figure
orrun
Six panels showing the state of the perceptron at the start and after each of the five updates. At the start and after update 1 both weights are 0, so there is no line. The line is then x2 = 0, x2 = 1, x1 + x2 = 0, and at the end x1 + x2 = 1, which leaves (0, 0) alone on the unshaded side. Accent outlines mark rows on the wrong side.
```

The answer to the question: (0, 0), which accounts for three of the five updates. Both its inputs are 0, so only the bias can change for that row. But updates made for the other rows raise the bias again, pushing (0, 0) back to the wrong side.

The final line $x_1 + x_2 = 1$ goes straight through (0, 1) and (1, 0). They have $z = 0$ and count as 1. The algorithm stops as soon as every row is right. It does not look for a line with room on both sides, as the solution $b = -0.5$ had.

Always follow the rule that a problem states for $z = 0$. In this post $z = 0$ gives 1. With a different convention, "1 only when $z > 0$", the run would differ: OR would then make 4 updates, the first at row (0, 1), and stop in epoch 4 at $w = (1, 1)$, $b = 0$, with $z = 0, 1, 1, 2$. That is correct under the other convention, but wrong under ours.

The interactive demo below shows this run one row at a time. It highlights which row is being checked, its $z$ and $\hat{y}$, and the new weights when the row was wrong. The plot shows the current decision boundary and shades the side where the perceptron says 1. A row the current weights get wrong is marked with a red outline. Tap Next to step through the run, Back to go one step back, and End to jump to the final state. Arrow keys work too.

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

## The other gates by the same rule

All four gates below use $\eta = 1$, start at 0, rows in table order, and $z = 0$ gives 1. "Stops in epoch" counts the final epoch, the one where nothing changes.

| Gate | Updates, stops in | $w$, $b$ at the end |
| --- | --- | --- |
| OR | 5, epoch 4 | (1, 1), $-1$ |
| NOR | 4, epoch 4 | $(-1, -1)$, 0 |
| NAND | 10, epoch 6 | $(-2, -1)$, 2 |
| AND | 11, epoch 6 | (2, 1), $-3$ |

The final sums: NOR gives $z = 0, -1, -1, -2$. NAND gives $z = 2, 1, 0, -1$.

For NOR, the four updates happen in this order: (0, 1) brings $w$ and $b$ to $(0, -1), -1$. Then (0, 0) brings them to $(0, -1), 0$. Then (1, 0) brings them to $(-1, -1), -1$. Then (0, 0) again brings them to $(-1, -1), 0$.

For NAND, the weights and bias after each epoch are: $(-1, -1), -1$. Then $(-2, -1), 0$. Then $(-2, -1), 1$. Then $(-2, -2), 1$. Then $(-2, -1), 2$. Epoch 6 makes no change.

## Outputs $-1$ and $+1$

The form above used 0 and 1 for the targets and outputs. The classical form of the perceptron uses $-1$ and $+1$ instead, sometimes called **bipolar**. The perceptron outputs $\hat{y} = 1$ if $z \ge 0$, else $-1$. This is often written $\hat{y} = \operatorname{sign}(\mathbf{w}^\top \tilde{\mathbf{x}})$, with the sign of 0 taken as $+1$. (Here $\mathbf{w}$ includes the bias again.)

The same rule applies, using $t$ for the target:

$$
\begin{aligned}
w_i &\leftarrow w_i + \eta(t - \hat{y})x_i \\
b   &\leftarrow b + \eta(t - \hat{y})
\end{aligned}
$$

The difference is that $t - \hat{y}$ is now $+2$, $-2$ or 0, so each change is $2\eta$ times the input.

Here is OR with inputs still 0 and 1, targets $-1, 1, 1, 1$, $\eta = 1$, start at 0. Only the wrong rows:

| Epoch, row | $z$, $\hat{y}$, $t$ | $w$, $b$ after |
| --- | --- | --- |
| 1, (0, 0) | 0, 1, $-1$ | (0, 0), $-2$ |
| 1, (0, 1) | $-2$, $-1$, 1 | (0, 2), 0 |
| 2, (0, 0) | 0, 1, $-1$ | (0, 2), $-2$ |
| 2, (1, 0) | $-2$, $-1$, 1 | (2, 2), 0 |
| 3, (0, 0) | 0, 1, $-1$ | (2, 2), $-2$ |

Epoch 4 gives $z = -2, 0, 0, 2$, outputs $-1, 1, 1, 1$, no change, stop.

Every sum, weight and bias is exactly twice its value in the 0-and-1 run. The same rows are wrong, and the final line is the same: $x_1 + x_2 = 1$. This holds because both runs start at 0.

Some books write the update after a wrong row as $w_i \leftarrow w_i + \eta\,t\,x_i$ (and $b \leftarrow b + \eta t$). The change is then $\eta$ times the input, half as large, and the numbers come out equal to the 0-and-1 run.

### Inputs $-1$ and $+1$ as well

When $-1$ stands for false in the inputs too, an input of $-1$ is not zero: it does move its weight, by minus the change.

OR with rows $(-1, -1)$, $(-1, 1)$, $(1, -1)$, $(1, 1)$, targets $-1, 1, 1, 1$, $\eta = 1$, start at 0:

| Epoch 1, row | $z$, $\hat{y}$, $t$ | $w$, $b$ after |
| --- | --- | --- |
| $(-1, -1)$ | 0, 1, $-1$ | (2, 2), $-2$ |
| $(-1, 1)$ | $-2$, $-1$, 1 | (0, 4), 0 |
| $(1, -1)$ | $-4$, $-1$, 1 | (2, 2), 2 |
| $(1, 1)$ | 6, 1, 1 | (2, 2), 2 (right) |

The first row in full: the change is $1 \times (-1 - 1) = -2$. Each weight becomes $0 + (-2)(-1) = 2$. The bias becomes $0 - 2 = -2$.

Epoch 2 gives $z = -2, 2, 2, 6$, all right, so it stops. That is 3 updates instead of 5. The points are different, so the run follows a different path and finds a different line: $2x_1 + 2x_2 + 2 = 0$, that is, $x_1 + x_2 = -1$.

## When the algorithm stops

The **perceptron convergence theorem** says: given a finite set of rows that is [linearly separable](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/), any positive $\eta$, and any starting weights, the algorithm makes a finite number of updates and then every row is right. It stops.

[Linearly separable](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/) means one straight line splits the two classes. With more inputs it is a flat plane or a hyperplane. The full definition comes in the [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/).

The theorem gives only an upper limit on the number of updates. The limit depends on how wide the gap between the classes is compared with how large the inputs are. It does not say which of the many correct lines the algorithm will land on.

If the data is not linearly separable, the algorithm never stops on its own. Stopping means a whole pass with every row right, and that would be a separating line. So in practice, a program needs a limit on the number of epochs.

XOR outputs 1 when exactly one input is 1. No single line separates its classes ([later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/)). Every epoch makes changes, and the algorithm runs forever.

By hand, XOR with $\eta = 1$ starting at 0: after epoch 2 the weights are $w = (-1, 0)$, $b = 0$. From epoch 3 onward, all four rows are wrong when visited, and $w$ and $b$ cycle through $(-1, 0), -1$; $(-1, 1), 0$; $(0, 1), 1$; $(-1, 0), 0$, back where the epoch began. A loop, forever.

## The whole algorithm in NumPy

The code below trains one perceptron on AND, OR and XOR.

```python
import numpy as np

def step(z):
    """Perceptron step activation: returns 1 if z >= 0, otherwise 0."""
    return np.where(z >= 0, 1, 0)

def train_perceptron(X, y, epochs=100, eta=0.1, seed=42):
    """
    Trains a single perceptron using the classical perceptron update rule:

        w_new = w_old + eta * (y - y_hat) * x
        b_new = b_old + eta * (y - y_hat)

    This is NOT gradient descent. It is the specialized perceptron learning rule.
    """
    rng = np.random.default_rng(seed)
    w = rng.normal(0, 0.01, size=X.shape[1])
    b = 0.0

    for epoch in range(epochs):
        errors = 0

        for xi, target in zip(X, y):
            z = np.dot(xi, w) + b
            y_hat = step(z)

            update = eta * (target - y_hat)

            # Perceptron update rule
            w += update * xi
            b += update

            errors += int(update != 0)

        if errors == 0:
            print(f"Converged after {epoch + 1} epochs.")
            break

    return w, b

def evaluate(name, X, y, w, b):
    y_hat = step(X @ w + b)

    print(f"\n{name} gate")
    print("Inputs:\n", X)
    print("Targets  :", y)
    print("Predicted:", y_hat)
    print("Accuracy :", np.mean(y_hat == y))
```

```python
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=np.float32)

gates = {
    "AND": np.array([0, 0, 0, 1]),
    "OR":  np.array([0, 1, 1, 1]),
    "XOR": np.array([0, 1, 1, 0]),
}

for name, y in gates.items():
    w, b = train_perceptron(X, y, epochs=100, eta=0.1)
    evaluate(name, X, y, w, b)
```

A line-by-line walkthrough:

- `np.where(z >= 0, 1, 0)` is the [step function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/02-the-perceptron-a-neuron-that-draws-a-line/). It returns 1 where the condition holds, 0 elsewhere, and works on a single number or a whole array.
- `np.random.default_rng(seed)` creates a random generator. The same seed gives the same numbers each run, so all three gates start from the same weights.
- `rng.normal(0, 0.01, size=X.shape[1])` draws the starting weights from a normal distribution with mean 0 and standard deviation 0.01. `X.shape[1]` is the number of columns, which is the number of inputs: 2. This gives about 0.0030 and $-0.0104$.
- `b = 0.0` starts the bias at 0.
- The outer loop runs at most 100 epochs. `errors = 0` resets the count at the start of each one.
- `zip(X, y)` pairs each row with its target.
- `np.dot(xi, w) + b`, then `step(z)`, gives $z$ and $\hat{y}$.
- `update = eta * (target - y_hat)` is the $c$ of this post. For a correct row it is 0, so the next two lines change nothing. No `if` is needed.
- `w += update * xi` and `b += update` apply the rule.
- `errors += int(update != 0)` counts how many rows were wrong.
- `errors == 0` means a whole epoch passed without a change, so the algorithm stops. If all 100 epochs are used up, the loop just ends and nothing is printed.
- `X @ w + b` computes all four sums at once: matrix times vector, plus the bias on each entry.
- `np.mean(y_hat == y)` compares each row, giving True or False, then takes the mean (treating True as 1 and False as 0). The result is the share of rows predicted correctly, the accuracy.

The printed output for AND:

```text
Converged after 7 epochs.

AND gate
Inputs:
 [[0. 0.]
 [0. 1.]
 [1. 0.]
 [1. 1.]]
Targets  : [0 0 0 1]
Predicted: [0 0 0 1]
Accuracy : 1.0
```

All three gates:

| Gate | Stopped | Predicted |
| --- | --- | --- |
| AND | after 7 epochs | 0 0 0 1, accuracy 1.0 |
| OR | after 5 epochs | 0 1 1 1, accuracy 1.0 |
| XOR | never (all 100) | 1 0 0 0, accuracy 0.25 |

XOR targets are 0, 1, 1, 0: only one of the four predicted rows is correct.

The final weights, rounded: AND has $w = (0.203, 0.190)$, $b = -0.3$. OR has $w = (0.103, 0.190)$, $b = -0.1$. XOR has $w = (-0.097, -0.010)$, $b = 0$.

XOR's failure is not a bug and more epochs will not help: the weights stop wherever the last correction left them. The epoch counts for AND and OR differ from the hand runs (6 and 4) because the code starts from random weights rather than 0 and uses $\eta = 0.1$.

## Gradient descent, and the rule written correctly

The perceptron rule is one learning rule. Almost every other network is trained by [gradient descent](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/): each weight moves against the slope of the error.

$$
\begin{aligned}
w_j^{\text{new}} &= w_j^{\text{old}} \\
  &\quad - \eta\,\frac{\partial E}{\partial w_j}
\end{aligned}
$$

Here $E$ is the error and $\partial E / \partial w_j$ is the partial derivative: how fast $E$ changes as $w_j$ alone changes.

The minus sign makes the step go downhill. When the slope is positive ($E$ rises as $w_j$ grows), $w_j$ is lowered. When the slope is negative, $w_j$ is raised. This is the same [minus sign on both sides of the lowest point](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/).

A common slip is to write a plus sign with an extra input: $w_j + \eta\,(\partial E/\partial w_j)\,x_j$. That is wrong twice. The plus sign goes uphill, and the extra $x_j$ counts the input a second time because the derivative already contains it.

### Where the input belongs

Consider a linear neuron with no step function: $\hat{y}_i = \sum_{j=0}^{d} w_j x_{ij}$. Here $x_{ij}$ is input $j$ of row $i$, and $x_{i0} = 1$ carries the bias. With $N$ rows, the mean squared error is:

$$
E = \frac{1}{N}
  \sum_{i=1}^{N} (\hat{y}_i - y_i)^2
$$

Every partial derivative can be worked out, because $\hat{y}_i$ is written in terms of the weights and each $y_i$ is a known number from the data. Using the [chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/) and the fact that $\partial \hat{y}_i / \partial w_j = x_{ij}$:

$$
\begin{aligned}
\frac{\partial E}{\partial w_j}
&= \frac{1}{N}
  \sum_{i=1}^{N}
  2(\hat{y}_i - y_i) \\
&\quad \times \frac{\partial \hat{y}_i}{\partial w_j} \\
&= \frac{2}{N}
  \sum_{i=1}^{N}
  (\hat{y}_i - y_i)\, x_{ij}
\end{aligned}
$$

The input $x_{ij}$ is already there in the derivative. When you put this into the gradient descent rule, the minus sign turns $(\hat{y}_i - y_i)$ into $(y_i - \hat{y}_i)$.

So the plus sign and the $x_j$ belong next to the error term, never next to the derivative. For a single row: $w_j + 2\eta(y - \hat{y})x_j$. That has the same shape as the perceptron rule, and the constant 2 can be absorbed into $\eta$. The full chain, link by link, is covered in a [later post](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/02-the-update-rule-by-the-chain-rule/).

### One step both ways

Take one row: $x = 2$, $y = 5$. A linear neuron computes $\hat{y} = wx + b$. Start with $w = 1$, $b = 0$. The error is $E = (\hat{y} - y)^2$. The learning rate is $\eta = 0.05$.

$$
\begin{aligned}
\hat{y} &= 1 \times 2 + 0 = 2 \\
E &= (2 - 5)^2 = 9
\end{aligned}
$$

$$
\begin{aligned}
\frac{\partial E}{\partial w}
  &= 2(2 - 5) \times 2 \\
  &= -12 \\
\frac{\partial E}{\partial b}
  &= 2(2 - 5) \times 1 \\
  &= -6
\end{aligned}
$$

With the right rule (minus sign): $w = 1 - 0.05(-12) = 1.6$ and $b = 0 - 0.05(-6) = 0.3$. The new prediction is $\hat{y} = 1.6 \times 2 + 0.3 = 3.5$, and the error falls to $E = 2.25$.

With the wrong rule (plus sign and an extra $x$): $w = 1 + 0.05(-12)(2) = -0.2$ and $b = 0 + 0.05(-6)(1) = -0.3$. The new prediction is $\hat{y} = -0.2 \times 2 - 0.3 = -0.7$, and the error grows to $E = 32.49$.

| | Minus sign | Plus, extra $x$ |
| --- | --- | --- |
| $w$, $b$ | 1.6, 0.3 | $-0.2$, $-0.3$ |
| new $\hat{y}$ | 3.5 | $-0.7$ |
| new $E$ | 2.25 | 32.49 |

The error drops from 9 to 2.25 with the right rule, and climbs to 32.49 with the wrong one.

```figure
fix
Two number lines of y-hat, with the target y = 5 marked. Both start at 2. Top: the right rule moves y-hat to 3.5, a gap of 1.5, and the error falls to 2.25. Bottom: the wrong rule moves y-hat to -0.7, a gap of 5.7, and the error grows to 32.49.
```

The same step is worked through [later](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/) with a half in the loss, $\frac{1}{2}(y - \hat{y})^2$, and $\eta = 0.1$. Half the slope times twice the rate gives the same new weights.

### Why the perceptron rule is not gradient descent

The perceptron rule looks like gradient descent, but it is not the derivative of the squared error. Through the step function, it cannot be.

Gradient descent passes the slope through the activation function by the [chain rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/). The slope of the step function is 0 everywhere except at $z = 0$, where it has no slope at all. So the product is 0 for every weight whenever $z \ne 0$. No weight would ever move.

```figure
stepslope
The step function. Both flat parts are marked slope 0. At z = 0 the output jumps from 0 to 1, where there is no slope.
```

The perceptron rule sidesteps this by putting the error $y - \hat{y}$ straight into the update, without passing through the activation's derivative. That works for this one neuron, and the program's own comment says the same: "This is NOT gradient descent."

But the trick cannot train a hidden neuron, because a hidden neuron has no target of its own in the data, so there is no $y - \hat{y}$ to use. That is why later networks replace the step with a function whose slope is not 0 everywhere, such as the [sigmoid](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/), which is S-shaped and has a slope everywhere. The [sigmoid neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) is covered in a later post.

The perceptron rule is, in fact, gradient descent on another loss function, the perceptron criterion. In that loss only the wrong rows count, each by how far its $z$ is from 0. The [two rules side by side](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/05-perceptron-rule-and-the-auto-mpg-notebook/), and then one neuron trained by gradient descent on real data, come in a later post.

## Down the bowl: the learning rate

For a linear neuron with mean squared error, plotting $E$ against one weight gives a bowl shape: convex, with a single lowest point. (The condition is that the weight's input is not 0 in every row.)

Gradient descent reads the slope (the partial derivative), steps downhill by $\eta$ times the slope, and repeats. At the bottom the slope is 0.

The learning rate $\eta$ is a **hyperparameter**: a setting chosen before training, not learned from the data.

If $\eta$ is too small, the steps are tiny and the algorithm crawls. If $\eta$ is too large, each step jumps past the bottom and lands higher each time, diverging. Common first tries are 0.01 and 0.001. The [full treatment](/library/ai-ml-course/semester-1/deep-neural-networks/week-03/04-the-loss-bowl-and-the-learning-rate/) comes in a later post.

```figure
rates
One error curve with one starting point and three learning rates. Rate 0.05 crawls down the left side. Rate 0.3 reaches the minimum in a few steps. Rate 1.05 jumps across the bowl and climbs higher each time. These three values suit only this curve.
```

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $z$ | "z": the weighted sum, bias included |
| $\hat{y}$ | "y hat": the output |
| $y$, $t$ | "y", "t": the target of a row |
| $d$ | "d": the number of inputs |
| $w_i$, $b$ | "w i", "b": the weight on input $i$, the bias |
| $x_0$, $w_0$ | "x zero", "w zero": the input that is always 1, and its weight, the bias |
| $\mathbf{w}^\top \tilde{\mathbf{x}}$ | "w transpose x tilde": the dot product of the weights (bias first) with the inputs (1 first) |
| $\eta$ | "eta": the learning rate |
| $\leftarrow$ | "becomes" |
| $c$ | "c": the change, $\eta(y - \hat{y})$ |
| $E$ | "E": the error |
| $\partial E / \partial w_j$ | "partial E by partial w j": the slope of the error as $w_j$ alone changes |
| $N$ | "capital N": the number of rows |

## What to remember

- Weights of a gate: one condition per row. Target 1 needs $z \ge 0$, target 0 needs $z < 0$. Pick numbers that meet all conditions.
- One perceptron computes AND, OR, NAND, NOR, NOT. All numbers times $-1$ flips every output not exactly on the line. Times a positive number: nothing changes.
- Bias = weight $w_0$ on $x_0 = 1$, updated like any other weight.
- Learning algorithm: rows in turn. After each wrong one, $w_i \leftarrow w_i + \eta(y - \hat{y})x_i$ and $b \leftarrow b + \eta(y - \hat{y})$. Stop after an epoch with no change.
- Each update moves that row's $z$ the right way, by $c(x_1^2 + \dots + x_d^2 + 1)$. An input of 0 leaves its weight alone.
- Outputs $-1$ and $+1$: same rule, changes twice as large.
- Linearly separable: always stops, on some correct line, which may touch a row. XOR: never stops.
- Gradient descent: $w_j \leftarrow w_j - \eta\,\partial E/\partial w_j$. Minus sign, no extra $x_j$. The input is next to the error, after the derivative is worked out.
- The step has slope 0: gradient descent on the squared error cannot train through it. A smooth activation such as the sigmoid can be trained.

## Test yourself

**1.** A perceptron has $w = (1, 0.5)$, $b = -1$, $\eta = 0.5$. Row (1, 1), target 0. What are $z$ and $\hat{y}$? Apply the rule. Then check the row again with the new weights.

**2.** In the OR run, row (0, 0) could only change the bias. Why? What kind of row can change every weight?

**3.** Run the algorithm on AND from $w = (0, 0)$, $b = 0$, $\eta = 1$, rows in table order. What are the weights and the bias after each epoch? Check the last ones against the table of the other gates. Does any row end up on the line?

**4.** Will the algorithm stop? (a) NAND. (b) XOR. (c) Two clusters of points a straight line can split. (d) Points of one class in a ring around the other.

**5.** Draw the four corners and the line of NOR with $w = (-1, -1)$, $b = 0.5$, and shade the side that says 1. Then multiply all three numbers by $-1$: what does the drawing become, and which gate is it?

**6.** In the chain worked in the [week 1 post](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/05-why-deep-learning-and-how-a-network-trains/), $w_2 = 3$ had the slope $\partial E/\partial w_2 = 4$, and the learning rate was 0.05. What is $w_2$ after one step with a minus sign? With a plus sign? Which lowers the error?

**7.** AND with targets $-1, -1, -1, 1$ and outputs $-1$ and $+1$, inputs 0 and 1, $\eta = 1$, start at 0. Work through the first epoch.

> **Answers.**
>
> **1.** $z = 1 + 0.5 - 1 = 0.5$, so $\hat{y} = 1$, which is wrong (target is 0). The change is $c = 0.5(0 - 1) = -0.5$. New weights: $w_1 = 1 + (-0.5)(1) = 0.5$, $w_2 = 0.5 + (-0.5)(1) = 0$, $b = -1 + (-0.5) = -1.5$. Checking again: $z = 0.5 + 0 - 1.5 = -1$, $\hat{y} = 0$, correct. The change in $z$ is $-0.5(1 + 1 + 1) = -1.5$, matching the formula.
>
> **2.** Both inputs are 0, so $\eta(y - \hat{y})x_i = 0$ for both weights. Only the bias, whose input is always 1, moves. A row whose inputs are all non-zero, such as (1, 1), can change every weight.
>
> **3.** $w = (2, 1)$, $b = -3$. The algorithm runs for 6 epochs: five with changes (11 updates total), and the sixth with none. After each epoch: $(1, 1), 0$; $(2, 1), -1$; $(2, 1), -2$; $(2, 2), -2$; $(2, 1), -3$. Final sums: $z = -3, -2, -1, 0$. Row (1, 1) sits on the line $2x_1 + x_2 = 3$ with $z = 0$ and counts as 1. Note that $w_1 \ne w_2$ even though AND treats its inputs alike: the asymmetry comes from visiting the rows in a fixed order. The set $w = (1, 1)$, $b = -1.5$ is just as correct.
>
> **4.** (a) Yes, one line splits NAND, and the convergence theorem applies. (b) No, no line separates XOR. (c) Yes. (d) No, no straight line splits a ring from its centre.
>
> **5.** The line is $x_1 + x_2 = 0.5$, which cuts off (0, 0); only that side is shaded. Multiplying by $-1$ gives $w = (1, 1)$, $b = -0.5$. The line stays, but the shading moves to the other side, covering the three corners (0, 1), (1, 0) and (1, 1). That is OR. No row sits on the line, so every output flips.
>
> **6.** Minus: $3 - 0.05 \times 4 = 2.8$. Plus: $3 + 0.05 \times 4 = 3.2$. The slope is positive, meaning the error rises as $w_2$ grows, so lowering $w_2$ to 2.8 reduces the error and raising it to 3.2 increases it.
>
> **7.** (0, 0): $z = 0$, output 1, target $-1$, change $1(-1 - 1) = -2$. Weights: $w = (0, 0)$, $b = -2$. (0, 1): $z = -2$, output $-1$, target $-1$, correct. (1, 0): $z = -2$, output $-1$, target $-1$, correct. (1, 1): $z = -2$, output $-1$, target 1, change $1(1 - (-1)) = 2$. Weights: $w = (2, 2)$, $b = 0$. This is twice the 0-and-1 run after its first epoch, which ended at $(1, 1), 0$.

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
