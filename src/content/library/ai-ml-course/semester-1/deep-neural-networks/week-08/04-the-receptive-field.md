---
title: "[Draft] The receptive field: how much of the image one value sees"
date: 2026-12-20
description: "Each layer of a CNN widens the patch of the image that one value depends on. At stride 1 a layer adds its kernel size minus 1; after a pooling layer or a stride, every later layer adds that many times more, and a running number called the jump keeps count."
---

The receptive field of a value in a CNN is the patch of the original image that the value depends on ([How a CNN is built](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/) defines it and draws it growing in one dimension). A value can only respond to what lies inside its receptive field. A value that finds a short edge needs a few pixels; a value that tells a dog on a beach from a dog on a sofa needs a large part of the image. The size of the receptive field at each layer can be worked out exactly from the kernel size and the stride of every layer below it, with one formula and one running number called the jump.

## What the receptive field is

Change a pixel inside a value's receptive field and the value can change; change a pixel outside it and the value stays the same, whatever the pixel holds.

Early layers have small receptive fields and find edges; deep layers have large ones and use context, such as whether there is sand or a sofa behind the dog ([How a CNN is built](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/)). Three things set the size: the kernel size of each layer, the stride of each layer, and pooling.

The size is a trade-off. A value whose receptive field is smaller than an object never sees the whole object, so nothing in its layer can recognise that object as a whole. A larger receptive field gives more context, but every extra pixel of view costs layers, weights or resolution (a stride or a pooling layer shrinks the map).

```figure
grow
Two 3 by 3 convolutions at stride 1 on a 10 by 10 input. The highlighted value of layer 2 reads a 3 by 3 window of layer 1, and that window covers a 5 by 5 patch of the input. The darker value of the window covers only a 3 by 3 patch.
```

Each value of layer 1 multiplies a 3 by 3 patch of the input by the kernel, so it sees 3 by 3 pixels. A value of layer 2 reads a 3 by 3 window of layer 1. The patches of neighbouring layer 1 values start one pixel apart, so the nine patches of the window together cover 5 by 5 pixels.

Two 3 by 3 layers at stride 1 give 5 by 5, not 7 by 7. A value of layer 2 sees 7 by 7 only when the first layer has a stride of 2 (3, then $3 + 2 \times 2 = 7$), as the jump below shows. For the same reason, the receptive field does not double at every layer. At stride 1 it grows by the same amount at each layer; it grows faster only above a stride or a pooling layer.

## At stride 1, each layer adds the kernel size minus 1

When every stride is 1, the receptive field of layer $l$ is that of the layer below plus the kernel size minus 1:

$$
RF_l = RF_{l-1} + (k_l - 1)
$$

Here $RF_l$ is the receptive field of a value of layer $l$, as a width in input pixels (the patch is $RF_l$ by $RF_l$ for square kernels), $RF_{l-1}$ is that of the layer that feeds layer $l$, and $k_l$ is the kernel size of layer $l$. The count starts at the input: a pixel sees only itself, so $RF_0 = 1$, and the first layer gives $1 + (k_1 - 1) = k_1$.

The minus 1 comes from overlap. A value of layer $l$ reads $k_l$ neighbouring values of the layer below. Each of those sees $RF_{l-1}$ pixels, and their patches start one pixel apart, so the last patch starts $k_l - 1$ pixels after the first. Together they cover $RF_{l-1}$ pixels plus that offset. The figure draws this for 3 by 3 kernels.

```figure
why
Why a layer adds the kernel size minus 1. Three values of the layer below, each seeing 3 inputs, start 1 input apart and together cover 5.
```

For four 3 by 3 layers at stride 1:

$$
\begin{aligned}
RF_1 &= 3 \\
RF_2 &= 3 + (3 - 1) = 5 \\
RF_3 &= 5 + (3 - 1) = 7 \\
RF_4 &= 7 + (3 - 1) = 9
\end{aligned}
$$

This agrees with the closed form of [How a CNN is built](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/#fig-field), $1 + L(k - 1)$ for $L$ layers of the same kernel: $1 + 4 \times 2 = 9$. Four 3 by 3 layers give the same 9 by 9 view as one 9 by 9 kernel, with $4 \times 9 = 36$ weights per pair of channels in place of 81. No kernel grows: each layer sees more because it reads values that already cover patches.

The two 3s in $RF_2 = 3 + (3 - 1)$ are different quantities. The first is $RF_1$, the receptive field of the layer below. The second is $k_2$, the kernel size of layer 2. At the next step the first number has become 5, because it is now $RF_2$, while the kernel term stays $3 - 1$ only because every layer here uses a 3 by 3 kernel.

The layers need not share one kernel size. Each layer can have its own, and the term $k_l - 1$ then changes from layer to layer. Padding does not appear in the formula: zeros added at the border change how many values a layer has, not how far each value sees.

## Strides and pooling: the jump

A 2 by 2 pooling layer with stride 2 keeps one value per 2 by 2 block ([Convolution, ReLU and pooling, one step at a time](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/)), so neighbouring values of the pooled map sit 2 input pixels apart. A 3 by 3 convolution on that map reads three neighbours whose patches start 2 pixels apart, so the last patch starts $2 \times 2 = 4$ pixels after the first. The convolution adds 4 to the receptive field where, at stride 1, it would add 2.

The **jump** of a layer, $J_l$, is the distance in input pixels between the patches of two neighbouring values of that layer. The input has $J_0 = 1$, and each layer multiplies the jump by its stride, so the jump is the product of all the strides so far. The full rule tracks both numbers, layer by layer:

$$
\begin{aligned}
RF_l &= RF_{l-1} + (k_l - 1) \times J_{l-1} \\
J_l &= J_{l-1} \times s_l
\end{aligned}
$$

Here $s_l$ is the stride of layer $l$, and the other symbols are as before, starting from $RF_0 = 1$ and $J_0 = 1$. The first line uses the jump of the layer below, $J_{l-1}$, because that is the spacing of the values layer $l$ reads. A layer's own stride sets the spacing of its own outputs, which matters only to the layers above it. When every stride is 1, every jump is 1 and the rule is the one of the last section.

```figure
jump
Three neighbouring values after a pooling layer, at jump 2. Each sees 4 inputs, they start 2 inputs apart, and together they cover 4 + 2 x 2 = 8.
```

The same rule is often written with the product of the earlier strides, $s_1 \times s_2 \times \cdots \times s_{l-1}$, in place of $J_{l-1}$; the two are the same number.

A pooling layer counts as a layer with its own $k$ and $s$: 2 and 2 for 2 by 2 pooling at stride 2. A convolution with stride 2 counts the same way. A 3 by 3 convolution at stride 2 followed by a 3 by 3 convolution gives $3$, then $3 + (3 - 1) \times 2 = 7$, which is how a second layer can see 7 by 7.

### The receptive field of convolution, pooling, convolution, convolution

The stack is a 3 by 3 convolution (stride 1), 2 by 2 max pooling (stride 2), then two more 3 by 3 convolutions (stride 1).

| Layer | $k$, $s$ | Jump below | Receptive field | Jump after |
| --- | --- | --- | --- | --- |
| conv 1 | 3, 1 | 1 | $1 + 2 \times 1 = 3$ | 1 |
| pool | 2, 2 | 1 | $3 + 1 \times 1 = 4$ | 2 |
| conv 2 | 3, 1 | 2 | $4 + 2 \times 2 = 8$ | 2 |
| conv 3 | 3, 1 | 2 | $8 + 2 \times 2 = 12$ | 2 |

```figure
trace
The stack drawn in one dimension on 16 inputs. After the pool, neighbouring values sit 2 inputs apart. The middle value of conv 3 depends on 3 values of conv 2, 5 of the pool, 10 of conv 1 and 12 inputs.
```

The figure traces one value of conv 3 down to the input and counts 12 pixels, the number the formula gives. Without the pooling layer the three convolutions give 3, 5 and 7. With it the receptive field ends at 12, because after the pool each 3 by 3 convolution adds 4 instead of 2. The pooling layer itself adds only 1; what it changes is the jump, so every later layer grows the receptive field twice as fast.

This is one more reason a CNN alternates convolution and pooling. Pooling halves the map, which saves work ([How a CNN is built](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/)), and it also widens the view of every layer above it. How many pooling layers to use depends on how far each value must see, and on how much the map can shrink before too little is left ([Stride, padding and the output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/) gives the sizes).

## Two worked problems

### The receptive field after three 3 by 3 layers and a 5 by 5

Four convolution layers, all at stride 1, have kernels 3 by 3, 3 by 3, 3 by 3 and 5 by 5, so each layer adds $k - 1$.

$$
\begin{aligned}
RF_1 &= 3 \\
RF_2 &= 3 + (3 - 1) = 5 \\
RF_3 &= 5 + (3 - 1) = 7 \\
RF_4 &= 7 + (5 - 1) = 11
\end{aligned}
$$

A value at the output of layer 4 sees 11 by 11 pixels. The 5 by 5 layer adds 4, twice what each 3 by 3 layer adds.

### The receptive field after two convolutions and two poolings

The stack is a 3 by 3 convolution (stride 1), 2 by 2 max pooling (stride 2), a 3 by 3 convolution (stride 1) and 2 by 2 max pooling (stride 2). The question is the receptive field after the second pooling layer.

$$
\begin{aligned}
RF_1 &= 3, & J_1 &= 1 \\
RF_2 &= 3 + (2 - 1) \times 1 = 4, & J_2 &= 1 \times 2 = 2 \\
RF_3 &= 4 + (3 - 1) \times 2 = 8, & J_3 &= 2 \times 1 = 2 \\
RF_4 &= 8 + (2 - 1) \times 2 = 10, & J_4 &= 2 \times 2 = 4
\end{aligned}
$$

A value after the second pooling layer sees 10 by 10 pixels, against 3 by 3 after the first convolution. The jump has reached 4, so a further 3 by 3 convolution would add $(3 - 1) \times 4 = 8$.

```figure
bars
The receptive field after each layer, to scale, with the part each layer adds highlighted. Top: 3, 5, 7, 11 at stride 1. Bottom: 3, 4, 8, 10 with two poolings; the convolution after the first pool adds 4.
```

In the top stack each layer's addition depends only on its own kernel. In the bottom stack the second pooling layer adds 2 where the first added 1, though both are 2 by 2: the second one sits above a jump of 2.

## Why stack small kernels

A stack of small kernels and one large kernel can reach the same receptive field. One 7 by 7 layer sees 7 by 7 pixels; three 3 by 3 layers at stride 1 see 7 by 7 too (3, 5, 7). The large kernel gets there in one layer, and the small ones need three. Most CNNs still use the stack, for two reasons the figure shows: fewer weights and more activations.

```figure
cost
Weights for 64 channels in and out, bias left out. Two 3 by 3 layers cost less than one 5 by 5, and three 3 by 3 layers cost a little over half of one 7 by 7. Each stacked layer also brings its own ReLU.
```

A convolution layer with $C$ input channels and $C$ filters has $k \times k \times C$ weights in each filter, and $C$ filters, so $k^2 C^2$ weights, leaving the biases out ([Counting the parameters of a CNN, layer by layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/) counts them with biases). For $C = 64$, $C^2 = 4{,}096$:

$$
\begin{aligned}
\text{one } 5 \times 5 &= 25 \times 4{,}096 = 102{,}400 \\
\text{two } 3 \times 3 &= 2 \times 9 \times 4{,}096 = 73{,}728 \\
\text{one } 7 \times 7 &= 49 \times 4{,}096 = 200{,}704 \\
\text{three } 3 \times 3 &= 3 \times 9 \times 4{,}096 = 110{,}592
\end{aligned}
$$

Two 3 by 3 layers save $1 - 18/25 = 28$ percent against one 5 by 5, and three save $1 - 27/49$, about 45 percent, against one 7 by 7. The $C^2$ cancels in each ratio, so the savings are the same for any number of channels.

The second reason is the activation. Each stacked layer has its own ReLU, so three layers bend the function three times where one bends it once ([XOR and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/)).

A 7 by 7 kernel can learn a small pattern too, by keeping its outer weights near zero, but it pays 49 weights per pair of channels to do so. For these reasons VGG uses 3 by 3 kernels throughout ([Residual connections, and the CNNs everyone builds on](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/)). A dilated convolution is a third way to widen the view, by spreading a kernel's weights apart; in the rule above it uses its effective kernel size as $k$ ([Dilated convolution](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/05-dilated-convolution/)).

## Build a stack

The demo below starts from the stack of the table: convolution, pooling, convolution, convolution, with a receptive field of 12. The orange square is the patch of a 40 by 40 input that one value of the last layer sees; grey outlines are the patches of the layers below; the table keeps the kernel, stride, jump and receptive field of each layer. Before tapping, work out the receptive field after one more 3 by 3 convolution, then tap conv 3x3 and check. Then clear it, build three 3 by 3 convolutions, and compare with the same three after a pooling layer.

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
  var msg = last ? 'one value sees ' + rf + ' x ' + rf + ' inputs' : 'no layers: a pixel sees itself';
  ctx.fillText(msg, 8, 292);
  if (rf > GN) {
    ctx.font = '13px monospace';
    ctx.fillStyle = DIM;
    ctx.fillText('(wider than this 40 x 40 input)', 8, 310);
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
    ctx.fillText('RF = ' + last.before + ' + (' + last.k + ' - 1) x ' + last.jBefore + ' = ' + last.rf, 8, 460);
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

## What to remember

- The receptive field of a value is the patch of the input that affects it. Early layers have small ones (edges); deep layers have large ones (context).
- At stride 1 each layer adds its kernel size minus 1: three 3 by 3 layers give 3, 5, 7; four give 9. This works only when every stride is 1.
- In general, $RF_l = RF_{l-1} + (k_l - 1) \times J_{l-1}$ and $J_l = J_{l-1} \times s_l$, starting from $RF_0 = 1$ and $J_0 = 1$. The jump is the product of the strides so far.
- A pooling layer counts as a layer ($k = 2$, $s = 2$). It adds little itself, but it doubles the jump, so every later layer grows the receptive field twice as fast: 3, 4, 8, 12 with a pool, against 3, 5, 7 without.
- Two 3 by 3 layers see what one 5 by 5 sees, and three see what one 7 by 7 sees, with 28 and about 45 percent fewer weights and one ReLU per layer.

## Test yourself

1. A stack has a 5 by 5 convolution (stride 1), a 3 by 3 convolution (stride 1), 2 by 2 max pooling (stride 2) and a 3 by 3 convolution (stride 1). Give the receptive field and the jump after each layer.
2. After the two convolutions and two poolings of the second worked problem, a 3 by 3 convolution at stride 1 is added. What is its receptive field?
3. How many 3 by 3 layers at stride 1 give an 11 by 11 receptive field? With 64 channels in and out and no biases, how many weights do they have, against one 11 by 11 layer?
4. "Deep layers see more of the image because their kernels are larger." Say what is wrong with this sentence.
5. A layer must decide whether a bird is in water or in a tree, which depends on what surrounds the bird. Should it have a small or a large receptive field, and does it belong early or deep in the network?
6. Draw from memory three neighbouring values of a layer at jump 1 and at jump 2, and the patch a 3 by 3 kernel above them covers in each case.

> **Answers.**
>
> 1. Conv 5 by 5: $RF = 5$, $J = 1$. Conv 3 by 3: $5 + 2 \times 1 = 7$, $J = 1$. Pool: $7 + 1 \times 1 = 8$, $J = 2$. Conv 3 by 3: $8 + 2 \times 2 = 12$, $J = 2$.
> 2. The receptive field was 10 and the jump 4, so $10 + (3 - 1) \times 4 = 18$, an 18 by 18 patch.
> 3. Each layer adds 2, starting from 1, so $n$ layers give $1 + 2n$, and $1 + 2n = 11$ gives $n = 5$. Their weights are $5 \times 9 \times 4{,}096 = 184{,}320$. One 11 by 11 layer has $121 \times 4{,}096 = 495{,}616$, so the stack uses $45/121$, about 37 percent, of the weights.
> 4. The kernels need not grow at all. With every kernel 3 by 3, each layer still sees more than the one below, because it reads values that already cover patches of the input. Strides and pooling make the growth faster still.
> 5. A large receptive field, so a deep layer: it needs to see the surroundings, which an early layer with a small receptive field cannot.
> 6. At jump 1, three bars of 3 cells, each starting one cell after the last, cover 5 cells together. At jump 2 (after a pooling layer), three bars of 4 cells, each starting two cells after the last, cover $4 + 2 \times 2 = 8$ cells.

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
  <text class="fig-note" x="58" y="146" text-anchor="middle">10 x 10</text>
  <text class="fig-note" x="168" y="146" text-anchor="middle">8 x 8</text>
  <text class="fig-note" x="258" y="146" text-anchor="middle">6 x 6</text>
  <text class="fig-text" x="168" y="162" text-anchor="middle">sees 3 x 3</text>
  <text class="fig-text" x="258" y="162" text-anchor="middle">sees 5 x 5</text>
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
  <text class="fig-text" x="196" y="97">3 + 2 x 1 = 5</text>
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
  <text class="fig-text" x="196" y="97">4 + 2 x 2 = 8</text>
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
  <text class="fig-note" x="8" y="35">one 5 x 5</text>
  <rect class="cost-one" x="88.5" y="22.5" width="76.5" height="18" data-value="102400" data-dim="w"/>
  <text class="fig-text" x="93" y="35">102,400</text>
  <text class="fig-note" x="246" y="35">1 ReLU</text>
  <text class="fig-note" x="8" y="59">two 3 x 3</text>
  <rect class="cost-stack" x="88.5" y="46.5" width="55.1" height="18" data-value="73728" data-dim="w"/>
  <text class="fig-text" x="93" y="59">73,728</text>
  <text class="fig-note" x="246" y="59">2 ReLUs</text>
  <text class="fig-text" x="8" y="87">RF 7</text>
  <text class="fig-note" x="8" y="107">one 7 x 7</text>
  <rect class="cost-one" x="88.5" y="94.5" width="150" height="18" data-value="200704" data-dim="w"/>
  <text class="fig-text" x="93" y="107">200,704</text>
  <text class="fig-note" x="246" y="107">1 ReLU</text>
  <text class="fig-note" x="8" y="131">three 3 x 3</text>
  <rect class="cost-stack" x="88.5" y="118.5" width="82.7" height="18" data-value="110592" data-dim="w"/>
  <text class="fig-text" x="93" y="131">110,592</text>
  <text class="fig-note" x="246" y="131">3 ReLUs</text>
</svg>
```
