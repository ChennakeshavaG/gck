---
title: "Appendix: The Math Behind Curves"
date: 2026-05-17
description: "Lerps, Bezier equations, Bernstein polynomials, and why every curve is just nested interpolation."
---

## The Math Behind Curves

In [Lesson 2](/library/canvas-lab/02-paths/), you used `quadraticCurveTo` and `bezierCurveTo` to draw curves. This appendix shows you **why they work**: the actual math, derived from scratch, with no prerequisites beyond basic algebra.

Everything starts with one idea: **lerp**.

## Lerp (Linear Interpolation)

**Interpolation** = finding values between two known values.\
**Linear** = in a straight line.\
**Lerp** = find the point that sits some fraction of the way between A and B.

**Building the formula step by step:**

Example: `A=10`, `B=50`, you want the point 30% of the way.

| Step | Calculation |
| --- | --- |
| Distance from A to B | `B - A = 40` |
| 30% of that distance | `0.3 x 40 = 12` |
| Start at A, walk 12 | `10 + 12 = 22` |

As a formula:

```
result = A + t * (B - A)
```

Distribute the terms:

```
result = A + t*B - t*A
result = A*(1 - t) + B*t
```

Final form:

```
lerp(A, B, t) = (1-t)*A + t*B
```

**t** is a fraction from 0 to 1. Think of it as "how far along." **(1-t)** is the leftover. If t is 0.3, then (1-t) is 0.7. Together they are weights that say how much each point contributes:

| t | Weights | Mix |
| --- | --- | --- |
| `t=0.0` | `(1.0)*A + (0.0)*B` | all A, none of B |
| `t=0.3` | `(0.7)*A + (0.3)*B` | mostly A, some B |
| `t=0.5` | `(0.5)*A + (0.5)*B` | equal mix |
| `t=1.0` | `(0.0)*A + (1.0)*B` | none of A, all B |

```figure
lerp-points
Where each t lands: at A, 30% toward B, midpoint, at B.
```

The weights always sum to 1: `(1-t) + t = 1`

This keeps you on the line between A and B. If they didn't sum to 1, you'd fly past the endpoints.

For 2D points, apply lerp to x and y separately:

```js
x = (1-t) * Ax  +  t * Bx
y = (1-t) * Ay  +  t * By
```

```js canvas title="Lerp: A Point Sliding from A to B" size=500x220 readonly
// Visualize lerp: a point sliding from A to B
var ax = 50, ay = 180;
var bx = 450, by = 180;
var t = 0;

function draw() {
  ctx.clearRect(0, 0, w, h);

  // Line from A to B
  ctx.strokeStyle = '#1a1a2a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(ax, ay);
  ctx.lineTo(bx, by);
  ctx.stroke();

  // Lerp calculation
  var px = (1 - t) * ax + t * bx;
  var py = (1 - t) * ay + t * by;

  // Point A
  ctx.fillStyle = 'cyan';
  ctx.beginPath();
  ctx.arc(ax, ay, 6, 0, Math.PI * 2);
  ctx.fill();

  // Point B
  ctx.fillStyle = 'deeppink';
  ctx.beginPath();
  ctx.arc(bx, by, 6, 0, Math.PI * 2);
  ctx.fill();

  // Lerped point
  ctx.fillStyle = 'limegreen';
  ctx.beginPath();
  ctx.arc(px, py, 8, 0, Math.PI * 2);
  ctx.fill();

  // Labels
  ctx.fillStyle = 'gray';
  ctx.font = '14px monospace';
  ctx.fillText('A', ax - 5, ay - 15);
  ctx.fillText('B', bx - 5, by - 15);
  ctx.fillStyle = 'limegreen';
  ctx.fillText('t = ' + t.toFixed(2), px - 25, py - 20);

  // Formula
  ctx.fillStyle = 'silver';
  ctx.font = '13px monospace';
  ctx.fillText('lerp(A, B, t) = (1-t)*A + t*B', 120, 40);

  t += 0.005;
  if (t > 1) t = 0;
  requestAnimationFrame(draw);
}
draw();
```

That green dot is lerp in action. It computes `(1-t)*A + t*B` for every value of t from 0 to 1, tracing a straight line. Simple, but this is the only operation you need to build any curve.

## Quadratic Bezier (3 Points, Degree 2)

A quadratic Bezier curve uses 3 points:

- `P0` = start (curve passes through this)
- `P1` = control (the "magnet" that pulls the curve)
- `P2` = end (curve passes through this)

The curve always starts at P0 and ends at P2. It bends toward P1 but never touches it.

The curve is built from **two levels of lerp**:

**Level 1:** Two lerps running in parallel.

```
A(t) = lerp(P0, P1, t)
     = (1-t)*P0 + t*P1

B(t) = lerp(P1, P2, t)
     = (1-t)*P1 + t*P2
```

- `A(t)`: slide along `P0` to `P1`
- `B(t)`: slide along `P1` to `P2`

**Level 2:** Lerp between those two results.

```
C(t) = lerp(A, B, t)
     = (1-t)*A(t) + t*B(t)
```

`C(t)`: this is the curve point.

```figure
quadratic-lerps
A slides along P0 to P1, B slides along P1 to P2, and C, between A and B, is the curve point.
```

### Deriving the Formula

Substitute Level 1 into Level 2:

```
C(t) = (1-t) * A(t) + t * B(t)
```

Replace A(t) and B(t) with their definitions:

```
C(t) = (1-t) * [(1-t)*P0 + t*P1]
     + t     * [(1-t)*P1 + t*P2]
```

Multiply through each bracket:

```
C(t) = (1-t)(1-t)*P0 + (1-t)*t*P1
     + t*(1-t)*P1    + t*t*P2
```

Simplify the powers:

```
C(t) = (1-t)^2 * P0
     + (1-t)*t * P1
     + t*(1-t) * P1
     + t^2     * P2
```

The two middle terms both have P1. Combine them:

```
(1-t)*t + t*(1-t) = 2*(1-t)*t
```

Final result:

```
C(t) = (1-t)^2   * P0
     + 2*(1-t)*t * P1
     + t^2       * P2
```

| Term | What it is |
| --- | --- |
| `(1-t)^2` | weight of P0 |
| `2*(1-t)*t` | weight of P1 |
| `t^2` | weight of P2 |

```js canvas title="Quadratic Bezier: Seeing the Lerps" size=500x320 readonly
// De Casteljau construction: see the lerps build the curve
var p0 = { x: 60, y: 280 };
var p1 = { x: 250, y: 30 };
var p2 = { x: 440, y: 280 };
var t = 0;
var trail = [];

function draw() {
  ctx.clearRect(0, 0, w, h);

  // Control polygon
  ctx.strokeStyle = '#1a1a2a';
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(p0.x, p0.y);
  ctx.lineTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.stroke();
  ctx.setLineDash([]);

  // Level 1 lerps
  var ax = (1 - t) * p0.x + t * p1.x;
  var ay = (1 - t) * p0.y + t * p1.y;
  var bx = (1 - t) * p1.x + t * p2.x;
  var by = (1 - t) * p1.y + t * p2.y;

  // Level 1 line
  ctx.strokeStyle = 'goldenrod';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(ax, ay);
  ctx.lineTo(bx, by);
  ctx.stroke();

  // Level 2 lerp = curve point
  var cx = (1 - t) * ax + t * bx;
  var cy = (1 - t) * ay + t * by;
  trail.push({ x: cx, y: cy });

  // Draw the curve trail
  if (trail.length > 1) {
    ctx.strokeStyle = 'cyan';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(trail[0].x, trail[0].y);
    for (var i = 1; i < trail.length; i++) {
      ctx.lineTo(trail[i].x, trail[i].y);
    }
    ctx.stroke();
  }

  // Control points
  ctx.fillStyle = 'cyan';
  ctx.beginPath(); ctx.arc(p0.x, p0.y, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(p2.x, p2.y, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'deeppink';
  ctx.beginPath(); ctx.arc(p1.x, p1.y, 5, 0, Math.PI * 2); ctx.fill();

  // Intermediate points
  ctx.fillStyle = 'goldenrod';
  ctx.beginPath(); ctx.arc(ax, ay, 4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(bx, by, 4, 0, Math.PI * 2); ctx.fill();

  // Curve point
  ctx.fillStyle = 'limegreen';
  ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill();

  // Labels
  ctx.font = '13px monospace';
  ctx.fillStyle = 'cyan';
  ctx.fillText('P0', p0.x - 20, p0.y + 20);
  ctx.fillText('P2', p2.x + 8, p2.y + 20);
  ctx.fillStyle = 'deeppink';
  ctx.fillText('P1', p1.x + 8, p1.y - 5);
  ctx.fillStyle = 'limegreen';
  ctx.fillText('t=' + t.toFixed(2), cx + 12, cy - 5);

  t += 0.004;
  if (t > 1) { t = 0; trail = []; }
  requestAnimationFrame(draw);
}
draw();
```

Watch the yellow line (Level 1 lerps) slide along the control polygon. The green dot (Level 2 lerp) traces the curve. That's all a Bezier curve is: lerps of lerps, evaluated at every t from 0 to 1.

## Cubic Bezier (4 Points, Degree 3)

A cubic Bezier adds one more point and one more level of lerp:

- `P0` = start (curve passes through)
- `P1` = control point 1 (pulls curve near the start)
- `P2` = control point 2 (pulls curve near the end)
- `P3` = end (curve passes through)

Two control points allow S-curves: P1 pulls one direction, P2 pulls another.

**Three levels of lerp:**

Level 1 (3 lerps):

```js
A = lerp(P0, P1, t)
B = lerp(P1, P2, t)
C = lerp(P2, P3, t)
```

Level 2 (2 lerps):

```js
D = lerp(A, B, t)
E = lerp(B, C, t)
```

Level 3 (1 lerp):

```js
F = lerp(D, E, t)
```

`F` is the curve point.

```figure
cubic-lerps
Level 1 gives A, B and C on the control lines. Level 2 gives D and E between them. Level 3 gives F, the curve point.
```

### Deriving the Formula

Same substitution process as quadratic, one more level deep:

```
F(t) = lerp(D, E, t)
     = (1-t)*D(t) + t*E(t)

D(t) = (1-t)*A(t) + t*B(t)
E(t) = (1-t)*B(t) + t*C(t)

A(t) = (1-t)*P0 + t*P1
B(t) = (1-t)*P1 + t*P2
C(t) = (1-t)*P2 + t*P3
```

Substituting all the way down and collecting terms:

```
F(t) = (1-t)^3 * P0
     + 3*(1-t)^2*t * P1
     + 3*(1-t)*t^2 * P2
     + t^3 * P3
```

```js canvas title="Cubic Bezier: Three Levels of Lerp" size=500x320 readonly
// De Casteljau construction for cubic bezier
var p0 = { x: 50, y: 280 };
var p1 = { x: 150, y: 30 };
var p2 = { x: 350, y: 30 };
var p3 = { x: 450, y: 280 };
var t = 0;
var trail = [];

function lerp(a, b, t) {
  return { x: (1-t)*a.x + t*b.x, y: (1-t)*a.y + t*b.y };
}

function draw() {
  ctx.clearRect(0, 0, w, h);

  // Control polygon
  ctx.strokeStyle = '#1a1a2a';
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.moveTo(p0.x, p0.y);
  ctx.lineTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.lineTo(p3.x, p3.y);
  ctx.stroke();
  ctx.setLineDash([]);

  // Level 1
  var a = lerp(p0, p1, t);
  var b = lerp(p1, p2, t);
  var c = lerp(p2, p3, t);

  // Level 2
  var d = lerp(a, b, t);
  var e = lerp(b, c, t);

  // Level 3 = curve point
  var f = lerp(d, e, t);
  trail.push(f);

  // Level 1 lines
  ctx.strokeStyle = 'goldenrod';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.lineTo(c.x, c.y);
  ctx.stroke();

  // Level 2 line
  ctx.strokeStyle = 'mediumpurple';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(d.x, d.y);
  ctx.lineTo(e.x, e.y);
  ctx.stroke();

  // Curve trail
  if (trail.length > 1) {
    ctx.strokeStyle = 'cyan';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(trail[0].x, trail[0].y);
    for (var i = 1; i < trail.length; i++) {
      ctx.lineTo(trail[i].x, trail[i].y);
    }
    ctx.stroke();
  }

  // Control points
  ctx.fillStyle = 'cyan';
  ctx.beginPath(); ctx.arc(p0.x, p0.y, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(p3.x, p3.y, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'deeppink';
  ctx.beginPath(); ctx.arc(p1.x, p1.y, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(p2.x, p2.y, 5, 0, Math.PI * 2); ctx.fill();

  // Level 1 points
  ctx.fillStyle = 'goldenrod';
  ctx.beginPath(); ctx.arc(a.x, a.y, 4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(b.x, b.y, 4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(c.x, c.y, 4, 0, Math.PI * 2); ctx.fill();

  // Level 2 points
  ctx.fillStyle = 'mediumpurple';
  ctx.beginPath(); ctx.arc(d.x, d.y, 4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(e.x, e.y, 4, 0, Math.PI * 2); ctx.fill();

  // Curve point
  ctx.fillStyle = 'limegreen';
  ctx.beginPath(); ctx.arc(f.x, f.y, 7, 0, Math.PI * 2); ctx.fill();

  // Labels
  ctx.font = '12px monospace';
  ctx.fillStyle = 'cyan';
  ctx.fillText('P0', p0.x - 20, p0.y + 18);
  ctx.fillText('P3', p3.x + 8, p3.y + 18);
  ctx.fillStyle = 'deeppink';
  ctx.fillText('P1', p1.x + 8, p1.y - 5);
  ctx.fillText('P2', p2.x + 8, p2.y - 5);
  ctx.fillStyle = 'limegreen';
  ctx.fillText('t=' + t.toFixed(2), f.x + 12, f.y - 5);

  t += 0.003;
  if (t > 1) { t = 0; trail = []; }
  requestAnimationFrame(draw);
}
draw();
```

Three lerp levels visible: yellow (Level 1), purple (Level 2), green dot (Level 3 = curve point). More levels = more control = smoother shapes.

## Why the Coefficients Work

The coefficients in the Bezier formulas aren't arbitrary. They come from a fundamental identity: **(1-t) + t = 1**. Raise both sides to any power and expand:

**The binomial theorem** says how to expand (a + b)^n. And if a + b = 1, then (a + b)^n = 1 for any n.

Here a = (1-t), b = t, so:

Degree 2 (quadratic):

```
((1-t) + t)^2 = 1
(1-t)^2 + 2*(1-t)*t + t^2 = 1
```

These are the coefficients from the quadratic formula!

Degree 3 (cubic):

```
((1-t) + t)^3 = 1
(1-t)^3 + 3*(1-t)^2*t
        + 3*(1-t)*t^2 + t^3 = 1
```

These are the coefficients from the cubic formula!

These weight functions are called **Bernstein polynomials** (named after Sergei Bernstein, a Russian mathematician). Because they always sum to 1 (and none is negative while t is between 0 and 1), the curve point is always a **weighted average** of the control points. It can never escape the shape formed by connecting the outermost points (the **convex hull**).

The numbers in front (1, 2, 1 for quadratic; 1, 3, 3, 1 for cubic) are **binomial coefficients**. They come from **Pascal's triangle**, where each number is the sum of the two above it:

```figure
pascal
Pascal's triangle: Row 2 is the quadratic, Row 3 the cubic, Row 4 the quartic (degree 4).
```

Each row gives the coefficients for that degree. The numbers tell you "how many ways" each weight appears when you expand the nested lerps.

### Verifying the Endpoints

You can check that the curve really passes through P0 and the last point by plugging in t=0 and t=1:

Quadratic at `t=0`:

```
(1-0)^2*P0 + 2*(1-0)*0*P1 + 0^2*P2
= 1*P0 + 0 + 0
= P0                at start
```

Quadratic at `t=1`:

```
(1-1)^2*P0 + 2*(1-1)*1*P1 + 1^2*P2
= 0 + 0 + 1*P2
= P2                at end
```

Same logic for cubic:

- `t=0` gives `P0` (only the first term survives)
- `t=1` gives `P3` (only the last term survives)

Control points get zero weight at both endpoints. They only have influence between 0 and 1.

## The General Pattern

| Degree | Points | Endpoints | Control pts | Pascal's row | Shape |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | 2 | 0 | 1, 1 | line |
| 2 | 3 | 2 | 1 | 1, 2, 1 | one bend |
| 3 | 4 | 2 | 2 | 1, 3, 3, 1 | S-curve |
| n | n+1 | 2 | n-1 | row n | |

Always 2 endpoints (start and end). Everything else is a control point.

## Why Canvas Stops at Cubic

Higher degrees (5 or more points) are mathematically valid. You could build a degree-10 curve with 11 points. But nobody does, for three reasons:

1. INSTABILITY: Move one control point slightly and the entire curve wobbles unpredictably.
2. UNNECESSARY: Any shape can be made by chaining multiple cubics end to end. Fonts, SVG, Figma, and Photoshop all do this.
3. PERFORMANCE: More levels = more lerps per point. Cubic is the sweet spot.

| One degree-10 curve | Chained cubics |
| --- | --- |
| hard to control | 3-4 points each |
| wobbles everywhere | edit one, rest stays |
| slow to compute | fast and predictable |

Canvas only provides `quadraticCurveTo` (degree 2) and `bezierCurveTo` (degree 3) because that's all anyone needs. Complex shapes like font glyphs and vector illustrations are made from dozens of short cubics stitched together, not one high-degree monster.

## The Core Insight

Every smooth curve in computer graphics is **lerps stacked on lerps**. One level = line. Two levels = quadratic. Three levels = cubic. The operation never changes; you just add layers.

The Bezier formula, Bernstein polynomials, and binomial coefficients are all just the algebra that falls out when you substitute nested lerps into each other. If you understand `(1-t)*A + t*B`, you understand the whole thing.

## Figures

```html figure=lerp-points
<svg viewBox="0 0 360 122" role="img" aria-label="A straight line from A to B with four points marked on it: t=0.0 at A, t=0.3 which is 30% toward B, t=0.5 at the midpoint, and t=1.0 at B">
  <path class="fig-line" d="M40 46 H320"/>
  <circle class="fig-box" cx="40" cy="46" r="4"/><circle class="fig-box" cx="320" cy="46" r="4"/>
  <circle class="fig-box fig-focus" cx="124" cy="46" r="4"/><circle class="fig-box fig-focus" cx="180" cy="46" r="4"/>
  <text class="fig-text" x="40" y="28" text-anchor="middle">A</text>
  <text class="fig-text" x="320" y="28" text-anchor="middle">B</text>
  <text class="fig-text" x="40" y="70" text-anchor="middle">t=0.0</text>
  <text class="fig-text" x="124" y="70" text-anchor="middle">t=0.3</text>
  <text class="fig-text" x="180" y="70" text-anchor="middle">t=0.5</text>
  <text class="fig-text" x="320" y="70" text-anchor="middle">t=1.0</text>
  <text class="fig-note" x="40" y="88" text-anchor="middle">at A</text>
  <text class="fig-note" x="180" y="88" text-anchor="middle">midpoint</text>
  <text class="fig-note" x="320" y="88" text-anchor="middle">at B</text>
  <text class="fig-note" x="124" y="106" text-anchor="middle">30% toward B</text>
</svg>
```

```html figure=quadratic-lerps
<svg viewBox="0 0 360 176" role="img" aria-label="Three points P0, P1 and P2 joined by dashed lines. Point A sits on the line from P0 to P1 and point B on the line from P1 to P2. A line joins A and B, and point C on that line lies on the curve from P0 to P2">
  <path class="fig-line" d="M50 146 L180 34 L310 146" stroke-dasharray="4 3"/>
  <path class="fig-line fig-focus" d="M50 146 Q180 34 310 146" stroke-width="2"/>
  <path class="fig-line" d="M102 101.2 L232 78.8" stroke-width="1.5"/>
  <circle class="fig-box" cx="50" cy="146" r="4"/><circle class="fig-box" cx="180" cy="34" r="4"/><circle class="fig-box" cx="310" cy="146" r="4"/>
  <circle class="fig-box" cx="102" cy="101.2" r="3.5"/><circle class="fig-box" cx="232" cy="78.8" r="3.5"/>
  <circle class="fig-arrowhead" cx="154" cy="92.2" r="4.5"/>
  <text class="fig-text" x="180" y="20" text-anchor="middle">P1</text>
  <text class="fig-text" x="50" y="166" text-anchor="middle">P0</text>
  <text class="fig-text" x="310" y="166" text-anchor="middle">P2</text>
  <text class="fig-text" x="92" y="100" text-anchor="end">A</text>
  <text class="fig-text" x="242" y="78" text-anchor="start">B</text>
  <text class="fig-text" x="154" y="114" text-anchor="middle">C</text>
</svg>
```

```html figure=cubic-lerps
<svg viewBox="0 0 360 190" role="img" aria-label="Four points P0 to P3 joined by dashed lines. Points A, B and C sit on those three lines. Points D and E sit on the lines from A to B and from B to C. Point F, on the line from D to E, lies on the curve from P0 to P3">
  <path class="fig-line" d="M40 164 L100 40 L260 40 L320 164" stroke-dasharray="4 3"/>
  <path class="fig-line fig-focus" d="M40 164 C100 40 260 40 320 164" stroke-width="2"/>
  <path class="fig-line" d="M64 114.4 L164 40 L284 89.6"/>
  <path class="fig-line" d="M104 84.6 L212 59.8" stroke-width="1.5"/>
  <circle class="fig-box" cx="40" cy="164" r="4"/><circle class="fig-box" cx="100" cy="40" r="4"/><circle class="fig-box" cx="260" cy="40" r="4"/><circle class="fig-box" cx="320" cy="164" r="4"/>
  <circle class="fig-box" cx="64" cy="114.4" r="3.5"/><circle class="fig-box" cx="164" cy="40" r="3.5"/><circle class="fig-box" cx="284" cy="89.6" r="3.5"/>
  <circle class="fig-box" cx="104" cy="84.6" r="3.5"/><circle class="fig-box" cx="212" cy="59.8" r="3.5"/>
  <circle class="fig-arrowhead" cx="147.2" cy="74.7" r="4.5"/>
  <text class="fig-text" x="100" y="26" text-anchor="middle">P1</text>
  <text class="fig-text" x="260" y="26" text-anchor="middle">P2</text>
  <text class="fig-text" x="40" y="184" text-anchor="middle">P0</text>
  <text class="fig-text" x="320" y="184" text-anchor="middle">P3</text>
  <text class="fig-text" x="54" y="114" text-anchor="end">A</text>
  <text class="fig-text" x="164" y="28" text-anchor="middle">B</text>
  <text class="fig-text" x="294" y="92" text-anchor="start">C</text>
  <text class="fig-text" x="104" y="74" text-anchor="middle">D</text>
  <text class="fig-text" x="218" y="52" text-anchor="start">E</text>
  <text class="fig-text" x="148" y="96" text-anchor="middle">F</text>
</svg>
```

```html figure=pascal
<svg viewBox="0 0 360 140" role="img" aria-label="Pascal's triangle, rows 0 to 4: 1; 1 1; 1 2 1, marked quadratic; 1 3 3 1, marked cubic; 1 4 6 4 1, marked quartic, degree 4">
  <text class="fig-note" x="12" y="24">Row 0</text>
  <text class="fig-note" x="12" y="50">Row 1</text>
  <text class="fig-note" x="12" y="76">Row 2</text>
  <text class="fig-note" x="12" y="102">Row 3</text>
  <text class="fig-note" x="12" y="128">Row 4</text>
  <g class="fig-text" text-anchor="middle">
    <text x="150" y="24">1</text>
    <text x="137" y="50">1</text><text x="163" y="50">1</text>
    <text x="124" y="76">1</text><text x="150" y="76">2</text><text x="176" y="76">1</text>
    <text x="111" y="102">1</text><text x="137" y="102">3</text><text x="163" y="102">3</text><text x="189" y="102">1</text>
    <text x="98" y="128">1</text><text x="124" y="128">4</text><text x="150" y="128">6</text><text x="176" y="128">4</text><text x="202" y="128">1</text>
  </g>
  <text class="fig-note" x="226" y="76">quadratic</text>
  <text class="fig-note" x="226" y="102">cubic</text>
  <text class="fig-note" x="226" y="128">quartic (degree 4)</text>
</svg>
```
