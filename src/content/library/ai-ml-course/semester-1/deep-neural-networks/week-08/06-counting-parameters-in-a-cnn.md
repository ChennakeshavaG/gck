---
title: "[Draft] Counting the parameters of a CNN, layer by layer"
date: 2026-12-20
description: "Each kind of layer in a CNN has one counting rule: a convolution learns (K x K x C_in + 1) x C_out numbers whatever the image size, pooling, flatten, ReLU and softmax learn none, and a fully connected layer learns its inputs times its outputs plus one bias per output. Adding them up for whole networks shows that most of the weights sit in the fully connected end."
---

A parameter is a number the network learns in training: a weight or a bias ([Instance-based and model-based learning](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/05-instance-based-and-model-based-learning/)). Counting them tells you how big a network is, how much memory its weights take, and how much data it needs to avoid overfitting. Two counts are already done: a fully connected layer has (inputs times neurons) weights plus one bias per neuron ([A network with two hidden layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/)), and 64 filters of 3 by 3 on a colour image have 1,792 ([Convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/)). A CNN mixes several kinds of layer. Each kind has one rule, and a whole network is counted by applying the rule to each layer in turn and adding.

## What each kind of layer learns

```figure
rules
The stages of a CNN from top to bottom, with what each one learns. Only the convolution and the fully connected layer, the highlighted boxes, have parameters. ReLU, pooling, flatten and softmax compute by a fixed rule and learn nothing.
```

**Convolution.** A filter on an input with $C_{in}$ channels has one $K \times K$ slice per channel and one bias for the whole filter ([Convolution across colour channels, and stacks of feature maps](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/)). A layer has $C_{out}$ such filters, one per output channel, so its **parameter count** is

$$
\text{conv} = (K \times K \times C_{in} + 1) \times C_{out}
$$

where $K$ is the kernel size (the filter is $K$ by $K$), $C_{in}$ is the number of channels of the layer's input, the $1$ is the filter's bias, and $C_{out}$ is the number of filters. A layer built without biases drops the $+ 1$.

The height and width of the input, the stride and the padding do not appear in the formula, so the count is the same for a 32 by 32 image and a 1,024 by 1,024 one (parameter sharing, from [Convolution by hand](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/05-convolution-by-hand/)). The count grows with the square of $K$ and in proportion to both $C_{in}$ and $C_{out}$, so deep layers, where both channel counts are large, cost the most.

The $+ 1$ here is the bias. The output-size formula $\lfloor (n + 2p - k)/s \rfloor + 1$ also ends in $+ 1$, and that one counts the kernel's first position ([Stride, padding and the output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/)). The two have nothing to do with each other.

**Pooling, flatten, ReLU and softmax.** These compute by fixed rules with no weights or biases, so each has 0 parameters ([Convolution, ReLU and pooling, one step at a time](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/)). A pooling layer's pool size and stride are hyperparameters, chosen by the designer before training ([Judging a model, and the machine learning workflow](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-02/06-judging-a-model-and-the-workflow/)), not learned. A 2 by 2 max pool at stride 2 on $56 \times 56 \times 128$ gives $28 \times 28 \times 128$ and has 0 parameters, and so does a 2 by 2 average pool. Flatten only lays the values out in one row, ReLU computes $\max(0, z)$ for each value, and softmax turns scores into probabilities by a fixed formula.

**Fully connected.** FC is short for fully connected: a layer in which every input is joined to every output by its own weight. In a CNN the first one reads the flattened row and later ones map it to class scores. Its count is the same as in [A network with two hidden layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/): a weight for every pair of input and output, and one bias per output,

$$
\text{FC} = n_{in} \times n_{out} + n_{out} = n_{out}\,(n_{in} + 1)
$$

where $n_{in}$ is the number of inputs and $n_{out}$ the number of outputs. In matrix form the layer computes $\mathbf{y} = f(\mathbf{W}\mathbf{x} + \mathbf{b})$, with one row of the weight matrix $\mathbf{W}$ and one entry of the bias vector $\mathbf{b}$ per output, and $f$ the activation.

The figure works a small one: three inputs, two outputs.

```figure
fc
A fully connected layer with 3 inputs and 2 outputs. Each of the 6 lines carries its own weight, and each output, highlighted, has one bias. The outputs before ReLU are 1.6 and -0.6; after ReLU they are 1.6 and 0.
```

The input is $\mathbf{x} = (2, -1, 3)$, the first row of $\mathbf{W}$ is $(0.5, -0.2, 0.1)$, the second is $(-0.3, 0.4, 0.2)$, and $\mathbf{b} = (0.1, -0.2)$. Each output is one row of $\mathbf{W}$ times $\mathbf{x}$, plus its bias:

$$
\begin{aligned}
z_1 &= 0.5(2) + (-0.2)(-1) + 0.1(3) + 0.1 = 1.0 + 0.2 + 0.3 + 0.1 = 1.6 \\
z_2 &= (-0.3)(2) + 0.4(-1) + 0.2(3) - 0.2 = -0.6 - 0.4 + 0.6 - 0.2 = -0.6
\end{aligned}
$$

ReLU keeps 1.6 and turns $-0.6$ into 0, so $\mathbf{y} = (1.6, 0)$. The layer has $3 \times 2 = 6$ weights and 2 biases, 8 parameters. The biases sit on the outputs: there is one per output neuron, however many inputs it reads.

A parameter is not the same as a value the layer computes. A layer's parameters are fixed once training ends and are shared by every image; the values it computes, its activations ([Stride, padding and the output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/)), are computed again for each image. A convolution with a few hundred parameters can produce tens of thousands of values per image, as the next example shows.

## Ten 3 by 3 filters on a 64 by 64 colour image

A first example asks for both numbers for one layer: the input is $64 \times 64 \times 3$, the layer has 10 filters of 3 by 3, no padding and stride 1. Work out the output shape and the parameter count before reading on.

```figure
layer
One layer, start to finish. Each filter spans all 3 channels of the input, so it has 27 weights and a bias. Ten filters give ten maps of 62 by 62. The filter is drawn enlarged.
```

The output side is $64 - 3 + 1 = 62$, and 10 filters give 10 maps, so the output is $62 \times 62 \times 10$, which is 38,440 values per image. Each filter is $3 \times 3 \times 3$ deep, because the input has 3 channels:

$$
(3 \times 3 \times 3 + 1) \times 10 = 28 \times 10 = 280
$$

The usual wrong answers each drop one term. Leaving out the bias gives $27 \times 10 = 270$. Forgetting that the filter spans the 3 channels as well gives $(9 + 1) \times 10 = 100$, or 90 without the bias. An output of $62 \times 62 \times 3$ confuses the input's channels with the output's: the depth of the output is the number of filters.

## A convolution layer against a fully connected layer on 28 by 28 by 64

The next example compares the two kinds of layer on the same input. The input is $28 \times 28 \times 64$. Count the parameters of a convolution of 128 filters of 5 by 5 with a bias each, then of a fully connected layer that maps the same input to 128 outputs, and find the ratio.

The convolution: each filter is $5 \times 5 \times 64$, which is 1,600 weights, plus one bias, so 1,601 parameters per filter, and

$$
1{,}601 \times 128 = 204{,}928
$$

The fully connected layer first flattens the input into $28 \times 28 \times 64 = 50{,}176$ values. Each of the 128 outputs has a weight for every one of them and one bias:

$$
\begin{aligned}
50{,}176 \times 128 + 128 &= 6{,}422{,}528 + 128 \\
&= 6{,}422{,}656
\end{aligned}
$$

```figure
ratio
The two counts on one linear scale. The fully connected layer needs 6,422,656 parameters; the convolution, the highlighted sliver, needs 204,928, about 31 times fewer.
```

The ratio is $6{,}422{,}656 / 204{,}928 \approx 31.3$, so the convolution needs about 31 times fewer parameters. The reason is in the two formulas. Each output of the fully connected layer has a weight for every one of the 50,176 input values, so its count contains $28 \times 28$. Each filter of the convolution reads only a 5 by 5 patch at a time and is reused at every position, so $28 \times 28$ does not appear in its count. On an input of $56 \times 56 \times 64$ the fully connected layer would need about four times as many parameters, 25,690,240 (the weights grow four times, the 128 biases stay), and the convolution still 204,928.

## Every layer of a small CNN, counted

A whole network is counted one layer at a time, with each layer's input taken from the output of the layer before. The network below classifies 32 by 32 colour images into 10 classes:

1. input $32 \times 32 \times 3$;
2. convolution, 16 filters of 5 by 5, padding 0, stride 1;
3. max pooling 2 by 2, stride 2;
4. convolution, 32 filters of 3 by 3, padding 1, stride 1;
5. max pooling 2 by 2, stride 2;
6. flatten;
7. fully connected to 10 outputs.

Before reading the table, guess which layer holds the most parameters.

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

The first convolution gives $(32 + 0 - 5)/1 + 1 = 28$. The second keeps the side at 14, because padding 1 is same padding for a 3 by 3 kernel: $(14 + 2 - 3)/1 + 1 = 14$. Its filters read the 16 maps of the layer before, so $C_{in} = 16$, not 3: each filter is $3 \times 3 \times 16 = 144$ weights plus a bias, 145, times 32. Taking $C_{in}$ from the image instead of from the layer just before is the most common slip in these counts.

```figure
ledger
The same network as bars of parameters, one bar per layer, on one scale. Pooling and flatten have none. The fully connected layer, highlighted, holds 15,690 of the 21,546, about 73 percent.
```

The fully connected layer alone holds $15{,}690 / 21{,}546 \approx 72.8$ percent of the network's parameters, though it is a single layer. The two convolutions, which find the local patterns, hold the other 27 percent. The demo in [How a CNN is built](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/#shapes-through-a-small-cnn) works out the shapes and convolution counts for settings you choose, if you want to check a network of your own.

## Flattening 3 by 3 by 7 into a layer of 10: one bias per output

The step from the last pooling to the first fully connected layer causes most mistakes, so it is worth one more small case. Suppose the last pooling leaves a stack of 7 maps, each 3 by 3, and the network must choose between 10 classes.

```figure
flat
The 63 values of the row, drawn as 7 cells, are each joined to all 10 outputs. The weights sit on the lines, 630 of them; the biases sit on the highlighted outputs, one each.
```

Flattening lays the $3 \times 3 \times 7$ values out as one row of $3 \times 3 \times 7 = 63$ values, as in [How a CNN is built](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/06-how-a-cnn-is-built/). The fully connected layer joins the 63 values to 10 outputs. Every pair of input and output gets a weight, $63 \times 10 = 630$, and each output gets one bias, so the layer has

$$
63 \times 10 + 10 = 640
$$

parameters. Writing $63 \times 10 + 63 = 693$ gives a bias to each input instead. That is the wrong way round: a bias is the number a neuron adds to its own weighted sum, so there is one per output neuron, as the ten highlighted outputs in the figure each have one.

## A deeper CNN, and where the parameters live

The next network has four layers with parameters. Each convolution uses padding 1, so it keeps the side, and a 2 by 2 pooling at stride 2 follows it and halves the side; the list gives each layer's input but does not name the pooling layers:

1. convolution, 32 filters of 3 by 3, on $32 \times 32 \times 3$;
2. convolution, 64 filters of 3 by 3, on $16 \times 16 \times 32$;
3. fully connected, 128 outputs, on the flattened $8 \times 8 \times 64$;
4. fully connected, 10 outputs, on 128.

The shapes up to the second pooling, $8 \times 8 \times 64$, are the ones worked in [Stride, padding and the output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/#the-shape-after-each-of-five-layers). The count needs only the channels and the flattened length, since pooling adds nothing:

| Layer | Working | Parameters |
| --- | --- | --- |
| conv 1 | $(3 \times 3 \times 3 + 1) \times 32 = 28 \times 32$ | 896 |
| conv 2 | $(3 \times 3 \times 32 + 1) \times 64 = 289 \times 64$ | 18,496 |
| FC 1 | $4{,}096 \times 128 + 128$ | 524,416 |
| FC 2 | $128 \times 10 + 10$ | 1,290 |
| total | | 545,098 |

FC 1 reads $8 \times 8 \times 64 = 4{,}096$ values. On its own it holds $524{,}416 / 545{,}098 \approx 96.2$ percent of the network, and the two convolutions together hold under 4 percent.

The same pattern holds in large networks. VGG-16, a well-known network of 2014 made of 13 convolution layers of 3 by 3 and three fully connected layers ([Residual connections, and the CNNs everyone builds on](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/)), ends its convolutions with $7 \times 7 \times 512$. Compare its largest convolution layer, 512 channels in and 512 out, with its first fully connected layer, 4,096 outputs on the flattened $7 \times 7 \times 512 = 25{,}088$ values:

$$
\begin{aligned}
\text{conv, } 512 \text{ to } 512 &: 3 \times 3 \times 512 \times 512 + 512 = 2{,}359{,}808 \\
\text{FC 1} &: 25{,}088 \times 4{,}096 + 4{,}096 = 102{,}764{,}544
\end{aligned}
$$

One fully connected layer holds about 43.5 times as many parameters as the largest convolution layer. Adding every layer of VGG-16 the same way (the 13 convolutions with 64, 64, 128, 128, 256, 256, 256, 512, 512, 512, 512, 512 and 512 filters, then fully connected layers of 4,096, 4,096 and 1,000) gives 14,714,688 in the convolutions and 123,642,856 in the fully connected layers, 138,357,544 in all, the network's well-known 138 million. The first fully connected layer alone is $102{,}764{,}544 / 138{,}357{,}544$, about 74 percent of the network; all three fully connected layers together are about 89 percent.

```figure
share
Three networks, each as one bar split into the parameters of its convolutions and of its fully connected layers. The fully connected part, highlighted, is 73, 96 and 89 percent.
```

So in a CNN that ends in fully connected layers, most of the weights sit in that end, and mostly in its first layer, where the flattened row meets the first neurons. A large share of weights in one layer has costs. That layer is where the network can overfit most easily ([Fitting too little and too much](/library/ai-ml-course/semester-1/introduction-to-machine-learning/week-04/09-bias-variance-and-overfitting/)), its weights take most of the memory, and its size depends on the flattened length, so the network accepts only images of the size it was built for. It also throws away the layout of the maps: once they are flattened, the layer no longer knows which value sat next to which. The convolutions have none of these limits, since their counts do not depend on the image size. Later networks shrink or remove the fully connected end, most often by global average pooling, which reduces each map to its mean and has no parameters, or by 1 x 1 convolutions, which cut the number of channels cheaply and keep the layout ([The 1 x 1 convolution, bottlenecks and the Inception module](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/)).

All of these parameters, kernel weights included, are learned by backpropagation and gradient descent ([How a CNN learns its kernels](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/07-how-a-cnn-learns-its-kernels/)).

## The softmax at the end

A classifier ends with softmax, which turns the last layer's scores (logits) into probabilities that add to 1, so $(2.0, 1.0, 0.1)$ becomes $(0.659, 0.242, 0.099)$ ([Softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/)):

$$
\hat{y}_i = \frac{e^{z_i}}{\sum_{j} e^{z_j}}
$$

where $z_i$ is the score of class $i$ and the sum runs over every class $j$. Softmax has no weights, so it adds 0 parameters. Its slope is sometimes given as "sigmoid times one minus sigmoid", which is only half of it: the slope of $\hat{y}_i$ with respect to its own score is $\hat{y}_i(1 - \hat{y}_i)$, and with respect to another class's score $z_j$ it is $-\hat{y}_i \hat{y}_j$ ([Softmax](/library/ai-ml-course/semester-1/deep-neural-networks/week-05/02-softmax/#the-slope) derives both).

## What to remember

- A convolution layer has $(K \times K \times C_{in} + 1) \times C_{out}$ parameters: one filter of $K \times K \times C_{in}$ weights and one bias for each of the $C_{out}$ filters. The image's height and width, the stride and the padding do not change it.
- $C_{in}$ is the number of channels of the layer's own input, which is the number of filters of the convolution before it, not the 3 of the image.
- Pooling, flatten, ReLU and softmax have 0 parameters. Pool size and stride are hyperparameters.
- A fully connected layer has $n_{in} \times n_{out} + n_{out}$: a weight for every pair of input and output, and one bias per output.
- The $+ 1$ in a parameter count is the bias; the $+ 1$ in the output-size formula counts the kernel's first position.
- A whole network is counted layer by layer, each layer's input shape coming from the layer before. In a CNN that ends in fully connected layers, the first fully connected layer usually holds most of the parameters: 73 percent in the small CNN, 96 in the deeper one, and 74 percent of VGG-16's 138 million.

## Test yourself

1. A convolution layer reads $56 \times 56 \times 128$ and has 256 filters of 3 by 3 with biases. Count its parameters. Then count them for a first layer of 64 filters of 5 by 5 on a $224 \times 224 \times 3$ image.
2. Count every layer of this network and give the total: input $32 \times 32 \times 3$; convolution, 6 filters of 5 by 5, no padding, stride 1; max pool 2 by 2; convolution, 16 filters of 5 by 5, no padding, stride 1; max pool 2 by 2; flatten; fully connected to 120; fully connected to 10. Which layer holds the most?
3. "Doubling the side of the input image, from 32 to 64, doubles the parameters of every convolution layer and leaves the fully connected layers alone." Say what is wrong with this sentence, for both kinds of layer.
4. For each layer, say whether it has parameters: (a) a 3 by 3 convolution with padding 1; (b) 2 by 2 average pooling; (c) flatten; (d) a ReLU after a convolution; (e) a fully connected layer of 10 outputs; (f) softmax.
5. Draw from memory a fully connected layer with 4 inputs and 3 outputs. Mark where the biases go, and count the parameters.
6. The digit network $784 \to 256 \to 128 \to 10$ of [A network with two hidden layers](/library/ai-ml-course/semester-1/deep-neural-networks/week-06/03-a-2-3-2-1-network-forward/) spends 200,960 parameters on its first layer. How many would a first layer of 256 filters of 3 by 3 need on the same 28 by 28 grayscale digit?
7. The scores $(2.0, 1.0, 0.1)$ give the probabilities $(0.659, 0.242, 0.099)$. What does softmax give for $(102, 101, 100.1)$, and for $(4, 2, 0.2)$? Can a softmax output be exactly 0?

> **Answers.**
>
> 1. Each filter has $3 \times 3 \times 128 + 1 = 1{,}153$ parameters, so the layer has $1{,}153 \times 256 = 295{,}168$. For the first layer each filter has $5 \times 5 \times 3 + 1 = 76$, and $76 \times 64 = 4{,}864$. The 56 by 56 and the 224 by 224 play no part.
> 2. Conv 1 gives $28 \times 28 \times 6$ with $(5 \times 5 \times 3 + 1) \times 6 = 456$. Pooling gives $14 \times 14 \times 6$, 0. Conv 2 gives $10 \times 10 \times 16$ with $(5 \times 5 \times 6 + 1) \times 16 = 2{,}416$. Pooling gives $5 \times 5 \times 16$, 0. Flatten gives 400 values, 0. The first fully connected layer has $400 \times 120 + 120 = 48{,}120$, and the second $120 \times 10 + 10 = 1{,}210$. The total is 52,202, and the first fully connected layer holds most of it, about 92 percent.
> 3. Both halves are wrong. A convolution's count does not contain the image's height or width, so it stays the same. The first fully connected layer reads the flattened row, which is four times as long when the side doubles (twice the height times twice the width), so its weights grow four times; its biases, one per output, stay the same. Later fully connected layers, whose inputs do not depend on the image size, stay the same.
> 4. (a) Yes: padding changes the output size, not the filter. (b) No. (c) No. (d) No. (e) Yes. (f) No.
> 5. Twelve lines, one weight each, and a bias on each of the 3 outputs: $4 \times 3 + 3 = 15$.
> 6. Each filter has $3 \times 3 \times 1 + 1 = 10$ parameters, so the layer has $10 \times 256 = 2{,}560$, about 78.5 times fewer than 200,960. The convolution's count does not depend on the 784 pixels.
> 7. Adding 100 to every score changes nothing: $(0.659, 0.242, 0.099)$, because the factor $e^{100}$ cancels between the top and the bottom. Doubling the scores sharpens the result to $(0.864, 0.117, 0.019)$. No output can be exactly 0, because $e^{z}$ is greater than 0 for every finite $z$.

## Figures

```html figure=rules
<svg viewBox="0 0 300 242" role="img" aria-label="Six stages of a CNN from top to bottom, joined by arrows: convolution, ReLU, max pooling, flatten, fully connected, softmax. Beside each, what it learns. Convolution, highlighted: K times K times C in, plus 1, times C out. ReLU: 0. Max pooling: 0. Flatten: 0. Fully connected, highlighted: n in times n out plus n out. Softmax: 0.">
  <style>.rules-learn { fill: var(--accent); fill-opacity: 0.14; stroke: var(--accent); stroke-width: 1.5; }</style>
  <defs><marker id="rules-arrow" viewBox="0 0 8 8" refX="8" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path class="fig-arrowhead" d="M0 0 L8 4 L0 8 z"/></marker></defs>
  <rect class="rules-learn" id="rules-b0" x="8.5" y="8.5" width="112" height="26" rx="4"/>
  <text class="fig-text" x="64.5" y="25.5" text-anchor="middle">convolution</text>
  <text class="fig-text" x="132" y="18">(K x K x C_in + 1)</text>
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
