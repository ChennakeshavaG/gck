---
title: "Counting the parameters of a CNN, layer by layer"
date: 2026-12-20
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "One counting rule per kind of layer, worked examples from small networks to VGG-16, and why most weights sit in the fully connected end."
---

A [parameter](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/) is a number the network learns during training: a weight or a bias. Counting the parameters of a network tells you its size, how much memory its weights need, and how much training data it takes to avoid [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/).

Two of the counting rules are already familiar. A [fully connected network with 784 inputs, layers of 256 and 128 neurons, and 10 outputs has 235,146 parameters](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/): inputs times neurons, plus one bias per neuron, for each layer. A convolution layer of [64 filters of 3 by 3 on a colour image has 1,792 parameters](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/), because every filter shares its weights across every position.

A CNN mixes several kinds of layer, and each kind has its own rule. To count the whole network, apply the rule for each layer in turn and add.

## What each kind of layer learns

```figure
rules
Stages of a CNN from input to output, with the parameter count beside each. Only convolution and fully connected layers have parameters.
```

### Convolution

The input has $C_{in}$ channels. Each filter has [one $k \times k$ slice per input channel and one bias for the whole filter](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/). There are $C_{out}$ filters, one per output channel.

$$
\begin{aligned}
\text{conv} &= (k \times k \times C_{in} + 1) \\
            &\quad \times\; C_{out}
\end{aligned}
$$

Here $k$ is the kernel size (the filter is $k$ by $k$), $C_{in}$ is the number of channels in this layer's own input, the $+ 1$ is the filter's bias, and $C_{out}$ is the number of filters.

When weights and biases are asked for separately: weights are $k \times k \times C_{in} \times C_{out}$, biases are $C_{out}$.

Notice what is not in the formula: the height and width of the input, the stride, and the padding. A layer with 10 filters of 3 by 3 on 3 channels has the same parameter count whether the image is 32 by 32 or 1,024 by 1,024, because the filter is [reused at every position](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/).

The count grows with the square of $k$, and in proportion to both $C_{in}$ and $C_{out}$. So convolution layers deep in a network, where both channel counts are large, usually cost the most among the convolutions.

If a layer is built without biases, drop the $+ 1$. In code that looks like `use_bias=False` (Keras) or `bias=False` (PyTorch). The default is to include biases.

One thing to watch: the $+ 1$ in the parameter formula is the bias. The $+ 1$ in the [output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/) $\lfloor (n + 2p - k)/s \rfloor + 1$ is the kernel's first position. They are unrelated.

### Layers with no parameters

Pooling, flatten, ReLU, [softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/), and [dropout](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/) all use fixed rules and learn nothing: 0 weights, 0 biases, 0 parameters.

A pool layer's window size and stride are [hyperparameters](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/), chosen before training, not learned. A 2 by 2 max pool with stride 2 on a $56 \times 56 \times 128$ input gives $28 \times 28 \times 128$, 0 parameters. A 2 by 2 average pool: also 0.

[Flatten](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/) lays the values out in one row. [ReLU](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/) computes $\max(0, z)$ for each value. Softmax turns scores into probabilities by a fixed formula. Dropout switches off random nodes during training. None of these adds anything to learn.

### Fully connected

A fully connected layer (FC for short) connects every input to every output by its own weight. In a CNN, the first FC layer reads the flattened row from the last pooling layer, and later FC layers lead to the class scores. The count is the same as for any [dense layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/):

$$
\begin{aligned}
\text{FC} &= n_{in} \times n_{out} + n_{out} \\
           &= n_{out}\,(n_{in} + 1)
\end{aligned}
$$

Here $n_{in}$ is the number of inputs, and $n_{out}$ is the number of outputs. Weights are $n_{in} \times n_{out}$, biases are $n_{out}$.

In matrix form, $\mathbf{y} = f(\mathbf{W}\mathbf{x} + \mathbf{b})$. One row of the weight matrix $\mathbf{W}$ and one entry of the bias vector $\mathbf{b}$ belong to each output neuron. $f$ is the activation function.

## A fully connected layer by hand

Take $\mathbf{x} = (2, -1, 3)$ as the input. The weight matrix $\mathbf{W}$ has rows $(0.5, -0.2, 0.1)$ and $(-0.3, 0.4, 0.2)$, and the bias vector is $\mathbf{b} = (0.1, -0.2)$.

```figure
fc
Three input nodes holding 2, negative 1 and 3, joined by six weighted lines to two output nodes. Each output has its own bias.
```

Each output neuron takes a weighted sum of all three inputs, adds its bias, then passes the result through ReLU:

$$
\begin{aligned}
z_1 &= 0.5(2) + (-0.2)(-1) \\
    &\quad + 0.1(3) + 0.1 \\
    &= 1.0 + 0.2 + 0.3 + 0.1 \\
    &= 1.6 \\
z_2 &= (-0.3)(2) + 0.4(-1) \\
    &\quad + 0.2(3) - 0.2 \\
    &= -0.6 - 0.4 + 0.6 - 0.2 \\
    &= -0.6
\end{aligned}
$$

ReLU keeps 1.6 as it is and turns $-0.6$ into 0, giving $\mathbf{y} = (1.6,\; 0)$.

There are $3 \times 2 = 6$ weights and 2 biases, so 8 parameters in total. The biases sit on the outputs: one per output neuron, however many inputs there are.

A parameter is not the same thing as a value the layer computes. Parameters are fixed once training ends and shared by every image. [Activations](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/) are computed again for each new image.

## Ten 3 by 3 filters on a colour image

Given: an input of $64 \times 64 \times 3$, 10 filters of 3 by 3, no padding, stride 1. Before reading on, try to work out the output shape and the parameter count yourself.

```figure
layer
A 64 by 64 by 3 input, one enlarged filter of 3 by 3 by 3 with 28 parameters, ten such filters, and the resulting 62 by 62 by 10 output.
```

The output side is $64 - 3 + 1 = 62$. There are 10 filters, so the output is $62 \times 62 \times 10$: that is 38,440 values per image.

The parameter count:

$$
\begin{aligned}
(3 \times 3 \times 3 + 1) \times 10 &= 28 \times 10 \\
&= 280
\end{aligned}
$$

So 280 parameters produce 38,440 activations.

There are three common wrong answers. Two drop a term of the count. Without the bias: $27 \times 10 = 270$. Forgetting the 3 input channels: $(9 + 1) \times 10 = 100$, or 90 without the bias as well. The third is an output shape of $62 \times 62 \times 3$: the output depth is the number of filters, not the input's channels.

## Convolution against a fully connected layer

Take the same input, $28 \times 28 \times 64$, and feed it to two different layers that both produce 128 outputs. A convolution layer uses 128 filters of 5 by 5, with biases. A fully connected layer has 128 output neurons. How do the counts compare?

For the convolution, each filter has $5 \times 5 \times 64 = 1{,}600$ weights plus 1 bias, giving 1,601 per filter and $1{,}601 \times 128 = 204{,}928$ in total.

For the fully connected layer, flattening gives $28 \times 28 \times 64 = 50{,}176$ inputs.

$$
\begin{aligned}
&50{,}176 \times 128 + 128 \\
&\quad = 6{,}422{,}528 + 128 \\
&\quad = 6{,}422{,}656
\end{aligned}
$$

```figure
ratio
Two bars on one scale, showing 6,422,656 for the fully connected layer and 204,928 for the convolution, a sliver about a thirty-first as long.
```

The ratio is $6{,}422{,}656 / 204{,}928 \approx 31.3$. The convolution has about 31 times fewer parameters.

The reason is structural. Each output of the FC layer has a weight for every one of the 50,176 input values, so the spatial dimensions $28 \times 28$ appear in its count. Each convolution filter reads only a $5 \times 5$ patch and is reused at every position, so $28 \times 28$ does not appear. If the input were $56 \times 56 \times 64$ instead, the FC layer would jump to 25,690,240 parameters (about four times as many, since the flattened length is four times longer, while the 128 biases stay the same). The convolution would still be 204,928.

## Every layer of a small CNN

Here is a small network for 32 by 32 colour images and 10 classes, written in Keras. (Keras leaves out the input channels in `Conv2D`. When no stride is given it is 1, when no padding is given it is 0, and a [pooling layer's stride equals its window](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/).)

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

`Dense` is the Keras name for a fully connected layer. In PyTorch it is called `Linear`.

Before looking at the table below, try to guess: which layer holds the most parameters?

| Layer | Output shape | Params |
| --- | --- | --- |
| input | $32\!\times\!32\!\times\!3$ | 0 |
| conv 5x5, 16 | $28\!\times\!28\!\times\!16$ | 1,216 |
| max pool | $14\!\times\!14\!\times\!16$ | 0 |
| conv 3x3, 32 | $14\!\times\!14\!\times\!32$ | 4,640 |
| max pool | $7\!\times\!7\!\times\!32$ | 0 |
| flatten | 1,568 | 0 |
| FC, 10 out | 10 | 15,690 |
| **total** | | **21,546** |

The output sides come from the formula: $32 - 5 + 1 = 28$ for the first convolution. The second convolution uses padding 1, which is same padding for a 3 by 3 kernel: $14 + 2 - 3 + 1 = 14$, so the size stays.

The first convolution reads the 3 colour channels, so it has $(5 \times 5 \times 3 + 1) \times 16 = 1{,}216$ parameters.

The second convolution reads the 16 feature maps produced by the first convolution, so $C_{in} = 16$, not 3. That gives $3 \times 3 \times 16 = 144$ weights per filter, plus 1 bias is 145, times 32 filters is 4,640. The most common slip is to use the image's 3 channels for $C_{in}$ when the layer reads a later set of maps.

The fully connected layer reads the flattened $7 \times 7 \times 32 = 1{,}568$ values: $1{,}568 \times 10 + 10 = 15{,}690$.

The counts in this table come from the formula applied to each layer, not from running the code. To check in Keras, `model.summary()` prints every layer's output shape, parameter count, and the total. You can also try different settings in the [calculator for shapes and convolution counts](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/#shapes-through-a-small-cnn).

```figure
ledger
Each layer of the small CNN as a row with its output shape and a bar for its parameter count. The fully connected layer's bar dominates.
```

The single fully connected layer holds $15{,}690 / 21{,}546 \approx 72.8$ percent of the total. The two convolution layers, which find the local patterns, account for the other 27 percent.

## The flatten-to-FC boundary

The boundary between the last pooling layer and the first fully connected layer is an easy place to make a mistake. Suppose the last stage gives 7 feature maps of 3 by 3, and the network has 10 output classes.

```figure
flat
Seven maps of 3 by 3 flattened into 63 values, all joined to 10 output nodes. 630 weights on the lines, 10 biases on the outputs.
```

Flattening gives $3 \times 3 \times 7 = 63$ values. The FC layer then has 63 inputs and 10 outputs:

$$
63 \times 10 + 10 = 640
$$

A common wrong answer is $63 \times 10 + 63 = 693$, which puts one bias per input. A bias is added to a neuron's own weighted sum, so there is one per output neuron, not one per input.

## Weights and biases in separate columns

Network descriptions often use a shorthand: CONV-k-N means N filters of k by k (stride 1, no padding), POOL-k means k by k pooling with stride k, and FC-N means a fully connected layer with N outputs.

Consider this network on $96 \times 96 \times 3$ input images: CONV-7-16, POOL-2, CONV-4-32, POOL-2, CONV-6-48, POOL-2, FC-50, FC-4.

Try filling in the shapes, weights and biases yourself before reading the two tables. The method is: work out the output shapes first, all the way down. Then compute the weights from each layer's own input channels (or flattened input length). Then the biases, one per filter or per neuron.

The shapes:

| Layer | Output |
| --- | --- |
| INPUT | $96 \times 96 \times 3$ |
| CONV-7-16 | $90 \times 90 \times 16$ |
| POOL-2 | $45 \times 45 \times 16$ |
| CONV-4-32 | $42 \times 42 \times 32$ |
| POOL-2 | $21 \times 21 \times 32$ |
| CONV-6-48 | $16 \times 16 \times 48$ |
| POOL-2 | $8 \times 8 \times 48$ |
| FC-50 | 50 |
| FC-4 | 4 |

The output sides: $96 - 7 + 1 = 90$, halved to 45. $45 - 4 + 1 = 42$, halved to 21. $21 - 6 + 1 = 16$, halved to 8.

The weights and biases. The input and the three pooling layers have 0 of both:

| Layer | Weights | Biases |
| --- | --- | --- |
| CONV-7-16 | 2,352 | 16 |
| CONV-4-32 | 8,192 | 32 |
| CONV-6-48 | 55,296 | 48 |
| FC-50 | 153,600 | 50 |
| FC-4 | 200 | 4 |
| **total** | **219,640** | **150** |

How each weight count is worked out:

- CONV-7-16: $7 \times 7 \times 3 \times 16 = 2{,}352$
- CONV-4-32: $4 \times 4 \times 16 \times 32 = 8{,}192$
- CONV-6-48: $6 \times 6 \times 32 \times 48 = 55{,}296$
- FC-50: flatten $8 \times 8 \times 48 = 3{,}072$, then $3{,}072 \times 50 = 153{,}600$
- FC-4: $50 \times 4 = 200$, reading the 50 outputs of the previous layer

All parameters: $219{,}640 + 150 = 219{,}790$. Without biases: 219,640. The biases are almost nothing beside the weights, but they are part of the count unless the layers are built without them.

<details class="answers">
<summary>Deeper: the same count from PyTorch code</summary>

The network from the [post on output sizes](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/), with one input channel and an input 96 high and 128 wide, has a flattened length of 1,120 (worked out there). In PyTorch, only the layers that learn are listed; ReLU, pooling and flatten are left out:

```python
nn.Conv2d(1, 8, 5, padding=2),
nn.Conv2d(8, 16, 4),
nn.Conv2d(16, 32, 2, stride=2),
nn.Linear(1120, 6),
```

PyTorch writes $C_{in}$, $C_{out}$, $k$ in the brackets in that order, so the parameter count can be read off without working out any shape. `Linear` takes $n_{in}$, $n_{out}$.

| Layer | Weights | Biases |
| --- | --- | --- |
| conv 1 | 200 | 8 |
| conv 2 | 2,048 | 16 |
| conv 3 | 2,048 | 32 |
| linear | 6,720 | 6 |
| **total** | **11,016** | **62** |

With the biases added, the layers have 208, 2,064, 2,080 and 6,726 parameters, 11,078 in all.

The weights are: $5 \times 5 \times 1 \times 8 = 200$, $4 \times 4 \times 8 \times 16 = 2{,}048$, $2 \times 2 \times 16 \times 32 = 2{,}048$, and $1{,}120 \times 6 = 6{,}720$. The counts come from the formula, not from running the code.

Padding 2 and stride 2 play no part in the parameter count. They determine only the output shapes, and through them the flattened length of 1,120.

</details>

## Where the parameters live

A deeper network makes the pattern clearer. This one has four layers with parameters, 32 by 32 colour input, and 10 classes: a convolution of 32 filters of 3 by 3, one of 64 filters of 3 by 3, an FC layer of 128 outputs, and an FC layer of 10. Each convolution uses padding 1, which keeps the spatial size, and each is followed by a 2 by 2 pooling layer with stride 2 that halves it (0 parameters). The [shapes up to $8 \times 8 \times 64$](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/#the-shape-after-each-of-five-layers) were worked out in the post on output sizes.

| Layer | Parameters |
| --- | --- |
| conv 1 | 896 |
| conv 2 | 18,496 |
| FC 1 | 524,416 |
| FC 2 | 1,290 |
| **total** | **545,098** |

The working for each:

- conv 1: $(3 \times 3 \times 3 + 1) \times 32$, which is $28 \times 32 = 896$
- conv 2: $(3 \times 3 \times 32 + 1) \times 64$, which is $289 \times 64 = 18{,}496$
- FC 1: $4{,}096 \times 128 + 128 = 524{,}416$
- FC 2: $128 \times 10 + 10 = 1{,}290$

FC 1 reads $8 \times 8 \times 64 = 4{,}096$ flattened inputs. That single layer holds $524{,}416 / 545{,}098 \approx 96.2$ percent of the network. The two convolutions together account for under 4 percent.

A well-known large network shows the same pattern. [VGG-16](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/), a 2014 architecture with 13 convolution layers of 3 by 3 and three FC layers, ends its convolutions with $7 \times 7 \times 512$. Compare its largest convolution layer (512 channels in, 512 filters) with its first FC layer (4,096 outputs on $7 \times 7 \times 512 = 25{,}088$ inputs):

$$
\begin{aligned}
&\text{conv, } 512 \to 512: \\
&\quad (3^2 \!\times\! 512 + 1) \times 512 \\
&\quad = 2{,}359{,}808 \\
&\text{FC 1:} \\
&\quad 25{,}088 \times 4{,}096 + 4{,}096 \\
&\quad = 102{,}764{,}544
\end{aligned}
$$

One FC layer is about 43.5 times the largest convolution layer. Adding up all layers (convolutions with 64, 64, 128, 128, 256, 256, 256, 512, 512, 512, 512, 512, 512 filters on a colour image, then FC layers of 4,096, 4,096, 1,000 outputs): convolutions total 14,714,688, FC layers total 123,642,856, grand total 138,357,544, the well-known 138 million.

FC 1 alone is $102{,}764{,}544 / 138{,}357{,}544$, about 74 percent. All three FC layers together: about 89 percent.

```figure
share
Three networks as bars split into convolution and FC shares. Small CNN 73 percent FC, four-layer CNN 96 percent, VGG-16 89 percent.
```

So in a CNN that flattens its feature maps into fully connected layers, most of the parameters usually sit in the fully connected end, and most of those in its first layer. The costs of that heavy first FC layer are real:

- It [overfits](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/) most easily.
- Its weights take most of the memory.
- Its size depends on the flattened length, so the network accepts only the image size it was built for.
- Spatial layout is lost: after flattening, the layer no longer knows which value sat next to which.

The convolution layers, by contrast, have counts that do not depend on the image size at all. Many later networks shrink or remove the fully connected end, and [a section below](#making-the-fully-connected-end-smaller) shows how.

All of these parameters, kernel weights included, are [learned by backpropagation and gradient descent](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/07-how-a-cnn-learns-its-kernels/).

## One more input channel

Suppose a camera adds an infrared channel to red, green, and blue, so the input depth goes from 3 to 4. What changes in the parameter count?

Here is a network for $160 \times 160$ images in 8 classes. Each convolution keeps the spatial size (using the padding shown), and each is followed by 2 by 2 pooling with stride 2.

| Layer | Reads | Params |
| --- | --- | --- |
| conv 1, 24 of 7x7, pad 3 | $160^2\!\times\!3$ | 3,552 |
| conv 2, 48 of 3x3, pad 1 | $80^2\!\times\!24$ | 10,416 |
| conv 3, 96 of 3x3, pad 1 | $40^2\!\times\!48$ | 41,568 |
| FC 1, 200 out | 38,400 | 7,680,200 |
| FC 2, 8 out | 200 | 1,608 |
| **total** | | **7,737,344** |

FC 1 reads the flattened $20 \times 20 \times 96 = 38{,}400$ values. With 3 channels, conv 1 has $(7 \times 7 \times 3 + 1) \times 24$ $= 148 \times 24$ $= 3{,}552$ parameters. With 4 channels: $(7 \times 7 \times 4 + 1) \times 24$ $= 197 \times 24$ $= 4{,}728$.

The increase is $4{,}728 - 3{,}552 = 1{,}176$: one new $7 \times 7$ slice for each of the 24 filters, which is $7 \times 7 \times 24$. As a percentage: $1{,}176 / 3{,}552 \approx 33.1$ percent. It is not exactly a third, because the 24 biases do not grow.

Conv 2 and all later layers are unchanged. Conv 1 still produces 24 feature maps of the same size (its output depth is its number of filters), so conv 2 reads the same input, and so does every layer after it, FC 1 included.

Compare three changes to a network like this one, and what each does to the parameter count:

- **One more input channel:** conv 1 gets more weights. Everything after it stays the same.
- **A larger image:** every convolution stays the same. The first FC layer after the flatten gets more weights.
- **More filters in conv 1:** conv 1 gets more weights and biases, and the filters of conv 2 get deeper. Later convolutions and the FC layers stay the same.

The last one holds when there is at least one more convolution after conv 2, as in this network. A stride used in place of a pooling layer, with the same output sizes, gives the same counts.

## Making the fully connected end smaller

In the network above with 3 channels, FC 1 alone is $7{,}680{,}200 / 7{,}737{,}344 \approx 99.3$ percent. If the network must fit on a small device, such as a camera in a forest, the fully connected end is where to cut. Right now it totals $7{,}680{,}200 + 1{,}608 = 7{,}681{,}808$ parameters.

The most direct way is [global average pooling](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/). Instead of flattening, it replaces each of the 96 feature maps with its mean, turning $20 \times 20 \times 96$ into just 96 numbers, with 0 parameters. FC 1 then reads 96 inputs: $96 \times 200 + 200 = 19{,}400$. The fully connected end becomes $19{,}400 + 1{,}608 = 21{,}008$, about 366 times fewer parameters than before.

For a small device, the whole network with global average pooling would be $3{,}552 + 10{,}416 + 41{,}568 + 21{,}008$ $= 76{,}544$ parameters. At 4 bytes each that is about 0.31 MB, against 30.9 MB before (1 MB = 1,000,000 bytes). This is memory for the weights only; activations are extra and unchanged in the convolutions.

Even smaller: skip the hidden layer and feed the 96 means straight into the 8 output neurons, $96 \times 8 + 8 = 776$ parameters.

Flatten and FC can also be replaced by a [convolution as large as the feature map](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/), giving the same count.

<details class="answers">
<summary>Deeper: two other ways to shrink the FC end</summary>

Both keep FC 1 at 200 outputs and FC 2 at 1,608 parameters.

**Way 2: a stride-2 convolution before flattening.** Add a convolution with 96 filters of 3 by 3, stride 2, padding 1. The output side is $\lfloor 19/2 \rfloor + 1 = 10$, so the output is $10 \times 10 \times 96 = 9{,}600$ values. The new layer itself costs $(3 \times 3 \times 96 + 1) \times 96$ $= 83{,}040$ parameters. FC 1 on 9,600 inputs: $9{,}600 \times 200 + 200$ $= 1{,}920{,}200$. The fully connected end plus the new layer: $83{,}040 + 1{,}920{,}200 + 1{,}608$ $= 2{,}004{,}848$.

**Way 3: a [1 by 1 convolution](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/) with 24 filters.** The kernel is one pixel wide ($k = 1$), so each filter has just $1 \times 1 \times 96 + 1 = 97$ parameters, times 24 filters: 2,328. The output is $20 \times 20 \times 24 = 9{,}600$ values. FC 1: 1,920,200. The end with the new layer: $2{,}328 + 1{,}920{,}200 + 1{,}608$ $= 1{,}924{,}136$.

| Way | FC end |
| --- | --- |
| global average pooling | 21,008 |
| stride 2 convolution | 2,004,848 |
| 1 by 1 convolution | 1,924,136 |

What each way gains and costs:

- **Global average pooling** gives the smallest end and works for any image size. Where in the map a feature was is lost.
- **The stride 2 convolution** learns how to shrink the maps. It is one more layer to compute, and some spatial detail goes.
- **The 1 by 1 convolution** keeps the height and width of the maps. It squeezes 96 channels into 24, so some information may be lost.

Ways 2 and 3 still require the network to receive a fixed image size. Global average pooling does not.

</details>

<details class="answers">
<summary>Deeper: replacing the last layer of a trained network</summary>

When a [trained network is reused for a new task](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/), the old last layer is removed and new layers are added. Suppose the trained network produces 512 numbers per image and its last layer maps to 1,000 classes. For a new task with 6 classes, replace that layer with $512 \to 128 \to 6$, with [dropout](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/) between them.

Removed: $512 \times 1{,}000 + 1{,}000$ $= 513{,}000$ parameters.

Added: $512 \times 128 + 128 = 65{,}664$ and $128 \times 6 + 6 = 774$. Dropout contributes 0. Together: 66,438.

Net change: $66{,}438 - 513{,}000 = -446{,}562$. The network gets smaller. Two easy mistakes: forgetting the biases of the removed layer, and counting dropout as if it had parameters.

</details>

## A block of convolutions

Some designs group several convolutions into a block. You count each layer with the standard rule and add, the same as always. But there is one thing to settle first: what each layer reads as its input, because that determines $C_{in}$.

Consider a block on a grayscale $128 \times 128 \times 1$ input, all with same padding: a 1 by 1 convolution with 16 filters, two 3 by 3 layers with 40 filters each, and two 5 by 5 layers with 12 filters each. ReLU follows each layer. The parameter counts depend entirely on how the layers are wired.

```figure
wiring
The same five convolution layers joined in three ways, with totals: one after another (35,896), all reading the 1 by 1 output (21,256), and all reading the input directly (1,456).
```

**One after another.** Each layer reads the previous layer's output:

- 1 by 1: $(1 + 1) \times 16 = 32$
- first 3 by 3, reads 16: $(9 \times 16 + 1) \times 40$ $= 5{,}800$
- second 3 by 3, reads 40: $(9 \times 40 + 1) \times 40$ $= 14{,}440$
- first 5 by 5, reads 40: $(25 \times 40 + 1) \times 12$ $= 12{,}012$
- second 5 by 5, reads 12: $(25 \times 12 + 1) \times 12$ $= 3{,}612$

The total is 35,896.

**Side by side.** The table has the other two wirings. When the other four layers all read the 1 by 1 output, each reads 16 channels: $(9 \times 16 + 1) \times 40$ $= 5{,}800$ for each 3 by 3, and $(25 \times 16 + 1) \times 12$ $= 4{,}812$ for each 5 by 5. When all five layers read the raw input (1 channel), the counts drop sharply: $(9 \times 1 + 1) \times 40 = 400$ for each 3 by 3, and $(25 \times 1 + 1) \times 12 = 312$ for each 5 by 5.

| Layer | Read the 1x1 | Read the input |
| --- | --- | --- |
| 1x1 | 32 | 32 |
| 3x3 | 5,800 | 400 |
| 3x3 | 5,800 | 400 |
| 5x5 | 4,812 | 312 |
| 5x5 | 4,812 | 312 |
| **total** | **21,256** | **1,456** |

Same filters, up to about 25 times apart. So always read the diagram or the description for what feeds what. If it does not say, state the assumption beside the count.

The output shapes also depend on the wiring. Same padding and stride 1 keep $128 \times 128$. When layers are chained, the depth is the last layer's filter count: 12. When layers run [side by side and their maps are stacked](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/), the depths add: $40 + 40 + 12 + 12 = 104$ when all read the 1 by 1, or $16 + 104 = 120$ when all read the input.

If the block is followed by [global average pooling](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/) and softmax on the means, those add 0 parameters, and the block's count is the network's count. That holds only if the block gives one map per class. If an FC layer sits between the block and the output, count it: 12 maps to 5 classes, $12 \times 5 + 5 = 65$.

When a block is described only as "a 1 by 1 layer, two separate 3 by 3 layers, two separate 5 by 5 layers", the word "separate" suggests side-by-side wiring but does not say which input they share. Both readings are in use, so give both counts, each with its reading: 21,256 (all read the 1 by 1) and 1,456 (all read the input).

<details class="answers">
<summary>Deeper: a Network in Network block</summary>

A [Network in Network (NiN)](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/) block in its usual form is one $k \times k$ convolution followed by two 1 by 1 convolutions, one after another. With 32 input channels and 48 filters in each layer, first 3 by 3:

$$
\begin{aligned}
&(3 \times 3 \times 32 + 1) \times 48 \\
&= 13{,}872 \\
&(48 + 1) \times 48 = 2{,}352 \\
&\text{twice: } 4{,}704 \\
&\text{total: } 13{,}872 + 4{,}704 \\
&= 18{,}576
\end{aligned}
$$

The two 1 by 1 layers act as learned, per-pixel nonlinear combinations of the channels, adding relatively few parameters.

</details>

## The softmax at the end

[Softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/) turns the last layer's raw scores (logits) into probabilities that add to 1. For example, scores $(2.0, 1.0, 0.1)$ become $(0.659, 0.242, 0.099)$.

$$
\hat{y}_i
= \frac{e^{z_i}}{\sum_{j} e^{z_j}}
$$

Here $z_i$ is the score of class $i$, and the sum runs over every class $j$. Because the formula is fixed, softmax has no weights: 0 parameters. In `Dense(10, activation="softmax")`, the 15,690 parameters belong to the weighted sums, none to the softmax step.

<details class="answers">
<summary>Deeper: the slope of softmax</summary>

The [derivative of $\hat{y}_i$](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/#the-slope) with respect to its own score is $\hat{y}_i(1 - \hat{y}_i)$. With respect to another class's score $z_j$ it is $-\hat{y}_i \hat{y}_j$. The phrase "sigmoid times one minus sigmoid" covers only the first case.

</details>

## Symbols

| Symbol | Meaning |
| --- | --- |
| $k$ | "k": side of the square kernel |
| $C_{in}$ | "C in": channels of the layer's input |
| $C_{out}$ | "C out": number of filters |
| $n_{in}$ | "n in": inputs of an FC layer |
| $n_{out}$ | "n out": outputs of an FC layer |
| $\mathbf{W}$ | "W": weight matrix |
| $\mathbf{b}$ | "b": bias vector |
| $\mathbf{x}$ | "x": input of an FC layer |
| $\mathbf{y}$ | "y": output of an FC layer |
| $z_i$ | "z i": score of output $i$ before activation |
| $\hat{y}_i$ | "y hat i": probability of class $i$ |

## What to remember

- Convolution: $(k \times k \times C_{in} + 1) \times C_{out}$. Image size, stride, and padding do not change it.
- $C_{in}$ is the channels of the layer's own input. In a plain chain, that is the number of filters of the convolution before it. It is the image's 3 only for the first layer on a colour image.
- Pooling, flatten, ReLU, softmax, dropout: 0 parameters.
- Fully connected: $n_{in} \times n_{out} + n_{out}$, one bias per output.
- The $+ 1$ in a parameter count is the bias. The $+ 1$ in the output-size formula is the first position.
- Whole network: shapes first, then each layer from its own input, then add. The first FC layer after a flatten usually holds most: 73 percent, 96 percent, 74 percent of VGG-16's 138 million.
- Extra input channel: only the first convolution changes. Larger image: only the first FC layer after a flatten.
- In a block: settle what each layer reads before counting.

## Test yourself

1. A convolution with 256 filters of 3 by 3, with biases, on $56 \times 56 \times 128$: how many parameters? Then: a first layer with 64 filters of 5 by 5 on a $224 \times 224 \times 3$ input?

2. Fill in every layer, with output shapes, weights and biases in separate columns: input $32 \times 32 \times 3$. Conv 6 filters of 5 by 5, no padding. Max pool 2. Conv 16 filters of 5 by 5, no padding. Max pool 2. Flatten. FC 120. FC 10. What is the total, and which layer holds the most?

3. What is wrong with this claim? "Doubling the side of the input image, from 32 to 64, doubles the parameters of every convolution layer and leaves the fully connected layers alone."

4. Parameters or not: (a) 3 by 3 convolution with padding 1, (b) 2 by 2 average pooling, (c) flatten, (d) ReLU after a convolution, (e) FC layer with 10 outputs, (f) softmax, (g) dropout.

5. Draw from memory an FC layer with 4 inputs and 3 outputs. Mark the biases. Count the parameters.

6. The [digit network](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/) $784 \to 256 \to 128 \to 10$ has 200,960 parameters in its first layer. What would a first layer of 256 filters of 3 by 3 on the same 28 by 28 grayscale digit cost?

7. Softmax of $(102, 101, 100.1)$? Of $(4, 2, 0.2)$? Can an output be exactly 0?

8. Working backwards: a 3 by 3 convolution with 32 filters and biases has 4,640 parameters. How many channels does it read?

9. Satellite images gain two channels, going from 3 to 5. The first layer has 16 filters of 5 by 5. What are the old and new counts, the increase in percent, and which other layers change?

10. A flattened row of 1,152 values, one hidden FC layer of $h$ neurons, then 10 outputs. What is the largest $h$ that keeps these two layers at or below 100,000 parameters?

11. $8 \times 8$ grayscale input. Conv 2 filters of 3 by 3, padding 1. Max pool 2. Conv 2 filters of 3 by 3, padding 1. Max pool 2. Global average pooling. FC to 2 outputs. What are the shapes and total parameter count?

> **Answers.**
>
> 1. $3 \times 3 \times 128 + 1 = 1{,}153$. Times 256: 295,168. The 56 and 224 play no part. Second: $5 \times 5 \times 3 + 1 = 76$. Times 64: 4,864.
>
> 2. Output sizes: $28 \times 28 \times 6$, $14 \times 14 \times 6$, $10 \times 10 \times 16$, $5 \times 5 \times 16$, 400, 120, 10. Weights / biases: conv 1: 450 / 6, conv 2: 2,400 / 16, FC 1 (from 400): 48,000 / 120, FC 2: 1,200 / 10. Per layer: 456, 2,416, 48,120, 1,210. Total: 52,202. FC 1 holds the most, about 92 percent.
>
> 3. Both halves are wrong. Convolution counts contain no height or width: they stay the same. The first FC layer after the flatten has a row that is four times as long (twice the height, twice the width, when each layer's side doubles as it does with same padding and halving pools). Its weights multiply by four; its biases stay the same. Later FC layers are unchanged.
>
> 4. (a) Yes: padding changes the output size, not the filter. (e) Yes. All others: no.
>
> 5. 12 lines, one weight each. One bias on each of the 3 output neurons. $4 \times 3 + 3 = 15$.
>
> 6. $(3 \times 3 \times 1 + 1) \times 256$ $= 2{,}560$ parameters, which is $200{,}960 / 2{,}560 = 78.5$ times fewer. The count does not depend on the 784 pixels.
>
> 7. $(102, 101, 100.1)$ is the same as $(2, 1, 0.1)$ because a constant factor $e^{100}$ cancels in the numerator and denominator: $(0.659, 0.242, 0.099)$. Doubled scores $(4, 2, 0.2)$: $(0.864, 0.117, 0.019)$, sharper. An output can never be exactly 0, since $e^z > 0$ for every finite $z$.
>
> 8. $4{,}640 / 32 = 145$ parameters per filter. Minus the bias: 144 weights. Divided by $3 \times 3 = 9$: 16 channels.
>
> 9. Old: $(5 \times 5 \times 3 + 1) \times 16$ $= 76 \times 16$ $= 1{,}216$. New: $(5 \times 5 \times 5 + 1) \times 16$ $= 126 \times 16$ $= 2{,}016$. Increase: $800 / 1{,}216 \approx 65.8$ percent. No other layers change: the first layer still produces 16 maps of the same size.
>
> 10. The two FC layers together have $(1{,}152 + 1)h + (h + 1) \times 10$ $= 1{,}163h + 10$ parameters. Setting $1{,}163h + 10 \le 100{,}000$ gives $h \le 85.97$, so $h = 85$. Exact count: 98,865. With $h = 86$: 100,028, which is 28 too many.
>
> 11. Sides: 8, 4, 4, 2 wide, then global average pooling gives 2 numbers. Conv 1: $(9 \times 1 + 1) \times 2 = 20$. Conv 2: $(9 \times 2 + 1) \times 2 = 38$. FC: $2 \times 2 + 2 = 6$. Total: 64.

## Figures

```html figure=rules
<svg viewBox="0 0 300 242" role="img" aria-label="Six stages of a CNN from top to bottom, joined by arrows: convolution, ReLU, max pooling, flatten, fully connected, softmax. Beside each, what it learns. Convolution, highlighted: k times k times C in, plus 1, times C out. ReLU: 0. Max pooling: 0. Flatten: 0. Fully connected, highlighted: n in times n out plus n out. Softmax: 0.">
  <style>.rules-learn { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="rules-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="rules-learn" id="rules-b0" x="8.5" y="8.5" width="112" height="26" rx="4"/>
  <text class="fig-text" x="64.5" y="25.5" text-anchor="middle">convolution</text>
  <text class="fig-text" x="132" y="18">(k x k x C_in + 1)</text>
  <text class="fig-text" x="132" y="32">x C_out</text>
  <rect class="fig-box" id="rules-b1" x="8.5" y="48.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="65.5" text-anchor="middle">ReLU</text>
  <text class="fig-note" x="132" y="65.5">0</text>
  <rect class="fig-box" id="rules-b2" x="8.5" y="88.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="105.5" text-anchor="middle">max pooling</text>
  <text class="fig-note" x="132" y="105.5">0</text>
  <rect class="fig-box" id="rules-b3" x="8.5" y="128.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="145.5" text-anchor="middle">flatten</text>
  <text class="fig-note" x="132" y="145.5">0</text>
  <rect class="rules-learn" id="rules-b4" x="8.5" y="168.5" width="112" height="26" rx="4"/>
  <text class="fig-text" x="64.5" y="185.5" text-anchor="middle">fully connected</text>
  <text class="fig-text" x="132" y="185.5">n_in x n_out + n_out</text>
  <rect class="fig-box" id="rules-b5" x="8.5" y="208.5" width="112" height="26" rx="4"/>
  <text class="fig-note" x="64.5" y="225.5" text-anchor="middle">softmax</text>
  <text class="fig-note" x="132" y="225.5">0</text>
  <path class="fig-line" d="M64.5 34.5 L64.5 48.5" marker-end="url(#rules-arrow)" data-to="rules-b1"/>
  <path class="fig-line" d="M64.5 74.5 L64.5 88.5" marker-end="url(#rules-arrow)" data-to="rules-b2"/>
  <path class="fig-line" d="M64.5 114.5 L64.5 128.5" marker-end="url(#rules-arrow)" data-to="rules-b3"/>
  <path class="fig-line" d="M64.5 154.5 L64.5 168.5" marker-end="url(#rules-arrow)" data-to="rules-b4"/>
  <path class="fig-line" d="M64.5 194.5 L64.5 208.5" marker-end="url(#rules-arrow)" data-to="rules-b5"/>
</svg>
```

```html figure=fc
<svg viewBox="0 0 300 184" role="img" aria-label="A fully connected layer drawn left to right. Three input nodes hold 2, -1 and 3. Two output nodes, highlighted, hold 1.6 and -0.6. Every input is joined to every output by a line, 6 lines in all. Above the first output its bias, 0.1; below the second its bias, -0.2. Beside the outputs, ReLU gives 1.6 and 0.">
  <style>.fc-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .fc-out { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .fc-wire { fill: none; stroke: var(--muted); stroke-width: 1; }</style>
  <path class="fc-wire" d="M40 42 L170 64 M40 42 L170 110 M40 87 L170 64 M40 87 L170 110 M40 132 L170 64 M40 132 L170 110"/>
  <circle class="fc-node" cx="40" cy="42" r="15"/>
  <circle class="fc-node" cx="40" cy="87" r="15"/>
  <circle class="fc-node" cx="40" cy="132" r="15"/>
  <text class="fig-text" x="40" y="46" text-anchor="middle">2</text>
  <text class="fig-text" x="40" y="91" text-anchor="middle">-1</text>
  <text class="fig-text" x="40" y="136" text-anchor="middle">3</text>
  <circle class="fc-out" cx="170" cy="64" r="18"/>
  <circle class="fc-out" cx="170" cy="110" r="18"/>
  <text class="fig-text" x="170" y="68" text-anchor="middle">1.6</text>
  <text class="fig-text" x="170" y="114" text-anchor="middle">-0.6</text>
  <text class="fig-note" x="170" y="38" text-anchor="middle">b = 0.1</text>
  <text class="fig-note" x="170" y="144" text-anchor="middle">b = -0.2</text>
  <text class="fig-note" x="200" y="68">ReLU: 1.6</text>
  <text class="fig-note" x="200" y="114">ReLU: 0</text>
  <text class="fig-note" x="40" y="172" text-anchor="middle">inputs</text>
  <text class="fig-text" x="105" y="172" text-anchor="middle">6 weights</text>
  <text class="fig-note" x="170" y="172" text-anchor="middle">outputs</text>
</svg>
```

```html figure=layer
<svg viewBox="0 0 300 136" role="img" aria-label="A 64 by 64 by 3 input, a stack of three squares, flows through one filter of 3 by 3 by 3, drawn enlarged and highlighted, which has 28 parameters. There are 10 such filters, 280 parameters in all, and they give an output of 62 by 62 by 10, a stack of ten squares.">
  <style>.layer-sq { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .layer-f { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="layer-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="layer-sq" x="14.5" y="14.5" width="56" height="56"/>
  <rect class="layer-sq" x="11.5" y="17.5" width="56" height="56"/>
  <rect class="layer-sq" x="8.5" y="20.5" width="56" height="56"/>
  <text class="fig-note" x="39" y="98" text-anchor="middle">64 x 64 x 3</text>
  <text class="fig-note" x="39" y="114" text-anchor="middle">input</text>
  <rect class="layer-f" x="128.5" y="30.5" width="18" height="18"/>
  <rect class="layer-f" x="125.5" y="33.5" width="18" height="18"/>
  <rect class="layer-f" x="122.5" y="36.5" width="18" height="18"/>
  <text class="fig-note" x="134" y="76" text-anchor="middle">3 x 3 x 3</text>
  <text class="fig-text" x="134" y="92" text-anchor="middle">28 parameters</text>
  <text class="fig-note" x="134" y="108" text-anchor="middle">x 10 filters</text>
  <text class="fig-text" x="134" y="124" text-anchor="middle">= 280</text>
  <rect class="layer-sq" x="236.5" y="20.5" width="54" height="54"/>
  <rect class="layer-sq" x="234.5" y="22.5" width="54" height="54"/>
  <rect class="layer-sq" x="232.5" y="24.5" width="54" height="54"/>
  <rect class="layer-sq" x="230.5" y="26.5" width="54" height="54"/>
  <rect class="layer-sq" x="228.5" y="28.5" width="54" height="54"/>
  <rect class="layer-sq" x="226.5" y="30.5" width="54" height="54"/>
  <rect class="layer-sq" x="224.5" y="32.5" width="54" height="54"/>
  <rect class="layer-sq" x="222.5" y="34.5" width="54" height="54"/>
  <rect class="layer-sq" x="220.5" y="36.5" width="54" height="54"/>
  <rect class="layer-sq" x="218.5" y="38.5" width="54" height="54"/>
  <text class="fig-note" x="292" y="112" text-anchor="end">62 x 62 x 10</text>
  <text class="fig-note" x="292" y="128" text-anchor="end">output</text>
  <path class="fig-line" d="M76 45 L121.5 45" marker-end="url(#layer-arrow)"/>
  <path class="fig-line" d="M154 56 L217.5 56" marker-end="url(#layer-arrow)"/>
</svg>
```

```html figure=ratio
<svg viewBox="0 0 300 116" role="img" aria-label="Two horizontal bars on one linear scale. The fully connected layer on 28 by 28 by 64 with 128 outputs: 6,422,656 parameters, a bar across the whole width. The convolution of 128 filters of 5 by 5 on the same input: 204,928 parameters, a highlighted sliver about a thirty-first as long.">
  <style>.ratio-fc { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .ratio-conv { fill: var(--accent); stroke: var(--accent); stroke-width: 1; } .ratio-fill { stroke: none; } .ratio-edge { fill: none; }</style>
  <text class="fig-note" x="8" y="20">fully connected: 6,422,656</text>
  <rect class="ratio-fc ratio-fill" x="8.5" y="28.5" width="280" height="20" data-value="6422656" data-dim="w"/><rect class="ratio-fc ratio-edge" x="8.5" y="28.5" width="280" height="20"/>
  <text class="fig-text" x="8" y="76">convolution: 204,928</text>
  <rect class="ratio-conv ratio-fill" x="8.5" y="84.5" width="8.93" height="20" data-value="204928" data-dim="w"/><rect class="ratio-conv ratio-edge" x="8.5" y="84.5" width="8.93" height="20"/>
  <text class="fig-text" x="26" y="99">about 31 times fewer</text>
</svg>
```

```html figure=ledger
<svg viewBox="0 0 300 278" role="img" aria-label="The small CNN as seven rows, each with the layer, its output shape and a bar for its parameters on one scale. Input, 32 by 32 by 3. Convolution 5 by 5 with 16 filters, 28 by 28 by 16, 1,216. Max pool, 14 by 14 by 16, 0. Convolution 3 by 3 with 32 filters and padding 1, 14 by 14 by 32, 4,640. Max pool, 7 by 7 by 32, 0. Flatten, 1,568, 0. Fully connected, 10 outputs, 15,690, about 73 percent of the total, highlighted.">
  <style>.ledger-bar { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .ledger-big { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .ledger-fill { stroke: none; } .ledger-edge { fill: none; }</style>
  <text class="fig-note" x="8" y="20">input</text>
  <text class="fig-note" x="292" y="20" text-anchor="end">32 x 32 x 3</text>
  <text class="fig-note" x="8" y="58">conv 5x5, 16 filters</text>
  <text class="fig-note" x="292" y="58" text-anchor="end">28 x 28 x 16</text>
  <rect class="ledger-bar ledger-fill" x="8.5" y="64.5" width="14.73" height="12" data-value="1216" data-dim="w"/><rect class="ledger-bar ledger-edge" x="8.5" y="64.5" width="14.73" height="12"/>
  <text class="fig-note" x="29" y="75">1,216</text>
  <text class="fig-note" x="8" y="96">max pool 2x2</text>
  <text class="fig-note" x="292" y="96" text-anchor="end">14 x 14 x 16</text>
  <text class="fig-note" x="8" y="113">0</text>
  <text class="fig-note" x="8" y="134">conv 3x3, 32, pad 1</text>
  <text class="fig-note" x="292" y="134" text-anchor="end">14 x 14 x 32</text>
  <rect class="ledger-bar ledger-fill" x="8.5" y="140.5" width="56.19" height="12" data-value="4640" data-dim="w"/><rect class="ledger-bar ledger-edge" x="8.5" y="140.5" width="56.19" height="12"/>
  <text class="fig-note" x="71" y="151">4,640</text>
  <text class="fig-note" x="8" y="172">max pool 2x2</text>
  <text class="fig-note" x="292" y="172" text-anchor="end">7 x 7 x 32</text>
  <text class="fig-note" x="8" y="189">0</text>
  <text class="fig-note" x="8" y="210">flatten</text>
  <text class="fig-note" x="292" y="210" text-anchor="end">1,568</text>
  <text class="fig-note" x="8" y="227">0</text>
  <text class="fig-text" x="8" y="248">fully connected</text>
  <text class="fig-note" x="292" y="248" text-anchor="end">10</text>
  <rect class="ledger-big ledger-fill" x="8.5" y="254.5" width="190" height="12" data-value="15690" data-dim="w"/><rect class="ledger-big ledger-edge" x="8.5" y="254.5" width="190" height="12"/>
  <text class="fig-text" x="205" y="265">15,690 (73%)</text>
</svg>
```

```html figure=flat
<svg viewBox="0 0 300 186" role="img" aria-label="On the left, a stack of 7 maps of 3 by 3. An arrow marked flatten leads to a column of cells standing for the 63 values of the row. Every cell is joined to every one of 10 output nodes, highlighted, 630 weights in all, and each output has one bias, 10 biases in all.">
  <style>.flat-sq { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .flat-cell { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .flat-out { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .flat-wire { fill: none; stroke: var(--muted); stroke-opacity: 0.6; stroke-width: 0.75; }</style>
  <defs><marker id="flat-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="flat-sq" x="26.5" y="66.5" width="30" height="30"/>
  <rect class="flat-sq" x="23.5" y="69.5" width="30" height="30"/>
  <rect class="flat-sq" x="20.5" y="72.5" width="30" height="30"/>
  <rect class="flat-sq" x="17.5" y="75.5" width="30" height="30"/>
  <rect class="flat-sq" x="14.5" y="78.5" width="30" height="30"/>
  <rect class="flat-sq" x="11.5" y="81.5" width="30" height="30"/>
  <rect class="flat-sq" x="8.5" y="84.5" width="30" height="30"/>
  <text class="fig-note" x="34" y="134" text-anchor="middle">3 x 3 x 7</text>
  <path class="fig-line" d="M62 92 L104 92" marker-end="url(#flat-arrow)"/>
  <text class="fig-note" x="80" y="82" text-anchor="middle">flatten</text>
  <path class="flat-wire" d="M118 37 L208 22.5 M118 37 L208 37.5 M118 37 L208 52.5 M118 37 L208 67.5 M118 37 L208 82.5 M118 37 L208 97.5 M118 37 L208 112.5 M118 37 L208 127.5 M118 37 L208 142.5 M118 37 L208 157.5 M118 57 L208 22.5 M118 57 L208 37.5 M118 57 L208 52.5 M118 57 L208 67.5 M118 57 L208 82.5 M118 57 L208 97.5 M118 57 L208 112.5 M118 57 L208 127.5 M118 57 L208 142.5 M118 57 L208 157.5 M118 77 L208 22.5 M118 77 L208 37.5 M118 77 L208 52.5 M118 77 L208 67.5 M118 77 L208 82.5 M118 77 L208 97.5 M118 77 L208 112.5 M118 77 L208 127.5 M118 77 L208 142.5 M118 77 L208 157.5 M118 97 L208 22.5 M118 97 L208 37.5 M118 97 L208 52.5 M118 97 L208 67.5 M118 97 L208 82.5 M118 97 L208 97.5 M118 97 L208 112.5 M118 97 L208 127.5 M118 97 L208 142.5 M118 97 L208 157.5 M118 117 L208 22.5 M118 117 L208 37.5 M118 117 L208 52.5 M118 117 L208 67.5 M118 117 L208 82.5 M118 117 L208 97.5 M118 117 L208 112.5 M118 117 L208 127.5 M118 117 L208 142.5 M118 117 L208 157.5 M118 137 L208 22.5 M118 137 L208 37.5 M118 137 L208 52.5 M118 137 L208 67.5 M118 137 L208 82.5 M118 137 L208 97.5 M118 137 L208 112.5 M118 137 L208 127.5 M118 137 L208 142.5 M118 137 L208 157.5 M118 157 L208 22.5 M118 157 L208 37.5 M118 157 L208 52.5 M118 157 L208 67.5 M118 157 L208 82.5 M118 157 L208 97.5 M118 157 L208 112.5 M118 157 L208 127.5 M118 157 L208 142.5 M118 157 L208 157.5"/>
  <rect class="flat-cell" x="104.5" y="30.5" width="14" height="14"/>
  <rect class="flat-cell" x="104.5" y="50.5" width="14" height="14"/>
  <rect class="flat-cell" x="104.5" y="70.5" width="14" height="14"/>
  <rect class="flat-cell" x="104.5" y="90.5" width="14" height="14"/>
  <rect class="flat-cell" x="104.5" y="110.5" width="14" height="14"/>
  <rect class="flat-cell" x="104.5" y="130.5" width="14" height="14"/>
  <rect class="flat-cell" x="104.5" y="150.5" width="14" height="14"/>
  <circle class="flat-out" cx="214" cy="22.5" r="6"/>
  <circle class="flat-out" cx="214" cy="37.5" r="6"/>
  <circle class="flat-out" cx="214" cy="52.5" r="6"/>
  <circle class="flat-out" cx="214" cy="67.5" r="6"/>
  <circle class="flat-out" cx="214" cy="82.5" r="6"/>
  <circle class="flat-out" cx="214" cy="97.5" r="6"/>
  <circle class="flat-out" cx="214" cy="112.5" r="6"/>
  <circle class="flat-out" cx="214" cy="127.5" r="6"/>
  <circle class="flat-out" cx="214" cy="142.5" r="6"/>
  <circle class="flat-out" cx="214" cy="157.5" r="6"/>
  <text class="fig-text" x="163" y="14" text-anchor="middle">630 weights</text>
  <text class="fig-text" x="228" y="96">10 biases</text>
  <text class="fig-note" x="111" y="178" text-anchor="middle">63 values</text>
  <text class="fig-note" x="214" y="178" text-anchor="middle">10 outputs</text>
</svg>
```

```html figure=share
<svg viewBox="0 0 300 204" role="img" aria-label="Three networks, each drawn as one bar of the same length split into two parts. The small CNN, 21,546 parameters: convolutions 27 percent, fully connected 73 percent. The four-layer CNN, 545,098: convolutions 4 percent, fully connected 96 percent. VGG-16, 138,357,544: convolutions 11 percent, fully connected 89 percent. The fully connected parts are highlighted.">
  <style>.share-conv { fill: var(--surface); stroke: var(--muted); stroke-width: 1; } .share-fc { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; } .share-fill { stroke: none; } .share-edge { fill: none; }</style>
  <text class="fig-note" x="8" y="20">small CNN: 21,546</text>
  <rect class="share-conv share-fill" x="8.5" y="26.5" width="77.19" height="18" data-value="27.2" data-dim="w"/><rect class="share-conv share-edge" x="8.5" y="26.5" width="77.19" height="18"/>
  <rect class="share-fc share-fill" x="85.69" y="26.5" width="206.81" height="18" data-value="72.8" data-dim="w"/><rect class="share-fc share-edge" x="85.69" y="26.5" width="206.81" height="18"/>
  <text class="fig-note" x="8" y="60">conv 27%</text>
  <text class="fig-text" x="292" y="60" text-anchor="end">fully connected 73%</text>
  <text class="fig-note" x="8" y="88">four-layer CNN: 545,098</text>
  <rect class="share-conv share-fill" x="8.5" y="94.5" width="10.11" height="18" data-value="3.56" data-dim="w"/><rect class="share-conv share-edge" x="8.5" y="94.5" width="10.11" height="18"/>
  <rect class="share-fc share-fill" x="18.61" y="94.5" width="273.89" height="18" data-value="96.44" data-dim="w"/><rect class="share-fc share-edge" x="18.61" y="94.5" width="273.89" height="18"/>
  <text class="fig-note" x="8" y="128">conv 4%</text>
  <text class="fig-text" x="292" y="128" text-anchor="end">fully connected 96%</text>
  <text class="fig-note" x="8" y="156">VGG-16: 138,357,544</text>
  <rect class="share-conv share-fill" x="8.5" y="162.5" width="30.20" height="18" data-value="10.64" data-dim="w"/><rect class="share-conv share-edge" x="8.5" y="162.5" width="30.20" height="18"/>
  <rect class="share-fc share-fill" x="38.70" y="162.5" width="253.80" height="18" data-value="89.36" data-dim="w"/><rect class="share-fc share-edge" x="38.70" y="162.5" width="253.80" height="18"/>
  <text class="fig-note" x="8" y="196">conv 11%</text>
  <text class="fig-text" x="292" y="196" text-anchor="end">fully connected 89%</text>
</svg>
```

```html figure=wiring
<svg viewBox="0 0 300 258" role="img" aria-label="Three ways to join the same five convolution layers. First, one after another: input, 1x1, 3x3, 3x3, 5x5, 5x5 in a row, 35,896 parameters. Second, all read the 1x1: the input feeds the 1x1, and the 1x1 feeds both 3x3 and both 5x5 layers side by side, 21,256 parameters. Third, all read the input: the input feeds all five layers side by side, 1,456 parameters.">
  <style>.wiring-hi { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="wiring-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-note" x="8" y="18">one after another</text>
  <text class="fig-text" x="292" y="18" text-anchor="end">35,896 parameters</text>
  <rect class="fig-box" id="wiring-a0" x="8.5" y="30.5" width="44" height="22" rx="4"/>
  <text class="fig-text" x="30.5" y="45.5" text-anchor="middle">input</text>
  <rect class="wiring-hi" id="wiring-a1" x="67.5" y="30.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="84" y="45.5" text-anchor="middle">1x1</text>
  <path class="fig-line" d="M52.5 41.5 L67.5 41.5" marker-end="url(#wiring-arrow)" data-to="wiring-a1"/>
  <rect class="wiring-hi" id="wiring-a2" x="115.5" y="30.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="132" y="45.5" text-anchor="middle">3x3</text>
  <path class="fig-line" d="M100.5 41.5 L115.5 41.5" marker-end="url(#wiring-arrow)" data-to="wiring-a2"/>
  <rect class="wiring-hi" id="wiring-a3" x="163.5" y="30.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="180" y="45.5" text-anchor="middle">3x3</text>
  <path class="fig-line" d="M148.5 41.5 L163.5 41.5" marker-end="url(#wiring-arrow)" data-to="wiring-a3"/>
  <rect class="wiring-hi" id="wiring-a4" x="211.5" y="30.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="228" y="45.5" text-anchor="middle">5x5</text>
  <path class="fig-line" d="M196.5 41.5 L211.5 41.5" marker-end="url(#wiring-arrow)" data-to="wiring-a4"/>
  <rect class="wiring-hi" id="wiring-a5" x="259.5" y="30.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="276" y="45.5" text-anchor="middle">5x5</text>
  <path class="fig-line" d="M244.5 41.5 L259.5 41.5" marker-end="url(#wiring-arrow)" data-to="wiring-a5"/>
  <text class="fig-note" x="8" y="86">all read the 1x1</text>
  <text class="fig-note" x="164" y="86">all read the input</text>
  <rect class="fig-box" id="wiring-bin" x="8.5" y="156.5" width="44" height="22" rx="4"/>
  <text class="fig-text" x="30.5" y="171.5" text-anchor="middle">input</text>
  <rect class="wiring-hi" id="wiring-b1" x="67.5" y="156.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="84" y="171.5" text-anchor="middle">1x1</text>
  <path class="fig-line" d="M52.5 167.5 L67.5 167.5" marker-end="url(#wiring-arrow)" data-to="wiring-b1"/>
  <rect class="wiring-hi" id="wiring-c0" x="119.5" y="114.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="136" y="129.5" text-anchor="middle">3x3</text>
  <path class="fig-line" d="M100.5 167.5 L119.5 125.5" marker-end="url(#wiring-arrow)" data-to="wiring-c0"/>
  <rect class="wiring-hi" id="wiring-c1" x="119.5" y="142.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="136" y="157.5" text-anchor="middle">3x3</text>
  <path class="fig-line" d="M100.5 167.5 L119.5 153.5" marker-end="url(#wiring-arrow)" data-to="wiring-c1"/>
  <rect class="wiring-hi" id="wiring-c2" x="119.5" y="170.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="136" y="185.5" text-anchor="middle">5x5</text>
  <path class="fig-line" d="M100.5 167.5 L119.5 181.5" marker-end="url(#wiring-arrow)" data-to="wiring-c2"/>
  <rect class="wiring-hi" id="wiring-c3" x="119.5" y="198.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="136" y="213.5" text-anchor="middle">5x5</text>
  <path class="fig-line" d="M100.5 167.5 L119.5 209.5" marker-end="url(#wiring-arrow)" data-to="wiring-c3"/>
  <rect class="fig-box" id="wiring-din" x="164.5" y="156.5" width="44" height="22" rx="4"/>
  <text class="fig-text" x="186.5" y="171.5" text-anchor="middle">input</text>
  <rect class="wiring-hi" id="wiring-e0" x="258.5" y="100.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="275" y="115.5" text-anchor="middle">1x1</text>
  <path class="fig-line" d="M208.5 167.5 L258.5 111.5" marker-end="url(#wiring-arrow)" data-to="wiring-e0"/>
  <rect class="wiring-hi" id="wiring-e1" x="258.5" y="128.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="275" y="143.5" text-anchor="middle">3x3</text>
  <path class="fig-line" d="M208.5 167.5 L258.5 139.5" marker-end="url(#wiring-arrow)" data-to="wiring-e1"/>
  <rect class="wiring-hi" id="wiring-e2" x="258.5" y="156.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="275" y="171.5" text-anchor="middle">3x3</text>
  <path class="fig-line" d="M208.5 167.5 L258.5 167.5" marker-end="url(#wiring-arrow)" data-to="wiring-e2"/>
  <rect class="wiring-hi" id="wiring-e3" x="258.5" y="184.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="275" y="199.5" text-anchor="middle">5x5</text>
  <path class="fig-line" d="M208.5 167.5 L258.5 195.5" marker-end="url(#wiring-arrow)" data-to="wiring-e3"/>
  <rect class="wiring-hi" id="wiring-e4" x="258.5" y="212.5" width="33" height="22" rx="4"/>
  <text class="fig-text" x="275" y="227.5" text-anchor="middle">5x5</text>
  <path class="fig-line" d="M208.5 167.5 L258.5 223.5" marker-end="url(#wiring-arrow)" data-to="wiring-e4"/>
  <text class="fig-text" x="8" y="250">21,256 parameters</text>
  <text class="fig-text" x="164" y="250">1,456 parameters</text>
</svg>
```
