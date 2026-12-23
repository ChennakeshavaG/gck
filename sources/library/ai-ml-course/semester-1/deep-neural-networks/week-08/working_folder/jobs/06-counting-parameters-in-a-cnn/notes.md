# Facts for "Counting the parameters of a CNN, layer by layer"

Fragments on purpose: facts only, no wording to reuse. Numbers exact unless marked "about".

## Description (front matter), what it must cover
- one counting rule per kind of layer: convolution, fully connected, and the layers that learn nothing. whole networks counted by adding. why most weights sit in the fully connected end, and what changes the count

## Links (full addresses, use each once or more)
- parameter, a number learned in training: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/
- hyperparameter: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/
- overfitting: /library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/
- parameters of fully connected layers, 235,146 for the digit network: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/
- dropout as regularization: /library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/
- parameter sharing, 1,792 for 64 filters of 3 by 3 on a colour image: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/
- flattening, calculator for shapes and convolution counts: /library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/
- softmax, its slope: /library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/
- ReLU and pooling by hand: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/
- one slice per input channel, one bias per filter: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/
- output-size formula, activations, reading sizes from code, global average pooling, a convolution in place of flatten: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/
- how the parameters are learned: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/07-how-a-cnn-learns-its-kernels/
- 1 by 1 convolution, Network in Network, joining maps side by side, global average pooling: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/
- VGG-16: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/
- replacing the last layer of a trained network: /library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/

## How to lay it out
- main path short: the rules, the FC layer by hand, ten filters, convolution against FC, small CNN, flattening, weights and biases apart, where the parameters live, extra input channel, a block of convolutions
- everything marked "deeper" below, and any side result that is not needed for the next step, goes in a closed aside, typed exactly like this (blank lines inside, never a figure or a `$$` formula next to the tags without a blank line):

<details class="answers">
<summary>Deeper: a short name of what is inside</summary>

text, tables and formulas as usual

</details>

- no figure inside such an aside. at most six of them

## What this post does
- **parameter**: a number the network learns in training, a weight or a bias (link)
- why count: size of the network, memory its weights take, how much data it needs to avoid overfitting
- known already: fully connected layer, inputs times neurons weights plus one bias per neuron (link). 64 filters of 3 by 3 on a colour image: 1,792 (link)
- a CNN mixes kinds of layer. one rule per kind. whole network: rule on each layer in turn, then add

## What each kind of layer learns. Figure `rules`
- `rules`: stages of a CNN top to bottom with what each learns. only convolution and fully connected (highlighted) have parameters
- convolution: input with $C_{in}$ channels, each filter one $k \times k$ slice per channel, one bias for the whole filter (link across channels). $C_{out}$ filters, one per output channel:

$$
\text{conv} = (k \times k \times C_{in} + 1) \times C_{out}
$$

- $k$: kernel size, filter is $k$ by $k$. $C_{in}$: channels of this layer's own input. $1$: the filter's bias. $C_{out}$: number of filters
- the same split in two, when weights and biases are asked separately: weights $k \times k \times C_{in} \times C_{out}$, biases $C_{out}$
- layer built without biases: drop the $+ 1$. in code `use_bias=False` (Keras), `bias=False` (PyTorch). default: with biases
- not in the formula: height and width of the input, stride, padding. same count for a 32 by 32 image and a 1,024 by 1,024 one (parameter sharing, link)
- weights grow with the square of $k$, and in proportion to $C_{in}$ and to $C_{out}$. so convolution layers deep in a CNN, where both channel counts are large, usually cost the most among the convolutions
- this $+ 1$ is the bias. the $+ 1$ in $\lfloor (n + 2p - k)/s \rfloor + 1$ is the kernel's first position (link output size). unrelated
- pooling, flatten, ReLU, softmax, dropout: fixed rules, no weights, no biases, 0 parameters
  - pool size and stride: hyperparameters, chosen before training (link), not learned
  - 2 by 2 max pool, stride 2, on $56 \times 56 \times 128$: gives $28 \times 28 \times 128$, 0 parameters. 2 by 2 average pool: also 0
  - flatten: lays values in one row. ReLU: $\max(0, z)$ for each value. softmax: scores to probabilities by a fixed formula
  - dropout: switches off random nodes during training (link). adds nothing to learn
- fully connected, FC for short: every input joined to every output by its own weight. in a CNN the first one reads the flattened row, later ones lead to the class scores
- "fully connected" asked about by many readers: what is FC? answer as above
- count, same as week 6 (link):

$$
\text{FC} = n_{in} \times n_{out} + n_{out} = n_{out}\,(n_{in} + 1)
$$

- $n_{in}$: number of inputs. $n_{out}$: number of outputs. weights $n_{in} \times n_{out}$, biases $n_{out}$
- matrix form: $\mathbf{y} = f(\mathbf{W}\mathbf{x} + \mathbf{b})$. one row of weight matrix $\mathbf{W}$ and one entry of bias vector $\mathbf{b}$ per output. $f$: activation

## A fully connected layer by hand. Figure `fc`
- `fc`: 3 inputs, 2 outputs. 6 lines, a weight on each. one bias on each output
- $\mathbf{x} = (2, -1, 3)$. rows of $\mathbf{W}$: $(0.5, -0.2, 0.1)$ and $(-0.3, 0.4, 0.2)$. $\mathbf{b} = (0.1, -0.2)$

$$
\begin{aligned}
z_1 &= 0.5(2) + (-0.2)(-1) + 0.1(3) + 0.1 \\
&= 1.0 + 0.2 + 0.3 + 0.1 = 1.6 \\
z_2 &= (-0.3)(2) + 0.4(-1) + 0.2(3) - 0.2 \\
&= -0.6 - 0.4 + 0.6 - 0.2 = -0.6
\end{aligned}
$$

- ReLU keeps 1.6, turns $-0.6$ into 0: $\mathbf{y} = (1.6, 0)$
- $3 \times 2 = 6$ weights, 2 biases, 8 parameters. biases sit on the outputs, one per output neuron, however many inputs
- parameter is not the same as a value the layer computes. parameters: fixed once training ends, shared by every image. activations (link): computed again for each image

## Ten 3 by 3 filters on a 64 by 64 colour image. Figure `layer`
- given: input $64 \times 64 \times 3$, 10 filters of 3 by 3, no padding, stride 1. question for the reader, before `layer`: output shape and parameter count?
- `layer`: input, one filter 3 deep (drawn enlarged), ten filters, output of ten maps
- output: $64 - 3 + 1 = 62$, 10 maps: $62 \times 62 \times 10$, 38,440 values per image
- parameters:

$$
(3 \times 3 \times 3 + 1) \times 10 = 28 \times 10 = 280
$$

- so 280 parameters, 38,440 activations
- wrong answers, each drops one term: no bias, $27 \times 10 = 270$. forgot the 3 channels, $(9 + 1) \times 10 = 100$ (90 without the bias). output $62 \times 62 \times 3$: depth is the number of filters, not the input's channels

## A convolution against a fully connected layer. Figure `ratio`
- same input $28 \times 28 \times 64$. convolution: 128 filters of 5 by 5, with biases. fully connected: 128 outputs. ratio?
- convolution: per filter $5 \times 5 \times 64 = 1{,}600$ weights $+ 1 = 1{,}601$. $1{,}601 \times 128 = 204{,}928$
- fully connected: flatten $28 \times 28 \times 64 = 50{,}176$

$$
\begin{aligned}
50{,}176 \times 128 + 128 &= 6{,}422{,}528 + 128 \\
&= 6{,}422{,}656
\end{aligned}
$$

- `ratio`: both on one linear scale, convolution a sliver
- $6{,}422{,}656 / 204{,}928 \approx 31.3$. convolution about 31 times fewer
- reason: each output of the FC layer has a weight for every one of the 50,176 values, so $28 \times 28$ is in its count. each filter reads a 5 by 5 patch and is reused at every position, so $28 \times 28$ is not
- input $56 \times 56 \times 64$: FC 25,690,240, about four times (weights four times, the 128 biases stay). convolution still 204,928

## Every layer of a small CNN. Figure `ledger`
- 32 by 32 colour images, 10 classes. Keras code (link reading sizes from code: Keras leaves out the input channels, stride 1, padding 0, pooling stride = window):

```python
Input((32, 32, 3)),
Conv2D(16, (5, 5), activation="relu"),
MaxPooling2D((2, 2)),
Conv2D(32, (3, 3), padding="same",
       activation="relu"),
MaxPooling2D((2, 2)),
Flatten(),
Dense(10, activation="softmax"),
```

- `Dense`: Keras name for a fully connected layer. PyTorch: `Linear`
- question for the reader, before the table: which layer holds the most parameters?

| Layer | Output shape | Parameters |
| --- | --- | --- |
| input | $32 \times 32 \times 3$ | none |
| conv 5 by 5, 16 filters | $28 \times 28 \times 16$ | $(5 \times 5 \times 3 + 1) \times 16 = 1{,}216$ |
| max pool | $14 \times 14 \times 16$ | 0 |
| conv 3 by 3, 32 filters, padding 1 | $14 \times 14 \times 32$ | $(3 \times 3 \times 16 + 1) \times 32 = 4{,}640$ |
| max pool | $7 \times 7 \times 32$ | 0 |
| flatten | 1,568 | 0 |
| fully connected | 10 | $1{,}568 \times 10 + 10 = 15{,}690$ |
| total | | 21,546 |

- sides: $32 - 5 + 1 = 28$. padding 1 is same padding for 3 by 3: $14 + 2 - 3 + 1 = 14$
- second convolution reads the 16 maps before it: $C_{in} = 16$, not 3. $3 \times 3 \times 16 = 144$ weights $+ 1 = 145$, times 32
- commonest slip: taking $C_{in}$ from the image and not from the layer just before
- `ledger`: one bar per layer, one scale
- FC layer: $15{,}690 / 21{,}546 \approx 72.8$ percent, one layer. two convolutions, which find the local patterns: the other 27 percent
- the counts in this table come from the formula, not from running the code: say so on the page in one sentence
- check in Keras: `model.summary()` prints the output shape and parameter count of every layer, and the total
- calculator to check shapes and convolution counts of other settings: link how a CNN is built

## Flattening 3 by 3 by 7 into 10 outputs. Figure `flat`
- easy place to slip: last pooling to first FC layer
- 7 maps of 3 by 3, 10 classes
- `flat`: 63 values drawn as 7 cells, each joined to all 10 outputs. weights on the lines, biases on the outputs
- flatten: $3 \times 3 \times 7 = 63$. weights $63 \times 10 = 630$. biases 10:

$$
63 \times 10 + 10 = 640
$$

- $63 \times 10 + 63 = 693$: wrong, a bias per input. a bias is added to a neuron's own weighted sum, so one per output neuron

## Weights and biases in separate columns
- new section: a full table, sizes, weights and biases apart, from a short notation
- notation often used: CONV-k-N, N filters of k by k, stride 1, padding 0. POOL-k, k by k pooling, stride k. FC-N, fully connected, N neurons
- network, input $96 \times 96 \times 3$: CONV-7-16, POOL-2, CONV-4-32, POOL-2, CONV-6-48, POOL-2, FC-50, FC-4
- question for the reader: fill the table before reading it
- method: shape first, down the whole column. then weights from each layer's own input channels (or input length). then biases, one per filter or neuron

| Layer | Output | Weights | Biases |
| --- | --- | --- | --- |
| INPUT | $96 \times 96 \times 3$ | 0 | 0 |
| CONV-7-16 | $90 \times 90 \times 16$ | 2,352 | 16 |
| POOL-2 | $45 \times 45 \times 16$ | 0 | 0 |
| CONV-4-32 | $42 \times 42 \times 32$ | 8,192 | 32 |
| POOL-2 | $21 \times 21 \times 32$ | 0 | 0 |
| CONV-6-48 | $16 \times 16 \times 48$ | 55,296 | 48 |
| POOL-2 | $8 \times 8 \times 48$ | 0 | 0 |
| FC-50 | 50 | 153,600 | 50 |
| FC-4 | 4 | 200 | 4 |
| total | | 219,640 | 150 |

- sizes: $96 - 7 + 1 = 90$, half 45. $45 - 4 + 1 = 42$, half 21. $21 - 6 + 1 = 16$, half 8
- weights:
  - CONV-7-16: $7 \times 7 \times 3 \times 16 = 2{,}352$
  - CONV-4-32: $4 \times 4 \times 16 \times 32 = 8{,}192$
  - CONV-6-48: $6 \times 6 \times 32 \times 48 = 55{,}296$
  - FC-50: flattened $8 \times 8 \times 48 = 3{,}072$, $3{,}072 \times 50 = 153{,}600$
  - FC-4: $50 \times 4 = 200$. reads the 50 outputs of the layer before
- all parameters: $219{,}640 + 150 = 219{,}790$. without biases: 219,640
- biases almost nothing beside the weights, but part of the count unless the layers are built without them

## The same count from PyTorch code (deeper aside)
- counts worked from the formula, not from running the code
- short section. network of the post on output sizes (link), input one channel, 96 high, 128 wide, flattened length worked there, 1,120:

```python
nn.Conv2d(1, 8, 5, padding=2),
nn.Conv2d(8, 16, 4),
nn.Conv2d(16, 32, 2, stride=2),
nn.Linear(1120, 6),
```

- only the layers that learn, ReLU, pooling and flatten left out
- PyTorch writes $C_{in}$, $C_{out}$, $k$ in the brackets in that order, so the count can be read off without any shape. `Linear`: $n_{in}$, $n_{out}$

| Layer | Weights | Biases | Total |
| --- | --- | --- | --- |
| conv 1 | $5 \times 5 \times 1 \times 8 = 200$ | 8 | 208 |
| conv 2 | $4 \times 4 \times 8 \times 16 = 2{,}048$ | 16 | 2,064 |
| conv 3 | $2 \times 2 \times 16 \times 32 = 2{,}048$ | 32 | 2,080 |
| linear | $1{,}120 \times 6 = 6{,}720$ | 6 | 6,726 |
| total | 11,016 | 62 | 11,078 |

- padding 2 and stride 2 play no part. they decide only the shapes, and through them the 1,120

## A deeper CNN, and where the parameters live. Figure `share`
- four layers with parameters. each convolution padding 1, keeps the side. 2 by 2 pooling, stride 2, after each convolution halves it (0 parameters):
  1. conv, 32 filters of 3 by 3, on $32 \times 32 \times 3$
  2. conv, 64 filters of 3 by 3, on $16 \times 16 \times 32$
  3. FC, 128 outputs, on flattened $8 \times 8 \times 64$
  4. FC, 10 outputs, on 128
- shapes up to $8 \times 8 \times 64$ worked in the post on output sizes (link)

| Layer | Working | Parameters |
| --- | --- | --- |
| conv 1 | $(3 \times 3 \times 3 + 1) \times 32 = 28 \times 32$ | 896 |
| conv 2 | $(3 \times 3 \times 32 + 1) \times 64 = 289 \times 64$ | 18,496 |
| FC 1 | $4{,}096 \times 128 + 128$ | 524,416 |
| FC 2 | $128 \times 10 + 10$ | 1,290 |
| total | | 545,098 |

- FC 1 reads $8 \times 8 \times 64 = 4{,}096$. alone $524{,}416 / 545{,}098 \approx 96.2$ percent. two convolutions together under 4 percent
- VGG-16 (link): 2014, 13 convolution layers of 3 by 3, three FC layers. convolutions end with $7 \times 7 \times 512$
- its largest convolution layer, 512 in and 512 out, against its first FC layer, 4,096 outputs on $7 \times 7 \times 512 = 25{,}088$:

$$
\begin{aligned}
&\text{conv, } 512 \text{ to } 512: \\
&\quad (3 \times 3 \times 512 + 1) \times 512 = 2{,}359{,}808 \\
&\text{FC 1:} \\
&\quad 25{,}088 \times 4{,}096 + 4{,}096 = 102{,}764{,}544
\end{aligned}
$$

- one FC layer about 43.5 times the largest convolution layer
- all layers added the same way (filters 64, 64, 128, 128, 256, 256, 256, 512, 512, 512, 512, 512, 512, on a colour image, then FC 4,096, 4,096, 1,000): convolutions 14,714,688, FC 123,642,856, total 138,357,544, the known 138 million
- FC 1 alone: $102{,}764{,}544 / 138{,}357{,}544$, about 74 percent. all three FC layers: about 89 percent
- `share`: three networks, one bar each, split into convolutions and FC. FC part 73, 96, 89 percent (89 is all three FC layers of VGG-16)
- so: in a CNN that flattens its maps into fully connected layers, most weights usually sit in that end, mostly in its first layer
- costs of that layer:
  - overfits most easily (link)
  - weights take most of the memory
  - size depends on the flattened length, so the network accepts only the image size it was built for
  - layout lost: after flattening the layer no longer knows which value sat next to which
- convolutions: counts do not depend on the image size
- all these parameters, kernel weights included, learned by backpropagation and gradient descent (link how a CNN learns)

## One more input channel
- new section. a camera adds an infrared channel to red, green, blue: input depth 3 becomes 4. what changes?
- network, images $160 \times 160$, 8 classes. each convolution keeps the side, each followed by 2 by 2 pooling, stride 2:

| Layer | Reads | Parameters |
| --- | --- | --- |
| conv 1, 24 filters of 7 by 7, padding 3 | $160 \times 160 \times 3$ | 3,552 |
| conv 2, 48 filters of 3 by 3, padding 1 | $80 \times 80 \times 24$ | 10,416 |
| conv 3, 96 filters of 3 by 3, padding 1 | $40 \times 40 \times 48$ | 41,568 |
| FC 1, 200 outputs | $20 \times 20 \times 96 = 38{,}400$ | 7,680,200 |
| FC 2, 8 outputs | 200 | 1,608 |
| total | | 7,737,344 |

- conv 1 with 3 channels: $(7 \times 7 \times 3 + 1) \times 24 = 148 \times 24 = 3{,}552$
- with 4: $(7 \times 7 \times 4 + 1) \times 24 = 197 \times 24 = 4{,}728$
- increase $4{,}728 - 3{,}552 = 1{,}176$: one new 7 by 7 slice for each of the 24 filters, $7 \times 7 \times 24$
- in percent: $1{,}176 / 3{,}552 \approx 33.1$. not exactly a third, because the 24 biases do not grow
- conv 2 onwards: no change. conv 1 still gives 24 maps of the same size, its output depth is its number of filters. so conv 2 reads the same input, and every later layer too, FC 1 included
- compare the three changes to an input:

| Change | First convolution | Later convolutions | First FC layer after flatten |
| --- | --- | --- | --- |
| one more channel | more weights | same | same |
| larger image | same | same | more weights |
| more filters in conv 1 | more weights and biases | only conv 2 changes, deeper filters | same |

- table's last row: with at least one more convolution after conv 2, as here
- a stride in place of a pooling, same output sizes: same counts

## Making the fully connected end smaller (short on the main path, ways 2 and 3 with their workings in a deeper aside)
- new section, same network with 3 channels. FC 1 is $7{,}680{,}200 / 7{,}737{,}344 \approx 99.3$ percent. aim: fit a small device, such as a camera in a forest
- fully connected end now: $7{,}680{,}200 + 1{,}608 = 7{,}681{,}808$
- three ways. FC 1 keeps 200 outputs, FC 2 stays 1,608:
  1. **global average pooling** (link): each of the 96 maps to its mean, $20 \times 20 \times 96$ to 96 numbers, 0 parameters. FC 1 $96 \times 200 + 200 = 19{,}400$. end: $19{,}400 + 1{,}608 = 21{,}008$, about 366 times fewer
  2. one more convolution, 96 filters of 3 by 3, stride 2, padding 1: $\lfloor 19/2 \rfloor + 1 = 10$, output $10 \times 10 \times 96 = 9{,}600$. it costs $(3 \times 3 \times 96 + 1) \times 96 = 83{,}040$. FC 1 $9{,}600 \times 200 + 200 = 1{,}920{,}200$. end with the new layer: 2,004,848
  3. 1 by 1 convolution (kernel one pixel wide, $k = 1$; link), 24 filters: $(1 \times 1 \times 96 + 1) \times 24 = 2{,}328$, output $20 \times 20 \times 24 = 9{,}600$. FC 1 1,920,200. end with the new layer: 1,924,136

| Way | Parameters in the end | Gain | Cost |
| --- | --- | --- | --- |
| global average pooling | 21,008 | smallest, works for any image size | where in the map a feature was is lost |
| stride 2 convolution | 2,004,848 | the shrinking is learned | one more layer to compute, less spatial detail |
| 1 by 1 convolution | 1,924,136 | height and width of the maps kept | 96 channels squeezed into 24, some information may be lost |

- ways 2 and 3 still need the one image size
- choice for a small device: way 1. whole network then $3{,}552 + 10{,}416 + 41{,}568 + 21{,}008 = 76{,}544$ parameters. at 4 bytes each about 0.31 MB, against 30.9 MB before (1 MB = 1,000,000 bytes)
- memory of the weights only. activations are extra and unchanged in the convolutions
- even smaller: means straight into the 8 outputs, $96 \times 8 + 8 = 776$
- flatten and FC can also be replaced by a convolution as large as the map, same count (link output sizes)

## Replacing the last layer of a trained network (deeper aside)
- short section. common when a trained network is reused for a new task (link): old last layer removed, new layers added
- trained network gives 512 numbers per image, last layer to 1,000 classes. new end for 6 classes: $512 \to 128 \to 6$, dropout between them
- removed: $512 \times 1{,}000 + 1{,}000 = 513{,}000$
- added: $512 \times 128 + 128 = 65{,}664$, and $128 \times 6 + 6 = 774$. dropout 0. together 66,438
- net change: $66{,}438 - 513{,}000 = -446{,}562$. the network gets smaller
- easy to forget: biases of the layer removed. dropout counted as if it had parameters

## A block of convolutions: which layer reads which. Figure `wiring`
- new section. some designs group several convolutions into a block. count each layer with the rule, add. the one thing to settle first: what each layer reads, since that sets $C_{in}$
- block: a 1 by 1 convolution with 16 filters, two 3 by 3 with 40 filters each, two 5 by 5 with 12 filters each. ReLU after each. input grayscale, $128 \times 128 \times 1$. same padding
- `wiring`: the same five layers joined in three ways, with totals

| Layer | One after another | All read the 1 by 1 | All read the input |
| --- | --- | --- | --- |
| 1 by 1, 16 | $(1 + 1) \times 16 = 32$ | 32 | 32 |
| 3 by 3, 40 | $(9 \times 16 + 1) \times 40 = 5{,}800$ | 5,800 | $(9 \times 1 + 1) \times 40 = 400$ |
| 3 by 3, 40 | $(9 \times 40 + 1) \times 40 = 14{,}440$ | 5,800 | 400 |
| 5 by 5, 12 | $(25 \times 40 + 1) \times 12 = 12{,}012$ | $(25 \times 16 + 1) \times 12 = 4{,}812$ | $(25 \times 1 + 1) \times 12 = 312$ |
| 5 by 5, 12 | $(25 \times 12 + 1) \times 12 = 3{,}612$ | 4,812 | 312 |
| total | 35,896 | 21,256 | 1,456 |

- same filters, up to about 25 times apart. so read the drawing or the text for what feeds what. if it does not say, state the reading beside the count
- output: same padding and stride 1 keep $128 \times 128$. depth:
  - one after another: last layer's filters, 12
  - side by side, maps stacked together (link joining maps): all read the 1 by 1, $40 + 40 + 12 + 12 = 104$. all read the input, $16 + 104 = 120$
- followed by global average pooling and softmax on the means: 0 more parameters, block's count is the network's. holds only if the block gives one map per class. with an FC layer between, count it: 12 maps to 5 classes, $12 \times 5 + 5 = 65$
- when such a block is described only as "a 1 by 1 layer, two separate 3 by 3 layers, two separate 5 by 5 layers", both side by side readings are in use: all read the 1 by 1 (21,256), and all read the input (1,456). "separate" suggests side by side and does not say which. give both counts, each with its reading
- (deeper) **Network in Network** (NiN) block in its usual form (link): one $k$ by $k$ convolution, then two 1 by 1 convolutions, one after another. example: 32 maps in, 48 filters in each layer, first 3 by 3: $(3 \times 3 \times 32 + 1) \times 48 = 13{,}872$, then $(48 + 1) \times 48 = 2{,}352$ twice. total $13{,}872 + 4{,}704 = 18{,}576$

## The softmax at the end
- turns the last layer's scores (logits) into probabilities that add to 1 (link). $(2.0, 1.0, 0.1)$ gives $(0.659, 0.242, 0.099)$

$$
\hat{y}_i = \frac{e^{z_i}}{\sum_{j} e^{z_j}}
$$

- $z_i$: score of class $i$. sum over every class $j$
- no weights: 0 parameters. in `Dense(10, activation="softmax")` the 15,690 belong to the weighted sums, none to the softmax
- deeper: slope of $\hat{y}_i$ by its own score $\hat{y}_i(1 - \hat{y}_i)$, by another class's score $z_j$ $-\hat{y}_i \hat{y}_j$. "sigmoid times one minus sigmoid" covers only the first (derived in the softmax post)

## Symbols
- $k$: side of the kernel
- $C_{in}$, "C in": channels of the layer's input. $C_{out}$, "C out": number of filters
- $n_{in}$, "n in": inputs of a fully connected layer. $n_{out}$, "n out": its outputs
- $\mathbf{W}$, $\mathbf{b}$: weight matrix, bias vector. $\mathbf{x}$, $\mathbf{y}$: input, output of a fully connected layer
- $z_i$: score of output $i$ before the activation. $\hat{y}_i$, "y hat i": probability of class $i$

## To remember
- convolution: $(k \times k \times C_{in} + 1) \times C_{out}$. image size, stride, padding do not change it
- $C_{in}$: channels of the layer's own input. in a plain chain, the number of filters of the convolution before it. 3 only for the first layer on a colour image
- pooling, flatten, ReLU, softmax, dropout: 0
- fully connected: $n_{in} \times n_{out} + n_{out}$, one bias per output
- $+ 1$ in a parameter count: the bias. $+ 1$ in the output size: first position
- whole network: shapes first, then each layer from its own input, then add. first FC layer after a flatten usually holds most: 73 percent, 96 percent, 74 percent of VGG-16's 138 million
- extra input channel: only the first convolution. larger image: only the first FC layer after a flatten
- a block: settle what each layer reads before counting

## Test yourself
1. conv, 256 filters of 3 by 3 with biases, on $56 \times 56 \times 128$: parameters? first layer, 64 filters of 5 by 5, on $224 \times 224 \times 3$? -> $3 \times 3 \times 128 + 1 = 1{,}153$, $1{,}153 \times 256 = 295{,}168$. $5 \times 5 \times 3 + 1 = 76$, $76 \times 64 = 4{,}864$. 56 and 224 play no part
2. every layer and the total: input $32 \times 32 \times 3$. conv 6 of 5 by 5, no padding. max pool 2. conv 16 of 5 by 5, no padding. max pool 2. flatten. FC 120. FC 10. output shapes, weights and biases in separate columns. which holds the most? ->

| Layer | Output | Weights | Biases |
| --- | --- | --- | --- |
| conv 1 | $28 \times 28 \times 6$ | 450 | 6 |
| pool | $14 \times 14 \times 6$ | 0 | 0 |
| conv 2 | $10 \times 10 \times 16$ | 2,400 | 16 |
| pool | $5 \times 5 \times 16$ | 0 | 0 |
| FC 1, from 400 | 120 | 48,000 | 120 |
| FC 2 | 10 | 1,200 | 10 |

   per layer 456, 2,416, 48,120, 1,210. total 52,202. FC 1 most, about 92 percent
3. what is wrong: "Doubling the side of the input image, from 32 to 64, doubles the parameters of every convolution layer and leaves the fully connected layers alone." -> both halves. convolution counts have no height or width: same. first FC layer after the flatten: row four times as long (twice height, twice width), when the side after each layer doubles too, as with same padding and halving pools. weights four times, biases same. later FC layers same
4. parameters or not: (a) 3 by 3 convolution with padding 1, (b) 2 by 2 average pooling, (c) flatten, (d) ReLU after a convolution, (e) FC of 10 outputs, (f) softmax, (g) dropout -> (a) yes, padding changes the output size, not the filter. (e) yes. others no
5. draw from memory an FC layer, 4 inputs, 3 outputs. mark the biases, count -> 12 lines, a weight each. a bias on each of the 3 outputs. $4 \times 3 + 3 = 15$
6. digit network $784 \to 256 \to 128 \to 10$ (link week 6): 200,960 parameters in the first layer. a first layer of 256 filters of 3 by 3 on the same 28 by 28 grayscale digit? -> $(3 \times 3 \times 1 + 1) \times 256 = 2{,}560$, 78.5 times fewer. does not depend on the 784 pixels
7. softmax of $(102, 101, 100.1)$? of $(4, 2, 0.2)$? can an output be exactly 0? -> same as for $(2, 1, 0.1)$: $(0.659, 0.242, 0.099)$, factor $e^{100}$ cancels. doubled scores: $(0.864, 0.117, 0.019)$, sharper. never exactly 0, $e^z > 0$ for every finite $z$
8. working backwards: a 3 by 3 convolution with 32 filters and biases has 4,640 parameters. how many channels does it read? -> $4{,}640 / 32 = 145$, minus the bias 144, divided by 9: 16
9. satellite images gain two channels, 3 to 5. first layer: 16 filters of 5 by 5. old count, new count, increase in percent? which other layers change? -> $(75 + 1) \times 16 = 1{,}216$. $(125 + 1) \times 16 = 2{,}016$. $800 / 1{,}216 \approx 65.8$ percent. none: the first layer still gives 16 maps of the same size
10. flattened row of 1,152 values, one hidden FC layer of $h$ neurons, then 10 outputs. largest $h$ with at most 100,000 parameters in these two layers? -> $(1{,}152 + 1)h + (h + 1) \times 10 = 1{,}163h + 10 \le 100{,}000$, $h \le 85.97$, so 85. exact count 98,865. with 86: 100,028, too many
11. $8 \times 8$ grayscale input. conv 2 filters of 3 by 3, padding 1. max pool 2. conv 2 filters of 3 by 3, padding 1. max pool 2. global average pooling. FC to 2 outputs. shapes and total? -> 8, 4, 4, 2 wide, then 2 numbers. $(9 + 1) \times 2 = 20$. $(18 + 1) \times 2 = 38$. $2 \times 2 + 2 = 6$. total 64

## Figures, where they help
- `rules`: opening, before the rules. `fc`: FC layer by hand. `layer`: ten filters. `ratio`: convolution against FC. `ledger`: right after the small CNN's table. `flat`: 63 to 10. `share`: where the parameters live. `wiring`: the block, before its table
