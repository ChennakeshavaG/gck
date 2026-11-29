---
title: "Paths & Shapes"
date: 2026-05-14
description: "Draw any shape you can imagine using paths, arcs, and curves."
---

Rectangles are useful for prototyping, but real graphics need triangles, circles, stars, and freeform shapes. This lesson introduces the **path system**: Canvas's way of describing any shape you can imagine. By the end, you will draw polygons, smooth curves, and combine them into complex figures.

## The "Pen" Metaphor

In Lesson 1, we drew rectangles, but the real world isn't made of rectangles. To draw triangles, circles, arrows, speech bubbles, or any custom shape, we need **paths**.

Imagine you're holding an invisible pen over a piece of paper:

**Drawing with an invisible pen:**

1. Pick up the pen and place it somewhere: `moveTo(x, y)`, "Move without drawing"
2. Drag the pen to draw a line: `lineTo(x, y)`, "Draw a straight line to here"
3. Draw a curve: `arc(x, y, r, startAngle, endAngle)` or `bezierCurveTo(cp1x, cp1y, cp2x, cp2y, x, y)`
4. Go back to where you started: `closePath()`, "Connect back to start"
5. Fill in the shape or trace its outline: `fill()` or `stroke()`, "Apply the ink"

The pen REMEMBERS where it is after each command. Every new command starts from where the last one ended.

The key insight: **path commands don't draw anything visible**. They build up an invisible outline. Only when you call `fill()` or `stroke()` does the shape actually appear on the canvas.

## Why beginPath() is Critical

`beginPath()` starts a brand new path, throwing away whatever path was being built before. This is the **single most common source of canvas bugs for beginners**: forgetting `beginPath()`.

```js canvas title="The beginPath() Bug" size=500x300
// ---- BUG: No beginPath() between shapes ----
// The left side shows what happens when you FORGET beginPath()

ctx.fillStyle = 'gray';
ctx.font = '13px monospace';
ctx.fillText('BUG: forgot beginPath()', 20, 25);

ctx.beginPath();
ctx.moveTo(50, 50);
ctx.lineTo(150, 50);
ctx.lineTo(100, 130);
ctx.closePath();
ctx.strokeStyle = 'deeppink';
ctx.lineWidth = 2;
ctx.stroke();

// Oops! No beginPath() here: the old triangle is still in the path!
ctx.moveTo(50, 160);
ctx.lineTo(150, 160);
ctx.lineTo(100, 240);
ctx.closePath();
ctx.strokeStyle = 'cyan';
ctx.lineWidth = 2;
ctx.stroke();
// BOTH triangles get stroked cyan!

// ---- FIX: Always use beginPath() ----
ctx.fillStyle = 'gray';
ctx.fillText('FIX: use beginPath()', 280, 25);

ctx.beginPath();  // fresh start
ctx.moveTo(310, 50);
ctx.lineTo(410, 50);
ctx.lineTo(360, 130);
ctx.closePath();
ctx.strokeStyle = 'deeppink';
ctx.lineWidth = 2;
ctx.stroke();

ctx.beginPath();  // another fresh start!
ctx.moveTo(310, 160);
ctx.lineTo(410, 160);
ctx.lineTo(360, 240);
ctx.closePath();
ctx.strokeStyle = 'cyan';
ctx.lineWidth = 2;
ctx.stroke();
// Each triangle has its own color, correct!
```

> **Try this:** Delete the last `ctx.beginPath()` call (the one marked `another fresh start!`) and hit Run. Both triangles on the right turn cyan because `stroke()` redraws the entire accumulated path. Add it back to see the fix.

> **Rule of thumb:** Call `beginPath()` every time you start a new shape. Without it, every shape you've drawn since the last `beginPath()` is still part of the current path, and `fill()` or `stroke()` will apply to ALL of them.

## moveTo and lineTo: Straight Lines

`moveTo(x, y)` picks up the pen and places it at a new position without drawing. `lineTo(x, y)` draws a straight line from wherever the pen currently is to the new point.

```js canvas title="moveTo + lineTo Basics" size=500x300
// Draw a simple triangle
ctx.beginPath();
ctx.moveTo(250, 30);    // start at top center
ctx.lineTo(100, 250);   // line down to bottom-left
ctx.lineTo(400, 250);   // line across to bottom-right
ctx.closePath();         // line back to start (top center)

ctx.strokeStyle = 'cyan';
ctx.lineWidth = 3;
ctx.stroke();

// Label the points
ctx.fillStyle = 'deeppink';
ctx.font = '12px monospace';
ctx.fillText('moveTo(250, 30)', 255, 30);
ctx.fillText('lineTo(100, 250)', 10, 265);
ctx.fillText('lineTo(400, 250)', 350, 265);

// Show the pen path with dotted arrows
ctx.setLineDash([4, 4]);
ctx.strokeStyle = 'limegreen';
ctx.lineWidth = 1;
ctx.beginPath();
ctx.moveTo(250, 15);
ctx.lineTo(250, 30);
ctx.stroke();
ctx.setLineDash([]);
```

## closePath: Connecting Back to Start

`closePath()` draws a straight line from the current pen position back to the point where the current shape started (your most recent `moveTo()`). It's how you close a shape cleanly.

```js canvas title="With and Without closePath" size=500x300
// WITHOUT closePath: notice the missing left side
ctx.beginPath();
ctx.moveTo(50, 50);
ctx.lineTo(200, 50);
ctx.lineTo(200, 200);
ctx.lineTo(50, 200);
// no closePath: the left side is open!
ctx.strokeStyle = 'deeppink';
ctx.lineWidth = 3;
ctx.stroke();

ctx.fillStyle = 'gray';
ctx.font = '13px monospace';
ctx.fillText('no closePath()', 60, 240);
ctx.fillText('gap here!', 10, 140);
// Arrow pointing to gap
ctx.strokeStyle = 'deeppink';
ctx.lineWidth = 1;
ctx.beginPath();
ctx.moveTo(55, 135);
ctx.lineTo(48, 115);
ctx.stroke();

// WITH closePath: clean closed shape
ctx.beginPath();
ctx.moveTo(280, 50);
ctx.lineTo(430, 50);
ctx.lineTo(430, 200);
ctx.lineTo(280, 200);
ctx.closePath();         // draws line back to (280,50)
ctx.strokeStyle = 'limegreen';
ctx.lineWidth = 3;
ctx.stroke();

ctx.fillStyle = 'gray';
ctx.font = '13px monospace';
ctx.fillText('with closePath()', 290, 240);
```

> **Important note:** `fill()` automatically closes the path for you (it has to, since you can't fill an open shape). But `stroke()` does NOT auto-close. So if you're stroking a shape and you want it closed, always call `closePath()` before `stroke()`.

## fill() vs stroke(): Filling vs Outlining

After building a path, you have two choices for making it visible:
- `fill()` colors in the entire interior of the shape
- `stroke()` draws just the outline

You can use both on the same path!

```js canvas title="fill() vs stroke() vs Both" size=500x300
// Helper: draw a pentagon at (cx, cy)
function pentagon(cx, cy, r) {
  ctx.beginPath();
  for (var i = 0; i < 5; i++) {
    var angle = (i * 2 * Math.PI / 5) - Math.PI / 2;
    var px = cx + r * Math.cos(angle);
    var py = cy + r * Math.sin(angle);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

// FILL only
pentagon(90, 140, 65);
ctx.fillStyle = 'cyan';
ctx.fill();
ctx.fillStyle = 'gray';
ctx.font = '13px monospace';
ctx.fillText('fill()', 55, 240);

// STROKE only
pentagon(250, 140, 65);
ctx.strokeStyle = 'deeppink';
ctx.lineWidth = 3;
ctx.stroke();
ctx.fillStyle = 'gray';
ctx.fillText('stroke()', 210, 240);

// BOTH fill and stroke
pentagon(410, 140, 65);
ctx.fillStyle = 'limegreen';
ctx.fill();
ctx.strokeStyle = 'silver';
ctx.lineWidth = 3;
ctx.stroke();
ctx.fillStyle = 'gray';
ctx.fillText('fill + stroke', 355, 240);

ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('Tip: call fill() BEFORE stroke(),', 120, 280);
ctx.fillText('so the stroke appears on top of the fill.', 105, 296);
```

## Arcs and Circles

`arc(x, y, radius, startAngle, endAngle, counterclockwise)` draws a circular arc (a portion of a circle, or the whole circle). Angles are in **radians**, not degrees.

**Radians cheat sheet:**

| Degrees | Radians | Position on clock |
| --- | --- | --- |
| 0 | `0` | 3 o'clock (right) |
| 90 | `Math.PI / 2` | 6 o'clock (bottom) |
| 180 | `Math.PI` | 9 o'clock (left) |
| 270 | `Math.PI * 1.5` | 12 o'clock (top) |
| 360 | `Math.PI * 2` | full circle |

Formula: `radians = degrees * Math.PI / 180`

```figure
angles
Where each angle points. 0 is on the right, and the angle grows clockwise.
```

REMEMBER: 0 radians points RIGHT, not up! And angles go CLOCKWISE (Y is flipped in canvas).

```js canvas title="arc(): Circles and Partial Arcs" size=500x350
// Full circle
ctx.beginPath();
ctx.arc(80, 80, 50, 0, Math.PI * 2);
ctx.fillStyle = 'cyan';
ctx.fill();
ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('full circle', 42, 145);
ctx.fillText('0 to PI*2', 45, 160);

// Half circle (top half, from PI to 0)
ctx.beginPath();
ctx.arc(220, 80, 50, Math.PI, 0);
ctx.fillStyle = 'deeppink';
ctx.fill();
ctx.fillStyle = 'gray';
ctx.fillText('semicircle', 182, 145);
ctx.fillText('PI to 0', 195, 160);

// Quarter arc (stroke only)
ctx.beginPath();
ctx.arc(360, 80, 50, 0, Math.PI / 2);
ctx.strokeStyle = 'limegreen';
ctx.lineWidth = 4;
ctx.stroke();
ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('quarter arc', 322, 145);
ctx.fillText('0 to PI/2', 330, 160);

// Pac-man: use moveTo to center, then arc, then closePath
ctx.beginPath();
ctx.moveTo(80, 250);
ctx.arc(80, 250, 50, 0.3, Math.PI * 2 - 0.3);
ctx.closePath();
ctx.fillStyle = 'goldenrod';
ctx.fill();
ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('pac-man', 48, 320);

// Ring (thick stroked circle)
ctx.beginPath();
ctx.arc(220, 250, 40, 0, Math.PI * 2);
ctx.strokeStyle = 'cyan';
ctx.lineWidth = 10;
ctx.stroke();
ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('ring (thick', 180, 310);
ctx.fillText('stroke)', 195, 325);

// Smiley face
ctx.beginPath();
ctx.arc(380, 250, 50, 0, Math.PI * 2);
ctx.fillStyle = 'goldenrod';
ctx.fill();
ctx.fillStyle = 'black';
ctx.beginPath();
ctx.arc(365, 240, 6, 0, Math.PI * 2);
ctx.fill();
ctx.beginPath();
ctx.arc(395, 240, 6, 0, Math.PI * 2);
ctx.fill();
ctx.beginPath();
ctx.arc(380, 260, 22, 0.2, Math.PI - 0.2);
ctx.strokeStyle = 'black';
ctx.lineWidth = 3;
ctx.stroke();
ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('combine arcs', 340, 320);
```

## Arc Direction: Clockwise vs Counterclockwise

The last parameter of `arc()` is `counterclockwise` (default: `false` = clockwise). This controls *which way* the arc sweeps from the start angle to the end angle.

```js canvas title="Clockwise vs Counterclockwise" size=500x280
var startAngle = 0;
var endAngle = Math.PI * 1.2;

// Clockwise (default, counterclockwise = false)
ctx.beginPath();
ctx.arc(140, 130, 80, startAngle, endAngle, false);
ctx.lineTo(140, 130);   // line to center
ctx.closePath();
ctx.fillStyle = 'cyan';
ctx.fill();
ctx.strokeStyle = 'silver';
ctx.lineWidth = 2;
ctx.stroke();

ctx.fillStyle = 'gray';
ctx.font = '13px monospace';
ctx.fillText('clockwise (default)', 52, 240);
ctx.fillText('false', 110, 260);

// Counterclockwise (counterclockwise = true)
ctx.beginPath();
ctx.arc(360, 130, 80, startAngle, endAngle, true);
ctx.lineTo(360, 130);   // line to center
ctx.closePath();
ctx.fillStyle = 'deeppink';
ctx.fill();
ctx.strokeStyle = 'silver';
ctx.lineWidth = 2;
ctx.stroke();

ctx.fillStyle = 'gray';
ctx.fillText('counterclockwise', 285, 240);
ctx.fillText('true', 340, 260);

// Show the start/end angles
ctx.fillStyle = 'limegreen';
ctx.font = '11px monospace';
ctx.fillText('Same start & end angles,', 140, 20);
ctx.fillText('different sweep direction!', 140, 36);
```

> **When does direction matter?** For a full circle (0 to PI*2), it doesn't matter. But for partial arcs (pie charts, gauges, pac-man), the direction determines which "slice" of the circle you get. Same start and end angle, but clockwise gives you the big slice while counterclockwise gives the small slice (or vice versa).

## rect(): Rectangle as a Path

We used `fillRect()` and `strokeRect()` in Lesson 1, but there's also `rect(x, y, width, height)` which adds a rectangle to the current *path* without drawing it immediately. This lets you combine rectangles with other path operations.

```js canvas title="rect(): Add Rectangle to a Path" size=500x250
// Build a path with multiple rectangles
ctx.beginPath();
ctx.rect(30, 30, 100, 80);      // first rectangle
ctx.rect(70, 70, 100, 80);      // second (overlapping)
ctx.rect(110, 110, 100, 80);    // third (overlapping)

// Fill them all at once (one path, one fill call)
ctx.fillStyle = 'rgba(0, 229, 255, 0.4)';
ctx.fill();
ctx.strokeStyle = 'cyan';
ctx.lineWidth = 2;
ctx.stroke();

// Compare with fillRect (which draws immediately, separate)
ctx.fillStyle = 'deeppink';
ctx.fillRect(300, 30, 100, 80);
ctx.fillRect(340, 70, 100, 80);

ctx.fillStyle = 'gray';
ctx.font = '12px monospace';
ctx.fillText('rect() = part of a path', 30, 220);
ctx.fillText('fillRect() = draws immediately', 260, 220);
```

## ellipse(): Ovals and Rotated Circles

`ellipse(x, y, radiusX, radiusY, rotation, startAngle, endAngle)` is like `arc()` but allows different horizontal and vertical radii, plus rotation. The egg example below also uses `save()`, `translate()`, `scale()`, and `restore()` to stretch a circle into an oval; these transform methods will be covered in a later lesson.

```js canvas title="ellipse(): Beyond Circles" size=500x300
// A basic oval (wider than tall)
ctx.beginPath();
ctx.ellipse(100, 100, 70, 40, 0, 0, Math.PI * 2);
ctx.fillStyle = 'cyan';
ctx.fill();
ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('radiusX=70', 55, 165);
ctx.fillText('radiusY=40', 55, 180);

// A tall oval
ctx.beginPath();
ctx.ellipse(260, 100, 35, 70, 0, 0, Math.PI * 2);
ctx.fillStyle = 'deeppink';
ctx.fill();
ctx.fillStyle = 'gray';
ctx.fillText('radiusX=35', 218, 185);
ctx.fillText('radiusY=70', 218, 200);

// A rotated ellipse (45 degrees)
ctx.beginPath();
ctx.ellipse(420, 100, 70, 30, Math.PI / 4, 0, Math.PI * 2);
ctx.fillStyle = 'limegreen';
ctx.fill();
ctx.fillStyle = 'gray';
ctx.fillText('rotated 45deg', 370, 185);

// Egg shape: scale a circle to create an elliptical egg
ctx.beginPath();
ctx.save();
ctx.translate(180, 260);
ctx.scale(1, 1.3);
ctx.arc(0, 0, 35, 0, Math.PI * 2);
ctx.restore();
ctx.fillStyle = 'silver';
ctx.fill();
ctx.fillStyle = 'gray';
ctx.fillText('egg (scaled arc)', 130, 255);
```

## Quadratic Curves: One Control Point

`quadraticCurveTo(cpx, cpy, endX, endY)` draws a curve from the current pen position, bending toward a **control point**, and ending at the endpoint.

**The rubber band analogy:**

Imagine a rubber band pinned at START and END. The control point is a finger pulling the band sideways.

```figure
quadratic
The curve bends TOWARD the control point but never actually touches it (usually).
```

The further the control point is from the straight line, the more the curve bends.

> **Want the actual math?** The quadratic Bezier formula is `B(t) = (1-t)^2*P0 + 2*(1-t)*t*P1 + t^2*P2`. It's just two levels of lerp (linear interpolation) stacked together. See the [Math Appendix](/library/canvas-lab/10-appendix-bezier-math/) for the full derivation, interactive visualizations, and why it works.

```js canvas title="quadraticCurveTo: One Control Point" size=500x300
var startX = 50, startY = 250;
var cpX = 250, cpY = 30;      // control point
var endX = 450, endY = 250;

// Draw the curve
ctx.beginPath();
ctx.moveTo(startX, startY);
ctx.quadraticCurveTo(cpX, cpY, endX, endY);
ctx.strokeStyle = 'cyan';
ctx.lineWidth = 3;
ctx.stroke();

// Show control point and guide lines (dashed)
ctx.setLineDash([5, 5]);
ctx.strokeStyle = '#4a4a5a';
ctx.lineWidth = 1;
ctx.beginPath();
ctx.moveTo(startX, startY);
ctx.lineTo(cpX, cpY);
ctx.lineTo(endX, endY);
ctx.stroke();
ctx.setLineDash([]);

// Label the three points
ctx.fillStyle = 'limegreen';
ctx.beginPath(); ctx.arc(startX, startY, 6, 0, Math.PI * 2); ctx.fill();
ctx.beginPath(); ctx.arc(endX, endY, 6, 0, Math.PI * 2); ctx.fill();
ctx.fillStyle = 'deeppink';
ctx.beginPath(); ctx.arc(cpX, cpY, 6, 0, Math.PI * 2); ctx.fill();

ctx.font = '12px monospace';
ctx.fillStyle = 'limegreen';
ctx.fillText('start', startX - 5, startY + 20);
ctx.fillText('end', endX - 15, endY + 20);
ctx.fillStyle = 'deeppink';
ctx.fillText('control point', cpX - 35, cpY - 12);
ctx.fillText('(pulls the curve)', cpX - 45, cpY + 20);
```

## Bezier Curves: Two Control Points

`bezierCurveTo(cp1x, cp1y, cp2x, cp2y, endX, endY)` is the more powerful cousin of quadratic curves. With **two** control points, you can make S-curves, loops, and the smooth curves used in fonts and vector graphics.

**How two control points shape a curve:**

CP1 controls the START of the curve. CP2 controls the END of the curve.

```figure
cubic
The curve leaves START heading toward CP1, then bends to arrive from CP2's direction.
```

Think of it as: CP1 says "leave this way", CP2 says "arrive this way".

```figure
s-curve
An S-curve: the control points are on opposite sides.
```

> **The cubic formula:** `B(t) = (1-t)^3*P0 + 3*(1-t)^2*t*P1 + 3*(1-t)*t^2*P2 + t^3*P3`. Three levels of lerp. The [Math Appendix](/library/canvas-lab/10-appendix-bezier-math/) derives this step by step and shows why the coefficients 1, 3, 3, 1 come from Pascal's triangle.

```js canvas title="bezierCurveTo: Two Control Points" size=500x300
var sx = 50, sy = 150;       // start point
var cp1x = 150, cp1y = 30;   // control point 1
var cp2x = 350, cp2y = 280;  // control point 2
var ex = 450, ey = 150;      // end point

// The S-curve
ctx.beginPath();
ctx.moveTo(sx, sy);
ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, ex, ey);
ctx.strokeStyle = 'cyan';
ctx.lineWidth = 3;
ctx.stroke();

// Guide lines from start->cp1 and end->cp2
ctx.setLineDash([5, 5]);
ctx.strokeStyle = '#4a4a5a';
ctx.lineWidth = 1;
ctx.beginPath();
ctx.moveTo(sx, sy);
ctx.lineTo(cp1x, cp1y);
ctx.stroke();
ctx.beginPath();
ctx.moveTo(ex, ey);
ctx.lineTo(cp2x, cp2y);
ctx.stroke();
ctx.setLineDash([]);

// Label all four points
ctx.fillStyle = 'limegreen';
ctx.beginPath(); ctx.arc(sx, sy, 5, 0, Math.PI * 2); ctx.fill();
ctx.beginPath(); ctx.arc(ex, ey, 5, 0, Math.PI * 2); ctx.fill();
ctx.fillStyle = 'deeppink';
ctx.beginPath(); ctx.arc(cp1x, cp1y, 5, 0, Math.PI * 2); ctx.fill();
ctx.beginPath(); ctx.arc(cp2x, cp2y, 5, 0, Math.PI * 2); ctx.fill();

ctx.font = '12px monospace';
ctx.fillStyle = 'limegreen';
ctx.fillText('start', sx - 5, sy - 12);
ctx.fillText('end', ex - 10, ey - 12);
ctx.fillStyle = 'deeppink';
ctx.fillText('cp1 (pulls start)', cp1x + 8, cp1y);
ctx.fillText('cp2 (pulls end)', cp2x + 8, cp2y);
```

## Fill Rules: nonzero vs evenodd

When paths overlap or have holes, how does Canvas decide what's "inside" the shape? That's the **fill rule**. You pass it to `fill()`.

```js canvas title="How a Star Is Drawn: Skip-Connecting Vertices" size=500x340 readonly hide-code
// Watch how a star is drawn: skip-connecting pentagon vertices
var cx = 250, cy = 185, r = 110;

// Calculate all 5 pentagon vertices
var pts = [];
for (var i = 0; i < 5; i++) {
  var angle = (i * 2 * Math.PI / 5) - Math.PI / 2;
  pts.push({
    x: cx + r * Math.cos(angle),
    y: cy + r * Math.sin(angle),
    label: i
  });
}

// Star connection order: 0 -> 2 -> 4 -> 1 -> 3 -> 0
var order = [0, 2, 4, 1, 3];
var step = 0;
var progress = 0;
var speed = 0.02;
var pause = 0;

function draw() {
  ctx.clearRect(0, 0, w, h);

  // Draw faint circle showing where vertices sit
  ctx.strokeStyle = '#4a4a5a';
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Draw all 5 vertex dots and labels
  for (var i = 0; i < 5; i++) {
    var isCurrent = (step < 5 && order[step] === i);
    var isNext = (step < 5 && order[(step + 1) % 5] === i);
    ctx.fillStyle = isCurrent ? 'limegreen' : isNext ? 'goldenrod' : 'gray';
    ctx.beginPath();
    ctx.arc(pts[i].x, pts[i].y, isCurrent ? 7 : 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isCurrent ? 'limegreen' : 'silver';
    ctx.font = 'bold 14px monospace';
    var lx = pts[i].x + (pts[i].x > cx ? 12 : -20);
    var ly = pts[i].y + (pts[i].y > cy ? 20 : -10);
    ctx.fillText(i, lx, ly);
  }

  // Draw completed lines
  for (var s = 0; s < step && s < 5; s++) {
    var from = pts[order[s]];
    var to = pts[order[(s + 1) % 5]];
    ctx.strokeStyle = 'cyan';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
  }

  // Draw current line being animated
  if (step < 5) {
    var from = pts[order[step]];
    var to = pts[order[(step + 1) % 5]];
    var mx = from.x + (to.x - from.x) * progress;
    var my = from.y + (to.y - from.y) * progress;
    ctx.strokeStyle = 'limegreen';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(mx, my);
    ctx.stroke();

    // Moving dot
    ctx.fillStyle = 'limegreen';
    ctx.beginPath();
    ctx.arc(mx, my, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Status text
  ctx.fillStyle = 'silver';
  ctx.font = '14px monospace';
  ctx.fillText('Connection order: 0 -> 2 -> 4 -> 1 -> 3 -> 0', 50, 25);
  ctx.fillText('(skip one vertex each time)', 130, 45);

  if (step < 5) {
    var fromIdx = order[step];
    var toIdx = order[(step + 1) % 5];
    ctx.fillStyle = 'limegreen';
    ctx.fillText('Drawing: ' + fromIdx + ' -> ' + toIdx, 180, h - 15);
  } else {
    ctx.fillStyle = 'deeppink';
    ctx.fillText('All lines cross! Star complete.', 140, h - 15);
  }

  // Advance animation
  if (step < 5) {
    progress += speed;
    if (progress >= 1) {
      progress = 0;
      step++;
    }
  } else {
    pause++;
    if (pause > 120) {
      step = 0;
      progress = 0;
      pause = 0;
    }
  }

  requestAnimationFrame(draw);
}
draw();
```

The 5 points sit on a circle like a pentagon. But instead of connecting 0→1→2→3→4 (which would draw a pentagon), the star connects 0→2→4→1→3 (skipping one each time). The lines cross over each other, creating a center region where the path overlaps. That overlap is what makes the fill rule matter:

```js canvas title="nonzero vs evenodd Fill Rules" size=500x300
// Draw the same star shape twice with different fill rules

// Helper: draw a 5-pointed star (overlapping lines)
function star(cx, cy, r) {
  ctx.beginPath();
  for (var i = 0; i < 5; i++) {
    // Connect every other point of a pentagon = star
    var angle = (i * 4 * Math.PI / 5) - Math.PI / 2;
    var px = cx + r * Math.cos(angle);
    var py = cy + r * Math.sin(angle);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

// LEFT: nonzero (default): fills everything
star(140, 150, 100);
ctx.fillStyle = 'cyan';
ctx.fill('nonzero');
ctx.strokeStyle = 'silver';
ctx.lineWidth = 1;
ctx.stroke();

ctx.fillStyle = 'gray';
ctx.font = '13px monospace';
ctx.fillText("fill('nonzero')", 62, 275);
ctx.fillText('fills everything', 62, 293);

// RIGHT: evenodd: center is "outside" (creates hole)
star(360, 150, 100);
ctx.fillStyle = 'deeppink';
ctx.fill('evenodd');
ctx.strokeStyle = 'silver';
ctx.lineWidth = 1;
ctx.stroke();

ctx.fillStyle = 'gray';
ctx.fillText("fill('evenodd')", 285, 275);
ctx.fillText('center has a hole!', 278, 293);
```

**When to use each:**

nonzero (default):

- Counts ray crossings too, but by direction: +1 one way, -1 the other. A total that is not zero = inside (filled)
- For a path drawn in one direction, like the star, that fills everything enclosed
- Use for simple shapes, most of the time

evenodd:

- Counts how many times a ray crosses the path
- Odd crossings = inside (filled)
- Even crossings = outside (not filled)
- Use for shapes with holes (donuts, stars, etc.)

## Practical Shape: Rounded Rectangle

Rounded rectangles are everywhere in UI design (buttons, cards, tooltips). Modern browsers support `ctx.roundRect(x, y, width, height, radii)` (since 2023), but building one yourself from lines and arcs is great practice for learning path primitives.

```js canvas title="Building a Rounded Rectangle" size=500x300
// Rounded rectangle function
function roundRect(x, y, w, h, r) {
  ctx.beginPath();
  // Start at top-left, after the corner radius
  ctx.moveTo(x + r, y);
  // Top edge + top-right corner
  ctx.lineTo(x + w - r, y);
  ctx.arc(x + w - r, y + r, r, -Math.PI / 2, 0);
  // Right edge + bottom-right corner
  ctx.lineTo(x + w, y + h - r);
  ctx.arc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  // Bottom edge + bottom-left corner
  ctx.lineTo(x + r, y + h);
  ctx.arc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  // Left edge + top-left corner
  ctx.lineTo(x, y + r);
  ctx.arc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  ctx.closePath();
}

// Small radius
roundRect(20, 20, 200, 80, 5);
ctx.fillStyle = '#1a1a2a';
ctx.fill();
ctx.strokeStyle = 'cyan';
ctx.lineWidth = 2;
ctx.stroke();
ctx.fillStyle = 'gray';
ctx.font = '12px monospace';
ctx.fillText('radius = 5', 70, 65);

// Medium radius
roundRect(20, 120, 200, 80, 20);
ctx.fillStyle = '#1a1a2a';
ctx.fill();
ctx.strokeStyle = 'deeppink';
ctx.lineWidth = 2;
ctx.stroke();
ctx.fillStyle = 'gray';
ctx.fillText('radius = 20', 65, 165);

// Large radius (pill shape)
roundRect(20, 220, 200, 60, 30);
ctx.fillStyle = '#1a1a2a';
ctx.fill();
ctx.strokeStyle = 'limegreen';
ctx.lineWidth = 2;
ctx.stroke();
ctx.fillStyle = 'gray';
ctx.fillText('radius = 30 (pill)', 40, 255);

// Button example
roundRect(280, 40, 180, 50, 12);
ctx.fillStyle = 'forestgreen';
ctx.fill();
ctx.fillStyle = 'white';
ctx.font = 'bold 16px sans-serif';
ctx.fillText('Click Me', 325, 72);

// Card example
roundRect(280, 120, 180, 150, 16);
ctx.fillStyle = 'black';
ctx.fill();
ctx.strokeStyle = '#1a1a2a';
ctx.lineWidth = 1;
ctx.stroke();
ctx.fillStyle = 'silver';
ctx.font = 'bold 14px sans-serif';
ctx.fillText('Card Title', 300, 155);
ctx.fillStyle = 'gray';
ctx.font = '12px sans-serif';
ctx.fillText('Some content goes', 300, 180);
ctx.fillText('here in the card.', 300, 198);
```

## Practical Shape: Speech Bubble

A speech bubble is a rounded rectangle with a triangular tail, combining lines, arcs, and curves in one path.

```js canvas title="Speech Bubble Shape" size=500x300
// Speech bubble with tail
function speechBubble(x, y, w, h, r, tailX, tailY) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.arc(x + w - r, y + r, r, -Math.PI / 2, 0);
  ctx.lineTo(x + w, y + h - r);
  ctx.arc(x + w - r, y + h - r, r, 0, Math.PI / 2);

  // Bottom edge with tail
  ctx.lineTo(tailX + 20, y + h);
  ctx.lineTo(tailX, tailY);          // tip of tail
  ctx.lineTo(tailX - 10, y + h);

  ctx.lineTo(x + r, y + h);
  ctx.arc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  ctx.lineTo(x, y + r);
  ctx.arc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  ctx.closePath();
}

// Draw a speech bubble
speechBubble(50, 30, 300, 100, 15, 120, 170);
ctx.fillStyle = '#1a1a2a';
ctx.fill();
ctx.strokeStyle = 'cyan';
ctx.lineWidth = 2;
ctx.stroke();

// Add text inside
ctx.fillStyle = 'silver';
ctx.font = '16px sans-serif';
ctx.fillText('Hello! I am a speech', 75, 70);
ctx.fillText('bubble made of paths!', 75, 95);

// Second bubble (right side, different tail position)
speechBubble(200, 170, 260, 80, 12, 400, 285);
ctx.fillStyle = 'black';
ctx.fill();
ctx.strokeStyle = 'deeppink';
ctx.lineWidth = 2;
ctx.stroke();

ctx.fillStyle = 'silver';
ctx.font = '14px sans-serif';
ctx.fillText('The tail is just lineTo()', 220, 205);
ctx.fillText('calls in the middle of the path.', 220, 225);
```

## Practical Shape: Arrows

Arrows are useful for diagrams, flowcharts, and UI. Here's how to build them from paths.

```js canvas title="Drawing Arrows" size=500x300
// Simple arrow function
function arrow(fromX, fromY, toX, toY, headLen) {
  var dx = toX - fromX;
  var dy = toY - fromY;
  var angle = Math.atan2(dy, dx);
  headLen = headLen || 15;

  // Arrow shaft
  ctx.beginPath();
  ctx.moveTo(fromX, fromY);
  ctx.lineTo(toX, toY);
  ctx.stroke();

  // Arrow head
  ctx.beginPath();
  ctx.moveTo(toX, toY);
  ctx.lineTo(
    toX - headLen * Math.cos(angle - Math.PI / 6),
    toY - headLen * Math.sin(angle - Math.PI / 6)
  );
  ctx.lineTo(
    toX - headLen * Math.cos(angle + Math.PI / 6),
    toY - headLen * Math.sin(angle + Math.PI / 6)
  );
  ctx.closePath();
  ctx.fill();
}

// Horizontal arrow
ctx.strokeStyle = 'cyan';
ctx.fillStyle = 'cyan';
ctx.lineWidth = 3;
arrow(30, 50, 200, 50, 18);

// Diagonal arrow
ctx.strokeStyle = 'deeppink';
ctx.fillStyle = 'deeppink';
arrow(30, 100, 180, 200, 18);

// Vertical arrow
ctx.strokeStyle = 'limegreen';
ctx.fillStyle = 'limegreen';
arrow(250, 30, 250, 250, 18);

// Curved idea: label the arrows
ctx.fillStyle = 'gray';
ctx.font = '12px monospace';
ctx.fillText('horizontal', 60, 40);
ctx.fillText('diagonal', 50, 130);
ctx.fillText('vertical', 260, 140);

// A thick block arrow (filled polygon)
ctx.beginPath();
ctx.moveTo(320, 100);
ctx.lineTo(430, 100);
ctx.lineTo(430, 80);
ctx.lineTo(480, 130);   // arrow tip
ctx.lineTo(430, 180);
ctx.lineTo(430, 160);
ctx.lineTo(320, 160);
ctx.closePath();
ctx.fillStyle = 'goldenrod';
ctx.fill();
ctx.strokeStyle = 'silver';
ctx.lineWidth = 2;
ctx.stroke();

ctx.fillStyle = 'black';
ctx.font = 'bold 14px monospace';
ctx.fillText('NEXT', 350, 135);
```

## Practical Shape: Regular Polygons

With a simple loop, you can draw any regular polygon (triangle, pentagon, hexagon, octagon...) by computing points around a circle.

```js canvas title="Regular Polygons from a Function" size=500x300
// Draw a regular polygon with n sides
function polygon(cx, cy, radius, sides) {
  ctx.beginPath();
  for (var i = 0; i < sides; i++) {
    // Start from the top (-PI/2 rotates it upright)
    var angle = (i * 2 * Math.PI / sides) - Math.PI / 2;
    var px = cx + radius * Math.cos(angle);
    var py = cy + radius * Math.sin(angle);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

var shapes = [
  { cx: 70,  cy: 80, r: 45, sides: 3, color: 'deeppink', label: '3 sides' },
  { cx: 180, cy: 80, r: 45, sides: 5, color: 'cyan', label: '5 sides' },
  { cx: 290, cy: 80, r: 45, sides: 6, color: 'limegreen', label: '6 sides' },
  { cx: 400, cy: 80, r: 45, sides: 8, color: 'goldenrod', label: '8 sides' },
  { cx: 125, cy: 220, r: 50, sides: 10, color: 'deeppink', label: '10 sides' },
  { cx: 270, cy: 220, r: 50, sides: 16, color: 'mediumpurple', label: '16 sides' },
  { cx: 410, cy: 220, r: 50, sides: 32, color: 'gray', label: '32 (circle!)' }
];

shapes.forEach(function(s) {
  polygon(s.cx, s.cy, s.r, s.sides);
  ctx.fillStyle = s.color;
  ctx.fill();
  ctx.strokeStyle = 'silver';
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = 'gray';
  ctx.font = '11px monospace';
  ctx.fillText(s.label, s.cx - 25, s.cy + s.r + 18);
});
```

> **Notice:** As the number of sides increases, the polygon starts looking like a circle! In fact, `arc()` is just a polygon with so many sides you can't see the edges. This is how computers draw circles; they approximate them with many tiny straight lines.

## Practical Shape: Gear

A gear combines the polygon idea with alternating inner and outer radii.

```js canvas title="Gear Shape" size=500x350
// Draw a gear with n teeth
function gear(cx, cy, outerR, innerR, teeth) {
  var points = teeth * 2;
  ctx.beginPath();
  for (var i = 0; i < points; i++) {
    var r = (i % 2 === 0) ? outerR : innerR;
    var angle = (i * Math.PI / teeth) - Math.PI / 2;
    var px = cx + r * Math.cos(angle);
    var py = cy + r * Math.sin(angle);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

// Large gear
gear(170, 170, 130, 100, 12);
ctx.fillStyle = '#1a1a2a';
ctx.fill();
ctx.strokeStyle = 'cyan';
ctx.lineWidth = 2;
ctx.stroke();

// Center hole
ctx.beginPath();
ctx.arc(170, 170, 30, 0, Math.PI * 2);
ctx.fillStyle = 'black';
ctx.fill();
ctx.strokeStyle = 'cyan';
ctx.lineWidth = 2;
ctx.stroke();

// Small gear (meshed)
gear(340, 120, 60, 45, 8);
ctx.fillStyle = '#1a1a2a';
ctx.fill();
ctx.strokeStyle = 'deeppink';
ctx.lineWidth = 2;
ctx.stroke();

// Center hole
ctx.beginPath();
ctx.arc(340, 120, 12, 0, Math.PI * 2);
ctx.fillStyle = 'black';
ctx.fill();
ctx.strokeStyle = 'deeppink';
ctx.lineWidth = 2;
ctx.stroke();

// Labels
ctx.fillStyle = 'gray';
ctx.font = '12px monospace';
ctx.fillText('12 teeth', 140, 330);
ctx.fillText('8 teeth', 310, 210);
ctx.fillText('Same approach as', 300, 270);
ctx.fillText('regular polygons,', 300, 288);
ctx.fillText('alternating radius!', 300, 306);
```

How does alternating between two radii create teeth? The idea: place **2 x teeth** points around a circle. Even points sit on the **outer** radius (tooth tips), odd points sit on the **inner** radius (tooth valleys). Connect them in order and you get a gear.

```js canvas title="How a Gear Is Drawn: Alternating Radii" size=500x420 hide-code
var gears = [
  { cx: 250, cy: 230, outerR: 120, innerR: 90, teeth: 12, color: 'cyan', label: '12-tooth gear' },
  { cx: 250, cy: 220, outerR: 80, innerR: 58, teeth: 8, color: 'deeppink', label: '8-tooth gear' }
];
var activeGear = 0;
var step = 0;
var progress = 0;
var speed = 0.02;
var pause = 0;

function draw() {
  ctx.clearRect(0, 0, w, h);
  var g = gears[activeGear];
  var totalPts = g.teeth * 2;

  // Title bar
  ctx.fillStyle = g.color;
  ctx.font = 'bold 14px monospace';
  ctx.fillText(g.label.toUpperCase(), 20, 22);
  ctx.fillStyle = 'silver';
  ctx.font = '12px monospace';
  ctx.fillText('points = teeth x 2 = ' + totalPts, 20, 42);

  // Legend top-right
  ctx.font = '11px monospace';
  ctx.fillStyle = g.color;
  ctx.fillRect(370, 14, 8, 8);
  ctx.fillStyle = '#888';
  ctx.fillText('= tip', 384, 22);
  ctx.fillStyle = '#666';
  ctx.fillRect(370, 30, 8, 8);
  ctx.fillStyle = '#888';
  ctx.fillText('= valley', 384, 38);

  // Divider
  ctx.strokeStyle = '#1a1a2a';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(20, 55);
  ctx.lineTo(w - 20, 55);
  ctx.stroke();

  // Draw both radius circles
  ctx.setLineDash([6, 4]);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#4a4a5a';
  ctx.beginPath();
  ctx.arc(g.cx, g.cy, g.outerR, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#3a3a4a';
  ctx.beginPath();
  ctx.arc(g.cx, g.cy, g.innerR, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Radius labels above the gear
  ctx.fillStyle = '#777';
  ctx.font = '11px monospace';
  ctx.fillText('outer r', g.cx - 22, g.cy - g.outerR - 8);
  ctx.fillText('inner r', g.cx - 22, g.cy - g.innerR + 16);

  // Calculate all points
  var pts = [];
  for (var i = 0; i < totalPts; i++) {
    var r = (i % 2 === 0) ? g.outerR : g.innerR;
    var angle = (i * Math.PI / g.teeth) - Math.PI / 2;
    pts.push({
      x: g.cx + r * Math.cos(angle),
      y: g.cy + r * Math.sin(angle),
      isOuter: (i % 2 === 0)
    });
  }

  // Draw completed lines
  for (var s = 0; s < step && s < totalPts; s++) {
    var from = pts[s];
    var to = pts[(s + 1) % totalPts];
    ctx.strokeStyle = g.color;
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.6;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // Draw vertex dots
  for (var i = 0; i < totalPts; i++) {
    var drawn = (i <= step);
    var isCurrent = (step < totalPts && i === step);
    var isNext = (step < totalPts && i === (step + 1) % totalPts);
    if (!drawn && !isNext) continue;
    ctx.beginPath();
    ctx.arc(pts[i].x, pts[i].y, isCurrent ? 6 : 4, 0, Math.PI * 2);
    ctx.fillStyle = isCurrent ? 'limegreen' : isNext ? 'goldenrod' : (pts[i].isOuter ? g.color : '#666');
    ctx.fill();
  }

  // Animate current line
  if (step < totalPts) {
    var from = pts[step];
    var to = pts[(step + 1) % totalPts];
    var mx = from.x + (to.x - from.x) * progress;
    var my = from.y + (to.y - from.y) * progress;
    ctx.strokeStyle = 'limegreen';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(mx, my);
    ctx.stroke();

    ctx.fillStyle = 'limegreen';
    ctx.beginPath();
    ctx.arc(mx, my, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Status bar at bottom
  ctx.font = '12px monospace';
  if (step < totalPts) {
    var ptType = (step % 2 === 0) ? 'OUTER (tip)' : 'INNER (valley)';
    var nextType = ((step + 1) % 2 === 0) ? 'OUTER (tip)' : 'INNER (valley)';
    ctx.fillStyle = 'limegreen';
    ctx.fillText('Point ' + step + ': ' + ptType, 20, h - 30);
    ctx.fillStyle = 'goldenrod';
    ctx.fillText('Next ' + ((step + 1) % totalPts) + ': ' + nextType, 20, h - 10);
  } else {
    ctx.fillStyle = g.color;
    ctx.fillText('All ' + totalPts + ' points connected!', 20, h - 30);
    ctx.fillStyle = 'gray';
    ctx.fillText(activeGear === 0 ? 'Next: 8-tooth gear...' : 'Restarting...', 20, h - 10);
  }

  // Advance
  if (step < totalPts) {
    progress += speed;
    if (progress >= 1) {
      progress = 0;
      step++;
    }
  } else {
    pause++;
    if (pause > 90) {
      step = 0;
      progress = 0;
      pause = 0;
      activeGear = (activeGear + 1) % 2;
    }
  }

  requestAnimationFrame(draw);
}
draw();
```

**The gear algorithm:**

`teeth = 12` gives `points = 24`.

| Point | Radius | Part of the tooth |
| --- | --- | --- |
| 0 (even) | outer radius | tooth TIP |
| 1 (odd) | inner radius | tooth VALLEY |
| 2 (even) | outer radius | tooth TIP |
| 3 (odd) | inner radius | tooth VALLEY |
| ...repeat... | | |

Each pair (tip + valley) = one tooth. Connect all points in order to get the gear shape.

Fewer teeth = bigger teeth (8-tooth vs 12-tooth). Gap between radii = tooth height.

## Preview: isPointInPath() for Hit Testing

Canvas doesn't have built-in "click on a shape" like DOM elements. But `isPointInPath(x, y)` tells you whether a point is inside the current path. This is the foundation for making shapes interactive (covered fully in Lesson 7).

```js canvas title="isPointInPath(): Click Detection Preview" size=500x300
// Draw a circle that responds to clicks
var circleX = 250, circleY = 150, circleR = 80;
var message = 'Click anywhere!';
var messageColor = 'gray';

function draw() {
  ctx.clearRect(0, 0, 500, 300);

  // Draw the circle
  ctx.beginPath();
  ctx.arc(circleX, circleY, circleR, 0, Math.PI * 2);
  ctx.fillStyle = 'cyan';
  ctx.fill();
  ctx.strokeStyle = 'silver';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Label
  ctx.fillStyle = 'silver';
  ctx.font = 'bold 16px monospace';
  ctx.fillText('Click me!', circleX - 45, circleY + 6);

  // Message at the bottom
  ctx.fillStyle = messageColor;
  ctx.font = '14px monospace';
  ctx.fillText(message, 20, 280);
}

draw();

// Listen for clicks on the canvas
addListener(canvas, 'click', function(e) {
  var rect = canvas.getBoundingClientRect();
  var scaleX = w / rect.width;
  var scaleY = h / rect.height;
  var mx = (e.clientX - rect.left) * scaleX;
  var my = (e.clientY - rect.top) * scaleY;

  // Build the circle path again for hit testing
  ctx.beginPath();
  ctx.arc(circleX, circleY, circleR, 0, Math.PI * 2);

  if (ctx.isPointInPath(mx, my)) {
    message = 'HIT! You clicked inside the circle!';
    messageColor = 'limegreen';
  } else {
    message = 'MISS! Click was at (' + Math.round(mx) + ', ' + Math.round(my) + ')';
    messageColor = 'deeppink';
  }
  draw();
});
```

> **How it works:** After building a path (but before or after drawing it), call `ctx.isPointInPath(x, y)`. It returns `true` if the point is inside the path, `false` otherwise. This works for ANY shape: circles, polygons, custom paths, even bezier curves!

## Putting It All Together: A Complete Scene

Let's combine everything from this lesson into a single drawing that uses lines, arcs, curves, and custom shapes.

```js canvas title="Paths in Action: Mountains and Lake" size=500x350
// Sky gradient (faked with horizontal stripes)
var skyColors = ['#0a1628','#0d1f3c','#102850','#1a3a6a','#2a5a8a','#3a7aaa'];
for (var i = 0; i < skyColors.length; i++) {
  ctx.fillStyle = skyColors[i];
  ctx.fillRect(0, i * 35, 500, 35);
}

// Sun (circle)
ctx.beginPath();
ctx.arc(400, 80, 35, 0, Math.PI * 2);
ctx.fillStyle = 'goldenrod';
ctx.fill();

// Sun rays
ctx.strokeStyle = 'goldenrod';
ctx.lineWidth = 2;
for (var i = 0; i < 12; i++) {
  var angle = i * Math.PI / 6;
  ctx.beginPath();
  ctx.moveTo(400 + 42 * Math.cos(angle), 80 + 42 * Math.sin(angle));
  ctx.lineTo(400 + 55 * Math.cos(angle), 80 + 55 * Math.sin(angle));
  ctx.stroke();
}

// Mountain 1 (back, larger)
ctx.beginPath();
ctx.moveTo(0, 250);
ctx.lineTo(180, 100);
ctx.lineTo(360, 250);
ctx.closePath();
ctx.fillStyle = '#2a3a4a';
ctx.fill();

// Snow cap on mountain 1
ctx.beginPath();
ctx.moveTo(155, 120);
ctx.lineTo(180, 100);
ctx.lineTo(205, 120);
ctx.quadraticCurveTo(180, 130, 155, 120);
ctx.fillStyle = 'silver';
ctx.fill();

// Mountain 2 (front, smaller)
ctx.beginPath();
ctx.moveTo(200, 250);
ctx.lineTo(350, 140);
ctx.lineTo(500, 250);
ctx.closePath();
ctx.fillStyle = '#1a2a3a';
ctx.fill();

// Snow cap on mountain 2
ctx.beginPath();
ctx.moveTo(330, 155);
ctx.lineTo(350, 140);
ctx.lineTo(370, 155);
ctx.quadraticCurveTo(350, 165, 330, 155);
ctx.fillStyle = 'silver';
ctx.fill();

// Lake (ellipse)
ctx.beginPath();
ctx.ellipse(250, 290, 220, 40, 0, 0, Math.PI * 2);
ctx.fillStyle = 'rgba(42, 90, 138, 0.7)';
ctx.fill();

// Lake reflection shimmer
ctx.strokeStyle = 'rgba(200, 200, 208, 0.15)';
ctx.lineWidth = 1;
for (var i = 0; i < 8; i++) {
  ctx.beginPath();
  var lx = 80 + i * 45;
  ctx.moveTo(lx, 280 + Math.random() * 15);
  ctx.lineTo(lx + 20 + Math.random() * 15, 280 + Math.random() * 15);
  ctx.stroke();
}

// Ground
ctx.fillStyle = '#1a3a1a';
ctx.fillRect(0, 310, 500, 40);

// Pine trees (triangles + rectangles)
function tree(x, y, size) {
  // Trunk
  ctx.fillStyle = '#5d3a1a';
  ctx.fillRect(x - size * 0.1, y, size * 0.2, size * 0.4);
  // Canopy (3 triangles stacked)
  ctx.fillStyle = '#1a5a2a';
  for (var level = 0; level < 3; level++) {
    var w = size * (0.6 - level * 0.1);
    var h = size * 0.35;
    var ty = y - level * h * 0.6;
    ctx.beginPath();
    ctx.moveTo(x, ty - h);
    ctx.lineTo(x - w / 2, ty);
    ctx.lineTo(x + w / 2, ty);
    ctx.closePath();
    ctx.fill();
  }
}

tree(40, 300, 50);
tree(80, 305, 35);
tree(450, 300, 45);
tree(480, 308, 30);

// Birds (simple bezier V shapes)
ctx.strokeStyle = 'black';
ctx.lineWidth = 2;
var birds = [[120,50],[160,35],[300,55],[340,70]];
birds.forEach(function(b) {
  ctx.beginPath();
  ctx.moveTo(b[0] - 10, b[1] + 5);
  ctx.quadraticCurveTo(b[0], b[1] - 5, b[0] + 2, b[1] + 3);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(b[0] + 2, b[1] + 3);
  ctx.quadraticCurveTo(b[0] + 5, b[1] - 5, b[0] + 12, b[1] + 5);
  ctx.stroke();
});
```

## Challenges

**Challenge 1: Draw a House with Paths**

Use paths (not fillRect) to draw:

- A triangular roof (moveTo + lineTo + closePath + fill)
- A rectangular wall (rect or 4 lineTo calls)
- A circular window (arc)
- An arched doorway (lineTo + arc)

This practices combining different path types.

**Challenge 2: Draw a Pie Chart**

Given data like: `var data = [30, 20, 25, 15, 10];` Draw a pie chart:

- Each slice is an arc (use moveTo to center, then arc)
- Calculate angles: slice / total * Math.PI * 2
- Use closePath() + fill() for each slice
- Different color per slice

Hint:

```js
var total = 100;
var startAngle = 0;
data.forEach(function(value) {
  var sliceAngle = (value / total) * Math.PI * 2;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.arc(cx, cy, radius, startAngle, startAngle + sliceAngle);
  ctx.closePath();
  ctx.fill();
  startAngle += sliceAngle;
});
```

**Challenge 3: Draw Your Initials**

Use lineTo and bezierCurveTo to draw your initials as custom letter shapes (not ctx.fillText).

For example, the letter "S" could be two arcs:

```js
ctx.beginPath();
// y2 = y1 + 2 * r, so the two curves meet
ctx.arc(x, y1, r, 0, Math.PI / 2, true);    // top curve (counterclockwise)
ctx.arc(x, y2, r, -Math.PI / 2, Math.PI);   // bottom curve (clockwise)
ctx.stroke();
```

For straight letters (L, T, H), use lineTo. For curved letters (S, C, O), use arc or bezierCurveTo.

**What you learned in this lesson:**

| Concept | How to do it |
| --- | --- |
| Start a new path | `ctx.beginPath()` |
| Move pen (no drawing) | `ctx.moveTo(x, y)` |
| Straight line | `ctx.lineTo(x, y)` |
| Close the shape | `ctx.closePath()` |
| Fill the shape | `ctx.fill()` or `ctx.fill('evenodd')` |
| Outline the shape | `ctx.stroke()` |
| Circle/arc | `ctx.arc(x, y, r, start, end, ccw?)` |
| Oval | `ctx.ellipse(x, y, rx, ry, rot, s, e)` |
| Rectangle path | `ctx.rect(x, y, w, h)` |
| Simple curve | `ctx.quadraticCurveTo(cpx, cpy, x, y)` |
| Complex curve | `ctx.bezierCurveTo(c1x,c1y,c2x,c2y,x,y)` |
| Hit testing | `ctx.isPointInPath(x, y)` |

Key ideas:

- ALWAYS call beginPath() before a new shape
- Path commands are invisible: fill()/stroke() makes them real
- fill() auto-closes paths; stroke() does not
- Angles are in RADIANS (PI = 180 degrees)
- Combine line, arc, and curve calls in one path for complex shapes

## Figures

```html figure=angles
<svg viewBox="0 0 360 216" role="img" aria-label="Four directions from a centre point: 0 to the right, 90 degrees or PI over 2 at the bottom, 180 degrees or PI on the left, 270 degrees or PI times 1.5 at the top. An arrow shows angles growing clockwise">
  <defs>
    <marker id="angles-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <path class="fig-line" d="M92 108 H268"/>
  <path class="fig-line" d="M180 44 V172"/>
  <circle class="fig-box fig-focus" cx="180" cy="108" r="4"/>
  <path class="fig-line fig-focus" d="M226 108 A46 46 0 0 1 180 154" marker-end="url(#angles-arrow)"/>
  <text class="fig-note" x="218" y="150" text-anchor="start">clockwise</text>
  <text class="fig-text" x="276" y="112" text-anchor="start">0 (start)</text>
  <text class="fig-text" x="180" y="192" text-anchor="middle">90 / PI/2</text>
  <text class="fig-text" x="84" y="112" text-anchor="end">180 / PI</text>
  <text class="fig-text" x="180" y="32" text-anchor="middle">270 / PI*1.5</text>
</svg>
```

```html figure=quadratic
<svg viewBox="0 0 360 172" role="img" aria-label="A curve from START to END that bulges toward a control point above the straight line between them, without reaching it">
  <path class="fig-line" d="M70 132 H290"/>
  <path class="fig-line" d="M70 132 L180 34 L290 132" stroke-dasharray="4 3"/>
  <path class="fig-line fig-focus" d="M70 132 Q180 34 290 132" stroke-width="2"/>
  <circle class="fig-box" cx="70" cy="132" r="4"/><circle class="fig-box" cx="290" cy="132" r="4"/><circle class="fig-box fig-focus" cx="180" cy="34" r="4"/>
  <text class="fig-text" x="180" y="20" text-anchor="middle">control point (cpx, cpy)</text>
  <text class="fig-text" x="70" y="154" text-anchor="middle">START</text>
  <text class="fig-text" x="290" y="154" text-anchor="middle">END</text>
</svg>
```

```html figure=cubic
<svg viewBox="0 0 360 176" role="img" aria-label="A curve from START to END with two control points. It leaves START in the direction of CP1 and arrives at END from the direction of CP2">
  <path class="fig-line" d="M50 136 L104 40" stroke-dasharray="4 3"/>
  <path class="fig-line" d="M310 136 L256 40" stroke-dasharray="4 3"/>
  <path class="fig-line fig-focus" d="M50 136 C104 40 256 40 310 136" stroke-width="2"/>
  <circle class="fig-box" cx="50" cy="136" r="4"/><circle class="fig-box" cx="310" cy="136" r="4"/><circle class="fig-box fig-focus" cx="104" cy="40" r="4"/><circle class="fig-box fig-focus" cx="256" cy="40" r="4"/>
  <text class="fig-text" x="104" y="26" text-anchor="middle">CP1</text>
  <text class="fig-text" x="256" y="26" text-anchor="middle">CP2</text>
  <text class="fig-text" x="50" y="158" text-anchor="middle">START</text>
  <text class="fig-text" x="310" y="158" text-anchor="middle">END</text>
</svg>
```

```html figure=s-curve
<svg viewBox="0 0 360 190" role="img" aria-label="An S-shaped curve from START to END. CP1 is above the line near START and CP2 is below the line near END">
  <path class="fig-line" d="M40 95 L120 26" stroke-dasharray="4 3"/>
  <path class="fig-line" d="M320 95 L240 164" stroke-dasharray="4 3"/>
  <path class="fig-line fig-focus" d="M40 95 C120 26 240 164 320 95" stroke-width="2"/>
  <circle class="fig-box" cx="40" cy="95" r="4"/><circle class="fig-box" cx="320" cy="95" r="4"/><circle class="fig-box fig-focus" cx="120" cy="26" r="4"/><circle class="fig-box fig-focus" cx="240" cy="164" r="4"/>
  <text class="fig-text" x="132" y="24" text-anchor="start">CP1</text>
  <text class="fig-text" x="228" y="172" text-anchor="end">CP2</text>
  <text class="fig-text" x="40" y="117" text-anchor="middle">START</text>
  <text class="fig-text" x="320" y="117" text-anchor="middle">END</text>
</svg>
```
