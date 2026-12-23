---
title: "Images as numbers, and why a fully connected network fails on them"
date: 2026-12-13
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "What a network actually receives when you give it an image, and the two reasons a fully connected layer is the wrong tool for the job."
---

The networks we have built so far take a short list of inputs: two features, a few columns from a table. Every node in one layer is joined to every node of the next, a design called [fully connected](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/). That works well when the input is small. Give such a network an image, and two things go wrong: it needs far too many weights, and it makes no use of which pixels sit next to each other.

The **convolutional neural network (CNN)**, [sketched earlier](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/), is built to avoid both failures. Each part of a CNN answers one of them. The failures come first, in this post. The mechanism that fixes them is [worked through in the next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/), and the [full architecture comes after that](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/).

## An image is a grid of numbers

A quick reminder: each [pixel](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/#fig-pixels) holds a number from 0 (black) to 255 (white), and a colour pixel holds three, one per colour channel. Why 255? Pixel values are usually stored in 8 bits, and $2^8 = 256$ gives 256 possible values, 0 through 255.

A **grayscale** image has only shades of grey. The single number in each pixel is the pixel's **intensity**, how bright it is. We write $I(r, c)$ for the intensity at row $r$, column $c$, with $I$ standing for the whole image. Row comes first.

Before training, values are often divided by 255 so that every input lies between 0 and 1. That puts all inputs on the same small scale.

Here is a made-up handwritten digit 8, seven rows tall and five columns wide. Each cell holds one intensity, and the tint matches: the stronger the tint, the higher the number.

```figure
digit
A grayscale image of a handwritten 8, shown as a 7 by 5 grid of intensities.
```

The high values (170 to 250) trace the pen strokes, and the low values (0 to 60) are background. You can read the shape from the numbers alone: two loops of high numbers, one above the other, forming an 8. Since 255 is white, this is a white stroke on a black background.

This raw grid is the image itself, the thing the network receives. You will sometimes see it loosely called a feature map, but in this series "feature map" is kept for the [output of a kernel](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/).

### Colour and shape

A grayscale image has one channel and one grid. A colour image has three grids of the same height and width, stacked: red, green, and blue. In a program that means an array with three indices.

Which grid is high tells you the colour. A red area has a high value in the red channel and low values in the green and blue channels.

```figure
image-shape
Left, a grayscale image with one channel. Right, a colour image with three channels, R, G and B, with one pixel outlined in all three grids.
```

In the colour image, the outlined pixel holds red 230, green 30, blue 20. That is a red pixel: the red channel dominates.

The **shape** of an image is height by width by channels. The total number of values is the product of the three.

| Image and shape | Values |
|---|---|
| The grayscale 8: $7 \times 5 \times 1$ | 35 |
| A small colour image: $32 \times 32 \times 3$ | 3,072 |
| A colour photo, 800 by 600: $600 \times 800 \times 3$ | 1,440,000 |

One thing to watch: a resolution like "800 by 600" is usually quoted width first, but the shape puts height first. The count is the same either way.

## What a network is asked to do with an image

**Image classification** is the commonest task. One image goes in, one label for the whole image comes out.

"Is this a cat?" has two classes. A single output neuron with a [sigmoid](/library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/) gives the probability of "cat." "A bird, a flower, or an elephant?" has three classes, exactly one of which is true. Three output neurons with a [softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) give a probability for each. Only the input is new here: the features are pixel values.

**Object recognition** (also called object detection) finds several objects in one image. For each object the network produces three things: a **bounding box** (the rectangle that encloses it), a label, and a [confidence score](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/). In the simplest form, each box gets a softmax over the classes, and the score is the probability assigned to the chosen class. A score of 0.91 beside "person" means 91% of that box's probability is on "person." Some detectors use a sigmoid per class in place of the softmax.

```figure
tasks
Top, classification: one image in, one label out. Bottom, object recognition: three objects found, each with its own box and score.
```

The three scores in the lower part of the figure are made up, and they do not add to 1. Each score belongs to its own box and its own distribution over classes.

**Face detection** is the same task with a single class: find every face in a photo and put a box around it. An early approach used [hand-designed patterns instead of learned ones](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/#kernels-as-patterns-finding-a-face).

**Image captioning** produces a short description, like "straw hat" for a photo of a person wearing one. A CNN reads the image, and a second network writes the words. That second network comes later in the course.

## Limit 1: far too many weights

A [fully connected](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/) layer needs the image's rows laid end to end into one long list. This is called **flattening**. Each value in that list becomes one input, and each neuron in the layer has one weight for every input.

Before reading on, try to answer: a colour image is $32 \times 32 \times 3$. How many weights does a single neuron in the first fully connected layer need?

The image has 3,072 values, so one neuron needs 3,072 weights. For comparison, the entire [2-3-2-1 network](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/) learns just 20 numbers.

Now scale up. A $224 \times 224 \times 3$ image is a common size for image classifiers, and it is still a small, low-resolution photograph. It has [150,528 values](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/03-data-features-and-labels/). A single neuron joined to all of them needs 150,528 weights.

A first layer of 1,000 neurons needs, by the rule [neurons times (inputs + 1)](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/):

$$
\begin{aligned}
&150{,}528 \times 1{,}000 \\
&\quad + 1{,}000 \\
&= 150{,}529{,}000
\end{aligned}
$$

The first term is the weights: each of the 1,000 neurons joined to all 150,528 inputs by its own set of weights. The second term is the biases: one per neuron. That is about 150 million parameters, in a single layer, before any other layer is added.

Some other image sizes, for perspective. A $50 \times 50$ grayscale image has 2,500 values; in colour, 7,500. A high-definition frame at 1920 by 1080 has about two million pixels per channel and 6,220,800 values in colour.

```figure
count
Weight counts for one neuron at several image sizes, and for one layer of 1,000 neurons, on a log scale: each tick is 1,000 times the one before. The highlighted bar is the whole layer.
```

### Why so many weights hurt

**Slow.** Backpropagation computes a gradient for every weight, every update changes every weight, and this happens for every image or batch of images.

**Large.** At 4 bytes per number (the usual), one layer of 150,529,000 parameters takes about 600 MB of memory (602 million bytes).

**Overfits easily.** With enough parameters to fit the training images closely, noise and all, the network can then perform badly on new images. That is [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/), and [choosing a network's size to avoid it](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/) is a central design problem.

### How convolution compares

A convolution layer slides a small grid of weights, called a **kernel** (or filter), over the image ([first sketch](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/); [worked by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/)). Using 64 kernels of size 3 by 3 on a colour image gives [1,792 parameters](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/#colour-images-and-many-kernels). The demo below puts the two side by side.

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

Drag the slider from 28 to 1,024 and watch which bar moves. Then turn colour off.

The fully connected count grows with the square of the image side, and roughly triples when colour is on. The log scale compresses the bar's length, but the number underneath shows the true growth. The convolution bar does not move with the image side at all: its weights belong to a 3 by 3 kernel, which stays the same size regardless of the image. Only the number of channels changes it: 640 in grayscale, 1,792 in colour. At $224 \times 224 \times 3$, the fully connected layer has about 84,000 times as many parameters.

## Limit 2: neighbouring pixels are treated as unrelated

Neighbouring pixels in an image are nearly always alike. The pixel at position (10, 10), meaning row 10, column 10, usually belongs to the same object as the pixel at (10, 11). Their intensities differ only a little. The exception is at an edge between two things.

Many neighbouring pixels together form a part of an object. In a photo of a dog, a cluster of nearby pixels makes an ear.

The connection between pixels that are close together in the image is called **locality**, or the **spatial relationship**. A pixel tells you a lot about the pixels around it.

> **Aside.** Locality of reference is a similar term in computer systems: a program that reads one memory address usually reads the ones next to it soon after, which is why a cache loads a whole line at once. In an image the closeness is in space rather than in memory addresses, but the word "locality" carries the same intuition.

A fully connected layer makes no use of locality. To see why, look at what flattening does to a grayscale image 224 pixels wide. It is like taking a 2D Java array `pixels[r][c]` and storing it in a flat array, `flat[r * 224 + c]`, with `r` and `c` counting from 0. If we count rows, columns, and inputs from 1 (as in this post), pixel $(r, c)$ becomes input $(r - 1) \times 224 + c$.

| Pixel | Input |
|---|---|
| (10, 10) | 2,026 |
| (10, 11) | 2,027 |
| (11, 10) | 2,250 |

The working: $9 \times 224 + 10 = 2{,}026$. One row down: $10 \times 224 + 10 = 2{,}250$. Moving one row down in the image means jumping 224 places in the flat list.

```figure
neighbours
Top, a small corner of the image grid with three neighbouring pixels highlighted. Bottom, the same pixels in the flattened list: (10, 11) is still next to (10, 10), but (11, 10) is 224 places away.
```

Pixel (10, 11) sits right next to (10, 10) in the image, but pixel (11, 10), directly below it, lands 224 places away in the flattened list. To the fully connected layer they are three separate inputs, each with its own independent weight, and nothing in the layer records which inputs were neighbours. Any relationship between them must be learned from the training images, if it is learned at all, and it must be learned again at every position. Weights that recognise an ear at the top left are no use for an ear at the bottom right.

This gap between what the numbers are and what the image means is called the **semantic gap**. A person sees a dog; the network receives 150,528 numbers with nothing in them that says which belong together. Making use of the closeness between pixels is the first step in closing that gap.

### A thought experiment: shuffle the pixels

Suppose you shuffle every image, training and test, by one fixed rule. The same pixel positions are rearranged in the same way in every image. What happens?

A person looking at the shuffled images recognises nothing. But a fully connected network learns just as well as before.

```figure
shuffle
Left, a 6 by 6 image of the letter T. Right, the same 36 pixels after one fixed shuffle. A person sees noise.
```

The reason is that each neuron computes a weighted sum. If you shuffle the inputs and the weights by the same rule, every product $w_i x_i$ still appears in the sum, only in a different order. The sum does not change:

$$
\begin{aligned}
\sum_{i=1}^{n} w_i \, x_i
&= \sum_{i=1}^{n}
  w_{\pi(i)} \, x_{\pi(i)}
\end{aligned}
$$

Here $x_i$ is input $i$, $w_i$ is its weight, $n$ is the number of inputs, and $\pi$ is the shuffle: it sends position $i$ to position $\pi(i)$ (a permutation, not the number 3.14...). Both sides contain the same $n$ products, just added in a different order.

So for every network trained on the plain images, there is another network, with its first-layer weights shuffled by the same rule, that is equally good on the shuffled images. Training finds it just as easily, provided the starting weights are drawn at random in the same way for every input, as is usual. Individual runs still differ by chance.

This breaks if a different shuffle is used for each image, or if the training images are shuffled but the test images are not.

The conclusion: "ignores the spatial relationship" means that nothing in the layer's design depends on where a pixel sits in the image.

## The fix: small patches, the same weights everywhere

One idea fixes both limits. It has two parts.

**Local connectivity** (also called **sparse connections**): each output is joined to only a small patch of the image, such as 3 by 3 pixels, instead of the whole image. This exploits locality, because nearby pixels are the ones most strongly related.

**Parameter sharing**: the same few weights are used at every position in the image.

Both are [worked through with numbers in the next post](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/#where-the-saving-in-weights-comes-from).

```figure
patch
Left, fully connected: each neuron sees all 36 pixels, 576 weights for 16 neurons. Right, 3 by 3 patches: each output sees 9 pixels, all 16 outputs share the same 9 weights.
```

On a 6 by 6 image, 16 fully connected neurons each see all 36 pixels, giving $16 \times 36 = 576$ weights. With 3 by 3 patches, a window fits in 4 positions across and 4 positions down, so there are still 16 outputs, but each sees only 9 pixels, and all 16 share the same 9 weights.

An important detail: the kernel is not a tile. It is not a $224 \times 224$ image cut into $32 \times 32$ blocks, each visited once. The kernel is small, a few pixels across, and it moves to every position, usually one pixel at a time, so [neighbouring positions overlap](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/). The dashed square in the figure is the next position of the same window, shifted one pixel to the right.

The number of outputs still grows with the image, one per position. But the number of weights in the convolution layer does not.

### Who designs the features

Before CNNs, an image classifier was usually built in two parts. First, features designed by hand: a histogram of the colours, or patterns like [light and dark rectangles](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/#kernels-as-patterns-finding-a-face). Second, a classifier trained on those features, such as a support vector machine (SVM) or a shallow network. Training could improve only the classifier.

```figure
handmade
Top, the hand-made pipeline: image, hand-designed features, then a trained classifier. Bottom, a CNN: image into one network that learns features and classifier together. The highlighted boxes are the parts that training changes.
```

In a CNN, the kernel values are weights, trained along with the rest of the network. One network learns both the features and the decision.

## Symbols

| Symbol | How to say it |
|---|---|
| $I(r, c)$ | "I of r, c": intensity at row $r$, column $c$ |
| $x_i$, $w_i$ | "x i", "w i": input $i$ and its weight |
| $n$ | "n": the number of inputs |
| $\sum$ | "sum of": add the terms for every $i$ from 1 to $n$ |
| $\pi(i)$ | "pi of i": the place that the shuffle sends position $i$ to |

## What to remember

- An image is a grid of numbers. Its shape is height by width by channels. Grayscale has 1 channel, colour has 3 (red, green, blue). With 8 bits per value: 0 is black, 255 is white, and values are often scaled to 0 to 1. $I(r, c)$ is the intensity at row $r$, column $c$. The shape of a simple grayscale image, like a handwritten 8, can be read straight from the numbers. The raw grid is the image itself, not a feature map.
- Classification gives one label per image. Object recognition gives a bounding box, a label, and a confidence score per object.
- A fully connected layer needs one weight per input value per neuron. For a $224 \times 224 \times 3$ image, that is 150,528 weights for one neuron and 150,529,000 parameters for a layer of 1,000. It is slow, memory-heavy, and overfits easily.
- A fully connected layer ignores locality. Neighbouring pixels become separate, unrelated inputs. If you shuffle every image's pixels by one fixed rule, the network learns just as well as before.
- The semantic gap is the distance between the raw numbers and what the image means to a person.
- The fix is local connectivity (sparse connections) and parameter sharing. With these, the weights of a convolution layer do not depend on the image's height and width. A CNN also learns its own features, while older classifiers relied on hand-designed ones.

## Test yourself

1. A grayscale image is 28 by 28. How many input values? How many parameters in a fully connected layer of 100 neurons on it? Answer both for a 50 by 50 grayscale image too.

2. A colour image is 64 pixels tall and 64 pixels wide. What is its shape? How many numbers does it contain? What is the range of each value in 8 bits?

3. Which task is each of these, and what does the output give? (a) Does this chest X-ray show a fracture? (b) Mark every car in a street photo. (c) A bird, a flower, or an elephant?

4. A grayscale image is 100 pixels wide. It is flattened row by row, counting from 1. What is the input number of pixel (5, 7)? Of the pixel directly below it? What does this tell you about how the layer sees them?

5. Every image, training and test, is shuffled by the same fixed rule. What accuracy can a fully connected network reach? What about a person?

6. A network for $32 \times 32 \times 3$ images has layer sizes $3{,}072 \to 500 \to 10$. How many parameters in total? (The rule is in [the 2-3-2-1 network](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/).)

7. From memory, sketch a 6 by 6 image read by fully connected neurons and by 3 by 3 patches. Write the two weight counts underneath.

> **Answers.**
>
> 1. $28 \times 28 = 784$ values. Parameters: $784 \times 100 + 100 = 78{,}500$ (78,400 weights, 100 biases). For 50 by 50: 2,500 values, $2{,}500 \times 100 + 100 = 250{,}100$.
>
> 2. $64 \times 64 \times 3$. That is 12,288 numbers. Each ranges from 0 to 255, because $2^8 = 256$ possible values.
>
> 3. (a) Classification, two classes. One output neuron with a sigmoid gives the probability of a fracture. (b) Object recognition. A bounding box per car, the label "car", and a confidence score. (c) Classification, three classes. Three output neurons with a softmax.
>
> 4. $(5 - 1) \times 100 + 7 = 407$. The pixel below is (6, 7): $(6 - 1) \times 100 + 7 = 507$, which is 100 places away. To the layer, they are two unrelated inputs with two independent weights. Nothing in the layer says they touch.
>
> 5. The network can reach the same accuracy as without the shuffle: inputs and weights shuffled by the same rule produce the same weighted sums. A person does far worse, because the visible shapes are gone.
>
> 6. First layer:
>
> $$
> \begin{aligned}
> &3{,}072 \times 500 + 500 \\
> &= 1{,}536{,}500
> \end{aligned}
> $$
>
> Output layer:
>
> $$
> \begin{aligned}
> &500 \times 10 + 10 \\
> &= 5{,}010
> \end{aligned}
> $$
>
> Total: $1{,}536{,}500 + 5{,}010 = 1{,}541{,}510$. Over 99% of the parameters are in the first layer.
>
> 7. Fully connected: 16 neurons, each joined to all 36 pixels, $16 \times 36 = 576$ weights. Patches: a 3 by 3 window at each of 16 positions, the same 9 weights.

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
