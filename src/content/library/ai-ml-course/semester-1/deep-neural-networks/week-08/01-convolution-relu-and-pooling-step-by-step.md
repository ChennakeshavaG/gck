---
title: "Convolution, ReLU and pooling, one step at a time"
date: 2026-12-20
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "One 3 by 3 filter on a 6 by 6 image, every value by hand, then ReLU and pooling."
---

In an [earlier post](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/) we slid a kernel of three weights along a 5 by 5 image and computed each output by hand. We also saw [the block a CNN repeats](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/): convolution, then an activation function, then pooling. This post works through that whole block on a 6 by 6 image with two 3 by 3 filters, writing out every value so you can check each one with a calculator.

The figure below shows the pipeline for one of the two filters. A 6 by 6 image becomes a 4 by 4 feature map after convolution, stays 4 by 4 after ReLU (which only changes values, not shape), and shrinks to 2 by 2 after pooling in 2 by 2 blocks.

```figure
path
Filter 2 through the full block: image, feature map, ReLU, max pooling. Positive cells in accent, negative cells grey, zeros empty. In the image, cells filled in the text colour hold 1.
```

A **filter** (the same thing as a **kernel**) is a small grid of weights that slides over the image. In our [first sketch of kernels and pooling](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/) the idea was introduced without arithmetic. Now we do the arithmetic.

## The operation, written out

The value of the feature map at row $i$, column $j$ is:

$$
\begin{aligned}
&(I \star K)(i, j) = \\
&\quad \sum_{m} \sum_{n}
  I(i{+}m,\, j{+}n)\,
  K(m, n)
\end{aligned}
$$

$I$ is the input (an image, or the map from the layer before). $I(r, c)$ is the value at row $r$, column $c$. $K$ is the kernel, with weight $K(m, n)$ at row $m$, column $n$. The sign $\star$ stands for this operation.

The sums run over every cell of the kernel. For a 3 by 3 kernel, $m$ and $n$ each run from 0 to 2, giving nine products. At each position $(i, j)$ the kernel's top-left corner sits over input cell $(i, j)$, so its cell $(m, n)$ lies over input cell $(i + m, j + n)$. You multiply each weight by the value under it and add. All positions in this post are counted from 0, with $(0, 0)$ at the top left.

The output of one filter over the whole input is a **feature map** (also called an **activation map**). A high value in the map means the filter's pattern is strongly present at that position. A low or negative value means the pattern is weak or absent there. On a grey image a brighter patch gives larger values too, so a high value alone does not prove a better match.

In a real layer each filter also adds its own bias $b_k$ to every output value. For filter $k$ with kernel $K_k$:

$$
\begin{aligned}
&\text{map}_k(i, j) = \\
&\; \sum_{m} \sum_{n}
  I(i{+}m,\, j{+}n)\,
  K_k(m, n) \\
&\; + b_k
\end{aligned}
$$

In every example here the bias is 0, so we can ignore it.

One naming detail: the formula above is strictly **cross-correlation**. Mathematical convolution flips the kernel before sliding it. Deep-learning libraries slide the kernel unflipped but still call the operation convolution. There is no loss, because the network [learns its kernels](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/): a learned kernel simply comes out flipped, compared with the one that true convolution would learn.

## The image and the two filters

The image has one channel and holds only 0s and 1s, so the multiplications stay small. Its six rows are:

```text
1  0  0  0  0  1
0  1  0  0  1  0
0  0  1  1  0  0
1  0  0  0  1  0
0  1  0  0  1  0
0  0  1  0  1  0
```

Two filters will slide over it:

- **Filter 1** (diagonal): rows `1 −1 −1`, `−1 1 −1`, `−1 −1 1`. It has $+1$ on the top-left-to-bottom-right diagonal and $-1$ everywhere else.
- **Filter 2** (vertical line): every row is `−1 1 −1`. It has $+1$ down the middle column and $-1$ in both outer columns.

The filter moves one pixel at a time (stride 1). A 3 by 3 filter fits in $6 - 3 + 1 = 4$ positions across and 4 down, following the [positions rule from convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/). So each feature map is 4 by 4.

## Filter 2, step by step

Filter 2 puts $+1$ down the middle column and $-1$ on both sides. On an image of 0s and 1s, the best possible match is a vertical line of three 1s with 0s on both sides: $1 + 1 + 1 = 3$. Every 1 that falls under an outer column subtracts 1.

Before looking at the figure, try this yourself: the window at $(0, 0)$ covers rows 0 to 2, columns 0 to 2, which holds `1 0 0 / 0 1 0 / 0 0 1`. What value does filter 2 give?

```figure
steps
Filter 2 at the first three positions of the top row. Each panel shows the row sums and the value that enters the map.
```

At $(0, 0)$ the row sums are $-1$, $1$, and $-1$, giving a total of $-1$. The 1 in the middle of row 1 is added (it sits under the $+1$ weight), while the 1s at the ends of rows 0 and 2 are subtracted (they sit under $-1$ weights).

The filter slides one pixel right each time until its right edge reaches the last column, which happens at $(0, 3)$. Then it moves back to the left edge and one row down, to $(1, 0)$. Throughout, the window stays wholly on the image. Letting the window hang over the edge, onto a border of zeros, is called [padding](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/).

### One value in full detail

The figure below expands position $(0, 2)$, where the window covers `0 0 0 / 0 0 1 / 1 1 0`.

```figure
onevalue
Position (0, 2) with all nine products shown. The window, the filter, and the element-wise products, with row sums and total.
```

Row 0 of the window is all 0s, so whatever the weights are, the products are 0. In row 1, only the rightmost cell holds a 1, and it sits under the $-1$ weight: $0 \times (-1) + 0 \times 1 + 1 \times (-1) = -1$. In row 2, the 1 under the left weight gives $-1$ and the 1 under the middle weight gives $+1$, and they cancel: $1 \times (-1) + 1 \times 1 + 0 \times (-1) = 0$. The total is $0 + (-1) + 0 = -1$.

### The full map for filter 2

```figure
map2
The 6 by 6 image with the vertical line in column 4 highlighted, and filter 2's complete 4 by 4 feature map beside it. The 3 at the bottom right comes from the outlined window.
```

The full map, row by row:

```text
-1  -1  -1  -1
-1  -1  -2   1
-1  -1  -2   1
-1   0  -4   3
```

The value 3 sits at $(3, 3)$. Its window covers rows 3 to 5, columns 3 to 5, where the middle column holds a vertical line of three 1s and all six outer cells are 0. That is an exact match.

Twelve of the 16 values are negative: those windows have more 1s in the outer columns than in the middle one. The two 1s, at $(1, 3)$ and $(2, 3)$, are partial matches.

It is easy to get one wrong. Take $(1, 3)$: the window is `0 1 0 / 1 0 0 / 0 1 0`. The row sums are $1$, $-1$, and $1$, so the value is $1$. This matters later, because ReLU keeps a $1$ but removes a $-1$.

## Two filters, two maps

Filter 1 has $+1$ on its diagonal and $-1$ everywhere else. On an image of 0s and 1s it gives 3 only when the window holds exactly that diagonal.

```figure
diagonal
The image with two top-left-to-bottom-right diagonals outlined, filter 1, and filter 1's feature map. Both diagonals produce a 3.
```

Filter 1's map:

```text
 3  -1  -3  -1
-3   1   0  -3
-3  -3   0   1
 3  -2  -2  -1
```

The 3 at $(0, 0)$ comes from the diagonal in rows 0 to 2. The 3 at $(3, 0)$ comes from the diagonal in rows 3 to 5. The filter is 3 by 3, smaller than the 6 by 6 image, so it looks for a small pattern, not a whole object. And the same nine weights find that pattern wherever it appears. This is **parameter sharing**: one filter, [learned once, used at every position](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/).

A couple of values to check:

- $(1, 1)$: window `1 0 0 / 0 1 1 / 0 0 0`. The diagonal gives $1 + 1 = 2$, the off-diagonal 1 is subtracted: $1 + 1 - 1 = 1$.
- $(2, 1)$: window `0 1 1 / 0 0 0 / 1 0 0`. Every 1 sits under a $-1$ weight: $-1 - 1 - 1 = -3$.

### One map per filter

Each filter produces one 4 by 4 map. Two filters give two maps, stacked as a 4 by 4 by 2 volume. With 64 filters you would get 64 maps. The [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/) covers how filters reach through several channels and how the stacks grow.

A question worth asking: are a layer's filters applied one after another? No. Each filter slides over the same input independently; none reads another filter's output. The maps sit side by side as channels of that layer's output. "One after another" happens across layers: each filter of the [next layer reads the whole stack](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/).

## Edge detectors

Which filter values a layer needs depends on what it must find. Edge filters show this clearly.

Consider a kernel with rows `−1 −1 −1 / 0 0 0 / 1 1 1`. At each position it computes the bottom row of the window minus the top row. Which kind of edge does it find: vertical or horizontal?

```figure
edges
The kernel on two 5 by 5 images. A vertical edge (left three columns bright) gives all zeros. A horizontal edge (top three rows bright) gives a row of zeros then two rows of minus 9.
```

The kernel responds to a change from top to bottom, so it finds **horizontal** edges. It is sometimes called a vertical edge detector, which is the wrong way round. It gives 0 on a purely vertical edge, where every column is uniform from top to bottom. The sign tells you which side is bright: $-9$ means bright above, dark below. If it were dark above and bright below, the values would be $+9$.

A **vertical** edge detector uses the same idea turned on its side: columns $-1$, $0$, $1$ (right column minus left) or $1$, $0$, $-1$ (left minus right). A layer that needs to find both kinds of edge uses one filter for each.

## ReLU on the map

**ReLU** (rectified linear unit) was [first introduced with the XOR problem](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/):

$$
\text{ReLU}(z) = \max(0, z)
$$

Here $z$ is one value of the feature map. A positive value passes through unchanged; a negative value becomes 0. ReLU is applied to every value of the map independently, so the shape is kept and there are no weights.

For filter 2's map:

- Row 0: $-1, -1, -1, -1$ all become 0.
- Row 1: $-1, -1, -2$ become 0; the 1 passes.
- Row 2: same pattern, giving 0, 0, 0, 1.
- Row 3: $-1$ and $-4$ become 0; the 0 stays 0; the 3 passes.

Three positive values survive: the positions where the filter's pattern is at least partly present.

Why does an activation follow every convolution? A convolution is a weighted sum plus a bias. Two convolutions in a row with nothing between them are equivalent to a single weighted sum plus a bias. Without an activation between them, [a stack of convolutions collapses into one linear step](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/).

ReLU is the [default activation in CNNs](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/) for several reasons:

- It is cheap: one comparison per value.
- Many outputs are exactly 0, which makes the representation sparse.
- Its slope is 1 for positive $z$, so it does not shrink the gradient there.

Its drawbacks:

- **Dying ReLU**: if the input is negative for every training example, the output is always 0, the slope is 0, and the weights get no update from their own gradient. The neuron normally stays dead.
- Outputs are never negative, so they are not centred on 0.
- There is no slope at exactly $z = 0$. In practice, [code uses 0 there](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/).

One deeper property: ReLU scales. For any $a > 0$, $\text{ReLU}(az) = a\,\text{ReLU}(z)$.

## Pooling the map

**Pooling** replaces each block of a map with a single number ([first sketched here](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/), [and here](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/)). **Max pooling** takes the largest value in each block. **Average pooling** takes the mean.

With 2 by 2 blocks at stride 2 (no overlap), a 4 by 4 map becomes 2 by 2.

```figure
relupool
Filter 2's map before and after ReLU, then max pooling and average pooling of the ReLU output, in 2 by 2 blocks at stride 2.
```

The four 2 by 2 blocks of the ReLU output:

- Top left: 0, 0, 0, 0. Max is 0, average is 0.
- Top right: 0, 0, 0, 1. Max is 1, average is $1/4 = 0.25$.
- Bottom left: 0, 0, 0, 0. Max is 0, average is 0.
- Bottom right: 0, 1, 0, 3. Max is 3, average is $4/4 = 1$.

Max-pooled result: rows `0 1 / 0 3`. Average-pooled result: rows `0 0.25 / 0 1`.

What pooling does:

- **Reduces size.** Height and width shrink, but the number of maps stays the same.
- **Tolerates small shifts.** If the largest value in a block moves a pixel but stays inside the same block and stays the largest, [the output does not change](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/).
- **Cuts computation.** With 2 by 2 at stride 2, only a quarter of the values continue to the next layer.
- **Mild [regularization](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-05/01-regularization-and-ridge-regression/).** Fewer values reach the fully connected layers at the end, so those layers need fewer weights.

Pooling has no learnable parameters. The rule is fixed; training cannot change it.

A deeper variant is **global average pooling**, which averages each entire map down to a single number. It replaces large fully connected layers in some architectures, such as those described in the [1 by 1 convolution and Inception post](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/).

## Max against average

To compare the two pooling methods on larger values, take this 4 by 4 map:

```text
2  4  7  4
6  6  9  8
3  4  8  3
7  5  3  6
```

With 2 by 2 blocks at stride 2:

| block | max | average |
| --- | --- | --- |
| 2, 4, 6, 6 | 6 | 4.5 |
| 7, 4, 9, 8 | 9 | 7 |
| 3, 4, 7, 5 | 7 | 4.75 |
| 8, 3, 3, 6 | 8 | 5 |

Max-pooled: rows `6 9 / 7 8`. Average-pooled: rows `4.5 7 / 4.75 5`.

Max pooling asks: did the pattern appear anywhere in this block? One strong value is enough; the weak ones are ignored. Average pooling gives a smoother summary, but one strong value gets diluted by weak neighbours.

The usual choice: max pooling after convolutions in early and middle layers, average pooling more often in the final layers.

During training, max pooling passes the gradient back only to the cell that held the largest value; the other three receive 0. Average pooling shares the gradient equally among the four cells. These details matter when [learning the kernels](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/07-how-a-cnn-learns-its-kernels/).

## Overlapping pooling

**Overlapping pooling** uses a stride smaller than the window, so neighbouring windows share cells.

Take this 4 by 4 map:

```text
1  3  2  4
5  6  8  7
9  2  1  3
4  7  5  6
```

With 2 by 2 windows at stride 2 (no overlap), the four blocks give:

| block | max | average |
| --- | --- | --- |
| 1, 3, 5, 6 | 6 | 3.75 |
| 2, 4, 8, 7 | 8 | 5.25 |
| 9, 2, 4, 7 | 9 | 5.5 |
| 1, 3, 5, 6 | 6 | 3.75 |

Max-pooled: rows `6 8 / 9 6`. Average-pooled: rows `3.75 5.25 / 5.5 3.75`.

Now try to predict: with 2 by 2 windows at stride 1, how many windows fit, and what does max pooling give?

```figure
overlap
The two max poolings side by side. Stride 2 gives a 2 by 2 output; stride 1 gives a 3 by 3 output. The dashed and solid outlines on the input show how the windows share a column.
```

At stride 1, the number of positions across is $(4 - 2)/1 + 1 = 3$, and the same down (the [output-size rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/)). So the output is 3 by 3.

The largest values, row by row: `6 8 8 / 9 8 8 / 9 7 6`. The 8 at row 1, column 2 of the input lies in four different windows, so it contributes to four output cells.

The effect: the map shrinks less, and a strong value can count in several output positions. [AlexNet](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/) used 3 by 3 windows at stride 2 for overlapping pooling.

## The whole block, live

The demo below shows the full pipeline on the 6 by 6 image. You can choose filter 1 or filter 2, step through the map one position at a time and see the multiply-and-add, toggle ReLU, and switch between no pooling, max, and average.

It starts with filter 2. The buttons are "filter", "back", "step", "all", "ReLU", and "pool". You can tap a pixel or a map cell to jump there, or drag the window across the image.

Try these, in order:

1. Step through filter 2 and compare each value with the maps above.
2. Tap map cell $(1, 3)$ to see its multiply-and-add.
3. Turn ReLU on, then set pooling to max, then average. Compare the results with the figure above.
4. Switch to filter 1 with ReLU on and max pooling. Before tapping "all", work out the pooled result by hand.
5. Go back to filter 2, turn ReLU off, set max pooling, and tap "all". Which block changes compared to ReLU on?

```js canvas title="Convolution, ReLU and pooling" size=340x556 hide-code
// Convolution, ReLU and pooling on the 6 x 6 image. The image and the
// filter are drawn on top, the feature map and the pooled map under them.
// Step and Back move the window one position; "all" fills the whole map.
// Tap a pixel or a map cell to jump there, or drag the outlined window.
// ReLU and pool change how the map is shown and what pooling receives.
// The lines under the maps show the multiply-and-add for this position.
var IMG = [
  [1, 0, 0, 0, 0, 1],
  [0, 1, 0, 0, 1, 0],
  [0, 0, 1, 1, 0, 0],
  [1, 0, 0, 0, 1, 0],
  [0, 1, 0, 0, 1, 0],
  [0, 0, 1, 0, 1, 0]
];
var FILTERS = [
  { name: 'filter 2: vertical line', k: [[-1, 1, -1], [-1, 1, -1], [-1, 1, -1]] },
  { name: 'filter 1: diagonal', k: [[1, -1, -1], [-1, 1, -1], [-1, -1, 1]] }
];
var POOLS = ['off', 'max', 'average'];
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', GRID = '#4a4e5c';
var BRIGHT = '#c9ccd6', DARK = '#1d1f27', POS = '#7895d8', NEG = '#f2a65a', WIN = '#f4d35e';
// Layout, in canvas units.
var IX = 8, IY = 32, IC = 24;          // image: 6 cells of 24
var KX = 196, KY = 32, KC = 24;        // filter: 3 cells of 24
var MX = 8, MY = 214, MC = 32;         // feature map: 4 cells of 32
var PX = 196, PY = 214, PC = 48;       // pooled map: 2 cells of 48
var SUM_Y = 368;
var BH = 54, ROW1 = 438, ROW2 = 496;
var B1 = [8, 91, 174, 257], BW1 = 75;  // filter, back, step, all
var B2 = [8, 174], BW2 = 158;          // ReLU, pool
var fIndex = 0, pos = 0, relu = false, pool = 0;

function kernel() { return FILTERS[fIndex].k; }
// The convolution value at map cell (r, c): multiply and add.
function conv(r, c) {
  var k = kernel(), sum = 0;
  for (var i = 0; i < 3; i++)
    for (var j = 0; j < 3; j++) sum += k[i][j] * IMG[r + i][c + j];
  return sum;
}
// The value the map shows: after ReLU when ReLU is on.
function shown(r, c) { var v = conv(r, c); return relu ? Math.max(0, v) : v; }
function minus(v) { return v < 0 ? '−' + (-v) : String(v); }
// One line per filter row: the three products and their sum.
function rowLine(r, c, i) {
  var k = kernel(), line = 'row ' + i + ': ', sum = 0;
  for (var j = 0; j < 3; j++) {
    var wt = k[i][j], px = IMG[r + i][c + j];
    sum += wt * px;
    var term = Math.abs(wt) + '×' + px;
    if (j === 0) line += (wt < 0 ? '−' : '') + term;
    else line += (wt < 0 ? ' − ' : ' + ') + term;
  }
  return { text: line + ' = ' + minus(sum), sum: sum };
}
// The pooled value of block (bi, bj), or null while a cell is missing.
function pooled(bi, bj) {
  if ((2 * bi + 1) * 4 + (2 * bj + 1) > pos) return null;
  var vals = [];
  for (var i = 0; i < 2; i++)
    for (var j = 0; j < 2; j++) vals.push(shown(2 * bi + i, 2 * bj + j));
  if (POOLS[pool] === 'max') return Math.max.apply(null, vals);
  return (vals[0] + vals[1] + vals[2] + vals[3]) / 4;
}
function cellColour(v) { return v > 0 ? POS : (v < 0 ? NEG : null); }
function drawCell(x, y, c, v, show) {
  ctx.strokeStyle = GRID; ctx.lineWidth = 1;
  ctx.strokeRect(x + 0.5, y + 0.5, c - 1, c - 1);
  if (!show) return;
  var col = cellColour(v);
  if (col) {
    ctx.globalAlpha = Math.min(1, 0.35 + Math.abs(v) / 5);
    ctx.fillStyle = col; ctx.fillRect(x + 1, y + 1, c - 2, c - 2);
    ctx.globalAlpha = 1;
  }
  ctx.fillStyle = TEXT; ctx.font = '13px monospace'; ctx.textAlign = 'center';
  ctx.fillText(minus(v), x + c / 2, y + c / 2 + 1);
}
function button(x, y, bw, label) {
  ctx.strokeStyle = DIM; ctx.lineWidth = 2;
  ctx.strokeRect(x + 1, y + 1, bw - 2, BH - 2);
  ctx.fillStyle = TEXT; ctx.font = '13px monospace'; ctx.textAlign = 'center';
  ctx.fillText(label, x + bw / 2, y + BH / 2 + 1);
}
function draw() {
  var pr = Math.floor(pos / 4), pc = pos % 4, r, c;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'middle';
  ctx.font = '13px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  ctx.fillText(FILTERS[fIndex].name, 8, 14);
  // The image: 1s light, 0s dark, the value in each pixel.
  for (r = 0; r < 6; r++) {
    for (c = 0; c < 6; c++) {
      var v = IMG[r][c], x = IX + c * IC, y = IY + r * IC;
      ctx.fillStyle = v ? BRIGHT : DARK; ctx.fillRect(x, y, IC, IC);
      ctx.strokeStyle = GRID; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, IC - 1, IC - 1);
      ctx.fillStyle = v ? DARK : DIM; ctx.font = '12px monospace'; ctx.textAlign = 'center';
      ctx.fillText(String(v), x + IC / 2, y + IC / 2 + 1);
    }
  }
  ctx.strokeStyle = WIN; ctx.lineWidth = 3;
  ctx.strokeRect(IX + pc * IC + 1.5, IY + pr * IC + 1.5, 3 * IC - 3, 3 * IC - 3);
  // The filter, its weights coloured by sign.
  var k = kernel();
  for (r = 0; r < 3; r++)
    for (c = 0; c < 3; c++) drawCell(KX + c * KC, KY + r * KC, KC, k[r][c], true);
  ctx.font = '13px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = DIM;
  ctx.fillText('stride 1', KX, KY + 3 * KC + 18);
  ctx.fillText('window at (' + pr + ', ' + pc + ')', KX, KY + 3 * KC + 38);
  // The feature map, filled up to the current position.
  ctx.fillStyle = TEXT; ctx.textAlign = 'left';
  ctx.fillText(relu ? 'after ReLU, 4 by 4' : 'feature map, 4 by 4', MX, MY - 14);
  for (r = 0; r < 4; r++)
    for (c = 0; c < 4; c++) drawCell(MX + c * MC, MY + r * MC, MC, shown(r, c), r * 4 + c <= pos);
  ctx.strokeStyle = WIN; ctx.lineWidth = 3;
  ctx.strokeRect(MX + pc * MC + 1.5, MY + pr * MC + 1.5, MC - 3, MC - 3);
  // The pooled map, or a note when pooling is off.
  ctx.font = '13px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  if (pool === 0) {
    ctx.fillStyle = DIM;
    ctx.fillText('pooling off', PX, PY - 14);
  } else {
    ctx.fillText(POOLS[pool] + ', 2 by 2', PX, PY - 14);
    ctx.strokeStyle = TEXT; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(MX + 2 * MC, MY); ctx.lineTo(MX + 2 * MC, MY + 4 * MC);
    ctx.moveTo(MX, MY + 2 * MC); ctx.lineTo(MX + 4 * MC, MY + 2 * MC);
    ctx.stroke();
    for (r = 0; r < 2; r++)
      for (c = 0; c < 2; c++) {
        var pv = pooled(r, c);
        drawCell(PX + c * PC, PY + r * PC, PC, pv === null ? 0 : pv, pv !== null);
      }
  }
  // The multiply-and-add for the current position.
  ctx.font = '13px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  var sums = [];
  for (var i = 0; i < 3; i++) {
    var line = rowLine(pr, pc, i);
    sums.push(minus(line.sum));
    ctx.fillText(line.text, 8, SUM_Y + 18 * i);
  }
  var total = conv(pr, pc);
  var last = 'total: ' + sums.join(' + ').replace(/\+ −/g, '− ') + ' = ' + minus(total);
  if (relu) last += ', ReLU ' + Math.max(0, total);
  ctx.fillText(last, 8, SUM_Y + 54);
  // The buttons.
  button(B1[0], ROW1, BW1, 'filter');
  button(B1[1], ROW1, BW1, 'back');
  button(B1[2], ROW1, BW1, 'step');
  button(B1[3], ROW1, BW1, 'all');
  button(B2[0], ROW2, BW2, relu ? 'ReLU: on' : 'ReLU: off');
  button(B2[1], ROW2, BW2, 'pool: ' + POOLS[pool]);
}
function act(b) {
  if (b === 0) { fIndex = (fIndex + 1) % FILTERS.length; pos = 0; }
  if (b === 1) pos = Math.max(0, pos - 1);
  if (b === 2) pos = Math.min(15, pos + 1);
  if (b === 3) pos = 15;
  if (b === 4) relu = !relu;
  if (b === 5) pool = (pool + 1) % POOLS.length;
  draw();
}
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.changedTouches ? e.changedTouches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
function buttonAt(p) {
  var i;
  if (p.y >= ROW1 && p.y <= ROW1 + BH)
    for (i = 0; i < 4; i++) if (p.x >= B1[i] && p.x <= B1[i] + BW1) return i;
  if (p.y >= ROW2 && p.y <= ROW2 + BH)
    for (i = 0; i < 2; i++) if (p.x >= B2[i] && p.x <= B2[i] + BW2) return 4 + i;
  return -1;
}
// The window position for a point on the image (window centred on the
// point, kept inside) or on the map (that cell), or -1.
function posAt(p) {
  var r, c;
  if (p.x >= IX && p.x < IX + 6 * IC && p.y >= IY && p.y < IY + 6 * IC) {
    r = Math.floor((p.y - IY) / IC) - 1;
    c = Math.floor((p.x - IX) / IC) - 1;
  } else if (p.x >= MX && p.x < MX + 4 * MC && p.y >= MY && p.y < MY + 4 * MC) {
    r = Math.floor((p.y - MY) / MC);
    c = Math.floor((p.x - MX) / MC);
  } else return -1;
  r = Math.max(0, Math.min(3, r));
  c = Math.max(0, Math.min(3, c));
  return r * 4 + c;
}
// True when the point is inside the current window on the image.
function onWindow(p) {
  var x = IX + (pos % 4) * IC, y = IY + Math.floor(pos / 4) * IC;
  return p.x >= x && p.x <= x + 3 * IC && p.y >= y && p.y <= y + 3 * IC;
}
var dragging = false, tapStart = null, lastTouch = 0;
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  // Every press starts clean, so a drag the browser cancelled
  // cannot carry over into this one.
  dragging = false; tapStart = null;
  var p = getPos(e);
  var b = buttonAt(p);
  if (b >= 0) { e.preventDefault(); act(b); return; }
  if (onWindow(p)) { e.preventDefault(); dragging = true; return; }
  if (posAt(p) < 0) return;
  if (e.touches) { tapStart = p; return; }   // a touch may still be a scroll
  pos = posAt(p); dragging = true; draw();   // a mouse jumps at once
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  var q = posAt(getPos(e));
  if (q >= 0 && q !== pos) { pos = q; draw(); }
}
function release(e) {
  if (tapStart && e.changedTouches) {
    var p = getPos(e);
    // A short touch that did not move is a tap: jump there.
    if (Math.abs(p.x - tapStart.x) < 12 && Math.abs(p.y - tapStart.y) < 12) {
      var q = posAt(p);
      if (q >= 0) { pos = q; draw(); }
    }
  }
  dragging = false; tapStart = null;
}
function cancel() { dragging = false; tapStart = null; }
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
addListener(canvas, 'touchcancel', cancel);
draw();
```

For filter 1 with ReLU and max pooling, the result is rows `3 0 / 3 1`. The two diagonals survive as the two 3s.

For filter 2 without ReLU, max pooling gives $-1$ in the top-left block, because all four values there are negative. With ReLU on, those negatives become 0, so that block gives 0 instead. The other three blocks are the same either way.

## Where the filter values come from

In an exercise, the kernel values are given as part of the problem. In practice they depend on the job: rows $-1$, $0$, $1$ for horizontal edges; columns $-1$, $0$, $1$ for vertical edges; $+1$ on a diagonal among $-1$s for diagonals.

In a trained CNN, nobody hand-picks them. The kernel weights are [learned like any other weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/07-how-a-cnn-learns-its-kernels/) in the network, by backpropagation and gradient descent. An earlier post says [who chooses the rest of the kernel](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/#who-chooses-the-kernel), such as its size. A colour image with multiple channels, and filters that reach through all of them, is the subject of the [next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/).

## Symbols

| Symbol | How to say it and what it means |
| --- | --- |
| $I$, $I(r, c)$ | "I", "I of r, c": the input, its value at row $r$, column $c$ |
| $K$, $K(m, n)$ | "K", "K of m, n": the kernel, its weight at row $m$, column $n$ |
| $I \star K$ | "I star K": the kernel slid over the input, unflipped |
| $(i, j)$ | row and column of the map, and where the kernel's top-left corner sits |
| $m$, $n$ | row and column inside the kernel |
| $K_k$, $b_k$ | "K sub k", "b sub k": kernel and bias of filter $k$ |
| $\sum$ | "sum over": add up over all values of the index under it |
| $z$ | the value given to ReLU |
| $\max(0, z)$ | the larger of 0 and $z$ |

## What to remember

- Convolution in deep learning is cross-correlation plus one bias per filter. At each position: multiply each weight by the value under it, then add.
- A **feature map** (activation map) is one filter's output over the whole input. High values mark its pattern. A 3 by 3 filter at stride 1 with no padding turns a 6 by 6 input into a 4 by 4 map.
- One filter finds its small pattern anywhere in the image. One map per filter. A layer's filters work side by side, not one after another.
- Rows $-1$, $0$, $1$: horizontal edge detector. Columns $-1$, $0$, $1$: vertical edge detector.
- ReLU, $\max(0, z)$: negatives become 0, shape kept, no weights.
- Max pooling: largest of each block. Average pooling: mean. 2 by 2 at stride 2 halves each side (when sides are even). Stride smaller than the window: overlapping pooling. No weights, number of maps unchanged.

## Test yourself

1. A 5 by 5 image where every row is `3, 3, 3, 0, 0`. A 3 by 3 kernel where every row is `1, 0, −1`. Stride 1, no padding. What is the size of the map? What are the values at $(0, 0)$ and $(0, 1)$? What is the full map? What does this kernel detect?

2. Pool this map with 2 by 2 at stride 2, max then average. Rows: `1 3 2 1 / 4 6 5 0 / 7 2 1 8 / 3 1 0 4`.

3. Take filter 2's feature map. Is max pooling then ReLU the same as ReLU then max pooling? What about average pooling then ReLU compared to ReLU then average pooling? Why the difference?

4. Which pooling would you choose? (a) You want to know whether an edge appears anywhere in each block. (b) Each output should reflect every value of its block. In training, which cells of a max-pooling window receive a gradient?

5. What is wrong with this statement: "Pooling learns weights in training, and a pooling layer doubles the number of feature maps."

6. From [convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/): how many parameters does one 3 by 3 filter have on a one-channel image, bias included? Does the number change for a 600 by 600 image?

7. Draw from memory the path of one filter on a 6 by 6 image with a 3 by 3 filter: stages, size after each, and which stages have weights.

> **Answers.**
>
> 1. $(5 - 3)/1 + 1 = 3$, so the map is 3 by 3. At $(0, 0)$: each row gives $3 \times 1 + 3 \times 0 + 3 \times (-1) = 0$, so the value is 0. At $(0, 1)$: each row gives $3 + 0 - 0 = 3$, so the value is 9. Every row of the map is `0, 9, 9`. Large values appear where brightness drops from left to right: this is a vertical edge detector.
>
> 2. The four blocks are (1, 3, 4, 6), (2, 1, 5, 0), (7, 2, 3, 1), and (1, 8, 0, 4). Max-pooled: rows `6 5 / 7 8`. Averages: $14/4 = 3.5$, $8/4 = 2$, $13/4 = 3.25$, $13/4 = 3.25$. Average-pooled: rows `3.5 2 / 3.25 3.25`.
>
> 3. Max: same result either way. Pooling first gives rows `−1, 1 / 0, 3`; ReLU then gives `0 1 / 0 3`. Average: not the same. Pooling first gives rows `−1, −0.75 / −0.75, −0.5`; ReLU turns every value to 0. ReLU first gives `0, 0.25 / 0, 1`. The reason: ReLU never puts a smaller value above a larger one, so the maximum of a block is the same before or after ReLU. But a mean mixes positive and negative values. If you apply ReLU first, you remove the negatives before they pull the mean down.
>
> 4. (a) Max pooling: one strong value is enough. (b) Average pooling. During training, only the cell that held the maximum receives a gradient; the other three get 0.
>
> 5. Two things. Pooling has no weights: it uses a fixed rule (maximum or mean). And it shrinks height and width while keeping the number of maps. It is the convolution layer that sets the number of maps, one per filter.
>
> 6. 9 weights + 1 bias = 10 parameters. The count does not change for a 600 by 600 image: the same filter is used at every position.
>
> 7. Image 6 by 6. Convolution produces a 4 by 4 map. ReLU keeps it 4 by 4. Max pooling (2 by 2 at stride 2) produces a 2 by 2 output. Only the convolution has weights: nine kernel values plus one bias.

## Figures

```html figure=path
<svg viewBox="0 0 300 108" role="img" aria-label="Four small grids joined by arrows. A 6 by 6 image of 0s and 1s; its feature map for filter 2, 4 by 4, with three positive cells and the rest negative or zero; the same map after ReLU, where every negative cell has become 0; and the 2 by 2 result of max pooling, with two positive cells.">
<style>.path-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .path-ink { fill: var(--fg); fill-opacity: 0.9; stroke: var(--muted); stroke-opacity: 0.6; } .path-pos { fill: var(--accent); fill-opacity: 0.5; stroke: var(--accent); } .path-neg { fill: var(--muted); fill-opacity: 0.25; stroke: var(--muted); stroke-opacity: 0.6; }</style>
<defs><marker id="path-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<g data-count="36"><rect class="path-ink" x="13.5" y="12.5" width="9" height="9" data-item/><rect class="path-cell" x="22.5" y="12.5" width="9" height="9" data-item/><rect class="path-cell" x="31.5" y="12.5" width="9" height="9" data-item/><rect class="path-cell" x="40.5" y="12.5" width="9" height="9" data-item/><rect class="path-cell" x="49.5" y="12.5" width="9" height="9" data-item/><rect class="path-ink" x="58.5" y="12.5" width="9" height="9" data-item/><rect class="path-cell" x="13.5" y="21.5" width="9" height="9" data-item/><rect class="path-ink" x="22.5" y="21.5" width="9" height="9" data-item/><rect class="path-cell" x="31.5" y="21.5" width="9" height="9" data-item/><rect class="path-cell" x="40.5" y="21.5" width="9" height="9" data-item/><rect class="path-ink" x="49.5" y="21.5" width="9" height="9" data-item/><rect class="path-cell" x="58.5" y="21.5" width="9" height="9" data-item/><rect class="path-cell" x="13.5" y="30.5" width="9" height="9" data-item/><rect class="path-cell" x="22.5" y="30.5" width="9" height="9" data-item/><rect class="path-ink" x="31.5" y="30.5" width="9" height="9" data-item/><rect class="path-ink" x="40.5" y="30.5" width="9" height="9" data-item/><rect class="path-cell" x="49.5" y="30.5" width="9" height="9" data-item/><rect class="path-cell" x="58.5" y="30.5" width="9" height="9" data-item/><rect class="path-ink" x="13.5" y="39.5" width="9" height="9" data-item/><rect class="path-cell" x="22.5" y="39.5" width="9" height="9" data-item/><rect class="path-cell" x="31.5" y="39.5" width="9" height="9" data-item/><rect class="path-cell" x="40.5" y="39.5" width="9" height="9" data-item/><rect class="path-ink" x="49.5" y="39.5" width="9" height="9" data-item/><rect class="path-cell" x="58.5" y="39.5" width="9" height="9" data-item/><rect class="path-cell" x="13.5" y="48.5" width="9" height="9" data-item/><rect class="path-ink" x="22.5" y="48.5" width="9" height="9" data-item/><rect class="path-cell" x="31.5" y="48.5" width="9" height="9" data-item/><rect class="path-cell" x="40.5" y="48.5" width="9" height="9" data-item/><rect class="path-ink" x="49.5" y="48.5" width="9" height="9" data-item/><rect class="path-cell" x="58.5" y="48.5" width="9" height="9" data-item/><rect class="path-cell" x="13.5" y="57.5" width="9" height="9" data-item/><rect class="path-cell" x="22.5" y="57.5" width="9" height="9" data-item/><rect class="path-ink" x="31.5" y="57.5" width="9" height="9" data-item/><rect class="path-cell" x="40.5" y="57.5" width="9" height="9" data-item/><rect class="path-ink" x="49.5" y="57.5" width="9" height="9" data-item/><rect class="path-cell" x="58.5" y="57.5" width="9" height="9" data-item/></g>
<g data-count="16"><rect class="path-neg" x="89.5" y="15.5" width="12" height="12" data-item/><rect class="path-neg" x="101.5" y="15.5" width="12" height="12" data-item/><rect class="path-neg" x="113.5" y="15.5" width="12" height="12" data-item/><rect class="path-neg" x="125.5" y="15.5" width="12" height="12" data-item/><rect class="path-neg" x="89.5" y="27.5" width="12" height="12" data-item/><rect class="path-neg" x="101.5" y="27.5" width="12" height="12" data-item/><rect class="path-neg" x="113.5" y="27.5" width="12" height="12" data-item/><rect class="path-pos" x="125.5" y="27.5" width="12" height="12" data-item/><rect class="path-neg" x="89.5" y="39.5" width="12" height="12" data-item/><rect class="path-neg" x="101.5" y="39.5" width="12" height="12" data-item/><rect class="path-neg" x="113.5" y="39.5" width="12" height="12" data-item/><rect class="path-pos" x="125.5" y="39.5" width="12" height="12" data-item/><rect class="path-neg" x="89.5" y="51.5" width="12" height="12" data-item/><rect class="path-cell" x="101.5" y="51.5" width="12" height="12" data-item/><rect class="path-neg" x="113.5" y="51.5" width="12" height="12" data-item/><rect class="path-pos" x="125.5" y="51.5" width="12" height="12" data-item/></g>
<g data-count="16"><rect class="path-cell" x="163.5" y="15.5" width="12" height="12" data-item/><rect class="path-cell" x="175.5" y="15.5" width="12" height="12" data-item/><rect class="path-cell" x="187.5" y="15.5" width="12" height="12" data-item/><rect class="path-cell" x="199.5" y="15.5" width="12" height="12" data-item/><rect class="path-cell" x="163.5" y="27.5" width="12" height="12" data-item/><rect class="path-cell" x="175.5" y="27.5" width="12" height="12" data-item/><rect class="path-cell" x="187.5" y="27.5" width="12" height="12" data-item/><rect class="path-pos" x="199.5" y="27.5" width="12" height="12" data-item/><rect class="path-cell" x="163.5" y="39.5" width="12" height="12" data-item/><rect class="path-cell" x="175.5" y="39.5" width="12" height="12" data-item/><rect class="path-cell" x="187.5" y="39.5" width="12" height="12" data-item/><rect class="path-pos" x="199.5" y="39.5" width="12" height="12" data-item/><rect class="path-cell" x="163.5" y="51.5" width="12" height="12" data-item/><rect class="path-cell" x="175.5" y="51.5" width="12" height="12" data-item/><rect class="path-cell" x="187.5" y="51.5" width="12" height="12" data-item/><rect class="path-pos" x="199.5" y="51.5" width="12" height="12" data-item/></g>
<g data-count="4"><rect class="path-cell" x="244.5" y="23.5" width="16" height="16" data-item/><rect class="path-pos" x="260.5" y="23.5" width="16" height="16" data-item/><rect class="path-cell" x="244.5" y="39.5" width="16" height="16" data-item/><rect class="path-pos" x="260.5" y="39.5" width="16" height="16" data-item/></g>
<path class="fig-line" d="M70 39.5 H85" marker-end="url(#path-arrow)"/>
<path class="fig-line" d="M142 39.5 H159" marker-end="url(#path-arrow)"/>
<path class="fig-line" d="M216 39.5 H240" marker-end="url(#path-arrow)"/>
<text class="fig-text" x="40" y="86" text-anchor="middle">image</text>
<text class="fig-note" x="40" y="100" text-anchor="middle">6 by 6</text>
<text class="fig-text" x="113" y="86" text-anchor="middle">convolved</text>
<text class="fig-note" x="113" y="100" text-anchor="middle">4 by 4</text>
<text class="fig-text" x="187" y="86" text-anchor="middle">after ReLU</text>
<text class="fig-note" x="187" y="100" text-anchor="middle">4 by 4</text>
<text class="fig-text" x="260" y="86" text-anchor="middle">pooled</text>
<text class="fig-note" x="260" y="100" text-anchor="middle">2 by 2</text>
</svg>
```

```html figure=steps
<svg viewBox="0 0 300 432" role="img" aria-label="Top: filter 2, three rows of minus 1, 1, minus 1. Below, three panels slide it along the top of the 6 by 6 image one pixel at a time. At position (0, 0) the rows give minus 1, 1 and minus 1, so the output is minus 1. At (0, 1) the rows give 0, minus 1, 0, output minus 1. At (0, 2) the rows give 0, minus 1, 0, output minus 1. The first row of the map fills to minus 1, minus 1, minus 1.">
<style>.steps-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .steps-one { fill: var(--muted); fill-opacity: 0.22; stroke: var(--muted); stroke-opacity: 0.6; } .steps-k { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .steps-win { fill: none; stroke: var(--accent); stroke-width: 1.5; } .steps-empty { fill: none; stroke: var(--muted); stroke-opacity: 0.5; stroke-dasharray: 3 2; } .steps-new { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
<defs><marker id="steps-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-text" x="8" y="16">filter 2</text>
<rect class="steps-k" x="8.5" y="24.5" width="20" height="20"/><rect class="steps-k" x="28.5" y="24.5" width="20" height="20"/><rect class="steps-k" x="48.5" y="24.5" width="20" height="20"/><rect class="steps-k" x="8.5" y="44.5" width="20" height="20"/><rect class="steps-k" x="28.5" y="44.5" width="20" height="20"/><rect class="steps-k" x="48.5" y="44.5" width="20" height="20"/><rect class="steps-k" x="8.5" y="64.5" width="20" height="20"/><rect class="steps-k" x="28.5" y="64.5" width="20" height="20"/><rect class="steps-k" x="48.5" y="64.5" width="20" height="20"/>
<text class="fig-text" x="18.5" y="38.5" text-anchor="middle">−1</text>
<text class="fig-text" x="38.5" y="38.5" text-anchor="middle">1</text>
<text class="fig-text" x="58.5" y="38.5" text-anchor="middle">−1</text>
<text class="fig-text" x="18.5" y="58.5" text-anchor="middle">−1</text>
<text class="fig-text" x="38.5" y="58.5" text-anchor="middle">1</text>
<text class="fig-text" x="58.5" y="58.5" text-anchor="middle">−1</text>
<text class="fig-text" x="18.5" y="78.5" text-anchor="middle">−1</text>
<text class="fig-text" x="38.5" y="78.5" text-anchor="middle">1</text>
<text class="fig-text" x="58.5" y="78.5" text-anchor="middle">−1</text>
<text class="fig-note" x="84" y="48">+1 down the middle,</text>
<text class="fig-note" x="84" y="62">−1 on both sides</text>
<text class="fig-note" x="184" y="112">map, row 0</text>
<text class="fig-note" x="8" y="112">1. columns 0 to 2</text>
<g data-count="36"><rect class="steps-one" x="8.5" y="120.5" width="14" height="14" data-item/><rect class="steps-cell" x="22.5" y="120.5" width="14" height="14" data-item/><rect class="steps-cell" x="36.5" y="120.5" width="14" height="14" data-item/><rect class="steps-cell" x="50.5" y="120.5" width="14" height="14" data-item/><rect class="steps-cell" x="64.5" y="120.5" width="14" height="14" data-item/><rect class="steps-one" x="78.5" y="120.5" width="14" height="14" data-item/><rect class="steps-cell" x="8.5" y="134.5" width="14" height="14" data-item/><rect class="steps-one" x="22.5" y="134.5" width="14" height="14" data-item/><rect class="steps-cell" x="36.5" y="134.5" width="14" height="14" data-item/><rect class="steps-cell" x="50.5" y="134.5" width="14" height="14" data-item/><rect class="steps-one" x="64.5" y="134.5" width="14" height="14" data-item/><rect class="steps-cell" x="78.5" y="134.5" width="14" height="14" data-item/><rect class="steps-cell" x="8.5" y="148.5" width="14" height="14" data-item/><rect class="steps-cell" x="22.5" y="148.5" width="14" height="14" data-item/><rect class="steps-one" x="36.5" y="148.5" width="14" height="14" data-item/><rect class="steps-one" x="50.5" y="148.5" width="14" height="14" data-item/><rect class="steps-cell" x="64.5" y="148.5" width="14" height="14" data-item/><rect class="steps-cell" x="78.5" y="148.5" width="14" height="14" data-item/><rect class="steps-one" x="8.5" y="162.5" width="14" height="14" data-item/><rect class="steps-cell" x="22.5" y="162.5" width="14" height="14" data-item/><rect class="steps-cell" x="36.5" y="162.5" width="14" height="14" data-item/><rect class="steps-cell" x="50.5" y="162.5" width="14" height="14" data-item/><rect class="steps-one" x="64.5" y="162.5" width="14" height="14" data-item/><rect class="steps-cell" x="78.5" y="162.5" width="14" height="14" data-item/><rect class="steps-cell" x="8.5" y="176.5" width="14" height="14" data-item/><rect class="steps-one" x="22.5" y="176.5" width="14" height="14" data-item/><rect class="steps-cell" x="36.5" y="176.5" width="14" height="14" data-item/><rect class="steps-cell" x="50.5" y="176.5" width="14" height="14" data-item/><rect class="steps-one" x="64.5" y="176.5" width="14" height="14" data-item/><rect class="steps-cell" x="78.5" y="176.5" width="14" height="14" data-item/><rect class="steps-cell" x="8.5" y="190.5" width="14" height="14" data-item/><rect class="steps-cell" x="22.5" y="190.5" width="14" height="14" data-item/><rect class="steps-one" x="36.5" y="190.5" width="14" height="14" data-item/><rect class="steps-cell" x="50.5" y="190.5" width="14" height="14" data-item/><rect class="steps-one" x="64.5" y="190.5" width="14" height="14" data-item/><rect class="steps-cell" x="78.5" y="190.5" width="14" height="14" data-item/></g>
<text class="fig-text" x="15.5" y="131.5" text-anchor="middle">1</text>
<text class="fig-note" x="29.5" y="131.5" text-anchor="middle">0</text>
<text class="fig-note" x="43.5" y="131.5" text-anchor="middle">0</text>
<text class="fig-note" x="57.5" y="131.5" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="131.5" text-anchor="middle">0</text>
<text class="fig-text" x="85.5" y="131.5" text-anchor="middle">1</text>
<text class="fig-note" x="15.5" y="145.5" text-anchor="middle">0</text>
<text class="fig-text" x="29.5" y="145.5" text-anchor="middle">1</text>
<text class="fig-note" x="43.5" y="145.5" text-anchor="middle">0</text>
<text class="fig-note" x="57.5" y="145.5" text-anchor="middle">0</text>
<text class="fig-text" x="71.5" y="145.5" text-anchor="middle">1</text>
<text class="fig-note" x="85.5" y="145.5" text-anchor="middle">0</text>
<text class="fig-note" x="15.5" y="159.5" text-anchor="middle">0</text>
<text class="fig-note" x="29.5" y="159.5" text-anchor="middle">0</text>
<text class="fig-text" x="43.5" y="159.5" text-anchor="middle">1</text>
<text class="fig-text" x="57.5" y="159.5" text-anchor="middle">1</text>
<text class="fig-note" x="71.5" y="159.5" text-anchor="middle">0</text>
<text class="fig-note" x="85.5" y="159.5" text-anchor="middle">0</text>
<text class="fig-text" x="15.5" y="173.5" text-anchor="middle">1</text>
<text class="fig-note" x="29.5" y="173.5" text-anchor="middle">0</text>
<text class="fig-note" x="43.5" y="173.5" text-anchor="middle">0</text>
<text class="fig-note" x="57.5" y="173.5" text-anchor="middle">0</text>
<text class="fig-text" x="71.5" y="173.5" text-anchor="middle">1</text>
<text class="fig-note" x="85.5" y="173.5" text-anchor="middle">0</text>
<text class="fig-note" x="15.5" y="187.5" text-anchor="middle">0</text>
<text class="fig-text" x="29.5" y="187.5" text-anchor="middle">1</text>
<text class="fig-note" x="43.5" y="187.5" text-anchor="middle">0</text>
<text class="fig-note" x="57.5" y="187.5" text-anchor="middle">0</text>
<text class="fig-text" x="71.5" y="187.5" text-anchor="middle">1</text>
<text class="fig-note" x="85.5" y="187.5" text-anchor="middle">0</text>
<text class="fig-note" x="15.5" y="201.5" text-anchor="middle">0</text>
<text class="fig-note" x="29.5" y="201.5" text-anchor="middle">0</text>
<text class="fig-text" x="43.5" y="201.5" text-anchor="middle">1</text>
<text class="fig-note" x="57.5" y="201.5" text-anchor="middle">0</text>
<text class="fig-text" x="71.5" y="201.5" text-anchor="middle">1</text>
<text class="fig-note" x="85.5" y="201.5" text-anchor="middle">0</text>
<rect class="steps-win" x="8.5" y="120.5" width="42" height="42"/>
<text class="fig-note" x="104" y="135">−1 + 1 − 1</text>
<path class="fig-line" d="M100 141.5 H178" marker-end="url(#steps-arrow)"/>
<text class="fig-note" x="104" y="157">row sums</text>
<rect class="steps-new" x="184.5" y="128.5" width="26" height="26"/><text class="fig-text" x="197.5" y="146" text-anchor="middle">−1</text>
<rect class="steps-empty" x="210.5" y="128.5" width="26" height="26"/>
<rect class="steps-empty" x="236.5" y="128.5" width="26" height="26"/>
<rect class="steps-empty" x="262.5" y="128.5" width="26" height="26"/>
<text class="fig-note" x="8" y="222">2. columns 1 to 3</text>
<rect class="steps-one" x="8.5" y="230.5" width="14" height="14"/><rect class="steps-cell" x="22.5" y="230.5" width="14" height="14"/><rect class="steps-cell" x="36.5" y="230.5" width="14" height="14"/><rect class="steps-cell" x="50.5" y="230.5" width="14" height="14"/><rect class="steps-cell" x="64.5" y="230.5" width="14" height="14"/><rect class="steps-one" x="78.5" y="230.5" width="14" height="14"/><rect class="steps-cell" x="8.5" y="244.5" width="14" height="14"/><rect class="steps-one" x="22.5" y="244.5" width="14" height="14"/><rect class="steps-cell" x="36.5" y="244.5" width="14" height="14"/><rect class="steps-cell" x="50.5" y="244.5" width="14" height="14"/><rect class="steps-one" x="64.5" y="244.5" width="14" height="14"/><rect class="steps-cell" x="78.5" y="244.5" width="14" height="14"/><rect class="steps-cell" x="8.5" y="258.5" width="14" height="14"/><rect class="steps-cell" x="22.5" y="258.5" width="14" height="14"/><rect class="steps-one" x="36.5" y="258.5" width="14" height="14"/><rect class="steps-one" x="50.5" y="258.5" width="14" height="14"/><rect class="steps-cell" x="64.5" y="258.5" width="14" height="14"/><rect class="steps-cell" x="78.5" y="258.5" width="14" height="14"/><rect class="steps-one" x="8.5" y="272.5" width="14" height="14"/><rect class="steps-cell" x="22.5" y="272.5" width="14" height="14"/><rect class="steps-cell" x="36.5" y="272.5" width="14" height="14"/><rect class="steps-cell" x="50.5" y="272.5" width="14" height="14"/><rect class="steps-one" x="64.5" y="272.5" width="14" height="14"/><rect class="steps-cell" x="78.5" y="272.5" width="14" height="14"/><rect class="steps-cell" x="8.5" y="286.5" width="14" height="14"/><rect class="steps-one" x="22.5" y="286.5" width="14" height="14"/><rect class="steps-cell" x="36.5" y="286.5" width="14" height="14"/><rect class="steps-cell" x="50.5" y="286.5" width="14" height="14"/><rect class="steps-one" x="64.5" y="286.5" width="14" height="14"/><rect class="steps-cell" x="78.5" y="286.5" width="14" height="14"/><rect class="steps-cell" x="8.5" y="300.5" width="14" height="14"/><rect class="steps-cell" x="22.5" y="300.5" width="14" height="14"/><rect class="steps-one" x="36.5" y="300.5" width="14" height="14"/><rect class="steps-cell" x="50.5" y="300.5" width="14" height="14"/><rect class="steps-one" x="64.5" y="300.5" width="14" height="14"/><rect class="steps-cell" x="78.5" y="300.5" width="14" height="14"/>
<text class="fig-text" x="15.5" y="241.5" text-anchor="middle">1</text>
<text class="fig-note" x="29.5" y="241.5" text-anchor="middle">0</text>
<text class="fig-note" x="43.5" y="241.5" text-anchor="middle">0</text>
<text class="fig-note" x="57.5" y="241.5" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="241.5" text-anchor="middle">0</text>
<text class="fig-text" x="85.5" y="241.5" text-anchor="middle">1</text>
<text class="fig-note" x="15.5" y="255.5" text-anchor="middle">0</text>
<text class="fig-text" x="29.5" y="255.5" text-anchor="middle">1</text>
<text class="fig-note" x="43.5" y="255.5" text-anchor="middle">0</text>
<text class="fig-note" x="57.5" y="255.5" text-anchor="middle">0</text>
<text class="fig-text" x="71.5" y="255.5" text-anchor="middle">1</text>
<text class="fig-note" x="85.5" y="255.5" text-anchor="middle">0</text>
<text class="fig-note" x="15.5" y="269.5" text-anchor="middle">0</text>
<text class="fig-note" x="29.5" y="269.5" text-anchor="middle">0</text>
<text class="fig-text" x="43.5" y="269.5" text-anchor="middle">1</text>
<text class="fig-text" x="57.5" y="269.5" text-anchor="middle">1</text>
<text class="fig-note" x="71.5" y="269.5" text-anchor="middle">0</text>
<text class="fig-note" x="85.5" y="269.5" text-anchor="middle">0</text>
<text class="fig-text" x="15.5" y="283.5" text-anchor="middle">1</text>
<text class="fig-note" x="29.5" y="283.5" text-anchor="middle">0</text>
<text class="fig-note" x="43.5" y="283.5" text-anchor="middle">0</text>
<text class="fig-note" x="57.5" y="283.5" text-anchor="middle">0</text>
<text class="fig-text" x="71.5" y="283.5" text-anchor="middle">1</text>
<text class="fig-note" x="85.5" y="283.5" text-anchor="middle">0</text>
<text class="fig-note" x="15.5" y="297.5" text-anchor="middle">0</text>
<text class="fig-text" x="29.5" y="297.5" text-anchor="middle">1</text>
<text class="fig-note" x="43.5" y="297.5" text-anchor="middle">0</text>
<text class="fig-note" x="57.5" y="297.5" text-anchor="middle">0</text>
<text class="fig-text" x="71.5" y="297.5" text-anchor="middle">1</text>
<text class="fig-note" x="85.5" y="297.5" text-anchor="middle">0</text>
<text class="fig-note" x="15.5" y="311.5" text-anchor="middle">0</text>
<text class="fig-note" x="29.5" y="311.5" text-anchor="middle">0</text>
<text class="fig-text" x="43.5" y="311.5" text-anchor="middle">1</text>
<text class="fig-note" x="57.5" y="311.5" text-anchor="middle">0</text>
<text class="fig-text" x="71.5" y="311.5" text-anchor="middle">1</text>
<text class="fig-note" x="85.5" y="311.5" text-anchor="middle">0</text>
<rect class="steps-win" x="22.5" y="230.5" width="42" height="42"/>
<text class="fig-note" x="104" y="245">0 − 1 + 0</text>
<path class="fig-line" d="M100 251.5 H178" marker-end="url(#steps-arrow)"/>
<text class="fig-note" x="104" y="267">row sums</text>
<rect class="steps-cell" x="184.5" y="238.5" width="26" height="26"/><text class="fig-note" x="197.5" y="256" text-anchor="middle">−1</text>
<rect class="steps-new" x="210.5" y="238.5" width="26" height="26"/><text class="fig-text" x="223.5" y="256" text-anchor="middle">−1</text>
<rect class="steps-empty" x="236.5" y="238.5" width="26" height="26"/>
<rect class="steps-empty" x="262.5" y="238.5" width="26" height="26"/>
<text class="fig-note" x="8" y="332">3. columns 2 to 4</text>
<rect class="steps-one" x="8.5" y="340.5" width="14" height="14"/><rect class="steps-cell" x="22.5" y="340.5" width="14" height="14"/><rect class="steps-cell" x="36.5" y="340.5" width="14" height="14"/><rect class="steps-cell" x="50.5" y="340.5" width="14" height="14"/><rect class="steps-cell" x="64.5" y="340.5" width="14" height="14"/><rect class="steps-one" x="78.5" y="340.5" width="14" height="14"/><rect class="steps-cell" x="8.5" y="354.5" width="14" height="14"/><rect class="steps-one" x="22.5" y="354.5" width="14" height="14"/><rect class="steps-cell" x="36.5" y="354.5" width="14" height="14"/><rect class="steps-cell" x="50.5" y="354.5" width="14" height="14"/><rect class="steps-one" x="64.5" y="354.5" width="14" height="14"/><rect class="steps-cell" x="78.5" y="354.5" width="14" height="14"/><rect class="steps-cell" x="8.5" y="368.5" width="14" height="14"/><rect class="steps-cell" x="22.5" y="368.5" width="14" height="14"/><rect class="steps-one" x="36.5" y="368.5" width="14" height="14"/><rect class="steps-one" x="50.5" y="368.5" width="14" height="14"/><rect class="steps-cell" x="64.5" y="368.5" width="14" height="14"/><rect class="steps-cell" x="78.5" y="368.5" width="14" height="14"/><rect class="steps-one" x="8.5" y="382.5" width="14" height="14"/><rect class="steps-cell" x="22.5" y="382.5" width="14" height="14"/><rect class="steps-cell" x="36.5" y="382.5" width="14" height="14"/><rect class="steps-cell" x="50.5" y="382.5" width="14" height="14"/><rect class="steps-one" x="64.5" y="382.5" width="14" height="14"/><rect class="steps-cell" x="78.5" y="382.5" width="14" height="14"/><rect class="steps-cell" x="8.5" y="396.5" width="14" height="14"/><rect class="steps-one" x="22.5" y="396.5" width="14" height="14"/><rect class="steps-cell" x="36.5" y="396.5" width="14" height="14"/><rect class="steps-cell" x="50.5" y="396.5" width="14" height="14"/><rect class="steps-one" x="64.5" y="396.5" width="14" height="14"/><rect class="steps-cell" x="78.5" y="396.5" width="14" height="14"/><rect class="steps-cell" x="8.5" y="410.5" width="14" height="14"/><rect class="steps-cell" x="22.5" y="410.5" width="14" height="14"/><rect class="steps-one" x="36.5" y="410.5" width="14" height="14"/><rect class="steps-cell" x="50.5" y="410.5" width="14" height="14"/><rect class="steps-one" x="64.5" y="410.5" width="14" height="14"/><rect class="steps-cell" x="78.5" y="410.5" width="14" height="14"/>
<text class="fig-text" x="15.5" y="351.5" text-anchor="middle">1</text>
<text class="fig-note" x="29.5" y="351.5" text-anchor="middle">0</text>
<text class="fig-note" x="43.5" y="351.5" text-anchor="middle">0</text>
<text class="fig-note" x="57.5" y="351.5" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="351.5" text-anchor="middle">0</text>
<text class="fig-text" x="85.5" y="351.5" text-anchor="middle">1</text>
<text class="fig-note" x="15.5" y="365.5" text-anchor="middle">0</text>
<text class="fig-text" x="29.5" y="365.5" text-anchor="middle">1</text>
<text class="fig-note" x="43.5" y="365.5" text-anchor="middle">0</text>
<text class="fig-note" x="57.5" y="365.5" text-anchor="middle">0</text>
<text class="fig-text" x="71.5" y="365.5" text-anchor="middle">1</text>
<text class="fig-note" x="85.5" y="365.5" text-anchor="middle">0</text>
<text class="fig-note" x="15.5" y="379.5" text-anchor="middle">0</text>
<text class="fig-note" x="29.5" y="379.5" text-anchor="middle">0</text>
<text class="fig-text" x="43.5" y="379.5" text-anchor="middle">1</text>
<text class="fig-text" x="57.5" y="379.5" text-anchor="middle">1</text>
<text class="fig-note" x="71.5" y="379.5" text-anchor="middle">0</text>
<text class="fig-note" x="85.5" y="379.5" text-anchor="middle">0</text>
<text class="fig-text" x="15.5" y="393.5" text-anchor="middle">1</text>
<text class="fig-note" x="29.5" y="393.5" text-anchor="middle">0</text>
<text class="fig-note" x="43.5" y="393.5" text-anchor="middle">0</text>
<text class="fig-note" x="57.5" y="393.5" text-anchor="middle">0</text>
<text class="fig-text" x="71.5" y="393.5" text-anchor="middle">1</text>
<text class="fig-note" x="85.5" y="393.5" text-anchor="middle">0</text>
<text class="fig-note" x="15.5" y="407.5" text-anchor="middle">0</text>
<text class="fig-text" x="29.5" y="407.5" text-anchor="middle">1</text>
<text class="fig-note" x="43.5" y="407.5" text-anchor="middle">0</text>
<text class="fig-note" x="57.5" y="407.5" text-anchor="middle">0</text>
<text class="fig-text" x="71.5" y="407.5" text-anchor="middle">1</text>
<text class="fig-note" x="85.5" y="407.5" text-anchor="middle">0</text>
<text class="fig-note" x="15.5" y="421.5" text-anchor="middle">0</text>
<text class="fig-note" x="29.5" y="421.5" text-anchor="middle">0</text>
<text class="fig-text" x="43.5" y="421.5" text-anchor="middle">1</text>
<text class="fig-note" x="57.5" y="421.5" text-anchor="middle">0</text>
<text class="fig-text" x="71.5" y="421.5" text-anchor="middle">1</text>
<text class="fig-note" x="85.5" y="421.5" text-anchor="middle">0</text>
<rect class="steps-win" x="36.5" y="340.5" width="42" height="42"/>
<text class="fig-note" x="104" y="355">0 − 1 + 0</text>
<path class="fig-line" d="M100 361.5 H178" marker-end="url(#steps-arrow)"/>
<text class="fig-note" x="104" y="377">row sums</text>
<rect class="steps-cell" x="184.5" y="348.5" width="26" height="26"/><text class="fig-note" x="197.5" y="366" text-anchor="middle">−1</text>
<rect class="steps-cell" x="210.5" y="348.5" width="26" height="26"/><text class="fig-note" x="223.5" y="366" text-anchor="middle">−1</text>
<rect class="steps-new" x="236.5" y="348.5" width="26" height="26"/><text class="fig-text" x="249.5" y="366" text-anchor="middle">−1</text>
<rect class="steps-empty" x="262.5" y="348.5" width="26" height="26"/>
</svg>
```

```html figure=onevalue
<svg viewBox="0 0 300 150" role="img" aria-label="The window at position (0, 2), rows 0 to 2 and columns 2 to 4: rows 0 0 0, then 0 0 1, then 1 1 0. Times filter 2, rows of minus 1, 1, minus 1. The nine products: row 0 all 0; row 1 0, 0, minus 1; row 2 minus 1, 1, 0. The row sums are 0, minus 1 and 0, and the total is minus 1.">
<style>.onevalue-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .onevalue-one { fill: var(--muted); fill-opacity: 0.22; stroke: var(--muted); stroke-opacity: 0.6; } .onevalue-k { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .onevalue-out { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
<text class="fig-text" x="44" y="16" text-anchor="middle">window</text><text class="fig-note" x="44" y="30" text-anchor="middle">I(0+m, 2+n)</text>
<text class="fig-note" x="140" y="16" text-anchor="middle">filter 2</text><text class="fig-note" x="140" y="30" text-anchor="middle">K(m, n)</text>
<text class="fig-text" x="236" y="16" text-anchor="middle">products</text>
<g data-count="9"><rect class="onevalue-cell" x="8.5" y="40.5" width="24" height="24" data-item/><rect class="onevalue-cell" x="32.5" y="40.5" width="24" height="24" data-item/><rect class="onevalue-cell" x="56.5" y="40.5" width="24" height="24" data-item/><rect class="onevalue-cell" x="8.5" y="64.5" width="24" height="24" data-item/><rect class="onevalue-cell" x="32.5" y="64.5" width="24" height="24" data-item/><rect class="onevalue-one" x="56.5" y="64.5" width="24" height="24" data-item/><rect class="onevalue-one" x="8.5" y="88.5" width="24" height="24" data-item/><rect class="onevalue-one" x="32.5" y="88.5" width="24" height="24" data-item/><rect class="onevalue-cell" x="56.5" y="88.5" width="24" height="24" data-item/></g>
<text class="fig-note" x="20.5" y="56.5" text-anchor="middle">0</text>
<text class="fig-note" x="44.5" y="56.5" text-anchor="middle">0</text>
<text class="fig-note" x="68.5" y="56.5" text-anchor="middle">0</text>
<text class="fig-note" x="20.5" y="80.5" text-anchor="middle">0</text>
<text class="fig-note" x="44.5" y="80.5" text-anchor="middle">0</text>
<text class="fig-text" x="68.5" y="80.5" text-anchor="middle">1</text>
<text class="fig-text" x="20.5" y="104.5" text-anchor="middle">1</text>
<text class="fig-text" x="44.5" y="104.5" text-anchor="middle">1</text>
<text class="fig-note" x="68.5" y="104.5" text-anchor="middle">0</text>
<text class="fig-text" x="92" y="80.5" text-anchor="middle">×</text>
<rect class="onevalue-k" x="104.5" y="40.5" width="24" height="24"/><rect class="onevalue-k" x="128.5" y="40.5" width="24" height="24"/><rect class="onevalue-k" x="152.5" y="40.5" width="24" height="24"/><rect class="onevalue-k" x="104.5" y="64.5" width="24" height="24"/><rect class="onevalue-k" x="128.5" y="64.5" width="24" height="24"/><rect class="onevalue-k" x="152.5" y="64.5" width="24" height="24"/><rect class="onevalue-k" x="104.5" y="88.5" width="24" height="24"/><rect class="onevalue-k" x="128.5" y="88.5" width="24" height="24"/><rect class="onevalue-k" x="152.5" y="88.5" width="24" height="24"/>
<text class="fig-text" x="116.5" y="56.5" text-anchor="middle">−1</text>
<text class="fig-text" x="140.5" y="56.5" text-anchor="middle">1</text>
<text class="fig-text" x="164.5" y="56.5" text-anchor="middle">−1</text>
<text class="fig-text" x="116.5" y="80.5" text-anchor="middle">−1</text>
<text class="fig-text" x="140.5" y="80.5" text-anchor="middle">1</text>
<text class="fig-text" x="164.5" y="80.5" text-anchor="middle">−1</text>
<text class="fig-text" x="116.5" y="104.5" text-anchor="middle">−1</text>
<text class="fig-text" x="140.5" y="104.5" text-anchor="middle">1</text>
<text class="fig-text" x="164.5" y="104.5" text-anchor="middle">−1</text>
<text class="fig-text" x="188" y="80.5" text-anchor="middle">=</text>
<g data-count="9"><rect class="onevalue-cell" x="200.5" y="40.5" width="24" height="24" data-item/><rect class="onevalue-cell" x="224.5" y="40.5" width="24" height="24" data-item/><rect class="onevalue-cell" x="248.5" y="40.5" width="24" height="24" data-item/><rect class="onevalue-cell" x="200.5" y="64.5" width="24" height="24" data-item/><rect class="onevalue-cell" x="224.5" y="64.5" width="24" height="24" data-item/><rect class="onevalue-cell" x="248.5" y="64.5" width="24" height="24" data-item/><rect class="onevalue-cell" x="200.5" y="88.5" width="24" height="24" data-item/><rect class="onevalue-cell" x="224.5" y="88.5" width="24" height="24" data-item/><rect class="onevalue-cell" x="248.5" y="88.5" width="24" height="24" data-item/></g>
<text class="fig-note" x="212.5" y="56.5" text-anchor="middle">0</text>
<text class="fig-note" x="236.5" y="56.5" text-anchor="middle">0</text>
<text class="fig-note" x="260.5" y="56.5" text-anchor="middle">0</text>
<text class="fig-note" x="212.5" y="80.5" text-anchor="middle">0</text>
<text class="fig-note" x="236.5" y="80.5" text-anchor="middle">0</text>
<text class="fig-text" x="260.5" y="80.5" text-anchor="middle">−1</text>
<text class="fig-text" x="212.5" y="104.5" text-anchor="middle">−1</text>
<text class="fig-text" x="236.5" y="104.5" text-anchor="middle">1</text>
<text class="fig-note" x="260.5" y="104.5" text-anchor="middle">0</text>
<text class="fig-note" x="286" y="56.5" text-anchor="middle">0</text>
<text class="fig-note" x="286" y="80.5" text-anchor="middle">−1</text>
<text class="fig-note" x="286" y="104.5" text-anchor="middle">0</text>
<text class="fig-note" x="286" y="30" text-anchor="middle">sum</text>
<text class="fig-note" x="176" y="136" text-anchor="end">total</text><text class="fig-text" x="264" y="136" text-anchor="end">0 − 1 + 0 =</text>
<rect class="onevalue-out" x="270.5" y="118.5" width="24" height="24"/><text class="fig-text" x="283" y="135" text-anchor="middle">−1</text>
</svg>
```

```html figure=map2
<svg viewBox="0 0 300 176" role="img" aria-label="Left: the 6 by 6 image, with a vertical line of three 1s in column 4, rows 3 to 5 (counting from 0), highlighted, and the 3 by 3 window around it outlined. Right: filter 2's full feature map, rows minus 1, minus 1, minus 1, minus 1; minus 1, minus 1, minus 2, 1; minus 1, minus 1, minus 2, 1; minus 1, 0, minus 4, 3. The 3 at the bottom right, from that window, is highlighted, and the two 1s above it are lightly tinted.">
<style>.map2-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .map2-one { fill: var(--muted); fill-opacity: 0.22; stroke: var(--muted); stroke-opacity: 0.6; } .map2-line { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1.5; } .map2-win { fill: none; stroke: var(--accent); stroke-width: 1.5; } .map2-pos { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); } .map2-top { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1.5; }</style>
<text class="fig-text" x="8" y="18">image</text>
<g data-count="36"><rect class="map2-one" x="8.5" y="28.5" width="20" height="20" data-item/><rect class="map2-cell" x="28.5" y="28.5" width="20" height="20" data-item/><rect class="map2-cell" x="48.5" y="28.5" width="20" height="20" data-item/><rect class="map2-cell" x="68.5" y="28.5" width="20" height="20" data-item/><rect class="map2-cell" x="88.5" y="28.5" width="20" height="20" data-item/><rect class="map2-one" x="108.5" y="28.5" width="20" height="20" data-item/><rect class="map2-cell" x="8.5" y="48.5" width="20" height="20" data-item/><rect class="map2-one" x="28.5" y="48.5" width="20" height="20" data-item/><rect class="map2-cell" x="48.5" y="48.5" width="20" height="20" data-item/><rect class="map2-cell" x="68.5" y="48.5" width="20" height="20" data-item/><rect class="map2-one" x="88.5" y="48.5" width="20" height="20" data-item/><rect class="map2-cell" x="108.5" y="48.5" width="20" height="20" data-item/><rect class="map2-cell" x="8.5" y="68.5" width="20" height="20" data-item/><rect class="map2-cell" x="28.5" y="68.5" width="20" height="20" data-item/><rect class="map2-one" x="48.5" y="68.5" width="20" height="20" data-item/><rect class="map2-one" x="68.5" y="68.5" width="20" height="20" data-item/><rect class="map2-cell" x="88.5" y="68.5" width="20" height="20" data-item/><rect class="map2-cell" x="108.5" y="68.5" width="20" height="20" data-item/><rect class="map2-one" x="8.5" y="88.5" width="20" height="20" data-item/><rect class="map2-cell" x="28.5" y="88.5" width="20" height="20" data-item/><rect class="map2-cell" x="48.5" y="88.5" width="20" height="20" data-item/><rect class="map2-cell" x="68.5" y="88.5" width="20" height="20" data-item/><rect class="map2-line" x="88.5" y="88.5" width="20" height="20" data-item/><rect class="map2-cell" x="108.5" y="88.5" width="20" height="20" data-item/><rect class="map2-cell" x="8.5" y="108.5" width="20" height="20" data-item/><rect class="map2-one" x="28.5" y="108.5" width="20" height="20" data-item/><rect class="map2-cell" x="48.5" y="108.5" width="20" height="20" data-item/><rect class="map2-cell" x="68.5" y="108.5" width="20" height="20" data-item/><rect class="map2-line" x="88.5" y="108.5" width="20" height="20" data-item/><rect class="map2-cell" x="108.5" y="108.5" width="20" height="20" data-item/><rect class="map2-cell" x="8.5" y="128.5" width="20" height="20" data-item/><rect class="map2-cell" x="28.5" y="128.5" width="20" height="20" data-item/><rect class="map2-one" x="48.5" y="128.5" width="20" height="20" data-item/><rect class="map2-cell" x="68.5" y="128.5" width="20" height="20" data-item/><rect class="map2-line" x="88.5" y="128.5" width="20" height="20" data-item/><rect class="map2-cell" x="108.5" y="128.5" width="20" height="20" data-item/></g>
<text class="fig-text" x="18.5" y="42.5" text-anchor="middle">1</text>
<text class="fig-note" x="38.5" y="42.5" text-anchor="middle">0</text>
<text class="fig-note" x="58.5" y="42.5" text-anchor="middle">0</text>
<text class="fig-note" x="78.5" y="42.5" text-anchor="middle">0</text>
<text class="fig-note" x="98.5" y="42.5" text-anchor="middle">0</text>
<text class="fig-text" x="118.5" y="42.5" text-anchor="middle">1</text>
<text class="fig-note" x="18.5" y="62.5" text-anchor="middle">0</text>
<text class="fig-text" x="38.5" y="62.5" text-anchor="middle">1</text>
<text class="fig-note" x="58.5" y="62.5" text-anchor="middle">0</text>
<text class="fig-note" x="78.5" y="62.5" text-anchor="middle">0</text>
<text class="fig-text" x="98.5" y="62.5" text-anchor="middle">1</text>
<text class="fig-note" x="118.5" y="62.5" text-anchor="middle">0</text>
<text class="fig-note" x="18.5" y="82.5" text-anchor="middle">0</text>
<text class="fig-note" x="38.5" y="82.5" text-anchor="middle">0</text>
<text class="fig-text" x="58.5" y="82.5" text-anchor="middle">1</text>
<text class="fig-text" x="78.5" y="82.5" text-anchor="middle">1</text>
<text class="fig-note" x="98.5" y="82.5" text-anchor="middle">0</text>
<text class="fig-note" x="118.5" y="82.5" text-anchor="middle">0</text>
<text class="fig-text" x="18.5" y="102.5" text-anchor="middle">1</text>
<text class="fig-note" x="38.5" y="102.5" text-anchor="middle">0</text>
<text class="fig-note" x="58.5" y="102.5" text-anchor="middle">0</text>
<text class="fig-note" x="78.5" y="102.5" text-anchor="middle">0</text>
<text class="fig-text" x="98.5" y="102.5" text-anchor="middle">1</text>
<text class="fig-note" x="118.5" y="102.5" text-anchor="middle">0</text>
<text class="fig-note" x="18.5" y="122.5" text-anchor="middle">0</text>
<text class="fig-text" x="38.5" y="122.5" text-anchor="middle">1</text>
<text class="fig-note" x="58.5" y="122.5" text-anchor="middle">0</text>
<text class="fig-note" x="78.5" y="122.5" text-anchor="middle">0</text>
<text class="fig-text" x="98.5" y="122.5" text-anchor="middle">1</text>
<text class="fig-note" x="118.5" y="122.5" text-anchor="middle">0</text>
<text class="fig-note" x="18.5" y="142.5" text-anchor="middle">0</text>
<text class="fig-note" x="38.5" y="142.5" text-anchor="middle">0</text>
<text class="fig-text" x="58.5" y="142.5" text-anchor="middle">1</text>
<text class="fig-note" x="78.5" y="142.5" text-anchor="middle">0</text>
<text class="fig-text" x="98.5" y="142.5" text-anchor="middle">1</text>
<text class="fig-note" x="118.5" y="142.5" text-anchor="middle">0</text>
<rect class="map2-win" x="68.5" y="88.5" width="60" height="60"/>
<text class="fig-note" x="98" y="168" text-anchor="middle">vertical line</text>
<text class="fig-text" x="180" y="26">filter 2 map</text>
<g data-count="16"><rect class="map2-cell" x="180.5" y="36.5" width="28" height="28" data-item/><rect class="map2-cell" x="208.5" y="36.5" width="28" height="28" data-item/><rect class="map2-cell" x="236.5" y="36.5" width="28" height="28" data-item/><rect class="map2-cell" x="264.5" y="36.5" width="28" height="28" data-item/><rect class="map2-cell" x="180.5" y="64.5" width="28" height="28" data-item/><rect class="map2-cell" x="208.5" y="64.5" width="28" height="28" data-item/><rect class="map2-cell" x="236.5" y="64.5" width="28" height="28" data-item/><rect class="map2-pos" x="264.5" y="64.5" width="28" height="28" data-item/><rect class="map2-cell" x="180.5" y="92.5" width="28" height="28" data-item/><rect class="map2-cell" x="208.5" y="92.5" width="28" height="28" data-item/><rect class="map2-cell" x="236.5" y="92.5" width="28" height="28" data-item/><rect class="map2-pos" x="264.5" y="92.5" width="28" height="28" data-item/><rect class="map2-cell" x="180.5" y="120.5" width="28" height="28" data-item/><rect class="map2-cell" x="208.5" y="120.5" width="28" height="28" data-item/><rect class="map2-cell" x="236.5" y="120.5" width="28" height="28" data-item/><rect class="map2-top" x="264.5" y="120.5" width="28" height="28" data-item/></g>
<text class="fig-note" x="194.5" y="54.5" text-anchor="middle">−1</text>
<text class="fig-note" x="222.5" y="54.5" text-anchor="middle">−1</text>
<text class="fig-note" x="250.5" y="54.5" text-anchor="middle">−1</text>
<text class="fig-note" x="278.5" y="54.5" text-anchor="middle">−1</text>
<text class="fig-note" x="194.5" y="82.5" text-anchor="middle">−1</text>
<text class="fig-note" x="222.5" y="82.5" text-anchor="middle">−1</text>
<text class="fig-note" x="250.5" y="82.5" text-anchor="middle">−2</text>
<text class="fig-text" x="278.5" y="82.5" text-anchor="middle">1</text>
<text class="fig-note" x="194.5" y="110.5" text-anchor="middle">−1</text>
<text class="fig-note" x="222.5" y="110.5" text-anchor="middle">−1</text>
<text class="fig-note" x="250.5" y="110.5" text-anchor="middle">−2</text>
<text class="fig-text" x="278.5" y="110.5" text-anchor="middle">1</text>
<text class="fig-note" x="194.5" y="138.5" text-anchor="middle">−1</text>
<text class="fig-note" x="222.5" y="138.5" text-anchor="middle">0</text>
<text class="fig-note" x="250.5" y="138.5" text-anchor="middle">−4</text>
<text class="fig-text" x="278.5" y="138.5" text-anchor="middle">3</text>
<text class="fig-note" x="236" y="168" text-anchor="middle">3: the whole line</text>
</svg>
```

```html figure=diagonal
<svg viewBox="0 0 300 162" role="img" aria-label="Left: the 6 by 6 image, with two diagonals of three 1s highlighted, one in rows 0 to 2 and one in rows 3 to 5, both in columns 0 to 2 (counting from 0), each inside an outlined window. Middle: filter 1, 1 on its diagonal and minus 1 elsewhere. Right: filter 1's feature map, rows 3, minus 1, minus 3, minus 1; minus 3, 1, 0, minus 3; minus 3, minus 3, 0, 1; 3, minus 2, minus 2, minus 1. The top left 3 and the bottom left 3 are highlighted.">
<style>.diagonal-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .diagonal-one { fill: var(--muted); fill-opacity: 0.22; stroke: var(--muted); stroke-opacity: 0.6; } .diagonal-d { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1.5; } .diagonal-win { fill: none; stroke: var(--accent); stroke-width: 1.5; } .diagonal-k { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .diagonal-top { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1.5; }</style>
<defs><marker id="diagonal-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-text" x="8" y="18">image</text>
<g data-count="36"><rect class="diagonal-d" x="8.5" y="28.5" width="18" height="18" data-item/><rect class="diagonal-cell" x="26.5" y="28.5" width="18" height="18" data-item/><rect class="diagonal-cell" x="44.5" y="28.5" width="18" height="18" data-item/><rect class="diagonal-cell" x="62.5" y="28.5" width="18" height="18" data-item/><rect class="diagonal-cell" x="80.5" y="28.5" width="18" height="18" data-item/><rect class="diagonal-one" x="98.5" y="28.5" width="18" height="18" data-item/><rect class="diagonal-cell" x="8.5" y="46.5" width="18" height="18" data-item/><rect class="diagonal-d" x="26.5" y="46.5" width="18" height="18" data-item/><rect class="diagonal-cell" x="44.5" y="46.5" width="18" height="18" data-item/><rect class="diagonal-cell" x="62.5" y="46.5" width="18" height="18" data-item/><rect class="diagonal-one" x="80.5" y="46.5" width="18" height="18" data-item/><rect class="diagonal-cell" x="98.5" y="46.5" width="18" height="18" data-item/><rect class="diagonal-cell" x="8.5" y="64.5" width="18" height="18" data-item/><rect class="diagonal-cell" x="26.5" y="64.5" width="18" height="18" data-item/><rect class="diagonal-d" x="44.5" y="64.5" width="18" height="18" data-item/><rect class="diagonal-one" x="62.5" y="64.5" width="18" height="18" data-item/><rect class="diagonal-cell" x="80.5" y="64.5" width="18" height="18" data-item/><rect class="diagonal-cell" x="98.5" y="64.5" width="18" height="18" data-item/><rect class="diagonal-d" x="8.5" y="82.5" width="18" height="18" data-item/><rect class="diagonal-cell" x="26.5" y="82.5" width="18" height="18" data-item/><rect class="diagonal-cell" x="44.5" y="82.5" width="18" height="18" data-item/><rect class="diagonal-cell" x="62.5" y="82.5" width="18" height="18" data-item/><rect class="diagonal-one" x="80.5" y="82.5" width="18" height="18" data-item/><rect class="diagonal-cell" x="98.5" y="82.5" width="18" height="18" data-item/><rect class="diagonal-cell" x="8.5" y="100.5" width="18" height="18" data-item/><rect class="diagonal-d" x="26.5" y="100.5" width="18" height="18" data-item/><rect class="diagonal-cell" x="44.5" y="100.5" width="18" height="18" data-item/><rect class="diagonal-cell" x="62.5" y="100.5" width="18" height="18" data-item/><rect class="diagonal-one" x="80.5" y="100.5" width="18" height="18" data-item/><rect class="diagonal-cell" x="98.5" y="100.5" width="18" height="18" data-item/><rect class="diagonal-cell" x="8.5" y="118.5" width="18" height="18" data-item/><rect class="diagonal-cell" x="26.5" y="118.5" width="18" height="18" data-item/><rect class="diagonal-d" x="44.5" y="118.5" width="18" height="18" data-item/><rect class="diagonal-cell" x="62.5" y="118.5" width="18" height="18" data-item/><rect class="diagonal-one" x="80.5" y="118.5" width="18" height="18" data-item/><rect class="diagonal-cell" x="98.5" y="118.5" width="18" height="18" data-item/></g>
<text class="fig-text" x="17.5" y="41.5" text-anchor="middle">1</text>
<text class="fig-note" x="35.5" y="41.5" text-anchor="middle">0</text>
<text class="fig-note" x="53.5" y="41.5" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="41.5" text-anchor="middle">0</text>
<text class="fig-note" x="89.5" y="41.5" text-anchor="middle">0</text>
<text class="fig-text" x="107.5" y="41.5" text-anchor="middle">1</text>
<text class="fig-note" x="17.5" y="59.5" text-anchor="middle">0</text>
<text class="fig-text" x="35.5" y="59.5" text-anchor="middle">1</text>
<text class="fig-note" x="53.5" y="59.5" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="59.5" text-anchor="middle">0</text>
<text class="fig-text" x="89.5" y="59.5" text-anchor="middle">1</text>
<text class="fig-note" x="107.5" y="59.5" text-anchor="middle">0</text>
<text class="fig-note" x="17.5" y="77.5" text-anchor="middle">0</text>
<text class="fig-note" x="35.5" y="77.5" text-anchor="middle">0</text>
<text class="fig-text" x="53.5" y="77.5" text-anchor="middle">1</text>
<text class="fig-text" x="71.5" y="77.5" text-anchor="middle">1</text>
<text class="fig-note" x="89.5" y="77.5" text-anchor="middle">0</text>
<text class="fig-note" x="107.5" y="77.5" text-anchor="middle">0</text>
<text class="fig-text" x="17.5" y="95.5" text-anchor="middle">1</text>
<text class="fig-note" x="35.5" y="95.5" text-anchor="middle">0</text>
<text class="fig-note" x="53.5" y="95.5" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="95.5" text-anchor="middle">0</text>
<text class="fig-text" x="89.5" y="95.5" text-anchor="middle">1</text>
<text class="fig-note" x="107.5" y="95.5" text-anchor="middle">0</text>
<text class="fig-note" x="17.5" y="113.5" text-anchor="middle">0</text>
<text class="fig-text" x="35.5" y="113.5" text-anchor="middle">1</text>
<text class="fig-note" x="53.5" y="113.5" text-anchor="middle">0</text>
<text class="fig-note" x="71.5" y="113.5" text-anchor="middle">0</text>
<text class="fig-text" x="89.5" y="113.5" text-anchor="middle">1</text>
<text class="fig-note" x="107.5" y="113.5" text-anchor="middle">0</text>
<text class="fig-note" x="17.5" y="131.5" text-anchor="middle">0</text>
<text class="fig-note" x="35.5" y="131.5" text-anchor="middle">0</text>
<text class="fig-text" x="53.5" y="131.5" text-anchor="middle">1</text>
<text class="fig-note" x="71.5" y="131.5" text-anchor="middle">0</text>
<text class="fig-text" x="89.5" y="131.5" text-anchor="middle">1</text>
<text class="fig-note" x="107.5" y="131.5" text-anchor="middle">0</text>
<rect class="diagonal-win" x="8.5" y="28.5" width="54" height="54"/><rect class="diagonal-win" x="8.5" y="82.5" width="54" height="54"/>
<text class="fig-text" x="130" y="26">filter 1</text>
<rect class="diagonal-k" x="130.5" y="34.5" width="18" height="18"/><rect class="diagonal-k" x="148.5" y="34.5" width="18" height="18"/><rect class="diagonal-k" x="166.5" y="34.5" width="18" height="18"/><rect class="diagonal-k" x="130.5" y="52.5" width="18" height="18"/><rect class="diagonal-k" x="148.5" y="52.5" width="18" height="18"/><rect class="diagonal-k" x="166.5" y="52.5" width="18" height="18"/><rect class="diagonal-k" x="130.5" y="70.5" width="18" height="18"/><rect class="diagonal-k" x="148.5" y="70.5" width="18" height="18"/><rect class="diagonal-k" x="166.5" y="70.5" width="18" height="18"/>
<text class="fig-text" x="139.5" y="47.5" text-anchor="middle">1</text>
<text class="fig-note" x="157.5" y="47.5" text-anchor="middle">−1</text>
<text class="fig-note" x="175.5" y="47.5" text-anchor="middle">−1</text>
<text class="fig-note" x="139.5" y="65.5" text-anchor="middle">−1</text>
<text class="fig-text" x="157.5" y="65.5" text-anchor="middle">1</text>
<text class="fig-note" x="175.5" y="65.5" text-anchor="middle">−1</text>
<text class="fig-note" x="139.5" y="83.5" text-anchor="middle">−1</text>
<text class="fig-note" x="157.5" y="83.5" text-anchor="middle">−1</text>
<text class="fig-text" x="175.5" y="83.5" text-anchor="middle">1</text>
<path class="fig-line" d="M124 110.5 H190" marker-end="url(#diagonal-arrow)"/>
<text class="fig-text" x="196" y="30">filter 1 map</text>
<g data-count="16"><rect class="diagonal-top" x="196.5" y="40.5" width="24" height="24" data-item/><rect class="diagonal-cell" x="220.5" y="40.5" width="24" height="24" data-item/><rect class="diagonal-cell" x="244.5" y="40.5" width="24" height="24" data-item/><rect class="diagonal-cell" x="268.5" y="40.5" width="24" height="24" data-item/><rect class="diagonal-cell" x="196.5" y="64.5" width="24" height="24" data-item/><rect class="diagonal-cell" x="220.5" y="64.5" width="24" height="24" data-item/><rect class="diagonal-cell" x="244.5" y="64.5" width="24" height="24" data-item/><rect class="diagonal-cell" x="268.5" y="64.5" width="24" height="24" data-item/><rect class="diagonal-cell" x="196.5" y="88.5" width="24" height="24" data-item/><rect class="diagonal-cell" x="220.5" y="88.5" width="24" height="24" data-item/><rect class="diagonal-cell" x="244.5" y="88.5" width="24" height="24" data-item/><rect class="diagonal-cell" x="268.5" y="88.5" width="24" height="24" data-item/><rect class="diagonal-top" x="196.5" y="112.5" width="24" height="24" data-item/><rect class="diagonal-cell" x="220.5" y="112.5" width="24" height="24" data-item/><rect class="diagonal-cell" x="244.5" y="112.5" width="24" height="24" data-item/><rect class="diagonal-cell" x="268.5" y="112.5" width="24" height="24" data-item/></g>
<text class="fig-text" x="208.5" y="56.5" text-anchor="middle">3</text>
<text class="fig-note" x="232.5" y="56.5" text-anchor="middle">−1</text>
<text class="fig-note" x="256.5" y="56.5" text-anchor="middle">−3</text>
<text class="fig-note" x="280.5" y="56.5" text-anchor="middle">−1</text>
<text class="fig-note" x="208.5" y="80.5" text-anchor="middle">−3</text>
<text class="fig-note" x="232.5" y="80.5" text-anchor="middle">1</text>
<text class="fig-note" x="256.5" y="80.5" text-anchor="middle">0</text>
<text class="fig-note" x="280.5" y="80.5" text-anchor="middle">−3</text>
<text class="fig-note" x="208.5" y="104.5" text-anchor="middle">−3</text>
<text class="fig-note" x="232.5" y="104.5" text-anchor="middle">−3</text>
<text class="fig-note" x="256.5" y="104.5" text-anchor="middle">0</text>
<text class="fig-note" x="280.5" y="104.5" text-anchor="middle">1</text>
<text class="fig-text" x="208.5" y="128.5" text-anchor="middle">3</text>
<text class="fig-note" x="232.5" y="128.5" text-anchor="middle">−2</text>
<text class="fig-note" x="256.5" y="128.5" text-anchor="middle">−2</text>
<text class="fig-note" x="280.5" y="128.5" text-anchor="middle">−1</text>
<text class="fig-note" x="62" y="154" text-anchor="middle">the same diagonal</text>
<text class="fig-note" x="244" y="154" text-anchor="middle">3 both times</text>
</svg>
```

```html figure=edges
<svg viewBox="0 0 300 306" role="img" aria-label="Top: the kernel with rows minus 1 minus 1 minus 1, 0 0 0, 1 1 1. First row: an image whose left three columns are 3 and right two are 0, a vertical edge; the kernel gives a 3 by 3 map of all 0s. Second row: an image whose top three rows are 3 and bottom two are 0, a horizontal edge; the kernel gives a map with a row of 0s and then two rows of minus 9, highlighted.">
<style>.edges-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .edges-hi { fill: var(--muted); fill-opacity: 0.22; stroke: var(--muted); stroke-opacity: 0.6; } .edges-k { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .edges-found { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1.5; }</style>
<defs><marker id="edges-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-text" x="8" y="16">kernel</text>
<rect class="edges-k" x="8.5" y="24.5" width="18" height="18"/><rect class="edges-k" x="26.5" y="24.5" width="18" height="18"/><rect class="edges-k" x="44.5" y="24.5" width="18" height="18"/><rect class="edges-k" x="8.5" y="42.5" width="18" height="18"/><rect class="edges-k" x="26.5" y="42.5" width="18" height="18"/><rect class="edges-k" x="44.5" y="42.5" width="18" height="18"/><rect class="edges-k" x="8.5" y="60.5" width="18" height="18"/><rect class="edges-k" x="26.5" y="60.5" width="18" height="18"/><rect class="edges-k" x="44.5" y="60.5" width="18" height="18"/>
<text class="fig-text" x="17.5" y="37.5" text-anchor="middle">−1</text>
<text class="fig-text" x="35.5" y="37.5" text-anchor="middle">−1</text>
<text class="fig-text" x="53.5" y="37.5" text-anchor="middle">−1</text>
<text class="fig-note" x="17.5" y="55.5" text-anchor="middle">0</text>
<text class="fig-note" x="35.5" y="55.5" text-anchor="middle">0</text>
<text class="fig-note" x="53.5" y="55.5" text-anchor="middle">0</text>
<text class="fig-text" x="17.5" y="73.5" text-anchor="middle">1</text>
<text class="fig-text" x="35.5" y="73.5" text-anchor="middle">1</text>
<text class="fig-text" x="53.5" y="73.5" text-anchor="middle">1</text>
<text class="fig-note" x="74" y="44">bottom row minus</text><text class="fig-note" x="74" y="58">top row</text>
<text class="fig-text" x="8" y="100">vertical edge</text>
<g data-count="25"><rect class="edges-hi" x="8.5" y="108.5" width="16" height="16" data-item/><rect class="edges-hi" x="24.5" y="108.5" width="16" height="16" data-item/><rect class="edges-hi" x="40.5" y="108.5" width="16" height="16" data-item/><rect class="edges-cell" x="56.5" y="108.5" width="16" height="16" data-item/><rect class="edges-cell" x="72.5" y="108.5" width="16" height="16" data-item/><rect class="edges-hi" x="8.5" y="124.5" width="16" height="16" data-item/><rect class="edges-hi" x="24.5" y="124.5" width="16" height="16" data-item/><rect class="edges-hi" x="40.5" y="124.5" width="16" height="16" data-item/><rect class="edges-cell" x="56.5" y="124.5" width="16" height="16" data-item/><rect class="edges-cell" x="72.5" y="124.5" width="16" height="16" data-item/><rect class="edges-hi" x="8.5" y="140.5" width="16" height="16" data-item/><rect class="edges-hi" x="24.5" y="140.5" width="16" height="16" data-item/><rect class="edges-hi" x="40.5" y="140.5" width="16" height="16" data-item/><rect class="edges-cell" x="56.5" y="140.5" width="16" height="16" data-item/><rect class="edges-cell" x="72.5" y="140.5" width="16" height="16" data-item/><rect class="edges-hi" x="8.5" y="156.5" width="16" height="16" data-item/><rect class="edges-hi" x="24.5" y="156.5" width="16" height="16" data-item/><rect class="edges-hi" x="40.5" y="156.5" width="16" height="16" data-item/><rect class="edges-cell" x="56.5" y="156.5" width="16" height="16" data-item/><rect class="edges-cell" x="72.5" y="156.5" width="16" height="16" data-item/><rect class="edges-hi" x="8.5" y="172.5" width="16" height="16" data-item/><rect class="edges-hi" x="24.5" y="172.5" width="16" height="16" data-item/><rect class="edges-hi" x="40.5" y="172.5" width="16" height="16" data-item/><rect class="edges-cell" x="56.5" y="172.5" width="16" height="16" data-item/><rect class="edges-cell" x="72.5" y="172.5" width="16" height="16" data-item/></g>
<text class="fig-text" x="16.5" y="120.5" text-anchor="middle">3</text>
<text class="fig-text" x="32.5" y="120.5" text-anchor="middle">3</text>
<text class="fig-text" x="48.5" y="120.5" text-anchor="middle">3</text>
<text class="fig-note" x="64.5" y="120.5" text-anchor="middle">0</text>
<text class="fig-note" x="80.5" y="120.5" text-anchor="middle">0</text>
<text class="fig-text" x="16.5" y="136.5" text-anchor="middle">3</text>
<text class="fig-text" x="32.5" y="136.5" text-anchor="middle">3</text>
<text class="fig-text" x="48.5" y="136.5" text-anchor="middle">3</text>
<text class="fig-note" x="64.5" y="136.5" text-anchor="middle">0</text>
<text class="fig-note" x="80.5" y="136.5" text-anchor="middle">0</text>
<text class="fig-text" x="16.5" y="152.5" text-anchor="middle">3</text>
<text class="fig-text" x="32.5" y="152.5" text-anchor="middle">3</text>
<text class="fig-text" x="48.5" y="152.5" text-anchor="middle">3</text>
<text class="fig-note" x="64.5" y="152.5" text-anchor="middle">0</text>
<text class="fig-note" x="80.5" y="152.5" text-anchor="middle">0</text>
<text class="fig-text" x="16.5" y="168.5" text-anchor="middle">3</text>
<text class="fig-text" x="32.5" y="168.5" text-anchor="middle">3</text>
<text class="fig-text" x="48.5" y="168.5" text-anchor="middle">3</text>
<text class="fig-note" x="64.5" y="168.5" text-anchor="middle">0</text>
<text class="fig-note" x="80.5" y="168.5" text-anchor="middle">0</text>
<text class="fig-text" x="16.5" y="184.5" text-anchor="middle">3</text>
<text class="fig-text" x="32.5" y="184.5" text-anchor="middle">3</text>
<text class="fig-text" x="48.5" y="184.5" text-anchor="middle">3</text>
<text class="fig-note" x="64.5" y="184.5" text-anchor="middle">0</text>
<text class="fig-note" x="80.5" y="184.5" text-anchor="middle">0</text>
<path class="fig-line" d="M96 148.5 H196" marker-end="url(#edges-arrow)"/>
<text class="fig-note" x="146" y="140" text-anchor="middle">all 0</text>
<g data-count="9"><rect class="edges-cell" x="204.5" y="112.5" width="24" height="24" data-item/><rect class="edges-cell" x="228.5" y="112.5" width="24" height="24" data-item/><rect class="edges-cell" x="252.5" y="112.5" width="24" height="24" data-item/><rect class="edges-cell" x="204.5" y="136.5" width="24" height="24" data-item/><rect class="edges-cell" x="228.5" y="136.5" width="24" height="24" data-item/><rect class="edges-cell" x="252.5" y="136.5" width="24" height="24" data-item/><rect class="edges-cell" x="204.5" y="160.5" width="24" height="24" data-item/><rect class="edges-cell" x="228.5" y="160.5" width="24" height="24" data-item/><rect class="edges-cell" x="252.5" y="160.5" width="24" height="24" data-item/></g>
<text class="fig-note" x="216.5" y="128.5" text-anchor="middle">0</text>
<text class="fig-note" x="240.5" y="128.5" text-anchor="middle">0</text>
<text class="fig-note" x="264.5" y="128.5" text-anchor="middle">0</text>
<text class="fig-note" x="216.5" y="152.5" text-anchor="middle">0</text>
<text class="fig-note" x="240.5" y="152.5" text-anchor="middle">0</text>
<text class="fig-note" x="264.5" y="152.5" text-anchor="middle">0</text>
<text class="fig-note" x="216.5" y="176.5" text-anchor="middle">0</text>
<text class="fig-note" x="240.5" y="176.5" text-anchor="middle">0</text>
<text class="fig-note" x="264.5" y="176.5" text-anchor="middle">0</text>
<text class="fig-text" x="8" y="206">horizontal edge</text>
<g data-count="25"><rect class="edges-hi" x="8.5" y="214.5" width="16" height="16" data-item/><rect class="edges-hi" x="24.5" y="214.5" width="16" height="16" data-item/><rect class="edges-hi" x="40.5" y="214.5" width="16" height="16" data-item/><rect class="edges-hi" x="56.5" y="214.5" width="16" height="16" data-item/><rect class="edges-hi" x="72.5" y="214.5" width="16" height="16" data-item/><rect class="edges-hi" x="8.5" y="230.5" width="16" height="16" data-item/><rect class="edges-hi" x="24.5" y="230.5" width="16" height="16" data-item/><rect class="edges-hi" x="40.5" y="230.5" width="16" height="16" data-item/><rect class="edges-hi" x="56.5" y="230.5" width="16" height="16" data-item/><rect class="edges-hi" x="72.5" y="230.5" width="16" height="16" data-item/><rect class="edges-hi" x="8.5" y="246.5" width="16" height="16" data-item/><rect class="edges-hi" x="24.5" y="246.5" width="16" height="16" data-item/><rect class="edges-hi" x="40.5" y="246.5" width="16" height="16" data-item/><rect class="edges-hi" x="56.5" y="246.5" width="16" height="16" data-item/><rect class="edges-hi" x="72.5" y="246.5" width="16" height="16" data-item/><rect class="edges-cell" x="8.5" y="262.5" width="16" height="16" data-item/><rect class="edges-cell" x="24.5" y="262.5" width="16" height="16" data-item/><rect class="edges-cell" x="40.5" y="262.5" width="16" height="16" data-item/><rect class="edges-cell" x="56.5" y="262.5" width="16" height="16" data-item/><rect class="edges-cell" x="72.5" y="262.5" width="16" height="16" data-item/><rect class="edges-cell" x="8.5" y="278.5" width="16" height="16" data-item/><rect class="edges-cell" x="24.5" y="278.5" width="16" height="16" data-item/><rect class="edges-cell" x="40.5" y="278.5" width="16" height="16" data-item/><rect class="edges-cell" x="56.5" y="278.5" width="16" height="16" data-item/><rect class="edges-cell" x="72.5" y="278.5" width="16" height="16" data-item/></g>
<text class="fig-text" x="16.5" y="226.5" text-anchor="middle">3</text>
<text class="fig-text" x="32.5" y="226.5" text-anchor="middle">3</text>
<text class="fig-text" x="48.5" y="226.5" text-anchor="middle">3</text>
<text class="fig-text" x="64.5" y="226.5" text-anchor="middle">3</text>
<text class="fig-text" x="80.5" y="226.5" text-anchor="middle">3</text>
<text class="fig-text" x="16.5" y="242.5" text-anchor="middle">3</text>
<text class="fig-text" x="32.5" y="242.5" text-anchor="middle">3</text>
<text class="fig-text" x="48.5" y="242.5" text-anchor="middle">3</text>
<text class="fig-text" x="64.5" y="242.5" text-anchor="middle">3</text>
<text class="fig-text" x="80.5" y="242.5" text-anchor="middle">3</text>
<text class="fig-text" x="16.5" y="258.5" text-anchor="middle">3</text>
<text class="fig-text" x="32.5" y="258.5" text-anchor="middle">3</text>
<text class="fig-text" x="48.5" y="258.5" text-anchor="middle">3</text>
<text class="fig-text" x="64.5" y="258.5" text-anchor="middle">3</text>
<text class="fig-text" x="80.5" y="258.5" text-anchor="middle">3</text>
<text class="fig-note" x="16.5" y="274.5" text-anchor="middle">0</text>
<text class="fig-note" x="32.5" y="274.5" text-anchor="middle">0</text>
<text class="fig-note" x="48.5" y="274.5" text-anchor="middle">0</text>
<text class="fig-note" x="64.5" y="274.5" text-anchor="middle">0</text>
<text class="fig-note" x="80.5" y="274.5" text-anchor="middle">0</text>
<text class="fig-note" x="16.5" y="290.5" text-anchor="middle">0</text>
<text class="fig-note" x="32.5" y="290.5" text-anchor="middle">0</text>
<text class="fig-note" x="48.5" y="290.5" text-anchor="middle">0</text>
<text class="fig-note" x="64.5" y="290.5" text-anchor="middle">0</text>
<text class="fig-note" x="80.5" y="290.5" text-anchor="middle">0</text>
<path class="fig-line" d="M96 254.5 H196" marker-end="url(#edges-arrow)"/>
<text class="fig-note" x="146" y="246" text-anchor="middle">edge found</text>
<g data-count="9"><rect class="edges-cell" x="204.5" y="218.5" width="24" height="24" data-item/><rect class="edges-cell" x="228.5" y="218.5" width="24" height="24" data-item/><rect class="edges-cell" x="252.5" y="218.5" width="24" height="24" data-item/><rect class="edges-found" x="204.5" y="242.5" width="24" height="24" data-item/><rect class="edges-found" x="228.5" y="242.5" width="24" height="24" data-item/><rect class="edges-found" x="252.5" y="242.5" width="24" height="24" data-item/><rect class="edges-found" x="204.5" y="266.5" width="24" height="24" data-item/><rect class="edges-found" x="228.5" y="266.5" width="24" height="24" data-item/><rect class="edges-found" x="252.5" y="266.5" width="24" height="24" data-item/></g>
<text class="fig-note" x="216.5" y="234.5" text-anchor="middle">0</text>
<text class="fig-note" x="240.5" y="234.5" text-anchor="middle">0</text>
<text class="fig-note" x="264.5" y="234.5" text-anchor="middle">0</text>
<text class="fig-text" x="216.5" y="258.5" text-anchor="middle">−9</text>
<text class="fig-text" x="240.5" y="258.5" text-anchor="middle">−9</text>
<text class="fig-text" x="264.5" y="258.5" text-anchor="middle">−9</text>
<text class="fig-text" x="216.5" y="282.5" text-anchor="middle">−9</text>
<text class="fig-text" x="240.5" y="282.5" text-anchor="middle">−9</text>
<text class="fig-text" x="264.5" y="282.5" text-anchor="middle">−9</text>
</svg>
```

```html figure=relupool
<svg viewBox="0 0 300 240" role="img" aria-label="Top left: filter 2's feature map, with its negative cells shaded. An arrow labelled ReLU leads to the same map with every negative value replaced by 0: only the 1, the 1 and the 3 in the last column stay, highlighted. The map is split into four 2 by 2 blocks. Below, max pooling gives 0, 1, 0, 3 and average pooling gives 0, 0.25, 0, 1.">
<style>.relupool-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .relupool-neg { fill: var(--muted); fill-opacity: 0.22; stroke: var(--muted); stroke-opacity: 0.6; } .relupool-pos { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .relupool-split { fill: none; stroke: var(--fg); stroke-width: 2; }</style>
<defs><marker id="relupool-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-note" x="8" y="18">feature map</text>
<g data-count="16"><rect class="relupool-neg" x="8.5" y="28.5" width="24" height="24" data-item/><rect class="relupool-neg" x="32.5" y="28.5" width="24" height="24" data-item/><rect class="relupool-neg" x="56.5" y="28.5" width="24" height="24" data-item/><rect class="relupool-neg" x="80.5" y="28.5" width="24" height="24" data-item/><rect class="relupool-neg" x="8.5" y="52.5" width="24" height="24" data-item/><rect class="relupool-neg" x="32.5" y="52.5" width="24" height="24" data-item/><rect class="relupool-neg" x="56.5" y="52.5" width="24" height="24" data-item/><rect class="relupool-pos" x="80.5" y="52.5" width="24" height="24" data-item/><rect class="relupool-neg" x="8.5" y="76.5" width="24" height="24" data-item/><rect class="relupool-neg" x="32.5" y="76.5" width="24" height="24" data-item/><rect class="relupool-neg" x="56.5" y="76.5" width="24" height="24" data-item/><rect class="relupool-pos" x="80.5" y="76.5" width="24" height="24" data-item/><rect class="relupool-neg" x="8.5" y="100.5" width="24" height="24" data-item/><rect class="relupool-cell" x="32.5" y="100.5" width="24" height="24" data-item/><rect class="relupool-neg" x="56.5" y="100.5" width="24" height="24" data-item/><rect class="relupool-pos" x="80.5" y="100.5" width="24" height="24" data-item/></g>
<text class="fig-text" x="20.5" y="44.5" text-anchor="middle">−1</text>
<text class="fig-text" x="44.5" y="44.5" text-anchor="middle">−1</text>
<text class="fig-text" x="68.5" y="44.5" text-anchor="middle">−1</text>
<text class="fig-text" x="92.5" y="44.5" text-anchor="middle">−1</text>
<text class="fig-text" x="20.5" y="68.5" text-anchor="middle">−1</text>
<text class="fig-text" x="44.5" y="68.5" text-anchor="middle">−1</text>
<text class="fig-text" x="68.5" y="68.5" text-anchor="middle">−2</text>
<text class="fig-text" x="92.5" y="68.5" text-anchor="middle">1</text>
<text class="fig-text" x="20.5" y="92.5" text-anchor="middle">−1</text>
<text class="fig-text" x="44.5" y="92.5" text-anchor="middle">−1</text>
<text class="fig-text" x="68.5" y="92.5" text-anchor="middle">−2</text>
<text class="fig-text" x="92.5" y="92.5" text-anchor="middle">1</text>
<text class="fig-text" x="20.5" y="116.5" text-anchor="middle">−1</text>
<text class="fig-note" x="44.5" y="116.5" text-anchor="middle">0</text>
<text class="fig-text" x="68.5" y="116.5" text-anchor="middle">−4</text>
<text class="fig-text" x="92.5" y="116.5" text-anchor="middle">3</text>
<path class="fig-line" d="M112 76.5 H188" marker-end="url(#relupool-arrow)"/>
<text class="fig-text" x="150" y="68" text-anchor="middle">ReLU</text>
<text class="fig-note" x="150" y="94" text-anchor="middle">max(0, z)</text>
<text class="fig-text" x="196" y="18">after ReLU</text>
<g data-count="16"><rect class="relupool-cell" x="196.5" y="28.5" width="24" height="24" data-item/><rect class="relupool-cell" x="220.5" y="28.5" width="24" height="24" data-item/><rect class="relupool-cell" x="244.5" y="28.5" width="24" height="24" data-item/><rect class="relupool-cell" x="268.5" y="28.5" width="24" height="24" data-item/><rect class="relupool-cell" x="196.5" y="52.5" width="24" height="24" data-item/><rect class="relupool-cell" x="220.5" y="52.5" width="24" height="24" data-item/><rect class="relupool-cell" x="244.5" y="52.5" width="24" height="24" data-item/><rect class="relupool-pos" x="268.5" y="52.5" width="24" height="24" data-item/><rect class="relupool-cell" x="196.5" y="76.5" width="24" height="24" data-item/><rect class="relupool-cell" x="220.5" y="76.5" width="24" height="24" data-item/><rect class="relupool-cell" x="244.5" y="76.5" width="24" height="24" data-item/><rect class="relupool-pos" x="268.5" y="76.5" width="24" height="24" data-item/><rect class="relupool-cell" x="196.5" y="100.5" width="24" height="24" data-item/><rect class="relupool-cell" x="220.5" y="100.5" width="24" height="24" data-item/><rect class="relupool-cell" x="244.5" y="100.5" width="24" height="24" data-item/><rect class="relupool-pos" x="268.5" y="100.5" width="24" height="24" data-item/></g>
<text class="fig-note" x="208.5" y="44.5" text-anchor="middle">0</text>
<text class="fig-note" x="232.5" y="44.5" text-anchor="middle">0</text>
<text class="fig-note" x="256.5" y="44.5" text-anchor="middle">0</text>
<text class="fig-note" x="280.5" y="44.5" text-anchor="middle">0</text>
<text class="fig-note" x="208.5" y="68.5" text-anchor="middle">0</text>
<text class="fig-note" x="232.5" y="68.5" text-anchor="middle">0</text>
<text class="fig-note" x="256.5" y="68.5" text-anchor="middle">0</text>
<text class="fig-text" x="280.5" y="68.5" text-anchor="middle">1</text>
<text class="fig-note" x="208.5" y="92.5" text-anchor="middle">0</text>
<text class="fig-note" x="232.5" y="92.5" text-anchor="middle">0</text>
<text class="fig-note" x="256.5" y="92.5" text-anchor="middle">0</text>
<text class="fig-text" x="280.5" y="92.5" text-anchor="middle">1</text>
<text class="fig-note" x="208.5" y="116.5" text-anchor="middle">0</text>
<text class="fig-note" x="232.5" y="116.5" text-anchor="middle">0</text>
<text class="fig-note" x="256.5" y="116.5" text-anchor="middle">0</text>
<text class="fig-text" x="280.5" y="116.5" text-anchor="middle">3</text>
<path class="relupool-split" d="M244.5 28.5 V124.5 M196.5 76.5 H292.5"/>
<path class="fig-line" d="M232 132 L172 160" marker-end="url(#relupool-arrow)"/>
<path class="fig-line" d="M262 132 L263 160" marker-end="url(#relupool-arrow)"/>
<text class="fig-text" x="130" y="174">max</text>
<g data-count="4"><rect class="relupool-cell" x="130.5" y="180.5" width="28" height="28" data-item/><rect class="relupool-pos" x="158.5" y="180.5" width="28" height="28" data-item/><rect class="relupool-cell" x="130.5" y="208.5" width="28" height="28" data-item/><rect class="relupool-pos" x="158.5" y="208.5" width="28" height="28" data-item/></g>
<text class="fig-note" x="144.5" y="198.5" text-anchor="middle">0</text>
<text class="fig-text" x="172.5" y="198.5" text-anchor="middle">1</text>
<text class="fig-note" x="144.5" y="226.5" text-anchor="middle">0</text>
<text class="fig-text" x="172.5" y="226.5" text-anchor="middle">3</text>
<text class="fig-text" x="236" y="174">average</text>
<g data-count="4"><rect class="relupool-cell" x="236.5" y="180.5" width="28" height="28" data-item/><rect class="relupool-pos" x="264.5" y="180.5" width="28" height="28" data-item/><rect class="relupool-cell" x="236.5" y="208.5" width="28" height="28" data-item/><rect class="relupool-pos" x="264.5" y="208.5" width="28" height="28" data-item/></g>
<text class="fig-note" x="250.5" y="198.5" text-anchor="middle">0</text>
<text class="fig-text" x="278.5" y="198.5" text-anchor="middle">0.25</text>
<text class="fig-note" x="250.5" y="226.5" text-anchor="middle">0</text>
<text class="fig-text" x="278.5" y="226.5" text-anchor="middle">1</text>
<text class="fig-note" x="8" y="194">2 by 2 blocks,</text><text class="fig-note" x="8" y="208">stride 2</text>
</svg>
```

```html figure=overlap
<svg viewBox="0 0 300 206" role="img" aria-label="Left: a 4 by 4 feature map with rows 1 3 2 4, 5 6 8 7, 9 2 1 3, 4 7 5 6. Two 2 by 2 windows are outlined: one at the top left, solid, and the next one at stride 1, dashed, one column to the right, sharing a column with the first. Right: max pooling at stride 2 gives a 2 by 2 result, 6 8, 9 6. At stride 1 it gives a 3 by 3 result, 6 8 8, 9 8 8, 9 7 6; its first two values, 6 and 8, come from the two outlined windows.">
<style>.overlap-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .overlap-win { fill: none; stroke: var(--accent); stroke-width: 1.5; } .overlap-next { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 4 3; } .overlap-new { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
<text class="fig-text" x="8" y="18">feature map</text>
<g data-count="16"><rect class="overlap-cell" x="8.5" y="28.5" width="26" height="26" data-item/><rect class="overlap-cell" x="34.5" y="28.5" width="26" height="26" data-item/><rect class="overlap-cell" x="60.5" y="28.5" width="26" height="26" data-item/><rect class="overlap-cell" x="86.5" y="28.5" width="26" height="26" data-item/><rect class="overlap-cell" x="8.5" y="54.5" width="26" height="26" data-item/><rect class="overlap-cell" x="34.5" y="54.5" width="26" height="26" data-item/><rect class="overlap-cell" x="60.5" y="54.5" width="26" height="26" data-item/><rect class="overlap-cell" x="86.5" y="54.5" width="26" height="26" data-item/><rect class="overlap-cell" x="8.5" y="80.5" width="26" height="26" data-item/><rect class="overlap-cell" x="34.5" y="80.5" width="26" height="26" data-item/><rect class="overlap-cell" x="60.5" y="80.5" width="26" height="26" data-item/><rect class="overlap-cell" x="86.5" y="80.5" width="26" height="26" data-item/><rect class="overlap-cell" x="8.5" y="106.5" width="26" height="26" data-item/><rect class="overlap-cell" x="34.5" y="106.5" width="26" height="26" data-item/><rect class="overlap-cell" x="60.5" y="106.5" width="26" height="26" data-item/><rect class="overlap-cell" x="86.5" y="106.5" width="26" height="26" data-item/></g>
<text class="fig-text" x="21.5" y="45.5" text-anchor="middle">1</text>
<text class="fig-text" x="47.5" y="45.5" text-anchor="middle">3</text>
<text class="fig-text" x="73.5" y="45.5" text-anchor="middle">2</text>
<text class="fig-text" x="99.5" y="45.5" text-anchor="middle">4</text>
<text class="fig-text" x="21.5" y="71.5" text-anchor="middle">5</text>
<text class="fig-text" x="47.5" y="71.5" text-anchor="middle">6</text>
<text class="fig-text" x="73.5" y="71.5" text-anchor="middle">8</text>
<text class="fig-text" x="99.5" y="71.5" text-anchor="middle">7</text>
<text class="fig-text" x="21.5" y="97.5" text-anchor="middle">9</text>
<text class="fig-text" x="47.5" y="97.5" text-anchor="middle">2</text>
<text class="fig-text" x="73.5" y="97.5" text-anchor="middle">1</text>
<text class="fig-text" x="99.5" y="97.5" text-anchor="middle">3</text>
<text class="fig-text" x="21.5" y="123.5" text-anchor="middle">4</text>
<text class="fig-text" x="47.5" y="123.5" text-anchor="middle">7</text>
<text class="fig-text" x="73.5" y="123.5" text-anchor="middle">5</text>
<text class="fig-text" x="99.5" y="123.5" text-anchor="middle">6</text>
<rect class="overlap-win" x="9.5" y="29.5" width="50" height="50"/>
<rect class="overlap-next" x="35.5" y="31.5" width="50" height="46"/>
<text class="fig-note" x="8" y="152">the windows share</text><text class="fig-note" x="8" y="166">a column</text>
<text class="fig-text" x="160" y="18">stride 2: 2 by 2</text>
<g data-count="4"><rect class="overlap-cell" x="160.5" y="28.5" width="26" height="26" data-item/><rect class="overlap-cell" x="186.5" y="28.5" width="26" height="26" data-item/><rect class="overlap-cell" x="160.5" y="54.5" width="26" height="26" data-item/><rect class="overlap-cell" x="186.5" y="54.5" width="26" height="26" data-item/></g>
<text class="fig-text" x="173.5" y="45.5" text-anchor="middle">6</text>
<text class="fig-text" x="199.5" y="45.5" text-anchor="middle">8</text>
<text class="fig-text" x="173.5" y="71.5" text-anchor="middle">9</text>
<text class="fig-text" x="199.5" y="71.5" text-anchor="middle">6</text>
<text class="fig-text" x="160" y="108">stride 1: 3 by 3</text>
<g data-count="9"><rect class="overlap-new" x="160.5" y="118.5" width="26" height="26" data-item/><rect class="overlap-new" x="186.5" y="118.5" width="26" height="26" data-item/><rect class="overlap-cell" x="212.5" y="118.5" width="26" height="26" data-item/><rect class="overlap-cell" x="160.5" y="144.5" width="26" height="26" data-item/><rect class="overlap-cell" x="186.5" y="144.5" width="26" height="26" data-item/><rect class="overlap-cell" x="212.5" y="144.5" width="26" height="26" data-item/><rect class="overlap-cell" x="160.5" y="170.5" width="26" height="26" data-item/><rect class="overlap-cell" x="186.5" y="170.5" width="26" height="26" data-item/><rect class="overlap-cell" x="212.5" y="170.5" width="26" height="26" data-item/></g>
<text class="fig-text" x="173.5" y="135.5" text-anchor="middle">6</text>
<text class="fig-text" x="199.5" y="135.5" text-anchor="middle">8</text>
<text class="fig-text" x="225.5" y="135.5" text-anchor="middle">8</text>
<text class="fig-text" x="173.5" y="161.5" text-anchor="middle">9</text>
<text class="fig-text" x="199.5" y="161.5" text-anchor="middle">8</text>
<text class="fig-text" x="225.5" y="161.5" text-anchor="middle">8</text>
<text class="fig-text" x="173.5" y="187.5" text-anchor="middle">9</text>
<text class="fig-text" x="199.5" y="187.5" text-anchor="middle">7</text>
<text class="fig-text" x="225.5" y="187.5" text-anchor="middle">6</text>
</svg>
```
