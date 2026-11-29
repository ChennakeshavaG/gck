---
title: "Basics"
date: 2026-05-14
description: "Drawing your first shapes with fillRect, strokeRect, and clearRect."
---

In the [Foundation lesson](/library/canvas-lab/00-foundation/) you learned what Canvas is, how the coordinate system works, and what the `ctx` object does. Now it's time to draw. This lesson covers the three rectangle methods, the simplest way to put shapes on screen, plus colors, draw order, and practical examples.

## fillRect: Drawing Filled Rectangles

The simplest drawing command is `fillRect(x, y, width, height)`. It fills a rectangle with the current `fillStyle` color. You'll also see `ctx.fillText(text, x, y)` used in many demos to add labels; it draws a string at the given position using the current `ctx.font` and `fillStyle`.

**fillRect parameters:**

```js
ctx.fillRect(x, y, width, height)
```

- `x`: X of the top-left corner
- `y`: Y of the top-left corner
- `width`: how wide (in pixels)
- `height`: how tall (in pixels)

Example: `ctx.fillRect(50, 30, 200, 100)`

```figure
fillrect-example
The rectangle drawn by ctx.fillRect(50, 30, 200, 100).
```

```js canvas title="fillRect(x, y, width, height)" size=500x300
// First, set the fill color
ctx.fillStyle = 'cyan';
// Draw a rectangle at (50,50), 200 wide, 100 tall
ctx.fillRect(50, 50, 200, 100);

// Change color and draw another
ctx.fillStyle = 'deeppink';
ctx.fillRect(150, 100, 200, 100);

// Semi-transparent rectangle (the 0.6 means 60% opacity)
ctx.fillStyle = 'rgba(63, 185, 80, 0.6)';
ctx.fillRect(250, 50, 200, 150);

// Label the first rectangle
ctx.fillStyle = 'silver';
ctx.font = '12px monospace';
ctx.fillText('fillRect(50, 50, 200, 100)', 55, 95);
```

> **Try this:** Change the first rectangle's color to `'#ff2d7b'` and make its width `300`. Hit Run. Notice how the second rectangle draws on top, and the third one's `rgba` transparency lets the first one show through.

## fillStyle: Color Formats Explained

Before drawing, you set the color with `ctx.fillStyle`. Canvas accepts many color formats. Here are the most common ones:

```js canvas title="Color Formats Visual Reference" size=500x350
var y = 20;
var swatchSize = 40;

function swatch(color, label, description) {
  ctx.fillStyle = color;
  ctx.fillRect(20, y, swatchSize, swatchSize);
  ctx.strokeStyle = '#1a1a2a';
  ctx.lineWidth = 1;
  ctx.strokeRect(20, y, swatchSize, swatchSize);

  ctx.fillStyle = 'silver';
  ctx.font = 'bold 13px monospace';
  ctx.fillText(label, 75, y + 18);
  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText(description, 75, y + 35);
  y += 55;
}

swatch('tomato', "'tomato'", 'Named color (140+ built-in names)');
swatch('#00e5ff', "'#00e5ff'", 'Hex: #RRGGBB (most common on web)');
swatch('magenta', "'#f0f'", 'Hex shorthand: #RGB (same as #ff00ff)');
swatch('rgb(210, 153, 34)', "'rgb(210, 153, 34)'", 'RGB: values 0-255 for Red, Green, Blue');
swatch('rgba(0, 229, 255, 0.5)', "'rgba(0,229,255,0.5)'", 'RGBA: like RGB but with alpha (0=invisible, 1=solid)');
swatch('hsl(280, 70%, 60%)', "'hsl(280, 70%, 60%)'", 'HSL: Hue (0-360), Saturation %, Lightness %');
```

> **Which format should I use?** For beginners, **named colors** (like `'red'`, `'dodgerblue'`) are easiest. For precise control, use **hex codes** (`'#00e5ff'`). When you need transparency, use **rgba**. The `fillStyle` stays set until you change it; it's like dipping your brush in paint.

## strokeRect: Outlined Rectangles

`strokeRect(x, y, width, height)` draws just the **outline** of a rectangle, without filling the inside. You control the outline color with `strokeStyle`, thickness with `lineWidth`, and pattern with `setLineDash([dashLength, gapLength])` for dashed or dotted lines.

```js canvas title="strokeRect with Different Line Widths" size=500x300
// Thin outline (2px)
ctx.strokeStyle = 'cyan';
ctx.lineWidth = 2;
ctx.strokeRect(30, 30, 120, 80);
ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('lineWidth = 2', 40, 135);

// Medium outline (5px)
ctx.strokeStyle = 'deeppink';
ctx.lineWidth = 5;
ctx.strokeRect(180, 30, 120, 80);
ctx.fillStyle = 'gray';
ctx.fillText('lineWidth = 5', 190, 135);

// Thick outline (10px)
ctx.strokeStyle = 'limegreen';
ctx.lineWidth = 10;
ctx.strokeRect(330, 30, 120, 80);
ctx.fillStyle = 'gray';
ctx.fillText('lineWidth = 10', 340, 135);

// Dashed outline
ctx.strokeStyle = 'goldenrod';
ctx.lineWidth = 3;
ctx.setLineDash([10, 5]);
ctx.strokeRect(30, 170, 200, 80);
ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('setLineDash([10, 5])', 40, 275);
ctx.setLineDash([]);

// Dotted outline
ctx.strokeStyle = 'mediumpurple';
ctx.lineWidth = 3;
ctx.setLineDash([3, 6]);
ctx.strokeRect(260, 170, 200, 80);
ctx.fillStyle = 'gray';
ctx.fillText('setLineDash([3, 6])', 270, 275);
ctx.setLineDash([]);
```

**How lineWidth works:** The stroke is centered on the edge of the rectangle. A `lineWidth` of 10 means 5 pixels inside the edge and 5 pixels outside. This is why thick outlines can look like they're "growing" the rectangle.

```figure
stroke-width
With lineWidth = 10, the stroke sits ON the boundary line, half in, half out.
```

## clearRect: Erasing Pixels

`clearRect(x, y, width, height)` makes a rectangular area fully transparent. It erases whatever was drawn there. Think of it as a rectangular eraser.

```js canvas title="clearRect: Cutting Holes" size=500x300
// Fill the entire canvas with cyan
ctx.fillStyle = 'cyan';
ctx.fillRect(0, 0, 500, 300);

// Cut rectangular holes to reveal the background
ctx.clearRect(50, 50, 100, 80);
ctx.clearRect(200, 100, 150, 100);
ctx.clearRect(380, 30, 80, 250);

// You can draw on top of cleared areas
ctx.fillStyle = 'deeppink';
ctx.fillRect(60, 60, 30, 30);

// Label
ctx.fillStyle = 'silver';
ctx.font = '12px monospace';
ctx.fillText('cleared areas become transparent', 50, 290);
```

The most common use of `clearRect` is clearing the **entire** canvas before redrawing (for animation):

```js
// Clear everything:
ctx.clearRect(0, 0, canvas.width, canvas.height);
```

## Draw Order: What Happens When Shapes Overlap

Canvas works like painting on paper with opaque paint: the last thing you draw covers everything before it. This is called the **painter's algorithm**. Just like a real painter, the newest layer goes on top.

```js canvas title="Draw Order Matters!" size=500x300
// Draw three overlapping rectangles
// The ORDER you draw them determines what's on top

// First: pink (drawn first = on the bottom)
ctx.fillStyle = 'deeppink';
ctx.fillRect(50, 50, 180, 150);

// Second: green (covers part of red)
ctx.fillStyle = 'limegreen';
ctx.fillRect(130, 90, 180, 150);

// Third: cyan (covers parts of both)
ctx.fillStyle = 'cyan';
ctx.fillRect(210, 40, 180, 150);

// Labels showing draw order
ctx.fillStyle = 'silver';
ctx.font = 'bold 14px monospace';
ctx.fillText('1st', 80, 130);
ctx.fillText('2nd', 160, 175);
ctx.fillText('3rd', 280, 125);

// Explanation on the right
ctx.fillStyle = 'gray';
ctx.font = '12px monospace';
ctx.fillText('Drawn first', 410, 60);
ctx.fillText('= on bottom', 410, 78);
ctx.fillText('Drawn last', 410, 180);
ctx.fillText('= on top', 410, 198);
```

> **Key insight:** Canvas has no "layers" and no "z-index." If you want shape A behind shape B, draw A first. If you want to change the order later, you have to clear the canvas and redraw everything in the new order. This is why animation always follows the pattern: **clear, draw everything, repeat**.

## Practical Example: Drawing a Robot

Let's use everything we've learned to draw something fun: a robot made entirely from rectangles!

```js canvas title="Robot Made of Rectangles" size=500x400
// Background
ctx.fillStyle = 'black';
ctx.fillRect(0, 0, 500, 400);

// Main body (torso)
ctx.fillStyle = '#1a1a2a';
ctx.fillRect(190, 140, 120, 140);

// Head
ctx.fillStyle = '#1a1a2a';
ctx.fillRect(200, 50, 100, 80);

// Antenna
ctx.fillStyle = 'gray';
ctx.fillRect(245, 20, 10, 30);
ctx.fillStyle = 'deeppink';
ctx.fillRect(240, 10, 20, 15);

// Eyes
ctx.fillStyle = 'cyan';
ctx.fillRect(220, 70, 25, 20);
ctx.fillRect(255, 70, 25, 20);

// Pupils
ctx.fillStyle = 'black';
ctx.fillRect(230, 75, 10, 10);
ctx.fillRect(262, 75, 10, 10);

// Mouth
ctx.fillStyle = 'limegreen';
ctx.fillRect(225, 105, 50, 8);

// Chest panel
ctx.fillStyle = 'black';
ctx.fillRect(210, 160, 80, 60);

// Chest lights
ctx.fillStyle = 'deeppink';
ctx.fillRect(220, 170, 15, 15);
ctx.fillStyle = 'goldenrod';
ctx.fillRect(243, 170, 15, 15);
ctx.fillStyle = 'limegreen';
ctx.fillRect(266, 170, 15, 15);

// Arms
ctx.fillStyle = '#1a1a2a';
ctx.fillRect(150, 150, 35, 100);
ctx.fillRect(315, 150, 35, 100);

// Hands
ctx.fillStyle = 'gray';
ctx.fillRect(155, 250, 25, 25);
ctx.fillRect(320, 250, 25, 25);

// Legs
ctx.fillStyle = '#1a1a2a';
ctx.fillRect(205, 285, 35, 80);
ctx.fillRect(260, 285, 35, 80);

// Feet
ctx.fillStyle = 'gray';
ctx.fillRect(195, 365, 55, 20);
ctx.fillRect(250, 365, 55, 20);

// Ground shadow
ctx.fillStyle = 'rgba(200, 200, 200, 0.15)';
ctx.fillRect(170, 385, 160, 10);
```

## Practical Example: A Simple House

Another example using mostly rectangles. Notice how *draw order* matters for the windows and door (they need to be drawn *after* the wall). The roof uses `beginPath()`, `moveTo()`, `lineTo()`, and `fill()` to draw a triangle, and the moon uses `arc()` to draw a circle. These are path commands covered fully in Lesson 2.

```js canvas title="House with Rectangles (and one triangle)" size=500x350
// Sky gradient (faked with rectangles)
var skyColors = ['#0a0a0f', '#0d1520', '#102030', '#1a3050', '#2a4a6a'];
for (var i = 0; i < skyColors.length; i++) {
  ctx.fillStyle = skyColors[i];
  ctx.fillRect(0, i * 50, 500, 50);
}

// Ground
ctx.fillStyle = '#1a3a1a';
ctx.fillRect(0, 250, 500, 100);

// Grass detail
ctx.fillStyle = '#2a5a2a';
ctx.fillRect(0, 250, 500, 8);

// House wall
ctx.fillStyle = '#8b6914';
ctx.fillRect(120, 130, 200, 120);

// Roof (triangle: a path, sneak preview!)
ctx.beginPath();
ctx.moveTo(100, 130);
ctx.lineTo(220, 50);
ctx.lineTo(340, 130);
ctx.closePath();
ctx.fillStyle = 'firebrick';
ctx.fill();

// Door
ctx.fillStyle = '#5d3a1a';
ctx.fillRect(195, 180, 40, 70);
ctx.fillStyle = 'goldenrod';
ctx.fillRect(225, 218, 6, 6);

// Windows
ctx.fillStyle = 'goldenrod';
ctx.fillRect(140, 160, 35, 35);
ctx.fillRect(265, 160, 35, 35);

// Window cross-bars
ctx.fillStyle = '#5d3a1a';
ctx.fillRect(140, 175, 35, 3);
ctx.fillRect(155, 160, 3, 35);
ctx.fillRect(265, 175, 35, 3);
ctx.fillRect(280, 160, 3, 35);

// Chimney
ctx.fillStyle = '#7a3a1a';
ctx.fillRect(280, 60, 30, 70);

// Moon
ctx.beginPath();
ctx.arc(420, 60, 25, 0, Math.PI * 2);
ctx.fillStyle = 'silver';
ctx.fill();

// Stars
ctx.fillStyle = 'silver';
var stars = [[50,30],[100,70],[350,40],[300,20],[450,90],[80,120],[400,130]];
stars.forEach(function(s) {
  ctx.fillRect(s[0], s[1], 2, 2);
});
```

## Putting It All Together: Night Cityscape

Here's a more complex scene showing how many simple rectangles combine into something impressive. Study the code; it's all `fillRect`, apart from two `arc()` circles for the moon!

```js canvas title="Night Cityscape: Only Rectangles!" size=500x350
// Letters spelled out in building windows: C H A O S
var letters = {
  C: [[1,1,1],[1,0,0],[1,0,0],[1,0,0],[1,1,1]],
  H: [[1,0,1],[1,0,1],[1,1,1],[1,0,1],[1,0,1]],
  A: [[1,1,1],[1,0,1],[1,1,1],[1,0,1],[1,0,1]],
  O: [[1,1,1],[1,0,1],[1,0,1],[1,0,1],[1,1,1]],
  S: [[1,1,1],[1,0,0],[1,1,1],[0,0,1],[1,1,1]]
};

// Five buildings, each shows one letter
var buildings = [
  { x: 10,  w: 75,  top: 95,  letter: 'C', shade: 'black' },
  { x: 95,  w: 80,  top: 60,  letter: 'H', shade: '#1a1a2a' },
  { x: 190, w: 85,  top: 40,  letter: 'A', shade: 'black' },
  { x: 290, w: 80,  top: 60,  letter: 'O', shade: '#1a1a2a' },
  { x: 385, w: 75,  top: 95,  letter: 'S', shade: 'black' }
];

// Sky
ctx.fillStyle = 'black';
ctx.fillRect(0, 0, 500, 350);

// Stars
ctx.fillStyle = 'silver';
for (var i = 0; i < 30; i++) {
  var sx = Math.random() * 500;
  var sy = Math.random() * 80;
  ctx.fillRect(sx, sy, 1.5, 1.5);
}

// Moon (crescent)
ctx.fillStyle = 'silver';
ctx.beginPath();
ctx.arc(430, 30, 18, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = 'black';
ctx.beginPath();
ctx.arc(438, 24, 16, 0, Math.PI * 2);
ctx.fill();

// Draw buildings and letter-windows
var groundY = 270;
for (var b = 0; b < buildings.length; b++) {
  var bld = buildings[b];
  var grid = letters[bld.letter];

  // Building body
  ctx.fillStyle = bld.shade;
  ctx.fillRect(bld.x, bld.top, bld.w, groundY - bld.top);

  // Window grid: 3 cols x 5 rows, aligned from ground up
  var winW = 14;
  var winH = 14;
  var padX = (bld.w - 3 * winW) / 4;
  var gapY = 18;
  var bottomPad = 12;
  for (var row = 0; row < 5; row++) {
    for (var col = 0; col < 3; col++) {
      var wx = bld.x + padX + col * (winW + padX);
      var wy = groundY - bottomPad - (5 - row) * (winH + gapY);
      if (grid[row][col]) {
        var r = Math.random();
        ctx.fillStyle = r > 0.6 ? 'goldenrod' : r > 0.3 ? 'cyan' : '#e8e4d9';
      } else {
        ctx.fillStyle = Math.random() > 0.7 ? '#1a1a2a' : '#0a0a12';
      }
      ctx.fillRect(wx, wy, winW, winH);
    }
  }
}

// Antenna on tallest building (A)
ctx.fillStyle = 'gray';
ctx.fillRect(232, 20, 2, 20);
ctx.fillStyle = 'deeppink';
ctx.fillRect(230, 18, 6, 4);

// Ground
ctx.fillStyle = '#1a3a1a';
ctx.fillRect(0, groundY, 500, 80);

// Road
ctx.fillStyle = 'black';
ctx.fillRect(0, 285, 500, 65);
ctx.fillStyle = 'goldenrod';
for (var i = 0; i < 10; i++) {
  ctx.fillRect(10 + i * 52, 316, 30, 4);
}
```

## Challenges

Try these exercises to practice what you've learned. You can open your browser's console (F12) and create your own canvas, or modify the demo code above by looking at the patterns.

**Challenge 1: Traffic Light**

Draw a traffic light:

- A tall dark rectangle for the housing
- Three circles (red, yellow, green) stacked vertically
- A pole (thin rectangle) below

Hint: You know fillRect for the housing and pole. For circles, use:

```js
ctx.beginPath();
ctx.arc(x, y, radius, 0, Math.PI * 2);
ctx.fill();
```

(We'll cover arcs fully in Lesson 2!)

**Challenge 2: Checkerboard**

Draw an 8x8 checkerboard pattern:

- Use a nested for loop (row and column)
- Alternate colors based on (row + col) % 2
- Each square should be 40x40 pixels

Hint:

```js
for (var row = 0; row < 8; row++) {
  for (var col = 0; col < 8; col++) {
    if ((row + col) % 2 === 0) {
      ctx.fillStyle = '#c8c8d0';
    } else {
      ctx.fillStyle = '#1a1a2a';
    }
    ctx.fillRect(col * 40, row * 40, 40, 40);
  }
}
```

**Challenge 3: Bar Chart**

Draw a bar chart from an array of data:

```js
var data = [80, 150, 60, 200, 120];
```

- Each bar is 50px wide with 20px gaps
- Bar height = the data value
- Bars grow UP from the bottom (y = canvasHeight - value)
- Different color for each bar
- Labels underneath each bar

This is a common real-world use of Canvas!

**What you learned in this lesson:**

| Concept | How to do it |
| --- | --- |
| Set fill color | `ctx.fillStyle = '#ff0000'` |
| Set stroke color | `ctx.strokeStyle = '#00ff00'` |
| Fill a rectangle | `ctx.fillRect(x, y, w, h)` |
| Outline a rectangle | `ctx.strokeRect(x, y, w, h)` |
| Erase an area | `ctx.clearRect(x, y, w, h)` |
| Set line thickness | `ctx.lineWidth = 5` |
| Make dashed lines | `ctx.setLineDash([dash, gap])` |

Key ideas:

- (0,0) is top-left. Y goes DOWN.
- Canvas size != CSS size. Use HTML attributes.
- Later draws cover earlier draws (painter's algorithm).
- fillStyle/strokeStyle persist until you change them.

## Figures

```html figure=fillrect-example
<svg viewBox="0 0 360 156" role="img" aria-label="A rectangle whose top-left corner is at 50, 30. It is 200 pixels wide and 100 pixels tall, so its bottom-right corner is at 250, 130">
  <rect class="fig-box fig-focus" x="80" y="36" width="220" height="92" rx="2"/>
  <circle class="fig-arrowhead" cx="80" cy="36" r="3"/>
  <circle class="fig-arrowhead" cx="300" cy="128" r="3"/>
  <text class="fig-note" x="80" y="26" text-anchor="start">(50,30)</text>
  <text class="fig-text" x="190" y="26" text-anchor="middle">200px</text>
  <text class="fig-text" x="70" y="86" text-anchor="end">100px</text>
  <text class="fig-note" x="300" y="146" text-anchor="end">(250,130)</text>
</svg>
```

```html figure=stroke-width
<svg viewBox="0 0 360 176" role="img" aria-label="A thick stroke drawn along the edge of a shape. The dashed line is the boundary of the shape; half of the stroke lies outside it and half inside">
  <rect class="fig-line" x="90" y="44" width="180" height="88" stroke-width="20" opacity="0.45"/>
  <rect class="fig-line fig-focus" x="90" y="44" width="180" height="88" stroke-dasharray="5 4"/>
  <text class="fig-text" x="180" y="92" text-anchor="middle">inside</text>
  <text class="fig-note" x="180" y="22" text-anchor="middle">dashed line: the boundary of the shape</text>
  <text class="fig-note" x="180" y="164" text-anchor="middle">grey band: the stroke, 5px outside and 5px inside</text>
</svg>
```
