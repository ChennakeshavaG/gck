---
title: "[Draft] Residual connections, and the CNNs everyone builds on"
date: 2026-12-20
description: "From LeNet to VGG, image networks grew deeper with the same pipeline of convolution, pooling and a fully connected end, until extra layers began to make training worse. ResNet's shortcut, which adds a block's input to its output, gives the gradient a direct path back and lets networks of 50 to 152 layers train. These designs are where a new image model usually starts."
---

All the parts of a CNN are now in place: convolution and ReLU ([Convolution, ReLU and pooling, one step at a time](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/)), stride and padding ([Stride, padding and the output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/)), the 1 by 1 convolution ([The 1 x 1 convolution, bottlenecks and the Inception module](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/)) and the fully connected end ([How a CNN is built: layers of features, pooling, and the fully connected end](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/)). A few published networks put these parts together in ways that later designs copy. From 1998 to 2015 each new one was deeper than the one before, until adding layers to a plain stack began to make training worse. The residual connection, a shortcut that adds a block's input to its output, removed that limit, and nearly every deep network since uses it.

## Six networks, 1998 to 2015

```figure
timeline
Six well-known CNNs in order of year, with their depth drawn to scale. Depth grew from 5 layers to 152, while the parameter count went up and down.
```

**LeNet-5** (1998) read handwritten digits. **AlexNet** (2012) made CNNs the standard method for photos. **VGG** (2014) used only 3 by 3 kernels. **GoogLeNet** (2014) was built from Inception modules, parallel branches of different kernel sizes ([The 1 x 1 convolution, bottlenecks and the Inception module](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/)). **ResNet** (2015) added residual connections and comes in several depths, of which ResNet-50 and ResNet-152 are the most used. AlexNet, GoogLeNet and ResNet each won the competition of their year on ImageNet, the large labelled photo collection of [Transfer learning, and what CNNs are used for](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/).

Depth here counts the layers that have weights, convolutions and fully connected layers; pooling layers have none and are not counted. The parameter counts do not follow the depth. VGG-16 has 16 layers and 138 million parameters, and GoogLeNet has 22 layers and about 5 million, because most of VGG's parameters sit in its large fully connected end ([Counting the parameters of a CNN, layer by layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/)), while GoogLeNet ends in a single small fully connected layer and squeezes its channels with 1 by 1 convolutions before each costly layer. ResNet-152 is three times as deep as ResNet-50 and has a little over twice its parameters.

## LeNet, AlexNet and VGG: one pipeline, deeper each time

```figure
families
The layers of LeNet-5, AlexNet and VGG-16 in order, drawn on one scale. All three repeat convolution and pooling and end in three fully connected layers; each is longer than the one before.
```

The three networks have the shape of [How a CNN is built: layers of features, pooling, and the fully connected end](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/): convolution and pooling repeated, then flatten, then fully connected layers and a softmax. What changes is the size of the input, the number of convolutions between poolings, and the kernel sizes.

### LeNet-5, traced layer by layer

LeNet-5 is the best-known early CNN, the version that was put to work reading the amounts on bank cheques. It was trained on MNIST, a standard set of handwritten digits 0 to 9 in grayscale. Its input is 32 by 32 with one channel. It used sigmoid or tanh activations, and average pooling, which it called subsampling. [How a CNN is built: layers of features, pooling, and the fully connected end](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/#shapes-through-a-small-cnn) took a colour version of its first two layers to 14 by 14 by 6. The table carries on to the end, with the output-size rule of [Stride, padding and the output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/) and the counting rules of [Counting the parameters of a CNN, layer by layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/). Every convolution uses 5 by 5 kernels at stride 1 with no padding, and every pooling is 2 by 2 at stride 2.

| Layer | Output | Parameters |
| --- | --- | --- |
| input | $32 \times 32 \times 1$ | 0 |
| conv, 6 filters | $28 \times 28 \times 6$, since $32 - 5 + 1 = 28$ | $(5 \cdot 5 \cdot 1 + 1) \cdot 6 = 156$ |
| pool | $14 \times 14 \times 6$ | 0 |
| conv, 16 filters | $10 \times 10 \times 16$, since $14 - 5 + 1 = 10$ | $(5 \cdot 5 \cdot 6 + 1) \cdot 16 = 2{,}416$ |
| pool | $5 \times 5 \times 16$, flattened to 400 | 0 |
| fully connected | 120 | $400 \cdot 120 + 120 = 48{,}120$ |
| fully connected | 84 | $120 \cdot 84 + 84 = 10{,}164$ |
| output | 10, one per digit | $84 \cdot 10 + 10 = 850$ |
| total | | 61,706 |

Five layers have weights, two convolutions and three fully connected layers, and the total is about 60 thousand. The 5 in the name is a version number: LeNet-1 and LeNet-4 came before it. The 1998 network differed from the table in small ways, with about 60,000 parameters of its own, and its shapes are the same.

### AlexNet: bigger, with ReLU

AlexNet kept the pipeline and scaled it up to colour photos of 227 by 227 and 1,000 classes. It had five convolutions and three fully connected layers, eight layers with weights. It brought in these changes, all but the last kept by later networks:

- ReLU in place of sigmoid and tanh, which trains faster in a deep network because its slope is 1 wherever it is active ([Choosing activation functions: slopes, the vanishing gradient and ReLU](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/)).
- Dropout, which switches off a random set of nodes at each training step, in the fully connected layers ([Using the trained model, and learning that generalises](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/)).
- Data augmentation: more training images made by flipping and cropping the ones there are ([Transfer learning, and what CNNs are used for](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/)).
- Training on GPUs, graphics cards that do many multiplications at once.
- Local response normalization, a rescaling across neighbouring channels, later dropped.

Its error on ImageNet was 15.3 percent, measured as the top-5 error: the share of test photos whose true class is not among the five classes the network scores highest, which is one minus the top-5 accuracy of [Scoring a multi-class model: per-class metrics, averages and top-K](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/06-scoring-a-multi-class-model/#top-k-accuracy). Its shapes follow from the output-size formula:

| Layer | Setting | Output |
| --- | --- | --- |
| conv 1 | 96 filters of $11 \times 11$, stride 4 | $(227 - 11)/4 + 1 = 55$, so $55 \times 55 \times 96$ |
| pool | $3 \times 3$, stride 2 | $(55 - 3)/2 + 1 = 27$, so $27 \times 27 \times 96$ |
| conv 2 | 256 filters of $5 \times 5$, same padding | $27 \times 27 \times 256$ |
| pool | $3 \times 3$, stride 2 | $13 \times 13 \times 256$ |
| conv 3 to 5 | 384, 384, 256 filters of $3 \times 3$, same | $13 \times 13 \times 256$ |
| pool | $3 \times 3$, stride 2 | $6 \times 6 \times 256 = 9{,}216$ values |
| fully connected | 4,096, then 4,096, then 1,000 | softmax over 1,000 classes |

The input is often given as 224 by 224, but 227 is the size for which the first layer's sum comes out whole. Its pools are overlapping pooling: windows 3 wide moved 2 at a time ([Convolution, ReLU and pooling, one step at a time](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/)). Counted with the rules of [Counting the parameters of a CNN, layer by layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/), these layers hold 62,378,344 parameters, and 58,631,144 of them, 94 percent, are in the three fully connected layers. The original split three of its convolutions into two halves, one per GPU, which brings the total to about 61 million, the 60 million usually quoted.

### VGG: only 3 by 3 kernels

VGG made the design uniform. Every convolution is 3 by 3 at stride 1 with same padding, so it keeps the size of its input, and every pooling is 2 by 2 at stride 2, so it halves it. VGG-16 has 13 convolutions in five groups and three fully connected layers:

| Group | Convolutions | Shape after the group's pooling |
| --- | --- | --- |
| 1 | 2 of 64 filters | $112 \times 112 \times 64$ |
| 2 | 2 of 128 filters | $56 \times 56 \times 128$ |
| 3 | 3 of 256 filters | $28 \times 28 \times 256$ |
| 4 | 3 of 512 filters | $14 \times 14 \times 512$ |
| 5 | 3 of 512 filters | $7 \times 7 \times 512$ |

The input is 224 by 224 by 3, and the end is fully connected layers of 4,096, 4,096 and 1,000. Two 3 by 3 layers in a row see the same 5 by 5 patch as one 5 by 5 layer, with fewer weights and an extra ReLU ([The receptive field: how much of the image one value sees](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/#why-stack-small-kernels) works the numbers). [Counting the parameters of a CNN, layer by layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/#a-deeper-cnn-and-where-the-parameters-live) adds up VGG-16's 138 million, almost 90 percent of them in the fully connected end. VGG-19 adds one convolution to each of the last three groups.

## The depth problem

```figure
degrade
Training error over training for a plain network of 20 layers and one of 56 layers. The deeper network, highlighted, ends with the higher error on its own training data. The curves show the shape of the result, not measured values.
```

Going from 8 layers to 16 improved accuracy, but adding still more layers to a plain stack does not keep helping. The ResNet paper showed it twice. On CIFAR-10, a set of 60,000 small photos of 32 by 32 in 10 classes, a plain stack of 56 layers ended training with a higher error on its own training data than a stack of 20. On ImageNet, a plain stack of 34 layers did worse than one of 18. This is degradation, defined in [Choosing activation functions: slopes, the vanishing gradient and ReLU](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/#when-gradients-grow-instead). It is not overfitting: an overfitted network does well on its training data and badly on new data, while this one does worse on the training data itself. The extra layers make the network harder to optimise.

The deeper network could in principle do at least as well as the shallow one. Copy the 20 trained layers, and let the other 36 pass their input through unchanged: each of them would compute the identity, $H(x) = x$. Training does not find that solution. A stack of convolutions and ReLUs, starting from random weights, finds it hard to learn to output exactly what it was given.

## The residual block

```figure
block
A plain block learns the whole mapping H(x). A residual block learns F(x), and an identity shortcut adds the input x back at the end, so y = F(x) + x.
```

A **residual block** is a few layers whose input is also carried around them and added to their output:

$$
y = F(x) + x
$$

Here $x$ is the block's input, a stack of feature maps, $F(x)$ is what the block's layers compute from it, and $y$ is the block's output, of the same shape as $x$. The path that carries $x$ around the layers is the **identity shortcut**, and the addition at the end, value by value, is a **residual connection**, also called a **skip connection**, because $x$ skips over the layers. The shortcut has no weights.

Call $H(x)$ the mapping the block should compute. A plain block must learn $H(x)$ directly. A residual block computes $H(x) = F(x) + x$, so its layers learn only the difference

$$
F(x) = H(x) - x
$$

which is called the **residual**: what is left of the wanted output once the input is taken away. The word has the same sense as the residual of a regression line, the part the prediction leaves over ([The cost function](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-03/10-the-cost-function/)).

When the best thing for a block is to pass its input on, its layers only have to learn $F(x) = 0$, which they reach by moving their weights towards zero. That is much easier than building the identity out of convolutions and ReLUs. So a residual block added to a network costs little in the worst case: it learns to do nothing, and the deeper network behaves like the shallower one. In Java terms, a plain block is `y = f(x)`, and a residual block is `y = x.plus(f(x))`, where `f` only has to describe the change.

The **basic block** of ResNet-18 and ResNet-34 has two 3 by 3 convolutions, with 64 filters each in the first stage. Each convolution is followed by batch normalization, which rescales the values of each mini-batch to a steady mean and spread ([Using the trained model, and learning that generalises](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/05-inference-and-generalising/)). A ReLU sits between the two convolutions, and a second ReLU comes after the addition. In order: convolution, batch normalization, ReLU, convolution, batch normalization, add $x$, ReLU.

### A residual block on three numbers

Take an input with three values, $x = [4, -2, 3]$, and suppose the block's layers give $F(x) = [1.5, 2, -1]$. The second column shrinks $F$ to zero, the case of a block that has learned to do nothing.

| Step | $F$ as given | $F = 0$ |
| --- | --- | --- |
| $x$ | $[4, -2, 3]$ | $[4, -2, 3]$ |
| $F(x)$ | $[1.5, 2, -1]$ | $[0, 0, 0]$ |
| $F(x) + x$ | $[5.5, 0, 2]$ | $[4, -2, 3]$ |
| $y = \text{ReLU}$ | $[5.5, 0, 2]$ | $[4, 0, 3]$ |

The first column adds value by value: $4 + 1.5 = 5.5$, $-2 + 2 = 0$ and $3 - 1 = 2$, and ReLU changes nothing, since no value is negative. In the second column, $F(x) + x$ is $x$ itself, but the final ReLU turns the $-2$ into 0, so $y$ is not exactly $x$. Inside a real ResNet this case does not arise: the input to every block is the output of the ReLU that ends the block before it, so it has no negative values, and $F = 0$ gives $y = x$ exactly.

## Why the shortcut helps the gradient

Backpropagation multiplies the local slopes of the layers it passes back through, so twenty layers each with a slope of about 0.5 leave layer 1 with

$$
0.5^{20} = \frac{1}{1{,}048{,}576} \approx 9.5 \times 10^{-7}
$$

of the gradient at the output, about a millionth. This is the vanishing gradient of [How gradients shrink with depth, and the derivatives to remember](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/03-gradient-flow-and-the-derivatives-to-remember/), and [Choosing activation functions: slopes, the vanishing gradient and ReLU](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/05-activation-functions-and-the-vanishing-gradient/#fig-grow) draws this same 0.5 over 20 layers. The early layers barely learn.

In a residual block, $y = F(x) + x$, and the slope of a sum is the sum of the slopes. The slope of $x$ with respect to itself is 1, so for one value

$$
\frac{\partial y}{\partial x} = 1 + \frac{\partial F}{\partial x}
$$

and by the chain rule the gradient passed back through the block is

$$
\frac{\partial L}{\partial x} = \frac{\partial L}{\partial y} \left( 1 + \frac{\partial F}{\partial x} \right)
$$

Here $L$ is the loss, $\partial L / \partial y$ is the gradient arriving at the block's output, and $\partial F / \partial x$ is the slope through the block's own layers. For a stack of values the 1 becomes the identity matrix, but the idea is the same. Here $y$ is the sum before the final ReLU. That ReLU has a slope of 1 wherever it is active, as it is for the positive values inside a ResNet, so there it leaves the factor unchanged.

In a plain network the factor for a layer is its slope alone; when that is small, the product over many layers vanishes. In a residual network the factor for a block is 1 plus the slope of its layers. When those layers have a small slope, the factor stays close to 1. Their slope is usually small: batch normalization and small starting weights keep $F(x)$ a small change to $x$, which is why the example uses 0.05 per block and not the plain chain's 0.5. With $\partial F / \partial x = 0.05$ in each of 20 blocks the product is $1.05^{20} \approx 2.65$, and with $-0.05$ it is $0.95^{20} \approx 0.36$. Either way layer 1 gets a gradient of usable size, where the plain chain gave it a millionth.

```figure
paths
Two residual blocks offer the gradient four paths back, with factors 1, a, b and a times b. The highlighted path takes both shortcuts and keeps a factor of 1. A plain chain has only the path a times b.
```

Multiplying out the factors of two blocks shows where the 1 comes from. Write $a$ and $b$ for the slopes of the two blocks' layers:

$$
(1 + a)(1 + b) = 1 + a + b + ab
$$

Each term is one path between the input and the output; the figure's arrows point forward, and the gradient travels each path backwards. The 1 is the path through both shortcuts, $a$ goes through the first block's layers and the second shortcut, $b$ the other way round, and $ab$ goes through both blocks' layers. A plain network of the same layers has only the $ab$ path. With 20 blocks there are $2^{20}$, about a million, paths, and one of them carries the gradient back with a factor of exactly 1, however small the slopes of the layers are. The other terms can add to it or partly cancel it; the shortcut removes the single long product of small factors that a plain chain depends on.

There are three ways of seeing why residual networks train well, and they agree:

- The shortcuts give the gradient a direct path back to the early layers.
- A network of $n$ blocks behaves somewhat like a group of $2^n$ networks of many different depths that share their weights, one network per path.
- A later block receives the earlier features unchanged, through the shortcut, so it can refine them and does not have to rebuild them.

Vanishing gradients are one cause of degradation, and the one that can be worked by hand. Degradation also appears in plain networks whose gradients are kept a healthy size by batch normalization; there the explanation is the one given with the residual block above, that a residual block can learn the identity easily.

With residual blocks, networks of 50 to 152 layers trained well, and networks of over 1,000 layers were trained as a test. ResNet won ImageNet in 2015 with a top-5 error of 3.6 percent, against AlexNet's 15.3 three years before. Shortcuts of the same kind are now in almost every deep network, transformers (the networks behind language models) included. Two other image networks use them in a different form. **DenseNet** joins each layer to the outputs of all the layers before it in its block, by stacking their feature maps rather than adding them. **U-Net**, a network for labelling every pixel, is an encoder-decoder: its first half shrinks the image to features, and its second half grows them back to full size. It carries the feature maps of each stage of its shrinking half across to the stage of the same size in its growing half.

## When the shapes do not match

```figure
project
A residual block that takes x, 56 by 56 by 64, to y, 28 by 28 by 128. The shortcut, highlighted, goes through a 1 by 1 convolution with stride 2, so that both paths give the same shape and can be added.
```

The addition $F(x) + x$ needs $F(x)$ and $x$ to have the same shape. Where a stage of the network halves the size and doubles the channels, the block's first convolution uses stride 2 and twice the filters, so $F(x)$ comes out at 28 by 28 by 128 while $x$ is 56 by 56 by 64. The fix is a **projection shortcut**: the shortcut goes through a 1 by 1 convolution with stride 2 and 128 filters.

$$
y = F(x) + W_s x
$$

Here $W_s x$ stands for that 1 by 1 convolution applied to $x$. Stride 2 halves the size, $\lfloor (56 - 1)/2 \rfloor + 1 = 28$, and the 128 filters give 128 channels. It costs $(1 \cdot 1 \cdot 64 + 1) \cdot 128 = 8{,}320$ parameters, little next to the 3 by 3 layers of the block. The bottleneck networks, ResNet-50 and deeper, also need a projection in their very first block, where 64 channels come in and 256 go out. Every other block keeps the plain identity shortcut.

## The bottleneck block

```figure
bottleneck
Two residual blocks on 256 channels, each with a shortcut that adds its input back at the end, and with box widths in proportion to their channels. The bottleneck block squeezes to 64 channels, does its 3 by 3 work there and expands back, for about a seventeenth of the parameters.
```

ResNet-50, ResNet-101 and ResNet-152 use a cheaper block. A **bottleneck block** has three convolutions: a 1 by 1 that cuts the channels from 256 to 64, a 3 by 3 that does the spatial work on 64 channels, and a 1 by 1 that brings them back to 256 so that the shortcut can add $x$. A 1 by 1 convolution mixes the channels at each pixel and keeps the size of the map ([The 1 x 1 convolution, bottlenecks and the Inception module](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/)). The costly 3 by 3 layer pays for 64 channels in and out instead of 256.

### The parameters and work of a basic and a bottleneck block

Both blocks take 56 by 56 by 256 and give 56 by 56 by 256. The basic block has two 3 by 3 convolutions of 256 filters; the bottleneck block has 1 by 1 to 64, 3 by 3 with 64, and 1 by 1 to 256. The bottleneck's three layers have 16,448, 36,928 and 16,640 parameters, 70,016 in all, as counted in [The 1 x 1 convolution, bottlenecks and the Inception module](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/#the-3-by-3-bottleneck-on-56-by-56-by-256-with-biases). The basic block, with the rule $(K \cdot K \cdot C_{in} + 1) \cdot C_{out}$:

$$
\begin{aligned}
\text{basic, each layer} &= (3 \cdot 3 \cdot 256 + 1) \cdot 256 = 590{,}080 \\
\text{basic, both layers} &= 2 \times 590{,}080 = 1{,}180{,}160
\end{aligned}
$$

The ratio is $1{,}180{,}160 / 70{,}016 \approx 16.9$, so the bottleneck block has about a seventeenth of the parameters.

The work is counted in multiply-adds, one multiplication and the addition that follows it ([The 1 x 1 convolution, bottlenecks and the Inception module](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/#multiplications-as-well-as-weights)). One output value of a filter of $K \times K \times C_{in}$ weights takes $K \cdot K \cdot C_{in}$ of them, so one output position of a layer takes $K \cdot K \cdot C_{in} \cdot C_{out}$. Each map has $56 \times 56 = 3{,}136$ positions, and biases are left out:

For one output position:

$$
\begin{aligned}
\text{basic} &= 2 \times (9 \cdot 256 \cdot 256) = 1{,}179{,}648 \\
\text{bottleneck} &= 256 \cdot 64 + 9 \cdot 64 \cdot 64 + 64 \cdot 256 \\
&= 16{,}384 + 36{,}864 + 16{,}384 = 69{,}632
\end{aligned}
$$

and for all 3,136 positions:

$$
\begin{aligned}
\text{basic} &= 3{,}136 \times 1{,}179{,}648 = 3{,}699{,}376{,}128 \\
\text{bottleneck} &= 3{,}136 \times 69{,}632 = 218{,}365{,}952
\end{aligned}
$$

That is about 3.70 billion multiply-adds against 0.22 billion. The 3,136 positions cancel in the ratio, so it is $1{,}179{,}648 / 69{,}632 \approx 16.9$ again. Both ratios are 16.9 when rounded (16.86 and 16.94).

The saving of about 8.4 times also quoted for this block compares it with a single 3 by 3 layer of 256 channels (8.5 if the biases are left out) ([The 1 x 1 convolution, bottlenecks and the Inception module](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/#the-3-by-3-bottleneck-on-56-by-56-by-256-with-biases)).

## The ResNet family

Every ResNet has the same frame. A first convolution of 64 filters of 7 by 7 at stride 2 takes 224 by 224 to 112 by 112 ([Stride, padding and the output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/#output-sizes-in-well-known-networks)), and a 3 by 3 max pooling at stride 2 takes it to 56 by 56. Four stages of residual blocks follow; each stage after the first halves the size and doubles the channels, with a projection shortcut in its first block (in the bottleneck networks the very first block has one too). The end is global average pooling, which reduces each map to its mean ([The 1 x 1 convolution, bottlenecks and the Inception module](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/)), and one fully connected layer of 1,000 outputs. Only the block type and the number of blocks per stage differ:

| Network | Block | Blocks in the four stages | Layers with weights | Parameters |
| --- | --- | --- | --- | --- |
| ResNet-18 | basic, 2 convolutions | 2, 2, 2, 2 | $8 \cdot 2 + 2 = 18$ | 11.7 million |
| ResNet-34 | basic, 2 convolutions | 3, 4, 6, 3 | $16 \cdot 2 + 2 = 34$ | 21.8 million |
| ResNet-50 | bottleneck, 3 | 3, 4, 6, 3 | $16 \cdot 3 + 2 = 50$ | 25.6 million |
| ResNet-101 | bottleneck, 3 | 3, 4, 23, 3 | $33 \cdot 3 + 2 = 101$ | 44.5 million |
| ResNet-152 | bottleneck, 3 | 3, 8, 36, 3 | $50 \cdot 3 + 2 = 152$ | about 60 million |

The name is the layer count: the blocks times their convolutions, plus 2 for the first convolution and the last fully connected layer. ResNet-101's 23 blocks are in its third stage of blocks, the one at 14 by 14; with 4 blocks in the stage before it the count comes to 101. The basic blocks work on 64, 128, 256 and 512 channels; the bottleneck blocks give out 256, 512, 1,024 and 2,048. ResNet-50 has fewer parameters than VGG-16 with three times the depth, for the same reasons as GoogLeNet.

## Patterns that good designs share

Five patterns recur in the networks above and in most designs since. Each one trades between how much the network can learn, how much computing and memory it needs, and how stably it trains.

| Pattern | What it means | Where to read more |
| --- | --- | --- |
| Shrink the grid, add channels | halve the height and width and double the channels at each stage, by pooling or a strided convolution | [Convolution across colour channels, and stacks of feature maps](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/#through-the-network-smaller-maps-more-channels) |
| Repeat one block | VGG repeats 3 by 3 convolutions and a pooling; ResNet repeats a residual block | the sections above |
| Skip connections | add the input of a block to its output | [The residual block](#the-residual-block) |
| Bottlenecks | 1 by 1 convolutions around the costly layer | [The bottleneck block](#the-bottleneck-block), and [The 1 x 1 convolution, bottlenecks and the Inception module](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/) |
| Several scales at once | parallel branches of 1 by 1, 3 by 3, 5 by 5 and pooling, joined | [The 1 x 1 convolution, bottlenecks and the Inception module](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/) |

Repeating one block works like a library function called many times: it is designed and tested once, and the network is scaled by calling it more often, which is how ResNet-18 becomes ResNet-152.

How deep a network should be depends on three things. A simple task needs few layers: 5 to 10 are enough for MNIST, while ImageNet's 1,000 classes take 50 to 152. A small data set calls for a shallow network or a pre-trained one, since a deep network trained from scratch on fewer than about 10,000 images tends to overfit; 10,000 to 100,000 images suit 20 to 50 layers, and over a million suit 50 to 200. The computing budget sets the last limit: a phone runs networks of a few million parameters such as MobileNet and EfficientNet-B0, a server runs ResNet-50 or VGG-16, and a data centre runs ResNet-152 and larger. These are rough guides; the rule behind them is to start shallow, and to add depth when the network underfits (does badly even on its training data) and there is enough data.

Each of the well-known networks has a use it suits:

| Network | Parameters | What it suits |
| --- | --- | --- |
| LeNet-5 | 60 thousand | digits and other simple tasks |
| AlexNet | 60 million | ImageNet in 2012; now mostly history |
| VGG-16 | 138 million | high accuracy, and features for other tasks |
| ResNet-50 | 25.6 million | general use |
| ResNet-152 | 60 million | the highest accuracy of these |
| EfficientNet-B0 | about 5 million | phones and other small devices |

### Deeper or wider

Depth is the number of layers, and width the number of channels in each layer ([Depth, width and designing a network that trains well](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/06-depth-width-and-training-in-practice/) set the two against each other for fully connected networks).

| | Deeper | Wider |
| --- | --- | --- |
| Features | more levels, each built on the one below | more features at the same level |
| Receptive field | grows with each layer | stays the same |
| Parameters | grow in proportion to the layers added | grow with the square of the channels, since a layer has $K^2 C_{in} C_{out}$ weights |
| Training | harder, unless there are skip connections | easier |
| Overfitting risk | lower, if regularized | higher |
| Speed | layers run one after another | more work per layer, done in parallel |

ResNet-50 is deep, with 50 layers of 256 to 2,048 channels. Wide ResNet goes the other way, with 16 to 28 layers and up to 10 times the channels. Depth suits large, varied data sets and tasks with many levels of features, when skip connections and enough computing are available. Width suits smaller, more uniform data, the need for fast training and use, and networks that must stay shallow; the many filters of a wide layer learn different patterns side by side, a little like several models whose answers are combined. Both matter, and the best balance depends on the task. EfficientNet scales depth, width and the input's resolution together, by fixed ratios chosen so that each step roughly doubles the computation.

### A way to decide

1. Start from a proven design, such as ResNet or EfficientNet, and from its trained weights where possible ([Transfer learning, and what CNNs are used for](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/)).
2. Estimate what is needed. The size of the data limits the depth, the computing budget sets the balance of width and depth, and the input's resolution sets how large a receptive field is needed ([The receptive field: how much of the image one value sees](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/)).
3. Adjust one thing at a time. Underfitting: add depth or width. Overfitting: regularize first, with dropout or data augmentation, before making the network smaller ([Fitting too little and too much: bias, variance and overfitting](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/)). Too slow: cut the width or use cheaper blocks.

## Choosing a network for a task

Try each case before reading the answer column.

| Case | A reasonable choice | Why |
| --- | --- | --- |
| A hospital has 2,000 labelled chest X-rays | a pre-trained ResNet or EfficientNet, fine-tuned, with heavy data augmentation | a deep network is needed for fine detail, and 2,000 images are far too few to train one from scratch |
| A phone app must classify in real time | a light network, MobileNet or EfficientNet-B0, with 1 by 1 bottlenecks | a phone has little memory and computing, so the network must have few parameters and little work |
| Road segmentation in satellite images | dilated convolutions, or an encoder-decoder with skip connections such as U-Net | every pixel needs a label, so the map must keep its resolution while seeing wide context ([Dilated convolution: a wider view for the same weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/05-dilated-convolution/)) |
| Training error rises as layers are added | add residual connections and batch normalization | that is degradation, which skip connections fix |

## What to remember

- LeNet-5 (1998, 5 layers, about 60 thousand parameters), AlexNet (2012, 8, about 60 million), VGG-16 (2014, 16, 138 million), GoogLeNet (2014, 22, 5 million) and ResNet (2015, 50 to 152 layers, 25.6 to 60 million) all follow the pipeline of convolution, pooling and a classifier at the end.
- AlexNet brought ReLU, dropout, data augmentation and GPUs. VGG uses only 3 by 3 convolutions at stride 1 with same padding and 2 by 2 pooling.
- A deeper plain network can have a higher training error than a shallower one: degradation, an optimisation problem and not overfitting.
- A residual block computes $y = F(x) + x$; its layers learn the residual $F(x) = H(x) - x$, and learning to do nothing only needs $F = 0$.
- The block's slope is $1 + \partial F / \partial x$, so the gradient has a path back with a factor of 1 through every block. Twenty plain layers of slope 0.5 leave $0.5^{20} \approx 9.5 \times 10^{-7}$.
- When the shapes differ, a projection shortcut, a 1 by 1 convolution with stride 2, matches them.
- A bottleneck block (1 by 1 down to 64, 3 by 3, 1 by 1 up to 256) has 70,016 parameters against 1,180,160 for a basic block on 256 channels, about 16.9 times fewer, and about 16.9 times less work.
- A ResNet's name counts its layers: blocks times convolutions per block, plus 2.

## Test yourself

1. A residual block gets $x = [2, 0, 1]$, and its layers give $F(x) = [-1, 3, 0.5]$. Work out $y$, with the final ReLU. Then work out $y$ when the layers give $F(x) = 0$, and say why the answer is exactly $x$ here.
2. A plain network has 30 layers, each with a local slope of 0.6. What share of the gradient reaches layer 1? A residual network has 30 blocks whose layers each have a slope of 0.02. What factor does the product of the blocks' slopes give?
3. A residual block works on 14 by 14 by 512. Count the parameters of a basic block (two 3 by 3 convolutions of 512 filters) and of a bottleneck block (1 by 1 to 128, 3 by 3 with 128, 1 by 1 to 512), and their ratio.
4. Pick a design for each and say why: (a) 300 photos of rare birds to sort into 12 species; (b) a doorbell camera chip with very little memory that must spot people; (c) marking every pixel of a CT scan as tumour or not; (d) a ResNet built with bottleneck blocks in stages of 2, 2, 2, 2: how many layers does it have?
5. "The 56-layer network has a higher training error than the 20-layer one because it overfits." Say what is wrong with this sentence.
6. Draw from memory a residual block that takes 56 by 56 by 64 to 28 by 28 by 128. Mark the stride of each convolution, the shortcut, and the shape on each path just before the addition.
7. From [How a CNN is built: layers of features, pooling, and the fully connected end](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/): if LeNet-5's first layer read a colour image of 32 by 32 by 3, what would its output shape and parameter count be?

> **Answers.**
>
> 1. $F(x) + x = [1, 3, 1.5]$, and ReLU leaves it as it is, so $y = [1, 3, 1.5]$. With $F(x) = 0$, $F(x) + x = [2, 0, 1]$ and ReLU leaves it unchanged, since no value is negative. So $y = x$ exactly; it would differ only if $x$ had a negative value.
> 2. $0.6^{30} \approx 2.2 \times 10^{-7}$, about a five-millionth. In the residual network each block's factor is $1.02$, and $1.02^{30} \approx 1.81$: the gradient keeps a usable size.
> 3. Using $(K \cdot K \cdot C_{in} + 1) \cdot C_{out}$:
>
>    $$
>    \begin{aligned}
>    \text{basic} &= 2 \times (3 \cdot 3 \cdot 512 + 1) \cdot 512 = 4{,}719{,}616 \\
>    \text{1 by 1 to 128} &= (512 + 1) \cdot 128 = 65{,}664 \\
>    \text{3 by 3 with 128} &= (9 \cdot 128 + 1) \cdot 128 = 147{,}584 \\
>    \text{1 by 1 to 512} &= (128 + 1) \cdot 512 = 66{,}048
>    \end{aligned}
>    $$
>
>    The bottleneck block has $65{,}664 + 147{,}584 + 66{,}048 = 279{,}296$. The ratio is about 16.9, the same as on 256 channels, because both blocks scale with the square of the channels. The size of the map, 14 by 14, does not enter the count.
> 4. (a) A pre-trained network such as ResNet, fine-tuned, with data augmentation: 300 photos are far too few to train a deep network from scratch. (b) A light network such as MobileNet or EfficientNet-B0, with 1 by 1 bottlenecks, since memory and computing are the limit. (c) A segmentation network that keeps the resolution: an encoder-decoder with skip connections such as U-Net, or dilated convolutions. (d) $(2 + 2 + 2 + 2) \cdot 3 + 2 = 26$ layers.
> 5. Overfitting lowers the training error and raises only the error on new data. Here the training error itself is higher, which is degradation: the deeper plain network is harder to optimise. The fix is residual connections, not more regularization.
> 6. The main path: a 3 by 3 convolution of 128 filters at stride 2, then a 3 by 3 convolution of 128 filters at stride 1, giving 28 by 28 by 128. The shortcut: a 1 by 1 convolution of 128 filters at stride 2, also giving 28 by 28 by 128. The two are added, then ReLU.
> 7. The output is still $28 \times 28 \times 6$, since the size depends on the kernel, stride and padding and not on the input's channels. Each filter becomes $5 \times 5 \times 3$, so the parameters are $(5 \cdot 5 \cdot 3 + 1) \cdot 6 = 456$, against 156 for one channel.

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
