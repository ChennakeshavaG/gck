# Facts for "Dilated convolution: a wider view for the same weights"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- weights of a kernel spread apart: one layer sees 5 by 5 or 7 by 7 with the same nine weights, map keeps its full size. needed when every pixel gets a label and still needs wide context

## Links (full addresses, use each once or more)
- one position of a kernel worked in full, products plus bias: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/
- memory of a layer, height times width times channels: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/
- stride, padding, same padding, output-size formula: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/
- receptive field, its formula, the jump; the post before: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/
- parameters of a convolution layer; the next post: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/
- semantic segmentation: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/
- object detection (exact address, with its ending): /library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/#what-a-network-is-asked-to-do-with-an-image
- closed form of the receptive field for equal kernels, $1 + L(k - 1)$: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/

## The problem it solves
- known already (link receptive field): each value of a feature map depends on a patch of the input, its receptive field. patch grows layer by layer
- stride 2 and 2 by 2 pooling make it grow faster. each also halves height and width of the map (link sizes)
- one label for a whole image: halving is affordable. a label for every pixel: not affordable, a halved map no longer says exactly where things are
- wanted: wider view in one layer, no extra weights, no smaller map

## Weights spread apart. Figure `rates`
- **dilated convolution**, also **atrous convolution** (French "à trous", "with holes"): weights of a kernel placed apart, gaps between them
- **tap**: the pixel under one weight
- ordinary 3 by 3: nine taps on nine neighbouring pixels. dilated: nine taps over a larger square, pixels in the gaps skipped
- **dilation rate** $r$: step from one tap to the next, in pixels, both down and across. whole number, 1 or more. $r - 1$ pixels left out between two taps
  - $r = 1$: no gap, ordinary convolution
  - $r = 2$: one pixel skipped
  - $r = 3$: two pixels skipped
- `rates`: 3 by 3 kernel at rates 1, 2, 3. spans 3 by 3, 5 by 5, 7 by 7. nine weights each time
- the rest as in ordinary convolution (link step by step): at each position nine weights times the nine pixels under the taps, add products and bias, one value of the map. then move by the stride
- stride and dilation, two different spacings:
  - stride: how far the whole kernel moves between one output and the next
  - dilation rate: how far apart the taps are within one position
- one dimension, 3-wide kernel. code, exactly:

```java
// one output of a 3-wide kernel w at dilation rate r
double out = w[0] * x[i] + w[1] * x[i + r] + w[2] * x[i + 2 * r] + b;
// the stride decides the next i: i + 1 at stride 1, i + 2 at stride 2
```

## Effective kernel size. Figure `span`
- **effective kernel size** $k_{eff}$: side of the square the taps span
- why: a row of $k$ taps has $k - 1$ steps, each $r$ pixels. first tap to last: $(k - 1)r$. plus 1 for the first tap's own pixel

$$
\begin{aligned}
k_{eff} &= 1 + (k - 1)\,r \\
&= k + (k - 1)(r - 1)
\end{aligned}
$$

- $k$: kernel size, 3 for 3 by 3. second form, same number: the kernel's own $k$ pixels, plus $r - 1$ skipped pixels in each of $k - 1$ gaps. $r = 1$ gives $k$. second form is the one usually printed
- `span`: one row, 3-wide kernel, rate 4. weights 4 apart, $1 + 2 \times 4 = 9$ pixels
- second way to see it: same arithmetic as a 9-wide kernel with 0 in the gaps. the zeros are the holes. fixed, never changed by training, so not parameters. only the three weights are learned
- worked, 3 by 3 kernel, rates 1 to 4. how far does each reach, how many pixels are used, which rate matches a 5 by 5 kernel? with $k = 3$: $k_{eff} = 3 + 2(r - 1)$

| Rate $r$ | $k_{eff}$ | Used |
| --- | --- | --- |
| 1 | $3 + 0 = 3$ | 9 of 9 |
| 2 | $3 + 2 = 5$ | 9 of 25 |
| 3 | $3 + 4 = 7$ | 9 of 49 |
| 4 | $3 + 6 = 9$ | 9 of 81 |

- "used": pixels read, out of all pixels in the span. always $3 \times 3 = 9$, one per weight. only the spacing changes
- rate 2: same 5 by 5 span as an ordinary 5 by 5 kernel, 9 weights in place of 25
- any kernel size: 5 by 5 at rate 2: $5 + 4 \times 1 = 9$, span 9 by 9, still 25 weights
- $k_{eff}$ = receptive field of one dilated layer on its own input

### Demo `rate-buttons`
- 3 by 3 kernel in the middle of a 9 by 9 grid. taps filled, span outlined. four buttons, rate 1 to rate 4, starts at rate 2. under the grid: $k_{eff}$ worked out, weights, pixels used in the span, map size without padding and with padding equal to the rate
- predict before tapping: at which rate does the span cover the whole grid? after the demo: rate 4, $k_{eff} = 9$. without padding the map is then 1 by 1
- watch: used share of the span falls as the span grows, from 9 of 9 to 9 of 81. weights stay 9

## Same weights, wider view. Figure `ways`
- question worth asking: is the filter the same size, only skipping a pixel and taking the next? yes. still 3 by 3, nine weights and one bias (one input channel)
- so same parameter count as an ordinary layer with the same kernel size, input channels and number of filters (link counting parameters)
- question worth asking: is the wide view the second layer of a stack, where the first has already learned the detail? no. different thing
  - stacking ordinary 3 by 3 layers at stride 1: view widens a layer at a time, 3 by 3, then 5 by 5
  - dilated layer: wide view at once, in a single layer, the first one included
- `ways`: one dimension, a value depending on a 5-pixel stretch. left, two ordinary layers, each value reading 3 of the layer below. right, one layer at rate 2, reading pixels 1, 3 and 5 directly
- in two dimensions, one channel all through, biases left out:
  - stacked: two layers, 9 weights each, 18. reads all 25 pixels of the patch
  - dilated: one layer, 9 weights. reads 9 of the 25. the other 16 skipped: the price of the wider view
- question worth asking: is dilation again a way to make the map smaller? no. aim is a larger receptive field. with the right padding the map keeps its size exactly

## Output size
- same formula as before (link sizes), $k_{eff}$ in place of $k$: the kernel needs room for its whole span

$$
O = \left\lfloor \frac{n + 2p - k_{eff}}{s} \right\rfloor + 1
$$

- $n$: input height (or width). $p$: padding on each side. $s$: stride. $O$: output height (or width). $\lfloor \cdot \rfloor$: round down
- worked, 32 by 32 map, 3 by 3 kernel, rate 2, so $k_{eff} = 5$, padding 2, stride 1:

$$
\begin{aligned}
O &= \frac{32 + 4 - 5}{1} + 1 \\
&= 31 + 1 = 32
\end{aligned}
$$

- 32 by 32 kept, no resolution lost
- same padding at stride 1, odd $k_{eff}$: $p = (k_{eff} - 1)/2$. for a 3 by 3 kernel: $p = r$. padding 1 at rate 1, 2 at rate 2, 4 at rate 4
- no padding, stride 1: map shrinks by $k_{eff} - 1$ on each side length. more than with an ordinary kernel of the same $k$, for $r$ above 1
- padding sets the output size only. it does not change the receptive field. $k_{eff}$ sets that, padding or no padding

## One dilated output by hand. Figure `sum54`
- worked. input $I$, 7 by 7, numbers 1 to 16 on every second row and column, zeros between. rows and columns numbered from 0:

$$
I = \begin{bmatrix}
1 & 0 & 2 & 0 & 3 & 0 & 4 \\
0 & 0 & 0 & 0 & 0 & 0 & 0 \\
5 & 0 & 6 & 0 & 7 & 0 & 8 \\
0 & 0 & 0 & 0 & 0 & 0 & 0 \\
9 & 0 & 10 & 0 & 11 & 0 & 12 \\
0 & 0 & 0 & 0 & 0 & 0 & 0 \\
13 & 0 & 14 & 0 & 15 & 0 & 16
\end{bmatrix}
$$

- kernel 3 by 3, every weight 1. rate 2, stride 1, no padding, no bias. find the output at the top left, $O(0,0)$
- predict before the figure: which nine pixels does the kernel read there?
- `sum54`: the taps on the input, inside the 5 by 5 span, with the row sums
- taps 2 apart from (0, 0): rows 0, 2, 4 and columns 0, 2, 4. all weights 1, so output is the plain sum of the nine pixels:

$$
\begin{aligned}
\text{row 0: } & 1 + 2 + 3 = 6 \\
\text{row 2: } & 5 + 6 + 7 = 18 \\
\text{row 4: } & 9 + 10 + 11 = 30 \\
O(0,0) &= 6 + 18 + 30 = 54
\end{aligned}
$$

- size of the whole output: span 5, so $7 - 5 + 1 = 3$, 3 by 3
- one step right, (0, 1): taps on columns 1, 3, 5, all zeros, output 0
- in this input every value in an odd row or an odd column is 0. so the taps land on the numbers only when the window starts on an even row and an even column
- zeros in the output: from the zeros in the input, not from the dilation
- what holds for any input: at one position the taps sit on one evenly spaced grid, pixels between them never enter that output. leads to the gridding effect below

## Why spread the weights: wide context, full resolution
- ordinary CNN: receptive field small at first, grows. first layers find fine detail such as edges, later layers need wider context (link receptive field)
- pooling and strided convolution speed the growth, and shrink the map. fine for classification: one label for the whole image, exact place of the object does not matter
- **dense prediction**: tasks with an answer for every pixel. output is a map as large as the input
  - semantic segmentation: a class label for every pixel, road, car, person (link)
  - depth estimation: how far away each pixel is
- object detection: finds objects, draws a box around each (link object detection). not an answer per pixel, but a similar need: wide context to recognise an object, fine resolution to place its box exactly. often listed with dense prediction
- road scene: to label one pixel "road", a wide area around it must be seen, and the answer must stay at that exact pixel
- dilated convolution gives both: large receptive field without pooling or striding, full resolution kept (with same padding, stride 1)
- sound, along time: WaveNet, a network that generates speech, uses dilated convolutions along a recording. each output depends on a long stretch of earlier sound
- context at several sizes: 3 by 3 dilated layers with rates 1, 2 and 4 side by side, all reading the same map, see 3, 5 and 9 pixels a side at once
- usual practice: ordinary convolutions in the first layers, where edges are found. dilation in later layers, widens the view without shrinking the map further
- when the finest detail of the input matters little, for example simple images: dilation possible from the first layers. wide view from the start, no building up over several layers

## What it costs. Figure `thin`
- at rate 2 or more a kernel never reads two neighbouring pixels within one output. so it can miss fine local detail: cannot see the shape of a pattern only a pixel or two wide
- `thin`: a line one pixel wide, two neighbouring outputs of a 3 by 3 kernel at rate 2. first has taps on both sides of the line, misses it. next has a column of three taps on it. so the line is missed by some outputs, not by all
- acceptable when wide context matters more than the finest detail. also why dilation is usually kept out of the very first layers
- **gridding effect**: several layers stacked with the same rate, 2 or more. each output reads only an evenly spaced subset of the inputs in its receptive field, neighbouring outputs read separate subsets. every input is still read by some output. cure: mixed rates such as 1, 2, 4 (figure `stack` below)
- memory in the forward pass: maps stay full size. memory of a layer's output grows with height times width times channels (link channels)
  - against an ordinary convolution with the same output size: about the same
  - against a strided or pooled design with the same number of channels: each halving avoided keeps 4 times as many values

## Several dilated layers in a row. Figure `stack`
- known already (link receptive field): each layer adds $(k_l - 1)J_{l-1}$. $J_{l-1}$: jump, product of the strides of the layers below. for a dilated layer $k_{eff}$ in place of $k$:

$$
\begin{aligned}
RF_l &= RF_{l-1} \\
&\quad + (k_{eff,l} - 1)\,J_{l-1}
\end{aligned}
$$

- $RF_l$: receptive field after layer $l$, from $RF_0 = 1$. $k_{eff,l}$: effective kernel size of layer $l$. every stride 1: jump stays 1, each layer adds $k_{eff} - 1$
- worked. three 3 by 3 layers, stride 1, rates 1, 2, 4. receptive field of the third? first each $k_{eff}$, then add

$$
\begin{aligned}
k_{eff,1} &= 3 + 2 \times 0 = 3 \\
k_{eff,2} &= 3 + 2 \times 1 = 5 \\
k_{eff,3} &= 3 + 2 \times 3 = 9
\end{aligned}
$$

$$
\begin{aligned}
RF_1 &= 1 + (3 - 1) = 3 \\
RF_2 &= 3 + (5 - 1) = 7 \\
RF_3 &= 7 + (9 - 1) = 15
\end{aligned}
$$

- 15 by 15 patch. three ordinary 3 by 3 layers: 7 by 7. same 27 weights both ways (one channel all through, no biases)
- `stack`: one dimension. top, rates 1, 2, 4: inputs one value depends on go 3, 7, 15, no gaps. bottom, rate 2 twice: 5 of 9, every second input, gaps never fill
- top, why no gaps: each tap brings the unbroken patch of the layers below, patches start one rate apart. no gap as long as the rate is at most the width of that patch: 2 against 3, 4 against 7, 8 against 15. so doubling from 1 skips no input
- fourth layer at rate 8: $k_{eff} = 17$, $15 + 16 = 31$
- 3 by 3 kernels, stride 1, rates $1, 2, 4, \dots, 2^{L-1}$: after $L$ layers $2^{L+1} - 1$, exponential growth, weights only grow in step with $L$. ordinary 3 by 3 at stride 1: $2L + 1$, 2 more per layer
- WaveNet: doubling rates, reaches far back in time with few layers
- bottom, the gridding effect: both layers rate 2, every tap an even offset from the centre, odd ones never read by this output. formula says 9: it counts the span. only 5 of the 9 reach the output
- the 7 by 7 example showed the same in two dimensions: one output, one evenly spaced subset
- deeper: rates 2 then 4 leave gaps too, both even: span 13, 7 inputs read. rates 1 then 4: span 11, 9 read. so different rates alone are not enough. doubling from 1 leaves none, for 3 by 3 kernels at stride 1

## Strided or dilated. Figure `compare`
- both can stand in for a pooling layer. opposite effect on the map

| Property | Strided | Dilated |
| --- | --- | --- |
| Output size | reduced | same as input |
| Receptive field | increased | increased |
| Parameters | as ordinary | as ordinary |
| Map shrunk | yes | no |
| Resolution lost | yes | no |
| Typical use | classification | segmentation |

- conditions: strided = stride above 1. dilated = stride 1 with same padding, $p = r$ for 3 by 3. "as ordinary": as an ordinary convolution with the same kernel size, channels and filters
- shrinking the map is also called **downsampling**
- grow the receptive field differently (link receptive field):
  - strided: own field on its input is only its kernel. multiplies the jump, so every later layer with a kernel above 1 covers more of the input
  - dilated at stride 1: widens its own view, leaves the jump alone

### Same 64 by 64 input, two layers
- worked. input 64 by 64, one channel. 64 filters of 3 by 3, with biases
  - strided layer: stride 2, padding 1. aim: shrink the map
  - dilated layer: rate 2, stride 1, padding 2. aim: widen the view
- find output size, receptive field, parameters of each. sizes to be predicted first
- strided:

$$
\begin{aligned}
O &= \left\lfloor \frac{64 + 2 - 3}{2} \right\rfloor + 1 \\
&= \lfloor 31.5 \rfloor + 1 = 32
\end{aligned}
$$

- dilated, $k_{eff} = 3 + 2 \times 1 = 5$:

$$
\begin{aligned}
O &= \frac{64 + 4 - 5}{1} + 1 \\
&= 63 + 1 = 64
\end{aligned}
$$

- parameters, the same for both, dilation adds none:

$$
\begin{aligned}
&(3 \times 3 \times 1 + 1) \times 64 \\
&= 10 \times 64 = 640
\end{aligned}
$$

  - 9 weights and 1 bias per filter: 576 weights and 64 biases
- strided: output $32 \times 32 \times 64$, receptive field 3 by 3. dilated: $64 \times 64 \times 64$, 5 by 5. 640 parameters each
- `compare`: both layers drawn to scale with these numbers
- colour input, 3 channels: $(27 + 1) \times 64 = 1{,}792$, again the same for both

### Two choices (question first, then its answer)
- every pixel of a road scene must be labelled, each pixel needs wide context. strided or dilated? dilated: large receptive field, no resolution lost, and a label per pixel needs full resolution
- a pooling layer must go, without losing resolution and without adding parameters. what takes over its job? dilation: give a rate above 1 to a convolution the network already has. receptive field grows, map stays full size, parameters unchanged. (a brand new dilated layer would add its own weights, a pooling layer has none)
  - deeper, in numbers: 3 by 3 conv, 2 by 2 pool (stride 2), 3 by 3 conv sees 8 (link receptive field). without the pool, second conv at rate 2: $3 + (5 - 1) = 7$. about the same view, no halving. without the pool the jump stays 1, so later layers need a rate too to keep up

## Symbols
- $r$, "r": dilation rate, step from one tap to the next, in pixels
- $k$, "k": kernel size
- $k_{eff}$, "k effective": side of the square the taps span
- $n$, "n": height (or width) of the input
- $p$, "p": padding on each side
- $s$, "s": stride
- $O$, "O": height (or width) of the output. $O(i, j)$: output value at row $i$, column $j$
- $RF_l$, "R F sub l": receptive field after layer $l$, width in input pixels
- $J_l$, "J sub l": jump, product of the strides up to layer $l$
- $L$, "L": number of layers

## To remember
- dilated (atrous) convolution: taps spread apart, $r - 1$ skipped pixels between neighbouring taps. rate 1 is ordinary convolution
- $k_{eff} = k + (k - 1)(r - 1)$. 3 by 3 kernel: 3, 5, 7, 9 at rates 1 to 4, always 9 weights
- no added parameters. one layer's view widened at once, different from growth layer by layer
- output size: the usual formula with $k_{eff}$. $p = r$ keeps the map for a 3 by 3 kernel at stride 1
- dilated: dense prediction such as segmentation, and audio. wide context at full resolution. strided: shrinks the map, suits classification. both can replace pooling
- costs: fine detail between taps can be missed. same rate stacked, 2 or more: gridding. full-size maps take more memory than shrunk ones
- 3 by 3 layers at stride 1 with rates 1, 2, 4: no gaps, receptive field 3, 7, 15

## Test yourself
1. 3 by 3 kernel, rate 3. $k_{eff}$, and weights without the bias? 28 by 28 map, stride 1: output with no padding? padding that keeps 28 by 28? -> $k_{eff} = 3 + 2 \times 2 = 7$, still 9 weights. $28 - 7 + 1 = 22$, so 22 by 22. $p = (7 - 1)/2 = 3$, check $(28 + 6 - 7) + 1 = 28$
2. the 7 by 7 input, all-ones kernel, rate 2. outputs at (0, 2), (2, 0), (2, 2)? -> (0, 2): rows 0, 2, 4, columns 2, 4, 6, $9 + 21 + 33 = 63$. (2, 0): rows 2, 4, 6, columns 0, 2, 4, $18 + 30 + 42 = 90$. (2, 2): rows 2, 4, 6, columns 2, 4, 6, $21 + 33 + 45 = 99$. whole output, by rows: 54, 0, 63, then 0, 0, 0, then 90, 0, 99
3. "A dilated 3 by 3 layer at rate 2 sees a 5 by 5 patch, so it has 25 weights per channel, and it is used to make the map smaller." what is wrong? -> two things. 9 weights per channel, not 25: 16 pixels skipped, zeros in the gaps fixed, not learned. not for shrinking: padding 2 at stride 1 keeps the size, purpose is a larger receptive field
4. strided or dilated? (a) phone app: cat or dog in a photo. (b) every pixel of a tumour marked in a medical scan, shape of the surrounding tissue matters. (c) speech model, each output depends on a long stretch of earlier sound -> (a) strided, or pooling: one label, shrinking loses nothing that matters, smaller map cheaper on a phone. (b) dilated: label per pixel needs full resolution, wide view takes in the tissue. (c) dilated along time, rates that double, as in WaveNet
5. four 3 by 3 layers, stride 1, rates 1, 2, 4, 8. receptive field after the fourth? how many ordinary 3 by 3 layers at stride 1 for the same? rule $1 + L(k - 1)$ (link how a CNN is built) -> $k_{eff}$ 3, 5, 9, 17. receptive field 3, 7, 15, 31. $1 + 2L = 31$, $L = 15$
6. which grows the receptive field without reducing resolution: strided convolution, max pooling, dilated convolution, 1 by 1 convolution? -> dilated, with same padding at stride 1. strided and max pooling (stride 2) shrink the map. 1 by 1 at stride 1 keeps the size but adds $k - 1 = 0$ to the field
7. draw from memory: 7 by 7 grid, taps and span of a 3 by 3 kernel at rate 3 in the middle -> taps at rows and columns 0, 3, 6: corners, middles of the edges, centre. span is the whole grid. two empty pixels between neighbouring taps
