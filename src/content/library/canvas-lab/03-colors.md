---
title: "Colors & Styles"
date: 2026-05-14
description: "A deep dive into color theory, gradients, patterns, transparency, compositing, line styles, and shadows on the Canvas."
---

## How Computers Represent Color

Before we paint anything, let's understand how color works on screens. Your monitor has millions of tiny lights, each made of **three sub-pixels**: one red, one green, and one blue. By mixing these three colors of light at different intensities, your screen can create virtually any color you can see.

This is called the **RGB color model**. Each channel (Red, Green, Blue) ranges from 0 (off) to 255 (full brightness). That gives us 256 x 256 x 256 = over 16 million possible colors.

**Think of it like stage lighting.** Imagine three spotlights in a dark theater: one red, one green, one blue. Point them all at the same spot on the wall:

```figure
rgb-mixing
Three spotlights, red, green and blue, pointed at the same spot on the wall.
```

Key insight: mixing *light* is **additive**. Adding more light makes things brighter. This is the opposite of mixing paint, where adding more paint makes things darker.

The demos below use `beginPath()` and `arc()` from Lesson 2 to draw circles. Here, we focus on *color* rather than shape.

```js canvas title="RGB Color Mixing: Additive Light" size=500x400
// Draw three overlapping circles to show additive color mixing
// Just like three colored spotlights on a stage

var centerX = 250;  // center of the canvas
var centerY = 160;  // vertical center for the circles
var radius = 90;    // how big each circle is
var spread = 60;    // how far apart the centers are

// Enable "lighter" blending (a composite mode covered later in this lesson)
// that simulates real light mixing
ctx.globalCompositeOperation = 'lighter';
ctx.globalAlpha = 1;   // full-strength light

// Red spotlight (top-left position)
ctx.fillStyle = 'rgb(255, 0, 0)';
ctx.beginPath();
ctx.arc(centerX - spread, centerY - 30, radius, 0, Math.PI * 2);
ctx.fill();

// Green spotlight (top-right position)
ctx.fillStyle = 'rgb(0, 255, 0)';
ctx.beginPath();
ctx.arc(centerX + spread, centerY - 30, radius, 0, Math.PI * 2);
ctx.fill();

// Blue spotlight (bottom-center position)
ctx.fillStyle = 'rgb(0, 0, 255)';
ctx.beginPath();
ctx.arc(centerX, centerY + 50, radius, 0, Math.PI * 2);
ctx.fill();

// Reset compositing mode and alpha
ctx.globalAlpha = 1;
ctx.globalCompositeOperation = 'source-over';

// Labels
ctx.fillStyle = 'gray';
ctx.font = '13px monospace';
ctx.textAlign = 'center';
ctx.fillText('Red + Green = Yellow', 250, 310);
ctx.fillText('Red + Blue = Magenta', 250, 330);
ctx.fillText('Green + Blue = Cyan', 250, 350);
ctx.fillText('All three = White', 250, 370);
ctx.textAlign = 'left';
```

> **Try this:** Change `globalAlpha` from `1` to `0.6` for dimmer spotlights, or `0.3` for subtle blending. Watch how the overlap colors get darker: dimmer lights add up to less.

## Color Formats Canvas Understands

Canvas accepts any color format that CSS understands. Let's explore each one so you know your options.

> **Named Colors:** CSS has 140+ built-in color names like `crimson`, `cornflowerblue`, `salmon`. Easy to read, but limited palette.
>
> **Hex (#rrggbb):** Each pair of hex digits represents a channel: `#ff0000` = red 255, green 0, blue 0. Compact, widely used.
>
> **RGB (r, g, b):** `rgb(255, 0, 0)`, same as hex but easier to read. Values 0-255 per channel.
>
> **RGBA (r, g, b, a):** Like RGB but with an alpha (opacity) channel from 0.0 (invisible) to 1.0 (solid).
>
> **HSL (h, s%, l%):** Hue (0-360 degrees on a color wheel), Saturation (0-100%), Lightness (0-100%). Often more intuitive; we'll explore this next.

```js canvas title="All Color Formats Side by Side" size=500x340
// Each color format paints the same kind of rectangle
// so you can see how they all work

var formats = [
  { val: 'crimson',                   label: "Named:  'crimson'" },
  { val: '#00e5ff',                   label: "Hex:    '#00e5ff'" },
  { val: 'rgb(63, 185, 80)',          label: "RGB:    rgb(63, 185, 80)" },
  { val: 'rgba(247, 120, 186, 0.7)',  label: "RGBA:   rgba(247,120,186, 0.7)" },
  { val: 'hsl(210, 100%, 60%)',       label: "HSL:    hsl(210, 100%, 60%)" },
  { val: 'hsla(45, 100%, 50%, 0.8)',  label: "HSLA:   hsla(45, 100%, 50%, 0.8)" },
];

formats.forEach(function(c, i) {
  var y = 15 + i * 53;

  // Draw the color swatch
  ctx.fillStyle = c.val;
  ctx.fillRect(20, y, 160, 40);

  // Draw a thin border so you can see translucent colors
  ctx.strokeStyle = '#1a1a2a';
  ctx.lineWidth = 1;
  ctx.strokeRect(20, y, 160, 40);

  // Label on the right
  ctx.fillStyle = 'silver';
  ctx.font = '12px monospace';
  ctx.fillText(c.label, 195, y + 25);
});
```

## The HSL Color Model: Your Secret Weapon

RGB makes you juggle three numbers to get a color. **HSL (Hue, Saturation, Lightness)** lets you think about color the way you already do: pick a color, decide how bold it should be, then choose how light or dark.

**Hue**: "What color?" Pick a spot on the rainbow. It is a number from 0 to 360, like degrees on a circle. 0 is red, 120 is green, 240 is blue, and 360 wraps back to red.

**Saturation**: "How vivid?" At 100% the color is pure and vibrant. At 0% all the color drains out and you get gray.

**Lightness**: "How light or dark?" 0% is always black, 100% is always white, and 50% gives you the true color.

```figure
hue-wheel
The Hue Color Wheel (degrees).
```

- Saturation: center (gray) to edge (vivid)
- Lightness: separate axis: 0% black, 100% white

HSL is incredibly useful in code because you can generate harmonious color schemes just by shifting the hue angle, and you can create tints and shades by adjusting lightness.

```js canvas title="The Hue Wheel: All 360 Degrees" size=500x400
// Draw a visual hue wheel by painting thin slices
var centerX = 170;
var centerY = 190;
var outerRadius = 140;
var innerRadius = 80;

// Draw 360 slices, one per degree of hue
for (var angle = 0; angle < 360; angle++) {
  var startRad = (angle - 90) * Math.PI / 180;  // start at top
  var endRad = (angle - 89) * Math.PI / 180;

  ctx.fillStyle = 'hsl(' + angle + ', 100%, 50%)';
  ctx.beginPath();
  ctx.arc(centerX, centerY, outerRadius, startRad, endRad);
  ctx.arc(centerX, centerY, innerRadius, endRad, startRad, true);
  ctx.closePath();
  ctx.fill();
}

// Labels for key hues
ctx.fillStyle = 'silver';
ctx.font = '12px monospace';
ctx.textAlign = 'center';
ctx.fillText('0 Red', centerX, centerY - outerRadius - 8);
ctx.fillText('180 Cyan', centerX, centerY + outerRadius + 16);
ctx.fillText('90', centerX + outerRadius + 18, centerY + 4);
ctx.fillText('270', centerX - outerRadius - 18, centerY + 4);

// Show saturation/lightness variations on the right
var startX = 350;
ctx.textAlign = 'left';
ctx.fillStyle = 'silver';
ctx.font = 'bold 13px sans-serif';
ctx.fillText('Saturation:', startX, 30);

// Same hue (210 = blue), varying saturation
for (var s = 0; s <= 100; s += 20) {
  var x = startX + (s / 100) * 120;
  ctx.fillStyle = 'hsl(210, ' + s + '%, 50%)';
  ctx.fillRect(x, 40, 22, 22);
}
ctx.fillStyle = 'gray';
ctx.font = '10px monospace';
ctx.fillText('0%              100%', startX, 76);

ctx.fillStyle = 'silver';
ctx.font = 'bold 13px sans-serif';
ctx.fillText('Lightness:', startX, 105);

// Same hue, varying lightness
for (var l = 0; l <= 100; l += 10) {
  var lx = startX + (l / 100) * 120;
  ctx.fillStyle = 'hsl(210, 100%, ' + l + '%)';
  ctx.fillRect(lx, 115, 13, 22);
}
ctx.fillStyle = 'gray';
ctx.font = '10px monospace';
ctx.fillText('0%              100%', startX, 151);

// Show a complementary color scheme
ctx.fillStyle = 'silver';
ctx.font = 'bold 13px sans-serif';
ctx.fillText('Complementary:', startX, 185);
ctx.fillText('(hue + 180)', startX, 200);

var baseHue = 210;
ctx.fillStyle = 'hsl(' + baseHue + ', 80%, 55%)';
ctx.fillRect(startX, 215, 50, 35);
ctx.fillStyle = 'hsl(' + (baseHue + 180) + ', 80%, 55%)';
ctx.fillRect(startX + 65, 215, 50, 35);

ctx.fillStyle = 'gray';
ctx.font = '10px monospace';
ctx.fillText('210', startX + 15, 265);
ctx.fillText('30', startX + 80, 265);

// Triadic scheme
ctx.fillStyle = 'silver';
ctx.font = 'bold 13px sans-serif';
ctx.fillText('Triadic:', startX, 295);
ctx.fillText('(hue +120 each)', startX, 310);

for (var t = 0; t < 3; t++) {
  ctx.fillStyle = 'hsl(' + (baseHue + t * 120) + ', 80%, 55%)';
  ctx.fillRect(startX + t * 45, 320, 35, 35);
}
ctx.textAlign = 'left';
```

```js canvas title="Why HSL is Powerful in Code" size=500x300
// HSL makes it easy to generate color palettes programmatically

ctx.fillStyle = 'silver';
ctx.font = 'bold 14px sans-serif';
ctx.fillText('Rainbow in one loop: just change hue:', 20, 25);

// Draw a rainbow bar by looping through hue values
for (var h = 0; h < 360; h++) {
  ctx.fillStyle = 'hsl(' + h + ', 90%, 55%)';
  ctx.fillRect(20 + h * 1.3, 35, 2, 40);
}

ctx.fillStyle = 'silver';
ctx.fillText('Monochromatic palette: just change lightness:', 20, 105);

// Same hue, different lightness = professional-looking palette
var baseHue = 210;
for (var i = 0; i < 8; i++) {
  var lightness = 15 + i * 10;
  ctx.fillStyle = 'hsl(' + baseHue + ', 70%, ' + lightness + '%)';
  ctx.fillRect(20 + i * 58, 115, 50, 40);
  ctx.fillStyle = lightness > 50 ? 'black' : 'silver';
  ctx.font = '10px monospace';
  ctx.fillText(lightness + '%', 28 + i * 58, 140);
}

ctx.fillStyle = 'silver';
ctx.font = 'bold 14px sans-serif';
ctx.fillText('Evenly spaced hues: automatic harmony:', 20, 195);

// Divide the color wheel evenly
var count = 12;
for (var j = 0; j < count; j++) {
  var hue = (j / count) * 360;
  ctx.fillStyle = 'hsl(' + hue + ', 75%, 55%)';
  ctx.fillRect(20 + j * 39, 205, 34, 40);
}

ctx.fillStyle = 'gray';
ctx.font = '12px monospace';
ctx.fillText('hsl(hue, 75%, 55%) where hue = i * 30', 20, 270);
```

## fillStyle and strokeStyle

Every shape you draw on Canvas uses two style properties. Think of them like choosing your art supplies:

> **fillStyle**: the paint color that fills the inside of shapes. Like choosing which paint to pour into a bucket.
>
> **strokeStyle**: the pen color for outlines. Like choosing which marker to trace edges with.
>
> Both accept any color format. Once set, they stay set until you change them, like picking up a new paintbrush.

```js canvas title="fillStyle vs strokeStyle" size=500x300
// fillStyle = interior color (the paint)
ctx.fillStyle = 'cyan';
ctx.fillRect(30, 30, 120, 100);
ctx.fillStyle = 'silver';
ctx.font = '13px sans-serif';
ctx.fillText('fillStyle', 55, 85);

// strokeStyle = outline color (the pen)
ctx.strokeStyle = 'deeppink';
ctx.lineWidth = 4;
ctx.strokeRect(190, 30, 120, 100);
ctx.fillStyle = 'silver';
ctx.fillText('strokeStyle', 207, 85);

// Both together
ctx.fillStyle = 'limegreen';
ctx.fillRect(350, 30, 120, 100);
ctx.strokeStyle = 'goldenrod';
ctx.lineWidth = 4;
ctx.strokeRect(350, 30, 120, 100);
ctx.fillStyle = 'silver';
ctx.fillText('both', 390, 85);

// Styles persist until changed
ctx.fillStyle = 'gray';
ctx.font = '13px monospace';
ctx.fillText('Styles persist! Once set, every shape uses', 30, 175);
ctx.fillText('that style until you explicitly change it.', 30, 195);

// Show persistence
ctx.fillStyle = 'cyan';
ctx.fillRect(30, 220, 40, 40);  // cyan
ctx.fillRect(80, 220, 40, 40);  // still cyan!
ctx.fillRect(130, 220, 40, 40); // still cyan!
ctx.fillStyle = 'deeppink';      // NOW we change it
ctx.fillRect(180, 220, 40, 40); // pink
ctx.fillRect(230, 220, 40, 40); // still pink

ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('fillStyle = cyan', 30, 280);
ctx.fillText('change!', 180, 280);
```

## Transparency and Opacity

Transparency lets you see through shapes to whatever is behind them. Canvas gives you two ways to control this.

**Analogy: Glass Windows.** Imagine stacking colored glass windows:

```figure
alpha-glass
Three glass windows, each in front of the same dot.
```

**Method 1:** `ctx.globalAlpha = 0.5` affects ALL subsequent draws. Remember to reset it to 1.0!

**Method 2:** `rgba(r, g, b, alpha)` or `hsla(h, s%, l%, alpha)` for per-color transparency. More precise control.

```js canvas title="globalAlpha vs RGBA: Two Approaches" size=500x350
// === Left side: globalAlpha ===
ctx.fillStyle = 'silver';
ctx.font = 'bold 13px sans-serif';
ctx.fillText('globalAlpha (affects everything)', 20, 25);

// Draw a base shape
ctx.fillStyle = 'cyan';
ctx.fillRect(30, 40, 180, 60);

// Now draw overlapping shapes with decreasing alpha
var alphas = [0.8, 0.5, 0.3, 0.1];
alphas.forEach(function(a, i) {
  ctx.globalAlpha = a;
  ctx.fillStyle = 'deeppink';
  ctx.fillRect(50 + i * 35, 60, 80, 120);
  // Even the label text is affected by globalAlpha!
});

ctx.globalAlpha = 1; // ALWAYS reset!
ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('0.8   0.5   0.3   0.1', 55, 200);

// === Right side: RGBA per-color ===
ctx.fillStyle = 'silver';
ctx.font = 'bold 13px sans-serif';
ctx.fillText('RGBA (per-color control)', 280, 25);

// Base shape
ctx.fillStyle = 'cyan';
ctx.fillRect(290, 40, 180, 60);

// Overlapping with per-color alpha: labels stay fully opaque!
var rgbaAlphas = [0.8, 0.5, 0.3, 0.1];
rgbaAlphas.forEach(function(a, i) {
  ctx.fillStyle = 'rgba(247, 120, 186, ' + a + ')';
  ctx.fillRect(310 + i * 35, 60, 80, 120);
});
// Notice: no need to reset anything!

ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('0.8   0.5   0.3   0.1', 315, 200);

// Warning note
ctx.fillStyle = 'goldenrod';
ctx.font = 'bold 12px sans-serif';
ctx.fillText('Warning: always reset globalAlpha!', 20, 240);
ctx.fillStyle = 'gray';
ctx.font = '12px monospace';
ctx.fillText('ctx.globalAlpha = 1;  // put this after', 20, 260);
ctx.fillText('Prefer rgba() for per-shape transparency.', 20, 280);
```

```js canvas title="Transparency Layering: Overlapping Circles" size=500x300
// Like stacking colored glass discs on top of each other
var circles = [
  { x: 150, y: 150, color: '00e5ff' },
  { x: 250, y: 110, color: 'ff2d7b' },
  { x: 350, y: 150, color: '3fb950' },
];

// Draw 4 rings per circle, each more transparent
var alphaLevels = [1, 0.6, 0.35, 0.15];
alphaLevels.forEach(function(alpha, ring) {
  ctx.globalAlpha = alpha;
  circles.forEach(function(c) {
    ctx.fillStyle = '#' + c.color;
    ctx.beginPath();
    ctx.arc(c.x, c.y, 40 + ring * 28, 0, Math.PI * 2);
    ctx.fill();
  });
});

ctx.globalAlpha = 1; // always reset!

ctx.fillStyle = 'gray';
ctx.font = '12px monospace';
ctx.textAlign = 'center';
ctx.fillText('Where circles overlap, colors blend through transparency', 250, 280);
ctx.textAlign = 'left';
```

## Linear Gradients

A gradient smoothly transitions between two or more colors. A **linear gradient** transitions along a straight line. Think of it like a paint roller that starts with one color and gradually shifts to another.

`createLinearGradient(x0, y0, x1, y1)` defines the line along which colors change:

```figure
gradient-directions
The line along which the colors change, in three directions.
```

After creating the gradient, add color stops: `gradient.addColorStop(position, color)`

`position` is 0.0 (start) to 1.0 (end). You can add as many stops as you want!

```js canvas title="Linear Gradient Directions" size=500x400
// === Horizontal gradient (left to right) ===
var g1 = ctx.createLinearGradient(20, 0, 480, 0);
g1.addColorStop(0, 'cyan');
g1.addColorStop(1, 'deeppink');
ctx.fillStyle = g1;
ctx.fillRect(20, 15, 460, 60);
ctx.fillStyle = 'silver';
ctx.font = '12px monospace';
ctx.fillText('horizontal: same y, different x', 140, 50);

// === Vertical gradient (top to bottom) ===
var g2 = ctx.createLinearGradient(0, 95, 0, 155);
g2.addColorStop(0, 'cyan');
g2.addColorStop(1, 'deeppink');
ctx.fillStyle = g2;
ctx.fillRect(20, 95, 460, 60);
ctx.fillStyle = 'silver';
ctx.fillText('vertical: same x, different y', 150, 130);

// === Diagonal gradient (corner to corner of a square) ===
var g3 = ctx.createLinearGradient(20, 175, 200, 355);
g3.addColorStop(0, 'cyan');
g3.addColorStop(1, 'deeppink');
ctx.fillStyle = g3;
ctx.fillRect(20, 175, 180, 180);
ctx.fillStyle = 'silver';
ctx.fillText('diagonal:', 55, 270);
ctx.fillText('both x AND y change', 35, 290);

// === Multi-stop gradient ===
var g4 = ctx.createLinearGradient(220, 0, 480, 0);
g4.addColorStop(0, 'deeppink');
g4.addColorStop(0.25, 'goldenrod');
g4.addColorStop(0.5, 'limegreen');
g4.addColorStop(0.75, 'cyan');
g4.addColorStop(1, 'mediumpurple');
ctx.fillStyle = g4;
ctx.fillRect(220, 175, 260, 180);
ctx.fillStyle = 'black';
ctx.fillText('multi-stop: 5 colors', 270, 270);

// Label
ctx.fillStyle = 'gray';
ctx.font = '12px monospace';
ctx.fillText('Gradient direction = line from (x0,y0) to (x1,y1)', 80, 380);
```

```js canvas title="Practical Example: Sunset Sky" size=500x350
// A sunset sky uses a vertical gradient with many color stops
var sky = ctx.createLinearGradient(0, 0, 0, 250);
sky.addColorStop(0, '#0a0a2e');      // dark navy at top
sky.addColorStop(0.3, '#1a1a4e');    // deep blue
sky.addColorStop(0.5, 'indianred');    // red-orange
sky.addColorStop(0.7, 'coral');    // orange
sky.addColorStop(0.85, 'gold');   // yellow-orange
sky.addColorStop(1, 'khaki');      // pale yellow at horizon
ctx.fillStyle = sky;
ctx.fillRect(0, 0, 500, 250);

// Sun: a radial gradient for the glowing orb
var sun = ctx.createRadialGradient(250, 230, 5, 250, 230, 60);
sun.addColorStop(0, 'white');
sun.addColorStop(0.3, 'khaki');
sun.addColorStop(0.7, 'rgba(245, 180, 80, 0.5)');
sun.addColorStop(1, 'rgba(245, 160, 60, 0)');
ctx.fillStyle = sun;
ctx.beginPath();
ctx.arc(250, 230, 60, 0, Math.PI * 2);
ctx.fill();

// Ground silhouette
ctx.fillStyle = '#0a0a1a';
ctx.fillRect(0, 250, 500, 100);

// Simple tree silhouettes
ctx.fillStyle = '#0a0a1a';
var trees = [60, 140, 320, 410, 460];
trees.forEach(function(tx) {
  // Trunk
  ctx.fillRect(tx - 3, 220, 6, 35);
  // Canopy
  ctx.beginPath();
  ctx.arc(tx, 215, 18 + Math.random() * 8, 0, Math.PI * 2);
  ctx.fill();
});

// Stars
ctx.fillStyle = 'white';
for (var i = 0; i < 30; i++) {
  var sx = Math.random() * 500;
  var sy = Math.random() * 120;
  var size = Math.random() * 1.5 + 0.5;
  ctx.fillRect(sx, sy, size, size);
}

ctx.fillStyle = 'gray';
ctx.font = '12px monospace';
ctx.fillText('Sky: vertical gradient with 6 color stops', 20, 280);
ctx.fillText('Sun: radial gradient (covered next)', 20, 300);
```

## Radial Gradients

A **radial gradient** transitions colors outward from a center point, like ripples in a pond. It's defined by two circles: an inner circle (where the gradient starts) and an outer circle (where it ends).

`createRadialGradient(x0, y0, r0, x1, y1, r1)`

- `(x0, y0, r0)` = inner circle center + radius (gradient START)
- `(x1, y1, r1)` = outer circle center + radius (gradient END)

```figure
radial-circles
The two circles of a radial gradient, centered and off-center.
```

```js canvas title="Radial Gradient Variations" size=500x380
// === 1. Simple centered radial ===
var g1 = ctx.createRadialGradient(120, 90, 5, 120, 90, 80);
g1.addColorStop(0, 'cyan');
g1.addColorStop(1, 'transparent');
ctx.fillStyle = g1;
ctx.fillRect(20, 15, 200, 155);
ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('centered (same x,y)', 40, 180);

// === 2. Off-center: spotlight effect ===
var g2 = ctx.createRadialGradient(310, 50, 5, 370, 90, 100);
g2.addColorStop(0, 'white');
g2.addColorStop(0.4, 'goldenrod');
g2.addColorStop(1, 'black');
ctx.fillStyle = g2;
ctx.fillRect(280, 15, 200, 155);
ctx.fillStyle = 'gray';
ctx.fillText('off-center (spotlight)', 310, 180);

// === 3. 3D sphere illusion ===
var g3 = ctx.createRadialGradient(95, 260, 5, 110, 280, 60);
g3.addColorStop(0, 'white');
g3.addColorStop(0.3, 'limegreen');
g3.addColorStop(1, '#0a2010');
ctx.fillStyle = g3;
ctx.beginPath();
ctx.arc(110, 280, 60, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = 'gray';
ctx.fillText('3D sphere illusion', 55, 360);

// === 4. Metallic button ===
var g4 = ctx.createRadialGradient(310, 255, 10, 310, 280, 70);
g4.addColorStop(0, 'lightgray');
g4.addColorStop(0.3, 'darkgray');
g4.addColorStop(0.7, '#606060');
g4.addColorStop(1, '#303030');
ctx.fillStyle = g4;
ctx.beginPath();
ctx.arc(310, 280, 60, 0, Math.PI * 2);
ctx.fill();
// Highlight ring
ctx.strokeStyle = 'rgba(255,255,255,0.3)';
ctx.lineWidth = 2;
ctx.beginPath();
ctx.arc(310, 280, 58, -0.8, -2.2, true);
ctx.stroke();
ctx.fillStyle = 'gray';
ctx.fillText('metallic button', 270, 360);
```

## Patterns with createPattern()

Besides solid colors and gradients, you can fill shapes with a **repeating pattern**. A pattern is like digital wallpaper: you create a small tile, and Canvas repeats it to fill any shape.

> `createPattern(image, repetition)` where:
>
> **image** = any image source (Image, Canvas, Video)
>
> **repetition** = `"repeat"` (tile both ways), `"repeat-x"` (horizontal only), `"repeat-y"` (vertical only), `"no-repeat"` (once)
>
> The easiest way to make patterns is to draw a tile on an offscreen canvas, then use that canvas as the pattern source.

```js canvas title="createPattern: Repeating Tile Patterns" size=500x380
// Helper: create a small offscreen canvas as our "tile"
function makeTile(size, drawFn) {
  var c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  var tc = c.getContext('2d');
  drawFn(tc, size);
  return c;
}

// === Pattern 1: Checkerboard ===
var check = makeTile(20, function(tc, s) {
  tc.fillStyle = 'black';
  tc.fillRect(0, 0, s, s);
  tc.fillStyle = '#1a1a2a';
  tc.fillRect(0, 0, s/2, s/2);
  tc.fillRect(s/2, s/2, s/2, s/2);
});
var pat1 = ctx.createPattern(check, 'repeat');
ctx.fillStyle = pat1;
ctx.fillRect(20, 30, 200, 130);
ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('checkerboard', 65, 22);

// === Pattern 2: Diagonal stripes ===
var stripe = makeTile(16, function(tc, s) {
  tc.fillStyle = 'black';
  tc.fillRect(0, 0, s, s);
  tc.strokeStyle = 'cyan';
  tc.lineWidth = 2;
  tc.beginPath();
  tc.moveTo(0, s);
  tc.lineTo(s, 0);
  tc.stroke();
  tc.beginPath();
  tc.moveTo(-s/2, s/2);
  tc.lineTo(s/2, -s/2);
  tc.stroke();
  tc.beginPath();
  tc.moveTo(s/2, s + s/2);
  tc.lineTo(s + s/2, s/2);
  tc.stroke();
});
var pat2 = ctx.createPattern(stripe, 'repeat');
ctx.fillStyle = pat2;
ctx.fillRect(260, 30, 220, 130);
ctx.fillStyle = 'gray';
ctx.fillText('diagonal stripes', 320, 22);

// === Pattern 3: Dots ===
var dots = makeTile(20, function(tc, s) {
  tc.fillStyle = 'black';
  tc.fillRect(0, 0, s, s);
  tc.fillStyle = 'limegreen';
  tc.beginPath();
  tc.arc(s/2, s/2, 3, 0, Math.PI * 2);
  tc.fill();
});
var pat3 = ctx.createPattern(dots, 'repeat');
ctx.fillStyle = pat3;
ctx.beginPath();
ctx.arc(120, 270, 70, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = 'gray';
ctx.fillText('dots (on a circle)', 60, 360);

// === Pattern 4: Grid ===
var grid = makeTile(24, function(tc, s) {
  tc.fillStyle = 'black';
  tc.fillRect(0, 0, s, s);
  tc.strokeStyle = '#1a1a2a';
  tc.lineWidth = 1;
  tc.strokeRect(0.5, 0.5, s - 1, s - 1);
});
var pat4 = ctx.createPattern(grid, 'repeat');
ctx.fillStyle = pat4;
ctx.fillRect(260, 195, 220, 150);
ctx.fillStyle = 'gray';
ctx.fillText('grid', 355, 190);

// Note
ctx.fillStyle = 'goldenrod';
ctx.font = '11px monospace';
ctx.fillText('Tip: patterns are great for backgrounds!', 20, 375);
```

## Composite Operations (Blending Modes)

`globalCompositeOperation` controls how new shapes interact with existing content on the canvas. The default is `"source-over"`, where new shapes paint on top. But there are 26 different modes that let you multiply, screen, subtract, and more.

**Analogy: Photo editing layers.** If you've used Photoshop or GIMP, composite operations are like blend modes. They control how a new layer combines with layers below it.

**"source"** = the new shape you're drawing

**"destination"** = what's already on the canvas

```figure
composite-modes
Four composite operations on the same two overlapping shapes.
```

```js canvas title="Common Composite Operations" size=500x480
// Show the most useful composite operations
var ops = [
  'source-over', 'source-atop', 'source-in', 'source-out',
  'destination-over', 'destination-atop', 'lighter', 'xor',
  'multiply', 'screen', 'overlay', 'difference'
];

var cols = 4;
var cellW = 110;
var cellH = 95;
var startX = 15;
var startY = 10;

ops.forEach(function(op, i) {
  var col = i % cols;
  var row = Math.floor(i / cols);
  var x = startX + col * (cellW + 10);
  var y = startY + row * (cellH + 15);

  // Save state for compositing
  ctx.save();

  // Clip to this cell
  ctx.beginPath();
  ctx.rect(x, y, cellW, cellH);
  ctx.clip();

  // Draw destination (cyan circle) first
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = 'cyan';
  ctx.beginPath();
  ctx.arc(x + 38, y + 45, 28, 0, Math.PI * 2);
  ctx.fill();

  // Apply the composite operation
  ctx.globalCompositeOperation = op;

  // Draw source (pink circle)
  ctx.fillStyle = 'deeppink';
  ctx.beginPath();
  ctx.arc(x + 68, y + 45, 28, 0, Math.PI * 2);
  ctx.fill();

  // Background last, painted behind both circles with destination-over.
  // Painted first, it would be part of the destination and change the result.
  ctx.globalCompositeOperation = 'destination-over';
  ctx.fillStyle = 'black';
  ctx.fillRect(x, y, cellW, cellH);

  ctx.restore();

  // Label
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = 'gray';
  ctx.font = '9px monospace';
  ctx.fillText(op, x + 5, y + cellH + 10);
});

// Reset
ctx.globalCompositeOperation = 'source-over';
```

```js canvas title="Practical Use: Eraser with destination-out" size=500x300
// Draw a colorful background
var bg = ctx.createLinearGradient(0, 0, 500, 300);
bg.addColorStop(0, 'cyan');
bg.addColorStop(0.5, 'deeppink');
bg.addColorStop(1, 'limegreen');
ctx.fillStyle = bg;
ctx.fillRect(0, 0, 500, 300);

// Now "erase" parts using destination-out
// Anything we draw will CUT HOLES in existing content
ctx.globalCompositeOperation = 'destination-out';

// Erase circles to reveal the dark background
ctx.fillStyle = 'rgba(0, 0, 0, 1)'; // color doesn't matter, only alpha
ctx.beginPath();
ctx.arc(150, 150, 60, 0, Math.PI * 2);
ctx.fill();

ctx.beginPath();
ctx.arc(300, 120, 40, 0, Math.PI * 2);
ctx.fill();

// Erase text shape
ctx.font = 'bold 60px sans-serif';
ctx.fillText('HOLE', 180, 250);

// Reset composite mode
ctx.globalCompositeOperation = 'source-over';

ctx.fillStyle = 'gray';
ctx.font = '12px monospace';
ctx.fillText('destination-out punches holes through existing content', 30, 290);
```

## Line Styles

Lines in Canvas aren't just "draw a line." You can control their thickness, how their ends look, how corners connect, and whether they're dashed.

**lineWidth**: thickness in pixels. The line is centered on the path, so half the width extends to each side.

**lineCap**: how line endpoints are drawn:

```figure
line-caps
The three lineCap values. The dashed lines mark the endpoints of the path.
```

**lineJoin**: how corners between line segments connect:

```figure
line-joins
The three lineJoin values on the same corner.
```

```js canvas title="lineCap, lineJoin, lineWidth" size=500x380
// === lineCap comparison ===
ctx.fillStyle = 'silver';
ctx.font = 'bold 13px sans-serif';
ctx.fillText('lineCap:', 20, 20);

ctx.lineWidth = 15;
ctx.strokeStyle = 'cyan';

// Reference lines to show exact start/end points
ctx.strokeStyle = '#1a1a2a';
ctx.lineWidth = 1;
ctx.beginPath();
ctx.moveTo(50, 30);
ctx.lineTo(50, 130);
ctx.moveTo(200, 30);
ctx.lineTo(200, 130);
ctx.stroke();

['butt', 'round', 'square'].forEach(function(cap, i) {
  ctx.lineCap = cap;
  ctx.lineWidth = 15;
  ctx.strokeStyle = 'cyan';
  ctx.beginPath();
  ctx.moveTo(50, 50 + i * 35);
  ctx.lineTo(200, 50 + i * 35);
  ctx.stroke();

  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText(cap, 215, 55 + i * 35);
});

// === lineJoin comparison ===
ctx.fillStyle = 'silver';
ctx.font = 'bold 13px sans-serif';
ctx.fillText('lineJoin:', 320, 20);

ctx.lineWidth = 10;
ctx.strokeStyle = 'deeppink';
ctx.lineCap = 'butt';

['miter', 'round', 'bevel'].forEach(function(join, i) {
  ctx.lineJoin = join;
  ctx.beginPath();
  ctx.moveTo(320, 55 + i * 45);
  ctx.lineTo(355, 35 + i * 45);
  ctx.lineTo(390, 55 + i * 45);
  ctx.lineTo(425, 35 + i * 45);
  ctx.stroke();

  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText(join, 440, 50 + i * 45);
});

// === lineWidth comparison ===
ctx.fillStyle = 'silver';
ctx.font = 'bold 13px sans-serif';
ctx.fillText('lineWidth:', 20, 175);
ctx.lineJoin = 'miter';
ctx.lineCap = 'butt';

[1, 3, 5, 10, 20].forEach(function(w, i) {
  ctx.lineWidth = w;
  ctx.strokeStyle = 'limegreen';
  ctx.beginPath();
  ctx.moveTo(30, 200 + i * 32);
  ctx.lineTo(250, 200 + i * 32);
  ctx.stroke();

  ctx.fillStyle = 'gray';
  ctx.font = '11px monospace';
  ctx.fillText(w + 'px', 260, 205 + i * 32);
});

// Sub-pixel note
ctx.fillStyle = 'goldenrod';
ctx.font = '11px monospace';
ctx.fillText('Tip: lineWidth=1 may look fuzzy.', 300, 210);
ctx.fillText('Canvas lines are centered on the', 300, 225);
ctx.fillText('path. A 1px line at y=100 spans', 300, 240);
ctx.fillText('from 99.5 to 100.5: blurry!', 300, 255);
ctx.fillText('Fix: use y=100.5 (half-pixel)', 300, 270);
```

## Dashed Lines and Marching Ants

`setLineDash([segments])` creates dashed lines. The array alternates between dash length and gap length. `lineDashOffset` shifts the pattern; animate it for a "marching ants" selection effect.

```js canvas title="setLineDash Patterns" size=500x250
var patterns = [
  { dash: [10, 5],        label: '[10, 5]        simple dash' },
  { dash: [20, 10],       label: '[20, 10]       long dash' },
  { dash: [5, 5, 15, 5],  label: '[5, 5, 15, 5]  dash-dot' },
  { dash: [2, 8],         label: '[2, 8]         dots' },
  { dash: [30, 5, 5, 5],  label: '[30, 5, 5, 5]  morse-code' },
  { dash: [],             label: '[]             solid (reset)' },
];

patterns.forEach(function(p, i) {
  var y = 25 + i * 35;
  ctx.setLineDash(p.dash);
  ctx.strokeStyle = 'cyan';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(20, y);
  ctx.lineTo(180, y);
  ctx.stroke();

  ctx.fillStyle = 'gray';
  ctx.font = '11px monospace';
  ctx.fillText(p.label, 195, y + 4);
});

ctx.setLineDash([]);
```

```js canvas title="Animated Marching Ants (lineDashOffset)" size=500x250
// "Marching ants": the animated dotted border you see
// when you make a selection in image editors

var offset = 0;

function draw() {
  ctx.clearRect(0, 0, 500, 250);

  // Draw a shape with the animated border
  ctx.setLineDash([6, 4]);
  ctx.lineDashOffset = -offset;  // negative = march forward
  ctx.strokeStyle = 'silver';
  ctx.lineWidth = 2;
  ctx.strokeRect(50, 30, 200, 120);

  // Second shape: circle
  ctx.beginPath();
  ctx.arc(380, 90, 65, 0, Math.PI * 2);
  ctx.stroke();

  // Rounded rectangle
  var rx = 100, ry = 170, rw = 300, rh = 55, rr = 12;
  ctx.beginPath();
  ctx.moveTo(rx + rr, ry);
  ctx.lineTo(rx + rw - rr, ry);
  ctx.arcTo(rx + rw, ry, rx + rw, ry + rr, rr);
  ctx.lineTo(rx + rw, ry + rh - rr);
  ctx.arcTo(rx + rw, ry + rh, rx + rw - rr, ry + rh, rr);
  ctx.lineTo(rx + rr, ry + rh);
  ctx.arcTo(rx, ry + rh, rx, ry + rh - rr, rr);
  ctx.lineTo(rx, ry + rr);
  ctx.arcTo(rx, ry, rx + rr, ry, rr);
  ctx.stroke();

  ctx.setLineDash([]);

  // Label
  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText('lineDashOffset animates from ' + Math.round(offset), 50, 245);

  offset += 0.3;
  if (offset > 20) offset = 0;
  requestAnimationFrame(draw);
}

draw();
```

## Shadows

Canvas can add shadows to anything you draw: shapes, text, and images. There are four shadow properties that work together.

**shadowColor**: the shadow's color (use rgba for translucent shadows).

**shadowBlur**: how fuzzy the shadow is (0 = sharp, higher = softer).

**shadowOffsetX / shadowOffsetY**: where the shadow falls relative to the shape.

```figure
shadow-blur
The same shadow at three shadowBlur values.
```

- `offsetX = 5, offsetY = 5` (shadow cast down-right)
- `offsetX = 0, offsetY = 0` (glow effect: shadow all around)

**Always reset shadows when done!** Otherwise every subsequent draw gets shadows too.

```js canvas title="Shadow Properties Explained" size=500x300
// === Drop shadow (classic) ===
ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
ctx.shadowBlur = 12;
ctx.shadowOffsetX = 6;
ctx.shadowOffsetY = 6;
ctx.fillStyle = 'silver';
ctx.fillRect(30, 30, 120, 80);
ctx.fillStyle = 'black';
ctx.font = '12px sans-serif';
ctx.fillText('Drop shadow', 48, 75);

// === Soft glow (no offset) ===
ctx.shadowColor = 'cyan';
ctx.shadowBlur = 25;
ctx.shadowOffsetX = 0;
ctx.shadowOffsetY = 0;
ctx.fillStyle = 'cyan';
ctx.fillRect(200, 30, 120, 80);

// Reset for label
ctx.shadowColor = 'transparent';
ctx.fillStyle = 'silver';
ctx.font = '12px sans-serif';
ctx.fillText('Glow', 238, 75);

// === Colored shadow ===
ctx.shadowColor = 'rgba(247, 120, 186, 0.7)';
ctx.shadowBlur = 15;
ctx.shadowOffsetX = 4;
ctx.shadowOffsetY = 4;
ctx.fillStyle = 'deeppink';
ctx.fillRect(370, 30, 100, 80);

ctx.shadowColor = 'transparent';
ctx.fillStyle = 'silver';
ctx.font = '12px sans-serif';
ctx.fillText('Colored', 392, 75);

// Reset shadows
ctx.shadowColor = 'transparent';
ctx.shadowBlur = 0;
ctx.shadowOffsetX = 0;
ctx.shadowOffsetY = 0;

// Labels
ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('offsetX:6 offsetY:6', 30, 135);
ctx.fillText('blur:12', 30, 150);

ctx.fillText('offsetX:0 offsetY:0', 200, 135);
ctx.fillText('blur:25 (all around)', 200, 150);

ctx.fillText('colored shadow', 370, 135);
ctx.fillText('blur:15 offset:4', 370, 150);

// Important reset reminder
ctx.fillStyle = 'goldenrod';
ctx.font = 'bold 12px sans-serif';
ctx.fillText('Always reset after drawing shadows:', 30, 190);
ctx.font = '12px monospace';
ctx.fillStyle = 'silver';
ctx.fillText("ctx.shadowColor = 'transparent';", 30, 210);
ctx.fillText('ctx.shadowBlur = 0;', 30, 228);
ctx.fillText('ctx.shadowOffsetX = 0;', 30, 246);
ctx.fillText('ctx.shadowOffsetY = 0;', 30, 264);
```

```js canvas title="Neon Glow Text and 3D Depth" size=500x300
// === Neon sign effect ===
// Multiple shadow layers create a convincing neon glow
ctx.font = 'bold 50px sans-serif';
ctx.textAlign = 'center';

// Layer 1: wide outer glow
ctx.shadowColor = 'cyan';
ctx.shadowBlur = 40;
ctx.shadowOffsetX = 0;
ctx.shadowOffsetY = 0;
ctx.fillStyle = 'cyan';
ctx.fillText('NEON', 150, 80);

// Layer 2: draw again for brighter center
ctx.shadowBlur = 15;
ctx.fillStyle = 'lightskyblue';
ctx.fillText('NEON', 150, 80);

// Pink neon
ctx.shadowColor = 'deeppink';
ctx.shadowBlur = 40;
ctx.fillStyle = 'deeppink';
ctx.fillText('GLOW', 370, 80);
ctx.shadowBlur = 15;
ctx.fillStyle = 'lightpink';
ctx.fillText('GLOW', 370, 80);

// Reset shadows
ctx.shadowColor = 'transparent';
ctx.shadowBlur = 0;

// === 3D depth effect ===
// Stack offset shadows to create depth
ctx.textAlign = 'center';
ctx.font = 'bold 48px sans-serif';

// Draw multiple layers from back to front
for (var depth = 8; depth >= 0; depth--) {
  var shade = Math.floor(30 + depth * 15);
  ctx.fillStyle = 'rgb(' + shade + ',' + Math.floor(shade * 0.6) + ',' + shade + ')';
  ctx.fillText('DEPTH', 250, 200 + depth * 2);
}
// Top layer (brightest)
ctx.fillStyle = 'limegreen';
ctx.fillText('DEPTH', 250, 200);

ctx.textAlign = 'left';

// Label
ctx.fillStyle = 'gray';
ctx.font = '12px monospace';
ctx.fillText('Neon: multiple shadow layers    |    3D: stacked offset layers', 40, 280);
```

## Putting It All Together: Night City Scene

Let's combine gradients, transparency, dashed lines, and shadows into one scene. Study this example to see how all the techniques work together.

```js canvas title="Night City: All Color Techniques Combined" size=500x400
// === Sky gradient ===
var sky = ctx.createLinearGradient(0, 0, 0, 250);
sky.addColorStop(0, '#050520');
sky.addColorStop(0.4, '#0a0a40');
sky.addColorStop(0.8, '#1a1040');
sky.addColorStop(1, '#2a1535');
ctx.fillStyle = sky;
ctx.fillRect(0, 0, 500, 250);

// === Stars ===
for (var i = 0; i < 60; i++) {
  var sx = Math.random() * 500;
  var sy = Math.random() * 180;
  var brightness = Math.random();
  ctx.globalAlpha = 0.3 + brightness * 0.7;
  ctx.fillStyle = 'white';
  ctx.fillRect(sx, sy, brightness > 0.7 ? 2 : 1, brightness > 0.7 ? 2 : 1);
}
ctx.globalAlpha = 1;

// === Moon with glow ===
ctx.shadowColor = 'lightsteelblue';
ctx.shadowBlur = 40;
var moon = ctx.createRadialGradient(400, 60, 5, 400, 60, 30);
moon.addColorStop(0, '#ffffee');
moon.addColorStop(0.8, '#ddddcc');
moon.addColorStop(1, '#bbbbaa');
ctx.fillStyle = moon;
ctx.beginPath();
ctx.arc(400, 60, 30, 0, Math.PI * 2);
ctx.fill();
ctx.shadowColor = 'transparent';
ctx.shadowBlur = 0;

// === Buildings (varying heights) ===
var buildings = [
  { x: 10, w: 50, h: 160 },
  { x: 65, w: 40, h: 200 },
  { x: 110, w: 60, h: 140 },
  { x: 175, w: 45, h: 220 },
  { x: 225, w: 55, h: 180 },
  { x: 285, w: 70, h: 240 },
  { x: 360, w: 40, h: 170 },
  { x: 405, w: 55, h: 210 },
  { x: 465, w: 35, h: 150 },
];

buildings.forEach(function(b) {
  var bGrad = ctx.createLinearGradient(b.x, 250 - b.h, b.x + b.w, 250);
  bGrad.addColorStop(0, 'black');
  bGrad.addColorStop(1, '#1a1a25');
  ctx.fillStyle = bGrad;
  ctx.fillRect(b.x, 250 - b.h, b.w, b.h);

  // Windows (randomly lit)
  for (var wy = 250 - b.h + 10; wy < 245; wy += 14) {
    for (var wx = b.x + 5; wx < b.x + b.w - 8; wx += 10) {
      if (Math.random() > 0.4) {
        var warmth = Math.random();
        ctx.fillStyle = warmth > 0.5
          ? 'rgba(255, 220, 100, ' + (0.3 + warmth * 0.5) + ')'
          : 'rgba(100, 180, 255, ' + (0.2 + warmth * 0.3) + ')';
        ctx.fillRect(wx, wy, 6, 8);
      }
    }
  }
});

// === Ground ===
ctx.fillStyle = '#0a0a12';
ctx.fillRect(0, 250, 500, 150);

// === Road with dashed lines ===
ctx.fillStyle = '#15151f';
ctx.fillRect(0, 300, 500, 100);

ctx.strokeStyle = '#3a3a50';
ctx.lineWidth = 2;
ctx.setLineDash([20, 15]);
ctx.beginPath();
ctx.moveTo(0, 350);
ctx.lineTo(500, 350);
ctx.stroke();
ctx.setLineDash([]);

// === Street lights ===
[80, 250, 420].forEach(function(lx) {
  ctx.fillStyle = '#333';
  ctx.fillRect(lx - 2, 260, 4, 40);

  // Light glow
  var glow = ctx.createRadialGradient(lx, 260, 2, lx, 265, 35);
  glow.addColorStop(0, 'rgba(255, 200, 100, 0.4)');
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(lx, 265, 35, 0, Math.PI * 2);
  ctx.fill();
});

// === Neon sign on a building ===
ctx.shadowColor = 'deeppink';
ctx.shadowBlur = 15;
ctx.fillStyle = 'deeppink';
ctx.font = 'bold 14px sans-serif';
ctx.fillText('OPEN', 290, 70);
ctx.shadowColor = 'transparent';
ctx.shadowBlur = 0;
```

> **Lesson 3 Recap: What you learned.**
>
> Colors: RGB (how screens work), HSL (how humans think), and all CSS formats. `fillStyle` for fills, `strokeStyle` for outlines.
>
> Transparency: `globalAlpha` (affects everything, so always reset!) vs `rgba()`/`hsla()` (per-color control).
>
> Gradients: `createLinearGradient` for straight-line transitions, `createRadialGradient` for circular transitions. Both use `addColorStop()`.
>
> Patterns: `createPattern` repeats a tile image to fill shapes.
>
> Compositing: `globalCompositeOperation` controls how new shapes blend with existing content (26 modes!).
>
> Lines: `lineWidth`, `lineCap`, `lineJoin`, `setLineDash`, and animated `lineDashOffset`.
>
> Shadows: `shadowColor`, `shadowBlur`, `shadowOffsetX/Y`, used for glow, depth, and drop shadows.

## Figures

```html figure=rgb-mixing
<svg viewBox="0 0 360 222" role="img" aria-label="Five rows of red, green and blue spotlights. Red only gives red, green only gives green, blue only gives blue, red plus green gives yellow, and all three give white">
  <defs>
    <marker id="rgb-mixing-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-note" x="22" y="16" text-anchor="middle">R</text>
  <text class="fig-note" x="44" y="16" text-anchor="middle">G</text>
  <text class="fig-note" x="66" y="16" text-anchor="middle">B</text>
  <circle cx="22" cy="42" r="7" fill="rgb(255,0,0)"/>
  <circle class="fig-line" cx="22" cy="42" r="7"/>
  <circle class="fig-line" cx="44" cy="42" r="7"/>
  <circle class="fig-line" cx="66" cy="42" r="7"/>
  <path class="fig-line" d="M80 42 H92" marker-end="url(#rgb-mixing-arrow)"/>
  <circle cx="112" cy="42" r="14" fill="rgb(255,0,0)"/>
  <circle class="fig-line" cx="112" cy="42" r="14"/>
  <text class="fig-text" x="138" y="39" text-anchor="start">Red only</text>
  <text class="fig-note" x="138" y="53" text-anchor="start">(255,0,0)</text>
  <circle class="fig-line" cx="22" cy="82" r="7"/>
  <circle cx="44" cy="82" r="7" fill="rgb(0,255,0)"/>
  <circle class="fig-line" cx="44" cy="82" r="7"/>
  <circle class="fig-line" cx="66" cy="82" r="7"/>
  <path class="fig-line" d="M80 82 H92" marker-end="url(#rgb-mixing-arrow)"/>
  <circle cx="112" cy="82" r="14" fill="rgb(0,255,0)"/>
  <circle class="fig-line" cx="112" cy="82" r="14"/>
  <text class="fig-text" x="138" y="79" text-anchor="start">Green only</text>
  <text class="fig-note" x="138" y="93" text-anchor="start">(0,255,0)</text>
  <circle class="fig-line" cx="22" cy="122" r="7"/>
  <circle class="fig-line" cx="44" cy="122" r="7"/>
  <circle cx="66" cy="122" r="7" fill="rgb(0,0,255)"/>
  <circle class="fig-line" cx="66" cy="122" r="7"/>
  <path class="fig-line" d="M80 122 H92" marker-end="url(#rgb-mixing-arrow)"/>
  <circle cx="112" cy="122" r="14" fill="rgb(0,0,255)"/>
  <circle class="fig-line" cx="112" cy="122" r="14"/>
  <text class="fig-text" x="138" y="119" text-anchor="start">Blue only</text>
  <text class="fig-note" x="138" y="133" text-anchor="start">(0,0,255)</text>
  <circle cx="22" cy="162" r="7" fill="rgb(255,0,0)"/>
  <circle class="fig-line" cx="22" cy="162" r="7"/>
  <circle cx="44" cy="162" r="7" fill="rgb(0,255,0)"/>
  <circle class="fig-line" cx="44" cy="162" r="7"/>
  <circle class="fig-line" cx="66" cy="162" r="7"/>
  <path class="fig-line" d="M80 162 H92" marker-end="url(#rgb-mixing-arrow)"/>
  <circle cx="112" cy="162" r="14" fill="rgb(255,255,0)"/>
  <circle class="fig-line" cx="112" cy="162" r="14"/>
  <text class="fig-text" x="138" y="159" text-anchor="start">Red + Green</text>
  <text class="fig-note" x="138" y="173" text-anchor="start">(255,255,0) = Yellow</text>
  <circle cx="22" cy="202" r="7" fill="rgb(255,0,0)"/>
  <circle class="fig-line" cx="22" cy="202" r="7"/>
  <circle cx="44" cy="202" r="7" fill="rgb(0,255,0)"/>
  <circle class="fig-line" cx="44" cy="202" r="7"/>
  <circle cx="66" cy="202" r="7" fill="rgb(0,0,255)"/>
  <circle class="fig-line" cx="66" cy="202" r="7"/>
  <path class="fig-line" d="M80 202 H92" marker-end="url(#rgb-mixing-arrow)"/>
  <circle cx="112" cy="202" r="14" fill="rgb(255,255,255)"/>
  <circle class="fig-line" cx="112" cy="202" r="14"/>
  <text class="fig-text" x="138" y="199" text-anchor="start">All three</text>
  <text class="fig-note" x="138" y="213" text-anchor="start">(255,255,255) = White!</text>
</svg>
```

```html figure=hue-wheel
<svg viewBox="0 0 360 196" role="img" aria-label="A colour wheel with hue in degrees: 0 or 360 red at the top, 30 orange, 60 yellow, 90 yellow-green, 180 cyan at the bottom, 270 blue-violet, 300 magenta, 330 rose. Colours are gray at the center and vivid at the edge">
  <path d="M176.2 67.3 A29 29 0 0 1 183.8 67.3 L181.9 82.1 A14 14 0 0 0 178.1 82.1 z" fill="hsl(0, 30%, 50%)"/>
  <path d="M183.7 67.2 A29 29 0 0 1 191.1 69.2 L185.4 83.1 A14 14 0 0 0 181.8 82.1 z" fill="hsl(15, 30%, 50%)"/>
  <path d="M191.1 69.2 A29 29 0 0 1 197.7 73.0 L188.5 84.9 A14 14 0 0 0 185.3 83.1 z" fill="hsl(30, 30%, 50%)"/>
  <path d="M197.6 73.0 A29 29 0 0 1 203.0 78.4 L191.1 87.5 A14 14 0 0 0 188.5 84.9 z" fill="hsl(45, 30%, 50%)"/>
  <path d="M203.0 78.3 A29 29 0 0 1 206.8 84.9 L192.9 90.7 A14 14 0 0 0 191.1 87.5 z" fill="hsl(60, 30%, 50%)"/>
  <path d="M206.8 84.9 A29 29 0 0 1 208.8 92.3 L193.9 94.2 A14 14 0 0 0 192.9 90.6 z" fill="hsl(75, 30%, 50%)"/>
  <path d="M208.7 92.2 A29 29 0 0 1 208.7 99.8 L193.9 97.9 A14 14 0 0 0 193.9 94.1 z" fill="hsl(90, 30%, 50%)"/>
  <path d="M208.8 99.7 A29 29 0 0 1 206.8 107.1 L192.9 101.4 A14 14 0 0 0 193.9 97.8 z" fill="hsl(105, 30%, 50%)"/>
  <path d="M206.8 107.1 A29 29 0 0 1 203.0 113.7 L191.1 104.5 A14 14 0 0 0 192.9 101.3 z" fill="hsl(120, 30%, 50%)"/>
  <path d="M203.0 113.6 A29 29 0 0 1 197.6 119.0 L188.5 107.1 A14 14 0 0 0 191.1 104.5 z" fill="hsl(135, 30%, 50%)"/>
  <path d="M197.7 119.0 A29 29 0 0 1 191.1 122.8 L185.3 108.9 A14 14 0 0 0 188.5 107.1 z" fill="hsl(150, 30%, 50%)"/>
  <path d="M191.1 122.8 A29 29 0 0 1 183.7 124.8 L181.8 109.9 A14 14 0 0 0 185.4 108.9 z" fill="hsl(165, 30%, 50%)"/>
  <path d="M183.8 124.7 A29 29 0 0 1 176.2 124.7 L178.1 109.9 A14 14 0 0 0 181.9 109.9 z" fill="hsl(180, 30%, 50%)"/>
  <path d="M176.3 124.8 A29 29 0 0 1 168.9 122.8 L174.6 108.9 A14 14 0 0 0 178.2 109.9 z" fill="hsl(195, 30%, 50%)"/>
  <path d="M168.9 122.8 A29 29 0 0 1 162.3 119.0 L171.5 107.1 A14 14 0 0 0 174.7 108.9 z" fill="hsl(210, 30%, 50%)"/>
  <path d="M162.4 119.0 A29 29 0 0 1 157.0 113.6 L168.9 104.5 A14 14 0 0 0 171.5 107.1 z" fill="hsl(225, 30%, 50%)"/>
  <path d="M157.0 113.7 A29 29 0 0 1 153.2 107.1 L167.1 101.3 A14 14 0 0 0 168.9 104.5 z" fill="hsl(240, 30%, 50%)"/>
  <path d="M153.2 107.1 A29 29 0 0 1 151.2 99.7 L166.1 97.8 A14 14 0 0 0 167.1 101.4 z" fill="hsl(255, 30%, 50%)"/>
  <path d="M151.3 99.8 A29 29 0 0 1 151.3 92.2 L166.1 94.1 A14 14 0 0 0 166.1 97.9 z" fill="hsl(270, 30%, 50%)"/>
  <path d="M151.2 92.3 A29 29 0 0 1 153.2 84.9 L167.1 90.6 A14 14 0 0 0 166.1 94.2 z" fill="hsl(285, 30%, 50%)"/>
  <path d="M153.2 84.9 A29 29 0 0 1 157.0 78.3 L168.9 87.5 A14 14 0 0 0 167.1 90.7 z" fill="hsl(300, 30%, 50%)"/>
  <path d="M157.0 78.4 A29 29 0 0 1 162.4 73.0 L171.5 84.9 A14 14 0 0 0 168.9 87.5 z" fill="hsl(315, 30%, 50%)"/>
  <path d="M162.3 73.0 A29 29 0 0 1 168.9 69.2 L174.7 83.1 A14 14 0 0 0 171.5 84.9 z" fill="hsl(330, 30%, 50%)"/>
  <path d="M168.9 69.2 A29 29 0 0 1 176.3 67.2 L178.2 82.1 A14 14 0 0 0 174.6 83.1 z" fill="hsl(345, 30%, 50%)"/>
  <path d="M174.2 52.4 A44 44 0 0 1 185.8 52.4 L183.8 67.3 A29 29 0 0 0 176.2 67.3 z" fill="hsl(0, 65%, 50%)"/>
  <path d="M185.7 52.4 A44 44 0 0 1 196.9 55.4 L191.1 69.2 A29 29 0 0 0 183.7 67.2 z" fill="hsl(15, 65%, 50%)"/>
  <path d="M196.8 55.3 A44 44 0 0 1 206.8 61.1 L197.7 73.0 A29 29 0 0 0 191.1 69.2 z" fill="hsl(30, 65%, 50%)"/>
  <path d="M206.7 61.0 A44 44 0 0 1 215.0 69.3 L203.0 78.4 A29 29 0 0 0 197.6 73.0 z" fill="hsl(45, 65%, 50%)"/>
  <path d="M214.9 69.2 A44 44 0 0 1 220.7 79.2 L206.8 84.9 A29 29 0 0 0 203.0 78.3 z" fill="hsl(60, 65%, 50%)"/>
  <path d="M220.6 79.1 A44 44 0 0 1 223.6 90.3 L208.8 92.3 A29 29 0 0 0 206.8 84.9 z" fill="hsl(75, 65%, 50%)"/>
  <path d="M223.6 90.2 A44 44 0 0 1 223.6 101.8 L208.7 99.8 A29 29 0 0 0 208.7 92.2 z" fill="hsl(90, 65%, 50%)"/>
  <path d="M223.6 101.7 A44 44 0 0 1 220.6 112.9 L206.8 107.1 A29 29 0 0 0 208.8 99.7 z" fill="hsl(105, 65%, 50%)"/>
  <path d="M220.7 112.8 A44 44 0 0 1 214.9 122.8 L203.0 113.7 A29 29 0 0 0 206.8 107.1 z" fill="hsl(120, 65%, 50%)"/>
  <path d="M215.0 122.7 A44 44 0 0 1 206.7 131.0 L197.6 119.0 A29 29 0 0 0 203.0 113.6 z" fill="hsl(135, 65%, 50%)"/>
  <path d="M206.8 130.9 A44 44 0 0 1 196.8 136.7 L191.1 122.8 A29 29 0 0 0 197.7 119.0 z" fill="hsl(150, 65%, 50%)"/>
  <path d="M196.9 136.6 A44 44 0 0 1 185.7 139.6 L183.7 124.8 A29 29 0 0 0 191.1 122.8 z" fill="hsl(165, 65%, 50%)"/>
  <path d="M185.8 139.6 A44 44 0 0 1 174.2 139.6 L176.2 124.7 A29 29 0 0 0 183.8 124.7 z" fill="hsl(180, 65%, 50%)"/>
  <path d="M174.3 139.6 A44 44 0 0 1 163.1 136.6 L168.9 122.8 A29 29 0 0 0 176.3 124.8 z" fill="hsl(195, 65%, 50%)"/>
  <path d="M163.2 136.7 A44 44 0 0 1 153.2 130.9 L162.3 119.0 A29 29 0 0 0 168.9 122.8 z" fill="hsl(210, 65%, 50%)"/>
  <path d="M153.3 131.0 A44 44 0 0 1 145.0 122.7 L157.0 113.6 A29 29 0 0 0 162.4 119.0 z" fill="hsl(225, 65%, 50%)"/>
  <path d="M145.1 122.8 A44 44 0 0 1 139.3 112.8 L153.2 107.1 A29 29 0 0 0 157.0 113.7 z" fill="hsl(240, 65%, 50%)"/>
  <path d="M139.4 112.9 A44 44 0 0 1 136.4 101.7 L151.2 99.7 A29 29 0 0 0 153.2 107.1 z" fill="hsl(255, 65%, 50%)"/>
  <path d="M136.4 101.8 A44 44 0 0 1 136.4 90.2 L151.3 92.2 A29 29 0 0 0 151.3 99.8 z" fill="hsl(270, 65%, 50%)"/>
  <path d="M136.4 90.3 A44 44 0 0 1 139.4 79.1 L153.2 84.9 A29 29 0 0 0 151.2 92.3 z" fill="hsl(285, 65%, 50%)"/>
  <path d="M139.3 79.2 A44 44 0 0 1 145.1 69.2 L157.0 78.3 A29 29 0 0 0 153.2 84.9 z" fill="hsl(300, 65%, 50%)"/>
  <path d="M145.0 69.3 A44 44 0 0 1 153.3 61.0 L162.4 73.0 A29 29 0 0 0 157.0 78.4 z" fill="hsl(315, 65%, 50%)"/>
  <path d="M153.2 61.1 A44 44 0 0 1 163.2 55.3 L168.9 69.2 A29 29 0 0 0 162.3 73.0 z" fill="hsl(330, 65%, 50%)"/>
  <path d="M163.1 55.4 A44 44 0 0 1 174.3 52.4 L176.3 67.2 A29 29 0 0 0 168.9 69.2 z" fill="hsl(345, 65%, 50%)"/>
  <path d="M172.3 38.5 A58 58 0 0 1 187.7 38.5 L185.8 52.4 A44 44 0 0 0 174.2 52.4 z" fill="hsl(0, 100%, 50%)"/>
  <path d="M187.5 38.5 A58 58 0 0 1 202.3 42.5 L196.9 55.4 A44 44 0 0 0 185.7 52.4 z" fill="hsl(15, 100%, 50%)"/>
  <path d="M202.1 42.4 A58 58 0 0 1 215.4 50.0 L206.8 61.1 A44 44 0 0 0 196.8 55.3 z" fill="hsl(30, 100%, 50%)"/>
  <path d="M215.2 49.9 A58 58 0 0 1 226.1 60.8 L215.0 69.3 A44 44 0 0 0 206.7 61.0 z" fill="hsl(45, 100%, 50%)"/>
  <path d="M226.0 60.6 A58 58 0 0 1 233.6 73.9 L220.7 79.2 A44 44 0 0 0 214.9 69.2 z" fill="hsl(60, 100%, 50%)"/>
  <path d="M233.5 73.7 A58 58 0 0 1 237.5 88.5 L223.6 90.3 A44 44 0 0 0 220.6 79.1 z" fill="hsl(75, 100%, 50%)"/>
  <path d="M237.5 88.3 A58 58 0 0 1 237.5 103.7 L223.6 101.8 A44 44 0 0 0 223.6 90.2 z" fill="hsl(90, 100%, 50%)"/>
  <path d="M237.5 103.5 A58 58 0 0 1 233.5 118.3 L220.6 112.9 A44 44 0 0 0 223.6 101.7 z" fill="hsl(105, 100%, 50%)"/>
  <path d="M233.6 118.1 A58 58 0 0 1 226.0 131.4 L214.9 122.8 A44 44 0 0 0 220.7 112.8 z" fill="hsl(120, 100%, 50%)"/>
  <path d="M226.1 131.2 A58 58 0 0 1 215.2 142.1 L206.7 131.0 A44 44 0 0 0 215.0 122.7 z" fill="hsl(135, 100%, 50%)"/>
  <path d="M215.4 142.0 A58 58 0 0 1 202.1 149.6 L196.8 136.7 A44 44 0 0 0 206.8 130.9 z" fill="hsl(150, 100%, 50%)"/>
  <path d="M202.3 149.5 A58 58 0 0 1 187.5 153.5 L185.7 139.6 A44 44 0 0 0 196.9 136.6 z" fill="hsl(165, 100%, 50%)"/>
  <path d="M187.7 153.5 A58 58 0 0 1 172.3 153.5 L174.2 139.6 A44 44 0 0 0 185.8 139.6 z" fill="hsl(180, 100%, 50%)"/>
  <path d="M172.5 153.5 A58 58 0 0 1 157.7 149.5 L163.1 136.6 A44 44 0 0 0 174.3 139.6 z" fill="hsl(195, 100%, 50%)"/>
  <path d="M157.9 149.6 A58 58 0 0 1 144.6 142.0 L153.2 130.9 A44 44 0 0 0 163.2 136.7 z" fill="hsl(210, 100%, 50%)"/>
  <path d="M144.8 142.1 A58 58 0 0 1 133.9 131.2 L145.0 122.7 A44 44 0 0 0 153.3 131.0 z" fill="hsl(225, 100%, 50%)"/>
  <path d="M134.0 131.4 A58 58 0 0 1 126.4 118.1 L139.3 112.8 A44 44 0 0 0 145.1 122.8 z" fill="hsl(240, 100%, 50%)"/>
  <path d="M126.5 118.3 A58 58 0 0 1 122.5 103.5 L136.4 101.7 A44 44 0 0 0 139.4 112.9 z" fill="hsl(255, 100%, 50%)"/>
  <path d="M122.5 103.7 A58 58 0 0 1 122.5 88.3 L136.4 90.2 A44 44 0 0 0 136.4 101.8 z" fill="hsl(270, 100%, 50%)"/>
  <path d="M122.5 88.5 A58 58 0 0 1 126.5 73.7 L139.4 79.1 A44 44 0 0 0 136.4 90.3 z" fill="hsl(285, 100%, 50%)"/>
  <path d="M126.4 73.9 A58 58 0 0 1 134.0 60.6 L145.1 69.2 A44 44 0 0 0 139.3 79.2 z" fill="hsl(300, 100%, 50%)"/>
  <path d="M133.9 60.8 A58 58 0 0 1 144.8 49.9 L153.3 61.0 A44 44 0 0 0 145.0 69.3 z" fill="hsl(315, 100%, 50%)"/>
  <path d="M144.6 50.0 A58 58 0 0 1 157.9 42.4 L163.2 55.3 A44 44 0 0 0 153.2 61.1 z" fill="hsl(330, 100%, 50%)"/>
  <path d="M157.7 42.5 A58 58 0 0 1 172.5 38.5 L174.3 52.4 A44 44 0 0 0 163.1 55.4 z" fill="hsl(345, 100%, 50%)"/>
  <circle cx="180" cy="96" r="14.5" fill="hsl(0, 0%, 50%)"/>
  <circle class="fig-line" cx="180" cy="96" r="58"/>
  <path class="fig-line" d="M180.0 38.0 L180.0 32.0"/>
  <path class="fig-line" d="M209.0 45.8 L212.0 40.6"/>
  <path class="fig-line" d="M230.2 67.0 L235.4 64.0"/>
  <path class="fig-line" d="M238.0 96.0 L244.0 96.0"/>
  <path class="fig-line" d="M180.0 154.0 L180.0 160.0"/>
  <path class="fig-line" d="M122.0 96.0 L116.0 96.0"/>
  <path class="fig-line" d="M129.8 67.0 L124.6 64.0"/>
  <path class="fig-line" d="M151.0 45.8 L148.0 40.6"/>
  <text class="fig-text" x="180" y="24" text-anchor="middle">0/360 = Red</text>
  <text class="fig-text" x="217" y="40" text-anchor="start">30 Orange</text>
  <text class="fig-text" x="241" y="67" text-anchor="start">60 Yellow</text>
  <text class="fig-text" x="250" y="100" text-anchor="start">90 Yellow-Green</text>
  <text class="fig-text" x="180" y="174" text-anchor="middle">180 = Cyan</text>
  <text class="fig-note" x="180" y="188" text-anchor="middle">(turquoise)</text>
  <text class="fig-text" x="110" y="100" text-anchor="end">270 Blue-Violet</text>
  <text class="fig-text" x="119" y="67" text-anchor="end">300 Magenta</text>
  <text class="fig-text" x="143" y="40" text-anchor="end">330 Rose</text>
</svg>
```

```html figure=alpha-glass
<svg viewBox="0 0 360 220" role="img" aria-label="Three panes of glass, each in front of the same dot. At alpha 1.0 the pane hides the dot, at alpha 0.5 the dot shows through dimly, at alpha 0.0 the pane cannot be seen and the dot is fully visible">
  <circle class="fig-arrowhead" cx="30" cy="40" r="13"/>
  <rect class="fig-box fig-focus" x="30" y="14" width="72" height="52"/>
  <text class="fig-text" x="73" y="44" text-anchor="middle">SOLID</text>
  <text class="fig-text" x="118" y="26" text-anchor="start">alpha = 1.0 (fully opaque)</text>
  <text class="fig-note" x="118" y="44" text-anchor="start">Like a wall. Blocks everything</text>
  <text class="fig-note" x="118" y="58" text-anchor="start">behind it.</text>
  <circle class="fig-arrowhead" cx="30" cy="110" r="13"/>
  <rect class="fig-box fig-focus" x="30" y="84" width="72" height="52" opacity="0.55"/>
  <text class="fig-text" x="73" y="114" text-anchor="middle">SEMI</text>
  <text class="fig-text" x="118" y="96" text-anchor="start">alpha = 0.5 (semi-transparent)</text>
  <text class="fig-note" x="118" y="114" text-anchor="start">Like tinted glass. Lets some</text>
  <text class="fig-note" x="118" y="128" text-anchor="start">light through.</text>
  <circle class="fig-arrowhead" cx="30" cy="180" r="13"/>
  <rect class="fig-line fig-focus" x="30" y="154" width="72" height="52" stroke-dasharray="3 3"/>
  <text class="fig-text" x="73" y="184" text-anchor="middle">NOTHING</text>
  <text class="fig-text" x="118" y="166" text-anchor="start">alpha = 0.0 (invisible)</text>
  <text class="fig-note" x="118" y="184" text-anchor="start">Like clear glass. Fully</text>
  <text class="fig-note" x="118" y="198" text-anchor="start">transparent.</text>
</svg>
```

```html figure=gradient-directions
<svg viewBox="0 0 360 318" role="img" aria-label="Three gradient lines. Horizontal: from (0, 100) to (500, 100), left to right. Vertical: from (100, 0) down to (100, 400). Diagonal: from (0, 0) to (500, 400), corner to corner">
  <defs>
    <marker id="gradient-directions-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-text" x="12" y="44" text-anchor="start">Horizontal:</text>
  <path class="fig-line fig-focus" d="M106 40 H344" marker-end="url(#gradient-directions-arrow)"/>
  <circle class="fig-arrowhead" cx="106" cy="40" r="3"/>
  <text class="fig-text" x="104" y="28" text-anchor="start">(0, 100)</text>
  <text class="fig-text" x="346" y="28" text-anchor="end">(500, 100)</text>
  <text class="fig-note" x="104" y="58" text-anchor="start">start</text>
  <text class="fig-note" x="346" y="58" text-anchor="end">end</text>
  <text class="fig-note" x="225" y="58" text-anchor="middle">Left to right, same y</text>
  <text class="fig-text" x="12" y="92" text-anchor="start">Vertical:</text>
  <text class="fig-text" x="137" y="92" text-anchor="middle">(100, 0)</text>
  <circle class="fig-arrowhead" cx="137" cy="102" r="3"/>
  <path class="fig-line fig-focus" d="M137 102 V170" marker-end="url(#gradient-directions-arrow)"/>
  <text class="fig-text" x="137" y="186" text-anchor="middle">(100, 400)</text>
  <text class="fig-note" x="152" y="140" text-anchor="start">Top to bottom, same x</text>
  <text class="fig-text" x="12" y="216" text-anchor="start">Diagonal:</text>
  <text class="fig-text" x="120" y="216" text-anchor="middle">(0, 0)</text>
  <circle class="fig-arrowhead" cx="120" cy="226" r="3"/>
  <path class="fig-line fig-focus" d="M120 226 L200 290" marker-end="url(#gradient-directions-arrow)"/>
  <text class="fig-text" x="200" y="306" text-anchor="middle">(500, 400)</text>
  <text class="fig-note" x="200" y="252" text-anchor="start">Corner to corner</text>
</svg>
```

```html figure=radial-circles
<svg viewBox="0 0 360 262" role="img" aria-label="Two pairs of circles. Centered: the small inner circle r0 sits in the middle of the large outer circle r1. Off-center: the inner circle sits toward the upper left inside the outer circle, like a spotlight">
  <circle class="fig-line" cx="70" cy="62" r="52"/>
  <circle class="fig-box fig-focus" cx="70" cy="62" r="14"/>
  <path class="fig-line" d="M84 62 H134" stroke-dasharray="2 3"/>
  <path class="fig-line" d="M117 84 H134" stroke-dasharray="2 3"/>
  <text class="fig-text" x="140" y="26" text-anchor="start">Centered (same center):</text>
  <text class="fig-text" x="140" y="66" text-anchor="start">inner (r0)</text>
  <text class="fig-text" x="140" y="88" text-anchor="start">outer (r1)</text>
  <text class="fig-note" x="140" y="108" text-anchor="start">Colors radiate evenly</text>
  <text class="fig-note" x="140" y="122" text-anchor="start">from center outward</text>
  <circle class="fig-line" cx="70" cy="192" r="52"/>
  <circle class="fig-box fig-focus" cx="52" cy="176" r="14"/>
  <path class="fig-line" d="M66 176 H134" stroke-dasharray="2 3"/>
  <path class="fig-line" d="M117 214 H134" stroke-dasharray="2 3"/>
  <text class="fig-text" x="140" y="156" text-anchor="start">Off-center (spotlight):</text>
  <text class="fig-text" x="140" y="180" text-anchor="start">inner (r0)</text>
  <text class="fig-text" x="140" y="218" text-anchor="start">outer (r1)</text>
  <text class="fig-note" x="140" y="238" text-anchor="start">Light source is offset</text>
  <text class="fig-note" x="140" y="252" text-anchor="start">creating a spotlight</text>
</svg>
```

```html figure=composite-modes
<svg viewBox="0 0 360 304" role="img" aria-label="Four pictures of an existing square A and a new square B that overlap. source-over: B on top of A. source-atop: B drawn only where A exists. destination-over: A on top of B. xor: the overlap becomes clear">
  <text class="fig-text" x="90" y="16" text-anchor="middle">source-over</text>
  <rect class="fig-box" x="52" y="44" width="44" height="44"/>
  <rect class="fig-box fig-focus" x="80" y="26" width="44" height="44"/>
  <text class="fig-text" x="66" y="78" text-anchor="middle">A</text>
  <text class="fig-text" x="110" y="44" text-anchor="middle">B</text>
  <text class="fig-note" x="90" y="106" text-anchor="middle">New on top</text>
  <text class="fig-note" x="90" y="120" text-anchor="middle">of old</text>
  <text class="fig-text" x="270" y="16" text-anchor="middle">source-atop</text>
  <rect class="fig-box" x="232" y="44" width="44" height="44"/>
  <rect class="fig-line" x="260" y="26" width="44" height="44" stroke-dasharray="2 3" opacity="0.6"/>
  <rect class="fig-box fig-focus" x="260" y="44" width="16" height="26"/>
  <text class="fig-text" x="246" y="78" text-anchor="middle">A</text>
  <text class="fig-text" x="268" y="61" text-anchor="middle">B</text>
  <text class="fig-note" x="270" y="106" text-anchor="middle">New only where</text>
  <text class="fig-note" x="270" y="120" text-anchor="middle">old exists</text>
  <text class="fig-text" x="90" y="150" text-anchor="middle">destination-over</text>
  <rect class="fig-box fig-focus" x="80" y="160" width="44" height="44"/>
  <rect class="fig-box" x="52" y="178" width="44" height="44"/>
  <text class="fig-text" x="66" y="212" text-anchor="middle">A</text>
  <text class="fig-text" x="110" y="178" text-anchor="middle">B</text>
  <text class="fig-note" x="90" y="240" text-anchor="middle">Old on top</text>
  <text class="fig-note" x="90" y="254" text-anchor="middle">of new</text>
  <text class="fig-text" x="270" y="150" text-anchor="middle">xor</text>
  <path class="fig-box" d="M232 178 H260 V204 H276 V222 H232 z"/>
  <path class="fig-box fig-focus" d="M260 160 H304 V204 H276 V178 H260 z"/>
  <text class="fig-text" x="246" y="212" text-anchor="middle">A</text>
  <text class="fig-text" x="290" y="178" text-anchor="middle">B</text>
  <text class="fig-note" x="270" y="240" text-anchor="middle">Overlap</text>
  <text class="fig-note" x="270" y="254" text-anchor="middle">becomes clear</text>
  <text class="fig-text" x="180" y="280" text-anchor="middle">A = existing (destination)</text>
  <text class="fig-text" x="180" y="296" text-anchor="middle">B = new shape (source)</text>
</svg>
```

```html figure=line-caps
<svg viewBox="0 0 360 160" role="img" aria-label="Three thick lines between the same two endpoints, marked by dashed lines. butt ends at the exact endpoint, round adds a semicircle beyond the end, square adds a rectangle beyond the endpoint">
  <text class="fig-text" x="12" y="36" text-anchor="start">"butt"</text>
  <path class="fig-line fig-focus" d="M98 32 H178" stroke-width="16" stroke-linecap="butt"/>
  <text class="fig-note" x="204" y="29" text-anchor="start">Ends at the exact</text>
  <text class="fig-note" x="204" y="43" text-anchor="start">endpoint</text>
  <text class="fig-text" x="12" y="84" text-anchor="start">"round"</text>
  <path class="fig-line fig-focus" d="M98 80 H178" stroke-width="16" stroke-linecap="round"/>
  <text class="fig-note" x="204" y="77" text-anchor="start">Adds a semicircle</text>
  <text class="fig-note" x="204" y="91" text-anchor="start">beyond the end</text>
  <text class="fig-text" x="12" y="132" text-anchor="start">"square"</text>
  <path class="fig-line fig-focus" d="M98 128 H178" stroke-width="16" stroke-linecap="square"/>
  <text class="fig-note" x="204" y="125" text-anchor="start">Adds a rectangle</text>
  <text class="fig-note" x="204" y="139" text-anchor="start">beyond the endpoint</text>
  <path class="fig-line" d="M98 10 V152" stroke-dasharray="3 3"/>
  <path class="fig-line" d="M178 10 V152" stroke-dasharray="3 3"/>
</svg>
```

```html figure=line-joins
<svg viewBox="0 0 360 142" role="img" aria-label="The same corner drawn three times with a thick line: miter gives a sharp corner, round a rounded corner, bevel a flat corner">
  <text class="fig-text" x="60" y="18" text-anchor="middle">"miter"</text>
  <path class="fig-line fig-focus" d="M30 106 L60 54 L90 106" stroke-width="14" stroke-linejoin="miter"/>
  <text class="fig-note" x="60" y="132" text-anchor="middle">Sharp corner</text>
  <text class="fig-text" x="180" y="18" text-anchor="middle">"round"</text>
  <path class="fig-line fig-focus" d="M150 106 L180 54 L210 106" stroke-width="14" stroke-linejoin="round"/>
  <text class="fig-note" x="180" y="132" text-anchor="middle">Rounded corner</text>
  <text class="fig-text" x="300" y="18" text-anchor="middle">"bevel"</text>
  <path class="fig-line fig-focus" d="M270 106 L300 54 L330 106" stroke-width="14" stroke-linejoin="bevel"/>
  <text class="fig-note" x="300" y="132" text-anchor="middle">Flat corner</text>
</svg>
```

```html figure=shadow-blur
<svg viewBox="0 0 360 126" role="img" aria-label="Three boxes, each with a shadow down and to the right. With shadowBlur 0 the shadow is sharp, with 10 it has a moderate blur, with 30 it is extremely soft">
  <defs>
    <filter id="shadow-blur-10" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.5"/></filter>
    <filter id="shadow-blur-30" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="7"/></filter>
  </defs>
  <text class="fig-text" x="60" y="16" text-anchor="middle">shadowBlur = 0</text>
  <rect class="fig-arrowhead" x="42" y="44" width="44" height="34"/>
  <rect class="fig-box" x="34" y="36" width="44" height="34"/>
  <text class="fig-note" x="60" y="116" text-anchor="middle">Sharp shadow</text>
  <text class="fig-text" x="180" y="16" text-anchor="middle">shadowBlur = 10</text>
  <rect class="fig-arrowhead" x="162" y="44" width="44" height="34" filter="url(#shadow-blur-10)"/>
  <rect class="fig-box" x="154" y="36" width="44" height="34"/>
  <text class="fig-note" x="180" y="116" text-anchor="middle">Moderate blur</text>
  <text class="fig-text" x="300" y="16" text-anchor="middle">shadowBlur = 30</text>
  <rect class="fig-arrowhead" x="282" y="44" width="44" height="34" filter="url(#shadow-blur-30)"/>
  <rect class="fig-box" x="274" y="36" width="44" height="34"/>
  <text class="fig-note" x="300" y="116" text-anchor="middle">Extremely soft</text>
</svg>
```
