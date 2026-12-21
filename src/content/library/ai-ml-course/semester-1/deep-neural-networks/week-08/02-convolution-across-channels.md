---
title: "[Draft] Convolution across colour channels, and stacks of feature maps"
date: 2026-12-20
description: "A filter on a colour image reaches through all three channels: each channel is multiplied by its own slice of the filter, the results are added, and one feature map comes out. Many filters give a stack of maps, and through a network the maps get smaller while the stack gets deeper, which decides how much memory a layer needs."
---

A colour image is three grids of the same size, one each for red, green and blue ([Images as numbers, and why a fully connected network fails on them](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/)). A 3 by 3 filter on such an image is 3 by 3 by 3, gives one feature map, and a layer of 64 of them has 1,792 parameters ([Convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/#colour-images-and-many-kernels)). What happens inside that filter, number by number, is the arithmetic every convolution layer after the first one does too, because inside a CNN almost every input has many channels. Working it by hand shows where each channel goes, where the single bias comes in, and how the stack of maps grows from layer to layer.

## A filter has the depth of its input

```figure
depth
One filter on a colour image. Each of its three slices sits on its own channel and gives a partial map. The partial maps are added, one bias is added, and the result is one feature map.
```

The three channels of a colour image lie one behind another as a block of height $H$ by width $W$ by 3, and a filter on it is a block too: one slice for each channel, lined up with them. The same holds for any input with several channels. A photo has three channels, a grayscale image one, and layers deep in a CNN read 64 to 512. The number of slices is the **filter depth**, and it always equals the number of channels of the input: a filter on a red, green and blue image has three slices, and a filter on a stack of 64 maps has 64. Each slice is an ordinary kernel, such as a 3 by 3 grid of weights. It slides over its own channel exactly as the one-channel kernel of [Convolution, ReLU and pooling, one step at a time](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/) slides over a grayscale image, and gives a partial map.

At each position the partial results are added, and one bias is added to the total. The three partial maps never leave the filter: what comes out is their sum, one map. This is **multi-channel convolution**: each input channel is convolved with its own slice of the filter, the results are summed, and one bias is added, so one filter gives one output map whatever the number of input channels.

It is tempting to read the three slices as three filters, one per colour, each giving a map of its own colour. They are three parts of one filter. Each slice does read only its own channel, so the multiply-and-add happens separately for red, green and blue, but the three results are added at once, and the map that comes out mixes all three. A filter can therefore learn a pattern that needs colour, such as a patch that is red but not blue, which no single channel shows.

## The formula

Adding the channels to the one-channel formula of [Convolution, ReLU and pooling, one step at a time](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/) gives one more sum:

$$
Y(i, j) = \sum_{c=1}^{C_{in}} \sum_{m} \sum_{n} I(i+m,\, j+n,\, c)\; K(m, n, c) \;+\; b
$$

Here $Y(i, j)$ is the output value at row $i$ and column $j$ of the map. $I(i+m, j+n, c)$ is the input value at row $i + m$, column $j + n$ of channel $c$, and $K(m, n, c)$ is the weight at row $m$, column $n$ of the filter's slice for channel $c$. The indices $m$ and $n$ run over the rows and columns of a slice, $c$ runs over the $C_{in}$ input channels, and $b$ is the filter's one bias. The same thing in two steps, one sum at a time:

$$
\begin{aligned}
O_c(i, j) &= \sum_{m} \sum_{n} I(i+m,\, j+n,\, c)\; K(m, n, c) \\
Y(i, j) &= \sum_{c=1}^{C_{in}} O_c(i, j) + b
\end{aligned}
$$

$O_c$ is the partial map of channel $c$, in the column of partial maps in the figure above.

The parameters of one filter follow from its shape. A slice of $k$ by $k$ has $k \times k$ weights, there are $C_{in}$ slices, and there is one bias:

$$
\text{parameters per filter} = k \times k \times C_{in} + 1
$$

So the count is made by adding the weights of every slice and then one bias, not one bias per channel. A 3 by 3 filter on two channels has $3 \times 3 \times 2 + 1 = 19$ parameters, and one on 64 channels has $3 \times 3 \times 64 + 1 = 577$.

## Two channels by hand

The input has two channels of 4 by 4, and the filter has two slices of 3 by 3, moved one pixel at a time (stride 1) with no padding. A slice 3 wide fits $4 - 3 + 1 = 2$ times across a row of 4, and the same down, so the output is one map of 2 by 2. The bias is 0. Before looking at the figure, work out what the first slice gives on the top left 3 by 3 window of channel 1.

```figure
worked
The filter at position (0, 0). Channel 1 and slice 1 give −6, channel 2 and slice 2 give 4, and with the bias of 0 the output is −2. Done at all four positions, the two partial maps add to the output map.
```

Slice 1 has 1, 0 and $-1$ in every row, so it adds the left column of its window and subtracts the right column. On the top left window of channel 1 the left column is 1, 4, 7 and the right column 3, 6, 9:

$$
(1 + 4 + 7) - (3 + 6 + 9) = 12 - 18 = -6
$$

Slice 2 is a plus shape: 1 above, below, left and right of the centre, and 0 elsewhere. It adds the four neighbours of the window's centre. Channel 2 is a checkerboard of 0s and 1s, and the four neighbours of the centre of the top left window are all 1, so it gives $1 + 1 + 1 + 1 = 4$. The output at $(0, 0)$ is

$$
Y(0, 0) = -6 + 4 + 0 = -2
$$

The other three positions work the same way, with the window moved one column right, one row down, or both. Channel 1 gives the partial map with rows $-6, 12$ and $-6, 8$. Channel 2 gives rows $4, 0$ and $0, 4$: on two of the windows the centre is a 1 and its four neighbours are 0s. The two maps add to the output, with rows $-2, 12$ and $-6, 12$.

The demo runs the same steps. Press step to move the window and watch the three small maps fill: what channel 1 gives, what channel 2 gives, and their sum plus the bias. In the output map a negative value is tinted orange, a positive one blue, and a 0 is left plain. The second example is another input, with a 1 in the centre of slice 2 and a bias of 1, and the third is the 2 by 2 filter worked next. Before pressing step on the third, predict the size of its output.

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

## A 2 by 2 filter across two channels, with a bias

The same two channels now meet a filter whose slices are 2 by 2. Slice 1 has rows $1, 0$ and $0, -1$; slice 2 is all 1s; the bias is $b = 2$. Find the output at position $(0, 0)$, at stride 1 with no padding.

```figure
bias
The 2 by 2 filter at position (0, 0). Channel 1 gives −4 and channel 2 gives 2. With the bias of 2 the output is 0, the top left value of a 3 by 3 map.
```

Slice 1 takes the top left value of its window and subtracts the bottom right one. On the window with rows 1, 2 and 4, 5 that is

$$
\begin{aligned}
&1 \times 1 + 2 \times 0 + 4 \times 0 + 5 \times (-1) \\
&= 1 - 5 = -4
\end{aligned}
$$

Slice 2 adds the four values of its window. On the window with rows 0, 1 and 1, 0 of channel 2 that is $0 + 1 + 1 + 0 = 2$. The output adds the two and the bias:

$$
Y(0, 0) = -4 + 2 + 2 = 0
$$

A slice 2 wide fits $4 - 2 + 1 = 3$ times along each side, so the whole output is 3 by 3, with rows $0, 0, 6$, then $0, 0, 8$, then $10, 10, 10$. Every 2 by 2 window of the checkerboard holds two 1s and two 0s, so channel 2 gives 2 at every position, and the bias adds 2 more; only channel 1 makes the values differ. The filter has $2 \times 2 \times 2 + 1 = 9$ parameters.

## Many filters, many output channels

```figure
many
A layer of 64 filters on a 32 by 32 colour image, with no padding. Each filter is 3 deep because the input has 3 channels, and filter 1 gives map 1, filter 2 gives map 2, and so on. Stacked in filter order, the 64 maps are the output, 30 by 30 by 64.
```

One filter gives one map, so a layer that should give many maps has many filters. Each filter has its own weights, slides over the whole input, and gives its own map, and the maps are stacked one behind another in a fixed order. The number of maps in the stack is the number of **output channels** of the layer, and it equals the number of filters. On a 32 by 32 by 3 image, 64 filters of 3 by 3 at stride 1 with no padding give an output of $30 \times 30 \times 64$: the 3 is the colour channels of the input, the 64 comes from the 64 filters, and the 30 is the number of positions a 3 wide kernel has across 32 pixels, $32 - 3 + 1$ ([Stride, padding and the output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/) gives the general rule).

Two numbers of channels are at work in a layer, and they are set by different things:

| | Set by | In the example |
| --- | --- | --- |
| Filter depth | the number of channels of the input | 3 |
| Output channels | the number of filters, chosen by the designer | 64 |

In general, an input of $H \times W \times C_{in}$ through $C_{out}$ filters, each $k \times k \times C_{in}$, gives an output of $H' \times W' \times C_{out}$, and the layer has

$$
(k \times k \times C_{in} + 1) \times C_{out}
$$

parameters. Here $H'$ and $W'$ are the output's height and width, which depend on the kernel size, the stride and the padding. [Counting the parameters of a CNN, layer by layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/) uses this rule on whole networks. The next layer reads the $C_{out}$ maps as its input channels, so its filters have depth $C_{out}$.

After a multi-channel convolution, ReLU and pooling follow as they do after a one-channel one. ReLU acts on every value of every map on its own. Pooling acts on each map separately, so a stack of 64 maps comes out of pooling as a smaller stack of 64 maps. Neither changes the number of channels; only a convolution does.

### 64 output channels on a colour image

The input is $32 \times 32 \times 3$, the layer must give 64 output channels, and the kernel is 3 by 3 at stride 1 with padding 1, a border of one zero on every side ([Stride, padding and the output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/) explains padding). Find the number of filters, the shape of each, the parameters of the layer and the shape of its output.

1. Filters needed: 64, because one filter gives one output channel.
2. Shape of each filter: $3 \times 3 \times 3$, kernel height by kernel width by input channels, because the filter depth must match the input's 3 channels.
3. Parameters: each filter has $27$ weights and $1$ bias, so each filter has $3 \times 3 \times 3 + 1 = 28$ parameters and the layer has $28 \times 64 = 1{,}792$. Padding adds zeros to the input, not weights to the filter, so the count is the same as with no padding.
4. Output shape: the padding of 1 makes the input 34 wide, and a 3 wide kernel fits $34 - 3 + 1 = 32$ times, so each map stays 32 by 32 and the output is $32 \times 32 \times 64$. Without the padding it would be $30 \times 30 \times 64$, as above.

## How many filters a layer needs

The number of filters in each layer is a choice the designer makes when the network is built, a hyperparameter like the kernel size ([Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)). More filters give more maps, and each map can hold a different pattern, so a layer with more filters can pick up more kinds of detail from its input.

How much detail is needed depends on the task. A network that looks for cancer in a medical image, such as a photo of a skin lesion or a breast scan, must find small signs, and nobody knows in advance which part of the image will decide whether a growth is malignant. Such a network needs many filters, so that its maps are rich enough to catch whatever turns out to matter. A network that only tells a cat from a dog works from large, plain differences and manages with fewer.

Each filter costs its own parameters, an input channel for every filter of the next layer, and one map of memory. The count is a trade between the detail the task needs and the cost of finding it.

## Through the network: smaller maps, more channels

```figure
evolution
A typical stack of convolution layers. After conv1, each step halves the side and doubles the channels, so their product, height times width times channels, falls by half.
```

A typical CNN shrinks its maps and adds channels as it goes deeper; this pattern is called **channel evolution**. The early layers work at high resolution with few channels, because they look for small local patterns such as edges, of which there are few kinds. The deep layers work at low resolution with many channels, because each of their values stands for a larger part of the image and there are many kinds of parts and objects to tell apart. In the example the shapes run from $224 \times 224 \times 3$ to $14 \times 14 \times 512$, and after conv1 each step halves the height and the width and doubles the channels.

The number of values a layer gives is $H \times W \times C$. Halving the height and the width divides it by 4, and doubling the channels multiplies it by 2, so with these shapes it halves at each step after conv1: 802,816, then 401,408, 200,704 and 100,352. Only the first step goes the other way, from 150,528 to 802,816, about 5.3 times as many, because 3 channels become 64. A common way of putting it says the total stays about constant; for these shapes it does not. What stays about the same is the work each layer does. A layer makes

$$
H' \times W' \times C_{out} \times k \times k \times C_{in}
$$

multiplications, one for every weight of every filter at every output position. From conv2 on, if the layers use the same kernel size, halving $H'$ and $W'$ divides that by 4, while doubling both $C_{in}$ and $C_{out}$ multiplies it by 4.

The values a layer gives are its activations ([Stride, padding and the output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/) counts them for one layer), and they must be kept in memory. The **activation memory** of a layer, the memory its output needs, is proportional to the number of values:

$$
\text{memory} \propto H \times W \times C
$$

High resolution and many channels both cost memory, so the early layers, with their large maps, usually need the most. Training runs on a GPU, whose memory is fixed, and the activations of every image in a batch must fit in it at once; when they do not, the batch has to be made smaller ([Batch, stochastic and mini-batch, and SGD worked by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/) introduces batches).

## The memory of one layer for a batch of 32

The first layer of a network takes colour images of $224 \times 224 \times 3$ and has 64 filters of 7 by 7, at stride 2 with padding 3. Every number is stored as a 32-bit float, which takes 4 bytes, and the images come in batches of 32. Find the memory of the input batch, of the output maps and of the layer's parameters, and their total for the forward pass. A megabyte (MB) here is $2^{20} = 1{,}048{,}576$ bytes.

```figure
memory
The memory of one convolution layer for a batch of 32 images, drawn to scale. The output maps take most of it; the parameters take almost none.
```

The input batch holds $224 \times 224 \times 3$ values per image:

$$
\begin{aligned}
&224 \times 224 \times 3 \times 32 \times 4 \\
&= 19{,}267{,}584 \text{ bytes} \\
&\approx 18.4 \text{ MB}
\end{aligned}
$$

The output size along each side comes from the output-size formula of [Stride, padding and the output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/#the-output-size-formula):

$$
\begin{aligned}
&\left\lfloor \frac{224 + 2 \times 3 - 7}{2} \right\rfloor + 1 \\
&= \lfloor 111.5 \rfloor + 1 = 112
\end{aligned}
$$

The brackets $\lfloor \cdot \rfloor$, the floor, round down to a whole number; that post explains why.

So each image gives $112 \times 112 \times 64$ values:

$$
\begin{aligned}
&112 \times 112 \times 64 \times 32 \times 4 \\
&= 102{,}760{,}448 \text{ bytes} \\
&= 98.0 \text{ MB}
\end{aligned}
$$

The parameters do not depend on the batch:

$$
\begin{aligned}
&(7 \times 7 \times 3 + 1) \times 64 \\
&= 148 \times 64 = 9{,}472 \text{ parameters} \\
&9{,}472 \times 4 = 37{,}888 \text{ bytes} \\
&\approx 0.036 \text{ MB}
\end{aligned}
$$

The total for the forward pass is $18.4 + 98.0 + 0.036 \approx 116.4$ MB. With a megabyte of a million bytes the same totals read 19.3, 102.8, 0.038 and 122.1. The output maps take more than five times the memory of the input, because 64 channels of 112 by 112 hold 802,816 values against the input's 150,528, and the weights are tiny beside both. Parameter sharing keeps the weights small, but it does nothing for the activations, which grow with the image, the channels and the batch.

Training needs more, roughly 2 to 3 times the total. Backpropagation computes each weight's gradient from the value that came into that weight in the forward pass ([Backpropagation through the network](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/#the-error-term-d-and-three-rules), rule 3), so every layer's activations must be kept until the backward pass reaches it, and the gradients need memory of their own.

## What to remember

- A filter has one slice per input channel, so its depth equals the input's number of channels. Each slice multiplies its own channel, the results are added, one bias is added, and one map comes out.
- One filter has $k \times k \times C_{in} + 1$ parameters. A layer of $C_{out}$ filters has $C_{out}$ times as many and gives $C_{out}$ output channels.
- The input's channels set the filter depth; the number of filters sets the output channels. ReLU and pooling keep the number of channels.
- Through a network the maps shrink and the channels grow. With the side halved and the channels doubled, $H \times W \times C$ halves at each step; the work per layer stays about the same.
- Memory is proportional to $H \times W \times C$, times the batch. In an early layer the activations take far more memory than the weights, and training needs about 2 to 3 times the forward pass.

## Test yourself

1. A 2-channel input has channel 1 with rows 1 0 2, 3 1 0, 0 2 1 and channel 2 with rows 2 1 0, 0 1 1, 1 0 2. The filter's slices are 2 by 2: slice 1 has rows $1, -1$ and $0, 1$; slice 2 has rows $0, 1$ and $1, 0$. The bias is 1. Work out the whole output at stride 1 with no padding.
2. A convolution layer reads an input of $28 \times 28 \times 16$ with 32 filters of 3 by 3, at stride 1 with no padding. Give the shape of each filter, the number of parameters of the layer, and the shape of its output.
3. "A 3 by 3 convolution on an RGB image uses one filter per colour, so it gives three feature maps: a red one, a green one and a blue one." Say what is wrong with this sentence.
4. Work out the memory of the layer in "The memory of one layer for a batch of 32" for a batch of 8: the input, the output maps, the parameters and the total.
5. Which needs more memory for its activations, a layer whose output is $112 \times 112 \times 64$ or one whose output is $14 \times 14 \times 512$, and by what factor? If both use 3 by 3 kernels, and the first reads 3 channels and the second 256, which layer has more parameters?
6. From an earlier week: why does a CNN put an activation such as ReLU after each convolution, instead of stacking two convolutions with nothing between them?
7. Draw from memory one filter on a three-channel input: the channels, the slices, the partial maps, the sum and the bias, and the one map that comes out. Mark which number in a layer sets the filter depth and which sets the number of output channels.

> **Answers.**
>
> 1. Each slice 2 wide fits $3 - 2 + 1 = 2$ times each way, so the output is 2 by 2. At $(0, 0)$:
>
>    $$
>    \begin{aligned}
>    \text{channel 1} &= 1 - 0 + 0 + 1 = 2 \\
>    \text{channel 2} &= 0 + 1 + 0 + 0 = 1 \\
>    Y(0, 0) &= 2 + 1 + 1 = 4
>    \end{aligned}
>    $$
>
>    The partial maps are rows $2, -2$ and $4, 2$ for channel 1 and rows $1, 1$ and $2, 1$ for channel 2. Adding them and the bias gives the output, with rows $4, 0$ and $7, 4$.
> 2. Each filter is $3 \times 3 \times 16$, since its depth must match the 16 input channels. The output is $26 \times 26 \times 32$, since $28 - 3 + 1 = 26$ and there is one map per filter. The layer has
>
>    $$
>    (3 \times 3 \times 16 + 1) \times 32 = 4{,}640
>    $$
>
>    parameters, $145 \times 32$.
> 3. The three per-colour grids are slices of one filter, not three filters. Each slice multiplies its own channel, but the three results are added at every position, with one bias, so one filter gives one map that mixes all three colours. The number of maps a layer gives is its number of filters, not the number of colour channels.
> 4. Every activation figure is a quarter of the batch of 32, and the parameters do not change:
>
>    $$
>    \begin{aligned}
>    \text{input} &\approx 4.6 \text{ MB} \\
>    \text{output} &= 24.5 \text{ MB} \\
>    \text{parameters} &\approx 0.036 \text{ MB}
>    \end{aligned}
>    $$
>
>    The input is $224 \times 224 \times 3 \times 8 \times 4$ bytes, which is 4,816,896; the output is $112 \times 112 \times 64 \times 8 \times 4$ bytes, which is 25,690,112; the parameters stay at 37,888 bytes. The total is about 29.1 MB, a quarter of the 116.4 MB, since the activations scale with the batch and the parameters do not.
> 5. The first: $112 \times 112 \times 64 = 802{,}816$ values against $14 \times 14 \times 512 = 100{,}352$, eight times as many. The second has far more parameters. Each of its filters has $3 \times 3 \times 256 + 1 = 2{,}305$, and each filter of the first has $3 \times 3 \times 3 + 1 = 28$:
>
>    $$
>    \begin{aligned}
>    2{,}305 \times 512 &= 1{,}180{,}160 \\
>    28 \times 64 &= 1{,}792
>    \end{aligned}
>    $$
>
>    So the early layers take most of the activation memory and the deep layers most of the weights.
> 6. A convolution is a weighted sum, so two of them in a row with nothing between would be one weighted sum, and the stack would collapse into a single linear step ([How a CNN is built](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/#the-whole-pipeline)). The activation between them lets the network build features that no single weighted sum can.
> 7. As in the figure under "A filter has the depth of its input": three channels, a slice beside each, an arrow from each slice to its partial map, the three partial maps joined at a sum with $+\,b$, and one map out. The number of input channels sets the filter depth; the number of filters, chosen by the designer, sets the output channels.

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
