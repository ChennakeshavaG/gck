---
title: "Residual connections, and the CNNs everyone builds on"
date: 2026-12-20
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
description: "LeNet to VGG shared one pipeline, deeper each time. Then extra layers made training worse. ResNet's shortcut, which adds a block's input to its output, lets 50 to 152 layers train. A new image model usually starts from one of these designs."
---

The parts of a convolutional neural network are already in place: [convolution, ReLU, and pooling](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/), [stride and padding](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/), [1 by 1 convolution](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/), and the [fully connected end](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/). This post is about a few published networks that put them together, from 1998 to 2015, each copied by later designs. They got deeper and deeper. Then a problem appeared: adding layers to a plain stack (layers one after another, no shortcuts) began to make training worse, not better. The solution was the residual connection, a shortcut that adds a block's input to its output. It is in most deep networks since.

## Six networks, 1998 to 2015

When counting depth here, a "layer" means one with learnable weights: a convolution or a fully connected layer. Pooling has no weights and is not counted.

```figure
timeline
Six networks by year, with bars for depth and parameter counts beside them.
```

| Network | Known for |
|---|---|
| LeNet-5, 1998 | handwritten digits |
| AlexNet, 2012 | made CNNs the standard method for photos |
| VGG-16, 2014 | only 3 by 3 kernels |
| GoogLeNet, 2014 | [Inception modules](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/#the-inception-module): parallel branches of different kernel sizes |
| ResNet-50 and ResNet-152, 2015 | residual connections |

AlexNet, GoogLeNet, and ResNet each won the image classification challenge on [ImageNet](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/) (a large labelled photo collection) in its year. VGG came second in classification in 2014.

Parameter count does not follow depth. VGG-16 has 138 million parameters and GoogLeNet about 5 million, even though GoogLeNet is deeper. Most of VGG's parameters sit in its [large fully connected end](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/#where-the-parameters-live). GoogLeNet uses only one small fully connected layer, and its channels are squeezed by [1 by 1 convolutions](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/) before the costly layers. ResNet-152 is three times as deep as ResNet-50, but has only about 2.4 times the parameters.

The 5 million figure for GoogLeNet is the paper's own claim, 12 times fewer than AlexNet. The layer table in the same paper adds up to about 6.8 million, and the GoogLeNet in PyTorch's model library has 6.6 million.

## LeNet, AlexNet, VGG: one pipeline

```figure
families
Every layer of the three networks in order, with tall boxes for convolutions, short boxes for pooling, and circles for fully connected layers.
```

All three share the same shape: [convolution and pooling repeated, flatten, three fully connected layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/), the last with one output per class. What changes from one to the next is the input size, the number of convolutions between poolings, and the kernel sizes.

### LeNet-5, layer by layer

LeNet-5 is the best-known early CNN. It classifies handwritten digits 0 to 9 and was used to read amounts on bank cheques. It was tested on MNIST, a standard set of handwritten digit images in grayscale.

The 5 in the name is a version number: LeNet-1 and LeNet-4 came earlier. By coincidence, it also has five layers with weights.

The input is $32 \times 32$, one channel. Its activations are tanh-like (from the sigmoid family, not [ReLU](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/)). Its pooling is average pooling, called subsampling at the time. The network continues the [colour CNN seen before](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/), here in grayscale and with one more fully connected layer. Every convolution is $5 \times 5$, stride 1, no padding. Every pooling is $2 \times 2$, stride 2. The [output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/) and [parameter-counting rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/) give the shapes in this table, where FC means fully connected.

| Layer | Output |
|---|---|
| input | $32 \times 32 \times 1$ |
| conv, 6 filters | $28 \times 28 \times 6$ |
| pool | $14 \times 14 \times 6$ |
| conv, 16 filters | $10 \times 10 \times 16$ |
| pool | $5 \times 5 \times 16$ |
| flatten | 400 |
| FC | 120 |
| FC | 84 |
| output | 10, one per digit |

The side lengths: $32 - 5 + 1 = 28$, halved to 14. Then $14 - 5 + 1 = 10$, halved to 5. Two convolutions and three fully connected layers: five layers with weights. Pooling and flatten have none, so these five hold all the parameters:

$$
\begin{aligned}
&\text{conv, 6 filters:} \\
&\quad (5 \cdot 5 \cdot 1 + 1) \cdot 6 = 156 \\
&\text{conv, 16 filters:} \\
&\quad (5 \cdot 5 \cdot 6 + 1) \cdot 16 = 2{,}416 \\
&\text{FC, 120:} \\
&\quad 400 \cdot 120 + 120 = 48{,}120 \\
&\text{FC, 84:} \\
&\quad 120 \cdot 84 + 84 = 10{,}164 \\
&\text{output, 10:} \\
&\quad 84 \cdot 10 + 10 = 850
\end{aligned}
$$

The total is 61,706.

<details class="answers">
<summary>Deeper: how the 1998 network differed</summary>

The table shows the modern form. The 1998 network had the same shapes with small differences inside, about 60,000 parameters total. Its second convolution's filters each read only some of the 6 maps, not all. Each subsampling layer had a learnable weight and bias per map. The output layer compared distances instead of using softmax.

</details>

### AlexNet: bigger, with ReLU

AlexNet is the same pipeline scaled up: colour photos $227 \times 227$, 1,000 classes. Five convolutions, three fully connected layers, eight layers with weights.

The changes it brought to large image networks:

- **ReLU** in place of sigmoid and tanh. It trains faster in deep networks because its slope is 1 wherever the input is positive, so active nodes do not shrink the gradient the way a sigmoid does ([why ReLU helps](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/#why-relu-helps)).
- **Dropout**, random nodes switched off at each training step, in the first two fully connected layers. A regularizer covered in the post on [inference and generalising](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/). Later VGG and GoogLeNet use it; ResNet does not.
- **[Data augmentation](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/)**: creating more training images from the ones available, by flipping, cropping, and shifting colours a little.
- **Training on two GPUs**, graphics cards that do many multiplications at once.
- **Local response normalization**: rescaling across neighbouring channels. VGG found no gain from it, and it was later dropped.

ReLU, data augmentation, and GPUs are still standard.

AlexNet's top-5 error on ImageNet's 2012 test set was 15.3%, against 26.2% for the second-best entry. [Top-5 error](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/#top-k-accuracy) is the share of test photos whose true class is not among the model's five highest scores (one minus top-5 accuracy). The 15.3% is an average over seven networks. A single network alone scored 18.2% on the validation photos.

| Layer and setting | Output |
|---|---|
| conv 1<br>96, $11 \times 11$, stride 4 | $55 \times 55 \times 96$ |
| pool<br>$3 \times 3$, stride 2 | $27 \times 27 \times 96$ |
| conv 2<br>256, $5 \times 5$, same pad | $27 \times 27 \times 256$ |
| pool<br>$3 \times 3$, stride 2 | $13 \times 13 \times 256$ |
| conv 3<br>384, $3 \times 3$, same | $13 \times 13 \times 384$ |
| conv 4<br>384, $3 \times 3$, same | $13 \times 13 \times 384$ |
| conv 5<br>256, $3 \times 3$, same | $13 \times 13 \times 256$ |
| pool<br>$3 \times 3$, stride 2 | $6 \times 6 \times 256$ |
| FC, three layers<br>4,096, 4,096, 1,000 | softmax over 1,000 classes |

The sizes, with no padding in conv 1 and the pools: $(227 - 11)/4 + 1 = 55$. $(55 - 3)/2 + 1 = 27$. $(27 - 3)/2 + 1 = 13$. $(13 - 3)/2 + 1 = 6$. Flattened: $6 \times 6 \times 256 = 9{,}216$.

The input is often given as $224 \times 224$, as in the original paper. Using 227 makes the first layer's arithmetic come out to a whole number.

The pools use [overlapping pooling](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/): window 3, step 2.

The layers listed above have 62,378,344 parameters. Of those, 58,631,144 (94%) belong to the three fully connected layers.

<details class="answers">
<summary>Deeper: where the usual 60 million comes from</summary>

The original design split three of the convolutions (2, 4, 5) into two halves, one per GPU, bringing the total to 60,965,224, about 61 million. It is usually quoted as 60 million.

</details>

### VGG: only 3 by 3 kernels

VGG has a uniform design. Every convolution is $3 \times 3$, stride 1, same padding ($p = 1$), which keeps height and width unchanged. Every pooling is $2 \times 2$ max, stride 2, which halves them.

VGG-16 has 13 convolutions arranged in five groups, followed by 3 fully connected layers. The input is $224 \times 224 \times 3$.

| Group | After pooling |
|---|---|
| 1: 2 of 64 filters | $112 \times 112 \times 64$ |
| 2: 2 of 128 filters | $56 \times 56 \times 128$ |
| 3: 3 of 256 filters | $28 \times 28 \times 256$ |
| 4: 3 of 512 filters | $14 \times 14 \times 512$ |
| 5: 3 of 512 filters | $7 \times 7 \times 512$ |

The end: fully connected layers of 4,096, 4,096, and 1,000 outputs.

Why only $3 \times 3$? Two in a row see the same $5 \times 5$ patch as a single $5 \times 5$ layer, with [28% fewer weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/#why-stack-small-kernels) when all channel counts are equal, and one more ReLU in between.

VGG-16 has [138 million parameters](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/#where-the-parameters-live), about 89% in the fully connected end.

VGG-19 adds one more convolution in each of the last three groups, reaching 144 million parameters.

## The depth problem

Going from 8 layers to 16 brought accuracy. But adding more layers to a plain stack does not keep helping.

```figure
degrade
Training error against training steps for a plain 20-layer and a plain 56-layer network. The deeper network ends with higher training error. The curves show the shape of the result, not measured values.
```

This was shown in the ResNet paper, both times with plain stacks:

- On CIFAR-10 (60,000 small photos, $32 \times 32$, 10 classes), a 56-layer network ended with higher training error than a 20-layer one, and higher test error too.
- On ImageNet, 34 layers had higher training error than 18.

This is called **degradation**: past some depth, adding more layers to a plain network gives a higher training error. The term appeared in [the post on activation functions](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/#degradation-a-third-problem-of-very-deep-networks).

Degradation is not [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/). Overfitting means a low training error but a high error on new data. Here the training error itself is higher. The network is harder to optimise.

That is surprising. A solution exists for the deeper network: copy the 20 trained layers, and let the other 36 pass their input on unchanged, the identity $H(x) = x$. That would make the deeper network at least as good as the shallow one on the training data. But training does not find that solution. The likely reason is that it is hard for a stack of convolutions and ReLUs, starting from random weights, to learn to output exactly their input.

## The residual block

```figure
block
A plain block with output H(x) next to a residual block where the layers give F(x), a shortcut adds x, and the output is F(x) plus x.
```

A **residual block** is a few layers whose input is also carried around them and added to their output:

$$
y = F(x) + x
$$

Here $x$ is the block's input (a stack of feature maps), $F(x)$ is what the block's layers compute, and $y$ is the output. The addition is value by value, so $y$ must have the same shape as $x$.

The path carrying $x$ around the layers is called the **identity shortcut**: it has no weights. The shortcut together with the addition is called a **residual connection** (also **skip connection**).

Suppose $H(x)$ is the mapping the block should compute. A plain block learns $H(x)$ directly. A residual block computes $H(x) = F(x) + x$, so its layers learn only the difference:

$$
F(x) = H(x) - x
$$

This difference is called the **residual**: what is left of the wanted output after taking the input away. The word is used in the same sense as the [residual of a regression line](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/#residuals).

If the best thing a block can do is pass its input on unchanged, its layers need to learn $F(x) = 0$, which they can reach by moving weights towards zero. That is much easier than building the identity mapping from convolutions and ReLUs. So an extra block can cost little: if it learns to do nothing, the deeper network simply behaves like the shallower one.

In code, a plain block is `y = f(x)`. A residual block is `y = x.plus(f(x))`: the function `f` describes only the change.

The **basic block**, used in ResNet-18 and ResNet-34, contains two $3 \times 3$ convolutions (64 filters each in the first stage). The order inside the block is: convolution, [batch normalization](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/) (which rescales the values of each mini-batch to a steady mean and spread), ReLU, convolution, batch normalization, add $x$, ReLU.

<details class="answers">
<summary>Deeper: how F reaches zero with batch normalization</summary>

Batch normalization also learns a scale and a shift of its own. With that, the block's $F$ becomes zero when the last batch normalization's scale and shift go to zero, since small convolution weights alone are rescaled back up.

</details>

### A residual block on three numbers

Take $x = [4, -2, 3]$, and suppose the block's layers give $F(x) = [1.5, 2, -1]$. Beside it, consider the case where $F$ has shrunk to zero: a block that does nothing.

What is $y$ in both cases?

| $F$ as given | $F = 0$ |
|---|---|
| $x$:<br>$[4, -2, 3]$ | $x$:<br>$[4, -2, 3]$ |
| $F(x)$:<br>$[1.5, 2, -1]$ | $F(x)$:<br>$[0, 0, 0]$ |
| $F(x) + x$:<br>$[5.5, 0, 2]$ | $F(x) + x$:<br>$[4, -2, 3]$ |
| $y$, after ReLU:<br>$[5.5, 0, 2]$ | $y$, after ReLU:<br>$[4, 0, 3]$ |

For the left column: $4 + 1.5 = 5.5$, $-2 + 2 = 0$, $3 - 1 = 2$. Nothing is negative, so the final ReLU changes nothing.

For the right column: the sum is $x$ itself, but the final ReLU turns $-2$ into 0, so $y$ is not exactly $x$. In an actual ResNet this does not arise: the input to every block already came out of a ReLU (and for the first block, a ReLU followed by max pooling), so it has no negative values. When all entries of $x$ are non-negative, $F = 0$ gives $y = x$ exactly.

## Why the shortcut helps the gradient

Backpropagation multiplies local slopes along the path from the loss to each weight. In a plain chain of 20 layers, if each has a slope of about 0.5, the share of the gradient that reaches layer 1 is:

$$
0.5^{20} = \frac{1}{1{,}048{,}576}
\approx 9.5 \times 10^{-7}
$$

About a millionth. This is the [vanishing gradient](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/): the early layers barely learn. An earlier post measured [gradients shrinking with depth](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/), and another [draws this same 0.5 over 20 layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/#when-gradients-grow-instead).

Now consider a residual block. The slope of a sum is the sum of the slopes, and the slope of $x$ by itself is 1. For one value, writing $y$ for the sum before the final ReLU:

$$
\frac{\partial y}{\partial x}
= 1 + \frac{\partial F}{\partial x}
$$

$$
\frac{\partial L}{\partial x}
= \frac{\partial L}{\partial y}
\!\left(1 + \frac{\partial F}{\partial x}\right)
$$

Here $L$ is the loss, $\partial L / \partial y$ is the gradient arriving at the block's output, and $\partial F / \partial x$ is the slope through the block's own layers. (For a stack of values, 1 becomes the identity matrix, but the idea is the same.)

The final ReLU has slope 1 where the sum is positive, leaving the factor alone there, and slope 0 where the sum is negative, blocking the gradient there.

In a plain network, the factor at each layer is the slope alone. In a residual network, the factor at each block is $1 + (\text{slope of its layers})$. When the slope is small, the factor is near 1 instead of near 0.

Consider 20 blocks, each with a slope of 0.05 through its layers. The product of the factors is $1.05^{20} \approx 2.65$. If the slopes are $-0.05$, it is $0.95^{20} \approx 0.36$. Either way, the gradient stays a usable size.

Why 0.05 and not 0.5? A block that only makes a small change to $x$ has a small slope $\partial F / \partial x$. This was measured in the ResNet paper: layers of residual networks generally give smaller outputs than those of plain networks. If the slope were 0.5 per block, the product would grow: $1.5^{20} \approx 3{,}325$. So the shortcut prevents vanishing from small slopes; it does not prevent growth from large ones.

```figure
paths
Two residual blocks with four gradient paths (factors 1, a, b, and ab) compared to a plain chain with only one path (ab).
```

With two residual blocks whose layers have slopes $a$ and $b$, the total factor from output to input is:

$$
(1 + a)(1 + b)
= 1 + a + b + ab
$$

That is four terms, one for each path. The term 1 takes both shortcuts. The term $a$ goes through the first block's layers and the second shortcut. The term $b$ does the reverse. The term $ab$ goes through both blocks' layers. A plain chain has only the $ab$ path.

With 20 blocks, there are $2^{20} = 1{,}048{,}576$ paths, about a million. One of them takes every shortcut and has a factor of exactly 1, however small the individual slopes, as long as every shortcut is an identity and the final ReLUs are active. The other terms add to it or partly cancel it.

Three ways to see why residual networks train well:

1. There is a direct path for the gradient back to the early layers.
2. With $n$ blocks, the network has $2^n$ paths of many different depths that share weights. It behaves somewhat like a group of networks. Most of the gradient in training comes through the short paths.
3. A later block receives earlier features unchanged through the shortcut and only needs to refine them, not rebuild them.

An important distinction: vanishing gradients and degradation are two separate things. The ResNet paper's plain networks used batch normalization, which kept their gradients a healthy size, and degradation still appeared. So the paper says vanishing gradients are unlikely to be its cause. The explanation it offers for residual blocks is the one given earlier: the identity is easy for a residual block to learn but hard for a plain one. It is easy to mix the two up and think "the shortcut only cures vanishing gradients."

The result: 50 to 152 layers trained well on ImageNet. There, a 34-layer network beat an 18-layer one once shortcuts were added. A 1,202-layer network trained without difficulty on CIFAR-10, but did worse on test photos than one of 110 layers, which was put down to [overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/).

ResNet won ImageNet 2015 with a top-5 error of 3.57%, against AlexNet's 15.3% three years before. Both figures are averages over several networks. The best single ResNet-152 scored 4.49% on the validation photos.

Shortcuts are now in almost every deep network, transformers (the architecture behind language models) included. Two image networks use a different form, where maps are joined along the channels instead of added:

- **DenseNet**: inside a block, each layer reads the maps of all layers before it, stacked along the channel dimension.
- **U-Net**: used when every pixel needs a label. It has an encoder-decoder structure: the first half shrinks the image to features, the second half grows them back. Maps from each stage of the first half are carried across to the matching stage of the second.

## When the shapes do not match

```figure
project
A residual block from 56 by 56 by 64 to 28 by 28 by 128, with a projection shortcut through a 1 by 1 convolution at stride 2.
```

The addition $F(x) + x$ requires both sides to have the same shape. At the start of a new stage, the size halves and the channels double. The block's first convolution uses stride 2 and twice the filters, so $F(x)$ comes out at $28 \times 28 \times 128$. But $x$ is still $56 \times 56 \times 64$: the two cannot be added.

The fix is a **projection shortcut**: the shortcut passes $x$ through a $1 \times 1$ convolution with stride 2 and 128 filters.

$$
y = F(x) + W_s\, x
$$

Here $W_s\, x$ is that $1 \times 1$ convolution applied to $x$. $W_s$ stands for its weights: at each kept pixel, $W_s$ is a matrix of $C_{out} \times C_{in}$, here $128 \times 64$, with one row per filter.

The [output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/) gives $\lfloor (56 - 1)/2 \rfloor + 1 = 28$. The output has 128 channels, one per filter.

The projection shortcut has $(1 \cdot 1 \cdot 64 + 1) \cdot 128 = 8{,}320$ parameters. The block's two $3 \times 3$ layers together have $73{,}856 + 147{,}584 = 221{,}440$.

In ResNet-50 and deeper, the very first block also needs a projection shortcut: 64 channels in, 256 out. The stride is 1 there, so the size stays the same. All the remaining blocks use the plain identity shortcut.

## The bottleneck block

```figure
bottleneck
A basic block and a bottleneck block side by side, both on 256 channels, with box widths in proportion to channels.
```

ResNet-50, 101, and 152 use the **bottleneck block**, which has three convolutions: a $1 \times 1$ that cuts 256 channels to 64, a $3 \times 3$ that works on 64, and a $1 \times 1$ that expands back to 256 so the shortcut can add $x$. Those are the numbers in the first stage; later stages have more channels and the same ratio of 4 to 1. ReLU follows the first two convolutions, and the last ReLU comes after the addition. Batch normalization is applied after each convolution.

The [1 by 1 convolution](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/) mixes channels at each pixel without changing the map's height or width. The costly $3 \times 3$ layer pays for only 64 channels in and out, not 256.

### Parameters and work: basic against bottleneck

Both blocks take $56 \times 56 \times 256$ in and produce $56 \times 56 \times 256$ out. The basic block has two $3 \times 3$ convolutions with 256 filters each. The bottleneck block has a $1 \times 1$ to 64, a $3 \times 3$ with 64 filters, and a $1 \times 1$ to 256. Each convolution has one bias per filter.

How many times fewer parameters does the bottleneck block have?

Using the [parameter-counting rule](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/) $(k \cdot k \cdot C_{in} + 1) \cdot C_{out}$, the bottleneck's three layers were [counted in the 1 by 1 convolution post](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/#the-3-by-3-bottleneck-on-56-by-56-by-256-with-biases):

$$
\begin{aligned}
&16{,}448 + 36{,}928 + 16{,}640 \\
&= 70{,}016
\end{aligned}
$$

The basic block:

$$
\begin{aligned}
&\text{each layer:} \\
&\quad (3 \cdot 3 \cdot 256 + 1) \cdot 256 \\
&\quad = 590{,}080 \\
&\text{both layers:} \\
&\quad 2 \times 590{,}080 \\
&\quad = 1{,}180{,}160
\end{aligned}
$$

The ratio is $1{,}180{,}160 / 70{,}016 \approx 16.9$: about a seventeenth.

**Work**, measured in [multiply-adds](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/#multiplications-as-well-as-weights) (one multiplication and the addition after it): per output position, $k \cdot k \cdot C_{in} \cdot C_{out}$. There are $56 \times 56 = 3{,}136$ positions. Biases are left out.

At one position:

$$
\begin{aligned}
\text{basic} &= 2 \times (9 \cdot 256 \cdot 256) \\
&= 1{,}179{,}648 \\
\text{bottleneck} &= 256 \cdot 64 \\
&\quad + 9 \cdot 64 \cdot 64 \\
&\quad + 64 \cdot 256 \\
&= 16{,}384 + 36{,}864 \\
&\quad + 16{,}384 \\
&= 69{,}632
\end{aligned}
$$

Over all positions:

$$
\begin{aligned}
\text{basic} &= 3{,}136 \times 1{,}179{,}648 \\
&= 3{,}699{,}376{,}128 \\
\text{bottleneck} &= 3{,}136 \times 69{,}632 \\
&= 218{,}365{,}952
\end{aligned}
$$

About 3.70 billion against 0.22 billion. The 3,136 cancels in the ratio: $1{,}179{,}648 / 69{,}632 \approx 16.9$ again. More exactly, the ratio is 16.86 for parameters and 16.94 for work; the biases make the small difference.

It is easy to mix up: a ratio of 8.4 (or 8.5 without biases) is also quoted for this block. That compares the bottleneck with [one $3 \times 3$ layer of 256 channels](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/#the-3-by-3-bottleneck-on-56-by-56-by-256-with-biases), not two.

## The ResNet family

All ResNets share the same frame. The input is $224 \times 224 \times 3$:

1. A first convolution: 64 filters of $7 \times 7$, [stride 2](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/#output-sizes-in-well-known-networks), giving $112 \times 112$.
2. A $3 \times 3$ max pooling, stride 2, padding 1: $56 \times 56$.
3. Four stages of residual blocks. Each stage after the first halves the size, doubles the channels, and uses a projection shortcut in its first block. So the sizes are 56, 28, 14, 7.
4. [Global average pooling](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/#global-average-pooling): each map is replaced by its mean. Then one fully connected layer of 1,000 outputs.

They differ only in the block type and the number of blocks per stage:

| Network and blocks | Layers |
|---|---|
| ResNet-18, basic<br>2, 2, 2, 2 | $8 \cdot 2 + 2$ |
| ResNet-34, basic<br>3, 4, 6, 3 | $16 \cdot 2 + 2$ |
| ResNet-50, bottleneck<br>3, 4, 6, 3 | $16 \cdot 3 + 2$ |
| ResNet-101, bottleneck<br>3, 4, 23, 3 | $33 \cdot 3 + 2$ |
| ResNet-152, bottleneck<br>3, 8, 36, 3 | $50 \cdot 3 + 2$ |

The name is the layer count: total blocks times convolutions per block (2 for basic, 3 for bottleneck), plus 2 for the first convolution and the last fully connected layer. Projection shortcuts are not counted.

| Network | Parameters |
|---|---|
| ResNet-18 | 11.7 million |
| ResNet-34 | 21.8 million |
| ResNet-50 | 25.6 million |
| ResNet-101 | 44.5 million |
| ResNet-152 | 60.2 million |

ResNet-101's 23 blocks are all in the third stage, at $14 \times 14$.

The output channels of the four stages are: 64, 128, 256, 512 for the basic blocks, and 256, 512, 1,024, 2,048 for the bottleneck blocks.

ResNet-50 is three times VGG-16's depth with under a fifth of its parameters, thanks to one small fully connected layer and bottleneck blocks.

<details class="answers">
<summary>Deeper: no biases in a real ResNet</summary>

Real ResNets leave out the convolutions' biases, since the shift in batch normalization does that job. The parameter counts above are for those bias-free versions.

</details>

## Patterns good designs share

Each pattern trades between how much the network can learn, the computing and memory it needs, and how stably it trains.

| Pattern | Meaning |
|---|---|
| Shrink, add channels | Halve height and width, double channels at each stage, by pooling or strided convolution ([smaller maps, more channels](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/#through-the-network-smaller-maps-more-channels)) |
| Repeat one block | Same structure stacked: VGG's groups, ResNet's blocks |
| Skip connections | Add a block's input to its output |
| Bottlenecks | 1 by 1 convolutions around the costly layer ([the bottleneck](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/#the-bottleneck)) |
| Several scales | Parallel 1 by 1, 3 by 3, 5 by 5 and pooling, joined: [Inception](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/#the-inception-module) |

Repeating a block is like a library function: designed and tested once, called more often to scale up. ResNet-50 to ResNet-101 to ResNet-152 differ only in how many times each stage's block is repeated.

### How deep

Three things decide. The numbers are rough guides, not laws:

- **Task.** Five to ten layers is enough for MNIST. ImageNet's 1,000 classes usually get 50 to 152.
- **Data, training from scratch.** Under about 10,000 images: stay shallow, or start from a [pre-trained](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/) network, since a deep one tends to [overfit](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/). 10,000 to 100,000 images: 20 to 50 layers. Over a million: 50 to 200 layers.
- **Computing.** Phone: a few million parameters (MobileNet, EfficientNet-B0). Server: ResNet-50, VGG-16. Data centre: ResNet-152 and larger.

The rule behind them: start shallow. Add depth when the network [underfits](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/) (does badly even on training data) and there is enough data.

| Network and parameters | Suits |
|---|---|
| LeNet-5<br>60 thousand | digits, simple tasks |
| AlexNet<br>60 million | ImageNet in 2012, now mostly history |
| VGG-16<br>138 million | features for other tasks |
| ResNet-50<br>25.6 million | general use |
| ResNet-152<br>60 million | highest accuracy of these on ImageNet |
| EfficientNet-B0<br>5.3 million | phones, small devices |

### Deeper or wider

[Depth](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/) is the number of layers. Width is the number of channels per layer. This table is a rough guide too: it says what usually happens, not what always does.

| Deeper | Wider |
|---|---|
| **Features:** more levels, each built on the one below | more at the same level |
| **Receptive field:** grows with each layer wider than 1 by 1 | same |
| **Parameters:** with layers added | with the square of channels |
| **Training:** harder without skips | easier |
| **Overfitting:** lower, if regularized | higher |
| **Speed:** layers wait in turn | more work per layer, done in parallel |

The parameter count grows with the square of the width because a convolution's weight count is $k^2 \cdot C_{in} \cdot C_{out}$, and widening the network grows both $C_{in}$ and $C_{out}$.

An example of deep: ResNet-50, with blocks giving 256 to 2,048 channels. An example of wide: Wide ResNet, for example 16 to 28 layers with 8 or 10 times the usual channels, for CIFAR photos. It keeps the skip connections.

Depth suits large, varied data with many levels of features, when skip connections and computing are available. Width suits smaller, more uniform data, when fast training and inference matter and the network must stay shallow. Many filters learn different patterns side by side, a little like several models combined.

Both matter. The best balance depends on the task.

**EfficientNet** scales depth, width, and input resolution together in fixed ratios. Each step roughly doubles the computation.

<details class="answers">
<summary>Deeper: EfficientNet's scaling rule</summary>

A step $\phi$ multiplies them by $\alpha^\phi$, $\beta^\phi$, and $\gamma^\phi$, with $\alpha \beta^2 \gamma^2 \approx 2$. The squares appear because work grows with the square of the width and of the resolution. The values used are 1.2, 1.1, and 1.15, whose product $1.2 \times 1.1^2 \times 1.15^2$ is about 1.92.

</details>

### A way to decide

1. Start from a proven design, ResNet or EfficientNet, with [trained weights where possible](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/).
2. Estimate: data size limits depth. Computing sets width against depth. Input resolution sets how large a [receptive field](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/) is needed.
3. Change one thing at a time. Underfitting: add depth or width. [Overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/): first regularize with [dropout or data augmentation](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/) before trying a smaller network. Too slow: reduce width, or use cheaper blocks.

## Choosing a network for a task

For each case below, predict a reasonable choice before reading the answer.

| Case | Choice, and why |
|---|---|
| Hospital, 2,000 labelled chest X-rays | Pre-trained ResNet or EfficientNet, fine-tuned, heavy data augmentation. Fine detail needs a deep network. 2,000 images is far too few to train one from scratch |
| Phone app, classify in real time | MobileNet or EfficientNet-B0 with 1 by 1 bottlenecks. Little memory and computing on a phone |
| Road segmentation in satellite images | [Dilated convolutions](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/05-dilated-convolution/), or encoder-decoder with skip connections such as U-Net. Every pixel needs a label: full resolution and wide context |
| Training error rises as layers are added | Residual connections and batch normalization. Degradation |

## Symbols

| Symbol | How to read it |
|---|---|
| $x$ | "x", block's input |
| $y$ | "y", block's output |
| $H(x)$ | "H of x", mapping the block should compute |
| $F(x)$ | "F of x", residual, what the layers compute |
| $W_s$ | "W sub s", weights of the projection shortcut, a $C_{out} \times C_{in}$ matrix |
| $L$ | "L", loss |
| $\partial y / \partial x$ | "partial y by partial x", slope of y with respect to x |
| $a$, $b$ | slopes of two blocks' layers |
| $n$ | number of blocks |
| $k$ | kernel size |
| $C_{in}$, $C_{out}$ | "C in", "C out", channels in and out |

## What to remember

- LeNet-5 (1998, 5 layers, 60 thousand parameters), AlexNet (2012, 8, 60 million), VGG-16 (2014, 16, 138 million), GoogLeNet (2014, 22, 5 million), ResNet (2015, 50 to 152, 25.6 to 60 million): convolutions and pooling, then a classifier.
- AlexNet brought ReLU, dropout, data augmentation, and GPUs to large image networks. VGG uses only $3 \times 3$ at stride 1, same padding, and $2 \times 2$ pooling.
- Degradation: a deeper plain network has a higher training error. It is an optimisation problem, not overfitting.
- $y = F(x) + x$: the layers learn $F(x) = H(x) - x$. Doing nothing needs only $F = 0$.
- Slope $1 + \partial F / \partial x$: a path back with factor 1. The path is open where the final ReLUs are active. A plain network of 20 layers at slope 0.5 leaves $9.5 \times 10^{-7}$.
- When shapes differ: a projection shortcut, a $1 \times 1$ convolution with stride 2 when the size halves.
- A bottleneck block on 256 channels: 70,016 parameters against 1,180,160 for a basic block, about 16.9 times fewer. The same ratio holds for work.
- The name in "ResNet-50": blocks times convolutions per block, plus 2.

## Test yourself

1. Residual block, $x = [2, 0, 1]$, $F(x) = [-1, 3, 0.5]$. What is $y$ after the final ReLU? And with $F(x) = 0$, why is $y$ exactly $x$ here?

2. Plain network, 30 layers, slope 0.6 each: what share of the gradient reaches layer 1? Residual network, 30 blocks, each with layer slope 0.02: what is the product of the factors?

3. A block on $14 \times 14 \times 512$. How many parameters in a basic block (two $3 \times 3$ convolutions, 512 filters each) and a bottleneck block ($1 \times 1$ to 128, $3 \times 3$ with 128, $1 \times 1$ to 512)? What is the ratio? Include biases.

4. Pick a design and say why: (a) 300 photos of rare birds, 12 species. (b) A doorbell camera chip with very little memory, must spot people. (c) Every pixel of a CT scan, tumour or not. (d) A ResNet of bottleneck blocks, stages 2, 2, 2, 2: how many layers?

5. What is wrong with this statement? "The 56-layer network has a higher training error than the 20-layer one because it overfits."

6. Draw from memory a residual block from $56 \times 56 \times 64$ to $28 \times 28 \times 128$. Mark the strides, the shortcut, and the shape on each path before the addition.

7. LeNet-5's first convolution layer on a colour image $32 \times 32 \times 3$ instead of grayscale: what is the [output shape](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/), and how many parameters?

> **Answers.**
>
> 1. The sum, value by value: $2 - 1 = 1$, $0 + 3 = 3$, $1 + 0.5 = 1.5$. All non-negative, so ReLU leaves it: $y = [1, 3, 1.5]$. With $F = 0$: $y = [2, 0, 1]$, which equals $x$. No value in $x$ is negative, so the final ReLU changes nothing. It would differ only if $x$ had a negative entry.
>
> 2. $0.6^{30} \approx 2.2 \times 10^{-7}$, about one in 4.5 million. With residual blocks: $1.02^{30} \approx 1.81$.
>
> 3. The parameter-counting rule, layer by layer:
>
>    $$
>    \begin{aligned}
>    &\text{basic:} \\
>    &\quad 2 \times (9 \cdot 512 + 1) \cdot 512 \\
>    &\quad = 4{,}719{,}616 \\
>    &\text{1 by 1 to 128:} \\
>    &\quad (512 + 1) \cdot 128 = 65{,}664 \\
>    &\text{3 by 3 with 128:} \\
>    &\quad (9 \cdot 128 + 1) \cdot 128 \\
>    &\quad = 147{,}584 \\
>    &\text{1 by 1 to 512:} \\
>    &\quad (128 + 1) \cdot 512 = 66{,}048
>    \end{aligned}
>    $$
>
>    The bottleneck total is 279,296. Ratio: about 16.9, the same as on 256 channels, because the weights of both blocks grow with the square of the channel count. The spatial size $14 \times 14$ does not appear in the parameter count.
>
> 4. (a) Pre-trained network such as ResNet, fine-tuned, with data augmentation: 300 photos is far too few to train from scratch. (b) A light network such as MobileNet or EfficientNet-B0: memory and computing are the limit. (c) U-Net or dilated convolutions: every pixel needs a label, so the network must keep full resolution and wide context. (d) $8 \times 3 + 2 = 26$ layers.
>
> 5. Overfitting means a low training error but a high error on new data. Here the training error itself is higher: that is degradation, an optimisation problem. The fix is residual connections, not more regularization.
>
> 6. Main path: $3 \times 3$, 128 filters, stride 2, then $3 \times 3$, 128 filters, stride 1, giving $28 \times 28 \times 128$. Shortcut: $1 \times 1$, 128 filters, stride 2, also giving $28 \times 28 \times 128$. The two are added, then ReLU.
>
> 7. The output shape is still $28 \times 28 \times 6$: the spatial size depends on the kernel, stride, and padding, not on the input channels. Each filter is now $5 \times 5 \times 3$: $(75 + 1) \cdot 6 = 456$ parameters, against 156 for grayscale.

## Figures

```html figure=timeline
<svg viewBox="0 0 300 236" role="img" aria-label="Six CNNs listed by year, each with a bar for its number of layers with weights, drawn to scale, and its parameter count. LeNet-5, 1998: 5 layers, 60 thousand parameters. AlexNet, 2012: 8 layers, 60 million. VGG-16, 2014: 16 layers, 138 million. GoogLeNet, 2014: 22 layers, 5 million. ResNet-50, 2015: 50 layers, 25.6 million. ResNet-152, 2015: 152 layers, 60 million. The two ResNet bars are highlighted.">
  <style>.timeline-bar { fill: var(--muted); fill-opacity: 0.45; } .timeline-res { fill: var(--accent); }</style>
  <text class="fig-note" x="128" y="16">layers with weights</text>
  <text class="fig-note" x="8" y="40">LeNet-5, 1998</text>
  <text class="fig-note" x="8" y="54">60K parameters</text>
  <rect class="timeline-bar" x="128" y="36" width="4.6" height="12" data-value="5" data-dim="w"/>
  <text class="fig-note" x="137" y="46">5</text>
  <text class="fig-note" x="8" y="74">AlexNet, 2012</text>
  <text class="fig-note" x="8" y="88">60M parameters</text>
  <rect class="timeline-bar" x="128" y="70" width="7.4" height="12" data-value="8" data-dim="w"/>
  <text class="fig-note" x="140" y="80">8</text>
  <text class="fig-note" x="8" y="108">VGG-16, 2014</text>
  <text class="fig-note" x="8" y="122">138M parameters</text>
  <rect class="timeline-bar" x="128" y="104" width="14.7" height="12" data-value="16" data-dim="w"/>
  <text class="fig-note" x="147" y="114">16</text>
  <text class="fig-note" x="8" y="142">GoogLeNet, 2014</text>
  <text class="fig-note" x="8" y="156">5M parameters</text>
  <rect class="timeline-bar" x="128" y="138" width="20.3" height="12" data-value="22" data-dim="w"/>
  <text class="fig-note" x="153" y="148">22</text>
  <text class="fig-text" x="8" y="176">ResNet-50, 2015</text>
  <text class="fig-note" x="8" y="190">25.6M parameters</text>
  <rect class="timeline-res" x="128" y="172" width="46.1" height="12" data-value="50" data-dim="w"/>
  <text class="fig-text" x="178" y="182">50</text>
  <text class="fig-text" x="8" y="210">ResNet-152, 2015</text>
  <text class="fig-note" x="8" y="224">60M parameters</text>
  <rect class="timeline-res" x="128" y="206" width="140" height="12" data-value="152" data-dim="w"/>
  <text class="fig-text" x="272" y="216">152</text>
</svg>
```

```html figure=families
<svg viewBox="0 0 300 192" role="img" aria-label="Three rows of layer marks, one mark per layer, on one scale. Tall boxes are convolutions, short boxes pooling, circles fully connected layers. LeNet-5: conv, pool, conv, pool, then three fully connected. AlexNet: conv, pool, conv, pool, three conv, pool, then three fully connected. VGG-16: two conv, pool, two conv, pool, three conv, pool, three conv, pool, three conv, pool, then three fully connected; it is the longest row.">
  <style>.families-conv { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.2; } .families-pool { fill: var(--surface); stroke: var(--muted); stroke-width: 1.2; } .families-fc { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .families-lead { stroke: var(--muted); stroke-width: 1; }</style>
  <text class="fig-note" x="23" y="30" text-anchor="middle">pool</text>
  <path class="families-lead" d="M23 34 V46"/>
  <rect class="families-conv" x="8" y="40" width="8" height="24"/>
  <rect class="families-pool" x="19" y="47" width="8" height="10"/>
  <rect class="families-conv" x="30" y="40" width="8" height="24"/>
  <rect class="families-pool" x="41" y="47" width="8" height="10"/>
  <circle class="families-fc" cx="56" cy="52" r="4"/>
  <circle class="families-fc" cx="67" cy="52" r="4"/>
  <circle class="families-fc" cx="78" cy="52" r="4"/>
  <text class="fig-text" x="92" y="56">LeNet-5</text>
  <path class="families-lead" d="M12 65 V70 M56 57 V70"/>
  <text class="fig-note" x="8" y="82">conv</text>
  <text class="fig-note" x="50" y="82">fully connected</text>
  <rect class="families-conv" x="8" y="108" width="8" height="24"/>
  <rect class="families-pool" x="19" y="115" width="8" height="10"/>
  <rect class="families-conv" x="30" y="108" width="8" height="24"/>
  <rect class="families-pool" x="41" y="115" width="8" height="10"/>
  <rect class="families-conv" x="52" y="108" width="8" height="24"/>
  <rect class="families-conv" x="63" y="108" width="8" height="24"/>
  <rect class="families-conv" x="74" y="108" width="8" height="24"/>
  <rect class="families-pool" x="85" y="115" width="8" height="10"/>
  <circle class="families-fc" cx="100" cy="120" r="4"/>
  <circle class="families-fc" cx="111" cy="120" r="4"/>
  <circle class="families-fc" cx="122" cy="120" r="4"/>
  <text class="fig-text" x="136" y="124">AlexNet</text>
  <rect class="families-conv" x="8" y="156" width="8" height="24"/>
  <rect class="families-conv" x="19" y="156" width="8" height="24"/>
  <rect class="families-pool" x="30" y="163" width="8" height="10"/>
  <rect class="families-conv" x="41" y="156" width="8" height="24"/>
  <rect class="families-conv" x="52" y="156" width="8" height="24"/>
  <rect class="families-pool" x="63" y="163" width="8" height="10"/>
  <rect class="families-conv" x="74" y="156" width="8" height="24"/>
  <rect class="families-conv" x="85" y="156" width="8" height="24"/>
  <rect class="families-conv" x="96" y="156" width="8" height="24"/>
  <rect class="families-pool" x="107" y="163" width="8" height="10"/>
  <rect class="families-conv" x="118" y="156" width="8" height="24"/>
  <rect class="families-conv" x="129" y="156" width="8" height="24"/>
  <rect class="families-conv" x="140" y="156" width="8" height="24"/>
  <rect class="families-pool" x="151" y="163" width="8" height="10"/>
  <rect class="families-conv" x="162" y="156" width="8" height="24"/>
  <rect class="families-conv" x="173" y="156" width="8" height="24"/>
  <rect class="families-conv" x="184" y="156" width="8" height="24"/>
  <rect class="families-pool" x="195" y="163" width="8" height="10"/>
  <circle class="families-fc" cx="210" cy="168" r="4"/>
  <circle class="families-fc" cx="221" cy="168" r="4"/>
  <circle class="families-fc" cx="232" cy="168" r="4"/>
  <text class="fig-text" x="244" y="172">VGG-16</text>
</svg>
```

```html figure=degrade
<svg viewBox="0 0 300 176" role="img" aria-label="A line chart of training error against training steps. Two curves start at the same error. The curve for 20 layers falls fast and ends low. The curve for 56 layers, highlighted, falls more slowly and ends higher, staying above the 20-layer curve throughout. The shape is illustrative.">
  <style>.degrade-deep { fill: none; stroke: var(--accent); stroke-width: 2; } .degrade-shallow { fill: none; stroke: var(--muted); stroke-width: 1.5; }</style>
  <path class="fig-line" d="M40 24 V150 H284"/>
  <text class="fig-note" x="44" y="16">training error</text>
  <text class="fig-note" x="284" y="166" text-anchor="end">training steps</text>
  <path class="degrade-shallow" d="M40.0 42.9 L46.1 51.3 L52.2 58.9 L58.3 65.8 L64.4 72.0 L70.5 77.6 L76.6 82.7 L82.7 87.3 L88.8 91.5 L94.9 95.2 L101.0 98.7 L107.1 101.7 L113.2 104.5 L119.3 107.1 L125.4 109.4 L131.5 111.4 L137.6 113.3 L143.7 115.0 L149.8 116.5 L155.9 117.9 L162.0 119.2 L168.1 120.3 L174.2 121.3 L180.3 122.3 L186.4 123.1 L192.5 123.9 L198.6 124.5 L204.7 125.2 L210.8 125.7 L216.9 126.2 L223.0 126.7 L229.1 127.1 L235.2 127.5 L241.3 127.8 L247.4 128.2 L253.5 128.4 L259.6 128.7 L265.7 128.9 L271.8 129.1 L277.9 129.3 L284.0 129.5"/>
  <path class="degrade-deep" d="M40.0 42.9 L46.1 46.8 L52.2 50.4 L58.3 53.8 L64.4 57.0 L70.5 59.9 L76.6 62.7 L82.7 65.2 L88.8 67.6 L94.9 69.8 L101.0 71.8 L107.1 73.8 L113.2 75.5 L119.3 77.2 L125.4 78.7 L131.5 80.2 L137.6 81.5 L143.7 82.8 L149.8 83.9 L155.9 85.0 L162.0 86.0 L168.1 86.9 L174.2 87.8 L180.3 88.6 L186.4 89.4 L192.5 90.1 L198.6 90.7 L204.7 91.4 L210.8 91.9 L216.9 92.5 L223.0 92.9 L229.1 93.4 L235.2 93.8 L241.3 94.2 L247.4 94.6 L253.5 94.9 L259.6 95.3 L265.7 95.6 L271.8 95.8 L277.9 96.1 L284.0 96.3"/>
  <text class="fig-text" x="200" y="82">56 layers</text>
  <text class="fig-note" x="200" y="144">20 layers</text>
</svg>
```

```html figure=block
<svg viewBox="0 0 300 200" role="img" aria-label="Two blocks side by side, each running top to bottom. Left, plain: x goes through two layers and comes out as H(x). Right, residual: x goes through two layers, marked F(x), into an addition node; a highlighted identity line carries x around the layers to the same addition node, and the output is y = F(x) + x.">
  <style>.block-id { fill: none; stroke: var(--accent); stroke-width: 1.5; } .block-head { fill: var(--accent); } .block-add { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .block-plus { stroke: var(--fg); stroke-width: 1.5; } .block-idtext { fill: var(--accent); }</style>
  <defs><marker id="block-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="block-arrow-id" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="block-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="64" y="16" text-anchor="middle">plain</text>
  <text class="fig-note" x="64" y="36" text-anchor="middle">x</text>
  <path class="fig-line" d="M64 42 V56" marker-end="url(#block-arrow)" data-to="block-l1"/>
  <rect class="fig-box" id="block-l1" x="34.5" y="56.5" width="60" height="24" rx="4"/>
  <text class="fig-note" x="64" y="72" text-anchor="middle">layer</text>
  <path class="fig-line" d="M64 81 V96" marker-end="url(#block-arrow)" data-to="block-l2"/>
  <rect class="fig-box" id="block-l2" x="34.5" y="96.5" width="60" height="24" rx="4"/>
  <text class="fig-note" x="64" y="112" text-anchor="middle">layer</text>
  <path class="fig-line" d="M64 121 V172" marker-end="url(#block-arrow)"/>
  <text class="fig-note" x="64" y="188" text-anchor="middle">H(x)</text>
  <text class="fig-text" x="196" y="16" text-anchor="middle">residual</text>
  <text class="fig-note" x="196" y="36" text-anchor="middle">x</text>
  <path class="fig-line" d="M196 42 V56" marker-end="url(#block-arrow)" data-to="block-r1"/>
  <rect class="fig-box" id="block-r1" x="166.5" y="56.5" width="60" height="24" rx="4"/>
  <text class="fig-note" x="196" y="72" text-anchor="middle">layer</text>
  <path class="fig-line" d="M196 81 V96" marker-end="url(#block-arrow)" data-to="block-r2"/>
  <rect class="fig-box" id="block-r2" x="166.5" y="96.5" width="60" height="24" rx="4"/>
  <text class="fig-note" x="196" y="112" text-anchor="middle">layer</text>
  <path class="fig-line" d="M196 121 V140" marker-end="url(#block-arrow)" data-to="block-add"/>
  <circle class="block-add" id="block-add" cx="196" cy="150" r="10"/>
  <path class="block-plus" d="M190 150 H202 M196 144 V156"/>
  <path class="fig-line" d="M196 160 V172" marker-end="url(#block-arrow)"/>
  <text class="fig-text" x="196" y="188" text-anchor="middle">y = F(x) + x</text>
  <path class="fig-line" d="M158 58 H162 V118 H158"/>
  <text class="fig-text" x="154" y="92" text-anchor="end">F(x)</text>
  <path class="block-id" d="M196 47 H268 V150 H206" marker-end="url(#block-arrow-id)" data-to="block-add"/>
  <text class="fig-text block-idtext" x="212" y="41">identity</text>
</svg>
```

```html figure=paths
<svg viewBox="0 0 300 222" role="img" aria-label="Top, a residual network of two blocks: from x, each block has an upper path through its layers, F1 with slope a and F2 with slope b, and a lower highlighted shortcut with slope 1, meeting at an addition node. Four paths lead back: 1, a, b and a times b. Bottom, a plain network of the same two layers in a chain, with only one path back, a times b.">
  <style>.paths-node { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .paths-plus { stroke: var(--fg); stroke-width: 1.5; } .paths-sc { fill: none; stroke: var(--accent); stroke-width: 1.5; } .paths-head { fill: var(--accent); } .paths-sctext { fill: var(--accent); }</style>
  <defs><marker id="paths-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="paths-arrow-sc" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="paths-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="8" y="12">residual</text>
  <text class="fig-note" x="85" y="30" text-anchor="middle">slope a</text>
  <text class="fig-note" x="215" y="30" text-anchor="middle">slope b</text>
  <rect class="fig-box" id="paths-f1" x="62.5" y="36.5" width="46" height="20" rx="4"/>
  <text class="fig-text" x="85" y="50" text-anchor="middle">F1</text>
  <rect class="fig-box" id="paths-f2" x="192.5" y="36.5" width="46" height="20" rx="4"/>
  <text class="fig-text" x="215" y="50" text-anchor="middle">F2</text>
  <circle class="paths-node" cx="20" cy="78" r="10"/>
  <text class="fig-text" x="20" y="82" text-anchor="middle">x</text>
  <circle class="paths-node" id="paths-add1" cx="150" cy="78" r="10"/>
  <path class="paths-plus" d="M144 78 H156 M150 72 V84"/>
  <circle class="paths-node" id="paths-add2" cx="280" cy="78" r="10"/>
  <path class="paths-plus" d="M274 78 H286 M280 72 V84"/>
  <path class="fig-line" d="M40 78 V46.5 H62" marker-end="url(#paths-arrow)" data-to="paths-f1"/>
  <path class="fig-line" d="M109 46.5 H150 V68" marker-end="url(#paths-arrow)" data-to="paths-add1"/>
  <path class="fig-line" d="M170 78 V46.5 H192" marker-end="url(#paths-arrow)" data-to="paths-f2"/>
  <path class="fig-line" d="M239 46.5 H280 V68" marker-end="url(#paths-arrow)" data-to="paths-add2"/>
  <path class="paths-sc" d="M30 78 H140" marker-end="url(#paths-arrow-sc)" data-to="paths-add1"/>
  <path class="paths-sc" d="M160 78 H270" marker-end="url(#paths-arrow-sc)" data-to="paths-add2"/>
  <text class="fig-text paths-sctext" x="85" y="96" text-anchor="middle">slope 1</text>
  <text class="fig-text paths-sctext" x="215" y="96" text-anchor="middle">slope 1</text>
  <text class="fig-note" x="8" y="120">four paths back: 1, a, b and ab</text>
  <text class="fig-text" x="8" y="148">plain</text>
  <circle class="paths-node" cx="20" cy="172" r="10"/>
  <text class="fig-text" x="20" y="176" text-anchor="middle">x</text>
  <rect class="fig-box" id="paths-p1" x="62.5" y="162.5" width="46" height="20" rx="4"/>
  <text class="fig-text" x="85" y="176" text-anchor="middle">F1</text>
  <rect class="fig-box" id="paths-p2" x="192.5" y="162.5" width="46" height="20" rx="4"/>
  <text class="fig-text" x="215" y="176" text-anchor="middle">F2</text>
  <circle class="paths-node" id="paths-out" cx="280" cy="172" r="10"/>
  <text class="fig-text" x="280" y="176" text-anchor="middle">y</text>
  <path class="fig-line" d="M30 172 H62" marker-end="url(#paths-arrow)" data-to="paths-p1"/>
  <path class="fig-line" d="M109 172 H192" marker-end="url(#paths-arrow)" data-to="paths-p2"/>
  <path class="fig-line" d="M239 172 H270" marker-end="url(#paths-arrow)" data-to="paths-out"/>
  <text class="fig-note" x="85" y="198" text-anchor="middle">slope a</text>
  <text class="fig-note" x="215" y="198" text-anchor="middle">slope b</text>
  <text class="fig-note" x="8" y="216">one path back: ab</text>
</svg>
```

```html figure=project
<svg viewBox="0 0 300 184" role="img" aria-label="A residual block running top to bottom. The input x, at the top, is 56 by 56 by 64. The main path goes through a convolution with stride 2, then a convolution, into an addition node. The shortcut, highlighted, goes through a 1 by 1 convolution with stride 2, which matches the shape, into the same addition node. The output y, at the bottom, is 28 by 28 by 128.">
  <style>.project-sc { fill: none; stroke: var(--accent); stroke-width: 1.5; } .project-head { fill: var(--accent); } .project-add { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .project-plus { stroke: var(--fg); stroke-width: 1.5; } .project-box { fill: var(--accent); fill-opacity: 0.12; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="project-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker><marker id="project-arrow-sc" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="project-head" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <text class="fig-text" x="96" y="16" text-anchor="middle">56 by 56 by 64</text>
  <path class="fig-line" d="M96 22 V40" marker-end="url(#project-arrow)" data-to="project-c1"/>
  <rect class="fig-box" id="project-c1" x="42.5" y="40.5" width="108" height="24" rx="4"/>
  <text class="fig-note" x="96" y="56" text-anchor="middle">conv, stride 2</text>
  <path class="fig-line" d="M96 65 V80" marker-end="url(#project-arrow)" data-to="project-c2"/>
  <rect class="fig-box" id="project-c2" x="42.5" y="80.5" width="108" height="24" rx="4"/>
  <text class="fig-note" x="96" y="96" text-anchor="middle">conv</text>
  <path class="fig-line" d="M96 105 V122" marker-end="url(#project-arrow)" data-to="project-add"/>
  <circle class="project-add" id="project-add" cx="96" cy="132" r="10"/>
  <path class="project-plus" d="M90 132 H102 M96 126 V138"/>
  <path class="fig-line" d="M96 142 V156" marker-end="url(#project-arrow)"/>
  <text class="fig-text" x="96" y="172" text-anchor="middle">28 by 28 by 128</text>
  <path class="project-sc" d="M96 30 H232 V62" marker-end="url(#project-arrow-sc)" data-to="project-s"/>
  <rect class="project-box" id="project-s" x="178.5" y="62.5" width="108" height="36" rx="4"/>
  <text class="fig-text" x="232" y="77" text-anchor="middle">1 by 1 conv</text>
  <text class="fig-text" x="232" y="91" text-anchor="middle">stride 2</text>
  <path class="project-sc" d="M232 99 V132 H106" marker-end="url(#project-arrow-sc)" data-to="project-add"/>
  <text class="fig-note" x="226" y="122" text-anchor="end">matches the shape</text>
</svg>
```

```html figure=bottleneck
<svg viewBox="0 0 300 254" role="img" aria-label="Two residual blocks side by side, each taking 256 channels in and giving 256 out, with box widths in proportion to channels. In each, the input goes down through the block's convolutions into an addition node, and a shortcut line carries the input around them to the same node. Left, the basic block: two 3 by 3 convolutions of 256, 1,180,160 parameters. Right, the bottleneck block: a narrow 1 by 1 convolution to 64 and a narrow 3 by 3 convolution with 64, both highlighted, then a wide 1 by 1 convolution back to 256, 70,016 parameters.">
  <style>.bottleneck-thin { fill: var(--accent); fill-opacity: 0.22; stroke: var(--accent); stroke-width: 1.5; } .bottleneck-add { fill: var(--surface); stroke: var(--muted); stroke-width: 1.5; } .bottleneck-plus { stroke: var(--fg); stroke-width: 1.5; }</style>
  <defs><marker id="bottleneck-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <g transform="translate(5 0)">
  <text class="fig-text" x="54" y="16" text-anchor="middle">basic block</text>
  <text class="fig-note" x="54" y="34" text-anchor="middle">256 channels in</text>
  <path class="fig-line" d="M54 40 V52" marker-end="url(#bottleneck-arrow)" data-to="bottleneck-b1"/>
  <rect class="fig-box" id="bottleneck-b1" x="6.5" y="52.5" width="96" height="24" rx="4"/>
  <text class="fig-note" x="54" y="68" text-anchor="middle">3 by 3, 256</text>
  <path class="fig-line" d="M54 77 V88" marker-end="url(#bottleneck-arrow)" data-to="bottleneck-b2"/>
  <rect class="fig-box" id="bottleneck-b2" x="6.5" y="88.5" width="96" height="24" rx="4"/>
  <text class="fig-note" x="54" y="104" text-anchor="middle">3 by 3, 256</text>
  <path class="fig-line" d="M54 113 V162" marker-end="url(#bottleneck-arrow)" data-to="bottleneck-addl"/>
  <path class="fig-line" d="M54 44 H116 V172 H64" marker-end="url(#bottleneck-arrow)" data-to="bottleneck-addl"/>
  <circle class="bottleneck-add" id="bottleneck-addl" cx="54" cy="172" r="10"/>
  <path class="bottleneck-plus" d="M48 172 H60 M54 166 V178"/>
  <path class="fig-line" d="M54 182 V196" marker-end="url(#bottleneck-arrow)"/>
  <text class="fig-note" x="54" y="210" text-anchor="middle">256 channels out</text>
  <text class="fig-text" x="54" y="232" text-anchor="middle">1,180,160</text>
  <text class="fig-note" x="54" y="246" text-anchor="middle">parameters</text>
  </g>
  <text class="fig-text" x="210" y="16" text-anchor="middle">bottleneck block</text>
  <text class="fig-note" x="210" y="34" text-anchor="middle">256 channels in</text>
  <path class="fig-line" d="M210 40 V52" marker-end="url(#bottleneck-arrow)" data-to="bottleneck-t1"/>
  <rect class="bottleneck-thin" id="bottleneck-t1" x="198.5" y="52.5" width="24" height="24" rx="4"/>
  <text class="fig-text" x="192" y="68" text-anchor="end">1 by 1, 64</text>
  <path class="fig-line" d="M210 77 V88" marker-end="url(#bottleneck-arrow)" data-to="bottleneck-t2"/>
  <rect class="bottleneck-thin" id="bottleneck-t2" x="198.5" y="88.5" width="24" height="24" rx="4"/>
  <text class="fig-text" x="192" y="104" text-anchor="end">3 by 3, 64</text>
  <path class="fig-line" d="M210 113 V124" marker-end="url(#bottleneck-arrow)" data-to="bottleneck-t3"/>
  <rect class="fig-box" id="bottleneck-t3" x="162.5" y="124.5" width="96" height="24" rx="4"/>
  <text class="fig-note" x="210" y="140" text-anchor="middle">1 by 1, 256</text>
  <path class="fig-line" d="M210 149 V162" marker-end="url(#bottleneck-arrow)" data-to="bottleneck-addr"/>
  <path class="fig-line" d="M210 44 H274 V172 H220" marker-end="url(#bottleneck-arrow)" data-to="bottleneck-addr"/>
  <circle class="bottleneck-add" id="bottleneck-addr" cx="210" cy="172" r="10"/>
  <path class="bottleneck-plus" d="M204 172 H216 M210 166 V178"/>
  <path class="fig-line" d="M210 182 V196" marker-end="url(#bottleneck-arrow)"/>
  <text class="fig-note" x="210" y="210" text-anchor="middle">256 channels out</text>
  <text class="fig-text" x="210" y="232" text-anchor="middle">70,016</text>
  <text class="fig-note" x="210" y="246" text-anchor="middle">parameters</text>
</svg>
```
