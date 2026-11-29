---
title: "Interaction"
date: 2026-05-14
description: "Mouse, touch, and keyboard input: coordinate mapping, hit detection, dragging, and building interactive tools."
---

Everything you have built so far is passive; the user watches but cannot interact. This lesson changes that. You will respond to mouse clicks, track cursor movement, detect which shape was clicked, and build drag-and-drop tools. By the end, your canvas will feel like an application, not a picture.

## What Are Browser Events?

Before we make our canvas interactive, let's understand how browsers tell your code that something happened. Every time a user clicks, moves the mouse, presses a key, scrolls, or touches the screen, the browser creates an **event object** and sends it to your code. Think of it like a mail carrier delivering a letter every time something happens; your code is the mailbox.

**Analogy:** Imagine you are sitting in a room with a doorbell. You do not constantly check the door. Instead, you *listen* for the bell. When it rings, you go check who is there. Browser events work the same way: you register a "listener" function, and the browser calls it when that event happens.

```figure
event-listener
The browser hands the event to your listener function, which reads the details from it.
```

When we do `addListener(canvas, 'mousemove', function(e) { ... })`, we are telling the browser: "whenever the mouse moves over the canvas, run this function and give me the details in `e`." The `e` parameter (the event object) contains everything about what happened: where the mouse is, which button was pressed, whether Shift was held, and more.

## The Event Object

Every event handler receives an event object packed with useful properties. Here are the ones you will use most often for Canvas interaction:

**Key event properties for mouse events:**

| Property | What it gives you |
| --- | --- |
| `e.clientX`, `e.clientY` | position relative to the browser window |
| `e.pageX`, `e.pageY` | position relative to the entire page |
| `e.offsetX`, `e.offsetY` | position relative to the target element |
| `e.button` | which mouse button (0=left, 1=middle, 2=right) |
| `e.buttons` | bitmask of currently pressed buttons |
| `e.shiftKey` | true if Shift is held |
| `e.ctrlKey` | true if Ctrl is held (Cmd on a Mac is `e.metaKey`) |
| `e.altKey` | true if Alt is held |
| `e.preventDefault()` | stop the browser default action |
| `e.target` | the element the event fired on |

Let's build a demo that shows you the event object in real time. Move your mouse, click, and hold modifier keys to see the properties change.

```js canvas title="Event Object Inspector" size=500x350
// Store the latest event data
var info = {
  type: 'none yet',
  clientX: 0, clientY: 0,
  offsetX: 0, offsetY: 0,
  button: '-', buttons: 0,
  shift: false, ctrl: false, alt: false
};

// Update info from any mouse or touch event
function capture(e) {
  var rect = canvas.getBoundingClientRect();
  var clientX = e.touches ? e.touches[0].clientX : e.clientX;
  var clientY = e.touches ? e.touches[0].clientY : e.clientY;
  info.type = e.type;               // 'mousemove', 'touchstart', etc.
  info.clientX = clientX;           // window-relative X
  info.clientY = clientY;           // window-relative Y
  info.offsetX = Math.round((clientX - rect.left) * (500 / rect.width));
  info.offsetY = Math.round((clientY - rect.top) * (350 / rect.height));
  info.button = e.button === undefined ? '-' : e.button;  // which button (0 = left)
  info.buttons = e.buttons || 0;    // currently pressed buttons
  info.shift = e.shiftKey;          // modifier keys
  info.ctrl = e.ctrlKey;
  info.alt = e.altKey;
}

function captureTouch(e) {
  e.preventDefault();
  capture(e);
}

// Listen for several event types
addListener(canvas, 'mousemove', capture);
addListener(canvas, 'mousedown', capture);
addListener(canvas, 'mouseup', capture);
addListener(canvas, 'click', capture);

// Touch events
addListener(canvas, 'touchstart', captureTouch);
addListener(canvas, 'touchmove', captureTouch);
addListener(canvas, 'touchend', function(e) {
  e.preventDefault();
  var rect = canvas.getBoundingClientRect();
  var touch = e.changedTouches[0];
  info.type = e.type;
  info.clientX = touch.clientX;
  info.clientY = touch.clientY;
  info.offsetX = Math.round((touch.clientX - rect.left) * (500 / rect.width));
  info.offsetY = Math.round((touch.clientY - rect.top) * (350 / rect.height));
});

function draw() {
  ctx.clearRect(0, 0, 500, 350);

  // Title
  ctx.fillStyle = 'silver';
  ctx.font = 'bold 14px monospace';
  ctx.fillText('Event Object Properties', 20, 30);

  // Draw all the properties
  ctx.font = '13px monospace';
  var lines = [
    'e.type       = "' + info.type + '"',
    'e.clientX    = ' + info.clientX,
    'e.clientY    = ' + info.clientY,
    'e.offsetX    = ' + info.offsetX,
    'e.offsetY    = ' + info.offsetY,
    'e.button     = ' + info.button,
    'e.buttons    = ' + info.buttons,
    'e.shiftKey   = ' + info.shift,
    'e.ctrlKey    = ' + info.ctrl,
    'e.altKey     = ' + info.alt,
  ];

  for (var i = 0; i < lines.length; i++) {
    // One property per line
    ctx.fillStyle = 'gray';
    ctx.fillText(lines[i], 30, 65 + i * 24);
  }

  // Crosshair at the offset position
  ctx.strokeStyle = 'rgba(0, 229, 255, 0.3)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(info.offsetX, 0);
  ctx.lineTo(info.offsetX, 350);
  ctx.moveTo(0, info.offsetY);
  ctx.lineTo(500, info.offsetY);
  ctx.stroke();

  // Dot at cursor
  ctx.fillStyle = 'cyan';
  ctx.beginPath();
  ctx.arc(info.offsetX, info.offsetY, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'dimgray';
  ctx.font = '12px monospace';
  ctx.fillText('Move mouse, click, hold Shift/Ctrl/Alt', 100, 340);

  requestAnimationFrame(draw);
}
draw();
```

> **Try this:** Hold Shift while moving the mouse to see modifier key detection. Then try changing the circle color from cyan to something based on position, like `'hsl(' + (info.offsetX / w * 360) + ', 80%, 60%)'`.

## Understanding Coordinate Systems

This is the number one source of confusion for beginners. When the browser reports a mouse position, it uses the **browser window's** coordinate system. But your canvas has its own coordinate system. If the canvas is not at the top-left corner of the page, these numbers will be different. You *must* convert.

**Three coordinate systems at play:**

```figure
coordinate-systems
The page holds the visible viewport, and the viewport holds the canvas. Each one measures the same click from its own top-left corner.
```

To convert from client to canvas:

```js
canvasX = e.clientX - canvas.getBoundingClientRect().left
canvasY = e.clientY - canvas.getBoundingClientRect().top
```

`canvas.getBoundingClientRect()` returns an object with `left`, `top`, `width`, and `height`, representing the canvas's position and size in the viewport. Subtracting `left` and `top` from the mouse's client position gives you the position relative to the canvas's top-left corner, measured in CSS pixels. That is the canvas coordinate only while the canvas is shown at the same size as its drawing coordinates; when CSS has stretched or shrunk it (as on a narrow phone screen), you must also scale, which is Step 3 in the demo below.

```js canvas title="Mouse Position Tracking" size=500x300
var mx = 0, my = 0;  // canvas-relative mouse position

addListener(canvas, 'mousemove', function(e) {
  // Step 1: get canvas position in the viewport
  var rect = canvas.getBoundingClientRect();
  // Step 2: subtract to get canvas-relative coords
  // Step 3: scale for CSS vs pixel size differences
  mx = (e.clientX - rect.left) * (500 / rect.width);
  my = (e.clientY - rect.top) * (300 / rect.height);
});

function loop() {
  ctx.clearRect(0, 0, 500, 300);

  // Draw crosshair lines
  ctx.strokeStyle = '#1a1a2a';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(mx, 0); ctx.lineTo(mx, 300);  // vertical line
  ctx.moveTo(0, my); ctx.lineTo(500, my);   // horizontal line
  ctx.stroke();

  // Dot at mouse position
  ctx.fillStyle = 'cyan';
  ctx.beginPath();
  ctx.arc(mx, my, 8, 0, Math.PI * 2);
  ctx.fill();

  // Show coordinate label
  ctx.fillStyle = 'silver';
  ctx.font = '14px monospace';
  ctx.fillText('(' + Math.round(mx) + ', ' + Math.round(my) + ')', mx + 15, my - 15);

  ctx.fillStyle = 'gray';
  ctx.font = '13px monospace';
  ctx.fillText('Move your mouse over the canvas', 120, 290);

  requestAnimationFrame(loop);
}
loop();
```

## DPI and devicePixelRatio

On high-DPI screens (Retina displays, modern phones), one CSS pixel might actually be 2 or 3 real screen pixels. The `CanvasDemo` component in this tutorial already handles DPI scaling for you, but you need to understand it for your own projects.

**The DPI scaling problem and solution:**

Without DPI scaling (blurry on Retina):

```js
canvas.width  = 500
canvas.height = 400
```

- CSS size: 500px
- Pixel buffer: 500x400 (half the pixels needed in each direction)
- Looks blurry on 2x!

With DPI scaling (sharp):

```js
canvas.width  = 1000
canvas.height = 800
ctx.scale(2, 2)
```

- CSS size: 500px
- Pixel buffer: 1000x800 (we draw at 500x400 scale, rendered at 2x resolution)
- Sharp on Retina!

The code:

```js
var dpr = window.devicePixelRatio || 1;
canvas.width  = desiredWidth  * dpr;
canvas.height = desiredHeight * dpr;
canvas.style.width  = desiredWidth  + 'px';
canvas.style.height = desiredHeight + 'px';
ctx.scale(dpr, dpr);
```

After this setup, you draw using your original coordinates (e.g. 500x400), and the canvas renders at the correct resolution.

When converting mouse coordinates on a DPI-scaled canvas, you must account for the difference between the CSS size and the drawing coordinate space:

```js
// Full coordinate conversion formula:
var rect = canvas.getBoundingClientRect();
var canvasX = (e.clientX - rect.left) * (logicalWidth / rect.width);
var canvasY = (e.clientY - rect.top)  * (logicalHeight / rect.height);

// logicalWidth = your drawing coordinate width (e.g. 500)
// rect.width   = actual CSS rendered width on screen
// The ratio handles any scaling (CSS resize, DPI, etc.)
```

## Touch Events for Mobile

Mouse events do not follow a finger on phones and tablets: a drag fires none, and a tap only produces imitation mouse events after the finger lifts. Instead, you get **touch events**. Touch events are similar to mouse events but support multiple simultaneous touches (fingers). The three core touch events are:

**Touch events vs. mouse events:**

| Mouse events | Touch events |
| --- | --- |
| `mousedown` | `touchstart` |
| `mousemove` | `touchmove` |
| `mouseup` | `touchend` |

Key difference: touch events store positions in `e.touches[]` (active touches) and `e.changedTouches[]` (touches that changed).

Getting the first touch position:

```js
var touch = e.touches[0];
var x = touch.clientX;
var y = touch.clientY;
```

The demo below works with both mouse and touch. Try it on a phone, or use browser dev tools to simulate touch.

```js canvas title="Mouse + Touch Drawing" size=500x350
var isDrawing = false;
var lastX = 0, lastY = 0;
var hue = 0;

// Fill background
ctx.fillStyle = 'black';
ctx.fillRect(0, 0, 500, 350);

// Helper: get position from mouse or touch event
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  // Check if it is a touch event
  var source = e.touches ? e.touches[0] : e;
  return {
    x: (source.clientX - rect.left) * (500 / rect.width),
    y: (source.clientY - rect.top) * (350 / rect.height)
  };
}

function startDraw(e) {
  e.preventDefault();          // prevent scrolling on mobile
  isDrawing = true;
  var pos = getPos(e);
  lastX = pos.x;
  lastY = pos.y;
}

function moveDraw(e) {
  if (!isDrawing) return;
  e.preventDefault();
  var pos = getPos(e);

  ctx.strokeStyle = 'hsl(' + hue + ', 80%, 60%)';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(lastX, lastY);
  ctx.lineTo(pos.x, pos.y);
  ctx.stroke();

  lastX = pos.x;
  lastY = pos.y;
  hue = (hue + 2) % 360;       // cycle through colors
}

function stopDraw() {
  isDrawing = false;
}

// Mouse events
addListener(canvas, 'mousedown', startDraw);
addListener(canvas, 'mousemove', moveDraw);
addListener(canvas, 'mouseup', stopDraw);
addListener(canvas, 'mouseleave', stopDraw);

// Touch events (same logic!)
addListener(canvas, 'touchstart', startDraw);
addListener(canvas, 'touchmove', moveDraw);
addListener(canvas, 'touchend', stopDraw);

ctx.fillStyle = 'gray';
ctx.font = '13px monospace';
ctx.fillText('Draw with mouse or touch', 140, 340);
```

> **Tip:** Always call `e.preventDefault()` in touch handlers on a canvas. Without it, the browser will try to scroll the page when the user drags their finger, fighting your drawing code.

## Keyboard Events on Canvas

Canvas elements do not receive keyboard events by default because they are not "focusable" elements (like input fields). To make a canvas keyboard-interactive, you need to give it a `tabindex` attribute and then focus it. The demo does exactly that: click the canvas first, then use the arrow keys (or W, A, S, D) to move the square.

```js canvas title="Keyboard Control: Arrow Keys to Move" size=500x350
// Object that the player controls
var player = { x: 230, y: 155, size: 40, speed: 200 };

// Track which keys are currently pressed
var keys = {};

// A canvas only hears the keyboard once it can take focus.
canvas.tabIndex = 0;
addListener(canvas, 'mousedown', function() { canvas.focus(); });
addListener(canvas, 'touchstart', function() { canvas.focus(); });

addListener(canvas, 'keydown', function(e) {
  keys[e.key] = true;           // mark key as pressed
  // Prevent page scrolling with arrow keys (only while the canvas has focus)
  if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].indexOf(e.key) !== -1) {
    e.preventDefault();
  }
});

addListener(canvas, 'keyup', function(e) {
  keys[e.key] = false;          // mark key as released
});

// Clicking away drops every key, so the square does not run off on its own
addListener(canvas, 'blur', function() { keys = {}; });

var lastTime = performance.now();

function loop(now) {
  var dt = Math.min(0.1, (now - lastTime) / 1000);  // delta time in seconds
  lastTime = now;

  // Move based on which keys are held
  if (keys['ArrowLeft']  || keys['a']) player.x -= player.speed * dt;
  if (keys['ArrowRight'] || keys['d']) player.x += player.speed * dt;
  if (keys['ArrowUp']    || keys['w']) player.y -= player.speed * dt;
  if (keys['ArrowDown']  || keys['s']) player.y += player.speed * dt;

  // Keep player in bounds
  if (player.x < 0) player.x = 0;
  if (player.y < 0) player.y = 0;
  if (player.x + player.size > 500) player.x = 500 - player.size;
  if (player.y + player.size > 350) player.y = 350 - player.size;

  // Draw
  ctx.clearRect(0, 0, 500, 350);

  // Grid for reference
  ctx.strokeStyle = 'black';
  ctx.lineWidth = 1;
  for (var gx = 0; gx < 500; gx += 40) {
    ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, 350); ctx.stroke();
  }
  for (var gy = 0; gy < 350; gy += 40) {
    ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(500, gy); ctx.stroke();
  }

  // Player square
  ctx.fillStyle = 'cyan';
  ctx.fillRect(player.x, player.y, player.size, player.size);

  // Position label
  ctx.fillStyle = 'silver';
  ctx.font = '13px monospace';
  ctx.fillText('pos: (' + Math.round(player.x) + ', ' + Math.round(player.y) + ')', 10, 20);

  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText('Click here, then arrow keys or WASD', 120, 340);

  requestAnimationFrame(loop);
}
loop(performance.now());
```

> **Why track keys in an object?** If you just move in the `keydown` handler, the player jumps once per key press. By storing which keys are pressed and checking every frame, movement is smooth and continuous. This pattern is standard in game development.

## Circle Hit Detection (Distance Formula)

How do you know if a click landed on a circle? You need the **distance formula** from math class. If the distance from the click to the circle's center is less than the circle's radius, the click is inside.

**The distance formula:**

```figure
distance
The distance from the circle center to the click point is the long side of a right triangle with sides dx and dy.
```

`distance = sqrt(dx*dx + dy*dy)`: Pythagorean theorem!

- `if (distance <  circle.radius)`: HIT!
- `if (distance >= circle.radius)`: MISS!

```js canvas title="Click to Change Colors" size=500x350
// Create some circles to click on
var circles = [
  { x: 100, y: 120, r: 40, hue: 200 },
  { x: 250, y: 180, r: 50, hue: 330 },
  { x: 400, y: 130, r: 35, hue: 120 },
  { x: 170, y: 270, r: 45, hue: 40 },
  { x: 350, y: 260, r: 40, hue: 270 },
];

addListener(canvas, 'click', function(e) {
  var rect = canvas.getBoundingClientRect();
  var cx = (e.clientX - rect.left) * (500 / rect.width);
  var cy = (e.clientY - rect.top) * (350 / rect.height);

  circles.forEach(function(c) {
    var dx = cx - c.x;                // horizontal distance
    var dy = cy - c.y;                // vertical distance
    var dist = Math.sqrt(dx * dx + dy * dy); // actual distance
    if (dist < c.r) {                 // inside the circle?
      c.hue = (c.hue + 60) % 360;    // change color!
    }
  });
});

function draw() {
  ctx.clearRect(0, 0, 500, 350);

  circles.forEach(function(c) {
    // Filled circle
    ctx.fillStyle = 'hsl(' + c.hue + ', 70%, 55%)';
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fill();

    // Border
    ctx.strokeStyle = 'hsl(' + c.hue + ', 70%, 70%)';
    ctx.lineWidth = 2;
    ctx.stroke();
  });

  ctx.fillStyle = 'gray';
  ctx.font = '13px monospace';
  ctx.fillText('Click the circles to change their color', 110, 340);

  requestAnimationFrame(draw);
}
draw();
```

## Circle-Circle Collision Detection

What about detecting when two circles overlap (collide)? The idea is the same as click detection: measure the distance between their centers. If that distance is less than the sum of their radii, they are overlapping.

```figure
circle-collision
dist is the distance between the two centers.
```

- Collision if: `dist <  A.r + B.r` (30 + 20 = 50)
- No collision if: `dist >= A.r + B.r`

```js canvas title="Circle-Circle Collision: Drag the Blue Circle" size=800x500
// Draggable circle
var circleA = { x: 150, y: 250, r: 38, color: 'cyan' };

// Stationary circles
var others = [
  { x: 600, y: 130, r: 34, color: 'limegreen' },
  { x: 720, y: 280, r: 30, color: 'goldenrod' },
  { x: 560, y: 410, r: 42, color: 'mediumpurple' },
];

var dragging = false;

function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var clientX = e.touches ? e.touches[0].clientX : e.clientX;
  var clientY = e.touches ? e.touches[0].clientY : e.clientY;
  return {
    x: (clientX - rect.left) * (800 / rect.width),
    y: (clientY - rect.top) * (500 / rect.height)
  };
}

function startDrag(e) {
  e.preventDefault();
  var pos = getPos(e);
  var dx = pos.x - circleA.x;
  var dy = pos.y - circleA.y;
  if (Math.sqrt(dx * dx + dy * dy) < circleA.r) {
    dragging = true;
  }
}

function moveDrag(e) {
  if (!dragging) return;
  e.preventDefault();
  var pos = getPos(e);
  circleA.x = pos.x;
  circleA.y = pos.y;
}

function stopDrag() { dragging = false; }

addListener(canvas, 'mousedown', startDrag);
addListener(canvas, 'mousemove', moveDrag);
addListener(canvas, 'mouseup', stopDrag);
addListener(canvas, 'mouseleave', stopDrag);

// Touch events
addListener(canvas, 'touchstart', startDrag);
addListener(canvas, 'touchmove', moveDrag);
addListener(canvas, 'touchend', stopDrag);

function checkCollision(a, b) {
  var dx = a.x - b.x;
  var dy = a.y - b.y;
  var dist = Math.sqrt(dx * dx + dy * dy);
  return dist < a.r + b.r;        // true if overlapping
}

function draw() {
  ctx.clearRect(0, 0, 800, 500);

  // Draw stationary circles
  others.forEach(function(c) {
    var hit = checkCollision(circleA, c);
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fillStyle = hit ? 'deeppink' : c.color;  // red if colliding
    ctx.globalAlpha = hit ? 0.8 : 0.5;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = hit ? 'deeppink' : c.color;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Show distance line
    ctx.strokeStyle = 'dimgray';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(circleA.x, circleA.y);
    ctx.lineTo(c.x, c.y);
    ctx.stroke();
    ctx.setLineDash([]);

    // Distance label
    var dx = circleA.x - c.x;
    var dy = circleA.y - c.y;
    var dist = Math.sqrt(dx * dx + dy * dy);
    ctx.fillStyle = 'gray';
    ctx.font = '11px monospace';
    var midX = (circleA.x + c.x) / 2;
    var midY = (circleA.y + c.y) / 2;
    ctx.fillText(Math.round(dist) + ' < ' + (circleA.r + c.r) + '?', midX + 5, midY - 5);
  });

  // Draw draggable circle
  ctx.beginPath();
  ctx.arc(circleA.x, circleA.y, circleA.r, 0, Math.PI * 2);
  ctx.fillStyle = circleA.color;
  ctx.globalAlpha = 0.7;
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = 'silver';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText('Drag the blue circle into the others', 270, 485);

  requestAnimationFrame(draw);
}
draw();
```

## Rectangle Collision (AABB)

AABB stands for "Axis-Aligned Bounding Box," a rectangle that is not rotated. This is the most common collision check in 2D games. Instead of distance, you check whether two rectangles overlap on both the X and Y axes.

**AABB overlap logic:**

Two rectangles overlap if and only if they overlap on BOTH the X axis AND the Y axis.

```figure
aabb-boxes
Each box starts at its top-left corner. Its right edge is at x plus width and its bottom edge is at y plus height.
```

Overlap on X axis:

- A's left edge < B's right edge AND
- A's right edge > B's left edge

Overlap on Y axis:

- A's top edge < B's bottom edge AND
- A's bottom edge > B's top edge

In code:

```js
Ax < Bx + Bw  &&  Ax + Aw > Bx  &&
Ay < By + Bh  &&  Ay + Ah > By
```

If ALL FOUR are true: collision!

```js canvas title="AABB Collision: Drag the Blue Box" size=500x350
// Draggable box
var boxA = { x: 50, y: 120, w: 80, h: 60, color: 'cyan' };

// Stationary boxes
var boxes = [
  { x: 200, y: 80,  w: 100, h: 70, color: 'limegreen' },
  { x: 340, y: 200, w: 90,  h: 80, color: 'goldenrod' },
  { x: 150, y: 230, w: 110, h: 60, color: 'mediumpurple' },
];

var dragging = false;
var offsetX = 0, offsetY = 0;

function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var clientX = e.touches ? e.touches[0].clientX : e.clientX;
  var clientY = e.touches ? e.touches[0].clientY : e.clientY;
  return {
    x: (clientX - rect.left) * (500 / rect.width),
    y: (clientY - rect.top) * (350 / rect.height)
  };
}

function startDrag(e) {
  e.preventDefault();
  var pos = getPos(e);
  if (pos.x >= boxA.x && pos.x <= boxA.x + boxA.w &&
      pos.y >= boxA.y && pos.y <= boxA.y + boxA.h) {
    dragging = true;
    offsetX = pos.x - boxA.x;
    offsetY = pos.y - boxA.y;
  }
}

function moveDrag(e) {
  if (!dragging) return;
  e.preventDefault();
  var pos = getPos(e);
  boxA.x = pos.x - offsetX;
  boxA.y = pos.y - offsetY;
}

function stopDrag() { dragging = false; }

addListener(canvas, 'mousedown', startDrag);
addListener(canvas, 'mousemove', moveDrag);
addListener(canvas, 'mouseup', stopDrag);
addListener(canvas, 'mouseleave', stopDrag);

// Touch events
addListener(canvas, 'touchstart', startDrag);
addListener(canvas, 'touchmove', moveDrag);
addListener(canvas, 'touchend', stopDrag);

// AABB collision check
function aabbCollision(a, b) {
  return a.x < b.x + b.w &&     // A left < B right
         a.x + a.w > b.x &&     // A right > B left
         a.y < b.y + b.h &&     // A top < B bottom
         a.y + a.h > b.y;       // A bottom > B top
}

function draw() {
  ctx.clearRect(0, 0, 500, 350);

  // Draw stationary boxes
  boxes.forEach(function(b) {
    var hit = aabbCollision(boxA, b);
    ctx.fillStyle = hit ? 'deeppink' : b.color;
    ctx.globalAlpha = hit ? 0.7 : 0.4;
    ctx.fillRect(b.x, b.y, b.w, b.h);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = hit ? 'deeppink' : b.color;
    ctx.lineWidth = 2;
    ctx.strokeRect(b.x, b.y, b.w, b.h);
  });

  // Draw draggable box
  ctx.fillStyle = boxA.color;
  ctx.globalAlpha = 0.7;
  ctx.fillRect(boxA.x, boxA.y, boxA.w, boxA.h);
  ctx.globalAlpha = 1;
  ctx.strokeStyle = 'silver';
  ctx.lineWidth = 2;
  ctx.strokeRect(boxA.x, boxA.y, boxA.w, boxA.h);

  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText('Drag the blue box into the others', 130, 340);

  requestAnimationFrame(draw);
}
draw();
```

## Dragging Objects

Dragging combines three events: `mousedown` (start), `mousemove` (update), and `mouseup` (stop). The key trick is storing the **offset**, the distance between the click point and the object's corner, so the object does not "jump" to the cursor.

**Step 1: mousedown**

Click happens at (clickX, clickY)

```figure
drag-offset
The offset runs from the box's corner to the click point.
```

**Step 2: mousemove**

Mouse moves to (newX, newY)

```js
box.x = newX - offsetX   // preserves the grab point
box.y = newY - offsetY
```

**Step 3: mouseup**

Stop tracking.

```js canvas title="Drag and Drop" size=500x350
var boxes = [
  { x: 50,  y: 50,  w: 80, h: 80, color: 'cyan' },
  { x: 200, y: 100, w: 80, h: 80, color: 'deeppink' },
  { x: 350, y: 50,  w: 80, h: 80, color: 'limegreen' },
];
var dragging = null;           // which box is being dragged
var offsetX = 0, offsetY = 0;  // grab offset

function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var clientX = e.touches ? e.touches[0].clientX : e.clientX;
  var clientY = e.touches ? e.touches[0].clientY : e.clientY;
  return {
    x: (clientX - rect.left) * (500 / rect.width),
    y: (clientY - rect.top) * (350 / rect.height),
  };
}

function startDrag(e) {
  e.preventDefault();
  var pos = getPos(e);
  // Check boxes in reverse order (top-most first)
  for (var i = boxes.length - 1; i >= 0; i--) {
    var b = boxes[i];
    if (pos.x >= b.x && pos.x <= b.x + b.w &&
        pos.y >= b.y && pos.y <= b.y + b.h) {
      dragging = b;
      offsetX = pos.x - b.x;    // remember where we grabbed
      offsetY = pos.y - b.y;
      // Move to top of draw order
      boxes.splice(i, 1);
      boxes.push(b);
      break;
    }
  }
}

function moveDrag(e) {
  if (!dragging) return;
  e.preventDefault();
  var pos = getPos(e);
  dragging.x = pos.x - offsetX;  // apply offset so it doesn't jump
  dragging.y = pos.y - offsetY;
}

function stopDrag() {
  dragging = null;
}

addListener(canvas, 'mousedown', startDrag);
addListener(canvas, 'mousemove', moveDrag);
addListener(canvas, 'mouseup', stopDrag);
addListener(canvas, 'mouseleave', stopDrag);

// Touch events
addListener(canvas, 'touchstart', startDrag);
addListener(canvas, 'touchmove', moveDrag);
addListener(canvas, 'touchend', stopDrag);

function draw() {
  ctx.clearRect(0, 0, 500, 350);

  boxes.forEach(function(b) {
    ctx.fillStyle = b.color;
    ctx.globalAlpha = b === dragging ? 0.8 : 1;
    ctx.fillRect(b.x, b.y, b.w, b.h);

    // Highlight the dragged box
    if (b === dragging) {
      ctx.strokeStyle = 'silver';
      ctx.lineWidth = 2;
      ctx.strokeRect(b.x, b.y, b.w, b.h);
    }
  });
  ctx.globalAlpha = 1;

  ctx.fillStyle = 'gray';
  ctx.font = '13px monospace';
  ctx.fillText('Drag the boxes around', 150, 340);

  requestAnimationFrame(draw);
}
draw();
```

## Hover Effects and Cursor Styles

You can make canvas feel more like a real UI by changing the cursor when the mouse is over clickable things. The `canvas.style.cursor` property lets you set any CSS cursor: `'pointer'`, `'grab'`, `'crosshair'`, etc.

```js canvas title="Hover: Grow on Mouseover + Cursor Change" size=500x300
var dots = [];
for (var i = 0; i < 25; i++) {
  dots.push({
    x: 30 + Math.random() * 440,
    y: 30 + Math.random() * 240,
    baseR: 8 + Math.random() * 12,
    r: 8 + Math.random() * 12,
    hue: Math.floor(Math.random() * 360),
  });
}
var mx = -100, my = -100;
var hoveredDot = null;

addListener(canvas, 'mousemove', function(e) {
  var rect = canvas.getBoundingClientRect();
  mx = (e.clientX - rect.left) * (500 / rect.width);
  my = (e.clientY - rect.top) * (300 / rect.height);

  // Check if hovering over any dot
  hoveredDot = null;
  for (var i = 0; i < dots.length; i++) {
    var d = dots[i];
    var dx = mx - d.x;
    var dy = my - d.y;
    if (Math.sqrt(dx * dx + dy * dy) < d.baseR) {
      hoveredDot = d;
      break;
    }
  }

  // Change cursor based on hover
  canvas.style.cursor = hoveredDot ? 'pointer' : 'default';
});

addListener(canvas, 'mouseleave', function() {
  mx = -100; my = -100;
  hoveredDot = null;
  canvas.style.cursor = 'default';
});

addListener(canvas, 'click', function() {
  // Change color on click
  if (hoveredDot) {
    hoveredDot.hue = (hoveredDot.hue + 60) % 360;
  }
});

function draw() {
  ctx.clearRect(0, 0, 500, 300);

  dots.forEach(function(d) {
    var dx = mx - d.x;
    var dy = my - d.y;
    var dist = Math.sqrt(dx * dx + dy * dy);
    // Smoothly grow when mouse is near
    var targetR = dist < 50 ? d.baseR * 2.5 : d.baseR;
    d.r += (targetR - d.r) * 0.15;     // ease toward target

    ctx.fillStyle = 'hsl(' + d.hue + ', 70%, 60%)';
    ctx.globalAlpha = dist < 50 ? 1 : 0.5;
    ctx.beginPath();
    ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ctx.fill();

    // Show tooltip on hovered dot
    if (d === hoveredDot) {
      ctx.globalAlpha = 1;
      ctx.fillStyle = 'silver';
      ctx.font = '11px monospace';
      ctx.fillText('hue: ' + d.hue, d.x + d.r + 5, d.y - 5);
    }
  });
  ctx.globalAlpha = 1;

  requestAnimationFrame(draw);
}
draw();
```

> **Tooltips on hover:** To add tooltips, combine hover detection (above) with `ctx.roundRect()` to draw a background rectangle, then `ctx.fillText()` for the label. Position the tooltip near the hovered item and check bounds to keep it on screen.

## Zoom and Pan (Wheel + Drag)

For data visualization or maps, you often need to let users zoom in/out with the mouse wheel and pan by dragging. This uses canvas `translate()` and `scale()` transforms, which shift and resize the coordinate system before drawing. If you covered transforms in an earlier lesson, this is the same idea applied to user input. We also use `ctx.save()` and `ctx.restore()` to isolate the transform so it does not affect UI overlays drawn afterward.

**How zoom and pan work together:**

```figure
zoom-pan
Zooming in shows fewer dots, and each one is bigger.
```

```js
ctx.translate(panX, panY);  // move the "camera"
ctx.scale(zoom, zoom);      // zoom level
// then draw everything at normal coordinates
```

```js canvas title="Scroll to Zoom, Drag to Pan" size=500x350
var panX = 0, panY = 0;       // camera offset
var zoom = 1;                  // zoom level
var isPanning = false;
var startX = 0, startY = 0;

// Generate a grid of dots to navigate
var dots = [];
for (var gx = -400; gx <= 400; gx += 40) {
  for (var gy = -400; gy <= 400; gy += 40) {
    dots.push({ x: gx, y: gy, hue: ((gx + 400) + (gy + 400)) % 360 });
  }
}

function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var clientX = e.touches ? e.touches[0].clientX : e.clientX;
  var clientY = e.touches ? e.touches[0].clientY : e.clientY;
  return {
    x: (clientX - rect.left) * (500 / rect.width),
    y: (clientY - rect.top) * (350 / rect.height)
  };
}

// Zoom with mouse wheel
addListener(canvas, 'wheel', function(e) {
  e.preventDefault();
  var pos = getPos(e);

  // Zoom toward mouse position
  var oldZoom = zoom;
  zoom *= e.deltaY < 0 ? 1.1 : 0.9;  // scroll up = zoom in
  zoom = Math.max(0.2, Math.min(5, zoom)); // clamp

  // Adjust pan so zoom centers on mouse
  panX = pos.x - (pos.x - panX) * (zoom / oldZoom);
  panY = pos.y - (pos.y - panY) * (zoom / oldZoom);
});

// Pan with mouse drag
addListener(canvas, 'mousedown', function(e) {
  isPanning = true;
  var pos = getPos(e);
  startX = pos.x - panX;
  startY = pos.y - panY;
  canvas.style.cursor = 'grabbing';
});

addListener(canvas, 'mousemove', function(e) {
  if (!isPanning) return;
  var pos = getPos(e);
  panX = pos.x - startX;
  panY = pos.y - startY;
});

addListener(canvas, 'mouseup', function() {
  isPanning = false;
  canvas.style.cursor = 'grab';
});
addListener(canvas, 'mouseleave', function() {
  isPanning = false;
  canvas.style.cursor = 'grab';
});

// Touch events for panning
addListener(canvas, 'touchstart', function(e) {
  e.preventDefault();
  isPanning = true;
  var pos = getPos(e);
  startX = pos.x - panX;
  startY = pos.y - panY;
});

addListener(canvas, 'touchmove', function(e) {
  if (!isPanning) return;
  e.preventDefault();
  var pos = getPos(e);
  panX = pos.x - startX;
  panY = pos.y - startY;
});

addListener(canvas, 'touchend', function(e) {
  e.preventDefault();
  isPanning = false;
});

canvas.style.cursor = 'grab';

function draw() {
  ctx.clearRect(0, 0, 500, 350);

  ctx.save();
  ctx.translate(panX, panY);
  ctx.scale(zoom, zoom);

  // Draw dots
  dots.forEach(function(d) {
    ctx.fillStyle = 'hsl(' + d.hue + ', 60%, 55%)';
    ctx.beginPath();
    ctx.arc(d.x + 250, d.y + 175, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  // Origin marker
  ctx.strokeStyle = 'dimgray';
  ctx.lineWidth = 1 / zoom;
  ctx.beginPath();
  ctx.moveTo(230, 175); ctx.lineTo(270, 175);
  ctx.moveTo(250, 155); ctx.lineTo(250, 195);
  ctx.stroke();

  ctx.restore();

  // UI overlay (not affected by transform)
  ctx.fillStyle = 'silver';
  ctx.font = '12px monospace';
  ctx.fillText('zoom: ' + zoom.toFixed(2) + 'x', 10, 20);
  ctx.fillText('pan: (' + Math.round(panX) + ', ' + Math.round(panY) + ')', 10, 38);

  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText('Scroll to zoom, drag to pan', 155, 340);

  requestAnimationFrame(draw);
}
draw();
```

## Building Canvas Buttons

HTML buttons are great, but sometimes you need buttons drawn directly on the canvas (for a game UI, for example). You build them by drawing rectangles with text, then checking if clicks land inside.

```js canvas title="Canvas UI Buttons" size=500x300
var buttons = [
  { x: 40,  y: 120, w: 120, h: 45, label: 'Red',    color: 'deeppink', active: false },
  { x: 190, y: 120, w: 120, h: 45, label: 'Green',  color: 'limegreen', active: false },
  { x: 340, y: 120, w: 120, h: 45, label: 'Blue',   color: 'cyan', active: false },
];

var bgColor = 'black';
var mx = -100, my = -100;

function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var clientX = e.touches ? e.touches[0].clientX : e.clientX;
  var clientY = e.touches ? e.touches[0].clientY : e.clientY;
  return {
    x: (clientX - rect.left) * (500 / rect.width),
    y: (clientY - rect.top) * (300 / rect.height)
  };
}

function hitButton(pos) {
  for (var i = 0; i < buttons.length; i++) {
    var b = buttons[i];
    if (pos.x >= b.x && pos.x <= b.x + b.w &&
        pos.y >= b.y && pos.y <= b.y + b.h) {
      return b;
    }
  }
  return null;
}

function activateButton(pos) {
  var btn = hitButton(pos);
  if (btn) {
    buttons.forEach(function(b) { b.active = false; });
    btn.active = true;
    bgColor = btn.color;
  }
}

addListener(canvas, 'mousemove', function(e) {
  var pos = getPos(e);
  mx = pos.x; my = pos.y;
  canvas.style.cursor = hitButton(pos) ? 'pointer' : 'default';
});

addListener(canvas, 'click', function(e) {
  var pos = getPos(e);
  activateButton(pos);
});

// Touch events
addListener(canvas, 'touchstart', function(e) {
  e.preventDefault();
  var pos = getPos(e);
  activateButton(pos);
});

function draw() {
  // Full clear then opaque background
  ctx.clearRect(0, 0, 500, 300);
  ctx.fillStyle = bgColor;
  ctx.globalAlpha = 1;
  ctx.fillRect(0, 0, 500, 300);

  // Title
  ctx.fillStyle = 'silver';
  ctx.font = 'bold 16px monospace';
  ctx.fillText('Pick a color:', 170, 50);

  // Draw buttons
  buttons.forEach(function(b) {
    var isHover = mx >= b.x && mx <= b.x + b.w && my >= b.y && my <= b.y + b.h;

    // Button background
    ctx.fillStyle = b.active ? b.color : (isHover ? b.color : '#1a1a2a');
    ctx.globalAlpha = b.active ? 0.9 : (isHover ? 0.6 : 0.8);
    ctx.beginPath();
    ctx.roundRect(b.x, b.y, b.w, b.h, 8);
    ctx.fill();
    ctx.globalAlpha = 1;

    // Border
    ctx.strokeStyle = b.color;
    ctx.lineWidth = b.active ? 3 : 1;
    ctx.stroke();

    // Label
    ctx.fillStyle = 'silver';
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(b.label, b.x + b.w / 2, b.y + b.h / 2);
  });
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';

  // Show selection
  ctx.fillStyle = 'gray';
  ctx.font = '13px monospace';
  var activeBtn = buttons.filter(function(b) { return b.active; })[0];
  var msg = activeBtn ? 'Selected: ' + activeBtn.label : 'Click a button to select';
  ctx.fillText(msg, 160, 220);

  ctx.fillStyle = 'dimgray';
  ctx.font = '12px monospace';
  ctx.fillText('Canvas buttons with hover + click states', 100, 280);

  requestAnimationFrame(draw);
}
draw();
```

> **Marquee selection:** To build a drag-to-select box, combine the drag pattern (above) with AABB collision: track mousedown/mousemove to define a rectangle, then on mouseup check which objects fall inside it. Use `ctx.setLineDash([4, 4])` for the dashed selection border.

## Practical Example: Color Picker

Let's build something useful: a hue/saturation color picker drawn entirely on canvas. This shows how interaction, gradients, and real-time feedback come together.

```js canvas title="Canvas Color Picker" size=500x350
var pickerX = 170, pickerY = 100;  // cursor in the gradient area
var hue = 200;                      // current hue from the strip
var picking = false;
var hueDragging = false;

var gradW = 300, gradH = 250;       // gradient area size
var gradX = 20, gradY = 20;         // gradient area position
var stripX = 350, stripY = 20;      // hue strip position
var stripW = 30, stripH = 250;

function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var clientX = e.touches ? e.touches[0].clientX : e.clientX;
  var clientY = e.touches ? e.touches[0].clientY : e.clientY;
  return {
    x: (clientX - rect.left) * (500 / rect.width),
    y: (clientY - rect.top) * (350 / rect.height)
  };
}

function startPick(e) {
  e.preventDefault();
  var pos = getPos(e);
  // Check if in gradient area
  if (pos.x >= gradX && pos.x <= gradX + gradW &&
      pos.y >= gradY && pos.y <= gradY + gradH) {
    picking = true;
    pickerX = pos.x; pickerY = pos.y;
  }
  // Check if in hue strip
  if (pos.x >= stripX && pos.x <= stripX + stripW &&
      pos.y >= stripY && pos.y <= stripY + stripH) {
    hueDragging = true;
    hue = ((pos.y - stripY) / stripH) * 360;
  }
}

function movePick(e) {
  e.preventDefault();
  var pos = getPos(e);
  if (picking) {
    pickerX = Math.max(gradX, Math.min(gradX + gradW, pos.x));
    pickerY = Math.max(gradY, Math.min(gradY + gradH, pos.y));
  }
  if (hueDragging) {
    hue = Math.max(0, Math.min(360, ((pos.y - stripY) / stripH) * 360));
  }
}

function stopPick() {
  picking = false;
  hueDragging = false;
}

addListener(canvas, 'mousedown', startPick);
addListener(canvas, 'mousemove', movePick);
addListener(canvas, 'mouseup', stopPick);

// Touch events
addListener(canvas, 'touchstart', startPick);
addListener(canvas, 'touchmove', movePick);
addListener(canvas, 'touchend', function(e) {
  e.preventDefault();
  stopPick();
});

function draw() {
  ctx.clearRect(0, 0, 500, 350);

  // Draw saturation/brightness gradient
  // Layer 1: hue fill
  ctx.fillStyle = 'hsl(' + Math.round(hue) + ', 100%, 50%)';
  ctx.fillRect(gradX, gradY, gradW, gradH);

  // Layer 2: white gradient (left to right = saturation)
  var whiteGrad = ctx.createLinearGradient(gradX, 0, gradX + gradW, 0);
  whiteGrad.addColorStop(0, 'rgba(255,255,255,1)');
  whiteGrad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = whiteGrad;
  ctx.fillRect(gradX, gradY, gradW, gradH);

  // Layer 3: black gradient (top to bottom = brightness)
  var blackGrad = ctx.createLinearGradient(0, gradY, 0, gradY + gradH);
  blackGrad.addColorStop(0, 'rgba(0,0,0,0)');
  blackGrad.addColorStop(1, 'rgba(0,0,0,1)');
  ctx.fillStyle = blackGrad;
  ctx.fillRect(gradX, gradY, gradW, gradH);

  // Draw hue strip
  for (var i = 0; i < stripH; i++) {
    var h = (i / stripH) * 360;
    ctx.fillStyle = 'hsl(' + h + ', 100%, 50%)';
    ctx.fillRect(stripX, stripY + i, stripW, 1);
  }

  // Hue strip indicator
  var hueY = stripY + (hue / 360) * stripH;
  ctx.strokeStyle = 'white';
  ctx.lineWidth = 2;
  ctx.strokeRect(stripX - 2, hueY - 3, stripW + 4, 6);

  // Picker crosshair
  ctx.strokeStyle = 'white';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(pickerX, pickerY, 7, 0, Math.PI * 2);
  ctx.stroke();

  // Calculate the color from position. The square is saturation across
  // and brightness down (HSV), so convert that to HSL for the color string
  var sv = (pickerX - gradX) / gradW;          // HSV saturation, 0 to 1
  var v = 1 - (pickerY - gradY) / gradH;       // HSV brightness, 0 to 1
  var l = v * (1 - sv / 2);                    // HSL lightness, 0 to 1
  var sat = Math.round((l === 0 || l === 1) ? 0 : (v - l) / Math.min(l, 1 - l) * 100);
  var light = Math.round(l * 100);
  var colorStr = 'hsl(' + Math.round(hue) + ', ' + sat + '%, ' + Math.round(light) + '%)';

  // Preview swatch
  ctx.fillStyle = colorStr;
  ctx.beginPath();
  ctx.roundRect(400, 40, 80, 60, 8);
  ctx.fill();
  ctx.strokeStyle = 'dimgray';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Color info
  ctx.fillStyle = 'silver';
  ctx.font = '12px monospace';
  ctx.fillText('H: ' + Math.round(hue), 400, 130);
  ctx.fillText('S: ' + sat + '%', 400, 148);
  ctx.fillText('L: ' + Math.round(light) + '%', 400, 166);

  ctx.fillStyle = 'gray';
  ctx.font = '12px monospace';
  ctx.fillText('Click gradient or hue strip', 110, 340);

  requestAnimationFrame(draw);
}
draw();
```

## Practical Example: Mini Paint App

Let's combine everything into a tiny paint application. It has a color bar, brush size control, and a drawing canvas, all rendered with Canvas 2D.

```js canvas title="Mini Paint App" size=500x400
var brushColor = 'cyan';
var brushSize = 5;
var isDrawing = false;
var lastX = 0, lastY = 0;
var toolbarH = 50;  // top bar height

// Color palette
var colors = [
  'crimson', 'coral', 'goldenrod', 'limegreen',
  'cyan', 'mediumpurple', 'deeppink', 'silver',
  'gray', 'black',
];

// Initialize the drawing area
ctx.fillStyle = 'black';
ctx.fillRect(0, toolbarH, 500, 400 - toolbarH);

function drawToolbar() {
  // Toolbar background
  ctx.fillStyle = 'black';
  ctx.fillRect(0, 0, 500, toolbarH);
  ctx.strokeStyle = '#1a1a2a';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, toolbarH);
  ctx.lineTo(500, toolbarH);
  ctx.stroke();

  // Color swatches
  for (var i = 0; i < colors.length; i++) {
    var sx = 10 + i * 28;
    ctx.fillStyle = colors[i];
    ctx.beginPath();
    ctx.roundRect(sx, 10, 22, 22, 4);
    ctx.fill();

    // Highlight selected
    if (colors[i] === brushColor) {
      ctx.strokeStyle = 'silver';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  // Brush size indicator
  ctx.fillStyle = 'gray';
  ctx.font = '11px monospace';
  ctx.textBaseline = 'middle';
  ctx.fillText('Size: ' + brushSize, 315, 25);
  ctx.textBaseline = 'alphabetic';

  // Size buttons
  ctx.fillStyle = '#1a1a2a';
  ctx.beginPath(); ctx.roundRect(370, 8, 26, 26, 4); ctx.fill();
  ctx.beginPath(); ctx.roundRect(400, 8, 26, 26, 4); ctx.fill();

  ctx.fillStyle = 'silver';
  ctx.font = '16px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('-', 383, 26);
  ctx.fillText('+', 413, 26);
  ctx.textAlign = 'left';

  // Clear button
  ctx.fillStyle = '#1a1a2a';
  ctx.beginPath(); ctx.roundRect(440, 8, 50, 26, 4); ctx.fill();
  ctx.fillStyle = 'silver';
  ctx.font = '11px monospace';
  ctx.fillText('Clear', 448, 26);

  // Brush preview
  ctx.fillStyle = brushColor;
  ctx.beginPath();
  ctx.arc(295, 25, brushSize / 2, 0, Math.PI * 2);
  ctx.fill();
}

function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var clientX = e.touches ? e.touches[0].clientX : e.clientX;
  var clientY = e.touches ? e.touches[0].clientY : e.clientY;
  return {
    x: (clientX - rect.left) * (500 / rect.width),
    y: (clientY - rect.top) * (400 / rect.height)
  };
}

function handleToolbar(pos) {
  // Color swatch click
  for (var i = 0; i < colors.length; i++) {
    var sx = 10 + i * 28;
    if (pos.x >= sx && pos.x <= sx + 22 && pos.y >= 10 && pos.y <= 32) {
      brushColor = colors[i];
      drawToolbar();
      return true;
    }
  }
  // Size - button
  if (pos.x >= 370 && pos.x <= 396 && pos.y >= 8 && pos.y <= 34) {
    brushSize = Math.max(1, brushSize - 2);
    drawToolbar();
    return true;
  }
  // Size + button
  if (pos.x >= 400 && pos.x <= 426 && pos.y >= 8 && pos.y <= 34) {
    brushSize = Math.min(30, brushSize + 2);
    drawToolbar();
    return true;
  }
  // Clear button
  if (pos.x >= 440 && pos.x <= 490) {
    ctx.fillStyle = 'black';
    ctx.fillRect(0, toolbarH, 500, 400 - toolbarH);
    drawToolbar();
    return true;
  }
  return false;
}

function startPaint(e) {
  e.preventDefault();
  var pos = getPos(e);

  // Check toolbar clicks
  if (pos.y < toolbarH) {
    handleToolbar(pos);
    return;
  }

  // Start drawing
  isDrawing = true;
  lastX = pos.x;
  lastY = pos.y;
}

function movePaint(e) {
  if (!isDrawing) return;
  e.preventDefault();
  var pos = getPos(e);
  if (pos.y < toolbarH) return;

  ctx.strokeStyle = brushColor;
  ctx.lineWidth = brushSize;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(lastX, lastY);
  ctx.lineTo(pos.x, pos.y);
  ctx.stroke();

  lastX = pos.x;
  lastY = pos.y;

  // Redraw toolbar over drawing
  drawToolbar();
}

function stopPaint() { isDrawing = false; }

addListener(canvas, 'mousedown', startPaint);
addListener(canvas, 'mousemove', movePaint);
addListener(canvas, 'mouseup', stopPaint);
addListener(canvas, 'mouseleave', stopPaint);

// Touch events
addListener(canvas, 'touchstart', startPaint);
addListener(canvas, 'touchmove', movePaint);
addListener(canvas, 'touchend', function(e) {
  e.preventDefault();
  stopPaint();
});

drawToolbar();
```

> **What you learned in this lesson:**
> - Browser events deliver information through the event object (`e`)
> - Convert client coordinates to canvas coordinates with `getBoundingClientRect()`
> - DPI scaling: multiply canvas size by `devicePixelRatio`, then `ctx.scale()`
> - Touch events mirror mouse events but use `e.touches[0]`
> - Keyboard input: track pressed keys in an object, check every frame
> - Circle hit detection: `distance < radius` (Pythagorean theorem)
> - Circle-circle collision: `distance < radiusA + radiusB`
> - AABB collision: four overlap checks on X and Y axes
> - Drag = mousedown (start + offset) → mousemove (update) → mouseup (stop)
> - Cursor styles: `canvas.style.cursor = 'pointer'`
> - Zoom/pan: `ctx.translate()` + `ctx.scale()` with wheel events
> - Canvas can be used to build complete UI elements like buttons and color pickers

## Figures

```html figure=event-listener
<svg viewBox="0 0 360 172" role="img" aria-label="The browser sends a click event to the listener function in your code, which then knows the user clicked at x=150, y=80">
  <defs>
    <marker id="event-listener-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-note" x="85" y="16" text-anchor="middle">Your code</text>
  <text class="fig-note" x="270" y="16" text-anchor="middle">The browser</text>
  <rect class="fig-box fig-focus" x="20" y="26" width="130" height="52" rx="3"/>
  <text class="fig-text" x="85" y="48" text-anchor="middle">listener</text>
  <text class="fig-text" x="85" y="64" text-anchor="middle">function</text>
  <rect class="fig-box" x="200" y="26" width="140" height="52" rx="3"/>
  <text class="fig-text" x="270" y="48" text-anchor="middle">"click" event</text>
  <text class="fig-text" x="270" y="64" text-anchor="middle">happened!</text>
  <path class="fig-line" d="M200 52 H152" marker-end="url(#event-listener-arrow)"/>
  <path class="fig-line" d="M85 78 V104" marker-end="url(#event-listener-arrow)"/>
  <text class="fig-text" x="85" y="124" text-anchor="middle">"Oh! The user</text>
  <text class="fig-text" x="85" y="140" text-anchor="middle">clicked at</text>
  <text class="fig-text" x="85" y="156" text-anchor="middle">x=150, y=80"</text>
</svg>
```

```html figure=coordinate-systems
<svg viewBox="0 0 360 296" role="img" aria-label="Three nested rectangles: the page, measured by e.pageX and e.pageY; inside it the visible viewport, measured by e.clientX and e.clientY; and inside that the canvas, with its own (0,0) at its top-left corner and a click point inside it">
  <defs>
    <marker id="coordinate-systems-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-text" x="10" y="14" text-anchor="start">Page coordinates (e.pageX, e.pageY)</text>
  <rect class="fig-line" x="10" y="22" width="340" height="264" rx="3"/>
  <text class="fig-note" x="20" y="42" text-anchor="start">The whole page (may be scrolled)</text>
  <text class="fig-text" x="34" y="68" text-anchor="start">Client coordinates</text>
  <text class="fig-text" x="34" y="83" text-anchor="start">(e.clientX, e.clientY)</text>
  <rect class="fig-line" x="34" y="92" width="280" height="180" rx="3"/>
  <text class="fig-note" x="44" y="110" text-anchor="start">Visible viewport</text>
  <rect class="fig-box fig-focus" x="64" y="124" width="124" height="116"/>
  <circle class="fig-arrowhead" cx="64" cy="124" r="3"/>
  <text class="fig-text" x="74" y="144" text-anchor="start">CANVAS</text>
  <text class="fig-text" x="74" y="160" text-anchor="start">(0,0)</text>
  <circle class="fig-arrowhead" cx="118" cy="204" r="3"/>
  <text class="fig-text" x="127" y="208" text-anchor="start">click</text>
  <path class="fig-line" d="M214 178 H191" marker-end="url(#coordinate-systems-arrow)"/>
  <text class="fig-text" x="219" y="182" text-anchor="start">Canvas coords</text>
</svg>
```

```html figure=distance
<svg viewBox="0 0 360 204" role="img" aria-label="A right triangle. The sloping side runs from the circle center to the click point and is the distance. The flat side is dx = cx - circle.x and the upright side is dy = cy - circle.y">
  <path class="fig-line" d="M40 150 H200"/>
  <path class="fig-line" d="M200 150 V40"/>
  <path class="fig-line" d="M190 150 V140 H200"/>
  <path class="fig-line fig-focus" d="M40 150 L200 40" stroke-width="2"/>
  <circle class="fig-box fig-focus" cx="40" cy="150" r="4"/>
  <circle class="fig-box fig-focus" cx="200" cy="40" r="4"/>
  <text class="fig-text" x="200" y="24" text-anchor="middle">click point (cx, cy)</text>
  <text class="fig-text" x="106" y="86" text-anchor="end">distance</text>
  <text class="fig-text" x="210" y="100" text-anchor="start">dy = cy - circle.y</text>
  <text class="fig-text" x="120" y="168" text-anchor="start">dx = cx - circle.x</text>
  <text class="fig-text" x="10" y="180" text-anchor="start">circle center</text>
  <text class="fig-text" x="10" y="195" text-anchor="start">(circle.x, circle.y)</text>
</svg>
```

```html figure=circle-collision
<svg viewBox="0 0 360 172" role="img" aria-label="Circle A with radius 30 and circle B with radius 20, apart from each other. A line joins their centers, and its length is dist">
  <defs>
    <marker id="circle-collision-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-text" x="80" y="16" text-anchor="middle">Circle A (r=30)</text>
  <text class="fig-text" x="270" y="16" text-anchor="middle">Circle B (r=20)</text>
  <circle class="fig-box" cx="80" cy="82" r="45"/>
  <circle class="fig-box" cx="270" cy="82" r="30"/>
  <path class="fig-line fig-focus" d="M80 82 H270" stroke-width="2"/>
  <circle class="fig-arrowhead" cx="80" cy="82" r="3"/>
  <circle class="fig-arrowhead" cx="270" cy="82" r="3"/>
  <text class="fig-text" x="80" y="68" text-anchor="middle">A</text>
  <text class="fig-text" x="270" y="68" text-anchor="middle">B</text>
  <text class="fig-text" x="182" y="74" text-anchor="middle">distance</text>
  <path class="fig-line" d="M80 82 V146" stroke-dasharray="3 3"/>
  <path class="fig-line" d="M270 82 V146" stroke-dasharray="3 3"/>
  <path class="fig-line" d="M83 142 H267" marker-start="url(#circle-collision-arrow)" marker-end="url(#circle-collision-arrow)"/>
  <text class="fig-text" x="175" y="160" text-anchor="middle">dist</text>
</svg>
```

```html figure=aabb-boxes
<svg viewBox="0 0 360 138" role="img" aria-label="Two rectangles, Box A and Box B. Each has its top-left corner at x, y; its right edge is at x plus width and its bottom edge is at y plus height">
  <text class="fig-note" x="30" y="16" text-anchor="start">Box A</text>
  <text class="fig-note" x="200" y="16" text-anchor="start">Box B</text>
  <rect class="fig-box" x="30" y="26" width="110" height="76"/>
  <rect class="fig-box" x="200" y="26" width="110" height="76"/>
  <circle class="fig-arrowhead" cx="30" cy="26" r="3"/>
  <circle class="fig-arrowhead" cx="200" cy="26" r="3"/>
  <text class="fig-text" x="40" y="46" text-anchor="start">Ax, Ay</text>
  <text class="fig-text" x="210" y="46" text-anchor="start">Bx, By</text>
  <path class="fig-line fig-focus" d="M140 26 V102" stroke-width="2"/>
  <path class="fig-line fig-focus" d="M310 26 V102" stroke-width="2"/>
  <text class="fig-text" x="146" y="68" text-anchor="start">Ax+Aw</text>
  <text class="fig-text" x="316" y="68" text-anchor="start">Bx+Bw</text>
  <path class="fig-line fig-focus" d="M30 102 H140" stroke-width="2"/>
  <path class="fig-line fig-focus" d="M200 102 H310" stroke-width="2"/>
  <text class="fig-text" x="85" y="122" text-anchor="middle">Ay+Ah</text>
  <text class="fig-text" x="255" y="122" text-anchor="middle">By+Bh</text>
</svg>
```

```html figure=drag-offset
<svg viewBox="0 0 360 164" role="img" aria-label="A box with a click point inside it. A dashed line from the box's top-left corner to the click point is the offset: click minus box position">
  <defs>
    <marker id="drag-offset-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <rect class="fig-box" x="40" y="16" width="170" height="100"/>
  <text class="fig-text" x="200" y="36" text-anchor="end">BOX</text>
  <path class="fig-line fig-focus" d="M40 16 L130 80" stroke-dasharray="4 3"/>
  <circle class="fig-arrowhead" cx="40" cy="16" r="3"/>
  <circle class="fig-arrowhead" cx="130" cy="80" r="4"/>
  <path class="fig-line" d="M130 138 V88" marker-end="url(#drag-offset-arrow)"/>
  <text class="fig-text" x="40" y="154" text-anchor="start">offset = click - box position</text>
</svg>
```

```html figure=zoom-pan
<svg viewBox="0 0 360 156" role="img" aria-label="Two views of the same grid of dots. Without a transform all the dots are visible and small. After zooming in with translate and scale, fewer dots fit and each one is bigger">
  <defs>
    <marker id="zoom-pan-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <text class="fig-note" x="80" y="16" text-anchor="middle">Without transform:</text>
  <text class="fig-note" x="280" y="16" text-anchor="middle">With translate + scale:</text>
  <rect class="fig-box" x="10" y="26" width="140" height="100"/>
  <rect class="fig-box" x="210" y="26" width="140" height="100"/>
  <circle class="fig-arrowhead" cx="27" cy="46" r="2.5"/><circle class="fig-arrowhead" cx="48" cy="46" r="2.5"/><circle class="fig-arrowhead" cx="69" cy="46" r="2.5"/><circle class="fig-arrowhead" cx="90" cy="46" r="2.5"/><circle class="fig-arrowhead" cx="111" cy="46" r="2.5"/><circle class="fig-arrowhead" cx="132" cy="46" r="2.5"/>
  <circle class="fig-arrowhead" cx="27" cy="66" r="2.5"/><circle class="fig-arrowhead" cx="48" cy="66" r="2.5"/><circle class="fig-arrowhead" cx="69" cy="66" r="2.5"/><circle class="fig-arrowhead" cx="90" cy="66" r="2.5"/><circle class="fig-arrowhead" cx="111" cy="66" r="2.5"/><circle class="fig-arrowhead" cx="132" cy="66" r="2.5"/>
  <circle class="fig-arrowhead" cx="27" cy="86" r="2.5"/><circle class="fig-arrowhead" cx="48" cy="86" r="2.5"/><circle class="fig-arrowhead" cx="69" cy="86" r="2.5"/><circle class="fig-arrowhead" cx="90" cy="86" r="2.5"/><circle class="fig-arrowhead" cx="111" cy="86" r="2.5"/><circle class="fig-arrowhead" cx="132" cy="86" r="2.5"/>
  <circle class="fig-arrowhead" cx="27" cy="106" r="2.5"/><circle class="fig-arrowhead" cx="48" cy="106" r="2.5"/><circle class="fig-arrowhead" cx="69" cy="106" r="2.5"/><circle class="fig-arrowhead" cx="90" cy="106" r="2.5"/><circle class="fig-arrowhead" cx="111" cy="106" r="2.5"/><circle class="fig-arrowhead" cx="132" cy="106" r="2.5"/>
  <circle class="fig-arrowhead" cx="233" cy="46" r="3.75"/><circle class="fig-arrowhead" cx="264.5" cy="46" r="3.75"/><circle class="fig-arrowhead" cx="296" cy="46" r="3.75"/><circle class="fig-arrowhead" cx="327.5" cy="46" r="3.75"/>
  <circle class="fig-arrowhead" cx="233" cy="76" r="3.75"/><circle class="fig-arrowhead" cx="264.5" cy="76" r="3.75"/><circle class="fig-arrowhead" cx="296" cy="76" r="3.75"/><circle class="fig-arrowhead" cx="327.5" cy="76" r="3.75"/>
  <circle class="fig-arrowhead" cx="233" cy="106" r="3.75"/><circle class="fig-arrowhead" cx="264.5" cy="106" r="3.75"/><circle class="fig-arrowhead" cx="296" cy="106" r="3.75"/><circle class="fig-arrowhead" cx="327.5" cy="106" r="3.75"/>
  <path class="fig-line" d="M156 76 H203" marker-end="url(#zoom-pan-arrow)"/>
  <text class="fig-text" x="180" y="66" text-anchor="middle">zoom in</text>
  <text class="fig-text" x="80" y="146" text-anchor="middle">All dots visible</text>
  <text class="fig-text" x="280" y="146" text-anchor="middle">Fewer dots, bigger</text>
</svg>
```
