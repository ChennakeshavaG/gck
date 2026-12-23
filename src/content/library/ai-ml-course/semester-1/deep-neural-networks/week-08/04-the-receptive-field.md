---
title: "The receptive field: how much of the image one value sees"
date: 2026-12-20
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "How large a patch of the input one value of a CNN depends on, counted from kernel sizes and strides, and why most CNNs stack small kernels."
---

A value that finds a short edge needs only a few pixels. A value that tells a dog on a beach from a dog on a sofa needs a large part of the image. The question is: how many pixels of the original image does a single value at a given layer actually depend on?

The **receptive field** of a value in a CNN is the patch of the original image that the value depends on. Change any pixel inside that patch, and the value can change. Change any pixel outside it, and the value stays the same, no matter what the pixel holds. This holds for [convolution, ReLU, and pooling layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/).

You can work out the size exactly from the kernel size and stride of every layer up to that point. Pooling counts as a layer with its own kernel size and stride.

Early layers have small receptive fields: they find edges. Deep layers have large ones: they see context, such as sand or a sofa behind the dog. That creates a trade-off. If the receptive field is smaller than an object, no value of that layer sees the whole object, so none can recognise it as a whole. A larger receptive field brings more context, but costs more layers, more weights, or less resolution (stride and pooling shrink the map).

## How the receptive field grows

Take two 3 by 3 convolutions, both at stride 1, no padding. A 10 by 10 input produces an 8 by 8 layer 1, then a 6 by 6 layer 2.

```figure
grow
Two convolutions at stride 1 on a 10 by 10 input. One value of layer 2 reads a 3 by 3 window of layer 1, which covers 5 by 5 of the input. The darker value of that window covers only 3 by 3.
```

A single value of layer 1 multiplies a 3 by 3 patch of the input by the kernel, so it sees 3 by 3 pixels. A value of layer 2 reads nine neighbouring layer 1 values. Because [convolution at stride 1](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/) slides the kernel one pixel at a time, those nine patches start one pixel apart. They overlap heavily. Together they cover a 5 by 5 patch of the input.

Two common mistakes to avoid. First, two 3 by 3 layers at stride 1 see 5 by 5, not 7 by 7. Reaching 7 by 7 would need, for example, a stride of 2 in the first layer (worked out below). Second, the receptive field does not double per layer. With every stride equal to 1 and equal kernels, it grows by the same amount each layer. It grows faster only above a layer whose stride is larger than 1, pooling included.

## Every stride 1: each layer adds the kernel size minus 1

When every stride so far is 1, the receptive field follows a simple rule:

$$
RF_l = RF_{l-1} + (k_l - 1)
$$

$RF_l$ is the receptive field of a value of layer $l$, measured as a width in input pixels, and $RF_{l-1}$ is that of the layer below. When kernels and strides are the same in both directions, the patch is $RF_l$ by $RF_l$. $k_l$ is the kernel size of layer $l$. The starting point is the input itself: a pixel sees only itself, so $RF_0 = 1$. That makes the first layer's receptive field $1 + (k_1 - 1) = k_1$, which is exactly the kernel size.

Why $k_l - 1$ and not $k_l$? Because the patches overlap. Layer $l$ reads $k_l$ neighbours in a row. Each of those neighbours covers $RF_{l-1}$ input pixels, and their patches start 1 pixel apart (because every stride below is 1). The last one starts $k_l - 1$ pixels after the first. So the total reach is $RF_{l-1} + (k_l - 1)$.

```figure
why
Three neighbouring values at stride 1, each seeing 3 inputs, starting 1 input apart. Together they cover 3 plus 2 times 1, which is 5.
```

Here is what that gives for four 3 by 3 layers, all at stride 1:

$$
\begin{aligned}
RF_1 &= 3 \\
RF_2 &= 3 + (3 - 1) = 5 \\
RF_3 &= 5 + (3 - 1) = 7 \\
RF_4 &= 7 + (3 - 1) = 9
\end{aligned}
$$

Each layer adds 2. With $L$ layers of the same kernel $k$, all at stride 1, the [closed form](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/#fig-field) is $1 + L(k - 1)$. Here that is $1 + 4 \times 2 = 9$. For 3 by 3 kernels in particular: $2L + 1$.

A few questions worth pausing on:

Does the receptive field grow because the kernel grows? No. Every kernel stays 3 by 3. Each layer reads values that already cover patches of the input, so the view widens even though the kernel does not.

The two 3s in $RF_2 = 3 + (3 - 1)$, are they the same thing? No. The first 3 is $RF_1$, the receptive field of the layer below. The second 3 is $k_2$, the kernel size of layer 2. At the next step, the first number becomes 5 ($RF_2$), but the kernel term is still $3 - 1$ because layer 3 also uses a 3 by 3 kernel.

Must every layer have the same kernel size? No. The formula works layer by layer. When kernel sizes differ, $k_l - 1$ changes from one layer to the next.

Two more details. Padding does not appear in the formula: zeros at the border change how many values a layer produces, not how far each value sees. Near the border, part of the patch falls on the padding zeros, but the size of the patch is the same. And [ReLU](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) acts on one value at a time, so it adds nothing to the receptive field. The same goes for a [1 by 1 convolution](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/) at stride 1: $k - 1 = 0$.

### Three 3 by 3 layers, then a 5 by 5

What does a value of layer 4 see when the kernels are 3, 3, 3, 5, all at stride 1?

$$
\begin{aligned}
RF_1 &= 3 \\
RF_2 &= 3 + (3 - 1) = 5 \\
RF_3 &= 5 + (3 - 1) = 7 \\
RF_4 &= 7 + (5 - 1) = 11
\end{aligned}
$$

An 11 by 11 patch of the input. The 5 by 5 layer adds 4, twice what a 3 by 3 layer adds.

## Strides and pooling: the jump

When a layer below has a stride larger than 1, the formula above stops working. Consider a [2 by 2 max pooling layer at stride 2](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/): one value is kept per 2 by 2 block, so neighbouring pooled values sit 2 input pixels apart, not 1. A 3 by 3 convolution on that map reads three neighbours whose patches start 2 pixels apart, not 1. The last one starts $2 \times 2 = 4$ pixels after the first, so the layer adds 4, where at stride 1 it would have added 2.

The quantity that tracks this spacing is the **jump**. The jump of layer $l$, written $J_l$, is the distance in input pixels between the patches of two neighbouring values of that layer. The input has $J_0 = 1$. Each layer multiplies the jump by its own stride, so the jump is the product of all strides up to that layer.

```figure
jump
Three neighbouring values at jump 2, after a pooling layer. Each sees 4 inputs, starting 2 inputs apart. Together they cover 4 plus 2 times 2, which is 8.
```

The general rule, for any combination of kernel sizes and strides:

$$
\begin{aligned}
RF_l &= RF_{l-1}
      + (k_l - 1) \times J_{l-1} \\
J_l &= J_{l-1} \times s_l
\end{aligned}
$$

$s_l$ is the stride of layer $l$. Both start from $RF_0 = 1$, $J_0 = 1$.

The receptive-field line uses the jump of the layer below, $J_{l-1}$. That is the spacing of the values that layer $l$ reads. A layer's own stride spaces its own outputs, so it matters only to layers above. A common mistake is to use a layer's own stride in its own receptive-field calculation.

When every stride is 1, every jump is 1, and the formula reduces to the simpler rule from before. You can also write $J_{l-1}$ as $s_1 \times s_2 \times \cdots \times s_{l-1}$. It gives the same number.

Pooling is treated as a layer with its own $k$ and $s$. For 2 by 2 pooling at stride 2, $k = 2$ and $s = 2$. A convolution with stride 2 is counted the same way.

A small case to build intuition: a 3 by 3 convolution at stride 2, followed by a 3 by 3 convolution at stride 1. The first layer gives $RF_1 = 3$, $J_1 = 2$. Then $RF_2 = 3 + (3 - 1) \times 2 = 7$, $J_2 = 2$. That is how a second layer can already see 7 by 7.

One edge case: when a layer's stride is larger than its kernel, some pixels inside the patch of a later value may never be read. The formula then gives the span from first to last pixel, not the number of pixels that actually contribute.

### Convolution, pooling, convolution, convolution

A common pattern: 3 by 3 conv (stride 1), 2 by 2 max pool (stride 2), 3 by 3 conv (stride 1), 3 by 3 conv (stride 1).

| Layer | k, s | RF | J after |
|-------|------|----|---------|
| conv 1 | 3, 1 | 3 | 1 |
| pool | 2, 2 | 4 | 2 |
| conv 2 | 3, 1 | 8 | 2 |
| conv 3 | 3, 1 | 12 | 2 |

For conv 1: $RF = 1 + 2 \times 1 = 3$, jump stays 1. The pool adds $(2 - 1) \times 1 = 1$, reaching 4, and doubles the jump to 2. Conv 2 adds $(3 - 1) \times 2 = 4$, reaching 8. Conv 3 adds another 4, reaching 12.

```figure
trace
The same stack drawn in one dimension: 16 inputs, 14 values after conv 1, 7 after pooling, 5 after conv 2, 3 after conv 3. The middle value of conv 3 depends on 3 values of conv 2, 5 of the pool, 10 of conv 1, and 12 inputs.
```

Without the pool, three convolutions at stride 1 would give 3, 5, 7. With it: 3, 4, 8, 12. The pool itself adds only 1 to the receptive field. What it changes is the jump: from 1 to 2. After that, every 3 by 3 convolution adds $(3 - 1) \times 2 = 4$ instead of 2. Every later layer grows twice as fast as it would without the pool.

That gives one more reason for alternating convolution and pooling: the [halved map saves computation](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/), and every layer above the pool gets a wider view of the input. How many poolings to use depends on how far a value must see, and [how far the map can shrink](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/) before too little spatial information is left.

### Two convolutions, two poolings

3 by 3 conv (stride 1), 2 by 2 max pool (stride 2), 3 by 3 conv (stride 1), 2 by 2 max pool (stride 2). What is the receptive field after the second pool?

$$
\begin{aligned}
RF_1 &= 3 \\
J_1 &= 1 \\[6pt]
RF_2 &= 3 + (2 - 1) \times 1 = 4 \\
J_2 &= 1 \times 2 = 2 \\[6pt]
RF_3 &= 4 + (3 - 1) \times 2 = 8 \\
J_3 &= 2 \times 1 = 2 \\[6pt]
RF_4 &= 8 + (2 - 1) \times 2 = 10 \\
J_4 &= 2 \times 2 = 4
\end{aligned}
$$

A 10 by 10 patch, up from 3 by 3 after the first convolution. The jump is now 4, so a further 3 by 3 convolution would add $(3 - 1) \times 4 = 8$.

Notice something in the lower half of the figure below: the second pool adds 2 to the receptive field, while the first pool added only 1. Both are 2 by 2 at stride 2. The difference is that the second pool sits above a jump of 2, so its $(k - 1) \times J$ term is $(2 - 1) \times 2 = 2$ instead of $(2 - 1) \times 1 = 1$.

```figure
bars
Receptive field after each layer, drawn as bars to scale. Top: kernels 3, 3, 3, 5 at stride 1, giving 3, 5, 7, 11. Each addition depends only on the kernel. Bottom: conv 3, pool 2, conv 3, pool 2, giving 3, 4, 8, 10. After the first pool, each layer adds twice what it would at stride 1.
```

In the top half, where every stride is 1, the amount added depends only on the layer's own kernel. In the bottom half, the jump amplifies every addition after the first pool.

## Build a stack yourself

The demo below lets you stack up to 6 layers and see the result. The convolutions it adds have stride 1, and the 2 by 2 pool has stride 2. It starts with the conv, pool, conv, conv stack from the table above, giving a receptive field of 12. The orange square shows the patch of a 40 by 40 input that one value of the last layer sees. Grey outlines show the patches of the layers below. The table lists the kernel size, stride, jump, and receptive field of each layer, with the last step written out underneath.

Before you tap anything, predict: if you add one more 3 by 3 convolution, what will the receptive field be?

```js canvas title="Build a stack and watch the receptive field" size=340x600 hide-code
// Build a stack of layers and watch the receptive field grow. Each button
// adds a layer at the top of the stack. The grid is a 40 x 40 input; the
// orange square is the patch one value of the last layer sees, and the
// grey outlines are the patches of the layers below it.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', ORANGE = '#f2a65a', OFF = '#4a4e5c', GRIDLINE = '#2c2f3a';
var GN = 40, CELL = 6, GX = 50, GY = 30;     // the input grid
var MAX = 6;                                  // the most layers the table shows
var EXAMPLE = [['conv 3x3', 3, 1], ['pool 2x2', 2, 2], ['conv 3x3', 3, 1], ['conv 3x3', 3, 1]];
var stack = [];
function example() { stack = EXAMPLE.slice(); }
example();
//
// Walk up the stack with RF_l = RF_(l-1) + (k - 1) x J_(l-1) and J_l = J_(l-1) x s.
function walk() {
  var rf = 1, j = 1, rows = [];
  stack.forEach(function (layer) {
    var k = layer[1], s = layer[2];
    var before = rf, jBefore = j;
    rf = rf + (k - 1) * j;
    j = j * s;
    rows.push({ name: layer[0], k: k, s: s, j: j, rf: rf, before: before, jBefore: jBefore });
  });
  return rows;
}
//
// The buttons, in two rows under the table.
var BW = 104, BH = 56;   // 56 units shows as about 45 px on a 320 px screen
var buttons = [
  { x: 8, y: 470, text: 'conv 3x3', add: ['conv 3x3', 3, 1] },
  { x: 118, y: 470, text: 'conv 5x5', add: ['conv 5x5', 5, 1] },
  { x: 228, y: 470, text: 'pool 2x2', add: ['pool 2x2', 2, 2] },
  { x: 8, y: 534, text: 'undo', act: function () { stack.pop(); } },
  { x: 118, y: 534, text: 'clear', act: function () { stack = []; } },
  { x: 228, y: 534, text: 'example', act: example }
];
function enabled(b) {
  if (b.add) return stack.length < MAX;
  if (b.text === 'undo' || b.text === 'clear') return stack.length > 0;
  return true;
}
//
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return { x: (p.clientX - rect.left) * (w / rect.width), y: (p.clientY - rect.top) * (h / rect.height) };
}
var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var p = getPos(e);
  var hit = buttons.find(function (b) { return p.x >= b.x && p.x <= b.x + BW && p.y >= b.y && p.y <= b.y + BH; });
  if (!hit) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  if (!enabled(hit)) return;
  if (hit.add) stack.push(hit.add); else hit.act();
  draw();
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
//
// A square of side n input pixels, centred in the grid and cut off at its edge.
function square(n) {
  var left = Math.floor((GN - n) / 2);
  var a = Math.max(0, left), b = Math.min(GN, left + n);
  return { x: GX + a * CELL, y: GY + a * CELL, size: (b - a) * CELL };
}
//
function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('tap a button to add a layer', 8, 18);
  //
  // The input grid, one cell per pixel.
  ctx.strokeStyle = GRIDLINE;
  ctx.lineWidth = 1;
  for (var i = 0; i <= GN; i++) {
    ctx.beginPath();
    ctx.moveTo(GX + i * CELL + 0.5, GY); ctx.lineTo(GX + i * CELL + 0.5, GY + GN * CELL);
    ctx.moveTo(GX, GY + i * CELL + 0.5); ctx.lineTo(GX + GN * CELL, GY + i * CELL + 0.5);
    ctx.stroke();
  }
  var rows = walk();
  // The patches of the earlier layers, as grey outlines.
  rows.forEach(function (row, idx) {
    if (idx === rows.length - 1) return;
    var sq = square(row.rf);
    ctx.strokeStyle = DIM;
    ctx.lineWidth = 1;
    ctx.strokeRect(sq.x + 0.5, sq.y + 0.5, sq.size, sq.size);
  });
  // The patch of the last layer, filled.
  var last = rows[rows.length - 1];
  var rf = last ? last.rf : 1;
  var sq = square(rf);
  ctx.globalAlpha = 0.35;
  ctx.fillStyle = ORANGE;
  ctx.fillRect(sq.x, sq.y, sq.size, sq.size);
  ctx.globalAlpha = 1;
  ctx.strokeStyle = ORANGE;
  ctx.lineWidth = 2;
  ctx.strokeRect(sq.x + 1, sq.y + 1, sq.size - 1, sq.size - 1);
  //
  ctx.font = '14px monospace';
  ctx.fillStyle = TEXT;
  var msg = last ? 'one value sees ' + rf + ' × ' + rf + ' inputs' : 'no layers: a pixel sees itself';
  ctx.fillText(msg, 8, 292);
  if (rf > GN) {
    ctx.font = '13px monospace';
    ctx.fillStyle = DIM;
    ctx.fillText('(wider than this 40 × 40 input)', 8, 310);
  }
  //
  // The running table: kernel, stride, jump after the layer, receptive field.
  var COLS = [8, 128, 168, 216, 276];
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ['layer', 'k', 's', 'jump', 'RF'].forEach(function (t, c) { ctx.fillText(t, COLS[c], 334); });
  rows.forEach(function (row, idx) {
    var y = 354 + idx * 18;
    ctx.fillStyle = idx === rows.length - 1 ? ORANGE : TEXT;
    [row.name, row.k, row.s, row.j, row.rf].forEach(function (t, c) { ctx.fillText(String(t), COLS[c], y); });
  });
  // The step that made the last row.
  if (last) {
    ctx.fillStyle = ORANGE;
    ctx.fillText('RF = ' + last.before + ' + (' + last.k + ' - 1) × ' + last.jBefore + ' = ' + last.rf, 8, 460);
  }
  //
  buttons.forEach(function (b) {
    var on = enabled(b);
    ctx.strokeStyle = on ? DIM : OFF;
    ctx.lineWidth = 1;
    ctx.strokeRect(b.x + 0.5, b.y + 0.5, BW, BH);
    ctx.fillStyle = on ? TEXT : OFF;
    ctx.font = '14px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.text, b.x + BW / 2, b.y + 33);
    ctx.textAlign = 'left';
  });
}
draw();
```

The answer: $12 + 2 \times 2 = 16$. The jump is still 2 (no new pooling), and a 3 by 3 kernel adds $(3 - 1) \times 2 = 4$.

Try clearing the stack and building three 3 by 3 convolutions at stride 1: the receptive field is 7. Then clear again, put a pool first, and add the same three convolutions: 2, 6, 10, 14.

## Why stack small kernels

You can reach the same receptive field in different ways, as long as every stride is 1. One 5 by 5 layer sees the same as two 3 by 3 layers (both give a receptive field of 5). One 7 by 7 layer sees the same as three 3 by 3 layers (both give 7). One 9 by 9 layer matches four 3 by 3 layers.

A larger kernel gets there in fewer layers. Yet most CNNs stack 3 by 3 kernels instead. [VGG](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/) uses 3 by 3 kernels throughout. There are two reasons: fewer weights, and more nonlinearity.

The [weight count](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/) of a convolution layer with $C$ channels in and $C$ filters, leaving out biases, is $k^2 C^2$: each filter has $k \times k \times C$ weights, and there are $C$ filters. With $C = 64$, so $C^2 = 4{,}096$:

$$
\begin{aligned}
\text{one } 5 \times 5
  &= 25 \times 4{,}096 \\
  &= 102{,}400 \\
\text{two } 3 \times 3
  &= 2 \times 9 \times 4{,}096 \\
  &= 73{,}728 \\
\text{one } 7 \times 7
  &= 49 \times 4{,}096 \\
  &= 200{,}704 \\
\text{three } 3 \times 3
  &= 3 \times 9 \times 4{,}096 \\
  &= 110{,}592
\end{aligned}
$$

Two 3 by 3 layers save $1 - 18/25$, which is 28 percent, against one 5 by 5. Three 3 by 3 layers save $1 - 27/49$, about 45 percent, against one 7 by 7. Because $C^2$ appears in every term, it cancels in every ratio: the saving is the same for any $C$, as long as every layer has $C$ channels in and $C$ channels out. Four 3 by 3 layers against one 9 by 9: $4 \times 9 = 36$ weights per pair of channels against 81.

```figure
cost
Weight counts for the same receptive field, drawn as bars to scale, with ReLU counts for each stack. Two 3 by 3 layers have fewer weights and more ReLUs than one 5 by 5. Three 3 by 3 layers have fewer weights and more ReLUs than one 7 by 7.
```

The second reason: each stacked layer is followed by a [ReLU](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/). Three layers bend the function three times; one layer bends it once. More nonlinearity lets the network fit more complex patterns with the same receptive field.

Could a 7 by 7 kernel just learn a small pattern and leave its outer weights near zero? It could. But it still pays for all 49 weights per pair of channels, whether it uses them or not.

Another way to widen the receptive field is [dilated convolution](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/05-dilated-convolution/), where the weights of a kernel are spread apart. The same general rule applies, using the effective kernel size as $k$.

## Symbols

| Symbol | How to read it |
|--------|----------------|
| $RF_l$ | "R F sub l": receptive field of layer l, width in input pixels |
| $J_l$ | "J sub l": jump of layer l, input pixels between neighbouring values |
| $k_l$ | "k sub l": kernel size (or pooling window) of layer l |
| $s_l$ | "s sub l": stride of layer l |
| $L$ | "L": number of layers |
| $C$ | "C": number of channels |

## What to remember

- The receptive field is the patch of the input a value depends on. Early layers: small (edges). Deep layers: large (context).
- Every stride 1: each layer adds $k - 1$. For $L$ stacked 3 by 3 layers the receptive field is $2L + 1$: 3, 5, 7, 9.
- General formula: $RF_l = RF_{l-1} + (k_l - 1) J_{l-1}$, with $J_l = J_{l-1} \times s_l$, starting from $RF_0 = 1$, $J_0 = 1$. The jump is the product of all strides so far. Use the jump of the layer below.
- 2 by 2 pooling at stride 2 is a layer with $k = 2$, $s = 2$. It adds little itself but doubles the jump: receptive fields go 3, 4, 8, 12 with a pool, versus 3, 5, 7 for the same convolutions without it.
- Two 3 by 3 layers see what one 5 by 5 sees; three see what one 7 by 7 sees (at stride 1). That saves 28 and about 45 percent of the weights, with one ReLU per layer instead of one total.

## Test yourself

1. Stack: 5 by 5 conv (stride 1), 3 by 3 conv (stride 1), 2 by 2 max pool (stride 2), 3 by 3 conv (stride 1). What are the receptive field and jump after each layer?

2. Take the stack of two convolutions and two poolings from the worked example (receptive field 10, jump 4). Add a 3 by 3 convolution at stride 1. What is the receptive field now?

3. How many 3 by 3 layers at stride 1 does it take to see 11 by 11? How many weights (at 64 channels in and out, no biases) compared to a single 11 by 11 layer?

4. "Deep layers see more of the image because their kernels are larger." What is wrong with that statement?

5. Is a bird in water or in a tree? The answer depends on the surroundings. Does that need a small or large receptive field, from an early or deep layer?

6. Draw from memory: three neighbouring values at jump 1 and at jump 2, and the patch a 3 by 3 kernel above them covers.

> **Answers.**
>
> 1. $RF = 5$, $J = 1$. Then $5 + 2 \times 1 = 7$, $J = 1$. Then $7 + 1 \times 1 = 8$, $J = 2$. Then $8 + 2 \times 2 = 12$, $J = 2$.
>
> 2. The receptive field was 10 with jump 4. Adding a 3 by 3 at stride 1: $10 + (3 - 1) \times 4 = 18$. So 18 by 18.
>
> 3. $1 + 2L = 11$, so $L = 5$. Five layers: $5 \times 9 \times 4{,}096 = 184{,}320$ weights. One 11 by 11 layer: $121 \times 4{,}096 = 495{,}616$ weights. The five layers use $45/121$, about 37 percent of the weights.
>
> 4. The kernels need not grow. All kernels can be 3 by 3, and each layer still sees more than the one below, because it reads values that already cover patches. Strides and pooling speed the growth further.
>
> 5. Large receptive field, so a deep layer. An early layer with a small receptive field cannot see the surroundings.
>
> 6. Jump 1: three bars of 3 cells, each starting one cell later, covering 5 cells together. Jump 2 (after a convolution and a pooling): three bars of 4 cells, each starting two cells later, covering $4 + 2 \times 2 = 8$ cells.

## Figures

```html figure=grow
<svg viewBox="0 0 300 172" role="img" aria-label="Three grids left to right: a 10 by 10 input, layer 1 of 8 by 8 after a 3 by 3 convolution, and layer 2 of 6 by 6 after a second 3 by 3 convolution, both at stride 1. One value of layer 2 is highlighted. It reads a 3 by 3 window of layer 1, which covers a 5 by 5 patch of the input. One value of that window, darker, covers a 3 by 3 patch of the input.">
  <style>.grow-c { fill: var(--surface); stroke: var(--muted); stroke-width: 0.6; } .grow-f { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 0.6; } .grow-me { fill: var(--accent); fill-opacity: 0.45; stroke: var(--accent); stroke-width: 1.2; } .grow-wire { fill: none; stroke: var(--muted); stroke-width: 0.8; stroke-dasharray: 2 2; }</style>
  <path class="grow-wire" d="M78 48 L148 58 M78 98 L148 88 M178 58 L248 68 M178 88 L248 78"/>
  <g data-count="100">
    <rect class="grow-c" data-item="1" x="8.5" y="28.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="18.5" y="28.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="28.5" y="28.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="38.5" y="28.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="48.5" y="28.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="58.5" y="28.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="68.5" y="28.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="78.5" y="28.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="88.5" y="28.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="98.5" y="28.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="8.5" y="38.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="18.5" y="38.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="28.5" y="38.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="38.5" y="38.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="48.5" y="38.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="58.5" y="38.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="68.5" y="38.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="78.5" y="38.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="88.5" y="38.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="98.5" y="38.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="8.5" y="48.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="18.5" y="48.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="78.5" y="48.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="88.5" y="48.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="98.5" y="48.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="8.5" y="58.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="18.5" y="58.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="78.5" y="58.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="88.5" y="58.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="98.5" y="58.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="8.5" y="68.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="18.5" y="68.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="78.5" y="68.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="88.5" y="68.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="98.5" y="68.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="8.5" y="78.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="18.5" y="78.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="78.5" y="78.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="88.5" y="78.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="98.5" y="78.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="8.5" y="88.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="18.5" y="88.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="78.5" y="88.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="88.5" y="88.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="98.5" y="88.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="8.5" y="98.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="18.5" y="98.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="28.5" y="98.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="38.5" y="98.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="48.5" y="98.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="58.5" y="98.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="68.5" y="98.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="78.5" y="98.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="88.5" y="98.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="98.5" y="98.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="8.5" y="108.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="18.5" y="108.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="28.5" y="108.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="38.5" y="108.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="48.5" y="108.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="58.5" y="108.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="68.5" y="108.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="78.5" y="108.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="88.5" y="108.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="98.5" y="108.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="8.5" y="118.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="18.5" y="118.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="28.5" y="118.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="38.5" y="118.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="48.5" y="118.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="58.5" y="118.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="68.5" y="118.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="78.5" y="118.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="88.5" y="118.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="98.5" y="118.5" width="10" height="10"/>
    <rect class="grow-f" data-item="1" x="58.5" y="48.5" width="10" height="10"/>
    <rect class="grow-f" data-item="1" x="68.5" y="48.5" width="10" height="10"/>
    <rect class="grow-f" data-item="1" x="58.5" y="58.5" width="10" height="10"/>
    <rect class="grow-f" data-item="1" x="68.5" y="58.5" width="10" height="10"/>
    <rect class="grow-f" data-item="1" x="58.5" y="68.5" width="10" height="10"/>
    <rect class="grow-f" data-item="1" x="68.5" y="68.5" width="10" height="10"/>
    <rect class="grow-f" data-item="1" x="28.5" y="78.5" width="10" height="10"/>
    <rect class="grow-f" data-item="1" x="38.5" y="78.5" width="10" height="10"/>
    <rect class="grow-f" data-item="1" x="48.5" y="78.5" width="10" height="10"/>
    <rect class="grow-f" data-item="1" x="58.5" y="78.5" width="10" height="10"/>
    <rect class="grow-f" data-item="1" x="68.5" y="78.5" width="10" height="10"/>
    <rect class="grow-f" data-item="1" x="28.5" y="88.5" width="10" height="10"/>
    <rect class="grow-f" data-item="1" x="38.5" y="88.5" width="10" height="10"/>
    <rect class="grow-f" data-item="1" x="48.5" y="88.5" width="10" height="10"/>
    <rect class="grow-f" data-item="1" x="58.5" y="88.5" width="10" height="10"/>
    <rect class="grow-f" data-item="1" x="68.5" y="88.5" width="10" height="10"/>
    <rect class="grow-me" data-item="1" x="28.5" y="48.5" width="10" height="10"/>
    <rect class="grow-me" data-item="1" x="38.5" y="48.5" width="10" height="10"/>
    <rect class="grow-me" data-item="1" x="48.5" y="48.5" width="10" height="10"/>
    <rect class="grow-me" data-item="1" x="28.5" y="58.5" width="10" height="10"/>
    <rect class="grow-me" data-item="1" x="38.5" y="58.5" width="10" height="10"/>
    <rect class="grow-me" data-item="1" x="48.5" y="58.5" width="10" height="10"/>
    <rect class="grow-me" data-item="1" x="28.5" y="68.5" width="10" height="10"/>
    <rect class="grow-me" data-item="1" x="38.5" y="68.5" width="10" height="10"/>
    <rect class="grow-me" data-item="1" x="48.5" y="68.5" width="10" height="10"/>
  </g>
  <g data-count="64">
    <rect class="grow-c" data-item="1" x="128.5" y="38.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="138.5" y="38.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="148.5" y="38.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="158.5" y="38.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="168.5" y="38.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="178.5" y="38.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="188.5" y="38.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="198.5" y="38.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="128.5" y="48.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="138.5" y="48.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="148.5" y="48.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="158.5" y="48.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="168.5" y="48.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="178.5" y="48.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="188.5" y="48.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="198.5" y="48.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="128.5" y="58.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="138.5" y="58.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="178.5" y="58.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="188.5" y="58.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="198.5" y="58.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="128.5" y="68.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="138.5" y="68.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="178.5" y="68.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="188.5" y="68.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="198.5" y="68.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="128.5" y="78.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="138.5" y="78.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="178.5" y="78.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="188.5" y="78.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="198.5" y="78.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="128.5" y="88.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="138.5" y="88.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="148.5" y="88.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="158.5" y="88.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="168.5" y="88.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="178.5" y="88.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="188.5" y="88.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="198.5" y="88.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="128.5" y="98.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="138.5" y="98.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="148.5" y="98.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="158.5" y="98.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="168.5" y="98.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="178.5" y="98.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="188.5" y="98.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="198.5" y="98.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="128.5" y="108.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="138.5" y="108.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="148.5" y="108.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="158.5" y="108.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="168.5" y="108.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="178.5" y="108.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="188.5" y="108.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="198.5" y="108.5" width="10" height="10"/>
    <rect class="grow-f" data-item="1" x="158.5" y="58.5" width="10" height="10"/>
    <rect class="grow-f" data-item="1" x="168.5" y="58.5" width="10" height="10"/>
    <rect class="grow-f" data-item="1" x="148.5" y="68.5" width="10" height="10"/>
    <rect class="grow-f" data-item="1" x="158.5" y="68.5" width="10" height="10"/>
    <rect class="grow-f" data-item="1" x="168.5" y="68.5" width="10" height="10"/>
    <rect class="grow-f" data-item="1" x="148.5" y="78.5" width="10" height="10"/>
    <rect class="grow-f" data-item="1" x="158.5" y="78.5" width="10" height="10"/>
    <rect class="grow-f" data-item="1" x="168.5" y="78.5" width="10" height="10"/>
    <rect class="grow-me" data-item="1" x="148.5" y="58.5" width="10" height="10"/>
  </g>
  <g data-count="36">
    <rect class="grow-c" data-item="1" x="228.5" y="48.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="238.5" y="48.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="248.5" y="48.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="258.5" y="48.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="268.5" y="48.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="278.5" y="48.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="228.5" y="58.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="238.5" y="58.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="248.5" y="58.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="258.5" y="58.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="268.5" y="58.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="278.5" y="58.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="228.5" y="68.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="238.5" y="68.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="258.5" y="68.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="268.5" y="68.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="278.5" y="68.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="228.5" y="78.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="238.5" y="78.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="248.5" y="78.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="258.5" y="78.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="268.5" y="78.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="278.5" y="78.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="228.5" y="88.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="238.5" y="88.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="248.5" y="88.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="258.5" y="88.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="268.5" y="88.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="278.5" y="88.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="228.5" y="98.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="238.5" y="98.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="248.5" y="98.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="258.5" y="98.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="268.5" y="98.5" width="10" height="10"/>
    <rect class="grow-c" data-item="1" x="278.5" y="98.5" width="10" height="10"/>
    <rect class="grow-me" data-item="1" x="248.5" y="68.5" width="10" height="10"/>
  </g>
  <text class="fig-note" x="58" y="18" text-anchor="middle">input</text>
  <text class="fig-note" x="168" y="18" text-anchor="middle">layer 1</text>
  <text class="fig-text" x="258" y="18" text-anchor="middle">layer 2</text>
  <text class="fig-note" x="58" y="146" text-anchor="middle">10 × 10</text>
  <text class="fig-note" x="168" y="146" text-anchor="middle">8 × 8</text>
  <text class="fig-note" x="258" y="146" text-anchor="middle">6 × 6</text>
  <text class="fig-text" x="168" y="162" text-anchor="middle">sees 3 × 3</text>
  <text class="fig-text" x="258" y="162" text-anchor="middle">sees 5 × 5</text>
</svg>
```

```html figure=why
<svg viewBox="0 0 300 108" role="img" aria-label="Why a layer adds k minus 1. A value reads three values of the layer below, each seeing 3 inputs, starting 1 input apart, so together they cover 3 plus 2 times 1, which is 5 inputs.">
  <style>.why-c { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .why-bar { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .why-all { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1.5; } .why-tick { fill: none; stroke: var(--fg); stroke-width: 1; }</style>
  <text class="fig-text" x="8" y="15">every stride 1</text>
  <g data-count="12">
    <rect class="why-c" data-item="1" x="8.5" y="24.5" width="15" height="15"/>
    <rect class="why-c" data-item="1" x="23.5" y="24.5" width="15" height="15"/>
    <rect class="why-c" data-item="1" x="38.5" y="24.5" width="15" height="15"/>
    <rect class="why-c" data-item="1" x="53.5" y="24.5" width="15" height="15"/>
    <rect class="why-c" data-item="1" x="68.5" y="24.5" width="15" height="15"/>
    <rect class="why-c" data-item="1" x="83.5" y="24.5" width="15" height="15"/>
    <rect class="why-c" data-item="1" x="98.5" y="24.5" width="15" height="15"/>
    <rect class="why-c" data-item="1" x="113.5" y="24.5" width="15" height="15"/>
    <rect class="why-c" data-item="1" x="128.5" y="24.5" width="15" height="15"/>
    <rect class="why-c" data-item="1" x="143.5" y="24.5" width="15" height="15"/>
    <rect class="why-c" data-item="1" x="158.5" y="24.5" width="15" height="15"/>
    <rect class="why-c" data-item="1" x="173.5" y="24.5" width="15" height="15"/>
  </g>
  <text class="fig-note" x="196" y="36">inputs</text>
  <rect class="why-bar" x="53.5" y="47.5" width="45" height="8" rx="2" data-value="3" data-dim="w"/>
  <text class="fig-note" x="196" y="55">each sees 3</text>
  <rect class="why-bar" x="68.5" y="59.5" width="45" height="8" rx="2" data-value="3" data-dim="w"/>
  <text class="fig-note" x="196" y="67">1 apart</text>
  <rect class="why-bar" x="83.5" y="71.5" width="45" height="8" rx="2" data-value="3" data-dim="w"/>
  <rect class="why-all" x="53.5" y="87.5" width="75" height="12" rx="2" data-value="5" data-dim="w"/>
  <text class="fig-text" x="196" y="97">3 + 2 × 1 = 5</text>
</svg>
```

```html figure=jump
<svg viewBox="0 0 300 108" role="img" aria-label="Three neighbouring values at jump 2, after a 2 by 2 pooling layer: each sees 4 inputs and they start 2 inputs apart, so together they cover 4 plus 2 times 2, which is 8 inputs.">
  <style>.jump-c { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .jump-bar { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .jump-all { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1.5; } .jump-tick { fill: none; stroke: var(--fg); stroke-width: 1; }</style>
  <text class="fig-text" x="8" y="15">jump 2, after a pooling layer</text>
  <g data-count="12">
    <rect class="jump-c" data-item="1" x="8.5" y="24.5" width="15" height="15"/>
    <rect class="jump-c" data-item="1" x="23.5" y="24.5" width="15" height="15"/>
    <rect class="jump-c" data-item="1" x="38.5" y="24.5" width="15" height="15"/>
    <rect class="jump-c" data-item="1" x="53.5" y="24.5" width="15" height="15"/>
    <rect class="jump-c" data-item="1" x="68.5" y="24.5" width="15" height="15"/>
    <rect class="jump-c" data-item="1" x="83.5" y="24.5" width="15" height="15"/>
    <rect class="jump-c" data-item="1" x="98.5" y="24.5" width="15" height="15"/>
    <rect class="jump-c" data-item="1" x="113.5" y="24.5" width="15" height="15"/>
    <rect class="jump-c" data-item="1" x="128.5" y="24.5" width="15" height="15"/>
    <rect class="jump-c" data-item="1" x="143.5" y="24.5" width="15" height="15"/>
    <rect class="jump-c" data-item="1" x="158.5" y="24.5" width="15" height="15"/>
    <rect class="jump-c" data-item="1" x="173.5" y="24.5" width="15" height="15"/>
  </g>
  <text class="fig-note" x="196" y="36">inputs</text>
  <rect class="jump-bar" x="38.5" y="47.5" width="60" height="8" rx="2" data-value="4" data-dim="w"/>
  <text class="fig-note" x="196" y="55">each sees 4</text>
  <rect class="jump-bar" x="68.5" y="59.5" width="60" height="8" rx="2" data-value="4" data-dim="w"/>
  <text class="fig-note" x="196" y="67">2 apart</text>
  <rect class="jump-bar" x="98.5" y="71.5" width="60" height="8" rx="2" data-value="4" data-dim="w"/>
  <rect class="jump-all" x="38.5" y="87.5" width="120" height="12" rx="2" data-value="8" data-dim="w"/>
  <text class="fig-text" x="196" y="97">4 + 2 × 2 = 8</text>
</svg>
```

```html figure=trace
<svg viewBox="0 0 300 186" role="img" aria-label="A stack drawn in one dimension: 16 inputs, conv 1 with kernel 3 and stride 1 giving 14 values, a 2 by 2 pool with stride 2 giving 7, conv 2 with kernel 3 giving 5, and conv 3 with kernel 3 giving 3. After the pool, neighbouring values sit 2 inputs apart. The middle value of conv 3 is highlighted with everything it depends on: 3 values of conv 2, 5 of the pool, 10 of conv 1 and 12 inputs. Receptive fields per row: 1, 3, 4, 8 and 12.">
  <style>.trace-c { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .trace-f { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1; } .trace-me { fill: var(--accent); fill-opacity: 0.45; stroke: var(--accent); stroke-width: 1.5; } .trace-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.8; stroke-width: 0.8; }</style>
  <path class="trace-wire" d="M98 50 L86 24 M98 50 L98 24 M98 50 L110 24 M110 50 L98 24 M110 50 L110 24 M110 50 L122 24 M122 50 L110 24 M122 50 L122 24 M122 50 L134 24 M134 50 L122 24 M134 50 L134 24 M134 50 L146 24 M146 50 L134 24 M146 50 L146 24 M146 50 L158 24 M158 50 L146 24 M158 50 L158 24 M158 50 L170 24 M170 50 L158 24 M170 50 L170 24 M170 50 L182 24 M182 50 L170 24 M182 50 L182 24 M182 50 L194 24 M194 50 L182 24 M194 50 L194 24 M194 50 L206 24 M206 50 L194 24 M206 50 L206 24 M206 50 L218 24 M104 88 L98 62 M104 88 L110 62 M128 88 L122 62 M128 88 L134 62 M152 88 L146 62 M152 88 L158 62 M176 88 L170 62 M176 88 L182 62 M200 88 L194 62 M200 88 L206 62 M128 126 L104 100 M128 126 L128 100 M128 126 L152 100 M152 126 L128 100 M152 126 L152 100 M152 126 L176 100 M176 126 L152 100 M176 126 L176 100 M176 126 L200 100 M152 164 L128 138 M152 164 L152 138 M152 164 L176 138"/>
  <g data-count="16">
    <rect class="trace-c" data-item="1" x="56.5" y="12.5" width="12" height="12"/>
    <rect class="trace-c" data-item="1" x="68.5" y="12.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="80.5" y="12.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="92.5" y="12.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="104.5" y="12.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="116.5" y="12.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="128.5" y="12.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="140.5" y="12.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="152.5" y="12.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="164.5" y="12.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="176.5" y="12.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="188.5" y="12.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="200.5" y="12.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="212.5" y="12.5" width="12" height="12"/>
    <rect class="trace-c" data-item="1" x="224.5" y="12.5" width="12" height="12"/>
    <rect class="trace-c" data-item="1" x="236.5" y="12.5" width="12" height="12"/>
  </g>
  <text class="fig-note" x="8" y="22">input</text>
  <text class="fig-text" x="256" y="22">RF 1</text>
  <g data-count="14">
    <rect class="trace-c" data-item="1" x="68.5" y="50.5" width="12" height="12"/>
    <rect class="trace-c" data-item="1" x="80.5" y="50.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="92.5" y="50.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="104.5" y="50.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="116.5" y="50.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="128.5" y="50.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="140.5" y="50.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="152.5" y="50.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="164.5" y="50.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="176.5" y="50.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="188.5" y="50.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="200.5" y="50.5" width="12" height="12"/>
    <rect class="trace-c" data-item="1" x="212.5" y="50.5" width="12" height="12"/>
    <rect class="trace-c" data-item="1" x="224.5" y="50.5" width="12" height="12"/>
  </g>
  <text class="fig-note" x="8" y="60">conv 1</text>
  <text class="fig-note" x="256" y="60">RF 3</text>
  <g data-count="7">
    <rect class="trace-c" data-item="1" x="74.5" y="88.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="98.5" y="88.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="122.5" y="88.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="146.5" y="88.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="170.5" y="88.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="194.5" y="88.5" width="12" height="12"/>
    <rect class="trace-c" data-item="1" x="218.5" y="88.5" width="12" height="12"/>
  </g>
  <text class="fig-note" x="8" y="98">pool</text>
  <text class="fig-note" x="256" y="98">RF 4</text>
  <g data-count="5">
    <rect class="trace-c" data-item="1" x="98.5" y="126.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="122.5" y="126.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="146.5" y="126.5" width="12" height="12"/>
    <rect class="trace-f" data-item="1" x="170.5" y="126.5" width="12" height="12"/>
    <rect class="trace-c" data-item="1" x="194.5" y="126.5" width="12" height="12"/>
  </g>
  <text class="fig-note" x="8" y="136">conv 2</text>
  <text class="fig-note" x="256" y="136">RF 8</text>
  <g data-count="3">
    <rect class="trace-c" data-item="1" x="122.5" y="164.5" width="12" height="12"/>
    <rect class="trace-me" data-item="1" x="146.5" y="164.5" width="12" height="12"/>
    <rect class="trace-c" data-item="1" x="170.5" y="164.5" width="12" height="12"/>
  </g>
  <text class="fig-text" x="8" y="174">conv 3</text>
  <text class="fig-text" x="256" y="174">RF 12</text>
</svg>
```

```html figure=bars
<svg viewBox="0 0 300 226" role="img" aria-label="Receptive field after each layer, drawn as bars to scale. Top, four layers at stride 1, kernels 3, 3, 3 and 5: 3, 5, 7, 11, adding 2, 2 and 4. Bottom, conv 3, pool 2, conv 3, pool 2: 3, 4, 8, 10, adding 1, 4 and 2.">
  <style>.bars-old { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .bars-new { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1; } .bars-fill { stroke: none; } .bars-edge { fill: none; }</style>
  <text class="fig-text" x="8" y="15">all strides 1</text>
  <text class="fig-note" x="8" y="34">conv 3</text>
  <rect class="bars-new bars-fill" x="64.5" y="24.5" width="45" height="12" data-value="3" data-dim="w"/><rect class="bars-new bars-edge" x="64.5" y="24.5" width="45" height="12"/>
  <text class="fig-note" x="115" y="34">3</text>
  <text class="fig-note" x="8" y="54">conv 3</text>
  <rect class="bars-old bars-fill" x="64.5" y="44.5" width="45" height="12" data-value="3" data-dim="w"/><rect class="bars-old bars-edge" x="64.5" y="44.5" width="45" height="12"/>
  <rect class="bars-new bars-fill" x="109.5" y="44.5" width="30" height="12" data-value="2" data-dim="w"/><rect class="bars-new bars-edge" x="109.5" y="44.5" width="30" height="12"/>
  <text class="fig-note" x="145" y="54">5</text>
  <text class="fig-note" x="8" y="74">conv 3</text>
  <rect class="bars-old bars-fill" x="64.5" y="64.5" width="75" height="12" data-value="5" data-dim="w"/><rect class="bars-old bars-edge" x="64.5" y="64.5" width="75" height="12"/>
  <rect class="bars-new bars-fill" x="139.5" y="64.5" width="30" height="12" data-value="2" data-dim="w"/><rect class="bars-new bars-edge" x="139.5" y="64.5" width="30" height="12"/>
  <text class="fig-note" x="175" y="74">7</text>
  <text class="fig-note" x="8" y="94">conv 5</text>
  <rect class="bars-old bars-fill" x="64.5" y="84.5" width="105" height="12" data-value="7" data-dim="w"/><rect class="bars-old bars-edge" x="64.5" y="84.5" width="105" height="12"/>
  <rect class="bars-new bars-fill" x="169.5" y="84.5" width="60" height="12" data-value="4" data-dim="w"/><rect class="bars-new bars-edge" x="169.5" y="84.5" width="60" height="12"/>
  <text class="fig-text" x="235" y="94">11</text>
  <text class="fig-text" x="8" y="129">two poolings</text>
  <text class="fig-note" x="8" y="148">conv 3</text>
  <rect class="bars-new bars-fill" x="64.5" y="138.5" width="45" height="12" data-value="3" data-dim="w"/><rect class="bars-new bars-edge" x="64.5" y="138.5" width="45" height="12"/>
  <text class="fig-note" x="115" y="148">3</text>
  <text class="fig-note" x="8" y="168">pool 2</text>
  <rect class="bars-old bars-fill" x="64.5" y="158.5" width="45" height="12" data-value="3" data-dim="w"/><rect class="bars-old bars-edge" x="64.5" y="158.5" width="45" height="12"/>
  <rect class="bars-new bars-fill" x="109.5" y="158.5" width="15" height="12" data-value="1" data-dim="w"/><rect class="bars-new bars-edge" x="109.5" y="158.5" width="15" height="12"/>
  <text class="fig-note" x="130" y="168">4</text>
  <text class="fig-note" x="8" y="188">conv 3</text>
  <rect class="bars-old bars-fill" x="64.5" y="178.5" width="60" height="12" data-value="4" data-dim="w"/><rect class="bars-old bars-edge" x="64.5" y="178.5" width="60" height="12"/>
  <rect class="bars-new bars-fill" x="124.5" y="178.5" width="60" height="12" data-value="4" data-dim="w"/><rect class="bars-new bars-edge" x="124.5" y="178.5" width="60" height="12"/>
  <text class="fig-note" x="190" y="188">8</text>
  <text class="fig-note" x="8" y="208">pool 2</text>
  <rect class="bars-old bars-fill" x="64.5" y="198.5" width="120" height="12" data-value="8" data-dim="w"/><rect class="bars-old bars-edge" x="64.5" y="198.5" width="120" height="12"/>
  <rect class="bars-new bars-fill" x="184.5" y="198.5" width="30" height="12" data-value="2" data-dim="w"/><rect class="bars-new bars-edge" x="184.5" y="198.5" width="30" height="12"/>
  <text class="fig-text" x="220" y="208">10</text>
</svg>
```

```html figure=cost
<svg viewBox="0 0 300 150" role="img" aria-label="Weights of a layer stack with 64 channels in and out, bias left out, as bars to scale. For a receptive field of 5: one 5 by 5 layer has 102,400 weights and 1 ReLU; two 3 by 3 layers have 73,728 and 2 ReLUs. For a receptive field of 7: one 7 by 7 layer has 200,704 weights and 1 ReLU; three 3 by 3 layers have 110,592 and 3 ReLUs.">
  <style>.cost-one { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .cost-stack { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1; }</style>
  <text class="fig-text" x="8" y="15">RF 5</text>
  <text class="fig-note" x="8" y="35">one 5 × 5</text>
  <rect class="cost-one" x="88.5" y="22.5" width="76.5" height="18" data-value="102400" data-dim="w"/>
  <text class="fig-text" x="93" y="35">102,400</text>
  <text class="fig-note" x="246" y="35">1 ReLU</text>
  <text class="fig-note" x="8" y="59">two 3 × 3</text>
  <rect class="cost-stack" x="88.5" y="46.5" width="55.1" height="18" data-value="73728" data-dim="w"/>
  <text class="fig-text" x="93" y="59">73,728</text>
  <text class="fig-note" x="246" y="59">2 ReLUs</text>
  <text class="fig-text" x="8" y="87">RF 7</text>
  <text class="fig-note" x="8" y="107">one 7 × 7</text>
  <rect class="cost-one" x="88.5" y="94.5" width="150" height="18" data-value="200704" data-dim="w"/>
  <text class="fig-text" x="93" y="107">200,704</text>
  <text class="fig-note" x="246" y="107">1 ReLU</text>
  <text class="fig-note" x="8" y="131">three 3 × 3</text>
  <rect class="cost-stack" x="88.5" y="118.5" width="82.7" height="18" data-value="110592" data-dim="w"/>
  <text class="fig-text" x="93" y="131">110,592</text>
  <text class="fig-note" x="246" y="131">3 ReLUs</text>
</svg>
```
