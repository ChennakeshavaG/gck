---
title: "[Draft] Linear equations: lines, planes and hyperplanes"
date: 2026-10-25
description: "What makes an equation linear, why a linear equation draws a straight line in two unknowns, a flat plane in three and a hyperplane in more, and how a classifier and a layer of neurons are both built from linear equations."
---

Linear algebra is the mathematics of linear equations and of the tables of numbers built from them. Machine learning uses linear equations everywhere: linear regression fits a straight line to data ([Linear regression: the setup](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/)), a linear classifier splits two classes with a line or a flat plane, and every neuron of a network starts by computing a weighted sum, which makes a linear equation. Before solving many linear equations together, it helps to know which equations are linear and what shape each one draws.

## What "linear" means

An equation is about unknowns: the letters whose values are not known yet, here $x$, $y$ and $z$. The other letters, $a$, $b$, $c$ and $d$, stand for fixed numbers, such as 3 or $-\tfrac12$. The word "linear" sorts equations into two kinds, by what is done to the unknowns.

These two equations are linear:

$$
\begin{aligned}
ax + by &= c \\
ax + by + cz &= d
\end{aligned}
$$

These two are not. In the first, $y$ is squared; in the second, $x$ and $y$ are multiplied together.

$$
\begin{aligned}
y^2 &= 4ax \\
ax + by + cxy &= d
\end{aligned}
$$

The test is the **power** of each term that holds an unknown. For a single unknown it is the exponent: $y^2$ has power 2. When unknowns are multiplied, their powers add: in $xy$ each unknown has power 1, so the term has power $1 + 1 = 2$.

```figure
powers
The power of each unknown term, written under it. A boxed term has power 2, and one such term is enough to make the equation not linear.
```

An equation in which some term with an unknown has a power other than 1 is called **nonlinear**. $y^2 = 4ax$ and $x^2 = 4ay$ are parabolas: they draw curves, not straight lines.

In general, an equation in the unknowns $x_1, x_2, \dots, x_n$ (said "x one, x two, up to x n"; the small number only tells the unknowns apart) is a **linear equation** when it can be rearranged into this form:

$$
a_1x_1 + a_2x_2 + \dots + a_nx_n = d
$$

Here $a_1$ to $a_n$ are fixed numbers, called the **coefficients**, and $d$ is a fixed number on the right side. The form asks for two things:

1. Every unknown has power 1. Not $x^2$, not $\sqrt{x}$ (power $\tfrac12$), not $\tfrac1x$ (power $-1$).
2. The terms are joined only by plus or minus. No unknown multiplies or divides another.

The form puts no limit on the fixed numbers or the right side: $\sqrt{2}\,x + \pi y = 1$ is linear, and in $y^2 = 4ax$ the trouble is $y^2$, not the fixed number $4a$. The right side $d$ can be any number, so the line or plane need not pass through the point where all unknowns are 0. An equation written another way still counts if it can be rearranged: $y = 3x + 2$ is linear, because it is $-3x + y = 2$.

Sort these six before opening the answers: (a) $3x - 7y = 2$; (b) $x_1x_2 + x_3 = 4$; (c) $\sqrt{2}\,x + \pi y = 1$; (d) $y = 5x^2$; (e) $\tfrac{x}{4} + y = 1$; (f) $\tfrac{4}{x} + y = 1$.

> **Answers.**
>
> Linear: (a), (c) and (e). In (e), $\tfrac{x}{4}$ is $\tfrac14 x$, a fixed number times $x$. Not linear: (b), where $x_1$ multiplies $x_2$; (d), where $x$ has power 2; and (f), where $\tfrac4x$ is $4x^{-1}$, power $-1$.

## Two unknowns: a line

A linear equation in two unknowns, $ax + by = c$, draws a straight line: the line is every point $(x, y)$ that makes the equation true. Before looking at the figure, decide which of $(0, 2)$, $(2, 1)$ and $(4, 2)$ lie on $x + 2y = 4$.

```figure
line
Three points on the line x + 2y = 4, each with x + 2y worked out: all three give 4. At (4, 2) the sum is 8, so that point is off the line.
```

The points of such a line live on a flat page with an $x$ axis and a $y$ axis. Mathematics names that page $\mathbb{R}^2$, said "R two". $\mathbb{R}$, said "R", is the set of real numbers: every number on the number line, such as $-3$, $0$, $\tfrac12$ and $\sqrt2$. $\mathbb{R}^2$ is every pair $(x, y)$ of real numbers. It is called two-dimensional because two numbers fix a point.

Every linear equation in two unknowns, with $a$ and $b$ not both 0, is a straight line in $\mathbb{R}^2$, whatever the numbers are. Changing $c$ moves the line without turning it; changing $a$ or $b$ (while the other is not 0) turns it.

## Three unknowns: a plane

With three unknowns there are three directions, $x$, $y$ and $z$. The corner of a room shows them: two run along the floor where it meets the walls, and the third runs up the corner. Every point in the room is fixed by three numbers, its distances along the three directions. The set of all such triples is $\mathbb{R}^3$, said "R three", the three-dimensional space.

```figure
room
The floor and the two walls meeting at a corner. Each is a plane with its own linear equation: every point of the floor has height z = 0.
```

One linear equation in three unknowns, $ax + by + cz = d$, is a flat **plane** in $\mathbb{R}^3$, not the whole space. The floor is the plane $z = 0$; a plane can also be tilted, such as $x + 2y + 2z = 4$.

The quickest way to sketch a tilted plane is to find where it meets each axis: on an axis, the other two unknowns are 0.

$$
\begin{aligned}
y = z = 0: &\quad x = 4 \\
x = z = 0: &\quad 2y = 4, \ \text{so } y = 2 \\
x = y = 0: &\quad 2z = 4, \ \text{so } z = 2
\end{aligned}
$$

```figure
tilt
The plane x + 2y + 2z = 4 through the three points where it meets the axes. The triangle is the part where no unknown is negative; the plane goes on past its edges.
```

A plane is flat like a razor blade: seen edge on, it looks like a straight line, though it is still a plane.

```figure
edge
One plane turned step by step. Seen edge on, it looks like a single straight line.
```

Two planes that are not parallel meet along a straight line, and a third plane can cut that line at one point. Those meetings are the solutions of systems of equations in three unknowns, worked in [Systems of linear equations: none, one or infinitely many solutions](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/).

## Four or more unknowns: a hyperplane

With four unknowns, such as $ax + by + cz + dw = e$, a point needs four numbers, and the space it lives in, $\mathbb{R}^4$, has four dimensions. People can picture two and three dimensions, but not four. The shape such an equation draws is still flat, and it has a name: a **hyperplane**.

```figure
kinds
One linear equation in each case. The shape is always flat; only the number of unknowns changes, and from four on there is no picture.
```

$\mathbb{R}^n$, said "R n", is the set of all lists of $n$ real numbers $(x_1, x_2, \dots, x_n)$. In code, a point of $\mathbb{R}^n$ is a `double[n]`. A hyperplane in $\mathbb{R}^n$ is the set of points that satisfy one linear equation $a_1x_1 + \dots + a_nx_n = d$, with the coefficients not all 0. Two rules hold for every $n$, so they can be used where nothing can be drawn:

- The shape is flat: if two points satisfy the equation, so does every point on the straight line through them.
- One equation takes away one dimension. A line in $\mathbb{R}^2$ has one dimension, a plane in $\mathbb{R}^3$ has two, and a hyperplane in $\mathbb{R}^n$ has $n - 1$.

So "hyperplane" is one word for all three cases: in $\mathbb{R}^2$ a hyperplane is a line, in $\mathbb{R}^3$ it is a plane. Machine learning uses the word because data usually has many more than three columns.

## Why hyperplanes matter: a line that splits two classes

A classifier sorts points into classes. Here each point has two features, $x_1$ and $x_2$ (columns of the data, [What machine learning is](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/)), and belongs to one of two classes, drawn as triangles and squares. A linear classifier draws one straight line between them, called the decision boundary ([Supervised learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/)).

```figure
split
Six triangles and six squares, split by the line x1 + x2 − 7 = 0. Every triangle gives a value below 0 (−5 at (1, 1)), every square a value above 0 (3 at (6, 4)).
```

The classifier works out $w_1x_1 + w_2x_2 + b$ for a point, and the sign of the result gives the class: above 0, square; below 0, triangle. Here $w_1$ and $w_2$ are the weights, the numbers the features are multiplied by, and $b$ is the bias, the number added ([Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/)). In the figure $w_1 = 1$, $w_2 = 1$ and $b = -7$.

The boundary is where the value is exactly 0:

$$
w_1x_1 + w_2x_2 + b = 0
$$

That is a linear equation, so the boundary is a line. With three features it is a plane, and with $n$ features it is a hyperplane in $\mathbb{R}^n$:

$$
w_1x_1 + w_2x_2 + \dots + w_nx_n + b = 0
$$

This is the general form from the first section with $a_i = w_i$ and $d = -b$. Training a linear classifier means choosing the weights and the bias, which turns and shifts the hyperplane until the classes fall on their own sides.

In the demo the line is $w_1x_1 + w_2x_2 + b = 0$. The turn slider sets the direction of the line (it sets $w_1$ and $w_2$), and the shift slider moves it without turning (it sets $b$). Multiplying $w_1$, $w_2$ and $b$ by the same positive number gives the same line, so the demo keeps $w_1^2 + w_2^2 = 1$: at turn 45 the figure's line shows up as about $0.71x_1 + 0.71x_2 - 5 = 0$. Points on the wrong side get a ring, and the bars under each slider count the wrong points at every setting of that slider. Start from the flat line and find a turn and a shift with no point on the wrong side.

```js canvas title="Turn and shift the boundary" size=340x468 hide-code
// A linear classifier with two features. The boundary is the line
// w1*x1 + w2*x2 + b = 0. The turn slider sets the direction:
// w1 = cos(turn), w2 = sin(turn). The shift slider sets b = -shift.
// A point is called a square where w1*x1 + w2*x2 + b > 0, and a
// triangle where it is below 0. Points on the wrong side get a ring.
var T_MIN = 0, T_MAX = 180, T_STEP = 15;
var S_MIN = 0, S_MAX = 10, S_STEP = 0.5;
var START_T = 90, START_S = 3;
var turn = START_T, shift = START_S;

// The same twelve points as the figure above.
var TRI = [[1, 1], [1, 2.8], [2.5, 0.5], [3.5, 1.5], [0.8, 5], [2, 2.2]];
var SQ = [[6, 4], [7, 2], [8, 5], [9, 1], [5, 5], [5.5, 3.5]];

// Colours chosen for the dark canvas: triangles orange, squares blue,
// as in every demo of the course; the boundary white.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', TRIC = '#f2a65a', SQC = '#7895d8', OFF = '#4a4e5c';

// The plot: x1 from 0 to 10 and x2 from 0 to 6, one unit = 30.8 px.
var PL = 16, PR = 324, PT = 58, S = 30.8, PB = PT + 6 * S;
function X(v) { return PL + v * S; }
function Y(v) { return PB - v * S; }

// The sliders: a track, and under it a row of bars.
var TL = 60, TR = 316;
var TT = 330, ST = 404;            // track heights for turn and shift
function stops(min, max, step) { return Math.round((max - min) / step); }
function toX(v, min, max) { return TL + (v - min) / (max - min) * (TR - TL); }
function fromX(px, min, max, step) {
  var v = min + (px - TL) / (TR - TL) * (max - min);
  v = Math.round((v - min) / step) * step + min;
  return Math.max(min, Math.min(max, v));
}

// A number as text, with a real minus sign and at most two decimals.
function fmt(v) {
  var r = Math.round(v * 100) / 100;
  if (r === 0) r = 0;
  return (r < 0 ? '−' : '') + String(Math.abs(r));
}
function weights(t) {
  var a = t * Math.PI / 180;
  return [Math.cos(a), Math.sin(a)];
}
// The value w1*x1 + w2*x2 + b for one point.
function value(p, t, s) {
  var w = weights(t);
  return w[0] * p[0] + w[1] * p[1] - s;
}
// How many points sit on the wrong side (a value of exactly 0 counts as wrong).
function wrongCount(t, s) {
  var n = 0, i;
  for (i = 0; i < TRI.length; i++) if (value(TRI[i], t, s) >= -1e-9) n++;
  for (i = 0; i < SQ.length; i++) if (value(SQ[i], t, s) <= 1e-9) n++;
  return n;
}

function drawTri(p, wrong) {
  var x = X(p[0]), y = Y(p[1]);
  ctx.fillStyle = TRIC;
  ctx.beginPath(); ctx.moveTo(x, y - 7); ctx.lineTo(x + 7, y + 5); ctx.lineTo(x - 7, y + 5); ctx.closePath(); ctx.fill();
  if (wrong) ring(x, y);
}
function drawSq(p, wrong) {
  var x = X(p[0]), y = Y(p[1]);
  ctx.fillStyle = SQC;
  ctx.fillRect(x - 5.5, y - 5.5, 11, 11);
  if (wrong) ring(x, y);
}
function ring(x, y) {
  ctx.strokeStyle = TEXT; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x, y, 11, 0, Math.PI * 2); ctx.stroke();
}

// The square side, shaded faintly, and the boundary line.
function drawBoundary() {
  var w = weights(turn);
  // p0 is the point of the line nearest (0, 0); d runs along the line.
  var p0 = [w[0] * shift, w[1] * shift], d = [-w[1], w[0]], F = 40;
  var a = [p0[0] - F * d[0], p0[1] - F * d[1]];
  var c = [p0[0] + F * d[0], p0[1] + F * d[1]];
  ctx.save();
  ctx.beginPath(); ctx.rect(PL, PT, PR - PL, PB - PT); ctx.clip();
  ctx.fillStyle = 'rgba(120, 149, 216, 0.14)';
  ctx.beginPath();
  ctx.moveTo(X(a[0]), Y(a[1])); ctx.lineTo(X(c[0]), Y(c[1]));
  ctx.lineTo(X(c[0] + F * w[0]), Y(c[1] + F * w[1]));
  ctx.lineTo(X(a[0] + F * w[0]), Y(a[1] + F * w[1]));
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = TEXT; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(X(a[0]), Y(a[1])); ctx.lineTo(X(c[0]), Y(c[1])); ctx.stroke();
  ctx.restore();
}

// One row of bars under a slider: the number of wrong points at every
// stop of that slider, with the other slider held where it is.
function bars(y, min, max, step, countAt) {
  var n = stops(min, max, step), i;
  for (i = 0; i <= n; i++) {
    var v = min + i * step, k = countAt(v), x = toX(v, min, max);
    if (k === 0) {
      ctx.fillStyle = TEXT;
      ctx.beginPath(); ctx.arc(x, y - 3, 3, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = DIM;
      ctx.fillRect(x - 2.5, y - k * 1.6, 5, k * 1.6);
    }
  }
}
function slider(name, value, y, min, max) {
  ctx.font = '14px monospace';
  ctx.fillStyle = TEXT;
  ctx.textAlign = 'left';
  ctx.fillText(name, 16, y - 14);
  ctx.strokeStyle = OFF; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, y); ctx.lineTo(TR, y); ctx.stroke();
  ctx.fillStyle = TEXT;
  ctx.beginPath(); ctx.arc(toX(value, min, max), y, 9, 0, Math.PI * 2); ctx.fill();
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  var wt = weights(turn), k = wrongCount(turn, shift), i;

  // The boundary's equation, and how many points are on the wrong side.
  ctx.font = '14px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText(fmt(wt[0]) + '·x1 + ' + fmt(wt[1]) + '·x2 − ' + fmt(shift) + ' = 0', 16, 22);
  ctx.fillStyle = k === 0 ? TEXT : DIM;
  ctx.fillText(k === 0 ? 'every point on its own side' : 'wrong side: ' + k + ' of 12', 16, 44);

  // The plot: frame, the square side shaded, the boundary, then the points.
  ctx.strokeStyle = OFF; ctx.lineWidth = 1;
  ctx.strokeRect(PL + 0.5, PT + 0.5, PR - PL - 1, PB - PT - 1);
  drawBoundary();
  for (i = 0; i < TRI.length; i++) drawTri(TRI[i], value(TRI[i], turn, shift) >= -1e-9);
  for (i = 0; i < SQ.length; i++) drawSq(SQ[i], value(SQ[i], turn, shift) <= 1e-9);
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('shaded: value above 0, square side', 16, PB + 20);

  // The sliders, each with its row of bars.
  slider('turn = ' + turn + '°', turn, TT, T_MIN, T_MAX);
  bars(TT + 38, T_MIN, T_MAX, T_STEP, function (v) { return wrongCount(v, shift); });
  slider('shift = ' + fmt(shift), shift, ST, S_MIN, S_MAX);
  bars(ST + 38, S_MIN, S_MAX, S_STEP, function (v) { return wrongCount(turn, v); });
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('bars: wrong points; dot: none', 16, ST + 54);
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
// Each track takes taps in a band 52 units tall, over 44 px at 320 wide.
function trackAt(pos) {
  if (Math.abs(pos.y - TT) < 26) return 't';
  if (Math.abs(pos.y - ST) < 26) return 's';
  return null;
}
function setFrom(which, pos) {
  if (which === 't') turn = fromX(pos.x, T_MIN, T_MAX, T_STEP);
  else shift = fromX(pos.x, S_MIN, S_MAX, S_STEP);
}

var dragging = null, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  var which = trackAt(pos);
  if (which) {
    e.preventDefault();
    dragging = which;
    setFrom(which, pos);
    draw();
  }
  // A touch anywhere else still scrolls the page. The Reset in the bar
  // above the canvas starts the demo again from the default.
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setFrom(dragging, getPos(e));
  draw();
}
function release() { dragging = null; }

addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);

draw();
```

## A layer of neurons is a set of linear equations

A neural network is built from layers of neurons. Each neuron takes the input $x$, multiplies it by its weight, and adds its bias. The output is written $\hat{y}$, said "y hat"; the hat marks a value the model computes, as in the Machine Learning subject. The figure shows one input and a layer of three neurons.

```figure
layer
An input x feeds three neurons. Each neuron has its own weight and bias, so each has its own equation.
```

$W_1$ is the weight of neuron 1 and $b_1$ its bias. With one input, $W_1$ is one number. With several inputs $x_1, \dots, x_n$, $W_1$ is a row of weights, one per input, and $W_1x$ means the weighted sum $w_{11}x_1 + \dots + w_{1n}x_n$.

Each of these equations is linear. Rewriting the first so that it has the shape of a line, $ax + by + c = 0$, shows it:

```figure
match
Step 2 moves y-hat 1 to the left side. Step 3 lines the result up with ax + by + c = 0, term by term.
```

The letter $b$ appears twice here with two meanings: in $ax + by + c = 0$ it is the number before $y$, which is $-1$, while the bias $b_1$ takes the place of $c$. Every term has power 1 and the terms are added, so the equation is linear: plotted with $x$ across and $\hat{y}_1$ up, it is a straight line. With $n$ inputs the same rewriting gives a linear equation in $n + 1$ unknowns, a hyperplane in $\mathbb{R}^{n+1}$.

Now do the same for neuron 2: rewrite $\hat{y}_2 = W_2x + b_2$ and match it with $ax + by + c = 0$.

> **Answers.**
>
> Subtracting $\hat{y}_2$ from both sides gives $W_2x - \hat{y}_2 + b_2 = 0$. Matched with $ax + by + c = 0$: $a = W_2$, $b = -1$ and $c = b_2$.

The three equations of the layer must all hold at once, so together they are a [system of linear equations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/). [Writing a system as a matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/) shows how such a system is written as one matrix equation.

A layer is linear only up to this point. After the weighted sum, each neuron applies an **activation function**, a fixed function that is not linear, such as $\max(0, s)$, where $s$ is the neuron's weighted sum, which turns every negative $s$ into 0. Without it, a stack of layers would still be one linear function of the input, and the whole network could only draw flat boundaries. With the activation, a network can draw curved boundaries as well.

## Symbols

| Symbol | Said | Means |
| --- | --- | --- |
| $\mathbb{R}$ | "R" | the real numbers |
| $\mathbb{R}^2$, $\mathbb{R}^3$ | "R two", "R three" | all pairs, all triples of real numbers |
| $\mathbb{R}^n$ | "R n" | all lists of $n$ real numbers |
| $x_1, \dots, x_n$ | "x one" to "x n" | the unknowns |
| $a_1, \dots, a_n$, $d$ | "a one", "d" | the coefficients, and the right side |
| $w_1, \dots, w_n$, $b$ | "w one", "b" | the weights and the bias of a classifier |
| $\hat{y}_1$ | "y hat one" | the output neuron 1 computes |
| $W_1$, $b_1$ | "W one", "b one" | the weight and the bias of neuron 1 |

## What to remember

- An equation is linear when every term with an unknown has power 1 and the terms are only added or subtracted; the fixed numbers and the right side can be any numbers. A product of two unknowns, such as $xy$, has power 2.
- One linear equation is a line in two unknowns ($\mathbb{R}^2$), a plane in three ($\mathbb{R}^3$) and a hyperplane in four or more ($\mathbb{R}^n$). It is always flat, and it has one dimension fewer than the space.
- A plane seen edge on looks like a line; it is still a plane.
- A linear classifier's boundary is the hyperplane $w_1x_1 + \dots + w_nx_n + b = 0$; the sign of $w_1x_1 + \dots + w_nx_n + b$ gives the class.
- Each neuron's equation $\hat{y}_1 = W_1x + b_1$ is linear, and a layer is a system of such equations. The activation function after it is what makes a network nonlinear.

## Test yourself

1. Find where the plane $x + 2y + 4z = 8$ meets each axis, and sketch it.
2. The boundary is $x_1 + x_2 - 7 = 0$, with squares where the value is above 0. Which class does the classifier give $(3, 5)$ and $(2, 2)$? What happens at $(3.5, 3.5)$?
3. Find the error: "A plane in three dimensions is a straight line, because seen from the side it looks like a line."
4. Write a linear equation in five unknowns that the point $(1, 1, 1, 1, 1)$ satisfies. What shape does it draw, in which space, and with how many dimensions?
5. A neuron has four inputs $x_1, \dots, x_4$. Write its equation, then rearrange it into the form $a_1x_1 + \dots = d$. How many unknowns does it have, and what shape is it?
6. From the Machine Learning subject: simple linear regression predicts $h(x) = \theta_0 + \theta_1x$. Is the equation $h = \theta_0 + \theta_1x$ linear in $x$ and $h$? Write it in the form $ax + by = c$.

> **Answers.**
>
> 1. On the $x$ axis $y = z = 0$, so $x = 8$; on the $y$ axis $2y = 8$, so $y = 4$; on the $z$ axis $4z = 8$, so $z = 2$. The sketch is a triangle through $(8, 0, 0)$, $(0, 4, 0)$ and $(0, 0, 2)$.
> 2. $(3, 5)$ gives $3 + 5 - 7 = 1$, above 0: square. $(2, 2)$ gives $2 + 2 - 7 = -3$, below 0: triangle. $(3.5, 3.5)$ gives exactly 0: the point lies on the boundary, and the classifier needs a rule for ties.
> 3. The conclusion is wrong: a plane seen edge on only looks like a line, as a razor blade does; it is still a flat surface.
> 4. One answer: $x_1 + x_2 + x_3 + x_4 + x_5 = 5$, since $1 + 1 + 1 + 1 + 1 = 5$. It is a hyperplane in $\mathbb{R}^5$, with $5 - 1 = 4$ dimensions.
> 5. $\hat{y} = w_1x_1 + w_2x_2$ $+ w_3x_3 + w_4x_4 + b$, which rearranges to $w_1x_1 + w_2x_2 + w_3x_3$ $+ w_4x_4 - \hat{y} = -b$. It has five unknowns, $x_1$ to $x_4$ and $\hat{y}$, so it is a hyperplane in $\mathbb{R}^5$.
> 6. Yes: $x$ and $h$ each have power 1 and are only added, while $\theta_0$ and $\theta_1$ are fixed numbers once the model is trained. It rearranges to $-\theta_1x + h = \theta_0$, so $a = -\theta_1$, $b = 1$ and $c = \theta_0$: a straight line.

## Figures

```html figure=powers
<svg viewBox="0 0 300 244" role="img" aria-label="Five equations, with the power of each unknown term written under it. ax + by = c: powers 1 and 1, linear. y squared = 4ax: powers 2 and 1, not linear. x squared = 4ay: powers 2 and 1, not linear. ax + by + cxy = d: powers 1, 1 and 2, since x times y has power 1 + 1, not linear. ax + by + cz = d: powers 1, 1 and 1, linear.">
  <style>.powers-bad { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="18">power of each unknown term</text>
  <path class="fig-line" d="M8 26 H292"/>
  <text class="fig-text" x="8" y="46">ax + by = c</text>
  <text class="fig-note" x="17.9" y="63" text-anchor="middle">1</text>
  <text class="fig-note" x="50.9" y="63" text-anchor="middle">1</text>
  <text class="fig-text" x="292" y="46" text-anchor="end">linear</text>
  <path class="fig-line" d="M8 71 H292"/>
  <rect class="powers-bad" x="5" y="76" width="19.2" height="34" rx="3" pointer-events="none"/>
  <text class="fig-text" x="8" y="88">y<tspan dy="-4">2</tspan><tspan dy="4"> = 4ax</tspan></text>
  <text class="fig-text" x="14.6" y="105" text-anchor="middle">2</text>
  <text class="fig-note" x="57.5" y="105" text-anchor="middle">1</text>
  <text class="fig-note" x="292" y="88" text-anchor="end">not linear</text>
  <text class="fig-note" x="292" y="105" text-anchor="end">power 2</text>
  <path class="fig-line" d="M8 113 H292"/>
  <rect class="powers-bad" x="5" y="118" width="19.2" height="34" rx="3" pointer-events="none"/>
  <text class="fig-text" x="8" y="130">x<tspan dy="-4">2</tspan><tspan dy="4"> = 4ay</tspan></text>
  <text class="fig-text" x="14.6" y="147" text-anchor="middle">2</text>
  <text class="fig-note" x="57.5" y="147" text-anchor="middle">1</text>
  <text class="fig-note" x="292" y="130" text-anchor="end">not linear</text>
  <text class="fig-note" x="292" y="147" text-anchor="end">power 2</text>
  <path class="fig-line" d="M8 155 H292"/>
  <rect class="powers-bad" x="77.6" y="160" width="19.2" height="34" rx="3" pointer-events="none"/>
  <text class="fig-text" x="8" y="172">ax + by + cxy = d</text>
  <text class="fig-note" x="17.9" y="189" text-anchor="middle">1</text>
  <text class="fig-note" x="50.9" y="189" text-anchor="middle">1</text>
  <text class="fig-text" x="87.2" y="189" text-anchor="middle">2</text>
  <text class="fig-note" x="292" y="172" text-anchor="end">not linear</text>
  <text class="fig-note" x="292" y="189" text-anchor="end">x times y</text>
  <path class="fig-line" d="M8 197 H292"/>
  <text class="fig-text" x="8" y="214">ax + by + cz = d</text>
  <text class="fig-note" x="17.9" y="231" text-anchor="middle">1</text>
  <text class="fig-note" x="50.9" y="231" text-anchor="middle">1</text>
  <text class="fig-note" x="83.9" y="231" text-anchor="middle">1</text>
  <text class="fig-text" x="292" y="214" text-anchor="end">linear</text>
</svg>
```

```html figure=line
<svg viewBox="0 0 300 136" role="img" aria-label="The line x + 2y = 4 on x and y axes. The points (0, 2), (2, 1) and (4, 0) lie on it, and for each x + 2y comes to 4. The point (4, 2) lies off it, and there x + 2y is 8.">
  <style>.line-l { fill: none; stroke: var(--accent); stroke-width: 1.5; } .line-on { fill: var(--accent); } .line-off { fill: var(--bg); stroke: var(--muted); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M24 90 H164 M44 20 V110"/>
  <path class="fig-line" d="M84 90 v3 M124 90 v3 M44 70 h-3 M44 50 h-3"/>
  <text class="fig-note" x="84" y="104" text-anchor="middle">2</text>
  <text class="fig-note" x="124" y="104" text-anchor="middle">4</text>
  <text class="fig-note" x="38" y="74" text-anchor="end">1</text>
  <text class="fig-note" x="38" y="54" text-anchor="end">2</text>
  <text class="fig-note" x="164" y="84" text-anchor="end">x</text>
  <text class="fig-note" x="38" y="26" text-anchor="end">y</text>
  <path class="line-l" d="M24 40 L164 110"/>
  <text class="fig-text" x="56" y="36">x + 2y = 4</text>
  <circle class="line-on" cx="44" cy="50" r="3.5"/>
  <circle class="line-on" cx="84" cy="70" r="3.5"/>
  <circle class="line-on" cx="124" cy="90" r="3.5"/>
  <circle class="line-off" cx="124" cy="50" r="3.5"/>
  <text class="fig-note" x="131" y="54">(4, 2)</text>
  <text class="fig-note" x="180" y="28">x + 2y at:</text>
  <text class="fig-text" x="180" y="48">(0, 2): 0 + 4 = 4</text>
  <text class="fig-text" x="180" y="66">(2, 1): 2 + 2 = 4</text>
  <text class="fig-text" x="180" y="84">(4, 0): 4 + 0 = 4</text>
  <text class="fig-note" x="180" y="108">(4, 2): 4 + 4 = 8</text>
</svg>
```

```html figure=room
<svg viewBox="0 0 300 220" role="img" aria-label="The corner of a room, with the x, y and z directions along the edges where floor and walls meet. The floor is the plane z = 0, the back wall the plane x = 0 and the side wall the plane y = 0.">
  <style>.room-wall { fill: var(--muted); fill-opacity: 0.12; stroke: var(--accent); } .room-ax { fill: none; stroke: var(--muted); stroke-width: 1.5; }</style>
  <path class="room-wall" d="M140 140 L60 190 L189.6 211.6 L269.6 161.6 z"/>
  <path class="room-wall" d="M140 140 L269.6 161.6 L269.6 46.4 L140 24.8 z"/>
  <path class="room-wall" d="M140 140 L60 190 L60 74.8 L140 24.8 z"/>
  <path class="room-ax" d="M140 140 L60 190 M140 140 L269.6 161.6 M140 140 L140 24.8"/>
  <text class="fig-note" x="54" y="194" text-anchor="end">x</text>
  <text class="fig-note" x="275.6" y="165.6">y</text>
  <text class="fig-note" x="140" y="18.8" text-anchor="middle">z</text>
  <text class="fig-note" x="165" y="172" text-anchor="middle">floor</text>
  <text class="fig-text" x="165" y="186" text-anchor="middle">z = 0</text>
  <text class="fig-note" x="205" y="88" text-anchor="middle">back wall</text>
  <text class="fig-text" x="205" y="102" text-anchor="middle">x = 0</text>
  <text class="fig-note" x="100" y="104" text-anchor="middle">side wall</text>
  <text class="fig-text" x="100" y="118" text-anchor="middle">y = 0</text>
</svg>
```

```html figure=tilt
<svg viewBox="0 0 300 220" role="img" aria-label="The plane x + 2y + 2z = 4 drawn as a triangle between the axes. It meets the x axis at (4, 0, 0), the y axis at (0, 2, 0) and the z axis at (0, 0, 2).">
  <style>.tilt-face { fill: var(--muted); fill-opacity: 0.2; stroke: var(--accent); stroke-width: 1.5; } .tilt-ax { fill: none; stroke: var(--muted); } .tilt-pt { fill: var(--accent); }</style>
  <path class="tilt-ax" d="M140 140 L60 190 M140 140 L269.6 161.6 M140 140 L140 24.8"/>
  <text class="fig-note" x="54" y="194" text-anchor="end">x</text>
  <text class="fig-note" x="275.6" y="165.6">y</text>
  <text class="fig-note" x="140" y="18.8" text-anchor="middle">z</text>
  <path class="tilt-face" d="M76 180 L212 152 L140 68 z"/>
  <circle class="tilt-pt" cx="76" cy="180" r="3.5"/>
  <circle class="tilt-pt" cx="212" cy="152" r="3.5"/>
  <circle class="tilt-pt" cx="140" cy="68" r="3.5"/>
  <text class="fig-note" x="68" y="184" text-anchor="end">(4, 0, 0)</text>
  <text class="fig-note" x="212" y="170" text-anchor="middle">(0, 2, 0)</text>
  <text class="fig-note" x="148" y="66">(0, 0, 2)</text>
  <text class="fig-text" x="292" y="20" text-anchor="end">x + 2y + 2z = 4</text>
</svg>
```

```html figure=edge
<svg viewBox="0 0 300 166" role="img" aria-label="One flat plane turned in three steps. Seen at an angle it is a wide four-sided shape; turned further it is narrow; seen edge on it looks like a single straight line.">
  <style>.edge-face { fill: var(--muted); fill-opacity: 0.2; stroke: var(--muted); stroke-width: 1.5; } .edge-on { fill: none; stroke: var(--accent); stroke-width: 3; }</style>
  <path class="edge-face" d="M19 42.4 L91 13.6 L91 109.6 L19 138.4 z"/>
  <text class="fig-note" x="55" y="156" text-anchor="middle">at an angle</text>
  <path class="edge-face" d="M137 33.2 L163 22.8 L163 118.8 L137 129.2 z"/>
  <text class="fig-note" x="150" y="156" text-anchor="middle">turned</text>
  <path class="edge-on" d="M245 28 V124"/>
  <text class="fig-text" x="245" y="156" text-anchor="middle">edge on</text>
</svg>
```

```html figure=kinds
<svg viewBox="0 0 300 204" role="img" aria-label="Three rows. Two unknowns: ax + by = c is a line in R2. Three unknowns: ax + by + cz = d is a plane in R3. Four or more unknowns: ax + by + cz + dw = e is a hyperplane in R4, which has no picture.">
  <style>.kinds-shape { fill: var(--muted); fill-opacity: 0.2; stroke: var(--accent); stroke-width: 1.5; } .kinds-ax { fill: none; stroke: var(--muted); } .kinds-none { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
  <text class="fig-text" x="8" y="26">2 unknowns: a line</text>
  <text class="fig-note" x="8" y="44">ax + by = c</text>
  <text class="fig-note" x="8" y="62">lives in R<tspan dy="-4">2</tspan><tspan dy="4"></tspan></text>
  <path class="kinds-ax" d="M222 58 H288 M228 64 V14"/>
  <path class="kinds-shape" d="M222 22 L288 54"/>
  <path class="fig-line" d="M8 72 H292"/>
  <text class="fig-text" x="8" y="92">3 unknowns: a plane</text>
  <text class="fig-note" x="8" y="110">ax + by + cz = d</text>
  <text class="fig-note" x="8" y="128">lives in R<tspan dy="-4">3</tspan><tspan dy="4"></tspan></text>
  <path class="kinds-shape" d="M222 96 L262 82 L288 112 L248 126 z"/>
  <path class="fig-line" d="M8 138 H292"/>
  <text class="fig-text" x="8" y="158">4 or more: a hyperplane</text>
  <text class="fig-note" x="8" y="176">ax + by + cz + dw = e</text>
  <text class="fig-note" x="8" y="194">lives in R<tspan dy="-4">4</tspan><tspan dy="4"></tspan></text>
  <rect class="kinds-none" x="220" y="148" width="70" height="46" rx="4"/>
  <text class="fig-note" x="255" y="175" text-anchor="middle">no picture</text>
</svg>
```

```html figure=split
<svg viewBox="0 0 300 186" role="img" aria-label="Six triangles at the lower left and six squares at the upper right, plotted against two features x1 and x2. The line x1 + x2 - 7 = 0 runs between them. On the triangles' side x1 + x2 - 7 is below 0; on the squares' side it is above 0. The square at (6, 4) is marked with its value 3, the triangle at (1, 1) with its value -5.">
  <style>.split-l { fill: none; stroke: var(--accent); stroke-width: 1.5; } .split-tri { fill: none; stroke: var(--fg); stroke-width: 1.2; } .split-sq { fill: var(--fg); }</style>
  <path class="fig-line" d="M24 162 H284 M24 162 V30"/>
  <text class="fig-note" x="284" y="178" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="18" y="38" text-anchor="end">x<tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <path class="split-l" d="M50 30 L206 162"/>
  <path class="split-tri" d="M50 135 L55 144 L45 144 z"/>
  <path class="split-tri" d="M50 95.4 L55 104.4 L45 104.4 z"/>
  <path class="split-tri" d="M89 146 L94 155 L84 155 z"/>
  <path class="split-tri" d="M115 124 L120 133 L110 133 z"/>
  <path class="split-tri" d="M44.8 47 L49.8 56 L39.8 56 z"/>
  <path class="split-tri" d="M76 108.6 L81 117.6 L71 117.6 z"/>
  <rect class="split-sq" x="176" y="70" width="8" height="8"/>
  <rect class="split-sq" x="202" y="114" width="8" height="8"/>
  <rect class="split-sq" x="228" y="48" width="8" height="8"/>
  <rect class="split-sq" x="254" y="136" width="8" height="8"/>
  <rect class="split-sq" x="150" y="48" width="8" height="8"/>
  <rect class="split-sq" x="163" y="81" width="8" height="8"/>
  <text class="fig-text" x="58" y="26">x<tspan dy="3">1</tspan><tspan dy="-3"> + x</tspan><tspan dy="3">2</tspan><tspan dy="-3"> − 7 = 0</tspan></text>
  <text class="fig-text" x="98.2" y="103.2" text-anchor="middle">&lt; 0</text>
  <text class="fig-text" x="131.8" y="74.8" text-anchor="middle">&gt; 0</text>
  <text class="fig-text" x="188" y="78">3</text>
  <text class="fig-text" x="58" y="144">−5</text>
</svg>
```

```html figure=layer
<svg viewBox="0 0 300 196" role="img" aria-label="An input x feeds three neurons of one layer. Beside each neuron is its equation: y-hat 1 = W1 x + b1, y-hat 2 = W2 x + b2, y-hat 3 = W3 x + b3.">
  <style>.layer-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .layer-n { fill: var(--surface); stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="layer-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="124" y="16" text-anchor="middle">one layer</text>
  <path class="fig-line" d="M48.4 97.5 L111.6 54.5" marker-end="url(#layer-arrow)"/>
  <path class="fig-line" d="M51 106 L109 106" marker-end="url(#layer-arrow)"/>
  <path class="fig-line" d="M48.4 114.5 L111.6 157.5" marker-end="url(#layer-arrow)"/>
  <circle class="layer-node" cx="36" cy="106" r="14"/>
  <text class="fig-text" x="36" y="110" text-anchor="middle">x</text>
  <text class="fig-note" x="36" y="140" text-anchor="middle">input</text>
  <circle class="layer-n" cx="124" cy="46" r="14"/>
  <text class="fig-note" x="124" y="50" text-anchor="middle">1</text>
  <text class="fig-text" x="150" y="50">ŷ<tspan dy="3">1</tspan><tspan dy="-3"> = W</tspan><tspan dy="3">1</tspan><tspan dy="-3">x + b</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <circle class="layer-n" cx="124" cy="106" r="14"/>
  <text class="fig-note" x="124" y="110" text-anchor="middle">2</text>
  <text class="fig-text" x="150" y="110">ŷ<tspan dy="3">2</tspan><tspan dy="-3"> = W</tspan><tspan dy="3">2</tspan><tspan dy="-3">x + b</tspan><tspan dy="3">2</tspan><tspan dy="-3"></tspan></text>
  <circle class="layer-n" cx="124" cy="166" r="14"/>
  <text class="fig-note" x="124" y="170" text-anchor="middle">3</text>
  <text class="fig-text" x="150" y="170">ŷ<tspan dy="3">3</tspan><tspan dy="-3"> = W</tspan><tspan dy="3">3</tspan><tspan dy="-3">x + b</tspan><tspan dy="3">3</tspan><tspan dy="-3"></tspan></text>
</svg>
```

```html figure=match
<svg viewBox="0 0 300 214" role="img" aria-label="Three steps. Step 1: y-hat 1 = W1 x + b1. Step 2: subtract y-hat 1 from both sides to get W1 x - y-hat 1 + b1 = 0. Step 3: match it term by term with ax + by + c = 0, which gives a = W1, b = -1 and c = b1.">
  <style>.match-new { fill: none; stroke: var(--accent); stroke-width: 1.5; } .match-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="18">1  one neuron</text>
  <text class="fig-text" x="150" y="42" text-anchor="middle">ŷ<tspan dy="3">1</tspan><tspan dy="-3"> = W</tspan><tspan dy="3">1</tspan><tspan dy="-3">x + b</tspan><tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <path class="fig-line" d="M8 56 H292"/>
  <text class="fig-note" x="8" y="76">2  subtract ŷ<tspan dy="3">1</tspan><tspan dy="-3"> from both sides</tspan></text>
  <rect class="match-new" x="117.3" y="88" width="32.4" height="18" rx="3" pointer-events="none"/>
  <text class="fig-text" x="93.9" y="100">W<tspan dy="3">1</tspan><tspan dy="-3">x − ŷ</tspan><tspan dy="3">1</tspan><tspan dy="-3"> + b</tspan><tspan dy="3">1</tspan><tspan dy="-3"> = 0</tspan></text>
  <path class="fig-line" d="M8 116 H292"/>
  <text class="fig-note" x="8" y="136">3  match with ax + by + c = 0</text>
  <text class="fig-text" x="60" y="160" text-anchor="middle">W<tspan dy="3">1</tspan><tspan dy="-3">x</tspan></text>
  <text class="fig-text" x="150" y="160" text-anchor="middle">(−1)ŷ<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-text" x="240" y="160" text-anchor="middle">b<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <text class="fig-note" x="105" y="160" text-anchor="middle">+</text>
  <text class="fig-note" x="195" y="160" text-anchor="middle">+</text>
  <text class="fig-note" x="292" y="160" text-anchor="end">= 0</text>
  <text class="fig-note" x="60" y="180" text-anchor="middle">ax</text>
  <text class="fig-note" x="150" y="180" text-anchor="middle">by</text>
  <text class="fig-note" x="240" y="180" text-anchor="middle">c</text>
  <text class="fig-note" x="105" y="180" text-anchor="middle">+</text>
  <text class="fig-note" x="195" y="180" text-anchor="middle">+</text>
  <text class="fig-note" x="292" y="180" text-anchor="end">= 0</text>
  <rect class="match-box" x="30" y="188" width="60" height="20" rx="4" pointer-events="none"/>
  <text class="fig-text" x="60" y="202" text-anchor="middle">a = W<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
  <rect class="match-box" x="120" y="188" width="60" height="20" rx="4" pointer-events="none"/>
  <text class="fig-text" x="150" y="202" text-anchor="middle">b = −1</text>
  <rect class="match-box" x="210" y="188" width="60" height="20" rx="4" pointer-events="none"/>
  <text class="fig-text" x="240" y="202" text-anchor="middle">c = b<tspan dy="3">1</tspan><tspan dy="-3"></tspan></text>
</svg>
```
