# Facts for "How a CNN learns its kernels: backpropagation through convolution and pooling"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed by script.

## Description (front matter), what it must cover
- kernel values are weights, trained by gradient descent. one kernel used at every position, so its gradient adds up one share per position. that sum is itself a convolution. pooling has no weights, sends the gradient back to the cells that made its output

## Links (full addresses, use each once or more)
Earlier posts:
- the post where kernels were given, not learned; the formula of one filter; max, average and overlapping pooling by hand: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/
- backpropagation derived, the three rules, adding over several paths: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/
- backpropagation by hand on a 2-3-2 network, errors $\delta$, the same three rules in this notation, the switched-off neuron: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/02-backpropagation-through-the-2-3-2-network/
- parameter sharing, local connectivity, who chooses the kernel, unflipped kernel: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/
- features built in layers, edges to textures to parts: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/
- filter with one slice per channel, 577 parameters: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/
- padding, output size: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/
- parameters of whole networks: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/
- starting weights random, symmetry breaking: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/
- slope of ReLU: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/
- mini-batch, gradient averaged over the batch: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/04-one-step-of-mini-batch-sgd-by-hand/
- softmax: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/
- categorical cross-entropy: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/03-categorical-cross-entropy/
- output error, prediction minus target, for softmax with cross-entropy: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/

Later post:
- global average pooling, 1 by 1 convolution (the next post): /library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/

## Headings
- one section heading must stay exactly `Back through pooling` (another page links to it)

## What problem this solves
- kernels so far (link, step by step): given as part of the problem. in a trained CNN nobody writes them. start random, training changes them until they respond to patterns that help the task
- same two passes as a fully connected network (links, the two backpropagation posts): forward pass gives the loss, backward pass gives the gradient of the loss for every weight, then an update
- two things new on the way back:
  - a kernel is used at every position of its input, so its gradient collects a share from each position
  - pooling has no weights, but must still pass the gradient on to the cells it read

## The kernel's values are weights
$$
K_{\text{new}} = K_{\text{old}} - \eta \, \frac{\partial L}{\partial K}
$$

- the gradient descent rule of every earlier week
- $K$: all the kernel's values. $L$: the loss. $\eta$ (eta): the learning rate
- $\partial L / \partial K$: a grid of gradients, same shape as the kernel, one per weight
- 3 by 3 kernel on one channel: nine weights, nine gradients, each weight moves by its own step
- bias $b$: same rule, own gradient $\partial L / \partial b$
- question worth asking: what is being updated, if $K$ is the size of the filter? some texts write $K$ for the size too, a $K \times K$ filter. here $K$ = the values. the update changes only the values
- size, number of filters, stride: hyperparameters, fixed by the designer before training (link, convolution by hand)
- every learnable number of a filter gets updated. 3 by 3 filter on 64 channels: $3 \times 3 \times 64 + 1 = 577$, weights plus one bias (link, across channels)
- start: small random numbers. reason: if all the weights of every layer started equal, all filters of a layer would get the same gradient, stay copies of each other, and learn one pattern many times (link, starting weights)

## From random numbers to edge detectors. Figure `learned`
- `learned`: left, a 3 by 3 kernel of small random numbers. arrow "training". right, three kernels typical of a first layer: vertical edge, horizontal edge, diagonal edge
- each compares two sides of its window, largest value where:
  - vertical edge (columns $-1, 0, 1$): right side brighter than left
  - horizontal edge (rows $-1, 0, 1$): bottom brighter than top
  - diagonal edge (rows 0 −1 −1 / 1 0 −1 / 1 1 0): part below the diagonal brighter than the part above
- condition: networks trained on natural photos. first-layer kernels there mostly respond to edges at many angles and sizes (and to simple colour changes, on colour images)
- real learned kernels: such patterns, but untidy decimals. whole numbers here for easy reading
- later layers combine edges into corners, textures, larger patterns. nobody tells the network to look for them (link, how a CNN is built)

## The gradient of one kernel weight, worked. Figure `uses`
- input 3 by 3, kernel 2 by 2, stride 1, no padding. output 2 by 2, $3 - 2 + 1 = 2$ each way. bias 0

$$
I = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{bmatrix}, \qquad
K = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}
$$

- positions counted from 0, as in the step-by-step post (link). $K(0, 0)$ = top left weight. $O(i, j)$ = output at row $i$, column $j$
- some texts number the weights $w_{11}$ to $w_{22}$. $w_{11}$ = $K(0, 0)$
- forward: window's top left pixel minus its bottom right. $1 - 5$, $2 - 6$, $4 - 8$, $5 - 9$. all four outputs $-4$
- layers after the convolution, and the loss: not shown. all that reaches the convolution from them is the gradient of the loss for each output. given:

$$
\frac{\partial L}{\partial O} = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}
$$

- **upstream gradient**: gradient of the loss with respect to a layer's output, handed back by the layers after it
- link to $\delta$: $O$ holds the convolution's sums, before any activation, so it plays the part of $z$. its upstream gradient = the error $\delta = \partial L / \partial z$ of backpropagation by hand (link), one entry per output value
- wanted: $\partial L / \partial K(0, 0)$
- question to the reader before `uses`: which pixel does $K(0, 0)$ multiply at each of the four positions?
- `uses`: four panels, one per output position. $K(0, 0)$ always on the top left cell of the window, a different pixel each time. product = pixel times upstream gradient there
- rule 3 at each position (link): the input the weight multiplied, times the error of what it feeds

| Output | Pixel under $K(0, 0)$ | Upstream gradient | Product |
| --- | --- | --- | --- |
| $O(0, 0)$ | 1 | 1 | 1 |
| $O(0, 1)$ | 2 | 2 | 4 |
| $O(1, 0)$ | 4 | 3 | 12 |
| $O(1, 1)$ | 5 | 4 | 20 |

$$
\frac{\partial L}{\partial K(0,0)} = 1 + 4 + 12 + 20 = 37
$$

## Why the shares add. Figure `fanout`
- fully connected layer, one example: a weight feeds one neuron, so its gradient is one product
- kernel weight: shared, the same number at every position, so it feeds every output of the map
- `fanout`: $K(0, 0)$ joined to four outputs, each joined to the loss. on the lines, the pixel multiplied: × 1, × 2, × 4, × 5. beside the outputs, their gradients 1, 2, 3, 4
- one number reaches the loss along several paths: a small change to it moves the loss along all of them at once. chain rule adds the paths. gradient = sum over the paths of the gradient along each
- comparison: local connectivity without sharing (link, convolution by hand), each position with its own weights. then the four products = whole gradients of four separate weights. sharing makes the four weights one, so the four gradients add into one
- seen before: rule 2 adds in the same way, for a hidden neuron feeding several outputs (link)
- along the path through $O(i, j)$: output changes by the pixel under the weight, per unit of the weight. loss changes by $\partial L / \partial O(i, j)$, per unit of the output. multiply, then add over the positions:

$$
\begin{aligned}
&\frac{\partial L}{\partial K(m, n)} = \\
&\quad \sum_{i} \sum_{j} \frac{\partial L}{\partial O(i, j)} \; I(i + m,\, j + n)
\end{aligned}
$$

- $(m, n)$: the weight's place in the kernel. $(i, j)$: over every output position. $I(i + m, j + n)$: pixel under the weight when the window's top left corner is at $(i, j)$
- conditions: one channel, stride 1. with padding, $I$ is the padded input. deeper: stride $s$, the pixel is $I(s\,i + m,\, s\,j + n)$
- **kernel gradient**: this grid of sums, one per kernel weight
- bias: added to every output, factor 1. gradient = the sum of the upstream gradients:

$$
\begin{aligned}
\frac{\partial L}{\partial b} &= \sum_{i} \sum_{j} \frac{\partial L}{\partial O(i, j)} \\
&= 1 + 2 + 3 + 4 = 10
\end{aligned}
$$

## The kernel gradient is itself a convolution. Figure `slide`
- fix $(m, n)$, read the formula: upstream gradients, each times a pixel of the 2 by 2 block of the input that starts at $(m, n)$. = the forward formula with $\partial L / \partial O$ in the kernel's place
- `slide`: the upstream gradient slides over the input as a kernel would. four positions, four kernel gradients

| Weight | Sum | Gradient |
| --- | --- | --- |
| $K(0, 0)$ | $1 + 4 + 12 + 20$ | 37 |
| $K(0, 1)$ | $2 + 6 + 15 + 24$ | 47 |
| $K(1, 0)$ | $4 + 10 + 21 + 32$ | 67 |
| $K(1, 1)$ | $5 + 12 + 24 + 36$ | 77 |

- so: kernel gradient = input convolved (unflipped, as everywhere in a CNN) with the upstream gradient. condition: stride 1
- sizes agree. input $n$ wide, kernel $k$ wide: output $n - k + 1$ wide. a window that wide fits the input in

$$
n - (n - k + 1) + 1 = k
$$

- positions, the kernel's own width. here $3 - 2 + 1 = 2$: a 2 by 2 gradient for a 2 by 2 kernel
- use: a library can run the forward pass and the kernel gradient with the same convolution code
- one update, $\eta = 0.01$:

$$
\begin{aligned}
K_{\text{new}} &=
\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix} - 0.01
\begin{bmatrix} 37 & 47 \\ 67 & 77 \end{bmatrix} \\
&= \begin{bmatrix} 0.63 & -0.47 \\ -0.67 & -1.77 \end{bmatrix}
\end{aligned}
$$

- bias: $0 - 0.01 \times 10 = -0.1$

### The gradient for the input
- needed when a layer comes before this one: $\partial L / \partial I$ = the upstream gradient that layer receives
- each pixel was multiplied by a different weight at each position whose window covered it. gradient = sum over those positions of upstream gradient times the weight that sat on the pixel
- centre pixel, 5, covered by all four windows:

| Output | Weight on the centre pixel | Upstream gradient | Product |
| --- | --- | --- | --- |
| $O(0, 0)$ | $K(1, 1) = -1$ | 1 | $-1$ |
| $O(0, 1)$ | $K(1, 0) = 0$ | 2 | 0 |
| $O(1, 0)$ | $K(0, 1) = 0$ | 3 | 0 |
| $O(1, 1)$ | $K(0, 0) = 1$ | 4 | 4 |

- sum 3. every pixel:

$$
\frac{\partial L}{\partial I} = \begin{bmatrix} 1 & 2 & 0 \\ 3 & 3 & -2 \\ 0 & -3 & -4 \end{bmatrix}
$$

- uses the old kernel, the one of the forward pass, not the updated one
- deeper: this too is a convolution, at stride 1 with no padding: the upstream gradient with a border of zeros around it, $k - 1$ wide, here 1 (padding, link), and the kernel turned by half a turn, rows −1 0 / 0 1, slid over it. size $2 + 2 - 2 + 1 = 3$

### Several channels, several images
- several channels: slice $K(m, n, c)$ multiplies channel $c$ only. its gradient = sum of upstream gradients times the pixels of channel $c$ (link, across channels)
- mini-batch, loss averaged over its images: each image gives its own kernel gradient, the update uses their average (link)

## Back through pooling. Figure `poolback`
- no weights in a pooling layer, nothing to update. on the way back it only passes each output's gradient to the cells of the block that made it
- worked: 4 by 4 input, 2 by 2 blocks, stride 2 (the same map as in the overlapping example of the step-by-step post)

$$
I = \begin{bmatrix} 1 & 3 & 2 & 4 \\ 5 & 6 & 8 & 7 \\ 9 & 2 & 1 & 3 \\ 4 & 7 & 5 & 6 \end{bmatrix}
$$

- upstream gradient rows 1 2 / 3 4
- `poolback`: top, the input with each block's largest value marked, the output, the upstream gradient. bottom left, max pooling backward. bottom right, average pooling backward

### Max pooling
- output of a block = the value of its largest cell
- small change to any other cell: output unchanged, slope 0. small change to the largest: output changes by the same amount, slope 1
- so the block's whole gradient goes to the winner, 0 to the rest

| Block | Winner | Gradient it gets |
| --- | --- | --- |
| top left | 6 at $(1, 1)$ | 1 |
| top right | 8 at $(1, 2)$ | 2 |
| bottom left | 9 at $(2, 0)$ | 3 |
| bottom right | 6 at $(3, 3)$ | 4 |

- output rows 6 8 / 9 6

$$
\frac{\partial L}{\partial I} = \begin{bmatrix} 0 & 0 & 0 & 0 \\ 0 & 1 & 2 & 0 \\ 3 & 0 & 0 & 0 \\ 0 & 0 & 0 & 4 \end{bmatrix}
$$

- 4 of 16 cells receive a gradient
- how it is done: forward pass records which cell won each block, backward pass reads the record
- tie for the largest: no single slope there. libraries follow a convention, most often the whole gradient to one of the tied cells, usually the first met. this post: the first in reading order

### Average pooling
- output = sum of the four cells divided by 4. each cell changes it by a quarter of its own change, so each gets a quarter of the block's gradient: 0.25, 0.5, 0.75, 1 for the four blocks
- window of $k \times k$ cells: each cell gets the gradient divided by $k^2$
- global average pooling (link, next post): the window is the whole map, $H$ high and $W$ wide. each cell gets the gradient divided by $H \times W$. 2 by 2 map: divided by 4

### Overlapping windows
- stride smaller than the window (link, step by step): a cell can lie in several windows, its shares add, same rule as a shared weight
- max: a cell collects from every window it wins. same map pooled 2 by 2 at stride 1: the 8 at $(1, 2)$ wins four windows, so it gets the sum of their four gradients

### ReLU
- also no weights. passes the gradient where its input was positive, sends 0 where it was negative. slope 1 or 0 (link). at exactly 0: slope taken as 0 by convention

## The whole loop once. Figure `chain`
- small network, all steps together. input: 8 by 8 grayscale image, all 0 except a vertical line of six 1s in column 3, rows 1 to 6. two classes, "vertical line" and "horizontal line". this image: vertical
- `chain`: from the image down to the loss, with each stage's shape or values. dashed arrow back up from the loss to conv1
- stages:
  - conv1: two 3 by 3 filters, no bias, stride 1, no padding. filter A: every row $-1, 2, -1$, finds vertical lines. filter B: filter A turned on its side, rows −1 −1 −1 / 2 2 2 / −1 −1 −1, finds horizontal lines. two maps, $8 - 3 + 1 = 6$: $6 \times 6 \times 2$
  - ReLU, then max pooling 2 by 2 at stride 2: $3 \times 3 \times 2$
  - conv2: each pooled 3 by 3 map read by a 3 by 3 kernel of nine 0.25s, no bias, gives one number = 0.25 times the sum of the nine values. not an average: that would need $1/9$. it is 2.25 times the average. then ReLU
  - a full conv2 filter has nine more weights, on the other map. they are 0 here, so nothing passes through them, forward or back to the maps
  - fully connected, 2 inputs, 2 outputs, no bias, then softmax and the cross-entropy loss (links):

$$
W = \begin{bmatrix} 0.25 & -0.25 \\ -0.25 & 0.25 \end{bmatrix}
$$

### Forward
- filter A: 6 where its column of 2s lies on three 1s ($2 + 2 + 2$), 4 at the two ends of the line (two 1s), negative just beside the line ($-2$ or $-3$), 0 further away
- after ReLU only column 2 of map A is left: 4, 6, 6, 6, 6, 4 from top to bottom
- pooled map A: middle column 6, 6, 6, rest 0. conv2: $0.25 \times 18 = 4.5$
- filter B: responds only at the two ends of the line. three 1s in the top row of its map, three in the bottom row, 0 elsewhere. pooled map B, rows 1 1 0 / 0 0 0 / 1 1 0, four 1s. conv2: $0.25 \times 4 = 1.0$

$$
\begin{aligned}
z_1 &= 0.25 \times 4.5 - 0.25 \times 1.0 = 0.875 \\
z_2 &= -0.25 \times 4.5 + 0.25 \times 1.0 = -0.875 \\
p &= \text{softmax}(z) = [0.852,\; 0.148] \\
L &= -\ln 0.852 = 0.160
\end{aligned}
$$

- $z$: the two logits, the scores softmax turns into probabilities. $p$: probabilities of "vertical", "horizontal", written $\hat{y}$ in the softmax posts. $L$: loss, minus the log of the true class's probability

### Backward
- $y = [1, 0]$: 1 for the true class. each row of the table uses the row above it

| Stage, going back | Gradient | Why |
| --- | --- | --- |
| softmax and loss | $\delta = p - y = [-0.148, 0.148]$ | softmax with cross-entropy: prediction minus target (link) |
| fully connected | $W^\top \delta = [-0.074, 0.074]$ | each input collects the errors along its weights |
| ReLU after conv2 | unchanged | 4.5 and 1.0 are positive |
| conv2 | $-0.0185$ for each cell of pooled map A | $-0.074$ times the weight 0.25 |
| max pooling | $-0.0185$ to each block's winner | the max rule |
| ReLU after conv1 | kept where conv1 was positive | the ReLU rule |
| conv1, filter A | the kernel gradient | sum over the positions |

- first entry of $W^\top \delta$: $0.25 \times (-0.148) + (-0.25) \times 0.148 = -0.074$
- weights of the other layers, same pass: fully connected, error of the output times its input (rule 3). conv2's kernel for map A, $-0.074$ times pooled map A

### Filter A's gradient. Figure `filtera`
- `filtera`: the last three rows of the table on map A. winners marked. the patch of the image under the filter. the resulting gradient
- nine pooling blocks, nine winners
- three winners = 6s of column 2, at rows 1, 2, 4. rows 2 and 3 tie at 6, the first is taken. conv1 value 6, positive, so ReLU passes their $-0.0185$
- the two 4s lose to a 6 in their own block: no gradient. the 6 at row 3 lost the tie: none
- the other six blocks hold only 0s after ReLU. winner = first cell of the block, conv1 value exactly 0. slope taken as 0, so ReLU stops the gradient
- so three cells of the map carry a gradient: $(1, 2)$, $(2, 2)$, $(4, 2)$
- there the filter covers columns 2 to 4 of the image, the line in the middle one. three identical patches, a column of three 1s between columns of 0s

$$
\begin{aligned}
\frac{\partial L}{\partial K_A} &= 3 \times (-0.0185) \times
\begin{bmatrix} 0 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 1 & 0 \end{bmatrix} \\
&= \begin{bmatrix} 0 & -0.0555 & 0 \\ 0 & -0.0555 & 0 \\ 0 & -0.0555 & 0 \end{bmatrix}
\end{aligned}
$$

- outer weights 0: at every position that carried a gradient they multiplied pixels of 0. a weight that multiplies 0 learns nothing from that position
- update, $\eta = 0.1$, each middle weight:

$$
2 - 0.1 \times (-0.0555) = 2.0056
$$

- forward pass again with only filter A changed:

| | Before | After |
| --- | --- | --- |
| conv2 value for map A | 4.5 | 4.512 |
| probability of "vertical" | 0.8520 | 0.8527 |
| loss | 0.1602 | 0.1593 |

- filter A a slightly stronger detector of vertical lines, because that lowers the loss on this image
- filter B, same way (first of tied cells, slope 0 at exactly 0): gradient rows 0 0.0185 0.0185 / 0 0.0370 0.0370 / 0 0.0185 0.0185. positive for six weights, so the update lowers them, a slightly weaker response to this image. left column 0: its pixels were 0 at the positions that carried a gradient
- over many images and many steps: how random numbers become an edge or line detector

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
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

## To remember
- kernel values are weights. gradient descent updates every one and the bias: $K_{\text{new}} = K_{\text{old}} - \eta\, \partial L / \partial K$. size fixed before training
- kernel weight used at every position: gradient = sum over positions of upstream gradient times the pixel it multiplied there. bias: sum of the upstream gradients
- at stride 1 that sum is a convolution of the input with the upstream gradient. result has the kernel's size
- input pixel's gradient, for the layer before: sum of upstream gradient times the weight that sat on the pixel
- max pooling: whole gradient to the winning cell, 0 to the rest. average pooling: gradient divided by the number of cells in the window, to each. pooling and ReLU: no weights, only pass the gradient on
- kernels start random. edge-like kernels lower the loss on photos, so first layers mostly end up with edge detectors

## Test yourself
1. 3 by 3 input, rows 2 0 1 / 1 3 0 / 0 1 2. 2 by 2 kernel, stride 1, no padding. upstream gradient rows 1 0 / −1 2. kernel gradient? bias gradient? (the kernel's values are not needed: why?) -> slide the upstream gradient over the input:

$$
\begin{aligned}
&1 \times 2 + 0 \times 0 + (-1) \times 1 + 2 \times 3 = 7 \\
&1 \times 0 + 0 \times 1 + (-1) \times 3 + 2 \times 0 = -3 \\
&1 \times 1 + 0 \times 3 + (-1) \times 0 + 2 \times 1 = 3 \\
&1 \times 3 + 0 \times 0 + (-1) \times 1 + 2 \times 2 = 6
\end{aligned}
$$

   kernel gradient rows 7 −3 / 3 6. bias $1 + 0 - 1 + 2 = 2$. kernel values not needed: the formula holds only the upstream gradient and the input
2. 4 by 4 map, rows 2 7 1 0 / 4 3 6 5 / 0 1 8 2 / 9 3 4 4. 2 by 2 blocks, stride 2, upstream gradient rows 2 −1 / 0.5 3. gradient for the map with max pooling? with average pooling? -> winners 7 at $(0, 1)$, 6 at $(1, 2)$, 9 at $(3, 0)$, 8 at $(2, 2)$. max:

$$
\begin{bmatrix} 0 & 2 & 0 & 0 \\ 0 & 0 & -1 & 0 \\ 0 & 0 & 3 & 0 \\ 0.5 & 0 & 0 & 0 \end{bmatrix}
$$

   average, a quarter each:

$$
\begin{bmatrix} 0.5 & 0.5 & -0.25 & -0.25 \\ 0.5 & 0.5 & -0.25 & -0.25 \\ 0.125 & 0.125 & 0.75 & 0.75 \\ 0.125 & 0.125 & 0.75 & 0.75 \end{bmatrix}
$$

3. what is wrong: "The gradient of a kernel weight is the upstream gradient at the position where the weight was used, times the pixel there." -> used at every position, not one. gradient = sum over all positions, as $1 + 4 + 12 + 20 = 37$. the sentence gives one term
4. backpropagation by hand (link): hidden neuron 2 was switched off for its input. gradient of its incoming weights, and why? which cells play the same part in the small network here? -> 0. ReLU's slope is 0 for a negative input, so its error is 0, and rule 3 multiplies each input by that error. here: the six winners of the blocks of zeros on map A, conv1 value 0. pooling gave them a gradient, ReLU stopped it
5. draw from memory how the upstream gradient slides over the 3 by 3 input to give the four kernel gradients. from the sizes, why is the result 2 by 2? -> on the top left 2 by 2 block, top right, bottom left, bottom right: 37, 47, 67, 77. output $3 - 2 + 1 = 2$ wide. a window 2 wide fits a 3 wide input in $3 - 2 + 1 = 2$ positions
6. small network changed: conv1 with padding 1, so conv2 gives a 2 by 2 map for A, all 4s, and one for B, all 0.5s. global average pooling then turns each into one number for the fully connected layer. same $W$. the logits? the gradient that reaches each cell of conv2's map for A? -> averages 4 and 0.5. $z_1 = 0.25 \times 4 - 0.25 \times 0.5 = 0.875$, $z_2 = -0.875$, as before, so the same error, and $-0.074$ for A. shared among 4 cells: $-0.074 / 4 = -0.0185$ each

## Figures, where they help
- `learned`: random start to edge detectors. `uses`: after the question on $K(0, 0)$. `fanout`: why the shares add. `slide`: the kernel gradient as a convolution. `poolback`: max and average pooling backward. `chain`: opening of the whole loop. `filtera`: filter A's gradient
