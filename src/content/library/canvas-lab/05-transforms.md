---
title: "Transforms"
date: 2026-05-14
description: "Translate, rotate, scale, and the critical save/restore state stack."
---

## What Is a Coordinate System?

Before we talk about transforms, let's make sure we understand the **coordinate system** that Canvas uses. If you've ever used graph paper, you already know the idea: every point on the canvas has an address made of two numbers: `x` (how far right) and `y` (how far down).

**The Canvas coordinate system:**

```figure
coordinates
The origin (0,0) is at the top-left. x increases to the right and y increases downward.
```

Notice two things that are different from math class: (1) the origin `(0,0)` is at the **top-left**, not bottom-left; (2) `y` goes **down**, not up. This is standard for all computer graphics.

```js canvas title="The Default Coordinate System" size=500x300
// Draw a grid to show the coordinate system
ctx.strokeStyle = '#1a1a2a';
ctx.lineWidth = 1;

// Vertical grid lines every 50px
for (var gx = 0; gx <= 500; gx += 50) {
  ctx.beginPath();
  ctx.moveTo(gx, 0);
  ctx.lineTo(gx, 300);
  ctx.stroke();
}

// Horizontal grid lines every 50px
for (var gy = 0; gy <= 300; gy += 50) {
  ctx.beginPath();
  ctx.moveTo(0, gy);
  ctx.lineTo(500, gy);
  ctx.stroke();
}

// Draw axes thicker
ctx.strokeStyle = 'dimgray';
ctx.lineWidth = 2;
ctx.beginPath();
ctx.moveTo(0, 0);
ctx.lineTo(500, 0);
ctx.stroke();
ctx.beginPath();
ctx.moveTo(0, 0);
ctx.lineTo(0, 300);
ctx.stroke();

// Label the origin
ctx.fillStyle = 'deeppink';
ctx.font = 'bold 14px monospace';
ctx.fillText('(0,0)', 8, 20);

// Plot some example points
var points = [
  { x: 100, y: 50,  label: '(100,50)' },
  { x: 250, y: 150, label: '(250,150)' },
  { x: 400, y: 100, label: '(400,100)' },
  { x: 150, y: 250, label: '(150,250)' },
];

points.forEach(function(p) {
  // Dot
  ctx.fillStyle = 'cyan';
  ctx.beginPath();
  ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
  ctx.fill();
  // Label
  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText(p.label, p.x + 8, p.y - 8);
});

// Axis labels
ctx.fillStyle = 'limegreen';
ctx.font = 'bold 12px monospace';
ctx.fillText('x increases →', 380, 20);
ctx.save();
ctx.translate(15, 250);
ctx.rotate(-Math.PI / 2);
ctx.fillText('y increases →', 0, 0);
ctx.restore();
```

> **Try this:** Add a new point to the `points` array, like `{ x: 300, y: 200, label: '(300,200)' }`. Hit Run and verify it appears where you expect on the grid.

## Why Transforms?

Imagine you're drawing on a sheet of graph paper taped to a table. Normally, to draw a square at position (200, 100), you'd carefully count grid lines and draw there. But there's another approach: **slide the paper** so that the (0,0) corner is at the position you want, then always draw at (0,0). The result on the paper is the same, but the second approach is much easier when you need to draw complex, repeated shapes.

**The "moving the paper, not the pen" analogy:**

```figure
pen-or-paper
Two ways to draw at the same spot: move the pen across the paper, or slide the paper under a pen that stays put.
```

Transforms use Method 2. You **transform the coordinate system** (move/rotate/scale the "paper"), then draw at simple coordinates. This is especially powerful for rotation, since calculating rotated coordinates by hand requires trigonometry, but with transforms the canvas does the math for you.

There are three basic transforms: `translate` (slide), `rotate` (spin), and `scale` (resize). Let's learn each one.

## translate(x, y): Sliding the Origin

`ctx.translate(x, y)` moves the origin point of the coordinate system. After calling `translate(200, 100)`, anything you draw at `(0, 0)` actually appears at pixel `(200, 100)` on the canvas.

**Step by step: what translate does:**

```figure
translate-origin
Before, the origin (0,0) is the top-left corner. After, the old origin is left behind (dashed) and the new origin sits further right and down.
```

Drawing at (50, 30) now appears at (250, 130) on screen.

The formula:

```js
screen_x = draw_x + 200
screen_y = draw_y + 100
```

```js canvas title="translate: Moving the Origin" size=500x300
// Without translate: draw a rect at (50, 50)
ctx.fillStyle = 'rgba(0, 229, 255, 0.3)';
ctx.fillRect(50, 50, 80, 60);
ctx.fillStyle = 'cyan';
ctx.font = '11px monospace';
ctx.fillText('fillRect(50,50,80,60)', 50, 130);

// With translate: move origin to (250, 50), then draw at (0,0)
ctx.save();
ctx.translate(250, 50);

// Mark the new origin
ctx.fillStyle = 'deeppink';
ctx.beginPath();
ctx.arc(0, 0, 4, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = 'gray';
ctx.font = '10px monospace';
ctx.fillText('new (0,0)', 8, -5);

// Draw at (0,0) in the translated system
ctx.fillStyle = 'rgba(255, 45, 123, 0.3)';
ctx.fillRect(0, 0, 80, 60);
ctx.fillStyle = 'deeppink';
ctx.font = '11px monospace';
ctx.fillText('fillRect(0,0,80,60)', 0, 80);
ctx.fillText('after translate(250,50)', 0, 95);
ctx.restore();

// Explanation at bottom
ctx.fillStyle = 'gray';
ctx.font = '13px monospace';
ctx.fillText('Both rects are the same size: different position method', 30, 260);
```

The real power of `translate` is that you can define a shape once (drawn at 0,0) and reuse it at any position. Here's the classic "stamp" pattern:

```js canvas title="translate: Stamping a Shape at Multiple Positions" size=500x300
// Define a house shape that draws at the origin
function drawHouse(color) {
  // House body
  ctx.fillStyle = '#1a1a2a';
  ctx.fillRect(0, 30, 80, 60);
  // Roof: triangle above the body
  ctx.beginPath();
  ctx.moveTo(-10, 30);
  ctx.lineTo(40, 0);
  ctx.lineTo(90, 30);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  // Door
  ctx.fillStyle = 'goldenrod';
  ctx.fillRect(30, 55, 20, 35);
}

// Now stamp the house at three positions
var positions = [
  { x: 40,  y: 100, color: 'cyan' },
  { x: 200, y: 120, color: 'deeppink' },
  { x: 360, y: 90,  color: 'limegreen' },
];

positions.forEach(function(pos) {
  ctx.save();               // Save the clean state
  ctx.translate(pos.x, pos.y); // Move origin
  drawHouse(pos.color);     // Draw at (0,0)
  ctx.restore();            // Restore clean state
});

ctx.fillStyle = 'gray';
ctx.font = '12px monospace';
ctx.fillText('Same drawHouse(): three different translate() calls', 50, 260);
```

## rotate(angle): Spinning the Coordinate System

Before we learn `rotate()`, we need to talk about **radians**. Canvas measures all angles in radians, not degrees. This trips up almost every beginner.

**Degrees vs Radians, a quick conversion chart:**

| Degrees | Radians | In code |
| --- | --- | --- |
| 0° | `0` | `0` |
| 30° | `PI / 6` ≈ 0.524 | `Math.PI / 6` |
| 45° | `PI / 4` ≈ 0.785 | `Math.PI / 4` |
| 60° | `PI / 3` ≈ 1.047 | `Math.PI / 3` |
| 90° | `PI / 2` ≈ 1.571 | `Math.PI / 2` |
| 120° | `2*PI/3` ≈ 2.094 | `2 * Math.PI / 3` |
| 180° | `PI` ≈ 3.142 | `Math.PI` |
| 270° | `3*PI/2` ≈ 4.712 | `3 * Math.PI / 2` |
| 360° | `2 * PI` ≈ 6.283 | `Math.PI * 2` |

To convert:

```js
radians = degrees * (Math.PI / 180)
degrees = radians * (180 / Math.PI)
```

`ctx.rotate(angle)` spins the coordinate system around the **current origin**. Positive angles go **clockwise** (because y points down). This is opposite to math class!

Several demos in this lesson use `ctx.globalAlpha` to make shapes semi-transparent. Setting `globalAlpha` to a value between 0 (fully transparent) and 1 (fully opaque) affects all subsequent drawing until you change it back or call `restore()`.

**The Canvas unit circle (y-axis is flipped!):**

```figure
unit-circle
Where each angle points in Canvas. Positive angles turn clockwise, negative angles turn counter-clockwise.
```

NOTE: In Canvas, positive rotation = clockwise (opposite of standard math, because Y points down)

```js canvas title="rotate: How Rotation Works" size=500x350
// Helper to convert degrees to radians
function toRad(deg) { return deg * Math.PI / 180; }

var cx = 250;
var cy = 175;

// Draw reference: un-rotated rectangle
ctx.save();
ctx.translate(cx, cy);
ctx.strokeStyle = 'dimgray';
ctx.lineWidth = 2;
ctx.setLineDash([5, 5]);
ctx.strokeRect(20, -15, 100, 30);
ctx.setLineDash([]);
ctx.fillStyle = 'dimgray';
ctx.font = '11px monospace';
ctx.fillText('0° (original)', 30, 5);
ctx.restore();

// Draw rotated rectangles at various angles
var angles = [30, 60, 90, 135];
var colors = ['cyan', 'limegreen', 'goldenrod', 'deeppink'];

angles.forEach(function(deg, i) {
  ctx.save();
  ctx.translate(cx, cy);        // 1. Move origin to center
  ctx.rotate(toRad(deg));       // 2. Rotate
  ctx.fillStyle = colors[i];
  ctx.globalAlpha = 0.5;
  ctx.fillRect(20, -15, 100, 30); // 3. Draw
  ctx.globalAlpha = 1;
  ctx.fillStyle = colors[i];
  ctx.font = '11px monospace';
  ctx.fillText(deg + '°', 50, 5);
  ctx.restore();
});

// Center dot
ctx.fillStyle = 'silver';
ctx.beginPath();
ctx.arc(cx, cy, 5, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('pivot point', cx + 8, cy - 8);
ctx.fillText('All rects: translate to center → rotate → draw', 80, 340);
```

> **Critical pattern: rotating around a specific point.** Rotation always happens around the *current* origin. So the pattern is always: (1) `translate` to the center of what you want to rotate, (2) `rotate`, (3) draw centered at (0,0). If you rotate without translating first, everything spins around the top-left corner of the canvas!

```js canvas title="rotate: A Fan of Lines from a Center Point" size=500x350
var cx = 250;
var cy = 175;

// Draw 12 colored bars radiating from center
for (var i = 0; i < 12; i++) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(i * Math.PI / 6);  // 30 degrees each step

  // Colored bar
  ctx.fillStyle = 'hsl(' + (i * 30) + ', 70%, 60%)';
  ctx.globalAlpha = 0.7;
  ctx.fillRect(60, -10, 80, 20);
  ctx.globalAlpha = 1;

  ctx.restore();
}

// Center dot
ctx.fillStyle = 'silver';
ctx.beginPath();
ctx.arc(cx, cy, 5, 0, Math.PI * 2);
ctx.fill();

ctx.fillStyle = 'gray';
ctx.font = '12px monospace';
ctx.fillText('12 rectangles, each rotated 30° more', 115, 335);
```

## scale(sx, sy): Resizing the Coordinate System

`ctx.scale(sx, sy)` stretches or shrinks the coordinate system. `scale(2, 2)` makes everything drawn after it **twice as large**. `scale(0.5, 0.5)` makes it **half size**. You can scale x and y independently to create stretching effects.

```js canvas title="scale: Growing and Shrinking" size=500x300
// Draw a star shape helper
function drawStar(size) {
  ctx.beginPath();
  for (var i = 0; i < 10; i++) {
    var r = i % 2 === 0 ? size : size * 0.4;
    var a = (i * Math.PI / 5) - Math.PI / 2;
    if (i === 0) ctx.moveTo(r * Math.cos(a), r * Math.sin(a));
    else ctx.lineTo(r * Math.cos(a), r * Math.sin(a));
  }
  ctx.closePath();
  ctx.fill();
}

// Normal size (scale 1.0)
ctx.save();
ctx.translate(80, 100);
ctx.fillStyle = 'cyan';
drawStar(30);
ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('scale(1, 1)', -25, 50);
ctx.restore();

// Scaled up (1.5x)
ctx.save();
ctx.translate(200, 100);
ctx.scale(1.5, 1.5);         // Everything 50% bigger
ctx.fillStyle = 'deeppink';
drawStar(30);                 // Same size param = bigger on screen
ctx.restore();
ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('scale(1.5, 1.5)', 165, 170);

// Scaled down (0.5x)
ctx.save();
ctx.translate(340, 100);
ctx.scale(0.5, 0.5);         // Everything half size
ctx.fillStyle = 'limegreen';
drawStar(30);
ctx.restore();
ctx.fillStyle = 'gray';
ctx.fillText('scale(0.5, 0.5)', 315, 135);

// Stretched (different x and y)
ctx.save();
ctx.translate(450, 100);
ctx.scale(0.7, 2);           // Narrow but tall
ctx.fillStyle = 'goldenrod';
drawStar(30);
ctx.restore();
ctx.fillStyle = 'gray';
ctx.fillText('scale(0.7, 2)', 415, 175);

ctx.fillStyle = 'gray';
ctx.font = '12px monospace';
ctx.fillText('Same drawStar(30) call: only the scale changes', 60, 265);
```

### Negative Scaling: Mirroring and Flipping

A negative scale value **flips** the coordinate system along that axis. `scale(-1, 1)` mirrors horizontally (like looking in a mirror), and `scale(1, -1)` flips vertically. This is incredibly useful for game sprites; draw a character facing right once, then flip it when they walk left.

```js canvas title="Negative Scale: Mirroring" size=500x300
// Draw a simple arrow pointing right
function drawArrow() {
  ctx.beginPath();
  ctx.moveTo(0, -15);
  ctx.lineTo(50, -15);
  ctx.lineTo(50, -30);
  ctx.lineTo(80, 0);
  ctx.lineTo(50, 30);
  ctx.lineTo(50, 15);
  ctx.lineTo(0, 15);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'black';
  ctx.lineWidth = 1;
  ctx.stroke();
}

// Normal
ctx.save();
ctx.translate(70, 75);
ctx.fillStyle = 'cyan';
drawArrow();
ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('Normal', -10, 45);
ctx.restore();

// Flipped horizontally: scale(-1, 1)
ctx.save();
ctx.translate(280, 75);
ctx.scale(-1, 1);            // Flip the x axis
ctx.fillStyle = 'deeppink';
drawArrow();
ctx.restore();
ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('scale(-1, 1)', 220, 120);

// Flipped vertically: scale(1, -1)
ctx.save();
ctx.translate(70, 210);
ctx.scale(1, -1);            // Flip the y axis
ctx.fillStyle = 'limegreen';
drawArrow();
ctx.restore();
ctx.fillStyle = 'gray';
ctx.fillText('scale(1, -1)', 60, 255);

// Flipped both: scale(-1, -1): same as 180° rotation
ctx.save();
ctx.translate(280, 210);
ctx.scale(-1, -1);
ctx.fillStyle = 'goldenrod';
drawArrow();
ctx.restore();
ctx.fillStyle = 'gray';
ctx.fillText('scale(-1, -1)', 220, 255);
```

## save() and restore(): The State Stack

`ctx.save()` takes a snapshot of the current state and pushes it onto a stack. `ctx.restore()` pops the most recent snapshot and restores everything. The "state" includes: transforms, fill/stroke styles, font, globalAlpha, clipping region, line width/dash, shadow settings, and more.

**Think of it like an undo stack:**

```figure
state-stack
Each save() pushes a state onto the stack. Each restore() pops the most recent one off.
```

**Golden rule:** Every `save()` MUST have a matching `restore()`. Unmatched pairs are the #1 source of transform bugs.

```js canvas title="save/restore: Preventing Transform Leaks" size=500x350
// WITHOUT save/restore: transforms accumulate (bad!)
ctx.fillStyle = 'gray';
ctx.font = '14px monospace';
ctx.fillText('WITHOUT save/restore (transforms leak):', 20, 25);

ctx.save(); // Preserve DPR scaling
ctx.translate(50, 60);
ctx.fillStyle = 'cyan';
ctx.fillRect(0, 0, 60, 40);
ctx.font = '11px monospace';
ctx.fillStyle = 'silver';
ctx.fillText('1st', 5, 25);

ctx.translate(100, 0);         // Adds to previous translate!
ctx.fillStyle = 'deeppink';
ctx.fillRect(0, 0, 60, 40);
ctx.fillStyle = 'silver';
ctx.fillText('2nd', 5, 25);

ctx.translate(100, 0);         // Adds AGAIN!
ctx.fillStyle = 'limegreen';
ctx.fillRect(0, 0, 60, 40);
ctx.fillStyle = 'silver';
ctx.fillText('3rd', 5, 25);

ctx.restore(); // Restore DPR scaling (instead of setTransform which would nuke it)

// WITH save/restore: each transform is independent (good!)
ctx.fillStyle = 'gray';
ctx.font = '14px monospace';
ctx.fillText('WITH save/restore (each independent):', 20, 155);

var items = [
  { x: 50,  color: 'cyan' },
  { x: 200, color: 'deeppink' },
  { x: 350, color: 'limegreen' },
];

items.forEach(function(item, i) {
  ctx.save();
  ctx.translate(item.x, 180);
  ctx.rotate(i * 0.3);
  ctx.fillStyle = item.color;
  ctx.fillRect(0, 0, 60, 40);
  ctx.fillStyle = 'silver';
  ctx.font = '13px monospace';
  ctx.fillText((i + 1) + '', 25, 25);
  ctx.restore();               // Back to clean state!
});

ctx.fillStyle = 'gray';
ctx.font = '12px monospace';
ctx.fillText('Top row: translates stacked. Bottom: each isolated.', 30, 310);
```

## Transform Order Matters!

This is the single most confusing thing about transforms: **the order you apply transforms changes the result**. "Translate then rotate" is NOT the same as "rotate then translate." Think of each transform as acting on the *already-transformed* coordinate system.

**Visualizing transform order:**

Translate-then-Rotate:

1. Move origin to (200, 100)
2. Rotate axes 45°
3. Draw

Rotate-then-Translate:

1. Rotate axes 45°
2. Move along NEW rotated axes
3. Draw

```figure
transform-order
The same two steps in a different order put the shape in a different place.
```

The difference: "translate" moves along the CURRENT axes. After a rotate, the axes point in a different direction!

```js canvas title="Transform Order: Same Operations, Different Results" size=500x350
var angle = Math.PI / 6;  // 30 degrees

// Show origin
ctx.fillStyle = 'goldenrod';
ctx.beginPath();
ctx.arc(0, 0, 6, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = 'goldenrod';
ctx.font = '11px monospace';
ctx.fillText('origin (0,0)', 10, 20);

// Method 1: Translate THEN Rotate
ctx.save();
ctx.translate(130, 150);       // Step 1: move origin
ctx.rotate(angle);             // Step 2: rotate
ctx.fillStyle = 'rgba(0, 229, 255, 0.6)';
ctx.fillRect(-40, -25, 80, 50);
ctx.fillStyle = 'cyan';
ctx.font = '11px monospace';
ctx.fillText('translate', -30, -5);
ctx.fillText('then rotate', -30, 10);
ctx.restore();

// Method 2: Rotate THEN Translate
ctx.save();
ctx.rotate(angle);             // Step 1: rotate axes
ctx.translate(300, 80);        // Step 2: move along rotated axes
ctx.fillStyle = 'rgba(255, 45, 123, 0.6)';
ctx.fillRect(-40, -25, 80, 50);
ctx.fillStyle = 'deeppink';
ctx.font = '11px monospace';
ctx.fillText('rotate', -25, -5);
ctx.fillText('then translate', -25, 10);
ctx.restore();

ctx.fillStyle = 'gray';
ctx.font = '12px monospace';
ctx.fillText('Same angle + distance, different order = different result', 30, 330);
```

## setTransform() vs transform(): Reset vs Accumulate

Canvas gives you three lower-level transform methods:
- `ctx.transform(a, b, c, d, e, f)` multiplies the current transform by a new one (they **accumulate**)
- `ctx.setTransform(a, b, c, d, e, f)` **replaces** the current transform entirely (resets first)
- `ctx.getTransform()` returns the current transform as a `DOMMatrix` object (read-only)

**The 2D transformation matrix:**

Canvas uses a 3x3 matrix internally, but you only set 6 values:

```figure
matrix
The six values you set, and what each one controls. The bottom row is always 0, 0, 1.
```

The default (identity) matrix: `a=1, b=0, c=0, d=1, e=0, f=0`

`ctx.setTransform(1, 0, 0, 1, 0, 0)` resets to default.

What the convenient methods do internally:

| Convenient method | Internally |
| --- | --- |
| `translate(tx, ty)` | `transform(1, 0, 0, 1, tx, ty)` |
| `rotate(angle)` | `transform(cos, sin, -sin, cos, 0, 0)` |
| `scale(sx, sy)` | `transform(sx, 0, 0, sy, 0, 0)` |

```js canvas title="setTransform vs transform: Reset vs Accumulate" size=500x300
// Demonstrate transform() accumulation
ctx.fillStyle = 'gray';
ctx.font = '13px monospace';
ctx.fillText('transform() accumulates:', 20, 25);

ctx.save(); // Preserve DPR scaling around the entire setTransform demo

// First transform: translate right
ctx.transform(1, 0, 0, 1, 50, 50);
ctx.fillStyle = 'rgba(0, 229, 255, 0.5)';
ctx.fillRect(0, 0, 40, 40);
ctx.fillStyle = 'cyan';
ctx.font = '10px monospace';
ctx.fillText('1st', 10, 25);

// Second transform: adds to first
ctx.transform(1, 0, 0, 1, 70, 0);
ctx.fillStyle = 'rgba(63, 185, 80, 0.5)';
ctx.fillRect(0, 0, 40, 40);
ctx.fillStyle = 'limegreen';
ctx.fillText('2nd', 10, 25);

// Third transform: adds to both
ctx.transform(1, 0, 0, 1, 70, 0);
ctx.fillStyle = 'rgba(255, 45, 123, 0.5)';
ctx.fillRect(0, 0, 40, 40);
ctx.fillStyle = 'deeppink';
ctx.fillText('3rd', 10, 25);

// Now use setTransform to REPLACE (reset + set)
ctx.setTransform(1, 0, 0, 1, 0, 0);  // Back to identity
ctx.fillStyle = 'gray';
ctx.font = '13px monospace';
ctx.fillText('setTransform() replaces entirely:', 20, 155);

// setTransform with a skew: replaces everything
ctx.setTransform(1, 0, 0.3, 1, 50, 170);
ctx.fillStyle = 'rgba(210, 153, 34, 0.5)';
ctx.fillRect(0, 0, 100, 40);
ctx.fillStyle = 'goldenrod';
ctx.font = '11px monospace';
ctx.fillText('Skewed!', 10, 25);

ctx.restore(); // Restore DPR scaling (setTransform calls above are now harmless)

ctx.fillStyle = 'gray';
ctx.font = '12px monospace';
ctx.fillText('setTransform ignores all previous transforms', 50, 265);
```

## Common Transform Mistakes

Every beginner hits these. Learn them now so you can spot them immediately.

> **Mistake #1, forgetting save/restore:** Transforms accumulate. If you translate(100, 0) in a loop without restoring, each iteration adds another 100px. Your shapes fly off-screen.
>
> **Mistake #2, rotating without translating first:** `rotate()` spins around the origin (0,0), which is the top-left corner by default. If you want to rotate a shape in-place, translate to its center first.
>
> **Mistake #3, wrong transform order:** Transforms apply to the *current* coordinate system. If you rotate first, then translate, the translation follows the rotated axes.
>
> **Mistake #4, scale affects everything:** `scale(2, 2)` doubles not just shapes, but also line widths, text sizes, and translations. If you `scale(2,2)` then `translate(50, 0)`, you actually move 100 pixels.

```js canvas title="Common Mistake: Rotate Without Translate" size=500x300
// Wrong: rotate without translating to center
ctx.fillStyle = 'gray';
ctx.font = '13px monospace';
ctx.fillText('WRONG: rotate without translate', 20, 25);

ctx.save();
ctx.rotate(0.3);
ctx.fillStyle = 'rgba(255, 45, 123, 0.4)';
ctx.fillRect(100, 50, 80, 50);
ctx.fillStyle = 'deeppink';
ctx.font = '10px monospace';
ctx.fillText('Spins around (0,0)!', 105, 80);
ctx.restore();

// Right: translate to center, then rotate
ctx.fillStyle = 'gray';
ctx.font = '13px monospace';
ctx.fillText('RIGHT: translate to center first', 20, 175);

ctx.save();
ctx.translate(140, 230);      // Move to center of where we want the rect
ctx.rotate(0.3);
ctx.fillStyle = 'rgba(63, 185, 80, 0.4)';
ctx.fillRect(-40, -25, 80, 50);  // Draw centered at origin
ctx.fillStyle = 'limegreen';
ctx.font = '10px monospace';
ctx.fillText('Spins in place!', -35, 5);
ctx.restore();

// Mark both pivot points
ctx.fillStyle = 'goldenrod';
ctx.beginPath();
ctx.arc(0, 0, 5, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = 'gray';
ctx.font = '10px monospace';
ctx.fillText('pivot', 8, 10);

ctx.fillStyle = 'goldenrod';
ctx.beginPath();
ctx.arc(140, 230, 5, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = 'gray';
ctx.fillText('pivot', 148, 228);
```

## Practical: Spinning Loading Indicator

Transforms are perfect for radial patterns. This loading spinner draws 12 lines at equal angles, with one highlighted to create the spinning effect. It uses `requestAnimationFrame` to run a loop that redraws each frame; the next lesson covers animation in full detail.

```js canvas title="Loading Spinner: Transforms + Animation" size=300x300
var cx = 150;
var cy = 150;
var numLines = 12;
var frame = 0;

function loop() {
  ctx.clearRect(0, 0, 300, 300);

  ctx.save();
  ctx.translate(cx, cy);

  for (var i = 0; i < numLines; i++) {
    ctx.save();
    ctx.rotate(i * (Math.PI * 2 / numLines));

    // Opacity fades based on distance from the "active" line
    var distance = (frame - i + numLines) % numLines;
    var alpha = 1 - (distance / numLines) * 0.8;

    ctx.globalAlpha = alpha;
    ctx.strokeStyle = 'cyan';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -30);
    ctx.lineTo(0, -55);
    ctx.stroke();

    ctx.restore();
  }

  ctx.restore();

  // Advance every 5 frames for visible rotation
  frame = (frame + 0.1) % numLines;

  __raf = requestAnimationFrame(loop);
}
loop();
```

## Practical: Solar System, Orbits Within Orbits

The real power of transforms shows when you **nest** them. Here, the Earth orbits the Sun, and the Moon orbits the Earth. Each orbit is just a `rotate` + `translate` inside the parent's coordinate system.

*Note: This demo advances by a fixed amount each frame for simplicity. On a 120Hz screen it will spin faster. Lesson 6 (Animation) teaches delta-time, the proper way to make motion frame-rate independent.*

```js canvas title="Solar System: Nested Transforms" size=500x400
var time = 0;

function loop() {
  ctx.clearRect(0, 0, 500, 400);

  // Starfield background
  ctx.fillStyle = 'black';
  ctx.fillRect(0, 0, 500, 400);

  // Move to center of canvas (the Sun's position)
  ctx.save();
  ctx.translate(250, 200);

  // Draw the Sun
  ctx.fillStyle = 'goldenrod';
  ctx.shadowColor = 'goldenrod';
  ctx.shadowBlur = 20;
  ctx.beginPath();
  ctx.arc(0, 0, 25, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  // --- Earth orbit ---
  // Draw orbit path
  ctx.strokeStyle = '#1a1a2a';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(0, 0, 110, 0, Math.PI * 2);
  ctx.stroke();

  // Rotate for Earth's position in orbit
  ctx.save();
  ctx.rotate(time * 0.5);        // Earth orbital speed
  ctx.translate(110, 0);         // Move to orbit radius

  // Draw Earth
  ctx.fillStyle = 'cyan';
  ctx.beginPath();
  ctx.arc(0, 0, 10, 0, Math.PI * 2);
  ctx.fill();

  // --- Moon orbit (nested inside Earth's transform!) ---
  ctx.strokeStyle = '#1a1a2a';
  ctx.beginPath();
  ctx.arc(0, 0, 25, 0, Math.PI * 2);
  ctx.stroke();

  ctx.save();
  ctx.rotate(time * 3);          // Moon orbits faster
  ctx.translate(25, 0);

  // Draw Moon
  ctx.fillStyle = 'gray';
  ctx.beginPath();
  ctx.arc(0, 0, 4, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();  // End Moon
  ctx.restore();  // End Earth

  // --- Mars orbit ---
  ctx.strokeStyle = '#1a1a2a';
  ctx.beginPath();
  ctx.arc(0, 0, 170, 0, Math.PI * 2);
  ctx.stroke();

  ctx.save();
  ctx.rotate(time * 0.3);        // Mars is slower
  ctx.translate(170, 0);

  ctx.fillStyle = 'deeppink';
  ctx.beginPath();
  ctx.arc(0, 0, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();  // End Mars

  ctx.restore();  // End Sun/center

  // Labels
  ctx.fillStyle = 'dimgray';
  ctx.font = '11px monospace';
  ctx.fillText('Nested transforms: Moon orbits Earth which orbits Sun', 60, 385);

  time += 0.02;
  __raf = requestAnimationFrame(loop);
}
loop();
```

## Practical: Fractal Tree with Recursive Transforms

Recursion + transforms = fractals. Each branch translates to its end, rotates, scales down, and draws another branch. The tree emerges from simple rules repeated.

```js canvas title="Fractal Tree: Recursive Transforms" size=500x400
ctx.fillStyle = 'black';
ctx.fillRect(0, 0, 500, 400);

function drawBranch(depth, maxDepth) {
  if (depth > maxDepth) return;

  // Branch length gets shorter each level
  var len = 80 * Math.pow(0.72, depth);

  // Color shifts from brown to green
  var green = Math.floor(80 + (depth / maxDepth) * 150);
  ctx.strokeStyle = 'rgb(80, ' + green + ', 50)';
  ctx.lineWidth = Math.max(1, 8 - depth);
  ctx.lineCap = 'round';

  // Draw this branch segment (going "up" in local coords)
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -len);
  ctx.stroke();

  // Move to the end of this branch
  ctx.translate(0, -len);

  // Left branch
  ctx.save();
  ctx.rotate(-0.4 - Math.random() * 0.2);  // Slight randomness
  ctx.scale(0.85, 0.85);
  drawBranch(depth + 1, maxDepth);
  ctx.restore();

  // Right branch
  ctx.save();
  ctx.rotate(0.4 + Math.random() * 0.2);
  ctx.scale(0.85, 0.85);
  drawBranch(depth + 1, maxDepth);
  ctx.restore();
}

// Start from bottom center
ctx.save();
ctx.translate(250, 390);
drawBranch(0, 8);
ctx.restore();

ctx.fillStyle = 'dimgray';
ctx.font = '11px monospace';
ctx.fillText('Each branch: translate to end, rotate, scale down, recurse', 55, 15);
```

## Practical: Tiling Pattern

Transforms make it easy to create repeating patterns. Define a tile at the origin, then translate to stamp it across a grid. Add rotation for visual interest.

```js canvas title="Tiling Pattern with Transforms" size=500x350
var tileSize = 50;

function drawTile(row, col) {
  // Alternating pattern
  var isEven = (row + col) % 2 === 0;
  var hue = (row * 30 + col * 45) % 360;

  ctx.save();
  ctx.translate(col * tileSize + tileSize / 2,
                row * tileSize + tileSize / 2);

  // Background square
  ctx.fillStyle = isEven ? 'black' : '#1a1a2a';
  ctx.fillRect(-tileSize / 2, -tileSize / 2, tileSize, tileSize);

  // Rotated diamond shape inside
  ctx.rotate(Math.PI / 4);     // 45 degrees
  ctx.fillStyle = 'hsla(' + hue + ', 60%, 50%, 0.4)';
  ctx.fillRect(-15, -15, 30, 30);

  // Smaller rotated square
  ctx.rotate(Math.PI / 6);
  ctx.fillStyle = 'hsla(' + hue + ', 70%, 60%, 0.5)';
  ctx.fillRect(-8, -8, 16, 16);

  ctx.restore();
}

// Draw 7 x 10 grid of tiles
for (var row = 0; row < 7; row++) {
  for (var col = 0; col < 10; col++) {
    drawTile(row, col);
  }
}
```

## Transform Sandbox: Step-by-Step Visualization

This demo shows how a sequence of transforms builds up. Each colored rectangle shows the coordinate system after one more transform is applied. Watch how the origin (dot) moves and the axes rotate.

```js canvas title="Transform Pipeline: Visualizing Each Step" size=500x400
// We'll show 4 steps of transforms
// Step 0: Original state
// Step 1: translate(150, 200)
// Step 2: rotate(30°)
// Step 3: scale(1.5, 0.8)

function drawAxes(len, label) {
  // X axis
  ctx.strokeStyle = 'deeppink';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(len, 0);
  ctx.stroke();
  // Arrow
  ctx.beginPath();
  ctx.moveTo(len - 6, -4);
  ctx.lineTo(len, 0);
  ctx.lineTo(len - 6, 4);
  ctx.stroke();

  // Y axis
  ctx.strokeStyle = 'limegreen';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, len);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-4, len - 6);
  ctx.lineTo(0, len);
  ctx.lineTo(4, len - 6);
  ctx.stroke();

  // Origin dot
  ctx.fillStyle = 'goldenrod';
  ctx.beginPath();
  ctx.arc(0, 0, 4, 0, Math.PI * 2);
  ctx.fill();

  // Label
  if (label) {
    ctx.fillStyle = 'silver';
    ctx.font = '10px monospace';
    ctx.fillText(label, 6, -8);
  }
}

// Step 0: default axes
ctx.globalAlpha = 0.3;
drawAxes(60, '');
ctx.globalAlpha = 1;
ctx.fillStyle = 'dimgray';
ctx.font = '10px monospace';
ctx.fillText('Step 0: default', 8, 75);

// Step 1: translate
ctx.save();
ctx.translate(150, 200);
ctx.globalAlpha = 0.5;
drawAxes(60, 'Step 1');
ctx.globalAlpha = 1;
ctx.fillStyle = 'dimgray';
ctx.font = '10px monospace';
ctx.fillText('translate(150,200)', 8, 75);

// Step 2: rotate 30°
ctx.rotate(Math.PI / 6);
ctx.globalAlpha = 0.7;
drawAxes(60, 'Step 2');
ctx.globalAlpha = 1;
ctx.fillStyle = 'dimgray';
ctx.font = '10px monospace';
ctx.fillText('+ rotate(30°)', 8, 75);

// Step 3: scale
ctx.scale(1.5, 0.8);
ctx.globalAlpha = 1;
drawAxes(60, 'Step 3');
ctx.fillStyle = 'dimgray';
ctx.font = '10px monospace';
ctx.fillText('+ scale(1.5, 0.8)', 8, 75);

// Draw a shape in the final coordinate system
ctx.fillStyle = 'rgba(0, 229, 255, 0.3)';
ctx.fillRect(20, 20, 60, 40);
ctx.strokeStyle = 'cyan';
ctx.lineWidth = 1;
ctx.strokeRect(20, 20, 60, 40);

ctx.restore();

// Legend
ctx.fillStyle = 'gray';
ctx.font = '12px monospace';
ctx.fillText('Red axis = X, Green axis = Y, Dot = origin', 100, 385);
ctx.fillText('Each step transforms the CURRENT coordinate system', 80, 370);
```

## Practical: Analog Clock

Let's combine everything into a detailed clock face. This uses `translate` for centering, `rotate` for each hour/minute mark, and `save/restore` to keep each element independent.

```js canvas title="Analog Clock: Putting It All Together" size=400x400
var cx = 200;
var cy = 200;
var radius = 150;

ctx.save();
ctx.translate(cx, cy);  // Center everything

// --- Clock face background ---
ctx.fillStyle = 'black';
ctx.beginPath();
ctx.arc(0, 0, radius + 10, 0, Math.PI * 2);
ctx.fill();

// --- Outer ring ---
ctx.beginPath();
ctx.arc(0, 0, radius, 0, Math.PI * 2);
ctx.strokeStyle = '#1a1a2a';
ctx.lineWidth = 4;
ctx.stroke();

// --- Hour marks (thick) ---
for (var h = 0; h < 12; h++) {
  ctx.save();
  ctx.rotate(h * Math.PI / 6);    // 30° per hour
  ctx.fillStyle = 'silver';
  ctx.fillRect(-3, -radius + 10, 6, 20);
  ctx.restore();
}

// --- Minute marks (thin) ---
for (var m = 0; m < 60; m++) {
  if (m % 5 === 0) continue;      // Skip hour positions
  ctx.save();
  ctx.rotate(m * Math.PI / 30);   // 6° per minute
  ctx.fillStyle = '#1a1a2a';
  ctx.fillRect(-1, -radius + 15, 2, 10);
  ctx.restore();
}

// --- Hour numbers ---
ctx.font = 'bold 20px sans-serif';
ctx.fillStyle = 'gray';
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
for (var n = 1; n <= 12; n++) {
  var angle = (n * Math.PI / 6) - Math.PI / 2;
  var numRadius = radius - 42;
  ctx.fillText(
    n.toString(),
    numRadius * Math.cos(angle),
    numRadius * Math.sin(angle)
  );
}

// --- Hour hand (pointing to 10 o'clock) ---
ctx.save();
ctx.rotate((10 / 12) * Math.PI * 2 - Math.PI / 2);
ctx.fillStyle = 'silver';
ctx.beginPath();
ctx.moveTo(-5, 10);
ctx.lineTo(0, -80);
ctx.lineTo(5, 10);
ctx.closePath();
ctx.fill();
ctx.restore();

// --- Minute hand (pointing to 50 minutes) ---
ctx.save();
ctx.rotate((50 / 60) * Math.PI * 2 - Math.PI / 2);
ctx.fillStyle = 'cyan';
ctx.beginPath();
ctx.moveTo(-3, 10);
ctx.lineTo(0, -110);
ctx.lineTo(3, 10);
ctx.closePath();
ctx.fill();
ctx.restore();

// --- Second hand (pointing to 30 seconds) ---
ctx.save();
ctx.rotate((30 / 60) * Math.PI * 2 - Math.PI / 2);
ctx.strokeStyle = 'deeppink';
ctx.lineWidth = 1.5;
ctx.beginPath();
ctx.moveTo(0, 15);
ctx.lineTo(0, -120);
ctx.stroke();
ctx.restore();

// --- Center cap ---
ctx.fillStyle = 'deeppink';
ctx.beginPath();
ctx.arc(0, 0, 6, 0, Math.PI * 2);
ctx.fill();

ctx.restore();
```

> **What you learned in this lesson:**
> - **Coordinate system:** Origin at top-left, y goes down, x goes right
> - **translate(x, y):** Slides the origin, the "moving the paper" concept
> - **rotate(radians):** Spins the coordinate system around the current origin (clockwise = positive)
> - **scale(sx, sy):** Stretches/shrinks; negative values mirror/flip
> - **save()/restore():** Stack-based state management; always pair them
> - **Transform order matters:** Each transform acts on the already-transformed system
> - **setTransform() vs transform():** Reset-and-set vs accumulate
> - **The 2x3 matrix:** [scaleX, skewY, skewX, scaleY, translateX, translateY]
> - **Nested transforms:** Inner coordinate systems ride on outer ones (solar system pattern)
> - **Recursive transforms:** Fractals emerge from repeated translate+rotate+scale

## Figures

```html figure=coordinates
<svg viewBox="0 0 360 212" role="img" aria-label="Canvas axes starting at (0,0) in the top-left corner: x increases to the right, y increases downward. Three points are plotted: (50,30), (200,100) and (400,250)">
  <defs>
    <marker id="coordinates-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <path class="fig-line" d="M44 30 H274" marker-end="url(#coordinates-arrow)"/>
  <path class="fig-line" d="M44 30 V184" marker-end="url(#coordinates-arrow)"/>
  <circle class="fig-box fig-focus" cx="44" cy="30" r="4"/>
  <text class="fig-text" x="44" y="18" text-anchor="middle">(0,0)</text>
  <text class="fig-note" x="356" y="34" text-anchor="end">x increases</text>
  <text class="fig-note" x="8" y="204" text-anchor="start">y increases</text>
  <circle class="fig-arrowhead" cx="74" cy="48" r="3.5"/>
  <text class="fig-text" x="82" y="52" text-anchor="start">(50,30)</text>
  <circle class="fig-arrowhead" cx="164" cy="90" r="3.5"/>
  <text class="fig-text" x="172" y="94" text-anchor="start">(200,100)</text>
  <circle class="fig-arrowhead" cx="284" cy="180" r="3.5"/>
  <text class="fig-text" x="292" y="184" text-anchor="start">(400,250)</text>
</svg>
```

```html figure=pen-or-paper
<svg viewBox="0 0 360 180" role="img" aria-label="Method 1, move the pen: the pen travels across the paper to (200,100) and draws there. Method 2, move the paper: the paper slides from its dashed starting position so its corner sits under the pen, and the pen stays at (0,0)">
  <defs>
    <marker id="pen-or-paper-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-text" x="88" y="16" text-anchor="middle">Method 1: Move the pen</text>
  <rect class="fig-box" x="8" y="38" width="160" height="100"/>
  <path class="fig-line" d="M8 38 L90 84.5" marker-end="url(#pen-or-paper-arrow)"/>
  <circle class="fig-box fig-focus" cx="96" cy="88" r="4"/>
  <text class="fig-note" x="160" y="54" text-anchor="end">pen moves</text>
  <text class="fig-note" x="160" y="68" text-anchor="end">to (200,100)</text>
  <text class="fig-text" x="96" y="110" text-anchor="middle">draw here</text>
  <text class="fig-text" x="272" y="16" text-anchor="middle">Method 2: Move the paper</text>
  <rect class="fig-line" x="192" y="38" width="120" height="80" stroke-dasharray="4 3"/>
  <rect class="fig-box" x="232" y="68" width="120" height="80"/>
  <path class="fig-line" d="M192 38 L226.5 64" marker-end="url(#pen-or-paper-arrow)"/>
  <circle class="fig-box fig-focus" cx="232" cy="68" r="4"/>
  <text class="fig-note" x="292" y="104" text-anchor="middle">paper slides</text>
  <text class="fig-note" x="292" y="118" text-anchor="middle">under the pen</text>
  <text class="fig-text" x="272" y="170" text-anchor="middle">pen stays at (0,0)</text>
</svg>
```

```html figure=translate-origin
<svg viewBox="0 0 360 160" role="img" aria-label="Two canvases. Before translate(200, 100) the origin (0,0) and its axes sit at the top-left corner. After translate(200, 100) the old origin is shown dashed in the corner and the new origin (0,0), with its axes, sits to the right and below it">
  <defs>
    <marker id="translate-origin-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-text" x="8" y="14" text-anchor="start">Before</text>
  <text class="fig-text" x="8" y="28" text-anchor="start">translate(200, 100)</text>
  <rect class="fig-box" x="8" y="40" width="160" height="110"/>
  <path class="fig-line fig-focus" d="M8 40 H66" marker-end="url(#translate-origin-arrow)"/>
  <path class="fig-line fig-focus" d="M8 40 V98" marker-end="url(#translate-origin-arrow)"/>
  <circle class="fig-box fig-focus" cx="8" cy="40" r="4"/>
  <text class="fig-text" x="20" y="60" text-anchor="start">(0,0)</text>
  <text class="fig-text" x="192" y="14" text-anchor="start">After</text>
  <text class="fig-text" x="192" y="28" text-anchor="start">translate(200, 100)</text>
  <rect class="fig-box" x="192" y="40" width="160" height="110"/>
  <path class="fig-line" d="M192 40 H236" stroke-dasharray="4 3"/>
  <path class="fig-line" d="M192 40 V84" stroke-dasharray="4 3"/>
  <circle class="fig-line" cx="192" cy="40" r="4" stroke-dasharray="2 2"/>
  <text class="fig-note" x="204" y="60" text-anchor="start">old origin</text>
  <path class="fig-line fig-focus" d="M262 84 H320" marker-end="url(#translate-origin-arrow)"/>
  <path class="fig-line fig-focus" d="M262 84 V140" marker-end="url(#translate-origin-arrow)"/>
  <circle class="fig-box fig-focus" cx="262" cy="84" r="4"/>
  <text class="fig-text" x="272" y="104" text-anchor="start">(0,0)</text>
  <text class="fig-text" x="272" y="118" text-anchor="start">new origin</text>
</svg>
```

```html figure=unit-circle
<svg viewBox="0 0 360 224" role="img" aria-label="Two crossed axes through a centre point. 0 degrees is on the right, 90 degrees or PI over 2 at the bottom, 180 degrees or PI on the left, 270 degrees or minus PI over 2 at the top. An arrow turning downward from 0 is marked positive, clockwise; an arrow turning upward from 0 is marked negative, counter-clockwise">
  <defs>
    <marker id="unit-circle-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <path class="fig-line" d="M100 112 H260"/>
  <path class="fig-line" d="M180 42 V182"/>
  <circle class="fig-box fig-focus" cx="180" cy="112" r="4"/>
  <path class="fig-line fig-focus" d="M219.4 105.1 A40 40 0 0 0 193.7 74.4" marker-end="url(#unit-circle-arrow)"/>
  <path class="fig-line fig-focus" d="M219.4 118.9 A40 40 0 0 1 193.7 149.6" marker-end="url(#unit-circle-arrow)"/>
  <text class="fig-text" x="230" y="70" text-anchor="start">negative</text>
  <text class="fig-note" x="230" y="84" text-anchor="start">(counter-clockwise)</text>
  <text class="fig-text" x="230" y="148" text-anchor="start">positive</text>
  <text class="fig-note" x="230" y="162" text-anchor="start">(clockwise)</text>
  <text class="fig-text" x="266" y="116" text-anchor="start">0° (0)</text>
  <text class="fig-text" x="180" y="202" text-anchor="middle">90° (PI/2)</text>
  <text class="fig-text" x="94" y="116" text-anchor="end">180° (PI)</text>
  <text class="fig-text" x="180" y="30" text-anchor="middle">270° (-PI/2)</text>
</svg>
```

```html figure=state-stack
<svg viewBox="0 0 360 136" role="img" aria-label="Four stacks in a row. After save() the stack holds A. After a second save() it holds A and B, with B on top. After restore() B is popped and the stack holds A. After a second restore() A is popped and the stack is empty">
  <defs>
    <marker id="state-stack-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-text" x="45" y="14" text-anchor="middle">save()</text>
  <path class="fig-line" d="M45 20 V38" marker-end="url(#state-stack-arrow)"/>
  <rect class="fig-line" x="13" y="42" width="64" height="24" stroke-dasharray="4 3"/>
  <rect class="fig-box fig-focus" x="13" y="66" width="64" height="24"/>
  <text class="fig-text" x="45" y="82" text-anchor="middle">State A</text>
  <text class="fig-note" x="45" y="108" text-anchor="middle">Stack: [A]</text>
  <text class="fig-text" x="135" y="14" text-anchor="middle">save()</text>
  <path class="fig-line" d="M135 20 V38" marker-end="url(#state-stack-arrow)"/>
  <rect class="fig-box" x="103" y="66" width="64" height="24"/>
  <text class="fig-text" x="135" y="82" text-anchor="middle">State A</text>
  <rect class="fig-box fig-focus" x="103" y="42" width="64" height="24"/>
  <text class="fig-text" x="135" y="58" text-anchor="middle">State B</text>
  <text class="fig-note" x="135" y="108" text-anchor="middle">Stack: [A,B]</text>
  <text class="fig-text" x="225" y="14" text-anchor="middle">restore()</text>
  <path class="fig-line" d="M225 20 V38" marker-end="url(#state-stack-arrow)"/>
  <rect class="fig-line" x="193" y="42" width="64" height="24" stroke-dasharray="4 3"/>
  <rect class="fig-box" x="193" y="66" width="64" height="24"/>
  <text class="fig-text" x="225" y="82" text-anchor="middle">State A</text>
  <text class="fig-note" x="225" y="108" text-anchor="middle">Stack: [A]</text>
  <text class="fig-note" x="225" y="124" text-anchor="middle">(B popped)</text>
  <text class="fig-text" x="315" y="14" text-anchor="middle">restore()</text>
  <path class="fig-line" d="M315 20 V38" marker-end="url(#state-stack-arrow)"/>
  <rect class="fig-line" x="283" y="42" width="64" height="24" stroke-dasharray="4 3"/>
  <rect class="fig-line" x="283" y="66" width="64" height="24" stroke-dasharray="4 3"/>
  <text class="fig-note" x="315" y="108" text-anchor="middle">Stack: []</text>
  <text class="fig-note" x="315" y="124" text-anchor="middle">(A popped)</text>
</svg>
```

```html figure=transform-order
<svg viewBox="0 0 360 134" role="img" aria-label="Two canvases, each starting from the origin in the top-left corner. Translate-then-Rotate: the path runs right and then down along the normal axes, and the shape ends up tilted at (200,100). Rotate-then-Translate: the path runs diagonally along the rotated axes, and the tilted shape ends up lower and further left, moved along the rotated axis">
  <text class="fig-text" x="8" y="14" text-anchor="start">Translate-then-Rotate</text>
  <rect class="fig-box" x="8" y="24" width="160" height="102"/>
  <path class="fig-line fig-focus" d="M8 24 H72 V39" stroke-width="2"/>
  <path class="fig-box fig-focus" d="M72 39 L89 56 L72 73 L55 56 z"/>
  <circle class="fig-box fig-focus" cx="8" cy="24" r="4"/>
  <text class="fig-note" x="162" y="102" text-anchor="end">tilted at</text>
  <text class="fig-note" x="162" y="116" text-anchor="end">(200,100)</text>
  <text class="fig-text" x="192" y="14" text-anchor="start">Rotate-then-Translate</text>
  <rect class="fig-box" x="192" y="24" width="160" height="102"/>
  <path class="fig-line fig-focus" d="M192 24 L237.3 69.3 L223.1 83.4" stroke-width="2"/>
  <path class="fig-box fig-focus" d="M214.6 74.9 L231.6 91.9 L214.6 108.9 L197.6 91.9 z"/>
  <circle class="fig-box fig-focus" cx="192" cy="24" r="4"/>
  <text class="fig-note" x="346" y="102" text-anchor="end">moved along</text>
  <text class="fig-note" x="346" y="116" text-anchor="end">rotated axis</text>
</svg>
```

```html figure=matrix
<svg viewBox="0 0 360 96" role="img" aria-label="A 3 by 3 matrix with rows a c e, b d f, and 0 0 1, equal to a matrix with rows scaleX skewX translateX, skewY scaleY translateY, and 0 0 1">
  <path class="fig-line" d="M30 12 H24 V84 H30"/>
  <path class="fig-line" d="M92 12 H98 V84 H92"/>
  <text class="fig-text" x="39" y="32" text-anchor="middle">a</text>
  <text class="fig-text" x="61" y="32" text-anchor="middle">c</text>
  <text class="fig-text" x="83" y="32" text-anchor="middle">e</text>
  <text class="fig-text" x="39" y="52" text-anchor="middle">b</text>
  <text class="fig-text" x="61" y="52" text-anchor="middle">d</text>
  <text class="fig-text" x="83" y="52" text-anchor="middle">f</text>
  <text class="fig-note" x="39" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="61" y="72" text-anchor="middle">0</text>
  <text class="fig-note" x="83" y="72" text-anchor="middle">1</text>
  <text class="fig-text" x="115" y="52" text-anchor="middle">=</text>
  <path class="fig-line" d="M138 12 H132 V84 H138"/>
  <path class="fig-line" d="M330 12 H336 V84 H330"/>
  <text class="fig-text" x="144" y="32" text-anchor="start">scaleX</text>
  <text class="fig-text" x="200" y="32" text-anchor="start">skewX</text>
  <text class="fig-text" x="256" y="32" text-anchor="start">translateX</text>
  <text class="fig-text" x="144" y="52" text-anchor="start">skewY</text>
  <text class="fig-text" x="200" y="52" text-anchor="start">scaleY</text>
  <text class="fig-text" x="256" y="52" text-anchor="start">translateY</text>
  <text class="fig-note" x="144" y="72" text-anchor="start">0</text>
  <text class="fig-note" x="200" y="72" text-anchor="start">0</text>
  <text class="fig-note" x="256" y="72" text-anchor="start">1</text>
</svg>
```
