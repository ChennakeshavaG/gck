---
title: "Stride, padding and the output-size formula"
date: 2026-12-20
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "How stride and padding set the size of a feature map, where the floor and the + 1 in the output-size formula come from, and reading the sizes of a whole network forwards and backwards."
---

A convolution slides a [kernel over an image, producing one value at each position where the kernel fits](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/). With stride 1 and no padding, an image $n$ pixels wide and a kernel $k$ pixels wide give $n - k + 1$ positions. Two settings change that count: **stride**, how far the kernel jumps between positions, and **padding**, a border of zeros placed around the image before the convolution starts. Together with the image size and kernel size, these two numbers are enough to find the height and width of a feature map, through a single formula.

## Stride

The **stride** is the number of pixels the kernel moves from one position to the next, both across and down. It was [first named in the tour of network architectures](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/). As with the [6 by 6 image from the step-by-step post](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/), rows and columns are counted from 0.

Take a 3 by 3 kernel on a 5 by 5 image. At stride 1 the kernel starts at columns 0, 1, 2 and rows 0, 1, 2, giving 9 positions and a 3 by 3 map. At stride 2 it starts at columns 0 and 2 and rows 0 and 2, giving 4 positions and a 2 by 2 map. After the last position in a row, the kernel goes back to the left edge and drops down by the stride. Think of it as a magnifying glass over a page: at stride 2 it jumps two pixels at a time and never rests on the positions in between.

```figure
stride
A 3 by 3 kernel on a 5 by 5 image at stride 1 (9 positions, 3 by 3 map) and at stride 2 (4 positions, 2 by 2 map).
```

A skipped position is not the same as a skipped pixel. The 3 by 3 kernel at stride 2 still covers every pixel of the 5 by 5 image, because neighbouring windows overlap by one column. Pixels between two starting positions go uncovered only when the stride is larger than the kernel. At the end of a row, any stride above 1 can leave the last few pixels uncovered (more on that when we reach padding).

Why does skipping positions lose little? Neighbouring pixels in a natural image are usually alike, a property called **spatial coherence**. Two windows one pixel apart see almost the same pixels and produce similar values. So a map built from every second window keeps most of the information the full map contains.

There are several reasons to use a stride above 1:

- **Smaller map.** Stride 2 roughly halves the height and width, so later layers work on about a quarter as many values.
- **Learned downsampling.** The kernel's weights are trained, unlike [pooling](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/), which shrinks a map by a fixed rule with no weights. A strided convolution can take pooling's place.
- **Less computation.** Fewer positions means fewer multiplications in this layer and in every layer after it.
- **Larger receptive field.** Each value in later layers depends on a larger part of the original image. The [receptive field post](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/) looks at this in detail.

The cost is spatial resolution: fewer values means less precision about where a feature sits.

Three common ways to make a feature map smaller:

| Way | Shrinks each side by | Learns? |
| --- | --- | --- |
| convolution, no padding, stride 1 | $k - 1$ | yes |
| convolution, stride $s > 1$ | about a factor $s$ | yes |
| pooling | about a factor of its stride | no |

## Padding

**Padding** means adding rows and columns of zeros around the image before the convolution. With padding $p$, there are $p$ rows of zeros on the top, $p$ on the bottom, $p$ columns on the left, and $p$ on the right, so each direction grows by $2p$. Because the added values are zeros, padding is also called **zero padding**.

Consider the [6 by 6 image](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/) with padding 1. It becomes 8 by 8. Running filter 1 (the diagonal detector, with rows 1 −1 −1 / −1 1 −1 / −1 −1 1) at stride 1 gives a 6 by 6 map, the same size as the original image. Windows that sit entirely inside the image produce the same values as before, so the inner 4 by 4 of the padded map matches the map without padding. Windows that hang over the edge read some zeros. Because a zero adds nothing to the weighted sum, each of those windows sums only the real pixels it covers.

```figure
padded
The 6 by 6 image with padding 1 (8 by 8), convolved with filter 1 at stride 1. The map is 6 by 6. The highlighted outer ring is new; the inner 4 by 4 is the unpadded map.
```

No pixel of the original image is changed. Padding serves three purposes.

**Reason 1: the edges.** Without padding, a corner pixel of a 5 by 5 image falls inside only 1 of the 9 positions of a 3 by 3 kernel at stride 1, while the centre pixel falls inside all 9. Features at the edge therefore have little effect on the map. With padding 1, a corner pixel is covered by 4 windows, other edge pixels by 6, and inner pixels by 9. The edge still contributes less than the centre, but the difference is much smaller.

```figure
cover
How many positions of a 3 by 3 kernel at stride 1 cover each pixel of a 5 by 5 image, without padding and with padding 1.
```

**Reason 2: shrinking.** A 3 by 3 kernel at stride 1 without padding takes 2 off the height and 2 off the width at every layer. A 32 by 32 input becomes 30 after one layer, 22 after five, and 12 after ten. A deep network runs out of image. With padding 1, every 3 by 3 layer keeps the map at 32 by 32, and it shrinks only where the designer chooses, by pooling or by stride.

**Reason 3: leftover pixels.** The kernel and stride may not divide the image evenly. A 3-wide kernel at stride 2 on a row of 6 pixels leaves the sixth pixel uncovered. Padding can extend the row so that every real pixel falls inside at least one window.

The zeros go on every side, the same number on each. They are not placed only after the last pixels of one row.

<details class="answers">
<summary>Deeper: four questions about padding</summary>

- **Can padding be more than 1?** Yes. It is a setting, like the stride: 1, 2, or more. A larger kernel needs more padding to keep the map the same size.
- **Is it needed at stride 1, when nothing is left over?** It is still useful, because the map shrinks by $k - 1$ at every layer and corners are covered less.
- **Would a smaller kernel work instead?** A smaller kernel shrinks the map less and has fewer weights (9 per channel for a 3 by 3 kernel, 25 for a 5 by 5), but any kernel wider than 1 still shrinks it.
- **Is padding needed because the image is not square?** No. Height and width are worked out separately.

</details>

Three standard amounts of padding have names. The outputs are for stride 1:

| Name | $p$ | Output |
| --- | --- | --- |
| valid | 0 | $n - k + 1$ |
| same | $(k - 1)/2$ | $n$ |
| full | $k - 1$ | $n + k - 1$ |

For $n = 32$ and $k = 3$: valid gives 30, same gives 32, full gives 34.

**Valid** padding is no padding at all. Every window sits entirely inside the image, and every output value comes from real pixels only. **Same** padding adds just enough zeros that at stride 1 the output has the same size as the input. The exact $p$ requires an odd $k$. **Full** padding places the kernel at every position where it overlaps the image by at least one pixel.

## The output-size formula

The formula works along one direction. Given input size $n$, kernel size $k$, padding $p$, and stride $s$, the output size is:

$$
O = \left\lfloor
  \frac{n + 2p - k}{s}
\right\rfloor + 1
$$

Here $\lfloor \cdot \rfloor$ means "floor": round down to a whole number. The formula applies when the kernel is no wider than the padded row, that is, when $k \le n + 2p$.

The [convolution-by-hand post](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/) gave the version without padding and explained why the floor appears. The only new term is $2p$: padding $p$ on each side makes the row $n + 2p$ cells long before the kernel starts.

Where each piece comes from:

- The left edge of the kernel has room to move $n + 2p - k$ cells from its first position to its last.
- Dividing by $s$ gives the number of jumps the kernel can make.
- The floor drops any fractional jump: a partial step cannot be taken.
- The $+ 1$ counts the starting position, before any jump.

```figure
positions
Two rows of cells with a kernel 3 wide at stride 2. Top row: 5 pixels with padding 1, 7 cells, room 4, exactly 2 jumps, 3 positions. Bottom row: 6 pixels with no padding, room 3, 1.5 rounded down to 1 jump, 2 positions; the sixth pixel is never covered.
```

In the top row, 5 pixels with one zero at each end give 7 cells. Room is $7 - 3 = 4$, which is exactly 2 jumps of 2, so there are 3 positions. In the bottom row, 6 pixels with no padding give room $6 - 3 = 3$. Dividing $3/2 = 1.5$, the floor gives 1 jump, so 2 positions, and the sixth pixel is never covered.

The interactive demo below shows the formula on a single row. Buttons change $n$, $k$, $p$, and $s$. Brackets above the row mark the kernel's positions, cells below show the outputs, and any cell never covered is marked "unused". It starts at $n = 6$, $k = 3$, $p = 0$, $s = 2$, the bottom row of the figure above, with pixel 6 unused. Try predicting what $p = 1$ changes before you tap it. Then set $s = 1$: no choice of $n$ and $k$ (with the kernel fitting) leaves a cell unused. Make $s$ larger than $k$: cells drop out between positions.

```js canvas title="Kernel positions along one row" size=340x532 hide-code
// The output-size formula on one row of an image. The row holds n
// pixels with p zeros of padding at each end. A kernel k cells wide
// starts at the left and jumps s cells at a time; each place it fits is
// drawn as a bracket above the row and gives one output cell below it.
// Cells that no position covers are marked "unused". Tap - and + to
// change n, k, p and s; "start again" goes back to the first setting.
var START = { n: 6, k: 3, p: 0, s: 2 };
var LIMITS = { n: [3, 12], k: [1, 7], p: [0, 3], s: [1, 4] };
var v = {};
function reset() { for (var key in START) v[key] = START[key]; }
reset();
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', GRID = '#4a4e5c', CELL = '#2a2d38';
var PAD = '#1d1f27', WIN = '#f4d35e', OUT = '#7895d8', BAD = '#ff4d6d';
// Layout, in canvas units.
var ROW_Y = 160, OUT_Y = 236, SUM_Y = 300;
var GROUPS = [
  { key: 'n', x: 8, y: 372 }, { key: 'k', x: 176, y: 372 },
  { key: 'p', x: 8, y: 426 }, { key: 's', x: 176, y: 426 }
];
var BTN = 44, RESET = { x: 8, y: 480, w: 140, h: 44 };
var NAMES = { n: 'n', k: 'k', p: 'p', s: 's' };
var COLOURS = { n: TEXT, k: WIN, p: DIM, s: TEXT };

// Everything the picture needs, worked out from n, k, p and s.
function work() {
  var N = v.n + 2 * v.p;                  // the padded row
  var r = { N: N, fits: v.k <= N, starts: [], covered: [] };
  for (var i = 0; i < N; i++) r.covered.push(false);
  if (!r.fits) return r;
  r.room = N - v.k;                       // how far the left edge can move
  r.steps = Math.floor(r.room / v.s);     // whole jumps that still fit
  r.out = r.steps + 1;                    // + 1 for the starting position
  for (i = 0; i < r.out; i++) {
    var st = i * v.s;
    r.starts.push(st);
    for (var j = st; j < st + v.k; j++) r.covered[j] = true;
  }
  r.unused = r.covered.filter(function (c) { return !c; }).length;
  return r;
}
function nice(x) { return Number.isInteger(x) ? String(x) : String(Math.round(x * 100) / 100); }

function draw() {
  var r = work();
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'middle';
  ctx.font = '13px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  ctx.fillText('n = ' + v.n + ', k = ' + v.k + ', p = ' + v.p + ', s = ' + v.s, 8, 16);
  // The row: padding zeros dark and dashed, image pixels numbered.
  var c = Math.min(30, Math.floor((w - 16) / r.N));
  var x0 = Math.round((w - r.N * c) / 2);
  for (var i = 0; i < r.N; i++) {
    var pad = i < v.p || i >= r.N - v.p, x = x0 + i * c;
    ctx.fillStyle = pad ? PAD : CELL;
    ctx.fillRect(x, ROW_Y, c, c);
    ctx.setLineDash(pad ? [3, 2] : []);
    ctx.strokeStyle = GRID; ctx.lineWidth = 1;
    ctx.strokeRect(x + 0.5, ROW_Y + 0.5, c - 1, c - 1);
    ctx.setLineDash([]);
    ctx.fillStyle = DIM; ctx.font = '12px monospace'; ctx.textAlign = 'center';
    ctx.fillText(pad ? '0' : String(i - v.p + 1), x + c / 2, ROW_Y + c / 2 + 1);
    if (r.fits && !r.covered[i]) {
      ctx.strokeStyle = BAD; ctx.lineWidth = 2;
      ctx.strokeRect(x + 2, ROW_Y + 2, c - 4, c - 4);
    }
  }
  if (r.fits && r.unused > 0) {
    ctx.fillStyle = BAD; ctx.font = '12px monospace'; ctx.textAlign = 'right';
    ctx.fillText('unused: ' + r.unused, w - 8, ROW_Y + c + 14);
  }
  // One bracket per kernel position, stacked above the row.
  if (r.fits) {
    var gap = Math.min(8, Math.floor(104 / r.out));
    ctx.strokeStyle = WIN; ctx.lineWidth = 2;
    r.starts.forEach(function (st, k) {
      var y = ROW_Y - 10 - gap * (r.out - 1 - k);
      var a = x0 + st * c + 2, b = x0 + (st + v.k) * c - 2;
      ctx.beginPath(); ctx.moveTo(a, y + 5); ctx.lineTo(a, y); ctx.lineTo(b, y); ctx.lineTo(b, y + 5); ctx.stroke();
    });
    ctx.fillStyle = WIN; ctx.font = '12px monospace'; ctx.textAlign = 'left';
    ctx.fillText('kernel positions: ' + r.out, 8, 38);
  }
  // The output row: one cell per position.
  ctx.font = '13px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  if (r.fits) {
    ctx.fillText('output: ' + r.out + (r.out === 1 ? ' value' : ' values'), 8, OUT_Y - 14);
    var oc = Math.min(30, Math.floor((w - 16) / r.out));
    var ox = Math.round((w - r.out * oc) / 2);
    for (i = 0; i < r.out; i++) {
      ctx.fillStyle = OUT; ctx.globalAlpha = 0.35;
      ctx.fillRect(ox + i * oc + 1, OUT_Y + 1, oc - 2, oc - 2);
      ctx.globalAlpha = 1; ctx.strokeStyle = OUT; ctx.lineWidth = 1;
      ctx.strokeRect(ox + i * oc + 0.5, OUT_Y + 0.5, oc - 1, oc - 1);
      ctx.fillStyle = TEXT; ctx.font = '12px monospace'; ctx.textAlign = 'center';
      ctx.fillText(String(i + 1), ox + i * oc + oc / 2, OUT_Y + oc / 2 + 1);
    }
  } else {
    ctx.fillStyle = BAD;
    ctx.fillText('the kernel is wider than the padded row', 8, OUT_Y);
  }
  // The formula with the numbers put in.
  ctx.font = '13px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  ctx.fillText('O = floor((n + 2p − k) / s) + 1', 8, SUM_Y);
  ctx.fillText('  = floor((' + v.n + ' + ' + 2 * v.p + ' − ' + v.k + ') / ' + v.s + ') + 1', 8, SUM_Y + 20);
  if (r.fits) {
    var q = r.room / v.s;
    var line = Number.isInteger(q)
      ? '  = ' + q + ' + 1 = ' + r.out
      : '  = floor(' + nice(q) + ') + 1 = ' + r.steps + ' + 1 = ' + r.out;
    ctx.fillText(line, 8, SUM_Y + 40);
    ctx.fillStyle = Number.isInteger(q) ? DIM : BAD;
    ctx.fillText(Number.isInteger(q) ? 'exact: the last jump ends at the edge' : 'not exact: rounded down', 8, SUM_Y + 60);
  }
  // The controls: - and + for each of n, k, p and s.
  GROUPS.forEach(function (g) {
    ctx.strokeStyle = DIM; ctx.lineWidth = 2;
    ctx.strokeRect(g.x + 1, g.y + 1, BTN - 2, BTN - 2);
    ctx.strokeRect(g.x + 116 + 1, g.y + 1, BTN - 2, BTN - 2);
    ctx.fillStyle = TEXT; ctx.font = '18px monospace'; ctx.textAlign = 'center';
    ctx.fillText('−', g.x + BTN / 2, g.y + BTN / 2 + 1);
    ctx.fillText('+', g.x + 116 + BTN / 2, g.y + BTN / 2 + 1);
    ctx.fillStyle = COLOURS[g.key]; ctx.font = '14px monospace';
    ctx.fillText(NAMES[g.key] + ' = ' + v[g.key], g.x + 80, g.y + BTN / 2 + 1);
  });
  ctx.strokeStyle = DIM; ctx.lineWidth = 2;
  ctx.strokeRect(RESET.x + 1, RESET.y + 1, RESET.w - 2, RESET.h - 2);
  ctx.fillStyle = TEXT; ctx.font = '14px monospace'; ctx.textAlign = 'center';
  ctx.fillText('start again', RESET.x + RESET.w / 2, RESET.y + RESET.h / 2 + 1);
}

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.changedTouches ? e.changedTouches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
function inside(p, x, y, bw, bh) { return p.x >= x && p.x <= x + bw && p.y >= y && p.y <= y + bh; }
var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var p = getPos(e), hit = false;
  GROUPS.forEach(function (g) {
    var lim = LIMITS[g.key];
    if (inside(p, g.x, g.y, BTN, BTN)) { v[g.key] = Math.max(lim[0], v[g.key] - 1); hit = true; }
    if (inside(p, g.x + 116, g.y, BTN, BTN)) { v[g.key] = Math.min(lim[1], v[g.key] + 1); hit = true; }
  });
  if (inside(p, RESET.x, RESET.y, RESET.w, RESET.h)) { reset(); hit = true; }
  if (!hit) return;            // a touch elsewhere still scrolls the page
  e.preventDefault();
  draw();
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
draw();
```

With $p = 1$ on the 6-pixel row: 8 cells, room $8 - 3 = 5$, $\lfloor 5/2 \rfloor + 1 = 2 + 1 = 3$ positions. One cell is still unused, but it is now a padding zero, so every real pixel is covered.

A note that is easy to get wrong: this $+ 1$ counts the starting position. It is not the bias term. The bias is a separate $+ 1$ that appears in the [parameter count of a layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/).

**Height and width separately.** If the input is $n_h$ high and $n_w$ wide, run the formula once for the height and once for the width.

**The formula says nothing about depth.** The depth of a convolution's output equals the number of [filters, one map per filter](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/).

<details class="answers">
<summary>Deeper: what one more input channel changes</summary>

If the input gains an extra channel (say infrared beside red, green, and blue), filters in the first layer get deeper and therefore have more weights, but the output height, width, and depth are all unchanged, so no later layer changes either.

</details>

**Pooling** uses the same formula, with the pooling window as $k$ and usually no padding. A 2 by 2 pool at stride 2 on an even $n$: $(n - 2)/2 + 1 = n/2$. On an odd $n$ the floor rounds down: 45 gives 22. Pooling keeps the depth.

**A 1 by 1 kernel** at stride 1 with no padding: $n - 1 + 1 = n$, so the spatial size is unchanged. This is the [1 by 1 convolution](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/).

**ReLU** ($\max(0, z)$, [introduced earlier](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/)) and dropout act on each value independently and leave the shape unchanged.

**Same padding from the formula.** Set the output to $n$ at stride 1 and solve for $p$:

$$
\begin{aligned}
n + 2p - k + 1 &= n \\
2p &= k - 1 \\
p &= \frac{k - 1}{2}
\end{aligned}
$$

So $p = 1$ for a 3 by 3 kernel, 2 for 5 by 5, and 3 for 7 by 7. When $k$ is even, $(k - 1)/2$ is not a whole number and the zeros cannot be split equally between two sides. This is one reason kernels are mostly odd. Another is that an odd kernel has a centre pixel.

Using that same $p$ with stride $s$ gives $\lfloor (n - 1)/s \rfloor + 1$, which equals $n/s$ rounded up. So stride 2 with same padding halves an even side exactly.

## A 7 by 7 convolution with stride 2

Given: input $224 \times 224 \times 3$, 64 filters of 7 by 7, stride 2, padding 3. Find: output size, number of values in it, how much of the image each value sees.

With $n = 224$, $k = 7$, $p = 3$, $s = 2$:

$$
\begin{aligned}
O &= \left\lfloor
  \frac{224 + 6 - 7}{2}
\right\rfloor + 1 \\
&= \left\lfloor
  \frac{223}{2}
\right\rfloor + 1 \\
&= 111 + 1 = 112
\end{aligned}
$$

The output is 112 along both height and width. The image is square and the same $k$, $p$, and $s$ apply in both directions, so one calculation gives both. The depth is 64, one map per filter: output $112 \times 112 \times 64$.

Notice that 3 is same padding for a 7 by 7 kernel, so stride 2 halves each side: $224/2 = 112$. Same padding with stride 2 is a common way to halve a feature map.

```figure
firstlayer
Input 224 by 224 by 3 with a 7 by 7 window highlighted, an arrow for 64 filters at stride 2 with padding 3, and output 112 by 112 by 64. Height and width drawn to scale, depth not.
```

The **activations** of a layer are the values it outputs. Their count is height times width times depth:

$$
\begin{aligned}
&112 \times 112 \times 64 \\
&= 12{,}544 \times 64 \\
&= 802{,}816
\end{aligned}
$$

Each activation is the output of one neuron: one filter at one position. So 802,816 is also the number of neurons in this layer. [ReLU](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) acts on each value and leaves the count unchanged. The [memory these activations need](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/) is covered in the post on convolution across channels.

Each value comes from one 7 by 7 window of the image, through all three channels: a [receptive field](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/) of $7 \times 7$, which grows in later layers.

## The shape after each of five layers

Input: $32 \times 32 \times 3$. The network has five layers: conv with 32 filters, max pool, conv with 64 filters, max pool, conv with 128 filters. Every convolution uses a 3 by 3 kernel, stride 1, padding 1. Every pooling uses a 2 by 2 window, stride 2.

Before looking at the figure below, try working out the shape after each layer.

```figure
shapes
The shape after each of the five layers, drawn to scale: block height is the side of the map, block width is the number of channels.
```

The middle column is the formula with the top of its fraction worked out: $32 + 2 - 3 = 31$ for the first convolution, $32 - 2 = 30$ for the first pooling.

| Layer | Height and width | Depth |
| --- | --- | --- |
| input | 32 | 3 |
| conv | $31 + 1 = 32$ | 32 |
| pool | $30/2 + 1 = 16$ | 32 |
| conv | $15 + 1 = 16$ | 64 |
| pool | $14/2 + 1 = 8$ | 64 |
| conv | $7 + 1 = 8$ | 128 |

The output of the last layer is $8 \times 8 \times 128$.

Padding 1 is same padding for a 3 by 3 kernel, so each convolution keeps the spatial size. Each pooling halves it.

A question worth asking: which formula doubles the depth from 32 to 64 to 128? None. The formula gives height and width only. The depth equals the number of filters, which the designer chooses. Pooling operates on each map separately and keeps the depth unchanged.

Halving the side while doubling the number of channels at each stage is a [common design pattern](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/).

## Reading the sizes from code

The two common Python libraries for neural networks, PyTorch and Keras, let you leave out any setting that has its default value. The defaults are:

| | Conv | Pooling |
| --- | --- | --- |
| stride | 1 | the window size |
| padding | 0 | 0 |

A pooling layer written with only its window size, say 2, means 2 by 2 at stride 2.

In Keras, `padding="valid"` is $p = 0$, the default. `padding="same"` makes the output $n/s$ rounded up, for any $k$. PyTorch takes the number itself, as in `padding=1`.

<details class="answers">
<summary>Deeper: how "same" places its zeros</summary>

Keras adds only as many zeros as the output size needs. Where they cannot be split equally, the extra one goes at the bottom and on the right. For a side of 224 with a kernel 7 wide at stride 2 it adds 5 zeros, 2 before and 3 after, where `padding=3` in PyTorch adds 6. The output is 112 either way, with the windows one pixel apart.

PyTorch also accepts `padding="same"` in a convolution, but only at stride 1.

</details>

PyTorch `Conv2d(8, 16, 4)` means: 8 input channels, 16 filters, kernel size 4, in that order. Keras `Conv2D(16, (4, 4))` means: 16 filters, kernel size 4 by 4. Keras does not write the input channels; it takes them from the layer before.

Both libraries round down in pooling by default.

Here is a network for a one-channel input, 96 high and 128 wide. Work out the shape after each convolution and pooling layer. Does 1120 at the end fit?

```python
nn.Conv2d(1, 8, 5, padding=2),
nn.ReLU(),
nn.MaxPool2d(2),
nn.Conv2d(8, 16, 4),
nn.ReLU(),
nn.MaxPool2d(2),
nn.Conv2d(16, 32, 2, stride=2),
nn.ReLU(),
nn.MaxPool2d(3, stride=2),
nn.Flatten(),
nn.Linear(1120, 6),
```

The method: for each layer, write down $k$, $p$, and $s$, then run the height through the formula, then the width. Depth equals the number of filters at a convolution and stays the same at a pooling layer. The output of one layer is the input to the next.

1. **Conv**, $k = 5$, $p = 2$, $s = 1$. This is same padding for a 5 by 5 kernel, so the spatial size is unchanged. Shape: $96 \times 128 \times 8$.

2. **Pool**, $k = 2$, $s = 2$. Height: $94/2 + 1 = 48$. Width: $126/2 + 1 = 64$. Shape: $48 \times 64 \times 8$.

3. **Conv**, $k = 4$, $p = 0$, $s = 1$. Height: $48 - 4 + 1 = 45$. Width: $64 - 4 + 1 = 61$. Shape: $45 \times 61 \times 16$.

4. **Pool**, $k = 2$, $s = 2$. Height: $\lfloor 43/2 \rfloor + 1 = 22$. Width: $\lfloor 59/2 \rfloor + 1 = 30$. Shape: $22 \times 30 \times 16$. Here the floor does its work: the last row and last column of the 45 by 61 maps are not covered.

5. **Conv**, $k = 2$, $p = 0$, $s = 2$. Height: $20/2 + 1 = 11$. Width: $28/2 + 1 = 15$. Shape: $11 \times 15 \times 32$.

6. **Pool**, $k = 3$, $s = 2$. Height: $8/2 + 1 = 5$. Width: $12/2 + 1 = 7$. Shape: $5 \times 7 \times 32$. The window is 3 with stride 2, so it overlaps. "Pooling halves" is not a safe shortcut here: 11 gives 5, and 15 gives 7.

[Flattening](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/) puts every value in one row: $5 \times 7 \times 32 = 1{,}120$. That matches the first number of `nn.Linear`.

The [first fully connected layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/) takes 1,120 inputs and produces 6 outputs: $1{,}120 \times 6 + 6 = 6{,}726$ parameters, one bias per output.

A wrong first number in `nn.Linear` causes a size-mismatch error the moment an image goes through. The fix: work out the shape of the last feature maps and multiply height by width by depth.

Common mistakes to watch for: forgetting the floor, putting the number of input channels in the shape instead of the number of filters, giving a pooling layer a new depth, and using the convolution stride default (1) where a pooling layer's stride default is its window size.

PyTorch puts the channels first in a shape, like $(8, 96, 128)$. Keras by default puts them last, like $(96, 128, 8)$. The numbers are the same. When a whole batch goes through, the number of images comes before them.

## Working backwards from the sizes

Sometimes the sizes are known and a setting is missing.

**Number of filters:** read it off as the depth of the output.

**Kernel size, when $p$ and $s$ are known.** At stride 1:

$$
k = n + 2p - O + 1
$$

At stride 1 with no padding, this simplifies to $k = n - O + 1$.

With a larger stride, try the likely kernel sizes in the formula. The floor can let more than one kernel give the same output. For example, with $n = 45$, $s = 2$, $p = 0$, both $k = 2$ and $k = 3$ give an output of 22.

Stride and padding must either be given or be the defaults: one output size alone does not fix all three settings.

Here is a network with Keras defaults everywhere and four blanks, numbered 1 to 4 in square brackets. A number that appears twice is the same blank. What are they?

```python
Conv2D(32, (9, 9)),
MaxPooling2D((2, 2)),
Conv2D([1], ([2], [2])),    # gives 90 x 90 x 64
MaxPooling2D((2, 2)),
Conv2D(128, ([3], [3])),    # gives 41 x 41 x 128
MaxPooling2D(([4], [4])),   # halves the side
```

The input is $200 \times 200 \times 3$. Try filling the four blanks before reading the working.

Start by going forwards to the first blank. The first convolution: $200 - 9 + 1 = 192$. After pooling: $192/2 = 96$. The input to the second convolution is $96 \times 96 \times 32$.

- **Blank 1** is the depth of the output: 64.
- **Blank 2**: input side 96, output side 90, so $k = 96 - 90 + 1 = 7$.
- After pooling: $90/2 = 45$. The input to the third convolution is $45 \times 45 \times 64$.
- **Blank 3**: $k = 45 - 41 + 1 = 5$.
- **Blank 4**: the comment says it halves the side, so 2. The input is 41, which is odd, so $\lfloor 39/2 \rfloor + 1 = 20$: half, rounded down.

As a check: put the answers back and run the formula forwards through every layer.

## Ending in a 1 by 1 map

When the kernel is as large as the map and there is no padding, the formula gives $\lfloor 0/s \rfloor + 1 = 1$: one position. Each filter produces a single number.

This can replace [flattening followed by a fully connected layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/). Suppose the last feature maps are $4 \times 4 \times 12$ and there are 10 classes.

- Flatten to 192, then a fully connected layer with 10 outputs: $192 \times 10 + 10 = 1{,}930$ parameters.
- 10 filters of 4 by 4, no padding, each 12 channels deep: output $1 \times 1 \times 10$. Parameters: $(4 \times 4 \times 12 + 1) \times 10 = 1{,}930$. The same weighted sums, the same parameter count. Softmax follows as before.

<details class="answers">
<summary>Deeper: a way with fewer parameters</summary>

Another way, which computes a different function: 10 filters of [1 by 1](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/) give $4 \times 4 \times 10$, then average pooling over the whole 4 by 4 gives $1 \times 1 \times 10$. Only $(12 + 1) \times 10 = 130$ parameters.

</details>

**[Global average pooling](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/)** is average pooling with a window as large as the map. It takes $H \times W \times C$ to $1 \times 1 \times C$, whatever $H$ and $W$ are.

## Stride or pooling

Both can halve the spatial size. Start with $32 \times 32 \times 64$, apply 128 filters of 3 by 3 with padding 1, and end at $16 \times 16 \times 128$. Two routes:

- **Stride 1, then 2 by 2 max pooling.** The convolution gives 32 by 32, the pooling gives 16 by 16. The filter visits $32 \times 32 = 1{,}024$ positions.
- **Stride 2, no pooling.** $\lfloor 31/2 \rfloor + 1 = 16$. The filter visits $16 \times 16 = 256$ positions, a quarter as many.

The [parameter count](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/) is the same either way: $(3 \times 3 \times 64 + 1) \times 128 = 73{,}856$. Pooling adds no parameters, and stride does not change the count.

Choose stride for less computation, no extra layer, and downsampling that is learned (most positions are never computed). Choose max pooling when you want every position computed and the strongest response in each block kept, so that a small shift inside the block changes the output little. The rule is fixed and there is nothing to learn.

## Output sizes in well-known networks

Each row below is a layer setting met in practice. The networks named come in the post on [LeNet, AlexNet, and ResNet](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/). Try working out each output before looking at the answers.

1. LeNet-style first convolution: $n = 32$, $k = 5$, $p = 0$, $s = 1$.
2. Convolution with same padding: $n = 32$, $k = 3$, $p = 1$, $s = 1$.
3. AlexNet's first convolution: $n = 227$, $k = 11$, $p = 0$, $s = 4$.
4. ResNet's first convolution: $n = 224$, $k = 7$, $p = 3$, $s = 2$.
5. 2 by 2 max pooling: $n = 28$, $k = 2$, $p = 0$, $s = 2$.
6. Kernel and stride that do not fit: $n = 32$, $k = 4$, $p = 0$, $s = 3$.

| Row | Working | Output |
| --- | --- | --- |
| 1 | $27/1 + 1$ | 28 |
| 2 | $31/1 + 1$ | 32 |
| 3 | $216/4 + 1$ | 55 |
| 4 | $\lfloor 223/2 \rfloor + 1$ | 112 |
| 5 | $26/2 + 1$ | 14 |
| 6 | $\lfloor 28/3 \rfloor + 1$ | 10 |

Row 4 is the 7 by 7 convolution worked through earlier. Row 5 shows how pooling turns 28 into 14. Row 6 is the interesting one: $28/3 = 9.33\ldots$, so 9 whole jumps and 10 positions. The last position starts at column 27 (counting from 0) and covers columns 27 through 30. Column 31, the last in the row, is never covered, and the same applies to the last row.

So what does the first layer of AlexNet, LeNet, or ResNet do to its input? The answer is the input size, the layer's $k$, $p$, and $s$, and the output the formula gives.

## Strided convolution by hand

Take filter 1 (the diagonal detector) on the [6 by 6 image](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/), this time at stride 3. The formula gives $(6 - 3)/3 + 1 = 2$, so the map is 2 by 2. The kernel visits four 3 by 3 blocks that touch without overlap, and every pixel is used exactly once.

```figure
stride3
The 6 by 6 image split into four 3 by 3 blocks by filter 1 at stride 3. Each block gives one value: the top left block holds the diagonal of ones the filter looks for, giving 3. The 2 by 2 map is 3, -1, 3, -1.
```

The top-left block holds the diagonal of 1s that the filter looks for, so its output is 3. The full map has rows 3, −1 and 3, −1.

These are the values at rows 0 and 3 and columns 0 and 3 of the stride-1 map from the [step-by-step post](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/). This is true in general: for the same input, kernel, and padding, stride $s$ picks out every $s$-th value across and down from the stride-1 map, and computes only those values.

For a sizes-only example: a $32 \times 32$ grayscale image, 5 by 5 kernel, padding 2, stride 2. What is the output size? How many positions does the kernel visit? What if there are 64 such filters?

$$
\begin{aligned}
O &= \left\lfloor
  \frac{32 + 4 - 5}{2}
\right\rfloor + 1 \\
&= \lfloor 15.5 \rfloor + 1 = 16
\end{aligned}
$$

The output is $16 \times 16$. Each output value comes from one position, so the kernel visits $16 \times 16 = 256$ positions. With 64 filters: $16 \times 16 \times 64$. Notice that 2 is same padding for a 5 by 5 kernel. The half-step the floor drops would only have reached a padding zero, so no real pixel is missed.

Now for the values. Input: a 4 by 4 grid with values 1 through 16, row by row. Kernel: rows 1, 0 and 0, −1. Stride 2, no padding. The formula gives $(4 - 2)/2 + 1 = 2$, so the output is 2 by 2.

```figure
strided
A 4 by 4 input (1 to 16 row by row) with a 2 by 2 kernel (1 and 0 on the top row, 0 and -1 on the bottom). At stride 2, each of the four non-overlapping blocks gives -5.
```

The kernel has weights 1 and −1 on the diagonal and 0 elsewhere, so it computes the top-left pixel minus the bottom-right one.

- Top-left block: $1 \times 1 + 2 \times 0 + 5 \times 0 + 6 \times (-1)$ $= 1 - 6 = -5$.
- Top-right: $3 - 8 = -5$.
- Bottom-left: $9 - 14 = -5$.
- Bottom-right: $11 - 16 = -5$.

All four are equal because in this grid the pixel one row down and one column to the right is always 5 more.

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $n$ | "n", size of the input along one direction (height or width) |
| $n_h$, $n_w$ | "n sub h", "n sub w", input height and width |
| $k$ | "k", size of the kernel or pooling window |
| $p$ | "p", zeros added on each side |
| $s$ | "s", stride |
| $O$ | "O", size of the output along that direction |
| $\lfloor x \rfloor$ | "floor of x", $x$ rounded down to a whole number |
| $H \times W \times C$ | "H by W by C", height, width, and channels of a stack of feature maps |
| $\max(0, z)$ | "max of zero and z", the larger of 0 and $z$ |

## What to remember

- Stride $s$: how far the kernel moves, across and down. Above 1 it shrinks each side by about a factor of $s$, gives learned downsampling, and costs spatial resolution.
- Padding $p$: $p$ rows and columns of zeros on every side. Pixels are unchanged. Edges count more, the map need not shrink at every layer, and leftover pixels can be reached.
- Valid: $p = 0$. Same: $p = (k - 1)/2$ with odd $k$, keeps the size at stride 1, gives $n/s$ rounded up at stride $s$. Full: $p = k - 1$.
- $\lfloor (n + 2p - k)/s \rfloor + 1$, applied to height and width separately. The $+ 1$ is the starting position, not the bias. The floor drops a partial jump.
- Depth = number of filters. Pooling keeps depth. A 2 by 2 pool at stride 2 halves the side, rounded down.
- Through a network: layer by layer, output of one = input of the next. Flattened length = height times width times depth of the last maps.
- In code: stride 1 and padding 0 unless written. Pooling stride = its window size unless written.
- Backwards at stride 1: $k = n + 2p - O + 1$. Filters = output depth.
- Activations = height times width times depth. $112 \times 112 \times 64 = 802{,}816$.

## Test yourself

1. $64 \times 64 \times 3$ image, 32 filters of 5 by 5, same padding, stride 1. What are $p$ and the output shape? Same $p$ at stride 2?

2. $100 \times 100$ grayscale image, 16 filters of 3 by 3, stride 3, no padding. Output shape, number of activations, and how many columns are never covered?

3. What is wrong with this statement: "The $+ 1$ in the output-size formula is there for the bias."

4. A $56 \times 56 \times 64$ map needs to be halved. (a) 2 by 2 max pooling, stride 2. (b) 64 filters of 3 by 3, padding 1, stride 2. What are the outputs? Which one learns to downsample?

5. From [convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/): how many parameters do 64 filters of 7 by 7 on a $224 \times 224 \times 3$ image have? Does stride or padding change the count?

6. Draw a row of 7 pixels with a kernel 3 wide at stride 2, without padding and with padding 1. Mark every position and write the formula for each case.

7. This network for $28 \times 28$ grayscale images stops with a size error at the last line. What is the shape after each convolution and pooling? What should the last line be? Which single convolution could replace the last two lines?

```python
nn.Conv2d(1, 6, 5),
nn.MaxPool2d(3),
nn.Conv2d(6, 12, 3, padding=1),
nn.AvgPool2d(2),
nn.Flatten(),
nn.Linear(150, 10),
```

8. A convolution with stride 1 and no padding turns $60 \times 60 \times 16$ into $54 \times 54 \times 32$. What are the kernel size and the number of filters? What would the kernel size be if padding were 1?

> **Answers.**
>
> 1. $p = (5 - 1)/2 = 2$. Output: $64 \times 64 \times 32$. At stride 2: $\lfloor 63/2 \rfloor + 1 = 32$, so $32 \times 32 \times 32$.
>
> 2. $\lfloor 97/3 \rfloor + 1 = 32 + 1 = 33$. Shape: $33 \times 33 \times 16$. Activations: $33 \times 33 \times 16 = 17{,}424$. The kernel starts at columns 0, 3, ..., 96; the last position covers columns 96 to 98. Column 99 is never covered: 1 column, and likewise 1 row.
>
> 3. The $+ 1$ counts the starting position. The rest of the formula counts jumps; positions = jumps + start. The bias is in the parameter count, 1 per filter.
>
> 4. (a) $54/2 + 1 = 28$, so $28 \times 28 \times 64$. (b) $\lfloor 55/2 \rfloor + 1 = 28$, so $28 \times 28 \times 64$. Option (b) learns: its weights are trained. Pooling has no weights and always takes the maximum.
>
> 5. $(7 \times 7 \times 3 + 1) \times 64$ $= 148 \times 64 = 9{,}472$. No: stride and padding change how many positions each filter visits, but every position uses the same weights.
>
> 6. Without padding: positions start at pixels 1, 3, 5, covering 1 to 3, 3 to 5, 5 to 7. Formula: $4/2 + 1 = 3$. All pixels covered. With padding 1: 9 cells, positions start at the first zero, then pixels 2, 4, 6, the last ending on the right-hand zero. Formula: $6/2 + 1 = 4$. Both exact, no cell left over.
>
> 7. $28 - 5 + 1 = 24$: shape $24 \times 24 \times 6$. Pool with window 3 and stride 3: $21/3 + 1 = 8$, shape $8 \times 8 \times 6$. Same padding keeps it: $8 \times 8 \times 12$. Pool 2: $4 \times 4 \times 12$. Flattened: $4 \times 4 \times 12 = 192$. The last line should be `nn.Linear(192, 10)`. To replace the last two lines with a single convolution: 10 filters of 4 by 4, `nn.Conv2d(12, 10, 4)`, giving output $1 \times 1 \times 10$.
>
> 8. $k = 60 - 54 + 1 = 7$. Number of filters: 32. With padding 1: $k = 60 + 2 - 54 + 1 = 9$.

## Figures

```html figure=stride
<svg viewBox="0 0 300 214" role="img" aria-label="A 5 by 5 image and a 3 by 3 kernel. Top row, stride 1: the kernel sits at columns 0 to 2, then 1 to 3, then 2 to 4, one pixel further right each time; 9 positions in all give a 3 by 3 map. Bottom row, stride 2: the kernel sits at the top left, then two pixels to the right, then two pixels down at the left, then two down and two right; 4 positions give a 2 by 2 map.">
<style>.stride-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .stride-win { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1.5; } .stride-out { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .stride-new { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .stride-dot { fill: var(--muted); }</style>
<text class="fig-text" x="8" y="16">stride 1</text>
<text class="fig-note" x="232" y="16" text-anchor="end">1 pixel per step</text>
<g data-count="25"><rect class="stride-cell" x="8.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="18.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="28.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="38.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="48.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="8.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="18.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="28.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="38.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="48.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="8.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="18.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="28.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="38.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="48.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="8.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="18.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="28.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="38.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="48.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="8.5" y="66.5" width="10" height="10" data-item/><rect class="stride-cell" x="18.5" y="66.5" width="10" height="10" data-item/><rect class="stride-cell" x="28.5" y="66.5" width="10" height="10" data-item/><rect class="stride-cell" x="38.5" y="66.5" width="10" height="10" data-item/><rect class="stride-cell" x="48.5" y="66.5" width="10" height="10" data-item/></g><rect class="stride-win" x="8.5" y="26.5" width="30" height="30"/>
<text class="fig-note" x="33" y="90" text-anchor="middle">1</text>
<g data-count="25"><rect class="stride-cell" x="66.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="76.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="86.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="96.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="106.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="66.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="76.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="86.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="96.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="106.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="66.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="76.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="86.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="96.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="106.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="66.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="76.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="86.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="96.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="106.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="66.5" y="66.5" width="10" height="10" data-item/><rect class="stride-cell" x="76.5" y="66.5" width="10" height="10" data-item/><rect class="stride-cell" x="86.5" y="66.5" width="10" height="10" data-item/><rect class="stride-cell" x="96.5" y="66.5" width="10" height="10" data-item/><rect class="stride-cell" x="106.5" y="66.5" width="10" height="10" data-item/></g><rect class="stride-win" x="76.5" y="26.5" width="30" height="30"/>
<text class="fig-note" x="91" y="90" text-anchor="middle">2</text>
<g data-count="25"><rect class="stride-cell" x="124.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="134.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="144.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="154.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="164.5" y="26.5" width="10" height="10" data-item/><rect class="stride-cell" x="124.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="134.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="144.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="154.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="164.5" y="36.5" width="10" height="10" data-item/><rect class="stride-cell" x="124.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="134.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="144.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="154.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="164.5" y="46.5" width="10" height="10" data-item/><rect class="stride-cell" x="124.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="134.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="144.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="154.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="164.5" y="56.5" width="10" height="10" data-item/><rect class="stride-cell" x="124.5" y="66.5" width="10" height="10" data-item/><rect class="stride-cell" x="134.5" y="66.5" width="10" height="10" data-item/><rect class="stride-cell" x="144.5" y="66.5" width="10" height="10" data-item/><rect class="stride-cell" x="154.5" y="66.5" width="10" height="10" data-item/><rect class="stride-cell" x="164.5" y="66.5" width="10" height="10" data-item/></g><rect class="stride-win" x="144.5" y="26.5" width="30" height="30"/>
<text class="fig-note" x="149" y="90" text-anchor="middle">3</text>
<text class="fig-note" x="207" y="55" text-anchor="middle">+6 more</text>
<g data-count="9">
<rect class="stride-new" x="244.5" y="30.5" width="14" height="14" data-item/>
<rect class="stride-new" x="258.5" y="30.5" width="14" height="14" data-item/>
<rect class="stride-new" x="272.5" y="30.5" width="14" height="14" data-item/>
<rect class="stride-out" x="244.5" y="44.5" width="14" height="14" data-item/>
<rect class="stride-out" x="258.5" y="44.5" width="14" height="14" data-item/>
<rect class="stride-out" x="272.5" y="44.5" width="14" height="14" data-item/>
<rect class="stride-out" x="244.5" y="58.5" width="14" height="14" data-item/>
<rect class="stride-out" x="258.5" y="58.5" width="14" height="14" data-item/>
<rect class="stride-out" x="272.5" y="58.5" width="14" height="14" data-item/>
</g>
<text class="fig-note" x="265" y="90" text-anchor="middle">3 by 3 map</text>
<text class="fig-text" x="8" y="118">stride 2</text>
<text class="fig-note" x="232" y="118" text-anchor="end">2 pixels per step</text>
<g data-count="25"><rect class="stride-cell" x="8.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="18.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="28.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="38.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="48.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="8.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="18.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="28.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="38.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="48.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="8.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="18.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="28.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="38.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="48.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="8.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="18.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="28.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="38.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="48.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="8.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="18.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="28.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="38.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="48.5" y="168.5" width="10" height="10" data-item/></g><rect class="stride-win" x="8.5" y="128.5" width="30" height="30"/>
<text class="fig-note" x="33" y="192" text-anchor="middle">1</text>
<g data-count="25"><rect class="stride-cell" x="66.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="76.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="86.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="96.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="106.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="66.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="76.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="86.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="96.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="106.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="66.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="76.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="86.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="96.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="106.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="66.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="76.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="86.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="96.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="106.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="66.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="76.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="86.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="96.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="106.5" y="168.5" width="10" height="10" data-item/></g><rect class="stride-win" x="86.5" y="128.5" width="30" height="30"/>
<text class="fig-note" x="91" y="192" text-anchor="middle">2</text>
<g data-count="25"><rect class="stride-cell" x="124.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="134.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="144.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="154.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="164.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="124.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="134.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="144.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="154.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="164.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="124.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="134.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="144.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="154.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="164.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="124.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="134.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="144.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="154.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="164.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="124.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="134.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="144.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="154.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="164.5" y="168.5" width="10" height="10" data-item/></g><rect class="stride-win" x="124.5" y="148.5" width="30" height="30"/>
<text class="fig-note" x="149" y="192" text-anchor="middle">3</text>
<g data-count="25"><rect class="stride-cell" x="182.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="192.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="202.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="212.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="222.5" y="128.5" width="10" height="10" data-item/><rect class="stride-cell" x="182.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="192.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="202.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="212.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="222.5" y="138.5" width="10" height="10" data-item/><rect class="stride-cell" x="182.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="192.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="202.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="212.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="222.5" y="148.5" width="10" height="10" data-item/><rect class="stride-cell" x="182.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="192.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="202.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="212.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="222.5" y="158.5" width="10" height="10" data-item/><rect class="stride-cell" x="182.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="192.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="202.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="212.5" y="168.5" width="10" height="10" data-item/><rect class="stride-cell" x="222.5" y="168.5" width="10" height="10" data-item/></g><rect class="stride-win" x="202.5" y="148.5" width="30" height="30"/>
<text class="fig-note" x="207" y="192" text-anchor="middle">4</text>
<g data-count="4">
<rect class="stride-new" x="251.5" y="139.5" width="14" height="14" data-item/>
<rect class="stride-new" x="265.5" y="139.5" width="14" height="14" data-item/>
<rect class="stride-new" x="251.5" y="153.5" width="14" height="14" data-item/>
<rect class="stride-new" x="265.5" y="153.5" width="14" height="14" data-item/>
</g>
<text class="fig-note" x="265" y="192" text-anchor="middle">2 by 2 map</text>
<text class="fig-note" x="8" y="208">3 and 4: two rows down, also 2</text>
</svg>
```

```html figure=padded
<svg viewBox="0 0 300 196" role="img" aria-label="Left: the 6 by 6 image of ones and zeros with a border of zeros one pixel wide, 8 by 8 in all; the border cells are dashed. An arrow marked filter 1, stride 1, leads to the 6 by 6 feature map, the same size as the image. Its outer ring of 20 values, highlighted, is new; its inner 4 by 4 is the map the filter gives without padding: 3, -1, -3, -1; -3, 1, 0, -3; -3, -3, 0, 1; 3, -2, -2, -1.">
<style>.padded-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .padded-pad { fill: none; stroke: var(--muted); stroke-opacity: 0.6; stroke-dasharray: 3 2; } .padded-old { fill: var(--muted); fill-opacity: 0.14; stroke: var(--muted); stroke-opacity: 0.6; } .padded-new { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-opacity: 0.8; }</style>
<defs><marker id="padded-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-text" x="8" y="16">image, padding 1</text>
<g data-count="64">
<rect class="padded-pad" x="8.5" y="26.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="22.5" y="26.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="36.5" y="26.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="50.5" y="26.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="64.5" y="26.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="78.5" y="26.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="92.5" y="26.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="106.5" y="26.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="8.5" y="40.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="22.5" y="40.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="36.5" y="40.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="50.5" y="40.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="64.5" y="40.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="78.5" y="40.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="92.5" y="40.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="106.5" y="40.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="8.5" y="54.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="22.5" y="54.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="36.5" y="54.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="50.5" y="54.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="64.5" y="54.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="78.5" y="54.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="92.5" y="54.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="106.5" y="54.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="8.5" y="68.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="22.5" y="68.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="36.5" y="68.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="50.5" y="68.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="64.5" y="68.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="78.5" y="68.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="92.5" y="68.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="106.5" y="68.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="8.5" y="82.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="22.5" y="82.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="36.5" y="82.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="50.5" y="82.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="64.5" y="82.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="78.5" y="82.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="92.5" y="82.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="106.5" y="82.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="8.5" y="96.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="22.5" y="96.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="36.5" y="96.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="50.5" y="96.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="64.5" y="96.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="78.5" y="96.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="92.5" y="96.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="106.5" y="96.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="8.5" y="110.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="22.5" y="110.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="36.5" y="110.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="50.5" y="110.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="64.5" y="110.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="78.5" y="110.5" width="14" height="14" data-item/>
<rect class="padded-cell" x="92.5" y="110.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="106.5" y="110.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="8.5" y="124.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="22.5" y="124.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="36.5" y="124.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="50.5" y="124.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="64.5" y="124.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="78.5" y="124.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="92.5" y="124.5" width="14" height="14" data-item/>
<rect class="padded-pad" x="106.5" y="124.5" width="14" height="14" data-item/>
</g>
<text class="fig-note" x="15.5" y="37.5" text-anchor="middle">0</text>
<text class="fig-note" x="29.5" y="37.5" text-anchor="middle">0</text>
<text class="fig-note" x="43.5" y="37.5" text-anchor="middle">0</text>
<text class="fig-note" x="57.5" y="37.5" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="37.5" text-anchor="middle">0</text>
<text class="fig-note" x="85.5" y="37.5" text-anchor="middle">0</text>
<text class="fig-note" x="99.5" y="37.5" text-anchor="middle">0</text>
<text class="fig-note" x="113.5" y="37.5" text-anchor="middle">0</text>
<text class="fig-note" x="15.5" y="51.5" text-anchor="middle">0</text>
<text class="fig-text" x="29.5" y="51.5" text-anchor="middle">1</text>
<text class="fig-note" x="43.5" y="51.5" text-anchor="middle">0</text>
<text class="fig-note" x="57.5" y="51.5" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="51.5" text-anchor="middle">0</text>
<text class="fig-note" x="85.5" y="51.5" text-anchor="middle">0</text>
<text class="fig-text" x="99.5" y="51.5" text-anchor="middle">1</text>
<text class="fig-note" x="113.5" y="51.5" text-anchor="middle">0</text>
<text class="fig-note" x="15.5" y="65.5" text-anchor="middle">0</text>
<text class="fig-note" x="29.5" y="65.5" text-anchor="middle">0</text>
<text class="fig-text" x="43.5" y="65.5" text-anchor="middle">1</text>
<text class="fig-note" x="57.5" y="65.5" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="65.5" text-anchor="middle">0</text>
<text class="fig-text" x="85.5" y="65.5" text-anchor="middle">1</text>
<text class="fig-note" x="99.5" y="65.5" text-anchor="middle">0</text>
<text class="fig-note" x="113.5" y="65.5" text-anchor="middle">0</text>
<text class="fig-note" x="15.5" y="79.5" text-anchor="middle">0</text>
<text class="fig-note" x="29.5" y="79.5" text-anchor="middle">0</text>
<text class="fig-note" x="43.5" y="79.5" text-anchor="middle">0</text>
<text class="fig-text" x="57.5" y="79.5" text-anchor="middle">1</text>
<text class="fig-text" x="71.5" y="79.5" text-anchor="middle">1</text>
<text class="fig-note" x="85.5" y="79.5" text-anchor="middle">0</text>
<text class="fig-note" x="99.5" y="79.5" text-anchor="middle">0</text>
<text class="fig-note" x="113.5" y="79.5" text-anchor="middle">0</text>
<text class="fig-note" x="15.5" y="93.5" text-anchor="middle">0</text>
<text class="fig-text" x="29.5" y="93.5" text-anchor="middle">1</text>
<text class="fig-note" x="43.5" y="93.5" text-anchor="middle">0</text>
<text class="fig-note" x="57.5" y="93.5" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="93.5" text-anchor="middle">0</text>
<text class="fig-text" x="85.5" y="93.5" text-anchor="middle">1</text>
<text class="fig-note" x="99.5" y="93.5" text-anchor="middle">0</text>
<text class="fig-note" x="113.5" y="93.5" text-anchor="middle">0</text>
<text class="fig-note" x="15.5" y="107.5" text-anchor="middle">0</text>
<text class="fig-note" x="29.5" y="107.5" text-anchor="middle">0</text>
<text class="fig-text" x="43.5" y="107.5" text-anchor="middle">1</text>
<text class="fig-note" x="57.5" y="107.5" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="107.5" text-anchor="middle">0</text>
<text class="fig-text" x="85.5" y="107.5" text-anchor="middle">1</text>
<text class="fig-note" x="99.5" y="107.5" text-anchor="middle">0</text>
<text class="fig-note" x="113.5" y="107.5" text-anchor="middle">0</text>
<text class="fig-note" x="15.5" y="121.5" text-anchor="middle">0</text>
<text class="fig-note" x="29.5" y="121.5" text-anchor="middle">0</text>
<text class="fig-note" x="43.5" y="121.5" text-anchor="middle">0</text>
<text class="fig-text" x="57.5" y="121.5" text-anchor="middle">1</text>
<text class="fig-note" x="71.5" y="121.5" text-anchor="middle">0</text>
<text class="fig-text" x="85.5" y="121.5" text-anchor="middle">1</text>
<text class="fig-note" x="99.5" y="121.5" text-anchor="middle">0</text>
<text class="fig-note" x="113.5" y="121.5" text-anchor="middle">0</text>
<text class="fig-note" x="15.5" y="135.5" text-anchor="middle">0</text>
<text class="fig-note" x="29.5" y="135.5" text-anchor="middle">0</text>
<text class="fig-note" x="43.5" y="135.5" text-anchor="middle">0</text>
<text class="fig-note" x="57.5" y="135.5" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="135.5" text-anchor="middle">0</text>
<text class="fig-note" x="85.5" y="135.5" text-anchor="middle">0</text>
<text class="fig-note" x="99.5" y="135.5" text-anchor="middle">0</text>
<text class="fig-note" x="113.5" y="135.5" text-anchor="middle">0</text>
<path class="fig-line" d="M126 88 H178" marker-end="url(#padded-arrow)"/>
<text class="fig-note" x="152" y="80" text-anchor="middle">filter 1</text>
<text class="fig-note" x="152" y="104" text-anchor="middle">stride 1</text>
<text class="fig-text" x="184" y="30">map, 6 by 6</text>
<g data-count="36">
<rect class="padded-new" x="184.5" y="38.5" width="18" height="18" data-item/>
<rect class="padded-new" x="202.5" y="38.5" width="18" height="18" data-item/>
<rect class="padded-new" x="220.5" y="38.5" width="18" height="18" data-item/>
<rect class="padded-new" x="238.5" y="38.5" width="18" height="18" data-item/>
<rect class="padded-new" x="256.5" y="38.5" width="18" height="18" data-item/>
<rect class="padded-new" x="274.5" y="38.5" width="18" height="18" data-item/>
<rect class="padded-new" x="184.5" y="56.5" width="18" height="18" data-item/>
<rect class="padded-old" x="202.5" y="56.5" width="18" height="18" data-item/>
<rect class="padded-old" x="220.5" y="56.5" width="18" height="18" data-item/>
<rect class="padded-old" x="238.5" y="56.5" width="18" height="18" data-item/>
<rect class="padded-old" x="256.5" y="56.5" width="18" height="18" data-item/>
<rect class="padded-new" x="274.5" y="56.5" width="18" height="18" data-item/>
<rect class="padded-new" x="184.5" y="74.5" width="18" height="18" data-item/>
<rect class="padded-old" x="202.5" y="74.5" width="18" height="18" data-item/>
<rect class="padded-old" x="220.5" y="74.5" width="18" height="18" data-item/>
<rect class="padded-old" x="238.5" y="74.5" width="18" height="18" data-item/>
<rect class="padded-old" x="256.5" y="74.5" width="18" height="18" data-item/>
<rect class="padded-new" x="274.5" y="74.5" width="18" height="18" data-item/>
<rect class="padded-new" x="184.5" y="92.5" width="18" height="18" data-item/>
<rect class="padded-old" x="202.5" y="92.5" width="18" height="18" data-item/>
<rect class="padded-old" x="220.5" y="92.5" width="18" height="18" data-item/>
<rect class="padded-old" x="238.5" y="92.5" width="18" height="18" data-item/>
<rect class="padded-old" x="256.5" y="92.5" width="18" height="18" data-item/>
<rect class="padded-new" x="274.5" y="92.5" width="18" height="18" data-item/>
<rect class="padded-new" x="184.5" y="110.5" width="18" height="18" data-item/>
<rect class="padded-old" x="202.5" y="110.5" width="18" height="18" data-item/>
<rect class="padded-old" x="220.5" y="110.5" width="18" height="18" data-item/>
<rect class="padded-old" x="238.5" y="110.5" width="18" height="18" data-item/>
<rect class="padded-old" x="256.5" y="110.5" width="18" height="18" data-item/>
<rect class="padded-new" x="274.5" y="110.5" width="18" height="18" data-item/>
<rect class="padded-new" x="184.5" y="128.5" width="18" height="18" data-item/>
<rect class="padded-new" x="202.5" y="128.5" width="18" height="18" data-item/>
<rect class="padded-new" x="220.5" y="128.5" width="18" height="18" data-item/>
<rect class="padded-new" x="238.5" y="128.5" width="18" height="18" data-item/>
<rect class="padded-new" x="256.5" y="128.5" width="18" height="18" data-item/>
<rect class="padded-new" x="274.5" y="128.5" width="18" height="18" data-item/>
</g>
<text class="fig-text" x="193.5" y="51.5" text-anchor="middle">2</text>
<text class="fig-text" x="211.5" y="51.5" text-anchor="middle">−2</text>
<text class="fig-text" x="229.5" y="51.5" text-anchor="middle">−1</text>
<text class="fig-text" x="247.5" y="51.5" text-anchor="middle">1</text>
<text class="fig-text" x="265.5" y="51.5" text-anchor="middle">−2</text>
<text class="fig-text" x="283.5" y="51.5" text-anchor="middle">0</text>
<text class="fig-text" x="193.5" y="69.5" text-anchor="middle">−2</text>
<text class="fig-text" x="211.5" y="69.5" text-anchor="middle">3</text>
<text class="fig-text" x="229.5" y="69.5" text-anchor="middle">−1</text>
<text class="fig-text" x="247.5" y="69.5" text-anchor="middle">−3</text>
<text class="fig-text" x="265.5" y="69.5" text-anchor="middle">−1</text>
<text class="fig-text" x="283.5" y="69.5" text-anchor="middle">−2</text>
<text class="fig-text" x="193.5" y="87.5" text-anchor="middle">−2</text>
<text class="fig-text" x="211.5" y="87.5" text-anchor="middle">−3</text>
<text class="fig-text" x="229.5" y="87.5" text-anchor="middle">1</text>
<text class="fig-text" x="247.5" y="87.5" text-anchor="middle">0</text>
<text class="fig-text" x="265.5" y="87.5" text-anchor="middle">−3</text>
<text class="fig-text" x="283.5" y="87.5" text-anchor="middle">0</text>
<text class="fig-text" x="193.5" y="105.5" text-anchor="middle">2</text>
<text class="fig-text" x="211.5" y="105.5" text-anchor="middle">−3</text>
<text class="fig-text" x="229.5" y="105.5" text-anchor="middle">−3</text>
<text class="fig-text" x="247.5" y="105.5" text-anchor="middle">0</text>
<text class="fig-text" x="265.5" y="105.5" text-anchor="middle">1</text>
<text class="fig-text" x="283.5" y="105.5" text-anchor="middle">−2</text>
<text class="fig-text" x="193.5" y="123.5" text-anchor="middle">−2</text>
<text class="fig-text" x="211.5" y="123.5" text-anchor="middle">3</text>
<text class="fig-text" x="229.5" y="123.5" text-anchor="middle">−2</text>
<text class="fig-text" x="247.5" y="123.5" text-anchor="middle">−2</text>
<text class="fig-text" x="265.5" y="123.5" text-anchor="middle">−1</text>
<text class="fig-text" x="283.5" y="123.5" text-anchor="middle">−1</text>
<text class="fig-text" x="193.5" y="141.5" text-anchor="middle">−1</text>
<text class="fig-text" x="211.5" y="141.5" text-anchor="middle">−2</text>
<text class="fig-text" x="229.5" y="141.5" text-anchor="middle">2</text>
<text class="fig-text" x="247.5" y="141.5" text-anchor="middle">−3</text>
<text class="fig-text" x="265.5" y="141.5" text-anchor="middle">0</text>
<text class="fig-text" x="283.5" y="141.5" text-anchor="middle">0</text>
<text class="fig-note" x="184" y="162">ring: new</text>
<text class="fig-note" x="184" y="176">inside: the map</text>
<text class="fig-note" x="184" y="190">without padding</text>
</svg>
```

```html figure=cover
<svg viewBox="0 0 300 200" role="img" aria-label="Two 5 by 5 images, each pixel labelled with how many positions of a 3 by 3 kernel at stride 1 cover it. Without padding: the corners are covered once, the edge pixels 2 or 3 times, the centre 9 times. With padding 1, drawn as a dashed border of zeros: the corners are covered 4 times, the other edge pixels 6 times, and the inner pixels 9 times. The corners are highlighted.">
<style>.cover-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .cover-pad { fill: none; stroke: var(--muted); stroke-opacity: 0.6; stroke-dasharray: 3 2; } .cover-hot { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
<text class="fig-text" x="8" y="16">no padding</text>
<g data-count="25">
<rect class="cover-hot" x="8.5" y="37.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="28.5" y="37.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="48.5" y="37.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="68.5" y="37.5" width="20" height="20" data-item/>
<rect class="cover-hot" x="88.5" y="37.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="8.5" y="57.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="28.5" y="57.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="48.5" y="57.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="68.5" y="57.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="88.5" y="57.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="8.5" y="77.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="28.5" y="77.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="48.5" y="77.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="68.5" y="77.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="88.5" y="77.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="8.5" y="97.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="28.5" y="97.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="48.5" y="97.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="68.5" y="97.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="88.5" y="97.5" width="20" height="20" data-item/>
<rect class="cover-hot" x="8.5" y="117.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="28.5" y="117.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="48.5" y="117.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="68.5" y="117.5" width="20" height="20" data-item/>
<rect class="cover-hot" x="88.5" y="117.5" width="20" height="20" data-item/>
</g>
<text class="fig-text" x="18.5" y="51" text-anchor="middle">1</text>
<text class="fig-text" x="38.5" y="51" text-anchor="middle">2</text>
<text class="fig-text" x="58.5" y="51" text-anchor="middle">3</text>
<text class="fig-text" x="78.5" y="51" text-anchor="middle">2</text>
<text class="fig-text" x="98.5" y="51" text-anchor="middle">1</text>
<text class="fig-text" x="18.5" y="71" text-anchor="middle">2</text>
<text class="fig-text" x="38.5" y="71" text-anchor="middle">4</text>
<text class="fig-text" x="58.5" y="71" text-anchor="middle">6</text>
<text class="fig-text" x="78.5" y="71" text-anchor="middle">4</text>
<text class="fig-text" x="98.5" y="71" text-anchor="middle">2</text>
<text class="fig-text" x="18.5" y="91" text-anchor="middle">3</text>
<text class="fig-text" x="38.5" y="91" text-anchor="middle">6</text>
<text class="fig-text" x="58.5" y="91" text-anchor="middle">9</text>
<text class="fig-text" x="78.5" y="91" text-anchor="middle">6</text>
<text class="fig-text" x="98.5" y="91" text-anchor="middle">3</text>
<text class="fig-text" x="18.5" y="111" text-anchor="middle">2</text>
<text class="fig-text" x="38.5" y="111" text-anchor="middle">4</text>
<text class="fig-text" x="58.5" y="111" text-anchor="middle">6</text>
<text class="fig-text" x="78.5" y="111" text-anchor="middle">4</text>
<text class="fig-text" x="98.5" y="111" text-anchor="middle">2</text>
<text class="fig-text" x="18.5" y="131" text-anchor="middle">1</text>
<text class="fig-text" x="38.5" y="131" text-anchor="middle">2</text>
<text class="fig-text" x="58.5" y="131" text-anchor="middle">3</text>
<text class="fig-text" x="78.5" y="131" text-anchor="middle">2</text>
<text class="fig-text" x="98.5" y="131" text-anchor="middle">1</text>
<text class="fig-note" x="8" y="156">corner: 1 window</text>
<text class="fig-text" x="152" y="16">padding 1</text>
<g data-count="24">
<rect class="cover-pad" x="152.5" y="24.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="172.5" y="24.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="192.5" y="24.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="212.5" y="24.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="232.5" y="24.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="252.5" y="24.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="272.5" y="24.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="152.5" y="44.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="272.5" y="44.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="152.5" y="64.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="272.5" y="64.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="152.5" y="84.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="272.5" y="84.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="152.5" y="104.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="272.5" y="104.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="152.5" y="124.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="272.5" y="124.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="152.5" y="144.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="172.5" y="144.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="192.5" y="144.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="212.5" y="144.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="232.5" y="144.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="252.5" y="144.5" width="20" height="20" data-item/>
<rect class="cover-pad" x="272.5" y="144.5" width="20" height="20" data-item/>
</g><g data-count="25">
<rect class="cover-hot" x="172.5" y="44.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="192.5" y="44.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="212.5" y="44.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="232.5" y="44.5" width="20" height="20" data-item/>
<rect class="cover-hot" x="252.5" y="44.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="172.5" y="64.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="192.5" y="64.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="212.5" y="64.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="232.5" y="64.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="252.5" y="64.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="172.5" y="84.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="192.5" y="84.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="212.5" y="84.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="232.5" y="84.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="252.5" y="84.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="172.5" y="104.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="192.5" y="104.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="212.5" y="104.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="232.5" y="104.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="252.5" y="104.5" width="20" height="20" data-item/>
<rect class="cover-hot" x="172.5" y="124.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="192.5" y="124.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="212.5" y="124.5" width="20" height="20" data-item/>
<rect class="cover-cell" x="232.5" y="124.5" width="20" height="20" data-item/>
<rect class="cover-hot" x="252.5" y="124.5" width="20" height="20" data-item/>
</g>
<text class="fig-text" x="182.5" y="58" text-anchor="middle">4</text>
<text class="fig-text" x="202.5" y="58" text-anchor="middle">6</text>
<text class="fig-text" x="222.5" y="58" text-anchor="middle">6</text>
<text class="fig-text" x="242.5" y="58" text-anchor="middle">6</text>
<text class="fig-text" x="262.5" y="58" text-anchor="middle">4</text>
<text class="fig-text" x="182.5" y="78" text-anchor="middle">6</text>
<text class="fig-text" x="202.5" y="78" text-anchor="middle">9</text>
<text class="fig-text" x="222.5" y="78" text-anchor="middle">9</text>
<text class="fig-text" x="242.5" y="78" text-anchor="middle">9</text>
<text class="fig-text" x="262.5" y="78" text-anchor="middle">6</text>
<text class="fig-text" x="182.5" y="98" text-anchor="middle">6</text>
<text class="fig-text" x="202.5" y="98" text-anchor="middle">9</text>
<text class="fig-text" x="222.5" y="98" text-anchor="middle">9</text>
<text class="fig-text" x="242.5" y="98" text-anchor="middle">9</text>
<text class="fig-text" x="262.5" y="98" text-anchor="middle">6</text>
<text class="fig-text" x="182.5" y="118" text-anchor="middle">6</text>
<text class="fig-text" x="202.5" y="118" text-anchor="middle">9</text>
<text class="fig-text" x="222.5" y="118" text-anchor="middle">9</text>
<text class="fig-text" x="242.5" y="118" text-anchor="middle">9</text>
<text class="fig-text" x="262.5" y="118" text-anchor="middle">6</text>
<text class="fig-text" x="182.5" y="138" text-anchor="middle">4</text>
<text class="fig-text" x="202.5" y="138" text-anchor="middle">6</text>
<text class="fig-text" x="222.5" y="138" text-anchor="middle">6</text>
<text class="fig-text" x="242.5" y="138" text-anchor="middle">6</text>
<text class="fig-text" x="262.5" y="138" text-anchor="middle">4</text>
<text class="fig-note" x="152" y="182">corner: 4 windows</text>
<text class="fig-note" x="152" y="196">dashed: zeros</text>
</svg>
```

```html figure=positions
<svg viewBox="0 0 300 300" role="img" aria-label="Two rows of cells with a kernel 3 cells wide at stride 2. Top: an image 5 wide with one zero of padding at each end, 7 cells. The kernel starts at cell 1, then moves 2 to cell 3, then 2 more to cell 5, where it reaches the end. Its left edge has room to move 4 cells: 4 divided by 2 is 2 steps, plus the starting position, 3 positions. Bottom: an image 6 wide with no padding. The kernel starts at cell 1 and moves to cell 3; one more step would start at cell 5 and run past the edge. The room is 3 cells, 3 divided by 2 is 1.5, rounded down to 1 step, plus the start, 2 positions, and cell 6 is never covered.">
<style>.positions-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .positions-pad { fill: none; stroke: var(--muted); stroke-opacity: 0.6; stroke-dasharray: 3 2; } .positions-span { fill: none; stroke: var(--accent); stroke-width: 1.5; } .positions-past { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .positions-off { fill: none; stroke: var(--accent); stroke-width: 1.5; } .positions-room { fill: none; stroke: var(--fg); stroke-width: 1.2; }</style>
<text class="fig-text" x="8" y="16">n=5, p=1, k=3, s=2</text>
<path class="positions-span" d="M41 35 V30 H131 V35"/>
<path class="positions-span" d="M105 43 V38 H195 V43"/>
<path class="positions-span" d="M169 51 V46 H259 V51"/>
<g data-count="7">
<rect class="positions-pad" x="38.5" y="60.5" width="32" height="32" data-item/>
<rect class="positions-cell" x="70.5" y="60.5" width="32" height="32" data-item/>
<rect class="positions-cell" x="102.5" y="60.5" width="32" height="32" data-item/>
<rect class="positions-cell" x="134.5" y="60.5" width="32" height="32" data-item/>
<rect class="positions-cell" x="166.5" y="60.5" width="32" height="32" data-item/>
<rect class="positions-cell" x="198.5" y="60.5" width="32" height="32" data-item/>
<rect class="positions-pad" x="230.5" y="60.5" width="32" height="32" data-item/>
</g>
<text class="fig-note" x="54.5" y="81" text-anchor="middle">0</text>
<text class="fig-note" x="86.5" y="81" text-anchor="middle">1</text>
<text class="fig-note" x="118.5" y="81" text-anchor="middle">2</text>
<text class="fig-note" x="150.5" y="81" text-anchor="middle">3</text>
<text class="fig-note" x="182.5" y="81" text-anchor="middle">4</text>
<text class="fig-note" x="214.5" y="81" text-anchor="middle">5</text>
<text class="fig-note" x="246.5" y="81" text-anchor="middle">0</text>
<path class="positions-room" d="M38.5 100 V108 M38.5 104 H166.5 M166.5 100 V108"/>
<text class="fig-text" x="174" y="108">room: 7 − 3 = 4</text>
<text class="fig-note" x="8" y="128">4 / 2 = 2 steps, + 1 start = 3</text>
<text class="fig-text" x="8" y="154">n=6, p=0, k=3, s=2</text>
<path class="positions-span" d="M41 173 V168 H131 V173"/>
<path class="positions-span" d="M105 181 V176 H195 V181"/>
<path class="positions-past" d="M169 189 V184 H259 V189"/>
<g data-count="6">
<rect class="positions-cell" x="38.5" y="198.5" width="32" height="32" data-item/>
<rect class="positions-cell" x="70.5" y="198.5" width="32" height="32" data-item/>
<rect class="positions-cell" x="102.5" y="198.5" width="32" height="32" data-item/>
<rect class="positions-cell" x="134.5" y="198.5" width="32" height="32" data-item/>
<rect class="positions-cell" x="166.5" y="198.5" width="32" height="32" data-item/>
<rect class="positions-off" x="198.5" y="198.5" width="32" height="32" data-item/>
</g>
<text class="fig-note" x="54.5" y="219" text-anchor="middle">1</text>
<text class="fig-note" x="86.5" y="219" text-anchor="middle">2</text>
<text class="fig-note" x="118.5" y="219" text-anchor="middle">3</text>
<text class="fig-note" x="150.5" y="219" text-anchor="middle">4</text>
<text class="fig-note" x="182.5" y="219" text-anchor="middle">5</text>
<text class="fig-note" x="214.5" y="219" text-anchor="middle">6</text>
<path class="positions-room" d="M38.5 238 V246 M38.5 242 H134.5 M134.5 238 V246"/>
<text class="fig-text" x="142" y="246">room: 6 − 3 = 3</text>
<text class="fig-note" x="8" y="266">3 / 2 = 1.5: round down to 1</text>
<text class="fig-note" x="8" y="280">1 step + 1 start = 2</text>
<text class="fig-note" x="214.0" y="280" text-anchor="middle">unused</text>
</svg>
```

```html figure=firstlayer
<svg viewBox="0 0 300 172" role="img" aria-label="Height and width drawn to scale, depth not: the input, 224 by 224 by 3, as three stacked sheets, with a small 7 by 7 window highlighted at its top left. An arrow marked 64 filters, 7 by 7, stride 2, padding 3 leads to the output, 112 by 112 by 64, half as wide and half as tall, drawn as a deep stack of sheets. One output value, highlighted, sees the 7 by 7 window. The output holds 802,816 values.">
<style>.firstlayer-sheet { fill: var(--surface); stroke: var(--muted); stroke-width: 1.2; } .firstlayer-win { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1.5; } .firstlayer-val { fill: var(--accent); fill-opacity: 0.5; stroke: var(--accent); stroke-width: 1.5; }</style>
<defs><marker id="firstlayer-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-text" x="8" y="16">224 × 224 × 3</text>
<rect class="firstlayer-sheet" x="20.5" y="28.5" width="96" height="96"/>
<rect class="firstlayer-sheet" x="14.5" y="34.5" width="96" height="96"/>
<rect class="firstlayer-sheet" x="8.5" y="40.5" width="96" height="96"/>
<rect class="firstlayer-win" x="8.5" y="40.5" width="12" height="12"/>
<text class="fig-note" x="56" y="158" text-anchor="middle">input</text>
<path class="fig-line" d="M126 88 H178" marker-end="url(#firstlayer-arrow)"/>
<text class="fig-note" x="152" y="64" text-anchor="middle">64 filters</text>
<text class="fig-note" x="152" y="78" text-anchor="middle">7 × 7</text>
<text class="fig-note" x="152" y="104" text-anchor="middle">s 2, p 3</text>
<rect class="firstlayer-sheet" x="214.5" y="44.5" width="48" height="48"/>
<rect class="firstlayer-sheet" x="210.5" y="48.5" width="48" height="48"/>
<rect class="firstlayer-sheet" x="206.5" y="52.5" width="48" height="48"/>
<rect class="firstlayer-sheet" x="202.5" y="56.5" width="48" height="48"/>
<rect class="firstlayer-sheet" x="198.5" y="60.5" width="48" height="48"/>
<rect class="firstlayer-sheet" x="194.5" y="64.5" width="48" height="48"/>
<rect class="firstlayer-sheet" x="190.5" y="68.5" width="48" height="48"/>
<rect class="firstlayer-sheet" x="186.5" y="72.5" width="48" height="48"/>
<rect class="firstlayer-val" x="186.5" y="72.5" width="6" height="6"/>
<text class="fig-text" x="292" y="16" text-anchor="end">112 × 112 × 64</text>
<text class="fig-note" x="226" y="140" text-anchor="middle">802,816 values</text>
<text class="fig-note" x="226" y="158" text-anchor="middle">output</text>
</svg>
```

```html figure=shapes
<svg viewBox="0 0 300 336" role="img" aria-label="Six blocks from top to bottom, drawn to scale: height stands for the side of the map, width for the number of channels. Input 32 by 32 by 3, a tall thin block. Conv with 32 filters: 32 by 32 by 32, as tall and wider. Max pool: 16 by 16 by 32, half as tall. Conv with 64 filters: 16 by 16 by 64, twice as wide. Max pool: 8 by 8 by 64, half as tall. Conv with 128 filters: 8 by 8 by 128, the widest and flattest. Convolution blocks are highlighted.">
<style>.shapes-plain { fill: var(--surface); stroke: var(--muted); stroke-width: 1.2; } .shapes-conv { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .shapes-fill { stroke: none; } .shapes-edge { fill: none; }</style>
<rect class="shapes-fill shapes-plain" x="8.5" y="8.5" width="3" height="64" data-value="3" data-dim="w"/><rect class="shapes-edge shapes-plain" x="8.5" y="8.5" width="3" height="64"/>
<text class="fig-text" x="148" y="20">32 × 32 × 3</text>
<text class="fig-note" x="148" y="34">input</text>
<rect class="shapes-fill shapes-conv" x="8.5" y="84.5" width="32" height="64" data-value="32" data-dim="w"/><rect class="shapes-edge shapes-conv" x="8.5" y="84.5" width="32" height="64"/>
<text class="fig-text" x="148" y="96">32 × 32 × 32</text>
<text class="fig-note" x="148" y="110">conv, 32 filters</text>
<rect class="shapes-fill shapes-plain" x="8.5" y="160.5" width="32" height="32" data-value="32" data-dim="w"/><rect class="shapes-edge shapes-plain" x="8.5" y="160.5" width="32" height="32"/>
<text class="fig-text" x="148" y="172">16 × 16 × 32</text>
<text class="fig-note" x="148" y="186">max pool 2 × 2</text>
<rect class="shapes-fill shapes-conv" x="8.5" y="204.5" width="64" height="32" data-value="64" data-dim="w"/><rect class="shapes-edge shapes-conv" x="8.5" y="204.5" width="64" height="32"/>
<text class="fig-text" x="148" y="216">16 × 16 × 64</text>
<text class="fig-note" x="148" y="230">conv, 64 filters</text>
<rect class="shapes-fill shapes-plain" x="8.5" y="248.5" width="64" height="16" data-value="64" data-dim="w"/><rect class="shapes-edge shapes-plain" x="8.5" y="248.5" width="64" height="16"/>
<text class="fig-text" x="148" y="260">8 × 8 × 64</text>
<text class="fig-note" x="148" y="274">max pool 2 × 2</text>
<rect class="shapes-fill shapes-conv" x="8.5" y="292.5" width="128" height="16" data-value="128" data-dim="w"/><rect class="shapes-edge shapes-conv" x="8.5" y="292.5" width="128" height="16"/>
<text class="fig-text" x="148" y="304">8 × 8 × 128</text>
<text class="fig-note" x="148" y="318">conv, 128 filters</text>
</svg>
```

```html figure=stride3
<svg viewBox="0 0 300 162" role="img" aria-label="The 6 by 6 image split into four 3 by 3 blocks, shaded in turn; the top left block is highlighted. Filter 1 at stride 3 visits each block once, and each block gives one value of a 2 by 2 map: 3 and -1 in the top row, 3 and -1 in the bottom row. The top left block gives the highlighted 3.">
<style>.stride3-a { fill: var(--muted); fill-opacity: 0.16; stroke: var(--muted); stroke-opacity: 0.6; } .stride3-b { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .stride3-hot { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-opacity: 0.6; } .stride3-edge { fill: none; stroke: var(--accent); stroke-width: 1.5; } .stride3-blk { fill: none; stroke: var(--muted); stroke-width: 1.5; } .stride3-one { font-weight: var(--bold-weight); }</style>
<defs><marker id="stride3-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-text" x="8" y="16">image, 6 by 6</text>
<g data-count="36">
<rect class="stride3-hot" x="8.5" y="26.5" width="18" height="18" data-item/>
<rect class="stride3-hot" x="26.5" y="26.5" width="18" height="18" data-item/>
<rect class="stride3-hot" x="44.5" y="26.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="62.5" y="26.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="80.5" y="26.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="98.5" y="26.5" width="18" height="18" data-item/>
<rect class="stride3-hot" x="8.5" y="44.5" width="18" height="18" data-item/>
<rect class="stride3-hot" x="26.5" y="44.5" width="18" height="18" data-item/>
<rect class="stride3-hot" x="44.5" y="44.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="62.5" y="44.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="80.5" y="44.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="98.5" y="44.5" width="18" height="18" data-item/>
<rect class="stride3-hot" x="8.5" y="62.5" width="18" height="18" data-item/>
<rect class="stride3-hot" x="26.5" y="62.5" width="18" height="18" data-item/>
<rect class="stride3-hot" x="44.5" y="62.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="62.5" y="62.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="80.5" y="62.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="98.5" y="62.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="8.5" y="80.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="26.5" y="80.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="44.5" y="80.5" width="18" height="18" data-item/>
<rect class="stride3-a" x="62.5" y="80.5" width="18" height="18" data-item/>
<rect class="stride3-a" x="80.5" y="80.5" width="18" height="18" data-item/>
<rect class="stride3-a" x="98.5" y="80.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="8.5" y="98.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="26.5" y="98.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="44.5" y="98.5" width="18" height="18" data-item/>
<rect class="stride3-a" x="62.5" y="98.5" width="18" height="18" data-item/>
<rect class="stride3-a" x="80.5" y="98.5" width="18" height="18" data-item/>
<rect class="stride3-a" x="98.5" y="98.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="8.5" y="116.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="26.5" y="116.5" width="18" height="18" data-item/>
<rect class="stride3-b" x="44.5" y="116.5" width="18" height="18" data-item/>
<rect class="stride3-a" x="62.5" y="116.5" width="18" height="18" data-item/>
<rect class="stride3-a" x="80.5" y="116.5" width="18" height="18" data-item/>
<rect class="stride3-a" x="98.5" y="116.5" width="18" height="18" data-item/>
</g>
<text class="fig-text stride3-one" x="17.5" y="39" text-anchor="middle">1</text>
<text class="fig-text" x="35.5" y="39" text-anchor="middle">0</text>
<text class="fig-text" x="53.5" y="39" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="39" text-anchor="middle">0</text>
<text class="fig-note" x="89.5" y="39" text-anchor="middle">0</text>
<text class="fig-text stride3-one" x="107.5" y="39" text-anchor="middle">1</text>
<text class="fig-text" x="17.5" y="57" text-anchor="middle">0</text>
<text class="fig-text stride3-one" x="35.5" y="57" text-anchor="middle">1</text>
<text class="fig-text" x="53.5" y="57" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="57" text-anchor="middle">0</text>
<text class="fig-text stride3-one" x="89.5" y="57" text-anchor="middle">1</text>
<text class="fig-note" x="107.5" y="57" text-anchor="middle">0</text>
<text class="fig-text" x="17.5" y="75" text-anchor="middle">0</text>
<text class="fig-text" x="35.5" y="75" text-anchor="middle">0</text>
<text class="fig-text stride3-one" x="53.5" y="75" text-anchor="middle">1</text>
<text class="fig-text stride3-one" x="71.5" y="75" text-anchor="middle">1</text>
<text class="fig-note" x="89.5" y="75" text-anchor="middle">0</text>
<text class="fig-note" x="107.5" y="75" text-anchor="middle">0</text>
<text class="fig-text stride3-one" x="17.5" y="93" text-anchor="middle">1</text>
<text class="fig-note" x="35.5" y="93" text-anchor="middle">0</text>
<text class="fig-note" x="53.5" y="93" text-anchor="middle">0</text>
<text class="fig-text" x="71.5" y="93" text-anchor="middle">0</text>
<text class="fig-text stride3-one" x="89.5" y="93" text-anchor="middle">1</text>
<text class="fig-text" x="107.5" y="93" text-anchor="middle">0</text>
<text class="fig-note" x="17.5" y="111" text-anchor="middle">0</text>
<text class="fig-text stride3-one" x="35.5" y="111" text-anchor="middle">1</text>
<text class="fig-note" x="53.5" y="111" text-anchor="middle">0</text>
<text class="fig-text" x="71.5" y="111" text-anchor="middle">0</text>
<text class="fig-text stride3-one" x="89.5" y="111" text-anchor="middle">1</text>
<text class="fig-text" x="107.5" y="111" text-anchor="middle">0</text>
<text class="fig-note" x="17.5" y="129" text-anchor="middle">0</text>
<text class="fig-note" x="35.5" y="129" text-anchor="middle">0</text>
<text class="fig-text stride3-one" x="53.5" y="129" text-anchor="middle">1</text>
<text class="fig-text" x="71.5" y="129" text-anchor="middle">0</text>
<text class="fig-text stride3-one" x="89.5" y="129" text-anchor="middle">1</text>
<text class="fig-text" x="107.5" y="129" text-anchor="middle">0</text>
<rect class="stride3-blk" x="8.5" y="26.5" width="108" height="108"/>
<path class="stride3-blk" d="M62.5 26.5 V134.5 M8.5 80.5 H116.5"/>
<rect class="stride3-edge" x="8.5" y="26.5" width="54" height="54"/>
<path class="fig-line" d="M126 80 H190" marker-end="url(#stride3-arrow)"/>
<text class="fig-note" x="158" y="72" text-anchor="middle">filter 1</text>
<text class="fig-note" x="158" y="96" text-anchor="middle">stride 3</text>
<text class="fig-text" x="198" y="48">map, 2 by 2</text>
<g data-count="4">
<rect class="stride3-hot" x="198.5" y="56.5" width="28" height="28" data-item/>
<rect class="stride3-b" x="226.5" y="56.5" width="28" height="28" data-item/>
<rect class="stride3-b" x="198.5" y="84.5" width="28" height="28" data-item/>
<rect class="stride3-a" x="226.5" y="84.5" width="28" height="28" data-item/>
</g>
<rect class="stride3-edge" x="198.5" y="56.5" width="28" height="28"/>
<text class="fig-text" x="212.5" y="74" text-anchor="middle">3</text>
<text class="fig-text" x="240.5" y="74" text-anchor="middle">−1</text>
<text class="fig-text" x="212.5" y="102" text-anchor="middle">3</text>
<text class="fig-text" x="240.5" y="102" text-anchor="middle">−1</text>
<text class="fig-note" x="8" y="154">each block gives one value</text>
</svg>
```

```html figure=strided
<svg viewBox="0 0 300 162" role="img" aria-label="A 4 by 4 input holding 1 to 16 row by row, split into four 2 by 2 blocks; the top left block, 1, 2, 5, 6, is highlighted. The kernel is 1, 0 in the top row and 0, -1 in the bottom row. At stride 2 each block gives one value, and all four are -5: 1 times 1 plus 2 times 0 plus 5 times 0 plus 6 times -1 is -5.">
<style>.strided-a { fill: var(--muted); fill-opacity: 0.16; stroke: var(--muted); stroke-opacity: 0.6; } .strided-b { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .strided-hot { fill: var(--accent); fill-opacity: 0.2; stroke: var(--accent); stroke-opacity: 0.6; } .strided-edge { fill: none; stroke: var(--accent); stroke-width: 1.5; } .strided-k { fill: var(--surface); stroke: var(--fg); stroke-opacity: 0.7; }</style>
<defs><marker id="strided-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-text" x="8" y="16">input, 4 by 4</text>
<g data-count="16">
<rect class="strided-hot" x="8.5" y="26.5" width="24" height="24" data-item/>
<rect class="strided-hot" x="32.5" y="26.5" width="24" height="24" data-item/>
<rect class="strided-b" x="56.5" y="26.5" width="24" height="24" data-item/>
<rect class="strided-b" x="80.5" y="26.5" width="24" height="24" data-item/>
<rect class="strided-hot" x="8.5" y="50.5" width="24" height="24" data-item/>
<rect class="strided-hot" x="32.5" y="50.5" width="24" height="24" data-item/>
<rect class="strided-b" x="56.5" y="50.5" width="24" height="24" data-item/>
<rect class="strided-b" x="80.5" y="50.5" width="24" height="24" data-item/>
<rect class="strided-b" x="8.5" y="74.5" width="24" height="24" data-item/>
<rect class="strided-b" x="32.5" y="74.5" width="24" height="24" data-item/>
<rect class="strided-a" x="56.5" y="74.5" width="24" height="24" data-item/>
<rect class="strided-a" x="80.5" y="74.5" width="24" height="24" data-item/>
<rect class="strided-b" x="8.5" y="98.5" width="24" height="24" data-item/>
<rect class="strided-b" x="32.5" y="98.5" width="24" height="24" data-item/>
<rect class="strided-a" x="56.5" y="98.5" width="24" height="24" data-item/>
<rect class="strided-a" x="80.5" y="98.5" width="24" height="24" data-item/>
</g>
<text class="fig-text" x="20.5" y="42" text-anchor="middle">1</text>
<text class="fig-text" x="44.5" y="42" text-anchor="middle">2</text>
<text class="fig-text" x="68.5" y="42" text-anchor="middle">3</text>
<text class="fig-text" x="92.5" y="42" text-anchor="middle">4</text>
<text class="fig-text" x="20.5" y="66" text-anchor="middle">5</text>
<text class="fig-text" x="44.5" y="66" text-anchor="middle">6</text>
<text class="fig-text" x="68.5" y="66" text-anchor="middle">7</text>
<text class="fig-text" x="92.5" y="66" text-anchor="middle">8</text>
<text class="fig-text" x="20.5" y="90" text-anchor="middle">9</text>
<text class="fig-text" x="44.5" y="90" text-anchor="middle">10</text>
<text class="fig-text" x="68.5" y="90" text-anchor="middle">11</text>
<text class="fig-text" x="92.5" y="90" text-anchor="middle">12</text>
<text class="fig-text" x="20.5" y="114" text-anchor="middle">13</text>
<text class="fig-text" x="44.5" y="114" text-anchor="middle">14</text>
<text class="fig-text" x="68.5" y="114" text-anchor="middle">15</text>
<text class="fig-text" x="92.5" y="114" text-anchor="middle">16</text>
<rect class="strided-edge" x="8.5" y="26.5" width="48" height="48"/>
<text class="fig-text" x="128" y="16">kernel</text>
<rect class="strided-k" x="128.5" y="26.5" width="24" height="24"/>
<text class="fig-text" x="140.5" y="42" text-anchor="middle">1</text>
<rect class="strided-k" x="152.5" y="26.5" width="24" height="24"/>
<text class="fig-text" x="164.5" y="42" text-anchor="middle">0</text>
<rect class="strided-k" x="128.5" y="50.5" width="24" height="24"/>
<text class="fig-text" x="140.5" y="66" text-anchor="middle">0</text>
<rect class="strided-k" x="152.5" y="50.5" width="24" height="24"/>
<text class="fig-text" x="164.5" y="66" text-anchor="middle">−1</text>
<path class="fig-line" d="M112 98 H202" marker-end="url(#strided-arrow)"/>
<text class="fig-note" x="152" y="114" text-anchor="middle">stride 2</text>
<text class="fig-text" x="210" y="48">output</text>
<g data-count="4">
<rect class="strided-hot" x="210.5" y="56.5" width="24" height="24" data-item/>
<rect class="strided-b" x="234.5" y="56.5" width="24" height="24" data-item/>
<rect class="strided-b" x="210.5" y="80.5" width="24" height="24" data-item/>
<rect class="strided-a" x="234.5" y="80.5" width="24" height="24" data-item/>
</g>
<rect class="strided-edge" x="210.5" y="56.5" width="24" height="24"/>
<text class="fig-text" x="222.5" y="72" text-anchor="middle">−5</text>
<text class="fig-text" x="246.5" y="72" text-anchor="middle">−5</text>
<text class="fig-text" x="222.5" y="96" text-anchor="middle">−5</text>
<text class="fig-text" x="246.5" y="96" text-anchor="middle">−5</text>
<text class="fig-note" x="8" y="148">1×1 + 2×0 + 5×0 + 6×(−1) = −5</text>
</svg>
```
