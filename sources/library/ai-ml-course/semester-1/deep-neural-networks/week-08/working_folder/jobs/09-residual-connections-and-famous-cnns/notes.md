# Facts for "Residual connections, and the CNNs everyone builds on"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- LeNet to VGG: same pipeline, deeper each time. then extra plain layers made training worse. ResNet's shortcut adds a block's input to its output: 50 to 152 layers train. where a new image model usually starts

## Links (full addresses, use each once or more)
- convolution, ReLU, pooling, overlapping pooling: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/
- smaller maps, more channels through a network: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/
- stride, padding, output-size formula, ResNet's first layer 224 to 112: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/
- why small kernels are stacked, receptive field: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/
- dilated convolution: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/05-dilated-convolution/
- counting parameters, VGG-16's total, why the fully connected end is large: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/
- 1 by 1 convolution, bottleneck counts, multiply-adds, global average pooling, Inception, GoogLeNet: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/
- ImageNet, pre-trained networks, fine-tuning, data augmentation: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/
- CNN pipeline, flatten, fully connected end, LeNet-shaped colour network: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/
- gradients shrinking with depth: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/
- ReLU, vanishing and exploding gradient, 0.5 over 20 layers drawn, degradation named: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/
- depth and width of fully connected networks: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/
- dropout, batch normalization: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/
- top-5 accuracy: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/
- residual of a regression line: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/
- overfitting, underfitting: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/

## Headings
- one heading must stay exactly as here (another page links to it): `### VGG: only 3 by 3 kernels`

## What this post does
- parts of a CNN already known: convolution, ReLU, pooling, stride, padding, 1 by 1 convolution, fully connected end (links)
- now: a few published networks that put them together, copied by later designs
- 1998 to 2015: deeper and deeper. problem: adding layers to a plain stack (layers one after another, no shortcuts) began to make training worse. solution: residual connection, a shortcut that adds a block's input to its output. in most deep networks since

## Six networks, 1998 to 2015. Figure `timeline`
- `timeline`: six networks by year, depth as bars to scale, parameter counts beside
- depth here: layers with weights, convolutions and fully connected. pooling has none, not counted

| Network | Year | Layers | Parameters | Known for |
| --- | --- | --- | --- | --- |
| LeNet-5 | 1998 | 5 | about 60 thousand | handwritten digits |
| AlexNet | 2012 | 8 | about 60 million | made CNNs the standard method for photos |
| VGG-16 | 2014 | 16 | 138 million | only 3 by 3 kernels |
| GoogLeNet | 2014 | 22 | about 5 million | Inception modules, parallel branches of different kernel sizes (link) |
| ResNet-50 | 2015 | 50 | 25.6 million | residual connections |
| ResNet-152 | 2015 | 152 | about 60 million | residual connections, very deep |

- AlexNet, GoogLeNet, ResNet: each won the image classification challenge on ImageNet (large labelled photo collection, link) in its year. VGG: second in classification in 2014
- parameter count does not follow depth:
  - VGG-16 138 million, GoogLeNet about 5 million though deeper. most of VGG's in its large fully connected end (link counting). GoogLeNet: one small fully connected layer at the end, channels squeezed by 1 by 1 convolutions before the costly layers
  - ResNet-152 three times as deep as ResNet-50, about 2.4 times the parameters
- deeper: 5 million is the published figure (12 times fewer than AlexNet). GoogLeNet in the PyTorch library: 6.6 million

## LeNet, AlexNet, VGG: one pipeline. Figure `families`
- `families`: every layer of the three in order, one mark each, one scale. tall boxes convolutions, short boxes pooling, circles fully connected
- shared shape (link pipeline): convolution and pooling repeated, flatten, three fully connected layers, the last with one output per class
- what changes: input size, number of convolutions between poolings, kernel sizes

### LeNet-5, layer by layer
- best-known early CNN. handwritten digits 0 to 9. used to read amounts on bank cheques. tested on MNIST, a standard set of handwritten digits in grayscale
- 5 in the name: version number. LeNet-1 and LeNet-4 came earlier. (by coincidence, also five layers with weights)
- input 32 by 32, one channel. tanh-like activations, sigmoid family, not ReLU. average pooling, called subsampling
- continues the colour version seen before (link how a CNN is built), here grayscale and with one more fully connected layer
- every convolution 5 by 5, stride 1, no padding. every pooling 2 by 2, stride 2. output-size and counting rules (links)

| Layer | Output | Parameters |
| --- | --- | --- |
| input | $32 \times 32 \times 1$ | 0 |
| conv, 6 filters | $28 \times 28 \times 6$ | $(5 \cdot 5 \cdot 1 + 1) \cdot 6 = 156$ |
| pool | $14 \times 14 \times 6$ | 0 |
| conv, 16 filters | $10 \times 10 \times 16$ | $(5 \cdot 5 \cdot 6 + 1) \cdot 16 = 2{,}416$ |
| pool | $5 \times 5 \times 16$ | 0 |
| flatten | 400 | 0 |
| fully connected | 120 | $400 \cdot 120 + 120 = 48{,}120$ |
| fully connected | 84 | $120 \cdot 84 + 84 = 10{,}164$ |
| output | 10, one per digit | $84 \cdot 10 + 10 = 850$ |
| total | | 61,706 |

- sides: $32 - 5 + 1 = 28$, half 14. $14 - 5 + 1 = 10$, half 5
- layers with weights: 2 convolutions, 3 fully connected
- table is the modern form. 1998 network: same shapes, small differences inside, about 60,000 parameters. deeper: second convolution's filters each read only some of the 6 maps. each subsampling had a weight and a bias per map. output layer compared distances instead of softmax

### AlexNet: bigger, with ReLU
- same pipeline scaled up: colour photos 227 by 227, 1,000 classes. 5 convolutions, 3 fully connected, 8 layers with weights
- changes it brought to large image networks:
  - ReLU in place of sigmoid and tanh. trains faster in deep networks: slope 1 wherever active (link)
  - dropout, random nodes switched off at each training step, in the first two fully connected layers (link). later VGG and GoogLeNet use it, ResNet does not
  - data augmentation: more training images from the ones there are, by flipping, cropping, changing colours a little (link)
  - training on two GPUs, graphics cards that do many multiplications at once
  - local response normalization: rescaling across neighbouring channels. dropped later, VGG found no gain
- ReLU, augmentation, GPUs: still standard
- top-5 error on ImageNet's 2012 test: 15.3 percent, second-best entry 26.2. top-5 error: share of test photos whose true class is not among the five highest scores, one minus top-5 accuracy (link). 15.3 is an average over seven networks. one network alone: 18.2 on validation photos

| Layer | Setting | Output |
| --- | --- | --- |
| conv 1 | 96 of $11 \times 11$, stride 4 | $55 \times 55 \times 96$ |
| pool | $3 \times 3$, stride 2 | $27 \times 27 \times 96$ |
| conv 2 | 256 of $5 \times 5$, same padding | $27 \times 27 \times 256$ |
| pool | $3 \times 3$, stride 2 | $13 \times 13 \times 256$ |
| conv 3 | 384 of $3 \times 3$, same | $13 \times 13 \times 384$ |
| conv 4 | 384 of $3 \times 3$, same | $13 \times 13 \times 384$ |
| conv 5 | 256 of $3 \times 3$, same | $13 \times 13 \times 256$ |
| pool | $3 \times 3$, stride 2 | $6 \times 6 \times 256$ |
| fully connected | 4,096, 4,096, 1,000 | softmax, 1,000 classes |

- sizes, no padding in conv 1 and the pools: $(227 - 11)/4 + 1 = 55$. $(55 - 3)/2 + 1 = 27$. $(27 - 3)/2 + 1 = 13$. $(13 - 3)/2 + 1 = 6$. flattened $6 \times 6 \times 256 = 9{,}216$
- input often given as 224 by 224, as in the original paper. 227 makes the first layer's sum come out whole
- pools: overlapping pooling, window 3, step 2 (link)
- parameters of these layers: 62,378,344. three fully connected layers 58,631,144, 94 percent
- deeper: original split three convolutions (2, 4, 5) into two halves, one per GPU: 60,965,224, about 61 million. usually quoted as 60 million

### VGG: only 3 by 3 kernels
- uniform design. every convolution 3 by 3, stride 1, same padding ($p = 1$): keeps height and width. every pooling 2 by 2 max, stride 2: halves them
- VGG-16: 13 convolutions in five groups, 3 fully connected. input $224 \times 224 \times 3$

| Group | Convolutions | After the group's pooling |
| --- | --- | --- |
| 1 | 2 of 64 filters | $112 \times 112 \times 64$ |
| 2 | 2 of 128 | $56 \times 56 \times 128$ |
| 3 | 3 of 256 | $28 \times 28 \times 256$ |
| 4 | 3 of 512 | $14 \times 14 \times 512$ |
| 5 | 3 of 512 | $7 \times 7 \times 512$ |

- end: fully connected 4,096, 4,096, 1,000
- why 3 by 3: two in a row see the same 5 by 5 patch as one 5 by 5 layer, 28 percent fewer weights when all channel counts are equal, one more ReLU (link receptive field)
- 138 million parameters, about 89 percent in the fully connected end (link counting)
- VGG-19: one more convolution in each of the last three groups. 144 million

## The depth problem. Figure `degrade`
- `degrade`: training error against training steps, plain 20 layers and plain 56 layers. the deeper ends higher. shape only, not measured values
- 8 layers to 16 brought accuracy. more plain layers: does not keep helping
- shown in the ResNet paper, both with plain stacks:
  - CIFAR-10 (60,000 small photos, 32 by 32, 10 classes): 56 layers ended with higher training error than 20, and higher test error
  - ImageNet: 34 layers higher training error than 18
- **degradation**: past some depth, more layers in a plain network give a higher training error (named before, link)
- not overfitting. overfitting (link): low training error, high error on new data. here the training error itself is higher. harder to optimise
- why surprising: a solution exists for the deeper network. copy the 20 trained layers, let the other 36 pass their input on unchanged, the identity $H(x) = x$. then as good as the shallow one on the training data. training does not find it
- likely reason: hard for convolutions and ReLUs, starting from random weights, to learn to output exactly their input

## The residual block. Figure `block`
- `block`: plain block, output $H(x)$. residual block, layers give $F(x)$, identity shortcut adds $x$ at the end
- **residual block**: a few layers, their input also carried around them and added to their output:

$$
y = F(x) + x
$$

- $x$: block's input, a stack of feature maps. $F(x)$: what the block's layers compute. $y$: output, same shape as $x$. addition value by value
- **identity shortcut**: the path carrying $x$ around the layers. no weights. **residual connection**, also **skip connection**: this shortcut with the addition
- $H(x)$: the mapping the block should compute. plain block learns $H(x)$ directly. residual block $H(x) = F(x) + x$, so its layers learn only

$$
F(x) = H(x) - x
$$

- called the **residual**: what is left of the wanted output after taking the input away. same sense as the residual of a regression line (link)
- if the best a block can do is pass its input on: layers learn $F(x) = 0$, reached by moving weights towards zero. easier than building the identity from convolutions and ReLUs
- so an extra block can cost little: learns to do nothing, deeper network behaves like the shallower one
- code picture: plain `y = f(x)`. residual `y = x.plus(f(x))`, `f` describes only the change
- **basic block**, ResNet-18 and ResNet-34: two 3 by 3 convolutions, 64 filters each in the first stage. order: convolution, batch normalization, ReLU, convolution, batch normalization, add $x$, ReLU
- batch normalization: rescales the values of each mini-batch to a steady mean and spread (link)
- deeper: batch normalization also learns a scale and a shift of its own. with it, the block's $F$ becomes 0 when the last scale and shift go to 0, since small convolution weights alone are rescaled back up

### A residual block on three numbers
- $x = [4, -2, 3]$, layers give $F(x) = [1.5, 2, -1]$. beside it: $F$ shrunk to 0, block that does nothing
- question for the reader, before the table: $y$ in both cases?

| Step | $F$ as given | $F = 0$ |
| --- | --- | --- |
| $x$ | $[4, -2, 3]$ | $[4, -2, 3]$ |
| $F(x)$ | $[1.5, 2, -1]$ | $[0, 0, 0]$ |
| $F(x) + x$ | $[5.5, 0, 2]$ | $[4, -2, 3]$ |
| $y$, after ReLU | $[5.5, 0, 2]$ | $[4, 0, 3]$ |

- $4 + 1.5 = 5.5$. $-2 + 2 = 0$. $3 - 1 = 2$. nothing negative, ReLU changes nothing
- $F = 0$: sum is $x$, but the final ReLU turns $-2$ into 0, so $y$ is not exactly $x$
- in a ResNet this does not arise: input of every block already came out of a ReLU (first block: a ReLU, then max pooling), no negative values. then $F = 0$ gives $y = x$ exactly

## Why the shortcut helps the gradient. Figure `paths`
- backpropagation multiplies local slopes. plain chain, 20 layers, slope about 0.5 each. share of the gradient reaching layer 1:

$$
0.5^{20} = \frac{1}{1{,}048{,}576} \approx 9.5 \times 10^{-7}
$$

- about a millionth. vanishing gradient (links). early layers barely learn
- residual block: slope of a sum is the sum of slopes, slope of $x$ by itself is 1. for one value, $y$ here the sum before the final ReLU:

$$
\frac{\partial y}{\partial x} = 1 + \frac{\partial F}{\partial x}
$$

$$
\frac{\partial L}{\partial x} = \frac{\partial L}{\partial y} \left( 1 + \frac{\partial F}{\partial x} \right)
$$

- $L$: loss. $\partial L / \partial y$: gradient arriving at the block's output. $\partial F / \partial x$: slope through the block's own layers
- for a stack of values: 1 becomes the identity matrix, same idea
- final ReLU: slope 1 where the sum is positive, leaves the factor alone there. 0 where the sum is negative, blocks it there
- plain: factor per layer is the slope alone. residual: factor per block is 1 plus the slope of its layers. small slope, factor near 1
- 20 blocks, slope 0.05 each: $1.05^{20} \approx 2.65$. slope $-0.05$ each: $0.95^{20} \approx 0.36$. usable size either way
- why 0.05 and not 0.5: a block that only makes a small change to $x$ has a small slope. measured in the ResNet paper: layers of residual networks generally give smaller outputs than those of plain ones. with 0.5 per block the product would grow: $1.5^{20} \approx 3{,}325$. so a shortcut prevents vanishing from small slopes, not growth from large ones
- `paths`: two residual blocks, four paths, factors $1, a, b, ab$. plain chain only $ab$. arrows point forward, gradient travels each path backwards
- $a$, $b$: slopes of the two blocks' layers:

$$
(1 + a)(1 + b) = 1 + a + b + ab
$$

- 1: both shortcuts. $a$: first block's layers, second shortcut. $b$: the other way round. $ab$: both blocks' layers
- 20 blocks: $2^{20} = 1{,}048{,}576$ paths, about a million. one takes every shortcut: factor exactly 1, however small the slopes, when every shortcut is an identity and the final ReLUs are active. other terms add to it or partly cancel it
- three ways to see why residual networks train well:
  - direct path for the gradient back to early layers
  - $n$ blocks: $2^n$ paths of many different depths sharing weights, behaves somewhat like a group of networks. most of the gradient in training comes through the short paths
  - later block gets earlier features unchanged through the shortcut, refines them, need not rebuild them
- vanishing gradients and degradation: two separate things. batch normalization keeps gradients a healthy size, and in the paper's plain networks with it degradation still appeared. explanation there: identity is easy to learn for a residual block, hard for a plain one. easy to mix up: "the shortcut only cures vanishing gradients"
- result: 50 to 152 layers trained well on ImageNet. on ImageNet 34 layers beat 18 once shortcuts were added. a 1,202-layer network on CIFAR-10 trained without difficulty, but did worse on test photos than one of 110, put down to overfitting
- ResNet won ImageNet 2015: top-5 error 3.57 percent, against AlexNet's 15.3 three years before. both averages over several networks. best single ResNet-152: 4.49 on validation photos
- shortcuts now in almost every deep network, transformers (behind language models) included
- different form in two image networks, maps joined along the channels, not added:
  - **DenseNet**: inside a block, each layer reads the maps of all layers before it, stacked
  - **U-Net**: labels every pixel. encoder-decoder: first half shrinks the image to features, second half grows them back. maps of each stage of the first half carried across to the matching stage of the second

## When the shapes do not match. Figure `project`
- `project`: block from $56 \times 56 \times 64$ to $28 \times 28 \times 128$, shortcut through a 1 by 1 convolution, stride 2
- $F(x) + x$ needs equal shapes. at a new stage: size halves, channels double. block's first convolution stride 2, twice the filters. $F(x)$ is $28 \times 28 \times 128$, $x$ is $56 \times 56 \times 64$: cannot be added
- **projection shortcut**: shortcut through a 1 by 1 convolution, stride 2, 128 filters

$$
y = F(x) + W_s x
$$

- $W_s x$: that 1 by 1 convolution applied to $x$. $W_s$: its weights, at each kept pixel a matrix of $C_{out} \times C_{in}$, here $128 \times 64$, one row per filter
- size $\lfloor (56 - 1)/2 \rfloor + 1 = 28$. channels 128, one per filter
- parameters $(1 \cdot 1 \cdot 64 + 1) \cdot 128 = 8{,}320$. block's two 3 by 3 layers: $73{,}856 + 147{,}584 = 221{,}440$
- ResNet-50 and deeper: very first block needs one too, 64 channels in, 256 out. stride 1 there, size stays
- every other block: plain identity shortcut

## The bottleneck block. Figure `bottleneck`
- `bottleneck`: basic and bottleneck block on 256 channels, both with shortcuts, box widths in proportion to channels
- ResNet-50, 101, 152. **bottleneck block**, three convolutions: 1 by 1 cuts 256 to 64, 3 by 3 on 64, 1 by 1 back to 256 so the shortcut can add $x$. ReLU after the first two, last ReLU after the addition, batch normalization after each convolution
- 1 by 1: mixes channels at each pixel, keeps the map's size (link)
- costly 3 by 3 pays for 64 channels in and out, not 256

### Parameters and work, basic against bottleneck
- both $56 \times 56 \times 256$ in and out. basic: two 3 by 3, 256 filters. bottleneck: 1 by 1 to 64, 3 by 3 with 64, 1 by 1 to 256. one bias per filter
- question for the reader: how many times fewer parameters?
- rule $(k \cdot k \cdot C_{in} + 1) \cdot C_{out}$ (link). bottleneck layers counted in the post on 1 by 1 convolution (link): $16{,}448 + 36{,}928 + 16{,}640 = 70{,}016$

$$
\begin{aligned}
&\text{basic, each layer:} \\
&\quad (3 \cdot 3 \cdot 256 + 1) \cdot 256 = 590{,}080 \\
&\text{basic, both layers:} \\
&\quad 2 \times 590{,}080 = 1{,}180{,}160
\end{aligned}
$$

- $1{,}180{,}160 / 70{,}016 \approx 16.9$. about a seventeenth
- work in multiply-adds, one multiplication and the addition after it (link). per output position $k \cdot k \cdot C_{in} \cdot C_{out}$. $56 \times 56 = 3{,}136$ positions. biases left out
- one position:

$$
\begin{aligned}
\text{basic} &= 2 \times (9 \cdot 256 \cdot 256) \\
&= 1{,}179{,}648 \\
\text{bottleneck} &= 256 \cdot 64 + 9 \cdot 64 \cdot 64 \\
&\quad + 64 \cdot 256 \\
&= 16{,}384 + 36{,}864 + 16{,}384 \\
&= 69{,}632
\end{aligned}
$$

- all positions:

$$
\begin{aligned}
\text{basic} &= 3{,}136 \times 1{,}179{,}648 \\
&= 3{,}699{,}376{,}128 \\
\text{bottleneck} &= 3{,}136 \times 69{,}632 \\
&= 218{,}365{,}952
\end{aligned}
$$

- about 3.70 billion against 0.22 billion. 3,136 cancels: ratio $1{,}179{,}648 / 69{,}632 \approx 16.9$ again. more exactly 16.86 for parameters, 16.94 for work, biases make the difference
- easy to mix up: 8.4 times (8.5 without biases) is also quoted for this block. that compares it with one 3 by 3 layer of 256 channels, not two (link)

## The ResNet family
- same frame for all, input $224 \times 224 \times 3$:
  - first convolution, 64 filters of 7 by 7, stride 2: 112 by 112 (link stride)
  - 3 by 3 max pooling, stride 2, padding 1: 56 by 56
  - four stages of residual blocks. each stage after the first halves the size, doubles the channels, projection shortcut in its first block. so 56, 28, 14, 7
  - global average pooling, each map to its mean (link), one fully connected layer of 1,000 outputs
- differ only in block type and blocks per stage:

| Network | Blocks per stage | Layers with weights | Parameters |
| --- | --- | --- | --- |
| ResNet-18, basic | 2, 2, 2, 2 | $8 \cdot 2 + 2$ | 11.7 million |
| ResNet-34, basic | 3, 4, 6, 3 | $16 \cdot 2 + 2$ | 21.8 million |
| ResNet-50, bottleneck | 3, 4, 6, 3 | $16 \cdot 3 + 2$ | 25.6 million |
| ResNet-101, bottleneck | 3, 4, 23, 3 | $33 \cdot 3 + 2$ | 44.5 million |
| ResNet-152, bottleneck | 3, 8, 36, 3 | $50 \cdot 3 + 2$ | 60.2 million |

- name is the layer count: blocks times convolutions per block (2 basic, 3 bottleneck), plus 2: first convolution, last fully connected. projection shortcuts not counted
- ResNet-101: its 23 blocks are in the third stage, 14 by 14
- channels out of the stages: basic 64, 128, 256, 512. bottleneck 256, 512, 1,024, 2,048
- ResNet-50: three times VGG-16's depth, under a fifth of its parameters. one small fully connected layer, bottlenecks
- deeper: real ResNets leave out the convolutions' biases, since the shift in batch normalization does that job. table counts are for those

## Patterns good designs share
- each trades between how much the network can learn, computing and memory, how stably it trains

| Pattern | What it means |
| --- | --- |
| shrink the grid, add channels | halve height and width, double the channels at each stage, by pooling or strided convolution (link across channels) |
| repeat one block | VGG: 3 by 3 convolutions and a pooling. ResNet: a residual block |
| skip connections | add a block's input to its output |
| bottlenecks | 1 by 1 convolutions around the costly layer (link) |
| several scales at once | parallel 1 by 1, 3 by 3, 5 by 5 and pooling, joined: Inception (link) |

- repeating a block: like a library function, designed and tested once, called more often to scale. ResNet-50 to ResNet-101 to ResNet-152

### How deep
- rough guides, not laws. three things decide:
  - task: 5 to 10 layers enough for MNIST. ImageNet's 1,000 classes: 50 to 152
  - data, training from scratch: under about 10,000 images, shallow or pre-trained, a deep one tends to overfit. 10,000 to 100,000: 20 to 50 layers. over a million: 50 to 200
  - computing: phone, a few million parameters, MobileNet, EfficientNet-B0. server, ResNet-50, VGG-16. data centre, ResNet-152 and larger
- rule behind them: start shallow. add depth when it underfits (does badly even on training data) and there is enough data

| Network | Parameters | What it suits |
| --- | --- | --- |
| LeNet-5 | 60 thousand | digits, simple tasks |
| AlexNet | 60 million | ImageNet in 2012, now mostly history |
| VGG-16 | 138 million | features for other tasks |
| ResNet-50 | 25.6 million | general use |
| ResNet-152 | 60 million | highest accuracy of these on ImageNet |
| EfficientNet-B0 | 5.3 million | phones, small devices |

### Deeper or wider
- depth: number of layers. width: channels per layer (link fully connected version)

| | Deeper | Wider |
| --- | --- | --- |
| Features | more levels, each built on the one below | more features at the same level |
| Receptive field | grows with each layer whose kernel is larger than 1 by 1 | same |
| Parameters | in proportion to the layers added, same width | with the square, when channels in and out both grow: $k^2 C_{in} C_{out}$ |
| Training | harder, without skip connections | easier |
| Overfitting risk | lower, if regularized | higher |
| Speed | layers wait for each other | more work per layer, done in parallel |

- example deep: ResNet-50, blocks giving 256 to 2,048 channels. wide: Wide ResNet, for example 16 to 28 layers with 8 or 10 times the channels, for CIFAR photos. keeps the skip connections
- depth suits: large varied data, many levels of features, skip connections and computing available
- width suits: smaller, more uniform data, fast training and use, networks that must stay shallow. many filters learn different patterns side by side, a little like several models combined
- both matter, best balance depends on the task
- EfficientNet: scales depth, width and input resolution together, fixed ratios, each step about doubles the computation
- deeper: step $\phi$ multiplies them by $\alpha^\phi, \beta^\phi, \gamma^\phi$, with $\alpha \beta^2 \gamma^2 \approx 2$. squares: work grows with the square of width and of resolution. values used 1.2, 1.1, 1.15, product about 1.92

### A way to decide
1. start from a proven design, ResNet or EfficientNet, with trained weights where possible (link transfer learning)
2. estimate: data size limits depth. computing sets width against depth. input resolution sets how large a receptive field is needed (link)
3. change one thing at a time. underfitting: more depth or width. overfitting: first regularize, dropout or data augmentation, before a smaller network (link). too slow: less width, cheaper blocks

## Choosing a network for a task
- reader to try each case before the answers

| Case | Reasonable choice | Why |
| --- | --- | --- |
| hospital, 2,000 labelled chest X-rays | pre-trained ResNet or EfficientNet, fine-tuned, heavy data augmentation | fine detail needs a deep network. 2,000 images far too few to train one from scratch |
| phone app, classify in real time | light network, MobileNet or EfficientNet-B0, with 1 by 1 bottlenecks | little memory and computing on a phone |
| road segmentation in satellite images | dilated convolutions, or encoder-decoder with skip connections such as U-Net | every pixel needs a label: full resolution and wide context (link dilated) |
| training error rises as layers are added | residual connections and batch normalization | degradation |

## Symbols
- $x$: block's input. $y$: its output. $H(x)$, "H of x": mapping the block should compute. $F(x)$: residual, what its layers compute
- $W_s$, "W sub s": weights of the projection shortcut, $C_{out} \times C_{in}$
- $L$: loss. $\partial y / \partial x$, "partial y by partial x": slope of $y$ by $x$
- $a$, $b$: slopes of two blocks' layers. $n$: number of blocks
- $k$: kernel size. $C_{in}$, $C_{out}$: channels in, channels out (number of filters)

## To remember
- LeNet-5 (1998, 5 layers, 60 thousand), AlexNet (2012, 8, 60 million), VGG-16 (2014, 16, 138 million), GoogLeNet (2014, 22, 5 million), ResNet (2015, 50 to 152, 25.6 to 60 million): convolutions and pooling, then a classifier
- AlexNet: ReLU, dropout, data augmentation, GPUs. VGG: only 3 by 3 at stride 1, same padding, 2 by 2 pooling
- degradation: deeper plain network, higher training error. optimisation problem, not overfitting
- $y = F(x) + x$, layers learn $F(x) = H(x) - x$, doing nothing needs only $F = 0$
- slope $1 + \partial F / \partial x$: path back with factor 1. plain, 20 layers of 0.5: $9.5 \times 10^{-7}$
- shapes differ: projection shortcut, 1 by 1 convolution, stride 2 when the size halves
- bottleneck block on 256 channels: 70,016 parameters against 1,180,160 for a basic block, about 16.9 times fewer, same ratio for work
- ResNet's name: blocks times convolutions per block, plus 2

## Test yourself
1. residual block, $x = [2, 0, 1]$, $F(x) = [-1, 3, 0.5]$: $y$ with the final ReLU? and with $F(x) = 0$, why exactly $x$ here? -> sum $[1, 3, 1.5]$, ReLU leaves it. $F = 0$: $[2, 0, 1]$, no negative value, so $y = x$. would differ only if $x$ had a negative value
2. plain network, 30 layers, slope 0.6 each: share reaching layer 1? residual, 30 blocks, layers' slope 0.02 each: product? -> $0.6^{30} \approx 2.2 \times 10^{-7}$, about one in 4.5 million. $1.02^{30} \approx 1.81$
3. block on $14 \times 14 \times 512$: parameters of a basic block (two 3 by 3, 512 filters), of a bottleneck block (1 by 1 to 128, 3 by 3 with 128, 1 by 1 to 512), ratio? with biases ->

$$
\begin{aligned}
&\text{basic:} \\
&\quad 2 \times (9 \cdot 512 + 1) \cdot 512 = 4{,}719{,}616 \\
&\text{1 by 1 to 128:} \\
&\quad (512 + 1) \cdot 128 = 65{,}664 \\
&\text{3 by 3 with 128:} \\
&\quad (9 \cdot 128 + 1) \cdot 128 = 147{,}584 \\
&\text{1 by 1 to 512:} \\
&\quad (128 + 1) \cdot 512 = 66{,}048
\end{aligned}
$$

   bottleneck 279,296. ratio about 16.9, as on 256 channels: weights of both blocks grow with the square of the channels. 14 by 14 not in the count
4. pick a design, say why: (a) 300 photos of rare birds, 12 species. (b) doorbell camera chip, very little memory, must spot people. (c) every pixel of a CT scan, tumour or not. and (d) ResNet of bottleneck blocks, stages 2, 2, 2, 2: how many layers? -> (a) pre-trained network such as ResNet, fine-tuned, augmentation: far too few photos to train from scratch. (b) light network, MobileNet or EfficientNet-B0: memory and computing are the limit. (c) keeps resolution: U-Net, or dilated convolutions. (d) $8 \cdot 3 + 2 = 26$
5. what is wrong: "The 56-layer network has a higher training error than the 20-layer one because it overfits." -> overfitting: low training error, high error on new data. here training error itself higher: degradation, harder to optimise. fix: residual connections, not more regularization
6. draw from memory a residual block from $56 \times 56 \times 64$ to $28 \times 28 \times 128$. strides, shortcut, shape on each path before the addition -> main path: 3 by 3, 128 filters, stride 2, then 3 by 3, 128 filters, stride 1: $28 \times 28 \times 128$. shortcut: 1 by 1, 128 filters, stride 2: same shape. added, then ReLU
7. (link how a CNN is built) LeNet-5's first layer on a colour image $32 \times 32 \times 3$: output shape, parameters? -> still $28 \times 28 \times 6$, size depends on kernel, stride, padding. each filter $5 \times 5 \times 3$: $(75 + 1) \cdot 6 = 456$, against 156

## Figures, where they help
- `timeline`: opening of the six networks. `families`: before LeNet-5. `degrade`: start of the depth problem. `block`: start of the residual block. `paths`: just before $(1 + a)(1 + b)$. `project`: start of unequal shapes. `bottleneck`: start of the bottleneck block
