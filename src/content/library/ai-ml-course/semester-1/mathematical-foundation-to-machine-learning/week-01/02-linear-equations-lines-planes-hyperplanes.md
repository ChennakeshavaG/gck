---
title: "Linear equations: lines, planes and hyperplanes"
date: 2026-10-25
description: "What makes an equation linear, the shapes those equations draw from two dimensions to many, and where they appear in classifiers and neural networks."
---

[Linear algebra](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/01-why-linear-algebra/) is the mathematics of linear equations and of the tables of numbers built from them. Before we start solving many equations together, we need to settle two things: which equations count as linear, and what shape each one draws. Those shapes turn up everywhere in machine learning. A [linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/) model fits a straight line to data. A linear classifier splits two [classes](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/) with a line or a flat surface. Every neuron in a network starts with a [weighted sum](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) of its inputs. All of these rest on the same idea, so it is worth getting that idea clear.

## What makes an equation linear

An equation has **unknowns**, letters whose values are not known yet, such as $x$, $y$, $z$. Everything else is a **fixed number**: $a$, $b$, $c$, $d$, concrete values like $3$ or $-\tfrac{1}{2}$. Whether an equation is linear or not depends entirely on what is done to the unknowns.

The test is the **power** of each term that holds an unknown, after the equation is simplified. A term with one unknown has that unknown's exponent as its power: $y^2$ has power 2. When unknowns are multiplied together, their powers add: $xy$ has power $1 + 1 = 2$. Constant terms (those with no unknown) are not tested.

An equation is **nonlinear** if any term containing an unknown has a power other than 1. A single such term is enough.

```figure
powers
Five equations with the power of each unknown term underneath; the power-2 terms are boxed.
```

The equations $ax + by = c$ and $ax + by + cz = d$ are linear: every term with an unknown has power 1. Now look at $y^2 = 4ax$ and $x^2 = 4ay$ (with $a \neq 0$). These are parabolas, curves and not straight lines. In each one, one unknown has power 2 and the other has power 1, so both are nonlinear. And in $ax + by + cxy = d$, the term $cxy$ has power $1 + 1 = 2$ because two unknowns are multiplied together.

The **general form** of a linear equation in $n$ unknowns $x_1, x_2, \dots, x_n$ (said "x one, x two, up to x n"; the small number is only a label) is:

$$
a_1x_1 + a_2x_2 + \dots
  + a_nx_n = d
$$

The fixed numbers $a_1, \dots, a_n$ are called the **coefficients**, and $d$ is the **right side**. A linear equation is any equation that can be rearranged into this form.

Two conditions must hold:

1. Every unknown appears at power 1. This rules out $x^2$ (power 2), $\sqrt{x}$ (power $\tfrac{1}{2}$), and $\tfrac{1}{x}$ (power $-1$). An unknown inside another function, such as $\sin x$, also fails.
2. Terms are joined only by plus or minus. No unknown multiplies or divides another unknown.

There is no restriction on the fixed numbers: $\sqrt{2}\,x + \pi y = 1$ is linear, because $\sqrt{2}$ and $\pi$ are just fixed numbers multiplying the unknowns. In $y^2 = 4ax$, the trouble is $y^2$, not the fixed number $4a$.

The right side $d$ can be any number. The line or surface drawn by the equation need not pass through the point where all unknowns are zero. It does exactly when $d = 0$.

Rearranging is allowed. For example, $y = 3x + 2$ is linear, because it is the same as $-3x + y = 2$.

**Sort these six.** Which are linear, which are not?

(a) $3x - 7y = 2$, (b) $x_1x_2 + x_3 = 4$, (c) $\sqrt{2}\,x + \pi y = 1$, (d) $y = 5x^2$, (e) $\tfrac{x}{4} + y = 1$, (f) $\tfrac{4}{x} + y = 1$

> **Answers.** Linear: (a), (c), (e). In (e), $\tfrac{x}{4} = \tfrac{1}{4}x$, a fixed number times $x$. Not linear: (b), because $x_1$ multiplies $x_2$; (d), because $x$ has power 2; (f), because $\tfrac{4}{x} = 4x^{-1}$, so $x$ has power $-1$.

## Two unknowns: a line

The equation $ax + by = c$, with $a$ and $b$ not both zero, draws a **straight line**. The line is the set of every point $(x, y)$ that makes the equation true.

Before looking at the picture, try this: which of $(0, 2)$, $(2, 1)$, $(4, 2)$ lie on the line $x + 2y = 4$?

Check each one by substituting. $(0, 2)$: $0 + 4 = 4$, true, so it is on the line. $(2, 1)$: $2 + 2 = 4$, on the line. $(4, 0)$: $4 + 0 = 4$, also on. But $(4, 2)$: $4 + 4 = 8 \neq 4$, so this point is off the line.

```figure
line
The line x plus 2y equals 4 with three points on it and one point off it, alongside the check sums.
```

A few terms for the spaces these shapes live in. $\mathbb{R}$ (said "R") is the **real numbers**, every number on the number line: $-3$, $0$, $\tfrac{1}{2}$, $\sqrt{2}$, and so on. $\mathbb{R}^2$ (said "R two") is every pair $(x, y)$ of real numbers. It is the flat page with an $x$ axis and a $y$ axis. It is **two-dimensional**: two numbers fix a point. A line in $\mathbb{R}^2$ is one-dimensional, one dimension fewer than the space it lives in.

If you change $c$, the line moves but does not turn. If you change $a$ or $b$ while the other is not zero, the line turns. (When the other coefficient is zero the line does not turn. For instance, $by = c$ is horizontal for every $b \neq 0$.) If $a = b = 0$ there is no line at all: the equation $0 = c$ is either true everywhere or true nowhere.

## Three unknowns: a plane

Add a third direction, $z$. Picture the corner of a room: two directions run along the floor where it meets the walls, and the third runs straight up the corner.

```figure
room
The corner of a room, with x, y and z along the edges where the floor and two walls meet.
```

$\mathbb{R}^3$ (said "R three") is all triples of real numbers, three-dimensional space. A point in the room is fixed by three numbers, one distance along each direction. The floor, the back wall, and the side wall are each a plane with its own linear equation. The floor, for example, is $z = 0$: every floor point has height zero. But each of these surfaces is a flat surface *inside* the space, not the whole space itself.

The equation $ax + by + cz = d$, with the coefficients not all zero, draws a **flat plane** in $\mathbb{R}^3$.

Planes can tilt. Take $x + 2y + 2z = 4$. A quick way to sketch it is to find where it meets each axis. The reason this works is that on an axis the other two unknowns are zero, leaving one easy equation:

- Set $y = z = 0$: $x = 4$, giving the point $(4, 0, 0)$.
- Set $x = z = 0$: $2y = 4$, so $y = 2$, giving $(0, 2, 0)$.
- Set $x = y = 0$: $2z = 4$, so $z = 2$, giving $(0, 0, 2)$.

This gives three separate points only when all three coefficients and $d$ are nonzero. If a coefficient is zero and $d \neq 0$, the plane never meets that axis. If $d = 0$, the plane passes through the origin $(0, 0, 0)$ and you need other points to sketch it.

```figure
tilt
The plane x plus 2y plus 2z equals 4, drawn as a triangle through the three points where it meets the axes.
```

The triangle in the figure is only the part of the plane where no unknown is negative. The actual plane goes on past the triangle's edges in every direction.

Think of a razor blade. It is flat, but seen edge on it looks like a single straight line. That does not make it a line. It is still a flat surface, still a plane.

```figure
edge
One flat plane shown at an angle, then turned further, then seen edge on as a single line.
```

When two planes in $\mathbb{R}^3$ are not parallel they meet along a straight line. A third plane can cut that line at a single point. These meetings are exactly the [solutions of systems of equations in three unknowns](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/).

## Four or more unknowns: a hyperplane

With four unknowns, say $x$, $y$, $z$, $w$, a point needs four numbers and lives in $\mathbb{R}^4$ (four dimensions). The equation $ax + by + cz + dw = e$ (here $d$ is a coefficient and $e$ the right side) still draws a flat shape, but we can no longer picture it. We call it a **hyperplane**.

More generally, $\mathbb{R}^n$ (said "R n") is all lists of $n$ real numbers $(x_1, x_2, \dots, x_n)$. If you think in Java, a point of $\mathbb{R}^n$ is roughly a `double[n]`. A **hyperplane** in $\mathbb{R}^n$ is the set of all points satisfying one linear equation $a_1x_1 + \dots + a_nx_n = d$, with the coefficients not all zero.

```figure
kinds
Three rows: two unknowns give a line, three give a plane, four or more give a hyperplane with no picture.
```

Two properties hold for every $n$, so they remain useful in spaces too large to draw:

- **Flat.** If two points satisfy the equation, then every point on the straight line through them satisfies it too.
- **One dimension fewer.** One linear equation removes one dimension from the space. A line in $\mathbb{R}^2$ has $2 - 1 = 1$ dimension. A plane in $\mathbb{R}^3$ has $3 - 1 = 2$ dimensions. A hyperplane in $\mathbb{R}^n$ has $n - 1$ dimensions.

"Hyperplane" is the single word that covers all cases. In $\mathbb{R}^2$ a hyperplane is a line. In $\mathbb{R}^3$ a hyperplane is a plane. Machine learning uses the word because real data usually has many more than three [features](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) (columns of the [data matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/01-why-linear-algebra/)).

## Where these shapes appear in machine learning

### A line that splits two classes

A **classifier** sorts data points into [classes](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/). Suppose each point has two [features](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/01-what-machine-learning-is/) $x_1$ and $x_2$, and belongs to one of two classes: triangle or square. A **linear classifier** draws a single straight line between them. This line is the [decision boundary](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/05-supervised-learning/).

The classifier computes $w_1x_1 + w_2x_2 + b$, where $w_1$ and $w_2$ are the [weights](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) (what each feature is multiplied by) and $b$ is the [bias](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) (the number added). The sign of the result gives the class: above zero means square, below zero means triangle.

Take $w_1 = 1$, $w_2 = 1$, $b = -7$. For the point $(6, 4)$: $6 + 4 - 7 = 3$, positive, so it is a square. For $(1, 1)$: $1 + 1 - 7 = -5$, negative, so it is a triangle. The figure uses these numbers, and both values are written beside their points.

```figure
split
Triangles below zero and squares above zero, separated by the line x1 plus x2 minus 7 equals zero.
```

The boundary itself is where the value is exactly zero: $w_1x_1 + w_2x_2 + b = 0$. Every term with an unknown is at power 1, and the terms are added, so this is a linear equation. With the weights not all zero, it draws a line. With three features the boundary is a plane. With $n$ features it is a hyperplane in $\mathbb{R}^n$:

$$
\begin{aligned}
& w_1x_1 + w_2x_2 + \dots \\
& \quad + w_nx_n + b = 0
\end{aligned}
$$

This is the general form with $a_i = w_i$ and $d = -b$.

**Training** a linear classifier means choosing [weights and bias](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) so that the hyperplane turns and shifts until the classes fall on their own sides, as far as possible. A perfect split is only possible when some hyperplane actually separates the classes.

One detail: if you multiply $w_1$, $w_2$, and $b$ all by the same positive number, you get the same line and the sides keep their signs. (A negative number gives the same line but swaps the signs.)

The demo below shows the same twelve points from the figure. Use the **turn** slider to change the direction of the line (it sets $w_1$ and $w_2$), and the **shift** slider to move the line without turning it (it sets $b$). Since multiplying all three numbers by the same positive number changes nothing, the demo keeps $w_1^2 + w_2^2 = 1$. At turn 45 and shift 5, the readout is about $0.71x_1 + 0.71x_2 - 5 = 0$ (weights rounded), which is close to the line in the figure; that line would have shift about 4.95. A ring marks each point on the wrong side. The bars under each slider show how many points are wrong at every setting of that slider, with the other slider held fixed; a dot means none wrong.

It starts at turn 90 and shift 3, a flat line with 3 of the 12 points wrong. Try to find a turn and a shift with no point wrong. More than one setting works, but at turn 90, no shift does.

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
addListener(canvas, 'touchcancel', release);

draw();
```

### A layer of neurons

A neural network is built from layers of neurons. Each neuron takes its inputs, multiplies each by a weight, adds them up, and adds a bias. Its output is written $\hat{y}$ (said "y hat"); the hat means it is a value the model computes, not observed data.

```figure
layer
One input x feeding three neurons, each with its own weight and bias and its own output equation.
```

Each neuron has its own linear equation. Neuron 1 has $\hat{y}_1 = W_1x + b_1$. Here $W_1$ and $b_1$ are the weight and bias of that neuron. With one input, $W_1$ is a single number. With inputs $x_1, \dots, x_n$, the weight $W_1$ is a row of numbers, and $W_1 x$ means $w_{11}x_1 + \dots + w_{1n}x_n$ (the second subscript labels the input: $w_{12}$ is neuron 1, input 2).

The weights and biases are fixed numbers here; the unknowns are $x$ and $\hat{y}_1$. To show that this is a linear equation, rewrite it into the form $ax + by + c = 0$. Subtract $\hat{y}_1$ from both sides:

$$
W_1 x - \hat{y}_1 + b_1 = 0
$$

Now match the two term by term, with $\hat{y}_1$ playing the role of $y$.

```figure
match
Three steps showing the neuron equation rearranged and matched term by term with ax plus by plus c equals zero.
```

The match gives $a = W_1$, $b = -1$, $c = b_1$. Notice that $c$ sits on the left side here, so it is minus the right side of the general form. Watch the two meanings of $b$: in $ax + by + c = 0$ it is the number before $y$ (here $-1$), while the bias $b_1$ takes the role of $c$.

Every term with an unknown is at power 1, and the terms are added, so the equation is linear. With one input, $x$ runs across and $\hat{y}_1$ runs up: a straight line. With $n$ inputs, it is a linear equation in $n + 1$ unknowns, a hyperplane in $\mathbb{R}^{n+1}$.

Can you do the same for neuron 2, whose equation is $\hat{y}_2 = W_2x + b_2$?

> **Answers.** Subtract $\hat{y}_2$ from both sides: $W_2x - \hat{y}_2 + b_2 = 0$. The match gives $a = W_2$, $b = -1$, $c = b_2$.

The three neuron equations, all true at once, form a [system of linear equations](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/04-systems-of-equations-and-their-solutions/). That system can be [written as one matrix equation](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/).

### Where linearity ends

Everything so far is linear, but most networks do not stop here. Each neuron's weighted sum $s$ (bias included) is passed through a fixed nonlinear function, the [activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/). For example, $\max(0, s)$ sets every negative value to zero and leaves others unchanged.

Without any activation function, stacking layers collapses to a single weighted sum of the inputs plus a number. The network could only draw flat boundaries. With activations between layers, boundaries can bend. The activation $\max(0, s)$ produces straight pieces joined at corners; smooth activations give smooth curves.

## Symbols

| Symbol | Said | Meaning |
|---|---|---|
| $\mathbb{R}$ | "R" | real numbers |
| $\mathbb{R}^2$, $\mathbb{R}^3$ | "R two", "R three" | all pairs, all triples |
| $\mathbb{R}^n$ | "R n" | all lists of $n$ reals |
| $x_1$ to $x_n$ | "x one" to "x n" | unknowns; features |
| $a_1$ to $a_n$, $d$ | "a one", "d" | coefficients, right side |
| $w_1$ to $w_n$, $b$ | "w one", "b" | weights, bias |
| $\hat{y}_1$ | "y hat one" | output of neuron 1 |
| $W_1$, $b_1$ | "W one", "b one" | weight, bias of neuron 1 |
| $s$ | "s" | weighted sum, bias included |

## What to remember

- **Linear** means every term with an unknown is at power 1, terms only added or subtracted. Fixed numbers and the right side can be anything. A product like $xy$ has power 2.
- One linear equation with coefficients not all zero draws a line in $\mathbb{R}^2$, a plane in $\mathbb{R}^3$, a hyperplane in $\mathbb{R}^n$. The shape is flat and has one dimension fewer than the space.
- A plane seen edge on looks like a line, but it is still a plane.
- A linear classifier's boundary is $w_1x_1 + \dots + w_nx_n + b = 0$, and the sign of the left side gives the class.
- The neuron equation $\hat{y}_1 = W_1x + b_1$ is linear. A layer is a system of such equations. The activation function is what makes a network nonlinear.

## Test yourself

1. Where does $x + 2y + 4z = 8$ meet each axis? Sketch it.

2. The boundary is $x_1 + x_2 - 7 = 0$, with squares above zero. What is the class of $(3, 5)$? Of $(2, 2)$? What about $(3.5, 3.5)$?

3. Find the error: "A plane in three dimensions is a straight line, because seen from the side it looks like a line."

4. Write a linear equation in five unknowns that is satisfied by $(1, 1, 1, 1, 1)$. What shape does it draw, in what space, with how many dimensions?

5. A neuron has four inputs $x_1, \dots, x_4$. Write its equation, then put it into the form $a_1x_1 + \dots = d$. How many unknowns does it have, and what shape does it draw?

6. Simple [linear regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/) predicts $h(x) = \theta_0 + \theta_1 x$. Is $h = \theta_0 + \theta_1 x$ linear in $x$ and $h$? Write it as $ax + by = c$, with $h$ in the place of $y$.

> **Answers.**
>
> 1. Set the other two unknowns to zero each time. $y = z = 0$: $x = 8$. $x = z = 0$: $2y = 8$, so $y = 4$. $x = y = 0$: $4z = 8$, so $z = 2$. The triangle joins $(8, 0, 0)$, $(0, 4, 0)$, $(0, 0, 2)$.
> 2. $(3, 5)$: $3 + 5 - 7 = 1 > 0$, square. $(2, 2)$: $2 + 2 - 7 = -3 < 0$, triangle. $(3.5, 3.5)$: $3.5 + 3.5 - 7 = 0$, exactly on the boundary; a rule for ties is needed.
> 3. It only *looks* like a line when seen edge on, the way a razor blade does. It is still a flat surface, a plane.
> 4. One answer: $x_1 + x_2 + x_3 + x_4 + x_5 = 5$. It is a hyperplane in $\mathbb{R}^5$, with $5 - 1 = 4$ dimensions.
> 5. The equation is
>
>    $$
>    \begin{aligned}
>    \hat{y} = {} & w_1x_1 + w_2x_2 \\
>      & + w_3x_3 + w_4x_4 + b
>    \end{aligned}
>    $$
>
>    Rearranged:
>
>    $$
>    \begin{aligned}
>    & w_1x_1 + w_2x_2 + w_3x_3 \\
>    & \quad + w_4x_4 - \hat{y} = -b
>    \end{aligned}
>    $$
>
>    Five unknowns ($x_1$ through $x_4$ and $\hat{y}$), so it is a hyperplane in $\mathbb{R}^5$.
> 6. Yes. Both $x$ and $h$ are at power 1 and are only added. The parameters $\theta_0$ and $\theta_1$ are fixed numbers once the model is trained. Rearranging: $-\theta_1 x + h = \theta_0$, so $a = -\theta_1$, $b = 1$, $c = \theta_0$. This is a straight line.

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
