---
title: "Text & Images"
date: 2026-05-14
description: "Everything about rendering text, loading and drawing images, sprite sheets, pixel manipulation, and saving your canvas."
---

Most real Canvas projects need more than shapes. Labels on a chart, scores in a game, watermarks on an image: text is everywhere. And when you need to display photos, sprites, or user uploads, the `drawImage` API handles it. This lesson covers both, plus pixel-level manipulation for when you need full control.

## Drawing Text on Canvas

Canvas gives you two ways to render text. Think of it like writing on a whiteboard: you can write in solid marker (fill) or trace just the outlines (stroke).

**fillText(text, x, y)** draws solid, filled text. This is what you'll use 90% of the time.

**strokeText(text, x, y)** draws only the outlines of each letter. Great for decorative effects.

Both methods place the text starting at (x, y), where y refers to the text **baseline**, the invisible line that letters "sit" on (like ruled paper).

```figure
baseline
The x,y is where the baseline starts.
```

```js
fillText("Hello", x, y)
```

```js canvas title="fillText vs strokeText" size=500x300
// === fillText: solid filled text ===
ctx.font = '32px sans-serif';
ctx.fillStyle = 'cyan';
ctx.fillText('Hello, Canvas!', 30, 55);

// === strokeText: outlined text ===
ctx.font = 'bold 40px sans-serif';
ctx.strokeStyle = 'deeppink';
ctx.lineWidth = 2;
ctx.strokeText('Outlined Text', 30, 115);

// === Both together: fill + stroke for contrast ===
ctx.font = 'bold 48px sans-serif';
ctx.fillStyle = 'limegreen';
ctx.fillText('Combined', 30, 190);
ctx.strokeStyle = 'black';
ctx.lineWidth = 1.5;
ctx.strokeText('Combined', 30, 190);

// === Monospace for code-style text ===
ctx.font = '16px monospace';
ctx.fillStyle = 'goldenrod';
ctx.fillText('ctx.fillText("text", x, y)', 30, 240);

// Note about order
ctx.fillStyle = 'gray';
ctx.font = '12px monospace';
ctx.fillText('Tip: fillText first, then strokeText on top', 30, 280);
ctx.fillText('for outlined text with a filled interior', 30, 296);
```

> **Try this:** Change the font size in the `ctx.font` strings. Try `'48px sans-serif'` for large text, or `'bold 24px monospace'` for a different family. Notice how Canvas text does not word-wrap; it just keeps going off the edge.

## How Fonts Work in Canvas

The `ctx.font` property uses CSS font syntax, the same format you'd use in a stylesheet. It's a string that combines style, weight, size, and family.

**Font string format:** `"[style] [weight] size family"`

```js
ctx.font = "italic bold 24px serif"
```

- `italic` is the style: normal, italic, oblique
- `bold` is the weight: normal, bold, 100-900
- `24px` is the size: required! px, em, pt
- `serif` is the family: serif, sans-serif, monospace, system-ui, or any loaded font name

Minimum required: size + family

```js
ctx.font = "24px sans-serif"   // this is enough!
```

**Important:** Canvas can only use fonts that are *already loaded* by the browser. If you use a custom web font, it must be loaded via CSS `@font-face` *before* you try to draw with it. If the font isn't loaded yet, Canvas silently falls back to a default font.

```js canvas title="Font Styles, Weights, and Families" size=500x340
// Show various font configurations
var fonts = [
  { font: '24px serif',               label: '24px serif' },
  { font: 'italic 24px serif',        label: 'italic 24px serif' },
  { font: 'bold 24px sans-serif',     label: 'bold 24px sans-serif' },
  { font: '20px monospace',           label: '20px monospace' },
  { font: '600 28px system-ui',       label: '600 28px system-ui' },
  { font: 'italic 300 22px sans-serif', label: 'italic 300 22px sans-serif' },
];

fonts.forEach(function(f, i) {
  var y = 40 + i * 48;

  // Draw sample text in that font
  ctx.font = f.font;
  ctx.fillStyle = 'silver';
  ctx.fillText('Sample', 20, y);

  // Show the font string used
  ctx.font = '11px monospace';
  ctx.fillStyle = 'gray';
  ctx.fillText(f.label, 230, y);
});

// Warning about custom fonts
ctx.fillStyle = 'goldenrod';
ctx.font = '12px sans-serif';
ctx.fillText('Custom fonts must be loaded before drawing!', 20, 330);
```

## Text Alignment and Baseline

When you call `fillText("Hello", 250, 100)`, where exactly does "Hello" appear relative to (250, 100)? That depends on two properties.

**textAlign**: horizontal position relative to the x coordinate:

```figure
text-align
The same word drawn at the same x with each textAlign value.
```

**textBaseline**: vertical position relative to the y coordinate:

| Value | Where the text goes |
| --- | --- |
| `"top"` | Text hangs below y |
| `"middle"` | Text centered on y |
| `"alphabetic"` | Baseline sits on y (default, most common) |
| `"bottom"` | Text sits above y |

```js canvas title="textAlign and textBaseline Visualized" size=500x380
// === textAlign demo ===
ctx.fillStyle = 'silver';
ctx.font = 'bold 13px sans-serif';
ctx.fillText('textAlign (x = 250, the dashed line):', 20, 20);

ctx.font = '18px sans-serif';
var centerX = 250;

// Draw the reference line at x = 250
ctx.strokeStyle = 'goldenrod';
ctx.lineWidth = 1;
ctx.setLineDash([4, 4]);
ctx.beginPath();
ctx.moveTo(centerX, 28);
ctx.lineTo(centerX, 195);
ctx.stroke();
ctx.setLineDash([]);

// Show each alignment option
var aligns = ['left', 'center', 'right', 'start', 'end'];
aligns.forEach(function(a, i) {
  var y = 55 + i * 32;
  ctx.textAlign = a;
  ctx.fillStyle = 'cyan';
  ctx.font = '18px sans-serif';
  ctx.fillText('Hello (' + a + ')', centerX, y);
});

// Reset alignment for the rest
ctx.textAlign = 'left';

// === textBaseline demo ===
ctx.fillStyle = 'silver';
ctx.font = 'bold 13px sans-serif';
ctx.fillText('textBaseline (y = 280, the dashed line):', 20, 225);

var baseY = 280;

// Draw the reference line at y = 280
ctx.strokeStyle = 'goldenrod';
ctx.lineWidth = 1;
ctx.setLineDash([4, 4]);
ctx.beginPath();
ctx.moveTo(0, baseY);
ctx.lineTo(500, baseY);
ctx.stroke();
ctx.setLineDash([]);

// Show each baseline option
var baselines = ['top', 'middle', 'alphabetic', 'bottom'];
baselines.forEach(function(b, i) {
  ctx.textBaseline = b;
  ctx.fillStyle = 'deeppink';
  ctx.font = '16px sans-serif';
  ctx.fillText(b, 15 + i * 125, baseY);

  // Draw a dot at the exact anchor point
  ctx.fillStyle = 'goldenrod';
  ctx.beginPath();
  ctx.arc(15 + i * 125, baseY, 3, 0, Math.PI * 2);
  ctx.fill();
});

// Reset
ctx.textAlign = 'left';
ctx.textBaseline = 'alphabetic';

ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('Yellow dots = the exact (x, y) anchor point', 20, 340);
ctx.fillText('Most common: textAlign="left" textBaseline="alphabetic"', 20, 358);
```

## Measuring Text

`ctx.measureText(text)` returns a `TextMetrics` object that tells you how wide the text will be when drawn. This is essential for centering text, creating UI layouts, and wrapping text.

```js canvas title="measureText: Width Calculation" size=500x280
// measureText is your ruler for text on canvas
var words = ['Canvas', 'is', 'powerful'];
var colors = ['cyan', 'limegreen', 'deeppink'];

var x = 20;
var y = 80;

words.forEach(function(word, i) {
  // Font MUST be set before measureText — it uses current ctx.font
  ctx.font = 'bold 32px sans-serif';
  var metrics = ctx.measureText(word);
  var textWidth = metrics.width;

  // Draw a background box that perfectly fits the text
  ctx.fillStyle = 'black';
  ctx.strokeStyle = colors[i];
  ctx.lineWidth = 2;
  ctx.fillRect(x - 6, y - 30, textWidth + 12, 42);
  ctx.strokeRect(x - 6, y - 30, textWidth + 12, 42);

  // Draw the word (font still 32px from above)
  ctx.fillStyle = colors[i];
  ctx.fillText(word, x, y);

  // Show the measured width below
  ctx.font = '11px monospace';
  ctx.fillStyle = 'gray';
  ctx.fillText('w=' + Math.round(textWidth) + 'px', x, y + 35);

  // Move x for the next word (width + padding)
  x += textWidth + 24;
});

// Centering example
ctx.fillStyle = 'silver';
ctx.font = 'bold 13px sans-serif';
ctx.fillText('Centering text with measureText:', 20, 160);

ctx.font = '24px sans-serif';
var phrase = 'Perfectly Centered';
var phraseWidth = ctx.measureText(phrase).width;
var canvasCenter = 250;
var textX = canvasCenter - phraseWidth / 2;  // key formula!

// Show the centered text with guides
ctx.strokeStyle = '#1a1a2a';
ctx.setLineDash([3, 3]);
ctx.beginPath();
ctx.moveTo(canvasCenter, 170);
ctx.lineTo(canvasCenter, 210);
ctx.stroke();
ctx.setLineDash([]);

ctx.fillStyle = 'goldenrod';
ctx.fillText(phrase, textX, 200);

ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('x = canvasCenter - measureText(text).width / 2', 60, 235);
```

## Auto-Shrinking Text with maxWidth

Both `fillText` and `strokeText` accept an optional fourth argument: `maxWidth`. If the text would be wider than this value, the browser automatically squishes it to fit. This is like "shrink to fit" in a spreadsheet cell.

```js canvas title="fillText maxWidth: Auto-Shrink" size=500x280
var longText = 'This is a very long sentence that would overflow';
ctx.font = '24px sans-serif';
ctx.fillStyle = 'silver';

// Without maxWidth: text overflows the box
ctx.fillStyle = 'black';
ctx.fillRect(20, 15, 300, 40);
ctx.strokeStyle = 'deeppink';
ctx.strokeRect(20, 15, 300, 40);
ctx.fillStyle = 'silver';
ctx.fillText(longText, 25, 43);

ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('No maxWidth: text overflows the box!', 20, 75);

// With maxWidth: text shrinks to fit
ctx.font = '24px sans-serif';
ctx.fillStyle = 'black';
ctx.fillRect(20, 95, 300, 40);
ctx.strokeStyle = 'limegreen';
ctx.strokeRect(20, 95, 300, 40);
ctx.fillStyle = 'silver';
ctx.fillText(longText, 25, 123, 290);  // maxWidth = 290

ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('maxWidth = 290: text squished to fit', 20, 155);

// Show different maxWidth values
ctx.fillStyle = 'silver';
ctx.font = 'bold 13px sans-serif';
ctx.fillText('Same text at different maxWidth values:', 20, 185);

var widths = [450, 300, 200, 100];
widths.forEach(function(mw, i) {
  var y = 205 + i * 18;
  ctx.font = '14px sans-serif';
  ctx.fillStyle = 'cyan';
  ctx.fillText('The quick brown fox jumps', 20, y, mw);

  ctx.font = '10px monospace';
  ctx.fillStyle = 'gray';
  ctx.fillText('maxWidth=' + mw, 20 + mw + 10, y);
});
```

## Text Wrapping: Canvas Doesn't Do It!

Here's a surprise for beginners: **Canvas has no built-in text wrapping.** If your text is longer than the canvas, it just keeps going off the right edge. To wrap text, you have to do it yourself using `measureText()`.

**The word-wrap algorithm:**

1. Split text into words
2. Start with an empty line
3. For each word:
   - Measure (current line + word) width
   - If it fits within maxWidth: add word to current line
   - If it doesn't: draw current line, start new line with this word
4. Don't forget to draw the last line!

"The quick brown fox jumps over the lazy dog" with `maxWidth = 200px`:

| Line | Text | Result |
| --- | --- | --- |
| Line 1 | "The quick brown" | fits in 200px |
| Line 2 | "fox jumps over" | fits in 200px |
| Line 3 | "the lazy dog" | fits in 200px |

```js canvas title="Manual Word Wrapping" size=500x350
// Word wrap function: you'll reuse this in many projects!
function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  var words = text.split(' ');
  var line = '';
  var lines = [];

  for (var i = 0; i < words.length; i++) {
    var testLine = line + words[i] + ' ';
    var testWidth = ctx.measureText(testLine).width;

    if (testWidth > maxWidth && i > 0) {
      // This word doesn't fit: save current line
      lines.push(line.trim());
      line = words[i] + ' ';
    } else {
      line = testLine;
    }
  }
  lines.push(line.trim()); // don't forget the last line!

  // Draw all lines
  for (var j = 0; j < lines.length; j++) {
    ctx.fillText(lines[j], x, y + j * lineHeight);
  }
  return lines.length; // return line count
}

// Demo it!
var paragraph = 'Canvas is a powerful HTML element that lets you draw graphics using JavaScript. Unlike SVG, which uses DOM elements, Canvas gives you a bitmap surface where you paint pixel by pixel. This makes it perfect for games, data visualizations, image editing, and creative coding.';

// Draw in a bounded box
var boxX = 20;
var boxY = 20;
var boxW = 280;

// Box border
ctx.strokeStyle = '#1a1a2a';
ctx.strokeRect(boxX, boxY, boxW, 310);

// Wrapped text
ctx.font = '15px sans-serif';
ctx.fillStyle = 'silver';
var lineCount = wrapText(ctx, paragraph, boxX + 10, boxY + 25, boxW - 20, 22);

// Stats
ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText(lineCount + ' lines at 15px font', 320, 40);
ctx.fillText('maxWidth: ' + (boxW - 20) + 'px', 320, 58);
ctx.fillText('lineHeight: 22px', 320, 76);

// Show the same text at a different width
ctx.strokeStyle = '#1a1a2a';
ctx.strokeRect(320, 100, 160, 230);
ctx.font = '13px sans-serif';
ctx.fillStyle = 'cyan';
wrapText(ctx, paragraph, 330, 120, 140, 18);

ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('Narrower box:', 320, 95);
```

## Drawing Multiline Text

If your text contains newline characters (`\n`), Canvas ignores them completely. It draws everything on one line. You need to split by `\n` and draw each line separately.

```js canvas title="Handling Newlines in Text" size=500x280
// A multiline string
var poem = 'Roses are red,\nViolets are blue,\nCanvas is awesome,\nAnd so are you.';

// WRONG: fillText ignores newlines
ctx.fillStyle = 'silver';
ctx.font = 'bold 13px sans-serif';
ctx.fillText('Without splitting (all on one line):', 20, 25);
ctx.font = '16px sans-serif';
ctx.fillStyle = 'deeppink';
ctx.fillText(poem, 20, 50);

// Draw a strikethrough to show this is bad
ctx.strokeStyle = 'deeppink';
ctx.lineWidth = 1;
ctx.beginPath();
ctx.moveTo(20, 46);
ctx.lineTo(480, 46);
ctx.stroke();

// RIGHT: split by \n and draw each line
ctx.fillStyle = 'silver';
ctx.font = 'bold 13px sans-serif';
ctx.fillText('With line splitting (correct):', 20, 100);

ctx.font = '18px serif';
ctx.fillStyle = 'limegreen';
var lines = poem.split('\n');
var lineHeight = 26;

lines.forEach(function(line, i) {
  ctx.fillText(line, 30, 130 + i * lineHeight);
});

// Show the code pattern
ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText("var lines = text.split('\\n');", 20, 248);
ctx.fillText('lines.forEach(function(line, i) {', 20, 264);
ctx.fillText('  ctx.fillText(line, x, y + i * lineHeight);', 20, 278);
```

## Practical: Game HUD / Scoreboard

One of the most common uses of Canvas text is building a heads-up display (HUD) for games. Let's combine text alignment, measurement, and styling to build a polished scoreboard. This demo also uses `createLinearGradient` from Lesson 3 for the bar backgrounds.

```js canvas title="Game HUD with Score, Health, Level" size=500x300
// === Top bar background ===
var topBar = ctx.createLinearGradient(0, 0, 0, 45);
topBar.addColorStop(0, 'rgba(10, 10, 15, 0.95)');
topBar.addColorStop(1, 'rgba(10, 10, 15, 0.7)');
ctx.fillStyle = topBar;
ctx.fillRect(0, 0, 500, 45);
ctx.strokeStyle = '#1a1a2a';
ctx.lineWidth = 1;
ctx.beginPath();
ctx.moveTo(0, 45);
ctx.lineTo(500, 45);
ctx.stroke();

// === Score (left aligned) ===
ctx.fillStyle = 'goldenrod';
ctx.font = 'bold 11px monospace';
ctx.fillText('SCORE', 15, 16);
ctx.fillStyle = 'silver';
ctx.font = 'bold 20px monospace';
ctx.fillText('00042350', 15, 38);

// === Health bar (center) ===
ctx.fillStyle = 'goldenrod';
ctx.font = 'bold 11px monospace';
ctx.textAlign = 'center';
ctx.fillText('HEALTH', 250, 16);

// Health bar background
ctx.fillStyle = '#1a1a2a';
ctx.fillRect(190, 22, 120, 16);
// Health bar fill (75% health)
var healthPct = 0.75;
var healthGrad = ctx.createLinearGradient(190, 0, 310, 0);
healthGrad.addColorStop(0, 'limegreen');
healthGrad.addColorStop(1, 'forestgreen');
ctx.fillStyle = healthGrad;
ctx.fillRect(190, 22, 120 * healthPct, 16);
// Border
ctx.strokeStyle = '#1a1a2a';
ctx.strokeRect(190, 22, 120, 16);
// Percentage text
ctx.fillStyle = 'silver';
ctx.font = 'bold 11px monospace';
ctx.fillText(Math.round(healthPct * 100) + '%', 250, 35);

// === Level (right aligned) ===
ctx.textAlign = 'right';
ctx.fillStyle = 'goldenrod';
ctx.font = 'bold 11px monospace';
ctx.fillText('LEVEL', 485, 16);
ctx.fillStyle = 'silver';
ctx.font = 'bold 20px monospace';
ctx.fillText('07', 485, 38);

ctx.textAlign = 'left';

// === Simulated game area ===
ctx.fillStyle = 'black';
ctx.fillRect(0, 45, 500, 215);

// Fake game objects
ctx.fillStyle = 'cyan';
ctx.beginPath();
ctx.moveTo(100, 160);
ctx.lineTo(115, 130);
ctx.lineTo(130, 160);
ctx.closePath();
ctx.fill();
ctx.fillStyle = 'gray';
ctx.font = '10px monospace';
ctx.fillText('player', 96, 175);

// Enemies
ctx.fillStyle = 'deeppink';
for (var e = 0; e < 4; e++) {
  ctx.fillRect(250 + e * 50, 120 + Math.sin(e) * 30, 15, 15);
}

// === Bottom bar: inventory ===
var botBar = ctx.createLinearGradient(0, 260, 0, 300);
botBar.addColorStop(0, 'rgba(10, 10, 15, 0.7)');
botBar.addColorStop(1, 'rgba(10, 10, 15, 0.95)');
ctx.fillStyle = botBar;
ctx.fillRect(0, 260, 500, 40);
ctx.strokeStyle = '#1a1a2a';
ctx.beginPath();
ctx.moveTo(0, 260);
ctx.lineTo(500, 260);
ctx.stroke();

// Inventory slots
var items = ['Sword', 'Shield', 'Potion', 'Key', '???'];
items.forEach(function(item, i) {
  var ix = 20 + i * 95;
  ctx.strokeStyle = i === 0 ? 'goldenrod' : '#1a1a2a';
  ctx.lineWidth = i === 0 ? 2 : 1;
  ctx.strokeRect(ix, 268, 80, 26);
  ctx.fillStyle = i === 0 ? 'goldenrod' : 'gray';
  ctx.font = '11px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(item, ix + 40, 285);
});
ctx.textAlign = 'left';
```

## Drawing Images on Canvas

`drawImage()` is one of the most powerful Canvas methods. It can draw images, videos, and even other canvases onto your canvas. It has three forms with 3, 5, or 9 arguments.

**The three forms of drawImage:**

- 3-arg: `drawImage(img, dx, dy)`. Draw at position, original size
- 5-arg: `drawImage(img, dx, dy, dw, dh)`. Draw at position AND scale to dw x dh
- 9-arg: `drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh)`. Crop a region from source, then draw scaled

9-arg breakdown:

```figure
draw-image-crop
Crop this area from the source image, then paste it on your canvas.
```

```js canvas title="drawImage: 3, 5, and 9 Argument Forms" size=500x380
// Create an offscreen canvas as our "source image"
// (In real code, you'd use an Image element)
var img = document.createElement('canvas');
img.width = 100;
img.height = 100;
var ictx = img.getContext('2d');

// Draw a smiley face on our source image
ictx.fillStyle = 'black';
ictx.fillRect(0, 0, 100, 100);
ictx.fillStyle = 'cyan';
ictx.beginPath();
ictx.arc(50, 50, 42, 0, Math.PI * 2);
ictx.fill();
// Eyes
ictx.fillStyle = 'black';
ictx.beginPath();
ictx.arc(35, 40, 7, 0, Math.PI * 2);
ictx.fill();
ictx.beginPath();
ictx.arc(65, 40, 7, 0, Math.PI * 2);
ictx.fill();
// Smile
ictx.beginPath();
ictx.arc(50, 52, 20, 0.3, Math.PI - 0.3);
ictx.strokeStyle = 'black';
ictx.lineWidth = 3;
ictx.stroke();

// === 3-arg: drawImage(img, dx, dy) ===
ctx.drawImage(img, 20, 20);
ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('3-arg: original size', 20, 135);
ctx.fillText('drawImage(img, 20, 20)', 20, 150);

// === 5-arg: drawImage(img, dx, dy, dw, dh) ===
ctx.drawImage(img, 170, 35, 60, 60);    // shrink
ctx.drawImage(img, 250, 15, 130, 105);  // stretch
ctx.fillText('5-arg: scaled', 170, 135);
ctx.fillText('60x60        130x105', 175, 150);

// === 9-arg: drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh) ===
// Crop just the left eye area and enlarge it
ctx.drawImage(img, 15, 20, 35, 35, 20, 180, 140, 140);

// Show the source region we cropped
ctx.strokeStyle = 'deeppink';
ctx.lineWidth = 2;
ctx.setLineDash([4, 3]);
ctx.strokeRect(20 + 15, 20 + 20, 35, 35); // outline on original
ctx.setLineDash([]);

ctx.fillStyle = 'gray';
ctx.fillText('9-arg: crop (15,20,35,35) from source', 20, 340);
ctx.fillText('then draw scaled at (20,180,140,140)', 20, 355);

// Arrow showing crop-to-dest relationship
ctx.strokeStyle = 'deeppink';
ctx.lineWidth = 1;
ctx.setLineDash([]);
ctx.beginPath();
ctx.moveTo(50, 75);
ctx.lineTo(50, 180);
ctx.stroke();
ctx.fillStyle = 'deeppink';
ctx.beginPath();
ctx.moveTo(50, 180);
ctx.lineTo(45, 170);
ctx.lineTo(55, 170);
ctx.closePath();
ctx.fill();

// Show the destination border
ctx.strokeStyle = 'limegreen';
ctx.lineWidth = 2;
ctx.strokeRect(20, 180, 140, 140);

ctx.fillStyle = 'deeppink';
ctx.font = '10px monospace';
ctx.fillText('source crop', 60, 65);
ctx.fillStyle = 'limegreen';
ctx.fillText('dest region', 170, 260);
```

## Loading Images the Right Way

In real projects, you load images from files or URLs. The critical thing to understand: **images load asynchronously**. If you try to draw an image before it's loaded, nothing appears. There is no error, just silence.

**The correct pattern:**

```js
var img = new Image();

// STEP 1: Set up onload BEFORE setting src
img.onload = function() {
  // STEP 3: Image is ready: NOW you can draw it
  ctx.drawImage(img, 0, 0);
};

img.onerror = function() {
  // Handle failures gracefully
  console.error('Image failed to load!');
};

// STEP 2: Setting src starts the download
img.src = 'path/to/image.png';

// WARNING: drawImage(img, 0, 0) here would draw NOTHING
// because the image hasn't loaded yet!
```

**CORS (Cross-Origin Resource Sharing):** If you load an image from a different domain, you may need to set `img.crossOrigin = "anonymous"` before setting `src`. Without this, `getImageData()` and `toDataURL()` will throw a security error (the canvas becomes "tainted").

```js canvas title="Image Loading Pattern with Error Handling" size=500x250
// Real Image loading — onload fires asynchronously.
// We use an SVG data URL so the demo works without a network.
// Try changing img.src below to a broken URL: onerror will fire.

var img = new Image();
var state = 'loading';   // 'loading' | 'loaded' | 'error'

img.onload = function() { state = 'loaded'; render(); };
img.onerror = function() { state = 'error'; render(); };

var steps = [
  { x: 30,  label: 'new Image()', detail: 'Create element', color: 'cyan' },
  { x: 130, label: '.onload = fn', detail: 'Set callback', color: 'limegreen' },
  { x: 250, label: '.src = url', detail: 'Start download', color: 'goldenrod' },
  { x: 380, label: 'onload fires', detail: 'NOW draw!', color: 'deeppink' },
];

function render() {
  ctx.clearRect(0, 0, w, h);

  // Title
  ctx.fillStyle = 'silver';
  ctx.font = 'bold 14px sans-serif';
  ctx.fillText('Image Loading Timeline:', 20, 25);

  // Timeline line + arrowhead
  ctx.strokeStyle = '#1a1a2a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(30, 80);
  ctx.lineTo(470, 80);
  ctx.stroke();
  ctx.fillStyle = '#1a1a2a';
  ctx.beginPath();
  ctx.moveTo(470, 80);
  ctx.lineTo(460, 75);
  ctx.lineTo(460, 85);
  ctx.closePath();
  ctx.fill();

  // Step dots + labels
  steps.forEach(function(s) {
    ctx.fillStyle = s.color;
    ctx.beginPath();
    ctx.arc(s.x + 30, 80, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = 'bold 11px monospace';
    ctx.fillText(s.label, s.x, 60);
    ctx.font = '10px sans-serif';
    ctx.fillStyle = 'gray';
    ctx.fillText(s.detail, s.x + 5, 100);
  });

  // 80x80 preview box — shows current state
  var bx = 30, by = 130, bs = 80;

  if (state === 'loading') {
    ctx.strokeStyle = 'goldenrod';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 4]);
    ctx.strokeRect(bx, by, bs, bs);
    ctx.setLineDash([]);
    ctx.fillStyle = 'goldenrod';
    ctx.font = '11px monospace';
    ctx.fillText('loading...', bx + 8, by + 45);

    ctx.fillStyle = 'gray';
    ctx.font = '11px monospace';
    ctx.fillText('State: waiting for onload', 130, 170);
  } else if (state === 'loaded') {
    ctx.drawImage(img, bx, by);
    ctx.fillStyle = 'limegreen';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('onload fired — drawImage works', 130, 170);
  } else {
    // error placeholder
    ctx.fillStyle = '#2a1010';
    ctx.fillRect(bx, by, bs, bs);
    ctx.strokeStyle = 'deeppink';
    ctx.lineWidth = 2;
    ctx.strokeRect(bx, by, bs, bs);
    ctx.beginPath();
    ctx.moveTo(bx, by); ctx.lineTo(bx + bs, by + bs);
    ctx.moveTo(bx + bs, by); ctx.lineTo(bx, by + bs);
    ctx.stroke();
    ctx.fillStyle = 'deeppink';
    ctx.font = 'bold 12px monospace';
    ctx.fillText('onerror fired — show placeholder', 130, 170);
  }

  ctx.fillStyle = 'gray';
  ctx.font = '11px monospace';
  ctx.fillText('Edit img.src to a broken URL —', 130, 200);
  ctx.fillText('onerror runs instead of onload.', 130, 218);
}

// Draw the loading state immediately
render();

var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80">' +
  '<rect width="80" height="80" fill="#1a1a2e"/>' +
  '<rect x="10" y="10" width="25" height="25" fill="cyan"/>' +
  '<rect x="45" y="10" width="25" height="25" fill="deeppink"/>' +
  '<rect x="10" y="45" width="25" height="25" fill="limegreen"/>' +
  '<rect x="45" y="45" width="25" height="25" fill="goldenrod"/>' +
  '</svg>';

// Setting src kicks off the load. onload fires on the next tick,
// so the 'loading...' state above is briefly visible before render() reruns.
img.src = 'data:image/svg+xml;base64,' + btoa(svg);
```

## Sprite Sheets: How Games Use Images

A **sprite sheet** is a single image file containing many smaller images (sprites) arranged in a grid. Games use them because loading one big file is faster than loading hundreds of small files. The 9-argument `drawImage` is how you slice out individual sprites.

**How sprite sheets work:**

Sprite Sheet (one PNG file):

```figure
sprite-sheet
Each cell is 32x32 pixels.
```

To get "R2" (running frame 2):

- `row = 1`, `col = 1`
- `sx = col * 32 = 32`
- `sy = row * 32 = 32`

```js
drawImage(sheet, 32, 32, 32, 32, dx, dy, 32, 32)
```

```js canvas title="Sprite Sheet: Grid Extraction and Animation" size=500x400
// Create a fake sprite sheet with character frames
var spriteSize = 40;
var cols = 4;
var rows = 3;
var sheet = document.createElement('canvas');
sheet.width = cols * spriteSize;
sheet.height = rows * spriteSize;
var sctx = sheet.getContext('2d');

// Draw 12 sprite frames (simple stick figure poses)
for (var row = 0; row < rows; row++) {
  for (var col = 0; col < cols; col++) {
    var sx = col * spriteSize;
    var sy = row * spriteSize;

    // Background
    sctx.fillStyle = (row + col) % 2 === 0 ? '#1a1a2e' : 'black';
    sctx.fillRect(sx, sy, spriteSize, spriteSize);

    // Simple character: body
    sctx.fillStyle = ['cyan', 'deeppink', 'limegreen'][row];
    // Head
    sctx.beginPath();
    sctx.arc(sx + 20, sy + 12, 6, 0, Math.PI * 2);
    sctx.fill();
    // Body
    sctx.strokeStyle = ['cyan', 'deeppink', 'limegreen'][row];
    sctx.lineWidth = 2;
    sctx.beginPath();
    sctx.moveTo(sx + 20, sy + 18);
    sctx.lineTo(sx + 20, sy + 30);
    sctx.stroke();
    // Legs: different poses based on column
    var legAngle = col * 0.4 - 0.6;
    sctx.beginPath();
    sctx.moveTo(sx + 20, sy + 30);
    sctx.lineTo(sx + 20 - 6 * Math.sin(legAngle), sy + 38);
    sctx.moveTo(sx + 20, sy + 30);
    sctx.lineTo(sx + 20 + 6 * Math.sin(legAngle), sy + 38);
    sctx.stroke();
    // Arms
    sctx.beginPath();
    sctx.moveTo(sx + 20, sy + 22);
    sctx.lineTo(sx + 12 + col * 3, sy + 26 - col);
    sctx.moveTo(sx + 20, sy + 22);
    sctx.lineTo(sx + 28 - col * 3, sy + 26 - col);
    sctx.stroke();
  }
}

// === Draw the full sprite sheet ===
ctx.fillStyle = 'silver';
ctx.font = 'bold 13px sans-serif';
ctx.fillText('Full Sprite Sheet:', 20, 18);
ctx.drawImage(sheet, 20, 28);

// Grid lines and labels
ctx.strokeStyle = '#1a1a2a';
ctx.lineWidth = 0.5;
for (var gr = 0; gr <= rows; gr++) {
  ctx.beginPath();
  ctx.moveTo(20, 28 + gr * spriteSize);
  ctx.lineTo(20 + cols * spriteSize, 28 + gr * spriteSize);
  ctx.stroke();
}
for (var gc = 0; gc <= cols; gc++) {
  ctx.beginPath();
  ctx.moveTo(20 + gc * spriteSize, 28);
  ctx.lineTo(20 + gc * spriteSize, 28 + rows * spriteSize);
  ctx.stroke();
}

// Row labels
ctx.fillStyle = 'gray';
ctx.font = '10px monospace';
ctx.fillText('walk', 185, 55);
ctx.fillText('run', 185, 95);
ctx.fillText('misc', 185, 135);

// === Extracted single sprite (enlarged) ===
ctx.fillStyle = 'silver';
ctx.font = 'bold 13px sans-serif';
ctx.fillText('Extracted Sprite (row=1, col=2, scaled 3x):', 20, 185);

// Use 9-arg drawImage to extract one frame
var extractRow = 1;
var extractCol = 2;
ctx.drawImage(
  sheet,
  extractCol * spriteSize, extractRow * spriteSize,  // source x, y
  spriteSize, spriteSize,                             // source w, h
  20, 195,                                            // dest x, y
  spriteSize * 3, spriteSize * 3                      // dest w, h (3x bigger)
);
ctx.strokeStyle = 'deeppink';
ctx.lineWidth = 2;
ctx.strokeRect(20, 195, spriteSize * 3, spriteSize * 3);

// Highlight source on the sheet
ctx.strokeStyle = 'deeppink';
ctx.strokeRect(20 + extractCol * spriteSize, 28 + extractRow * spriteSize, spriteSize, spriteSize);

// === Animated sprite cycling ===
ctx.fillStyle = 'silver';
ctx.font = 'bold 13px sans-serif';
ctx.fillText('Animated (cycling cols):', 200, 210);

var frame = 0;
function animate() {
  // Clear animation area
  ctx.fillStyle = 'black';
  ctx.fillRect(200, 220, 280, 150);

  // Current frame for each row
  var currentCol = Math.floor(frame / 10) % cols;

  for (var aRow = 0; aRow < rows; aRow++) {
    ctx.drawImage(
      sheet,
      currentCol * spriteSize, aRow * spriteSize,
      spriteSize, spriteSize,
      220 + aRow * 80, 240,
      spriteSize * 2, spriteSize * 2
    );
    ctx.fillStyle = 'gray';
    ctx.font = '10px monospace';
    ctx.fillText('frame ' + currentCol, 222 + aRow * 80, 340);
  }

  frame++;
  __raf = requestAnimationFrame(animate);
}
animate();
```

## Pixel Manipulation: Reading and Writing Pixels

Canvas lets you access individual pixels through `ImageData` objects. Each pixel is stored as four consecutive numbers (Red, Green, Blue, Alpha), each ranging from 0 to 255.

**How pixel data is stored:**

ImageData.data is a flat Uint8ClampedArray:

```figure
pixel-array
Every pixel takes four numbers in a row: R, G, B, A.
```

For a 3x2 image (3 wide, 2 tall):

```figure
pixel-grid
The pixels are numbered row by row.
```

To find pixel at (x, y):

```js
index = (y * width + x) * 4
```

| Value | Channel | Range |
| --- | --- | --- |
| `data[index]` | Red | 0-255 |
| `data[index + 1]` | Green | 0-255 |
| `data[index + 2]` | Blue | 0-255 |
| `data[index + 3]` | Alpha | 0-255 (255 = opaque, 0 = transparent) |

**createImageData(w, h)** creates blank (all zero/transparent) pixel data.

**getImageData(x, y, w, h)** reads pixel data from the canvas.

**putImageData(data, x, y)** writes pixel data back to the canvas.

```js canvas title="Creating Pixel Art from Scratch" size=500x320
// === Create a gradient image pixel by pixel ===
var w = 200;
var h = 200;
var imageData = ctx.createImageData(w, h);
var data = imageData.data;

for (var y = 0; y < h; y++) {
  for (var x = 0; x < w; x++) {
    var i = (y * w + x) * 4; // pixel index formula!
    data[i]     = x;         // Red increases left to right
    data[i + 1] = y;         // Green increases top to bottom
    data[i + 2] = 128;       // Blue stays constant
    data[i + 3] = 255;       // Alpha = fully opaque
  }
}
ctx.putImageData(imageData, 20, 15);

// === Noise pattern ===
var noise = ctx.createImageData(200, 200);
var nd = noise.data;
for (var j = 0; j < nd.length; j += 4) {
  var v = Math.random() * 255;
  nd[j]     = v * 0.3;  // tinted blue noise
  nd[j + 1] = v * 0.6;
  nd[j + 2] = v;
  nd[j + 3] = 255;
}
ctx.putImageData(noise, 270, 15);

// Labels
ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('R=x, G=y, B=128', 50, 232);
ctx.fillText('random tinted noise', 310, 232);

// Formula reminder
ctx.fillStyle = 'goldenrod';
ctx.font = '12px monospace';
ctx.fillText('index = (y * width + x) * 4', 20, 265);
ctx.fillStyle = 'gray';
ctx.fillText('data[index+0]=R  [+1]=G  [+2]=B  [+3]=A', 20, 285);
```

## Practical Pixel Filters

By reading pixels with `getImageData`, modifying them, and writing them back with `putImageData`, you can implement image filters like grayscale, inversion, and brightness adjustment.

```js canvas title="Image Filters: Grayscale, Invert, Brightness" size=500x400
// Create a colorful source image to filter
var srcSize = 100;
var srcCanvas = document.createElement('canvas');
srcCanvas.width = srcSize;
srcCanvas.height = srcSize;
var sc = srcCanvas.getContext('2d');

// Paint a colorful scene
var grad = sc.createLinearGradient(0, 0, srcSize, srcSize);
grad.addColorStop(0, 'cyan');
grad.addColorStop(0.3, 'limegreen');
grad.addColorStop(0.6, 'deeppink');
grad.addColorStop(1, 'goldenrod');
sc.fillStyle = grad;
sc.fillRect(0, 0, srcSize, srcSize);
sc.fillStyle = 'white';
sc.beginPath();
sc.arc(50, 50, 25, 0, Math.PI * 2);
sc.fill();
sc.fillStyle = 'black';
sc.beginPath();
sc.arc(40, 45, 5, 0, Math.PI * 2);
sc.fill();
sc.beginPath();
sc.arc(60, 45, 5, 0, Math.PI * 2);
sc.fill();

// Draw original
ctx.fillStyle = 'silver';
ctx.font = 'bold 12px sans-serif';
ctx.fillText('Original:', 20, 18);
ctx.drawImage(srcCanvas, 20, 25, srcSize, srcSize);

// === GRAYSCALE FILTER ===
var srcCtx = srcCanvas.getContext('2d');
var grayData = srcCtx.getImageData(0, 0, srcSize, srcSize);
var gd = grayData.data;
for (var gi = 0; gi < gd.length; gi += 4) {
  // Luminance formula: human eyes are most sensitive to green
  var gray = gd[gi] * 0.299 + gd[gi+1] * 0.587 + gd[gi+2] * 0.114;
  gd[gi] = gray;
  gd[gi+1] = gray;
  gd[gi+2] = gray;
}
ctx.fillText('Grayscale:', 145, 18);
ctx.putImageData(grayData, 145, 25);

// === INVERT FILTER ===
var invData = srcCtx.getImageData(0, 0, srcSize, srcSize);
var id2 = invData.data;
for (var ii = 0; ii < id2.length; ii += 4) {
  id2[ii]     = 255 - id2[ii];     // invert R
  id2[ii + 1] = 255 - id2[ii + 1]; // invert G
  id2[ii + 2] = 255 - id2[ii + 2]; // invert B
  // Alpha stays the same
}
ctx.fillText('Invert:', 270, 18);
ctx.putImageData(invData, 270, 25);

// === BRIGHTNESS FILTER ===
var brightData = srcCtx.getImageData(0, 0, srcSize, srcSize);
var bd = brightData.data;
var brightness = 60; // add this much to each channel
for (var bi = 0; bi < bd.length; bi += 4) {
  bd[bi]     = Math.min(255, bd[bi] + brightness);
  bd[bi + 1] = Math.min(255, bd[bi + 1] + brightness);
  bd[bi + 2] = Math.min(255, bd[bi + 2] + brightness);
}
ctx.fillText('Brighter:', 395, 18);
ctx.putImageData(brightData, 395, 25);

// === SEPIA FILTER ===
var sepData = srcCtx.getImageData(0, 0, srcSize, srcSize);
var sd = sepData.data;
for (var si = 0; si < sd.length; si += 4) {
  var sr = sd[si], sg = sd[si+1], sb = sd[si+2];
  sd[si]     = Math.min(255, sr * 0.393 + sg * 0.769 + sb * 0.189);
  sd[si + 1] = Math.min(255, sr * 0.349 + sg * 0.686 + sb * 0.168);
  sd[si + 2] = Math.min(255, sr * 0.272 + sg * 0.534 + sb * 0.131);
}
ctx.fillText('Sepia:', 20, 155);
ctx.putImageData(sepData, 20, 162);

// === PIXELATE FILTER ===
var pixSize = 8; // pixel block size
var pixData = srcCtx.getImageData(0, 0, srcSize, srcSize);
var pd = pixData.data;
for (var py = 0; py < srcSize; py += pixSize) {
  for (var px = 0; px < srcSize; px += pixSize) {
    // Sample the color at the block's top-left corner
    var pi = (py * srcSize + px) * 4;
    var pr = pd[pi], pg = pd[pi+1], pb = pd[pi+2];
    // Fill the entire block with that color
    for (var by = py; by < py + pixSize && by < srcSize; by++) {
      for (var bx = px; bx < px + pixSize && bx < srcSize; bx++) {
        var bi2 = (by * srcSize + bx) * 4;
        pd[bi2] = pr;
        pd[bi2+1] = pg;
        pd[bi2+2] = pb;
      }
    }
  }
}
ctx.fillText('Pixelate:', 145, 155);
ctx.putImageData(pixData, 145, 162);

// Code explanations
ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('Grayscale: gray = R*0.299+G*0.587+B*0.114', 20, 290);
ctx.fillText('Invert:    newR = 255 - oldR', 20, 308);
ctx.fillText('Bright:    newR = min(255, oldR + amount)', 20, 326);
ctx.fillText('Sepia:     weighted RGB matrix transform', 20, 344);
ctx.fillText('Pixelate:  sample one pixel per block', 20, 362);

ctx.fillStyle = 'goldenrod';
ctx.font = '11px sans-serif';
ctx.fillText('All filters use getImageData -> modify -> putImageData', 20, 390);
```

## Image Smoothing for Pixel Art

When you scale up a small image, the browser applies **smoothing** (anti-aliasing) by default. This makes photos look great but ruins pixel art, turning crisp pixels into blurry blobs. Toggle it off with `imageSmoothingEnabled = false`.

```js canvas title="imageSmoothingEnabled: Pixel Art Scaling" size=500x300
// Create a tiny 8x8 pixel art heart
var tinyCanvas = document.createElement('canvas');
tinyCanvas.width = 8;
tinyCanvas.height = 8;
var tc = tinyCanvas.getContext('2d');

// Heart pattern (8x8 grid)
var heart = [
  '..rr.rr.',
  '.rrrrrr.',
  '.rrrrrr.',
  '.rrrrrr.',
  '..rrrr..',
  '...rr...',
  '....r...',
  '........',
];

heart.forEach(function(row, y) {
  for (var x = 0; x < row.length; x++) {
    if (row[x] === 'r') {
      tc.fillStyle = 'deeppink';
      tc.fillRect(x, y, 1, 1);
    }
  }
});

// === With smoothing (blurry: bad for pixel art) ===
ctx.fillStyle = 'silver';
ctx.font = 'bold 13px sans-serif';
ctx.fillText('imageSmoothingEnabled = true (default)', 20, 20);
ctx.fillText('Blurry! Bad for pixel art.', 20, 38);

ctx.imageSmoothingEnabled = true;
ctx.drawImage(tinyCanvas, 20, 50, 160, 160);
ctx.strokeStyle = 'deeppink';
ctx.lineWidth = 1;
ctx.strokeRect(20, 50, 160, 160);

// === Without smoothing (crisp: perfect for pixel art) ===
ctx.fillStyle = 'silver';
ctx.font = 'bold 13px sans-serif';
ctx.fillText('imageSmoothingEnabled = false', 260, 20);
ctx.fillText('Crisp! Perfect for pixel art.', 260, 38);

ctx.imageSmoothingEnabled = false;
ctx.drawImage(tinyCanvas, 260, 50, 160, 160);
ctx.strokeStyle = 'limegreen';
ctx.lineWidth = 1;
ctx.strokeRect(260, 50, 160, 160);

// Reset
ctx.imageSmoothingEnabled = true;

// Show original size
ctx.fillStyle = 'gray';
ctx.font = '11px monospace';
ctx.fillText('Original (8x8 pixels):', 20, 240);
ctx.imageSmoothingEnabled = false;
ctx.drawImage(tinyCanvas, 175, 225, 32, 32);
ctx.imageSmoothingEnabled = true;
ctx.fillText('Scaled to 160x160 (20x zoom)', 20, 275);
```

## Saving Your Canvas as an Image

`canvas.toDataURL()` converts the entire canvas into a data URL, a long string that represents the image. You can use this to create a download link, display the result in an `<img>` tag, or send it to a server.

**toDataURL(type, quality)**

```js
canvas.toDataURL()                   // PNG (default)
canvas.toDataURL('image/png')        // PNG explicitly
canvas.toDataURL('image/jpeg', 0.8)  // JPEG at 80% quality
canvas.toDataURL('image/webp', 0.9)  // WebP at 90% quality
```

Returns a string like `"data:image/png;base64,iVBORw0KGgo..."` (very long base64-encoded image data).

To create a download:

```js
var link = document.createElement('a');
link.download = 'my-canvas.png';
link.href = canvas.toDataURL();
link.click();  // triggers download!
```

**Warning:** If you've drawn a cross-origin image (from another domain) without CORS headers, `toDataURL()` will throw a security error. The canvas is "tainted" and you can no longer export it.

```js canvas title="toDataURL: Export and Preview" size=500x300
// Draw something worth saving
var bg = ctx.createLinearGradient(0, 0, 500, 300);
bg.addColorStop(0, '#0a0a2e');
bg.addColorStop(1, '#1a0a3e');
ctx.fillStyle = bg;
ctx.fillRect(0, 0, 500, 300);

// Stars
for (var i = 0; i < 40; i++) {
  ctx.fillStyle = 'rgba(255,255,255,' + (Math.random() * 0.8 + 0.2) + ')';
  ctx.fillRect(Math.random() * 500, Math.random() * 200, 1.5, 1.5);
}

// Moon
ctx.fillStyle = '#ffffdd';
ctx.beginPath();
ctx.arc(380, 60, 30, 0, Math.PI * 2);
ctx.fill();

// Mountain
ctx.fillStyle = '#1a1a30';
ctx.beginPath();
ctx.moveTo(0, 250);
ctx.lineTo(150, 120);
ctx.lineTo(250, 200);
ctx.lineTo(350, 100);
ctx.lineTo(500, 250);
ctx.lineTo(500, 300);
ctx.lineTo(0, 300);
ctx.closePath();
ctx.fill();

// Text overlay
ctx.fillStyle = 'silver';
ctx.font = 'bold 24px sans-serif';
ctx.textAlign = 'center';
ctx.fillText('My Canvas Art', 250, 270);
ctx.textAlign = 'left';

// Show the toDataURL info
ctx.fillStyle = 'rgba(0,0,0,0.6)';
ctx.fillRect(10, 10, 240, 55);
ctx.fillStyle = 'gray';
ctx.font = '11px monospace';

// Get just the first bit of the data URL to show
var dataUrl = canvas.toDataURL('image/png');
var preview = dataUrl.substring(0, 40) + '...';
ctx.fillText('toDataURL() returns:', 18, 28);
ctx.fillStyle = 'cyan';
ctx.fillText(preview, 18, 45);
ctx.fillStyle = 'gray';
ctx.fillText('(' + dataUrl.length + ' chars total)', 18, 58);
```

## Putting It All Together: Mini Image Editor

Let's combine text rendering, image creation, pixel manipulation, and filtering into an interactive mini image editor. Click the buttons below the canvas to apply different filters to the generated image. The `addListener` helper used below is provided by the demo framework to attach event listeners that are automatically cleaned up when the demo is removed.

```js canvas title="Interactive Mini Image Editor" size=500x400
// Create a generated "photo" to edit
var photoW = 460;
var photoH = 300;

function drawOriginal() {
  // Sky
  var sky = ctx.createLinearGradient(20, 20, 20, 200);
  sky.addColorStop(0, 'dodgerblue');
  sky.addColorStop(1, 'lightskyblue');
  ctx.fillStyle = sky;
  ctx.fillRect(20, 20, photoW, 200);

  // Sun
  ctx.fillStyle = 'gold';
  ctx.beginPath();
  ctx.arc(400, 70, 30, 0, Math.PI * 2);
  ctx.fill();

  // Clouds
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  [{ x: 100, y: 60 }, { x: 250, y: 85 }, { x: 380, y: 120 }].forEach(function(cloud) {
    ctx.beginPath();
    ctx.arc(cloud.x, cloud.y, 20, 0, Math.PI * 2);
    ctx.arc(cloud.x + 25, cloud.y - 5, 22, 0, Math.PI * 2);
    ctx.arc(cloud.x + 50, cloud.y, 18, 0, Math.PI * 2);
    ctx.fill();
  });

  // Hills
  ctx.fillStyle = 'seagreen';
  ctx.beginPath();
  ctx.moveTo(20, 220);
  ctx.quadraticCurveTo(130, 150, 250, 200);
  ctx.quadraticCurveTo(370, 160, 480, 210);
  ctx.lineTo(480, 320);
  ctx.lineTo(20, 320);
  ctx.closePath();
  ctx.fill();

  // Grass
  ctx.fillStyle = 'mediumseagreen';
  ctx.fillRect(20, 260, photoW, 60);

  // Flowers
  var flowerColors = ['tomato', 'orange', 'mediumpurple', 'deeppink', 'orangered'];
  for (var fi = 0; fi < 15; fi++) {
    var fx = 30 + Math.random() * 440;
    var fy = 265 + Math.random() * 45;
    ctx.fillStyle = 'seagreen';
    ctx.fillRect(fx, fy, 2, 10);
    ctx.fillStyle = flowerColors[fi % flowerColors.length];
    ctx.beginPath();
    ctx.arc(fx + 1, fy, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Border
  ctx.strokeStyle = '#1a1a2a';
  ctx.lineWidth = 2;
  ctx.strokeRect(20, 20, photoW, photoH);
}

drawOriginal();

// Current filter state
var currentFilter = 'original';

function applyFilter(filterName) {
  // Redraw original first
  ctx.clearRect(0, 0, 500, 400);
  drawOriginal();
  currentFilter = filterName;

  if (filterName === 'original') {
    // Nothing more to do
  } else {
    var imgData = ctx.getImageData(20, 20, photoW, photoH);
    var d = imgData.data;

    for (var p = 0; p < d.length; p += 4) {
      var r = d[p], g = d[p+1], b = d[p+2];

      if (filterName === 'grayscale') {
        var gray = r * 0.299 + g * 0.587 + b * 0.114;
        d[p] = gray; d[p+1] = gray; d[p+2] = gray;
      } else if (filterName === 'invert') {
        d[p] = 255 - r; d[p+1] = 255 - g; d[p+2] = 255 - b;
      } else if (filterName === 'sepia') {
        d[p]   = Math.min(255, r*0.393 + g*0.769 + b*0.189);
        d[p+1] = Math.min(255, r*0.349 + g*0.686 + b*0.168);
        d[p+2] = Math.min(255, r*0.272 + g*0.534 + b*0.131);
      } else if (filterName === 'contrast') {
        var factor = 1.5;
        d[p]   = Math.min(255, Math.max(0, factor * (r - 128) + 128));
        d[p+1] = Math.min(255, Math.max(0, factor * (g - 128) + 128));
        d[p+2] = Math.min(255, Math.max(0, factor * (b - 128) + 128));
      }
    }

    ctx.putImageData(imgData, 20, 20);
  }

  // Draw filter label
  ctx.fillStyle = 'rgba(0,0,0,0.7)';
  ctx.fillRect(20, 20, 120, 25);
  ctx.fillStyle = 'silver';
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText(currentFilter, 30, 38);

  // Draw filter buttons
  drawButtons();
}

// Filter buttons
var filters = ['original', 'grayscale', 'invert', 'sepia', 'contrast'];

function drawButtons() {
  ctx.fillStyle = 'black';
  ctx.fillRect(0, 335, 500, 65);

  ctx.fillStyle = 'gray';
  ctx.font = '11px sans-serif';
  ctx.fillText('Click a filter:', 20, 350);

  filters.forEach(function(f, i) {
    var bx = 20 + i * 95;
    var by = 358;
    var bw = 85;
    var bh = 28;

    ctx.fillStyle = f === currentFilter ? 'cyan' : '#1a1a2a';
    ctx.fillRect(bx, by, bw, bh);
    ctx.strokeStyle = f === currentFilter ? 'cyan' : '#1a1a2a';
    ctx.strokeRect(bx, by, bw, bh);
    ctx.fillStyle = f === currentFilter ? 'black' : 'silver';
    ctx.font = '11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(f, bx + bw/2, by + 18);
  });
  ctx.textAlign = 'left';
}

drawButtons();

// Handle clicks on filter buttons
addListener(canvas, 'click', function(e) {
  var rect = canvas.getBoundingClientRect();
  var scaleX = canvas.width / rect.width;
  var scaleY = canvas.height / rect.height;
  var mx = (e.clientX - rect.left) * scaleX / (window.devicePixelRatio || 1);
  var my = (e.clientY - rect.top) * scaleY / (window.devicePixelRatio || 1);

  // Check each button
  filters.forEach(function(f, i) {
    var bx = 20 + i * 95;
    var by = 358;
    if (mx >= bx && mx <= bx + 85 && my >= by && my <= by + 28) {
      applyFilter(f);
    }
  });
});
```

> **Lesson 4 Recap: What you learned.**
>
> **Text:** `fillText`/`strokeText` for rendering. `ctx.font` uses CSS syntax. `textAlign` and `textBaseline` for positioning. `measureText()` for width. `maxWidth` parameter for auto-shrinking.
>
> **Text challenges:** Canvas has no built-in word wrap (implement manually with measureText). Newlines are ignored (split and draw line by line). Fonts must be pre-loaded.
>
> **Images:** `drawImage` with 3, 5, or 9 arguments. Always use `img.onload` callback. Set `crossOrigin` for external images. Sprite sheets use the 9-arg form to extract frames.
>
> **Pixels:** `getImageData`/`putImageData`/`createImageData` for pixel-level access. Each pixel = 4 bytes (RGBA). Index formula: `(y * width + x) * 4`.
>
> **Filters:** Grayscale (luminance weighted), invert (255 - value), brightness (add), sepia (matrix), pixelate (block sampling).
>
> **Pixel art:** `imageSmoothingEnabled = false` for crisp scaling.
>
> **Export:** `canvas.toDataURL()` converts canvas to a downloadable image string.

## Figures

```html figure=baseline
<svg viewBox="0 0 360 128" role="img" aria-label="A horizontal baseline at y and a vertical line at x. The word Hello starts where they cross and sits on the baseline. Ascenders go up, descenders go down">
  <path class="fig-line" d="M16 70 H344"/>
  <path class="fig-line" d="M150 26 V106" stroke-dasharray="4 3"/>
  <text class="fig-text" x="150" y="18" text-anchor="middle">x</text>
  <text class="fig-text" x="16" y="62" text-anchor="start">y (baseline)</text>
  <circle class="fig-box fig-focus" cx="150" cy="70" r="4"/>
  <text class="fig-text" x="158" y="66" text-anchor="start">H e l l o</text>
  <text class="fig-note" x="162" y="94" text-anchor="start">Ascenders go up (h, l)</text>
  <text class="fig-note" x="162" y="110" text-anchor="start">Descenders go down (g, p, y)</text>
</svg>
```

```html figure=text-align
<svg viewBox="0 0 360 124" role="img" aria-label="The word Hello drawn three times against a vertical line at x: with left it starts at x, with center it is centered on x, with right it ends at x">
  <text class="fig-text" x="60" y="16" text-anchor="middle">&quot;left&quot;</text>
  <text class="fig-note" x="60" y="34" text-anchor="middle">x</text>
  <path class="fig-line fig-focus" d="M60 40 V80" stroke-dasharray="4 3"/>
  <text class="fig-text" x="60" y="64" text-anchor="start">Hello</text>
  <text class="fig-note" x="60" y="98" text-anchor="middle">Text starts</text>
  <text class="fig-note" x="60" y="113" text-anchor="middle">at x</text>
  <text class="fig-text" x="180" y="16" text-anchor="middle">&quot;center&quot;</text>
  <text class="fig-note" x="180" y="34" text-anchor="middle">x</text>
  <path class="fig-line fig-focus" d="M180 40 V80" stroke-dasharray="4 3"/>
  <text class="fig-text" x="180" y="64" text-anchor="middle">Hello</text>
  <text class="fig-note" x="180" y="98" text-anchor="middle">Text is centered</text>
  <text class="fig-note" x="180" y="113" text-anchor="middle">on x</text>
  <text class="fig-text" x="300" y="16" text-anchor="middle">&quot;right&quot;</text>
  <text class="fig-note" x="300" y="34" text-anchor="middle">x</text>
  <path class="fig-line fig-focus" d="M300 40 V80" stroke-dasharray="4 3"/>
  <text class="fig-text" x="300" y="64" text-anchor="end">Hello</text>
  <text class="fig-note" x="300" y="98" text-anchor="middle">Text ends</text>
  <text class="fig-note" x="300" y="113" text-anchor="middle">at x</text>
</svg>
```

```html figure=draw-image-crop
<svg viewBox="0 0 360 168" role="img" aria-label="A region of size sw by sh at sx, sy in the source image is cropped and pasted at dx, dy on your canvas at size dw by dh">
  <defs>
    <marker id="draw-image-crop-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-text" x="82" y="18" text-anchor="middle">SOURCE IMAGE</text>
  <text class="fig-text" x="278" y="18" text-anchor="middle">YOUR CANVAS</text>
  <rect class="fig-box" x="12" y="28" width="140" height="112" rx="4"/>
  <rect class="fig-box" x="208" y="28" width="140" height="112" rx="4"/>
  <path class="fig-line" d="M158 84 H202" marker-end="url(#draw-image-crop-arrow)"/>
  <rect class="fig-box fig-focus" x="44" y="70" width="62" height="44"/>
  <circle class="fig-arrowhead" cx="44" cy="70" r="3"/>
  <text class="fig-text" x="44" y="61" text-anchor="start">(sx,sy)</text>
  <text class="fig-text" x="75" y="96" text-anchor="middle">sw x sh</text>
  <rect class="fig-box fig-focus" x="232" y="60" width="92" height="66"/>
  <circle class="fig-arrowhead" cx="232" cy="60" r="3"/>
  <text class="fig-text" x="232" y="51" text-anchor="start">(dx,dy)</text>
  <text class="fig-text" x="278" y="97" text-anchor="middle">dw x dh</text>
  <text class="fig-note" x="82" y="158" text-anchor="middle">Crop this area</text>
  <text class="fig-note" x="278" y="158" text-anchor="middle">Paste it here</text>
</svg>
```

```html figure=sprite-sheet
<svg viewBox="0 0 360 110" role="img" aria-label="A sprite sheet as a grid of four columns and three rows. Row 0 holds the walking frames W1 to W4, row 1 the running frames R1 to R4, row 2 jump, idle and hurt. The cell R2 is outlined">
  <rect class="fig-box" x="8" y="10" width="42" height="30"/>
  <text class="fig-text" x="29" y="29" text-anchor="middle">W1</text>
  <rect class="fig-box" x="50" y="10" width="42" height="30"/>
  <text class="fig-text" x="71" y="29" text-anchor="middle">W2</text>
  <rect class="fig-box" x="92" y="10" width="42" height="30"/>
  <text class="fig-text" x="113" y="29" text-anchor="middle">W3</text>
  <rect class="fig-box" x="134" y="10" width="42" height="30"/>
  <text class="fig-text" x="155" y="29" text-anchor="middle">W4</text>
  <text class="fig-note" x="186" y="29" text-anchor="start">Row 0: Walking animation</text>
  <rect class="fig-box" x="8" y="40" width="42" height="30"/>
  <text class="fig-text" x="29" y="59" text-anchor="middle">R1</text>
  <rect class="fig-box" x="92" y="40" width="42" height="30"/>
  <text class="fig-text" x="113" y="59" text-anchor="middle">R3</text>
  <rect class="fig-box" x="134" y="40" width="42" height="30"/>
  <text class="fig-text" x="155" y="59" text-anchor="middle">R4</text>
  <text class="fig-note" x="186" y="59" text-anchor="start">Row 1: Running animation</text>
  <rect class="fig-box" x="8" y="70" width="42" height="30"/>
  <text class="fig-text" x="29" y="89" text-anchor="middle">J1</text>
  <rect class="fig-box" x="50" y="70" width="42" height="30"/>
  <text class="fig-text" x="71" y="89" text-anchor="middle">J2</text>
  <rect class="fig-box" x="92" y="70" width="42" height="30"/>
  <text class="fig-text" x="113" y="89" text-anchor="middle">idle</text>
  <rect class="fig-box" x="134" y="70" width="42" height="30"/>
  <text class="fig-text" x="155" y="89" text-anchor="middle">hurt</text>
  <text class="fig-note" x="186" y="89" text-anchor="start">Row 2: Jump, idle, hurt</text>
  <rect class="fig-box fig-focus" x="50" y="40" width="42" height="30" stroke-width="2"/>
  <text class="fig-text" x="71" y="59" text-anchor="middle">R2</text>
</svg>
```

```html figure=pixel-array
<svg viewBox="0 0 360 80" role="img" aria-label="A flat row of numbers: R, G, B, A for pixel 0, then R, G, B, A for pixel 1, then R, G, B, A for pixel 2, and so on">
  <rect class="fig-box" x="14" y="12" width="24" height="28"/>
  <text class="fig-text" x="26" y="30" text-anchor="middle">R</text>
  <rect class="fig-box" x="38" y="12" width="24" height="28"/>
  <text class="fig-text" x="50" y="30" text-anchor="middle">G</text>
  <rect class="fig-box" x="62" y="12" width="24" height="28"/>
  <text class="fig-text" x="74" y="30" text-anchor="middle">B</text>
  <rect class="fig-box" x="86" y="12" width="24" height="28"/>
  <text class="fig-text" x="98" y="30" text-anchor="middle">A</text>
  <path class="fig-line" d="M14 46 v6 h96 v-6"/>
  <text class="fig-note" x="62" y="68" text-anchor="middle">pixel 0</text>
  <rect class="fig-box" x="120" y="12" width="24" height="28"/>
  <text class="fig-text" x="132" y="30" text-anchor="middle">R</text>
  <rect class="fig-box" x="144" y="12" width="24" height="28"/>
  <text class="fig-text" x="156" y="30" text-anchor="middle">G</text>
  <rect class="fig-box" x="168" y="12" width="24" height="28"/>
  <text class="fig-text" x="180" y="30" text-anchor="middle">B</text>
  <rect class="fig-box" x="192" y="12" width="24" height="28"/>
  <text class="fig-text" x="204" y="30" text-anchor="middle">A</text>
  <path class="fig-line" d="M120 46 v6 h96 v-6"/>
  <text class="fig-note" x="168" y="68" text-anchor="middle">pixel 1</text>
  <rect class="fig-box" x="226" y="12" width="24" height="28"/>
  <text class="fig-text" x="238" y="30" text-anchor="middle">R</text>
  <rect class="fig-box" x="250" y="12" width="24" height="28"/>
  <text class="fig-text" x="262" y="30" text-anchor="middle">G</text>
  <rect class="fig-box" x="274" y="12" width="24" height="28"/>
  <text class="fig-text" x="286" y="30" text-anchor="middle">B</text>
  <rect class="fig-box" x="298" y="12" width="24" height="28"/>
  <text class="fig-text" x="310" y="30" text-anchor="middle">A</text>
  <path class="fig-line" d="M226 46 v6 h96 v-6"/>
  <text class="fig-note" x="274" y="68" text-anchor="middle">pixel 2</text>
  <text class="fig-text" x="328" y="30" text-anchor="start">...</text>
</svg>
```

```html figure=pixel-grid
<svg viewBox="0 0 360 88" role="img" aria-label="A grid three pixels wide and two tall. Row 0 holds pix0, pix1, pix2 and row 1 holds pix3, pix4, pix5">
  <text class="fig-note" x="70" y="31" text-anchor="end">Row 0:</text>
  <rect class="fig-box" x="80" y="10" width="80" height="34"/>
  <text class="fig-text" x="120" y="31" text-anchor="middle">pix0</text>
  <rect class="fig-box" x="160" y="10" width="80" height="34"/>
  <text class="fig-text" x="200" y="31" text-anchor="middle">pix1</text>
  <rect class="fig-box" x="240" y="10" width="80" height="34"/>
  <text class="fig-text" x="280" y="31" text-anchor="middle">pix2</text>
  <text class="fig-note" x="70" y="65" text-anchor="end">Row 1:</text>
  <rect class="fig-box" x="80" y="44" width="80" height="34"/>
  <text class="fig-text" x="120" y="65" text-anchor="middle">pix3</text>
  <rect class="fig-box" x="160" y="44" width="80" height="34"/>
  <text class="fig-text" x="200" y="65" text-anchor="middle">pix4</text>
  <rect class="fig-box" x="240" y="44" width="80" height="34"/>
  <text class="fig-text" x="280" y="65" text-anchor="middle">pix5</text>
</svg>
```
