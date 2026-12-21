---
title: "[Draft] How a CNN is built: layers of features, pooling, and the fully connected end"
date: 2026-12-13
description: "A CNN finds small patterns with convolution, shrinks the grid with pooling, and repeats the two so that later layers see larger parts of the image. What is left is unrolled into one row for a fully connected network, which gives the class scores."
---

A fully connected network fails on images for two reasons: it needs far too many weights, and it ignores which pixels are next to each other ([Images as numbers, and why a fully connected network fails on them](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/)). A kernel fixes both. It is a small grid of weights slid over the image, and the grid of results it gives is a feature map ([Convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/)). One convolution finds one kind of small pattern. A whole network for images stacks convolutions, shrinks the grid between them, and ends with the fully connected layers of earlier weeks, which make the decision.

## What a CNN is

A convolutional neural network (CNN), named in [Images as numbers, and why a fully connected network fails on them](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/), is a deep neural network built for data laid out on a grid, such as an image, where the position of each value relative to its neighbours carries meaning. Its early layers find simple patterns such as edges and corners, and its later layers combine them into whole objects such as faces and cars. The design was loosely inspired by the visual cortex, the part of the brain that handles sight, where cells near the start of the path respond to small edges and cells further on to larger shapes.

Three properties make a CNN suit images:

- **Translation invariance:** an object is recognised wherever it sits in the image. Translation here means moving the whole object along, without turning or resizing it.
- **Local patterns:** each value is computed from a small patch, so small details such as an edge are found on their own.
- **Hierarchical features:** simple features are found first and combined into more complex ones, layer by layer, the hierarchical representation of [Depth, width and designing a network that trains well](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/#what-depth-buys-features-built-on-features).

A CNN is also efficient: it has far fewer parameters than a fully connected network on the same image, and the convolutions at different positions can be computed in parallel.

The first property starts from using one kernel at every position, as the figure shows.

```figure
anywhere
The same kernel on two images whose edge sits one column apart. The 10 in the feature map moves one column with the edge, and the largest value is 10 in both.
```

The kernel $[0, 1, -1]$ gives 10 where bright meets dark ([Convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/) works it). It has the same three weights everywhere, so it finds the edge wherever the edge is, and the 10 in its map moves along with the edge. The figure shows two different properties, and they have two names:

- **Equivariance:** when the input moves, the output moves the same way. The feature map is equivariant: the 10 shifts one column with the edge.
- **Invariance:** when the input moves, the output stays the same. The final answer should be invariant: a cat is "cat" wherever it sits, and here the largest value is 10 in both maps.

In symbols, equivariance is

$$
f(\pi[I]) = \psi[f(I)]
$$

where $I$ is the image, $\pi$ moves the image, $f$ is the layer that turns an image into a feature map, and $\psi$ is the matching move of the feature map. Moving the image and then computing the map gives the same result as computing the map and then moving it. Invariance is $g(\pi[I]) = g(I)$, where $g$ gives the class: the move makes no difference at all.

Convolution alone gives equivariance. Pooling, met below, takes small shifts out of the answer: it gives the same result when the object moves a pixel or so. For larger moves the network learns to recognise the object in many places, from training images where it sits in many places. Together these give translation invariance.

Softmax has a property with the same name ([Softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/)): adding one number to every logit leaves the probabilities unchanged. That is a different idea. In a CNN the thing that moves is the object in the image.

Three principles sum up how a convolution layer works:

1. **Local connectivity**, also called sparse interactions: each output is joined only to a small patch of the input ([Convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/#where-the-saving-in-weights-comes-from)).
2. **Parameter sharing**: the same kernel is used at every position ([Convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/#where-the-saving-in-weights-comes-from)).
3. **Equivariant representations**: when the input shifts, the feature map shifts with it, as above.

## Features built in layers

A CNN learns its features in the three levels of [Depth, width and designing a network that trains well](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/#what-depth-buys-features-built-on-features): edges at the low level, textures and patterns built from edges at the mid level, and objects or large parts of them at the high level. In a network trained on photos of birds, early layers find short edges, a later layer finds a beak in one place and a tail in another, and the last layers join these into "bird". The figure of edges, parts and faces in [What deep learning is](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/#fig-features) shows the same idea for faces.

The first convolution can only find low-level features, because each of its values sees a few pixels. A second convolution, run on the first one's feature map, combines several of those values, so each of its values depends on a larger part of the image. The figure shows two convolutions in a row on the 5 by 5 image of [Convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/).

```figure
stack
The image goes through the kernel 0, 1, -1 and gives map 1, which goes through a 2 by 2 kernel and gives map 2. The highlighted value of map 2 reads a 2 by 2 window of map 1, which depends on a 2 by 4 patch of the image.
```

The first kernel $[0, 1, -1]$ turns the 5 by 5 image into map 1, 5 by 3, with rows $0, 10, 0$. The second kernel is 2 by 2, with rows $1, 0$ and $0, 1$. At stride 1 it fits in 4 positions down and 2 across, so map 2 is 4 by 2. Each position multiplies four values of map 1 by the four kernel weights and adds them. The top left position reads the window with rows $0, 10$ and $0, 10$:

$$
0 \times 1 + 10 \times 0 + 0 \times 0 + 10 \times 1 = 10
$$

Every window holds one column of 10s and one of 0s, so every value of map 2 is 10. These two kernels were picked by hand to show the steps; in a trained network the values of both are learned.

The **receptive field** of a value is the patch of the original image that it depends on. A value of map 1 depends on 1 by 3 pixels, one row and three columns. A value of map 2 reads 2 rows and 2 columns of map 1, and those two columns of map 1 cover columns 1 to 4 of the image, so its receptive field is a 2 by 4 patch. Each layer adds to the receptive field, and that is how later layers come to see larger parts: no single kernel ever looks at the whole image.

So a CNN breaks the image into small pieces of work. Each value of the first layer handles a small patch, and each later layer joins the results of the layer before into answers about larger regions.

In a real CNN the first layer gives many feature maps, one per filter, and a filter of the second layer spans all of them ([Convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/) counts them). That is how it combines different features: a filter that reads a map of vertical edges and a map of horizontal edges can respond where the two meet, at a corner.

## Filter sizes and receptive fields

A first question about such a stack is whether every convolution must use the same filter size. It need not: the size of each layer's filter is a choice the designer makes. Small filters, such as 3 by 3 or 5 by 5, suit the early layers, because the features there, edges, corners and short lines, are small and must be found precisely. Deeper layers need larger receptive fields, to see whole parts of objects, and they get them by stacking, even when every filter is small.

```figure
field
Kernels 3 wide at stride 1, drawn in one dimension. The highlighted value of layer 3 reads 3 values of layer 2, which read 5 of layer 1, which read 7 inputs.
```

With filters $k$ wide at stride 1, a value of layer $L$ depends on

$$
1 + L\,(k - 1)
$$

inputs in each direction. For 3 by 3 filters that is 3 by 3 after one layer, 5 by 5 after two and 7 by 7 after three. Two 3 by 3 layers in a row see the same 5 by 5 patch as one 5 by 5 layer, with $2 \times 9 = 18$ weights per channel in place of 25, and with an activation between them that the single layer lacks. For these reasons many modern networks use 3 by 3 filters throughout; VGG is one ([Residual connections, and the CNNs everyone builds on](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/)). The receptive field of layers with different kernels and strides is worked out in [The receptive field: how much of the image one value sees](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/). A pooling layer between convolutions halves the grid, so after it each step of a filter covers twice as much of the image, and the receptive field grows faster.

In a network of five or more convolution layers, a rough guide to what each part finds is:

| Layers | Receptive field | What they find |
| --- | --- | --- |
| early (1 to 2) | small | edges, corners, lines, colours |
| middle (3 to 4) | larger | shapes, textures, patterns |
| deep (5 and on) | a large region of the image | object parts: wheels, faces, eyes, ears |
| fully connected | the whole image | the decision: the feature vector goes in, class scores come out |

Small details need small receptive fields. An eyebrow, a nostril or the pupil of an eye is a small part of a face, and the red patch on a cat's nose is a small part of the cat. A small filter is enough for a small detail, and costs fewer weights. A whole cat can be found from larger regions. Keeping one filter size throughout is common, and it does not by itself make a network overfit.

## Pooling

Pooling shrinks a feature map by replacing each small block with one number: the largest (max pooling) or the mean (average pooling). [A tour of the networks this course covers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/#fig-pool) works one example. The usual block is 2 by 2, moved with a stride of 2 so the blocks do not overlap. That halves the height and the width, and keeps a quarter of the numbers.

```figure
pool
Max pooling of map A and of map B, which is map A moved one column right. Each largest value stays inside its block, so both give the same 9, 7, 6, 8.
```

In map A the four blocks hold 9, 1, 2, 0; then 0, 2, 7, 1; then 0, 1, 6, 2; then 3, 0, 8, 1. Their largest values are 9, 7, 6 and 8. Moving everything one column right gives map B, and each largest value is still in the same block, so max pooling gives the same result. Average pooling does change here: map A gives 3, 2.5, 2.25 and 3, and map B gives 2.75, 2, 1.5 and 3.5. The tolerance is small. A shift that carries a largest value across a block's edge changes the result, so one pooling layer tolerates a shift of a pixel or so, and a stack of them tolerates more. Pooling after a convolution and a ReLU is worked with numbers in [Convolution, ReLU and pooling, one step at a time](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/), and how the error passes back through it in [How a CNN learns its kernels: backpropagation through convolution and pooling](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/07-how-a-cnn-learns-its-kernels/#back-through-pooling).

Pooling has no weights, so it learns nothing. It computes a maximum or a mean by a fixed rule, and training cannot change that rule. That is the main difference from convolution, whose weights are learned. The table sets the two side by side:

| | Convolution | Pooling |
| --- | --- | --- |
| What it computes | a weighted sum of each patch | the largest value or the mean of each block |
| Weights | learned in training | none |
| Channels | one output map per filter | the same number as its input |
| Size | a little smaller, $n - k + 1$ at stride 1 | half each side, for 2 by 2 at stride 2 |
| Its job | find a pattern | shrink the map, keeping the strongest signals |

Three properties of images make the parts of a CNN work. Each part relies on one of them:

| Property of images | The part that uses it |
| --- | --- |
| Some patterns are much smaller than the whole image | small kernels |
| The same pattern appears in different places | one kernel used at every position |
| Subsampling the pixels does not change the object | pooling |

**Subsampling** means keeping fewer pixels, such as every second pixel in each direction. A photo of a bird shrunk to half its width and height is still a bird, so a CNN can shrink its maps and keep what it needs. This third property is called **scale invariance**: the object stays the same object at a smaller scale. The relation between neighbouring pixels used by the first two properties is a spatial one, across the image. A temporal relation, one across time, belongs to sequences such as sound or text.

## The whole pipeline

```figure
pipeline
A CNN from input to output. Convolution, ReLU and pooling are repeated N times, then the grid is flattened into one row. On the right, that row feeds a small fully connected network, whose output is a softmax or a sigmoid.
```

A CNN repeats one block, convolution then activation then pooling, $N$ times, and then hands over to a fully connected network.

The activation, usually ReLU, goes after each convolution. A convolution is a weighted sum, so two of them in a row with nothing between would be one weighted sum, and the whole stack would collapse into one linear step ([XOR, the limit of one line, and the activation function](/library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/) shows the same collapse for fully connected layers).

Each round shrinks the grid, and with it some information is lost. Any reduction of dimensions does this; principal component analysis (PCA) in the Machine Learning subject also keeps fewer numbers and loses some detail ([Feature engineering: binning and encoding](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/)). Too few rounds leave a large grid and a large fully connected end; too many lose so much that the object can no longer be recognised. A simple image needs fewer rounds, and more only throw information away. So $N$ is a design choice, made per problem.

When the rounds are done, the last stack of feature maps is flattened: its numbers are unrolled into one row, a vector, as in [Images as numbers, and why a fully connected network fails on them](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/). That row becomes the input features of the fully connected layers.

```figure
flatten
Two 2 by 2 maps become one row of 8 numbers: map 1 row by row, then map 2.
```

With several channels, flattening copies the stack element by element, for example channel by channel and within each channel row by row. Any fixed order works, but it must be the same for every image, because each weight of the next layer belongs to one position of the row.

From here the network is the fully connected network of earlier weeks: hidden layers, as many as the designer chooses, then the output layer. Its job is the final decision: the feature vector goes in, and class scores come out. For several classes the output is a softmax, one probability per class; for two classes it is a single sigmoid ([Softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/), [The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/)). The weights of the first fully connected layer number the length of the row times its neurons, so a small final grid keeps the end of the network small. That is one reason for all the shrinking.

A network that classifies images does not scale its result back up to the size of the input. Its output is one score per class, a short list of numbers. Some networks do give a whole image as output, such as segmentation networks, which label every pixel with what it shows. They add a second half, a decoder, which scales the small grid back up to the input's size ([Transfer learning, and what CNNs are used for](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/)).

## Shapes through a small CNN

```figure
shapes
A small CNN, its feature maps drawn to scale: a 32 by 32 colour image, six maps of 28 by 28 after the first convolution and 14 by 14 after pooling; then sixteen maps of 10 by 10, pooled to 5 by 5, a fully connected layer of 120 and an output of 10. LeNet-5 itself has a second fully connected layer, of 84, before the output.
```

The input is a colour image of 32 by 32 pixels, $32 \times 32 \times 3$. The first convolution gives $28 \times 28 \times 6$. Six maps mean six filters. The size 28 comes from 5 by 5 filters at stride 1 with no padding: a filter 5 wide fits in $32 - 5 + 1 = 28$ positions across and the same down ([Convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/) has the rule). Each filter spans the three channels, so it has $5 \times 5 \times 3 = 75$ weights and a bias, and the layer has this many parameters:

$$
(5 \times 5 \times 3 + 1) \times 6 = 76 \times 6 = 456
$$

That is the whole first layer: 456 parameters, against 3,073,000 for one fully connected layer of 1,000 neurons on the same 32 by 32 colour image: $3{,}072 \times 1{,}000$ weights, one for each of the $32 \times 32 \times 3 = 3{,}072$ input values per neuron, and 1,000 biases. Max pooling in 2 by 2 blocks then halves each side, to $14 \times 14 \times 6$, with no weights. A second convolution of sixteen 5 by 5 filters gives $10 \times 10 \times 16$, and a second pooling $5 \times 5 \times 16$. A fully connected layer of 120 neurons and an output of 10 scores, one per class, end the network. This is a network of LeNet's shape (LeNet-5 itself reads 32 by 32 grayscale images and has a second fully connected layer, of 84 neurons, before the 10 outputs), traced to the end in [Residual connections, and the CNNs everyone builds on](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/#lenet-5-traced-layer-by-layer); the parameters of every layer are counted in [Counting the parameters of a CNN, layer by layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/).

The demo works out these shapes for any settings. Each stage shows the shape it gives and the parameters it learns, weights and biases together. Before tapping, work out what changes if conv 1 uses stride 2, then tap its stride box and check. Then change the input to 224 by 224 and watch the conv parameters stay the same while the flattened length grows. Stride is taught in full in [Stride, padding and the output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/), and whole networks are counted layer by layer in [Counting the parameters of a CNN, layer by layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/).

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

## What to remember

- A CNN is a deep network for grid-like data. Its early layers find edges and corners, and later layers combine them into parts and objects.
- One kernel used at every position finds a pattern wherever it is. Pooling makes the answer the same for small shifts, and training on images with the object in many places handles larger ones. Together they give translation invariance. The feature map is equivariant (it moves with the input); the answer is invariant (it stays the same).
- The three principles of a convolution layer are local connectivity (sparse interactions), parameter sharing and equivariant representations.
- The receptive field of a value is the patch of the image it depends on. It grows with each layer, $1 + L(k - 1)$ for filters $k$ wide at stride 1, even when every filter is small.
- Pooling keeps the largest value (max) or the mean (average) of each block. A 2 by 2 block at stride 2 halves each side. Pooling has no weights. It relies on scale invariance: a subsampled object is still the same object.
- The pipeline is input, then [convolution, activation, pooling] $\times N$, then flatten, then fully connected layers, then a softmax or sigmoid output. A classifier gives class scores; it does not scale back up to the image size.
- A convolution layer learns (filter height times width times input channels, plus 1) times the number of filters, whatever the size of the image.

## Test yourself

1. A grayscale image of 64 by 64 goes through a convolution of eight 3 by 3 filters at stride 1 with no padding, then 2 by 2 max pooling. Give the shape after each stage, the number of parameters of the convolution, and the length of the flattened row.
2. Max pool and average pool this 4 by 4 map in 2 by 2 blocks. Its rows are 4 0 1 5, 0 2 3 0, 7 1 0 0, 2 2 6 1.
3. A network has three convolution layers of 5 by 5 filters at stride 1 and no pooling. How large is the receptive field of one value of the third layer? How many 3 by 3 layers would give the same size?
4. For each statement, say whether it is true of convolution, of pooling, or of both: (a) it has weights that training changes; (b) it makes the grid smaller; (c) it can change the number of channels; (d) it gives the same output when the input moves by one pixel inside a block.
5. "A CNN shrinks the image to save weights, then scales it back up to the input's size before it gives the class." Say what is wrong with this sentence.
6. In [Softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/), translation invariance means one thing; in a CNN it means another. State both in a sentence each.
7. Draw the pipeline of a CNN from memory, with N = 2. Mark the stages that have weights, and the point where the grid becomes one row.
8. A photo of a cat moves 3 pixels to the left. What happens to the feature maps of the first convolution, and to the class the network gives? Name the property each one shows.

> **Answers.**
>
> 1. The convolution gives $62 \times 62 \times 8$, since $64 - 3 + 1 = 62$. Its parameters are $(3 \times 3 \times 1 + 1) \times 8 = 80$. Pooling gives $31 \times 31 \times 8$. Flattened, that is $31 \times 31 \times 8 = 7{,}688$ numbers.
> 2. The blocks are 4 0 0 2; 1 5 3 0; 7 1 2 2; 0 0 6 1. Max pooling gives the rows 4 5 and 7 6. Average pooling gives the rows 1.5 2.25 and 3 1.75.
> 3. $1 + 3 \times (5 - 1) = 13$, so 13 by 13. Each 3 by 3 layer adds 2, so six layers give $1 + 6 \times 2 = 13$, the same size.
> 4. (a) Convolution only. (b) Both: convolution a little ($n - k + 1$ without padding), pooling by half for 2 by 2 blocks at stride 2. (c) Convolution only: it gives one map per filter, while pooling keeps the number of channels. (d) Max pooling, when each largest value stays inside its block; a convolution's map moves with the input.
> 5. A classifier never scales back up. Its fully connected end turns the flattened row into one score per class, a short list of numbers. Only networks whose output is itself an image, such as segmentation networks, scale back up, and they need a separate decoder half for it.
> 6. For softmax: adding the same number to every logit leaves the probabilities unchanged. For a CNN: the object is recognised wherever it sits in the image.
> 7. From top to bottom: input image, convolution, ReLU, pooling, convolution, ReLU, pooling, flatten, fully connected layers, output. The convolutions and the fully connected layers have weights; ReLU, pooling and flatten have none. The grid becomes one row at flatten.
> 8. The feature maps move 3 pixels to the left with the cat: they are equivariant. The class stays "cat": the answer is invariant.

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
<svg viewBox="0 0 300 160" role="img" aria-label="Two feature maps of 2 by 2, map 1 with rows 0.5 0.75 and 0.1 0.9, map 2 with rows 0.2 0 and 0.6 0.3, are unrolled into one row of 8 numbers: 0.5, 0.75, 0.1, 0.9, 0.2, 0, 0.6, 0.3. Map 1 and the first four numbers of the row are highlighted.">
  <style>.flatten-c { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .flatten-one { fill: var(--accent); fill-opacity: 0.18; stroke: var(--accent); stroke-width: 1; }</style>
  <defs><marker id="flatten-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="94" y="18" text-anchor="middle">map 1</text>
  <rect class="flatten-one" x="64.5" y="26.5" width="30" height="30"/>
  <text class="fig-text" x="79" y="45" text-anchor="middle">0.5</text>
  <rect class="flatten-one" x="94.5" y="26.5" width="30" height="30"/>
  <text class="fig-text" x="109" y="45" text-anchor="middle">0.75</text>
  <rect class="flatten-one" x="64.5" y="56.5" width="30" height="30"/>
  <text class="fig-text" x="79" y="75" text-anchor="middle">0.1</text>
  <rect class="flatten-one" x="94.5" y="56.5" width="30" height="30"/>
  <text class="fig-text" x="109" y="75" text-anchor="middle">0.9</text>
  <text class="fig-text" x="206" y="18" text-anchor="middle">map 2</text>
  <rect class="flatten-c" x="176.5" y="26.5" width="30" height="30"/>
  <text class="fig-note" x="191" y="45" text-anchor="middle">0.2</text>
  <rect class="flatten-c" x="206.5" y="26.5" width="30" height="30"/>
  <text class="fig-note" x="221" y="45" text-anchor="middle">0</text>
  <rect class="flatten-c" x="176.5" y="56.5" width="30" height="30"/>
  <text class="fig-note" x="191" y="75" text-anchor="middle">0.6</text>
  <rect class="flatten-c" x="206.5" y="56.5" width="30" height="30"/>
  <text class="fig-note" x="221" y="75" text-anchor="middle">0.3</text>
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
  <text class="fig-note" x="150" y="156" text-anchor="middle">one row: 2 x 2 x 2 = 8 numbers</text>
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
