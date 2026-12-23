---
title: "Systems of linear equations: none, one or infinitely many solutions"
date: 2026-10-25
description: "Several linear equations in the same unknowns, solved together: when there is one solution, none, or infinitely many, and how elimination tells the cases apart."
---

When you fit a linear regression model using the [closed form solution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/), you set the slope of the cost to zero in each weight and solve the resulting equations together. Each equation is linear in the weights, and there is one equation per parameter. The question that sits behind the whole calculation is: given several linear conditions on the same unknowns, all required to hold at once, which values work, if any?

There are only three possible outcomes: exactly one solution, no solution, or infinitely many solutions. Nothing else can happen, for any number of unknowns, for any number of equations. This post works through all three, starting with two unknowns where the cases can be drawn, then three unknowns where planes take the place of lines, and finally the signs that tell the cases apart when there is nothing left to draw.

## From a problem to equations

A furniture company makes three kits: a basic chair, a table, and a cabinet. Each kit uses a known amount of four resources: wood, labour, machine time, and shipping capacity. Machine time is limited because a machine cannot run without stopping. The company has a fixed stock of each resource and wants to use it up exactly. The question: how many kits of each kind should it make?

Before reading on, look at the table below and try to write the equations yourself.

```figure
kits
Resources used per kit and the stock available.
```

**Step 1: name the unknowns.** Call the number of chair kits $x_1$, the number of table kits $x_2$, and the number of cabinet kits $x_3$. These are said "x one", "x two", "x three". The small number is a label, like an array index: $x_1$ is `x[0]` in code.

**Step 2: write one equation per row.** Take the wood row. One chair kit uses 1 unit of wood, so $x_1$ chair kits use $1 \cdot x_1$ units. Table kits use $2x_2$ units. Cabinet kits use $1 \cdot x_3$ units. The total wood used must equal the stock, which is 9.

```figure
model
Naming the unknowns and building the wood equation from the table.
```

The same reasoning for all four resources gives four equations. Each unknown lines up in its own column:

$$
\begin{alignedat}{4}
x_1 &{}+{}& 2x_2 &{}+{}& x_3 &{}={}& 9 \\
2x_1 &{}+{}& x_2 &{}+{}& x_3 &{}={}& 8 \\
x_1 &{}+{}& x_2 &{}+{}& 2x_3 &{}={}& 7 \\
3x_1 &{}+{}& x_2 &{}+{}& 2x_3 &{}={}& 11
\end{alignedat}
$$

Each equation is [linear](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/): every unknown appears at power 1, multiplied by a fixed number, and the terms are added. A **system of linear equations** is a set of linear equations in the same unknowns, all required to hold at the same time. A **solution** is one value for each unknown that makes every equation true at once. If even one equation fails, the values are not a solution.

This step of turning a situation into equations is called **mathematical modelling**. If the stock were allowed to be left over rather than used up exactly, the question changes: which mix earns the most? That is an optimization problem, which comes later in the course.

The answer to this system comes later in the post. First, the method, with two unknowns, where it can be drawn.

## Two lines crossing once

With two unknowns $x$ and $y$, a linear equation (with coefficients not both zero) draws a [line](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/): all the points $(x, y)$ that make it true. A point that lies on both lines makes both equations true. So the crossing point of two lines is the solution of the pair.

Take the pair $x - 2y = 4$ and $x + 2y = 2$. Before reading the next paragraph, try it yourself: where do they cross?

**Add the two equations.** The $-2y$ from the first and the $+2y$ from the second cancel, leaving $2x = 6$, so $x = 3$.

**Put $x = 3$ back** into the second equation: $3 + 2y = 2$, so $y = -\tfrac{1}{2}$.

The solution is $(3, -\tfrac{1}{2})$. Check it in the first equation: $3 - 2(-\tfrac{1}{2}) = 3 + 1 = 4$. It holds. The figure shows what each step does to the picture: every new line passes through the same crossing point.

```figure
elim
Elimination on two lines, in three panels. Adding the equations gives x equals 3, a vertical line through the crossing point. Putting that back gives y equals minus one half, a horizontal line through the same point.
```

This technique is called **elimination**: removing an unknown by adding or subtracting equations, or multiples of them. In a later post, the same idea is packaged as a fixed procedure with [three row operations on a matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/).

**Why the solution survives.** We kept the second equation and replaced the first with the sum. The new pair is true at exactly the same points as the old pair, because the swapped-out equation comes back by subtracting. The new equation on its own is true along a whole line, not only at the crossing point. But the two together still pin down the same single point. One condition when using multiples: the equation being replaced must not be multiplied by zero.

One question before moving on: why may two equations be added at all?

> **Answers.** At the solution, the left side equals the right side in each equation. Equal amounts added to equal amounts stay equal. So the sum holds at the solution too.

## Parallel lines, and one line twice

Keep $x + 2y = 4$ as the first equation and try three different second equations. Before looking at the figure, try elimination on each pair yourself.

**Second equation: $x - 2y = 0$.** Subtract the first from the second: $-4y = -4$, so $y = 1$, then $x = 2$. The lines cross at $(2, 1)$. One solution.

**Second equation: $x + 2y = 6$.** Subtract the first from the second: $0 = 2$. Both unknowns cancelled, and what remains is false for every $x$ and $y$. No point lies on both lines. The left side is the same in both equations, but it cannot equal 4 and 6 at once. The lines are parallel. No solution. The symbol $\nexists$, said "there does not exist", is used to write that no solution exists. It is a crossed-out $\exists$, the backwards E for "there exists".

**Second equation: $2x + 4y = 8$.** Subtract twice the first from the second: $0 = 0$. This is true for every $x$ and $y$, so the second equation adds no condition. It is the first equation times 2. The two equations describe the same line, and every point on it is a solution. Infinitely many solutions.

```figure
three
Three pairs sharing the first line, with elimination beside each plot. One point, no point, and the whole line.
```

In the last two cases, both unknowns cancel. What is left on the right side decides: a nonzero number means no solution, zero means infinitely many.

Infinitely many does not mean "any values work". The solutions are the points of that one line. Choose $x$ freely, and then $y = (4 - x)/2$ is fixed. For instance, $(-2, 3)$, $(0, 2)$, $(2, 1)$, and $(4, 0)$ all solve both equations. But $(2, 3)$ is off the line: $x + 2y = 2 + 6 = 8$, not 4. It solves neither equation.

```figure
oneline
Four points on the line, each solving both equations, and one point off it that solves neither.
```

**Telling the cases by looking**, for a pair in two unknowns where each equation draws a line:

- If the left sides are not multiples of each other, the lines cross at exactly one point.
- If one left side is a multiple of the other and the right side has the same multiple, it is one line.
- If one left side is a multiple of the other but the right side does not have the same multiple, the lines are parallel.

The demo below shows this in action. The white line is $x + 2y = 4$. The orange dashed line is $x + by = c$. Use the sliders to change $b$ and $c$. Under the plot, you can see what subtracting the first equation from the second leaves, and which case applies. The strip under each slider shows the case at every stop of that slider, with the other slider held where it is: blue for one point, dashed grey for no point, thick white for the same line.

Start with $b = -2$ and $c = 4$: the lines cross at $(4, 0)$. With $c = 4$, try changing $b$ until the single crossing point disappears. At $b = 2$ the two lines become one. Then move $c$ away from 4: the lines become parallel, with no common point. Whenever $b$ is not 2, there is one crossing point for every value of $c$, though sometimes it falls off the edge of the plot.

```js canvas title="Move the second line" size=340x460 hide-code
// Two lines. The first, x + 2y = 4, stays where it is. The second,
// x + b*y = c, moves: the two sliders set b and c. Below the plot the
// demo writes what elimination leaves (second equation minus first)
// and which of the three cases that means.
var B_MIN = -3, B_MAX = 3, B_STEP = 0.5;
var C_MIN = 0, C_MAX = 8, C_STEP = 1;
var START_B = -2, START_C = 4;
var b = START_B, c = START_C;

// Colours chosen for the dark canvas. The fixed line is white and solid,
// the moving line orange and dashed, so they differ in two ways.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', MOVE = '#f2a65a', ONE = '#7895d8', OFF = '#4a4e5c';

// The plot: x from -2 to 8 and y from -2.4 to 3.4, one unit = 30.8 px.
var PL = 16, PR = 324, PT = 58, PB = 237, S = 30.8;
function X(x) { return PL + (x + 2) * S; }
function Y(y) { return PT + (3.4 - y) * S; }

// The sliders: a track, and under it a strip that shows the case.
var TL = 60, TR = 316;
var BT = 334, CT = 410;            // track heights for b and c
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
// "x + 2y = 4", "x − 2y = 4" or "x = 4" for x + b*y = c.
function lineText(b, c) {
  if (b === 0) return 'x = ' + fmt(c);
  var sign = b < 0 ? ' − ' : ' + ';
  var k = Math.abs(b) === 1 ? '' : fmt(Math.abs(b));
  return 'x' + sign + k + 'y = ' + fmt(c);
}
// The case for a pair (b, c): the second equation minus the first
// leaves (b - 2)y = c - 4.
function caseOf(b, c) {
  if (b !== 2) return 'one';
  return c === 4 ? 'same' : 'none';
}

// Draw the line x + b*y = c across the plot, clipped to its frame.
function drawLine(bb, cc, colour, dash, width) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(PL, PT, PR - PL, PB - PT);
  ctx.clip();
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.setLineDash(dash);
  ctx.beginPath();
  if (bb === 0) {
    ctx.moveTo(X(cc), PT); ctx.lineTo(X(cc), PB);
  } else {
    ctx.moveTo(X(-2), Y((cc + 2) / bb)); ctx.lineTo(X(8), Y((cc - 8) / bb));
  }
  ctx.stroke();
  ctx.restore();
}

// One strip under a slider: the case at every stop of that slider.
function strip(y, min, max, step, caseAt) {
  var n = stops(min, max, step), i;
  for (i = 0; i <= n; i++) {
    var v = min + i * step, k = caseAt(v), x = toX(v, min, max);
    var half = (TR - TL) / n / 2;
    ctx.setLineDash(k === 'none' ? [3, 3] : []);
    ctx.strokeStyle = k === 'one' ? ONE : k === 'none' ? DIM : TEXT;
    ctx.lineWidth = k === 'same' ? 8 : 4;
    ctx.beginPath();
    ctx.moveTo(Math.max(TL, x - half), y); ctx.lineTo(Math.min(TR, x + half), y);
    ctx.stroke();
  }
  ctx.setLineDash([]);
}
// The words under a strip: what it shows apart from the usual case.
function stripWords(y, words) {
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText(words, TL, y);
}

function slider(name, value, y, min, max) {
  ctx.font = '14px monospace';
  ctx.fillStyle = MOVE;
  ctx.textAlign = 'left';
  ctx.fillText(name + ' = ' + fmt(value), 16, y - 14);
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, y); ctx.lineTo(TR, y); ctx.stroke();
  ctx.fillStyle = MOVE;
  ctx.beginPath(); ctx.arc(toX(value, min, max), y, 9, 0, Math.PI * 2); ctx.fill();
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.setLineDash([]);

  // The two equations, each in the colour and style of its line.
  ctx.font = '15px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText('x + 2y = 4', 16, 22);
  ctx.fillStyle = MOVE;
  ctx.fillText(lineText(b, c), 16, 44);

  // The plot: frame, axes through 0, then the two lines.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 1;
  ctx.strokeRect(PL + 0.5, PT + 0.5, PR - PL - 1, PB - PT - 1);
  ctx.beginPath();
  ctx.moveTo(PL, Y(0)); ctx.lineTo(PR, Y(0));
  ctx.moveTo(X(0), PT); ctx.lineTo(X(0), PB);
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('x', PR - 14, Y(0) - 6);
  ctx.fillText('y', X(0) - 14, PB - 8);
  drawLine(2, 4, TEXT, [], 2);           // the fixed line x + 2y = 4
  drawLine(b, c, MOVE, [7, 5], 2);

  // What elimination leaves, and the case.
  var k = caseOf(b, c), d = b - 2, left;
  if (d === 0) left = '0';
  else left = (d === 1 ? '' : d === -1 ? '−' : fmt(d)) + 'y';
  ctx.font = '14px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = DIM;
  ctx.fillText('second − first: ' + left + ' = ' + fmt(c - 4), 16, 262);
  ctx.fillStyle = TEXT;
  if (k === 'one') {
    var yy = (c - 4) / d, xx = 4 - 2 * yy;
    var seen = xx >= -2 && xx <= 8 && yy >= -2.4 && yy <= 3.4;
    ctx.fillText('one point: (' + fmt(xx) + ', ' + fmt(yy) + ')' + (seen ? '' : ', off the plot'), 16, 284);
    if (seen) {
      ctx.strokeStyle = TEXT;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(X(xx), Y(yy), 6, 0, Math.PI * 2); ctx.stroke();
    }
  } else if (k === 'none') {
    ctx.fillText('0 = ' + fmt(c - 4) + ' is false: parallel, no point', 16, 284);
  } else {
    ctx.fillText('0 = 0 is true: one line, every point', 16, 284);
  }

  // The sliders, each with its strip of cases.
  slider('b', b, BT, B_MIN, B_MAX);
  strip(BT + 16, B_MIN, B_MAX, B_STEP, function (v) { return caseOf(v, c); });
  stripWords(BT + 34, c === 4 ? 'white: same line, at b = 2' : 'grey: no point, at b = 2');
  slider('c', c, CT, C_MIN, C_MAX);
  strip(CT + 16, C_MIN, C_MAX, C_STEP, function (v) { return caseOf(b, v); });
  stripWords(CT + 34, b === 2 ? 'white at c = 4: same line' : 'blue: one point for every c');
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
  if (Math.abs(pos.y - BT) < 26) return 'b';
  if (Math.abs(pos.y - CT) < 26) return 'c';
  return null;
}
function setFrom(which, pos) {
  if (which === 'b') b = fromX(pos.x, B_MIN, B_MAX, B_STEP);
  else c = fromX(pos.x, C_MIN, C_MAX, C_STEP);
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

## Three unknowns: planes

A linear equation in three unknowns (with coefficients not all zero) draws a flat [plane](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/) in space: all the points $(x_1, x_2, x_3)$ that make it true. The word "linear" names the form of the equation, not a straight line: two unknowns give a line, three unknowns give a plane.

```figure
plane
The plane x1 plus x2 plus x3 equals 3, shown as a triangle through the axis points. The point (1, 1, 1) lies on it.
```

The equation $x_1 + x_2 + x_3 = 3$ passes through $(3, 0, 0)$, $(0, 3, 0)$, and $(0, 0, 3)$ on the axes. The point $(1, 1, 1)$ is on it: $1 + 1 + 1 = 3$. The triangle in the figure is the part with no negative unknown; the plane goes on past it.

Two planes that are not parallel meet along a straight line. Every point of that line solves both equations.

```figure
book
Two planes meeting along a line, like two pages of an open book sharing a spine.
```

This means two equations in three unknowns (each drawing a plane) have either no solution (the planes are parallel and separate), or infinitely many (a line of common points, or a whole plane if both equations describe the same plane). There is never exactly one solution from two equations in three unknowns.

## Does every system have a solution?

No. For any number of unknowns, the only possibilities are one solution, no solution, or infinitely many.

**Why never exactly two.** If two different points both satisfy a linear equation, the whole straight line through them lies on the line, plane, or [hyperplane](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/) that the equation defines. This is true for every equation in the system. So if two solutions exist, the entire straight line through them consists of solutions, which is infinitely many.

Now consider three planes. Two planes are parallel (or are the same plane) when the left side of one is a multiple of the other's.

Can three planes have no common point even when no two of them are parallel? Try to decide before reading on, with this system:

$$
\begin{alignedat}{4}
x_1 &{}+{}& x_2 &{}+{}& x_3 &{}={}& 3 \\
x_1 &{}-{}& x_2 &{}+{}& 2x_3 &{}={}& 2 \\
2x_1 & & &{}+{}& 3x_3 &{}={}& 1
\end{alignedat}
$$

The left-side coefficients are $(1, 1, 1)$, $(1, -1, 2)$, and $(2, 0, 3)$. None is a multiple of another, so no two planes are parallel.

Add equation 1 and equation 2. The purpose is to see what the first two equations force on $x_1$ and $x_3$ together: the $x_2$ terms cancel, giving $2x_1 + 3x_3 = 5$. Now look at equation 3: $2x_1 + 3x_3 = 1$. The same expression cannot equal both 5 and 1 (like a price that cannot be five lakh rupees and one lakh rupees at once; 1 lakh is 100,000). Subtracting: $0 = 4$. No solution.

```figure
third
Two fixed equations whose sum is 2x1 plus 3x3 equals 5, paired with three different third equations. One gives a single point, one gives no point, and one gives a whole line.
```

In the figure, the same first two equations are paired with three different third equations. With $x_2 + x_3 = 2$, there is one point, $(1, 1, 1)$, worked below. With $2x_1 + 3x_3 = 1$, elimination gives $0 = 4$, no solution. With $2x_1 + 3x_3 = 5$, elimination gives $0 = 0$, and a whole line of solutions remains.

Three equations in three unknowns each time, three different outcomes. The number of equations alone does not decide the case. What elimination leaves decides.

```figure
tent
The tent: three planes with no two parallel, each pair meeting along a line, the three lines parallel and never meeting. No point lies on all three planes.
```

The middle system (the one with no solution) arranges the three planes like a tent: a ridge and two bottom edges. Each pair of planes meets along a line, so no two are parallel, yet the three lines of intersection are parallel, and they never meet. The planes extend beyond the drawn part.

Why are the three lines parallel? All three run along the direction $(3, -1, -2)$. Moving from any point by that amount adds $3 - 1 - 2 = 0$ to the first left side, $3 + 1 - 4 = 0$ to the second, and $6 + 0 - 6 = 0$ to the third. Nothing changes, so a point on a plane stays on it. Every plane contains this direction. The underlying cause: the third left side is the sum of the first two.

```figure
edge
Three planes seen edge on, each appearing as a line. Three through one point: a shared line seen end on. A triangle: the tent, no answer. Two parallel cut by a third: also no answer.
```

When three planes share no common point, only two arrangements are possible: at least two of them are parallel and separate, or no two are parallel but their pairwise intersections are three parallel lines. In the figure these are the third panel and the second.

## One solution in three dimensions

Change the third equation to $x_2 + x_3 = 2$ and keep the first two from before:

$$
\begin{alignedat}{4}
x_1 &{}+{}& x_2 &{}+{}& x_3 &{}={}& 3 \\
x_1 &{}-{}& x_2 &{}+{}& 2x_3 &{}={}& 2 \\
& & x_2 &{}+{}& x_3 &{}={}& 2
\end{alignedat}
$$

**Step 1.** Subtract equation 2 from equation 1 to cancel $x_1$. The reason for targeting $x_1$ is that equation 3 has no $x_1$ term, so after this step there will be two equations in $x_2$ and $x_3$ only. The result is $2x_2 - x_3 = 1$.

**Step 2.** Add equation 3 to that result. The $x_3$ terms cancel, giving $3x_2 = 3$, so $x_2 = 1$.

**Step 3.** Put $x_2 = 1$ into equation 3: $1 + x_3 = 2$, so $x_3 = 1$.

**Step 4.** Put both values into equation 1: $x_1 + 1 + 1 = 3$, so $x_1 = 1$.

```figure
uniq
The four elimination steps, one per panel, from the original system to x1 equals 1, x2 equals 1, x3 equals 1.
```

The solution is $(1, 1, 1)$. Check: $1 + 1 + 1 = 3$; $1 - 1 + 2 = 2$; $1 + 1 = 2$. All three hold.

A different order of elimination gives the same answer. For instance, equation 1 minus equation 3 gives $x_1 = 1$ at once.

One question on step 3: $x_2 = 1$ went into the original equation 3, not into the new equation from step 1. Why is that allowed?

> **Answers.** The solution makes every equation true: the originals and anything derived from them. Any equation that still contains $x_3$ will give the same value. Using the new one: $2(1) - x_3 = 1$, so $x_3 = 1$ too.

```figure
corner
Three planes like two walls and a floor, meeting in pairs along three lines that run into one corner at (1, 1, 1).
```

Each pair of equations alone has a whole line of solutions. The single corner point is the only point that lies on all three. The figure is a sketch: the real planes lean, but they meet in the same way.

## Back to the furniture kits

Return to the furniture system and use three of the four equations: wood, labour, and machine time.

**Step 1.** Subtract 2 times the wood equation from the labour equation to cancel $x_1$: $-3x_2 - x_3 = -10$.

**Step 2.** Subtract the wood equation from the machine time equation to cancel $x_1$: $-x_2 + x_3 = -2$.

```figure
solve
Two elimination steps done. The third step is left for the reader: add the two new equations and find x2, x3, x1.
```

Try the last step yourself: add the two new equations, then find $x_2$, $x_3$, and $x_1$.

> **Answers.** Adding: $-4x_2 = -12$, so $x_2 = 3$. Into the second new equation: $-3 + x_3 = -2$, so $x_3 = 1$. Into the wood equation: $x_1 + 6 + 1 = 9$, so $x_1 = 2$. That is 2 chair kits, 3 table kits, and 1 cabinet kit.

The shipping equation was not used yet, so it must be checked separately: $3(2) + 1(3) + 2(1) = 6 + 3 + 2 = 11$. It fits.

```figure
check
The answer (2, 3, 1) tested in all four equations. Each row adds up correctly.
```

Four equations and three unknowns usually means no solution. Here, three of the four equations already fix the answer. The fourth holds only if its numbers are consistent with the other three. The shipping stock was chosen to fit: any value other than 11 would give no solution.

The same check in code, looping over the rows:

```js
// A system is an array of rows: the coefficients, then the right side.
const furniture = [
  [1, 2, 1, 9],   // wood
  [2, 1, 1, 8],   // labour
  [1, 1, 2, 7],   // machine time
  [3, 1, 2, 11],  // shipping
];

// x solves the system only if every row adds up to its right side.
function solves(system, x) {
  return system.every(row => {
    const left = x.reduce((sum, xi, i) => sum + row[i] * xi, 0);
    return left === row[x.length];
  });
}

solves(furniture, [2, 3, 1]); // true
solves(furniture, [3, 2, 1]); // false: the wood row gives 8, not 9
```

The `===` comparison is fine here because all the numbers are whole. With decimals, rounding errors creep in, and you would compare within a small tolerance instead.

When the data is measured rather than designed, more equations than unknowns almost never all agree, and there is no exact solution. Linear regression finds the values that come closest, minimizing the total squared error. The [full derivation](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/11-the-closed-form-derived-in-full/) shows how that works.

## The three cases again

Name the case for each pair before working it out.

- **A:** $2x_1 - 4x_2 = 1$, $4x_1 + 4x_2 = 5$
- **B:** $4x_1 + 4x_2 = 5$, $4x_1 + 4x_2 = 5$
- **C:** $4x_1 + 4x_2 = 5$, $x_1 + x_2 = 10$

**A.** Add the two equations. The $x_2$ terms cancel: $6x_1 = 6$, so $x_1 = 1$. Put that into the first: $2 - 4x_2 = 1$, so $x_2 = \tfrac{1}{4}$. One solution: $(1, \tfrac{1}{4})$. Check in the second: $4 + 1 = 5$.

**B.** The same equation twice. One line. Every point of it is a solution. Infinitely many.

**C.** Divide the first by 4: $x_1 + x_2 = \tfrac{5}{4}$. The second says $x_1 + x_2 = 10$. One sum, two values. Parallel, no solution.

The first figure draws the three pairs, and the second sets out the working for A and C.

```figure
again
The three pairs drawn on axes x1 and x2. In A the lines cross, in B they overlap, in C, drawn at a smaller scale, they are parallel. The dashed line is 4x1 plus 4x2 equals 5 in all three panels.
```

```figure
againsteps
The working for A and C, one step per row.
```

## Where pictures stop

One linear equation in fifty unknowns:

$$
\begin{aligned}
a_1 x_1 + a_2 x_2
  + \dots \\
  + a_{50} x_{50}
  &= b_1
\end{aligned}
$$

Here $a_1$ through $a_{50}$ and $b_1$ are fixed numbers, with the $a$'s not all zero. This equation draws a [hyperplane](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/02-linear-equations-lines-planes-hyperplanes/): the flat shape of one linear equation in four or more unknowns, living in a space of fifty dimensions. Nothing past three dimensions can be drawn.

Elimination does not need a picture. The same steps work for any number of unknowns. Here are the signs to watch for:

- $0 = c$ where $c$ is not zero: **no solution**. A contradiction, so no values can satisfy the system.
- $0 = 0$: one equation added nothing new; it can be made from the others. This alone does not settle the case. Another equation may still produce $0 = c$, or every unknown may still be fixed.
- When elimination has gone as far as it can and no $0 = c$ has appeared: if every unknown is determined, there is **one solution**. If some unknown is free (it can take any value, with the others following), there are **infinitely many**.

The figure shows the first sign appearing in a system with four unknowns, where no picture is possible.

```figure
four
A system in four unknowns. Adding the first two equations gives 2x1 plus 2x3 equals 4. The third equation says the same expression equals 9. Subtracting gives 0 equals 5: no solution.
```

By hand, elimination involves a choice at every step: which equations to combine, and what to target. When the system is [written as a matrix](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/05-matrices-and-row-operations/), those choices become a fixed procedure with three row operations, so the work can be done mechanically.

The [rank](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-01/07-rank-and-how-many-solutions/) of a matrix counts how many equations carry genuinely new information and tells the three cases apart without any picture at all.

## Symbols

| Symbol | Said | Meaning |
| --- | --- | --- |
| $x$, $y$ | "x", "y" | the two unknowns |
| $x_1, x_2, x_3$ | "x one" etc. | unknowns by index |
| $\exists$ | "there exists" | at least one exists |
| $\nexists$ | "there does not exist" | none exists |
| $a_1 \dots a_{50}$, $b_1$ | "a one", "b one" | fixed numbers in one equation |
| $b$, $c$ | "b", "c" | in the demo: coefficient of $y$, right side |

## What to remember

- A **system** is linear equations that must all hold together. A **solution** makes every one true.
- Two unknowns: lines. Three unknowns: planes. Solutions are the points on all of them.
- **One** solution: a single common point. **None**: parallel lines, parallel planes, or three planes meeting in pairs along parallel lines. **Infinitely many**: a whole line or plane of common points.
- Elimination: $0 = c$ with $c$ nonzero means none. $0 = 0$ means that equation added nothing new. Every unknown fixed with no contradiction means one.
- Infinitely many still means points of a line or plane, not any values at all.
- The number of equations alone does not decide: three equations in three unknowns can produce any of the three cases.
- Past three unknowns there is no drawing. Elimination with matrices carries on.

## Test yourself

1. Which case, without drawing, and how do you know? (a) $x + y = 3$ and $2x + 2y = 6$. (b) $x - y = 1$ and $x + y = 5$. (c) $3x + 6y = 2$ and $x + 2y = 1$.

2. A workshop makes $x_1$ chairs and $x_2$ tables. A chair uses 1 unit of wood and 2 hours of labour. A table uses 2 units of wood and 1 hour of labour. There are 7 units of wood and 8 hours of labour, to be used exactly. Write the system, solve it, and state the answer in words.

3. Sketch three planes sharing exactly one line. Then sketch three planes with no common point where no two are parallel.

4. Find the error: "Elimination on a pair of equations left $0 = 0$. Every unknown cancelled, so there is no solution."

5. Build three equations in three unknowns that have no solution, with no two planes parallel.

6. A linear model has three weights and no bias. The [closed form](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/) sets the slope of the cost in each weight to zero, and each condition is linear in the weights. How many equations, how many unknowns?

> **Answers.**
>
> 1. (a) Infinitely many. The second equation is 2 times the first, so it is one line. (b) One solution. Add the equations: $2x = 6$, $x = 3$, $y = 2$. (c) None. Divide the first by 3: $x + 2y = \tfrac{2}{3}$. The second says $x + 2y = 1$. Same left side, different right side, so the lines are parallel.
> 2. $x_1 + 2x_2 = 7$ and $2x_1 + x_2 = 8$. Twice the first minus the second: $3x_2 = 6$, $x_2 = 2$, $x_1 = 3$. Three chairs and two tables. Check: $3 + 4 = 7$, $6 + 2 = 8$.
> 3. Three pages of a book on one spine: a shared line. For the tent: three planes, each pair meeting along a line, the three lines parallel and never meeting.
> 4. The conclusion is wrong. $0 = 0$ is always true. It means one equation of the pair repeats the other. The pair describes one line, and the system has infinitely many solutions. Only $0 = c$ with $c$ not zero means no solution.
> 5. One answer: $x_1 + x_2 + x_3 = 1$, $x_1 - x_2 = 0$, $2x_1 + x_3 = 5$. The first two add to $2x_1 + x_3 = 1$, which contradicts the third (which says 5). No left side is a multiple of another.
> 6. Three equations, one per weight. Three unknowns, the weights. Equal counts alone do not promise one solution.

## Figures

```html figure=kits
<svg viewBox="0 0 300 120" role="img" aria-label="A table of what each furniture kit uses and what is in stock. Wood: chair 1, table 2, cabinet 1, stock 9. Labour: 2, 1, 1, stock 8. Machine time: 1, 1, 2, stock 7. Shipping: 3, 1, 2, stock 11. The stock column is highlighted.">
  <style>.kits-have { fill: var(--surface); stroke: var(--accent); }</style>
  <rect class="kits-have" x="250" y="6" width="46" height="108" rx="4" pointer-events="none"/>
  <text class="fig-note" x="8" y="20">per kit:</text>
  <text class="fig-note" x="128" y="20" text-anchor="middle">chair</text>
  <text class="fig-note" x="176" y="20" text-anchor="middle">table</text>
  <text class="fig-note" x="226" y="20" text-anchor="middle">cabinet</text>
  <text class="fig-text" x="274" y="20" text-anchor="middle">stock</text>
  <path class="fig-line" d="M8 28 H244"/>
  <g data-item><text class="fig-note" x="8" y="46">wood</text><text class="fig-note" x="128" y="46" text-anchor="middle">1</text><text class="fig-note" x="176" y="46" text-anchor="middle">2</text><text class="fig-note" x="226" y="46" text-anchor="middle">1</text><text class="fig-text" x="274" y="46" text-anchor="middle">9</text></g>
  <g data-item><text class="fig-note" x="8" y="66">labour</text><text class="fig-note" x="128" y="66" text-anchor="middle">2</text><text class="fig-note" x="176" y="66" text-anchor="middle">1</text><text class="fig-note" x="226" y="66" text-anchor="middle">1</text><text class="fig-text" x="274" y="66" text-anchor="middle">8</text></g>
  <g data-item><text class="fig-note" x="8" y="86">machine time</text><text class="fig-note" x="128" y="86" text-anchor="middle">1</text><text class="fig-note" x="176" y="86" text-anchor="middle">1</text><text class="fig-note" x="226" y="86" text-anchor="middle">2</text><text class="fig-text" x="274" y="86" text-anchor="middle">7</text></g>
  <g data-item><text class="fig-note" x="8" y="106">shipping</text><text class="fig-note" x="128" y="106" text-anchor="middle">3</text><text class="fig-note" x="176" y="106" text-anchor="middle">1</text><text class="fig-note" x="226" y="106" text-anchor="middle">2</text><text class="fig-text" x="274" y="106" text-anchor="middle">11</text></g>
</svg>
```

```html figure=model
<svg viewBox="0 0 300 196" role="img" aria-label="Two steps. Step 1: the numbers of chair, table and cabinet kits made are named x1, x2 and x3. Step 2: the wood row 1, 2, 1 with stock 9 becomes the equation 1 times x1 plus 2 times x2 plus 1 times x3 equals 9.">
  <style>.model-new { fill: var(--surface); stroke: var(--accent); }</style>
  <defs><marker id="model-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">1  name unknowns</text>
  <text class="fig-note" x="128" y="36" text-anchor="middle">chair</text>
  <path class="fig-line" d="M128 41 V51" marker-end="url(#model-arrow)"/>
  <rect class="model-new" x="112" y="54" width="32" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="123" y="68" text-anchor="middle">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="176" y="36" text-anchor="middle">table</text>
  <path class="fig-line" d="M176 41 V51" marker-end="url(#model-arrow)"/>
  <rect class="model-new" x="160" y="54" width="32" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="171" y="68" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="226" y="36" text-anchor="middle">cabinet</text>
  <path class="fig-line" d="M226 41 V51" marker-end="url(#model-arrow)"/>
  <rect class="model-new" x="210" y="54" width="32" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="221" y="68" text-anchor="middle">x<tspan dy="3">3</tspan></text>
  <text class="fig-note" x="8" y="36">kits made:</text>
  <path class="fig-line" d="M8 88 H292"/>
  <text class="fig-text" x="8" y="106">2  make equation</text>
  <text class="fig-note" x="8" y="128">wood</text>
  <text class="fig-note" x="128" y="128" text-anchor="middle">1</text>
  <text class="fig-note" x="176" y="128" text-anchor="middle">2</text>
  <text class="fig-note" x="226" y="128" text-anchor="middle">1</text>
  <text class="fig-note" x="274" y="128" text-anchor="middle">9</text>
  <path class="fig-line" d="M128 133 V143" marker-end="url(#model-arrow)"/>
  <path class="fig-line" d="M176 133 V143" marker-end="url(#model-arrow)"/>
  <path class="fig-line" d="M226 133 V143" marker-end="url(#model-arrow)"/>
  <path class="fig-line" d="M274 133 V143" marker-end="url(#model-arrow)"/>
  <rect class="model-new" x="100" y="146" width="192" height="24" rx="4" pointer-events="none"/>
  <text class="fig-text"><tspan x="128" y="162" text-anchor="middle">1·x<tspan dy="3">1</tspan></tspan><tspan x="152.0" y="162" text-anchor="middle">+</tspan><tspan x="176" y="162" text-anchor="middle">2·x<tspan dy="3">2</tspan></tspan><tspan x="201.0" y="162" text-anchor="middle">+</tspan><tspan x="226" y="162" text-anchor="middle">1·x<tspan dy="3">3</tspan></tspan><tspan x="252.0" y="162" text-anchor="middle">=</tspan><tspan x="274" y="162" text-anchor="middle">9</tspan></text>
  <text class="fig-note" x="8" y="188">wood used = wood in stock</text>
</svg>
```

```html figure=elim
<svg viewBox="0 0 300 335.2" role="img" aria-label="Three panels, each with a plot on the left and algebra on the right. Panel 1: the lines x minus 2y equals 4 and x plus 2y equals 2 cross at one point. Panel 2: adding the equations gives 2x equals 6, so x equals 3, drawn as a vertical line through the crossing point. Panel 3: putting x equals 3 into the second equation gives y equals minus one half, drawn as a horizontal line through the same point.">
  <style>.elim-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .elim-b { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-dasharray: 5 3; } .elim-new { fill: none; stroke: var(--accent); stroke-width: 1.5; } .elim-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .elim-box { fill: var(--surface); stroke: var(--accent); }</style>
  <path class="fig-line" d="M36 10 V88.4 H141"/>
  <path class="fig-line" d="M36 88.4 v3 M50 88.4 v3 M64 88.4 v3 M78 88.4 v3 M92 88.4 v3 M106 88.4 v3 M120 88.4 v3 M134 88.4 v3 M36 84.2 h-3 M36 70.2 h-3 M36 56.2 h-3 M36 42.2 h-3 M36 28.2 h-3 M36 14.2 h-3"/>
  <text class="fig-note" x="50" y="102.4" text-anchor="middle">0</text>
  <text class="fig-note" x="134" y="102.4" text-anchor="middle">6</text>
  <text class="fig-note" x="30" y="46.2" text-anchor="end">0</text>
  <text class="fig-note" x="30" y="18.2" text-anchor="end">2</text>
  <path class="elim-a" d="M36 77.2 L141 24.7"/>
  <path class="elim-b" d="M36 21.2 L141 73.7"/>
  <text class="fig-note" x="139" y="20" text-anchor="end">x − 2y = 4</text>
  <text class="fig-note" x="139" y="85.4" text-anchor="end">x + 2y = 2</text>
  <text class="fig-text" x="152" y="24">1  two equations</text>
  <text class="fig-text"><tspan x="170" y="46" text-anchor="end">x</tspan><tspan x="181.5" y="46" text-anchor="middle">−</tspan><tspan x="206" y="46" text-anchor="end">2y</tspan><tspan x="218" y="46" text-anchor="middle">=</tspan><tspan x="228" y="46">4</tspan><tspan x="170" y="62" text-anchor="end">x</tspan><tspan x="181.5" y="62" text-anchor="middle">+</tspan><tspan x="206" y="62" text-anchor="end">2y</tspan><tspan x="218" y="62" text-anchor="middle">=</tspan><tspan x="228" y="62">2</tspan></text>
  <text class="fig-note" x="152" y="84">one point on both?</text>
  <circle class="elim-pt" cx="92" cy="49.2" r="3.5"/>
  <path class="fig-line" d="M8 112.4 H292"/>
  <path class="fig-line" d="M36 122.4 V200.8 H141"/>
  <path class="fig-line" d="M36 200.8 v3 M50 200.8 v3 M64 200.8 v3 M78 200.8 v3 M92 200.8 v3 M106 200.8 v3 M120 200.8 v3 M134 200.8 v3 M36 196.6 h-3 M36 182.6 h-3 M36 168.6 h-3 M36 154.6 h-3 M36 140.6 h-3 M36 126.6 h-3"/>
  <text class="fig-note" x="50" y="214.8" text-anchor="middle">0</text>
  <text class="fig-note" x="134" y="214.8" text-anchor="middle">6</text>
  <text class="fig-note" x="30" y="158.6" text-anchor="end">0</text>
  <text class="fig-note" x="30" y="130.6" text-anchor="end">2</text>
  <path class="elim-a" d="M36 189.6 L141 137.1"/>
  <path class="elim-b" d="M36 133.6 L141 186.1"/>
  <path class="elim-new" d="M92 122.4 V200.8"/>
  <text class="fig-text" x="92" y="214.8" text-anchor="middle">3</text>
  <text class="fig-text" x="152" y="136.4">2  add them</text>
  <text class="fig-note" x="152" y="154.4">−2y and +2y cancel</text>
  <text class="fig-note" x="160" y="174.4">2x = 6</text>
  <rect class="elim-box" x="152" y="182.4" width="64" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="160" y="197.4">x = 3</text>
  <circle class="elim-pt" cx="92" cy="161.6" r="3.5"/>
  <path class="fig-line" d="M8 224.8 H292"/>
  <path class="fig-line" d="M36 234.8 V313.2 H141"/>
  <path class="fig-line" d="M36 313.2 v3 M50 313.2 v3 M64 313.2 v3 M78 313.2 v3 M92 313.2 v3 M106 313.2 v3 M120 313.2 v3 M134 313.2 v3 M36 309 h-3 M36 295 h-3 M36 281 h-3 M36 267 h-3 M36 253 h-3 M36 239 h-3"/>
  <text class="fig-note" x="50" y="327.2" text-anchor="middle">0</text>
  <text class="fig-note" x="134" y="327.2" text-anchor="middle">6</text>
  <text class="fig-note" x="30" y="271" text-anchor="end">0</text>
  <text class="fig-note" x="30" y="243" text-anchor="end">2</text>
  <path class="elim-a" d="M36 302 L141 249.5"/>
  <path class="elim-b" d="M36 246 L141 298.5"/>
  <path class="elim-new" d="M36 274 H141"/>
  <text class="fig-text" x="152" y="248.8">3  put x = 3 back</text>
  <text class="fig-note" x="152" y="266.8">into x + 2y = 2</text>
  <text class="fig-note" x="160" y="286.8">3 + 2y = 2</text>
  <rect class="elim-box" x="152" y="294.8" width="84" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="160" y="309.8">y = −1/2</text>
  <circle class="elim-pt" cx="92" cy="274" r="3.5"/>
</svg>
```

```html figure=three
<svg viewBox="0 0 300 350.4" role="img" aria-label="Three pairs of lines that share x plus 2y equals 4, with the same kind of elimination step on each. First pair, x plus 2y equals 4 and x minus 2y equals 0: the lines cross at one point, (2, 1), and subtracting leaves minus 4y equals minus 4. Second pair, x plus 2y equals 4 and x plus 2y equals 6: parallel lines, and subtracting leaves 0 equals 2. Third pair, x plus 2y equals 4 and 2x plus 4y equals 8: one line drawn twice, and subtracting twice the first leaves 0 equals 0.">
  <style>.three-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .three-b { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 6 4; } .three-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .three-box { fill: var(--surface); stroke: var(--accent); }</style>
  <path class="fig-line" d="M36 10 V96.8 H141"/>
  <path class="fig-line" d="M36 96.8 v3 M50 96.8 v3 M64 96.8 v3 M78 96.8 v3 M92 96.8 v3 M106 96.8 v3 M120 96.8 v3 M134 96.8 v3 M36 88.4 h-3 M36 74.4 h-3 M36 60.4 h-3 M36 46.4 h-3 M36 32.4 h-3 M36 18.4 h-3"/>
  <text class="fig-note" x="50" y="110.8" text-anchor="middle">0</text>
  <text class="fig-note" x="134" y="110.8" text-anchor="middle">6</text>
  <text class="fig-note" x="30" y="64.4" text-anchor="end">0</text>
  <text class="fig-note" x="30" y="36.4" text-anchor="end">2</text>
  <path class="three-a" d="M36 25.4 L141 77.9"/>
  <path class="three-b" d="M36 67.4 L141 14.9"/>
  <circle class="three-pt" cx="78" cy="46.4" r="3.5"/>
  <text class="fig-text" x="152" y="22">one point</text>
  <text class="fig-note"><tspan x="170" y="42" text-anchor="end">x</tspan><tspan x="181.5" y="42" text-anchor="middle">+</tspan><tspan x="206" y="42" text-anchor="end">2y</tspan><tspan x="218" y="42" text-anchor="middle">=</tspan><tspan x="228" y="42">4</tspan><tspan x="170" y="58" text-anchor="end">x</tspan><tspan x="181.5" y="58" text-anchor="middle">−</tspan><tspan x="206" y="58" text-anchor="end">2y</tspan><tspan x="218" y="58" text-anchor="middle">=</tspan><tspan x="228" y="58">0</tspan></text>
  <text class="fig-note" x="152" y="78">eq 2 − eq 1:</text>
  <rect class="three-box" x="152" y="84" width="68" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="160" y="99">−4y = −4</text>
  <path class="fig-line" d="M8 118.8 H292"/>
  <path class="fig-line" d="M36 126.8 V213.6 H141"/>
  <path class="fig-line" d="M36 213.6 v3 M50 213.6 v3 M64 213.6 v3 M78 213.6 v3 M92 213.6 v3 M106 213.6 v3 M120 213.6 v3 M134 213.6 v3 M36 205.2 h-3 M36 191.2 h-3 M36 177.2 h-3 M36 163.2 h-3 M36 149.2 h-3 M36 135.2 h-3"/>
  <text class="fig-note" x="50" y="227.6" text-anchor="middle">0</text>
  <text class="fig-note" x="134" y="227.6" text-anchor="middle">6</text>
  <text class="fig-note" x="30" y="181.2" text-anchor="end">0</text>
  <text class="fig-note" x="30" y="153.2" text-anchor="end">2</text>
  <path class="three-a" d="M36 142.2 L141 194.7"/>
  <path class="three-b" d="M36 128.2 L141 180.7"/>
  <text class="fig-text" x="152" y="138.8">no point</text>
  <text class="fig-note"><tspan x="170" y="158.8" text-anchor="end">x</tspan><tspan x="181.5" y="158.8" text-anchor="middle">+</tspan><tspan x="206" y="158.8" text-anchor="end">2y</tspan><tspan x="218" y="158.8" text-anchor="middle">=</tspan><tspan x="228" y="158.8">4</tspan><tspan x="170" y="174.8" text-anchor="end">x</tspan><tspan x="181.5" y="174.8" text-anchor="middle">+</tspan><tspan x="206" y="174.8" text-anchor="end">2y</tspan><tspan x="218" y="174.8" text-anchor="middle">=</tspan><tspan x="228" y="174.8">6</tspan></text>
  <text class="fig-note" x="152" y="194.8">eq 2 − eq 1:</text>
  <rect class="three-box" x="152" y="200.8" width="56" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="160" y="215.8">0 = 2</text>
  <text class="fig-note" x="214" y="215.8">impossible</text>
  <path class="fig-line" d="M8 235.6 H292"/>
  <path class="fig-line" d="M36 243.6 V330.4 H141"/>
  <path class="fig-line" d="M36 330.4 v3 M50 330.4 v3 M64 330.4 v3 M78 330.4 v3 M92 330.4 v3 M106 330.4 v3 M120 330.4 v3 M134 330.4 v3 M36 322 h-3 M36 308 h-3 M36 294 h-3 M36 280 h-3 M36 266 h-3 M36 252 h-3"/>
  <text class="fig-note" x="50" y="344.4" text-anchor="middle">0</text>
  <text class="fig-note" x="134" y="344.4" text-anchor="middle">6</text>
  <text class="fig-note" x="30" y="298" text-anchor="end">0</text>
  <text class="fig-note" x="30" y="270" text-anchor="end">2</text>
  <path class="three-a" d="M36 259 L141 311.5"/>
  <path class="three-b" d="M36 259 L141 311.5"/>
  <text class="fig-text" x="152" y="255.6">the whole line</text>
  <text class="fig-note"><tspan x="170" y="275.6" text-anchor="end">x</tspan><tspan x="181.5" y="275.6" text-anchor="middle">+</tspan><tspan x="206" y="275.6" text-anchor="end">2y</tspan><tspan x="218" y="275.6" text-anchor="middle">=</tspan><tspan x="228" y="275.6">4</tspan><tspan x="170" y="291.6" text-anchor="end">2x</tspan><tspan x="181.5" y="291.6" text-anchor="middle">+</tspan><tspan x="206" y="291.6" text-anchor="end">4y</tspan><tspan x="218" y="291.6" text-anchor="middle">=</tspan><tspan x="228" y="291.6">8</tspan></text>
  <text class="fig-note" x="152" y="311.6">eq 2 − 2 × eq 1:</text>
  <rect class="three-box" x="152" y="317.6" width="56" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="160" y="332.6">0 = 0</text>
  <text class="fig-note" x="214" y="332.6">always true</text>
</svg>
```

```html figure=oneline
<svg viewBox="0 0 300 167" role="img" aria-label="The line x plus 2y equals 4 with four of its points marked by rings: (4, 0), (2, 1), (0, 2) and (minus 2, 3). A cross marks the point (2, 3), which is off the line: there x plus 2y is 8, not 4.">
  <style>.oneline-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .oneline-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .oneline-off { fill: none; stroke: var(--muted); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M30 10 V145 H280"/>
  <path class="fig-line" d="M30 145 v3 M55 145 v3 M80 145 v3 M105 145 v3 M130 145 v3 M155 145 v3 M180 145 v3 M205 145 v3 M230 145 v3 M255 145 v3 M280 145 v3 M30 140 h-3 M30 115 h-3 M30 90 h-3 M30 65 h-3 M30 40 h-3 M30 15 h-3"/>
  <text class="fig-note" x="55" y="159" text-anchor="middle">−2</text>
  <text class="fig-note" x="105" y="159" text-anchor="middle">0</text>
  <text class="fig-note" x="155" y="159" text-anchor="middle">2</text>
  <text class="fig-note" x="205" y="159" text-anchor="middle">4</text>
  <text class="fig-note" x="255" y="159" text-anchor="middle">6</text>
  <text class="fig-note" x="24" y="119" text-anchor="end">0</text>
  <text class="fig-note" x="24" y="69" text-anchor="end">2</text>
  <text class="fig-note" x="24" y="19" text-anchor="end">4</text>
  <path class="oneline-a" d="M30 27.5 L265 145"/>
  <circle class="oneline-pt" cx="205" cy="115" r="3.5"/>
  <text class="fig-note" x="212" y="109">(4, 0)</text>
  <circle class="oneline-pt" cx="155" cy="90" r="3.5"/>
  <text class="fig-note" x="162" y="84">(2, 1)</text>
  <circle class="oneline-pt" cx="105" cy="65" r="3.5"/>
  <text class="fig-note" x="112" y="59">(0, 2)</text>
  <circle class="oneline-pt" cx="55" cy="40" r="3.5"/>
  <text class="fig-note" x="62" y="34">(−2, 3)</text>
  <path class="oneline-off" d="M151 36 L159 44 M151 44 L159 36"/>
  <text class="fig-note" x="163" y="44">(2, 3): 8, not 4</text>
  <text class="fig-text" x="280" y="25" text-anchor="end">x + 2y = 4</text>
</svg>
```

```html figure=plane
<svg viewBox="0 0 300 206" role="img" aria-label="Three axes x1, x2 and x3, and the plane x1 plus x2 plus x3 equals 3 drawn as a triangle through the points (3, 0, 0), (0, 3, 0) and (0, 0, 3). The point (1, 1, 1) lies on it.">
  <style>.plane-face { fill: var(--muted); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1.5; } .plane-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .plane-ax { fill: none; stroke: var(--muted); } .plane-lead { fill: none; stroke: var(--muted); }</style>
  <path class="plane-ax" d="M138 150 L78.9 191.6"/>
  <path class="plane-ax" d="M138 150 L258.1 173.9"/>
  <path class="plane-ax" d="M138 150 L138 27.1"/>
  <path class="plane-face" d="M90.1 183.7 L228.1 167.9 L138 55.4 z"/>
  <text class="fig-note" x="72" y="200" text-anchor="end">x<tspan dy="3">1</tspan></text>
  <text class="fig-note" x="258.1" y="166.9" text-anchor="middle">x<tspan dy="3">2</tspan></text>
  <text class="fig-note" x="135" y="21.1" text-anchor="middle">x<tspan dy="3">3</tspan></text>
  <circle class="plane-pt" cx="90.1" cy="183.7" r="3.5"/>
  <text class="fig-note" x="82.1" y="185.7" text-anchor="end">(3, 0, 0)</text>
  <circle class="plane-pt" cx="228.1" cy="167.9" r="3.5"/>
  <text class="fig-note" x="224.1" y="185.9" text-anchor="middle">(0, 3, 0)</text>
  <circle class="plane-pt" cx="138" cy="55.4" r="3.5"/>
  <text class="fig-note" x="146" y="57.4">(0, 0, 3)</text>
  <circle class="plane-pt" cx="152.1" cy="135.7" r="3.5"/>
  <path class="plane-lead" d="M156 132 L196 118"/>
  <text class="fig-text" x="200" y="122">(1, 1, 1)</text>
  <text class="fig-text" x="292" y="20" text-anchor="end">x<tspan dy="3">1</tspan><tspan dy="-3"> + </tspan>x<tspan dy="3">2</tspan><tspan dy="-3"> + </tspan>x<tspan dy="3">3</tspan><tspan dy="-3"> = 3</tspan></text>
</svg>
```

```html figure=book
<svg viewBox="0 0 300 196" role="img" aria-label="Two planes drawn as the two pages of an open book standing upright. They meet along one straight line, the spine, which is highlighted.">
  <style>.book-face { fill: var(--muted); fill-opacity: 0.1; stroke: var(--muted); } .book-line { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <path class="book-face" d="M150 118 L150 41.8 L198.7 53.7 L198.7 129.9 z"/>
  <path class="book-face" d="M150 118 L150 41.8 L101.3 106.1 L101.3 182.3 z"/>
  <path class="book-line" d="M150 118 L150 41.8"/>
  <text class="fig-note" x="204.7" y="71.8">plane 1</text>
  <text class="fig-note" x="95.3" y="71.8" text-anchor="end">plane 2</text>
  <text class="fig-text" x="150" y="33.8" text-anchor="middle">the shared line</text>
</svg>
```

```html figure=corner
<svg viewBox="0 0 300 204" role="img" aria-label="Three planes drawn like two walls and a floor. Each pair meets along a line, and the three lines run into one corner point, (1, 1, 1), the only point on all three planes.">
  <style>.corner-face { fill: var(--muted); fill-opacity: 0.1; stroke: var(--muted); } .corner-line { fill: none; stroke: var(--accent); stroke-width: 1.5; } .corner-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .corner-lead { fill: none; stroke: var(--muted); }</style>
  <path class="corner-face" d="M150 118 L150 41.8 L198.7 53.7 L198.7 129.9 z"/>
  <path class="corner-face" d="M150 118 L150 41.8 L101.3 106.1 L101.3 182.3 z"/>
  <path class="corner-face" d="M150 118 L198.7 129.9 L150 194.2 L101.3 182.3 z"/>
  <path class="corner-line" d="M150 118 L150 41.8"/>
  <path class="corner-line" d="M150 118 L198.7 129.9"/>
  <path class="corner-line" d="M150 118 L101.3 182.3"/>
  <text class="fig-note" x="204.7" y="71.8">plane 1</text>
  <text class="fig-note" x="95.3" y="71.8" text-anchor="end">plane 2</text>
  <text class="fig-note" x="194.7" y="196.2">plane 3</text>
  <circle class="corner-pt" cx="150" cy="118" r="3.5"/>
  <text class="fig-text" x="150" y="33.8" text-anchor="middle">one shared point</text>
  <text class="fig-text" x="90" y="122" text-anchor="end">(1, 1, 1)</text>
  <path class="corner-lead" d="M93 118 H145"/>
</svg>
```

```html figure=uniq
<svg viewBox="0 0 300 314" role="img" aria-label="Elimination on the system x1 plus x2 plus x3 equals 3, x1 minus x2 plus 2 x3 equals 2, x2 plus x3 equals 2. Step 1: equation 1 minus equation 2 gives 2 x2 minus x3 equals 1. Step 2: adding equation 3 gives 3 x2 equals 3, so x2 is 1. Step 3: equation 3 then gives x3 equals 1. Step 4: equation 1 then gives x1 equals 1.">
  <style>.uniq-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="18">the system</text>
  <text class="fig-note" x="8" y="38">eq 1</text>
  <text class="fig-note" x="8" y="54">eq 2</text>
  <text class="fig-note" x="8" y="70">eq 3</text>
  <text class="fig-text"><tspan x="90" y="38" text-anchor="end">x<tspan dy="3">1</tspan></tspan><tspan x="101" y="38" text-anchor="middle">+</tspan><tspan x="132" y="38" text-anchor="end">x<tspan dy="3">2</tspan></tspan><tspan x="143" y="38" text-anchor="middle">+</tspan><tspan x="174" y="38" text-anchor="end">x<tspan dy="3">3</tspan></tspan><tspan x="186" y="38" text-anchor="middle">=</tspan><tspan x="196" y="38">3</tspan><tspan x="90" y="54" text-anchor="end">x<tspan dy="3">1</tspan></tspan><tspan x="101" y="54" text-anchor="middle">−</tspan><tspan x="132" y="54" text-anchor="end">x<tspan dy="3">2</tspan></tspan><tspan x="143" y="54" text-anchor="middle">+</tspan><tspan x="174" y="54" text-anchor="end">2x<tspan dy="3">3</tspan></tspan><tspan x="186" y="54" text-anchor="middle">=</tspan><tspan x="196" y="54">2</tspan><tspan x="132" y="70" text-anchor="end">x<tspan dy="3">2</tspan></tspan><tspan x="143" y="70" text-anchor="middle">+</tspan><tspan x="174" y="70" text-anchor="end">x<tspan dy="3">3</tspan></tspan><tspan x="186" y="70" text-anchor="middle">=</tspan><tspan x="196" y="70">2</tspan></text>
  <path class="fig-line" d="M8 88 H292"/>
  <text class="fig-note" x="8" y="106">1  eq 1 − eq 2: x<tspan dy="3">1</tspan><tspan dy="-3"> cancels</tspan></text>
  <rect class="uniq-box" x="56" y="114" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text"><tspan x="132" y="129" text-anchor="end">2x<tspan dy="3">2</tspan></tspan><tspan x="143" y="129" text-anchor="middle">−</tspan><tspan x="174" y="129" text-anchor="end">x<tspan dy="3">3</tspan></tspan><tspan x="186" y="129" text-anchor="middle">=</tspan><tspan x="196" y="129">1</tspan></text>
  <path class="fig-line" d="M8 144 H292"/>
  <text class="fig-note" x="8" y="162">2  add eq 3: x<tspan dy="3">3</tspan><tspan dy="-3"> cancels</tspan></text>
  <rect class="uniq-box" x="56" y="170" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text"><tspan x="132" y="185" text-anchor="end">3x<tspan dy="3">2</tspan></tspan><tspan x="186" y="185" text-anchor="middle">=</tspan><tspan x="196" y="185">3,  so x<tspan dy="3">2</tspan><tspan dy="-3"> = 1</tspan></tspan></text>
  <path class="fig-line" d="M8 200 H292"/>
  <text class="fig-note" x="8" y="218">3  put x<tspan dy="3">2</tspan><tspan dy="-3"> = 1 into eq 3</tspan></text>
  <rect class="uniq-box" x="56" y="226" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="241">1 + x<tspan dy="3">3</tspan><tspan dy="-3"> = 2,  so </tspan>x<tspan dy="3">3</tspan><tspan dy="-3"> = 1</tspan></text>
  <path class="fig-line" d="M8 256 H292"/>
  <text class="fig-note" x="8" y="274">4  put both into eq 1</text>
  <rect class="uniq-box" x="56" y="282" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="297">x<tspan dy="3">1</tspan><tspan dy="-3"> + 1 + 1 = 3,  so </tspan>x<tspan dy="3">1</tspan><tspan dy="-3"> = 1</tspan></text>
</svg>
```

```html figure=third
<svg viewBox="0 0 300 256" role="img" aria-label="The equations x1 plus x2 plus x3 equals 3 and x1 minus x2 plus 2 x3 equals 2 add up to 2 x1 plus 3 x3 equals 5. Three different third equations follow, in aligned columns. With x2 plus x3 equals 2 the system has one point, (1, 1, 1). With 2 x1 plus 3 x3 equals 1, the sum minus the third equation leaves 0 equals 4, and there is no point. With 2 x1 plus 3 x3 equals 5 it leaves 0 equals 0, and a whole line of points is left.">
  <style>.third-box { fill: var(--surface); stroke: var(--accent); } .third-num { fill: none; stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="16">the same first two equations</text>
  <text class="fig-note" x="8" y="74">sum</text>
  <text class="fig-note"><tspan x="90" y="36" text-anchor="end">x<tspan dy="3">1</tspan></tspan><tspan x="101" y="36" text-anchor="middle">+</tspan><tspan x="132" y="36" text-anchor="end">x<tspan dy="3">2</tspan></tspan><tspan x="143" y="36" text-anchor="middle">+</tspan><tspan x="174" y="36" text-anchor="end">x<tspan dy="3">3</tspan></tspan><tspan x="186" y="36" text-anchor="middle">=</tspan><tspan x="196" y="36">3</tspan><tspan x="90" y="52" text-anchor="end">x<tspan dy="3">1</tspan></tspan><tspan x="101" y="52" text-anchor="middle">−</tspan><tspan x="132" y="52" text-anchor="end">x<tspan dy="3">2</tspan></tspan><tspan x="143" y="52" text-anchor="middle">+</tspan><tspan x="174" y="52" text-anchor="end">2x<tspan dy="3">3</tspan></tspan><tspan x="186" y="52" text-anchor="middle">=</tspan><tspan x="196" y="52">2</tspan></text>
  <text class="fig-text"><tspan x="90" y="74" text-anchor="end">2x<tspan dy="3">1</tspan></tspan><tspan x="143" y="74" text-anchor="middle">+</tspan><tspan x="174" y="74" text-anchor="end">3x<tspan dy="3">3</tspan></tspan><tspan x="186" y="74" text-anchor="middle">=</tspan><tspan x="196" y="74">5</tspan></text>
  <path class="fig-line" d="M8 86 H292"/>
  <text class="fig-note" x="8" y="104">three different third equations</text>
  <text class="fig-text"><tspan x="132" y="128" text-anchor="end">x<tspan dy="3">2</tspan></tspan><tspan x="143" y="128" text-anchor="middle">+</tspan><tspan x="174" y="128" text-anchor="end">x<tspan dy="3">3</tspan></tspan><tspan x="186" y="128" text-anchor="middle">=</tspan><tspan x="196" y="128">2</tspan></text>
  <text class="fig-note" x="24" y="146">worked below: (1, 1, 1)</text>
  <rect class="third-box" x="216" y="123" width="76" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="254" y="138" text-anchor="middle">one point</text>
  <text class="fig-text"><tspan x="90" y="176" text-anchor="end">2x<tspan dy="3">1</tspan></tspan><tspan x="143" y="176" text-anchor="middle">+</tspan><tspan x="174" y="176" text-anchor="end">3x<tspan dy="3">3</tspan></tspan><tspan x="186" y="176" text-anchor="middle">=</tspan><tspan x="196" y="176">1</tspan></text>
  <rect class="third-num" x="192" y="163" width="13" height="18" rx="4" pointer-events="none"/>
  <text class="fig-note" x="24" y="194">sum − third:  <tspan class="fig-text">0 = 4</tspan></text>
  <rect class="third-box" x="216" y="171" width="76" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="254" y="186" text-anchor="middle">no point</text>
  <text class="fig-text"><tspan x="90" y="224" text-anchor="end">2x<tspan dy="3">1</tspan></tspan><tspan x="143" y="224" text-anchor="middle">+</tspan><tspan x="174" y="224" text-anchor="end">3x<tspan dy="3">3</tspan></tspan><tspan x="186" y="224" text-anchor="middle">=</tspan><tspan x="196" y="224">5</tspan></text>
  <rect class="third-num" x="192" y="211" width="13" height="18" rx="4" pointer-events="none"/>
  <text class="fig-note" x="24" y="242">sum − third:  <tspan class="fig-text">0 = 0</tspan></text>
  <rect class="third-box" x="216" y="219" width="76" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="254" y="234" text-anchor="middle">a line</text>
  <path class="fig-line" d="M8 158 H292 M8 206 H292"/>
</svg>
```

```html figure=tent
<svg viewBox="0 0 300 236" role="img" aria-label="A sketch of three planes arranged like a tent: plane 3 is the floor, planes 1 and 2 are the two sloping sides. Planes 1 and 2 meet along the ridge, and each side meets the floor along a bottom edge. The three lines are highlighted and are parallel, so no point lies on all three planes. With the third equation 2 x1 plus 3 x3 equals 1, elimination ends in 0 equals 4.">
  <style>.tent-face { fill: var(--muted); fill-opacity: 0.12; stroke: var(--muted); } .tent-line { fill: none; stroke: var(--accent); stroke-width: 2.5; } .tent-lead { fill: none; stroke: var(--muted); } .tent-box { fill: var(--surface); stroke: var(--accent); }</style>
  <path class="tent-face" d="M40 170 L180 170 L270 115 L130 115 z"/>
  <path class="tent-face" d="M180 170 L110 80 L200 25 L270 115 z"/>
  <path class="tent-face" d="M40 170 L110 80 L200 25 L130 115 z"/>
  <path class="tent-line" d="M110 80 L200 25"/>
  <path class="tent-line" d="M40 170 L130 115"/>
  <path class="tent-line" d="M180 170 L270 115"/>
  <text class="fig-note" x="8" y="18">2x<tspan dy="3">1</tspan><tspan dy="-3"> + 3</tspan>x<tspan dy="3">3</tspan><tspan dy="-3"> = 1</tspan></text>
  <text class="fig-note" x="8" y="118">plane 1</text>
  <path class="tent-lead" d="M56 116 L80 132"/>
  <text class="fig-note" x="292" y="70" text-anchor="end">plane 2</text>
  <path class="tent-lead" d="M250 74 L232 98"/>
  <text class="fig-note" x="110" y="196" text-anchor="middle">plane 3</text>
  <path class="tent-lead" d="M110 186 L110 164"/>
  <rect class="tent-box" x="8" y="206" width="52" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="34" y="221" text-anchor="middle">0 = 4</text>
  <text class="fig-text" x="68" y="221">no common point</text>
</svg>
```

```html figure=edge
<svg viewBox="0 0 300 136" role="img" aria-label="Three small panels, each showing three planes seen edge on, so that each plane is a straight line. First: three lines through one point, which is the shared line seen end on. Second: three lines forming a triangle, the tent, with no point on all three. Third: two parallel lines crossed by a third line, also with no point on all three.">
  <style>.edge-l { fill: none; stroke: var(--fg); stroke-width: 1.5; } .edge-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .edge-tri { fill: var(--accent); fill-opacity: 0.2; stroke: none; }</style>
  <rect class="fig-box" x="8" y="10" width="86" height="86" rx="4"/>
  <path class="edge-l" d="M8 85.2 L94 20.8"/>
  <path class="edge-l" d="M8 32.9 L94 73.1"/>
  <path class="edge-l" d="M8 53 L94 53"/>
  <circle class="edge-pt" cx="51" cy="53" r="3.5"/>
  <text class="fig-text" x="51" y="112" text-anchor="middle">shared line</text>
  <text class="fig-note" x="51" y="128" text-anchor="middle">many answers</text>
  <rect class="fig-box" x="107" y="10" width="86" height="86" rx="4"/>
  <path class="edge-tri" d="M146.9 45.3 L131.5 56.8 L171.5 56.8 z"/>
  <path class="edge-l" d="M107 75.2 L193 10.8"/>
  <path class="edge-l" d="M107 26.7 L193 66.9"/>
  <path class="edge-l" d="M107 56.8 L193 56.8"/>
  <text class="fig-text" x="150" y="112" text-anchor="middle">tent</text>
  <text class="fig-note" x="150" y="128" text-anchor="middle">no answer</text>
  <rect class="fig-box" x="206" y="10" width="86" height="86" rx="4"/>
  <path class="edge-l" d="M206 92.7 L292 28.3"/>
  <path class="edge-l" d="M206 77.7 L292 13.3"/>
  <path class="edge-l" d="M206 32.9 L292 73.1"/>
  <text class="fig-text" x="249" y="112" text-anchor="middle">two parallel</text>
  <text class="fig-note" x="249" y="128" text-anchor="middle">no answer</text>
</svg>
```

```html figure=solve
<svg viewBox="0 0 300 258" role="img" aria-label="Elimination on the furniture system, wood, labour and machine time. Step 1: equation 2 minus twice equation 1 gives minus 3 x2 minus x3 equals minus 10. Step 2: equation 3 minus equation 1 gives minus x2 plus x3 equals minus 2. Step 3 is left to the reader: add the two new equations and find x2, then x3, then x1.">
  <style>.solve-box { fill: var(--surface); stroke: var(--accent); } .solve-ask { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
  <text class="fig-note" x="8" y="18">three of the four rows</text>
  <text class="fig-note" x="8" y="38">wood</text>
  <text class="fig-note" x="8" y="54">labour</text>
  <text class="fig-note" x="8" y="70">machine</text>
  <text class="fig-text"><tspan x="90" y="38" text-anchor="end">x<tspan dy="3">1</tspan></tspan><tspan x="101" y="38" text-anchor="middle">+</tspan><tspan x="132" y="38" text-anchor="end">2x<tspan dy="3">2</tspan></tspan><tspan x="143" y="38" text-anchor="middle">+</tspan><tspan x="174" y="38" text-anchor="end">x<tspan dy="3">3</tspan></tspan><tspan x="186" y="38" text-anchor="middle">=</tspan><tspan x="196" y="38">9</tspan><tspan x="90" y="54" text-anchor="end">2x<tspan dy="3">1</tspan></tspan><tspan x="101" y="54" text-anchor="middle">+</tspan><tspan x="132" y="54" text-anchor="end">x<tspan dy="3">2</tspan></tspan><tspan x="143" y="54" text-anchor="middle">+</tspan><tspan x="174" y="54" text-anchor="end">x<tspan dy="3">3</tspan></tspan><tspan x="186" y="54" text-anchor="middle">=</tspan><tspan x="196" y="54">8</tspan><tspan x="90" y="70" text-anchor="end">x<tspan dy="3">1</tspan></tspan><tspan x="101" y="70" text-anchor="middle">+</tspan><tspan x="132" y="70" text-anchor="end">x<tspan dy="3">2</tspan></tspan><tspan x="143" y="70" text-anchor="middle">+</tspan><tspan x="174" y="70" text-anchor="end">2x<tspan dy="3">3</tspan></tspan><tspan x="186" y="70" text-anchor="middle">=</tspan><tspan x="196" y="70">7</tspan></text>
  <path class="fig-line" d="M8 88 H292"/>
  <text class="fig-note" x="8" y="106">1  labour − 2 × wood: x<tspan dy="3">1</tspan><tspan dy="-3"> cancels</tspan></text>
  <rect class="solve-box" x="56" y="114" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text"><tspan x="132" y="129" text-anchor="end">−3x<tspan dy="3">2</tspan></tspan><tspan x="143" y="129" text-anchor="middle">−</tspan><tspan x="174" y="129" text-anchor="end">x<tspan dy="3">3</tspan></tspan><tspan x="186" y="129" text-anchor="middle">=</tspan><tspan x="196" y="129">−10</tspan></text>
  <path class="fig-line" d="M8 144 H292"/>
  <text class="fig-note" x="8" y="162">2  machine − wood: x<tspan dy="3">1</tspan><tspan dy="-3"> cancels</tspan></text>
  <rect class="solve-box" x="56" y="170" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text"><tspan x="132" y="185" text-anchor="end">−x<tspan dy="3">2</tspan></tspan><tspan x="143" y="185" text-anchor="middle">+</tspan><tspan x="174" y="185" text-anchor="end">x<tspan dy="3">3</tspan></tspan><tspan x="186" y="185" text-anchor="middle">=</tspan><tspan x="196" y="185">−2</tspan></text>
  <path class="fig-line" d="M8 200 H292"/>
  <text class="fig-note" x="8" y="218">3  your turn: add the two</text>
  <rect class="solve-ask" x="56" y="226" width="68" height="22" rx="4" pointer-events="none"/>
  <text class="fig-note" x="64" y="241">x<tspan dy="3">2</tspan><tspan dy="-3"> = ?</tspan></text>
  <rect class="solve-ask" x="132" y="226" width="68" height="22" rx="4" pointer-events="none"/>
  <text class="fig-note" x="140" y="241">x<tspan dy="3">3</tspan><tspan dy="-3"> = ?</tspan></text>
  <rect class="solve-ask" x="208" y="226" width="68" height="22" rx="4" pointer-events="none"/>
  <text class="fig-note" x="216" y="241">x<tspan dy="3">1</tspan><tspan dy="-3"> = ?</tspan></text>
</svg>
```

```html figure=check
<svg viewBox="0 0 300 124" role="img" aria-label="The answer 2 chair kits, 3 table kits and 1 cabinet kit put into all four equations. Wood: 1 times 2 plus 2 times 3 plus 1 times 1 equals 9. Labour: 2 times 2 plus 1 times 3 plus 1 times 1 equals 8. Machine time: 1 times 2 plus 1 times 3 plus 2 times 1 equals 7. Shipping: 3 times 2 plus 1 times 3 plus 2 times 1 equals 11. All four hold.">
  <style>.check-ok { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-note" x="8" y="20">put in:</text>
  <text class="fig-text" x="110" y="20" text-anchor="middle">x<tspan dy="3">1</tspan><tspan dy="-3"> = 2</tspan></text>
  <text class="fig-text" x="160" y="20" text-anchor="middle">x<tspan dy="3">2</tspan><tspan dy="-3"> = 3</tspan></text>
  <text class="fig-text" x="210" y="20" text-anchor="middle">x<tspan dy="3">3</tspan><tspan dy="-3"> = 1</tspan></text>
  <path class="fig-line" d="M8 28 H292"/>
  <g data-item><text class="fig-note" x="8" y="48">wood</text><text class="fig-note"><tspan x="110" y="48" text-anchor="middle">1·2</tspan><tspan x="135.0" y="48" text-anchor="middle">+</tspan><tspan x="160" y="48" text-anchor="middle">2·3</tspan><tspan x="185.0" y="48" text-anchor="middle">+</tspan><tspan x="210" y="48" text-anchor="middle">1·1</tspan><tspan x="240" y="48" text-anchor="middle">=</tspan><tspan x="262" y="48" text-anchor="end">9</tspan></text><path class="check-ok" d="M274 43 l4 4 l7 -9"/></g>
  <g data-item><text class="fig-note" x="8" y="70">labour</text><text class="fig-note"><tspan x="110" y="70" text-anchor="middle">2·2</tspan><tspan x="135.0" y="70" text-anchor="middle">+</tspan><tspan x="160" y="70" text-anchor="middle">1·3</tspan><tspan x="185.0" y="70" text-anchor="middle">+</tspan><tspan x="210" y="70" text-anchor="middle">1·1</tspan><tspan x="240" y="70" text-anchor="middle">=</tspan><tspan x="262" y="70" text-anchor="end">8</tspan></text><path class="check-ok" d="M274 65 l4 4 l7 -9"/></g>
  <g data-item><text class="fig-note" x="8" y="92">machine</text><text class="fig-note"><tspan x="110" y="92" text-anchor="middle">1·2</tspan><tspan x="135.0" y="92" text-anchor="middle">+</tspan><tspan x="160" y="92" text-anchor="middle">1·3</tspan><tspan x="185.0" y="92" text-anchor="middle">+</tspan><tspan x="210" y="92" text-anchor="middle">2·1</tspan><tspan x="240" y="92" text-anchor="middle">=</tspan><tspan x="262" y="92" text-anchor="end">7</tspan></text><path class="check-ok" d="M274 87 l4 4 l7 -9"/></g>
  <g data-item><text class="fig-note" x="8" y="114">shipping</text><text class="fig-note"><tspan x="110" y="114" text-anchor="middle">3·2</tspan><tspan x="135.0" y="114" text-anchor="middle">+</tspan><tspan x="160" y="114" text-anchor="middle">1·3</tspan><tspan x="185.0" y="114" text-anchor="middle">+</tspan><tspan x="210" y="114" text-anchor="middle">2·1</tspan><tspan x="240" y="114" text-anchor="middle">=</tspan><tspan x="262" y="114" text-anchor="end">11</tspan></text><path class="check-ok" d="M274 109 l4 4 l7 -9"/></g>
</svg>
```

```html figure=again
<svg viewBox="0 0 300 148" role="img" aria-label="Three small plots labelled A, B and C, each with two lines on axes x1 and x2. In A the lines 2 x1 minus 4 x2 equals 1 and 4 x1 plus 4 x2 equals 5 cross at one point, (1, 1/4), marked with a ring. In B both equations are 4 x1 plus 4 x2 equals 5, one line. In C, drawn at a smaller scale, the lines 4 x1 plus 4 x2 equals 5 and x1 plus x2 equals 10 are parallel.">
  <style>.again-a { fill: none; stroke: var(--fg); stroke-width: 1.5; } .again-b { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .again-pt { fill: var(--bg); stroke: var(--accent); stroke-width: 1.5; } .again-lead { fill: none; stroke: var(--muted); }</style>
  <path class="fig-line" d="M24 24 V94 H94"/>
  <path class="fig-line" d="M35.7 94 v3 M59 94 v3 M82.3 94 v3 M24 82.3 h-3 M24 59 h-3 M24 35.7 h-3"/>
  <text class="fig-note" x="35.7" y="108" text-anchor="middle">0</text>
  <text class="fig-note" x="82.3" y="108" text-anchor="middle">2</text>
  <text class="fig-note" x="18" y="86.3" text-anchor="end">0</text>
  <text class="fig-note" x="18" y="39.7" text-anchor="end">2</text>
  <path class="again-a" d="M24 94 L94 59"/>
  <path class="again-b" d="M24 41.5 L76.5 94"/>
  <circle class="again-pt" cx="59" cy="76.5" r="3.5"/>
  <path class="again-lead" d="M61 73 L68 55"/>
  <text class="fig-note" x="96" y="50" text-anchor="end">(1, 1/4)</text>
  <text class="fig-text" x="59" y="14" text-anchor="middle">A</text>
  <text class="fig-note" x="59" y="126" text-anchor="middle">one point</text>
  <path class="fig-line" d="M122 24 V94 H192"/>
  <path class="fig-line" d="M133.7 94 v3 M157 94 v3 M180.3 94 v3 M122 82.3 h-3 M122 59 h-3 M122 35.7 h-3"/>
  <text class="fig-note" x="133.7" y="108" text-anchor="middle">0</text>
  <text class="fig-note" x="180.3" y="108" text-anchor="middle">2</text>
  <text class="fig-note" x="116" y="86.3" text-anchor="end">0</text>
  <text class="fig-note" x="116" y="39.7" text-anchor="end">2</text>
  <path class="again-a" d="M122 41.5 L174.5 94"/>
  <path class="again-b" d="M122 41.5 L174.5 94"/>
  <text class="fig-text" x="157" y="14" text-anchor="middle">B</text>
  <text class="fig-note" x="157" y="126" text-anchor="middle">one line</text>
  <path class="fig-line" d="M220 24 V94 H290"/>
  <path class="fig-line" d="M220 94 v3 M230 94 v3 M240 94 v3 M250 94 v3 M260 94 v3 M270 94 v3 M280 94 v3 M290 94 v3 M220 94 h-3 M220 84 h-3 M220 74 h-3 M220 64 h-3 M220 54 h-3 M220 44 h-3 M220 34 h-3 M220 24 h-3"/>
  <text class="fig-note" x="230" y="108" text-anchor="middle">0</text>
  <text class="fig-note" x="280" y="108" text-anchor="middle">10</text>
  <text class="fig-note" x="214" y="88" text-anchor="end">0</text>
  <text class="fig-note" x="214" y="38" text-anchor="end">10</text>
  <path class="again-b" d="M220 67.8 L246.2 94"/>
  <path class="again-a" d="M220 24 L290 94"/>
  <text class="fig-text" x="255" y="14" text-anchor="middle">C</text>
  <text class="fig-note" x="255" y="126" text-anchor="middle">parallel</text>
  <text class="fig-note" x="255" y="142" text-anchor="middle">other scale</text>
</svg>
```

```html figure=againsteps
<svg viewBox="0 0 300 224" role="img" aria-label="Four steps. A, step 1: adding 2 x1 minus 4 x2 equals 1 and 4 x1 plus 4 x2 equals 5 cancels x2 and gives 6 x1 equals 6, so x1 is 1. Step 2: putting x1 equals 1 into the first equation gives 2 minus 4 x2 equals 1, so x2 is one quarter. C, step 3: dividing 4 x1 plus 4 x2 equals 5 by 4 gives x1 plus x2 equals five quarters. Step 4: the second equation of C says x1 plus x2 equals 10, so no point is on both lines.">
  <style>.againsteps-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="18">1  A: add them, x<tspan dy="3">2</tspan><tspan dy="-3"> cancels</tspan></text>
  <rect class="againsteps-box" x="56" y="26" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="41">6x<tspan dy="3">1</tspan><tspan dy="-3"> = 6,  so </tspan>x<tspan dy="3">1</tspan><tspan dy="-3"> = 1</tspan></text>
  <path class="fig-line" d="M8 56 H292"/>
  <text class="fig-note" x="8" y="74">2  A: put x<tspan dy="3">1</tspan><tspan dy="-3"> = 1 into the first</tspan></text>
  <rect class="againsteps-box" x="56" y="82" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="97">2 − 4x<tspan dy="3">2</tspan><tspan dy="-3"> = 1,  so </tspan>x<tspan dy="3">2</tspan><tspan dy="-3"> = 1/4</tspan></text>
  <path class="fig-line" d="M8 112 H292"/>
  <text class="fig-note" x="8" y="130">3  C: divide the first by 4</text>
  <rect class="againsteps-box" x="56" y="138" width="236" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="153">x<tspan dy="3">1</tspan><tspan dy="-3"> + </tspan>x<tspan dy="3">2</tspan><tspan dy="-3"> = 5/4</tspan></text>
  <path class="fig-line" d="M8 168 H292"/>
  <text class="fig-note" x="8" y="186">4  C: compare the second</text>
  <rect class="againsteps-box" x="56" y="194" width="100" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="64" y="209">x<tspan dy="3">1</tspan><tspan dy="-3"> + </tspan>x<tspan dy="3">2</tspan><tspan dy="-3"> = 10</tspan></text>
  <text class="fig-note" x="164" y="209">so no point</text>
</svg>
```

```html figure=four
<svg viewBox="0 0 300 188" role="img" aria-label="A system in four unknowns: x1 plus x2 plus x3 plus x4 equals 4, x1 minus x2 plus x3 minus x4 equals 0, and 2 x1 plus 2 x3 equals 9. Adding the first two gives 2 x1 plus 2 x3 equals 4. Subtracting that from the third leaves 0 equals 5, so there is no solution.">
  <style>.four-box { fill: var(--surface); stroke: var(--accent); }</style>
  <text class="fig-note" x="8" y="18">four unknowns: nothing to draw</text>
  <text class="fig-note" x="8" y="38">eq 1</text>
  <text class="fig-note" x="8" y="54">eq 2</text>
  <text class="fig-note" x="8" y="70">eq 3</text>
  <text class="fig-text"><tspan x="82" y="38" text-anchor="end">x<tspan dy="3">1</tspan></tspan><tspan x="93" y="38" text-anchor="middle">+</tspan><tspan x="124" y="38" text-anchor="end">x<tspan dy="3">2</tspan></tspan><tspan x="135" y="38" text-anchor="middle">+</tspan><tspan x="166" y="38" text-anchor="end">x<tspan dy="3">3</tspan></tspan><tspan x="177" y="38" text-anchor="middle">+</tspan><tspan x="208" y="38" text-anchor="end">x<tspan dy="3">4</tspan></tspan><tspan x="220" y="38" text-anchor="middle">=</tspan><tspan x="230" y="38">4</tspan><tspan x="82" y="54" text-anchor="end">x<tspan dy="3">1</tspan></tspan><tspan x="93" y="54" text-anchor="middle">−</tspan><tspan x="124" y="54" text-anchor="end">x<tspan dy="3">2</tspan></tspan><tspan x="135" y="54" text-anchor="middle">+</tspan><tspan x="166" y="54" text-anchor="end">x<tspan dy="3">3</tspan></tspan><tspan x="177" y="54" text-anchor="middle">−</tspan><tspan x="208" y="54" text-anchor="end">x<tspan dy="3">4</tspan></tspan><tspan x="220" y="54" text-anchor="middle">=</tspan><tspan x="230" y="54">0</tspan><tspan x="82" y="70" text-anchor="end">2x<tspan dy="3">1</tspan></tspan><tspan x="135" y="70" text-anchor="middle">+</tspan><tspan x="166" y="70" text-anchor="end">2x<tspan dy="3">3</tspan></tspan><tspan x="220" y="70" text-anchor="middle">=</tspan><tspan x="230" y="70">9</tspan></text>
  <path class="fig-line" d="M8 82 H292"/>
  <text class="fig-note" x="8" y="100">1  eq 1 + eq 2: x<tspan dy="3">2</tspan><tspan dy="-3"> and </tspan>x<tspan dy="3">4</tspan><tspan dy="-3"> cancel</tspan></text>
  <text class="fig-note"><tspan x="82" y="120" text-anchor="end">2x<tspan dy="3">1</tspan></tspan><tspan x="135" y="120" text-anchor="middle">+</tspan><tspan x="166" y="120" text-anchor="end">2x<tspan dy="3">3</tspan></tspan><tspan x="220" y="120" text-anchor="middle">=</tspan><tspan x="230" y="120">4</tspan></text>
  <path class="fig-line" d="M8 132 H292"/>
  <text class="fig-note" x="8" y="150">2  eq 3 − that: all cancel</text>
  <rect class="four-box" x="48" y="158" width="64" height="22" rx="4" pointer-events="none"/>
  <text class="fig-text" x="56" y="173">0 = 5</text>
  <text class="fig-note" x="120" y="173">never true: no solution</text>
</svg>
```
