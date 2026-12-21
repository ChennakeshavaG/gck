---
title: "[Draft] Images as numbers, and why a fully connected network fails on them"
date: 2026-12-13
description: "To a network, an image is a grid of numbers: one per pixel in grayscale, three per pixel in colour. A fully connected layer needs a weight for every one of those numbers in every neuron, and it cannot tell which pixels are next to each other. Looking at small patches, with the same few weights everywhere, solves both problems."
---

The networks so far read a short list of numbers, such as two features or a few columns of a table, and every node of one layer is joined to every node of the next: the layers are **fully connected** ([What deep learning is](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/)). Given an image, this design fails in two ways: it needs far too many weights, and it ignores which pixels are next to each other. A **convolutional neural network (CNN)**, sketched in [A tour of the networks this course covers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/), is built to avoid both. Its mechanism is in [Convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/) and its whole architecture in [How a CNN is built](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/); the two failures come first, because each part of a CNN answers one of them.

## An image is a grid of numbers

```figure
image-shape
The shape of an image is height by width by channels. A grayscale image is one grid; a colour image of the same size is three, red (R) in front, then green (G), then blue (B). The outlined pixel is red: a high number in the red grid and low ones in the other two.
```

Each pixel of an image holds a number from 0 for black to 255 for white, and a colour pixel holds three, one per colour channel, as [Data, features and labels](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/#fig-pixels) shows. The range comes from how the numbers are stored: usually in 8 bits, which give $2^8 = 256$ possible values. In a **grayscale** image, one made only of shades of grey, the number is the pixel's **intensity**, how bright it is. The intensity at row $r$ and column $c$ is written $I(r, c)$, with $I$ for the image. Before training, the values are often divided by 255, so that they run from 0 to 1 and every input is on the same small scale.

```figure
digit
A made-up handwritten 8 as a grayscale grid of 7 rows by 5 columns. Each cell holds the pixel's intensity, and the cells are shaded by it: the high numbers are the pen stroke, the numbers near 0 the background.
```

The shape of the digit can be read from the numbers alone: the high values form two loops, one above the other, and the background is close to 0. This raw grid of intensities is the image itself, what the network receives. It is sometimes loosely called the image's feature map, but here that name is kept for the output of a kernel, which [Convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/) defines.

A grayscale image has one channel, so it is a single grid. A colour image is three grids stacked, one behind another, and a program stores it as an array with three indices. Which grid holds the high numbers shows the colour: a red area has high numbers in the red channel and low ones in the green and blue channels, like the outlined pixel in the figure.

The size of an image is written as its **shape**, height by width by channels:

| Image | Shape | Numbers |
| --- | --- | --- |
| a small colour image | $32 \times 32 \times 3$ | 3,072 |
| the grayscale grid in the figure | $7 \times 5 \times 1$ | 35 |
| a colour photo, 800 by 600 | $600 \times 800 \times 3$ | 1,440,000 |

The number of values is the product of the three. A resolution such as 800 by 600 is usually quoted width first, while a shape lists height first; the count is the same.

## What a network is asked to do with an image

```figure
tasks
Classification gives one answer for the whole image. Object recognition finds each object, draws a box around it, and gives the box a label and a score. The scores are made up.
```

The commonest task is **image classification**: the input is one image, the output is one label for all of it. "Is this a cat?" is binary classification, answered by one output neuron with a sigmoid that gives the chance of "cat" ([The sigmoid, and logistic regression as one neuron](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/)). "Is this a bird, a flower or an elephant?" is classification with three classes, answered by three outputs and a softmax ([Softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/)). Only the input is new: the features are pixel values.

**Object recognition**, also called object detection, asks for more. One image can hold several objects, such as a person, a dog and an umbrella, and the network has to find each one. For each object it gives a **bounding box**, the rectangle that encloses it, a label, and a confidence score. Each box gets its own softmax over the classes, and the score printed beside the box is the probability of its chosen class, the confidence score of [Using the trained model, and learning that generalises](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/). A score of 0.91 beside "person" means the network puts 91% of the probability for that box on "person".

**Face detection** is the same task for one class: it finds every face in a photo and draws a box around each. An early face detector built from hand-designed patterns is worked in [Convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/#kernels-as-patterns-finding-a-face). **Image captioning** writes a short description of the image, such as "straw hat" for a photo of a man in one: a CNN reads the image, and a second network, met later in the course, writes the words.

## Limit 1: far too many weights

To feed an image to a fully connected layer, its grid is **flattened**: the rows are laid end to end into one long list, and each value becomes one input. A neuron joined to every input needs one weight for each.

Count them for a small colour image of $32 \times 32 \times 3$ before reading on. There are 3,072 input values, so one neuron in the first layer needs 3,072 weights. That is for one neuron, while the whole 2-3-2-1 network of [A network with two hidden layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/) learns 20 numbers.

```figure
count
The weights of one neuron grow with the number of input values. One layer of 1,000 neurons on a 224 by 224 colour image, the highlighted bar, needs about 150 million parameters. Log scale: each step from one tick to the next is a factor of 1,000.
```

A common size for networks that classify images is $224 \times 224 \times 3$, a small, low-resolution image with 150,528 values ([Data, features and labels](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/) counts them), so one neuron needs 150,528 weights. A first layer of 1,000 neurons needs a weight for every pair of input and neuron, and one bias per neuron:

$$
150{,}528 \times 1{,}000 + 1{,}000 = 150{,}529{,}000
$$

The first term is the weights: each of the 1,000 neurons is joined to all 150,528 inputs by its own weight. The second is one bias per neuron, as in the rule "neurons times (inputs + 1)" of [A network with two hidden layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/). That is about 150 million parameters in one layer, before any other layer is added. A high-definition image of $1920 \times 1080$ has 2,073,600 pixels, about two million, in each channel.

So many weights make training slow. Backpropagation computes a gradient for every weight, and every update changes every weight, for every image or batch of images. They also take memory: stored as 4-byte floating-point numbers, as is usual, 150,529,000 parameters take about 600 MB, for one layer. And a model with this many parameters overfits easily: it can fit the training images closely, noise and all, and then do badly on new ones ([Fitting too little and too much](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/), [Depth, width and designing a network that trains well](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/)).

In the demo below, the slider sets the side of a square image and the bars show the parameters of one layer. The second bar is a convolution layer. It slides a small grid of weights, a kernel, also called a filter, over the image ([A tour of the networks this course covers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/)), and [Convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/) works it out. On a colour image a layer of 64 kernels of $3 \times 3$ has 1,792 parameters, a count that [Convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/#colour-images-and-many-kernels) works out. Drag the slider from 28 to 1,024 and watch which bar moves, then turn colour off.

```js canvas title="Parameters of one layer, as the image grows" size=340x366 hide-code
// Parameters of one layer, as the image grows.
// Top bar: a fully connected layer of 1,000 neurons, every neuron joined
// to every input value. Bottom bar: a convolution layer of 64 filters,
// each 3 x 3 and as deep as the image has channels. Both on a log scale.
// The slider sets the side of a square image; the button turns colour
// (3 channels) on and off.
var SMIN = 28, SMAX = 1024;
var side = 224, colour = true;
//
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', OFF = '#4a4e5c';
var FC = '#f2a65a', CONV = '#7895d8';
//
// Layout, in canvas units.
var X0 = 16, X1 = 324;              // the log axis runs from 10^2 to 10^10
var LMIN = 2, LMAX = 10;
var TL = 40, TR = 300, TRACK = 292; // slider track
var BX = 100, BY = 322, BW = 140, BH = 36; // colour button
//
function fmt(n) { return Math.round(n).toLocaleString('en-US'); }
function ax(v) { return X0 + (Math.log10(v) - LMIN) / (LMAX - LMIN) * (X1 - X0); }
//
function draw() {
  var c = colour ? 3 : 1;
  var inputs = side * side * c;
  var fc = inputs * 1000 + 1000;     // weights plus one bias per neuron
  var conv = (3 * 3 * c + 1) * 64;   // 9 weights per channel plus a bias, per filter
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '15px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('image ' + side + ' x ' + side + ' x ' + c, X0, 26);
  ctx.font = '13px monospace';
  ctx.fillStyle = DIM;
  ctx.fillText(fmt(inputs) + ' input values', X0, 46);
  // The two bars, each with its name above and its count below.
  bar(80, 'fully connected, 1,000 neurons', fc, FC);
  bar(152, 'convolution, 64 filters 3 x 3', conv, CONV);
  // The axis: one tick per factor of 1,000.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(X0, 216.5); ctx.lineTo(X1, 216.5);
  [1e3, 1e6, 1e9].forEach(function (v) { ctx.moveTo(ax(v) + 0.5, 216); ctx.lineTo(ax(v) + 0.5, 222); });
  ctx.stroke();
  ctx.fillStyle = DIM;
  ctx.font = '12px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('thousand', ax(1e3), 236);
  ctx.fillText('million', ax(1e6), 236);
  ctx.fillText('billion', ax(1e9), 236);
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText('ratio: ' + fmt(fc / conv) + ' to 1', X0, 262);
  // The slider: its knob has the colour of the bar it moves.
  ctx.strokeStyle = OFF;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(TL, TRACK); ctx.lineTo(TR, TRACK); ctx.stroke();
  ctx.fillStyle = FC;
  ctx.beginPath();
  ctx.arc(TL + (side - SMIN) / (SMAX - SMIN) * (TR - TL), TRACK, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = '12px monospace';
  ctx.fillStyle = DIM;
  ctx.textAlign = 'center';
  ctx.fillText(String(SMIN), TL, TRACK + 24);
  ctx.fillText('side', (TL + TR) / 2, TRACK + 24);
  ctx.fillText(String(SMAX), TR, TRACK + 24);
  // The colour button.
  ctx.strokeStyle = DIM;
  ctx.lineWidth = 1;
  ctx.strokeRect(BX + 0.5, BY + 0.5, BW, BH);
  ctx.fillStyle = TEXT;
  ctx.font = '13px monospace';
  ctx.fillText(colour ? 'colour: on' : 'colour: off', BX + BW / 2, BY + 23);
}
//
function bar(y, name, value, col) {
  ctx.textAlign = 'left';
  ctx.font = '13px monospace';
  ctx.fillStyle = TEXT;
  ctx.fillText(name, X0, y);
  ctx.fillStyle = OFF;
  ctx.fillRect(X0, y + 8, X1 - X0, 18);
  ctx.fillStyle = col;
  ctx.fillRect(X0, y + 8, ax(value) - X0, 18);
  ctx.fillText(fmt(value), X0, y + 44);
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
// the button takes touches on its box, widened to 44 units tall.
function onSlider(pos) { return pos.y > TRACK - 22 && pos.y < TRACK + 22; }
function onButton(pos) {
  return pos.x > BX && pos.x < BX + BW && pos.y > BY - 4 && pos.y < BY + BH + 4;
}
function setFrom(pos) {
  var t = (pos.x - TL) / (TR - TL);
  t = Math.max(0, Math.min(1, t));
  side = Math.round(SMIN + t * (SMAX - SMIN));
}
//
var dragging = false, lastTouch = 0;
function press(e) {
  dragging = false; // a new touch never inherits an old drag
  // A phone follows every tap with copied mouse events; ignore those.
  if (e.touches) lastTouch = Date.now();
  else if (Date.now() - lastTouch < 800) return;
  var pos = getPos(e);
  if (onButton(pos)) {
    e.preventDefault();
    colour = !colour;
    draw();
    return;
  }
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

The fully connected count grows with the square of the side and triples with colour. The convolution bar does not move with the side at all: its weights belong to a $3 \times 3$ kernel, and the kernel is the same size whatever the image. Only the number of channels changes it, from 640 in grayscale to 1,792 in colour. At $224 \times 224 \times 3$ the fully connected layer has about 84,000 times as many parameters.

## Limit 2: neighbouring pixels are treated as unrelated

```figure
neighbours
Pixels (10, 10) and (10, 11) are side by side and almost equal. Flattened, the pixel below, (11, 10), lands 224 places away. A fully connected layer gives each its own weight and has no record of which are neighbours.
```

Neighbouring pixels are nearly always alike. Pixel (10, 10), at row 10 and column 10, and pixel (10, 11) usually belong to the same thing, the same patch of sky or the same ear, and their intensities differ only a little. Many neighbouring pixels together make up a part of an object: in a photo of a dog, many pixels close together make an ear. This link between pixels that are close in the image is called **locality**, or the **spatial relationship**: a pixel tells you a lot about the pixels around it.

> **A similar term from computing.** In computer systems, locality of reference means that a program that reads one memory address soon reads the addresses next to it, which is why a cache loads a whole line at once. In an image the closeness is in space, and the term used is locality.

A fully connected layer makes no use of this. Flattening a grayscale image 224 pixels wide works like storing a two-dimensional Java array `pixels[r][c]` in a flat array, `flat[r * 224 + c]` with r and c counted from 0. Counting rows, columns and inputs from 1, as here, pixel (r, c) becomes input $(r - 1) \times 224 + c$. Pixel (10, 10) becomes input 2,026 and its right-hand neighbour becomes input 2,027, but the pixel directly below it becomes input 2,250. To the layer these are three separate inputs, each with its own weight. It learns how they relate from the training images, if it learns it at all, and it has to learn it again at every place in the image: weights that recognise an ear in the top left corner are no use for an ear in the bottom right.

The gap between what the numbers are and what the image means is called the **semantic gap**. A person sees a dog; the network receives 150,528 numbers, and nothing in them says which belong together. Using the closeness of pixels is the first step in closing it.

```figure
shuffle
The same 36 pixels before and after one fixed shuffle. A person reads the left grid at once and cannot read the right one.
```

A thought experiment shows how completely a fully connected layer ignores position. Take every image, training and test alike, and move its pixels to new places by one fixed rule, the same rule for every image. A person can no longer recognise anything. A fully connected network learns exactly as well as before. Each of its neurons computes a weighted sum of its inputs, and shuffling the inputs and the weights by the same rule leaves the sum unchanged:

$$
\sum_{i=1}^{n} w_i x_i = \sum_{i=1}^{n} w_{\pi(i)} \, x_{\pi(i)}
$$

Here $x_i$ is input $i$, $w_i$ its weight, $n$ the number of inputs, and $\pi$ the shuffle, which sends place $i$ to place $\pi(i)$. Both sides add the same $n$ products, in a different order. So for every network trained on the plain images there is one, with its weights shuffled, that does equally well on the shuffled images, and training can find it just as easily. To a fully connected layer the two problems are the same problem. That is what "ignores the spatial relationship" means: nothing in the layer's design depends on where a pixel is.

## The fix: small patches, the same weights everywhere

```figure
patch
On a 6 by 6 image, 16 fully connected neurons need 576 weights. Sixteen outputs that each look at a 3 by 3 patch can all use the same 9 weights. The dashed square is the next position of the same window, with the same 9 weights.
```

Both limits have one fix, which rests on two ideas. The first is **local connectivity**, also called **sparse connections**: each output is joined only to a small patch of the image, such as 3 by 3 pixels, instead of to all of it. It uses locality, since nearby pixels are the ones that are strongly related. The second is **parameter sharing**: the same few weights are used at every position, as in the figure. [Convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/#where-the-saving-in-weights-comes-from) works both through with numbers.

Neither idea cuts the image into a fixed set of large tiles, such as a $224 \times 224$ image split into $32 \times 32$ blocks that are each visited once. The kernel is small, a few pixels across, and it moves to every position, usually one pixel at a time, so neighbouring positions overlap ([A tour of the networks this course covers](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/) makes the same point). The outputs still grow with the image, since there is one per position, but the weights do not.

```figure
handmade
Two ways to build an image classifier. The highlighted boxes are the parts that training changes: only the classifier in the first, the whole network in the second.
```

The fix also changes who designs the features. Before CNNs, an image classifier was usually built in two parts: features designed by hand, such as a histogram of the colours or the light and dark rectangles of [Convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/#kernels-as-patterns-finding-a-face), and a classifier, such as a support vector machine (SVM) or a shallow network, trained on those features. Training could only improve the classifier. In a CNN the kernel values are weights, trained with the rest of the network, so one network learns both the features and the decision.

## What to remember

- An image is a grid of numbers with shape height by width by channels. A grayscale image has one channel, a colour image three (red, green, blue). With 8 bits, each value runs from 0 (black) to 255 (white), and it is often scaled to 0 to 1 before training. $I(r, c)$ is the value at row $r$, column $c$. The shape in a grayscale image, such as a handwritten 8, can be read from the numbers alone; that raw grid is the image, not a feature map.
- Image classification gives one label per image. Object recognition gives a bounding box, a label and a confidence score for each object, with a softmax over the classes for each box.
- A fully connected layer needs one weight per input value per neuron: 150,528 for one neuron on a $224 \times 224 \times 3$ image, and 150,529,000 parameters for a layer of 1,000 neurons. That makes it slow, large and prone to overfitting.
- A fully connected layer ignores locality, the spatial relationship: neighbouring pixels are separate inputs to it, and shuffling every image's pixels by one fixed rule would not change how well it learns.
- The semantic gap is the distance between the raw numbers and what the image shows.
- The fix is local connectivity, or sparse connections (each output looks at a small patch, which uses locality), and parameter sharing (the same weights at every position). The weight count then no longer depends on the image size. A CNN also learns its features, where older classifiers used features designed by hand.

## Test yourself

1. A grayscale image is 28 by 28 pixels. How many input values does it give? How many parameters does a fully connected layer of 100 neurons on it have?
2. Write the shape of a colour image 64 pixels tall and 64 wide, and how many numbers it holds. What range of values does each number take if it is stored in 8 bits?
3. Which task is each of these, image classification or object recognition, and what does the output layer give? (a) Does this chest X-ray show a fracture? (b) Mark every car in a street photo. (c) Is this photo of a bird, a flower or an elephant?
4. A grayscale image 100 pixels wide is flattened row by row, counting rows and columns from 1. Which input number does pixel (5, 7) become, and which does the pixel directly below it become? What does this say about how a fully connected layer sees the two?
5. Every image of a data set, training and test alike, has its pixels shuffled by the same fixed rule. How does this change the accuracy a fully connected network can reach? How would it change the accuracy of a person?
6. From [A network with two hidden layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/): a network for $32 \times 32 \times 3$ images has the layer sizes $3{,}072 \to 500 \to 10$. Count its parameters.
7. Draw from memory the figure of a 6 by 6 image read by fully connected neurons and by 3 by 3 patches, and write the two weight counts under it.

> **Answers.**
>
> 1. $28 \times 28 = 784$ values. The layer has $784 \times 100 + 100 = 78{,}500$ parameters: 78,400 weights and 100 biases.
> 2. $64 \times 64 \times 3$, which is 12,288 numbers. Each runs from 0 to 255, the $2^8 = 256$ values that 8 bits can hold.
> 3. (a) Classification with two classes: one output with a sigmoid, the chance of a fracture. (b) Object recognition: a bounding box for each car, each with the label "car" and a confidence score. (c) Classification with three classes: three outputs and a softmax.
> 4. Pixel (5, 7) becomes input $(5 - 1) \times 100 + 7 = 407$. The pixel below, (6, 7), becomes input 507, 100 places later. The layer sees two unrelated inputs with two separate weights; nothing tells it that they touch in the image.
> 5. The network's accuracy does not change. Shuffling the inputs and its weights by the same rule leaves every weighted sum the same, so the network that works on the plain images, with its weights shuffled, works equally well on the shuffled ones. A person would do far worse, because the shapes are gone.
> 6. First layer: $3{,}072 \times 500$ weights and 500 biases, 1,536,500 in all. Output layer: $500 \times 10 + 10 = 5{,}010$. Total: 1,541,510, almost all of it in the first layer.
> 7. Two 6 by 6 grids. Fully connected: each neuron joined to all 36 pixels, so 16 neurons need $16 \times 36 = 576$ weights. Patches: a 3 by 3 window at each of the 16 positions, all with the same 9 weights.

## Figures

```html figure=digit
<svg viewBox="0 0 300 254" role="img" aria-label="A grid of 7 rows and 5 columns of numbers from 0 to 250. Rows from the top: 0, 200, 230, 210, 0; 180, 20, 0, 30, 190; 170, 40, 10, 60, 200; 0, 220, 250, 230, 0; 190, 30, 0, 20, 210; 200, 50, 10, 40, 180; 0, 210, 240, 200, 0. The cells with high numbers are shaded strongly and trace the figure 8: a loop at the top and a loop at the bottom.">
  <style>.digit-cell { fill: var(--surface); stroke: var(--line); } .digit-hi { fill: var(--accent); fill-opacity: 0.35; stroke: var(--line); } .digit-lo { fill: var(--accent); fill-opacity: 0.1; stroke: var(--line); } .digit-num { font-family: var(--font-mono); }</style>
  <rect class="digit-cell" x="65.5" y="8.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="82" y="29" text-anchor="middle">0</text>
  <rect class="digit-hi" x="99.5" y="8.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="116" y="29" text-anchor="middle">200</text>
  <rect class="digit-hi" x="133.5" y="8.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="150" y="29" text-anchor="middle">230</text>
  <rect class="digit-hi" x="167.5" y="8.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="184" y="29" text-anchor="middle">210</text>
  <rect class="digit-cell" x="201.5" y="8.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="218" y="29" text-anchor="middle">0</text>
  <rect class="digit-hi" x="65.5" y="42.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="82" y="63" text-anchor="middle">180</text>
  <rect class="digit-lo" x="99.5" y="42.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="116" y="63" text-anchor="middle">20</text>
  <rect class="digit-cell" x="133.5" y="42.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="150" y="63" text-anchor="middle">0</text>
  <rect class="digit-lo" x="167.5" y="42.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="184" y="63" text-anchor="middle">30</text>
  <rect class="digit-hi" x="201.5" y="42.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="218" y="63" text-anchor="middle">190</text>
  <rect class="digit-hi" x="65.5" y="76.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="82" y="97" text-anchor="middle">170</text>
  <rect class="digit-lo" x="99.5" y="76.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="116" y="97" text-anchor="middle">40</text>
  <rect class="digit-lo" x="133.5" y="76.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="150" y="97" text-anchor="middle">10</text>
  <rect class="digit-lo" x="167.5" y="76.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="184" y="97" text-anchor="middle">60</text>
  <rect class="digit-hi" x="201.5" y="76.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="218" y="97" text-anchor="middle">200</text>
  <rect class="digit-cell" x="65.5" y="110.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="82" y="131" text-anchor="middle">0</text>
  <rect class="digit-hi" x="99.5" y="110.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="116" y="131" text-anchor="middle">220</text>
  <rect class="digit-hi" x="133.5" y="110.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="150" y="131" text-anchor="middle">250</text>
  <rect class="digit-hi" x="167.5" y="110.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="184" y="131" text-anchor="middle">230</text>
  <rect class="digit-cell" x="201.5" y="110.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="218" y="131" text-anchor="middle">0</text>
  <rect class="digit-hi" x="65.5" y="144.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="82" y="165" text-anchor="middle">190</text>
  <rect class="digit-lo" x="99.5" y="144.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="116" y="165" text-anchor="middle">30</text>
  <rect class="digit-cell" x="133.5" y="144.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="150" y="165" text-anchor="middle">0</text>
  <rect class="digit-lo" x="167.5" y="144.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="184" y="165" text-anchor="middle">20</text>
  <rect class="digit-hi" x="201.5" y="144.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="218" y="165" text-anchor="middle">210</text>
  <rect class="digit-hi" x="65.5" y="178.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="82" y="199" text-anchor="middle">200</text>
  <rect class="digit-lo" x="99.5" y="178.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="116" y="199" text-anchor="middle">50</text>
  <rect class="digit-lo" x="133.5" y="178.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="150" y="199" text-anchor="middle">10</text>
  <rect class="digit-lo" x="167.5" y="178.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="184" y="199" text-anchor="middle">40</text>
  <rect class="digit-hi" x="201.5" y="178.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="218" y="199" text-anchor="middle">180</text>
  <rect class="digit-cell" x="65.5" y="212.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="82" y="233" text-anchor="middle">0</text>
  <rect class="digit-hi" x="99.5" y="212.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="116" y="233" text-anchor="middle">210</text>
  <rect class="digit-hi" x="133.5" y="212.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="150" y="233" text-anchor="middle">240</text>
  <rect class="digit-hi" x="167.5" y="212.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="184" y="233" text-anchor="middle">200</text>
  <rect class="digit-cell" x="201.5" y="212.5" width="34" height="34"/>
  <text class="fig-text digit-num" x="218" y="233" text-anchor="middle">0</text>
</svg>
```

```html figure=image-shape
<svg viewBox="0 0 300 186" role="img" aria-label="Left, a grayscale image of 7 rows by 5 columns drawn as one grid: shape 7 by 5 by 1, one channel. Right, a colour image of the same size drawn as three grids stacked one behind another, red in front, then green, then blue, each labelled R, G or B beside its top left pixel: shape 7 by 5 by 3, three channels. The top left pixel is outlined in all three grids; it is a red pixel, with 230 in the red grid, 30 in the green grid and 20 in the blue grid.">
  <style>.image-shape-grid { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .image-shape-line { fill: none; stroke: var(--line); } .image-shape-one { fill: none; stroke: var(--fg); stroke-width: 2; }</style>
  <text class="fig-text" x="8" y="18">grayscale</text>
  <rect class="image-shape-grid" x="8.5" y="28.5" width="60" height="84"/>
  <path class="image-shape-line" d="M20.5 28.5 V112.5 M32.5 28.5 V112.5 M44.5 28.5 V112.5 M56.5 28.5 V112.5 M8.5 40.5 H68.5 M8.5 52.5 H68.5 M8.5 64.5 H68.5 M8.5 76.5 H68.5 M8.5 88.5 H68.5 M8.5 100.5 H68.5"/>
  <text class="fig-text" x="8" y="160">7 x 5 x 1</text>
  <text class="fig-note" x="8" y="176">1 channel</text>
  <text class="fig-text" x="124" y="18">colour</text>
  <rect class="image-shape-grid" x="148.5" y="28.5" width="60" height="84"/>
  <path class="image-shape-line" d="M160.5 28.5 V112.5 M172.5 28.5 V112.5 M184.5 28.5 V112.5 M196.5 28.5 V112.5 M148.5 40.5 H208.5 M148.5 52.5 H208.5 M148.5 64.5 H208.5 M148.5 76.5 H208.5 M148.5 88.5 H208.5 M148.5 100.5 H208.5"/>
  <rect class="image-shape-one" x="148.5" y="28.5" width="12" height="12"/>
  <rect class="image-shape-grid" x="136.5" y="40.5" width="60" height="84"/>
  <path class="image-shape-line" d="M148.5 40.5 V124.5 M160.5 40.5 V124.5 M172.5 40.5 V124.5 M184.5 40.5 V124.5 M136.5 52.5 H196.5 M136.5 64.5 H196.5 M136.5 76.5 H196.5 M136.5 88.5 H196.5 M136.5 100.5 H196.5 M136.5 112.5 H196.5"/>
  <rect class="image-shape-one" x="136.5" y="40.5" width="12" height="12"/>
  <rect class="image-shape-grid" x="124.5" y="52.5" width="60" height="84"/>
  <path class="image-shape-line" d="M136.5 52.5 V136.5 M148.5 52.5 V136.5 M160.5 52.5 V136.5 M172.5 52.5 V136.5 M124.5 64.5 H184.5 M124.5 76.5 H184.5 M124.5 88.5 H184.5 M124.5 100.5 H184.5 M124.5 112.5 H184.5 M124.5 124.5 H184.5"/>
  <rect class="image-shape-one" x="124.5" y="52.5" width="12" height="12"/>
  <text class="fig-text" x="145" y="38" text-anchor="end">B</text>
  <text class="fig-text" x="133" y="50" text-anchor="end">G</text>
  <text class="fig-text" x="121" y="62" text-anchor="end">R</text>
  <text class="fig-text" x="124" y="160">7 x 5 x 3</text>
  <text class="fig-note" x="124" y="176">3 channels</text>
  <text class="fig-note" x="220" y="60">one pixel:</text>
  <text class="fig-text" x="220" y="80">red 230</text>
  <text class="fig-text" x="220" y="98">green 30</text>
  <text class="fig-text" x="220" y="116">blue 20</text>
</svg>
```

```html figure=tasks
<svg viewBox="0 0 300 318" role="img" aria-label="Top, classification: a drawing of a cat's face goes into a box labelled network, and the output is one label for the whole image, 1 for cat. Bottom, object recognition: one image holding a person, an umbrella and a dog, each inside its own highlighted box, labelled person 0.91, umbrella 0.79 and dog 0.88.">
  <style>.tasks-ink { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; } .tasks-eye { fill: var(--fg); } .tasks-box { fill: var(--accent); fill-opacity: 0.1; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="tasks-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="18">classification</text>
  <rect class="fig-box" x="8.5" y="28.5" width="110" height="96" rx="4"/>
  <path class="tasks-ink" d="M44 64 L46 42 L58 56 M82 64 L80 42 L68 56"/>
  <circle class="tasks-ink" cx="63" cy="80" r="24"/>
  <circle class="tasks-eye" cx="54" cy="76" r="2.5"/>
  <circle class="tasks-eye" cx="72" cy="76" r="2.5"/>
  <path class="tasks-ink" d="M60 86 L63 89 L66 86 M50 90 L36 88 M76 90 L90 88"/>
  <path class="fig-line" d="M122 76.5 H160" marker-end="url(#tasks-arrow)" data-to="tasks-net"/>
  <rect class="fig-box" id="tasks-net" x="160.5" y="62.5" width="64" height="28" rx="4"/>
  <text class="fig-note" x="192" y="81" text-anchor="middle">network</text>
  <path class="fig-line" d="M225 76.5 H245" marker-end="url(#tasks-arrow)"/>
  <text class="fig-text" x="250" y="81">1: cat</text>
  <text class="fig-note" x="8" y="142">one label for the whole image</text>
  <text class="fig-text" x="8" y="172">object recognition</text>
  <rect class="fig-box" x="8.5" y="180.5" width="284" height="128" rx="4"/>
  <text class="fig-note" x="26" y="210">person 0.91</text>
  <rect class="tasks-box" x="26.5" y="216.5" width="36" height="80"/>
  <circle class="tasks-ink" cx="44" cy="230" r="8"/>
  <path class="tasks-ink" d="M44 238 V266 M30 248 H58 M44 266 L34 290 M44 266 L54 290"/>
  <text class="fig-note" x="112" y="210">umbrella 0.79</text>
  <rect class="tasks-box" x="112.5" y="216.5" width="48" height="76"/>
  <path class="tasks-ink" d="M116 248 Q136 220 156 248 Z M136 248 V282 Q136 288 130 286"/>
  <text class="fig-note" x="206" y="230">dog 0.88</text>
  <rect class="tasks-box" x="202.5" y="236.5" width="80" height="58"/>
  <ellipse class="tasks-ink" cx="240" cy="264" rx="24" ry="10"/>
  <circle class="tasks-ink" cx="270" cy="250" r="8"/>
  <path class="tasks-ink" d="M226 272 V288 M234 273 V288 M248 273 V288 M256 272 V288 M216 260 L208 250"/>
</svg>
```

```html figure=count
<svg viewBox="0 0 300 266" role="img" aria-label="Bars on a log scale from one thousand to one billion. Weights of one neuron joined to every input: 50 by 50 grayscale, 2,500; 32 by 32 colour, 3,072; 50 by 50 colour, 7,500; 224 by 224 colour, 150,528; 1920 by 1080 colour, 6,220,800. Below, highlighted, one layer of 1,000 neurons on a 224 by 224 colour image: 150,529,000 parameters, close to the billion end.">
  <style>.count-bar { fill: var(--muted); } .count-big { fill: var(--accent); }</style>
  <text class="fig-text" x="8" y="18">one neuron</text>
  <text class="fig-note" x="8" y="40">50 x 50 x 1</text>
  <text class="fig-note" x="292" y="40" text-anchor="end">2,500</text>
  <rect class="count-bar" x="8" y="45" width="18.8" height="9"/>
  <text class="fig-note" x="8" y="70">32 x 32 x 3</text>
  <text class="fig-note" x="292" y="70" text-anchor="end">3,072</text>
  <rect class="count-bar" x="8" y="75" width="23.1" height="9"/>
  <text class="fig-note" x="8" y="100">50 x 50 x 3</text>
  <text class="fig-note" x="292" y="100" text-anchor="end">7,500</text>
  <rect class="count-bar" x="8" y="105" width="41.4" height="9"/>
  <text class="fig-note" x="8" y="130">224 x 224 x 3</text>
  <text class="fig-note" x="292" y="130" text-anchor="end">150,528</text>
  <rect class="count-bar" x="8" y="135" width="103.1" height="9"/>
  <text class="fig-note" x="8" y="160">1920 x 1080 x 3</text>
  <text class="fig-note" x="292" y="160" text-anchor="end">6,220,800</text>
  <rect class="count-bar" x="8" y="165" width="179.6" height="9"/>
  <text class="fig-text" x="8" y="196">one layer</text>
  <text class="fig-note" x="8" y="216">1,000 neurons</text>
  <text class="fig-text" x="292" y="216" text-anchor="end">150,529,000</text>
  <rect class="count-big" x="8" y="221" width="245.1" height="9"/>
  <path class="fig-line" d="M8 240.5 H292 M8.5 240 V245 M150.5 240 V245 M291.5 240 V245"/>
  <text class="fig-note" x="8" y="258">thousand</text>
  <text class="fig-note" x="150" y="258" text-anchor="middle">million</text>
  <text class="fig-note" x="292" y="258" text-anchor="end">billion</text>
</svg>
```

```html figure=neighbours
<svg viewBox="0 0 300 262" role="img" aria-label="Top, a 4 by 4 corner of a grayscale image 224 pixels wide, rows 9 to 12 and columns 9 to 12, with values between 176 and 190. Three pixels are highlighted: (10, 10) is 186, (10, 11) to its right is 188, and (11, 10) below it is 184. Bottom, the same pixels after the rows are laid end to end as one list of inputs: (10, 10) is input 2,026, (10, 11) is input 2,027 next to it, and (11, 10) is input 2,250, 224 places away.">
  <style>.neighbours-cell { fill: var(--surface); stroke: var(--line); } .neighbours-hi { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); } .neighbours-dot { fill: var(--muted); }</style>
  <rect class="neighbours-cell" x="96.5" y="28.5" width="30" height="30"/>
  <rect class="neighbours-cell" x="126.5" y="28.5" width="30" height="30"/>
  <rect class="neighbours-cell" x="156.5" y="28.5" width="30" height="30"/>
  <rect class="neighbours-cell" x="186.5" y="28.5" width="30" height="30"/>
  <rect class="neighbours-cell" x="96.5" y="58.5" width="30" height="30"/>
  <rect class="neighbours-hi" x="126.5" y="58.5" width="30" height="30"/>
  <rect class="neighbours-hi" x="156.5" y="58.5" width="30" height="30"/>
  <rect class="neighbours-cell" x="186.5" y="58.5" width="30" height="30"/>
  <rect class="neighbours-cell" x="96.5" y="88.5" width="30" height="30"/>
  <rect class="neighbours-hi" x="126.5" y="88.5" width="30" height="30"/>
  <rect class="neighbours-cell" x="156.5" y="88.5" width="30" height="30"/>
  <rect class="neighbours-cell" x="186.5" y="88.5" width="30" height="30"/>
  <rect class="neighbours-cell" x="96.5" y="118.5" width="30" height="30"/>
  <rect class="neighbours-cell" x="126.5" y="118.5" width="30" height="30"/>
  <rect class="neighbours-cell" x="156.5" y="118.5" width="30" height="30"/>
  <rect class="neighbours-cell" x="186.5" y="118.5" width="30" height="30"/>
  <text class="fig-note" x="111" y="20" text-anchor="middle">9</text>
  <text class="fig-note" x="141" y="20" text-anchor="middle">10</text>
  <text class="fig-note" x="171" y="20" text-anchor="middle">11</text>
  <text class="fig-note" x="201" y="20" text-anchor="middle">12</text>
  <text class="fig-note" x="88" y="47" text-anchor="end">9</text>
  <text class="fig-note" x="111" y="47" text-anchor="middle">176</text>
  <text class="fig-note" x="141" y="47" text-anchor="middle">181</text>
  <text class="fig-note" x="171" y="47" text-anchor="middle">179</text>
  <text class="fig-note" x="201" y="47" text-anchor="middle">184</text>
  <text class="fig-note" x="88" y="77" text-anchor="end">10</text>
  <text class="fig-note" x="111" y="77" text-anchor="middle">183</text>
  <text class="fig-text" x="141" y="77" text-anchor="middle">186</text>
  <text class="fig-text" x="171" y="77" text-anchor="middle">188</text>
  <text class="fig-note" x="201" y="77" text-anchor="middle">185</text>
  <text class="fig-note" x="88" y="107" text-anchor="end">11</text>
  <text class="fig-note" x="111" y="107" text-anchor="middle">180</text>
  <text class="fig-text" x="141" y="107" text-anchor="middle">184</text>
  <text class="fig-note" x="171" y="107" text-anchor="middle">190</text>
  <text class="fig-note" x="201" y="107" text-anchor="middle">187</text>
  <text class="fig-note" x="88" y="137" text-anchor="end">12</text>
  <text class="fig-note" x="111" y="137" text-anchor="middle">178</text>
  <text class="fig-note" x="141" y="137" text-anchor="middle">182</text>
  <text class="fig-note" x="171" y="137" text-anchor="middle">185</text>
  <text class="fig-note" x="201" y="137" text-anchor="middle">189</text>
  <text class="fig-note" x="88" y="20" text-anchor="end">row, col</text>
  <text class="fig-text" x="8" y="176">flattened</text>
  <rect class="neighbours-cell" x="8.5" y="200.5" width="40" height="26"/>
  <text class="fig-note" x="28" y="194" text-anchor="middle">2,025</text>
  <text class="fig-note" x="28" y="218" text-anchor="middle">183</text>
  <rect class="neighbours-hi" x="48.5" y="200.5" width="40" height="26"/>
  <text class="fig-note" x="68" y="194" text-anchor="middle">2,026</text>
  <text class="fig-text" x="68" y="218" text-anchor="middle">186</text>
  <rect class="neighbours-hi" x="88.5" y="200.5" width="40" height="26"/>
  <text class="fig-note" x="108" y="194" text-anchor="middle">2,027</text>
  <text class="fig-text" x="108" y="218" text-anchor="middle">188</text>
  <rect class="neighbours-cell" x="128.5" y="200.5" width="40" height="26"/>
  <text class="fig-note" x="148" y="194" text-anchor="middle">2,028</text>
  <text class="fig-note" x="148" y="218" text-anchor="middle">185</text>
  <rect class="neighbours-hi" x="204.5" y="200.5" width="40" height="26"/>
  <text class="fig-note" x="224" y="194" text-anchor="middle">2,250</text>
  <text class="fig-text" x="224" y="218" text-anchor="middle">184</text>
  <circle class="neighbours-dot" cx="180" cy="213" r="1.5"/>
  <circle class="neighbours-dot" cx="186" cy="213" r="1.5"/>
  <circle class="neighbours-dot" cx="192" cy="213" r="1.5"/>
  <circle class="neighbours-dot" cx="256" cy="213" r="1.5"/>
  <circle class="neighbours-dot" cx="262" cy="213" r="1.5"/>
  <circle class="neighbours-dot" cx="268" cy="213" r="1.5"/>
  <path class="fig-line" d="M68 238.5 H224 M68.5 234 V243 M223.5 234 V243"/>
  <text class="fig-note" x="146" y="256" text-anchor="middle">224 places apart</text>
</svg>
```

```html figure=shuffle
<svg viewBox="0 0 300 174" role="img" aria-label="Left, a 6 by 6 image whose bright pixels draw the letter T. Right, the same 36 pixels moved to new places by one fixed rule; the bright pixels are scattered and no T can be seen. An arrow runs from the first grid to the second.">
  <style>.shuffle-cell { fill: var(--surface); stroke: var(--line); } .shuffle-hi { fill: var(--accent); fill-opacity: 0.45; stroke: var(--line); }</style>
  <defs><marker id="shuffle-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="68" y="18" text-anchor="middle">image</text>
  <rect class="shuffle-hi" x="8.5" y="28.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="28.5" y="28.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="48.5" y="28.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="68.5" y="28.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="88.5" y="28.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="108.5" y="28.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="8.5" y="48.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="28.5" y="48.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="48.5" y="48.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="68.5" y="48.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="88.5" y="48.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="108.5" y="48.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="8.5" y="68.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="28.5" y="68.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="48.5" y="68.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="68.5" y="68.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="88.5" y="68.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="108.5" y="68.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="8.5" y="88.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="28.5" y="88.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="48.5" y="88.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="68.5" y="88.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="88.5" y="88.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="108.5" y="88.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="8.5" y="108.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="28.5" y="108.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="48.5" y="108.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="68.5" y="108.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="88.5" y="108.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="108.5" y="108.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="8.5" y="128.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="28.5" y="128.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="48.5" y="128.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="68.5" y="128.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="88.5" y="128.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="108.5" y="128.5" width="20" height="20"/>
  <text class="fig-note" x="68" y="164" text-anchor="middle">a person sees a T</text>
  <text class="fig-text" x="232" y="18" text-anchor="middle">shuffled</text>
  <rect class="shuffle-cell" x="172.5" y="28.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="192.5" y="28.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="212.5" y="28.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="232.5" y="28.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="252.5" y="28.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="272.5" y="28.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="172.5" y="48.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="192.5" y="48.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="212.5" y="48.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="232.5" y="48.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="252.5" y="48.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="272.5" y="48.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="172.5" y="68.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="192.5" y="68.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="212.5" y="68.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="232.5" y="68.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="252.5" y="68.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="272.5" y="68.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="172.5" y="88.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="192.5" y="88.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="212.5" y="88.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="232.5" y="88.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="252.5" y="88.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="272.5" y="88.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="172.5" y="108.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="192.5" y="108.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="212.5" y="108.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="232.5" y="108.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="252.5" y="108.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="272.5" y="108.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="172.5" y="128.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="192.5" y="128.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="212.5" y="128.5" width="20" height="20"/>
  <rect class="shuffle-cell" x="232.5" y="128.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="252.5" y="128.5" width="20" height="20"/>
  <rect class="shuffle-hi" x="272.5" y="128.5" width="20" height="20"/>
  <text class="fig-note" x="232" y="164" text-anchor="middle">a person sees noise</text>
  <path class="fig-line" d="M136 88.5 H164" marker-end="url(#shuffle-arrow)"/>
</svg>
```

```html figure=patch
<svg viewBox="0 0 300 206" role="img" aria-label="Two 6 by 6 images side by side. Left, fully connected: the whole image is highlighted, because each neuron sees all 36 pixels; 16 neurons need 576 weights. Right, patches: a highlighted 3 by 3 window at the top left and a dashed 3 by 3 window one pixel to the right, the next position of the same window; each output sees 9 pixels, and all 16 outputs use the same 9 weights.">
  <style>.patch-cell { fill: var(--surface); stroke: var(--line); } .patch-all { fill: var(--accent); fill-opacity: 0.22; stroke: var(--line); } .patch-win { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1.5; } .patch-win2 { fill: none; stroke: var(--muted); stroke-width: 1.5; stroke-dasharray: 4 3; } .patch-frame { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
  <text class="fig-text" x="8" y="18">fully connected</text>
  <rect class="patch-all" x="8.5" y="28.5" width="18" height="18"/>
  <rect class="patch-all" x="26.5" y="28.5" width="18" height="18"/>
  <rect class="patch-all" x="44.5" y="28.5" width="18" height="18"/>
  <rect class="patch-all" x="62.5" y="28.5" width="18" height="18"/>
  <rect class="patch-all" x="80.5" y="28.5" width="18" height="18"/>
  <rect class="patch-all" x="98.5" y="28.5" width="18" height="18"/>
  <rect class="patch-all" x="8.5" y="46.5" width="18" height="18"/>
  <rect class="patch-all" x="26.5" y="46.5" width="18" height="18"/>
  <rect class="patch-all" x="44.5" y="46.5" width="18" height="18"/>
  <rect class="patch-all" x="62.5" y="46.5" width="18" height="18"/>
  <rect class="patch-all" x="80.5" y="46.5" width="18" height="18"/>
  <rect class="patch-all" x="98.5" y="46.5" width="18" height="18"/>
  <rect class="patch-all" x="8.5" y="64.5" width="18" height="18"/>
  <rect class="patch-all" x="26.5" y="64.5" width="18" height="18"/>
  <rect class="patch-all" x="44.5" y="64.5" width="18" height="18"/>
  <rect class="patch-all" x="62.5" y="64.5" width="18" height="18"/>
  <rect class="patch-all" x="80.5" y="64.5" width="18" height="18"/>
  <rect class="patch-all" x="98.5" y="64.5" width="18" height="18"/>
  <rect class="patch-all" x="8.5" y="82.5" width="18" height="18"/>
  <rect class="patch-all" x="26.5" y="82.5" width="18" height="18"/>
  <rect class="patch-all" x="44.5" y="82.5" width="18" height="18"/>
  <rect class="patch-all" x="62.5" y="82.5" width="18" height="18"/>
  <rect class="patch-all" x="80.5" y="82.5" width="18" height="18"/>
  <rect class="patch-all" x="98.5" y="82.5" width="18" height="18"/>
  <rect class="patch-all" x="8.5" y="100.5" width="18" height="18"/>
  <rect class="patch-all" x="26.5" y="100.5" width="18" height="18"/>
  <rect class="patch-all" x="44.5" y="100.5" width="18" height="18"/>
  <rect class="patch-all" x="62.5" y="100.5" width="18" height="18"/>
  <rect class="patch-all" x="80.5" y="100.5" width="18" height="18"/>
  <rect class="patch-all" x="98.5" y="100.5" width="18" height="18"/>
  <rect class="patch-all" x="8.5" y="118.5" width="18" height="18"/>
  <rect class="patch-all" x="26.5" y="118.5" width="18" height="18"/>
  <rect class="patch-all" x="44.5" y="118.5" width="18" height="18"/>
  <rect class="patch-all" x="62.5" y="118.5" width="18" height="18"/>
  <rect class="patch-all" x="80.5" y="118.5" width="18" height="18"/>
  <rect class="patch-all" x="98.5" y="118.5" width="18" height="18"/>
  <text class="fig-text" x="176" y="18">patches</text>
  <rect class="patch-cell" x="176.5" y="28.5" width="18" height="18"/>
  <rect class="patch-cell" x="194.5" y="28.5" width="18" height="18"/>
  <rect class="patch-cell" x="212.5" y="28.5" width="18" height="18"/>
  <rect class="patch-cell" x="230.5" y="28.5" width="18" height="18"/>
  <rect class="patch-cell" x="248.5" y="28.5" width="18" height="18"/>
  <rect class="patch-cell" x="266.5" y="28.5" width="18" height="18"/>
  <rect class="patch-cell" x="176.5" y="46.5" width="18" height="18"/>
  <rect class="patch-cell" x="194.5" y="46.5" width="18" height="18"/>
  <rect class="patch-cell" x="212.5" y="46.5" width="18" height="18"/>
  <rect class="patch-cell" x="230.5" y="46.5" width="18" height="18"/>
  <rect class="patch-cell" x="248.5" y="46.5" width="18" height="18"/>
  <rect class="patch-cell" x="266.5" y="46.5" width="18" height="18"/>
  <rect class="patch-cell" x="176.5" y="64.5" width="18" height="18"/>
  <rect class="patch-cell" x="194.5" y="64.5" width="18" height="18"/>
  <rect class="patch-cell" x="212.5" y="64.5" width="18" height="18"/>
  <rect class="patch-cell" x="230.5" y="64.5" width="18" height="18"/>
  <rect class="patch-cell" x="248.5" y="64.5" width="18" height="18"/>
  <rect class="patch-cell" x="266.5" y="64.5" width="18" height="18"/>
  <rect class="patch-cell" x="176.5" y="82.5" width="18" height="18"/>
  <rect class="patch-cell" x="194.5" y="82.5" width="18" height="18"/>
  <rect class="patch-cell" x="212.5" y="82.5" width="18" height="18"/>
  <rect class="patch-cell" x="230.5" y="82.5" width="18" height="18"/>
  <rect class="patch-cell" x="248.5" y="82.5" width="18" height="18"/>
  <rect class="patch-cell" x="266.5" y="82.5" width="18" height="18"/>
  <rect class="patch-cell" x="176.5" y="100.5" width="18" height="18"/>
  <rect class="patch-cell" x="194.5" y="100.5" width="18" height="18"/>
  <rect class="patch-cell" x="212.5" y="100.5" width="18" height="18"/>
  <rect class="patch-cell" x="230.5" y="100.5" width="18" height="18"/>
  <rect class="patch-cell" x="248.5" y="100.5" width="18" height="18"/>
  <rect class="patch-cell" x="266.5" y="100.5" width="18" height="18"/>
  <rect class="patch-cell" x="176.5" y="118.5" width="18" height="18"/>
  <rect class="patch-cell" x="194.5" y="118.5" width="18" height="18"/>
  <rect class="patch-cell" x="212.5" y="118.5" width="18" height="18"/>
  <rect class="patch-cell" x="230.5" y="118.5" width="18" height="18"/>
  <rect class="patch-cell" x="248.5" y="118.5" width="18" height="18"/>
  <rect class="patch-cell" x="266.5" y="118.5" width="18" height="18"/>
  <rect class="patch-frame" x="8.5" y="28.5" width="108" height="108"/>
  <rect class="patch-win" x="176.5" y="28.5" width="54" height="54"/>
  <rect class="patch-win2" x="194.5" y="28.5" width="54" height="54"/>
  <text class="fig-note" x="8" y="158">each neuron sees 36</text>
  <text class="fig-note" x="8" y="178">16 neurons:</text>
  <text class="fig-text" x="8" y="194">576 weights</text>
  <text class="fig-note" x="176" y="158">each output sees 9</text>
  <text class="fig-note" x="176" y="178">16 outputs:</text>
  <text class="fig-text" x="176" y="194">same 9 weights</text>
</svg>
```

```html figure=handmade
<svg viewBox="0 0 300 190" role="img" aria-label="Two pipelines. Top, hand-made features: image, then features designed by hand, then a highlighted classifier, the only trained part, then cat?. Bottom: image, then one highlighted CNN that learns the features and the classifier, then cat?.">
  <style>.handmade-train { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="handmade-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="18">features by hand</text>
  <rect class="fig-box" x="8.5" y="28.5" width="52" height="36" rx="4"/>
  <text class="fig-note" x="34.5" y="51" text-anchor="middle">image</text>
  <path class="fig-line" d="M61 46.5 H76" marker-end="url(#handmade-arrow)"/>
  <rect class="fig-box" x="76.5" y="28.5" width="72" height="36" rx="4"/>
  <text class="fig-note" x="112.5" y="51" text-anchor="middle">features</text>
  <path class="fig-line" d="M149 46.5 H164" marker-end="url(#handmade-arrow)"/>
  <rect class="handmade-train" x="164.5" y="28.5" width="80" height="36" rx="4"/>
  <text class="fig-text" x="204.5" y="51" text-anchor="middle">classifier</text>
  <path class="fig-line" d="M245 46.5 H258" marker-end="url(#handmade-arrow)"/>
  <text class="fig-text" x="262" y="51">cat?</text>
  <text class="fig-note" x="112.5" y="84" text-anchor="middle">designed by hand</text>
  <text class="fig-note" x="204.5" y="84" text-anchor="middle">trained</text>
  <text class="fig-text" x="8" y="114">a CNN</text>
  <rect class="fig-box" x="8.5" y="124.5" width="52" height="36" rx="4"/>
  <text class="fig-note" x="34.5" y="147" text-anchor="middle">image</text>
  <path class="fig-line" d="M61 142.5 H76" marker-end="url(#handmade-arrow)"/>
  <rect class="handmade-train" x="76.5" y="124.5" width="168" height="36" rx="4"/>
  <text class="fig-text" x="160.5" y="147" text-anchor="middle">one CNN</text>
  <path class="fig-line" d="M245 142.5 H258" marker-end="url(#handmade-arrow)"/>
  <text class="fig-text" x="262" y="147">cat?</text>
  <text class="fig-note" x="160.5" y="180" text-anchor="middle">learns features and classifier</text>
</svg>
```
