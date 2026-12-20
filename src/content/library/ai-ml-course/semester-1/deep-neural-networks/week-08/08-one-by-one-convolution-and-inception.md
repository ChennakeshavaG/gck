---
title: "[Draft] The 1 x 1 convolution, bottlenecks and the Inception module"
date: 2026-12-20
description: "A 1 by 1 convolution mixes the channels at each pixel and leaves the height and width alone. Used to squeeze 256 channels down to 64 before an expensive convolution, it cuts the weights and the multiplications by about ten times, and it is what makes Network in Network, GoogLeNet's Inception module and ResNet's bottleneck block affordable."
---

Through a CNN the feature maps get smaller and the stack of them gets deeper: a $224 \times 224 \times 3$ image becomes $28 \times 28 \times 256$ a few layers in ([Convolution across colour channels, and stacks of feature maps](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/)). Every filter reaches through all the channels of its input, so deep in a network one 5 by 5 filter on 256 channels has $5 \times 5 \times 256 = 6{,}400$ weights, and a layer of 256 such filters has more than 1.6 million. A filter of size 1 by 1 changes the number of channels for a small fraction of that.

## A 1 by 1 convolution mixes the channels at each pixel

```figure
onebyone
A 1 by 1 convolution keeps the height and width and changes the number of channels, here from 6 to 3. At each pixel it is a small fully connected layer from that pixel's 6 channel values to 3 outputs, with the same weights at every pixel.
```

A **1 by 1 convolution** is a convolution whose kernel is 1 pixel high and 1 pixel wide. Like every filter it reaches through all the channels of its input, so on an input of $H \times W \times C_{in}$ the kernel is $1 \times 1 \times C_{in}$. At each position it multiplies the $C_{in}$ values of one pixel by its $C_{in}$ weights and adds them and a bias:

$$
\text{Output}(i, j) = \sum_{c=1}^{C_{in}} \text{Input}(i, j, c) \cdot w_c + b
$$

Here $(i, j)$ is the pixel's row and column, $\text{Input}(i, j, c)$ is the value of that pixel in channel $c$, $w_c$ is the filter's weight for channel $c$, and $b$ is its bias. A layer with $C_{out}$ such filters gives $C_{out}$ maps, so it turns $H \times W \times C_{in}$ into $H \times W \times C_{out}$.

At first sight a 1 by 1 filter looks useless: it sees a single pixel, so it cannot find an edge or any other shape. What it does see is every channel of that pixel. After a few layers each channel is a feature, such as "vertical edge here" or "fur texture here", and a 1 by 1 filter computes a new feature as a weighted mix of all of them, at that one place. It never looks at neighbouring pixels.

In the figure, 6 channel values go in and 3 come out, through $6 \times 3 = 18$ weights and 3 biases, and the same 21 numbers are used at every pixel of the map. Written as code, the layer is one small dense layer called in a loop:

```java
// A 1 x 1 convolution: the same small dense layer applied to every pixel.
for (int i = 0; i < H; i++)
    for (int j = 0; j < W; j++)
        // C_in numbers in, C_out numbers out
        out[i][j] = dense.apply(in[i][j]);
```

With the input laid out as a matrix of one row per pixel and one column per channel, $(H \cdot W) \times C_{in}$, the whole layer is one product with a weight matrix of $C_{in} \times C_{out}$, as for a fully connected layer, with the pixels playing the part of the examples in a batch ([A network with two hidden layers: the forward pass, the parameters, and predictions](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/#one-layer-is-one-matrix-product)). Its parameter count follows the rule for any convolution layer ([Counting the parameters of a CNN, layer by layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/)) with $K = 1$:

$$
(1 \times 1 \times C_{in} + 1) \times C_{out}
$$

For example, 64 filters of $1 \times 1$ on a $28 \times 28 \times 256$ map give $28 \times 28 \times 64$, and the layer has $(256 + 1) \times 64 = 16{,}448$ parameters.

A 1 by 1 convolution has three uses:

- **Changing the number of channels.** It reduces them, 256 to 64 above, or raises them, while the height and width stay the same. The number of channels is also called the width of the layer. Reducing the channels this way is sometimes called **cross-channel pooling**: it pools across the channels at one pixel, where ordinary pooling works across neighbouring pixels in one channel.
- **Adding a non-linear layer cheaply.** Followed by ReLU, $\max(0, z)$ ([Choosing activation functions: slopes, the vanishing gradient and ReLU](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/)), it adds one more layer that bends its input ([XOR, the limit of one line, and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/)), at the cost of $C_{in} \times C_{out}$ weights and no change in size.
- **Saving computation.** Squeezing the channels before an expensive 3 by 3 or 5 by 5 convolution makes that convolution much cheaper, as the next sections work out. Inception and ResNet both do this.

Shrinking a map is done by stride or pooling ([Stride, padding and the output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/)); a 1 by 1 layer works only across the channels.

## A 1 by 1 convolution with two filters, by hand

The input is 2 by 2 pixels with 3 channels. The layer has two filters of $1 \times 1 \times 3$, so the output is 2 by 2 with 2 channels. Before reading the panels, work out the output of filter 1 at the top left pixel, whose channel values are 2, 3 and 1.

```figure
worked
Each filter has one weight per channel, written under that channel. At each pixel, multiply the pixel's three channel values by the three weights, add, and add the bias. The highlighted pixel gives 2 in map 1 and 4 in map 2.
```

At the top left pixel the three channel values are $[2, 3, 1]$. Filter 1 has the weights $[1, -1, 2]$ and bias 1; filter 2 has $[0, 2, -1]$ and bias $-1$:

$$
\begin{aligned}
\text{filter 1:} \quad & 1(2) + (-1)(3) + 2(1) + 1 = 2 - 3 + 2 + 1 = 2 \\
\text{filter 2:} \quad & 0(2) + 2(3) + (-1)(1) - 1 = 0 + 6 - 1 - 1 = 4
\end{aligned}
$$

So the top left pixel of the output is $[2, 4]$. The other three pixels work the same way, each from its own three values only:

$$
\begin{aligned}
(0, 1),\ [1, 4, 2]: \quad & 1 - 4 + 4 + 1 = 2, \quad 0 + 8 - 2 - 1 = 5 \\
(1, 0),\ [3, 2, 4]: \quad & 3 - 2 + 8 + 1 = 10, \quad 0 + 4 - 4 - 1 = -1 \\
(1, 1),\ [2, 1, 3]: \quad & 2 - 1 + 6 + 1 = 8, \quad 0 + 2 - 3 - 1 = -2
\end{aligned}
$$

Map 1 is $[[2, 2], [10, 8]]$ and map 2 is $[[4, 5], [-1, -2]]$. No output value depends on a neighbouring pixel: changing the bottom right pixel of the input would change only the bottom right of each map. The layer has $(3 + 1) \times 2 = 8$ parameters. A ReLU after it would turn the two negative values of map 2 into 0.

## The bottleneck: squeeze, convolve, expand

```figure
bottleneck
Two ways from 256 channels to 256 channels, with each bar drawn as wide as its number of channels. The bottleneck squeezes to 64 channels, does the 5 by 5 convolution there, and expands back to 256, with about 12 times fewer weights. Biases are left out.
```

A 5 by 5 convolution that keeps 256 channels has 256 filters of $5 \times 5 \times 256$:

$$
5 \times 5 \times 256 \times 256 = 1{,}638{,}400
$$

weights, leaving out the biases. The bottleneck design does the same job in three steps: a 1 by 1 convolution squeezes the 256 channels to 64, the 5 by 5 convolution works on those 64, and a second 1 by 1 convolution expands the result back to 256:

$$
256 \times 64 + 25 \times 64 \times 64 + 64 \times 256 = 16{,}384 + 102{,}400 + 16{,}384 = 135{,}168
$$

That is about 12 times fewer weights ($1{,}638{,}400 / 135{,}168 = 12.1$), for the same input and output shapes. This three-step pattern is called a **bottleneck**, after the narrow neck in the middle, where the data passes through few channels. Using the 5 by 5 layer itself to cut the channels would waste most of its weights on a job a 1 by 1 layer does for a 25th of the price per channel pair.

The saving comes from where the weights of a convolution go: a layer has $K \times K \times C_{in} \times C_{out}$ weights, so it grows with the channels in and the channels out multiplied together. Squeezing 256 to 64 divides both by 4, so the 5 by 5 layer needs 16 times fewer weights, and the two 1 by 1 layers add back only a little. For $C$ channels outside, $C/4$ inside and a $K \times K$ kernel, the ratio is

$$
\frac{K^2 C^2}{C \cdot \frac{C}{4} + K^2 \left(\frac{C}{4}\right)^2 + \frac{C}{4} \cdot C} = \frac{16 K^2}{8 + K^2}
$$

which is $400/33 = 12.1$ for a 5 by 5 kernel and $144/17 = 8.5$ for a 3 by 3. The larger the kernel, the more a bottleneck saves, because the expensive layer is a larger part of the total.

### The 3 by 3 bottleneck on 56 by 56 by 256, with biases

The input is $56 \times 56 \times 256$. The task is to compare a 3 by 3 convolution from 256 channels to 256, with padding 1 so the output stays $56 \times 56 \times 256$, against a bottleneck that reduces to 64 channels with a 1 by 1 convolution, applies the 3 by 3 convolution, and expands back to 256. Each layer gets one bias per filter, so the rule $(K \times K \times C_{in} + 1) \times C_{out}$ applies to each:

$$
\begin{aligned}
\text{direct:} \quad & (3 \times 3 \times 256 + 1) \times 256 = 2{,}305 \times 256 = 590{,}080 \\
\text{reduce:} \quad & (1 \times 1 \times 256 + 1) \times 64 = 257 \times 64 = 16{,}448 \\
\text{3 by 3:} \quad & (3 \times 3 \times 64 + 1) \times 64 = 577 \times 64 = 36{,}928 \\
\text{expand:} \quad & (1 \times 1 \times 64 + 1) \times 256 = 65 \times 256 = 16{,}640
\end{aligned}
$$

The bottleneck has

$$
16{,}448 + 36{,}928 + 16{,}640 = 70{,}016
$$

parameters, and $590{,}080 / 70{,}016 = 8.4$, so it has about 8.4 times fewer. Without the biases the counts are 589,824 and 69,632, a ratio of 8.5, which is the formula above: the biases change almost nothing. The height and width, 56 by 56, appear nowhere in the counts, since a filter's weights are the same at every position. This block, with a shortcut added around it, is the bottleneck block of ResNet-50, ResNet-101 and ResNet-152 ([Residual connections, and the CNNs everyone builds on](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/)).

The squeeze has a price. Every value that reaches the 5 by 5 or 3 by 3 layer has passed through only 64 channels, so whatever the 256 channels held that 64 weighted mixes cannot keep is lost. A neck that is too narrow hurts accuracy. The width of the neck is a design choice, and a quarter of the outside width, as here, is a common one.

## Multiplications as well as weights

Weights measure the size of a layer; multiplications measure the work it does on each image. A layer does $H_{out} W_{out} C_{out} K^2 C_{in}$ multiplications, one per weight of a filter for each output value ([Convolution across colour channels, and stacks of feature maps](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/#through-the-network-smaller-maps-more-channels)). Each is followed by an addition, so this is also the number of multiply-add operations. Unlike the parameter count, it grows with the size of the map.

### The cost of a 5 by 5 convolution on 28 by 28 by 192, with and without a 1 by 1 reduction

The input is $28 \times 28 \times 192$, and the layer is a 5 by 5 convolution with 32 filters and same padding, so the output is $28 \times 28 \times 32$, which has $28 \times 28 = 784$ positions per map. Directly, each of the $784 \times 32$ output values needs $5 \times 5 \times 192 = 4{,}800$ multiplications. With a 1 by 1 convolution to 16 channels first, the 1 by 1 layer gives $784 \times 16$ values of 192 multiplications each, and the 5 by 5 layer then needs only $5 \times 5 \times 16 = 400$ per value:

$$
\begin{aligned}
\text{direct:} \quad & 784 \times 32 \times 4{,}800 = 120{,}422{,}400 \\
\text{1 by 1 to 16:} \quad & 784 \times 16 \times 192 = 2{,}408{,}448 \\
\text{then 5 by 5:} \quad & 784 \times 32 \times 400 = 10{,}035{,}200
\end{aligned}
$$

The reduced version costs

$$
2{,}408{,}448 + 10{,}035{,}200 = 12{,}443{,}648
$$

multiplications, about 12.4 million against 120.4 million, roughly ten times fewer ($120.4 / 12.4 = 9.7$), with the same $28 \times 28 \times 32$ output.

In the demo the slider sets $c$, the number of channels the 1 by 1 layer squeezes to. The orange bar is the direct 5 by 5 convolution. The blue bar has two parts: darker blue for the 1 by 1 layer, lighter blue for the 5 by 5 after it, as the key under the bar shows. Before dragging, guess the value of $c$ at which the two bars are the same length.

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

The two bars meet at about $c = 155$. Below that the squeeze saves work, and at $c = 4$ it is almost 39 times cheaper; above it the extra 1 by 1 layer costs more than it saves, and at $c = 192$, no squeeze at all, the reduced version is about 1.24 times dearer. The demo counts only work, not accuracy, which a narrow neck costs (see the bottleneck section above).

## Network in Network: a small network at every patch

```figure
nin
An ordinary convolution computes one weighted sum per filter and a ReLU. A Network in Network block follows its convolution with two 1 by 1 convolutions, each with a ReLU, which act as a small multi-layer network at every position.
```

An ordinary convolution layer computes, at each patch $x$ and for each filter, one weighted sum and a ReLU: $y = \max(0, w^T x + b)$, where $w$ holds the filter's weights and $b$ its bias. Each filter is a linear pattern detector followed by a bend. **Network in Network** (NiN), a design published in 2013, replaces that single step with a small multi-layer perceptron, a fully connected network with hidden layers ([How hidden layers bend the boundary](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/)), run on every patch:

$$
\begin{aligned}
h_1 &= \max(0, W_1^T x + b_1) \\
h_2 &= \max(0, W_2^T h_1 + b_2) \\
y &= \max(0, W_3^T h_2 + b_3)
\end{aligned}
$$

Here $h_1$ and $h_2$ are the hidden layers of the small network, and $W_1, W_2, W_3$ and $b_1, b_2, b_3$ its weights and biases. This layer is called **MLPconv**. In practice it is built from layers already met: the first line is an ordinary $k \times k$ convolution with ReLU, and the next two are 1 by 1 convolutions with ReLU, since a 1 by 1 convolution is a fully connected layer applied at every position. A NiN block is therefore one convolution followed by two 1 by 1 convolutions, as in the figure. NiN was the first network to use 1 by 1 convolutions this way, to add non-linear layers that mix channels, and the idea was taken up by GoogLeNet, ResNet and MobileNet, a network built to run on phones.

The whole network for $224 \times 224$ colour images stacks four NiN blocks with max pooling between them:

| Layer | What it does | Output |
| --- | --- | --- |
| input | colour image | $224 \times 224 \times 3$ |
| NiN block 1 | 11 by 11 convolution, 96 filters | $54 \times 54 \times 96$ |
| max pool | 3 by 3, stride 2 | $26 \times 26 \times 96$ |
| NiN block 2 | 5 by 5 convolution, 256 filters | $26 \times 26 \times 256$ |
| max pool | 3 by 3, stride 2 | $12 \times 12 \times 256$ |
| NiN block 3 | 3 by 3 convolution, 384 filters | $12 \times 12 \times 384$ |
| max pool | 3 by 3, stride 2 | $5 \times 5 \times 384$ |
| NiN block 4 | 3 by 3 convolution, 1,000 filters | $5 \times 5 \times 1{,}000$ |
| global average pooling | the mean of each map | $1 \times 1 \times 1{,}000$ |
| softmax | one probability per class | 1,000 classes |

The sizes follow the output-size formula of [Stride, padding and the output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/) when block 1 uses stride 4 with no padding, $\lfloor (224 - 11)/4 \rfloor + 1 = 54$, blocks 2 to 4 use same padding, and each pool rounds down: $\lfloor (54 - 3)/2 \rfloor + 1 = 26$, then 12, then 5. The last block has 1,000 filters, one per class, and the network ends without any fully connected layer.

## Global average pooling in place of the fully connected end

```figure
gap
The last layer has one map per class. Global average pooling reduces each map to its mean, and a softmax turns the means into probabilities. It learns nothing: there are no weights between the maps and the softmax.
```

**Global average pooling** replaces each whole feature map by the mean of its values, so $H \times W \times C$ becomes $1 \times 1 \times C$, one number per channel:

$$
\text{Output}_c = \frac{1}{H \times W} \sum_{i=1}^{H} \sum_{j=1}^{W} \text{FeatureMap}_c(i, j)
$$

Here $\text{FeatureMap}_c(i, j)$ is the value at row $i$ and column $j$ of channel $c$, and the sums add all $H \times W$ values of that channel. It is average pooling ([Convolution, ReLU and pooling, one step at a time](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/)) with a window as large as the whole map. In the figure the cat map averages to $(6 + 8 + 4 + 6)/4 = 6$, the dog map to $(2 + 0 + 1 + 1)/4 = 1$ and the bird map to $(0 + 1 + 0 + 3)/4 = 1$. A softmax ([Softmax: turning K scores into probabilities](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/)) turns $[6, 1, 1]$ into about $[0.987, 0.007, 0.007]$.

In NiN each of the last 1,000 maps belongs to one class, so its mean is that class's score. The usual end of a CNN does the same job differently: it flattens the last maps into one row and passes it through fully connected layers ([How a CNN is built: layers of features, pooling, and the fully connected end](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/)). For NiN's last maps of $5 \times 5 \times 1{,}000$ that row would have 25,000 numbers, and one fully connected layer to 1,000 classes would need

$$
25{,}000 \times 1{,}000 + 1{,}000 = 25{,}001{,}000
$$

parameters. Global average pooling needs none. The fully connected end has three problems that this removes:

- **Its weights.** In most CNNs the fully connected end holds most of the parameters ([Counting the parameters of a CNN, layer by layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/)), and with them most of the risk of overfitting ([Fitting too little and too much: bias, variance and overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/)). Global average pooling has nothing to overfit.
- **A fixed input size.** The length of the flattened row depends on the size of the image, so a fully connected end accepts only images of the size it was built for. A mean can be taken over a map of any size.
- **No link to place.** Flattening mixes every position of every map into one row. With global average pooling each class score comes from one map, which still says where in the image that class was found.

NiN has fewer parameters than AlexNet, the large network of 2012 ([Residual connections, and the CNNs everyone builds on](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/)), although it is deeper.

## Inception: several filter sizes side by side

The same object can fill most of one photo and a small corner of another, so the right filter size for a layer is hard to choose: 1 by 1, 3 by 3 or 5 by 5. The **Inception module** uses all of them at once. Its first form, called the naive module, sends the previous layer's output through four branches in parallel, a 1 by 1 convolution, a 3 by 3 convolution, a 5 by 5 convolution and a 3 by 3 max pooling, and joins their outputs. Each branch looks at a different size of patch, and training decides how much each one counts in each layer.

The outputs are joined by **filter concatenation**: the maps of all branches are stacked along the channel direction, one stack behind the other, so a branch with 64 maps and a branch with 128 give 192 channels. Stacking needs every branch to keep the same height and width, so each convolution runs at stride 1 with same padding ($p = 1$ for 3 by 3, $p = 2$ for 5 by 5), and the pooling runs at stride 1 with padding 1.

The naive module has two problems. The 3 by 3 and 5 by 5 convolutions read all the channels of the previous layer, which deep in a network is hundreds, so the cost explodes. And the pooling branch keeps all its input channels, since pooling never changes the depth: on 256 channels in, with branches of 64, 128 and 32 filters, the output would have $64 + 128 + 32 + 256 = 480$ channels, and the next module would be dearer still. Both problems have the same fix.

```figure
inception
The Inception module with 1 by 1 reductions. The highlighted 1 by 1 convolutions squeeze the channels before the 3 by 3 and 5 by 5 convolutions, and after the pooling. Without them the module is the naive one.
```

The module with dimensionality reduction puts a 1 by 1 convolution in front of each expensive convolution and after the pooling. On an input of $28 \times 28 \times 256$:

- the 1 by 1 branch gives 64 channels;
- a 1 by 1 convolution reduces to 96 channels, then a 3 by 3 convolution gives 128;
- a 1 by 1 convolution reduces to 16 channels, then a 5 by 5 convolution gives 32;
- 3 by 3 max pooling, then a 1 by 1 convolution, gives 32.

Concatenated, that is $64 + 128 + 32 + 32 = 256$ channels, so the output is $28 \times 28 \times 256$, the same depth as the input.

```figure
inception-cost
Multiplications in the 3 by 3 and 5 by 5 branches, on one scale. The 1 by 1 reductions, highlighted, cost little, and they shrink the 3 by 3 and 5 by 5 convolutions after them.
```

The cost of the two expensive branches, counted with the multiplication rule above ($28 \times 28 = 784$ positions):

$$
\begin{aligned}
\text{naive 3 by 3:} \quad & 784 \times 128 \times (3 \times 3 \times 256) = 231{,}211{,}008 \\
\text{naive 5 by 5:} \quad & 784 \times 32 \times (5 \times 5 \times 256) = 160{,}563{,}200 \\
\text{reduce to 96:} \quad & 784 \times 96 \times 256 = 19{,}267{,}584 \\
\text{3 by 3 on 96:} \quad & 784 \times 128 \times (3 \times 3 \times 96) = 86{,}704{,}128 \\
\text{reduce to 16:} \quad & 784 \times 16 \times 256 = 3{,}211{,}264 \\
\text{5 by 5 on 16:} \quad & 784 \times 32 \times (5 \times 5 \times 16) = 10{,}035{,}200
\end{aligned}
$$

The naive branches cost about 391.8 million multiplications, the reduced ones about 119.2 million, a reduction of about 3.3 times. (A total of 118 million, which is sometimes given, comes from rounding each of the four parts down before adding them.) Both totals count only the two branches that the reductions change. The 1 by 1 branch of 64 filters and the 1 by 1 after the pooling add about 12.8 million and 6.4 million to the module.

## GoogLeNet: Inception modules in a stack

GoogLeNet, the network that introduced the Inception module, won the ImageNet image classification challenge (ILSVRC) of 2014. ImageNet is a large collection of labelled photos ([Transfer learning, and what CNNs are used for](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/)), and GoogLeNet's top-5 error was 6.67%, which is one minus the top-5 accuracy of [Scoring a multi-class model: per-class metrics, averages and top-K](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/#top-k-accuracy). It is 22 layers deep, very deep for 2014, and has about 5 million parameters, 12 times fewer than AlexNet.

| Layer | Output | Note |
| --- | --- | --- |
| conv 7 by 7, stride 2 | $112 \times 112 \times 64$ | |
| max pool 3 by 3, stride 2 | $56 \times 56 \times 64$ | |
| conv 3 by 3, stride 1 | $56 \times 56 \times 192$ | |
| max pool 3 by 3, stride 2 | $28 \times 28 \times 192$ | |
| Inception (3a) | $28 \times 28 \times 256$ | first module |
| Inception (3b) | $28 \times 28 \times 480$ | |
| max pool 3 by 3, stride 2 | $14 \times 14 \times 480$ | |
| Inception (4a to 4e) | $14 \times 14 \times 512$ to $832$ | 5 modules |
| max pool 3 by 3, stride 2 | $7 \times 7 \times 832$ | |
| Inception (5a, 5b) | $7 \times 7 \times 832$ to $1{,}024$ | 2 modules |
| global average pooling | $1 \times 1 \times 1{,}024$ | as in NiN |
| dropout, 40% | $1 \times 1 \times 1{,}024$ | against overfitting |
| fully connected and softmax | 1,000 classes | output |

Nine Inception modules are stacked, with max pooling between groups of them to halve the height and width. The module above, with 256 channels in, has the channel counts of the first module, 3a, whose real input has 192 channels. The 5 by 5 example above, 192 channels reduced to 16 and then 32 filters of 5 by 5 on $28 \times 28$, is 3a's 5 by 5 branch. Dropout switches off a random 40% of the values in each training step ([Using the trained model, and learning that generalises](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/#regularization-named)). The end borrows NiN's global average pooling, then adds one fully connected layer to the 1,000 classes. Most later networks end the same way.

GoogLeNet also had **auxiliary classifiers**: two small extra outputs attached partway up the network, each with its own softmax and loss, used only in training. Their losses are added to the main loss with a smaller weight, so the early layers also get a gradient from a nearby output, as well as from the main output 22 layers away, which helps against the vanishing gradient ([How gradients shrink with depth, and the derivatives to remember](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/)). They are removed when the trained network is used.

Two more things make the design work. The connections are sparse: a 3 by 3 or 5 by 5 filter reads directly only the few channels its own 1 by 1 layer gives it, not every channel of the layer before. And with the cost held down by the bottlenecks, the network can be made both deeper and wider and still have far fewer parameters than VGG, a 2014 network of 3 by 3 layers with 138 million parameters ([Residual connections, and the CNNs everyone builds on](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/#vgg-only-3-by-3-kernels)).

Later versions changed the module:

| Version | Year | What it added |
| --- | --- | --- |
| Inception v1 (GoogLeNet) | 2014 | the module above |
| Inception v2 | 2015 | batch normalization |
| Inception v3 | 2015 | factorized convolutions |
| Inception v4 and Inception-ResNet | 2016 | Inception-ResNet adds residual connections |

Batch normalization, from [Using the trained model, and learning that generalises](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/#regularization-named), steadies the values coming out of each layer and lets deep networks train faster. A factorized convolution replaces one convolution by smaller ones that cover the same patch. Two 3 by 3 layers in a row see the same 5 by 5 patch as one 5 by 5 layer ([The receptive field: how much of the image one value sees](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/)), and with $n$ channels in and out they cost $9n^2 + 9n^2 = 18n^2$ multiplications per output position against $25n^2$, 28% fewer. A 3 by 3 layer can in turn be replaced by a 3 by 1 layer followed by a 1 by 3, $3n^2 + 3n^2 = 6n^2$ against $9n^2$, 33% fewer. Inception v4 and Inception-ResNet came out together in 2016; the second combines Inception modules with the residual connections of ResNet ([Residual connections, and the CNNs everyone builds on](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/)).

## What to remember

- A 1 by 1 convolution is a fully connected layer across the channels, applied at every pixel with the same weights. It turns $H \times W \times C_{in}$ into $H \times W \times C_{out}$ and has $(C_{in} + 1) \times C_{out}$ parameters. It never looks at neighbouring pixels and never changes the height and width.
- It changes the number of channels, adds a cheap non-linear layer when followed by ReLU, and makes a following 3 by 3 or 5 by 5 convolution cheaper by squeezing its input.
- A bottleneck squeezes, convolves and expands: 256 to 64, the $K \times K$ convolution on 64, back to 256. It has $16K^2/(8 + K^2)$ times fewer weights: about 12 for a 5 by 5, 8.5 for a 3 by 3. Too narrow a neck loses information.
- A convolution layer does $H_{out} W_{out} C_{out} K^2 C_{in}$ multiplications. Its parameters do not depend on the map size; its work does.
- Network in Network puts a small multi-layer network at every patch (a convolution and two 1 by 1 convolutions, each with ReLU) and ends with global average pooling, which reduces each map to its mean and has no parameters.
- The Inception module runs 1 by 1, 3 by 3, 5 by 5 and pooling branches side by side and concatenates their maps. The 1 by 1 reductions cut its two expensive branches from 391.8 to 119.2 million multiplications on $28 \times 28 \times 256$. GoogLeNet stacks nine modules into 22 layers with about 5 million parameters.

## Test yourself

1. A 1 by 1 convolution with 32 filters is applied to a $14 \times 14 \times 512$ map. Give the output shape, the number of parameters and the number of multiplications.
2. A pixel has the channel values $[3, 5, 4]$. Give the output of a 1 by 1 filter with weights $[2, 0, -1]$ and bias 0, and of one with weights $[1, 1, 1]$ and bias $-5$.
3. A 7 by 7 convolution keeps 256 channels. Count its weights directly and through a bottleneck of 64 channels, without biases, and check the ratio against $16K^2/(8 + K^2)$.
4. Which fits each need: a 1 by 1 convolution, pooling, or global average pooling? (a) Cut a $14 \times 14 \times 512$ map to $14 \times 14 \times 128$. (b) Halve a $56 \times 56 \times 64$ map to $28 \times 28 \times 64$. (c) Let a classifier accept images of any size.
5. "A 1 by 1 convolution sees only one pixel, so it cannot learn anything a network needs." Say what is wrong with this sentence.
6. GoogLeNet's last maps are $7 \times 7 \times 1{,}024$. Count the parameters of a fully connected layer to 1,000 classes after flattening them, and after global average pooling.
7. From [Stride, padding and the output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/): why must every branch of an Inception module keep the height and width of its input, and what padding does the 5 by 5 branch need at stride 1?
8. Draw the Inception module with 1 by 1 reductions from memory, with the channel count of every convolution, and mark the convolutions that are reductions.

> **Answers.**
>
> 1. The output is $14 \times 14 \times 32$.
>
>    $$
>    \begin{aligned}
>    \text{parameters:} \quad & (512 + 1) \times 32 = 16{,}416 \\
>    \text{multiplications:} \quad & 14 \times 14 \times 32 \times 512 \\
>    & = 3{,}211{,}264
>    \end{aligned}
>    $$
>
> 2. The first gives $2 \times 3 + 0 \times 5 - 1 \times 4 + 0 = 2$. The second gives $3 + 5 + 4 - 5 = 7$.
> 3. Without biases:
>
>    $$
>    \begin{aligned}
>    \text{directly:} \quad & 7 \times 7 \times 256 \times 256 = 3{,}211{,}264 \\
>    \text{bottleneck:} \quad & 256 \times 64 + 49 \times 64 \times 64 + 64 \times 256 \\
>    & = 16{,}384 + 200{,}704 + 16{,}384 = 233{,}472 \\
>    \text{ratio:} \quad & 3{,}211{,}264 / 233{,}472 = 13.75
>    \end{aligned}
>    $$
>
>    The formula gives $16 \times 49 / 57 = 13.75$ too.
>
> 4. (a) A 1 by 1 convolution with 128 filters: it changes the channels and keeps 14 by 14. (b) 2 by 2 pooling at stride 2: it halves the height and width and keeps the channels. (c) Global average pooling: it gives one number per map whatever the map's size, so nothing after it depends on the image size.
> 5. It sees one pixel, but all the channels of that pixel, and each channel is a feature found by the layers before. It learns weighted mixes of those features, which can make new features, reduce or raise the number of channels, and, with a ReLU, add a non-linear layer.
> 6. Flattened, the row has $7 \times 7 \times 1{,}024 = 50{,}176$ numbers; after global average pooling there are 1,024:
>
>    $$
>    \begin{aligned}
>    \text{flattened:} \quad & 50{,}176 \times 1{,}000 + 1{,}000 = 50{,}177{,}000 \\
>    \text{pooled:} \quad & 1{,}024 \times 1{,}000 + 1{,}000 = 1{,}025{,}000
>    \end{aligned}
>    $$
>
>    The pooling itself has no parameters.
>
> 7. The branches are joined by stacking their maps along the channels, which works only if all maps have the same height and width. Same padding at stride 1 needs $p = (k - 1)/2$, so $p = 2$ for the 5 by 5 branch: $(28 + 2 \times 2 - 5)/1 + 1 = 28$.
> 8. The previous layer, $28 \times 28 \times 256$, feeds four branches: 1 by 1 with 64; 1 by 1 to 96 then 3 by 3 with 128; 1 by 1 to 16 then 5 by 5 with 32; 3 by 3 max pooling then 1 by 1 with 32. They are concatenated into $28 \times 28 \times 256$. The reductions are the 1 by 1 to 96, the 1 by 1 to 16 and the 1 by 1 after the pooling.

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
