---
title: "[Draft] How a CNN learns its kernels: backpropagation through convolution and pooling"
date: 2026-12-20
description: "A kernel's values are weights, trained by gradient descent like any other. One kernel is used at every position, so its gradient adds up a share from each position, and that sum is itself a convolution. Pooling has no weights, and on the way back it sends the gradient to the cells that made its output."
---

The kernels in [Convolution, ReLU and pooling, one step at a time](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/) were given as part of the problem. In a trained CNN nobody writes them. They start as random numbers, and training changes them until they respond to patterns that help with the task. Training uses the same two passes as the fully connected networks of weeks 6 and 7: a forward pass that computes the loss, and a backward pass that works out the gradient of the loss for every weight ([Backpropagation through the network](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/), worked by hand in [Backpropagation by hand: errors, gradients and one update](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/)). Two parts of a CNN behave differently on the way back. A kernel is used at every position of its input, so its gradient collects a share from each position. A pooling layer has no weights, but it still has to pass the gradient on to the cells it read.

## The kernel's values are weights

A kernel is updated by the gradient descent rule of every earlier week:

$$
K_{\text{new}} = K_{\text{old}} - \eta \, \frac{\partial L}{\partial K}
$$

Here $K$ stands for the kernel's values, all of them. $L$ is the loss, $\eta$ (eta) is the learning rate, and $\partial L / \partial K$ is a grid of gradients with the same shape as the kernel, one for each weight. For a 3 by 3 kernel on one channel that is nine weights, and each has its own gradient and moves by its own step. The filter's bias $b$ is updated the same way, with its own gradient $\partial L / \partial b$.

The letter $K$ is also used for the kernel's size, as in a $K \times K$ filter, so the update is easy to misread as changing the size. It changes only the values. The size, the number of filters and the stride are hyperparameters, fixed by the designer before training ([Convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/#who-chooses-the-kernel)). Every learnable number of the filter is updated at each step: a 3 by 3 filter on an input of 64 channels has $3 \times 3 \times 64 + 1 = 577$ of them, the weights plus one bias ([Convolution across colour channels](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/)).

The kernels start as small random numbers, for the reason given in [Depth, width and designing a network that trains well](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/#starting-weights-random-never-all-zero): if every filter of a layer started with the same values, every filter would get the same gradient and stay the same as the others, and the layer would learn one pattern many times.

## From random numbers to edge detectors

```figure
learned
Training turns random starting values into kernels that find edges. These three are typical of a first layer: one for vertical edges, one for horizontal edges and one for diagonal edges.
```

After training, the first layer's kernels respond to edges at different angles and of different sizes. Each of the three in the figure compares two sides of its window. The vertical edge kernel gives a large value where the right side is brighter than the left, the horizontal one where the bottom is brighter than the top, and the diagonal one where the part below its diagonal is brighter than the part above. A trained network's kernels look like these patterns but hold untidy decimals; the whole numbers here make the patterns easy to read.

Later layers combine these edges into textures, corners and larger patterns, and nobody tells the network to look for any of them ([Convolution, ReLU and pooling, one step at a time](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/#where-the-filter-values-come-from)).

## The gradient of one kernel weight, worked

The input is 3 by 3 and the kernel 2 by 2, at stride 1 with no padding, so the output is 2 by 2 ($3 - 2 + 1 = 2$ each way):

$$
I = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{bmatrix}, \qquad
K = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}
$$

Positions count from 0, as in [Convolution, ReLU and pooling, one step at a time](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/#the-operation-written-out), so $K(0, 0)$ is the top left weight and $O(i, j)$ is the output at row $i$ and column $j$. (Some write-ups number the weights $w_{11}$ to $w_{22}$; $w_{11}$ is $K(0, 0)$.) The kernel computes the top left pixel of its window minus the bottom right one, so every output is $-4$: $1 - 5$, $2 - 6$, $4 - 8$ and $5 - 9$. The bias is 0.

The layers after the convolution and the loss are not shown. All that reaches the convolution from them is the gradient of the loss for each of its outputs:

$$
\frac{\partial L}{\partial O} = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}
$$

The gradient of the loss with respect to a layer's output, handed back by the layers after it, is called the **upstream gradient**. When an activation follows the convolution, it is the error $\delta$ of [Backpropagation by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/#the-three-rules), one entry per output value.

Before looking at the panels, work out which pixel $K(0, 0)$ multiplies at each of the four positions.

```figure
uses
K(0, 0) at each of the four output positions. It always sits on the top left cell of the window, so it meets a different pixel each time, and each product is that pixel times the upstream gradient at that position.
```

$K(0, 0)$ multiplies pixel 1 at $O(0, 0)$, pixel 2 at $O(0, 1)$, pixel 4 at $O(1, 0)$ and pixel 5 at $O(1, 1)$. At each position the gradient follows rule 3 of week 7: the input the weight multiplied, times the upstream gradient there. The four products add up:

$$
\frac{\partial L}{\partial K(0,0)} = 1 \times 1 + 2 \times 2 + 3 \times 4 + 4 \times 5 = 1 + 4 + 12 + 20 = 37
$$

## Why the gradients add

```figure
fanout
One weight reaches the loss along four paths, one through each output. Each path carries the pixel the weight multiplied there, times that output's gradient.
```

A weight of a fully connected layer feeds one neuron, so its gradient is one product. A kernel weight is shared: the same number is used at every position, so it feeds every output of the map. When one number reaches the loss along several paths, a small change to it moves the loss along all of them at once, and the chain rule adds the effects: the gradient is the sum, over the paths, of the gradient along each path. In a layer with local connectivity only, where each position has its own weights ([Convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/#where-the-saving-in-weights-comes-from)), each of the four products above would be the whole gradient of a separate weight; sharing makes the four weights one, so their four gradients add into one. Rule 2 of week 7 adds in the same way, for a hidden neuron that feeds several outputs ([Backpropagation by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/#step-3-the-hidden-error)).

Along the path through $O(i, j)$, the output changes by the pixel under the weight for each unit the weight changes, and the loss changes by $\partial L / \partial O(i, j)$ for each unit the output changes. Multiplying the two and adding over every position gives the gradient of any kernel weight:

$$
\frac{\partial L}{\partial K(m, n)} = \sum_{i} \sum_{j} \frac{\partial L}{\partial O(i, j)} \; I(i + m,\, j + n)
$$

Here $(m, n)$ is the weight's place in the kernel, $(i, j)$ runs over every output position, and $I(i + m, j + n)$ is the pixel the weight multiplied when the window's top left corner sat at $(i, j)$. This grid of sums, one per kernel weight, is the **kernel gradient**. The bias is added to every output with a factor of 1, so its gradient is the sum of the upstream gradients alone:

$$
\frac{\partial L}{\partial b} = \sum_{i} \sum_{j} \frac{\partial L}{\partial O(i, j)} = 1 + 2 + 3 + 4 = 10
$$

## The kernel gradient is itself a convolution

Fix $(m, n)$ in the formula and read what it adds up: the upstream gradients, each times a pixel of a 2 by 2 block of the input that starts at $(m, n)$. That is the forward formula of a convolution with $\partial L / \partial O$ in the kernel's place.

```figure
slide
The upstream gradient slides over the input exactly as a kernel would. Its four positions give the four kernel gradients, 37, 47, 67 and 77.
```

So the kernel gradient is a convolution of the input with the upstream gradient. The sizes agree: an input $n$ wide gives an output $n - k + 1$ wide for a kernel $k$ wide, and sliding a window that wide over the input fits in $n - (n - k + 1) + 1 = k$ positions, so the result has the kernel's size. Here $3 - 2 + 1 = 2$, a 2 by 2 gradient for the 2 by 2 kernel. A library can compute the forward pass and the kernel gradient with the same convolution code.

With a learning rate of 0.01, one update gives

$$
K_{\text{new}} =
\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix} - 0.01
\begin{bmatrix} 37 & 47 \\ 67 & 77 \end{bmatrix} =
\begin{bmatrix} 0.63 & -0.47 \\ -0.67 & -1.77 \end{bmatrix}
$$

and the bias moves from 0 to $0 - 0.01 \times 10 = -0.1$.

A layer before this one needs the gradient for each pixel of $I$, which is the upstream gradient that layer receives. Each pixel was multiplied by a different weight at each position where the window covered it, so its gradient is the sum, over those positions, of the upstream gradient times the weight that sat on it. The centre pixel, 5, is covered by all four windows: by $K(1, 1) = -1$ at $O(0, 0)$, $K(1, 0) = 0$ at $O(0, 1)$, $K(0, 1) = 0$ at $O(1, 0)$ and $K(0, 0) = 1$ at $O(1, 1)$, so its gradient is

$$
1 \times (-1) + 2 \times 0 + 3 \times 0 + 4 \times 1 = 3
$$

For every pixel:

$$
\frac{\partial L}{\partial I} = \begin{bmatrix} 1 & 2 & 0 \\ 3 & 3 & -2 \\ 0 & -3 & -4 \end{bmatrix}
$$

This is a convolution too: the upstream gradient, with a border of zeros added around it ([Stride, padding and the output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/)), slid under the kernel turned half a turn.

Two extensions follow the same rule. On an input of several channels each slice of the filter, $K(m, n, c)$, multiplies channel $c$ only, so its gradient sums the upstream gradients times the pixels of channel $c$ ([Convolution across colour channels](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/)). With a mini-batch, each image gives its own kernel gradient and the update uses their average ([One step of mini-batch SGD, by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/)).

## Back through pooling

A pooling layer has no weights, so there is nothing in it to update. On the way back its only job is to pass the gradient of each output to the cells of the block that made it.

```figure
poolback
Max pooling sends each block's whole gradient to the cell that held the maximum, and 0 to the rest. Average pooling shares it equally among the four cells.
```

The output of a max-pool block is the value of one cell, the largest. A small change to any other cell of the block leaves the output as it was, so their slope is 0. A small change to the winning cell changes the output by the same amount, so its slope is 1. The block's gradient therefore goes whole to the winner. In the figure the input is

$$
I = \begin{bmatrix} 1 & 3 & 2 & 4 \\ 5 & 6 & 8 & 7 \\ 9 & 2 & 1 & 3 \\ 4 & 7 & 5 & 6 \end{bmatrix}
$$

pooled in 2 by 2 blocks at stride 2. The winners are 6 at $(1, 1)$, 8 at $(1, 2)$, 9 at $(2, 0)$ and 6 at $(3, 3)$, so the output is $[[6, 8], [9, 6]]$, and with an upstream gradient of $[[1, 2], [3, 4]]$:

$$
\frac{\partial L}{\partial I} = \begin{bmatrix} 0 & 0 & 0 & 0 \\ 0 & 1 & 2 & 0 \\ 3 & 0 & 0 & 0 \\ 0 & 0 & 0 & 4 \end{bmatrix}
$$

Only 4 of the 16 cells receive a gradient. To route it, the forward pass records which cell won each block, and the backward pass reads that record. When two cells of a block tie for the maximum, a library sends the gradient to one of them, usually the first it met.

Average pooling outputs the mean of its block, the sum of four cells divided by 4. Each cell changes the output by a quarter of its own change, so each gets a quarter of the block's gradient: 0.25 in the first block, 0.5, 0.75 and 1 in the others. For a window of $k \times k$ cells, each cell gets the gradient divided by $k^2$. When windows overlap, as in overlapping pooling ([Convolution, ReLU and pooling, one step at a time](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/#pooling-the-map)), a cell that sits in two windows collects from both, and the two shares add, by the same rule as a shared weight.

ReLU, the other step between a convolution and the pooling, has no weights either. It passes the gradient through where its input was positive and sends 0 where it was not, because its slope is 1 for a positive input and 0 otherwise ([Choosing activation functions](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/#the-slopes-backpropagation-multiplies)).

## The whole loop once

A small network shows every step together. The input is an 8 by 8 grayscale image, all 0 except a vertical line of six 1s in column 3, rows 1 to 6. The network sorts images into two classes, "vertical line" and "horizontal line", and this image is a vertical line.

```figure
chain
The small network from the image to the loss. Beside each stage is its shape or its values for this image: the pooled maps' two sums times 0.25, the two logits (the scores that softmax turns into probabilities), the probabilities and the loss. The backward pass runs up the dashed arrow to conv1.
```

The stages are:

- Conv1 has two 3 by 3 filters, with no bias, at stride 1 with no padding. Filter A has the rows $-1, 2, -1$ three times, a column of 2s between columns of $-1$s, which finds vertical lines. Filter B is filter A turned on its side, which finds horizontal lines. Each gives a $6 \times 6$ map, since $8 - 3 + 1 = 6$.
- ReLU follows, then max pooling in 2 by 2 blocks at stride 2, which gives $3 \times 3 \times 2$.
- In conv2, each channel's 3 by 3 map is read by a 3 by 3 kernel whose nine weights are all 0.25, and gives one number: 0.25 times the sum of the nine values (an average would use $1/9$). A full conv2 filter would also have nine weights on the other channel; here they are 0. ReLU follows.
- A fully connected layer goes from 2 inputs to 2 outputs, with no bias. Its weight matrix $W$ has the rows $0.25, -0.25$ and $-0.25, 0.25$. Softmax and the cross-entropy loss end the network.

On the image, filter A gives 6 where its column of 2s lies on three 1s of the line, 4 at the two ends of the line, and negative values beside it. After ReLU only column 2 of its map is left, holding 4, 6, 6, 6, 6 and 4, and max pooling turns that into a column of three 6s. Conv2 gives $0.25 \times 18 = 4.5$. Filter B responds only at the line's two ends, with 1s, and after pooling its map holds four 1s, so conv2 gives $0.25 \times 4 = 1.0$. Then

$$
\begin{aligned}
z_1 &= 0.25 \times 4.5 - 0.25 \times 1.0 = 0.875, \qquad z_2 = -0.875 \\
p &= \text{softmax}(z) = [0.852,\; 0.148] \\
L &= -\ln 0.852 = 0.160
\end{aligned}
$$

where $z$ is the pair of logits, $p$ the probabilities of "vertical" and "horizontal", and $L$ the cross-entropy loss for the true class, vertical ([Categorical cross-entropy](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/)).

The backward pass takes the stages in reverse order, and each row uses the row above it:

| Stage, going back | Gradient | Why |
| --- | --- | --- |
| softmax and loss | $p - y = [-0.148, 0.148]$ | softmax with cross-entropy gives prediction minus target |
| fully connected | $W^\top$ times that: $[-0.074, 0.074]$ | each input collects the errors along its weights |
| ReLU after conv2 | unchanged | 4.5 and 1.0 are positive |
| conv2 | each cell of map A gets $-0.0185$ | upstream $-0.074$ times the weight 0.25 |
| max pool | each $-0.0185$ goes to its block's winner | the max rule |
| ReLU after conv1 | kept where conv1 was positive | the ReLU rule |
| conv1, filter A | the kernel gradient | the sum over positions |

The first row is the output error of [How gradients shrink with depth](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/#the-error-at-the-output-for-each-pairing), with $y = [1, 0]$ for the true class. The other weights get their gradients in the same pass: each fully connected weight gets its output's error times its input, and conv2's kernel for map A gets $-0.074$ times the pooled map. Filter A's gradient takes the last three rows of the table.

```figure
filtera
The last three rows of the table on filter A's map. Of the nine pooling winners, three held a positive value and keep the gradient; the six winners of blocks of zeros are stopped by ReLU. The patch under the filter is the same at all three kept cells, so filter A's gradient is that patch times −0.0185, three times.
```

Each of the nine pooling blocks has one winner. Three of them are the 6s in column 2, at rows 1, 2 and 4 (rows 2 and 3 tie at 6, and the first is taken). Their conv1 values were positive, so ReLU passes their $-0.0185$. The other six blocks hold only zeros, and each winner is a cell whose conv1 value was 0 or negative, so ReLU stops its gradient. Three cells of the map carry a gradient.

The kernel gradient adds, for each of those three positions, the upstream gradient times the image patch under the filter there. At $(1, 2)$, $(2, 2)$ and $(4, 2)$ the filter covers columns 2 to 4 of the image, with the line in its middle column, so all three patches are a column of three 1s between columns of 0s:

$$
\frac{\partial L}{\partial K_A} = 3 \times (-0.0185) \times
\begin{bmatrix} 0 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 1 & 0 \end{bmatrix} =
\begin{bmatrix} 0 & -0.0555 & 0 \\ 0 & -0.0555 & 0 \\ 0 & -0.0555 & 0 \end{bmatrix}
$$

The outer weights get 0, because at every position that carried a gradient they multiplied pixels of 0, and a weight that multiplies 0 learns nothing from that position. With a learning rate of 0.1, each middle weight moves from 2 to

$$
2 - 0.1 \times (-0.0555) = 2.0056
$$

Running the forward pass again with the new filter A, conv2's value for map A rises from 4.5 to 4.512, the probability of "vertical" from 0.852 to 0.853, and the loss falls from 0.1602 to 0.1593. Filter A became a slightly stronger detector of vertical lines, because that lowers the loss on an image of a vertical line. Filter B's gradient, worked the same way, is positive for six of its weights and 0 for its left column, whose pixels were all 0 at the positions that carried a gradient. Its update lowers those six weights, so it responds a little less to this image. Over many images and many steps, this is how a kernel that starts as random numbers becomes an edge or line detector.

## What to remember

- A kernel's values are weights. Gradient descent updates every one of them, and the bias, with $K_{\text{new}} = K_{\text{old}} - \eta\, \partial L / \partial K$. The kernel's size is fixed before training and is not updated.
- A kernel weight is used at every position, so its gradient is the sum over positions of the upstream gradient times the pixel it multiplied there. The bias gradient is the sum of the upstream gradients.
- That sum is a convolution of the input with the upstream gradient, and the result has the kernel's size.
- The gradient for the input pixels, which goes on to the layer before, sums the upstream gradient times the weight that sat on each pixel.
- Max pooling sends each block's gradient to the cell that held the maximum and 0 to the others. Average pooling gives each cell the gradient divided by the number of cells in the window. Pooling and ReLU have no weights; they only pass the gradient on.
- Training starts the kernels at random. Kernels that respond to edges lower the loss, so first layers end up with edge detectors.

## Test yourself

1. A 3 by 3 input has the rows 2, 0, 1; 1, 3, 0; 0, 1, 2. A 2 by 2 kernel runs over it at stride 1 with no padding, and the upstream gradient is $[[1, 0], [-1, 2]]$. Work out the kernel gradient and the bias gradient.
2. A 4 by 4 map has the rows 2, 7, 1, 0; 4, 3, 6, 5; 0, 1, 8, 2; 9, 3, 4, 4. It is max pooled in 2 by 2 blocks at stride 2, and the upstream gradient is $[[2, -1], [0.5, 3]]$. Give the gradient for the map. Then give it for average pooling.
3. "The gradient of a kernel weight is the upstream gradient at the position where the weight was used, times the pixel there." Say what is wrong with this sentence.
4. In [Backpropagation by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/), hidden neuron 2 was switched off for its input. What gradient did its incoming weights get, and why? Which cells play the same part in the small network above?
5. Draw from memory how the upstream gradient slides over the 3 by 3 input to give the four kernel gradients of the worked example. Explain from the sizes why the result is 2 by 2.

> **Answers.**
>
> 1. Slide the upstream gradient over the input, from the top left window to the bottom right:
>
>    $$
>    \begin{aligned}
>    &1 \times 2 + 0 \times 0 + (-1) \times 1 + 2 \times 3 = 7 \\
>    &1 \times 0 + 0 \times 1 + (-1) \times 3 + 2 \times 0 = -3 \\
>    &1 \times 1 + 0 \times 3 + (-1) \times 0 + 2 \times 1 = 3 \\
>    &1 \times 3 + 0 \times 0 + (-1) \times 1 + 2 \times 2 = 6
>    \end{aligned}
>    $$
>
>    The kernel gradient is $[[7, -3], [3, 6]]$, and the bias gradient is $1 + 0 - 1 + 2 = 2$.
> 2. The winners are 7 at $(0, 1)$, 6 at $(1, 2)$, 9 at $(3, 0)$ and 8 at $(2, 2)$. Max pooling gives the rows 0, 2, 0, 0; 0, 0, $-1$, 0; 0, 0, 3, 0; 0.5, 0, 0, 0. Average pooling gives every cell of a block a quarter of its gradient: the rows 0.5, 0.5, $-0.25$, $-0.25$ twice, then 0.125, 0.125, 0.75, 0.75 twice.
> 3. A kernel weight is used at every position of the map, not at one. Its gradient is the sum over all positions of the upstream gradient times the pixel it multiplied there, as $1 + 4 + 12 + 20 = 37$ in the worked example. The sentence gives one term of that sum.
> 4. Its incoming weights got a gradient of 0. ReLU's slope is 0 for a negative input, so its error was 0, and rule 3 multiplies each weight's input by that error. In the small network the same part is played by the cells of filter A's map whose value was 0 or negative: the six winners of the blocks of zeros received a gradient from pooling, and ReLU stopped it.
> 5. The 2 by 2 upstream gradient sits on the top left 2 by 2 block of the input, then the top right, the bottom left and the bottom right, and the four sums are 37, 47, 67 and 77. An input 3 wide and a kernel 2 wide give an output $3 - 2 + 1 = 2$ wide; a window 2 wide fits in $3 - 2 + 1 = 2$ positions on the input, so the gradient is 2 by 2, the kernel's size.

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
