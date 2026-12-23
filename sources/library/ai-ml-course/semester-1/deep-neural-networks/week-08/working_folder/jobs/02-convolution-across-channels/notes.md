# Facts for "Convolution across colour channels, and stacks of feature maps"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- filter on a colour image reaches through all three channels: each channel times its own slice, results added, one feature map. many filters, a stack of maps. through a network: maps smaller, stack deeper, which decides the memory of a layer

## Links (full addresses, use each once or more)
- colour image as three grids: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/
- first look at a 3 by 3 by 3 filter, 64 filters, 1,792 parameters, positions rule: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/
- one-channel convolution, ReLU and pooling by hand, one-channel formula; the post before: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/
- stride, padding, floor, output-size formula, counting activations; the next post: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/
- parameters of whole networks: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/
- hyperparameters: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- batches: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/05-stochastic-gradient-descent-by-hand/
- backpropagation, a weight's gradient uses the value that came into it: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/04-backpropagation-by-three-rules/
- why an activation follows each convolution: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/

## Headings
- one section heading must stay exactly `Through the network: smaller maps, more channels` (other pages link to it)

## What this post does
- known already (links): colour image = three grids of one size, red, green, blue. 3 by 3 filter on it is 3 by 3 by 3, gives one feature map. 64 such filters: 1,792 parameters
- here: what happens inside that filter, every number by hand
- why it matters: inside a CNN almost every layer's input has many channels, so every convolution layer after the first does this arithmetic too
- three things to see: where each channel goes, where the single bias comes in, how the stack of maps grows from layer to layer

## A filter has the depth of its input. Figure `depth`
- `depth`: one filter on a colour image. three slices, each on its own channel, three partial maps, added, one bias added, one feature map
- the three channels lie one behind another: a block $H$ by $W$ by 3 ($H$ height, $W$ width). one image, three channels together
- filter on it is a block too: one slice per channel, lined up with them
- channels of an input: grayscale image 1, colour photo 3, deep layers of a CNN typically 64 to 512
- **filter depth**: the number of slices. in an ordinary convolution layer always equal to the input's number of channels. colour image: 3 slices. stack of 64 maps: 64 slices
- slice: an ordinary kernel, such as a 3 by 3 grid of weights. slides over its own channel as the one-channel kernel does (link: post before), gives a **partial map**
- at each position: partial results added, then one bias added to the total
- partial maps stay inside the filter. only their sum comes out
- **multi-channel convolution**: each input channel convolved with its own slice, results summed, one bias added. one filter gives one output map, whatever the number of input channels
- easy to misread: three slices taken as three filters, one per colour, each giving a map of its own colour. correct: three parts of one filter
  - each slice reads only its own channel, so the multiply-and-add is separate for red, green, blue
  - the three results are added at once, so the map mixes all three
- gain: a filter can learn a pattern that needs colour, such as red but not blue. no single channel shows it

## The formula
- one-channel formula (link: post before) with one more sum, over channels:

$$
\begin{aligned}
&Y(i, j) = \\
&\quad \sum_{c=1}^{C_{in}} \sum_{m} \sum_{n} I(i+m,\, j+n,\, c)\; K(m, n, c) + b
\end{aligned}
$$

- $Y(i, j)$: output value at row $i$, column $j$ of the map
- $I(i+m, j+n, c)$: input value at row $i + m$, column $j + n$ of channel $c$
- $K(m, n, c)$: weight at row $m$, column $n$ of the slice for channel $c$
- $m$, $n$: over the rows and columns of a slice. $c$: over the $C_{in}$ input channels
- $b$: the filter's one bias
- rows and columns counted from 0, $(0, 0)$ top left. channels counted from 1
- same thing in two steps:

$$
\begin{aligned}
O_c(i, j) &= \sum_{m} \sum_{n} I(i+m,\, j+n,\, c)\; K(m, n, c) \\
Y(i, j) &= \sum_{c=1}^{C_{in}} O_c(i, j) + b
\end{aligned}
$$

- $O_c$: partial map of channel $c$, the column of partial maps in `depth`
- parameters of one filter, slices $k$ by $k$: $k \times k$ weights per slice, $C_{in}$ slices, one bias:

$$
\text{parameters per filter} = k \times k \times C_{in} + 1
$$

- one bias for the whole filter, not one per channel
- 3 by 3 on two channels: $3 \times 3 \times 2 + 1 = 19$. on 64 channels: $3 \times 3 \times 64 + 1 = 577$

## Two channels by hand. Figure `worked`, demo `channels`
- input 4 by 4 by 2. filter 3 by 3 by 2. stride 1 (one pixel at a time), no padding. bias 0
- channel 1 rows: 1 2 3 0 / 4 5 6 1 / 7 8 9 2 / 0 1 2 3
- channel 2 rows: 0 1 0 1 / 1 0 1 0 / 0 1 0 1 / 1 0 1 0 (checkerboard)
- slice 1: every row 1 0 −1. slice 2 rows: 0 1 0 / 1 0 1 / 0 1 0 (plus shape)
- output size: slice 3 wide fits $4 - 3 + 1 = 2$ times across, same down. one map, 2 by 2
- question for the reader, before `worked`: what does slice 1 give on the top left 3 by 3 window of channel 1?
- `worked`: filter at $(0, 0)$, three steps: channel 1, channel 2, add. then both partial maps and the output, all four positions
- channel 1 at $(0, 0)$: slice 1 adds the window's left column, subtracts its right column. left 1, 4, 7. right 3, 6, 9:

$$
(1 + 4 + 7) - (3 + 6 + 9) = 12 - 18 = -6
$$

- channel 2 at $(0, 0)$: slice 2 adds the four neighbours of the window's centre (above, below, left, right). all four are 1: $1 + 1 + 1 + 1 = 4$
- output:

$$
Y(0, 0) = -6 + 4 + 0 = -2
$$

- other three positions: window one column right, one row down, or both. same steps
- partial map of channel 1, rows: −6 12 / −6 8
- partial map of channel 2, rows: 4 0 / 0 4. the two 0s: windows where the centre is 1 and its four neighbours are 0
- output rows: −2 12 / −6 12
- demo `channels`, buttons "example", "back", "step", "all". step moves the window, three small maps fill: channel 1, channel 2, output (sum plus bias)
  - output map colours: negative orange, positive blue, 0 plain
  - "example" switches among three inputs: first the one above. second another input, 3 by 3 by 2 filter with a 1 in the centre of slice 2, bias 1 (output rows 7 8 / 4 6). third the 2 by 2 filter worked next
  - to predict before stepping the third: the size of its output

## A 2 by 2 filter across the same two channels, with a bias. Figure `bias`
- slice 1 rows: 1 0 / 0 −1. slice 2: all 1s, 2 by 2. bias $b = 2$. stride 1, no padding
- `bias`: filter at $(0, 0)$, both channels, the sum with the bias, the whole 3 by 3 output
- channel 1: slice 1 takes the window's top left value minus its bottom right. window 1 2 / 4 5:

$$
\begin{aligned}
&1 \times 1 + 2 \times 0 + 4 \times 0 + 5 \times (-1) \\
&= 1 - 5 = -4
\end{aligned}
$$

- channel 2: slice 2 adds the four values. window 0 1 / 1 0: $0 + 1 + 1 + 0 = 2$
- output:

$$
Y(0, 0) = -4 + 2 + 2 = 0
$$

- size: $4 - 2 + 1 = 3$ each way, 3 by 3. rows 0 0 6 / 0 0 8 / 10 10 10
- check: every 2 by 2 window of the checkerboard holds two 1s and two 0s, so channel 2 gives 2 everywhere. bias adds 2 more everywhere. only channel 1 makes the values differ
- parameters: $2 \times 2 \times 2 + 1 = 9$

## Many filters, many output channels. Figure `many`
- `many`: 64 filters on a 32 by 32 colour image, no padding. each filter 3 deep. filter 1 gives map 1, filter 2 gives map 2, and so on. stacked in filter order: 30 by 30 by 64
- one filter, one map. so many maps need many filters. each has its own weights and bias, slides over the whole input. maps stacked one behind another in a fixed order
- **output channels**: the number of maps in the stack = the number of filters
- 32 by 32 by 3 image, 64 filters of 3 by 3, stride 1, no padding: output $30 \times 30 \times 64$
  - 3: colour channels of the input
  - 64: the 64 filters
  - 30: positions of a 3 wide kernel across 32 pixels, $32 - 3 + 1$ (general rule: link stride and padding)
- two numbers of channels in a layer, set by different things:

| | Set by | In the example |
| --- | --- | --- |
| Filter depth | the number of channels of the input | 3 |
| Output channels | the number of filters, chosen by the designer | 64 |

- general rule: input $H \times W \times C_{in}$, $C_{out}$ filters each $k \times k \times C_{in}$, output $H' \times W' \times C_{out}$. $H'$, $W'$: output height and width, set by the input size, kernel size, stride and padding
- parameters of the layer:

$$
(k \times k \times C_{in} + 1) \times C_{out}
$$

- whole networks: link counting parameters
- next convolution layer reads the $C_{out}$ maps as its input channels, so its filters have depth $C_{out}$
- question worth asking: do ReLU and pooling still follow? yes, same as with one channel
  - ReLU: every value of every map on its own
  - pooling: each map separately. 64 maps in, 64 smaller maps out
  - neither changes the number of channels. in these CNNs the convolution sets it

## 64 output channels on a colour image, with padding
- given: input $32 \times 32 \times 3$, 64 output channels wanted, 3 by 3 kernel, stride 1, padding 1 (a border of one zero on every side; link stride and padding). find: number of filters, shape of each, parameters, output shape
1. filters: 64. one filter gives one output channel
2. shape of each: $3 \times 3 \times 3$, kernel height by kernel width by input channels. depth must match the input's 3
3. parameters: 27 weights + 1 bias, $3 \times 3 \times 3 + 1 = 28$ per filter. layer $28 \times 64 = 1{,}792$. padding adds zeros to the input, no weights to the filter, so same count as without it
4. output: input with its border is 34 wide. $34 - 3 + 1 = 32$ positions. $32 \times 32 \times 64$. without padding $30 \times 30 \times 64$

## How many filters a layer needs
- a choice of the designer, made when the network is built. a hyperparameter, like kernel size (link)
- more filters, more maps, each can hold a different pattern: more kinds of detail
- depends on the task:
  - cancer in a medical image (photo of a skin lesion, breast scan): small signs, not known in advance which part of the image decides whether a growth is malignant. many filters, rich maps
  - cat or dog: large, plain differences. fewer filters
- cost of each filter: its own parameters, one more input channel for every filter of the next convolution layer, one more map in memory
- so a trade: detail the task needs against cost

## Through the network: smaller maps, more channels. Figure `evolution`
- `evolution`: five stages. bars for side and for channels, and the product $H \times W \times C$. after conv1 each step halves the side and doubles the channels, so the product halves
- **channel evolution**: in a typical CNN, maps shrink and channels grow with depth
- why:
  - early layers: high resolution, few channels. small local patterns such as edges, few kinds
  - deep layers: low resolution, many channels. each value stands for a larger part of the image. many kinds of parts and objects to tell apart
- example shapes:

| Stage | Shape | $H \times W \times C$ |
| --- | --- | --- |
| input | $224 \times 224 \times 3$ | 150,528 |
| conv1 | $112 \times 112 \times 64$ | 802,816 |
| conv2 | $56 \times 56 \times 128$ | 401,408 |
| conv3 | $28 \times 28 \times 256$ | 200,704 |
| conv4 | $14 \times 14 \times 512$ | 100,352 |

- halving height and width: divided by 4. doubling channels: times 2. so the product halves at each step after conv1
- first step goes the other way: 150,528 to 802,816, about 5.3 times as many, because 3 channels become 64 (while the side halves)
- so the number of values is not constant with depth. what stays the same from conv2 on is the work per layer
- multiplications of a layer, one for every weight of every filter at every output position:

$$
\begin{aligned}
&\text{multiplications} = \\
&\quad H' \times W' \times C_{out} \times k \times k \times C_{in}
\end{aligned}
$$

- from conv2 on, same kernel size: halving $H'$ and $W'$ divides by 4. doubling both $C_{in}$ and $C_{out}$ multiplies by 4. unchanged
- with 3 by 3 kernels: 231,211,008 multiplications each for conv2, conv3 and conv4

## Memory of a layer
- activations: the values a layer gives (counted for one layer: link stride and padding). must be kept in memory
- **activation memory**: memory a layer's output needs. proportional to the number of values:

$$
\text{memory} \propto H \times W \times C
$$

- $\propto$: "is proportional to"
- times the number of images in the batch
- high resolution and many channels both cost. early layers, large maps, usually need the most
- training usually runs on a GPU, fixed memory. activations of every image in a batch must fit at once. if not, a smaller batch (batches: link)

## The memory of one layer for a batch of 32. Figure `memory`
- given: images $224 \times 224 \times 3$, 64 filters of 7 by 7, stride 2, padding 3. each number a 32-bit float, 4 bytes. batch 32. find: memory of input batch, output maps, parameters, total for the forward pass
- MB here: $2^{20} = 1{,}048{,}576$ bytes
- `memory`: bars to scale. output maps take most, parameters almost nothing
- input batch:

$$
\begin{aligned}
&224 \times 224 \times 3 \times 32 \times 4 \\
&= 19{,}267{,}584 \text{ bytes} \\
&\approx 18.4 \text{ MB}
\end{aligned}
$$

- output side, by the output-size formula (link stride and padding):

$$
\begin{aligned}
&\left\lfloor \frac{224 + 2 \times 3 - 7}{2} \right\rfloor + 1 \\
&= \lfloor 111.5 \rfloor + 1 = 112
\end{aligned}
$$

- $\lfloor \cdot \rfloor$, "floor": round down to a whole number (why: same link)
- output maps, $112 \times 112 \times 64$ per image:

$$
\begin{aligned}
&112 \times 112 \times 64 \times 32 \times 4 \\
&= 102{,}760{,}448 \text{ bytes} \\
&= 98.0 \text{ MB}
\end{aligned}
$$

- parameters, not multiplied by the batch, all images share them:

$$
\begin{aligned}
&(7 \times 7 \times 3 + 1) \times 64 \\
&= 148 \times 64 = 9{,}472 \text{ parameters} \\
&9{,}472 \times 4 = 37{,}888 \text{ bytes} \\
&\approx 0.036 \text{ MB}
\end{aligned}
$$

- total, forward pass: $18.4 + 98.0 + 0.036 \approx 116.4$ MB
- with 1 MB = 1,000,000 bytes: 19.3, 102.8, 0.038, total 122.1. both conventions are in use, so state which
- output maps more than five times the input: 802,816 values per image against 150,528
- parameter sharing keeps the weights few. no effect on activations, which grow with image size, channels, batch
- training needs more: roughly 2 to 3 times the forward total (rule of thumb)
  - a weight's gradient uses the value that came into that weight in the forward pass (link backpropagation), so activations are kept until the backward pass reaches the layer
  - gradients need memory of their own

## Symbols
- $H$, $W$: height and width of the input. $H'$, $W'$, "H prime", "W prime": of the output
- $C$: number of channels. $C_{in}$, "C in": input channels. $C_{out}$, "C out": output channels, the number of filters
- $k$: side of the kernel
- $I(i+m, j+n, c)$: input value at row $i + m$, column $j + n$ of channel $c$
- $K(m, n, c)$: weight at row $m$, column $n$ of slice $c$
- $O_c$, "O sub c": partial map of channel $c$
- $Y(i, j)$: output value at row $i$, column $j$
- $b$: the filter's bias
- $\sum$, "sum over": add up over all values of the index under it
- $\propto$: "is proportional to"
- $\lfloor x \rfloor$, "floor of x": round down

## To remember
- one slice per input channel, so filter depth = input channels. each slice times its own channel, add, one bias, one map
- one filter: $k \times k \times C_{in} + 1$ parameters. a layer: $C_{out}$ times that, and $C_{out}$ output channels
- input's channels set the filter depth. number of filters sets the output channels. ReLU and pooling keep the number of channels
- with depth: maps shrink, channels grow. side halved and channels doubled: $H \times W \times C$ halves, multiplications per layer stay the same (same kernel size, both channel counts doubled)
- activation memory: $H \times W \times C$, times the batch. in an early layer far more than the weights. training: about 2 to 3 times the forward pass

## Test yourself
1. 2-channel input. channel 1 rows 1 0 2 / 3 1 0 / 0 2 1. channel 2 rows 2 1 0 / 0 1 1 / 1 0 2. 2 by 2 slices: slice 1 rows 1 −1 / 0 1, slice 2 rows 0 1 / 1 0. bias 1. stride 1, no padding. whole output? -> $3 - 2 + 1 = 2$, 2 by 2. $(0, 0)$: channel 1 $1 - 0 + 0 + 1 = 2$, channel 2 $0 + 1 + 0 + 0 = 1$, $Y(0, 0) = 2 + 1 + 1 = 4$. partial maps: channel 1 rows 2 −2 / 4 2, channel 2 rows 1 1 / 2 1. output rows 4 0 / 7 4
2. layer reads $28 \times 28 \times 16$, 32 filters of 3 by 3, stride 1, no padding. shape of each filter, parameters, output shape? -> $3 \times 3 \times 16$, depth matches the 16 input channels. $(3 \times 3 \times 16 + 1) \times 32 = 145 \times 32 = 4{,}640$. $28 - 3 + 1 = 26$, one map per filter: $26 \times 26 \times 32$
3. what is wrong: "A 3 by 3 convolution on an RGB image uses one filter per colour, so it gives three feature maps: a red one, a green one and a blue one." -> the three grids are slices of one filter. results added at every position, with one bias: one map, mixing all three colours. number of maps = number of filters, not of colour channels
4. memory of the layer above for a batch of 8: input, output maps, parameters, total? -> input $224 \times 224 \times 3 \times 8 \times 4 = 4{,}816{,}896$ bytes, about 4.6 MB. output $112 \times 112 \times 64 \times 8 \times 4 = 25{,}690{,}112$ bytes, 24.5 MB. parameters unchanged, 37,888 bytes, about 0.036 MB. total about 29.1 MB. activations are a quarter of those for 32, parameters do not scale, and they are so small that the total is about a quarter of 116.4 too
5. which needs more activation memory, output $112 \times 112 \times 64$ or $14 \times 14 \times 512$, by what factor? both 3 by 3 kernels, the first reads 3 channels, the second 256: which has more parameters? -> first: 802,816 against 100,352, 8 times. second has more parameters: $(3 \times 3 \times 256 + 1) \times 512 = 2{,}305 \times 512 = 1{,}180{,}160$ against $28 \times 64 = 1{,}792$. typical of the convolution layers of a CNN: early ones take most of the activation memory, deep ones most of the weights
6. from an earlier week: why an activation such as ReLU after each convolution, not two convolutions with nothing between? -> a convolution is a weighted sum plus a bias. two in a row are again one weighted sum plus a bias, a single linear step (link how a CNN is built). the activation between them lets the network build features no single weighted sum can
7. draw from memory one filter on a three-channel input: channels, slices, partial maps, sum and bias, the map that comes out. mark what sets the filter depth and what sets the output channels -> as `depth`: three channels, a slice beside each, an arrow from each slice to its partial map, three partial maps joined at a sum with $+\,b$, one map out. input channels set the filter depth. number of filters, the designer's choice, sets the output channels

## Figures and demo, where they help
- `depth`: opening, one filter through three channels. `worked`: 3 by 3 filter on two channels, bias 0. demo `channels`: right after `worked`. `bias`: 2 by 2 filter with a bias. `many`: many filters, a stack of maps. `evolution`: shapes through a network. `memory`: the batch of 32
