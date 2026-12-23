---
title: "Week 8"
description: "Finishing convolutional networks: numerical problems, architectures from LeNet to ResNet, and transfer learning."
ai: "Generated with Opus 4.6. Knowledge sourced from lecture materials."
---

[Week 7](/library/ai-ml-course/semester-1/deep-neural-networks/week-07/) introduced convolutional networks (CNNs): images as grids of numbers, a kernel worked by hand, and how a CNN is built. This week finishes the topic, mostly through numbers. Every numerical problem shared for CNNs is worked in the post whose idea it tests. Ideas from week 7 get a one-line reminder and a link; read the pages in order.

The week starts with one block worked by hand: convolution, ReLU, pooling. It then takes up inputs with many channels, output sizes, the receptive field and dilation, parameter counts, and how kernels are learned. The last three pages cover the designs built from these parts (1 by 1 convolutions, Inception, residual connections, the well-known CNNs) and how to reuse a trained network. After this, week 9 covers recurrent networks, for data that comes as a sequence.

## By the end of this week

- Compute a feature map by hand, apply ReLU, and pool it with max or average pooling.
- Convolve one filter over an input with several channels, and say what sets the number of output channels.
- Find the output size of a convolution or pooling layer for any kernel size $k$, stride $s$ and padding $p$, and choose the padding that keeps the size.
- Work backwards from the sizes to a missing kernel size or number of filters.
- Trace the receptive field through a stack of layers, with and without pooling, and say why small kernels are stacked.
- Say what a dilated convolution changes, compute its effective kernel size, and choose between it and a strided one.
- Count the parameters of every layer of a CNN, say where most of them sit, and work out the memory of a layer's output.
- Compute the gradient of a kernel, and send a gradient back through max and average pooling.
- Say what a 1 by 1 convolution does, and work out the saving of a bottleneck and of an Inception module.
- Explain how a residual connection helps a deep network train, and trace LeNet-5, AlexNet, VGG and ResNet.
- Choose between feature extraction, fine-tuning and training from scratch for a new image task
.
## If your class notes say something else

- The kernel with rows $-1, 0, 1$ finds horizontal edges. Class called it a vertical edge detector. See [Convolution, ReLU and pooling](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/).
- Three values in the slides' two feature maps are wrong, and so is one pooled result. For the vertical-line filter, max pooling after ReLU gives rows 0 1 and 0 3; the slides print 0 0 and 0 3. See [Convolution, ReLU and pooling](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/).
- When the side halves and the channels double, height times width times channels halves. A slide says it stays about constant; what stays constant is the number of multiplications per layer. See [Convolution across channels](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/).
- Valid padding is no padding; same padding keeps the size at stride 1. Class first named them the other way round. See [Stride, padding and output size](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/).
- The $+ 1$ in the output size counts the kernel's first position. Class called it the bias, but the bias is the $+ 1$ in the parameter count. See [Stride, padding and output size](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/).
- Pooling keeps the depth. Class said it doubles the number of filters; the convolution after it does that. See [Stride, padding and output size](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/).
- An image that is not square does not need padding for that reason: work out height and width separately. See [Stride, padding and output size](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/).
- Two 3 by 3 layers at stride 1 see 5 by 5. A slide draws 7 by 7. At stride 1 the field grows by the same amount each layer; it does not double. See [The receptive field](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/).
- Networks usually keep ordinary convolutions first and dilate in later layers. Dilating from the first layer is an option when the finest detail matters little. Class gave it as the rule for simple images. See [Dilated convolution](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/05-dilated-convolution/).
- A fully connected layer has one bias per output, not per input. 63 inputs and 10 outputs give 640 parameters, not 693. See [Counting parameters](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/).
- The slope of softmax has two cases: a class's own score, and another class's score. Class gave only the first. See [Counting parameters](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/).
- A 3 by 3 kernel of nine 0.25s gives 2.25 times the average. The shared walkthrough says it gives the average. See [How a CNN learns its kernels](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/07-how-a-cnn-learns-its-kernels/).
- A 1 by 1 convolution changes the number of channels, never the height and width (at stride 1). Class linked it to upsampling, which is a different job. See [The 1 x 1 convolution and Inception](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/).
- The two costly Inception branches fall from 391.8 to 119.2 million multiplications. A slide says 118, from rounded parts. See [The 1 x 1 convolution and Inception](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/).
- Inception v4 has no residual connections; Inception-ResNet has them. A slide gives them to v4 too. See [The 1 x 1 convolution and Inception](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/).
- ResNet-152 has about 60 million parameters. Class said 120 million. See [Residual connections and famous CNNs](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/).
- ResNet-101's stages have 3, 4, 23 and 3 blocks. A slide prints 3, 23, 6 and 3. See [Residual connections and famous CNNs](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/).
- The bottleneck block has 16.9 times fewer parameters than the basic block on 256 channels. One solved problem prints 16.8. See [Residual connections and famous CNNs](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/).
- When layers of the same size are added, parameters grow in proportion to depth. A slide says more slowly. See [Residual connections and famous CNNs](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/).
- A residual block with $F = 0$ passes its input on unchanged only when the input has no negative values, because a ReLU follows the addition. In a real ResNet that holds. See [Residual connections and famous CNNs](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/).
- The ImageNet benchmark has 1,000 classes. Class said ten thousand. See [Transfer learning](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/).
- Networks for phones, such as MobileNet, have a few million parameters. Class said a few thousand. See [Transfer learning](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/).
- Fine-tuning trains whatever share of the parameters the task needs. One tenth, said in class, is one example. See [Transfer learning](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/).
- Small data that differs from ImageNet calls for selective fine-tuning. One slide also offers training from scratch, which would very likely overfit. See [Transfer learning](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/).

## For the exam

This is the last week before the mid-semester exam (closed book, sessions 1 to 8). The syllabus runs up to convolutional neural networks.

CNNs are in the syllabus, but no past mid-sem paper asked about them (seven were checked). All seven end-sem papers did, so prepare them. The question forms below come from those end-sem papers.

In class it was said that numerical problems like the ones worked this week will be in the exam, and that the architecture (where each convolution and pooling sits) will be given.

**The order to study in,** as given in class: first parameter counts, pooling sizes and the output size; then the gradient of a kernel (less likely, but go through one worked example); then the receptive field.

**Four formulas to know by heart.** They give the output size, the receptive field, the effective kernel size at dilation rate $r$, and the parameters of a convolution layer:

$$
O = \left\lfloor
  \frac{n + 2p - k}{s}
\right\rfloor + 1
$$

$$
\begin{aligned}
RF_l &= RF_{l-1} \\
&\quad + (k_l - 1)\,J_{l-1} \\
J_l &= J_{l-1}\,s_l
\end{aligned}
$$

$$
k_{\text{eff}} = k + (k-1)(r-1)
$$

$$
(k \cdot k \cdot C_{in} + 1) \cdot C_{out}
$$

**Asked most in the end-sem papers,** sizes and parameters:

- Output size after each layer (3 to 4 of 40, three papers; also part of a larger question in March 2026).
- A full table of sizes, weights and biases (8 of 30).
- The parameters of one convolution layer; the flattened length; the first fully connected layer.
- Missing kernel sizes and filter counts in Keras code, from the output sizes (8 of 30).
- An extra input channel: the new count, and which layers change.

Worked in [Stride, padding and the output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/) and [Counting the parameters of a CNN, layer by layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/).

**Also asked there:**

- Convolution and pooling by hand: a 3 by 3 matrix with a 2 by 2 filter (2 of 40); max against average pooling (1 of 40).
- Parameters of a Network in Network block, a convolution followed by 1 by 1 convolutions (5 and 6 of 30).
- Transfer learning or training from scratch, with reasons, and the parameters of the new last layers (5 of 120).
- In words: why a CNN suits images; stride against pooling; the receptive field, and why a smaller image hurts; replacing flatten and the fully connected layer by a convolution.

**Mistakes that cost marks:**

- Leaving out the input channels.
- Using the image's 3 channels in a later layer.
- Not rounding the output size down.
- Giving pooling parameters (pooling has none).
- One bias per input in a fully connected layer (it is one per output).

If a question does not say what each layer of a block reads, state your reading beside the count.

**The well-known networks.** Class first said their details are not needed, and later asked to remember their layers and parameter counts. Know each one's main idea, its depth and its rough parameter count, and be able to trace LeNet-5 with the formulas. The table is in [Residual connections, and the CNNs everyone builds on](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/#six-networks-1998-to-2015).

**Practise these:**

- The shapes, weights and biases of a small CNN, in separate columns: [Counting the parameters of a CNN](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/#weights-and-biases-in-separate-columns).
- The six output sizes in [Stride, padding and the output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/#output-sizes-in-well-known-networks).
- The missing settings in [Stride, padding and the output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/#working-backwards-from-the-sizes).
- One receptive field through a pooling layer: 3, 4, 8, 12.
- One kernel gradient: [How a CNN learns its kernels](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/07-how-a-cnn-learns-its-kernels/#the-gradient-of-one-kernel-weight).

**Then:** [Deep Neural Networks: mid-sem revision, block 7](/library/ai-ml-course/semester-1/mid-sem-revision/02-deep-neural-networks/#block-7-convolutional-networks) has a practice question on each of the three CNN topics. [Deep Neural Networks: practice paper for the mid-sem](/library/ai-ml-course/semester-1/mid-sem-revision/06-deep-neural-networks-practice-paper/) is a full paper on the other topics; it has no CNN question, like the past mid-sems.
