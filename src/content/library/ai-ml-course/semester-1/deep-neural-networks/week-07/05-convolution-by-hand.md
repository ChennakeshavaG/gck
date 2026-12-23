---
title: "Convolution by hand: a kernel, its feature map, and why it needs so few weights"
date: 2026-12-13
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "The arithmetic of convolution on a 5 by 5 image, the size of the feature map, and how local connectivity and parameter sharing cut hundreds of weights to a handful."
---

A [fully connected layer on an image](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/) gives every pixel its own weight into every neuron, and treats neighbouring pixels as unrelated inputs. Convolution answers both problems: one small grid of weights reads a few neighbouring pixels at a time, and the same grid is used again at every position in the image.

This post works through the arithmetic in full on a 5 by 5 image, then counts the weights.

A quick reminder of the terms from [the tour of network types](/library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/). A **kernel**, also called a **filter**, is a small grid of weights. The **stride** is the fixed step by which it moves across the image. At each position, each weight is multiplied by the pixel under it (**element-wise multiplication**), and the products are added into one number. The **feature map** is the grid of these numbers, laid out in the same order as the positions. The whole operation, the sliding, multiplying and adding, is called **convolution**.

## A 1 by 3 kernel on a 5 by 5 image

The image is 5 by 5, one channel. Each number is an [intensity](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/), how bright that pixel is. Here 10 means bright and 0 means dark. Every row of the image is the same: 10, 10, 10, 0, 0. The left three columns are bright and the right two are dark.

The kernel is a single row of three weights: $[0, 1, -1]$. The stride is 1. Pixels and rows are counted from 1 throughout this post; code, and [the later post that works a 3 by 3 kernel](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/), count them from 0.

When the kernel sits on a window of three pixels $a, b, c$, it computes:

$$
\begin{aligned}
&0 \cdot a + 1 \cdot b \\
&\quad + (-1) \cdot c \\
&= b - c
\end{aligned}
$$

The output is the middle pixel minus the pixel to its right.

Before looking at the figure below, try these two: what does the kernel give on the first window of row 1, pixels 1 to 3? And what does it give one pixel further right, on pixels 2 to 4?

```figure
steps
The kernel slides along row 1 in three positions, one pixel further right each time, filling the first row of the feature map to 0, 10, 0.
```

Row 1 in full:

| Window | Pixels | Output |
|--------|--------|--------|
| 1 to 3 | 10, 10, 10 | $10 - 10 = 0$ |
| 2 to 4 | 10, 10, 0 | $10 - 0 = 10$ |
| 3 to 5 | 10, 0, 0 | $0 - 0 = 0$ |

Written out with every weight visible: $0 \times 10 + 1 \times 10 - 1 \times 10 = 0$. Then $0 \times 10 + 1 \times 10 - 1 \times 0 = 10$. Then $0 \times 10 + 1 \times 0 - 1 \times 0 = 0$.

A row of five pixels has room for three windows of width three. The kernel is one row tall, so it also visits each of the five rows. All rows of the image are alike, so every row gives 0, 10, 0. The result is a 5 by 3 feature map (5 rows, 3 columns).

```figure
edge
The image with its bright-dark boundary marked, and the full 5 by 3 feature map below it. The column of 10s sits under the last bright column, right at the edge.
```

### What the numbers mean

Where the middle pixel and its right neighbour have equal brightness, $b - c = 0$: the kernel produces zero in flat areas. The value 10 appears only where the middle pixel is bright and the one to its right is dark, right at the boundary.

An **edge**, in image processing, is a boundary between bright and dark. This one runs from top to bottom, so $[0, 1, -1]$ acts as a **vertical edge detector**. On an image of flat areas its feature map is zero everywhere except where brightness changes from left to right.

A reversed edge, dark on the left and bright on the right, gives $0 - 10 = -10$. The sign says which side is bright.

The same three weights arranged as one column, 3 by 1 instead of 1 by 3, would find horizontal edges.

### What deep learning calls convolution

In mathematics and signal processing, convolution flips the kernel before sliding it. The unflipped version is called **cross-correlation**. Deep learning does not flip, but still calls the operation convolution. Nothing is lost, because the kernel is learned: the learned kernel simply comes out flipped compared with the one that true convolution would have learned.

## How big the feature map is

Along one direction, if the image is $n$ pixels wide, the kernel is $k$ wide, the stride is 1, and the kernel stays wholly inside the image (no padding), the number of positions is:

$$
n - k + 1
$$

The kernel's left edge can start at pixel 1, pixel 2, and so on up to pixel $n - k + 1$, where its right edge lands on the last pixel.

Width and height are counted separately. In the worked example: $5 - 3 + 1 = 3$ columns and $5 - 1 + 1 = 5$ rows. A 3 by 3 kernel on a 224 by 224 image gives $224 - 3 + 1 = 222$, so 222 by 222.

With stride $s$, the kernel jumps $s$ pixels at a time. The number of positions becomes:

$$
\left\lfloor \frac{n - k}{s} \right\rfloor + 1
$$

The symbol $\lfloor \cdot \rfloor$ is the floor: round down to a whole number. Take $n = 8$, $k = 3$, $s = 2$:

$$
\left\lfloor \frac{8 - 3}{2} \right\rfloor + 1
= 2 + 1 = 3
$$

A fourth position would start at pixel 7 and run past the edge, which is why the formula rounds down.

Setting $s = 1$ gives $\lfloor (n - k)/1 \rfloor + 1 = n - k + 1$, the same as before.

Both formulas assume the kernel is no larger than the image, stays inside it, and no padding is used.

```figure
size
A row of 8 pixels with a kernel 3 wide. At stride 1 the kernel fits in 6 positions. At stride 2 it fits in 3, starting at pixels 1, 3 and 5. Pixel 8 is never covered.
```

**Padding** adds a border of zeros around the image. The kernel can then sit partly over the edges, and the feature map can keep the image's size. A later post works through stride and padding together, with [one formula for both](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/).

### Try the demo

The demo below shows a small image at the top with the feature map under it, each map value drawn under the middle of the window that made it. A line at the bottom spells out the multiply-and-add for the current position.

It offers the 5 by 5 image from above and an 8 by 8 image with a diagonal edge, bright at the lower left. For kernels it offers $[0, 1, -1]$, a 3 by 3 vertical edge kernel (every row $1, 0, -1$), and a 3 by 3 horizontal edge kernel (rows $1, 1, 1$ / $0, 0, 0$ / $-1, -1, -1$, top row minus bottom row). Buttons let you pick an image and a kernel, step forward or back, or show all values at once. You can also tap a pixel or a map cell to jump there, or drag the outlined window.

Before trying it, think about these:

- Step through the worked example and compare with the three panels above.
- With the 5 by 5 image and the horizontal kernel, what will the feature map hold?
- On the 8 by 8 image, try each kernel in turn: which of them mark the diagonal?

```js canvas title="Slide a kernel over an image" size=340x596 hide-code
// A kernel sliding over a small image. The image is drawn on top and
// the feature map under it, each map value under the middle of the
// window that made it. Step and Back move the window one position;
// "all" fills the whole map. Tap a pixel or a map cell to jump there,
// or drag the outlined window. The line at the bottom shows the
// multiply-and-add for the current position.
var IMAGES = [
  { name: '5 by 5, as worked above', n: 5, at: function (r, c) { return c < 3 ? 10 : 0; } },
  { name: '8 by 8, a diagonal edge', n: 8, at: function (r, c) { return c <= r ? 10 : 0; } }
];
var KERNELS = [
  { name: '1 by 3: 0 1 −1', k: [[0, 1, -1]] },
  { name: '3 by 3 vertical edge', k: [[1, 0, -1], [1, 0, -1], [1, 0, -1]] },
  { name: '3 by 3 horizontal edge', k: [[1, 1, 1], [0, 0, 0], [-1, -1, -1]] }
];
// Colours chosen for the dark canvas.
var TEXT = '#e6e6ee', DIM = '#8a8fa3', GRID = '#4a4e5c';
var BRIGHT = '#c9ccd6', DARK = '#1d1f27', POS = '#7895d8', NEG = '#f2a65a', WIN = '#f4d35e';
// Layout, in canvas units: image from y = 48, map from y = 272,
// the sum lines from y = 488, one row of buttons at the bottom.
var IMG_Y = 48, MAP_Y = 272, SUM_Y = 488;
var BY = 540, BH = 50, BW = 60, BX = [8, 74, 140, 206, 272];
var LABELS = ['image', 'kernel', 'back', 'step', 'all'];
var imgIndex = 0, kerIndex = 0, pos = 0;

// Everything that depends on the chosen image and kernel.
function setup() {
  var im = IMAGES[imgIndex], ker = KERNELS[kerIndex].k;
  var n = im.n, kh = ker.length, kw = ker[0].length;
  var c = n === 5 ? 36 : 24;              // cell size
  var x0 = Math.round((w - n * c) / 2);
  return {
    n: n, c: c, x0: x0, kh: kh, kw: kw, ker: ker, im: im,
    rows: n - kh + 1, cols: n - kw + 1,
    // a map cell sits under the middle of its window
    mx0: x0 + c * (kw - 1) / 2, my0: MAP_Y
  };
}
// The value of the map at window (r, c): multiply and add.
function value(s, r, c) {
  var sum = 0;
  for (var i = 0; i < s.kh; i++)
    for (var j = 0; j < s.kw; j++) sum += s.ker[i][j] * s.im.at(r + i, c + j);
  return sum;
}
function minus(v) { return v < 0 ? '−' + (-v) : String(v); }
// The multiply-and-add as text, one line per kernel row.
function sumLines(s, r, c) {
  var lines = [], first = true;
  for (var i = 0; i < s.kh; i++) {
    var line = '';
    for (var j = 0; j < s.kw; j++) {
      var wgt = s.ker[i][j], px = s.im.at(r + i, c + j);
      var term = Math.abs(wgt) + '×' + px;
      if (first) { line += (wgt < 0 ? '−' : '') + term; first = false; }
      else if (j === 0) line += (wgt < 0 ? '− ' : '+ ') + term;
      else line += (wgt < 0 ? ' − ' : ' + ') + term;
    }
    lines.push(line);
  }
  lines[lines.length - 1] += ' = ' + minus(value(s, r, c));
  return lines;
}
function draw() {
  var s = setup();
  var total = s.rows * s.cols;
  if (pos > total - 1) pos = total - 1;
  var pr = Math.floor(pos / s.cols), pc = pos % s.cols;
  ctx.clearRect(0, 0, w, h);
  ctx.textBaseline = 'middle';
  ctx.font = '13px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  ctx.fillText('image: ' + s.im.name, 8, 14);
  ctx.fillText('kernel: ' + KERNELS[kerIndex].name, 8, 32);
  // The image: bright pixels light, dark pixels dark, value in each.
  var r, c;
  for (r = 0; r < s.n; r++) {
    for (c = 0; c < s.n; c++) {
      var v = s.im.at(r, c), x = s.x0 + c * s.c, y = IMG_Y + r * s.c;
      ctx.fillStyle = v ? BRIGHT : DARK;
      ctx.fillRect(x, y, s.c, s.c);
      ctx.strokeStyle = GRID; ctx.lineWidth = 1;
      ctx.strokeRect(x + 0.5, y + 0.5, s.c - 1, s.c - 1);
      ctx.fillStyle = v ? DARK : DIM;
      ctx.font = '12px monospace'; ctx.textAlign = 'center';
      ctx.fillText(String(v), x + s.c / 2, y + s.c / 2 + 1);
    }
  }
  // The window at the current position.
  ctx.strokeStyle = WIN; ctx.lineWidth = 3;
  ctx.strokeRect(s.x0 + pc * s.c + 1.5, IMG_Y + pr * s.c + 1.5, s.kw * s.c - 3, s.kh * s.c - 3);
  // The map: computed cells coloured by sign, the rest empty.
  ctx.font = '13px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  ctx.fillText('feature map, ' + s.rows + ' by ' + s.cols + ': position ' + (pos + 1) + ' of ' + total, 8, MAP_Y - 14);
  for (r = 0; r < s.rows; r++) {
    for (c = 0; c < s.cols; c++) {
      var k = r * s.cols + c, mx = s.mx0 + c * s.c, my = s.my0 + r * s.c;
      ctx.strokeStyle = GRID; ctx.lineWidth = 1;
      ctx.strokeRect(mx + 0.5, my + 0.5, s.c - 1, s.c - 1);
      if (k > pos) continue;
      var mv = value(s, r, c);
      if (mv !== 0) {
        ctx.globalAlpha = Math.max(0.3, Math.min(1, Math.abs(mv) / 30));
        ctx.fillStyle = mv > 0 ? POS : NEG;
        ctx.fillRect(mx + 1, my + 1, s.c - 2, s.c - 2);
        ctx.globalAlpha = 1;
      }
      ctx.fillStyle = TEXT; ctx.font = '12px monospace'; ctx.textAlign = 'center';
      ctx.fillText(minus(mv), mx + s.c / 2, my + s.c / 2 + 1);
    }
  }
  ctx.strokeStyle = WIN; ctx.lineWidth = 3;
  ctx.strokeRect(s.mx0 + pc * s.c + 1.5, s.my0 + pr * s.c + 1.5, s.c - 3, s.c - 3);
  // The multiply-and-add for this position.
  var lines = sumLines(s, pr, pc);
  ctx.font = '13px monospace'; ctx.textAlign = 'left'; ctx.fillStyle = TEXT;
  for (var i = 0; i < lines.length; i++) ctx.fillText(lines[i], 8, SUM_Y + 18 * i);
  // The buttons.
  for (i = 0; i < 5; i++) {
    ctx.strokeStyle = DIM; ctx.lineWidth = 2;
    ctx.strokeRect(BX[i] + 1, BY + 1, BW - 2, BH - 2);
    ctx.fillStyle = TEXT; ctx.textAlign = 'center';
    ctx.fillText(LABELS[i], BX[i] + BW / 2, BY + BH / 2 + 1);
  }
}
function act(b) {
  var s = setup(), total = s.rows * s.cols;
  if (b === 0) { imgIndex = (imgIndex + 1) % IMAGES.length; pos = 0; }
  if (b === 1) { kerIndex = (kerIndex + 1) % KERNELS.length; pos = 0; }
  if (b === 2) pos = Math.max(0, pos - 1);
  if (b === 3) pos = Math.min(total - 1, pos + 1);
  if (b === 4) pos = total - 1;
  draw();
}
// Pointer position in canvas units, for mouse and touch.
function getPos(e) {
  var rect = canvas.getBoundingClientRect();
  var t = e.changedTouches ? e.changedTouches[0] : e;
  return { x: (t.clientX - rect.left) * (w / rect.width), y: (t.clientY - rect.top) * (h / rect.height) };
}
function buttonAt(p) {
  if (p.y < BY || p.y > BY + BH) return -1;
  for (var i = 0; i < 5; i++) if (p.x >= BX[i] && p.x <= BX[i] + BW) return i;
  return -1;
}
// The window position for a point on the image (window centred on the
// point, kept inside) or on the map (that cell), or -1.
function posAt(p) {
  var s = setup(), r, c;
  if (p.x >= s.x0 && p.x < s.x0 + s.n * s.c && p.y >= IMG_Y && p.y < IMG_Y + s.n * s.c) {
    r = Math.floor((p.y - IMG_Y) / s.c) - Math.floor(s.kh / 2);
    c = Math.floor((p.x - s.x0) / s.c) - Math.floor(s.kw / 2);
  } else if (p.x >= s.mx0 && p.x < s.mx0 + s.cols * s.c && p.y >= s.my0 && p.y < s.my0 + s.rows * s.c) {
    r = Math.floor((p.y - s.my0) / s.c);
    c = Math.floor((p.x - s.mx0) / s.c);
  } else return -1;
  r = Math.max(0, Math.min(s.rows - 1, r));
  c = Math.max(0, Math.min(s.cols - 1, c));
  return r * s.cols + c;
}
// True when the point is inside the current window on the image.
function onWindow(p) {
  var s = setup(), pr = Math.floor(pos / s.cols), pc = pos % s.cols;
  var x = s.x0 + pc * s.c, y = IMG_Y + pr * s.c;
  return p.x >= x && p.x <= x + s.kw * s.c && p.y >= y && p.y <= y + s.kh * s.c;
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

A few things to notice. With the 5 by 5 image and the horizontal edge kernel the map is all zeros, because nothing changes from one row to the next. On the 8 by 8 image, both the 1 by 3 kernel and the 3 by 3 vertical edge kernel mark the diagonal with positive values. The horizontal edge kernel marks it too, but with negative values: in a window on the diagonal, the lower row holds more bright pixels than the upper row. A diagonal edge is partly vertical and partly horizontal, so all three kernels respond to it.

For the sizes on the 8 by 8 image: the 1 by 3 kernel gives $8 - 1 + 1 = 8$ rows and $8 - 3 + 1 = 6$ columns. The 3 by 3 kernel gives 6 by 6.

For [a 3 by 3 kernel worked in full](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/), value by value, with ReLU and pooling, see the later post.

## Where the saving in weights comes from

A common explanation is that the kernel saves weights by squeezing the image: three pixels in, one number out, 5 by 5 to 5 by 3. The map is indeed smaller, but the saving in this layer's own weights does not come from that.

Compare: one row of five pixels turned into three outputs, two ways.

```figure
share
Fully connected, 15 lines, each with its own weight. Convolution, each output joined only to the three pixels above it, with all outputs sharing the same three weights.
```

Two ideas work together.

**Local connectivity**: each output is connected only to a small patch of neighbouring pixels, here three. This rests on the idea of [locality](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/), that neighbouring pixels belong together.

**Parameter sharing**: every output uses the same weights, the kernel's. A kernel that finds an edge at the top left finds it anywhere else in the image. There is no need to learn the same pattern again for each position.

On the whole 5 by 5 image, with 15 outputs, counting weights only:

| Layer | Weights |
|-------|---------|
| Fully connected | $25 \times 15 = 375$ |
| Local only | $15 \times 3 = 45$ |
| Local and shared | 3 |

With one bias for the kernel, the convolution layer has 4 parameters in total. Local connectivity divides the count by about 8 ($375 / 45 = 8.3$), and sharing divides it by another 15.

Sharing makes the parameter count independent of the image's height and width. With the same kernel size, the same number of channels, and the same number of kernels, a bigger image adds no weights.

Here is the proof that the smaller feature map is not the reason for the saving: pad the image with one column of zeros on the left and one on the right. The map is now 5 by 5, the same size as the image, and the layer still has only 3 weights.

In code, a fully connected layer is like writing a separate function with its own constants for every output. Convolution is one small function called on every window.

The smaller map does help later, as a second and smaller effect. A CNN usually ends with [fully connected layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/), and fewer numbers reaching them means fewer weights there. Most of that shrinking usually comes from **pooling**, a step that keeps one number per small block of the map ([same post](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/)), not from the convolution itself.

## Who chooses the kernel

The kernel $[0, 1, -1]$ was chosen by hand for this post. In a real network, who decides the filter?

The shape is chosen by the person building the network: kernel size, the number of kernels in a layer, and the stride. These are [hyperparameters](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/), settings fixed before training. Rules of thumb exist, such as using [small kernels in the early layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/).

The values inside the kernel are weights, learned in training like any other. [Backpropagation](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/) computes how the loss changes with each weight, and gradient descent adjusts them.

Nobody tells a network to look for vertical edges. Networks trained on photos usually end up with many first-layer kernels that respond to edges, as $[0, 1, -1]$ does, because edges help with most tasks on photos.

For a step-by-step account, see [how a CNN learns its kernels](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/07-how-a-cnn-learns-its-kernels/).

## Kernels as patterns: finding a face

A kernel gives a large output where the patch of the image under it looks like the kernel's own pattern: bright where its weights are positive, dark where they are negative. This holds when the patches compared have similar brightness and contrast. (If the weights do not add to zero, a brighter patch alone also changes the output, even without a matching pattern.)

A face has patterns in fixed places. The eyes are darker than the cheeks below them, and darker than the bridge of the nose between them. Filters made of dark and light rectangles can pick these up. The dark part has weights $-1$, so the pixels under it are subtracted. The light part has weights $+1$, so they are added. The output is large where the area under the light part is brighter than the area under the dark part.

```figure
faces
Left, a face in a bounding box with a 2 by 1 filter over the eyes and cheeks. Right, three filters of dark and light rectangles for different facial patterns.
```

The 2 by 1 filter, $-1$ over $+1$, gives a large output across the eyes: its dark half sits on the darker eyes, its light half on the brighter cheeks. On an evenly bright patch the two halves cancel and the output is about zero.

The 1 by 3 filter, $-1, +1, -1$, has two dark parts and one light part. With equal widths, an evenly bright patch gives a negative value, not zero. But the output is still largest where the middle is bright and the sides are dark, matching the nose bridge between the eyes.

Each filter covers a different part of the face. A face is found where many of them respond together. The detector then draws a [bounding box](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/), the rectangle around the detected object.

These rectangle filters are called **Haar-like features**, from the Viola-Jones face detector of 2001, an early detector fast enough to find faces in live video. They are the same kind of kernel as $[0, 1, -1]$: each one compares the brightness of neighbouring areas. The difference from a CNN is that Haar-like features are designed by hand, while a CNN learns its own.

**Face recognition** goes one step further. It identifies whose face it is, by comparing it with stored faces. A phone's face lock compares it with the stored face of the owner, which is why it rejects another person's face. This is not the same as [object recognition](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/): that says what kind of object is in each box, such as "person", not which person.

## Colour images and many kernels

A colour image has three [channels](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/), red, green and blue, each a grid of the same size. A kernel on a colour image covers all three channels: a 3 by 3 filter is really $3 \times 3 \times 3$, with $27$ weights, nine per channel.

At each position, the 27 products are added together, plus the filter's one bias, to give a single number. So one filter gives one feature map, however many channels the input has.

```figure
filters
A 3 by 3 by 3 filter reaching through the R, G, B grids, summed to one value of one feature map. Below, 64 filters give 64 feature maps, with 1,792 parameters in total.
```

A layer of 64 such filters has:

$$
\begin{aligned}
&(3 \times 3 \times 3 + 1) \\
&\quad \times 64 \\
&= 28 \times 64 = 1{,}792
\end{aligned}
$$

The first $3 \times 3$ is the kernel size. The third 3 is the number of channels. The 1 is each filter's bias. And 64 is the number of filters.

One fully connected layer of 1,000 neurons on a 224 by 224 colour image would need [150,529,000 parameters](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/), about 84,000 times as many. And 1,792 does not depend on the image's height and width.

A natural question: one filter already slides over the whole image, so what are 64 for? Each of the 64 slides over the whole image, not over a part of it. Each has its own 27 weights and bias, so each can learn a different pattern: vertical edges, horizontal edges, a patch of a certain colour. Each gives its own feature map, so the layer produces 64 feature maps.

On a $224 \times 224 \times 3$ input with stride 1 and no padding, the output is $222 \times 222 \times 64$. A GPU can compute the 64 maps at the same time, which is a bonus for speed, but speed is not the reason for having 64 filters. The reason is 64 patterns.

The next convolution layer reads those 64 maps as 64 channels. Each of its 3 by 3 filters has $3 \times 3 \times 64 = 576$ weights. For the full arithmetic, see [convolution across channels](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/).

## Neighbours in other kinds of data

Convolution works on images because neighbouring pixels are related. Does it suit other kinds of data, such as text?

A **document-word matrix** has one row per document and one column per word, with a 1 where the word appears. Five documents and four words, made up for illustration:

```text
     cricket film movie soccer
D1      1      0     0     0
D2      0      0     0     0
D3      0      1     1     1
D4      0      0     0     1
D5      0      1     1     0
```

Real collections have tens of thousands of words, and each document uses only a few. Almost every cell is zero: [sparse](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/09-what-real-data-looks-like/) data, which usually has to be made smaller.

**TF-IDF** (term frequency and inverse document frequency) is a common variant that puts weights in place of the 1s. A word gets a high weight when it is frequent in one document and rare in the others.

Convolution is the wrong tool for this matrix. The columns side by side are not related; they could be sorted in any order and the data would say the same thing. A kernel sliding along the columns would add up words that only happen to sit together in the alphabet or by accident. Reducing the size of this matrix is a different problem: reducing the number of dimensions.

An **embedding** turns each word into a list of numbers, a vector. Related words get similar vectors. This is how natural language processing (NLP) captures relations between words. The idea behind embeddings is the **distributional hypothesis**: words that appear in similar contexts tend to have similar meanings. "Film" and "movie" get close vectors; "see" and "watch" do too. Closeness is often measured with [cosine similarity](/library/ai-ml-course/semester-1/mathematical-foundation-to-machine-learning/week-03/04-angles-and-orthogonality/). Embeddings are taught later, in the NLP subject.

Once each word is a vector, a sentence has neighbours in a fixed order, and convolution fits.

```figure
sentence
The sentence "the film was not very good" as six word vectors, with a kernel three words wide covering "not very good" and producing one of four outputs.
```

The sentence "the film was not very good" has six words, each represented by a column of four numbers (its vector). A kernel three words wide slides over the sentence. It spans all four numbers of each word, so it reads the full vectors of three consecutive words at a time. The kernel fits in $6 - 3 + 1 = 4$ places, giving 4 outputs.

A kernel three words wide can learn to respond to a negation followed by praise, a pattern that no single word shows.

Sound works the same way: a recording is a row of measurements over time, and a kernel slides along it.

The condition is general. Convolution suits data where neighbours, in an order that means something, belong together. It does not suit columns without a meaningful order.

## Symbols

| Symbol | How to say it, and what it means |
|--------|----------------------------------|
| $a, b, c$ | "a, b, c": the three pixels under the kernel, left to right |
| $n$ | "n": the image's size in pixels along one direction |
| $k$ | "k": the kernel's size along the same direction |
| $s$ | "s": the stride, how many pixels the kernel moves each time |
| $\lfloor x \rfloor$ | "floor of x": $x$ rounded down to a whole number |

## What to remember

- A kernel (filter) is a small grid of weights. At each position, multiply by the pixels under it and add. The grid of results is the feature map.
- $[0, 1, -1]$ computes the middle pixel minus its right neighbour. Zero on flat areas, large at a vertical edge. The sign says which side is bright.
- With no padding: $n - k + 1$ positions per direction at stride 1, $\lfloor (n - k)/s \rfloor + 1$ at stride $s$.
- The saving in weights comes from local connectivity (a small patch per output) and parameter sharing (the same kernel at every position), not from the smaller map.
- The designer chooses kernel size, number of kernels, and stride. Training learns the values inside.
- A colour image has three channels. A 3 by 3 filter is $3 \times 3 \times 3$, one map per filter. 64 filters: $(27 + 1) \times 64 = 1{,}792$ parameters, 64 maps, each filter free to learn its own pattern.
- Convolution fits data whose neighbours, in a meaningful order, belong together: images, sentences as word vectors, sound. Not columns without an order.

## Test yourself

1. Kernel $[0, 1, -1]$, stride 1, on the row 0, 0, 10, 10, 10. What are the three outputs? What does the sign of the non-zero one say?

2. A 28 by 28 grayscale image, 5 by 5 kernel, stride 1, no padding: what is the size of the feature map? Then: a 9 by 9 image, 3 by 3 kernel, stride 2, no padding?

3. Count the parameters, biases included: 32 filters of 5 by 5 on a colour image? Then: 128 filters of 3 by 3 reading the 64 feature maps of the 1,792-parameter layer?

4. Which of these suit convolution, and why? (a) A year of hourly temperatures. (b) A table of customers with columns for age, income, and city. (c) A document-word matrix.

5. What is wrong with this statement? "A layer has 64 filters so that each filter can cover one sixty-fourth of the image, which makes it 64 times faster."

6. Draw from memory the two ways of joining five pixels to three outputs: fully connected and by convolution. Count the weights and mark which lines share a weight.

7. The [6 by 6 image](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/) from the images-as-numbers post, 3 by 3 kernel, stride 1, no padding. What is the size of the feature map? How many weights with local connectivity only? With sharing as well? Compare with the 576 weights of the fully connected layer there.

> **Answers.**
>
> 1. Windows: 0, 0, 10 / 0, 10, 10 / 10, 10, 10. Outputs: $0 - 10 = -10$, $10 - 10 = 0$, $10 - 10 = 0$. The $-10$ means dark on the left, bright on the right. The worked example, bright on the left, gave $+10$.
>
> 2. $28 - 5 + 1 = 24$, so 24 by 24. For the second:
>
> $$
> \left\lfloor \frac{9 - 3}{2} \right\rfloor + 1
> = 3 + 1 = 4
> $$
>
> So 4 by 4.
>
> 3. Each 5 by 5 filter on a colour (3-channel) image: $5 \times 5 \times 3 = 75$ weights plus 1 bias. Total: $(75 + 1) \times 32 = 2{,}432$. Each 3 by 3 filter reads all 64 maps: $3 \times 3 \times 64 + 1 = 577$ parameters. Total: $577 \times 128 = 73{,}856$.
>
> 4. (a) Yes: neighbouring hours are related, in a fixed order, and the kernel slides along time. (b) No: the columns have no meaningful order, and each row is one customer, not a sequence. (c) No: the columns can be in any order, and a kernel would add up unrelated words. The problem there is sparseness, which calls for fewer dimensions, not convolution.
>
> 5. Every filter slides over the whole image, not over one sixty-fourth of it. Each has its own weights and can learn a different pattern. Each gives its own feature map, so there are 64 maps. A GPU can compute them at the same time, but speed is not the reason for having 64 filters.
>
> 6. Fully connected: 15 lines, 15 weights, all different. Convolution: 9 lines, 3 weights. The left line of every output shares one weight, the middle lines share another, and the right lines share a third.
>
> 7. $6 - 3 + 1 = 4$, so 4 by 4, 16 outputs. Local connectivity only: 9 weights per output, $16 \times 9 = 144$. With sharing: 9 weights plus 1 bias. The fully connected layer: $16 \times 36 = 576$. Local connectivity divides the count by 4, and sharing by another 16.

## Figures

```html figure=steps
<svg viewBox="0 0 300 344" role="img" aria-label="Top: the 5 by 5 image, every row 10, 10, 10, 0, 0, with row 1 outlined, and the kernel 0, 1, minus 1. Below, three panels slide the kernel along row 1. Window 10, 10, 10 gives 0. Window 10, 10, 0 gives 10. Window 10, 0, 0 gives 0. The feature map row fills to 0, 10, 0.">
<style>.steps-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .steps-hi { fill: var(--muted); fill-opacity: 0.14; stroke: var(--muted); stroke-opacity: 0.6; } .steps-k { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .steps-win { fill: none; stroke: var(--accent); stroke-width: 1.5; } .steps-row { fill: none; stroke: var(--accent); stroke-width: 1.5; } .steps-empty { fill: none; stroke: var(--muted); stroke-opacity: 0.5; stroke-dasharray: 3 2; } .steps-new { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
<defs><marker id="steps-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-text" x="8" y="18">image, 5 by 5</text>
<g data-count="25"><rect class="steps-hi" x="8.5" y="26.5" width="18" height="18" data-item/><rect class="steps-hi" x="26.5" y="26.5" width="18" height="18" data-item/><rect class="steps-hi" x="44.5" y="26.5" width="18" height="18" data-item/><rect class="steps-cell" x="62.5" y="26.5" width="18" height="18" data-item/><rect class="steps-cell" x="80.5" y="26.5" width="18" height="18" data-item/><rect class="steps-hi" x="8.5" y="44.5" width="18" height="18" data-item/><rect class="steps-hi" x="26.5" y="44.5" width="18" height="18" data-item/><rect class="steps-hi" x="44.5" y="44.5" width="18" height="18" data-item/><rect class="steps-cell" x="62.5" y="44.5" width="18" height="18" data-item/><rect class="steps-cell" x="80.5" y="44.5" width="18" height="18" data-item/><rect class="steps-hi" x="8.5" y="62.5" width="18" height="18" data-item/><rect class="steps-hi" x="26.5" y="62.5" width="18" height="18" data-item/><rect class="steps-hi" x="44.5" y="62.5" width="18" height="18" data-item/><rect class="steps-cell" x="62.5" y="62.5" width="18" height="18" data-item/><rect class="steps-cell" x="80.5" y="62.5" width="18" height="18" data-item/><rect class="steps-hi" x="8.5" y="80.5" width="18" height="18" data-item/><rect class="steps-hi" x="26.5" y="80.5" width="18" height="18" data-item/><rect class="steps-hi" x="44.5" y="80.5" width="18" height="18" data-item/><rect class="steps-cell" x="62.5" y="80.5" width="18" height="18" data-item/><rect class="steps-cell" x="80.5" y="80.5" width="18" height="18" data-item/><rect class="steps-hi" x="8.5" y="98.5" width="18" height="18" data-item/><rect class="steps-hi" x="26.5" y="98.5" width="18" height="18" data-item/><rect class="steps-hi" x="44.5" y="98.5" width="18" height="18" data-item/><rect class="steps-cell" x="62.5" y="98.5" width="18" height="18" data-item/><rect class="steps-cell" x="80.5" y="98.5" width="18" height="18" data-item/></g>
<text class="fig-text" x="17.5" y="39.5" text-anchor="middle">10</text>
<text class="fig-text" x="35.5" y="39.5" text-anchor="middle">10</text>
<text class="fig-text" x="53.5" y="39.5" text-anchor="middle">10</text>
<text class="fig-note" x="71.5" y="39.5" text-anchor="middle">0</text>
<text class="fig-note" x="89.5" y="39.5" text-anchor="middle">0</text>
<text class="fig-text" x="17.5" y="57.5" text-anchor="middle">10</text>
<text class="fig-text" x="35.5" y="57.5" text-anchor="middle">10</text>
<text class="fig-text" x="53.5" y="57.5" text-anchor="middle">10</text>
<text class="fig-note" x="71.5" y="57.5" text-anchor="middle">0</text>
<text class="fig-note" x="89.5" y="57.5" text-anchor="middle">0</text>
<text class="fig-text" x="17.5" y="75.5" text-anchor="middle">10</text>
<text class="fig-text" x="35.5" y="75.5" text-anchor="middle">10</text>
<text class="fig-text" x="53.5" y="75.5" text-anchor="middle">10</text>
<text class="fig-note" x="71.5" y="75.5" text-anchor="middle">0</text>
<text class="fig-note" x="89.5" y="75.5" text-anchor="middle">0</text>
<text class="fig-text" x="17.5" y="93.5" text-anchor="middle">10</text>
<text class="fig-text" x="35.5" y="93.5" text-anchor="middle">10</text>
<text class="fig-text" x="53.5" y="93.5" text-anchor="middle">10</text>
<text class="fig-note" x="71.5" y="93.5" text-anchor="middle">0</text>
<text class="fig-note" x="89.5" y="93.5" text-anchor="middle">0</text>
<text class="fig-text" x="17.5" y="111.5" text-anchor="middle">10</text>
<text class="fig-text" x="35.5" y="111.5" text-anchor="middle">10</text>
<text class="fig-text" x="53.5" y="111.5" text-anchor="middle">10</text>
<text class="fig-note" x="71.5" y="111.5" text-anchor="middle">0</text>
<text class="fig-note" x="89.5" y="111.5" text-anchor="middle">0</text>
<rect class="steps-row" x="8.5" y="26.5" width="90" height="18"/>
<text class="fig-text" x="150" y="18">kernel, 1 by 3</text>
<rect class="steps-k" x="150.5" y="26.5" width="28" height="28"/>
<text class="fig-text" x="164.5" y="44.5" text-anchor="middle">0</text>
<rect class="steps-k" x="178.5" y="26.5" width="28" height="28"/>
<text class="fig-text" x="192.5" y="44.5" text-anchor="middle">1</text>
<rect class="steps-k" x="206.5" y="26.5" width="28" height="28"/>
<text class="fig-text" x="220.5" y="44.5" text-anchor="middle">−1</text>
<text class="fig-note" x="150" y="76">stride 1:</text>
<text class="fig-note" x="150" y="90">one pixel per step</text>
<text class="fig-note" x="8" y="138">1. pixels 1 to 3</text>
<rect class="steps-hi" x="8.5" y="146.5" width="28" height="28"/>
<text class="fig-text" x="22.5" y="164.5" text-anchor="middle">10</text>
<rect class="steps-hi" x="36.5" y="146.5" width="28" height="28"/>
<text class="fig-text" x="50.5" y="164.5" text-anchor="middle">10</text>
<rect class="steps-hi" x="64.5" y="146.5" width="28" height="28"/>
<text class="fig-text" x="78.5" y="164.5" text-anchor="middle">10</text>
<rect class="steps-cell" x="92.5" y="146.5" width="28" height="28"/>
<text class="fig-note" x="106.5" y="164.5" text-anchor="middle">0</text>
<rect class="steps-cell" x="120.5" y="146.5" width="28" height="28"/>
<text class="fig-note" x="134.5" y="164.5" text-anchor="middle">0</text>
<rect class="steps-win" x="8.5" y="146.5" width="84" height="28"/>
<path class="fig-line" d="M152 160.5 H204" marker-end="url(#steps-arrow)"/>
<rect class="steps-new" x="208.5" y="146.5" width="28" height="28"/>
<text class="fig-text" x="222.5" y="164.5" text-anchor="middle">0</text>
<rect class="steps-empty" x="236.5" y="146.5" width="28" height="28"/>
<rect class="steps-empty" x="264.5" y="146.5" width="28" height="28"/>
<text class="fig-note" x="8" y="192">0×10 + 1×10 − 1×10 = 0</text>
<text class="fig-note" x="208" y="138">map, row 1</text>
<text class="fig-note" x="8" y="210">2. pixels 2 to 4</text>
<rect class="steps-hi" x="8.5" y="218.5" width="28" height="28"/>
<text class="fig-text" x="22.5" y="236.5" text-anchor="middle">10</text>
<rect class="steps-hi" x="36.5" y="218.5" width="28" height="28"/>
<text class="fig-text" x="50.5" y="236.5" text-anchor="middle">10</text>
<rect class="steps-hi" x="64.5" y="218.5" width="28" height="28"/>
<text class="fig-text" x="78.5" y="236.5" text-anchor="middle">10</text>
<rect class="steps-cell" x="92.5" y="218.5" width="28" height="28"/>
<text class="fig-note" x="106.5" y="236.5" text-anchor="middle">0</text>
<rect class="steps-cell" x="120.5" y="218.5" width="28" height="28"/>
<text class="fig-note" x="134.5" y="236.5" text-anchor="middle">0</text>
<rect class="steps-win" x="36.5" y="218.5" width="84" height="28"/>
<path class="fig-line" d="M152 232.5 H204" marker-end="url(#steps-arrow)"/>
<rect class="steps-cell" x="208.5" y="218.5" width="28" height="28"/>
<text class="fig-note" x="222.5" y="236.5" text-anchor="middle">0</text>
<rect class="steps-new" x="236.5" y="218.5" width="28" height="28"/>
<text class="fig-text" x="250.5" y="236.5" text-anchor="middle">10</text>
<rect class="steps-empty" x="264.5" y="218.5" width="28" height="28"/>
<text class="fig-note" x="8" y="264">0×10 + 1×10 − 1×0 = 10</text>
<text class="fig-note" x="8" y="282">3. pixels 3 to 5</text>
<rect class="steps-hi" x="8.5" y="290.5" width="28" height="28"/>
<text class="fig-text" x="22.5" y="308.5" text-anchor="middle">10</text>
<rect class="steps-hi" x="36.5" y="290.5" width="28" height="28"/>
<text class="fig-text" x="50.5" y="308.5" text-anchor="middle">10</text>
<rect class="steps-hi" x="64.5" y="290.5" width="28" height="28"/>
<text class="fig-text" x="78.5" y="308.5" text-anchor="middle">10</text>
<rect class="steps-cell" x="92.5" y="290.5" width="28" height="28"/>
<text class="fig-note" x="106.5" y="308.5" text-anchor="middle">0</text>
<rect class="steps-cell" x="120.5" y="290.5" width="28" height="28"/>
<text class="fig-note" x="134.5" y="308.5" text-anchor="middle">0</text>
<rect class="steps-win" x="64.5" y="290.5" width="84" height="28"/>
<path class="fig-line" d="M152 304.5 H204" marker-end="url(#steps-arrow)"/>
<rect class="steps-cell" x="208.5" y="290.5" width="28" height="28"/>
<text class="fig-note" x="222.5" y="308.5" text-anchor="middle">0</text>
<rect class="steps-cell" x="236.5" y="290.5" width="28" height="28"/>
<text class="fig-note" x="250.5" y="308.5" text-anchor="middle">10</text>
<rect class="steps-new" x="264.5" y="290.5" width="28" height="28"/>
<text class="fig-text" x="278.5" y="308.5" text-anchor="middle">0</text>
<text class="fig-note" x="8" y="336">0×10 + 1×0 − 1×0 = 0</text>
</svg>
```

```html figure=edge
<svg viewBox="0 0 300 344" role="img" aria-label="The 5 by 5 image, three columns of 10 then two of 0, with the edge marked between columns 3 and 4. Under it the 5 by 3 feature map, each value drawn under the middle of its window: a column of 0, a column of 10, highlighted, and a column of 0. The 10s sit under the last column of 10s, beside the edge.">
<style>.edge-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .edge-hi { fill: var(--muted); fill-opacity: 0.22; stroke: var(--muted); stroke-opacity: 0.6; } .edge-ten { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .edge-line { stroke: var(--accent); stroke-width: 1.5; }</style>
<text class="fig-text" x="164" y="16" text-anchor="middle">edge</text>
<g data-count="25"><rect class="edge-hi" x="80.5" y="28.5" width="28" height="28" data-item/><rect class="edge-hi" x="108.5" y="28.5" width="28" height="28" data-item/><rect class="edge-hi" x="136.5" y="28.5" width="28" height="28" data-item/><rect class="edge-cell" x="164.5" y="28.5" width="28" height="28" data-item/><rect class="edge-cell" x="192.5" y="28.5" width="28" height="28" data-item/><rect class="edge-hi" x="80.5" y="56.5" width="28" height="28" data-item/><rect class="edge-hi" x="108.5" y="56.5" width="28" height="28" data-item/><rect class="edge-hi" x="136.5" y="56.5" width="28" height="28" data-item/><rect class="edge-cell" x="164.5" y="56.5" width="28" height="28" data-item/><rect class="edge-cell" x="192.5" y="56.5" width="28" height="28" data-item/><rect class="edge-hi" x="80.5" y="84.5" width="28" height="28" data-item/><rect class="edge-hi" x="108.5" y="84.5" width="28" height="28" data-item/><rect class="edge-hi" x="136.5" y="84.5" width="28" height="28" data-item/><rect class="edge-cell" x="164.5" y="84.5" width="28" height="28" data-item/><rect class="edge-cell" x="192.5" y="84.5" width="28" height="28" data-item/><rect class="edge-hi" x="80.5" y="112.5" width="28" height="28" data-item/><rect class="edge-hi" x="108.5" y="112.5" width="28" height="28" data-item/><rect class="edge-hi" x="136.5" y="112.5" width="28" height="28" data-item/><rect class="edge-cell" x="164.5" y="112.5" width="28" height="28" data-item/><rect class="edge-cell" x="192.5" y="112.5" width="28" height="28" data-item/><rect class="edge-hi" x="80.5" y="140.5" width="28" height="28" data-item/><rect class="edge-hi" x="108.5" y="140.5" width="28" height="28" data-item/><rect class="edge-hi" x="136.5" y="140.5" width="28" height="28" data-item/><rect class="edge-cell" x="164.5" y="140.5" width="28" height="28" data-item/><rect class="edge-cell" x="192.5" y="140.5" width="28" height="28" data-item/></g>
<text class="fig-text" x="94.5" y="46.5" text-anchor="middle">10</text>
<text class="fig-text" x="122.5" y="46.5" text-anchor="middle">10</text>
<text class="fig-text" x="150.5" y="46.5" text-anchor="middle">10</text>
<text class="fig-note" x="178.5" y="46.5" text-anchor="middle">0</text>
<text class="fig-note" x="206.5" y="46.5" text-anchor="middle">0</text>
<text class="fig-text" x="94.5" y="74.5" text-anchor="middle">10</text>
<text class="fig-text" x="122.5" y="74.5" text-anchor="middle">10</text>
<text class="fig-text" x="150.5" y="74.5" text-anchor="middle">10</text>
<text class="fig-note" x="178.5" y="74.5" text-anchor="middle">0</text>
<text class="fig-note" x="206.5" y="74.5" text-anchor="middle">0</text>
<text class="fig-text" x="94.5" y="102.5" text-anchor="middle">10</text>
<text class="fig-text" x="122.5" y="102.5" text-anchor="middle">10</text>
<text class="fig-text" x="150.5" y="102.5" text-anchor="middle">10</text>
<text class="fig-note" x="178.5" y="102.5" text-anchor="middle">0</text>
<text class="fig-note" x="206.5" y="102.5" text-anchor="middle">0</text>
<text class="fig-text" x="94.5" y="130.5" text-anchor="middle">10</text>
<text class="fig-text" x="122.5" y="130.5" text-anchor="middle">10</text>
<text class="fig-text" x="150.5" y="130.5" text-anchor="middle">10</text>
<text class="fig-note" x="178.5" y="130.5" text-anchor="middle">0</text>
<text class="fig-note" x="206.5" y="130.5" text-anchor="middle">0</text>
<text class="fig-text" x="94.5" y="158.5" text-anchor="middle">10</text>
<text class="fig-text" x="122.5" y="158.5" text-anchor="middle">10</text>
<text class="fig-text" x="150.5" y="158.5" text-anchor="middle">10</text>
<text class="fig-note" x="178.5" y="158.5" text-anchor="middle">0</text>
<text class="fig-note" x="206.5" y="158.5" text-anchor="middle">0</text>
<path class="edge-line" d="M164.5 22 V172"/>
<text class="fig-text" x="8" y="46">image</text>
<text class="fig-note" x="8" y="60">5 by 5</text>
<g data-count="15"><rect class="edge-cell" x="108.5" y="196.5" width="28" height="28" data-item/><rect class="edge-ten" x="136.5" y="196.5" width="28" height="28" data-item/><rect class="edge-cell" x="164.5" y="196.5" width="28" height="28" data-item/><rect class="edge-cell" x="108.5" y="224.5" width="28" height="28" data-item/><rect class="edge-ten" x="136.5" y="224.5" width="28" height="28" data-item/><rect class="edge-cell" x="164.5" y="224.5" width="28" height="28" data-item/><rect class="edge-cell" x="108.5" y="252.5" width="28" height="28" data-item/><rect class="edge-ten" x="136.5" y="252.5" width="28" height="28" data-item/><rect class="edge-cell" x="164.5" y="252.5" width="28" height="28" data-item/><rect class="edge-cell" x="108.5" y="280.5" width="28" height="28" data-item/><rect class="edge-ten" x="136.5" y="280.5" width="28" height="28" data-item/><rect class="edge-cell" x="164.5" y="280.5" width="28" height="28" data-item/><rect class="edge-cell" x="108.5" y="308.5" width="28" height="28" data-item/><rect class="edge-ten" x="136.5" y="308.5" width="28" height="28" data-item/><rect class="edge-cell" x="164.5" y="308.5" width="28" height="28" data-item/></g>
<text class="fig-note" x="122.5" y="214.5" text-anchor="middle">0</text>
<text class="fig-text" x="150.5" y="214.5" text-anchor="middle">10</text>
<text class="fig-note" x="178.5" y="214.5" text-anchor="middle">0</text>
<text class="fig-note" x="122.5" y="242.5" text-anchor="middle">0</text>
<text class="fig-text" x="150.5" y="242.5" text-anchor="middle">10</text>
<text class="fig-note" x="178.5" y="242.5" text-anchor="middle">0</text>
<text class="fig-note" x="122.5" y="270.5" text-anchor="middle">0</text>
<text class="fig-text" x="150.5" y="270.5" text-anchor="middle">10</text>
<text class="fig-note" x="178.5" y="270.5" text-anchor="middle">0</text>
<text class="fig-note" x="122.5" y="298.5" text-anchor="middle">0</text>
<text class="fig-text" x="150.5" y="298.5" text-anchor="middle">10</text>
<text class="fig-note" x="178.5" y="298.5" text-anchor="middle">0</text>
<text class="fig-note" x="122.5" y="326.5" text-anchor="middle">0</text>
<text class="fig-text" x="150.5" y="326.5" text-anchor="middle">10</text>
<text class="fig-note" x="178.5" y="326.5" text-anchor="middle">0</text>
<text class="fig-text" x="8" y="214">feature map</text>
<text class="fig-note" x="8" y="228">5 by 3</text>
</svg>
```

```html figure=size
<svg viewBox="0 0 300 220" role="img" aria-label="Two rows of 8 pixels with a kernel 3 pixels wide. With stride 1 the kernel fits at 6 positions, drawn as 6 brackets, each one pixel further right. With stride 2 it fits at 3 positions, starting at pixels 1, 3 and 5; a fourth would start at pixel 7 and run past the edge, so pixel 8 is never covered.">
<style>.size-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .size-off { fill: none; stroke: var(--muted); stroke-opacity: 0.6; stroke-dasharray: 3 2; } .size-span { fill: none; stroke: var(--accent); stroke-width: 1.5; }</style>
<text class="fig-text" x="8" y="16">stride 1</text>
<text class="fig-note" x="292" y="16" text-anchor="end">6 positions</text>
<path class="size-span" d="M33 32 V28 H117 V32"/>
<path class="size-span" d="M63 39 V35 H147 V39"/>
<path class="size-span" d="M93 46 V42 H177 V46"/>
<path class="size-span" d="M123 53 V49 H207 V53"/>
<path class="size-span" d="M153 60 V56 H237 V60"/>
<path class="size-span" d="M183 67 V63 H267 V67"/>
<g data-count="8"><rect class="size-cell" x="30.5" y="73.5" width="30" height="30" data-item/><rect class="size-cell" x="60.5" y="73.5" width="30" height="30" data-item/><rect class="size-cell" x="90.5" y="73.5" width="30" height="30" data-item/><rect class="size-cell" x="120.5" y="73.5" width="30" height="30" data-item/><rect class="size-cell" x="150.5" y="73.5" width="30" height="30" data-item/><rect class="size-cell" x="180.5" y="73.5" width="30" height="30" data-item/><rect class="size-cell" x="210.5" y="73.5" width="30" height="30" data-item/><rect class="size-cell" x="240.5" y="73.5" width="30" height="30" data-item/></g>
<text class="fig-note" x="45.5" y="93" text-anchor="middle">1</text>
<text class="fig-note" x="75.5" y="93" text-anchor="middle">2</text>
<text class="fig-note" x="105.5" y="93" text-anchor="middle">3</text>
<text class="fig-note" x="135.5" y="93" text-anchor="middle">4</text>
<text class="fig-note" x="165.5" y="93" text-anchor="middle">5</text>
<text class="fig-note" x="195.5" y="93" text-anchor="middle">6</text>
<text class="fig-note" x="225.5" y="93" text-anchor="middle">7</text>
<text class="fig-note" x="255.5" y="93" text-anchor="middle">8</text>
<text class="fig-text" x="8" y="130">stride 2</text>
<text class="fig-note" x="292" y="130" text-anchor="end">3 positions</text>
<path class="size-span" d="M33 146 V142 H117 V146"/>
<path class="size-span" d="M93 153 V149 H177 V153"/>
<path class="size-span" d="M153 160 V156 H237 V160"/>
<g data-count="8"><rect class="size-cell" x="30.5" y="166.5" width="30" height="30" data-item/><rect class="size-cell" x="60.5" y="166.5" width="30" height="30" data-item/><rect class="size-cell" x="90.5" y="166.5" width="30" height="30" data-item/><rect class="size-cell" x="120.5" y="166.5" width="30" height="30" data-item/><rect class="size-cell" x="150.5" y="166.5" width="30" height="30" data-item/><rect class="size-cell" x="180.5" y="166.5" width="30" height="30" data-item/><rect class="size-cell" x="210.5" y="166.5" width="30" height="30" data-item/><rect class="size-off" x="240.5" y="166.5" width="30" height="30" data-item/></g>
<text class="fig-note" x="45.5" y="186" text-anchor="middle">1</text>
<text class="fig-note" x="75.5" y="186" text-anchor="middle">2</text>
<text class="fig-note" x="105.5" y="186" text-anchor="middle">3</text>
<text class="fig-note" x="135.5" y="186" text-anchor="middle">4</text>
<text class="fig-note" x="165.5" y="186" text-anchor="middle">5</text>
<text class="fig-note" x="195.5" y="186" text-anchor="middle">6</text>
<text class="fig-note" x="225.5" y="186" text-anchor="middle">7</text>
<text class="fig-note" x="255.5" y="186" text-anchor="middle">8</text>
<text class="fig-note" x="255" y="212" text-anchor="middle">unused</text>
</svg>
```

```html figure=share
<svg viewBox="0 0 300 302" role="img" aria-label="Two panels with the same layout: a row of 5 pixels on top and 3 outputs below. Fully connected: every output is joined to every pixel, 15 lines, each its own weight. Convolution: each output is joined only to the 3 pixels above it, and the three lines of every output are drawn in the same three styles, w1, w2 and w3, because all outputs use the same 3 weights.">
<style>.share-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .share-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .share-w1 { fill: none; stroke: var(--muted); stroke-width: 1.2; } .share-w2 { fill: none; stroke: var(--accent); stroke-width: 1.5; } .share-w3 { fill: none; stroke: var(--muted); stroke-width: 1.2; stroke-dasharray: 4 3; }</style>
<text class="fig-text" x="8" y="16">fully connected</text>
<text class="fig-note" x="292" y="16" text-anchor="end">15 weights</text>
<path class="share-wire" d="M110 110.5 L70 56.5 M110 110.5 L110 56.5 M110 110.5 L150 56.5 M110 110.5 L190 56.5 M110 110.5 L230 56.5 M150 110.5 L70 56.5 M150 110.5 L110 56.5 M150 110.5 L150 56.5 M150 110.5 L190 56.5 M150 110.5 L230 56.5 M190 110.5 L70 56.5 M190 110.5 L110 56.5 M190 110.5 L150 56.5 M190 110.5 L190 56.5 M190 110.5 L230 56.5"/>
<g data-count="5"><rect class="share-cell" x="54" y="24.5" width="32" height="32" data-item/><rect class="share-cell" x="94" y="24.5" width="32" height="32" data-item/><rect class="share-cell" x="134" y="24.5" width="32" height="32" data-item/><rect class="share-cell" x="174" y="24.5" width="32" height="32" data-item/><rect class="share-cell" x="214" y="24.5" width="32" height="32" data-item/></g>
<g data-count="3"><rect class="share-cell" x="94" y="110.5" width="32" height="32" data-item/><rect class="share-cell" x="134" y="110.5" width="32" height="32" data-item/><rect class="share-cell" x="174" y="110.5" width="32" height="32" data-item/></g>
<text class="fig-note" x="8" y="44.5">pixels</text>
<text class="fig-note" x="8" y="130.5">outputs</text>
<text class="fig-text" x="8" y="168">convolution</text>
<text class="fig-note" x="292" y="168" text-anchor="end">3 shared weights</text>
<path class="share-w1" d="M110 262.5 L70 208.5"/>
<path class="share-w2" d="M110 262.5 L110 208.5"/>
<path class="share-w3" d="M110 262.5 L150 208.5"/>
<path class="share-w1" d="M150 262.5 L110 208.5"/>
<path class="share-w2" d="M150 262.5 L150 208.5"/>
<path class="share-w3" d="M150 262.5 L190 208.5"/>
<path class="share-w1" d="M190 262.5 L150 208.5"/>
<path class="share-w2" d="M190 262.5 L190 208.5"/>
<path class="share-w3" d="M190 262.5 L230 208.5"/>
<g data-count="5"><rect class="share-cell" x="54" y="176.5" width="32" height="32" data-item/><rect class="share-cell" x="94" y="176.5" width="32" height="32" data-item/><rect class="share-cell" x="134" y="176.5" width="32" height="32" data-item/><rect class="share-cell" x="174" y="176.5" width="32" height="32" data-item/><rect class="share-cell" x="214" y="176.5" width="32" height="32" data-item/></g>
<g data-count="3"><rect class="share-cell" x="94" y="262.5" width="32" height="32" data-item/><rect class="share-cell" x="134" y="262.5" width="32" height="32" data-item/><rect class="share-cell" x="174" y="262.5" width="32" height="32" data-item/></g>
<text class="fig-note" x="8" y="196.5">pixels</text>
<text class="fig-note" x="8" y="282.5">outputs</text>
<text class="fig-note" x="78" y="230" text-anchor="end">w1</text>
<text class="fig-note" x="106" y="220" text-anchor="end">w2</text>
<text class="fig-note" x="222" y="230">w3</text>
</svg>
```

```html figure=faces
<svg viewBox="0 0 300 198" role="img" aria-label="Left: a drawn face inside a highlighted bounding box, with a 2 by 1 filter laid across the eyes: its upper half, shaded, weight minus 1, covers the eyes, and its lower half, weight plus 1, covers the cheeks. Right: three filters of dark and light rectangles. A 2 by 1 filter, minus 1 over plus 1, for eyes over cheeks. A 1 by 2 filter, minus 1 beside plus 1, for an edge. A 1 by 3 filter, minus 1, plus 1, minus 1, for the eyes on either side of the nose bridge.">
<style>.faces-ink { fill: none; stroke: var(--fg); stroke-width: 1.5; stroke-linecap: round; } .faces-dot { fill: var(--fg); } .faces-box { fill: none; stroke: var(--accent); stroke-width: 1.5; } .faces-dark { fill: var(--muted); fill-opacity: 0.4; stroke: var(--fg); } .faces-light { fill: var(--surface); stroke: var(--fg); } .faces-over { fill: none; stroke: var(--accent); stroke-width: 1.5; } .faces-overdark { fill: var(--muted); fill-opacity: 0.4; stroke: none; }</style>
<text class="fig-text" x="34" y="40">bounding box</text>
<ellipse class="faces-ink" cx="80" cy="106" rx="36" ry="48"/>
<path class="faces-ink" d="M60 92 Q67 87 74 92 Q67 97 60 92 Z M86 92 Q93 87 100 92 Q93 97 86 92 Z"/>
<circle class="faces-dot" cx="67" cy="92" r="1.8"/><circle class="faces-dot" cx="93" cy="92" r="1.8"/>
<path class="faces-ink" d="M80 98 L76 118 L84 118"/>
<path class="faces-ink" d="M68 132 Q80 140 92 132"/>
<rect class="faces-overdark" x="54" y="82" width="52" height="16"/>
<rect class="faces-over" x="54.5" y="82.5" width="52" height="32"/>
<path class="faces-over" d="M54.5 98.5 H106.5"/>
<rect class="faces-box" x="36.5" y="48.5" width="88" height="116"/>
<path class="fig-line" d="M106.5 90.5 L178 48"/>
<text class="fig-text" x="180" y="22">2 by 1</text>
<rect class="faces-dark" x="180.5" y="30.5" width="26" height="20"/>
<rect class="faces-light" x="180.5" y="50.5" width="26" height="20"/>
<text class="fig-text" x="193.5" y="44.5" text-anchor="middle">−1</text>
<text class="fig-text" x="193.5" y="64.5" text-anchor="middle">+1</text>
<text class="fig-note" x="216" y="46">eyes over</text>
<text class="fig-note" x="216" y="60">cheeks</text>
<text class="fig-text" x="180" y="98">1 by 2</text>
<rect class="faces-dark" x="180.5" y="106.5" width="26" height="20"/>
<rect class="faces-light" x="206.5" y="106.5" width="26" height="20"/>
<text class="fig-text" x="193.5" y="120.5" text-anchor="middle">−1</text>
<text class="fig-text" x="219.5" y="120.5" text-anchor="middle">+1</text>
<text class="fig-note" x="242" y="120.5">an edge</text>
<text class="fig-text" x="180" y="150">1 by 3</text>
<rect class="faces-dark" x="180.5" y="158.5" width="26" height="20"/>
<rect class="faces-light" x="206.5" y="158.5" width="26" height="20"/>
<rect class="faces-dark" x="232.5" y="158.5" width="26" height="20"/>
<text class="fig-text" x="193.5" y="172.5" text-anchor="middle">−1</text>
<text class="fig-text" x="219.5" y="172.5" text-anchor="middle">+1</text>
<text class="fig-text" x="245.5" y="172.5" text-anchor="middle">−1</text>
<text class="fig-note" x="180" y="194">eyes, nose bridge</text>
</svg>
```

```html figure=filters
<svg viewBox="0 0 300 262" role="img" aria-label="Top: a colour image drawn as three stacked grids, the red, green and blue channels. A 3 by 3 by 3 filter, highlighted, reaches through all three. Its 27 products and one bias are summed into one number, the top left value of one feature map. Bottom: 64 such filters give 64 feature maps, drawn as a stack. The count is (27 + 1) times 64, which is 1,792 parameters.">
<style>.filters-sheet { fill: var(--surface); stroke: var(--muted); stroke-width: 1.2; } .filters-grid { fill: none; stroke: var(--muted); stroke-opacity: 0.4; } .filters-k { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1.5; } .filters-edge { fill: none; stroke: var(--accent); stroke-width: 1.5; } .filters-cell { fill: var(--accent); fill-opacity: 0.3; stroke: var(--accent); stroke-width: 1.5; }</style>
<defs><marker id="filters-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-text" x="8" y="18">filter 3×3×3</text>
<rect class="filters-sheet" x="32.5" y="38.5" width="60" height="60"/>
<rect class="filters-sheet" x="24.5" y="46.5" width="60" height="60"/>
<rect class="filters-sheet" x="16.5" y="54.5" width="60" height="60"/>
<path class="filters-grid" d="M26.5 54.5 V114.5 M16.5 64.5 H76.5 M36.5 54.5 V114.5 M16.5 74.5 H76.5 M46.5 54.5 V114.5 M16.5 84.5 H76.5 M56.5 54.5 V114.5 M16.5 94.5 H76.5 M66.5 54.5 V114.5 M16.5 104.5 H76.5"/>
<rect class="filters-edge" x="32.5" y="38.5" width="30" height="30"/>
<path class="filters-edge" d="M16.5 54.5 L32.5 38.5 M46.5 54.5 L62.5 38.5 M46.5 84.5 L62.5 68.5"/>
<rect class="filters-k" x="16.5" y="54.5" width="30" height="30"/>
<text class="fig-note" x="8" y="134">3 channels: R, G, B</text>
<path class="fig-line" d="M102 84.5 H153.5" marker-end="url(#filters-arrow)" data-to="filters-map"/>
<text class="fig-note" x="126" y="77" text-anchor="middle">sum</text>
<rect class="filters-sheet" x="154.5" y="64.5" width="40" height="40" id="filters-map"/>
<path class="filters-grid" d="M164.5 64.5 V104.5 M154.5 74.5 H194.5 M174.5 64.5 V104.5 M154.5 84.5 H194.5 M184.5 64.5 V104.5 M154.5 94.5 H194.5"/>
<rect class="filters-cell" x="154.5" y="64.5" width="10" height="10"/>
<text class="fig-text" x="154" y="56">one feature map</text>
<text class="fig-note" x="154" y="122">27 weights + 1 bias</text>
<text class="fig-text" x="8" y="170">64 filters</text>
<text class="fig-text" x="8" y="204">(27 + 1) × 64</text>
<text class="fig-note" x="8" y="220">= 1,792 parameters</text>
<rect class="filters-sheet" x="202.5" y="154.5" width="40" height="40"/>
<rect class="filters-sheet" x="195.5" y="161.5" width="40" height="40"/>
<rect class="filters-sheet" x="188.5" y="168.5" width="40" height="40"/>
<rect class="filters-sheet" x="181.5" y="175.5" width="40" height="40"/>
<rect class="filters-sheet" x="174.5" y="182.5" width="40" height="40"/>
<rect class="filters-sheet" x="167.5" y="189.5" width="40" height="40"/>
<rect class="filters-sheet" x="160.5" y="196.5" width="40" height="40"/>
<text class="fig-note" x="160" y="254">64 feature maps</text>
</svg>
```

```html figure=sentence
<svg viewBox="0 0 300 152" role="img" aria-label="The sentence the film was not very good, drawn as six columns, one per word, each a column of four numbers: the word vectors. A kernel three words wide, highlighted, covers not very good. It gives one number, the last of four outputs, one for each place the kernel fits.">
<style>.sentence-cell { fill: var(--muted); stroke: var(--muted); stroke-opacity: 0.6; } .sentence-win { fill: var(--accent); fill-opacity: 0.08; stroke: var(--accent); stroke-width: 1.5; } .sentence-out { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .sentence-new { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; }</style>
<defs><marker id="sentence-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<rect class="sentence-win" x="152.5" y="18.5" width="122" height="76"/>
<text class="fig-text" x="213" y="12" text-anchor="middle">kernel: 3 words</text>
<g data-count="24"><rect class="sentence-cell" data-item x="30.5" y="24.5" width="30" height="12" fill-opacity="0.15"/><rect class="sentence-cell" data-item x="30.5" y="36.5" width="30" height="12" fill-opacity="0.5"/><rect class="sentence-cell" data-item x="30.5" y="48.5" width="30" height="12" fill-opacity="0.3"/><rect class="sentence-cell" data-item x="30.5" y="60.5" width="30" height="12" fill-opacity="0.7"/><rect class="sentence-cell" data-item x="72.5" y="24.5" width="30" height="12" fill-opacity="0.6"/><rect class="sentence-cell" data-item x="72.5" y="36.5" width="30" height="12" fill-opacity="0.2"/><rect class="sentence-cell" data-item x="72.5" y="48.5" width="30" height="12" fill-opacity="0.45"/><rect class="sentence-cell" data-item x="72.5" y="60.5" width="30" height="12" fill-opacity="0.1"/><rect class="sentence-cell" data-item x="114.5" y="24.5" width="30" height="12" fill-opacity="0.3"/><rect class="sentence-cell" data-item x="114.5" y="36.5" width="30" height="12" fill-opacity="0.65"/><rect class="sentence-cell" data-item x="114.5" y="48.5" width="30" height="12" fill-opacity="0.15"/><rect class="sentence-cell" data-item x="114.5" y="60.5" width="30" height="12" fill-opacity="0.4"/><rect class="sentence-cell" data-item x="156.5" y="24.5" width="30" height="12" fill-opacity="0.7"/><rect class="sentence-cell" data-item x="156.5" y="36.5" width="30" height="12" fill-opacity="0.1"/><rect class="sentence-cell" data-item x="156.5" y="48.5" width="30" height="12" fill-opacity="0.55"/><rect class="sentence-cell" data-item x="156.5" y="60.5" width="30" height="12" fill-opacity="0.25"/><rect class="sentence-cell" data-item x="198.5" y="24.5" width="30" height="12" fill-opacity="0.2"/><rect class="sentence-cell" data-item x="198.5" y="36.5" width="30" height="12" fill-opacity="0.45"/><rect class="sentence-cell" data-item x="198.5" y="48.5" width="30" height="12" fill-opacity="0.7"/><rect class="sentence-cell" data-item x="198.5" y="60.5" width="30" height="12" fill-opacity="0.35"/><rect class="sentence-cell" data-item x="240.5" y="24.5" width="30" height="12" fill-opacity="0.5"/><rect class="sentence-cell" data-item x="240.5" y="36.5" width="30" height="12" fill-opacity="0.3"/><rect class="sentence-cell" data-item x="240.5" y="48.5" width="30" height="12" fill-opacity="0.1"/><rect class="sentence-cell" data-item x="240.5" y="60.5" width="30" height="12" fill-opacity="0.6"/></g>
<text class="fig-note" x="45.5" y="88" text-anchor="middle">the</text>
<text class="fig-note" x="87.5" y="88" text-anchor="middle">film</text>
<text class="fig-note" x="129.5" y="88" text-anchor="middle">was</text>
<text class="fig-text" x="171.5" y="88" text-anchor="middle">not</text>
<text class="fig-text" x="213.5" y="88" text-anchor="middle">very</text>
<text class="fig-text" x="255.5" y="88" text-anchor="middle">good</text>
<path class="fig-line" d="M213.5 95 V122" marker-end="url(#sentence-arrow)" data-to="sentence-last"/>
<rect class="sentence-out" x="72.5" y="122.5" width="30" height="18"/>
<rect class="sentence-out" x="114.5" y="122.5" width="30" height="18"/>
<rect class="sentence-out" x="156.5" y="122.5" width="30" height="18"/>
<rect class="sentence-new" x="198.5" y="122.5" width="30" height="18" id="sentence-last"/>
<text class="fig-note" x="8" y="136">4 outputs</text>
</svg>
```
