---
title: "The 1 x 1 convolution, bottlenecks and the Inception module"
date: 2026-12-20
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "How a single-pixel filter mixes channels, cuts the cost of a larger convolution about ten times, and makes Network in Network, the Inception module and ResNet's bottleneck block affordable."
---

A typical CNN shrinks its maps while stacking more and more of them: an image that starts at $224 \times 224 \times 3$ might be $28 \times 28 \times 256$ after a few layers. Each [filter has one slice per input channel](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/), so a single 5 by 5 filter on 256 channels needs $5 \times 5 \times 256 = 6{,}400$ weights. Use 256 such filters to keep the depth and that is 1,638,400 weights in one layer.

A 1 by 1 filter changes the number of channels for a small fraction of that cost. This post works through what a 1 by 1 convolution does, counts the saving it gives, and follows it into the Inception module that GoogLeNet used to win ImageNet in 2014.

## What a 1 by 1 convolution does

A **1 by 1 convolution** has a kernel one pixel high and one pixel wide. It still runs through all channels, like any convolution filter: on an input of shape $H \times W \times C_{in}$ the filter is $1 \times 1 \times C_{in}$.

```figure
onebyone
A stack of six feature maps goes through a 1 by 1 convolution with three filters, giving three maps at the same height and width. At one pixel the six channel values are connected to three outputs like a small fully connected layer.
```

At each position $(i, j)$ the filter takes the pixel's $C_{in}$ channel values, multiplies each by its weight, adds them up, and adds a bias:

$$
\begin{aligned}
&\text{Output}(i, j) = \\
&\quad \sum_{c=1}^{C_{in}}
  \text{Input}(i, j, c)
  \cdot w_c + b
\end{aligned}
$$

Here $(i, j)$ is the row and column, $\text{Input}(i, j, c)$ is the value of that pixel in channel $c$, $w_c$ is the filter's weight for channel $c$, and $b$ is the filter's bias.

Using $C_{out}$ filters gives $C_{out}$ output maps: the shape goes from $H \times W \times C_{in}$ to $H \times W \times C_{out}$. Height and width stay the same at stride 1, and no padding is needed because a 1 by 1 kernel fits at every pixel.

This looks useless at first. One pixel, never a neighbouring pixel, so no edge or shape can be detected. But look at what the filter does see: every channel of that pixel. After a few layers, each channel records a feature (vertical edge here, fur texture here). The output is a new feature, a weighted mix of those features at that place.

### A fully connected layer at every pixel

A 1 by 1 convolution is the same as a small [fully connected layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/) from $C_{in}$ values to $C_{out}$, using the same weights at every pixel. In the figure above: $6 \times 3 = 18$ weights and 3 biases, the same 21 numbers at every pixel.

In code, think of it as a small dense layer called in a loop:

```java
// A 1 x 1 convolution: the same small dense layer applied to every pixel.
for (int i = 0; i < H; i++)
    for (int j = 0; j < W; j++)
        // C_in numbers in, C_out numbers out
        out[i][j] = dense.apply(in[i][j]);
```

As a matrix operation: take one pixel's channel values as a column $x$, then $z = Wx + b$, where $W$ is $C_{out} \times C_{in}$ (one row per filter) and $b$ has one bias per filter. To process all pixels at once, stack each pixel as a row of a matrix $X$ of shape $(H \cdot W) \times C_{in}$. The pixels play the part of a [batch of examples](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/). Because the examples are rows instead of columns, the weight matrix is transposed:

$$
X\, W^T
$$

The sizes are $(H \cdot W) \times C_{in}$ times $C_{in} \times C_{out}$, then the biases are added to every row.

### Parameters

The [parameter count rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/) with kernel size $k = 1$:

$$
(1 \times 1 \times C_{in} + 1)
  \times C_{out}
$$

For example, 64 filters of 1 by 1 on a $28 \times 28 \times 256$ input: the output is $28 \times 28 \times 64$, with $(256 + 1) \times 64 = 16{,}448$ parameters.

### Three uses

A 1 by 1 convolution does three things.

**Change the number of channels.** Reduce 256 channels to 64, or raise them. Height and width stay the same. The number of channels is also called the width of a layer. Reducing this way is sometimes called **cross-channel pooling**: it pools across channels at one pixel, while ordinary [pooling](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/) pools across neighbouring pixels in one channel. Unlike ordinary pooling, its weights are learned. Shrinking the spatial size of the maps (height and width) is the job of [stride or pooling](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/).

**Add a nonlinear layer cheaply.** Followed by [ReLU](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/), $\max(0, z)$, it gives one more [nonlinear bend](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) for only $C_{in} \times C_{out}$ weights plus biases. Without an activation after it, the layer gives only a linear mix.

**Save computation.** Squeeze the channels before a 3 by 3 or 5 by 5 convolution. The Inception module and ResNet both do this.

## Two filters by hand

Take an input of 2 by 2 pixels with 3 channels, written with a slash between the two rows:

- Channel 1: 2, 1 / 3, 2.
- Channel 2: 3, 4 / 2, 1.
- Channel 3: 1, 2 / 4, 3.

Two filters, each $1 \times 1 \times 3$:

- Filter 1: weights $[1, -1, 2]$, bias 1.
- Filter 2: weights $[0, 2, -1]$, bias $-1$.

Before looking at the figure below, try this yourself: what is filter 1's output at the top left pixel, whose channel values are 2, 3, 1?

```figure
worked
Input with three channels, two filters with one weight per channel, and two output maps. The top left pixel is highlighted through each step.
```

Rows and columns are counted from 0. At the top left pixel $(0, 0)$:

$$
\begin{aligned}
&\text{filter 1:} \\
&\quad 1(2) + (-1)(3) + 2(1) + 1 \\
&\quad = 2 - 3 + 2 + 1 = 2 \\
&\text{filter 2:} \\
&\quad 0(2) + 2(3) + (-1)(1) - 1 \\
&\quad = 0 + 6 - 1 - 1 = 4
\end{aligned}
$$

Each of the other three pixels is computed from its own three channel values:

- $(0, 1)$, values $[1, 4, 2]$: $1 - 4 + 4 + 1 = 2$ and $0 + 8 - 2 - 1 = 5$.
- $(1, 0)$, values $[3, 2, 4]$: $3 - 2 + 8 + 1 = 10$ and $0 + 4 - 4 - 1 = -1$.
- $(1, 1)$, values $[2, 1, 3]$: $2 - 1 + 6 + 1 = 8$ and $0 + 2 - 3 - 1 = -2$.

Output map 1: 2, 2 / 10, 8. Map 2: 4, 5 / $-1$, $-2$.

No output depends on a neighbour: changing the input's bottom right pixel changes only the bottom right of each output map. This is the same as $Wx + b$ where the rows of $W$ are $[1, -1, 2]$ and $[0, 2, -1]$, and $b = (1, -1)$.

Parameters: $(3 + 1) \times 2 = 8$. If a ReLU follows, the two negative values in map 2 become 0.

## The bottleneck

Instead of running 256 filters of $5 \times 5 \times 256$ directly (1,638,400 weights without biases), a **bottleneck** squeezes the channels first, convolves in the smaller space, then expands. The name comes from the narrow neck in the middle, like a bottle.

```figure
bottleneck
Two paths from 256 channels to 256. The direct path uses one 5 by 5 convolution. The bottleneck path squeezes to 64 channels with a 1 by 1, convolves with a 5 by 5, and expands back to 256 with another 1 by 1.
```

Three steps, each producing the same height and width (same padding in the 5 by 5):

1. 1 by 1 squeezes 256 channels to 64.
2. 5 by 5 works on 64 channels, producing 64.
3. 1 by 1 expands 64 back to 256.

Counting weights without biases:

$$
\begin{aligned}
&\text{squeeze:} \\
&\quad 256 \times 64 = 16{,}384 \\
&\text{5 by 5:} \\
&\quad 25 \times 64 \times 64 = 102{,}400 \\
&\text{expand:} \\
&\quad 64 \times 256 = 16{,}384 \\
&\text{total:} \\
&\quad 135{,}168
\end{aligned}
$$

That is $1{,}638{,}400 / 135{,}168 \approx 12.1$ times fewer weights.

Why not let the 5 by 5 do the channel reduction itself? Cutting 256 to 64 with a 5 by 5 takes $25 \times 256 \times 64 = 409{,}600$ weights, 25 times the 16,384 of the 1 by 1. The saving comes from separating the two jobs: the 1 by 1 handles the channel change cheaply, and the 5 by 5 works in the smaller space. A convolution has $k \times k \times C_{in} \times C_{out}$ weights, so dividing both $C_{in}$ and $C_{out}$ by 4 cuts the 5 by 5's weights by a factor of 16. The two 1 by 1 layers add back a little.

### The general ratio

With $C$ channels outside the neck, $C/4$ in the neck, kernel size $k$ by $k$, and no biases:

$$
\begin{aligned}
\text{direct} &= k^2 C^2 \\
\text{bottleneck} &=
  \frac{C^2}{4}
  + \frac{k^2 C^2}{16}
  + \frac{C^2}{4} \\
&= \frac{(8 + k^2)\, C^2}{16} \\
\frac{\text{direct}}{\text{bottleneck}}
  &= \frac{16 k^2}{8 + k^2}
\end{aligned}
$$

$C$ cancels out. For a 5 by 5: $400/33 \approx 12.1$. For a 3 by 3: $144/17 \approx 8.5$. The larger the kernel, the larger the saving, but the ratio is always below 16. This formula holds only when the neck is a quarter of the outside channels and the input and output have the same number of channels.

### The 3 by 3 bottleneck on 56 by 56 by 256, with biases

Input $56 \times 56 \times 256$. The direct path: a 3 by 3 convolution with 256 filters, padding 1, same output shape. The bottleneck: 1 by 1 to 64, 3 by 3 with 64 filters (padding 1), 1 by 1 to 256. Using the rule $(k \times k \times C_{in} + 1) \times C_{out}$, with one bias per filter:

$$
\begin{aligned}
&\text{direct:} \\
&\quad (9 \times 256 + 1) \times 256 \\
&\quad = 2{,}305 \times 256 = 590{,}080 \\
&\text{reduce:} \\
&\quad (256 + 1) \times 64 = 16{,}448 \\
&\text{3 by 3:} \\
&\quad (9 \times 64 + 1) \times 64 \\
&\quad = 577 \times 64 = 36{,}928 \\
&\text{expand:} \\
&\quad (64 + 1) \times 256 = 16{,}640
\end{aligned}
$$

Bottleneck total: $16{,}448 + 36{,}928 + 16{,}640 = 70{,}016$. That is $590{,}080 / 70{,}016 \approx 8.4$ times fewer. Without biases the counts are 589,824 and 69,632, giving a ratio of 8.5, exactly what the formula predicts. Biases change almost nothing.

Notice that the 56 by 56 spatial size does not appear in any of these counts. The same weights are used at every position.

This three-layer block with a [shortcut connection](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/) added around it is the bottleneck block of ResNet-50, ResNet-101, and ResNet-152.

The price of the bottleneck is that everything reaching the middle layer must pass through 64 channels. What 64 weighted mixes cannot keep of the original 256 is lost. If the neck is too narrow, accuracy falls. The neck width is a design choice; a quarter of the outside channels is common.

## Multiplications as well as weights

The parameter count tells you how large a layer is. The number of multiplications tells you how much work it does per image. Each filter weight is multiplied once for every position in the [output map](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/):

$$
\begin{aligned}
&H_{out} \times W_{out}
  \times C_{out} \\
&\quad \times k^2 \times C_{in}
\end{aligned}
$$

$H_{out}$ and $W_{out}$ are the height and width of the output maps. Biases need no multiplication. Each multiplication is followed by an addition, so this count also gives the number of **multiply-adds**.

Unlike the parameter count, the multiplication count grows with the size of the map.

### Worked example: 5 by 5 on 28 by 28 by 192

Input $28 \times 28 \times 192$, a 5 by 5 convolution, 32 filters, same padding, output $28 \times 28 \times 32$. That gives $28 \times 28 = 784$ positions per map. Each output value needs $5 \times 5 \times 192 = 4{,}800$ multiplications.

Now put a 1 by 1 layer before it, squeezing from 192 to 16 channels. The 1 by 1 needs 192 multiplications per output value and produces $784 \times 16$ values. The 5 by 5 after it needs only $5 \times 5 \times 16 = 400$ per value.

$$
\begin{aligned}
&\text{direct:} \\
&\quad 784 \times 32 \times 4{,}800 \\
&\quad = 120{,}422{,}400 \\
&\text{1 by 1 to 16:} \\
&\quad 784 \times 16 \times 192 \\
&\quad = 2{,}408{,}448 \\
&\text{5 by 5 on 16:} \\
&\quad 784 \times 32 \times 400 \\
&\quad = 10{,}035{,}200
\end{aligned}
$$

Reduced total: 12,443,648. That is about 12.4 million against 120.4 million, 9.7 times fewer, for the same output shape. There is no expand step here: the 5 by 5 itself produces the 32 output channels wanted. Squeezing 192 down to 16 can lose information, as with any bottleneck.

The interactive demo below shows this same layer. The slider sets $c$, the number of channels the 1 by 1 squeezes to, from 4 to 192. The orange bar is the direct 5 by 5 cost. The second bar is in two blues: a darker segment for the 1 by 1 and a lighter segment for the 5 by 5 after it. It starts at $c = 16$. Before dragging, try to guess: at what value of $c$ are the two bars equally long?

```js canvas title="How narrow to make the bottleneck" size=340x320 hide-code
// A 1 x 1 reduction in front of a 5 x 5 convolution.
// The input is 28 x 28 x 192 and the 5 x 5 layer gives 32 maps of
// 28 x 28 (same padding). The slider sets c, the number of channels
// the 1 x 1 layer squeezes the input to. The bars count multiplications
// on one linear scale: one per weight, at each of the 28 x 28 positions.
var CMIN = 4, CMAX = 192, STEP = 4;
var c = 16;
var POS = 28 * 28;
var DIRECT = POS * 32 * 25 * 192;   // 5 x 5 x 192 weights per output value
var MAX = 160e6;                     // right end of the scale
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', OFF = '#4a4e5c';
var BIG = '#f2a65a', ONE = '#7895d8', FIVE = '#b9c7ea';
//
// Layout, in canvas units.
var X0 = 16, X1 = 324;
var TL = 40, TR = 300, TRACK = 290;
//
function sx(v) { return X0 + v / MAX * (X1 - X0); }
function m(v) { return (v / 1e6).toFixed(1) + ' M'; }
//
function draw() {
  var one = POS * c * 192;          // 1 x 1: 192 weights per output value
  var five = POS * 32 * 25 * c;     // 5 x 5 on c channels
  var total = one + five;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('in 28x28x192, out 28x28x32', X0, 22);
  ctx.font = '15px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('squeeze to c = ' + c + ' channels', X0, 46);
  // Bar 1: the 5 x 5 convolution straight on 192 channels.
  ctx.font = '13px monospace';
  ctx.fillText('direct 5 x 5', X0, 80);
  ctx.fillStyle = OFF;
  ctx.fillRect(X0, 88, X1 - X0, 18);
  ctx.fillStyle = BIG;
  ctx.fillRect(X0, 88, sx(DIRECT) - X0, 18);
  ctx.fillStyle = TEXT;
  ctx.fillText(m(DIRECT), X0, 124);
  // Bar 2: the 1 x 1 part, then the 5 x 5 part, end to end.
  ctx.fillText('1 x 1 to ' + c + ', then 5 x 5', X0, 158);
  ctx.fillStyle = OFF;
  ctx.fillRect(X0, 166, X1 - X0, 18);
  ctx.fillStyle = ONE;
  ctx.fillRect(X0, 166, sx(one) - X0, 18);
  ctx.fillStyle = FIVE;
  ctx.fillRect(sx(one), 166, sx(total) - sx(one), 18);
  // A tick where the direct bar ends, for comparison.
  ctx.strokeStyle = BIG;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(sx(DIRECT), 160); ctx.lineTo(sx(DIRECT), 190);
  ctx.stroke();
  // Key: a swatch of each shade, named, with its share of the work.
  ctx.fillStyle = ONE;
  ctx.fillRect(X0, 193, 12, 12);
  ctx.fillStyle = FIVE;
  ctx.fillRect(X0 + 156, 193, 12, 12);
  ctx.fillStyle = TEXT;
  ctx.fillText('1x1 ' + m(one), X0 + 18, 204);
  ctx.fillText('5x5 ' + m(five), X0 + 174, 204);
  ctx.fillText('together ' + m(total), X0, 226);
  // How the two compare.
  ctx.font = '15px monospace';
  var r = DIRECT / total;
  ctx.fillText(r >= 1 ? r.toFixed(1) + ' times fewer' : (1 / r).toFixed(2) + ' times more', X0, 256);
  // The slider: its knob has the colour of the 1 x 1 part it changes.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TRACK); ctx.lineTo(TR, TRACK); ctx.stroke();
  ctx.fillStyle = ONE;
  ctx.beginPath();
  ctx.arc(TL + (c - CMIN) / (CMAX - CMIN) * (TR - TL), TRACK, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.fillText(String(CMIN), TL, TRACK + 24);
  ctx.fillText('c', (TL + TR) / 2, TRACK + 24);
  ctx.fillText(String(CMAX), TR, TRACK + 24);
}
//
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return {
    x: (p.clientX - rect.left) * (w / rect.width),
    y: (p.clientY - rect.top) * (h / rect.height),
  };
}
// The slider takes touches in a band 44 units tall around its track;
// tapping anywhere on the band moves the knob there.
function onSlider(pos) { return pos.y > TRACK - 22 && pos.y < TRACK + 22; }
function setFrom(pos) {
  var t = (pos.x - TL) / (TR - TL);
  t = Math.max(0, Math.min(1, t));
  c = CMIN + Math.round(t * (CMAX - CMIN) / STEP) * STEP;
}
//
var dragging = false, lastTouch = 0;
function press(e) {
  dragging = false; // a new press never inherits an old drag
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (!onSlider(pos)) return; // a touch elsewhere still scrolls the page
  e.preventDefault();
  dragging = true;
  setFrom(pos);
  draw();
}
function move(e) {
  if (!dragging) return;
  if (!e.touches && Date.now() - lastTouch < 800) return;
  e.preventDefault();
  setFrom(getPos(e));
  draw();
}
function release() { dragging = false; }
//
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);
addListener(canvas, 'mousemove', move);
addListener(canvas, 'touchmove', move);
addListener(window, 'mouseup', release);
addListener(canvas, 'touchend', release);
addListener(canvas, 'touchcancel', release);
//
draw();
```

The crossover is at about 155. Setting $784 \times c \times (192 + 800)$ equal to the direct cost gives $c \approx 154.8$. Below that, the squeeze saves work: $c = 4$ is about 38.7 times cheaper. Above it, the extra layer costs more than it saves. At $c = 192$ (no squeeze) the total is 1.24 times the direct cost. These counts measure only the amount of work, not the accuracy a narrow neck might cost.

## Network in Network

```figure
nin
An ordinary convolution applies a k by k filter and a ReLU. A Network in Network block applies a k by k convolution with ReLU, then two 1 by 1 convolutions each with ReLU.
```

An ordinary convolution layer takes a patch $x$ (the values of that patch across all channels, as a column), applies one filter's weights $w$ and bias $b$, then passes the result through [ReLU](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/):

$$
y = \max(0, w^T x + b)
$$

This is a linear pattern detector followed by a bend.

**Network in Network** (NiN), published in 2013, replaced that single step with a small [multi-layer perceptron](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/) run on every patch. The resulting layer is called an **MLPconv**:

$$
\begin{aligned}
h_1 &= \max(0, W_1 x + b_1) \\
h_2 &= \max(0, W_2 h_1 + b_2) \\
y &= \max(0, W_3 h_2 + b_3)
\end{aligned}
$$

$h_1$ and $h_2$ are hidden layers. $y$ is the vector of outputs at this position, one per channel. $W_1, W_2, W_3$ are weight matrices (one row per output, so a row of $W_1$ is one filter's $w^T$). $b_1, b_2, b_3$ are bias vectors. The max is taken entry by entry.

This is built entirely from known layers. The first line is an ordinary $k \times k$ convolution with ReLU. Lines 2 and 3 are 1 by 1 convolutions with ReLU, because a 1 by 1 convolution is exactly a fully connected layer applied at every position.

A **NiN block**, in its usual form, is one $k \times k$ convolution followed by two 1 by 1 convolutions, with ReLU after each.

The name "NiN block" is also used loosely for a 1 by 1 layer together with several 3 by 3 and 5 by 5 layers. That looser reading can be counted two ways: the larger layers all read the 1 by 1's output, or all layers read the block's input. The counts differ, so settle what each layer reads before [counting parameters](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/).

NiN was the first network to use 1 by 1 convolutions widely, as cheap nonlinear layers that mix channels. The idea was taken up by GoogLeNet, ResNet, and MobileNet (a later network built to run on phones).

### The NiN architecture

The whole NiN network takes $224 \times 224$ colour images and uses four NiN blocks. The table shows each block's first convolution, with its kernel size and its number of filters; a block's two 1 by 1 layers keep that output shape.

| Layer | Output |
| --- | --- |
| input | $224 \times 224 \times 3$ |
| NiN block 1: 11 by 11, 96 | $54 \times 54 \times 96$ |
| max pool | $26 \times 26 \times 96$ |
| NiN block 2: 5 by 5, 256 | $26 \times 26 \times 256$ |
| max pool | $12 \times 12 \times 256$ |
| NiN block 3: 3 by 3, 384 | $12 \times 12 \times 384$ |
| max pool | $5 \times 5 \times 384$ |
| NiN block 4: 3 by 3, 1,000 | $5 \times 5 \times 1{,}000$ |
| global average pooling | $1 \times 1 \times 1{,}000$ |
| [softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) | 1,000 classes |

Every max pool is 3 by 3, stride 2, no padding. Block 1 uses stride 4, no padding. Blocks 2 to 4 use same padding and stride 1. Using the [output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/): $\lfloor (224 - 11)/4 \rfloor + 1 = 54$. The pools round down: $\lfloor (54 - 3)/2 \rfloor + 1 = 26$, then 12, then 5.

The last block produces 1,000 output maps, one per class. There is no fully connected layer at the end. NiN has fewer parameters than [AlexNet](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/) (2012), even though it is deeper.

## Global average pooling

```figure
gap
Three 2 by 2 maps for cat, dog, and bird are averaged to single numbers, then passed through softmax to give class probabilities.
```

**Global average pooling** replaces each whole map by its mean. It takes a volume of shape $H \times W \times C$ down to $1 \times 1 \times C$. It is [average pooling](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/) with a window as large as the map:

$$
\begin{aligned}
&\text{Output}_c = \\
&\quad \frac{1}{H \times W}
  \sum_{i=1}^{H} \sum_{j=1}^{W} \\
&\qquad \text{FeatureMap}_c(i, j)
\end{aligned}
$$

$\text{FeatureMap}_c(i, j)$ is the value at row $i$, column $j$ of channel $c$. All $H \times W$ values are summed.

In the figure: cat $(6 + 8 + 4 + 6)/4 = 6$, dog $(2 + 0 + 1 + 1)/4 = 1$, bird $(0 + 1 + 0 + 3)/4 = 1$. [Softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) of $(6, 1, 1)$ gives about $(0.987, 0.007, 0.007)$.

Global average pooling has no parameters.

In NiN the last convolution produces one map per class, and the map's mean is that class's score. The usual CNN ending instead is to [flatten the maps and feed them into fully connected layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/). For NiN's $5 \times 5 \times 1{,}000$ output: flattening gives 25,000 numbers, and a single fully connected layer to 1,000 classes needs:

$$
\begin{aligned}
&25{,}000 \times 1{,}000 + 1{,}000 \\
&\quad = 25{,}001{,}000
\end{aligned}
$$

Global average pooling: 0 parameters.

A flattened, fully connected ending has three problems that global average pooling avoids.

**Weights.** The fully connected end usually holds [most of a CNN's parameters](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/), and with them much of the risk of [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/). Global average pooling has no weights to overfit. (The convolutions before it still can.)

**Fixed input size.** The flattened length depends on the image size, so a fully connected end accepts only images of the size it was built for. A mean can be taken over a map of any size, as long as the image is large enough to pass through the layers before it.

**Lost link to place.** Flattening puts all positions of all maps into one row. With one map per class, each score comes from one map, which still shows where in the image the class was found. (The mean itself does not say where, but the map it came from does.)

## The Inception module

The same object can fill one photo and sit in a small corner of another. That makes the best filter size for a layer hard to choose: 1 by 1? 3 by 3? 5 by 5?

The **Inception module** answers: use all of them at once. In its first form, the naive module, the previous layer's output feeds four parallel branches: a 1 by 1 convolution, a 3 by 3 convolution, a 5 by 5 convolution, and a 3 by 3 max pooling. The outputs of all branches are joined into one volume. Each branch looks at a different patch size, and training decides how much each one counts.

The joining step is **filter concatenation**: the maps of all branches are stacked along the channels. If one branch produces 64 maps and another 128, the result has $64 + 128 = 192$ channels. This needs every branch to produce maps of the same height and width. That means stride 1 and [same padding](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/) everywhere: $p = 1$ for the 3 by 3, $p = 2$ for the 5 by 5, and the pooling uses a 3 by 3 window with stride 1 and padding 1.

### Two problems of the naive module

**Cost.** The 3 by 3 and 5 by 5 branches read all channels of the previous layer, which can be hundreds deep in a network. The computation is very high.

**Growing depth.** Pooling keeps its channel count. With 256 channels in and branches producing 64, 128, and 32, the total is $64 + 128 + 32 + 256 = 480$ out. The next module is dearer still.

One fix for both: 1 by 1 convolutions. Place one before the 3 by 3, one before the 5 by 5, and one after the pooling.

```figure
inception
The Inception module with four branches. The 1 by 1 reduction layers before the 3 by 3, before the 5 by 5, and after the pooling are highlighted.
```

On an input of $28 \times 28 \times 256$:

- Branch 1: 1 by 1, 64 filters.
- Branch 2: 1 by 1 to 96, then 3 by 3, 128 filters.
- Branch 3: 1 by 1 to 16, then 5 by 5, 32 filters.
- Branch 4: 3 by 3 max pool, then 1 by 1, 32 filters.

Concatenated output: $64 + 128 + 32 + 32 = 256$ channels, so the output is $28 \times 28 \times 256$, the same depth as the input.

### The cost saving

Each output map has $28 \times 28 = 784$ positions. Each filter weight is used once per position. So a layer costs 784 times its number of filters times the weights of one filter. One filter has $9 \times 256 = 2{,}304$ weights for a 3 by 3 on 256 channels and $25 \times 256 = 6{,}400$ for a 5 by 5. After the squeeze it has $9 \times 96 = 864$ for the 3 by 3 and $25 \times 16 = 400$ for the 5 by 5.

```figure
inception-cost
Multiplications in the 3 by 3 and 5 by 5 branches shown as bars, with and without the 1 by 1 reductions. The reduced total is about 3.3 times smaller.
```

| Layer | Multiplications |
| --- | --- |
| naive 3 by 3 | 231,211,008 |
| naive 5 by 5 | 160,563,200 |

| Layer | Multiplications |
| --- | --- |
| 1 by 1 to 96 | 19,267,584 |
| 3 by 3 on 96 | 86,704,128 |
| 1 by 1 to 16 | 3,211,264 |
| 5 by 5 on 16 | 10,035,200 |

The working for each: naive 3 by 3 is $784 \times 128 \times 2{,}304$, naive 5 by 5 is $784 \times 32 \times 6{,}400$. With reductions: $784 \times 96 \times 256$, then $784 \times 128 \times 864$, then $784 \times 16 \times 256$, then $784 \times 32 \times 400$.

Naive total for the two branches: 391,774,208, about 391.8 million. Reduced total: 119,218,176, about 119.2 million. That is about 3.3 times fewer multiplications.

(A total of 118 million is sometimes given; it comes from rounding each of the four parts down before adding.)

Both totals cover only the two branches that the reductions change. The 1 by 1 branch adds about 12.8 million and the 1 by 1 after the pooling adds about 6.4 million. For the whole module, like for like: the naive module costs about 404.6 million ($391.8 + 12.8$), the reduced module about 138.5 million, about 2.9 times fewer. So 391.8 million for two branches should not be compared against 138.5 million for all four.

## GoogLeNet

GoogLeNet is the network that introduced the Inception module. It won the [ImageNet](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/) image classification challenge (ILSVRC) of 2014 with a [top-5](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/) error of 6.67 percent (one minus the top-5 accuracy).

It is 22 layers deep, very deep for 2014, and has about 5 million parameters, roughly 12 times fewer than AlexNet's 60 million. That is the paper's own figure, and the one usually quoted. The layer table in the same paper adds up to about 6.8 million.

| Layer | Output |
| --- | --- |
| conv 7 by 7, stride 2 | $112 \times 112 \times 64$ |
| max pool | $56 \times 56 \times 64$ |
| conv 3 by 3, stride 1 | $56 \times 56 \times 192$ |
| max pool | $28 \times 28 \times 192$ |
| Inception 3a | $28 \times 28 \times 256$ |
| Inception 3b | $28 \times 28 \times 480$ |
| max pool | $14 \times 14 \times 480$ |
| Inception 4a to 4e | $14 \times 14 \times 512$ to $832$ |
| max pool | $7 \times 7 \times 832$ |
| Inception 5a, 5b | $7 \times 7 \times 832$ to $1{,}024$ |
| global average pooling | $1 \times 1 \times 1{,}024$ |
| [dropout](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/), 40 percent | $1 \times 1 \times 1{,}024$ |
| fully connected, softmax | 1,000 classes |

The input is $224 \times 224 \times 3$. Every max pool in the table is 3 by 3, stride 2. They halve exactly with padding 1: $\lfloor (112 + 2 - 3)/2 \rfloor + 1 = 56$.

Nine Inception modules sit in three groups ($2 + 5 + 2$), with max pooling between groups to halve the height and width.

The count of 22 layers: 3 convolutions at the start (a 1 by 1 before the 3 by 3 is not shown in the table), 2 for each of the 9 modules (counting the longest path through each), and 1 fully connected layer. $3 + 18 + 1 = 22$. Pooling layers have no weights and are not counted.

The module worked above has the channel counts of Inception 3a. The real 3a has 192 input channels, not 256. The 5 by 5 example earlier ($28 \times 28 \times 192$, squeezed to 16, then 32 filters) is exactly 3a's 5 by 5 branch.

Dropout switches off a random 40 percent of the values at each training step, guarding against [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/).

The network ends with global average pooling (from NiN) followed by a single fully connected layer to 1,000 classes. Most later classification CNNs end the same way.

### Auxiliary classifiers

GoogLeNet adds **auxiliary classifiers**: two small extra outputs partway through the network, each with its own softmax and loss. These are used only during training. Their losses are added to the main loss with a smaller weight, so that early layers also receive a gradient from a nearby output. This was meant to help against the [vanishing gradient](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/). The auxiliary classifiers are removed when the trained network is used for predictions.

### Why the design works

Two more points about the Inception architecture.

**Sparse connections.** A 3 by 3 or 5 by 5 filter reads directly only the few channels of its own 1 by 1 layer, not every channel of the layer before. Each of those few channels is itself a mix of all of them, so the information is still available, but the filter's direct connections are sparse.

**Cost held down by bottlenecks.** The network can be deeper and wider while having far fewer parameters than [VGG](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/) (2014, 3 by 3 convolutions throughout, 138 million parameters).

## Later versions

| Version | Key addition |
| --- | --- |
| v1 (GoogLeNet), 2014 | the module above |
| v2, 2015 | batch normalization |
| v3, 2015 | factorized convolutions |
| v4, Inception-ResNet, 2016 | residual connections, in the second only |

[Batch normalization](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/) keeps the values inside the network at a steady mean and spread, so deep networks train faster.

A **factorized convolution** replaces one convolution with smaller ones that cover the same patch. Two 3 by 3 layers at stride 1 see the same [5 by 5 patch](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/) as one 5 by 5 layer. With $n$ channels in and out of every layer, the multiplications per output position are $9n^2 + 9n^2 = 18n^2$ against $25n^2$, 28 percent fewer.

A 3 by 3 can be factored further into a 3 by 1 followed by a 1 by 3: $3n^2 + 3n^2 = 6n^2$ against $9n^2$, about 33 percent fewer.

Inception v4 and Inception-ResNet were published together. v4 has no residual connections. Inception-ResNet combines Inception modules with [ResNet's residual connections](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/).

## Symbols

| Symbol | Meaning |
| --- | --- |
| $H$, $W$ | "H, W": height and width of a map ($W$ is also a weight matrix in $Wx + b$; context tells which) |
| $C_{in}$ | "C in": channels of the input |
| $C_{out}$ | "C out": number of filters, channels of the output |
| $k$ | "k": kernel size, the filter is $k$ by $k$ |
| $w_c$ | "w sub c": filter weight for channel $c$ |
| $b$ | "b": bias |
| $C$ | "C": channels outside a bottleneck, or of the maps that are averaged |
| $H_{out}$, $W_{out}$ | "H out, W out": height and width of the output maps |
| $h_1$, $h_2$ | "h one, h two": hidden layers inside a NiN block |
| $W_1, W_2, W_3$ | "W one, W two, W three": weight matrices, one row per output |
| $\lfloor \cdot \rfloor$ | "floor": round down |
| $p$ | "p": padding |
| $n$ | "n": channels in and out, in the factorized counts |

## What to remember

- A 1 by 1 convolution is a fully connected layer across channels, same weights at every pixel. It takes $H \times W \times C_{in}$ to $H \times W \times C_{out}$ at stride 1, with $(C_{in} + 1) \times C_{out}$ parameters. It never sees a neighbouring pixel.
- Three uses: change the channels, add a cheap nonlinear layer with ReLU, make the next larger convolution cheaper.
- Bottleneck: squeeze to a quarter, convolve, expand. Without biases, $16k^2/(8 + k^2)$ times fewer weights: about 12 for 5 by 5, 8.5 for 3 by 3. Too narrow a neck loses information.
- Multiplications: $H_{out} W_{out} C_{out} k^2 C_{in}$. Parameters do not depend on the map size; work does.
- NiN block: a $k$ by $k$ convolution, then two 1 by 1 convolutions, ReLU after each. The network ends with global average pooling (mean of each map, no parameters).
- Inception module: 1 by 1, 3 by 3, 5 by 5, and pooling side by side, maps concatenated. The 1 by 1 reductions cut the two costly branches from 391.8 to 119.2 million multiplications on $28 \times 28 \times 256$. GoogLeNet: nine Inception modules, 22 layers, about 5 million parameters.

## Test yourself

1. A 1 by 1 convolution with 32 filters on $14 \times 14 \times 512$: what is the output shape, the number of parameters, and the number of multiplications?

2. A pixel has channel values $[3, 5, 4]$. What is the output of a 1 by 1 filter with weights $[2, 0, -1]$ and bias 0? What about weights $[1, 1, 1]$ and bias $-5$?

3. A 7 by 7 convolution keeping 256 channels: how many weights directly, and through a bottleneck of 64, without biases? Check against $16k^2/(8 + k^2)$.

4. Which operation: 1 by 1 convolution, pooling, or global average pooling?
   (a) $14 \times 14 \times 512$ to $14 \times 14 \times 128$.
   (b) $56 \times 56 \times 64$ to $28 \times 28 \times 64$.
   (c) A classifier that accepts images of any size.

5. What is wrong with this claim: "A 1 by 1 convolution sees only one pixel, so it cannot learn anything a network needs."

6. GoogLeNet's last feature maps are $7 \times 7 \times 1{,}024$. How many parameters does a fully connected layer to 1,000 classes need after flattening? After global average pooling?

7. Why must every branch of an Inception module keep the input's height and width? What is the [padding](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/) of the 5 by 5 branch at stride 1?

8. Draw from memory the Inception module with its reductions. Label the channel count on every convolution and mark which layers are the reductions.

> **Answers.**
>
> 1. Output $14 \times 14 \times 32$. Parameters: $(512 + 1) \times 32 = 16{,}416$. Multiplications: $14 \times 14 \times 32 \times 512 = 3{,}211{,}264$.
>
> 2. First filter: $6 + 0 - 4 + 0 = 2$. Second filter: $3 + 5 + 4 - 5 = 7$.
>
> 3. Direct: $49 \times 256 \times 256 = 3{,}211{,}264$. Through the neck:
>
>    $$
>    \begin{aligned}
>    &256 \times 64 = 16{,}384 \\
>    &49 \times 64 \times 64 = 200{,}704 \\
>    &64 \times 256 = 16{,}384 \\
>    &\text{total: } 233{,}472
>    \end{aligned}
>    $$
>
>    Ratio: about 13.75. Formula: $784/57 \approx 13.75$.
>
> 4. (a) 1 by 1 convolution, 128 filters: channels change, 14 by 14 stays. (b) 2 by 2 pooling, stride 2: sides halve, channels stay. (c) Global average pooling: one number per map whatever its size, so nothing after it depends on the image size.
>
> 5. It sees one pixel but all its channels, each a feature found by earlier layers. It learns weighted mixes: new features, fewer or more channels, and a nonlinear layer when a ReLU follows.
>
> 6. Flattened: $7 \times 7 \times 1{,}024 = 50{,}176$ numbers. After global average pooling: 1,024 numbers. The fully connected layer then needs:
>
>    $$
>    \begin{aligned}
>    &\text{flattened:} \\
>    &\quad 50{,}176 \times 1{,}000 + 1{,}000 \\
>    &\quad = 50{,}177{,}000 \\
>    &\text{pooled:} \\
>    &\quad 1{,}024 \times 1{,}000 + 1{,}000 \\
>    &\quad = 1{,}025{,}000
>    \end{aligned}
>    $$
>
>    The pooling itself has 0 parameters.
>
> 7. The maps are stacked along the channels (filter concatenation), which needs equal height and width. Same padding at stride 1 with odd $k$: $p = (k - 1)/2 = 2$. Check: $(28 + 4 - 5)/1 + 1 = 28$.
>
> 8. Input $28 \times 28 \times 256$ into four branches: (1) 1 by 1, 64. (2) 1 by 1 to 96, then 3 by 3, 128. (3) 1 by 1 to 16, then 5 by 5, 32. (4) 3 by 3 max pool, then 1 by 1, 32. Concatenated: $28 \times 28 \times 256$. The reductions are: 1 by 1 to 96, 1 by 1 to 16, and 1 by 1 (32) after the pooling.

## Figures

```html figure=onebyone
<svg viewBox="0 0 300 276" role="img" aria-label="Top: an input stack of 6 feature maps, H by W by 6, goes through a 1 by 1 convolution with 3 filters and gives a stack of 3 maps, H by W by 3, the same height and width. One pixel is highlighted at the same place in every map of both stacks. Bottom: at that pixel the 6 channel values are joined to 3 outputs by 18 connections, like a small fully connected layer; the same 18 weights and 3 biases are used at every pixel.">
<style>.onebyone-sheet { fill: var(--surface); stroke: var(--muted); stroke-width: 1.2; } .onebyone-px { fill: var(--accent); fill-opacity: 0.35; stroke: var(--accent); stroke-width: 1.2; } .onebyone-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .onebyone-out { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .onebyone-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .onebyone-sep { fill: none; stroke: var(--line); }</style>
<defs><marker id="onebyone-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<rect class="onebyone-sheet" x="38.5" y="20.5" width="48" height="48"/>
<rect class="onebyone-sheet" x="32.5" y="26.5" width="48" height="48"/>
<rect class="onebyone-sheet" x="26.5" y="32.5" width="48" height="48"/>
<rect class="onebyone-sheet" x="20.5" y="38.5" width="48" height="48"/>
<rect class="onebyone-sheet" x="14.5" y="44.5" width="48" height="48"/>
<rect class="onebyone-sheet" x="8.5" y="50.5" width="48" height="48"/>
<rect class="onebyone-px" x="52.5" y="32.5" width="8" height="8"/>
<rect class="onebyone-px" x="46.5" y="38.5" width="8" height="8"/>
<rect class="onebyone-px" x="40.5" y="44.5" width="8" height="8"/>
<rect class="onebyone-px" x="34.5" y="50.5" width="8" height="8"/>
<rect class="onebyone-px" x="28.5" y="56.5" width="8" height="8"/>
<rect class="onebyone-px" x="22.5" y="62.5" width="8" height="8"/>
<rect class="onebyone-sheet" x="224.5" y="38.5" width="48" height="48"/>
<rect class="onebyone-sheet" x="218.5" y="44.5" width="48" height="48"/>
<rect class="onebyone-sheet" x="212.5" y="50.5" width="48" height="48"/>
<rect class="onebyone-px" x="238.5" y="50.5" width="8" height="8"/>
<rect class="onebyone-px" x="232.5" y="56.5" width="8" height="8"/>
<rect class="onebyone-px" x="226.5" y="62.5" width="8" height="8"/>
<path class="fig-line" d="M94 74 H206" marker-end="url(#onebyone-arrow)"/>
<text class="fig-text" x="150" y="64" text-anchor="middle">1 x 1 conv</text>
<text class="fig-note" x="150" y="90" text-anchor="middle">3 filters</text>
<text class="fig-note" x="47" y="116" text-anchor="middle">H x W x 6</text>
<text class="fig-note" x="242" y="116" text-anchor="middle">H x W x 3</text>
<path class="onebyone-sep" d="M8 130.5 H292"/>
<text class="fig-text" x="8" y="150">at every pixel</text>
<path class="onebyone-wire" d="M126.7 154.0 L203.3 177.0 M126.3 155.1 L203.7 193.9 M125.7 156.0 L204.3 211.0 M127.0 170.7 L203.0 178.3 M126.7 172.0 L203.3 195.0 M126.3 173.1 L203.7 211.9 M127.0 187.3 L203.0 179.7 M127.0 188.7 L203.0 196.3 M126.7 190.0 L203.3 213.0 M126.7 204.0 L203.3 181.0 M127.0 205.3 L203.0 197.7 M127.0 206.7 L203.0 214.3 M126.3 220.9 L203.7 182.1 M126.7 222.0 L203.3 199.0 M127.0 223.3 L203.0 215.7 M125.7 238.0 L204.3 183.0 M126.3 238.9 L203.7 200.1 M126.7 240.0 L203.3 217.0"/>
<circle class="onebyone-node" cx="120" cy="152" r="7"/>
<circle class="onebyone-node" cx="120" cy="170" r="7"/>
<circle class="onebyone-node" cx="120" cy="188" r="7"/>
<circle class="onebyone-node" cx="120" cy="206" r="7"/>
<circle class="onebyone-node" cx="120" cy="224" r="7"/>
<circle class="onebyone-node" cx="120" cy="242" r="7"/>
<circle class="onebyone-out" cx="210" cy="179" r="7"/>
<circle class="onebyone-out" cx="210" cy="197" r="7"/>
<circle class="onebyone-out" cx="210" cy="215" r="7"/>
<text class="fig-note" x="104" y="201" text-anchor="end">6 channels</text>
<text class="fig-note" x="226" y="201">3 outputs</text>
<text class="fig-text" x="165" y="266" text-anchor="middle">18 weights + 3 biases</text>
</svg>
```

```html figure=worked
<svg viewBox="0 0 300 284" role="img" aria-label="Top: the input, 2 by 2 by 3, as three 2 by 2 grids. Channel 1 is 2 1, 3 2. Channel 2 is 3 4, 2 1. Channel 3 is 1 2, 4 3. The top left pixel, 2 3 1, is highlighted. Middle: filter 1 has the weights 1, minus 1, 2, one under each channel, and bias 1. Filter 2 has 0, 2, minus 1 and bias minus 1. Bottom: the output, 2 by 2 by 2. Map 1 is 2 2, 10 8. Map 2 is 4 5, minus 1 minus 2. The top left values, 2 and 4, are highlighted.">
<style>.worked-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .worked-hi { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .worked-w { fill: var(--muted); fill-opacity: 0.14; stroke: var(--muted); stroke-opacity: 0.6; }</style>
<text class="fig-text" x="8" y="16">input 2 x 2 x 3</text>
<g data-count="4">
<rect class="worked-hi" x="70.5" y="26.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="96.5" y="26.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="70.5" y="52.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="96.5" y="52.5" width="26" height="26" data-item/>
</g>
<text class="fig-text" x="83.5" y="43.5" text-anchor="middle">2</text>
<text class="fig-text" x="109.5" y="43.5" text-anchor="middle">1</text>
<text class="fig-text" x="83.5" y="69.5" text-anchor="middle">3</text>
<text class="fig-text" x="109.5" y="69.5" text-anchor="middle">2</text>
<text class="fig-note" x="96" y="94" text-anchor="middle">channel 1</text>
<g data-count="4">
<rect class="worked-hi" x="150.5" y="26.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="176.5" y="26.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="150.5" y="52.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="176.5" y="52.5" width="26" height="26" data-item/>
</g>
<text class="fig-text" x="163.5" y="43.5" text-anchor="middle">3</text>
<text class="fig-text" x="189.5" y="43.5" text-anchor="middle">4</text>
<text class="fig-text" x="163.5" y="69.5" text-anchor="middle">2</text>
<text class="fig-text" x="189.5" y="69.5" text-anchor="middle">1</text>
<text class="fig-note" x="176" y="94" text-anchor="middle">channel 2</text>
<g data-count="4">
<rect class="worked-hi" x="230.5" y="26.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="256.5" y="26.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="230.5" y="52.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="256.5" y="52.5" width="26" height="26" data-item/>
</g>
<text class="fig-text" x="243.5" y="43.5" text-anchor="middle">1</text>
<text class="fig-text" x="269.5" y="43.5" text-anchor="middle">2</text>
<text class="fig-text" x="243.5" y="69.5" text-anchor="middle">4</text>
<text class="fig-text" x="269.5" y="69.5" text-anchor="middle">3</text>
<text class="fig-note" x="256" y="94" text-anchor="middle">channel 3</text>
<rect class="worked-w" x="83.5" y="106.5" width="26" height="26"/>
<text class="fig-text" x="96.5" y="123.5" text-anchor="middle">1</text>
<rect class="worked-w" x="163.5" y="106.5" width="26" height="26"/>
<text class="fig-text" x="176.5" y="123.5" text-anchor="middle">−1</text>
<rect class="worked-w" x="243.5" y="106.5" width="26" height="26"/>
<text class="fig-text" x="256.5" y="123.5" text-anchor="middle">2</text>
<text class="fig-text" x="8" y="117">filter 1</text>
<text class="fig-note" x="8" y="131">bias 1</text>
<rect class="worked-w" x="83.5" y="142.5" width="26" height="26"/>
<text class="fig-text" x="96.5" y="159.5" text-anchor="middle">0</text>
<rect class="worked-w" x="163.5" y="142.5" width="26" height="26"/>
<text class="fig-text" x="176.5" y="159.5" text-anchor="middle">2</text>
<rect class="worked-w" x="243.5" y="142.5" width="26" height="26"/>
<text class="fig-text" x="256.5" y="159.5" text-anchor="middle">−1</text>
<text class="fig-text" x="8" y="153">filter 2</text>
<text class="fig-note" x="8" y="167">bias −1</text>
<text class="fig-text" x="8" y="196">output 2 x 2 x 2</text>
<g data-count="4">
<rect class="worked-hi" x="110.5" y="206.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="136.5" y="206.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="110.5" y="232.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="136.5" y="232.5" width="26" height="26" data-item/>
</g>
<text class="fig-text" x="123.5" y="223.5" text-anchor="middle">2</text>
<text class="fig-text" x="149.5" y="223.5" text-anchor="middle">2</text>
<text class="fig-text" x="123.5" y="249.5" text-anchor="middle">10</text>
<text class="fig-text" x="149.5" y="249.5" text-anchor="middle">8</text>
<text class="fig-note" x="136" y="274" text-anchor="middle">map 1</text>
<g data-count="4">
<rect class="worked-hi" x="190.5" y="206.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="216.5" y="206.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="190.5" y="232.5" width="26" height="26" data-item/>
<rect class="worked-cell" x="216.5" y="232.5" width="26" height="26" data-item/>
</g>
<text class="fig-text" x="203.5" y="223.5" text-anchor="middle">4</text>
<text class="fig-text" x="229.5" y="223.5" text-anchor="middle">5</text>
<text class="fig-text" x="203.5" y="249.5" text-anchor="middle">−1</text>
<text class="fig-text" x="229.5" y="249.5" text-anchor="middle">−2</text>
<text class="fig-note" x="216" y="274" text-anchor="middle">map 2</text>
</svg>
```

```html figure=bottleneck
<svg viewBox="0 0 300 312" role="img" aria-label="Two ways from 256 channels to 256 channels, drawn top to bottom, with each bar as wide as its number of channels. Left, direct: one 5 by 5 convolution from 256 to 256 channels, 1,638,400 weights. Right, bottleneck: a 1 by 1 convolution down to 64 channels, 16,384 weights; a 5 by 5 convolution from 64 to 64, 102,400 weights; a 1 by 1 convolution back up to 256, 16,384 weights. Total 135,168 weights, about 12 times fewer. Biases are left out.">
<style>.bottleneck-bar { fill: var(--muted); fill-opacity: 0.22; stroke: var(--muted); } .bottleneck-one { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .bottleneck-fill { stroke: none; } .bottleneck-edge { fill: none; }</style>
<defs><marker id="bottleneck-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-note" x="76" y="16" text-anchor="middle">direct</text>
<text class="fig-note" x="224" y="16" text-anchor="middle">bottleneck</text>
<rect class="bottleneck-bar bottleneck-fill" x="16.5" y="104.5" width="120" height="18" data-value="256" data-dim="w"/><rect class="bottleneck-bar bottleneck-edge" x="16.5" y="104.5" width="120" height="18"/>
<text class="fig-text" x="76" y="117" text-anchor="middle">256</text>
<path class="fig-line" d="M76 123 V136" marker-end="url(#bottleneck-arrow)" data-to="bottleneck-l"/>
<rect class="fig-box" id="bottleneck-l" x="20.5" y="136.5" width="112" height="34" rx="4"/>
<text class="fig-text" x="76" y="151" text-anchor="middle">5 x 5, 256</text>
<text class="fig-note" x="76" y="165" text-anchor="middle">1,638,400</text>
<path class="fig-line" d="M76 171 V184" marker-end="url(#bottleneck-arrow)"/>
<rect class="bottleneck-bar bottleneck-fill" x="16.5" y="184.5" width="120" height="18" data-value="256" data-dim="w"/><rect class="bottleneck-bar bottleneck-edge" x="16.5" y="184.5" width="120" height="18"/>
<text class="fig-text" x="76" y="197" text-anchor="middle">256</text>
<rect class="bottleneck-bar bottleneck-fill" x="164.5" y="24.5" width="120" height="18" data-value="256" data-dim="w"/><rect class="bottleneck-bar bottleneck-edge" x="164.5" y="24.5" width="120" height="18"/>
<text class="fig-text" x="224" y="37" text-anchor="middle">256</text>
<path class="fig-line" d="M224 43 V56" marker-end="url(#bottleneck-arrow)" data-to="bottleneck-r1"/>
<rect class="bottleneck-one" id="bottleneck-r1" x="168.5" y="56.5" width="112" height="34" rx="4"/>
<text class="fig-text" x="224" y="71" text-anchor="middle">1 x 1, 64</text>
<text class="fig-text" x="224" y="85" text-anchor="middle">16,384</text>
<path class="fig-line" d="M224 91 V104" marker-end="url(#bottleneck-arrow)"/>
<rect class="bottleneck-bar bottleneck-fill" x="209.5" y="104.5" width="30" height="18" data-value="64" data-dim="w"/><rect class="bottleneck-bar bottleneck-edge" x="209.5" y="104.5" width="30" height="18"/>
<text class="fig-text" x="224" y="117" text-anchor="middle">64</text>
<path class="fig-line" d="M224 123 V136" marker-end="url(#bottleneck-arrow)" data-to="bottleneck-r2"/>
<rect class="fig-box" id="bottleneck-r2" x="168.5" y="136.5" width="112" height="34" rx="4"/>
<text class="fig-text" x="224" y="151" text-anchor="middle">5 x 5, 64</text>
<text class="fig-note" x="224" y="165" text-anchor="middle">102,400</text>
<path class="fig-line" d="M224 171 V184" marker-end="url(#bottleneck-arrow)"/>
<rect class="bottleneck-bar bottleneck-fill" x="209.5" y="184.5" width="30" height="18" data-value="64" data-dim="w"/><rect class="bottleneck-bar bottleneck-edge" x="209.5" y="184.5" width="30" height="18"/>
<text class="fig-text" x="224" y="197" text-anchor="middle">64</text>
<path class="fig-line" d="M224 203 V216" marker-end="url(#bottleneck-arrow)" data-to="bottleneck-r3"/>
<rect class="bottleneck-one" id="bottleneck-r3" x="168.5" y="216.5" width="112" height="34" rx="4"/>
<text class="fig-text" x="224" y="231" text-anchor="middle">1 x 1, 256</text>
<text class="fig-text" x="224" y="245" text-anchor="middle">16,384</text>
<path class="fig-line" d="M224 251 V264" marker-end="url(#bottleneck-arrow)"/>
<rect class="bottleneck-bar bottleneck-fill" x="164.5" y="264.5" width="120" height="18" data-value="256" data-dim="w"/><rect class="bottleneck-bar bottleneck-edge" x="164.5" y="264.5" width="120" height="18"/>
<text class="fig-text" x="224" y="277" text-anchor="middle">256</text>
<text class="fig-text" x="76" y="302" text-anchor="middle">1,638,400</text>
<text class="fig-text" x="224" y="302" text-anchor="middle">135,168</text>
</svg>
```

```html figure=nin
<svg viewBox="0 0 300 240" role="img" aria-label="Two chains of stages, top to bottom. Left, an ordinary convolution: patch, then a k by k convolution, then ReLU, then the output. Right, a Network in Network block: patch, then a k by k convolution with ReLU, then a 1 by 1 convolution with ReLU, then another 1 by 1 convolution with ReLU, highlighted, then the output.">
<style>.nin-one { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
<defs><marker id="nin-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-note" x="70" y="16" text-anchor="middle">ordinary conv</text>
<text class="fig-note" x="214" y="16" text-anchor="middle">NiN block</text>
<rect class="fig-box" id="nin-l0" x="18.5" y="26.5" width="104" height="26" rx="4"/>
<text class="fig-note" x="70" y="43" text-anchor="middle">patch</text>
<path class="fig-line" d="M70 53 V70" marker-end="url(#nin-arrow)" data-to="nin-l1"/>
<rect class="fig-box" id="nin-l1" x="18.5" y="70.5" width="104" height="26" rx="4"/>
<text class="fig-note" x="70" y="87" text-anchor="middle">k x k conv</text>
<path class="fig-line" d="M70 97 V114" marker-end="url(#nin-arrow)" data-to="nin-l2"/>
<rect class="fig-box" id="nin-l2" x="18.5" y="114.5" width="104" height="26" rx="4"/>
<text class="fig-note" x="70" y="131" text-anchor="middle">ReLU</text>
<path class="fig-line" d="M70 141 V202" marker-end="url(#nin-arrow)" data-to="nin-l3"/>
<rect class="fig-box" id="nin-l3" x="18.5" y="202.5" width="104" height="26" rx="4"/>
<text class="fig-note" x="70" y="219" text-anchor="middle">output</text>
<rect class="fig-box" id="nin-r0" x="144.5" y="26.5" width="140" height="26" rx="4"/>
<text class="fig-note" x="214" y="43" text-anchor="middle">patch</text>
<path class="fig-line" d="M214 53 V70" marker-end="url(#nin-arrow)" data-to="nin-r1"/>
<rect class="fig-box" id="nin-r1" x="144.5" y="70.5" width="140" height="26" rx="4"/>
<text class="fig-note" x="214" y="87" text-anchor="middle">k x k conv, ReLU</text>
<path class="fig-line" d="M214 97 V114" marker-end="url(#nin-arrow)" data-to="nin-r2"/>
<rect class="nin-one" id="nin-r2" x="144.5" y="114.5" width="140" height="26" rx="4"/>
<text class="fig-text" x="214" y="131" text-anchor="middle">1x1 conv, ReLU</text>
<path class="fig-line" d="M214 141 V158" marker-end="url(#nin-arrow)" data-to="nin-r3"/>
<rect class="nin-one" id="nin-r3" x="144.5" y="158.5" width="140" height="26" rx="4"/>
<text class="fig-text" x="214" y="175" text-anchor="middle">1x1 conv, ReLU</text>
<path class="fig-line" d="M214 185 V202" marker-end="url(#nin-arrow)" data-to="nin-r4"/>
<rect class="fig-box" id="nin-r4" x="144.5" y="202.5" width="140" height="26" rx="4"/>
<text class="fig-note" x="214" y="219" text-anchor="middle">output</text>
</svg>
```

```html figure=gap
<svg viewBox="0 0 300 206" role="img" aria-label="Global average pooling for three classes. The cat map, 6 8, 4 6, averages to 6. The dog map, 2 0, 1 1, averages to 1. The bird map, 0 1, 0 3, averages to 1. A softmax turns 6, 1, 1 into 0.987, 0.007, 0.007. The cat row is highlighted.">
<style>.gap-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .gap-hi { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .gap-val { fill: var(--surface); stroke: var(--muted); stroke-width: 1.2; }</style>
<defs><marker id="gap-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-note" x="98" y="16" text-anchor="middle">last maps</text>
<text class="fig-note" x="182" y="16" text-anchor="middle">average</text>
<text class="fig-note" x="258" y="16" text-anchor="middle">softmax</text>
<text class="fig-text" x="8" y="54">cat</text>
<g data-count="4">
<rect class="gap-hi" x="76.5" y="28.5" width="22" height="22" data-item/>
<rect class="gap-hi" x="98.5" y="28.5" width="22" height="22" data-item/>
<rect class="gap-hi" x="76.5" y="50.5" width="22" height="22" data-item/>
<rect class="gap-hi" x="98.5" y="50.5" width="22" height="22" data-item/>
</g>
<text class="fig-text" x="87.5" y="43.5" text-anchor="middle">6</text>
<text class="fig-text" x="109.5" y="43.5" text-anchor="middle">8</text>
<text class="fig-text" x="87.5" y="65.5" text-anchor="middle">4</text>
<text class="fig-text" x="109.5" y="65.5" text-anchor="middle">6</text>
<path class="fig-line" d="M126 50 H166" marker-end="url(#gap-arrow)" data-to="gap-v0"/>
<rect class="gap-hi" id="gap-v0" x="166.5" y="37.5" width="32" height="26" rx="4"/>
<text class="fig-text" x="182.5" y="54.5" text-anchor="middle">6</text>
<path class="fig-line" d="M202 50 H228" marker-end="url(#gap-arrow)"/>
<text class="fig-text" x="234" y="54">0.987</text>
<text class="fig-note" x="8" y="114">dog</text>
<g data-count="4">
<rect class="gap-cell" x="76.5" y="88.5" width="22" height="22" data-item/>
<rect class="gap-cell" x="98.5" y="88.5" width="22" height="22" data-item/>
<rect class="gap-cell" x="76.5" y="110.5" width="22" height="22" data-item/>
<rect class="gap-cell" x="98.5" y="110.5" width="22" height="22" data-item/>
</g>
<text class="fig-text" x="87.5" y="103.5" text-anchor="middle">2</text>
<text class="fig-text" x="109.5" y="103.5" text-anchor="middle">0</text>
<text class="fig-text" x="87.5" y="125.5" text-anchor="middle">1</text>
<text class="fig-text" x="109.5" y="125.5" text-anchor="middle">1</text>
<path class="fig-line" d="M126 110 H166" marker-end="url(#gap-arrow)" data-to="gap-v1"/>
<rect class="gap-val" id="gap-v1" x="166.5" y="97.5" width="32" height="26" rx="4"/>
<text class="fig-text" x="182.5" y="114.5" text-anchor="middle">1</text>
<path class="fig-line" d="M202 110 H228" marker-end="url(#gap-arrow)"/>
<text class="fig-note" x="234" y="114">0.007</text>
<text class="fig-note" x="8" y="174">bird</text>
<g data-count="4">
<rect class="gap-cell" x="76.5" y="148.5" width="22" height="22" data-item/>
<rect class="gap-cell" x="98.5" y="148.5" width="22" height="22" data-item/>
<rect class="gap-cell" x="76.5" y="170.5" width="22" height="22" data-item/>
<rect class="gap-cell" x="98.5" y="170.5" width="22" height="22" data-item/>
</g>
<text class="fig-text" x="87.5" y="163.5" text-anchor="middle">0</text>
<text class="fig-text" x="109.5" y="163.5" text-anchor="middle">1</text>
<text class="fig-text" x="87.5" y="185.5" text-anchor="middle">0</text>
<text class="fig-text" x="109.5" y="185.5" text-anchor="middle">3</text>
<path class="fig-line" d="M126 170 H166" marker-end="url(#gap-arrow)" data-to="gap-v2"/>
<rect class="gap-val" id="gap-v2" x="166.5" y="157.5" width="32" height="26" rx="4"/>
<text class="fig-text" x="182.5" y="174.5" text-anchor="middle">1</text>
<path class="fig-line" d="M202 170 H228" marker-end="url(#gap-arrow)"/>
<text class="fig-note" x="234" y="174">0.007</text>
</svg>
```

```html figure=inception
<svg viewBox="0 0 300 202" role="img" aria-label="The Inception module with 1 by 1 reductions. The previous layer, 28 by 28 by 256, feeds four branches side by side. Branch 1: a 1 by 1 convolution with 64 filters. Branch 2: a 1 by 1 convolution down to 96 channels, highlighted, then a 3 by 3 convolution with 128 filters. Branch 3: a 1 by 1 convolution down to 16 channels, highlighted, then a 5 by 5 convolution with 32 filters. Branch 4: 3 by 3 max pooling, then a 1 by 1 convolution with 32 filters, highlighted. The four outputs, 64, 128, 32 and 32 channels, are concatenated into 28 by 28 by 256.">
<style>.inception-one { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
<defs><marker id="inception-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<rect class="fig-box" x="24.5" y="8.5" width="252" height="26" rx="4"/>
<text class="fig-note" x="150.5" y="25.5" text-anchor="middle">previous layer, 28x28x256</text>
<path class="fig-line" d="M40.5 35 V112" marker-end="url(#inception-arrow)" data-to="inception-a3"/>
<rect class="fig-box" id="inception-a3" x="7.5" y="112.5" width="66" height="26" rx="4"/>
<text class="fig-note" x="40.5" y="129.5" text-anchor="middle">1x1, 64</text>
<path class="fig-line" d="M112.5 35 V60" marker-end="url(#inception-arrow)" data-to="inception-b2"/>
<rect class="inception-one" id="inception-b2" x="79.5" y="60.5" width="66" height="26" rx="4"/>
<text class="fig-text" x="112.5" y="77.5" text-anchor="middle">1x1, 96</text>
<path class="fig-line" d="M112.5 87 V112" marker-end="url(#inception-arrow)" data-to="inception-b3"/>
<rect class="fig-box" id="inception-b3" x="79.5" y="112.5" width="66" height="26" rx="4"/>
<text class="fig-note" x="112.5" y="129.5" text-anchor="middle">3x3, 128</text>
<path class="fig-line" d="M184.5 35 V60" marker-end="url(#inception-arrow)" data-to="inception-c2"/>
<rect class="inception-one" id="inception-c2" x="151.5" y="60.5" width="66" height="26" rx="4"/>
<text class="fig-text" x="184.5" y="77.5" text-anchor="middle">1x1, 16</text>
<path class="fig-line" d="M184.5 87 V112" marker-end="url(#inception-arrow)" data-to="inception-c3"/>
<rect class="fig-box" id="inception-c3" x="151.5" y="112.5" width="66" height="26" rx="4"/>
<text class="fig-note" x="184.5" y="129.5" text-anchor="middle">5x5, 32</text>
<path class="fig-line" d="M256.5 35 V60" marker-end="url(#inception-arrow)" data-to="inception-d2"/>
<rect class="fig-box" id="inception-d2" x="223.5" y="60.5" width="66" height="26" rx="4"/>
<text class="fig-note" x="256.5" y="77.5" text-anchor="middle">3x3 pool</text>
<path class="fig-line" d="M256.5 87 V112" marker-end="url(#inception-arrow)" data-to="inception-d3"/>
<rect class="inception-one" id="inception-d3" x="223.5" y="112.5" width="66" height="26" rx="4"/>
<text class="fig-text" x="256.5" y="129.5" text-anchor="middle">1x1, 32</text>
<path class="fig-line" d="M40.5 139 V166" marker-end="url(#inception-arrow)" data-to="inception-cat"/>
<text class="fig-note" x="46" y="157">64</text>
<path class="fig-line" d="M112.5 139 V166" marker-end="url(#inception-arrow)" data-to="inception-cat"/>
<text class="fig-note" x="118" y="157">128</text>
<path class="fig-line" d="M184.5 139 V166" marker-end="url(#inception-arrow)" data-to="inception-cat"/>
<text class="fig-note" x="190" y="157">32</text>
<path class="fig-line" d="M256.5 139 V166" marker-end="url(#inception-arrow)" data-to="inception-cat"/>
<text class="fig-note" x="262" y="157">32</text>
<rect class="fig-box" id="inception-cat" x="24.5" y="166.5" width="252" height="26" rx="4"/>
<text class="fig-text" x="150.5" y="183.5" text-anchor="middle">concatenate: 28x28x256</text>
</svg>
```

```html figure=inception-cost
<svg viewBox="0 0 300 158" role="img" aria-label="Multiplications in the 3 by 3 and 5 by 5 branches of the Inception module, as two bars on one scale. Naive: 231.2 million for the 3 by 3 convolution and 160.6 million for the 5 by 5, 391.8 million in all. With 1 by 1 reductions: 19.3 million for the 1 by 1 to 96, 86.7 million for the 3 by 3, 3.2 million for the 1 by 1 to 16 and 10.0 million for the 5 by 5, 119.2 million in all, with the 1 by 1 parts highlighted. About 3.3 times fewer.">
<style>.inception-cost-big { fill: var(--muted); fill-opacity: 0.22; stroke: var(--muted); } .inception-cost-one { fill: var(--accent); fill-opacity: 0.5; stroke: var(--accent); } .inception-cost-fill { stroke: none; } .inception-cost-edge { fill: none; }</style>
<text class="fig-text" x="16" y="22">naive: 391.8 M</text>
<rect class="inception-cost-big inception-cost-fill" x="16.0" y="30" width="159.34" height="20" data-value="231.211008" data-dim="w"/><rect class="inception-cost-big inception-cost-edge" x="16.0" y="30" width="159.34" height="20"/>
<rect class="inception-cost-big inception-cost-fill" x="175.34" y="30" width="110.66" height="20" data-value="160.5632" data-dim="w"/><rect class="inception-cost-big inception-cost-edge" x="175.34" y="30" width="110.66" height="20"/>
<text class="fig-text" x="95.7" y="44" text-anchor="middle">3x3</text>
<text class="fig-text" x="230.7" y="44" text-anchor="middle">5x5</text>
<text class="fig-text" x="16" y="82">with 1x1: 119.2 M</text>
<rect class="inception-cost-one inception-cost-fill" x="16.0" y="90" width="13.28" height="20" data-value="19.267584" data-dim="w"/><rect class="inception-cost-one inception-cost-edge" x="16.0" y="90" width="13.28" height="20"/>
<rect class="inception-cost-big inception-cost-fill" x="29.28" y="90" width="59.75" height="20" data-value="86.704128" data-dim="w"/><rect class="inception-cost-big inception-cost-edge" x="29.28" y="90" width="59.75" height="20"/>
<rect class="inception-cost-one inception-cost-fill" x="89.03" y="90" width="2.21" height="20"/><rect class="inception-cost-one inception-cost-edge" x="89.03" y="90" width="2.21" height="20"/>
<rect class="inception-cost-big inception-cost-fill" x="91.25" y="90" width="6.92" height="20"/><rect class="inception-cost-big inception-cost-edge" x="91.25" y="90" width="6.92" height="20"/>
<text class="fig-text" x="59.2" y="104" text-anchor="middle">3x3</text>
<text class="fig-note" x="104" y="104">1x1, 5x5</text>
<text class="fig-note" x="16" y="130">1x1 19.3 + 3x3 86.7</text>
<text class="fig-note" x="16" y="146">+ 1x1 3.2 + 5x5 10.0 (millions)</text>
</svg>
```
