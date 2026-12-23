# Facts for "The 1 x 1 convolution, bottlenecks and the Inception module"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- 1 by 1 convolution mixes the channels of each pixel, height and width kept. squeezing channels before a costly convolution: about ten times fewer weights and multiplications. used in Network in Network, GoogLeNet's Inception module, ResNet's bottleneck block

## Links (full addresses, use each once or more)
- fully connected layer as $z = Wh + b$, one row of $W$ per output, batches as rows: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/
- activation function, why a bend is needed: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/
- multi-layer perceptron, hidden layers: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/05-hidden-layers-bend-the-boundary/
- softmax: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/
- dropout, batch normalization: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/
- top-5 accuracy: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/
- ReLU: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/
- vanishing gradient: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/
- flattening and the fully connected end of a CNN: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/
- average and max pooling by hand: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/
- a filter has one slice per input channel, stacks of maps, multiplications of a layer: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/
- stride, same padding, output-size formula: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/
- two 3 by 3 layers see a 5 by 5 patch: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/
- counting parameters, blocks of layers, the fully connected end holds most weights: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/
- ResNet, shortcut, AlexNet, VGG: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/
- ImageNet: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/
- overfitting: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/

## Headings
- two headings must stay exactly as here (other pages link to them):
  - `## Multiplications as well as weights`
  - `### The 3 by 3 bottleneck on 56 by 56 by 256, with biases`

## The problem
- typical CNN: maps shrink, stack of maps deepens (link stacks of maps). example: image $224 \times 224 \times 3$, a few layers later $28 \times 28 \times 256$
- a filter has one slice per input channel (link). one 5 by 5 filter on 256 channels: $5 \times 5 \times 256 = 6{,}400$ weights. 256 such filters: 1,638,400
- a 1 by 1 filter changes the number of channels for a small fraction of that

## What a 1 by 1 convolution does. Figure `onebyone`
- `onebyone`: top, stack of 6 maps to stack of 3 maps, same height and width, one pixel highlighted. bottom, that pixel's 6 channel values joined to 3 outputs by 18 lines
- **1 by 1 convolution**: kernel one pixel high, one pixel wide. through all channels like any filter: on $H \times W \times C_{in}$ the filter is $1 \times 1 \times C_{in}$
- at each position: the pixel's $C_{in}$ values times $C_{in}$ weights, added, plus a bias:

$$
\begin{aligned}
&\text{Output}(i, j) = \\
&\quad \sum_{c=1}^{C_{in}} \text{Input}(i, j, c) \cdot w_c + b
\end{aligned}
$$

- $(i, j)$: row and column. $\text{Input}(i, j, c)$: value of that pixel in channel $c$. $w_c$: filter's weight for channel $c$. $b$: filter's bias
- $C_{out}$ filters give $C_{out}$ maps: $H \times W \times C_{in}$ to $H \times W \times C_{out}$. height and width kept at stride 1, no padding needed (a 1 by 1 kernel fits at every pixel)
- looks useless at first: one pixel, no edge or shape can be seen, never a neighbouring pixel
- what it sees: every channel of that pixel. after a few layers each channel is a feature, such as "vertical edge here", "fur texture here". output: new feature, a weighted mix of them at that place
- same as a small fully connected layer from $C_{in}$ values to $C_{out}$, same weights at every pixel. in `onebyone`: $6 \times 3 = 18$ weights, 3 biases, the same 21 numbers at every pixel
- as code, one small dense (fully connected) layer called in a loop:

```java
// A 1 x 1 convolution: the same small dense layer applied to every pixel.
for (int i = 0; i < H; i++)
    for (int j = 0; j < W; j++)
        // C_in numbers in, C_out numbers out
        out[i][j] = dense.apply(in[i][j]);
```

- as a matrix (link fully connected layer): one pixel's channel values as a column $x$, $z = Wx + b$. $W$ is $C_{out} \times C_{in}$, one row per filter. $b$: one bias per filter
- deeper: all pixels at once. each pixel a row of $X$, $X$ is $(H \cdot W) \times C_{in}$, pixels play the part of a batch of examples. rows in place of columns, so $W$ is transposed: $X W^T$, sizes $(H \cdot W) \times C_{in}$ times $C_{in} \times C_{out}$, then the biases added to every row
- parameters, convolution rule (link counting) with kernel size $k = 1$:

$$
(1 \times 1 \times C_{in} + 1) \times C_{out}
$$

- 64 filters of 1 by 1 on $28 \times 28 \times 256$: output $28 \times 28 \times 64$, parameters $(256 + 1) \times 64 = 16{,}448$
- three uses:
  - change the number of channels: reduce, 256 to 64, or raise. height and width kept. number of channels is also called the width of a layer. reducing this way: sometimes **cross-channel pooling**, across channels at one pixel (ordinary pooling: across neighbouring pixels in one channel). unlike ordinary pooling its weights are learned
  - add a nonlinear layer cheaply: followed by ReLU, $\max(0, z)$ (link), one more bend (link activation), for $C_{in} \times C_{out}$ weights plus biases. without an activation after it, only a linear mix
  - save computation: squeeze channels before a 3 by 3 or 5 by 5 convolution. Inception and ResNet do this
- shrinking the maps: the job of stride or pooling (link stride)

## Two filters by hand. Figure `worked`
- input 2 by 2 pixels, 3 channels. two filters $1 \times 1 \times 3$. output 2 by 2, 2 channels
- channel 1 rows: 2 1 / 3 2. channel 2: 3 4 / 2 1. channel 3: 1 2 / 4 3
- filter 1: weights $[1, -1, 2]$, bias 1. filter 2: $[0, 2, -1]$, bias $-1$
- question for the reader, before `worked`: filter 1's output at the top left pixel, channel values 2, 3, 1?
- `worked`: three channels, each filter's weight under its channel, two output maps, top left pixel highlighted
- rows and columns counted from 0. top left pixel $(0, 0)$:

$$
\begin{aligned}
&\text{filter 1:} \\
&\quad 1(2) + (-1)(3) + 2(1) + 1 \\
&\quad = 2 - 3 + 2 + 1 = 2 \\
&\text{filter 2:} \\
&\quad 0(2) + 2(3) + (-1)(1) - 1 \\
&\quad = 0 + 6 - 1 - 1 = 4
\end{aligned}
$$

- the other three, each from its own three values:
  - $(0, 1)$, values $[1, 4, 2]$: $1 - 4 + 4 + 1 = 2$ and $0 + 8 - 2 - 1 = 5$
  - $(1, 0)$, values $[3, 2, 4]$: $3 - 2 + 8 + 1 = 10$ and $0 + 4 - 4 - 1 = -1$
  - $(1, 1)$, values $[2, 1, 3]$: $2 - 1 + 6 + 1 = 8$ and $0 + 2 - 3 - 1 = -2$
- map 1 rows: 2 2 / 10 8. map 2 rows: 4 5 / -1 -2
- no output depends on a neighbour: changing the input's bottom right pixel changes only the bottom right of each map
- same as $Wx + b$: rows of $W$ are $[1, -1, 2]$ and $[0, 2, -1]$, $b = (1, -1)$
- parameters $(3 + 1) \times 2 = 8$. ReLU after it: the two negative values of map 2 become 0

## The bottleneck. Figure `bottleneck`
- `bottleneck`: two ways from 256 channels to 256, bars as wide as the channel counts. direct 5 by 5 against squeeze, 5 by 5, expand
- direct: 256 filters of $5 \times 5 \times 256$, biases left out: $5 \times 5 \times 256 \times 256 = 1{,}638{,}400$ weights
- **bottleneck**, three steps, same input and output shape (same padding in the 5 by 5): 1 by 1 squeezes 256 to 64, 5 by 5 works on 64, 1 by 1 expands to 256. named after the narrow neck in the middle

$$
\begin{aligned}
\text{squeeze:} \quad & 256 \times 64 = 16{,}384 \\
\text{5 by 5:} \quad & 25 \times 64 \times 64 = 102{,}400 \\
\text{expand:} \quad & 64 \times 256 = 16{,}384 \\
\text{total:} \quad & 135{,}168
\end{aligned}
$$

- $1{,}638{,}400 / 135{,}168 \approx 12.1$ times fewer weights
- why not let the 5 by 5 cut the channels: 256 to 64 with a 5 by 5 takes $25 \times 256 \times 64 = 409{,}600$ weights, 25 times the 16,384 of the 1 by 1
- why it saves: convolution has $k \times k \times C_{in} \times C_{out}$ weights, channels in times channels out. both divided by 4: the 5 by 5 needs 16 times fewer. the two 1 by 1 layers add back a little
- general, $C$ channels outside, $C/4$ in the neck, kernel $k$ by $k$, no biases:

$$
\begin{aligned}
\text{direct} &= k^2 C^2 \\
\text{bottleneck} &= \frac{C^2}{4} + \frac{k^2 C^2}{16} + \frac{C^2}{4} \\
&= \frac{(8 + k^2)\, C^2}{16} \\
\frac{\text{direct}}{\text{bottleneck}} &= \frac{16 k^2}{8 + k^2}
\end{aligned}
$$

- $C$ cancels. 5 by 5: $400/33 \approx 12.1$. 3 by 3: $144/17 \approx 8.5$. larger kernel, larger saving, always below 16. only for a neck of a quarter of the outside channels, same channels in and out

### The 3 by 3 bottleneck on 56 by 56 by 256, with biases
- input $56 \times 56 \times 256$. direct: 3 by 3, 256 filters, padding 1, output same shape. bottleneck: 1 by 1 to 64, 3 by 3 with 64 (padding 1), 1 by 1 to 256. one bias per filter, rule $(k \times k \times C_{in} + 1) \times C_{out}$:

$$
\begin{aligned}
\text{direct:} \quad & (9 \times 256 + 1) \times 256 \\
& = 2{,}305 \times 256 = 590{,}080 \\
\text{reduce:} \quad & (256 + 1) \times 64 = 16{,}448 \\
\text{3 by 3:} \quad & (9 \times 64 + 1) \times 64 \\
& = 577 \times 64 = 36{,}928 \\
\text{expand:} \quad & (64 + 1) \times 256 = 16{,}640
\end{aligned}
$$

- bottleneck total: 16,448, 36,928 and 16,640 make 70,016. $590{,}080 / 70{,}016 \approx 8.4$ times fewer
- without biases 589,824 and 69,632, ratio 8.5, as the formula says. biases change almost nothing
- 56 by 56 not in the counts: same weights at every position
- this block with a shortcut added around it: bottleneck block of ResNet-50, ResNet-101, ResNet-152 (link ResNet)
- the price: everything reaching the middle layer passed through 64 channels. what 64 weighted mixes cannot keep of the 256 is lost. neck too narrow: accuracy falls. neck width is a design choice, a quarter is common

## Multiplications as well as weights
- weights: size of a layer. multiplications: work per image. one per weight of a filter, for each output value (link multiplications of a layer):

$$
H_{out} \times W_{out} \times C_{out} \times k^2 \times C_{in}
$$

- $H_{out}$, $W_{out}$: height and width of the output maps. biases need no multiplication
- each multiplication is followed by an addition, so this also counts **multiply-adds**
- unlike the parameter count, grows with the size of the map
- worked: input $28 \times 28 \times 192$, 5 by 5, 32 filters, same padding, output $28 \times 28 \times 32$. $28 \times 28 = 784$ positions per map. direct, against a 1 by 1 to 16 channels first
  - direct: $5 \times 5 \times 192 = 4{,}800$ per output value
  - 1 by 1: 192 per value, $784 \times 16$ values. 5 by 5 after it: $5 \times 5 \times 16 = 400$ per value

$$
\begin{aligned}
&\text{direct:} \\
&\quad 784 \times 32 \times 4{,}800 = 120{,}422{,}400 \\
&\text{1 by 1 to 16:} \\
&\quad 784 \times 16 \times 192 = 2{,}408{,}448 \\
&\text{5 by 5 on 16:} \\
&\quad 784 \times 32 \times 400 = 10{,}035{,}200
\end{aligned}
$$

- reduced total 12,443,648. about 12.4 million against 120.4 million, 9.7 times fewer, same output shape
- no expand step here: the 5 by 5 itself gives the 32 channels wanted
- squeezing 192 to 16 can lose information, as with any neck
- demo `neck`: this same layer. slider sets $c$, channels the 1 by 1 squeezes to, 4 to 192. orange bar: direct 5 by 5. second bar in two blues: darker the 1 by 1, lighter the 5 by 5 after it (key under it). starts at $c = 16$
  - to guess before dragging: the $c$ at which both bars are equally long
  - after the demo, answer: about 155. $784c \times (192 + 800)$ equals the direct cost at $c \approx 154.8$. below it the squeeze saves work, $c = 4$ about 38.7 times cheaper. above it the extra layer costs more than it saves. $c = 192$, no squeeze: 1.24 times the direct cost
  - counts work only, not the accuracy a narrow neck costs

## Network in Network. Figure `nin`
- `nin`: ordinary convolution (k by k, ReLU) beside a NiN block (k by k with ReLU, 1 by 1 with ReLU, 1 by 1 with ReLU)
- ordinary convolution layer, patch $x$, one filter: weighted sum, then ReLU, $y = \max(0, w^T x + b)$. $x$: the patch's values in all channels, as a column. $w$: filter's weights. $b$: its bias. a linear pattern detector, then a bend
- **Network in Network** (NiN), 2013: that step replaced by a small multi-layer perceptron (fully connected network with hidden layers, link), run on every patch. layer called **MLPconv**:

$$
\begin{aligned}
h_1 &= \max(0, W_1 x + b_1) \\
h_2 &= \max(0, W_2 h_1 + b_2) \\
y &= \max(0, W_3 h_2 + b_3)
\end{aligned}
$$

- $h_1$, $h_2$: hidden layers. $y$: outputs at this position, one per channel. $W_1, W_2, W_3$: weight matrices, one row per output, so a row of $W_1$ is one filter's $w^T$. $b_1, b_2, b_3$: bias columns. max taken entry by entry
- built from known layers: line 1 an ordinary $k \times k$ convolution with ReLU, lines 2 and 3 1 by 1 convolutions with ReLU, because a 1 by 1 convolution is a fully connected layer at every position
- **NiN block**, usual form: one $k \times k$ convolution, then two 1 by 1 convolutions, one after another, ReLU after each
- the name "NiN block" is also used loosely for a 1 by 1 layer together with several 3 by 3 and 5 by 5 layers. two readings, different counts: the larger layers all read the 1 by 1's output, or all layers read the block's input. so settle what each layer reads before counting (worked in link counting)
- first network to use 1 by 1 convolutions widely, for nonlinear layers that mix channels. taken up by GoogLeNet, ResNet, and MobileNet (built to run on phones)
- whole network, $224 \times 224$ colour images, four NiN blocks. table shows each block's first convolution. a block's two 1 by 1 layers keep the size:

| Layer | Output |
| --- | --- |
| input | $224 \times 224 \times 3$ |
| NiN block 1: 11 by 11, 96 filters | $54 \times 54 \times 96$ |
| max pool | $26 \times 26 \times 96$ |
| NiN block 2: 5 by 5, 256 filters | $26 \times 26 \times 256$ |
| max pool | $12 \times 12 \times 256$ |
| NiN block 3: 3 by 3, 384 filters | $12 \times 12 \times 384$ |
| max pool | $5 \times 5 \times 384$ |
| NiN block 4: 3 by 3, 1,000 filters | $5 \times 5 \times 1{,}000$ |
| global average pooling | $1 \times 1 \times 1{,}000$ |
| softmax | 1,000 classes |

- every max pool 3 by 3, stride 2, no padding. block 1 stride 4, no padding. blocks 2 to 4 same padding, stride 1. output-size formula (link stride): $\lfloor (224 - 11)/4 \rfloor + 1 = 54$. pools round down: $\lfloor (54 - 3)/2 \rfloor + 1 = 26$, then 12, then 5
- last block: 1,000 output maps, one per class. no fully connected layer at the end

## Global average pooling. Figure `gap`
- `gap`: three 2 by 2 maps (cat, dog, bird), their means, softmax of the means
- **global average pooling**: each whole map replaced by its mean. $H \times W \times C$ to $1 \times 1 \times C$. average pooling (link) with a window as large as the map:

$$
\begin{aligned}
&\text{Output}_c = \\
&\quad \frac{1}{H \times W} \sum_{i=1}^{H} \sum_{j=1}^{W} \text{FeatureMap}_c(i, j)
\end{aligned}
$$

- $\text{FeatureMap}_c(i, j)$: value at row $i$, column $j$ of channel $c$. all $H \times W$ values added
- cat $(6 + 8 + 4 + 6)/4 = 6$. dog $(2 + 0 + 1 + 1)/4 = 1$. bird $(0 + 1 + 0 + 3)/4 = 1$. softmax (link) of $(6, 1, 1)$: about $(0.987, 0.007, 0.007)$
- no parameters
- NiN: one map per class, its mean is the class's score. usual CNN end instead: flatten, then fully connected layers (link)
- for NiN's $5 \times 5 \times 1{,}000$: flattened 25,000 numbers. one fully connected layer to 1,000 classes:

$$
\begin{aligned}
&25{,}000 \times 1{,}000 + 1{,}000 \\
&\quad = 25{,}001{,}000
\end{aligned}
$$

  global average pooling: 0
- three problems of a flattened, fully connected end, and the change:
  - weights: that end usually holds most of a CNN's parameters (link counting), so much of the risk of overfitting (link). global average pooling has no weights to overfit. the convolutions before it still can
  - fixed input size: flattened length depends on the image size. a mean can be taken over a map of any size, as long as the image is large enough to pass through the layers before
  - lost link to place: flattening puts all positions of all maps in one row. with one map per class, each score comes from one map, which still shows where in the image the class was found. the mean itself does not say where
- NiN: fewer parameters than AlexNet (2012, link), though deeper

## Inception. Figures `inception`, `inception-cost`
- same object can fill one photo and a small corner of another. best filter size for a layer hard to choose: 1 by 1, 3 by 3, 5 by 5?
- **Inception module**: all at once. first form, the naive module: previous layer's output into four parallel branches: 1 by 1 conv, 3 by 3 conv, 5 by 5 conv, 3 by 3 max pooling. outputs joined. each branch a different patch size, training decides how much each counts
- **filter concatenation**: maps of all branches stacked along the channels. 64 maps and 128 maps give 192 channels. needs equal height and width in every branch: stride 1 and same padding, $p = 1$ for 3 by 3, $p = 2$ for 5 by 5, pooling 3 by 3 with stride 1 and padding 1
- two problems of the naive module:
  - 3 by 3 and 5 by 5 read all channels of the previous layer, hundreds deep in a network: cost very high
  - pooling keeps its channel count. 256 in, branches 64, 128, 32: $64 + 128 + 32 + 256 = 480$ out, next module dearer still
- one fix for both: 1 by 1 convolutions. before the 3 by 3, before the 5 by 5, after the pooling
- `inception`: the module with these 1 by 1 layers highlighted. without them: naive module
- input $28 \times 28 \times 256$:
  - 1 by 1, 64
  - 1 by 1 to 96, then 3 by 3, 128
  - 1 by 1 to 16, then 5 by 5, 32
  - 3 by 3 max pool, then 1 by 1, 32
- $64 + 128 + 32 + 32 = 256$: output $28 \times 28 \times 256$, same depth as the input
- `inception-cost`: multiplications of the 3 by 3 and 5 by 5 branches, naive and reduced, one scale
- cost of those two branches, 784 positions:

| Layer | Working | Multiplications |
| --- | --- | --- |
| naive 3 by 3 | $784 \cdot 128 \cdot 2{,}304$ | 231,211,008 |
| naive 5 by 5 | $784 \cdot 32 \cdot 6{,}400$ | 160,563,200 |
| 1 by 1 to 96 | $784 \cdot 96 \cdot 256$ | 19,267,584 |
| 3 by 3 on 96 | $784 \cdot 128 \cdot 864$ | 86,704,128 |
| 1 by 1 to 16 | $784 \cdot 16 \cdot 256$ | 3,211,264 |
| 5 by 5 on 16 | $784 \cdot 32 \cdot 400$ | 10,035,200 |

- last factor, weights of one filter: $9 \times 256 = 2{,}304$, $25 \times 256 = 6{,}400$, $9 \times 96 = 864$, $25 \times 16 = 400$
- naive 391,774,208, about 391.8 million. reduced 119,218,176, about 119.2 million. about 3.3 times fewer
- a total of 118 million, sometimes given, comes from rounding each of the four parts down before adding
- both totals: only the two branches the reductions change. the 1 by 1 branch adds about 12.8 million, the 1 by 1 after the pooling about 6.4 million
- deeper: whole module, like for like: naive about 404.6 million ($391.8 + 12.8$), reduced about 138.5 million, about 2.9 times fewer. so 391.8 for two branches must not be set against 138.5 for four

## GoogLeNet
- network that introduced the Inception module. won the ImageNet image classification challenge (ILSVRC) of 2014. ImageNet: large collection of labelled photos (link). top-5 error 6.67 percent, one minus top-5 accuracy (link)
- 22 layers deep, very deep for 2014. about 5 million parameters, about 12 times fewer than AlexNet's 60 million

| Layer | Output |
| --- | --- |
| conv 7 by 7, stride 2 | $112 \times 112 \times 64$ |
| max pool | $56 \times 56 \times 64$ |
| conv 3 by 3, stride 1 | $56 \times 56 \times 192$ |
| max pool | $28 \times 28 \times 192$ |
| Inception 3a | $28 \times 28 \times 256$ |
| Inception 3b | $28 \times 28 \times 480$ |
| max pool | $14 \times 14 \times 480$ |
| Inception 4a to 4e, 5 modules | $14 \times 14 \times 512$ to $832$ |
| max pool | $7 \times 7 \times 832$ |
| Inception 5a, 5b, 2 modules | $7 \times 7 \times 832$ to $1{,}024$ |
| global average pooling | $1 \times 1 \times 1{,}024$ |
| dropout, 40 percent | $1 \times 1 \times 1{,}024$ |
| fully connected, softmax | 1,000 classes |

- input $224 \times 224 \times 3$. every max pool in the table 3 by 3, stride 2. they halve exactly with padding 1: $\lfloor (112 + 2 - 3)/2 \rfloor + 1 = 56$
- nine Inception modules, $2 + 5 + 2$, max pooling between groups halves height and width
- deeper: the count of 22: 3 convolutions at the start (a 1 by 1 before the 3 by 3 is not in the table), 2 for each of 9 modules (longest path), 1 fully connected. $3 + 18 + 1 = 22$. pooling has no weights and is not counted
- module worked above has the channel counts of 3a. 3a's real input has 192 channels, not 256. the 5 by 5 example ($28 \times 28 \times 192$, to 16, then 32 filters) is 3a's 5 by 5 branch
- dropout: switches off a random 40 percent of the values at each training step, against overfitting (link)
- end: global average pooling from NiN, then one fully connected layer to 1,000 classes. most later classification CNNs end the same way
- **auxiliary classifiers**: two small extra outputs partway up, each with its own softmax and loss. training only. their losses added to the main loss with a smaller weight, so early layers also get a gradient from a nearby output. meant to help against the vanishing gradient (link). removed when the trained network is used
- why the design works, two more points:
  - sparse connections: a 3 by 3 or 5 by 5 filter reads directly only the few channels of its own 1 by 1 layer, not every channel of the layer before. each of those few is itself a mix of all of them
  - cost held down by bottlenecks: network can be deeper and wider and still have far fewer parameters than VGG (2014, 3 by 3 layers, 138 million, link)

## Later versions
| Version | Year | What it added |
| --- | --- | --- |
| v1 (GoogLeNet) | 2014 | the module above |
| v2 | 2015 | batch normalization |
| v3 | 2015 | factorized convolutions |
| v4, Inception-ResNet | 2016 | residual connections, in Inception-ResNet only |

- batch normalization (link): keeps the values inside the network at a steady mean and spread, deep networks train faster
- **factorized convolution**: one convolution replaced by smaller ones covering the same patch
  - two 3 by 3 layers at stride 1 see the same 5 by 5 patch as one 5 by 5 (link receptive field). $n$ channels in and out of every layer, multiplications per output position: $9n^2 + 9n^2 = 18n^2$ against $25n^2$, 28 percent fewer
  - 3 by 3 replaced by a 3 by 1 then a 1 by 3: $3n^2 + 3n^2 = 6n^2$ against $9n^2$, about 33 percent fewer
- v4 and Inception-ResNet: published together. v4 has no residual connections. Inception-ResNet joins Inception modules with ResNet's residual connections (link)

## Symbols
- $H$, $W$: height and width of a map. $W$ is also a weight matrix, in $Wx + b$. say which where both appear
- $C_{in}$, "C in": channels of the input. $C_{out}$, "C out": number of filters, channels of the output
- $k$: kernel size, the filter is $k$ by $k$
- $w_c$, "w sub c": filter's weight for channel $c$. $b$: bias
- $C$: channels outside a bottleneck
- $H_{out}$, $W_{out}$: height and width of the output maps
- $h_1$, $h_2$: hidden layers inside a NiN block. $W_1, W_2, W_3$: weight matrices, one row per output
- $\lfloor \cdot \rfloor$, "floor": round down
- $p$: padding. $n$: channels in and out, in the factorized counts

## To remember
- 1 by 1 convolution: fully connected layer across channels, same weights at every pixel. $H \times W \times C_{in}$ to $H \times W \times C_{out}$ at stride 1. $(C_{in} + 1) \times C_{out}$ parameters. never sees a neighbouring pixel
- changes the channels, adds a cheap nonlinear layer with ReLU, makes the next larger convolution cheaper
- bottleneck: squeeze to a quarter, convolve, expand. $16k^2/(8 + k^2)$ times fewer weights without biases: about 12 for 5 by 5, 8.5 for 3 by 3. too narrow loses information
- multiplications $H_{out} W_{out} C_{out} k^2 C_{in}$. parameters do not depend on the map size, work does
- NiN block: $k$ by $k$ convolution, two 1 by 1, ReLU after each. ends with global average pooling, mean of each map, no parameters
- Inception: 1 by 1, 3 by 3, 5 by 5 and pooling side by side, maps concatenated. reductions cut the two costly branches from 391.8 to 119.2 million on $28 \times 28 \times 256$. GoogLeNet: nine modules, 22 layers, about 5 million parameters

## Test yourself
1. 1 by 1 convolution, 32 filters, on $14 \times 14 \times 512$: output shape, parameters, multiplications? -> $14 \times 14 \times 32$. $(512 + 1) \times 32 = 16{,}416$. $14 \times 14 \times 32 \times 512 = 3{,}211{,}264$
2. pixel with channel values $[3, 5, 4]$: output of a 1 by 1 filter with weights $[2, 0, -1]$, bias 0? with $[1, 1, 1]$, bias $-5$? -> $6 + 0 - 4 + 0 = 2$. $3 + 5 + 4 - 5 = 7$
3. 7 by 7 convolution keeping 256 channels: weights directly, and through a neck of 64, no biases? check against $16k^2/(8 + k^2)$ -> direct $49 \times 256 \times 256 = 3{,}211{,}264$. neck $16{,}384 + 200{,}704 + 16{,}384 = 233{,}472$ (middle $49 \times 64 \times 64$). ratio about 13.75. formula $784/57 \approx 13.75$
4. 1 by 1 convolution, pooling or global average pooling? (a) $14 \times 14 \times 512$ to $14 \times 14 \times 128$. (b) $56 \times 56 \times 64$ to $28 \times 28 \times 64$. (c) a classifier that accepts images of any size -> (a) 1 by 1, 128 filters: channels change, 14 by 14 stays. (b) 2 by 2 pooling, stride 2: sides halve, channels stay. (c) global average pooling: one number per map whatever its size, so nothing after it depends on the image size
5. what is wrong: "A 1 by 1 convolution sees only one pixel, so it cannot learn anything a network needs." -> sees one pixel but all its channels, each a feature found by earlier layers. learns weighted mixes: new features, fewer or more channels, a nonlinear layer when a ReLU follows
6. GoogLeNet's last maps $7 \times 7 \times 1{,}024$: parameters of a fully connected layer to 1,000 classes after flattening, and after global average pooling? -> flattened $50{,}176$ numbers: $50{,}176 \times 1{,}000 + 1{,}000 = 50{,}177{,}000$. pooled 1,024 numbers: $1{,}024 \times 1{,}000 + 1{,}000 = 1{,}025{,}000$. the pooling itself has 0
7. (link stride) why must every branch of an Inception module keep the input's height and width? padding of the 5 by 5 branch at stride 1? -> maps stacked along the channels need equal height and width. same padding at stride 1, odd $k$: $p = (k - 1)/2 = 2$. check $(28 + 4 - 5)/1 + 1 = 28$
8. draw from memory the Inception module with its reductions, channel count on every convolution, reductions marked -> input $28 \times 28 \times 256$ into four branches: 1 by 1, 64. 1 by 1 to 96, then 3 by 3, 128. 1 by 1 to 16, then 5 by 5, 32. 3 by 3 max pool, then 1 by 1, 32. concatenated $28 \times 28 \times 256$. reductions: 1 by 1 to 96, 1 by 1 to 16, 1 by 1 after the pooling

## Figures and demo, where they help
- `onebyone`: before the definition. `worked`: two filters by hand, after the question. `bottleneck`: before its counts. demo `neck`: after the 5 by 5 example's count. `nin`: start of Network in Network. `gap`: start of global average pooling. `inception`: after the naive module's two problems. `inception-cost`: beside the cost table
