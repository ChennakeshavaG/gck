---
title: "Convolution across colour channels, and stacks of feature maps"
date: 2026-12-20
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "A filter on a colour image reaches through all three channels, giving one feature map. Many filters give a stack of maps. Through a network, maps shrink and channels grow, and that decides the memory of each layer."
---

In an [earlier post](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/) we saw that a 3 by 3 filter on a colour image is really $3 \times 3 \times 3$: three slices deep, one for each colour channel. With 64 such filters and a bias each, the layer has 1,792 parameters. We counted positions and parameters, but we did not open a filter up and trace every number. That is what this post does.

It matters beyond the first layer. Inside a CNN, almost every layer's input has many channels. The first layer reads a colour image with three channels, but the second layer reads the output of the first, which may have 64 channels or more. Every convolution layer after the first does the same multi-channel arithmetic we are about to work through.

There are three things to watch for: where each channel goes, where the single bias comes in, and how the stack of maps grows from layer to layer.

## One filter through every channel

A [colour image is three grids of the same size](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/), one for red, one for green, one for blue. The three channels sit one behind another in a block that is $H$ pixels high, $W$ pixels wide, and 3 deep.

A filter on that input is a block too. It has one **slice** per channel, lined up with them. Each slice is an ordinary kernel (a small grid of weights, such as 3 by 3) that slides over its own channel just as a [one-channel kernel does](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/). Each slice produces a **partial map**: the result of convolving that one channel with that one slice.

At each position the filter is placed, the partial results from every channel are added together, and then one bias is added to the total. Only the final sum comes out. The partial maps stay inside the filter.

The number of slices in a filter is called the **filter depth**. In an ordinary convolution layer it is always equal to the number of channels in the input. A colour image has 3 channels, so the filter has 3 slices. A stack of 64 feature maps from an earlier layer has 64 channels, so the next filter has 64 slices. A grayscale image has 1 channel, and the layers deep in a CNN typically read 64 to 512.

```figure
depth
One filter on a colour image, with three slices, three partial maps, their sum with a bias, and one output feature map.
```

This is easy to misread. The three slices look like three separate filters, one per colour, each giving its own map. That is not what happens. The three slices are parts of one filter. Each slice reads only its own channel, so the multiply-and-add steps are separate for red, green, and blue. But the three results are added at every position, so the output map mixes all three colours. This is the gain: a filter can learn a pattern that involves colour, such as "red here but not blue". No single-channel convolution could detect that.

To summarize: **multi-channel convolution** means each input channel is convolved with its own slice, the results are summed, and one bias is added. One filter always gives one output map, no matter how many input channels there are.

## The formula

The [one-channel formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/) gains one more summation, over the channels:

$$
\begin{aligned}
&Y(i, j) = \sum_{c=1}^{C_{in}} \sum_{m} \sum_{n} \\
&\quad I(i{+}m,\, j{+}n,\, c)\; K(m, n, c) \\
&\quad + b
\end{aligned}
$$

Here $Y(i, j)$ is the output value at row $i$, column $j$ of the map. $I(i+m, j+n, c)$ is the input value at row $i + m$, column $j + n$ of channel $c$. $K(m, n, c)$ is the weight at row $m$, column $n$ of the slice for channel $c$. The indices $m$ and $n$ run over the rows and columns of a slice, and $c$ runs over the $C_{in}$ input channels. $b$ is the filter's one bias. Rows and columns are counted from 0, with $(0, 0)$ at the top left. Channels are counted from 1.

It helps to break this into two steps. First, compute the partial map for each channel:

$$
\begin{aligned}
&O_c(i, j) = \sum_{m} \sum_{n} \\
&\quad I(i{+}m,\, j{+}n,\, c)\; K(m, n, c)
\end{aligned}
$$

Then add the partial maps and the bias:

$$
\begin{aligned}
Y(i, j) &= \sum_{c=1}^{C_{in}}
  O_c(i, j) + b
\end{aligned}
$$

$O_c$ is the partial map for channel $c$.

The number of parameters in one filter with $k \times k$ slices is straightforward: $k \times k$ weights per slice, $C_{in}$ slices, and one bias (one for the whole filter, not one per channel):

$$
\begin{aligned}
&\text{parameters per filter} \\
&= k \times k \times C_{in} + 1
\end{aligned}
$$

A 3 by 3 filter on 2 channels has $3 \times 3 \times 2 + 1 = 19$ parameters. On 64 channels: $3 \times 3 \times 64 + 1 = 577$.

## Two channels by hand

Take a small example: a 4 by 4 input with 2 channels, a 3 by 3 filter with 2 slices, stride 1 (one pixel at a time), no padding, and bias 0.

Channel 1:

```text
1  2  3  0
4  5  6  1
7  8  9  2
0  1  2  3
```

Channel 2 (a checkerboard):

```text
0  1  0  1
1  0  1  0
0  1  0  1
1  0  1  0
```

Slice 1 (every row is $1, 0, -1$):

```text
1  0  -1
1  0  -1
1  0  -1
```

Slice 2 (a plus shape):

```text
0  1  0
1  0  1
0  1  0
```

The output size: a slice 3 wide fits across 4 pixels $4 - 3 + 1 = 2$ times, and the same vertically. So the output is one map of 2 by 2.

Before looking at the figure below, try this: what does slice 1 give on the top-left 3 by 3 window of channel 1?

```figure
worked
The filter at position (0, 0), split into three steps: channel 1, channel 2, and the sum. Then both partial maps and the full output for all four positions.
```

**Channel 1 at $(0, 0)$.** Slice 1 adds the left column of the window and subtracts the right column. The left column holds 1, 4, 7 and the right column holds 3, 6, 9:

$$
\begin{aligned}
&(1 + 4 + 7) - (3 + 6 + 9) \\
&= 12 - 18 = -6
\end{aligned}
$$

**Channel 2 at $(0, 0)$.** Slice 2 picks out the four neighbours of the window's centre (above, below, left, right). On the checkerboard, all four are 1: $1 + 1 + 1 + 1 = 4$.

**Output at $(0, 0)$.** Add the two partial results and the bias:

$$
Y(0, 0) = -6 + 4 + 0 = -2
$$

The other three positions follow the same steps, with the window shifted one column right, one row down, or both.

The partial map of channel 1 (rows): $-6, 12$ then $-6, 8$.
The partial map of channel 2 (rows): $4, 0$ then $0, 4$. The two zeros appear at windows where the centre is 1 and its four neighbours are all 0.

The output (rows): $-2, 12$ then $-6, 12$.

The demo below shows each position step by step. Use "step" to advance the window and watch the three small maps fill in: the channel 1 partial map, the channel 2 partial map, and the output (sum plus bias). In the output map, negative values appear in orange, positive in blue, and zeros are plain. Press "example" to switch inputs. The second example is a different input, with a 3 by 3 filter that has a 1 in the centre of slice 2 and bias 1 (output rows: $7, 8$ then $4, 6$). The third uses the 2 by 2 filter worked out in the next section. Before stepping through that one, predict the size of its output.

```js canvas title="One filter across two channels" size=340x520 hide-code
// One filter on a two-channel input. Each channel is drawn with the
// window of its kernel slice outlined; the slices are under them. Step
// moves the window one position and fills three small maps: what
// channel 1 gives, what channel 2 gives, and the output, which is the
// two added plus the bias. "example" switches between three inputs.
var EXAMPLES = [
  { name: '3×3×2 filter, b = 0, as worked above', b: 0,
    c1: [[1,2,3,0],[4,5,6,1],[7,8,9,2],[0,1,2,3]],
    c2: [[0,1,0,1],[1,0,1,0],[0,1,0,1],[1,0,1,0]],
    k1: [[1,0,-1],[1,0,-1],[1,0,-1]],
    k2: [[0,1,0],[1,0,1],[0,1,0]] },
  { name: 'second input, 3×3×2 filter, b = 1', b: 1,
    c1: [[1,2,0,1],[0,1,3,1],[2,1,0,0],[1,0,1,2]],
    c2: [[0,1,1,0],[1,0,2,1],[0,2,1,1],[1,1,0,0]],
    k1: [[1,0,-1],[1,0,-1],[1,0,-1]],
    k2: [[0,1,0],[1,1,1],[0,1,0]] },
  { name: '4×4×2, 2×2×2 filter, b = 2', b: 2,
    c1: [[1,2,3,0],[4,5,6,1],[7,8,9,2],[0,1,2,3]],
    c2: [[0,1,0,1],[1,0,1,0],[0,1,0,1],[1,0,1,0]],
    k1: [[1,0],[0,-1]],
    k2: [[1,1],[1,1]] }
];
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', GRID = '#4a4e5c', WIN = '#f4d35e';
var CELL = '#262833', KER = '#33406a', POS = '#7895d8', NEG = '#f2a65a';
// Layout, in canvas units.
var GX = [20, 180], GY = 52, GC = 30;          // the two channels
var KY = 210, KC = 24;                          // the two slices
var SUM_Y = 314;                                // the sum lines
var MX = [10, 122, 234], MY = 372, MC = 26;     // the three small maps
var BY = 464, BH = 48, BW = 78, BX = [8, 90, 172, 254];
var LABELS = ['example', 'back', 'step', 'all'];
var ex = 0, pos = 0;
function minus(v) { return v < 0 ? '−' + (-v) : String(v); }
function info() {
  var e = EXAMPLES[ex], k = e.k1.length, o = 4 - k + 1;
  return { e: e, k: k, o: o, total: o * o };
}
// The multiply-and-add of one slice over one channel at window (r, c).
function part(img, ker, r, c) {
  var s = 0;
  for (var i = 0; i < ker.length; i++)
    for (var j = 0; j < ker.length; j++) s += img[r + i][c + j] * ker[i][j];
  return s;
}
function cellText(v, x, y, size, color) {
  ctx.fillStyle = color; ctx.textAlign = 'center';
  ctx.fillText(minus(v), x + size / 2, y + size / 2 + 1);
}
function drawGrid(vals, x0, y0, size, fill) {
  for (var r = 0; r < vals.length; r++) {
    for (var c = 0; c < vals[r].length; c++) {
      var x = x0 + c * size, y = y0 + r * size;
      ctx.fillStyle = fill; ctx.fillRect(x, y, size, size);
      ctx.strokeStyle = GRID; ctx.lineWidth = 1;
      ctx.strokeRect(x + 0.5, y + 0.5, size - 1, size - 1);
      cellText(vals[r][c], x, y, size, TEXT);
    }
  }
}
function draw() {
  var s = info(), e = s.e;
  var pr = Math.floor(pos / s.o), pc = pos % s.o;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'middle'; ctx.font = '13px monospace';
  ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  ctx.fillText(e.name, 8, 14);
  ctx.fillText('position (' + pr + ', ' + pc + '): ' + (pos + 1) + ' of ' + s.total, 8, 32);
  // The two channels, each with its window.
  var chans = [e.c1, e.c2], kers = [e.k1, e.k2], parts = [];
  for (var ch = 0; ch < 2; ch++) {
    ctx.font = '12px monospace';
    drawGrid(chans[ch], GX[ch], GY, GC, CELL);
    ctx.strokeStyle = WIN; ctx.lineWidth = 3;
    ctx.strokeRect(GX[ch] + pc * GC + 1.5, GY + pr * GC + 1.5, s.k * GC - 3, s.k * GC - 3);
    ctx.fillStyle = DIM; ctx.textAlign = 'left'; ctx.font = '12px monospace';
    ctx.fillText('channel ' + (ch + 1), GX[ch], GY + 4 * GC + 12);
    // The slice, centred under its channel.
    var kx = GX[ch] + (4 * GC - s.k * KC) / 2;
    drawGrid(kers[ch], kx, KY, KC, KER);
    ctx.fillStyle = DIM; ctx.textAlign = 'left';
    ctx.fillText('slice ' + (ch + 1), kx, KY + s.k * KC + 12);
    parts.push(part(chans[ch], kers[ch], pr, pc));
  }
  // The sum for this position.
  var out = parts[0] + parts[1] + e.b;
  ctx.font = '13px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  ctx.fillText('channel 1 gives ' + minus(parts[0]) + ', channel 2 gives ' + minus(parts[1]), 8, SUM_Y);
  ctx.fillText('output = ' + minus(parts[0]) + ' + ' + minus(parts[1]) + ' + ' + e.b + ' = ' + minus(out), 8, SUM_Y + 20);
  // The three small maps, filled up to the current position.
  var titles = ['channel 1', 'channel 2', 'output'];
  ctx.font = '12px monospace';
  for (var m = 0; m < 3; m++) {
    ctx.fillStyle = DIM; ctx.textAlign = 'left';
    ctx.fillText(titles[m], MX[m], MY - 12);
    for (var r = 0; r < s.o; r++) {
      for (var c = 0; c < s.o; c++) {
        var x = MX[m] + c * MC, y = MY + r * MC, k = r * s.o + c;
        ctx.strokeStyle = GRID; ctx.lineWidth = 1;
        ctx.strokeRect(x + 0.5, y + 0.5, MC - 1, MC - 1);
        if (k > pos) continue;
        var a = part(e.c1, e.k1, r, c), b = part(e.c2, e.k2, r, c);
        var v = m === 0 ? a : m === 1 ? b : a + b + e.b;
        // Output values are tinted by sign: orange below 0, blue above, 0 plain.
        if (m === 2 && v !== 0) {
          ctx.fillStyle = v < 0 ? NEG : POS; ctx.globalAlpha = 0.45;
          ctx.fillRect(x + 1, y + 1, MC - 2, MC - 2); ctx.globalAlpha = 1;
        }
        cellText(v, x, y, MC, TEXT);
      }
    }
    ctx.strokeStyle = WIN; ctx.lineWidth = 2;
    ctx.strokeRect(MX[m] + pc * MC + 1, MY + pr * MC + 1, MC - 2, MC - 2);
  }
  ctx.fillStyle = TEXT; ctx.textAlign = 'center'; ctx.font = '14px monospace';
  var midY = MY + s.o * MC / 2;
  ctx.fillText('+', (MX[0] + s.o * MC + MX[1]) / 2, midY);
  ctx.fillText('+b=', (MX[1] + s.o * MC + MX[2]) / 2, midY);
  // The buttons.
  ctx.font = '13px monospace';
  for (var i = 0; i < 4; i++) {
    ctx.strokeStyle = DIM; ctx.lineWidth = 2;
    ctx.strokeRect(BX[i] + 1, BY + 1, BW - 2, BH - 2);
    ctx.fillStyle = TEXT; ctx.textAlign = 'center';
    ctx.fillText(LABELS[i], BX[i] + BW / 2, BY + BH / 2 + 1);
  }
}
function act(b) {
  var s = info();
  if (b === 0) { ex = (ex + 1) % EXAMPLES.length; pos = 0; }
  if (b === 1) pos = Math.max(0, pos - 1);
  if (b === 2) pos = Math.min(s.total - 1, pos + 1);
  if (b === 3) pos = s.total - 1;
  draw();
}
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.changedTouches ? e.changedTouches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
function buttonAt(p) {
  if (p.y < BY || p.y > BY + BH) return -1;
  for (var i = 0; i < 4; i++) if (p.x >= BX[i] && p.x <= BX[i] + BW) return i;
  return -1;
}
var lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var b = buttonAt(getPos(e));
  // Only a press on a button is taken; anywhere else the page scrolls.
  if (b >= 0) { e.preventDefault(); act(b); }
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
draw();
```

## A smaller filter, with a bias

Now try a 2 by 2 filter on the same two channels. Slice 1: rows $1, 0$ then $0, -1$. Slice 2: all four values are 1. Bias $b = 2$. Stride 1, no padding.

**Channel 1 at $(0, 0)$.** The window is the top-left 2 by 2 block: 1, 2, 4, 5. Slice 1 takes the top-left value and subtracts the bottom-right:

$$
\begin{aligned}
&1 \times 1 + 2 \times 0 \\
&+ 4 \times 0 + 5 \times (-1) \\
&= 1 - 5 = -4
\end{aligned}
$$

**Channel 2 at $(0, 0)$.** Slice 2 adds the four values. The window is 0, 1, 1, 0: $0 + 1 + 1 + 0 = 2$.

**Output at $(0, 0)$:**

$$
Y(0, 0) = -4 + 2 + 2 = 0
$$

Output size: $4 - 2 + 1 = 3$ each way, so the output is 3 by 3. Its rows are $0, 0, 6$ then $0, 0, 8$ then $10, 10, 10$.

```figure
bias
A 2 by 2 filter with bias 2 on the same two channels. Both channels at position (0, 0), the sum with bias, and the full 3 by 3 output.
```

A useful check: every 2 by 2 window of the checkerboard holds exactly two 1s and two 0s, so channel 2's partial map is 2 everywhere. The bias adds 2 more everywhere. So the only thing that varies across the output is the contribution from channel 1.

This filter has $2 \times 2 \times 2 + 1 = 9$ parameters.

## Many filters, many output channels

One filter gives one map. To get many maps you need many filters. Each filter has its own weights and its own bias, and each one slides over the entire input. The resulting maps are stacked one behind another in a fixed order: filter 1 gives map 1, filter 2 gives map 2, and so on.

The number of maps in the stack is called the **output channels**, and it equals the number of filters.

```figure
many
64 filters on a 32 by 32 colour image, each filter 3 by 3 by 3. Each filter gives one map. The 64 maps stack into an output of 30 by 30 by 64.
```

Consider a $32 \times 32 \times 3$ image with 64 filters of $3 \times 3$, stride 1, no padding. The output is $30 \times 30 \times 64$.

- The 3 comes from the colour channels of the input: each filter must be 3 deep.
- The 64 comes from having 64 filters: each one produces one map.
- The 30 comes from the number of positions a 3-wide kernel can take across 32 pixels: $32 - 3 + 1 = 30$. (The [general rule for output size](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/) uses stride and padding too.)

A layer has two different channel counts, set by different things:

| | Set by | Example |
| --- | --- | --- |
| Filter depth | input channels | 3 |
| Output channels | number of filters | 64 |

The general rule: an input $H \times W \times C_{in}$ with $C_{out}$ filters, each $k \times k \times C_{in}$, gives an output $H' \times W' \times C_{out}$. The output height $H'$ and width $W'$ depend on the input size, kernel size, stride, and padding.

The total parameters of the layer are:

$$
(k \times k \times C_{in} + 1)
  \times C_{out}
$$

For [whole networks](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/), the counts add up across layers.

The next convolution layer reads the $C_{out}$ output maps as its input channels, so its filters have depth $C_{out}$. The stack of maps from one layer becomes the multi-channel input to the next.

A question worth asking: do [ReLU and pooling](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/) still work the same way with many channels? Yes. ReLU is applied to every value of every map on its own. Pooling operates on each map separately: 64 maps in, 64 smaller maps out. Neither changes the number of channels. In these CNNs, the convolution layer is what sets the channel count.

## Worked example: 64 output channels with padding

Given: input $32 \times 32 \times 3$, 64 output channels wanted, 3 by 3 kernel, stride 1, [padding](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/) 1 (a border of one zero on every side). Find the number of filters, the shape of each, the parameters, and the output shape.

1. **Filters:** 64. One filter gives one output channel.
2. **Shape of each filter:** $3 \times 3 \times 3$ (kernel height by kernel width by input channels). The depth must match the input's 3 channels.
3. **Parameters:** each filter has 27 weights + 1 bias = 28. The whole layer has $28 \times 64 = 1{,}792$ parameters. Padding adds zeros to the input but no weights to the filter, so the parameter count is the same as without padding.
4. **Output:** with one pixel of padding on each side, the input's effective width is 34. That gives $34 - 3 + 1 = 32$ positions each way. The output is $32 \times 32 \times 64$. Without padding it would be $30 \times 30 \times 64$.

## How many filters a layer needs

The number of filters is a choice the designer makes when building the network. It is a [hyperparameter](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/), like the kernel size.

More filters means more maps, and each map can hold a different pattern. That means more kinds of detail. How many is enough depends on the task:

- **Cancer in a medical image** (a photo of a skin lesion, a breast scan): the signs are small, and it is not known in advance which part of the image decides whether a growth is malignant. Many filters and rich maps help.
- **Cat or dog:** the differences are large and plain. Fewer filters are enough.

Each filter costs: its own parameters, one more input channel for every filter of the next convolution layer, and one more map held in memory. The designer trades the detail the task needs against this cost.

## Through the network: smaller maps, more channels

In a typical CNN, maps shrink and channels grow with depth. This pattern is called the **channel evolution**.

Early layers have high resolution and few channels. They detect small local patterns such as edges, and there are only a few kinds of those. Deep layers have low resolution and many channels. Each value in a deep map stands for a larger part of the original image, and the network needs many channels to tell apart the many kinds of parts and objects.

```figure
evolution
Five stages of a CNN. The side length shrinks (224, 112, 56, 28, 14), the channel count grows (3, 64, 128, 256, 512), and the product halves at each step after conv1.
```

| Stage | Shape | Values |
| --- | --- | --- |
| input | 224×224×3 | 150,528 |
| conv1 | 112×112×64 | 802,816 |
| conv2 | 56×56×128 | 401,408 |
| conv3 | 28×28×256 | 200,704 |
| conv4 | 14×14×512 | 100,352 |

The last column is the number of values, $H \times W \times C$. After conv1, each step halves the side length and doubles the channels. Halving height and width divides the spatial count by 4. Doubling the channels multiplies by 2. The product $H \times W \times C$ halves at each step.

The first step goes the other way: 150,528 to 802,816, about 5.3 times as many values, because 3 channels become 64 while the side only halves from 224 to 112.

So the number of values is not constant with depth. What stays the same from conv2 onwards is the computational work per layer. The number of multiplications in a layer is one for every weight of every filter at every output position:

$$
\begin{aligned}
&\text{multiplications} = \\
&\quad H' \times W' \times C_{out} \\
&\quad \times k \times k \times C_{in}
\end{aligned}
$$

From conv2 on, with the same kernel size: halving $H'$ and $W'$ divides by 4, while doubling both $C_{in}$ and $C_{out}$ multiplies by 4. The two cancel out. With 3 by 3 kernels, conv2, conv3, and conv4 each take 231,211,008 multiplications.

## Memory of a layer

The values a layer produces are its activations. (The post on [stride, padding and output size](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/) counts them for one layer.) They must be held in memory.

**Activation memory** is the memory a layer's output needs. It is proportional to the number of values:

$$
\text{memory} \propto H \times W \times C
$$

This is multiplied again by the number of images in the [batch](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/).

Both high resolution and many channels cost memory. Early layers, with their large maps, usually need the most. Training typically runs on a GPU with fixed memory, and the activations for every image in the batch must fit at once. If they do not, the batch must be made smaller.

### A batch of 32 through one layer

Take images of $224 \times 224 \times 3$, 64 filters of 7 by 7, stride 2, padding 3. Each number is a 32-bit float (4 bytes). Batch size is 32. Here MB means $2^{20} = 1{,}048{,}576$ bytes.

**Input batch:**

$$
\begin{aligned}
&224 \times 224 \times 3
  \times 32 \times 4 \\
&= 19{,}267{,}584 \text{ bytes} \\
&\approx 18.4 \text{ MB}
\end{aligned}
$$

**Output side.** Using the [output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/):

$$
\begin{aligned}
&\left\lfloor
  \frac{224 + 2 \times 3 - 7}{2}
\right\rfloor + 1 \\
&= \lfloor 111.5 \rfloor + 1 = 112
\end{aligned}
$$

$\lfloor \cdot \rfloor$ is the floor function: round down to a whole number. The same post explains why.

**Output maps** ($112 \times 112 \times 64$ per image):

$$
\begin{aligned}
&112 \times 112 \times 64
  \times 32 \times 4 \\
&= 102{,}760{,}448 \text{ bytes} \\
&= 98.0 \text{ MB}
\end{aligned}
$$

**Parameters.** These are not multiplied by the batch size, because all images share the same weights:

$$
\begin{aligned}
&(7 \times 7 \times 3 + 1) \times 64 \\
&= 148 \times 64 = 9{,}472
\end{aligned}
$$

That is $9{,}472 \times 4 = 37{,}888$ bytes, about 0.036 MB.

**Total for the forward pass:** $18.4 + 98.0 + 0.036 \approx 116.4$ MB.

(With $1\text{ MB} = 1{,}000{,}000$ bytes, the numbers are 19.3, 102.8, 0.038, total 122.1 MB. Both conventions are in use, so it matters which one you state.)

```figure
memory
Memory breakdown for one convolution layer on a batch of 32. Output maps dominate; parameters are almost invisible.
```

The output maps take more than five times the memory of the input: 802,816 values per image against 150,528. Parameter sharing keeps the weight count low, but that has no effect on activations, which grow with image size, channels, and batch.

Training needs more memory than this: as a rule of thumb, roughly 2 to 3 times the forward-pass total. During [backpropagation](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/), a weight's gradient uses the value that came into that weight in the forward pass, so activations must be kept in memory until the backward pass reaches the layer. The gradients themselves also need memory of their own.

## Symbols

| Symbol | How to read it |
| --- | --- |
| $H$, $W$ | "H", "W": height and width of the input |
| $H'$, $W'$ | "H prime", "W prime": height and width of the output |
| $C$ | "C": number of channels |
| $C_{in}$ | "C in": input channels |
| $C_{out}$ | "C out": output channels (the number of filters) |
| $k$ | "k": side of the kernel |
| $I(i{+}m, j{+}n, c)$ | input value at row $i + m$, column $j + n$ of channel $c$ |
| $K(m, n, c)$ | weight at row $m$, column $n$ of slice $c$ |
| $O_c$ | "O sub c": partial map of channel $c$ |
| $Y(i, j)$ | output value at row $i$, column $j$ |
| $b$ | the filter's bias |
| $\sum$ | "sum over": add up over all values of the index |
| $\propto$ | "is proportional to" |
| $\lfloor x \rfloor$ | "floor of x": round down |

## What to remember

- One slice per input channel, so filter depth equals input channels. Each slice times its own channel, add them, add one bias, and you get one map.
- One filter has $k \times k \times C_{in} + 1$ parameters. A layer has $C_{out}$ filters, so it has $C_{out}$ times as many parameters and gives $C_{out}$ output channels.
- The input's channels set the filter depth. The number of filters sets the output channels. ReLU and pooling keep the channel count unchanged.
- With depth: maps shrink, channels grow. When the side is halved and channels are doubled, $H \times W \times C$ halves, and multiplications per layer stay the same (same kernel size, both channel counts doubled).
- Activation memory goes as $H \times W \times C$ times the batch size. In an early layer it is far more than the weight memory. As a rule of thumb, training needs about 2 to 3 times the memory of the forward pass.

## Test yourself

1. Two-channel input. Channel 1 rows: $1, 0, 2$ / $3, 1, 0$ / $0, 2, 1$. Channel 2 rows: $2, 1, 0$ / $0, 1, 1$ / $1, 0, 2$. Filter: 2 by 2, slice 1 rows $1, -1$ / $0, 1$, slice 2 rows $0, 1$ / $1, 0$. Bias 1. Stride 1, no padding. Find the whole output.

2. A layer reads $28 \times 28 \times 16$, with 32 filters of 3 by 3, stride 1, no padding. What is the shape of each filter, how many parameters does the layer have, and what is the output shape?

3. What is wrong with this statement? "A 3 by 3 convolution on an RGB image uses one filter per colour, so it gives three feature maps: a red one, a green one and a blue one."

4. Memory of the layer in the batch-of-32 example, but for a batch of 8: input, output maps, parameters, total?

5. Which needs more activation memory, an output of $112 \times 112 \times 64$ or $14 \times 14 \times 512$, and by what factor? Both use 3 by 3 kernels: the first reads 3 input channels, the second reads 256. Which has more parameters?

6. From an earlier week: why must an activation such as ReLU follow each convolution, rather than putting two convolutions back to back with nothing between?

7. Draw from memory: one filter on a three-channel input. Show the channels, slices, partial maps, the sum with bias, and the output map. Mark what sets the filter depth and what sets the output channels.

> **Answers.**
>
> 1. Output size: $3 - 2 + 1 = 2$, so 2 by 2. At $(0, 0)$, channel 1, then channel 2, then the output:
>
>    $$
>    \begin{aligned}
>    &1 \times 1 + 0 \times (-1) \\
>    &\quad + 3 \times 0 + 1 \times 1 = 2 \\
>    &2 \times 0 + 1 \times 1 \\
>    &\quad + 0 \times 1 + 1 \times 0 = 1 \\
>    &Y(0, 0) = 2 + 1 + 1 = 4
>    \end{aligned}
>    $$
>
>    Partial map of channel 1 (rows): $2, -2$ / $4, 2$. Partial map of channel 2 (rows): $1, 1$ / $2, 1$. Output (rows): $4, 0$ / $7, 4$.
>
> 2. Each filter is $3 \times 3 \times 16$ (depth matches the 16 input channels). Parameters:
>
>    $$
>    \begin{aligned}
>    &(3 \times 3 \times 16 + 1) \times 32 \\
>    &= 145 \times 32 = 4{,}640
>    \end{aligned}
>    $$
>
>    Output: $28 - 3 + 1 = 26$ each way, one map per filter: $26 \times 26 \times 32$.
>
> 3. The three grids are slices of one filter, not three separate filters. The results are added at every position, with one bias, giving one map that mixes all three colours. The number of maps equals the number of filters, not the number of colour channels.
>
> 4. Input, then output maps, in bytes:
>
>    $$
>    \begin{aligned}
>    &224 \times 224 \times 3 \times 8 \times 4 \\
>    &= 4{,}816{,}896 \\
>    &112 \times 112 \times 64 \times 8 \times 4 \\
>    &= 25{,}690{,}112
>    \end{aligned}
>    $$
>
>    That is about 4.6 MB and 24.5 MB. Parameters unchanged: 37,888 bytes, about 0.036 MB. Total: about 29.1 MB. Activations scale with the batch (a quarter of those for 32), but parameters do not. Since the parameters are so small, the total is also about a quarter of 116.4 MB.
>
> 5. Activation memory, in values:
>
>    $$
>    \begin{aligned}
>    112 \times 112 \times 64 &= 802{,}816 \\
>    14 \times 14 \times 512 &= 100{,}352
>    \end{aligned}
>    $$
>
>    The first is 8 times as large. But the second has far more parameters. Per filter and then per layer, the second layer first:
>
>    $$
>    \begin{aligned}
>    &3 \times 3 \times 256 + 1 = 2{,}305 \\
>    &2{,}305 \times 512 = 1{,}180{,}160 \\
>    &3 \times 3 \times 3 + 1 = 28 \\
>    &28 \times 64 = 1{,}792
>    \end{aligned}
>    $$
>
>    This is typical: early convolution layers take most of the activation memory, while deep ones hold most of the weights.
>
> 6. A convolution is a weighted sum plus a bias. Two convolutions in a row, with nothing between, are again one weighted sum plus a bias: a single linear step. The [activation between them](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/) lets the network build features that no single weighted sum can represent.
>
> 7. The drawing should look like the first figure: three channels, a slice beside each one, an arrow from each slice to its partial map, three partial maps joined at a sum node with $+ b$, and one map out. The input channels set the filter depth. The number of filters (the designer's choice) sets the output channels.

## Figures

```html figure=depth
<svg viewBox="0 0 300 262" role="img" aria-label="A colour image as three channels, red, green and blue, each a 5 by 5 grid. One filter is three 3 by 3 slices, one beside each channel. Each slice multiplies its own channel and gives a partial map of 3 by 3. The three partial maps are added, a bias b is added, and the result is one feature map.">
<style>.depth-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .depth-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-opacity: 0.6; } .depth-win { fill: none; stroke: var(--accent); stroke-width: 1.5; } .depth-k { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1.5; } .depth-kg { fill: none; stroke: var(--accent); stroke-opacity: 0.6; } .depth-group { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; } .depth-sum { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .depth-out { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1.5; }</style>
<defs><marker id="depth-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-note" x="48" y="18">input</text>
<text class="fig-text" x="125.5" y="18" text-anchor="middle">one filter</text>
<text class="fig-note" x="176" y="18">partial maps</text>
<text class="fig-note" x="8" y="55">red</text>
<g data-count="25"><rect class="depth-hi" x="48.5" y="28.5" width="9" height="9" data-item/><rect class="depth-hi" x="57.5" y="28.5" width="9" height="9" data-item/><rect class="depth-hi" x="66.5" y="28.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="28.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="28.5" width="9" height="9" data-item/><rect class="depth-hi" x="48.5" y="37.5" width="9" height="9" data-item/><rect class="depth-hi" x="57.5" y="37.5" width="9" height="9" data-item/><rect class="depth-hi" x="66.5" y="37.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="37.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="37.5" width="9" height="9" data-item/><rect class="depth-hi" x="48.5" y="46.5" width="9" height="9" data-item/><rect class="depth-hi" x="57.5" y="46.5" width="9" height="9" data-item/><rect class="depth-hi" x="66.5" y="46.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="46.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="46.5" width="9" height="9" data-item/><rect class="depth-cell" x="48.5" y="55.5" width="9" height="9" data-item/><rect class="depth-cell" x="57.5" y="55.5" width="9" height="9" data-item/><rect class="depth-cell" x="66.5" y="55.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="55.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="55.5" width="9" height="9" data-item/><rect class="depth-cell" x="48.5" y="64.5" width="9" height="9" data-item/><rect class="depth-cell" x="57.5" y="64.5" width="9" height="9" data-item/><rect class="depth-cell" x="66.5" y="64.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="64.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="64.5" width="9" height="9" data-item/></g>
<rect class="depth-win" x="48.5" y="28.5" width="27" height="27"/>
<rect class="depth-k" x="112.5" y="37.5" width="27" height="27"/>
<path class="depth-kg" d="M121.5 37.5 V64.5 M130.5 37.5 V64.5 M112.5 46.5 H139.5 M112.5 55.5 H139.5"/>
<path class="fig-line" d="M146 51 H173.5" marker-end="url(#depth-arrow)"/>
<g data-count="9"><rect class="depth-hi" x="176.5" y="37.5" width="9" height="9" data-item/><rect class="depth-cell" x="185.5" y="37.5" width="9" height="9" data-item/><rect class="depth-cell" x="194.5" y="37.5" width="9" height="9" data-item/><rect class="depth-cell" x="176.5" y="46.5" width="9" height="9" data-item/><rect class="depth-cell" x="185.5" y="46.5" width="9" height="9" data-item/><rect class="depth-cell" x="194.5" y="46.5" width="9" height="9" data-item/><rect class="depth-cell" x="176.5" y="55.5" width="9" height="9" data-item/><rect class="depth-cell" x="185.5" y="55.5" width="9" height="9" data-item/><rect class="depth-cell" x="194.5" y="55.5" width="9" height="9" data-item/></g>
<text class="fig-note" x="8" y="117">green</text>
<g data-count="25"><rect class="depth-hi" x="48.5" y="90.5" width="9" height="9" data-item/><rect class="depth-hi" x="57.5" y="90.5" width="9" height="9" data-item/><rect class="depth-hi" x="66.5" y="90.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="90.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="90.5" width="9" height="9" data-item/><rect class="depth-hi" x="48.5" y="99.5" width="9" height="9" data-item/><rect class="depth-hi" x="57.5" y="99.5" width="9" height="9" data-item/><rect class="depth-hi" x="66.5" y="99.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="99.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="99.5" width="9" height="9" data-item/><rect class="depth-hi" x="48.5" y="108.5" width="9" height="9" data-item/><rect class="depth-hi" x="57.5" y="108.5" width="9" height="9" data-item/><rect class="depth-hi" x="66.5" y="108.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="108.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="108.5" width="9" height="9" data-item/><rect class="depth-cell" x="48.5" y="117.5" width="9" height="9" data-item/><rect class="depth-cell" x="57.5" y="117.5" width="9" height="9" data-item/><rect class="depth-cell" x="66.5" y="117.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="117.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="117.5" width="9" height="9" data-item/><rect class="depth-cell" x="48.5" y="126.5" width="9" height="9" data-item/><rect class="depth-cell" x="57.5" y="126.5" width="9" height="9" data-item/><rect class="depth-cell" x="66.5" y="126.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="126.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="126.5" width="9" height="9" data-item/></g>
<rect class="depth-win" x="48.5" y="90.5" width="27" height="27"/>
<rect class="depth-k" x="112.5" y="99.5" width="27" height="27"/>
<path class="depth-kg" d="M121.5 99.5 V126.5 M130.5 99.5 V126.5 M112.5 108.5 H139.5 M112.5 117.5 H139.5"/>
<path class="fig-line" d="M146 113 H173.5" marker-end="url(#depth-arrow)"/>
<g data-count="9"><rect class="depth-hi" x="176.5" y="99.5" width="9" height="9" data-item/><rect class="depth-cell" x="185.5" y="99.5" width="9" height="9" data-item/><rect class="depth-cell" x="194.5" y="99.5" width="9" height="9" data-item/><rect class="depth-cell" x="176.5" y="108.5" width="9" height="9" data-item/><rect class="depth-cell" x="185.5" y="108.5" width="9" height="9" data-item/><rect class="depth-cell" x="194.5" y="108.5" width="9" height="9" data-item/><rect class="depth-cell" x="176.5" y="117.5" width="9" height="9" data-item/><rect class="depth-cell" x="185.5" y="117.5" width="9" height="9" data-item/><rect class="depth-cell" x="194.5" y="117.5" width="9" height="9" data-item/></g>
<text class="fig-note" x="8" y="179">blue</text>
<g data-count="25"><rect class="depth-hi" x="48.5" y="152.5" width="9" height="9" data-item/><rect class="depth-hi" x="57.5" y="152.5" width="9" height="9" data-item/><rect class="depth-hi" x="66.5" y="152.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="152.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="152.5" width="9" height="9" data-item/><rect class="depth-hi" x="48.5" y="161.5" width="9" height="9" data-item/><rect class="depth-hi" x="57.5" y="161.5" width="9" height="9" data-item/><rect class="depth-hi" x="66.5" y="161.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="161.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="161.5" width="9" height="9" data-item/><rect class="depth-hi" x="48.5" y="170.5" width="9" height="9" data-item/><rect class="depth-hi" x="57.5" y="170.5" width="9" height="9" data-item/><rect class="depth-hi" x="66.5" y="170.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="170.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="170.5" width="9" height="9" data-item/><rect class="depth-cell" x="48.5" y="179.5" width="9" height="9" data-item/><rect class="depth-cell" x="57.5" y="179.5" width="9" height="9" data-item/><rect class="depth-cell" x="66.5" y="179.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="179.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="179.5" width="9" height="9" data-item/><rect class="depth-cell" x="48.5" y="188.5" width="9" height="9" data-item/><rect class="depth-cell" x="57.5" y="188.5" width="9" height="9" data-item/><rect class="depth-cell" x="66.5" y="188.5" width="9" height="9" data-item/><rect class="depth-cell" x="75.5" y="188.5" width="9" height="9" data-item/><rect class="depth-cell" x="84.5" y="188.5" width="9" height="9" data-item/></g>
<rect class="depth-win" x="48.5" y="152.5" width="27" height="27"/>
<rect class="depth-k" x="112.5" y="161.5" width="27" height="27"/>
<path class="depth-kg" d="M121.5 161.5 V188.5 M130.5 161.5 V188.5 M112.5 170.5 H139.5 M112.5 179.5 H139.5"/>
<path class="fig-line" d="M146 175 H173.5" marker-end="url(#depth-arrow)"/>
<g data-count="9"><rect class="depth-hi" x="176.5" y="161.5" width="9" height="9" data-item/><rect class="depth-cell" x="185.5" y="161.5" width="9" height="9" data-item/><rect class="depth-cell" x="194.5" y="161.5" width="9" height="9" data-item/><rect class="depth-cell" x="176.5" y="170.5" width="9" height="9" data-item/><rect class="depth-cell" x="185.5" y="170.5" width="9" height="9" data-item/><rect class="depth-cell" x="194.5" y="170.5" width="9" height="9" data-item/><rect class="depth-cell" x="176.5" y="179.5" width="9" height="9" data-item/><rect class="depth-cell" x="185.5" y="179.5" width="9" height="9" data-item/><rect class="depth-cell" x="194.5" y="179.5" width="9" height="9" data-item/></g>
<rect class="depth-group" x="106.5" y="31.5" width="39" height="164" rx="4"/>
<circle class="depth-sum" id="depth-sumc" cx="246" cy="112.5" r="12"/>
<text class="fig-text" x="246" y="117" text-anchor="middle">+</text>
<path class="fig-line" d="M207 50.5 L239.6 102.3" marker-end="url(#depth-arrow)"/>
<path class="fig-line" d="M207 112.5 L234.0 112.5" marker-end="url(#depth-arrow)"/>
<path class="fig-line" d="M207 174.5 L239.6 122.7" marker-end="url(#depth-arrow)"/>
<text class="fig-text" x="264" y="116.5">+ b</text>
<path class="fig-line" d="M246 124.5 V207.5" marker-end="url(#depth-arrow)"/>
<g data-count="9"><rect class="depth-out" x="232.5" y="210.5" width="9" height="9" data-item/><rect class="depth-cell" x="241.5" y="210.5" width="9" height="9" data-item/><rect class="depth-cell" x="250.5" y="210.5" width="9" height="9" data-item/><rect class="depth-cell" x="232.5" y="219.5" width="9" height="9" data-item/><rect class="depth-cell" x="241.5" y="219.5" width="9" height="9" data-item/><rect class="depth-cell" x="250.5" y="219.5" width="9" height="9" data-item/><rect class="depth-cell" x="232.5" y="228.5" width="9" height="9" data-item/><rect class="depth-cell" x="241.5" y="228.5" width="9" height="9" data-item/><rect class="depth-cell" x="250.5" y="228.5" width="9" height="9" data-item/></g>
<text class="fig-text" x="246" y="254" text-anchor="middle">one feature map</text>
</svg>
```

```html figure=worked
<svg viewBox="0 0 300 384" role="img" aria-label="Step 1: channel 1 is 1 2 3 0, 4 5 6 1, 7 8 9 2, 0 1 2 3, with the top left 3 by 3 window outlined. Slice 1 is 1 0 minus 1 in every row. The window gives 1 plus 4 plus 7 minus 3 minus 6 minus 9, which is minus 6. Step 2: channel 2 is a checkerboard of 0 and 1. Slice 2 is a plus shape of 1s. The window gives 1 plus 1 plus 1 plus 1, which is 4. Step 3: the partial maps minus 6, 12, minus 6, 8 and 4, 0, 0, 4 are added, with bias 0, giving minus 2, 12, minus 6, 12. The top left value is minus 6 plus 4 plus 0, which is minus 2.">
<style>.worked-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .worked-hi { fill: var(--muted); fill-opacity: 0.14; stroke: var(--muted); stroke-opacity: 0.6; } .worked-win { fill: none; stroke: var(--accent); stroke-width: 1.5; } .worked-k { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-opacity: 0.8; } .worked-res { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
<defs><marker id="worked-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-text" x="8" y="16">1. channel 1</text>
<g data-count="16"><rect class="worked-hi" x="8.5" y="26.5" width="20" height="20" data-item/><rect class="worked-hi" x="28.5" y="26.5" width="20" height="20" data-item/><rect class="worked-hi" x="48.5" y="26.5" width="20" height="20" data-item/><rect class="worked-cell" x="68.5" y="26.5" width="20" height="20" data-item/><rect class="worked-hi" x="8.5" y="46.5" width="20" height="20" data-item/><rect class="worked-hi" x="28.5" y="46.5" width="20" height="20" data-item/><rect class="worked-hi" x="48.5" y="46.5" width="20" height="20" data-item/><rect class="worked-cell" x="68.5" y="46.5" width="20" height="20" data-item/><rect class="worked-hi" x="8.5" y="66.5" width="20" height="20" data-item/><rect class="worked-hi" x="28.5" y="66.5" width="20" height="20" data-item/><rect class="worked-hi" x="48.5" y="66.5" width="20" height="20" data-item/><rect class="worked-cell" x="68.5" y="66.5" width="20" height="20" data-item/><rect class="worked-cell" x="8.5" y="86.5" width="20" height="20" data-item/><rect class="worked-cell" x="28.5" y="86.5" width="20" height="20" data-item/><rect class="worked-cell" x="48.5" y="86.5" width="20" height="20" data-item/><rect class="worked-cell" x="68.5" y="86.5" width="20" height="20" data-item/></g>
<text class="fig-text" x="18.5" y="40.5" text-anchor="middle">1</text>
<text class="fig-text" x="38.5" y="40.5" text-anchor="middle">2</text>
<text class="fig-text" x="58.5" y="40.5" text-anchor="middle">3</text>
<text class="fig-note" x="78.5" y="40.5" text-anchor="middle">0</text>
<text class="fig-text" x="18.5" y="60.5" text-anchor="middle">4</text>
<text class="fig-text" x="38.5" y="60.5" text-anchor="middle">5</text>
<text class="fig-text" x="58.5" y="60.5" text-anchor="middle">6</text>
<text class="fig-note" x="78.5" y="60.5" text-anchor="middle">1</text>
<text class="fig-text" x="18.5" y="80.5" text-anchor="middle">7</text>
<text class="fig-text" x="38.5" y="80.5" text-anchor="middle">8</text>
<text class="fig-text" x="58.5" y="80.5" text-anchor="middle">9</text>
<text class="fig-note" x="78.5" y="80.5" text-anchor="middle">2</text>
<text class="fig-note" x="18.5" y="100.5" text-anchor="middle">0</text>
<text class="fig-note" x="38.5" y="100.5" text-anchor="middle">1</text>
<text class="fig-note" x="58.5" y="100.5" text-anchor="middle">2</text>
<text class="fig-note" x="78.5" y="100.5" text-anchor="middle">3</text>
<rect class="worked-win" x="8.5" y="26.5" width="60" height="60"/>
<g data-count="9"><rect class="worked-k" x="112.5" y="36.5" width="20" height="20" data-item/><rect class="worked-k" x="132.5" y="36.5" width="20" height="20" data-item/><rect class="worked-k" x="152.5" y="36.5" width="20" height="20" data-item/><rect class="worked-k" x="112.5" y="56.5" width="20" height="20" data-item/><rect class="worked-k" x="132.5" y="56.5" width="20" height="20" data-item/><rect class="worked-k" x="152.5" y="56.5" width="20" height="20" data-item/><rect class="worked-k" x="112.5" y="76.5" width="20" height="20" data-item/><rect class="worked-k" x="132.5" y="76.5" width="20" height="20" data-item/><rect class="worked-k" x="152.5" y="76.5" width="20" height="20" data-item/></g>
<text class="fig-text" x="122.5" y="50.5" text-anchor="middle">1</text>
<text class="fig-text" x="142.5" y="50.5" text-anchor="middle">0</text>
<text class="fig-text" x="162.5" y="50.5" text-anchor="middle">−1</text>
<text class="fig-text" x="122.5" y="70.5" text-anchor="middle">1</text>
<text class="fig-text" x="142.5" y="70.5" text-anchor="middle">0</text>
<text class="fig-text" x="162.5" y="70.5" text-anchor="middle">−1</text>
<text class="fig-text" x="122.5" y="90.5" text-anchor="middle">1</text>
<text class="fig-text" x="142.5" y="90.5" text-anchor="middle">0</text>
<text class="fig-text" x="162.5" y="90.5" text-anchor="middle">−1</text>
<path class="fig-line" d="M180 66 H207.5" marker-end="url(#worked-arrow)" data-to="worked-r1"/>
<rect class="worked-res" id="worked-r1" x="210.5" y="50.5" width="36" height="32"/>
<text class="fig-text" x="228.5" y="71" text-anchor="middle">−6</text>
<text class="fig-note" x="8" y="124">(1 + 4 + 7) − (3 + 6 + 9) = −6</text>
<text class="fig-text" x="8" y="150">2. channel 2</text>
<g data-count="16"><rect class="worked-hi" x="8.5" y="160.5" width="20" height="20" data-item/><rect class="worked-hi" x="28.5" y="160.5" width="20" height="20" data-item/><rect class="worked-hi" x="48.5" y="160.5" width="20" height="20" data-item/><rect class="worked-cell" x="68.5" y="160.5" width="20" height="20" data-item/><rect class="worked-hi" x="8.5" y="180.5" width="20" height="20" data-item/><rect class="worked-hi" x="28.5" y="180.5" width="20" height="20" data-item/><rect class="worked-hi" x="48.5" y="180.5" width="20" height="20" data-item/><rect class="worked-cell" x="68.5" y="180.5" width="20" height="20" data-item/><rect class="worked-hi" x="8.5" y="200.5" width="20" height="20" data-item/><rect class="worked-hi" x="28.5" y="200.5" width="20" height="20" data-item/><rect class="worked-hi" x="48.5" y="200.5" width="20" height="20" data-item/><rect class="worked-cell" x="68.5" y="200.5" width="20" height="20" data-item/><rect class="worked-cell" x="8.5" y="220.5" width="20" height="20" data-item/><rect class="worked-cell" x="28.5" y="220.5" width="20" height="20" data-item/><rect class="worked-cell" x="48.5" y="220.5" width="20" height="20" data-item/><rect class="worked-cell" x="68.5" y="220.5" width="20" height="20" data-item/></g>
<text class="fig-text" x="18.5" y="174.5" text-anchor="middle">0</text>
<text class="fig-text" x="38.5" y="174.5" text-anchor="middle">1</text>
<text class="fig-text" x="58.5" y="174.5" text-anchor="middle">0</text>
<text class="fig-note" x="78.5" y="174.5" text-anchor="middle">1</text>
<text class="fig-text" x="18.5" y="194.5" text-anchor="middle">1</text>
<text class="fig-text" x="38.5" y="194.5" text-anchor="middle">0</text>
<text class="fig-text" x="58.5" y="194.5" text-anchor="middle">1</text>
<text class="fig-note" x="78.5" y="194.5" text-anchor="middle">0</text>
<text class="fig-text" x="18.5" y="214.5" text-anchor="middle">0</text>
<text class="fig-text" x="38.5" y="214.5" text-anchor="middle">1</text>
<text class="fig-text" x="58.5" y="214.5" text-anchor="middle">0</text>
<text class="fig-note" x="78.5" y="214.5" text-anchor="middle">1</text>
<text class="fig-note" x="18.5" y="234.5" text-anchor="middle">1</text>
<text class="fig-note" x="38.5" y="234.5" text-anchor="middle">0</text>
<text class="fig-note" x="58.5" y="234.5" text-anchor="middle">1</text>
<text class="fig-note" x="78.5" y="234.5" text-anchor="middle">0</text>
<rect class="worked-win" x="8.5" y="160.5" width="60" height="60"/>
<g data-count="9"><rect class="worked-k" x="112.5" y="170.5" width="20" height="20" data-item/><rect class="worked-k" x="132.5" y="170.5" width="20" height="20" data-item/><rect class="worked-k" x="152.5" y="170.5" width="20" height="20" data-item/><rect class="worked-k" x="112.5" y="190.5" width="20" height="20" data-item/><rect class="worked-k" x="132.5" y="190.5" width="20" height="20" data-item/><rect class="worked-k" x="152.5" y="190.5" width="20" height="20" data-item/><rect class="worked-k" x="112.5" y="210.5" width="20" height="20" data-item/><rect class="worked-k" x="132.5" y="210.5" width="20" height="20" data-item/><rect class="worked-k" x="152.5" y="210.5" width="20" height="20" data-item/></g>
<text class="fig-text" x="122.5" y="184.5" text-anchor="middle">0</text>
<text class="fig-text" x="142.5" y="184.5" text-anchor="middle">1</text>
<text class="fig-text" x="162.5" y="184.5" text-anchor="middle">0</text>
<text class="fig-text" x="122.5" y="204.5" text-anchor="middle">1</text>
<text class="fig-text" x="142.5" y="204.5" text-anchor="middle">0</text>
<text class="fig-text" x="162.5" y="204.5" text-anchor="middle">1</text>
<text class="fig-text" x="122.5" y="224.5" text-anchor="middle">0</text>
<text class="fig-text" x="142.5" y="224.5" text-anchor="middle">1</text>
<text class="fig-text" x="162.5" y="224.5" text-anchor="middle">0</text>
<path class="fig-line" d="M180 200 H207.5" marker-end="url(#worked-arrow)" data-to="worked-r2"/>
<rect class="worked-res" id="worked-r2" x="210.5" y="184.5" width="36" height="32"/>
<text class="fig-text" x="228.5" y="205" text-anchor="middle">4</text>
<text class="fig-note" x="8" y="258">1 + 1 + 1 + 1 = 4</text>
<text class="fig-text" x="8" y="284">3. add, b = 0</text>
<g data-count="4"><rect class="worked-res" x="16.5" y="294.5" width="22" height="22" data-item/><rect class="worked-cell" x="38.5" y="294.5" width="22" height="22" data-item/><rect class="worked-cell" x="16.5" y="316.5" width="22" height="22" data-item/><rect class="worked-cell" x="38.5" y="316.5" width="22" height="22" data-item/></g>
<text class="fig-text" x="27.5" y="309.5" text-anchor="middle">−6</text>
<text class="fig-note" x="49.5" y="309.5" text-anchor="middle">12</text>
<text class="fig-note" x="27.5" y="331.5" text-anchor="middle">−6</text>
<text class="fig-note" x="49.5" y="331.5" text-anchor="middle">8</text>
<text class="fig-note" x="38" y="356" text-anchor="middle">channel 1</text>
<g data-count="4"><rect class="worked-res" x="88.5" y="294.5" width="22" height="22" data-item/><rect class="worked-cell" x="110.5" y="294.5" width="22" height="22" data-item/><rect class="worked-cell" x="88.5" y="316.5" width="22" height="22" data-item/><rect class="worked-cell" x="110.5" y="316.5" width="22" height="22" data-item/></g>
<text class="fig-text" x="99.5" y="309.5" text-anchor="middle">4</text>
<text class="fig-note" x="121.5" y="309.5" text-anchor="middle">0</text>
<text class="fig-note" x="99.5" y="331.5" text-anchor="middle">0</text>
<text class="fig-note" x="121.5" y="331.5" text-anchor="middle">4</text>
<text class="fig-note" x="110" y="356" text-anchor="middle">channel 2</text>
<g data-count="4"><rect class="worked-res" x="194.5" y="294.5" width="22" height="22" data-item/><rect class="worked-cell" x="216.5" y="294.5" width="22" height="22" data-item/><rect class="worked-cell" x="194.5" y="316.5" width="22" height="22" data-item/><rect class="worked-cell" x="216.5" y="316.5" width="22" height="22" data-item/></g>
<text class="fig-text" x="205.5" y="309.5" text-anchor="middle">−2</text>
<text class="fig-note" x="227.5" y="309.5" text-anchor="middle">12</text>
<text class="fig-note" x="205.5" y="331.5" text-anchor="middle">−6</text>
<text class="fig-note" x="227.5" y="331.5" text-anchor="middle">12</text>
<text class="fig-note" x="216" y="356" text-anchor="middle">output</text>
<text class="fig-text" x="74" y="320" text-anchor="middle">+</text>
<text class="fig-text" x="152" y="320" text-anchor="middle">+ 0</text>
<text class="fig-text" x="178" y="320" text-anchor="middle">=</text>
<text class="fig-note" x="8" y="378">at (0, 0): −6 + 4 + 0 = −2</text>
</svg>
```

```html figure=bias
<svg viewBox="0 0 300 352" role="img" aria-label="The same two channels with a 2 by 2 filter. Step 1: the window 1 2, 4 5 of channel 1 times slice 1 0, 0 minus 1 gives 1 minus 5, which is minus 4. Step 2: the window 0 1, 1 0 of channel 2 times a slice of four 1s gives 2. Step 3: minus 4 plus 2 plus the bias 2 is 0, the top left value of a 3 by 3 output whose rows are 0 0 6, 0 0 8, 10 10 10.">
<style>.bias-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .bias-hi { fill: var(--muted); fill-opacity: 0.14; stroke: var(--muted); stroke-opacity: 0.6; } .bias-win { fill: none; stroke: var(--accent); stroke-width: 1.5; } .bias-k { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-opacity: 0.8; } .bias-res { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
<defs><marker id="bias-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-text" x="8" y="16">1. channel 1</text>
<g data-count="16"><rect class="bias-hi" x="8.5" y="26.5" width="18" height="18" data-item/><rect class="bias-hi" x="26.5" y="26.5" width="18" height="18" data-item/><rect class="bias-cell" x="44.5" y="26.5" width="18" height="18" data-item/><rect class="bias-cell" x="62.5" y="26.5" width="18" height="18" data-item/><rect class="bias-hi" x="8.5" y="44.5" width="18" height="18" data-item/><rect class="bias-hi" x="26.5" y="44.5" width="18" height="18" data-item/><rect class="bias-cell" x="44.5" y="44.5" width="18" height="18" data-item/><rect class="bias-cell" x="62.5" y="44.5" width="18" height="18" data-item/><rect class="bias-cell" x="8.5" y="62.5" width="18" height="18" data-item/><rect class="bias-cell" x="26.5" y="62.5" width="18" height="18" data-item/><rect class="bias-cell" x="44.5" y="62.5" width="18" height="18" data-item/><rect class="bias-cell" x="62.5" y="62.5" width="18" height="18" data-item/><rect class="bias-cell" x="8.5" y="80.5" width="18" height="18" data-item/><rect class="bias-cell" x="26.5" y="80.5" width="18" height="18" data-item/><rect class="bias-cell" x="44.5" y="80.5" width="18" height="18" data-item/><rect class="bias-cell" x="62.5" y="80.5" width="18" height="18" data-item/></g>
<text class="fig-text" x="17.5" y="39.5" text-anchor="middle">1</text>
<text class="fig-text" x="35.5" y="39.5" text-anchor="middle">2</text>
<text class="fig-note" x="53.5" y="39.5" text-anchor="middle">3</text>
<text class="fig-note" x="71.5" y="39.5" text-anchor="middle">0</text>
<text class="fig-text" x="17.5" y="57.5" text-anchor="middle">4</text>
<text class="fig-text" x="35.5" y="57.5" text-anchor="middle">5</text>
<text class="fig-note" x="53.5" y="57.5" text-anchor="middle">6</text>
<text class="fig-note" x="71.5" y="57.5" text-anchor="middle">1</text>
<text class="fig-note" x="17.5" y="75.5" text-anchor="middle">7</text>
<text class="fig-note" x="35.5" y="75.5" text-anchor="middle">8</text>
<text class="fig-note" x="53.5" y="75.5" text-anchor="middle">9</text>
<text class="fig-note" x="71.5" y="75.5" text-anchor="middle">2</text>
<text class="fig-note" x="17.5" y="93.5" text-anchor="middle">0</text>
<text class="fig-note" x="35.5" y="93.5" text-anchor="middle">1</text>
<text class="fig-note" x="53.5" y="93.5" text-anchor="middle">2</text>
<text class="fig-note" x="71.5" y="93.5" text-anchor="middle">3</text>
<rect class="bias-win" x="8.5" y="26.5" width="36" height="36"/>
<g data-count="4"><rect class="bias-k" x="112.5" y="42.5" width="20" height="20" data-item/><rect class="bias-k" x="132.5" y="42.5" width="20" height="20" data-item/><rect class="bias-k" x="112.5" y="62.5" width="20" height="20" data-item/><rect class="bias-k" x="132.5" y="62.5" width="20" height="20" data-item/></g>
<text class="fig-text" x="122.5" y="56.5" text-anchor="middle">1</text>
<text class="fig-text" x="142.5" y="56.5" text-anchor="middle">0</text>
<text class="fig-text" x="122.5" y="76.5" text-anchor="middle">0</text>
<text class="fig-text" x="142.5" y="76.5" text-anchor="middle">−1</text>
<path class="fig-line" d="M162 62 H189.5" marker-end="url(#bias-arrow)" data-to="bias-r1"/>
<rect class="bias-res" id="bias-r1" x="192.5" y="46.5" width="36" height="32"/>
<text class="fig-text" x="210.5" y="67" text-anchor="middle">−4</text>
<text class="fig-note" x="8" y="116">1×1 + 5×(−1) = −4</text>
<text class="fig-text" x="8" y="138">2. channel 2</text>
<g data-count="16"><rect class="bias-hi" x="8.5" y="148.5" width="18" height="18" data-item/><rect class="bias-hi" x="26.5" y="148.5" width="18" height="18" data-item/><rect class="bias-cell" x="44.5" y="148.5" width="18" height="18" data-item/><rect class="bias-cell" x="62.5" y="148.5" width="18" height="18" data-item/><rect class="bias-hi" x="8.5" y="166.5" width="18" height="18" data-item/><rect class="bias-hi" x="26.5" y="166.5" width="18" height="18" data-item/><rect class="bias-cell" x="44.5" y="166.5" width="18" height="18" data-item/><rect class="bias-cell" x="62.5" y="166.5" width="18" height="18" data-item/><rect class="bias-cell" x="8.5" y="184.5" width="18" height="18" data-item/><rect class="bias-cell" x="26.5" y="184.5" width="18" height="18" data-item/><rect class="bias-cell" x="44.5" y="184.5" width="18" height="18" data-item/><rect class="bias-cell" x="62.5" y="184.5" width="18" height="18" data-item/><rect class="bias-cell" x="8.5" y="202.5" width="18" height="18" data-item/><rect class="bias-cell" x="26.5" y="202.5" width="18" height="18" data-item/><rect class="bias-cell" x="44.5" y="202.5" width="18" height="18" data-item/><rect class="bias-cell" x="62.5" y="202.5" width="18" height="18" data-item/></g>
<text class="fig-text" x="17.5" y="161.5" text-anchor="middle">0</text>
<text class="fig-text" x="35.5" y="161.5" text-anchor="middle">1</text>
<text class="fig-note" x="53.5" y="161.5" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="161.5" text-anchor="middle">1</text>
<text class="fig-text" x="17.5" y="179.5" text-anchor="middle">1</text>
<text class="fig-text" x="35.5" y="179.5" text-anchor="middle">0</text>
<text class="fig-note" x="53.5" y="179.5" text-anchor="middle">1</text>
<text class="fig-note" x="71.5" y="179.5" text-anchor="middle">0</text>
<text class="fig-note" x="17.5" y="197.5" text-anchor="middle">0</text>
<text class="fig-note" x="35.5" y="197.5" text-anchor="middle">1</text>
<text class="fig-note" x="53.5" y="197.5" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="197.5" text-anchor="middle">1</text>
<text class="fig-note" x="17.5" y="215.5" text-anchor="middle">1</text>
<text class="fig-note" x="35.5" y="215.5" text-anchor="middle">0</text>
<text class="fig-note" x="53.5" y="215.5" text-anchor="middle">1</text>
<text class="fig-note" x="71.5" y="215.5" text-anchor="middle">0</text>
<rect class="bias-win" x="8.5" y="148.5" width="36" height="36"/>
<g data-count="4"><rect class="bias-k" x="112.5" y="164.5" width="20" height="20" data-item/><rect class="bias-k" x="132.5" y="164.5" width="20" height="20" data-item/><rect class="bias-k" x="112.5" y="184.5" width="20" height="20" data-item/><rect class="bias-k" x="132.5" y="184.5" width="20" height="20" data-item/></g>
<text class="fig-text" x="122.5" y="178.5" text-anchor="middle">1</text>
<text class="fig-text" x="142.5" y="178.5" text-anchor="middle">1</text>
<text class="fig-text" x="122.5" y="198.5" text-anchor="middle">1</text>
<text class="fig-text" x="142.5" y="198.5" text-anchor="middle">1</text>
<path class="fig-line" d="M162 184 H189.5" marker-end="url(#bias-arrow)" data-to="bias-r2"/>
<rect class="bias-res" id="bias-r2" x="192.5" y="168.5" width="36" height="32"/>
<text class="fig-text" x="210.5" y="189" text-anchor="middle">2</text>
<text class="fig-note" x="8" y="238">0 + 1 + 1 + 0 = 2</text>
<text class="fig-text" x="8" y="260">3. add, b = 2</text>
<g data-count="9"><rect class="bias-res" x="8.5" y="270.5" width="22" height="22" data-item/><rect class="bias-cell" x="30.5" y="270.5" width="22" height="22" data-item/><rect class="bias-cell" x="52.5" y="270.5" width="22" height="22" data-item/><rect class="bias-cell" x="8.5" y="292.5" width="22" height="22" data-item/><rect class="bias-cell" x="30.5" y="292.5" width="22" height="22" data-item/><rect class="bias-cell" x="52.5" y="292.5" width="22" height="22" data-item/><rect class="bias-cell" x="8.5" y="314.5" width="22" height="22" data-item/><rect class="bias-cell" x="30.5" y="314.5" width="22" height="22" data-item/><rect class="bias-cell" x="52.5" y="314.5" width="22" height="22" data-item/></g>
<text class="fig-text" x="19.5" y="285.5" text-anchor="middle">0</text>
<text class="fig-note" x="41.5" y="285.5" text-anchor="middle">0</text>
<text class="fig-note" x="63.5" y="285.5" text-anchor="middle">6</text>
<text class="fig-note" x="19.5" y="307.5" text-anchor="middle">0</text>
<text class="fig-note" x="41.5" y="307.5" text-anchor="middle">0</text>
<text class="fig-note" x="63.5" y="307.5" text-anchor="middle">8</text>
<text class="fig-note" x="19.5" y="329.5" text-anchor="middle">10</text>
<text class="fig-note" x="41.5" y="329.5" text-anchor="middle">10</text>
<text class="fig-note" x="63.5" y="329.5" text-anchor="middle">10</text>
<text class="fig-note" x="92" y="288">output, 3 by 3</text>
<text class="fig-note" x="92" y="310">at (0, 0):</text>
<text class="fig-text" x="92" y="328">−4 + 2 + 2 = 0</text>
</svg>
```

```html figure=many
<svg viewBox="0 0 300 300" role="img" aria-label="An input of 32 by 32 by 3, drawn as three stacked sheets, feeds 64 filters, each 3 by 3 by 3. Filter 1, filter 2 and filter 64 are drawn, with dots for the rest. Filter 1 gives map 1, filter 2 gives map 2, filter 64 gives map 64. Together the maps are the output, 30 by 30 by 64 with no padding. Filter depth 3 equals the 3 input channels; 64 output channels equal the 64 filters.">
<style>.many-sheet { fill: var(--surface); stroke: var(--muted); stroke-width: 1.2; } .many-k { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1.5; } .many-map { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .many-group { fill: none; stroke: var(--muted); stroke-dasharray: 4 3; }</style>
<defs><marker id="many-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-note" x="112" y="16">64 filters</text>
<rect class="many-sheet" x="22.5" y="102.5" width="48" height="48"/>
<rect class="many-sheet" x="17.5" y="107.5" width="48" height="48"/>
<rect class="many-sheet" x="12.5" y="112.5" width="48" height="48"/>
<text class="fig-text" x="8" y="186">input</text>
<text class="fig-note" x="8" y="202">32×32×3</text>
<rect class="many-k" x="126.5" y="44.5" width="18" height="18"/>
<rect class="many-k" x="123.5" y="47.5" width="18" height="18"/>
<rect class="many-k" x="120.5" y="50.5" width="18" height="18"/>
<text class="fig-note" x="120" y="38">filter 1</text>
<text class="fig-note" x="120" y="82">3×3×3</text>
<path class="fig-line" d="M72 136 L117.5 59" marker-end="url(#many-arrow)"/>
<path class="fig-line" d="M148 59 H193.5" marker-end="url(#many-arrow)" data-to="many-m0"/>
<rect class="many-map" id="many-m0" x="196.5" y="39.5" width="40" height="40"/>
<text class="fig-note" x="244" y="63">map 1</text>
<rect class="many-k" x="126.5" y="100.5" width="18" height="18"/>
<rect class="many-k" x="123.5" y="103.5" width="18" height="18"/>
<rect class="many-k" x="120.5" y="106.5" width="18" height="18"/>
<text class="fig-note" x="120" y="94">filter 2</text>
<path class="fig-line" d="M72 136 L117.5 115" marker-end="url(#many-arrow)"/>
<path class="fig-line" d="M148 115 H193.5" marker-end="url(#many-arrow)" data-to="many-m1"/>
<rect class="many-map" id="many-m1" x="196.5" y="95.5" width="40" height="40"/>
<text class="fig-note" x="244" y="119">map 2</text>
<rect class="many-k" x="126.5" y="192.5" width="18" height="18"/>
<rect class="many-k" x="123.5" y="195.5" width="18" height="18"/>
<rect class="many-k" x="120.5" y="198.5" width="18" height="18"/>
<text class="fig-note" x="120" y="186">filter 64</text>
<path class="fig-line" d="M72 136 L117.5 207" marker-end="url(#many-arrow)"/>
<path class="fig-line" d="M148 207 H193.5" marker-end="url(#many-arrow)" data-to="many-m2"/>
<rect class="many-map" id="many-m2" x="196.5" y="187.5" width="40" height="40"/>
<text class="fig-note" x="244" y="211">map 64</text>
<text class="fig-note" x="132" y="160" text-anchor="middle">...</text>
<text class="fig-note" x="216.5" y="160" text-anchor="middle">...</text>
<rect class="many-group" x="188.5" y="30.5" width="104" height="206" rx="4"/>
<text class="fig-text" x="188" y="254">output 30×30×64</text>
<text class="fig-text" x="8" y="276">depth 3 = 3 input channels</text>
<text class="fig-text" x="8" y="294">64 channels out = 64 filters</text>
</svg>
```

```html figure=evolution
<svg viewBox="0 0 300 152" role="img" aria-label="Five stages of a CNN. Side length: 224, 112, 56, 28, 14. Channels: 3, 64, 128, 256, 512. Height times width times channels: 150,528, then 802,816, 401,408, 200,704 and 100,352, halving at each step after conv1.">
<style>.evolution-bar { fill: var(--muted); fill-opacity: 0.5; } .evolution-cbar { fill: var(--accent); fill-opacity: 0.6; }</style>
<text class="fig-note" x="48" y="18">side</text>
<text class="fig-note" x="140" y="18">channels</text>
<text class="fig-text" x="292" y="18" text-anchor="end">H×W×C</text>
<text class="fig-note" x="8" y="41">input</text>
<rect class="evolution-bar" x="48" y="30" width="60.00" height="14"/>
<text class="fig-note" x="112" y="41">224</text>
<rect class="evolution-cbar" x="140" y="30" width="0.35" height="14"/>
<text class="fig-note" x="144.352" y="41">3</text>
<text class="fig-text" x="292" y="41" text-anchor="end">150,528</text>
<text class="fig-note" x="8" y="67">conv1</text>
<rect class="evolution-bar" x="48" y="56" width="30.00" height="14"/>
<text class="fig-note" x="82" y="67">112</text>
<rect class="evolution-cbar" x="140" y="56" width="7.50" height="14" data-value="64" data-dim="w"/>
<text class="fig-note" x="151.5" y="67">64</text>
<text class="fig-text" x="292" y="67" text-anchor="end">802,816</text>
<text class="fig-note" x="8" y="93">conv2</text>
<rect class="evolution-bar" x="48" y="82" width="15.00" height="14"/>
<text class="fig-note" x="67" y="93">56</text>
<rect class="evolution-cbar" x="140" y="82" width="15.00" height="14" data-value="128" data-dim="w"/>
<text class="fig-note" x="159" y="93">128</text>
<text class="fig-text" x="292" y="93" text-anchor="end">401,408</text>
<text class="fig-note" x="8" y="119">conv3</text>
<rect class="evolution-bar" x="48" y="108" width="7.50" height="14"/>
<text class="fig-note" x="59.5" y="119">28</text>
<rect class="evolution-cbar" x="140" y="108" width="30.00" height="14" data-value="256" data-dim="w"/>
<text class="fig-note" x="174" y="119">256</text>
<text class="fig-text" x="292" y="119" text-anchor="end">200,704</text>
<text class="fig-note" x="8" y="145">conv4</text>
<rect class="evolution-bar" x="48" y="134" width="3.75" height="14"/>
<text class="fig-note" x="55.75" y="145">14</text>
<rect class="evolution-cbar" x="140" y="134" width="60.00" height="14" data-value="512" data-dim="w"/>
<text class="fig-note" x="204" y="145">512</text>
<text class="fig-text" x="292" y="145" text-anchor="end">100,352</text>
</svg>
```

```html figure=memory
<svg viewBox="0 0 300 140" role="img" aria-label="Memory for one convolution layer on a batch of 32 images: input batch 18.4 MB, output maps 98.0 MB, parameters 0.036 MB, total 116.4 MB. The output maps take most of it and the parameters almost none.">
<style>.memory-bar { fill: var(--muted); fill-opacity: 0.5; } .memory-focus { fill: var(--accent); fill-opacity: 0.6; }</style>
<text class="fig-note" x="8" y="32">input batch</text>
<rect class="memory-bar" x="92" y="20" width="28.12" height="16" data-value="18.375" data-dim="w"/>
<text class="fig-note" x="124.125" y="32">18.4 MB</text>
<text class="fig-text" x="8" y="60">output maps</text>
<rect class="memory-focus" x="92" y="48" width="150.00" height="16" data-value="98.0" data-dim="w"/>
<text class="fig-text" x="246" y="60">98.0 MB</text>
<text class="fig-note" x="8" y="88">parameters</text>
<rect class="memory-bar" x="92" y="76" width="0.50" height="16"/>
<text class="fig-note" x="96.5" y="88">0.036 MB</text>
<path class="fig-line" d="M92 14 V106"/>
<text class="fig-text" x="8" y="124">total 116.4 MB</text>
</svg>
```
