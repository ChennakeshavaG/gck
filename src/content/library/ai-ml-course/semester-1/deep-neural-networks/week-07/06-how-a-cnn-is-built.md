---
title: "How a CNN is built: layers of features, pooling, and the fully connected end"
date: 2026-12-13
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Convolution finds small patterns, pooling shrinks the grid, the two repeat so later layers see larger parts of the image, and what is left becomes one row for a fully connected network that gives the class scores."
---

A fully connected network on images has [far too many weights and no notion of which pixels are neighbours](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/). A [kernel](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/), a small grid of weights slid over the image, answers both problems: it is small and the same at every position, so it uses few weights, and it looks at a local patch, so it knows which pixels sit next to each other. Its grid of results is a [feature map](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/).

One convolution finds one kind of small pattern per kernel. A whole object needs more: convolutions stacked, the grid shrunk between them, and fully connected layers at the end for the decision. This post walks through that full structure.

## What a CNN is

A **convolutional neural network (CNN)** ([named earlier](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/)) is a deep neural network for data laid out on a grid, such as an image, where the position of each value relative to its neighbours carries meaning. Early layers respond to simple patterns: edges and corners. Later layers combine those into whole objects, such as faces or cars. The design is loosely inspired by the visual cortex, the part of the brain that handles sight: cells near the start of the path respond to small edges, and cells further on respond to larger shapes.

Three properties make a CNN suit images:

1. **Translation invariance.** An object is recognised wherever it sits in the image. Translation here means the whole object moved along, not turned, not resized.
2. **Local patterns.** Each value is computed from a small patch, so a small detail such as an edge is found on its own.
3. **Hierarchical features.** Simple features come first, combined into more complex ones layer by layer. This is the [hierarchical representation](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/) seen before.

A CNN is also efficient: in its convolution layers it has far fewer parameters than fully connected layers on the same image, and convolutions at different positions can be computed in parallel.

## Moving the object: equivariance and invariance

The kernel $[0, 1, -1]$ gives 10 where a bright pixel (10) meets a dark one (0), with the bright side on the left. That was the [convolution-by-hand example](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/). The same three weights are used at every position, so the kernel finds the edge wherever the edge is.

Consider two one-row images put through that kernel. Image A is 10, 10, 10, 0, 0 and gives the feature map 0, 10, 0. Image B has the edge one column further left: 10, 10, 0, 0, 0, and gives 10, 0, 0. In both maps the largest value is 10. The 10 in the map moves with the edge, but the largest value does not change.

```figure
anywhere
Two images through the same kernel. The 10 in the map moves with the edge. The largest value stays 10.
```

Those are two different properties:

- **Equivariance.** The input moves, the output moves the same way. The feature map is equivariant: the 10 shifts one column left when the edge does.
- **Invariance.** The input moves, the output stays the same. This is what you want of the final answer: a cat should be "cat" wherever it sits. Here the largest value, 10, is the same both times.

In symbols, equivariance says:

$$
f(\pi[I]) = \psi[f(I)]
$$

$I$ is the image, $\pi$ is the move applied to the image, $f$ is the layer (image to feature map), and $\psi$ is the matching move of the map. The equation reads: move the image then compute the map, and you get the same result as computing the map then moving it. This holds exactly at stride 1 and away from the borders, when the pattern stays inside the image. With a larger stride it holds exactly only for moves by whole multiples of the stride.

Invariance says $g(\pi[I]) = g(I)$, where $g$ is the whole network, image to class. No single part of a CNN gives full invariance on its own. Each part contributes a piece:

- Convolution alone gives equivariance.
- Pooling (below) absorbs small shifts: when the object moves a pixel or so and the largest values stay inside their blocks, the pooled result does not change.
- Larger moves the network learns from training images that show the object in many places.
- Together, these give translation invariance, in practice approximate rather than guaranteed for every possible shift.

A note on the name: [softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) also has a property called "translation invariance," where one number added to every logit leaves the probabilities unchanged. That is a different idea. In a CNN the thing that moves is the object in the image.

A convolution layer, then, rests on three principles:

1. **Local connectivity** (also called **sparse interactions**): each output is joined only to a [small patch of the input](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/).
2. **Parameter sharing**: the same kernel is used at [every position](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/).
3. **Equivariant representations**: when the input shifts, the feature map shifts with it.

## Features built in layers

Features in a CNN form three levels. Low-level features are edges. Mid-level features are textures and patterns built from edges. High-level features are objects or large parts of them. This is the [hierarchical representation](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/) at work, and you can [see it as edges, parts, and faces](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/) in the figure of an earlier post.

Consider a network trained on photos of birds. Early layers detect short edges. A later layer responds to a beak in one place and a tail in another. The last layers join those into "bird."

The first convolution can find only low-level features, because each of its values sees just a few pixels. The second convolution runs on the first one's feature map, so each of its values combines several values from that map and therefore depends on a larger part of the original image.

Here is a worked example: two convolutions in a row on the 5 by 5 image from [convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/), where every row is 10, 10, 10, 0, 0. Both are at stride 1 with no padding.

Kernel 1 is $[0, 1, -1]$, a 1 by 3 filter. It produces map 1, which is 5 by 3, and every row is 0, 10, 0. (The size follows from [$n - k + 1$](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/): $5 - 3 + 1 = 3$ columns.)

Kernel 2 is 2 by 2, with rows $1, 0$ and $0, 1$. It fits in $5 - 2 + 1 = 4$ positions down and $3 - 2 + 1 = 2$ across, so map 2 is 4 by 2. At the top-left position, the 2 by 2 window of map 1 has rows $0, 10$ and $0, 10$. The weighted sum is:

$$
\begin{aligned}
&0 \times 1 + 10 \times 0 \\
&+ 0 \times 0 + 10 \times 1 \\
&= 10
\end{aligned}
$$

Every window of map 1 holds one column of 10s and one column of 0s, so every value of map 2 is 10.

```figure
stack
Two convolutions in a row. The highlighted value of map 2, its window in map 1, and the patch of the image behind that window.
```

There is no activation between the two convolutions here, to keep the arithmetic short. A real CNN has one after each convolution (see the pipeline below). ReLU would change nothing in this example because no value is negative. Both kernels are picked by hand to show the steps; in a trained network both are learned.

The **receptive field** of a value is the patch of the original image it depends on. For map 1, the receptive field is 1 row by 3 columns: exactly what kernel 1 covers. For map 2, each value reads 2 rows and 2 columns of map 1. The first of those columns covers image columns 1 to 3, and the second covers image columns 2 to 4. So the receptive field of map 2 is 2 rows by 4 columns.

The receptive field grows with each convolution whose kernel is wider than 1. That is how later layers see larger parts of the image, even though no single kernel looks at the whole thing.

So instead of the whole image at once, the network breaks the job into small pieces. Each value of the first layer handles a small patch. Each later layer joins results of the layer before into answers about larger regions.

In a real CNN the first layer gives many maps, one per [filter](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/). A filter of the second layer spans all of them, so it can combine different features: a filter that reads a map of vertical edges and a map of horizontal edges can respond where the two meet, forming a corner.

## Filter sizes and receptive fields

Must every convolution use the same filter size? No. Each layer's filter size is a choice of the designer. Small filters, 3 by 3 or 5 by 5, suit early layers: edges, corners, and short lines are small and must be located precisely. Deeper layers need larger receptive fields to capture whole parts of objects, and they get them by stacking convolutions, even when every filter is small.

```figure
field
One dimension, kernels 3 wide at stride 1. The highlighted value of layer 3 reads 3 values of layer 2, which read 5 of layer 1, which read 7 inputs.
```

When every filter is $k$ wide, every stride is 1, and there is no pooling between layers, a value of layer $L$ depends on this many inputs in each direction:

$$
1 + L\,(k - 1)
$$

The reasoning: you start with 1 input, and each layer adds $k - 1$ in each direction (rows and columns). With 3 by 3 filters that gives a 3 by 3 receptive field after one layer, 5 by 5 after two, and 7 by 7 after three.

Two 3 by 3 layers see the same 5 by 5 patch as a single 5 by 5 layer. Count the weights for each pair of input and output channel, with the same number of channels throughout and biases left out: $2 \times 9 = 18$ against 25. The two-layer version also has an activation between them, which the single layer lacks. For these reasons many modern networks use mostly 3 by 3 filters. [VGG uses them throughout](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/).

Pooling between convolutions makes the receptive field grow even faster. A 2 by 2 pooling at stride 2 halves the grid, so one step of a later filter covers twice as much of the image. Different kernel sizes and strides in general are covered in the [receptive field post](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/).

As a rough guide, here is what tends to happen at each depth in a network with five or more convolution layers. These are tendencies, not fixed borders.

| Layers | What they find |
| --- | --- |
| early (1 to 2) | edges, corners, lines, colours |
| middle (3 to 4) | shapes, textures, patterns |
| deep (5 and on) | object parts: wheels, faces, eyes, ears |

The receptive field is small in the early layers, larger in the middle ones, and a large region of the image in the deep ones.

The fully connected layers at the end see the whole image, through the flattened feature maps, and produce the class scores.

Small details need small receptive fields: an eyebrow, a nostril, the pupil of an eye in a face, the red patch on a cat's nose. A small filter is enough and costs fewer weights. A whole cat needs larger regions. Using the same filter size throughout is common and does not by itself make a network overfit.

## Pooling

**Pooling** replaces each small block of a feature map with one number. **Max pooling** takes the largest value in the block. **Average pooling** takes the mean. You have [seen one worked example before](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/).

The usual block is 2 by 2 at stride 2, so blocks do not overlap. When both sides are even, height and width are halved and a quarter of the numbers are kept. The next convolution then has about a quarter as many positions to compute, which means less work in every later layer.

Here is a worked example. Map A has four rows: 9 1 0 2, then 2 0 7 1, then 0 1 3 0, then 6 2 8 1. Map B is map A moved one column to the right, with zeros entering on the left and the last column gone. Its rows are: 0 9 1 0, then 0 2 0 7, then 0 0 1 3, then 0 6 2 8.

Split each into four 2 by 2 blocks. For map A the top-left block holds 9, 1, 2, 0, so its max is 9 and its mean is 3. The top-right block holds 0, 2, 7, 1: max 7, mean 2.5. The bottom-left block holds 0, 1, 6, 2: max 6, mean 2.25. The bottom-right block holds 3, 0, 8, 1: max 8, mean 3.

For map B the top-left block holds 0, 9, 0, 2: max 9, mean 2.75. Top-right: 1, 0, 0, 7, max 7, mean 2. Bottom-left: 0, 0, 0, 6, max 6, mean 1.5. Bottom-right: 1, 3, 2, 8, max 8, mean 3.5.

Max pooling gives 9, 7, 6, 8 for both maps, because every largest value stayed inside its block when the image shifted. Average pooling changed: 3 versus 2.75 in the top-left block, 2.5 versus 2, and so on.

```figure
pool
Max pooling on maps A and B. Both produce the same 2 by 2 result because each largest value stays in its block.
```

The tolerance is small. If a largest value is carried across a block's edge by the shift, the max-pooled result changes. One layer of pooling tolerates a shift of a pixel or so, and not every such shift. A stack of pooling layers tolerates more.

Pooling after convolution and ReLU, with numbers worked through one after the other, is in the [step-by-step post](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/). The error passing back through pooling during training is covered in [how a CNN learns its kernels](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/07-how-a-cnn-learns-its-kernels/).

Pooling has no weights, so it learns nothing. A maximum or a mean is computed by a fixed rule, and training cannot change it. How does pooling differ from convolution? That is the main difference.

| Convolution | Pooling |
| --- | --- |
| computes a weighted sum | computes a maximum or a mean |
| weights are learned | no weights |
| gives one map per filter | gives as many maps as its input has |

Convolution gives $n - k + 1$ per side at stride 1 with no padding. Pooling at 2 by 2 and stride 2 halves each side. Convolution finds a pattern; pooling shrinks the map, and max pooling keeps the strongest signals.

Three properties of images, and the part of the network that uses each:

| Image property | Used by |
| --- | --- |
| some patterns are much smaller than the image | small kernels |
| same pattern in different places | one kernel at every position |
| subsampling does not change the object | pooling |

**Subsampling** means keeping fewer pixels, such as every second one in each direction. A photo of a bird at half its width and height is still a bird, so a CNN can shrink its maps and keep what it needs. Shrink too far and the object is gone. **Scale invariance** is the name for this property: the same object at a smaller scale. It is a property of the images themselves; it does not mean a CNN recognises an object at every size by itself.

The first two properties are about a spatial relation, one that runs across the image. A temporal relation runs across time, and belongs to sequences such as sound or text.

## The whole pipeline

The stages of a CNN, in order: the input image, then a block of convolution, activation, and pooling repeated $N$ times, then a flatten step, then one or more fully connected layers, then the output.

```figure
pipeline
The stages of a CNN from input to output. The convolution, ReLU, and pooling block repeats N times. Beside the last stages, the flattened row feeds a small fully connected network. H x W x C stands for height, width and channels.
```

The activation, usually ReLU, comes after each convolution. A convolution computes a weighted sum (plus a bias). Two in a row with nothing nonlinear between them collapse into a single weighted sum: the stack becomes one linear step, the [same collapse that happens with fully connected layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/). Deeper note: max pooling is itself not linear, but average pooling is.

$N$, the number of times the block repeats, is a design choice:

- Each round shrinks the grid and usually loses some information. This is true of reducing dimensions in general: [PCA](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/) keeps fewer numbers and loses some detail.
- Too few rounds: a large grid remains, which makes the fully connected end large.
- Too many rounds: so much is lost that the object cannot be recognised.
- A simple image needs fewer rounds; more only throw information away.

**Flatten** unrolls the last stack of feature maps into one row, a vector, just as [an image was unrolled](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/) before a fully connected network. That row becomes the input features of the fully connected layers.

Suppose the last pooling step leaves two maps of 2 by 2. Map 1 has rows 0.5, 0.75 and 0.1, 0.9. Map 2 has rows 0.2, 0 and 0.6, 0.3. Flattening channel by channel, and row by row inside each channel, produces one row of 8 numbers: 0.5, 0.75, 0.1, 0.9, 0.2, 0, 0.6, 0.3.

```figure
flatten
Two feature maps of 2 by 2 unrolled into one row of 8 numbers. Map 1 and its four entries are highlighted.
```

Any fixed order works, but it must be the same for every image: each weight of the next layer belongs to one position of the row.

From here, the network is the fully connected network of earlier weeks. Hidden layers, as many as the designer chooses, then the output layer. The job of these layers is the decision: feature vector in, class scores out. For several classes, [softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) gives one probability per class. For two classes, a single [sigmoid](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) is enough.

The first fully connected layer has (length of the row) times (its number of neurons) weights. A small final grid means a short row and a small end of the network. That is one reason for all the shrinking.

This is easy to get wrong: a network that classifies images does not scale its result back up to the image's size. Its output is one score per class, a short list. Some networks do output a whole image, such as segmentation networks where every pixel is labelled with what it shows. Most of those add a second half, a **decoder**, which scales the small grid back up to the input's size. That is covered in the [segmentation post](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/).

## Shapes through a small CNN

Here is a small network with concrete numbers. All convolutions use 5 by 5 filters at stride 1 with no padding. All pooling is 2 by 2 max pooling at stride 2. Sizes follow the [$n - k + 1$ rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/).

```figure
shapes
Feature maps drawn to scale at each stage. The input is 32 by 32 by 3, and the maps shrink through two convolutions and two pooling steps to 5 by 5 by 16 before the fully connected layer.
```

| Stage | Shape |
| --- | --- |
| input (colour) | $32 \times 32 \times 3$ |
| conv 1, 6 filters | $28 \times 28 \times 6$ |
| pool 1 | $14 \times 14 \times 6$ |
| conv 2, 16 filters | $10 \times 10 \times 16$ |
| pool 2 | $5 \times 5 \times 16$ |
| flatten | 400 |
| fully connected | 120 |
| output | 10 scores |

Conv 1 gives $32 - 5 + 1 = 28$ per side, and pool 1 halves that to 14. Conv 2 gives $14 - 5 + 1 = 10$, and pool 2 halves that to 5. The flattened row is $5 \times 5 \times 16 = 400$ numbers. There are six maps after conv 1 because there are six filters. Each filter spans the three input channels: $5 \times 5 \times 3 = 75$ weights plus a bias, so 76 per filter. The total for conv 1:

$$
\begin{aligned}
&(5 \times 5 \times 3 + 1) \times 6 \\
&= 76 \times 6 \\
&= 456
\end{aligned}
$$

Compare that with one fully connected layer of 1,000 neurons on the same [32 by 32 by 3 image](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/): $3{,}072$ inputs, $3{,}072 \times 1{,}000$ weights and 1,000 biases, for 3,073,000 parameters.

In general, a convolution layer with bias has (filter height times filter width times input channels, plus 1) times the number of filters. The image size does not appear in this count.

Pooling has no parameters.

The first fully connected layer takes the 400-long flattened row and maps it to 120 neurons: $400 \times 120 + 120 = 48{,}120$ parameters, most of this network's 52,202. [Every layer counted](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/) is in a later post.

This is a network of LeNet's shape, not LeNet-5 itself. LeNet-5 reads 32 by 32 grayscale images and has a second fully connected layer of 84 before the 10 outputs. It is [traced to the end](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/) in a later post.

The calculator below starts from the settings above. You can change the input size and channels, each convolution's filter size, number of filters, and stride, and turn each pooling step on or off. Tap a box to change its setting. Each stage shows its output shape and its parameter count, weights and biases together, and the bottom lines give the length of the flattened row and the parameters of both convolutions. Try predicting these two before you tap: if you set conv 1's stride to 2, what changes? Then tap "start again" and set the input to 224 by 224: which numbers change and which stay the same?

```js canvas title="Shapes through a small CNN" size=340x600 hide-code
// Shapes through a small CNN. Tap a box to step its setting to the next
// value. Each stage shows the shape it gives out and how many parameters it
// learns (weights plus one bias per filter); pooling learns none.
var SIDES = [28, 32, 64, 224], CHANS = [1, 3];
var SIZES = [1, 3, 5, 7], COUNTS = [1, 3, 6, 8, 12, 16, 32, 64], STRIDES = [1, 2];

// The settings, as positions in the lists above.
var start = { side: 1, chan: 1, f1: 2, n1: 2, s1: 0, p1: 1, f2: 2, n2: 5, s2: 0, p2: 1 };
var set = {};
function reset() { for (var k in start) set[k] = start[k]; picked = null; }
var picked = null;
reset();

// Layout, in canvas units. Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', BLUE = '#7895d8', ORANGE = '#f2a65a', OFF = '#4a4e5c';
// Boxes are 62 units tall, so they stay over 44 px tall on a 320 px screen.
var ROW0 = 34, ROWH = 88, CH = 62, CX = [76, 164, 252], CW = 80;

// The boxes: which setting each one steps, and how it reads.
function boxes() {
  var b = [];
  function add(row, col, key, list, text) {
    b.push({ x: CX[col], y: ROW0 + row * ROWH, key: key, list: list, text: text });
  }
  add(0, 0, 'side', SIDES, function (v) { return v + ' x ' + v; });
  add(0, 1, 'chan', CHANS, function (v) { return v + (v === 1 ? ' channel' : ' channels'); });
  [1, 3].forEach(function (row, i) {
    var k = String(i + 1);
    add(row, 0, 'f' + k, SIZES, function (v) { return v + ' x ' + v; });
    add(row, 1, 'n' + k, COUNTS, function (v) { return v + (v === 1 ? ' filter' : ' filters'); });
    add(row, 2, 's' + k, STRIDES, function (v) { return 'stride ' + v; });
    add(row + 1, 0, 'p' + k, [0, 1], function (v) { return v ? '2 x 2 max' : 'off'; });
  });
  return b;
}

function fmt(n) { return n.toLocaleString('en-US'); }
function shape(s) { return s.side + ' x ' + s.side + ' x ' + s.c; }

// Work out every stage from the current settings.
function stages() {
  var s = { side: SIDES[set.side], c: CHANS[set.chan] };
  var rows = [{ text: shape(s) + ' = ' + fmt(s.side * s.side * s.c) + ' numbers' }];
  var total = 0, broken = false;
  for (var i = 1; i <= 2; i++) {
    var k = SIZES[set['f' + i]], n = COUNTS[set['n' + i]], st = STRIDES[set['s' + i]];
    if (broken) { rows.push({ text: '' }); } else if (k > s.side) {
      broken = true;
      rows.push({ text: 'the filter is larger than its input', bad: true });
    } else {
      var params = (k * k * s.c + 1) * n;      // each filter spans every channel, plus a bias
      total += params;
      s = { side: Math.floor((s.side - k) / st) + 1, c: n };
      rows.push({ text: 'gives ' + shape(s) + ', ' + fmt(params) + ' parameters' });
    }
    if (broken) { rows.push({ text: '' }); } else if (set['p' + i]) {
      if (s.side < 2) { broken = true; rows.push({ text: 'too small to pool', bad: true }); }
      else { s = { side: Math.floor(s.side / 2), c: s.c }; rows.push({ text: 'gives ' + shape(s) + ', no parameters' }); }
    } else rows.push({ text: 'no pooling here' });
  }
  return { rows: rows, last: broken ? null : s, total: total };
}

// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var p = e.touches ? e.touches[0] : e;
  return { x: (p.clientX - rect.left) * (w / rect.width), y: (p.clientY - rect.top) * (h / rect.height) };
}
var RESET = { x: 8, y: 528, w: 120, h: CH };
var lastTouch = 0;
function inside(p, b, bw, bh) { return p.x >= b.x && p.x <= b.x + bw && p.y >= b.y && p.y <= b.y + bh; }
function press(e) {
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var p = getPos(e);
  var hit = boxes().find(function (b) { return inside(p, b, CW, CH); });
  if (hit) {
    e.preventDefault();
    set[hit.key] = (set[hit.key] + 1) % hit.list.length;
    picked = hit.key;
  } else if (inside(p, RESET, RESET.w, RESET.h)) {
    e.preventDefault();
    reset();
  } else return; // a touch elsewhere still scrolls the page
  draw();
}
addListener(canvas, 'mousedown', press);
addListener(canvas, 'touchstart', press);

function draw() {
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'left';
  ctx.fillText('tap a box to change it', 8, 20);

  var names = ['input', 'conv 1', 'pool 1', 'conv 2', 'pool 2'];
  var st = stages();
  names.forEach(function (name, r) {
    var y = ROW0 + r * ROWH;
    ctx.font = '14px monospace';
    ctx.fillStyle = TEXT;
    ctx.textAlign = 'left';
    ctx.fillText(name, 8, y + 36);
    var row = st.rows[r];
    ctx.font = '13px monospace';
    ctx.fillStyle = row.bad ? '#ff4d6d' : ORANGE;
    ctx.fillText(row.text, 8, y + 80);
  });

  boxes().forEach(function (b) {
    var on = picked === b.key;
    ctx.strokeStyle = on ? BLUE : DIM;
    ctx.lineWidth = on ? 2 : 1;
    ctx.strokeRect(b.x + 0.5, b.y + 0.5, CW, CH);
    ctx.fillStyle = on ? BLUE : TEXT;
    ctx.font = '13px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(b.text(b.list[set[b.key]]), b.x + CW / 2, b.y + 36);
  });

  // The flattened length, and the parameters of both convolution layers.
  ctx.textAlign = 'left';
  ctx.font = '14px monospace';
  ctx.fillStyle = TEXT;
  if (st.last) {
    var s = st.last;
    ctx.fillText('flatten: ' + fmt(s.side * s.side * s.c) + ' numbers', 8, 494);
  } else {
    ctx.fillStyle = OFF;
    ctx.fillText('flatten: none', 8, 494);
  }
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText('parameters in conv 1 and 2: ' + fmt(st.total), 8, 514);

  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.strokeRect(RESET.x + 0.5, RESET.y + 0.5, RESET.w, RESET.h);
  ctx.fillStyle = TEXT;
  ctx.font = '14px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('start again', RESET.x + RESET.w / 2, RESET.y + 36);
}

draw();
```

With stride 2 on conv 1, the output side becomes $\lfloor 27/2 \rfloor + 1 = 14$, so the shape is $14 \times 14 \times 6$. Pool 1 gives 7. Conv 2 gives 3. Pool 2 rounds $1.5$ down to 1. The flattened row is just 16 numbers, down from 400. But the parameters of both convolutions are unchanged: 456 for conv 1 and 2,416 for conv 2. Stride changes a convolution's output size, not its number of weights.

With a 224 by 224 input, the sides become 220, 110, 106, 53. The flattened row is $53 \times 53 \times 16 = 44{,}944$. The convolution parameters are still 2,872 together, because they depend on filter size and channel count, not on the image size. Stride in full is covered in the [stride and padding post](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/), and whole networks are counted in the [counting parameters post](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/).

## Symbols

| Symbol | How to say it, and what it means |
| --- | --- |
| $I$ | "I": the image |
| $\pi$ | "pi": here a move of the image, not the number 3.14 |
| $\psi$ | "psi": the matching move of the feature map |
| $f$ | "f": the layer that turns an image into a feature map |
| $g$ | "g": the whole network, image to class |
| $n$ | "n": size of the input in pixels along one direction |
| $k$ | "k": size of the kernel along the same direction |
| $L$ | "L": number of convolution layers stacked so far |
| $N$ | "N": how many times the block convolution, activation, pooling is repeated |

## What to remember

- A CNN is a deep network for grid-like data. Early layers find edges and corners, later layers find parts and objects.
- One kernel at every position finds a pattern wherever it is: the feature map is equivariant, moving with the input. Pooling absorbs small shifts, training on objects in many places handles larger ones, and the final answer is then (nearly) invariant.
- Three principles: local connectivity (sparse interactions), parameter sharing, equivariant representations.
- Receptive field: the patch of the image a value depends on. $1 + L(k - 1)$ for filters $k$ wide at stride 1 with no pooling. It grows even when every filter is small.
- Pooling: largest (max) or mean (average) of each block. 2 by 2 at stride 2 halves each side. No weights. It relies on scale invariance: a subsampled object is still the same object.
- Pipeline: input, [convolution, activation, pooling] repeated $N$ times, flatten, fully connected layers, softmax or sigmoid. A classifier gives class scores; it does not scale back up.
- Conv layer parameters: (height times width times input channels, plus 1) times filters, whatever the image size.

## Test yourself

1. A 64 by 64 grayscale image goes through eight 3 by 3 filters at stride 1, no padding, then 2 by 2 max pooling at stride 2. What is the shape after each step, how many parameters does the convolution have, and how long is the flattened row?

2. Apply max pooling and average pooling in 2 by 2 blocks at stride 2 to this map. Rows: 4 0 1 5, then 0 2 3 0, then 7 1 0 0, then 2 2 6 1.

3. Three layers of 5 by 5 filters, all stride 1, no pooling. What is the receptive field of a value of the third layer? How many 3 by 3 layers give the same receptive field?

4. Which is true of convolution, pooling, or both? (a) Has weights that training changes. (b) Can make the grid smaller. (c) Can change the number of channels. (d) Can give the same output when the input moves by one pixel.

5. What is wrong with this statement? "A CNN shrinks the image to save weights, then scales it back up to the input's size before it gives the class."

6. Explain [translation invariance of softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) and translation invariance of a CNN, one sentence each.

7. Draw the pipeline from memory with $N = 2$. Mark the stages that have weights, and mark where the grid becomes one row.

8. A cat in a photo moves 3 pixels to the left. What happens to the feature maps of the first convolution (stride 1)? What happens to the class? Name each property.

> **Answers.**
> 1. After convolution: $64 - 3 + 1 = 62$, so $62 \times 62 \times 8$. After pooling: $31 \times 31 \times 8$. Parameters: $(3 \times 3 \times 1 + 1) \times 8 = 80$. Flattened row: $31 \times 31 \times 8 = 7{,}688$.
> 2. The four blocks hold: (4, 0, 0, 2), (1, 5, 3, 0), (7, 1, 2, 2), (0, 0, 6, 1). Max pooling rows: 4, 5 then 7, 6. Average pooling rows: 1.5, 2.25 then 3, 1.75.
> 3. Receptive field: $1 + 3 \times (5 - 1) = 13$, so 13 by 13. Each 3 by 3 layer adds 2, so six layers: $1 + 6 \times 2 = 13$.
> 4. (a) Convolution only. (b) Both: convolution to $n - k + 1$ without padding, pooling to half for 2 by 2 at stride 2. (c) Convolution only: one map per filter. Pooling keeps the number. (d) Max pooling, when each largest value stays inside its block and nothing larger comes in. A convolution's map moves with the input (equivariant), it does not stay the same.
> 5. A classifier never scales back up. Its fully connected end turns the flattened row into one score per class. Only networks whose output is itself an image, such as segmentation, scale back up, usually with a separate decoder half.
> 6. Softmax: the same number added to every logit leaves the probabilities unchanged. CNN: an object is recognised wherever it sits in the image.
> 7. Input, convolution, ReLU, pooling, convolution, ReLU, pooling, flatten, fully connected layers, output. Weights: the convolutions and the fully connected layers (the output layer included). None: ReLU, pooling, flatten. The grid becomes one row at the flatten step.
> 8. The feature maps move 3 pixels to the left too: equivariant. The class should stay "cat": invariant.

## Figures

```html figure=anywhere
<svg viewBox="0 0 300 138" role="img" aria-label="Two one-row images go through the same kernel 0, 1, -1. Image A is 10, 10, 10, 0, 0 and gives the feature map 0, 10, 0. Image B, whose edge sits one column further left, is 10, 10, 0, 0, 0 and gives 10, 0, 0. The 10 in the map moves one column left with the edge. The largest value of each map is 10.">
  <style>.anywhere-px { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .anywhere-lit { fill: var(--fg); fill-opacity: 0.12; stroke: var(--muted); stroke-width: 1; } .anywhere-hit { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="anywhere-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="209" y="22" text-anchor="middle">feature map</text>
  <text class="fig-text" x="8" y="22">image A</text>
  <rect class="anywhere-lit" x="8.5" y="30.5" width="22" height="22"/>
  <text class="fig-text" x="19" y="45" text-anchor="middle">10</text>
  <rect class="anywhere-lit" x="30.5" y="30.5" width="22" height="22"/>
  <text class="fig-text" x="41" y="45" text-anchor="middle">10</text>
  <rect class="anywhere-lit" x="52.5" y="30.5" width="22" height="22"/>
  <text class="fig-text" x="63" y="45" text-anchor="middle">10</text>
  <rect class="anywhere-px" x="74.5" y="30.5" width="22" height="22"/>
  <text class="fig-note" x="85" y="45" text-anchor="middle">0</text>
  <rect class="anywhere-px" x="96.5" y="30.5" width="22" height="22"/>
  <text class="fig-note" x="107" y="45" text-anchor="middle">0</text>
  <path class="fig-line" d="M124 41 L166 41" marker-end="url(#anywhere-arrow)"/>
  <rect class="anywhere-px" x="176.5" y="30.5" width="22" height="22"/>
  <text class="fig-note" x="187" y="45" text-anchor="middle">0</text>
  <rect class="anywhere-hit" x="198.5" y="30.5" width="22" height="22"/>
  <text class="fig-text" x="209" y="45" text-anchor="middle">10</text>
  <rect class="anywhere-px" x="220.5" y="30.5" width="22" height="22"/>
  <text class="fig-note" x="231" y="45" text-anchor="middle">0</text>
  <text class="fig-note" x="250" y="45">max 10</text>
  <text class="fig-text" x="8" y="92">image B</text>
  <rect class="anywhere-lit" x="8.5" y="100.5" width="22" height="22"/>
  <text class="fig-text" x="19" y="115" text-anchor="middle">10</text>
  <rect class="anywhere-lit" x="30.5" y="100.5" width="22" height="22"/>
  <text class="fig-text" x="41" y="115" text-anchor="middle">10</text>
  <rect class="anywhere-px" x="52.5" y="100.5" width="22" height="22"/>
  <text class="fig-note" x="63" y="115" text-anchor="middle">0</text>
  <rect class="anywhere-px" x="74.5" y="100.5" width="22" height="22"/>
  <text class="fig-note" x="85" y="115" text-anchor="middle">0</text>
  <rect class="anywhere-px" x="96.5" y="100.5" width="22" height="22"/>
  <text class="fig-note" x="107" y="115" text-anchor="middle">0</text>
  <path class="fig-line" d="M124 111 L166 111" marker-end="url(#anywhere-arrow)"/>
  <rect class="anywhere-hit" x="176.5" y="100.5" width="22" height="22"/>
  <text class="fig-text" x="187" y="115" text-anchor="middle">10</text>
  <rect class="anywhere-px" x="198.5" y="100.5" width="22" height="22"/>
  <text class="fig-note" x="209" y="115" text-anchor="middle">0</text>
  <rect class="anywhere-px" x="220.5" y="100.5" width="22" height="22"/>
  <text class="fig-note" x="231" y="115" text-anchor="middle">0</text>
  <text class="fig-note" x="250" y="115">max 10</text>
  <text class="fig-note" x="145" y="57" text-anchor="middle">0, 1, -1</text>
  <text class="fig-note" x="145" y="127" text-anchor="middle">0, 1, -1</text>
</svg>
```

```html figure=stack
<svg viewBox="0 0 300 160" role="img" aria-label="Two convolutions in a row. A 5 by 5 image whose rows are 10, 10, 10, 0, 0 goes through the 1 by 3 kernel 0, 1, -1 and gives map 1, 5 by 3, whose rows are 0, 10, 0. Map 1 goes through the 2 by 2 kernel 1, 0 over 0, 1 and gives map 2, 4 by 2, all 10s. The top left value of map 2 is highlighted, with the 2 by 2 window of map 1 it reads and the 2 by 4 patch of the image that window depends on.">
  <style>.stack-c { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .stack-f { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1; } .stack-me { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="stack-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="stack-f" x="8.5" y="28.5" width="20" height="20"/>
  <text class="fig-text" x="18" y="42" text-anchor="middle">10</text>
  <rect class="stack-f" x="28.5" y="28.5" width="20" height="20"/>
  <text class="fig-text" x="38" y="42" text-anchor="middle">10</text>
  <rect class="stack-f" x="48.5" y="28.5" width="20" height="20"/>
  <text class="fig-text" x="58" y="42" text-anchor="middle">10</text>
  <rect class="stack-f" x="68.5" y="28.5" width="20" height="20"/>
  <text class="fig-text" x="78" y="42" text-anchor="middle">0</text>
  <rect class="stack-c" x="88.5" y="28.5" width="20" height="20"/>
  <text class="fig-note" x="98" y="42" text-anchor="middle">0</text>
  <rect class="stack-f" x="8.5" y="48.5" width="20" height="20"/>
  <text class="fig-text" x="18" y="62" text-anchor="middle">10</text>
  <rect class="stack-f" x="28.5" y="48.5" width="20" height="20"/>
  <text class="fig-text" x="38" y="62" text-anchor="middle">10</text>
  <rect class="stack-f" x="48.5" y="48.5" width="20" height="20"/>
  <text class="fig-text" x="58" y="62" text-anchor="middle">10</text>
  <rect class="stack-f" x="68.5" y="48.5" width="20" height="20"/>
  <text class="fig-text" x="78" y="62" text-anchor="middle">0</text>
  <rect class="stack-c" x="88.5" y="48.5" width="20" height="20"/>
  <text class="fig-note" x="98" y="62" text-anchor="middle">0</text>
  <rect class="stack-c" x="8.5" y="68.5" width="20" height="20"/>
  <text class="fig-note" x="18" y="82" text-anchor="middle">10</text>
  <rect class="stack-c" x="28.5" y="68.5" width="20" height="20"/>
  <text class="fig-note" x="38" y="82" text-anchor="middle">10</text>
  <rect class="stack-c" x="48.5" y="68.5" width="20" height="20"/>
  <text class="fig-note" x="58" y="82" text-anchor="middle">10</text>
  <rect class="stack-c" x="68.5" y="68.5" width="20" height="20"/>
  <text class="fig-note" x="78" y="82" text-anchor="middle">0</text>
  <rect class="stack-c" x="88.5" y="68.5" width="20" height="20"/>
  <text class="fig-note" x="98" y="82" text-anchor="middle">0</text>
  <rect class="stack-c" x="8.5" y="88.5" width="20" height="20"/>
  <text class="fig-note" x="18" y="102" text-anchor="middle">10</text>
  <rect class="stack-c" x="28.5" y="88.5" width="20" height="20"/>
  <text class="fig-note" x="38" y="102" text-anchor="middle">10</text>
  <rect class="stack-c" x="48.5" y="88.5" width="20" height="20"/>
  <text class="fig-note" x="58" y="102" text-anchor="middle">10</text>
  <rect class="stack-c" x="68.5" y="88.5" width="20" height="20"/>
  <text class="fig-note" x="78" y="102" text-anchor="middle">0</text>
  <rect class="stack-c" x="88.5" y="88.5" width="20" height="20"/>
  <text class="fig-note" x="98" y="102" text-anchor="middle">0</text>
  <rect class="stack-c" x="8.5" y="108.5" width="20" height="20"/>
  <text class="fig-note" x="18" y="122" text-anchor="middle">10</text>
  <rect class="stack-c" x="28.5" y="108.5" width="20" height="20"/>
  <text class="fig-note" x="38" y="122" text-anchor="middle">10</text>
  <rect class="stack-c" x="48.5" y="108.5" width="20" height="20"/>
  <text class="fig-note" x="58" y="122" text-anchor="middle">10</text>
  <rect class="stack-c" x="68.5" y="108.5" width="20" height="20"/>
  <text class="fig-note" x="78" y="122" text-anchor="middle">0</text>
  <rect class="stack-c" x="88.5" y="108.5" width="20" height="20"/>
  <text class="fig-note" x="98" y="122" text-anchor="middle">0</text>
  <rect class="stack-f" x="148.5" y="28.5" width="20" height="20"/>
  <text class="fig-text" x="158" y="42" text-anchor="middle">0</text>
  <rect class="stack-f" x="168.5" y="28.5" width="20" height="20"/>
  <text class="fig-text" x="178" y="42" text-anchor="middle">10</text>
  <rect class="stack-c" x="188.5" y="28.5" width="20" height="20"/>
  <text class="fig-note" x="198" y="42" text-anchor="middle">0</text>
  <rect class="stack-f" x="148.5" y="48.5" width="20" height="20"/>
  <text class="fig-text" x="158" y="62" text-anchor="middle">0</text>
  <rect class="stack-f" x="168.5" y="48.5" width="20" height="20"/>
  <text class="fig-text" x="178" y="62" text-anchor="middle">10</text>
  <rect class="stack-c" x="188.5" y="48.5" width="20" height="20"/>
  <text class="fig-note" x="198" y="62" text-anchor="middle">0</text>
  <rect class="stack-c" x="148.5" y="68.5" width="20" height="20"/>
  <text class="fig-note" x="158" y="82" text-anchor="middle">0</text>
  <rect class="stack-c" x="168.5" y="68.5" width="20" height="20"/>
  <text class="fig-note" x="178" y="82" text-anchor="middle">10</text>
  <rect class="stack-c" x="188.5" y="68.5" width="20" height="20"/>
  <text class="fig-note" x="198" y="82" text-anchor="middle">0</text>
  <rect class="stack-c" x="148.5" y="88.5" width="20" height="20"/>
  <text class="fig-note" x="158" y="102" text-anchor="middle">0</text>
  <rect class="stack-c" x="168.5" y="88.5" width="20" height="20"/>
  <text class="fig-note" x="178" y="102" text-anchor="middle">10</text>
  <rect class="stack-c" x="188.5" y="88.5" width="20" height="20"/>
  <text class="fig-note" x="198" y="102" text-anchor="middle">0</text>
  <rect class="stack-c" x="148.5" y="108.5" width="20" height="20"/>
  <text class="fig-note" x="158" y="122" text-anchor="middle">0</text>
  <rect class="stack-c" x="168.5" y="108.5" width="20" height="20"/>
  <text class="fig-note" x="178" y="122" text-anchor="middle">10</text>
  <rect class="stack-c" x="188.5" y="108.5" width="20" height="20"/>
  <text class="fig-note" x="198" y="122" text-anchor="middle">0</text>
  <rect class="stack-me" x="250.5" y="28.5" width="20" height="20"/>
  <text class="fig-text" x="260" y="42" text-anchor="middle">10</text>
  <rect class="stack-c" x="270.5" y="28.5" width="20" height="20"/>
  <text class="fig-note" x="280" y="42" text-anchor="middle">10</text>
  <rect class="stack-c" x="250.5" y="48.5" width="20" height="20"/>
  <text class="fig-note" x="260" y="62" text-anchor="middle">10</text>
  <rect class="stack-c" x="270.5" y="48.5" width="20" height="20"/>
  <text class="fig-note" x="280" y="62" text-anchor="middle">10</text>
  <rect class="stack-c" x="250.5" y="68.5" width="20" height="20"/>
  <text class="fig-note" x="260" y="82" text-anchor="middle">10</text>
  <rect class="stack-c" x="270.5" y="68.5" width="20" height="20"/>
  <text class="fig-note" x="280" y="82" text-anchor="middle">10</text>
  <rect class="stack-c" x="250.5" y="88.5" width="20" height="20"/>
  <text class="fig-note" x="260" y="102" text-anchor="middle">10</text>
  <rect class="stack-c" x="270.5" y="88.5" width="20" height="20"/>
  <text class="fig-note" x="280" y="102" text-anchor="middle">10</text>
  <text class="fig-text" x="58" y="20" text-anchor="middle">image</text>
  <text class="fig-text" x="178" y="20" text-anchor="middle">map 1</text>
  <text class="fig-text" x="270" y="20" text-anchor="middle">map 2</text>
  <text class="fig-note" x="58" y="148" text-anchor="middle">5 x 5</text>
  <text class="fig-note" x="178" y="148" text-anchor="middle">5 x 3</text>
  <text class="fig-note" x="270" y="128" text-anchor="middle">4 x 2</text>
  <path class="fig-line" d="M112 78 L144 78" marker-end="url(#stack-arrow)"/>
  <path class="fig-line" d="M212 78 L246 78" marker-end="url(#stack-arrow)"/>
  <text class="fig-note" x="128" y="70" text-anchor="middle">1 x 3</text>
  <text class="fig-note" x="229" y="70" text-anchor="middle">2 x 2</text>
</svg>
```

```html figure=field
<svg viewBox="0 0 300 184" role="img" aria-label="Receptive fields in one dimension, with kernels 3 wide at stride 1. Four rows of cells: the input has 9, layer 1 has 7, layer 2 has 5, layer 3 has 3. The middle value of layer 3 is highlighted. It reads 3 values of layer 2, which read 5 values of layer 1, which read 7 inputs.">
  <style>.field-c { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .field-f { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1; } .field-me { fill: var(--accent); fill-opacity: 0.4; stroke: var(--accent); stroke-width: 1.5; } .field-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.8; }</style>
  <path class="field-wire" d="M87 30 L105 60 M105 30 L105 60 M123 30 L105 60 M105 30 L123 60 M123 30 L123 60 M141 30 L123 60 M123 30 L141 60 M141 30 L141 60 M159 30 L141 60 M141 30 L159 60 M159 30 L159 60 M177 30 L159 60 M159 30 L177 60 M177 30 L177 60 M195 30 L177 60 M105 78 L123 108 M123 78 L123 108 M141 78 L123 108 M123 78 L141 108 M141 78 L141 108 M159 78 L141 108 M141 78 L159 108 M159 78 L159 108 M177 78 L159 108 M123 126 L141 156 M141 126 L141 156 M159 126 L141 156"/>
  <rect class="field-c" x="60.5" y="12.5" width="18" height="18"/>
  <rect class="field-f" x="78.5" y="12.5" width="18" height="18"/>
  <rect class="field-f" x="96.5" y="12.5" width="18" height="18"/>
  <rect class="field-f" x="114.5" y="12.5" width="18" height="18"/>
  <rect class="field-f" x="132.5" y="12.5" width="18" height="18"/>
  <rect class="field-f" x="150.5" y="12.5" width="18" height="18"/>
  <rect class="field-f" x="168.5" y="12.5" width="18" height="18"/>
  <rect class="field-f" x="186.5" y="12.5" width="18" height="18"/>
  <rect class="field-c" x="204.5" y="12.5" width="18" height="18"/>
  <text class="fig-note" x="8" y="25">input</text>
  <text class="fig-text" x="230" y="25">7 inputs</text>
  <rect class="field-c" x="78.5" y="60.5" width="18" height="18"/>
  <rect class="field-f" x="96.5" y="60.5" width="18" height="18"/>
  <rect class="field-f" x="114.5" y="60.5" width="18" height="18"/>
  <rect class="field-f" x="132.5" y="60.5" width="18" height="18"/>
  <rect class="field-f" x="150.5" y="60.5" width="18" height="18"/>
  <rect class="field-f" x="168.5" y="60.5" width="18" height="18"/>
  <rect class="field-c" x="186.5" y="60.5" width="18" height="18"/>
  <text class="fig-note" x="8" y="73">layer 1</text>
  <text class="fig-note" x="230" y="73">5 values</text>
  <rect class="field-c" x="96.5" y="108.5" width="18" height="18"/>
  <rect class="field-f" x="114.5" y="108.5" width="18" height="18"/>
  <rect class="field-f" x="132.5" y="108.5" width="18" height="18"/>
  <rect class="field-f" x="150.5" y="108.5" width="18" height="18"/>
  <rect class="field-c" x="168.5" y="108.5" width="18" height="18"/>
  <text class="fig-note" x="8" y="121">layer 2</text>
  <text class="fig-note" x="230" y="121">3 values</text>
  <rect class="field-c" x="114.5" y="156.5" width="18" height="18"/>
  <rect class="field-me" x="132.5" y="156.5" width="18" height="18"/>
  <rect class="field-c" x="150.5" y="156.5" width="18" height="18"/>
  <text class="fig-text" x="8" y="169">layer 3</text>
  <text class="fig-note" x="230" y="169">1 value</text>
</svg>
```

```html figure=pool
<svg viewBox="0 0 300 248" role="img" aria-label="Max pooling in blocks of 2 by 2. Map A has rows 9 1 0 2, 2 0 7 1, 0 1 3 0, 6 2 8 1 and pools to 9 7 over 6 8. Map B is map A moved one column right, with rows 0 9 1 0, 0 2 0 7, 0 0 1 3, 0 6 2 8. It pools to the same 9 7 over 6 8. The largest value of each block is highlighted.">
  <style>.pool-c { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .pool-max { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1; } .pool-split { fill: none; stroke: var(--fg); stroke-width: 2; }</style>
  <defs><marker id="pool-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="16">map A</text>
  <rect class="pool-max" x="8.5" y="24.5" width="22" height="22"/>
  <text class="fig-text" x="19" y="39" text-anchor="middle">9</text>
  <rect class="pool-c" x="30.5" y="24.5" width="22" height="22"/>
  <text class="fig-note" x="41" y="39" text-anchor="middle">1</text>
  <rect class="pool-c" x="52.5" y="24.5" width="22" height="22"/>
  <text class="fig-note" x="63" y="39" text-anchor="middle">0</text>
  <rect class="pool-c" x="74.5" y="24.5" width="22" height="22"/>
  <text class="fig-note" x="85" y="39" text-anchor="middle">2</text>
  <rect class="pool-c" x="8.5" y="46.5" width="22" height="22"/>
  <text class="fig-note" x="19" y="61" text-anchor="middle">2</text>
  <rect class="pool-c" x="30.5" y="46.5" width="22" height="22"/>
  <text class="fig-note" x="41" y="61" text-anchor="middle">0</text>
  <rect class="pool-max" x="52.5" y="46.5" width="22" height="22"/>
  <text class="fig-text" x="63" y="61" text-anchor="middle">7</text>
  <rect class="pool-c" x="74.5" y="46.5" width="22" height="22"/>
  <text class="fig-note" x="85" y="61" text-anchor="middle">1</text>
  <rect class="pool-c" x="8.5" y="68.5" width="22" height="22"/>
  <text class="fig-note" x="19" y="83" text-anchor="middle">0</text>
  <rect class="pool-c" x="30.5" y="68.5" width="22" height="22"/>
  <text class="fig-note" x="41" y="83" text-anchor="middle">1</text>
  <rect class="pool-c" x="52.5" y="68.5" width="22" height="22"/>
  <text class="fig-note" x="63" y="83" text-anchor="middle">3</text>
  <rect class="pool-c" x="74.5" y="68.5" width="22" height="22"/>
  <text class="fig-note" x="85" y="83" text-anchor="middle">0</text>
  <rect class="pool-max" x="8.5" y="90.5" width="22" height="22"/>
  <text class="fig-text" x="19" y="105" text-anchor="middle">6</text>
  <rect class="pool-c" x="30.5" y="90.5" width="22" height="22"/>
  <text class="fig-note" x="41" y="105" text-anchor="middle">2</text>
  <rect class="pool-max" x="52.5" y="90.5" width="22" height="22"/>
  <text class="fig-text" x="63" y="105" text-anchor="middle">8</text>
  <rect class="pool-c" x="74.5" y="90.5" width="22" height="22"/>
  <text class="fig-note" x="85" y="105" text-anchor="middle">1</text>
  <path class="pool-split" d="M52.5 24 V113 M8 68.5 H97"/>
  <path class="fig-line" d="M108 68 L160 68" marker-end="url(#pool-arrow)"/>
  <text class="fig-note" x="134" y="60" text-anchor="middle">max</text>
  <rect class="pool-max" x="168.5" y="46.5" width="22" height="22"/>
  <text class="fig-text" x="179" y="61" text-anchor="middle">9</text>
  <rect class="pool-max" x="190.5" y="46.5" width="22" height="22"/>
  <text class="fig-text" x="201" y="61" text-anchor="middle">7</text>
  <rect class="pool-max" x="168.5" y="68.5" width="22" height="22"/>
  <text class="fig-text" x="179" y="83" text-anchor="middle">6</text>
  <rect class="pool-max" x="190.5" y="68.5" width="22" height="22"/>
  <text class="fig-text" x="201" y="83" text-anchor="middle">8</text>
  <text class="fig-text" x="8" y="142">map B</text>
  <rect class="pool-c" x="8.5" y="150.5" width="22" height="22"/>
  <text class="fig-note" x="19" y="165" text-anchor="middle">0</text>
  <rect class="pool-max" x="30.5" y="150.5" width="22" height="22"/>
  <text class="fig-text" x="41" y="165" text-anchor="middle">9</text>
  <rect class="pool-c" x="52.5" y="150.5" width="22" height="22"/>
  <text class="fig-note" x="63" y="165" text-anchor="middle">1</text>
  <rect class="pool-c" x="74.5" y="150.5" width="22" height="22"/>
  <text class="fig-note" x="85" y="165" text-anchor="middle">0</text>
  <rect class="pool-c" x="8.5" y="172.5" width="22" height="22"/>
  <text class="fig-note" x="19" y="187" text-anchor="middle">0</text>
  <rect class="pool-c" x="30.5" y="172.5" width="22" height="22"/>
  <text class="fig-note" x="41" y="187" text-anchor="middle">2</text>
  <rect class="pool-c" x="52.5" y="172.5" width="22" height="22"/>
  <text class="fig-note" x="63" y="187" text-anchor="middle">0</text>
  <rect class="pool-max" x="74.5" y="172.5" width="22" height="22"/>
  <text class="fig-text" x="85" y="187" text-anchor="middle">7</text>
  <rect class="pool-c" x="8.5" y="194.5" width="22" height="22"/>
  <text class="fig-note" x="19" y="209" text-anchor="middle">0</text>
  <rect class="pool-c" x="30.5" y="194.5" width="22" height="22"/>
  <text class="fig-note" x="41" y="209" text-anchor="middle">0</text>
  <rect class="pool-c" x="52.5" y="194.5" width="22" height="22"/>
  <text class="fig-note" x="63" y="209" text-anchor="middle">1</text>
  <rect class="pool-c" x="74.5" y="194.5" width="22" height="22"/>
  <text class="fig-note" x="85" y="209" text-anchor="middle">3</text>
  <rect class="pool-c" x="8.5" y="216.5" width="22" height="22"/>
  <text class="fig-note" x="19" y="231" text-anchor="middle">0</text>
  <rect class="pool-max" x="30.5" y="216.5" width="22" height="22"/>
  <text class="fig-text" x="41" y="231" text-anchor="middle">6</text>
  <rect class="pool-c" x="52.5" y="216.5" width="22" height="22"/>
  <text class="fig-note" x="63" y="231" text-anchor="middle">2</text>
  <rect class="pool-max" x="74.5" y="216.5" width="22" height="22"/>
  <text class="fig-text" x="85" y="231" text-anchor="middle">8</text>
  <path class="pool-split" d="M52.5 150 V239 M8 194.5 H97"/>
  <path class="fig-line" d="M108 194 L160 194" marker-end="url(#pool-arrow)"/>
  <text class="fig-note" x="134" y="186" text-anchor="middle">max</text>
  <rect class="pool-max" x="168.5" y="172.5" width="22" height="22"/>
  <text class="fig-text" x="179" y="187" text-anchor="middle">9</text>
  <rect class="pool-max" x="190.5" y="172.5" width="22" height="22"/>
  <text class="fig-text" x="201" y="187" text-anchor="middle">7</text>
  <rect class="pool-max" x="168.5" y="194.5" width="22" height="22"/>
  <text class="fig-text" x="179" y="209" text-anchor="middle">6</text>
  <rect class="pool-max" x="190.5" y="194.5" width="22" height="22"/>
  <text class="fig-text" x="201" y="209" text-anchor="middle">8</text>
  <text class="fig-note" x="190" y="124" text-anchor="middle">the same result</text>
</svg>
```

```html figure=pipeline
<svg viewBox="0 0 300 312" role="img" aria-label="The stages of a CNN from top to bottom, joined by arrows: input image; then convolution, ReLU and pooling inside a dashed box marked repeat N times; then flatten, fully connected layers and output. A note beside the input says height by width by channels. Beside the last three stages a small fully connected network is drawn left to right: a column of five cells, the flattened row, each joined to three hidden nodes, each joined to two output nodes.">
  <style>.pipeline-rep { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 5 3; } .pipeline-cell { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .pipeline-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .pipeline-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; stroke-width: 1; }</style>
  <defs><marker id="pipeline-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="fig-box" x="24.5" y="8.5" width="120" height="26" rx="4" id="pipeline-b0"/>
  <text class="fig-note" x="84" y="25" text-anchor="middle">input image</text>
  <text class="fig-note" x="160" y="25">H x W x C</text>
  <rect class="fig-box" x="24.5" y="56.5" width="120" height="26" rx="4" id="pipeline-b1"/>
  <text class="fig-text" x="84" y="73" text-anchor="middle">convolution</text>
  <rect class="fig-box" x="24.5" y="96.5" width="120" height="26" rx="4" id="pipeline-b2"/>
  <text class="fig-note" x="84" y="113" text-anchor="middle">ReLU</text>
  <rect class="fig-box" x="24.5" y="136.5" width="120" height="26" rx="4" id="pipeline-b3"/>
  <text class="fig-text" x="84" y="153" text-anchor="middle">pooling</text>
  <rect class="fig-box" x="24.5" y="188.5" width="120" height="26" rx="4" id="pipeline-b4"/>
  <text class="fig-note" x="84" y="205" text-anchor="middle">flatten</text>
  <rect class="fig-box" x="24.5" y="232.5" width="120" height="26" rx="4" id="pipeline-b5"/>
  <text class="fig-note" x="84" y="249" text-anchor="middle">fully connected</text>
  <rect class="fig-box" x="24.5" y="276.5" width="120" height="26" rx="4" id="pipeline-b6"/>
  <text class="fig-note" x="84" y="293" text-anchor="middle">output</text>
  <path class="fig-line" d="M84.5 34.5 L84.5 56.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-b1"/>
  <path class="fig-line" d="M84.5 82.5 L84.5 96.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-b2"/>
  <path class="fig-line" d="M84.5 122.5 L84.5 136.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-b3"/>
  <path class="fig-line" d="M84.5 162.5 L84.5 188.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-b4"/>
  <path class="fig-line" d="M84.5 214.5 L84.5 232.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-b5"/>
  <path class="fig-line" d="M84.5 258.5 L84.5 276.5" marker-end="url(#pipeline-arrow)" data-to="pipeline-b6"/>
  <rect class="pipeline-rep" x="12.5" y="48.5" width="144" height="122" rx="6"/>
  <text class="fig-text" x="166" y="108">repeat N times</text>
  <path class="pipeline-wire" d="M187 196 L228 205 M187 196 L228 232 M187 196 L228 259 M187 214 L228 205 M187 214 L228 232 M187 214 L228 259 M187 232 L228 205 M187 232 L228 232 M187 232 L228 259 M187 250 L228 205 M187 250 L228 232 M187 250 L228 259 M187 268 L228 205 M187 268 L228 232 M187 268 L228 259 M228 205 L276 218 M228 205 L276 246 M228 232 L276 218 M228 232 L276 246 M228 259 L276 218 M228 259 L276 246"/>
  <rect class="pipeline-cell" x="173.5" y="189.5" width="14" height="14"/>
  <rect class="pipeline-cell" x="173.5" y="207.5" width="14" height="14"/>
  <rect class="pipeline-cell" x="173.5" y="225.5" width="14" height="14"/>
  <rect class="pipeline-cell" x="173.5" y="243.5" width="14" height="14"/>
  <rect class="pipeline-cell" x="173.5" y="261.5" width="14" height="14"/>
  <circle class="pipeline-node" cx="228" cy="205" r="8"/>
  <circle class="pipeline-node" cx="228" cy="232" r="8"/>
  <circle class="pipeline-node" cx="228" cy="259" r="8"/>
  <circle class="pipeline-node" cx="276" cy="218" r="8"/>
  <circle class="pipeline-node" cx="276" cy="246" r="8"/>
  <text class="fig-note" x="180" y="294" text-anchor="middle">row</text>
  <text class="fig-note" x="228" y="294" text-anchor="middle">hidden</text>
  <text class="fig-note" x="276" y="294" text-anchor="middle">output</text>
</svg>
```

```html figure=flatten
<svg viewBox="0 0 300 168" role="img" aria-label="Two feature maps of 2 by 2, map 1 with rows 0.5 0.75 and 0.1 0.9, map 2 with rows 0.2 0 and 0.6 0.3, are unrolled into one row of 8 numbers: 0.5, 0.75, 0.1, 0.9, 0.2, 0, 0.6, 0.3. Map 1 and the first four numbers of the row are highlighted.">
  <style>.flatten-c { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .flatten-one { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1; }</style>
  <defs><marker id="flatten-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="94" y="18" text-anchor="middle">map 1</text>
  <rect class="flatten-one" x="58.5" y="26.5" width="36" height="30"/>
  <text class="fig-text" x="76" y="45" text-anchor="middle">0.5</text>
  <rect class="flatten-one" x="94.5" y="26.5" width="36" height="30"/>
  <text class="fig-text" x="112" y="45" text-anchor="middle">0.75</text>
  <rect class="flatten-one" x="58.5" y="56.5" width="36" height="30"/>
  <text class="fig-text" x="76" y="75" text-anchor="middle">0.1</text>
  <rect class="flatten-one" x="94.5" y="56.5" width="36" height="30"/>
  <text class="fig-text" x="112" y="75" text-anchor="middle">0.9</text>
  <text class="fig-text" x="206" y="18" text-anchor="middle">map 2</text>
  <rect class="flatten-c" x="170.5" y="26.5" width="36" height="30"/>
  <text class="fig-note" x="188" y="45" text-anchor="middle">0.2</text>
  <rect class="flatten-c" x="206.5" y="26.5" width="36" height="30"/>
  <text class="fig-note" x="224" y="45" text-anchor="middle">0</text>
  <rect class="flatten-c" x="170.5" y="56.5" width="36" height="30"/>
  <text class="fig-note" x="188" y="75" text-anchor="middle">0.6</text>
  <rect class="flatten-c" x="206.5" y="56.5" width="36" height="30"/>
  <text class="fig-note" x="224" y="75" text-anchor="middle">0.3</text>
  <path class="fig-line" d="M150.5 74 L150.5 104" marker-end="url(#flatten-arrow)"/>
  <rect class="flatten-one" x="14.5" y="110.5" width="34" height="28"/>
  <text class="fig-text" x="31" y="128" text-anchor="middle">0.5</text>
  <rect class="flatten-one" x="48.5" y="110.5" width="34" height="28"/>
  <text class="fig-text" x="65" y="128" text-anchor="middle">0.75</text>
  <rect class="flatten-one" x="82.5" y="110.5" width="34" height="28"/>
  <text class="fig-text" x="99" y="128" text-anchor="middle">0.1</text>
  <rect class="flatten-one" x="116.5" y="110.5" width="34" height="28"/>
  <text class="fig-text" x="133" y="128" text-anchor="middle">0.9</text>
  <rect class="flatten-c" x="150.5" y="110.5" width="34" height="28"/>
  <text class="fig-note" x="167" y="128" text-anchor="middle">0.2</text>
  <rect class="flatten-c" x="184.5" y="110.5" width="34" height="28"/>
  <text class="fig-note" x="201" y="128" text-anchor="middle">0</text>
  <rect class="flatten-c" x="218.5" y="110.5" width="34" height="28"/>
  <text class="fig-note" x="235" y="128" text-anchor="middle">0.6</text>
  <rect class="flatten-c" x="252.5" y="110.5" width="34" height="28"/>
  <text class="fig-note" x="269" y="128" text-anchor="middle">0.3</text>
  <text class="fig-note" x="150" y="156" text-anchor="middle">one row of 8 numbers</text>
</svg>
```

```html figure=shapes
<svg viewBox="0 0 300 250" role="img" aria-label="A small CNN, its feature maps drawn as blocks to scale. Top row: the input, 32 by 32 by 3, a stack of three squares; convolution 1 with six 5 by 5 filters gives 28 by 28 by 6, a slightly smaller stack of six; max pooling of 2 by 2 gives 14 by 14 by 6, half as wide and half as tall. Bottom row: convolution 2 gives 10 by 10 by 16, a stack of sixteen small squares; pooling 2 gives 5 by 5 by 16; then a fully connected layer of 120 values, drawn as a tall bar, and an output of 10, a short bar.">
  <style>.shapes-sq { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .shapes-fill { stroke: none; } .shapes-edge { fill: none; }</style>
  <defs><marker id="shapes-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="shapes-sq" x="14.5" y="14.5" width="64" height="64"/>
  <rect class="shapes-sq" x="11.5" y="17.5" width="64" height="64"/>
  <rect class="shapes-sq" x="8.5" y="20.5" width="64" height="64"/>
  <text class="fig-note" x="43" y="104" text-anchor="middle">32 x 32 x 3</text>
  <text class="fig-text" x="43" y="120" text-anchor="middle">input</text>
  <rect class="shapes-sq" x="127.5" y="13.5" width="56" height="56"/>
  <rect class="shapes-sq" x="124.5" y="16.5" width="56" height="56"/>
  <rect class="shapes-sq" x="121.5" y="19.5" width="56" height="56"/>
  <rect class="shapes-sq" x="118.5" y="22.5" width="56" height="56"/>
  <rect class="shapes-sq" x="115.5" y="25.5" width="56" height="56"/>
  <rect class="shapes-sq" x="112.5" y="28.5" width="56" height="56"/>
  <text class="fig-note" x="147.5" y="104" text-anchor="middle">28 x 28 x 6</text>
  <text class="fig-text" x="147.5" y="120" text-anchor="middle">conv 1</text>
  <rect class="shapes-sq" x="232.5" y="41.5" width="28" height="28"/>
  <rect class="shapes-sq" x="229.5" y="44.5" width="28" height="28"/>
  <rect class="shapes-sq" x="226.5" y="47.5" width="28" height="28"/>
  <rect class="shapes-sq" x="223.5" y="50.5" width="28" height="28"/>
  <rect class="shapes-sq" x="220.5" y="53.5" width="28" height="28"/>
  <rect class="shapes-sq" x="217.5" y="56.5" width="28" height="28"/>
  <text class="fig-note" x="238.5" y="104" text-anchor="middle">14 x 14 x 6</text>
  <text class="fig-text" x="238.5" y="120" text-anchor="middle">pool</text>
  <path class="fig-line" d="M83 64 L107 64" marker-end="url(#shapes-arrow)"/>
  <path class="fig-line" d="M188 64 L212 64" marker-end="url(#shapes-arrow)"/>
  <rect class="shapes-sq" x="53.5" y="150.5" width="20" height="20"/>
  <rect class="shapes-sq" x="51.5" y="152.5" width="20" height="20"/>
  <rect class="shapes-sq" x="49.5" y="154.5" width="20" height="20"/>
  <rect class="shapes-sq" x="47.5" y="156.5" width="20" height="20"/>
  <rect class="shapes-sq" x="45.5" y="158.5" width="20" height="20"/>
  <rect class="shapes-sq" x="43.5" y="160.5" width="20" height="20"/>
  <rect class="shapes-sq" x="41.5" y="162.5" width="20" height="20"/>
  <rect class="shapes-sq" x="39.5" y="164.5" width="20" height="20"/>
  <rect class="shapes-sq" x="37.5" y="166.5" width="20" height="20"/>
  <rect class="shapes-sq" x="35.5" y="168.5" width="20" height="20"/>
  <rect class="shapes-sq" x="33.5" y="170.5" width="20" height="20"/>
  <rect class="shapes-sq" x="31.5" y="172.5" width="20" height="20"/>
  <rect class="shapes-sq" x="29.5" y="174.5" width="20" height="20"/>
  <rect class="shapes-sq" x="27.5" y="176.5" width="20" height="20"/>
  <rect class="shapes-sq" x="25.5" y="178.5" width="20" height="20"/>
  <rect class="shapes-sq" x="23.5" y="180.5" width="20" height="20"/>
  <text class="fig-note" x="48.5" y="224" text-anchor="middle">10 x 10 x 16</text>
  <text class="fig-text" x="48.5" y="240" text-anchor="middle">conv 2</text>
  <path class="fig-line" d="M80 198 L112 198" marker-end="url(#shapes-arrow)"/>
  <rect class="shapes-sq" x="150.5" y="160.5" width="10" height="10"/>
  <rect class="shapes-sq" x="148.5" y="162.5" width="10" height="10"/>
  <rect class="shapes-sq" x="146.5" y="164.5" width="10" height="10"/>
  <rect class="shapes-sq" x="144.5" y="166.5" width="10" height="10"/>
  <rect class="shapes-sq" x="142.5" y="168.5" width="10" height="10"/>
  <rect class="shapes-sq" x="140.5" y="170.5" width="10" height="10"/>
  <rect class="shapes-sq" x="138.5" y="172.5" width="10" height="10"/>
  <rect class="shapes-sq" x="136.5" y="174.5" width="10" height="10"/>
  <rect class="shapes-sq" x="134.5" y="176.5" width="10" height="10"/>
  <rect class="shapes-sq" x="132.5" y="178.5" width="10" height="10"/>
  <rect class="shapes-sq" x="130.5" y="180.5" width="10" height="10"/>
  <rect class="shapes-sq" x="128.5" y="182.5" width="10" height="10"/>
  <rect class="shapes-sq" x="126.5" y="184.5" width="10" height="10"/>
  <rect class="shapes-sq" x="124.5" y="186.5" width="10" height="10"/>
  <rect class="shapes-sq" x="122.5" y="188.5" width="10" height="10"/>
  <rect class="shapes-sq" x="120.5" y="190.5" width="10" height="10"/>
  <text class="fig-note" x="140.5" y="224" text-anchor="middle">5 x 5 x 16</text>
  <text class="fig-text" x="140.5" y="240" text-anchor="middle">pool 2</text>
  <path class="fig-line" d="M166 198 L204 198" marker-end="url(#shapes-arrow)"/>
  <rect class="shapes-sq shapes-fill" x="210.5" y="140.5" width="8" height="60" data-value="120" data-dim="h"/><rect class="shapes-sq shapes-edge" x="210.5" y="140.5" width="8" height="60"/>
  <text class="fig-note" x="214.5" y="224" text-anchor="middle">120</text>
  <text class="fig-text" x="214.5" y="240" text-anchor="middle">fc</text>
  <path class="fig-line" d="M224 198 L260 198" marker-end="url(#shapes-arrow)"/>
  <rect class="shapes-sq shapes-fill" x="266.5" y="195.5" width="8" height="5" data-value="10" data-dim="h"/><rect class="shapes-sq shapes-edge" x="266.5" y="195.5" width="8" height="5"/>
  <text class="fig-note" x="270.5" y="224" text-anchor="middle">10</text>
  <text class="fig-text" x="270.5" y="240" text-anchor="middle">output</text>
</svg>
```
