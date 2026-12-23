---
title: "Dilated convolution: a wider view for the same weights"
date: 2026-12-20
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Spreading a kernel's weights apart so one layer sees a 5 by 5 or 7 by 7 patch with only nine weights, while the feature map keeps its full size. That is what a network needs when it must label every pixel and still see wide context."
---

## The problem: wider view without shrinking the map

Each value in a feature map depends on a patch of the input called its [receptive field](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/). That patch grows layer by layer. Stride 2 and 2 by 2 pooling make it grow faster, but each of them also halves the [height and width of the map](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/).

For classification, one label for the whole image, halving is affordable. For tasks where every pixel needs its own label, it is not: a halved map no longer says exactly where things are.

What we want is a wider view in one layer, with no extra weights and no smaller map.

## Weights spread apart

A **dilated convolution** (also called **atrous convolution**, from the French "à trous", meaning "with holes") takes the weights of a kernel and places them apart, leaving gaps between them.

Call the pixel under one weight a **tap**. An ordinary 3 by 3 kernel has nine taps on nine neighbouring pixels. A dilated kernel has the same nine taps spread over a larger square, with the pixels in the gaps skipped entirely.

The **dilation rate** $r$ is the step, in pixels, from one tap to the next, both down and across. It is a whole number, 1 or more, and $r - 1$ pixels are left out between two taps.

- $r = 1$: no gap, ordinary convolution.
- $r = 2$: one pixel skipped between neighbouring taps.
- $r = 3$: two pixels skipped between neighbouring taps.

The figure below shows a 3 by 3 kernel at three rates. At rate 1 it spans 3 by 3. At rate 2 it spans 5 by 5. At rate 3 it spans the whole 7 by 7 grid. All three have nine weights.

```figure
rates
A 3 by 3 kernel at rates 1, 2 and 3, spanning 3 by 3, 5 by 5 and 7 by 7, with 9 weights each time.
```

Everything else works the same as in an [ordinary convolution](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/): at each position, the nine weights multiply the nine pixels under the taps, the products and the bias are added, and that gives one value of the output map. Then the kernel moves by the stride.

Notice that stride and dilation rate are two different spacings:

- **Stride** is how far the whole kernel moves between one output and the next.
- **Dilation rate** is how far apart the taps are within one position of the kernel.

In one dimension, with a 3-wide kernel, one output looks like this:

```java
// one output of a 3-wide kernel w at dilation rate r
double out = w[0] * x[i] + w[1] * x[i + r] + w[2] * x[i + 2 * r] + b;
// the stride decides the next i: i + 1 at stride 1, i + 2 at stride 2
```

## Effective kernel size

The **effective kernel size** $k_{eff}$ is the side of the square the taps span. A row of $k$ taps has $k - 1$ steps between them, each $r$ pixels long. The distance from the first tap to the last is $(k - 1)r$, and adding 1 for the first tap's own pixel gives:

$$
\begin{aligned}
k_{eff} &= 1 + (k - 1)\,r \\
&= k + (k - 1)(r - 1)
\end{aligned}
$$

Here $k$ is the kernel size (3 for a 3 by 3 kernel). The two forms give the same number. The second is the one usually printed, and it reads naturally: the kernel's own $k$ pixels, plus $r - 1$ skipped pixels in each of its $k - 1$ gaps. When $r = 1$ there are no skipped pixels and $k_{eff} = k$.

The figure below shows one row of a 3-wide kernel at rate 4. The three weights sit 4 pixels apart, and the row spans $1 + 2 \times 4 = 9$ pixels.

```figure
span
One row of a 3-wide kernel at rate 4, with weights 4 apart, spanning 9 pixels.
```

Another way to see it: a dilated kernel behaves like a $k_{eff}$-wide kernel with zeros in the gaps. Those zeros are the "holes". They are fixed and never changed by training, so they are not parameters. Only the original three weights per row are learned.

Here is a worked table for a 3 by 3 kernel at rates 1 through 4. With $k = 3$ the formula becomes $k_{eff} = 3 + 2(r - 1)$.

| Rate $r$ | $k_{eff}$ | Used |
| --- | --- | --- |
| 1 | $3 + 0 = 3$ | 9 of 9 |
| 2 | $3 + 2 = 5$ | 9 of 25 |
| 3 | $3 + 4 = 7$ | 9 of 49 |
| 4 | $3 + 6 = 9$ | 9 of 81 |

The "used" column counts how many pixels are actually read, out of all pixels in the span. It is always $3 \times 3 = 9$, one per weight. Only the spacing changes.

Rate 2 gives the same 5 by 5 span as an ordinary 5 by 5 kernel, but with 9 weights instead of 25. The formula works for any kernel size: a 5 by 5 kernel at rate 2 gives $k_{eff} = 5 + 4 \times 1 = 9$, a span of 9 by 9, still with only 25 weights.

The effective kernel size is also the receptive field of a single dilated layer on its own input.

Before you try the demo below, predict: at which rate does the span of a 3 by 3 kernel cover a 9 by 9 grid?

```js canvas title="A 3 by 3 kernel at rates 1 to 4" size=340x480 hide-code
// A 3 by 3 kernel at dilation rates 1 to 4 on a 9 by 9 grid. The kernel
// sits at the centre of the grid. Its nine taps (the pixels under its
// weights) are filled; the outline is its span, k_eff by k_eff. The lines
// under the grid work out k_eff, the weights, how many pixels of the span
// are used, and the size of the map on a 9 by 9 input. Tap a rate button.
var N = 9, K = 3;
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', GRID = '#4a4e5c', CELL = '#1d1f27';
var TAP = '#7895d8', SPAN = '#f4d35e';
// Layout, in canvas units.
var C = 30, GX = Math.round((w - N * C) / 2), GY = 34;
var LY = GY + N * C + 24;            // first line of working
var BY = h - 62, BH = 54, BW = 74, BX = [8, 92, 176, 260];
var rate = 2;
function draw() {
  var keff = K + (K - 1) * (rate - 1);
  var mid = (N - 1) / 2, half = (keff - 1) / 2;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'middle';
  ctx.font = '14px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  ctx.fillText('3 by 3 kernel, rate ' + rate, 8, 16);
  // The grid, with the taps filled: rows and columns mid - rate, mid, mid + rate.
  for (var r = 0; r < N; r++) {
    for (var c = 0; c < N; c++) {
      var dr = r - mid, dc = c - mid;
      var tap = Math.abs(dr) <= rate && Math.abs(dc) <= rate && dr % rate === 0 && dc % rate === 0;
      var x = GX + c * C, y = GY + r * C;
      ctx.fillStyle = tap ? TAP : CELL;
      ctx.fillRect(x, y, C, C);
      ctx.strokeStyle = GRID; ctx.lineWidth = 1;
      ctx.strokeRect(x + 0.5, y + 0.5, C - 1, C - 1);
    }
  }
  // The span of the kernel.
  ctx.strokeStyle = SPAN; ctx.lineWidth = 3;
  ctx.strokeRect(GX + (mid - half) * C + 1.5, GY + (mid - half) * C + 1.5, keff * C - 3, keff * C - 3);
  // The working.
  var lines = [
    'k_eff = 3 + 2 × (' + rate + ' − 1) = ' + keff,
    'weights: 9, at every rate',
    'pixels used in the span: 9 of ' + keff * keff,
    'no padding: map ' + (N - keff + 1) + ' by ' + (N - keff + 1),
    'padding ' + rate + ': map ' + N + ' by ' + N + ', full size'
  ];
  ctx.font = '13px monospace'; ctx.textAlign = 'left';
  for (var i = 0; i < lines.length; i++) {
    ctx.fillStyle = i === 0 ? TEXT : DIM;
    ctx.fillText(lines[i], 8, LY + 20 * i);
  }
  // The rate buttons; the chosen one is outlined in the tap colour.
  for (i = 0; i < 4; i++) {
    var on = rate === i + 1;
    ctx.strokeStyle = on ? TAP : DIM; ctx.lineWidth = on ? 3 : 1.5;
    ctx.strokeRect(BX[i] + 1.5, BY + 1.5, BW - 3, BH - 3);
    ctx.fillStyle = on ? TAP : TEXT; ctx.font = '14px monospace'; ctx.textAlign = 'center';
    ctx.fillText('rate ' + (i + 1), BX[i] + BW / 2, BY + BH / 2 + 1);
  }
}
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.changedTouches ? e.changedTouches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var p = getPos(e);
  if (p.y < BY || p.y > BY + BH) return;   // a touch elsewhere still scrolls
  for (var i = 0; i < 4; i++) {
    if (p.x >= BX[i] && p.x <= BX[i] + BW) {
      e.preventDefault();
      rate = i + 1;
      draw();
      return;
    }
  }
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
draw();
```

The answer is rate 4, where $k_{eff} = 9$. Without padding the output map is then 1 by 1. Watch how the fraction of the span that the kernel actually reads falls as the rate rises, from 9 of 9 down to 9 of 81, while the number of weights stays at 9.

## Same weights, wider view

Is the filter still 3 by 3? Yes. With one input channel it has nine weights and one bias. A dilated layer has the same [parameter count](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/) as an ordinary layer with the same kernel size, input channels and number of filters.

Is this the same as the second layer of a stack, where the first layer has already captured the detail? No, that is a different thing. Stacking two ordinary 3 by 3 layers at stride 1 widens the view gradually: 3 by 3 after layer 1, then 5 by 5 after layer 2. A dilated layer gives a wide view at once, in a single layer, the first one included.

```figure
ways
Two ways for one value to depend on a 5-pixel stretch, in one dimension. Left, two stacked ordinary layers. Right, one dilated layer at rate 2.
```

In two dimensions, with one channel all through and biases left out:

- **Stacked:** two layers, 9 weights each, 18 total. Together they read all 25 pixels of the 5 by 5 patch.
- **Dilated:** one layer, 9 weights. Reads 9 of the 25 pixels. The other 16 are skipped: that is the price of the wider view.

Is dilation a way to make the map smaller? No. The aim is a larger receptive field. With the right padding the map keeps its size exactly.

## Output size

The same [output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/) applies, with $k_{eff}$ in place of $k$, because the kernel needs room for its whole span:

$$
O = \left\lfloor
  \frac{n + 2p - k_{eff}}{s}
\right\rfloor + 1
$$

Here $n$ is the input height (or width), $p$ is the padding on each side, $s$ is the stride, $O$ is the output height (or width), and $\lfloor \cdot \rfloor$ means round down.

Worked example: a 32 by 32 map, 3 by 3 kernel, rate 2 (so $k_{eff} = 5$), padding 2, stride 1:

$$
\begin{aligned}
O &= \frac{32 + 4 - 5}{1} + 1 \\
&= 31 + 1 = 32
\end{aligned}
$$

The output is 32 by 32. No resolution lost.

For same padding at stride 1 with an odd $k_{eff}$, the padding that keeps the map the same size is $p = (k_{eff} - 1)/2$. For a 3 by 3 kernel that simplifies to $p = r$: padding 1 at rate 1, padding 2 at rate 2, padding 4 at rate 4.

Without padding, stride 1, the map shrinks by $k_{eff} - 1$ on each side length. That is more than with an ordinary kernel of the same $k$, whenever $r$ is above 1.

One thing to keep clear: padding sets the output size only. It does not change the receptive field. The effective kernel size $k_{eff}$ sets the receptive field, padding or no padding.

## One dilated output by hand

Here is a 7 by 7 input $I$, with the numbers 1 to 16 on every second row and column and zeros between. Rows and columns are numbered from 0.

$$
\begin{bmatrix}
1 & 0 & 2 & 0 & 3 & 0 & 4 \\
0 & 0 & 0 & 0 & 0 & 0 & 0 \\
5 & 0 & 6 & 0 & 7 & 0 & 8 \\
0 & 0 & 0 & 0 & 0 & 0 & 0 \\
9 & 0 & 10 & 0 & 11 & 0 & 12 \\
0 & 0 & 0 & 0 & 0 & 0 & 0 \\
13 & 0 & 14 & 0 & 15 & 0 & 16
\end{bmatrix}
$$

The kernel is 3 by 3, every weight is 1, rate 2, stride 1, no padding, no bias. We want the output at the top left, $O(0,0)$.

Before looking at the figure, predict: which nine pixels does the kernel read when it sits at position (0, 0)?

```figure
sum54
The 7 by 7 input with the nine taps of a 3 by 3 kernel at rate 2 highlighted at the top left, inside a 5 by 5 span. Row sums 6, 18 and 30 give a total of 54.
```

The taps sit 2 apart from (0, 0), so they land on rows 0, 2, 4 and columns 0, 2, 4. Every weight is 1, so the output is the plain sum of those nine pixels:

$$
\begin{aligned}
\text{row 0: } & 1 + 2 + 3 = 6 \\
\text{row 2: } & 5 + 6 + 7 = 18 \\
\text{row 4: } & 9 + 10 + 11 = 30 \\
O(0,0) &= 6 + 18 + 30 = 54
\end{aligned}
$$

The span is 5, so the whole output has size $7 - 5 + 1 = 3$: a 3 by 3 map.

One step to the right, at (0, 1), the taps land on columns 1, 3, 5. In this input every odd column is 0, so that output is 0. The same happens with any odd starting row or column: the zeros in the output come from the zeros in the input, not from the dilation.

What holds for any input: at one position the taps sit on one evenly spaced grid. The pixels between them never enter that output. This leads to the gridding effect discussed below.

## Why spread the weights: wide context, full resolution

An ordinary CNN has a small [receptive field](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/) at first, which grows layer by layer. Early layers find fine detail such as edges; later layers need wider context. Pooling and strided convolution speed the growth and shrink the map.

That is fine for classification, where one label covers the whole image and the exact location of the object does not matter. But **dense prediction** needs an answer for every pixel. The output must be a map as large as the input.

- [Semantic segmentation](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/): a class label for every pixel (road, car, person).
- Depth estimation: how far away each pixel is.

[Object detection](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/#what-a-network-is-asked-to-do-with-an-image) finds objects and draws a box around each. That is not an answer per pixel, but it has a similar need: wide context to recognise the object, fine resolution to place its box exactly. It is often listed alongside dense prediction.

Think of a road scene. To label one pixel "road", a wide area around it must be seen, and the answer must stay at that exact pixel.

Dilated convolution gives both: a large receptive field without pooling or striding, and full resolution kept (with same padding at stride 1).

Sound works the same way, along time. WaveNet, a network that generates speech, uses dilated convolutions along a recording so that each output depends on a long stretch of earlier sound.

For context at several sizes, three dilated 3 by 3 layers with rates 1, 2 and 4 can read the same map side by side, seeing 3, 5 and 9 pixels a side at once.

In practice, ordinary convolutions are used in the first layers, where edges are found. Dilation comes in later layers, widening the view without shrinking the map further. When the finest detail of the input matters little (for example, simple images), dilation can start from the very first layers, giving a wide view from the start without building up over several layers.

## What it costs

At rate 2 or more, a kernel never reads two neighbouring pixels within one output. That means it can miss fine local detail. It cannot see the shape of a pattern only a pixel or two wide, and a thin line can fall between the taps.

```figure
thin
A thin vertical line, one pixel wide, with two neighbouring outputs of a 3 by 3 kernel at rate 2. The first output misses the line. The second has three taps on it.
```

The line is missed by some outputs but not by all. This is acceptable when wide context matters more than the finest detail, and it is the reason dilation is usually kept out of the very first layers.

A related problem is the **gridding effect**. It appears when several layers are stacked with the same rate of 2 or more. Each output then reads only an evenly spaced subset of the inputs in its receptive field, and neighbouring outputs read separate subsets. Every input is still read by some output, but no single output reads them all. The cure is a set of rates that fills the gaps, such as 1, 2, 4, which we work through in the next section.

Memory is worth watching too. The maps stay full size, and the [memory of a layer's output](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/) grows with height times width times channels. Against an ordinary convolution with the same output size, the cost is about the same. But against a strided or pooled design with the same number of channels, each halving avoided keeps 4 times as many values in memory.

## Several dilated layers in a row

From the [receptive-field post](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/), each layer adds $(k_l - 1)J_{l-1}$ to the receptive field, where $J_{l-1}$ is the jump (the product of all strides below). For a dilated layer, $k_{eff}$ replaces $k$:

$$
\begin{aligned}
RF_l &= RF_{l-1} \\
&\quad + (k_{eff,l} - 1)\,J_{l-1}
\end{aligned}
$$

Here $RF_l$ is the receptive field after layer $l$, starting from $RF_0 = 1$, and $k_{eff,l}$ is the effective kernel size of layer $l$. When every stride is 1 the jump stays 1, so each layer simply adds $k_{eff} - 1$.

Worked example: three 3 by 3 layers, all stride 1, with rates 1, 2 and 4. First, each effective kernel size:

$$
\begin{aligned}
k_{eff,1} &= 3 + 2 \times 0 = 3 \\
k_{eff,2} &= 3 + 2 \times 1 = 5 \\
k_{eff,3} &= 3 + 2 \times 3 = 9
\end{aligned}
$$

Then the receptive field, adding one layer at a time:

$$
\begin{aligned}
RF_1 &= 1 + (3 - 1) = 3 \\
RF_2 &= 3 + (5 - 1) = 7 \\
RF_3 &= 7 + (9 - 1) = 15
\end{aligned}
$$

A 15 by 15 patch of the input. Three ordinary 3 by 3 layers at stride 1 would reach only 7 by 7. Both stacks use 27 weights (one channel, no biases).

```figure
stack
Which inputs one value depends on, in one dimension. Top, rates 1, 2 and 4 with no gaps. Bottom, rate 2 twice, with gaps that never fill.
```

In the top half of the figure, rates 1, 2, 4, there are no gaps. Why? Each tap brings in the unbroken patch of the layers below it, and those patches start one rate apart. There is no gap as long as the rate is at most the width of that patch: rate 2 against a patch of 3, rate 4 against a patch of 7, rate 8 against a patch of 15. Doubling from 1 always meets this condition for 3 by 3 kernels at stride 1.

Adding a fourth layer at rate 8 would give $k_{eff} = 17$, and the receptive field would reach $15 + 16 = 31$. With 3 by 3 kernels, stride 1, and rates $1, 2, 4, \dots, 2^{L-1}$, the receptive field after $L$ layers is $2^{L+1} - 1$: exponential growth, while the number of weights grows only in step with $L$. Ordinary 3 by 3 layers at stride 1 give $2L + 1$, adding only 2 per layer. WaveNet also doubles its rates from layer to layer, to reach far back in time with few layers.

In the bottom half of the figure, two layers both at rate 2 show the gridding effect. Every tap lands at an even offset from the centre, so inputs at odd offsets are never read by this output. The receptive-field formula says 9, because it counts the span. But only 5 of those 9 inputs actually reach the output.

The 7 by 7 worked example earlier showed the same thing in two dimensions: one output at $O(0,0)$ read only an evenly spaced subset of its span.

Deeper stacks behave the same way: rates 2 then 4 leave gaps too (both even), span 13, only 7 inputs read. Rates 1 then 4 give span 11, 9 inputs read. Different rates alone are not enough. Doubling from 1 (rates 1, 2, 4, ...) leaves no gaps, for 3 by 3 kernels at stride 1.

## Strided or dilated

Both strided convolution and dilated convolution can stand in for a pooling layer, but they treat the map differently: one shrinks it, the other keeps its size.

| Property | Strided | Dilated |
| --- | --- | --- |
| Output size | smaller | same |
| Receptive field | larger | larger |
| Parameters | as ordinary | as ordinary |
| Map shrunk | yes | no |
| Resolution lost | yes | no |

Here "strided" means stride above 1, and "dilated" means stride 1 with same padding ($p = r$ for a 3 by 3 kernel). "As ordinary" means the same parameter count as an ordinary convolution with the same kernel size, channels and filters. Shrinking the map is also called **downsampling**. Strided convolution is typically used for classification, and dilated convolution for segmentation.

The two grow the [receptive field](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/) in different ways. A strided layer's own field on its input is only its kernel, but it multiplies the jump, so every later layer with a kernel above 1 covers more of the original input. A dilated layer at stride 1 widens its own view directly and leaves the jump alone.

### Worked comparison: 64 by 64 input

Take a 64 by 64 input, one channel, 64 filters of 3 by 3, with biases.

- **Strided layer:** stride 2, padding 1. Aim: shrink the map.
- **Dilated layer:** rate 2, stride 1, padding 2. Aim: widen the view.

Before reading on, predict the output size of each.

Strided:

$$
\begin{aligned}
O &= \left\lfloor
  \frac{64 + 2 - 3}{2}
\right\rfloor + 1 \\
&= \lfloor 31.5 \rfloor + 1 = 32
\end{aligned}
$$

Dilated, with $k_{eff} = 3 + 2 \times 1 = 5$:

$$
\begin{aligned}
O &= \frac{64 + 4 - 5}{1} + 1 \\
&= 63 + 1 = 64
\end{aligned}
$$

The parameter count is the same for both, because dilation adds none. Each filter has 9 weights and 1 bias (one input channel), so 10 values per filter:

$$
\begin{aligned}
&(3 \times 3 \times 1 + 1) \times 64 \\
&= 10 \times 64 = 640
\end{aligned}
$$

That is 576 weights and 64 biases.

```figure
compare
Both layers drawn to scale, from a 64 by 64 input to their outputs. Same parameters, different output sizes and receptive fields.
```

Summary: strided gives a $32 \times 32 \times 64$ output with a 3 by 3 receptive field. Dilated gives a $64 \times 64 \times 64$ output with a 5 by 5 receptive field. Both have 640 parameters.

With a colour input (3 channels), the count becomes $(27 + 1) \times 64 = 1{,}792$, again the same for both.

### Two design choices

**Every pixel of a road scene must be labelled, and each pixel needs wide context. Strided or dilated?** Dilated: a large receptive field with no resolution lost, and a label per pixel needs full resolution.

**A pooling layer must go, without losing resolution and without adding parameters. What takes over its job?** Dilation. Give a rate above 1 to a convolution the network already has. The receptive field grows, the map stays full size, and parameters are unchanged. (A brand-new dilated layer would add its own weights; a pooling layer has none.)

To put numbers on it: a 3 by 3 conv, then a 2 by 2 pool at stride 2, then a 3 by 3 conv sees a [receptive field of 8](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/). Without the pool, the second conv at rate 2 gives $3 + (5 - 1) = 7$: about the same view, no halving. Without the pool the jump stays 1, so later layers need a rate too to keep up.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $r$ | "r": dilation rate, step from one tap to the next, in pixels |
| $k$ | "k": kernel size |
| $k_{eff}$ | "k effective": side of the square the taps span |
| $n$ | "n": height (or width) of the input |
| $p$ | "p": padding on each side |
| $s$ | "s": stride |
| $O$ | "O": height (or width) of the output. $O(i, j)$: output value at row $i$, column $j$ |
| $RF_l$ | "R F sub l": receptive field after layer $l$, width in input pixels |
| $J_l$ | "J sub l": jump, product of the strides up to layer $l$ |
| $L$ | "L": number of layers |

## What to remember

- Dilated (atrous) convolution spreads the taps apart, skipping $r - 1$ pixels between neighbouring taps. Rate 1 is ordinary convolution.
- $k_{eff} = k + (k - 1)(r - 1)$. A 3 by 3 kernel spans 3, 5, 7, 9 at rates 1 to 4, always with 9 weights.
- No added parameters. One layer's view is widened at once, which is different from growth layer by layer.
- Output size uses the same formula with $k_{eff}$. Padding $p = r$ keeps the map for a 3 by 3 kernel at stride 1.
- Dilated convolutions suit dense prediction, such as segmentation, and audio: wide context at full resolution. Strided convolutions shrink the map and suit classification. Both can replace pooling.
- Costs: fine detail between taps can be missed. Same rate stacked (2 or more) causes gridding. Full-size maps take more memory than shrunk ones.
- Three 3 by 3 layers at stride 1 with rates 1, 2, 4: no gaps, receptive field 3, 7, 15.

## Test yourself

1. A 3 by 3 kernel at rate 3. What is $k_{eff}$, and how many weights does it have (without the bias)? For a 28 by 28 map at stride 1: what is the output with no padding? What padding keeps 28 by 28?

2. Using the 7 by 7 input above, the all-ones kernel at rate 2, no bias: what are the outputs at positions (0, 2), (2, 0) and (2, 2)?

3. "A dilated 3 by 3 layer at rate 2 sees a 5 by 5 patch, so it has 25 weights per channel, and it is used to make the map smaller." What is wrong?

4. Strided or dilated? (a) A phone app that says cat or dog in a photo. (b) Every pixel of a tumour marked in a medical scan, where the shape of the surrounding tissue matters. (c) A speech model where each output depends on a long stretch of earlier sound.

5. Four 3 by 3 layers, stride 1, rates 1, 2, 4, 8. What is the receptive field after the fourth? How many ordinary 3 by 3 layers at stride 1 would match it, using the [closed-form rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/) $1 + L(k - 1)$?

6. Which of these grows the receptive field without reducing resolution: strided convolution, max pooling, dilated convolution, 1 by 1 convolution?

7. Draw from memory: a 7 by 7 grid with the taps and span of a 3 by 3 kernel at rate 3, placed in the middle.

> **Answers.**
>
> 1. $k_{eff} = 3 + 2 \times 2 = 7$. Still 9 weights. No padding: $28 - 7 + 1 = 22$, so 22 by 22. Padding: $p = (7 - 1)/2 = 3$. Check: $(28 + 6 - 7) + 1 = 28$.
>
> 2. (0, 2): rows 0, 2, 4, columns 2, 4, 6. Values $2 + 3 + 4 = 9$, $6 + 7 + 8 = 21$, $10 + 11 + 12 = 33$. Total $9 + 21 + 33 = 63$. (2, 0): rows 2, 4, 6, columns 0, 2, 4. Values $5 + 6 + 7 = 18$, $9 + 10 + 11 = 30$, $13 + 14 + 15 = 42$. Total $18 + 30 + 42 = 90$. (2, 2): rows 2, 4, 6, columns 2, 4, 6. Values $6 + 7 + 8 = 21$, $10 + 11 + 12 = 33$, $14 + 15 + 16 = 45$. Total $21 + 33 + 45 = 99$. The whole 3 by 3 output, by rows: 54, 0, 63, then 0, 0, 0, then 90, 0, 99.
>
> 3. Two things wrong. It has 9 weights per channel, not 25: the 16 pixels in the gaps are skipped, and the zeros there are fixed, not learned. And the purpose is not to make the map smaller: with padding 2 at stride 1 the size is kept. The purpose is a larger receptive field.
>
> 4. (a) Strided, or pooling: one label for the whole image, shrinking loses nothing that matters, and a smaller map is cheaper on a phone. (b) Dilated: a label per pixel needs full resolution, and a wide view takes in the surrounding tissue. (c) Dilated along time, with rates that double, as in WaveNet.
>
> 5. $k_{eff}$ values: 3, 5, 9, 17. Receptive field: $1 + 2 = 3$, $3 + 4 = 7$, $7 + 8 = 15$, $15 + 16 = 31$. For ordinary 3 by 3 layers: $1 + 2L = 31$, so $L = 15$.
>
> 6. Dilated convolution, with same padding at stride 1. Strided convolution and max pooling (stride 2) shrink the map. A 1 by 1 convolution at stride 1 keeps the size but adds $k - 1 = 0$ to the receptive field.
>
> 7. Taps at rows and columns 0, 3, 6: the four corners, the middles of the four edges, and the centre. The span is the whole 7 by 7 grid. There are two empty pixels between neighbouring taps.

## Figures

```html figure=rates
<svg viewBox="0 0 300 152" role="img" aria-label="Three 7 by 7 grids, each with the nine taps of a 3 by 3 kernel filled. At rate 1 the taps are packed together and span 3 by 3. At rate 2 there is one empty pixel between taps and they span 5 by 5. At rate 3 there are two empty pixels between taps and they span 7 by 7. Each kernel has 9 weights.">
<style>.rates-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.5; } .rates-tap { fill: var(--accent); fill-opacity: 0.45; stroke: var(--accent); stroke-width: 1; } .rates-span { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
<g data-count="49"><rect class="rates-cell" x="8.5" y="26.5" width="12" height="12" data-item/><rect class="rates-cell" x="20.5" y="26.5" width="12" height="12" data-item/><rect class="rates-cell" x="32.5" y="26.5" width="12" height="12" data-item/><rect class="rates-cell" x="44.5" y="26.5" width="12" height="12" data-item/><rect class="rates-cell" x="56.5" y="26.5" width="12" height="12" data-item/><rect class="rates-cell" x="68.5" y="26.5" width="12" height="12" data-item/><rect class="rates-cell" x="80.5" y="26.5" width="12" height="12" data-item/><rect class="rates-cell" x="8.5" y="38.5" width="12" height="12" data-item/><rect class="rates-cell" x="20.5" y="38.5" width="12" height="12" data-item/><rect class="rates-cell" x="32.5" y="38.5" width="12" height="12" data-item/><rect class="rates-cell" x="44.5" y="38.5" width="12" height="12" data-item/><rect class="rates-cell" x="56.5" y="38.5" width="12" height="12" data-item/><rect class="rates-cell" x="68.5" y="38.5" width="12" height="12" data-item/><rect class="rates-cell" x="80.5" y="38.5" width="12" height="12" data-item/><rect class="rates-cell" x="8.5" y="50.5" width="12" height="12" data-item/><rect class="rates-cell" x="20.5" y="50.5" width="12" height="12" data-item/><rect class="rates-tap" x="32.5" y="50.5" width="12" height="12" data-item/><rect class="rates-tap" x="44.5" y="50.5" width="12" height="12" data-item/><rect class="rates-tap" x="56.5" y="50.5" width="12" height="12" data-item/><rect class="rates-cell" x="68.5" y="50.5" width="12" height="12" data-item/><rect class="rates-cell" x="80.5" y="50.5" width="12" height="12" data-item/><rect class="rates-cell" x="8.5" y="62.5" width="12" height="12" data-item/><rect class="rates-cell" x="20.5" y="62.5" width="12" height="12" data-item/><rect class="rates-tap" x="32.5" y="62.5" width="12" height="12" data-item/><rect class="rates-tap" x="44.5" y="62.5" width="12" height="12" data-item/><rect class="rates-tap" x="56.5" y="62.5" width="12" height="12" data-item/><rect class="rates-cell" x="68.5" y="62.5" width="12" height="12" data-item/><rect class="rates-cell" x="80.5" y="62.5" width="12" height="12" data-item/><rect class="rates-cell" x="8.5" y="74.5" width="12" height="12" data-item/><rect class="rates-cell" x="20.5" y="74.5" width="12" height="12" data-item/><rect class="rates-tap" x="32.5" y="74.5" width="12" height="12" data-item/><rect class="rates-tap" x="44.5" y="74.5" width="12" height="12" data-item/><rect class="rates-tap" x="56.5" y="74.5" width="12" height="12" data-item/><rect class="rates-cell" x="68.5" y="74.5" width="12" height="12" data-item/><rect class="rates-cell" x="80.5" y="74.5" width="12" height="12" data-item/><rect class="rates-cell" x="8.5" y="86.5" width="12" height="12" data-item/><rect class="rates-cell" x="20.5" y="86.5" width="12" height="12" data-item/><rect class="rates-cell" x="32.5" y="86.5" width="12" height="12" data-item/><rect class="rates-cell" x="44.5" y="86.5" width="12" height="12" data-item/><rect class="rates-cell" x="56.5" y="86.5" width="12" height="12" data-item/><rect class="rates-cell" x="68.5" y="86.5" width="12" height="12" data-item/><rect class="rates-cell" x="80.5" y="86.5" width="12" height="12" data-item/><rect class="rates-cell" x="8.5" y="98.5" width="12" height="12" data-item/><rect class="rates-cell" x="20.5" y="98.5" width="12" height="12" data-item/><rect class="rates-cell" x="32.5" y="98.5" width="12" height="12" data-item/><rect class="rates-cell" x="44.5" y="98.5" width="12" height="12" data-item/><rect class="rates-cell" x="56.5" y="98.5" width="12" height="12" data-item/><rect class="rates-cell" x="68.5" y="98.5" width="12" height="12" data-item/><rect class="rates-cell" x="80.5" y="98.5" width="12" height="12" data-item/></g>
<rect class="rates-span" x="32.5" y="50.5" width="36" height="36"/>
<text class="fig-note" x="50" y="16" text-anchor="middle">rate 1</text>
<text class="fig-text" x="50" y="130" text-anchor="middle">3 by 3</text>
<text class="fig-note" x="50" y="146" text-anchor="middle">9 weights</text>
<g data-count="49"><rect class="rates-cell" x="108.5" y="26.5" width="12" height="12" data-item/><rect class="rates-cell" x="120.5" y="26.5" width="12" height="12" data-item/><rect class="rates-cell" x="132.5" y="26.5" width="12" height="12" data-item/><rect class="rates-cell" x="144.5" y="26.5" width="12" height="12" data-item/><rect class="rates-cell" x="156.5" y="26.5" width="12" height="12" data-item/><rect class="rates-cell" x="168.5" y="26.5" width="12" height="12" data-item/><rect class="rates-cell" x="180.5" y="26.5" width="12" height="12" data-item/><rect class="rates-cell" x="108.5" y="38.5" width="12" height="12" data-item/><rect class="rates-tap" x="120.5" y="38.5" width="12" height="12" data-item/><rect class="rates-cell" x="132.5" y="38.5" width="12" height="12" data-item/><rect class="rates-tap" x="144.5" y="38.5" width="12" height="12" data-item/><rect class="rates-cell" x="156.5" y="38.5" width="12" height="12" data-item/><rect class="rates-tap" x="168.5" y="38.5" width="12" height="12" data-item/><rect class="rates-cell" x="180.5" y="38.5" width="12" height="12" data-item/><rect class="rates-cell" x="108.5" y="50.5" width="12" height="12" data-item/><rect class="rates-cell" x="120.5" y="50.5" width="12" height="12" data-item/><rect class="rates-cell" x="132.5" y="50.5" width="12" height="12" data-item/><rect class="rates-cell" x="144.5" y="50.5" width="12" height="12" data-item/><rect class="rates-cell" x="156.5" y="50.5" width="12" height="12" data-item/><rect class="rates-cell" x="168.5" y="50.5" width="12" height="12" data-item/><rect class="rates-cell" x="180.5" y="50.5" width="12" height="12" data-item/><rect class="rates-cell" x="108.5" y="62.5" width="12" height="12" data-item/><rect class="rates-tap" x="120.5" y="62.5" width="12" height="12" data-item/><rect class="rates-cell" x="132.5" y="62.5" width="12" height="12" data-item/><rect class="rates-tap" x="144.5" y="62.5" width="12" height="12" data-item/><rect class="rates-cell" x="156.5" y="62.5" width="12" height="12" data-item/><rect class="rates-tap" x="168.5" y="62.5" width="12" height="12" data-item/><rect class="rates-cell" x="180.5" y="62.5" width="12" height="12" data-item/><rect class="rates-cell" x="108.5" y="74.5" width="12" height="12" data-item/><rect class="rates-cell" x="120.5" y="74.5" width="12" height="12" data-item/><rect class="rates-cell" x="132.5" y="74.5" width="12" height="12" data-item/><rect class="rates-cell" x="144.5" y="74.5" width="12" height="12" data-item/><rect class="rates-cell" x="156.5" y="74.5" width="12" height="12" data-item/><rect class="rates-cell" x="168.5" y="74.5" width="12" height="12" data-item/><rect class="rates-cell" x="180.5" y="74.5" width="12" height="12" data-item/><rect class="rates-cell" x="108.5" y="86.5" width="12" height="12" data-item/><rect class="rates-tap" x="120.5" y="86.5" width="12" height="12" data-item/><rect class="rates-cell" x="132.5" y="86.5" width="12" height="12" data-item/><rect class="rates-tap" x="144.5" y="86.5" width="12" height="12" data-item/><rect class="rates-cell" x="156.5" y="86.5" width="12" height="12" data-item/><rect class="rates-tap" x="168.5" y="86.5" width="12" height="12" data-item/><rect class="rates-cell" x="180.5" y="86.5" width="12" height="12" data-item/><rect class="rates-cell" x="108.5" y="98.5" width="12" height="12" data-item/><rect class="rates-cell" x="120.5" y="98.5" width="12" height="12" data-item/><rect class="rates-cell" x="132.5" y="98.5" width="12" height="12" data-item/><rect class="rates-cell" x="144.5" y="98.5" width="12" height="12" data-item/><rect class="rates-cell" x="156.5" y="98.5" width="12" height="12" data-item/><rect class="rates-cell" x="168.5" y="98.5" width="12" height="12" data-item/><rect class="rates-cell" x="180.5" y="98.5" width="12" height="12" data-item/></g>
<rect class="rates-span" x="120.5" y="38.5" width="60" height="60"/>
<text class="fig-note" x="150" y="16" text-anchor="middle">rate 2</text>
<text class="fig-text" x="150" y="130" text-anchor="middle">5 by 5</text>
<text class="fig-note" x="150" y="146" text-anchor="middle">9 weights</text>
<g data-count="49"><rect class="rates-tap" x="208.5" y="26.5" width="12" height="12" data-item/><rect class="rates-cell" x="220.5" y="26.5" width="12" height="12" data-item/><rect class="rates-cell" x="232.5" y="26.5" width="12" height="12" data-item/><rect class="rates-tap" x="244.5" y="26.5" width="12" height="12" data-item/><rect class="rates-cell" x="256.5" y="26.5" width="12" height="12" data-item/><rect class="rates-cell" x="268.5" y="26.5" width="12" height="12" data-item/><rect class="rates-tap" x="280.5" y="26.5" width="12" height="12" data-item/><rect class="rates-cell" x="208.5" y="38.5" width="12" height="12" data-item/><rect class="rates-cell" x="220.5" y="38.5" width="12" height="12" data-item/><rect class="rates-cell" x="232.5" y="38.5" width="12" height="12" data-item/><rect class="rates-cell" x="244.5" y="38.5" width="12" height="12" data-item/><rect class="rates-cell" x="256.5" y="38.5" width="12" height="12" data-item/><rect class="rates-cell" x="268.5" y="38.5" width="12" height="12" data-item/><rect class="rates-cell" x="280.5" y="38.5" width="12" height="12" data-item/><rect class="rates-cell" x="208.5" y="50.5" width="12" height="12" data-item/><rect class="rates-cell" x="220.5" y="50.5" width="12" height="12" data-item/><rect class="rates-cell" x="232.5" y="50.5" width="12" height="12" data-item/><rect class="rates-cell" x="244.5" y="50.5" width="12" height="12" data-item/><rect class="rates-cell" x="256.5" y="50.5" width="12" height="12" data-item/><rect class="rates-cell" x="268.5" y="50.5" width="12" height="12" data-item/><rect class="rates-cell" x="280.5" y="50.5" width="12" height="12" data-item/><rect class="rates-tap" x="208.5" y="62.5" width="12" height="12" data-item/><rect class="rates-cell" x="220.5" y="62.5" width="12" height="12" data-item/><rect class="rates-cell" x="232.5" y="62.5" width="12" height="12" data-item/><rect class="rates-tap" x="244.5" y="62.5" width="12" height="12" data-item/><rect class="rates-cell" x="256.5" y="62.5" width="12" height="12" data-item/><rect class="rates-cell" x="268.5" y="62.5" width="12" height="12" data-item/><rect class="rates-tap" x="280.5" y="62.5" width="12" height="12" data-item/><rect class="rates-cell" x="208.5" y="74.5" width="12" height="12" data-item/><rect class="rates-cell" x="220.5" y="74.5" width="12" height="12" data-item/><rect class="rates-cell" x="232.5" y="74.5" width="12" height="12" data-item/><rect class="rates-cell" x="244.5" y="74.5" width="12" height="12" data-item/><rect class="rates-cell" x="256.5" y="74.5" width="12" height="12" data-item/><rect class="rates-cell" x="268.5" y="74.5" width="12" height="12" data-item/><rect class="rates-cell" x="280.5" y="74.5" width="12" height="12" data-item/><rect class="rates-cell" x="208.5" y="86.5" width="12" height="12" data-item/><rect class="rates-cell" x="220.5" y="86.5" width="12" height="12" data-item/><rect class="rates-cell" x="232.5" y="86.5" width="12" height="12" data-item/><rect class="rates-cell" x="244.5" y="86.5" width="12" height="12" data-item/><rect class="rates-cell" x="256.5" y="86.5" width="12" height="12" data-item/><rect class="rates-cell" x="268.5" y="86.5" width="12" height="12" data-item/><rect class="rates-cell" x="280.5" y="86.5" width="12" height="12" data-item/><rect class="rates-tap" x="208.5" y="98.5" width="12" height="12" data-item/><rect class="rates-cell" x="220.5" y="98.5" width="12" height="12" data-item/><rect class="rates-cell" x="232.5" y="98.5" width="12" height="12" data-item/><rect class="rates-tap" x="244.5" y="98.5" width="12" height="12" data-item/><rect class="rates-cell" x="256.5" y="98.5" width="12" height="12" data-item/><rect class="rates-cell" x="268.5" y="98.5" width="12" height="12" data-item/><rect class="rates-tap" x="280.5" y="98.5" width="12" height="12" data-item/></g>
<rect class="rates-span" x="208.5" y="26.5" width="84" height="84"/>
<text class="fig-note" x="250" y="16" text-anchor="middle">rate 3</text>
<text class="fig-text" x="250" y="130" text-anchor="middle">7 by 7</text>
<text class="fig-note" x="250" y="146" text-anchor="middle">9 weights</text>
</svg>
```

```html figure=span
<svg viewBox="0 0 300 132" role="img" aria-label="One row of a 3-wide kernel at rate 4, written as a 9-wide row: w1, then three zeros, w2, three zeros, w3. Neighbouring weights are 4 pixels apart, twice, so the row spans 1 plus 2 times 4, which is 9 pixels.">
<style>.span-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.5; } .span-tap { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1.5; } .span-tick { fill: none; stroke: var(--fg); stroke-width: 1; }</style>
<g data-count="9"><rect class="span-tap" x="24.5" y="12.5" width="28" height="28" data-item/><rect class="span-cell" x="52.5" y="12.5" width="28" height="28" data-item/><rect class="span-cell" x="80.5" y="12.5" width="28" height="28" data-item/><rect class="span-cell" x="108.5" y="12.5" width="28" height="28" data-item/><rect class="span-tap" x="136.5" y="12.5" width="28" height="28" data-item/><rect class="span-cell" x="164.5" y="12.5" width="28" height="28" data-item/><rect class="span-cell" x="192.5" y="12.5" width="28" height="28" data-item/><rect class="span-cell" x="220.5" y="12.5" width="28" height="28" data-item/><rect class="span-tap" x="248.5" y="12.5" width="28" height="28" data-item/></g>
<text class="fig-text" x="38.5" y="30.5" text-anchor="middle">w1</text>
<text class="fig-note" x="66.5" y="30.5" text-anchor="middle">0</text>
<text class="fig-note" x="94.5" y="30.5" text-anchor="middle">0</text>
<text class="fig-note" x="122.5" y="30.5" text-anchor="middle">0</text>
<text class="fig-text" x="150.5" y="30.5" text-anchor="middle">w2</text>
<text class="fig-note" x="178.5" y="30.5" text-anchor="middle">0</text>
<text class="fig-note" x="206.5" y="30.5" text-anchor="middle">0</text>
<text class="fig-note" x="234.5" y="30.5" text-anchor="middle">0</text>
<text class="fig-text" x="262.5" y="30.5" text-anchor="middle">w3</text>
<path class="span-tick" d="M38.5 57 V67 M38.5 62 H150.5 M150.5 57 V67"/>
<text class="fig-note" x="94.5" y="54" text-anchor="middle">4 apart</text>
<path class="span-tick" d="M150.5 57 V67 M150.5 62 H262.5 M262.5 57 V67"/>
<text class="fig-note" x="206.5" y="54" text-anchor="middle">4 apart</text>
<path class="span-tick" d="M24.5 91 V101 M24.5 96 H276.5 M276.5 91 V101"/>
<text class="fig-text" x="150" y="118" text-anchor="middle">1 + 2 × 4 = 9</text>
</svg>
```

```html figure=ways
<svg viewBox="0 0 300 176" role="img" aria-label="Two ways for one value to reach a 5-pixel stretch of the input, drawn in one dimension. Left, stacked: two ordinary layers of 3-wide kernels. The top value reads 3 values of layer 1, which together read 5 neighbouring inputs. Right, dilated: one layer at rate 2. Its value reads inputs 1, 3 and 5 of the same stretch directly and skips inputs 2 and 4.">
<style>.ways-c { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .ways-f { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-width: 1; } .ways-me { fill: var(--accent); fill-opacity: 0.5; stroke: var(--accent); stroke-width: 1.5; } .ways-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.8; }</style>
<path class="ways-wire" d="M64.0 132 L48.0 100 M48.0 84 L32.0 52 M48.0 84 L48.0 52 M48.0 84 L64.0 52 M64.0 132 L64.0 100 M64.0 84 L48.0 52 M64.0 84 L64.0 52 M64.0 84 L80.0 52 M64.0 132 L80.0 100 M80.0 84 L64.0 52 M80.0 84 L80.0 52 M80.0 84 L96.0 52 M236.0 84 L204.0 52 M236.0 84 L236.0 52 M236.0 84 L268.0 52"/>
<rect class="ways-c" x="8.5" y="36.5" width="16" height="16"/>
<rect class="ways-f" x="24.5" y="36.5" width="16" height="16"/>
<rect class="ways-f" x="40.5" y="36.5" width="16" height="16"/>
<rect class="ways-f" x="56.5" y="36.5" width="16" height="16"/>
<rect class="ways-f" x="72.5" y="36.5" width="16" height="16"/>
<rect class="ways-f" x="88.5" y="36.5" width="16" height="16"/>
<rect class="ways-c" x="104.5" y="36.5" width="16" height="16"/>
<rect class="ways-c" x="24.5" y="84.5" width="16" height="16"/>
<rect class="ways-f" x="40.5" y="84.5" width="16" height="16"/>
<rect class="ways-f" x="56.5" y="84.5" width="16" height="16"/>
<rect class="ways-f" x="72.5" y="84.5" width="16" height="16"/>
<rect class="ways-c" x="88.5" y="84.5" width="16" height="16"/>
<rect class="ways-me" x="56.5" y="132.5" width="16" height="16"/>
<rect class="ways-c" x="180.5" y="36.5" width="16" height="16"/>
<rect class="ways-f" x="196.5" y="36.5" width="16" height="16"/>
<rect class="ways-c" x="212.5" y="36.5" width="16" height="16"/>
<rect class="ways-f" x="228.5" y="36.5" width="16" height="16"/>
<rect class="ways-c" x="244.5" y="36.5" width="16" height="16"/>
<rect class="ways-f" x="260.5" y="36.5" width="16" height="16"/>
<rect class="ways-c" x="276.5" y="36.5" width="16" height="16"/>
<rect class="ways-me" x="228.5" y="84.5" width="16" height="16"/>
<text class="fig-text" x="64" y="18" text-anchor="middle">stacked</text>
<text class="fig-text" x="236" y="18" text-anchor="middle">dilated, rate 2</text>
<text class="fig-note" x="150" y="48" text-anchor="middle">input</text>
<text class="fig-note" x="150" y="96" text-anchor="middle">layer 1</text>
<text class="fig-note" x="150" y="144" text-anchor="middle">layer 2</text>
<text class="fig-note" x="64" y="168" text-anchor="middle">2 layers</text>
<text class="fig-note" x="236" y="168" text-anchor="middle">1 layer</text>
</svg>
```

```html figure=sum54
<svg viewBox="0 0 300 230" role="img" aria-label="The 7 by 7 input. Its numbers 1 to 16 sit on every second row and column, with zeros between. The nine taps of a 3 by 3 kernel at rate 2, placed at the top left, are highlighted inside a 5 by 5 span: 1, 2, 3 in row 0, 5, 6, 7 in row 2, and 9, 10, 11 in row 4. Every weight is 1, so the row sums are 6, 18 and 30, and the output is 54.">
<style>.sum54-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.5; } .sum54-tap { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1; } .sum54-span { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
<g data-count="49"><rect class="sum54-tap" x="8.5" y="26.5" width="28" height="28" data-item/><rect class="sum54-cell" x="36.5" y="26.5" width="28" height="28" data-item/><rect class="sum54-tap" x="64.5" y="26.5" width="28" height="28" data-item/><rect class="sum54-cell" x="92.5" y="26.5" width="28" height="28" data-item/><rect class="sum54-tap" x="120.5" y="26.5" width="28" height="28" data-item/><rect class="sum54-cell" x="148.5" y="26.5" width="28" height="28" data-item/><rect class="sum54-cell" x="176.5" y="26.5" width="28" height="28" data-item/><rect class="sum54-cell" x="8.5" y="54.5" width="28" height="28" data-item/><rect class="sum54-cell" x="36.5" y="54.5" width="28" height="28" data-item/><rect class="sum54-cell" x="64.5" y="54.5" width="28" height="28" data-item/><rect class="sum54-cell" x="92.5" y="54.5" width="28" height="28" data-item/><rect class="sum54-cell" x="120.5" y="54.5" width="28" height="28" data-item/><rect class="sum54-cell" x="148.5" y="54.5" width="28" height="28" data-item/><rect class="sum54-cell" x="176.5" y="54.5" width="28" height="28" data-item/><rect class="sum54-tap" x="8.5" y="82.5" width="28" height="28" data-item/><rect class="sum54-cell" x="36.5" y="82.5" width="28" height="28" data-item/><rect class="sum54-tap" x="64.5" y="82.5" width="28" height="28" data-item/><rect class="sum54-cell" x="92.5" y="82.5" width="28" height="28" data-item/><rect class="sum54-tap" x="120.5" y="82.5" width="28" height="28" data-item/><rect class="sum54-cell" x="148.5" y="82.5" width="28" height="28" data-item/><rect class="sum54-cell" x="176.5" y="82.5" width="28" height="28" data-item/><rect class="sum54-cell" x="8.5" y="110.5" width="28" height="28" data-item/><rect class="sum54-cell" x="36.5" y="110.5" width="28" height="28" data-item/><rect class="sum54-cell" x="64.5" y="110.5" width="28" height="28" data-item/><rect class="sum54-cell" x="92.5" y="110.5" width="28" height="28" data-item/><rect class="sum54-cell" x="120.5" y="110.5" width="28" height="28" data-item/><rect class="sum54-cell" x="148.5" y="110.5" width="28" height="28" data-item/><rect class="sum54-cell" x="176.5" y="110.5" width="28" height="28" data-item/><rect class="sum54-tap" x="8.5" y="138.5" width="28" height="28" data-item/><rect class="sum54-cell" x="36.5" y="138.5" width="28" height="28" data-item/><rect class="sum54-tap" x="64.5" y="138.5" width="28" height="28" data-item/><rect class="sum54-cell" x="92.5" y="138.5" width="28" height="28" data-item/><rect class="sum54-tap" x="120.5" y="138.5" width="28" height="28" data-item/><rect class="sum54-cell" x="148.5" y="138.5" width="28" height="28" data-item/><rect class="sum54-cell" x="176.5" y="138.5" width="28" height="28" data-item/><rect class="sum54-cell" x="8.5" y="166.5" width="28" height="28" data-item/><rect class="sum54-cell" x="36.5" y="166.5" width="28" height="28" data-item/><rect class="sum54-cell" x="64.5" y="166.5" width="28" height="28" data-item/><rect class="sum54-cell" x="92.5" y="166.5" width="28" height="28" data-item/><rect class="sum54-cell" x="120.5" y="166.5" width="28" height="28" data-item/><rect class="sum54-cell" x="148.5" y="166.5" width="28" height="28" data-item/><rect class="sum54-cell" x="176.5" y="166.5" width="28" height="28" data-item/><rect class="sum54-cell" x="8.5" y="194.5" width="28" height="28" data-item/><rect class="sum54-cell" x="36.5" y="194.5" width="28" height="28" data-item/><rect class="sum54-cell" x="64.5" y="194.5" width="28" height="28" data-item/><rect class="sum54-cell" x="92.5" y="194.5" width="28" height="28" data-item/><rect class="sum54-cell" x="120.5" y="194.5" width="28" height="28" data-item/><rect class="sum54-cell" x="148.5" y="194.5" width="28" height="28" data-item/><rect class="sum54-cell" x="176.5" y="194.5" width="28" height="28" data-item/></g>
<text class="fig-text" x="22.5" y="44.5" text-anchor="middle">1</text>
<text class="fig-note" x="50.5" y="44.5" text-anchor="middle">0</text>
<text class="fig-text" x="78.5" y="44.5" text-anchor="middle">2</text>
<text class="fig-note" x="106.5" y="44.5" text-anchor="middle">0</text>
<text class="fig-text" x="134.5" y="44.5" text-anchor="middle">3</text>
<text class="fig-note" x="162.5" y="44.5" text-anchor="middle">0</text>
<text class="fig-note" x="190.5" y="44.5" text-anchor="middle">4</text>
<text class="fig-note" x="22.5" y="72.5" text-anchor="middle">0</text>
<text class="fig-note" x="50.5" y="72.5" text-anchor="middle">0</text>
<text class="fig-note" x="78.5" y="72.5" text-anchor="middle">0</text>
<text class="fig-note" x="106.5" y="72.5" text-anchor="middle">0</text>
<text class="fig-note" x="134.5" y="72.5" text-anchor="middle">0</text>
<text class="fig-note" x="162.5" y="72.5" text-anchor="middle">0</text>
<text class="fig-note" x="190.5" y="72.5" text-anchor="middle">0</text>
<text class="fig-text" x="22.5" y="100.5" text-anchor="middle">5</text>
<text class="fig-note" x="50.5" y="100.5" text-anchor="middle">0</text>
<text class="fig-text" x="78.5" y="100.5" text-anchor="middle">6</text>
<text class="fig-note" x="106.5" y="100.5" text-anchor="middle">0</text>
<text class="fig-text" x="134.5" y="100.5" text-anchor="middle">7</text>
<text class="fig-note" x="162.5" y="100.5" text-anchor="middle">0</text>
<text class="fig-note" x="190.5" y="100.5" text-anchor="middle">8</text>
<text class="fig-note" x="22.5" y="128.5" text-anchor="middle">0</text>
<text class="fig-note" x="50.5" y="128.5" text-anchor="middle">0</text>
<text class="fig-note" x="78.5" y="128.5" text-anchor="middle">0</text>
<text class="fig-note" x="106.5" y="128.5" text-anchor="middle">0</text>
<text class="fig-note" x="134.5" y="128.5" text-anchor="middle">0</text>
<text class="fig-note" x="162.5" y="128.5" text-anchor="middle">0</text>
<text class="fig-note" x="190.5" y="128.5" text-anchor="middle">0</text>
<text class="fig-text" x="22.5" y="156.5" text-anchor="middle">9</text>
<text class="fig-note" x="50.5" y="156.5" text-anchor="middle">0</text>
<text class="fig-text" x="78.5" y="156.5" text-anchor="middle">10</text>
<text class="fig-note" x="106.5" y="156.5" text-anchor="middle">0</text>
<text class="fig-text" x="134.5" y="156.5" text-anchor="middle">11</text>
<text class="fig-note" x="162.5" y="156.5" text-anchor="middle">0</text>
<text class="fig-note" x="190.5" y="156.5" text-anchor="middle">12</text>
<text class="fig-note" x="22.5" y="184.5" text-anchor="middle">0</text>
<text class="fig-note" x="50.5" y="184.5" text-anchor="middle">0</text>
<text class="fig-note" x="78.5" y="184.5" text-anchor="middle">0</text>
<text class="fig-note" x="106.5" y="184.5" text-anchor="middle">0</text>
<text class="fig-note" x="134.5" y="184.5" text-anchor="middle">0</text>
<text class="fig-note" x="162.5" y="184.5" text-anchor="middle">0</text>
<text class="fig-note" x="190.5" y="184.5" text-anchor="middle">0</text>
<text class="fig-note" x="22.5" y="212.5" text-anchor="middle">13</text>
<text class="fig-note" x="50.5" y="212.5" text-anchor="middle">0</text>
<text class="fig-note" x="78.5" y="212.5" text-anchor="middle">14</text>
<text class="fig-note" x="106.5" y="212.5" text-anchor="middle">0</text>
<text class="fig-note" x="134.5" y="212.5" text-anchor="middle">15</text>
<text class="fig-note" x="162.5" y="212.5" text-anchor="middle">0</text>
<text class="fig-note" x="190.5" y="212.5" text-anchor="middle">16</text>
<rect class="sum54-span" x="8.5" y="26.5" width="140" height="140"/>
<text class="fig-note" x="8" y="16">input, 7 by 7</text>
<text class="fig-note" x="212" y="44.5">1+2+3 = 6</text>
<text class="fig-note" x="212" y="100.5">5+6+7 = 18</text>
<text class="fig-note" x="212" y="156.5">9+10+11 = 30</text>
<text class="fig-text" x="212" y="212.5">total 54</text>
</svg>
```

```html figure=thin
<svg viewBox="0 0 300 124" role="img" aria-label="A strip of input 6 pixels wide and 5 tall with a thin vertical line one pixel wide in column 1, shown twice. Left: a 3 by 3 kernel at rate 2 whose window starts at column 0 has its taps in columns 0, 2 and 4, so the line runs between the taps and is missed. Right: the neighbouring output, whose window starts at column 1, has its taps in columns 1, 3 and 5, so the line lies on its left column of three taps.">
<style>.thin-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.5; } .thin-tap { fill: var(--accent); fill-opacity: 0.45; stroke: var(--accent); stroke-width: 1; } .thin-line { fill: var(--fg); }</style>
<g data-count="30"><rect class="thin-tap" x="24.5" y="24.5" width="14" height="14" data-item/><rect class="thin-cell" x="38.5" y="24.5" width="14" height="14" data-item/><rect class="thin-tap" x="52.5" y="24.5" width="14" height="14" data-item/><rect class="thin-cell" x="66.5" y="24.5" width="14" height="14" data-item/><rect class="thin-tap" x="80.5" y="24.5" width="14" height="14" data-item/><rect class="thin-cell" x="94.5" y="24.5" width="14" height="14" data-item/><rect class="thin-cell" x="24.5" y="38.5" width="14" height="14" data-item/><rect class="thin-cell" x="38.5" y="38.5" width="14" height="14" data-item/><rect class="thin-cell" x="52.5" y="38.5" width="14" height="14" data-item/><rect class="thin-cell" x="66.5" y="38.5" width="14" height="14" data-item/><rect class="thin-cell" x="80.5" y="38.5" width="14" height="14" data-item/><rect class="thin-cell" x="94.5" y="38.5" width="14" height="14" data-item/><rect class="thin-tap" x="24.5" y="52.5" width="14" height="14" data-item/><rect class="thin-cell" x="38.5" y="52.5" width="14" height="14" data-item/><rect class="thin-tap" x="52.5" y="52.5" width="14" height="14" data-item/><rect class="thin-cell" x="66.5" y="52.5" width="14" height="14" data-item/><rect class="thin-tap" x="80.5" y="52.5" width="14" height="14" data-item/><rect class="thin-cell" x="94.5" y="52.5" width="14" height="14" data-item/><rect class="thin-cell" x="24.5" y="66.5" width="14" height="14" data-item/><rect class="thin-cell" x="38.5" y="66.5" width="14" height="14" data-item/><rect class="thin-cell" x="52.5" y="66.5" width="14" height="14" data-item/><rect class="thin-cell" x="66.5" y="66.5" width="14" height="14" data-item/><rect class="thin-cell" x="80.5" y="66.5" width="14" height="14" data-item/><rect class="thin-cell" x="94.5" y="66.5" width="14" height="14" data-item/><rect class="thin-tap" x="24.5" y="80.5" width="14" height="14" data-item/><rect class="thin-cell" x="38.5" y="80.5" width="14" height="14" data-item/><rect class="thin-tap" x="52.5" y="80.5" width="14" height="14" data-item/><rect class="thin-cell" x="66.5" y="80.5" width="14" height="14" data-item/><rect class="thin-tap" x="80.5" y="80.5" width="14" height="14" data-item/><rect class="thin-cell" x="94.5" y="80.5" width="14" height="14" data-item/></g>
<rect class="thin-line" x="44.0" y="24.5" width="3" height="70"/>
<text class="fig-note" x="66" y="16" text-anchor="middle">output at column 0</text>
<text class="fig-text" x="66" y="114" text-anchor="middle">line missed</text>
<g data-count="30"><rect class="thin-cell" x="184.5" y="24.5" width="14" height="14" data-item/><rect class="thin-tap" x="198.5" y="24.5" width="14" height="14" data-item/><rect class="thin-cell" x="212.5" y="24.5" width="14" height="14" data-item/><rect class="thin-tap" x="226.5" y="24.5" width="14" height="14" data-item/><rect class="thin-cell" x="240.5" y="24.5" width="14" height="14" data-item/><rect class="thin-tap" x="254.5" y="24.5" width="14" height="14" data-item/><rect class="thin-cell" x="184.5" y="38.5" width="14" height="14" data-item/><rect class="thin-cell" x="198.5" y="38.5" width="14" height="14" data-item/><rect class="thin-cell" x="212.5" y="38.5" width="14" height="14" data-item/><rect class="thin-cell" x="226.5" y="38.5" width="14" height="14" data-item/><rect class="thin-cell" x="240.5" y="38.5" width="14" height="14" data-item/><rect class="thin-cell" x="254.5" y="38.5" width="14" height="14" data-item/><rect class="thin-cell" x="184.5" y="52.5" width="14" height="14" data-item/><rect class="thin-tap" x="198.5" y="52.5" width="14" height="14" data-item/><rect class="thin-cell" x="212.5" y="52.5" width="14" height="14" data-item/><rect class="thin-tap" x="226.5" y="52.5" width="14" height="14" data-item/><rect class="thin-cell" x="240.5" y="52.5" width="14" height="14" data-item/><rect class="thin-tap" x="254.5" y="52.5" width="14" height="14" data-item/><rect class="thin-cell" x="184.5" y="66.5" width="14" height="14" data-item/><rect class="thin-cell" x="198.5" y="66.5" width="14" height="14" data-item/><rect class="thin-cell" x="212.5" y="66.5" width="14" height="14" data-item/><rect class="thin-cell" x="226.5" y="66.5" width="14" height="14" data-item/><rect class="thin-cell" x="240.5" y="66.5" width="14" height="14" data-item/><rect class="thin-cell" x="254.5" y="66.5" width="14" height="14" data-item/><rect class="thin-cell" x="184.5" y="80.5" width="14" height="14" data-item/><rect class="thin-tap" x="198.5" y="80.5" width="14" height="14" data-item/><rect class="thin-cell" x="212.5" y="80.5" width="14" height="14" data-item/><rect class="thin-tap" x="226.5" y="80.5" width="14" height="14" data-item/><rect class="thin-cell" x="240.5" y="80.5" width="14" height="14" data-item/><rect class="thin-tap" x="254.5" y="80.5" width="14" height="14" data-item/></g>
<rect class="thin-line" x="204.0" y="24.5" width="3" height="70"/>
<text class="fig-note" x="226" y="16" text-anchor="middle">output at column 1</text>
<text class="fig-text" x="226" y="114" text-anchor="middle">line on 3 taps</text>
</svg>
```

```html figure=compare
<svg viewBox="0 0 300 204" role="img" aria-label="The same 64 by 64 input through two layers of 64 filters of 3 by 3, drawn to scale. Top, strided: stride 2, padding 1, giving a 32 by 32 output with a receptive field of 3 by 3 and 640 parameters. Bottom, dilated: rate 2, padding 2, giving a 64 by 64 output with a receptive field of 5 by 5 and 640 parameters.">
<style>.compare-in { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .compare-out { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-width: 1.5; } .compare-fill { stroke: none; } .compare-edge { fill: none; }</style>
<defs><marker id="compare-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-note" x="8" y="18">strided: stride 2, padding 1</text>
<rect class="compare-in compare-fill" x="8.5" y="28.5" width="64" height="64" data-value="64" data-dim="w"/><rect class="compare-in compare-edge" x="8.5" y="28.5" width="64" height="64"/>
<text class="fig-note" x="40.5" y="64" text-anchor="middle">64</text>
<path class="fig-line" d="M80 60.5 H116" marker-end="url(#compare-arrow)"/>
<rect class="compare-out compare-fill" x="116.5" y="28.5" width="32" height="32" data-value="32" data-dim="w"/><rect class="compare-out compare-edge" x="116.5" y="28.5" width="32" height="32"/>
<text class="fig-text" x="132.5" y="48.0" text-anchor="middle">32</text>
<text class="fig-text" x="192" y="44">32 by 32</text>
<text class="fig-note" x="192" y="62">RF 3 by 3</text>
<text class="fig-note" x="192" y="80">640 parameters</text>
<text class="fig-note" x="8" y="120">dilated: rate 2, padding 2</text>
<rect class="compare-in compare-fill" x="8.5" y="130.5" width="64" height="64" data-value="64" data-dim="w"/><rect class="compare-in compare-edge" x="8.5" y="130.5" width="64" height="64"/>
<text class="fig-note" x="40.5" y="166" text-anchor="middle">64</text>
<path class="fig-line" d="M80 162.5 H116" marker-end="url(#compare-arrow)"/>
<rect class="compare-out compare-fill" x="116.5" y="130.5" width="64" height="64" data-value="64" data-dim="w"/><rect class="compare-out compare-edge" x="116.5" y="130.5" width="64" height="64"/>
<text class="fig-text" x="148.5" y="166.0" text-anchor="middle">64</text>
<text class="fig-text" x="192" y="146">64 by 64</text>
<text class="fig-note" x="192" y="164">RF 5 by 5</text>
<text class="fig-note" x="192" y="182">640 parameters</text>
</svg>
```

```html figure=stack
<svg viewBox="0 0 300 280" role="img" aria-label="Which inputs one value depends on, in one dimension, after each layer of 3-wide kernels at stride 1. Top, rates 1, 2 and 4: after layer 1 it sees 3 neighbouring inputs, after layer 2 it sees 7, after layer 3 it sees 15, with no gaps. Bottom, rate 2 twice: after layer 1 it sees 3 inputs spread over 5, after layer 2 it sees 5 inputs spread over 9, every second one, with gaps that never fill.">
<style>.stack-c { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.5; } .stack-on { fill: var(--accent); fill-opacity: 0.45; stroke: var(--accent); stroke-width: 1; } .stack-span { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
<text class="fig-text" x="8" y="16">rates 1, 2, 4</text>
<text class="fig-note" x="8" y="38">layer 1, rate 1: sees 3</text>
<g data-count="15"><rect class="stack-c" x="15.5" y="44.5" width="18" height="18" data-item/><rect class="stack-c" x="33.5" y="44.5" width="18" height="18" data-item/><rect class="stack-c" x="51.5" y="44.5" width="18" height="18" data-item/><rect class="stack-c" x="69.5" y="44.5" width="18" height="18" data-item/><rect class="stack-c" x="87.5" y="44.5" width="18" height="18" data-item/><rect class="stack-c" x="105.5" y="44.5" width="18" height="18" data-item/><rect class="stack-on" x="123.5" y="44.5" width="18" height="18" data-item/><rect class="stack-on" x="141.5" y="44.5" width="18" height="18" data-item/><rect class="stack-on" x="159.5" y="44.5" width="18" height="18" data-item/><rect class="stack-c" x="177.5" y="44.5" width="18" height="18" data-item/><rect class="stack-c" x="195.5" y="44.5" width="18" height="18" data-item/><rect class="stack-c" x="213.5" y="44.5" width="18" height="18" data-item/><rect class="stack-c" x="231.5" y="44.5" width="18" height="18" data-item/><rect class="stack-c" x="249.5" y="44.5" width="18" height="18" data-item/><rect class="stack-c" x="267.5" y="44.5" width="18" height="18" data-item/></g>
<rect class="stack-span" x="123.5" y="44.5" width="54" height="18"/>
<text class="fig-note" x="8" y="84">layer 2, rate 2: sees 7</text>
<g data-count="15"><rect class="stack-c" x="15.5" y="90.5" width="18" height="18" data-item/><rect class="stack-c" x="33.5" y="90.5" width="18" height="18" data-item/><rect class="stack-c" x="51.5" y="90.5" width="18" height="18" data-item/><rect class="stack-c" x="69.5" y="90.5" width="18" height="18" data-item/><rect class="stack-on" x="87.5" y="90.5" width="18" height="18" data-item/><rect class="stack-on" x="105.5" y="90.5" width="18" height="18" data-item/><rect class="stack-on" x="123.5" y="90.5" width="18" height="18" data-item/><rect class="stack-on" x="141.5" y="90.5" width="18" height="18" data-item/><rect class="stack-on" x="159.5" y="90.5" width="18" height="18" data-item/><rect class="stack-on" x="177.5" y="90.5" width="18" height="18" data-item/><rect class="stack-on" x="195.5" y="90.5" width="18" height="18" data-item/><rect class="stack-c" x="213.5" y="90.5" width="18" height="18" data-item/><rect class="stack-c" x="231.5" y="90.5" width="18" height="18" data-item/><rect class="stack-c" x="249.5" y="90.5" width="18" height="18" data-item/><rect class="stack-c" x="267.5" y="90.5" width="18" height="18" data-item/></g>
<rect class="stack-span" x="87.5" y="90.5" width="126" height="18"/>
<text class="fig-note" x="8" y="130">layer 3, rate 4: sees 15</text>
<g data-count="15"><rect class="stack-on" x="15.5" y="136.5" width="18" height="18" data-item/><rect class="stack-on" x="33.5" y="136.5" width="18" height="18" data-item/><rect class="stack-on" x="51.5" y="136.5" width="18" height="18" data-item/><rect class="stack-on" x="69.5" y="136.5" width="18" height="18" data-item/><rect class="stack-on" x="87.5" y="136.5" width="18" height="18" data-item/><rect class="stack-on" x="105.5" y="136.5" width="18" height="18" data-item/><rect class="stack-on" x="123.5" y="136.5" width="18" height="18" data-item/><rect class="stack-on" x="141.5" y="136.5" width="18" height="18" data-item/><rect class="stack-on" x="159.5" y="136.5" width="18" height="18" data-item/><rect class="stack-on" x="177.5" y="136.5" width="18" height="18" data-item/><rect class="stack-on" x="195.5" y="136.5" width="18" height="18" data-item/><rect class="stack-on" x="213.5" y="136.5" width="18" height="18" data-item/><rect class="stack-on" x="231.5" y="136.5" width="18" height="18" data-item/><rect class="stack-on" x="249.5" y="136.5" width="18" height="18" data-item/><rect class="stack-on" x="267.5" y="136.5" width="18" height="18" data-item/></g>
<rect class="stack-span" x="15.5" y="136.5" width="270" height="18"/>
<text class="fig-text" x="8" y="178">rate 2, twice</text>
<text class="fig-note" x="8" y="200">layer 1, rate 2: 3 of 5</text>
<g data-count="15"><rect class="stack-c" x="15.5" y="206.5" width="18" height="18" data-item/><rect class="stack-c" x="33.5" y="206.5" width="18" height="18" data-item/><rect class="stack-c" x="51.5" y="206.5" width="18" height="18" data-item/><rect class="stack-c" x="69.5" y="206.5" width="18" height="18" data-item/><rect class="stack-c" x="87.5" y="206.5" width="18" height="18" data-item/><rect class="stack-on" x="105.5" y="206.5" width="18" height="18" data-item/><rect class="stack-c" x="123.5" y="206.5" width="18" height="18" data-item/><rect class="stack-on" x="141.5" y="206.5" width="18" height="18" data-item/><rect class="stack-c" x="159.5" y="206.5" width="18" height="18" data-item/><rect class="stack-on" x="177.5" y="206.5" width="18" height="18" data-item/><rect class="stack-c" x="195.5" y="206.5" width="18" height="18" data-item/><rect class="stack-c" x="213.5" y="206.5" width="18" height="18" data-item/><rect class="stack-c" x="231.5" y="206.5" width="18" height="18" data-item/><rect class="stack-c" x="249.5" y="206.5" width="18" height="18" data-item/><rect class="stack-c" x="267.5" y="206.5" width="18" height="18" data-item/></g>
<rect class="stack-span" x="105.5" y="206.5" width="90" height="18"/>
<text class="fig-note" x="8" y="246">layer 2, rate 2: 5 of 9</text>
<g data-count="15"><rect class="stack-c" x="15.5" y="252.5" width="18" height="18" data-item/><rect class="stack-c" x="33.5" y="252.5" width="18" height="18" data-item/><rect class="stack-c" x="51.5" y="252.5" width="18" height="18" data-item/><rect class="stack-on" x="69.5" y="252.5" width="18" height="18" data-item/><rect class="stack-c" x="87.5" y="252.5" width="18" height="18" data-item/><rect class="stack-on" x="105.5" y="252.5" width="18" height="18" data-item/><rect class="stack-c" x="123.5" y="252.5" width="18" height="18" data-item/><rect class="stack-on" x="141.5" y="252.5" width="18" height="18" data-item/><rect class="stack-c" x="159.5" y="252.5" width="18" height="18" data-item/><rect class="stack-on" x="177.5" y="252.5" width="18" height="18" data-item/><rect class="stack-c" x="195.5" y="252.5" width="18" height="18" data-item/><rect class="stack-on" x="213.5" y="252.5" width="18" height="18" data-item/><rect class="stack-c" x="231.5" y="252.5" width="18" height="18" data-item/><rect class="stack-c" x="249.5" y="252.5" width="18" height="18" data-item/><rect class="stack-c" x="267.5" y="252.5" width="18" height="18" data-item/></g>
<rect class="stack-span" x="69.5" y="252.5" width="162" height="18"/>
</svg>
```
