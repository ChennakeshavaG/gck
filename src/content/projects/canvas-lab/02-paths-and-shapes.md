---
title: "Paths and shapes"
date: 2026-05-14
description: "Draw any shape you can imagine using paths, arcs and curves."
---

The [first lesson](/projects/canvas-lab/01-basics/) drew rectangles. Rectangles are useful for prototyping, but real graphics need triangles, circles and freeform shapes. This lesson introduces the **path system**: Canvas's way of describing any shape.

## The pen metaphor

Imagine holding an invisible pen over a piece of paper. A path is a list of instructions for that pen.

```text
beginPath()    lift the pen, start fresh
moveTo(x, y)   move without drawing
lineTo(x, y)   draw a line to here
closePath()    draw back to the start
stroke()       now the ink appears
```

> **Key idea:** path commands do not draw anything. They build an invisible outline. Only `fill()` or `stroke()` makes it visible.

## Why beginPath matters

`beginPath()` starts a new path and throws away the old one. Forgetting it is the most common Canvas bug: the second shape is drawn together with the first.

```js canvas title="Two triangles" size=500x240
// Left: outline only. Right: filled.
function triangle(x, y, size) {
  ctx.beginPath();
  ctx.moveTo(x, y - size);
  ctx.lineTo(x + size, y + size);
  ctx.lineTo(x - size, y + size);
  ctx.closePath();
}

ctx.lineWidth = 3;
ctx.strokeStyle = '#7895d8';
triangle(150, 120, 60);
ctx.stroke();

ctx.fillStyle = '#c9a36a';
triangle(350, 120, 60);
ctx.fill();
```

## A path that moves

The same commands, run once per frame, make an animation. Each frame clears the canvas, moves the ball a little, and draws it again. Tap **Pause**, or tap **Edit** and change the speed.

```js canvas title="Bouncing ball" size=500x240
let x = 60, y = 60;
let dx = 3, dy = 2;
const r = 18;

function frame() {
  ctx.clearRect(0, 0, w, h);

  x += dx;
  y += dy;
  if (x < r || x > w - r) dx = -dx;
  if (y < r || y > h - r) dy = -dy;

  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = '#7895d8';
  ctx.fill();

  requestAnimationFrame(frame);
}

frame();
```

Deciding what runs in each frame is a scheduling problem in miniature. The lecture notes on [round-robin scheduling](/library/semester-1/operating-systems/lectures/07-round-robin/) cover the operating system's version of it.

