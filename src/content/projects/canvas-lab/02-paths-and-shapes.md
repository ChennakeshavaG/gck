---
title: "Paths and shapes"
date: 2026-05-14
description: "Draw any shape you can imagine using paths, arcs and curves."
---

Rectangles are useful for prototyping, but real graphics need triangles, circles and freeform shapes. This lesson introduces the **path system**: Canvas's way of describing any shape.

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

```js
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
