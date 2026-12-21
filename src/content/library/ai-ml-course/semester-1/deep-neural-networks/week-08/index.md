---
title: "Week 8"
description: "Convolutional networks worked as numbers: convolution over channels, stride and padding, the output size, the receptive field, dilation, parameter counts, how kernels are learned, 1 by 1 convolutions, residual connections, the well-known CNNs and transfer learning."
---

These notes build on week 7 of this subject, which started convolutional networks: images as grids of numbers, a kernel worked by hand, and how a CNN is built. Ideas taught there get a one-line reminder and a link. Read the pages in order. The week holds the subject's eighth lecture, taught on 20 December, which finishes convolutional networks. Every numerical problem shared for the topic is worked in the page whose idea it tests.

By the end of the week you should be able to:

- compute a feature map by hand, apply ReLU to it, and pool it with max or average pooling
- convolve a filter over an input with several channels, and say what sets a layer's number of output channels
- find the output size of a convolution or pooling layer for any kernel, stride and padding, and choose the padding that keeps the size
- trace the receptive field through a stack of layers, with and without pooling, and say why small kernels are stacked
- say what a dilated convolution changes, compute its effective kernel size, and choose it over a strided one when resolution matters
- count the parameters and the memory of every layer of a CNN, and say where most of the parameters sit
- compute the gradient of a kernel and send a gradient back through max and average pooling
- say what a 1 by 1 convolution does and work out the saving of a bottleneck and an Inception module
- explain how a residual connection helps a deep network train, and trace LeNet-5, AlexNet, VGG and ResNet
- choose between feature extraction, fine-tuning and training from scratch for a new image task

**Next:** week 9 moves on to recurrent networks, for data that comes as a sequence.

## To check

Every page of this week is a draft until you approve it.

No handwritten notes were shared. The CNN deck (199 slides), the numerical problems (two sets, 21 problems), a formula sheet and four animation pages came with the week. Week 7's CNN pages were written before the deck arrived; they are to be checked against it.

Where the pages differ from what was said in class, on purpose:

- [Convolution, ReLU and pooling, one step at a time](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/01-convolution-relu-and-pooling-step-by-step/): three printed values in the deck's feature maps are wrong and the pooled output on its summary slide is too; the page uses the corrected values, which are also what the class's animation shows. The kernel called a vertical edge detector in class finds horizontal edges.
- [Convolution across colour channels, and stacks of feature maps](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/02-convolution-across-channels/): one filter has one slice per input channel and one bias; the number of filters, not the number of input channels, sets the output channels. The size of the maps times their channels falls through a network; the slide says it stays about constant.
- [Stride, padding and the output-size formula](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/03-stride-padding-and-output-size/): valid padding means no padding and same padding keeps the size (the class first named them the other way round). The + 1 in the output size counts the kernel's first position; it is not the bias. Pooling keeps the depth. A non-square image needs no padding just for being non-square, and a smaller kernel has fewer weights, not more.
- [The receptive field: how much of the image one value sees](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/04-the-receptive-field/): two 3 by 3 layers at stride 1 see 5 by 5 (a slide's figure shows 7 by 7). At stride 1 the field grows by the same amount each layer; it does not double. Small kernels are stacked for fewer weights and more ReLUs between them; a large early kernel can still learn fine detail.
- [Dilated convolution: a wider view for the same weights](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/05-dilated-convolution/): networks usually keep ordinary convolutions in their first layers and dilate later; dilating from the first layer is given as an option for inputs whose finest detail matters little (the class gave it as the rule for simple images).
- [Counting the parameters of a CNN, layer by layer](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/06-counting-parameters-in-a-cnn/): a fully connected layer has one bias per output, not per input. The slope of softmax has two cases, not one.
- [The 1 x 1 convolution, bottlenecks and the Inception module](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/08-one-by-one-convolution-and-inception/): a 1 by 1 convolution changes the number of channels and never the height and width; it is not an upsampling layer. The Inception saving is 391.8 million against 119.2 million multiplications (the slide rounds to 118 million).
- [Residual connections, and the CNNs everyone builds on](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/09-residual-connections-and-famous-cnns/) and [Transfer learning, and what CNNs are used for](/library/ai-ml-course/semester-1/deep-neural-networks/week-08/10-transfer-learning-and-what-cnns-are-used-for/): ImageNet's benchmark has 1,000 classes, not ten thousand; ResNet-152 has about 60 million parameters, not 120 million; phone networks such as MobileNet have a few million, not a few thousand. ResNet-101's blocks are 3, 4, 23, 3, and the bottleneck saving is 16.9 times (one solved problem prints 16.8). Fine-tuning trains whatever share of the parameters the task needs; one-tenth is one example, not a rule. AlexNet, VGG and ResNet are the networks usually reused from ImageNet; LeNet was trained on digits.

Added beyond the class, to confirm you want them:

- the deck's sections the class did not reach, taught from the deck: design patterns, depth against width, Network in Network, Inception and GoogLeNet, the architecture details, CNN applications and practical tips (pages 06, 08, 09 and 10)
- a demo that slides either filter over the 6 by 6 image and pools the result (page 01)
- a demo of one filter across two channels, where multi-channel inputs come from, and the memory of a batch (page 02)
- why padding is needed at the edges, full padding, why kernels have odd sizes, and a demo of kernel positions along a row (page 03)
- the jump written as its own formula, why each layer adds the kernel size minus 1, and a demo that builds a stack (page 04)
- the gridding effect, receptive fields that double with doubling rates, and a demo of the dilation rate (page 05)
- VGG-16's split between its convolutions and its fully connected end (page 06)
- the gradient for the input pixels, average pooling's gradient, and a full forward and backward pass through a small CNN (page 07)
- the general bottleneck saving, the multiplication count, and a demo of how narrow a bottleneck can be (page 08)
- the LeNet-5 and AlexNet parameter traces, the paths view of residual networks, and a table of network sizes and uses (page 09)
- a short PyTorch example, caching frozen features, and practical training tips (page 10)

Things a writer or checker was unsure of:

- Every page runs over the 2,500 words aimed for, because every problem is worked in full.

## Course notes

- The class was taught through numerical problems to finish CNNs in one session; the theory is in the deck, which should be read anyway.
- Shared for the topic: the CNN deck of 199 slides, the CNN numerical deck of 45 pages with 21 problems in two sets (15 in one, 6 in the other), a formula cheat sheet to print and keep in front of you (the exam is closed book), and animations of the numericals. The problems are in both the numerical deck and the animations; follow the numerical deck. Everything is on Teams.
- Numerical problems like these will be in the exam. The order to study them: parameter counts, pooling sizes and the output-size formula first; then gradient descent on a kernel (less likely, but look at the solved problem); then the receptive field. The output-size drill, the full parameter count of a small CNN and the slide on choosing a network for a case were marked as important, and so were three formulas: the receptive field, the output size and the effective kernel size of a dilated kernel. In the exam the architecture (where each convolution and pooling sits) will be given. See [Deep Neural Networks: what the mid-sem asks](/library/ai-ml-course/semester-1/mid-sem-revision/02-deep-neural-networks/).
- The well-known networks: the class was first told their details are not needed for the exam, and later asked to remember each one's layers and parameter counts.
- The lecturer's view: the first lectures overlapped the machine learning course, which left CNNs rushed. Teaching will change after the mid-sem.
- An extra one-hour evening class (7 or 8 PM) before the exam can be asked for by e-mail or on Teams.
