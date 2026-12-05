---
title: "[Draft] The L1 and L2 norms, in depth"
date: 2026-11-21
description: "A norm gives a list of numbers one number for its size. The L2 norm is the straight-line length and the L1 norm is the sum of the sizes of the entries. How each is computed, which is larger and why, what shape each draws, and how that shape explains the zeros of lasso."
---

Training a model produces lists of numbers: the parameters of a line, the miss on every row, the change in the parameters after one step. To compare two such lists, or to decide whether one is small enough, each list has to be reduced to one number for its size. A rule that does this is called a norm. Two norms do nearly all of this work in machine learning: the L1 norm and the L2 norm.

```figure
two
The vector (3, 4) measured two ways. The straight line from start to end is its L2 norm, 5. The route along the two dashed legs is its L1 norm, 7.
```

The two norms first appear in [The gradient, worked out, and the full algorithm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/), where the L2 norm decides when gradient descent stops, and again as penalties in [Regularization, and ridge regression](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/) and [Lasso, elastic net, and choosing a penalty](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/). Most of this page, the geometry, the comparisons and the reasons, is added from standard mathematics, and each part is worked on numbers small enough to check by hand. The main example is the vector $(3, 4)$ of the figure.

## What a norm is: the size of a list of numbers

A **vector** is an ordered list of numbers, and each number in it is an entry. A vector with two entries can be drawn: $(3, 4)$ is the move 3 across and 4 up, or the point where that move ends. The lists that a model works with are vectors:

- the parameters of a line, $\theta = (\theta_0, \theta_1)$;
- the residuals of a model (actual value minus predicted value, [The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/)), one entry per row of data;
- one row of a table whose columns are numbers;
- the difference between two vectors, taken entry by entry: $(5, 6) - (2, 2) = (3, 4)$.

For a single number, size already has a meaning: the absolute value, the number without its sign, so $|{-2}| = 2$. A **norm** carries that idea over to a list. It is a rule that gives every vector one number, never negative, and that behaves as a size should; the three properties this needs are in a section below. A norm is written with double bars and a subscript that says which rule is used: $\|v\|_1$ is the L1 norm of the vector $v$ and $\|v\|_2$ its L2 norm.

## The L2 norm: straight-line length

```figure
pyth
A right-angled triangle with sides 3 and 4, and a square built on each side. The two smaller squares hold 9 and 16 cells, and the square on the long side holds 25.
```

The L2 norm is the length of the straight line from the start of a vector to its end. For $(3, 4)$ that line is the long side of a right-angled triangle whose other sides are 3 and 4. Pythagoras' theorem says that in such a triangle the square on the long side has the same area as the squares on the other two sides together. The figure shows it by counting cells: $9 + 16 = 25$. A square of 25 cells has a side of 5, so the long side is 5.

The **L2 norm** does the same three steps for any vector: square each entry, add the squares, take the square root.

$$
\|v\|_2 = \sqrt{v_1^2 + v_2^2 + \ldots + v_k^2}
$$

Here $v_1$ to $v_k$ are the entries of $v$, and $k$ is how many there are. For $(3, 4)$:

$$
\begin{aligned}
\|(3, 4)\|_2 &= \sqrt{3^2 + 4^2} \\
&= \sqrt{9 + 16} \\
&= \sqrt{25} = 5
\end{aligned}
$$

Three facts follow from the formula.

- **A sign makes no difference.** A square is never negative, so $(-3, 4)$ also has an L2 norm of $\sqrt{9 + 16} = 5$. It is the same line, drawn to the left.
- **More entries work the same way.** $(1, 2, 2)$ has an L2 norm of $\sqrt{1 + 4 + 4} = 3$. This is Pythagoras used twice. The first two entries are a move across a floor, $\sqrt{1 + 4} = \sqrt{5}$ long. That move and the 2 upwards are the two short sides of a second right-angled triangle, and its long side is $\sqrt{5 + 4} = 3$. Each further entry adds one more square under the root in the same way.
- **The distance between two points is the L2 norm of their difference.** The rows $(2, 2)$ and $(5, 6)$ differ by $(3, 4)$, so they are 5 apart. This is the Euclidean distance of [Unsupervised learning: clustering](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/), and the L2 norm is also called the Euclidean norm.

In JavaScript, `Math.hypot(3, 4)` returns 5: it is the L2 norm of its arguments. In NumPy it is `np.linalg.norm(v)`.

## The L1 norm: the sum of the sizes

```figure
routes
Three routes on a street grid from the start to the point 3 across and 4 up. Each is 7 blocks long.
```

On a street grid nobody can walk the straight line: a walker goes along the streets. Every route from the start to $(3, 4)$ that never turns back covers 3 blocks across and 4 blocks up in some order, so every such route is 7 blocks long. That length is the L1 norm.

The **L1 norm** is the sum of the absolute values of the entries:

$$
\|v\|_1 = |v_1| + |v_2| + \ldots + |v_k|
$$

For $(3, 4)$ it is $3 + 4 = 7$. The absolute values are there because a block walked to the left is still a block walked: $(-3, 4)$ has an L1 norm of $3 + 4 = 7$, where a plain sum would give 1. For $(1, 2, 2)$ it is $1 + 2 + 2 = 5$.

The L1 norm of the difference between two points is their distance along the grid: $(2, 2)$ and $(5, 6)$ are 7 blocks apart. This distance is called the Manhattan distance, the city block distance or the taxicab distance, after the street grid. In NumPy it is `np.linalg.norm(v, 1)`.

## The same vector under both, and which is larger

```figure
multi
Three vectors drawn on one scale, each with its grid route dashed. Along an axis the two norms are equal. Away from the axis the L1 norm is larger.
```

The two norms agree for a vector that lies along one axis, and the L1 norm is larger for every other vector. They are furthest apart, as a ratio, on the diagonal: for $(1, 1)$ the L1 norm is 2 and the L2 norm is $\sqrt{2} \approx 1.41$. Two rules hold for every vector, each with its reason below.

$$
\|v\|_2 \le \|v\|_1 \le \sqrt{k} \, \|v\|_2
$$

Here $k$ is the number of entries. For two entries the L1 norm is between 1 and 1.41 times the L2 norm.

### Why the L2 norm is never larger than the L1 norm

The picture gives the reason at once: both norms measure a route between the same two points, and the straight line is the shortest route there is. The algebra reaches the same result without a picture, so it also holds for vectors too long to draw. Take a vector with two entries, $(a, b)$, and square its L1 norm:

$$
\begin{aligned}
\left( |a| + |b| \right)^2 &= |a|^2 + 2|a||b| + |b|^2 \\
&= a^2 + b^2 + 2|a||b|
\end{aligned}
$$

The first line is the expansion $(p + q)^2 = p^2 + 2pq + q^2$. The second uses $|a|^2 = a^2$, since squaring removes a sign anyway. The first two terms, $a^2 + b^2$, are the L2 norm squared. The last term, $2|a||b|$, is a product of sizes, so it is 0 or more. So:

$$
\|v\|_1^2 = \|v\|_2^2 + 2|a||b| \ge \|v\|_2^2
$$

Neither norm is negative, and for numbers that are not negative the larger square belongs to the larger number. So $\|v\|_1 \ge \|v\|_2$.

On $(3, 4)$: the L1 norm squared is $49$, the L2 norm squared is $25$, and the extra term is $2 \times 3 \times 4 = 24$. Indeed $49 = 25 + 24$.

The two norms are equal only when the extra term is 0, which needs $a$ or $b$ to be 0. That is the vector along an axis, $(5, 0)$.

With more entries the same thing happens. Multiplying the sum $|v_1| + \ldots + |v_k|$ by itself multiplies every term by every term. Each term times itself gives its square, $|v_i|^2 = v_i^2$. Each pair of different positions $i$ and $j$ appears twice, as $|v_i||v_j|$ and as $|v_j||v_i|$. So the square is every square once, plus twice the product of the sizes of every pair of entries:

$$
\|v\|_1^2 = \|v\|_2^2 + 2 \sum_{i < j} |v_i| \, |v_j|
$$

The sum runs over every pair of positions, each pair counted once, with $i$ before $j$. Every such product is 0 or more, so $\|v\|_1^2 \ge \|v\|_2^2$ and, as before, $\|v\|_1 \ge \|v\|_2$. For $(1, 2, 2)$: the L1 norm squared is $25$, the squares add to $1 + 4 + 4 = 9$, and the three pairs give $2 \times (1 \times 2 + 1 \times 2 + 2 \times 2) = 16$. Indeed $25 = 9 + 16$.

The two norms are equal only when the sum of the products is 0. A sum of terms that are each 0 or more is 0 only when every term is 0, and $|v_i||v_j|$ is 0 only when $v_i$ or $v_j$ is 0. So no two entries can both differ from 0. The two norms are equal exactly when at most one entry is not 0: a vector along one axis, or the zero vector.

### Why the L1 norm is at most the L2 norm times the square root of the number of entries

This rule limits how far ahead the L1 norm can get. It starts from a fact about any two numbers: a square is never negative, so

$$
\begin{aligned}
\left( |a| - |b| \right)^2 &\ge 0 \\
a^2 - 2|a||b| + b^2 &\ge 0 \\
2|a||b| &\le a^2 + b^2
\end{aligned}
$$

The second line expands the square, and the third moves the product to the other side. In words: twice the product of two sizes is never more than the sum of their squares. Put this into the squared L1 norm from above:

$$
\begin{aligned}
\|v\|_1^2 &= a^2 + b^2 + 2|a||b| \\
&\le a^2 + b^2 + a^2 + b^2 \\
&= 2 \, \|v\|_2^2
\end{aligned}
$$

Taking square roots gives $\|v\|_1 \le \sqrt{2} \, \|v\|_2$.

On $(3, 4)$: $(4 - 3)^2 = 1$, which is not negative. Twice the product is 24 and the squares add to 25, so $24 \le 25$. Then $49 \le 50$, and $7 \le 7.07$.

The two sides are equal only when $(|a| - |b|)^2$ is 0, which needs the two entries to have the same size. That is the diagonal: for $(1, 1)$, $2 = \sqrt{2} \times \sqrt{2}$.

With $k$ entries, the same fact is used once for every pair: $2|v_i||v_j| \le v_i^2 + v_j^2$. Adding it up over all the pairs gives

$$
\begin{aligned}
2 \sum_{i < j} |v_i| \, |v_j| &\le \sum_{i < j} \left( v_i^2 + v_j^2 \right) \\
&= (k - 1) \, \|v\|_2^2
\end{aligned}
$$

The last step counts how often each square appears on the right. Entry $i$ is in a pair with each of the other $k - 1$ entries, so $v_i^2$ appears $k - 1$ times, and the right side is $k - 1$ times the sum of the squares. So twice the products together are at most $(k - 1)$ times the sum of the squares. Put this into the squared L1 norm:

$$
\|v\|_1^2 \le \|v\|_2^2 + (k - 1) \|v\|_2^2 = k \, \|v\|_2^2
$$

Taking square roots gives $\|v\|_1 \le \sqrt{k} \, \|v\|_2$. For $(1, 2, 2)$, with $k = 3$: twice the products add to 16, which is at most $2 \times 9 = 18$. Then $25 \le 27$, and $5 \le \sqrt{3} \times 3 \approx 5.20$.

Equality needs every one of the pair inequalities to be an equality. Each one has its right side minus its left side equal to $(|v_i| - |v_j|)^2$, which is 0 or more, and a sum of such gaps is 0 only when every gap is 0. So every pair must have the same size: the two sides are equal exactly when all the entries have the same size, as in $(1, -1, 1)$ or $(1.5, 1.5, 1.5, 1.5)$.

The gap between the norms grows with the number of entries. A vector of 100 entries that are all 1 has an L1 norm of 100 and an L2 norm of $\sqrt{100} = 10$.

## What "all vectors of size 1" looks like

```figure
unit
Every vector whose L2 norm is 1 ends on the circle. Every vector whose L1 norm is 1 ends on the diamond.
```

Drawing every vector that a norm calls size 1 shows what the norm treats as equal. The two shapes are called the unit circle and the unit diamond, and each follows from its formula.

- **L2 gives a circle.** The points with $\sqrt{x^2 + y^2} = 1$ are the points at straight-line distance 1 from the centre, which is what a circle of radius 1 is. $(0.6, 0.8)$ is on it: $0.36 + 0.64 = 1$.
- **L1 gives a diamond.** Where both entries are positive, $|x| + |y| = 1$ is $x + y = 1$, the straight line from $(1, 0)$ to $(0, 1)$. The absolute values make the other three quarters mirror images of that line, and the four lines form a square standing on its corner. $(0.5, 0.5)$ is on it: $0.5 + 0.5 = 1$.

The diamond lies inside the circle because the L2 norm is never larger than the L1 norm: a vector on the diamond has an L1 norm of 1, so its L2 norm is 1 or less, which puts it on or inside the circle. The shapes touch at the four points on the axes, where the two norms are equal. They are furthest apart on the diagonals, where $(0.5, 0.5)$ has an L2 norm of only 0.71.

For any other size the shapes are the same, scaled: the vectors of L2 norm 5 form a circle of radius 5, and the vectors of L1 norm 7 form a diamond with corners at 7 on each axis. $(3, 4)$ is on both of those.

The demo draws both shapes through the end of one vector. The blue circle holds every vector with the same L2 norm as it, and the orange diamond every vector with the same L1 norm. The small grey pair in the middle are the unit circle and the unit diamond. Before trying it, decide where the dot has to be for the ratio of L1 to L2 to be 1, and where for it to be as large as it can get. Then drag the dot, or tap the grid, and check.

```js canvas title="One vector, two norms" size=340x452 hide-code
// One vector on a grid from -5 to 5. Drag its end, or tap the grid to move
// it. The blue circle is every vector with the same L2 norm, the orange
// diamond every vector with the same L1 norm.
var U = 15, CX = 170, CY = 230, R = 5;   // 15 px for 1, centre of the grid
var VIEW = 10;  // the shapes are drawn out to 10, so the largest diamond fits
var vx = 3, vy = 4;

// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', L2C = '#7895d8', L1C = '#f2a65a', GRID = '#33364a';

function px(x) { return CX + x * U; }
function py(y) { return CY - y * U; }
function l1() { return Math.abs(vx) + Math.abs(vy); }
function l2() { return Math.hypot(vx, vy); }

// The end of the vector lands on the nearest half, inside the grid.
function place(pos) {
  var x = Math.round((pos.x - CX) / U * 2) / 2;
  var y = Math.round((CY - pos.y) / U * 2) / 2;
  vx = Math.max(-R, Math.min(R, x));
  vy = Math.max(-R, Math.min(R, y));
}

var BY = 396, BH = 44;
var buttons = [
  { label: '(3, 4)',  x: 10,  w: 74, v: [3, 4] },
  { label: '(5, 0)',  x: 92,  w: 74, v: [5, 0] },
  { label: '(1, 1)',  x: 174, w: 74, v: [1, 1] },
  { label: '(-4, 3)', x: 256, w: 74, v: [-4, 3] },
];

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches && e.touches.length ? e.touches[0]
    : e.changedTouches ? e.changedTouches[0] : e;
  return {
    x: (p.clientX - rect.left) * (w / rect.width),
    y: (p.clientY - rect.top) * (h / rect.height),
  };
}
function inGrid(pos) {
  return pos.x >= px(-R) - 10 && pos.x <= px(R) + 10 &&
         pos.y >= py(R) - 10 && pos.y <= py(-R) + 10;
}
function onDot(pos) { return Math.hypot(pos.x - px(vx), pos.y - py(vy)) <= 30; }
function buttonAt(pos) {
  return buttons.find(function (b) {
    return pos.x >= b.x && pos.x <= b.x + b.w && pos.y >= BY && pos.y <= BY + BH;
  });
}

var dragging = false, tapFrom = null, lastTouch = 0;

// Mouse: a press on the grid moves the dot and starts a drag.
addListener(canvas, 'mousedown', function (e) {
  if (Date.now() - lastTouch < 800) return; // a phone copies taps as mouse events
  var pos = getPos(e), b = buttonAt(pos);
  if (b) { vx = b.v[0]; vy = b.v[1]; draw(); return; }
  if (!inGrid(pos)) return;
  dragging = true;
  place(pos);
  draw();
});
addListener(canvas, 'mousemove', function (e) {
  if (!dragging || Date.now() - lastTouch < 800) return;
  place(getPos(e));
  draw();
});
addListener(window, 'mouseup', function () { dragging = false; });

// Touch: only a touch that starts on the dot drags it, so a touch anywhere
// else still scrolls the page. A short tap on the grid moves the dot there.
addListener(canvas, 'touchstart', function (e) {
  lastTouch = Date.now();
  var pos = getPos(e);
  if (onDot(pos)) {
    e.preventDefault();
    dragging = true;
    tapFrom = null;
    return;
  }
  tapFrom = pos;
});
addListener(canvas, 'touchmove', function (e) {
  lastTouch = Date.now();
  var pos = getPos(e);
  if (dragging) {
    e.preventDefault();
    place(pos);
    draw();
  } else if (tapFrom && Math.hypot(pos.x - tapFrom.x, pos.y - tapFrom.y) > 10) {
    tapFrom = null; // the finger is scrolling, not tapping
  }
});
addListener(canvas, 'touchend', function (e) {
  lastTouch = Date.now();
  if (dragging) { dragging = false; return; }
  if (!tapFrom) return;
  var pos = tapFrom, b = buttonAt(pos);
  tapFrom = null;
  if (b) { e.preventDefault(); vx = b.v[0]; vy = b.v[1]; draw(); return; }
  if (inGrid(pos)) { e.preventDefault(); place(pos); draw(); }
});

function num(v) { return String(Math.round(v * 100) / 100); }

// A diamond of the given size around the centre.
function diamond(size) {
  ctx.beginPath();
  ctx.moveTo(px(size), py(0));
  ctx.lineTo(px(0), py(size));
  ctx.lineTo(px(-size), py(0));
  ctx.lineTo(px(0), py(-size));
  ctx.closePath();
  ctx.stroke();
}
function circle(size) {
  ctx.beginPath();
  ctx.arc(px(0), py(0), size * U, 0, Math.PI * 2);
  ctx.stroke();
}

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  var a = l1(), b = l2();

  // The numbers, at the top.
  ctx.font = '15px monospace';
  ctx.textAlign = 'left';
  ctx.fillStyle = TEXT;
  ctx.fillText('vector (' + num(vx) + ', ' + num(vy) + ')', 16, 22);
  ctx.fillStyle = L1C;
  ctx.fillText('L1 ' + a.toFixed(2), 16, 44);
  ctx.fillStyle = L2C;
  ctx.textAlign = 'right';
  ctx.fillText('L2 ' + b.toFixed(2), w - 16, 44);
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText(b === 0 ? 'the zero vector: both are 0'
    : 'L1 is ' + (a / b).toFixed(2) + ' times L2', 16, 64);

  // The grid, one line for each whole number, and the two axes.
  var i;
  ctx.lineWidth = 1;
  ctx.strokeStyle = GRID;
  ctx.beginPath();
  for (i = -R; i <= R; i++) {
    ctx.moveTo(px(i) + 0.5, py(R)); ctx.lineTo(px(i) + 0.5, py(-R));
    ctx.moveTo(px(-R), py(i) + 0.5); ctx.lineTo(px(R), py(i) + 0.5);
  }
  ctx.stroke();
  ctx.strokeStyle = DIM;
  ctx.beginPath();
  ctx.moveTo(px(-R), py(0) + 0.5); ctx.lineTo(px(R), py(0) + 0.5);
  ctx.moveTo(px(0) + 0.5, py(R)); ctx.lineTo(px(0) + 0.5, py(-R));
  ctx.stroke();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'right';
  ctx.fillText('5', px(R) - 4, py(0) + 15);
  ctx.textAlign = 'left';
  ctx.fillText('5', px(0) + 5, py(R) + 14);

  // Everything else is cut off at the edge of the drawing area.
  ctx.save();
  ctx.beginPath();
  ctx.rect(px(-VIEW), py(VIEW), 2 * VIEW * U, 2 * VIEW * U);
  ctx.clip();

  // The unit circle and the unit diamond, as a fixed reference.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  circle(1);
  diamond(1);

  // The circle and the diamond through the end of the vector.
  if (b > 0) {
    ctx.lineWidth = 2;
    ctx.strokeStyle = L2C;
    circle(b);
    ctx.strokeStyle = L1C;
    diamond(a);

    // The grid route (L1) dashed, and the straight line (L2).
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(px(0), py(0));
    ctx.lineTo(px(vx), py(0));
    ctx.lineTo(px(vx), py(vy));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = L2C;
    ctx.beginPath();
    ctx.moveTo(px(0), py(0));
    ctx.lineTo(px(vx), py(vy));
    ctx.stroke();
  }
  ctx.restore();

  // The dot to drag.
  ctx.fillStyle = TEXT;
  ctx.beginPath();
  ctx.arc(px(vx), py(vy), 8, 0, Math.PI * 2);
  ctx.fill();

  // The buttons: four vectors to jump to.
  buttons.forEach(function (bt) {
    var on = bt.v[0] === vx && bt.v[1] === vy;
    ctx.strokeStyle = on ? TEXT : DIM;
    ctx.lineWidth = 1;
    ctx.strokeRect(bt.x + 0.5, BY + 0.5, bt.w, BH);
    ctx.fillStyle = on ? TEXT : DIM;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(bt.label, bt.x + bt.w / 2, BY + 27);
  });
}

draw();
```

The ratio is 1 wherever the dot is on an axis. There the diamond fits inside the circle and touches it at its four corners, one of them at the dot. It is largest, 1.41, on the diagonals, where the circle fits inside the diamond and touches the middle of each side, one of them at the dot.

The second rule of this page says why. Take the dot at $(3, 3)$: its L1 norm is 6 and its L2 norm is $\sqrt{18} \approx 4.24$. Every point on the diamond has an L1 norm of 6, so by $\|v\|_1 \le \sqrt{2} \, \|v\|_2$ its L2 norm is at least $6 / \sqrt{2} \approx 4.24$, with equality only where the two entries have the same size. So no point of the diamond is inside the circle of radius 4.24, and the two meet only at the middles of the sides, $(3, 3)$, $(-3, 3)$, $(-3, -3)$ and $(3, -3)$. On an axis it is the first rule: at $(5, 0)$, every point of the diamond has an L1 norm of 5, so its L2 norm is at most 5, and it is exactly 5 only where one entry is 0, at the corners.

## How each treats one large entry

The three lists below have the same total, 8, split in three ways. Decide which has the largest L2 norm before reading the numbers under the bars.

```figure
big
Three lists with the same L1 norm, 8. The more of the total sits in one entry, the larger the L2 norm.
```

The L1 norm counts every unit of every entry the same, so it cannot tell the three lists apart. The L2 norm squares each entry first, and squaring makes a large entry count for far more than its share. In $(1, 1, 1, 5)$ the entry 5 supplies 5 of the 8 in the L1 norm, and 25 of the 28 under the root in the L2 norm: $\sqrt{1 + 1 + 1 + 25} = \sqrt{28} \approx 5.29$.

This has three consequences that come up again and again.

**A single large miss raises an L2 score more than an L1 score.** When the list holds a model's residuals, a row far from the others (an outlier, see [Data quality, noise and outliers](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/01-data-quality-noise-and-outliers/)) dominates a score built on squares. [Scoring a regression model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/) shows this with two models whose misses have the same total and different root mean squared errors.

**A small entry beside a large one is almost free under L2 and costs its full size under L1.** Changing $(5, 0)$ to $(5, 1)$ raises the L1 norm from 5 to 6, by the full 1. It raises the L2 norm from 5 to $\sqrt{26} \approx 5.10$, by a tenth of that. In general, an entry of size $s$ placed beside an entry of size $m$ raises the L2 norm from $m$ to $\sqrt{m^2 + s^2}$, and the rise is at most $s^2 / (2m)$:

$$
\begin{aligned}
\sqrt{m^2 + s^2} - m &= \frac{(m^2 + s^2) - m^2}{\sqrt{m^2 + s^2} + m} \\
&= \frac{s^2}{\sqrt{m^2 + s^2} + m} \\
&\le \frac{s^2}{2m}
\end{aligned}
$$

The first line multiplies the top and the bottom by $\sqrt{m^2 + s^2} + m$, which turns the top into a difference of two squares. The last step uses $\sqrt{m^2 + s^2} \ge m$, so the bottom is at least $2m$. For $m = 5$ and $s = 1$ the bound is $1/10$, and the true rise is 0.099. A penalty on the L2 norm itself, or a limit on it, therefore has little to gain from removing a small weight, and a penalty on the L1 norm gains the weight's whole size. The section on lasso below shows the same fact as a picture.

Ridge penalises the square of the L2 norm, and the square behaves differently. It is a plain sum of squares, so an entry of size $s$ adds exactly $s^2$ whatever the other entries are: $(5, 0)$ to $(5, 1)$ raises it from 25 to 26, by the full 1, the same as under L1. The square is also cheap for a small weight, for a different reason: $s^2$ is tiny when $s$ is small. A weight of 0.1 adds 0.01 to the square and 0.1 to the L1 norm.

**The best single value to stand for a list is the median under L1 and the mean under L2.** Take the list 1, 2, 9 and one number $c$ to stand for all three. The median is the middle value when the list is sorted, 2. The mean is the total divided by the count, $12 / 3 = 4$. Both are explained in [Cleaning data and missing values](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/03-cleaning-data-and-missing-values/).

| Stand-in | 2 | 3 | 4 |
| --- | --- | --- | --- |
| Gap to 1 | 1 | 2 | 3 |
| Gap to 2 | 0 | 1 | 2 |
| Gap to 9 | 7 | 6 | 5 |
| Sum of gaps | 8 | 9 | 10 |
| Sum of squared gaps | 50 | 41 | 38 |

Each gap is the size of the difference between a value and $c$, and the last row squares each gap before adding: for a stand-in of 2, $1 + 0 + 49 = 50$. The sum of gaps is the L1 norm of the three differences, and it is lowest at the median. The sum of squared gaps is their L2 norm squared, and it is lowest at the mean. The 9 pulls the mean towards itself and leaves the median where it is.

The reason for the median, for a list of odd length. Moving $c$ from 2 up to 3 brings it 1 closer to the one value above it and takes it 1 further from the two values at or below it, so the total rises by 1. In general, move $c$ up by a small amount $d$ that does not carry it past any value. Each value above $c$ gets $d$ closer and each value at or below $c$ gets $d$ further, so the sum of gaps changes by $d$ times (the count at or below $c$ minus the count above it). Sort a list of $2m + 1$ values. While $c$ is below the middle value, the middle value and the $m$ values above it are all above $c$, at least $m + 1$ values, and at most $m$ are at or below, so moving up lowers the sum. Once $c$ is at the middle value or above, at least $m + 1$ values are at or below it, so moving up raises the sum. Moving down works the same way from the other side. So the sum is lowest at the middle value and nowhere else. For a list of even length, every number from the lower of the two middle values to the upper one gives the same lowest sum: moving between them passes as many values on one side as on the other.

The reason for the mean. Call the mean $\mu$ and write each gap as two parts, $x_i - c = (x_i - \mu) + (\mu - c)$. Square and add over the $n$ values:

$$
\begin{aligned}
\sum (x_i - c)^2 &= \sum (x_i - \mu)^2 \\
&\quad + 2 (\mu - c) \sum (x_i - \mu) \\
&\quad + n (\mu - c)^2 \\
&= \sum (x_i - \mu)^2 + n (\mu - c)^2
\end{aligned}
$$

The first line is $(p + q)^2 = p^2 + 2pq + q^2$ for each value, added up: $\mu - c$ is the same for every value, so it comes out of the sum, and its square added $n$ times is $n (\mu - c)^2$. The middle term is 0 because $\sum (x_i - \mu) = \sum x_i - n \mu = 0$, by the definition of the mean. The first term does not depend on $c$, and the last is 0 or more and is 0 only at $c = \mu$. So the sum of squared gaps is lowest at the mean and nowhere else. On the list: $\sum (x_i - 4)^2 = 9 + 4 + 25 = 38$, and a stand-in of 2 gives $38 + 3 \times 2^2 = 50$, as in the table.

## The three properties that make a rule a norm

A rule for size is called a norm only if it has three properties. Both the L1 and the L2 norm have them, and each can be checked on $(3, 4)$.

**1. Only the zero vector has size 0.** A norm is never negative, and it is 0 for the vector whose entries are all 0 and for no other. Any entry that is not 0 adds something positive to the sum of absolute values and to the sum of squares. $(0, 0)$ has both norms 0, and $(0, 0.1)$ has both norms 0.1.

**2. Scaling the vector scales its size by the same amount.** Multiplying every entry by a number $c$ multiplies the norm by $|c|$:

$$
\|c \, v\| = |c| \, \|v\|
$$

Twice $(3, 4)$ is $(6, 8)$. Its L1 norm is $6 + 8 = 14$, twice 7. Its L2 norm is $\sqrt{36 + 64} = 10$, twice 5. Multiplying by $-1$ gives $(-3, -4)$, which points the opposite way and has the same two sizes, 7 and 5. That is why the rule has $|c|$ and not $c$.

The reason takes one line for each norm. Under L1, $|c \, v_j| = |c| \, |v_j|$, so every term of the sum is multiplied by $|c|$, and so is the sum. Under L2, $(c \, v_j)^2 = c^2 v_j^2$, so the sum of the squares $S$ is multiplied by $c^2$, and $\sqrt{c^2 S} = \sqrt{c^2} \, \sqrt{S} = |c| \, \sqrt{S}$.

**3. The triangle inequality.** The size of a sum is never more than the sum of the sizes.

```figure
tri
Going from the start along u and then along v ends where u + v ends. The direct line is 7.07 long, and the two legs together are 10.
```

Adding two vectors means adding them entry by entry, which is the same as making one move after the other: $(3, 4) + (4, -3) = (7, 1)$. In symbols the property is

$$
\|u + v\| \le \|u\| + \|v\|
$$

and it says that the direct move is never longer than the two moves made in turn.

| Vector | L2 | L1 |
| --- | --- | --- |
| $u = (3, 4)$ | 5 | 7 |
| $v = (4, -3)$ | 5 | 7 |
| $u + v = (7, 1)$ | 7.07 | 8 |

Under L2, $7.07 \le 5 + 5$. Under L1, $8 \le 7 + 7$.

For the L1 norm the reason is that the inequality holds for single numbers. Every number lies between minus its size and its size, so $-|a| \le a \le |a|$ and $-|b| \le b \le |b|$. Adding the two gives $-(|a| + |b|) \le a + b \le |a| + |b|$, and a number between $-t$ and $t$ has a size of at most $t$, so $|a + b| \le |a| + |b|$. The L1 norm of $u + v$ adds up $|u_j + v_j|$ over the entries. Each of those terms is at most $|u_j| + |v_j|$, and these add up to $\|u\|_1 + \|v\|_1$. In the second entry here, $|4 + (-3)| = 1$ and $|4| + |{-3}| = 7$: entries with opposite signs cancel in the sum, and their sizes do not.

For the L2 norm the reason is the one in the figure: one side of a triangle is never longer than the other two together. The start, the end of $u$ and the end of $u + v$ always lie in one flat plane, however many entries the vectors have, so the picture holds for any number of entries. The same result also follows from algebra alone. Both sides of the inequality are 0 or more, so it is enough to compare their squares:

$$
\begin{aligned}
\|u + v\|_2^2 &= \sum (u_j + v_j)^2 \\
&= \|u\|_2^2 + 2 \sum u_j v_j + \|v\|_2^2 \\
\left( \|u\|_2 + \|v\|_2 \right)^2 &= \|u\|_2^2 + \|v\|_2^2 \\
&\quad + 2 \, \|u\|_2 \, \|v\|_2
\end{aligned}
$$

The two differ only in the middle term. The sum $\sum u_j v_j$ is the dot product of $u$ and $v$: multiply matching entries and add ([Linear regression: the setup](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/09-linear-regression-the-setup/)). So the triangle inequality holds if the dot product is never more than the product of the two lengths:

$$
\sum u_j v_j \le \|u\|_2 \, \|v\|_2
$$

This is called the Cauchy-Schwarz inequality. When the dot product is negative it holds at once, since the right side is 0 or more. Otherwise both sides are 0 or more, and again it is enough to compare squares. For two entries, the square of the right side minus the square of the left side is

$$
\begin{aligned}
& (u_1^2 + u_2^2)(v_1^2 + v_2^2) - (u_1 v_1 + u_2 v_2)^2 \\
&= u_1^2 v_1^2 + u_1^2 v_2^2 + u_2^2 v_1^2 + u_2^2 v_2^2 \\
&\quad - u_1^2 v_1^2 - 2 u_1 v_1 u_2 v_2 - u_2^2 v_2^2 \\
&= u_1^2 v_2^2 - 2 \, u_1 v_2 \, u_2 v_1 + u_2^2 v_1^2 \\
&= (u_1 v_2 - u_2 v_1)^2 \ge 0
\end{aligned}
$$

The second line multiplies out both products, the third cancels the terms that appear with both signs, and the last is $(p - q)^2 = p^2 - 2pq + q^2$ with $p = u_1 v_2$ and $q = u_2 v_1$.

With $k$ entries the same expansion works pair by pair. The product of the two sums of squares has a term $u_i^2 v_j^2$ for every choice of $i$ and $j$, and the square of the dot product has a term $u_i v_i u_j v_j$ for every choice of $i$ and $j$. The terms with $i = j$ are $u_i^2 v_i^2$ in both, and they cancel. Each pair of different positions $i$ and $j$ leaves $u_i^2 v_j^2 + u_j^2 v_i^2 - 2 u_i v_i u_j v_j$, which is $(u_i v_j - u_j v_i)^2$. So the difference is a sum of squares, one for every pair, and it is 0 or more.

On $u = (3, 4)$ and $v = (4, -3)$: the dot product is $12 - 12 = 0$, so $\|u + v\|_2^2 = 25 + 0 + 25 = 50$ and $\|u + v\|_2 = \sqrt{50} \approx 7.07$, below $5 + 5 = 10$.

Two rules that look like sizes fail the test. The count of entries that are not 0 fails property 2: $(3, 4)$ has two, and $(6, 8)$ also has two, not four. The square of the L2 norm fails it as well, which a later section comes back to.

## Where each one has appeared so far

| Where | Norm | Of which vector |
| --- | --- | --- |
| [Euclidean distance](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-01/06-unsupervised-learning/) | L2 | one row minus another |
| [Stopping test](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/) | L2 | new $\theta$ minus old $\theta$ |
| [MAE](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/) | L1, over $n$ | the residuals |
| [RMSE](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/) | L2, over $\sqrt{n}$ | the residuals |
| [SSE, MSE, cost $J$](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/) | L2 squared | the residuals |
| [Ridge penalty](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/) | L2 squared | the weights |
| [Lasso penalty](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/) | L1 | the weights |

The same two rules measure three different things: how far apart two rows are, how wrong a model is, and how large its weights are. Two of the rows of the table are worked below with both norms.

### The stopping test, with both norms

Gradient descent stops when one iteration hardly moves the parameters: when the norm of $\theta_{new} - \theta_{old}$ is below a threshold $\epsilon$. In the first iteration of the example in [The gradient, worked out, and the full algorithm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/), the parameters move from $(2, 1)$ to $(2.2, 1.8)$.

The step is the difference, $(0.2, 0.8)$.

| Norm | Working | Value |
| --- | --- | --- |
| L1 | 0.2 + 0.8 | 1.0 |
| L2 | root of (0.04 + 0.64) | 0.82 |

With $\epsilon = 0.05$ both are far above the threshold, and the walk goes on under either norm.

A later, smaller step can be judged differently by the two. Suppose the parameters move from $(1.5, 1.9)$ to $(1.47, 1.94)$, a step of $(-0.03, 0.04)$, and the threshold is $\epsilon = 0.06$.

```figure
stop
One step, measured two ways, against one threshold. Its L2 norm is below the threshold and its L1 norm is above it.
```

The L2 norm is $\sqrt{0.0009 + 0.0016} = 0.05$, so the L2 test stops the loop. The L1 norm is $0.03 + 0.04 = 0.07$, so the L1 test runs it once more. Since the L1 norm is never the smaller one, an L1 test with the same $\epsilon$ never stops earlier than the L2 test. Either norm gives a working test. The threshold has to be chosen for the norm in use, and with $k$ parameters the two can differ by a factor of up to $\sqrt{k}$.

### MAE and RMSE as norms of the residuals

The five residuals in [Scoring a regression model](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/07-scoring-a-regression-model/) are $+1$, $-2$, $0$, $+2$ and $-1$. As a vector of $n = 5$ entries:

| | Working | Value |
| --- | --- | --- |
| L1 norm | 1 + 2 + 0 + 2 + 1 | 6 |
| MAE | 6 / 5 | 1.2 |
| L2 norm | root of (1 + 4 + 0 + 4 + 1) | 3.16 |
| RMSE | 3.16 / root of 5 | 1.41 |

The mean absolute error is the L1 norm divided by $n$, and the root mean squared error is the L2 norm divided by $\sqrt{n}$. That page states that the RMSE is never smaller than the MAE. The reason is the second rule of this page, $\|v\|_1 \le \sqrt{n} \, \|v\|_2$. Dividing both sides by $n$ gives

$$
\frac{\|v\|_1}{n} \le \frac{\|v\|_2}{\sqrt{n}}
$$

whose left side is the MAE and whose right side is the RMSE. On these numbers: $6 \le \sqrt{5} \times 3.16 = 7.07$, and dividing by 5 gives $1.2 \le 1.41$. The two scores are equal only when every miss has the same size, which is the case where that rule holds with equality, as shown above for any number of entries.

## Why the diamond's corners give lasso its zeros

Ridge regression adds the squared L2 norm of the weights to the cost and lasso adds their L1 norm. Lasso sets some weights to exactly 0 and ridge does not. [Lasso, elastic net, and choosing a penalty](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/) explains this through the slope of the penalty on one weight. The circle and the diamond explain it as a picture of two weights at once.

The example is the four deliveries of that page. The distance $x_1$ is $+1$ for a long trip and $-1$ for a short one, and the van $x_2$ is $+1$ for van B and $-1$ for van A. The target $y$ is in minutes, and $\hat{y}$ is the prediction of the fit with no penalty, $h_\theta(x) = 10 + 4x_1 + 1x_2$.

| Distance | Van | Minutes | Predicted |
| --- | --- | --- | --- |
| +1 | +1 | 16 | 15 |
| +1 | -1 | 12 | 13 |
| -1 | +1 | 6 | 7 |
| -1 | -1 | 6 | 5 |

So with no penalty the fit is best at the weights $\theta_1 = 4$ for the distance and $\theta_2 = 1$ for the van, with the intercept $\theta_0 = 10$. For this data the fit part of the cost depends only on the straight-line distance from $(\theta_1, \theta_2)$ to $(4, 1)$, as worked out below the figure. So all the weights at one distance from $(4, 1)$ fit equally well, and the contour lines of the fit ([Finding the lowest point](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/01-finding-the-lowest-point/)) are rings around that point.

A penalty can be read as a budget. For each strength $\lambda$, the weights that the penalised cost settles on are also the weights with the lowest fit cost among all weights whose penalty stays within some limit. To see why, write the penalised cost as $J_{fit}(\theta) + \lambda P(\theta)$, where $P$ is the penalty. Let $\theta^*$ be the weights it settles on, and $c = P(\theta^*)$ their penalty. Take any other weights $\theta$ with $P(\theta) \le c$. Because $\theta^*$ has the lowest penalised cost of all,

$$
\begin{aligned}
J_{fit}(\theta) + \lambda P(\theta) &\ge J_{fit}(\theta^*) + \lambda c \\
J_{fit}(\theta) &\ge J_{fit}(\theta^*) \\
&\quad + \lambda \left( c - P(\theta) \right) \\
&\ge J_{fit}(\theta^*)
\end{aligned}
$$

The last step uses $\lambda \ge 0$ and $P(\theta) \le c$, so the bracket is 0 or more. No weights within the limit fit better than $\theta^*$. For lasso the limit is on the L1 norm. For ridge, $P$ is half the squared L2 norm, and a limit $\frac{1}{2} \|\theta\|_2^2 \le c$ allows exactly the weights with $\|\theta\|_2 \le \sqrt{2c}$: the square and the norm mark out the same circle.

For the deliveries, lasso at $\lambda = 2$ gives the weights $(2, 0)$, whose L1 norm is 2 (it moves each weight towards 0 by $\lambda$, the rule of that page). At $\lambda = 1$ it gives $(3, 0)$, with an L1 norm of 3, so here a larger $\lambda$ means a tighter limit. For $\lambda = 2$ the question becomes: of all the weights with a norm of at most 2, which pair fits best. The weights allowed are the inside of a diamond for L1 and of a circle for L2. The best fit, $(4, 1)$, is outside both, so the answer is where the smallest ring that reaches the shape touches it.

```figure
rings
The distance weight runs across and the van weight up. The cross is the best fit with no penalty, and the rings are weights that fit equally well. The first ring to reach the diamond meets it at a corner, on the axis. The first ring to reach the circle meets it off the axis.
```

The rings come from the fit part of the cost in the lasso post, with $n = 4$ rows:

$$
J_{fit}(\theta) = \frac{1}{2n} \sum_{i=1}^{n} \left( h_\theta(x^{(i)}) - y^{(i)} \right)^2
$$

Write each parameter as its best value plus a change: $\theta_0 = 10 + \delta_0$, $\theta_1 = 4 + \delta_1$ and $\theta_2 = 1 + \delta_2$. Let $r^{(i)} = y^{(i)} - \hat{y}^{(i)}$ be the residual of the best fit on row $i$: $+1$, $-1$, $-1$ and $+1$ from the table. Dropping the row marks $(i)$ to keep the lines short, the prediction on a row is

$$
h_\theta(x) = \hat{y} + \delta_0 + \delta_1 x_1 + \delta_2 x_2
$$

and, with $y = \hat{y} + r$, the miss on the row is

$$
h_\theta(x) - y = \left( \delta_0 + \delta_1 x_1 + \delta_2 x_2 \right) - r
$$

Squaring with $(p - q)^2 = p^2 - 2pq + q^2$ and adding over the rows gives three sums:

$$
\begin{aligned}
& \sum \left( h_\theta(x) - y \right)^2 \\
&= \sum \left( \delta_0 + \delta_1 x_1 + \delta_2 x_2 \right)^2 \\
&\quad - 2 \sum r \left( \delta_0 + \delta_1 x_1 + \delta_2 x_2 \right) \\
&\quad + \sum r^2
\end{aligned}
$$

Each of the three is worked from the table.

- **The last sum** is $1 + 1 + 1 + 1 = 4$.
- **The middle sum** is 0. It is $\delta_0 \sum r + \delta_1 \sum r \, x_1 + \delta_2 \sum r \, x_2$, and the three sums are $1 - 1 - 1 + 1 = 0$, $1 - 1 + 1 - 1 = 0$ and $1 + 1 - 1 - 1 = 0$. This is no accident of the numbers: at the best fit the slope of the cost in each parameter is 0, and that slope is $-\frac{1}{n}$ times one of these sums ([The gradient, worked out, and the full algorithm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/)).
- **The first sum** multiplies out to $\delta_0^2 \sum 1 + \delta_1^2 \sum x_1^2 + \delta_2^2 \sum x_2^2$ plus the cross terms $2\delta_0\delta_1 \sum x_1$, $2\delta_0\delta_2 \sum x_2$ and $2\delta_1\delta_2 \sum x_1 x_2$. Every entry of a feature is $+1$ or $-1$, so each sum of squares is 4. Each feature column adds to 0, and $\sum x_1 x_2 = 1 - 1 - 1 + 1 = 0$, so every cross term is 0. The first sum is $4\delta_0^2 + 4\delta_1^2 + 4\delta_2^2$.

Dividing by $2n = 8$:

$$
J_{fit}(\theta) = 0.5 + \frac{1}{2} \left( \delta_0^2 + \delta_1^2 + \delta_2^2 \right)
$$

The intercept is not penalised, so whatever the two weights are, the cost is lowest with $\delta_0 = 0$: in every fit here the intercept stays at its best value, 10. With $\theta_0 = 10$,

$$
J_{fit}(\theta) = J_{min} + \frac{1}{2} \left[ (\theta_1 - 4)^2 + (\theta_2 - 1)^2 \right]
$$

where $J_{min} = 0.5$ is the cost at the best point. The bracket is the squared L2 distance from $(\theta_1, \theta_2)$ to $(4, 1)$, which is why the rings are circles. The steps used three facts about the feature columns: each adds to 0, each has a sum of squares equal to $n$, and the two are not correlated ($\sum x_1 x_2 = 0$). Features that are scaled the same way and not correlated give round rings in the same way. With correlated features a cross term stays, and the rings become ellipses.

On the diamond the ring arrives at the corner $(2, 0)$: the van's weight is exactly 0 and the van is out of the model. On the circle it arrives at $(1.94, 0.49)$: the distance weight is nearly the same and the van's weight is small, and not 0. Ridge, which divides both weights by $1 + \lambda$, reaches that point at $\lambda \approx 1.06$. The table checks both by working the bracket of the formula, halved, at several points of the diamond (L1 norm 2) and of the circle (L2 norm 2). A lower number is a better fit.

| Point | On the | Fit cost above lowest |
| --- | --- | --- |
| $(2, 0)$ | diamond | (4 + 1) / 2 = 2.5 |
| $(1.5, 0.5)$ | diamond | (6.25 + 0.25) / 2 = 3.25 |
| $(1, 1)$ | diamond | (9 + 0) / 2 = 4.5 |
| $(1.5, -0.5)$ | diamond | (6.25 + 2.25) / 2 = 4.25 |
| $(2, 0)$ | circle | 2.5 |
| $(1.94, 0.49)$ | circle | (4.24 + 0.26) / 2 = 2.25 |

Among the points of the diamond the corner is the cheapest. Among the points of the circle the corner's place, $(2, 0)$, is beaten by a point just above the axis.

The reason is the shape of the boundary at $(2, 0)$. There the fit wants more of both weights: the distance weight is 2 short of its best value and the van's weight is 1 short.

- **On the diamond the edge leaves the corner at 45 degrees.** Every 0.1 given to the van's weight takes a full 0.1 from the distance weight, because their sizes must still add to 2. The distance weight is the one further from its best value, so the fit loses more than it gains. At $(1.9, 0.1)$ the cost is $(4.41 + 0.81)/2 = 2.61$, up from 2.5. Going the other way, to $(1.9, -0.1)$, is worse still. So the corner wins.
- **On the circle the boundary is vertical at that point.** The first 0.1 given to the van's weight takes only 0.0025 from the distance weight: $\sqrt{4 - 0.01} = 1.9975$. That is the earlier fact that a small entry beside a large one is almost free under L2. At $(1.9975, 0.1)$ the cost is $(4.01 + 0.81)/2 = 2.41$, down from 2.5. So the best point moves off the axis.

A corner is not certain to win. If the best fit were at $(3, 3)$, with both weights equally strong, the ring would meet the diamond in the middle of its edge at $(1, 1)$ and no weight would be 0. With round rings, the corner $(2, 0)$ wins whenever the best fit $(t_1, t_2)$ has $t_1 - 2 \ge |t_2|$: a wedge to the right of the corner that covers a quarter of the plane. The circle meets a ring on the axis only when the best fit is itself exactly on the axis, $t_2 = 0$. So lasso removes a weight whenever its feature is weak enough beside the others, and ridge removes one only by coincidence. This agrees with the rule in the lasso post, that lasso holds a weight at 0 whenever the pull of the fit on it is no stronger than $\lambda$.

With three weights the L1 shape has six corners, each with two weights at 0, and twelve edges, each with one weight at 0. The more weights there are, the more corners and edges stick out for the rings to meet first.

### Where the ring touches each shape, worked out

By the formula, the best fit within a limit is the allowed point closest, in straight-line distance, to the best fit with no penalty, $t = (t_1, t_2)$. Both touching points follow from that.

**The circle.** Take $\|t\|_2 > 2$, so that $t$ is outside the circle, and any weights $\theta$ inside it, with $\|\theta\|_2 = r \le 2$. Then

$$
\begin{aligned}
\|t - \theta\|_2^2 &= \|t\|_2^2 - 2 \sum t_j \theta_j + \|\theta\|_2^2 \\
&\ge \|t\|_2^2 - 2 \, \|t\|_2 \, r + r^2 \\
&= \left( \|t\|_2 - r \right)^2 \\
&\ge \left( \|t\|_2 - 2 \right)^2
\end{aligned}
$$

The first line expands the square as in the triangle inequality. The second uses the Cauchy-Schwarz inequality, $\sum t_j \theta_j \le \|t\|_2 \, \|\theta\|_2$. The last uses $r \le 2 < \|t\|_2$, so $\|t\|_2 - r \ge \|t\|_2 - 2 > 0$. Equality needs $r = 2$ and equality in Cauchy-Schwarz. For two entries that needs $(t_1 \theta_2 - t_2 \theta_1)^2 = 0$, so $\theta$ is a multiple of $t$, and a positive multiple, or the dot product would be negative. The only such point of length 2 is $\theta = 2t / \|t\|_2$, so it is the one closest point. For $t = (4, 1)$, $\|t\|_2 = \sqrt{17} \approx 4.12$ and the point is $(8, 2) / 4.12 = (1.94, 0.49)$, at a distance of $\sqrt{17} - 2 \approx 2.12$ from the best fit. It is a multiple of $t$, so it lies on the axis only when $t$ does, $t_2 = 0$.

**The diamond.** Suppose $t_1 - 2 \ge |t_2|$. Take any weights $\theta$ inside the diamond, $|\theta_1| + |\theta_2| \le 2$, and subtract the squared distance from the corner $(2, 0)$ to $t$ from the squared distance from $\theta$ to $t$:

$$
\begin{aligned}
D = {} & (\theta_1 - t_1)^2 + (\theta_2 - t_2)^2 \\
& - (2 - t_1)^2 - t_2^2 \\
= {} & \theta_1^2 + \theta_2^2 - 4 \\
& + 2 t_1 (2 - \theta_1) - 2 t_2 \theta_2
\end{aligned}
$$

The second line multiplies out the squares and cancels $t_1^2$ and $t_2^2$. Next, a bound on the last term. Inside the diamond $|\theta_2| \le 2 - |\theta_1| \le 2 - \theta_1$, and the assumption gives $|t_2| \le t_1 - 2$. All four of these are 0 or more, so

$$
t_2 \theta_2 \le |t_2| \, |\theta_2| \le (t_1 - 2)(2 - \theta_1)
$$

Putting this into $D$:

$$
\begin{aligned}
D &\ge \theta_1^2 + \theta_2^2 - 4 \\
&\quad + 2 t_1 (2 - \theta_1) - 2 (t_1 - 2)(2 - \theta_1) \\
&= \theta_1^2 + \theta_2^2 - 4 + 4 (2 - \theta_1) \\
&= (\theta_1 - 2)^2 + \theta_2^2
\end{aligned}
$$

This is 0 or more, and 0 only at $\theta = (2, 0)$. So every other point of the diamond is further from $t$ than the corner, and the corner is the best fit within the limit. For $t = (4, 1)$, $t_1 - 2 = 2 \ge 1$.

Outside the wedge the corner loses. Say $t_1 - 2 < t_2$ with $t_2 > 0$ ($t_2 < 0$ is the mirror image). Move from the corner a small amount $s$ along the edge, to $(2 - s, s)$. The squared distance to $t$ changes by

$$
\begin{aligned}
& (2 - s - t_1)^2 + (s - t_2)^2 \\
& - (2 - t_1)^2 - t_2^2 \\
&= 2s (t_1 - 2 - t_2) + 2s^2 \\
&= 2s \left( s - (t_2 - t_1 + 2) \right)
\end{aligned}
$$

which is below 0 for every $s$ above 0 and below $t_2 - t_1 + 2$ (and below 2, so that the point stays on the edge). So a point on the edge is closer than the corner. For $t = (3, 3)$, $t_1 - 2 = 1 < 3$, and the ring meets the edge.

## The slope of each: smooth, or with a corner

Gradient descent needs the slope of whatever it minimises ([Gradient descent: walking down the cost curve](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/03-gradient-descent/)). The slope of a size, with respect to one entry, says how much the size grows when that entry grows a little and the others stay fixed: a [partial derivative](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/). The figure follows the size of the vector $(a, 1)$ as its first entry $a$ changes.

```figure
kink
The size of the vector (a, 1) as a goes from −2 to 2, under three rules. All three are lowest at a = 0, where the size is 1. Only the L1 norm has a sharp corner there.
```

| Rule | Slope for one entry | At (3, 4), entry 1 |
| --- | --- | --- |
| L1 norm | the sign of $v_j$ | $+1$ |
| L2 norm | $v_j$ over the L2 norm | $3/5 = 0.6$ |
| L2 squared | $2 v_j$ | 6 |

Here $v_j$ is the entry whose slope is wanted.

Each can be checked by moving the first entry from 3 to 3.01 while the second stays at 4. The slope is the change in the size divided by 0.01.

| Rule | At 3 | At 3.01 | Slope |
| --- | --- | --- | --- |
| L1 | 7 | 7.01 | 1 |
| L2 | 5 | 5.006 | 0.6 |
| L2 squared | 25 | 25.06 | 6 |

**The L1 norm has a constant slope and a corner.** Growing a positive entry by 0.01 grows the sum by 0.01 whatever the entry's size, so the slope is $+1$ for a positive entry and $-1$ for a negative one. At 0 the two sides disagree, so the curve has a corner there and no slope. Each entry has its own corner, wherever that entry is 0, whatever the other entries are: in the figure the other entry is 1 and the corner is still there.

**The squared L2 norm is smooth everywhere, with a slope in proportion to the entry.** The slope of $v_j^2$ is $2 v_j$, which fades to 0 as the entry does. Ridge writes its penalty with a half in front, $\frac{\lambda}{2} \theta_j^2$, so that this 2 cancels and the slope is $\lambda \theta_j$.

**The L2 norm itself is smooth except at the zero vector.** It is the square root of the sum of squares $S$. By the chain rule ([The gradient, worked out, and the full algorithm](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/04-the-gradient-and-the-full-algorithm/)), its slope for one entry is the slope of the root, $1 / (2\sqrt{S})$, times the slope of $S$, which is $2 v_j$. That gives $v_j / \sqrt{S}$, the entry over the L2 norm. Its slopes at $(3, 4)$ are $(0.6, 0.8)$, the vector divided by its own length. In the figure it is rounded at $a = 0$ because the other entry is 1. It has a corner only where every entry is 0 together.

These slopes explain the behaviour of the two penalties in gradient descent, which the lasso post works through. The squared L2 penalty pushes each weight towards 0 in proportion to the weight, so the push fades as the weight shrinks and the weight never arrives at 0. The L1 penalty has no slope at 0, and the sign function fills that gap with 0. With it, the L1 penalty pushes every weight towards 0 by the same fixed amount each step, however small the weight, so a weak weight reaches 0 within a few steps. A fixed step can also jump over 0, and plain gradient descent then hops back and forth across it, landing on exactly 0 only by chance. What is exact is the lowest point of the cost: it can sit at a weight of exactly 0, at the corner, and a method that solves for one weight at a time puts the weight there. That is how scikit-learn's `Lasso` fits the model.

## Squared L2 against L2

The cost $J$, the mean squared error and the ridge penalty all use the L2 norm squared, written $\|v\|_2^2$: the sum of the squares with the root left off. The two are easy to mix up, and they differ in ways that matter.

| | L2 norm | L2 squared |
| --- | --- | --- |
| Of $(3, 4)$ | 5 | 25 |
| Of $(6, 8)$ | 10 | 100 |
| Units | as the entries | squared |
| A norm | yes | no |
| Smooth at zero | no | yes |

- **Doubling the vector doubles the L2 norm and multiplies its square by 4.** That breaks property 2, so the square is not a norm. It breaks the triangle inequality too: $(3, 4)$ added to itself is $(6, 8)$, whose squared norm is 100, more than $25 + 25$.
- **The units differ.** If the entries are minutes, the L2 norm is in minutes and its square in minutes squared, which is why the RMSE takes the root again before a person reads it.
- **They always agree on which of two vectors is larger.** Neither is negative, so a larger norm means a larger square. The nearest neighbour by squared distance is the nearest neighbour by distance, and the weights that minimise one minimise the other. The stopping test $\|v\|_2 < 0.05$ is the same test as $\|v\|_2^2 < 0.0025$, with no root to compute.
- **The square is easier to minimise.** It has no root, it is smooth at zero, and it is a plain sum with one term per entry, so the slope for one entry involves only that entry. That is what keeps the gradient of the cost a simple average over the rows, and what gives linear regression a formula for its best weights ([The closed form solution](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/02-the-closed-form-solution/)).

So the L2 norm is used where a size has to be read or compared with a threshold, and its square where something has to be minimised.

## The family: L-infinity and the general p

```figure
family
The vectors of size 1 under three norms. The diamond is inside the circle, and the circle is inside the square.
```

L1 and L2 are two members of one family. For a number $p$ of 1 or more, the **Lp norm** raises the size of each entry to the power $p$, adds, and takes the $p$-th root:

$$
\|v\|_p = \left( |v_1|^p + |v_2|^p + \ldots + |v_k|^p \right)^{1/p}
$$

With $p = 1$ this is the L1 norm and with $p = 2$ the L2 norm. The higher the power, the more the largest entry dominates the sum, as squaring already showed.

| Power | Norm of (3, 4) |
| --- | --- |
| 1 | $3 + 4 = 7$ |
| 2 | $\sqrt{9 + 16} = 5$ |
| 3 | $\sqrt[3]{27 + 64} \approx 4.50$ |
| 4 | $\sqrt[4]{81 + 256} \approx 4.28$ |
| 10 | $\approx 4.02$ |
| $\infty$ | 4 |

In the table the value comes down towards the largest entry as $p$ grows, and it never goes below it. Call the largest size $M$. One of the $k$ terms in the sum is $M^p$ and none is larger, so

$$
M^p \le |v_1|^p + \ldots + |v_k|^p \le k \, M^p
$$

Taking the $p$-th root of each part gives $M \le \|v\|_p \le k^{1/p} M$. As $p$ grows, $k^{1/p}$ comes down to 1: for $k = 2$ it is 1.41 at $p = 2$, 1.07 at $p = 10$ and 1.007 at $p = 100$. So $\|v\|_p$ is squeezed down to $M$. The limit is the **L-infinity norm**, also called the max norm: the size of the largest entry.

$$
\|v\|_\infty = \max \left( |v_1|, |v_2|, \ldots, |v_k| \right)
$$

Its vectors of size 1 form a square, since $(1, 1)$, $(1, 0.3)$ and $(-0.2, 1)$ all have a largest entry of 1. On a list of residuals it is the worst single miss, which is the right size when one bad case is what counts. The distance built on it is called the Chebyshev distance.

The L-infinity norm is never larger than the L2 norm, because the largest square is one of the terms under the root: for $(3, 4)$, $16 \le 25$, so $4 \le 5$. The three norms are therefore in order for every vector, which is why the three shapes nest:

$$
\|v\|_\infty \le \|v\|_2 \le \|v\|_1
$$

Two relatives are not norms. A power $p$ below 1 breaks the triangle inequality: with $p = 1/2$, $(1, 0)$ and $(0, 1)$ each have size 1, and their sum $(1, 1)$ has size $(1 + 1)^2 = 4$, more than $1 + 1$. And the count of entries that are not 0, often written L0, breaks the scaling property, as shown earlier. That count is what a sparse model, one with many weights at 0, keeps small. It has no slope to follow, so lasso uses the L1 norm in its place.

## Questions of the kind asked in interviews

Each question is followed by a short answer that can be said aloud, with the section that holds the reasoning.

1. **What are the L1 and L2 norms?** Both give a vector one number for its size. L1 is the sum of the absolute values of the entries, the distance along a grid. L2 is the square root of the sum of the squares, the straight-line distance. For $(3, 4)$ they are 7 and 5.
2. **Which is larger?** L1 is never smaller than L2, and at most $\sqrt{k}$ times L2 for $k$ entries. They are equal when at most one entry is not 0, and furthest apart when all entries have the same size.
3. **Why does L1 regularization give sparse weights, with many at 0, when L2 does not?** In the picture, the set of weights with a fixed L1 norm is a diamond with corners on the axes, and the rings of the fit usually meet it at a corner, where a weight is 0. A fixed L2 norm is a circle with no corners. In terms of slope, the L1 penalty pushes every weight towards 0 by the same amount however small it is, and the squared L2 penalty pushes in proportion to the weight, so its push fades before the weight reaches 0.
4. **When is each penalty preferred?** L2 (ridge) when the aim is to hold overfitting down and most features carry some signal. L1 (lasso) when choosing features and a model that is easy to read come first, because it removes features. When features are strongly correlated, elastic net, which adds both penalties ([Lasso, elastic net, and choosing a penalty](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/02-lasso-elastic-net-and-choosing/)), mixes the two.
5. **Why is the mean absolute error less affected by outliers than the root mean squared error?** MAE is built on the L1 norm, where a miss counts in proportion to its size. RMSE is built on the L2 norm, where a miss is squared first, so one large miss supplies most of the total.
6. **Why is the cost built on squares and not on absolute values?** The squared L2 norm is smooth, with a slope everywhere, so gradient descent works on it without special cases, and it has a closed form solution. The absolute value has a corner at 0.
7. **Why is lasso harder to fit than ridge?** The L1 norm has no slope where a weight is 0, which is where lasso wants its weights to end. The sign function fills the missing slope, but a fixed step then hops back and forth across 0, so lasso is usually fitted by solving for one weight at a time.
8. **Is the squared L2 norm a norm?** No. Doubling a vector multiplies it by 4, and a norm must double.
9. **What is the L-infinity norm?** The size of the largest entry. It is the limit of the Lp norms as $p$ grows, and its vectors of size 1 form a square.
10. **Why are features scaled before a distance or a penalty is used?** A norm adds up entries as they are. A column in large units, such as income in rupees beside age in years, supplies nearly the whole norm, so the distance or the penalty would follow that one column ([Feature scaling](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/06-feature-scaling/)).
11. **Which values minimise the two?** The median minimises the sum of absolute gaps to a list of odd length (for an even length, any value between the two middle ones does), and the mean minimises the sum of squared gaps. That is the same difference in how each treats one large value.

## What to remember

- A norm gives a vector one number for its size. L1 adds the absolute values of the entries. L2 squares, adds and takes the root.
- For $(3, 4)$: L1 is 7, L2 is 5, L-infinity is 4.
- $\|v\|_2 \le \|v\|_1 \le \sqrt{k} \, \|v\|_2$. Equal on an axis, furthest apart when all entries are the same size.
- The vectors of one size form a circle under L2 and a diamond under L1. The diamond has corners on the axes.
- L2 lets a large entry dominate and hardly notices a small one. L1 counts every entry in proportion.
- The corners of the diamond, and the constant slope of the absolute value, are two views of why lasso sets weights to exactly 0.
- The squared L2 norm is smooth and has no root, so it is the one used for minimising. Doubling a vector multiplies it by 4, so it fails the scaling property of a norm.

## Test yourself

1. Give the L1, L2 and L-infinity norms of $(-6, 8)$ and of $(2, 3, 6)$.
2. A vector has four entries and an L2 norm of 3. Give the smallest and the largest value its L1 norm can have, and a vector for each.
3. Show, with the expansion of $(|a| + |b|)^2$, that the L1 norm of $(5, 12)$ is larger than its L2 norm, and say which term makes the difference.
4. Draw from memory the unit circle and the unit diamond on one pair of axes. Mark a point where the two norms are equal, and a point on the diamond where they differ most.
5. A model's residuals on four rows are $2, -2, 2, -2$. A second model's are $0, 0, 0, 8$. Give the MAE and the RMSE of each, and say which norm separates the two models.
6. An iteration of gradient descent moves the parameters from $(4.0, 2.0)$ to $(3.94, 2.08)$, and $\epsilon = 0.12$. Decide whether the loop stops under the L2 test, and under an L1 test with the same $\epsilon$.
7. A team has 300 features and believes about 20 of them matter. Another team has 12 features that all carry some signal, and a model that overfits. Say which penalty fits each, and why.
8. With no penalty the best weights are $(3, 0.5)$, and the rings of the fit are round. Give the weights with the best fit among those with an L1 norm of at most 2.

> **Answers.**
>
> 1. For $(-6, 8)$: L1 is $6 + 8 = 14$, L2 is $\sqrt{36 + 64} = 10$, L-infinity is 8. For $(2, 3, 6)$: L1 is 11, L2 is $\sqrt{4 + 9 + 36} = 7$, L-infinity is 6.
> 2. The smallest is 3, when one entry holds everything, as in $(3, 0, 0, 0)$. The largest is $\sqrt{4} \times 3 = 6$, when all entries have the same size, as in $(1.5, 1.5, 1.5, 1.5)$, whose L2 norm is $\sqrt{4 \times 2.25} = 3$.
> 3. The L1 norm is 17, and $17^2 = 289$. The expansion gives the squares, $25 + 144 = 169$, plus the product term, $2 \times 5 \times 12 = 120$. The L2 norm squared is the 169 alone, so L2 is 13. The term $2|a||b| = 120$ makes the difference.
> 4. A circle of radius 1 with a square standing on its corner inside it, touching the circle at $(1, 0)$, $(0, 1)$, $(-1, 0)$ and $(0, -1)$. The norms are equal at any of those four points. They differ most at the middle of an edge, such as $(0.5, 0.5)$, where L1 is 1 and L2 is 0.71.
> 5. First model: MAE is $8 / 4 = 2$ and RMSE is $\sqrt{16 / 4} = 2$. Second model: MAE is $8 / 4 = 2$ and RMSE is $\sqrt{64 / 4} = 4$. The L1 norm is 8 for both, so the MAE cannot separate them. The L2 norm is 4 against 8, so the RMSE does.
> 6. The step is $(-0.06, 0.08)$. Its L2 norm is $\sqrt{0.0036 + 0.0064} = 0.1$, below 0.12, so the L2 test stops the loop. Its L1 norm is $0.06 + 0.08 = 0.14$, above 0.12, so the L1 test goes on.
> 7. The first team wants lasso (L1): it sets the weights of features that do not help to exactly 0, which selects features and leaves a model that can be read. The second wants ridge (L2): every feature helps, so none should be removed, and shrinking all the weights holds the overfitting down.
> 8. $(2, 0)$. The best fit is to the right of the corner $(2, 0)$ and inside the wedge, since $3 - 2 = 1 \ge 0.5$, so the first ring to reach the diamond meets it at that corner. As a check, the neighbour $(1.9, 0.1)$ on the edge is further from $(3, 0.5)$: $\sqrt{1.21 + 0.16} = 1.17$ against $\sqrt{1 + 0.25} = 1.12$.

## Figures

```html figure=two
<svg viewBox="0 0 300 236" role="img" aria-label="The vector (3, 4) drawn from a start point: 3 across and 4 up. The straight line from start to end is 5 long, the L2 norm. The route along the two dashed legs is 3 plus 4, 7 long, the L1 norm.">
  <style>.two-end { fill: var(--accent); } .two-start { fill: var(--bg); stroke: var(--fg); } .two-dash { stroke-dasharray: 4 3; stroke: var(--fg); } .two-tick { stroke: var(--fg); }</style>
  <path class="fig-line two-dash" d="M20 208 H152 V32"/>
  <path class="fig-line two-tick" d="M64 205 V211 M108 205 V211 M149 164 H155 M149 120 H155 M149 76 H155"/>
  <path class="fig-line fig-focus" d="M20 208 L152 32"/>
  <circle class="two-start" cx="20" cy="208" r="4"/>
  <circle class="two-end" cx="152" cy="32" r="4.5"/>
  <text class="fig-text" x="84" y="106" text-anchor="end">L2 norm: 5</text>
  <text class="fig-note" x="162" y="36">(3, 4)</text>
  <text class="fig-note" x="162" y="110">4 up</text>
  <text class="fig-text" x="162" y="150">L1 norm: 3 + 4 = 7</text>
  <text class="fig-note" x="86" y="226" text-anchor="middle">3 across</text>
</svg>
```

```html figure=pyth
<svg viewBox="0 0 300 262" role="img" aria-label="A right-angled triangle with sides 3 and 4. A square of 9 cells sits on the side of 3, a square of 16 cells on the side of 4, and a tilted square of 25 cells on the long side. 9 plus 16 is 25, so the long side is 5.">
  <style>.pyth-tri { fill: var(--surface); stroke: var(--fg); }</style>
  <path class="fig-line" d="M117 164 L117 230 M117 164 L183 164 M139 164 L139 230 M117 186 L183 186 M161 164 L161 230 M117 208 L183 208 M183 164 L183 230 M117 230 L183 230"/>
  <path class="fig-line" d="M183 164 L183 76 M183 164 L271 164 M205 164 L205 76 M183 142 L271 142 M227 164 L227 76 M183 120 L271 120 M249 164 L249 76 M183 98 L271 98 M271 164 L271 76 M183 76 L271 76"/>
  <path class="fig-line" d="M117 164 L183 76 M117 164 L29 98 M99.4 150.8 L165.4 62.8 M130.2 146.4 L42.2 80.4 M81.8 137.6 L147.8 49.6 M143.4 128.8 L55.4 62.8 M64.2 124.4 L130.2 36.4 M156.6 111.2 L68.6 45.2 M46.6 111.2 L112.6 23.2 M169.8 93.6 L81.8 27.6 M29 98 L95 10 M183 76 L95 10"/>
  <path class="pyth-tri" d="M117 164 L183 164 L183 76 Z"/>
  <path class="fig-line fig-focus" d="M117 164 L183 76"/>
  <text class="fig-text" x="155" y="159" text-anchor="middle">3</text>
  <text class="fig-text" x="177" y="128" text-anchor="end">4</text>
  <text class="fig-note" x="109" y="202" text-anchor="end">9 cells</text>
  <text class="fig-note" x="227" y="180" text-anchor="middle">16 cells</text>
  <text class="fig-note" x="10" y="34">25 cells</text>
  <text class="fig-text" x="150" y="252" text-anchor="middle">9 + 16 = 25, and the root of 25 is 5</text>
</svg>
```

```html figure=routes
<svg viewBox="0 0 300 138" role="img" aria-label="The same street grid three times, with three routes from the start to the point 3 across and 4 up: across first, up first, and in steps. Each route is 7 blocks long.">
  <style>.routes-end { fill: var(--accent); } .routes-start { fill: var(--bg); stroke: var(--fg); }</style>
  <path class="fig-line" d="M30 108 V28 M50 108 V28 M70 108 V28 M90 108 V28 M30 108 H90 M30 88 H90 M30 68 H90 M30 48 H90 M30 28 H90"/>
  <path class="fig-line fig-focus" d="M30 108 L90 108 L90 28"/>
  <circle class="routes-start" cx="30" cy="108" r="3.5"/>
  <circle class="routes-end" cx="90" cy="28" r="4"/>
  <text class="fig-note" x="60" y="16" text-anchor="middle">across first</text>
  <text class="fig-text" x="60" y="128" text-anchor="middle">3 + 4 = 7</text>
  <path class="fig-line" d="M120 108 V28 M140 108 V28 M160 108 V28 M180 108 V28 M120 108 H180 M120 88 H180 M120 68 H180 M120 48 H180 M120 28 H180"/>
  <path class="fig-line fig-focus" d="M120 108 L120 28 L180 28"/>
  <circle class="routes-start" cx="120" cy="108" r="3.5"/>
  <circle class="routes-end" cx="180" cy="28" r="4"/>
  <text class="fig-note" x="150" y="16" text-anchor="middle">up first</text>
  <text class="fig-text" x="150" y="128" text-anchor="middle">4 + 3 = 7</text>
  <path class="fig-line" d="M210 108 V28 M230 108 V28 M250 108 V28 M270 108 V28 M210 108 H270 M210 88 H270 M210 68 H270 M210 48 H270 M210 28 H270"/>
  <path class="fig-line fig-focus" d="M210 108 L230 108 L230 88 L250 88 L250 48 L270 48 L270 28"/>
  <circle class="routes-start" cx="210" cy="108" r="3.5"/>
  <circle class="routes-end" cx="270" cy="28" r="4"/>
  <text class="fig-note" x="240" y="16" text-anchor="middle">in steps</text>
  <text class="fig-text" x="240" y="128" text-anchor="middle">also 7</text>
</svg>
```

```html figure=multi
<svg viewBox="0 0 300 168" role="img" aria-label="Three vectors on the same scale. (5, 0) lies along one axis: L1 is 5 and L2 is 5. (3, 4): L1 is 7 and L2 is 5. (1, 1): L1 is 2 and L2 is 1.41.">
  <style>.multi-end { fill: var(--accent); } .multi-start { fill: var(--bg); stroke: var(--fg); } .multi-dash { stroke-dasharray: 3 3; stroke: var(--fg); }</style>
  <path class="fig-line" d="M22 104 H92 M22 104 V34 M36 104 V107 M19 90 H22 M50 104 V107 M19 76 H22 M64 104 V107 M19 62 H22 M78 104 V107 M19 48 H22 M92 104 V107 M19 34 H22"/>
  <path class="fig-line fig-focus" d="M22 104 L92 104"/>
  <circle class="multi-start" cx="22" cy="104" r="3"/>
  <circle class="multi-end" cx="92" cy="104" r="3.5"/>
  <text class="fig-note" x="57" y="18" text-anchor="middle">(5, 0)</text>
  <text class="fig-note" x="57" y="126" text-anchor="middle">L1: 5</text>
  <text class="fig-note" x="57" y="141" text-anchor="middle">L2: 5</text>
  <text class="fig-text" x="57" y="158" text-anchor="middle">equal</text>
  <path class="fig-line" d="M115 104 H185 M115 104 V34 M129 104 V107 M112 90 H115 M143 104 V107 M112 76 H115 M157 104 V107 M112 62 H115 M171 104 V107 M112 48 H115 M185 104 V107 M112 34 H115"/>
  <path class="fig-line multi-dash" d="M115 104 H157 V48"/>
  <path class="fig-line fig-focus" d="M115 104 L157 48"/>
  <circle class="multi-start" cx="115" cy="104" r="3"/>
  <circle class="multi-end" cx="157" cy="48" r="3.5"/>
  <text class="fig-note" x="150" y="18" text-anchor="middle">(3, 4)</text>
  <text class="fig-note" x="150" y="126" text-anchor="middle">L1: 7</text>
  <text class="fig-note" x="150" y="141" text-anchor="middle">L2: 5</text>
  <text class="fig-text" x="150" y="158" text-anchor="middle">L1 larger</text>
  <path class="fig-line" d="M208 104 H278 M208 104 V34 M222 104 V107 M205 90 H208 M236 104 V107 M205 76 H208 M250 104 V107 M205 62 H208 M264 104 V107 M205 48 H208 M278 104 V107 M205 34 H208"/>
  <path class="fig-line multi-dash" d="M208 104 H222 V90"/>
  <path class="fig-line fig-focus" d="M208 104 L222 90"/>
  <circle class="multi-start" cx="208" cy="104" r="3"/>
  <circle class="multi-end" cx="222" cy="90" r="3.5"/>
  <text class="fig-note" x="243" y="18" text-anchor="middle">(1, 1)</text>
  <text class="fig-note" x="243" y="126" text-anchor="middle">L1: 2</text>
  <text class="fig-note" x="243" y="141" text-anchor="middle">L2: 1.41</text>
  <text class="fig-text" x="243" y="158" text-anchor="middle">L1 larger</text>
</svg>
```

```html figure=unit
<svg viewBox="0 0 300 196" role="img" aria-label="A circle of radius 1 and, inside it, a diamond whose corners are at 1 on each axis. The point (0.6, 0.8) is on the circle: its L2 norm is 1 and its L1 norm 1.4. The point (0.5, 0.5) is on the diamond: its L1 norm is 1 and its L2 norm 0.71. The point (1, 0) is on both.">
  <style>.unit-circle { fill: none; stroke: var(--fg); } .unit-diamond { fill: var(--surface); stroke: var(--accent); } .unit-dot { fill: var(--fg); }</style>
  <path class="fig-line" d="M8 100 H180 M92 16 V184"/>
  <path class="unit-diamond" d="M168 100 L92 24 L16 100 L92 176 Z"/>
  <path class="fig-line" d="M8 100 H180 M92 16 V184"/>
  <circle class="unit-circle" cx="92" cy="100" r="76"/>
  <path class="fig-line" d="M192 20 L143.3 37.2"/>
  <circle class="unit-dot" cx="137.6" cy="39.2" r="3.5"/>
  <text class="fig-text" x="196" y="24">on the circle</text>
  <text class="fig-note" x="196" y="38">(0.6, 0.8)</text>
  <text class="fig-note" x="196" y="52">L2 1, L1 1.4</text>
  <path class="fig-line" d="M192 78 L135.8 63.5"/>
  <circle class="unit-dot" cx="130" cy="62" r="3.5"/>
  <text class="fig-text" x="196" y="82">on the diamond</text>
  <text class="fig-note" x="196" y="96">(0.5, 0.5)</text>
  <text class="fig-note" x="196" y="110">L1 1, L2 0.71</text>
  <path class="fig-line" d="M192 136 L171.3 105"/>
  <circle class="unit-dot" cx="168" cy="100" r="3.5"/>
  <text class="fig-text" x="196" y="140">on both</text>
  <text class="fig-note" x="196" y="154">(1, 0)</text>
  <text class="fig-note" x="196" y="168">L1 1, L2 1</text>
  <text class="fig-note" x="78" y="20" text-anchor="end">1</text>
</svg>
```

```html figure=big
<svg viewBox="0 0 300 150" role="img" aria-label="Three lists of four numbers as bars. (2, 2, 2, 2), (1, 1, 1, 5) and (0, 0, 0, 8) all have an L1 norm of 8. Their L2 norms are 4, 5.29 and 8: the more of the total sits in one entry, the larger the L2 norm.">
  <style>.big-bar { fill: var(--muted); } .big-top { fill: var(--accent); }</style>
  <path class="fig-line" d="M20 104 H94"/>
  <rect class="big-bar" x="24" y="88" width="12" height="16" data-value="2" data-dim="h"/>
  <rect class="big-bar" x="42" y="88" width="12" height="16" data-value="2" data-dim="h"/>
  <rect class="big-bar" x="60" y="88" width="12" height="16" data-value="2" data-dim="h"/>
  <rect class="big-bar" x="78" y="88" width="12" height="16" data-value="2" data-dim="h"/>
  <text class="fig-note" x="57" y="18" text-anchor="middle">(2, 2, 2, 2)</text>
  <text class="fig-note" x="57" y="124" text-anchor="middle">L1: 8</text>
  <text class="fig-text" x="57" y="140" text-anchor="middle">L2: 4</text>
  <path class="fig-line" d="M113 104 H187"/>
  <rect class="big-bar" x="117" y="96" width="12" height="8" data-value="1" data-dim="h"/>
  <rect class="big-bar" x="135" y="96" width="12" height="8" data-value="1" data-dim="h"/>
  <rect class="big-bar" x="153" y="96" width="12" height="8" data-value="1" data-dim="h"/>
  <rect class="big-top" x="171" y="64" width="12" height="40" data-value="5" data-dim="h"/>
  <text class="fig-note" x="150" y="18" text-anchor="middle">(1, 1, 1, 5)</text>
  <text class="fig-note" x="150" y="124" text-anchor="middle">L1: 8</text>
  <text class="fig-text" x="150" y="140" text-anchor="middle">L2: 5.29</text>
  <path class="fig-line" d="M206 104 H280"/>
  <rect class="big-top" x="264" y="40" width="12" height="64" data-value="8" data-dim="h"/>
  <text class="fig-note" x="243" y="18" text-anchor="middle">(0, 0, 0, 8)</text>
  <text class="fig-note" x="243" y="124" text-anchor="middle">L1: 8</text>
  <text class="fig-text" x="243" y="140" text-anchor="middle">L2: 8</text>
</svg>
```

```html figure=tri
<svg viewBox="0 0 300 184" role="img" aria-label="A triangle. From the start, the vector u = (3, 4) is 5 long. From its end, the vector v = (4, −3) is 5 long. The vector u + v = (7, 1) goes straight from the start to the same end point and is 7.07 long, less than 5 plus 5.">
  <style>.tri-end { fill: var(--accent); } .tri-start { fill: var(--bg); stroke: var(--fg); } .tri-mid { fill: var(--fg); } .tri-leg { stroke: var(--fg); }</style>
  <path class="fig-line tri-leg" d="M40 150 L130 30 L250 120"/>
  <path class="fig-line fig-focus" d="M40 150 L250 120"/>
  <circle class="tri-start" cx="40" cy="150" r="4"/>
  <circle class="tri-mid" cx="130" cy="30" r="3.5"/>
  <circle class="tri-end" cx="250" cy="120" r="4.5"/>
  <text class="fig-note" x="74" y="80" text-anchor="end">u = (3, 4)</text>
  <text class="fig-note" x="74" y="94" text-anchor="end">5 long</text>
  <text class="fig-note" x="208" y="62">v = (4, −3)</text>
  <text class="fig-note" x="208" y="76">5 long</text>
  <text class="fig-text" x="150" y="160" text-anchor="middle">u + v = (7, 1)</text>
  <text class="fig-text" x="150" y="174" text-anchor="middle">7.07 long</text>
  <text class="fig-note" x="40" y="172" text-anchor="middle">start</text>
</svg>
```

```html figure=stop
<svg viewBox="0 0 300 108" role="img" aria-label="A number line from 0 to 0.1 with a threshold at 0.06. The L2 norm of the step, 0.05, is below the threshold, where the loop stops. The L1 norm of the same step, 0.07, is above it, where the loop goes on.">
  <style>.stop-eps { stroke-dasharray: 4 3; stroke: var(--fg); }</style>
  <path class="fig-line" d="M30 60 H270 M30 56 V64 M270 56 V64"/>
  <path class="fig-line stop-eps" d="M174 34 V86"/>
  <path class="fig-line fig-focus" d="M150 52 V68"/>
  <path class="fig-line fig-focus" d="M198 52 V68"/>
  <text class="fig-text" x="152" y="44" text-anchor="end">L2: 0.05</text>
  <text class="fig-text" x="196" y="44">L1: 0.07</text>
  <text class="fig-note" x="174" y="100" text-anchor="middle">threshold 0.06</text>
  <text class="fig-note" x="30" y="80" text-anchor="middle">0</text>
  <text class="fig-note" x="270" y="80" text-anchor="middle">0.1</text>
  <text class="fig-note" x="96" y="80" text-anchor="middle">stop</text>
  <text class="fig-note" x="228" y="80" text-anchor="middle">go on</text>
</svg>
```

```html figure=rings
<svg viewBox="0 0 300 404" role="img" aria-label="Two panels with the distance weight across and the van weight up. In both, rings of equal fit cost spread out from a cross at (4, 1). Top: the first ring to reach the diamond of L1 norm 2 meets it at its corner (2, 0), where the van weight is 0. Bottom: the first ring to reach the circle of L2 norm 2 meets it at (1.94, 0.49), where both weights are above 0.">
  <style>.rings-shape { fill: var(--surface); stroke: var(--fg); } .rings-touch { fill: var(--accent); } .rings-cross { stroke: var(--fg); }</style>
  <text class="fig-text" x="14" y="16">L1 norm at most 2: a diamond</text>
  <path class="rings-shape" d="M164 112 L96 44 L28 112 L96 180 Z"/>
  <path class="fig-line" d="M14 112 H286 M96 24 V196 M28 110 V114 M62 110 V114 M130 110 V114 M164 110 V114 M198 110 V114 M232 110 V114 M266 110 V114 M94 180 H98 M94 146 H98 M94 78 H98 M94 44 H98"/>
  <path class="fig-line" d="M273.8 78 L273.8 79.5 L273.7 80.9 L273.6 82.4 L273.4 83.8 L273.2 85.3 L272.9 86.7 L272.6 88.1 L272.2 89.5 L271.8 90.9 L271.3 92.3 L270.8 93.7 L270.2 95 L269.6 96.3 L268.9 97.6 L268.2 98.9 L267.5 100.2 L266.7 101.4 L265.8 102.6 L265 103.7 L264 104.9 L263.1 106 L262.1 107 L261 108.1 L260 109.1 L258.9 110 L257.7 111 L256.6 111.8 L255.4 112.7 L254.2 113.5 L252.9 114.2 L251.6 114.9 L250.3 115.6 L249 116.2 L247.7 116.8 L246.3 117.3 L244.9 117.8 L243.5 118.2 L242.1 118.6 L240.7 118.9 L239.3 119.2 L237.8 119.4 L236.4 119.6 L234.9 119.7 L233.5 119.8 L232 119.8 L230.5 119.8 L229.1 119.7 L227.6 119.6 L226.2 119.4 L224.7 119.2 L223.3 118.9 L221.9 118.6 L220.5 118.2 L219.1 117.8 L217.7 117.3 L216.3 116.8 L215 116.2 L213.7 115.6 L212.4 114.9 L211.1 114.2 L209.8 113.5 L208.6 112.7 L207.4 111.8 L206.3 111 L205.1 110 L204 109.1 L203 108.1 L201.9 107 L200.9 106 L200 104.9 L199 103.7 L198.2 102.6 L197.3 101.4 L196.5 100.2 L195.8 98.9 L195.1 97.6 L194.4 96.3 L193.8 95 L193.2 93.7 L192.7 92.3 L192.2 90.9 L191.8 89.5 L191.4 88.1 L191.1 86.7 L190.8 85.3 L190.6 83.8 L190.4 82.4 L190.3 80.9 L190.2 79.5 L190.2 78 L190.2 76.5 L190.3 75.1 L190.4 73.6 L190.6 72.2 L190.8 70.7 L191.1 69.3 L191.4 67.9 L191.8 66.5 L192.2 65.1 L192.7 63.7 L193.2 62.3 L193.8 61 L194.4 59.7 L195.1 58.4 L195.8 57.1 L196.5 55.8 L197.3 54.6 L198.2 53.4 L199 52.3 L200 51.1 L200.9 50 L201.9 49 L203 47.9 L204 46.9 L205.1 46 L206.3 45 L207.4 44.2 L208.6 43.3 L209.8 42.5 L211.1 41.8 L212.4 41.1 L213.7 40.4 L215 39.8 L216.3 39.2 L217.7 38.7 L219.1 38.2 L220.5 37.8 L221.9 37.4 L223.3 37.1 L224.7 36.8 L226.2 36.6 L227.6 36.4 L229.1 36.3 L230.5 36.2 L232 36.2 L233.5 36.2 L234.9 36.3 L236.4 36.4 L237.8 36.6 L239.3 36.8 L240.7 37.1 L242.1 37.4 L243.5 37.8 L244.9 38.2 L246.3 38.7 L247.7 39.2 L249 39.8 L250.3 40.4 L251.6 41.1 L252.9 41.8 L254.2 42.5 L255.4 43.3 L256.6 44.2 L257.7 45 L258.9 46 L260 46.9 L261 47.9 L262.1 49 L263.1 50 L264 51.1 L265 52.3 L265.8 53.4 L266.7 54.6 L267.5 55.8 L268.2 57.1 L268.9 58.4 L269.6 59.7 L270.2 61 L270.8 62.3 L271.3 63.7 L271.8 65.1 L272.2 66.5 L272.6 67.9 L272.9 69.3 L273.2 70.7 L273.4 72.2 L273.6 73.6 L273.7 75.1 L273.8 76.5 L273.8 78"/>
  <path class="fig-line" d="M285.3 104 L284.4 105.8 L283.4 107.7 L282.3 109.4 L281.2 111.2 L280 112.9 L278.7 114.5 L277.4 116.1 L276.1 117.7 L274.7 119.2 L273.2 120.7 L271.7 122.1 L270.1 123.4 L268.5 124.7 L266.9 126 L265.2 127.2 L263.4 128.3 L261.7 129.4 L259.8 130.4 L258 131.3 L256.1 132.2 L254.2 133 L252.3 133.7 L250.3 134.4 L248.3 135 L246.3 135.5 L244.3 136 L242.3 136.4 L240.3 136.7 L238.2 137 L236.1 137.2 L234.1 137.3 L232 137.3 L229.9 137.3 L227.9 137.2 L225.8 137 L223.7 136.7 L221.7 136.4 L219.7 136 L217.7 135.5 L215.7 135 L213.7 134.4 L211.7 133.7 L209.8 133 L207.9 132.2 L206 131.3 L204.2 130.4 L202.3 129.4 L200.6 128.3 L198.8 127.2 L197.1 126 L195.5 124.7 L193.9 123.4 L192.3 122.1 L190.8 120.7 L189.3 119.2 L187.9 117.7 L186.6 116.1 L185.3 114.5 L184 112.9 L182.8 111.2 L181.7 109.4 L180.6 107.7 L179.6 105.8 L178.7 104 L177.8 102.1 L177 100.2 L176.3 98.3 L175.6 96.3 L175 94.3 L174.5 92.3 L174 90.3 L173.6 88.3 L173.3 86.3 L173 84.2 L172.8 82.1 L172.7 80.1 L172.7 78 L172.7 75.9 L172.8 73.9 L173 71.8 L173.3 69.7 L173.6 67.7 L174 65.7 L174.5 63.7 L175 61.7 L175.6 59.7 L176.3 57.7 L177 55.8 L177.8 53.9 L178.7 52 L179.6 50.2 L180.6 48.3 L181.7 46.6 L182.8 44.8 L184 43.1 L185.3 41.5 L186.6 39.9 L187.9 38.3 L189.3 36.8 L190.8 35.3 L192.3 33.9 L193.9 32.6 L195.5 31.3 L197.1 30 L198.8 28.8 L200.6 27.7 L202.3 26.6 L204.2 25.6 L206 24.7 M258 24.7 L259.8 25.6 L261.7 26.6 L263.4 27.7 L265.2 28.8 L266.9 30 L268.5 31.3 L270.1 32.6 L271.7 33.9 L273.2 35.3 L274.7 36.8 L276.1 38.3 L277.4 39.9 L278.7 41.5 L280 43.1 L281.2 44.8 L282.3 46.6 L283.4 48.3 L284.4 50.2 L285.3 52"/>
  <path class="fig-line fig-focus" d="M284.8 132.7 L282.9 134.5 L280.9 136.2 L278.8 137.9 L276.7 139.5 L274.5 141 L272.3 142.5 L270 143.8 L267.7 145.1 L265.3 146.3 L262.9 147.5 L260.5 148.5 L258 149.4 L255.5 150.3 L253 151.1 L250.4 151.8 L247.8 152.4 L245.2 152.9 L242.6 153.3 L239.9 153.6 L237.3 153.8 L234.7 154 L232 154 L229.3 154 L226.7 153.8 L224.1 153.6 L221.4 153.3 L218.8 152.9 L216.2 152.4 L213.6 151.8 L211 151.1 L208.5 150.3 L206 149.4 L203.5 148.5 L201.1 147.5 L198.7 146.3 L196.3 145.1 L194 143.8 L191.7 142.5 L189.5 141 L187.3 139.5 L185.2 137.9 L183.1 136.2 L181.1 134.5 L179.2 132.7 L177.3 130.8 L175.5 128.9 L173.8 126.9 L172.1 124.8 L170.5 122.7 L169 120.5 L167.5 118.3 L166.2 116 L164.9 113.7 L163.7 111.3 L162.5 108.9 L161.5 106.5 L160.6 104 L159.7 101.5 L158.9 99 L158.2 96.4 L157.6 93.8 L157.1 91.2 L156.7 88.6 L156.4 85.9 L156.2 83.3 L156 80.7 L156 78 L156 75.3 L156.2 72.7 L156.4 70.1 L156.7 67.4 L157.1 64.8 L157.6 62.2 L158.2 59.6 L158.9 57 L159.7 54.5 L160.6 52 L161.5 49.5 L162.5 47.1 L163.7 44.7 L164.9 42.3 L166.2 40 L167.5 37.7 L169 35.5 L170.5 33.3 L172.1 31.2 L173.8 29.1 L175.5 27.1 L177.3 25.2"/>
  <path class="fig-line rings-cross" d="M228 74 L236 82 M228 82 L236 74"/>
  <text class="fig-note" x="232" y="96" text-anchor="middle">(4, 1)</text>
  <path class="fig-line" d="M176 170 L165.4 118.9"/>
  <circle class="rings-touch" cx="164" cy="112" r="4.5"/>
  <text class="fig-text" x="286" y="184" text-anchor="end">meets at (2, 0)</text>
  <text class="fig-text" x="14" y="216">L2 norm at most 2: a circle</text>
  <circle class="rings-shape" cx="96" cy="312" r="68"/>
  <path class="fig-line" d="M14 312 H286 M96 224 V396 M28 310 V314 M62 310 V314 M130 310 V314 M164 310 V314 M198 310 V314 M232 310 V314 M266 310 V314 M94 380 H98 M94 346 H98 M94 278 H98 M94 244 H98"/>
  <path class="fig-line" d="M271.7 278 L271.7 279.4 L271.6 280.8 L271.5 282.1 L271.3 283.5 L271.1 284.9 L270.8 286.3 L270.5 287.6 L270.2 288.9 L269.8 290.3 L269.3 291.6 L268.8 292.9 L268.3 294.1 L267.7 295.4 L267.1 296.6 L266.4 297.9 L265.7 299 L264.9 300.2 L264.1 301.3 L263.3 302.4 L262.4 303.5 L261.5 304.6 L260.6 305.6 L259.6 306.6 L258.6 307.5 L257.5 308.4 L256.4 309.3 L255.3 310.1 L254.2 310.9 L253 311.7 L251.9 312.4 L250.6 313.1 L249.4 313.7 L248.1 314.3 L246.9 314.8 L245.6 315.3 L244.3 315.8 L242.9 316.2 L241.6 316.5 L240.3 316.8 L238.9 317.1 L237.5 317.3 L236.1 317.5 L234.8 317.6 L233.4 317.7 L232 317.7 L230.6 317.7 L229.2 317.6 L227.9 317.5 L226.5 317.3 L225.1 317.1 L223.7 316.8 L222.4 316.5 L221.1 316.2 L219.7 315.8 L218.4 315.3 L217.1 314.8 L215.9 314.3 L214.6 313.7 L213.4 313.1 L212.1 312.4 L211 311.7 L209.8 310.9 L208.7 310.1 L207.6 309.3 L206.5 308.4 L205.4 307.5 L204.4 306.6 L203.4 305.6 L202.5 304.6 L201.6 303.5 L200.7 302.4 L199.9 301.3 L199.1 300.2 L198.3 299 L197.6 297.9 L196.9 296.6 L196.3 295.4 L195.7 294.1 L195.2 292.9 L194.7 291.6 L194.2 290.3 L193.8 288.9 L193.5 287.6 L193.2 286.3 L192.9 284.9 L192.7 283.5 L192.5 282.1 L192.4 280.8 L192.3 279.4 L192.3 278 L192.3 276.6 L192.4 275.2 L192.5 273.9 L192.7 272.5 L192.9 271.1 L193.2 269.7 L193.5 268.4 L193.8 267.1 L194.2 265.7 L194.7 264.4 L195.2 263.1 L195.7 261.9 L196.3 260.6 L196.9 259.4 L197.6 258.1 L198.3 257 L199.1 255.8 L199.9 254.7 L200.7 253.6 L201.6 252.5 L202.5 251.4 L203.4 250.4 L204.4 249.4 L205.4 248.5 L206.5 247.6 L207.6 246.7 L208.7 245.9 L209.8 245.1 L211 244.3 L212.1 243.6 L213.4 242.9 L214.6 242.3 L215.9 241.7 L217.1 241.2 L218.4 240.7 L219.7 240.2 L221.1 239.8 L222.4 239.5 L223.7 239.2 L225.1 238.9 L226.5 238.7 L227.9 238.5 L229.2 238.4 L230.6 238.3 L232 238.3 L233.4 238.3 L234.8 238.4 L236.1 238.5 L237.5 238.7 L238.9 238.9 L240.3 239.2 L241.6 239.5 L242.9 239.8 L244.3 240.2 L245.6 240.7 L246.9 241.2 L248.1 241.7 L249.4 242.3 L250.6 242.9 L251.9 243.6 L253 244.3 L254.2 245.1 L255.3 245.9 L256.4 246.7 L257.5 247.6 L258.6 248.5 L259.6 249.4 L260.6 250.4 L261.5 251.4 L262.4 252.5 L263.3 253.6 L264.1 254.7 L264.9 255.8 L265.7 257 L266.4 258.1 L267.1 259.4 L267.7 260.6 L268.3 261.9 L268.8 263.1 L269.3 264.4 L269.8 265.7 L270.2 267.1 L270.5 268.4 L270.8 269.7 L271.1 271.1 L271.3 272.5 L271.5 273.9 L271.6 275.2 L271.7 276.6 L271.7 278"/>
  <path class="fig-line" d="M285.5 295.4 L284.9 297.3 L284.2 299.1 L283.4 300.9 L282.6 302.7 L281.7 304.4 L280.8 306.2 L279.7 307.8 L278.7 309.5 L277.6 311.1 L276.4 312.7 L275.1 314.2 L273.8 315.7 L272.5 317.1 L271.1 318.5 L269.7 319.8 L268.2 321.1 L266.7 322.4 L265.1 323.6 L263.5 324.7 L261.8 325.7 L260.2 326.8 L258.4 327.7 L256.7 328.6 L254.9 329.4 L253.1 330.2 L251.3 330.9 L249.4 331.5 L247.5 332.1 L245.6 332.6 L243.7 333.1 L241.8 333.4 L239.8 333.8 L237.9 334 L235.9 334.2 L234 334.3 L232 334.3 L230 334.3 L228.1 334.2 L226.1 334 L224.2 333.8 L222.2 333.4 L220.3 333.1 L218.4 332.6 L216.5 332.1 L214.6 331.5 L212.7 330.9 L210.9 330.2 L209.1 329.4 L207.3 328.6 L205.6 327.7 L203.8 326.8 L202.2 325.7 L200.5 324.7 L198.9 323.6 L197.3 322.4 L195.8 321.1 L194.3 319.8 L192.9 318.5 L191.5 317.1 L190.2 315.7 L188.9 314.2 L187.6 312.7 L186.4 311.1 L185.3 309.5 L184.3 307.8 L183.2 306.2 L182.3 304.4 L181.4 302.7 L180.6 300.9 L179.8 299.1 L179.1 297.3 L178.5 295.4 L177.9 293.5 L177.4 291.6 L176.9 289.7 L176.6 287.8 L176.2 285.8 L176 283.9 L175.8 281.9 L175.7 280 L175.7 278 L175.7 276 L175.8 274.1 L176 272.1 L176.2 270.2 L176.6 268.2 L176.9 266.3 L177.4 264.4 L177.9 262.5 L178.5 260.6 L179.1 258.7 L179.8 256.9 L180.6 255.1 L181.4 253.3 L182.3 251.6 L183.2 249.8 L184.3 248.2 L185.3 246.5 L186.4 244.9 L187.6 243.3 L188.9 241.8 L190.2 240.3 L191.5 238.9 L192.9 237.5 L194.3 236.2 L195.8 234.9 L197.3 233.6 L198.9 232.4 L200.5 231.3 L202.2 230.3 L203.8 229.2 L205.6 228.3 L207.3 227.4 L209.1 226.6 L210.9 225.8 L212.7 225.1 L214.6 224.5 M249.4 224.5 L251.3 225.1 L253.1 225.8 L254.9 226.6 L256.7 227.4 L258.4 228.3 L260.2 229.2 L261.8 230.3 L263.5 231.3 L265.1 232.4 L266.7 233.6 L268.2 234.9 L269.7 236.2 L271.1 237.5 L272.5 238.9 L273.8 240.3 L275.1 241.8 L276.4 243.3 L277.6 244.9 L278.7 246.5 L279.7 248.2 L280.8 249.8 L281.7 251.6 L282.6 253.3 L283.4 255.1 L284.2 256.9 L284.9 258.7 L285.5 260.6"/>
  <path class="fig-line fig-focus" d="M285.6 326.3 L283.9 328.1 L282.1 329.9 L280.3 331.6 L278.4 333.3 L276.4 334.9 L274.4 336.4 L272.4 337.8 L270.3 339.2 L268.1 340.5 L265.9 341.7 L263.6 342.9 L261.4 343.9 L259 344.9 L256.7 345.8 L254.3 346.7 L251.9 347.4 L249.5 348 L247 348.6 L244.5 349.1 L242 349.5 L239.5 349.8 L237 350 L234.5 350.1 L232 350.2 L229.5 350.1 L227 350 L224.5 349.8 L222 349.5 L219.5 349.1 L217 348.6 L214.5 348 L212.1 347.4 L209.7 346.7 L207.3 345.8 L205 344.9 L202.6 343.9 L200.4 342.9 L198.1 341.7 L195.9 340.5 L193.7 339.2 L191.6 337.8 L189.6 336.4 L187.6 334.9 L185.6 333.3 L183.7 331.6 L181.9 329.9 L180.1 328.1 L178.4 326.3 L176.7 324.4 L175.1 322.4 L173.6 320.4 L172.2 318.4 L170.8 316.3 L169.5 314.1 L168.3 311.9 L167.1 309.6 L166.1 307.4 L165.1 305 L164.2 302.7 L163.3 300.3 L162.6 297.9 L162 295.5 L161.4 293 L160.9 290.5 L160.5 288 L160.2 285.5 L160 283 L159.9 280.5 L159.8 278 L159.9 275.5 L160 273 L160.2 270.5 L160.5 268 L160.9 265.5 L161.4 263 L162 260.5 L162.6 258.1 L163.3 255.7 L164.2 253.3 L165.1 251 L166.1 248.6 L167.1 246.4 L168.3 244.1 L169.5 241.9 L170.8 239.7 L172.2 237.6 L173.6 235.6 L175.1 233.6 L176.7 231.6 L178.4 229.7 L180.1 227.9 L181.9 226.1 L183.7 224.4 M280.3 224.4 L282.1 226.1 L283.9 227.9 L285.6 229.7"/>
  <path class="fig-line rings-cross" d="M228 274 L236 282 M228 282 L236 274"/>
  <text class="fig-note" x="232" y="296" text-anchor="middle">(4, 1)</text>
  <path class="fig-line" d="M176 370 L163.3 302.4"/>
  <circle class="rings-touch" cx="162" cy="295.5" r="4.5"/>
  <text class="fig-text" x="286" y="384" text-anchor="end">meets at (1.94, 0.49)</text>
</svg>
```

```html figure=kink
<svg viewBox="0 0 300 166" role="img" aria-label="Three small graphs of the size of the vector (a, 1) as a goes from −2 to 2. The L1 norm is a V with a sharp corner at a = 0, where its value is 1. The L2 norm is a shallow curve with a rounded bottom at 1. The squared L2 norm is a parabola with a rounded bottom at 1, rising to 5.">
  <path class="fig-line" d="M18 126 H90 M18 126 V129 M54 126 V129 M90 126 V129 M18 126 V36 M15 108 H18"/>
  <path class="fig-line fig-focus" d="M18 72 L19.8 73.8 L21.6 75.6 L23.4 77.4 L25.2 79.2 L27 81 L28.8 82.8 L30.6 84.6 L32.4 86.4 L34.2 88.2 L36 90 L37.8 91.8 L39.6 93.6 L41.4 95.4 L43.2 97.2 L45 99 L46.8 100.8 L48.6 102.6 L50.4 104.4 L52.2 106.2 L54 108 L55.8 106.2 L57.6 104.4 L59.4 102.6 L61.2 100.8 L63 99 L64.8 97.2 L66.6 95.4 L68.4 93.6 L70.2 91.8 L72 90 L73.8 88.2 L75.6 86.4 L77.4 84.6 L79.2 82.8 L81 81 L82.8 79.2 L84.6 77.4 L86.4 75.6 L88.2 73.8 L90 72"/>
  <text class="fig-text" x="54" y="20" text-anchor="middle">L1 norm</text>
  <text class="fig-note" x="18" y="141" text-anchor="middle">−2</text>
  <text class="fig-note" x="54" y="141" text-anchor="middle">0</text>
  <text class="fig-note" x="90" y="141" text-anchor="middle">2</text>
  <text class="fig-text" x="54" y="158" text-anchor="middle">corner at 0</text>
  <path class="fig-line" d="M114 126 H186 M114 126 V129 M150 126 V129 M186 126 V129 M114 126 V36 M111 108 H114"/>
  <path class="fig-line fig-focus" d="M114 85.8 L115.8 87.4 L117.6 88.9 L119.4 90.5 L121.2 92 L123 93.6 L124.8 95 L126.6 96.5 L128.4 97.9 L130.2 99.2 L132 100.5 L133.8 101.8 L135.6 102.9 L137.4 104 L139.2 105 L141 105.9 L142.8 106.6 L144.6 107.2 L146.4 107.6 L148.2 107.9 L150 108 L151.8 107.9 L153.6 107.6 L155.4 107.2 L157.2 106.6 L159 105.9 L160.8 105 L162.6 104 L164.4 102.9 L166.2 101.8 L168 100.5 L169.8 99.2 L171.6 97.9 L173.4 96.5 L175.2 95 L177 93.6 L178.8 92 L180.6 90.5 L182.4 88.9 L184.2 87.4 L186 85.8"/>
  <text class="fig-text" x="150" y="20" text-anchor="middle">L2 norm</text>
  <text class="fig-note" x="114" y="141" text-anchor="middle">−2</text>
  <text class="fig-note" x="150" y="141" text-anchor="middle">0</text>
  <text class="fig-note" x="186" y="141" text-anchor="middle">2</text>
  <text class="fig-note" x="150" y="158" text-anchor="middle">smooth</text>
  <path class="fig-line" d="M210 126 H282 M210 126 V129 M246 126 V129 M282 126 V129 M210 126 V36 M207 108 H210"/>
  <path class="fig-line fig-focus" d="M210 36 L211.8 43 L213.6 49.7 L215.4 56 L217.2 61.9 L219 67.5 L220.8 72.7 L222.6 77.6 L224.4 82.1 L226.2 86.2 L228 90 L229.8 93.4 L231.6 96.5 L233.4 99.2 L235.2 101.5 L237 103.5 L238.8 105.1 L240.6 106.4 L242.4 107.3 L244.2 107.8 L246 108 L247.8 107.8 L249.6 107.3 L251.4 106.4 L253.2 105.1 L255 103.5 L256.8 101.5 L258.6 99.2 L260.4 96.5 L262.2 93.4 L264 90 L265.8 86.2 L267.6 82.1 L269.4 77.6 L271.2 72.7 L273 67.5 L274.8 61.9 L276.6 56 L278.4 49.7 L280.2 43 L282 36"/>
  <text class="fig-text" x="246" y="20" text-anchor="middle">L2 squared</text>
  <text class="fig-note" x="210" y="141" text-anchor="middle">−2</text>
  <text class="fig-note" x="246" y="141" text-anchor="middle">0</text>
  <text class="fig-note" x="282" y="141" text-anchor="middle">2</text>
  <text class="fig-note" x="246" y="158" text-anchor="middle">smooth</text>
  <text class="fig-note" x="13" y="112" text-anchor="end">1</text>
</svg>
```

```html figure=family
<svg viewBox="0 0 300 190" role="img" aria-label="Three shapes around the same centre, one inside the next: a diamond for L1 norm 1, a circle for L2 norm 1 and a square for L-infinity norm 1. The corner of the square is the point (1, 1). The three shapes meet where they cross the axes.">
  <style>.family-sq { fill: none; stroke: var(--fg); } .family-di { fill: var(--surface); stroke: var(--accent); } .family-dot { fill: var(--fg); }</style>
  <rect class="family-sq" x="16" y="24" width="152" height="152"/>
  <circle class="family-sq" cx="92" cy="100" r="76"/>
  <path class="family-di" d="M168 100 L92 24 L16 100 L92 176 Z"/>
  <path class="fig-line" d="M16 100 H168 M92 24 V176"/>
  <path class="fig-line" d="M178 24 H170 M178 68 L161 63 M178 126 L133 137"/>
  <circle class="family-dot" cx="168" cy="24" r="3.5"/>
  <text class="fig-text" x="182" y="22">L-infinity = 1</text>
  <text class="fig-note" x="182" y="36">square, (1, 1)</text>
  <text class="fig-text" x="182" y="72">L2 = 1</text>
  <text class="fig-note" x="182" y="86">circle</text>
  <text class="fig-text" x="182" y="130">L1 = 1</text>
  <text class="fig-note" x="182" y="144">diamond</text>
</svg>
```
