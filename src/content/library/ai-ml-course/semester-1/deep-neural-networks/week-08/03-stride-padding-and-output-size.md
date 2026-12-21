---
title: "[Draft] Stride, padding and the output-size formula"
date: 2026-12-20
description: "How stride and padding set the size of a feature map, and where the floor and the + 1 in the output-size formula come from."
---

A kernel slides over an image and gives one value at each place it fits. At stride 1 with no padding, an image $n$ pixels wide leaves room for $n - k + 1$ positions of a kernel $k$ pixels wide ([Convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/)). Two settings change that count. The stride says how far the kernel jumps between positions, and padding adds a border of zeros around the image before the kernel starts. With the image size and the kernel size, they give one formula for the size of every feature map, and that formula is behind almost every question about the shape of a CNN.

## Stride: how far the kernel moves

```figure
stride
A 3 by 3 kernel on a 5 by 5 image. At stride 1 it starts at every column and row that leaves it room, 9 positions in all. At stride 2 it starts every second column and every second row, 4 positions, and the map is 2 by 2.
```

The **stride** is the number of pixels the kernel moves from one position to the next ([A tour of the networks this course covers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/) named it). Rows and columns count from 0, as in [Convolution, ReLU and pooling, one step at a time](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/#the-operation-written-out). At stride 1 the 3 by 3 kernel starts at columns 0, 1 and 2 of the 5 by 5 image, and at rows 0, 1 and 2, so it fits in 9 places and gives a 3 by 3 map. At stride 2 it starts only at columns 0 and 2 and rows 0 and 2, and gives a 2 by 2 map.

The stride applies down the image as well as across it. When the kernel has reached the last position of a row, it goes back to the left edge and moves down by the stride, so at stride 2 the second row of positions starts two pixels lower, at row 2.

A kernel is like a magnifying glass moved over a page: at stride 2 it jumps two pixels and never rests on the positions in between. Skipping a position does not mean skipping a pixel: at stride 2 a 3 by 3 kernel still covers every pixel of the 5 by 5 image, because neighbouring windows overlap by one column. Between positions, only a stride larger than the kernel skips pixels; at the end of a row, any stride above 1 can leave pixels uncovered, as the padding section shows.

Skipping positions loses little because neighbouring pixels in an image are usually alike, a property called **spatial coherence**. Two windows one pixel apart see almost the same pixels and give similar values, so a map made from every second window keeps most of what the full map shows. A stride larger than 1 is used for four reasons:

- It shrinks the map: stride 2 halves the height and the width, roughly, so later layers have a quarter as many values to compute.
- It is a way to downsample (shrink the map) that the network learns, since the kernel's weights are trained. Pooling also shrinks a map, by a fixed rule with no weights ([Convolution, ReLU and pooling, one step at a time](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/)), and a strided convolution can take its place.
- It saves computation, because fewer positions mean fewer multiplications in this layer and every layer after it.
- Each value of later layers depends on a larger part of the image ([The receptive field](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/)).

The cost is spatial resolution: the map has fewer values, so it records less precisely where a feature is.

A map can be made smaller in three ways, and two of them learn:

| Way to shrink a map | Shrinks it by | Learns? |
| --- | --- | --- |
| Convolution with no padding | the kernel width minus 1, per side length | yes |
| Convolution with stride $s$ above 1 | about a factor of $s$ | yes |
| Pooling | about a factor of its stride | no |

## Padding: a border of zeros

```figure
padded
The 6 by 6 image with padding 1 becomes 8 by 8, and Filter 1 gives a 6 by 6 map, the size of the image. The inner 4 by 4 is the map without padding; the ring around it comes from windows that hang over the edge.
```

**Padding** adds rows and columns of zeros around the image before the convolution. Padding $p$ puts $p$ of them on every side, top, bottom, left and right, so the image grows by $2p$ in each direction. Because the added values are zeros, it is also called **zero padding**. In the figure the 6 by 6 image of [Convolution, ReLU and pooling, one step at a time](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/) is padded by 1, and Filter 1, the diagonal detector with rows $1, -1, -1$, then $-1, 1, -1$, then $-1, -1, 1$, slides over it at stride 1. The windows that lie wholly inside the image are the same as before, so the inner 4 by 4 of the map is unchanged. The windows over the edge read some zeros, and they give the new ring. No pixel of the image changes; a zero adds nothing to the sum, so a window over the edge sums only the real pixels it covers.

```figure
cover
Each pixel shows how many positions of a 3 by 3 kernel cover it. Without padding the corner is covered once and the centre 9 times. With padding 1 the corner is covered 4 times.
```

Padding is used for three reasons. The first is the edges. Without padding a pixel near the edge takes part in fewer windows than one in the middle: on a 5 by 5 image a corner pixel lies in 1 of the 9 windows and the centre pixel in all 9. Whatever sits at the edge of an image has little effect on the map. With padding 1 the corner pixel is covered 4 times and the other edge pixels 6 times, much closer to the 9 of the inner pixels.

The second reason is that, without padding, the map shrinks at every layer. A 3 by 3 kernel takes 2 off each side length, so a 32 by 32 image is 30 by 30 after one layer, 22 by 22 after five and 12 by 12 after ten, and a deep network runs out of image. With padding 1 every 3 by 3 layer keeps 32 by 32, and the map shrinks only where the designer chooses, with pooling or a stride.

The third reason is leftover pixels. When the kernel and the stride do not fit the image exactly, the last few pixels of a row are never covered: a kernel 3 wide at stride 2 on a row of 6 pixels, for example, never reaches the sixth pixel. Adding zeros can make the row fit. The zeros go on every side, the same number on each: they are not added after the last pixels of one row only.

The amount is a setting, like the stride: padding can be 1, 2 or more, and a larger kernel needs more to keep the map the same size. At stride 1 nothing is left over, but the map still shrinks by $k - 1$, where $k$ is the kernel size, and the corners are still covered less, so padding is still used. A smaller kernel has fewer weights (9 per channel for 3 by 3 against 25 for 5 by 5) and shrinks the map less.

Three amounts of padding have names:

| Name | Padding $p$ | Output at stride 1 | For $n = 32$, $k = 3$ |
| --- | --- | --- | --- |
| **Valid padding** | 0 | $n - k + 1$ | 30 |
| **Same padding** | $(k - 1)/2$ | $n$ | 32 |
| **Full padding** | $k - 1$ | $n + k - 1$ | 34 |

Valid padding is the one with no padding. Every window lies inside the image, so every value is computed from real pixels only. Same padding adds just enough zeros that, at stride 1, the output is the same size as the input. Full padding lets the kernel sit at every position where it overlaps the image by at least one pixel.

## The output-size formula

Along one direction, an input of size $n$, a kernel of size $k$, padding $p$ and stride $s$ give an output of size

$$
O = \left\lfloor \frac{n + 2p - k}{s} \right\rfloor + 1
$$

where $\lfloor \cdot \rfloor$, the floor, means round down to a whole number. [Convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/) already gave the stride version, $\lfloor (n - k)/s \rfloor + 1$, and why the floor drops a part jump. The only new term is $2p$: padding makes the row $n + 2p$ cells long before the kernel starts.

```figure
positions
Counting positions by the kernel's left edge. Its room to move is the padded width minus the kernel width. Room divided by stride, rounded down, is the number of jumps; the starting position adds 1.
```

The figure and the demo below number the pixels of a row from 1, so that they stand apart from the zeros of the padding. On the padded row the kernel's left edge has room to move $n + 2p - k$ cells, which is $(n + 2p - k)/s$ jumps, and the $+ 1$ is the position it starts at. The floor drops a part jump: in the bottom row of the figure, 3 cells of room at stride 2 is 1.5 jumps, so cell 6 is never covered, while in the top row, 5 pixels with one zero at each end, the room is 4, exactly 2 jumps. The $+ 1$ has nothing to do with the bias: the $+ 1$ for the bias belongs to the parameter count of a layer ([Counting the parameters of a CNN, layer by layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/)).

Three more points complete the rule:

- It applies to the height and the width separately, so a non-square input of height $n_h$ and width $n_w$ puts each through the formula on its own. A non-square image therefore needs no padding just because it is not square.
- The formula says nothing about the depth. The depth of a convolution's output is the number of filters in the layer, one map per filter ([Convolution across colour channels, and stacks of feature maps](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/)).
- Pooling uses the same formula, with the pooling window as $k$ and, usually, no padding. A 2 by 2 window at stride 2 gives $(n - 2)/2 + 1 = n/2$ for an even $n$.

The rule for same padding comes from asking the formula for an output of size $n$ at stride 1:

$$
\begin{aligned}
n + 2p - k + 1 &= n \\
2p &= k - 1 \\
p &= \frac{k - 1}{2}
\end{aligned}
$$

So same padding is 1 for a 3 by 3 kernel, 2 for a 5 by 5 and 3 for a 7 by 7. For a kernel of even size, $(k - 1)/2$ is not a whole number, and the zeros cannot be split equally between the two sides. That is one reason kernels are almost always of odd size; another is that an odd kernel has a centre pixel.

The demo runs the formula on one row. It starts with $n = 6$, $k = 3$, $p = 0$ and $s = 2$, the bottom row of the figure, with cell 6 unused. Predict what $p = 1$ changes, then tap it. Then set $s = 1$ and check that no choice of $n$ and $k$ leaves a cell unused. Last, make $s$ larger than $k$ and watch cells drop out between the positions.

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

With $p = 1$ in the demo, the row becomes 8 cells, the room is 5, and $\lfloor 2.5 \rfloor + 1 = 3$ positions. One cell is still unused, but it is now a zero of the padding, so every real pixel is covered.

## The output size of a 7 x 7 convolution with stride 2

The input is a colour image of $224 \times 224 \times 3$. A convolution layer has 64 filters of $7 \times 7$, with stride 2 and padding 3. The questions are the size of the output, the number of values in it, and how much of the image each value sees.

```figure
firstlayer
Height and width are drawn to scale: the output is half as wide and half as tall as the input. The stacks of sheets only stand for the depth, 3 channels in and 64 maps out. The highlighted window and value are drawn larger than scale so they can be seen.
```

The height and the width both come from the formula, with $n = 224$, $k = 7$, $p = 3$ and $s = 2$:

$$
\begin{aligned}
O &= \left\lfloor \frac{224 + 2 \times 3 - 7}{2} \right\rfloor + 1 \\
&= \left\lfloor \frac{223}{2} \right\rfloor + 1 \\
&= \lfloor 111.5 \rfloor + 1 = 111 + 1 = 112
\end{aligned}
$$

The 112 is the height and the width of each feature map after this first convolution. The image is square and the same $k$, $p$ and $s$ apply in both directions, so one calculation gives both. The depth is 64, one map per filter, and the output is $112 \times 112 \times 64$.

The padding here, 3, is same padding for a 7 by 7 kernel. With same padding the formula becomes $\lfloor (n - 1)/s \rfloor + 1$, which is $n/s$ rounded up, so a stride of 2 halves the image exactly: $224 / 2 = 112$. A layer with same padding and stride 2 is a common way to halve a map.

The number of values a layer outputs is called its number of **activations**: height times width times depth. Here it is

$$
112 \times 112 \times 64 = 12{,}544 \times 64 = 802{,}816
$$

Each of these is the output of one neuron of the layer, one filter at one position, so it is also the number of neurons in the layer's output. ReLU, $\max(0, z)$ ([XOR and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/)), then acts on each value and keeps the count; [Convolution across colour channels, and stacks of feature maps](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/) works out the memory.

Each value is computed from one 7 by 7 window of the image, through all three channels, so its receptive field is $7 \times 7$. In later layers the receptive field grows ([The receptive field](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/)).

## The shape after each of five layers

A $32 \times 32 \times 3$ image goes through five layers: a convolution of 32 filters, 2 by 2 max pooling at stride 2, a convolution of 64 filters, the same pooling again, and a convolution of 128 filters. Every convolution is 3 by 3 with stride 1 and padding 1. Before reading on, write down the shape after each layer.

```figure
shapes
The shape after each layer, drawn to scale: height stands for the side of the map and width for the number of channels. Each convolution keeps the side and sets the depth; each pooling halves the side and keeps the depth.
```

Each step uses the output-size formula:

| Layer | Working | Shape |
| --- | --- | --- |
| input | | $32 \times 32 \times 3$ |
| conv, 32 filters | $(32 + 2 - 3)/1 + 1 = 32$ | $32 \times 32 \times 32$ |
| max pool | $(32 - 2)/2 + 1 = 16$ | $16 \times 16 \times 32$ |
| conv, 64 filters | $(16 + 2 - 3)/1 + 1 = 16$ | $16 \times 16 \times 64$ |
| max pool | $(16 - 2)/2 + 1 = 8$ | $8 \times 8 \times 64$ |
| conv, 128 filters | $(8 + 2 - 3)/1 + 1 = 8$ | $8 \times 8 \times 128$ |

Padding 1 is same padding for a 3 by 3 kernel, so each convolution keeps the height and the width. Each pooling halves them.

This raises the question of which formula makes the depth double, from 32 to 64 and then to 128. None does: the output-size formula gives only the height and the width. The depth after a convolution is the number of filters in that layer, and the designer chose 32, 64 and 128. Pooling works on each map separately, so it keeps the depth. Halving the side and doubling the channels at each stage is a common design ([Convolution across colour channels, and stacks of feature maps](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/) shows what it does to the number of values).

## Output sizes in well-known networks

Each row is a layer setting met in practice; the networks named in it come in [Residual connections, and the CNNs everyone builds on](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/). Work out each output before looking at the next table.

| $n$ | $k$ | $p$ | $s$ | Where it is met |
| --- | --- | --- | --- | --- |
| 32 | 5 | 0 | 1 | a LeNet-style first convolution |
| 32 | 3 | 1 | 1 | a convolution with same padding |
| 227 | 11 | 0 | 4 | AlexNet's first convolution |
| 224 | 7 | 3 | 2 | ResNet's first convolution |
| 28 | 2 | 0 | 2 | 2 by 2 max pooling |
| 32 | 4 | 0 | 3 | a kernel and stride that do not fit |

The working:

| Row | Working | Output |
| --- | --- | --- |
| 1 | $(32 - 5)/1 + 1 = 27 + 1$ | 28 |
| 2 | $(32 + 2 - 3)/1 + 1 = 31 + 1$ | 32 |
| 3 | $(227 - 11)/4 + 1 = 54 + 1$ | 55 |
| 4 | $\lfloor 223/2 \rfloor + 1 = 111 + 1$ | 112 |
| 5 | $(28 - 2)/2 + 1 = 13 + 1$ | 14 |
| 6 | $\lfloor 28/3 \rfloor + 1 = 9 + 1$ | 10 |

Row 4 is the 7 by 7 convolution worked above. Row 5 is how pooling turns 28 into 14: the same formula, with the 2 by 2 window as $k$, no padding and stride 2. In row 6, $28/3 = 9.33$, so the kernel makes 9 whole jumps and fits at 10 positions. Its last position starts at column 27 and covers columns 27 to 30, and column 31, the last, is never covered. The same happens to the last row.

So to say what the first layer of AlexNet, LeNet or ResNet does to its input, give the input size, $k$, $p$ and $s$ of that layer, and the output the formula gives.

## Strided convolution, worked by hand

```figure
stride3
At stride 3 a 3 by 3 filter visits four blocks of the 6 by 6 image that touch but do not overlap. Each block gives one value of the 2 by 2 map.
```

At stride 3 on the 6 by 6 image the output size is $(6 - 3)/3 + 1 = 2$, so the map is 2 by 2. A kernel 3 wide that moves 3 at a time lands on four blocks that touch but do not overlap, and every pixel is used exactly once. Filter 1 gives 3 on the top left block, which holds the diagonal of 1s the filter looks for, and $3, -1, 3, -1$ in all. These are the values at rows 0 and 3 and columns 0 and 3 of the stride 1 map in [Convolution, ReLU and pooling, one step at a time](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/). This is true of any stride: a convolution at stride $s$ gives every $s$-th value, across and down, of the map at stride 1, and computes only those.

The next problem works out sizes only. A $32 \times 32$ grayscale image goes through a 5 by 5 kernel with padding 2 and stride 2. The questions are the output size, the number of positions the kernel visits, and the output with 64 such filters.

$$
O = \left\lfloor \frac{32 + 2 \times 2 - 5}{2} \right\rfloor + 1 = \lfloor 15.5 \rfloor + 1 = 15 + 1 = 16
$$

The output is $16 \times 16$. The kernel visits one position for each output value, $16 \times 16 = 256$ positions. With 64 filters each gives its own $16 \times 16$ map, so the output is $16 \times 16 \times 64$. Padding 2 is same padding for a 5 by 5 kernel, and the half jump that the floor drops would only have reached a padding zero, so no real pixel is missed.

The last problem computes the values. The input is 4 by 4, holding 1 to 16 row by row, and the kernel is 2 by 2, with rows $1, 0$ and $0, -1$. The stride is 2, with no padding, so the output size is $(4 - 2)/2 + 1 = 2$.

```figure
strided
At stride 2 the 2 by 2 kernel visits the four 2 by 2 blocks of the input once each. Every block gives −5.
```

The kernel multiplies each pixel of a window by the weight above it and adds the products. With weights 1 and $-1$ on the diagonal and 0 elsewhere, that is the top left pixel minus the bottom right one:

$$
\begin{aligned}
\text{top left:} \quad & 1 \times 1 + 2 \times 0 + 5 \times 0 + 6 \times (-1) = 1 - 6 = -5 \\
\text{top right:} \quad & 3 \times 1 + 4 \times 0 + 7 \times 0 + 8 \times (-1) = 3 - 8 = -5 \\
\text{bottom left:} \quad & 9 \times 1 + 10 \times 0 + 13 \times 0 + 14 \times (-1) = 9 - 14 = -5 \\
\text{bottom right:} \quad & 11 \times 1 + 12 \times 0 + 15 \times 0 + 16 \times (-1) = 11 - 16 = -5
\end{aligned}
$$

The output is 2 by 2 with $-5$ in every cell. All four are the same because in this grid the pixel one row down and one column right is always 5 more than the pixel it is compared with.

## What to remember

- The stride $s$ is how far the kernel moves between positions, across and down. A stride above 1 shrinks the map by about $s$ in each direction, a downsampling the network learns, at the cost of spatial resolution.
- Padding $p$ adds $p$ rows and columns of zeros on every side; no pixel of the image changes. It lets the edges count, stops the map shrinking at every layer, and can make a kernel and stride fit.
- Valid padding is $p = 0$. Same padding is $p = (k - 1)/2$, which at stride 1 keeps the output the size of the input, and at stride $s$ gives $n/s$ rounded up: 224 becomes 112 at stride 2. Full padding is $p = k - 1$.
- The output size along each direction is $\lfloor (n + 2p - k)/s \rfloor + 1$. The $+ 1$ is the kernel's starting position, not the bias. The floor drops a part jump, and the cells after the last position are never covered.
- The depth of a convolution's output is its number of filters. Pooling keeps the depth, and 2 by 2 pooling at stride 2 halves the side.
- A layer's activations number height times width times depth: $112 \times 112 \times 64 = 802{,}816$ for a 7 by 7 convolution at stride 2 on a 224 by 224 image.

## Test yourself

1. A $64 \times 64 \times 3$ image goes through 32 filters of 5 by 5 at stride 1 with same padding. What is $p$, and what is the output shape? What is the output shape with the same padding at stride 2?
2. A $100 \times 100$ grayscale image goes through 16 filters of 3 by 3 at stride 3 with no padding. Give the output shape and the number of activations, and say how many columns of the image are never covered.
3. "The $+ 1$ in the output-size formula is there for the bias." Say what is wrong with this sentence, and what the $+ 1$ is.
4. A $56 \times 56 \times 64$ map must be halved in height and width. Work out the output of (a) 2 by 2 max pooling at stride 2 and (b) a convolution of 64 filters of 3 by 3 with padding 1 and stride 2. Which of the two learns how to downsample?
5. Using the parameter count of [Convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/), how many parameters does the layer of 64 filters of 7 by 7 on a $224 \times 224 \times 3$ image have? Does the stride or the padding change the count?
6. Draw a row of 7 pixels and a kernel 3 wide at stride 2, once with no padding and once with padding 1. Mark every position of the kernel, and write the formula for each.

> **Answers.**
>
> 1. $p = (5 - 1)/2 = 2$, and the output is $64 \times 64 \times 32$. At stride 2:
>
>    $$
>    \begin{aligned}
>    &\lfloor (64 + 4 - 5)/2 \rfloor + 1 \\
>    &= \lfloor 31.5 \rfloor + 1 = 32
>    \end{aligned}
>    $$
>
>    so $32 \times 32 \times 32$.
> 2. The output size is:
>
>    $$
>    \begin{aligned}
>    &\lfloor (100 - 3)/3 \rfloor + 1 \\
>    &= \lfloor 32.33 \rfloor + 1 = 33
>    \end{aligned}
>    $$
>
>    so $33 \times 33 \times 16$, and $33 \times 33 \times 16 = 17{,}424$ activations. The kernel starts at columns 0, 3, ..., 96, and its last position covers columns 96 to 98, so 1 column, column 99, is never covered (and likewise 1 row).
> 3. The $+ 1$ counts the position the kernel starts at. The rest of the formula counts the jumps the kernel can make, and the positions are the jumps plus the start. The bias belongs to the parameter count, where each filter adds 1 to its weights.
> 4. (a) $(56 - 2)/2 + 1 = 28$, so $28 \times 28 \times 64$. (b)
>
>    $$
>    \begin{aligned}
>    &\lfloor (56 + 2 - 3)/2 \rfloor + 1 \\
>    &= \lfloor 27.5 \rfloor + 1 = 28
>    \end{aligned}
>    $$
>
>    so $28 \times 28 \times 64$ as well. The convolution learns, since its kernel weights are trained; pooling has no weights and always takes the maximum.
> 5. Each filter has $7 \times 7 \times 3 = 147$ weights and a bias, so:
>
>    $$
>    \begin{aligned}
>    &(147 + 1) \times 64 \\
>    &= 148 \times 64 = 9{,}472
>    \end{aligned}
>    $$
>
>    parameters. Neither the stride nor the padding changes it: they change how many positions each filter visits, and every position uses the same weights.
> 6. With no padding: positions at pixels 1 to 3, 3 to 5 and 5 to 7, and $(7 - 3)/2 + 1 = 3$. With padding 1 the row is 9 cells, zero, pixels 1 to 7, zero: positions start at the first zero and then at pixels 2, 4 and 6, the last one ending on the right-hand zero, and $(7 + 2 - 3)/2 + 1 = 4$. Both are exact, so no cell is left over.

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
