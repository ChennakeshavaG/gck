---
title: "Blocks"
date: 2026-11-29
description: "Code, text diagrams, figures, the canvas playground and maths."
---

These are the larger things a post can hold. Most are typed as an ordinary code block; the word after the three backticks decides what it becomes. Maths has its own way, between dollar signs.

## Code

A code block shows its language and a Copy word.

```js
// Colours come from the palette, so code follows both themes.
function greet(name) {
  const times = 3;
  return `Hello, ${name}! `.repeat(times);
}
```


## Plain text

A block marked `text` keeps its characters lined up and has no frame. It is for a few lines of plain fixed-width text, such as a calculation whose alignment matters.

```text
lerp(10, 50, 0.3)
  = 10 + (50 - 10) * 0.3
  = 22
```

Do not draw with it. Line characters and slashes are drawn at a different width from letters on a phone, so a picture made of them falls apart. A drawing is a figure, columns are a table, and steps are a list.

## Figure

A figure is drawn for one post, in SVG or HTML, using only the palette. Its code sits at the bottom of the post's own file, under a `## Figures` heading, as a block that starts `html figure=queue`. The post marks the place with a small `figure` block: the name on the first line, the caption after it.

The figure's code has no blank lines, not even inside a script. A blank line would end the figure there and show the rest as text, so the build stops and names the line.

```figure
queue
The life of a process under round-robin.
```


## Canvas playground

A code block whose first line says `js canvas` becomes a live demo. Pause, Run, Reset and Edit are words.

```js canvas title="Bouncing ball" size=500x200
let x = 60, y = 60;
let dx = 3, dy = 2;
const r = 16;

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


After Edit and Done, the code is coloured again. The canvas stays dark in both themes, because demos choose their colours for a dark canvas.

## Maths

A formula is typed in TeX, the usual notation for maths, and is drawn when the site is built.

Inside a sentence, put it between single dollar signs. It sits on the line with the words, tinted like `code`, and is never split over two lines: the prediction is $\hat{y} = w^T x + b$, where $w$ holds the weights and $b$ is the bias.

Keep a formula in a sentence short: a symbol or a small expression. Anything tall, such as a fraction or a sum, goes on its own.

On its own, put it between two lines that hold only `$$`. It becomes a box like an aside, with the formula in the middle.

$$
J(w) = \frac{1}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i)^2
$$

Line breaks inside the `$$` lines are ignored, so a long formula can be typed over several lines. One too wide for the screen scrolls inside its box.

Steps of a derivation line up on the equals sign with `aligned`: an `&` goes before each equals sign, and `\\` ends each step.

$$
\begin{aligned}
\frac{\partial J}{\partial w} &= \frac{2}{n} \sum_{i=1}^{n} \left( \hat{y}_i - y_i \right) x_i \\
w &\leftarrow w - \alpha \, \frac{\partial J}{\partial w}
\end{aligned}
$$

> **In an aside:** both kinds work here too. In the line, $\sigma(z)$ is the sigmoid of $z$, and on its own:
>
> $$
> \sigma(z) = \frac{1}{1 + e^{-z}}
> $$

In a table, a formula can sit in a heading. Headings are set in small capitals, but a formula keeps its own letters, so $z$ stays lower case and $\hat{y}$ keeps its hat.

| Row | $z$ | $\hat{y}$ |
| --- | --- | --- |
| 1 | $-0.5$ | 0 |
| 2 | $1.2$ | 1 |

A price is written `\$5`, so that two of them in a sentence are not read as a formula. A formula that cannot be read stops the build and names the file.

## Figures

```html figure=queue
<svg viewBox="0 0 360 170" role="img" aria-label="Round-robin: a process moves from the ready queue to the CPU, then either finishes or returns to the back of the queue">
  <defs>
    <marker id="queue-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/>
    </marker>
  </defs>
  <rect class="fig-box" x="10" y="30" width="100" height="40" rx="4"/>
  <text class="fig-text" x="60" y="54" text-anchor="middle">Ready queue</text>
  <rect class="fig-box fig-focus" x="140" y="30" width="80" height="40" rx="4"/>
  <text class="fig-text" x="180" y="54" text-anchor="middle">CPU</text>
  <rect class="fig-box" x="260" y="30" width="90" height="40" rx="4"/>
  <text class="fig-text" x="305" y="54" text-anchor="middle">Finished</text>
  <path class="fig-line" d="M110 50 H138" marker-end="url(#queue-arrow)"/>
  <path class="fig-line" d="M220 50 H258" marker-end="url(#queue-arrow)"/>
  <text class="fig-note" x="239" y="24" text-anchor="middle">done</text>
  <path class="fig-line" d="M180 70 V120 H60 V72" marker-end="url(#queue-arrow)"/>
  <text class="fig-note" x="120" y="140" text-anchor="middle">quantum used up: back of the queue</text>
</svg>
```
