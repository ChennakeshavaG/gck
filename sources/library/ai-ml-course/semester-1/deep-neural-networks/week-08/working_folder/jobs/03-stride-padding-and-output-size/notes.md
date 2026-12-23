# Facts for "Stride, padding and the output-size formula"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- how stride and padding set the size of a feature map. where the floor and the + 1 in the output-size formula come from. reading the sizes of a whole network, forwards and backwards

## Links (full addresses, use each once or more)
- positions rule $n - k + 1$, stride version with its floor, parameters of a filter: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/
- the block a CNN repeats, flattening the last stack of maps: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/
- stride first named: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/
- ReLU: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/
- the 6 by 6 image, filter 1 and its map at stride 1, pooling by hand, overlapping pooling: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/
- filters over several channels, one map per filter, memory of a layer, side halved and channels doubled; the post before: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/
- receptive field; the next post: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/
- parameters of every layer: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/
- global average pooling, 1 by 1 convolution: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/
- LeNet, AlexNet, ResNet: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/

## Headings
- three section headings must stay exactly as here (other pages link to them):
  - `The output-size formula`
  - `The shape after each of five layers`
  - `Output sizes in well-known networks`

## What this post does
- known already (link convolution by hand): kernel slides over an image, one value at each place it fits. stride 1, no padding: image $n$ wide, kernel $k$ wide, $n - k + 1$ positions
- two settings change the count: stride, how far the kernel jumps. padding, a border of zeros put around the image first
- with image size and kernel size: one formula for the size of every feature map. enough to follow the shape through any CNN of convolution and pooling layers

## Stride. Figure `stride`
- **stride**: number of pixels the kernel moves from one position to the next (link: tour of networks)
- rows and columns counted from 0, as in the post with the 6 by 6 image (link)
- `stride`: 3 by 3 kernel on a 5 by 5 image
  - stride 1: starts at columns 0, 1, 2 and rows 0, 1, 2. 9 positions, 3 by 3 map
  - stride 2: starts at columns 0, 2 and rows 0, 2. 4 positions, 2 by 2 map
- same stride downwards: after the last position of a row, back to the left edge and down by the stride. at stride 2 the second row of positions starts at row 2
- picture for it: magnifying glass over a page. at stride 2 it jumps two pixels, never rests on the positions between
- a skipped position is not a skipped pixel: 3 by 3 at stride 2 still covers every pixel of the 5 by 5 image, neighbouring windows overlap by one column
- pixels between two positions are skipped only when stride is larger than the kernel. at the end of a row, any stride above 1 can leave pixels uncovered (see padding)
- why skipping loses little: neighbouring pixels are usually alike, **spatial coherence**. two windows one pixel apart see almost the same pixels, give similar values. so a map from every second window keeps most of what the full map shows
- why use a stride above 1:
  - smaller map: stride 2 roughly halves height and width, so later layers have about a quarter as many values to compute
  - downsampling (shrinking the map) that is learned: the kernel's weights are trained. pooling shrinks by a fixed rule, no weights (link pooling). a strided convolution can take pooling's place
  - less computation: fewer positions, fewer multiplications in this layer and in the layers after it
  - each value of later layers depends on a larger part of the image (link receptive field)
- cost: spatial resolution. fewer values, so less precise about where a feature is
- three ways to make a map smaller:

| Way | Shrinks each side by | Learns? |
| --- | --- | --- |
| convolution, no padding, stride 1 | $k - 1$ | yes |
| convolution, stride $s > 1$ | about a factor $s$ | yes |
| pooling | about a factor of its stride | no |

## Padding. Figures `padded`, `cover`
- **padding**: rows and columns of zeros added around the image before the convolution. padding $p$: $p$ of them on every side, top, bottom, left, right. so each direction grows by $2p$
- added values are zeros, so also called **zero padding**
- `padded`: the 6 by 6 image (link) with padding 1 becomes 8 by 8. filter 1, the diagonal detector, rows 1 −1 −1 / −1 1 −1 / −1 −1 1, at stride 1. map 6 by 6, same size as the image
  - windows wholly inside the image: same as before, so the inner 4 by 4 of the map is the map without padding
  - windows over the edge read some zeros, give the new outer ring
- no pixel of the image changes. a zero adds nothing to the sum, so a window over the edge sums only the real pixels it covers
- reason 1, the edges. `cover`: 5 by 5 image, 3 by 3 kernel, stride 1. each pixel shows how many positions cover it
  - no padding: corner pixel in 1 of the 9 windows, centre pixel in all 9. so what sits at the edge has little effect on the map
  - padding 1: corner 4 times, other edge pixels 6, inner pixels 9
- reason 2, shrinking. 3 by 3 kernel at stride 1 without padding takes 2 off each side per layer. 32 by 32: 30 after one layer, 22 after five, 12 after ten. a deep network runs out of image. with padding 1 every 3 by 3 layer keeps 32 by 32, and the map shrinks only where the designer chooses, by pooling or stride
- reason 3, leftover pixels. kernel and stride may not fit the image exactly. kernel 3 wide, stride 2, row of 6 pixels: sixth pixel never covered. zeros can make the row cover all real pixels
- zeros go on every side, same number on each. not only after the last pixels of one row
- questions worth asking:
  - can padding be more than 1? yes, a setting like the stride: 1, 2 or more. a larger kernel needs more to keep the map the same size
  - needed at stride 1, when nothing is left over? still used: the map shrinks by $k - 1$ and corners are covered less
  - would a smaller kernel do instead? it shrinks the map less and has fewer weights (9 per channel for 3 by 3, 25 for 5 by 5), but any kernel wider than 1 still shrinks it
  - needed because an image is not square? no. height and width are worked out separately
- three amounts have names. outputs at stride 1:

| Name | Padding $p$ | Output |
| --- | --- | --- |
| **valid** | 0 | $n - k + 1$ |
| **same** | $(k - 1)/2$ | $n$ |
| **full** | $k - 1$ | $n + k - 1$ |

- for $n = 32$, $k = 3$: valid 30, same 32, full 34
- valid padding: the one with no padding. every window inside the image, every value from real pixels only
- same padding: just enough zeros that at stride 1 the output has the size of the input. the exact $p$ needs an odd $k$
- full padding: kernel at every position where it overlaps the image by at least one pixel

## The output-size formula. Figure `positions`, demo `positions-row`
- along one direction. input size $n$, kernel size $k$, padding $p$, stride $s$. output size:

$$
O = \left\lfloor \frac{n + 2p - k}{s} \right\rfloor + 1
$$

- $\lfloor \cdot \rfloor$, "floor": round down to a whole number
- condition: kernel no wider than the padded row, $k \le n + 2p$
- version without padding, and why the floor: link convolution by hand. new term $2p$: the row is $n + 2p$ cells long before the kernel starts
- `positions`: two rows of cells, kernel 3 wide, stride 2. pixels of a row numbered from 1 here (and in the demo), to tell them from the padding zeros
- where each piece comes from:
  - left edge of the kernel has room to move $n + 2p - k$ cells
  - divided by $s$: number of jumps
  - floor: a part jump cannot be made
  - $+ 1$: the position it starts at
- top row of `positions`: 5 pixels, one zero at each end, 7 cells. room $7 - 3 = 4$, exactly 2 jumps, 3 positions
- bottom row: 6 pixels, no padding. room $6 - 3 = 3$, $3/2 = 1.5$, 1 jump, 2 positions. pixel 6 never covered
- easy to get wrong: this $+ 1$ is not the bias. the bias is a separate $+ 1$, in the parameter count of a layer (link parameters)
- height and width separately. input $n_h$ high, $n_w$ wide: each through the formula on its own
- says nothing about depth. depth of a convolution's output = number of filters, one map per filter (link across channels)
  - an extra input channel (say infrared beside red, green, blue): filters of that first layer get deeper, so more weights. output height, width, depth all unchanged, so no later layer changes
- pooling: same formula, window as $k$, usually no padding. 2 by 2 at stride 2, even $n$: $(n - 2)/2 + 1 = n/2$. odd $n$: rounded down, 45 gives 22. depth kept
- 1 by 1 kernel, stride 1, no padding: $n - 1 + 1 = n$, size kept (link 1 by 1 convolution)
- ReLU, dropout: act on each value, shape unchanged
- same padding from the formula: ask for output $n$ at stride 1

$$
\begin{aligned}
n + 2p - k + 1 &= n \\
2p &= k - 1 \\
p &= \frac{k - 1}{2}
\end{aligned}
$$

- so $p = 1$ for 3 by 3, 2 for 5 by 5, 3 for 7 by 7
- even $k$: $(k - 1)/2$ not whole, zeros cannot be split equally between two sides. one reason kernels are mostly odd. another: an odd kernel has a centre pixel
- that $p$ with stride $s$: $\lfloor (n - 1)/s \rfloor + 1$, which is $n/s$ rounded up. so stride 2 halves an even side exactly
- demo `positions-row`: formula on one row. buttons change $n$, $k$, $p$, $s$. brackets above the row show the kernel's positions, cells below show the outputs, cells never covered marked "unused"
  - starts at $n = 6$, $k = 3$, $p = 0$, $s = 2$: the bottom row of `positions`, pixel 6 unused
  - to try: predict what $p = 1$ changes, then tap. set $s = 1$: no choice of $n$ and $k$ (with the kernel fitting) leaves a cell unused. make $s$ larger than $k$: cells drop out between positions
  - answer for $p = 1$, after the demo: 8 cells, room 5, $\lfloor 2.5 \rfloor + 1 = 3$ positions. one cell still unused, now a padding zero, so every real pixel is covered

## A 7 by 7 convolution with stride 2. Figure `firstlayer`
- given: input $224 \times 224 \times 3$, 64 filters of 7 by 7, stride 2, padding 3. find: output size, number of values in it, how much of the image each value sees
- $n = 224$, $k = 7$, $p = 3$, $s = 2$:

$$
\begin{aligned}
O &= \left\lfloor \frac{224 + 2 \times 3 - 7}{2} \right\rfloor + 1 \\
&= \left\lfloor \frac{223}{2} \right\rfloor + 1 \\
&= \lfloor 111.5 \rfloor + 1 \\
&= 111 + 1 = 112
\end{aligned}
$$

- 112: height and also width of each map. square image, same $k$, $p$, $s$ both ways, so one calculation gives both
- depth 64, one map per filter. output $112 \times 112 \times 64$
- 3 is same padding for a 7 by 7 kernel, so stride 2 halves: $224/2 = 112$. same padding with stride 2: a common way to halve a map
- `firstlayer`: height and width to scale, depth not. highlighted window and value drawn larger than scale
- **activations** of a layer: the values it outputs. count = height × width × depth:

$$
\begin{aligned}
&112 \times 112 \times 64 \\
&= 12{,}544 \times 64 \\
&= 802{,}816
\end{aligned}
$$

- each one = output of one neuron, one filter at one position. so also the number of neurons in the layer
- ReLU, $\max(0, z)$ (link), acts on each value, count unchanged. memory they need: link across channels
- each value comes from one 7 by 7 window of the image, through all three channels: receptive field $7 \times 7$. grows in later layers (link)

## The shape after each of five layers. Figure `shapes`
- input $32 \times 32 \times 3$. conv 32 filters, max pool, conv 64 filters, max pool, conv 128 filters. every conv 3 by 3, stride 1, padding 1. every pool 2 by 2, stride 2
- question for the reader, before `shapes`: the shape after each layer?
- `shapes`: to scale, height of a block = side of the map, width = channels

| Layer | Side | Shape |
| --- | --- | --- |
| input | | $32 \times 32 \times 3$ |
| conv, 32 | $32 + 2 - 3 + 1 = 32$ | $32 \times 32 \times 32$ |
| pool | $30/2 + 1 = 16$ | $16 \times 16 \times 32$ |
| conv, 64 | $16 + 2 - 3 + 1 = 16$ | $16 \times 16 \times 64$ |
| pool | $14/2 + 1 = 8$ | $8 \times 8 \times 64$ |
| conv, 128 | $8 + 2 - 3 + 1 = 8$ | $8 \times 8 \times 128$ |

- padding 1 is same padding for 3 by 3: each conv keeps the side. each pool halves it
- question worth asking: which formula makes the depth double, 32, 64, 128? none. the formula gives height and width only. depth = number of filters, chosen by the designer. pooling works on each map separately, keeps the depth
- halving the side and doubling the channels at each stage: a common design (link across channels: what it does to the number of values)

## Reading the sizes from code
- new section, worked in full: a network as it appears in code, image not square, one step that rounds down, one overlapping pooling
- the two common Python libraries for networks, PyTorch and Keras, leave out any setting that has its default value. defaults:

| | Convolution | Pooling |
| --- | --- | --- |
| stride | 1 | the window size |
| padding | 0 | 0 |

- so a pooling written with only its window, 2: 2 by 2 at stride 2
- names in code: Keras `padding="valid"` is $p = 0$, the default. Keras `padding="same"`: output $n/s$ rounded up, for any $k$. where the zeros cannot be split equally, Keras puts the extra one at the bottom and on the right. PyTorch takes the number itself, `padding=1`
- PyTorch `Conv2d(8, 16, 4)`: input channels, filters, kernel size, in that order. Keras `Conv2D(16, (4, 4))`: filters, kernel size. input channels not written, it takes them from the layer before
- both round down in pooling by default
- input: one channel, 96 high, 128 wide. PyTorch code:

```python
nn.Conv2d(1, 8, 5, padding=2),
nn.ReLU(),
nn.MaxPool2d(2),
nn.Conv2d(8, 16, 4),
nn.ReLU(),
nn.MaxPool2d(2),
nn.Conv2d(16, 32, 2, stride=2),
nn.ReLU(),
nn.MaxPool2d(3, stride=2),
nn.Flatten(),
nn.Linear(1120, 6),
```

- question for the reader, before the working: shape after each convolution and pooling? does 1120 fit?
- method: for each layer write $k$, $p$, $s$. height through the formula, then width. depth = filters at a convolution, unchanged at a pooling. output of one layer = input of the next
- working, one layer at a time (each fits on its own line or in a short list):
  1. conv, $k = 5$, $p = 2$, $s = 1$: same padding, size kept. $96 \times 128 \times 8$
  2. pool, $k = 2$, $s = 2$: $94/2 + 1 = 48$, $126/2 + 1 = 64$. $48 \times 64 \times 8$
  3. conv, $k = 4$, $p = 0$, $s = 1$: $48 - 4 + 1 = 45$, $64 - 4 + 1 = 61$. $45 \times 61 \times 16$
  4. pool, $k = 2$, $s = 2$: $\lfloor 43/2 \rfloor + 1 = 21 + 1 = 22$, $\lfloor 59/2 \rfloor + 1 = 29 + 1 = 30$. $22 \times 30 \times 16$. here the floor acts: last row and last column of the 45 by 61 maps not covered
  5. conv, $k = 2$, $p = 0$, $s = 2$: $20/2 + 1 = 11$, $28/2 + 1 = 15$. $11 \times 15 \times 32$
  6. pool, $k = 3$, $s = 2$: $8/2 + 1 = 5$, $12/2 + 1 = 7$. $5 \times 7 \times 32$. window 3 with stride 2: overlapping, so "pooling halves" is not a safe shortcut: 11 gives 5, 15 gives 7
- flatten (link how a CNN is built): every value in one row, height × width × depth: $5 \times 7 \times 32 = 1{,}120$. matches the first number of `nn.Linear`
- first fully connected layer: that length = number of inputs. 6 outputs: $1{,}120 \times 6 + 6 = 6{,}726$ parameters, one bias per output (link parameters)
- a wrong first number in `nn.Linear`: the code stops with a size mismatch error as soon as an image goes through. cure: work out the last shape, multiply
- easy to get wrong: forgetting the floor. putting the number of input channels in the shape in place of the number of filters. giving a pooling layer a new depth. taking the kernel's stride default for a pooling layer
- PyTorch prints shapes with channels first, $(8, 96, 128)$. Keras prints channels last, $(96, 128, 8)$. same numbers

## Working backwards from the sizes
- new section: sizes known, a setting missing
- number of filters: read it off, the depth of the output
- kernel size, when $p$ and $s$ are known. at stride 1:

$$
k = n + 2p - O + 1
$$

- at stride 1 with no padding: $k = n - O + 1$
- larger stride: try the likely sizes in the formula. the floor can let more than one kernel give the same output. example $n = 45$, $s = 2$, $p = 0$: $k = 2$ and $k = 3$ both give 22
- stride and padding must be given or be the defaults: one output size alone does not fix all three
- worked. input $200 \times 200 \times 3$, Keras, defaults everywhere, blanks A to D:

```python
Conv2D(32, (9, 9)),
MaxPooling2D((2, 2)),
Conv2D(A, (B, B)),     # gives 90 x 90 x 64
MaxPooling2D((2, 2)),
Conv2D(128, (C, C)),   # gives 41 x 41 x 128
MaxPooling2D((D, D)),  # halves the side
```

- question for the reader, before the working: A, B, C, D?
  - forwards to the first blank: $200 - 9 + 1 = 192$, pooled $192/2 = 96$
  - A: depth of the output, 64
  - B: input side 96, output 90: $96 - 90 + 1 = 7$
  - pool: 90 gives 45
  - C: $45 - 41 + 1 = 5$
  - D: 2. 41 is odd, so $\lfloor 39/2 \rfloor + 1 = 20$, half rounded down
- check: put the answers back, run the formula forwards

## Ending in a 1 by 1 map
- kernel as large as the map, no padding: $\lfloor 0/s \rfloor + 1 = 1$ position. each filter gives one number
- use: replaces flatten and a fully connected layer. last maps $4 \times 4 \times 12$, 10 classes:
  - flatten to 192, fully connected 10: $192 \times 10 + 10 = 1{,}930$ parameters
  - 10 filters of 4 by 4, no padding, each 12 deep: output $1 \times 1 \times 10$, $(4 \times 4 \times 12 + 1) \times 10 = 1{,}930$. same weighted sums, same count. softmax follows as before
  - another way, not the same function: 10 filters of 1 by 1 give $4 \times 4 \times 10$, then average pooling over the whole 4 by 4 gives $1 \times 1 \times 10$. $(12 + 1) \times 10 = 130$ parameters
- **global average pooling**: window as large as the map. $H \times W \times C$ to $1 \times 1 \times C$, whatever $H$ and $W$ (link)

## Stride or pooling
- both can halve the side. $32 \times 32 \times 64$ in, 128 filters of 3 by 3, padding 1, out $16 \times 16 \times 128$ either way:
  - stride 1, then 2 by 2 max pooling: 32, then 16. filter at $32 \times 32 = 1{,}024$ positions
  - stride 2, no pooling: $\lfloor 31/2 \rfloor + 1 = 16$. filter at $16 \times 16 = 256$ positions, a quarter
- parameters the same, $(3 \times 3 \times 64 + 1) \times 128 = 73{,}856$: pooling adds none, stride does not change the count
- choose stride: less computation, no extra layer, downsampling is learned. most positions are never computed
- choose max pooling: every position computed, the strongest response in each block kept, so a small shift inside the block changes little. rule fixed, nothing to learn

## Output sizes in well-known networks
- each a layer setting met in practice (link LeNet, AlexNet, ResNet)
- question for the reader: work out each before the answers

1. LeNet-style first convolution: $n = 32$, $k = 5$, $p = 0$, $s = 1$
2. convolution with same padding: $n = 32$, $k = 3$, $p = 1$, $s = 1$
3. AlexNet's first convolution: $n = 227$, $k = 11$, $p = 0$, $s = 4$
4. ResNet's first convolution: $n = 224$, $k = 7$, $p = 3$, $s = 2$
5. 2 by 2 max pooling: $n = 28$, $k = 2$, $p = 0$, $s = 2$
6. kernel and stride that do not fit: $n = 32$, $k = 4$, $p = 0$, $s = 3$

| Row | Working | Output |
| --- | --- | --- |
| 1 | $27/1 + 1$ | 28 |
| 2 | $31/1 + 1$ | 32 |
| 3 | $216/4 + 1$ | 55 |
| 4 | $\lfloor 223/2 \rfloor + 1$ | 112 |
| 5 | $26/2 + 1$ | 14 |
| 6 | $\lfloor 28/3 \rfloor + 1$ | 10 |

- row 4: the 7 by 7 convolution above
- row 5: how pooling turns 28 into 14
- row 6: $28/3 = 9.33$, 9 whole jumps, 10 positions. last one starts at column 27, covers 27 to 30 (from 0). column 31, the last, never covered. same for the last row
- so what does the first layer of AlexNet, LeNet or ResNet do to its input? answer = input size, $k$, $p$, $s$ of that layer, and the output the formula gives

## Strided convolution by hand. Figures `stride3`, `strided`
- stride 3, filter 1 on the 6 by 6 image: $(6 - 3)/3 + 1 = 2$, map 2 by 2
- `stride3`: kernel 3 wide moving 3 at a time: four blocks that touch, no overlap, every pixel used exactly once
- top left block holds the diagonal of 1s the filter looks for: 3. map rows 3 −1 / 3 −1
- these are the values at rows 0, 3 and columns 0, 3 of the stride 1 map (link 6 by 6 image)
- true of any stride: same input, kernel and padding, stride $s$ gives every $s$-th value, across and down, of the stride 1 map, and computes only those
- sizes only: $32 \times 32$ grayscale image, 5 by 5 kernel, padding 2, stride 2. output size, number of positions, output with 64 such filters?

$$
\begin{aligned}
O &= \left\lfloor \frac{32 + 2 \times 2 - 5}{2} \right\rfloor + 1 \\
&= \lfloor 15.5 \rfloor + 1 = 16
\end{aligned}
$$

  - output $16 \times 16$. one position per output value: $16 \times 16 = 256$ positions. 64 filters: $16 \times 16 \times 64$
  - 2 is same padding for 5 by 5. the half jump the floor drops would only have reached a padding zero, no real pixel missed
- values: input 4 by 4, 1 to 16 row by row. kernel rows 1 0 / 0 −1. stride 2, no padding: $(4 - 2)/2 + 1 = 2$
- `strided`: kernel on the four 2 by 2 blocks, once each. every block gives $-5$
- weights 1 and $-1$ on the diagonal, 0 elsewhere: top left pixel minus bottom right one
  - top left block: $1 \times 1 + 2 \times 0 + 5 \times 0 + 6 \times (-1)$ $= 1 - 6 = -5$
  - top right: $3 - 8 = -5$
  - bottom left: $9 - 14 = -5$
  - bottom right: $11 - 16 = -5$
- all equal because in this grid the pixel one row down and one column right is always 5 more

## Symbols
- $n$: size of the input along one direction, height or width. $n_h$, $n_w$, "n sub h", "n sub w": height, width
- $k$: size of the kernel or pooling window
- $p$: zeros added on each side
- $s$: stride
- $O$: size of the output along that direction
- $\lfloor x \rfloor$, "floor of x": $x$ rounded down
- $H \times W \times C$: height, width, channels of a stack of maps
- $\max(0, z)$: the larger of 0 and $z$

## To remember
- stride $s$: how far the kernel moves, across and down. above 1 it shrinks each side by about $s$, learned downsampling, less spatial resolution
- padding $p$: $p$ rows and columns of zeros on every side. pixels unchanged. edges count more, the map need not shrink at every layer, leftover pixels can be reached
- valid $p = 0$. same $p = (k - 1)/2$, odd $k$: keeps the size at stride 1, gives $n/s$ rounded up at stride $s$. full $p = k - 1$
- $\lfloor (n + 2p - k)/s \rfloor + 1$, height and width separately. $+ 1$ is the starting position, not the bias. floor drops a part jump
- depth = number of filters. pooling keeps depth. 2 by 2 at stride 2 halves the side, rounded down
- through a network: layer by layer, output of one = input of the next. flattened length = height × width × depth of the last maps
- in code: stride 1 and padding 0 unless written, pooling stride = its window unless written
- backwards at stride 1: $k = n + 2p - O + 1$, filters = output depth
- activations = height × width × depth. $112 \times 112 \times 64 = 802{,}816$

## Test yourself
1. $64 \times 64 \times 3$ image, 32 filters of 5 by 5, same padding, stride 1. $p$, output shape? same $p$ at stride 2? -> $p = (5 - 1)/2 = 2$, $64 \times 64 \times 32$. stride 2: $\lfloor 63/2 \rfloor + 1 = 31 + 1 = 32$, $32 \times 32 \times 32$
2. $100 \times 100$ grayscale image, 16 filters of 3 by 3, stride 3, no padding. output shape, activations, columns never covered? -> $\lfloor 97/3 \rfloor + 1 = 32 + 1 = 33$, $33 \times 33 \times 16$, $17{,}424$ activations. starts at columns 0, 3, ..., 96, last position covers 96 to 98. 1 column, column 99, and likewise 1 row
3. what is wrong: "The $+ 1$ in the output-size formula is there for the bias." -> it counts the starting position. the rest counts jumps, positions = jumps + start. the bias is in the parameter count, 1 per filter
4. $56 \times 56 \times 64$ map to be halved. (a) 2 by 2 max pooling, stride 2. (b) 64 filters of 3 by 3, padding 1, stride 2. outputs? which learns to downsample? -> (a) $54/2 + 1 = 28$, $28 \times 28 \times 64$. (b) $\lfloor 55/2 \rfloor + 1 = 28$, $28 \times 28 \times 64$. (b) learns, its weights are trained. pooling has no weights, always takes the maximum
5. from convolution by hand (link): parameters of 64 filters of 7 by 7 on a $224 \times 224 \times 3$ image? does stride or padding change the count? -> $(7 \times 7 \times 3 + 1) \times 64$ $= 148 \times 64 = 9{,}472$. no: they change how many positions each filter visits, every position uses the same weights
6. draw a row of 7 pixels, kernel 3 wide, stride 2, without padding and with padding 1. mark every position, write the formula -> none: pixels 1 to 3, 3 to 5, 5 to 7, $4/2 + 1 = 3$. padding 1: 9 cells, starts at the first zero, then pixels 2, 4, 6, the last ending on the right-hand zero, $6/2 + 1 = 4$. both exact, no cell left over
7. this network for $28 \times 28$ grayscale images stops with a size error at the last line. shape after each convolution and pooling? correct last line? which single convolution could replace the last two lines?

```python
nn.Conv2d(1, 6, 5),
nn.MaxPool2d(3),
nn.Conv2d(6, 12, 3, padding=1),
nn.AvgPool2d(2),
nn.Flatten(),
nn.Linear(150, 10),
```

   -> $28 - 5 + 1 = 24$, $24 \times 24 \times 6$. pool window 3, stride 3: $21/3 + 1 = 8$, $8 \times 8 \times 6$. same padding: $8 \times 8 \times 12$. pool 2: $4 \times 4 \times 12$. flattened $192$, so `nn.Linear(192, 10)`. ten filters of 4 by 4, `nn.Conv2d(12, 10, 4)`, output $1 \times 1 \times 10$
8. convolution, stride 1, no padding, turns $60 \times 60 \times 16$ into $54 \times 54 \times 32$. kernel size, number of filters? kernel size if padding were 1? -> $60 - 54 + 1 = 7$, 32 filters. with padding 1: $60 + 2 - 54 + 1 = 9$

## Figures and demo, where they help
- `stride`: what stride is. `padded`: what padding does. `cover`: why edges need it. `positions`: the formula's pieces. demo `positions-row`: right after the formula. `firstlayer`: 7 by 7 example. `shapes`: five layers. `stride3`, `strided`: strided convolution by hand
