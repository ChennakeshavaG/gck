# Facts for "How a CNN is built: layers of features, pooling, and the fully connected end"

Fragments on purpose: facts only, no wording to reuse. All numbers recomputed by script.

## Description (front matter), what it must cover
- convolution finds small patterns, pooling shrinks the grid, the two repeat so later layers see larger parts of the image. what is left becomes one row for a fully connected network, which gives the class scores

## Links (full addresses, use each once or more)
Earlier posts:
- the two failures of a fully connected network on images, CNN first named, flattening an image, 3,072 and 150,528 input numbers: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/04-why-images-need-a-different-network/
- kernel, feature map, the 5 by 5 image with $[0, 1, -1]$, $n - k + 1$, local connectivity, parameter sharing, filters over channels, one map per filter; the post before: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/
- low, mid and high level features, hierarchical representation: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/
- picture of edges, parts and faces: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/01-what-deep-learning-is/
- max and average pooling, one worked example: /library/ai-ml-course/semester-1/deep-neural-networks/week-01/02-a-tour-of-the-networks-in-this-course/
- why linear layers in a row collapse into one: /library/ai-ml-course/semester-1/deep-neural-networks/week-02/04-xor-and-the-activation-function/
- sigmoid output for two classes: /library/ai-ml-course/semester-1/deep-neural-networks/week-04/03-the-sigmoid-and-logistic-regression/
- softmax, and its own "translation invariance": /library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/
- PCA: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/07-feature-engineering-binning-and-encoding/
Later posts:
- convolution, ReLU, pooling with numbers, one after the other: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/
- stride, padding, the full output-size formula: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/
- receptive field for any kernels, strides and pooling: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/
- parameters of every layer of a whole network: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/
- the error passing back through convolution and pooling: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/07-how-a-cnn-learns-its-kernels/
- LeNet-5 traced to the end, VGG: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/
- segmentation, a decoder that scales back up: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/

Two headings to use exactly as written, other pages link to them:
- Features built in layers
- Shapes through a small CNN

## What problem this solves
- fully connected network on images: far too many weights, and no notion of which pixels are neighbours (link)
- a kernel, a small grid of weights slid over the image, answers both. its grid of results = a feature map (link)
- one convolution finds one kind of small pattern per kernel. a whole object needs more: convolutions stacked, the grid shrunk between them, fully connected layers at the end for the decision

## What a CNN is
- **convolutional neural network (CNN)** (named before, link): a deep neural network for data laid out on a grid, such as an image, where the position of each value relative to its neighbours carries meaning
- early layers: simple patterns, edges and corners. later layers: these combined into whole objects, faces, cars
- loosely inspired by the visual cortex, the part of the brain that handles sight: cells near the start of the path respond to small edges, cells further on to larger shapes
- three properties that suit images:
  - **translation invariance**: an object recognised wherever it sits in the image. translation = the whole object moved along, not turned, not resized
  - **local patterns**: each value computed from a small patch, so a small detail such as an edge is found on its own
  - **hierarchical features**: simple features first, combined into more complex ones layer by layer (hierarchical representation, link)
- also efficient: in its convolution layers far fewer parameters than fully connected layers on the same image. convolutions at different positions can be computed in parallel

## Moving the object: equivariance and invariance. Figure `anywhere`
- kernel $[0, 1, -1]$ gives 10 where bright (10) meets dark (0), bright on the left (link)
- same three weights at every position, so it finds the edge wherever the edge is
- `anywhere`: two one-row images, same kernel
  - image A: 10, 10, 10, 0, 0. map 0, 10, 0. largest value 10
  - image B, edge one column further left: 10, 10, 0, 0, 0. map 10, 0, 0. largest value 10
- the 10 moves with the edge. the largest value does not change. two different properties:
  - **equivariance**: input moves, output moves the same way. the feature map
  - **invariance**: input moves, output stays the same. wanted of the final answer: a cat is "cat" wherever it sits. here: the largest value, 10 both times
- equivariance in symbols:

$$
f(\pi[I]) = \psi[f(I)]
$$

- $I$: the image. $\pi$: moves the image. $f$: the layer, image to feature map. $\psi$: the matching move of the map
- meaning: move the image then compute the map = compute the map then move it
- conditions: exact at stride 1 and away from the borders, the pattern stays inside the image. with a larger stride, exact only for moves by whole multiples of the stride
- invariance: $g(\pi[I]) = g(I)$. $g$: the whole network, image to class
- who gives what:
  - convolution alone: equivariance
  - pooling (below): takes small shifts out, same result when the object moves a pixel or so, if the largest values stay in their blocks
  - larger moves: the network learns them from training images with the object in many places
  - together: translation invariance, in practice approximate, not guaranteed for every shift
- softmax has a property of the same name (link): one number added to every logit, probabilities unchanged. a different idea. in a CNN the thing that moves is the object in the image
- three principles of a convolution layer, a summary:
  1. **local connectivity**, also **sparse interactions**: each output joined only to a small patch of the input (link convolution by hand)
  2. **parameter sharing**: same kernel at every position (same link)
  3. **equivariant representations**: input shifts, feature map shifts with it

## Features built in layers. Figure `stack`
- three levels (link depth): low level: edges. mid level: textures and patterns built from edges. high level: objects or large parts of them
- example, a network trained on photos of birds: early layers short edges, a later layer a beak in one place and a tail in another, the last layers join them into "bird". same idea for faces (link what deep learning is)
- first convolution: only low-level features, each value sees a few pixels. second convolution runs on the first one's map, combines several of its values, so depends on a larger part of the image
- worked example, two convolutions in a row on the 5 by 5 image of convolution by hand (every row 10, 10, 10, 0, 0). both at stride 1, no padding:
  - kernel 1, $[0, 1, -1]$, 1 by 3: map 1, 5 by 3, every row 0, 10, 0
  - kernel 2, 2 by 2, rows $1, 0$ and $0, 1$: fits in $5 - 2 + 1 = 4$ positions down, $3 - 2 + 1 = 2$ across. map 2 is 4 by 2
  - top left position reads the window of map 1 with rows $0, 10$ and $0, 10$:

$$
0 \times 1 + 10 \times 0 + 0 \times 0 + 10 \times 1 = 10
$$

  - every window holds one column of 10s and one of 0s, so every value of map 2 is 10
- no activation between the two here, to keep the arithmetic short. a real CNN has one (below). ReLU would change nothing here: no value is negative
- both kernels picked by hand to show the steps. in a trained network both are learned
- `stack`: image, map 1, map 2. highlighted value of map 2, its 2 by 2 window in map 1, the 2 by 4 patch of the image behind that window
- **receptive field** of a value: the patch of the original image it depends on
  - map 1: 1 by 3 pixels, one row, three columns
  - map 2: reads 2 rows and 2 columns of map 1. first of those columns covers image columns 1 to 3, second 2 to 4. so 2 rows by 4 columns
- grows with each convolution whose kernel is wider than 1. how later layers see larger parts, though no single kernel looks at the whole image
- question worth asking: so instead of the whole image at once, the network breaks the job into small pieces? yes. each value of the first layer handles a small patch, each later layer joins results of the layer before into answers about larger regions
- real CNN: first layer gives many maps, one per filter. a filter of the second layer spans all of them (link convolution by hand). so it can combine different features: a filter reading a map of vertical edges and a map of horizontal edges can respond where the two meet, a corner

## Filter sizes and receptive fields. Figure `field`
- question worth asking: must every convolution use the same filter size? no. each layer's size is a choice of the designer
- small filters, 3 by 3 or 5 by 5, suit early layers: edges, corners, short lines are small and must be located precisely
- deeper layers need larger receptive fields, whole parts of objects. they get them by stacking, even when every filter is small
- `field`: one dimension, kernels 3 wide, stride 1. highlighted value of layer 3 reads 3 values of layer 2, which read 5 of layer 1, which read 7 inputs
- filters all $k$ wide, stride 1, no pooling between. a value of layer $L$ depends on this many inputs in each direction:

$$
1 + L\,(k - 1)
$$

- why: one input to start with, each layer adds $k - 1$
- 3 by 3 filters: 3 by 3 after one layer, 5 by 5 after two, 7 by 7 after three
- two 3 by 3 layers see the same 5 by 5 patch as one 5 by 5 layer. weights for each pair of input and output channel, same number of channels throughout, biases left out: $2 \times 9 = 18$ against 25. plus an activation between them, which the single layer lacks
- for these reasons many modern networks use mostly 3 by 3 filters. VGG uses them throughout (link)
- different kernels and strides: link receptive field
- pooling between convolutions: 2 by 2 at stride 2 halves the grid, so one step of a later filter covers twice as much of the image. receptive field grows faster (same link)
- rough guide, a network with five or more convolution layers, tendencies and not fixed borders:

| Layers | Receptive field | What they find |
| --- | --- | --- |
| early (1 to 2) | small | edges, corners, lines, colours |
| middle (3 to 4) | larger | shapes, textures, patterns |
| deep (5 and on) | a large region of the image | object parts: wheels, faces, eyes, ears |
| fully connected | the whole image | the decision: feature vector in, class scores out |

- small details need small receptive fields: an eyebrow, a nostril, the pupil of an eye in a face. the red patch on a cat's nose. a small filter is enough, and costs fewer weights. a whole cat: larger regions
- same filter size throughout: common, does not by itself make a network overfit

## Pooling. Figure `pool`
- **pooling**: each small block of a feature map replaced by one number. **max pooling**: the largest. **average pooling**: the mean. one example worked before (link tour)
- usual block 2 by 2, stride 2, so blocks do not overlap. for even sides: height and width halved, a quarter of the numbers kept
- so the next convolution has about a quarter as many positions to compute: less work in every later layer
- worked example, `pool`. map A and map B. B = A moved one column right, zeros entering on the left, last column gone
  - map A, rows: 9 1 0 2 / 2 0 7 1 / 0 1 3 0 / 6 2 8 1
  - map B, rows: 0 9 1 0 / 0 2 0 7 / 0 0 1 3 / 0 6 2 8

| Block | A holds | A max | A mean | B holds | B max | B mean |
| --- | --- | --- | --- | --- | --- | --- |
| top left | 9, 1, 2, 0 | 9 | 3 | 0, 9, 0, 2 | 9 | 2.75 |
| top right | 0, 2, 7, 1 | 7 | 2.5 | 1, 0, 0, 7 | 7 | 2 |
| bottom left | 0, 1, 6, 2 | 6 | 2.25 | 0, 0, 0, 6 | 6 | 1.5 |
| bottom right | 3, 0, 8, 1 | 8 | 3 | 1, 3, 2, 8 | 8 | 3.5 |

  (wide for a phone: split into two small tables or say it in prose)
  - max pooling: 9, 7, 6, 8 for both, because every largest value stayed inside its block. average pooling changed
- the tolerance is small: a largest value carried across a block's edge changes the result. one layer tolerates a shift of a pixel or so, and not every such shift. a stack tolerates more
- pooling after convolution and ReLU, with numbers: link step by step. the error passing back through it: link how a CNN learns
- pooling has no weights, so it learns nothing: a maximum or a mean by a fixed rule, training cannot change it. question worth asking: how does pooling differ from convolution? this is the main difference

| | Convolution | Pooling |
| --- | --- | --- |
| Computes | weighted sum of each patch | largest value or mean of each block |
| Weights | learned | none |
| Channels | one output map per filter | same number as its input |
| Size | $n - k + 1$ per side, stride 1, no padding | half each side, 2 by 2 at stride 2 |
| Job | find a pattern | shrink the map. max pooling keeps the strongest signals |

- three properties of images the parts rely on:

| Property of images | Part that uses it |
| --- | --- |
| some patterns are much smaller than the whole image | small kernels |
| the same pattern appears in different places | one kernel used at every position |
| subsampling the pixels does not change the object | pooling |

- **subsampling**: keeping fewer pixels, such as every second one in each direction. a photo of a bird at half its width and height is still a bird. so a CNN can shrink its maps and keep what it needs, within limits: shrink too far and the object is gone
- **scale invariance**: name for this third property, same object at a smaller scale. a property of the images. it does not mean a CNN recognises an object at every size by itself
- first two properties: spatial relation, across the image. temporal relation, across time: sequences such as sound or text

## The whole pipeline. Figures `pipeline`, `flatten`
- input, then [convolution, activation, pooling] $\times N$, then flatten, then fully connected layers, then output
- `pipeline`: these stages top to bottom, the repeated block in a dashed box marked repeat N times. beside the last three: the row feeding a small fully connected network. H x W x C = height, width, channels
- activation, usually ReLU, after each convolution. why: a convolution is a weighted sum (plus a bias). two in a row with nothing nonlinear between = one weighted sum, the stack collapses into one linear step (same collapse as fully connected layers, link XOR)
- deeper: max pooling is itself not linear, average pooling is
- $N$ is a design choice, made per problem:
  - each round shrinks the grid, usually loses some information. true of reducing dimensions in general: PCA (link) keeps fewer numbers and loses some detail
  - too few rounds: large grid left, large fully connected end
  - too many: so much lost that the object cannot be recognised
  - simple image: fewer rounds needed, more only throw information away
- **flatten**: last stack of maps unrolled into one row, a vector, as with an image before (link images). the row = input features of the fully connected layers
- `flatten`: two maps of 2 by 2, one row of 8. map 1 rows 0.5 0.75 / 0.1 0.9. map 2 rows 0.2 0 / 0.6 0.3. row: 0.5, 0.75, 0.1, 0.9, 0.2, 0, 0.6, 0.3
- order: for example channel by channel, row by row inside each. any fixed order works, but the same for every image: each weight of the next layer belongs to one position of the row
- from there: the fully connected network of earlier weeks. hidden layers, as many as the designer chooses, then output. job: the decision, feature vector in, class scores out
- output: several classes, one label each: softmax, one probability per class (link). two classes: a single sigmoid (link)
- first fully connected layer: (length of the row) × (its neurons) weights. small final grid = small end of the network. one reason for all the shrinking
- easy to get wrong: a network that classifies images does not scale its result back up to the image's size. output = one score per class, a short list
- some networks do output a whole image: segmentation networks, every pixel labelled with what it shows. most add a second half, a **decoder**, which scales the small grid back up to the input's size (link transfer learning)

## Shapes through a small CNN. Figure `shapes`, demo `calculator`
- `shapes`: maps drawn to scale, each stage with its shape. figure labels: input, conv 1, pool, conv 2, pool 2, fc, output
- all convolutions 5 by 5, stride 1, no padding. all pooling 2 by 2 max, stride 2. size rule $n - k + 1$ (link convolution by hand)

| Stage | Side | Shape |
| --- | --- | --- |
| input, colour image | | $32 \times 32 \times 3$ |
| conv 1, 6 filters | $32 - 5 + 1 = 28$ | $28 \times 28 \times 6$ |
| pool 1 | $28/2 = 14$ | $14 \times 14 \times 6$ |
| conv 2, 16 filters | $14 - 5 + 1 = 10$ | $10 \times 10 \times 16$ |
| pool 2 | $10/2 = 5$ | $5 \times 5 \times 16$ |
| flatten | | $5 \times 5 \times 16 = 400$ |
| fully connected | | 120 |
| output | | 10 scores, one per class |

- six maps because six filters. each filter spans the three channels: $5 \times 5 \times 3 = 75$ weights and a bias. conv 1:

$$
(5 \times 5 \times 3 + 1) \times 6 = 76 \times 6 = 456
$$

- against one fully connected layer of 1,000 neurons on the same image: $32 \times 32 \times 3 = 3{,}072$ inputs, $3{,}072 \times 1{,}000$ weights and 1,000 biases, 3,073,000 parameters
- general: conv layer with bias, (filter height × filter width × input channels + 1) × number of filters. image size not in it
- pooling: no parameters
- first fully connected layer: $400 \times 120 + 120 = 48{,}120$, most of this network's 52,202. every layer counted: link counting parameters
- a network of LeNet's shape, not LeNet-5 itself: LeNet-5 reads 32 by 32 grayscale images and has a second fully connected layer, of 84, before the 10 outputs. traced to the end: link famous CNNs

### Live demo `calculator`
- shows: the same network, starting from the settings above. boxes to tap: input side (28, 32, 64, 224) and channels (1, 3), each conv's filter size, number of filters, stride (1, 2), each pooling on or off. each stage shows its shape and its parameters (weights and biases together). bottom: length of the flattened row, parameters of conv 1 and 2 together. "start again" resets. no padding anywhere
- to try, BEFORE the demo, prediction first:
  - conv 1 at stride 2: what changes? then tap its stride box
  - then "start again", input 224 by 224: which numbers change, which stay?
- what to see, AFTER the demo:
  - stride 2: conv 1 gives $\lfloor 27/2 \rfloor + 1 = 14$, so $14 \times 14 \times 6$. pool 7. conv 2 gives 3. pool 2 rounds 1.5 down to 1. flattened row 16 numbers, down from 400. parameters of both convs the same, 456 and 2,416
  - 224 by 224: sides 220, 110, 106, 53. flattened row $53 \times 53 \times 16 = 44{,}944$. conv parameters unchanged, 2,872 together
- stride in full: link stride and padding. whole networks counted: link counting parameters

## Symbols
Two columns: symbol, then how to say it and what it means.
| symbol | how to say it, and what it means |
| --- | --- |
| $I$ | "I": the image |
| $\pi$ | "pi": here a move of the image, not the number 3.14 |
| $\psi$ | "psi": the matching move of the feature map |
| $f$ | "f": the layer that turns an image into a feature map |
| $g$ | "g": the whole network, image to class |
| $n$ | "n": size of the input in pixels along one direction |
| $k$ | "k": size of the kernel along the same direction |
| $L$ | "L": number of convolution layers stacked so far |
| $N$ | "N": how many times the block convolution, activation, pooling is repeated |

## To remember
- CNN: deep network for grid-like data. early layers edges and corners, later layers parts and objects
- one kernel at every position finds a pattern wherever it is: the feature map is equivariant, moves with the input. pooling absorbs small shifts, training on objects in many places handles larger ones. the answer is then (nearly) invariant
- three principles: local connectivity (sparse interactions), parameter sharing, equivariant representations
- receptive field: patch of the image a value depends on. $1 + L(k - 1)$ for filters $k$ wide at stride 1 with no pooling. grows even when every filter is small
- pooling: largest (max) or mean (average) of each block. 2 by 2 at stride 2 halves each side. no weights. relies on scale invariance, a subsampled object is still the same object
- pipeline: input, [convolution, activation, pooling] $\times N$, flatten, fully connected, softmax or sigmoid. a classifier gives class scores, does not scale back up
- conv layer: (height × width × input channels, plus 1) × filters, whatever the image size

## Test yourself
1. 64 by 64 grayscale image, eight 3 by 3 filters at stride 1, no padding, then 2 by 2 max pooling at stride 2. shape after each, parameters of the convolution, length of the flattened row? -> $64 - 3 + 1 = 62$, $62 \times 62 \times 8$. pooled $31 \times 31 \times 8$. $(3 \times 3 \times 1 + 1) \times 8 = 80$ parameters. row $31 \times 31 \times 8 = 7{,}688$
2. max pool and average pool in 2 by 2 blocks, stride 2. rows 4 0 1 5 / 0 2 3 0 / 7 1 0 0 / 2 2 6 1 -> blocks: 4, 0, 0, 2. 1, 5, 3, 0. 7, 1, 2, 2. 0, 0, 6, 1. max rows 4 5 / 7 6. average rows 1.5 2.25 / 3 1.75
3. three layers of 5 by 5 filters, stride 1, no pooling. receptive field of a value of the third? how many 3 by 3 layers give the same? -> $1 + 3 \times (5 - 1) = 13$, 13 by 13. each 3 by 3 adds 2: six layers, $1 + 6 \times 2 = 13$
4. true of convolution, pooling or both: (a) weights that training changes. (b) can make the grid smaller. (c) can change the number of channels. (d) can give the same output when the input moves by one pixel -> (a) convolution only. (b) both: convolution to $n - k + 1$ without padding, pooling to half for 2 by 2 at stride 2. (c) convolution only, one map per filter. pooling keeps the number. (d) max pooling, when each largest value stays inside its block and nothing larger comes in. a convolution's map moves with the input
5. what is wrong: "A CNN shrinks the image to save weights, then scales it back up to the input's size before it gives the class." -> a classifier never scales back up. its fully connected end turns the flattened row into one score per class. only networks whose output is itself an image, such as segmentation, scale back up, usually with a separate decoder half
6. translation invariance of softmax (link) and of a CNN: one sentence each -> softmax: same number added to every logit, probabilities unchanged. CNN: object recognised wherever it sits in the image
7. draw the pipeline from memory with $N = 2$. mark the stages with weights, and where the grid becomes one row -> input, convolution, ReLU, pooling, convolution, ReLU, pooling, flatten, fully connected layers, output. weights: the convolutions and the fully connected layers, the output layer included. none: ReLU, pooling, flatten. one row at flatten
8. a cat in a photo moves 3 pixels to the left. feature maps of the first convolution (stride 1)? the class? name each property -> maps move 3 pixels to the left too: equivariant. class should stay "cat": invariant

## Figures and demo, where they help
- `anywhere`: with the two kinds of property. `stack`: with the two convolutions. `field`: with the closed form. `pool`: with maps A and B. `pipeline`: at the start of the whole pipeline. `flatten`: with flattening. `shapes`: at the start of the shapes. demo `calculator`: last in the shapes
