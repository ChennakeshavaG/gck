---
title: "[Draft] Dilated convolution: a wider view for the same weights"
date: 2026-12-20
description: "Spreading a kernel's nine weights apart lets one layer see a 5 by 5 or 7 by 7 patch with the same nine weights, while the feature map keeps its full size. That is what a network needs when it must label every pixel and still see wide context."
---

Each value of a feature map depends on a patch of the input, its receptive field, and that patch grows with every layer ([The receptive field](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/)). Stride and pooling make it grow faster, but each of them also halves the height and width of the map ([Stride, padding and the output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/)). A network that gives one label to a whole image can afford that. A network that must give a label to every pixel cannot, because a halved map no longer says exactly where things are. Dilated convolution gives one layer a wider view without adding weights and without shrinking the map.

## Spreading the kernel's weights apart

```figure
rates
The same 3 by 3 kernel at rates 1, 2 and 3. Its nine weights spread out to span 3 by 3, 5 by 5 and 7 by 7 pixels, and there are still nine of them.
```

A **dilated convolution**, also called an **atrous convolution** (from the French "à trous", "with holes"), places the weights of a kernel apart from each other, with gaps between them. Call the pixel under one weight a **tap**. An ordinary 3 by 3 kernel has its nine taps on nine neighbouring pixels. A dilated one has its nine taps spread out over a larger square, and the pixels in the gaps are skipped.

The **dilation rate** $r$ is the step from one tap to the next, in pixels:

- $r = 1$: neighbouring pixels, no gap. This is ordinary convolution.
- $r = 2$: one pixel skipped between taps.
- $r = 3$: two pixels skipped between taps.

So a rate of $r$ leaves $r - 1$ pixels out between two taps. Everything else stays as in [Convolution, ReLU and pooling, one step at a time](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/): at each position the kernel multiplies its nine weights by the nine pixels under its taps, adds the products and the bias, and gives one value of the feature map. Then it moves on by the stride.

Stride and dilation are two different spacings. The stride is how far the whole kernel moves between one output and the next. The dilation rate is how far apart the taps are within one position. In one dimension, a 3-wide kernel at rate `r` computes the output at position `i` like this:

```java
// one output of a 3-wide kernel w at dilation rate r
double out = w[0] * x[i] + w[1] * x[i + r] + w[2] * x[i + 2 * r] + b;
// the stride decides the next i: i + 1 at stride 1, i + 2 at stride 2
```

## How far a dilated kernel reaches

The square a dilated kernel spans is wider than the kernel. Its side is called the **effective kernel size**, $k_{eff}$. One row of the kernel shows where it comes from.

```figure
span
One row of a 3-wide kernel at rate 4. The three weights sit 4 pixels apart, so the row spans 1 + 2 × 4 = 9 pixels: the same as a 9-wide kernel with zeros in the gaps.
```

A row of $k$ taps has $k - 1$ steps between neighbouring taps, and each step is $r$ pixels. From the first tap to the last is $(k - 1)r$ pixels, and the first tap's own pixel adds one more:

$$
k_{eff} = 1 + (k - 1)\,r = k + (k - 1)(r - 1)
$$

Here $k$ is the kernel size (3 for a 3 by 3 kernel), $r$ is the dilation rate and $k_{eff}$ is the side of the square the taps span. The second form says the same thing a different way: the kernel's own $k$ pixels, plus $r - 1$ skipped pixels in each of the $k - 1$ gaps. At $r = 1$ the formula gives $k$, the ordinary kernel.

The figure also shows a second way to see a dilated kernel. A 3-wide kernel at rate 4 does the same arithmetic as a 9-wide kernel whose entries in the gaps are fixed at 0. Those zeros are the "holes" of the name. They are fixed, and training never changes them, so they are not parameters: only the three weights are learned.

### The effective size of a 3 by 3 kernel at rates 1 to 4

With $k = 3$ the formula becomes $k_{eff} = 3 + 2(r - 1)$:

| Rate $r$ | Working | $k_{eff}$ | Pixels used | Share of the span used |
| --- | --- | --- | --- | --- |
| 1 | $3 + 2 \times 0$ | 3 | 9 | 9 of 9 |
| 2 | $3 + 2 \times 1$ | 5 | 9 | 9 of 25 |
| 3 | $3 + 2 \times 2$ | 7 | 9 | 9 of 49 |
| 4 | $3 + 2 \times 3$ | 9 | 9 | 9 of 81 |

The number of pixels used is always $3 \times 3 = 9$, one per weight; only the spacing changes. Rate 2 gives the same 5 by 5 span as an ordinary 5 by 5 kernel, with 9 weights in place of 25. The formula works for any kernel size: a 5 by 5 kernel at rate 2 spans $5 + 4 \times 1 = 9$, a 9 by 9 square, with its 25 weights.

The demo puts a 3 by 3 kernel in the middle of a 9 by 9 grid. Before tapping, work out the rate at which its span covers the whole grid. Then tap the rates and watch the share of the span that the nine taps use fall as the span grows.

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

The value $k_{eff}$ is the receptive field of one dilated layer on its own input. In a stack of layers, $k_{eff}$ takes the place of the kernel size in the receptive field formula, as a later section works out.

## The same nine weights, and a wider view

The kernel keeps its size. It is still 3 by 3, with nine weights and one bias, and it skips pixels between its taps instead of reading every pixel. So a dilated layer has exactly as many parameters as an ordinary layer with the same kernel size and the same number of filters ([Counting the parameters of a CNN, layer by layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/)): the same parameters, and a larger view.

Dilation can look like the growth of the receptive field from layer to layer, and it is a different thing. Stacking ordinary layers widens the view one layer at a time: the first layer sees 3 by 3, the next 5 by 5, and so on. A dilated layer has a wide view at once, in a single layer.

```figure
ways
Two ways for one value to depend on a 5-pixel stretch of the input. Stacked: two ordinary layers, each value reading 3 of the layer below. Dilated: one layer at rate 2, reading every second pixel of the stretch directly.
```

In two dimensions the stacked way costs two layers of 9 weights each, 18 per channel, and the dilated way costs one layer of 9. The stacked way reads every one of the 25 pixels of its 5 by 5 patch, and the dilated way reads 9 of them. The 16 skipped pixels are what dilation gives up for its wider view.

Dilation is also not a way to make the map smaller. Its aim is a larger receptive field, and with the right padding the map keeps its size exactly.

## How big the output is

The output-size formula of [Stride, padding and the output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/) holds for a dilated kernel, with $k_{eff}$ in place of $k$, because the kernel needs room for its whole span:

$$
O = \left\lfloor \frac{n + 2p - k_{eff}}{s} \right\rfloor + 1
$$

Here $n$ is the input's height (or width), $p$ the padding on each side, $s$ the stride and $O$ the output's height (or width). For a 32 by 32 map, a 3 by 3 kernel at rate 2 ($k_{eff} = 5$), padding 2 and stride 1:

$$
O = \frac{32 + 4 - 5}{1} + 1 = 31 + 1 = 32
$$

The map stays 32 by 32, so no resolution is lost. In general, same padding at stride 1 is $p = (k_{eff} - 1)/2$, and for a 3 by 3 kernel that is $p = r$: padding 1 at rate 1, 2 at rate 2, 4 at rate 4.

Without padding, a dilated kernel shrinks the map by $k_{eff} - 1$, more than an ordinary kernel does. Padding decides the size of the output. It does not change the receptive field, which $k_{eff}$ alone sets.

### One output of a dilated 3 by 3 kernel on a 7 by 7 input

The input is 7 by 7. Its numbers 1 to 16 sit on every second row and column, with zeros between them. The kernel is 3 by 3 with every weight 1, the rate is 2, and there is no bias. Work out which nine pixels the kernel reads at the top left position before looking at the figure.

```figure
sum54
The kernel at rate 2, placed at the top left, reads rows 0, 2 and 4 and columns 0, 2 and 4. Its nine taps hold 1, 2, 3, 5, 6, 7, 9, 10 and 11, which add up to 54.
```

At rate 2 the taps are 2 pixels apart, so from position (0, 0) they fall on rows 0, 2, 4 and columns 0, 2, 4. Every weight is 1, so the output is the sum of the nine pixels under the taps:

$$
\begin{aligned}
O(0,0) &= (1 + 2 + 3) + (5 + 6 + 7) + (9 + 10 + 11) \\
&= 6 + 18 + 30 = 54
\end{aligned}
$$

The span is 5 by 5, so on a 7 by 7 input with no padding the output is $7 - 5 + 1 = 3$ by 3. One step to the right, at position (0, 1), the taps fall on columns 1, 3 and 5, which hold only zeros, so that output is 0. In this input every value with an odd row or an odd column number is 0: the taps land on the numbers only when the window starts on an even row and an even column. The zeros in the output come from the input's own zeros, not from the dilation. The nine taps always land on the same evenly spaced grid of pixels, and pixels between them never enter that output. That pattern is the start of a problem with stacking dilated layers, met below.

## Why spread the weights: wide context at full resolution

In an ordinary CNN the receptive field starts small and grows layer by layer. The first layers must find fine detail such as edges, and later layers need wider context ([The receptive field](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/)). Pooling and strided convolution speed the growth up, and each halves the map. For classification that is fine: the answer is one label for the whole image, and where exactly the object sits does not matter.

Some tasks need an answer for every pixel. **Dense prediction** is the name for these tasks: the output is a map as large as the input. Two examples:

- semantic segmentation, a class label for every pixel (road, car, person), which comes in [Transfer learning, and what CNNs are used for](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/);
- depth estimation, how far away each pixel is.

Object detection, which finds objects and draws a box around each ([Images as numbers, and why a fully connected network fails on them](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/#what-a-network-is-asked-to-do-with-an-image)), has the same need: wide context to recognise an object, and fine resolution to place its box exactly.

To label one pixel of a road scene as "road", the network has to see a wide area around it, and the answer has to stay at the exact pixel. Dilated convolution gives both: a large receptive field without pooling or striding, so the map keeps its full resolution. Sound has the same need along time. WaveNet, a network that generates speech, uses dilated convolutions along a recording so that each output depends on a long stretch of earlier sound.

Different rates also give context at several sizes: dilated layers with rates 1, 2 and 4 side by side, all reading the same map, see patches of 3, 5 and 9 pixels a side at once.

In practice networks usually keep ordinary convolutions in their first layers, where edges are found, and use dilation in later layers to widen the view without shrinking the map further. When the input's finest detail matters little, for example in simple images, a network can use dilation from its first layers, so it starts with a wide view instead of building it up over several layers.

## What it costs

A dilated kernel skips pixels, so it can miss fine local information. Within one output it never reads two neighbouring pixels, so it cannot see the shape of a pattern only a pixel or two wide. A thin line can fall between the taps of some outputs and be missed there.

```figure
thin
A line one pixel wide, and two neighbouring outputs of a 3 by 3 kernel at rate 2. The first has its taps on either side of the line and misses it. The next has a column of three taps on it.
```

Missing fine detail is acceptable when the task needs wide context more than the finest detail, and it is the reason dilation is usually kept out of the very first layers.

Stacking layers with the same rate means each output reads only an evenly spaced subset of the inputs in its receptive field, and neighbouring outputs read separate subsets. This is called the **gridding effect**. Mixing the rates fixes it, as the stack of rates 1, 2 and 4 below shows.

Dilated layers also use more memory during the forward pass than a design that shrinks the map. Against a plain convolution of the same size the memory is about the same, but a strided or pooled layer halves the height and the width, so each halving a dilated design avoids keeps 4 times as many values. The reason is the same one that makes dilation useful: the maps stay at full size, and the memory a layer's output needs grows with its height times its width times its channels ([Convolution across colour channels, and stacks of feature maps](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/)).

## Several dilated layers in a row

The receptive field formula of [The receptive field](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/) adds $(k_l - 1)J_{l-1}$ at each layer, where $J$ is the jump, the product of the strides so far. For a dilated layer, $k_{eff}$ takes the place of $k$:

$$
RF_l = RF_{l-1} + (k_{eff,l} - 1)\,J_{l-1}
$$

Here $RF_l$ is the receptive field after layer $l$ (starting from $RF_0 = 1$), $k_{eff,l}$ is the effective kernel size of layer $l$ and $J_{l-1}$ is the jump before it. With every stride 1 the jump stays 1, so each layer adds $k_{eff} - 1$.

### The receptive field of three 3 by 3 layers with rates 1, 2 and 4

Three 3 by 3 layers at stride 1 have rates 1, 2 and 4. Work out each layer's $k_{eff}$ first, then add.

$$
\begin{aligned}
\text{layer 1: } k_{eff} &= 3 + 2 \times 0 = 3, & RF_1 &= 1 + 2 = 3 \\
\text{layer 2: } k_{eff} &= 3 + 2 \times 1 = 5, & RF_2 &= 3 + 4 = 7 \\
\text{layer 3: } k_{eff} &= 3 + 2 \times 3 = 9, & RF_3 &= 7 + 8 = 15
\end{aligned}
$$

One value of the third layer sees a 15 by 15 patch of the input. Three ordinary 3 by 3 layers see only 7 by 7, with the same 27 weights per channel.

```figure
stack
Top: with rates 1, 2 and 4, the inputs one value depends on grow from 3 to 7 to 15, with no gaps. Bottom: with rate 2 twice, they cover 5 of 9, every second input, and the gaps never fill.
```

The top panel shows why doubling rates work well. Each layer's taps land in the gaps the previous layers left, so the view grows to 15 with no input skipped. Adding a fourth layer at rate 8 gives $15 + 16 = 31$. With rates $1, 2, 4, \dots, 2^{L-1}$ the receptive field after $L$ layers is $2^{L+1} - 1$, which grows exponentially, while ordinary 3 by 3 layers give $2L + 1$, which grows by 2 per layer. That is how WaveNet reaches far back in time with few layers.

The bottom panel is the gridding effect. Both layers use rate 2, so every tap of both lands on an even offset from the centre, and the odd ones are never read. The receptive field formula says 9, and it counts the span; only 5 of those 9 inputs ever reach the output. The 7 by 7 example showed each output reading one evenly spaced subset, in two dimensions.

## Strided or dilated

A strided convolution and a dilated convolution can both stand in for a pooling layer, and they do opposite things to the map:

| Property | Strided convolution | Dilated convolution |
| --- | --- | --- |
| Output size | reduced | same as the input, with padding $p = r$ for 3 by 3 |
| Receptive field | increased | increased |
| Parameters | same as ordinary | same as ordinary |
| Downsampling (shrinking the map) | yes | no |
| Resolution lost | yes | no |
| Typical use | classification | segmentation |

The two grow the receptive field in different ways. A strided layer's own receptive field is just its kernel, but it multiplies the jump, so every later layer's kernel covers more of the input ([The receptive field](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/)). A dilated layer widens its own view and leaves the jump alone.

### A strided and a dilated layer on the same 64 by 64 input

The input is 64 by 64 with one channel, and each layer has 64 filters of 3 by 3. Layer A is strided, with stride 2 and padding 1, to shrink the map. Layer B is dilated, with rate 2, stride 1 and padding 2, to widen the view. Work out each output size before reading on.

$$
\begin{aligned}
\text{A: } O &= \left\lfloor \frac{64 + 2 - 3}{2} \right\rfloor + 1 = \lfloor 31.5 \rfloor + 1 = 32 \\
\text{B: } O &= \frac{64 + 4 - 5}{1} + 1 = 63 + 1 = 64
\end{aligned}
$$

In B, $k_{eff} = 3 + 2 \times 1 = 5$. Both layers have the same parameters, since dilation adds none:

$$
(3 \times 3 \times 1 + 1) \times 64 = 10 \times 64 = 640
$$

```figure
compare
The same input and the same 640 parameters. The strided layer halves the map to 32 by 32 and sees 3 by 3. The dilated layer keeps 64 by 64 and sees 5 by 5.
```

So the strided layer gives $32 \times 32 \times 64$ and a receptive field of 3 by 3, and the dilated layer gives $64 \times 64 \times 64$ and a receptive field of 5 by 5, for the same 640 parameters. (With a colour input of 3 channels, each count would be $(27 + 1) \times 64 = 1{,}792$, still the same for both.)

Two questions test the choice. Answer each before reading the answer.

Every pixel of a road scene must be labelled, and each pixel needs wide context to be labelled correctly. Strided or dilated? Dilated, because it gives a large receptive field without losing resolution, and a label per pixel needs the full resolution.

A network should drop a pooling layer without losing resolution and without adding parameters. What replaces it? A dilated convolution: it grows the receptive field as pooling did, keeps the map at full size, and has as many parameters as the ordinary convolution it replaces.

## What to remember

- A dilated (atrous) convolution spreads a kernel's taps apart. At rate $r$ there are $r - 1$ skipped pixels between neighbouring taps; rate 1 is ordinary convolution.
- The effective kernel size is $k_{eff} = k + (k - 1)(r - 1)$. A 3 by 3 kernel spans 3, 5, 7 and 9 at rates 1 to 4, always with 9 weights.
- Dilation adds no parameters. It widens one layer's view at once, which is different from the receptive field growing layer by layer.
- The output size uses $k_{eff}$: $\lfloor (n + 2p - k_{eff})/s \rfloor + 1$. Padding $p = r$ keeps a 3 by 3 dilated layer's map at full size.
- Dilated convolution suits dense prediction, such as segmentation, and audio: wide context at full resolution. Strided convolution shrinks the map and suits classification. Both can replace pooling.
- The costs: fine detail between taps can be missed, the same rate stacked reads only every second input in each output's field (gridding), and full-size maps take more memory. Rates that double, 1, 2, 4, fill the gaps and grow the receptive field to 3, 7, 15.

## Test yourself

1. Work out $k_{eff}$ and the number of weights, without the bias, for a 3 by 3 kernel at rate 3. A 28 by 28 map goes through it at stride 1. How big is the output with no padding? What padding keeps it at 28 by 28?
2. On the 7 by 7 input of the worked example, with the same all-ones kernel at rate 2, compute the outputs at positions (0, 2), (2, 0) and (2, 2).
3. "A dilated 3 by 3 layer at rate 2 sees a 5 by 5 patch, so it has 25 weights per channel, and it is used to make the map smaller." Say what is wrong with this sentence.
4. Which fits, strided or dilated convolution: (a) a phone app that says whether a photo shows a cat or a dog; (b) marking every pixel of a tumour in a medical scan, where the shape of the surrounding tissue matters; (c) a speech model where each output must depend on a long stretch of earlier sound?
5. Four 3 by 3 layers at stride 1 have rates 1, 2, 4 and 8. What is the receptive field after the fourth layer? How many ordinary 3 by 3 layers at stride 1 would reach the same size? Use the rule $1 + L(k - 1)$ from [How a CNN is built](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/).
6. Draw a 7 by 7 grid from memory and mark the taps and the span of a 3 by 3 kernel at rate 3, placed in the middle.

> **Answers.**
>
> 1. $k_{eff} = 3 + 2 \times 2 = 7$, so the kernel spans 7 by 7, still with 9 weights: the rate changes the span and never the number of weights. With no padding, $28 - 7 + 1 = 22$, so 22 by 22. Padding $p = (7 - 1)/2 = 3$ gives $(28 + 6 - 7) + 1 = 28$.
> 2. At (0, 2) the taps are rows 0, 2, 4 and columns 2, 4, 6. At (2, 0) they are rows 2, 4, 6 and columns 0, 2, 4. At (2, 2) they are rows 2, 4, 6 and columns 2, 4, 6. Adding the nine pixels under the taps, row by row:
>
>    $$
>    \begin{aligned}
>    O(0,2) &= 9 + 21 + 33 = 63 \\
>    O(2,0) &= 18 + 30 + 42 = 90 \\
>    O(2,2) &= 21 + 33 + 45 = 99
>    \end{aligned}
>    $$
>
>    The whole output has rows 54, 0, 63; then 0, 0, 0; then 90, 0, 99.
> 3. Two things. The layer has 9 weights per channel, not 25: the 16 pixels between the taps are skipped, and the zeros in the gaps are fixed, not learned. And dilation is not for shrinking the map: with padding 2 at stride 1 the map keeps its size. Its purpose is a larger receptive field.
> 4. (a) Strided, or pooling: one label for the whole image, so shrinking the map loses nothing that matters, and a smaller map is cheaper on a phone. (b) Dilated: a label per pixel needs full resolution, and the wide view takes in the surrounding tissue. (c) Dilated, along time, with rates that double, as in WaveNet.
> 5. $k_{eff}$ is 3, 5, 9 and 17, so the receptive field is $3$, $3 + 4 = 7$, $7 + 8 = 15$, $15 + 16 = 31$. Ordinary layers give $1 + 2L$, and $1 + 2L = 31$ needs $L = 15$ layers.
> 6. The taps are at rows and columns 0, 3 and 6, the corners, the middles of the edges and the centre, so the span is the whole 7 by 7 grid. Between two neighbouring taps there are two empty pixels.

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
