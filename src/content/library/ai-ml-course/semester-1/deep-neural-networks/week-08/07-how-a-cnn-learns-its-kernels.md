---
title: "How a CNN learns its kernels: backpropagation through convolution and pooling"
date: 2026-12-20
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "Kernel values are weights trained by gradient descent; their gradient sums one share per position, and that sum is itself a convolution. Pooling has no weights and sends the gradient back to the cells that made its output."
---

In [the step-by-step post](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/) on convolution and pooling, every kernel was given as part of the problem. The filter for vertical lines came with its weights; the network just applied them. In a trained CNN nobody writes those weights. They start as small random numbers, and training changes them until they respond to patterns that help the task.

The training loop is the same two passes as a fully connected network. The [forward pass](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/) gives the loss. The [backward pass](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/) gives the gradient of the loss for every weight, and then each weight is updated. Two things are new on the way back:

1. A kernel is used at every position of its input, so its gradient collects a share from each position.
2. Pooling has no weights, but it must still pass the gradient on to the cells it read.

This post works through both, with numbers you can check by hand.

## The kernel's values are weights

A kernel is updated the same way as any weight in the network:

$$
K_{\text{new}} = K_{\text{old}}
  - \eta \, \frac{\partial L}{\partial K}
$$

$K$ is the grid of the kernel's values. $L$ is the loss. $\eta$ (eta) is the learning rate. $\partial L / \partial K$ is a grid of gradients, one per weight, the same shape as the kernel. A 3 by 3 kernel on one channel has nine weights, nine gradients, and each weight moves by its own step. The bias $b$ follows the same rule with its own gradient $\partial L / \partial b$.

A question worth asking: what does the update change, if the same letter $K$ sometimes means the size of the filter? Some texts write $K$ for both. In this post $K$ means the values. The update changes only the values. The filter's size, the number of filters, and the stride are [hyperparameters, fixed by the designer before training](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/).

Every learnable number of a filter gets updated. A 3 by 3 filter on 64 input channels has $3 \times 3 \times 64 + 1 = 577$ learnable numbers: weights plus one bias ([counting them](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/), and [the same count for whole networks](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/)).

At the start, all these numbers are small and random. If every weight of every layer started at the same value, all filters of a layer would get the same gradient, stay copies of each other, and learn one pattern many times. [Random initialization breaks that symmetry](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/).

## From random numbers to edge detectors

In networks trained on natural photos, first-layer kernels mostly end up responding to edges at many angles and sizes, and to simple colour changes on colour images. Each of the three kernels on the right of the figure compares two sides of its window: a vertical-edge kernel gives its largest value where the right side is brighter than the left, a horizontal-edge kernel where the bottom is brighter than the top, and a diagonal-edge kernel where the part below the diagonal is brighter than the part above. Real learned kernels hold untidy decimals; the whole numbers here are for easy reading.

```figure
learned
A three-by-three kernel of small random numbers on the left, an arrow labelled training, and three first-layer kernels on the right: vertical edge, horizontal edge, diagonal edge.
```

Later layers combine edges into corners, textures, and larger patterns. Nobody tells the network to look for them; [the structure builds features in layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/).

## The gradient of one kernel weight

Take a small example. The input is 3 by 3, the kernel is 2 by 2, stride 1, no padding, and the bias is 0. The output is 2 by 2, because $3 - 2 + 1 = 2$ each way.

$$
I = \begin{bmatrix}
  1 & 2 & 3 \\
  4 & 5 & 6 \\
  7 & 8 & 9
\end{bmatrix}
$$

$$
K = \begin{bmatrix}
  1 & 0 \\
  0 & -1
\end{bmatrix}
$$

Positions are counted from 0, as in [the step-by-step post](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/). $K(0, 0)$ is the top-left weight. $O(i, j)$ is the output at row $i$, column $j$. Some texts number the weights $w_{11}$ to $w_{22}$; here $w_{11} = K(0, 0)$.

In the forward pass, each window's output is its top-left pixel minus its bottom-right pixel: $1 - 5$, $2 - 6$, $4 - 8$, $5 - 9$. All four outputs are $-4$.

The layers after this convolution, and the loss, are not shown. All that reaches the convolution from them is the gradient of the loss for each output cell. Suppose that gradient is:

$$
\frac{\partial L}{\partial O} =
\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}
$$

This is the **upstream gradient**: the gradient of the loss with respect to a layer's output, handed back by the layers after it. Because $O$ holds the convolution's sums before any activation, it plays the part of $z$ in the [backpropagation-by-hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/) notation. Its upstream gradient is the error $\delta = \partial L / \partial z$, one entry per output value.

We want $\partial L / \partial K(0, 0)$. Before looking at the figure below, try to answer: which pixel does $K(0, 0)$ multiply at each of the four positions?

```figure
uses
Four panels, one per output position, showing the window on the input and the pixel under K(0,0) each time, with the upstream gradient and the product.
```

At every position, $K(0, 0)$ sits on the top-left cell of the window, but the window moves, so it multiplies a different pixel each time. The gradient contribution from each position is that pixel times the upstream gradient there. That is [rule 3](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/) at each position: the input the weight multiplied, times the error of what it feeds.

| Output | Pixel × upstream |
| --- | --- |
| $O(0,0)$ | $1 \times 1 = 1$ |
| $O(0,1)$ | $2 \times 2 = 4$ |
| $O(1,0)$ | $4 \times 3 = 12$ |
| $O(1,1)$ | $5 \times 4 = 20$ |

$$
\frac{\partial L}{\partial K(0,0)}
  = 1 + 4 + 12 + 20
  = 37
$$

## Why the shares add

In a fully connected layer, one weight feeds one neuron, so for one example its gradient is one product. A kernel weight is shared: the same number at every position, so it feeds every output of the feature map.

```figure
fanout
K(0,0) joined to four outputs, each joined to the loss, with the pixel multiplied on each line and the upstream gradient beside each output.
```

One number reaches the loss along several paths. A small change to it moves the loss along all of them at once. The chain rule adds the paths: the gradient is the sum, over the paths, of the gradient along each one. This is the same addition as [rule 2](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/), which adds the gradients from a hidden neuron feeding several outputs.

Compare this with [local connectivity without sharing](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/), where each position has its own weights. Then the four products would be the whole gradients of four separate weights. Sharing makes those four weights one, so the four gradients add into one.

Along the path through $O(i, j)$: the output changes by the pixel under the weight, per unit of the weight; the loss changes by $\partial L / \partial O(i, j)$, per unit of the output. Multiply those, then add over all positions:

$$
\begin{aligned}
&\frac{\partial L}{\partial K(m, n)} = \\
&\quad \sum_{i} \sum_{j}
  \frac{\partial L}{\partial O(i, j)}
  \; I(i{+}m,\, j{+}n)
\end{aligned}
$$

$(m, n)$ is the weight's place in the kernel. $(i, j)$ ranges over every output position. $I(i + m, j + n)$ is the pixel under the weight when the window's top-left corner is at $(i, j)$. This formula is for one input channel, stride 1. With [padding](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/), $I$ is the padded input. With stride $s$, the pixel becomes $I(s\,i + m,\, s\,j + n)$.

The whole grid of these sums, one per kernel weight, is the **kernel gradient**.

The bias is added to every output with a factor of 1, so its gradient is the sum of the upstream gradients:

$$
\begin{aligned}
\frac{\partial L}{\partial b}
  &= \sum_{i} \sum_{j}
     \frac{\partial L}{\partial O(i, j)} \\
  &= 1 + 2 + 3 + 4 = 10
\end{aligned}
$$

## The kernel gradient is itself a convolution

Look at the formula again with $(m, n)$ fixed. Each term is an upstream gradient times a pixel of the 2 by 2 block of the input that starts at $(m, n)$. That is exactly the forward convolution formula, with $\partial L / \partial O$ playing the role of the kernel.

```figure
slide
The upstream gradient sliding over the input like a kernel, producing the four kernel gradients: 37, 47, 67, 77.
```

| Weight | Gradient |
| --- | --- |
| $K(0,0)$ | $1{+}4{+}12{+}20 = 37$ |
| $K(0,1)$ | $2{+}6{+}15{+}24 = 47$ |
| $K(1,0)$ | $4{+}10{+}21{+}32 = 67$ |
| $K(1,1)$ | $5{+}12{+}24{+}36 = 77$ |

The kernel gradient equals the input convolved (unflipped, as everywhere in a CNN) with the upstream gradient. This holds at stride 1.

The sizes agree. With an input $n$ wide and a kernel $k$ wide, the output is $n - k + 1$ wide. A window that wide fits the input in

$$
n - (n - k + 1) + 1 = k
$$

positions, the kernel's own width. Here $3 - 2 + 1 = 2$: a 2 by 2 gradient for a 2 by 2 kernel. A library can run the forward pass and the kernel-gradient pass with the same convolution code.

One update at $\eta = 0.01$:

$$
\begin{aligned}
&K_{\text{new}} = \\
&\quad \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}
- 0.01
\begin{bmatrix} 37 & 47 \\ 67 & 77 \end{bmatrix} \\
&\quad = \begin{bmatrix}
  0.63 & -0.47 \\
  -0.67 & -1.77
\end{bmatrix}
\end{aligned}
$$

The bias becomes $0 - 0.01 \times 10 = -0.1$.

### The gradient for the input

When a layer comes before this convolution, it needs $\partial L / \partial I$, the upstream gradient that layer will receive. Each pixel was multiplied by a different weight at each position whose window covered it. The gradient of a pixel is the sum, over those positions, of the upstream gradient times the weight that sat on the pixel.

Take the centre pixel, 5, which is covered by all four windows:

| Weight on 5 | Weight × upstream |
| --- | --- |
| $K(1,1)$, at $O(0,0)$ | $-1 \times 1 = -1$ |
| $K(1,0)$, at $O(0,1)$ | $0 \times 2 = 0$ |
| $K(0,1)$, at $O(1,0)$ | $0 \times 3 = 0$ |
| $K(0,0)$, at $O(1,1)$ | $1 \times 4 = 4$ |

Sum: 3. Computing every pixel the same way:

$$
\frac{\partial L}{\partial I} =
\begin{bmatrix}
  1 & 2 & 0 \\
  3 & 3 & -2 \\
  0 & -3 & -4
\end{bmatrix}
$$

This uses the old kernel, the one from the forward pass, not the updated one.

When the forward pass used stride 1 and no padding, as here, this operation is also a convolution. Pad the upstream gradient with a border of zeros $k - 1$ wide (here 1; see [padding](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/)), turn the kernel by half a turn (rows $-1\; 0$ / $0\; 1$), and slide at stride 1. The output size is $2 + 2 - 2 + 1 = 3$, matching the input.

### Several channels, several images

With several input channels, the slice $K(m, n, c)$ multiplies only channel $c$. Its gradient is the sum of upstream gradients times the pixels of channel $c$ ([one slice per channel](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/)).

With a [mini-batch](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/) and the loss averaged over its images, each image gives its own kernel gradient and the update uses their average.

## Back through pooling

A pooling layer has no weights, so there is nothing to update. On the way back it only passes each output's gradient to the cells of the block that produced it.

Worked example: a 4 by 4 input with 2 by 2 blocks at stride 2, the same map as in the [overlapping-pooling example](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/).

$$
I = \begin{bmatrix}
  1 & 3 & 2 & 4 \\
  5 & 6 & 8 & 7 \\
  9 & 2 & 1 & 3 \\
  4 & 7 & 5 & 6
\end{bmatrix}
$$

The upstream gradient is rows $1\; 2$ / $3\; 4$.

```figure
poolback
Top: the input with each block's largest value marked, the max-pooled output, and the upstream gradient. Bottom left: max pooling backward. Bottom right: average pooling backward.
```

### Max pooling

The output of a block is the value of its largest cell. A small change to any other cell leaves the output unchanged (slope 0). A small change to the largest cell changes the output by the same amount (slope 1). So the block's whole gradient goes to the winning cell, and the rest get 0.

| Block | Winner | Gradient |
| --- | --- | --- |
| top left | 6 at $(1,1)$ | 1 |
| top right | 8 at $(1,2)$ | 2 |
| bottom left | 9 at $(2,0)$ | 3 |
| bottom right | 6 at $(3,3)$ | 4 |

The max-pooled output is rows $6\; 8$ / $9\; 6$.

$$
\frac{\partial L}{\partial I} =
\begin{bmatrix}
  0 & 0 & 0 & 0 \\
  0 & 1 & 2 & 0 \\
  3 & 0 & 0 & 0 \\
  0 & 0 & 0 & 4
\end{bmatrix}
$$

Only 4 of the 16 cells receive a gradient. In practice the forward pass records which cell won each block, and the backward pass reads that record.

When two cells tie for the largest, there is no single slope at that point. Libraries follow a convention: most often the whole gradient goes to one of the tied cells, usually the first met in reading order. This post uses that convention.

### Average pooling

The output is the sum of the four cells divided by 4. Each cell changes the output by a quarter of its own change, so each gets a quarter of the block's gradient: 0.25, 0.5, 0.75, and 1 for the four blocks.

More generally, a window of $k \times k$ cells gives each cell the gradient divided by $k^2$. [Global average pooling](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/) uses the whole map as the window, $H$ high and $W$ wide, so each cell gets the gradient divided by $H \times W$. For a 2 by 2 map that means divided by 4.

### Overlapping windows

When the stride is [smaller than the window](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/), a cell can lie in several windows. Its shares add, by the same rule as a shared weight. For max pooling, a cell collects from every window it wins. Pool the same map with 2 by 2 windows at stride 1: the 8 at $(1, 2)$ wins four windows, so it gets the sum of their four gradients.

### ReLU

ReLU also has no weights. It passes the gradient where its input was positive and sends 0 where it was negative, because its [slope is 1 or 0](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/). At exactly 0 the slope is taken as 0 by convention.

## The whole loop once

Here is a small network with all the stages together.

The input is an 8 by 8 grayscale image, all zeros except a vertical line of six 1s in column 3, rows 1 to 6. There are two classes, "vertical line" and "horizontal line". This image is vertical.

```figure
chain
The small network from input to loss, with each stage's shape or values, and a dashed arrow running backward from the loss to conv1.
```

The stages:

- **conv1:** two 3 by 3 filters, no bias, stride 1, no padding. Filter A has every row $-1,\; 2,\; -1$ and finds vertical lines. Filter B is filter A turned on its side, rows $-1\; -1\; -1$ / $2\;\; 2\;\; 2$ / $-1\; -1\; -1$, and finds horizontal lines. Two output maps, $8 - 3 + 1 = 6$ each way: $6 \times 6 \times 2$.
- **ReLU**, then **max pooling** 2 by 2 at stride 2: $3 \times 3 \times 2$.
- **conv2:** each pooled 3 by 3 map is read by a 3 by 3 kernel of nine 0.25s, no bias. This gives one number equal to 0.25 times the sum of the nine values. It is 2.25 times the average, not the average itself (that would need $1/9$). Then ReLU. A full conv2 filter has nine more weights on the other map. They are 0 here, so nothing passes through them, forward or backward.
- **Fully connected**, 2 inputs, 2 outputs, no bias, then [softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) and the [cross-entropy loss](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/):

$$
W = \begin{bmatrix}
  0.25 & -0.25 \\
  -0.25 & 0.25
\end{bmatrix}
$$

### Forward

Filter A responds with 6 where its column of 2s lies on three 1s ($2 + 2 + 2$), with 4 at the two ends of the line (two 1s), with negative values just beside the line ($-2$ or $-3$), and with 0 further away.

After ReLU, only column 2 of map A survives: 4, 6, 6, 6, 6, 4 from top to bottom. Pooled map A has a middle column of 6, 6, 6 and zeros elsewhere. Through conv2: $0.25 \times 18 = 4.5$.

Filter B responds only at the two ends of the vertical line: three 1s in the top row of its map and three in the bottom row, zeros elsewhere. Pooled map B has rows $1\; 1\; 0$ / $0\; 0\; 0$ / $1\; 1\; 0$, four 1s. Through conv2: $0.25 \times 4 = 1.0$.

$$
\begin{aligned}
z_1 &= 0.25 \times 4.5 \\
    &\quad - 0.25 \times 1.0 \\
    &= 0.875 \\
z_2 &= -0.25 \times 4.5 \\
    &\quad + 0.25 \times 1.0 \\
    &= -0.875
\end{aligned}
$$

$$
\begin{aligned}
p &= \text{softmax}(z) \\
  &= [0.852,\; 0.148] \\
L &= -\ln 0.852 = 0.160
\end{aligned}
$$

$z$ holds the two logits, the scores softmax turns into probabilities. $p$ holds the probabilities of "vertical" and "horizontal", written $\hat{y}$ in the softmax posts. $L$ is the loss: minus the log of the true class's probability.

### Backward

The target is $y = [1, 0]$, with 1 for the true class. For softmax with cross-entropy, the error at the output is $\delta = p - y$. Each row of the table uses the row above it.

| Stage | Gradient, and why |
| --- | --- |
| softmax + loss | $[-0.148,\; 0.148]$: [prediction minus target](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/) |
| fully connected | $[-0.074,\; 0.074]$: $W^\top \delta$, each input collects errors along its weights |
| ReLU after conv2 | unchanged: 4.5 and 1.0 are positive |
| conv2 | $-0.0185$ per cell of pooled map A: $-0.074 \times 0.25$ |
| max pooling | $-0.0185$ to each block's winner: the max rule |
| ReLU after conv1 | kept where conv1 was positive: the ReLU rule |
| conv1 filter A | the kernel gradient: sum over positions |

The first entry of $W^\top \delta$:

$$
\begin{aligned}
&0.25 \times (-0.148) \\
&\quad + (-0.25) \times 0.148 \\
&= -0.074
\end{aligned}
$$

The weights of the other layers get their gradients in the same pass. The fully connected layer: error of the output times its input (rule 3). Conv2's kernel for map A: $-0.074$ times pooled map A.

### Filter A's gradient

```figure
filtera
Map A after ReLU with pooling blocks, three winning 6s that keep minus 0.0185, six zero-block winners stopped by ReLU, the image patch under the filter, and the resulting gradient.
```

The 6 by 6 map of filter A, after ReLU, is all zeros except column 2, which holds 4, 6, 6, 6, 6, 4. Max pooling splits it into nine 2 by 2 blocks with nine winners.

Three of those winners are the 6s at rows 1, 2, and 4 of column 2. (Rows 2 and 3 tie at 6; the first in reading order is taken.) Their conv1 value of 6 is positive, so ReLU passes their $-0.0185$.

The two 4s lose to a 6 in their own block and get no gradient. The 6 at row 3 lost the tie: none for it either.

The other six blocks hold only zeros after ReLU. The winner of each block is its first cell, with a conv1 value of exactly 0. By convention the slope at 0 is 0, so ReLU stops the gradient.

That leaves three cells of the map carrying a gradient: $(1, 2)$, $(2, 2)$, and $(4, 2)$. At each of those positions, the filter covers columns 2 to 4 of the image, with the vertical line of 1s in the middle column. The three patches are identical: a column of three 1s between columns of zeros.

$$
\begin{aligned}
&\frac{\partial L}{\partial K_A} = \\
&\quad 3 \times (-0.0185) \times
\begin{bmatrix}
  0 & 1 & 0 \\
  0 & 1 & 0 \\
  0 & 1 & 0
\end{bmatrix} \\
&\quad = \begin{bmatrix}
  0 & -0.0555 & 0 \\
  0 & -0.0555 & 0 \\
  0 & -0.0555 & 0
\end{bmatrix}
\end{aligned}
$$

The outer weights get gradient 0: at every position that carried a gradient, they multiplied pixels of 0. A weight that multiplies 0 learns nothing from that position.

Update at $\eta = 0.1$, each middle weight:

$$
2 - 0.1 \times (-0.0555) = 2.0056
$$

Running the forward pass again with only filter A changed:

| | Before | After |
| --- | --- | --- |
| conv2 for A | 4.5 | 4.512 |
| prob. "vertical" | 0.8520 | 0.8527 |
| loss | 0.1602 | 0.1593 |

Filter A became a slightly stronger detector of vertical lines, because that lowers the loss on this image.

Filter B, by the same rules (first of tied cells, slope 0 at exactly 0), gets gradient rows $0\;\; 0.0185\;\; 0.0185$ / $0\;\; 0.0370\;\; 0.0370$ / $0\;\; 0.0185\;\; 0.0185$. The gradient is positive for six weights, so the update lowers them, giving a slightly weaker response to this image. The left column is 0 because those pixels were 0 at the positions that carried a gradient.

Over many images and many steps, this is how random numbers become an edge or line detector.

## Symbols

| Symbol | How to say it, what it means |
| --- | --- |
| $K$, $K(m, n)$ | "K", "K m n": the kernel's values; the weight at row $m$, column $n$ |
| $K(m, n, c)$ | "K m n c": the weight in the slice for channel $c$ |
| $k$ | "small k": the width of the kernel or of a pooling window |
| $I$, $O$ | "I", "O": the layer's input and output |
| $\partial L / \partial O$ | "dL by dO": the upstream gradient, one entry per output value |
| $\partial L / \partial K$ | "dL by dK": the kernel gradient, same shape as the kernel |
| $\partial L / \partial I$ | "dL by dI": the gradient passed to the layer before |
| $b$ | "b": the filter's bias |
| $\eta$ | "eta": the learning rate |
| $\delta$ | "delta": the error, the slope of the loss by a sum before the activation |
| $z$, $p$, $y$ | "z", "p", "y": the logits, the probabilities, the target |
| $W^\top$ | "W transpose": rows written as columns |

## What to remember

- Kernel values are weights. Gradient descent updates every one and the bias: $K_{\text{new}} = K_{\text{old}} - \eta\, \partial L / \partial K$. The kernel size is fixed before training.
- A kernel weight is used at every position, so its gradient is the sum, over all positions, of the upstream gradient times the pixel it multiplied there. The bias gradient is the sum of the upstream gradients.
- At stride 1 that sum is a convolution of the input with the upstream gradient. The result has the kernel's size.
- An input pixel's gradient, for the layer before: the sum of the upstream gradient times the weight that sat on the pixel.
- Max pooling: the whole gradient goes to the winning cell, 0 to the rest. Average pooling: the gradient divided by the number of cells in the window, to each cell. Pooling and ReLU have no weights; they only pass the gradient on.
- Kernels start random. Edge-like kernels lower the loss on photos, so first layers mostly end up with edge detectors.

## Test yourself

1. A 3 by 3 input, rows $2\; 0\; 1$ / $1\; 3\; 0$ / $0\; 1\; 2$. A 2 by 2 kernel, stride 1, no padding. Upstream gradient rows $1\; 0$ / $-1\; 2$. What is the kernel gradient? The bias gradient? (The kernel's values are not needed: why?)

2. A 4 by 4 map, rows $2\; 7\; 1\; 0$ / $4\; 3\; 6\; 5$ / $0\; 1\; 8\; 2$ / $9\; 3\; 4\; 4$. Blocks 2 by 2, stride 2. Upstream gradient rows $2\; -1$ / $0.5\;\; 3$. What is the gradient for the map with max pooling? With average pooling?

3. What is wrong with this statement: "The gradient of a kernel weight is the upstream gradient at the position where the weight was used, times the pixel there."

4. In the [backpropagation-by-hand post](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/), hidden neuron 2 was switched off for its input. What is the gradient of its incoming weights, and why? Which cells play the same part in the small network here?

5. Draw from memory how the upstream gradient slides over the 3 by 3 input to give the four kernel gradients. From the sizes, why is the result 2 by 2?

6. Change the small network: give conv1 padding 1 and keep the max pooling, so conv2 produces a 2 by 2 map for A, all 4s, and a map for B, all 0.5s. After conv2, add global average pooling, which turns each map into one number for the fully connected layer. Same $W$. What are the logits? What gradient reaches each cell of conv2's map for A?

> **Answers.**
>
> 1. Slide the upstream gradient over the input:
>
> $$
> \begin{aligned}
> &1 \times 2 + 0 \times 0 \\
> &\quad + (-1) \times 1 + 2 \times 3 = 7 \\
> &1 \times 0 + 0 \times 1 \\
> &\quad + (-1) \times 3 + 2 \times 0 = -3 \\
> &1 \times 1 + 0 \times 3 \\
> &\quad + (-1) \times 0 + 2 \times 1 = 3 \\
> &1 \times 3 + 0 \times 0 \\
> &\quad + (-1) \times 1 + 2 \times 2 = 6
> \end{aligned}
> $$
>
> Kernel gradient rows $7\; -3$ / $3\;\; 6$. Bias: $1 + 0 - 1 + 2 = 2$. The kernel's values are not needed because the formula uses only the upstream gradient and the input.
>
> 2. Winners: 7 at $(0, 1)$, 6 at $(1, 2)$, 9 at $(3, 0)$, 8 at $(2, 2)$. Max:
>
> $$
> \begin{bmatrix}
>   0 & 2 & 0 & 0 \\
>   0 & 0 & -1 & 0 \\
>   0 & 0 & 3 & 0 \\
>   0.5 & 0 & 0 & 0
> \end{bmatrix}
> $$
>
> Average, a quarter each: the first two rows are both $0.5,\; 0.5,\; -0.25,\; -0.25$, and the last two are both $0.125,\; 0.125,\; 0.75,\; 0.75$.
>
> 3. The weight is used at every position, not one. The gradient is the sum over all positions, as $1 + 4 + 12 + 20 = 37$. The sentence gives only one term of that sum.
>
> 4. The gradient is 0. ReLU's slope is 0 for a negative input, so the error is 0, and rule 3 multiplies each incoming value by that error. In the small network here: the six winners of the blocks of zeros on map A, whose conv1 value is 0. Pooling gave them a gradient, but ReLU stopped it.
>
> 5. The upstream gradient sits on the top-left 2 by 2 block (giving 37), the top-right (47), the bottom-left (67), the bottom-right (77). The output is $3 - 2 + 1 = 2$ wide: a window 2 wide fits a 3-wide input in $3 - 2 + 1 = 2$ positions.
>
> 6. The averages are 4 and 0.5. $z_1 = 0.25 \times 4 - 0.25 \times 0.5$, which is $0.875$, and $z_2 = -0.875$, the same as before, so the same error and $-0.074$ for A. Global average pooling shares it among 4 cells: $-0.074 / 4 = -0.0185$ each.

## Figures

```html figure=learned
<svg viewBox="0 0 300 264" role="img" aria-label="On the left a 3 by 3 kernel of small random numbers, labelled random start. An arrow labelled training points to three learned first-layer kernels: vertical edge, columns minus 1, 0, 1; horizontal edge, rows minus 1, 0, 1; diagonal edge, minus 1s above the diagonal and 1s below it.">
<style>.learned-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .learned-hot { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .learned-tint { fill: var(--accent); fill-opacity: 0.1; stroke: var(--accent); stroke-opacity: 0.7; } .learned-neg { fill: var(--muted); fill-opacity: 0.18; stroke: var(--muted); stroke-opacity: 0.6; } .learned-win { fill: none; stroke: var(--accent); stroke-width: 1.5; } .learned-div { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
<defs><marker id="learned-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-text" x="8" y="100">random start</text>
<g data-count="9"><rect class="learned-cell" x="8.5" y="108.5" width="30" height="30" data-item/><text class="fig-note" x="23.5" y="127.5" text-anchor="middle">0.1</text><rect class="learned-cell" x="38.5" y="108.5" width="30" height="30" data-item/><text class="fig-note" x="53.5" y="127.5" text-anchor="middle">−0.3</text><rect class="learned-cell" x="68.5" y="108.5" width="30" height="30" data-item/><text class="fig-note" x="83.5" y="127.5" text-anchor="middle">0.2</text><rect class="learned-cell" x="8.5" y="138.5" width="30" height="30" data-item/><text class="fig-note" x="23.5" y="157.5" text-anchor="middle">−0.1</text><rect class="learned-cell" x="38.5" y="138.5" width="30" height="30" data-item/><text class="fig-note" x="53.5" y="157.5" text-anchor="middle">0.4</text><rect class="learned-cell" x="68.5" y="138.5" width="30" height="30" data-item/><text class="fig-note" x="83.5" y="157.5" text-anchor="middle">0</text><rect class="learned-cell" x="8.5" y="168.5" width="30" height="30" data-item/><text class="fig-note" x="23.5" y="187.5" text-anchor="middle">0.3</text><rect class="learned-cell" x="38.5" y="168.5" width="30" height="30" data-item/><text class="fig-note" x="53.5" y="187.5" text-anchor="middle">−0.2</text><rect class="learned-cell" x="68.5" y="168.5" width="30" height="30" data-item/><text class="fig-note" x="83.5" y="187.5" text-anchor="middle">−0.4</text></g>
<path class="fig-line" d="M104 153 H146" marker-end="url(#learned-arrow)"/>
<text class="fig-note" x="126" y="145" text-anchor="middle">training</text>
<text class="fig-text" x="156" y="16">after training</text>
<g data-count="9"><rect class="learned-neg" x="156.5" y="26.5" width="20" height="20" data-item/><text class="fig-text" x="166.5" y="40.5" text-anchor="middle">−1</text><rect class="learned-cell" x="176.5" y="26.5" width="20" height="20" data-item/><text class="fig-note" x="186.5" y="40.5" text-anchor="middle">0</text><rect class="learned-neg" x="156.5" y="46.5" width="20" height="20" data-item/><text class="fig-text" x="166.5" y="60.5" text-anchor="middle">−1</text><rect class="learned-cell" x="176.5" y="46.5" width="20" height="20" data-item/><text class="fig-note" x="186.5" y="60.5" text-anchor="middle">0</text><rect class="learned-neg" x="156.5" y="66.5" width="20" height="20" data-item/><text class="fig-text" x="166.5" y="80.5" text-anchor="middle">−1</text><rect class="learned-cell" x="176.5" y="66.5" width="20" height="20" data-item/><text class="fig-note" x="186.5" y="80.5" text-anchor="middle">0</text><rect class="learned-hot" x="196.5" y="26.5" width="20" height="20" data-item/><text class="fig-text" x="206.5" y="40.5" text-anchor="middle">1</text><rect class="learned-hot" x="196.5" y="46.5" width="20" height="20" data-item/><text class="fig-text" x="206.5" y="60.5" text-anchor="middle">1</text><rect class="learned-hot" x="196.5" y="66.5" width="20" height="20" data-item/><text class="fig-text" x="206.5" y="80.5" text-anchor="middle">1</text></g>
<text class="fig-text" x="226" y="60">vertical</text>
<g data-count="9"><rect class="learned-neg" x="156.5" y="106.5" width="20" height="20" data-item/><text class="fig-text" x="166.5" y="120.5" text-anchor="middle">−1</text><rect class="learned-neg" x="176.5" y="106.5" width="20" height="20" data-item/><text class="fig-text" x="186.5" y="120.5" text-anchor="middle">−1</text><rect class="learned-neg" x="196.5" y="106.5" width="20" height="20" data-item/><text class="fig-text" x="206.5" y="120.5" text-anchor="middle">−1</text><rect class="learned-cell" x="156.5" y="126.5" width="20" height="20" data-item/><text class="fig-note" x="166.5" y="140.5" text-anchor="middle">0</text><rect class="learned-cell" x="176.5" y="126.5" width="20" height="20" data-item/><text class="fig-note" x="186.5" y="140.5" text-anchor="middle">0</text><rect class="learned-cell" x="196.5" y="126.5" width="20" height="20" data-item/><text class="fig-note" x="206.5" y="140.5" text-anchor="middle">0</text><rect class="learned-hot" x="156.5" y="146.5" width="20" height="20" data-item/><text class="fig-text" x="166.5" y="160.5" text-anchor="middle">1</text><rect class="learned-hot" x="176.5" y="146.5" width="20" height="20" data-item/><text class="fig-text" x="186.5" y="160.5" text-anchor="middle">1</text><rect class="learned-hot" x="196.5" y="146.5" width="20" height="20" data-item/><text class="fig-text" x="206.5" y="160.5" text-anchor="middle">1</text></g>
<text class="fig-text" x="226" y="140">horizontal</text>
<g data-count="9"><rect class="learned-cell" x="156.5" y="186.5" width="20" height="20" data-item/><text class="fig-note" x="166.5" y="200.5" text-anchor="middle">0</text><rect class="learned-neg" x="176.5" y="186.5" width="20" height="20" data-item/><text class="fig-text" x="186.5" y="200.5" text-anchor="middle">−1</text><rect class="learned-neg" x="196.5" y="186.5" width="20" height="20" data-item/><text class="fig-text" x="206.5" y="200.5" text-anchor="middle">−1</text><rect class="learned-cell" x="176.5" y="206.5" width="20" height="20" data-item/><text class="fig-note" x="186.5" y="220.5" text-anchor="middle">0</text><rect class="learned-neg" x="196.5" y="206.5" width="20" height="20" data-item/><text class="fig-text" x="206.5" y="220.5" text-anchor="middle">−1</text><rect class="learned-cell" x="196.5" y="226.5" width="20" height="20" data-item/><text class="fig-note" x="206.5" y="240.5" text-anchor="middle">0</text><rect class="learned-hot" x="156.5" y="206.5" width="20" height="20" data-item/><text class="fig-text" x="166.5" y="220.5" text-anchor="middle">1</text><rect class="learned-hot" x="156.5" y="226.5" width="20" height="20" data-item/><text class="fig-text" x="166.5" y="240.5" text-anchor="middle">1</text><rect class="learned-hot" x="176.5" y="226.5" width="20" height="20" data-item/><text class="fig-text" x="186.5" y="240.5" text-anchor="middle">1</text></g>
<text class="fig-text" x="226" y="220">diagonal</text>
</svg>
```

```html figure=uses
<svg viewBox="0 0 300 330" role="img" aria-label="Top: the input I, rows 1 2 3, 4 5 6, 7 8 9; the kernel K, rows 1 0 and 0 minus 1, with K(0,0) marked; and dL/dO, rows 1 2 and 3 4. Below, four panels, one per output position. In each the 2 by 2 window is outlined on the input and the pixel under K(0,0) is marked, with the matching cell of dL/dO. The products are 1 times 1 = 1, 2 times 2 = 4, 3 times 4 = 12, 4 times 5 = 20, and the running sum reaches 37.">
<style>.uses-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .uses-hot { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .uses-tint { fill: var(--accent); fill-opacity: 0.1; stroke: var(--accent); stroke-opacity: 0.7; } .uses-neg { fill: var(--muted); fill-opacity: 0.18; stroke: var(--muted); stroke-opacity: 0.6; } .uses-win { fill: none; stroke: var(--accent); stroke-width: 1.5; } .uses-div { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
<text class="fig-text" x="8" y="16">input I</text>
<text class="fig-text" x="112" y="16">kernel K</text>
<text class="fig-text" x="204" y="16">dL/dO</text>
<g data-count="9"><rect class="uses-cell" x="8.5" y="24.5" width="20" height="20" data-item/><text class="fig-note" x="18.5" y="38.5" text-anchor="middle">1</text><rect class="uses-cell" x="28.5" y="24.5" width="20" height="20" data-item/><text class="fig-note" x="38.5" y="38.5" text-anchor="middle">2</text><rect class="uses-cell" x="48.5" y="24.5" width="20" height="20" data-item/><text class="fig-note" x="58.5" y="38.5" text-anchor="middle">3</text><rect class="uses-cell" x="8.5" y="44.5" width="20" height="20" data-item/><text class="fig-note" x="18.5" y="58.5" text-anchor="middle">4</text><rect class="uses-cell" x="28.5" y="44.5" width="20" height="20" data-item/><text class="fig-note" x="38.5" y="58.5" text-anchor="middle">5</text><rect class="uses-cell" x="48.5" y="44.5" width="20" height="20" data-item/><text class="fig-note" x="58.5" y="58.5" text-anchor="middle">6</text><rect class="uses-cell" x="8.5" y="64.5" width="20" height="20" data-item/><text class="fig-note" x="18.5" y="78.5" text-anchor="middle">7</text><rect class="uses-cell" x="28.5" y="64.5" width="20" height="20" data-item/><text class="fig-note" x="38.5" y="78.5" text-anchor="middle">8</text><rect class="uses-cell" x="48.5" y="64.5" width="20" height="20" data-item/><text class="fig-note" x="58.5" y="78.5" text-anchor="middle">9</text></g>
<g data-count="4"><rect class="uses-cell" x="132.5" y="24.5" width="20" height="20" data-item/><text class="fig-note" x="142.5" y="38.5" text-anchor="middle">0</text><rect class="uses-cell" x="112.5" y="44.5" width="20" height="20" data-item/><text class="fig-note" x="122.5" y="58.5" text-anchor="middle">0</text><rect class="uses-cell" x="132.5" y="44.5" width="20" height="20" data-item/><text class="fig-note" x="142.5" y="58.5" text-anchor="middle">−1</text><rect class="uses-hot" x="112.5" y="24.5" width="20" height="20" data-item/><text class="fig-text" x="122.5" y="38.5" text-anchor="middle">1</text></g>
<text class="fig-note" x="112" y="82">K(0,0) marked</text>
<g data-count="4"><rect class="uses-cell" x="204.5" y="24.5" width="20" height="20" data-item/><text class="fig-note" x="214.5" y="38.5" text-anchor="middle">1</text><rect class="uses-cell" x="224.5" y="24.5" width="20" height="20" data-item/><text class="fig-note" x="234.5" y="38.5" text-anchor="middle">2</text><rect class="uses-cell" x="204.5" y="44.5" width="20" height="20" data-item/><text class="fig-note" x="214.5" y="58.5" text-anchor="middle">3</text><rect class="uses-cell" x="224.5" y="44.5" width="20" height="20" data-item/><text class="fig-note" x="234.5" y="58.5" text-anchor="middle">4</text></g>
<text class="fig-note" x="8" y="114">at O(0, 0)</text>
<g data-count="9"><rect class="uses-cell" x="26.5" y="122.5" width="18" height="18" data-item/><text class="fig-note" x="35.5" y="135.5" text-anchor="middle">2</text><rect class="uses-cell" x="44.5" y="122.5" width="18" height="18" data-item/><text class="fig-note" x="53.5" y="135.5" text-anchor="middle">3</text><rect class="uses-cell" x="8.5" y="140.5" width="18" height="18" data-item/><text class="fig-note" x="17.5" y="153.5" text-anchor="middle">4</text><rect class="uses-cell" x="26.5" y="140.5" width="18" height="18" data-item/><text class="fig-note" x="35.5" y="153.5" text-anchor="middle">5</text><rect class="uses-cell" x="44.5" y="140.5" width="18" height="18" data-item/><text class="fig-note" x="53.5" y="153.5" text-anchor="middle">6</text><rect class="uses-cell" x="8.5" y="158.5" width="18" height="18" data-item/><text class="fig-note" x="17.5" y="171.5" text-anchor="middle">7</text><rect class="uses-cell" x="26.5" y="158.5" width="18" height="18" data-item/><text class="fig-note" x="35.5" y="171.5" text-anchor="middle">8</text><rect class="uses-cell" x="44.5" y="158.5" width="18" height="18" data-item/><text class="fig-note" x="53.5" y="171.5" text-anchor="middle">9</text><rect class="uses-hot" x="8.5" y="122.5" width="18" height="18" data-item/><text class="fig-text" x="17.5" y="135.5" text-anchor="middle">1</text></g>
<rect class="uses-win" x="8.5" y="122.5" width="36" height="36"/>
<g data-count="4"><rect class="uses-cell" x="96.5" y="122.5" width="18" height="18" data-item/><text class="fig-note" x="105.5" y="135.5" text-anchor="middle">2</text><rect class="uses-cell" x="78.5" y="140.5" width="18" height="18" data-item/><text class="fig-note" x="87.5" y="153.5" text-anchor="middle">3</text><rect class="uses-cell" x="96.5" y="140.5" width="18" height="18" data-item/><text class="fig-note" x="105.5" y="153.5" text-anchor="middle">4</text><rect class="uses-hot" x="78.5" y="122.5" width="18" height="18" data-item/><text class="fig-text" x="87.5" y="135.5" text-anchor="middle">1</text></g>
<text class="fig-text" x="8" y="194">1 × 1 = 1</text>
<text class="fig-note" x="156" y="114">at O(0, 1)</text>
<g data-count="9"><rect class="uses-cell" x="156.5" y="122.5" width="18" height="18" data-item/><text class="fig-note" x="165.5" y="135.5" text-anchor="middle">1</text><rect class="uses-cell" x="192.5" y="122.5" width="18" height="18" data-item/><text class="fig-note" x="201.5" y="135.5" text-anchor="middle">3</text><rect class="uses-cell" x="156.5" y="140.5" width="18" height="18" data-item/><text class="fig-note" x="165.5" y="153.5" text-anchor="middle">4</text><rect class="uses-cell" x="174.5" y="140.5" width="18" height="18" data-item/><text class="fig-note" x="183.5" y="153.5" text-anchor="middle">5</text><rect class="uses-cell" x="192.5" y="140.5" width="18" height="18" data-item/><text class="fig-note" x="201.5" y="153.5" text-anchor="middle">6</text><rect class="uses-cell" x="156.5" y="158.5" width="18" height="18" data-item/><text class="fig-note" x="165.5" y="171.5" text-anchor="middle">7</text><rect class="uses-cell" x="174.5" y="158.5" width="18" height="18" data-item/><text class="fig-note" x="183.5" y="171.5" text-anchor="middle">8</text><rect class="uses-cell" x="192.5" y="158.5" width="18" height="18" data-item/><text class="fig-note" x="201.5" y="171.5" text-anchor="middle">9</text><rect class="uses-hot" x="174.5" y="122.5" width="18" height="18" data-item/><text class="fig-text" x="183.5" y="135.5" text-anchor="middle">2</text></g>
<rect class="uses-win" x="174.5" y="122.5" width="36" height="36"/>
<g data-count="4"><rect class="uses-cell" x="226.5" y="122.5" width="18" height="18" data-item/><text class="fig-note" x="235.5" y="135.5" text-anchor="middle">1</text><rect class="uses-cell" x="226.5" y="140.5" width="18" height="18" data-item/><text class="fig-note" x="235.5" y="153.5" text-anchor="middle">3</text><rect class="uses-cell" x="244.5" y="140.5" width="18" height="18" data-item/><text class="fig-note" x="253.5" y="153.5" text-anchor="middle">4</text><rect class="uses-hot" x="244.5" y="122.5" width="18" height="18" data-item/><text class="fig-text" x="253.5" y="135.5" text-anchor="middle">2</text></g>
<text class="fig-text" x="156" y="194">2 × 2 = 4</text>
<text class="fig-note" x="8" y="218">at O(1, 0)</text>
<g data-count="9"><rect class="uses-cell" x="8.5" y="226.5" width="18" height="18" data-item/><text class="fig-note" x="17.5" y="239.5" text-anchor="middle">1</text><rect class="uses-cell" x="26.5" y="226.5" width="18" height="18" data-item/><text class="fig-note" x="35.5" y="239.5" text-anchor="middle">2</text><rect class="uses-cell" x="44.5" y="226.5" width="18" height="18" data-item/><text class="fig-note" x="53.5" y="239.5" text-anchor="middle">3</text><rect class="uses-cell" x="26.5" y="244.5" width="18" height="18" data-item/><text class="fig-note" x="35.5" y="257.5" text-anchor="middle">5</text><rect class="uses-cell" x="44.5" y="244.5" width="18" height="18" data-item/><text class="fig-note" x="53.5" y="257.5" text-anchor="middle">6</text><rect class="uses-cell" x="8.5" y="262.5" width="18" height="18" data-item/><text class="fig-note" x="17.5" y="275.5" text-anchor="middle">7</text><rect class="uses-cell" x="26.5" y="262.5" width="18" height="18" data-item/><text class="fig-note" x="35.5" y="275.5" text-anchor="middle">8</text><rect class="uses-cell" x="44.5" y="262.5" width="18" height="18" data-item/><text class="fig-note" x="53.5" y="275.5" text-anchor="middle">9</text><rect class="uses-hot" x="8.5" y="244.5" width="18" height="18" data-item/><text class="fig-text" x="17.5" y="257.5" text-anchor="middle">4</text></g>
<rect class="uses-win" x="8.5" y="244.5" width="36" height="36"/>
<g data-count="4"><rect class="uses-cell" x="78.5" y="226.5" width="18" height="18" data-item/><text class="fig-note" x="87.5" y="239.5" text-anchor="middle">1</text><rect class="uses-cell" x="96.5" y="226.5" width="18" height="18" data-item/><text class="fig-note" x="105.5" y="239.5" text-anchor="middle">2</text><rect class="uses-cell" x="96.5" y="244.5" width="18" height="18" data-item/><text class="fig-note" x="105.5" y="257.5" text-anchor="middle">4</text><rect class="uses-hot" x="78.5" y="244.5" width="18" height="18" data-item/><text class="fig-text" x="87.5" y="257.5" text-anchor="middle">3</text></g>
<text class="fig-text" x="8" y="298">3 × 4 = 12</text>
<text class="fig-note" x="156" y="218">at O(1, 1)</text>
<g data-count="9"><rect class="uses-cell" x="156.5" y="226.5" width="18" height="18" data-item/><text class="fig-note" x="165.5" y="239.5" text-anchor="middle">1</text><rect class="uses-cell" x="174.5" y="226.5" width="18" height="18" data-item/><text class="fig-note" x="183.5" y="239.5" text-anchor="middle">2</text><rect class="uses-cell" x="192.5" y="226.5" width="18" height="18" data-item/><text class="fig-note" x="201.5" y="239.5" text-anchor="middle">3</text><rect class="uses-cell" x="156.5" y="244.5" width="18" height="18" data-item/><text class="fig-note" x="165.5" y="257.5" text-anchor="middle">4</text><rect class="uses-cell" x="192.5" y="244.5" width="18" height="18" data-item/><text class="fig-note" x="201.5" y="257.5" text-anchor="middle">6</text><rect class="uses-cell" x="156.5" y="262.5" width="18" height="18" data-item/><text class="fig-note" x="165.5" y="275.5" text-anchor="middle">7</text><rect class="uses-cell" x="174.5" y="262.5" width="18" height="18" data-item/><text class="fig-note" x="183.5" y="275.5" text-anchor="middle">8</text><rect class="uses-cell" x="192.5" y="262.5" width="18" height="18" data-item/><text class="fig-note" x="201.5" y="275.5" text-anchor="middle">9</text><rect class="uses-hot" x="174.5" y="244.5" width="18" height="18" data-item/><text class="fig-text" x="183.5" y="257.5" text-anchor="middle">5</text></g>
<rect class="uses-win" x="174.5" y="244.5" width="36" height="36"/>
<g data-count="4"><rect class="uses-cell" x="226.5" y="226.5" width="18" height="18" data-item/><text class="fig-note" x="235.5" y="239.5" text-anchor="middle">1</text><rect class="uses-cell" x="244.5" y="226.5" width="18" height="18" data-item/><text class="fig-note" x="253.5" y="239.5" text-anchor="middle">2</text><rect class="uses-cell" x="226.5" y="244.5" width="18" height="18" data-item/><text class="fig-note" x="235.5" y="257.5" text-anchor="middle">3</text><rect class="uses-hot" x="244.5" y="244.5" width="18" height="18" data-item/><text class="fig-text" x="253.5" y="257.5" text-anchor="middle">4</text></g>
<text class="fig-text" x="156" y="298">4 × 5 = 20</text>
<text class="fig-text" x="8" y="322">sum: 37</text>
</svg>
```

```html figure=fanout
<svg viewBox="0 0 300 244" role="img" aria-label="One node, the kernel weight K(0,0), joined to four output nodes. The lines are labelled with the pixel the weight multiplies at each position: times 1, times 2, times 4, times 5. Each output is joined to the loss L, and beside each output is its gradient dL/dO: 1, 2, 3 and 4. A dashed arrow under the drawing points backward, from the loss to the weight.">
<style>.fanout-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .fanout-w { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .fanout-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.7; } .fanout-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .fanout-head { fill: var(--accent); }</style>
<defs><marker id="fanout-back" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fanout-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<path class="fanout-wire" d="M54.2 93.7 L141.5 39.3 M184 34 L252.8 92.2 M55.7 97.6 L140.2 80.0 M184 78 L250.5 96.7 M55.7 102.4 L140.2 120.0 M184 122 L250.5 103.3 M54.2 106.3 L141.5 160.7 M184 166 L252.8 107.8"/>
<circle class="fanout-w" cx="44" cy="100" r="12"/>
<circle class="fanout-node" cx="150" cy="34" r="10"/>
<circle class="fanout-node" cx="150" cy="78" r="10"/>
<circle class="fanout-node" cx="150" cy="122" r="10"/>
<circle class="fanout-node" cx="150" cy="166" r="10"/>
<circle class="fanout-node" cx="262" cy="100" r="12"/>
<text class="fig-text" x="262" y="104" text-anchor="middle">L</text>
<text class="fig-text" x="44" y="130" text-anchor="middle">K(0,0)</text>
<text class="fig-note" x="89" y="60" text-anchor="middle">× 1</text>
<text class="fig-note" x="108" y="79.5" text-anchor="middle">× 2</text>
<text class="fig-note" x="108" y="127.5" text-anchor="middle">× 4</text>
<text class="fig-note" x="89" y="147" text-anchor="middle">× 5</text>
<text class="fig-text" x="166" y="38">1</text>
<text class="fig-text" x="166" y="82">2</text>
<text class="fig-text" x="166" y="126">3</text>
<text class="fig-text" x="166" y="170">4</text>
<text class="fig-note" x="150" y="198" text-anchor="middle">outputs</text>
<text class="fig-note" x="166" y="14">dL/dO</text>
<path class="fanout-back" d="M262 214 H52" marker-end="url(#fanout-back)"/>
<text class="fig-note" x="157" y="234" text-anchor="middle">backward</text>
</svg>
```

```html figure=slide
<svg viewBox="0 0 300 334" role="img" aria-label="The gradient dL/dO, rows 1 2 and 3 4, slides over the input I like a kernel. At the top left window it gives 1 + 4 + 12 + 20 = 37, the gradient of K(0,0). At the top right window, 2 + 6 + 15 + 24 = 47 for K(0,1). At the bottom left, 4 + 10 + 21 + 32 = 67 for K(1,0). At the bottom right, 5 + 12 + 24 + 36 = 77 for K(1,1). The result is the kernel gradient, rows 37 47 and 67 77, and the bias gradient is 10.">
<style>.slide-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .slide-hot { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .slide-tint { fill: var(--accent); fill-opacity: 0.1; stroke: var(--accent); stroke-opacity: 0.7; } .slide-neg { fill: var(--muted); fill-opacity: 0.18; stroke: var(--muted); stroke-opacity: 0.6; } .slide-win { fill: none; stroke: var(--accent); stroke-width: 1.5; } .slide-div { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
<text class="fig-text" x="8" y="16">dL/dO slides</text>
<g data-count="4"><rect class="slide-tint" x="8.5" y="24.5" width="20" height="20" data-item/><text class="fig-text" x="18.5" y="38.5" text-anchor="middle">1</text><rect class="slide-tint" x="28.5" y="24.5" width="20" height="20" data-item/><text class="fig-text" x="38.5" y="38.5" text-anchor="middle">2</text><rect class="slide-tint" x="8.5" y="44.5" width="20" height="20" data-item/><text class="fig-text" x="18.5" y="58.5" text-anchor="middle">3</text><rect class="slide-tint" x="28.5" y="44.5" width="20" height="20" data-item/><text class="fig-text" x="38.5" y="58.5" text-anchor="middle">4</text></g>
<g data-count="9"><rect class="slide-tint" x="8.5" y="80.5" width="22" height="22" data-item/><text class="fig-text" x="19.5" y="95.5" text-anchor="middle">1</text><rect class="slide-tint" x="30.5" y="80.5" width="22" height="22" data-item/><text class="fig-text" x="41.5" y="95.5" text-anchor="middle">2</text><rect class="slide-cell" x="52.5" y="80.5" width="22" height="22" data-item/><text class="fig-note" x="63.5" y="95.5" text-anchor="middle">3</text><rect class="slide-tint" x="8.5" y="102.5" width="22" height="22" data-item/><text class="fig-text" x="19.5" y="117.5" text-anchor="middle">4</text><rect class="slide-tint" x="30.5" y="102.5" width="22" height="22" data-item/><text class="fig-text" x="41.5" y="117.5" text-anchor="middle">5</text><rect class="slide-cell" x="52.5" y="102.5" width="22" height="22" data-item/><text class="fig-note" x="63.5" y="117.5" text-anchor="middle">6</text><rect class="slide-cell" x="8.5" y="124.5" width="22" height="22" data-item/><text class="fig-note" x="19.5" y="139.5" text-anchor="middle">7</text><rect class="slide-cell" x="30.5" y="124.5" width="22" height="22" data-item/><text class="fig-note" x="41.5" y="139.5" text-anchor="middle">8</text><rect class="slide-cell" x="52.5" y="124.5" width="22" height="22" data-item/><text class="fig-note" x="63.5" y="139.5" text-anchor="middle">9</text></g>
<rect class="slide-win" x="8.5" y="80.5" width="44" height="44"/>
<text class="fig-note" x="80" y="94">K(0,0)</text>
<text class="fig-text" x="80" y="114">= 37</text>
<text class="fig-note" x="80" y="134">1+4+12+20</text>
<g data-count="9"><rect class="slide-cell" x="152.5" y="80.5" width="22" height="22" data-item/><text class="fig-note" x="163.5" y="95.5" text-anchor="middle">1</text><rect class="slide-tint" x="174.5" y="80.5" width="22" height="22" data-item/><text class="fig-text" x="185.5" y="95.5" text-anchor="middle">2</text><rect class="slide-tint" x="196.5" y="80.5" width="22" height="22" data-item/><text class="fig-text" x="207.5" y="95.5" text-anchor="middle">3</text><rect class="slide-cell" x="152.5" y="102.5" width="22" height="22" data-item/><text class="fig-note" x="163.5" y="117.5" text-anchor="middle">4</text><rect class="slide-tint" x="174.5" y="102.5" width="22" height="22" data-item/><text class="fig-text" x="185.5" y="117.5" text-anchor="middle">5</text><rect class="slide-tint" x="196.5" y="102.5" width="22" height="22" data-item/><text class="fig-text" x="207.5" y="117.5" text-anchor="middle">6</text><rect class="slide-cell" x="152.5" y="124.5" width="22" height="22" data-item/><text class="fig-note" x="163.5" y="139.5" text-anchor="middle">7</text><rect class="slide-cell" x="174.5" y="124.5" width="22" height="22" data-item/><text class="fig-note" x="185.5" y="139.5" text-anchor="middle">8</text><rect class="slide-cell" x="196.5" y="124.5" width="22" height="22" data-item/><text class="fig-note" x="207.5" y="139.5" text-anchor="middle">9</text></g>
<rect class="slide-win" x="174.5" y="80.5" width="44" height="44"/>
<text class="fig-note" x="224" y="94">K(0,1)</text>
<text class="fig-text" x="224" y="114">= 47</text>
<text class="fig-note" x="224" y="134">2+6+15+24</text>
<g data-count="9"><rect class="slide-cell" x="8.5" y="172.5" width="22" height="22" data-item/><text class="fig-note" x="19.5" y="187.5" text-anchor="middle">1</text><rect class="slide-cell" x="30.5" y="172.5" width="22" height="22" data-item/><text class="fig-note" x="41.5" y="187.5" text-anchor="middle">2</text><rect class="slide-cell" x="52.5" y="172.5" width="22" height="22" data-item/><text class="fig-note" x="63.5" y="187.5" text-anchor="middle">3</text><rect class="slide-tint" x="8.5" y="194.5" width="22" height="22" data-item/><text class="fig-text" x="19.5" y="209.5" text-anchor="middle">4</text><rect class="slide-tint" x="30.5" y="194.5" width="22" height="22" data-item/><text class="fig-text" x="41.5" y="209.5" text-anchor="middle">5</text><rect class="slide-cell" x="52.5" y="194.5" width="22" height="22" data-item/><text class="fig-note" x="63.5" y="209.5" text-anchor="middle">6</text><rect class="slide-tint" x="8.5" y="216.5" width="22" height="22" data-item/><text class="fig-text" x="19.5" y="231.5" text-anchor="middle">7</text><rect class="slide-tint" x="30.5" y="216.5" width="22" height="22" data-item/><text class="fig-text" x="41.5" y="231.5" text-anchor="middle">8</text><rect class="slide-cell" x="52.5" y="216.5" width="22" height="22" data-item/><text class="fig-note" x="63.5" y="231.5" text-anchor="middle">9</text></g>
<rect class="slide-win" x="8.5" y="194.5" width="44" height="44"/>
<text class="fig-note" x="80" y="186">K(1,0)</text>
<text class="fig-text" x="80" y="206">= 67</text>
<text class="fig-note" x="80" y="226">4+10+21+32</text>
<g data-count="9"><rect class="slide-cell" x="152.5" y="172.5" width="22" height="22" data-item/><text class="fig-note" x="163.5" y="187.5" text-anchor="middle">1</text><rect class="slide-cell" x="174.5" y="172.5" width="22" height="22" data-item/><text class="fig-note" x="185.5" y="187.5" text-anchor="middle">2</text><rect class="slide-cell" x="196.5" y="172.5" width="22" height="22" data-item/><text class="fig-note" x="207.5" y="187.5" text-anchor="middle">3</text><rect class="slide-cell" x="152.5" y="194.5" width="22" height="22" data-item/><text class="fig-note" x="163.5" y="209.5" text-anchor="middle">4</text><rect class="slide-tint" x="174.5" y="194.5" width="22" height="22" data-item/><text class="fig-text" x="185.5" y="209.5" text-anchor="middle">5</text><rect class="slide-tint" x="196.5" y="194.5" width="22" height="22" data-item/><text class="fig-text" x="207.5" y="209.5" text-anchor="middle">6</text><rect class="slide-cell" x="152.5" y="216.5" width="22" height="22" data-item/><text class="fig-note" x="163.5" y="231.5" text-anchor="middle">7</text><rect class="slide-tint" x="174.5" y="216.5" width="22" height="22" data-item/><text class="fig-text" x="185.5" y="231.5" text-anchor="middle">8</text><rect class="slide-tint" x="196.5" y="216.5" width="22" height="22" data-item/><text class="fig-text" x="207.5" y="231.5" text-anchor="middle">9</text></g>
<rect class="slide-win" x="174.5" y="194.5" width="44" height="44"/>
<text class="fig-note" x="224" y="186">K(1,1)</text>
<text class="fig-text" x="224" y="206">= 77</text>
<text class="fig-note" x="224" y="226">5+12+24+36</text>
<text class="fig-text" x="8" y="270">dL/dK</text>
<g data-count="4"><rect class="slide-hot" x="8.5" y="278.5" width="24" height="24" data-item/><text class="fig-text" x="20.5" y="294.5" text-anchor="middle">37</text><rect class="slide-hot" x="32.5" y="278.5" width="24" height="24" data-item/><text class="fig-text" x="44.5" y="294.5" text-anchor="middle">47</text><rect class="slide-hot" x="8.5" y="302.5" width="24" height="24" data-item/><text class="fig-text" x="20.5" y="318.5" text-anchor="middle">67</text><rect class="slide-hot" x="32.5" y="302.5" width="24" height="24" data-item/><text class="fig-text" x="44.5" y="318.5" text-anchor="middle">77</text></g>
<text class="fig-note" x="80" y="300">dL/db = 1 + 2 + 3 + 4 = 10</text>
</svg>
```

```html figure=poolback
<svg viewBox="0 0 300 310" role="img" aria-label="Top: a 4 by 4 input in four 2 by 2 blocks; the largest value of each block is marked: 6, 8, 9 and 6. Max pooling gives the output 6 8 and 9 6, and the gradient arriving from the layer after is 1 2 and 3 4. Bottom left, max pooling backward: each block sends its whole gradient to the cell that held the maximum, 1, 2, 3 and 4, and 0 to the other twelve cells. Bottom right, average pooling backward: every cell of a block gets a quarter of its gradient, 0.25, 0.5, 0.75 and 1.">
<style>.poolback-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .poolback-hot { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .poolback-tint { fill: var(--accent); fill-opacity: 0.1; stroke: var(--accent); stroke-opacity: 0.7; } .poolback-neg { fill: var(--muted); fill-opacity: 0.18; stroke: var(--muted); stroke-opacity: 0.6; } .poolback-win { fill: none; stroke: var(--accent); stroke-width: 1.5; } .poolback-div { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
<defs><marker id="poolback-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<text class="fig-text" x="8" y="16">input</text>
<text class="fig-text" x="160" y="16">output</text>
<text class="fig-text" x="232" y="16">dL/dO</text>
<g data-count="16"><rect class="poolback-cell" x="8.5" y="24.5" width="30" height="30" data-item/><text class="fig-note" x="23.5" y="43.5" text-anchor="middle">1</text><rect class="poolback-cell" x="38.5" y="24.5" width="30" height="30" data-item/><text class="fig-note" x="53.5" y="43.5" text-anchor="middle">3</text><rect class="poolback-cell" x="68.5" y="24.5" width="30" height="30" data-item/><text class="fig-note" x="83.5" y="43.5" text-anchor="middle">2</text><rect class="poolback-cell" x="98.5" y="24.5" width="30" height="30" data-item/><text class="fig-note" x="113.5" y="43.5" text-anchor="middle">4</text><rect class="poolback-cell" x="8.5" y="54.5" width="30" height="30" data-item/><text class="fig-note" x="23.5" y="73.5" text-anchor="middle">5</text><rect class="poolback-cell" x="98.5" y="54.5" width="30" height="30" data-item/><text class="fig-note" x="113.5" y="73.5" text-anchor="middle">7</text><rect class="poolback-cell" x="38.5" y="84.5" width="30" height="30" data-item/><text class="fig-note" x="53.5" y="103.5" text-anchor="middle">2</text><rect class="poolback-cell" x="68.5" y="84.5" width="30" height="30" data-item/><text class="fig-note" x="83.5" y="103.5" text-anchor="middle">1</text><rect class="poolback-cell" x="98.5" y="84.5" width="30" height="30" data-item/><text class="fig-note" x="113.5" y="103.5" text-anchor="middle">3</text><rect class="poolback-cell" x="8.5" y="114.5" width="30" height="30" data-item/><text class="fig-note" x="23.5" y="133.5" text-anchor="middle">4</text><rect class="poolback-cell" x="38.5" y="114.5" width="30" height="30" data-item/><text class="fig-note" x="53.5" y="133.5" text-anchor="middle">7</text><rect class="poolback-cell" x="68.5" y="114.5" width="30" height="30" data-item/><text class="fig-note" x="83.5" y="133.5" text-anchor="middle">5</text><rect class="poolback-hot" x="38.5" y="54.5" width="30" height="30" data-item/><text class="fig-text" x="53.5" y="73.5" text-anchor="middle">6</text><rect class="poolback-hot" x="68.5" y="54.5" width="30" height="30" data-item/><text class="fig-text" x="83.5" y="73.5" text-anchor="middle">8</text><rect class="poolback-hot" x="8.5" y="84.5" width="30" height="30" data-item/><text class="fig-text" x="23.5" y="103.5" text-anchor="middle">9</text><rect class="poolback-hot" x="98.5" y="114.5" width="30" height="30" data-item/><text class="fig-text" x="113.5" y="133.5" text-anchor="middle">6</text></g>
<path class="poolback-div" d="M68.5 24.5 V144.5 M8.5 84.5 H128.5"/>
<path class="fig-line" d="M134 54.5 H156" marker-end="url(#poolback-arrow)"/>
<text class="fig-note" x="145" y="46" text-anchor="middle">max</text>
<g data-count="4"><rect class="poolback-cell" x="160.5" y="24.5" width="30" height="30" data-item/><text class="fig-note" x="175.5" y="43.5" text-anchor="middle">6</text><rect class="poolback-cell" x="190.5" y="24.5" width="30" height="30" data-item/><text class="fig-note" x="205.5" y="43.5" text-anchor="middle">8</text><rect class="poolback-cell" x="160.5" y="54.5" width="30" height="30" data-item/><text class="fig-note" x="175.5" y="73.5" text-anchor="middle">9</text><rect class="poolback-cell" x="190.5" y="54.5" width="30" height="30" data-item/><text class="fig-note" x="205.5" y="73.5" text-anchor="middle">6</text></g>
<g data-count="4"><rect class="poolback-tint" x="232.5" y="24.5" width="30" height="30" data-item/><text class="fig-text" x="247.5" y="43.5" text-anchor="middle">1</text><rect class="poolback-tint" x="262.5" y="24.5" width="30" height="30" data-item/><text class="fig-text" x="277.5" y="43.5" text-anchor="middle">2</text><rect class="poolback-tint" x="232.5" y="54.5" width="30" height="30" data-item/><text class="fig-text" x="247.5" y="73.5" text-anchor="middle">3</text><rect class="poolback-tint" x="262.5" y="54.5" width="30" height="30" data-item/><text class="fig-text" x="277.5" y="73.5" text-anchor="middle">4</text></g>
<text class="fig-text" x="8" y="172">max pooling</text>
<g data-count="16"><rect class="poolback-cell" x="8.5" y="180.5" width="30" height="30" data-item/><text class="fig-note" x="23.5" y="199.5" text-anchor="middle">0</text><rect class="poolback-cell" x="38.5" y="180.5" width="30" height="30" data-item/><text class="fig-note" x="53.5" y="199.5" text-anchor="middle">0</text><rect class="poolback-cell" x="68.5" y="180.5" width="30" height="30" data-item/><text class="fig-note" x="83.5" y="199.5" text-anchor="middle">0</text><rect class="poolback-cell" x="98.5" y="180.5" width="30" height="30" data-item/><text class="fig-note" x="113.5" y="199.5" text-anchor="middle">0</text><rect class="poolback-cell" x="8.5" y="210.5" width="30" height="30" data-item/><text class="fig-note" x="23.5" y="229.5" text-anchor="middle">0</text><rect class="poolback-cell" x="98.5" y="210.5" width="30" height="30" data-item/><text class="fig-note" x="113.5" y="229.5" text-anchor="middle">0</text><rect class="poolback-cell" x="38.5" y="240.5" width="30" height="30" data-item/><text class="fig-note" x="53.5" y="259.5" text-anchor="middle">0</text><rect class="poolback-cell" x="68.5" y="240.5" width="30" height="30" data-item/><text class="fig-note" x="83.5" y="259.5" text-anchor="middle">0</text><rect class="poolback-cell" x="98.5" y="240.5" width="30" height="30" data-item/><text class="fig-note" x="113.5" y="259.5" text-anchor="middle">0</text><rect class="poolback-cell" x="8.5" y="270.5" width="30" height="30" data-item/><text class="fig-note" x="23.5" y="289.5" text-anchor="middle">0</text><rect class="poolback-cell" x="38.5" y="270.5" width="30" height="30" data-item/><text class="fig-note" x="53.5" y="289.5" text-anchor="middle">0</text><rect class="poolback-cell" x="68.5" y="270.5" width="30" height="30" data-item/><text class="fig-note" x="83.5" y="289.5" text-anchor="middle">0</text><rect class="poolback-hot" x="38.5" y="210.5" width="30" height="30" data-item/><text class="fig-text" x="53.5" y="229.5" text-anchor="middle">1</text><rect class="poolback-hot" x="68.5" y="210.5" width="30" height="30" data-item/><text class="fig-text" x="83.5" y="229.5" text-anchor="middle">2</text><rect class="poolback-hot" x="8.5" y="240.5" width="30" height="30" data-item/><text class="fig-text" x="23.5" y="259.5" text-anchor="middle">3</text><rect class="poolback-hot" x="98.5" y="270.5" width="30" height="30" data-item/><text class="fig-text" x="113.5" y="289.5" text-anchor="middle">4</text></g>
<path class="poolback-div" d="M68.5 180.5 V300.5 M8.5 240.5 H128.5"/>
<text class="fig-text" x="172" y="172">average pooling</text>
<g data-count="16"><rect class="poolback-tint" x="172.5" y="180.5" width="30" height="30" data-item/><text class="fig-text" x="187.5" y="199.5" text-anchor="middle">0.25</text><rect class="poolback-tint" x="202.5" y="180.5" width="30" height="30" data-item/><text class="fig-text" x="217.5" y="199.5" text-anchor="middle">0.25</text><rect class="poolback-tint" x="232.5" y="180.5" width="30" height="30" data-item/><text class="fig-text" x="247.5" y="199.5" text-anchor="middle">0.5</text><rect class="poolback-tint" x="262.5" y="180.5" width="30" height="30" data-item/><text class="fig-text" x="277.5" y="199.5" text-anchor="middle">0.5</text><rect class="poolback-tint" x="172.5" y="210.5" width="30" height="30" data-item/><text class="fig-text" x="187.5" y="229.5" text-anchor="middle">0.25</text><rect class="poolback-tint" x="202.5" y="210.5" width="30" height="30" data-item/><text class="fig-text" x="217.5" y="229.5" text-anchor="middle">0.25</text><rect class="poolback-tint" x="232.5" y="210.5" width="30" height="30" data-item/><text class="fig-text" x="247.5" y="229.5" text-anchor="middle">0.5</text><rect class="poolback-tint" x="262.5" y="210.5" width="30" height="30" data-item/><text class="fig-text" x="277.5" y="229.5" text-anchor="middle">0.5</text><rect class="poolback-tint" x="172.5" y="240.5" width="30" height="30" data-item/><text class="fig-text" x="187.5" y="259.5" text-anchor="middle">0.75</text><rect class="poolback-tint" x="202.5" y="240.5" width="30" height="30" data-item/><text class="fig-text" x="217.5" y="259.5" text-anchor="middle">0.75</text><rect class="poolback-tint" x="232.5" y="240.5" width="30" height="30" data-item/><text class="fig-text" x="247.5" y="259.5" text-anchor="middle">1</text><rect class="poolback-tint" x="262.5" y="240.5" width="30" height="30" data-item/><text class="fig-text" x="277.5" y="259.5" text-anchor="middle">1</text><rect class="poolback-tint" x="172.5" y="270.5" width="30" height="30" data-item/><text class="fig-text" x="187.5" y="289.5" text-anchor="middle">0.75</text><rect class="poolback-tint" x="202.5" y="270.5" width="30" height="30" data-item/><text class="fig-text" x="217.5" y="289.5" text-anchor="middle">0.75</text><rect class="poolback-tint" x="232.5" y="270.5" width="30" height="30" data-item/><text class="fig-text" x="247.5" y="289.5" text-anchor="middle">1</text><rect class="poolback-tint" x="262.5" y="270.5" width="30" height="30" data-item/><text class="fig-text" x="277.5" y="289.5" text-anchor="middle">1</text></g>
<path class="poolback-div" d="M232.5 180.5 V300.5 M172.5 240.5 H292.5"/>
</svg>
```

```html figure=chain
<svg viewBox="0 0 300 366" role="img" aria-label="The small network from top to bottom, joined by arrows: image, 8 by 8 with a vertical line; conv1 with filters A and B, 6 by 6 by 2; ReLU, 6 by 6 by 2; max pool, 3 by 3 by 2; conv2 with weights 0.25, giving 4.5 and 1.0; ReLU, leaving 4.5 and 1.0; fully connected, z = 0.875 and minus 0.875; softmax, p = 0.852 and 0.148; loss, L = 0.160. Conv1 is highlighted. A dashed arrow on the left runs up from the loss to conv1: the backward pass.">
<style>.chain-back { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-dasharray: 5 3; } .chain-head { fill: var(--accent); } .chain-focus { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
<defs><marker id="chain-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="chain-bhead" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="chain-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
<rect class="fig-box" id="chain-b0" x="60.5" y="28.5" width="110" height="24" rx="4"/>
<text class="fig-text" x="115" y="44" text-anchor="middle">image</text>
<text class="fig-note" x="180" y="44">8 × 8</text>
<path class="fig-line" d="M115 52.5 V66.5" marker-end="url(#chain-arrow)" data-to="chain-b1"/>
<rect class="chain-focus" id="chain-b1" x="60.5" y="66.5" width="110" height="24" rx="4"/>
<text class="fig-text" x="115" y="82" text-anchor="middle">conv1</text>
<text class="fig-note" x="180" y="82">6 × 6 × 2</text>
<path class="fig-line" d="M115 90.5 V104.5" marker-end="url(#chain-arrow)" data-to="chain-b2"/>
<rect class="fig-box" id="chain-b2" x="60.5" y="104.5" width="110" height="24" rx="4"/>
<text class="fig-text" x="115" y="120" text-anchor="middle">ReLU</text>
<text class="fig-note" x="180" y="120">6 × 6 × 2</text>
<path class="fig-line" d="M115 128.5 V142.5" marker-end="url(#chain-arrow)" data-to="chain-b3"/>
<rect class="fig-box" id="chain-b3" x="60.5" y="142.5" width="110" height="24" rx="4"/>
<text class="fig-text" x="115" y="158" text-anchor="middle">max pool</text>
<text class="fig-note" x="180" y="158">3 × 3 × 2</text>
<path class="fig-line" d="M115 166.5 V180.5" marker-end="url(#chain-arrow)" data-to="chain-b4"/>
<rect class="fig-box" id="chain-b4" x="60.5" y="180.5" width="110" height="24" rx="4"/>
<text class="fig-text" x="115" y="196" text-anchor="middle">conv2</text>
<text class="fig-note" x="180" y="196">4.5, 1.0</text>
<path class="fig-line" d="M115 204.5 V218.5" marker-end="url(#chain-arrow)" data-to="chain-b5"/>
<rect class="fig-box" id="chain-b5" x="60.5" y="218.5" width="110" height="24" rx="4"/>
<text class="fig-text" x="115" y="234" text-anchor="middle">ReLU</text>
<text class="fig-note" x="180" y="234">4.5, 1.0</text>
<path class="fig-line" d="M115 242.5 V256.5" marker-end="url(#chain-arrow)" data-to="chain-b6"/>
<rect class="fig-box" id="chain-b6" x="60.5" y="256.5" width="110" height="24" rx="4"/>
<text class="fig-text" x="115" y="272" text-anchor="middle">fully connected</text>
<text class="fig-note" x="180" y="272">0.875, −0.875</text>
<path class="fig-line" d="M115 280.5 V294.5" marker-end="url(#chain-arrow)" data-to="chain-b7"/>
<rect class="fig-box" id="chain-b7" x="60.5" y="294.5" width="110" height="24" rx="4"/>
<text class="fig-text" x="115" y="310" text-anchor="middle">softmax</text>
<text class="fig-note" x="180" y="310">0.852, 0.148</text>
<path class="fig-line" d="M115 318.5 V332.5" marker-end="url(#chain-arrow)" data-to="chain-b8"/>
<rect class="fig-box" id="chain-b8" x="60.5" y="332.5" width="110" height="24" rx="4"/>
<text class="fig-text" x="115" y="348" text-anchor="middle">loss</text>
<text class="fig-note" x="180" y="348">0.160</text>
<path class="chain-back" d="M60 344 H40 V78 H60" marker-end="url(#chain-bhead)" data-to="chain-b1"/>
</svg>
```

```html figure=filtera
<svg viewBox="0 0 300 366" role="img" aria-label="Top: the 6 by 6 map of filter A after ReLU, all 0 except column 2, which holds 4, 6, 6, 6, 6, 4. It is split into nine 2 by 2 pooling blocks. Three winners, the 6s at rows 1, 2 and 4 of column 2, are highlighted: each receives minus 0.0185 and keeps it. Six winners of blocks of zeros are grey: ReLU stops their gradient. Middle: the patch of the image under the filter at each kept cell is the same, a column of 1s in the middle. Bottom: the filter A gradient is that patch times minus 0.0185, three times: minus 0.0555 down the middle column, 0 elsewhere.">
<style>.filtera-cell { fill: var(--surface); stroke: var(--muted); stroke-opacity: 0.6; } .filtera-hot { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .filtera-tint { fill: var(--accent); fill-opacity: 0.1; stroke: var(--accent); stroke-opacity: 0.7; } .filtera-neg { fill: var(--muted); fill-opacity: 0.18; stroke: var(--muted); stroke-opacity: 0.6; } .filtera-win { fill: none; stroke: var(--accent); stroke-width: 1.5; } .filtera-div { fill: none; stroke: var(--fg); stroke-width: 1.5; }</style>
<text class="fig-text" x="8" y="16">A after ReLU</text>
<g data-count="36"><rect class="filtera-neg" x="8.5" y="24.5" width="22" height="22" data-item/><text class="fig-text" x="19.5" y="39.5" text-anchor="middle">0</text><rect class="filtera-cell" x="30.5" y="24.5" width="22" height="22" data-item/><text class="fig-note" x="41.5" y="39.5" text-anchor="middle">0</text><rect class="filtera-cell" x="52.5" y="24.5" width="22" height="22" data-item/><text class="fig-note" x="63.5" y="39.5" text-anchor="middle">4</text><rect class="filtera-cell" x="74.5" y="24.5" width="22" height="22" data-item/><text class="fig-note" x="85.5" y="39.5" text-anchor="middle">0</text><rect class="filtera-neg" x="96.5" y="24.5" width="22" height="22" data-item/><text class="fig-text" x="107.5" y="39.5" text-anchor="middle">0</text><rect class="filtera-cell" x="118.5" y="24.5" width="22" height="22" data-item/><text class="fig-note" x="129.5" y="39.5" text-anchor="middle">0</text><rect class="filtera-cell" x="8.5" y="46.5" width="22" height="22" data-item/><text class="fig-note" x="19.5" y="61.5" text-anchor="middle">0</text><rect class="filtera-cell" x="30.5" y="46.5" width="22" height="22" data-item/><text class="fig-note" x="41.5" y="61.5" text-anchor="middle">0</text><rect class="filtera-cell" x="74.5" y="46.5" width="22" height="22" data-item/><text class="fig-note" x="85.5" y="61.5" text-anchor="middle">0</text><rect class="filtera-cell" x="96.5" y="46.5" width="22" height="22" data-item/><text class="fig-note" x="107.5" y="61.5" text-anchor="middle">0</text><rect class="filtera-cell" x="118.5" y="46.5" width="22" height="22" data-item/><text class="fig-note" x="129.5" y="61.5" text-anchor="middle">0</text><rect class="filtera-neg" x="8.5" y="68.5" width="22" height="22" data-item/><text class="fig-text" x="19.5" y="83.5" text-anchor="middle">0</text><rect class="filtera-cell" x="30.5" y="68.5" width="22" height="22" data-item/><text class="fig-note" x="41.5" y="83.5" text-anchor="middle">0</text><rect class="filtera-cell" x="74.5" y="68.5" width="22" height="22" data-item/><text class="fig-note" x="85.5" y="83.5" text-anchor="middle">0</text><rect class="filtera-neg" x="96.5" y="68.5" width="22" height="22" data-item/><text class="fig-text" x="107.5" y="83.5" text-anchor="middle">0</text><rect class="filtera-cell" x="118.5" y="68.5" width="22" height="22" data-item/><text class="fig-note" x="129.5" y="83.5" text-anchor="middle">0</text><rect class="filtera-cell" x="8.5" y="90.5" width="22" height="22" data-item/><text class="fig-note" x="19.5" y="105.5" text-anchor="middle">0</text><rect class="filtera-cell" x="30.5" y="90.5" width="22" height="22" data-item/><text class="fig-note" x="41.5" y="105.5" text-anchor="middle">0</text><rect class="filtera-cell" x="52.5" y="90.5" width="22" height="22" data-item/><text class="fig-note" x="63.5" y="105.5" text-anchor="middle">6</text><rect class="filtera-cell" x="74.5" y="90.5" width="22" height="22" data-item/><text class="fig-note" x="85.5" y="105.5" text-anchor="middle">0</text><rect class="filtera-cell" x="96.5" y="90.5" width="22" height="22" data-item/><text class="fig-note" x="107.5" y="105.5" text-anchor="middle">0</text><rect class="filtera-cell" x="118.5" y="90.5" width="22" height="22" data-item/><text class="fig-note" x="129.5" y="105.5" text-anchor="middle">0</text><rect class="filtera-neg" x="8.5" y="112.5" width="22" height="22" data-item/><text class="fig-text" x="19.5" y="127.5" text-anchor="middle">0</text><rect class="filtera-cell" x="30.5" y="112.5" width="22" height="22" data-item/><text class="fig-note" x="41.5" y="127.5" text-anchor="middle">0</text><rect class="filtera-cell" x="74.5" y="112.5" width="22" height="22" data-item/><text class="fig-note" x="85.5" y="127.5" text-anchor="middle">0</text><rect class="filtera-neg" x="96.5" y="112.5" width="22" height="22" data-item/><text class="fig-text" x="107.5" y="127.5" text-anchor="middle">0</text><rect class="filtera-cell" x="118.5" y="112.5" width="22" height="22" data-item/><text class="fig-note" x="129.5" y="127.5" text-anchor="middle">0</text><rect class="filtera-cell" x="8.5" y="134.5" width="22" height="22" data-item/><text class="fig-note" x="19.5" y="149.5" text-anchor="middle">0</text><rect class="filtera-cell" x="30.5" y="134.5" width="22" height="22" data-item/><text class="fig-note" x="41.5" y="149.5" text-anchor="middle">0</text><rect class="filtera-cell" x="52.5" y="134.5" width="22" height="22" data-item/><text class="fig-note" x="63.5" y="149.5" text-anchor="middle">4</text><rect class="filtera-cell" x="74.5" y="134.5" width="22" height="22" data-item/><text class="fig-note" x="85.5" y="149.5" text-anchor="middle">0</text><rect class="filtera-cell" x="96.5" y="134.5" width="22" height="22" data-item/><text class="fig-note" x="107.5" y="149.5" text-anchor="middle">0</text><rect class="filtera-cell" x="118.5" y="134.5" width="22" height="22" data-item/><text class="fig-note" x="129.5" y="149.5" text-anchor="middle">0</text><rect class="filtera-hot" x="52.5" y="46.5" width="22" height="22" data-item/><text class="fig-text" x="63.5" y="61.5" text-anchor="middle">6</text><rect class="filtera-hot" x="52.5" y="68.5" width="22" height="22" data-item/><text class="fig-text" x="63.5" y="83.5" text-anchor="middle">6</text><rect class="filtera-hot" x="52.5" y="112.5" width="22" height="22" data-item/><text class="fig-text" x="63.5" y="127.5" text-anchor="middle">6</text></g>
<path class="filtera-div" d="M52.5 24.5 V156.5 M96.5 24.5 V156.5 M8.5 68.5 H140.5 M8.5 112.5 H140.5"/>
<text class="fig-text" x="152" y="64">3 winners keep</text>
<text class="fig-text" x="152" y="78">−0.0185 each</text>
<text class="fig-note" x="152" y="110">6 winners of zeros:</text>
<text class="fig-note" x="152" y="124">ReLU stops them</text>
<text class="fig-text" x="8" y="180">patch under A</text>
<g data-count="9"><rect class="filtera-cell" x="8.5" y="188.5" width="22" height="22" data-item/><text class="fig-note" x="19.5" y="203.5" text-anchor="middle">0</text><rect class="filtera-cell" x="30.5" y="188.5" width="22" height="22" data-item/><text class="fig-text" x="41.5" y="203.5" text-anchor="middle">1</text><rect class="filtera-cell" x="52.5" y="188.5" width="22" height="22" data-item/><text class="fig-note" x="63.5" y="203.5" text-anchor="middle">0</text><rect class="filtera-cell" x="8.5" y="210.5" width="22" height="22" data-item/><text class="fig-note" x="19.5" y="225.5" text-anchor="middle">0</text><rect class="filtera-cell" x="30.5" y="210.5" width="22" height="22" data-item/><text class="fig-text" x="41.5" y="225.5" text-anchor="middle">1</text><rect class="filtera-cell" x="52.5" y="210.5" width="22" height="22" data-item/><text class="fig-note" x="63.5" y="225.5" text-anchor="middle">0</text><rect class="filtera-cell" x="8.5" y="232.5" width="22" height="22" data-item/><text class="fig-note" x="19.5" y="247.5" text-anchor="middle">0</text><rect class="filtera-cell" x="30.5" y="232.5" width="22" height="22" data-item/><text class="fig-text" x="41.5" y="247.5" text-anchor="middle">1</text><rect class="filtera-cell" x="52.5" y="232.5" width="22" height="22" data-item/><text class="fig-note" x="63.5" y="247.5" text-anchor="middle">0</text></g>
<text class="fig-text" x="88" y="216">× (−0.0185)</text>
<text class="fig-text" x="88" y="234">× 3 kept cells</text>
<text class="fig-text" x="8" y="276">gradient of A</text>
<g data-count="9"><rect class="filtera-cell" x="8.5" y="284.5" width="56" height="24" data-item/><text class="fig-note" x="36.5" y="300.5" text-anchor="middle">0</text><rect class="filtera-cell" x="120.5" y="284.5" width="56" height="24" data-item/><text class="fig-note" x="148.5" y="300.5" text-anchor="middle">0</text><rect class="filtera-cell" x="8.5" y="308.5" width="56" height="24" data-item/><text class="fig-note" x="36.5" y="324.5" text-anchor="middle">0</text><rect class="filtera-cell" x="120.5" y="308.5" width="56" height="24" data-item/><text class="fig-note" x="148.5" y="324.5" text-anchor="middle">0</text><rect class="filtera-cell" x="8.5" y="332.5" width="56" height="24" data-item/><text class="fig-note" x="36.5" y="348.5" text-anchor="middle">0</text><rect class="filtera-cell" x="120.5" y="332.5" width="56" height="24" data-item/><text class="fig-note" x="148.5" y="348.5" text-anchor="middle">0</text><rect class="filtera-hot" x="64.5" y="284.5" width="56" height="24" data-item/><text class="fig-text" x="92.5" y="300.5" text-anchor="middle">−0.0555</text><rect class="filtera-hot" x="64.5" y="308.5" width="56" height="24" data-item/><text class="fig-text" x="92.5" y="324.5" text-anchor="middle">−0.0555</text><rect class="filtera-hot" x="64.5" y="332.5" width="56" height="24" data-item/><text class="fig-text" x="92.5" y="348.5" text-anchor="middle">−0.0555</text></g>
</svg>
```
